import { describe, expect, it, vi } from 'vitest';
vi.mock('@/db', () => ({ db: {} }));
import { classify, entryRef, DIRECT } from '@/lib/traffic';
import { cohorts, section, tallyLandings, weekOf } from '@/lib/growth';
import { doneSteps, shouldNudge } from '@/components/SignupNudge';

describe('kaynak sınıflandırma', () => {
  it('arama motorları, yapay zekâ ve sosyal ağlar', () => {
    expect(classify('www.google.com.tr')).toEqual({ label: 'Google', kind: 'search' });
    expect(classify('gemini.google.com').label).toBe('Gemini');
    expect(classify('utm:chatgpt.com')).toEqual({ label: 'ChatGPT', kind: 'ai' });
    expect(classify('www.perplexity.ai').kind).toBe('ai');
    expect(classify('l.instagram.com').label).toBe('Instagram');
    expect(classify('com.google.android.gm').label).toBe('Google');
    expect(classify('t.co').label).toBe('X (Twitter)');
    expect(classify('eksisozluk.com').label).toBe('Ekşi Sözlük');
  });
  it('doğrudan, bilinmeyen site ve kampanya', () => {
    expect(classify(DIRECT).kind).toBe('direct');
    expect(classify(null).kind).toBe('direct');
    expect(classify('www.ornekokul.k12.tr')).toEqual({ label: 'ornekokul.k12.tr', kind: 'site' });
    expect(classify('utm:okul-afisi')).toEqual({ label: 'okul-afisi', kind: 'campaign' });
  });
});

describe('giriş kaynağı', () => {
  it('utm_source yönlendireni geçer ve temizlenir', () => {
    expect(entryRef('https://www.google.com/', '?utm_source=ChatGPT.com', 'arapcaogren.com')).toBe('utm:chatgpt.com');
    expect(entryRef('', '?utm_source=<script>', 'arapcaogren.com')).toBe('utm:script');
  });
  it('yönlendiren alan adı, doğrudan ve iç sekme', () => {
    expect(entryRef('https://www.bing.com/search?q=arapca', '', 'arapcaogren.com')).toBe('www.bing.com');
    expect(entryRef('', '', 'arapcaogren.com')).toBe(DIRECT);
    expect(entryRef('https://arapcaogren.com/kelime', '', 'arapcaogren.com')).toBeNull();
    expect(entryRef('bozuk', '', 'arapcaogren.com')).toBe(DIRECT);
  });
});

describe('büyüme hesapları', () => {
  const T = Date.UTC(2026, 11, 10, 12);
  it('hesap açma, hesaptan önceki son girişe yazılır', () => {
    const r = tallyLandings([
      { ref: 'www.google.com', path: '/kelime/kitap', visitor: 'a', at: T },
      { ref: 'direct', path: '/', visitor: 'a', at: T + 3_600_000 },
      { ref: 'direct', path: '/alfabe', visitor: 'a', at: T + 9 * 3_600_000 },
      { ref: 'chatgpt.com', path: '/', visitor: 'b', at: T },
      { ref: 'chatgpt.com', path: '/', visitor: 'b', at: T + 60_000 }
    ], [{ visitor: 'a', at: T + 2 * 3_600_000 }]);
    expect(r.totals).toEqual({ landings: 5, visitors: 2, signups: 1 });
    const direct = r.sources.find((s) => s.label === 'Doğrudan')!;
    expect(direct).toMatchObject({ visitors: 1, landings: 2, signups: 1 });
    expect(r.sources.find((s) => s.label === 'Google')!.signups).toBe(0);
    expect(r.sources.find((s) => s.label === 'ChatGPT')).toMatchObject({ visitors: 1, landings: 2, signups: 0 });
    expect(r.sections.find((s) => s.path === '/kelime/…')!.visitors).toBe(1);
  });
  it('bölüm ve hafta', () => {
    expect(section('/')).toBe('/');
    expect(section('/okuma')).toBe('/okuma');
    expect(section('/kelime/kitap')).toBe('/kelime/…');
    expect(weekOf(Date.UTC(2026, 11, 17))).toBe('2026-12-14'); // perşembe → pazartesi
    expect(weekOf(Date.UTC(2026, 11, 14))).toBe('2026-12-14');
  });
  it('geri gelme oranı yalnızca süresi dolan hesaplarda', () => {
    const now = Date.UTC(2026, 11, 31);
    const D = 86_400_000;
    const c = cohorts([
      { id: 1, at: now - 30 * D },
      { id: 2, at: now - 30 * D },
      { id: 3, at: now - 3 * D }
    ], new Map([[1, [0, 2, 25]], [2, [0]], [3, [1]]]), now);
    const old = c.find((x) => x.users === 2)!;
    expect(old.w1).toEqual({ n: 1, of: 2 });
    expect(old.w4).toEqual({ n: 1, of: 2 });
    const fresh = c.find((x) => x.users === 1)!;
    expect(fresh.w1.of).toBe(0);
  });
});

describe('kayıt hatırlatması', () => {
  it('biten adımları sayar', () => {
    expect(doneSteps({ progress: { a: { lesson: true, acts: { x: { best: 1, done: true, tries: 1, last: 1 }, y: { best: 0.2, done: false, tries: 1, last: 0.2 } } } }, last: null, days: [], counts: {} })).toBe(2);
  });
  it('3 adımda bir kez, kapatılınca 15 adım sonra, en fazla 3 kez', () => {
    expect(shouldNudge(2, null)).toBe(false);
    expect(shouldNudge(3, null)).toBe(true);
    expect(shouldNudge(10, { at: 3, shows: 1 })).toBe(false);
    expect(shouldNudge(18, { at: 3, shows: 1 })).toBe(true);
    expect(shouldNudge(99, { at: 3, shows: 3 })).toBe(false);
  });
});
