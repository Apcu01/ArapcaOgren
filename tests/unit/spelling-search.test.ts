import { describe, expect, it } from 'vitest';
import { byMeaning, nearMeaning, type SpellingRow } from '@/lib/spelling-search';

const rows: SpellingRow[] = [
  ['elma', 'تُفَّاح', 'tuffâh', '/kelime/tuffah'],
  ['su', 'مَاء', 'mâ’', '/kelime/ma'],
  ['şu, o (erkek)', 'ذٰلِكَ', 'zâlike', '/kelime/zalike'],
  ['ev, konut', 'مَنْزِل', 'menzil', '/kelime/menzil'],
  ['ev', 'بَيْت', 'beyt', '/kelime/beyt'],
  ['barınak, ev', 'مَسْكَن', 'mesken', '/kelime/mesken'],
  ['kış', 'شِتَاء', 'şitâ’', '/kelime/sita'],
  ['teşekkürler, sağ ol', 'شُكْرًا', 'şukran', '/kelime/sukran'],
  ['araba (binek)', 'سَيَّارَة', 'seyyâra', '/kelime/seyyara']
];
const tl = (m: { rows: SpellingRow[] } | null) => m?.rows.map((r) => r[2]) ?? null;

describe('Kelime bul: Türkçe yazılan kelimenin Arapçası', () => {
  it('anlamı tam bu olanları bulur, ilk anlamı bu olan önce gelir', () => {
    expect(tl(byMeaning(rows, 'elma'))).toEqual(['tuffâh']);
    expect(tl(byMeaning(rows, 'Ev'))).toEqual(['beyt', 'menzil', 'mesken']);
    expect(tl(byMeaning(rows, 'araba'))).toEqual(['seyyâra']);
  });
  it('Türkçe harfler doğru yazıldıysa benzerini karıştırmaz, yazılmadıysa yine bulur', () => {
    expect(tl(byMeaning(rows, 'su'))).toEqual(['mâ’']);
    expect(tl(byMeaning(rows, 'şu'))).toEqual(['zâlike']);
    expect(tl(byMeaning(rows, 'kis'))).toEqual(['şitâ’']);
  });
  it('Türkçe olmayan yazımda sonuç vermez', () => {
    for (const q of ['ketebe', 'e', '', 'كتب']) expect(byMeaning(rows, q), q).toBeNull();
  });
  it('tam karşılığı olmayanda yakın anlamları ayrı işaretler', () => {
    expect(byMeaning(rows, 'teşekkür')).toBeNull();
    expect(nearMeaning(rows, 'teşekkür')).toEqual({ rows: [rows[7]], near: true });
    expect(nearMeaning(rows, 'xyz')).toBeNull();
  });
});
