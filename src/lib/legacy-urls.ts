/* Alan adının önceki sitesinin (2010-2019, o da bir Arapça öğrenme sitesiydi) adresleri.
   Internet Archive'da 779 eski adres var: kökte .html ders yazıları ("arapca-dersi-9-ism-i-fail-...html"),
   /etiket, /kategori, /videolar, /dersler bölümleri. Bunlara hâlâ dış bağlantılar ve ziyaretler geliyor.
   Konusu tutan adres güncel sayfaya kalıcı olarak (301) yönlenir. Tutmayan 410 "kaldırıldı" döner: ilgisiz adreslerin hepsini ana sayfaya
   yollamak, süresi dolmuş alan adını bağlantıları için almış siteye benziyordu ve Google bunu zaten yönlendirme saymıyor.
   /arabic/* (eski forum) ve yıl adresleri proxy.ts'te. */

// Sıra önemli: ilk eşleşen kazanır (ör. "harf-i cer" alfabeden önce, "mechul" maziden önce)
const RULES: [RegExp, string][] = [
  [/ism-?i-?(fail|meful)|ismi-?fail/, '/konu/ism-i-fail'],
  [/mechul|meçhul/, '/konu/mechul'],
  [/muzari|muzâri/, '/konu/muzari-cekimi'],
  [/mezid/, '/konu/mezid-1'],
  [/mucerred|mücerred/, '/konu/fiiller'],
  [/mazi|mâzi/, '/konu/mazi-cekimi'],
  [/emr-?i|nehy|emir/, '/konu/emir'],
  [/mecrur|harf-?i-?cer|harfi-?cer|harfcer/, '/konu/harfcer'],
  [/istisna|illa-ile/, '/konu/istisna'],
  [/kane(nin)?-|kane$/, '/konu/kane'],
  [/inne(nin)?-|inne$/, '/konu/inne'],
  [/munada|nida/, '/konu/nida'],
  [/irab/, '/konu/irab'],
  [/mevsul/, '/konu/ism-i-mevsul'],
  [/masdar/, '/konu/masdar'],
  [/sart-|şart/, '/konu/sart'],
  [/mufret|musenna|cem-?i|cogul|çoğul/, '/konu/cogullar'],
  [/iyelik|tamlama/, '/konu/iyelik'],
  [/zamir/, '/rehber/arapca-zamirler'],
  [/isim-cumlesi/, '/rehber/arapca-isim-cumlesi'],
  [/sayi|sayı|rakam/, '/rehber/arapca-sayilar'],
  [/hareke/, '/rehber/harekeler'],
  [/alfabe|harfler|huruf/, '/alfabe'],
  [/selam/, '/rehber/arapca-selamlasma'],
  [/renk/, '/rehber/arapca-renkler'],
  [/aile/, '/rehber/arapca-aile'],
  [/gunler|günler|aylar/, '/rehber/arapca-gunler-aylar'],
  [/saat/, '/rehber/arapca-saat'],
  [/hikaye|hikâye|atasoz|atasöz|diyalog|tercume|tercüme|metin/, '/okuma'],
  [/kelime/, '/kelime']
];

/** Eski sitenin bölümleri: altındaki her adres yönlenir */
export const LEGACY_SECTIONS = ['etiket', 'kategori', 'videolar', 'dersler', 'dokumanlar', 'resimler', 'sayfalar', 'kolay-arapca', 'pratik-arapca-2', 'component'];

/** Eski adres mi: öyleyse yönleneceği güncel sayfa ya da karşılığı yoksa GONE; değilse null */
export const GONE = 'gone';
export function legacyTarget(pathname: string): string | null {
  let path = pathname;
  try { path = decodeURIComponent(pathname); } catch { /* bozuk kodlama: olduğu gibi kullan */ }
  path = path.toLocaleLowerCase('tr');
  const first = path.split('/')[1] || '';
  // Arama motorlarının site doğrulama dosyaları (public/yandex_*.html, google*.html) yönlenmez
  if (/^\/(yandex_|google)[\w-]*\.html$/.test(path)) return null;
  const rootHtml = /^\/[^/]+\.html$/.test(path);
  if (!rootHtml && !LEGACY_SECTIONS.includes(first)) return null;
  for (const [re, to] of RULES) if (re.test(path)) return to;
  return GONE;
}
