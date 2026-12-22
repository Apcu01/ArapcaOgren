import { conjugate, PERSONS } from './conjugate';
import { normAr, searchKey, strip } from './text';
import { phonKey } from './translit';

/* Fiil çekimi araması: Türkçe mastar ("yazmak"), okunuş ("ketebe", "yektubûne") ya da Arapça yazım (يكتبون). Tarayıcıda çalışır. */
export type VerbRow = { slug: string; ar: string; mu: string; tl: string; muTl: string; tr: string };
export type VerbHit = VerbRow & { form?: { ar: string; tl: string; label: string } };

type Form = { v: VerbRow; ar: string; tl: string; label: string; k: string; p: string };
const TENSE = { mazi: 'geçmiş zaman', muzari: 'şimdiki / geniş zaman', emir: 'emir' } as const;
const arKey = (s: string) => normAr(strip(s)).replace(/\s+/g, '');

/** Bütün fiillerin çekimli biçimleri; ilk aramada bir kez hazırlanır */
export function formList(rows: VerbRow[]): Form[] {
  return rows.flatMap((v) => {
    const c = conjugate(v.ar, v.mu, { mazi: v.tl, muzari: v.muTl });
    return (['mazi', 'muzari', 'emir'] as const).flatMap((t) => c[t].map((x, i) => ({
      v, ar: x.ar, tl: x.tl, label: `${PERSONS[i + (t === 'emir' ? 6 : 0)].tr}, ${TENSE[t]}`, k: arKey(x.ar), p: phonKey(x.tl)
    })));
  });
}

export function searchVerbs(rows: VerbRow[], forms: Form[], q: string, max = 10): VerbHit[] {
  const s = q.trim();
  const out = new Map<string, { hit: VerbHit; score: number }>();
  const put = (v: VerbRow, score: number, f?: Form) => {
    const old = out.get(v.slug);
    if (!old || score < old.score) out.set(v.slug, { hit: { ...v, form: f && { ar: f.ar, tl: f.tl, label: f.label } }, score });
  };
  if (/[\u0600-\u06FF]/.test(s)) {
    const k = arKey(s);
    for (const f of forms) if (f.k === k) put(f.v, f.ar === f.v.ar ? 0 : 1, f.ar === f.v.ar ? undefined : f);
  } else {
    const k = searchKey(s), p = phonKey(s);
    if (k.length < 2) return [];
    for (const v of rows) {
      const senses = v.tr.replace(/\([^)]*\)/g, ' ').split(',').map(searchKey);
      if (senses.includes(k) || senses.includes(k + 'mek') || senses.includes(k + 'mak')) put(v, 0);
      else if (senses.some((x) => x.startsWith(k))) put(v, 2);
      else if (v.tr.split(/[\s,(]+/).some((w) => searchKey(w).startsWith(k))) put(v, 3);
    }
    if (p.length > 2) for (const f of forms) if (f.p === p) put(f.v, f.ar === f.v.ar ? 0 : 1, f.ar === f.v.ar ? undefined : f);
  }
  return [...out.values()].sort((a, b) => a.score - b.score).slice(0, max).map((x) => x.hit);
}
