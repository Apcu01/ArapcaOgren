import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db, schema } from '@/db';
import { createSession } from '@/lib/auth';
import { fail, ok, parse } from '@/lib/api';
import { BusyError, checkPassword } from '@/lib/password';
import { attempt, busy } from '@/lib/ratelimit';

const Body = z.object({
  email: z.string().trim().toLowerCase().min(1, 'E-posta adresini gir.').max(190),
  password: z.string().min(1, 'Şifreni gir.').max(200)
});

export async function POST(req: Request) {
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  const { email, password } = p.data;
  try {
    return await attempt('login', req, email, async () => {
      const [u] = await db.select().from(schema.users).where(eq(schema.users.email, email)).limit(1);
      const good = await checkPassword(password, u?.passwordHash);
      // Hesabın var olup olmadığını belli etmeyen tek bir mesaj
      if (!good) return { good, res: fail('E-posta ya da şifre hatalı. Hesabını Google ile açtıysan "Google ile devam et" düğmesini kullan.', 401) };
      await createSession(u.id);
      await db.update(schema.users).set({ lastSeenAt: new Date() }).where(eq(schema.users.id, u.id));
      return { good, res: ok() };
    });
  } catch (e) {
    if (e instanceof BusyError) return busy();
    throw e;
  }
}
