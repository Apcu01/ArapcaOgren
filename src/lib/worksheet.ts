/* Yazdırılabilir çalışma kâğıdı: soru karıştırma ve türler (tarayıcı ve testler ortak kullanır) */
export type SheetWord = { ar: string; tl: string; tr: string };
export const SHEET_KINDS = [
  { id: 'liste', label: 'Kelime listesi', desc: 'Arapça, okunuş ve anlam' },
  { id: 'anlam', label: 'Anlamını yaz', desc: 'Arapçası verilir, Türkçesi yazılır' },
  { id: 'arapca', label: 'Arapçasını yaz', desc: 'Türkçesi verilir, Arapçası yazılır' },
  { id: 'eslestir', label: 'Eşleştir', desc: 'Kelimeler anlamlarıyla çizgiyle birleştirilir' },
  { id: 'cizgi', label: 'Üstünden git', desc: 'Silik yazının üstünden gidilir, sonra kopyalanır' },
  { id: 'kart', label: 'Kelime kartları', desc: 'Kesilip ortadan katlanır' }
] as const;
export type SheetKind = (typeof SHEET_KINDS)[number]['id'];

/** Aynı tohumla hep aynı sıra: sayfa yenilenince ve cevap anahtarında soru sırası değişmez */
export function seeded<T>(list: T[], seed: number): T[] {
  const a = list.slice();
  let s = (seed * 2654435761) >>> 0 || 1;
  const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Kâğıda giden kelimeler: istenen sayı kadar, karıştırılmış. Aynı anlamlı ikinci kelime eşleştirmede belirsizlik yaratır, atlanır */
export function pickWords(words: SheetWord[], count: number, seed: number, unique = false): SheetWord[] {
  const seen = new Set<string>();
  return seeded(words, seed).filter((w) => !unique || (!seen.has(w.tr) && seen.add(w.tr))).slice(0, count || undefined);
}
