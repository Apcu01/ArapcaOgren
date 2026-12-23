/* Sitenin tek araması: üstteki kutu, Kelime bul ve sözlük aynı veriden besler. Türkçe anlam, okunuş ve Arapça yazım birlikte aranır;
   dersler, rehber yazıları ve listeler de bulunur. Veri kutuya ilk dokunuşta bir kez iner. */
import { useSyncExternalStore } from 'react';
import { searchSpelling, type SpellingRow } from './spelling-search';
import { isAr, normAr, searchKey, strip } from './text';

/** [başlık, türü, adres, başka aranabilecek sözcükler] */
export type PageRow = [title: string, kind: string, href: string, keys: string];

/** Kelimeler: Türkçesi, okunuşu ya da Arapçası yazılana uyanlar; tam eşleşen önce */
export function suggest(rows: SpellingRow[], q: string, max = 6): SpellingRow[] {
  const s = q.trim();
  if (isAr(s)) {
    const k = normAr(strip(s));
    if (!k) return [];
    const at = (r: SpellingRow) => { const a = normAr(r[1]); return a === k || a === 'ال' + k ? 0 : a.startsWith(k) ? 1 : k.length > 2 && a.includes(k) ? 2 : -1; };
    return best(rows.map((r) => [at(r), r]), max);
  }
  const k = searchKey(s);
  if (k.length < 2) return [];
  const tr = searchSpelling(rows, s, max);
  // Okunuş: yazılanla başlayan (kitab, keteb); kısa parçalarda yalnızca tamamı
  const sound = best(rows.map((r) => {
    const parts = r[2].split(/[\s/]+/).map(searchKey);
    return [parts[0] === k ? 0 : searchKey(r[2]) === k ? 0 : k.length > 2 && searchKey(r[2]).startsWith(k) ? 1 : k.length > 2 && parts.includes(k) ? 2 : -1, r];
  }), max);
  // Türkçesi tam uyan en üstte, sonra okunuşu tam uyan, sonra ötekiler
  const exact = (r: SpellingRow) => r[0].replace(/\([^)]*\)/g, ' ').split(/[,;/]/).some((x) => searchKey(x) === k);
  const said = (r: SpellingRow) => searchKey(r[2]) === k || searchKey(r[2].split(/[\s/]/)[0]) === k;
  const all = [...new Map([...tr, ...sound].map((r) => [r[3], r])).values()];
  return best(all.map((r) => [exact(r) ? 0 : said(r) ? 1 : 2, r]), max, false);
}

function best(list: [score: number, r: SpellingRow][], max: number, byLength = true) {
  return list.filter(([s]) => s >= 0).sort((a, b) => a[0] - b[0] || (byLength ? a[1][0].length - b[1][0].length : 0)).slice(0, max).map(([, r]) => r);
}

/** Dersler, rehber yazıları, listeler ve sayfalar: başlığında ya da anahtar sözcüklerinde geçen */
export function searchPages(pages: PageRow[], q: string, max = 4): PageRow[] {
  const k = searchKey(q);
  if (k.length < 3) return [];
  const words = (s: string) => s.split(/[\s,;:/()]+/).map(searchKey);
  return pages.map((p) => {
    const t = searchKey(p[0]);
    return [t.startsWith(k) ? 0 : words(p[0]).some((w) => w.startsWith(k)) ? 1 : k.length > 4 && t.includes(k) ? 2 : words(p[3]).some((w) => w.startsWith(k)) ? 3 : -1, p] as const;
  }).filter(([s]) => s >= 0).sort((a, b) => a[0] - b[0]).slice(0, max).map(([, p]) => p);
}

/* ---------- Veri ---------- */
export type SearchData = { rows: SpellingRow[]; pages: PageRow[] };
let data: SearchData | null = null;
let failed = false;
let loading: Promise<void> | null = null;
const subs = new Set<() => void>();
const tell = () => subs.forEach((f) => f());

/** Kutuya dokunulunca çağrılır; indiyse ya da iniyorsa bir şey yapmaz, olmadıysa yeniden dener */
export function loadSearch() {
  if (data || loading) return;
  failed = false;
  const get = <T,>(url: string) => fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<T>; });
  loading = Promise.all([get<SpellingRow[]>('/arapca-yazilisi/veri'), get<PageRow[]>('/ara/sayfalar').catch(() => [])])
    .then(([rows, pages]) => { data = { rows, pages }; }, () => { failed = true; })
    .finally(() => { loading = null; tell(); });
}
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useSearchData = () => useSyncExternalStore(subscribe, () => data, () => null);
export const useSearchFailed = () => useSyncExternalStore(subscribe, () => failed, () => false);
