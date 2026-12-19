import 'server-only';
import { and, eq, inArray, sql } from 'drizzle-orm';
import { db, schema } from '@/db';
import { cached } from './cache';
import { contextFit, contextTerms } from './context';
import { topicHints } from './lexicon';
import { getTopics } from './topics';
import { getReadings } from './reading-store';
import { LOANWORDS } from './loanwords';
import { ANTONYMS, SOUND_GROUPS, SYNONYMS } from './drills';
import { rootOf, spaced, WORD_ROOTS } from './roots';
import { LOOKUP_MODEL } from './lookup';
import { isInstruction } from './instructions';
import { shuffle } from './text';
import {
  bare, buildVocab, checkText, editText, form, groupById, groupOf, isKnown, LETTER_NAME, LETTER_TIP, letterLabel, pairKey, PAIR_RE,
  SPELL_GROUPS, type Fix, type SpellGroupId, type TokenCheck, type Vocab, type VWord
} from './spelling';
import type { DrillItem } from './spelling-drill';
import { writingTopic } from './writing-topics';
import { parseReview, REVIEW_SYSTEM, type WritingReview } from './writing-review';

/* Yazı atölyesi (sunucu): bilinen kelimeler, yazım denetimi, kelime bankası, "Doğru harfi seç" kelimeleri,
   üyenin karışıklık profili, yapay zekâ değerlendirmesi ve yönetim paneli sayıları. */

type BankWord = { ar: string; tr: string; topic?: string; hints: string };

/** Bilinen kelimeler: sözlük, ders kelimeleri, okuma metinleri, Türkçedeki Arapça kelimeler ve alıştırma kelimeleri */
const getSources = () => cached('writing:sources', async () => {
  const [lex, topics, readings] = await Promise.all([db.select().from(schema.lexicon), getTopics(), getReadings()]);
  const words: VWord[] = [];
  const bank: BankWord[] = [];
  for (const r of lex) {
    words.push({ ar: r.ar, tr: r.tr });
    if (r.muAr) words.push({ ar: r.muAr, tr: `${r.tr} (şimdiki zaman)` });
    bank.push({ ar: r.ar, tr: r.tr, topic: r.topic ?? undefined, hints: [r.topic, topicHints(r.topic ?? undefined), r.en].filter(Boolean).join(' ') });
  }
  for (const t of topics) for (const w of t.words || []) {
    words.push({ ar: w.ar, tr: w.tr });
    bank.push({ ar: w.ar, tr: w.tr, topic: t.name, hints: [t.name, t.tags, w.en].filter(Boolean).join(' ') });
  }
  const extra: string[] = [];
  for (const r of readings) for (const s of r.sentences) for (const [ar, tr] of s.w) { words.push({ ar, tr }); extra.push(ar); }
  for (const l of LOANWORDS) words.push({ ar: l.ar, tr: l.mean });
  for (const [a, at, b, bt] of [...ANTONYMS, ...SYNONYMS]) words.push({ ar: a, tr: at }, { ar: b, tr: bt });
  for (const g of SOUND_GROUPS) for (const [a, at, b, bt] of g.pairs) words.push({ ar: a, tr: at }, { ar: b, tr: bt });
  return { vocab: buildVocab(words, extra), bank };
});
export const getWritingVocab = async (): Promise<Vocab> => (await getSources()).vocab;

/* ---------- İpuçları ---------- */
const ROOT_WORDS = new Map<string, string[]>();
for (const [w, r] of Object.entries(WORD_ROOTS)) if (!w.includes(' ')) ROOT_WORDS.set(r, [...(ROOT_WORDS.get(r) || []), w]);

/** Düzeltmeyi akılda tutmaya yardım eden ipuçları ({{...}} Arapça): kök ailesi, Türkçedeki karşılığı ve harfin ipucu */
export function hintsFor(fix: Pick<Fix, 'word' | 'edits'>): string[] {
  const out: string[] = [];
  // Okuma metinlerinden gelen kelimeler belirlilik takısıyla olabilir (المدرسة)
  const base = bare(fix.word.ar).replace(/^ال(?=..)/, '');
  const root = rootOf(fix.word.ar) || rootOf(base);
  if (root) {
    const fam = (ROOT_WORDS.get(root.letters) || []).filter((w) => form(w) !== form(base)).slice(0, 4);
    out.push(`Kökü {{${spaced(root.letters)}}} (${root.meaning}). Kökün harfleri ailedeki her kelimede aynı yazılır`
      + (fam.length ? `: ${fam.map((w) => `{{${w}}}`).join('، ')}` : '') + (root.tr.length ? `. Türkçede de bu kökten: ${root.tr.slice(0, 4).join(', ')}.` : '.'));
  }
  const loan = LOANWORDS.find((l) => form(l.ar) === form(base));
  if (loan) out.push(`Türkçedeki "${loan.tr}" kelimesi bundan gelir.`);
  for (const ch of [...new Set(fix.edits.map((e) => e.right || e.typed))]) if (LETTER_TIP[ch]) out.push(`${letterLabel(ch)}: ${LETTER_TIP[ch]}`);
  return out;
}

/* ---------- Yazım denetimi ---------- */
export type CheckedToken = Omit<TokenCheck, 'fix' | 'alts'> & {
  fix?: Fix & { why: string[]; hints: string[]; pairs: string[] };
  alts?: { fixed: string; word: VWord }[];
};

export async function checkWriting(text: string): Promise<{ tokens: CheckedToken[]; words: number; errors: number; unknown: number }> {
  const v = await getWritingVocab();
  const tokens: CheckedToken[] = checkText(v, text).map(({ fix, alts, ...t }) => ({
    ...t,
    ...(fix ? { fix: { ...fix, why: fix.edits.map(editText), hints: hintsFor(fix), pairs: fix.edits.map(pairKey) } } : {}),
    ...(alts ? { alts: alts.map((a) => ({ fixed: a.fixed, word: a.word })) } : {})
  }));
  return { tokens, words: tokens.length, errors: tokens.filter((t) => t.status === 'error').length, unknown: tokens.filter((t) => t.status === 'unknown').length };
}

/* ---------- Kelime bankası ---------- */
/** Konuya uyan kelimeler (hazır konu ya da öğrencinin yazdığı konu) */
export async function wordBank(topic: { id?: string; text?: string }, n = 30): Promise<{ ar: string; tr: string }[]> {
  const preset = topic.id ? writingTopic(topic.id) : undefined;
  const terms = contextTerms(preset ? `${preset.title} ${preset.hints}` : topic.text);
  if (!terms) return [];
  const { bank } = await getSources();
  const seen = new Set<string>();
  const scored: { w: BankWord; s: number }[] = [];
  for (const w of bank) {
    const k = form(w.ar);
    // Kitap yönergeleri ve uzun ifadeler bankaya girmez
    if (seen.has(k) || !w.tr || isInstruction(w.ar) || bare(w.ar).split(/\s+/).length > 3) continue;
    const s = contextFit(terms, [w.hints, w.tr], w.ar);
    if (s <= 0) continue;
    seen.add(k);
    scored.push({ w, s });
  }
  // En iyi eşleşenlerden karışık bir seçki: her açılışta biraz farklı kelimeler
  scored.sort((a, b) => b.s - a.s);
  const top = scored.slice(0, n * 3);
  return shuffle(top).slice(0, n).sort((a, b) => b.s - a.s).map(({ w }) => ({ ar: w.ar, tr: w.tr }));
}

/* ---------- "Doğru harfi seç" kelimeleri ---------- */
/** Gruptaki karışan harfler: kelimenin i. harfi (form) için yerine yazılabilecek harfler */
function partners(f: string, r: string, i: number): { ch: string; g: SpellGroupId }[] {
  const out: { ch: string; g: SpellGroupId }[] = [];
  const final = i === f.length - 1;
  const cands = final && r[i] === 'ى' ? ['ا'] : 'اعءزذظضدسصثتطهحخكقة'.split('');
  for (const ch of cands) {
    // ة yalnızca sonda; elif kelime başında hemzeli olur (أ), ortada ve sonda düz elif
    if (ch === 'ة' && !final) continue;
    const g = groupOf(f[i], form(ch), final, r[i], ch);
    if (g) out.push({ ch: ch === 'ا' && i === 0 ? 'أ' : ch, g });
  }
  return out;
}

/** Alıştırma kelimeleri: gruptaki harflerden birini taşıyan sözlük kelimeleri ve gerçek kelime olmayan yanlış yazımları */
export async function drillItems(groups: SpellGroupId[], n = 60): Promise<DrillItem[]> {
  const v = await getWritingVocab();
  const want = new Set(groups.length ? groups : SPELL_GROUPS.map((g) => g.id));
  const out: DrillItem[] = [];
  for (const c of shuffle(v.cands)) {
    if (out.length >= n) break;
    const { f, r, w } = c;
    if (f.length < 3 || f.length > 8 || !w.tr || w.tr.length > 40 || !/[\u064B-\u0652]/.test(w.ar)) continue;
    // Sorulacak harf: istenen gruplardan, değiştirilince gerçek kelime olmayan bir yer
    const spots = shuffle([...f].map((_, i) => i)).map((i) => ({ i, ps: partners(f, r, i).filter((p) => want.has(p.g) && !isKnown(v, form(r.slice(0, i) + p.ch + r.slice(i + 1)))) })).filter((x) => x.ps.length);
    if (!spots.length) continue;
    const main = spots[0];
    const g = main.ps[0].g;
    // Yanlış yazımlar: önce sorulan harfin karıştığı harfler, sonra başka bir yerdeki karışan harf
    const wrong = new Set<string>(main.ps.map((p) => r.slice(0, main.i) + p.ch + r.slice(main.i + 1)));
    for (const s of spots.slice(1)) for (const p of s.ps) if (wrong.size < 3) wrong.add(r.slice(0, s.i) + p.ch + r.slice(s.i + 1));
    if (r.includes('ع') && wrong.size < 3) { const x = r.replace('ع', ''); if (x.length >= 2 && !isKnown(v, form(x))) wrong.add(x); }
    const letter = r[main.i];
    const grp = groupById(g)!;
    const tip = LETTER_TIP[letter] ? ` ${LETTER_TIP[letter]}` : '';
    const root = rootOf(w.ar);
    out.push({
      ar: w.ar, bare: r, tr: w.tr, g, wrong: [...wrong].slice(0, 3), at: main.i, letter, alts: main.ps.map((p) => p.ch).slice(0, 3),
      why: `{{${w.ar}}} "${w.tr}": ${LETTER_NAME[letter] || letter} ({{${letter}}}) ile yazılır.${tip}`
        + (root ? ` Kökü {{${spaced(root.letters)}}} (${root.meaning}).` : '') + (tip ? '' : ` ${grp.tip}`)
    });
  }
  return out;
}

/* ---------- Karışıklık profili ---------- */
/** "ع>ا" -> "0639>0627": veritabanında harf kodlarıyla tutulur (Arapça harfler sıralama kuralında eşit sayılabiliyor) */
const encodePair = (k: string) => k.split('>').map((s) => (s ? s.codePointAt(0)!.toString(16).padStart(4, '0') : '')).join('>');
const decodePair = (k: string) => k.split('>').map((s) => (s ? String.fromCodePoint(parseInt(s, 16)) : '')).join('>');

export type Profile = Record<string, number>;

export async function getProfile(userId: number): Promise<Profile> {
  const rows = await db.select({ pair: schema.writingConfusions.pair, n: schema.writingConfusions.n }).from(schema.writingConfusions).where(eq(schema.writingConfusions.userId, userId));
  const out: Profile = {};
  for (const r of rows) { const k = decodePair(r.pair); if (PAIR_RE.test(k)) out[k] = r.n; }
  return out;
}

export async function addToProfile(userId: number, add: Profile) {
  const rows = Object.entries(add).filter(([k, n]) => PAIR_RE.test(k) && n > 0).map(([k, n]) => ({ userId, pair: encodePair(k), n: Math.min(n, 500) }));
  if (!rows.length) return;
  await db.insert(schema.writingConfusions).values(rows).onDuplicateKeyUpdate({ set: { n: sql`n + VALUES(n)` } });
}

export async function clearProfile(userId: number, keys?: string[]) {
  const W = schema.writingConfusions;
  if (keys?.length) await db.delete(W).where(and(eq(W.userId, userId), inArray(W.pair, keys.filter((k) => PAIR_RE.test(k)).map(encodePair))));
  else await db.delete(W).where(eq(W.userId, userId));
}

/* ---------- Yapay zekâ değerlendirmesi ---------- */
export const WRITING_MODEL = process.env.WRITING_MODEL || LOOKUP_MODEL;
/** Bir günde yapılabilecek en fazla değerlendirme (beklenmedik faturaya karşı tavan) */
export const WRITING_DAILY_LIMIT = Number(process.env.WRITING_DAILY_LIMIT || 300);
const AI_METRIC = 'writing_ai';



export async function aiCallsToday() {
  const [r] = await db.select({ n: schema.dailyMetrics.n }).from(schema.dailyMetrics)
    .where(and(eq(schema.dailyMetrics.day, sql`DATE_FORMAT(CURDATE(), '%Y-%m-%d')`), eq(schema.dailyMetrics.metric, AI_METRIC)));
  return r?.n ?? 0;
}
async function countAiCall() {
  await db.execute(sql`INSERT INTO daily_metrics (day, metric, n) VALUES (DATE_FORMAT(CURDATE(), '%Y-%m-%d'), ${AI_METRIC}, 1) ON DUPLICATE KEY UPDATE n = n + 1`);
}

/** Yazıyı yapay zekâya değerlendirtir; otomatik denetimin bulduğu harf hataları modele ipucu olarak verilir */
export async function reviewWriting(topic: string, text: string): Promise<WritingReview> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error('OPENROUTER_API_KEY tanımlı değil.');
  const { tokens } = await checkWriting(text);
  const found = tokens.filter((t) => t.fix).map((t) => `${bare(t.text)} -> ${t.fix!.fixed}`).slice(0, 20);
  const user = `Konu: ${topic}\n` + (found.length ? `Otomatik yazım denetiminin bulduğu harf hataları (sözlükle doğrulandı): ${found.join('; ')}\n` : '')
    + `Öğrencinin yazısı:\n"""\n${text}\n"""`;
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: WRITING_MODEL,
          messages: [{ role: 'system', content: REVIEW_SYSTEM }, { role: 'user', content: user }],
          max_tokens: 3000,
          temperature: 0.2,
          reasoning: { enabled: false },
          response_format: { type: 'json_object' }
        }),
        signal: AbortSignal.timeout(60_000)
      });
      const j = await r.json() as { choices?: { message?: { content?: string } }[]; error?: { message?: string } };
      if (!r.ok) throw new Error(j.error?.message || 'HTTP ' + r.status);
      const review = parseReview(j.choices?.[0]?.message?.content || '');
      await countAiCall();
      return review;
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

/* ---------- Yönetim paneli ---------- */
export async function writingStats() {
  const q = async (s: ReturnType<typeof sql>) => (await db.execute(s))[0] as unknown as Record<string, unknown>[];
  const [metrics, pairs, people] = await Promise.all([
    q(sql`SELECT metric, SUM(n) n FROM daily_metrics WHERE day >= DATE_FORMAT(CURDATE() - INTERVAL 13 DAY, '%Y-%m-%d') AND metric IN ('writing_check', ${AI_METRIC}) GROUP BY metric`),
    q(sql`SELECT pair, SUM(n) n, COUNT(*) users FROM writing_confusions GROUP BY pair ORDER BY n DESC LIMIT 12`),
    q(sql`SELECT COUNT(DISTINCT user_id) n FROM writing_confusions`)
  ]);
  const m = (k: string) => Number(metrics.find((x) => x.metric === k)?.n || 0);
  return {
    checks: m('writing_check'), reviews: m(AI_METRIC), people: Number(people[0]?.n || 0),
    pairs: pairs.map((p) => ({ pair: decodePair(String(p.pair)), n: Number(p.n), users: Number(p.users) })).filter((p) => PAIR_RE.test(p.pair))
  };
}

