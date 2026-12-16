/* Orta seviye (B1) dersleri, 29-37: mezid fiiller, masdar, ism-i fail ve meful, ism-i mevsul, şart, meçhul, nasb ve cezm, hal ve temyiz.
   Yükleme: npx tsx scripts/add-lessons.ts --draft. Anlatım seslendirmesi (narr) henüz yok. */
import type { LessonDraft as T } from './new-lessons';

export const NEW_LESSONS_4: T[] = [
  /* ---------------------------------------------------------------- 29. Mezid fiiller 1 */
  {
    id: 'mezid-1', n: 29, level: 'Orta', glyph: 'ع', ar: 'الْفِعْلُ الْمَزِيدُ', name: 'Fiil Kalıpları 1: Tef\'îl, Müfâale, İf\'âl',
    desc: 'Köke harf ekleyerek yeni anlam: {{عَلِمَ}} bildi → {{عَلَّمَ}} öğretti, {{سَاعَدَ}} yardım etti, {{أَخْرَجَ}} çıkardı.',
    long: 'Mezid (artırılmış) fiillerin ilk üç kalıbı: فَعَّلَ (tef\'îl), فَاعَلَ (müfâale), أَفْعَلَ (if\'âl); anlamları, muzari, emir ve masdarları; Türkçedeki karşılıkları.',
    tags: 'mezid fiil bab kalıp tefil müfaale ifal allame saade ahrace form II III IV derived verbs',
    readMins: 13,
    intro: 'Arapçada üç harfli köke harf eklenerek yeni fiiller türetilir. {{عَلِمَ}} "bildi" fiilinin ortasını şeddeleyince {{عَلَّمَ}} "öğretti" olur. Bu kalıplara <b>bab</b> denir. Bu derste en sık kullanılan üç babı öğreneceksin; Türkçedeki <b>ta\'lim, müsaade, ihraç</b> gibi kelimeler de bu kalıplardan gelir.',
    lesson: [
      {
        h: 'Neden kalıp öğrenmeli?',
        p: [
          'Bir fiilin hangi kalıpta olduğunu tanırsan muzarisini, emrini, masdarını ve ism-i failini <b>tahmin edebilirsin</b>. Her kalıbın kendine özgü bir anlam rengi de vardır.',
          'Batıdaki kitaplar bu kalıpları Roma rakamıyla (II, III, IV) adlandırır; Türk geleneğinde masdarlarıyla anılır: tef\'îl, müfâale, if\'âl.'
        ],
        table: {
          cols: ['Kalıp', 'Mazi', 'Muzari', 'Emir', 'Masdar'],
          rows: [
            ['II. tef\'îl', 'فَعَّلَ', 'يُفَعِّلُ', 'فَعِّلْ', 'تَفْعِيلٌ'],
            ['III. müfâale', 'فَاعَلَ', 'يُفَاعِلُ', 'فَاعِلْ', 'مُفَاعَلَةٌ'],
            ['IV. if\'âl', 'أَفْعَلَ', 'يُفْعِلُ', 'أَفْعِلْ', 'إِفْعَالٌ']
          ]
        },
        tips: ['Üç kalıpta da muzarinin ilk harfi <b>ötreli</b>dir: {{يُعَلِّمُ، يُسَاعِدُ، يُخْرِجُ}}. Muzariyi görünce mezid fiil olduğunu buradan anlarsın.']
      },
      {
        h: 'فَعَّلَ: ettirmek ve çokça yapmak',
        p: ['Orta harf şeddelenir. Çoğunlukla fiili <b>ettirgen</b> yapar ya da <b>çokluk</b> bildirir: {{عَلِمَ}} bildi → {{عَلَّمَ}} öğretti (bildirdi), {{كَسَرَ}} kırdı → {{كَسَّرَ}} paramparça etti.'],
        ex: [
          { ar: 'يُعَلِّمُ الْأُسْتَاذُ اللُّغَةَ الْعَرَبِيَّةَ', tl: "yu‘allimu'l-ustâzu'l-lugate'l-‘arabiyye", tr: 'Hoca Arapça öğretiyor.', en: 'The teacher teaches Arabic.' },
          { ar: 'رَتَّبْتُ غُرْفَتِي', tl: 'rattebtu gurfetî', tr: 'Odamı topladım.', en: 'I tidied my room.' },
          { ar: 'نَظِّفِ الْمَطْبَخَ مِنْ فَضْلِكَ', tl: "nazzifi'l-matbaha min fadlik", tr: 'Lütfen mutfağı temizle.', en: 'Please clean the kitchen.' }
        ],
        tips: ['Türkçede: <b>ta\'lim</b> ({{تَعْلِيم}}), <b>tertip</b> ({{تَرْتِيب}}), <b>tanzim</b> ({{تَنْظِيم}}), <b>tecrübe</b> ({{تَجْرِبَة}}).']
      },
      {
        h: 'فَاعَلَ: biriyle birlikte yapmak',
        p: ['İlk harften sonra uzun â gelir. Çoğunlukla eylemin <b>bir başkasına yönelik</b> ya da karşılıklı olduğunu gösterir: {{كَتَبَ}} yazdı → {{كَاتَبَ}} yazıştı, {{سَاعَدَ}} yardım etti, {{شَاهَدَ}} izledi.'],
        ex: [
          { ar: 'سَاعَدْتُ جَارِي', tl: "sâ‘adtu cârî", tr: 'Komşuma yardım ettim.', en: 'I helped my neighbour.' },
          { ar: 'نُشَاهِدُ الْمُبَارَاةَ مَعًا', tl: "nuşâhidu'l-mubârâte me‘an", tr: 'Maçı birlikte izliyoruz.', en: 'We are watching the match together.' },
          { ar: 'نَاقَشَ الطُّلَّابُ الْمَوْضُوعَ', tl: "nâkaşe't-tullâbu'l-mevdû‘", tr: 'Öğrenciler konuyu tartıştı.', en: 'The students discussed the topic.' }
        ],
        tips: ['Türkçede: <b>müsaade</b> ({{مُسَاعَدَة}}), <b>müşahede</b> ({{مُشَاهَدَة}}), <b>münakaşa</b> ({{مُنَاقَشَة}}), <b>mükâtebe</b>.']
      },
      {
        h: 'أَفْعَلَ: ettirmek',
        p: [
          'Başa kesik hemze gelir. En sık anlamı <b>ettirgenlik</b>tir: {{خَرَجَ}} çıktı → {{أَخْرَجَ}} çıkardı, {{جَلَسَ}} oturdu → {{أَجْلَسَ}} oturttu.',
          'Muzaride hemze düşer: {{أَرْسَلَ}} → {{يُرْسِلُ}}. Emirde geri gelir: {{أَرْسِلْ}}.'
        ],
        ex: [
          { ar: 'أَرْسَلْتُ رِسَالَةً إِلَى صَدِيقِي', tl: 'erseltu risâleten ilâ sadîkî', tr: 'Arkadaşıma bir mesaj gönderdim.', en: 'I sent a message to my friend.' },
          { ar: 'أَخْرَجَ الْمِفْتَاحَ مِنْ جَيْبِهِ', tl: "ahrace'l-miftâha min ceybih", tr: 'Anahtarı cebinden çıkardı.', en: 'He took the key out of his pocket.' },
          { ar: 'أَغْلِقِ النَّافِذَةَ', tl: "aglik'in-nâfize", tr: 'Pencereyi kapat.', en: 'Close the window.' }
        ],
        tips: ['Türkçede: <b>ihraç</b> ({{إِخْرَاج}}), <b>irsal</b> ({{إِرْسَال}}), <b>ilan</b> ({{إِعْلَان}}), <b>islam</b> ({{إِسْلَام}}).']
      }
    ],
    keys: [
      'II {{فَعَّلَ يُفَعِّلُ تَفْعِيل}}: ettirme ve çokluk ({{عَلَّمَ}} öğretti).',
      'III {{فَاعَلَ يُفَاعِلُ مُفَاعَلَة}}: birine yönelik, karşılıklı ({{سَاعَدَ}} yardım etti).',
      'IV {{أَفْعَلَ يُفْعِلُ إِفْعَال}}: ettirme ({{أَخْرَجَ}} çıkardı).',
      'Üçünde de muzarinin ilk harfi ötrelidir: {{يُعَلِّمُ، يُسَاعِدُ، يُخْرِجُ}}.'
    ],
    mistakes: [
      { bad: 'يَعَلِّمُ', good: 'يُعَلِّمُ', why: 'Mezid kalıplarda (II, III, IV) muzarinin ilk harfi ötrelidir.' },
      { bad: 'يُأَرْسِلُ', good: 'يُرْسِلُ', why: 'IV. kalıpta muzaride hemze düşer.' },
      { bad: 'اِرْسِلْ', good: 'أَرْسِلْ', why: 'IV. kalıbın emrinde kesik hemze üstünle yazılır ve okunur.' }
    ],
    words: [
      { ar: 'عَلَّمَ', tl: "‘alleme", tr: 'öğretti', en: 'taught' },
      { ar: 'رَتَّبَ', tl: 'rattebe', tr: 'düzenledi, topladı', en: 'arranged' },
      { ar: 'نَظَّفَ', tl: 'nazzafe', tr: 'temizledi', en: 'cleaned' },
      { ar: 'سَاعَدَ', tl: "sâ‘ade", tr: 'yardım etti', en: 'helped' },
      { ar: 'شَاهَدَ', tl: 'şâhede', tr: 'izledi', en: 'watched' },
      { ar: 'نَاقَشَ', tl: 'nâkaşe', tr: 'tartıştı', en: 'discussed' },
      { ar: 'أَرْسَلَ', tl: 'ersele', tr: 'gönderdi', en: 'sent' },
      { ar: 'أَخْرَجَ', tl: 'ahrace', tr: 'çıkardı', en: 'took out' },
      { ar: 'أَغْلَقَ', tl: 'aglaka', tr: 'kapattı', en: 'closed' },
      { ar: 'جَيْب', tl: 'ceyb', tr: 'cep', en: 'pocket' }
    ],
    acts: [
      { type: 'flash', title: 'Fiil kartları', desc: 'Mezid fiilleri kartlarla öğren.', glyph: 'عَلَّمَ', items: null },
      {
        type: 'match', title: 'Kök ve kalıp', desc: 'Mezid fiili anlamıyla eşleştir.', glyph: 'فَعَّلَ',
        items: [['عَلَّمَ', 'öğretti'], ['سَاعَدَ', 'yardım etti'], ['أَخْرَجَ', 'çıkardı'], ['أَرْسَلَ', 'gönderdi'], ['شَاهَدَ', 'izledi'], ['نَظَّفَ', 'temizledi']]
      },
      {
        type: 'mc', title: 'Kalıbı tanı', desc: 'Fiilin kalıbını ya da biçimini seç.', glyph: 'أَفْعَلَ',
        items: [
          { q: '{{سَاعَدَ}} hangi kalıptadır?', options: ['فَاعَلَ', 'فَعَّلَ', 'أَفْعَلَ', 'فَعَلَ'], a: 'فَاعَلَ' },
          { q: '{{عَلَّمَ}} fiilinin muzarisi', options: ['يُعَلِّمُ', 'يَعْلَمُ', 'يَتَعَلَّمُ', 'يُعْلِمُ'], a: 'يُعَلِّمُ' },
          { q: '{{أَرْسَلَ}} fiilinin masdarı', options: ['إِرْسَالٌ', 'تَرْسِيلٌ', 'مُرَاسَلَةٌ', 'رِسَالَةٌ'], a: 'إِرْسَالٌ' },
          { q: '{{خَرَجَ}} "çıktı" ise {{أَخْرَجَ}} ne demektir?', options: ['çıkardı', 'çıkıyor', 'çıkış', 'çıkmadı'], a: 'çıkardı' },
          { q: '{{شَاهَدَ}} fiilinin masdarı', options: ['مُشَاهَدَةٌ', 'تَشْهِيدٌ', 'إِشْهَادٌ', 'شَاهِدٌ'], a: 'مُشَاهَدَةٌ' },
          { q: 'Türkçedeki "tertip" kelimesi hangi kalıptan?', options: ['تَفْعِيل', 'مُفَاعَلَة', 'إِفْعَال', 'فَاعِل'], a: 'تَفْعِيل' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Doğru biçimi seç.', glyph: '___',
        items: [
          { s: 'الْأُسْتَاذُ ___ النَّحْوَ', tr: 'Hoca dil bilgisi öğretiyor.', hint: 'öğretiyor', options: ['يُعَلِّمُ', 'يَعْلَمُ', 'عَلَّمَ'], a: 'يُعَلِّمُ' },
          { s: '___ النَّافِذَةَ مِنْ فَضْلِكَ', tr: 'Lütfen pencereyi kapat.', hint: 'kapat', options: ['أَغْلِقْ', 'اِغْلِقْ', 'غَلِّقْ'], a: 'أَغْلِقْ' },
          { s: 'نَحْنُ ___ الْفِيلْمَ الْآنَ', tr: 'Şimdi filmi izliyoruz.', hint: 'izliyoruz', options: ['نُشَاهِدُ', 'نَشْهَدُ', 'شَاهَدْنَا'], a: 'نُشَاهِدُ' },
          { s: 'هَلْ ___ الرِّسَالَةَ؟', tr: 'Mesajı gönderdin mi?', hint: 'gönderdin', options: ['أَرْسَلْتَ', 'رَسَلْتَ', 'أَرْسِلْ'], a: 'أَرْسَلْتَ' },
          { s: '___ غُرْفَتَكَ يَا وَلَدُ', tr: 'Odanı topla çocuk.', hint: 'topla', options: ['رَتِّبْ', 'رَتَّبَ', 'اُرْتُبْ'], a: 'رَتِّبْ' }
        ]
      },
      {
        type: 'test', title: 'Fiil kalıpları testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{أَجْلَسَ}} ne demektir?', options: ['oturttu', 'oturdu', 'oturuyor', 'oturak'], a: 'oturttu' },
          { t: 'tf', s: 'يُسَاعِدُ kelimesinin ilk harfi ötreli okunur.', a: true },
          { t: 'tf', s: 'تَعْلِيم kelimesi أَفْعَلَ kalıbının masdarıdır.', a: false, why: '{{تَعْلِيم}} II. kalıbın ({{فَعَّلَ}}) masdarıdır.' },
          { t: 'order', w: ['سَاعَدْتُ', 'جَارِي', 'أَمْسِ'], tr: 'Dün komşuma yardım ettim.' },
          { t: 'order', w: ['أَخْرَجَ', 'الْمِفْتَاحَ', 'مِنْ', 'جَيْبِهِ'], tr: 'Anahtarı cebinden çıkardı.' },
          { q: '{{نَاقَشَ}} fiilinin muzarisi', options: ['يُنَاقِشُ', 'يَنْقُشُ', 'يُنَقِّشُ', 'يَتَنَاقَشُ'], a: 'يُنَاقِشُ' },
          { t: 'fill', s: 'الْإِعْلَانُ مَصْدَرُ ___', tr: '"İlan" hangi fiilin masdarı?', hint: 'IV. kalıp', options: ['أَعْلَنَ', 'عَلَّمَ', 'عَالَنَ'], a: 'أَعْلَنَ' },
          { q: '"Müşahede" kelimesinin Arapça fiili', options: ['شَاهَدَ', 'شَهِدَ', 'أَشْهَدَ', 'شَهَّدَ'], a: 'شَاهَدَ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 30. Mezid fiiller 2 */
  {
    id: 'mezid-2', n: 30, level: 'Orta', glyph: 'س', ar: 'أَوْزَانُ الْفِعْلِ الْمَزِيدِ', name: 'Fiil Kalıpları 2: Tefa\'ul\'den İstif\'âl\'e',
    desc: 'Beş kalıp daha: {{تَعَلَّمَ}} öğrendi, {{تَعَاوَنَ}} yardımlaştı, {{اِنْكَسَرَ}} kırıldı, {{اِجْتَمَعَ}} toplandı, {{اِسْتَخْدَمَ}} kullandı.',
    long: 'تَفَعَّلَ (tefa\'ul), تَفَاعَلَ (tefâ\'ul), اِنْفَعَلَ (infiâl), اِفْتَعَلَ (iftiâl), اِسْتَفْعَلَ (istif\'âl) kalıpları; muzari ve masdarları; Türkçedeki teallüm, teavün, inkisar, ictima, istihdam gibi kelimeler.',
    tags: 'mezid fiil bab tefaul tefaul infial iftial istifal tealleme teavene inkesere ictema istahdeme form V VI VII VIII X',
    readMins: 13,
    intro: 'Önceki derste fiile harf ekleyerek "ettirme" ve "karşılıklılık" anlamları kattık. Bu dersteki beş kalıp çoğunlukla <b>dönüşlü</b>, <b>edilgen</b> ve <b>istek</b> anlamları katar. Türkçede <b>ictima, istihdam, inkılap, teavün</b> gibi yüzlerce kelime bu kalıplardan gelir.',
    lesson: [
      {
        h: 'Beş kalıp bir arada',
        table: {
          cols: ['Kalıp', 'Mazi', 'Muzari', 'Masdar', 'Anlam rengi'],
          rows: [
            ['V. tefa\'ul', 'تَفَعَّلَ', 'يَتَفَعَّلُ', 'تَفَعُّلٌ', 'dönüşlü (II\'nin)'],
            ['VI. tefâ\'ul', 'تَفَاعَلَ', 'يَتَفَاعَلُ', 'تَفَاعُلٌ', 'karşılıklı, birlikte'],
            ['VII. infiâl', 'اِنْفَعَلَ', 'يَنْفَعِلُ', 'اِنْفِعَالٌ', 'edilgen, kendiliğinden'],
            ['VIII. iftiâl', 'اِفْتَعَلَ', 'يَفْتَعِلُ', 'اِفْتِعَالٌ', 'dönüşlü, çeşitli'],
            ['X. istif\'âl', 'اِسْتَفْعَلَ', 'يَسْتَفْعِلُ', 'اِسْتِفْعَالٌ', 'istemek, öyle saymak']
          ]
        },
        p2: ['Bu kalıplarda muzarinin ilk harfi <b>üstünlü</b>dür ({{يَتَعَلَّمُ، يَسْتَخْدِمُ}}). IX. kalıp ({{اِحْمَرَّ}} "kızardı") yalnızca renk ve kusurlar için kullanıldığından burada ayrıca ele alınmadı.']
      },
      {
        h: 'تَفَعَّلَ ve تَفَاعَلَ',
        p: [
          '{{تَفَعَّلَ}}, II. kalıbın dönüşlüsüdür: {{عَلَّمَ}} öğretti → {{تَعَلَّمَ}} öğrendi (kendine öğretti). {{كَلَّمَ}} konuştu (biriyle) → {{تَكَلَّمَ}} konuştu.',
          '{{تَفَاعَلَ}}, eylemin karşılıklı yapıldığını gösterir: {{تَعَاوَنَ}} yardımlaştı, {{تَقَابَلَ}} buluştu, {{تَبَادَلَ}} değiş tokuş etti.'
        ],
        ex: [
          { ar: 'أَتَعَلَّمُ الْعَرَبِيَّةَ مُنْذُ سَنَةٍ', tl: "eteallemu'l-‘arabiyyete munzu seneh", tr: 'Bir yıldır Arapça öğreniyorum.', en: 'I have been learning Arabic for a year.' },
          { ar: 'تَعَاوَنَ الْجِيرَانُ فِي تَنْظِيفِ الشَّارِعِ', tl: "te‘âvene'l-cîrânu fî tanzîfi'ş-şâri‘", tr: 'Komşular sokağı temizlemekte yardımlaştı.', en: 'The neighbours cooperated in cleaning the street.' },
          { ar: 'تَقَابَلْنَا أَمَامَ الْجَامِعَةِ', tl: "tekâbelnâ emâme'l-câmi‘a", tr: 'Üniversitenin önünde buluştuk.', en: 'We met in front of the university.' }
        ]
      },
      {
        h: 'اِنْفَعَلَ ve اِفْتَعَلَ',
        p: [
          '{{اِنْفَعَلَ}} çoğunlukla eylemin <b>kendiliğinden</b> olduğunu anlatır: {{كَسَرَ}} kırdı → {{اِنْكَسَرَ}} kırıldı, {{قَطَعَ}} kesti → {{اِنْقَطَعَ}} kesildi.',
          '{{اِفْتَعَلَ}} kalıbında birinci kök harften sonra {{ت}} girer: {{جَمَعَ}} topladı → {{اِجْتَمَعَ}} toplandı; {{نَظَرَ}} baktı → {{اِنْتَظَرَ}} bekledi, {{اِشْتَرَى}} satın aldı.'
        ],
        ex: [
          { ar: 'اِنْكَسَرَ الْكُوبُ', tl: "inkesera'l-kûb", tr: 'Bardak kırıldı.', en: 'The cup broke.' },
          { ar: 'اِنْقَطَعَتِ الْكَهْرَبَاءُ', tl: "inkata‘ati'l-kahrabâ", tr: 'Elektrik kesildi.', en: 'The power went out.' },
          { ar: 'يَجْتَمِعُ الْمُوَظَّفُونَ كُلَّ أُسْبُوعٍ', tl: "yectemi‘u'l-muvazzafûne kulle usbû‘", tr: 'Çalışanlar her hafta toplanıyor.', en: 'The employees meet every week.' }
        ],
        tips: ['Türkçede: <b>inkisar</b> ({{اِنْكِسَار}}), <b>inkıta</b> ({{اِنْقِطَاع}}), <b>ictima</b> ({{اِجْتِمَاع}}), <b>intizar</b> ({{اِنْتِظَار}}).']
      },
      {
        h: 'اِسْتَفْعَلَ: istemek ve kullanmak',
        p: ['Başa {{اِسْتَـ}} gelir. Çoğu zaman <b>istemek</b> anlamı katar: {{غَفَرَ}} bağışladı → {{اِسْتَغْفَرَ}} bağışlanma diledi; {{خَدَمَ}} hizmet etti → {{اِسْتَخْدَمَ}} kullandı (hizmetine aldı).'],
        ex: [
          { ar: 'أَسْتَخْدِمُ الْحَاسُوبَ فِي عَمَلِي', tl: "estahdimu'l-hâsûbe fî ‘amelî", tr: 'İşimde bilgisayar kullanıyorum.', en: 'I use a computer at work.' },
          { ar: 'اِسْتَقْبَلْنَا الضُّيُوفَ فِي الْمَطَارِ', tl: "istakbelne'd-duyûfe fi'l-matâr", tr: 'Misafirleri havalimanında karşıladık.', en: 'We welcomed the guests at the airport.' },
          { ar: 'هَلْ تَسْتَطِيعُ أَنْ تُسَاعِدَنِي؟', tl: "hel testatî‘u en tusâ‘idenî?", tr: 'Bana yardım edebilir misin?', en: 'Can you help me?' }
        ],
        tips: ['Türkçede: <b>istihdam</b>, <b>istikbal</b>, <b>istiğfar</b>, <b>istifade</b>, <b>istirahat</b>. Hepsi {{اِسْتِفْعَال}} kalıbında.']
      }
    ],
    keys: [
      'V {{تَفَعَّلَ}} dönüşlü: {{تَعَلَّمَ}} öğrendi. VI {{تَفَاعَلَ}} karşılıklı: {{تَعَاوَنَ}} yardımlaştı.',
      'VII {{اِنْفَعَلَ}} kendiliğinden: {{اِنْكَسَرَ}} kırıldı. VIII {{اِفْتَعَلَ}}: {{اِجْتَمَعَ}} toplandı.',
      'X {{اِسْتَفْعَلَ}} istemek, kullanmak: {{اِسْتَخْدَمَ}} kullandı.',
      'Bu kalıplarda muzarinin ilk harfi üstünlüdür: {{يَتَعَلَّمُ، يَسْتَخْدِمُ}}.'
    ],
    mistakes: [
      { bad: 'يُتَعَلَّمُ', good: 'يَتَعَلَّمُ', why: 'V-X kalıplarında muzarinin ilk harfi üstünlüdür.' },
      { bad: 'تَعَلَّمْتُ الطُّلَّابَ', good: 'عَلَّمْتُ الطُّلَّابَ', why: '{{تَعَلَّمَ}} "öğrendi", "öğretti" ise {{عَلَّمَ}}.' },
      { bad: 'كَسَرَ الْكُوبُ (kendiliğinden)', good: 'اِنْكَسَرَ الْكُوبُ', why: 'Kendiliğinden kırılma {{اِنْفَعَلَ}} kalıbıyla anlatılır.' }
    ],
    words: [
      { ar: 'تَعَلَّمَ', tl: 'tealleme', tr: 'öğrendi', en: 'learned' },
      { ar: 'تَكَلَّمَ', tl: 'tekelleme', tr: 'konuştu', en: 'spoke' },
      { ar: 'تَعَاوَنَ', tl: "te‘âvene", tr: 'yardımlaştı', en: 'cooperated' },
      { ar: 'تَقَابَلَ', tl: 'tekâbele', tr: 'buluştu', en: 'met' },
      { ar: 'اِنْكَسَرَ', tl: 'inkesera', tr: 'kırıldı', en: 'broke' },
      { ar: 'اِنْقَطَعَ', tl: "inkata‘a", tr: 'kesildi', en: 'was cut off' },
      { ar: 'اِجْتَمَعَ', tl: "ictema‘a", tr: 'toplandı', en: 'gathered, met' },
      { ar: 'اِسْتَخْدَمَ', tl: 'istahdeme', tr: 'kullandı', en: 'used' },
      { ar: 'اِسْتَقْبَلَ', tl: 'istakbele', tr: 'karşıladı', en: 'received, welcomed' },
      { ar: 'اِسْتَطَاعَ', tl: "istetâ‘a", tr: 'yapabildi', en: 'was able to' }
    ],
    acts: [
      { type: 'flash', title: 'Fiil kartları', desc: 'Bu dersin fiillerini kartlarla öğren.', glyph: 'تَعَلَّمَ', items: null },
      {
        type: 'match', title: 'Fiil ve anlamı', desc: 'Fiili anlamıyla eşleştir.', glyph: 'اِسْتَـ',
        items: [['تَعَلَّمَ', 'öğrendi'], ['تَعَاوَنَ', 'yardımlaştı'], ['اِنْكَسَرَ', 'kırıldı'], ['اِجْتَمَعَ', 'toplandı'], ['اِسْتَخْدَمَ', 'kullandı'], ['اِسْتَقْبَلَ', 'karşıladı']]
      },
      {
        type: 'mc', title: 'Kalıbı tanı', desc: 'Kalıbı ya da biçimi seç.', glyph: 'اِنْـ',
        items: [
          { q: '{{اِجْتَمَعَ}} hangi kalıptadır?', options: ['اِفْتَعَلَ', 'اِنْفَعَلَ', 'تَفَاعَلَ', 'اِسْتَفْعَلَ'], a: 'اِفْتَعَلَ' },
          { q: '{{تَعَلَّمَ}} fiilinin masdarı', options: ['تَعَلُّمٌ', 'تَعْلِيمٌ', 'مُعَلِّمٌ', 'تَعَالُمٌ'], a: 'تَعَلُّمٌ' },
          { q: '{{اِسْتَخْدَمَ}} fiilinin muzarisi', options: ['يَسْتَخْدِمُ', 'يُسْتَخْدِمُ', 'يَسْتَخْدَمُ', 'يَخْدِمُ'], a: 'يَسْتَخْدِمُ' },
          { q: '"Elektrik kesildi." hangisidir?', options: ['اِنْقَطَعَتِ الْكَهْرَبَاءُ', 'قَطَعَتِ الْكَهْرَبَاءُ', 'تَقَاطَعَتِ الْكَهْرَبَاءُ', 'اِسْتَقْطَعَتِ الْكَهْرَبَاءُ'], a: 'اِنْقَطَعَتِ الْكَهْرَبَاءُ' },
          { q: 'Türkçedeki "istikbal" kelimesinin fiili', options: ['اِسْتَقْبَلَ', 'قَبِلَ', 'تَقَابَلَ', 'أَقْبَلَ'], a: 'اِسْتَقْبَلَ' },
          { q: '{{تَعَاوَنَ}} kalıbının anlam rengi', options: ['karşılıklı, birlikte', 'istemek', 'kendiliğinden olmak', 'ettirmek'], a: 'karşılıklı, birlikte' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Doğru fiili seç.', glyph: '___',
        items: [
          { s: '___ الْعَرَبِيَّةَ فِي الْجَامِعَةِ', tr: 'Üniversitede Arapça öğreniyorum.', hint: 'öğreniyorum', options: ['أَتَعَلَّمُ', 'أُعَلِّمُ', 'أَعْلَمُ'], a: 'أَتَعَلَّمُ' },
          { s: '___ الزُّجَاجُ', tr: 'Cam kırıldı.', hint: 'kendiliğinden', options: ['اِنْكَسَرَ', 'كَسَّرَ', 'كَسَرَ'], a: 'اِنْكَسَرَ' },
          { s: 'هَلْ ___ أَنْ تَأْتِيَ غَدًا؟', tr: 'Yarın gelebilir misin?', hint: 'yapabilir misin', options: ['تَسْتَطِيعُ', 'تُطِيعُ', 'تَطُوعُ'], a: 'تَسْتَطِيعُ' },
          { s: '___ الطُّلَّابُ فِي الْقَاعَةِ', tr: 'Öğrenciler salonda toplandı.', hint: 'toplandı', options: ['اِجْتَمَعَ', 'جَمَعَ', 'جَامَعَ'], a: 'اِجْتَمَعَ' },
          { s: 'نَحْنُ ___ فِي الْعَمَلِ', tr: 'İşte yardımlaşıyoruz.', hint: 'yardımlaşıyoruz', options: ['نَتَعَاوَنُ', 'نُعَاوِنُ', 'نَسْتَعِينُ'], a: 'نَتَعَاوَنُ' }
        ]
      },
      {
        type: 'test', title: 'Fiil kalıpları 2 testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{اِنْتِظَار}} hangi fiilin masdarıdır?', options: ['اِنْتَظَرَ', 'نَظَرَ', 'تَنَاظَرَ', 'اِسْتَنْظَرَ'], a: 'اِنْتَظَرَ' },
          { t: 'tf', s: 'يَتَعَلَّمُ kelimesinin ilk harfi üstünlüdür.', a: true },
          { t: 'tf', s: 'اِسْتَفْعَلَ kalıbı çoğunlukla karşılıklılık bildirir.', a: false, why: 'Karşılıklılık {{تَفَاعَلَ}}; {{اِسْتَفْعَلَ}} istek ve kullanma bildirir.' },
          { t: 'order', w: ['أَسْتَخْدِمُ', 'الْحَاسُوبَ', 'كُلَّ', 'يَوْمٍ'], tr: 'Her gün bilgisayar kullanıyorum.' },
          { t: 'order', w: ['تَقَابَلْنَا', 'أَمَامَ', 'الْمَكْتَبَةِ'], tr: 'Kütüphanenin önünde buluştuk.' },
          { q: '"İstirahat" hangi kalıptadır?', options: ['اِسْتِفْعَال', 'اِفْتِعَال', 'تَفَعُّل', 'اِنْفِعَال'], a: 'اِسْتِفْعَال' },
          { t: 'fill', s: '___ الضُّيُوفَ بِالتَّرْحِيبِ', tr: 'Misafirleri hoş geldinle karşıladık.', hint: 'karşıladık', options: ['اِسْتَقْبَلْنَا', 'قَبِلْنَا', 'تَقَابَلْنَا'], a: 'اِسْتَقْبَلْنَا' },
          { q: '{{تَكَلَّمَ}} fiilinin muzarisi', options: ['يَتَكَلَّمُ', 'يُكَلِّمُ', 'يُتَكَلِّمُ', 'يَكْلِمُ'], a: 'يَتَكَلَّمُ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 31. Masdar */
  {
    id: 'masdar', n: 31, level: 'Orta', glyph: 'م', ar: 'الْمَصْدَرُ', name: 'Masdar: Fiilin İsmi',
    desc: 'Fiilden isim: {{قِرَاءَة}} okuma, {{سِبَاحَة}} yüzme, {{تَعَلُّم}} öğrenme; {{أُحِبُّ السِّبَاحَةَ}}.',
    long: 'Masdarın ne olduğu; üç harfli fiillerde masdarın ezberlenmesi, mezid fiillerde kurala bağlı olması; masdarın cümlede isim gibi kullanılması, tamlama kurması ve أَنْ + fiil ile yer değiştirmesi.',
    tags: 'masdar mastar isim fiil kıraat kitabet dirase sibaha okuma yazma yüzme gerund verbal noun',
    readMins: 11,
    intro: 'Türkçedeki <b>-mek, -ma</b> isimlerinin Arapçadaki karşılığı masdardır: {{قِرَاءَة}} "okuma", {{كِتَابَة}} "yazma". Türkçeye geçmiş Arapça kelimelerin çok büyük bir kısmı masdardır: <b>kıraat, kitabet, ziyaret, tahsil, ictima</b>. Bu derste masdarları tanımayı ve cümlede kullanmayı öğreneceksin.',
    lesson: [
      {
        h: 'Üç harfli fiillerde masdar: ezber',
        p: ['Üç harfli (mücerret) fiillerin masdarı belli bir kurala bağlı değildir; sözlükte fiille birlikte verilir ve ezberlenir. En sık kullanılanlar:'],
        table: {
          cols: ['Fiil', 'Masdar', 'Anlam', 'Türkçede'],
          rows: [
            ['قَرَأَ', 'قِرَاءَةٌ', 'okuma', 'kıraat'],
            ['كَتَبَ', 'كِتَابَةٌ', 'yazma', 'kitabet'],
            ['دَرَسَ', 'دِرَاسَةٌ', 'okuma, öğrenim', 'dirase'],
            ['ذَهَبَ', 'ذَهَابٌ', 'gitme', 'zehab'],
            ['جَلَسَ', 'جُلُوسٌ', 'oturma', 'cülus'],
            ['فَهِمَ', 'فَهْمٌ', 'anlama', 'fehim'],
            ['عَمِلَ', 'عَمَلٌ', 'çalışma, iş', 'amel'],
            ['سَبَحَ', 'سِبَاحَةٌ', 'yüzme', ''],
            ['زَارَ', 'زِيَارَةٌ', 'ziyaret', 'ziyaret']
          ]
        }
      },
      {
        h: 'Mezid fiillerde masdar: kural',
        p: ['Artırılmış fiillerin masdarı kalıba göre bellidir; fiil kalıplarını öğrendiysen masdarı kendin yapabilirsin.'],
        table: {
          cols: ['Kalıp', 'Fiil', 'Masdar', 'Türkçede'],
          rows: [
            ['II', 'عَلَّمَ', 'تَعْلِيمٌ', 'ta\'lim'],
            ['III', 'سَاعَدَ', 'مُسَاعَدَةٌ', ''],
            ['IV', 'أَعْلَنَ', 'إِعْلَانٌ', 'ilan'],
            ['V', 'تَعَلَّمَ', 'تَعَلُّمٌ', 'teallüm'],
            ['VI', 'تَعَاوَنَ', 'تَعَاوُنٌ', 'teavün'],
            ['VII', 'اِنْقَلَبَ', 'اِنْقِلَابٌ', 'inkılap'],
            ['VIII', 'اِجْتَمَعَ', 'اِجْتِمَاعٌ', 'ictima'],
            ['X', 'اِسْتَقْبَلَ', 'اِسْتِقْبَالٌ', 'istikbal']
          ]
        }
      },
      {
        h: 'Masdar cümlede isimdir',
        p: [
          'Masdar isim gibi özne, nesne ya da tamlamanın parçası olur: {{الْقِرَاءَةُ مُفِيدَةٌ}} "Okumak faydalıdır.", {{أُحِبُّ السِّبَاحَةَ}} "Yüzmeyi severim."',
          'Masdar bir nesneyle tamlama kurar: {{قِرَاءَةُ الْكُتُبِ}} "kitap okuma", {{تَعَلُّمُ اللُّغَاتِ}} "dil öğrenme".'
        ],
        ex: [
          { ar: 'تَعَلُّمُ اللُّغَاتِ مُمْتِعٌ', tl: "teallumu'l-lugâti mumti‘", tr: 'Dil öğrenmek zevklidir.', en: 'Learning languages is enjoyable.' },
          { ar: 'هِوَايَتِي قِرَاءَةُ الرِّوَايَاتِ', tl: "hivâyetî kirâetu'r-rivâyât", tr: 'Hobim roman okumak.', en: 'My hobby is reading novels.' },
          { ar: 'زِيَارَةُ الْمَرِيضِ وَاجِبَةٌ', tl: "ziyâretu'l-marîdi vâcibe", tr: 'Hastayı ziyaret etmek bir görevdir.', en: 'Visiting the sick is a duty.' }
        ]
      },
      {
        h: 'Masdar ve أَنْ + fiil',
        p: [
          'Çoğu cümlede masdar yerine {{أَنْ}} + muzari kullanılabilir; anlam aynıdır: {{أُرِيدُ السَّفَرَ}} = {{أُرِيدُ أَنْ أُسَافِرَ}} "Yolculuk etmek istiyorum."',
          '{{أَنْ}}\'li yapı şahsı ve zamanı gösterir, bu yüzden konuşmada daha sık kullanılır: {{أُرِيدُ أَنْ تُسَافِرَ}} "Senin yolculuk etmeni istiyorum."'
        ],
        ex: [
          { ar: 'يَجِبُ عَلَيْكَ الِاهْتِمَامُ بِصِحَّتِكَ', tl: "yecibu ‘aleyke'l-ihtimâmu bi-sihhatik", tr: 'Sağlığına dikkat etmen gerekir.', en: 'You must take care of your health.' },
          { ar: 'يَجِبُ عَلَيْكَ أَنْ تَهْتَمَّ بِصِحَّتِكَ', tl: "yecibu ‘aleyke en tehtemme bi-sihhatik", tr: 'Sağlığına dikkat etmen gerekir.', en: 'You must take care of your health.' }
        ]
      }
    ],
    keys: [
      'Masdar fiilin ismidir: {{قِرَاءَة}} okuma, {{كِتَابَة}} yazma.',
      'Üç harfli fiillerin masdarı ezberlenir; mezid fiillerinki kalıba göredir ({{تَعْلِيم، اِجْتِمَاع، اِسْتِقْبَال}}).',
      'Masdar isim gibi kullanılır ve tamlama kurar: {{قِرَاءَةُ الْكُتُبِ}}.',
      'Masdar yerine {{أَنْ}} + muzari gelebilir: {{أُرِيدُ السَّفَرَ}} = {{أُرِيدُ أَنْ أُسَافِرَ}}.'
    ],
    mistakes: [
      { bad: 'أُحِبُّ أَسْبَحُ', good: 'أُحِبُّ السِّبَاحَةَ / أُحِبُّ أَنْ أَسْبَحَ', why: 'İki çekimli fiil arka arkaya gelmez; masdar ya da {{أَنْ}} gerekir.' },
      { bad: 'الْقِرَاءَةُ الْكُتُبِ', good: 'قِرَاءَةُ الْكُتُبِ', why: 'Tamlamanın ilk kelimesi {{الـ}} almaz.' },
      { bad: 'تَعْلِيمُ الْعَرَبِيَّةِ (kendim öğrenmek)', good: 'تَعَلُّمُ الْعَرَبِيَّةِ', why: '{{تَعْلِيم}} öğretme, {{تَعَلُّم}} öğrenme.' }
    ],
    words: [
      { ar: 'قِرَاءَة', tl: 'kirâe', tr: 'okuma', en: 'reading' },
      { ar: 'كِتَابَة', tl: 'kitâbe', tr: 'yazma', en: 'writing' },
      { ar: 'دِرَاسَة', tl: 'dirâse', tr: 'öğrenim, çalışma', en: 'study' },
      { ar: 'سِبَاحَة', tl: 'sibâha', tr: 'yüzme', en: 'swimming' },
      { ar: 'زِيَارَة', tl: 'ziyâre', tr: 'ziyaret', en: 'visit' },
      { ar: 'سَفَر', tl: 'sefer', tr: 'yolculuk', en: 'travel' },
      { ar: 'تَعَلُّم', tl: 'teallum', tr: 'öğrenme', en: 'learning' },
      { ar: 'تَعْلِيم', tl: "ta‘lîm", tr: 'öğretme, eğitim', en: 'teaching, education' },
      { ar: 'هِوَايَة', tl: 'hivâye', tr: 'hobi', en: 'hobby' },
      { ar: 'مُمْتِع', tl: "mumti‘", tr: 'zevkli', en: 'enjoyable' }
    ],
    acts: [
      { type: 'flash', title: 'Masdar kartları', desc: 'Sık kullanılan masdarları kartlarla öğren.', glyph: 'قِرَاءَة', items: null },
      {
        type: 'match', title: 'Fiil ve masdar', desc: 'Fiili masdarıyla eşleştir.', glyph: 'مَصْدَر',
        items: [['قَرَأَ', 'قِرَاءَةٌ'], ['كَتَبَ', 'كِتَابَةٌ'], ['جَلَسَ', 'جُلُوسٌ'], ['عَلَّمَ', 'تَعْلِيمٌ'], ['اِجْتَمَعَ', 'اِجْتِمَاعٌ'], ['اِسْتَقْبَلَ', 'اِسْتِقْبَالٌ']]
      },
      {
        type: 'mc', title: 'Masdarı bul', desc: 'Doğru masdarı seç.', glyph: 'تَفْعِيل',
        items: [
          { q: '{{زَارَ}} fiilinin masdarı', options: ['زِيَارَةٌ', 'زَائِرٌ', 'مَزَارٌ', 'تَزْوِيرٌ'], a: 'زِيَارَةٌ' },
          { q: '{{تَعَاوَنَ}} fiilinin masdarı', options: ['تَعَاوُنٌ', 'مُعَاوَنَةٌ', 'تَعْوِينٌ', 'عَوْنٌ'], a: 'تَعَاوُنٌ' },
          { q: '"Yüzmeyi severim." hangisidir?', options: ['أُحِبُّ السِّبَاحَةَ', 'أُحِبُّ أَسْبَحُ', 'أُحِبُّ سَبَحْتُ', 'أُحِبُّ السَّابِحَ'], a: 'أُحِبُّ السِّبَاحَةَ' },
          { q: '"Kitap okuma" hangisidir?', options: ['قِرَاءَةُ الْكُتُبِ', 'الْقِرَاءَةُ الْكُتُبُ', 'قَارِئُ الْكُتُبِ', 'قَرَأَ الْكُتُبَ'], a: 'قِرَاءَةُ الْكُتُبِ' },
          { q: '{{أُرِيدُ السَّفَرَ}} ile aynı anlamda olan', options: ['أُرِيدُ أَنْ أُسَافِرَ', 'أُرِيدُ سَافَرْتُ', 'أُرِيدُ مُسَافِرًا', 'سَافَرْتُ أُرِيدُ'], a: 'أُرِيدُ أَنْ أُسَافِرَ' },
          { q: 'Türkçedeki "inkılap" kelimesinin Arapça masdarı', options: ['اِنْقِلَابٌ', 'تَقْلِيبٌ', 'قَلْبٌ', 'مُقَالَبَةٌ'], a: 'اِنْقِلَابٌ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Masdarı ya da doğru yapıyı seç.', glyph: '___',
        items: [
          { s: '___ اللُّغَاتِ مُمْتِعٌ', tr: 'Dil öğrenmek zevklidir.', hint: 'öğrenme', options: ['تَعَلُّمُ', 'تَعْلِيمُ', 'التَّعَلُّمُ'], a: 'تَعَلُّمُ' },
          { s: 'هِوَايَتِي ___ الرِّوَايَاتِ', tr: 'Hobim roman okumak.', hint: 'okuma', options: ['قِرَاءَةُ', 'قَارِئُ', 'يَقْرَأُ'], a: 'قِرَاءَةُ' },
          { s: 'أُرِيدُ أَنْ ___ الْعَرَبِيَّةَ', tr: 'Arapça öğrenmek istiyorum.', hint: 'öğreneyim', options: ['أَتَعَلَّمَ', 'أَتَعَلَّمُ', 'تَعَلُّمَ'], a: 'أَتَعَلَّمَ', why: '{{أَنْ}}\'den sonra muzari üstünlü.' },
          { s: '___ الْمَرِيضِ وَاجِبَةٌ', tr: 'Hastayı ziyaret etmek görevdir.', hint: 'ziyaret', options: ['زِيَارَةُ', 'زَائِرُ', 'الزِّيَارَةُ'], a: 'زِيَارَةُ' },
          { s: 'كَانَ ___ مُفِيدًا', tr: 'Toplantı faydalıydı.', hint: 'toplantı', options: ['الِاجْتِمَاعُ', 'الْمُجْتَمِعُ', 'اجْتَمَعَ'], a: 'الِاجْتِمَاعُ' }
        ]
      },
      {
        type: 'test', title: 'Masdar testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{فَهِمَ}} fiilinin masdarı', options: ['فَهْمٌ', 'فَاهِمٌ', 'مَفْهُومٌ', 'تَفْهِيمٌ'], a: 'فَهْمٌ' },
          { t: 'tf', s: 'Üç harfli fiillerin masdarı her zaman aynı kalıptadır.', a: false, why: 'Üç harfli fiillerin masdarı ezberlenir.' },
          { t: 'tf', s: 'اِسْتِقْبَالٌ, اِسْتَقْبَلَ fiilinin masdarıdır.', a: true },
          { t: 'order', w: ['الْقِرَاءَةُ', 'مُفِيدَةٌ', 'لِلْعَقْلِ'], tr: 'Okumak akla faydalıdır.' },
          { t: 'order', w: ['أُحِبُّ', 'زِيَارَةَ', 'الْمُتْحَفِ'], tr: 'Müzeyi ziyaret etmeyi severim.' },
          { q: '"Ta\'lim" hangi kalıbın masdarıdır?', options: ['II (فَعَّلَ)', 'V (تَفَعَّلَ)', 'IV (أَفْعَلَ)', 'X (اِسْتَفْعَلَ)'], a: 'II (فَعَّلَ)' },
          { t: 'fill', s: 'يَجِبُ عَلَيْكَ ___ بِصِحَّتِكَ', tr: 'Sağlığına dikkat etmen gerekir.', hint: 'dikkat etme', options: ['الِاهْتِمَامُ', 'تَهْتَمُّ', 'اِهْتَمَّ'], a: 'الِاهْتِمَامُ' },
          { q: '{{كِتَابَة}} ne demektir?', options: ['yazma', 'kitap', 'yazar', 'mektup'], a: 'yazma' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 32. İsm-i fail ve meful */
  {
    id: 'ism-i-fail', n: 32, level: 'Orta', glyph: 'ك', ar: 'اسْمُ الْفَاعِلِ وَاسْمُ الْمَفْعُولِ', name: 'İsm-i Fail, İsm-i Meful ve Yer İsmi',
    desc: 'Yapan, yapılan ve yer: {{كَاتِب}} yazan, {{مَكْتُوب}} yazılmış, {{مَكْتَب}} yazıhane; {{مُعَلِّم}}, {{مُسْتَخْدَم}}.',
    long: 'Üç harfli fiillerde فَاعِل ve مَفْعُول kalıpları, mezid fiillerde مُـ ile yapılan ism-i fail ve ism-i meful, yer bildiren مَفْعَل kalıbı; Türkçedeki kâtip, mektup, mektep, muallim, müstahdem.',
    tags: 'ism-i fail ism-i meful fail meful katib mektub mekteb muallim mustahdem active participle passive participle noun of place',
    readMins: 12,
    intro: 'Tek bir kökten <b>yapanı</b>, <b>yapılanı</b> ve <b>yapılan yeri</b> türetebilirsin: {{كَتَبَ}} → {{كَاتِب}} "yazan, kâtip", {{مَكْتُوب}} "yazılmış, mektup", {{مَكْتَب}} "yazıhane, büro". Bu derste bu üç kalıbı öğreneceksin.',
    lesson: [
      {
        h: 'Üç harfli fiillerde: فَاعِل ve مَفْعُول',
        p: ['Yapan için {{فَاعِل}}, yapılan için {{مَفْعُول}} kalıbı kullanılır. Kök harfleri kalıbın yerine koy, yeter.'],
        table: {
          cols: ['Fiil', 'İsm-i fail (yapan)', 'İsm-i meful (yapılan)'],
          rows: [
            ['كَتَبَ yazdı', 'كَاتِبٌ yazan, yazar', 'مَكْتُوبٌ yazılmış, mektup'],
            ['عَلِمَ bildi', 'عَالِمٌ bilen, âlim', 'مَعْلُومٌ bilinen, malum'],
            ['فَتَحَ açtı', 'فَاتِحٌ açan, fatih', 'مَفْتُوحٌ açık'],
            ['شَرِبَ içti', 'شَارِبٌ içen', 'مَشْرُوبٌ içecek'],
            ['سَكَنَ oturdu', 'سَاكِنٌ oturan, sakin', 'مَسْكُونٌ oturulan']
          ]
        },
        tips: ['İsm-i fail ve meful hem isim hem sıfattır: {{الْبَابُ مَفْتُوحٌ}} "Kapı açık.", {{رَجُلٌ عَالِمٌ}} "bilgin bir adam".']
      },
      {
        h: 'Mezid fiillerde: مُـ',
        p: [
          'Mezid fiillerde muzarinin baş harfi yerine {{مُـ}} getirilir. Sondan önceki harf <b>esreli</b> ise yapan, <b>üstünlü</b> ise yapılan olur.',
          '{{يُعَلِّمُ}} → {{مُعَلِّمٌ}} "öğreten", {{مُعَلَّمٌ}} "öğretilmiş".'
        ],
        table: {
          cols: ['Fiil', 'Yapan', 'Yapılan'],
          rows: [
            ['عَلَّمَ يُعَلِّمُ', 'مُعَلِّمٌ öğretmen', 'مُعَلَّمٌ öğretilmiş'],
            ['أَرْسَلَ يُرْسِلُ', 'مُرْسِلٌ gönderen', 'مُرْسَلٌ gönderilmiş'],
            ['تَرْجَمَ يُتَرْجِمُ', 'مُتَرْجِمٌ çevirmen', 'مُتَرْجَمٌ çevrilmiş'],
            ['اِسْتَخْدَمَ يَسْتَخْدِمُ', 'مُسْتَخْدِمٌ kullanıcı', 'مُسْتَخْدَمٌ kullanılmış'],
            ['اِنْتَظَرَ يَنْتَظِرُ', 'مُنْتَظِرٌ bekleyen', 'مُنْتَظَرٌ beklenen']
          ]
        },
        tips: ['Türkçede: <b>muallim</b>, <b>mütercim</b>, <b>müstahdem</b>, <b>müntazır</b>, <b>mürsel</b>. Hepsi bu kalıptan.']
      },
      {
        h: 'Yer ismi: مَفْعَل',
        p: ['Bir eylemin yapıldığı yer çoğunlukla {{مَفْعَل}} ya da {{مَفْعِل}} kalıbındadır; bazen sonuna ة alır.'],
        table: {
          cols: ['Fiil', 'Yer', 'Anlam'],
          rows: [
            ['كَتَبَ', 'مَكْتَبٌ / مَكْتَبَةٌ', 'büro / kütüphane, kitapçı'],
            ['دَرَسَ', 'مَدْرَسَةٌ', 'okul'],
            ['طَبَخَ', 'مَطْبَخٌ', 'mutfak'],
            ['لَعِبَ', 'مَلْعَبٌ', 'oyun alanı, stadyum'],
            ['سَجَدَ', 'مَسْجِدٌ', 'cami'],
            ['جَلَسَ', 'مَجْلِسٌ', 'meclis, oturma yeri']
          ]
        }
      },
      {
        h: 'Bir kökten aile',
        p: ['Artık tek bir kökten bütün bir aileyi tanıyabilirsin. {{د ر س}} kökü:'],
        ex: [
          { ar: 'دَرَسَ', tl: 'derese', tr: 'ders çalıştı', en: 'studied' },
          { ar: 'دَرَّسَ', tl: 'derrase', tr: 'ders verdi', en: 'taught' },
          { ar: 'دَرْسٌ', tl: 'dersun', tr: 'ders', en: 'lesson' },
          { ar: 'دَارِسٌ', tl: 'dârisun', tr: 'okuyan, araştırmacı', en: 'student, scholar' },
          { ar: 'مُدَرِّسٌ', tl: 'muderrisun', tr: 'öğretmen, müderris', en: 'teacher' },
          { ar: 'مَدْرَسَةٌ', tl: 'medresetun', tr: 'okul, medrese', en: 'school' }
        ]
      }
    ],
    keys: [
      'Üç harfli fiilde yapan {{فَاعِل}}, yapılan {{مَفْعُول}}: {{كَاتِب، مَكْتُوب}}.',
      'Mezidde {{مُـ}}: sondan önce esre yapan ({{مُعَلِّم}}), üstün yapılan ({{مُعَلَّم}}).',
      'Yer ismi {{مَفْعَل}}: {{مَكْتَب، مَطْبَخ، مَلْعَب}}.',
      'Bir kökten kelime ailesi kurulur: {{دَرْس، مُدَرِّس، مَدْرَسَة}}.'
    ],
    mistakes: [
      { bad: 'مُعَلَّمُ الْمَدْرَسَةِ (öğretmen)', good: 'مُعَلِّمُ الْمَدْرَسَةِ', why: 'Yapan için sondan önceki harf esrelidir.' },
      { bad: 'كَتِيبٌ (yazar)', good: 'كَاتِبٌ', why: 'Yapan kalıbı {{فَاعِل}}.' },
      { bad: 'الْبَابُ فَاتِحٌ', good: 'الْبَابُ مَفْتُوحٌ', why: 'Kapı açan değil, açılmış olandır: {{مَفْعُول}}.' }
    ],
    words: [
      { ar: 'كَاتِب', tl: 'kâtib', tr: 'yazar', en: 'writer' },
      { ar: 'مَكْتُوب', tl: 'mektûb', tr: 'yazılmış; mektup', en: 'written; letter' },
      { ar: 'مَفْتُوح', tl: 'meftûh', tr: 'açık', en: 'open' },
      { ar: 'مَشْرُوب', tl: 'meşrûb', tr: 'içecek', en: 'drink' },
      { ar: 'مُتَرْجِم', tl: 'mutercim', tr: 'çevirmen', en: 'translator' },
      { ar: 'مُسْتَخْدِم', tl: 'mustahdim', tr: 'kullanıcı', en: 'user' },
      { ar: 'مُدَرِّس', tl: 'muderris', tr: 'öğretmen', en: 'teacher' },
      { ar: 'مَلْعَب', tl: "mel‘ab", tr: 'stadyum, oyun alanı', en: 'stadium' },
      { ar: 'مَجْلِس', tl: 'meclis', tr: 'meclis, kurul', en: 'council' },
      { ar: 'مَعْلُوم', tl: "ma‘lûm", tr: 'bilinen, malum', en: 'known' }
    ],
    acts: [
      { type: 'flash', title: 'Türev kartları', desc: 'Türemiş isimleri kartlarla öğren.', glyph: 'كَاتِب', items: null },
      {
        type: 'match', title: 'Kelime ve anlam', desc: 'Türemiş ismi anlamıyla eşleştir.', glyph: 'مَفْعُول',
        items: [['كَاتِبٌ', 'yazar'], ['مَكْتُوبٌ', 'yazılmış'], ['مَكْتَبٌ', 'büro'], ['مُتَرْجِمٌ', 'çevirmen'], ['مَفْتُوحٌ', 'açık'], ['مَلْعَبٌ', 'stadyum']]
      },
      {
        type: 'mc', title: 'Doğru türev', desc: 'İstenen kalıbı seç.', glyph: 'مُـ',
        items: [
          { q: '{{سَمِعَ}} "duydu" fiilinden "dinleyici"', options: ['سَامِعٌ', 'مَسْمُوعٌ', 'مَسْمَعٌ', 'سَمِيعٌ'], a: 'سَامِعٌ' },
          { q: '{{أَرْسَلَ}} fiilinden "gönderilmiş"', options: ['مُرْسَلٌ', 'مُرْسِلٌ', 'رَاسِلٌ', 'مَرْسُولٌ'], a: 'مُرْسَلٌ' },
          { q: '{{طَبَخَ}} fiilinden "pişirilen yer"', options: ['مَطْبَخٌ', 'طَابِخٌ', 'مَطْبُوخٌ', 'طَبَّاخٌ'], a: 'مَطْبَخٌ' },
          { q: '"Kapı açık." hangisidir?', options: ['الْبَابُ مَفْتُوحٌ', 'الْبَابُ فَاتِحٌ', 'الْبَابُ مُفْتَحٌ', 'الْبَابُ فَتْحٌ'], a: 'الْبَابُ مَفْتُوحٌ' },
          { q: '{{يَنْتَظِرُ}} fiilinden "bekleyen"', options: ['مُنْتَظِرٌ', 'مُنْتَظَرٌ', 'مَنْظُورٌ', 'نَاظِرٌ'], a: 'مُنْتَظِرٌ' },
          { q: 'Türkçedeki "malum" kelimesi hangi kalıpta?', options: ['مَفْعُول', 'فَاعِل', 'مَفْعَل', 'مُفَعِّل'], a: 'مَفْعُول' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Cümleye uyan türevi seç.', glyph: '___',
        items: [
          { s: 'أَخِي ___ فِي الشَّرِكَةِ', tr: 'Ağabeyim şirkette çevirmen.', hint: 'çevirmen', options: ['مُتَرْجِمٌ', 'مُتَرْجَمٌ', 'تَرْجَمَةٌ'], a: 'مُتَرْجِمٌ' },
          { s: 'الْمَتْجَرُ ___ حَتَّى الْعَاشِرَةِ', tr: 'Mağaza saat ona kadar açık.', hint: 'açık', options: ['مَفْتُوحٌ', 'فَاتِحٌ', 'فَتْحٌ'], a: 'مَفْتُوحٌ' },
          { s: 'نَلْعَبُ الْكُرَةَ فِي ___', tr: 'Stadyumda top oynuyoruz.', hint: 'stadyum', options: ['الْمَلْعَبِ', 'اللَّاعِبِ', 'الْمَلْعُوبِ'], a: 'الْمَلْعَبِ' },
          { s: 'هٰذَا الْكِتَابُ ___ إِلَى التُّرْكِيَّةِ', tr: 'Bu kitap Türkçeye çevrilmiş.', hint: 'çevrilmiş', options: ['مُتَرْجَمٌ', 'مُتَرْجِمٌ', 'تَرْجَمَ'], a: 'مُتَرْجَمٌ' },
          { s: 'نَجِيبُ مَحْفُوظ ___ مَشْهُورٌ', tr: 'Necib Mahfuz ünlü bir yazar.', hint: 'yazar', options: ['كَاتِبٌ', 'مَكْتُوبٌ', 'مَكْتَبٌ'], a: 'كَاتِبٌ' }
        ]
      },
      {
        type: 'test', title: 'Türemiş isimler testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{مُسْتَخْدِمٌ}} ne demektir?', options: ['kullanıcı', 'kullanılmış', 'kullanma', 'hizmetçi'], a: 'kullanıcı' },
          { t: 'tf', s: 'مُعَلَّمٌ "öğretmen" demektir.', a: false, why: 'Öğretmen {{مُعَلِّم}}; {{مُعَلَّم}} öğretilmiş.' },
          { t: 'tf', s: 'مَسْجِد kelimesi yer ismidir.', a: true },
          { t: 'order', w: ['الْمَكْتَبَةُ', 'مَفْتُوحَةٌ', 'الْيَوْمَ'], tr: 'Kütüphane bugün açık.' },
          { t: 'order', w: ['أَبِي', 'مُدَرِّسٌ', 'فِي', 'مَدْرَسَةٍ'], tr: 'Babam bir okulda öğretmen.' },
          { q: '{{شَرِبَ}} fiilinden "içecek"', options: ['مَشْرُوبٌ', 'شَارِبٌ', 'مَشْرَبٌ', 'شُرْبٌ'], a: 'مَشْرُوبٌ' },
          { t: 'fill', s: 'نَحْنُ ___ الضُّيُوفَ', tr: 'Misafirleri bekliyoruz (beklemekteyiz).', hint: 'bekleyenler', options: ['مُنْتَظِرُونَ', 'مُنْتَظَرُونَ', 'نَاظِرُونَ'], a: 'مُنْتَظِرُونَ' },
          { q: '{{د ر س}} kökünden "okul"', options: ['مَدْرَسَةٌ', 'مُدَرِّسٌ', 'دِرَاسَةٌ', 'دَارِسٌ'], a: 'مَدْرَسَةٌ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 33. İsm-i mevsul */
  {
    id: 'ism-i-mevsul', n: 33, level: 'Orta', glyph: 'ذ', ar: 'الِاسْمُ الْمَوْصُولُ', name: 'İsm-i Mevsul: "-an, -en, -dığı"',
    desc: 'Sıfat cümlesi kurmak: {{الطَّالِبُ الَّذِي نَجَحَ}}, {{الْكِتَابُ الَّذِي قَرَأْتُهُ}}, {{مَنْ}}, {{مَا}}.',
    long: 'الَّذِي ve ailesiyle "sınavı geçen öğrenci", "okuduğum kitap" gibi yapılar; dönüş zamiri; belirsiz isimden sonra ism-i mevsul kullanılmaması; مَنْ ve مَا.',
    tags: 'ism-i mevsul ellezi elleti ellezine men ma relative pronoun -an -en -dığı sıfat cümlesi',
    readMins: 11,
    intro: 'Türkçede "sınavı geç<b>en</b> öğrenci", "oku<b>duğum</b> kitap" deriz; ek fiile gelir. Arapçada bunun yerine ismin arkasından {{الَّذِي}} "ki o" gibi bir kelime gelir ve ardından tam bir cümle söylenir: {{الطَّالِبُ الَّذِي نَجَحَ}}.',
    lesson: [
      {
        h: 'الَّذِي ailesi',
        p: ['İsm-i mevsul, önündeki isme cinsiyet ve sayıca uyar.'],
        table: {
          cols: ['', 'Erkek', 'Dişi'],
          rows: [
            ['Tekil', 'الَّذِي', 'الَّتِي'],
            ['İkil', 'اللَّذَانِ / اللَّذَيْنِ', 'اللَّتَانِ / اللَّتَيْنِ'],
            ['Çoğul', 'الَّذِينَ', 'اللَّاتِي / اللَّوَاتِي']
          ]
        },
        ex: [
          { ar: 'الطَّالِبُ الَّذِي نَجَحَ', tl: "et-tâlibu'llezî necehe", tr: 'geçen öğrenci', en: 'the student who passed' },
          { ar: 'الْمَدِينَةُ الَّتِي زُرْتُهَا', tl: "el-medînetu'lletî zurtuhâ", tr: 'ziyaret ettiğim şehir', en: 'the city that I visited' },
          { ar: 'الْمُهَنْدِسُونَ الَّذِينَ يَعْمَلُونَ هُنَا', tl: "el-muhendisûne'llezîne ya‘melûne hunâ", tr: 'burada çalışan mühendisler', en: 'the engineers who work here' }
        ],
        tips: ['Cansız çoğul dişil tekil gibidir: {{الْكُتُبُ الَّتِي اشْتَرَيْتُهَا}} "aldığım kitaplar".']
      },
      {
        h: 'Dönüş zamiri',
        p: [
          'Mevsulden sonraki cümle, önceki isme bir zamirle bağlanır: {{الْكِتَابُ الَّذِي قَرَأْتُهُ}} "okuduğum kitap" (kelimesi kelimesine: ki onu okudum).',
          'Önceki isim cümlede özne ise zamir fiilin içindedir, ayrıca yazılmaz: {{الرَّجُلُ الَّذِي جَاءَ}} "gelen adam".'
        ],
        ex: [
          { ar: 'هٰذَا هُوَ الْفِيلْمُ الَّذِي شَاهَدْنَاهُ', tl: "hâzâ huve'l-film ellezî şâhednâhu", tr: 'İzlediğimiz film bu.', en: 'This is the film we watched.' },
          { ar: 'أَيْنَ الْحَقِيبَةُ الَّتِي وَضَعْتُ فِيهَا الْمِفْتَاحَ؟', tl: "eyne'l-hakîbetu'lletî veda‘tu fîhe'l-miftâh?", tr: 'İçine anahtarı koyduğum çanta nerede?', en: 'Where is the bag I put the key in?' }
        ],
        cmp: { tr: 'Türkçede "okuduğum kitap" derken zamir yoktur. Arapçada {{ـهُ}} zamiri unutulmaz: {{قَرَأْتُهُ}}.', en: 'İngilizcede "the book (that) I read" denir; "it" eklenmez. Arapçada eklenir.' }
      },
      {
        h: 'Belirsiz isimden sonra mevsul yok',
        p: ['Önceki isim belirsizse ({{الـ}} yoksa) {{الَّذِي}} kullanılmaz; cümle doğrudan gelir: {{رَأَيْتُ رَجُلًا يَقْرَأُ}} "Okuyan bir adam gördüm.", {{هٰذَا كِتَابٌ قَرَأْتُهُ}} "Bu okuduğum bir kitap."'],
        ex: [
          { ar: 'سَكَنْتُ فِي بَيْتٍ لَهُ حَدِيقَةٌ كَبِيرَةٌ', tl: 'sekentu fî beytin lehû hadîkatun kebîra', tr: 'Büyük bahçesi olan bir evde oturdum.', en: 'I lived in a house that had a big garden.' },
          { ar: 'عِنْدِي صَدِيقٌ يَتَكَلَّمُ خَمْسَ لُغَاتٍ', tl: "‘indî sadîkun yetekellemu hamse lugât", tr: 'Beş dil konuşan bir arkadaşım var.', en: 'I have a friend who speaks five languages.' }
        ]
      },
      {
        h: 'مَنْ ve مَا: "kim ki", "ne ki"',
        p: ['Önünde isim olmadan "...an kişi" ve "...an şey" demek için {{مَنْ}} ve {{مَا}} kullanılır: {{مَنْ يَدْرُسْ يَنْجَحْ}} "Çalışan başarır.", {{فَهِمْتُ مَا قُلْتَ}} "Söylediğini anladım."'],
        ex: [
          { ar: 'لَا أَعْرِفُ مَنْ كَتَبَ هٰذَا', tl: "lâ a‘rifu men ketebe hâzâ", tr: 'Bunu kimin yazdığını bilmiyorum.', en: "I don't know who wrote this." },
          { ar: 'خُذْ مَا تُرِيدُ', tl: 'huz mâ turîd', tr: 'İstediğini al.', en: 'Take what you want.' }
        ]
      }
    ],
    keys: [
      '{{الَّذِي}} (erkek), {{الَّتِي}} (dişi), {{الَّذِينَ}} (erkek çoğul), {{اللَّاتِي}} (kadın çoğul).',
      'Dönüş zamiri unutulmaz: {{الْكِتَابُ الَّذِي قَرَأْتُهُ}}.',
      'Belirsiz isimden sonra mevsul gelmez: {{رَأَيْتُ رَجُلًا يَقْرَأُ}}.',
      '{{مَنْ}} "kim ki", {{مَا}} "ne ki": {{فَهِمْتُ مَا قُلْتَ}}.'
    ],
    mistakes: [
      { bad: 'الْكِتَابُ الَّذِي قَرَأْتُ', good: 'الْكِتَابُ الَّذِي قَرَأْتُهُ', why: 'Nesne olan isme dönüş zamiri gerekir.' },
      { bad: 'رَأَيْتُ رَجُلًا الَّذِي يَقْرَأُ', good: 'رَأَيْتُ رَجُلًا يَقْرَأُ', why: 'Belirsiz isimden sonra mevsul kullanılmaz.' },
      { bad: 'الْبِنْتُ الَّذِي نَجَحَتْ', good: 'الْبِنْتُ الَّتِي نَجَحَتْ', why: 'Mevsul isme cinsiyetçe uyar.' }
    ],
    words: [
      { ar: 'الَّذِي', tl: 'ellezî', tr: 'ki o (erkek)', en: 'who, which (m.)' },
      { ar: 'الَّتِي', tl: 'elletî', tr: 'ki o (dişi)', en: 'who, which (f.)' },
      { ar: 'الَّذِينَ', tl: 'ellezîne', tr: 'ki onlar (erkek)', en: 'who (m. pl.)' },
      { ar: 'اللَّاتِي', tl: 'ellâtî', tr: 'ki onlar (kadın)', en: 'who (f. pl.)' },
      { ar: 'مَنْ', tl: 'men', tr: 'kim ki, ...an kişi', en: 'whoever, who' },
      { ar: 'مَا', tl: 'mâ', tr: 'ne ki, ...an şey', en: 'what' },
      { ar: 'وَضَعَ', tl: "veda‘a", tr: 'koydu', en: 'put' },
      { ar: 'حَقِيبَة', tl: 'hakîbe', tr: 'çanta', en: 'bag' },
      { ar: 'زَارَ', tl: 'zâre', tr: 'ziyaret etti', en: 'visited' },
      { ar: 'اِشْتَرَى', tl: 'iştera', tr: 'satın aldı', en: 'bought' }
    ],
    acts: [
      { type: 'flash', title: 'Mevsul kartları', desc: 'İsm-i mevsulleri kartlarla öğren.', glyph: 'الَّذِي', items: null },
      {
        type: 'match', title: 'Yapı ve anlam', desc: 'Arapça yapıyı Türkçesiyle eşleştir.', glyph: 'الَّتِي',
        items: [['الطَّالِبُ الَّذِي نَجَحَ', 'geçen öğrenci'], ['الْكِتَابُ الَّذِي قَرَأْتُهُ', 'okuduğum kitap'], ['الْبِنْتُ الَّتِي تَدْرُسُ', 'ders çalışan kız'], ['الَّذِينَ يَعْمَلُونَ', 'çalışanlar'], ['مَا قُلْتَ', 'söylediğin'], ['مَنْ كَتَبَ', 'yazan kişi']]
      },
      {
        type: 'mc', title: 'Doğru mevsul', desc: 'Boşluğa uyanı seç.', glyph: 'مَنْ',
        items: [
          { q: '{{الْمُعَلِّمَةُ ___ تُدَرِّسُنَا}}', options: ['الَّتِي', 'الَّذِي', 'الَّذِينَ', 'مَنْ'], a: 'الَّتِي' },
          { q: '{{اللَّاعِبُونَ ___ فَازُوا}}', options: ['الَّذِينَ', 'الَّذِي', 'اللَّاتِي', 'الَّتِي'], a: 'الَّذِينَ' },
          { q: '{{الْكُتُبُ ___ اشْتَرَيْتُهَا}}', options: ['الَّتِي', 'الَّذِينَ', 'الَّذِي', 'اللَّذَانِ'], a: 'الَّتِي', why: 'Cansız çoğul dişil tekil gibidir.' },
          { q: '"Okuyan bir adam gördüm." hangisidir?', options: ['رَأَيْتُ رَجُلًا يَقْرَأُ', 'رَأَيْتُ رَجُلًا الَّذِي يَقْرَأُ', 'رَأَيْتُ الرَّجُلَ يَقْرَأُ الَّذِي', 'رَأَيْتُ الَّذِي رَجُلًا يَقْرَأُ'], a: 'رَأَيْتُ رَجُلًا يَقْرَأُ' },
          { q: '"Söylediğini anladım." hangisidir?', options: ['فَهِمْتُ مَا قُلْتَ', 'فَهِمْتُ مَنْ قُلْتَ', 'فَهِمْتُ الَّذِي قُلْتُ', 'فَهِمْتُ قُلْتَ'], a: 'فَهِمْتُ مَا قُلْتَ' },
          { q: '"İzlediğimiz film" hangisidir?', options: ['الْفِيلْمُ الَّذِي شَاهَدْنَاهُ', 'الْفِيلْمُ الَّتِي شَاهَدْنَا', 'الْفِيلْمُ شَاهَدْنَاهُ الَّذِي', 'فِيلْمٌ الَّذِي شَاهَدْنَاهُ'], a: 'الْفِيلْمُ الَّذِي شَاهَدْنَاهُ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Mevsulü ya da dönüş zamirini seç.', glyph: '___',
        items: [
          { s: 'الْمَدِينَةُ الَّتِي ___ جَمِيلَةٌ', tr: 'Ziyaret ettiğim şehir güzel.', hint: 'ziyaret ettiğim', options: ['زُرْتُهَا', 'زُرْتُ', 'زُرْتُهُ'], a: 'زُرْتُهَا' },
          { s: 'شَكَرْتُ الرَّجُلَ ___ سَاعَدَنِي', tr: 'Bana yardım eden adama teşekkür ettim.', hint: 'yardım eden', options: ['الَّذِي', 'الَّتِي', 'مَا'], a: 'الَّذِي' },
          { s: 'لَا أَعْرِفُ ___ فَتَحَ الْبَابَ', tr: 'Kapıyı kimin açtığını bilmiyorum.', hint: 'kim', options: ['مَنْ', 'مَا', 'الَّذِي'], a: 'مَنْ' },
          { s: 'عِنْدِي صَدِيقٌ ___ فِي مِصْرَ', tr: 'Mısır\'da oturan bir arkadaşım var.', hint: 'Belirsiz isim', options: ['يَسْكُنُ', 'الَّذِي يَسْكُنُ', 'الَّتِي تَسْكُنُ'], a: 'يَسْكُنُ' },
          { s: 'الطَّالِبَاتُ ___ نَجَحْنَ', tr: 'Geçen kız öğrenciler', hint: 'kadın çoğul', options: ['اللَّاتِي', 'الَّذِينَ', 'الَّتِي'], a: 'اللَّاتِي' }
        ]
      },
      {
        type: 'test', title: 'İsm-i mevsul testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{الَّذِينَ}} hangisi içindir?', options: ['erkek çoğul', 'kadın çoğul', 'erkek tekil', 'ikil'], a: 'erkek çoğul' },
          { t: 'tf', s: 'Belirsiz isimden sonra الَّذِي kullanılmaz.', a: true },
          { t: 'tf', s: 'الْكِتَابُ الَّذِي قَرَأْتُ tam ve doğru bir yapıdır.', a: false, why: 'Dönüş zamiri gerekir: {{قَرَأْتُهُ}}.' },
          { t: 'order', w: ['الْكِتَابُ', 'الَّذِي', 'قَرَأْتُهُ', 'مُمْتِعٌ'], tr: 'Okuduğum kitap zevkli.' },
          { t: 'order', w: ['خُذْ', 'مَا', 'تُرِيدُ'], tr: 'İstediğini al.' },
          { q: '{{مَنْ جَدَّ وَجَدَ}} ne demektir?', options: ['Çalışan bulur.', 'Kim çalıştı?', 'Çalışmadı, bulmadı.', 'Bulunan çalıştı.'], a: 'Çalışan bulur.' },
          { t: 'fill', s: 'الْبَيْتُ الَّذِي ___ فِيهِ قَدِيمٌ', tr: 'Oturduğumuz ev eski.', hint: 'oturduğumuz', options: ['نَسْكُنُ', 'يَسْكُنُ', 'سَكَنُوا'], a: 'نَسْكُنُ' },
          { q: '"Gelen adam" hangisidir?', options: ['الرَّجُلُ الَّذِي جَاءَ', 'الرَّجُلُ الَّتِي جَاءَتْ', 'رَجُلٌ الَّذِي جَاءَ', 'الرَّجُلُ الَّذِي جَاءَهُ'], a: 'الرَّجُلُ الَّذِي جَاءَ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 34. Şart */
  {
    id: 'sart', n: 34, level: 'Orta', glyph: 'ش', ar: 'أُسْلُوبُ الشَّرْطِ', name: 'Şart Cümlesi: "-sa, -se"',
    desc: '"Eğer" cümleleri: {{إِنْ تَدْرُسْ تَنْجَحْ}}, {{إِذَا جَاءَ الصَّيْفُ سَافَرْنَا}}, {{لَوْ كَانَ عِنْدِي مَالٌ لَاشْتَرَيْتُ}}.',
    long: 'إِنْ, إِذَا ve لَوْ ile şart cümlesi; إِنْ\'den sonra muzarinin cezmi ya da mazi kullanımı; gerçek dışı şartta لَوْ ... لَـ; cevaba فَـ gelmesi gereken durumlar; مَنْ ile şart.',
    tags: 'şart koşul eğer in iza lev fe conditional if -sa -se cevap cümlesi',
    readMins: 12,
    intro: 'Türkçede şart için fiile <b>-sa, -se</b> eklenir. Arapçada cümlenin başına bir şart edatı gelir. En çok kullanılan üç edat {{إِنْ}}, {{إِذَا}} ve {{لَوْ}}\'dir ve her birinin rengi farklıdır.',
    lesson: [
      {
        h: 'إِنْ: "eğer"',
        p: [
          '{{إِنْ}}\'den sonra iki fiil gelir: şart ve cevap. Muzari kullanılırsa ikisi de <b>meczum</b> (sonu sakin) olur: {{إِنْ تَدْرُسْ تَنْجَحْ}} "Çalışırsan başarırsın."',
          'İki fiil mazi de olabilir; anlam yine şimdiki ya da gelecektir: {{إِنْ دَرَسْتَ نَجَحْتَ}}.'
        ],
        ex: [
          { ar: 'إِنْ تُسَافِرْ أُسَافِرْ مَعَكَ', tl: "in tusâfir usâfir me‘ak", tr: 'Yolculuğa çıkarsan seninle gelirim.', en: 'If you travel, I will travel with you.' },
          { ar: 'إِنْ تَأْكُلُوا كَثِيرًا تَمْرَضُوا', tl: 'in te\'kulû kesîren temradû', tr: 'Çok yerseniz hastalanırsınız.', en: 'If you eat a lot, you will get sick.' }
        ],
        tips: ['Ekli biçimlerde {{ن}} düşer: {{تَأْكُلُونَ}} → {{إِنْ تَأْكُلُوا}}.']
      },
      {
        h: 'إِذَا: "-dığında, -sa"',
        p: ['{{إِذَا}} olması beklenen durumlar için kullanılır ve genellikle <b>mazi</b> ile gelir; anlam geleceği gösterir: {{إِذَا جَاءَ الصَّيْفُ سَافَرْنَا}} "Yaz gelince yolculuğa çıkarız." Günlük dilde en sık kullanılan şart edatıdır.'],
        ex: [
          { ar: 'إِذَا وَصَلْتَ فَاتَّصِلْ بِي', tl: "izâ vasalte fe't-tasil bî", tr: 'Varınca beni ara.', en: 'When you arrive, call me.' },
          { ar: 'إِذَا تَعِبْتَ فَاسْتَرِحْ', tl: "izâ te‘ibte fe'sterih", tr: 'Yorulursan dinlen.', en: 'If you get tired, rest.' }
        ]
      },
      {
        h: 'لَوْ: gerçek dışı şart',
        p: ['{{لَوْ}} gerçekleşmemiş ya da gerçekleşmesi zor durumlar içindir: "-saydı, -sa". Cevabın başına çoğunlukla {{لَـ}} gelir: {{لَوْ كَانَ عِنْدِي مَالٌ لَاشْتَرَيْتُ سَيَّارَةً}} "Param olsaydı araba alırdım."'],
        ex: [
          { ar: 'لَوْ دَرَسْتَ لَنَجَحْتَ', tl: 'lev dereste le-necahte', tr: 'Çalışsaydın geçerdin.', en: 'If you had studied, you would have passed.' },
          { ar: 'لَوْ كُنْتُ طَائِرًا لَطِرْتُ إِلَيْكَ', tl: 'lev kuntu tâiren le-tirtu ileyk', tr: 'Kuş olsaydım sana uçardım.', en: 'If I were a bird, I would fly to you.' }
        ],
        cmp: { tr: 'Türkçedeki "-saydı ... -rdı" kalıbının karşılığıdır.', en: 'İngilizcedeki "if I had ..., I would have ..." kalıbına karşılık gelir.' }
      },
      {
        h: 'Cevaba فَـ ne zaman gelir?',
        p: ['Cevap cümlesi düz bir fiil değilse başına {{فَـ}} gelir: emir, yasaklama, isim cümlesi, {{لَنْ}}, {{سَـ}} ya da {{قَدْ}} ile başlıyorsa.'],
        table: {
          cols: ['Cevap türü', 'Örnek'],
          rows: [
            ['emir', 'إِذَا وَصَلْتَ فَاتَّصِلْ بِي'],
            ['yasaklama', 'إِذَا تَأَخَّرْتَ فَلَا تَقْلَقْ'],
            ['isim cümlesi', 'إِنْ دَرَسْتَ فَأَنْتَ نَاجِحٌ'],
            ['لَنْ', 'إِنْ لَمْ تَدْرُسْ فَلَنْ تَنْجَحَ']
          ]
        },
        tips: ['{{مَنْ}} de şart edatı olur: {{مَنْ جَدَّ وَجَدَ}} "Çalışan bulur.", {{مَنْ يَزْرَعْ يَحْصُدْ}} "Eken biçer."']
      }
    ],
    keys: [
      '{{إِنْ}} + muzari: iki fiil de meczum: {{إِنْ تَدْرُسْ تَنْجَحْ}}.',
      '{{إِذَا}} + mazi: beklenen durum, günlük dilde en sık: {{إِذَا جَاءَ الصَّيْفُ سَافَرْنَا}}.',
      '{{لَوْ}} ... {{لَـ}}: gerçek dışı: {{لَوْ دَرَسْتَ لَنَجَحْتَ}}.',
      'Cevap emir, yasak, isim cümlesi ya da {{لَنْ}} ise başına {{فَـ}} gelir.'
    ],
    mistakes: [
      { bad: 'إِنْ تَدْرُسُ تَنْجَحُ', good: 'إِنْ تَدْرُسْ تَنْجَحْ', why: '{{إِنْ}}\'den sonra muzari meczumdur.' },
      { bad: 'إِذَا وَصَلْتَ اتَّصِلْ بِي', good: 'إِذَا وَصَلْتَ فَاتَّصِلْ بِي', why: 'Cevap emir olunca {{فَـ}} gerekir.' },
      { bad: 'لَوْ دَرَسْتَ نَجَحْتَ (gerçek dışı vurgusu yok)', good: 'لَوْ دَرَسْتَ لَنَجَحْتَ', why: '{{لَوْ}}\'nun cevabında çoğunlukla {{لَـ}} bulunur.' }
    ],
    words: [
      { ar: 'إِنْ', tl: 'in', tr: 'eğer', en: 'if' },
      { ar: 'إِذَا', tl: 'izâ', tr: '-dığında, -sa', en: 'when, if' },
      { ar: 'لَوْ', tl: 'lev', tr: '-saydı', en: 'if (unreal)' },
      { ar: 'اِتَّصَلَ', tl: 'ittasala', tr: 'aradı (telefonla)', en: 'called' },
      { ar: 'تَعِبَ', tl: "te‘ibe", tr: 'yoruldu', en: 'got tired' },
      { ar: 'اِسْتَرَاحَ', tl: 'isterâha', tr: 'dinlendi', en: 'rested' },
      { ar: 'قَلِقَ', tl: 'kalika', tr: 'endişelendi', en: 'worried' },
      { ar: 'مَرِضَ', tl: 'maride', tr: 'hastalandı', en: 'fell ill' },
      { ar: 'زَرَعَ', tl: "zera‘a", tr: 'ekti', en: 'planted' },
      { ar: 'حَصَدَ', tl: 'hasade', tr: 'biçti', en: 'harvested' }
    ],
    acts: [
      { type: 'flash', title: 'Şart kartları', desc: 'Şart edatlarını ve fiilleri kartlarla öğren.', glyph: 'إِذَا', items: null },
      {
        type: 'match', title: 'Cümle ve anlam', desc: 'Şart cümlesini anlamıyla eşleştir.', glyph: 'لَوْ',
        items: [['إِنْ تَدْرُسْ تَنْجَحْ', 'Çalışırsan başarırsın.'], ['إِذَا وَصَلْتَ فَاتَّصِلْ', 'Varınca ara.'], ['لَوْ دَرَسْتَ لَنَجَحْتَ', 'Çalışsaydın geçerdin.'], ['مَنْ جَدَّ وَجَدَ', 'Çalışan bulur.'], ['إِذَا تَعِبْتَ فَاسْتَرِحْ', 'Yorulursan dinlen.'], ['مَنْ يَزْرَعْ يَحْصُدْ', 'Eken biçer.']]
      },
      {
        type: 'mc', title: 'Doğru şart', desc: 'Uygun edatı ya da biçimi seç.', glyph: 'إِنْ',
        items: [
          { q: '"Param olsaydı ev alırdım." Hangi edat?', options: ['لَوْ', 'إِذَا', 'إِنْ', 'مَنْ'], a: 'لَوْ' },
          { q: '{{إِنْ ___ تَنْجَحْ}}', options: ['تَدْرُسْ', 'تَدْرُسُ', 'تَدْرُسَ', 'دَرْسٌ'], a: 'تَدْرُسْ' },
          { q: '{{إِذَا وَصَلْتَ ___ بِي}}', options: ['فَاتَّصِلْ', 'اِتَّصَلْتَ', 'تَتَّصِلُ', 'لَاتَّصَلْتَ'], a: 'فَاتَّصِلْ' },
          { q: '{{لَوْ كُنْتُ طَائِرًا ___ إِلَيْكَ}}', options: ['لَطِرْتُ', 'فَطِرْتُ', 'أَطِيرُ', 'طِرْ'], a: 'لَطِرْتُ' },
          { q: '{{إِنْ تَأْكُلُوا كَثِيرًا ___}}', options: ['تَمْرَضُوا', 'تَمْرَضُونَ', 'مَرِضْتُمْ', 'فَتَمْرَضُونَ'], a: 'تَمْرَضُوا' },
          { q: 'Günlük dilde en sık kullanılan şart edatı', options: ['إِذَا', 'لَوْ', 'إِنْ', 'مَهْمَا'], a: 'إِذَا' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Şart cümlesini tamamla.', glyph: '___',
        items: [
          { s: 'إِذَا جَاءَ الصَّيْفُ ___ إِلَى الْبَحْرِ', tr: 'Yaz gelince denize gideriz.', hint: 'gideriz', options: ['ذَهَبْنَا', 'نَذْهَبُ', 'فَذَهَبْنَا'], a: 'ذَهَبْنَا' },
          { s: 'إِذَا تَأَخَّرْتَ ___ تَقْلَقْ', tr: 'Gecikirsen endişelenme.', hint: 'yasak', options: ['فَلَا', 'لَا', 'لَنْ'], a: 'فَلَا' },
          { s: 'لَوْ كَانَ عِنْدِي وَقْتٌ ___ مَعَكُمْ', tr: 'Vaktim olsaydı sizinle gelirdim.', hint: 'gelirdim', options: ['لَذَهَبْتُ', 'أَذْهَبُ', 'فَاذْهَبْ'], a: 'لَذَهَبْتُ' },
          { s: 'إِنْ ___ الْكِتَابَ تَفْهَمِ الدَّرْسَ', tr: 'Kitabı okursan dersi anlarsın.', hint: 'okursan', options: ['تَقْرَأْ', 'تَقْرَأُ', 'قَرَأْتَ فَـ'], a: 'تَقْرَأْ' },
          { s: 'إِنْ دَرَسْتَ ___ نَاجِحٌ', tr: 'Çalışırsan başarılısın.', hint: 'isim cümlesi', options: ['فَأَنْتَ', 'أَنْتَ', 'لَأَنْتَ'], a: 'فَأَنْتَ' }
        ]
      },
      {
        type: 'test', title: 'Şart testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{لَوْ}} hangi tür şart için kullanılır?', options: ['gerçek dışı', 'kesin olacak', 'geçmişte gerçekleşmiş', 'emir'], a: 'gerçek dışı' },
          { t: 'tf', s: 'إِذَا çoğunlukla mazi ile gelir ama anlamı gelecektir.', a: true },
          { t: 'tf', s: 'Cevap emir olsa da başına فَـ gelmez.', a: false, why: 'Cevap emirse {{فَـ}} gelir.' },
          { t: 'order', w: ['إِنْ', 'تَدْرُسْ', 'تَنْجَحْ'], tr: 'Çalışırsan başarırsın.' },
          { t: 'order', w: ['إِذَا', 'تَعِبْتَ', 'فَاسْتَرِحْ'], tr: 'Yorulursan dinlen.' },
          { q: '{{مَنْ يَزْرَعْ يَحْصُدْ}} ne demektir?', options: ['Eken biçer.', 'Kim ekti?', 'Ekmeyen biçmez.', 'Ekti ve biçti.'], a: 'Eken biçer.' },
          { t: 'fill', s: 'إِنْ لَمْ تَدْرُسْ ___ تَنْجَحَ', tr: 'Çalışmazsan başaramazsın.', hint: 'لَنْ ile', options: ['فَلَنْ', 'لَنْ', 'لَمْ'], a: 'فَلَنْ' },
          { q: '"Çalışsaydın geçerdin." hangisidir?', options: ['لَوْ دَرَسْتَ لَنَجَحْتَ', 'إِنْ تَدْرُسْ تَنْجَحْ', 'إِذَا دَرَسْتَ نَجَحْتَ', 'لَوْ تَدْرُسُ تَنْجَحُ'], a: 'لَوْ دَرَسْتَ لَنَجَحْتَ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 35. Meçhul */
  {
    id: 'mechul', n: 35, level: 'Orta', glyph: 'ض', ar: 'الْمَبْنِيُّ لِلْمَجْهُولِ', name: 'Edilgen Fiil (Meçhul)',
    desc: 'Yapanı söylenmeyen fiil: {{كُتِبَ الدَّرْسُ}} ders yazıldı, {{يُقَالُ}} denir, {{وُلِدْتُ}} doğdum.',
    long: 'Mazide ve muzaride meçhul fiil yapmak; nesnenin özneye (naib-i fail) dönüşmesi; mezid fiillerde meçhul; haberlerde ve günlük dilde sık geçen meçhul fiiller.',
    tags: 'meçhul edilgen pasif mechul naib fail kutibe yuktebu yukalu wulidtu passive voice',
    readMins: 11,
    intro: 'Türkçede "yaz<b>ıl</b>dı", "aç<b>ıl</b>dı" diyerek yapanı söylemeden konuşuruz. Arapçada fiilin <b>harekeleri</b> değişerek aynı anlam verilir: {{كَتَبَ}} yazdı → {{كُتِبَ}} yazıldı. Haber metinlerinde ve resmî yazılarda çok sık karşına çıkar.',
    lesson: [
      {
        h: 'Mazide meçhul: u ... i',
        p: ['İlk harf <b>ötreli</b>, sondan önceki harf <b>esreli</b> olur: {{كَتَبَ}} → {{كُتِبَ}}, {{فَتَحَ}} → {{فُتِحَ}}, {{سَرَقَ}} → {{سُرِقَ}}.'],
        table: {
          cols: ['Malum (etken)', 'Meçhul (edilgen)', 'Anlam'],
          rows: [
            ['كَتَبَ', 'كُتِبَ', 'yazıldı'],
            ['فَتَحَ', 'فُتِحَ', 'açıldı'],
            ['سَرَقَ', 'سُرِقَ', 'çalındı'],
            ['أَرْسَلَ', 'أُرْسِلَ', 'gönderildi'],
            ['عَلَّمَ', 'عُلِّمَ', 'öğretildi'],
            ['اِسْتَخْدَمَ', 'اُسْتُخْدِمَ', 'kullanıldı']
          ]
        },
        tips: ['Mezid fiillerde ötre baştaki her harekeli harfe yayılır ({{اُسْتُخْدِمَ}}), sondan önceki harf yine esrelidir.']
      },
      {
        h: 'Muzaride meçhul: u ... a',
        p: ['Baştaki harf <b>ötreli</b>, sondan önceki harf <b>üstünlü</b> olur: {{يَكْتُبُ}} → {{يُكْتَبُ}}, {{يُرْسِلُ}} → {{يُرْسَلُ}}, {{يَسْتَخْدِمُ}} → {{يُسْتَخْدَمُ}}.'],
        ex: [
          { ar: 'تُكْتَبُ الْعَرَبِيَّةُ مِنَ الْيَمِينِ إِلَى الْيَسَارِ', tl: "tuktebu'l-‘arabiyyetu mine'l-yemîni ile'l-yesâr", tr: 'Arapça sağdan sola yazılır.', en: 'Arabic is written from right to left.' },
          { ar: 'يُسْتَخْدَمُ هٰذَا الدَّوَاءُ لِلصُّدَاعِ', tl: "yustahdemu hâze'd-devâu li's-sudâ‘", tr: 'Bu ilaç baş ağrısı için kullanılır.', en: 'This medicine is used for headaches.' }
        ]
      },
      {
        h: 'Nesne özne olur',
        p: [
          'Meçhul cümlede yapan söylenmez; etken cümlenin nesnesi özne yerine geçer ve <b>ötre</b> alır. Buna naib-i fail denir: {{كَتَبَ الطَّالِبُ الدَّرْسَ}} → {{كُتِبَ الدَّرْسُ}}.',
          'Fiil yeni özneye cinsiyetçe uyar: {{كُتِبَتِ الرِّسَالَةُ}} "Mektup yazıldı."'
        ],
        ex: [
          { ar: 'سُرِقَتْ سَيَّارَتِي أَمْسِ', tl: 'surikat seyyâratî ems', tr: 'Arabam dün çalındı.', en: 'My car was stolen yesterday.' },
          { ar: 'فُتِحَ الْمَتْحَفُ لِلزُّوَّارِ', tl: "futiha'l-methafu li'z-zuvvâr", tr: 'Müze ziyaretçilere açıldı.', en: 'The museum was opened to visitors.' }
        ]
      },
      {
        h: 'Sık kullanılan meçhul fiiller',
        p: ['Bazı fiiller neredeyse hep meçhul kullanılır; bunları kalıp olarak ezberle.'],
        table: {
          cols: ['Fiil', 'Anlam', 'Örnek'],
          rows: [
            ['وُلِدَ', 'doğdu', 'وُلِدْتُ فِي أَنْقَرَةَ'],
            ['يُقَالُ', 'denir, söylenir', 'يُقَالُ إِنَّ الْجَوَّ سَيَتَحَسَّنُ'],
            ['تُوُفِّيَ', 'vefat etti', 'تُوُفِّيَ جَدِّي سَنَةَ أَلْفَيْنِ'],
            ['أُعْلِنَ', 'ilan edildi', 'أُعْلِنَتِ النَّتَائِجُ'],
            ['يُمْنَعُ', 'yasaktır', 'يُمْنَعُ التَّدْخِينُ']
          ]
        }
      }
    ],
    keys: [
      'Mazide meçhul: ilk harf ötre, sondan önceki esre: {{كُتِبَ}}.',
      'Muzaride meçhul: ilk harf ötre, sondan önceki üstün: {{يُكْتَبُ}}.',
      'Nesne özne olur ve ötre alır: {{كُتِبَ الدَّرْسُ}}; fiil ona cinsiyetçe uyar.',
      'Kalıplaşmış: {{وُلِدْتُ}} doğdum, {{يُقَالُ}} denir, {{يُمْنَعُ}} yasaktır.'
    ],
    mistakes: [
      { bad: 'كُتِبَ الدَّرْسَ', good: 'كُتِبَ الدَّرْسُ', why: 'Meçhulde nesne özne yerine geçer ve ötre alır.' },
      { bad: 'وَلَدْتُ فِي إِسْطَنْبُولَ', good: 'وُلِدْتُ فِي إِسْطَنْبُولَ', why: '"Doğdum" meçhuldür; {{وَلَدْتُ}} "doğurdum" demektir.' },
      { bad: 'سُرِقَ السَّيَّارَةُ', good: 'سُرِقَتِ السَّيَّارَةُ', why: 'Fiil dişil özneye uyar.' }
    ],
    words: [
      { ar: 'كُتِبَ', tl: 'kutibe', tr: 'yazıldı', en: 'was written' },
      { ar: 'سُرِقَ', tl: 'surika', tr: 'çalındı', en: 'was stolen' },
      { ar: 'وُلِدَ', tl: 'vulide', tr: 'doğdu', en: 'was born' },
      { ar: 'يُقَالُ', tl: 'yukâlu', tr: 'denir', en: 'it is said' },
      { ar: 'تُوُفِّيَ', tl: 'tuvuffiye', tr: 'vefat etti', en: 'passed away' },
      { ar: 'أُعْلِنَ', tl: "u‘line", tr: 'ilan edildi', en: 'was announced' },
      { ar: 'يُمْنَعُ', tl: "yumne‘u", tr: 'yasaktır', en: 'is forbidden' },
      { ar: 'نَتِيجَة', tl: 'netîce', tr: 'sonuç', en: 'result' },
      { ar: 'تَدْخِين', tl: 'tedhîn', tr: 'sigara içme', en: 'smoking' },
      { ar: 'زَائِر', tl: 'zâir', tr: 'ziyaretçi', en: 'visitor' }
    ],
    acts: [
      { type: 'flash', title: 'Meçhul kartları', desc: 'Meçhul fiilleri kartlarla öğren.', glyph: 'كُتِبَ', items: null },
      {
        type: 'match', title: 'Etken ve edilgen', desc: 'Fiili meçhul hâliyle eşleştir.', glyph: 'فُعِلَ',
        items: [['كَتَبَ', 'كُتِبَ'], ['فَتَحَ', 'فُتِحَ'], ['أَرْسَلَ', 'أُرْسِلَ'], ['يَكْتُبُ', 'يُكْتَبُ'], ['يَسْتَخْدِمُ', 'يُسْتَخْدَمُ'], ['عَلَّمَ', 'عُلِّمَ']]
      },
      {
        type: 'mc', title: 'Doğru biçim', desc: 'Meçhul fiili ya da cümleyi seç.', glyph: 'يُفْعَلُ',
        items: [
          { q: '{{سَرَقَ}} → meçhul', options: ['سُرِقَ', 'سَرِقَ', 'يُسْرَقُ', 'سُرَقَ'], a: 'سُرِقَ' },
          { q: '{{يَفْتَحُ}} → meçhul', options: ['يُفْتَحُ', 'يُفْتِحُ', 'فُتِحَ', 'يَفْتَحُ'], a: 'يُفْتَحُ' },
          { q: '"Ders yazıldı." hangisidir?', options: ['كُتِبَ الدَّرْسُ', 'كُتِبَ الدَّرْسَ', 'كَتَبَ الدَّرْسُ', 'يُكْتَبُ الدَّرْسَ'], a: 'كُتِبَ الدَّرْسُ' },
          { q: '"İstanbul\'da doğdum." hangisidir?', options: ['وُلِدْتُ فِي إِسْطَنْبُولَ', 'وَلَدْتُ فِي إِسْطَنْبُولَ', 'يُولَدُ فِي إِسْطَنْبُولَ', 'وَلِدْتُ فِي إِسْطَنْبُولَ'], a: 'وُلِدْتُ فِي إِسْطَنْبُولَ' },
          { q: '{{يُمْنَعُ التَّدْخِينُ}} ne demektir?', options: ['Sigara içmek yasaktır.', 'Sigarayı yasakladı.', 'Sigara içiyor.', 'Sigara içilmez mi?'], a: 'Sigara içmek yasaktır.' },
          { q: '"Mektup gönderildi." hangisidir?', options: ['أُرْسِلَتِ الرِّسَالَةُ', 'أُرْسِلَ الرِّسَالَةَ', 'أَرْسَلَتِ الرِّسَالَةُ', 'يُرْسِلُ الرِّسَالَةَ'], a: 'أُرْسِلَتِ الرِّسَالَةُ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Meçhul cümleyi tamamla.', glyph: '___',
        items: [
          { s: '___ الْعَرَبِيَّةُ مِنَ الْيَمِينِ', tr: 'Arapça sağdan yazılır.', hint: 'yazılır (dişil)', options: ['تُكْتَبُ', 'تَكْتُبُ', 'كُتِبَ'], a: 'تُكْتَبُ' },
          { s: 'سُرِقَتْ ___', tr: 'Çantam çalındı.', hint: 'çantam', options: ['حَقِيبَتِي', 'حَقِيبَتِيَ', 'الْحَقِيبَةَ'], a: 'حَقِيبَتِي' },
          { s: '___ النَّتَائِجُ الْيَوْمَ', tr: 'Sonuçlar bugün ilan edildi.', hint: 'ilan edildi', options: ['أُعْلِنَتِ', 'أَعْلَنَتِ', 'يُعْلِنُ'], a: 'أُعْلِنَتِ' },
          { s: '___ إِنَّ الْجَوَّ سَيَتَحَسَّنُ', tr: 'Havanın düzeleceği söyleniyor.', hint: 'söyleniyor', options: ['يُقَالُ', 'يَقُولُ', 'قَالَ'], a: 'يُقَالُ' },
          { s: 'فُتِحَ ___ لِلزُّوَّارِ', tr: 'Müze ziyaretçilere açıldı.', hint: 'müze', options: ['الْمَتْحَفُ', 'الْمَتْحَفَ', 'الْمَتْحَفِ'], a: 'الْمَتْحَفُ' }
        ]
      },
      {
        type: 'test', title: 'Meçhul testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: 'Mazide meçhulde sondan önceki harf hangi harekeyi alır?', options: ['esre', 'üstün', 'ötre', 'sükun'], a: 'esre' },
          { t: 'tf', s: 'يُكْتَبُ "yazılır" demektir.', a: true },
          { t: 'tf', s: 'Meçhul cümlede nesne üstünlü kalır.', a: false, why: 'Naib-i fail olur ve ötre alır.' },
          { t: 'order', w: ['سُرِقَتْ', 'سَيَّارَتِي', 'أَمْسِ'], tr: 'Arabam dün çalındı.' },
          { t: 'order', w: ['يُمْنَعُ', 'التَّدْخِينُ', 'هُنَا'], tr: 'Burada sigara içmek yasaktır.' },
          { q: '{{اِسْتَخْدَمَ}} → mazi meçhul', options: ['اُسْتُخْدِمَ', 'اِسْتُخْدِمَ', 'يُسْتَخْدَمُ', 'اُسْتَخْدَمَ'], a: 'اُسْتُخْدِمَ' },
          { t: 'fill', s: '___ جَدِّي سَنَةَ أَلْفَيْنِ', tr: 'Dedem 2000 yılında vefat etti.', hint: 'vefat etti', options: ['تُوُفِّيَ', 'تَوَفَّى', 'وَفَى'], a: 'تُوُفِّيَ' },
          { q: '"Kapı açıldı." hangisidir?', options: ['فُتِحَ الْبَابُ', 'فَتَحَ الْبَابُ', 'فُتِحَ الْبَابَ', 'يَفْتَحُ الْبَابَ'], a: 'فُتِحَ الْبَابُ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 36. Nasb ve cezm */
  {
    id: 'nasb-cezm', n: 36, level: 'Orta', glyph: 'ن', ar: 'نَصْبُ الْمُضَارِعِ وَجَزْمُهُ', name: 'Muzarinin Sonu: Nasb ve Cezm',
    desc: 'Muzarinin sonunu değiştiren kelimeler: {{أَنْ، لَنْ، كَيْ، لِـ}} (üstün) ve {{لَمْ، لَا، لِـ، إِنْ}} (sakin).',
    long: 'Muzarinin üç hâli (merfu, mansub, meczum); nasb edatları أَنْ، لَنْ، كَيْ، لِـ، حَتَّى; cezm edatları لَمْ، لَا (nehy)، لِـ (emir)، إِنْ; beş fiilde (tef\'alûne vb.) nun\'un düşmesi.',
    tags: 'nasb cezm mansub meczum merfu en len key li hatta lem la nehy lam emr subjunctive jussive',
    readMins: 12,
    intro: 'Muzari fiilin sonu üç türlü olabilir: ötreli {{يَكْتُبُ}}, üstünlü {{يَكْتُبَ}} ve sakin {{يَكْتُبْ}}. Önceki derslerde {{لَنْ}}, {{لَمْ}}, emir ve şartta bu değişimleri tek tek gördün. Bu ders hepsini <b>tek bir tabloda</b> topluyor.',
    lesson: [
      {
        h: 'Üç hâl',
        table: {
          cols: ['Hâl', 'Ne zaman?', 'Tekil', 'Ekli biçim'],
          rows: [
            ['merfu (ötre)', 'önünde edat yoksa', 'يَكْتُبُ', 'يَكْتُبُونَ'],
            ['mansub (üstün)', 'أَنْ، لَنْ، كَيْ، لِـ، حَتَّى\'dan sonra', 'يَكْتُبَ', 'يَكْتُبُوا'],
            ['meczum (sakin)', 'لَمْ، لَا (yasak)، لِـ (emir)، إِنْ\'den sonra', 'يَكْتُبْ', 'يَكْتُبُوا']
          ]
        },
        p2: ['Ekli biçimlerde ({{يَكْتُبُونَ، تَكْتُبِينَ، يَكْتُبَانِ}}) hem nasb hem cezmde sondaki {{ن}} düşer. Kadın çoğul {{يَكْتُبْنَ}} hiç değişmez.']
      },
      {
        h: 'Nasb edatları: "-mek için", "-sın diye"',
        table: {
          cols: ['Edat', 'Anlam', 'Örnek'],
          rows: [
            ['أَنْ', '-mek, -ması', 'أُرِيدُ أَنْ أَنَامَ'],
            ['لَنْ', '-meyecek', 'لَنْ أَنْسَاكَ'],
            ['كَيْ / لِكَيْ', '-mek için', 'أَدْرُسُ لِكَيْ أَنْجَحَ'],
            ['لِـ', '-mek için', 'جِئْتُ لِأَرَاكَ'],
            ['حَتَّى', '-ene kadar, -sin diye', 'اِنْتَظِرْ حَتَّى يَصِلَ أَبُوكَ']
          ]
        },
        ex: [
          { ar: 'يَجِبُ أَنْ تَنَامُوا مُبَكِّرًا', tl: 'yecibu en tenâmû mubekkiren', tr: 'Erken uyumanız gerekir.', en: 'You must sleep early.' },
          { ar: 'ذَهَبْتُ إِلَى السُّوقِ لِأَشْتَرِيَ خُبْزًا', tl: "zehebtu ile's-sûki li-eştera hubzen", tr: 'Ekmek almak için çarşıya gittim.', en: 'I went to the market to buy bread.' }
        ]
      },
      {
        h: 'Cezm edatları',
        table: {
          cols: ['Edat', 'Anlam', 'Örnek'],
          rows: [
            ['لَمْ', 'geçmişte olumsuz', 'لَمْ يَحْضُرُوا'],
            ['لَا (nehy)', 'yasak', 'لَا تَتَكَلَّمِي'],
            ['لِـ (emir)', '-sın', 'لِيَدْخُلْ كُلُّ طَالِبٍ'],
            ['إِنْ', 'eğer', 'إِنْ تَجْتَهِدْ تَنْجَحْ']
          ]
        },
        tips: ['Emir lamı üçüncü şahsa emir verir: {{لِيَكْتُبْ}} "yazsın". Başında {{وَ}} ya da {{فَـ}} olunca sakin okunur: {{فَلْيَكْتُبْ}}.']
      },
      {
        h: 'Aynı fiil, üç hâl',
        ex: [
          { ar: 'هُمْ يَلْعَبُونَ فِي الْحَدِيقَةِ', tl: "hum yel‘abûne fi'l-hadîka", tr: 'Bahçede oynuyorlar.', en: 'They are playing in the garden.' },
          { ar: 'يُرِيدُونَ أَنْ يَلْعَبُوا', tl: "yurîdûne en yel‘abû", tr: 'Oynamak istiyorlar.', en: 'They want to play.' },
          { ar: 'لَمْ يَلْعَبُوا أَمْسِ', tl: "lem yel‘abû ems", tr: 'Dün oynamadılar.', en: "They didn't play yesterday." },
          { ar: 'تُحِبِّينَ الْقِرَاءَةَ / لَنْ تُحِبِّي هٰذَا', tl: "tuhibbîne'l-kirâe / len tuhibbî hâzâ", tr: 'Okumayı seviyorsun / Bunu sevmeyeceksin.', en: "You love reading / You won't like this." }
        ]
      }
    ],
    keys: [
      'Muzari üç hâlde: merfu {{يَكْتُبُ}}, mansub {{يَكْتُبَ}}, meczum {{يَكْتُبْ}}.',
      'Nasb: {{أَنْ، لَنْ، كَيْ، لِـ، حَتَّى}}. Cezm: {{لَمْ، لَا (yasak)، لِـ (emir)، إِنْ}}.',
      'Ekli biçimlerde nasb ve cezmde {{ن}} düşer: {{أَنْ يَلْعَبُوا}}, {{لَمْ يَلْعَبُوا}}.',
      'Kadın çoğul {{يَكْتُبْنَ}} hiç değişmez.'
    ],
    mistakes: [
      { bad: 'أُرِيدُ أَنْ أَنَامُ', good: 'أُرِيدُ أَنْ أَنَامَ', why: '{{أَنْ}}\'den sonra muzari üstünlüdür.' },
      { bad: 'أَدْرُسُ لِكَيْ أَنْجَحُ', good: 'أَدْرُسُ لِكَيْ أَنْجَحَ', why: '{{كَيْ}}\'den sonra muzari üstünlüdür.' },
      { bad: 'لَمْ يَحْضُرُونَ', good: 'لَمْ يَحْضُرُوا', why: 'Cezmde {{ن}} düşer.' }
    ],
    words: [
      { ar: 'أَنْ', tl: 'en', tr: '-mek, -ması', en: 'to, that' },
      { ar: 'كَيْ', tl: 'key', tr: '-mek için', en: 'in order to' },
      { ar: 'حَتَّى', tl: 'hattâ', tr: '-ene kadar, -sin diye', en: 'until, so that' },
      { ar: 'نَامَ', tl: 'nâme', tr: 'uyudu', en: 'slept' },
      { ar: 'مُبَكِّرًا', tl: 'mubekkiren', tr: 'erken', en: 'early' },
      { ar: 'خُبْز', tl: 'hubz', tr: 'ekmek', en: 'bread' },
      { ar: 'اِجْتَهَدَ', tl: 'ictehede', tr: 'çabaladı', en: 'strove' },
      { ar: 'أَرَادَ', tl: 'erâde', tr: 'istedi', en: 'wanted' },
      { ar: 'جَاءَ', tl: 'câe', tr: 'geldi', en: 'came' },
      { ar: 'رَأَى', tl: 'raâ', tr: 'gördü', en: 'saw' }
    ],
    acts: [
      { type: 'flash', title: 'Edat kartları', desc: 'Nasb ve cezm edatlarını kartlarla tekrar et.', glyph: 'أَنْ', items: null },
      {
        type: 'match', title: 'Edat ve hâl', desc: 'Edatı, fiile yaptığı etkiyle eşleştir.', glyph: 'لَمْ',
        items: [['أَنْ', 'üstün (nasb)'], ['لَنْ', 'üstün (nasb)'], ['لِكَيْ', 'üstün (nasb)'], ['لَمْ', 'sükun (cezm)'], ['لَا تَفْعَلْ', 'sükun (cezm)'], ['إِنْ', 'sükun (cezm)']]
      },
      {
        type: 'mc', title: 'Doğru son', desc: 'Fiilin doğru hâlini seç.', glyph: 'كَيْ',
        items: [
          { q: '{{أُرِيدُ أَنْ ___}} (uyumak)', options: ['أَنَامَ', 'أَنَامُ', 'أَنَمْ', 'نِمْتُ'], a: 'أَنَامَ' },
          { q: '{{يُرِيدُونَ أَنْ ___}} (oynamak)', options: ['يَلْعَبُوا', 'يَلْعَبُونَ', 'يَلْعَبَ', 'لَعِبُوا'], a: 'يَلْعَبُوا' },
          { q: '{{لَمْ ___ أَمْسِ}} (onlar gelmek)', options: ['يَحْضُرُوا', 'يَحْضُرُونَ', 'يَحْضُرَ', 'حَضَرُوا'], a: 'يَحْضُرُوا' },
          { q: '{{أَدْرُسُ لِكَيْ ___}} (başarmak)', options: ['أَنْجَحَ', 'أَنْجَحُ', 'أَنْجَحْ', 'نَجَحْتُ'], a: 'أَنْجَحَ' },
          { q: 'Bir kadına "konuşma"', options: ['لَا تَتَكَلَّمِي', 'لَا تَتَكَلَّمِينَ', 'لَنْ تَتَكَلَّمِي', 'لَمْ تَتَكَلَّمِي'], a: 'لَا تَتَكَلَّمِي' },
          { q: '"Her öğrenci girsin." hangisidir?', options: ['لِيَدْخُلْ كُلُّ طَالِبٍ', 'لِيَدْخُلُ كُلُّ طَالِبٍ', 'لَنْ يَدْخُلَ كُلُّ طَالِبٍ', 'يَدْخُلُ كُلُّ طَالِبٍ'], a: 'لِيَدْخُلْ كُلُّ طَالِبٍ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Edata uyan biçimi seç.', glyph: '___',
        items: [
          { s: 'يَجِبُ أَنْ ___ مُبَكِّرًا', tr: 'Erken uyumanız gerekir.', hint: 'siz', options: ['تَنَامُوا', 'تَنَامُونَ', 'نِمْتُمْ'], a: 'تَنَامُوا' },
          { s: 'اِنْتَظِرْ حَتَّى ___ أَبُوكَ', tr: 'Baban gelene kadar bekle.', hint: 'gelene kadar', options: ['يَصِلَ', 'يَصِلُ', 'وَصَلَ'], a: 'يَصِلَ' },
          { s: 'إِنْ ___ تَنْجَحْ', tr: 'Çabalarsan başarırsın.', hint: 'çabalarsan', options: ['تَجْتَهِدْ', 'تَجْتَهِدُ', 'اِجْتَهَدْ'], a: 'تَجْتَهِدْ' },
          { s: 'لَنْ ___ هٰذَا الْيَوْمَ', tr: 'Bu günü unutmayacağız.', hint: 'biz', options: ['نَنْسَى', 'نَنْسَ', 'نَسِينَا'], a: 'نَنْسَى', why: 'Elifle biten fiilde üstün görünmez: {{نَنْسَى}}.' },
          { s: 'الطَّالِبَاتُ لَمْ ___ الْوَاجِبَ', tr: 'Kız öğrenciler ödevi yazmadı.', hint: 'kadın çoğul', options: ['يَكْتُبْنَ', 'يَكْتُبْ', 'يَكْتُبُوا'], a: 'يَكْتُبْنَ', why: 'Kadın çoğul biçimi değişmez.' }
        ]
      },
      {
        type: 'test', title: 'Nasb ve cezm testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: 'Hangisi cezm edatıdır?', options: ['لَمْ', 'لَنْ', 'أَنْ', 'كَيْ'], a: 'لَمْ' },
          { t: 'tf', s: 'أَنْ ve لَنْ fiili mansub yapar.', a: true },
          { t: 'tf', s: 'Kadın çoğul (يَكْتُبْنَ) cezmde ن\'sini kaybeder.', a: false, why: 'Kadın çoğulun {{ن}}\'si hiç düşmez.' },
          { t: 'order', w: ['ذَهَبْتُ', 'إِلَى', 'السُّوقِ', 'لِأَشْتَرِيَ', 'خُبْزًا'], tr: 'Ekmek almak için çarşıya gittim.' },
          { t: 'order', w: ['لَمْ', 'يَلْعَبُوا', 'أَمْسِ'], tr: 'Dün oynamadılar.' },
          { q: '{{تُحِبِّينَ}} → {{لَنْ}} ile', options: ['لَنْ تُحِبِّي', 'لَنْ تُحِبِّينَ', 'لَنْ تُحِبَّ', 'لَنْ تُحِبْ'], a: 'لَنْ تُحِبِّي' },
          { t: 'fill', s: 'جِئْتُ ___ أَرَاكَ', tr: 'Seni görmek için geldim.', hint: 'için', options: ['لِكَيْ', 'لَمْ', 'إِنْ'], a: 'لِكَيْ' },
          { q: 'Önünde edat olmayan muzari hangi hâldedir?', options: ['merfu', 'mansub', 'meczum', 'mebni'], a: 'merfu' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 37. Hal ve temyiz */
  {
    id: 'hal-temyiz', n: 37, level: 'Orta', glyph: 'ح', ar: 'الْحَالُ وَالتَّمْيِيزُ', name: 'Hal ve Temyiz',
    desc: '"Koşarak geldi": {{جَاءَ رَاكِضًا}}; "yirmi öğrenci": {{عِشْرُونَ طَالِبًا}}; "daha bilgili": {{أَكْثَرُ عِلْمًا}}.',
    long: 'Hal: eylem sırasında özne ya da nesnenin durumunu bildiren üstünlü belirsiz isim; و ile hal cümlesi. Temyiz: sayı, ölçü ve karşılaştırmadan sonra neyin kastedildiğini açıklayan üstünlü isim.',
    tags: 'hal temyiz durum zarf rakidan aşren talib ekseru ilmen circumstantial accusative specification',
    readMins: 11,
    intro: 'İki küçük ama çok kullanılan yapı: <b>hal</b>, eylem olurken birinin nasıl olduğunu anlatır ({{جَاءَ الطِّفْلُ رَاكِضًا}} "Çocuk koşarak geldi."). <b>Temyiz</b> ise "neyden" sorusunu cevaplar ({{عِشْرُونَ طَالِبًا}} "yirmi öğrenci"). İkisi de <b>üstünlü ve belirsiz</b>dir.',
    lesson: [
      {
        h: 'Hal: "nasıl?"',
        p: [
          'Hal, {{كَيْفَ}} "nasıl" sorusunun cevabıdır. Belirsiz ve üstünlü bir isimdir; anlattığı kişiye cinsiyet ve sayıca uyar.',
          '{{جَاءَ الطِّفْلُ رَاكِضًا}} "Çocuk koşarak geldi.", {{رَجَعَتِ الْبِنْتُ سَعِيدَةً}} "Kız mutlu döndü."'
        ],
        ex: [
          { ar: 'دَخَلَ الطُّلَّابُ مُبْتَسِمِينَ', tl: "dehale't-tullâbu mubtesimîn", tr: 'Öğrenciler gülümseyerek girdi.', en: 'The students came in smiling.' },
          { ar: 'شَرِبْتُ الشَّايَ سَاخِنًا', tl: "şeribtu'ş-şâye sâhinen", tr: 'Çayı sıcak içtim.', en: 'I drank the tea hot.' },
          { ar: 'سَافَرَ وَحِيدًا', tl: 'sâfera vahîden', tr: 'Yalnız yolculuk etti.', en: 'He travelled alone.' }
        ],
        cmp: { tr: 'Türkçede "-arak, -ken" ekleriyle söylenir: koşarak, gülümseyerek.', en: 'İngilizcede çoğunlukla "-ing" ile: came in smiling.' }
      },
      {
        h: 'Hal cümlesi: وَ + cümle',
        p: ['Hal bir cümle de olabilir; başına çoğunlukla {{وَ}} gelir ve "-ken" anlamı verir: {{خَرَجْتُ وَالْمَطَرُ يَنْزِلُ}} "Yağmur yağarken çıktım.", {{دَخَلَ وَهُوَ يَضْحَكُ}} "Gülerek (gülerken) girdi."'],
        ex: [
          { ar: 'نِمْتُ وَالتِّلْفَازُ مَفْتُوحٌ', tl: "nimtu ve't-tilfâzu meftûh", tr: 'Televizyon açıkken uyudum.', en: 'I slept with the TV on.' }
        ]
      },
      {
        h: 'Temyiz: "neyden?"',
        p: [
          'Sayıdan, ölçüden ya da karşılaştırmadan sonra neyin kastedildiği belirsiz kalır; bunu açıklayan üstünlü belirsiz isme temyiz denir.',
          '11-99 arası sayılardan sonra sayılan tekil ve üstünlüdür: {{عِشْرُونَ طَالِبًا}}, {{خَمْسَةَ عَشَرَ كِتَابًا}}. {{كَمْ}}\'den sonra da öyle: {{كَمْ سَنَةً؟}}'
        ],
        ex: [
          { ar: 'فِي الْفَصْلِ ثَلَاثُونَ طَالِبًا', tl: "fi'l-fasli selâsûne tâliben", tr: 'Sınıfta otuz öğrenci var.', en: 'There are thirty students in the class.' },
          { ar: 'اِشْتَرَيْتُ لِتْرًا حَلِيبًا', tl: 'iştereytu litren halîben', tr: 'Bir litre süt aldım.', en: 'I bought a litre of milk.' },
          { ar: 'اِمْتَلَأَ الْكُوبُ مَاءً', tl: "imtele'e'l-kûbu mâen", tr: 'Bardak suyla doldu.', en: 'The cup filled with water.' }
        ]
      },
      {
        h: 'Karşılaştırmada temyiz',
        p: ['Tafdil kalıbında ({{أَفْعَلُ}}) "hangi bakımdan" sorusunu temyiz cevaplar: {{هُوَ أَكْثَرُ مِنِّي عِلْمًا}} "O benden daha bilgili (bilgice daha çok)." Renk ve uzun kelimelerde bu yol zorunludur: {{أَشَدُّ بَيَاضًا}} "daha beyaz".'],
        ex: [
          { ar: 'أُخْتِي أَحْسَنُ مِنِّي خَطًّا', tl: 'uhtî ahsenu minnî hatten', tr: 'Kız kardeşimin yazısı benimkinden güzel.', en: 'My sister has nicer handwriting than me.' },
          { ar: 'هٰذِهِ الْمَدِينَةُ أَكْثَرُ سُكَّانًا', tl: "hâzihi'l-medînetu ekseru sukkânen", tr: 'Bu şehrin nüfusu daha fazla.', en: 'This city is more populous.' }
        ]
      }
    ],
    keys: [
      'Hal "nasıl?" sorusunu cevaplar; üstünlü, belirsiz ve uyumludur: {{جَاءَ رَاكِضًا}}.',
      'Hal cümlesi {{وَ}} ile gelir: {{خَرَجْتُ وَالْمَطَرُ يَنْزِلُ}}.',
      'Temyiz "neyden?" sorusunu cevaplar: {{عِشْرُونَ طَالِبًا}}, {{لِتْرًا حَلِيبًا}}.',
      'Karşılaştırmada temyiz: {{أَكْثَرُ عِلْمًا}}, {{أَشَدُّ بَيَاضًا}}.'
    ],
    mistakes: [
      { bad: 'جَاءَ الطِّفْلُ الرَّاكِضُ (koşarak anlamında)', good: 'جَاءَ الطِّفْلُ رَاكِضًا', why: 'Hal belirsiz ve üstünlüdür; {{الرَّاكِضُ}} sıfattır: "koşan çocuk".' },
      { bad: 'عِشْرُونَ طُلَّابٌ', good: 'عِشْرُونَ طَالِبًا', why: '11-99 arası sayılardan sonra tekil ve üstünlü.' },
      { bad: 'رَجَعَتِ الْبِنْتُ سَعِيدًا', good: 'رَجَعَتِ الْبِنْتُ سَعِيدَةً', why: 'Hal anlattığı kişiye cinsiyetçe uyar.' }
    ],
    words: [
      { ar: 'رَاكِض', tl: 'râkid', tr: 'koşan', en: 'running' },
      { ar: 'مُبْتَسِم', tl: 'mubtesim', tr: 'gülümseyen', en: 'smiling' },
      { ar: 'سَاخِن', tl: 'sâhin', tr: 'sıcak', en: 'hot' },
      { ar: 'وَحِيد', tl: 'vahîd', tr: 'yalnız', en: 'alone' },
      { ar: 'ضَحِكَ', tl: 'dahike', tr: 'güldü', en: 'laughed' },
      { ar: 'نَزَلَ', tl: 'nezele', tr: 'indi; (yağmur) yağdı', en: 'came down' },
      { ar: 'حَلِيب', tl: 'halîb', tr: 'süt', en: 'milk' },
      { ar: 'اِمْتَلَأَ', tl: "imtele'e", tr: 'doldu', en: 'filled up' },
      { ar: 'خَطّ', tl: 'hatt', tr: 'yazı, el yazısı', en: 'handwriting' },
      { ar: 'سُكَّان', tl: 'sukkân', tr: 'nüfus, sakinler', en: 'population' }
    ],
    acts: [
      { type: 'flash', title: 'Kelime kartları', desc: 'Hal ve temyizde geçen kelimeleri kartlarla öğren.', glyph: 'رَاكِضًا', items: null },
      {
        type: 'match', title: 'Yapı ve anlam', desc: 'Arapça yapıyı Türkçesiyle eşleştir.', glyph: 'حَال',
        items: [['جَاءَ رَاكِضًا', 'koşarak geldi'], ['سَافَرَ وَحِيدًا', 'yalnız yolculuk etti'], ['عِشْرُونَ طَالِبًا', 'yirmi öğrenci'], ['لِتْرًا حَلِيبًا', 'bir litre süt'], ['أَكْثَرُ عِلْمًا', 'daha bilgili'], ['دَخَلَ وَهُوَ يَضْحَكُ', 'gülerek girdi']]
      },
      {
        type: 'mc', title: 'Hal mi, temyiz mi?', desc: 'Doğru biçimi seç.', glyph: 'تَمْيِيز',
        items: [
          { q: '"Çocuk koşarak geldi." hangisidir?', options: ['جَاءَ الطِّفْلُ رَاكِضًا', 'جَاءَ الطِّفْلُ الرَّاكِضُ', 'جَاءَ الطِّفْلُ رَاكِضٌ', 'جَاءَ رَاكِضُ الطِّفْلِ'], a: 'جَاءَ الطِّفْلُ رَاكِضًا' },
          { q: '{{فِي الْمَكْتَبَةِ خَمْسُونَ ___}}', options: ['كِتَابًا', 'كُتُبٍ', 'كِتَابٌ', 'الْكُتُبُ'], a: 'كِتَابًا' },
          { q: '{{رَجَعَتِ الْأُمُّ ___}} (yorgun)', options: ['مُتْعَبَةً', 'مُتْعَبًا', 'مُتْعَبَةٌ', 'الْمُتْعَبَةُ'], a: 'مُتْعَبَةً' },
          { q: '{{هُوَ أَكْثَرُ مِنِّي ___}} (bilgi)', options: ['عِلْمًا', 'عِلْمٌ', 'الْعِلْمُ', 'عِلْمٍ'], a: 'عِلْمًا' },
          { q: '{{خَرَجْتُ وَالْمَطَرُ يَنْزِلُ}} ne demektir?', options: ['Yağmur yağarken çıktım.', 'Yağmur yağınca çıkmadım.', 'Çıktım ve yağmur dindi.', 'Yağmurda çıkacağım.'], a: 'Yağmur yağarken çıktım.' },
          { q: 'Hal hangi soruya cevap verir?', options: ['كَيْفَ', 'كَمْ', 'أَيْنَ', 'مَتَى'], a: 'كَيْفَ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Hal ya da temyizi seç.', glyph: '___',
        items: [
          { s: 'دَخَلَ الطُّلَّابُ ___', tr: 'Öğrenciler gülümseyerek girdi.', hint: 'gülümseyerek', options: ['مُبْتَسِمِينَ', 'مُبْتَسِمُونَ', 'مُبْتَسِمًا'], a: 'مُبْتَسِمِينَ' },
          { s: 'شَرِبْتُ الْقَهْوَةَ ___', tr: 'Kahveyi sıcak içtim.', hint: 'sıcak', options: ['سَاخِنَةً', 'سَاخِنًا', 'السَّاخِنَةُ'], a: 'سَاخِنَةً', why: 'Hal, anlattığı {{الْقَهْوَة}} (dişil) kelimesine uyar.' },
          { s: 'عُمْرِي خَمْسٌ وَعِشْرُونَ ___', tr: '25 yaşındayım.', hint: 'yıl', options: ['سَنَةً', 'سَنَوَاتٍ', 'سَنَةٌ'], a: 'سَنَةً' },
          { s: 'اِمْتَلَأَ الْكُوبُ ___', tr: 'Bardak suyla doldu.', hint: 'su', options: ['مَاءً', 'الْمَاءُ', 'مَاءٌ'], a: 'مَاءً' },
          { s: 'أُخْتِي أَحْسَنُ مِنِّي ___', tr: 'Kız kardeşimin yazısı benimkinden güzel.', hint: 'yazı', options: ['خَطًّا', 'خَطٌّ', 'الْخَطُّ'], a: 'خَطًّا' }
        ]
      },
      {
        type: 'test', title: 'Hal ve temyiz testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: 'Hal ve temyiz hangi harekeyi alır?', options: ['üstün', 'ötre', 'esre', 'sükun'], a: 'üstün' },
          { t: 'tf', s: 'Hal genellikle belirsizdir.', a: true },
          { t: 'tf', s: 'عِشْرُونَ طُلَّابٌ doğrudur.', a: false, why: '{{عِشْرُونَ طَالِبًا}}: tekil ve üstünlü.' },
          { t: 'order', w: ['سَافَرَ', 'أَخِي', 'وَحِيدًا'], tr: 'Kardeşim yalnız yolculuk etti.' },
          { t: 'order', w: ['فِي', 'الْفَصْلِ', 'ثَلَاثُونَ', 'طَالِبًا'], tr: 'Sınıfta otuz öğrenci var.' },
          { q: '{{أَكْثَرُ سُكَّانًا}} ne demektir?', options: ['nüfusu daha fazla', 'daha çok sakin', 'en kalabalık sokak', 'daha az nüfus'], a: 'nüfusu daha fazla' },
          { t: 'fill', s: 'رَجَعَ الْجُنُودُ ___', tr: 'Askerler galip döndü.', hint: 'galip (مُنْتَصِر)', options: ['مُنْتَصِرِينَ', 'مُنْتَصِرُونَ', 'مُنْتَصِرًا'], a: 'مُنْتَصِرِينَ' },
          { q: '{{كَمْ ___ فِي الْأُسْبُوعِ؟}}', options: ['يَوْمًا', 'يَوْمٌ', 'أَيَّامٍ', 'الْأَيَّامُ'], a: 'يَوْمًا' }
        ]
      }
    ]
  }
];
