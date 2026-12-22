/* Kısa sureler (/kisa-sureler): kelime kelime anlam.
   Arapça metin Tanzil Projesi'nin sadeleştirilmiş imlâsıdır (tanzil.net, CC BY 3.0); harfi harfine alınmıştır, elle değiştirilmemeli.
   Aralık 2026'da quran.com'un imlâ metniyle karşılaştırıldı. Lisans gereği sayfada kaynak ve bağlantı gösterilir.
   w: her kelimenin kısa anlamı; sayısı ayetteki kelime sayısıyla aynı olmalı (tests/unit/surahs.test.ts). */
export type Verse = { ar: string; tl: string; tr: string; w: string[] };
export type Surah = { slug: string; n: number; name: string; tl: string; mean: string; note: string; verses: Verse[] };

export const BASMALA = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

export const SURAHS: Surah[] = [
 {
  "slug": "fatiha",
  "n": 1,
  "name": "Fâtiha",
  "tl": "el-Fâtiha",
  "mean": "Açılış",
  "note": "Kur'an'ın ilk suresidir ve namazın her rekâtında okunur. İçinde Türkçeye geçmiş çok kelime var: hamd, Rab, âlem, rahmet, din, ibadet (na‘budu ile aynı kökten) ve müstakim.",
  "verses": [
   {
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "tl": "bismillâhi'r-rahmâni'r-rahîm",
    "tr": "Rahmân ve Rahîm olan Allah'ın adıyla.",
    "w": [
     "adıyla",
     "Allah'ın",
     "Rahmân, merhameti sonsuz",
     "Rahîm, çok merhametli"
    ]
   },
   {
    "ar": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    "tl": "el-hamdu lillâhi rabbi'l-‘âlemîn",
    "tr": "Hamd, âlemlerin Rabbi Allah'a aittir.",
    "w": [
     "hamd, övgü",
     "Allah'a aittir",
     "Rabbi",
     "âlemlerin"
    ]
   },
   {
    "ar": "الرَّحْمَٰنِ الرَّحِيمِ",
    "tl": "er-rahmâni'r-rahîm",
    "tr": "O, Rahmân'dır, Rahîm'dir.",
    "w": [
     "Rahmân, merhameti sonsuz",
     "Rahîm, çok merhametli"
    ]
   },
   {
    "ar": "مَالِكِ يَوْمِ الدِّينِ",
    "tl": "mâliki yevmi'd-dîn",
    "tr": "Hesap gününün sahibidir.",
    "w": [
     "sahibi",
     "gününün",
     "hesap, din"
    ]
   },
   {
    "ar": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    "tl": "iyyâke na‘budu ve iyyâke neste‘în",
    "tr": "Yalnız sana kulluk eder, yalnız senden yardım dileriz.",
    "w": [
     "yalnız sana",
     "kulluk ederiz",
     "ve yalnız senden",
     "yardım dileriz"
    ]
   },
   {
    "ar": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "tl": "ihdina's-sırâta'l-mustekîm",
    "tr": "Bizi dosdoğru yola ilet.",
    "w": [
     "bizi ilet",
     "yola",
     "dosdoğru"
    ]
   },
   {
    "ar": "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    "tl": "sırâta'llezîne en‘amte ‘aleyhim ğayri'l-mağdûbi ‘aleyhim ve le'd-dâllîn",
    "tr": "Nimet verdiklerinin yoluna; gazaba uğrayanların ve sapanların yoluna değil.",
    "w": [
     "yoluna",
     "o kimselerin ki",
     "nimet verdin",
     "onlara",
     "dışında, değil",
     "gazaba uğrayanlar",
     "kendilerine",
     "ve değil",
     "sapanlar"
    ]
   }
  ]
 },
 {
  "slug": "kadir",
  "n": 97,
  "name": "Kadir",
  "tl": "el-Kadr",
  "mean": "Kadir, ölçü ve değer",
  "note": "Kur'an'ın Kadir gecesinde indirildiğini anlatır. {{خَيْرٌ مِنْ}} hayrun min \"-den daha hayırlı\" kalıbı Arapçada karşılaştırmanın en sık örneklerindendir.",
  "verses": [
   {
    "ar": "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ",
    "tl": "innâ enzelnâhu fî leyleti'l-kadr",
    "tr": "Biz onu Kadir gecesinde indirdik.",
    "w": [
     "şüphesiz biz",
     "onu indirdik",
     "içinde, -de",
     "gecesi",
     "kadir"
    ]
   },
   {
    "ar": "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ",
    "tl": "ve mâ edrâke mâ leyletu'l-kadr",
    "tr": "Kadir gecesinin ne olduğunu sana ne bildirdi?",
    "w": [
     "ve ne",
     "sana bildirdi",
     "nedir",
     "gecesi",
     "kadir"
    ]
   },
   {
    "ar": "لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ",
    "tl": "leyletu'l-kadri hayrun min elfi şehr",
    "tr": "Kadir gecesi bin aydan hayırlıdır.",
    "w": [
     "gecesi",
     "kadir",
     "daha hayırlıdır",
     "-den",
     "bin",
     "ay"
    ]
   },
   {
    "ar": "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ",
    "tl": "tenezzelu'l-melâiketu ve'r-rûhu fîhâ bi-izni rabbihim min kulli emr",
    "tr": "Melekler ve Ruh o gecede, Rablerinin izniyle her iş için iner.",
    "w": [
     "iner",
     "melekler",
     "ve Ruh (Cebrail)",
     "onda, o gecede",
     "izniyle",
     "Rablerinin",
     "-den, için",
     "her",
     "iş"
    ]
   },
   {
    "ar": "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ",
    "tl": "selâmun hiye hattâ matla‘i'l-fecr",
    "tr": "O gece, tan yeri ağarıncaya kadar esenliktir.",
    "w": [
     "esenlik, selam",
     "o",
     "-e kadar",
     "doğuşu",
     "fecir, tan yeri"
    ]
   }
  ]
 },
 {
  "slug": "asr",
  "n": 103,
  "name": "Asr",
  "tl": "el-‘Asr",
  "mean": "Asır, zaman; ikindi vakti",
  "note": "Üç ayetlik en kısa surelerden biridir. {{إِلَّا}} illâ \"ancak, dışında\" kelimesini [istisna dersinde](/konu/istisna), {{إِنَّ}} inne'yi [inne dersinde](/konu/inne) bulursun.",
  "verses": [
   {
    "ar": "وَالْعَصْرِ",
    "tl": "ve'l-‘asr",
    "tr": "Asra (zamana) andolsun ki,",
    "w": [
     "asra, zamana andolsun"
    ]
   },
   {
    "ar": "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ",
    "tl": "inne'l-insâne lefî husr",
    "tr": "insan gerçekten ziyandadır.",
    "w": [
     "şüphesiz",
     "insan",
     "elbette içindedir",
     "ziyan, kayıp"
    ]
   },
   {
    "ar": "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
    "tl": "illa'llezîne âmenû ve ‘amilu's-sâlihâti ve tevâsav bi'l-hakkı ve tevâsav bi's-sabr",
    "tr": "Ancak iman edip iyi işler yapanlar, birbirlerine hakkı ve sabrı tavsiye edenler başka.",
    "w": [
     "ancak, dışında",
     "o kimseler ki",
     "iman ettiler",
     "ve yaptılar",
     "iyi işler",
     "ve birbirine tavsiye ettiler",
     "hakkı",
     "ve birbirine tavsiye ettiler",
     "sabrı"
    ]
   }
  ]
 },
 {
  "slug": "kevser",
  "n": 108,
  "name": "Kevser",
  "tl": "el-Kevser",
  "mean": "Kevser, bolluk",
  "note": "Kelime sayısı en az olan suredir. {{صَلِّ}} salli \"namaz kıl\" ve {{اِنْحَرْ}} inhar \"kurban kes\" [emir](/konu/emir) çekimleridir.",
  "verses": [
   {
    "ar": "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
    "tl": "innâ a‘taynâke'l-kevser",
    "tr": "Biz sana Kevser'i verdik.",
    "w": [
     "şüphesiz biz",
     "sana verdik",
     "Kevser, bolluk"
    ]
   },
   {
    "ar": "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
    "tl": "fe-salli li-rabbike venhar",
    "tr": "Öyleyse Rabbin için namaz kıl ve kurban kes.",
    "w": [
     "öyleyse namaz kıl",
     "Rabbin için",
     "ve kurban kes"
    ]
   },
   {
    "ar": "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
    "tl": "inne şânieke huve'l-ebter",
    "tr": "Asıl soyu kesik olan, sana kin besleyendir.",
    "w": [
     "şüphesiz",
     "sana kin besleyen",
     "o, odur",
     "soyu, ardı kesik"
    ]
   }
  ]
 },
 {
  "slug": "ihlas",
  "n": 112,
  "name": "İhlâs",
  "tl": "el-İhlâs",
  "mean": "İçtenlik, samimiyet",
  "note": "Allah'ın birliğini anlatır. {{لَمْ}} lem, geniş zamanı geçmişte olumsuz yapar ve fiilin sonunu cezmler: yelidu değil, lem yelid. Ayrıntısı [nasb ve cezm dersinde](/konu/nasb-cezm).",
  "verses": [
   {
    "ar": "قُلْ هُوَ اللَّهُ أَحَدٌ",
    "tl": "kul huvallâhu ehad",
    "tr": "De ki: O Allah birdir.",
    "w": [
     "de ki",
     "O",
     "Allah",
     "bir, tek"
    ]
   },
   {
    "ar": "اللَّهُ الصَّمَدُ",
    "tl": "allâhu's-samed",
    "tr": "Allah Samed'dir: her şey O'na muhtaçtır, O hiçbir şeye muhtaç değildir.",
    "w": [
     "Allah",
     "Samed, kimseye muhtaç olmayan"
    ]
   },
   {
    "ar": "لَمْ يَلِدْ وَلَمْ يُولَدْ",
    "tl": "lem yelid ve lem yûled",
    "tr": "Doğurmamış ve doğurulmamıştır.",
    "w": [
     "olumsuzluk: -medi",
     "doğurdu",
     "ve -medi",
     "doğuruldu"
    ]
   },
   {
    "ar": "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
    "tl": "ve lem yekun lehû kufuven ehad",
    "tr": "Hiçbir şey O'na denk olmamıştır.",
    "w": [
     "ve -medi",
     "oldu",
     "O'na",
     "denk",
     "bir kimse"
    ]
   }
  ]
 },
 {
  "slug": "felak",
  "n": 113,
  "name": "Felak",
  "tl": "el-Felak",
  "mean": "Sabah aydınlığı",
  "note": "Nâs suresiyle birlikte Muavvizeteyn (sığınma sureleri) diye anılır. {{أَعُوذُ بِ}} e‘ûzu bi- \"-e sığınırım\" kalıbını eûzü besmeleden tanıyorsun.",
  "verses": [
   {
    "ar": "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
    "tl": "kul e‘ûzu bi-rabbi'l-felak",
    "tr": "De ki: Sabahın Rabbine sığınırım;",
    "w": [
     "de ki",
     "sığınırım",
     "Rabbine",
     "sabah aydınlığı"
    ]
   },
   {
    "ar": "مِنْ شَرِّ مَا خَلَقَ",
    "tl": "min şerri mâ halak",
    "tr": "yarattıklarının şerrinden,",
    "w": [
     "-den",
     "şerri",
     "şeylerin ki",
     "yarattı"
    ]
   },
   {
    "ar": "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ",
    "tl": "ve min şerri ğâsikın izâ vekab",
    "tr": "çöktüğü zaman karanlığın şerrinden,",
    "w": [
     "ve -den",
     "şerri",
     "karanlık gece",
     "-dığı zaman",
     "çöktü"
    ]
   },
   {
    "ar": "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
    "tl": "ve min şerri'n-neffâsâti fi'l-‘ukad",
    "tr": "düğümlere üfleyenlerin şerrinden",
    "w": [
     "ve -den",
     "şerri",
     "üfleyenler",
     "içine, -e",
     "düğümler"
    ]
   },
   {
    "ar": "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    "tl": "ve min şerri hâsidin izâ hased",
    "tr": "ve haset ettiği zaman hasetçinin şerrinden.",
    "w": [
     "ve -den",
     "şerri",
     "haset eden",
     "-dığı zaman",
     "haset etti"
    ]
   }
  ]
 },
 {
  "slug": "nas",
  "n": 114,
  "name": "Nâs",
  "tl": "en-Nâs",
  "mean": "İnsanlar",
  "note": "Kur'an'ın son suresidir. {{النَّاس}} en-nâs \"insanlar\" kelimesi surede beş kez geçer; belirtme takısının şemsî harfte nasıl okunduğunun iyi bir örneğidir.",
  "verses": [
   {
    "ar": "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
    "tl": "kul e‘ûzu bi-rabbi'n-nâs",
    "tr": "De ki: İnsanların Rabbine sığınırım;",
    "w": [
     "de ki",
     "sığınırım",
     "Rabbine",
     "insanlar"
    ]
   },
   {
    "ar": "مَلِكِ النَّاسِ",
    "tl": "meliki'n-nâs",
    "tr": "insanların hükümdarına,",
    "w": [
     "hükümdarı",
     "insanlar"
    ]
   },
   {
    "ar": "إِلَٰهِ النَّاسِ",
    "tl": "ilâhi'n-nâs",
    "tr": "insanların ilâhına;",
    "w": [
     "ilâhı",
     "insanlar"
    ]
   },
   {
    "ar": "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
    "tl": "min şerri'l-vesvâsi'l-hannâs",
    "tr": "o sinsi vesvesecinin şerrinden.",
    "w": [
     "-den",
     "şerri",
     "vesvese veren",
     "sinsi, geri çekilip gizlenen"
    ]
   },
   {
    "ar": "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
    "tl": "ellezî yuvesvisu fî sudûri'n-nâs",
    "tr": "O ki insanların kalplerine vesvese verir;",
    "w": [
     "o ki",
     "vesvese verir",
     "içine",
     "göğüsler, kalpler",
     "insanlar"
    ]
   },
   {
    "ar": "مِنَ الْجِنَّةِ وَالنَّاسِ",
    "tl": "mine'l-cinneti ve'n-nâs",
    "tr": "cinlerden de olsa insanlardan da.",
    "w": [
     "-den",
     "cinler",
     "ve insanlar"
    ]
   }
  ]
 }
];

export const surahBySlug = (slug: string) => SURAHS.find((s) => s.slug === slug) ?? null;
