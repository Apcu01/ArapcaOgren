import { NextResponse } from 'next/server';
import { z } from 'zod';
import { fail, ok, parse } from '@/lib/api';
import { getSessionUser } from '@/lib/auth';
import { aiCallsToday, aiLookup, cachedLookup, lexiconLookup, LOOKUP_DAILY_LIMIT } from '@/lib/lookup';
import { logLookup } from '@/lib/lookup-log';
import { reserve } from '@/lib/ratelimit';
import { CONTEXT_MAX } from '@/lib/context';
import { byMeaning, nearMeaning } from '@/lib/spelling-search';
import { isAr } from '@/lib/text';
import { LOOKUP_RE } from '@/lib/translit';
import { keepFitting } from '@/lib/lookup-filter';
import { throttle } from '@/lib/throttle';
import { meaningRows } from '@/lib/words';
import type { LookupResult } from '@/lib/types';

const Body = z.object({
  q: z.string().trim().min(1, 'Bir kelime yaz.').max(40, 'En fazla 40 karakter yazabilirsin.').regex(LOOKUP_RE, 'Yalnızca harf kullan (en fazla 40 karakter).'),
  // true: yerleşik sözlüğü atla, doğrudan yapay zekâya sor ("Yapay zekâya sor" düğmesi)
  ai: z.boolean().optional(),
  // Yönetim panelindeki arama günlüğü için (misafirleri ayırt etmek)
  anonId: z.string().max(64).nullable().optional(),
  // "Bu kelime nerede geçiyor?" (isteğe bağlı): ünite, konu, ortam ya da kelimenin geçtiği cümle
  ctx: z.string().trim().max(CONTEXT_MAX, `Bağlam en fazla ${CONTEXT_MAX} karakter olabilir.`).optional()
});

// Şu an yapay zekâdan cevap bekleyen aramalar: günlük tavana bunlar da sayılır (kayıtları cevap gelince yazılır)
let waiting = 0;

const first = (r: LookupResult) => ({ ar: r.results[0]?.ar, tr: r.results[0]?.tr });

// Ders kelimeleri (sayfada), yerleşik sözlük ve önbellek herkese açık ve sınırsızdır.
// Yalnızca maliyet doğuran yapay zekâ isteği hesap ister; hesap ve IP başına saatlik, site genelinde günlük sınıra tabidir.
export async function POST(req: Request) {
  const limited = throttle('lookup', req);
  if (limited) return limited;
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  const { q, ai, anonId } = p.data;
  const ctx = p.data.ctx || null;
  const user = await getSessionUser();
  const log = (source: Parameters<typeof logLookup>[0]['source'], extra: { near?: boolean; ar?: string; tr?: string } = {}) =>
    logLookup({ q, ctx, source, userId: user?.id, anonId, ...extra });

  // Yazılan kelime Türkçeyse (okul, elma) Arapçası her cevapla birlikte gider
  const rows = isAr(q) ? [] : await meaningRows();
  const meaning = byMeaning(rows, q);

  // 1) Yerleşik sözlük: ücretsiz ve anında
  if (!ai) {
    const lex = await lexiconLookup(q, ctx);
    if (lex) { await log('lexicon', { near: lex.match === 'near', ...first(lex) }); return ok({ source: 'lexicon', ...lex, meaning }); }
  }
  // 2) Daha önce yapay zekâya sorulduysa önbellekten
  const cachedHit = await cachedLookup(q, ctx);
  const hit = cachedHit && keepFitting(q, cachedHit);
  // Türkçe bir kelimeyse ya da ona yakın bir anlam varsa giriş istemeden gösterilir; yapay zekâya sormak kullanıcının seçimi.
  // Yapay zekânın daha önce boş döndüğü Türkçe kelimelerde de (okul) "bulunamadı" yerine bu gösterilir
  const tr = ai ? null : meaning ?? nearMeaning(rows, q);
  if (hit && (hit.results.length || !tr)) { await log(hit.results.length ? 'cache' : 'none', first(hit)); return ok({ source: 'cache', ...hit, meaning }); }
  if (tr) { await log('lexicon', { near: tr.near, ar: tr.rows[0][1], tr: tr.rows[0][0] }); return ok({ source: 'meaning', results: [], note: '', meaning: tr }); }

  // 3) Yapay zekâ: giriş zorunlu
  if (!user) { await log('login'); return NextResponse.json({ error: 'Yapay zekâya sormak için giriş yapmalısın.', needLogin: true }, { status: 401 }); }
  if (!process.env.OPENROUTER_API_KEY) return fail('Yapay zekâ ile arama şu an kapalı.', 503);
  const blocked = await reserve('lookup', req, user.email);
  if (blocked) return blocked;
  waiting++;
  try {
    if ((await aiCallsToday()) + waiting > LOOKUP_DAILY_LIMIT) return fail('Bugünkü arama sınırına ulaşıldı. Yarın tekrar dene ya da sözlüğe bak.', 503);
    const result = keepFitting(q, await aiLookup(q, ctx));
    await log(result.results.length ? 'ai' : 'none', first(result));
    return ok({ source: 'ai', ...result, meaning });
  } catch (e) {
    console.error('Kelime bul hatası:', (e as Error).message);
    await log('error');
    return fail('Şu an cevap alınamadı. Biraz sonra tekrar dene.', 502);
  } finally { waiting--; }
}
