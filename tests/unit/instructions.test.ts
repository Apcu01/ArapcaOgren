import { describe, expect, it } from 'vitest';
import { isInstruction } from '@/lib/instructions';
import { clip } from '@/lib/seo';

describe('isInstruction', () => {
  it('kitap yönergelerini tanır', () => {
    for (const ar of ['اُكْتُبِ الْكَلِمَةَ الْمُنَاسِبَةَ فِي الْفَرَاغِ', 'اُنْظُرْ إِلَى الصُّورَةِ وَأَجِبْ', 'صِلِ الْكَلِمَاتِ الْآتِيَةَ بِعَكْسِهَا', 'أَعِدِ الْحِوَارَ مَعَ زَمِيلِكَ', 'سَلْ زَمِيلَكَ الْأَسْئِلَةَ الْآتِيَةَ', 'ضَعْ خَطًّا تَحْتَ الْكَلِمَةِ الَّتِي تَسْمَعُهَا'])
      expect(isInstruction(ar), ar).toBe(true);
  });
  it('kalıpları, tek kelimelik emirleri ve isim tamlamalarını ayırmaz', () => {
    for (const ar of ['أَعِدْ مِنْ فَضْلِكَ', 'مِنْ أَيْنَ أَنْتَ', 'كَمِ السَّاعَةُ الْآنَ', 'اُكْتُبْ', 'غُرْفَة النَّوْمِ', 'صَبَاحُ الْخَيْرِ', 'تَكَلَّمْ بِبُطْءٍ'])
      expect(isInstruction(ar), ar).toBe(false);
  });
});

describe('clip', () => {
  it('kısa metne dokunmaz', () => expect(clip('Kısa metin.')).toBe('Kısa metin.'));
  it('kelime ortasında kesmez ve 160 karakteri geçmez', () => {
    const s = clip('Arapça '.repeat(40));
    expect(s.length).toBeLessThanOrEqual(160);
    expect(s.endsWith('Arapça…')).toBe(true);
  });
  it('cümle sonu yakındaysa orada keser, bağlaçta bırakmaz', () => {
    expect(clip('Birinci cümle burada biter ve yeterince uzundur, bu yüzden kesim yeri burasıdır ve sonuç tam cümledir. ' + 'Sonraki uzun cümle '.repeat(8))).toMatch(/tam cümledir\.$/);
    expect(clip('Harekeli yazılışı '.repeat(8) + 'kökü ve sesli telaffuzu burada')).not.toMatch(/ ve…$/);
  });
});
