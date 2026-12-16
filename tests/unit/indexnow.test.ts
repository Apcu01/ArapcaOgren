import { describe, expect, it } from 'vitest';
import { indexNowEnabled } from '@/lib/indexnow';
import { HOME_FAQ, TEST_FAQ, faqLd } from '@/lib/faq';

describe('indexNowEnabled', () => {
  it('yerel adreste ve http sitede kapalı', () => {
    expect(indexNowEnabled('http://localhost:3000')).toBe(false);
    expect(indexNowEnabled('http://arapcaogren.com')).toBe(false);
  });
  it('testlerde (production dışı) canlı adreste de kapalı', () => expect(indexNowEnabled('https://arapcaogren.com')).toBe(false));
});

describe('faqLd', () => {
  it('her soruyu cevabıyla yazar', () => {
    const ld = faqLd(HOME_FAQ);
    expect(ld['@type']).toBe('FAQPage');
    expect(ld.mainEntity).toHaveLength(HOME_FAQ.length);
    expect(ld.mainEntity[0].acceptedAnswer.text).toBe(HOME_FAQ[0].a);
  });
  it('sorular tekrarlanmaz ve site kurallarına uyar (uzun tire, kıvrık tırnak, üç nokta yok)', () => {
    const all = [...HOME_FAQ, ...TEST_FAQ];
    expect(new Set(all.map((f) => f.q)).size).toBe(all.length);
    for (const f of all) expect(f.q + f.a).not.toMatch(/[—–“”…]/);
  });
});
