import type { NextConfig } from 'next';

/* Betikler yalnızca siteden, ziyaretçi istatistiğinden (stats.minefox.net) ve Cloudflare ölçümünden yüklenir. 'unsafe-inline' gerekli: sayfalar
   önceden hazırlanıp önbellekten verildiği için her yanıta özel nonce kullanılamıyor. Geliştirmede React yenilemesi eval ister. */
const CSP = ["frame-ancestors 'self'", "base-uri 'self'", "object-src 'none'", "form-action 'self' https://accounts.google.com",
  `script-src 'self' 'unsafe-inline' https://stats.minefox.net https://static.cloudflareinsights.com${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`].join('; ');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Ziyaret edilen sayfalar tarayıcıda 30 sn tutulur: geri dönüşler ve gidip gelmeler sunucuyu beklemez.
  // Yönetim panelindeki değişiklikler router.refresh() ile hemen yenilenir.
  experimental: { staleTimes: { dynamic: 30 } },
  // Güvenlik başlıkları: site başka sitelerin çerçevesine gömülemez (tıklama tuzağı),
  // yönlendiren adres başka sitelere yalnızca alan adı olarak gider, kamera ve konum kapalıdır.
  // Mikrofon yalnızca sitenin kendisine açıktır (sesli tekrar kaydı). HSTS ve nosniff Cloudflare'dan gelir.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: CSP },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=(self), payment=(), usb=(), browsing-topics=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          { key: 'X-Content-Type-Options', value: 'nosniff' }
        ]
      }
    ];
  },
  // Eski sitedeki .html'li adresler yeni temiz adreslere yönlenir
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(konu|sozluk|ilerleme|alfabe).html', destination: '/:page', permanent: true },
      // Ünite listelerinin eski adresleri (kitap adı adreslerden çıkarıldı)
      { source: '/hazir-listeler/silsiletul-lisan-:b(1|2)-unite-:u(\\d+)', destination: '/hazir-listeler/seviye-:b-unite-:u', permanent: true },
      // Alfabe yazısı alfabe sayfasıyla birleşti
      { source: '/rehber/arap-alfabesi', destination: '/alfabe', permanent: true }
    ];
  }
};

export default nextConfig;
