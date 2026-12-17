import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { SITE_NAME } from './site';

// Sosyal medya önizleme görseli (1200x630). Arapça harf birleştirme desteklenmediği için yalnızca Latin yazı kullanılır.
const FONT_DIR = path.join(process.cwd(), 'node_modules', '@fontsource', 'manrope', 'files');
let fonts: { name: string; data: Buffer; weight: 500 | 800; style: 'normal' }[] | null = null;
async function loadFonts() {
  if (fonts) return fonts;
  const f = (sub: string, w: 500 | 800) => fs.readFile(path.join(FONT_DIR, `manrope-${sub}-${w}-normal.woff`)).then((data) => ({ name: 'Manrope', data, weight: w, style: 'normal' as const }));
  fonts = await Promise.all([f('latin', 500), f('latin', 800), f('latin-ext', 500), f('latin-ext', 800)]);
  return fonts;
}
let logo: string | null = null;
async function logoData() {
  logo ??= 'data:image/svg+xml;base64,' + (await fs.readFile(path.join(process.cwd(), 'public', 'logo.svg'))).toString('base64');
  return logo;
}

// Arapça yazı ayrıca sharp (Pango/HarfBuzz) ile PNG olarak çizilir: harfler birleşir, harekeler yerine oturur.
// Yazı tipi Noto Sans Arabic (SIL Open Font License), sitenin kullandığı Arapça alt kümesi.
const AR_FONT = path.join(process.cwd(), 'src', 'assets', 'noto-sans-arabic.woff2');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Arapça yazıyı en fazla maxW x maxH kutusuna sığan saydam PNG olarak döndürür; çizilemezse null (görsel Arapçasız çıkar) */
export async function arabicImage(text: string, maxW: number, maxH: number, color = '#F2E8DC') {
  try {
    // Üstte ve altta boş satır: tek satır çizilince üstteki harekeler kesiliyor; boşluk sonra kırpılır
    const raw = await sharp({ text: { text: `<span foreground="${color}"> \n${esc(text)}\n </span>`, font: 'Noto Sans Arabic Bold 150', fontfile: AR_FONT, rgba: true, dpi: 72, align: 'centre' } }).png().toBuffer();
    const trimmed = await sharp(raw).trim().png().toBuffer({ resolveWithObject: true });
    let { width, height } = trimmed.info;
    if (!width || !height) return null;
    let png = trimmed.data;
    const k = Math.min(1, maxW / width, maxH / height);
    if (k < 1) {
      width = Math.round(width * k);
      height = Math.round(height * k);
      png = await sharp(png).resize(width, height).png().toBuffer();
    }
    return { src: 'data:image/png;base64,' + png.toString('base64'), width, height };
  } catch {
    return null;
  }
}

export async function ogImage({ title, kicker, sub }: { title: string; kicker: string; sub: string }) {
  const [fs_, lg] = await Promise.all([loadFonts(), logoData()]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0E0B09', padding: 48, fontFamily: 'Manrope' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#18120E', border: '3px solid #4A3424', borderRadius: 36, padding: '48px 56px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lg} width={76} height={76} alt="" />
            <span style={{ fontSize: 36, fontWeight: 800, color: '#F2E8DC' }}>{SITE_NAME}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: '#C08A55', letterSpacing: 3 }}>{kicker.toLocaleUpperCase('tr')}</span>
            <span style={{ fontSize: title.length > 26 ? 64 : 80, fontWeight: 800, color: '#F2E8DC', lineHeight: 1.05 }}>{title}</span>
            <span style={{ fontSize: 30, fontWeight: 500, color: '#B8A595', lineHeight: 1.35 }}>{sub}</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fs_ }
  );
}

/** Kelime sayfasının paylaşım görseli: harekeli Arapça kelime büyük, altında okunuşu ve anlamı */
export async function ogWordImage({ ar, tl, tr, type }: { ar: string; tl: string; tr: string; type: string }) {
  const [fs_, lg, word] = await Promise.all([loadFonts(), logoData(), arabicImage(ar, 1000, 220)]);
  const meaning = tr.length > 70 ? tr.slice(0, 69).replace(/[\s,;]+\S*$/, '') + '…' : tr;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0E0B09', padding: 48, fontFamily: 'Manrope' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#18120E', border: '3px solid #4A3424', borderRadius: 36, padding: '40px 56px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lg} width={60} height={60} alt="" />
              <span style={{ fontSize: 30, fontWeight: 800, color: '#F2E8DC' }}>{SITE_NAME}</span>
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#C08A55', letterSpacing: 3 }}>{('Arapça kelime' + (type ? ' · ' + type : '')).toLocaleUpperCase('tr')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 230 }}>
            {word ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={word.src} width={word.width} height={word.height} alt="" />
            ) : (
              <span style={{ fontSize: 96, fontWeight: 800, color: '#F2E8DC' }}>{tl}</span>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 40, fontWeight: 800, color: '#C08A55' }}>{tl}</span>
            <span style={{ fontSize: meaning.length > 40 ? 34 : 44, fontWeight: 500, color: '#F2E8DC', textAlign: 'center' }}>{meaning}</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fs_ }
  );
}
