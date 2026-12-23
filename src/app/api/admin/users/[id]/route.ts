import crypto from 'node:crypto';
import { and, eq, ne, sql } from 'drizzle-orm';
import { z } from 'zod';
import { db, schema } from '@/db';
import { adminOrFail } from '@/lib/admin';
import { fail, ok, parse } from '@/lib/api';
import { resetProgress } from '@/lib/progress';
import { clearSessionCache } from '@/lib/auth';
import { hashPassword } from '@/lib/password';

type Ctx = { params: Promise<{ id: string }> };

async function otherAdmins(id: number) {
  const [r] = await db.select({ n: sql<number>`count(*)` }).from(schema.users).where(and(eq(schema.users.role, 'admin'), ne(schema.users.id, id)));
  return Number(r.n);
}

const Patch = z.object({ role: z.enum(['user', 'admin']).optional(), resetProgress: z.boolean().optional(), tempPassword: z.boolean().optional() });

/** Okunurken karışmayan harf ve rakamlar (l, 1, 0, o yok); 12 karakter */
const tempPassword = () => Array.from({ length: 12 }, () => 'abcdefghijkmnpqrstuvwxyz23456789'[crypto.randomInt(32)]).join('');

export async function PATCH(req: Request, { params }: Ctx) {
  const a = await adminOrFail();
  if ('res' in a) return a.res;
  const id = Number((await params).id);
  const p = await parse(req, Patch);
  if ('res' in p) return p.res;
  const [u] = await db.select({ id: schema.users.id, role: schema.users.role }).from(schema.users).where(eq(schema.users.id, id));
  if (!u) return fail('Kullanıcı bulunamadı.', 404);
  if (p.data.role && p.data.role !== u.role) {
    if (p.data.role === 'user' && (await otherAdmins(id)) === 0) return fail('Son yöneticinin yetkisi kaldırılamaz.');
    await db.update(schema.users).set({ role: p.data.role }).where(eq(schema.users.id, id));
    clearSessionCache();
  }
  if (p.data.resetProgress) await resetProgress(id);
  // Şifresini unutan üye: yeni şifre yalnızca bu cevapta görünür, üyenin açık oturumları kapanır
  if (p.data.tempPassword) {
    if (id === a.user.id) return fail('Kendi şifreni Hesabım sayfasından değiştirebilirsin.');
    const password = tempPassword();
    await db.update(schema.users).set({ passwordHash: await hashPassword(password) }).where(eq(schema.users.id, id));
    await db.delete(schema.sessions).where(eq(schema.sessions.userId, id));
    clearSessionCache();
    return ok({ ok: true, password });
  }
  return ok();
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const a = await adminOrFail();
  if ('res' in a) return a.res;
  const id = Number((await params).id);
  if (id === a.user.id) return fail('Kendi hesabını buradan silemezsin; Hesabım sayfasını kullan.');
  const [u] = await db.select({ id: schema.users.id }).from(schema.users).where(eq(schema.users.id, id));
  if (!u) return fail('Kullanıcı bulunamadı.', 404);
  await db.delete(schema.users).where(eq(schema.users.id, id));
  clearSessionCache();
  return ok();
}
