/**
 * Temel, Orta ve İleri seviye okuma metinleri. Veritabanında olmayanları taslak olarak ekler (yönetim panelinden yayına alınır).
 *
 *   npx tsx scripts/new-readings.ts --dry    Doğrular, yazmaz
 *   npx tsx scripts/new-readings.ts          Eksik olanları taslak olarak ekler (var olanlara dokunmaz)
 *
 * Her cümle Arapça metin ve kelime sayısı kadar Türkçe karşılıkla yazılır; betik metni boşluktan bölüp eşleştirir.
 */
import { config } from 'dotenv';
import mysql from 'mysql2/promise';
import { dbConfig } from '../src/db/connection';
import { ReadingZ, firstIssue } from '../src/lib/reading-schema';
import type { Reading, Sentence } from '../src/lib/readings';

config({ path: '.env.local', quiet: true });
config({ quiet: true });

function s(ar: string, gloss: string[], tr: string): Sentence {
  const words = ar.split(' ');
  if (words.length !== gloss.length) throw new Error(`Kelime sayısı tutmuyor (${words.length} / ${gloss.length}): ${ar}`);
  return { w: words.map((w, i) => [w, gloss[i]]), tr };
}

const READINGS: Reading[] = [
  {
    slug: 'gecen-hafta-sonu', title: 'Geçen hafta sonu', ar: 'نِهَايَةُ الْأُسْبُوعِ الْمَاضِي', level: 'Temel', topic: 'mazi-cekimi',
    desc: 'Deniz, top oyunu, hasta bir kardeş ve evde geçen bir pazar: geçmiş zamanla bir hafta sonu.',
    sentences: [
      s('كَانَ الْجَوُّ جَمِيلًا يَوْمَ السَّبْتِ الْمَاضِي.', ['idi', 'hava', 'güzel', 'günü', 'cumartesi', 'geçen'], 'Geçen cumartesi hava güzeldi.'),
      s('ذَهَبْتُ مَعَ أَصْدِقَائِي إِلَى الْبَحْرِ.', ['gittim', 'ile', 'arkadaşlarım', '-e', 'deniz'], 'Arkadaşlarımla denize gittim.'),
      s('سَبَحْنَا كَثِيرًا وَلَعِبْنَا بِالْكُرَةِ.', ['yüzdük', 'çok', 've oynadık', 'topla'], 'Çok yüzdük ve top oynadık.'),
      s('لَمْ يَأْتِ أَخِي مَعَنَا لِأَنَّهُ كَانَ مَرِيضًا.', ['-medi', 'gel', 'kardeşim', 'bizimle', 'çünkü o', 'idi', 'hasta'], 'Kardeşim bizimle gelmedi, çünkü hastaydı.'),
      s('فِي الْمَسَاءِ رَجَعْنَا إِلَى الْبَيْتِ مُتْعَبِينَ.', ['-de', 'akşam', 'döndük', '-e', 'ev', 'yorgun olarak'], 'Akşam eve yorgun döndük.'),
      s('أَكَلْنَا الْعَشَاءَ وَشَاهَدْنَا فِيلْمًا.', ['yedik', 'akşam yemeği', 've izledik', 'bir film'], 'Akşam yemeğini yedik ve bir film izledik.'),
      s('يَوْمَ الْأَحَدِ لَمْ نَخْرُجْ مِنَ الْبَيْتِ.', ['günü', 'pazar', '-medik', 'çık', '-den', 'ev'], 'Pazar günü evden çıkmadık.'),
      s('قَرَأْتُ كِتَابًا وَكَتَبْتُ وَاجِبِي.', ['okudum', 'bir kitap', 've yazdım', 'ödevim'], 'Bir kitap okudum ve ödevimi yazdım.'),
      s('كَانَتْ عُطْلَةً قَصِيرَةً وَلٰكِنَّهَا كَانَتْ جَمِيلَةً.', ['idi', 'tatil', 'kısa', 'ama o', 'idi', 'güzel'], 'Kısa bir tatildi ama güzeldi.')
    ],
    questions: [
      { q: 'Cumartesi nereye gittiler?', options: ['Denize', 'Sinemaya', 'Okula', 'Çarşıya'], a: 'Denize' },
      { q: 'Kardeşi neden gelmedi?', options: ['Hastaydı', 'Ders çalışıyordu', 'Uyuyordu', 'Yolculuktaydı'], a: 'Hastaydı' },
      { q: 'Pazar günü ne yaptı?', options: ['Kitap okudu ve ödev yazdı', 'Denize gitti', 'Futbol oynadı', 'Arkadaşını ziyaret etti'], a: 'Kitap okudu ve ödev yazdı' },
      { q: '"لَمْ نَخْرُجْ" ne demek?', options: ['Çıkmadık', 'Çıkmayacağız', 'Çıkıyoruz', 'Çıktık'], a: 'Çıkmadık' }
    ]
  },
  {
    slug: 'yeni-komsumuz', title: 'Yeni komşumuz', ar: 'جِيرَانُنَا الْجُدُدُ', level: 'Temel', topic: 'cogullar',
    desc: 'Apartmana yeni bir aile taşınıyor: meslekler, çocuklar, iki dil ve bir tabak tatlı.',
    sentences: [
      s('جَاءَتْ إِلَى عِمَارَتِنَا أُسْرَةٌ جَدِيدَةٌ.', ['geldi', '-e', 'apartmanımız', 'bir aile', 'yeni'], 'Apartmanımıza yeni bir aile geldi.'),
      s('الْأَبُ مُهَنْدِسٌ وَالْأُمُّ طَبِيبَةٌ.', ['baba', 'mühendis', 've anne', 'doktor (kadın)'], 'Baba mühendis, anne doktor.'),
      s('عِنْدَهُمَا ثَلَاثَةُ أَوْلَادٍ: وَلَدَانِ وَبِنْتٌ.', ['ikisinin var', 'üç', 'çocuk', 'iki oğlan', 've bir kız'], 'Üç çocukları var: iki oğlan ve bir kız.'),
      s('الْوَلَدَانِ يَدْرُسَانِ فِي مَدْرَسَتِي.', ['iki oğlan', '(ikisi) okuyor', '-de', 'okulum'], 'İki oğlan benim okulumda okuyor.'),
      s('وَالْبِنْتُ صَغِيرَةٌ، لَا تَذْهَبُ إِلَى الْمَدْرَسَةِ.', ['ve kız', 'küçük', '-miyor', 'gid', '-e', 'okul'], 'Kız küçük, okula gitmiyor.'),
      s('هُمْ يَتَكَلَّمُونَ الْعَرَبِيَّةَ وَالتُّرْكِيَّةَ.', ['onlar', 'konuşuyorlar', 'Arapça', 've Türkçe'], 'Arapça ve Türkçe konuşuyorlar.'),
      s('أَمْسِ زُرْنَاهُمْ وَأَخَذْنَا لَهُمْ حَلْوَى.', ['dün', 'onları ziyaret ettik', 've götürdük', 'onlara', 'tatlı'], 'Dün onları ziyaret ettik ve onlara tatlı götürdük.'),
      s('قَالَتْ أُمِّي إِنَّ الْجِيرَانَ مِثْلُ الْأُسْرَةِ.', ['dedi', 'annem', '(ki)', 'komşular', 'gibi', 'aile'], 'Annem komşuların aile gibi olduğunu söyledi.'),
      s('أَتَمَنَّى أَنْ نَكُونَ أَصْدِقَاءَ.', ['umuyorum', '-mayı', 'olalım', 'arkadaş'], 'Arkadaş olmayı umuyorum.')
    ],
    questions: [
      { q: 'Babanın mesleği ne?', options: ['Mühendis', 'Doktor', 'Öğretmen', 'Şoför'], a: 'Mühendis' },
      { q: 'Ailenin kaç çocuğu var?', options: ['Üç', 'İki', 'Dört', 'Bir'], a: 'Üç' },
      { q: 'Hangi dilleri konuşuyorlar?', options: ['Arapça ve Türkçe', 'Yalnızca Arapça', 'İngilizce ve Arapça', 'Yalnızca Türkçe'], a: 'Arapça ve Türkçe' },
      { q: 'Dün komşulara ne götürdüler?', options: ['Tatlı', 'Çiçek', 'Kitap', 'Meyve'], a: 'Tatlı' }
    ]
  },
  {
    slug: 'ammandan-mektup', title: 'Amman\'dan bir mektup', ar: 'رِسَالَةٌ مِنْ عَمَّانَ', level: 'Orta', topic: 'sart',
    desc: 'Arapça öğrenmek için Ürdün\'e giden Ahmed arkadaşına yazıyor: ev sahibi aile, sabırlı hoca ve sokak dili.',
    sentences: [
      s('عَزِيزِي يُوسُفُ،', ['sevgili', 'Yusuf'], 'Sevgili Yusuf,'),
      s('أَكْتُبُ إِلَيْكَ هٰذِهِ الرِّسَالَةَ مِنْ عَمَّانَ.', ['yazıyorum', 'sana', 'bu', 'mektup', '-den', 'Amman'], 'Sana bu mektubu Amman\'dan yazıyorum.'),
      s('وَصَلْتُ إِلَى هُنَا قَبْلَ شَهْرٍ لِدِرَاسَةِ اللُّغَةِ الْعَرَبِيَّةِ.', ['vardım', '-e', 'buraya', 'önce', 'bir ay', 'öğrenmek için', 'dil', 'Arapça'], 'Arapça öğrenmek için bir ay önce buraya geldim.'),
      s('أَسْكُنُ مَعَ أُسْرَةٍ أُرْدُنِيَّةٍ تُعَامِلُنِي كَأَنِّي وَاحِدٌ مِنْهَا.', ['kalıyorum', 'ile', 'bir aile', 'Ürdünlü', 'bana davranıyor', 'sanki ben', 'biri', 'onlardan'], 'Bana sanki onlardan biriymişim gibi davranan Ürdünlü bir aileyle kalıyorum.'),
      s('الْأُسْتَاذُ الَّذِي يُدَرِّسُنَا صَبُورٌ جِدًّا.', ['hoca', 'ki o', 'bize ders veriyor', 'sabırlı', 'çok'], 'Bize ders veren hoca çok sabırlı.'),
      s('فِي الْبِدَايَةِ لَمْ أَكُنْ أَفْهَمُ مَا يَقُولُهُ النَّاسُ فِي الشَّارِعِ.', ['-de', 'başlangıç', '-medi', 'idim', 'anlıyorum', 'şeyi', 'söylüyor onu', 'insanlar', '-de', 'sokak'], 'Başta insanların sokakta söylediklerini anlamıyordum.'),
      s('أَمَّا الْآنَ فَأَفْهَمُ أَكْثَرَ كَلَامِهِمْ.', ['ama', 'şimdi', 'anlıyorum', 'çoğunu', 'konuşmalarının'], 'Ama şimdi konuşmalarının çoğunu anlıyorum.'),
      s('إِذَا جِئْتَ فِي الصَّيْفِ فَسَأُرِيكَ الْمَدِينَةَ.', ['-sa', 'gelir', '-de', 'yaz', 'sana göstereceğim', 'şehir'], 'Yazın gelirsen sana şehri gösteririm.'),
      s('وَلَوْ كَانَ عِنْدِي وَقْتٌ أَكْثَرُ لَكَتَبْتُ رِسَالَةً أَطْوَلَ.', ['ve -saydı', 'olsa', 'bende', 'vakit', 'daha çok', 'yazardım', 'bir mektup', 'daha uzun'], 'Daha çok vaktim olsaydı daha uzun bir mektup yazardım.'),
      s('مَعَ السَّلَامَةِ، صَدِيقُكَ أَحْمَدُ.', ['ile', 'esenlik (hoşça kal)', 'arkadaşın', 'Ahmed'], 'Hoşça kal, arkadaşın Ahmed.')
    ],
    questions: [
      { q: 'Ahmed hangi şehirde?', options: ['Amman', 'Kahire', 'Şam', 'Beyrut'], a: 'Amman' },
      { q: 'Ahmed oraya neden gitti?', options: ['Arapça öğrenmek için', 'Çalışmak için', 'Tatil için', 'Akrabalarını görmek için'], a: 'Arapça öğrenmek için' },
      { q: 'Hoca nasıl biri?', options: ['Çok sabırlı', 'Çok sert', 'Çok genç', 'Çok sessiz'], a: 'Çok sabırlı' },
      { q: 'Yusuf yazın gelirse ne olacak?', options: ['Ahmed ona şehri gösterecek', 'Birlikte ders çalışacaklar', 'Aileyle tanışacak', 'Ahmed dönecek'], a: 'Ahmed ona şehri gösterecek' }
    ]
  },
  {
    slug: 'dil-ogrenmek', title: 'Dil öğrenmek', ar: 'تَعَلُّمُ اللُّغَاتِ', level: 'Orta', topic: 'masdar',
    desc: 'Sabır, okuma, haber dinleme ve hata yapmaktan korkmamak: yeni bir dil öğrenmek üzerine kısa bir yazı.',
    sentences: [
      s('تَعَلُّمُ لُغَةٍ جَدِيدَةٍ لَيْسَ سَهْلًا، لٰكِنَّهُ مُمْتِعٌ.', ['öğrenmek', 'bir dil', 'yeni', 'değil', 'kolay', 'ama o', 'zevkli'], 'Yeni bir dil öğrenmek kolay değil ama zevkli.'),
      s('يَحْتَاجُ الْمُتَعَلِّمُ إِلَى الصَّبْرِ وَالِاسْتِمْرَارِ.', ['ihtiyaç duyar', 'öğrenen', '-e', 'sabır', 've süreklilik'], 'Öğrenen kişi sabra ve sürekliliğe ihtiyaç duyar.'),
      s('مِنْ أَفْضَلِ الطُّرُقِ قِرَاءَةُ الْقِصَصِ الْقَصِيرَةِ.', ['-den', 'en iyi', 'yollar', 'okumak', 'hikâyeler', 'kısa'], 'En iyi yollardan biri kısa hikâyeler okumaktır.'),
      s('وَالِاسْتِمَاعُ إِلَى الْأَخْبَارِ يُسَاعِدُ عَلَى فَهْمِ اللُّغَةِ الْفُصْحَى.', ['ve dinlemek', '-e', 'haberler', 'yardım eder', '-e', 'anlamak', 'dil', 'fasih'], 'Haberleri dinlemek fasih dili anlamaya yardım eder.'),
      s('كَثِيرٌ مِنَ الطُّلَّابِ يَخَافُونَ مِنَ الْكَلَامِ أَمَامَ النَّاسِ.', ['çoğu', '-den', 'öğrenciler', 'korkarlar', '-den', 'konuşmak', 'önünde', 'insanlar'], 'Öğrencilerin çoğu insanların önünde konuşmaktan korkar.'),
      s('وَلٰكِنَّ الْخَطَأَ جُزْءٌ مِنَ التَّعَلُّمِ.', ['ama', 'hata', 'bir parça', '-den', 'öğrenme'], 'Ama hata öğrenmenin bir parçasıdır.'),
      s('مَنْ يَتَكَلَّمْ كُلَّ يَوْمٍ يَتَقَدَّمْ بِسُرْعَةٍ.', ['kim', 'konuşursa', 'her', 'gün', 'ilerler', 'hızla'], 'Her gün konuşan hızla ilerler.'),
      s('وَيُسْتَحْسَنُ أَنْ يَكْتُبَ الطَّالِبُ الْكَلِمَاتِ الْجَدِيدَةَ فِي دَفْتَرٍ.', ['ve iyi olur', '-ması', 'yaz', 'öğrenci', 'kelimeler', 'yeni', '-e', 'bir defter'], 'Öğrencinin yeni kelimeleri bir deftere yazması iyi olur.'),
      s('وَالْأَهَمُّ مِنْ ذٰلِكَ كُلِّهِ حُبُّ اللُّغَةِ.', ['ve en önemlisi', '-den', 'şu', 'hepsi', 'sevmek', 'dil'], 'Bütün bunlardan daha önemlisi dili sevmektir.')
    ],
    questions: [
      { q: 'Yazıya göre dil öğrenmek nasıl?', options: ['Kolay değil ama zevkli', 'Çok kolay', 'Sıkıcı', 'İmkânsız'], a: 'Kolay değil ama zevkli' },
      { q: 'Fasih dili anlamaya ne yardım eder?', options: ['Haber dinlemek', 'Film izlemek', 'Şarkı söylemek', 'Uyumak'], a: 'Haber dinlemek' },
      { q: 'Hata hakkında ne deniyor?', options: ['Öğrenmenin bir parçası', 'Hiç yapılmamalı', 'Utanç vericidir', 'Yalnızca yeni başlayanlar yapar'], a: 'Öğrenmenin bir parçası' },
      { q: 'En önemli şey ne?', options: ['Dili sevmek', 'Çok kelime ezberlemek', 'Pahalı kitaplar almak', 'Yurt dışına gitmek'], a: 'Dili sevmek' }
    ]
  },
  {
    slug: 'yeni-kutuphane-haberi', title: 'Haber: Şehre yeni kütüphane', ar: 'خَبَرٌ: مَكْتَبَةٌ جَدِيدَةٌ فِي الْمَدِينَةِ', level: 'İleri', topic: 'haber-dili',
    desc: 'Gazete dilinde kısa bir haber: açılış, kitap sayısı, ücretsiz giriş ve sakinlerin tepkisi.',
    sentences: [
      s('اِفْتَتَحَ رَئِيسُ الْبَلَدِيَّةِ أَمْسِ أَكْبَرَ مَكْتَبَةٍ عَامَّةٍ فِي الْمَدِينَةِ.', ['açtı', 'başkanı', 'belediye', 'dün', 'en büyük', 'kütüphane', 'genel (halk)', '-de', 'şehir'], 'Belediye başkanı dün şehrin en büyük halk kütüphanesini açtı.'),
      s('وَتَضُمُّ الْمَكْتَبَةُ أَكْثَرَ مِنْ مِئَةِ أَلْفِ كِتَابٍ بِلُغَاتٍ مُخْتَلِفَةٍ.', ['ve içeriyor', 'kütüphane', 'fazla', '-den', 'yüz', 'bin', 'kitap', 'dillerde', 'farklı'], 'Kütüphanede farklı dillerde yüz binden fazla kitap bulunuyor.'),
      s('وَقَالَ رَئِيسُ الْبَلَدِيَّةِ فِي كَلِمَتِهِ إِنَّ الْمَشْرُوعَ اسْتَغْرَقَ ثَلَاثَ سَنَوَاتٍ.', ['ve dedi', 'başkanı', 'belediye', '-de', 'konuşması', '(ki)', 'proje', 'sürdü', 'üç', 'yıl'], 'Başkan konuşmasında projenin üç yıl sürdüğünü söyledi.'),
      s('وَأَشَارَ إِلَى أَنَّ الْمَكْتَبَةَ سَتَكُونُ مَفْتُوحَةً لِلْجَمِيعِ مَجَّانًا.', ['ve işaret etti', '-e', '-dığı', 'kütüphane', 'olacak', 'açık', 'herkese', 'ücretsiz'], 'Kütüphanenin herkese ücretsiz açık olacağını belirtti.'),
      s('وَيُذْكَرُ أَنَّهُ تَمَّ تَخْصِيصُ قَاعَةٍ لِلْأَطْفَالِ وَأُخْرَى لِلْبَاحِثِينَ.', ['ve belirtilir', 'ki', 'gerçekleşti', 'ayrılması', 'bir salon', 'çocuklar için', 've bir diğeri', 'araştırmacılar için'], 'Çocuklar için bir salon, araştırmacılar için de bir başka salon ayrıldığı belirtiliyor.'),
      s('وَوَفْقًا لِإِدَارَةِ الْمَكْتَبَةِ، سَتُقَامُ فِيهَا نَدَوَاتٌ أُسْبُوعِيَّةٌ.', ['ve göre', 'yönetimine', 'kütüphane', 'düzenlenecek', 'orada', 'seminerler', 'haftalık'], 'Kütüphane yönetimine göre burada haftalık seminerler düzenlenecek.'),
      s('مِنْ جِهَةٍ أُخْرَى، أَعْرَبَ عَدَدٌ مِنَ السُّكَّانِ عَنْ سَعَادَتِهِمْ بِهٰذَا الْمَشْرُوعِ.', ['-den', 'taraf', 'öbür (öte yandan)', 'dile getirdi', 'bir kısmı', '-den', 'sakinler', '-den', 'mutlulukları', 'bu', 'proje'], 'Öte yandan bazı sakinler bu projeden duydukları memnuniyeti dile getirdi.'),
      s('وَقَالَتْ إِحْدَى الطَّالِبَاتِ إِنَّهُ لَمْ يَكُنْ فِي حَيِّهَا مَكَانٌ هَادِئٌ لِلدِّرَاسَةِ.', ['ve dedi', 'biri', 'kız öğrenciler', 'ki', '-medi', 'ol', '-de', 'mahallesi', 'bir yer', 'sakin', 'ders çalışmak için'], 'Bir kız öğrenci, mahallesinde ders çalışmak için sakin bir yer olmadığını söyledi.')
    ],
    questions: [
      { q: 'Kütüphaneyi kim açtı?', options: ['Belediye başkanı', 'Eğitim bakanı', 'Bir yazar', 'Üniversite rektörü'], a: 'Belediye başkanı' },
      { q: 'Kütüphanede kaç kitap var?', options: ['Yüz binden fazla', 'On bin', 'Bir milyon', 'Bin'], a: 'Yüz binden fazla' },
      { q: 'Proje ne kadar sürdü?', options: ['Üç yıl', 'Bir yıl', 'On yıl', 'Altı ay'], a: 'Üç yıl' },
      { q: '"تَمَّ تَخْصِيصُ" ne demek?', options: ['ayrıldı', 'satıldı', 'kapatıldı', 'ertelendi'], a: 'ayrıldı' }
    ]
  },
  {
    slug: 'ibn-battuta', title: 'İbn Battuta', ar: 'ابْنُ بَطُّوطَةَ', level: 'İleri', topic: 'gayri-munsarif',
    desc: 'Tanca\'dan Çin\'e: hac için yola çıkıp yaklaşık otuz yıl dolaşan ünlü seyyahın hikâyesi.',
    sentences: [
      s('وُلِدَ ابْنُ بَطُّوطَةَ فِي مَدِينَةِ طَنْجَةَ بِالْمَغْرِبِ سَنَةَ أَلْفٍ وَثَلَاثِمِئَةٍ وَأَرْبَعٍ.', ['doğdu', 'İbn', 'Battuta', '-de', 'şehri', 'Tanca', 'Fas\'ta', 'yılı', 'bin', 've üç yüz', 've dört'], 'İbn Battuta 1304 yılında Fas\'ın Tanca şehrinde doğdu.'),
      s('وَعِنْدَمَا كَانَ عُمْرُهُ وَاحِدًا وَعِشْرِينَ عَامًا خَرَجَ لِأَدَاءِ فَرِيضَةِ الْحَجِّ.', ['ve -dığında', 'idi', 'yaşı', 'bir', 've yirmi', 'yıl', 'çıktı', 'yerine getirmek için', 'farizası', 'hac'], 'Yirmi bir yaşındayken hac farizasını yerine getirmek için yola çıktı.'),
      s('لَمْ يَكُنْ يَعْلَمُ أَنَّ رِحْلَتَهُ سَتَسْتَمِرُّ نَحْوَ ثَلَاثِينَ سَنَةً.', ['-medi', 'idi', 'bil', '-dığını', 'yolculuğu', 'sürecek', 'yaklaşık', 'otuz', 'yıl'], 'Yolculuğunun yaklaşık otuz yıl süreceğini bilmiyordu.'),
      s('زَارَ مِصْرَ وَالشَّامَ وَالْعِرَاقَ، ثُمَّ وَصَلَ إِلَى الْهِنْدِ وَالصِّينِ.', ['ziyaret etti', 'Mısır', 've Şam', 've Irak', 'sonra', 'ulaştı', '-e', 'Hindistan', 've Çin'], 'Mısır\'ı, Şam\'ı ve Irak\'ı ziyaret etti, sonra Hindistan\'a ve Çin\'e ulaştı.'),
      s('وَمَرَّ بِالْأَنَاضُولِ، وَالْتَقَى فِي بُورْصَةَ بِالسُّلْطَانِ أُورْخَانَ.', ['ve geçti', 'Anadolu\'dan', 've buluştu', '-de', 'Bursa', 'sultan ile', 'Orhan'], 'Anadolu\'dan geçti ve Bursa\'da Sultan Orhan ile görüştü.'),
      s('وَيُقَالُ إِنَّهُ قَطَعَ أَكْثَرَ مِنْ مِئَةِ أَلْفِ كِيلُومِتْرٍ.', ['ve denir', 'ki o', 'katetti', 'fazla', '-den', 'yüz', 'bin', 'kilometre'], 'Yüz bin kilometreden fazla yol katettiği söylenir.'),
      s('بَعْدَ عَوْدَتِهِ إِلَى الْمَغْرِبِ أَمْلَى قِصَّةَ رِحْلَاتِهِ عَلَى كَاتِبٍ اسْمُهُ ابْنُ جُزَيٍّ.', ['sonra', 'dönüşü', '-e', 'Fas', 'yazdırdı', 'hikâyesini', 'yolculuklarının', '-e', 'bir kâtip', 'adı', 'İbn', 'Cüzey'], 'Fas\'a döndükten sonra yolculuklarının hikâyesini İbn Cüzey adında bir kâtibe yazdırdı.'),
      s('وَأَصْبَحَ هٰذَا الْكِتَابُ مِنْ أَهَمِّ مَصَادِرِ التَّارِيخِ وَالْجُغْرَافِيَا.', ['ve oldu', 'bu', 'kitap', '-den', 'en önemli', 'kaynakları', 'tarih', 've coğrafya'], 'Bu kitap tarih ve coğrafyanın en önemli kaynaklarından biri oldu.')
    ],
    questions: [
      { q: 'İbn Battuta nerede doğdu?', options: ['Tanca', 'Kahire', 'Bağdat', 'Bursa'], a: 'Tanca' },
      { q: 'Yola ilk neden çıktı?', options: ['Hac için', 'Ticaret için', 'Savaş için', 'Eğitim için'], a: 'Hac için' },
      { q: 'Bursa\'da kiminle görüştü?', options: ['Sultan Orhan', 'İbn Cüzey', 'Mısır sultanı', 'Çin imparatoru'], a: 'Sultan Orhan' },
      { q: 'Yolculuklarını kime yazdırdı?', options: ['İbn Cüzey', 'Sultan Orhan', 'Oğluna', 'Kimseye'], a: 'İbn Cüzey' }
    ]
  }
];

const dry = process.argv.includes('--dry');

async function main() {
  for (const r of READINGS) {
    const v = ReadingZ.safeParse(r);
    if (!v.success) throw new Error(`${r.slug}: ${firstIssue(v.error)}`);
    const bad = JSON.stringify(r).match(/[—–“”…]/g);
    if (bad) throw new Error(`${r.slug}: yasak karakter ${bad.join('')}`);
  }
  if (dry) { for (const r of READINGS) console.log(`Geçerli: ${r.level} / ${r.title} (${r.sentences.length} cümle, ${r.questions.length} soru)`); return; }
  const c = await mysql.createConnection(dbConfig());
  try {
    const [have] = await c.query<mysql.RowDataPacket[]>('SELECT slug FROM readings');
    const [[{ max }]] = await c.query<mysql.RowDataPacket[]>('SELECT COALESCE(MAX(position), 0) AS max FROM readings');
    let pos = Number(max);
    const known = new Set(have.map((x) => x.slug as string));
    for (const r of READINGS) {
      if (known.has(r.slug)) { console.log(`Atlandı (zaten var): ${r.title}`); continue; }
      await c.query('INSERT INTO readings SET ?', [{
        slug: r.slug, position: ++pos, title: r.title, ar: r.ar, level: r.level, topic: r.topic, description: r.desc,
        sentences: JSON.stringify(r.sentences), questions: JSON.stringify(r.questions), published: 0, ai: 0
      }]);
      console.log(`Eklendi (taslak): ${r.level} / ${r.title}`);
    }
  } finally {
    await c.end();
  }
}
main().catch((e) => { console.error(e.message || e); process.exit(1); });
