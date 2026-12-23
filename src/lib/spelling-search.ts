import { normTr, searchKey } from './text';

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

/** Türkçe yazılan kelimenin Arapçası; near: tam karşılığı yok, bu kelimeyle başlayan anlamlar */
export type Meaning = { rows: SpellingRow[]; near: boolean };

const senses = (r: SpellingRow) => r[0].replace(/\([^)]*\)/g, ' ').split(/[,;/]/);

/** Kelime bul: anlamlarından biri tam olarak yazılan kelime olanlar; ilk anlamı bu olan önce */
export function byMeaning(rows: SpellingRow[], q: string, max = 4): Meaning | null {
  const k = searchKey(q);
  if (k.length < 2) return null;
  const at = (r: SpellingRow, key: (s: string) => string) => senses(r).findIndex((s) => key(s.trim()) === key(q.trim()));
  // Türkçe harfler doğru yazıldıysa yalnızca onlar (su aranınca şu gelmesin); yazılmadıysa sadeleşmiş hâli (kis = kış)
  const same = rows.filter((r) => at(r, normTr) >= 0);
  const list = same.length ? same : rows.filter((r) => at(r, searchKey) >= 0);
  if (!list.length) return null;
  return { rows: list.sort((a, b) => at(a, searchKey) - at(b, searchKey) || a[0].length - b[0].length).slice(0, max), near: false };
}

/** Hiçbir yerde bulunamayan kelimeye en yakın Türkçe anlamlar (teşekkür: teşekkürler, sağ ol) */
export function nearMeaning(rows: SpellingRow[], q: string, max = 4): Meaning | null {
  if (searchKey(q).length < 4) return null;
  const hits = searchSpelling(rows, q, max);
  return hits.length ? { rows: hits, near: true } : null;
}
