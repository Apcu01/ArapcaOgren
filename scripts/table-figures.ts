/**
 * İndirilebilir tabloları üretir: public/tablolar/arapca-harfler.webp ve .pdf ... Görsellerin boyutu src/lib/table-sizes.json'a yazılır.
 * Tabloların içeriği (src/lib/table-figures.ts, rehber yazıları, çekim kuralları) değişince yeniden çalıştırılır:
 *   npx tsx scripts/table-figures.ts [yalnızca adında bu geçenler]
 */
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { TABLE_FIGS, type FigPart } from '../src/lib/table-figures';

const only = process.argv[2] || '';
const font = (f: string) => `data:font/woff2;base64,${readFileSync('src/fonts/' + f).toString('base64')}`;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mark = readFileSync('public/logo.svg', 'utf8').replace(/<\?xml.*?\?>/, '');

const CSS = `
@font-face{font-family:M;src:url(${font('manrope-tr.woff2')});font-weight:200 800}
@font-face{font-family:A;src:url(${font('noto-sans-arabic.woff2')});font-weight:100 900}
@page{size:A4;margin:11mm}
*{box-sizing:border-box;margin:0;padding:0}
body{width:900px;background:#fffcf7;color:#2a1d13;font:500 15px/1.35 M,sans-serif;padding:34px 36px 26px}
header{display:flex;align-items:center;justify-content:space-between;gap:20px;padding-bottom:14px;border-bottom:3px solid #c8894a}
h1{font-size:28px;line-height:1.15;font-weight:800;letter-spacing:-.02em}
.site{display:flex;align-items:center;gap:9px;font-weight:800;font-size:15px;white-space:nowrap}.site svg{width:30px;height:30px}
h2{font-size:17px;font-weight:800;margin:20px 0 6px;color:#8c5724}
.cols{display:grid;gap:0 26px;align-items:start;margin-top:14px}h2+.cols{margin-top:0}
table{width:100%;border-collapse:collapse}
th{font-size:12px;font-weight:700;text-align:left;color:#6e5948;padding:5px 7px;border-bottom:1.5px solid #cdb79d}
td{padding:3px 7px;border-bottom:1px solid #e7daca;vertical-align:middle}
.ar,.big{font-family:A;font-weight:500;direction:rtl;unicode-bidi:isolate;text-align:right;white-space:nowrap}
th.ar,th.big{font-family:M;font-weight:700;direction:ltr}
td.ar{font-size:22px;line-height:1.6}td.big{font-size:30px;line-height:1.5;color:#96571a}
.tl{color:#6e5948}.t{font-weight:700}
footer{margin-top:16px;font-size:13px;color:#6e5948;display:flex;justify-content:space-between}
.sayilar{font-size:12.5px}.sayilar td{padding:1px 5px}.sayilar td.ar{font-size:16px;line-height:1.55}.sayilar th{padding:4px 5px}
@media print{body{padding:0;width:auto;background:#fff}tr{break-inside:avoid}}`;

function part(p: FigPart) {
  const n = p.split ?? 1, per = Math.ceil(p.rows.length / n);
  const row = (r: string[]) => `<tr>${r.map((c, i) => `<td class="${p.cols[i]}">${esc(c)}</td>`).join('')}</tr>`;
  const one = (rows: string[][]) => `<table><thead><tr>${p.head.map((h, i) => `<th class="${p.cols[i]}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row).join('')}</tbody></table>`;
  return `${p.h ? `<h2>${esc(p.h)}</h2>` : ''}<div class="cols" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${Array.from({ length: n }, (_, i) => one(p.rows.slice(i * per, (i + 1) * per))).join('')}</div>`;
}

async function main() {
  mkdirSync('public/tablolar', { recursive: true });
  const sizesFile = 'src/lib/table-sizes.json';
  const sizes: Record<string, [number, number]> = JSON.parse(readFileSync(sizesFile, 'utf8'));
  const browser = await chromium.launch();
  for (const f of TABLE_FIGS.filter((x) => x.id.includes(only))) {
    const page = await browser.newPage({ viewport: { width: 900, height: 800 }, deviceScaleFactor: 1.6 });
    await page.setContent(`<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${esc(f.title)}</title><style>${CSS}</style></head><body class="${f.id}"><header><h1>${esc(f.title)}</h1><span class="site">${mark}arapcaogren.com</span></header>${f.parts().map(part).join('')}<footer><span>Sesli dinle ve alıştırma yap: arapcaogren.com</span><span>Sınıfta serbestçe çoğaltılabilir</span></footer></body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => [...document.querySelectorAll('table')].filter((t) => t.scrollWidth > t.parentElement!.clientWidth / Number(getComputedStyle(t.parentElement!).gridTemplateColumns.split(' ').length) + 2).length);
    const png = await page.locator('body').screenshot();
    const out = `public/tablolar/${f.file}`;
    const info = await sharp(png).webp({ quality: 82 }).toFile(out + '.webp');
    sizes[f.id] = [info.width, info.height];
    // A4'e sığan en büyük ölçek: tablo tek sayfada kalsın
    let pdf = Buffer.alloc(0), pages = 0, scale = 1.05;
    for (; scale > 0.5; scale -= 0.05) {
      pdf = Buffer.from(await page.pdf({ format: 'A4', printBackground: true, tagged: true, preferCSSPageSize: true, scale }));
      pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
      if (pages === 1) break;
    }
    writeFileSync(out + '.pdf', pdf);
    console.log(`${out}  ${info.width}x${info.height}  webp ${Math.round(info.size / 1024)} KB  pdf ${Math.round(statSync(out + '.pdf').size / 1024)} KB  ${pages} sayfa, ölçek ${scale.toFixed(2)}${over ? '  TAŞAN TABLO ' + over : ''}`);
    await page.close();
  }
  await browser.close();
  writeFileSync(sizesFile, JSON.stringify(sizes, null, 2) + '\n');
}
main().catch((e) => { console.error(e); process.exit(1); });
