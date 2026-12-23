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
مَقْلِيّ ; maklî ; kızartılmış ; fried ; s ; n=Dişili: مَقْلِيَّة (makliyye). بَطَاطَا مَقْلِيَّةٌ: patates kızartması.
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

# Alışveriş (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 1. ders)
قِصَص ; kısas ; hikâyeler ; stories ; i ; n=Tekili: قِصَّة (kıssa).
أَسْعَار ; es‘âr ; fiyatlar ; prices ; i ; n=Tekili: سِعْر (si‘r).
أَتَسَوَّقُ ; etesevveku ; alışveriş yapıyorum ; I shop ; f ; n=Mazisi: تَسَوَّقَ (tesevveka) alışveriş yaptı.
أَظُنُّ ; ezunnu ; sanıyorum, zannediyorum ; I think, I suppose ; f ; n=Mazisi: ظَنَّ (zanne) sandı.
كِيلُوَات ; kîluvât ; kilolar ; kilos ; i ; n=Tekili: كِيلُو (kîlû).
السُّوق الْمَرْكَزِيّ ; es-sûku'l-merkezî ; alışveriş merkezi ; shopping center, mall ; i
أَسْمَاءُ الْإِشَارَةِ ; esmâu'l-işâra ; işaret isimleri (bu, şu gibi) ; demonstrative pronouns ; i ; n=Tekili: اسْمُ الْإِشَارَةِ (ismu'l-işâra).
قِسْم ; kısm ; bölüm, reyon ; section, department ; i ; n=Çoğulu: أَقْسَام (aksâm). قِسْمُ الْكُتُبِ: kitap reyonu.
كُتُب ; kutub ; kitaplar ; books ; i ; n=Tekili: كِتَاب (kitâb).
أَلْبِسَة ; elbise ; giysiler ; clothes ; i ; n=Tekili: لِبَاس (libâs).
أَزْيَاء ; ezyâ' ; moda giysiler, kıyafetler ; fashion, outfits ; i ; n=Tekili: زِيّ (ziyy).
مُلَوَّن ; mulevven ; renkli ; colorful ; s ; n=Dişili: مُلَوَّنَة (mulevvene). أَزْيَاءٌ مُلَوَّنَةٌ: renkli kıyafetler.
خُصُومَات ; husûmât ; indirimler ; discounts ; i ; n=Tekili: خَصْم (hasm).
خُضْرَاوَات ; hudrâvât ; sebzeler ; vegetables ; i ; n=Tekili: خُضْرَة (hudra).
أَطْفَال ; etfâl ; çocuklar ; children ; i ; n=Tekili: طِفْل (tifl).
الثَّالِث ; es-sâlis ; üçüncü ; the third ; s ; n=Dişili: الثَّالِثَة (es-sâlise).
هٰذَانِ ; hâzâni ; bu ikisi (erkek) ; these two (m.) ; z ; n=Dişili: هَاتَانِ (hâtâni).
جُنَيْه ; cuneyh ; cüneyh (Mısır lirası) ; pound (currency) ; i ; n=بِعِشْرِينَ جُنَيْهًا: yirmi cüneyhe.
تَشْتَرِي ; teşterî ; satın alıyorsun, satın alıyor (dişil) ; you buy, she buys ; f ; n=Mazisi: اِشْتَرَى (iştera) satın aldı.
طَالِبَانِ ; tâlibâni ; iki öğrenci ; two students ; i ; n=Tekili: طَالِب (tâlib).
طُلَّاب ; tullâb ; öğrenciler ; students ; i ; n=Tekili: طَالِب (tâlib).
هَاتَانِ ; hâtâni ; bu ikisi (dişil) ; these two (f.) ; z ; n=Erkeği: هٰذَانِ (hâzâni).
طَالِبَتَانِ ; tâlibetâni ; iki kız öğrenci ; two female students ; i ; n=Tekili: طَالِبَة (tâlibe).
طَالِبَات ; tâlibât ; kız öğrenciler ; female students ; i ; n=Tekili: طَالِبَة (tâlibe).
مُفْرَد ; mufred ; tekil ; singular ; i
مُثَنًّى ; musennâ ; ikil (iki kişi ya da şey) ; dual ; i
جَمْع ; cem‘ ; çoğul ; plural ; i
تَسَوَّقْتَ ; tesevvakte ; alışveriş yaptın ; you shopped ; f ; n=Mazisi: تَسَوَّقَ (tesevveka) alışveriş yaptı.
لُحُوم ; luhûm ; etler ; meats ; i ; n=Tekili: لَحْم (lahm).
مِنْ أَيْنَ ; min eyne ; nereden ; from where ; k
تَتَسَوَّقُ ; tetesevveku ; alışveriş yapıyorsun ; you shop ; f ; n=Mazisi: تَسَوَّقَ (tesevveka) alışveriş yaptı.
يَتَسَوَّقُ ; yetesevveku ; alışveriş yapıyor ; he shops ; f ; n=Mazisi: تَسَوَّقَ (tesevveka) alışveriş yaptı.
ثِيَاب ; siyâb ; elbiseler, giysiler ; clothes ; i ; n=Tekili: ثَوْب (sevb).
بَنْدُورَة ; bendûra ; domates ; tomato ; i ; n=طَمَاطِم (tamâtım) da denir.
مِئَتَانِ ; mi'etâni ; iki yüz ; two hundred ; i ; n=Tekili: مِئَة (mi'e) yüz.
خِيَار ; hıyâr ; salatalık ; cucumber ; i
آخَر ; âhar ; başka, diğer ; other, another ; s ; n=Dişili: أُخْرَى (uhrâ). شَيْئًا آخَرَ: başka bir şey.
قَائِمَة ; kâime ; liste ; list ; i
مُرَادِف ; murâdif ; eş anlamlı ; synonym ; i ; n=Çoğulu: مُرَادِفَات (murâdifât).
صَحّ ; sahh ; doğru ; correct ; i ; n=صَحّ / خَطَأ: doğru / yanlış.
اِشْتَرِكْ ; iştarik ; katıl ; take part ; f ; n=Mazisi: اِشْتَرَكَ (iştereke) katıldı.
مُحَادَثَة ; muhâdese ; konuşma, sohbet ; conversation ; i
رَتِّبْ ; rattib ; sırala, düzenle ; arrange ; f ; n=Mazisi: رَتَّبَ (rettebe) düzenledi.
تُكَوِّنُ ; tukevvinu ; oluşturuyorsun ; you form ; f ; n=Mazisi: كَوَّنَ (kevvene) oluşturdu. لِتُكَوِّنَ: oluşturmak için.
اُكْتُبِ اسْمَ الْإِشَارَةِ الْمُنَاسِبَ فِي الْفَرَاغِ ; uktubi'sme'l-işârati'l-munâsibe fi'l-ferâğ ; boşluğa uygun işaret ismini yaz ; write the suitable demonstrative in the blank ; k
اُكْتُبْ أَسْئِلَةً مُنَاسِبَةً لِلْأَجْوِبَةِ الْآتِيَةِ ; uktub es'ileten munâsibeten li'l-ecvibeti'l-âtiye ; aşağıdaki cevaplara uygun sorular yaz ; write suitable questions for the following answers ; k
صِلِ الْكَلِمَاتِ بِمُرَادِفَاتِهَا ; sıli'l-kelimâti bi-murâdifâtihâ ; kelimeleri eş anlamlılarıyla eşleştir ; match the words with their synonyms ; k
اِسْتَمِعْ وَأَجِبْ وَتَحَدَّثْ ; istemi‘ ve ecib ve tehaddes ; dinle, cevap ver ve konuş ; listen, answer and speak ; k
اِسْتَمِعْ إِلَى الْحِوَارِ ثُمَّ أَجِبْ ; istemi‘ ile'l-hıvâri summe ecib ; diyaloğu dinle, sonra cevap ver ; listen to the dialogue, then answer ; k
اِشْتَرِكْ مَعَ زَمِيلِكَ فِي مُحَادَثَةِ تَسَوُّقٍ ; iştarik me‘a zemîlike fî muhâdeseti tesevvuk ; arkadaşınla bir alışveriş konuşmasına katıl ; take part in a shopping conversation with your classmate ; k
رَتِّبِ الْكَلِمَاتِ الْآتِيَةَ لِتُكَوِّنَ مِنْهَا جُمْلَةً ; rattibi'l-kelimâti'l-âtiye li-tukevvine minhâ cumle ; aşağıdaki kelimeleri sıralayıp onlardan bir cümle kur ; arrange the following words to make a sentence ; k

# Gelecek (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 2. ders)
يُصْبِحُ ; yusbihu ; oluyor, sabahlıyor ; he becomes ; f ; n=Mazisi: أَصْبَحَ (asbaha) oldu.
يَتَحَدَّثُ ; yetehaddesu ; konuşuyor ; he talks ; f ; n=Mazisi: تَحَدَّثَ (tehaddese) konuştu. يَتَحَدَّثُ عَنْ: ...den bahsediyor.
أَحْلُمُ ; ahlumu ; hayal ediyorum, rüya görüyorum ; I dream ; f ; n=Mazisi: حَلَمَ (haleme) rüya gördü. أَحْلُمُ بِأَنْ: ...meyi hayal ediyorum.
أُخَطِّطُ ; uhattitu ; planlıyorum ; I plan ; f ; n=Mazisi: خَطَّطَ (hattata) planladı.
أُتَابِعُ ; utâbi‘u ; devam ediyorum, takip ediyorum ; I continue, I follow ; f ; n=Mazisi: تَابَعَ (tâbe‘a) devam etti. أُتَابِعُ الدِّرَاسَةَ: okumaya devam ediyorum.
نَجَاح ; necâh ; başarı ; success ; i
طُمُوحَات ; tumûhât ; hedefler, istekler ; ambitions ; i ; n=Tekili: طُمُوح (tumûh).
أَحْلَام ; ahlâm ; rüyalar, hayaller ; dreams ; i ; n=Tekili: حُلْم (hulm).
يُفَكِّرُ ; yufekkiru ; düşünüyor ; he thinks ; f ; n=Mazisi: فَكَّرَ (fekkera) düşündü. يُفَكِّرُ فِي: ...i düşünüyor.
تَخَرُّج ; teharruc ; mezuniyet ; graduation ; i ; n=بَعْدَ التَّخَرُّجِ: mezuniyetten sonra.
خُطَّة ; hutta ; plan ; plan ; i ; n=Çoğulu: خُطَط (hutat).
تُحَضِّرُ ; tuhaddiru ; hazırlıyorsun ; you prepare ; f ; n=Mazisi: حَضَّرَ (haddara) hazırladı.
يَحْصُلُ عَلَى ; yahsulu ‘alâ ; elde ediyor, kazanıyor ; he gets, he obtains ; f ; n=Mazisi: حَصَلَ عَلَى (hasala ‘alâ) elde etti.
الدِّرَاسَات الْعُلْيَا ; ed-dirâsâtu'l-‘ulyâ ; lisansüstü eğitim (yüksek lisans, doktora) ; graduate studies ; i
مُسْتَقْبَل ; mustakbel ; gelecek ; future ; i ; n=فِي الْمُسْتَقْبَلِ: gelecekte. فِعْلٌ مُسْتَقْبَلٌ: gelecek zaman fiili.
سَوْفَ ; sevfe ; -ecek, -acak (gelecek zaman) ; will ; h ; n=سَوْفَ أَذْهَبُ: gideceğim. Fiilin başına gelen سَـ de aynı anlamı verir.
اُذْكُرْ ; uzkur ; söyle, belirt ; mention ; f ; n=Mazisi: ذَكَرَ (zekera) andı, söyledi.
سَيُصْبِحُ ; seyusbihu ; olacak ; he will become ; f ; n=Mazisi: أَصْبَحَ (asbaha) oldu.
يَفْعَلُ ; yef‘alu ; yapıyor ; he does ; f ; n=Mazisi: فَعَلَ (fe‘ale) yaptı. مَاذَا سَوْفَ يَفْعَلُ: ne yapacak?
سَيَكُونُ ; seyekûnu ; olacak ; he will be ; f ; n=Mazisi: كَانَ (kâne) idi, oldu.
سَيَحْصُلُ ; seyahsulu ; elde edecek ; he will get ; f ; n=Mazisi: حَصَلَ (hasala) elde etti. سَيَحْصُلُ عَلَى: ...i elde edecek.
كُنْتَ ; kunte ; idin, -daydın ; you were ; f ; n=Mazisi: كَانَ (kâne) idi. عِنْدَمَا كُنْتَ صَغِيرًا: sen küçükken.
تَدُلُّ ; tedullu ; gösteriyor, işaret ediyor ; it indicates ; f ; n=Mazisi: دَلَّ (delle) gösterdi. عَلَى مَاذَا تَدُلُّ: neyi gösteriyor?
مُضَارِع ; mudâri‘ ; şimdiki ve geniş zaman (fiil) ; present tense (verb) ; s ; n=فِعْلٌ مُضَارِعٌ: muzari fiil (şimdiki ve geniş zaman fiili).
مِثَال ; misâl ; örnek ; example ; i ; n=Çoğulu: أَمْثِلَة (emsile).
يَذْهَبُ ; yezhebu ; gidiyor ; he goes ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
سَيَذْهَبُ ; seyezhebu ; gidecek ; he will go ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
يُسَافِرُ ; yusâfiru ; yolculuk ediyor ; he travels ; f ; n=Mazisi: سَافَرَ (sâfera) yolculuk etti.
سَيُسَافِرُ ; seyusâfiru ; yolculuk edecek ; he will travel ; f ; n=Mazisi: سَافَرَ (sâfera) yolculuk etti.
تُونِس ; tûnis ; Tunus ; Tunisia ; i
تَزُورُ ; tezûru ; ziyaret ediyor (kadın) ; she visits ; f ; n=Mazisi: زَارَ (zâre) ziyaret etti.
تَأْخُذُ ; te'huzu ; alıyor (kadın) ; she takes ; f ; n=Mazisi: أَخَذَ (ehaze) aldı.
يَسْمَعُ ; yesme‘u ; duyuyor ; he hears ; f ; n=Mazisi: سَمِعَ (semi‘a) duydu.
يَنْظُرُ ; yenzuru ; bakıyor ; he looks ; f ; n=Mazisi: نَظَرَ (nazara) baktı.
يُشَاهِدُ ; yuşâhidu ; izliyor ; he watches ; f ; n=Mazisi: شَاهَدَ (şâhede) izledi.
شَاهِدْ ; şâhid ; izle, seyret ; watch ; f ; n=Mazisi: شَاهَدَ (şâhede) izledi.
أُصْبِحُ ; usbihu ; oluyorum ; I become ; f ; n=Mazisi: أَصْبَحَ (asbaha) oldu. أَحْلُمُ بِأَنْ أُصْبِحَ أُسْتَاذًا: profesör olmayı hayal ediyorum.
سَتَعْمَلُ ; seta‘melu ; çalışacaksın, yapacaksın ; you will work, you will do ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı. مَاذَا سَتَعْمَلُ: ne yapacaksın?
مَعْمَل ; ma‘mel ; atölye, imalathane ; workshop, factory ; i ; n=Çoğulu: مَعَامِل (me‘âmil).
صِنَاعَة ; sınâ‘a ; yapım, sanayi ; manufacturing, industry ; i ; n=صِنَاعَةُ الْحَقَائِبِ: çanta yapımı.
حَقَائِب ; hakâib ; çantalar ; bags ; i ; n=Tekili: حَقِيبَة (hakîbe).
عِنْدَهُ ; ‘indehû ; onda var ; he has ; h ; n=عِنْدِي: bende var. عِنْدَكَ: sende var.
شَرِكَة ; şirke ; şirket ; company ; i ; n=Çoğulu: شَرِكَات (şirkât).
لَنْ ; len ; -meyecek, -mayacak (gelecekte olumsuz) ; will not ; h ; n=لَنْ أَعْمَلَ: çalışmayacağım. Ardından gelen fiil üstün (fetha) alır.
سَيَعْمَلُ ; seya‘melu ; çalışacak, yapacak ; he will work, he will do ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı.
لَمْ ; lem ; -medi, -madı (geçmişte olumsuz) ; did not ; h ; n=لَمْ أَعْمَلْ: çalışmadım. Ardından muzari fiil gelir.
عَمِلْتُ ; ‘amiltu ; çalıştım, yaptım ; I worked, I did ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı. مَا عَمِلْتُ: çalışmadım.
شَرِبْتُ ; şeribtu ; içtim ; I drank ; f ; n=Mazisi: شَرِبَ (şeribe) içti.
نَفْي ; nefy ; olumsuzluk ; negation ; i ; n=نَفْيُ الْفِعْلِ: fiilin olumsuzu.
مَاضٍ ; mâdın ; geçmiş, geçen ; past, last ; s ; n=Belirli hali: الْمَاضِي (el-mâdî). الْأُسْبُوعُ الْمَاضِي: geçen hafta. فِعْلٌ مَاضٍ: geçmiş zaman fiili.
اِعْمَلْ ; i‘mel ; çalış, yap ; work, do ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı.
خَطَّطْتُ ; hattattu ; planladım ; I planned ; f ; n=Mazisi: خَطَّطَ (hattata) planladı.
أَتَخَرَّجُ ; eteharracu ; mezun oluyorum ; I graduate ; f ; n=Mazisi: تَخَرَّجَ (teharrace) mezun oldu.
سَأَتَخَرَّجُ ; se'eteharracu ; mezun olacağım ; I will graduate ; f ; n=Mazisi: تَخَرَّجَ (teharrace) mezun oldu.
تَخَرَّجْتُ ; teharractu ; mezun oldum ; I graduated ; f ; n=Mazisi: تَخَرَّجَ (teharrace) mezun oldu.
يَزُورُ ; yezûru ; ziyaret ediyor ; he visits ; f ; n=Mazisi: زَارَ (zâre) ziyaret etti.
شَاهَدْتُ ; şâhedtu ; izledim ; I watched ; f ; n=Mazisi: شَاهَدَ (şâhede) izledi.
تَحْضُرُ ; tahduru ; katılıyor (kadın) ; she attends ; f ; n=Mazisi: حَضَرَ (hadara) geldi, katıldı. تَحْضُرُ دُرُوسَهَا: derslerine katılıyor.
دُرُوس ; durûs ; dersler ; lessons ; i ; n=Tekili: دَرْس (ders).
كَانَتْ ; kânet ; idi (kadın) ; she was ; f ; n=Mazisi: كَانَ (kâne) idi. كَانَتْ مَرِيضَةً: hastaydı.
تَأَخَّرَتْ ; teahharat ; gecikti (dişil) ; she was late, it was delayed ; f ; n=Mazisi: تَأَخَّرَ (teahhara) gecikti. تَأَخَّرَتِ الطَّائِرَةُ: uçak gecikti.
خَرَجْتُ ; haractu ; çıktım ; I went out ; f ; n=Mazisi: خَرَجَ (harace) çıktı.
أَعْرِفُ ; a‘rifu ; biliyorum, tanıyorum ; I know ; f ; n=Mazisi: عَرَفَ (‘arafe) bildi. لَا أَعْرِفُ: bilmiyorum.
تَخَرَّجَ ; teharrace ; mezun oldu ; he graduated ; f ; mu=يَتَخَرَّجُ/yeteharracu
تَحْلُمُ ; tahlumu ; hayal ediyor (kadın) ; she dreams ; f ; n=Mazisi: حَلَمَ (haleme) rüya gördü. تَحْلُمُ بِأَنْ: ...meyi hayal ediyor.
يُخَطِّطُ ; yuhattitu ; planlıyor ; he plans ; f ; n=Mazisi: خَطَّطَ (hattata) planladı.
سَأُتَابِعُ ; se'utâbi‘u ; devam edeceğim ; I will continue ; f ; n=Mazisi: تَابَعَ (tâbe‘a) devam etti.
فِيمَا ; fîmâ ; -de, içinde (فِي + مَا) ; in what ; h ; n=فِيمَا يَأْتِي: aşağıdakilerde.
مُسْتَخْدِمًا ; mustahdimen ; kullanarak ; using ; z ; n=Mazisi: اِسْتَخْدَمَ (istahdeme) kullandı.
قَوْس ; kavs ; parantez, yay ; bracket ; i ; n=İkili: قَوْسَانِ (kavsâni). بَيْنَ قَوْسَيْنِ: parantez içinde.
اُكْتُبِ السِّينَ قَبْلَ الْفِعْلِ الْمُضَارِعِ فِي الْجُمَلِ الْآتِيَةِ كَمَا فِي النَّمُوذَجِ ; uktubi's-sîne kable'l-fi‘li'l-mudâri‘i fi'l-cumeli'l-âtiyeti kemâ fi'n-nemûzec ; aşağıdaki cümlelerde muzari fiilin önüne sin harfini yaz, örnekteki gibi ; write the letter sin before the present tense verb in the following sentences, as in the example ; k
ضَعْ سَوْفَ أَمَامَ الْفِعْلِ الْمُنَاسِبِ فِيمَا يَأْتِي ; da‘ sevfe emâme'l-fi‘li'l-munâsibi fîmâ ye'tî ; aşağıdakilerde uygun fiilin önüne sevfe koy ; put sawfa before the suitable verb in the following ; k
أَعِدِ الْحِوَارَ مَعَ زُمَلَائِكَ ; e‘idi'l-hivâra me‘a zumelâike ; diyaloğu arkadaşlarınla tekrarla ; repeat the dialogue with your classmates ; k
اِشْتَرِكْ مَعَ زَمِيلِكَ فِي حِوَارٍ مُسْتَخْدِمًا مَا يَأْتِي ; iştarik me‘a zemîlike fî hivârin mustahdimen mâ ye'tî ; aşağıdakileri kullanarak arkadaşınla bir diyalog kur ; make a dialogue with your classmate using the following ; k
ضَعِ الْكَلِمَةَ الْمُنَاسِبَةَ مِمَّا بَيْنَ قَوْسَيْنِ فِي الْفَرَاغِ ; da‘i'l-kelimete'l-munâsibete mimmâ beyne kavseyni fi'l-ferâğ ; parantez içindekilerden uygun kelimeyi boşluğa koy ; put the suitable word from the brackets in the blank ; k
اُكْتُبْ جُمْلَةً ; uktub cumleten ; bir cümle yaz ; write a sentence ; k
اُكْتُبْ عَكْسَ الْكَلِمَاتِ الْآتِيَةِ ; uktub ‘akse'l-kelimâti'l-âtiye ; aşağıdaki kelimelerin zıttını yaz ; write the opposites of the following words ; k

# Yılın bölümleri (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 3. ders)
يُمْضِي ; yumdî ; geçiriyor (zaman) ; he spends (time) ; f ; n=Mazisi: أَمْضَى (emdâ) geçirdi.
حَرّ ; harr ; sıcak, sıcaklık ; heat ; i
تَسْقُطُ ; teskutu ; düşüyor (dişil) ; it falls ; f ; n=Mazisi: سَقَطَ (sakata) düştü. تَسْقُطُ الْأَوْرَاقُ: yapraklar düşüyor.
أَزْهَار ; ezhâr ; çiçekler ; flowers ; i ; n=Tekili: زَهْرَة (zehra).
أَيَّام ; eyyâm ; günler ; days ; i ; n=Tekili: يَوْم (yevm).
شُهُور ; şuhûr ; aylar ; months ; i ; n=Tekili: شَهْر (şehr). Diğer çoğulu: أَشْهُر (eşhur).
إِجَازَة ; icâze ; izin, tatil ; holiday, leave ; i ; n=إِجَازَةُ الصَّيْفِ: yaz tatili.
مُنْعِش ; mun‘iş ; canlandırıcı, ferahlatıcı ; refreshing ; s
أُسَجِّلُ ; useccilu ; kaydediyorum, kaydettiriyorum ; I register ; f ; n=Mazisi: سَجَّلَ (seccele) kaydetti. أُرِيدُ أَنْ أُسَجِّلَ ابْنِي: oğlumu kaydettirmek istiyorum.
كَمْ عُمْرُكَ ; kem ‘umruke ; kaç yaşındasın? ; how old are you? ; k ; n=Kadına: كَمْ عُمْرُكِ. Cevap: عُمْرِي ... سَنَةً (... yaşındayım).
تَارِيخُ الْمِيلَادِ ; târîhu'l-mîlâd ; doğum tarihi ; date of birth ; i
أَقْسَامُ السَّنَةِ ; aksâmu's-sene ; yılın bölümleri ; parts of the year ; i ; n=Tekili: قِسْمُ السَّنَةِ.
أَشْهُر ; eşhur ; aylar ; months ; i ; n=Tekili: شَهْر (şehr). Diğer çoğulu: شُهُور (şuhûr).
فُصُول ; fusûl ; mevsimler ; seasons ; i ; n=Tekili: فَصْل (fasl).
صُوَر ; suvar ; resimler ; pictures ; i ; n=Tekili: صُورَة (sûra).
يُفَضِّلُونَ ; yufaddilûne ; tercih ediyorlar ; they prefer ; f ; n=Mazisi: فَضَّلَ (faddala) tercih etti.
يُمْضُونَ ; yumdûne ; geçiriyorlar (zaman) ; they spend (time) ; f ; n=Mazisi: أَمْضَى (emdâ) geçirdi.
مَنْظَر ; manzar ; manzara, görünüş ; view, scene ; i ; n=Çoğulu: مَنَاظِر (menâzir).
أَشْخَاص ; eşhâs ; kişiler ; persons ; i ; n=Tekili: شَخْص (şahs).
مُشَاهَدَة ; muşâhede ; izleme, seyretme ; watching ; i
آخَرُونَ ; âharûne ; diğerleri, başkaları ; others ; s ; n=Tekili: آخَر (âhar).
لَعِب ; la‘ib ; oyun, oynama ; playing ; i ; n=اللَّعِبُ بِالثَّلْجِ: kar oynamak.
جُلُوس ; culûs ; oturma ; sitting ; i ; n=الْجُلُوسُ قُرْبَ الْمِدْفَأَةِ: sobanın yanında oturmak.
أَجْمَل ; ecmel ; daha güzel, en güzel ; more beautiful, most beautiful ; s ; n=جَمِيل (cemîl) kelimesinden.
اِسْتِيقَاظ ; istîkâz ; uyanma ; waking up ; i
ذَهَاب ; zehâb ; gitme ; going ; i
قِرَاءَة ; kırâe ; okuma ; reading ; i
مِيلَاد ; mîlâd ; doğum ; birth ; i ; n=تَارِيخُ الْمِيلَادِ: doğum tarihi.
الْعَاشِر ; el-‘âşir ; onuncu ; tenth ; s ; n=Dişili: الْعَاشِرَة (el-‘âşira).
نَيْسَان ; neysân ; nisan ; April ; i
سِتَّ عَشْرَةَ ; sitte ‘aşrate ; on altı (dişil isimlerle) ; sixteen ; s ; n=Erkek isimlerle: سِتَّةَ عَشَرَ (sittete ‘aşera).
مَا تَارِيخُ مِيلَادِكَ ; mâ târîhu mîlâdike ; doğum tarihin ne? ; what is your date of birth? ; k
الْحَادِي عَشَرَ ; el-hâdî ‘aşera ; on birinci ; eleventh ; s ; n=Dişili: الْحَادِيَةَ عَشْرَةَ (el-hâdiyete ‘aşrate).
تَمُّوز ; temmûz ; temmuz ; July ; i
آب ; âb ; ağustos ; August ; i
آذَار ; âzâr ; mart ; March ; i
كَانُون الثَّانِي ; kânûnu's-sânî ; ocak ; January ; i
شُبَاط ; şubât ; şubat ; February ; i
أَيَّار ; eyyâr ; mayıs ; May ; i
حَزِيرَان ; hazîrân ; haziran ; June ; i
أَيْلُول ; eylûl ; eylül ; September ; i
تِشْرِين الْأَوَّل ; tişrînu'l-evvel ; ekim ; October ; i
تِشْرِين الثَّانِي ; tişrînu's-sânî ; kasım ; November ; i
كَانُون الْأَوَّل ; kânûnu'l-evvel ; aralık ; December ; i
تُمْضِي ; tumdî ; geçiriyorsun (zaman) ; you spend (time) ; f ; n=Mazisi: أَمْضَى (emdâ) geçirdi.
لَاحِظْ وَتَدَرَّبْ ; lâhız ve tederreb ; dikkat et ve alıştırma yap ; notice and practise ; k
اُكْتُبِ الْفَصْلَ الْمُنَاسِبَ لِكُلِّ صُورَةٍ ; uktubi'l-fasle'l-munâsibe li-kulli sûra ; her resme uygun mevsimi yaz ; write the suitable season for each picture ; k
صِلِ الْجُمَلَ الْآتِيَةَ بِالصُّورَةِ الْمُنَاسِبَةِ ; sıli'l-cumele'l-âtiyete bi's-sûreti'l-munâsibe ; aşağıdaki cümleleri uygun resimle eşleştir ; match the following sentences with the suitable picture ; k

# Kilo ve boy (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 4. ders)
سَمِين ; semîn ; şişman ; fat ; s ; n=Dişili: سَمِينَة (semîne).
يَزِيدُ ; yezîdu ; artıyor ; it increases ; f ; n=Mazisi: زَادَ (zâde) arttı. يَزِيدُ وَزْنِي: kilom artıyor.
يَنْقُصُ ; yenkusu ; azalıyor ; it decreases ; f ; n=Mazisi: نَقَصَ (nakasa) azaldı. يَنْقُصُ وَزْنِي: kilom azalıyor.
أُحَاوِلُ ; uhâvilu ; deniyorum, çabalıyorum ; I try ; f ; n=Mazisi: حَاوَلَ (hâvele) denedi.
أَرْكُضُ ; erkudu ; koşuyorum ; I run ; f ; n=Mazisi: رَكَضَ (rakada) koştu.
نَبَاتِيّ ; nebâtî ; vejetaryen, bitkisel ; vegetarian ; s ; n=Dişili: نَبَاتِيَّة (nebâtiyye).
تُخَفِّفُ ; tuhaffifu ; hafifletiyorsun, azaltıyorsun ; you reduce ; f ; n=Mazisi: خَفَّفَ (haffefe) hafifletti. تُخَفِّفُ وَزْنَكَ: kilo veriyorsun.
تَجْرِي ; tecrî ; koşuyorsun, koşuyor (kadın) ; you run, she runs ; f ; n=Mazisi: جَرَى (cerâ) koştu.
رَشَاقَة ; reşâka ; çeviklik, zindelik ; fitness, agility ; i
أَتَمَرَّنُ ; etemerranu ; antrenman yapıyorum ; I train, I exercise ; f ; n=Mazisi: تَمَرَّنَ (temerrane) antrenman yaptı.
صِحِّيّ ; sıhhî ; sağlıklı ; healthy ; s ; n=Dişili: صِحِّيَّة (sıhhiyye).
ضَارّ ; dârr ; zararlı ; harmful ; s ; n=Dişili: ضَارَّة (dârra).
عَضَلَات ; ‘adalât ; kaslar ; muscles ; i ; n=Tekili: عَضَلَة (‘adala).
عَرِيض ; ‘arîd ; geniş, enli ; wide, broad ; s ; n=Dişili: عَرِيضَة (‘arîda).
وَجَبَات دَسِمَة ; vecebât desime ; yağlı yemekler ; fatty meals ; i
تَبْتَعِدُ عَنْ ; tebte‘idu ‘an ; ...den uzak duruyorsun ; you stay away from ; f ; n=Mazisi: اِبْتَعَدَ عَنْ (ibte‘ade ‘an) uzak durdu.
كُرَةُ السَّلَّةِ ; kuratu's-selle ; basketbol ; basketball ; i
طُول ; tûl ; boy, uzunluk ; height, length ; i ; n=كَمْ طُولُكَ: boyun kaç?
أَصْبَحْتَ ; asbahte ; oldun ; you became ; f ; n=Mazisi: أَصْبَحَ (asbaha) oldu.
آكُلُ ; âkulu ; yiyorum ; I eat ; f ; n=Mazisi: أَكَلَ (ekele) yedi.
وَجَبَات ; vecebât ; öğünler, yemekler ; meals ; i ; n=Tekili: وَجْبَة (vecbe).
حَلَوِيَّات ; halaviyyât ; tatlılar ; sweets, desserts ; i
أُخَفِّفُ ; uhaffifu ; hafifletiyorum, azaltıyorum ; I reduce ; f ; n=Mazisi: خَفَّفَ (haffefe) hafifletti. أُخَفِّفُ وَزْنِي: kilo veriyorum.
حَاوِلْ ; hâvil ; dene, çalış ; try ; f ; n=Mazisi: حَاوَلَ (hâvele) denedi.
دَسِم ; desim ; yağlı ; fatty, rich ; s ; n=Dişili: دَسِمَة (desime). الْأَطْعِمَةُ الدَّسِمَةُ: yağlı yiyecekler.
تُمَارِسُ ; tumârisu ; yapıyorsun (spor) ; you practise ; f ; n=Mazisi: مَارَسَ (mârase) yaptı. تُمَارِسُ الرِّيَاضَةَ: spor yapıyorsun.
سَأُحَاوِلُ ; se'uhâvilu ; deneyeceğim ; I will try ; f ; n=Mazisi: حَاوَلَ (hâvele) denedi.
سَيَنْقُصُ ; seyenkusu ; azalacak ; it will decrease ; f ; n=Mazisi: نَقَصَ (nakasa) azaldı.
أَتَسَجَّلُ ; eteseccelu ; kaydoluyorum ; I register, I enroll ; f ; n=Mazisi: تَسَجَّلَ (teseccele) kaydoldu.
مُدَرِّب ; muderrib ; antrenör, eğitmen ; coach, trainer ; i ; n=Dişili: مُدَرِّبَة (muderribe).
تَحْتَاجُ ; tahtâcu ; ihtiyaç duyuyor (dişil), gerektiriyor ; it needs ; f ; n=Mazisi: اِحْتَاجَ (ihtâce) ihtiyaç duydu. تَحْتَاجُ إِلَى: ...e ihtiyacı var.
سَنْتِيمِتْر ; santîmitr ; santimetre ; centimeter ; i ; n=Kısaltması: سم.
تَأْكُلُ ; te'kulu ; yiyorsun ; you eat ; f ; n=Mazisi: أَكَلَ (ekele) yedi.
سَيُخَفِّفُ ; seyuhaffifu ; hafifletecek, azaltacak ; he will reduce ; f ; n=Mazisi: خَفَّفَ (haffefe) hafifletti.
كَمْ وَزْنُكَ ; kem veznuke ; kaç kilosun? ; how much do you weigh? ; k ; n=Cevap: وَزْنِي ... كِيلُو (... kiloyum).
كَمْ طُولُكَ ; kem tûluke ; boyun kaç? ; how tall are you? ; k ; n=Cevap: طُولِي ... سم (boyum ... santim).
مِتْر ; mitr ; metre ; meter ; i ; n=İkili: مِتْرَانِ (mitrâni) iki metre.
مَرَّات ; merrât ; kez, defa ; times ; i ; n=Tekili: مَرَّة (merra). ثَلَاثَ مَرَّاتٍ: üç kez.
أُحَافِظُ عَلَى ; uhâfizu ‘alâ ; koruyorum ; I keep, I maintain ; f ; n=Mazisi: حَافَظَ عَلَى (hâfeza ‘alâ) korudu.
أَبْتَعِدُ ; ebte‘idu ; uzak duruyorum ; I stay away ; f ; n=Mazisi: اِبْتَعَدَ (ibte‘ade) uzak durdu. أَبْتَعِدُ عَنْ: ...den uzak duruyorum.
سَتَذْهَبُ ; setezhebu ; gideceksin, gidecek (kadın) ; you will go, she will go ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
تَتَسَجَّلُ ; teteseccelu ; kaydoluyor (kadın) ; she registers ; f ; n=Mazisi: تَسَجَّلَ (teseccele) kaydoldu.
سَتَفْعَلُ ; setef‘alu ; yapacaksın ; you will do ; f ; n=Mazisi: فَعَلَ (fe‘ale) yaptı.
سَأَذْهَبُ ; se'ezhebu ; gideceğim ; I will go ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
يَوْمِيّ ; yevmî ; günlük ; daily ; s ; n=Dişili: يَوْمِيَّة (yevmiyye).
اِسْتَعِنْ ; ista‘in ; yardım al, faydalan ; use, seek help ; f ; n=Mazisi: اِسْتَعَانَ (ista‘âne) yardım aldı. اِسْتَعِنْ بِمَا يَأْتِي: aşağıdakilerden faydalan.
اِقْرَأِ الْجُمَلَ الْآتِيَةَ ; ikrai'l-cumele'l-âtiye ; aşağıdaki cümleleri oku ; read the following sentences ; k
اُكْتُبْ مَاذَا تَرَى فِي الصُّوَرِ الْآتِيَةِ ; uktub mâzâ terâ fi's-suveri'l-âtiye ; aşağıdaki resimlerde ne gördüğünü yaz ; write what you see in the following pictures ; k
اُكْتُبْ مُرَادِفَ الْكَلِمَاتِ الْآتِيَةِ ; uktub murâdife'l-kelimâti'l-âtiye ; aşağıdaki kelimelerin eş anlamlısını yaz ; write the synonyms of the following words ; k
اِشْتَرِكْ مَعَ زَمِيلِكَ فِي مُحَادَثَةٍ وَاسْتَعِنْ بِمَا يَأْتِي ; iştarik me‘a zemîlike fî muhâdesetin vesta‘in bimâ ye'tî ; aşağıdakilerden faydalanarak arkadaşınla konuş ; have a conversation with your classmate using the following ; k

# Köy ve şehir (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 5. ders)
مَزَارِع ; mezâri‘ ; çiftlikler ; farms ; i ; n=Tekili: مَزْرَعَة (mezra‘a).
بُسْتَان ; bustân ; bahçe, meyve bahçesi ; orchard, garden ; i ; n=Çoğulu: بَسَاتِين (besâtîn).
بَسَاتِين ; besâtîn ; bahçeler ; orchards, gardens ; i ; n=Tekili: بُسْتَان (bustân).
عَصَافِير ; ‘asâfîr ; kuşlar, serçeler ; birds, sparrows ; i ; n=Tekili: عُصْفُور (‘usfûr).
سُكَّان ; sukkân ; sakinler, nüfus ; inhabitants, population ; i ; n=Tekili: سَاكِن (sâkin).
ضُيُوف ; duyûf ; misafirler ; guests ; i ; n=Tekili: ضَيْف (dayf).
حَقْل ; hakl ; tarla ; field ; i ; n=Çoğulu: حُقُول (hukûl).
حَيّ ; hayy ; mahalle, semt ; neighborhood ; i ; n=Çoğulu: أَحْيَاء (ahyâ').
مِنْطَقَة ; mintaka ; bölge ; area, region ; i ; n=Çoğulu: مَنَاطِق (menâtık).
بُرْج ; burc ; kule, gökdelen ; tower ; i ; n=Çoğulu: أَبْرَاج (ebrâc).
مُنَظَّم ; munazzam ; düzenli ; organized, orderly ; s ; n=Dişili: مُنَظَّمَة (munazzama).
جِسْر ; cisr ; köprü ; bridge ; i ; n=Çoğulu: جُسُور (cusûr).
جُسُور ; cusûr ; köprüler ; bridges ; i ; n=Tekili: جِسْر (cisr).
نَفَق ; nefak ; tünel ; tunnel ; i ; n=Çoğulu: أَنْفَاق (enfâk).
أَنْفَاق ; enfâk ; tüneller ; tunnels ; i ; n=Tekili: نَفَق (nefak).
حَيَوَانَات أَلِيفَة ; hayevânât elîfe ; evcil hayvanlar ; pets, domestic animals ; i
مَرَاكِزُ الْحُكُومَةِ ; merâkizu'l-hukûme ; devlet daireleri ; government offices ; i ; n=Tekili: مَرْكَزُ الْحُكُومَةِ (merkezu'l-hukûme).
ضَمَائِرُ الْمِلْكِيَّةِ ; damâiru'l-milkiyye ; iyelik zamirleri ; possessive pronouns ; i ; n=كِتَابِي (kitabım), كِتَابُكَ (kitabın), كِتَابُهُ (kitabı) gibi.
عَيْش ; ‘ayş ; yaşama, yaşam ; living ; i ; n=الْعَيْشُ فِي الرِّيفِ: köyde yaşamak.
أَشُمُّ ; eşummu ; kokluyorum ; I smell ; f ; n=Mazisi: شَمَّ (şemme) kokladı. لِأَشُمَّ الْهَوَاءَ النَّظِيفَ: temiz hava almak için.
سَمِعْتُ ; semi‘tu ; duydum ; I heard ; f ; n=Mazisi: سَمِعَ (semi‘a) duydu.
تَغْرِيد ; tağrîd ; (kuş) ötüşü, cıvıltı ; chirping, birdsong ; i
نِمْتُ ; nimtu ; uyudum ; I slept ; f ; n=Mazisi: نَامَ (nâme) uyudu.
لَيْل ; leyl ; gece ; night ; i ; n=فِي اللَّيْلِ: gece, geceleyin.
جَلَسْتُ ; celestu ; oturdum ; I sat ; f ; n=Mazisi: جَلَسَ (celese) oturdu.
ذَهَبْتَ ; zehebte ; gittin ; you went ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
كِتَابُكُمَا ; kitâbukumâ ; ikinizin kitabı ; your book (two) ; i
كِتَابُكُنَّ ; kitâbukunne ; sizin kitabınız (kadınlar) ; your book (women) ; i
كِتَابُهُمَا ; kitâbuhumâ ; ikisinin kitabı ; their book (two) ; i
كِتَابُهُنَّ ; kitâbuhunne ; onların kitabı (kadınlar) ; their book (women) ; i
مُوَظَّفَات ; muvazzafât ; memureler, çalışanlar (kadın) ; employees (women) ; i ; n=Tekili: مُوَظَّفَة (muvazzafa).
مَلِك ; melik ; kral ; king ; i ; n=Çoğulu: مُلُوك (mulûk).
مُدُن ; mudun ; şehirler ; cities ; i ; n=Tekili: مَدِينَة (medîne).
هٰكَذَا ; hâkezâ ; böyle, bu şekilde ; like this, so ; z
أَسْوَاق ; esvâk ; çarşılar, pazarlar ; markets ; i ; n=Tekili: سُوق (sûk).
يَتَمَنَّى ; yetemennâ ; diliyor, istiyor ; he wishes ; f ; n=Mazisi: تَمَنَّى (temennâ) diledi.
يَقْضِي ; yakdî ; geçiriyor (vakit) ; he spends (time) ; f ; n=Mazisi: قَضَى (kadâ) geçirdi.
أَسْتَمِعُ ; estemi‘u ; dinliyorum ; I listen ; f ; n=Mazisi: اِسْتَمَعَ (istema‘a) dinledi. أَسْتَمِعُ إِلَى: ...i dinliyorum.
صَوْت ; savt ; ses ; sound, voice ; i ; n=Çoğulu: أَصْوَات (asvât).
أَسْمَاء ; esmâ' ; isimler ; names, nouns ; i ; n=Tekili: اِسْم (ism).
اُكْتُبِ الضَّمِيرَ الْمُنَاسِبَ مَكَانَ الْأَسْمَاءِ الَّتِي تَحْتَهَا خَطٌّ ; uktubi'd-damîra'l-munâsibe mekâne'l-esmâi'lletî tahtehâ hatt ; altı çizili isimlerin yerine uygun zamiri yaz ; write the suitable pronoun in place of the underlined nouns ; k

# Duygular (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 6. ders)
فَرِح ; ferih ; sevinçli, neşeli ; happy, glad ; s ; n=Dişili: فَرِحَة (feriha).
رَاضٍ ; râdın ; razı, memnun ; satisfied, content ; s ; n=Dişili: رَاضِيَة (râdiye). رَاضٍ عَنْ: ...den memnun.
مُكْتَئِب ; mukte'ib ; bunalımlı, depresif ; depressed ; s ; n=Dişili: مُكْتَئِبَة (mukte'ibe).
آمُلُ ; âmulu ; umuyorum, ümit ediyorum ; I hope ; f ; n=Mazisi: أَمَلَ (emele) umdu. آمُلُ أَنْ: ...meyi umuyorum.
أَشْعُرُ ; eş‘uru ; hissediyorum ; I feel ; f ; n=Mazisi: شَعَرَ (şa‘ara) hissetti. أَشْعُرُ بِالْقَلَقِ: endişe duyuyorum.
أَعْشَقُ ; a‘şaku ; çok seviyorum, bayılıyorum ; I adore ; f ; n=Mazisi: عَشِقَ (‘aşika) çok sevdi.
أَشْتَاقُ ; eştâku ; özlüyorum ; I miss ; f ; n=Mazisi: اِشْتَاقَ (iştâka) özledi. أَشْتَاقُ إِلَى: ...i özlüyorum.
أَخَافُ ; ehâfu ; korkuyorum ; I am afraid ; f ; n=Mazisi: خَافَ (hâfe) korktu. أَخَافُ مِنْ: ...den korkuyorum.
أَحْتَرِمُ ; ahterimu ; saygı duyuyorum ; I respect ; f ; n=Mazisi: اِحْتَرَمَ (ihterame) saygı duydu.
أَسْتَمْتِعُ ; estemti‘u ; keyif alıyorum, zevk alıyorum ; I enjoy ; f ; n=Mazisi: اِسْتَمْتَعَ (istemta‘a) zevk aldı. أَسْتَمْتِعُ بِـ: ...den keyif alıyorum.
مَلَل ; melel ; can sıkıntısı ; boredom ; i
أَتَمَنَّى لَكَ التَّوْفِيقَ ; etemennâ leke't-tevfîk ; sana başarılar dilerim ; I wish you success ; k
مَشَاعِر ; meşâ‘ir ; duygular ; feelings ; i ; n=Tekili: شُعُور (şu‘ûr).
إِعْلَانَات ; i‘lânât ; ilanlar, duyurular ; announcements, ads ; i ; n=Tekili: إِعْلَان (i‘lân).
أَرَاكَ ; erâke ; seni görüyorum ; I see you ; f ; n=Mazisi: رَأَى (raâ) gördü. أَرَاكَ فَرِحًا: seni sevinçli görüyorum.
نَجَحْتُ ; necahtu ; başardım, (sınavı) geçtim ; I succeeded, I passed ; f ; n=Mazisi: نَجَحَ (necaha) başardı.
نَتِيجَة ; netîce ; sonuç, not ; result ; i ; n=Çoğulu: نَتَائِج (netâic).
لَيْسَتْ ; leyset ; değil (dişil) ; is not (feminine) ; f ; n=Eril: لَيْسَ (leyse).
جَيِّدًا ; ceyyiden ; iyi, iyice ; well ; z
يَنْجَحُ ; yencehu ; başarıyor, (sınavı) geçiyor ; he succeeds ; f ; n=Mazisi: نَجَحَ (necaha) başardı.
تَبْحَثُ عَنْ ; tebhasu ‘an ; arıyor (kadın), arıyorsun ; she looks for, you look for ; f ; n=Mazisi: بَحَثَ عَنْ (bahase ‘an) aradı.
صَبِيّ ; sabiyy ; erkek çocuk ; boy ; i ; n=İkili: صَبِيَّانِ (sabiyyâni). Çoğulu: صِبْيَان (sıbyân).
نُحِبُّ ; nuhibbu ; seviyoruz ; we love ; f ; n=Mazisi: أَحَبَّ (ehabbe) sevdi.
قَلَق ; kalak ; endişe, kaygı ; anxiety, worry ; i ; n=أَشْعُرُ بِالْقَلَقِ: endişe duyuyorum.
يَسْتَطِيعُ ; yestetî‘u ; -ebiliyor, yapabiliyor ; he can ; f ; n=Mazisi: اِسْتَطَاعَ (istetâ‘a) yapabildi.
كَلَام ; kelâm ; konuşma, söz ; speech, talk ; i
يَتَكَلَّمُ ; yetekellemu ; konuşuyor ; he speaks ; f ; n=Mazisi: تَكَلَّمَ (tekelleme) konuştu.
يَدْرُسُ ; yedrusu ; ders çalışıyor, okuyor ; he studies ; f ; n=Mazisi: دَرَسَ (derese) ders çalıştı.
أَعْمَال ; a‘mâl ; işler ; works, chores ; i ; n=Tekili: عَمَل (‘amel). أَعْمَالُ الْمَنْزِلِ: ev işleri.
تَشْعُرُ ; teş‘uru ; hissediyor (kadın), hissediyorsun ; she feels, you feel ; f ; n=Mazisi: شَعَرَ (şa‘ara) hissetti.
يُسَاعِدُ ; yusâ‘idu ; yardım ediyor ; he helps ; f ; n=Mazisi: سَاعَدَ (sâ‘ade) yardım etti.
يَكْرَهُ ; yekrahu ; sevmiyor, nefret ediyor ; he hates ; f ; n=Mazisi: كَرِهَ (kerihe) nefret etti.
تَكَلُّم ; tekellum ; konuşma ; speaking ; i
يَشْعُرُ ; yeş‘uru ; hissediyor ; he feels ; f ; n=Mazisi: شَعَرَ (şa‘ara) hissetti.
طَوَالَ ; tavâle ; boyunca ; throughout ; z ; n=طَوَالَ اللَّيْلِ: gece boyunca.
يَعْشَقُ ; ya‘şaku ; çok seviyor, bayılıyor ; he adores ; f ; n=Mazisi: عَشِقَ (‘aşika) çok sevdi.
اِشْتَرِكْ مَعَ زَمِيلِكَ فِي حِوَارٍ كَمَا فِي النَّمُوذَجِ ; iştarik me‘a zemîlike fî hivârin kemâ fi'n-nemûzec ; örnekteki gibi arkadaşınla bir diyalog kur ; make a dialogue with your classmate as in the example ; k
اِقْرَأْ وَتَدَرَّبْ ; ikra' ve tederreb ; oku ve alıştırma yap ; read and practise ; k
اُكْتُبْ جُمْلَةً مُنَاسِبَةً لِلصُّوَرِ الْآتِيَةِ ; uktub cumleten munâsibeten li's-suveri'l-âtiye ; aşağıdaki resimlere uygun bir cümle yaz ; write a suitable sentence for the following pictures ; k

# Duyular (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 7. ders)
حَاسَّة ; hâsse ; duyu ; sense ; i ; n=Çoğulu: حَوَاسّ (havâss). حَاسَّةُ الشَّمِّ: koku alma duyusu.
رَائِحَة ; râiha ; koku ; smell ; i ; n=Çoğulu: رَوَائِح (revâih).
طَعْم ; ta‘m ; tat ; taste ; i
أَذُوقُ ; ezûku ; tadıyorum, tadına bakıyorum ; I taste ; f ; n=Mazisi: ذَاقَ (zâka) tattı.
أَنْظُرُ ; enzuru ; bakıyorum ; I look ; f ; n=Mazisi: نَظَرَ (nazara) baktı. أَنْظُرُ إِلَى: ...e bakıyorum.
أَسْمَعُ ; esme‘u ; duyuyorum ; I hear ; f ; n=Mazisi: سَمِعَ (semi‘a) duydu.
أَلْمِسُ ; elmisu ; dokunuyorum ; I touch ; f ; n=Mazisi: لَمَسَ (lemese) dokundu.
عَادَة ; ‘âde ; alışkanlık, âdet ; habit ; i ; n=Çoğulu: عَادَات (‘âdât). عَادَةً: genellikle.
مُتَشَابِه ; muteşâbih ; benzer, birbirine benzeyen ; similar ; s ; n=Dişili: مُتَشَابِهَة (muteşâbihe).
يُمَيِّزُ ; yumeyyizu ; ayırt ediyor ; he distinguishes ; f ; n=Mazisi: مَيَّزَ (meyyeze) ayırt etti. يُمَيِّزُ بَيْنَ: ...arasında ayrım yapıyor.
حَامِض ; hâmid ; ekşi ; sour ; s ; n=Dişili: حَامِضَة (hâmida).
حَوَاسّ ; havâss ; duyular ; senses ; i ; n=Tekili: حَاسَّة (hâsse).
الْحَوَاسّ الْخَمْس ; el-havâssu'l-hams ; beş duyu ; the five senses ; i
أَهَمّ ; ehemm ; daha önemli, en önemli ; more important, most important ; s ; n=مُهِمّ (muhimm) kelimesinden.
عُدْتُ ; ‘udtu ; döndüm ; I came back ; f ; n=Mazisi: عَادَ (‘âde) döndü.
تَذُوقُ ; tezûku ; tadıyorsun ; you taste ; f ; n=Mazisi: ذَاقَ (zâka) tattı.
سَتُغَيِّرُ ; setuğayyiru ; değiştireceksin ; you will change ; f ; n=Mazisi: غَيَّرَ (ğayyera) değiştirdi. سَتُغَيِّرُ رَأْيَكَ: fikrini değiştireceksin.
رَأْي ; ra'y ; fikir, görüş ; opinion ; i ; n=Çoğulu: آرَاء (ârâ').
تَعْلَمُ ; ta‘lemu ; biliyorsun ; you know ; f ; n=Mazisi: عَلِمَ (‘alime) bildi. هَلْ تَعْلَمُ: biliyor musun?
أَطِبَّاء ; etibbâ' ; doktorlar ; doctors ; i ; n=Tekili: طَبِيب (tabîb).
تَنَاوُل ; tenâvul ; yeme, alma ; eating, having (a meal) ; i ; n=تَنَاوُلُ الطَّعَامِ: yemek yeme.
سَتَأْكُلُ ; sete'kulu ; yiyeceksin ; you will eat ; f ; n=Mazisi: أَكَلَ (ekele) yedi.
سَتُصْبِحُ ; setusbihu ; olacaksın ; you will become ; f ; n=Mazisi: أَصْبَحَ (asbaha) oldu.
تُشَاهِدُ ; tuşâhidu ; izliyorsun ; you watch ; f ; n=Mazisi: شَاهَدَ (şâhede) izledi.
تَتَنَاوَلُ ; tetenâvelu ; yiyorsun, alıyorsun ; you eat, you have ; f ; n=Mazisi: تَنَاوَلَ (tenâvele) yedi, aldı.
تَلْمِسُ ; telmisu ; dokunuyorsun ; you touch ; f ; n=Mazisi: لَمَسَ (lemese) dokundu. لَا تَلْمِسِ النَّارَ: ateşe dokunma.
يَذُوقُ ; yezûku ; tadıyor ; he tastes ; f ; n=Mazisi: ذَاقَ (zâka) tattı.
عُضْو ; ‘udv ; organ, uzuv ; organ, limb ; i ; n=Çoğulu: أَعْضَاء (a‘dâ').
بَصَر ; basar ; görme ; sight ; i ; n=حَاسَّةُ الْبَصَرِ: görme duyusu.
يَرَى ; yerâ ; görüyor ; he sees ; f ; n=Mazisi: رَأَى (raâ) gördü.
شَمّ ; şemm ; koklama ; smell (sense) ; i ; n=حَاسَّةُ الشَّمِّ: koku alma duyusu.
يَشُمُّ ; yeşummu ; kokluyor ; he smells ; f ; n=Mazisi: شَمَّ (şemme) kokladı.
سَمْع ; sem‘ ; işitme ; hearing ; i ; n=حَاسَّةُ السَّمْعِ: işitme duyusu.
لَمْس ; lems ; dokunma ; touch ; i ; n=حَاسَّةُ اللَّمْسِ: dokunma duyusu.
يَلْمِسُ ; yelmisu ; dokunuyor ; he touches ; f ; n=Mazisi: لَمَسَ (lemese) dokundu.
ذَوْق ; zevk ; tat alma ; taste (sense) ; i ; n=حَاسَّةُ الذَّوْقِ: tat alma duyusu.
مِكْوَاة ; mikvât ; ütü ; iron ; i
آذَان ; âzân ; kulaklar ; ears ; i ; n=Tekili: أُذُن (uzun). İkili: أُذُنَانِ (uzunâni).
رِيش ; rîş ; tüyler ; feathers ; i ; n=Tekili: رِيشَة (rîşe).
يُغَطِّي ; yuğattî ; örtüyor, kaplıyor ; it covers ; f ; n=Mazisi: غَطَّى (ğattâ) örttü.
تُنَاسِبُ ; tunâsibu ; uygun düşüyor (dişil) ; it suits ; f ; n=Mazisi: نَاسَبَ (nâsebe) uydu.
بِيئَة ; bîe ; çevre, ortam ; environment ; i
بَحْث ; bahs ; arama ; search ; i ; n=الْبَحْثُ عَنِ الطَّعَامِ: yiyecek arama.
يَظُنُّ ; yezunnu ; sanıyor, zannediyor ; he thinks, he supposes ; f ; n=Mazisi: ظَنَّ (zanne) sandı.
رَجُلَانِ ; raculâni ; iki adam ; two men ; i ; n=Tekili: رَجُل (racul). رَجُلَيْنِ (raculeyni) şekli de kullanılır.
سَيَّارَتَانِ ; seyyâratâni ; iki araba ; two cars ; i ; n=Tekili: سَيَّارَة (seyyâra). سَيَّارَتَيْنِ (seyyârateyni) şekli de kullanılır.
عَيْنَانِ ; ‘aynâni ; iki göz ; two eyes ; i ; n=Tekili: عَيْن (‘ayn). عَيْنَيْنِ (‘ayneyni) şekli de kullanılır.
وَرْدَتَانِ ; verdetâni ; iki gül ; two roses ; i ; n=Tekili: وَرْدَة (verde). وَرْدَتَيْنِ (verdeteyni) şekli de kullanılır.
أَقْوَى ; akvâ ; daha güçlü, en güçlü ; stronger, strongest ; s ; n=قَوِيّ (kaviyy) kelimesinden.
أَشْيَاء ; eşyâ' ; şeyler, eşyalar ; things ; i ; n=Tekili: شَيْء (şey').
لَيْمُون ; leymûn ; limon ; lemon ; i
أَضْعَف ; ed‘af ; daha zayıf, en zayıf ; weaker, weakest ; s ; n=ضَعِيف (da‘îf) kelimesinden.
أُحِسُّ ; uhissu ; hissediyorum ; I feel ; f ; n=Mazisi: أَحَسَّ (ehasse) hissetti. أُحِسُّ بِـ: ...i hissediyorum.
أَصْوَات ; asvât ; sesler ; sounds, voices ; i ; n=Tekili: صَوْت (savt).
جَدْوَل ; cedvel ; tablo, çizelge ; table, chart ; i ; n=Çoğulu: جَدَاوِل (cedâvil).
اِقْرَأْ وَرَدِّدْ ; ikra' ve reddid ; oku ve tekrarla ; read and repeat ; k
اُنْظُرْ إِلَى الْجَدْوَلِ الْآتِي ; unzur ile'l-cedveli'l-âtî ; aşağıdaki tabloya bak ; look at the following table ; k
صِلْ مَا يَأْتِي بِالصُّورَةِ الْمُنَاسِبَةِ ; sıl mâ ye'tî bi's-sûreti'l-munâsibe ; aşağıdakileri uygun resimle eşleştir ; match the following with the suitable picture ; k
اُنْظُرْ إِلَى الصُّوَرِ الْآتِيَةِ ; unzur ile's-suveri'l-âtiye ; aşağıdaki resimlere bak ; look at the following pictures ; k
اُكْتُبْ مُثَنَّى الْكَلِمَاتِ الْآتِيَةِ ; uktub musennâ'l-kelimâti'l-âtiye ; aşağıdaki kelimelerin ikilini (tesniyesini) yaz ; write the dual of the following words ; k
اُكْتُبْ طَعْمَ الْكَلِمَاتِ الْآتِيَةِ ; uktub ta‘me'l-kelimâti'l-âtiye ; aşağıdaki kelimelerin tadını yaz ; write the taste of the following words ; k

# İnsan vücudu (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 8. ders)
خَدّ ; hadd ; yanak ; cheek ; i ; n=Çoğulu: خُدُود (hudûd).
أَسْنَان ; esnân ; dişler ; teeth ; i ; n=Tekili: سِنّ (sinn).
مَعِدَة ; ma‘ide ; mide ; stomach ; i
قَدَم ; kadem ; ayak ; foot ; i ; n=Çoğulu: أَقْدَام (akdâm).
رَاحَة ; râha ; dinlenme, istirahat ; rest ; i ; n=يَحْتَاجُ إِلَى رَاحَةٍ: dinlenmeye ihtiyacı var.
كَتِف ; ketif ; omuz ; shoulder ; i ; n=Çoğulu: أَكْتَاف (ektâf).
صَدْر ; sadr ; göğüs ; chest ; i ; n=Çoğulu: صُدُور (sudûr).
جَبْهَة ; cebhe ; alın ; forehead ; i
يَتَمَرَّنُ ; yetemerranu ; antrenman yapıyor, idman yapıyor ; he trains, he exercises ; f ; n=Mazisi: تَمَرَّنَ (temerrane) antrenman yaptı.
تَمَارِين ; temârîn ; egzersizler, antrenmanlar ; exercises ; i ; n=Tekili: تَمْرِين (temrîn).
لِيَاقَة ; liyâka ; kondisyon, form ; fitness ; i ; n=تَمَارِينُ اللِّيَاقَةِ: kondisyon egzersizleri.
رُكْبَة ; rukbe ; diz ; knee ; i ; n=Çoğulu: رُكَب (rukeb).
ذِرَاع ; zirâ‘ ; kol ; arm ; i ; n=Çoğulu: أَذْرُع (ezru‘).
أَعْضَاءُ الْجِسْمِ ; a‘dâu'l-cism ; vücudun organları ; body parts ; i
أَدَوَاتُ الزِّينَةِ ; edevâtu'z-zîne ; makyaj malzemeleri ; make-up items ; i
خَيْرٌ إِنْ شَاءَ اللّٰهُ ; hayrun in şâallâh ; hayırdır inşallah ; I hope it is nothing serious ; k ; n=Kötü bir haber duyunca söylenir.
يَشْعُرُ بِتَحَسُّنٍ ; yeş‘uru bi-tehassunin ; kendini daha iyi hissediyor ; he feels better ; k ; n=أَشْعُرُ بِتَحَسُّنٍ: kendimi daha iyi hissediyorum.
جِسْمُ الْإِنْسَانِ ; cismu'l-insân ; insan vücudu ; the human body ; i
أَعْضَاء ; a‘dâ' ; organlar, uzuvlar ; organs, limbs ; i ; n=Tekili: عُضْو (‘udv).
أَضَعُ ; eda‘u ; koyuyorum ; I put ; f ; n=Mazisi: وَضَعَ (veda‘a) koydu. أَضَعُ الزِّينَةَ: makyaj yapıyorum.
زِينَة ; zîne ; süs, makyaj ; adornment, make-up ; i
تَقُولُ ; tekûlu ; diyor (dişil), diyorsun ; she says, you say ; f ; n=Mazisi: قَالَ (kâle) dedi.
أَكْبَرُ ; ekberu ; büyüyorum ; I grow up ; f ; n=Mazisi: كَبِرَ (kebira) büyüdü, yaşlandı. أَتَمَنَّى أَنْ أَكْبَرَ: büyümek istiyorum.
تَضَعُ ; teda‘u ; koyuyor (dişil), koyuyorsun ; she puts, you put ; f ; n=Mazisi: وَضَعَ (veda‘a) koydu.
تُصْبِحُ ; tusbihu ; oluyor (dişil), oluyorsun ; she becomes, you become ; f ; n=Mazisi: أَصْبَحَ (asbaha) oldu.
أُنَظِّفُ ; unazzifu ; temizliyorum ; I clean ; f ; n=Mazisi: نَظَّفَ (nazzafe) temizledi.
سَبَب ; sebeb ; sebep, neden ; reason, cause ; i ; n=Çoğulu: أَسْبَاب (esbâb).
تَنَاوَلَ ; tenâvele ; yedi, aldı ; he ate, he had ; f ; mu=يَتَنَاوَلُ/yetenâvelu
سَيَبْدَأُ ; seyebde'u ; başlayacak ; he will start ; f ; n=Mazisi: بَدَأَ (bede'e) başladı.
يُمَارِسُ ; yumârisu ; yapıyor (spor), uyguluyor ; he practices ; f ; n=Mazisi: مَارَسَ (mârase) yaptı, uyguladı.
أَكْمِلْ ; ekmil ; tamamla ; complete ; f ; n=Mazisi: أَكْمَلَ (ekmele) tamamladı.
أَكْمِلِ الْجُمَلَ الْآتِيَةَ ; ekmili'l-cumele'l-âtiye ; aşağıdaki cümleleri tamamla ; complete the following sentences ; k
صِفْ مَا يَحْدُثُ ; sif mâ yahdusu ; olanı anlat ; describe what is happening ; k ; n=صِفْ: anlat, betimle. Mazisi: وَصَفَ (vesafe) betimledi.

# Hava durumu (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 9. ders)
ثُلُوج ; sulûc ; karlar ; snows ; i ; n=Tekili: ثَلْج (selc).
غَائِم ; ğâim ; bulutlu ; cloudy ; s ; n=الْجَوُّ غَائِمٌ: hava bulutlu.
أَمْطَار ; emtâr ; yağmurlar ; rains ; i ; n=Tekili: مَطَر (matar).
تُرَافِقُ ; turâfiku ; eşlik ediyor (dişil), eşlik ediyorsun ; it accompanies, you accompany ; f ; n=Mazisi: رَافَقَ (râfeka) eşlik etti.
رِيَاح ; riyâh ; rüzgârlar ; winds ; i ; n=Tekili: رِيح (rîh).
صَحْو ; sahv ; açık (hava) ; clear (weather) ; s ; n=الْجَوُّ صَحْوٌ: hava açık.
مُعْتَدِل ; mu‘tedil ; ılıman ; mild ; s ; n=الْجَوُّ مُعْتَدِلٌ: hava ılıman.
يَظْهَرُ ; yazharu ; görünüyor, ortaya çıkıyor ; it appears ; f ; n=Mazisi: ظَهَرَ (zahara) göründü.
ضَبَاب ; dabâb ; sis ; fog ; i
كَثِيف ; kesîf ; yoğun ; dense, thick ; s ; n=Dişili: كَثِيفَة (kesîfe).
مُثْلِج ; muslic ; karlı ; snowy ; s ; n=الْجَوُّ مُثْلِجٌ: hava karlı.
بَرْق ; berk ; şimşek ; lightning ; i
عَاصِف ; ‘âsıf ; fırtınalı ; stormy ; s ; n=الْجَوُّ عَاصِفٌ: hava fırtınalı.
مَوْجَة ; mevce ; dalga ; wave ; i ; n=Çoğulu: أَمْوَاج (emvâc).
أَمْوَاج ; emvâc ; dalgalar ; waves ; i ; n=Tekili: مَوْجَة (mevce).
طَبِيعَة ; tabî‘a ; doğa, tabiat ; nature ; i
النَّشْرَة الْجَوِّيَّة ; en-neşratu'l-cevviyye ; hava durumu bülteni ; weather forecast ; i
أَشِعَّةُ الشَّمْسِ ; eşi‘‘atu'ş-şems ; güneş ışınları ; sunrays ; i
رُكُوبُ الْأَمْوَاجِ ; rukûbu'l-emvâc ; sörf ; surfing ; i ; n=رِيَاضَةُ رُكُوبِ الْأَمْوَاجِ: sörf sporu.
أَحْوَالُ الْجَوِّ ; ahvâlu'l-cevv ; hava durumu ; weather conditions ; i
حَال ; hâl ; durum, hâl ; condition, state ; i ; n=Çoğulu: أَحْوَال (ahvâl).
حَانَ ; hâne ; vakti geldi ; it is time ; f ; mu=يَحِينُ/yehînu ; n=حَانَ مَوْعِدُ النَّشْرَةِ: bülten vakti geldi.
سُقُوط ; sukût ; düşme, yağış ; falling ; i ; n=سُقُوطُ الثَّلْجِ: kar yağışı.
سَاعَات ; sâ‘ât ; saatler ; hours ; i ; n=Tekili: سَاعَة (sâ‘a).
نَهَار ; nehâr ; gündüz ; daytime ; i
بِغَزَارَةٍ ; bi-ğazâratin ; bol bol, şiddetle (yağmak) ; heavily ; zf ; n=تَسْقُطُ الْأَمْطَارُ بِغَزَارَةٍ: yağmur şiddetle yağıyor.
شَدِيد ; şedîd ; şiddetli, sert ; strong, severe ; s ; n=Dişili: شَدِيدَة (şedîde). رِيَاحٌ شَدِيدَةٌ: sert rüzgârlar.
سَيَسْقُطُ ; seyeskutu ; düşecek, yağacak ; it will fall ; f ; n=Mazisi: سَقَطَ (sakata) düştü.
ظَهَرَ ; zahara ; göründü, ortaya çıktı ; it appeared ; f ; mu=يَظْهَرُ/yazharu
سَمِعْتَ ; semi‘te ; duydun ; you heard ; f ; n=Mazisi: سَمِعَ (semi‘a) duydu.
قَالُوا ; kâlû ; dediler ; they said ; f ; n=Tekili: قَالَ (kâle) dedi.
قَرَّرْتُ ; karrartu ; karar verdim ; I decided ; f ; n=Mazisi: قَرَّرَ (karrara) karar verdi.
سَتَكُونُ ; setekûnu ; olacak (dişil), olacaksın ; she will be, you will be ; f ; n=Mazisi: كَانَ (kâne) oldu.
عَالٍ ; ‘âlin ; yüksek ; high ; s ; n=Belirli hali: الْعَالِي (el-‘âlî). Dişili: عَالِيَة (‘âliye).
تَسْتَطِيعُ ; testatî‘u ; yapabilirsin, yapabilir (dişil) ; you can, she can ; f ; n=Mazisi: اِسْتَطَاعَ (istatâ‘a) yapabildi.
يَسْقُطُ ; yeskutu ; düşüyor, yağıyor ; it falls ; f ; n=Mazisi: سَقَطَ (sakata) düştü. يَسْقُطُ الثَّلْجُ: kar yağıyor.
أَرْسُمُ ; ersumu ; resim yapıyorum, çiziyorum ; I draw ; f ; n=Mazisi: رَسَمَ (resame) çizdi.
أَكُونُ ; ekûnu ; oluyorum ; I am, I become ; f ; n=Mazisi: كَانَ (kâne) oldu.
قَرَّرَ ; karrara ; karar verdi ; he decided ; f ; mu=يُقَرِّرُ/yukarriru
مُحْتَرِف ; muhterif ; profesyonel, usta ; professional ; s ; n=بِمَاذَا هُوَ مُحْتَرِفٌ: hangi işte usta?
بُلْدَان ; buldân ; ülkeler ; countries ; i ; n=Tekili: بَلَد (beled).
يَرْسُمُ ; yersumu ; resim yapıyor, çiziyor ; he draws ; f ; n=Mazisi: رَسَمَ (resame) çizdi.
جِبَال ; cibâl ; dağlar ; mountains ; i ; n=Tekili: جَبَل (cebel).
أَنْهَار ; enhâr ; nehirler ; rivers ; i ; n=Tekili: نَهْر (nehr).
اِسْتِخْدَام ; istihdâm ; kullanma, kullanım ; use ; i ; n=مَعَ اسْتِخْدَامِ: ...kullanarak.
اُنْظُرْ إِلَى الصُّورَتَيْنِ ; unzur ile's-sûrateyn ; iki resme bak ; look at the two pictures ; k
صِلِ الْجُمَلَ الْآتِيَةَ بِالصُّوَرِ الْمُنَاسِبَةِ ; sıli'l-cumele'l-âtiye bi's-suveri'l-munâsibe ; aşağıdaki cümleleri uygun resimlerle eşleştir ; match the following sentences with the suitable pictures ; k
اُكْتُبْ عَنِ الْجَوِّ فِي الصُّوَرِ الْآتِيَةِ ; uktub ‘ani'l-cevvi fi's-suveri'l-âtiye ; aşağıdaki resimlerdeki havayı anlat ; write about the weather in the following pictures ; k
أَجِبْ عَنِ السُّؤَالَيْنِ الْآتِيَيْنِ ; ecib ‘ani's-suâleyni'l-âtiyeyn ; aşağıdaki iki soruyu cevapla ; answer the following two questions ; k
اُكْتُبْ جَمْعَ الْكَلِمَاتِ الْآتِيَةِ ; uktub cem‘a'l-kelimâti'l-âtiye ; aşağıdaki kelimelerin çoğulunu yaz ; write the plural of the following words ; k
اُكْتُبِ الْفِعْلَ الْمُضَارِعَ الْمُنَاسِبَ فِي الْجَدْوَلِ الْآتِي ; uktubi'l-fi‘le'l-mudâri‘a'l-munâsibe fi'l-cedveli'l-âtî ; aşağıdaki tabloya uygun şimdiki zaman fiilini yaz ; write the suitable present tense verb in the following table ; k
اُكْتُبِ الْفِعْلَ الْمَاضِيَ الْمُنَاسِبَ فِي الْجَدْوَلِ الْآتِي ; uktubi'l-fi‘le'l-mâdiye'l-munâsibe fi'l-cedveli'l-âtî ; aşağıdaki tabloya uygun geçmiş zaman fiilini yaz ; write the suitable past tense verb in the following table ; k
اُكْتُبْ مُفْرَدَ مَا يَأْتِي ; uktub mufrede mâ ye'tî ; aşağıdakilerin tekilini yaz ; write the singular of the following ; k

# Hayvanlar (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 10. ders)
خِرَاف ; hırâf ; koyunlar ; sheep (plural) ; i ; n=Tekili: خَرُوف (harûf).
حَظِيرَة ; hazîra ; ağıl, ahır, kümes ; barn, pen ; i
تُغَنِّي ; tuğannî ; şarkı söylüyor (dişil), şarkı söylüyorsun ; she sings, you sing ; f ; n=Mazisi: غَنَّى (ğannâ) şarkı söyledi. Kuşlar için: ötüyor.
نَسْر ; nesr ; kartal ; eagle ; i ; n=Çoğulu: نُسُور (nusûr).
أَفْعَى ; ef‘â ; yılan ; snake ; i ; n=Çoğulu: أَفَاعٍ (efâ‘in).
بَبَّغَاء ; bebbeğâ' ; papağan ; parrot ; i
أَتَسَلَّقُ ; etesellaku ; tırmanıyorum ; I climb ; f ; n=Mazisi: تَسَلَّقَ (tesellaka) tırmandı.
مِنْقَار ; minkâr ; gaga ; beak ; i ; n=Çoğulu: مَنَاقِير (menâkîr).
أَمَاكِن ; emâkin ; yerler, mekânlar ; places ; i ; n=Tekili: مَكَان (mekân).
عَنْكَبُوت ; ‘ankebût ; örümcek ; spider ; i
حَشَرَات ; haşerât ; böcekler ; insects ; i ; n=Tekili: حَشَرَة (haşera).
الْحَيَوَانَات الْأَلِيفَة ; el-hayevânâtu'l-elîfe ; evcil hayvanlar ; pets, domestic animals ; i
الْحَيَوَانَات الْوَحْشِيَّة ; el-hayevânâtu'l-vahşiyye ; vahşi hayvanlar ; wild animals ; i
رِيفِيّ ; rîfî ; kırsal, köye ait ; rural ; s ; n=بَيْتٌ رِيفِيٌّ: köy evi.
تَعْتَنِي ; ta‘tenî ; bakıyor (dişil), bakıyorsun ; she takes care, you take care ; f ; n=Mazisi: اِعْتَنَى (i‘tenâ) baktı. تَعْتَنِي بِـ: -e bakıyor.
تَسْتَيْقِظُ ; testeykızu ; uyanıyor (dişil), uyanıyorsun ; she wakes up, you wake up ; f ; n=Mazisi: اِسْتَيْقَظَ (isteykaza) uyandı.
بَاكِرًا ; bâkiran ; erkenden ; early ; zf
أَغْنَام ; ağnâm ; koyunlar, davarlar ; sheep, flocks ; i ; n=Tekili: غَنَم (ğanem).
تُخْرِجُ ; tuhricu ; çıkarıyor (dişil), çıkarıyorsun ; she takes out, you take out ; f ; n=Mazisi: أَخْرَجَ (ahrace) çıkardı.
مُرَاقَبَة ; murâkabe ; izleme, gözlem ; watching, observation ; i ; n=مُرَاقَبَةُ الطُّيُورِ: kuşları izleme.
حُوت ; hût ; balina ; whale ; i ; n=Çoğulu: حِيتَان (hîtân).
أَلِيف ; elîf ; evcil ; tame, domestic ; s ; n=Dişili: أَلِيفَة (elîfe).
وَحْشِيّ ; vahşî ; vahşi ; wild ; s ; n=Dişili: وَحْشِيَّة (vahşiyye).
أُقَلِّدُ ; ukallidu ; taklit ediyorum ; I imitate ; f ; n=Mazisi: قَلَّدَ (kallede) taklit etti.
يُقَلِّدُ ; yukallidu ; taklit ediyor ; he imitates ; f ; n=Mazisi: قَلَّدَ (kallede) taklit etti.
يَتَسَلَّقُ ; yetesellaku ; tırmanıyor ; he climbs ; f ; n=Mazisi: تَسَلَّقَ (tesellaka) tırmandı.
تَخَافُ ; tehâfu ; korkuyor (dişil), korkuyorsun ; she is afraid, you are afraid ; f ; n=Mazisi: خَافَ (hâfe) korktu. تَخَافُ مِنْ: -den korkuyor.
قِطَط ; kıtat ; kediler ; cats ; i ; n=Tekili: قِطَّة (kıtta).
كِلَاب ; kilâb ; köpekler ; dogs ; i ; n=Tekili: كَلْب (kelb).
اُكْتُبْ أَسْمَاءَ الْحَيَوَانَاتِ الَّتِي تَرَاهَا فِي الصُّورَةِ ; uktub esmâe'l-hayevânâti'lletî terâhâ fi's-sûra ; resimde gördüğün hayvanların adlarını yaz ; write the names of the animals you see in the picture ; k

# Otel (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 11. ders)
تَحْجِزُ ; tahcizu ; yer ayırtıyorsun, rezervasyon yapıyorsun ; you book, you reserve ; f ; n=Mazisi: حَجَزَ (hacaze) ayırttı.
مَحْجُوز ; mahcûz ; ayrılmış, rezerve ; booked, reserved ; s ; n=Dişili: مَحْجُوزَة (mahcûze).
جَنَاح ; cenâh ; kanat; otelde süit ; wing; suite ; i ; n=Çoğulu: أَجْنِحَة (ecniha).
أَجْنِحَة ; ecniha ; kanatlar; süitler ; wings; suites ; i ; n=Tekili: جَنَاح (cenâh).
أُجْرَة ; ucre ; ücret ; fee, rent ; i
تَشْمَلُ ; teşmelu ; kapsıyor (dişil), içine alıyor ; it includes ; f ; n=Mazisi: شَمِلَ (şemile) kapsadı.
ضَرِيبَة ; darîbe ; vergi ; tax ; i ; n=Çoğulu: ضَرَائِب (darâib).
شَاغِر ; şâğir ; boş (oda, yer) ; vacant ; s ; n=Dişili: شَاغِرَة (şâğira). غُرْفَةٌ شَاغِرَةٌ: boş oda.
تُطِلُّ ; tutıllu ; (manzaraya) bakıyor (dişil) ; it overlooks ; f ; n=Mazisi: أَطَلَّ (etalle) baktı. تُطِلُّ عَلَى الْبَحْرِ: denize bakıyor.
مَسْبَح ; mesbah ; yüzme havuzu ; swimming pool ; i
فَخْم ; fahm ; lüks, görkemli ; luxurious ; s ; n=Dişili: فَخْمَة (fahme).
تَقْلِيدِيّ ; taklîdî ; geleneksel ; traditional ; s ; n=Dişili: تَقْلِيدِيَّة (taklîdiyye).
خِدْمَة ; hidme ; hizmet ; service ; i ; n=Çoğulu: خَدَمَات (hademât).
سِيَاحِيّ ; siyâhî ; turistik ; touristic ; s ; n=Dişili: سِيَاحِيَّة (siyâhiyye).
أَحْمِلُ ; ahmilu ; taşıyorum ; I carry ; f ; n=Mazisi: حَمَلَ (hamele) taşıdı.
زَائِر ; zâir ; ziyaretçi ; visitor ; i ; n=Çoğulu: زُوَّار (zuvvâr).
زُوَّار ; zuvvâr ; ziyaretçiler ; visitors ; i ; n=Tekili: زَائِر (zâir).
مُوَظَّفُ الِاسْتِقْبَالِ ; muvazzafu'l-istikbâl ; resepsiyon görevlisi ; receptionist ; i
مَوْقِفُ سَيَّارَاتٍ ; mevkıfu seyyârâtin ; otopark ; car park ; i
النَّادِي الرِّيَاضِيّ ; en-nâdi'r-riyâdî ; spor salonu ; gym ; i
تَسْجِيلُ الدُّخُولِ ; tescîlu'd-duhûl ; otele giriş kaydı ; check-in ; i
تَسْجِيلُ الْخُرُوجِ ; tescîlu'l-hurûc ; otelden çıkış kaydı ; check-out ; i
مَلِيء بِـ ; melî' bi ; ...ile dolu ; full of ; k ; n=Dişili: مَلِيئَة بِـ (melîe bi). حَدِيقَةٌ مَلِيئَةٌ بِالْأَشْجَارِ: ağaçlarla dolu bir bahçe.
دَعْنَا ; da‘nâ ; bırak (biz ...yapalım) ; let us ; f ; n=دَعْنَا نَأْخُذُ الْجَنَاحَ: süiti alalım.
نَأْخُذُ ; ne'huzu ; alıyoruz ; we take ; f ; n=Mazisi: أَخَذَ (ehaze) aldı.
تُرِيدِينَ ; turîdîne ; istiyorsun (kadına) ; you (f.) want ; f ; n=Mazisi: أَرَادَ (erâde) istedi.
اِسْتَأْجَرَ ; iste'cera ; kiraladı ; he rented ; f ; mu=يَسْتَأْجِرُ/yeste'ciru
قَالَتْ ; kâlet ; dedi (kadın) ; she said ; f ; n=Eril: قَالَ (kâle) dedi.
تُوجَدُ ; tûcedu ; bulunuyor, var (dişil) ; there is, is found ; f ; n=لَا تُوجَدُ غُرْفَةٌ شَاغِرَةٌ: boş oda yok.
دَعْنِي ; da‘nî ; bırak (ben ...yapayım) ; let me ; f ; n=دَعْنِي أُسَاعِدُكَ: sana yardım edeyim.
أَدْفَعُ ; edfa‘u ; ödüyorum ; I pay ; f ; n=Mazisi: دَفَعَ (defe‘a) ödedi. دَعْنِي أَدْفَعُ بِالْبِطَاقَةِ: kartla ödeyeyim.
مَرَّاكُش ; merrâkuş ; Marakeş ; Marrakesh ; i ; n=Fas'ta bir şehir.
أَشْهَر ; eşher ; daha ünlü, en ünlü ; more famous, most famous ; s ; n=مَشْهُور (meşhûr) kelimesinden.
فَنَادِق ; fenâdık ; oteller ; hotels ; i ; n=Tekili: فُنْدُق (funduk).
رُؤَسَاء ; ruesâ' ; başkanlar, liderler ; presidents ; i ; n=Tekili: رَئِيس (reîs).
مُلُوك ; mulûk ; krallar ; kings ; i ; n=Tekili: مَلِك (melik).
مَشَاهِير ; meşâhîr ; ünlüler ; celebrities ; i
فَنَّانُونَ ; fennânûne ; sanatçılar ; artists ; i ; n=Tekili: فَنَّان (fennân).
بُنِيَ ; buniye ; inşa edildi, yapıldı ; it was built ; f ; n=Etken hâli: بَنَى (benâ) inşa etti.
قَرْن ; karn ; yüzyıl ; century ; i ; n=Çoğulu: قُرُون (kurûn). الْقَرْنُ الْمَاضِي: geçen yüzyıl.
عَشَرَات ; ‘aşerât ; onlarca ; dozens, tens ; i
تُحِيطُ ; tuhîtu ; çevreliyor (dişil) ; it surrounds ; f ; n=Mazisi: أَحَاطَ (ehâta) çevreledi. تُحِيطُ بِـ: ...i çevreliyor.
تُقَدِّمُ ; tukaddimu ; sunuyor (dişil), sunuyorsun ; it offers, you offer ; f ; n=Mazisi: قَدَّمَ (kaddeme) sundu.
مَطَاعِم ; metâ‘im ; lokantalar, restoranlar ; restaurants ; i ; n=Tekili: مَطْعَم (mat‘am).
مَأْكُولَات ; me'kûlât ; yiyecekler, yemekler ; foods, dishes ; i
مَغْرِبِيّ ; mağribî ; Faslı, Fas'a ait ; Moroccan ; s ; n=Dişili: مَغْرِبِيَّة (mağribiyye).
سَاحَة ; sâha ; meydan ; square ; i
جَامِعُ الْفَنَا ; câmi‘u'l-fenâ ; Cami el-Fena (Marakeş'teki meydan) ; Jemaa el-Fnaa ; i ; n=سَاحَةُ جَامِعِ الْفَنَا: Marakeş'in ünlü meydanı.
يُحِيطُ ; yuhîtu ; çevreliyor ; it surrounds ; f ; n=Mazisi: أَحَاطَ (ehâta) çevreledi.
تَارِيخِيّ ; târîhî ; tarihî ; historical ; s ; n=Dişili: تَارِيخِيَّة (târîhiyye).
نَلْفِظُ ; nelfizu ; telaffuz ediyoruz, okuyoruz ; we pronounce ; f ; n=Mazisi: لَفَظَ (lefeza) telaffuz etti.
لَام ; lâm ; lam harfi (ل) ; the letter lam ; i
اللَّام الشَّمْسِيَّة ; el-lâmu'ş-şemsiyye ; şemsî (okunmayan) lam ; sun lam ; i ; n=Ardından şeddeli harf gelir ve lam okunmaz: الشَّمْس (eş-şems).
اللَّام الْقَمَرِيَّة ; el-lâmu'l-kameriyye ; kamerî (okunan) lam ; moon lam ; i ; n=Ardından şeddesiz harf gelir ve lam okunur: الْقَمَر (el-kamer).
مُشَدَّد ; muşedded ; şeddeli ; doubled (with shadda) ; s ; n=Dişili: مُشَدَّدَة (muşeddede).
رَدْهَة ; radha ; lobi, hol ; lobby, hall ; i
مِصْعَد ; mis‘ad ; asansör ; elevator ; i
أَبْحَثُ ; ebhasu ; arıyorum ; I look for ; f ; n=Mazisi: بَحَثَ (bahase) aradı. أَبْحَثُ عَنْ: ...i arıyorum.
الْإِسْكَنْدَرِيَّة ; el-iskenderiyye ; İskenderiye ; Alexandria ; i ; n=Mısır'da bir şehir.
سَيُمْضِي ; seyumdî ; geçirecek ; he will spend ; f ; n=Mazisi: أَمْضَى (emdâ) geçirdi.
حَجَزَ ; hacaze ; ayırttı, rezervasyon yaptı ; he booked ; f ; mu=يَحْجِزُ/yahcizu
سَيَحْجِزُ ; seyahcizu ; ayırtacak, rezervasyon yapacak ; he will book ; f ; n=Mazisi: حَجَزَ (hacaze) ayırttı.
يَصِلُ ; yasılu ; varıyor, ulaşıyor ; he arrives ; f ; n=Mazisi: وَصَلَ (vasale) vardı.
صَلَالَة ; salâle ; Salala ; Salalah ; i ; n=Umman'da bir şehir.
أَوَّلًا ; evvelen ; önce, ilk olarak ; first, firstly ; zf
تَقْرَأُ ; tekra'u ; okuyorsun, okuyor (dişil) ; you read, she reads ; f ; n=Mazisi: قَرَأَ (kara'e) okudu.
تَكْرَهُ ; tekrahu ; sevmiyorsun, nefret ediyorsun ; you dislike, you hate ; f ; n=Mazisi: كَرِهَ (kerihe) sevmedi.
زُرْتَ ; zurte ; ziyaret ettin ; you visited ; f ; n=Mazisi: زَارَ (zâre) ziyaret etti.
نُلَاحِظُ ; nulâhizu ; dikkat ediyoruz, görüyoruz ; we notice ; f ; n=Mazisi: لَاحَظَ (lâhaza) fark etti.
مَسْمُوع ; mesmû‘ ; duyulur, işitilen ; audible ; s ; n=بِصَوْتٍ مَسْمُوعٍ: sesli olarak.
عَلَامَة ; ‘alâme ; işaret ; mark, sign ; i
تَحْتَوِي ; tahtevî ; içeriyor (dişil) ; it contains ; f ; n=Mazisi: اِحْتَوَى (ihtevâ) içerdi. تَحْتَوِي عَلَى: ...i içeriyor.
لَفْظ ; lafz ; telaffuz, söyleyiş ; pronunciation ; i
اِشْتَرِكْ مَعَ زَمِيلِكَ فِي حِوَارٍ وَاسْتَعِنْ بِالْجُمَلِ الْآتِيَةِ ; iştarik me‘a zemîlike fî hıvârin vesta‘in bi'l-cumeli'l-âtiye ; aşağıdaki cümlelerden yararlanarak arkadaşınla konuş ; have a dialogue with your classmate using the following sentences ; k
اِسْتَمِعْ إِلَى الْكَلِمَاتِ الْآتِيَةِ ; istemi‘ ile'l-kelimâti'l-âtiye ; aşağıdaki kelimeleri dinle ; listen to the following words ; k
اِقْرَأْ مَا يَأْتِي بِصَوْتٍ مَسْمُوعٍ ; ikra' mâ ye'tî bi-savtin mesmû‘ ; aşağıdakileri sesli oku ; read the following aloud ; k
اِسْتَمِعْ إِلَى الْجُمَلِ الْآتِيَةِ ; istemi‘ ile'l-cumeli'l-âtiye ; aşağıdaki cümleleri dinle ; listen to the following sentences ; k
ضَعِ الْحَرْفَ الْمُنَاسِبَ فِي الْفَرَاغِ ; da‘i'l-harfe'l-munâsibe fi'l-ferâğ ; boşluğa uygun harfi (edatı) koy ; put the suitable preposition in the blank ; k

# Turistik gezi (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 12. ders)
سَاحِل ; sâhil ; sahil, kıyı ; coast ; i ; n=Çoğulu: سَوَاحِل (sevâhil).
قَلْعَة ; kal‘a ; kale ; castle, citadel ; i ; n=Çoğulu: قِلَاع (kılâ‘).
مَتَاحِف ; metâhif ; müzeler ; museums ; i ; n=Tekili: مَتْحَف (methaf).
أَثَرِيّ ; eserî ; tarihî, arkeolojik ; archaeological ; s ; n=Dişili: أَثَرِيَّة (eseriyye).
سَائِح ; sâih ; turist ; tourist ; i ; n=Çoğulu: سُيَّاح (suyyâh), سَائِحُونَ (sâihûne).
يَسْتَمْتِعُ ; yestemti‘u ; keyif alıyor, tadını çıkarıyor ; he enjoys ; f ; n=Mazisi: اِسْتَمْتَعَ (istemte‘a) keyif aldı. يَسْتَمْتِعُ بِـ: ...in tadını çıkarıyor.
رِمَال ; rimâl ; kumlar ; sands ; i ; n=Tekili: رَمْل (reml).
نَاعِم ; nâ‘im ; yumuşak ; soft ; s ; n=Dişili: نَاعِمَة (nâ‘ime).
مُشْرِق ; muşrik ; parlak, ışıl ışıl ; bright, shining ; s ; n=Dişili: مُشْرِقَة (muşrika). الشَّمْسُ الْمُشْرِقَةُ: parlayan güneş.
مُرْشِد ; murşid ; rehber ; guide ; i ; n=مُرْشِد سِيَاحِيّ: turist rehberi.
تِمْثَال ; timsâl ; heykel ; statue ; i ; n=Çoğulu: تَمَاثِيل (temâsîl).
آثَار ; âsâr ; eserler, tarihî kalıntılar ; ruins, antiquities ; i ; n=Tekili: أَثَر (eser).
مَسْرَح ; mesrah ; tiyatro ; theater ; i ; n=Çoğulu: مَسَارِح (mesârih).
سُور ; sûr ; sur, şehir duvarı ; city wall ; i ; n=Çoğulu: أَسْوَار (esvâr).
أَهْرَامَات ; ehrâmât ; piramitler ; pyramids ; i ; n=Tekili: هَرَم (herem).
ضَخْم ; dahm ; kocaman, devasa ; huge ; s ; n=Dişili: ضَخْمَة (dahme).
لَوْحَة ; levha ; tablo, resim ; painting ; i ; n=Çoğulu: لَوْحَات (levhât).
مَصْنُوعَات تَقْلِيدِيَّة ; masnû‘ât taklîdiyye ; geleneksel el sanatı ürünleri ; traditional handicrafts ; i
إِضَافَةً إِلَى ; idâfeten ilâ ; -e ek olarak, ...in yanı sıra ; in addition to ; k
جَوْلَة سِيَاحِيَّة ; cevle siyâhiyye ; turistik gezi ; sightseeing tour ; i
رَأَيْتَ ; ra'eyte ; gördün ; you saw ; f ; n=Mazisi: رَأَى (raâ) gördü.
سُوسَة ; sûse ; Sus ; Sousse ; i ; n=Tunus'ta bir şehir.
جَوْهَرَة ; cevhera ; mücevher, inci ; jewel ; i ; n=جَوْهَرَةُ السَّاحِلِ: sahilin incisi.
تُونُسِيّ ; tûnusî ; Tunuslu, Tunus'a ait ; Tunisian ; s ; n=Dişili: تُونُسِيَّة (tûnusiyye).
قَلْعَةُ الرِّبَاطِ ; kal‘atu'r-ribât ; Ribat Kalesi (Sus'ta) ; the Ribat fortress ; i
لَوْحَات ; levhât ; tablolar, resimler ; paintings ; i ; n=Tekili: لَوْحَة (levha).
رُومَانِيّ ; rûmânî ; Roma'ya ait, Romalı ; Roman ; s ; n=Dişili: رُومَانِيَّة (rûmâniyye).
سَائِحُونَ ; sâihûne ; turistler ; tourists ; i ; n=Tekili: سَائِح (sâih).
شَوَاطِئ ; şevâti' ; sahiller, plajlar ; beaches ; i ; n=Tekili: شَاطِئ (şâti').
حَيْثُ ; haysu ; -dığı yerde, orada ; where ; zf ; n=حَيْثُ الرِّمَالُ النَّاعِمَةُ: orada yumuşak kumlar var.
نُسَافِرُ ; nusâfiru ; yolculuk ediyoruz ; we travel ; f ; n=Mazisi: سَافَرَ (sâfera) yolculuk yaptı.
تُسَافِرُ ; tusâfiru ; yolculuk ediyorsun, yolculuk ediyor (dişil) ; you travel, she travels ; f ; n=Mazisi: سَافَرَ (sâfera) yolculuk yaptı.
تُسَافِرِينَ ; tusâfirîne ; yolculuk ediyorsun (kadına) ; you (f.) travel ; f ; n=Mazisi: سَافَرْتِ (sâferti) yolculuk ettin.
سَافَرْنَا ; sâfernâ ; yolculuk ettik ; we traveled ; f ; n=Şimdiki zaman: نُسَافِرُ (nusâfiru).
سَافَرْتَ ; sâferte ; yolculuk ettin ; you traveled ; f ; n=Şimdiki zaman: تُسَافِرُ (tusâfiru).
سَافَرْتِ ; sâferti ; yolculuk ettin (kadına) ; you (f.) traveled ; f ; n=Şimdiki zaman: تُسَافِرِينَ (tusâfirîne).
سَافَرَتْ ; sâferat ; yolculuk etti (kadın) ; she traveled ; f ; n=Şimdiki zaman: تُسَافِرُ (tusâfiru).
نُشَاهِدُ ; nuşâhidu ; izliyoruz, görüyoruz ; we watch, we see ; f ; n=Mazisi: شَاهَدَ (şâhede) izledi.
أَخْبَرَتْ ; ahberat ; haber verdi (kadın) ; she told ; f ; n=Eril: أَخْبَرَ (ahbera) haber verdi.
قَرَأْتُ ; kara'tu ; okudum ; I read (past) ; f ; n=Mazisi: قَرَأَ (kara'e) okudu.
عَمِلْتِ ; ‘amilti ; çalıştın (kadına) ; you (f.) worked ; f ; n=Mazisi: عَمِلَ (‘amile) çalıştı.
وَطَنِيّ ; vatanî ; ulusal, millî ; national ; s ; n=Dişili: وَطَنِيَّة (vataniyye). الْمَسْرَحُ الْوَطَنِيُّ: ulusal tiyatro.
صَوَّرْتَ ; savverte ; fotoğrafını çektin ; you photographed ; f ; n=Mazisi: صَوَّرَ (savvera) fotoğraf çekti.
الْجَامِع الْأُمَوِيّ ; el-câmi‘u'l-emevî ; Emevi Camii (Şam) ; the Umayyad Mosque ; i
حَمَّامَات ; hammâmât ; hamamlar, banyolar ; baths ; i ; n=Tekili: حَمَّام (hammâm).
دِمَشْقِيّ ; dımaşkî ; Şamlı, Şam'a ait ; Damascene ; s ; n=Dişili: دِمَشْقِيَّة (dımaşkiyye).
كَعْكَة ; ka‘ka ; kek, pasta ; cake ; i
زَارَتْ ; zârat ; ziyaret etti (kadın) ; she visited ; f ; n=Eril: زَارَ (zâre) ziyaret etti.
بِضَاعَة ; bidâ‘a ; mal, ticari eşya ; goods ; i ; n=Çoğulu: بَضَائِع (bedâi‘).
اِسْتَخْدِمْ ; istahdim ; kullan ; use ; f ; n=Mazisi: اِسْتَخْدَمَ (istahdeme) kullandı.
اُكْتُبِ الضَّمِيرَ الْمُنَاسِبَ كَمَا فِي النَّمُوذَجِ ; uktubi'd-damîre'l-munâsibe kemâ fi'n-nemûzec ; örnekteki gibi uygun zamiri yaz ; write the suitable pronoun as in the example ; k

# Özel günler (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 13. ders)
مُنَاسَبَة ; munâsebe ; özel gün, vesile ; occasion ; i ; n=Çoğulu: مُنَاسَبَات (munâsebât).
مُبَارَك ; mubârek ; mübarek, kutlu ; blessed ; s ; n=Dişili: مُبَارَكَة (mubâreke). مُبَارَكٌ النَّجَاحُ: başarın kutlu olsun.
هَدَايَا ; hedâyâ ; hediyeler ; gifts ; i ; n=Tekili: هَدِيَّة (hediyye).
يُشَارِكُ ; yuşâriku ; katılıyor, paylaşıyor ; he takes part, he shares ; f ; n=Mazisi: شَارَكَ (şâreke) katıldı. يُشَارِكُ فِي: ...e katılıyor.
فَرْحَة ; ferha ; sevinç ; joy ; i ; n=فَرْحَةُ النَّجَاحِ: başarı sevinci.
أَدْعُو ; ed‘û ; davet ediyorum ; I invite ; f ; n=Mazisi: دَعَا (de‘â) davet etti.
يَحْتَفِلُ ; yahtefilu ; kutluyor ; he celebrates ; f ; n=Mazisi: اِحْتَفَلَ (ihtefele) kutladı. يَحْتَفِلُ بِـ: ...i kutluyor.
عِيد ; ‘îd ; bayram ; feast, holiday ; i ; n=Çoğulu: أَعْيَاد (a‘yâd). عِيدُ الْمِيلَادِ: doğum günü.
يَتَبَادَلُ ; yetebâdelu ; karşılıklı veriyor ; he exchanges ; f ; n=Mazisi: تَبَادَلَ (tebâdele) karşılıklı verdi. يَتَبَادَلُ التَّهَانِيَ: tebrikleşiyor.
تَهَانِي ; tehânî ; tebrikler ; congratulations ; i ; n=Tekili: تَهْنِئَة (tehni'e).
يُوَزِّعُ ; yuvezzi‘u ; dağıtıyor ; he distributes ; f ; n=Mazisi: وَزَّعَ (vezze‘a) dağıttı.
رَقْص ; raks ; dans ; dancing ; i ; n=رَقَصَ (rakasa): dans etti.
زَوَاج ; zevâc ; evlilik ; marriage ; i ; n=حَفْلَةُ الزَّوَاجِ: düğün.
خُطُوبَة ; hutûbe ; nişan ; engagement ; i ; n=حَفْلَةُ الْخُطُوبَةِ: nişan töreni.
عُرْس ; ‘urs ; düğün ; wedding ; i ; n=Çoğulu: أَعْرَاس (a‘râs).
قَاعَة ; kâ‘a ; salon ; hall ; i ; n=Çoğulu: قَاعَات (kâ‘ât). قَاعَةُ الْعُرْسِ: düğün salonu.
تَهَانِينَا ; tehânînâ ; tebrikler, tebrik ederiz ; congratulations ; k ; n=Kelime kelime: tebriklerimiz.
سَلِمَتْ يَدَاكَ ; selimet yedâk ; ellerine sağlık ; bless your hands ; k ; n=Bir şey getiren ya da yapan birine teşekkür için söylenir.
كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ ; kullu ‘âmin ve entum bi-hayr ; nice yıllara, iyi bayramlar ; many happy returns ; k ; n=Bayramlarda ve yıllık özel günlerde söylenir.
تَنْظِيمُ الْحَفَلَاتِ ; tanzîmu'l-hafelât ; parti ve tören düzenleme, organizasyon ; event planning ; i ; n=تَنْظِيم (tanzîm): düzenleme. حَفَلَات (hafelât): partiler, tekili حَفْلَة (hafle).
زَمَنُ الْأَفْعَالِ ; zemenu'l-ef‘âl ; fiillerin zamanı ; verb tenses ; i ; n=زَمَن (zemen): zaman. أَفْعَال (ef‘âl): fiiller, tekili فِعْل (fi‘l).
مُنَاسَبَات ; munâsebât ; özel günler ; occasions ; i ; n=Tekili: مُنَاسَبَة (munâsebe).
قَبِلْتَ ; kabilte ; kabul ettin ; you accepted ; f ; n=Mazisi: قَبِلَ (kabile) kabul etti.
دَعْوَة ; da‘ve ; davet ; invitation ; i ; n=Çoğulu: دَعَوَات (de‘avât).
أَصْدِقَاء ; asdikâ' ; arkadaşlar ; friends ; i ; n=Tekili: صَدِيق (sadîk).
يُشَارِكُونَ ; yuşârikûne ; katılıyorlar, paylaşıyorlar ; they take part, they share ; f ; n=Mazisi: شَارَكَ (şâreke) katıldı. يُشَارِكُونَنِي فَرْحَتِي: sevincimi benimle paylaşıyorlar.
سَأَدْعُو ; se'ed‘û ; davet edeceğim ; I will invite ; f ; n=Mazisi: دَعَا (de‘â) davet etti.
سَيَفْعَلُ ; seyef‘alu ; yapacak ; he will do ; f ; n=Mazisi: فَعَلَ (fe‘ale) yaptı.
يَتَخَرَّجُ ; yeteharracu ; mezun oluyor ; he graduates ; f ; n=Mazisi: تَخَرَّجَ (teharrace) mezun oldu.
تَقْبَلُ ; takbelu ; kabul ediyorsun ; you accept ; f ; n=Mazisi: قَبِلَ (kabile) kabul etti. أَرْجُو أَنْ تَقْبَلَ دَعْوَتِي: davetimi kabul etmeni rica ederim.
أَمْر ; emr ; emir; iş, mesele ; command; matter ; i ; n=Çoğulu: أَوَامِر (evâmir) emirler, أُمُور (umûr) işler. فِعْلُ الْأَمْرِ: emir fiili.
اِفْعَلْ ; if‘al ; yap ; do ; f ; n=Mazisi: فَعَلَ (fe‘ale) yaptı.
يَقْبَلُ ; yakbelu ; kabul ediyor ; he accepts ; f ; n=Mazisi: قَبِلَ (kabile) kabul etti.
اِقْبَلْ ; ikbel ; kabul et ; accept ; f ; n=Mazisi: قَبِلَ (kabile) kabul etti.
فَتَحْتِ ; fetahti ; açtın (kadına) ; you (f.) opened ; f ; n=Mazisi: فَتَحَ (fetaha) açtı.
مُسْلِمُونَ ; muslimûne ; Müslümanlar ; Muslims ; i ; n=Tekili: مُسْلِم (muslim).
يَجْتَمِعُونَ ; yectemi‘ûne ; toplanıyorlar ; they gather ; f ; n=Mazisi: اِجْتَمَعَ (ictema‘a) toplandı.
صَلَاة ; salât ; namaz ; prayer ; i ; n=Çoğulu: صَلَوَات (salavât). صَلَاةُ الْعِيدِ: bayram namazı.
يَخْرُجُونَ ; yahrucûne ; çıkıyorlar ; they go out ; f ; n=Mazisi: خَرَجَ (harace) çıktı.
يَتَبَادَلُونَ ; yetebâdelûne ; karşılıklı veriyorlar ; they exchange ; f ; n=Mazisi: تَبَادَلَ (tebâdele) karşılıklı verdi.
عِيد سَعِيد ; ‘îd sa‘îd ; iyi bayramlar ; happy feast ; k
يُعْطُونَ ; yu‘tûne ; veriyorlar ; they give ; f ; n=Mazisi: أَعْطَى (a‘tâ) verdi.
فُقَرَاء ; fukarâ' ; fakirler, yoksullar ; the poor ; i ; n=Tekili: فَقِير (fakîr).
يَفْرَحُونَ ; yefrahûne ; seviniyorlar ; they rejoice ; f ; n=Mazisi: فَرِحَ (feriha) sevindi. لِيَفْرَحُوا: sevinsinler diye.
أَغْنِيَاء ; ağniyâ' ; zenginler ; the rich ; i ; n=Tekili: غَنِيّ (ğaniyy).
أَمَّا ; emmâ ; ...e gelince ; as for ; h ; n=Ardından gelen cümle فَـ ile başlar: أَمَّا الْأَطْفَالُ فَيَلْعَبُونَ: çocuklara gelince, onlar oynarlar.
يَلْعَبُونَ ; yel‘abûne ; oynuyorlar ; they play ; f ; n=Mazisi: لَعِبَ (le‘ibe) oynadı.
أَلْعَاب ; el‘âb ; oyunlar, oyuncaklar ; games, toys ; i ; n=Tekili: لُعْبَة (lu‘be).
يَخْرُجُ ; yahrucu ; çıkıyor ; he goes out ; f ; n=Mazisi: خَرَجَ (harace) çıktı.
أَمْوَال ; emvâl ; mallar, paralar ; money, wealth ; i ; n=Tekili: مَال (mâl).
رَسْمِيّ ; resmî ; resmî ; formal, official ; s ; n=Dişili: رَسْمِيَّة (resmiyye). بَدْلَة رَسْمِيَّة: takım elbise.
رَقَصَ ; rakasa ; dans etti ; he danced ; f ; mu=يَرْقُصُ/yerkusu
تَدْعُو ; ted‘û ; davet ediyor (kadın) ; she invites ; f ; n=Mazisi: دَعَا (de‘â) davet etti.
صَدِيقَات ; sadîkât ; kız arkadaşlar ; (female) friends ; i ; n=Tekili: صَدِيقَة (sadîka).
يَفْرَحُ ; yefrahu ; seviniyor ; he rejoices ; f ; n=Mazisi: فَرِحَ (feriha) sevindi.
اِفْرَحْ ; ifrah ; sevin ; rejoice ; f ; n=Mazisi: فَرِحَ (feriha) sevindi.
تَصْنَعُ ; tasna‘u ; yapıyor (kadın) ; she makes ; f ; n=Mazisi: صَنَعَ (sana‘a) yaptı.
يَفْتَحُ ; yeftehu ; açıyor ; he opens ; f ; n=Mazisi: فَتَحَ (fetaha) açtı.
تَحْتَفِلُ ; tahtefilu ; kutluyor (kadın) ; she celebrates ; f ; n=Mazisi: اِحْتَفَلَ (ihtefele) kutladı.
تَنْتَظِرُ ; tentaziru ; bekliyor (kadın) ; she waits ; f ; n=Mazisi: اِنْتَظَرَ (intazara) bekledi.
عَرُوس ; ‘arûs ; gelin ; bride ; i ; n=Çoğulu: عَرَائِس (‘arâis). Damat: عَرِيس (‘arîs).
مَرْكَزُ التَّجْمِيلِ ; merkezu't-tecmîl ; güzellik merkezi, kuaför ; beauty salon ; i ; n=مَرْكَز (merkez): merkez. تَجْمِيل (tecmîl): güzelleştirme.
اِجْلِسِي ; iclisî ; otur (kadına) ; sit (f.) ; f ; n=Mazisi: جَلَسَ (celese) oturdu. Erkeğe: اِجْلِسْ (iclis).
قَطَعَتْ ; kata‘at ; kesti (kadın) ; she cut ; f ; n=Eril: قَطَعَ (kata‘a) kesti.
لَبِسَتْ ; lebiset ; giydi (kadın) ; she wore ; f ; n=Eril: لَبِسَ (lebise) giydi.
خَرَجَتْ ; haracet ; çıktı (kadın) ; she went out ; f ; n=Eril: خَرَجَ (harace) çıktı.
مُسْرِع ; musri‘ ; acele eden, hızlı ; hurrying ; s ; n=Dişili: مُسْرِعَة (musri‘a). خَرَجَتْ مُسْرِعَةً: aceleyle çıktı.
فَنَّان ; fennân ; sanatçı, ressam ; artist ; i ; n=Çoğulu: فَنَّانُونَ (fennânûne).
جُدْرَان ; cudrân ; duvarlar ; walls ; i ; n=Tekili: جِدَار (cidâr).
اُدْرُسِي ; udrusî ; ders çalış (kadına) ; study (f.) ; f ; n=Mazisi: دَرَسَ (derase) ders çalıştı. Erkeğe: اُدْرُسْ (udrus).
سَتَدْعُو ; sated‘û ; davet edecek (kadın) ; she will invite ; f ; n=Mazisi: دَعَا (de‘â) davet etti.
حَضَرْتَ ; hadarte ; katıldın, bulundun ; you attended ; f ; n=Mazisi: حَضَرَ (hadara) geldi, katıldı.
غَيِّرْ ; ğayyir ; değiştir ; change ; f ; n=Mazisi: غَيَّرَ (ğayyera) değiştirdi. غَيِّرْ مَا يَلْزَمُ: gerekeni değiştir.
يَلْزَمُ ; yelzemu ; gerekiyor ; it is necessary ; f ; n=Mazisi: لَزِمَ (lezime) gerekti. مَا يَلْزَمُ: gereken.
حَوِّلِ الْأَفْعَالَ الْآتِيَةَ إِلَى الْمُضَارِعِ وَالْأَمْرِ ; havvili'l-ef‘âle'l-âtiyete ile'l-mudâri‘i ve'l-emr ; aşağıdaki fiilleri muzariye ve emre çevir ; change the following verbs into the present and the imperative ; k
اُكْتُبِ الْكَلِمَاتِ الْآتِيَةَ فِي الْفَرَاغِ الْمُنَاسِبِ ; uktubi'l-kelimâti'l-âtiyete fi'l-ferâği'l-munâsib ; aşağıdaki kelimeleri uygun boşluğa yaz ; write the following words in the right blank ; k
حَوِّلِ الْأَفْعَالَ الْمُضَارِعَةَ إِلَى أَفْعَالِ أَمْرٍ وَغَيِّرْ مَا يَلْزَمُ كَمَا فِي النَّمُوذَجِ ; havvili'l-ef‘âle'l-mudâri‘ate ilâ ef‘âli emrin ve ğayyir mâ yelzemu kemâ fi'n-nemûzec ; muzari fiilleri emir fiillerine çevir, örnekteki gibi gerekeni değiştir ; change the present verbs into imperatives and change what is needed, as in the example ; k
اُكْتُبْ فِعْلَ الْأَمْرِ كَمَا فِي النَّمُوذَجِ ; uktub fi‘le'l-emri kemâ fi'n-nemûzec ; örnekteki gibi emir fiilini yaz ; write the imperative as in the example ; k
حَوِّلِ الْأَفْعَالَ الْمَاضِيَةَ إِلَى أَفْعَالِ أَمْرٍ وَغَيِّرْ مَا يَلْزَمُ كَمَا فِي النَّمُوذَجِ ; havvili'l-ef‘âle'l-mâdiyete ilâ ef‘âli emrin ve ğayyir mâ yelzemu kemâ fi'n-nemûzec ; mazi fiilleri emir fiillerine çevir, örnekteki gibi gerekeni değiştir ; change the past verbs into imperatives and change what is needed, as in the example ; k
اِسْتَخْدِمِ الْأَفْعَالَ الْآتِيَةَ فِي جُمَلٍ مُفِيدَةٍ ; istahdimi'l-ef‘âle'l-âtiyete fî cumelin mufîde ; aşağıdaki fiilleri anlamlı cümlelerde kullan ; use the following verbs in meaningful sentences ; k
أَكْمِلْ مَا يَأْتِي ; ekmil mâ ye'tî ; aşağıdakileri tamamla ; complete the following ; k

# Sağlık (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 14. ders)
مَرْضَى ; merdâ ; hastalar ; patients, the sick ; i ; n=Tekili: مَرِيض (merîd).
شِفَاء ; şifâ' ; şifa, iyileşme ; recovery, cure ; i ; n=أَتَمَنَّى لَكَ الشِّفَاءَ: geçmiş olsun, şifalar dilerim.
يُعَالِجُ ; yu‘âlicu ; tedavi ediyor ; he treats ; f ; n=Mazisi: عَالَجَ (‘âlece) tedavi etti.
وَصْفَة ; vasfe ; reçete ; prescription ; i ; n=Çoğulu: وَصَفَات (vasafât). وَصْفَةٌ طِبِّيَّةٌ: doktor reçetesi.
يَنْقُلُ ; yenkulu ; taşıyor, naklediyor ; he transports ; f ; n=Mazisi: نَقَلَ (nakale) taşıdı.
حُقْنَة ; hukne ; iğne, enjeksiyon ; injection ; i ; n=Çoğulu: حُقَن (hukan).
يَفْحَصُ ; yefhasu ; muayene ediyor ; he examines ; f ; n=Mazisi: فَحَصَ (fehasa) muayene etti.
اِسْتَلْقِ ; istelki ; uzan ; lie down ; f ; n=Mazisi: اِسْتَلْقَى (istelkâ) uzandı. اِسْتَلْقِ عَلَى السَّرِيرِ: yatağa uzan.
اِكْشِفْ ; ikşif ; aç, göster ; uncover ; f ; n=Mazisi: كَشَفَ (keşefe) açtı, ortaya çıkardı. اِكْشِفْ عَنْ بَطْنِكَ: karnını aç.
سَيَّارَةُ الْإِسْعَافِ ; seyyâratu'l-is‘âf ; ambulans ; ambulance ; i ; n=إِسْعَاف (is‘âf): ilk yardım.
حَالَاتُ الضَّرُورَةِ ; hâlâtu'd-darûra ; acil durumlar ; emergencies ; i ; n=حَالَة (hâle): durum. ضَرُورَة (darûra): zorunluluk.
الْوَجَبَات الصِّحِّيَّة ; el-vecebâtu's-sıhhiyye ; sağlıklı yemekler ; healthy meals ; i ; n=وَجْبَة (vecbe): öğün, yemek. صِحِّيّ (sıhhî): sağlıklı.
أَتَمَنَّى لَكَ الشِّفَاءَ ; etemennâ leke'ş-şifâ' ; geçmiş olsun, şifalar dilerim ; get well soon ; k
يَذْهَبُونَ ; yezhebûne ; gidiyorlar ; they go ; f ; n=Mazisi: ذَهَبَ (zehebe) gitti.
يُرِيدُونَ ; yurîdûne ; istiyorlar ; they want ; f ; n=Mazisi: أَرَادَ (erâde) istedi.
يَأْتُونَ ; ye'tûne ; geliyorlar ; they come ; f ; n=Mazisi: أَتَى (etâ) geldi.
يَحْمِلُونَ ; yahmilûne ; taşıyorlar ; they carry ; f ; n=Mazisi: حَمَلَ (hamele) taşıdı.
يُعَالِجُونَ ; yu‘âlicûne ; tedavi ediyorlar ; they treat ; f ; n=Mazisi: عَالَجَ (‘âlece) tedavi etti.
مُمَرِّضُونَ ; mumarridûne ; hemşireler (erkek) ; (male) nurses ; i ; n=Tekili: مُمَرِّض (mumarrid).
مُمَرِّضَات ; mumarridât ; hemşireler (kadın) ; (female) nurses ; i ; n=Tekili: مُمَرِّضَة (mumarrida).
يَنْقُلُونَ ; yenkulûne ; taşıyorlar, nakletiyorlar ; they transport ; f ; n=Mazisi: نَقَلَ (nakale) taşıdı.
ضَرُورَة ; darûra ; zorunluluk, acil ihtiyaç ; necessity, emergency ; i ; n=Çoğulu: ضَرُورَات (darûrât). حَالَاتُ الضَّرُورَةِ: acil durumlar.
يَشْعُرُونَ ; yeş‘urûne ; hissediyorlar ; they feel ; f ; n=Mazisi: شَعَرَ (şe‘ara) hissetti. يَشْعُرُونَ بِأَلَمٍ: ağrı hissediyorlar.
يَشْتَرُونَ ; yeşterûne ; satın alıyorlar ; they buy ; f ; n=Mazisi: اِشْتَرَى (iştera) satın aldı.
يُمَارِسُونَ ; yumârisûne ; yapıyorlar (spor gibi) ; they practice ; f ; n=Mazisi: مَارَسَ (mârase) yaptı. يُمَارِسُونَ الرِّيَاضَةَ: spor yapıyorlar.
يَأْكُلُونَ ; ye'kulûne ; yiyorlar ; they eat ; f ; n=Mazisi: أَكَلَ (ekele) yedi.
مَا بِكَ ; mâ bike ; neyin var? ; what is wrong with you? ; k ; n=Kadına: مَا بِكِ (mâ biki).
تَنَاوَلْتَ ; tenâvelte ; yedin, aldın ; you ate, you had ; f ; n=Mazisi: تَنَاوَلَ (tenâvele) yedi, aldı.
تَنَاوَلْتُ ; tenâveltu ; yedim, aldım ; I ate, I had ; f ; n=Mazisi: تَنَاوَلَ (tenâvele) yedi, aldı.
اِفْتَحْ ; iftah ; aç ; open ; f ; n=Mazisi: فَتَحَ (fetaha) açtı. اِفْتَحْ فَمَكَ: ağzını aç.
قُلْ ; kul ; söyle, de ; say ; f ; n=Mazisi: قَالَ (kâle) dedi.
آه ; âh ; ah, aaa ; ah ; h ; n=Ağız açılınca çıkarılan ses.
أَكَلْتَ ; ekelte ; yedin ; you ate ; f ; n=Mazisi: أَكَلَ (ekele) yedi.
أَدْوِيَة ; edviye ; ilaçlar ; medicines ; i ; n=Tekili: دَوَاء (devâ').
خُذْ ; huz ; al ; take ; f ; n=Mazisi: أَخَذَ (ehaze) aldı.
سَتُسَاعِدُ ; setusâ‘idu ; yardım edecek (dişil) ; it (f.) will help ; f ; n=Mazisi: سَاعَدَ (sâ‘ade) yardım etti. سَتُسَاعِدُكَ عَلَى الشِّفَاءِ: iyileşmene yardım edecek.
مُمَرِّضَانِ ; mumarridâni ; iki hemşire (erkek) ; two (male) nurses ; i ; n=Tekili: مُمَرِّض (mumarrid). مُمَرِّضَيْنِ (mumarrideyni) şekli de kullanılır.
نَشِيطَانِ ; neşîtâni ; çalışkan (ikisi) ; active (dual) ; s ; n=Tekili: نَشِيط (neşît). نَشِيطَيْنِ (neşîteyni) şekli de kullanılır.
نَشِيطُونَ ; neşîtûne ; çalışkan (onlar) ; active (pl.) ; s ; n=Tekili: نَشِيط (neşît).
نَشِيطَة ; neşîta ; çalışkan, hareketli (dişil) ; active (f.) ; s ; n=Eril: نَشِيط (neşît).
مُمَرِّضَتَانِ ; mumarridatâni ; iki hemşire (kadın) ; two (female) nurses ; i ; n=Tekili: مُمَرِّضَة (mumarrida). مُمَرِّضَتَيْنِ (mumarridateyni) şekli de kullanılır.
نَشِيطَتَانِ ; neşîtatâni ; çalışkan (ikisi, dişil) ; active (f. dual) ; s ; n=Tekili: نَشِيطَة (neşîta). نَشِيطَتَيْنِ (neşîtateyni) şekli de kullanılır.
نَشِيطَات ; neşîtât ; çalışkan (onlar, dişil) ; active (f. pl.) ; s ; n=Tekili: نَشِيطَة (neşîta).
مُوَظَّفَة ; muvazzafe ; memur, çalışan (kadın) ; employee (f.) ; i ; n=Çoğulu: مُوَظَّفَات (muvazzafât).
مُوَظَّفَانِ ; muvazzafâni ; iki memur ; two employees ; i ; n=Tekili: مُوَظَّف (muvazzaf). مُوَظَّفَيْنِ (muvazzafeyni) şekli de kullanılır.
مُوَظَّفَتَانِ ; muvazzafetâni ; iki memur (kadın) ; two (female) employees ; i ; n=Tekili: مُوَظَّفَة (muvazzafe). مُوَظَّفَتَيْنِ (muvazzafeteyni) şekli de kullanılır.
مُوَظَّفُونَ ; muvazzafûne ; memurlar ; employees ; i ; n=Tekili: مُوَظَّف (muvazzaf).
مَرِيضَانِ ; merîdâni ; iki hasta ; two patients ; i ; n=Tekili: مَرِيض (merîd). مَرِيضَيْنِ (merîdeyni) şekli de kullanılır.
طَبِيبَتَانِ ; tabîbetâni ; iki doktor (kadın) ; two (female) doctors ; i ; n=Tekili: طَبِيبَة (tabîbe). طَبِيبَتَيْنِ (tabîbeteyni) şekli de kullanılır.
مُسَافِرُونَ ; musâfirûne ; yolcular ; travelers ; i ; n=Tekili: مُسَافِر (musâfir).
مُعَلِّمَات ; mu‘allimât ; öğretmenler (kadın) ; (female) teachers ; i ; n=Tekili: مُعَلِّمَة (mu‘allime).
أُخْتَانِ ; uhtâni ; iki kız kardeş ; two sisters ; i ; n=Tekili: أُخْت (uht). أُخْتَيْنِ (uhteyni) şekli de kullanılır.
مِمَّ ; mimme ; neden, neyden ; of what ; h ; n=مِنْ + مَا. مِمَّ تَخَافُ: neden korkuyorsun?
تُنَظِّفُ ; tunazzifu ; temizliyor (kadın) ; she cleans ; f ; n=Mazisi: نَظَّفَ (nazzafa) temizledi.
يُعْطِي ; yu‘tî ; veriyor ; he gives ; f ; n=Mazisi: أَعْطَى (a‘tâ) verdi.
فَحَصَ ; fehasa ; muayene etti ; he examined ; f ; mu=يَفْحَصُ/yefhasu
شَعَرَتْ ; şe‘arat ; hissetti (kadın) ; she felt ; f ; n=Eril: شَعَرَ (şe‘ara) hissetti.
اِسْتَعْمِلْ ; ista‘mil ; kullan ; use ; f ; n=Mazisi: اِسْتَعْمَلَ (ista‘mele) kullandı.
اِشْتَرِكْ مَعَ زَمِيلِكَ فِي حِوَارٍ وَاسْتَعْمِلْ مَا يَأْتِي ; iştarik me‘a zemîlike fî hıvârin vesta‘mil mâ ye'tî ; aşağıdakileri kullanarak arkadaşınla konuş ; have a dialogue with your classmate using the following ; k
ضَعِ الْكَلِمَةَ الْمُنَاسِبَةَ فِي الْفَرَاغِ كَمَا فِي النَّمُوذَجِ ; da‘i'l-kelimete'l-munâsibete fi'l-ferâği kemâ fi'n-nemûzec ; örnekteki gibi uygun kelimeyi boşluğa koy ; put the right word in the blank as in the example ; k
اُكْتُبْ جُمْلَةً مُنَاسِبَةً لِكُلِّ صُورَةٍ ; uktub cumleten munâsibeten li-kulli sûra ; her resim için uygun bir cümle yaz ; write a suitable sentence for each picture ; k
اُكْتُبِ الْفِعْلَ الْمُضَارِعَ ; uktubi'l-fi‘le'l-mudâri‘ ; muzari fiili yaz ; write the present-tense verb ; k

# Katılma ve karşı çıkma (kitaptan: Silsiletü'l-Lisan Arapçaya Giriş 2, 15. ders)
مَقْبُول ; makbûl ; kabul edilebilir, makul ; acceptable ; s ; n=Dişili: مَقْبُولَة (makbûle).
أُجَرِّبُ ; ucerribu ; deniyorum ; I try ; f ; n=Mazisi: جَرَّبَ (cerrabe) denedi. هَلْ يُمْكِنُنِي أَنْ أُجَرِّبَهَا: onu deneyebilir miyim?
مُوَافِق ; muvâfik ; katılan, razı; tamam ; agreeing; OK ; s ; n=Dişili: مُوَافِقَة (muvâfika). Tek başına söylenince: tamam, kabul.
رَاتِب ; râtib ; maaş ; salary ; i ; n=Çoğulu: رَوَاتِب (revâtib).
تُخَالِفُ ; tuhâlifu ; uymuyorsun, karşı çıkıyorsun ; you break (rules), you oppose ; f ; n=Mazisi: خَالَفَ (hâlefe) uymadı, karşı çıktı. لَا تُخَالِفِ التَّعْلِيمَاتِ: talimatlara aykırı davranma.
تَعْلِيمَات ; ta‘lîmât ; talimatlar, kurallar ; instructions, rules ; i ; n=Tekili: تَعْلِيمَة (ta‘lîme).
تَرْفُضُ ; terfudu ; reddediyorsun ; you refuse ; f ; n=Mazisi: رَفَضَ (rafada) reddetti.
مَمْنُوع ; memnû‘ ; yasak ; forbidden ; s ; n=Dişili: مَمْنُوعَة (memnû‘a). التَّدْخِينُ مَمْنُوعٌ: sigara içmek yasaktır.
هَلْ يُمْكِنُنِي ; hel yumkinunî ; ...ebilir miyim? ; may I? ; k ; n=هَلْ يُمْكِنُنِي أَنْ أُجَرِّبَهَا: onu deneyebilir miyim?
سِيرَة ذَاتِيَّة ; sîre zâtiyye ; özgeçmiş, CV ; CV, resume ; i
مُوَافَقَة ; muvâfaka ; onay, katılma ; agreement ; i ; n=الْمُوَافَقَةُ وَالْمُخَالَفَةُ: katılma ve karşı çıkma.
مُخَالَفَة ; muhâlefe ; karşı çıkma, aykırılık ; disagreement, violation ; i ; n=Çoğulu: مُخَالَفَات (muhâlefât).
عَمَّ ; ‘amme ; ne hakkında, neyi ; about what ; h ; n=عَنْ + مَا. عَمَّ يَبْحَثُ: ne arıyor?
يَبْحَثُ ; yebhasu ; arıyor ; he looks for ; f ; n=Mazisi: بَحَثَ (behase) aradı. يَبْحَثُ عَنْ: ...i arıyor.
يَأْخُذُ ; ye'huzu ; alıyor ; he takes ; f ; n=Mazisi: أَخَذَ (ehaze) aldı.
اِشْتَرَيْتَ ; iştereyte ; satın aldın ; you bought ; f ; n=Mazisi: اِشْتَرَى (iştera) satın aldı.
مَعْكَرُونَة ; ma‘kerûne ; makarna ; pasta, macaroni ; i
رِيَاضِيّ ; riyâdî ; sporla ilgili; sporcu ; sporty; athlete ; s ; n=Dişili: رِيَاضِيَّة (riyâdiyye). السَّيَّارَةُ الرِّيَاضِيَّةُ: spor araba.
سَيَّارَات ; seyyârât ; arabalar ; cars ; i ; n=Tekili: سَيَّارَة (seyyâra).
حَوَالَيْ ; havâley ; yaklaşık, civarında ; about, approximately ; zf ; n=حَوَالَيْ خَمْسِ مِئَةِ دِينَارٍ: yaklaşık beş yüz dinar.
أَلَّا ; ellâ ; -memesi, -mamak ; that not ; h ; n=أَنْ + لَا. أَرْجُو أَلَّا تُخَالِفَ التَّعْلِيمَاتِ: talimatlara aykırı davranmamanı rica ederim.
وَافَقَ ; vâfeka ; kabul etti, razı oldu ; he agreed ; f ; mu=يُوَافِقُ/yuvâfiku | n=وَافَقَ عَلَى: ...i kabul etti.
أَعْجَبَ ; a‘cebe ; hoşuna gitti ; he pleased ; f ; mu=يُعْجِبُ/yu‘cibu | n=أَعْجَبَهُ: onun hoşuna gitti.
أَقْبَلُ ; akbelu ; kabul ediyorum ; I accept ; f ; n=Mazisi: قَبِلَ (kabile) kabul etti. لَا أَقْبَلُ: kabul etmiyorum.
تُوَافِقُ ; tuvâfiku ; katılıyorsun, kabul ediyorsun ; you agree ; f ; n=Mazisi: وَافَقَ (vâfeka) kabul etti. تُوَافِقُ عَلَى: ...i kabul ediyorsun.
أُوَافِقُ ; uvâfiku ; katılıyorum, kabul ediyorum ; I agree ; f ; n=Mazisi: وَافَقَ (vâfeka) kabul etti. لَا أُوَافِقُ: katılmıyorum.
يُخَالِفُ ; yuhâlifu ; uymuyor, karşı çıkıyor ; he breaks (rules), he opposes ; f ; n=Mazisi: خَالَفَ (hâlefe) uymadı, karşı çıktı.
إِشَارَاتُ الْمُرُورِ ; işârâtu'l-murûr ; trafik işaretleri, trafik ışıkları ; traffic signs, traffic lights ; i ; n=إِشَارَة (işâra): işaret. مُرُور (murûr): trafik, geçiş.
حُضُور ; hudûr ; katılma, gelme ; attendance ; i ; n=لَا أَسْتَطِيعُ الْحُضُورَ: gelemem.
تَدْخِين ; tedhîn ; sigara içme ; smoking ; i ; n=التَّدْخِينُ مَمْنُوعٌ: sigara içmek yasaktır.
نَصّ ; nass ; metin ; text ; i ; n=Çoğulu: نُصُوص (nusûs).
أَسْطُر ; estur ; satırlar ; lines ; i ; n=Tekili: سَطْر (satr).
تُعَبِّرُ ; tu‘abbiru ; ifade ediyorsun ; you express ; f ; n=Mazisi: عَبَّرَ (‘abbera) ifade etti. تُعَبِّرُ عَنْ رَأْيِكَ: düşünceni ifade ediyorsun.
يُنَاسِبُ ; yunâsibu ; uyuyor, uygun düşüyor ; it suits ; f ; n=Mazisi: نَاسَبَ (nâsebe) uydu.
اِشْتَرِكْ مَعَ زَمِيلِكَ فِي حِوَارٍ وَاسْتَخْدِمْ مَا يَأْتِي ; iştarik me‘a zemîlike fî hıvârin vestahdim mâ ye'tî ; aşağıdakileri kullanarak arkadaşınla konuş ; have a dialogue with your classmate using the following ; k
اُكْتُبِ الْفِعْلَ الْمَاضِيَ ; uktubi'l-fi‘le'l-mâdî ; mazi fiili yaz ; write the past-tense verb ; k

# Ramazan ve ibadet
هِلَال ; hilâl ; hilal, yeni ay ; crescent moon ; i
صَوْم ; savm ; oruç ; fasting ; i
صِيَام ; siyâm ; oruç, oruç tutma ; fasting ; i ; v=sıyam
صَائِم ; sâim ; oruçlu ; fasting ; s
إِفْطَار ; iftâr ; iftar ; breaking the fast ; i ; n=Birçok Arap ülkesinde kahvaltı için de kullanılır.
سُحُور ; suhûr ; sahur yemeği ; pre-dawn meal ; i ; v=sahur
إِمْسَاك ; imsâk ; imsak, oruca başlama vakti ; start of the fast ; i
إِمْسَاكِيَّة ; imsâkiyye ; imsakiye ; Ramadan timetable ; i
تَرَاوِيح ; terâvîh ; teravih namazı ; tarawih prayer ; i ; v=teravih
أَذَان ; ezân ; ezan ; call to prayer ; i
قُرْآن ; kur'ân ; Kur'an ; Quran ; i
سُورَة ; sûra ; sure ; surah ; i
آيَة ; âye ; ayet ; verse ; i ; v=ayet
دُعَاء ; du‘â' ; dua ; supplication ; i
زَكَاة ; zekât ; zekât ; alms ; i
زَكَاةُ الْفِطْرِ ; zekâtu'l-fitr ; fitre, fıtır sadakası ; alms at the end of Ramadan ; k
صَدَقَة ; sadaka ; sadaka ; charity ; i
تَمْر ; temr ; hurma ; dates ; i
فَانُوس ; fânûs ; fener ; lantern ; i ; n=Mısır'da Ramazan süsü olarak bilinir.
مِسْبَحَة ; misbaha ; tesbih ; prayer beads ; i
اِعْتِكَاف ; i‘tikâf ; itikâf ; retreat in the mosque ; i
ثَوَاب ; sevâb ; sevap ; reward ; i
رَحْمَة ; rahme ; rahmet, merhamet ; mercy ; i
مَغْفِرَة ; mağfira ; bağışlanma, mağfiret ; forgiveness ; i
لَيْلَةُ الْقَدْرِ ; leyletu'l-kadr ; Kadir Gecesi ; the Night of Decree ; k ; v=leyletul kadr
عِيدُ الْفِطْرِ ; ‘îdu'l-fitr ; Ramazan Bayramı ; Eid al-Fitr ; k
عِيدُ الْأَضْحَى ; ‘îdu'l-adhâ ; Kurban Bayramı ; Eid al-Adha ; k
رَمَضَان مُبَارَك ; ramadân mubârek ; Ramazanınız mübarek olsun ; blessed Ramadan ; k
تَقَبَّلَ اللّٰهُ ; tekabbelallâhu ; Allah kabul etsin ; may God accept ; k
إِفْطَارًا شَهِيًّا ; iftâran şehiyyen ; afiyetli iftarlar ; enjoy your iftar ; k
أَفْطَرَ ; aftara ; orucunu açtı, iftar etti ; he broke his fast ; f ; mu=يُفْطِرُ/yuftiru
تَسَحَّرَ ; tesahhara ; sahur yaptı ; he had the pre-dawn meal ; f ; mu=يَتَسَحَّرُ/yetesahharu

# Okul üniteleri
مَرْحَبًا بِكَ ; merhaben bike ; hoş geldin, merhaba sana ; welcome ; k
تَشَرَّفْتُ ; teşerraftu ; memnun oldum, şeref duydum ; pleased to meet you ; f
مَا مِهْنَتُكَ ; mâ mihnetuke ; mesleğin ne ; what is your job ; k
صَدِيقِي ; sadîkî ; arkadaşım ; my friend ; i
صَدِيقَتِي ; sadîkatî ; arkadaşım (kız) ; my friend (f.) ; i
مَقْعَد ; mak‘ad ; sıra, oturak ; desk, seat ; i
مِمْحَاة ; mimhât ; silgi ; eraser ; i
مِبْرَاة ; mibrât ; kalemtıraş ; pencil sharpener ; i
مِنْقَلَة ; minkale ; açıölçer, iletki ; protractor ; i
بَرْجَل ; bercel ; pergel ; compass (for drawing) ; i ; n=فِرْجَار (fircâr) de denir.
لَاصِق ; lâsık ; yapıştırıcı ; glue ; i
أَغْلِقْ ; ağlik ; kapat ; close ; f
يُوجَدُ ; yûcedu ; var, bulunur ; there is ; f ; n=Yerle birlikte: يُوجَدُ فِي الصَّفِّ (sınıfta var). Dişili: تُوجَدُ (tûcedu).
مُخْتَبَر ; muhteber ; laboratuvar ; laboratory ; i
مَقْصِف ; maksıf ; kantin ; school canteen ; i
فِنَاءُ الْمَدْرَسَةِ ; finâu'l-medrese ; okul bahçesi ; schoolyard ; i
غُرْفَة الْمُدِيرِ ; ğurfetu'l-mudîr ; müdür odası ; principal's office ; i
غُرْفَة الْمُعَلِّمِينَ ; ğurfetu'l-mu‘allimîn ; öğretmenler odası ; teachers' room ; i
غُرْفَة الْأَطْفَالِ ; ğurfetu'l-atfâl ; çocuk odası ; children's room ; i
خَرِيطَة ; harîta ; harita ; map ; i
سَبُّورَة ذَكِيَّة ; sebbûra zekiyye ; akıllı tahta ; smart board ; i
الثَّانِي ; es-sânî ; ikinci ; second ; s
الرَّابِع ; er-râbi‘ ; dördüncü ; fourth ; s
الْخَامِس ; el-hâmis ; beşinci ; fifth ; s
السَّادِس ; es-sâdis ; altıncı ; sixth ; s
الثَّامِن ; es-sâmin ; sekizinci ; eighth ; s
التَّاسِع ; et-tâsi‘ ; dokuzuncu ; ninth ; s
الطَّابَقُ الْأَوَّلُ ; et-tâbaku'l-evvel ; birinci kat ; first floor ; k
الْمَدْرَسَةُ الْمُتَوَسِّطَةُ ; el-medresetu'l-mutevassıta ; ortaokul ; middle school ; i
ثَانَوِيَّة ; sâneviyye ; lise ; high school ; i
عَامِلَة ; ‘âmile ; işçi (kadın) ; worker (f.) ; i
مُهَنْدِسَة ; muhendise ; mühendis (kadın) ; engineer (f.) ; i
تَاجِرَة ; tâcira ; tüccar (kadın) ; merchant (f.) ; i
مُتَقَاعِدَة ; mutekâ‘ide ; emekli (kadın) ; retired (f.) ; s
كَبِيرَة ; kebîra ; büyük (dişil) ; big (f.) ; s
صَغِيرَة ; sağîra ; küçük (dişil) ; small (f.) ; s
جَدِيدَة ; cedîde ; yeni (dişil) ; new (f.) ; s
نَظِيفَة ; nazîfe ; temiz (dişil) ; clean (f.) ; s
جَمِيلَة ; cemîle ; güzel (dişil) ; beautiful (f.) ; s
مَاهِرَة ; mâhira ; usta, becerikli (dişil) ; skilful (f.) ; s
حَفِيدَة ; hafîde ; kız torun ; granddaughter ; i
سَائِقَة ; sâika ; şoför, sürücü (kadın) ; driver (f.) ; i
بَيْطَرِيَّة ; baytariyye ; veteriner (kadın) ; vet (f.) ; i
فَلَّاحَة ; fellâha ; çiftçi (kadın) ; farmer (f.) ; i
مُحَامِيَة ; muhâmiye ; avukat (kadın) ; lawyer (f.) ; i
شُرْطِيَّة ; şurtiyye ; polis (kadın) ; police officer (f.) ; i
ضَابِطَة ; dâbita ; subay (kadın) ; officer (f.) ; i
مُمَثِّلَة ; mumessile ; oyuncu (kadın) ; actress ; i
صَيْدَلَانِيَّة ; saydelâniyye ; eczacı (kadın) ; pharmacist (f.) ; i
مُضِيفَة ; mudîfe ; hostes ; flight attendant ; i
مُصَلِّح ; musallih ; tamirci ; repairman ; i
أُمْنِيَّة ; umniyye ; dilek, hayal ; wish ; i ; n=أُمْنِيَّتِي (umniyyetî): hayalim, dileğim.
حِسّ ; hiss ; duyu, his ; sense ; i
قَلِقَة ; kalika ; endişeli (dişil) ; worried (f.) ; s
مُتْعَبَة ; mut‘abe ; yorgun (dişil) ; tired (f.) ; s
حَزِينَة ; hazîne ; üzgün (dişil) ; sad (f.) ; s
سَعِيدَة ; se‘îde ; mutlu (dişil) ; happy (f.) ; s
مُمِلّ ; mumill ; sıkıcı ; boring ; s
مُتَهَيِّج ; mutehayyic ; heyecanlı ; excited ; s ; n=Aynı anlamda مُتَحَمِّس (mutehammis) daha yaygındır.
شِبْشِب ; şibşib ; terlik ; slippers ; i
وِشَاح ; vişâh ; atkı ; scarf ; i
عَاصِفَة ; ‘âsıfe ; fırtına ; storm ; i
ضَبَابِيّ ; dabâbî ; sisli ; foggy ; s
مُرْتَفِع ; murtefi‘ ; yüksek ; high ; s
مُنْخَفِض ; munhafid ; düşük, alçak ; low ; s
رَجُل الثَّلْجِ ; raculu's-selc ; kardan adam ; snowman ; i
تَزَلُّج ; tezelluc ; kayak, kayma ; skiing ; i
عُطْلَة صَيْفِيَّة ; ‘utla sayfiyye ; yaz tatili ; summer holiday ; i
كَيْفَ الْجَوُّ ; keyfe'l-cevv ; hava nasıl ; how is the weather ; k
يَنْزِلُ الْمَطَرُ ; yenzilu'l-matar ; yağmur yağıyor ; it is raining ; k
بَقَّال ; bakkâl ; bakkal ; grocer ; i
بِقَالَة ; bikâle ; bakkal dükkânı ; grocery shop ; i
قِرْطَاسِيَّة ; kırtâsiyye ; kırtasiye ; stationery ; i
سُوق شَعْبِيّ ; sûk şa‘bî ; halk pazarı ; street market ; i
عُلْبَة ; ‘ulbe ; kutu ; box ; i
بَسْكَوِيت ; beskevît ; bisküvi ; biscuit ; i
عِلْكَة ; ‘ilke ; sakız ; chewing gum ; i
مِشْمِش ; mişmiş ; kayısı ; apricot ; i
خَسّ ; hass ; marul ; lettuce ; i
بَقْدُونِس ; bakdûnis ; maydanoz ; parsley ; i
لَوْز ; levz ; badem ; almonds ; i
عَلَم ; ‘alem ; bayrak ; flag ; i
شَعْب ; şa‘b ; halk ; people, nation ; i
قَصْر ; kasr ; saray ; palace ; i
شَهِيد ; şehîd ; şehit ; martyr ; i
جَيْش ; ceyş ; ordu ; army ; i
قَائِد ; kâid ; komutan, lider ; commander, leader ; i
سُلْطَان ; sultân ; sultan, padişah ; sultan ; i
بَطَل ; batal ; kahraman, şampiyon ; hero, champion ; i
حَرْب ; harb ; savaş ; war ; i
نَصْر ; nasr ; zafer ; victory ; i
حُرِّيَّة ; hurriyye ; özgürlük, hürriyet ; freedom ; i
أُحَافِظُ ; uhâfizu ; koruyorum, özen gösteriyorum ; I look after ; f ; n=عَلَى ile kullanılır: أُحَافِظُ عَلَى الْبِيئَةِ, çevreyi koruyorum.
عِبَادَة ; ‘ibâde ; ibadet ; worship ; i
صَلَاةُ الْفَجْرِ ; salâtu'l-fecr ; sabah namazı ; dawn prayer ; k
صَلَاةُ الظُّهْرِ ; salâtu'z-zuhr ; öğle namazı ; noon prayer ; k
صَلَاةُ الْعَصْرِ ; salâtu'l-‘asr ; ikindi namazı ; afternoon prayer ; k
صَلَاةُ الْمَغْرِبِ ; salâtu'l-mağrib ; akşam namazı ; sunset prayer ; k
صَلَاةُ الْعِشَاءِ ; salâtu'l-‘işâ' ; yatsı namazı ; night prayer ; k
وُضُوء ; vudû' ; abdest ; ablution ; i
رُكُوع ; rukû‘ ; rükû ; bowing in prayer ; i
سُجُود ; sucûd ; secde ; prostration ; i
قِيَام ; kıyâm ; kıyam, ayakta durma ; standing ; i
قِبْلَة ; kıble ; kıble ; qibla ; i
حَجّ ; hacc ; hac ; hajj ; i
عُمْرَة ; ‘umra ; umre ; umrah ; i
أُضْحِيَة ; udhiye ; kurban ; sacrificial animal ; i
أُصَلِّي ; usallî ; namaz kılıyorum ; I pray ; f
أَصُومُ ; asûmu ; oruç tutuyorum ; I fast ; f
أَتَوَضَّأُ ; etevadda'u ; abdest alıyorum ; I perform ablution ; f
اِتِّصَال ; ittisâl ; bağlantı, telefon görüşmesi ; connection, call ; i
تَوَاصُل ; tevâsul ; iletişim ; communication ; i
هَاتِف جَوَّال ; hâtif cevvâl ; cep telefonu ; mobile phone ; i
لَوْحَة الْمَفَاتِيحِ ; levhatu'l-mefâtîh ; klavye ; keyboard ; i
فَأْرَة ; fe're ; fare ; mouse ; i
رِسَالَة قَصِيرَة ; risâle kasîra ; kısa mesaj ; text message ; i
ظَرْف ; zarf ; zarf ; envelope ; i
طَابِع ; tâbi‘ ; pul ; stamp ; i
مَوْقِع ; mevkı‘ ; site, konum ; website, location ; i
أَخْبَار ; ahbâr ; haberler ; news ; i
جَرِيدَة ; cerîde ; gazete ; newspaper ; i
أُرْسِلُ ; ursilu ; gönderiyorum ; I send ; f
أَنْشِطَة ; enşita ; etkinlikler ; activities ; i
نَادٍ ; nâdin ; kulüp ; club ; i ; n=Belirli hâli: النَّادِي (en-nâdî). Çoğulu: أَنْدِيَة (endiye).
رَسْم ; resm ; resim, çizim ; drawing ; i
شِطْرَنْج ; şitranc ; satranç ; chess ; i
تَصْوِير ; tasvîr ; fotoğraf çekme ; photography ; i
جُمْهُور ; cumhûr ; seyirciler, halk ; audience ; i
نِهَايَة ; nihâye ; son, bitiş ; end ; i
جَوْلَة ; cevle ; gezi, tur ; tour ; i
وَقْتُ الْفَرَاغِ ; vaktu'l-ferâğ ; boş zaman ; free time ; i
أُشَارِكُ ; uşâriku ; katılıyorum ; I take part ; f ; n=فِي ile kullanılır: أُشَارِكُ فِي الْمَسْرَحِيَّةِ, tiyatro oyununa katılıyorum.
أَخْتَارُ ; ahtâru ; seçiyorum ; I choose ; f
ثَقَافَة ; sekâfe ; kültür ; culture ; i
فَنّ ; fenn ; sanat ; art ; i
أَدَب ; edeb ; edebiyat ; literature ; i
شِعْر ; şi‘r ; şiir ; poetry ; i
رِوَايَة ; rivâye ; roman ; novel ; i
قَارِئ ; kâri' ; okuyucu ; reader ; i
مَعْرِض ; ma‘rid ; sergi, fuar ; exhibition, fair ; i
مَعْرِض الْكِتَابِ ; ma‘ridu'l-kitâb ; kitap fuarı ; book fair ; i
دَار النَّشْرِ ; dâru'n-neşr ; yayınevi ; publishing house ; i
خَطَّاط ; hattât ; hattat ; calligrapher ; i
خَزَف ; hazef ; seramik, çini ; ceramics ; i
نَسِيج ; nesîc ; dokuma, kumaş ; textile ; i
تُرَاث ; turâs ; kültürel miras ; heritage ; i
فُنُون يَدَوِيَّة ; funûn yedeviyye ; el sanatları ; handicrafts ; i
أَصْنَعُ ; asna‘u ; yapıyorum, üretiyorum ; I make ; f
قِيمَة ; kîme ; değer ; value ; i
صَدَاقَة ; sadâka ; arkadaşlık, dostluk ; friendship ; i
تَعَاوُن ; te‘âvun ; yardımlaşma, iş birliği ; cooperation ; i
اِحْتِرَام ; ihtirâm ; saygı ; respect ; i
مَحَبَّة ; mahabbe ; sevgi, muhabbet ; affection ; i
صِدْق ; sıdk ; doğruluk ; honesty ; i
أَمَانَة ; emâne ; emanet, güvenilirlik ; trust ; i
أَمِين ; emîn ; güvenilir ; trustworthy ; s
صَبْر ; sabr ; sabır ; patience ; i
كَرَم ; kerem ; cömertlik ; generosity ; i
عَدْل ; ‘adl ; adalet ; justice ; i
شُكْر ; şukr ; teşekkür, şükür ; thanks ; i
تَسَامُح ; tesâmuh ; hoşgörü ; tolerance ; i
مَسْؤُولِيَّة ; mes'ûliyye ; sorumluluk ; responsibility ; i
نَظَافَة ; nazâfe ; temizlik ; cleanliness ; i
سَعَادَة ; se‘âde ; mutluluk ; happiness ; i
تَلَوُّث ; televvus ; kirlilik ; pollution ; i
نُفَايَات ; nufâyât ; atıklar, çöp ; waste ; i
سَلَّة الْمُهْمَلَاتِ ; selletu'l-muhmelât ; çöp kutusu ; waste bin ; i
زِلْزَال ; zilzâl ; deprem ; earthquake ; i
فَيَضَان ; feyedân ; sel, su baskını ; flood ; i
حَرِيق ; harîk ; yangın ; fire ; i
كَارِثَة ; kârise ; felaket, afet ; disaster ; i ; n=Çoğulu: كَوَارِث (kevâris). كَوَارِث طَبِيعِيَّة: doğal afetler.
خَطَر ; hatar ; tehlike ; danger ; i
أَزْرَعُ ; ezra‘u ; ekiyorum, dikiyorum (bitki) ; I plant ; f
أَحْمِي ; ahmî ; koruyorum ; I protect ; f
الْكُرَةُ الطَّائِرَةُ ; el-kuratu't-tâira ; voleybol ; volleyball ; i
كُرَةُ الطَّاوِلَةِ ; kuratu't-tâvile ; masa tenisi ; table tennis ; i
تِنِس ; tinis ; tenis ; tennis ; i
مَشْي ; meşy ; yürüyüş ; walking ; i
تَسَلُّق ; teselluk ; tırmanma ; climbing ; i
مُصَارَعَة ; musâra‘a ; güreş ; wrestling ; i
رُكُوبُ الدَّرَّاجَةِ ; rukûbu'd-derrâce ; bisiklete binme ; cycling ; i
فَوْز ; fevz ; galibiyet, kazanma ; win ; i
أَلْعَبُ ; el‘abu ; oynuyorum ; I play ; f
أَسْبَحُ ; esbahu ; yüzüyorum ; I swim ; f
صَالَة الرِّيَاضَةِ ; sâletu'r-riyâda ; spor salonu ; gym ; i
وَدَاع ; vedâ‘ ; veda ; farewell ; i
شَهَادَة ; şehâde ; diploma, karne ; certificate ; i
ذِكْرَى ; zikrâ ; hatıra, anı ; memory ; i
`;
