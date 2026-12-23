/* Ders sayfalarının (/konu/...) arama başlığı ve sayfa başlığı. Derslerin menüdeki ve kartlardaki kısa adı ("Renkler") değişmez;
   aramada ise "arapça renkler" yazıldığı için sayfa başlığında "Arapça" geçer. Panelden eklenen yeni ders burada yoksa kısa adıyla görünür.
   guide: aynı konunun rehber yazısı. Konu özetini ve tablosunu arayan oraya, alıştırma isteyen derse gider; ikisi birbirine bağlanır.
   terms: konunun okul ve medrese kitaplarındaki adı; sitedeki sade adı bilmeyen de dersi bulabilsin. */
type TopicSeo = { title: string; h1: string; guide?: string; terms?: string };

const T: Record<string, TopicSeo> = {
  belirlilik: { h1: 'Arapçada belirlilik ve isim tamlaması', title: 'Arapça isim tamlaması ve el takısı: kurallar, örnekler', terms: 'marife ve nekre, harf-i tarif, izafet (muzaf ve muzafun ileyh)' },
  kelime: { h1: 'Arapçada kelime ve cümle türleri', title: 'Arapçada isim, fiil, harf; isim ve fiil cümlesi', guide: 'arapca-isim-cumlesi', terms: 'mübteda ve haber; fiil, fâil ve mef\'ul' },
  zamirler: { h1: 'Arapça zamirler', title: 'Arapça zamirler dersi: sesli anlatım ve alıştırmalar', guide: 'arapca-zamirler', terms: 'munfasıl (ayrı) zamirler ve ism-i işaretler' },
  iyelik: { h1: 'Arapça iyelik ekleri', title: 'Arapça iyelik ekleri: kitabım, kitabın (bitişik zamirler)', guide: 'arapca-zamirler', terms: 'muttasıl (bitişik) zamirler' },
  soru: { h1: 'Arapça soru kelimeleri', title: 'Arapça soru kelimeleri dersi: anlatım ve alıştırmalar', guide: 'arapca-soru-kelimeleri', terms: 'istifham (soru) edatları' },
  renkler: { h1: 'Arapça renkler', title: 'Arapça renkler dersi: sesli anlatım ve alıştırmalar', guide: 'arapca-renkler' },
  saatler: { h1: 'Arapça saatler', title: 'Arapça saatler dersi: saat sorma ve söyleme alıştırmaları', guide: 'arapca-saat' },
  gunler: { h1: 'Arapça günler ve aylar', title: 'Arapça günler ve aylar dersi: anlatım ve alıştırmalar', guide: 'arapca-gunler-aylar' },
  aile: { h1: 'Arapçada aile', title: 'Arapça aile dersi: anne, baba, akrabalar ve alıştırmalar', guide: 'arapca-aile' },
  harfcer: { h1: 'Arapça harf-i cerler', title: 'Arapça harf-i cerler: tablo, anlamları, örnek cümleler', terms: 'câr ve mecrur' },
  evim: { h1: 'Arapça ev ve odalar', title: 'Arapça evin bölümleri ve ev eşyaları: kelime ve cümleler' },
  okulda: { h1: 'Arapça okul ve sınıf eşyaları', title: 'Arapça okul ve sınıf eşyaları, öğretmenin emirleri' },
  yemek: { h1: 'Arapça yemek ve alışveriş', title: 'Arapça yemek ve alışveriş dersi: sipariş, fiyat sorma', guide: 'arapca-yiyecek-icecek' },
  sehirde: { h1: 'Arapça şehir ve yol tarifi', title: 'Arapça yol tarifi ve şehirdeki yerler: kelime ve cümleler' },
  vucut: { h1: 'Arapça vücut ve sağlık', title: 'Arapça vücut organları ve doktorda konuşma' },
  giyim: { h1: 'Arapça kıyafetler', title: 'Arapça kıyafetler: giysi adları ve mağazada konuşma' },
  hava: { h1: 'Arapça hava durumu ve mevsimler', title: 'Arapça hava durumu ve mevsimler: kelimeler, cümleler' },
  meslekler: { h1: 'Arapça meslekler', title: 'Arapça meslekler: meslek adları, okunuşları ve cümleler' },
  sifatlar: { h1: 'Arapça sıfatlar', title: 'Arapça sıfatlar ve sıfat tamlaması: uyum kuralları', guide: 'arapca-eril-disil', terms: 'sıfat ve mevsuf, ism-i tafdil (daha, en)' },
  sayilar: { h1: 'Arapça sayılar', title: 'Arapça sayılar dersi: sesli anlatım ve alıştırmalar', guide: 'arapca-sayilar', terms: 'aded ve ma\'dud' },
  fiiller: { h1: 'Arapça fiiller', title: 'Arapça fiiller: kök, geçmiş, şimdiki ve gelecek zaman', guide: 'arapca-kok-sistemi', terms: 'mazi, muzari ve istikbal' },
  'mazi-cekimi': { h1: 'Arapça geçmiş zaman (mazi) çekimi', title: 'Arapça geçmiş zaman dersi: mazi çekimi alıştırmaları', guide: 'arapca-gecmis-zaman', terms: 'fiil-i mazi, 14 siga' },
  'muzari-cekimi': { h1: 'Arapça şimdiki zaman (muzari) çekimi', title: 'Arapça şimdiki zaman dersi: muzari çekimi alıştırmaları', guide: 'arapca-simdiki-zaman', terms: 'fiil-i muzari, 14 siga' },
  olumsuzluk: { h1: 'Arapçada olumsuz cümle', title: 'Arapçada olumsuz cümle: mâ, lâ, lem, len ve leyse', terms: 'nefy' },
  emir: { h1: 'Arapçada emir ve yasaklama', title: 'Arapçada emir ve yasaklama (nehiy): kurallar, örnekler', terms: 'emir ve nehiy' },
  cogullar: { h1: 'Arapçada ikil ve çoğul', title: 'Arapçada ikil ve çoğul: düzenli ve kırık çoğullar', terms: 'tesniye, cem\'-i müzekker ve müennes sâlim, cem\'-i mükesser' },
  kane: { h1: 'Kâne ve kardeşleri', title: 'Kâne ve kardeşleri: Arapçada anlamı, çekimi, örnekler', terms: 'nâkıs fiiller' },
  inne: { h1: 'İnne ve kardeşleri', title: 'İnne ve kardeşleri: Arapçada anlamları ve örnekler', terms: 'fiile benzeyen harfler' },
  'mezid-1': { h1: 'Arapça fiil kalıpları 1: Tef\'îl, Müfâale, İf\'âl', title: 'Mezid fiiller: tef\'îl, müfâale ve if\'âl bâbları', guide: 'arapca-kok-sistemi', terms: 'mezid fiil bâbları' },
  'mezid-2': { h1: 'Arapça fiil kalıpları 2: Tefa\'ul\'den İstif\'âl\'e', title: 'Mezid fiiller: tefa\'ul, tefâ\'ul, infiâl, iftiâl, istif\'âl', guide: 'arapca-kok-sistemi', terms: 'mezid fiil bâbları' },
  masdar: { h1: 'Arapçada masdar', title: 'Arapçada masdar: kalıpları, kuralları ve örnekler' },
  'ism-i-fail': { h1: 'Arapçada ism-i fail, ism-i meful ve yer ismi', title: 'İsm-i fail ve ism-i meful: Arapça kalıpları, örnekler', terms: 'ism-i mekân' },
  'ism-i-mevsul': { h1: 'Arapçada ism-i mevsul', title: 'Arapça ism-i mevsul: ellezî, elletî, ellezîne', terms: 'sıla cümlesi ve âid zamiri' },
  sart: { h1: 'Arapçada şart cümlesi', title: 'Arapçada şart cümlesi: in, izâ ve lev ile örnekler', terms: 'şart ve cevap (ceza) cümlesi' },
  mechul: { h1: 'Arapçada edilgen (meçhul) fiil', title: 'Arapçada meçhul (edilgen) fiil: yapılışı ve örnekler', terms: 'meçhul fiil ve nâib-i fâil' },
  'nasb-cezm': { h1: 'Arapçada muzarinin nasbı ve cezmi', title: 'Muzarinin nasbı ve cezmi: en, len, key, lem ve örnekler', terms: 'merfu, mansub ve meczum muzari' },
  'hal-temyiz': { h1: 'Arapçada hal ve temyiz', title: 'Arapçada hal ve temyiz: farkları ve örnekler' },
  irab: { h1: 'Arapçada i\'rab', title: 'Arapçada i\'rab: merfu, mansub, mecrur ve alametleri', terms: 'ref\', nasb ve cer alametleri' },
  'gayri-munsarif': { h1: 'Arapçada gayri munsarif isimler', title: 'Gayri munsarif isimler: Arapçada tenvin almayan kelimeler' },
  'sayi-kurallari': { h1: 'Arapça sayı kuralları', title: 'Arapça sayı kuralları: sayı ve sayılanın uyumu', guide: 'arapca-sayilar', terms: 'aded ve ma\'dud uyumu' },
  istisna: { h1: 'Arapçada istisna', title: 'Arapçada istisna: illâ, gayr ve sivâ ile “-den başka”', terms: 'müstesna ve müstesna minh' },
  nida: { h1: 'Arapçada nida (seslenme)', title: 'Arapçada nida ve münada: yâ ile seslenme', terms: 'nida harfi ve münâdâ' },
  'haber-dili': { h1: 'Arapça haber dili', title: 'Arapça haber dili: gazete ve haber metni kalıpları' }
};

export const topicSeo = (t: { id: string; name: string }): TopicSeo => T[t.id] ?? { h1: t.name, title: `${t.name}: Arapça konu anlatımı` };

/** Sınama için: tanımlı ders adresleri */
export const TOPIC_SEO_IDS = Object.keys(T);
