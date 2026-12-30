import { describe, expect, it } from 'vitest';
import { shownVideos, VIDEO_WORDS, videoQuiz, videoTexts } from '@/lib/video-words';
import { deepClean } from '../../scripts/typography';

const HARAKA = /[ًٌٍَُِّْٰ]/;
const HOUR = 3600e3;
const last = VIDEO_WORDS[VIDEO_WORDS.length - 1];

describe('videolardaki kelimeler', () => {
  it('kayıtlar çıkış sırasında; kimlikler tekrarsız, kelimeler harekeli', () => {
    const t = VIDEO_WORDS.map((v) => Date.parse(v.on));
    expect(t.every(Number.isFinite)).toBe(true);
    expect([...t].sort((a, b) => a - b)).toEqual(t);
    expect(new Set(t).size).toBe(t.length);
    expect(new Set(VIDEO_WORDS.map((v) => v.id)).size).toBe(VIDEO_WORDS.length);
    for (const v of VIDEO_WORDS) {
      expect(v.words.length > 0 || !!v.note, v.id).toBe(true);
      expect(new Set(v.words.map((x) => x.ar)).size, v.id).toBe(v.words.length);
      for (const x of v.words) { expect(x.ar, v.id).toMatch(HARAKA); expect(x.tl.trim() && x.tr.trim(), x.ar).toBeTruthy(); }
      if (v.heard) expect(v.words[0].tr, v.id).not.toBe(v.heard);
    }
    expect(videoTexts().length).toBeGreaterThan(40);
  });
  it('yazım: uzun tire, kıvrık tırnak ve üç nokta karakteri yok', () => {
    expect(deepClean(VIDEO_WORDS)).toEqual(VIDEO_WORDS);
  });
  it('çıkmamış video gizli kalır, üç saat kala görünür; en yenisi en üstte', () => {
    const v = VIDEO_WORDS[3], at = Date.parse(v.on);
    expect(shownVideos(at - 4 * HOUR).map((x) => x.id)).not.toContain(v.id);
    expect(shownVideos(at - 2 * HOUR)[0].id).toBe(v.id);
    expect(shownVideos(Date.parse(last.on) + HOUR)).toHaveLength(VIDEO_WORDS.length);
  });
  it('deneme: her gün dört soru, cevap ve sanılan söz şıklarda birer kez', () => {
    for (let t = Date.parse(VIDEO_WORDS[4].on); t < Date.parse(last.on) + 48 * HOUR; t += 12 * HOUR) {
      const shown = shownVideos(t), quiz = videoQuiz(shown);
      expect(quiz).toHaveLength(4);
      for (const q of quiz) {
        const v = shown.find((x) => x.words[0]?.ar === q.ar)!;
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size, v.id).toBe(4);
        expect(q.options[q.answer]).toBe(v.words[0].tr);
        expect(q.options).toContain(v.heard);
      }
      expect(new Set(quiz.map((q) => q.answer)).size).toBeGreaterThan(1);
    }
  });
});
