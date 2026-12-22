import { describe, expect, it } from 'vitest';
import { bareSpelling, letterNames, spellOut } from '@/lib/ar-spelling';
import { NAMES, nameBySlug, nameFamily } from '@/lib/names';
import { searchSpelling, type SpellingRow } from '@/lib/spelling-search';

const Z = '\u200D';

describe('spellOut', () => {
  it('harflerin kelimedeki biçimini, adını ve harekesini verir', () => {
    const [w] = spellOut('كِتَاب');
    expect(w.map((l) => l.name)).toEqual(['Kef', 'Te', 'Elif', 'Be']);
    expect(w.map((l) => l.position)).toEqual(['başta', 'ortada', 'sonda', 'ayrı']);
    expect(w.map((l) => l.marks)).toEqual(['esre', 'üstün', '', '']);
    expect(w[0].shape).toBe('كِ' + Z);
  });
  it('şeddeyi harekeden önce söyler, hangi sırada yazılmış olursa olsun', () => {
    for (const s of ['مُحَم\u0651\u064Eد', 'مُحَم\u064E\u0651د']) expect(spellOut(s)[0][2].marks).toBe('şeddeli, üstün');
  });
  it('hemze hiçbir harfe bağlanmaz', () => {
    const [w] = spellOut('شَيْء');
    expect(w.map((l) => l.position)).toEqual(['başta', 'sonda', 'ayrı']);
  });
  it('kelimeleri ayırır; rakam ve noktalamayı atlar', () => {
    expect(spellOut('نُورُ الدِّين!')).toHaveLength(2);
    expect(spellOut('123')).toEqual([]);
    expect(letterNames('أَب')).toBe('hemzeli elif, be');
  });
  it('harekesiz yazım', () => expect(bareSpelling('فَاطِمَة')).toBe('فاطمة'));
});

describe('isimler', () => {
  it('adresler benzersiz, sayfa adlarıyla çakışmaz', () => {
    expect(new Set(NAMES.map((n) => n.slug)).size).toBe(NAMES.length);
    for (const s of ['isimler', 'veri', '']) expect(nameBySlug(s)).toBeNull();
  });
  it('her satır eksiksiz ve bütünüyle Arap harfleriyle; her harf çözümlenir', () => {
    for (const n of NAMES) {
      expect(n.name && n.tl && n.meaning && ['e', 'k', 'u'].includes(n.g), n.name).toBeTruthy();
      expect(n.ar, n.name).toMatch(/^[\u0621-\u0652\u0670 ]+$/);
      expect(spellOut(n.ar).flat().length, n.name).toBe(bareSpelling(n.ar).replace(/ /g, '').length);
      expect(n.root, n.name).toMatch(/^([\u0621-\u064A]{3})?$/);
      expect((n.note?.match(/\{\{/g) ?? []).length, n.name).toBe((n.note?.match(/\}\}/g) ?? []).length);
    }
  });
  it('aynı kökten isimler birbirine bağlanır', () => {
    expect(nameFamily(nameBySlug('ahmet')!).map((n) => n.name)).toEqual(expect.arrayContaining(['Mehmet', 'Mahmut', 'Hamit']));
  });
});

describe('searchSpelling', () => {
  const rows: SpellingRow[] = [['kitapçı', 'أ', '', '/1'], ['kitap', 'ب', '', '/2'], ['ders kitabı, kitap', 'ج', '', '/3'], ['büyük kitap', 'د', '', '/4'], ['Fatma', 'ه', '', '/5'], ['şeker', 'و', '', '/6']];
  it('tam karşılığı öne alır', () => expect(searchSpelling(rows, 'Kitap').map((r) => r[3])).toEqual(['/2', '/3', '/1', '/4']));
  it('Türkçe harfsiz yazımı ve kısa sorguyu yönetir', () => {
    expect(searchSpelling(rows, 'seker')[0][3]).toBe('/6');
    expect(searchSpelling(rows, 'k')).toEqual([]);
  });
});
