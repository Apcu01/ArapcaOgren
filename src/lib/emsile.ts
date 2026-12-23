import { conjugate, readAr, type Cell } from './conjugate';

/* Emsile: sarf öğretiminde bir fiilin 24 ayrı kalıptaki biçimi (emsile-i muhtelife). Geleneksel kitap nasara fiilini kullanır; burada aynı
   tablo sülâsî mücerred, sâlim (illetsiz, hemzesiz, şeddesiz) başka fiiller için de kurulur. Kök harfleri ve harekeler kuraldan gelir,
   yalnızca masdar ve muzarinin orta harekesi fiilden fiile değişir. */

const F = '\u064E', I = '\u0650', U = '\u064F', S = '\u0652', SH = '\u0651', UN = '\u064C', AN = '\u064B';

export type EmsileVerb = {
  slug: string; root: [string, string, string];
  /** Orta harfin harekesi: mazide ve muzaride */
  past: 'a' | 'i'; pres: 'a' | 'i' | 'u';
  /** Bâbın sırası (6 bâb) */
  bab: number;
  /** Masdar (kitaplardaki gibi üstün tenvinle) ve masdardan yapılan ism-i mensub (tenvinsiz) */
  masdar: string; masdarTl: string; mensub: string;
  /** yardım etti, yardım ediyor, yardım etmek, yardım eden, yardım edilen, yardım etmedi, yardım etmiyor, yardım etmez, yardım etsin, yardım etmesin, yardım et, yardım etme (emir); yardım (ad) */
  tr: { mazi: string; muz: string; mas: string; fail: string; mef: string; neg: string; hal: string; ist: string; asla: string; gaib: string; negGaib: string; emir: string; nehy: string; ad: string };
};

export const EMSILE_VERBS: EmsileVerb[] = [
  { slug: 'nasara', root: ['ن', 'ص', 'ر'], past: 'a', pres: 'u', bab: 1, masdar: 'نَصْرًا', masdarTl: 'nasran', mensub: 'نَصْرِيّ',
    tr: { mazi: 'yardım etti', muz: 'yardım ediyor, yardım eder', mas: 'yardım etmek', fail: 'yardım eden', mef: 'yardım edilen', neg: 'yardım etmedi', hal: 'yardım etmiyor', ist: 'yardım etmez, etmeyecek', asla: 'asla yardım etmeyecek', gaib: 'yardım etsin', negGaib: 'yardım etmesin', emir: 'yardım et', nehy: 'yardım etme', ad: 'yardım' } },
  { slug: 'ketebe', root: ['ك', 'ت', 'ب'], past: 'a', pres: 'u', bab: 1, masdar: 'كِتَابَةً', masdarTl: 'kitâbeten', mensub: 'كِتَابِيّ',
    tr: { mazi: 'yazdı', muz: 'yazıyor, yazar', mas: 'yazmak', fail: 'yazan', mef: 'yazılan', neg: 'yazmadı', hal: 'yazmıyor', ist: 'yazmaz, yazmayacak', asla: 'asla yazmayacak', gaib: 'yazsın', negGaib: 'yazmasın', emir: 'yaz', nehy: 'yazma', ad: 'yazma' } },
  { slug: 'talebe', root: ['ط', 'ل', 'ب'], past: 'a', pres: 'u', bab: 1, masdar: 'طَلَبًا', masdarTl: 'taleben', mensub: 'طَلَبِيّ',
    tr: { mazi: 'istedi', muz: 'istiyor, ister', mas: 'istemek', fail: 'isteyen', mef: 'istenen', neg: 'istemedi', hal: 'istemiyor', ist: 'istemez, istemeyecek', asla: 'asla istemeyecek', gaib: 'istesin', negGaib: 'istemesin', emir: 'iste', nehy: 'isteme', ad: 'isteme' } },
  { slug: 'darabe', root: ['ض', 'ر', 'ب'], past: 'a', pres: 'i', bab: 2, masdar: 'ضَرْبًا', masdarTl: 'darben', mensub: 'ضَرْبِيّ',
    tr: { mazi: 'vurdu', muz: 'vuruyor, vurur', mas: 'vurmak', fail: 'vuran', mef: 'vurulan', neg: 'vurmadı', hal: 'vurmuyor', ist: 'vurmaz, vurmayacak', asla: 'asla vurmayacak', gaib: 'vursun', negGaib: 'vurmasın', emir: 'vur', nehy: 'vurma', ad: 'vurma' } },
  { slug: 'feteha', root: ['ف', 'ت', 'ح'], past: 'a', pres: 'a', bab: 3, masdar: 'فَتْحًا', masdarTl: 'fethan', mensub: 'فَتْحِيّ',
    tr: { mazi: 'açtı', muz: 'açıyor, açar', mas: 'açmak', fail: 'açan', mef: 'açılan', neg: 'açmadı', hal: 'açmıyor', ist: 'açmaz, açmayacak', asla: 'asla açmayacak', gaib: 'açsın', negGaib: 'açmasın', emir: 'aç', nehy: 'açma', ad: 'açma' } },
  { slug: 'alime', root: ['ع', 'ل', 'م'], past: 'i', pres: 'a', bab: 4, masdar: 'عِلْمًا', masdarTl: '‘ilmen', mensub: 'عِلْمِيّ',
    tr: { mazi: 'bildi', muz: 'biliyor, bilir', mas: 'bilmek', fail: 'bilen', mef: 'bilinen', neg: 'bilmedi', hal: 'bilmiyor', ist: 'bilmez, bilmeyecek', asla: 'asla bilmeyecek', gaib: 'bilsin', negGaib: 'bilmesin', emir: 'bil', nehy: 'bilme', ad: 'bilme' } },
  { slug: 'semia', root: ['س', 'م', 'ع'], past: 'i', pres: 'a', bab: 4, masdar: 'سَمْعًا', masdarTl: 'sem‘an', mensub: 'سَمْعِيّ',
    tr: { mazi: 'işitti', muz: 'işitiyor, işitir', mas: 'işitmek', fail: 'işiten', mef: 'işitilen', neg: 'işitmedi', hal: 'işitmiyor', ist: 'işitmez, işitmeyecek', asla: 'asla işitmeyecek', gaib: 'işitsin', negGaib: 'işitmesin', emir: 'işit', nehy: 'işitme', ad: 'işitme' } },
  { slug: 'hamide', root: ['ح', 'م', 'د'], past: 'i', pres: 'a', bab: 4, masdar: 'حَمْدًا', masdarTl: 'hamden', mensub: 'حَمْدِيّ',
    tr: { mazi: 'övdü', muz: 'övüyor, över', mas: 'övmek', fail: 'öven', mef: 'övülen', neg: 'övmedi', hal: 'övmüyor', ist: 'övmez, övmeyecek', asla: 'asla övmeyecek', gaib: 'övsün', negGaib: 'övmesin', emir: 'öv', nehy: 'övme', ad: 'övme' } }
];

export type Siga = { n: number; ar: string; tl: string; name: string; tr: string };

const V = { a: F, i: I, u: U };
/** Birden çok sözcüklü biçimlerde okunuş sözcük sözcük yazılır; edatların okunuşu sabittir */
const PART: Record<string, string> = { 'لَمْ': 'lem', 'لَمَّا': 'lemmâ', 'مَا': 'mâ', 'لَا': 'lâ', 'لَنْ': 'len', 'بِهِ': 'bihî' };
function say(ar: string) {
  return ar.split(' ').map((w) => PART[w] ?? readAr(w)).join(' ')
    // Ön ekler ayrı okunur (li-yensur, ve ensır); yuvarlak te tenvinliyken söylenir (nasraten); hû zamiri vasılda uzar
    .replace(/^li(?=y)/, 'li-').replace(/^ve(?=[^ ]+ bihî$)/, 've ').replace(/^(mâ .+)hu$/, '$1hû');
}

export const maziOf = ({ root: [a, b, c], past }: EmsileVerb) => a + F + b + V[past] + c + F;
export const muzariOf = ({ root: [a, b, c], pres }: EmsileVerb) => 'ي' + F + a + S + b + V[pres] + c + U;

/** Emsile-i muhtelife: 24 siga, kitaptaki sırasıyla */
export function emsile(v: EmsileVerb): Siga[] {
  const [a, b, c] = v.root, m = V[v.pres], t = v.tr;
  const muz = (end: string, p = 'ي') => p + F + a + S + b + m + c + end;
  // Yer ve zaman ismi: muzarinin ortası esreyse mef'il, değilse mef'al
  const place = v.pres === 'i' ? I : F;
  const rows: [ar: string, name: string, tr: string][] = [
    [maziOf(v), 'Fiil-i mazi', t.mazi],
    [muz(U), 'Fiil-i muzari', t.muz],
    [v.masdar, 'Masdar', t.mas],
    [a + F + 'ا' + b + I + c + UN, 'İsm-i fâil', t.fail],
    ['م' + F + a + S + b + U + 'و' + c + UN, 'İsm-i mef\'ul', t.mef],
    ['لَمْ ' + muz(S), 'Cahd-i mutlak', t.neg],
    ['لَمَّا ' + muz(S), 'Cahd-i müstağrak', 'henüz ' + t.neg],
    ['مَا ' + muz(U), 'Nefy-i hâl', t.hal],
    ['لَا ' + muz(U), 'Nefy-i istikbal', t.ist],
    ['لَنْ ' + muz(F), 'Te\'kîd-i nefy-i istikbal', t.asla],
    ['لِ' + muz(S), 'Emr-i gâib', t.gaib],
    ['لَا ' + muz(S), 'Nehy-i gâib', t.negGaib],
    ['ا' + (v.pres === 'u' ? U : I) + a + S + b + m + c + S, 'Emr-i hâzır', t.emir],
    ['لَا ' + muz(S, 'ت'), 'Nehy-i hâzır', t.nehy],
    ['م' + F + a + S + b + place + c + UN, 'İsm-i zaman, ism-i mekân, masdar-ı mîmî', `${t.ad} zamanı, ${t.ad} yeri`],
    ['م' + I + a + S + b + F + c + UN, 'İsm-i âlet', `${t.ad} aleti`],
    [a + F + b + S + c + F + 'ة' + AN, 'Masdar binâ-i merre', `bir kere ${t.mas}`],
    [a + I + b + S + c + F + 'ة' + AN, 'Masdar binâ-i nev\'', `bir çeşit ${t.ad}`],
    [a + U + b + F + 'ي' + S + c + UN, 'İsm-i tasgîr', `küçük bir ${t.ad}`],
    [v.mensub + UN, 'İsm-i mensub', `${t.ad} ile ilgili`],
    [a + F + b + SH + F + 'ا' + c + UN, 'Mübalağa-i ism-i fâil', `çok ${t.fail}`],
    ['أ' + F + a + S + b + F + c + U, 'İsm-i tafdîl', `daha çok ya da en çok ${t.fail}`],
    ['مَا أ' + F + a + S + b + F + c + F + 'هُ', 'Fiil-i taaccüb-i evvel', `ne güzel ${t.mazi}!`],
    ['وَأ' + F + a + S + b + I + c + S + ' بِهِ', 'Fiil-i taaccüb-i sânî', `ne de güzel ${t.mazi}!`]
  ];
  return rows.map(([raw, name, tr], i) => {
    const ar = raw.normalize('NFC');
    const tl = i === 2 ? v.masdarTl : /ة\u064B$/.test(ar) ? say(ar).replace(/([ae])n$/, '$1ten') : say(ar);
    return { n: i + 1, ar, tl, name, tr };
  });
}

/** Emsile-i muttaride'nin ilk iki tablosu: mazi ve muzari, 14 sîga */
export function muttaride(v: EmsileVerb): { mazi: Cell[]; muzari: Cell[] } {
  const c = conjugate(maziOf(v), muzariOf(v));
  return { mazi: c.mazi, muzari: c.muzari };
}

/** Sülâsî mücerredin altı bâbı */
export const BABS: [no: string, mazi: string, muzari: string, tr: string][] = [
  ['1. bâb', 'نَصَرَ', 'يَنْصُرُ', 'yardım etti'],
  ['2. bâb', 'ضَرَبَ', 'يَضْرِبُ', 'vurdu'],
  ['3. bâb', 'فَتَحَ', 'يَفْتَحُ', 'açtı'],
  ['4. bâb', 'عَلِمَ', 'يَعْلَمُ', 'bildi'],
  ['5. bâb', 'حَسُنَ', 'يَحْسُنُ', 'güzel oldu'],
  ['6. bâb', 'حَسِبَ', 'يَحْسِبُ', 'sandı']
];
