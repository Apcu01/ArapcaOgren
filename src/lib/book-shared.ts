/* Kitap sayfası: sunucu ve tarayıcı ortak bilgileri */
export const BOOK_ID = 'silsiletul-lisan-1';
export const BOOK_TITLE = "Silsiletü'l-Lisan Arapçaya Giriş 1";

export type BookPage = { id: number; unit: number; position: number; width: number; height: number };

export const BOOK_UNITS: Record<number, { ar: string; tr: string }> = {
  1: { ar: 'التَّعَارُفُ', tr: 'Tanışma' },
  2: { ar: 'الْبُلْدَانُ وَاللُّغَاتُ', tr: 'Ülkeler ve diller' },
  3: { ar: 'السَّفَرُ', tr: 'Yolculuk' },
  4: { ar: 'الْمُوَاصَلَاتُ وَالْجِهَاتُ', tr: 'Ulaşım ve yönler' },
  5: { ar: 'الْعَمَلُ', tr: 'İş' },
  6: { ar: 'الِاتِّصَالَاتُ', tr: 'İletişim' },
  7: { ar: 'الْعَائِلَةُ', tr: 'Aile' },
  8: { ar: 'نَشَاطَاتٌ يَوْمِيَّةٌ', tr: 'Günlük etkinlikler' },
  9: { ar: 'الْمَلَابِسُ', tr: 'Giyim' },
  10: { ar: 'الطَّعَامُ وَالْوَجَبَاتُ', tr: 'Yiyecekler ve öğünler' },
  11: { ar: 'الْوَقْتُ', tr: 'Zaman' },
  12: { ar: 'صِفَاتٌ', tr: 'Sıfatlar' },
  13: { ar: 'الْمَنْزِلُ', tr: 'Ev' }
};
