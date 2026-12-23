import { strip } from './text';
import { seeded } from './worksheet';

/* Kelime sayfasındaki kısa deneme: en fazla dört soru. Sorular derlemede hazırlanır, aynı kelimede hep aynıdır.
   Önce aynı kökten (yoksa aynı konudan) bir kelimenin anlamı sorulur, sonra sayfadaki kelimenin Arapçası, sonra iki kelime daha. */
export type QuizWord = { ar: string; tl: string; tr: string; type: string; sec: string; root: string };
export type QuizItem = {
  /** anlam: Arapçası verilir, Türkçesi seçilir; arapca: Türkçesi verilir, Arapçası seçilir */
  kind: 'anlam' | 'arapca';
  ar: string; tl: string; tr: string;
  /** Sorulan kelime sayfadaki kelimeyle aynı kökten */
  kin?: true;
  options: string[]; answer: number;
};

const MAX_TR = 22, MAX_AR = 14, OPTIONS = 4, COUNT = 4;

/** Şıkta görünen anlam: ilk karşılık */
export const shortMeaning = (tr: string) => tr.split(/[,;(/]/)[0].trim();
/** Bir kelimenin bütün anlamları ve anlamlarındaki sözcükler: ikisinden biri ortaksa aynı soruda şık olmaz (ev / ev, konut) */
const memo = new Map<string, Set<string>>();
function senses(tr: string) {
  const hit = memo.get(tr);
  if (hit) return hit;
  const low = tr.toLocaleLowerCase('tr').replace(/[()]/g, ',');
  const parts = low.split(/[,;/]/).map((x) => x.trim()).filter(Boolean);
  const out = new Set([...parts, ...parts.flatMap((x) => x.split(/\s+/)).filter((x) => x.length > 2)]);
  memo.set(tr, out);
  return out;
}
/** Yakın anlamlılar da aynı soruda şık olmaz: قُرْبَ "yakınında" sorulurken "yanında" yanlış sayılmasın */
const CLOSE = ['yanında yakınında bitişiğinde', 'önünde karşısında', 'ama fakat ancak lakin', 'her zaman daima sürekli', 'belki muhtemelen galiba', 'sonunda nihayet', 'hemen şimdi derhal', 'çünkü zira',
  'merhaba selamünaleyküm', 'hoşça kal güle güle', 'sorun değil sorun yok', 'masa sıra', 'ofis büro', 'maaş ücret'].map((x) => new Set([x, ...x.split(' ')]));
const close = (a: string, b: string) => CLOSE.some((g) => g.has(a) && g.has(b));

const clash = (a: string, b: string) => {
  if (close(shortMeaning(a), shortMeaning(b))) return true;
  const s = senses(a);
  for (const x of senses(b)) if (s.has(x)) return true;
  return false;
};

/** Soruya uygun mu: kısa, tek ya da iki sözcük, anlamı belli. Türü olmayanlar yalnızca derslerde geçen çekimli biçimlerdir ("onun kitabı"), sorulmaz */
export const askable = (w: QuizWord) => {
  const m = shortMeaning(w.tr), a = strip(w.ar);
  return !!w.tl && !!w.type && m.length > 1 && m.length <= MAX_TR && !m.startsWith('-') && a.length > 1 && a.length <= MAX_AR && a.split(' ').length <= 2 && !/[?؟!.…]/.test(w.tr + w.ar);
};

/** Soru sorulacak kelimeler: uygun olanlar, son harekesi dışında aynı yazılan ikizi olmayanlar (أَكْبَرُ hem "büyüyorum" hem "daha büyük") */
export function quizPool(words: QuizWord[]) {
  const key = (w: QuizWord) => w.ar.replace(/[\u064b-\u0652]+$/, '');
  const n = new Map<string, number>();
  for (const w of words) n.set(key(w), (n.get(key(w)) ?? 0) + 1);
  return words.filter((w) => askable(w) && n.get(key(w)) === 1);
}

const hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)!) >>> 0; return h || 1; };

/** Yanlış şıklar: aynı türden, önce aynı konudan; doğru cevapla ve birbirleriyle anlamı çakışmayan kelimeler */
function distractors(w: QuizWord, pool: QuizWord[], seed: number) {
  const fits = (near: boolean) => seeded(pool.filter((x) => (x.sec === w.sec) === near && x.type === w.type && x.ar !== w.ar && (!w.root || x.root !== w.root)), seed);
  const out: QuizWord[] = [];
  for (const near of [true, false]) for (const x of out.length < OPTIONS - 1 ? fits(near) : []) {
    if (out.length === OPTIONS - 1) break;
    if (![w, ...out].some((y) => clash(x.tr, y.tr) || strip(x.ar) === strip(y.ar))) out.push(x);
  }
  return out;
}

function item(w: QuizWord, pool: QuizWord[], seed: number, kind: QuizItem['kind'], kin: boolean): QuizItem | null {
  const wrong = distractors(w, pool, seed);
  if (wrong.length < OPTIONS - 1) return null;
  const opts = seeded([w, ...wrong], seed + 3);
  return {
    kind, ar: w.ar, tl: w.tl, tr: shortMeaning(w.tr), ...(kin ? { kin: true as const } : {}),
    options: opts.map((x) => (kind === 'anlam' ? shortMeaning(x.tr) : x.ar)), answer: opts.indexOf(w)
  };
}

/** pool: soruya uygun kelimeler (askable), sayfadaki kelime dahil olabilir */
export function wordQuiz(w: QuizWord, pool: QuizWord[]): QuizItem[] {
  const seed = hash(w.ar);
  const others = pool.filter((x) => (x.sec === w.sec || (!!w.root && x.root === w.root)) && x.ar !== w.ar && !clash(x.tr, w.tr));
  const isKin = (x: QuizWord) => !!w.root && x.root === w.root;
  // Aynı kökten seçerken önce isimler: كَاتِب, çekimli fiilden (أَكْتُبُ) daha öğretici
  const rank = (x: QuizWord) => ['isim', 'sıfat', 'fiil'].indexOf(x.type) >>> 0;
  const kin = seeded(others.filter(isKin), seed).sort((a, b) => rank(a) - rank(b)), near = seeded(others.filter((x) => !isKin(x)), seed);
  const ask = [...kin.slice(0, 2), ...near];
  const out: QuizItem[] = [];
  const add = (x: QuizWord | undefined, kind: QuizItem['kind']) => { const q = x && item(x, pool, seed + out.length * 11, kind, kin.includes(x)); if (q) out.push(q); };
  add(ask[0], 'anlam');
  if (askable(w)) add(w, 'arapca');
  for (const x of ask.slice(1)) { if (out.length >= COUNT) break; add(x, 'anlam'); }
  // Tek soruluk deneme "devam et" dedirtmez; kelimenin çevresi yoksa hiç gösterilmez
  return out.length > 1 ? out.slice(0, COUNT) : [];
}
