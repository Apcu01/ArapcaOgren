/* Yazı atölyesi: "Doğru harfi seç" alıştırmasının soru üreticisi (sınırsız pratik biçiminde).
   Kelimeler ve yanlış yazımları sunucudan gelir (/api/yazma/alistirma): yanlış yazımlar gerçek bir kelime olmayacak şekilde seçilir. */
import { shuffle } from './text';
import type { EQ } from './endless';
import { groupById } from './spelling';

export type DrillItem = {
  /** Harekeli kelime, harekesiz yazımı ve anlamı */
  ar: string; bare: string; tr: string;
  /** Sorulan harfin grubu (SPELL_GROUPS) */
  g: string;
  /** Kelimenin yanlış yazımları (harekesiz) */
  wrong: string[];
  /** Boşluk sorusu: harfin yeri, doğru harf ve karışan harfler */
  at: number; letter: string; alts: string[];
  /** Cevaptan sonra açıklama ({{...}} Arapça) */
  why: string;
};

const pick = <T,>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)];
const cap = (s: string) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
/** Harfin yerine boşluk: tatvil (ـ) iki yanındaki harfe bağlanır, kelimenin biçimi bozulmaz */
export const gapWord = (it: Pick<DrillItem, 'bare' | 'at'>) => it.bare.slice(0, it.at) + 'ـ▢ـ' + it.bare.slice(it.at + 1);

export const YAZIM_TOPIC = 'yazim';

export function yazimGen(items: DrillItem[]): (() => EQ) | null {
  if (items.length < 4) return null;
  return () => {
    const it = pick(items);
    const g = 'yazim-' + it.g;
    const label = 'Yazım: ' + (groupById(it.g)?.title || it.g);
    const base = { g, label, full: it.ar, fullTr: it.tr, why: it.why, say: it.ar, optAr: true };
    const r = Math.random();
    if (r < 0.35 && it.alts.length) {
      return { ...base, key: 'y-harf' + it.bare, kind: 'yazim-harf', prompt: `Boşluğa hangi harf gelir? (${it.tr})`, ar: gapWord(it), say: it.ar,
        options: shuffle([it.letter, ...it.alts]), a: it.letter };
    }
    if (r < 0.6) {
      return { ...base, key: 'y-dinle' + it.bare, kind: 'yazim-dinle', prompt: 'Dinle: bu kelimenin doğru yazılışı hangisi?', ar: it.ar, listen: true,
        options: shuffle([it.bare, ...it.wrong]), a: it.bare };
    }
    return { ...base, key: 'y-sec' + it.bare, kind: 'yazim-sec', prompt: 'Doğru yazılışı hangisi?', tr: cap(it.tr),
      options: shuffle([it.bare, ...it.wrong]), a: it.bare };
  };
}
