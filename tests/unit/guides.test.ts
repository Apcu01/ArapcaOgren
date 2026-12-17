import { describe, expect, it } from 'vitest';
import { GUIDES, guideText, readMinutes } from '@/lib/guides';

const links = (s: string) => [...s.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);

describe('rehber yazıları', () => {
  it('adresler tekil ve düzgün', () => {
    const slugs = GUIDES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
  });
  it('rehberler arası bağlantılar var olan yazılara gider, bağlantılar site içi', () => {
    const slugs = new Set(GUIDES.map((g) => g.slug));
    for (const g of GUIDES) {
      const all = [...links(guideText(g)), ...g.study.map((x) => x.href), ...g.faq.flatMap((f) => (f.href ? [f.href] : []))];
      for (const h of all) {
        expect(h.startsWith('/'), `${g.slug}: ${h}`).toBe(true);
        const m = h.match(/^\/rehber\/([^#]+)/);
        if (m) expect(slugs.has(m[1]), `${g.slug}: ${h}`).toBe(true);
      }
    }
  });
  it('tablolarda her satırın sütun sayısı başlıkla aynı; Arapça işaretleri kapalı', () => {
    for (const g of GUIDES) {
      const text = guideText(g);
      expect(text.split('{{').length, g.slug).toBe(text.split('}}').length);
      for (const s of g.sections) for (const b of s.blocks) {
        if (!('table' in b)) continue;
        expect(b.table.cols.length, `${g.slug}#${s.id}`).toBe(b.table.head.length);
        for (const r of b.table.rows) expect(r.length, `${g.slug}#${s.id}`).toBe(b.table.head.length);
      }
    }
  });
  it('açıklamalar arama sonucuna sığar, her yazıda SSS var', () => {
    for (const g of GUIDES) {
      expect(g.desc.length, g.slug).toBeLessThanOrEqual(230);
      expect(g.faq.length, g.slug).toBeGreaterThanOrEqual(2);
      expect(readMinutes(g)).toBeGreaterThanOrEqual(2);
    }
  });
});
