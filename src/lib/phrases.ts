/* Dinî ifadelerin Arapça yazılışı (/arapca-yazilisi/dini-ifadeler): yazılış, okunuş, anlam, ne zaman söylendiği ve cevabı.
   Türkçedeki söyleniş ile Arapça okunuş ayrıdır: "maşallah" / mâ şâe'llâh. Yazımlar harekelidir; mesaja harekesiz de kopyalanabilir. */
export type Phrase = {
  tr: string; ar: string; tl: string; mean: string;
  /** Ne zaman söylenir ya da dikkat edilecek nokta */
  when?: string;
  /** Karşısındakinin cevabı */
  reply?: { ar: string; tl: string; mean: string };
};
export type PhraseGroup = { id: string; h: string; p?: string; items: Phrase[] };

export const PHRASES: PhraseGroup[] = [
  {
    id: 'gunluk', h: 'Her gün söylenenler', items: [
      { tr: 'Besmele (Bismillahirrahmanirrahim)', ar: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ', tl: "bismillâhi'r-rahmâni'r-rahîm", mean: 'Rahmân ve rahîm olan Allah\'ın adıyla', when: 'Bir işe başlarken. Yemekte ve günlük işlerde kısaca بِسْمِ اللّٰهِ (bismillâh) denir.' },
      { tr: 'Elhamdülillah', ar: 'الْحَمْدُ لِلّٰهِ', tl: 'el-hamdu lillâh', mean: 'Hamd Allah\'a mahsustur', when: 'Şükür için; “Nasılsın?” sorusunun da en yaygın cevabıdır.' },
      { tr: 'Maşallah', ar: 'مَا شَاءَ اللّٰهُ', tl: "mâ şâe'llâh", mean: 'Allah\'ın dilediği (oldu)', when: 'Beğenilen bir şey görülünce. Arapçada üç ayrı kelimedir, bitişik yazılmaz.' },
      { tr: 'İnşallah', ar: 'إِنْ شَاءَ اللّٰهُ', tl: "in şâe'llâh", mean: 'Allah dilerse', when: 'Gelecekten söz ederken. إِنْ (eğer) ayrı yazılır; bitişik إِنْشَاء başka bir kelimedir ve “inşa, kurma” demektir.' },
      { tr: 'Sübhanallah', ar: 'سُبْحَانَ اللّٰهِ', tl: "subhâna'llâh", mean: 'Allah her türlü eksiklikten uzaktır', when: 'Tesbihte ve hayret edince.' },
      { tr: 'Allahuekber', ar: 'اللّٰهُ أَكْبَرُ', tl: 'allâhu ekber', mean: 'Allah en büyüktür', when: 'Ezanda, namazda ve tekbirde.' },
      { tr: 'Estağfirullah', ar: 'أَسْتَغْفِرُ اللّٰهَ', tl: "estağfiru'llâh", mean: 'Allah\'tan bağışlanma dilerim' },
      { tr: 'Lâ ilâhe illallah', ar: 'لَا إِلٰهَ إِلَّا اللّٰهُ', tl: "lâ ilâhe illa'llâh", mean: 'Allah\'tan başka ilah yoktur', when: 'Kelime-i tevhidin ilk cümlesi.' }
    ]
  },
  {
    id: 'selam', h: 'Selam, dua ve teşekkür', items: [
      { tr: 'Selamünaleyküm', ar: 'السَّلَامُ عَلَيْكُمْ', tl: 'es-selâmu aleykum', mean: 'Selam (esenlik) üzerinize olsun', when: 'Tam hâli: السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ', reply: { ar: 'وَعَلَيْكُمُ السَّلَامُ', tl: "ve aleykumu's-selâm", mean: 'Sizin de üzerinize olsun' } },
      { tr: 'Allah razı olsun (teşekkür)', ar: 'جَزَاكَ اللّٰهُ خَيْرًا', tl: "cezâke'llâhu hayran", mean: 'Allah sana hayırla karşılık versin', when: 'Arapçada birine teşekkür ederken bu söylenir. Kadına cezâki, birden çok kişiye cezâkum denir.', reply: { ar: 'وَإِيَّاكَ', tl: 've iyyâke', mean: 'Sana da' } },
      { tr: 'Barekallah', ar: 'بَارَكَ اللّٰهُ فِيكَ', tl: "bâreka'llâhu fîk", mean: 'Allah seni mübarek kılsın', when: 'Teşekkür ve takdir için.', reply: { ar: 'وَفِيكَ بَارَكَ اللّٰهُ', tl: "ve fîke bâreka'llâh", mean: 'Seni de mübarek kılsın' } },
      { tr: 'Yerhamükellah (çok yaşa)', ar: 'يَرْحَمُكَ اللّٰهُ', tl: "yerhamuke'llâh", mean: 'Allah sana merhamet etsin', when: 'Hapşırıp elhamdülillah diyene.', reply: { ar: 'يَهْدِيكُمُ اللّٰهُ وَيُصْلِحُ بَالَكُمْ', tl: "yehdîkumu'llâhu ve yuslihu bâlekum", mean: 'Allah size doğru yolu göstersin, hâlinizi düzeltsin' } },
      { tr: 'Allah şifa versin', ar: 'شَفَاكَ اللّٰهُ', tl: "şefâke'llâh", mean: 'Allah sana şifa versin', when: 'Hastaya. Kadına şefâki denir.' },
      { tr: 'Allah\'a emanet ol', ar: 'فِي أَمَانِ اللّٰهِ', tl: "fî emâni'llâh", mean: 'Allah\'ın koruması altında (ol)', when: 'Vedalaşırken.' },
      { tr: 'Allah kabul etsin', ar: 'تَقَبَّلَ اللّٰهُ', tl: "tekabbela'llâh", mean: 'Allah kabul etsin', when: 'Namazdan, oruçtan ve hac dönüşünde.', reply: { ar: 'مِنَّا وَمِنْكُمْ', tl: 'minnâ ve minkum', mean: 'Bizden de sizden de' } },
      { tr: 'Âmin', ar: 'آمِينَ', tl: 'âmîn', mean: 'Kabul et' }
    ]
  },
  {
    id: 'mubarek', h: 'Cuma, kandil, Ramazan ve bayram mesajları', items: [
      { tr: 'Hayırlı cumalar', ar: 'جُمُعَة مُبَارَكَة', tl: 'cumu‘a mubâreke', mean: 'Mübarek (bir) cuma', when: 'Arap ülkelerinde cuma günü bu yazılır. Kelimesi kelimesine “hayırlı cuma” demek olan جُمُعَة خَيِّرَة kullanılmaz.' },
      { tr: 'Kandiliniz mübarek olsun', ar: 'لَيْلَة مُبَارَكَة', tl: 'leyle mubâreke', mean: 'Mübarek (bir) gece', when: '“Kandil” bu anlamıyla Türkçeye özgüdür; Arapçada gecenin kendisi mübarek diye anılır.' },
      { tr: 'Ramazanınız mübarek olsun', ar: 'رَمَضَان مُبَارَك', tl: 'ramadân mubârek', mean: 'Mübarek Ramazan', when: 'Aynı yaygınlıkta: رَمَضَان كَرِيم (ramadân kerîm), “cömert Ramazan”.' },
      { tr: 'Bayramınız mübarek olsun', ar: 'عِيد مُبَارَك', tl: '‘îd mubârek', mean: 'Mübarek bayram' },
      { tr: 'Nice bayramlara', ar: 'كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ', tl: 'kullu ‘âmin ve entum bi-hayr', mean: 'Her yıl iyilik içinde olasınız', when: 'Bayramda, Ramazan başında ve yeni yılda.', reply: { ar: 'وَأَنْتُمْ بِخَيْرٍ', tl: 've entum bi-hayr', mean: 'Siz de iyilik içinde olun' } },
      { tr: 'Haccınız mebrur olsun', ar: 'حَجّ مَبْرُور', tl: 'hacc mebrûr', mean: 'Kabul olunmuş (bir) hac', when: 'Hacca gidene ve dönene.' }
    ]
  },
  {
    id: 'zor', h: 'Zor zamanda söylenenler', items: [
      { tr: 'İnnâ lillâhi ve innâ ileyhi râciûn', ar: 'إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', tl: 'innâ lillâhi ve innâ ileyhi râci‘ûn', mean: 'Biz Allah\'a aidiz ve O\'na döneceğiz', when: 'Ölüm ve musibet haberinde (Bakara suresi, 156. ayet).' },
      { tr: 'Başınız sağ olsun', ar: 'عَظَّمَ اللّٰهُ أَجْرَكُمْ', tl: "‘azzama'llâhu ecrakum", mean: 'Allah sevabınızı artırsın', when: 'Taziyede.' },
      { tr: 'Hasbünallah ve ni\'mel vekil', ar: 'حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ', tl: "hasbuna'llâhu ve ni‘me'l-vekîl", mean: 'Allah bize yeter, O ne güzel vekildir', when: 'Âl-i İmrân suresi, 173. ayetten.' },
      { tr: 'Lâ havle ve lâ kuvvete illâ billâh', ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ', tl: 'lâ havle ve lâ kuvvete illâ billâh', mean: 'Güç ve kuvvet ancak Allah iledir' },
      { tr: 'Eûzü besmele', ar: 'أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', tl: "e‘ûzu billâhi mine'ş-şeytâni'r-racîm", mean: 'Kovulmuş şeytandan Allah\'a sığınırım', when: 'Kur\'an okumaya başlarken, ardından besmele çekilir.' }
    ]
  }
];

/** Namaz vakitleri: [Türkçesi, Arapçası, okunuşu, kelime anlamı] */
export const PRAYERS: [string, string, string, string][] = [
  ['Sabah', 'صَلَاةُ الْفَجْرِ', "salâtu'l-fecr", 'tan vakti namazı'],
  ['Öğle', 'صَلَاةُ الظُّهْرِ', "salâtu'z-zuhr", 'öğle vakti namazı'],
  ['İkindi', 'صَلَاةُ الْعَصْرِ', "salâtu'l-‘asr", 'ikindi vakti namazı'],
  ['Akşam', 'صَلَاةُ الْمَغْرِبِ', "salâtu'l-mağrib", 'gün batımı namazı'],
  ['Yatsı', 'صَلَاةُ الْعِشَاءِ', "salâtu'l-‘işâ'", 'yatsı vakti namazı'],
  ['Cuma', 'صَلَاةُ الْجُمُعَةِ', "salâtu'l-cumu‘a", 'cuma namazı'],
  ['Teravih', 'صَلَاةُ التَّرَاوِيحِ', "salâtu't-terâvîh", 'dinlenmeler namazı'],
  ['Bayram', 'صَلَاةُ الْعِيدِ', "salâtu'l-‘îd", 'bayram namazı']
];
