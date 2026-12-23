/* Rehber yazılarının ikinci grubu (17 Aralık 2026): kelime konuları ve temel dil bilgisi. Biçimler guides.ts başındaki açıklamada. */
import type { Guide } from './guides';

const D = '2026-12-17';

export const MORE_GUIDES: Guide[] = [
  {
    slug: 'arapca-renkler',
    title: 'Arapça renkler: Renklerin eril ve dişil biçimleri, okunuşları',
    short: 'Arapça renkler',
    desc: `Arapça renk isimleri harekeli yazılışı ve okunuşuyla: kırmızı, mavi, yeşil, sarı, beyaz, siyah ve diğerleri. Renklerin eril ve dişil biçimleri, ef'al kalıbı ve renklerle cümle kurma.`,
    intro: `Arapçada renk sıfatları Türkçeden farklı olarak niteledikleri ismin cinsiyetine göre biçim değiştirir: kırmızı bir kalem ile kırmızı bir araba için ayrı kelimeler kullanılır. Bu yazıda temel renkleri eril ve dişil biçimleriyle, sonradan türetilen renk adlarını ve renklerle cümle kurmayı bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'temel', h: 'Temel renkler', blocks: [
        { p: `Altı temel renk, eril için {{أَفْعَل}} ef‘al, dişil için {{فَعْلَاء}} fa‘lâ' kalıbıyla yapılır. Renk anlamındaki kelime {{لَوْن}} levndir, çoğulu {{أَلْوَان}} elvân.` },
        { table: { head: ['Türkçe', 'Eril', 'Okunuş', 'Dişil', 'Okunuş'], cols: ['t', 'ar', 'tl', 'ar', 'tl'], rows: [
          ['Kırmızı', 'أَحْمَر', 'ahmer', 'حَمْرَاء', "hamrâ'"],
          ['Sarı', 'أَصْفَر', 'asfer', 'صَفْرَاء', "safrâ'"],
          ['Mavi', 'أَزْرَق', 'ezrak', 'زَرْقَاء', "zerkâ'"],
          ['Yeşil', 'أَخْضَر', 'ahdar', 'خَضْرَاء', "hadrâ'"],
          ['Beyaz', 'أَبْيَض', 'ebyad', 'بَيْضَاء', "beydâ'"],
          ['Siyah', 'أَسْوَد', 'esved', 'سَوْدَاء', "sevdâ'"]
        ] } },
        { note: `Bu renkler tenvin almaz: {{قَلَمٌ أَحْمَرُ}} kalemun ahmeru "kırmızı bir kalem" denir, "ahmerun" denmez. Nedeni [Gayri Munsarif](/konu/gayri-munsarif) dersinde anlatılır.` }
      ] },
      { id: 'diger', h: 'Bir şeyin adından türeyen renkler', blocks: [
        { p: `Diğer renkler, o rengi taşıyan bir şeyin adına {{ـِيّ}} -î eki getirilerek yapılır: {{بُنّ}} bunn "kahve çekirdeği" kelimesinden {{بُنِّيّ}} bunnî "kahverengi" gibi. Dişil biçimde ekin sonuna {{ة}} gelir.` },
        { table: { head: ['Türkçe', 'Eril', 'Okunuş', 'Dişil', 'Okunuş'], cols: ['t', 'ar', 'tl', 'ar', 'tl'], rows: [
          ['Kahverengi', 'بُنِّيّ', 'bunnî', 'بُنِّيَّة', 'bunniyye'],
          ['Turuncu', 'بُرْتُقَالِيّ', 'burtukâlî', 'بُرْتُقَالِيَّة', 'burtukâliyye'],
          ['Pembe', 'وَرْدِيّ', 'verdî', 'وَرْدِيَّة', 'verdiyye'],
          ['Mor', 'بَنَفْسَجِيّ', 'benefsecî', 'بَنَفْسَجِيَّة', 'benefseciyye'],
          ['Gri', 'رَمَادِيّ', 'remâdî', 'رَمَادِيَّة', 'remâdiyye'],
          ['Altın rengi', 'ذَهَبِيّ', 'zehebî', 'ذَهَبِيَّة', 'zehebiyye'],
          ['Gümüş rengi', 'فِضِّيّ', 'fiddî', 'فِضِّيَّة', 'fiddiyye']
        ] } },
        { p: `Kelimelerin kökenleri akılda tutmayı kolaylaştırır: {{بُرْتُقَال}} burtukâl "portakal", {{وَرْد}} verd "gül", {{بَنَفْسَج}} benefsec "menekşe", {{رَمَاد}} remâd "kül", {{ذَهَب}} zeheb "altın", {{فِضَّة}} fidda "gümüş".` }
      ] },
      { id: 'cumle', h: 'Renklerle cümle kurmak', blocks: [
        { p: `Renk sıfatı isimden sonra gelir; cinsiyette, sayıda ve belirlilikte isme uyar. İsim belirliyse sıfat da {{ال}} alır.` },
        { table: { head: ['Arapça', 'Okunuş', 'Anlamı'], cols: ['ar', 'tl', 't'], rows: [
          ['السَّيَّارَةُ الْحَمْرَاءُ', "es-seyyâratu'l-hamrâ'u", 'kırmızı araba'],
          ['الْبَيْتُ أَبْيَضُ', 'el-beytu ebyadu', 'Ev beyaz.'],
          ['مَا لَوْنُ السَّمَاءِ؟', "mâ levnu's-semâ'i?", 'Gökyüzü ne renk?'],
          ['السَّمَاءُ زَرْقَاءُ', "es-semâ'u zerkâ'u", 'Gökyüzü mavi.'],
          ['عِنْدِي قَمِيصٌ أَخْضَرُ', '‘indî kamîsun ahdaru', 'Yeşil bir gömleğim var.']
        ] } },
        { p: `İnsan dışındaki varlıkların çoğulu dişil tekil gibi davranır. Bu yüzden "kırmızı arabalar" {{سَيَّارَاتٌ حَمْرَاءُ}} seyyârâtun hamrâ'u olur. Eril ve dişil uyumunun bütün kuralları [eril ve dişil rehberinde](/rehber/arapca-eril-disil).` }
      ] }
    ],
    faq: [
      { q: 'Arapçada kırmızı nasıl denir?', a: 'Eril isimler için "ahmer" (أَحْمَر), dişil isimler için "hamrâ\'" (حَمْرَاء) denir: قَلَمٌ أَحْمَرُ "kırmızı kalem", سَيَّارَةٌ حَمْرَاءُ "kırmızı araba".' },
      { q: 'Arapçada mavi nasıl denir?', a: 'Eril "ezrak" (أَزْرَق), dişil "zerkâ\'" (زَرْقَاء). Gökyüzü dişil olduğu için السَّمَاءُ زَرْقَاءُ "Gökyüzü mavi" denir.' },
      { q: 'Renklerin neden iki biçimi var?', a: 'Arapçada sıfatlar niteledikleri ismin cinsiyetine uyar. Eril isimle eril biçim (ahmer), dişil isimle dişil biçim (hamrâ\') kullanılır.' }
    ],
    study: [
      { href: '/konu/renkler', label: 'Renkler', desc: 'Renkleri dinle ve alıştırmalarla pekiştir' },
      { href: '/konu/sifatlar', label: 'Sıfatlar', desc: 'Sıfatların isimle uyumu' },
      { href: '/rehber/arapca-eril-disil', label: 'Eril ve dişil', desc: 'Müzekker ve müennes nasıl anlaşılır?' },
      { href: '/konu/gayri-munsarif', label: 'Gayri Munsarif', desc: 'Tenvin almayan isimler' }
    ]
  },

  {
    slug: 'arapca-aile',
    title: 'Arapça aile üyeleri: Anne, baba, kardeş ve akrabalar',
    short: 'Arapça aile üyeleri',
    desc: `Arapça aile kelimeleri okunuşlarıyla: anne, baba, kardeş, dede, nine, amca, dayı, hala ve teyze. "Babam, annem" gibi iyelikli biçimler, çoğulları ve aileni tanıtırken kullanacağın cümleler.`,
    intro: `Aile kelimeleri Arapçada ilk öğrenilen kelimeler arasındadır; birçoğu Türkçeden de tanıdıktır. Bu yazıda çekirdek aileyi, akrabaları, "babam, annem" gibi iyelikli biçimleri ve aileni tanıtmak için kullanabileceğin cümleleri bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'cekirdek', h: 'Çekirdek aile', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Aile', 'عَائِلَة', '‘âile'],
          ['Baba', 'أَب', 'eb'],
          ['Anne', 'أُمّ', 'umm'],
          ['Anne ve baba', 'الْوَالِدَانِ', "el-vâlidâni"],
          ['Erkek kardeş', 'أَخ', 'ah'],
          ['Kız kardeş', 'أُخْت', 'uht'],
          ['Oğul', 'اِبْن', 'ibn'],
          ['Kız (evlat)', 'بِنْت', 'bint'],
          ['Koca', 'زَوْج', 'zevc'],
          ['Eş, karı', 'زَوْجَة', 'zevce'],
          ['Çocuk', 'طِفْل', 'tifl']
        ] } },
        { p: `{{أُسْرَة}} usra da "aile" demektir. {{الْوَالِدَانِ}} el-vâlidâni, "doğuran" anlamındaki {{وَالِد}} vâlid kelimesinin ikilidir; Türkçedeki "valide" de aynı köktendir.` }
      ] },
      { id: 'akrabalar', h: 'Büyükler ve akrabalar', blocks: [
        { p: `Arapçada da Türkçede olduğu gibi babanın kardeşleri ile annenin kardeşleri ayrı kelimelerle söylenir.` },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Dede', 'جَدّ', 'cedd'],
          ['Nine, babaanne, anneanne', 'جَدَّة', 'cedde'],
          ['Torun (erkek)', 'حَفِيد', 'hafîd'],
          ['Torun (kız)', 'حَفِيدَة', 'hafîde'],
          ['Amca', 'عَمّ', '‘amm'],
          ['Hala', 'عَمَّة', '‘amme'],
          ['Dayı', 'خَال', 'hâl'],
          ['Teyze', 'خَالَة', 'hâle'],
          ['Amca oğlu, kuzen', 'اِبْنُ الْعَمِّ', "ibnu'l-‘amm"]
        ] } },
        { note: `Türkçedeki "hala" kelimesi Arapça {{خَالَة}} hâle'den gelir ama anlamı değişmiştir: Arapçada hâle annenin kız kardeşi, yani teyzedir. Babanın kız kardeşi {{عَمَّة}} ‘ammedir.` }
      ] },
      { id: 'iyelik', h: 'Babam, annem: iyelikli biçimler', blocks: [
        { p: `"Benim" anlamı kelimenin sonuna {{ـِي}} -î eki getirilerek verilir. Diğer kişilerin ekleri [zamirler rehberinde](/rehber/arapca-zamirler).` },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['babam', 'أَبِي', 'ebî'],
          ['annem', 'أُمِّي', 'ummî'],
          ['kardeşim', 'أَخِي', 'ahî'],
          ['kız kardeşim', 'أُخْتِي', 'uhtî'],
          ['baban', 'أَبُوكَ', 'ebûke'],
          ['kardeşi', 'أَخُوهُ', 'ahûhu']
        ] } },
        { p: `{{أَب}} ve {{أَخ}} kelimeleri ek aldığında araya uzun bir ünlü girer: {{أَبُوكَ}} ebûke "baban", {{أَخُوهُ}} ahûhu "kardeşi". Bu ünlü cümledeki göreve göre û, â ya da î olur.` }
      ] },
      { id: 'cogul', h: 'Çoğullar', blocks: [
        { table: { head: ['Tekil', 'Çoğul', 'Okunuş', 'Anlamı'], cols: ['ar', 'ar', 'tl', 't'], rows: [
          ['أَب', 'آبَاء', "âbâ'", 'babalar, atalar'],
          ['أُمّ', 'أُمَّهَات', 'ummehât', 'anneler'],
          ['أَخ', 'إِخْوَة', 'ihve', 'erkek kardeşler'],
          ['أُخْت', 'أَخَوَات', 'ehavât', 'kız kardeşler'],
          ['اِبْن', 'أَبْنَاء', "ebnâ'", 'oğullar, çocuklar'],
          ['بِنْت', 'بَنَات', 'benât', 'kızlar'],
          ['جَدّ', 'أَجْدَاد', 'ecdâd', 'dedeler, atalar']
        ] } },
        { p: `Türkçedeki "ecdat" kelimesi {{أَجْدَاد}} ecdâd çoğulundan gelir. Çoğul yapma yolları [İkil ve Çoğullar](/konu/cogullar) dersinde.` }
      ] },
      { id: 'tanitmak', h: 'Aileni tanıtmak', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Bu babam, bu da annem.', 'هٰذَا أَبِي وَهٰذِهِ أُمِّي', 'hâzâ ebî ve hâzihî ummî'],
          ['Bir erkek ve iki kız kardeşim var.', 'لِي أَخٌ وَأُخْتَانِ', 'lî ahun ve uhtâni'],
          ['Kaç kardeşin var?', 'كَمْ أَخًا لَكَ؟', 'kem ahen leke?'],
          ['Babam öğretmen.', 'أَبِي مُعَلِّمٌ', 'ebî mu‘allimun'],
          ['Ailem büyük.', 'عَائِلَتِي كَبِيرَةٌ', '‘âiletî kebîratun']
        ] } },
        { p: `Bu kelimelerle yazılmış kısa bir metni [Ailem](/okuma/ailem) okuma parçasında kelimelerine dokunarak okuyabilirsin.` }
      ] }
    ],
    faq: [
      { q: 'Arapçada anne ve baba nasıl denir?', a: 'Anne "umm" (أُمّ), baba "eb" (أَب) demektir. "Annem" ummî (أُمِّي), "babam" ebî (أَبِي) olur. İkisi birlikte "el-vâlidâni" (الْوَالِدَانِ) diye söylenir.' },
      { q: 'Arapçada kardeş nasıl denir?', a: 'Erkek kardeş "ah" (أَخ), kız kardeş "uht" (أُخْت). Çoğulları "ihve" (إِخْوَة) ve "ehavât" (أَخَوَات) olur.' },
      { q: 'Arapçada amca ve dayı farklı mı?', a: 'Evet. Amca "‘amm" (عَمّ), hala "‘amme" (عَمَّة); dayı "hâl" (خَال), teyze "hâle" (خَالَة) demektir.' }
    ],
    study: [
      { href: '/konu/aile', label: 'Aile', desc: 'Aile kelimelerini dinle ve alıştırma yap' },
      { href: '/okuma/ailem', label: 'Ailem', desc: 'Aile üzerine kısa okuma metni' },
      { href: '/konu/iyelik', label: 'İyelik Ekleri', desc: 'Babam, baban, babası' },
      { href: '/rehber/arapca-zamirler', label: 'Arapça zamirler', desc: 'Ben, sen, o ve bitişik zamirler' }
    ]
  },

  {
    slug: 'arapca-zamirler',
    title: 'Arapça zamirler: Ben, sen, o ve bitişik zamirler tablosu',
    short: 'Arapça zamirler',
    desc: `Arapça şahıs zamirleri tablosu: ene, ente, enti, huve, hiye, nahnu ve diğerleri. Kelimeye bitişen zamirler (kitâbî, kitâbuke), işaret zamirleri ve Türkçe konuşanların dikkat etmesi gerekenler.`,
    intro: `Arapçada zamirler Türkçeden daha ayrıntılıdır: "sen" ve "o" için erkek ve kadına ayrı kelimeler vardır, ayrıca iki kişi için ayrı bir biçim (ikil) bulunur. Zamirler hem ayrı kelime olarak hem de kelimenin sonuna eklenerek kullanılır.`,
    published: D, updated: D,
    sections: [
      { id: 'ayri', h: 'Ayrı yazılan şahıs zamirleri', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Ben', 'أَنَا', 'ene'],
          ['Biz', 'نَحْنُ', 'nahnu'],
          ['Sen (erkek)', 'أَنْتَ', 'ente'],
          ['Sen (kadın)', 'أَنْتِ', 'enti'],
          ['Siz ikiniz', 'أَنْتُمَا', 'entumâ'],
          ['Siz (erkekler)', 'أَنْتُمْ', 'entum'],
          ['Siz (kadınlar)', 'أَنْتُنَّ', 'entunne'],
          ['O (erkek)', 'هُوَ', 'huve'],
          ['O (kadın)', 'هِيَ', 'hiye'],
          ['O ikisi', 'هُمَا', 'humâ'],
          ['Onlar (erkekler)', 'هُمْ', 'hum'],
          ['Onlar (kadınlar)', 'هُنَّ', 'hunne']
        ] } },
        { p: `Karışık bir grup için eril biçim kullanılır: birkaç kız ve bir erkekten oluşan bir gruba {{أَنْتُمْ}} entum denir.` }
      ] },
      { id: 'bitisik', h: 'Bitişik zamirler: kitabım, kitabın', blocks: [
        { p: `"Benim, senin, onun" anlamı kelimenin sonuna eklenen zamirlerle verilir. Aynı ekler fiillere ("beni, seni") ve edatlara ("bana, sende") da gelir.` },
        { table: { head: ['Türkçe', 'Ek', 'Örnek', 'Okunuş'], cols: ['t', 'glyph', 'ar', 'tl'], rows: [
          ['kitabım', 'ـِي', 'كِتَابِي', 'kitâbî'],
          ['kitabımız', 'ـنَا', 'كِتَابُنَا', 'kitâbunâ'],
          ['kitabın (erkeğe)', 'ـكَ', 'كِتَابُكَ', 'kitâbuke'],
          ['kitabın (kadına)', 'ـكِ', 'كِتَابُكِ', 'kitâbuki'],
          ['ikinizin kitabı', 'ـكُمَا', 'كِتَابُكُمَا', 'kitâbukumâ'],
          ['kitabınız (erkekler)', 'ـكُمْ', 'كِتَابُكُمْ', 'kitâbukum'],
          ['kitabınız (kadınlar)', 'ـكُنَّ', 'كِتَابُكُنَّ', 'kitâbukunne'],
          ['kitabı (erkeğin)', 'ـهُ', 'كِتَابُهُ', 'kitâbuhu'],
          ['kitabı (kadının)', 'ـهَا', 'كِتَابُهَا', 'kitâbuhâ'],
          ['ikisinin kitabı', 'ـهُمَا', 'كِتَابُهُمَا', 'kitâbuhumâ'],
          ['kitapları (erkeklerin)', 'ـهُمْ', 'كِتَابُهُمْ', 'kitâbuhum'],
          ['kitapları (kadınların)', 'ـهُنَّ', 'كِتَابُهُنَّ', 'kitâbuhunne']
        ] } },
        { ul: [
          `Edatlarla: {{لِي}} lî "benim için, bende var", {{مَعِي}} me‘î "benimle", {{عِنْدِي}} ‘indî "bende, benim yanımda".`,
          `Fiillerle "beni" eki {{ـنِي}} -nî olur: {{عَلَّمَنِي}} ‘allemenî "bana öğretti".`,
          `Kelime {{ة}} ile bitiyorsa ek gelince bu harf {{ت}} olarak yazılır ve okunur: {{مَدْرَسَة}} medrese, {{مَدْرَسَتِي}} medresetî "okulum".`
        ] }
      ] },
      { id: 'isaret', h: 'İşaret zamirleri', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['bu (eril)', 'هٰذَا', 'hâzâ'],
          ['bu (dişil)', 'هٰذِهِ', 'hâzihî'],
          ['bunlar', 'هٰؤُلَاءِ', "hâulâ'i"],
          ['şu, o (eril)', 'ذٰلِكَ', 'zâlike'],
          ['şu, o (dişil)', 'تِلْكَ', 'tilke'],
          ['şunlar, onlar', 'أُولٰئِكَ', 'ulâike']
        ] } },
        { p: `{{هٰؤُلَاءِ}} ve {{أُولٰئِكَ}} yalnız insanlar için kullanılır. İnsan dışındaki varlıkların çoğulu için dişil tekil {{هٰذِهِ}} denir: {{هٰذِهِ كُتُبٌ}} hâzihî kutubun "Bunlar kitap."` }
      ] },
      { id: 'ipuclari', h: 'Türkçe konuşanlar için ipuçları', blocks: [
        { ul: [
          `Arapçada saygı için "siz" kullanılmaz. Tek bir kişiye, öğretmen bile olsa, {{أَنْتَ}} ente ya da {{أَنْتِ}} enti denir.`,
          `Fiil, öznenin kim olduğunu zaten gösterir: {{كَتَبْتُ}} ketebtu "yazdım" demek yeter. {{أَنَا كَتَبْتُ}} ene ketebtu "Ben yazdım" vurgu katar.`,
          `"Benim kitabım" derken zamir ikinci kez söylenmez; yalnız {{كِتَابِي}} kitâbî denir.`
        ] }
      ] }
    ],
    faq: [
      { q: 'Arapçada ben nasıl denir?', a: '"Ben" ene (أَنَا), "biz" nahnu (نَحْنُ) demektir. "Benim" anlamı için kelimenin sonuna -î eki gelir: kitâbî (كِتَابِي) "kitabım".' },
      { q: 'Arapçada kaç şahıs zamiri var?', a: 'Ayrı yazılan 12 şahıs zamiri vardır. Fiil çekimlerinde ikil biçimler eril ve dişil için ayrı sayıldığından tablolar 14 kişi üzerinden kurulur.' },
      { q: 'Ente ile enti arasındaki fark nedir?', a: 'İkisi de "sen" demektir. Ente (أَنْتَ) erkeğe, enti (أَنْتِ) kadına söylenir.' }
    ],
    study: [
      { href: '/konu/zamirler', label: 'Zamirler', desc: 'Zamirleri dinle ve alıştırma yap' },
      { href: '/konu/iyelik', label: 'İyelik Ekleri', desc: 'Bitişik zamirlerle iyelik' },
      { href: '/rehber/arapca-gecmis-zaman', label: 'Geçmiş zaman çekimi', desc: 'Zamirlerin fiildeki karşılıkları' },
      { href: '/rehber/arapca-isim-cumlesi', label: 'İsim cümlesi', desc: 'Zamirle kurulan ilk cümleler' }
    ]
  },

  {
    slug: 'arapca-soru-kelimeleri',
    title: 'Arapça soru kelimeleri: Ne, kim, nerede, nasıl, kaç',
    short: 'Arapça soru kelimeleri',
    desc: `Arapça soru kelimeleri örnek cümleleriyle: mâ, mâzâ, men, eyne, metâ, keyfe, limâzâ, kem ve hel. Evet-hayır soruları, kem ile sayı sorma ve sorulara cevap verme.`,
    intro: `Soru kelimeleri az sayıdadır ama her konuşmada geçer. Bu yazıda Arapçanın temel soru kelimelerini, her biriyle kurulmuş örnek cümleleri ve Türkçe konuşanların karıştırdığı noktaları bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'liste', h: 'Soru kelimeleri', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Ne? (isimle)', 'مَا', 'mâ'],
          ['Ne? (fiille)', 'مَاذَا', 'mâzâ'],
          ['Kim?', 'مَنْ', 'men'],
          ['Nerede? Nereye?', 'أَيْنَ', 'eyne'],
          ['Nereden?', 'مِنْ أَيْنَ', 'min eyne'],
          ['Ne zaman?', 'مَتَى', 'metâ'],
          ['Nasıl?', 'كَيْفَ', 'keyfe'],
          ['Neden?', 'لِمَاذَا', 'limâzâ'],
          ['Kaç?', 'كَمْ', 'kem'],
          ['Kaça? Ne kadar?', 'بِكَمْ', 'bikem'],
          ['Hangi?', 'أَيّ', 'eyy'],
          ['-mı, -mi? (evet-hayır sorusu)', 'هَلْ', 'hel']
        ] } }
      ] },
      { id: 'ornekler', h: 'Örnek cümleler', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Adın ne?', 'مَا اسْمُكَ؟', "mâ'smuke?"],
          ['Ne okuyorsun?', 'مَاذَا تَقْرَأُ؟', "mâzâ takra'u?"],
          ['Bu kim?', 'مَنْ هٰذَا؟', 'men hâzâ?'],
          ['Kütüphane nerede?', 'أَيْنَ الْمَكْتَبَةُ؟', "eyne'l-mektebetu?"],
          ['Nerelisin?', 'مِنْ أَيْنَ أَنْتَ؟', 'min eyne ente?'],
          ['Ders ne zaman başlıyor?', 'مَتَى يَبْدَأُ الدَّرْسُ؟', "metâ yebde'u'd-dersu?"],
          ['Nasılsın?', 'كَيْفَ حَالُكَ؟', 'keyfe hâluke?'],
          ['Neden Arapça öğreniyorsun?', 'لِمَاذَا تَتَعَلَّمُ الْعَرَبِيَّةَ؟', "limâzâ teteallemu'l-‘arabiyye?"],
          ['Sınıfta kaç öğrenci var?', 'كَمْ طَالِبًا فِي الْفَصْلِ؟', "kem tâliben fi'l-fasl?"],
          ['Bu kaça?', 'بِكَمْ هٰذَا؟', 'bikem hâzâ?'],
          ['Hangi kitap?', 'أَيُّ كِتَابٍ؟', 'eyyu kitâbin?'],
          ['Öğrenci misin?', 'هَلْ أَنْتَ طَالِبٌ؟', 'hel ente tâlibun?']
        ] } }
      ] },
      { id: 'dikkat', h: 'Dikkat edilecek noktalar', blocks: [
        { ul: [
          `**Mâ ve mâzâ:** İkisi de "ne" demektir. Arkasından isim geliyorsa {{مَا}}, fiil geliyorsa çoğunlukla {{مَاذَا}} kullanılır: {{مَا هٰذَا؟}} "Bu ne?", {{مَاذَا تَفْعَلُ؟}} mâzâ tef‘alu? "Ne yapıyorsun?"`,
          `**Kem:** Arkasından gelen isim tekil ve üstünlü (tenvinli) olur: {{كَمْ كِتَابًا؟}} kem kitâben? "Kaç kitap?" Türkçede de "kaç kitaplar" denmediği gibi.`,
          `**Hel:** Türkçedeki -mı, -mi ekinin işini görür ve cümlenin başına gelir. Aynı iş cümlenin başına {{أَ}} e- getirilerek de yapılır: {{أَأَنْتَ طَالِبٌ؟}} e-ente tâlibun?`,
          `**Eyne:** Hem "nerede" hem "nereye" anlamına gelir: {{أَيْنَ تَذْهَبُ؟}} eyne tezhebu? "Nereye gidiyorsun?"`
        ] }
      ] },
      { id: 'cevap', h: 'Evet, hayır ve cevap vermek', blocks: [
        { p: `Evet {{نَعَمْ}} ne‘am, hayır {{لَا}} lâ demektir. Olumsuz bir soruya "hayır, öyle değil" anlamında evet denecekse {{بَلَى}} belâ kullanılır: {{أَلَسْتَ طَالِبًا؟}} e-leste tâliben? "Öğrenci değil misin?" sorusuna {{بَلَى}} "Evet, öğrenciyim" cevabı verilir.` },
        { p: `Tanışırken sorulan sorular ve cevapları [Arapça selamlaşma](/rehber/arapca-selamlasma) yazısında, sayıyla cevap vermek [Arapça sayılar](/rehber/arapca-sayilar) yazısında.` }
      ] }
    ],
    faq: [
      { q: 'Arapçada "ne" nasıl denir?', a: 'İsimle "mâ" (مَا), fiille çoğunlukla "mâzâ" (مَاذَا) kullanılır: مَا هٰذَا؟ "Bu ne?", مَاذَا تَفْعَلُ؟ "Ne yapıyorsun?"' },
      { q: 'Arapçada "nasılsın" nasıl denir?', a: 'Erkeğe "keyfe hâluke?" (كَيْفَ حَالُكَ؟), kadına "keyfe hâluki?" (كَيْفَ حَالُكِ؟) denir.' },
      { q: 'Arapçada "neden" nasıl denir?', a: '"Limâzâ" (لِمَاذَا) denir. Cevap genellikle "çünkü" anlamındaki "li-enne" (لِأَنَّ) ile başlar.' }
    ],
    study: [
      { href: '/konu/soru', label: 'Soru Kelimeleri', desc: 'Soru kelimelerini dinle ve alıştırma yap' },
      { href: '/rehber/arapca-selamlasma', label: 'Arapça selamlaşma', desc: 'Tanışma soruları ve cevapları' },
      { href: '/rehber/arapca-sayilar', label: 'Arapça sayılar', desc: 'Kaç sorusuna cevap vermek için' },
      { href: '/canli', label: 'Canlı yarışma', desc: 'Kelimeleri arkadaşlarınla yarışarak tekrar et' }
    ]
  },

  {
    slug: 'arapca-eril-disil',
    title: 'Arapçada eril ve dişil (müzekker, müennes): Nasıl anlaşılır?',
    short: 'Eril ve dişil',
    desc: `Arapçada eril ve dişil isimler: tâ merbûta, elif-i maksûre ve elif-i memdûde işaretleri, işareti olmayan dişil kelimeler, erilden dişil yapma ve sıfat, işaret, fiil uyumu.`,
    intro: `Türkçede olmayan eril ve dişil ayrımı, Arapça öğrenen Türklerin en çok alışmakta zorlandığı konulardan biridir. Her isim ya eril (müzekker) ya da dişildir (müennes) ve bu ayrım sıfattan fiile kadar cümlenin her yerine yansır.`,
    published: D, updated: D,
    sections: [
      { id: 'isaretler', h: 'Dişil kelimelerin işaretleri', blocks: [
        { p: `Dişil kelimelerin çoğu sonlarındaki bir işaretten tanınır. En yaygını yuvarlak te denen {{ة}} tâ merbûtadır.` },
        { table: { head: ['İşaret', 'Örnek', 'Okunuş', 'Anlamı'], cols: ['t', 'ar', 'tl', 't'], rows: [
          ['Tâ merbûta (ة)', 'مَدْرَسَة', 'medrese', 'okul'],
          ['Tâ merbûta (ة)', 'طَالِبَة', 'tâlibe', 'kız öğrenci'],
          ['Elif-i maksûre (ى)', 'كُبْرَى', 'kubrâ', 'en büyük (dişil)'],
          ['Elif-i memdûde (اء)', 'صَحْرَاء', "sahrâ'", 'çöl']
        ] } },
        { note: `Az sayıda kelime {{ة}} ile bittiği hâlde erildir, çünkü erkekleri anlatır: {{خَلِيفَة}} halîfe "halife" gibi.` }
      ] },
      { id: 'isaretsiz', h: 'İşareti olmayan dişil kelimeler', blocks: [
        { p: `Bazı kelimeler hiçbir işaret taşımadığı hâlde dişildir. Bunlar birkaç grupta toplanır:` },
        { ul: [
          `Kadınları anlatan kelimeler: {{أُمّ}} umm "anne", {{بِنْت}} bint "kız", {{أُخْت}} uht "kız kardeş".`,
          `Vücutta çift olan organlar: {{عَيْن}} ‘ayn "göz", {{أُذُن}} uzun "kulak", {{يَد}} yed "el", {{رِجْل}} ricl "ayak".`,
          `Ülke ve şehir adlarının çoğu: {{مِصْرُ}} Misr "Mısır", {{دِمَشْقُ}} Dimaşk "Şam".`,
          `Ezberlenmesi gereken bazı kelimeler: {{شَمْس}} şems "güneş", {{أَرْض}} ard "yer, dünya", {{نَار}} nâr "ateş", {{رِيح}} rîh "rüzgâr", {{دَار}} dâr "ev, yurt".`
        ] }
      ] },
      { id: 'disil-yapma', h: 'Erilden dişil yapmak', blocks: [
        { p: `Meslek, sıfat ve insanları anlatan kelimelerin çoğu sona {{ة}} getirilerek dişil yapılır:` },
        { table: { head: ['Eril', 'Okunuş', 'Dişil', 'Okunuş', 'Anlamı'], cols: ['ar', 'tl', 'ar', 'tl', 't'], rows: [
          ['طَالِب', 'tâlib', 'طَالِبَة', 'tâlibe', 'öğrenci'],
          ['مُعَلِّم', 'mu‘allim', 'مُعَلِّمَة', 'mu‘allime', 'öğretmen'],
          ['كَبِير', 'kebîr', 'كَبِيرَة', 'kebîre', 'büyük'],
          ['جَمِيل', 'cemîl', 'جَمِيلَة', 'cemîle', 'güzel'],
          ['جَدِيد', 'cedîd', 'جَدِيدَة', 'cedîde', 'yeni']
        ] } }
      ] },
      { id: 'uyum', h: 'Cümlede uyum', blocks: [
        { p: `Bir isim dişilse onu niteleyen sıfat, onu gösteren işaret zamiri ve onun yaptığı işi anlatan fiil de dişil olur:` },
        { table: { head: ['Eril', 'Okunuş', 'Dişil', 'Okunuş'], cols: ['ar', 'tl', 'ar', 'tl'], rows: [
          ['وَلَدٌ صَغِيرٌ', 'veledun sağîrun', 'بِنْتٌ صَغِيرَةٌ', 'bintun sağîratun'],
          ['هٰذَا بَيْتٌ', 'hâzâ beytun', 'هٰذِهِ سَيَّارَةٌ', 'hâzihî seyyâratun'],
          ['ذَهَبَ الْمُعَلِّمُ', "zehebe'l-mu‘allimu", 'ذَهَبَتِ الْمُعَلِّمَةُ', "zehebeti'l-mu‘allimetu"],
          ['أَنْتَ طَالِبٌ', 'ente tâlibun', 'أَنْتِ طَالِبَةٌ', 'enti tâlibetun']
        ] } },
        { ul: [
          `İnsan dışındaki varlıkların çoğulu dişil tekil gibi davranır: {{الْكُتُبُ جَدِيدَةٌ}} el-kutubu cedîdetun "Kitaplar yeni."`,
          `3-10 arasındaki sayılarda kural tersine döner: eril isimle sayı {{ة}} alır, dişil isimle almaz: {{ثَلَاثَةُ كُتُبٍ}} selâsetu kutubin "üç kitap", {{ثَلَاثُ بَنَاتٍ}} selâsu benâtin "üç kız". Ayrıntısı [Arapça sayılar](/rehber/arapca-sayilar) yazısında.`
        ] }
      ] }
    ],
    faq: [
      { q: 'Müzekker ve müennes ne demek?', a: 'Müzekker eril, müennes dişil demektir. Arapçada her isim bu iki gruptan birine girer; sıfat, zamir ve fiil de isme uyar.' },
      { q: 'Bir kelimenin dişil olduğu nasıl anlaşılır?', a: 'Çoğunlukla sonundaki ة (tâ merbûta), ى (elif-i maksûre) ya da اء (elif-i memdûde) işaretinden. Kadınları anlatan kelimeler, çift organlar ve şems (güneş) gibi bazı kelimeler işaretsiz de dişildir.' },
      { q: 'Ta merbuta nasıl okunur?', a: 'Durakta "e" ya da "a" gibi (medrese), kelimeye devam edilirken "t" olarak okunur (medresetun). Kelimeye ek geldiğinde düz t (ت) ile yazılır: medresetî "okulum".' }
    ],
    study: [
      { href: '/konu/kelime', label: 'Kelime ve Cümle Türleri', desc: 'İsim, fiil ve harf; eril ve dişil' },
      { href: '/konu/sifatlar', label: 'Sıfatlar', desc: 'Sıfatın isimle uyumu' },
      { href: '/konu/cogullar', label: 'İkil ve Çoğullar', desc: 'Eril ve dişil çoğullar' },
      { href: '/rehber/arapca-renkler', label: 'Arapça renkler', desc: 'Eril ve dişil renk biçimleri' }
    ]
  },

  {
    slug: 'arapca-isim-cumlesi',
    title: 'Arapçada isim cümlesi: Mübteda ve haber',
    short: 'İsim cümlesi',
    desc: `Arapçada isim cümlesi (cümle-i ismiyye) örneklerle: mübteda ve haber, "olmak" fiilinin kullanılmaması, sıfat tamlamasıyla farkı, öne geçen haber, leyse ile olumsuz ve kâne ile geçmiş zaman.`,
    intro: `Arapçada kurabileceğin ilk cümleler isim cümleleridir. Türkçedeki "-dır, -dir" ekinin ve şimdiki zamandaki "olmak" fiilinin karşılığı yoktur: iki kelimeyi yan yana koymak bir cümle kurmaya yeter.`,
    published: D, updated: D,
    sections: [
      { id: 'nedir', h: 'İsim cümlesi nedir?', blocks: [
        { p: `İsimle başlayan cümleye isim cümlesi denir. İki parçası vardır: hakkında konuşulan **mübteda** ve onun hakkında söylenen **haber**.` },
        { table: { head: ['Arapça', 'Okunuş', 'Anlamı'], cols: ['ar', 'tl', 't'], rows: [
          ['الطَّالِبُ مُجْتَهِدٌ', "et-tâlibu muctehidun", 'Öğrenci çalışkan.'],
          ['أَنَا طَالِبٌ', 'ene tâlibun', 'Ben öğrenciyim.'],
          ['الْجَوُّ جَمِيلٌ', "el-cevvu cemîlun", 'Hava güzel.'],
          ['هٰذَا كِتَابٌ', 'hâzâ kitâbun', 'Bu bir kitap.']
        ] } }
      ] },
      { id: 'kurallar', h: 'Temel kurallar', blocks: [
        { ul: [
          `Mübteda çoğunlukla belirlidir: {{ال}} almış bir isim, özel isim, zamir ya da işaret zamiri.`,
          `Haber çoğunlukla belirsizdir ve tenvin alır: {{مُجْتَهِدٌ}} muctehidun.`,
          `İkisi de ötreyle (merfû) okunur.`,
          `Haber, mübtedaya cinsiyette ve sayıda uyar: {{الطَّالِبَةُ مُجْتَهِدَةٌ}} et-tâlibetu muctehidetun "Kız öğrenci çalışkan."`
        ] }
      ] },
      { id: 'tamlama', h: 'Cümle mi, tamlama mı?', blocks: [
        { p: `Aynı iki kelime, belirlilik takısına göre ya cümle ya da sıfat tamlaması olur. Bu fark Türkçe konuşanların en sık yaptığı hatalardan birinin kaynağıdır:` },
        { table: { head: ['Arapça', 'Okunuş', 'Anlamı', 'Türü'], cols: ['ar', 'tl', 't', 't'], rows: [
          ['الْبَيْتُ كَبِيرٌ', 'el-beytu kebîrun', 'Ev büyük.', 'cümle'],
          ['الْبَيْتُ الْكَبِيرُ', "el-beytu'l-kebîru", 'büyük ev', 'tamlama'],
          ['بَيْتٌ كَبِيرٌ', 'beytun kebîrun', 'büyük bir ev', 'tamlama'],
          ['الْبَيْتُ الْكَبِيرُ جَمِيلٌ', "el-beytu'l-kebîru cemîlun", 'Büyük ev güzel.', 'cümle']
        ] } },
        { p: `Kural kısaca şu: sıfat, isme belirlilikte de uyar. İlk kelime belirli, ikincisi belirsizse cümle kurulmuş olur. Ayrıntılar [Belirlilik ve Tamlama](/konu/belirlilik) dersinde.` }
      ] },
      { id: 'haber', h: 'Haberin başka biçimleri', blocks: [
        { ul: [
          `Haber bir yer bildirebilir: {{الْكِتَابُ عَلَى الطَّاوِلَةِ}} el-kitâbu ‘ale't-tâvileti "Kitap masanın üstünde."`,
          `Haber bir fiil cümlesi olabilir: {{الطَّالِبُ يَكْتُبُ}} et-tâlibu yektubu "Öğrenci yazıyor."`,
          `Mübteda belirsizse haber öne geçer. "Var" anlamı böyle verilir: {{فِي الْفَصْلِ طُلَّابٌ}} fi'l-fasli tullâbun "Sınıfta öğrenciler var", {{عِنْدِي سَيَّارَةٌ}} ‘indî seyyâratun "Arabam var."`
        ] }
      ] },
      { id: 'olumsuz-gecmis', h: 'Olumsuz ve geçmiş zaman', blocks: [
        { p: `İsim cümlesini olumsuz yapmak için {{لَيْسَ}} leyse, geçmiş zamana çevirmek için {{كَانَ}} kâne kullanılır. İkisinde de haber üstünlü (mansub) olur:` },
        { table: { head: ['Arapça', 'Okunuş', 'Anlamı'], cols: ['ar', 'tl', 't'], rows: [
          ['الْبَيْتُ لَيْسَ كَبِيرًا', 'el-beytu leyse kebîran', 'Ev büyük değil.'],
          ['لَسْتُ طَالِبًا', 'lestu tâliben', 'Öğrenci değilim.'],
          ['كَانَ الْجَوُّ بَارِدًا', "kâne'l-cevvu bâriden", 'Hava soğuktu.'],
          ['كُنْتُ فِي الْبَيْتِ', "kuntu fi'l-beyti", 'Evdeydim.']
        ] } },
        { p: `Bu yapılar [Olumsuz Cümle](/konu/olumsuzluk) ve [Kâne](/konu/kane) derslerinde, mübtedayı üstünlü yapan {{إِنَّ}} inne ise [İnne ve Kardeşleri](/konu/inne) dersinde anlatılır.` }
      ] }
    ],
    faq: [
      { q: 'İsim cümlesi nedir?', a: 'İsimle başlayan cümledir. Mübteda (hakkında konuşulan) ve haber (onun hakkında söylenen) olmak üzere iki parçası vardır: الطَّالِبُ مُجْتَهِدٌ "Öğrenci çalışkan."' },
      { q: 'Arapçada "olmak" fiili neden kullanılmaz?', a: 'Şimdiki zamanda "-dır" anlamı, mübteda ile haberi yan yana koyarak verilir; ayrı bir fiile gerek yoktur. Geçmiş zaman için kâne (كَانَ), olumsuz için leyse (لَيْسَ) eklenir.' },
      { q: 'Mübteda ve haber hangi harekeyle okunur?', a: 'Normalde ikisi de ötreyle (merfû) okunur. Kâne ve leyse gelince haber, inne gelince mübteda üstünlü (mansub) olur.' }
    ],
    study: [
      { href: '/konu/belirlilik', label: 'Belirlilik ve Tamlama', desc: 'El takısı ve tamlamalar' },
      { href: '/konu/kelime', label: 'Kelime ve Cümle Türleri', desc: 'İsim cümlesi ve fiil cümlesi' },
      { href: '/konu/kane', label: 'Kâne', desc: '-idi ve olmak' },
      { href: '/konu/inne', label: 'İnne ve Kardeşleri', desc: 'İsim cümlesine gelen edatlar' }
    ]
  },

  {
    slug: 'arapca-gecmis-zaman',
    title: 'Arapça geçmiş zaman (mazi) fiil çekimi: 14 kişi tablosu',
    short: 'Geçmiş zaman çekimi',
    desc: `Arapça mazi (geçmiş zaman) fiil çekimi: ketebe fiilinin 14 kişilik tablosu, kişi ekleri, fiil cümlesinde fiilin tekil kalması ve geçmiş zamanı olumsuz yapma.`,
    intro: `Arapçada geçmiş zamana mazi denir. Mazi çekimi, fiilin sonuna kişiyi gösteren ekler getirilerek yapılır ve bütün fiillerde aynı ekler kullanılır. Ekleri bir kez öğrenen, yüzlerce fiili geçmiş zamanda çekebilir.`,
    published: D, updated: D,
    sections: [
      { id: 'temel', h: 'Temel biçim', blocks: [
        { p: `Fiilin "o (erkek) yaptı" anlamındaki biçimi, hiç ek almamış temel biçimdir. Sözlüklerde fiiller bu biçimle yer alır: {{كَتَبَ}} ketebe "yazdı", {{ذَهَبَ}} zehebe "gitti", {{جَلَسَ}} celese "oturdu". Ortadaki harekesi bazı fiillerde esredir: {{شَرِبَ}} şeribe "içti", {{فَهِمَ}} fehime "anladı".` }
      ] },
      { id: 'tablo', h: 'Mazi çekim tablosu: كَتَبَ', blocks: [
        { table: { head: ['Kişi', 'Zamir', 'Fiil', 'Okunuş'], cols: ['t', 'ar', 'ar', 'tl'], rows: [
          ['O (erkek) yazdı', 'هُوَ', 'كَتَبَ', 'ketebe'],
          ['O ikisi (erkek) yazdı', 'هُمَا', 'كَتَبَا', 'ketebâ'],
          ['Onlar (erkek) yazdı', 'هُمْ', 'كَتَبُوا', 'ketebû'],
          ['O (kadın) yazdı', 'هِيَ', 'كَتَبَتْ', 'ketebet'],
          ['O ikisi (kadın) yazdı', 'هُمَا', 'كَتَبَتَا', 'ketebetâ'],
          ['Onlar (kadın) yazdı', 'هُنَّ', 'كَتَبْنَ', 'ketebne'],
          ['Sen (erkek) yazdın', 'أَنْتَ', 'كَتَبْتَ', 'ketebte'],
          ['Siz ikiniz yazdınız', 'أَنْتُمَا', 'كَتَبْتُمَا', 'ketebtumâ'],
          ['Siz (erkekler) yazdınız', 'أَنْتُمْ', 'كَتَبْتُمْ', 'ketebtum'],
          ['Sen (kadın) yazdın', 'أَنْتِ', 'كَتَبْتِ', 'ketebti'],
          ['Siz (kadınlar) yazdınız', 'أَنْتُنَّ', 'كَتَبْتُنَّ', 'ketebtunne'],
          ['Ben yazdım', 'أَنَا', 'كَتَبْتُ', 'ketebtu'],
          ['Biz yazdık', 'نَحْنُ', 'كَتَبْنَا', 'ketebnâ']
        ] } },
        { p: `Geleneksel tablolarda "siz ikiniz" eril ve dişil için iki kez yazıldığından çekim 14 kişi sayılır; ikisi de {{كَتَبْتُمَا}} ketebtumâ olur.` },
        { note: `{{كَتَبُوا}} kelimesinin sonundaki elif okunmaz; yalnızca yazıda bulunur.` }
      ] },
      { id: 'ekler', h: 'Ekleri akılda tutmak', blocks: [
        { ul: [
          `Ünsüzle başlayan ekler ({{ـتُ}} -tu, {{ـتَ}} -te, {{ـنَا}} -nâ, {{ـنَ}} -ne...) gelince fiilin son harfi cezimli olur: ketebtu, ketebnâ.`,
          `Konuşan "ben" ({{ـتُ}}) ile karşıdaki erkek "sen" ({{ـتَ}}) yalnızca son harekeyle ayrılır: ketebtu "yazdım", ketebte "yazdın". Harekesiz metinde ikisi aynı yazılır; hangisi olduğu bağlamdan anlaşılır.`,
          `"Sen (kadın)" eki {{ـتِ}} -ti, "o (kadın)" eki ise {{ـتْ}} -t'dir: ketebti "yazdın", ketebet "yazdı".`
        ] }
      ] },
      { id: 'cumle', h: 'Cümlede geçmiş zaman', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Okula gittim.', 'ذَهَبْتُ إِلَى الْمَدْرَسَةِ', "zehebtu ile'l-medreseti"],
          ['Çay içtin mi?', 'هَلْ شَرِبْتَ الشَّايَ؟', "hel şeribte'ş-şâye?"],
          ['Dün dersi çalıştık.', 'دَرَسْنَا الدَّرْسَ أَمْسِ', "derasne'd-derse emsi"],
          ['Öğrenciler gitti.', 'ذَهَبَ الطُّلَّابُ', "zehebe't-tullâbu"]
        ] } },
        { p: `Son örneğe dikkat: fiil cümlenin başındaysa özne çoğul olsa bile fiil tekil kalır. Özne fiilden önce gelirse fiil çoğul olur: {{الطُّلَّابُ ذَهَبُوا}} et-tullâbu zehebû.` },
        { p: `Geçmiş zamanı olumsuz yapmanın iki yolu vardır: {{مَا ذَهَبْتُ}} mâ zehebtu ya da şimdiki zaman fiiliyle {{لَمْ أَذْهَبْ}} lem ezheb "gitmedim". İkincisi [Muzarinin Sonu: Nasb ve Cezm](/konu/nasb-cezm) dersinde anlatılır.` }
      ] }
    ],
    faq: [
      { q: 'Mazi fiil kaç kişiye çekilir?', a: 'Geleneksel tablolarda 14 kişiye çekilir. "Siz ikiniz" biçimi eril ve dişil için aynı olduğundan farklı biçim sayısı 13\'tür.' },
      { q: 'Ketebtu ile ketebte arasındaki fark nedir?', a: 'Ketebtu (كَتَبْتُ) "yazdım", ketebte (كَتَبْتَ) "(sen, erkek) yazdın" demektir. Yalnızca son harekeyle ayrılırlar.' },
      { q: 'Bütün fiiller aynı şekilde mi çekilir?', a: 'Ekler bütün fiillerde aynıdır. Ama kökünde vav, ye ya da hemze bulunan fiillerde gövde değişebilir: قَالَ kâle "dedi", قُلْتُ kultu "dedim".' }
    ],
    study: [
      { href: '/konu/mazi-cekimi', label: 'Geçmiş Zaman Çekimi', desc: 'Çekimi dinle ve alıştırma yap' },
      { href: '/fiil-cekimi/emsile', label: 'Emsile', desc: 'Bir fiilin 24 sigası tek tabloda' },
      { href: '/rehber/arapca-simdiki-zaman', label: 'Şimdiki zaman çekimi', desc: 'Muzari fiil tablosu' },
      { href: '/okuma/gecen-hafta-sonu', label: 'Geçen hafta sonu', desc: 'Geçmiş zamanla yazılmış okuma metni' }
    ]
  },

  {
    slug: 'arapca-simdiki-zaman',
    title: 'Arapça şimdiki zaman (muzari) fiil çekimi ve gelecek zaman',
    short: 'Şimdiki zaman çekimi',
    desc: `Arapça muzari fiil çekimi: yektubu fiilinin 14 kişilik tablosu, baştaki ekler, ortadaki harekenin değişmesi, se ve sevfe ile gelecek zaman, lâ ve len ile olumsuz.`,
    intro: `Arapçada şimdiki ve geniş zamanı anlatan fiile muzari denir. Muzari çekimde kişi hem fiilin başına hem de bazen sonuna gelen eklerle gösterilir. Aynı fiil, başına küçük bir ek alarak gelecek zamanı da anlatır.`,
    published: D, updated: D,
    sections: [
      { id: 'tablo', h: 'Muzari çekim tablosu: يَكْتُبُ', blocks: [
        { table: { head: ['Kişi', 'Zamir', 'Fiil', 'Okunuş'], cols: ['t', 'ar', 'ar', 'tl'], rows: [
          ['O (erkek) yazıyor', 'هُوَ', 'يَكْتُبُ', 'yektubu'],
          ['O ikisi (erkek) yazıyor', 'هُمَا', 'يَكْتُبَانِ', 'yektubâni'],
          ['Onlar (erkek) yazıyor', 'هُمْ', 'يَكْتُبُونَ', 'yektubûne'],
          ['O (kadın) yazıyor', 'هِيَ', 'تَكْتُبُ', 'tektubu'],
          ['O ikisi (kadın) yazıyor', 'هُمَا', 'تَكْتُبَانِ', 'tektubâni'],
          ['Onlar (kadın) yazıyor', 'هُنَّ', 'يَكْتُبْنَ', 'yektubne'],
          ['Sen (erkek) yazıyorsun', 'أَنْتَ', 'تَكْتُبُ', 'tektubu'],
          ['Siz ikiniz yazıyorsunuz', 'أَنْتُمَا', 'تَكْتُبَانِ', 'tektubâni'],
          ['Siz (erkekler) yazıyorsunuz', 'أَنْتُمْ', 'تَكْتُبُونَ', 'tektubûne'],
          ['Sen (kadın) yazıyorsun', 'أَنْتِ', 'تَكْتُبِينَ', 'tektubîne'],
          ['Siz (kadınlar) yazıyorsunuz', 'أَنْتُنَّ', 'تَكْتُبْنَ', 'tektubne'],
          ['Ben yazıyorum', 'أَنَا', 'أَكْتُبُ', 'ektubu'],
          ['Biz yazıyoruz', 'نَحْنُ', 'نَكْتُبُ', 'nektubu']
        ] } }
      ] },
      { id: 'onekler', h: 'Baştaki ekler', blocks: [
        { p: `Muzari fiil dört harften biriyle başlar: {{أ}} "ben", {{ن}} "biz", {{ت}} "sen, siz ve o (kadın)", {{ي}} "o (erkek) ve onlar". Bu dört harf "eneytu" diye akılda tutulur.` },
        { p: `{{تَكْتُبُ}} tektubu hem "sen (erkek) yazıyorsun" hem "o (kadın) yazıyor" demektir; hangisi olduğu özneden ya da bağlamdan anlaşılır.` }
      ] },
      { id: 'orta', h: 'Ortadaki hareke değişir', blocks: [
        { p: `Geçmiş zamandan muzariye geçerken fiilin ortasındaki hareke değişebilir. Bu hareke kurala bağlı değildir; her fiil için öğrenilir. Sözlüklerde fiiller bu yüzden iki biçimiyle verilir:` },
        { table: { head: ['Mazi', 'Okunuş', 'Muzari', 'Okunuş', 'Anlamı'], cols: ['ar', 'tl', 'ar', 'tl', 't'], rows: [
          ['كَتَبَ', 'ketebe', 'يَكْتُبُ', 'yektubu', 'yazmak'],
          ['دَرَسَ', 'derese', 'يَدْرُسُ', 'yedrusu', 'ders çalışmak'],
          ['ذَهَبَ', 'zehebe', 'يَذْهَبُ', 'yezhebu', 'gitmek'],
          ['فَتَحَ', 'fetaha', 'يَفْتَحُ', 'yeftahu', 'açmak'],
          ['جَلَسَ', 'celese', 'يَجْلِسُ', 'yeclisu', 'oturmak'],
          ['شَرِبَ', 'şeribe', 'يَشْرَبُ', 'yeşrabu', 'içmek']
        ] } }
      ] },
      { id: 'gelecek', h: 'Gelecek zaman ve olumsuz', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Gideceğim.', 'سَأَذْهَبُ', "se-ezhebu"],
          ['Yarın çalışacağız.', 'سَوْفَ نَدْرُسُ غَدًا', 'sevfe nedrusu ğaden'],
          ['Anlamıyorum.', 'لَا أَفْهَمُ', 'lâ efhemu'],
          ['Gitmeyeceğim.', 'لَنْ أَذْهَبَ', 'len ezhebe']
        ] } },
        { ul: [
          `Gelecek zaman için fiilin başına {{سَ}} se- ya da ayrı kelime olarak {{سَوْفَ}} sevfe gelir.`,
          `Şimdiki zamanı olumsuz yapmak için {{لَا}} lâ yeter.`,
          `Gelecek zamanın olumsuzu {{لَنْ}} len ile yapılır ve fiilin sonu üstün olur: {{أَذْهَبَ}} ezhebe.`
        ] }
      ] },
      { id: 'ornekler', h: 'Örnek cümleler', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Arapça çalışıyorum.', 'أَدْرُسُ الْعَرَبِيَّةَ', "edrusu'l-‘arabiyyete"],
          ['Ne yapıyorsun?', 'مَاذَا تَفْعَلُ؟', 'mâzâ tef‘alu?'],
          ['Her sabah çay içer.', 'يَشْرَبُ الشَّايَ كُلَّ صَبَاحٍ', "yeşrabu'ş-şâye kulle sabâhin"],
          ['Öğrenciler kütüphanede okuyor.', 'الطُّلَّابُ يَقْرَؤُونَ فِي الْمَكْتَبَةِ', "et-tullâbu yakra'ûne fi'l-mektebeti"]
        ] } }
      ] }
    ],
    faq: [
      { q: 'Muzari fiil ne demek?', a: 'Şimdiki ve geniş zamanı anlatan fiil biçimidir: يَكْتُبُ yektubu "yazıyor, yazar". Başına se- ya da sevfe gelince gelecek zaman olur.' },
      { q: 'Arapçada gelecek zaman nasıl yapılır?', a: 'Muzari fiilin başına se- (سَ) ya da ayrı kelime olarak sevfe (سَوْفَ) getirilir: سَأَذْهَبُ se-ezhebu "gideceğim".' },
      { q: 'Muzarinin ortasındaki hareke nasıl bilinir?', a: 'Kurala bağlı değildir; fiille birlikte öğrenilir. Sözlükler fiili mazi ve muzari biçimleriyle birlikte verir: ketebe / yektubu, zehebe / yezhebu, celese / yeclisu.' }
    ],
    study: [
      { href: '/konu/muzari-cekimi', label: 'Şimdiki Zaman Çekimi', desc: 'Çekimi dinle ve alıştırma yap' },
      { href: '/rehber/arapca-gecmis-zaman', label: 'Geçmiş zaman çekimi', desc: 'Mazi fiil tablosu' },
      { href: '/konu/nasb-cezm', label: 'Nasb ve Cezm', desc: 'Len, lem ve muzarinin sonu' },
      { href: '/okuma/benim-gunum', label: 'Benim günüm', desc: 'Şimdiki zamanla yazılmış okuma metni' }
    ]
  },

  {
    slug: 'arapca-yiyecek-icecek',
    title: 'Arapça yiyecek ve içecekler: Kahvaltıdan lokantaya',
    short: 'Yiyecek ve içecekler',
    desc: `Arapça yiyecek ve içecek isimleri okunuşlarıyla: ekmek, su, çay, et, meyve ve sebzeler, öğünler. Lokantada sipariş verme, hesap isteme ve afiyet olsun demek için kalıplar.`,
    intro: `Yemekle ilgili kelimeler, Arapça konuşulan bir ülkede ilk gün ihtiyaç duyacağın kelimelerdir. Bu yazıda temel yiyecek ve içecekleri, meyve ve sebzeleri, öğünleri ve lokantada kullanabileceğin cümleleri bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'temel', h: 'Temel yiyecek ve içecekler', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Ekmek', 'خُبْز', 'hubz'],
          ['Su', 'مَاء', "mâ'"],
          ['Süt', 'حَلِيب', 'halîb'],
          ['Çay', 'شَاي', 'şây'],
          ['Kahve', 'قَهْوَة', 'kahve'],
          ['Et', 'لَحْم', 'lahm'],
          ['Tavuk', 'دَجَاج', 'decâc'],
          ['Balık', 'سَمَك', 'semek'],
          ['Pirinç, pilav', 'أَرُزّ', 'eruzz'],
          ['Peynir', 'جُبْن', 'cubn'],
          ['Yumurta', 'بَيْض', 'beyd'],
          ['Bal', 'عَسَل', '‘asel'],
          ['Zeytin', 'زَيْتُون', 'zeytûn'],
          ['Şeker', 'سُكَّر', 'sukker'],
          ['Tuz', 'مِلْح', 'milh']
        ] } }
      ] },
      { id: 'meyve-sebze', h: 'Meyveler ve sebzeler', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Elma', 'تُفَّاح', 'tuffâh'],
          ['Portakal', 'بُرْتُقَال', 'burtukâl'],
          ['Muz', 'مَوْز', 'mevz'],
          ['Üzüm', 'عِنَب', '‘ineb'],
          ['Hurma', 'تَمْر', 'temr'],
          ['Karpuz', 'بِطِّيخ', 'bittîh'],
          ['Domates', 'طَمَاطِم', 'tamâtim'],
          ['Patates', 'بَطَاطِس', 'batâtis'],
          ['Soğan', 'بَصَل', 'basal']
        ] } },
        { p: `Meyve {{فَاكِهَة}} fâkihe, sebze {{خُضَار}} hudâr demektir. "Yeşil" anlamındaki {{أَخْضَر}} ahdar ile aynı köktendir.` }
      ] },
      { id: 'ogunler', h: 'Öğünler ve açlık', blocks: [
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Kahvaltı', 'فُطُور', 'futûr'],
          ['Öğle yemeği', 'غَدَاء', "ğadâ'"],
          ['Akşam yemeği', 'عَشَاء', "‘aşâ'"],
          ['Yemek', 'طَعَام', 'ta‘âm'],
          ['Acıktım.', 'أَنَا جَائِعٌ', 'ene câi‘un'],
          ['Susadım.', 'أَنَا عَطْشَانُ', 'ene ‘atşânu']
        ] } },
        { p: `Ramazandaki "iftar" kelimesi {{فُطُور}} futûr ile aynı köktendir: ikisi de orucu ya da geceki açlığı "açmak" anlamına gelir.` }
      ] },
      { id: 'lokanta', h: 'Lokantada', blocks: [
        { p: `Lokanta {{مَطْعَم}} mat‘amdır: "yemek yemek" kökünden, "yemek yenen yer" anlamında. Kalıbı [kök sistemi](/rehber/arapca-kok-sistemi) yazısında anlatılan mef‘al kalıbıdır.` },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Menü lütfen.', 'قَائِمَةُ الطَّعَامِ مِنْ فَضْلِكَ', "kâimetu't-ta‘âmi min fadlike"],
          ['Bir bardak çay istiyorum.', 'أُرِيدُ كُوبَ شَايٍ', 'urîdu kûbe şâyin'],
          ['Et yemiyorum.', 'لَا آكُلُ اللَّحْمَ', "lâ âkulu'l-lahme"],
          ['Çok lezzetli.', 'لَذِيذٌ جِدًّا', 'lezîzun ciddan'],
          ['Hesap lütfen.', 'الْحِسَابُ مِنْ فَضْلِكَ', "el-hisâbu min fadlike"],
          ['Bu kaça?', 'بِكَمْ هٰذَا؟', 'bikem hâzâ?'],
          ['Afiyet olsun.', 'بِالْهَنَاءِ وَالشِّفَاءِ', "bi'l-henâ'i ve'ş-şifâ'"]
        ] } },
        { p: `Lokantada geçen bir konuşmayı [Lokantada](/okuma/lokantada), alışverişi [Pazarda](/okuma/pazarda) okuma metninde kelimelerine dokunarak okuyabilirsin.` }
      ] },
      { id: 'turkce', h: 'Türkçede anlamı değişenler', blocks: [
        { ul: [
          `{{شَرَاب}} şarâb Arapçada her türlü "içecek" demektir; Türkçedeki "şerbet" de aynı köktendir.`,
          `{{حَلْوَى}} halvâ Arapçada genel olarak "tatlı" demektir; Türkçede belirli bir tatlının adı olmuştur.`,
          `{{قَهْوَة}} kahve Türkçeye Arapçadan geçmiştir; Arapçada da aynı içecektir.`
        ] }
      ] }
    ],
    faq: [
      { q: 'Arapçada afiyet olsun nasıl denir?', a: '"Bi\'l-henâ\'i ve\'ş-şifâ\'" (بِالْهَنَاءِ وَالشِّفَاءِ) denir. Yemeğe başlarken "bismillâh", yemekten sonra "el-hamdu lillâh" da söylenir.' },
      { q: 'Arapçada su nasıl denir?', a: '"Mâ\'" (مَاء) denir. "Bir bardak su istiyorum" için أُرِيدُ كُوبَ مَاءٍ urîdu kûbe mâ\'in denir.' },
      { q: 'Arapçada ekmek nasıl denir?', a: '"Hubz" (خُبْز) denir. Lokanta ise "yemek yenen yer" anlamında "mat‘am" (مَطْعَم) olarak geçer.' }
    ],
    study: [
      { href: '/konu/yemek', label: 'Yemek ve Alışveriş', desc: 'Yemek kelimelerini dinle ve alıştırma yap' },
      { href: '/okuma/lokantada', label: 'Lokantada', desc: 'Lokantada geçen kısa okuma metni' },
      { href: '/okuma/pazarda', label: 'Pazarda', desc: 'Alışveriş üzerine okuma metni' },
      { href: '/rehber/arapca-soru-kelimeleri', label: 'Soru kelimeleri', desc: 'Kaça, ne, nerede' }
    ]
  },

  {
    slug: 'arapca-saat',
    title: 'Arapçada saat sorma ve söyleme: Buçuk, çeyrek geçe, kala',
    short: 'Arapçada saat',
    desc: `Arapçada saat nasıl sorulur ve söylenir: kemi's-sâ‘a, 1'den 12'ye saatler, buçuk, çeyrek geçe ve kala, dakikalar, sabah ve akşam ayrımı ve "saat kaçta" sorusu.`,
    intro: `Arapçada saat söylerken sıra sayıları kullanılır: "saat üç" yerine "üçüncü saat" denir. Kesirler için de buçuk, çeyrek ve üçte bir gibi kalıplar vardır. Bu yazıda saat sormayı ve bütün saatleri söylemeyi bulacaksın.`,
    published: D, updated: D,
    sections: [
      { id: 'sorma', h: 'Saat kaç?', blocks: [
        { p: `Saati sormak için {{كَمِ السَّاعَةُ؟}} kemi's-sâ‘atu? denir. Cevap {{السَّاعَةُ}} es-sâ‘atu "saat" kelimesi ve sıra sayısıyla verilir: {{السَّاعَةُ الثَّالِثَةُ}} es-sâ‘atu's-sâlisetu "Saat üç."` },
        { p: `Saat kelimesi dişil olduğu için sıra sayıları da dişil biçimiyle, {{ة}} ile söylenir.` }
      ] },
      { id: 'saatler', h: '1\'den 12\'ye saatler', blocks: [
        { table: { head: ['Saat', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['1', 'الْوَاحِدَةُ', 'el-vâhidetu'],
          ['2', 'الثَّانِيَةُ', 'es-sâniyetu'],
          ['3', 'الثَّالِثَةُ', 'es-sâlisetu'],
          ['4', 'الرَّابِعَةُ', 'er-râbi‘atu'],
          ['5', 'الْخَامِسَةُ', 'el-hâmisetu'],
          ['6', 'السَّادِسَةُ', 'es-sâdisetu'],
          ['7', 'السَّابِعَةُ', 'es-sâbi‘atu'],
          ['8', 'الثَّامِنَةُ', 'es-sâminetu'],
          ['9', 'التَّاسِعَةُ', 'et-tâsi‘atu'],
          ['10', 'الْعَاشِرَةُ', 'el-‘âşiretu'],
          ['11', 'الْحَادِيَةَ عَشْرَةَ', 'el-hâdiyete ‘aşrate'],
          ['12', 'الثَّانِيَةَ عَشْرَةَ', "es-sâniyete ‘aşrate"]
        ] } }
      ] },
      { id: 'kesirler', h: 'Buçuk, çeyrek, geçe ve kala', blocks: [
        { p: `"Geçe" anlamı {{وَ}} ve "ve" ile, "kala" anlamı {{إِلَّا}} illâ "hariç" ile verilir:` },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['buçuk', 'وَالنِّصْفُ', "ve'n-nisfu"],
          ['çeyrek geçe', 'وَالرُّبْعُ', "ve'r-rub‘u"],
          ['çeyrek kala', 'إِلَّا رُبْعًا', 'illâ rub‘an'],
          ['yirmi geçe', 'وَالثُّلُثُ', "ve's-sulusu"],
          ['yirmi kala', 'إِلَّا ثُلُثًا', 'illâ sulusen'],
          ['beş geçe', 'وَخَمْسُ دَقَائِقَ', "ve hamsu dekâika"],
          ['beş kala', 'إِلَّا خَمْسَ دَقَائِقَ', "illâ hamse dekâika"]
        ] } },
        { table: { head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], rows: [
          ['Saat dört buçuk.', 'السَّاعَةُ الرَّابِعَةُ وَالنِّصْفُ', "es-sâ‘atu'r-râbi‘atu ve'n-nisfu"],
          ['Saat dokuza çeyrek var.', 'السَّاعَةُ التَّاسِعَةُ إِلَّا رُبْعًا', "es-sâ‘atu't-tâsi‘atu illâ rub‘an"],
          ['Saat biri yirmi geçiyor.', 'السَّاعَةُ الْوَاحِدَةُ وَالثُّلُثُ', "es-sâ‘atu'l-vâhidetu ve's-sulusu"]
        ] } },
        { p: `Üçte bir ({{ثُلُث}} sulus) saatin yirmi dakikasıdır; bu yüzden "yirmi geçe" böyle söylenir.` }
      ] },
      { id: 'zaman', h: 'Sabah, akşam ve "saat kaçta?"', blocks: [
        { ul: [
          `Günün hangi vakti olduğu saatten sonra söylenir: {{السَّاعَةُ السَّابِعَةُ صَبَاحًا}} es-sâ‘atu's-sâbi‘atu sabâhan "sabah yedi", {{مَسَاءً}} mesâ'en "akşam", {{لَيْلًا}} leylen "gece".`,
          `"Ne zaman?" sorusu {{مَتَى}} metâ ile sorulur. "Saat onda" demek için {{فِي}} fî "-de" kullanılır ve kelimeler esreyle okunur: {{فِي السَّاعَةِ الْعَاشِرَةِ}} fi's-sâ‘ati'l-‘âşirati.`,
          `Dakika {{دَقِيقَة}} dakîka, saniye {{ثَانِيَة}} sâniye, saat (hem zaman hem kol saati) {{سَاعَة}} sâ‘a demektir.`
        ] }
      ] }
    ],
    faq: [
      { q: 'Arapçada saat kaç nasıl sorulur?', a: '"Kemi\'s-sâ‘atu?" (كَمِ السَّاعَةُ؟) diye sorulur. Cevap sıra sayısıyla verilir: السَّاعَةُ الثَّالِثَةُ "Saat üç."' },
      { q: 'Arapçada saat söylerken neden sıra sayısı kullanılır?', a: 'Arapçada "saat üç" yerine "üçüncü saat" denir. Saat kelimesi dişil olduğu için sıra sayısı da dişil biçimiyle söylenir: es-sâlisetu.' },
      { q: 'Arapçada buçuk nasıl denir?', a: 'Saatten sonra "ve\'n-nisfu" (وَالنِّصْفُ) eklenir: السَّاعَةُ الرَّابِعَةُ وَالنِّصْفُ "Saat dört buçuk."' }
    ],
    study: [
      { href: '/konu/saatler', label: 'Saatler', desc: 'Saatleri dinle ve alıştırma yap' },
      { href: '/rehber/arapca-sayilar', label: 'Arapça sayılar', desc: 'Sayılar ve sıra sayıları' },
      { href: '/rehber/arapca-gunler-aylar', label: 'Günler ve aylar', desc: 'Zaman kelimeleri ve tarih' },
      { href: '/rehber/arapca-soru-kelimeleri', label: 'Soru kelimeleri', desc: 'Ne zaman, kaç, nerede' }
    ]
  },
  {
    slug: 'ramazan-arapca',
    title: 'Ramazan Arapça: kelimeler, tebrik mesajları ve iftar duası',
    short: 'Ramazan Arapçası',
    desc: 'Oruç, iftar, sahur ve bayram kelimelerinin Arapçası; kopyalanabilir Ramazan tebrik mesajları ve cevapları; iftar duasının Arapçası, okunuşu ve kelime kelime anlamı.',
    intro: `Ramazan ayının kelimelerinin çoğunu zaten biliyorsun: iftar, sahur, imsak, teravih ve bayramda verilen fitre Arapçadan gelir. Bu yazıda bu kelimelerin Arapça yazılışını ve okunuşunu, Arap arkadaşlarına gönderebileceğin tebrik mesajlarını ve iftar duasının kelime kelime anlamını bulacaksın.`,
    published: '2026-12-22', updated: '2026-12-22',
    sections: [
      { id: 'kelimeler', h: 'Ramazan kelimeleri', blocks: [
        { table: { head: ['Arapça', 'Okunuş', 'Türkçe'], cols: ['ar', 'tl', 't'], rows: [
          ['رَمَضَان', 'ramadân', 'Ramazan'],
          ['هِلَال', 'hilâl', 'hilal, yeni ay'],
          ['صَوْم', 'savm', 'oruç'],
          ['صَائِم', 'sâim', 'oruçlu'],
          ['سُحُور', 'suhûr', 'sahur yemeği'],
          ['إِمْسَاك', 'imsâk', 'imsak'],
          ['إِفْطَار', 'iftâr', 'iftar'],
          ['تَمْر', 'temr', 'hurma'],
          ['أَذَان', 'ezân', 'ezan'],
          ['تَرَاوِيح', 'terâvîh', 'teravih'],
          ['لَيْلَةُ الْقَدْرِ', "leyletu'l-kadr", 'Kadir Gecesi'],
          ['زَكَاةُ الْفِطْرِ', "zekâtu'l-fitr", 'fitre'],
          ['عِيدُ الْفِطْرِ', "‘îdu'l-fitr", 'Ramazan Bayramı']
        ] } },
        { p: `İftar ile fitre aynı kökten gelir: {{ف ط ر}}. Kökün anlamlarından biri "orucu açmak"tır. {{إِفْطَار}} birçok Arap ülkesinde "kahvaltı" anlamında da kullanılır.` },
        { p: `Bu kelimeleri kartlar ve oyunlarla çalışmak için [Ramazan kelimeleri listesini](/hazir-listeler/ramazan) aç.` }
      ] },
      { id: 'mesajlar', h: 'Ramazan tebrik mesajları', blocks: [
        { table: { head: ['Arapça', 'Okunuş', 'Anlamı'], cols: ['ar', 'tl', 't'], rows: [
          ['رَمَضَان كَرِيم', 'ramadân kerîm', 'Hayırlı ramazanlar.'],
          ['رَمَضَان مُبَارَك', 'ramadân mubârek', 'Ramazanınız mübarek olsun.'],
          ['كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ', 'kullu ‘âmin ve entum bi-hayrin', 'Her yıl hayır ve sağlıkla. (bayramda da söylenir)'],
          ['تَقَبَّلَ اللّٰهُ صِيَامَكُمْ', "tekabbelallâhu siyâmekum", 'Allah orucunuzu kabul etsin.'],
          ['إِفْطَارًا شَهِيًّا', 'iftâran şehiyyen', 'Afiyetli iftarlar.']
        ] } },
        { p: `Bu sözlere {{وَأَنْتُمْ بِخَيْرٍ}} ve entum bi-hayrin "siz de hayırla" ya da {{اللّٰهُ أَكْرَمُ}} allâhu ekramu "Allah en cömerttir" diye cevap verilir. İkincisi özellikle {{رَمَضَان كَرِيم}} için kullanılır.` },
        { p: `Bayramda {{عِيد مُبَارَك}} ‘îd mubârek ya da {{عِيد سَعِيد}} ‘îd sa‘îd "iyi bayramlar" denir.` }
      ] },
      { id: 'iftar-duasi', h: 'İftar duası: Arapçası ve kelime kelime anlamı', blocks: [
        { p: `Hadis kitaplarında iki kısa iftar duası yer alır. Türkiye'de en çok bilineni şudur (Ebû Dâvûd, Savm, 2358):` },
        { p: `{{اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ}}` },
        { p: `**Okunuşu:** allâhumme leke sumtu ve ‘alâ rizkıke aftartu` },
        { p: `**Anlamı:** Allah'ım, senin için oruç tuttum ve senin rızkınla orucumu açtım.` },
        { ul: [
          `{{اللَّهُمَّ}} allâhumme: Allah'ım`,
          `{{لَكَ}} leke: senin için`,
          `{{صُمْتُ}} sumtu: oruç tuttum. {{صَامَ}} fiilinin "ben" çekimi; [bütün çekimleri burada](/fiil-cekimi/same).`,
          `{{وَعَلَى رِزْقِكَ}} ve ‘alâ rizkıke: ve senin rızkınla`,
          `{{أَفْطَرْتُ}} aftartu: orucumu açtım`
        ] },
        { p: `Araya "sana inandım, sana güvendim" anlamındaki cümlelerin eklendiği daha uzun biçimi de yaygındır; yukarıdaki, hadis kitabında geçen kısa biçimdir.` },
        { p: `İkinci dua oruç açıldıktan sonra söylenir (Ebû Dâvûd, Savm, 2357):` },
        { p: `{{ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ}}` },
        { p: `**Okunuşu:** zehebe'z-zameu ve'btelleti'l-‘urûku ve sebete'l-ecru in şâallâhu` },
        { p: `**Anlamı:** Susuzluk gitti, damarlar ıslandı ve Allah dilerse sevap kesinleşti.` }
      ] },
      { id: 'kadir-gecesi', h: 'Kadir Gecesi duası', blocks: [
        { p: `Hz. Âişe'nin "Kadir Gecesi'ne rastlarsam ne diyeyim?" sorusuna Hz. Peygamber'in öğrettiği dua (Tirmizî, Deavât, 3513):` },
        { p: `{{اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي}}` },
        { p: `**Okunuşu:** allâhumme inneke ‘afuvvun kerîmun tuhibbu'l-‘afve fa‘fu ‘annî` },
        { p: `**Anlamı:** Allah'ım, sen çok affedici ve cömertsin, affetmeyi seversin; beni de affet.` },
        { p: `Kur'an'da bu geceyi anlatan [Kadir suresinin kelime kelime anlamı](/kisa-sureler/kadir) ayrı bir sayfada.` }
      ] },
      { id: 'cumleler', h: 'Ramazanda işine yarayacak cümleler', blocks: [
        { table: { head: ['Arapça', 'Okunuş', 'Türkçe'], cols: ['ar', 'tl', 't'], rows: [
          ['أَنَا صَائِمٌ.', 'ene sâimun', 'Oruçluyum.'],
          ['هَلْ أَنْتَ صَائِمٌ؟', 'hel ente sâimun?', 'Oruçlu musun?'],
          ['مَتَى الْإِفْطَارُ؟', "mete'l-iftâru?", 'İftar ne zaman?'],
          ['أَدْعُوكَ إِلَى الْإِفْطَارِ.', "ed‘ûke ile'l-iftâri", 'Seni iftara davet ediyorum.'],
          ['نُصَلِّي التَّرَاوِيحَ فِي الْمَسْجِدِ.', "nusalli't-terâvîha fi'l-mescidi", 'Teravihi camide kılıyoruz.']
        ] } }
      ] },
      { id: 'tarihler', h: '2027 yılında Ramazan ne zaman?', blocks: [
        { p: `Diyanet takvimine göre 2027'de Ramazan **8 Şubat Pazartesi** günü başlıyor. Kadir Gecesi 5 Mart'ı 6 Mart'a bağlayan gece, Ramazan Bayramı'nın ilk günü **9 Mart Salı**. Bazı Arap ülkelerinde hilalin görülmesine göre bir gün fark olabilir.` }
      ] }
    ],
    faq: [
      { q: 'Hayırlı ramazanlar Arapça nasıl denir?', a: '"Ramadân kerîm" (رَمَضَان كَرِيم) ya da "ramadân mubârek" (رَمَضَان مُبَارَك) denir. İkisi de Arap ülkelerinde yaygındır.' },
      { q: 'İftar duasının Arapçası nedir?', a: 'Hadis kitabında geçen kısa biçimi: اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ. Okunuşu: Allâhumme leke sumtu ve ‘alâ rizkıke aftartu. Anlamı: Allah\'ım, senin için oruç tuttum ve senin rızkınla orucumu açtım.' },
      { q: 'Oruç Arapça ne demek?', a: 'Oruç Arapçada savm (صَوْم) ya da siyâm (صِيَام) demektir. "Oruçluyum" için ene sâimun (أَنَا صَائِمٌ) denir.' }
    ],
    study: [
      { href: '/hazir-listeler/ramazan', label: 'Ramazan kelimeleri', desc: 'Kartlar, testler ve oyunlarla çalış' },
      { href: '/kisa-sureler', label: 'Kısa sureler', desc: 'Kelime kelime anlam ve okunuş' },
      { href: '/arapca-yazilisi/dini-ifadeler', label: 'Dinî ifadelerin yazılışı', desc: 'Hayırlı cumalar, maşallah: yazılışı ve cevabı' },
      { href: '/rehber/arapca-selamlasma', label: 'Arapça selamlaşma', desc: 'Selam, tanışma ve vedalaşma' }
    ]
  }
];
