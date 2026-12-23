import { describe, expect, it } from 'vitest';
import { EMSILE_VERBS, emsile, muttaride } from '@/lib/emsile';

/* Kitaptaki tablo (Emsile, nasara): sıra ve harekeler birebir bu olmalı */
const NASARA = ['نَصَرَ', 'يَنْصُرُ', 'نَصْرًا', 'نَاصِرٌ', 'مَنْصُورٌ', 'لَمْ يَنْصُرْ', 'لَمَّا يَنْصُرْ', 'مَا يَنْصُرُ', 'لَا يَنْصُرُ', 'لَنْ يَنْصُرَ', 'لِيَنْصُرْ', 'لَا يَنْصُرْ',
  'اُنْصُرْ', 'لَا تَنْصُرْ', 'مَنْصَرٌ', 'مِنْصَرٌ', 'نَصْرَةً', 'نِصْرَةً', 'نُصَيْرٌ', 'نَصْرِيٌّ', 'نَصَّارٌ', 'أَنْصَرُ', 'مَا أَنْصَرَهُ', 'وَأَنْصِرْ بِهِ'];

describe('emsile', () => {
  it('nasara tablosu kitaptakiyle aynı', () => {
    expect(emsile(EMSILE_VERBS[0]).map((x) => x.ar)).toEqual(NASARA.map((s) => s.normalize('NFC')));
  });
  it('her fiilde 24 siga, hepsinin okunuşu ve anlamı var', () => {
    for (const v of EMSILE_VERBS) {
      const rows = emsile(v);
      expect(rows).toHaveLength(24);
      for (const r of rows) { expect(r.tl, r.ar).toMatch(/^[a-zçğıöşüâîû‘’' -]+$/i); expect(r.tr).not.toMatch(/undefined/); }
      expect(muttaride(v).mazi).toHaveLength(14);
    }
  });
  it('orta hareke bâba göre değişir', () => {
    const at = (slug: string, n: number) => emsile(EMSILE_VERBS.find((v) => v.slug === slug)!)[n - 1];
    expect(at('darabe', 2).ar).toBe('يَضْرِبُ');
    expect(at('darabe', 13).ar).toBe('اِضْرِبْ');
    expect(at('darabe', 15).ar).toBe('مَضْرِبٌ');
    expect(at('alime', 1).ar).toBe('عَلِمَ');
    expect(at('alime', 13).ar).toBe('اِعْلَمْ');
    expect(at('ketebe', 20).ar).toBe('كِتَابِيٌّ');
    expect(at('nasara', 17).tl).toBe('nasraten');
    expect(at('nasara', 24).tl).toMatch(/^ve .* bihî$/);
  });
});
