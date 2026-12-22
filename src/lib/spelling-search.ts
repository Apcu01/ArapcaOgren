import { searchKey } from './text';

/* /arapca-yazilisi aramasının verisi ve sıralaması: Türkçe yazılır, Arapçası bulunur */

/** [Türkçe, Arapça, okunuş, sayfa adresi] — indirme küçük kalsın diye dizi */
export type SpellingRow = [tr: string, ar: string, tl: string, href: string];

/** Tam karşılık > baştan eşleşme > kelime başı > içinde geçen; eşitlikte kısa olan önce */
export function searchSpelling(rows: SpellingRow[], q: string, max = 12): SpellingRow[] {
  const k = searchKey(q);
  if (k.length < 2) return [];
  const hits: { r: SpellingRow; s: number }[] = [];
  for (const r of rows) {
    const senses = r[0].replace(/\([^)]*\)/g, ' ').split(/[,;/]/).map(searchKey);
    const s = senses[0] === k ? 0 : senses.includes(k) ? 1 : senses[0].startsWith(k) ? 2 : r[0].split(/[\s,;/(]+/).some((w) => searchKey(w).startsWith(k)) ? 3 : k.length > 3 && searchKey(r[0]).includes(k) ? 4 : -1;
    if (s >= 0) hits.push({ r, s });
  }
  return hits.sort((a, b) => a.s - b.s || a.r[0].length - b.r[0].length).slice(0, max).map((h) => h.r);
}
