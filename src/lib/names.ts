import { wordSlug } from './slug';

/* İsimlerin Arapça yazılışı (/arapca-yazilisi/isimler ve /arapca-yazilisi/<isim>).
   Yalnızca Arapça kökenli ya da Arapçada yerleşik yazımı olan isimler var: Deniz, Yağmur gibi Türkçe isimlerin tek doğru
   yazımı olmadığı için sayfaları yok, isimler sayfasında sese göre nasıl yazıldıkları anlatılır.
   Satır: Türkçe isim | Arapça (harekeli) | Arapça okunuş | e/k/u (erkek, kadın, ikisi de) | kök (bilinmiyorsa boş) | anlam | not (isteğe bağlı) */

export type NameEntry = { slug: string; name: string; ar: string; tl: string; g: 'e' | 'k' | 'u'; root: string; meaning: string; note?: string };

const OPEN_T = 'Osmanlı Türkçesinden gelen bu isimde sondaki t açık te (ت) ile yazılır; Arapçadaki aynı kelime yuvarlak te (ة) ile biter.';
const DIN = 'İki kelimeden oluşur; ikinci kelime {{الدِّين}} “din” demektir. Türkçedeki -ettin, -attin eki buradan gelir.';
const KUL = 'İki kelimeden oluşur: {{عَبْد}} “kul” ve Allah’ın isimlerinden biri. Arapçada iki kelime ayrı yazılır.';

const DATA = `
Abdullah|عَبْدُ اللّٰه|‘Abdullâh|e|عبد|Allah’ın kulu|KUL
Abdulkadir|عَبْدُ الْقَادِر|‘Abdulkâdir|e|عبد|her şeye gücü yeten Allah’ın kulu|KUL
Abdulkerim|عَبْدُ الْكَرِيم|‘Abdulkerîm|e|عبد|çok cömert olan Allah’ın kulu|KUL
Abdurrahim|عَبْدُ الرَّحِيم|‘Abdurrahîm|e|عبد|çok merhametli olan Allah’ın kulu|KUL
Abdurrahman|عَبْدُ الرَّحْمٰن|‘Abdurrahmân|e|عبد|Rahman olan Allah’ın kulu|KUL
Abdülaziz|عَبْدُ الْعَزِيز|‘Abdul‘azîz|e|عبد|güçlü ve üstün olan Allah’ın kulu|KUL
Abdülhamit|عَبْدُ الْحَمِيد|‘Abdulhamîd|e|عبد|övülmeye layık olan Allah’ın kulu|KUL
Abdüssamet|عَبْدُ الصَّمَد|‘Abdussamed|e|عبد|hiçbir şeye muhtaç olmayan Allah’ın kulu|KUL
Adem|آدَم|Âdem|e||ilk insan ve ilk peygamberin adı|Baştaki uzun â medli elif (آ) ile yazılır.
Adil|عَادِل|‘Âdil|e|عدل|adaletli
Adnan|عَدْنَان|‘Adnân|e||Hz. Muhammed’in atalarından birinin adı
Ahmet|أَحْمَد|Ahmed|e|حمد|en çok övülen, övgüye en layık olan
Akif|عَاكِف|‘Âkif|e|عكف|bir işe ya da ibadete kendini veren
Alaattin|عَلَاءُ الدِّين|‘Alâuddîn|e|علو|dinin yüceliği|DIN
Ali|عَلِيّ|‘Alî|e|علو|yüce, yüksek|İlk harf elif değil ayndır (ع). Ayn yerine elif yazmak en sık yapılan hatadır.
Aliye|عَالِيَة|‘Âliye|k|علو|yüce, yüksek|Uzatmasız ve şeddeli {{عَلِيَّة}} de aynı kökten bir kadın adıdır.
Arif|عَارِف|‘Ârif|e|عرف|bilen, sezgisi güçlü
Asım|عَاصِم|‘Âsım|e|عصم|koruyan
Asiye|آسِيَة|Âsiye|k||Firavun’un, Hz. Musa’yı büyüten eşinin adı
Asel|عَسَل|‘Asel|k|عسل|bal
Ata|عَطَاء|‘Atâ'|e|عطو|bağış, armağan|Türkçe “ata” (cet) ile aynı yazılır ama Arapça isim olan Atâ “bağış” demektir.
Atıf|عَاطِف|‘Âtıf|e|عطف|şefkatli, sevecen
Ayşe|عَائِشَة|‘Âişe|k|عيش|yaşayan, hayat dolu|Arapçada üç hecelidir: ‘Â-i-şe. Ortadaki i, ye üstünde hemze (ئ) ile yazılır.
Aziz|عَزِيز|‘Azîz|e|عزز|değerli, güçlü
Azize|عَزِيزَة|‘Azîze|k|عزز|değerli, güçlü (kadın)
Azra|عَذْرَاء|‘Azrâ'|k|عذر|el değmemiş; Hz. Meryem’in sıfatı
Bahattin|بَهَاءُ الدِّين|Behâuddîn|e|بهو|dinin güzelliği, parlaklığı|DIN
Bedir|بَدْر|Bedr|e|بدر|dolunay
Behçet|بَهْجَت|Behcet|e|بهج|sevinç, güler yüzlülük|OPEN_T
Behice|بَهِيجَة|Behîce|k|بهج|sevinçli, güler yüzlü
Bekir|بَكْر|Bekr|e|بكر|genç deve; Hz. Ebubekir’in künyesinde geçer
Beşir|بَشِير|Beşîr|e|بشر|müjdeci
Betül|بَتُول|Betûl|k|بتل|kendini Allah’a adamış; Hz. Meryem ve Hz. Fatma’nın sıfatı
Beyza|بَيْضَاء|Beydâ'|k|بيض|beyaz, çok parlak|Arapçada “beyaz” sıfatının dişil biçimidir. Türkçedeki z sesi dad (ض) harfidir.
Bilal|بِلَال|Bilâl|e|بلل|ıslaklık, susuzluğu gideren su; ilk müezzinin adı
Burak|بُرَاق|Burâk|e|برق|Miraç gecesindeki binek; berk (şimşek) kelimesiyle aynı kökten
Burhan|بُرْهَان|Burhân|e||kesin kanıt
Büşra|بُشْرَى|Buşrâ|k|بشر|müjde, iyi haber|Sondaki uzun a, noktasız ye gibi görünen elif maksure (ى) ile yazılır.
Cabir|جَابِر|Câbir|e|جبر|onaran, düzelten
Cafer|جَعْفَر|Ca‘fer|e||küçük akarsu
Celal|جَلَال|Celâl|e|جلل|ululuk, büyüklük
Celalettin|جَلَالُ الدِّين|Celâluddîn|e|جلل|dinin ululuğu|DIN
Cemal|جَمَال|Cemâl|e|جمل|güzellik
Cemile|جَمِيلَة|Cemîle|k|جمل|güzel
Cennet|جَنَّة|Cenne|k|جنن|cennet; bahçe
Cevat|جَوَاد|Cevâd|e|جود|cömert
Cevdet|جَوْدَت|Cevdet|e|جود|iyilik, kusursuzluk|OPEN_T
Cihat|جِهَاد|Cihâd|e|جهد|çaba, uğraş
Cuma|جُمُعَة|Cumu‘a|e|جمع|cuma günü
Cüneyt|جُنَيْد|Cuneyd|e|جند|küçük asker, küçük ordu
Davut|دَاوُد|Dâvûd|e||Hz. Davud’un adı
Ebubekir|أَبُو بَكْر|Ebû Bekr|e|بكر|Bekr’in babası; ilk halifenin künyesi|Arapçada iki ayrı kelimedir: {{أَبُو}} “babası” ve {{بَكْر}} Bekr.
Ekrem|أَكْرَم|Ekrem|e|كرم|en cömert
Elif|أَلِف|Elif|k|ألف|Arap alfabesinin ilk harfi|Harfin adı {{أَلِف}} diye yazılır. Haberlerde Türk isimleri sese göre yazıldığından {{إِلِيف}} biçimi de görülür.
Emel|أَمَل|Emel|k|أمل|umut, dilek
Emin|أَمِين|Emîn|e|أمن|güvenilir
Emine|أَمِينَة|Emîne|k|أمن|güvenilir|Hz. Muhammed’in annesinin adı farklıdır: {{آمِنَة}} Âmine.
Emir|أَمِير|Emîr|e|أمر|bey, komutan, prens
Enes|أَنَس|Enes|e|أنس|yakınlık, dostluk
Ensar|أَنْصَار|Ensâr|e|نصر|yardım edenler; hicrette Mekkelileri karşılayan Medineliler
Enver|أَنْوَر|Enver|e|نور|en parlak, çok ışıklı
Esat|أَسْعَد|Es‘ad|e|سعد|en mutlu|“Aslan” anlamındaki Esed ise {{أَسَد}} diye yazılır.
Esma|أَسْمَاء|Esmâ'|k||isimler; Hz. Ebubekir’in kızının adı
Esra|إِسْرَاء|İsrâ'|k|سري|gece yolculuğu; Miraç gecesindeki yolculuğun adı|Arapçada hemze elifin altındadır (إ) ve isim İsrâ diye okunur.
Eşref|أَشْرَف|Eşref|e|شرف|en şerefli
Ethem|أَدْهَم|Edhem|e|دهم|koyu renkli, yağız (at)
Eymen|أَيْمَن|Eymen|e|يمن|sağ taraf; uğurlu
Eyüp|أَيُّوب|Eyyûb|e||sabrıyla bilinen Hz. Eyüp’ün adı
Fahrettin|فَخْرُ الدِّين|Fahruddîn|e|فخر|dinin övüncü|DIN
Faik|فَائِق|Fâik|e|فوق|üstün
Faruk|فَارُوق|Fârûk|e|فرق|doğruyu yanlıştan ayıran; Hz. Ömer’in lakabı
Fatih|فَاتِح|Fâtih|e|فتح|fetheden, açan
Fatma|فَاطِمَة|Fâtıma|k|فطم|çocuğunu sütten kesen|Arapçada üç hecelidir: Fâ-tı-ma. T sesi kalın tı (ط) harfidir. Fadime ve Fatoş da bu isimden gelir.
Faysal|فَيْصَل|Faysal|e|فصل|kesin hüküm veren, keskin kılıç
Ferit|فَرِيد|Ferîd|e|فرد|eşsiz, tek
Feride|فَرِيدَة|Ferîde|k|فرد|eşsiz, tek
Fethiye|فَتْحِيَّة|Fethiyye|k|فتح|fetihle ilgili
Fikret|فِكْرَت|Fikret|u|فكر|düşünce|OPEN_T
Firdevs|فِرْدَوْس|Firdevs|k||cennet, cennetin en yüksek katı
Fuat|فُؤَاد|Fuâd|e|فأد|gönül, kalp|Ortadaki hemze vav üstüne yazılır (ؤ).
Furkan|فُرْقَان|Furkân|e|فرق|doğruyla yanlışı ayıran; Kur’an’ın adlarından biri
Galip|غَالِب|Ğâlib|e|غلب|galip gelen, kazanan
Gani|غَنِيّ|Ğanî|e|غني|zengin
Habibe|حَبِيبَة|Habîbe|k|حبب|sevgili, sevilen
Habip|حَبِيب|Habîb|e|حبب|sevgili, sevilen
Hacer|هَاجَر|Hâcer|k||Hz. İsmail’in annesinin adı
Hafsa|حَفْصَة|Hafsa|k||Hz. Ömer’in kızının adı
Hakkı|حَقِّي|Hakkî|e|حقق|hakla, doğrulukla ilgili
Hale|هَالَة|Hâle|k||ayın çevresindeki ışık halkası
Halide|خَالِدَة|Hâlide|k|خلد|kalıcı, sonsuz
Halil|خَلِيل|Halîl|e|خلل|yakın dost; Hz. İbrahim’in lakabı
Halime|حَلِيمَة|Halîme|k|حلم|yumuşak huylu; Hz. Muhammed’in sütannesinin adı
Halit|خَالِد|Hâlid|e|خلد|kalıcı, sonsuz|Baştaki harf hı (خ), noktasız ha (ح) değildir.
Haluk|خَلُوق|Halûk|e|خلق|güzel ahlaklı
Hamdi|حَمْدِي|Hamdî|e|حمد|övgüyle, şükürle ilgili
Hamide|حَمِيدَة|Hamîde|k|حمد|övülmeye layık
Hamit|حَمِيد|Hamîd|e|حمد|övülmeye layık
Hamza|حَمْزَة|Hamza|e||geleneksel açıklamaya göre aslan; Hz. Muhammed’in amcasının adı
Hanife|حَنِيفَة|Hanîfe|k|حنف|tek Allah’a inanan, doğruya yönelen
Harun|هَارُون|Hârûn|e||Hz. Musa’nın kardeşinin adı
Hasan|حَسَن|Hasen|e|حسن|güzel, iyi
Haşim|هَاشِم|Hâşim|e|هشم|ufalayan, bölen; Hz. Muhammed’in büyük dedesinin lakabı
Hatice|خَدِيجَة|Hadîce|k|خدج|erken doğan kız çocuğu|Arapçada t değil d ile yazılır: Hadîce. Baştaki harf hı (خ).
Havva|حَوَّاء|Havvâ'|k||ilk kadının adı; “hayat” kelimesiyle ilişkilendirilir
Hayat|حَيَاة|Hayât|k|حيي|yaşam
Haydar|حَيْدَر|Haydar|e||aslan; Hz. Ali’nin lakabı
Hayrettin|خَيْرُ الدِّين|Hayruddîn|e|خير|dinin hayrı|DIN
Hayri|خَيْرِي|Hayrî|e|خير|hayırla, iyilikle ilgili
Hayriye|خَيْرِيَّة|Hayriyye|k|خير|hayırla, iyilikle ilgili
Hikmet|حِكْمَت|Hikmet|u|حكم|bilgelik|OPEN_T
Hilal|هِلَال|Hilâl|k|هلل|yeni ay, ayça
Hilmi|حِلْمِي|Hilmî|e|حلم|yumuşak huylu
Hira|حِرَاء|Hirâ'|k||Mekke’de ilk vahyin geldiği mağaranın bulunduğu dağ
Hulusi|خُلُوصِي|Hulûsî|e|خلص|içten, samimi
Huriye|حُورِيَّة|Hûriyye|k|حور|huri
Hüseyin|حُسَيْن|Huseyn|e|حسن|küçük güzel; Hasan isminin küçültme biçimi
Hüsniye|حُسْنِيَّة|Husniyye|k|حسن|güzellikle ilgili
İbrahim|إِبْرَاهِيم|İbrâhîm|e||Hz. İbrahim’in adı|İ sesiyle başladığı için hemze elifin altına yazılır (إ).
İclal|إِجْلَال|İclâl|k|جلل|saygı gösterme, yüceltme
İdris|إِدْرِيس|İdrîs|e||Hz. İdris’in adı
İhsan|إِحْسَان|İhsân|u|حسن|iyilik etme, bağış
İkbal|إِقْبَال|İkbâl|k|قبل|talih, baht açıklığı; yönelme
İlyas|إِلْيَاس|İlyâs|e||Hz. İlyas’ın adı
İmran|عِمْرَان|‘İmrân|e||Hz. Meryem’in babasının adı|Türkçede i ile başlasa da Arapçada ilk harf ayndır (ع).
İrem|إِرَم|İrem|k||Kur’an’da adı geçen sütunlu şehir; efsanevi İrem bağı
İrfan|عِرْفَان|‘İrfân|e|عرف|bilme, sezgiyle kavrama|Türkçede i ile başlasa da Arapçada ilk harf ayndır (ع).
İsa|عِيسَى|‘Îsâ|e||Hz. İsa’nın adı|İlk harf ayn (ع), sondaki uzun a elif maksuredir (ى).
İshak|إِسْحَاق|İshâk|e||Hz. İshak’ın adı
İsmail|إِسْمَاعِيل|İsmâ‘îl|e||Hz. İsmail’in adı
İsmet|عِصْمَت|‘İsmet|u|عصم|günahtan korunmuşluk, temizlik|OPEN_T
İzzet|عِزَّت|‘İzzet|e|عزز|değer, yücelik|OPEN_T
İzzettin|عِزُّ الدِّين|‘İzzuddîn|e|عزز|dinin yüceliği|DIN
Kadir|قَادِر|Kâdir|e|قدر|gücü yeten, güçlü|“Değer” anlamındaki kadr, örneğin Kadir Gecesi’nde, {{قَدْر}} diye yazılır.
Kadriye|قَدْرِيَّة|Kadriyye|k|قدر|değerle ilgili, değerli
Kamil|كَامِل|Kâmil|e|كمل|olgun, eksiksiz
Kasım|قَاسِم|Kâsım|e|قسم|bölen, paylaştıran
Kazım|كَاظِم|Kâzım|e|كظم|öfkesini yenen
Kemal|كَمَال|Kemâl|e|كمل|olgunluk, eksiksizlik
Kerem|كَرَم|Kerem|e|كرم|cömertlik, soyluluk
Kerim|كَرِيم|Kerîm|e|كرم|cömert, soylu
Kevser|كَوْثَر|Kevser|k|كثر|bolluk; cennetteki bir ırmağın adı|Ortadaki s sesi peltek se (ث) harfidir.
Kübra|كُبْرَى|Kubrâ|k|كبر|en büyük; Hz. Hatice’nin sıfatı
Latife|لَطِيفَة|Latîfe|k|لطف|ince, hoş, nazik
Latif|لَطِيف|Latîf|e|لطف|ince, hoş, nazik
Leyla|لَيْلَى|Leylâ|k|ليل|gece ile ilişkilendirilen, Arap edebiyatının ünlü kadın adı
Lütfi|لُطْفِي|Lutfî|e|لطف|incelikle, iyilikle ilgili
Macit|مَاجِد|Mâcid|e|مجد|şanlı, ulu
Mahmut|مَحْمُود|Mahmûd|e|حمد|övülmüş
Makbule|مَقْبُولَة|Makbûle|k|قبل|kabul edilen, beğenilen
Malik|مَالِك|Mâlik|e|ملك|sahip olan
Mansur|مَنْصُور|Mansûr|e|نصر|yardım gören, galip gelen
Medine|مَدِينَة|Medîne|k|مدن|şehir; Medine şehri|Şehrin adı Arapçada {{الْمَدِينَة}} (el-Medîne) biçimindedir.
Mehmet|مُحَمَّد|Muhammed|e|حمد|çok övülen|Mehmet, Muhammed adının Türkçedeki söyleniş biçimidir; Arapçada ikisi de {{مُحَمَّد}} yazılır.
Melek|مَلَك|Melek|k||melek
Melike|مَلِكَة|Melike|k|ملك|kraliçe
Memduh|مَمْدُوح|Memdûh|e|مدح|övülen
Meryem|مَرْيَم|Meryem|k||Hz. İsa’nın annesinin adı
Merve|مَرْوَة|Merve|k||Mekke’de, Safa ile birlikte sa’y yapılan tepe
Mesut|مَسْعُود|Mes‘ûd|e|سعد|mutlu, talihli
Miraç|مِعْرَاج|Mi‘râc|e|عرج|yükselme aracı; Miraç gecesi
Mithat|مِدْحَت|Midhat|e|مدح|övgü|OPEN_T
Muammer|مُعَمَّر|Mu‘ammer|e|عمر|uzun ömürlü
Muhammed|مُحَمَّد|Muhammed|e|حمد|çok övülen|Ortadaki mim şeddelidir, iki kez okunur: Mu-ham-med. Mehmet ismi de Arapçada böyle yazılır.
Muharrem|مُحَرَّم|Muharrem|e|حرم|hicri takvimin ilk ayı; saygın, dokunulmaz
Muhittin|مُحْيِي الدِّين|Muhyiddîn|e|حيي|dini canlandıran|DIN
Muhsin|مُحْسِن|Muhsin|e|حسن|iyilik eden
Muhtar|مُخْتَار|Muhtâr|e|خير|seçilmiş
Murat|مُرَاد|Murâd|e|رود|istek, dilek, amaç
Murtaza|مُرْتَضَى|Murtadâ|e|رضي|razı olunmuş, beğenilmiş; Hz. Ali’nin lakabı|Türkçedeki z sesi Arapçada dad (ض) harfidir.
Musa|مُوسَى|Mûsâ|e||Hz. Musa’nın adı
Mustafa|مُصْطَفَى|Mustafâ|e|صفو|seçilmiş; Hz. Muhammed’in adlarından biri|T sesi kalın tı (ط), sondaki uzun a elif maksuredir (ى).
Münevver|مُنَوَّر|Munevver|k|نور|aydınlatılmış, aydın
Münir|مُنِير|Munîr|e|نور|aydınlatan, ışık saçan
Müslüm|مُسْلِم|Muslim|e|سلم|Müslüman
Müzeyyen|مُزَيَّن|Muzeyyen|k|زين|süslenmiş
Naci|نَاجِي|Nâcî|e|نجو|kurtulan
Naciye|نَاجِيَة|Nâciye|k|نجو|kurtulan
Nadire|نَادِرَة|Nâdire|k|ندر|az bulunan
Nail|نَائِل|Nâil|e|نيل|isteğine ulaşan
Naim|نَعِيم|Na‘îm|e|نعم|bolluk, rahatlık; cennetin adlarından biri
Naime|نَعِيمَة|Na‘îme|k|نعم|bolluk ve rahatlık içinde olan
Nasır|نَاصِر|Nâsır|e|نصر|yardım eden
Nazım|نَاظِم|Nâzım|e|نظم|düzenleyen, şiir yazan
Necati|نَجَاتِي|Necâtî|e|نجو|kurtuluşla ilgili
Necip|نَجِيب|Necîb|e|نجب|soylu
Necla|نَجْلَاء|Neclâ'|k|نجل|iri güzel gözlü
Necmettin|نَجْمُ الدِّين|Necmuddîn|e|نجم|dinin yıldızı|DIN
Nedim|نَدِيم|Nedîm|e|ندم|sohbet arkadaşı
Nesrin|نَسْرِين|Nesrîn|k||yaban gülü|Farsçadan gelir; Arapçada da kadın adı olarak kullanılır.
Nimet|نِعْمَت|Ni‘met|k|نعم|iyilik, lütuf|OPEN_T
Nisa|نِسَاء|Nisâ'|k||kadınlar; Kur’an’ın dördüncü suresi
Nuh|نُوح|Nûh|e||Hz. Nuh’un adı
Nur|نُور|Nûr|k|نور|ışık
Nurettin|نُورُ الدِّين|Nûruddîn|e|نور|dinin ışığı|DIN
Nuri|نُورِي|Nûrî|e|نور|ışıkla ilgili, ışıklı
Nuriye|نُورِيَّة|Nûriyye|k|نور|ışıkla ilgili, ışıklı
Nusret|نُصْرَت|Nusret|e|نصر|yardım, zafer|OPEN_T
Osman|عُثْمَان|‘Usmân|e||toy kuşunun yavrusu; üçüncü halifenin adı|İlk harf ayn (ع), s sesi ise peltek se (ث) harfidir.
Ömer|عُمَر|‘Umer|e|عمر|“ömür” kelimesiyle aynı kökten; ikinci halifenin adı|Arapçada ö sesi yoktur: ayn harfi ötre ile “u” okunur. ‘Amr ({{عَمْرو}}) başka bir isimdir.
Rabia|رَابِعَة|Râbi‘a|k|ربع|dördüncü
Rahime|رَحِيمَة|Rahîme|k|رحم|merhametli
Ramazan|رَمَضَان|Ramadân|e||oruç ayı|Türkçedeki z sesi Arapçada dad (ض) harfidir.
Rana|رَعْنَاء|Ra‘nâ'|k||güzel, hoş görünümlü|Arap ülkelerinde sık görülen {{رَنَا}} ayrı bir isimdir.
Raşit|رَاشِد|Râşid|e|رشد|doğru yolda olan
Rauf|رَؤُوف|Raûf|e|رأف|çok şefkatli
Ravza|رَوْضَة|Ravda|k|روض|bahçe
Recep|رَجَب|Receb|e||hicri takvimin yedinci ayı
Refik|رَفِيق|Refîk|e|رفق|arkadaş, yoldaş
Remzi|رَمْزِي|Remzî|e|رمز|işaretle, simgeyle ilgili
Reşat|رَشَاد|Reşâd|e|رشد|doğru yolda olma
Reyhan|رَيْحَان|Reyhân|k||fesleğen, güzel kokulu bitki
Rıfat|رِفْعَت|Rif‘at|e|رفع|yücelik, yükseklik|OPEN_T
Rıza|رِضَا|Ridâ|e|رضي|hoşnutluk, razı olma|Türkçedeki z sesi Arapçada dad (ض) harfidir.
Rukiye|رُقَيَّة|Rukayye|k||Hz. Muhammed’in kızlarından birinin adı
Rümeysa|رُمَيْصَاء|Rumeysâ'|k||kadın sahabilerden birinin adı|Bugün {{رُمَيْسَاء}} yazımı da yaygındır.
Saadet|سَعَادَة|Sa‘âde|k|سعد|mutluluk
Sabahattin|صَبَاحُ الدِّين|Sabâhuddîn|e|صبح|dinin sabahı|DIN
Sabri|صَبْرِي|Sabrî|e|صبر|sabırlı
Sadık|صَادِق|Sâdık|e|صدق|doğru sözlü, bağlı
Safiye|صَفِيَّة|Safiyye|k|صفو|saf, seçilmiş
Saffet|صَفْوَت|Safvet|e|صفو|saflık, seçkinlik|OPEN_T
Sait|سَعِيد|Sa‘îd|e|سعد|mutlu
Salih|صَالِح|Sâlih|e|صلح|iyi, dürüst
Saliha|صَالِحَة|Sâliha|k|صلح|iyi, dürüst
Salim|سَالِم|Sâlim|e|سلم|sağlam, sağ salim
Sami|سَامِي|Sâmî|e|سمو|yüce, yüksek
Samiye|سَامِيَة|Sâmiye|k|سمو|yüce, yüksek
Sare|سَارَة|Sâra|k||Hz. İbrahim’in eşinin adı|Sara ve Sare isimlerinin ikisi de böyle yazılır.
Seher|سَحَر|Seher|k|سحر|tan ağarmadan önceki vakit
Selahattin|صَلَاحُ الدِّين|Salâhuddîn|e|صلح|dinin iyiliği, düzeni|DIN
Selim|سَلِيم|Selîm|e|سلم|sağlam, kusursuz
Selma|سَلْمَى|Selmâ|k|سلم|esenlik içinde olan
Selman|سَلْمَان|Selmân|e|سلم|esenlik içinde olan; Selmân-ı Fârisî’nin adı
Semra|سَمْرَاء|Semrâ'|k|سمر|esmer
Sena|سَنَاء|Senâ'|k||parlaklık, yücelik|“Övgü” anlamındaki senâ ise peltek se ile {{ثَنَاء}} yazılır.
Sevda|سَوْدَاء|Sevdâ'|k|سود|kara, siyah (dişil)|Türkçedeki “aşk” anlamı, eski tıpta sevdaya yol açtığı düşünülen “kara safra”dan gelir.
Seyfettin|سَيْفُ الدِّين|Seyfuddîn|e|سيف|dinin kılıcı|DIN
Sıtkı|صِدْقِي|Sıdkî|e|صدق|doğrulukla ilgili
Sinan|سِنَان|Sinân|e|سنن|mızrak ucu
Suat|سُعَاد|Su‘âd|u|سعد|mutlulukla ilgili|Arap ülkelerinde kadın adıdır; Türkiye’de erkeklere de verilir.
Sultan|سُلْطَان|Sultân|k|سلط|hükümdar, egemenlik|Arap ülkelerinde çoğunlukla erkek adıdır.
Süheyla|سُهَيْلَة|Suheyle|k|سهل|yumuşak, kolay; Süheyl yıldızının adıyla ilişkili
Süleyman|سُلَيْمَان|Suleymân|e||Hz. Süleyman’ın adı
Sümeyye|سُمَيَّة|Sumeyye|k|سمو|ilk kadın şehidin adı; yüce anlamındaki kökten küçültme
Şaban|شَعْبَان|Şa‘bân|e||hicri takvimin sekizinci ayı
Şakir|شَاكِر|Şâkir|e|شكر|şükreden, teşekkür eden
Şefik|شَفِيق|Şefîk|e|شفق|şefkatli
Şemsettin|شَمْسُ الدِّين|Şemsuddîn|e|شمس|dinin güneşi|DIN
Şerif|شَرِيف|Şerîf|e|شرف|şerefli, soylu
Şerife|شَرِيفَة|Şerîfe|k|شرف|şerefli, soylu
Şevket|شَوْكَت|Şevket|e|شوك|güç, heybet|OPEN_T
Şeyma|شَيْمَاء|Şeymâ'|k|شيم|yüzünde ben olan; Hz. Muhammed’in sütkardeşinin adı
Şule|شُعْلَة|Şu‘le|k|شعل|alev
Şükran|شُكْرَان|Şukrân|k|شكر|teşekkür, minnet|Günlük dilde “teşekkürler” anlamındaki {{شُكْرًا}} (şukran) farklı yazılır.
Şükrü|شُكْرِي|Şukrî|e|شكر|şükürle ilgili
Taha|طٰهٰ|Tâhâ|e||Kur’an’ın yirminci suresinin adı|Uzun a’lar elif harfiyle yazılmaz; harflerin üstüne küçük elif konur. Harekesiz yazımı {{طه}} iki harften oluşur.
Tahir|طَاهِر|Tâhir|e|طهر|temiz, pak
Talha|طَلْحَة|Talha|e|طلح|bir akasya türü; ünlü bir sahabinin adı
Talip|طَالِب|Tâlib|e|طلب|isteyen; öğrenci
Tarık|طَارِق|Târık|e|طرق|gece gelen; parlak yıldız
Tayyip|طَيِّب|Tayyib|e|طيب|iyi, hoş, temiz
Tevfik|تَوْفِيق|Tevfîk|e|وفق|başarı, Allah’ın yardımı
Tuba|طُوبَى|Tûbâ|k|طيب|mutluluk; cennetteki bir ağaç|Tuğba ismi de bu kelimeden gelir.
Vehbi|وَهْبِي|Vehbî|e|وهب|Allah vergisi olan
Vedat|وِدَاد|Vidâd|e|ودد|sevgi, dostluk|Arap ülkelerinde daha çok kadın adıdır.
Vildan|وِلْدَان|Vildân|k|ولد|çocuklar, gençler
Yahya|يَحْيَى|Yahyâ|e|حيي|Hz. Yahya’nın adı; “yaşıyor, yaşar” fiiliyle aynı okunur
Yakup|يَعْقُوب|Ya‘kûb|e||Hz. Yakup’un adı|P sesi Arapçada yoktur; isim be (ب) ile biter.
Yasemin|يَاسَمِين|Yâsemîn|k||yasemin çiçeği
Yasin|يَاسِين|Yâsîn|e||Kur’an’ın otuz altıncı suresinin adı|Surenin başında yalnızca iki harfle, {{يس}} biçiminde yazılır.
Yasir|يَاسِر|Yâsir|e|يسر|kolaylık gösteren
Yunus|يُونُس|Yûnus|e||Hz. Yunus’un adı
Yusuf|يُوسُف|Yûsuf|e||Hz. Yusuf’un adı
Zafer|ظَفَر|Zafer|e|ظفر|başarı, zafer|Z sesi kalın zı (ظ) harfidir.
Zahide|زَاهِدَة|Zâhide|k|زهد|dünya malına değer vermeyen
Zehra|زَهْرَاء|Zehrâ'|k|زهر|parlak, aydınlık; Hz. Fatma’nın sıfatı
Zekeriya|زَكَرِيَّا|Zekeriyyâ|e||Hz. Zekeriya’nın adı
Zeki|ذَكِيّ|Zekî|e|ذكي|akıllı|Peltek zel (ذ) ile yazılır. Ze (ز) ile yazılan {{زَكِيّ}} “temiz, arınmış” demektir ve Arap ülkelerinde o da erkek adıdır.
Zekiye|ذَكِيَّة|Zekiyye|k|ذكي|akıllı|Ze ile yazılan {{زَكِيَّة}} “temiz, arınmış” demektir ve o da kadın adıdır.
Zeliha|زُلَيْخَا|Zuleyhâ|k||Yusuf kıssasındaki kadının adı|Züleyha ismi de aynı biçimde yazılır.
Zeyd|زَيْد|Zeyd|e|زيد|artma, çoğalma
Zeynep|زَيْنَب|Zeyneb|k||güzel kokulu bir ağaç; Hz. Muhammed’in kızlarından birinin adı|P sesi Arapçada yoktur; isim be (ب) ile biter.
Ziya|ضِيَاء|Diyâ'|e|ضوء|ışık, aydınlık|Türkçedeki z sesi Arapçada dad (ض) harfidir.
`;

const NOTES: Record<string, string> = { OPEN_T, DIN, KUL };

export const NAMES: NameEntry[] = DATA.trim().split('\n').map((line) => {
  const [name, ar, tl, g, root, meaning, note] = line.split('|');
  return { slug: wordSlug(name), name, ar: ar.normalize('NFC'), tl, g: g as NameEntry['g'], root, meaning, note: note ? NOTES[note] ?? note : undefined };
}).sort((a, b) => a.name.localeCompare(b.name, 'tr'));

export const nameBySlug = (slug: string) => NAMES.find((n) => n.slug === slug) ?? null;

export const GENDER: Record<NameEntry['g'], string> = { e: 'erkek adı', k: 'kadın adı', u: 'erkek ve kadın adı' };

/** Aynı kökten isimler: Ahmet, Mehmet, Mahmut, Hamit (ح م د) */
export const nameFamily = (n: NameEntry) => (n.root ? NAMES.filter((x) => x.root === n.root && x.slug !== n.slug) : []);

/** Türkçe harflerin Arapça yazımda karşılıkları: listede olmayan isimler sese göre böyle yazılır */
export const TR_TO_AR: [tr: string, ar: string, note: string][] = [
  ['a, e', 'ا', 'Uzun okunuyorsa elif yazılır; kısa ses harekeyle gösterilir ya da hiç yazılmaz.'],
  ['b, p', 'ب', 'Arapçada p yoktur, yerine be yazılır.'],
  ['c, j', 'ج', 'J sesi de çoğunlukla cim ile gösterilir.'],
  ['ç', 'تش', 'Te ve şın yan yana yazılır: Çağla {{تشاغلا}}'],
  ['d', 'د', 'Kalın okunan d için dad (ض) da kullanılır.'],
  ['f', 'ف', ''],
  ['g, ğ', 'غ', 'Haberlerde g için ج ve ك de görülür.'],
  ['h', 'ه / ح', 'Türkçe isimlerde genellikle he (ه).'],
  ['ı, i, y', 'ي', 'Ye harfi hem i hem y sesini gösterir.'],
  ['k', 'ك / ق', 'İnce k kef, kalın k kaf ile.'],
  ['l, m, n, r', 'ل م ن ر', 'Birebir karşılıkları vardır.'],
  ['o, ö, u, ü', 'و', 'Dört ünlü de vav ile yazılır.'],
  ['s', 'س / ص', 'İnce s sin, kalın s sad ile.'],
  ['ş', 'ش', ''],
  ['t', 'ت / ط', 'İnce t te, kalın t tı ile.'],
  ['v', 'ف / و', 'Haberlerde Türkçe v çoğunlukla fe (ف), bazen vav (و) ile yazılır.'],
  ['z', 'ز', '']
];
