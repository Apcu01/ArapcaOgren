/* Yazdırılabilir çalışma kâğıdı: soru karıştırma ve türler (tarayıcı ve testler ortak kullanır) */
import { strip } from './text';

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
/** Okul ünitelerinde ilk seçenek: bütün kâğıtlar tek takımda (hazır PDF'ler de budur) */
export const PACK = { id: 'takim', label: 'Ünite takımı', desc: 'Kelime listesi, eşleştirme, yazma, üstünden gitme ve cevap anahtarı bir arada' } as const;

/** Aynı tohumla hep aynı sıra: sayfa yenilenince ve cevap anahtarında soru sırası değişmez */
export function seeded<T>(list: T[], seed: number): T[] {
  const a = list.slice();
  let s = (seed * 2654435761) >>> 0 || 1;
  const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Kâğıda giden kelimeler: istenen sayı kadar, karıştırılmış. unique (eşleştirme): anlamlarından biri ortak olan ikinci kelime
    ("hoş geldin" / "hoş geldin, merhaba sana") iki doğru cevap doğurur, atlanır */
export function pickWords(words: SheetWord[], count: number, seed: number, unique = false): SheetWord[] {
  const seen = new Set<string>();
  return seeded(words, seed).filter((w) => {
    if (!unique) return true;
    const parts = w.tr.toLocaleLowerCase('tr').split(/[,;/]/).map((x) => x.trim()).filter(Boolean);
    if (parts.some((x) => seen.has(x))) return false;
    parts.forEach((x) => seen.add(x));
    return true;
  }).slice(0, count || undefined);
}

/** Ünite takımının ilk karışımı üniteye göre değişir: yoksa eşleştirmenin cevap sırası bütün ünitelerde aynı olurdu */
export const seedOf = (title: string) => [...title].reduce((h, c) => (h * 31 + c.codePointAt(0)!) % 99991, 7) + 1;

export type Pack = { match: SheetWord[]; mean: SheetWord[]; write: SheetWord[]; trace: SheetWord[] };
const bareLen = (w: SheetWord) => strip(w.ar).length;
/** Ünite takımının soruları: "anlamını yaz" ve "Arapçasını yaz" önce farklı kelimeleri sorar; üstünden gitmeye kısa kelimeler girer */
export function packOf(words: SheetWord[], seed: number, size = 20): Pack {
  const mean = seeded(words, seed).slice(0, size);
  const rest = seeded(words, seed).slice(size);
  const write = [...rest, ...seeded(mean, seed + 5)].filter((w) => bareLen(w) <= 16).slice(0, size);
  const short = words.filter((w) => bareLen(w) <= 9 && !strip(w.ar).includes(' '));
  return { match: pickWords(words, size, seed + 2, true), mean, write, trace: seeded(short.length >= 10 ? short : words, seed + 4).slice(0, 10) };
}
