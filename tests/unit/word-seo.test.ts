import { describe, expect, it } from 'vitest';
import { primaryMeaning, spellingVariants, wordDescription, wordTitle } from '@/lib/word-seo';

describe('kelime sayfası başlığı', () => {
  it('Türkçe karşılık başlıkta geçer (Türkçeden Arapçaya aramalar için)', () => {
    expect(wordTitle({ tl: 'verdî', tr: 'pembe', ar: 'وَرْدِيّ' })).toBe('Verdî ne demek? Arapça pembe: وَرْدِيّ');
    expect(wordTitle({ tl: 'mebrûk', tr: 'tebrikler, hayırlı olsun', ar: 'مَبْرُوك' })).toBe('Mebrûk ne demek? Arapça tebrikler: مَبْرُوك');
  });
  it('uzun ya da okunuşla aynı anlamda eski biçim kalır', () => {
    expect(wordTitle({ tl: 'kitâb', tr: 'kitab', ar: 'كِتَاب' })).toBe('Kitâb ne demek? كِتَاب Arapça anlamı');
    expect(wordTitle({ tl: 'x', tr: 'çok uzun bir açıklama metni burada duruyor', ar: 'س' })).toContain('Arapça anlamı');
  });
  it('açıklama nasıl yazıldığını ve okunduğunu söyler', () => {
    expect(wordDescription({ tl: 'verdî', tr: 'pembe', ar: 'وَرْدِيّ' })).toContain('Pembe Arapçada وَرْدِيّ diye yazılır, “verdî” diye okunur.');
    // Kök yalnızca biliniyorsa vaat edilir
    expect(wordDescription({ tl: 'verdî', tr: 'pembe', ar: 'وَرْدِيّ' })).not.toContain('kök');
    expect(wordDescription({ tl: 'kitâb', tr: 'kitap', ar: 'كِتَاب', root: 'كتب' })).toContain('kökü');
  });
  it('ilk anlam', () => {
    expect(primaryMeaning('ki onlar (erkek)')).toBe('ki onlar');
    expect(primaryMeaning('çıktı; gitti')).toBe('çıktı');
  });
});

describe('diğer yazılışlar', () => {
  it('şapkasız, bitişik, ü ve a ile yazımlar', () => {
    expect(spellingVariants('Nahnu')).toContain('nahnü');
    expect(spellingVariants('mebrûk')).toEqual(expect.arrayContaining(['mebruk', 'mabruk']));
    expect(spellingVariants('sabâhu’n-nûr')).toEqual(expect.arrayContaining(['sabahun nur', 'sabahunnur']));
    expect(spellingVariants('emşî')).toContain('emsi');
  });
  it('okunuşun kendisini ve tekrarları içermez, en fazla 5', () => {
    const v = spellingVariants('ellezîne');
    expect(v).not.toContain('ellezîne');
    expect(new Set(v).size).toBe(v.length);
    expect(v.length).toBeLessThanOrEqual(5);
    expect(spellingVariants('')).toEqual([]);
  });
});
