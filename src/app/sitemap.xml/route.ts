import { siteOrigin } from '@/lib/site';
import { SITEMAP_SECTIONS, sitemapSectionPath } from '@/lib/sitemap-sections';

/* Site haritası dizini (sitemap index). Search Console'a gönderilen adres bu olduğu için yeri değişmez. */
export const dynamic = 'force-dynamic';

export function GET() {
  const base = siteOrigin();
  const items = SITEMAP_SECTIONS.map((s) => `  <sitemap><loc>${base}${sitemapSectionPath(s)}</loc></sitemap>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600' } });
}
