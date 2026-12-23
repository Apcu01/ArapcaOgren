import 'server-only';
import { NextResponse } from 'next/server';
import { limitKey } from './client-ip';

/* Herkese açık uç noktalar için ağ başına basit hız sınırı (sunucu belleğinde, veritabanına yük bindirmez).
   Okul ve ev ağlarında birçok kişi aynı IP ile çıkar; sınırlar böyle bir sınıfın (40 kişiye kadar) rahat kullanımına göre
   ayarlıdır. Amaç, bir betikle sürekli istek gönderilip sayıların şişirilmesini ya da sunucunun yorulmasını önlemek. */
type Win = { n: number; reset: number };
const g = globalThis as unknown as { __arbThrottle?: Map<string, Win>; __arbSwept?: number };
const store = (g.__arbThrottle ??= new Map());

export const LIMITS = {
  metrics: { max: 300, windowMs: 60_000 },
  presence: { max: 400, windowMs: 60_000 },
  events: { max: 1500, windowMs: 60_000 },
  lookup: { max: 300, windowMs: 60_000 },
  // Yazı atölyesi: yazım denetimi, kelime bankası ve alıştırma kelimeleri
  writing: { max: 200, windowMs: 60_000 },
  // Canlı yarışma: 80 kişilik bir sınıf saniyede bir durum sorar
  live: { max: 6000, windowMs: 60_000 },
  liveCreate: { max: 30, windowMs: 3_600_000 },
  // Tutmayan yarışma PIN'i: PIN'leri sırayla deneyip süren yarışmaları bulmak saatler yerine günler sürsün
  livePin: { max: 100, windowMs: 60_000 },
  // Sınıf açma ve kodla katılma: bütün sınıf aynı ağdan katılabilir, kod tahmini ise yavaşlar
  classes: { max: 200, windowMs: 600_000 }
} as const;

type Kind = keyof typeof LIMITS;
const tooMany = (w: Win, now: number) =>
  NextResponse.json({ error: 'Çok fazla istek. Biraz bekleyip tekrar dene.' }, { status: 429, headers: { 'Retry-After': String(Math.ceil((w.reset - now) / 1000)) } });

/** Sayacı artırır; sınır aşıldıysa 429 yanıtı, aşılmadıysa null döner */
export function throttle(kind: Kind, req: Request) {
  const { max, windowMs } = LIMITS[kind];
  const key = kind + ':' + limitKey(req);
  const now = Date.now();
  const w = store.get(key);
  if (!w || now >= w.reset) store.set(key, { n: 1, reset: now + windowMs });
  else if (++w.n > max) return tooMany(w, now);
  // Süresi dolanları temizle; tablo büyükken her istekte baştan sona taranmasın diye en çok 10 saniyede bir
  if (store.size > 5000 && now - (g.__arbSwept ?? 0) > 10_000) {
    g.__arbSwept = now;
    for (const [k, x] of store) if (now >= x.reset) store.delete(k);
  }
  return null;
}

/** Sayacı artırmadan bakar: yalnızca tutmayan denemelerin sayıldığı işlerde (yarışma PIN'i) denemeden önce sorulur */
export function throttled(kind: Kind, req: Request) {
  const now = Date.now();
  const w = store.get(kind + ':' + limitKey(req));
  return w && now < w.reset && w.n >= LIMITS[kind].max ? tooMany(w, now) : null;
}
