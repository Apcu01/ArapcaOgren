/* Sitenin bölümleri: üst menü, telefon menüsü ve alt bilgi aynı listeden beslenir; bir sayfanın adı her yerde aynıdır. */

export type NavLink = { href: string; label: string; desc: string; key?: 'mistakes' };
export type NavGroup = { id: 'learn' | 'words' | 'study'; title: string; links: NavLink[] };

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'learn', title: 'Dersler', links: [
      { href: '/', label: 'Tüm dersler', desc: 'Seviyelere göre konu anlatımı ve etkinlikler' },
      { href: '/seviye-testi', label: 'Seviye testi', desc: 'Nereden başlayacağını 5 dakikada bul' },
      { href: '/alfabe', label: 'Alfabe', desc: 'Harfler, harekeler ve okuma' },
      { href: '/okuma', label: 'Okuma metinleri', desc: 'Kelimesine dokunarak okunan kısa metinler' },
      { href: '/kisa-sureler', label: 'Kısa sureler', desc: 'Kelime kelime anlam ve okunuş' },
      { href: '/alfabe#benzer-sesler', label: 'Benzer sesler', desc: 'Karışan sesleri dinleyerek ayırt et' },
      { href: '/alfabe#rakamlar', label: 'Rakamlar ve sayılar', desc: 'Arapça rakamları oku, sayıları dinle' },
      { href: '/alfabe/klavye', label: 'Arapça klavye', desc: 'Arapça yazmayı öğren, hızını ölç' },
      { href: '/rehber', label: 'Rehber', desc: 'Nereden başlanır, ne kadar sürer: yazılar' }
    ]
  },
  {
    id: 'words', title: 'Kelimeler', links: [
      { href: '/sozluk', label: 'Sözlük', desc: 'Derslerdeki bütün kelimeler, sesli' },
      { href: '/kelime-bul', label: 'Kelime bul', desc: 'Bilmediğin kelimenin anlamı ve kökü' },
      { href: '/kelime', label: 'Tüm kelimeler', desc: 'Kelime sayfalarının listesi' },
      { href: '/arapca-yazilisi', label: 'Arapça yazılışı', desc: 'Kelimeler ve isimler Arapça nasıl yazılır' },
      { href: '/fiil-cekimi', label: 'Fiil çekimi', desc: 'Mazi, muzari ve emir çekim tabloları' },
      { href: '/zit-es-anlamlilar', label: 'Zıt ve eş anlamlılar', desc: 'Kelimeleri çiftlerle öğren' },
      { href: '/turkcedeki-arapca', label: 'Türkçedeki Arapça', desc: 'Zaten bildiğin Arapça kelimeler' }
    ]
  },
  {
    id: 'study', title: 'Çalış', links: [
      { href: '/hazir-listeler', label: 'Hazır listeler', desc: 'Konulara göre hazır kelime listeleri' },
      { href: '/calisma-kagidi', label: 'Çalışma kâğıdı', desc: 'Yazdırılabilir alıştırma ve harf föyü' },
      { href: '/listelerim', label: 'Listelerim', desc: 'Kendi kelime listelerin' },
      { href: '/yazma', label: 'Yazı atölyesi', desc: 'Konu seç, yaz; yazım hatalarını bul' },
      { href: '/hatalarim', label: 'Hatalarım', desc: 'Yanlış yaptığın soruları tekrar çöz', key: 'mistakes' },
      { href: '/canli', label: 'Canlı yarışma', desc: 'Sınıfınla ya da arkadaşlarınla yarış' },
      { href: '/lig', label: 'Haftalık lig', desc: 'Çalıştıkça puan topla' },
      { href: '/siniflar', label: 'Sınıflar', desc: 'Öğretmen ve öğrenciler için sınıf sayfası' },
      { href: '/ogretmenler', label: 'Öğretmenler için', desc: 'Ünite kâğıtları, canlı yarışma, ödev' }
    ]
  }
];

/** Menüde ayrı duran tek bağlantı */
export const NAV_PROGRESS: NavLink = { href: '/ilerleme', label: 'İlerlemem', desc: 'Bitirdiğin dersler ve etkinlikler' };

/** Alt bilgide gruplara ek olarak gösterilen site bağlantıları */
export const NAV_SITE: NavLink[] = [
  NAV_PROGRESS,
  { href: '/yenilikler', label: 'Yenilikler', desc: '' },
  { href: '/hakkinda', label: 'Hakkında', desc: '' },
  { href: '/hesap', label: 'Hesabım', desc: '' }
];

const matches = (path: string, href: string) =>
  href === '/' ? path === '/' || path.startsWith('/konu') : path === href || path.startsWith(href + '/');

/** Açık sayfanın bağlantısı: en uzun eşleşen (ör. /alfabe/klavye için Arapça klavye, Alfabe değil) */
export function activeHref(path: string) {
  const all = [...NAV_GROUPS.flatMap((g) => g.links), ...NAV_SITE];
  let best = '';
  for (const l of all) if (matches(path, l.href) && l.href.length > best.length) best = l.href;
  return best;
}

export function activeGroup(path: string) {
  const h = activeHref(path);
  return NAV_GROUPS.find((g) => g.links.some((l) => l.href === h))?.id ?? (h === NAV_PROGRESS.href ? 'progress' : '');
}
