/* Arapça fiil çekimi. Girdi: fiilin 3. tekil eril mazisi ve muzarisi, harekeli (كَتَبَ / يَكْتُبُ).
   Sahih, muzaaf (şeddeli), hemzeli, misal (vav'lı), ecvef (ortası illetli) ve nakıs (sonu illetli) fiillerin hepsini,
   mezid bablarla birlikte çeker. Kök ya da bab bilgisi elle verilmez; mazi ve muzariden çıkarılır.

   Yöntem: yazım önce ses dizisine çevrilir (hemze tek sestir, uzun ünlüler A I U), çekim ses üzerinde yapılır,
   sonuç yeniden yazıya dökülür. Hemzenin koltuğu, آ, şedde ve sonda ى / ا seçimi yalnızca yazma adımında belirlenir.
   Aralık 2026'da sözlükteki bütün fiiller bağımsız bir kütüphaneyle (qutrub, 9 500'den fazla biçim) karşılaştırıldı;
   her fiil türünden örnekler tests/unit/conjugate.test.ts içinde. */

/** Ünsüz ve ardından gelen ünlü: '' cezm, a i u kısa, A I U uzun */
type Seg = { c: string; v: Vow };
type Vow = '' | 'a' | 'i' | 'u' | 'A' | 'I' | 'U';

const FATHA = '\u064E', DAMMA = '\u064F', KASRA = '\u0650', SHADDA = '\u0651', SUKUN = '\u0652';
const SHORT: Record<string, Vow> = { [FATHA]: 'a', [DAMMA]: 'u', [KASRA]: 'i', [SUKUN]: '' };
const MARK: Record<string, string> = { a: FATHA, u: DAMMA, i: KASRA, '': SUKUN };
/** Vasıl hemzesi (yazıda اِ / اُ); kesme hemzesinden (ء) ayrı tutulur */
const WASL = 'ٱ';
const HAMZA = /[أإؤئ]/;

const s = (c: string, v: Vow): Seg => ({ c, v });
const clone = (w: Seg[]) => w.map((x) => ({ ...x }));

/* ---------- Yazı -> ses ---------- */
export function parse(word: string): { w: Seg[]; alifMaqsura: boolean } {
  const out: Seg[] = [];
  const chars = [...word.normalize('NFC')];
  let alifMaqsura = false;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    // Bu harfin işaretleri
    let sh = false, v: Vow | null = null;
    let j = i + 1;
    for (; j < chars.length && /[\u064B-\u0652\u0670]/.test(chars[j]); j++) {
      if (chars[j] === SHADDA) sh = true;
      else if (chars[j] === '\u0670') v = 'A'; // hançer elif: هٰذَا
      else if (chars[j] in SHORT) v = SHORT[chars[j]];
    }
    const prev = out[out.length - 1];
    if (ch === 'آ') { out.push(s('ء', 'A')); i = j - 1; continue; }
    if (v === null && !sh && prev) {
      // İşaretsiz ا و ي ى: önceki kısa ünlüyü uzatır
      if ((ch === 'ا' || ch === 'ى') && prev.v === 'a') { prev.v = 'A'; alifMaqsura = ch === 'ى'; i = j - 1; continue; }
      if (ch === 'و' && prev.v === 'u') { prev.v = 'U'; i = j - 1; continue; }
      if (ch === 'ي' && prev.v === 'i') { prev.v = 'I'; i = j - 1; continue; }
    }
    const c = ch === 'ا' ? WASL : HAMZA.test(ch) ? 'ء' : ch;
    if (sh) out.push(s(c, ''));
    out.push(s(c, v ?? ''));
    i = j - 1;
  }
  return { w: out, alifMaqsura };
}

/* ---------- Ses -> yazı ---------- */
const RANK: Record<string, number> = { i: 3, I: 3, u: 2, U: 2, a: 1, A: 1, '': 0 };
/** Kelime içinde ya da sonunda hemzenin koltuğu */
function seat(prev: Vow, own: Vow, last: boolean) {
  if (last && own === '') return ({ a: 'أ', u: 'ؤ', i: 'ئ' } as Record<string, string>)[prev] ?? 'ء';
  if (last && RANK[own] < 4) {
    // Sonda (يَقْرَأُ, يَجِيءُ, جَاءَ): yalnızca önceki kısa ünlüye bakılır
    return ({ a: 'أ', u: 'ؤ', i: 'ئ' } as Record<string, string>)[prev] ?? 'ء';
  }
  if (prev === 'I') return 'ئ';
  const r = Math.max(RANK[prev], RANK[own]);
  if (r === 3) return 'ئ';
  if (r === 2) return prev === 'U' && (own === 'a' || own === 'A') ? 'ء' : 'ؤ';
  return prev === 'A' ? 'ء' : 'أ';
}

type WriteOpts = {
  /** Sondaki uzun a: ى mi ا mı */
  endA?: 'ى' | 'ا';
  /** Çoğul vavından sonraki okunmayan elif (كَتَبُوا) */
  silentAlif?: boolean;
};
function write(w: Seg[], { endA = 'ا', silentAlif = false }: WriteOpts = {}): string {
  let out = '';
  for (let i = 0; i < w.length; i++) {
    const { c, v } = w[i];
    const next = w[i + 1];
    // Aynı ünsüz cezmli + harekeli: şedde
    if (next && next.c === c && v === '' && c !== WASL) {
      out += c === 'ء' ? 'أ' : c;
      out += SHADDA;
      i++;
      out += vowel(next.v, i === w.length - 1, endA);
      continue;
    }
    if (c === WASL) { out += 'ا' + MARK[v]; continue; }
    if (c === 'ء') {
      const last = i === w.length - 1;
      if (i === 0) {
        if (v === 'A') { out += 'آ'; continue; }
        out += (v === 'i' || v === 'I' ? 'إ' : 'أ') + vowel(v, last, endA);
        continue;
      }
      const prev = w[i - 1].v;
      const lastShort = last && !'AIU'.includes(v || '-');
      const h = seat(prev, v, lastShort);
      if (h === 'أ' && v === 'A' && !(last && endA === 'ى')) { out += 'آ'; continue; }
      out += h + vowel(v, last, endA);
      continue;
    }
    out += c + vowel(v, i === w.length - 1, endA);
  }
  // Harekeler sözlükteki sırayla saklanır (NFC), böylece yazım birebir karşılaştırılabilir
  return (silentAlif ? out + 'ا' : out).normalize('NFC');
}
function vowel(v: Vow, last: boolean, endA: 'ى' | 'ا') {
  if (v === 'A') return FATHA + (last ? endA : 'ا');
  if (v === 'I') return KASRA + 'ي';
  if (v === 'U') return DAMMA + 'و';
  return MARK[v];
}

/* ---------- Okunuş (sitedeki yazım biçimiyle: ketebe, yektubu, dehale) ---------- */
const LAT: Record<string, string> = {
  'ب': 'b', 'ت': 't', 'ث': 's', 'ج': 'c', 'ح': 'h', 'خ': 'h', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ş', 'ص': 's', 'ض': 'd',
  'ط': 't', 'ظ': 'z', 'ع': '‘', 'غ': 'ğ', 'ف': 'f', 'ق': 'k', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'v', 'ي': 'y', 'ء': "'"
};
/** Üstünü "a" okutan harfler; ötekilerde "e" */
const BACK = new Set([...'حخصضطظعغق']);
/** Esresi "ı" okunan kalın harfler */
const HARD = new Set([...'صق']);
/** Üstün "a" mı "e" mi okunur: kalın harfte (dehale), kalın harfle kapanan hecede (yahrucu, ağlaka), sad / tı / zı önünde (nazara),
    ra ise kalın harften sonra ya da kelime sonunda (harace, şekera) "a" */
function opensToA(w: Seg[], i: number) {
  const { c } = w[i], next = w[i + 1];
  if (BACK.has(c)) return true;
  if (next && BACK.has(next.c) && next.v === '') return true;
  if (next && 'صطظ'.includes(next.c) && !isLong(next.v)) return true;
  return c === 'ر' && (i === w.length - 1 || BACK.has(w[i - 1]?.c) || (w[i - 1]?.c === 'ر' && BACK.has(w[i - 2]?.c)));
}
/** Sözlükteki okunuştan öğrenilen ünlüler: ünsüz + sonraki ünsüz -> a/e ya da i/ı (fetaha: ت+ح -> a) */
type Hints = Map<string, string>;
const hintKey = (w: Seg[], i: number) => w[i].c + w[i].v + (w[i + 1]?.c ?? '#');

export function read(w: Seg[], hints?: Hints, at?: (i: number, pos: number) => void): string {
  let out = '';
  w.forEach(({ c, v }, i) => {
    if (c !== WASL && !(c === 'ء' && i === 0)) {
      // Okunuşta iki ünlü arasındaki hemze yazılmaz (seele, karae); ünsüzle yan yanaysa kesme işareti olur
      const between = c === 'ء' && v !== '' && w[i - 1]?.v !== '';
      if (!between) out += LAT[c] ?? '';
    }
    if (v === 'a' || v === 'i') {
      at?.(i, out.length);
      out += hints?.get(hintKey(w, i)) ?? (v === 'a' ? (opensToA(w, i) ? 'a' : 'e') : HARD.has(c) && i < w.length - 1 ? 'ı' : 'i');
    }
    else if (v === 'u') out += 'u';
    else if (v === 'A') out += 'â';
    else if (v === 'I') out += 'î';
    else if (v === 'U') out += 'û';
  });
  return out;
}

/** Bilinen okunuşla (fetaha) kuralın ürettiği okunuş aynı uzunluktaysa ünlüleri bilinenden alır */
function learn(hints: Hints, w: Seg[], tl?: string) {
  if (!tl || read(w).length !== tl.length) return;
  read(w, undefined, (i, pos) => { if ('aeiı'.includes(tl[pos])) hints.set(hintKey(w, i), tl[pos]); });
}

/** Harekeli tek kelimenin okunuşu (kitâbe, muğannin): sondaki yuvarlak te okunmaz, tenvin söylenir */
export function readAr(word: string): string {
  const t = word.normalize('NFC');
  const nun = /[\u064B-\u064D]\u0651?$/.test(t) || /[\u064B-\u064D]/.test(t.slice(-3)) ? 'n' : '';
  const plain = t.replace(/\u064B/g, FATHA).replace(/\u064C/g, DAMMA).replace(/\u064D/g, KASRA);
  return read(parse(plain).w.filter((x, i, a) => !(x.c === 'ة' && i === a.length - 1))) + nun;
}

/* ---------- Fiilin çözümü ---------- */
type Kind = 'sound' | 'gem' | 'hollow' | 'defective';
export type VerbKind = Kind;

type Parsed = { mazi: Seg[]; muz: Seg[]; mk: Kind; uk: Kind; mAlif: 'ى' | 'ا'; /** نَسِيَ türü: sonu -iye */ iya: boolean; form4: boolean };

const isLong = (v: Vow) => v === 'A' || v === 'I' || v === 'U';

function analyse(maziAr: string, muzAr: string): Parsed {
  const m = parse(maziAr), u = parse(muzAr);
  const mazi = m.w, muz = u.w;
  const L = mazi[mazi.length - 1], P = mazi[mazi.length - 2];
  let mk: Kind = 'sound', iya = false;
  if (L.v === 'A') mk = 'defective';
  else if (L.c === 'ي' && P?.v === 'i') { mk = 'defective'; iya = true; }
  else if (P && P.c === L.c && P.v === '') mk = 'gem';
  else if (P?.v === 'A') mk = 'hollow';
  const l = muz[muz.length - 1], p = muz[muz.length - 2];
  let uk: Kind = 'sound';
  if (isLong(l.v)) uk = 'defective';
  else if (p.c === l.c && p.v === '') uk = 'gem';
  else if (isLong(p.v)) uk = 'hollow';
  // أَفْعَلَ babı: mazi hemze ile başlar, muzari ön eki ötrelidir ve babın hemzesi muzaride düşer.
  // Kökü hemzeli tef‘îl (أَكَّدَ / يُؤَكِّدُ) bundan ayrılır: orada hemze harekeli olarak kalır.
  const form4 = mazi[0].c === 'ء' && muz[0].v !== 'a' && !(muz[1].c === 'ء' && muz[1].v !== '');
  return { mazi, muz, mk, uk, mAlif: m.alifMaqsura ? 'ى' : 'ا', iya, form4 };
}

/* ---------- Kişiler: Türkçe sarf kitaplarındaki 14'lü sıra ---------- */
export const PERSONS = [
  { ar: 'هُوَ', tl: 'huve', tr: 'o (erkek)' },
  { ar: 'هُمَا', tl: 'humâ', tr: 'o ikisi (erkek)' },
  { ar: 'هُمْ', tl: 'hum', tr: 'onlar (erkek)' },
  { ar: 'هِيَ', tl: 'hiye', tr: 'o (kadın)' },
  { ar: 'هُمَا', tl: 'humâ', tr: 'o ikisi (kadın)' },
  { ar: 'هُنَّ', tl: 'hunne', tr: 'onlar (kadın)' },
  { ar: 'أَنْتَ', tl: 'ente', tr: 'sen (erkek)' },
  { ar: 'أَنْتُمَا', tl: 'entumâ', tr: 'siz ikiniz (erkek)' },
  { ar: 'أَنْتُمْ', tl: 'entum', tr: 'siz (erkek)' },
  { ar: 'أَنْتِ', tl: 'enti', tr: 'sen (kadın)' },
  { ar: 'أَنْتُمَا', tl: 'entumâ', tr: 'siz ikiniz (kadın)' },
  { ar: 'أَنْتُنَّ', tl: 'entunne', tr: 'siz (kadın)' },
  { ar: 'أَنَا', tl: 'ene', tr: 'ben' },
  { ar: 'نَحْنُ', tl: 'nahnu', tr: 'biz' }
] as const;

export type Cell = { ar: string; tl: string };
type Form = { w: Seg[]; o?: WriteOpts };

/* ---------- Mazi ---------- */
const MAZI_SUFFIX: Seg[][] = [
  [], [], [], [], [],
  [s('ن', 'a')],
  [s('ت', 'a')], [s('ت', 'u'), s('م', 'A')], [s('ت', 'u'), s('م', '')],
  [s('ت', 'i')], [s('ت', 'u'), s('م', 'A')], [s('ت', 'u'), s('ن', ''), s('ن', 'a')],
  [s('ت', 'u')], [s('ن', 'A')]
];

/** Ünsüzle başlayan ekten önceki gövde: كَتَبْـ قُلْـ مَرَرْـ مَشَيْـ */
function maziBeforeCons(p: Parsed): Seg[] {
  const w = clone(p.mazi);
  const last = w[w.length - 1];
  if (p.mk === 'defective') {
    if (p.iya) { w.pop(); w[w.length - 1].v = 'I'; return w; }
    last.v = 'a';
    w.push(s(p.mAlif === 'ا' ? 'و' : 'ي', ''));
    return w;
  }
  last.v = '';
  if (p.mk === 'hollow') {
    const h = w[w.length - 2];
    // Üç harflilerde kısalan ünlü muzariden gelir: yekûlu -> kultu, yebî‘u -> bi‘tu, yenâmu -> nimtu; mezidlerde üstün kalır
    const base = p.mazi.length === 2;
    const mu = p.muz[p.muz.length - 2].v;
    h.v = base ? (mu === 'U' ? 'u' : 'i') : 'a';
    return w;
  }
  if (p.mk === 'gem') return splitGem(w, 'a');
  return w;
}

/** Şeddeyi çözer: merra -> merar-, ehabbe -> ahbeb-, yemurru -> yemrur-, ihtemme -> ihtemem- */
function splitGem(w: Seg[], fill: Vow): Seg[] {
  const n = w.length;
  const c1 = w[n - 3], g = w[n - 2], before = w[n - 4];
  if (before && before.v !== '') { g.v = c1.v; c1.v = ''; }
  else g.v = fill;
  return w;
}

function mazi(p: Parsed): Form[] {
  const cons = maziBeforeCons(p);
  const v = (last: Vow, extra: Seg[] = [], o?: WriteOpts): Form => {
    const w = clone(p.mazi);
    w[w.length - 1].v = last;
    return { w: [...w, ...extra], o };
  };
  let vowelled: Form[];
  if (p.mk === 'defective' && !p.iya) {
    const weak = p.mAlif === 'ا' ? 'و' : 'ي';
    vowelled = [
      { w: clone(p.mazi), o: { endA: p.mAlif } },
      v('a', [s(weak, 'A')]),
      v('a', [s('و', '')], { silentAlif: true }),
      v('a', [s('ت', '')]),
      v('a', [s('ت', 'A')])
    ];
  } else if (p.iya) {
    const pl = clone(p.mazi).slice(0, -1);
    pl[pl.length - 1].v = 'U';
    vowelled = [v('a'), v('A'), { w: pl, o: { silentAlif: true } }, v('a', [s('ت', '')]), v('a', [s('ت', 'A')])];
  } else {
    vowelled = [v('a'), v('A'), v('U', [], { silentAlif: true }), v('a', [s('ت', '')]), v('a', [s('ت', 'A')])];
  }
  return MAZI_SUFFIX.map((suf, i) => (i < 5 ? vowelled[i] : { w: [...clone(cons), ...suf.map((x) => ({ ...x }))] }));
}

/* ---------- Muzari ---------- */
export type Mood = 'marfu' | 'mansub' | 'meczum';
const PREFIX = ['ي', 'ي', 'ي', 'ت', 'ت', 'ي', 'ت', 'ت', 'ت', 'ت', 'ت', 'ت', 'ء', 'ن'];
/** Ek türü: 0 eksiz (yektubu), D ikil, P çoğul eril, F tekil dişil muhatap, N çoğul dişil */
const MUZ_END = ['0', 'D', 'P', '0', 'D', 'N', '0', 'D', 'P', 'F', 'D', 'N', '0', '0'] as const;
type End = (typeof MUZ_END)[number];

function muzariForm(p: Parsed, prefix: string, end: End, mood: Mood): Form {
  const w = clone(p.muz);
  w[0].c = prefix;
  // Hemzeli köklerde ben: e'kulu -> âkulu, u'minu -> ûminu
  if (prefix === 'ء' && w[1].c === 'ء' && w[1].v === '') { w[0].v = w[0].v === 'a' ? 'A' : 'U'; w.splice(1, 1); }
  const last = w[w.length - 1];
  const full = mood === 'marfu';
  const nun = (v: Vow) => (full ? [s('ن', v)] : []);
  if (p.uk === 'defective') {
    const t = last.v; // A I U
    const weak = t === 'U' ? 'و' : 'ي';
    const short: Vow = t === 'A' ? 'a' : t === 'I' ? 'i' : 'u';
    if (end === '0') {
      if (mood === 'meczum') { last.v = short; return { w }; }
      if (mood === 'mansub' && t !== 'A') { last.v = short; w.push(s(weak, 'a')); return { w }; }
      return { w, o: { endA: 'ى' } };
    }
    if (end === 'D') { last.v = short; w.push(s(weak, 'A'), ...nun('i')); return { w }; }
    if (end === 'P') {
      if (t === 'A') { last.v = 'a'; w.push(s('و', ''), ...nun('a')); }
      else { last.v = 'U'; w.push(...nun('a')); }
      return { w, o: { silentAlif: !full } };
    }
    if (end === 'F') {
      if (t === 'A') { last.v = 'a'; w.push(s('ي', ''), ...nun('a')); }
      else { last.v = 'I'; w.push(...nun('a')); }
      return { w };
    }
    if (t === 'A') { last.v = 'a'; w.push(s('ي', ''), s('ن', 'a')); }
    else w.push(s('ن', 'a'));
    return { w };
  }
  if (end === 'N') {
    last.v = '';
    if (p.uk === 'hollow') shorten(w);
    if (p.uk === 'gem') splitGem(w, 'i');
    w.push(s('ن', 'a'));
    return { w };
  }
  if (end === '0') {
    if (mood === 'marfu') last.v = 'u';
    else if (mood === 'mansub') last.v = 'a';
    else if (p.uk === 'gem') last.v = 'a'; // lem yemurra
    else { last.v = ''; if (p.uk === 'hollow') shorten(w); }
    return { w };
  }
  last.v = end === 'D' ? 'A' : end === 'P' ? 'U' : 'I';
  w.push(...nun(end === 'D' ? 'i' : 'a'));
  return { w, o: { silentAlif: end === 'P' && !full } };
}
/** Ecvefte cezmden önce uzun ünlü kısalır: yekûlu -> yekul */
function shorten(w: Seg[]) {
  const h = w[w.length - 2];
  h.v = h.v === 'A' ? 'a' : h.v === 'I' ? 'i' : 'u';
}

const muzari = (p: Parsed, mood: Mood) => PREFIX.map((x, i) => muzariForm(p, x, MUZ_END[i], mood));

/* ---------- Emir: meczum muhatap biçiminden ön ek atılarak ---------- */
function themeVowel(p: Parsed): Vow {
  const w = p.muz;
  if (p.uk === 'defective') return w[w.length - 1].v === 'U' ? 'u' : 'i';
  return w[w.length - (p.uk === 'gem' ? 3 : 2)].v;
}
/** Emri kurala uymayan fiiller: hemze tamamen düşer (kul, huz, mur) */
const DROP_HAMZA = new Set(['أَكَلَ', 'أَخَذَ', 'أَمَرَ']);

function emir(p: Parsed, maziAr: string): Form[] {
  return [6, 7, 8, 9, 10, 11].map((i) => {
    const f = muzariForm(p, 'ت', MUZ_END[i], 'meczum');
    let w = f.w.slice(1);
    // âmin: babın hemzesiyle kökün cezmli hemzesi birleşir (آمِنْ)
    if (p.form4) w = w[0].c === 'ء' ? [s('ء', 'A'), ...w.slice(1)] : [s('ء', 'a'), ...w];
    else if (w[0].v === '') {
      if (DROP_HAMZA.has(maziAr)) w = w.slice(1);
      else w = [s(WASL, themeVowel(p) === 'u' ? 'u' : 'i'), ...w];
    }
    return { w, o: f.o };
  });
}

export type Conjugation = {
  mazi: Cell[];
  muzari: Cell[];
  mansub: Cell[];
  meczum: Cell[];
  /** Sırasıyla: ente, entumâ, entum, enti, entumâ, entunne */
  emir: Cell[];
  kind: VerbKind;
};

/** Fiilin bütün kişilere göre çekimi. tl verilirse (sözlükteki okunuş) bütün tablo o okunuşla uyumlu yazılır. */
export function conjugate(maziAr: string, muzAr: string, tl?: { mazi?: string; muzari?: string }): Conjugation {
  const p = analyse(maziAr, muzAr);
  const past: Hints = new Map(), present: Hints = new Map();
  learn(past, p.mazi, tl?.mazi);
  learn(present, p.muz, tl?.muzari);
  const cell = (h: Hints) => (f: Form): Cell => ({ ar: write(f.w, f.o), tl: read(f.w, h) });
  return {
    mazi: mazi(p).map(cell(past)),
    muzari: muzari(p, 'marfu').map(cell(present)),
    mansub: muzari(p, 'mansub').map(cell(present)),
    meczum: muzari(p, 'meczum').map(cell(present)),
    emir: emir(p, maziAr).map(cell(present)),
    kind: p.mk !== 'sound' ? p.mk : p.uk
  };
}
