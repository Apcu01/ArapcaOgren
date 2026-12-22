import 'server-only';
import { buildSafe, cached } from './cache';
import { plainToken, sameEnding, tokenKeys, wordKeys } from './example-match';
import { readSentence } from './read-ar';
import { getReadings } from './reading-store';
import { getTopics } from './topics';
import { formOf, VERBS, verbTable } from './verbs';
import { SENTENCES } from './word-examples';
import { getWordIndex } from './words';

/* Kelime sayfalarındaki örnek cümleler: kendi listemiz, ders örnekleri ve okuma metinleri.
   Bir cümle, içinde geçen bütün sözlük kelimelerinin sayfasında görünebilir. */
export type WordExample = { ar: string; tl?: string; tr: string; from?: { name: string; href: string } };

const MAX = 3;
/** Son harekesi cümle içinde değişmeyen türler */
const INVARIANT = new Set(['fiil', 'harf', 'zamir', 'zarf']);

export const getExampleMap = () => buildSafe(() => cached('words:examples', async () => {
  const [words, topics, readings] = await Promise.all([getWordIndex(), getTopics(), getReadings()]);
  // Fiiller ve değişmeyen kelimeler: okunuş sözlükteki yazımla aynı olsun
  const known = new Map(words.filter((w) => INVARIANT.has(w.type)).map((w) => [w.ar.normalize('NFC'), w.tl]));

  const pool: WordExample[] = SENTENCES.trim().split('\n').map((l) => {
    const [ar, tr] = l.split('|').map((x) => x.trim());
    return { ar, tr, tl: readSentence(ar, known) };
  });
  const long = (ar: string) => ar.trim().split(/\s+/).length >= 3;
  for (const t of topics) for (const s of t.lesson || []) for (const e of s.ex || [])
    if (long(e.ar) && !/[A-Za-z<=+/]/.test(e.ar)) pool.push({ ar: e.ar, tl: e.tl, tr: e.tr, from: { name: t.name, href: `/konu/${t.id}` } });
  for (const r of readings) for (const s of r.sentences)
    if (s.w.length >= 3 && s.w.length <= 9) pool.push({ ar: s.w.map((x) => x[0]).join(' '), tr: s.tr, from: { name: r.title, href: `/okuma/${r.slug}` } });

  // Aynı cümle iki kaynakta geçerse ilki kalır
  const seen = new Set<string>();
  const list = pool.filter((e) => { const k = wordKeys(e.ar).join(' '); return !seen.has(k) && seen.add(k); });

  // Anahtar -> o anahtarı içeren cümleler (sıra korunur)
  const at = new Map<string, { i: number; p: number }[]>();
  const raw = list.map((e) => e.ar.split(/\s+/));
  const toks = raw.map((ts) => ts.map(tokenKeys));
  toks.forEach((ts, i) => ts.forEach((ks, p) => { for (const k of ks) { const a = at.get(k); if (a) a.push({ i, p }); else at.set(k, [{ i, p }]); } }));

  // Çekimli biçimler asıl fiilin sayfasına da örnek olur (ذَهَبْتُ -> ذَهَبَ). Emir alınmaz ve başka bir kelimeyle
  // aynı yazılan biçimler atlanır: ابْنِ (inşa et) ile اِبْن (oğul) karışmasın.
  const other = new Set(words.filter((w) => w.type !== 'fiil').flatMap((w) => { const k = wordKeys(w.ar); return k.length === 1 ? k : []; }));
  const forms = new Map(VERBS.map((v) => {
    const c = verbTable(v);
    return [v.ar, [...new Set([...c.mazi, ...c.muzari, ...c.mansub].map((x) => wordKeys(x.ar)[0]))].filter((k) => !other.has(k))];
  }));

  // İsim ve sıfatlar, birebir aynı yazılan fiil ya da harfle eşleşmez: شَمّ (koklama) / شَمَّ (kokladı), عَمّ (amca) / عَمَّ (ne hakkında)
  const invariant = new Set(words.filter((w) => INVARIANT.has(w.type)).map((w) => w.ar.normalize('NFC')));
  const taken = (tok: string) => { const p = plainToken(tok); return invariant.has(p) || !!formOf(p); };

  const out: Record<string, WordExample[]> = {};
  // Kelime sayfası olmayan fiillerin de çekim sayfası var
  const listed = new Set(words.map((w) => w.ar));
  for (const w of [...words, ...VERBS.filter((v) => !listed.has(v.ar)).map((v) => ({ ar: v.ar, type: 'fiil' }))]) {
    const keys = wordKeys(w.ar);
    if (!keys.length) continue;
    const fixed = keys.length === 1 && INVARIANT.has(w.type);
    const noun = keys.length === 1 && !fixed;
    const find = (first: string, rest: string[] = [], strict = fixed) =>
      (at.get(first) ?? []).filter(({ i, p }) => rest.every((k, n) => toks[i][p + 1 + n]?.includes(k)) && (!strict || sameEnding(raw[i][p], w.ar)) && !(noun && taken(raw[i][p]) && plainToken(raw[i][p]) !== w.ar)).map((x) => x.i);
    // "كَتَبَ يَكْتُبُ" gibi mazi + muzari kayıtlarında iki biçimden biri yeter
    const pair = keys.length === 2 && forms.has(w.ar.split(/\s+/)[0]);
    const hits = pair ? [...find(keys[0]), ...find(keys[1])] : find(keys[0], keys.slice(1));
    if (hits.length < MAX && (w.type === 'fiil' || pair)) for (const f of forms.get(w.ar.split(/\s+/)[0]) ?? []) hits.push(...find(f, [], false));
    const uniq = [...new Set(hits)].slice(0, MAX);
    if (uniq.length) out[w.ar] = uniq.map((i) => list[i]);
  }
  return out;
}), {} as Record<string, WordExample[]>);
