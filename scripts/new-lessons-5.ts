/* İleri seviye (B2) dersleri, 38-43: i'rab, gayri munsarif, sayı kuralları, istisna, nida ve haber dili.
   Yükleme: npx tsx scripts/add-lessons.ts --draft. Anlatım seslendirmesi (narr) henüz yok. */
import type { LessonDraft as T } from './new-lessons';

export const NEW_LESSONS_5: T[] = [
  /* ---------------------------------------------------------------- 38. İ'rab */
  {
    id: 'irab', n: 38, level: 'İleri', glyph: 'ع', ar: 'الْإِعْرَابُ', name: 'İ\'rab: Kelime Sonları',
    desc: 'Ötre, üstün, esre: {{جَاءَ الْمُعَلِّمُ}}, {{رَأَيْتُ الْمُعَلِّمَ}}, {{مَعَ الْمُعَلِّمِ}}; ikil, çoğul ve beş isim.',
    long: 'Kelime sonlarının cümledeki göreve göre değişmesi: merfu, mansub, mecrur; asıl alametler ve yerine geçen alametler (ikil, eril çoğul, dişil çoğul, beş isim); mebni kelimeler; takdiri i\'rab.',
    tags: 'irab merfu mansub mecrur ötre üstün esre hal eki beş isim ebu ehu mebni takdiri case endings',
    readMins: 14,
    intro: 'Türkçede "ev<b>i</b> gördüm", "ev<b>e</b> gittim" deriz; isim cümledeki göreve göre ek alır. Arapçada da kelimenin <b>son harekesi</b> göreve göre değişir. Buna i\'rab denir. Önceki derslerde parça parça gördüğün kuralları bu derste tek bir sistem olarak toplayacağız.',
    lesson: [
      {
        h: 'Üç hâl',
        table: {
          cols: ['Hâl', 'Alamet', 'Görevler', 'Örnek'],
          rows: [
            ['merfu', 'ötre ( ُ )', 'özne, mübteda, haber', 'جَاءَ الْمُعَلِّمُ'],
            ['mansub', 'üstün ( َ )', 'nesne, kâne\'nin haberi, inne\'nin ismi, hal, temyiz, zarf', 'رَأَيْتُ الْمُعَلِّمَ'],
            ['mecrur', 'esre ( ِ )', 'harf-i cerden sonra, tamlamanın ikinci öğesi', 'سَلَّمْتُ عَلَى الْمُعَلِّمِ']
          ]
        },
        p2: ['Belirsiz isimde hareke tenvinli olur: {{مُعَلِّمٌ، مُعَلِّمًا، مُعَلِّمٍ}}. Konuşmada son hareke çoğunlukla okunmaz (vakf), ama yazı dilinde ve Kur\'an\'da anlamı belirler.']
      },
      {
        h: 'Harfle yapılan i\'rab',
        p: ['Bazı kelime türlerinde hâl hareke ile değil <b>harf</b> ile gösterilir. Bunları önceki derslerde gördün; burada yan yana koyalım.'],
        table: {
          cols: ['Tür', 'Merfu', 'Mansub', 'Mecrur'],
          rows: [
            ['ikil', 'مُعَلِّمَانِ', 'مُعَلِّمَيْنِ', 'مُعَلِّمَيْنِ'],
            ['eril düzenli çoğul', 'مُعَلِّمُونَ', 'مُعَلِّمِينَ', 'مُعَلِّمِينَ'],
            ['dişil düzenli çoğul', 'مُعَلِّمَاتٌ', 'مُعَلِّمَاتٍ', 'مُعَلِّمَاتٍ'],
            ['beş isim (أَبٌ)', 'أَبُوكَ', 'أَبَاكَ', 'أَبِيكَ']
          ]
        },
        tips: [
          'Dişil düzenli çoğul mansubda bile <b>esre</b> alır: {{رَأَيْتُ الطَّالِبَاتِ}}.',
          'Beş isim ({{أَبٌ، أَخٌ، حَمٌ، فُو، ذُو}}) tamlamada uzun ünlüyle çekilir: {{أَخُوكَ}} "kardeşin", {{مَعَ أَخِيكَ}} "kardeşinle".'
        ]
      },
      {
        h: 'Bir cümlenin i\'rabı',
        p: ['İ\'rab yapmak, her kelimenin görevini ve neden o harekeyi aldığını söylemektir. Örnek cümle: {{قَرَأَ الطَّالِبُ كِتَابَ النَّحْوِ فِي الْمَكْتَبَةِ}}.'],
        table: {
          cols: ['Kelime', 'Görev', 'Hâl'],
          rows: [
            ['قَرَأَ', 'mazi fiil', 'mebni (değişmez)'],
            ['الطَّالِبُ', 'fail (özne)', 'merfu, ötre'],
            ['كِتَابَ', 'meful (nesne), tamlamanın ilk öğesi', 'mansub, üstün'],
            ['النَّحْوِ', 'muzafun ileyh (tamlayan)', 'mecrur, esre'],
            ['فِي', 'harf-i cer', 'mebni'],
            ['الْمَكْتَبَةِ', 'harf-i cerin mecruru', 'mecrur, esre']
          ]
        }
      },
      {
        h: 'Değişmeyen ve görünmeyen sonlar',
        p: [
          '<b>Mebni</b> kelimelerin sonu hiç değişmez: zamirler ({{هُوَ، أَنْتَ}}), işaret isimleri ({{هٰذَا}}), ism-i mevsuller ({{الَّذِي}}), soru kelimelerinin çoğu, mazi fiil ve emir.',
          'Elifle biten kelimelerde hareke görünmez; i\'rab <b>takdiri</b> (gizli) olur: {{جَاءَ مُوسَى}}, {{رَأَيْتُ مُوسَى}}, {{مَعَ مُوسَى}}. Kelime aynı kalır ama hâl farklıdır.'
        ],
        ex: [
          { ar: 'هٰذَا الْمُسْتَشْفَى كَبِيرٌ', tl: "hâze'l-mustesfâ kebîr", tr: 'Bu hastane büyük.', en: 'This hospital is big.' },
          { ar: 'زُرْتُ صَدِيقِي فِي الْمُسْتَشْفَى', tl: "zurtu sadîkî fi'l-mustesfâ", tr: 'Arkadaşımı hastanede ziyaret ettim.', en: 'I visited my friend at the hospital.' }
        ]
      }
    ],
    keys: [
      'Merfu (ötre): özne, mübteda, haber. Mansub (üstün): nesne ve tamamlayıcılar. Mecrur (esre): harf-i cer ve tamlama.',
      'İkil {{ـَانِ / ـَيْنِ}}, eril çoğul {{ـُونَ / ـِينَ}}; dişil çoğul mansubda da esre alır.',
      'Beş isim tamlamada uzun ünlüyle çekilir: {{أَبُوكَ، أَبَاكَ، أَبِيكَ}}.',
      'Mebni kelimelerin sonu değişmez; elifle bitenlerde i\'rab gizlidir: {{مُوسَى}}.'
    ],
    mistakes: [
      { bad: 'رَأَيْتُ الطَّالِبَاتَ', good: 'رَأَيْتُ الطَّالِبَاتِ', why: 'Dişil düzenli çoğul mansubda esre alır.' },
      { bad: 'سَلَّمْتُ عَلَى أَبُوكَ', good: 'سَلَّمْتُ عَلَى أَبِيكَ', why: 'Harf-i cerden sonra beş isim {{ي}} ile olur.' },
      { bad: 'كِتَابُ النَّحْوُ', good: 'كِتَابُ النَّحْوِ', why: 'Tamlayan her zaman mecrurdur.' }
    ],
    words: [
      { ar: 'إِعْرَاب', tl: "i‘râb", tr: 'kelime sonlarının göreve göre değişmesi', en: 'case inflection' },
      { ar: 'مَرْفُوع', tl: "merfû‘", tr: 'ötreli (yalın hâl)', en: 'nominative' },
      { ar: 'مَنْصُوب', tl: 'mansûb', tr: 'üstünlü (nesne hâli)', en: 'accusative' },
      { ar: 'مَجْرُور', tl: 'mecrûr', tr: 'esreli (tamlayan hâli)', en: 'genitive' },
      { ar: 'مَبْنِيّ', tl: 'mebniyy', tr: 'sonu değişmeyen', en: 'indeclinable' },
      { ar: 'فَاعِل', tl: "fâ‘il", tr: 'özne (fiil cümlesinde)', en: 'subject (agent)' },
      { ar: 'مَفْعُول بِهِ', tl: "mef‘ûlun bih", tr: 'nesne', en: 'direct object' },
      { ar: 'مُبْتَدَأ', tl: 'mubteda', tr: 'isim cümlesinin öznesi', en: 'subject (nominal)' },
      { ar: 'خَبَر', tl: 'haber', tr: 'yüklem', en: 'predicate' },
      { ar: 'مُسْتَشْفَى', tl: 'musteşfâ', tr: 'hastane', en: 'hospital' }
    ],
    acts: [
      { type: 'flash', title: 'Terim kartları', desc: 'İ\'rab terimlerini kartlarla öğren.', glyph: 'إِعْرَاب', items: null },
      {
        type: 'match', title: 'Görev ve hâl', desc: 'Görevi hâliyle eşleştir.', glyph: 'مَرْفُوع',
        items: [['fail (özne)', 'merfu'], ['meful bih (nesne)', 'mansub'], ['harf-i cerden sonra', 'mecrur'], ['mübteda', 'merfu'], ['inne\'nin ismi', 'mansub'], ['tamlayan', 'mecrur']]
      },
      {
        type: 'mc', title: 'Doğru son', desc: 'Göreve uyan biçimi seç.', glyph: 'مَنْصُوب',
        items: [
          { q: '{{شَاهَدْتُ ___}} (kız öğrenciler)', options: ['الطَّالِبَاتِ', 'الطَّالِبَاتَ', 'الطَّالِبَاتُ', 'الطَّالِبَاتٌ'], a: 'الطَّالِبَاتِ' },
          { q: '{{ذَهَبْتُ مَعَ ___}} (kardeşin)', options: ['أَخِيكَ', 'أَخُوكَ', 'أَخَاكَ', 'أَخُكَ'], a: 'أَخِيكَ' },
          { q: '{{نَجَحَ ___}} (iki öğrenci)', options: ['الطَّالِبَانِ', 'الطَّالِبَيْنِ', 'الطُّلَّابَ', 'الطَّالِبَ'], a: 'الطَّالِبَانِ' },
          { q: '{{بَابُ ___}} (ev)', options: ['الْبَيْتِ', 'الْبَيْتُ', 'الْبَيْتَ', 'بَيْتًا'], a: 'الْبَيْتِ' },
          { q: 'Hangisi mebnidir?', options: ['هٰذَا', 'كِتَابٌ', 'مُعَلِّمٌ', 'بَيْتٌ'], a: 'هٰذَا' },
          { q: '{{رَأَيْتُ ___}} (baban)', options: ['أَبَاكَ', 'أَبُوكَ', 'أَبِيكَ', 'أَبَكَ'], a: 'أَبَاكَ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Kelimenin doğru hâlini seç.', glyph: '___',
        items: [
          { s: 'إِنَّ ___ مُجْتَهِدُونَ', tr: 'Mühendisler çalışkan.', hint: 'inne\'nin ismi', options: ['الْمُهَنْدِسِينَ', 'الْمُهَنْدِسُونَ', 'الْمُهَنْدِسَانِ'], a: 'الْمُهَنْدِسِينَ' },
          { s: 'كَانَ ___ مُسَافِرًا', tr: 'Babam yolculuktaydı.', hint: 'kâne\'nin ismi (babam)', options: ['أَبِي', 'أَبَا', 'أَبُو'], a: 'أَبِي', why: 'Birinci tekil şahıs zamirine bağlanınca beş isim {{أَبِي}} olur; i\'rab gizlidir.' },
          { s: 'سَلَّمْتُ عَلَى ___', tr: 'Öğretmenlere (kadın) selam verdim.', hint: 'mecrur', options: ['الْمُعَلِّمَاتِ', 'الْمُعَلِّمَاتُ', 'الْمُعَلِّمَاتَ'], a: 'الْمُعَلِّمَاتِ' },
          { s: 'قَرَأَ ___ الدَّرْسَ', tr: 'Öğrenci dersi okudu.', hint: 'fail', options: ['الطَّالِبُ', 'الطَّالِبَ', 'الطَّالِبِ'], a: 'الطَّالِبُ' },
          { s: 'هٰذَا كِتَابُ ___', tr: 'Bu kardeşinin kitabı.', hint: 'tamlayan', options: ['أَخِيكَ', 'أَخُوكَ', 'أَخَاكَ'], a: 'أَخِيكَ' }
        ]
      },
      {
        type: 'test', title: 'İ\'rab testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: 'Eril düzenli çoğul mansubda nasıl olur?', options: ['ـِينَ', 'ـُونَ', 'ـَاتٍ', 'ـَانِ'], a: 'ـِينَ' },
          { t: 'tf', s: 'Dişil düzenli çoğul mansubda üstün alır.', a: false, why: 'Mansubda da esre alır: {{الطَّالِبَاتِ}}.' },
          { t: 'tf', s: 'جَاءَ مُوسَى ve رَأَيْتُ مُوسَى cümlelerinde مُوسَى aynı yazılır.', a: true },
          { t: 'order', w: ['قَرَأَ', 'الطَّالِبُ', 'كِتَابَ', 'النَّحْوِ'], tr: 'Öğrenci dil bilgisi kitabını okudu.' },
          { t: 'order', w: ['ذَهَبْتُ', 'مَعَ', 'أَبِيكَ'], tr: 'Babanla gittim.' },
          { q: 'Tamlamanın ikinci öğesi hangi hâldedir?', options: ['mecrur', 'merfu', 'mansub', 'mebni'], a: 'mecrur' },
          { t: 'fill', s: 'رَأَيْتُ ___ فِي السُّوقِ', tr: 'Çarşıda iki adam gördüm.', hint: 'mansub ikil', options: ['رَجُلَيْنِ', 'رَجُلَانِ', 'رِجَالٌ'], a: 'رَجُلَيْنِ' },
          { q: 'Hangisi beş isimden biri değildir?', options: ['اِبْنٌ', 'أَبٌ', 'أَخٌ', 'ذُو'], a: 'اِبْنٌ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 39. Gayri munsarif */
  {
    id: 'gayri-munsarif', n: 39, level: 'İleri', glyph: 'ص', ar: 'الْمَمْنُوعُ مِنَ الصَّرْفِ', name: 'Gayri Munsarif: Tenvin Almayan İsimler',
    desc: 'Tenvin ve esre almayan isimler: {{أَحْمَدُ}}, {{مَدَارِسُ}}, {{أَصْدِقَاءُ}}, {{مَكَّةُ}}; {{فِي مَدَارِسَ كَثِيرَةٍ}}.',
    long: 'Gayri munsarif isimlerin özellikleri (tenvin yok, mecrurda üstün); hangi kelimelerin bu gruba girdiği: özel isimler, أَفْعَلُ kalıbı, مَفَاعِلُ ve مَفَاعِيلُ çoğulları, ـَاءُ ile bitenler; الـ ya da tamlama ile normale dönmesi.',
    tags: 'gayri munsarif memnu mines sarf tenvin ahmed medaris asdika mekke diptote',
    readMins: 11,
    intro: 'Bazı isimler hiçbir zaman <b>tenvin</b> almaz ve harf-i cerden sonra bile <b>üstünle</b> okunur: {{مِنْ أَحْمَدَ}}, {{فِي مَدَارِسَ}}. Bunlara gayri munsarif denir. Hangi kelimelerin bu gruba girdiğini öğrenince Kur\'an\'da ve klasik metinlerde "neden esre değil?" sorusunun cevabını bulacaksın.',
    lesson: [
      {
        h: 'İki özellik',
        p: ['Gayri munsarif isim 1) tenvin almaz, 2) mecrur olduğunda esre yerine <b>üstün</b> alır.'],
        table: {
          cols: ['Hâl', 'Normal isim', 'Gayri munsarif'],
          rows: [
            ['merfu', 'مُحَمَّدٌ', 'أَحْمَدُ'],
            ['mansub', 'مُحَمَّدًا', 'أَحْمَدَ'],
            ['mecrur', 'مُحَمَّدٍ', 'أَحْمَدَ']
          ]
        }
      },
      {
        h: 'Hangi kelimeler?',
        table: {
          cols: ['Grup', 'Örnekler'],
          rows: [
            ['Kadın özel isimleri ve ة ile biten özel isimler', 'فَاطِمَةُ، زَيْنَبُ، مَكَّةُ، حَمْزَةُ'],
            ['Yabancı kökenli özel isimler', 'إِبْرَاهِيمُ، يُوسُفُ، إِسْطَنْبُولُ، أَنْقَرَةُ'],
            ['أَفْعَلُ kalıbında özel isim', 'أَحْمَدُ، أَكْرَمُ'],
            ['ـَانُ ile biten özel isim', 'عُثْمَانُ، سُلَيْمَانُ، رَمَضَانُ'],
            ['أَفْعَلُ sıfatları (renk, tafdil)', 'أَحْمَرُ، أَكْبَرُ مِنْ'],
            ['مَفَاعِلُ / مَفَاعِيلُ çoğulları', 'مَدَارِسُ، مَسَاجِدُ، مَفَاتِيحُ، شَوَارِعُ'],
            ['ـَاءُ ile biten (uzatılmış elif)', 'أَصْدِقَاءُ، صَحْرَاءُ، زُمَلَاءُ، أَطِبَّاءُ']
          ]
        },
        tips: ['Erkek Arap özel isimleri çoğunlukla normaldir: {{مُحَمَّدٌ، عَلِيٌّ، خَالِدٌ}}. Bir ismin gruba girip girmediğinden emin değilsen sözlükteki harekesine bak: tenvinsiz yazılmışsa gayri munsariftir.']
      },
      {
        h: 'الـ ya da tamlama normale döndürür',
        p: ['Gayri munsarif bir kelime {{الـ}} alırsa ya da tamlamanın ilk öğesi olursa normal isim gibi esre alır: {{فِي الْمَدَارِسِ}}, {{فِي مَدَارِسِ الْمَدِينَةِ}}. Ama belirsiz hâlde {{فِي مَدَارِسَ كَثِيرَةٍ}} denir.'],
        ex: [
          { ar: 'سَافَرْتُ مَعَ أَصْدِقَاءَ مِنْ تُرْكِيَا', tl: "sâfertu me‘a asdikâe min turkiyâ", tr: 'Türkiye\'den arkadaşlarla yolculuk ettim.', en: 'I travelled with friends from Turkey.' },
          { ar: 'سَافَرْتُ مَعَ أَصْدِقَائِي', tl: "sâfertu me‘a asdikâî", tr: 'Arkadaşlarımla yolculuk ettim.', en: 'I travelled with my friends.' },
          { ar: 'صَلَّيْتُ فِي مَسَاجِدَ قَدِيمَةٍ', tl: 'salleytu fî mesâcide kadîme', tr: 'Eski camilerde namaz kıldım.', en: 'I prayed in old mosques.' },
          { ar: 'وُلِدَ فِي إِسْطَنْبُولَ', tl: 'vulide fî İstanbûl', tr: 'İstanbul\'da doğdu.', en: 'He was born in Istanbul.' }
        ]
      }
    ],
    keys: [
      'Gayri munsarif isim tenvin almaz ve mecrurda üstün alır: {{مِنْ أَحْمَدَ}}.',
      'Kadın ve yabancı özel isimler, {{أَفْعَلُ}} kalıbı, {{مَفَاعِلُ}} çoğulları ve {{ـَاءُ}} ile bitenler bu gruptadır.',
      '{{الـ}} ya da tamlama ile normale döner: {{فِي الْمَدَارِسِ}}.'
    ],
    mistakes: [
      { bad: 'مِنْ فَاطِمَةٍ', good: 'مِنْ فَاطِمَةَ', why: 'Kadın özel ismi gayri munsariftir.' },
      { bad: 'فِي مَدَارِسٍ كَثِيرَةٍ', good: 'فِي مَدَارِسَ كَثِيرَةٍ', why: '{{مَفَاعِلُ}} çoğulu tenvin almaz.' },
      { bad: 'فِي الْمَدَارِسَ', good: 'فِي الْمَدَارِسِ', why: '{{الـ}} alınca normal esre gelir.' }
    ],
    words: [
      { ar: 'صَحْرَاء', tl: 'sahrâ', tr: 'çöl', en: 'desert' },
      { ar: 'أَطِبَّاء', tl: 'etibbâ', tr: 'doktorlar', en: 'doctors' },
      { ar: 'أَصْدِقَاء', tl: 'asdikâ', tr: 'arkadaşlar', en: 'friends' },
      { ar: 'مَفَاتِيح', tl: 'mefâtîh', tr: 'anahtarlar', en: 'keys' },
      { ar: 'شَوَارِع', tl: "şevâri‘", tr: 'caddeler', en: 'streets' },
      { ar: 'مَسَاجِد', tl: 'mesâcid', tr: 'camiler', en: 'mosques' },
      { ar: 'أَحْمَر', tl: 'ahmer', tr: 'kırmızı', en: 'red' },
      { ar: 'أَكْبَر', tl: 'ekber', tr: 'daha büyük', en: 'bigger' },
      { ar: 'رَمَضَان', tl: 'ramadân', tr: 'Ramazan', en: 'Ramadan' },
      { ar: 'قَدِيم', tl: 'kadîm', tr: 'eski', en: 'old' }
    ],
    acts: [
      { type: 'flash', title: 'Kelime kartları', desc: 'Gayri munsarif kelimeleri kartlarla öğren.', glyph: 'مَدَارِسُ', items: null },
      {
        type: 'match', title: 'Tekil ve çoğul', desc: 'Tekili gayri munsarif çoğuluyla eşleştir.', glyph: 'مَفَاعِلُ',
        items: [['مَدْرَسَةٌ', 'مَدَارِسُ'], ['مَسْجِدٌ', 'مَسَاجِدُ'], ['مِفْتَاحٌ', 'مَفَاتِيحُ'], ['شَارِعٌ', 'شَوَارِعُ'], ['صَدِيقٌ', 'أَصْدِقَاءُ'], ['طَبِيبٌ', 'أَطِبَّاءُ']]
      },
      {
        type: 'mc', title: 'Doğru son', desc: 'Doğru harekeyi seç.', glyph: 'أَحْمَدَ',
        items: [
          { q: '{{سَلَّمْتُ عَلَى ___}} (Ahmed)', options: ['أَحْمَدَ', 'أَحْمَدٍ', 'أَحْمَدِ', 'أَحْمَدٌ'], a: 'أَحْمَدَ' },
          { q: '{{هٰذِهِ رِسَالَةٌ مِنْ ___}} (Zeyneb)', options: ['زَيْنَبَ', 'زَيْنَبٍ', 'زَيْنَبِ', 'زَيْنَبٌ'], a: 'زَيْنَبَ' },
          { q: '{{مَشَيْنَا فِي ___ ضَيِّقَةٍ}} (caddeler)', options: ['شَوَارِعَ', 'شَوَارِعٍ', 'الشَّوَارِعِ', 'شَوَارِعُ'], a: 'شَوَارِعَ' },
          { q: '{{دَرَسْتُ مَعَ ___}} (Muhammed)', options: ['مُحَمَّدٍ', 'مُحَمَّدَ', 'مُحَمَّدًا', 'مُحَمَّدُ'], a: 'مُحَمَّدٍ', why: '{{مُحَمَّد}} normal bir isimdir.' },
          { q: '{{فِي ___}} (camiler, belirli)', options: ['الْمَسَاجِدِ', 'الْمَسَاجِدَ', 'مَسَاجِدٍ', 'الْمَسَاجِدٌ'], a: 'الْمَسَاجِدِ' },
          { q: 'Hangisi gayri munsarif değildir?', options: ['خَالِدٌ', 'عُثْمَانُ', 'مَكَّةُ', 'يُوسُفُ'], a: 'خَالِدٌ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Doğru biçimi seç.', glyph: '___',
        items: [
          { s: 'وُلِدْتُ فِي ___', tr: 'Ankara\'da doğdum.', hint: 'Ankara', options: ['أَنْقَرَةَ', 'أَنْقَرَةٍ', 'أَنْقَرَةِ'], a: 'أَنْقَرَةَ' },
          { s: 'سَافَرْتُ مَعَ ___', tr: 'Arkadaşlarımla yolculuk ettim.', hint: 'tamlama', options: ['أَصْدِقَائِي', 'أَصْدِقَاءَ', 'أَصْدِقَاءٍ'], a: 'أَصْدِقَائِي' },
          { s: 'فِي الْمَدِينَةِ ___ كَثِيرَةٌ', tr: 'Şehirde çok okul var.', hint: 'merfu, belirsiz', options: ['مَدَارِسُ', 'مَدَارِسٌ', 'الْمَدَارِسُ'], a: 'مَدَارِسُ' },
          { s: 'اِشْتَرَيْتُ قَمِيصًا ___', tr: 'Kırmızı bir gömlek aldım.', hint: 'kırmızı (mansub)', options: ['أَحْمَرَ', 'أَحْمَرًا', 'أَحْمَرٍ'], a: 'أَحْمَرَ' },
          { s: 'عَمِلْتُ مَعَ ___ مَاهِرِينَ', tr: 'Usta doktorlarla çalıştım.', hint: 'doktorlar', options: ['أَطِبَّاءَ', 'أَطِبَّاءٍ', 'الْأَطِبَّاءِ'], a: 'أَطِبَّاءَ' }
        ]
      },
      {
        type: 'test', title: 'Gayri munsarif testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: 'Gayri munsarif isim mecrurda hangi harekeyi alır?', options: ['üstün', 'esre', 'iki esre', 'ötre'], a: 'üstün' },
          { t: 'tf', s: 'فِي الْمَدَارِسِ doğrudur.', a: true },
          { t: 'tf', s: 'مَسَاجِدٌ tenvinle yazılır.', a: false, why: '{{مَفَاعِلُ}} çoğulları tenvin almaz.' },
          { t: 'order', w: ['صَلَّيْتُ', 'فِي', 'مَسَاجِدَ', 'قَدِيمَةٍ'], tr: 'Eski camilerde namaz kıldım.' },
          { t: 'order', w: ['هٰذِهِ', 'هَدِيَّةٌ', 'مِنْ', 'فَاطِمَةَ'], tr: 'Bu Fatıma\'dan bir hediye.' },
          { q: '{{صَحْرَاءُ}} neden gayri munsariftir?', options: ['ـَاءُ ile bitiyor', 'özel isim', 'مَفَاعِلُ çoğulu', 'yabancı kelime'], a: 'ـَاءُ ile bitiyor' },
          { t: 'fill', s: 'صُمْنَا فِي ___', tr: 'Ramazanda oruç tuttuk.', hint: 'Ramazan', options: ['رَمَضَانَ', 'رَمَضَانٍ', 'رَمَضَانِ'], a: 'رَمَضَانَ' },
          { q: 'Gayri munsarif kelime ne zaman esre alır?', options: ['الـ ya da tamlama ile', 'hiçbir zaman', 'özne olunca', 'çoğul olunca'], a: 'الـ ya da tamlama ile' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 40. Sayı kuralları */
  {
    id: 'sayi-kurallari', n: 40, level: 'İleri', glyph: '٣', ar: 'أَحْكَامُ الْعَدَدِ', name: 'Sayıların Bütün Kuralları',
    desc: 'Ters cinsiyet ve sayılanın biçimi: {{ثَلَاثَةُ كُتُبٍ}}, {{ثَلَاثُ سَيَّارَاتٍ}}, {{خَمْسَةَ عَشَرَ طَالِبًا}}, {{مِئَةُ طَالِبٍ}}.',
    long: '3-10 arası sayılarda ters cinsiyet kuralı ve sayılanın çoğul mecrur olması; 11-19 arası birleşik sayılar; onlu sayılar ve sayılanın tekil mansub olması; yüz ve binde tekil mecrur; sıra sayıları ve tarih okuma.',
    tags: 'sayılar adet ters cinsiyet sayılan temyiz selase selasun mie elf sıra sayısı tarih numbers',
    readMins: 14,
    intro: 'Sayılar dersinde rakamları ve basit kalıpları gördün. Bu derste Arapçanın ünlü <b>ters cinsiyet</b> kuralını ve sayılanın her aralıkta nasıl değiştiğini öğreneceksin. Bu kurallar haber metinlerinde, tarihlerde ve fiyatlarda sürekli karşına çıkar.',
    lesson: [
      {
        h: 'Dört aralık, dört kural',
        table: {
          cols: ['Sayı', 'Sayının cinsiyeti', 'Sayılan', 'Örnek'],
          rows: [
            ['1-2', 'sayılana uyar (sıfat gibi)', 'tekil / ikil', 'كِتَابٌ وَاحِدٌ، كِتَابَانِ'],
            ['3-10', 'ters (sayılan erkekse ة alır)', 'çoğul, mecrur', 'ثَلَاثَةُ كُتُبٍ، ثَلَاثُ سَيَّارَاتٍ'],
            ['11-99', '11-19\'da karışık; onlular sabit', 'tekil, mansub', 'خَمْسَةَ عَشَرَ طَالِبًا، عِشْرُونَ طَالِبَةً'],
            ['100, 1000', 'değişmez', 'tekil, mecrur', 'مِئَةُ طَالِبٍ، أَلْفُ كِتَابٍ']
          ]
        },
        p2: ['Ters cinsiyet kuralında bakılan şey sayılanın <b>tekilidir</b>: {{كُتُب}} çoğulu dişil görünse de tekili {{كِتَاب}} erkektir, bu yüzden {{ثَلَاثَةُ كُتُبٍ}}.']
      },
      {
        h: '3-10: ters cinsiyet',
        ex: [
          { ar: 'عِنْدِي ثَلَاثَةُ إِخْوَةٍ وَأَرْبَعُ أَخَوَاتٍ', tl: "‘indî selâsetu ihvetin ve erba‘u ehavât", tr: 'Üç erkek, dört kız kardeşim var.', en: 'I have three brothers and four sisters.' },
          { ar: 'قَرَأْتُ سَبْعَةَ كُتُبٍ هٰذَا الشَّهْرَ', tl: "kara'tu seb‘ate kutubin hâze'ş-şehr", tr: 'Bu ay yedi kitap okudum.', en: 'I read seven books this month.' },
          { ar: 'اِنْتَظَرْتُ عَشْرَ دَقَائِقَ', tl: "intezartu ‘aşra dekâik", tr: 'On dakika bekledim.', en: 'I waited ten minutes.' }
        ],
        tips: ['{{دَقِيقَة}} dişil olduğu için {{عَشْرُ دَقَائِقَ}}; {{يَوْم}} erkek olduğu için {{عَشَرَةُ أَيَّامٍ}}.']
      },
      {
        h: '11-19 ve onlular',
        p: [
          '11 ve 12 sayılana uyar: {{أَحَدَ عَشَرَ طَالِبًا}}, {{إِحْدَى عَشْرَةَ طَالِبَةً}}. 13-19 arasında birler ters, onlar uyumludur: {{ثَلَاثَةَ عَشَرَ طَالِبًا}}, {{ثَلَاثَ عَشْرَةَ طَالِبَةً}}.',
          'Onlular ({{عِشْرُونَ، ثَلَاثُونَ ... تِسْعُونَ}}) cinsiyete göre değişmez; yanlarındaki birler yine ters kurala uyar: {{خَمْسَةٌ وَعِشْرُونَ طَالِبًا}}, {{خَمْسٌ وَعِشْرُونَ طَالِبَةً}}.'
        ],
        tips: ['11-19 arası sayılar her hâlde üstünle okunur ve değişmez: {{مَعَ خَمْسَةَ عَشَرَ طَالِبًا}}.']
      },
      {
        h: 'Yüz, bin ve sıra sayıları',
        p: [
          '{{مِئَة}} ve {{أَلْف}} tamlama kurar; sayılan tekil ve mecrurdur: {{مِئَةُ لِيرَةٍ}}, {{ثَلَاثُمِئَةِ كِيلُومِتْرٍ}}, {{خَمْسَةُ آلَافِ طَالِبٍ}}.',
          'Sıra sayıları sıfattır ve sayılana uyar: {{الدَّرْسُ الثَّالِثُ}}, {{الْمَرَّةُ الثَّالِثَةُ}}, {{الطَّابِقُ الْعَاشِرُ}}.'
        ],
        ex: [
          { ar: 'سَنَةَ أَلْفَيْنِ وَسِتٍّ وَعِشْرِينَ', tl: 'senete elfeyni ve sittin ve ‘işrîn', tr: '2026 yılında', en: 'in the year 2026' },
          { ar: 'يَسْكُنُ فِي الْمَدِينَةِ مِلْيُونَا نَسَمَةٍ', tl: "yeskunu fi'l-medîneti milyûnâ nesemeh", tr: 'Şehirde iki milyon kişi yaşıyor.', en: 'Two million people live in the city.' }
        ],
        tips: ['Tarih okurken {{سَنَة}} dişildir ama sayı ondan sonra tamlayan olarak gelir; günlük dilde çoğu zaman yalnızca rakamlar okunur: {{عَامَ ٢٠٢٦}}.']
      }
    ],
    keys: [
      '1-2 sayılana uyar; 3-10 ters cinsiyet alır, sayılan çoğul mecrur: {{ثَلَاثَةُ كُتُبٍ}}.',
      'Cinsiyet için sayılanın tekiline bakılır: {{كِتَاب}} erkek → {{ثَلَاثَةُ}}.',
      '11-99: sayılan tekil mansub: {{خَمْسَةَ عَشَرَ طَالِبًا}}, {{عِشْرُونَ طَالِبَةً}}.',
      '100 ve 1000: sayılan tekil mecrur: {{مِئَةُ طَالِبٍ}}. Sıra sayıları sıfat gibi uyar.'
    ],
    mistakes: [
      { bad: 'ثَلَاثُ كُتُبٍ', good: 'ثَلَاثَةُ كُتُبٍ', why: '{{كِتَاب}} erkektir; 3-10 arası sayı ters cinsiyet alır.' },
      { bad: 'عِشْرُونَ طُلَّابٍ', good: 'عِشْرُونَ طَالِبًا', why: '11-99 arası sayılanı tekil ve mansub.' },
      { bad: 'مِئَةُ طُلَّابٍ', good: 'مِئَةُ طَالِبٍ', why: '100\'den sonra sayılan tekildir.' },
      { bad: 'الدَّرْسُ ثَلَاثَةٌ (üçüncü ders)', good: 'الدَّرْسُ الثَّالِثُ', why: 'Sıra için {{فَاعِل}} kalıbında sıra sayısı kullanılır.' }
    ],
    words: [
      { ar: 'عَدَد', tl: 'aded', tr: 'sayı', en: 'number' },
      { ar: 'مَعْدُود', tl: "ma‘dûd", tr: 'sayılan', en: 'counted noun' },
      { ar: 'دَقِيقَة', tl: 'dakîka', tr: 'dakika', en: 'minute' },
      { ar: 'مِئَة', tl: "mi'e", tr: 'yüz', en: 'hundred' },
      { ar: 'أَلْف', tl: 'elf', tr: 'bin', en: 'thousand' },
      { ar: 'مِلْيُون', tl: 'milyûn', tr: 'milyon', en: 'million' },
      { ar: 'نَسَمَة', tl: 'neseme', tr: 'kişi (nüfus sayımında)', en: 'person (census)' },
      { ar: 'طَابِق', tl: 'tâbik', tr: 'kat', en: 'floor' },
      { ar: 'مَرَّة', tl: 'merra', tr: 'kez, defa', en: 'time (occurrence)' },
      { ar: 'أَخَوَات', tl: 'ehavât', tr: 'kız kardeşler', en: 'sisters' }
    ],
    acts: [
      { type: 'flash', title: 'Sayı kartları', desc: 'Sayı terimlerini kartlarla tekrar et.', glyph: 'عَدَد', items: null },
      {
        type: 'match', title: 'Sayı ve sayılan', desc: 'Arapça ifadeyi Türkçesiyle eşleştir.', glyph: '٣',
        items: [['ثَلَاثَةُ كُتُبٍ', 'üç kitap'], ['ثَلَاثُ سَيَّارَاتٍ', 'üç araba'], ['خَمْسَةَ عَشَرَ طَالِبًا', 'on beş öğrenci'], ['عِشْرُونَ طَالِبَةً', 'yirmi kız öğrenci'], ['مِئَةُ لِيرَةٍ', 'yüz lira'], ['الطَّابِقُ الْعَاشِرُ', 'onuncu kat']]
      },
      {
        type: 'mc', title: 'Doğru biçim', desc: 'Sayıya uyan biçimi seç.', glyph: 'مَعْدُود',
        items: [
          { q: '"Beş gün"', options: ['خَمْسَةُ أَيَّامٍ', 'خَمْسُ أَيَّامٍ', 'خَمْسَةُ يَوْمٍ', 'خَمْسَةُ أَيَّامًا'], a: 'خَمْسَةُ أَيَّامٍ' },
          { q: '"Dört kız öğrenci"', options: ['أَرْبَعُ طَالِبَاتٍ', 'أَرْبَعَةُ طَالِبَاتٍ', 'أَرْبَعُ طَالِبَةً', 'أَرْبَعَةُ طَالِبَةٍ'], a: 'أَرْبَعُ طَالِبَاتٍ' },
          { q: '"Otuz yıl"', options: ['ثَلَاثُونَ سَنَةً', 'ثَلَاثُونَ سَنَوَاتٍ', 'ثَلَاثُونَ سَنَةٍ', 'ثَلَاثُ سِنِينَ'], a: 'ثَلَاثُونَ سَنَةً' },
          { q: '"Bin kitap"', options: ['أَلْفُ كِتَابٍ', 'أَلْفُ كُتُبٍ', 'أَلْفُ كِتَابًا', 'أَلْفٌ كُتُبٌ'], a: 'أَلْفُ كِتَابٍ' },
          { q: '"On iki kız öğrenci"', options: ['اثْنَتَا عَشْرَةَ طَالِبَةً', 'اثْنَا عَشَرَ طَالِبَةً', 'اثْنَتَا عَشَرَ طَالِبَاتٍ', 'اثْنَا عَشْرَةَ طَالِبَةٍ'], a: 'اثْنَتَا عَشْرَةَ طَالِبَةً' },
          { q: '"Üçüncü kez"', options: ['الْمَرَّةُ الثَّالِثَةُ', 'الْمَرَّةُ الثَّالِثُ', 'ثَلَاثُ مَرَّاتٍ', 'الْمَرَّةُ الثَّلَاثُ'], a: 'الْمَرَّةُ الثَّالِثَةُ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Sayıyı ya da sayılanı seç.', glyph: '___',
        items: [
          { s: 'عِنْدِي ___ إِخْوَةٍ', tr: 'Üç erkek kardeşim var.', hint: 'üç', options: ['ثَلَاثَةُ', 'ثَلَاثُ', 'ثَلَاثَةَ'], a: 'ثَلَاثَةُ' },
          { s: 'اِنْتَظَرْتُ عَشْرَ ___', tr: 'On dakika bekledim.', hint: 'dakikalar', options: ['دَقَائِقَ', 'دَقِيقَةً', 'دَقِيقَةٍ'], a: 'دَقَائِقَ', why: '{{دَقَائِق}} gayri munsarif olduğu için mecrurda üstün alır.' },
          { s: 'فِي الْفَصْلِ خَمْسَةٌ وَعِشْرُونَ ___', tr: 'Sınıfta 25 öğrenci var.', hint: 'öğrenci', options: ['طَالِبًا', 'طُلَّابٍ', 'طَالِبٍ'], a: 'طَالِبًا' },
          { s: 'ثَمَنُهُ ___ لِيرَةٍ', tr: 'Fiyatı yüz lira.', hint: 'yüz', options: ['مِئَةُ', 'مِئَةَ', 'مِئَاتُ'], a: 'مِئَةُ' },
          { s: 'أَسْكُنُ فِي الطَّابِقِ ___', tr: 'Beşinci katta oturuyorum.', hint: 'beşinci', options: ['الْخَامِسِ', 'الْخَمْسَةِ', 'خَمْسٍ'], a: 'الْخَامِسِ' }
        ]
      },
      {
        type: 'test', title: 'Sayı kuralları testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '3-10 arası sayılarda sayılan nasıldır?', options: ['çoğul, mecrur', 'tekil, mansub', 'tekil, mecrur', 'çoğul, merfu'], a: 'çoğul, mecrur' },
          { t: 'tf', s: 'ثَلَاثَةُ كُتُبٍ doğrudur çünkü كِتَاب erkektir.', a: true },
          { t: 'tf', s: 'عِشْرُونَ kelimesi sayılan dişilse عِشْرُونَةَ olur.', a: false, why: 'Onlular cinsiyete göre değişmez.' },
          { t: 'order', w: ['قَرَأْتُ', 'سَبْعَةَ', 'كُتُبٍ'], tr: 'Yedi kitap okudum.' },
          { t: 'order', w: ['فِي', 'الْمَكْتَبَةِ', 'أَلْفُ', 'كِتَابٍ'], tr: 'Kütüphanede bin kitap var.' },
          { q: '"On beş öğrenci"', options: ['خَمْسَةَ عَشَرَ طَالِبًا', 'خَمْسَ عَشَرَ طُلَّابٍ', 'خَمْسَةُ عَشَرَةَ طَالِبٍ', 'خَمْسَةَ عَشْرَةَ طَالِبًا'], a: 'خَمْسَةَ عَشَرَ طَالِبًا' },
          { t: 'fill', s: 'بَقِيتُ هُنَاكَ ___ أَيَّامٍ', tr: 'Orada sekiz gün kaldım.', hint: 'sekiz', options: ['ثَمَانِيَةَ', 'ثَمَانِيَ', 'ثَمَانِ'], a: 'ثَمَانِيَةَ' },
          { q: 'Cinsiyet kuralında sayılanın hangi biçimine bakılır?', options: ['tekiline', 'çoğuluna', 'sıfatına', 'fiiline'], a: 'tekiline' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 41. İstisna */
  {
    id: 'istisna', n: 41, level: 'İleri', glyph: 'إ', ar: 'الِاسْتِثْنَاءُ', name: 'İstisna: "-den başka"',
    desc: 'Hariç tutmak: {{نَجَحَ الطُّلَّابُ إِلَّا عَلِيًّا}}, {{مَا جَاءَ إِلَّا أَحْمَدُ}}, {{غَيْرَ}}, {{سِوَى}}.',
    long: 'إِلَّا ile istisna ve müstesnanın i\'rabı (tam olumlu, tam olumsuz, eksik cümle: hasr); غَيْرُ ve سِوَى sonrası tamlama; "sadece" anlamı veren مَا ... إِلَّا.',
    tags: 'istisna illa gayr siva müstesna hasr sadece başka hariç except only',
    readMins: 11,
    intro: '"Ali <b>hariç</b> herkes geçti", "<b>Sadece</b> Ahmed geldi". Arapçada bu anlamlar {{إِلَّا}}, {{غَيْرُ}} ve {{سِوَى}} ile verilir. Özellikle {{مَا ... إِلَّا}} kalıbı "sadece" demenin en güçlü yoludur ve Kur\'an\'da, şiirde ve haberlerde çok sık geçer.',
    lesson: [
      {
        h: 'إِلَّا: "hariç"',
        p: ['Cümle tam ve olumluysa {{إِلَّا}}\'dan sonraki isim (müstesna) <b>mansub</b> olur: {{نَجَحَ الطُّلَّابُ إِلَّا عَلِيًّا}} "Ali hariç öğrenciler geçti."'],
        ex: [
          { ar: 'حَضَرَ الْمُوَظَّفُونَ إِلَّا مُوَظَّفًا وَاحِدًا', tl: "hadara'l-muvazzafûne illâ muvazzafen vâhiden", tr: 'Bir çalışan hariç herkes geldi.', en: 'All the employees came except one.' },
          { ar: 'أَكَلْتُ الطَّعَامَ إِلَّا السَّمَكَ', tl: "ekeltu't-ta‘âme ille's-semek", tr: 'Balık hariç yemeği yedim.', en: 'I ate the food except the fish.' }
        ]
      },
      {
        h: 'مَا ... إِلَّا: "sadece"',
        p: [
          'Cümle olumsuz ve eksikse (hariç tutulan şeyin dışında bir şey söylenmemişse) {{إِلَّا}}\'dan sonraki kelime cümledeki <b>görevine göre</b> okunur. Anlam "sadece"dir. Buna hasr denir.',
          '{{مَا جَاءَ إِلَّا أَحْمَدُ}} "Sadece Ahmed geldi." (özne, merfu), {{مَا رَأَيْتُ إِلَّا أَحْمَدَ}} "Sadece Ahmed\'i gördüm." (nesne, mansub), {{مَا سَلَّمْتُ إِلَّا عَلَى أَحْمَدَ}} "Sadece Ahmed\'e selam verdim."'
        ],
        ex: [
          { ar: 'لَا إِلٰهَ إِلَّا اللّٰهُ', tl: "lâ ilâhe illallâh", tr: 'Allah\'tan başka ilah yoktur.', en: 'There is no god but God.' },
          { ar: 'مَا هٰذَا إِلَّا بِدَايَةٌ', tl: "mâ hâzâ illâ bidâye", tr: 'Bu sadece bir başlangıç.', en: 'This is only a beginning.' },
          { ar: 'لَا أَشْرَبُ إِلَّا الْمَاءَ', tl: "lâ eşrabu ille'l-mâ'", tr: 'Sadece su içerim.', en: 'I only drink water.' }
        ],
        cmp: { tr: 'Türkçede "sadece, yalnızca" kelimesiyle söylenir; Arapçada olumsuz + {{إِلَّا}} daha vurguludur.', en: 'İngilizcedeki "nothing but", "only" yapılarına karşılık gelir.' }
      },
      {
        h: 'غَيْرُ ve سِوَى',
        p: [
          '{{غَيْرُ}} ve {{سِوَى}} "-den başka" demektir. Arkalarından gelen isim her zaman <b>mecrur</b> olur (tamlama): {{نَجَحَ الطُّلَّابُ غَيْرَ عَلِيٍّ}}.',
          '{{غَيْر}} kelimesinin kendisi, {{إِلَّا}}\'dan sonraki ismin alacağı harekeyi alır: {{مَا جَاءَ غَيْرُ أَحْمَدَ}} "Ahmed\'den başkası gelmedi."',
          '{{غَيْرُ}} sıfatlara gelince "-sız, gayri" anlamı da verir: {{غَيْرُ مُمْكِنٍ}} "imkânsız", {{غَيْرُ رَسْمِيٍّ}} "gayri resmî".'
        ],
        ex: [
          { ar: 'لَيْسَ عِنْدِي صَدِيقٌ سِوَاكَ', tl: "leyse ‘indî sadîkun sivâk", tr: 'Senden başka arkadaşım yok.', en: 'I have no friend but you.' },
          { ar: 'هٰذَا الطَّرِيقُ غَيْرُ آمِنٍ', tl: "hâze't-tarîku gayru âmin", tr: 'Bu yol güvenli değil.', en: 'This road is not safe.' }
        ]
      }
    ],
    keys: [
      'Tam olumlu cümlede {{إِلَّا}}\'dan sonra mansub: {{نَجَحَ الطُّلَّابُ إِلَّا عَلِيًّا}}.',
      'Olumsuz eksik cümlede ({{مَا ... إِلَّا}}) kelime görevine göre okunur ve "sadece" anlamı çıkar.',
      '{{غَيْرُ}} ve {{سِوَى}}\'dan sonra isim mecrurdur: {{غَيْرَ عَلِيٍّ}}.',
      '{{غَيْرُ}} sıfatla "-sız": {{غَيْرُ مُمْكِنٍ}} imkânsız.'
    ],
    mistakes: [
      { bad: 'نَجَحَ الطُّلَّابُ إِلَّا عَلِيٌّ', good: 'نَجَحَ الطُّلَّابُ إِلَّا عَلِيًّا', why: 'Tam olumlu cümlede müstesna mansubdur.' },
      { bad: 'مَا جَاءَ إِلَّا أَحْمَدَ', good: 'مَا جَاءَ إِلَّا أَحْمَدُ', why: 'Eksik cümlede kelime görevine göre okunur; burada öznedir.' },
      { bad: 'غَيْرَ عَلِيًّا', good: 'غَيْرَ عَلِيٍّ', why: '{{غَيْرُ}}\'dan sonra isim mecrurdur.' }
    ],
    words: [
      { ar: 'إِلَّا', tl: 'illâ', tr: 'hariç; (olumsuzla) sadece', en: 'except; only' },
      { ar: 'غَيْر', tl: 'gayr', tr: 'başka; -sız', en: 'other than; non-' },
      { ar: 'سِوَى', tl: 'sivâ', tr: '-den başka', en: 'except' },
      { ar: 'اِسْتِثْنَاء', tl: 'istisnâ', tr: 'istisna', en: 'exception' },
      { ar: 'بِدَايَة', tl: 'bidâye', tr: 'başlangıç', en: 'beginning' },
      { ar: 'مُمْكِن', tl: 'mumkin', tr: 'mümkün', en: 'possible' },
      { ar: 'رَسْمِيّ', tl: 'resmiyy', tr: 'resmî', en: 'official' },
      { ar: 'آمِن', tl: 'âmin', tr: 'güvenli', en: 'safe' },
      { ar: 'سَمَك', tl: 'semek', tr: 'balık', en: 'fish' },
      { ar: 'طَعَام', tl: "ta‘âm", tr: 'yemek', en: 'food' }
    ],
    acts: [
      { type: 'flash', title: 'İstisna kartları', desc: 'İstisna kelimelerini kartlarla öğren.', glyph: 'إِلَّا', items: null },
      {
        type: 'match', title: 'Cümle ve anlam', desc: 'Arapça cümleyi Türkçesiyle eşleştir.', glyph: 'غَيْر',
        items: [['مَا جَاءَ إِلَّا أَحْمَدُ', 'Sadece Ahmed geldi.'], ['نَجَحُوا إِلَّا عَلِيًّا', 'Ali hariç geçtiler.'], ['لَا أَشْرَبُ إِلَّا الْمَاءَ', 'Sadece su içerim.'], ['غَيْرُ مُمْكِنٍ', 'imkânsız'], ['سِوَاكَ', 'senden başka'], ['مَا هٰذَا إِلَّا بِدَايَةٌ', 'Bu sadece bir başlangıç.']]
      },
      {
        type: 'mc', title: 'Doğru son', desc: 'Müstesnanın doğru hâlini seç.', glyph: 'سِوَى',
        items: [
          { q: '{{حَضَرَ الطُّلَّابُ إِلَّا ___}} (Halid)', options: ['خَالِدًا', 'خَالِدٌ', 'خَالِدٍ', 'خَالِدُ'], a: 'خَالِدًا' },
          { q: '{{مَا نَجَحَ إِلَّا ___}} (Halid)', options: ['خَالِدٌ', 'خَالِدًا', 'خَالِدٍ', 'خَالِدَ'], a: 'خَالِدٌ', why: 'Eksik cümle: Halid öznedir.' },
          { q: '{{مَا قَرَأْتُ إِلَّا ___}} (bir kitap)', options: ['كِتَابًا', 'كِتَابٌ', 'كِتَابٍ', 'الْكِتَابُ'], a: 'كِتَابًا' },
          { q: '{{نَجَحَ الطُّلَّابُ غَيْرَ ___}} (Ali)', options: ['عَلِيٍّ', 'عَلِيًّا', 'عَلِيٌّ', 'عَلِيُّ'], a: 'عَلِيٍّ' },
          { q: '"Gayri resmî" hangisidir?', options: ['غَيْرُ رَسْمِيٍّ', 'إِلَّا رَسْمِيًّا', 'سِوَى رَسْمِيٍّ', 'لَا رَسْمِيٌّ'], a: 'غَيْرُ رَسْمِيٍّ' },
          { q: '"Sadece su içerim." hangisidir?', options: ['لَا أَشْرَبُ إِلَّا الْمَاءَ', 'أَشْرَبُ إِلَّا الْمَاءَ', 'لَا أَشْرَبُ غَيْرَ الْمَاءَ', 'مَا أَشْرَبُ الْمَاءَ'], a: 'لَا أَشْرَبُ إِلَّا الْمَاءَ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'İstisna cümlesini tamamla.', glyph: '___',
        items: [
          { s: 'أَكَلْتُ الطَّعَامَ ___ السَّمَكَ', tr: 'Balık hariç yemeği yedim.', hint: 'hariç', options: ['إِلَّا', 'غَيْرُ', 'لَا'], a: 'إِلَّا' },
          { s: 'لَيْسَ عِنْدِي صَدِيقٌ ___', tr: 'Senden başka arkadaşım yok.', hint: 'senden başka', options: ['سِوَاكَ', 'إِلَّاكَ', 'غَيْرُكَ'], a: 'سِوَاكَ' },
          { s: 'مَا ___ إِلَّا أَنْتَ', tr: 'Sadece sen kaldın.', hint: 'kaldı', options: ['بَقِيَ', 'بَقِيتَ', 'يَبْقَى'], a: 'بَقِيَ', why: 'Fiil özneden önce: tekil erkek.' },
          { s: 'هٰذَا الطَّرِيقُ ___ آمِنٍ', tr: 'Bu yol güvenli değil.', hint: '-sız', options: ['غَيْرُ', 'إِلَّا', 'سِوَى'], a: 'غَيْرُ' },
          { s: 'حَضَرَ الْجَمِيعُ إِلَّا ___', tr: 'Ahmed hariç herkes geldi.', hint: 'Ahmed', options: ['أَحْمَدَ', 'أَحْمَدُ', 'أَحْمَدٍ'], a: 'أَحْمَدَ' }
        ]
      },
      {
        type: 'test', title: 'İstisna testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{غَيْر}}\'den sonraki isim hangi hâldedir?', options: ['mecrur', 'mansub', 'merfu', 'mebni'], a: 'mecrur' },
          { t: 'tf', s: 'مَا ... إِلَّا kalıbı "sadece" anlamı verir.', a: true },
          { t: 'tf', s: 'Tam olumlu cümlede إِلَّا\'dan sonraki isim merfu olur.', a: false, why: 'Mansub olur.' },
          { t: 'order', w: ['مَا', 'جَاءَ', 'إِلَّا', 'أَحْمَدُ'], tr: 'Sadece Ahmed geldi.' },
          { t: 'order', w: ['نَجَحَ', 'الطُّلَّابُ', 'إِلَّا', 'عَلِيًّا'], tr: 'Ali hariç öğrenciler geçti.' },
          { q: '{{لَا إِلٰهَ إِلَّا اللّٰهُ}} cümlesinde {{إِلَّا}} ne anlam verir?', options: ['-den başka', 've', 'çünkü', 'ama'], a: '-den başka' },
          { t: 'fill', s: 'هٰذَا ___ مُمْكِنٍ', tr: 'Bu imkânsız.', hint: '-sız', options: ['غَيْرُ', 'إِلَّا', 'سِوَى'], a: 'غَيْرُ' },
          { q: '"Sadece bir kitap okudum."', options: ['مَا قَرَأْتُ إِلَّا كِتَابًا', 'قَرَأْتُ إِلَّا كِتَابًا', 'مَا قَرَأْتُ إِلَّا كِتَابٌ', 'قَرَأْتُ غَيْرَ كِتَابٍ'], a: 'مَا قَرَأْتُ إِلَّا كِتَابًا' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 42. Nida */
  {
    id: 'nida', n: 42, level: 'İleri', glyph: 'ي', ar: 'النِّدَاءُ', name: 'Nida: Seslenme',
    desc: 'Birine seslenmek: {{يَا أَحْمَدُ}}, {{يَا طَالِبُ}}, {{يَا عَبْدَ اللّٰهِ}}, {{يَا أَيُّهَا النَّاسُ}}, {{أَيَّتُهَا الطَّالِبَةُ}}.',
    long: 'يَا ile seslenme; seslenilen ismin (münada) i\'rabı: tek kelime özel isim ve belirli kişi ötreli, tamlama ve belirsiz kişi üstünlü; الـ\'li kelimeye أَيُّهَا / أَيَّتُهَا ile seslenme; birinci tekil zamirle seslenme (يَا رَبِّ، يَا أُمِّي).',
    tags: 'nida seslenme münada ya eyyuha eyyetuha ya rabbi vocative',
    readMins: 10,
    intro: 'Sınıfta "{{يَا أُسْتَاذُ}}", mektuplarda "{{أَيُّهَا الْأَصْدِقَاءُ}}", dualarda "{{يَا رَبِّ}}": seslenme her yerde. Bu derste {{يَا}}\'dan sonra kelimenin sonunun neden bazen ötre, bazen üstün olduğunu öğreneceksin.',
    lesson: [
      {
        h: 'Ötreli münada',
        p: ['Seslenilen kelime tek kelimelik bir özel isimse ya da karşındaki belli bir kişiyse <b>tenvinsiz ötre</b> alır: {{يَا أَحْمَدُ}}, {{يَا فَاطِمَةُ}}, {{يَا طَالِبُ}} (karşındaki öğrenci), {{يَا رِجَالُ}}.'],
        ex: [
          { ar: 'يَا زَيْنَبُ، تَعَالَيْ', tl: "yâ Zeynebu, te‘âley", tr: 'Zeyneb, gel.', en: 'Zaynab, come.' },
          { ar: 'يَا أُسْتَاذُ، عِنْدِي سُؤَالٌ', tl: "yâ ustâzu, ‘indî su'âl", tr: 'Hocam, bir sorum var.', en: 'Teacher, I have a question.' }
        ]
      },
      {
        h: 'Üstünlü münada',
        p: [
          'Seslenilen kelime bir tamlamanın ilk öğesiyse <b>üstün</b> alır: {{يَا عَبْدَ اللّٰهِ}}, {{يَا طُلَّابَ الْجَامِعَةِ}}, {{يَا صَاحِبَ الْبَيْتِ}}.',
          'Belli olmayan birine sesleniliyorsa tenvinli üstün alır: {{يَا رَجُلًا خُذْ بِيَدِي}} "Ey (herhangi bir) adam, elimden tut!"'
        ],
        ex: [
          { ar: 'يَا أَهْلَ الْقَرْيَةِ', tl: "yâ ehle'l-karye", tr: 'Ey köy halkı!', en: 'O people of the village!' },
          { ar: 'يَا أَبَا خَالِدٍ', tl: 'yâ ebâ Hâlid', tr: 'Ey Halid\'in babası!', en: 'O father of Khalid!' }
        ],
        tips: ['Beş isim tamlamada üstünle {{ا}} alır: {{يَا أَبَا بَكْرٍ}}, {{يَا أَخَا الْعَرَبِ}}.']
      },
      {
        h: 'الـ\'li kelimeye seslenme',
        p: ['{{يَا}} doğrudan {{الـ}}\'li kelimeye gelmez; araya {{أَيُّهَا}} (erkek) ya da {{أَيَّتُهَا}} (dişi) girer, kelime ötreli kalır: {{يَا أَيُّهَا النَّاسُ}}, {{أَيَّتُهَا الطَّالِبَاتُ}}. {{يَا}} çoğu zaman düşer.'],
        ex: [
          { ar: 'أَيُّهَا الطُّلَّابُ، اِسْمَعُوا جَيِّدًا', tl: "eyyuhe't-tullâbu, isme‘û ceyyiden", tr: 'Öğrenciler, iyi dinleyin.', en: 'Students, listen carefully.' },
          { ar: 'أَيَّتُهَا الْأُمَّهَاتُ', tl: "eyyetuhe'l-ummehât", tr: 'Ey anneler!', en: 'O mothers!' }
        ]
      },
      {
        h: 'Benim ... : يَا رَبِّ، يَا أُمِّي',
        p: ['"Benim" zamiri ({{ـِي}}) olan kelimelerde seslenmede {{ي}} çoğunlukla düşer, yalnızca esre kalır: {{يَا رَبِّ}} "Rabbim!", {{يَا قَوْمِ}} "Ey kavmim!". Günlük dilde {{يَا أُمِّي}}, {{يَا أَبِي}} de denir; {{يَا أَبَتِ}} ve {{يَا أُمَّاهُ}} edebî biçimlerdir.'],
        tips: ['Mektup ve konuşma başlıklarında sık kalıplar: {{أَيُّهَا الْإِخْوَةُ وَالْأَخَوَاتُ}} "Değerli kardeşler", {{أَيُّهَا الْحُضُورُ الْكِرَامُ}} "Değerli katılımcılar".']
      }
    ],
    keys: [
      'Tek kelime özel isim ve belli kişi: ötre, tenvinsiz: {{يَا أَحْمَدُ}}, {{يَا طَالِبُ}}.',
      'Tamlamanın ilk öğesi: üstün: {{يَا عَبْدَ اللّٰهِ}}, {{يَا أَبَا بَكْرٍ}}.',
      '{{الـ}}\'li kelimeye {{أَيُّهَا / أَيَّتُهَا}} ile: {{يَا أَيُّهَا النَّاسُ}}.',
      '"Benim" zamirinde {{ي}} düşebilir: {{يَا رَبِّ}}.'
    ],
    mistakes: [
      { bad: 'يَا أَحْمَدٌ', good: 'يَا أَحْمَدُ', why: 'Münada özel isim tenvin almaz.' },
      { bad: 'يَا عَبْدُ اللّٰهِ', good: 'يَا عَبْدَ اللّٰهِ', why: 'Tamlamada münada üstünlüdür.' },
      { bad: 'يَا الطُّلَّابُ', good: 'يَا أَيُّهَا الطُّلَّابُ', why: '{{الـ}}\'li kelimeye {{أَيُّهَا}} ile seslenilir.' }
    ],
    words: [
      { ar: 'يَا', tl: 'yâ', tr: 'ey (seslenme)', en: 'O (vocative)' },
      { ar: 'أَيُّهَا', tl: 'eyyuhâ', tr: 'ey (erkek, الـ\'li kelimeye)', en: 'O (m.)' },
      { ar: 'أَيَّتُهَا', tl: 'eyyetuhâ', tr: 'ey (dişi, الـ\'li kelimeye)', en: 'O (f.)' },
      { ar: 'نِدَاء', tl: 'nidâ', tr: 'seslenme', en: 'vocative' },
      { ar: 'أَهْل', tl: 'ehl', tr: 'halk, aile', en: 'people, family' },
      { ar: 'صَاحِب', tl: 'sâhib', tr: 'sahip, arkadaş', en: 'owner, companion' },
      { ar: 'قَوْم', tl: 'kavm', tr: 'kavim, topluluk', en: 'people, tribe' },
      { ar: 'حُضُور', tl: 'hudûr', tr: 'katılımcılar, hazır bulunanlar', en: 'attendees' },
      { ar: 'كِرَام', tl: 'kirâm', tr: 'değerli, saygın (çoğul)', en: 'honourable' },
      { ar: 'رَبّ', tl: 'rabb', tr: 'Rab', en: 'Lord' }
    ],
    acts: [
      { type: 'flash', title: 'Nida kartları', desc: 'Seslenme kelimelerini kartlarla öğren.', glyph: 'يَا', items: null },
      {
        type: 'match', title: 'Seslenme ve anlam', desc: 'Seslenmeyi anlamıyla eşleştir.', glyph: 'أَيُّهَا',
        items: [['يَا أُسْتَاذُ', 'Hocam!'], ['يَا عَبْدَ اللّٰهِ', 'Ey Abdullah!'], ['يَا أَيُّهَا النَّاسُ', 'Ey insanlar!'], ['يَا رَبِّ', 'Rabbim!'], ['يَا أَهْلَ الْقَرْيَةِ', 'Ey köy halkı!'], ['أَيَّتُهَا الطَّالِبَاتُ', 'Kız öğrenciler!']]
      },
      {
        type: 'mc', title: 'Doğru son', desc: 'Münadanın doğru biçimini seç.', glyph: 'نِدَاء',
        items: [
          { q: '"Ey Halid!"', options: ['يَا خَالِدُ', 'يَا خَالِدٌ', 'يَا خَالِدًا', 'يَا خَالِدِ'], a: 'يَا خَالِدُ' },
          { q: '"Ey üniversite öğrencileri!"', options: ['يَا طُلَّابَ الْجَامِعَةِ', 'يَا طُلَّابُ الْجَامِعَةِ', 'يَا الطُّلَّابُ الْجَامِعَةُ', 'يَا طُلَّابٌ الْجَامِعَةُ'], a: 'يَا طُلَّابَ الْجَامِعَةِ' },
          { q: '"Ey öğretmenler!" (الْمُعَلِّمُونَ)', options: ['أَيُّهَا الْمُعَلِّمُونَ', 'يَا الْمُعَلِّمُونَ', 'أَيَّتُهَا الْمُعَلِّمُونَ', 'يَا مُعَلِّمِينَ'], a: 'أَيُّهَا الْمُعَلِّمُونَ' },
          { q: '"Ey Ebu Bekir!"', options: ['يَا أَبَا بَكْرٍ', 'يَا أَبُو بَكْرٍ', 'يَا أَبِي بَكْرٍ', 'يَا أَبُ بَكْرٍ'], a: 'يَا أَبَا بَكْرٍ' },
          { q: '"Ey anneler!" (الْأُمَّهَاتُ)', options: ['أَيَّتُهَا الْأُمَّهَاتُ', 'أَيُّهَا الْأُمَّهَاتُ', 'يَا الْأُمَّهَاتُ', 'يَا أُمَّهَاتِ'], a: 'أَيَّتُهَا الْأُمَّهَاتُ' },
          { q: '{{يَا رَبِّ}} kelimesindeki eksik harf hangisi?', options: ['ي (benim)', 'ا', 'و', 'ن'], a: 'ي (benim)' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Seslenmeyi tamamla.', glyph: '___',
        items: [
          { s: 'يَا ___، عِنْدِي سُؤَالٌ', tr: 'Hocam, bir sorum var.', hint: 'hoca', options: ['أُسْتَاذُ', 'أُسْتَاذًا', 'الْأُسْتَاذُ'], a: 'أُسْتَاذُ' },
          { s: '___ الطُّلَّابُ، اِسْمَعُوا', tr: 'Öğrenciler, dinleyin.', hint: 'erkek', options: ['أَيُّهَا', 'أَيَّتُهَا', 'يَا'], a: 'أَيُّهَا' },
          { s: 'يَا ___ الْبَيْتِ', tr: 'Ey ev sahibi!', hint: 'sahip', options: ['صَاحِبَ', 'صَاحِبُ', 'صَاحِبٌ'], a: 'صَاحِبَ' },
          { s: 'يَا ___، تَعَالَيْ', tr: 'Meryem, gel.', hint: 'Meryem', options: ['مَرْيَمُ', 'مَرْيَمَ', 'مَرْيَمٌ'], a: 'مَرْيَمُ' },
          { s: '___ الْحُضُورُ الْكِرَامُ', tr: 'Değerli katılımcılar', hint: 'erkek / karışık', options: ['أَيُّهَا', 'أَيَّتُهَا', 'يَا'], a: 'أَيُّهَا' }
        ]
      },
      {
        type: 'test', title: 'Nida testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: 'Tamlamanın ilk öğesi münada olunca hangi harekeyi alır?', options: ['üstün', 'ötre', 'esre', 'tenvinli ötre'], a: 'üstün' },
          { t: 'tf', s: 'يَا doğrudan الـ\'li kelimeye gelebilir: يَا الطَّالِبُ.', a: false, why: 'Araya {{أَيُّهَا / أَيَّتُهَا}} girer.' },
          { t: 'tf', s: 'يَا أَحْمَدُ doğrudur.', a: true },
          { t: 'order', w: ['يَا', 'أَيُّهَا', 'النَّاسُ'], tr: 'Ey insanlar!' },
          { t: 'order', w: ['يَا', 'أَهْلَ', 'الْمَدِينَةِ'], tr: 'Ey şehir halkı!' },
          { q: '{{يَا قَوْمِ}} ne demektir?', options: ['Ey kavmim!', 'Ey kavim!', 'Kavmin', 'Kalk!'], a: 'Ey kavmim!' },
          { t: 'fill', s: 'يَا ___ اللّٰهِ', tr: 'Ey Abdullah!', hint: 'tamlama', options: ['عَبْدَ', 'عَبْدُ', 'عَبْدٌ'], a: 'عَبْدَ' },
          { q: '"Değerli kardeşler" hangisidir?', options: ['أَيُّهَا الْإِخْوَةُ', 'يَا الْإِخْوَةُ', 'أَيُّهَا إِخْوَةً', 'يَا إِخْوَةُ الْكِرَامُ'], a: 'أَيُّهَا الْإِخْوَةُ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 43. Haber dili */
  {
    id: 'haber-dili', n: 43, level: 'İleri', glyph: 'خ', ar: 'لُغَةُ الْأَخْبَارِ', name: 'Haber Dili',
    desc: 'Gazete ve haber Arapçası: {{أَعْلَنَتِ الْوِزَارَةُ}}, {{وَفْقًا لِـ}}, {{قَامَ بِـ}}, {{تَمَّ + masdar}}, {{أَشَارَ إِلَى أَنَّ}}.',
    long: 'Haber metinlerinin kalıpları: fiil başta cümle, aktarma fiilleri (قَالَ، أَكَّدَ، أَشَارَ، أَعْلَنَ), قَامَ بِـ ve تَمَّ + masdar ile edilgen anlatım, sık kullanılan bağlaçlar (وَفْقًا لِـ، فِي إِطَارِ، مِنْ جِهَةٍ أُخْرَى) ve kısa bir haber metni.',
    tags: 'haber dili gazete medya akhbar alana akkada ashara tamma qama bi wafqan news media arabic MSA',
    readMins: 13,
    intro: 'Haber Arapçası, Modern Standart Arapçanın en düzenli ve en kalıplaşmış türüdür. Birkaç düzine kalıbı öğrenen biri Arap kanallarının haber sitelerindeki metinlerin büyük kısmını takip edebilir. Bu derste bu kalıpları ve kısa bir haber metnini göreceksin.',
    lesson: [
      {
        h: 'Fiil başta, kaynak hemen arkada',
        p: ['Haber cümlesi çoğunlukla fiille başlar, ardından kaynak gelir: {{أَعْلَنَتْ وِزَارَةُ التَّعْلِيمِ ...}} "Eğitim Bakanlığı ... açıkladı." Fiil tekildir ve kaynağın cinsiyetine uyar ({{وِزَارَة}} dişil → {{أَعْلَنَتْ}}).'],
        table: {
          cols: ['Fiil', 'Anlam', 'Kalıp'],
          rows: [
            ['قَالَ', 'dedi', 'قَالَ إِنَّ ...'],
            ['أَعْلَنَ', 'açıkladı, duyurdu', 'أَعْلَنَ أَنَّ ... / أَعْلَنَ عَنْ ...'],
            ['أَكَّدَ', 'vurguladı, teyit etti', 'أَكَّدَ أَنَّ ...'],
            ['أَشَارَ', 'işaret etti, belirtti', 'أَشَارَ إِلَى أَنَّ ...'],
            ['أَضَافَ', 'ekledi', 'وَأَضَافَ أَنَّ ...'],
            ['أَفَادَ', 'bildirdi', 'أَفَادَتْ مَصَادِرُ ...']
          ]
        },
        tips: ['{{قَالَ}}\'den sonra {{إِنَّ}}, diğer aktarma fiillerinden sonra {{أَنَّ}} gelir.']
      },
      {
        h: 'قَامَ بِـ ve تَمَّ',
        p: [
          'Haber dili fiil yerine sık sık <b>masdar</b> kullanır. {{قَامَ بِـ}} + masdar "...yaptı" demektir: {{قَامَ الرَّئِيسُ بِزِيَارَةٍ إِلَى ...}} "Cumhurbaşkanı ...ya bir ziyaret yaptı."',
          '{{تَمَّ}} + masdar edilgen anlam verir ve meçhul fiilin yerini tutar: {{تَمَّ افْتِتَاحُ الْمَتْحَفِ}} "Müze açıldı (müzenin açılışı gerçekleşti)."'
        ],
        ex: [
          { ar: 'تَمَّ تَأْجِيلُ الْمُبَارَاةِ بِسَبَبِ الْأَمْطَارِ', tl: "temme te'cîlu'l-mubârâti bi-sebebi'l-emtâr", tr: 'Maç yağmurlar nedeniyle ertelendi.', en: 'The match was postponed due to the rain.' },
          { ar: 'قَامَتِ الشُّرْطَةُ بِإِغْلَاقِ الطَّرِيقِ', tl: "kâmeti'ş-şurtatu bi-iglâki't-tarîk", tr: 'Polis yolu kapattı.', en: 'The police closed the road.' }
        ]
      },
      {
        h: 'Bağlayıcı kalıplar',
        table: {
          cols: ['Kalıp', 'Anlam'],
          rows: [
            ['وَفْقًا لِـ', '...e göre'],
            ['بِحَسَبِ', '...e göre'],
            ['فِي إِطَارِ', '... çerçevesinde'],
            ['بِسَبَبِ', '... nedeniyle'],
            ['مِنْ جِهَةٍ أُخْرَى', 'öte yandan'],
            ['فِي الْوَقْتِ نَفْسِهِ', 'aynı zamanda'],
            ['عَلَى صَعِيدٍ آخَرَ', 'başka bir gelişmede'],
            ['يُذْكَرُ أَنَّ', 'belirtmek gerekir ki']
          ]
        }
      },
      {
        h: 'Kısa bir haber',
        p: ['Aşağıdaki haberi cümle cümle oku. Öğrendiğin kalıpları bulmaya çalış.'],
        ex: [
          { ar: 'أَعْلَنَتْ وِزَارَةُ التَّعْلِيمِ أَمْسِ عَنْ بَرْنَامَجٍ جَدِيدٍ لِتَعْلِيمِ اللُّغَاتِ.', tl: "a‘lenet vizâretu't-ta‘lîmi emsi ‘an bernâmecin cedîdin li-ta‘lîmi'l-lugât", tr: 'Eğitim Bakanlığı dün dil öğretimi için yeni bir program açıkladı.', en: 'The Ministry of Education announced a new language teaching programme yesterday.' },
          { ar: 'وَقَالَ الْوَزِيرُ إِنَّ الْبَرْنَامَجَ سَيَبْدَأُ فِي شَهْرِ سِبْتَمْبَر.', tl: "ve kâle'l-vezîru inne'l-bernâmece se-yebde'u fî şehri sibtembir", tr: 'Bakan, programın eylül ayında başlayacağını söyledi.', en: 'The minister said the programme would start in September.' },
          { ar: 'وَأَشَارَ إِلَى أَنَّهُ تَمَّ تَدْرِيبُ أَلْفِ مُعَلِّمٍ فِي إِطَارِ الْمَشْرُوعِ.', tl: "ve eşâra ilâ ennehû temme tedrîbu elfi mu‘allimin fî itâri'l-meşrû‘", tr: 'Proje çerçevesinde bin öğretmenin eğitildiğini belirtti.', en: 'He noted that a thousand teachers had been trained within the project.' },
          { ar: 'وَوَفْقًا لِلْوِزَارَةِ، سَيَسْتَفِيدُ مِنَ الْبَرْنَامَجِ نِصْفُ مِلْيُونِ طَالِبٍ.', tl: "ve vefkan li'l-vizâre, se-yestefîdu mine'l-bernâmeci nısfu milyûni tâlib", tr: 'Bakanlığa göre programdan yarım milyon öğrenci yararlanacak.', en: 'According to the ministry, half a million students will benefit from the programme.' }
        ]
      }
    ],
    keys: [
      'Haber cümlesi fiille başlar, fiil kaynağın cinsiyetine uyar: {{أَعْلَنَتِ الْوِزَارَةُ}}.',
      'Aktarma: {{قَالَ إِنَّ}}, {{أَكَّدَ أَنَّ}}, {{أَشَارَ إِلَى أَنَّ}}.',
      '{{قَامَ بِـ}} + masdar "yaptı"; {{تَمَّ}} + masdar edilgen: {{تَمَّ تَأْجِيلُ الْمُبَارَاةِ}}.',
      'Bağlayıcılar: {{وَفْقًا لِـ}}, {{فِي إِطَارِ}}, {{مِنْ جِهَةٍ أُخْرَى}}.'
    ],
    mistakes: [
      { bad: 'أَعْلَنَ الْوِزَارَةُ', good: 'أَعْلَنَتِ الْوِزَارَةُ', why: '{{وِزَارَة}} dişildir; fiil uyar.' },
      { bad: 'أَكَّدَ إِنَّ ...', good: 'أَكَّدَ أَنَّ ...', why: '{{إِنَّ}} yalnızca {{قَالَ}}\'den sonra gelir.' },
      { bad: 'تَمَّ افْتِتَاحَ الْمَتْحَفِ', good: 'تَمَّ افْتِتَاحُ الْمَتْحَفِ', why: '{{تَمَّ}}\'nin öznesi olan masdar merfudur.' }
    ],
    words: [
      { ar: 'وِزَارَة', tl: 'vizâre', tr: 'bakanlık', en: 'ministry' },
      { ar: 'وَزِير', tl: 'vezîr', tr: 'bakan', en: 'minister' },
      { ar: 'رَئِيس', tl: 'reîs', tr: 'başkan, cumhurbaşkanı', en: 'president' },
      { ar: 'أَعْلَنَ', tl: "a‘lene", tr: 'açıkladı, duyurdu', en: 'announced' },
      { ar: 'أَكَّدَ', tl: 'ekkede', tr: 'vurguladı', en: 'stressed' },
      { ar: 'أَشَارَ', tl: 'eşâra', tr: 'işaret etti', en: 'indicated' },
      { ar: 'تَمَّ', tl: 'temme', tr: 'gerçekleşti, tamamlandı', en: 'was done' },
      { ar: 'مَشْرُوع', tl: "meşrû‘", tr: 'proje', en: 'project' },
      { ar: 'بَرْنَامَج', tl: 'bernâmec', tr: 'program', en: 'programme' },
      { ar: 'مَصْدَر', tl: 'masdar', tr: 'kaynak', en: 'source' },
      { ar: 'تَأْجِيل', tl: "te'cîl", tr: 'erteleme', en: 'postponement' },
      { ar: 'شُرْطَة', tl: 'şurta', tr: 'polis', en: 'police' }
    ],
    acts: [
      { type: 'flash', title: 'Haber kelimeleri', desc: 'Haber dilinin kelimelerini kartlarla öğren.', glyph: 'خَبَر', items: null },
      {
        type: 'match', title: 'Kalıp ve anlam', desc: 'Haber kalıbını Türkçesiyle eşleştir.', glyph: 'وَفْقًا',
        items: [['وَفْقًا لِـ', '...e göre'], ['فِي إِطَارِ', '... çerçevesinde'], ['بِسَبَبِ', '... nedeniyle'], ['مِنْ جِهَةٍ أُخْرَى', 'öte yandan'], ['أَشَارَ إِلَى أَنَّ', '...dığını belirtti'], ['تَمَّ تَأْجِيلُ', 'ertelendi']]
      },
      {
        type: 'mc', title: 'Haber cümlesi', desc: 'Doğru kalıbı seç.', glyph: 'أَعْلَنَ',
        items: [
          { q: '"Bakanlık açıkladı."', options: ['أَعْلَنَتِ الْوِزَارَةُ', 'أَعْلَنَ الْوِزَارَةُ', 'الْوِزَارَةُ أَعْلَنَ', 'أُعْلِنَتِ الْوِزَارَةُ'], a: 'أَعْلَنَتِ الْوِزَارَةُ' },
          { q: '{{قَالَ الْوَزِيرُ ___ الْوَضْعَ مُسْتَقِرٌّ}}', options: ['إِنَّ', 'أَنَّ', 'لِأَنَّ', 'كَأَنَّ'], a: 'إِنَّ' },
          { q: '{{أَكَّدَ الرَّئِيسُ ___ الِاتِّفَاقَ مُهِمٌّ}}', options: ['أَنَّ', 'إِنَّ', 'لَكِنَّ', 'لَيْتَ'], a: 'أَنَّ' },
          { q: '"Toplantı ertelendi." (تَمَّ ile)', options: ['تَمَّ تَأْجِيلُ الِاجْتِمَاعِ', 'تَمَّ أَجَّلَ الِاجْتِمَاعُ', 'تَمَّ تَأْجِيلَ الِاجْتِمَاعِ', 'تَمَّ الِاجْتِمَاعُ تَأْجِيلًا'], a: 'تَمَّ تَأْجِيلُ الِاجْتِمَاعِ' },
          { q: '{{قَامَتِ الشُّرْطَةُ بِإِغْلَاقِ الطَّرِيقِ}} ne demektir?', options: ['Polis yolu kapattı.', 'Polis yolda kalktı.', 'Yol polise kapandı.', 'Polis yolu açtı.'], a: 'Polis yolu kapattı.' },
          { q: '"...e göre" anlamında olan', options: ['وَفْقًا لِـ', 'بِسَبَبِ', 'فِي إِطَارِ', 'عَلَى صَعِيدٍ آخَرَ'], a: 'وَفْقًا لِـ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Haber cümlesini tamamla.', glyph: '___',
        items: [
          { s: '___ الْمُبَارَاةِ بِسَبَبِ الْأَمْطَارِ', tr: 'Maç yağmur nedeniyle ertelendi.', hint: 'erteleme gerçekleşti', options: ['تَمَّ تَأْجِيلُ', 'قَامَ تَأْجِيلُ', 'تَمَّ أَجَّلَ'], a: 'تَمَّ تَأْجِيلُ' },
          { s: 'أَشَارَ الْوَزِيرُ ___ أَنَّ الْأَسْعَارَ سَتَنْخَفِضُ', tr: 'Bakan fiyatların düşeceğini belirtti.', hint: 'harf-i cer', options: ['إِلَى', 'عَلَى', 'فِي'], a: 'إِلَى' },
          { s: '___ لِلتَّقْرِيرِ، اِرْتَفَعَ عَدَدُ السُّيَّاحِ', tr: 'Rapora göre turist sayısı arttı.', hint: '...e göre', options: ['وَفْقًا', 'بِسَبَبِ', 'فِي إِطَارِ'], a: 'وَفْقًا' },
          { s: 'قَامَ الرَّئِيسُ ___ رَسْمِيَّةٍ إِلَى مِصْرَ', tr: 'Cumhurbaşkanı Mısır\'a resmî bir ziyaret yaptı.', hint: 'بِـ + ziyaret', options: ['بِزِيَارَةٍ', 'زِيَارَةً', 'لِزِيَارَةٍ'], a: 'بِزِيَارَةٍ' },
          { s: '___ مَصَادِرُ أَنَّ الْمُفَاوَضَاتِ مُسْتَمِرَّةٌ', tr: 'Kaynaklar görüşmelerin sürdüğünü bildirdi.', hint: 'bildirdi (dişil)', options: ['أَفَادَتْ', 'أَفَادَ', 'أُفِيدَتْ'], a: 'أَفَادَتْ' }
        ]
      },
      {
        type: 'test', title: 'Haber dili testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{تَمَّ}} + masdar hangi anlamı verir?', options: ['edilgen', 'emir', 'gelecek', 'olumsuzluk'], a: 'edilgen' },
          { t: 'tf', s: 'Haber cümleleri çoğunlukla fiille başlar.', a: true },
          { t: 'tf', s: 'أَكَّدَ fiilinden sonra إِنَّ gelir.', a: false, why: '{{أَكَّدَ أَنَّ}}; {{إِنَّ}} yalnızca {{قَالَ}}\'den sonra.' },
          { t: 'order', w: ['أَعْلَنَتِ', 'الْوِزَارَةُ', 'عَنْ', 'بَرْنَامَجٍ', 'جَدِيدٍ'], tr: 'Bakanlık yeni bir program açıkladı.' },
          { t: 'order', w: ['تَمَّ', 'افْتِتَاحُ', 'الْمَتْحَفِ', 'أَمْسِ'], tr: 'Müze dün açıldı.' },
          { q: '{{مِنْ جِهَةٍ أُخْرَى}} ne demektir?', options: ['öte yandan', 'bu nedenle', 'kaynaklara göre', 'aynı zamanda'], a: 'öte yandan' },
          { t: 'fill', s: 'وَ___ الْوَزِيرُ أَنَّ الْمَشْرُوعَ سَيَنْتَهِي قَرِيبًا', tr: 'Bakan, projenin yakında biteceğini ekledi.', hint: 'ekledi', options: ['أَضَافَ', 'أَضَافَتْ', 'قَالَ'], a: 'أَضَافَ' },
          { q: '{{وَزِير}} kelimesinin anlamı', options: ['bakan', 'bakanlık', 'başkan', 'milletvekili'], a: 'bakan' }
        ]
      }
    ]
  }
];
