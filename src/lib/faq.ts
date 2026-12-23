/* Sık sorulan sorular: ana sayfada ve seviye testinde gösterilir, Google ve yapay zekâ asistanları için FAQPage verisi olarak da yazılır.
   Cevaplar kısa, doğrudan ve sitenin bugün sunduklarıyla birebir aynı olmalı. */

export type Faq = { q: string; a: string; href?: string; link?: string };

export const HOME_FAQ: Faq[] = [
  { q: 'ArapcaOgren ücretsiz mi?', a: 'Evet. Bütün dersler, alıştırmalar, okuma metinleri, sözlük ve seviye testi ücretsizdir. Üyelik gerekmez; hesap açarsan ilerlemen her cihazda seninle olur.' },
  { q: 'Arapça harfleri bilmeden başlayabilir miyim?', a: 'Evet. Alfabe sayfasında 28 harfi, harflerin kelimedeki biçimlerini ve harekeleri öğrenir, harfleri dinler ve çizerek yazarsın. Harfleri okuyabildiğinde Başlangıç seviyesinin ilk dersine geçebilirsin.', href: '/alfabe', link: 'Arap alfabesine git' },
  { q: 'Hangi seviyeden başlamalıyım?', a: 'Seviye testini çöz: 20 soru, yaklaşık 5 dakika. Test, Başlangıç (A1), Temel (A2), Orta (B1) ve İleri (B2) seviyelerinden hangisinden başlaman gerektiğini söyler ve o seviyenin derslerini açar.', href: '/seviye-testi', link: 'Seviye testini çöz' },
  { q: 'Sitede hangi Arapça öğretiliyor?', a: 'Fusha, yani Modern Standart Arapça: kitapların, haberlerin ve resmî yazının dili. Günlük selamlaşmalar ve sık kullanılan kalıplar da derslerde ve sözlükte var.' },
  { q: 'Bir ders nasıl çalışılır?', a: 'Önce Türkçe konu anlatımını oku, örnek cümleleri Türkçe ve İngilizce karşılıklarıyla incele. Sonra kelime kartları, eşleştirme, boşluk doldurma ve dinleme etkinliklerini çöz. En sonda konu testinde yüzde 70 ve üstünü al; yanlış yaptığın sorular Hatalarım sayfasında toplanır.' },
  { q: 'Bir ders ne kadar sürer?', a: 'Her dersin sayfasında tahmini süresi yazar; okuma ve etkinliklerle birlikte çoğu ders 30 ile 60 dakika arasındadır. Bir dersi tek oturumda bitirmen gerekmez, kaldığın yer kaydedilir.' },
  { q: 'Telefonda ya da internetsiz kullanabilir miyim?', a: 'Evet. Site telefona uygundur ve ana ekrana uygulama gibi eklenebilir. Dersleri önceden indirirsen internet olmadan da açabilirsin.' },
  { q: 'Öğretmenler sınıfıyla kullanabilir mi?', a: 'Evet. 5-8. sınıf üniteleri için hazır PDF çalışma kâğıtları var. Canlı yarışmada öğrenciler telefonlarından PIN ile katılır, hesap açmaları gerekmez. Öğretmen sınıf açıp ödev de verebilir ve kimin bitirdiğini görebilir.', href: '/ogretmenler', link: 'Öğretmenler için sayfası' },
  { q: 'Bir derste hata görürsem ne yapmalıyım?', a: 'Ders sayfasındaki "Bu içerikte bir hata mı var?" düğmesiyle bildir. Bildirimler incelenir ve gerekirse ders düzeltilir.' }
];

export const TEST_FAQ: Faq[] = [
  { q: 'Arapça seviye testi kaç soru, ne kadar sürer?', a: 'Dört seviyeden beşer olmak üzere 20 soru; yaklaşık 5 dakika sürer. Ücretsizdir ve kayıt gerektirmez.' },
  { q: 'Seviye testi sonucu neye göre belirlenir?', a: 'Bir seviyenin beş sorusundan en az dördünü doğru cevaplarsan o seviyeyi geçmiş sayılırsın. Sonuç, geçemediğin ilk seviyedir; dört seviyeyi de geçersen sonuç İleri olur.' },
  { q: 'Bilmediğim soruda tahmin yürütmeli miyim?', a: 'Hayır, "Bilmiyorum" seçeneğini kullan. Tahminle doğru gelen cevaplar seni bilmediğin bir seviyeye yerleştirebilir.' },
  { q: 'Seviyeler CEFR ile nasıl eşleşiyor?', a: 'Başlangıç A1, Temel A2, Orta B1, İleri B2 seviyesine karşılık gelir. Bu, sitenin kendi derslerine göre yapılmış bir eşleştirmedir; resmî bir sınav sonucu yerine geçmez.' }
];

/** Google ve yapay zekâ asistanları için FAQPage yapılandırılmış verisi */
export const faqLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
});
