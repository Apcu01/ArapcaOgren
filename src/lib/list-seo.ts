/* Hazır listelerin arama başlığı ve sayfa başlığı. Kısa adı ("Hayvanlar") menüde ve kartlarda kalır; aramada "arapça hayvanlar" yazıldığı
   için başlıkta "Arapça" önde durur. Aynı konunun dersi varsa (meslekler, giyim) konu aramasını ders karşılar, liste ise kelime listesi ve
   kart arayanı: iki sayfa aynı aramada birbiriyle yarışmasın. */
import type { ReadyList } from './ready-lists';

type Seo = { title: string; h1: string };
const L: Record<string, Seo> = {
  selamlasma: { h1: 'Arapça selamlaşma ve nezaket kelimeleri', title: 'Arapça selamlaşma kelimeleri: merhaba, teşekkür, veda' },
  'dini-ifadeler': { h1: 'Arapça günlük dinî ifadeler', title: 'Günlük dinî ifadeler listesi: Arapça kartlar ve test' },
  ramazan: { h1: 'Arapça Ramazan kelimeleri', title: 'Arapça Ramazan kelimeleri: oruç, iftar, sahur, bayram' },
  'gunluk-kaliplar': { h1: 'Arapça günlük konuşma kalıpları', title: 'Arapça günlük konuşma kalıpları: 26 hazır cümle, sesli' },
  'sinif-emirleri': { h1: 'Arapça sınıf emirleri', title: 'Arapça sınıf emirleri: oku, yaz, dinle, tekrar et' },
  'okul-ve-sinif': { h1: 'Arapça okul ve sınıf kelimeleri', title: 'Okul ve sınıf eşyaları: Arapça kelime listesi ve kartlar' },
  'sik-fiiller': { h1: 'En sık kullanılan 40 Arapça fiil', title: 'En sık kullanılan 40 Arapça fiil: anlamı ve okunuşu' },
  'gunluk-isler': { h1: 'Arapça günlük işler', title: 'Arapça günlük işler: gün boyu kullanılan 20 fiil' },
  'zit-sifatlar': { h1: 'Arapça zıt anlamlı sıfatlar', title: 'Arapça zıt sıfatlar: büyük küçük, uzun kısa, 36 kelime' },
  duygular: { h1: 'Arapça duygular', title: 'Arapça duygular: mutlu, üzgün, yorgun ve 17 kelime daha' },
  meslekler: { h1: 'Arapça meslek kelimeleri', title: 'Meslekler: Arapça kelime listesi, kartlar ve test' },
  insanlar: { h1: 'Arapça insanlar ve çevremiz', title: 'Arapça insan kelimeleri: çocuk, komşu, arkadaş, misafir' },
  'ev-esyalari': { h1: 'Arapça ev eşyaları', title: 'Ev eşyaları: Arapça kelime listesi, kartlar ve test' },
  mutfak: { h1: 'Arapça mutfak ve sofra kelimeleri', title: 'Arapça mutfak eşyaları ve öğünler: tabak, kaşık, bıçak' },
  'yiyecek-icecek': { h1: 'Arapça yiyecek ve içecekler', title: 'Yiyecek ve içecekler: Arapça kelime listesi ve kartlar' },
  giyim: { h1: 'Arapça giysi kelimeleri', title: 'Giysiler ve aksesuarlar: Arapça kelime listesi, kartlar' },
  alisveris: { h1: 'Arapça alışveriş ve para kelimeleri', title: 'Arapça alışveriş kelimeleri: fiyat, ucuz, pahalı, indirim' },
  'sehir-ve-ulasim': { h1: 'Arapça şehir ve ulaşım kelimeleri', title: 'Arapça ulaşım araçları ve şehirdeki yerler: 29 kelime' },
  'hava-ve-doga': { h1: 'Arapça hava, mevsim ve doğa kelimeleri', title: 'Arapça doğa kelimeleri ve mevsimler: güneş, yağmur, deniz' },
  hayvanlar: { h1: 'Arapça hayvanlar', title: 'Arapça hayvanlar: 30 hayvan adı, okunuşu ve sesi' },
  'vucut-ve-saglik': { h1: 'Arapça vücut ve sağlık kelimeleri', title: 'Vücudun bölümleri: Arapça kelime listesi ve kartlar' },
  'zaman-ifadeleri': { h1: 'Arapça zaman ifadeleri', title: 'Arapça zaman ifadeleri: bugün, dün, yarın, sabah, akşam' },
  baglaclar: { h1: 'Arapça bağlaçlar', title: 'Arapça bağlaçlar: ve, ama, çünkü, veya, okunuşlarıyla' },
  'yer-bildiren': { h1: 'Arapça yer bildiren kelimeler', title: 'Arapça yer zarfları: üstünde, altında, yanında, önünde' },
  'soru-kelimeleri': { h1: 'Arapça zamir ve soru kelimeleri', title: 'Zamirler ve soru kelimeleri: Arapça liste, kartlar ve test' },
  teknoloji: { h1: 'Arapça teknoloji ve iletişim kelimeleri', title: 'Arapça teknoloji kelimeleri: telefon, bilgisayar, internet' },
  'spor-ve-bos-zaman': { h1: 'Arapça spor ve boş zaman kelimeleri', title: 'Arapça spor ve hobi kelimeleri: futbol, yüzme, müzik' }
};

/** Dil kursu kitabının ünite listeleri ("Seviye 1, 3. ünite"): kimse bu adla aramaz, kelimeleri konu listelerinde de var; aramaya kapalı */
export const unitList = (l: Pick<ReadyList, 'slug'>) => /^seviye-\d-unite-/.test(l.slug);
export const listSeo = (l: ReadyList): Seo => L[l.slug] ?? { h1: l.title, title: `${l.title}: Arapça kelime listesi` };
export const LIST_SEO_SLUGS = Object.keys(L);
