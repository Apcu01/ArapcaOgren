/* Kelime bul için yerleşik sözlük. Bu listede bulunan kelimeler yapay zekâya sorulmadan cevaplanır.
   Satır biçimi:  Arapça ; okunuş ; Türkçe anlam ; İngilizce ; tür ; ekler
   tür: i isim, f fiil, s sıfat, h harf (bağlaç, harf-i cer), z zamir, zf zarf, k kalıp ifade
   ekler (isteğe bağlı, | ile ayrılır):  mu=يَكْتُبُ/yektubu (fiilin şimdiki/geniş zamanı)  v=okunuş1,okunuş2 (ek okunuşlar)  n=not
   Hareke hataları ve farklı yazımlar (sahifetun = sehifatün, ketebe = katabe) arama sırasında otomatik tanınır. */

export const LEXICON = `
# Defterden: teknoloji ve iletişim
تِلْفَاز ; tilfâz ; televizyon ; television ; i ; v=telfaz,tilifiziyon
رِسَالَة ; risâle ; mektup, mesaj ; letter, message ; i
صَحِيفَة ; sahîfe ; gazete ; newspaper ; i
يَرِنُّ ; yerinnu ; çalıyor (telefon, zil) ; it rings ; f ; n=Kökü: رَنَّ (renne) çaldı, çınladı.
مَجَلَّة ; mecelle ; dergi ; magazine ; i
حَاسُوب مَحْمُول ; hâsûb mahmûl ; dizüstü bilgisayar, laptop ; laptop ; i
حَاسُوب لَوْحِيّ ; hâsûb levhî ; tablet ; tablet ; i ; v=el-hâsûbu'l-levhî
بَرِيد إِلِكْتُرُونِيّ ; berîd iliktrûnî ; e-posta ; e-mail ; i ; v=el-berîdu'l-iliktrûnî,berid elektroni
سَاعَة ذَكِيَّة ; sâ‘a zekiyye ; akıllı saat ; smartwatch ; i
مُبَرْمِج ; mubermic ; programcı ; programmer ; i ; v=mubermic hâsûb
مُقَاوِل ; mukâvil ; müteahhit ; contractor ; i
رَبَّة بَيْت ; rabbetu beyt ; ev hanımı ; housewife ; i ; v=rabbet beyt
هَاتِف ; hâtif ; telefon ; telephone ; i
هَاتِف مَحْمُول ; hâtif mahmûl ; cep telefonu ; mobile phone ; i
رَقْم ; rakm ; numara, sayı, rakam ; number ; i
أَتَّصِلُ ; ettasılu ; arıyorum (telefonla), iletişime geçiyorum ; I call ; f ; n=Mazisi: اِتَّصَلَ (ittasale) aradı.
أَسْتَخْدِمُ ; estahdimu ; kullanıyorum ; I use ; f ; n=Mazisi: اِسْتَخْدَمَ (istahdeme) kullandı.
حَاسُوب ; hâsûb ; bilgisayar ; computer ; i
شَاشَة ; şâşe ; ekran ; screen ; i
ذَاكِرَة ; zâkira ; hafıza, bellek ; memory ; i
شَاحِن ; şâhin ; şarj aleti ; charger ; i
سَرِيع ; serî‘ ; hızlı ; fast ; s
بَطِيء ; batî' ; yavaş ; slow ; s
سَمَّاعَة ; semmâ‘a ; kulaklık ; headphones ; i
تُرْسِلُ ; tursilu ; gönderiyorsun ; you send ; f ; n=Mazisi: أَرْسَلَ (ersele) gönderdi.
عَبْرَ ; ‘abra ; aracılığıyla, üzerinden ; via, through ; h
إِنْتَرْنِت ; internet ; internet ; internet ; i
تَطْبِيق ; tatbîk ; uygulama ; application ; i
كَلِمَة السِّرّ ; kelimetu's-sırr ; şifre, parola ; password ; i

# Defterden: meslekler
عُمَّال ; ‘ummâl ; işçiler ; workers ; i ; n=Tekili: عَامِل (‘âmil) işçi.
بَنَّاء ; bennâ' ; inşaatçı, duvarcı, mimar ; builder ; i
حَدَّاد ; haddâd ; demirci ; blacksmith ; i
نَجَّار ; neccâr ; marangoz ; carpenter ; i
كَهْرَبَائِيّ ; kahrabâî ; elektrikçi ; electrician ; i
سَبَّاك ; sebbâk ; su tesisatçısı ; plumber ; i
مُوَظَّف ; muvazzaf ; memur, çalışan ; employee ; i
مُمَرِّضَة ; mumarrida ; hemşire (kadın) ; nurse (female) ; i
مُمَرِّض ; mumarrid ; hemşire (erkek) ; nurse (male) ; i
فَلَّاح ; fellâh ; çiftçi ; farmer ; i
فَلَّاحُون ; fellâhûn ; çiftçiler ; farmers ; i
خَيَّاطَة ; hayyâta ; terzi (kadın) ; seamstress ; i
خَيَّاط ; hayyât ; terzi ; tailor ; i
بَائِع ; bâi‘ ; satıcı ; seller ; i
مُتَقَاعِد ; mutekâ‘id ; emekli ; retired ; s
شُرْطِيّ ; şurtî ; polis ; policeman ; i
خَادِم ; hâdim ; hizmetçi ; servant ; i
طَبِيب ; tabîb ; doktor ; doctor ; i
طَبَّاخ ; tabbâh ; aşçı ; cook ; i

# Meslekler
مُعَلِّم ; mu‘allim ; öğretmen ; teacher ; i
مُدَرِّس ; muderris ; öğretmen ; teacher ; i ; v=müderris
أُسْتَاذ ; ustâz ; hoca, profesör ; professor ; i
مُهَنْدِس ; muhendis ; mühendis ; engineer ; i
صَيْدَلِيّ ; saydelî ; eczacı ; pharmacist ; i
مُحَامٍ ; muhâmî ; avukat ; lawyer ; i ; v=muhami
قَاضٍ ; kâdî ; hâkim, kadı ; judge ; i ; v=kadi
جُنْدِيّ ; cundî ; asker ; soldier ; i
طَيَّار ; tayyâr ; pilot ; pilot ; i
سَائِق ; sâik ; şoför, sürücü ; driver ; i
خَبَّاز ; habbâz ; fırıncı ; baker ; i
جَزَّار ; cezzâr ; kasap ; butcher ; i
حَلَّاق ; hallâk ; berber ; barber ; i
تَاجِر ; tâcir ; tüccar ; merchant ; i
مُدِير ; mudîr ; müdür ; manager ; i
سِكْرِتِير ; sikritîr ; sekreter ; secretary ; i
صَحَفِيّ ; sahafî ; gazeteci ; journalist ; i
كَاتِب ; kâtib ; yazar, kâtip ; writer ; i
شَاعِر ; şâ‘ir ; şair ; poet ; i
رَسَّام ; ressâm ; ressam ; painter ; i
مُصَوِّر ; musavvir ; fotoğrafçı ; photographer ; i
مُحَاسِب ; muhâsib ; muhasebeci ; accountant ; i
عَامِل ; ‘âmil ; işçi ; worker ; i
طَالِب ; tâlib ; öğrenci ; student ; i
إِمَام ; imâm ; imam ; imam ; i
مُؤَذِّن ; muezzin ; müezzin ; muezzin ; i
صَيَّاد ; sayyâd ; avcı, balıkçı ; hunter, fisherman ; i
رَاعٍ ; râ‘î ; çoban ; shepherd ; i
بَوَّاب ; bevvâb ; kapıcı ; doorman ; i
مُتَرْجِم ; mutercim ; çevirmen, tercüman ; translator ; i
مُذِيع ; muzî‘ ; spiker ; announcer ; i
لَاعِب ; lâ‘ib ; oyuncu ; player ; i
مُمَثِّل ; mumessil ; oyuncu (tiyatro, film), temsilci ; actor ; i
عَالِم ; ‘âlim ; âlim, bilim insanı ; scholar, scientist ; i
طَبِيب أَسْنَان ; tabîbu esnân ; diş hekimi ; dentist ; i
بَيْطَرِيّ ; baytarî ; veteriner ; veterinarian ; i
مُوَظَّف بَنْك ; muvazzafu bank ; bankacı ; bank employee ; i
مُرْشِد سِيَاحِيّ ; murşid siyâhî ; turist rehberi ; tour guide ; i

# Defterden: ulaşım ve şehir
أَرْكَبُ ; erkebu ; biniyorum ; I ride ; f ; n=Mazisi: رَكِبَ (rekibe) bindi.
دَرَّاجَة ; derrâce ; bisiklet ; bicycle ; i
حَافِلَة ; hâfile ; otobüs ; bus ; i
مُوَاصَلَات ; muvâsalât ; ulaşım araçları, toplu taşıma ; transportation ; i
شَمَال ; şemâl ; kuzey ; north ; i
جَنُوب ; cenûb ; güney ; south ; i
شَرْق ; şark ; doğu ; east ; i
غَرْب ; garb ; batı ; west ; i
شَارِع ; şâri‘ ; cadde, sokak ; street ; i
زَاوِيَة ; zâviye ; köşe, açı ; corner ; i
أَحْيَانًا ; ahyânen ; bazen ; sometimes ; zf
سَيَّارَة أُجْرَة ; seyyâratu ucra ; taksi ; taxi ; i
مُسْتَشْفَى ; musteşfâ ; hastane ; hospital ; i
مُمْتِع ; mumti‘ ; eğlenceli, zevkli ; enjoyable ; s
حَدِيقَة ; hadîka ; park, bahçe ; park, garden ; i
مُسَاعَدَة ; musâ‘ade ; yardım ; help ; i
مَطَار ; matâr ; havaalanı ; airport ; i
مُرِيح ; murîh ; rahat ; comfortable ; s
جَوَاز سَفَر ; cevâzu sefer ; pasaport ; passport ; i ; v=cevazu's-sefer
لَوْ سَمَحْتَ ; lev semahte ; afedersiniz, rica etsem, lütfen ; excuse me, please ; k ; v=lev semaht
بِكُلِّ سُرُور ; bi-kulli surûr ; memnuniyetle, seve seve ; with pleasure ; k
مَحَطَّة الْقِطَار ; mahattatu'l-kıtâr ; tren istasyonu ; train station ; i
تَفَضَّلْ ; tefaddal ; buyrun, buyur ; please, go ahead ; k
أَعْطِ ; a‘tı ; ver ; give ; f ; n=Mazisi: أَعْطَى (a‘tâ) verdi.
حَسَنًا ; hasenen ; peki, tamam ; okay ; k
حَسَن ; hasen ; güzel, iyi ; good ; s
بَعْض ; ba‘d ; biraz, bazı ; some ; i
يُمْكِنُ ; yumkinu ; mümkün, -ebilir ; it is possible, can ; f
أَمْسِ ; emsi ; dün ; yesterday ; zf
مُسَافِر ; musâfir ; yolcu ; traveler ; i
مُغْلَق ; muğlak ; kapalı ; closed ; s ; v=muglaka
وَصَلَ ; vasale ; vardı, ulaştı ; he arrived ; f ; mu=يَصِلُ/yasılu
مَعْهَد ; ma‘hed ; enstitü, kurs ; institute ; i
قَلِيل ; kalîl ; az ; few, little ; s
جِنْسِيَّة ; cinsiyye ; uyruk, milliyet, vatandaşlık ; nationality ; i
عَاصِمَة ; ‘âsıme ; başkent ; capital ; i
صَفّ ; saff ; sınıf, sıra ; class, row ; i
قَدِيم ; kadîm ; eski ; old ; s
أَكَلْتُ ; ekeltu ; yedim ; I ate ; f
طَعَام ; ta‘âm ; yemek, yiyecek ; food ; i
قِطَار ; kıtâr ; tren ; train ; i
سِفَارَة ; sifâre ; elçilik ; embassy ; i
سَفِينَة ; sefîne ; gemi ; ship ; i
مُتْعَب ; mut‘ab ; yorgun ; tired ; s
تَذْكِرَة ; tezkira ; bilet ; ticket ; i
طَائِرَة ; tâira ; uçak ; airplane ; i
رِحْلَة ; rihle ; yolculuk, gezi ; trip ; i
اُنْظُرْ ; unzur ; bak ; look ; f ; n=Mazisi: نَظَرَ (nazara) baktı.
أَجِبْ ; ecib ; cevap ver ; answer ; f ; n=Mazisi: أَجَابَ (ecâbe) cevap verdi.
فَرْق ; fark ; fark ; difference ; i
أَرَى ; erâ ; görüyorum ; I see ; f ; n=Mazisi: رَأَى (raâ) gördü.
جَدِيد ; cedîd ; yeni ; new ; s ; v=cedide
رَجُل ; racul ; adam, erkek ; man ; i
اِمْرَأَة ; imraa ; kadın ; woman ; i ; v=imrae
حَقِيبَة ; hakîbe ; çanta ; bag ; i
حَقِيبَتِي ; hakîbetî ; çantam ; my bag ; i
فَقَط ; fakat ; sadece, yalnızca ; only ; zf
بَلَد ; beled ; ülke, memleket ; country ; i
اِشْتَرَيْتُ ; iştereytu ; satın aldım ; I bought ; f ; n=Mazisi: اِشْتَرَى (iştera) satın aldı.

# Selamlaşma ve kalıp ifadeler
السَّلَامُ عَلَيْكُمْ ; es-selâmu aleykum ; selamünaleyküm ; peace be upon you ; k ; v=selamun aleykum
وَعَلَيْكُمُ السَّلَامُ ; ve aleykumu's-selâm ; aleykümselam ; and upon you be peace ; k
مَرْحَبًا ; merhaben ; merhaba ; hello ; k
أَهْلًا وَسَهْلًا ; ehlen ve sehlen ; hoş geldin, hoş geldiniz ; welcome ; k
أَهْلًا ; ehlen ; merhaba, hoş geldin ; hi ; k
صَبَاحُ الْخَيْرِ ; sabâhu'l-hayr ; günaydın ; good morning ; k
صَبَاحُ النُّورِ ; sabâhu'n-nûr ; günaydın (cevap) ; good morning (reply) ; k
مَسَاءُ الْخَيْرِ ; mesâu'l-hayr ; iyi akşamlar ; good evening ; k
مَسَاءُ النُّورِ ; mesâu'n-nûr ; iyi akşamlar (cevap) ; good evening (reply) ; k
تُصْبِحُ عَلَى خَيْرٍ ; tusbihu ‘alâ hayr ; iyi geceler ; good night ; k
كَيْفَ حَالُكَ ; keyfe hâluke ; nasılsın ; how are you ; k
بِخَيْرٍ ; bi-hayr ; iyiyim ; fine ; k
الْحَمْدُ لِلّٰهِ ; el-hamdu lillâh ; elhamdülillah, Allah'a şükür ; praise be to God ; k
شُكْرًا ; şukran ; teşekkürler, sağ ol ; thank you ; k
شُكْرًا جَزِيلًا ; şukran cezîlen ; çok teşekkürler ; thank you very much ; k
عَفْوًا ; ‘afven ; rica ederim, bir şey değil, affedersiniz ; you're welcome, excuse me ; k ; v=afvan
مِنْ فَضْلِكَ ; min fadlike ; lütfen ; please ; k
آسِف ; âsif ; üzgünüm, özür dilerim ; sorry ; k
أَنَا آسِفٌ ; ene âsif ; özür dilerim ; I am sorry ; k
لَا بَأْسَ ; lâ be's ; sorun değil, zararı yok ; no problem ; k
مَعَ السَّلَامَةِ ; me‘a's-selâme ; güle güle, hoşça kal ; goodbye ; k
إِلَى اللِّقَاءِ ; ile'l-likâ ; görüşmek üzere ; see you ; k
فِي أَمَانِ اللّٰهِ ; fî emâni'llâh ; Allah'a emanet ol ; in God's care ; k
إِنْ شَاءَ اللّٰهُ ; in şâallâh ; inşallah ; God willing ; k
مَا شَاءَ اللّٰهُ ; mâşâallâh ; maşallah ; as God willed ; k
بِسْمِ اللّٰهِ ; bismillâh ; bismillah ; in the name of God ; k
سُبْحَانَ اللّٰهِ ; subhânallâh ; sübhanallah ; glory be to God ; k
جَزَاكَ اللّٰهُ خَيْرًا ; cezâkallâhu hayran ; Allah razı olsun ; may God reward you ; k
بَارَكَ اللّٰهُ فِيكَ ; bârekallâhu fîk ; Allah seni mübarek kılsın, sağ ol ; God bless you ; k
تَشَرَّفْنَا ; teşerrefnâ ; memnun oldum, şeref duydum ; nice to meet you ; k
فُرْصَة سَعِيدَة ; fursa se‘îde ; tanıştığıma memnun oldum ; nice to meet you ; k
مَبْرُوك ; mebrûk ; tebrikler, hayırlı olsun ; congratulations ; k
عِيد مُبَارَك ; ‘îd mubârek ; bayramınız mübarek olsun ; blessed holiday ; k
رَمَضَان كَرِيم ; ramadân kerîm ; hayırlı ramazanlar ; generous Ramadan ; k
بِالتَّوْفِيقِ ; bi't-tevfîk ; başarılar, kolay gelsin ; good luck ; k
نَعَمْ ; na‘am ; evet ; yes ; h
لَا ; lâ ; hayır, değil ; no ; h
طَيِّب ; tayyib ; iyi, peki, tamam ; good, okay ; s
مُمْكِن ; mumkin ; mümkün ; possible ; s
مَا اسْمُكَ ; me'smuke ; adın ne ; what is your name ; k
اسْمِي ; ismî ; adım, benim adım ; my name ; k
مِنْ أَيْنَ أَنْتَ ; min eyne ente ; nerelisin ; where are you from ; k
تَعَالَ ; te‘âle ; gel ; come ; f
هَيَّا ; heyyâ ; haydi ; come on ; k
يَا ; yâ ; ey, hey (seslenme) ; O (vocative) ; h

# Bağlaçlar
وَ ; ve ; ve ; and ; h
فَ ; fe ; ve hemen, böylece, o hâlde ; then, so ; h
ثُمَّ ; summe ; sonra ; then ; h
أَوْ ; ev ; veya, ya da ; or ; h
أَمْ ; em ; yoksa (soruda) ; or (in questions) ; h
لٰكِنْ ; lâkin ; ama, fakat ; but ; h
لٰكِنَّ ; lâkinne ; ama, fakat ; but ; h
بَلْ ; bel ; bilakis, aksine ; rather ; h
حَتَّى ; hattâ ; -e kadar, hatta ; until, even ; h
لِأَنَّ ; li-enne ; çünkü ; because ; h
إِذَا ; izâ ; eğer, -dığında ; if, when ; h
إِنْ ; in ; eğer ; if ; h
لَوْ ; lev ; eğer, -seydi ; if (unreal) ; h
عِنْدَمَا ; ‘indemâ ; -dığı zaman, -ınca ; when ; h
لِذٰلِكَ ; li-zâlike ; bu yüzden ; therefore ; h
كَيْ ; key ; -mek için ; so that ; h
أَنْ ; en ; -mek, -mesi ; to, that ; h
أَنَّ ; enne ; -dığı, ki ; that ; h
إِنَّ ; inne ; şüphesiz, muhakkak ; indeed ; h
إِمَّا ; immâ ; ya ... ya ; either ; h
أَيْضًا ; eyden ; de, da, ayrıca ; also ; zf
بَيْنَمَا ; beynemâ ; iken, -ırken ; while ; h
قَبْلَ أَنْ ; kable en ; -meden önce ; before ; h
بَعْدَ أَنْ ; ba‘de en ; -dikten sonra ; after ; h
لَمَّا ; lemmâ ; -ınca, -dığında ; when ; h
مَعَ أَنَّ ; me‘a enne ; -e rağmen ; although ; h
إِلَّا ; illâ ; -den başka, hariç ; except ; h
غَيْر ; ğayr ; başka, -sız, değil ; other, non- ; i

# Harf-i cerler ve yer bildiren kelimeler
فِي ; fî ; içinde, -de ; in ; h
مِنْ ; min ; -den ; from ; h
إِلَى ; ilâ ; -e, -e doğru ; to ; h
عَلَى ; ‘alâ ; üzerinde, üstünde ; on ; h
عَنْ ; ‘an ; hakkında, -den ; about, from ; h
بِ ; bi ; ile, -le ; with, by ; h
لِ ; li ; için, -e ait ; for ; h
كَ ; ke ; gibi ; like ; h
مَعَ ; me‘a ; ile, beraber ; with ; h
عِنْدَ ; ‘inde ; yanında, -de ; at, with ; h
لَدَى ; ledâ ; yanında, -de ; at, with ; h
مُنْذُ ; munzu ; -den beri ; since ; h
تَحْتَ ; tahte ; altında ; under ; zf
فَوْقَ ; fevka ; üstünde ; above ; zf
أَمَامَ ; emâme ; önünde ; in front of ; zf
خَلْفَ ; halfe ; arkasında ; behind ; zf
وَرَاءَ ; verâe ; arkasında, ötesinde ; behind ; zf
بَيْنَ ; beyne ; arasında ; between ; zf
حَوْلَ ; havle ; etrafında ; around ; zf
دَاخِلَ ; dâhile ; içinde ; inside ; zf
خَارِجَ ; hârice ; dışında ; outside ; zf
قُرْبَ ; kurbe ; yakınında ; near ; zf
بِجَانِبِ ; bi-cânibi ; yanında ; next to ; zf
قَبْلَ ; kable ; önce ; before ; zf
بَعْدَ ; ba‘de ; sonra ; after ; zf
دُونَ ; dûne ; -sız, olmadan ; without ; zf
بِدُونِ ; bi-dûni ; -sız, olmadan ; without ; zf
ضِدَّ ; dıdde ; karşı ; against ; zf
نَحْوَ ; nahve ; -e doğru ; towards ; zf
خِلَالَ ; hilâle ; esnasında, boyunca ; during ; zf
مِثْلَ ; misle ; gibi ; like ; zf
هُنَا ; hunâ ; burada ; here ; zf
هُنَاكَ ; hunâke ; orada ; there ; zf

# Zamirler ve soru kelimeleri
أَنَا ; ene ; ben ; I ; z
أَنْتَ ; ente ; sen (erkek) ; you (m.) ; z
أَنْتِ ; enti ; sen (kadın) ; you (f.) ; z
هُوَ ; huve ; o (erkek) ; he ; z
هِيَ ; hiye ; o (kadın) ; she ; z
نَحْنُ ; nahnu ; biz ; we ; z
أَنْتُمْ ; entum ; siz ; you (pl.) ; z
هُمْ ; hum ; onlar ; they ; z
هٰذَا ; hâzâ ; bu (erkek) ; this (m.) ; z
هٰذِهِ ; hâzihî ; bu (dişil) ; this (f.) ; z
ذٰلِكَ ; zâlike ; şu, o (erkek) ; that (m.) ; z
تِلْكَ ; tilke ; şu, o (dişil) ; that (f.) ; z
هٰؤُلَاءِ ; hâulâi ; bunlar ; these ; z
مَا ; mâ ; ne ; what ; h
مَاذَا ; mâzâ ; ne (fiille) ; what ; h
مَنْ ; men ; kim ; who ; h
أَيْنَ ; eyne ; nerede ; where ; h
مَتَى ; metâ ; ne zaman ; when ; h
كَيْفَ ; keyfe ; nasıl ; how ; h
كَمْ ; kem ; kaç, ne kadar ; how many ; h
لِمَاذَا ; limâzâ ; neden ; why ; h
هَلْ ; hel ; mi (soru) ; question particle ; h
أَيّ ; eyy ; hangi ; which ; h
بِكَمْ ; bikem ; kaça, kaç para ; how much ; h

# Ev ve ev eşyaları
بَيْت ; beyt ; ev ; house ; i
مَنْزِل ; menzil ; ev, konut ; home ; i
شُقَّة ; şukka ; daire (apartman) ; apartment ; i
غُرْفَة ; ğurfe ; oda ; room ; i
غُرْفَة النَّوْمِ ; ğurfetu'n-nevm ; yatak odası ; bedroom ; i
مَطْبَخ ; matbah ; mutfak ; kitchen ; i
حَمَّام ; hammâm ; banyo, tuvalet ; bathroom ; i
صَالَة ; sâle ; salon ; living room, hall ; i
بَاب ; bâb ; kapı ; door ; i
نَافِذَة ; nâfize ; pencere ; window ; i
شُبَّاك ; şubbâk ; pencere ; window ; i
جِدَار ; cidâr ; duvar ; wall ; i
سَقْف ; sakf ; tavan ; ceiling ; i
أَرْض ; ard ; yer, zemin, toprak ; floor, ground ; i
دَرَج ; derec ; merdiven ; stairs ; i
سَرِير ; serîr ; yatak, karyola ; bed ; i
وِسَادَة ; visâde ; yastık ; pillow ; i
بَطَّانِيَّة ; battâniyye ; battaniye ; blanket ; i
خِزَانَة ; hizâne ; dolap ; cupboard ; i
دُولَاب ; dûlâb ; elbise dolabı ; wardrobe ; i
كُرْسِيّ ; kursî ; sandalye ; chair ; i
طَاوِلَة ; tâvile ; masa ; table ; i
مَائِدَة ; mâide ; sofra, yemek masası ; dining table ; i
مَكْتَب ; mekteb ; masa (çalışma), büro, ofis ; desk, office ; i
أَرِيكَة ; erîke ; kanepe ; sofa ; i
سَجَّادَة ; seccâde ; halı, seccade ; carpet, prayer rug ; i
مِرْآة ; mir'ât ; ayna ; mirror ; i
سِتَارَة ; sitâre ; perde ; curtain ; i
مِصْبَاح ; misbâh ; lamba ; lamp ; i
ثَلَّاجَة ; sellâce ; buzdolabı ; refrigerator ; i
فُرْن ; furn ; fırın ; oven ; i
غَسَّالَة ; ğassâle ; çamaşır makinesi ; washing machine ; i
مِكْنَسَة ; miknese ; süpürge ; broom, vacuum cleaner ; i
صَحْن ; sahn ; tabak ; plate ; i
كُوب ; kûb ; bardak ; cup ; i
فِنْجَان ; fincân ; fincan ; cup ; i
مِلْعَقَة ; mil‘aka ; kaşık ; spoon ; i
شَوْكَة ; şevke ; çatal ; fork ; i
سِكِّين ; sikkîn ; bıçak ; knife ; i
قِدْر ; kıdr ; tencere ; pot ; i
إِبْرِيق ; ibrîk ; ibrik, demlik ; jug, teapot ; i
مِفْتَاح ; miftâh ; anahtar ; key ; i
مِنْشَفَة ; minşefe ; havlu ; towel ; i
صَابُون ; sâbûn ; sabun ; soap ; i
مُكَيِّف ; mukeyyif ; klima ; air conditioner ; i
مِرْوَحَة ; mirvaha ; vantilatör ; fan ; i
سَاعَة ; sâ‘a ; saat ; clock, hour ; i
رَفّ ; raff ; raf ; shelf ; i
سَطْح ; sath ; dam, çatı, yüzey ; roof ; i
مِظَلَّة ; mizalla ; şemsiye ; umbrella ; i
كِتَاب ; kitâb ; kitap ; book ; i
قَلَم ; kalem ; kalem ; pen ; i
دَفْتَر ; defter ; defter ; notebook ; i
وَرَقَة ; varaka ; kâğıt, yaprak ; paper, leaf ; i

# Yiyecek ve içecek
مَاء ; mâ' ; su ; water ; i
حَلِيب ; halîb ; süt ; milk ; i ; v=el-halîb
شَاي ; şây ; çay ; tea ; i
قَهْوَة ; kahve ; kahve ; coffee ; i
عَصِير ; ‘asîr ; meyve suyu ; juice ; i
خُبْز ; hubz ; ekmek ; bread ; i
أَرُزّ ; eruzz ; pirinç, pilav ; rice ; i
لَحْم ; lahm ; et ; meat ; i
دَجَاج ; decâc ; tavuk ; chicken ; i
سَمَك ; semek ; balık ; fish ; i
بَيْض ; beyd ; yumurta ; eggs ; i
جُبْن ; cubn ; peynir ; cheese ; i
فَاكِهَة ; fâkihe ; meyve ; fruit ; i
خُضَار ; hudâr ; sebze ; vegetables ; i
تُفَّاح ; tuffâh ; elma ; apple ; i
مَوْز ; mevz ; muz ; banana ; i
بُرْتُقَال ; burtukâl ; portakal ; orange ; i
عِنَب ; ‘ineb ; üzüm ; grapes ; i
بَطِّيخ ; battîh ; karpuz ; watermelon ; i
طَمَاطِم ; tamâtım ; domates ; tomato ; i
بَصَل ; basal ; soğan ; onion ; i
بَطَاطِس ; batâtıs ; patates ; potatoes ; i
سُكَّر ; sukker ; şeker ; sugar ; i
مِلْح ; milh ; tuz ; salt ; i
زَيْت ; zeyt ; yağ ; oil ; i
زَيْتُون ; zeytûn ; zeytin ; olives ; i
عَسَل ; ‘asel ; bal ; honey ; i
حَلْوَى ; halvâ ; tatlı ; sweets ; i
فُطُور ; futûr ; kahvaltı ; breakfast ; i
غَدَاء ; ğadâ' ; öğle yemeği ; lunch ; i
عَشَاء ; ‘aşâ' ; akşam yemeği ; dinner ; i

# Yerler
مَدْرَسَة ; medrese ; okul ; school ; i
جَامِعَة ; câmi‘a ; üniversite ; university ; i
مَسْجِد ; mescid ; mescit, cami ; mosque ; i
جَامِع ; câmi‘ ; cami ; mosque ; i
سُوق ; sûk ; çarşı, pazar ; market ; i
مَطْعَم ; mat‘am ; lokanta, restoran ; restaurant ; i
مَقْهًى ; makhâ ; kahvehane, kafe ; café ; i
فُنْدُق ; funduk ; otel ; hotel ; i
بَنْك ; bank ; banka ; bank ; i
صَيْدَلِيَّة ; saydeliyye ; eczane ; pharmacy ; i
مَكْتَبَة ; mektebe ; kütüphane, kitapçı ; library, bookstore ; i
مَتْجَر ; metcer ; mağaza, dükkân ; store ; i
دُكَّان ; dukkân ; dükkân ; shop ; i
مَحَطَّة ; mahatta ; istasyon, durak ; station ; i
طَرِيق ; tarîk ; yol ; road, way ; i
مَدِينَة ; medîne ; şehir ; city ; i
قَرْيَة ; karye ; köy ; village ; i
دَوْلَة ; devle ; devlet, ülke ; state, country ; i
وَطَن ; vatan ; vatan ; homeland ; i
بَحْر ; bahr ; deniz ; sea ; i
نَهْر ; nehr ; nehir ; river ; i
جَبَل ; cebel ; dağ ; mountain ; i
مَلْعَب ; mel‘ab ; oyun alanı, stadyum ; playground, stadium ; i
مَتْحَف ; methaf ; müze ; museum ; i
مَصْنَع ; masna‘ ; fabrika ; factory ; i
مَزْرَعَة ; mezra‘a ; çiftlik ; farm ; i
مَكَان ; mekân ; yer, mekân ; place ; i

# Vücut
رَأْس ; re's ; baş, kafa ; head ; i
وَجْه ; vech ; yüz ; face ; i
عَيْن ; ‘ayn ; göz ; eye ; i
أُذُن ; uzun ; kulak ; ear ; i
أَنْف ; enf ; burun ; nose ; i
فَم ; fem ; ağız ; mouth ; i
سِنّ ; sinn ; diş, yaş ; tooth, age ; i
يَد ; yed ; el ; hand ; i
رِجْل ; ricl ; ayak, bacak ; foot, leg ; i
قَلْب ; kalb ; kalp ; heart ; i
شَعْر ; şa‘r ; saç ; hair ; i
بَطْن ; batn ; karın ; belly ; i
ظَهْر ; zahr ; sırt ; back ; i
إِصْبَع ; isba‘ ; parmak ; finger ; i
لِسَان ; lisân ; dil (organ, lisan) ; tongue, language ; i

# İnsanlar ve genel isimler
إِنْسَان ; insân ; insan ; human ; i
نَاس ; nâs ; insanlar ; people ; i
وَلَد ; veled ; çocuk, oğlan ; boy, child ; i
بِنْت ; bint ; kız ; girl ; i
طِفْل ; tıfl ; çocuk, bebek ; child ; i
شَابّ ; şâbb ; genç ; young man ; i
صَدِيق ; sadîk ; arkadaş, dost ; friend ; i
جَار ; câr ; komşu ; neighbor ; i
ضَيْف ; dayf ; misafir ; guest ; i
لُغَة ; luğa ; dil, lisan ; language ; i
كَلِمَة ; kelime ; kelime ; word ; i
سُؤَال ; su'âl ; soru ; question ; i
جَوَاب ; cevâb ; cevap ; answer ; i
مُشْكِلَة ; muşkila ; sorun, problem ; problem ; i
فِكْرَة ; fikra ; fikir ; idea ; i
خَبَر ; haber ; haber ; news ; i
حَيَاة ; hayât ; hayat ; life ; i
عَالَم ; ‘âlem ; dünya, âlem ; world ; i
مَال ; mâl ; para, mal ; money, wealth ; i
فُلُوس ; fulûs ; para ; money ; i
نُقُود ; nukûd ; para ; money ; i
عَمَل ; ‘amel ; iş, çalışma ; work ; i
شُغْل ; şuğl ; iş, meşguliyet ; work ; i
عُنْوَان ; ‘unvân ; adres, başlık ; address, title ; i
اسْم ; ism ; isim, ad ; name ; i
وَقْت ; vakt ; vakit, zaman ; time ; i
يَوْم ; yevm ; gün ; day ; i
لَيْلَة ; leyle ; gece ; night ; i
أُسْبُوع ; usbû‘ ; hafta ; week ; i
شَهْر ; şehr ; ay ; month ; i
سَنَة ; sene ; yıl ; year ; i
دَقِيقَة ; dakîka ; dakika ; minute ; i
صَبَاح ; sabâh ; sabah ; morning ; i
مَسَاء ; mesâ' ; akşam ; evening ; i
الْآنَ ; el-âne ; şimdi ; now ; zf
الْيَوْمَ ; el-yevme ; bugün ; today ; zf
غَدًا ; ğaden ; yarın ; tomorrow ; zf
دَائِمًا ; dâimen ; her zaman ; always ; zf
أَبَدًا ; ebeden ; asla, hiç ; never ; zf
قَرِيبًا ; karîben ; yakında ; soon ; zf
جِدًّا ; ciddan ; çok ; very ; zf
كَثِيرًا ; kesîran ; çok, sık sık ; a lot ; zf
مَعًا ; me‘an ; birlikte ; together ; zf
كُلّ ; kull ; her, bütün ; every, all ; i
شَيْء ; şey' ; şey ; thing ; i
سَيَّارَة ; seyyâra ; araba ; car ; i
نُقْطَة ; nukta ; nokta ; point ; i
بَاص ; bâs ; otobüs ; bus ; i

# Sıfatlar
كَبِير ; kebîr ; büyük ; big ; s
صَغِير ; sağîr ; küçük ; small ; s
طَوِيل ; tavîl ; uzun ; long, tall ; s
قَصِير ; kasîr ; kısa ; short ; s
جَمِيل ; cemîl ; güzel ; beautiful ; s
قَبِيح ; kabîh ; çirkin ; ugly ; s
سَهْل ; sehl ; kolay ; easy ; s
صَعْب ; sa‘b ; zor ; difficult ; s
حَارّ ; hârr ; sıcak ; hot ; s
بَارِد ; bârid ; soğuk ; cold ; s
دَافِئ ; dâfi' ; ılık ; warm ; s
كَثِير ; kesîr ; çok ; many ; s
سَعِيد ; se‘îd ; mutlu ; happy ; s
حَزِين ; hazîn ; üzgün ; sad ; s
غَنِيّ ; ğanî ; zengin ; rich ; s
فَقِير ; fakîr ; fakir ; poor ; s
قَوِيّ ; kavî ; güçlü ; strong ; s
ضَعِيف ; da‘îf ; zayıf ; weak ; s
قَرِيب ; karîb ; yakın ; near ; s
بَعِيد ; ba‘îd ; uzak ; far ; s
نَظِيف ; nazîf ; temiz ; clean ; s
وَسِخ ; vesih ; kirli ; dirty ; s
ثَقِيل ; sekîl ; ağır ; heavy ; s
خَفِيف ; hafîf ; hafif ; light ; s
غَالٍ ; ğâlî ; pahalı ; expensive ; s ; v=gali
رَخِيص ; rahîs ; ucuz ; cheap ; s
مَفْتُوح ; meftûh ; açık ; open ; s
مَشْغُول ; meşğûl ; meşgul ; busy ; s
فَارِغ ; fâriğ ; boş ; empty ; s
مُمْتَلِئ ; mumteli' ; dolu ; full ; s
جَائِع ; câi‘ ; aç ; hungry ; s
عَطْشَان ; ‘atşân ; susamış ; thirsty ; s
شَبْعَان ; şeb‘ân ; tok ; full (not hungry) ; s
مَرِيض ; merîd ; hasta ; sick ; s
نَشِيط ; neşît ; çalışkan, hareketli ; active ; s
كَسْلَان ; keslân ; tembel ; lazy ; s
ذَكِيّ ; zekî ; zeki, akıllı ; smart ; s
مُجْتَهِد ; muctehid ; çalışkan ; hardworking ; s
لَطِيف ; latîf ; nazik, hoş ; kind, nice ; s
مُهِمّ ; muhimm ; önemli ; important ; s
صَحِيح ; sahîh ; doğru ; correct ; s
خَطَأ ; hata' ; hata, yanlış ; mistake, wrong ; i
جَاهِز ; câhiz ; hazır ; ready ; s
مَسْرُور ; mesrûr ; sevinçli, memnun ; glad ; s
غَاضِب ; ğâdib ; kızgın ; angry ; s
هَادِئ ; hâdi' ; sakin ; calm ; s
وَاسِع ; vâsi‘ ; geniş ; wide ; s
ضَيِّق ; dayyik ; dar ; narrow ; s
حُلْو ; hulv ; tatlı ; sweet ; s
مُرّ ; murr ; acı ; bitter ; s
مَالِح ; mâlih ; tuzlu ; salty ; s
لَذِيذ ; lezîz ; lezzetli ; delicious ; s
مَشْهُور ; meşhûr ; meşhur, ünlü ; famous ; s
أَوَّل ; evvel ; ilk, birinci ; first ; s
آخِر ; âhir ; son ; last ; s
صَادِق ; sâdık ; doğru sözlü ; truthful ; s
كَاذِب ; kâzib ; yalancı ; liar ; s
شُجَاع ; şucâ‘ ; cesur ; brave ; s
كَرِيم ; kerîm ; cömert ; generous ; s
بَخِيل ; bahîl ; cimri ; stingy ; s
مُسْتَعِدّ ; musta‘idd ; hazır, istekli ; ready, willing ; s
جَيِّد ; ceyyid ; iyi ; good ; s
سَيِّئ ; seyyi' ; kötü ; bad ; s
عَظِيم ; ‘azîm ; büyük, muhteşem ; great ; s
مُخْتَلِف ; muhtelif ; farklı ; different ; s
مُشَابِه ; muşâbih ; benzer ; similar ; s
وَحِيد ; vahîd ; yalnız, tek ; alone ; s

# Sık kullanılan fiiller (mazi, yani geçmiş zaman: "o yaptı")
كَتَبَ ; ketebe ; yazdı ; he wrote ; f ; mu=يَكْتُبُ/yektubu
قَرَأَ ; karae ; okudu ; he read ; f ; mu=يَقْرَأُ/yakrau
ذَهَبَ ; zehebe ; gitti ; he went ; f ; mu=يَذْهَبُ/yezhebu
جَاءَ ; câe ; geldi ; he came ; f ; mu=يَجِيءُ/yecîu
رَجَعَ ; race‘a ; döndü ; he returned ; f ; mu=يَرْجِعُ/yerci‘u
دَخَلَ ; dehale ; girdi ; he entered ; f ; mu=يَدْخُلُ/yedhulu
خَرَجَ ; harace ; çıktı ; he went out ; f ; mu=يَخْرُجُ/yahrucu
جَلَسَ ; celese ; oturdu ; he sat ; f ; mu=يَجْلِسُ/yeclisu
قَامَ ; kâme ; kalktı, ayağa kalktı ; he stood up ; f ; mu=يَقُومُ/yekûmu
نَامَ ; nâme ; uyudu ; he slept ; f ; mu=يَنَامُ/yenâmu
أَكَلَ ; ekele ; yedi ; he ate ; f ; mu=يَأْكُلُ/ye'kulu
شَرِبَ ; şeribe ; içti ; he drank ; f ; mu=يَشْرَبُ/yeşrabu
فَتَحَ ; fetaha ; açtı ; he opened ; f ; mu=يَفْتَحُ/yeftahu
أَغْلَقَ ; ağlaka ; kapattı ; he closed ; f ; mu=يُغْلِقُ/yuğliku
سَمِعَ ; semi‘a ; duydu ; he heard ; f ; mu=يَسْمَعُ/yesme‘u
رَأَى ; raâ ; gördü ; he saw ; f ; mu=يَرَى/yerâ
نَظَرَ ; nazara ; baktı ; he looked ; f ; mu=يَنْظُرُ/yenzuru
قَالَ ; kâle ; dedi, söyledi ; he said ; f ; mu=يَقُولُ/yekûlu
تَكَلَّمَ ; tekelleme ; konuştu ; he spoke ; f ; mu=يَتَكَلَّمُ/yetekellemu
سَأَلَ ; seele ; sordu ; he asked ; f ; mu=يَسْأَلُ/yes'elu
أَجَابَ ; ecâbe ; cevap verdi ; he answered ; f ; mu=يُجِيبُ/yucîbu
عَرَفَ ; ‘arafe ; bildi, tanıdı ; he knew ; f ; mu=يَعْرِفُ/ya‘rifu
عَلِمَ ; ‘alime ; bildi, öğrendi ; he knew ; f ; mu=يَعْلَمُ/ya‘lemu
فَهِمَ ; fehime ; anladı ; he understood ; f ; mu=يَفْهَمُ/yefhemu
دَرَسَ ; derese ; ders çalıştı, okudu ; he studied ; f ; mu=يَدْرُسُ/yedrusu
تَعَلَّمَ ; te‘alleme ; öğrendi ; he learned ; f ; mu=يَتَعَلَّمُ/yete‘allemu
عَلَّمَ ; ‘alleme ; öğretti ; he taught ; f ; mu=يُعَلِّمُ/yu‘allimu
عَمِلَ ; ‘amile ; çalıştı, yaptı ; he worked ; f ; mu=يَعْمَلُ/ya‘melu
فَعَلَ ; fe‘ale ; yaptı ; he did ; f ; mu=يَفْعَلُ/yef‘alu
لَعِبَ ; le‘ibe ; oynadı ; he played ; f ; mu=يَلْعَبُ/yel‘abu
مَشَى ; meşâ ; yürüdü ; he walked ; f ; mu=يَمْشِي/yemşî
رَكِبَ ; rekibe ; bindi ; he rode ; f ; mu=يَرْكَبُ/yerkebu
سَافَرَ ; sâfera ; yolculuk yaptı ; he traveled ; f ; mu=يُسَافِرُ/yusâfiru
أَخَذَ ; ehaze ; aldı ; he took ; f ; mu=يَأْخُذُ/ye'huzu
أَعْطَى ; a‘tâ ; verdi ; he gave ; f ; mu=يُعْطِي/yu‘tî
اِشْتَرَى ; iştera ; satın aldı ; he bought ; f ; mu=يَشْتَرِي/yeşterî
بَاعَ ; bâ‘a ; sattı ; he sold ; f ; mu=يَبِيعُ/yebî‘u
دَفَعَ ; defe‘a ; ödedi, itti ; he paid, pushed ; f ; mu=يَدْفَعُ/yedfe‘u
أَرَادَ ; erâde ; istedi ; he wanted ; f ; mu=يُرِيدُ/yurîdu
أَحَبَّ ; ehabbe ; sevdi ; he loved ; f ; mu=يُحِبُّ/yuhibbu
كَرِهَ ; kerihe ; nefret etti, sevmedi ; he hated ; f ; mu=يَكْرَهُ/yekrahu
اِسْتَطَاعَ ; istatâ‘a ; -ebildi, gücü yetti ; he was able ; f ; mu=يَسْتَطِيعُ/yestatî‘u
بَدَأَ ; bedee ; başladı ; he began ; f ; mu=يَبْدَأُ/yebdeu
اِنْتَهَى ; intehâ ; bitti, sona erdi ; it ended ; f ; mu=يَنْتَهِي/yentehî
سَكَنَ ; sekene ; oturdu (ikamet etti) ; he lived (resided) ; f ; mu=يَسْكُنُ/yeskunu
عَاشَ ; ‘âşe ; yaşadı ; he lived ; f ; mu=يَعِيشُ/ye‘îşu
مَاتَ ; mâte ; öldü ; he died ; f ; mu=يَمُوتُ/yemûtu
ضَحِكَ ; dahike ; güldü ; he laughed ; f ; mu=يَضْحَكُ/yadheku
بَكَى ; bekâ ; ağladı ; he cried ; f ; mu=يَبْكِي/yebkî
غَسَلَ ; ğasele ; yıkadı ; he washed ; f ; mu=يَغْسِلُ/yağsilu
لَبِسَ ; lebise ; giydi ; he wore ; f ; mu=يَلْبَسُ/yelbesu
طَبَخَ ; tabaha ; yemek pişirdi ; he cooked ; f ; mu=يَطْبُخُ/yatbuhu
سَاعَدَ ; sâ‘ade ; yardım etti ; he helped ; f ; mu=يُسَاعِدُ/yusâ‘idu
اِنْتَظَرَ ; intezara ; bekledi ; he waited ; f ; mu=يَنْتَظِرُ/yentaziru
بَحَثَ ; bahase ; aradı (bir şeyi) ; he searched ; f ; mu=يَبْحَثُ/yebhasu
وَجَدَ ; vecede ; buldu ; he found ; f ; mu=يَجِدُ/yecidu
نَسِيَ ; nesiye ; unuttu ; he forgot ; f ; mu=يَنْسَى/yensâ
تَذَكَّرَ ; tezekkera ; hatırladı ; he remembered ; f ; mu=يَتَذَكَّرُ/yetezekkeru
حَمَلَ ; hamele ; taşıdı ; he carried ; f ; mu=يَحْمِلُ/yahmilu
وَضَعَ ; veda‘a ; koydu ; he put ; f ; mu=يَضَعُ/yeda‘u
أَرْسَلَ ; ersele ; gönderdi ; he sent ; f ; mu=يُرْسِلُ/yursilu
اِتَّصَلَ ; ittasale ; aradı (telefonla), bağlandı ; he called ; f ; mu=يَتَّصِلُ/yettasılu
اِسْتَخْدَمَ ; istahdeme ; kullandı ; he used ; f ; mu=يَسْتَخْدِمُ/yestahdimu
جَرَى ; cerâ ; koştu, aktı ; he ran ; f ; mu=يَجْرِي/yecrî
سَبَحَ ; sebeha ; yüzdü ; he swam ; f ; mu=يَسْبَحُ/yesbehu
صَلَّى ; sallâ ; namaz kıldı ; he prayed ; f ; mu=يُصَلِّي/yusallî
صَامَ ; sâme ; oruç tuttu ; he fasted ; f ; mu=يَصُومُ/yesûmu
شَكَرَ ; şekera ; teşekkür etti ; he thanked ; f ; mu=يَشْكُرُ/yeşkuru
كَانَ ; kâne ; idi, oldu ; he was ; f ; mu=يَكُونُ/yekûnu
صَارَ ; sâra ; oldu, haline geldi ; he became ; f ; mu=يَصِيرُ/yesîru
أَصْبَحَ ; asbaha ; oldu, sabahladı ; he became ; f ; mu=يُصْبِحُ/yusbihu
ظَنَّ ; zanne ; sandı, zannetti ; he thought ; f ; mu=يَظُنُّ/yezunnu
حَاوَلَ ; hâvele ; denedi ; he tried ; f ; mu=يُحَاوِلُ/yuhâvilu
اِسْتَيْقَظَ ; isteykaza ; uyandı ; he woke up ; f ; mu=يَسْتَيْقِظُ/yesteykızu
نَزَلَ ; nezele ; indi ; he got down ; f ; mu=يَنْزِلُ/yenzilu
صَعِدَ ; sa‘ide ; çıktı (yukarı) ; he went up ; f ; mu=يَصْعَدُ/yas‘adu
قَطَعَ ; kata‘a ; kesti ; he cut ; f ; mu=يَقْطَعُ/yakta‘u
رَسَمَ ; reseme ; çizdi, resim yaptı ; he drew ; f ; mu=يَرْسُمُ/yersumu
غَنَّى ; ğannâ ; şarkı söyledi ; he sang ; f ; mu=يُغَنِّي/yuğannî
اِسْتَمَعَ ; istema‘a ; dinledi ; he listened ; f ; mu=يَسْتَمِعُ/yestemi‘u
شَاهَدَ ; şâhede ; izledi, seyretti ; he watched ; f ; mu=يُشَاهِدُ/yuşâhidu
زَارَ ; zâra ; ziyaret etti ; he visited ; f ; mu=يَزُورُ/yezûru
سَكَتَ ; sekete ; sustu ; he was silent ; f ; mu=يَسْكُتُ/yeskutu
فَكَّرَ ; fekkera ; düşündü ; he thought ; f ; mu=يُفَكِّرُ/yufekkiru
أَحْضَرَ ; ahdara ; getirdi ; he brought ; f ; mu=يُحْضِرُ/yuhdiru
بَنَى ; benâ ; inşa etti ; he built ; f ; mu=يَبْنِي/yebnî
سَاقَ ; sâka ; sürdü (araba) ; he drove ; f ; mu=يَسُوقُ/yesûku
حَفِظَ ; hafiza ; ezberledi, korudu ; he memorized ; f ; mu=يَحْفَظُ/yahfazu
تَرَكَ ; tereke ; bıraktı ; he left ; f ; mu=يَتْرُكُ/yetruku
وَقَفَ ; vekafe ; durdu ; he stopped ; f ; mu=يَقِفُ/yekıfu
أَمْكَنَ ; emkene ; mümkün oldu ; it was possible ; f ; mu=يُمْكِنُ/yumkinu
اِحْتَاجَ ; ihtâce ; ihtiyaç duydu ; he needed ; f ; mu=يَحْتَاجُ/yehtâcu

# Hayvanlar
حَيَوَان ; hayevân ; hayvan ; animal ; i
قِطّ ; kıtt ; kedi ; cat ; i
كَلْب ; kelb ; köpek ; dog ; i
حِصَان ; hısân ; at ; horse ; i
بَقَرَة ; bakara ; inek ; cow ; i
خَرُوف ; harûf ; koyun, kuzu ; sheep ; i
مَاعِز ; mâ‘iz ; keçi ; goat ; i
جَمَل ; cemel ; deve ; camel ; i
حِمَار ; himâr ; eşek ; donkey ; i
أَسَد ; esed ; aslan ; lion ; i
نَمِر ; nemir ; kaplan ; tiger ; i
ذِئْب ; zi'b ; kurt ; wolf ; i
ثَعْلَب ; sa‘leb ; tilki ; fox ; i
دُبّ ; dubb ; ayı ; bear ; i
فِيل ; fîl ; fil ; elephant ; i
قِرْد ; kırd ; maymun ; monkey ; i
أَرْنَب ; erneb ; tavşan ; rabbit ; i
فَأْر ; fe'r ; fare ; mouse ; i
طَائِر ; tâir ; kuş ; bird ; i
عُصْفُور ; ‘usfûr ; serçe, küçük kuş ; sparrow ; i
حَمَامَة ; hamâme ; güvercin ; pigeon ; i
دِيك ; dîk ; horoz ; rooster ; i
بَطَّة ; batta ; ördek ; duck ; i
نَحْلَة ; nahle ; arı ; bee ; i
نَمْلَة ; nemle ; karınca ; ant ; i
فَرَاشَة ; ferâşe ; kelebek ; butterfly ; i
ذُبَابَة ; zubâbe ; sinek ; fly ; i
ثُعْبَان ; su‘bân ; yılan ; snake ; i
سُلَحْفَاة ; sulahfât ; kaplumbağa ; turtle ; i
ضِفْدَع ; dıfda‘ ; kurbağa ; frog ; i

# Giyim
مَلَابِس ; melâbis ; giysiler, kıyafet ; clothes ; i
ثَوْب ; sevb ; elbise, uzun entari ; garment, robe ; i
فُسْتَان ; fustân ; kadın elbisesi ; dress ; i
بِنْطَال ; bintâl ; pantolon ; trousers ; i
تَنُّورَة ; tennûra ; etek ; skirt ; i
مِعْطَف ; mi‘taf ; palto, mont ; coat ; i
سُتْرَة ; sutra ; ceket ; jacket ; i
حِذَاء ; hızâ' ; ayakkabı ; shoe ; i
جَوْرَب ; cevreb ; çorap ; sock ; i
قُبَّعَة ; kubba‘a ; şapka ; hat ; i
حِجَاب ; hicâb ; başörtüsü ; headscarf ; i
نَظَّارَة ; nazzâra ; gözlük ; glasses ; i
خَاتَم ; hâtem ; yüzük ; ring ; i
حِزَام ; hızâm ; kemer ; belt ; i
جَيْب ; ceyb ; cep ; pocket ; i
مَحْفَظَة ; mahfaza ; cüzdan ; wallet ; i

# Hava ve doğa
طَقْس ; taks ; hava durumu ; weather ; i
جَوّ ; cevv ; hava ; weather, air ; i
هَوَاء ; hevâ' ; hava (soluduğumuz) ; air ; i
مَطَر ; matar ; yağmur ; rain ; i
ثَلْج ; selc ; kar, buz ; snow, ice ; i
رِيح ; rîh ; rüzgâr ; wind ; i
سَحَاب ; sehâb ; bulut ; clouds ; i
غَيْمَة ; ğayme ; bulut ; cloud ; i
نَجْم ; necm ; yıldız ; star ; i
نَار ; nâr ; ateş ; fire ; i
شَجَرَة ; şecera ; ağaç ; tree ; i
وَرْدَة ; verde ; gül, çiçek ; rose ; i
زَهْرَة ; zehra ; çiçek ; flower ; i
عُشْب ; ‘uşb ; çimen, ot ; grass ; i
حَجَر ; hacer ; taş ; stone ; i
رَمْل ; reml ; kum ; sand ; i
تُرَاب ; turâb ; toprak ; soil ; i
بُحَيْرَة ; buhayra ; göl ; lake ; i
غَابَة ; ğâbe ; orman ; forest ; i
صَحْرَاء ; sahrâ' ; çöl ; desert ; i
جَزِيرَة ; cezîra ; ada ; island ; i
شَاطِئ ; şâti' ; sahil, kıyı ; beach ; i
فَصْل ; fasl ; mevsim, sınıf, bölüm ; season, class, chapter ; i
صَيْف ; sayf ; yaz ; summer ; i
شِتَاء ; şitâ' ; kış ; winter ; i
رَبِيع ; rabî‘ ; ilkbahar ; spring ; i
خَرِيف ; harîf ; sonbahar ; autumn ; i
مُشْمِس ; muşmis ; güneşli ; sunny ; s
مُمْطِر ; mumtır ; yağmurlu ; rainy ; s
دَرَجَة الْحَرَارَةِ ; derecetu'l-harâra ; sıcaklık (derece) ; temperature ; i

# Okul ve sınıf
فَصْل دِرَاسِيّ ; fasl dirâsî ; sınıf, dönem ; classroom, semester ; i
سَبُّورَة ; sebbûra ; yazı tahtası ; blackboard ; i
طَبَاشِير ; tabâşîr ; tebeşir ; chalk ; i
مِمْسَحَة ; mimseha ; silgi ; eraser ; i
مِسْطَرَة ; mistara ; cetvel ; ruler ; i
قَلَم رَصَاص ; kalem rasâs ; kurşun kalem ; pencil ; i
مِقْلَمَة ; miklema ; kalemlik ; pencil case ; i
وَاجِب ; vâcib ; ödev ; homework ; i
اِمْتِحَان ; imtihân ; sınav ; exam ; i
دَرَجَة ; derece ; not, derece ; grade, degree ; i
دِرَاسَة ; dirâse ; okuma, öğrenim ; study ; i
عِلْم ; ‘ilm ; ilim, bilgi ; knowledge, science ; i
مُدِيرُ الْمَدْرَسَةِ ; mudîru'l-medrese ; okul müdürü ; principal ; i
زَمِيل ; zemîl ; arkadaş (sınıf, iş) ; classmate, colleague ; i
قَامُوس ; kâmûs ; sözlük ; dictionary ; i
قِصَّة ; kıssa ; hikâye ; story ; i
مَعْنَى ; ma‘nâ ; anlam ; meaning ; i
تَرْجَمَة ; tercema ; çeviri ; translation ; i
عَرَبِيّ ; ‘arabî ; Arap, Arapça ; Arab, Arabic ; s
اللُّغَة الْعَرَبِيَّة ; el-luğatu'l-‘arabiyye ; Arapça (dil) ; the Arabic language ; i
تُرْكِيّ ; turkî ; Türk ; Turkish ; s
تُرْكِيَا ; turkiyâ ; Türkiye ; Turkey ; i
إِنْجِلِيزِيّ ; incilîzî ; İngiliz, İngilizce ; English ; s

# Spor ve boş zaman
رِيَاضَة ; riyâda ; spor ; sport ; i
كُرَة ; kura ; top ; ball ; i
كُرَةُ الْقَدَمِ ; kuratu'l-kadem ; futbol ; football ; i
مُبَارَاة ; mubârât ; maç ; match ; i
فَرِيق ; ferîk ; takım ; team ; i
سِبَاحَة ; sibâha ; yüzme ; swimming ; i
هِوَايَة ; hivâye ; hobi ; hobby ; i
لُعْبَة ; lu‘be ; oyun, oyuncak ; game, toy ; i
فِيلْم ; film ; film ; film ; i
صُورَة ; sûra ; resim, fotoğraf ; picture ; i
مُوسِيقَى ; mûsîkâ ; müzik ; music ; i
أُغْنِيَة ; uğniye ; şarkı ; song ; i
عُطْلَة ; ‘utla ; tatil ; holiday ; i
نُزْهَة ; nuzha ; gezinti, piknik ; outing ; i
حَفْلَة ; hafle ; parti, tören ; party ; i
هَدِيَّة ; hediyye ; hediye ; gift ; i

# Duygular ve durumlar
حُبّ ; hubb ; sevgi, aşk ; love ; i
خَوْف ; havf ; korku ; fear ; i
فَرَح ; ferah ; sevinç ; joy ; i
حُزْن ; huzn ; hüzün ; sadness ; i
غَضَب ; ğadab ; öfke ; anger ; i
تَعَب ; ta‘ab ; yorgunluk ; tiredness ; i
صِحَّة ; sıhha ; sağlık ; health ; i
قَلِق ; kalik ; endişeli ; worried ; s
خَائِف ; hâif ; korkmuş ; afraid ; s
مُتَأَخِّر ; muteahhir ; geç kalmış, geç ; late ; s
مُبَكِّر ; mubekkir ; erken ; early ; s
مَشْغُولَة ; meşğûle ; meşgul (kadın) ; busy (f.) ; s
نَعْسَان ; na‘sân ; uykulu ; sleepy ; s
مُسْتَيْقِظ ; musteykız ; uyanık ; awake ; s
مُتَزَوِّج ; mutezevvic ; evli ; married ; s
أَعْزَب ; e‘zeb ; bekâr ; single ; s

# Alışveriş ve para
سِعْر ; si‘r ; fiyat ; price ; i
ثَمَن ; semen ; bedel, fiyat ; price ; i
دِينَار ; dînâr ; dinar ; dinar ; i
دِرْهَم ; dirhem ; dirhem ; dirham ; i
رِيَال ; riyâl ; riyal ; riyal ; i
لِيرَة ; lîra ; lira ; lira ; i
دُولَار ; dûlâr ; dolar ; dollar ; i
بِطَاقَة ; bitâka ; kart ; card ; i
فَاتُورَة ; fâtûra ; fatura ; bill ; i
تَخْفِيض ; tahfîd ; indirim ; discount ; i
كِيس ; kîs ; poşet, torba ; bag ; i
كِيلُو ; kîlû ; kilo ; kilo ; i
نِصْف ; nısf ; yarım ; half ; i
رُبْع ; rub‘ ; çeyrek ; quarter ; i
بِكَمْ هٰذَا ; bikem hâzâ ; bu kaça ; how much is this ; k
غَالٍ جِدًّا ; ğâlin ciddan ; çok pahalı ; very expensive ; k

# Sağlık
مَرَض ; merad ; hastalık ; illness ; i
دَوَاء ; devâ' ; ilaç ; medicine ; i
أَلَم ; elem ; ağrı, acı ; pain ; i
صُدَاع ; sudâ‘ ; baş ağrısı ; headache ; i
حُمَّى ; hummâ ; ateş (hastalık) ; fever ; i
زُكَام ; zukâm ; nezle ; cold (illness) ; i
سُعَال ; su‘âl ; öksürük ; cough ; i
جُرْح ; curh ; yara ; wound ; i
عِيَادَة ; ‘iyâde ; klinik, muayenehane ; clinic ; i
إِسْعَاف ; is‘âf ; ambulans, ilk yardım ; ambulance ; i
مَوْعِد ; mev‘id ; randevu ; appointment ; i
أَشْعُرُ بِأَلَمٍ ; eş‘uru bi-elem ; ağrım var ; I feel pain ; k

# Sayılar (derslerde olmayanlar)
أَحَدَ عَشَرَ ; ehade ‘aşere ; on bir ; eleven ; i
اِثْنَا عَشَرَ ; isnâ ‘aşere ; on iki ; twelve ; i
ثَلَاثُونَ ; selâsûn ; otuz ; thirty ; i
أَرْبَعُونَ ; erba‘ûn ; kırk ; forty ; i
سِتُّونَ ; sittûn ; altmış ; sixty ; i
سَبْعُونَ ; seb‘ûn ; yetmiş ; seventy ; i
ثَمَانُونَ ; semânûn ; seksen ; eighty ; i
تِسْعُونَ ; tis‘ûn ; doksan ; ninety ; i
مِلْيُون ; milyûn ; milyon ; million ; i
عَدَد ; ‘aded ; sayı, adet ; number ; i
مَرَّة ; merra ; kere, defa ; time (occurrence) ; i

# Günlük kalıplar
لَا أَفْهَمُ ; lâ efhemu ; anlamıyorum ; I don't understand ; k
لَا أَعْرِفُ ; lâ a‘rifu ; bilmiyorum ; I don't know ; k
أَعِدْ مِنْ فَضْلِكَ ; e‘id min fadlike ; lütfen tekrar et ; repeat please ; k
تَكَلَّمْ بِبُطْءٍ ; tekellem bi-but' ; yavaş konuş ; speak slowly ; k
أَيْنَ الْحَمَّامُ ; eyne'l-hammâm ; tuvalet nerede ; where is the bathroom ; k
كَمِ السَّاعَةُ ; kemi's-sâ‘a ; saat kaç ; what time is it ; k
أَنَا مِنْ تُرْكِيَا ; ene min turkiyâ ; Türkiye'denim ; I am from Turkey ; k
أَنَا طَالِبٌ ; ene tâlibun ; ben öğrenciyim ; I am a student ; k
أَتَكَلَّمُ الْعَرَبِيَّةَ قَلِيلًا ; etekellemu'l-‘arabiyye kalîlen ; biraz Arapça konuşuyorum ; I speak a little Arabic ; k
هَلْ تَتَكَلَّمُ الْعَرَبِيَّةَ ; hel tetekellemu'l-‘arabiyye ; Arapça konuşuyor musun ; do you speak Arabic ; k
مَاذَا تُرِيدُ ; mâzâ turîd ; ne istiyorsun ; what do you want ; k
أُرِيدُ ; urîdu ; istiyorum ; I want ; f ; n=Mazisi: أَرَادَ (erâde) istedi.
أُحِبُّ ; uhibbu ; seviyorum ; I love, I like ; f ; n=Mazisi: أَحَبَّ (ehabbe) sevdi.
عِنْدِي سُؤَالٌ ; ‘indî su'âl ; bir sorum var ; I have a question ; k
مَا الْمُشْكِلَةُ ; me'l-muşkila ; sorun ne ; what is the problem ; k
لَا مُشْكِلَةَ ; lâ muşkilete ; sorun yok ; no problem ; k
طَبْعًا ; tab‘an ; tabii, elbette ; of course ; zf
رُبَّمَا ; rubbemâ ; belki ; maybe ; zf
بِالضَّبْطِ ; bi'd-dabt ; tam olarak, aynen ; exactly ; zf
تَقْرِيبًا ; takrîben ; yaklaşık ; approximately ; zf
فَوْرًا ; fevran ; hemen ; immediately ; zf
بَعْدَ قَلِيلٍ ; ba‘de kalîl ; birazdan ; in a little while ; zf
أَخِيرًا ; ehîran ; sonunda ; finally ; zf
مَثَلًا ; mesela ; mesela, örneğin ; for example ; zf
لِلْأَسَفِ ; li'l-esef ; maalesef ; unfortunately ; zf
بِسُرْعَةٍ ; bi-sur‘a ; hızlıca ; quickly ; zf
بِبُطْءٍ ; bi-but' ; yavaşça ; slowly ; zf

# Daha fazla sık fiil
نَظَّفَ ; nazzafa ; temizledi ; he cleaned ; f ; mu=يُنَظِّفُ/yunazzıfu
رَتَّبَ ; retteba ; düzenledi, topladı ; he arranged ; f ; mu=يُرَتِّبُ/yurettibu
سَمَحَ ; semeha ; izin verdi ; he allowed ; f ; mu=يَسْمَحُ/yesmehu
قَبِلَ ; kabile ; kabul etti ; he accepted ; f ; mu=يَقْبَلُ/yakbelu
رَفَضَ ; rafada ; reddetti ; he refused ; f ; mu=يَرْفُضُ/yarfudu
طَارَ ; târa ; uçtu ; it flew ; f ; mu=يَطِيرُ/yetîru
ضَاعَ ; dâ‘a ; kayboldu ; it got lost ; f ; mu=يَضِيعُ/yedî‘u
خَافَ ; hâfe ; korktu ; he feared ; f ; mu=يَخَافُ/yehâfu
اِبْتَسَمَ ; ibtesame ; gülümsedi ; he smiled ; f ; mu=يَبْتَسِمُ/yebtesimu
عَادَ ; ‘âde ; döndü ; he returned ; f ; mu=يَعُودُ/ye‘ûdu
مَرَّ ; merra ; geçti, uğradı ; he passed ; f ; mu=يَمُرُّ/yemurru
نَجَحَ ; necaha ; başardı, kazandı (sınav) ; he succeeded ; f ; mu=يَنْجَحُ/yencehu
فَازَ ; fâze ; kazandı (yarış) ; he won ; f ; mu=يَفُوزُ/yefûzu
خَسِرَ ; hasira ; kaybetti ; he lost ; f ; mu=يَخْسَرُ/yahseru
اِخْتَارَ ; ihtâra ; seçti ; he chose ; f ; mu=يَخْتَارُ/yahtâru
سَقَطَ ; sekata ; düştü ; he fell ; f ; mu=يَسْقُطُ/yeskutu
لَمَسَ ; lemese ; dokundu ; he touched ; f ; mu=يَلْمِسُ/yelmisu
ذَاقَ ; zâka ; tattı ; he tasted ; f ; mu=يَذُوقُ/yezûku
شَعَرَ ; şe‘ara ; hissetti ; he felt ; f ; mu=يَشْعُرُ/yeş‘uru
تَعِبَ ; te‘ibe ; yoruldu ; he got tired ; f ; mu=يَتْعَبُ/yet‘abu
مَرِضَ ; meride ; hastalandı ; he got sick ; f ; mu=يَمْرَضُ/yemradu
اِسْتَرَاحَ ; isterâha ; dinlendi ; he rested ; f ; mu=يَسْتَرِيحُ/yesterîhu
اِحْتَفَلَ ; ihtefele ; kutladı ; he celebrated ; f ; mu=يَحْتَفِلُ/yehtefilu
رَكَضَ ; rakada ; koştu ; he ran ; f ; mu=يَرْكُضُ/yarkudu
قَفَزَ ; kafeze ; zıpladı ; he jumped ; f ; mu=يَقْفِزُ/yakfizu
جَمَعَ ; ceme‘a ; topladı ; he collected ; f ; mu=يَجْمَعُ/yecme‘u
فَرِحَ ; feriha ; sevindi ; he rejoiced ; f ; mu=يَفْرَحُ/yefrahu
غَضِبَ ; ğadibe ; kızdı ; he got angry ; f ; mu=يَغْضَبُ/yağdabu
صَدَّقَ ; saddaka ; inandı, doğruladı ; he believed ; f ; mu=يُصَدِّقُ/yusaddiku
كَذَبَ ; kezebe ; yalan söyledi ; he lied ; f ; mu=يَكْذِبُ/yekzibu
وَعَدَ ; ve‘ade ; söz verdi ; he promised ; f ; mu=يَعِدُ/ye‘idu
اِعْتَذَرَ ; i‘tezera ; özür diledi ; he apologized ; f ; mu=يَعْتَذِرُ/ya‘teziru
غَيَّرَ ; ğayyera ; değiştirdi ; he changed ; f ; mu=يُغَيِّرُ/yuğayyiru
أَصْلَحَ ; aslaha ; tamir etti, düzeltti ; he repaired ; f ; mu=يُصْلِحُ/yuslihu
كَسَرَ ; kesera ; kırdı ; he broke ; f ; mu=يَكْسِرُ/yeksiru
اِسْتَحَمَّ ; istehamme ; banyo yaptı, yıkandı ; he bathed ; f ; mu=يَسْتَحِمُّ/yestehımmu
تَوَضَّأَ ; tevadda'e ; abdest aldı ; he performed ablution ; f ; mu=يَتَوَضَّأُ/yetevadda'u
دَعَا ; de‘â ; dua etti, davet etti ; he prayed, invited ; f ; mu=يَدْعُو/yed‘û
اِتَّفَقَ ; ittefeka ; anlaştı ; he agreed ; f ; mu=يَتَّفِقُ/yettefiku
سَاعِدْنِي ; sâ‘idnî ; bana yardım et ; help me ; k
اِنْتَظِرْ ; intazır ; bekle ; wait ; f
اِجْلِسْ ; iclis ; otur ; sit ; f
قُمْ ; kum ; kalk ; stand up ; f
اِسْمَعْ ; isma‘ ; dinle ; listen ; f
اِقْرَأْ ; ikra' ; oku ; read ; f
اُكْتُبْ ; uktub ; yaz ; write ; f
اِذْهَبْ ; izheb ; git ; go ; f

# Tanışma (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 1. ders)
بِخَيْرٍ وَالْحَمْدُ لِلّٰهِ ; bi-hayrin ve'l-hamdu lillâh ; iyiyim, Allah'a şükür ; fine, praise be to God ; k
سَعِيدٌ بِلِقَائِكَ ; se‘îdun bi-likâike ; tanıştığıma memnun oldum ; nice to meet you ; k ; n=Kadın söylerken: سَعِيدَةٌ بِلِقَائِكَ (se‘îdetun bi-likâike).
وَأَنَا أَيْضًا ; ve ene eyden ; ben de ; me too ; k
أَهْلًا بِكُمْ ; ehlen bikum ; hoş geldiniz ; welcome (to you all) ; k ; n=Tek kişiye: أَهْلًا بِكَ (ehlen bike).
ضَمِير ; damîr ; zamir ; pronoun ; i ; n=Çoğulu: ضَمَائِر (damâir).
مُتَكَلِّم ; mutekellim ; konuşan, 1. şahıs (ben, biz) ; speaker, first person ; i
مُخَاطَب ; muhâtab ; muhatap, 2. şahıs (sen, siz) ; addressee, second person ; i
غَائِب ; ğâib ; orada olmayan, 3. şahıs (o, onlar) ; absent, third person ; i
طَبِيبَة ; tabîbe ; doktor (kadın) ; doctor (f.) ; i
مُعَلِّمَة ; mu‘allime ; öğretmen (kadın) ; teacher (f.) ; i ; n=Çoğulu: مُعَلِّمَات (mu‘allimât).
طَبَّاخَة ; tabbâha ; aşçı (kadın) ; cook (f.) ; i
طَالِبَة ; tâlibe ; öğrenci (kız) ; student (f.) ; i ; n=Çoğulu: طَالِبَات (tâlibât).
جَالِس ; câlis ; oturan, oturmuş ; sitting ; s ; n=İki kişi için: جَالِسَانِ (câlisâni).
تَرَى ; terâ ; görüyorsun ; you see ; f ; n=Mazisi: رَأَى (re'â) gördü. مَاذَا تَرَى: ne görüyorsun?
الْأُولَى ; el-ûlâ ; birinci (dişil) ; the first (f.) ; s ; n=Erkeği: الْأَوَّل (el-evvel).
الثَّانِيَة ; es-sâniye ; ikinci (dişil) ; the second (f.) ; s ; n=Erkeği: الثَّانِي (es-sânî).
الثَّالِثَة ; es-sâlise ; üçüncü (dişil) ; the third (f.) ; s ; n=Erkeği: الثَّالِث (es-sâlis).
لَاحِظْ ; lâhız ; dikkat et, gözle ; notice ; f ; n=Mazisi: لَاحَظَ (lâhaza) fark etti.
اِسْتَمِعْ وَاقْرَأْ ; istemi‘ ve'kra' ; dinle ve oku ; listen and read ; k
أَعِدِ الْحِوَارَ مَعَ زَمِيلِكَ ; e‘idi'l-hıvâre me‘a zemîlike ; diyaloğu arkadaşınla tekrarla ; repeat the dialogue with your classmate ; k
اُنْظُرْ إِلَى الصُّوَرِ وَأَجِبْ ; unzur ile's-suveri ve ecib ; resimlere bak ve cevap ver ; look at the pictures and answer ; k
اُكْتُبِ الضَّمِيرَ الْمُنَاسِبَ فِي الْفَرَاغِ ; uktubi'd-damîra'l-munâsibe fi'l-ferâğ ; boşluğa uygun zamiri yaz ; write the suitable pronoun in the blank ; k
اُكْتُبِ الْكَلِمَةَ الْمُنَاسِبَةَ فِي الْفَرَاغِ ; uktubi'l-kelimete'l-munâsibete fi'l-ferâğ ; boşluğa uygun kelimeyi yaz ; write the suitable word in the blank ; k
اِسْتَمِعْ وَلَاحِظِ الْفَرْقَ بَيْنَ الْكَلِمَاتِ ; istemi‘ ve lâhızi'l-farka beyne'l-kelimât ; dinle ve kelimeler arasındaki farka dikkat et ; listen and notice the difference between the words ; k
اُكْتُبْ مَا تَسْمَعُ ; uktub mâ tesme‘u ; duyduğunu yaz ; write what you hear ; k
اُكْتُبْ مَا يَأْتِي تَحْتَ الصُّورَةِ الْمُنَاسِبَةِ ; uktub mâ ye'tî tahte's-sûreti'l-munâsibe ; aşağıdakileri uygun resmin altına yaz ; write the following under the suitable picture ; k
التَّعَارُف ; et-te‘âruf ; tanışma ; getting acquainted ; i
الضَّمَائِرُ الْمُنْفَصِلَةُ ; ed-damâiru'l-munfasıla ; ayrı yazılan (munfasıl) zamirler ; separate pronouns ; k ; n=أَنَا، أَنْتَ، هُوَ gibi kelimeye bitişmeyen zamirler.
اِسْتَمِعْ ; istemi‘ ; dinle ; listen ; f ; n=Mazisi: اِسْتَمَعَ (istema‘a) dinledi.
أَعِدْ ; e‘id ; tekrarla, tekrar et ; repeat ; f ; n=Mazisi: أَعَادَ (e‘âde) tekrarladı.
حِوَار ; hıvâr ; diyalog, karşılıklı konuşma ; dialogue ; i
مُنَاسِب ; munâsib ; uygun ; suitable ; s
فَرَاغ ; ferâğ ; boşluk ; blank, space ; i
تَسْمَعُ ; tesme‘u ; duyuyorsun ; you hear ; f ; n=Mazisi: سَمِعَ (semi‘a) duydu.
يَأْتِي ; ye'tî ; geliyor ; he comes ; f ; n=Mazisi: أَتَى (etâ) geldi. مَا يَأْتِي: aşağıdakiler (sonra gelenler).
تَعْبِير ; ta‘bîr ; ifade, deyiş ; expression ; i ; n=Çoğulu: تَعْبِيرَات (ta‘bîrât). تَعْبِيرَاتُ الدَّرْسِ: dersin ifadeleri.

# Ülkeler ve diller (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 2. ders)
أَتَكَلَّمُ ; etekellemu ; konuşuyorum ; I speak ; f ; n=Mazisi: تَكَلَّمَ (tekelleme) konuştu.
تَتَكَلَّمُ ; tetekellemu ; konuşuyorsun ; you speak ; f ; n=Mazisi: تَكَلَّمَ (tekelleme) konuştu.
أَدْرُسُ ; edrusu ; ders çalışıyorum, okuyorum ; I study ; f ; n=Mazisi: دَرَسَ (derese) ders çalıştı.
تَدْرُسُ ; tedrusu ; okuyor (o, kadın), okuyorsun ; she studies, you study ; f ; n=Mazisi: دَرَسَ (derese) ders çalıştı.
أَهْلًا بِكَ ; ehlen bike ; hoş geldin ; welcome (to you) ; k ; n=Birden çok kişiye: أَهْلًا بِكُمْ (ehlen bikum).
جَمِيعًا ; cemî‘an ; hep birlikte, hepsi ; all together ; zf
قَلِيلًا ; kalîlen ; biraz ; a little ; zf ; n=قَلِيلًا مِنَ الْعَرَبِيَّةِ: biraz Arapça.
مَا لُغَتُكَ ; mâ luğatuke ; dilin ne ; what is your language ; k
مَا جِنْسِيَّتُكَ ; mâ cinsiyyetuke ; uyruğun ne ; what is your nationality ; k
كَمْ لُغَةً تَتَكَلَّمُ ; kem luğaten tetekellemu ; kaç dil konuşuyorsun ; how many languages do you speak ; k
أَيُّ لُغَةٍ تَتَكَلَّمُ ; eyyu luğatin tetekellemu ; hangi dili konuşuyorsun ; which language do you speak ; k
هَلْ تَتَكَلَّمُ لُغَةً أُخْرَى ; hel tetekellemu luğaten uhrâ ; başka bir dil konuşuyor musun ; do you speak another language ; k
الْعَرَبِيَّة ; el-‘arabiyye ; Arapça ; Arabic (language) ; i ; n=اللُّغَةُ الْعَرَبِيَّةُ: Arap dili.
الْإِنْكِلِيزِيَّة ; el-inkilîziyye ; İngilizce ; English (language) ; i ; v=el-incilîziyye|n=الْإِنْجِلِيزِيَّة diye de yazılır.
الْفَرَنْسِيَّة ; el-ferensiyye ; Fransızca ; French (language) ; i
الْأَلْمَانِيَّة ; el-almâniyye ; Almanca ; German (language) ; i
الْإِسْبَانِيَّة ; el-isbâniyye ; İspanyolca ; Spanish (language) ; i
الْإِيطَالِيَّة ; el-îtâliyye ; İtalyanca ; Italian (language) ; i
الصِّينِيَّة ; es-sîniyye ; Çince ; Chinese (language) ; i
الْهِنْدِيَّة ; el-hindiyye ; Hintçe ; Hindi ; i
الْيَابَانِيَّة ; el-yâbâniyye ; Japonca ; Japanese (language) ; i
التُّرْكِيَّة ; et-turkiyye ; Türkçe ; Turkish (language) ; i
الرُّوسِيَّة ; er-rûsiyye ; Rusça ; Russian (language) ; i
الْبُرْتُغَالِيَّة ; el-burtuğâliyye ; Portekizce ; Portuguese (language) ; i
الْيُونَانِيَّة ; el-yûnâniyye ; Yunanca ; Greek (language) ; i
أَمْرِيكَا ; emrîkâ ; Amerika ; America ; i ; n=Kitapta أَمْرِيكَة diye yazılmış.
أَلْمَانِيَا ; elmânyâ ; Almanya ; Germany ; i ; n=Kitapta أَلْمَانِيَة diye yazılmış.
إِسْبَانِيَا ; isbânyâ ; İspanya ; Spain ; i ; n=Kitapta إِسْبَانِيَة diye yazılmış.
الصِّين ; es-sîn ; Çin ; China ; i
الْهِنْد ; el-hind ; Hindistan ; India ; i
لِيبِيَا ; lîbyâ ; Libya ; Libya ; i ; n=Kitapta لِيبِيَة diye de yazılmış.
مَالِيزِيَا ; mâlîzyâ ; Malezya ; Malaysia ; i ; n=Kitapta مَالِيزِيَة diye yazılmış.
الْبَرَازِيل ; el-berâzîl ; Brezilya ; Brazil ; i
رُوسِيَا ; rûsyâ ; Rusya ; Russia ; i ; n=Kitapta رُوسِيَة diye yazılmış.
الْعِرَاق ; el-‘ırâk ; Irak ; Iraq ; i
بَغْدَاد ; bağdâd ; Bağdat ; Baghdad ; i ; n=Irak'ın başkenti.
صِينِيّ ; sînî ; Çinli ; Chinese ; s
هِنْدِيّ ; hindî ; Hintli ; Indian ; s
إِيطَالِيّ ; îtâlî ; İtalyan ; Italian ; s
يَابَانِيّ ; yâbânî ; Japon ; Japanese ; s ; n=Kadın için: يَابَانِيَّة (yâbâniyye).
فَرَنْسِيّ ; ferensî ; Fransız ; French ; s
رُوسِيّ ; rûsî ; Rus ; Russian ; s
مِصْرِيّ ; mısrî ; Mısırlı ; Egyptian ; s
أَمْرِيكِيّ ; emrîkî ; Amerikalı ; American ; s
إِنْكِلِيزِيّ ; inkilîzî ; İngiliz ; English ; s ; n=إِنْجِلِيزِيّ diye de yazılır.
أُرْدُنِيّ ; urdunî ; Ürdünlü ; Jordanian ; s
أُخْرَى ; uhrâ ; başka, diğer (dişil) ; other (f.) ; s ; n=Erkeği: آخَر (âhar).
اِقْرَأْ وَتَحَدَّثْ ; ikra' ve tehaddes ; oku ve konuş ; read and speak ; k
لَاحِظْ مَا يَأْتِي ; lâhız mâ ye'tî ; aşağıdakine dikkat et ; notice the following ; k
اُكْتُبْ كَمَا فِي النَّمُوذَجِ ; uktub kemâ fi'n-nemûzec ; örnekteki gibi yaz ; write as in the example ; k
سَلْ زَمِيلَكَ الْأَسْئِلَةَ الْآتِيَةَ ; sel zemîleke'l-es'ilete'l-âtiye ; arkadaşına şu soruları sor ; ask your classmate the following questions ; k
الْبُلْدَانُ وَاللُّغَاتُ ; el-buldânu ve'l-luğât ; ülkeler ve diller ; countries and languages ; k
تَحَدَّثْ ; tehaddes ; konuş ; speak ; f ; n=Mazisi: تَحَدَّثَ (tehaddese) konuştu.
كَمَا ; kemâ ; gibi, olduğu gibi ; as, like ; h ; n=كَمَا فِي النَّمُوذَجِ: örnekteki gibi.
نَمُوذَج ; nemûzec ; örnek, model ; example, model ; i
سَلْ ; sel ; sor ; ask ; f ; n=Mazisi: سَأَلَ (se'ele) sordu.
الْآتِي ; el-âtî ; aşağıdaki, şu ; the following ; s ; n=Dişili: الْآتِيَة (el-âtiye). الْأَسْئِلَةُ الْآتِيَةُ: şu sorular.

# Yolculuk (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 3. ders)
سَافَرْتُ ; sâfertu ; yolculuk ettim ; I traveled ; f ; n=Mazisi: سَافَرَ (sâfera) yolculuk etti.
مُزْدَحِم ; muzdehim ; kalabalık ; crowded ; s
زُرْتُ ; zurtu ; ziyaret ettim ; I visited ; f ; n=Mazisi: زَارَ (zâra) ziyaret etti.
شُكْرًا عَلَى ; şukran ‘alâ ; (bir şey) için teşekkürler ; thanks for ; k ; n=شُكْرًا عَلَى الْمُسَاعَدَةِ: yardımın için teşekkürler.
أُفَضِّلُ ; ufaddılu ; tercih ederim ; I prefer ; f ; n=Mazisi: فَضَّلَ (faddala) tercih etti. هَلْ تُفَضِّلُ: tercih eder misin?
سَفَر ; sefer ; yolculuk, seyahat ; travel ; i
مَعَكَ ; me‘ake ; yanında, seninle ; with you ; h
وَاحِدَة ; vâhide ; bir (dişil) ; one (f.) ; s ; n=Erkeği: وَاحِد (vâhid).
أَعْطِنِي ; a‘tınî ; bana ver ; give me ; f ; n=Mazisi: أَعْطَى (a‘tâ) verdi.
رِحْلَةٌ سَعِيدَةٌ ; rihletun se‘îde ; iyi yolculuklar ; have a nice trip ; k
أَرَاكَ غَدًا ; erâke ğaden ; yarın görüşürüz ; see you tomorrow ; k
الْبَحْرَيْن ; el-bahreyn ; Bahreyn ; Bahrain ; i
الْقَادِم ; el-kâdim ; gelecek, bir sonraki ; next, coming ; s ; n=الدَّرْسُ الْقَادِمُ: gelecek ders.
هَلْ يُمْكِنُ أَنْ أَجْلِسَ هُنَا ; hel yumkinu en eclise hunâ ; buraya oturabilir miyim ; may I sit here ; k
الْقَاهِرَة ; el-kâhira ; Kahire ; Cairo ; i ; n=Mısır'ın başkenti.
أُسَافِرُ ; usâfiru ; yolculuk ediyorum, seyahat ederim ; I travel ; f ; n=Mazisi: سَافَرَ (sâfera) yolculuk etti.
الْمَغْرِب ; el-mağrib ; Fas ; Morocco ; i ; n=Batı ve akşam (güneşin battığı vakit) anlamına da gelir.
مِصْر ; mısr ; Mısır ; Egypt ; i
اِقْرَأِ الْجُمَلَ الْآتِيَةَ وَلَاحِظْ مَا تَحْتَهُ خَطٌّ ; ikrai'l-cumele'l-âtiye ve lâhız mâ tahtehû hatt ; aşağıdaki cümleleri oku, altı çizili olana dikkat et ; read the following sentences and notice what is underlined ; k
اُكْتُبْ فِي الْفَرَاغِ ; uktub fi'l-ferâğ ; boşluğa yaz ; write in the blank ; k
اِسْتَمِعْ إِلَى الْكَلِمَاتِ الْآتِيَةِ وَاكْتُبْهَا تَحْتَ الصُّورَةِ الْمُنَاسِبَةِ ; istemi‘ ile'l-kelimâti'l-âtiye ve'ktubhâ tahte's-sûreti'l-munâsibe ; aşağıdaki kelimeleri dinle ve uygun resmin altına yaz ; listen to the following words and write them under the suitable picture ; k
خَطّ ; hatt ; çizgi, yazı ; line, handwriting ; i ; n=مَا تَحْتَهُ خَطٌّ: altı çizili olan.
أَجْلِسُ ; eclisu ; oturuyorum ; I sit ; f ; n=Mazisi: جَلَسَ (celese) oturdu.
تُفَضِّلُ ; tufaddılu ; tercih ediyorsun ; you prefer ; f ; n=Mazisi: فَضَّلَ (faddala) tercih etti.
اُنْظُرْ إِلَى الصُّورَتَيْنِ وَأَجِبْ ; unzur ile's-sûrateyni ve ecib ; iki resme bak ve cevap ver ; look at the two pictures and answer ; k

# Ulaşım ve yönler (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 4. ders)
مُقَابِل ; mukâbil ; karşısında ; opposite ; h
وَسَطُ الْمَدِينَةِ ; vesatu'l-medîne ; şehir merkezi ; city center ; k
قَرِيبٌ مِنْ ; karîbun min ; -e yakın ; close to ; k ; n=عَمَلِي قَرِيبٌ مِنْ بَيْتِي: işim evime yakın.
تَعْرِفُ ; ta‘rifu ; biliyorsun, tanıyorsun ; you know ; f ; n=Mazisi: عَرَفَ (‘arafe) bildi, tanıdı.
أَسْكُنُ ; eskunu ; oturuyorum, yaşıyorum ; I live ; f ; n=Mazisi: سَكَنَ (sekene) oturdu, yerleşti.
زُهُور ; zuhûr ; çiçekler ; flowers ; i ; n=Tekili: زَهْرَة (zehra). شَارِعُ الزُّهُورِ: Çiçekler Caddesi.
بِنَاء ; binâ' ; bina ; building ; i
يَقِفُ ; yekıfu ; duruyor (ayakta) ; he stands ; f ; n=Mazisi: وَقَفَ (vekafe) durdu.
أَقِفُ ; ekıfu ; duruyorum (ayakta) ; I stand ; f ; n=Mazisi: وَقَفَ (vekafe) durdu.
الْكُوَيْت ; el-kuveyt ; Kuveyt ; Kuwait ; i
الْيَمَن ; el-yemen ; Yemen ; Yemen ; i
السُّودَان ; es-sûdân ; Sudan ; Sudan ; i
الْأُرْدُنّ ; el-urdunn ; Ürdün ; Jordan ; i
السُّعُودِيَّة ; es-su‘ûdiyye ; Suudi Arabistan ; Saudi Arabia ; i
فِلَسْطِين ; filistîn ; Filistin ; Palestine ; i
الْبَحْرُ الْمُتَوَسِّطُ ; el-bahru'l-mutevessıt ; Akdeniz ; the Mediterranean Sea ; i
الْجَزَائِر ; el-cezâir ; Cezayir ; Algeria ; i
قِطَّة ; kıtta ; kedi ; cat ; i
كَأْس ; ke's ; bardak ; glass, cup ; i
أَمْشِي ; emşî ; yürüyorum ; I walk ; f ; n=Mazisi: مَشَى (meşâ) yürüdü.
رَصِيف ; rasîf ; kaldırım ; sidewalk ; i
مَوْقِف ; mevkıf ; durak ; (bus) stop ; i
تَأَخَّرْتَ ; teahharte ; geç kaldın ; you were late ; f ; n=Mazisi: تَأَخَّرَ (teahhara) geç kaldı.
تَأْتِي ; te'tî ; geliyorsun ; you come ; f ; n=Mazisi: أَتَى (etâ) geldi.
رَكِبْتُ ; rekibtu ; bindim ; I rode ; f ; n=Mazisi: رَكِبَ (rekibe) bindi.
يَجْلِسُ ; yeclisu ; oturuyor ; he sits ; f ; n=Mazisi: جَلَسَ (celese) oturdu.
اِسْتَمِعْ وَرَدِّدْ ; istemi‘ ve reddid ; dinle ve tekrar et ; listen and repeat ; k
أَجِبْ عَنِ الْأَسْئِلَةِ ; ecib ‘ani'l-es'ile ; soruları cevapla ; answer the questions ; k
الْمُوَاصَلَاتُ وَالْجِهَاتُ ; el-muvâsalâtu ve'l-cihât ; ulaşım ve yönler ; transportation and directions ; k
تَأَخَّرَ ; teahhara ; geç kaldı ; he was late ; f ; mu=يَتَأَخَّرُ/yeteahharu
رَدِّدْ ; reddid ; tekrar et, tekrarla ; repeat ; f ; n=Mazisi: رَدَّدَ (raddada) tekrarladı.
اُنْظُرْ إِلَى الصُّورَةِ وَأَجِبْ ; unzur ile's-sûrati ve ecib ; resme bak ve cevap ver ; look at the picture and answer ; k
اِسْتَمِعْ وَلَاحِظِ الْفَرْقَ ; istemi‘ ve lâhızi'l-fark ; dinle ve farka dikkat et ; listen and notice the difference ; k

# İş (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 5. ders)
أَعْمَلُ ; a‘melu ; çalışıyorum ; I work ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı.
تَعْمَلُ ; ta‘melu ; çalışıyorsun, o (kadın) çalışıyor ; you work, she works ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı.
يَعْمَلُ ; ya‘melu ; çalışıyor ; he works ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı.
مُدِيرَة ; mudîra ; müdire, yönetici (kadın) ; manager (f.) ; i
مَاهِر ; mâhir ; usta, becerikli ; skilled ; s
بِجِدٍّ ; bi-ciddin ; ciddiyetle, gayretle ; diligently ; zf
مَاذَا عَنْكَ ; mâzâ ‘anke ; ya sen, senden ne haber ; what about you ; k
مُبَرْمِج حَاسُوب ; mubermicu hâsûb ; bilgisayar programcısı ; computer programmer ; i
أَبْنِي ; ebnî ; inşa ediyorum, yapıyorum ; I build ; f ; n=Mazisi: بَنَى (benâ) inşa etti.
تَذْهَبُ ; tezhebu ; gidiyorsun ; you go ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
ثَلَاث ; selâs ; üç (dişil isimlerle) ; three ; i ; n=ثَلَاثُ لُغَاتٍ: üç dil.
تُحِبُّ ; tuhibbu ; seviyorsun ; you love ; f ; n=Mazisi: أَحَبَّ (ehabbe) sevdi.
أَدَوَاتُ الِاسْتِفْهَامِ ; edevâtu'l-istifhâm ; soru edatları ; question words ; k ; n=كَيْفَ، لِمَاذَا، مَاذَا، هَلْ، أَيْنَ، مَتَى، كَمْ، أَيّ، مَنْ، مَا
يَبْدَأُ ; yebde'u ; başlıyor ; it begins ; f ; n=Mazisi: بَدَأَ (bede'e) başladı.
صِلْ ; sıl ; birleştir, eşleştir ; match ; f
تَسْكُنُ ; teskunu ; oturuyorsun, yaşıyorsun ; you live ; f ; n=Mazisi: سَكَنَ (sekene) oturdu.
عِنْدَكَ ; ‘indeke ; sende var ; you have ; h ; n=عِنْدِي: bende var.
تَتَعَلَّمُ ; teteallemu ; öğreniyorsun ; you learn ; f ; n=Mazisi: تَعَلَّمَ (te‘alleme) öğrendi.
وَالِد ; vâlid ; baba ; father ; i ; n=وَالِدَانِ: anne baba.
وَالِدَة ; vâlide ; anne ; mother ; i
يَنْتَهِي ; yentehî ; bitiyor ; it ends ; f ; n=Mazisi: اِنْتَهَى (intehâ) bitti.
تُرِيدُ ; turîdu ; istiyorsun ; you want ; f ; n=Mazisi: أَرَادَ (erâde) istedi.
تَجْلِسُ ; teclisu ; oturuyorsun ; you sit ; f ; n=Mazisi: جَلَسَ (celese) oturdu.
شُرْطِيُّ مُرُورٍ ; şurtiyyu murûr ; trafik polisi ; traffic policeman ; i
بَعْدَ الظُّهْرِ ; ba‘de'z-zuhr ; öğleden sonra ; in the afternoon ; k
قَبْلَ الظُّهْرِ ; kable'z-zuhr ; öğleden önce ; before noon ; k
ضَابِط ; dâbit ; subay ; officer ; i
زَرَعَ ; zera‘a ; ekti, dikti ; he planted ; f ; mu=يَزْرَعُ/yezra‘u
يَصْنَعُ ; yesna‘u ; yapıyor, imal ediyor ; he makes ; f ; n=Mazisi: صَنَعَ (sana‘a) yaptı.
يَحْمِلُ ; yahmilu ; taşıyor ; he carries ; f ; n=Mazisi: حَمَلَ (hamele) taşıdı.
مَاذَا تَدْرُسُ ; mâzâ tedrusu ; ne okuyorsun ; what do you study ; k
لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ ; limâzâ tedrusu'l-‘arabiyye ; neden Arapça öğreniyorsun ; why do you study Arabic ; k
لِأَنِّي أُحِبُّهَا ; li-ennî uhibbuhâ ; çünkü onu seviyorum ; because I love it ; k
أَيْنَ تَدْرُسُ الْعَرَبِيَّةَ ; eyne tedrusu'l-‘arabiyye ; Arapçayı nerede öğreniyorsun ; where do you study Arabic ; k
مَتَى تَذْهَبُ إِلَى الْمَعْهَدِ ; metâ tezhebu ile'l-ma‘hed ; kursa ne zaman gidiyorsun ; when do you go to the institute ; k
أَيُّ لُغَةٍ تُحِبُّ ; eyyu luğatin tuhibbu ; hangi dili seviyorsun ; which language do you like ; k
مَنْ مُعَلِّمُكَ ; men mu‘allimuke ; öğretmenin kim ; who is your teacher ; k
مَاذَا يَعْمَلُ وَالِدُكَ ; mâzâ ya‘melu vâliduke ; baban ne iş yapıyor ; what does your father do ; k
اُنْظُرْ إِلَى الْجُمَلِ الْآتِيَةِ ; unzur ile'l-cumeli'l-âtiye ; aşağıdaki cümlelere bak ; look at the following sentences ; k
صِلْ بَيْنَ أَدَاةِ الِاسْتِفْهَامِ وَمَا يُنَاسِبُهَا ; sıl beyne edâti'l-istifhâmi ve mâ yunâsibuhâ ; soru edatını uygun olanla eşleştir ; match the question word with what fits it ; k
اُكْتُبْ أَدَاةَ الِاسْتِفْهَامِ الْمُنَاسِبَةَ فِي الْفَرَاغِ ; uktub edâte'l-istifhâmi'l-munâsibete fi'l-ferâğ ; boşluğa uygun soru edatını yaz ; write the suitable question word in the blank ; k
صِلْ بَيْنَ الْكَلِمَةِ وَالصُّورَةِ ; sıl beyne'l-kelimeti ve's-sûra ; kelimeyle resmi eşleştir ; match the word and the picture ; k

# İletişim (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 6. ders)
الِاتِّصَالَات ; el-ittisâlât ; iletişim ; communications ; i
جِهَاز ; cihâz ; cihaz, alet ; device ; i
أَتَحَدَّثُ ; etehaddesu ; konuşuyorum, sohbet ediyorum ; I talk ; f ; n=Mazisi: تَحَدَّثَ (tehaddese) konuştu.
شَبَكَة ; şebeke ; ağ, şebeke, internet ; network ; i
بِالتَّأْكِيدِ ; bi't-te'kîd ; elbette, kesinlikle ; certainly ; zf
أَسْتَطِيعُ ; estatî‘u ; -ebilirim, yapabilirim ; I can ; f ; n=Mazisi: اِسْتَطَاعَ (istetâ‘a) başardı.
مُشْتَرٍ ; muşterin ; alıcı, müşteri ; buyer ; i ; n=Belirli hâli: الْمُشْتَرِي (el-muşterî).
أَشْتَرِي ; eşterî ; satın alıyorum ; I buy ; f ; n=Mazisi: اِشْتَرَى (iştera) satın aldı.
حَدِيث ; hadîs ; yeni, modern ; modern ; s
مَا رَأْيُكَ ; mâ ra'yuke ; ne düşünüyorsun, sence ; what do you think ; k
ضَمَان ; damân ; garanti ; warranty ; i
مَحَلّ ; mahall ; dükkân, mağaza ; shop ; i
مُمْتَاز ; mumtâz ; mükemmel, harika ; excellent ; s
أَرْجُو ; ercû ; rica ederim, umarım ; please, I hope ; f ; n=أَرْجُو أَنْ تُرْسِلَ: göndermeni rica ederim.
سَآخُذُهُ ; se'âhuzuhû ; onu alacağım ; I will take it ; k
غَالِي الثَّمَنِ ; ğâli's-semen ; pahalı ; expensive ; k
تَكْتُبُ ; tektubu ; yazıyor (kadın), yazıyorsun ; she writes, you write ; f ; n=Mazisi: كَتَبَ (ketebe) yazdı.
يَقْرَأُ ; yakra'u ; okuyor ; he reads ; f ; n=Mazisi: قَرَأَ (kara'e) okudu.
يَوْمِيًّا ; yevmiyyen ; her gün ; daily ; zf
إِلِكْتُرُونِيَّات ; iliktrûniyyât ; elektronik eşyalar ; electronics ; i
أَكْرَهُ ; ekrahu ; sevmiyorum, nefret ediyorum ; I hate ; f ; n=Mazisi: كَرِهَ (kerihe) sevmedi.
صِلِ الْكَلِمَاتِ الْآتِيَةَ بِالصُّورَةِ الْمُنَاسِبَةِ ; sılı'l-kelimâti'l-âtiye bi's-sûreti'l-munâsibe ; aşağıdaki kelimeleri uygun resimle eşleştir ; match the following words with the suitable picture ; k

# Aile (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 7. ders)
عَائِلَة ; ‘âile ; aile ; family ; i
إِخْوَة ; ihve ; erkek kardeşler ; brothers ; i ; n=Tekili: أَخ (ah).
أَخَوَات ; ehavât ; kız kardeşler ; sisters ; i ; n=Tekili: أُخْت (uht).
اِبْنَة ; ibne ; kız evlat ; daughter ; i
أَوْلَاد ; evlâd ; çocuklar, evlatlar ; children ; i ; n=Tekili: وَلَد (veled).
قَابَلْتُ ; kâbeltu ; karşılaştım, buluştum ; I met ; f ; n=Mazisi: قَابَلَ (kâbele) karşılaştı.
أَمْضَيْتُ ; emdaytu ; geçirdim (zaman) ; I spent (time) ; f ; n=Mazisi: أَمْضَى (emdâ) geçirdi. أَيْنَ أَمْضَيْتَ الْعُطْلَةَ: tatili nerede geçirdin?
اِبْنُ أَخِي ; ibnu ahî ; yeğenim (erkek kardeşimin oğlu) ; my nephew ; k
اِبْنُ عَمِّي ; ibnu ‘ammî ; amcamın oğlu, kuzenim ; my cousin ; k
اِبْنُ أُخْتِي ; ibnu uhtî ; yeğenim (kız kardeşimin oğlu) ; my nephew ; k
ذَهَبْتُ ; zehebtu ; gittim ; I went ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
رِيف ; rîf ; kırsal, köy ; countryside ; i
فَعَلْتَ ; fe‘alte ; yaptın ; you did ; f ; n=Mazisi: فَعَلَ (fe‘ale) yaptı. مَاذَا فَعَلْتَ: ne yaptın?
لَكَ ; leke ; senin için, senin ; for you ; h ; n=كَمْ أَخًا لَكَ: kaç erkek kardeşin var?
إِذًا ; izen ; o hâlde, öyleyse ; so, then ; zf
أَوْسَط ; evsat ; ortanca ; middle ; s
يَمْشِي ; yemşî ; yürüyor ; he walks ; f ; n=Mazisi: مَشَى (meşâ) yürüdü.
أُغَنِّي ; uğannî ; şarkı söylüyorum ; I sing ; f ; n=Mazisi: غَنَّى (ğannâ) şarkı söyledi.
أُسَاعِدُ ; usâ‘idu ; yardım ediyorum ; I help ; f ; n=Mazisi: سَاعَدَ (sâ‘ade) yardım etti.
تَلْعَبُ ; tel‘abu ; oynuyor (kadın), oynuyorsun ; she plays, you play ; f ; n=Mazisi: لَعِبَ (le‘ibe) oynadı.
صَدِيقَة ; sadîka ; arkadaş (kadın) ; friend (f.) ; i
كَمْ أَخًا لَكَ ; kem ahen leke ; kaç erkek kardeşin var ; how many brothers do you have ; k
اُنْظُرْ إِلَى مَا يَأْتِي ; unzur ilâ mâ ye'tî ; aşağıdakilere bak ; look at the following ; k

# Günlük etkinlikler (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 8. ders)
نَشَاطَاتٌ يَوْمِيَّةٌ ; neşâtâtun yevmiyye ; günlük etkinlikler ; daily activities ; k
أَسْتَيْقِظُ ; esteykızu ; uyanıyorum ; I wake up ; f ; n=Mazisi: اِسْتَيْقَظَ (isteykaza) uyandı.
أَشْرَبُ ; eşrabu ; içiyorum ; I drink ; f ; n=Mazisi: شَرِبَ (şeribe) içti.
أَخْرُجُ ; ahrucu ; çıkıyorum ; I go out ; f ; n=Mazisi: خَرَجَ (harace) çıktı.
أُمَارِسُ ; umârisu ; yapıyorum (spor), uyguluyorum ; I practice ; f ; n=أُمَارِسُ الرِّيَاضَةَ: spor yapıyorum.
جَرْي ; cery ; koşu ; running ; i
أَذْهَبُ ; ezhebu ; gidiyorum ; I go ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
أَعُودُ ; e‘ûdu ; dönüyorum ; I return ; f ; n=Mazisi: عَادَ (‘âde) döndü.
أَسْتَحِمُّ ; estehımmu ; duş alıyorum, yıkanıyorum ; I take a bath ; f ; n=Mazisi: اِسْتَحَمَّ (istehamme) yıkandı.
أَتَنَاوَلُ ; etenâvelu ; yiyorum (yemek) ; I have (a meal) ; f ; n=Mazisi: تَنَاوَلَ (tenâvele) yedi, aldı.
أَنَامُ ; enâmu ; uyuyorum ; I sleep ; f ; n=Mazisi: نَامَ (nâme) uyudu.
أُشَاهِدُ ; uşâhidu ; izliyorum ; I watch ; f ; n=Mazisi: شَاهَدَ (şâhede) izledi.
نَزُورُ ; nezûru ; ziyaret ediyoruz ; we visit ; f ; n=Mazisi: زَارَ (zâra) ziyaret etti.
أَزُورُ ; ezûru ; ziyaret ediyorum ; I visit ; f ; n=Mazisi: زَارَ (zâra) ziyaret etti.
أَقَارِب ; ekârib ; akrabalar ; relatives ; i
نَلْعَبُ ; nel‘abu ; oynuyoruz ; we play ; f ; n=Mazisi: لَعِبَ (le‘ibe) oynadı.
أَبْدَأُ ; ebde'u ; başlıyorum ; I begin ; f ; n=Mazisi: بَدَأَ (bede'e) başladı.
أُفَكِّرُ ; ufekkiru ; düşünüyorum ; I think ; f ; n=Mazisi: فَكَّرَ (fekkera) düşündü.
يَسْبَحُ ; yesbahu ; yüzüyor ; he swims ; f ; n=Mazisi: سَبَحَ (sebeha) yüzdü.
كُلَّ يَوْمٍ ; kulle yevm ; her gün ; every day ; k
عَادَةً ; ‘âdeten ; genellikle ; usually ; zf
عُطْلَةُ نِهَايَةِ الْأُسْبُوعِ ; ‘utletu nihâyeti'l-usbû‘ ; hafta sonu tatili ; weekend ; k
الْأَلْعَابُ الْإِلِكْتُرُونِيَّةُ ; el-el‘âbu'l-iliktrûniyye ; elektronik oyunlar ; video games ; k
حَدِيقَةُ الْحَيَوَانِ ; hadîkatu'l-hayevân ; hayvanat bahçesi ; zoo ; k
مُبَكِّرًا ; mubekkiran ; erken ; early ; zf
شُرْفَة ; şurfe ; balkon ; balcony ; i
الثَّامِنَة ; es-sâmine ; sekizinci, saat sekiz ; the eighth ; s ; n=فِي السَّاعَةِ الثَّامِنَةِ: saat sekizde.
السَّادِسَة ; es-sâdise ; altıncı, saat altı ; the sixth ; s
الرَّابِعَة ; er-râbi‘a ; dördüncü, saat dört ; the fourth ; s
أَتَيْتُ ; eteytu ; geldim ; I came ; f ; n=Mazisi: أَتَى (etâ) geldi.
دَرَسْتُ ; derestu ; ders çalıştım, okudum ; I studied ; f ; n=Mazisi: دَرَسَ (derese) ders çalıştı.
رَأَيْتُ ; ra'eytu ; gördüm ; I saw ; f ; n=Mazisi: رَأَى (re'â) gördü.
طُيُور ; tuyûr ; kuşlar ; birds ; i ; n=Tekili: طَائِر (tâir).
تَبْحَثُ ; tebhasu ; arıyor (kadın), arıyorsun ; she searches, you search ; f ; n=تَبْحَثُ عَنْ: -i arıyor.
أَحْتَاجُ ; ehtâcu ; ihtiyacım var ; I need ; f ; n=أَحْتَاجُ إِلَى: -e ihtiyacım var.
إِيطَالِيَا ; îtâlyâ ; İtalya ; Italy ; i ; n=Kitapta إِيطَالِيَة diye yazılmış.
تَصِلُ ; tasılu ; varıyorsun, ulaşıyorsun ; you arrive ; f ; n=Mazisi: وَصَلَ (vasale) vardı.
ظُهْر ; zuhr ; öğle ; noon ; i ; n=بَعْدَ الظُّهْرِ: öğleden sonra.
سَاخِن ; sâhin ; sıcak ; hot ; s
شُوكُولَاتَة ; şûkûlâta ; çikolata ; chocolate ; i ; n=Kitapta الشُّوكُولَا diye geçiyor.
بَعْدَ ذٰلِكَ ; ba‘de zâlike ; ondan sonra ; after that ; k
رَائِع ; râi‘ ; harika ; wonderful ; s
فِكْرَةٌ رَائِعَةٌ ; fikratun râi‘a ; harika bir fikir ; great idea ; k
صَحِّحْ ; sahhih ; düzelt ; correct ; f
أُسْبُوعِيًّا ; usbû‘iyyen ; haftada bir ; weekly ; zf
تُوت ; tût ; dut ; mulberry ; i
اِخْتَرْ ; ihtar ; seç ; choose ; f
إِجَابَة ; icâbe ; cevap ; answer ; i
نَشَاط ; neşât ; etkinlik, faaliyet ; activity ; i ; n=Çoğulu: نَشَاطَات (neşâtât).
نَادِي ; nâdî ; kulüp, spor salonu ; club ; i
نَادِرًا ; nâdiran ; nadiren ; rarely ; zf
سَأُسَافِرُ ; se'usâfiru ; yolculuk edeceğim ; I will travel ; f
سَأَبْقَى ; se'ebkâ ; kalacağım ; I will stay ; f
التَّاءُ الْمَفْتُوحَةُ ; et-tâu'l-meftûha ; açık te (ت) ; open ta ; k ; n=Durakta da geçişte de t okunur.
التَّاءُ الْمَرْبُوطَةُ ; et-tâu'l-merbûta ; yuvarlak te (ة) ; tied ta ; k ; n=Geçişte t, durakta h okunur.
أَجِبْ عَنِ الْأَسْئِلَةِ الْآتِيَةِ ; ecib ‘ani'l-es'ileti'l-âtiye ; aşağıdaki soruları cevapla ; answer the following questions ; k
صَحِّحِ الْجُمَلَ الْآتِيَةَ ; sahhihi'l-cumele'l-âtiye ; aşağıdaki cümleleri düzelt ; correct the following sentences ; k
اِخْتَرِ الْإِجَابَةَ الصَّحِيحَةَ ; ihtari'l-icâbete's-sahîha ; doğru cevabı seç ; choose the correct answer ; k

# Giyim alışverişi (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 9. ders)
بَدْلَة ; badle ; takım elbise ; suit ; i
عَبَاءَة ; ‘abâe ; aba, uzun dış elbise ; abaya, cloak ; i
جَرِّبْ ; cerrib ; dene ; try ; f ; n=Mazisi: جَرَّبَ (cerrebe) denedi.
أَنِيق ; enîk ; şık ; elegant ; s
قُمَاش ; kumâş ; kumaş ; fabric ; i
تَنْزِيلَات ; tenzîlât ; indirim, ucuzluk ; sale ; i
أَلْوَان ; elvân ; renkler ; colors ; i ; n=Tekili: لَوْن (levn).
دَاكِن ; dâkin ; koyu (renk) ; dark (color) ; s
يَلْبَسُ ; yelbesu ; giyiyor ; he wears ; f ; n=Mazisi: لَبِسَ (lebise) giydi.
أَلْبَسُ ; elbesu ; giyiyorum ; I wear ; f ; n=Mazisi: لَبِسَ (lebise) giydi.
كَيْفَ أُسَاعِدُكَ ; keyfe usâ‘iduke ; size nasıl yardım edebilirim ; how can I help you ; k
كَمِ الثَّمَنُ ; kemi's-semen ; fiyatı ne kadar ; how much is it ; k
أَلْبِسَة دَاخِلِيَّة ; elbise dâhiliyye ; iç çamaşırı ; underwear ; i
مُتَوَسِّط ; mutevessıt ; orta (beden) ; medium ; s
حَسْم ; hasm ; indirim ; discount ; i
شَدَّة ; şedde ; şedde (ـّ) ; shadda ; i
كُنْتُ ; kuntu ; idim, -daydım ; I was ; f ; n=Mazisi: كَانَ (kâne) idi.
يَبْدُو ; yebdû ; görünüyor ; it seems ; f ; n=يَبْدُو أَنَّهُ: görünüşe göre.
لَيْسَ ; leyse ; değil ; is not ; f
حَقًّا ; hakkan ; gerçekten ; really ; zf
أَتَمَنَّى ; etemennâ ; dilerim, umarım ; I wish ; f
تَسَوُّق ; tesevvuk ; alışveriş ; shopping ; i
مَقَاس ; makâs ; beden, ölçü ; size ; i
مَا مَقَاسُكَ ; mâ makâsuke ; bedenin ne ; what is your size ; k
أَيُّ لَوْنٍ تُفَضِّلُ ; eyyu levnin tufaddılu ; hangi rengi tercih edersin ; which color do you prefer ; k
مَاذَا تَلْبَسُ ; mâzâ telbesu ; ne giyiyorsun ; what do you wear ; k
تَدَرَّبْ ; tedarreb ; alıştırma yap ; practice ; f
تَدَرَّبْ عَلَى مَا يَأْتِي ; tedarreb ‘alâ mâ ye'tî ; aşağıdakiler üzerinde alıştırma yap ; practice the following ; k
اُنْظُرْ إِلَى الْكَلِمَاتِ الْآتِيَةِ ; unzur ile'l-kelimâti'l-âtiye ; aşağıdaki kelimelere bak ; look at the following words ; k
ضَعْ خَطًّا تَحْتَ الْكَلِمَةِ الَّتِي تَسْمَعُهَا ; da‘ hattan tahte'l-kelimeti'lletî tesme‘uhâ ; duyduğun kelimenin altını çiz ; underline the word you hear ; k

# Yiyecekler ve öğünler (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 10. ders)
وَجْبَة ; vecbe ; öğün, yemek ; meal ; i ; n=Çoğulu: وَجَبَات (vecebât).
خُضْرَة ; hudra ; sebze ; vegetables ; i ; n=Kitapta sebze anlamında geçiyor. Sebzeler: خُضْرَوَات (hudravât).
مَسْلُوق ; meslûk ; haşlanmış ; boiled ; s
مَشْوِيّ ; meşvî ; ızgara, közlenmiş ; grilled ; s
مَقْلِيّ ; maklî ; kızartılmış ; fried ; s
مُقَبِّلَات ; mukabbilât ; mezeler, başlangıçlar ; appetizers ; i
شَرَاب ; şerâb ; içecek ; drink ; i
سَلَطَة ; salata ; salata ; salad ; i
بَطَاطَة ; batâta ; patates ; potato ; i ; n=بَطَاطِس (batâtis) diye de söylenir.
حَسَاء ; hasâ' ; çorba ; soup ; i
طَبْخ ; tabh ; yemek pişirme ; cooking ; i
تَحْضِير ; tahdîr ; hazırlama ; preparation ; i
أَكْل ; ekl ; yemek (yeme işi), yiyecek ; eating, food ; i
شَطِيرَة ; şatîra ; sandviç ; sandwich ; i
فَوَاكِه ; fevâkih ; meyveler ; fruits ; i ; n=Tekili: فَاكِهَة (fâkihe).
طَازَج ; tâzec ; taze ; fresh ; s
لَبَن ; leben ; süt, yoğurt ; milk, yogurt ; i ; n=Bazı ülkelerde süt, bazılarında yoğurt demektir.
مُفِيد ; mufîd ; faydalı ; useful ; s
قَائِمَةُ الْوَجَبَاتِ ; kâimetu'l-vecebât ; yemek listesi, menü ; menu ; k
وَجْبَة نَبَاتِيَّة ; vecbe nebâtiyye ; vejetaryen yemek ; vegetarian meal ; k
الْوَجَبَاتُ السَّرِيعَةُ ; el-vecebâtu's-serî‘a ; hazır yemekler (fast food) ; fast food ; k
الْأَطْعِمَةُ الْخَفِيفَةُ ; el-et‘imetu'l-hafîfe ; hafif yiyecekler, atıştırmalıklar ; snacks ; k
الطَّعَامُ وَالْوَجَبَاتُ ; et-ta‘âmu ve'l-vecebât ; yiyecekler ve öğünler ; food and meals ; k
نَادِل ; nâdil ; garson ; waiter ; i
فُطْر ; futr ; mantar ; mushroom ; i
طَعَامِي ; ta‘âmî ; yemeğim ; my food ; i ; n=Bitişik zamirli: طَعَام + ي (benim).
طَعَامُكَ ; ta‘âmuke ; yemeğin (erkeğe) ; your food (m.) ; i
طَعَامُكِ ; ta‘âmuki ; yemeğin (kadına) ; your food (f.) ; i
طَعَامُهُ ; ta‘âmuhû ; onun yemeği (erkek) ; his food ; i
طَعَامُهَا ; ta‘âmuhâ ; onun yemeği (kadın) ; her food ; i
وَجْبَتِي ; vecbetî ; yemeğim, öğünüm ; my meal ; i
وَجْبَتُكَ ; vecbetuke ; yemeğin (erkeğe) ; your meal (m.) ; i
وَجْبَتُكِ ; vecbetuki ; yemeğin (kadına) ; your meal (f.) ; i
وَجْبَتُهُ ; vecbetuhû ; onun yemeği (erkek) ; his meal ; i
وَجْبَتُهَا ; vecbetuhâ ; onun yemeği (kadın) ; her meal ; i
أَطْعِمَة ; et‘ime ; yiyecekler, yemekler ; foods ; i ; n=Tekili: طَعَام (ta‘âm).
يُحِبُّ ; yuhibbu ; seviyor ; he loves, he likes ; f ; n=Mazisi: أَحَبَّ (ehabbe) sevdi.
شَرْقِيّ ; şarkî ; doğulu, Doğu'ya özgü ; eastern ; s
كَبَاب ; kebâb ; kebap ; kebab ; i
كَبْسَة ; kebse ; kebse (etli pilav) ; kabsa (rice and meat dish) ; i
يُحِبُّونَ ; yuhibbûne ; seviyorlar ; they love ; f ; n=Mazisi: أَحَبَّ (ehabbe) sevdi.
أَقْضِي ; akdî ; geçiriyorum (vakit) ; I spend (time) ; f ; n=Mazisi: قَضَى (kadâ) geçirdi.
تَقْضِي ; takdî ; geçiriyor (kadın), geçiriyorsun ; she spends, you spend ; f ; n=Mazisi: قَضَى (kadâ) geçirdi.
يُفَضِّلُ ; yufaddılu ; tercih ediyor ; he prefers ; f ; n=Mazisi: فَضَّلَ (faddale) tercih etti.
مُفَضَّل ; mufaddal ; en sevilen, gözde ; favorite ; s
مَا وَجْبَتُكَ الْمُفَضَّلَةُ ; mâ vecbetuke'l-mufaddala ; en sevdiğin yemek ne ; what is your favorite meal ; k
مُتَّصِل ; muttasıl ; bitişik ; attached ; s ; n=الضَّمِيرُ الْمُتَّصِلُ: kelimeye bitişen zamir (ـِي، ـكَ، ـكِ، ـهُ، ـهَا).
ضَعْ ; da‘ ; koy ; put ; f ; n=Mazisi: وَضَعَ (veda‘a) koydu.
تَاء ; tâ' ; te harfi (ت) ; the letter ta (ت) ; i
طَاء ; tâ' ; tı harfi (ط) ; the letter ta (ط) ; i
اُكْتُبِ الضَّمِيرَ الْمُتَّصِلَ الْمُنَاسِبَ ; uktubi'd-damîra'l-muttasıla'l-munâsib ; uygun bitişik zamiri yaz ; write the suitable attached pronoun ; k
اِسْتَمِعْ إِلَى الْجُمَلِ الْآتِيَةِ ثُمَّ اكْتُبِ الضَّمِيرَ الْمُنَاسِبَ فِي الْفَرَاغِ كَمَا فِي النَّمُوذَجِ ; istemi‘ ile'l-cumeli'l-âtiyeti summe'ktubi'd-damîra'l-munâsibe fi'l-ferâği kemâ fi'n-nemûzec ; aşağıdaki cümleleri dinle, sonra örnekteki gibi boşluğa uygun zamiri yaz ; listen to the following sentences, then write the suitable pronoun in the blank as in the example ; k
اُكْتُبْ ثَلَاثَ كَلِمَاتٍ فِيهَا تَاءٌ ; uktub selâse kelimâtin fîhâ tâ' ; içinde te (ت) olan üç kelime yaz ; write three words that contain ta (ت) ; k
اُكْتُبْ ثَلَاثَ كَلِمَاتٍ فِيهَا طَاءٌ ; uktub selâse kelimâtin fîhâ tâ' ; içinde tı (ط) olan üç kelime yaz ; write three words that contain ta (ط) ; k
اِسْتَمِعْ إِلَى الْجُمَلِ الْآتِيَةِ ثُمَّ اكْتُبْ رَقْمَ الْجُمْلَةِ تَحْتَ الصُّورَةِ الْمُنَاسِبَةِ ; istemi‘ ile'l-cumeli'l-âtiyeti summe'ktub rakme'l-cumleti tahte's-sûreti'l-munâsibe ; aşağıdaki cümleleri dinle, sonra cümlenin numarasını uygun resmin altına yaz ; listen to the following sentences, then write the sentence number under the suitable picture ; k

# Zaman (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 11. ders)
ثُلُث ; sulus ; üçte bir ; one third ; i ; n=Saatte yirmi dakika: الْخَامِسَةُ وَالثُّلُثُ beşi yirmi geçiyor.
بَقِيَ ; bakıye ; kaldı ; it remained ; f ; mu=يَبْقَى/yebkâ
نَسِيتُ ; nesîtu ; unuttum ; I forgot ; f ; n=Mazisi: نَسِيَ (nesiye) unuttu.
أَنْتَظِرُ ; entaziru ; bekliyorum ; I wait ; f ; n=Mazisi: اِنْتَظَرَ (intezara) bekledi.
اِجْتِمَاع ; ictimâ‘ ; toplantı ; meeting ; i
يَحْدُثُ ; yahdusu ; oluyor, meydana geliyor ; it happens ; f ; n=Mazisi: حَدَثَ (hadese) oldu.
كَمِ السَّاعَةُ الْآنَ ; kemi's-sâ‘atu'l-âne ; saat şimdi kaç ; what time is it now ; k
الْخَامِسَة ; el-hâmise ; beşinci, saat beş ; the fifth ; s
عَشْر ; ‘aşr ; on (dişil isimlerle) ; ten ; i ; n=عَشْرُ دَقَائِقَ: on dakika.
دَقَائِق ; dekâik ; dakikalar ; minutes ; i ; n=Tekili: دَقِيقَة (dakîka).
تَسْأَلُ ; tes'elu ; soruyorsun ; you ask ; f ; n=Mazisi: سَأَلَ (seele) sordu.
مَسْرَحِيَّة ; mesrahiyye ; tiyatro oyunu ; play (theater) ; i
سَتَبْدَأُ ; setebde'u ; başlayacak (dişil), başlayacaksın ; it will start ; f ; n=Mazisi: بَدَأَ (bede'e) başladı.
يَجِبُ ; yecibu ; gerekir, -malı ; must, it is necessary ; f ; n=يَجِبُ أَنْ نَكُونَ هُنَاكَ: orada olmalıyız.
نَكُونُ ; nekûnu ; oluruz ; we are, we will be ; f ; n=Mazisi: كَانَ (kâne) idi. أَنْ نَكُونَ: olmamız.
كَمْ بَقِيَ مِنَ الْوَقْتِ ; kem bakıye mine'l-vakt ; ne kadar zaman kaldı ; how much time is left ; k
هَلْ عِنْدَكَ وَقْتٌ ; hel ‘indeke vakt ; vaktin var mı ; do you have time ; k
لَيْسَ عِنْدِي وَقْتٌ ; leyse ‘indî vakt ; vaktim yok ; I don't have time ; k
زِيَارَة ; ziyâra ; ziyaret ; visit ; i
فِي أَيِّ وَقْتٍ ; fî eyyi vakt ; ne zaman olursa, herhangi bir saatte ; at any time ; k
السَّابِعَة ; es-sâbi‘a ; yedinci, saat yedi ; the seventh ; s
خَمْس ; hams ; beş (dişil isimlerle) ; five ; i ; n=خَمْسُ دَقَائِقَ: beş dakika.
الْوَاحِدَة ; el-vâhide ; saat bir ; one o'clock ; s ; n=السَّاعَةُ الْوَاحِدَةُ: saat bir.
التَّاسِعَة ; et-tâsi‘a ; dokuzuncu, saat dokuz ; the ninth ; s
الْعَاشِرَة ; el-‘âşira ; onuncu, saat on ; the tenth ; s
الْحَادِيَةَ عَشْرَةَ ; el-hâdiyete ‘aşra ; on birinci, saat on bir ; the eleventh ; s
الثَّانِيَةَ عَشْرَةَ ; es-sâniyete ‘aşra ; on ikinci, saat on iki ; the twelfth ; s
تَمَامًا ; temâmen ; tam ; exactly ; zf ; n=الْخَامِسَةُ تَمَامًا: saat tam beş.
رُبْعًا ; rub‘an ; çeyrek ; a quarter ; zf ; n=السَّادِسَةُ إِلَّا رُبْعًا: altıya çeyrek var.
ثُلُثًا ; sulusen ; üçte bir (yirmi dakika) ; a third ; zf ; n=السَّادِسَةُ إِلَّا ثُلُثًا: altıya yirmi var.
سَنَأْكُلُ ; sene'kulu ; yiyeceğiz ; we will eat ; f ; n=Mazisi: أَكَلَ (ekele) yedi.
لُبْنَانِيّ ; lubnânî ; Lübnanlı, Lübnan'a özgü ; Lebanese ; s
حَجَزْتُ ; hacaztu ; ayırttım, yer ayırdım ; I booked ; f ; n=Mazisi: حَجَزَ (haceze) ayırttı.
شَخْص ; şahs ; kişi ; person ; i ; n=لِشَخْصَيْنِ: iki kişilik.
نَذْهَبُ ; nezhebu ; gidiyoruz ; we go ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
سَأَعُودُ ; se'e‘ûdu ; döneceğim ; I will return ; f ; n=Mazisi: عَادَ (‘âde) döndü.
تُجِيبُ ; tucîbu ; cevap veriyorsun ; you answer ; f ; n=Mazisi: أَجَابَ (ecâbe) cevap verdi.
تَذَكَّرْتُ ; tezekkertu ; hatırladım ; I remembered ; f ; n=Mazisi: تَذَكَّرَ (tezekkera) hatırladı.
عَكْس ; ‘aks ; zıt, karşıt ; opposite ; i
اُكْتُبْ سُؤَالًا مُنَاسِبًا فِي الْفَرَاغِ ; uktub su'âlen munâsiben fi'l-ferâğ ; boşluğa uygun bir soru yaz ; write a suitable question in the blank ; k
صِلِ الْكَلِمَاتِ الْآتِيَةَ بِعَكْسِهَا ; sıli'l-kelimâti'l-âtiyete bi-‘aksihâ ; aşağıdaki kelimeleri zıtlarıyla eşleştir ; match the following words with their opposites ; k
اِسْتَمِعْ إِلَى الْجُمَلِ الْآتِيَةِ ثُمَّ اكْتُبْ رَقْمَ الْجُمْلَةِ دَاخِلَ الصُّورَةِ الْمُنَاسِبَةِ ; istemi‘ ile'l-cumeli'l-âtiyeti summe'ktub rakme'l-cumleti dâhile's-sûreti'l-munâsibe ; aşağıdaki cümleleri dinle, sonra cümlenin numarasını uygun resmin içine yaz ; listen to the following sentences, then write the sentence number inside the suitable picture ; k
اِسْتَمِعْ إِلَى الْجُمَلِ مَرَّةً أُخْرَى ثُمَّ اكْتُبْهَا تَحْتَ الصُّورَةِ الْمُنَاسِبَةِ ; istemi‘ ile'l-cumeli merraten uhrâ summe'ktubhâ tahte's-sûreti'l-munâsibe ; cümleleri bir kez daha dinle, sonra onları uygun resmin altına yaz ; listen to the sentences once more, then write them under the suitable picture ; k

# Sıfatlar (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 12. ders)
مَظْهَر ; mazhar ; görünüş, dış görünüm ; appearance ; i
أَهْتَمُّ ; ehtemmu ; ilgileniyorum, özen gösteriyorum ; I care about ; f ; n=أَهْتَمُّ بِـ: -e özen gösteriyorum. Mazisi: اِهْتَمَّ (ihtemme).
أَعْتَنِي ; e‘tenî ; bakıyorum, özen gösteriyorum ; I take care of ; f ; n=أَعْتَنِي بِـ: -e bakıyorum. Mazisi: اِعْتَنَى (i‘tenâ).
لِحْيَة ; lihye ; sakal ; beard ; i
شَارِب ; şârib ; bıyık ; mustache ; i
جَادّ ; câdd ; ciddi ; serious ; s
أَشْقَر ; eşkar ; sarışın ; blond ; s ; n=Dişili: شَقْرَاء (şakrâ').
أَسْمَر ; esmer ; esmer ; dark-skinned ; s ; n=Dişili: سَمْرَاء (semrâ').
بَشَرَة ; beşera ; ten, cilt ; skin ; i
بَدِين ; bedîn ; şişman ; fat ; s
نَحِيف ; nahîf ; zayıf, ince ; thin ; s
مَرِح ; merih ; neşeli ; cheerful ; s
الْمَلَابِسُ الرَّسْمِيَّةُ ; el-melâbisu'r-resmiyye ; resmî kıyafetler ; formal clothes ; k
الْمَلَابِسُ الرِّيَاضِيَّةُ ; el-melâbisu'r-riyâdıyye ; spor kıyafetleri ; sportswear ; k
صِفَات ; sıfât ; sıfatlar, özellikler ; adjectives, qualities ; i ; n=Tekili: صِفَة (sıfa).
عَام ; ‘âm ; yıl ; year ; i ; n=خَمْسَةٌ وَثَلَاثُونَ عَامًا: otuz beş yıl (yaş).
إِنِّي ; innî ; şüphesiz ben ; indeed I ; h ; n=إِنَّ + ي. إِنِّي طَوِيلٌ: ben uzun boyluyum.
أُسَرِّحُ ; userrihu ; tarıyorum (saçımı) ; I comb ; f ; n=Mazisi: سَرَّحَ (serraha) taradı.
يَقُولُ ; yekûlu ; diyor, söylüyor ; he says ; f ; n=Mazisi: قَالَ (kâle) dedi.
تَهْتَمُّ ; tehtemmu ; ilgileniyorsun, özen gösteriyorsun ; you care about ; f ; n=Mazisi: اِهْتَمَّ (ihtemme).
فَتَاة ; fetât ; kız, genç kız ; girl ; i
سَبْع ; seb‘ ; yedi (dişil isimlerle) ; seven ; i ; n=سَبْعُ سَنَوَاتٍ: yedi yıl (yaş).
سَنَوَات ; senevât ; yıllar ; years ; i ; n=Tekili: سَنَة (sene).
بَيْضَاء ; beydâ' ; beyaz (dişil) ; white (f.) ; s ; n=Erkeği: أَبْيَض (ebyad).
جِسْم ; cism ; vücut, beden ; body ; i
شَكْل ; şekl ; şekil ; shape ; i
سَاعَة حَائِط ; sâ‘atu hâit ; duvar saati ; wall clock ; i
دَائِرَة ; dâira ; daire, yuvarlak ; circle ; i
مُرَبَّع ; murabba‘ ; kare ; square ; i
مُسْتَطِيل ; mustatîl ; dikdörtgen ; rectangle ; i
مُثَلَّث ; muselles ; üçgen ; triangle ; i
أَطْوَل ; atvel ; daha uzun ; longer, taller ; s ; n=طَوِيل (tavîl) kelimesinin üstünlük biçimi.
أَقْصَر ; aksar ; daha kısa ; shorter ; s ; n=قَصِير (kasîr) kelimesinin üstünlük biçimi.
أَصْغَر ; asğar ; daha küçük ; smaller ; s ; n=صَغِير (sağîr) kelimesinin üstünlük biçimi.
أَبْعَد ; eb‘ad ; daha uzak ; farther ; s ; n=بَعِيد (be‘îd) kelimesinin üstünlük biçimi.
أَقْرَب ; akrab ; daha yakın ; closer ; s ; n=قَرِيب (karîb) kelimesinin üstünlük biçimi.
أَكْثَر ; ekser ; daha çok ; more ; s ; n=كَثِير (kesîr) kelimesinin üstünlük biçimi.
بُنّ ; bunn ; kahve (çekirdeği) ; coffee beans ; i
أَقَلّ ; ekall ; daha az ; less ; s ; n=قَلِيل (kalîl) kelimesinin üstünlük biçimi.
اسْمُ التَّفْضِيلِ ; ismu't-tafdîl ; ism-i tafdil (üstünlük sıfatı) ; comparative adjective ; k ; n=أَفْعَل kalıbındadır: كَبِير (büyük), أَكْبَر (daha büyük).
يَكُونُ ; yekûnu ; olur ; it is, it becomes ; f ; n=Mazisi: كَانَ (kâne) idi.
وَزْن ; vezn ; kalıp, vezin, ağırlık ; pattern, weight ; i
صُنْدُوق ; sundûk ; sandık, kutu ; box ; i
أَثْقَل ; eskal ; daha ağır ; heavier ; s ; n=ثَقِيل (sakîl) kelimesinin üstünlük biçimi.
دِمَشْق ; dimeşk ; Şam ; Damascus ; i
عَمَّان ; ‘ammân ; Amman ; Amman ; i
زَرَافَة ; zerâfe ; zürafa ; giraffe ; i
يَعِيشُ ; ya‘îşu ; yaşıyor ; he lives ; f ; n=Mazisi: عَاشَ (‘âşe) yaşadı.
لَهَا ; lehâ ; onun var (dişil) ; she has, it has ; h ; n=لَهَا رَقَبَةٌ طَوِيلَةٌ: uzun bir boynu var.
رَقَبَة ; rakabe ; boyun ; neck ; i
تُسَاعِدُ ; tusâ‘idu ; yardım ediyor (dişil), yardım ediyorsun ; she helps, you help ; f ; n=Mazisi: سَاعَدَ (sâ‘ade) yardım etti.
أَغْصَان ; ağsân ; dallar ; branches ; i ; n=Tekili: غُصْن (ğusn).
أَشْجَار ; eşcâr ; ağaçlar ; trees ; i ; n=Tekili: شَجَرَة (şecera).
أَرْبَع ; erba‘ ; dört (dişil isimlerle) ; four ; i ; n=أَرْبَعُ أَرْجُلٍ: dört bacak.
أَرْجُل ; ercul ; ayaklar, bacaklar ; legs ; i ; n=Tekili: رِجْل (ricl).
رَفِيع ; refî‘ ; ince ; thin, slender ; s
تَعِيشُ ; ta‘îşu ; yaşıyor (dişil), yaşıyorsun ; she lives, you live ; f ; n=Mazisi: عَاشَ (‘âşe) yaşadı.
جَمَاعَة ; cemâ‘a ; topluluk, grup ; group ; i
تَحْمِي ; tahmî ; koruyor (dişil), koruyorsun ; she protects, you protect ; f ; n=Mazisi: حَمَى (hamâ) korudu.
نَفْس ; nefs ; kendi, can ; self ; i ; n=نَفْسَهَا: kendini (dişil).
حَيَوَانَات ; hayevânât ; hayvanlar ; animals ; i ; n=Tekili: حَيَوَان (hayevân).
سَوْدَاء ; sevdâ' ; siyah (dişil) ; black (f.) ; s ; n=Erkeği: أَسْوَد (esved).
حَمْرَاء ; hamrâ' ; kırmızı (dişil) ; red (f.) ; s ; n=Erkeği: أَحْمَر (ahmer).
خَضْرَاء ; hadrâ' ; yeşil (dişil) ; green (f.) ; s ; n=Erkeği: أَخْضَر (ahdar).
زَرْقَاء ; zerkâ' ; mavi (dişil) ; blue (f.) ; s ; n=Erkeği: أَزْرَق (ezrak).
صَفْرَاء ; safrâ' ; sarı (dişil) ; yellow (f.) ; s ; n=Erkeği: أَصْفَر (asfar).
بُرْتُقَالِيَّة ; burtukâliyye ; turuncu (dişil) ; orange (f.) ; s ; n=Erkeği: بُرْتُقَالِيّ (burtukâlî).
بُنِّيَّة ; bunniyye ; kahverengi (dişil) ; brown (f.) ; s ; n=Erkeği: بُنِّيّ (bunnî).
رَبْطَةُ الْعُنُقِ ; rabtatu'l-‘unuk ; kravat ; necktie ; i
حَوِّلْ ; havvil ; dönüştür, çevir ; change, convert ; f ; n=Mazisi: حَوَّلَ (havvele) dönüştürdü.
تَفْضِيل ; tafdîl ; üstün tutma, karşılaştırma ; preference, comparison ; i
تَصِفُ ; tasıfu ; anlatıyor (dişil), anlatıyorsun ; it describes, you describe ; f ; n=Mazisi: وَصَفَ (vasafa) anlattı, betimledi.
اِسْتَمِعْ إِلَى الْكَلِمَاتِ الْآتِيَةِ وَاكْتُبْهَا دَاخِلَ الصُّورَةِ الْمُنَاسِبَةِ ; istemi‘ ile'l-kelimâti'l-âtiye ve'ktubhâ dâhile's-sûreti'l-munâsibe ; aşağıdaki kelimeleri dinle ve uygun resmin içine yaz ; listen to the following words and write them inside the suitable picture ; k
حَوِّلِ الْجُمَلَ الْآتِيَةَ إِلَى التَّفْضِيلِ كَمَا فِي النَّمُوذَجِ ; havvili'l-cumele'l-âtiyete ile't-tafdîli kemâ fi'n-nemûzec ; aşağıdaki cümleleri örnekteki gibi karşılaştırma cümlesine çevir ; turn the following sentences into comparisons as in the example ; k
اُكْتُبِ اللَّوْنَ الْمُنَاسِبَ كَمَا فِي النَّمُوذَجِ ; uktubi'l-levne'l-munâsibe kemâ fi'n-nemûzec ; örnekteki gibi uygun rengi yaz ; write the suitable color as in the example ; k
اُكْتُبْ خَمْسَ جُمَلٍ تَصِفُ مَا فِي الصُّورَةِ ; uktub hamse cumelin tasıfu mâ fi's-sûra ; resimdekileri anlatan beş cümle yaz ; write five sentences describing what is in the picture ; k

# Ev (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 1, 13. ders)
أُرَتِّبُ ; urettibu ; düzenliyorum, topluyorum ; I arrange, I tidy up ; f ; n=Mazisi: رَتَّبَ (rettebe) düzenledi.
وَضَعْتُ ; veda‘tu ; koydum ; I put ; f ; n=Mazisi: وَضَعَ (veda‘a) koydu.
دُرْج ; durc ; çekmece ; drawer ; i
مِغْسَلَة ; miğsele ; lavabo ; washbasin, sink ; i
كَنَبَة ; kenebe ; kanepe ; sofa ; i
مِدْفَأَة ; midfe'e ; soba, ısıtıcı ; heater ; i
حَوْض ; havd ; küvet, leğen, havuz ; basin, bathtub ; i
أَسْتَأْجِرُ ; este'ciru ; kiralıyorum ; I rent ; f ; n=Mazisi: اِسْتَأْجَرَ (iste'cera) kiraladı.
طَابَق ; tâbak ; kat ; floor, storey ; i
خِزَانَة الْمَلَابِسِ ; hizânetu'l-melâbis ; elbise dolabı, gardırop ; wardrobe ; i
خِزَانَة الصُّحُونِ ; hizânetu's-suhûn ; tabak dolabı ; cupboard for dishes ; i
غُرْفَة الْجُلُوسِ ; ğurfetu'l-culûs ; oturma odası ; living room ; i
غُرْفَة الضُّيُوفِ ; ğurfetu'd-duyûf ; misafir odası ; guest room ; i
غُرْفَة الطَّعَامِ ; ğurfetu't-ta‘âm ; yemek odası ; dining room ; i
كَمْ غُرْفَةً فِي بَيْتِكَ ; kem ğurfeten fî beytik ; evinde kaç oda var ; how many rooms are in your house ; k
تَفْعَلُ ; tef‘alu ; yapıyorsun ; you do ; f ; n=Mazisi: فَعَلَ (fe‘ale) yaptı. مَاذَا تَفْعَلُ: ne yapıyorsun?
أَسْتَعِدُّ ; este‘iddu ; hazırlanıyorum ; I get ready ; f ; n=Mazisi: اِسْتَعَدَّ (iste‘adde) hazırlandı. أَسْتَعِدُّ لِلنَّوْمِ: uyumaya hazırlanıyorum.
نَوْم ; nevm ; uyku ; sleep ; i
أَوْرَاق ; evrâk ; kâğıtlar, belgeler ; papers ; i ; n=Tekili: وَرَقَة (varaka).
بَحَثْتَ ; bahaste ; aradın ; you searched ; f ; n=Mazisi: بَحَثَ (bahase) aradı. بَحَثَ عَنْ: -i aradı.
لَمْ أَجِدْهُ ; lem ecidhu ; onu bulamadım ; I didn't find it ; k
تَفْعَلِينَ ; tef‘alîne ; yapıyorsun (kadına) ; you do (f.) ; f ; n=Mazisi: فَعَلَ (fe‘ale) yaptı.
أُحَضِّرُ ; uhaddıru ; hazırlıyorum ; I prepare ; f ; n=Mazisi: حَضَّرَ (haddara) hazırladı.
أَخْرِجْ ; ahric ; çıkar ; take out ; f ; n=Mazisi: أَخْرَجَ (ahrace) çıkardı.
إِبْرِيقُ الشَّايِ ; ibrîku'ş-şây ; çaydanlık, demlik ; teapot ; i
كُؤُوس ; ku'ûs ; bardaklar ; glasses ; i ; n=Tekili: كَأْس (ke's).
صَاحِب ; sâhib ; sahip ; owner ; i ; n=صَاحِبُ الْمَكْتَبِ: büronun sahibi.
غُرَف ; ğuraf ; odalar ; rooms ; i ; n=Tekili: غُرْفَة (ğurfe).
شَوَارِع ; şevâri‘ ; caddeler, sokaklar ; streets ; i ; n=Tekili: شَارِع (şâri‘).
تَكُونُ ; tekûnu ; olur (dişil), olursun ; she is, you are ; f ; n=Mazisi: كَانَ (kâne) idi. أَنْ تَكُونَ: olması.
طَرَف ; taraf ; uç, kenar ; edge ; i ; n=طَرَفُ الْمَدِينَةِ: şehrin kenarı.
السَّابِع ; es-sâbi‘ ; yedinci ; the seventh ; s ; n=Dişili: السَّابِعَة (es-sâbi‘a).
يَحْتَاجُ ; yahtâcu ; ihtiyacı var ; he needs ; f ; n=Mazisi: اِحْتَاجَ (ihtâce). يَحْتَاجُ إِلَى: -e ihtiyacı var.
الَّتِي ; elletî ; ki o (dişil) ; which, who (f.) ; z ; n=Erkeği: الَّذِي (ellezî). الشُّقَّةُ الَّتِي يُرِيدُهَا: istediği daire.
يُرِيدُ ; yurîdu ; istiyor ; he wants ; f ; n=Mazisi: أَرَادَ (erâde) istedi.
سَيَرَى ; seyerâ ; görecek ; he will see ; f ; n=Mazisi: رَأَى (raâ) gördü.
زُمَلَاء ; zumelâ' ; arkadaşlar (sınıf, iş) ; classmates, colleagues ; i ; n=Tekili: زَمِيل (zemîl).
صِفْ ; sıf ; anlat, betimle ; describe ; f ; n=Mazisi: وَصَفَ (vasafa) anlattı.
الَّذِي ; ellezî ; ki o ; which, who ; z ; n=Dişili: الَّتِي (elletî). الْبَيْتُ الَّذِي: o ev ki, -an ev.
تَتَمَنَّى ; tetemennâ ; diliyorsun, istiyorsun ; you wish ; f ; n=Mazisi: تَمَنَّى (temennâ) diledi.
سِتّ ; sitt ; altı (dişil isimlerle) ; six ; i ; n=سِتُّ جُمَلٍ: altı cümle.
سِين ; sîn ; sin harfi (س) ; the letter sin ; i
صَاد ; sâd ; sad harfi (ص) ; the letter sad ; i
اُكْتُبْ رَقْمَ الْكَلِمَةِ الْمُنَاسِبَةِ ; uktub rakme'l-kelimeti'l-munâsibe ; uygun kelimenin numarasını yaz ; write the number of the suitable word ; k
صِفْ غُرْفَةً فِي بَيْتِكَ ; sıf ğurfeten fî beytik ; evindeki bir odayı anlat ; describe a room in your house ; k
صِفِ الْبَيْتَ الَّذِي تَتَمَنَّى أَنْ تَسْكُنَ فِيهِ فِي سِتِّ جُمَلٍ ; sıfi'l-beyte'llezî tetemennâ en teskune fîhi fî sitti cumel ; oturmak istediğin evi altı cümleyle anlat ; describe the house you wish to live in, in six sentences ; k
اُكْتُبْ ثَلَاثَ كَلِمَاتٍ فِيهَا سِينٌ ; uktub selâse kelimâtin fîhâ sîn ; içinde sin (س) olan üç kelime yaz ; write three words that contain sin ; k
اُكْتُبْ ثَلَاثَ كَلِمَاتٍ فِيهَا صَادٌ ; uktub selâse kelimâtin fîhâ sâd ; içinde sad (ص) olan üç kelime yaz ; write three words that contain sad ; k
`;
