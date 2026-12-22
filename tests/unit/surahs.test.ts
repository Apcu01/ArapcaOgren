import { describe, expect, it } from 'vitest';
import { BASMALA, SURAHS } from '@/lib/surahs';

describe('kısa sureler', () => {
  it('ayet sayıları doğru, her kelimenin bir karşılığı var', () => {
    expect(Object.fromEntries(SURAHS.map((s) => [s.n, s.verses.length]))).toEqual({ 1: 7, 97: 5, 103: 3, 108: 3, 112: 4, 113: 5, 114: 6 });
    for (const s of SURAHS) for (const v of s.verses) {
      expect(v.w.length, v.ar).toBe(v.ar.split(' ').length);
      expect(v.w.every(Boolean)).toBe(true);
    }
  });
  it('besmele yalnızca Fâtiha’da ayettir', () => {
    const f = (x: string) => x.normalize('NFC');
    expect(SURAHS.filter((s) => f(s.verses[0].ar).startsWith(f(BASMALA))).map((s) => s.slug)).toEqual(['fatiha']);
  });
});
