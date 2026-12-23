/* Site haritası bölümlere ayrılır: Search Console her bölümün kaç adresinin dizine girdiğini ayrı gösterir.
   /sitemap.xml bu bölümleri listeleyen dizindir; her bölüm /sitemaps/sitemap/<bölüm>.xml adresindedir. */
export const SITEMAP_SECTIONS = ['genel', 'dersler', 'rehber', 'okuma', 'listeler', 'kelime', 'yazilis', 'fiil'] as const;
export type SitemapSection = (typeof SITEMAP_SECTIONS)[number];

/* Bölümdeki sayfaların son değiştiği gün: içerik ya da sayfanın kendisi belirgin değişince elle güncellenir.
   Her yayında bugünün tarihi basılmaz: tarih gerçeği göstermezse Google onu dikkate almayı bırakır. Derslerde veritabanındaki
   düzenleme tarihi daha yeniyse o kullanılır; rehber yazılarının tarihi yazının kendisindedir (guides.ts, updated). */
export const SECTION_UPDATED: Record<Exclude<SitemapSection, 'genel' | 'rehber'>, string> = {
  dersler: '2026-12-23', kelime: '2026-12-23', okuma: '2026-12-22', listeler: '2026-12-23', yazilis: '2026-12-23', fiil: '2026-12-23'
};

/** Genel bölümünde baştan düzenlenen sayfalar: ana sayfa, alfabe, sözlük, kelime bul, alıştırmalar */
export const PAGES_UPDATED = '2026-12-23';

/** Öğretmen sayfası ve sınıfların çalışma kâğıtları (genel bölümünde) */
export const SCHOOL_UPDATED = '2026-12-23';

export const sitemapSectionPath = (s: SitemapSection) => `/sitemaps/sitemap/${s}.xml`;
