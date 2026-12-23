import { wordSlug } from './slug';

/* Kelime sayfalarının arama metinleri.
   Search Console'da iki tür arama öne çıkıyor:
   - Arapçadan Türkçeye: "nahnu ne demek". Başlıktaki okunuş bunu zaten karşılıyor.
   - Türkçeden Arapçaya: "arapça pembe ne demek", "kitap arapça yazılışı". Bunlar için başlıkta ve metinde Türkçe karşılık da geçmeli.
   Ayrıca okunuş farklı yazılıyor ("nahnü", "mabruk", "sabahunnur"); bu yazılışlar sayfada "Diğer yazılışları" olarak görünür. */

const capTr = (s: string) => (s ? s.charAt(0).toLocaleUpperCase('tr') + s.slice(1) : s);

/** Anlamın ilk ve en yaygın karşılığı: "tebrikler, hayırlı olsun" -> "tebrikler", "ki onlar (erkek)" -> "ki onlar" */
export function primaryMeaning(tr: string) {
  return String(tr || '').split(/[,;(/]/)[0].trim();
}

/** Başlıkta Türkçe karşılık yalnızca kısa ve okunuştan farklıysa gösterilir (uzun açıklamalar başlığı bozar) */
function meaningForTitle(tl: string, tr: string) {
  const m = primaryMeaning(tr);
  if (!m || m.length > 26) return '';
  if (wordSlug(m) === wordSlug(tl)) return '';
  return m;
}

export function wordTitle(w: { tl: string; tr: string; ar: string }) {
  const m = meaningForTitle(w.tl, w.tr);
  return m ? `${capTr(w.tl)} ne demek? Arapça ${m}: ${w.ar}` : `${capTr(w.tl)} ne demek? ${w.ar} Arapça anlamı`;
}

/** root: kökü bilinen kelimede dolu; bilinmeyende açıklama kökten söz etmez */
export function wordDescription(w: { tl: string; tr: string; ar: string; root?: string }) {
  const m = primaryMeaning(w.tr);
  const how = m ? ` ${capTr(m)} Arapçada ${w.ar} diye yazılır, “${w.tl}” diye okunur.` : '';
  return `${capTr(w.tl)} (${w.ar}): ${w.tr}.${how} Harekeli yazılışı, ${w.root ? 'kökü' : 'harf harf çözümü'} ve sesli telaffuzu.`;
}

/** Okunuşun aramalarda karşılaşılan başka yazılışları (en fazla 5, okunuşun kendisi hariç) */
export function spellingVariants(tl: string): string[] {
  const lower = String(tl || '').toLocaleLowerCase('tr').trim();
  if (!lower) return [];
  // Şapkalar ve ayın/hemze işaretleri düşer: "sabâhu'l-hayr" -> "sabahul-hayr"
  // (yalnızca şapkalar: ş, ç, ü gibi Türkçe harfler kalır)
  const plain = lower.replace(/[âà]/g, 'a').replace(/[îì]/g, 'i').replace(/[ûù]/g, 'u').replace(/ê/g, 'e').replace(/ô/g, 'o').replace(/[ʿʾ‘’'`´]/g, '').replace(/\s+/g, ' ');
  const spaced = plain.replace(/-/g, ' ');
  const out = [
    spaced,
    // Türkçe harfsiz yazım: "emşî" -> "emsi"
    wordSlug(plain).replace(/-/g, ' '),
    // Bitişik yazım: "sabahun nur" -> "sabahunnur"
    spaced.includes(' ') ? spaced.replace(/ /g, '') : '',
    // Kulağa göre ü (tek kelimede): "nahnu" -> "nahnü", "entum" -> "entüm"
    /u/.test(spaced) && !spaced.includes(' ') ? spaced.replace(/u/g, 'ü') : '',
    // İngilizce/Arapça kaynaklardaki a: "mebruk" -> "mabruk", "ellezine" -> "allazina"
    /e/.test(spaced) ? spaced.replace(/e/g, 'a') : ''
  ];
  const seen = new Set([lower, lower.replace(/-/g, ' ')]);
  return out.filter((v) => v && v.length > 1 && !seen.has(v) && (seen.add(v), true)).slice(0, 5);
}
