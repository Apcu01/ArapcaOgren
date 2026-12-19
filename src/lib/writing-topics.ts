/* Yazı atölyesi: hazır yazı konuları (sınavlarda en sık verilenler). Tarayıcı ve sunucu ortak kullanır.
   hints: kelime bankası için konu ipuçları (sözlükteki konu adları ve anlamlarla eşleşir, bkz. context.ts) */
export type WritingTopic = { id: string; title: string; ar: string; task: string; hints: string };

export const WRITING_TOPICS: WritingTopic[] = [
  { id: 'kendim', title: 'Kendini tanıt', ar: 'التَّعْرِيفُ بِالنَّفْسِ', task: 'Adını, yaşını, nereli olduğunu, ne iş yaptığını ya da okuduğunu ve neleri sevdiğini anlat.', hints: 'tanışma selam isim yaş meslek ülke şehir aile' },
  { id: 'ailem', title: 'Ailem', ar: 'أُسْرَتِي', task: 'Ailendeki kişileri tanıt: kaç kişisiniz, adları, meslekleri, nasıl insanlar.', hints: 'aile anne baba kardeş insan meslek sıfat' },
  { id: 'evim', title: 'Evim', ar: 'بَيْتِي', task: 'Evini anlat: nerede, kaç odası var, odalarda neler var, en sevdiğin oda hangisi.', hints: 'ev oda eşya mutfak mobilya' },
  { id: 'okulum', title: 'Okulum', ar: 'مَدْرَسَتِي', task: 'Okulunu ya da sınıfını anlat: dersler, öğretmenler, arkadaşlar, okulda bir gün.', hints: 'okul sınıf ders öğretmen öğrenci eğitim' },
  { id: 'gunum', title: 'Bir günüm', ar: 'يَوْمِي', task: 'Sabahtan akşama bir gününü anlat: saat kaçta kalkarsın, neler yaparsın.', hints: 'günlük zaman saat sabah akşam fiil kalıp' },
  { id: 'arkadasim', title: 'Arkadaşım', ar: 'صَدِيقِي', task: 'En yakın arkadaşını anlat: nasıl tanıştınız, nasıl biri, birlikte neler yaparsınız.', hints: 'arkadaş insan sıfat duygu' },
  { id: 'sehrim', title: 'Şehrim', ar: 'مَدِينَتِي', task: 'Yaşadığın şehri anlat: nerede, nesi meşhur, nereleri gezilir, ulaşım nasıl.', hints: 'şehir ulaşım yer bina' },
  { id: 'tatil', title: 'Tatilim', ar: 'عُطْلَتِي', task: 'Bir tatilini anlat: nereye gittin, kiminle, neler yaptın, nasıldı.', hints: 'tatil seyahat yaz deniz spor hava' },
  { id: 'hobi', title: 'Hobilerim', ar: 'هِوَايَاتِي', task: 'Boş zamanlarında neler yaptığını, hangi sporları ve oyunları sevdiğini anlat.', hints: 'spor oyun hobi boş zaman' },
  { id: 'yemek', title: 'En sevdiğim yemek', ar: 'طَعَامِي المُفَضَّلُ', task: 'Sevdiğin yemekleri, kahvaltını ve bir lokantada sipariş verişini anlat.', hints: 'yemek yiyecek içecek mutfak lokanta' },
  { id: 'hava', title: 'Mevsimler ve hava', ar: 'الفُصُولُ وَالطَّقْسُ', task: 'Mevsimleri ve havayı anlat: en sevdiğin mevsim hangisi, neden.', hints: 'hava doğa mevsim' },
  { id: 'alisveris', title: 'Alışveriş', ar: 'التَّسَوُّقُ', task: 'Bir alışverişini anlat: nereye gittin, ne aldın, fiyatı neydi.', hints: 'alışveriş para çarşı pazar giyim' },
  { id: 'saglik', title: 'Sağlık', ar: 'الصِّحَّةُ', task: 'Hastalandığın bir günü ya da sağlıklı yaşamak için neler yaptığını anlat.', hints: 'sağlık hastane doktor vücut' }
];
export const writingTopic = (id: string) => WRITING_TOPICS.find((t) => t.id === id);

/** Yazı süreleri (dakika; 0 süresiz) */
export const WRITING_TIMES = [0, 10, 20, 30, 45];
/** Metnin en uzun hâli (karakter) */
export const WRITING_MAX = 3000;
/** Kendi konusunun en uzun hâli */
export const WRITING_TOPIC_MAX = 120;
