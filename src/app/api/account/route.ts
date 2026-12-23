import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db, schema } from '@/db';
import { clearSessionCache, destroySession, endOtherSessions, getSessionUser } from '@/lib/auth';
import { fail, ok, parse } from '@/lib/api';
import { BusyError, checkPassword, hashPassword } from '@/lib/password';
import { attempt, busy } from '@/lib/ratelimit';

const Patch = z.object({
  name: z.string().trim().min(2, 'Adın en az 2 karakter olmalı.').max(80).optional(),
  currentPassword: z.string().max(200).optional(),
  newPassword: z.string().min(8, 'Yeni şifre en az 8 karakter olmalı.').max(200).optional()
});

/** Mevcut şifreyi sorar; yanlışsa ya da çok denendiyse yanıtı döndürür, doğruysa null */
async function askPassword(req: Request, email: string, password: string | undefined, stored: string, wrong: string) {
  let good = false;
  const res = await attempt('password', req, email, async () => {
    good = !!password && (await checkPassword(password, stored));
    return { good, res: good ? ok() : fail(wrong, 403) };
  });
  return good ? null : res;
}

/** Şifre sırası doluysa 500 yerine "birazdan tekrar dene" */
const orBusy = (work: () => Promise<Response>) => work().catch((e) => { if (e instanceof BusyError) return busy(); throw e; });

export const PATCH = (req: Request) => orBusy(() => patch(req));
async function patch(req: Request) {
  const user = await getSessionUser();
  if (!user) return fail('Oturum yok.', 401);
  const p = await parse(req, Patch);
  if ('res' in p) return p.res;
  const { name, currentPassword, newPassword } = p.data;
  const set: Partial<typeof schema.users.$inferInsert> = {};
  if (name) set.name = name;
  if (newPassword) {
    const [u] = await db.select({ h: schema.users.passwordHash }).from(schema.users).where(eq(schema.users.id, user.id));
    // Google ile açılmış ve şifresi olmayan hesap ilk şifresini mevcut şifre olmadan belirleyebilir
    const no = u.h ? await askPassword(req, user.email, currentPassword, u.h, 'Mevcut şifre hatalı.') : null;
    if (no) return no;
    set.passwordHash = await hashPassword(newPassword);
  }
  if (Object.keys(set).length) await db.update(schema.users).set(set).where(eq(schema.users.id, user.id));
  // Şifre değiştiyse eski şifreyle açılmış diğer oturumlar kapanır (bu cihaz açık kalır)
  if (set.passwordHash) await endOtherSessions(user.id);
  else clearSessionCache();
  return ok();
}

const Del = z.object({ password: z.string().max(200).optional(), confirm: z.string().max(20).optional() });

export const DELETE = (req: Request) => orBusy(() => remove(req));
async function remove(req: Request) {
  const user = await getSessionUser();
  if (!user) return fail('Oturum yok.', 401);
  const p = await parse(req, Del);
  if ('res' in p) return p.res;
  const [u] = await db.select({ h: schema.users.passwordHash }).from(schema.users).where(eq(schema.users.id, user.id));
  if (u.h) {
    const no = await askPassword(req, user.email, p.data.password, u.h, 'Şifre hatalı.');
    if (no) return no;
  } else if (p.data.confirm !== 'SİL') {
    return fail('Onaylamak için kutuya SİL yaz.');
  }
  await destroySession();
  await db.delete(schema.users).where(eq(schema.users.id, user.id));
  clearSessionCache();
  return ok();
}
