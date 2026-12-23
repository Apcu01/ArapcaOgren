import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { packOf, pickWords, seeded, seedOf } from '@/lib/worksheet';
import { GRADES, gradeOf, gradeSlug, gradeUnits, SCHOOL_TOPIC, SCHOOL_UNITS, unitPdf, unitSlug, unitWords } from '@/lib/school-units';
import { READY_LISTS, readyList } from '@/lib/ready-lists';
import { parseLexicon } from '@/lib/lexicon';
import { LEXICON } from '../../scripts/lexicon-data';

const words = Array.from({ length: 30 }, (_, i) => ({ ar: 'ا' + i, tl: 't' + i, tr: 'anlam ' + (i % 25) }));

describe('çalışma kâğıdı', () => {
  it('aynı tohum aynı sırayı, başka tohum başka sırayı verir; kelime kaybolmaz', () => {
    expect(seeded(words, 3)).toEqual(seeded(words, 3));
    expect(seeded(words, 3)).not.toEqual(seeded(words, 4));
    expect(new Set(seeded(words, 5)).size).toBe(30);
  });
  it('istenen sayı kadar seçer; eşleştirmede aynı anlam iki kez gelmez', () => {
    expect(pickWords(words, 10, 1)).toHaveLength(10);
    expect(pickWords(words, 0, 1)).toHaveLength(30);
    const u = pickWords(words, 0, 1, true);
    expect(u).toHaveLength(25);
    expect(new Set(u.map((w) => w.tr)).size).toBe(25);
  });
  it('eşleştirmede anlamlarından biri ortak iki kelime yan yana gelmez', () => {
    const w = [['أهلا', 'hoş geldin'], ['مرحبا بك', 'hoş geldin, merhaba sana'], ['قلم', 'kalem']].map(([ar, tr]) => ({ ar, tl: '', tr }));
    for (let s = 1; s < 9; s++) expect(pickWords(w, 0, s, true)).toHaveLength(2);
  });
  it('ünite takımı: alıştırmalar dolu, iki yazma alıştırması önce farklı kelimeleri sorar', () => {
    const p = packOf(words, 4, 15);
    expect([p.match.length, p.mean.length, p.write.length, p.trace.length]).toEqual([15, 15, 15, 10]);
    expect(p.write.filter((w) => p.mean.includes(w))).toHaveLength(0);
  });
});

describe('ortaokul üniteleri', () => {
  const entries = parseLexicon(LEXICON);
  it('5 ve 6. sınıfta dört, 7 ve 8. sınıfta altı ünite; adresleri tekil ve sırayla', () => {
    expect(GRADES.map((g) => gradeUnits(g).length)).toEqual([4, 4, 6, 6]);
    for (const g of GRADES) expect(gradeUnits(g).map((u) => u.n)).toEqual(gradeUnits(g).map((_, i) => i + 1));
    expect(new Set(SCHOOL_UNITS.map(unitSlug)).size).toBe(SCHOOL_UNITS.length);
    expect(unitSlug(SCHOOL_UNITS[7])).toBe('6-sinif-4-unite-bu-hafta-hava-nasil');
    expect(gradeOf(gradeSlug(7))).toBe(7);
    expect(gradeOf('harfler')).toBeNull();
  });
  it('her ünite hazır liste olarak da var; her kelime bir kez', () => {
    for (const u of SCHOOL_UNITS) {
      const l = readyList(unitSlug(u))!;
      expect(l.grade).toBe(u.grade);
      expect(new Set(l.words).size).toBe(l.words.length);
      expect(unitWords(u).length, unitSlug(u)).toBeGreaterThanOrEqual(28);
    }
    expect(READY_LISTS.filter((l) => l.grade)).toHaveLength(20);
  });
  it('her ünitenin hazır PDF\'i depoda', () => {
    for (const u of SCHOOL_UNITS) {
      const f = readFileSync('public' + unitPdf(u));
      expect(f.subarray(0, 5).toString(), unitPdf(u)).toBe('%PDF-');
      expect(f.length).toBeGreaterThan(50_000);
    }
  });
  it('ünitelere eklenen sözlük kelimelerinin hepsi bir ünitede geçer', () => {
    const used = new Set(SCHOOL_UNITS.flatMap(unitWords));
    const extra = entries.filter((e) => e.topic === SCHOOL_TOPIC).map((e) => e.ar);
    expect(extra.length).toBeGreaterThan(150);
    expect(extra.filter((w) => !used.has(w))).toEqual([]);
  });
  it('karışım üniteye göre değişir', () => {
    expect(new Set(SCHOOL_UNITS.map((u) => seedOf(unitSlug(u)))).size).toBe(SCHOOL_UNITS.length);
  });
});
