import { z } from 'zod';
import { ok, parse } from '@/lib/api';
import { throttle } from '@/lib/throttle';
import { drillItems } from '@/lib/writing';
import { SPELL_GROUPS, type SpellGroupId } from '@/lib/spelling';

// "Doğru harfi seç" alıştırmasının kelimeleri; groups boşsa bütün harf grupları
const Body = z.object({ groups: z.array(z.enum(SPELL_GROUPS.map((g) => g.id) as [SpellGroupId, ...SpellGroupId[]])).max(SPELL_GROUPS.length).default([]) });

export async function POST(req: Request) {
  const limited = throttle('writing', req);
  if (limited) return limited;
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  return ok({ items: await drillItems(p.data.groups) });
}
