/* Yazı atölyesi: yazım denetimi (sunucu, tarayıcı ve testler ortak kullanır; veritabanına bağlı değildir).

   Türkçe konuşanlar, Türkçede aynı okunan Arapça harfleri karıştırır: ع / ا / ء, ز / ذ / ظ / ض, د / ض, س / ص / ث, ت / ط,
   ه / ح / خ, ك / ق; kelime sonunda ة / ه / ت ve ى / ا. Harfi bilmemekten değil, kelimenin hangi harfle yazıldığını
   hatırlamamaktan olur.

   Denetim: yazılan kelime bilinen kelimelerde (sözlük, ders kelimeleri, okuma metinleri) varsa doğrudur. Önündeki
   و ف ب ل ك س ال ve sonundaki ekler (ـه ـها ـي ـنا ـون ـات ...) ayrılarak da bakılır. Yoksa kelime, yalnızca bu
   harflerin yer değiştirmesiyle ya da ع / ء eklenip çıkarılmasıyla bilinen bir kelimeye dönüşüyor mu diye aranır.
   Dönüşüyorsa yazım hatasıdır ve hangi harfin karıştığı söylenir; dönüşmüyorsa kelime "kontrol edilemedi" sayılır
   (bilinmeyen ama doğru bir kelime olabilir; uydurma düzeltme önerilmez). */
import { cleanText } from './text';

/* ---------- Yazım biçimleri ---------- */
const MARKS = /[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g;
/** Harekesiz yazım: harfler olduğu gibi kalır */
export const bare = (s: string) => cleanText(s).replace(MARKS, '');
/** Karşılaştırma biçimi: hemzeli elifler elife, elif maksûre ve Farsça ye ye'ye, Farsça kef kef'e iner.
 *  Harf sayısı değişmez: bare ile harf harf aynı sıradadır (düzeltmeler bu sayede yazılan harfin yerine konur). */
export const form = (s: string) => bare(s).replace(/[أإآٱ]/g, 'ا').replace(/[ىی]/g, 'ي').replace(/ک/g, 'ك');

/** Metindeki Arapça kelimeler (harekeleriyle) ve metindeki yerleri */
const WORD_RE = /[\u0621-\u063A\u0641-\u064A\u064B-\u065F\u0670\u0671-\u06D3\u0640]+/g;
export function tokenize(text: string): { start: number; end: number; text: string }[] {
  const out: { start: number; end: number; text: string }[] = [];
  for (const m of text.matchAll(WORD_RE)) {
    if (!bare(m[0])) continue;
    out.push({ start: m.index!, end: m.index! + m[0].length, text: m[0] });
  }
  return out;
}
/** Metindeki Arapça kelime sayısı */
export const countWords = (text: string) => tokenize(text).length;

/* ---------- Karışan harfler ---------- */
export type SpellGroupId = 'ayn' | 'z' | 'd' | 's' | 't' | 'h' | 'k' | 'ta' | 'ya' | 'elif';
export type SpellGroup = { id: SpellGroupId; title: string; letters: string[]; tip: string };

export const SPELL_GROUPS: SpellGroup[] = [
  { id: 'ayn', title: 'ع, ا ve ء', letters: ['ع', 'ا', 'ء'],
    tip: 'Ayn (ع) bir ünsüzdür, elif (ا) ise ya uzatma harfidir ya da hemzeyi (ء) taşır. Türkçede ayn çoğu zaman duyulmaz ya da kesme işaretiyle yazılır: ilim, ömür, saat, cuma.' },
  { id: 'z', title: 'ز, ذ, ظ ve ض', letters: ['ز', 'ذ', 'ظ', 'ض'],
    tip: 'Dördü de Türkçede z diye okunur. ز düz z (zaman), ذ peltek z (zikir, lezzet), ظ kalın z (zalim, nazar), ض kalın d (Ramazan, farz).' },
  { id: 'd', title: 'د ve ض', letters: ['د', 'ض'],
    tip: 'د Türkçedeki d; ض ağzı dolduran kalın bir d. Türkçede ض çoğu zaman d ya da z olur: kadı, hazır, Ramazan.' },
  { id: 's', title: 'س, ص ve ث', letters: ['س', 'ص', 'ث'],
    tip: 'س ince s (selam, sene), ص kalın s (sabır, sahip), ث peltek s (sabit, misal, hadis). Üçü de Türkçede s olur.' },
  { id: 't', title: 'ت ve ط', letters: ['ت', 'ط'],
    tip: 'ت ince t (tamam, tarih), ط kalın t (talebe, tabiat, şart).' },
  { id: 'h', title: 'ه, ح ve خ', letters: ['ه', 'ح', 'خ'],
    tip: 'ه hafif h (hediye, hilal), ح boğazdan nefesli h (hayat, hal), خ hırıltılı h (haber, hata). Üçü de Türkçede h olur.' },
  { id: 'k', title: 'ك ve ق', letters: ['ك', 'ق'],
    tip: 'ك ince k (kitap, kelime), ق kalın k (kalem, kalp, kadim). Kalın ünlülerle (a, ı, o, u) gelen k çoğu zaman ق olur.' },
  { id: 'ta', title: 'ة, ه ve ت (kelime sonunda)', letters: ['ة', 'ه', 'ت'],
    tip: 'Dişil isimlerin sonundaki tâ merbûta (ة) iki noktalıdır ve durakta "e/a" okunur: مدرسة. Ek gelince açık t (ت) olur: مدرستي. Noktasız ه ise kelimenin kendi harfidir ya da "onun" ekidir.' },
  { id: 'ya', title: 'ى ve ا (kelime sonunda)', letters: ['ى', 'ا'],
    tip: 'Kelime sonundaki uzun a bazen noktasız ye (ى, elif maksûre) ile yazılır: على، إلى، مستشفى. Kökünün son harfi ي olan kelimelerde böyledir.' },
  { id: 'elif', title: 'Yazılmayan elif (هذا، لكن)', letters: [],
    tip: 'Birkaç sık kelimede a uzun okunur ama elif yazılmaz: هذا (hâzâ), هذه، ذلك (zâlike), لكن (lâkin), هؤلاء، الله، الرحمن.' }
];
export const groupById = (id: string) => SPELL_GROUPS.find((g) => g.id === id);

export const LETTER_NAME: Record<string, string> = {
  'ا': 'elif', 'أ': 'hemzeli elif', 'إ': 'hemzeli elif', 'آ': 'medli elif', 'ء': 'hemze', 'ؤ': 'vav üstünde hemze', 'ئ': 'ye üstünde hemze',
  'ع': 'ayn', 'ز': 'ze', 'ذ': 'zel', 'ظ': 'zı', 'ض': 'dad', 'د': 'dal', 'س': 'sin', 'ص': 'sad', 'ث': 'se', 'ت': 'te', 'ط': 'tı',
  'ه': 'he', 'ح': 'ha', 'خ': 'hı', 'ك': 'kef', 'ق': 'kaf', 'ة': 'tâ merbûta', 'ى': 'elif maksûre', 'ي': 'ye', 'و': 'vav'
};
/** "ayn (ع)" */
export const letterLabel = (ch: string) => (LETTER_NAME[ch] ? `${LETTER_NAME[ch]} ({{${ch}}})` : `{{${ch}}}`);

/** Harfin Türkçedeki karşılığına dair kısa ipucu (doğru harf için gösterilir) */
export const LETTER_TIP: Record<string, string> = {
  'ع': 'Türkçede çoğu zaman duyulmaz ya da kesme işaretiyle yazılır: ilim (علم), ömür (عمر), saat (ساعة), cuma (جمعة), sanat (صنعة).',
  'ء': 'Hemze kısa bir kesilmedir; kelime başında elifin üstünde (أ) ya da altında (إ) yazılır.',
  'ا': 'Elif ünsüz değildir: ünlüyü uzatır (kitâb) ya da hemzeyi taşır.',
  'ز': 'Türkçedeki düz z: zaman (زمان), ziyaret (زيارة), mizan (ميزان).',
  'ذ': 'Peltek z (dil dişlerin arasında): zikir (ذكر), lezzet (لذة), ezan (أذان), zat (ذات).',
  'ظ': 'Kalın z: zalim (ظالم), nazar (نظر), zarf (ظرف), hafıza (حافظة).',
  'ض': 'Kalın d: Ramazan (رمضان), kadı (قاضي), hazır (حاضر), farz (فرض).',
  'د': 'Türkçedeki d: ders (درس), din (دين), medeni (مدني).',
  'س': 'İnce s: selam (سلام), sene (سنة), insan (إنسان).',
  'ص': 'Kalın s: sabır (صبر), sabah (صباح), sahip (صاحب), saf (صف).',
  'ث': 'Peltek s: sabit (ثابت), misal (مثال), hadis (حديث), sevap (ثواب).',
  'ت': 'İnce t: tamam (تمام), tarih (تاريخ), sükût (سكوت).',
  'ط': 'Kalın t: talebe (طلبة), tabiat (طبيعة), şart (شرط), hat (خط).',
  'ه': 'Hafif h: hediye (هدية), hilal (هلال), mühendis (مهندس).',
  'ح': 'Boğazdan nefesli h: hayat (حياة), hal (حال), Ahmet (أحمد), hürriyet (حرية).',
  'خ': 'Hırıltılı h: haber (خبر), hata (خطأ), tarih (تاريخ), hayır (خير).',
  'ك': 'İnce k: kitap (كتاب), kelime (كلمة), mekân (مكان).',
  'ق': 'Kalın k: kalem (قلم), kalp (قلب), kadim (قديم), hakikat (حقيقة).',
  'ة': 'Dişil isimlerin sonundaki iki noktalı tâ merbûta: medrese (مدرسة), saat (ساعة). Ek gelince ت olur: مدرستي.',
  'ى': 'Sondaki uzun a, kökün son harfi ي ise noktasız ye ile yazılır: على، إلى، مستشفى.'
};

/** Aynı grupta karışan harf çiftleri (form harfleriyle) */
const SETS: [SpellGroupId, string, boolean][] = [
  ['ayn', 'اعءؤئ', false], ['z', 'زذظض', false], ['d', 'دض', false], ['s', 'سصث', false],
  ['t', 'تط', false], ['h', 'هحخ', false], ['k', 'كق', false], ['ta', 'ةهت', true]
];
/** İki harf (form) karışan bir çift mi; final: ikisi de kelimenin son harfi; rawA/rawB: yazımdaki asıl harfler (ى için) */
export function groupOf(a: string, b: string, final: boolean, rawA = a, rawB = b): SpellGroupId | null {
  if (a === b) return null;
  for (const [id, set, finalOnly] of SETS) if (set.includes(a) && set.includes(b) && (!finalOnly || final)) return id;
  if ((a === 'ئ' && b === 'ي') || (a === 'ي' && b === 'ئ') || (a === 'ؤ' && b === 'و') || (a === 'و' && b === 'ؤ')) return 'ayn';
  // Sondaki elif maksûre (form'da ي) ile elif
  if (final && ((a === 'ا' && b === 'ي' && rawB === 'ى') || (b === 'ا' && a === 'ي' && rawA === 'ى'))) return 'ya';
  return null;
}
/** Okunduğu hâlde elifi yazılmayan sık kelimeler: yanlış yazım -> doğrusu (form) */
const NO_ALIF: Record<string, string> = {
  'هاذا': 'هذا', 'هاذه': 'هذه', 'هاذان': 'هذان', 'هاذين': 'هذين', 'ذالك': 'ذلك', 'لاكن': 'لكن', 'لاكنه': 'لكنه', 'لاكني': 'لكني',
  'هاؤلاء': 'هؤلاء', 'هاولاء': 'هؤلاء', 'الاه': 'اله', 'اللاه': 'الله', 'الرحمان': 'الرحمن', 'طاها': 'طه'
};
/** Eklenip çıkarılabilen harfler (Türkçede duyulmayanlar) */
const SILENT = 'عء';

/* ---------- Bilinen kelimeler ---------- */
export type VWord = { ar: string; tr: string };
type Cand = { w: VWord; f: string; r: string };
export type Vocab = { known: Set<string>; cands: Cand[]; byKey: Map<string, number[]>; byForm: Map<string, number> };

/** Sözlükte olmasa da her metinde geçen kelimeler */
export const FUNCTION_WORDS: VWord[] = [
  ['في', 'içinde, -de'], ['من', '-den; kim'], ['إلى', '-e, -e doğru'], ['على', 'üstünde'], ['عن', 'hakkında, -den'], ['مع', 'ile'],
  ['هذا', 'bu (eril)'], ['هذه', 'bu (dişil)'], ['ذلك', 'şu (eril)'], ['تلك', 'şu (dişil)'], ['هؤلاء', 'bunlar'], ['الذي', 'ki o (eril)'],
  ['التي', 'ki o (dişil)'], ['الذين', 'ki onlar'], ['هو', 'o (eril)'], ['هي', 'o (dişil)'], ['هم', 'onlar'], ['هن', 'onlar (dişil)'],
  ['أنا', 'ben'], ['أنت', 'sen'], ['أنتم', 'siz'], ['نحن', 'biz'], ['هما', 'o ikisi'], ['كان', 'idi, oldu'], ['كانت', 'idi (dişil)'],
  ['يكون', 'olur'], ['ليس', 'değil'], ['ليست', 'değil (dişil)'], ['لا', 'hayır, değil'], ['لم', '-medi'], ['لن', '-meyecek'],
  ['ما', 'ne; değil'], ['ماذا', 'ne'], ['متى', 'ne zaman'], ['أين', 'nerede'], ['كيف', 'nasıl'], ['كم', 'kaç'], ['لماذا', 'neden'],
  ['هل', 'mi (soru)'], ['نعم', 'evet'], ['و', 've'], ['أو', 'veya'], ['ثم', 'sonra'], ['لكن', 'ama'], ['لأن', 'çünkü'],
  ['إن', 'şüphesiz; eğer'], ['أن', 'ki, -mek'], ['قد', 'muhakkak'], ['كل', 'her, bütün'], ['بعض', 'bazı'], ['عند', 'yanında'],
  ['لدى', 'yanında'], ['بين', 'arasında'], ['حتى', '-e kadar'], ['إذا', 'eğer'], ['كما', 'gibi'], ['جدا', 'çok'], ['أيضا', 'de, dahi'],
  ['يا', 'ey'], ['هناك', 'orada, var'], ['هنا', 'burada'], ['الآن', 'şimdi'], ['فقط', 'sadece'], ['مثل', 'gibi'], ['غير', 'başka'],
  ['بعد', 'sonra'], ['قبل', 'önce'], ['حول', 'etrafında'], ['فوق', 'üstünde'], ['تحت', 'altında'], ['أمام', 'önünde'], ['خلف', 'arkasında'],
  ['دائما', 'her zaman'], ['أحيانا', 'bazen'], ['كثيرا', 'çok'], ['قليلا', 'biraz'], ['لي', 'benim için'], ['له', 'onun için'],
  ['لها', 'onun için (dişil)'], ['لنا', 'bizim için'], ['لك', 'senin için'], ['لكم', 'sizin için'], ['لهم', 'onlar için'],
  ['جميع', 'bütün'], ['أي', 'hangi'], ['أول', 'ilk'], ['آخر', 'son; başka'], ['إلا', '-den başka'], ['أكثر', 'daha çok'], ['أقل', 'daha az']
].map(([ar, tr]) => ({ ar, tr }));

/** Arapça ifadenin kelimeleri (harekesiz) */
const words = (s: string) => bare(s).split(/[^\u0621-\u064A\u0671-\u06D3]+/).filter(Boolean);

/** Bilinen kelimeleri hazırlar. words: anlamıyla kelimeler (düzeltme önerisi olabilirler); extra: yalnızca doğru kabul edilen yazımlar */
export function buildVocab(list: VWord[], extra: string[] = []): Vocab {
  const v: Vocab = { known: new Set(), cands: [], byKey: new Map(), byForm: new Map() };
  for (const w of [...FUNCTION_WORDS, ...list]) {
    const ws = words(w.ar);
    for (const x of ws) v.known.add(form(x));
    // Tek kelimelik kayıtlar düzeltme önerisi olabilir (aynı yazımın ilk anlamı kalır)
    if (ws.length !== 1 || !w.tr) continue;
    const r = ws[0], f = form(r);
    if (f.length < 2 || v.byForm.has(f)) continue;
    // Okuma metinlerindeki kelimeler noktalamasıyla gelir (الْمَدْرَسَةِ.)
    const ar = cleanText(w.ar).replace(/[^\u0621-\u065F\u0670-\u06D3]/g, '');
    const i = v.cands.push({ w: { ar, tr: w.tr }, f, r }) - 1;
    v.byForm.set(f, i);
    for (const k of keysOf(f, r)) { const l = v.byKey.get(k); if (l) l.push(i); else v.byKey.set(k, [i]); }
  }
  for (const s of extra) for (const x of words(s)) v.known.add(form(x));
  return v;
}

/** Aday arama anahtarları: karışan harfler tek işarete iner, ع ve ء (ve elif) düşer.
 *  Sondaki harf birden çok gruba girebildiği için (ه hem ح/خ hem ة ile karışır) birden çok anahtar üretilir. */
function keysOf(f: string, r: string): string[] {
  let keys = [''];
  const n = f.length;
  for (let i = 0; i < n; i++) {
    const c = f[i], last = i === n - 1;
    let opts: string[];
    if ('اعء'.includes(c)) opts = [''];
    else if (c === 'ؤ') opts = ['و', ''];
    else if (c === 'ئ') opts = ['ي', ''];
    else if ('زذظضد'.includes(c)) opts = ['z'];
    else if ('سصث'.includes(c)) opts = ['s'];
    else if (c === 'ت') opts = last ? ['t', 'H'] : ['t'];
    else if (c === 'ط') opts = ['t'];
    else if (c === 'ه') opts = last ? ['h', 'H'] : ['h'];
    else if ('حخ'.includes(c)) opts = ['h'];
    else if (c === 'ة') opts = ['H'];
    else if ('كق'.includes(c)) opts = ['k'];
    else if (c === 'ي' && last && r[i] === 'ى') opts = ['ي', ''];
    else opts = [c];
    if (opts.length === 1) keys = keys.map((k) => k + opts[0]);
    else keys = keys.flatMap((k) => opts.map((o) => k + o)).slice(0, 16);
  }
  return keys;
}
/** Yazılan kelimenin anahtarları: elif sonda elif maksûre de olabilir */
function typedKeys(f: string): string[] {
  const ks = keysOf(f, f);
  return f.endsWith('ي') ? [...new Set([...ks, ...keysOf(f, f.slice(0, -1) + 'ى')])] : ks;
}

/* ---------- Ekler ---------- */
const PREFIXES = ['', 'و', 'ف', 'ب', 'ل', 'ك', 'س', 'ال', 'وال', 'فال', 'بال', 'كال', 'لل', 'ولل', 'فلل', 'وب', 'ول', 'فب', 'فل', 'وس', 'فس', 'وك'];
const SUFFIXES = ['', 'ه', 'ها', 'هم', 'هن', 'هما', 'ك', 'كم', 'كن', 'كما', 'ي', 'ني', 'نا', 'ة', 'ات', 'ون', 'ين', 'ان', 'وا', 'ت', 'تم', 'تن', 'تما', 'ا', 'ية'];

/** ال takısıyla birlikte gelebilen ekler: iyelik ekleri ve fiil ekleri belirli isme gelmez (المدرسه "onun okulu" olamaz) */
const AL_SUFFIXES = new Set(['', 'ة', 'ات', 'ون', 'ين', 'ان', 'ية']);

type Part = { pre: number; suf: number; stem: string };
/** Kelimenin ek ayrılmış hâlleri (kök kısmı en az 2 harf) */
function parts(f: string): Part[] {
  const out: Part[] = [];
  for (const p of PREFIXES) {
    if (!f.startsWith(p)) continue;
    for (const s of SUFFIXES) {
      if (!f.endsWith(s) || f.length - p.length - s.length < 2) continue;
      if (p.includes('ال') || p.endsWith('لل')) { if (!AL_SUFFIXES.has(s)) continue; }
      out.push({ pre: p.length, suf: s.length, stem: f.slice(p.length, f.length - s.length) });
    }
  }
  return out;
}
/** Kök kısmının sözlükteki olası biçimleri: ek gelince ت olan ة, şimdiki zaman önekleri (ت ن ا -> ي), -ات çoğulunun tekili */
function stemForms(p: Part): string[] {
  const s = p.stem, out = [s];
  if (p.suf && s.endsWith('ت')) out.push(s.slice(0, -1) + 'ة');
  if (p.suf === 2 && s.length >= 2) out.push(s + 'ة');
  if (s.length >= 3 && 'تنا'.includes(s[0])) out.push('ي' + s.slice(1));
  return out;
}

/** Kelime (form) bilinen bir yazım mı */
export function isKnown(v: Vocab, f: string) {
  if (v.known.has(f)) return true;
  return parts(f).some((p) => stemForms(p).some((s) => v.known.has(s)));
}

/* ---------- Karşılaştırma ---------- */
export type Edit = {
  /** sub: harf değişmeli; ins: harf eksik; del: harf fazla */
  op: 'sub' | 'ins' | 'del';
  /** Yazılan kelimede (harekesiz) harfin yeri; ins için harfin konacağı yer */
  at: number;
  /** Yazılan ve olması gereken harf (yoksa boş) */
  typed: string;
  right: string;
  g: SpellGroupId;
};

/** Yazılanı adayla harf harf hizalar; yalnızca karışan harf değişimleri ve ع / ء ekleme-çıkarma kabul edilir */
function align(tf: string, tr: string, cf: string, cr: string): { cost: number; edits: Edit[] } | null {
  const n = tf.length, m = cf.length, INF = 99;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(INF));
  dp[0][0] = 0;
  const subCost = (i: number, j: number) => {
    const a = tf[i - 1], b = cf[j - 1];
    if (a === b) return 0;
    return groupOf(a, b, i === n && j === m, tr[i - 1], cr[j - 1]) ? 1 : INF;
  };
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      if (!i && !j) continue;
      let best = INF;
      if (i && j) best = Math.min(best, dp[i - 1][j - 1] + subCost(i, j));
      if (i && SILENT.includes(tf[i - 1])) best = Math.min(best, dp[i - 1][j] + 1);
      if (j && SILENT.includes(cf[j - 1])) best = Math.min(best, dp[i][j - 1] + 1);
      dp[i][j] = best;
    }
  }
  if (dp[n][m] >= INF) return null;
  const edits: Edit[] = [];
  let i = n, j = m;
  while (i || j) {
    if (i && j && dp[i][j] === dp[i - 1][j - 1] + subCost(i, j)) {
      if (tf[i - 1] !== cf[j - 1]) edits.push({ op: 'sub', at: i - 1, typed: tr[i - 1], right: cr[j - 1], g: groupOf(tf[i - 1], cf[j - 1], i === n && j === m, tr[i - 1], cr[j - 1])! });
      i--; j--;
    } else if (i && SILENT.includes(tf[i - 1]) && dp[i][j] === dp[i - 1][j] + 1) {
      edits.push({ op: 'del', at: i - 1, typed: tr[i - 1], right: '', g: 'ayn' });
      i--;
    } else {
      edits.push({ op: 'ins', at: i, typed: '', right: cr[j - 1], g: 'ayn' });
      j--;
    }
  }
  return { cost: dp[n][m], edits: edits.reverse() };
}

export type Fix = {
  /** Düzeltilmiş kelime (harekesiz, yazılan eklerle) */
  fixed: string;
  /** Sözlükteki kelime (harekeli) ve anlamı */
  word: VWord;
  edits: Edit[];
};
/** ok: doğru; error: yazım hatası; maybe: büyük ihtimalle hata ama yazılan da doğru bir kelime olabilir
 *  (hemzeli yazımlar ve sondaki ه: مدرسه "onun öğretmeni" de olabilir); unknown: bilinmeyen kelime, kontrol edilemedi */
export type CheckStatus = 'ok' | 'error' | 'maybe' | 'unknown';
export type TokenCheck = { start: number; end: number; text: string; status: CheckStatus; fix?: Fix; alts?: Fix[] };

/** Düzeltmeleri yazılan kelimeye uygular (harekesiz) */
function applyEdits(raw: string, edits: Edit[]) {
  const chars = [...raw];
  // Sondan başa: yerler kaymasın
  for (const e of [...edits].sort((a, b) => b.at - a.at || (a.op === 'ins' ? 1 : -1))) {
    if (e.op === 'sub') chars[e.at] = e.right;
    else if (e.op === 'del') chars.splice(e.at, 1);
    else chars.splice(e.at, 0, e.right);
  }
  return chars.join('');
}

/** Bilinen yazımın sözlükteki kelimesi (eklerini ayırarak); yoksa yazımın kendisi */
function wordFor(v: Vocab, f: string, fixed: string): VWord {
  const i = v.byForm.get(f) ?? parts(f).flatMap(stemForms).map((s) => v.byForm.get(s)).find((x) => x !== undefined);
  return i !== undefined ? v.cands[i].w : { ar: fixed, tr: '' };
}
/** Hemzeli harfler: bunları bilerek yazan çoğu zaman doğru bir (sözlükte olmayan) kelime yazmıştır */
const HEMZE = 'ءؤئأإآ';

/** Tek kelimenin denetimi (raw: harekesiz yazım) */
export function checkWord(v: Vocab, raw: string): { status: CheckStatus; fix?: Fix; alts?: Fix[] } {
  const f = form(raw);
  if (!f) return { status: 'ok' };
  // Kelime ortasında ة: ek gelince ت olur (مدرستي, مدرسةي değil)
  const mid = [...f].map((c, i) => (c === 'ة' && i < f.length - 1 ? i : -1)).filter((i) => i >= 0);
  if (mid.length) {
    const edits: Edit[] = mid.map((i) => ({ op: 'sub', at: i, typed: 'ة', right: 'ت', g: 'ta' }));
    const fixed = applyEdits(raw, edits);
    if (isKnown(v, form(fixed))) return { status: 'error', fix: { fixed, word: wordFor(v, form(fixed), fixed), edits } };
  }
  // هاذا -> هذا: önünde و ف ب ل ك olabilir
  for (const p of parts(f)) {
    const right = p.suf ? undefined : NO_ALIF[p.stem];
    if (!right) continue;
    // Fazla elifler silinir, kalan farklar (هاولاء: و -> ؤ) harf değişimidir
    const a = p.stem, n = a.length, m = right.length;
    const dp = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (j ? 99 : i)));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) dp[i][j] = Math.min(dp[i - 1][j - 1] + (a[i - 1] === right[j - 1] ? 0 : 1), a[i - 1] === 'ا' ? dp[i - 1][j] + 1 : 99);
    const edits: Edit[] = [];
    for (let i = n, j = m; i > 0;) {
      if (j > 0 && dp[i][j] === dp[i - 1][j - 1] + (a[i - 1] === right[j - 1] ? 0 : 1)) {
        if (a[i - 1] !== right[j - 1]) edits.unshift({ op: 'sub', at: p.pre + i - 1, typed: raw[p.pre + i - 1], right: right[j - 1], g: 'ayn' });
        i--; j--;
      } else { edits.unshift({ op: 'del', at: p.pre + i - 1, typed: 'ا', right: '', g: 'elif' }); i--; }
    }
    const fixed = applyEdits(raw, edits);
    return { status: 'error', fix: { fixed, word: wordFor(v, form(fixed), fixed), edits } };
  }
  if (isKnown(v, f)) {
    // Sondaki ه: "onun" eki de olabilir, ama ة yazılmak istenmiş olabilir (مدرسه / مدرسة)
    if (f.length >= 3 && f.endsWith('ه') && !v.known.has(f)) {
      const fixed = raw.slice(0, -1) + 'ة', ff = form(fixed);
      if (isKnown(v, ff)) return { status: 'maybe', fix: { fixed, word: wordFor(v, ff, fixed), edits: [{ op: 'sub', at: raw.length - 1, typed: 'ه', right: 'ة', g: 'ta' }] } };
    }
    return { status: 'ok' };
  }
  if (f.length < 2) return { status: 'unknown' };

  type Hit = Fix & { cost: number; affix: number };
  const hits: Hit[] = [];
  const seen = new Set<string>();
  for (const p of parts(f)) {
    const stems: { s: string; changed: number }[] = [{ s: p.stem, changed: -1 }];
    if (p.suf && p.stem.endsWith('ت')) stems.push({ s: p.stem.slice(0, -1) + 'ة', changed: p.stem.length - 1 });
    if (p.stem.length >= 3 && 'تن'.includes(p.stem[0])) stems.push({ s: 'ي' + p.stem.slice(1), changed: 0 });
    for (const { s, changed } of stems) {
      const sr = raw.slice(p.pre, p.pre + p.stem.length);
      const srv = changed < 0 ? sr : sr.slice(0, changed) + s[changed] + sr.slice(changed + 1);
      const max = s.length <= 3 ? 1 : 2;
      const idx = new Set<number>();
      for (const k of typedKeys(s)) for (const i of v.byKey.get(k) || []) idx.add(i);
      for (const i of idx) {
        const c = v.cands[i];
        const a = align(s, srv, c.f, c.r);
        if (!a || !a.cost || a.cost > max) continue;
        // Değiştirilen ek harfi (ة/ي) düzeltmenin konusu olamaz
        if (changed >= 0 && a.edits.some((e) => e.at === changed && e.op !== 'ins')) continue;
        const edits = a.edits.map((e) => ({ ...e, at: e.at + p.pre }));
        const fixed = applyEdits(raw, edits);
        if (seen.has(fixed)) continue;
        seen.add(fixed);
        hits.push({ fixed, word: c.w, edits, cost: a.cost, affix: p.pre + p.suf });
      }
    }
  }
  if (!hits.length) return { status: 'unknown' };
  hits.sort((a, b) => a.cost - b.cost || a.affix - b.affix);
  const strip = ({ fixed, word, edits }: Hit): Fix => ({ fixed, word, edits });
  const best = hits[0];
  // Başka öneriler: aynı uzaklıkta ve aynı türden düzeltmeler (harf değişimi önerilirken harf silmek önerilmez)
  const subOnly = (h: Hit) => h.edits.every((e) => e.op === 'sub');
  const alts = hits.slice(1).filter((h) => h.cost === best.cost && h.word.ar !== best.word.ar && subOnly(h) === subOnly(best)).slice(0, 2).map(strip);
  const status = best.edits.some((e) => e.typed && HEMZE.includes(e.typed)) ? 'maybe' : 'error';
  return { status, fix: strip(best), ...(alts.length ? { alts } : {}) };
}

/** Metnin denetimi: her Arapça kelime için doğru / yazım hatası / kontrol edilemedi */
export function checkText(v: Vocab, text: string): TokenCheck[] {
  const memo = new Map<string, ReturnType<typeof checkWord>>();
  return tokenize(text).map((t) => {
    const raw = bare(t.text);
    let r = memo.get(raw);
    if (!r) { r = checkWord(v, raw); memo.set(raw, r); }
    return { ...t, ...r };
  });
}

/* ---------- Karışıklık profili ---------- */
/** Profil anahtarı "doğru>yazılan": "ع>ا" ayn yerine elif; "ع>" ayn eksik; ">ع" fazladan ayn. Hemzeli elifler elif sayılır. */
export const pairKey = (e: Pick<Edit, 'typed' | 'right'>) => {
  const n = (c: string) => c.replace(/[أإآٱ]/g, 'ا');
  return `${n(e.right)}>${n(e.typed)}`;
};
/** Profil anahtarının grubu */
export function pairGroup(key: string): SpellGroupId | null {
  const [r, t] = key.split('>');
  if (!r && t === 'ا') return 'elif';
  if (!r || !t) return SILENT.includes(r || t) ? 'ayn' : null;
  if ((r === 'ى' && t === 'ا') || (r === 'ا' && t === 'ى')) return 'ya';
  return groupOf(form(t), form(r), true, t, r);
}
/** Profil anahtarının okunur hâli ({{...}} Arapça) */
export function pairText(key: string) {
  const [r, t] = key.split('>');
  if (!t) return `${letterLabel(r)} eksik`;
  if (!r) return `fazladan ${letterLabel(t)}`;
  return `${letterLabel(r)} yerine ${letterLabel(t)}`;
}
export const PAIR_RE = /^[\u0621-\u064A]?>[\u0621-\u064A]?$/;

/** Düzeltmenin açıklaması ({{...}} Arapça): "ayn (ع) olmalı, sen elif (ا) yazmışsın." */
export function editText(e: Edit) {
  if (e.op === 'ins') return `${letterLabel(e.right)} eksik.`;
  if (e.op === 'del') return `Fazladan ${letterLabel(e.typed)} yazılmış.`;
  return `${letterLabel(e.right)} olmalı, ${letterLabel(e.typed)} yazılmış.`;
}
