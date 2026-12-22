import { LETTERS } from './alphabet';
import { strip } from './text';

/* Arapça bir yazımı harf harf açıklar ("kitap Arapça nasıl yazılır?"): kelime ve isim sayfalarındaki "harf harf yazılışı" bölümü.
   Her harfin adı, harekesiyle okunuş bilgisi ve kelimenin içinde aldığı biçim yazımdan çıkarılır; elle veri girilmez. */

export type SpelledLetter = {
  /** Harfin yalın biçimi, harekesiz: ك */
  letter: string;
  /** Kelimenin içindeki biçimi, harekesiyle (birleşme sıfır genişlikli bağlayıcıyla gösterilir) */
  shape: string;
  name: string;
  /** "esre", "şeddeli, üstün"; hareke yoksa boş */
  marks: string;
  position: 'başta' | 'ortada' | 'sonda' | 'ayrı';
};

const ZWJ = '\u200D';
const NAMES: Record<string, string> = {
  ...Object.fromEntries(LETTERS.map((l) => [l[0], l[1]])),
  'أ': 'Hemzeli elif', 'إ': 'Hemzeli elif (hemze altta)', 'آ': 'Medli elif', 'ٱ': 'Vasıl elifi', 'ء': 'Hemze', 'ؤ': 'Vav üstünde hemze',
  'ئ': 'Ye üstünde hemze', 'ة': 'Yuvarlak te', 'ى': 'Elif maksure (noktasız ye)'
};
const MARKS: Record<string, string> = {
  '\u064E': 'üstün', '\u0650': 'esre', '\u064F': 'ötre', '\u0652': 'cezm', '\u0651': 'şeddeli', '\u064B': 'iki üstün', '\u064C': 'iki ötre', '\u064D': 'iki esre', '\u0670': 'küçük (hançer) elif'
};
/** Kendinden sonraki harfe bitişmeyen harfler */
const NO_JOIN = new Set([...'اأإآٱدذرزوؤةىء']);
const isMark = (c: string) => /[\u064B-\u065F\u0670]/.test(c);

/** Kelime kelime, harf harf çözümleme. Bilinmeyen karakter (rakam, noktalama) atlanır. */
export function spellOut(ar: string): SpelledLetter[][] {
  return String(ar || '').normalize('NFC').replace(/ـ/g, '').split(/\s+/).map((word) => {
    const units: { c: string; m: string[] }[] = [];
    for (const ch of word) {
      if (isMark(ch)) units.at(-1)?.m.push(ch);
      else if (NAMES[ch]) units.push({ c: ch, m: [] });
    }
    return units.map((u, i) => {
      const prev = units[i - 1];
      // Hemze (ء) hiçbir harfe bağlanmaz
      const before = !!prev && !NO_JOIN.has(prev.c) && u.c !== 'ء';
      const after = i < units.length - 1 && !NO_JOIN.has(u.c) && units[i + 1].c !== 'ء';
      // Şedde her zaman önce söylenir: "şeddeli, üstün"
      const marks = [...u.m].sort((a, b) => Number(b === '\u0651') - Number(a === '\u0651'));
      return {
        letter: u.c,
        shape: (before ? ZWJ : '') + u.c + u.m.join('') + (after ? ZWJ : ''),
        name: NAMES[u.c],
        marks: marks.map((m) => MARKS[m]).filter(Boolean).join(', '),
        position: before && after ? 'ortada' : before ? 'sonda' : after ? 'başta' : 'ayrı'
      } as SpelledLetter;
    });
  }).filter((w) => w.length);
}

/** Harekesiz yazım: gazete, kitap ve internette kelime böyle görünür */
export const bareSpelling = (ar: string) => strip(ar).trim();

/** "kef, te, elif, be": okuma sırasıyla harf adları */
export const letterNames = (ar: string) => spellOut(ar).map((w) => w.map((l) => l.name.toLocaleLowerCase('tr').replace(/ \(.*/, '')).join(', ')).join(' / ');
