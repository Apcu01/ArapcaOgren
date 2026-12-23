import { describe, expect, it } from 'vitest';
import { guideBySlug } from '@/lib/guides';
import { TOPIC_SEO_IDS, topicSeo } from '@/lib/topic-seo';

const all = TOPIC_SEO_IDS.map((id) => ({ id, ...topicSeo({ id, name: id }) }));

describe('ders başlıkları', () => {
  it('arama başlığında "Arapça" geçer, başlıklar birbirinden farklıdır ve sonuçta kesilmeyecek kadar kısadır', () => {
    // "Kâne ve kardeşleri", "İsm-i fail" gibi yalnızca Arapçada olan konularda Arapça sözcüğü aranmaz
    const own = /^(Kâne|İnne|Mezid|İsm-i|Muzari|Gayri)/;
    for (const t of all) expect(own.test(t.title) || /arapça/i.test(t.title), t.title).toBe(true);
    expect(new Set(all.map((t) => t.title)).size).toBe(all.length);
    expect(new Set(all.map((t) => t.h1)).size).toBe(all.length);
    for (const t of all) expect(t.title.length, t.title).toBeLessThanOrEqual(60);
  });
  it('bağlanan rehber yazıları gerçekten var ve o yazı da derse bağlanır', () => {
    for (const t of all.filter((x) => x.guide)) {
      const g = guideBySlug(t.guide!);
      expect(g, t.guide).not.toBeNull();
    }
    const back = (slug: string, id: string) => JSON.stringify(guideBySlug(slug)).includes(`/konu/${id}`);
    for (const [slug, id] of [['arapca-renkler', 'renkler'], ['arapca-sayilar', 'sayilar'], ['arapca-zamirler', 'zamirler'], ['arapca-saat', 'saatler'], ['arapca-aile', 'aile']]) expect(back(slug, id), slug).toBe(true);
  });
  it('panelden eklenen yeni ders kısa adıyla görünür', () => {
    expect(topicSeo({ id: 'yeni-ders', name: 'Yeni Ders' })).toEqual({ h1: 'Yeni Ders', title: 'Yeni Ders: Arapça konu anlatımı' });
  });
});
