import { describe, expect, it } from 'vitest';
import { pickWords, seeded } from '@/lib/worksheet';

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
});
