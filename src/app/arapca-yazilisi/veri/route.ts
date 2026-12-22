import { NAMES } from '@/lib/names';
import type { SpellingRow } from '@/lib/spelling-search';
import { getWordPages } from '@/lib/words';

// Yazılış aramasının verisi: arama kutusuna dokunulunca bir kez indirilir. /api altında değil, Cloudflare önbelleğe alabilsin diye.
export const revalidate = 3600;

export async function GET() {
  const rows: SpellingRow[] = [
    ...NAMES.map((n): SpellingRow => [n.name, n.ar, n.tl, `/arapca-yazilisi/${n.slug}`]),
    ...(await getWordPages()).map((w): SpellingRow => [w.tr, w.ar, w.tl, `/kelime/${w.slug}`])
  ];
  return Response.json(rows, { headers: { 'X-Robots-Tag': 'noindex' } });
}
