import { z } from 'zod';
import { fail, ok, parse } from '@/lib/api';
import { getSessionUser } from '@/lib/auth';
import { PAIR_RE } from '@/lib/spelling';
import { addToProfile, clearProfile, getProfile } from '@/lib/writing';

// Üyenin karıştırdığı harfler ("ع>ا": ayn yerine elif); misafirlerde tarayıcıda tutulur, girişte buraya aktarılır
const Pair = z.string().max(5).regex(PAIR_RE);
const Body = z.discriminatedUnion('action', [
  z.object({ action: z.literal('add'), add: z.record(Pair, z.number().int().min(1).max(500)).refine((x) => Object.keys(x).length <= 60, 'Çok fazla kayıt.') }),
  z.object({ action: z.literal('clear'), keys: z.array(Pair).max(60).optional() })
]);

export async function GET() {
  const user = await getSessionUser();
  if (!user) return fail('Oturum yok.', 401);
  return ok({ profile: await getProfile(user.id) });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return fail('Oturum yok.', 401);
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  if (p.data.action === 'add') await addToProfile(user.id, p.data.add);
  else await clearProfile(user.id, p.data.keys);
  return ok({ profile: await getProfile(user.id) });
}
