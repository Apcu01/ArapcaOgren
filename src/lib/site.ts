export const SITE_NAME = 'ArapcaOgren';
export const SITE_DESC = 'Arapçayı Türkçe anlatımla ücretsiz öğren: alfabeden metin okumaya dört seviyede sesli dersler, alıştırmalar, seviye testi ve Arapça-Türkçe sözlük.';

/** Gizlilik ve kullanım koşulları sayfalarındaki iletişim adresi (KVKK başvuruları buraya yapılır) */
export const CONTACT_EMAIL = 'iletisim@arapcaogren.com';
/** Gizlilik ve kullanım koşulları metinlerinin son güncellenme tarihi */
export const LEGAL_UPDATED = '17 Aralık 2026';

/** Sitenin yayındaki kök adresi (SITE_URL), yoksa yerel adres */
export const siteOrigin = () => (process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

/**
 * Girişten sonra dönülecek adres: yalnızca sitenin kendi sayfaları (tarayıcıda ve sunucuda ortak).
 * Adres tarayıcının okuyacağı gibi çözülür: "//site", "/\site" ya da araya sekme konmuş yazımlar başka siteye gittiği için reddedilir.
 * Çözülen yol da denetlenir: "/.//site" çözülünce "//site" olur ve tarayıcı bunu başka bir site sayar.
 */
export function safeNext(n: string | null | undefined) {
  if (!n || !n.startsWith('/')) return '/';
  try {
    const base = 'https://site.invalid';
    const u = new URL(n, base);
    return u.origin === base && !u.pathname.startsWith('//') ? u.pathname + u.search + u.hash : '/';
  } catch {
    return '/';
  }
}
