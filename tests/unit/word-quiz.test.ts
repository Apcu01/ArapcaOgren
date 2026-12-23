import { describe, expect, it } from 'vitest';
import { quizPool, shortMeaning, wordQuiz, type QuizWord } from '@/lib/word-quiz';
import { parseLexicon } from '@/lib/lexicon';
import { TYPE_LABEL } from '@/lib/lexicon';
import { rootOf } from '@/lib/roots';
import { isInstruction } from '@/lib/instructions';
import { LEXICON } from '../../scripts/lexicon-data';

const all: QuizWord[] = parseLexicon(LEXICON).filter((r) => !isInstruction(r.ar)).map((r) => ({ ar: r.ar, tl: r.tl, tr: r.tr, type: TYPE_LABEL[r.type] || r.type, sec: r.topic ?? '', root: rootOf(r.ar)?.letters ?? '' }));
const pool = quizPool(all);
const quizzes = all.map((w) => [w, wordQuiz(w, pool)] as const);
const parts = (tr: string) => new Set(tr.toLocaleLowerCase('tr').replace(/[()]/g, ',').split(/[,;/]/).map((x) => x.trim()).filter(Boolean));

describe('kelime sayfasındaki kısa deneme', () => {
  it('sözlükteki kelimelerin çoğunda en az iki, en çok dört soru var', () => {
    expect(pool.length).toBeGreaterThan(1200);
    expect(quizzes.filter(([, q]) => q.length).length / all.length).toBeGreaterThan(0.95);
    expect(quizzes.every(([, q]) => q.length !== 1 && q.length <= 4)).toBe(true);
  });
  it('her soruda dört farklı şık var ve doğru şık sorulan kelimenin karşılığı', () => {
    for (const [, qs] of quizzes) for (const q of qs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options[q.answer]).toBe(q.kind === 'anlam' ? q.tr : q.ar);
    }
  });
  it('yanlış şıklardan hiçbiri de doğru sayılamaz: anlamları ortak değil', () => {
    const byAr = new Map(all.map((w) => [w.ar, w])), byShort = new Map<string, QuizWord[]>();
    for (const w of pool) byShort.set(shortMeaning(w.tr), [...(byShort.get(shortMeaning(w.tr)) ?? []), w]);
    const bad: string[] = [];
    for (const [, qs] of quizzes) for (const q of qs) {
      const good = parts(byAr.get(q.ar)!.tr);
      q.options.forEach((o, i) => { if (i === q.answer) return;
        const tr = q.kind === 'anlam' ? o : byAr.get(o)!.tr;
        if ([...parts(tr)].some((x) => good.has(x))) bad.push(`${q.ar} ${q.tr} / ${o}`); });
    }
    expect(bad).toEqual([]);
  });
  it('son harekesi dışında aynı yazılan kelimeler sorulmaz', () => {
    const w = (ar: string, tr: string, type: string): QuizWord => ({ ar, tl: 'x', tr, type, sec: 's', root: '' });
    expect(quizPool([w('أَكْبَرُ', 'büyüyorum', 'fiil'), w('أَكْبَر', 'daha büyük', 'sıfat'), w('قَلَم', 'kalem', 'isim')]).map((x) => x.tr)).toEqual(['kalem']);
  });
  it('aynı kelimede sorular değişmez; aynı kökten kelime varsa ilk soru odur', () => {
    const kitab = all.find((w) => w.ar === 'كِتَاب')!;
    const a = wordQuiz(kitab, pool), b = wordQuiz(kitab, pool);
    expect(a).toEqual(b);
    expect(a[0].kin).toBe(true);
    expect(rootOf(a[0].ar)?.letters).toBe('كتب');
    expect(a.some((q) => q.kind === 'arapca' && q.ar === 'كِتَاب')).toBe(true);
  });
});
