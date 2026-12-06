import { describe, expect, it } from 'vitest';
import { freshTitle, READY_LISTS, readyList, unitNewWords } from '@/lib/ready-lists';

const units = READY_LISTS.filter((l) => /-unite-\d+$/.test(l.slug));

describe('Kitap ünite listelerinde yalnızca yeni kelimeler', () => {
  it('ünite listesi olmayan listede ve ilk ünitede seçenek yok', () => {
    expect(unitNewWords(READY_LISTS.find((l) => !/-unite-\d+$/.test(l.slug))!)).toBeNull();
    expect(unitNewWords(readyList('silsiletul-lisan-1-unite-1')!)).toBeNull();
  });

  it('önceki ünitelerde geçen kelime çıkar, sıra korunur, en az 4 kelime kalır', () => {
    for (const l of units) {
      const fresh = unitNewWords(l);
      if (!fresh) continue;
      const n = Number(l.slug.match(/-(\d+)$/)![1]);
      const before = new Set(units.filter((x) => x.slug.replace(/\d+$/, '') === l.slug.replace(/\d+$/, '') && Number(x.slug.match(/-(\d+)$/)![1]) < n).flatMap((x) => x.words));
      expect(fresh.length, l.slug).toBeGreaterThanOrEqual(4);
      expect(fresh.length, l.slug).toBeLessThan(l.words.length);
      expect(fresh.every((w) => !before.has(w)), l.slug).toBe(true);
      expect(fresh, l.slug).toEqual(l.words.filter((w) => !before.has(w)));
    }
  });

  it('kopya ve yarışma adı liste adı sınırına (80) sığar', () => {
    for (const l of units) expect(freshTitle(l).length, l.slug).toBeLessThanOrEqual(80);
  });
});
