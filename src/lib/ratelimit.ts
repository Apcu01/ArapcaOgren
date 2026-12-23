import 'server-only';
import { and, eq, gt, lt, or } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { db, schema } from '@/db';
import { blockedFor, RULES, waitMessage, type AttemptKind } from './limits';
import { limitKey } from './client-ip';
import { BUSY, inTurn } from './turns';

const A = schema.authAttempts;

/** Çok sayıda deneme aynı anda sırada beklerken */
export const busy = () => NextResponse.json({ error: 'Şu an çok fazla deneme var. Birkaç saniye sonra tekrar dene.' }, { status: 429, headers: { 'Retry-After': '10' } });

/** Pencere içindeki denemeler sınırı doldurduysa 429. before: yalnızca bu kayıttan önce yazılanlar sayılır */
async function check(kind: AttemptKind, ip: string, email: string | null, before?: number) {
  const r = RULES[kind];
  const since = new Date(Date.now() - r.windowMin * 60e3);
  const who = r.total ? undefined : email ? or(eq(A.ip, ip), eq(A.email, email)) : eq(A.ip, ip);
  const rows = await db.select({ email: A.email, ip: A.ip, ok: A.ok, createdAt: A.createdAt }).from(A)
    .where(and(eq(A.kind, kind), gt(A.createdAt, since), who, before ? lt(A.id, before) : undefined));
  const wait = blockedFor(kind, rows, email, ip);
  if (!wait) return null;
  return NextResponse.json({ error: waitMessage(wait) }, { status: 429, headers: { 'Retry-After': String(wait) } });
}

/**
 * Yalnızca hatalı denemelerin sayıldığı işler (giriş, şifre, kitap kodu). Aynı e-postanın denemeleri tek tek, aynı ağınkiler en
 * fazla dörder dörder işlenir: aynı anda gönderilen istekler sınırı atlayamaz, bir sınıf aynı ağdan birlikte girerken de beklemez.
 * work: denemeyi yapar; good hatalı denemede false olur.
 */
export async function attempt(kind: AttemptKind, req: Request, email: string | null, work: () => Promise<{ good: boolean; res: NextResponse }>): Promise<NextResponse> {
  const ip = limitKey(req);
  const one = async () => {
    const blocked = await check(kind, ip, email);
    if (blocked) return blocked;
    const { good, res } = await work();
    await db.insert(A).values({ kind, ip, email, ok: good });
    return res;
  };
  const whole = email ? 'e:' + email : RULES[kind].total ? 'site' : null;
  const r = await inTurn(`${kind}|ip:${ip}`, whole ? 4 : 1, () => (whole ? inTurn(`${kind}|${whole}`, 1, one) : one()));
  return r === BUSY ? busy() : r;
}

/**
 * Başarılı olanların da sayıldığı işler (kayıt, bildirim, yapay zekâ): yer iş başlamadan ayrılır ve her istek kendinden önce
 * ayrılanları sayar, böylece aynı anda gelen istekler sınırı aşamaz. Yer yoksa 429 yanıtı, varsa null döner.
 */
export async function reserve(kind: AttemptKind, req: Request, email: string | null) {
  const ip = limitKey(req);
  const [{ id }] = await db.insert(A).values({ kind, ip, email, ok: true }).$returningId();
  const blocked = await check(kind, ip, email, id);
  if (blocked) await db.delete(A).where(eq(A.id, id));
  return blocked;
}

/** Bir günden eski deneme kayıtlarını siler (gizlilik metnindeki süre). Sunucunun 10 dakikalık zamanlayıcısı çağırır */
export async function cleanAttempts() {
  await db.delete(A).where(lt(A.createdAt, new Date(Date.now() - 864e5)));
}
