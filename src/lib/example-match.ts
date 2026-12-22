import { cleanText } from './text';

/* Cümledeki kelimeyi sözlük kaydıyla eşleştirme. Harekeler korunur (مِنْ / مَنْ karışmasın); yalnızca cümle içinde
   değişen parçalar yok sayılır: belirtme takısı, ve- / bi- / li- ön ekleri, son hareke, tenvin ve iyelik ekleri. */

const M = '[\u064B-\u0652\u0670]*';
const F = '\u064E', K = '\u0650';

/** Son hareke ya da tenvin düşmüş, yazım farkları giderilmiş biçim */
function base(w: string) {
  return w
    .replace(/[.،؛:!؟?"«»]/g, '')
    .replace(/^اِ/, 'ا')
    .replace(/\u064B(\u0651?)[اى]?$/, '$1')
    .replace(/[\u064C\u064D](\u0651?)$/, '$1')
    .replace(/[\u064E\u064F\u0650\u0652](\u0651?)$/, '$1');
}

/** Cümledeki bir parçanın karşılık gelebileceği yazımlar (en yalını sonda) */
export function tokenKeys(raw: string): string[] {
  const t = cleanText(raw);
  const out = new Set<string>([base(t)]);
  const heads = [t];
  const conj = t.match(new RegExp(`^و${F}(.{2,})$`)) ?? t.match(new RegExp(`^[بل]${K}(.{2,})$`)) ?? t.match(new RegExp(`^س${F}([أيتن][\u064E\u064F].{2,})$`));
  if (conj) { heads.push(conj[1]); if (/^ل\u0652?/.test(conj[1])) heads.push('ا' + conj[1]); }
  for (const h of heads) {
    out.add(base(h));
    const art = h.match(/^ال\u0652?(.+)$/);
    // Şemsî harfin şeddesi takıdandır: الشَّمْس -> شَمْس
    if (art) out.add(base(art[1].replace(new RegExp(`^(.)(${M})`), (_, c: string, m: string) => c + m.replace('\u0651', ''))));
  }
  // İyelik ekleri: كِتَابَكَ -> كِتَاب, عَمَّتِي -> عَمَّة (هُنَاكَ ve أَيُّهَا gibi kendi başına kelimeler değil)
  for (const k of [...out]) {
    if (/^(هُنَاك|أَيُّهَا)$/.test(k)) continue;
    const s = k.match(/^(.{3,}?)[\u064E\u064F\u0650]?(\u0651?)(?:ي|ك|ه|هَا|نَا|هُم|كُم)$/);
    if (s && s[1].replace(/[\u064B-\u0652\u0670]/g, '').length >= 2) {
      const stem = s[1] + s[2];
      out.add(stem);
      if (stem.endsWith('ت')) out.add(stem.slice(0, -1) + 'ة');
    }
  }
  return [...out].filter(Boolean);
}

/** Sözlük kaydının karşılaştırma biçimi: tek kelimeyse tek anahtar, kalıpsa ("مِنْ فَضْلِكَ") kelime dizisi */
export const wordKeys = (ar: string) => cleanText(ar).split(/\s+/).map(base).filter(Boolean);

/** Noktalamasız, birebir yazım */
export const plainToken = (s: string) => cleanText(s).replace(/[.،؛:!؟?"«»]/g, '');
const endVowel = (s: string) => plainToken(s).match(/([\u064E\u064F\u0650])\u0651?$/)?.[1];
/** Harf, zamir ve fiillerin son harekesi değişmez: عَمَّ "ne hakkında", عَمِّي "amcam" cümlesinde görünmemeli */
export const sameEnding = (token: string, word: string) => { const v = endVowel(word); return !v || endVowel(token) === v; };
