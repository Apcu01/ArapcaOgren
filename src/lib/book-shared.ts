/* Kitap sayfası: sunucu ve tarayıcı ortak bilgileri */
/** no: kitapta basılı sayfa numarası (yüklenirken verilmediyse null) */
export type BookPage = { id: number; unit: number; position: number; no: number | null; width: number; height: number };
export type BookUnit = { ar: string; tr: string };
/** no adreste görünür (/kitap/2), id veritabanındaki book sütunudur */
export type Book = { no: number; id: string; title: string; units: Record<number, BookUnit> };
/** Kitap seçme ekranındaki kart: yalnızca sayfası yüklenmiş kitaplar */
export type ShelfBook = { no: number; title: string; pages: number; units: number; cover: { id: number; width: number; height: number } };

// Ünite adları kitaptaki başlık sayfalarından (الدَّرْسُ ... altındaki başlık), Türkçesiyle
export const BOOKS: Book[] = [
  {
    no: 1, id: 'silsiletul-lisan-1', title: "Silsiletü'l-Lisan Arapçaya Giriş 1",
    units: {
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
    }
  },
  // Ünite adları sayfalar yüklenirken başlık sayfalarından yazılır; yazılmamış ünite yalnızca numarasıyla görünür
  { no: 2, id: 'silsiletul-lisan-2', title: "Silsiletü'l-Lisan Arapçaya Giriş 2", units: {} }
];

export const bookByNo = (no: number | string) => BOOKS.find((b) => String(b.no) === String(no));

/** "13. ünite: Ev"; adı henüz yazılmamışsa "13. ünite" */
export const unitLabel = (b: Book, u: number) => (b.units[u] ? `${u}. ünite: ${b.units[u].tr}` : `${u}. ünite`);
