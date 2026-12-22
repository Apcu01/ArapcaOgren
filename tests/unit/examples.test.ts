import { describe, expect, it } from 'vitest';
import { sameEnding, tokenKeys, wordKeys } from '@/lib/example-match';
import { readSentence } from '@/lib/read-ar';
import { SENTENCES } from '@/lib/word-examples';

const has = (token: string, word: string) => tokenKeys(token).includes(wordKeys(word)[0]);

describe('örnek cümle eşleştirme', () => {
  it('takı, ön ek, son hareke ve iyelik eki eşleşmeyi bozmaz', () => {
    expect(has('الْكِتَابَ', 'كِتَاب')).toBe(true);
    expect(has('الشَّمْسُ', 'شَمْس')).toBe(true);
    expect(has('وَالْمَسْجِدِ.', 'مَسْجِد')).toBe(true);
    expect(has('كِتَابًا', 'كِتَاب')).toBe(true);
    expect(has('عَمَّتِي', 'عَمَّة')).toBe(true);
    expect(has('ابْنُ', 'اِبْن')).toBe(true);
  });
  it('harekesi farklı kelimeler karışmaz', () => {
    expect(has('مِنْ', 'مَنْ')).toBe(false);
    expect(sameEnding('عَمِّي', 'عَمَّ')).toBe(false);
    expect(sameEnding('كَتَبَ', 'كَتَبَ')).toBe(true);
  });
  it('her satır tam harekeli Arapça ve Türkçe çeviridir, tekrar yoktur', () => {
    const lines = SENTENCES.trim().split('\n');
    expect(lines.length).toBeGreaterThan(500);
    for (const l of lines) {
      const [ar, tr, ...more] = l.split(' | ');
      expect(more, l).toEqual([]);
      expect(ar, l).toMatch(/^[\u0600-\u06FF\s.!؟،:]+$/);
      expect(tr, l).toMatch(/[.?!)]$/);
      // Harekesiz üç ünsüz yan yana gelmez
      expect(ar, l).not.toMatch(/[بتثجحخدذرزسشصضطظعغفقكلمنه]{3}/);
    }
    expect(new Set(lines.map((l) => l.split(' | ')[0])).size).toBe(lines.length);
  });
});

describe('cümle okunuşu', () => {
  it('takı ulanır, şemsî harfte uyum olur, cümle sonunda yuvarlak te okunmaz', () => {
    expect(readSentence('ذَهَبَ أَبِي إِلَى الْعَمَلِ.')).toBe("zehebe ebî ile'l-‘ameli.");
    expect(readSentence('طَلَعَتِ الشَّمْسُ.')).toBe("tale‘ati'ş-şemsu.");
    expect(readSentence('الْبَقَرَةُ فِي الْمَزْرَعَةِ.')).toBe("el-bekaratu fi'l-mezre‘a.");
    expect(readSentence('مَا اسْمُكَ؟')).toBe("me'smuke?");
    expect(readSentence('السَّيَّارَةُ الَّتِي أَمَامَ الْبَيْتِ')).toBe("es-seyyâratu'lletî emâme'l-beyti");
    expect(readSentence('جَزَاكَ اللّٰهُ خَيْرًا')).toBe("cezâke'llâhu hayran");
  });
});
