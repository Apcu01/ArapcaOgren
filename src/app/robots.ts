import type { MetadataRoute } from 'next';
import { siteOrigin } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  // /hatalarim ve /cevrimdisi burada yasak değil, sayfanın kendisinde noindex: yasaklanan sayfadaki noindex'i Google göremez
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/hesap', '/giris/tamam'] }],
    sitemap: `${siteOrigin()}/sitemap.xml`,
    host: siteOrigin()
  };
}
