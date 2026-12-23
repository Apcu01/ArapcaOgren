import { describe, expect, it } from 'vitest';
import { blockedFor, waitMessage, type AttemptRow } from '@/lib/limits';

const now = new Date('2026-10-23T12:00:00Z');
const ago = (min: number) => new Date(now.getTime() - min * 60e3);
const fail = (email: string | null, ip: string, min: number): AttemptRow => ({ email, ip, ok: false, createdAt: ago(min) });

describe('giriş denemesi sınırı', () => {
  it('aynı ağdan aynı e-postaya 4 hatalı denemede engel yok, 5.de var', () => {
    const rows = [1, 2, 3, 4].map((m) => fail('a@x.com', '1.1.1.1', m));
    expect(blockedFor('login', rows, 'a@x.com', '1.1.1.1', now)).toBe(0);
    rows.push(fail('a@x.com', '1.1.1.1', 0.5));
    expect(blockedFor('login', rows, 'a@x.com', '1.1.1.1', now)).toBeGreaterThan(0);
  });

  it('başkasının hatalı denemeleri hesabın sahibini dışarıda bırakmaz', () => {
    const rows = [1, 2, 3, 4, 5].map((m) => fail('a@x.com', '6.6.6.6', m));
    expect(blockedFor('login', rows, 'a@x.com', '6.6.6.6', now)).toBeGreaterThan(0);
    expect(blockedFor('login', rows, 'a@x.com', '1.1.1.1', now)).toBe(0);
  });

  it('ağ değiştirerek denemenin de sınırı var: e-postaya toplam 30', () => {
    const rows = Array.from({ length: 30 }, (_, i) => fail('a@x.com', `7.7.7.${i % 10}`, 1));
    expect(blockedFor('login', rows.slice(1), 'a@x.com', '1.1.1.1', now)).toBe(0);
    expect(blockedFor('login', rows, 'a@x.com', '1.1.1.1', now)).toBeGreaterThan(0);
  });

  it('kitap kodu: ağ başına 8, bütün siteden 60 hatalı deneme', () => {
    const one = Array.from({ length: 8 }, () => fail(null, '5.5.5.5', 1));
    expect(blockedFor('book', one, null, '5.5.5.5', now)).toBeGreaterThan(0);
    expect(blockedFor('book', one, null, '4.4.4.4', now)).toBe(0);
    const many = Array.from({ length: 60 }, (_, i) => fail(null, `5.5.${i}.1`, 1));
    expect(blockedFor('book', many, null, '4.4.4.4', now)).toBeGreaterThan(0);
  });

  it('engel en eski sayılan deneme pencereden çıkınca kalkar', () => {
    const rows = [14, 10, 8, 6, 2].map((m) => fail('a@x.com', '1.1.1.1', m));
    const wait = blockedFor('login', rows, 'a@x.com', '1.1.1.1', now);
    // En eski deneme 14 dk önce: yaklaşık 1 dk sonra açılır
    expect(wait).toBeGreaterThan(0);
    expect(wait).toBeLessThanOrEqual(60);
  });

  it('15 dakikadan eski denemeler sayılmaz', () => {
    const rows = [16, 17, 18, 19, 20].map((m) => fail('a@x.com', '1.1.1.1', m));
    expect(blockedFor('login', rows, 'a@x.com', '1.1.1.1', now)).toBe(0);
  });

  it('başarılı girişler hatalı sayılmaz', () => {
    const rows: AttemptRow[] = [1, 2, 3, 4, 5].map((m) => ({ email: 'a@x.com', ip: '1.1.1.1', ok: true, createdAt: ago(m) }));
    expect(blockedFor('login', rows, 'a@x.com', '1.1.1.1', now)).toBe(0);
  });

  it("farklı e-postalarla aynı IP'den 20 hatalı deneme IP'yi engeller", () => {
    const rows = Array.from({ length: 20 }, (_, i) => fail(`k${i}@x.com`, '9.9.9.9', 1));
    expect(blockedFor('login', rows, 'yeni@x.com', '9.9.9.9', now)).toBeGreaterThan(0);
    expect(blockedFor('login', rows, 'yeni@x.com', '8.8.8.8', now)).toBe(0);
  });

  it('kayıtta başarılı denemeler de sayılır (ağ başına saatte 45: bir sınıf birlikte kayıt olabilir)', () => {
    const rows: AttemptRow[] = Array.from({ length: 45 }, (_, i) => ({ email: null, ip: '3.3.3.3', ok: true, createdAt: ago(1 + i) }));
    expect(blockedFor('register', rows, null, '3.3.3.3', now)).toBeGreaterThan(0);
    expect(blockedFor('register', rows.slice(5), null, '3.3.3.3', now)).toBe(0);
  });

  it('bekleme mesajı dakikayı yukarı yuvarlar', () => {
    expect(waitMessage(61)).toContain('2 dakika');
  });
});
