/* Rehber yazıları (/rehber): Arapça öğrenmeye dair, aramada sık sorulan konular. İçerik kodda durur; yazı eklemek ya da
   değiştirmek için bu dosya düzenlenir. Metindeki biçimler:
     [yazı](/adres)  bağlantı      **yazı**  kalın      {{عَرَبِيّ}}  Arapça (ayarlara göre harekeli/harekesiz)
   Tablo sütunları: 'ar' Arapça ve dinleme düğmesi, 'glyph' yalnızca Arapça yazı (harf parçaları gibi), 'tl' okunuş, 't' düz yazı. */
import { HARAKAT, LETTERS } from './alphabet';
import type { Faq } from './faq';
import { LEVELS, LEVEL_INFO } from './levels';
import { MORE_GUIDES } from './guides-more';

export type Col = 'ar' | 'glyph' | 'tl' | 't';
export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; cols: Col[]; rows: string[][] } }
  | { note: string };
export type GuideSection = { id: string; h: string; blocks: Block[] };
export type Guide = {
  slug: string;
  /** Sayfa başlığı (h1 ve arama sonucu) */
  title: string;
  /** Kartlarda ve menülerde kısa ad */
  short: string;
  /** Arama sonucundaki açıklama */
  desc: string;
  intro: string;
  published: string;
  updated: string;
  sections: GuideSection[];
  faq: Faq[];
  /** Yazının sonunda "Bu konuyu çalış" bağlantıları */
  study: { href: string; label: string; desc: string }[];
};

const D = '2026-12-17';

const BASE_GUIDES: Guide[] = [
  {
    slug: 'arapca-nasil-ogrenilir',
    title: 'Arapça nasıl öğrenilir? Sıfırdan adım adım yol haritası',
    short: 'Arapça nasıl öğrenilir?',
    desc: `Arapçaya sıfırdan başlayanlar için adım adım yol haritası: alfabe, harekeler, ilk kelimeler, isim cümlesi, fiiller, kökler ve okuma. Her adıma ne kadar zaman ayrılacağı ve Türkçe konuşanlara özel ipuçları.`,
    intro: `Arapça ilk bakışta zor görünür: sağdan sola yazılır, Türkçede olmayan sesleri vardır ve harfler kelimenin içinde biçim değiştirir. Ama Türkçe konuşanların büyük bir avantajı var: binlerce Arapça kelimeyi zaten biliyorlar. Bu yazıda sıfırdan başlayan biri için doğru sırayı, her adımda nelere dikkat edileceğini ve günlük çalışma düzenini anlatıyoruz.`,
    published: D, updated: D,
    sections: [
      { id: 'hangi-arapca', h: 'Önce karar ver: hangi Arapça?', blocks: [
        { p: `Arapçanın bir yazı dili, bir de ülkeden ülkeye değişen konuşma lehçeleri vardır. Kitap, gazete, haber ve resmî yazışmalarda kullanılan yazı diline **Fusha** (Modern Standart Arapça) denir; Kur'an'ın dili de Fusha'nın klasik biçimidir.` },
        { p: `Başlangıç için Fusha önerilir: bütün Arap dünyasında anlaşılır ve lehçelere sonradan geçmek kolaydır. Farkları [Fusha, Kur'an Arapçası ve lehçeler](/rehber/fusha-kuran-arapcasi-lehceler) yazısında bulabilirsin.` }
      ] },
      { id: 'alfabe', h: '1. adım: Alfabe ve harekeler (2-4 hafta)', blocks: [
        { p: `Arap alfabesinde 28 harf var. Harflerin çoğu kelimenin başında, ortasında ve sonunda biraz farklı yazılır ama temel biçimi aynı kalır. Kısa ünlüler harf olarak yazılmaz; harflerin üstüne ve altına konan **harekelerle** gösterilir.` },
        { ul: [
          `Harfleri sesleriyle birlikte tanı. [Arap alfabesi](/rehber/arap-alfabesi) yazısında 28 harfin hepsi okunuşlarıyla var.`,
          `Harekeleri öğren: üstün, esre, ötre, cezm, şedde ve tenvin. Ayrıntısı [harekeler rehberinde](/rehber/harekeler).`,
          `Türkçede olmayan sesleri dinleyerek ayırt etmeye çalış. [Alfabe sayfasındaki](/alfabe#benzer-sesler) benzer sesler alıştırması bunun için.`,
          `Kısa, harekeli kelimeleri hecele: {{بَاب}} bâb "kapı", {{قَلَم}} kalem "kalem", {{كِتَاب}} kitâb "kitap".`
        ] },
        { p: `Bu aşamanın hedefi akıcı okumak değil, harekeli bir kelimeyi harf harf doğru seslendirebilmek.` }
      ] },
      { id: 'kelimeler', h: '2. adım: İlk 300 kelime ve kalıplar (1-2 ay)', blocks: [
        { p: `Selamlaşma, zamirler, soru kelimeleri, sayılar, aile, ev, okul ve yemek gibi günlük konularla başla. Bu konulardaki birkaç yüz kelime, basit cümleler kurmaya yeter.` },
        { ul: [
          `Kelimeyi tek başına değil, kısa bir cümle içinde öğren: {{هٰذَا كِتَابٌ}} hâzâ kitâbun "Bu bir kitap."`,
          `Her kelimeyi sesiyle birlikte çalış. Okunuşu Latin harfleriyle ezberlemek yerine sesi kulağına yerleştir.`,
          `Türkçede zaten bildiğin kelimelerden yararlan: kitap, ders, sabah, akşam, hayat, dünya... Ama bazılarının anlamı değişmiştir; örnekler [Türkçedeki Arapça](/turkcedeki-arapca) sayfasında.`,
          `Kısa ve sık tekrar et: günde 10-15 yeni kelime ve önceki günlerin tekrarı yeter.`
        ] },
        { p: `Günlük kalıplar için [Arapça selamlaşma](/rehber/arapca-selamlasma) yazısı iyi bir başlangıç.` }
      ] },
      { id: 'isim-cumlesi', h: '3. adım: İsim cümlesi ve temel dil bilgisi (1-2 ay)', blocks: [
        { p: `Arapçada "olmak" fiili şimdiki zamanda kullanılmaz: {{الْبَيْتُ كَبِيرٌ}} el-beytu kebîrun "Ev büyük." Bu tür cümlelere isim cümlesi denir ve kurabileceğin ilk cümleler bunlardır. Sonra şu konular gelir:` },
        { ul: [
          `Belirlilik takısı {{ال}} (el-) ve isim tamlamaları: [Belirlilik ve Tamlama](/konu/belirlilik)`,
          `Şahıs ve işaret zamirleri: [Zamirler](/konu/zamirler)`,
          `İyelik ekleri, örneğin {{كِتَابِي}} kitâbî "kitabım": [İyelik Ekleri](/konu/iyelik)`,
          `Eril ve dişil ayrımı: Türkçede olmayan bu ayrım isimden sıfata, fiile kadar her yere yansır.`
        ] }
      ] },
      { id: 'fiiller', h: '4. adım: Fiiller, geçmiş ve şimdiki zaman (2-3 ay)', blocks: [
        { p: `Arapça fiiller kişiye göre çekimlenir. Geçmiş zamanda ekler sona, şimdiki zamanda hem başa hem sona gelir: {{كَتَبْتُ}} ketebtu "yazdım", {{أَكْتُبُ}} ektubu "yazıyorum". Sırasıyla:` },
        { ul: [
          `[Fiiller](/konu/fiiller): fiil cümlesinin yapısı`,
          `[Geçmiş Zaman Çekimi](/konu/mazi-cekimi) ve [Şimdiki Zaman Çekimi](/konu/muzari-cekimi)`,
          `[Olumsuz Cümle](/konu/olumsuzluk) ve [Emir ve Yasaklama](/konu/emir)`
        ] }
      ] },
      { id: 'kokler', h: '5. adım: Kökleri ve kalıpları tanı', blocks: [
        { p: `Arapça kelimelerin çoğu üç harfli bir kökten türer. {{ك ت ب}} kökünden {{كَتَبَ}} "yazdı", {{كِتَاب}} "kitap", {{كَاتِب}} "yazar", {{مَكْتَب}} "büro" ve {{مَكْتُوب}} "yazılmış, mektup" gibi kelimeler çıkar. Kökü ve kalıbı tanıyan biri yeni bir kelimenin anlamını çoğu zaman tahmin edebilir. Ayrıntısı [Arapçada kök sistemi](/rehber/arapca-kok-sistemi) yazısında.` }
      ] },
      { id: 'okuma', h: '6. adım: Okuma ve dinleme', blocks: [
        { p: `Temel dil bilgisinden sonra en hızlı ilerleme okuma ve dinlemeyle olur. Seviyene uygun kısa metinlerle başla; bilmediğin her kelimeye takılmadan bütünü anlamaya çalış.` },
        { p: `[Okuma metinleri](/okuma) bunun için hazırlandı: kelimeye dokununca anlamı çıkar, cümleleri tek tek dinleyebilirsin. Sonraki adım harekeli çocuk kitapları, yavaş haber yayınları ve haber metinleridir.` }
      ] },
      { id: 'gunluk-duzen', h: 'Günlük çalışma düzeni', blocks: [
        { p: `Haftada bir gün üç saat çalışmak yerine her gün 20-30 dakika çalışmak çok daha verimlidir. Örnek bir günlük düzen:` },
        { ol: [
          `5 dakika: dünkü kelimeleri tekrar et.`,
          `10-15 dakika: yeni bir ders bölümü ya da kural.`,
          `5-10 dakika: alıştırma ya da kısa bir metni okuyup dinleme.`
        ] },
        { p: `Yanlış yaptığın soruları ayrıca tekrar etmek ilerlemeyi hızlandırır; sitede bunlar [Hatalarım](/hatalarim) sayfasında toplanır.` }
      ] },
      { id: 'ipuclari', h: 'Türkçe konuşanlara özel ipuçları', blocks: [
        { ul: [
          `Tanıdık kelimeler avantajdır ama okunuşları farklı olabilir: Türkçedeki "kitap" Arapçada {{كِتَاب}} kitâb, "saat" ise {{سَاعَة}} sâ‘a diye okunur.`,
          `Türkçede olmayan sesler anlam değiştirir: {{قَلْب}} kalb "kalp" ile {{كَلْب}} kelb "köpek" yalnızca bir harfle ayrılır.`,
          `Sıfat ismin arkasından gelir: {{بَيْتٌ كَبِيرٌ}} beytun kebîrun "büyük bir ev". Fiil cümlesi de çoğunlukla fiille başlar.`,
          `İkil (iki kişi ya da şey için ayrı biçim) ve eril-dişil ayrımı Türkçede yoktur. Bunlara erken alışmak sonradan çok işine yarar.`
        ] }
      ] }
    ],
    faq: [
      { q: 'Arapça kendi kendine öğrenilebilir mi?', a: 'Evet. Alfabe, temel dil bilgisi ve kelime için düzenli çalışma yeterlidir; sesli derslerle telaffuzunu da kendin geliştirebilirsin. Konuşma pratiği için zamanla bir öğretmen ya da konuşma arkadaşı bulmak işini kolaylaştırır.' },
      { q: 'Arapçaya nereden başlamalıyım?', a: 'Alfabe ve harekelerle. Harekeli bir kelimeyi doğru okuyabildiğinde selamlaşma, zamirler ve günlük kelimelerle devam et. Daha önce biraz çalıştıysan seviye testi nereden başlaman gerektiğini gösterir.', href: '/seviye-testi', link: 'Seviye testini çöz' },
      { q: 'Günde ne kadar çalışmalıyım?', a: 'Her gün 20-30 dakika, haftada bir yapılan uzun çalışmadan daha verimlidir. Önemli olan ara vermemek ve yeni kelimeleri birkaç gün arayla tekrar etmektir.' }
    ],
    study: [
      { href: '/alfabe', label: 'Arap alfabesi', desc: '28 harf, harekeler, dinleme ve çizerek yazma' },
      { href: '/seviye-testi', label: 'Seviye testi', desc: 'Nereden başlayacağını 5 dakikada bul' },
      { href: '/konu/zamirler', label: 'Zamirler', desc: 'Başlangıç seviyesinin ilk dil bilgisi dersi' },
      { href: '/okuma', label: 'Okuma metinleri', desc: 'Kelimesine dokunarak okunan kısa metinler' }
    ]
  },

  {
    slug: 'arap-alfabesi',
    title: 'Arap alfabesi: 28 harf, okunuşları ve yazılışları',
    short: 'Arap alfabesi',
    desc: `Arap alfabesinin 28 harfi Arapça adları, okunuşları ve Türkçede olmayan sesleriyle. Noktalarla ayrılan harfler, harflerin kelimede aldığı biçimler ve okumaya nasıl başlanacağı.`,
    intro: `Arap alfabesi 28 harften oluşur ve sağdan sola yazılır. Harflerin bir kısmı Türkçedeki seslerle birebir aynıdır, bir kısmı ise Türkçede hiç yoktur. Bu yazıda bütün harfleri okunuşlarıyla, birbirine benzeyen harfleri ve harflerin kelime içindeki biçimlerini bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'ozellikler', h: 'Arap alfabesinin temel özellikleri', blocks: [
        { ul: [
          `28 harf vardır. Hemze ({{ء}}) bazı kaynaklarda ayrı bir harf sayılır.`,
          `Sağdan sola yazılır ve okunur. Büyük ve küçük harf ayrımı yoktur.`,
          `Harflerin çoğu kendinden sonraki harfe bitişir. Altı harf ({{ا د ذ ر ز و}}) yalnızca kendinden önceki harfe bağlanır, sonrakine bağlanmaz.`,
          `Kısa ünlüler (a/e, i, u) yazılmaz; harekelerle gösterilir. Uzun ünlüler elif, vav ve ye harfleriyle yazılır: â, û, î.`
        ] }
      ] },
      { id: 'harfler', h: '28 harf ve okunuşları', blocks: [
        { p: `Tablodaki dinleme düğmesi harfin Arapça adını okur. Okunuş sütunundaki ‘ işareti, Türkçede olmayan ayn sesini gösterir.` },
        { table: { head: ['Harf', 'Adı', 'Arapça adı', 'Ses', 'Nasıl okunur'], cols: ['glyph', 't', 'ar', 't', 't'], rows: LETTERS.map((l) => [l[0], l[1], l[2], l[3], l[4]]) } }
      ] },
      { id: 'noktalar', h: 'Noktalarla ayrılan harfler', blocks: [
        { p: `Birçok harf aynı gövdeyi paylaşır; onları birbirinden ayıran yalnızca noktalardır. Harfleri öğrenirken bu grupları birlikte çalışmak işini kolaylaştırır:` },
        { ul: [
          `Kelimenin başında ve ortasında {{ب ت ث ن ي}} aynı gövdeyle yazılır: be altta bir, te üstte iki, se üstte üç, nun üstte bir, ye altta iki nokta.`,
          `{{ج ح خ}}: cimin altında, hının üstünde bir nokta vardır; ha noktasızdır.`,
          `{{د ذ}}, {{ر ز}}, {{س ش}}, {{ص ض}}, {{ط ظ}} ve {{ع غ}}: her çiftte ikinci harf noktalıdır.`,
          `{{ف ق}}: fenin üstünde bir, kafın üstünde iki nokta vardır.`
        ] }
      ] },
      { id: 'bicimler', h: 'Harfler kelimede nasıl biçim değiştirir?', blocks: [
        { p: `Bitişen harflerin kelimenin başında, ortasında ve sonunda biraz farklı biçimleri vardır. Gövde aynı kalır; değişen, harfin sağına ve soluna eklenen bağlantılardır.` },
        { table: { head: ['Harf', 'Tek başına', 'Başta', 'Ortada', 'Sonda'], cols: ['t', 'glyph', 'glyph', 'glyph', 'glyph'], rows: [
          ['Be', 'ب', 'بـ', 'ـبـ', 'ـب'],
          ['Cim', 'ج', 'جـ', 'ـجـ', 'ـج'],
          ['Ayn', 'ع', 'عـ', 'ـعـ', 'ـع'],
          ['Kef', 'ك', 'كـ', 'ـكـ', 'ـك'],
          ['He', 'ه', 'هـ', 'ـهـ', 'ـه']
        ] } },
        { p: `Örneğin {{كَتَبَ}} ketebe "yazdı" kelimesinde {{ك}} baştaki, {{ت}} ortadaki, {{ب}} sondaki biçimiyle yazılmıştır.` }
      ] },
      { id: 'yeni-sesler', h: 'Türkçede olmayan sesler', blocks: [
        { p: `Türkçe konuşanları en çok zorlayan harfler şunlardır. Bu seslerin her biri anlamı değiştirir, bu yüzden dinleyerek çalışmak gerekir:` },
        { ul: [
          `**Peltek sesler** {{ث ذ ظ}}: dil ucu üst dişlerin arasına değer, İngilizcedeki "th" gibi.`,
          `**Boğaz sesleri** {{ح ع}}: ha boğazın ortasından nefesli bir h, ayn gırtlağı sıkarak çıkan bir sestir.`,
          `**Hırıltılı sesler** {{خ غ}}: hı Almanca "Bach" kelimesindeki ch, gayn gargara yapar gibi çıkan bir ğ'dir.`,
          `**Kalın harfler** {{ص ض ط ظ ق}}: ağzı doldurarak, dilin arkasını kaldırarak söylenir ve yanlarındaki ünlüyü de kalınlaştırır.`
        ] },
        { p: `Sitenin [alfabe sayfasında](/alfabe#benzer-sesler) karışan sesleri dinleyerek ayırt etme alıştırması var.` }
      ] },
      { id: 'okumaya-baslamak', h: 'Okumaya nasıl başlanır?', blocks: [
        { p: `Harfleri tanıdıktan sonra harekeleri öğren: hangi harfin "a", "i" ya da "u" ile okunacağını onlar gösterir. [Harekeler rehberi](/rehber/harekeler) bütün işaretleri örnekleriyle anlatır. Ardından kısa, harekeli kelimeleri heceleyerek oku ve sesini dinle.` },
        { p: `[Alfabe dersinde](/alfabe) her harfi dinleyebilir, çizerek yazabilir ve harf alıştırmaları yapabilirsin. Klavyede Arapça yazmayı öğrenmek için [Arapça klavye](/alfabe/klavye) alıştırması var.` }
      ] }
    ],
    faq: [
      { q: 'Arap alfabesinde kaç harf var?', a: '28 harf vardır. Hemze (ء) bazı kaynaklarda ayrı bir harf sayılır; bu yüzden 29 dendiği de olur.' },
      { q: 'Arapçada sesli harf var mı?', a: 'Uzun ünlüler elif, vav ve ye harfleriyle yazılır (â, û, î). Kısa ünlüler harf olarak yazılmaz; harflerin üstüne ve altına konan harekelerle gösterilir. Gazete ve kitaplarda harekeler çoğunlukla yazılmaz.' },
      { q: 'Arap alfabesi ne kadar sürede öğrenilir?', a: 'Her gün yarım saat çalışan biri harfleri ve harekeleri 2-4 haftada öğrenip harekeli kelimeleri hecelemeye başlayabilir. Akıcı okuma kelime bilgisi arttıkça gelir.' }
    ],
    study: [
      { href: '/alfabe', label: 'Alfabe dersi', desc: 'Harfleri dinle, çizerek yaz, alıştırma yap' },
      { href: '/rehber/harekeler', label: 'Harekeler', desc: 'Üstün, esre, ötre, cezm, şedde ve tenvin' },
      { href: '/alfabe/klavye', label: 'Arapça klavye', desc: 'Arapça yazmayı öğren' },
      { href: '/konu/kelime', label: 'Kelime ve Cümle Türleri', desc: 'Harflerden sonraki ilk ders' }
    ]
  },

  {
    slug: 'harekeler',
    title: 'Arapça harekeler: Üstün, esre, ötre, cezm, şedde ve tenvin',
    short: 'Harekeler',
    desc: `Arapça harekeler örnekleriyle: üstün, esre, ötre, cezm (sükûn), şedde, tenvin ve uzatma harfleri. Üstünün ne zaman "a", ne zaman "e" okunduğu, güneş ve ay harfleri, hemze ve harekesiz metin okuma.`,
    intro: `Arapçada kısa ünlüler harf olarak yazılmaz; harflerin üstüne ve altına konan küçük işaretlerle gösterilir. Bu işaretlere hareke denir. Harekeleri bilen biri, anlamını bilmediği harekeli bir kelimeyi bile doğru okuyabilir.`,
    published: D, updated: D,
    sections: [
      { id: 'nedir', h: 'Hareke nedir?', blocks: [
        { p: `Hareke, bir harfin hangi kısa ünlüyle okunacağını ya da hiç ünlü almayacağını gösteren işarettir. Üç temel hareke vardır: üstün (a/e), esre (i) ve ötre (u). Bunlara ünlüsüzlüğü gösteren cezm, harfi ikiletme işareti şedde ve kelime sonundaki tenvin eklenir.` }
      ] },
      { id: 'tablo', h: 'Harekeler tablosu', blocks: [
        { table: { head: ['Örnek', 'Adı', 'Okunuş', 'Açıklama'], cols: ['glyph', 't', 'tl', 't'], rows: HARAKAT.map((h) => [h[0], h[1], h[2], h[3]]) } }
      ] },
      { id: 'a-mi-e-mi', h: 'Üstün neden bazen "a", bazen "e" okunur?', blocks: [
        { p: `Üstün tek bir sestir ama yanındaki harfe göre kalın ya da ince duyulur. Kalın harflerle ({{خ ص ض ط ظ غ ق}}) ve çoğu zaman ra ile "a", diğer harflerle "e"ye yakın okunur. Türkçe okunuşlarda bu fark şöyle gösterilir:` },
        { ul: [
          `{{كَتَبَ}} ketebe "yazdı": ince harfler, "e".`,
          `{{صَبَرَ}} sabera "sabretti" ve {{قَلَم}} kalem "kalem": kalın harfin yanında "a".`
        ] }
      ] },
      { id: 'uzatma', h: 'Uzun ünlüler (med harfleri)', blocks: [
        { p: `Üç harf, önündeki harekeyi uzatır: üstünden sonra elif "â", esreden sonra ye "î", ötreden sonra vav "û" sesi verir.` },
        { ul: [`{{كِتَاب}} kitâb "kitap"`, `{{كَبِير}} kebîr "büyük"`, `{{نُور}} nûr "ışık"`] },
        { p: `Uzunluk anlamı değiştirebilir: {{كَتَبَ}} ketebe "yazdı", {{كَاتَبَ}} kâtebe "yazıştı".` }
      ] },
      { id: 'tenvin', h: 'Tenvin: kelime sonundaki "n" sesi', blocks: [
        { p: `Harekenin iki kez yazılmasına tenvin denir ve kelimenin sonuna bir "n" sesi ekler. Tenvin belirsiz isimlerde görülür, belirlilik takısı {{ال}} ile birlikte gelmez:` },
        { ul: [
          `{{كِتَابٌ}} kitâbun "bir kitap", {{الْكِتَابُ}} el-kitâbu "kitap (bilinen kitap)"`,
          `İki üstün çoğunlukla bir elifle yazılır: {{شُكْرًا}} şukran "teşekkürler".`
        ] },
        { p: `Tenvinin ötre, üstün ya da esre olması cümledeki göreve göre değişir. Bu konu [İ'rab](/konu/irab) dersinde anlatılır.` }
      ] },
      { id: 'sedde', h: 'Şedde: harfi ikiletmek', blocks: [
        { p: `Şedde ({{ّ}}) olan harf iki kez, yani bir kez ünlüsüz bir kez ünlülü okunur: {{مُعَلِّم}} mu‘allim "öğretmen", {{رَبّ}} rabb "rab". Türkçedeki "Allah, dikkat, hemen" kelimelerindeki çift ünsüzler gibi.` }
      ] },
      { id: 'gunes-ay', h: 'Güneş ve ay harfleri', blocks: [
        { p: `Belirlilik takısı {{ال}} bazı harflerden önce "el" okunmaz: lam okunmaz, sonraki harf şeddeli okunur. Bu harflere güneş harfleri denir: {{الشَّمْس}} eş-şems "güneş". Diğer harflerde lam okunur; bunlara ay harfleri denir: {{الْقَمَر}} el-kamer "ay".` },
        { ul: [
          `Güneş harfleri (14): {{ت ث د ذ ر ز س ش ص ض ط ظ ل ن}}`,
          `Ay harfleri (14): {{ا ب ج ح خ ع غ ف ق ك م ه و ي}}`
        ] }
      ] },
      { id: 'hemze', h: 'Hemze', blocks: [
        { p: `Hemze ({{ء}}), boğazda kısa bir duraklamayla çıkan sestir. Tek başına ya da elif, vav veya ye üzerinde yazılır ve Türkçe okunuşta ' ile gösterilir: {{سَأَلَ}} se'ele "sordu", {{مَاء}} mâ' "su".` }
      ] },
      { id: 'harekesiz', h: 'Harekesiz metin nasıl okunur?', blocks: [
        { p: `Gazete, kitap ve tabelalarda harekeler çoğunlukla yazılmaz; okuyan kişi kelimeyi bildiği için doğru okur. Bu yüzden başta harekeli metinlerle çalışmak, kelime bilgisi arttıkça harekesiz metne geçmek gerekir.` },
        { p: `Sitede harekeleri ayarlardan gizleyebilirsin: böylece bildiğin derslerde harekesiz okuma alıştırması yaparsın.` }
      ] }
    ],
    faq: [
      { q: 'Üstün, esre ve ötre nedir?', a: 'Arapçadaki üç temel harekedir. Üstün harfin üstündeki kısa çizgidir ve "a/e" okunur; esre harfin altındaki çizgidir ve "i" okunur; ötre harfin üstündeki küçük vav biçimidir ve "u" okunur.' },
      { q: 'Cezm ve sükûn aynı şey mi?', a: 'Evet. Harfin üstündeki küçük daire (ْ) harfin ünlü almadığını gösterir; bu işarete hem cezm hem sükûn denir.' },
      { q: 'Kur\'an\'daki işaretler de hareke mi?', a: 'Evet. Mushaflarda temel harekelerin yanında durak ve tecvid işaretleri de bulunur; üstün, esre, ötre, cezm, şedde ve tenvin aynıdır.' }
    ],
    study: [
      { href: '/alfabe', label: 'Alfabe dersi', desc: 'Harekeleri dinleyerek ve yazarak çalış' },
      { href: '/rehber/arap-alfabesi', label: 'Arap alfabesi', desc: '28 harf ve okunuşları' },
      { href: '/konu/belirlilik', label: 'Belirlilik ve Tamlama', desc: 'ال takısı ve tamlamalar' }
    ]
  },

  {
    slug: 'arapca-sayilar',
    title: 'Arapça sayılar: 1\'den 1000\'e okunuş ve yazılış',
    short: 'Arapça sayılar',
    desc: `Arapça sayılar okunuşlarıyla: rakamlar, 1-10, 11-19, onluklar, yüz ve bin, bileşik sayılar, sıra sayıları ve sayılarla isim kullanmanın kuralları.`,
    intro: `Arapçada sayılar hem rakamla hem de kelimeyle yazılır. Rakamlar Türkçedekinden farklı görünse de mantığı aynıdır; kelimelerin ise kendine özgü birkaç kuralı vardır. Bu yazıda önce rakamları, sonra 1'den 1000'e sayıları ve sayılarla isim kullanmanın kurallarını bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'rakamlar', h: 'Arapça rakamlar', blocks: [
        { p: `Arap dünyasının doğusunda şu rakamlar kullanılır:` },
        { table: { head: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], cols: Array(10).fill('glyph'), rows: [['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']] } },
        { p: `Metin sağdan sola yazılsa da rakamlar soldan sağa yazılır ve okunur: {{٢٠٢٦}} = 2026.` },
        { p: `Bizim kullandığımız 0-9 rakamlarına da "Arap rakamları" denir; Avrupa'ya Endülüs ve Kuzey Afrika üzerinden geçmişlerdir. Fas, Cezayir ve Tunus'ta bugün de bunlar kullanılır. Rakamları dinleyerek çalışmak için [alfabe sayfasındaki rakamlar bölümüne](/alfabe#rakamlar) bakabilirsin.` }
      ] },
      { id: 'bir-on', h: '0\'dan 10\'a', blocks: [
        { table: { head: ['Sayı', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['0', 'صِفْر', 'sıfr'], ['1', 'وَاحِد', 'vâhid'], ['2', 'اِثْنَان', 'isnân'], ['3', 'ثَلَاثَة', 'selâse'], ['4', 'أَرْبَعَة', 'erba‘a'],
          ['5', 'خَمْسَة', 'hamse'], ['6', 'سِتَّة', 'sitte'], ['7', 'سَبْعَة', 'seb‘a'], ['8', 'ثَمَانِيَة', 'semâniye'], ['9', 'تِسْعَة', 'tis‘a'], ['10', 'عَشَرَة', 'aşere']
        ] } },
        { p: `Sayarken (bir, iki, üç...) bu biçimler kullanılır. Sayının bir isimle birlikte nasıl değiştiği aşağıda, kurallar bölümünde.` }
      ] },
      { id: 'on-bir', h: '11\'den 19\'a', blocks: [
        { p: `11 ve 12'nin kendine özgü biçimleri vardır. 13'ten 19'a kadar birler basamağına {{عَشَرَ}} ‘aşere "on" eklenir:` },
        { table: { head: ['Sayı', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['11', 'أَحَدَ عَشَرَ', 'ehade ‘aşere'], ['12', 'اِثْنَا عَشَرَ', 'isnâ ‘aşere'], ['13', 'ثَلَاثَةَ عَشَرَ', 'selâsete ‘aşere'],
          ['14', 'أَرْبَعَةَ عَشَرَ', 'erba‘ate ‘aşere'], ['15', 'خَمْسَةَ عَشَرَ', 'hamsete ‘aşere'], ['16', 'سِتَّةَ عَشَرَ', 'sittete ‘aşere'],
          ['17', 'سَبْعَةَ عَشَرَ', 'seb‘ate ‘aşere'], ['18', 'ثَمَانِيَةَ عَشَرَ', 'semâniyete ‘aşere'], ['19', 'تِسْعَةَ عَشَرَ', 'tis‘ate ‘aşere']
        ] } }
      ] },
      { id: 'onluklar', h: 'Onluklar, yüz, bin ve milyon', blocks: [
        { p: `Onluklar birler basamağındaki sayıya -ûn eki getirilerek kurulur; yalnızca 20 farklıdır.` },
        { table: { head: ['Sayı', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['20', 'عِشْرُونَ', '‘işrûn'], ['30', 'ثَلَاثُونَ', 'selâsûn'], ['40', 'أَرْبَعُونَ', 'erba‘ûn'], ['50', 'خَمْسُونَ', 'hamsûn'],
          ['60', 'سِتُّونَ', 'sittûn'], ['70', 'سَبْعُونَ', 'seb‘ûn'], ['80', 'ثَمَانُونَ', 'semânûn'], ['90', 'تِسْعُونَ', 'tis‘ûn'],
          ['100', 'مِئَة', 'mie'], ['200', 'مِئَتَانِ', 'mieetâni'], ['1000', 'أَلْف', 'elf'], ['1.000.000', 'مِلْيُون', 'milyûn']
        ] } },
        { p: `{{مِئَة}} kelimesi eski yazımda {{مِائَة}} biçiminde, fazladan bir elifle de yazılır; okunuşu aynıdır.` }
      ] },
      { id: 'bilesik', h: 'Bileşik sayılar: 21, 35, 99', blocks: [
        { p: `21'den 99'a kadar önce birler, sonra onlar söylenir ve araya {{وَ}} ve "ve" girer, Almancadaki gibi:` },
        { ul: [`21: {{وَاحِدٌ وَعِشْرُونَ}} vâhidun ve ‘işrûn`, `35: {{خَمْسَةٌ وَثَلَاثُونَ}} hamsetun ve selâsûn`, `99: {{تِسْعَةٌ وَتِسْعُونَ}} tis‘atun ve tis‘ûn`] },
        { p: `Büyük sayılarda sıra Türkçedeki gibidir: önce bin, sonra yüz, en sonda birler ve onlar.` }
      ] },
      { id: 'kurallar', h: 'Sayılarla isim kullanmanın kuralları', blocks: [
        { ul: [
          `**1 ve 2:** İsim tek başına tekil ya da ikil biçimde kullanılır: {{كِتَابٌ}} "bir kitap", {{كِتَابَانِ}} "iki kitap". Vurgu için sayı isimden sonra sıfat gibi gelir: {{كِتَابٌ وَاحِدٌ}} "tek bir kitap".`,
          `**3-10:** Sayılan isim çoğul olur ve sayı, ismin cinsiyetinin tersini alır: {{ثَلَاثَةُ كُتُبٍ}} "üç kitap" (kitap eril, sayı {{ة}} ile), {{ثَلَاثُ سَيَّارَاتٍ}} "üç araba" (araba dişil, sayı {{ة}} olmadan).`,
          `**11-99:** Sayılan isim tekil ve üstünlü olur: {{عِشْرُونَ طَالِبًا}} "yirmi öğrenci".`,
          `**100 ve 1000:** Sayılan isim tekil ve esreli olur: {{مِئَةُ كِتَابٍ}} "yüz kitap", {{أَلْفُ سَنَةٍ}} "bin yıl".`
        ] },
        { p: `Bu kurallar [Sayılar](/konu/sayilar) dersinde alıştırmalarla, bütün ayrıntılarıyla da [Sayıların Bütün Kuralları](/konu/sayi-kurallari) dersinde anlatılır.` }
      ] },
      { id: 'sira', h: 'Sıra sayıları', blocks: [
        { p: `Sıra sayıları (birinci, ikinci...) çoğunlukla {{فَاعِل}} kalıbında kurulur. Tabloda eril ve belirli biçimleri var; dişil isimle {{ة}} alır: {{الدَّرْسُ الثَّانِي}} "ikinci ders", {{السَّنَةُ الثَّانِيَةُ}} "ikinci yıl".` },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['birinci', 'الْأَوَّل', 'el-evvel'], ['ikinci', 'الثَّانِي', 'es-sânî'], ['üçüncü', 'الثَّالِث', 'es-sâlis'], ['dördüncü', 'الرَّابِع', 'er-râbi‘'],
          ['beşinci', 'الْخَامِس', 'el-hâmis'], ['altıncı', 'السَّادِس', 'es-sâdis'], ['yedinci', 'السَّابِع', 'es-sâbi‘'], ['sekizinci', 'الثَّامِن', 'es-sâmin'],
          ['dokuzuncu', 'التَّاسِع', 'et-tâsi‘'], ['onuncu', 'الْعَاشِر', 'el-‘âşir']
        ] } },
        { p: `"Birinci"nin dişili düzensizdir: {{الْأُولَى}} el-ûlâ.` }
      ] }
    ],
    faq: [
      { q: 'Arapçada sayılar soldan sağa mı yazılır?', a: 'Evet. Arapça metin sağdan sola yazılır ama rakamlar soldan sağa yazılır ve okunur: ٢٠٢٦ = 2026.' },
      { q: 'Arapçada sayılar neden cinsiyete göre değişiyor?', a: '3-10 arasındaki sayılar, saydıkları ismin cinsiyetinin tersi biçimde kullanılır: eril bir isimle sayı yuvarlak te (ة) alır, dişil bir isimle almaz. 1 ve 2 ise ismin cinsiyetine uyar.' },
      { q: 'Arapçada 100 nasıl yazılır?', a: 'Rakamla ١٠٠, kelimeyle مِئَة (mie) yazılır. Eski yazımda مِائَة biçimi de kullanılır; okunuşu aynıdır.' }
    ],
    study: [
      { href: '/konu/sayilar', label: 'Sayılar', desc: 'Sayıları dinle, sayılarla cümle kur' },
      { href: '/konu/sayi-kurallari', label: 'Sayıların Bütün Kuralları', desc: 'İleri seviye: bütün ayrıntılar' },
      { href: '/konu/saatler', label: 'Saatler', desc: 'Saati sormak ve söylemek' },
      { href: '/alfabe#rakamlar', label: 'Rakamlar', desc: 'Arapça rakamları oku ve dinle' }
    ]
  },

  {
    slug: 'arapca-gunler-aylar',
    title: 'Arapça günler ve aylar: Haftanın günleri, miladi ve hicri aylar',
    short: 'Arapça günler ve aylar',
    desc: `Arapça haftanın günleri, miladi aylar (iki farklı adlandırmasıyla) ve hicri aylar okunuşlarıyla. Gün adlarının sayılardan nasıl türediği, zaman kelimeleri ve tarihin nasıl söylendiği.`,
    intro: `Arapçada gün adlarının çoğu sayılardan türer, bu yüzden sayıları bilen biri günleri kolayca öğrenir. Miladi ayların ise bölgeye göre iki farklı adlandırması vardır. Bu yazıda günleri, iki takvimin aylarını ve gündelik zaman kelimelerini bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'gunler', h: 'Haftanın günleri', blocks: [
        { p: `Arap takviminde hafta pazar günü başlar. Pazardan perşembeye kadar günler sıra sayılarından türer: pazar "birinci", pazartesi "ikinci" gün demektir. Cuma "toplanma günü", cumartesi ise eski "sebt" (dinlenme) günüdür.` },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş', 'Kelimenin kökü'], cols: ['t', 'ar', 'tl', 't'], rows: [
          ['Pazartesi', 'الِاثْنَيْن', 'el-isneyn', 'iki'],
          ['Salı', 'الثُّلَاثَاء', 'es-sulâsâ', 'üç'],
          ['Çarşamba', 'الْأَرْبِعَاء', 'el-erbi‘â', 'dört'],
          ['Perşembe', 'الْخَمِيس', 'el-hamîs', 'beş'],
          ['Cuma', 'الْجُمُعَة', 'el-cum‘a', 'toplanmak'],
          ['Cumartesi', 'السَّبْت', 'es-sebt', 'dinlenme günü'],
          ['Pazar', 'الْأَحَد', 'el-ehad', 'bir']
        ] } },
        { p: `Günün adı çoğunlukla {{يَوْم}} yevm "gün" kelimesiyle söylenir: {{يَوْمُ الْجُمُعَةِ}} yevmu'l-cum‘a "cuma günü".` }
      ] },
      { id: 'zaman', h: 'Zaman kelimeleri', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['gün', 'يَوْم', 'yevm'], ['hafta', 'أُسْبُوع', 'usbû‘'], ['ay (takvim)', 'شَهْر', 'şehr'], ['yıl', 'سَنَة', 'sene'],
          ['dün', 'أَمْسِ', 'emsi'], ['bugün', 'الْيَوْمَ', 'el-yevme'], ['yarın', 'غَدًا', 'ğaden'], ['tarih', 'تَارِيخ', 'târîh']
        ] } }
      ] },
      { id: 'miladi', h: 'Miladi aylar', blocks: [
        { p: `Miladi ayların iki adlandırması vardır. Mısır, Körfez ülkeleri ve birçok yerde Avrupa dillerinden alınan adlar kullanılır; Suriye, Lübnan, Ürdün, Filistin ve Irak'ta ise eski Süryanice kökenli adlar yaygındır. Haberlerde ikisi birlikte de yazılabilir.` },
        { table: { head: ['Türkçe', 'Mısır ve Körfez', 'Okunuş', 'Şam ve Irak', 'Okunuş'], cols: ['t', 'ar', 'tl', 'ar', 'tl'], rows: [
          ['Ocak', 'يَنَايِر', 'yenâyir', 'كَانُون الثَّانِي', "kânûnu's-sânî"],
          ['Şubat', 'فِبْرَايِر', 'fibrâyir', 'شُبَاط', 'şubât'],
          ['Mart', 'مَارِس', 'mâris', 'آذَار', 'âzâr'],
          ['Nisan', 'أَبْرِيل', 'ebrîl', 'نَيْسَان', 'neysân'],
          ['Mayıs', 'مَايُو', 'mâyû', 'أَيَّار', 'eyyâr'],
          ['Haziran', 'يُونْيُو', 'yûnyû', 'حَزِيرَان', 'hazîrân'],
          ['Temmuz', 'يُولْيُو', 'yûlyû', 'تَمُّوز', 'temmûz'],
          ['Ağustos', 'أَغُسْطُس', 'eğustus', 'آب', 'âb'],
          ['Eylül', 'سِبْتَمْبِر', 'sibtembir', 'أَيْلُول', 'eylûl'],
          ['Ekim', 'أُكْتُوبَر', 'uktûber', 'تِشْرِين الْأَوَّل', "tişrînu'l-evvel"],
          ['Kasım', 'نُوفَمْبِر', 'nûfembir', 'تِشْرِين الثَّانِي', "tişrînu's-sânî"],
          ['Aralık', 'دِيسَمْبِر', 'dîsembir', 'كَانُون الْأَوَّل', "kânûnu'l-evvel"]
        ] } },
        { p: `Türkçedeki şubat, nisan, haziran, temmuz ve eylül adları da bu Süryanice kökenli adlardan gelir.` }
      ] },
      { id: 'hicri', h: 'Hicri aylar', blocks: [
        { p: `Hicri takvim ay yılına dayanır; bir yıl yaklaşık 354 gündür. Bu yüzden Ramazan ve bayramlar her yıl miladi takvimde yaklaşık 11 gün öne gelir. Ayların çoğunun Türkçede yerleşmiş bir adı vardır:` },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Muharrem', 'مُحَرَّم', 'muharrem'], ['Safer', 'صَفَر', 'safer'], ['Rebiülevvel', 'رَبِيع الْأَوَّل', "rebî‘u'l-evvel"],
          ['Rebiülahir', 'رَبِيع الْآخِر', "rebî‘u'l-âhir"], ['Cemaziyelevvel', 'جُمَادَى الْأُولَى', "cumâde'l-ûlâ"], ['Cemaziyelahir', 'جُمَادَى الْآخِرَة', "cumâde'l-âhira"],
          ['Recep', 'رَجَب', 'receb'], ['Şaban', 'شَعْبَان', 'şa‘bân'], ['Ramazan', 'رَمَضَان', 'ramadân'],
          ['Şevval', 'شَوَّال', 'şevvâl'], ['Zilkade', 'ذُو الْقَعْدَة', "zu'l-ka‘de"], ['Zilhicce', 'ذُو الْحِجَّة', "zu'l-hicce"]
        ] } }
      ] },
      { id: 'tarih', h: 'Gün ve tarih nasıl sorulur?', blocks: [
        { ul: [
          `{{أَيُّ يَوْمٍ الْيَوْمَ؟}} eyyu yevmin el-yevme? "Bugün günlerden ne?"`,
          `{{الْيَوْمُ الْخَمِيسُ.}} el-yevmu'l-hamîs. "Bugün perşembe."`,
          `{{غَدًا يَوْمُ الْجُمُعَةِ.}} ğaden yevmu'l-cum‘a. "Yarın cuma."`
        ] },
        { p: `Günler, aylar ve tarih söylemek [Günler ve Aylar](/konu/gunler) dersinde alıştırmalarla çalışılır.` }
      ] }
    ],
    faq: [
      { q: 'Arapçada cuma neden "toplanma" anlamına gelir?', a: 'الْجُمُعَة (el-cum‘a), "toplamak, bir araya getirmek" anlamındaki ج م ع kökünden gelir: cuma namazı için toplanılan gün. Cemaat, cami ve cem kelimeleri de aynı köktendir.' },
      { q: 'Arapçada pazar ve pazartesi neden sayılarla adlandırılır?', a: 'Arap takviminde hafta pazar günü başlar. Pazar "birinci" (el-ehad), pazartesi "ikinci" (el-isneyn), salı "üçüncü", çarşamba "dördüncü", perşembe "beşinci" gün anlamındaki kelimelerle adlandırılır.' },
      { q: 'Arap ülkelerinde hafta sonu hangi günler?', a: 'Ülkeye göre değişir. Birçok Arap ülkesinde hafta sonu cuma ve cumartesidir; Birleşik Arap Emirlikleri gibi bazı ülkeler cumartesi ve pazar düzenine geçmiştir.' }
    ],
    study: [
      { href: '/konu/gunler', label: 'Günler ve Aylar', desc: 'Günleri ve tarihleri dinle, alıştırma yap' },
      { href: '/konu/saatler', label: 'Saatler', desc: 'Saati sormak ve söylemek' },
      { href: '/rehber/arapca-sayilar', label: 'Arapça sayılar', desc: 'Gün adlarının geldiği sayılar' }
    ]
  },

  {
    slug: 'fusha-kuran-arapcasi-lehceler',
    title: 'Fusha, Kur\'an Arapçası ve lehçeler: Hangi Arapçayı öğrenmeli?',
    short: 'Fusha, Kur\'an Arapçası ve lehçeler',
    desc: `Fusha (Modern Standart Arapça), Kur'an'ın dili olan klasik Arapça ve Mısır, Şam, Körfez, Mağrip lehçeleri arasındaki farklar. Amacına göre hangi Arapçayla başlaman gerektiği.`,
    intro: `"Arapça" dendiğinde aslında birbirine bağlı ama farklı birkaç dil kastedilir: yazıda kullanılan Fusha, Kur'an'ın ve klasik eserlerin dili ve her ülkede farklı konuşulan lehçeler. Hangisiyle başlayacağın, Arapçayı ne için öğrenmek istediğine bağlı.`,
    published: D, updated: D,
    sections: [
      { id: 'fusha', h: 'Fusha nedir?', blocks: [
        { p: `Fusha ({{الْفُصْحَى}} el-fushâ, "en açık, en düzgün dil") Arapçanın ortak yazı dilidir ve Modern Standart Arapça adıyla da bilinir. Gazete, kitap, haber bülteni, resmî yazışma, üniversite dersi ve konferans dilidir. Bütün Arap ülkelerinde aynıdır ve okullarda öğretilir.` }
      ] },
      { id: 'klasik', h: 'Kur\'an Arapçası (klasik Arapça)', blocks: [
        { p: `Kur'an'ın, hadislerin ve klasik İslam eserlerinin dili klasik Arapçadır. Modern Standart Arapça bu dilin bugünkü devamıdır: dil bilgisi büyük ölçüde aynıdır, farklar kelime hazinesinde ve üsluptadır. Bugünkü haber dilinde "uçak, gazete, bilgisayar" gibi yeni kelimeler vardır; klasik metinlerde ise bugün az kullanılan kelime ve kalıplar.` },
        { p: `Bu yüzden Fusha öğrenen biri Kur'an metnini okuyabilir ve dil bilgisini çözümleyebilir; anlamını kavramak için ayrıca o metinlere özgü kelimeleri ve üslubu çalışması gerekir.` }
      ] },
      { id: 'lehceler', h: 'Lehçeler (âmmiyye)', blocks: [
        { p: `Günlük konuşmada her bölgenin kendi lehçesi vardır ({{الْعَامِّيَّة}} el-‘âmmiyye). Başlıca gruplar:` },
        { ul: [
          `**Mısır lehçesi:** film ve diziler sayesinde en çok anlaşılan lehçe.`,
          `**Şam (Levant) lehçesi:** Suriye, Lübnan, Ürdün ve Filistin.`,
          `**Körfez lehçeleri:** Suudi Arabistan, Birleşik Arap Emirlikleri, Kuveyt, Katar, Bahreyn, Umman.`,
          `**Irak lehçesi.**`,
          `**Mağrip lehçeleri:** Fas, Cezayir, Tunus ve Libya. Doğudaki Arapların da zor anladığı lehçelerdir.`
        ] },
        { p: `Lehçeler arasında telaffuz, sık kullanılan kelimeler ve bazı dil bilgisi kuralları değişir. Örneğin "Ne istiyorsun?" Fusha'da {{مَاذَا تُرِيدُ؟}} mâzâ turîd, Mısır'da "‘âyiz eh?", Şam'da "şû biddak?" diye söylenir.` }
      ] },
      { id: 'hangisi', h: 'Hangisiyle başlamalı?', blocks: [
        { ul: [
          `Okumak, dini metinleri anlamak, akademik çalışma yapmak ya da haberleri takip etmek istiyorsan: **Fusha**.`,
          `Belirli bir ülkede yaşayacaksan ve günlük konuşmaya hemen ihtiyacın varsa: Fusha'nın temeliyle birlikte **o ülkenin lehçesi**.`,
          `Karar veremiyorsan: **Fusha**. Bütün Arap dünyasında anlaşılır, yazının ve medyanın dilidir; Fusha'dan lehçeye geçmek, tersinden çok daha kolaydır.`
        ] },
        { p: `Bu sitede Fusha öğretilir; günlük selamlaşma ve kalıplar da Fusha biçimleriyle verilir.` }
      ] },
      { id: 'turkce', h: 'Türkçe ile ilişkisi', blocks: [
        { p: `Türkçedeki Arapça kelimeler çoğunlukla klasik Arapçadan, Osmanlıca yoluyla geçmiştir. Bu yüzden Türkçe konuşan biri Fusha kelimelerinin önemli bir kısmını tanır. Ama anlam kaymalarına dikkat etmek gerekir: Türkçede "müsaade" izin demektir, Arapçada {{مُسَاعَدَة}} musâ‘ade yardım demektir. Benzer örnekler [Türkçedeki Arapça](/turkcedeki-arapca) sayfasında.` }
      ] }
    ],
    faq: [
      { q: 'Kur\'an Arapçası ile günlük Arapça aynı mı?', a: 'Hayır. Kur\'an klasik Arapçayla yazılmıştır; bugün yazıda kullanılan Modern Standart Arapça (Fusha) onun devamıdır ve dil bilgisi büyük ölçüde aynıdır. Günlük konuşmada ise her bölgenin kendi lehçesi kullanılır ve bunlar Fusha\'dan belirgin biçimde ayrılır.' },
      { q: 'Fusha bilen biri Araplarla konuşabilir mi?', a: 'Evet. Eğitimli Araplar Fusha\'yı anlar ve gerektiğinde konuşur; yabancılarla konuşurken de Fusha\'ya yaklaşırlar. Ama kendi aralarındaki hızlı lehçe konuşmasını anlamak için o lehçeye ayrıca alışmak gerekir.' },
      { q: 'En kolay Arapça lehçesi hangisi?', a: 'Kesin bir cevabı yok. Mısır ve Şam lehçeleri dizi, film ve şarkılar sayesinde en yaygın anlaşılanlardır ve öğrenme kaynakları da en çok bunlar için vardır.' }
    ],
    study: [
      { href: '/turkcedeki-arapca', label: 'Türkçedeki Arapça', desc: 'Zaten bildiğin kelimeler ve anlam farkları' },
      { href: '/konu/kelime', label: 'Kelime ve Cümle Türleri', desc: 'Fusha dil bilgisinin ilk adımı' },
      { href: '/okuma', label: 'Okuma metinleri', desc: 'Seviyene göre Fusha metinler' }
    ]
  },

  {
    slug: 'arapca-ogrenmek-ne-kadar-surer',
    title: 'Arapça öğrenmek ne kadar sürer? Seviye seviye gerçekçi süreler',
    short: 'Arapça öğrenmek ne kadar sürer?',
    desc: `Arapça öğrenmek ne kadar sürer: alfabe, A1, A2, B1 ve B2 seviyeleri için her gün yarım saat çalışana göre gerçekçi süreler, Arapçayı uzun kılan nedenler ve Türkçe konuşanların avantajları.`,
    intro: `Arapça öğrenmenin süresi, ne kadar sık çalıştığına ve hedefine göre çok değişir. Yine de her gün düzenli çalışan biri için ortalama süreler verilebilir. Bu yazıda seviye seviye gerçekçi süreleri, Arapçayı uzun kılan nedenleri ve süreyi kısaltmanın yollarını bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'kisa-cevap', h: 'Kısa cevap', blocks: [
        { p: `Her gün yaklaşık yarım saat çalışan biri için ortalama süreler:` },
        { ul: [
          `**Alfabe ve harekeler:** 2-4 hafta`,
          `**A1 (Başlangıç):** kendini tanıtmak, basit cümleler kurmak: 3-4 ay`,
          `**A2 (Temel):** günlük konular, kısa metinler, fiil çekimleri: 6-9 ay`,
          `**B1 (Orta):** kolay metinleri okumak, kendini ifade etmek: 1,5-2 yıl`,
          `**B2 (İleri):** haber ve makale okumak, akıcılığa yaklaşmak: 3 yıl ve üzeri`
        ] },
        { p: `Bunlar ortalama tahminlerdir. Günlük çalışma süresi, ne kadar dinleyip konuştuğun ve daha önce başka bir yabancı dil öğrenip öğrenmediğin süreyi belirgin biçimde değiştirir.` }
      ] },
      { id: 'neden', h: 'Arapça neden uzun sürer?', blocks: [
        { p: `ABD Dışişleri Bakanlığı'nın dil okulu (FSI), Arapçayı İngilizce konuşanlar için en zor diller grubunda sayar ve iş görecek bir düzey için yaklaşık 2.200 ders saati öngörür. Bunun başlıca nedenleri:` },
        { ul: [
          `Yeni bir alfabe ve sağdan sola yazı`,
          `Türkçede olmayan sesler: boğaz harfleri ve kalın harfler`,
          `Eril-dişil ayrımı, ikil ve zengin fiil çekimi`,
          `Yazı dili (Fusha) ile konuşma dilinin (lehçeler) farklı olması`
        ] }
      ] },
      { id: 'avantaj', h: 'Türkçe konuşanların avantajı', blocks: [
        { ul: [
          `Türkçede binlerce Arapça kökenli kelime var: kitap, ders, hayat, dünya, sabah, akşam, insan, millet, saat...`,
          `Kur'an okumayı ya da Osmanlıcayı bilenler alfabeyi zaten tanır.`,
          `Arapçanın birçok sesi (c, ş, z, ğ'ye yakın gayn) Türkçede de var.`
        ] },
        { p: `Bu yüzden Türkçe konuşan biri özellikle kelime öğrenmede İngilizce konuşan birine göre çok daha hızlı ilerler.` }
      ] },
      { id: 'seviyeler', h: 'Seviyelerde neler yapabilirsin?', blocks: [
        { p: `Sitedeki dersler Avrupa dil çerçevesine (CEFR) karşılık gelen dört seviyede düzenlenmiştir:` },
        { table: { head: ['Seviye', 'Kimler için', 'Hedef'], cols: ['t', 't', 't'], rows: LEVELS.map((l) => [`${l} (${LEVEL_INFO[l].cefr})`, LEVEL_INFO[l].who, LEVEL_INFO[l].goal]) } },
        { p: `Daha önce çalıştıysan [seviye testi](/seviye-testi) hangi seviyeden başlaman gerektiğini 20 soruda gösterir.` }
      ] },
      { id: 'kisaltmak', h: 'Süreyi kısaltmanın yolları', blocks: [
        { ul: [
          `**Her gün çalış:** kısa ama düzenli çalışma, uzun ama seyrek çalışmadan daha etkilidir.`,
          `**Kelimeleri aralıklı tekrar et:** yeni kelimeyi ertesi gün, birkaç gün sonra ve bir hafta sonra yeniden gör.`,
          `**Bol dinle:** sesli derslerle başla, sonra yavaş haber yayınlarına ve çocuk programlarına geç.`,
          `**Kısa metinler oku:** [okuma metinleri](/okuma) bilmediğin kelimeyi tek dokunuşla gösterir.`,
          `**Yanlışlarına dön:** [Hatalarım](/hatalarim) sayfası yanlış yaptığın soruları toplar.`
        ] },
        { p: `Adım adım bir çalışma planı için [Arapça nasıl öğrenilir](/rehber/arapca-nasil-ogrenilir) yazısına bakabilirsin.` }
      ] }
    ],
    faq: [
      { q: 'Arapça zor bir dil mi?', a: 'İngilizce konuşanlar için en zor dillerden biri sayılır. Türkçe konuşanlar için ise binlerce ortak kelime sayesinde daha kolaydır; en çok zorlayan kısımlar yeni sesler, eril-dişil ayrımı ve fiil çekimleridir.' },
      { q: '6 ayda Arapça öğrenilir mi?', a: 'Her gün düzenli çalışan biri altı ayda temel seviyeye (A2) ulaşabilir: günlük konularda basit cümleler kurar, kısa metinleri anlar. Akıcılık daha uzun sürer.' },
      { q: 'Arapça okumayı öğrenmek ne kadar sürer?', a: 'Harfleri ve harekeleri öğrenip harekeli metni hecelemek 2-4 hafta sürer. Harekesiz metni rahat okumak ise kelime bilgisine bağlıdır ve genellikle bir yılı aşar.' }
    ],
    study: [
      { href: '/seviye-testi', label: 'Seviye testi', desc: 'Hangi seviyeden başlayacağını öğren' },
      { href: '/rehber/arapca-nasil-ogrenilir', label: 'Arapça nasıl öğrenilir?', desc: 'Adım adım yol haritası' },
      { href: '/', label: 'Bütün dersler', desc: 'Dört seviyede sesli dersler' }
    ]
  },

  {
    slug: 'arapca-selamlasma',
    title: 'Arapça selamlaşma ve günlük kalıplar: Merhaba, nasılsın, teşekkürler',
    short: 'Arapça selamlaşma',
    desc: `Arapça selamlaşma ve günlük kalıplar okunuşlarıyla: selamünaleyküm, merhaba, günaydın, nasılsın, teşekkürler, rica ederim, özür dilerim, güle güle, inşallah, maşallah ve tebrikler.`,
    intro: `Arapçada selamlaşma ve nezaket kalıpları günlük konuşmanın en sık duyulan parçasıdır; birçoğu Türkçede de kullanıldığı için tanıdık gelir. Bu yazıda en yaygın kalıpları, cevaplarıyla birlikte ve sesli olarak bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'selam', h: 'Selamlaşma', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Selamünaleyküm', 'السَّلَامُ عَلَيْكُمْ', 'es-selâmu aleykum'],
          ['Aleykümselam', 'وَعَلَيْكُمُ السَّلَامُ', "ve aleykumu's-selâm"],
          ['Merhaba', 'مَرْحَبًا', 'merhaben'],
          ['Merhaba, hoş geldin', 'أَهْلًا', 'ehlen'],
          ['Hoş geldiniz', 'أَهْلًا وَسَهْلًا', 'ehlen ve sehlen'],
          ['Günaydın', 'صَبَاحُ الْخَيْرِ', "sabâhu'l-hayr"],
          ['Günaydın (cevap)', 'صَبَاحُ النُّورِ', "sabâhu'n-nûr"],
          ['İyi akşamlar', 'مَسَاءُ الْخَيْرِ', "mesâu'l-hayr"],
          ['İyi akşamlar (cevap)', 'مَسَاءُ النُّورِ', "mesâu'n-nûr"],
          ['İyi geceler', 'تُصْبِحُ عَلَى خَيْرٍ', 'tusbihu ‘alâ hayr']
        ] } },
        { p: `Cevaplarda "hayır" ({{خَيْر}} "iyilik") yerine "nur" ({{نُور}} "ışık") kullanılır: "hayırlı sabah" diyene "nurlu sabah" diye karşılık verilir.` }
      ] },
      { id: 'hal-hatir', h: 'Hâl hatır sormak', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Nasılsın? (erkeğe)', 'كَيْفَ حَالُكَ؟', 'keyfe hâluke?'],
          ['Nasılsın? (kadına)', 'كَيْفَ حَالُكِ؟', 'keyfe hâluki?'],
          ['İyiyim', 'بِخَيْرٍ', 'bi-hayr'],
          ['Allah\'a şükür', 'الْحَمْدُ لِلّٰهِ', 'el-hamdu lillâh']
        ] } },
        { p: `"Nasılsın?" sorusuna çoğunlukla {{بِخَيْرٍ، الْحَمْدُ لِلّٰهِ}} "İyiyim, Allah'a şükür" diye cevap verilir. Arapçada "sen" erkeğe ve kadına farklıdır; bu yüzden soru da konuşulan kişiye göre değişir.` }
      ] },
      { id: 'tanisma', h: 'Tanışma', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Adın ne?', 'مَا اسْمُكَ؟', "me'smuke?"],
          ['Benim adım ...', 'اسْمِي ...', 'ismî ...'],
          ['Nerelisin?', 'مِنْ أَيْنَ أَنْتَ؟', 'min eyne ente?'],
          ['Türküm (erkek)', 'أَنَا تُرْكِيٌّ', 'ene turkiyyun'],
          ['Türküm (kadın)', 'أَنَا تُرْكِيَّةٌ', 'ene turkiyyetun'],
          ['Tanıştığıma memnun oldum', 'فُرْصَة سَعِيدَة', 'fursa se‘îde'],
          ['Memnun oldum, şeref duydum', 'تَشَرَّفْنَا', 'teşerrefnâ']
        ] } }
      ] },
      { id: 'nezaket', h: 'Teşekkür, rica ve özür', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Teşekkürler', 'شُكْرًا', 'şukran'],
          ['Çok teşekkürler', 'شُكْرًا جَزِيلًا', 'şukran cezîlen'],
          ['Rica ederim, bir şey değil', 'عَفْوًا', '‘afven'],
          ['Lütfen', 'مِنْ فَضْلِكَ', 'min fadlike'],
          ['Özür dilerim', 'أَنَا آسِفٌ', 'ene âsif'],
          ['Sorun değil', 'لَا بَأْسَ', "lâ be's"]
        ] } }
      ] },
      { id: 'veda', h: 'Vedalaşma', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Güle güle, hoşça kal', 'مَعَ السَّلَامَةِ', "me‘a's-selâme"],
          ['Görüşmek üzere', 'إِلَى اللِّقَاءِ', "ile'l-likâ"],
          ['Yarın görüşürüz', 'أَرَاكَ غَدًا', 'erâke ğaden'],
          ['Allah\'a emanet ol', 'فِي أَمَانِ اللّٰهِ', "fî emâni'llâh"]
        ] } }
      ] },
      { id: 'kaliplar', h: 'Sık kullanılan kalıplar', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['İnşallah', 'إِنْ شَاءَ اللّٰهُ', 'in şâallâh'],
          ['Maşallah', 'مَا شَاءَ اللّٰهُ', 'mâşâallâh'],
          ['Bismillah', 'بِسْمِ اللّٰهِ', 'bismillâh'],
          ['Tebrikler, hayırlı olsun', 'مَبْرُوك', 'mebrûk'],
          ['Bayramınız mübarek olsun', 'عِيد مُبَارَك', '‘îd mubârek'],
          ['Hayırlı Ramazanlar', 'رَمَضَان كَرِيم', 'ramadân kerîm'],
          ['Allah razı olsun', 'جَزَاكَ اللّٰهُ خَيْرًا', 'cezâkallâhu hayran'],
          ['Başarılar, kolay gelsin', 'بِالتَّوْفِيقِ', "bi't-tevfîk"]
        ] } },
        { p: `Bu kalıpların daha fazlası ve sesleri [sözlükte](/sozluk) var. Soru sormayı [Soru Kelimeleri](/konu/soru) dersinde öğrenebilirsin.` }
      ] }
    ],
    faq: [
      { q: 'Arapçada merhaba nasıl denir?', a: 'En yaygın selam "es-selâmu aleykum"dur (السَّلَامُ عَلَيْكُمْ); cevabı "ve aleykumu\'s-selâm"dır. Daha gündelik bir merhaba için "merhaben" (مَرْحَبًا) ya da "ehlen" (أَهْلًا) denir.' },
      { q: 'Arapçada teşekkür ederim nasıl denir?', a: '"Şukran" (شُكْرًا) denir; "çok teşekkürler" için "şukran cezîlen". Cevap olarak "‘afven" (عَفْوًا), yani "rica ederim" söylenir.' },
      { q: 'Arapçada nasılsın nasıl denir?', a: 'Erkeğe "keyfe hâluke?" (كَيْفَ حَالُكَ), kadına "keyfe hâluki?" (كَيْفَ حَالُكِ) denir. Cevap genellikle "bi-hayr, el-hamdu lillâh", yani "iyiyim, Allah\'a şükür" olur.' }
    ],
    study: [
      { href: '/konu/zamirler', label: 'Zamirler', desc: 'Ben, sen, o: erkek ve kadın biçimleri' },
      { href: '/konu/soru', label: 'Soru Kelimeleri', desc: 'Ne, kim, nerede, nasıl' },
      { href: '/hazir-listeler', label: 'Hazır listeler', desc: 'Selamlaşma kelimeleriyle hazır kelime listeleri' },
      { href: '/sozluk', label: 'Sözlük', desc: 'Bütün kelimeler, sesli' }
    ]
  },

  {
    slug: 'arapca-kok-sistemi',
    title: 'Arapçada kök sistemi: Bir kökten onlarca kelime',
    short: 'Arapçada kök sistemi',
    desc: `Arapçada kök ve kalıp (vezin) sistemi örneklerle: ك ت ب ve ع ل م köklerinden türeyen kelimeler, fâ'il, mef'ûl, mef'al gibi kalıplar, sözlükte kelime bulma ve Türkçedeki kök aileleri.`,
    intro: `Arapçayı öğrenmeyi kolaylaştıran en önemli özellik kök sistemidir. Kelimelerin çoğu üç harfli bir kökten, belirli kalıplara göre türer. Kökü ve kalıbı tanıyan biri, ilk kez gördüğü bir kelimenin anlamını çoğu zaman tahmin edebilir.`,
    published: D, updated: D,
    sections: [
      { id: 'kok', h: 'Kök nedir?', blocks: [
        { p: `Kök, genellikle üç ünsüzden oluşan ve bir anlam alanı taşıyan harf dizisidir. Bu ünsüzlerin arasına ve çevresine belirli ünlüler ve ekler konarak kelimeler kurulur. Kökün harfleri hep aynı sırada kalır.` }
      ] },
      { id: 'ktb', h: 'Örnek: ك ت ب (yazmak)', blocks: [
        { table: { head: ['Arapça', 'Okunuş', 'Anlamı', 'Türkçede'], cols: ['ar', 'tl', 't', 't'], rows: [
          ['كَتَبَ', 'ketebe', 'yazdı', ''],
          ['كِتَاب', 'kitâb', 'kitap', 'kitap'],
          ['كُتُب', 'kutub', 'kitaplar', 'kütüphane (kütüb-hâne)'],
          ['كَاتِب', 'kâtib', 'yazar, kâtip', 'kâtip'],
          ['مَكْتُوب', 'mektûb', 'yazılmış; mektup', 'mektup'],
          ['مَكْتَب', 'mekteb', 'büro, çalışma masası', 'mektep'],
          ['مَكْتَبَة', 'mektebe', 'kütüphane, kitapçı', '']
        ] } }
      ] },
      { id: 'elm', h: 'Örnek: ع ل م (bilmek)', blocks: [
        { table: { head: ['Arapça', 'Okunuş', 'Anlamı', 'Türkçede'], cols: ['ar', 'tl', 't', 't'], rows: [
          ['عَلِمَ', '‘alime', 'bildi', ''],
          ['عِلْم', '‘ilm', 'bilgi, bilim', 'ilim'],
          ['عَالِم', '‘âlim', 'bilgin', 'âlim'],
          ['مُعَلِّم', 'mu‘allim', 'öğretmen', 'muallim'],
          ['تَعْلِيم', 'ta‘lîm', 'öğretim', 'talim'],
          ['مَعْلُوم', 'ma‘lûm', 'bilinen', 'malum'],
          ['عَالَم', '‘âlem', 'dünya, âlem', 'âlem']
        ] } }
      ] },
      { id: 'kaliplar', h: 'Kalıplar (vezinler)', blocks: [
        { p: `Kökün üzerine giydirilen kalıplar da anlam taşır. Arap dil bilgisinde kalıplar "yapmak" anlamındaki {{ف ع ل}} köküyle gösterilir. En sık karşılaşacağın kalıplardan bazıları:` },
        { table: { head: ['Kalıp', 'Okunuş', 'Anlamı', 'Örnek', 'Okunuş'], cols: ['ar', 'tl', 't', 'ar', 'tl'], rows: [
          ['فَاعِل', 'fâ‘il', 'işi yapan', 'كَاتِب', 'kâtib "yazar"'],
          ['مَفْعُول', 'mef‘ûl', 'işten etkilenen', 'مَكْتُوب', 'mektûb "yazılmış"'],
          ['مَفْعَل', 'mef‘al', 'işin yapıldığı yer', 'مَكْتَب', 'mekteb "büro"'],
          ['مَفْعَلَة', 'mef‘ale', 'işin yapıldığı yer', 'مَدْرَسَة', 'medrese "okul"'],
          ['مُفَعِّل', 'mufa‘‘il', 'yaptıran, öğreten', 'مُعَلِّم', 'mu‘allim "öğretmen"'],
          ['تَفْعِيل', 'tef‘îl', 'yaptırma (masdar)', 'تَعْلِيم', 'ta‘lîm "öğretim"']
        ] } },
        { p: `Örneğin {{د ر س}} "ders çalışmak" kökünü bilen biri, {{مَدْرَسَة}} kelimesindeki mef‘ale kalıbından "ders çalışılan yer", yani okul anlamını çıkarabilir. Bu kalıplar [İsm-i Fail, İsm-i Meful ve Yer İsmi](/konu/ism-i-fail), [Fiil Kalıpları](/konu/mezid-1) ve [Masdar](/konu/masdar) derslerinde anlatılır.` }
      ] },
      { id: 'sozluk', h: 'Sözlükte kelime nasıl bulunur?', blocks: [
        { p: `Klasik Arapça sözlükler kelimeleri köke göre sıralar: {{مَكْتَبَة}} kelimesini {{م}} harfinde değil, {{ك ت ب}} kökünün altında ararsın. Bu yüzden kökü bulmak, sözlük kullanmanın ilk adımıdır.` },
        { p: `Sitedeki [sözlük](/sozluk) ve kelime sayfaları her kelimenin kökünü gösterir. [Kelime bul](/kelime-bul) aracı, duyduğun bir kelimeyi Latin harfleriyle yazınca anlamını ve kökünü bulur.` }
      ] },
      { id: 'turkce', h: 'Türkçedeki kök aileleri', blocks: [
        { p: `Türkçeye geçen Arapça kelimelerde de aynı aileler görülür. Bunları fark etmek, Arapça kelime öğrenmeyi hızlandırır:` },
        { ul: [
          `{{ك ت ب}}: kitap, kâtip, mektup, mektep`,
          `{{ع ل م}}: ilim, âlim, muallim, malum, talim`,
          `{{ح ك م}}: hüküm, hâkim, mahkeme, hikmet`,
          `{{د ر س}}: ders, medrese, müderris`
        ] }
      ] }
    ],
    faq: [
      { q: 'Arapçada kökler kaç harflidir?', a: 'Köklerin çoğu üç harflidir. Dört harfli kökler de vardır (ت ر ج م "tercüme etmek" gibi); iki ya da beş harfli kökler ise çok azdır.' },
      { q: 'Kök bilmek neden önemli?', a: 'Aynı kökten türeyen kelimeler ortak bir anlam taşır. Kökü ve kalıbı tanıyan biri yeni kelimeleri daha kolay ezberler, bilmediği bir kelimenin anlamını tahmin edebilir ve sözlükte kelimeyi bulabilir.' }
    ],
    study: [
      { href: '/konu/ism-i-fail', label: 'İsm-i Fail, İsm-i Meful ve Yer İsmi', desc: 'En sık kalıplar alıştırmalarla' },
      { href: '/konu/mezid-1', label: 'Fiil Kalıpları', desc: 'Aynı kökten türeyen fiiller' },
      { href: '/kelime-bul', label: 'Kelime bul', desc: 'Duyduğun kelimenin anlamı ve kökü' },
      { href: '/turkcedeki-arapca', label: 'Türkçedeki Arapça', desc: 'Zaten bildiğin Arapça kelimeler' }
    ]
  }
];

export const GUIDES: Guide[] = [...BASE_GUIDES, ...MORE_GUIDES];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug) || null;

/** Yazının düz metni (okuma süresi ve kontroller için) */
export function guideText(g: Guide) {
  const parts: string[] = [g.intro];
  for (const s of g.sections) {
    parts.push(s.h);
    for (const b of s.blocks) {
      if ('p' in b) parts.push(b.p);
      else if ('note' in b) parts.push(b.note);
      else if ('ul' in b) parts.push(...b.ul);
      else if ('ol' in b) parts.push(...b.ol);
      else parts.push(...b.table.rows.flat());
    }
  }
  for (const f of g.faq) parts.push(f.q, f.a);
  return parts.join(' ');
}

/** Dakika olarak okuma süresi (dakikada ~180 kelime; tablolar göz gezdirilerek okunur) */
export const readMinutes = (g: Guide) => Math.max(2, Math.round(guideText(g).split(/\s+/).length / 180));
