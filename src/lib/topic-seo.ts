/* Ders sayfalarının (/konu/...) arama başlığı ve sayfa başlığı. Derslerin menüdeki ve kartlardaki kısa adı ("Renkler") değişmez;
   aramada ise "arapça renkler" yazıldığı için sayfa başlığında "Arapça" geçer. Panelden eklenen yeni ders burada yoksa kısa adıyla görünür.
   guide: aynı konunun rehber yazısı. Konu özetini ve tablosunu arayan oraya, alıştırma isteyen derse gider; ikisi birbirine bağlanır.
   short: ana sayfadaki ders satırında, dersin sonunda ne diyebileceğin.
   terms: konunun okul ve medrese kitaplarındaki adı; sitedeki sade adı bilmeyen de dersi bulabilsin. */
type TopicSeo = { title: string; h1: string; short?: string; guide?: string; terms?: string };

const T: Record<string, TopicSeo> = {
  belirlilik: { short: '“Kitap” ile “o kitap” farkı', h1: 'Arapçada belirlilik ve isim tamlaması', title: 'Arapça isim tamlaması ve el takısı: kurallar, örnekler', terms: 'marife ve nekre, harf-i tarif, izafet (muzaf ve muzafun ileyh)' },
  kelime: { short: 'İsim, fiil, harf; iki cümle türü', h1: 'Arapçada kelime ve cümle türleri', title: 'Arapçada isim, fiil, harf; isim ve fiil cümlesi', guide: 'arapca-isim-cumlesi', terms: 'mübteda ve haber; fiil, fâil ve mef\'ul' },
  zamirler: { short: 'Ben, sen, o; bu, şu', h1: 'Arapça zamirler', title: 'Arapça zamirler dersi: sesli anlatım ve alıştırmalar', guide: 'arapca-zamirler', terms: 'munfasıl (ayrı) zamirler ve ism-i işaretler' },
  iyelik: { short: 'Kitabım, kitabın, kitabı', h1: 'Arapça iyelik ekleri', title: 'Arapça iyelik ekleri: kitabım, kitabın (bitişik zamirler)', guide: 'arapca-zamirler', terms: 'muttasıl (bitişik) zamirler' },
  soru: { short: 'Ne, kim, nerede, kaç, neden', h1: 'Arapça soru kelimeleri', title: 'Arapça soru kelimeleri dersi: anlatım ve alıştırmalar', guide: 'arapca-soru-kelimeleri', terms: 'istifham (soru) edatları' },
  renkler: { short: 'Kırmızı araba, beyaz ev', h1: 'Arapça renkler', title: 'Arapça renkler dersi: sesli anlatım ve alıştırmalar', guide: 'arapca-renkler' },
  saatler: { short: 'Saati sor, söyle; buçuk, çeyrek', h1: 'Arapça saatler', title: 'Arapça saatler dersi: saat sorma ve söyleme alıştırmaları', guide: 'arapca-saat' },
  gunler: { short: 'Haftanın günleri, tarih söyleme', h1: 'Arapça günler ve aylar', title: 'Arapça günler ve aylar dersi: anlatım ve alıştırmalar', guide: 'arapca-gunler-aylar' },
  aile: { short: 'Anne, baba, amca, hala, teyze', h1: 'Arapçada aile', title: 'Arapça aile dersi: anne, baba, akrabalar ve alıştırmalar', guide: 'arapca-aile' },
  harfcer: { short: '-de, -den, -e, ile, için', h1: 'Arapça harf-i cerler', title: 'Arapça harf-i cerler: tablo, anlamları, örnek cümleler', terms: 'câr ve mecrur' },
  evim: { short: 'Odalar, eşyalar; var ve yok', h1: 'Arapça ev ve odalar', title: 'Arapça evin bölümleri ve ev eşyaları: kelime ve cümleler' },
  okulda: { short: 'Sınıf eşyaları; yaz, oku, dinle', h1: 'Arapça okul ve sınıf eşyaları', title: 'Arapça okul ve sınıf eşyaları, öğretmenin emirleri' },
  yemek: { short: 'Sipariş ver, fiyatını sor', h1: 'Arapça yemek ve alışveriş', title: 'Arapça yemek ve alışveriş dersi: sipariş, fiyat sorma', guide: 'arapca-yiyecek-icecek' },
  sehirde: { short: 'Nerede? Sağda, solda, ileride', h1: 'Arapça şehir ve yol tarifi', title: 'Arapça yol tarifi ve şehirdeki yerler: kelime ve cümleler' },
  vucut: { short: 'Başım ağrıyor: doktorda konuş', h1: 'Arapça vücut ve sağlık', title: 'Arapça vücut organları ve doktorda konuşma' },
  giyim: { short: 'Beyaz bir gömlek giyiyorum', h1: 'Arapça kıyafetler', title: 'Arapça kıyafetler: giysi adları ve mağazada konuşma' },
  hava: { short: 'Bugün hava soğuk; dört mevsim', h1: 'Arapça hava durumu ve mevsimler', title: 'Arapça hava durumu ve mevsimler: kelimeler, cümleler' },
  meslekler: { short: 'Ne iş yapıyorsun?', h1: 'Arapça meslekler', title: 'Arapça meslekler: meslek adları, okunuşları ve cümleler' },
  sifatlar: { short: 'Büyük ev, daha büyük, en büyük', h1: 'Arapça sıfatlar', title: 'Arapça sıfatlar ve sıfat tamlaması: uyum kuralları', guide: 'arapca-eril-disil', terms: 'sıfat ve mevsuf, ism-i tafdil (daha, en)' },
  sayilar: { short: 'Sıfırdan bine; birinci, ikinci', h1: 'Arapça sayılar', title: 'Arapça sayılar dersi: sesli anlatım ve alıştırmalar', guide: 'arapca-sayilar', terms: 'aded ve ma\'dud' },
  fiiller: { short: 'Kök nedir, zamanlar nasıl kurulur', h1: 'Arapça fiiller', title: 'Arapça fiiller: kök, geçmiş, şimdiki ve gelecek zaman', guide: 'arapca-kok-sistemi', terms: 'mazi, muzari ve istikbal' },
  'mazi-cekimi': { short: 'Yazdım, yazdın, yazdılar', h1: 'Arapça geçmiş zaman (mazi) çekimi', title: 'Arapça geçmiş zaman dersi: mazi çekimi alıştırmaları', guide: 'arapca-gecmis-zaman', terms: 'fiil-i mazi, 14 siga' },
  'muzari-cekimi': { short: 'Yazıyorum, yazıyorsun, yazıyorlar', h1: 'Arapça şimdiki zaman (muzari) çekimi', title: 'Arapça şimdiki zaman dersi: muzari çekimi alıştırmaları', guide: 'arapca-simdiki-zaman', terms: 'fiil-i muzari, 14 siga' },
  olumsuzluk: { short: 'Yazmadı, yazmıyor, yazmayacak', h1: 'Arapçada olumsuz cümle', title: 'Arapçada olumsuz cümle: mâ, lâ, lem, len ve leyse', terms: 'nefy' },
  emir: { short: 'Yaz! Otur! Geç kalma!', h1: 'Arapçada emir ve yasaklama', title: 'Arapçada emir ve yasaklama (nehiy): kurallar, örnekler', terms: 'emir ve nehiy' },
  cogullar: { short: 'İki kitap, kitaplar, öğretmenler', h1: 'Arapçada ikil ve çoğul', title: 'Arapçada ikil ve çoğul: düzenli ve kırık çoğullar', terms: 'tesniye, cem\'-i müzekker ve müennes sâlim, cem\'-i mükesser' },
  kane: { short: 'Hava sıcaktı, öğrenciydim', h1: 'Kâne ve kardeşleri', title: 'Kâne ve kardeşleri: Arapçada anlamı, çekimi, örnekler', terms: 'nâkıs fiiller' },
  inne: { short: 'Şüphesiz, sanki, keşke, umarım', h1: 'İnne ve kardeşleri', title: 'İnne ve kardeşleri: Arapçada anlamları ve örnekler', terms: 'fiile benzeyen harfler' },
  'mezid-1': { short: 'Bildi, öğretti: harf ekle, anlam değişsin', h1: 'Arapça fiil kalıpları 1: Tef\'îl, Müfâale, İf\'âl', title: 'Mezid fiiller: tef\'îl, müfâale ve if\'âl bâbları', guide: 'arapca-kok-sistemi', terms: 'mezid fiil bâbları' },
  'mezid-2': { short: 'Beş kalıp daha: öğrendi, kırıldı', h1: 'Arapça fiil kalıpları 2: Tefa\'ul\'den İstif\'âl\'e', title: 'Mezid fiiller: tefa\'ul, tefâ\'ul, infiâl, iftiâl, istif\'âl', guide: 'arapca-kok-sistemi', terms: 'mezid fiil bâbları' },
  masdar: { short: 'Okumak, yüzmek, öğrenmek', h1: 'Arapçada masdar', title: 'Arapçada masdar: kalıpları, kuralları ve örnekler' },
  'ism-i-fail': { short: 'Yazan, yazılmış, yazı yeri', h1: 'Arapçada ism-i fail, ism-i meful ve yer ismi', title: 'İsm-i fail ve ism-i meful: Arapça kalıpları, örnekler', terms: 'ism-i mekân' },
  'ism-i-mevsul': { short: 'Okuduğum kitap, gelen adam', h1: 'Arapçada ism-i mevsul', title: 'Arapça ism-i mevsul: ellezî, elletî, ellezîne', terms: 'sıla cümlesi ve âid zamiri' },
  sart: { short: 'Çalışırsan başarırsın', h1: 'Arapçada şart cümlesi', title: 'Arapçada şart cümlesi: in, izâ ve lev ile örnekler', terms: 'şart ve cevap (ceza) cümlesi' },
  mechul: { short: 'Ders yazıldı, denir, doğdum', h1: 'Arapçada edilgen (meçhul) fiil', title: 'Arapçada meçhul (edilgen) fiil: yapılışı ve örnekler', terms: 'meçhul fiil ve nâib-i fâil' },
  'nasb-cezm': { short: 'Yazmak için, yazmayacak, yazmadı', h1: 'Arapçada muzarinin nasbı ve cezmi', title: 'Muzarinin nasbı ve cezmi: en, len, key, lem ve örnekler', terms: 'merfu, mansub ve meczum muzari' },
  'hal-temyiz': { short: 'Koşarak geldi, yirmi öğrenci', h1: 'Arapçada hal ve temyiz', title: 'Arapçada hal ve temyiz: farkları ve örnekler' },
  irab: { short: 'Kelimenin sonu neden değişir', h1: 'Arapçada i\'rab', title: 'Arapçada i\'rab: merfu, mansub, mecrur ve alametleri', terms: 'ref\', nasb ve cer alametleri' },
  'gayri-munsarif': { short: 'Ahmed, Mekke: sonu esre almayanlar', h1: 'Arapçada gayri munsarif isimler', title: 'Gayri munsarif isimler: Arapçada tenvin almayan kelimeler' },
  'sayi-kurallari': { short: 'Üç kitap, on beş araba', h1: 'Arapça sayı kuralları', title: 'Arapça sayı kuralları: sayı ve sayılanın uyumu', guide: 'arapca-sayilar', terms: 'aded ve ma\'dud uyumu' },
  istisna: { short: 'Ali hariç herkes geçti', h1: 'Arapçada istisna', title: 'Arapçada istisna: illâ, gayr ve sivâ ile “-den başka”', terms: 'müstesna ve müstesna minh' },
  nida: { short: 'Ey Ahmet! Ey insanlar!', h1: 'Arapçada nida (seslenme)', title: 'Arapçada nida ve münada: yâ ile seslenme', terms: 'nida harfi ve münâdâ' },
  'haber-dili': { short: 'Gazete kalıplarını oku', h1: 'Arapça haber dili', title: 'Arapça haber dili: gazete ve haber metni kalıpları' }
};

export const topicSeo = (t: { id: string; name: string }): TopicSeo => T[t.id] ?? { h1: t.name, title: `${t.name}: Arapça konu anlatımı` };

/** Sınama için: tanımlı ders adresleri */
export const TOPIC_SEO_IDS = Object.keys(T);
