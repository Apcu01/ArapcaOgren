/* Site haritası bölümlere ayrılır: Search Console her bölümün kaç adresinin dizine girdiğini ayrı gösterir.
   /sitemap.xml bu bölümleri listeleyen dizindir; her bölüm /sitemaps/sitemap/<bölüm>.xml adresindedir. */
export const SITEMAP_SECTIONS = ['genel', 'dersler', 'rehber', 'okuma', 'listeler', 'kelime', 'yazilis', 'fiil'] as const;
export type SitemapSection = (typeof SITEMAP_SECTIONS)[number];

export const sitemapSectionPath = (s: SitemapSection) => `/sitemaps/sitemap/${s}.xml`;
