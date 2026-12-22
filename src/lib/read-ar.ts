import { parse, read } from './conjugate';

/* Harekeli Arapça cümlenin sitedeki biçimle okunuşu: "ذَهَبَ أَبِي إِلَى الْعَمَلِ" -> "zehebe ebî ile'l-‘ameli".
   Örnek cümlelerin okunuşu elle yazılmaz, buradan üretilir. Belirtme takısı önceki kelimeye ulanır ('l-),
   şemsî harflerde uyuma girer ('ş-şemsu), cümle sonundaki yuvarlak te okunmaz. */

const SUN = new Set([...'تثدذرزسشصضطظلن']);
const F = '\u064E', K = '\u0650', SH = '\u0651', S = '\u0652';
const M = '[\u064B-\u0652\u0670]';

/** Kuralın dışında kalan sık kelimeler */
const FIXED: Record<string, string> = Object.fromEntries(Object.entries({ 'أَنَا': 'ene', 'اللّٰهُ': 'allâhu', 'اللّٰهِ': 'allâhi', 'اللّٰهَ': 'allâhe', 'لِلّٰهِ': 'lillâhi', 'هٰؤُلَاءِ': 'hâulâi', 'أُولٰئِكَ': 'ulâike', 'رَأَى': 'raâ', 'رَأَيْتُ': 'raeytu',
  'رَبَّةُ': 'rabbetu', 'مُمَرِّضَاتُ': 'mumarridâtu', 'مُمَرِّضَاتٌ': 'mumarridâtun', 'رَمَضَانَ': 'ramadâne', 'رَمَضَانُ': 'ramadânu', 'أَصْفَرُ': 'asfaru'
}).map(([k, v]) => [k.normalize('NFC'), v]));
/** Başındaki vav, be ve lam köke ait olanlar (ve-, bi-, li- diye ayrılmaz) */
const OWN = /^(ولد|وجد|وقف|وصل|وضع|ورد|والد|وقت|واجب|واسع|واحد|وطن|وراء|وسط|وجه|ورق|وزير|وظيف|وزن|وعد|وصف|بطاق|بنت|بلاد|بداي|بكم|بئر|بناء|باب|لماذا|لحي|لباس|لسان|لقاء|ليبي|لير)/;
/** Şeddeli ism-i mevsuller tek lamla yazılır: الَّذِي, الَّتِي; iki lamlı: اللَّاتِي */
const REL = new RegExp(`^ال${M}*${SH}|^اللَّ?ا?تِي`);
const bare = (s: string) => s.replace(new RegExp(M, 'g'), '');

type Tok = { pre: string; art: boolean; body: string; punct: string };

function token(raw: string): Tok {
  const punct = raw.match(/[.،؛:!؟?]+$/)?.[0] ?? '';
  let t = raw.slice(0, raw.length - punct.length).normalize('NFC');
  let pre = '';
  const own = OWN.test(bare(t)) && !/^وال/.test(bare(t).replace(/^والد/, ''));
  if (!own && !FIXED[t]) {
    const m = t.match(new RegExp(`^([وفبلك])([${F}${K}])(?=.{2,})`));
    if (m) {
      const [, c, v] = m;
      const rest = t.slice(2);
      const art = /^ا?ل/.test(rest);
      if (c === 'و' && v === F && !/^ا(?!ل)/.test(rest)) { pre = 've'; t = rest; }
      else if (c === 'ف' && v === F && art) { pre = 'fe'; t = rest; }
      else if (c === 'ك' && v === F && art && rest.startsWith('ا')) { pre = 'ke'; t = rest; }
      else if (c === 'ب' && v === K) { pre = 'bi'; t = rest; }
      else if (c === 'ل' && v === K) { pre = 'li'; t = rest.startsWith('ل') ? 'ا' + rest : rest; }
    }
  }
  // Belirtme takısı: الْـ ya da şemsî harfte cezmsiz ال
  let art = false;
  if (!FIXED[t] && /^ال/.test(t) && !REL.test(t)) {
    const rest = t.slice(2).replace(new RegExp(`^${S}`), '');
    if (new RegExp(`^ال${S}`).test(t) || new RegExp(`^.${M}*${SH}`).test(rest) || /^ال[ِا]/.test(t)) { art = true; t = rest; }
  }
  return { pre, art, body: t, punct };
}

function word(body: string, last: boolean, known?: Map<string, string>): string {
  if (FIXED[body]) return FIXED[body];
  const k = known?.get(body);
  if (k) return k;
  const t = body.normalize('NFC');
  const tan = t.match(/[\u064B-\u064D]/)?.[0];
  let plain = t.replace(/\u064B(\u0651?)[اى]?$/, F + '$1').replace(/\u064C/g, '\u064F').replace(/\u064D/g, K).replace(/\u064B/g, F);
  // Cümle sonunda yuvarlak te okunmaz
  const te = /ة/.test(plain);
  if (te && last) plain = plain.replace(new RegExp(`ة${M}*$`), '');
  const { w } = parse(plain);
  if (te && !last) for (const x of w) if (x.c === 'ة') x.c = 'ت';
  // "seyyâra", "sûra": yuvarlak te önündeki ra "a" okunur
  let out = read(w);
  if (te) out = out.replace(/re(?=t?[aeiu]?$)/, 'ra');
  if (tan && !(te && last)) out += 'n';
  return out;
}

const TANWIN_END = /[\u064B-\u064D]\u0651?[اى]?$/;
const vowelEnd = /[aeıiuâîû]$/;
const shorten = (s: string) => s.replace(/â$/, 'e').replace(/î$/, 'i').replace(/û$/, 'u');

/** known: sözlükteki okunuşlar (harekeli yazım -> okunuş); cümledeki kelime birebir aynıysa o kullanılır */
export function readSentence(ar: string, known?: Map<string, string>): string {
  const toks = ar.trim().split(/\s+/).map(token);
  let out = '';
  toks.forEach((k, i) => {
    const stop = !!k.punct || i === toks.length - 1;
    const fresh = i === 0 || !!toks[i - 1].punct;
    let body = k.body;
    // Vasıl hemzesi: belirtme takısından ya da ünlüden sonra okunmaz (me'smuke, fi'l-imtihâni)
    const wasl = !k.art && /^ا[^\u064E\u0650\u064F]/.test(body) && !FIXED[body];
    const rel = REL.test(body);
    if (wasl && !rel) body = 'ا' + K + body.slice(1);
    let w: string;
    if (rel) w = 'el' + word(body.replace(/^الل?/, 'ل').replace(SH, ''), stop);
    else w = word(k.art && /^\u0650?ا/.test(body) ? 'ا' + K + body.replace(/^\u0650?ا\u0650?/, '') : body, stop, k.art ? undefined : known);
    const first = bare(body)[0];
    let lead = '';
    if (k.art) {
      const l = SUN.has(first) ? w[0] : 'l';
      // Şedde okunuşta iki kez yazılmaz: takının sessizi zaten ilk harfin aynısı (et-tâlib)
      if (SUN.has(first)) w = w.replace(/^(.)\1/, '$1');
      lead = l + '-';
    }
    const link = k.art || (wasl && !rel);
    if (k.pre) {
      const join = k.art ? "'" + lead : wasl ? "'" : k.pre === 've' ? ' ' : '-';
      out += (out && !out.endsWith(' ') ? ' ' : '') + k.pre + join + (wasl && !k.art && !rel ? w.slice(1) : w);
    } else if (link && !fresh && vowelEnd.test(out)) {
      out = shorten(out) + "'" + (k.art ? lead + w : w.slice(1));
    } else if (link && !fresh && /[ui]n$|en$/.test(out) && TANWIN_END.test(toks[i - 1].body)) {
      // Tenvinden sonra ulama: muşmisuni'l-yevme
      out += "i'" + (k.art ? lead + w : w.slice(1));
    } else if (w.startsWith('allâh') && !fresh && vowelEnd.test(out)) {
      out = shorten(out) + "'" + w.slice(1);
    } else if (rel && !fresh && vowelEnd.test(out)) {
      out = shorten(out) + "'" + w.slice(1);
    } else out += (out ? ' ' : '') + (k.art ? 'e' + lead : '') + w;
    out += k.punct.replace('،', ',').replace('؛', ';').replace('؟', '?');
  });
  return out;
}
