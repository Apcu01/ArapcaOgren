import type { NextConfig } from 'next';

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
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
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
      // Alan adının önceki sahibinden kalan ve hâlâ ziyaret alan adresler (Cloudflare kayıtlarında 404 veriyordu)
      { source: '/arabic', destination: '/', permanent: true },
      { source: '/arabic/:path*', destination: '/', permanent: true },
      { source: '/sayfalar/gizlilik-politikasi', destination: '/gizlilik', permanent: true }
    ];
  }
};

export default nextConfig;
