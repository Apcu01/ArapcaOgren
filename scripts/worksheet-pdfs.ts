/**
 * Ortaokul ünitelerinin hazır PDF'lerini üretir: public/pdf/arapca-5-sinif-1-unite-merhaba.pdf ...
 * Ünite kelimeleri (src/lib/school-units.ts), sözlükteki anlamları ya da kâğıdın görünümü değişince yeniden çalıştırılır.
 * Karekod ve alt bilgi sitenin gerçek adresini göstersin diye sunucu SITE_URL ile açılır:
 *   SITE_URL=https://arapcaogren.com npm run dev -- -p 3401
 *   npx tsx scripts/worksheet-pdfs.ts http://localhost:3401 [yalnızca adresinde bu geçenler]
 */
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { SCHOOL_UNITS, unitPdf, unitSlug } from '../src/lib/school-units';

const PAGES = 6;
const base = process.argv[2] || 'http://localhost:3000';
const only = process.argv[3] || '';

async function main() {
  mkdirSync('public/pdf', { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ locale: 'tr-TR' });
  await page.route(/\/api\/(events|metrics|presence)|stats\./, (r) => r.abort());
  let bad = 0, total = 0;
  for (const u of SCHOOL_UNITS.filter((x) => unitSlug(x).includes(only))) {
    await page.goto(`${base}/calisma-kagidi/${unitSlug(u)}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.documentElement.classList.contains('ar-font'));
    await page.evaluate(async () => { document.querySelector('nextjs-portal')?.remove(); await document.fonts.ready; });
    const label = await page.locator('.sheet-qr').innerText();
    if (!label.includes('arapcaogren.com')) throw new Error(`Karekodun adresi yanlış ("${label}"): sunucuyu SITE_URL=https://arapcaogren.com ile aç.`);
    const pdf = await page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true });
    const n = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    const file = 'public' + unitPdf(u);
    writeFileSync(file, pdf);
    const kb = Math.round(statSync(file).size / 1024);
    total += kb;
    if (n !== PAGES) bad++;
    console.log(`${file}  ${n} sayfa  ${kb} KB${n !== PAGES ? `  <- ${PAGES} olmalı` : ''}`);
  }
  await browser.close();
  console.log(`Toplam ${total} KB${bad ? `, ${bad} dosyanın sayfa sayısı yanlış` : ''}`);
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
