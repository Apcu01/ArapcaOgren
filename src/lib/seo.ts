import type { Metadata } from 'next';
import { SITE_NAME } from './site';

/** Açıklamayı kısaltır (arama sonuçlarında ~160 karakter görünür): olabiliyorsa cümle sonunda, yoksa sözcük arasında keser */
const LOOSE = / (ve|ile|veya|ya da|ama|için|bir|de|da|gibi|kadar|olan)$/;
export function clip(s: string, max = 160) {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const end = Math.max(...['. ', '! ', '? '].map((x) => t.slice(0, max + 1).lastIndexOf(x)));
  if (end > max * 0.5) return t.slice(0, end + 1);
  const sp = cut.lastIndexOf(' ');
  let out = (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.\-]+$/, '');
  while (LOOSE.test(out)) out = out.replace(LOOSE, '').replace(/[\s,;:]+$/, '');
  return out + '…';
}

type PageMetaInput = {
  /** Sayfa başlığı; site adı şablonla eklenir */
  title: string;
  description: string;
  /** Sitedeki adres: canonical ve og:url */
  path: string;
  /** Paylaşım görseli (varsayılan: sitenin genel görseli) */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  /** Başlık şablonsuz kullanılsın (ana sayfa) */
  absolute?: boolean;
};

/**
 * Bir sayfanın arama ve paylaşım bilgileri tek yerden: başlık, açıklama, canonical, Open Graph ve X kartı.
 * Next.js alt sayfada openGraph ya da twitter verilince üst düzeninkini tümüyle değiştirdiği için hepsi birlikte üretilir.
 */
export function pageMeta({ title, description, path, image = '/og', imageAlt, type = 'website', absolute }: PageMetaInput): Metadata {
  const full = absolute ? title : `${title} | ${SITE_NAME}`;
  const desc = clip(description);
  return {
    title: absolute ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { type, locale: 'tr_TR', siteName: SITE_NAME, title: full, description: desc, url: path, images: [{ url: image, width: 1200, height: 630, alt: imageAlt || full }] },
    twitter: { card: 'summary_large_image', title: full, description: desc, images: [image] }
  };
}

/** Arama sonuçlarında çıkmaması gereken sayfalar (giriş, kişisel sayfalar) */
export const NOINDEX: Metadata['robots'] = { index: false, follow: true };

/** Sayfa yolu yapılandırılmış verisi (BreadcrumbList): arama sonucunda adres yerine "Site › Bölüm › Sayfa" görünür */
export function breadcrumbLd(base: string, items: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: base + path }))
  };
}

export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
