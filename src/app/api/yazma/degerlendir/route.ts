import { NextResponse } from 'next/server';
import { z } from 'zod';
import { fail, ok, parse } from '@/lib/api';
import { getSessionUser } from '@/lib/auth';
import { reserve } from '@/lib/ratelimit';
import { throttle } from '@/lib/throttle';
import { countWords } from '@/lib/spelling';
import { aiCallsToday, reviewWriting, WRITING_DAILY_LIMIT } from '@/lib/writing';
import { WRITING_MAX, WRITING_TOPIC_MAX } from '@/lib/writing-topics';

const Body = z.object({
  topic: z.string().trim().min(1, 'Konuyu yaz.').max(WRITING_TOPIC_MAX),
  text: z.string().trim().min(1, 'Önce yazını yaz.').max(WRITING_MAX, `En fazla ${WRITING_MAX} karakter yazabilirsin.`)
});

// Şu an cevap bekleyen değerlendirmeler: günlük tavana bunlar da sayılır
let waiting = 0;

// Yapay zekâ değerlendirmesi: maliyet doğurduğu için giriş ister; hesap ve IP başına saatlik, site genelinde günlük sınır
export async function POST(req: Request) {
  const limited = throttle('writing', req);
  if (limited) return limited;
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Yapay zekâ değerlendirmesi için giriş yapmalısın.', needLogin: true }, { status: 401 });
  if (countWords(p.data.text) < 5) return fail('Değerlendirme için en az 5 Arapça kelime yaz.');
  if (!process.env.OPENROUTER_API_KEY) return fail('Yapay zekâ değerlendirmesi şu an kapalı.', 503);
  const blocked = await reserve('writing', req, user.email);
  if (blocked) return blocked;
  waiting++;
  try {
    if ((await aiCallsToday()) + waiting > WRITING_DAILY_LIMIT) return fail('Bugünkü değerlendirme sınırına ulaşıldı. Yarın tekrar dene; yazım denetimi çalışmaya devam ediyor.', 503);
    const review = await reviewWriting(p.data.topic, p.data.text);
    return ok({ review });
  } catch (e) {
    console.error('Yazı değerlendirme hatası:', (e as Error).message);
    return fail('Şu an değerlendirme alınamadı. Biraz sonra tekrar dene.', 502);
  } finally { waiting--; }
}
