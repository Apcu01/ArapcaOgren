import { describe, expect, it } from 'vitest';
import { buildAudioMap, recordOf } from '@/lib/audio-map';

const rows = [
  { id: 1, k: 'شعر', text: 'شَعْر' },
  { id: 2, k: 'كتب', text: 'كَتَبَ' }, { id: 3, k: 'v:كُتُب', text: 'كُتُب' },
  { id: 4, k: 'اذان', text: 'آذَان' },
  { id: 5, k: 'كتاب', text: 'كِتَابٌ' }
];
const map = buildAudioMap(rows, ['شَعْر', 'شِعْر', 'كَتَبَ', 'كُتُب', 'أَذَان', 'كِتَاب', 'زِلْزَال']);

describe('ses eşlemesi', () => {
  it('kendi kaydı olmayan kelimede harfleri aynı başka kelimenin kaydı çalınmaz', () => {
    expect(recordOf(map, 'شَعْر')).toBe(1);
    expect(recordOf(map, 'شِعْر')).toBe(0);
    expect(recordOf(map, 'أَذَان')).toBe(0);
  });
  it('harekeli kaydı olan kelime kendi kaydını bulur, yalnızca son harekesi farklı yazım aynı kaydı kullanır', () => {
    expect(recordOf(map, 'كُتُب')).toBe(3);
    expect(recordOf(map, 'كَتَبَ')).toBe(2);
    expect(recordOf(map, 'كِتَاب')).toBe(5);
    expect(recordOf(map, 'الْكِتَاب')).toBe(0);
    expect(recordOf(map, 'زِلْزَال')).toBe(0);
  });
});
