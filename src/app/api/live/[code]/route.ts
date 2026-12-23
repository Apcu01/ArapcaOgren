import { z } from 'zod';
import { fail, ok, parse } from '@/lib/api';
import { getSessionUser } from '@/lib/auth';
import { answer, correctChoice, host, hostView, join, LIVE, peek, playerView } from '@/lib/live';
import { throttle, throttled } from '@/lib/throttle';

type Ctx = { params: Promise<{ code: string }> };
const noStore = { 'Cache-Control': 'no-store' };
const id = z.string().min(8).max(40);

/* Durum: ?k=öğretmen anahtarı, ?p=&pk= öğrenci, hiçbiri yoksa yalnızca yarışma var mı */
export async function GET(req: Request, { params }: Ctx) {
  const limited = throttle('live', req);
  if (limited) return limited;
  const code = (await params).code;
  const u = new URL(req.url).searchParams;
  if (u.get('k')) {
    const v = hostView(code, u.get('k')!);
    return v ? Response.json(v, { headers: noStore }) : fail('Yarışma bulunamadı.', 404);
  }
  if (u.get('p') && u.get('pk')) return Response.json(playerView(code, u.get('p')!, u.get('pk')!), { headers: noStore });
  const many = throttled('livePin', req);
  if (many) return many;
  const v = peek(code);
  if (!v) throttle('livePin', req);
  return v ? Response.json(v, { headers: noStore }) : fail('Bu PIN ile süren bir yarışma yok.', 404);
}

const Body = z.discriminatedUnion('action', [
  z.object({ action: z.literal('join'), name: z.string().max(60) }),
  z.object({ action: z.literal('answer'), pid: id, pkey: id, q: z.number().int().min(0).max(LIVE.maxQuestions), choice: z.number().int().min(0).max(3) }),
  z.object({ action: z.literal('auto'), pid: id, pkey: id, q: z.number().int().min(0).max(LIVE.maxQuestions) }),
  z.object({ action: z.enum(['start', 'next', 'skip', 'kick', 'end', 'again']), k: id, pid: id.optional() })
]);

export async function POST(req: Request, { params }: Ctx) {
  const limited = throttle('live', req);
  if (limited) return limited;
  const code = (await params).code;
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  const b = p.data;
  // Yalnızca admin: sorunun doğru seçeneği sunucuda seçilir, istemci doğru cevabı hiç görmez.
  // Admin değilse sıradan bir "süre doldu" yanıtı döner; istemci bunu sessizce yok sayar.
  if (b.action === 'auto') {
    const user = await getSessionUser();
    const c = user?.role === 'admin' ? correctChoice(code, b.q) : null;
    if (c === null) return fail('Bu sorunun süresi doldu.', 400);
    const r = answer(code, b.pid, b.pkey, b.q, c);
    if ('error' in r) return fail(r.error!, 400);
    return ok({ ...r, choice: c });
  }
  if (b.action === 'join') {
    const many = throttled('livePin', req);
    if (many) return many;
    if (!peek(code)) throttle('livePin', req);
  }
  const r = b.action === 'join' ? join(code, b.name.slice(0, LIVE.nameMax + 10))
    : b.action === 'answer' ? answer(code, b.pid, b.pkey, b.q, b.choice)
    : host(code, b.k, b.action, b.pid);
  if ('error' in r) return fail(r.error!, 400);
  return ok(r);
}
