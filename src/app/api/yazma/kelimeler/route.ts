import { z } from 'zod';
import { ok, parse } from '@/lib/api';
import { throttle } from '@/lib/throttle';
import { wordBank } from '@/lib/writing';
import { WRITING_TOPIC_MAX } from '@/lib/writing-topics';

// Kelime bankası: hazır konunun (id) ya da öğrencinin yazdığı konunun (text) kelimeleri
const Body = z.object({ id: z.string().max(40).optional(), text: z.string().trim().max(WRITING_TOPIC_MAX).optional() });

export async function POST(req: Request) {
  const limited = throttle('writing', req);
  if (limited) return limited;
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  return ok({ words: await wordBank(p.data) });
}
