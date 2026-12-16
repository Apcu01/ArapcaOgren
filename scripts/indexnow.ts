/**
 * Sitenin bütün adreslerini (canlı site haritasından) IndexNow ile Bing, Yandex ve diğerlerine bildirir.
 * Site yayına alındıktan ve /indexnow.txt açıldıktan sonra bir kez çalıştırılır; yeni dersler ve metinler zaten
 * yönetim panelinden yayına alınırken kendiliğinden bildirilir.
 *
 *   npm run indexnow             Canlı siteyi (SITE_URL) bildirir
 *   npm run indexnow -- --dry    Yalnızca kaç adres gideceğini gösterir
 */
import { config } from 'dotenv';
import { INDEXNOW_KEY, submitIndexNow } from '../src/lib/indexnow';

config({ path: '.env.local', quiet: true });
config({ quiet: true });

async function main() {
  const origin = (process.env.SITE_URL || '').replace(/\/+$/, '');
  if (!origin.startsWith('https://')) throw new Error('SITE_URL https ile başlayan canlı adres olmalı.');
  const key = await fetch(`${origin}/indexnow.txt`).then((r) => (r.ok ? r.text() : ''));
  if (key.trim() !== INDEXNOW_KEY) throw new Error(`${origin}/indexnow.txt henüz yayında değil. Önce siteyi güncelle.`);
  const xml = await fetch(`${origin}/sitemap.xml`).then((r) => r.text());
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => u.startsWith(origin));
  console.log(`${urls.length} adres bulundu.`);
  if (process.argv.includes('--dry')) return;
  for (let i = 0; i < urls.length; i += 10_000) console.log(`Gönderildi: ${await submitIndexNow(urls.slice(i, i + 10_000), origin)}`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
