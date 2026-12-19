import { z } from 'zod';
import { ok, parse } from '@/lib/api';
import { throttle } from '@/lib/throttle';
import { checkWriting } from '@/lib/writing';
import { WRITING_MAX } from '@/lib/writing-topics';

// Yazım denetimi: yapay zekâ kullanmaz, herkese açık (misafirler dahil)
const Body = z.object({ text: z.string().max(WRITING_MAX, `En fazla ${WRITING_MAX} karakter yazabilirsin.`) });

export async function POST(req: Request) {
  const limited = throttle('writing', req);
  if (limited) return limited;
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  return ok(await checkWriting(p.data.text));
}
