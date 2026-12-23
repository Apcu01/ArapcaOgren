/* Sitenin bölümleri: üst menü, telefondaki alt sekmeler ve alt bilgi aynı listeden beslenir; bir sayfanın adı her yerde aynıdır.
   Telefonda her sekme bir sayfadır ve bölümün öbür sayfalarına oradan gidilir: Dersler ana sayfa, Ara kelime arama, Alıştır /alistir, Ben /ilerleme. */

export type NavLink = { href: string; label: string; desc: string; key?: 'mistakes' };
export type GroupId = 'learn' | 'words' | 'practice' | 'teach' | 'me';
export type NavGroup = { id: GroupId; title: string; links: NavLink[] };

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'learn', title: 'Dersler', links: [
      { href: '/', label: 'Tüm dersler', desc: 'Seviyelere göre konu anlatımı ve etkinlikler' },
      { href: '/seviye-testi', label: 'Seviye testi', desc: 'Nereden başlayacağını 5 dakikada bul' },
      { href: '/alfabe', label: 'Alfabe', desc: 'Harfler, harekeler ve okuma' },
      { href: '/okuma', label: 'Okuma metinleri', desc: 'Kelimesine dokunarak okunan kısa metinler' },
      { href: '/kisa-sureler', label: 'Kısa sureler', desc: 'Kelime kelime anlam ve okunuş' },
      { href: '/rehber', label: 'Rehber', desc: 'Nereden başlanır, ne kadar sürer: yazılar' }
    ]
  },
  {
    id: 'words', title: 'Kelimeler', links: [
      { href: '/sozluk', label: 'Sözlük', desc: 'Derslerdeki bütün kelimeler, sesli' },
      { href: '/kelime-bul', label: 'Kelime bul', desc: 'Bilmediğin kelimenin anlamı ve kökü' },
      { href: '/kelime', label: 'Tüm kelimeler', desc: 'Kelime sayfalarının listesi' },
      { href: '/arapca-yazilisi', label: 'Arapça yazılışı', desc: 'Kelimeler ve isimler Arapça nasıl yazılır' },
      { href: '/arapca-yazilisi/dini-ifadeler', label: 'Dinî ifadeler', desc: 'Maşallah, hayırlı cumalar: yazılışı ve cevabı' },
      { href: '/fiil-cekimi', label: 'Fiil çekimi', desc: 'Mazi, muzari ve emir çekim tabloları' },
      { href: '/fiil-cekimi/emsile', label: 'Emsile', desc: '24 siga tablosu, istediğin fiille' }
    ]
  },
  {
    id: 'practice', title: 'Alıştır', links: [
      { href: '/alistir', label: 'Tüm alıştırmalar', desc: 'Kartlar, oyunlar, dinleme ve yazma' },
      { href: '/hazir-listeler', label: 'Hazır listeler', desc: 'Konulara göre kelimeler, kartlar ve testler' },
      { href: '/listelerim', label: 'Listelerim', desc: 'Kendi kelime listelerin' },
      { href: '/hatalarim', label: 'Hatalarım', desc: 'Yanlış yaptığın soruları tekrar çöz', key: 'mistakes' },
      { href: '/yazma', label: 'Yazı atölyesi', desc: 'Konu seç, yaz; yazım hatalarını bul' },
      { href: '/zit-es-anlamlilar', label: 'Zıt ve eş anlamlılar', desc: 'Kelimeleri çiftlerle öğren' },
      { href: '/turkcedeki-arapca', label: 'Türkçedeki Arapça', desc: 'Zaten bildiğin Arapça kelimeler' },
      { href: '/alfabe/klavye', label: 'Arapça klavye', desc: 'Arapça yazmayı öğren, hızını ölç' }
    ]
  },
  {
    id: 'teach', title: 'Öğretmenler', links: [
      { href: '/ogretmenler', label: 'Öğretmenler için', desc: 'Ünite kâğıtları, canlı yarışma, ödev' },
      { href: '/siniflar', label: 'Sınıflar', desc: 'Öğretmen ve öğrenciler için sınıf sayfası' },
      { href: '/canli', label: 'Canlı yarışma', desc: 'Sınıfınla ya da arkadaşlarınla yarış' },
      { href: '/calisma-kagidi', label: 'Çalışma kâğıdı', desc: 'Yazdırılabilir alıştırma ve harf föyü' }
    ]
  }
];

/** Kişisel sayfalar: bilgisayarda hesap menüsünde, telefonda "Ben" sekmesinin sayfasında */
export const NAV_PROGRESS: NavLink = { href: '/ilerleme', label: 'İlerlemem', desc: 'Bitirdiğin dersler ve etkinlikler' };
export const NAV_LEAGUE: NavLink = { href: '/lig', label: 'Haftalık lig', desc: 'Çalıştıkça puan topla' };

/** Alt bilgide gruplara ek olarak gösterilen site bağlantıları */
export const NAV_SITE: NavLink[] = [
  NAV_PROGRESS,
  NAV_LEAGUE,
  { href: '/hesap', label: 'Hesabım', desc: '' },
  { href: '/yenilikler', label: 'Yenilikler', desc: '' },
  { href: '/hakkinda', label: 'Hakkında', desc: '' }
];

/** Telefondaki alt sekmeler */
export const TABS: { id: GroupId; href: string; label: string; icon: 'book' | 'search' | 'cards' | 'user' }[] = [
  { id: 'learn', href: '/', label: 'Dersler', icon: 'book' },
  { id: 'words', href: '/kelime-bul', label: 'Ara', icon: 'search' },
  { id: 'practice', href: '/alistir', label: 'Alıştır', icon: 'cards' },
  { id: 'me', href: '/ilerleme', label: 'Ben', icon: 'user' }
];

/** Kendi arama kutusu olan sayfalar: üstteki kutu orada gizlenir, sayfada tek arama kalır */
export const OWN_SEARCH = ['/kelime-bul', '/sozluk', '/arapca-yazilisi', '/fiil-cekimi'];

const matches = (path: string, href: string) =>
  href === '/' ? path === '/' || path.startsWith('/konu') : path === href || path.startsWith(href + '/');

/** Açık sayfanın bağlantısı: en uzun eşleşen (ör. /alfabe/klavye için Arapça klavye, Alfabe değil) */
export function activeHref(path: string) {
  const all = [...NAV_GROUPS.flatMap((g) => g.links), ...NAV_SITE];
  let best = '';
  for (const l of all) if (matches(path, l.href) && l.href.length > best.length) best = l.href;
  return best;
}

export function activeGroup(path: string): GroupId | '' {
  const h = activeHref(path);
  return NAV_GROUPS.find((g) => g.links.some((l) => l.href === h))?.id ?? (['/ilerleme', '/lig', '/hesap', '/yenilikler'].includes(h) ? 'me' : '');
}
