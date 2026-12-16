/* Temel seviye (A2) dersleri, 22-28: mazi ve muzari çekimi, olumsuzluk, emir, çoğullar, كَانَ ve إِنَّ.
   Yükleme: npx tsx scripts/add-lessons.ts --draft (kullanım betiğin başında). Anlatım seslendirmesi (narr) henüz yok. */
import { LISTEN, type LessonDraft as T } from './new-lessons';

export const NEW_LESSONS_3: T[] = [
  /* ---------------------------------------------------------------- 22. Mazi çekimi */
  {
    id: 'mazi-cekimi', n: 22, level: 'Temel', glyph: 'ف', ar: 'الْفِعْلُ الْمَاضِي', name: 'Geçmiş Zaman Çekimi',
    desc: 'Mazi fiilin 13 şahısla tam çekimi: {{كَتَبْتُ}}, {{كَتَبْنَا}}, {{كَتَبُوا}}, {{كَتَبْنَ}}.',
    long: 'Geçmiş zaman (mazi) fiilin bütün şahıslarla çekimi: ikil ve çoğul ekleri, kadın çoğul, fiil cümlenin başındayken tekil kalması.',
    tags: 'mazi geçmiş zaman çekim fiil ketebe ketebtu ketebna ketebu şahıs ikil çoğul past tense',
    readMins: 12,
    intro: 'Fiiller dersinde mazinin tekil şahıslarını gördün: {{كَتَبْتُ}} "yazdım", {{كَتَبَ}} "yazdı". Bu derste tablonun tamamını öğreneceksin: <b>biz, siz, onlar</b>, ikil ve kadın çoğul. İyi haber: bütün ekler fiilin <b>sonuna</b> gelir ve kök hiç değişmez.',
    lesson: [
      {
        h: 'Mazinin bütün şahısları',
        p: ['Fiilin sözlükteki hâli {{كَتَبَ}} "o (erkek) yazdı" demektir. Diğer şahıslar için sona ek gelir. Eklerin önünde kökün son harfi çoğunlukla <b>sakin</b> olur: {{كَتَبْ + تُ}}.'],
        table: {
          cols: ['Zamir', 'Fiil', 'Okunuş', 'Anlam'],
          rows: [
            ['أَنَا', 'كَتَبْتُ', 'ketebtu', 'yazdım'],
            ['نَحْنُ', 'كَتَبْنَا', 'ketebnâ', 'yazdık'],
            ['أَنْتَ', 'كَتَبْتَ', 'ketebte', 'yazdın (erkek)'],
            ['أَنْتِ', 'كَتَبْتِ', 'ketebti', 'yazdın (kadın)'],
            ['أَنْتُمَا', 'كَتَبْتُمَا', 'ketebtumâ', 'ikiniz yazdınız'],
            ['أَنْتُمْ', 'كَتَبْتُمْ', 'ketebtum', 'yazdınız (erkekler)'],
            ['أَنْتُنَّ', 'كَتَبْتُنَّ', 'ketebtunne', 'yazdınız (kadınlar)'],
            ['هُوَ', 'كَتَبَ', 'ketebe', 'yazdı (erkek)'],
            ['هِيَ', 'كَتَبَتْ', 'ketebet', 'yazdı (kadın)'],
            ['هُمَا', 'كَتَبَا / كَتَبَتَا', 'ketebâ / ketebetâ', 'ikisi yazdı (erkek / kadın)'],
            ['هُمْ', 'كَتَبُوا', 'ketebû', 'yazdılar (erkekler)'],
            ['هُنَّ', 'كَتَبْنَ', 'ketebne', 'yazdılar (kadınlar)']
          ]
        },
        tips: [
          '{{كَتَبُوا}} sonundaki elif okunmaz; yalnızca yazıda bulunur.',
          '{{كَتَبْنَا}} "yazdık" ile {{كَتَبْنَ}} "(kadınlar) yazdı" karışmasın: birincisinde sonda uzun â var.'
        ]
      },
      {
        h: 'Eklerin mantığı',
        p: ['Ekleri gruplayınca ezberlemek kolaylaşır: <b>ت</b> ile başlayan ekler konuşan ve karşıdaki kişiler içindir ({{ـتُ، ـتَ، ـتِ، ـتُمْ}}). <b>نَا</b> "biz", <b>ـُوا</b> "onlar (erkek)", <b>ـْنَ</b> "onlar (kadın)" demektir.'],
        ex: [
          { ar: 'ذَهَبْنَا إِلَى السُّوقِ', tl: "zehebnâ ile's-sûk", tr: 'Çarşıya gittik.', en: 'We went to the market.' },
          { ar: 'هَلْ فَهِمْتُمُ الدَّرْسَ؟', tl: "hel fehimtumu'd-ders?", tr: 'Dersi anladınız mı?', en: 'Did you understand the lesson?' },
          { ar: 'الطَّالِبَاتُ كَتَبْنَ الْوَاجِبَ', tl: "et-tâlibâtu ketebne'l-vâcib", tr: 'Kız öğrenciler ödevi yazdı.', en: 'The (female) students wrote the homework.' },
          { ar: 'أَيْنَ سَكَنْتِ يَا مَرْيَمُ؟', tl: 'eyne sekenti yâ Meryem?', tr: 'Nerede oturdun Meryem?', en: 'Where did you live, Maryam?' }
        ],
        tips: ['{{ـتُمْ}} ekinden sonra {{الـ}} gelirse araya ötre girer: {{فَهِمْتُمُ الدَّرْسَ}}. Bu, iki sakin harfin yan yana gelmemesi içindir.']
      },
      {
        h: 'Fiil önce gelirse tekil kalır',
        p: [
          'Arapçada fiil cümlenin başında gelirse özne çoğul olsa bile fiil <b>tekil</b> kalır; yalnızca cinsiyete uyar: {{ذَهَبَ الطُّلَّابُ}} "Öğrenciler gitti.", {{ذَهَبَتِ الطَّالِبَاتُ}} "Kız öğrenciler gitti."',
          'Özne önce söylenirse fiil sayıca da uyar: {{الطُّلَّابُ ذَهَبُوا}}.'
        ],
        ex: [
          { ar: 'وَصَلَ الْمُسَافِرُونَ', tl: "vasale'l-musâfirûn", tr: 'Yolcular vardı.', en: 'The travellers arrived.' },
          { ar: 'الْمُسَافِرُونَ وَصَلُوا', tl: "el-musâfirûne vasalû", tr: 'Yolcular vardı.', en: 'The travellers arrived.' },
          { ar: 'نَجَحَتِ الْبَنَاتُ فِي الِامْتِحَانِ', tl: "necehati'l-benâtu fi'l-imtihân", tr: 'Kızlar sınavı geçti.', en: 'The girls passed the exam.' }
        ],
        cmp: { tr: 'Türkçede "öğrenciler gitti" de "öğrenciler gittiler" de denir; Arapçada fiil önce gelince yalnızca tekil kullanılır.', en: 'İngilizcede fiil sayı için değişmez: they went, he went.' }
      },
      {
        h: 'Başka fiillerle aynı kalıp',
        p: ['Aynı ekler bütün düzenli fiillere gelir. Kökü değiştir, ekleri aynen ekle.'],
        table: {
          cols: ['Fiil', 'ben', 'biz', 'onlar (erkek)', 'o (kadın)'],
          rows: [
            ['ذَهَبَ gitti', 'ذَهَبْتُ', 'ذَهَبْنَا', 'ذَهَبُوا', 'ذَهَبَتْ'],
            ['جَلَسَ oturdu', 'جَلَسْتُ', 'جَلَسْنَا', 'جَلَسُوا', 'جَلَسَتْ'],
            ['شَرِبَ içti', 'شَرِبْتُ', 'شَرِبْنَا', 'شَرِبُوا', 'شَرِبَتْ'],
            ['سَافَرَ yolculuk etti', 'سَافَرْتُ', 'سَافَرْنَا', 'سَافَرُوا', 'سَافَرَتْ']
          ]
        }
      }
    ],
    keys: [
      'Mazide ekler sona gelir: {{كَتَبْتُ، كَتَبْنَا، كَتَبُوا، كَتَبَتْ}}.',
      '{{ـتُ}} ben, {{ـنَا}} biz, {{ـتَ / ـتِ}} sen, {{ـتُمْ}} siz, {{ـُوا}} onlar, {{ـْنَ}} onlar (kadın).',
      'Fiil önce gelirse tekil kalır: {{ذَهَبَ الطُّلَّابُ}}; özne önce gelirse uyar: {{الطُّلَّابُ ذَهَبُوا}}.'
    ],
    mistakes: [
      { bad: 'ذَهَبُوا الطُّلَّابُ', good: 'ذَهَبَ الطُّلَّابُ', why: 'Fiil özneden önce gelince tekil kalır.' },
      { bad: 'نَحْنُ كَتَبْنَ', good: 'نَحْنُ كَتَبْنَا', why: '"Biz" eki {{ـنَا}}, {{ـْنَ}} kadınlar içindir.' },
      { bad: 'هِيَ كَتَبَ', good: 'هِيَ كَتَبَتْ', why: 'Kadın için sona sakin {{ت}} gelir.' }
    ],
    words: [
      { ar: 'كَتَبَ', tl: 'ketebe', tr: 'yazdı', en: 'wrote' },
      { ar: 'ذَهَبَ', tl: 'zehebe', tr: 'gitti', en: 'went' },
      { ar: 'جَلَسَ', tl: 'celese', tr: 'oturdu', en: 'sat' },
      { ar: 'شَرِبَ', tl: 'şeribe', tr: 'içti', en: 'drank' },
      { ar: 'فَهِمَ', tl: 'fehime', tr: 'anladı', en: 'understood' },
      { ar: 'سَكَنَ', tl: 'sekene', tr: 'oturdu, ikamet etti', en: 'lived, resided' },
      { ar: 'وَصَلَ', tl: 'vasale', tr: 'vardı, ulaştı', en: 'arrived' },
      { ar: 'نَجَحَ', tl: 'necehe', tr: 'başardı, geçti', en: 'succeeded, passed' },
      { ar: 'سَافَرَ', tl: 'sâfera', tr: 'yolculuk etti', en: 'travelled' },
      { ar: 'وَاجِب', tl: 'vâcib', tr: 'ödev', en: 'homework' }
    ],
    acts: [
      { type: 'flash', title: 'Fiil kartları', desc: 'Dersin fiillerini kartlarla tekrar et.', glyph: 'كَتَبَ', items: null },
      {
        type: 'match', title: 'Fiil ve şahıs', desc: 'Çekimli fiili anlamıyla eşleştir.', glyph: 'ـتُ',
        items: [['كَتَبْتُ', 'yazdım'], ['كَتَبْنَا', 'yazdık'], ['كَتَبُوا', 'yazdılar'], ['كَتَبْتُمْ', 'yazdınız'], ['كَتَبَتْ', 'o (kadın) yazdı'], ['كَتَبْنَ', '(kadınlar) yazdı']]
      },
      {
        type: 'mc', title: 'Doğru çekim', desc: 'Zamire uyan fiili seç.', glyph: 'نَا',
        items: [
          { q: '{{نَحْنُ}} + {{ذَهَبَ}}', options: ['ذَهَبْنَا', 'ذَهَبْنَ', 'ذَهَبُوا', 'ذَهَبْتُ'], a: 'ذَهَبْنَا' },
          { q: '{{أَنْتُمْ}} + {{فَهِمَ}}', options: ['فَهِمْتُمْ', 'فَهِمُوا', 'فَهِمْتُنَّ', 'فَهِمْنَا'], a: 'فَهِمْتُمْ' },
          { q: '{{هُنَّ}} + {{جَلَسَ}}', options: ['جَلَسْنَ', 'جَلَسْنَا', 'جَلَسُوا', 'جَلَسَتْ'], a: 'جَلَسْنَ' },
          { q: '{{أَنْتِ}} + {{شَرِبَ}}', options: ['شَرِبْتِ', 'شَرِبْتَ', 'شَرِبَتْ', 'شَرِبْتُ'], a: 'شَرِبْتِ' },
          { q: '"Öğrenciler vardı." hangisidir?', options: ['وَصَلَ الطُّلَّابُ', 'وَصَلُوا الطُّلَّابُ', 'وَصَلْنَ الطُّلَّابُ', 'وَصَلَتِ الطُّلَّابُ'], a: 'وَصَلَ الطُّلَّابُ', why: 'Fiil önce gelince tekil kalır; özne erkek.' },
          { q: '{{سَافَرُوا}} ne demektir?', options: ['yolculuk ettiler', 'yolculuk ettik', 'yolculuk ettiniz', 'yolculuk etti'], a: 'yolculuk ettiler' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Cümleye uyan çekimi seç.', glyph: '___',
        items: [
          { s: 'أَمْسِ ___ إِلَى الْمَكْتَبَةِ', tr: 'Dün kütüphaneye gittik.', hint: 'Dün kütüphaneye gittik.', options: ['ذَهَبْنَا', 'ذَهَبُوا', 'ذَهَبْتُ'], a: 'ذَهَبْنَا' },
          { s: 'الْبَنَاتُ ___ الرِّسَالَةَ', tr: 'Kızlar mektubu yazdı.', hint: 'Kızlar mektubu yazdı.', options: ['كَتَبْنَ', 'كَتَبُوا', 'كَتَبَتْ'], a: 'كَتَبْنَ', why: 'Özne önce ve kadın çoğul: {{ـْنَ}}.' },
          { s: 'هَلْ ___ الدَّرْسَ يَا أَحْمَدُ؟', tr: 'Dersi anladın mı Ahmed?', hint: 'Dersi anladın mı Ahmed?', options: ['فَهِمْتَ', 'فَهِمْتِ', 'فَهِمَ'], a: 'فَهِمْتَ' },
          { s: '___ الْمُعَلِّمُونَ إِلَى الْفَصْلِ', tr: 'Öğretmenler sınıfa girdi.', hint: 'Öğretmenler sınıfa girdi.', options: ['دَخَلَ', 'دَخَلُوا', 'دَخَلْنَ'], a: 'دَخَلَ', why: 'Fiil önce: tekil.' },
          { s: 'فَاطِمَةُ ___ الشَّايَ', tr: 'Fatıma çayı içti.', hint: 'Fatıma çayı içti.', options: ['شَرِبَتْ', 'شَرِبْتِ', 'شَرِبَ'], a: 'شَرِبَتْ' }
        ]
      },
      LISTEN,
      {
        type: 'test', title: 'Geçmiş zaman testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '"Yazdınız (kadınlar)" hangisidir?', options: ['كَتَبْتُنَّ', 'كَتَبْتُمْ', 'كَتَبْنَ', 'كَتَبْتُمَا'], a: 'كَتَبْتُنَّ' },
          { t: 'tf', s: 'كَتَبُوا kelimesinin sonundaki elif okunur.', a: false, why: 'Bu elif yalnızca yazılır, okunmaz.' },
          { t: 'tf', s: 'ذَهَبَ الطُّلَّابُ doğru bir cümledir.', a: true },
          { t: 'order', w: ['ذَهَبْنَا', 'إِلَى', 'الْبَيْتِ'], tr: 'Eve gittik.' },
          { t: 'order', w: ['نَجَحَتِ', 'الْبِنْتُ', 'فِي', 'الِامْتِحَانِ'], tr: 'Kız sınavı geçti.' },
          { q: '{{جَلَسْتُ}} kimdir?', options: ['ben', 'sen (erkek)', 'o (kadın)', 'biz'], a: 'ben' },
          { t: 'fill', s: 'أَيْنَ ___ يَا أَوْلَادُ؟', tr: 'Neredeydiniz (oturdunuz) çocuklar?', hint: 'Siz (erkekler)', options: ['جَلَسْتُمْ', 'جَلَسُوا', 'جَلَسْنَا'], a: 'جَلَسْتُمْ' },
          { q: '{{وَصَلَتَا}} ne demektir?', options: ['(iki kadın) vardı', 'vardınız', 'vardık', '(kadınlar) vardı'], a: '(iki kadın) vardı' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 23. Muzari çekimi */
  {
    id: 'muzari-cekimi', n: 23, level: 'Temel', glyph: 'ي', ar: 'الْفِعْلُ الْمُضَارِعُ', name: 'Şimdiki Zaman Çekimi',
    desc: 'Muzari fiilin bütün şahıslarla çekimi: {{نَكْتُبُ}}, {{تَكْتُبُونَ}}, {{يَكْتُبَانِ}}, {{يَكْتُبْنَ}}.',
    long: 'Şimdiki ve geniş zaman (muzari) fiilin bütün şahıslarla çekimi: baştaki harfler, sondaki ekler ve aynı görünen biçimleri bağlamdan ayırmak.',
    tags: 'muzari şimdiki zaman geniş zaman çekim yektubu nektubu tektubune yektubani şahıs present tense',
    readMins: 12,
    intro: 'Mazide ekler sonda idi. Muzaride ise önce fiilin <b>başına</b> bir harf gelir ({{أ، ن، ت، ي}}), çoğul ve ikil için de <b>sona</b> ek eklenir. Bu derste tablonun tamamını görecek ve aynı yazılan biçimleri ayırmayı öğreneceksin.',
    lesson: [
      {
        h: 'Muzarinin bütün şahısları',
        p: ['Baştaki harf şahsı gösterir: {{أَ}} ben, {{نَ}} biz, {{تَ}} sen ve o (kadın), {{يَ}} o (erkek) ve onlar. İkil {{ـَانِ}}, eril çoğul {{ـُونَ}}, kadın çoğul {{ـْنَ}} ile biter.'],
        table: {
          cols: ['Zamir', 'Fiil', 'Okunuş', 'Anlam'],
          rows: [
            ['أَنَا', 'أَكْتُبُ', 'ektubu', 'yazıyorum'],
            ['نَحْنُ', 'نَكْتُبُ', 'nektubu', 'yazıyoruz'],
            ['أَنْتَ', 'تَكْتُبُ', 'tektubu', 'yazıyorsun (erkek)'],
            ['أَنْتِ', 'تَكْتُبِينَ', 'tektubîne', 'yazıyorsun (kadın)'],
            ['أَنْتُمَا', 'تَكْتُبَانِ', 'tektubâni', 'ikiniz yazıyorsunuz'],
            ['أَنْتُمْ', 'تَكْتُبُونَ', 'tektubûne', 'yazıyorsunuz (erkekler)'],
            ['أَنْتُنَّ', 'تَكْتُبْنَ', 'tektubne', 'yazıyorsunuz (kadınlar)'],
            ['هُوَ', 'يَكْتُبُ', 'yektubu', 'yazıyor (erkek)'],
            ['هِيَ', 'تَكْتُبُ', 'tektubu', 'yazıyor (kadın)'],
            ['هُمَا', 'يَكْتُبَانِ / تَكْتُبَانِ', 'yektubâni / tektubâni', 'ikisi yazıyor (erkek / kadın)'],
            ['هُمْ', 'يَكْتُبُونَ', 'yektubûne', 'yazıyorlar (erkekler)'],
            ['هُنَّ', 'يَكْتُبْنَ', 'yektubne', 'yazıyorlar (kadınlar)']
          ]
        },
        tips: ['Muzari hem şimdiki hem geniş zamandır: {{أَكْتُبُ}} "yazıyorum" ya da "yazarım". Hangisi olduğunu bağlam söyler.']
      },
      {
        h: 'Aynı görünen biçimler',
        p: [
          '{{تَكْتُبُ}} iki anlama gelir: "sen (erkek) yazıyorsun" ve "o (kadın) yazıyor". Hangisi olduğunu zamir ya da özne gösterir: {{أَنْتَ تَكْتُبُ}}, {{فَاطِمَةُ تَكْتُبُ}}.',
          '{{تَكْتُبْنَ}} "siz kadınlar" ile {{يَكْتُبْنَ}} "onlar (kadınlar)" yalnızca baş harfle ayrılır.'
        ],
        ex: [
          { ar: 'أَنْتَ تَدْرُسُ وَهِيَ تَعْمَلُ', tl: 'ente tedrusu ve hiye ta‘melu', tr: 'Sen ders çalışıyorsun, o (kadın) çalışıyor.', en: 'You study and she works.' },
          { ar: 'مَاذَا تَشْرَبِينَ يَا سَلْمَى؟', tl: 'mâzâ teşrabîne yâ Selmâ?', tr: 'Ne içiyorsun Selma?', en: 'What are you drinking, Salma?' },
          { ar: 'الْأَوْلَادُ يَلْعَبُونَ فِي الْحَدِيقَةِ', tl: "el-evlâdu yel‘abûne fi'l-hadîka", tr: 'Çocuklar bahçede oynuyor.', en: 'The children are playing in the garden.' },
          { ar: 'نَحْنُ نَسْكُنُ فِي إِسْطَنْبُولَ', tl: 'nahnu neskunu fî İstanbûl', tr: 'İstanbul\'da oturuyoruz.', en: 'We live in Istanbul.' }
        ]
      },
      {
        h: 'Ortadaki hareke fiile göre değişir',
        p: ['Muzaride kökün ikinci harfinin harekesi her fiilde aynı değildir: {{يَكْتُبُ}} (u), {{يَجْلِسُ}} (i), {{يَفْتَحُ}} (a). Bu harekeyi fiille birlikte ezberle; ekler ise hep aynıdır.'],
        table: {
          cols: ['Mazi', 'Muzari (o)', 'biz', 'onlar (erkek)', 'sen (kadın)'],
          rows: [
            ['جَلَسَ', 'يَجْلِسُ', 'نَجْلِسُ', 'يَجْلِسُونَ', 'تَجْلِسِينَ'],
            ['فَتَحَ', 'يَفْتَحُ', 'نَفْتَحُ', 'يَفْتَحُونَ', 'تَفْتَحِينَ'],
            ['شَرِبَ', 'يَشْرَبُ', 'نَشْرَبُ', 'يَشْرَبُونَ', 'تَشْرَبِينَ'],
            ['سَافَرَ', 'يُسَافِرُ', 'نُسَافِرُ', 'يُسَافِرُونَ', 'تُسَافِرِينَ']
          ]
        },
        tips: ['{{سَافَرَ}} gibi dört harfli fiillerde baştaki harf <b>ötreli</b> okunur: {{يُسَافِرُ}}, {{نُسَافِرُ}}.']
      },
      {
        h: 'Fiil önce gelince yine tekil',
        p: ['Mazideki kural muzaride de geçerli: fiil önce gelirse tekil kalır ve yalnızca cinsiyete uyar. {{يَدْرُسُ الطُّلَّابُ}} "Öğrenciler ders çalışıyor.", {{تَدْرُسُ الطَّالِبَاتُ}} "Kız öğrenciler ders çalışıyor."'],
        ex: [
          { ar: 'يَعْمَلُ الْمُهَنْدِسُونَ فِي الشَّرِكَةِ', tl: "ya‘melu'l-muhendisûne fi'ş-şirke", tr: 'Mühendisler şirkette çalışıyor.', en: 'The engineers work at the company.' },
          { ar: 'الْمُهَنْدِسُونَ يَعْمَلُونَ فِي الشَّرِكَةِ', tl: "el-muhendisûne ya‘melûne fi'ş-şirke", tr: 'Mühendisler şirkette çalışıyor.', en: 'The engineers work at the company.' }
        ]
      }
    ],
    keys: [
      'Baş harf şahsı gösterir: {{أَ}} ben, {{نَ}} biz, {{تَ}} sen / o (kadın), {{يَ}} o (erkek).',
      'Son ekler: {{ـِينَ}} sen (kadın), {{ـَانِ}} ikil, {{ـُونَ}} eril çoğul, {{ـْنَ}} kadın çoğul.',
      'Ortadaki hareke fiile göre değişir ({{يَكْتُبُ، يَجْلِسُ، يَفْتَحُ}}); fiille birlikte ezberle.',
      'Fiil önce gelirse tekil kalır: {{يَدْرُسُ الطُّلَّابُ}}.'
    ],
    mistakes: [
      { bad: 'أَنْتِ تَكْتُبُ', good: 'أَنْتِ تَكْتُبِينَ', why: 'Kadına "sen" derken sona {{ـِينَ}} gelir.' },
      { bad: 'هُمْ تَكْتُبُونَ', good: 'هُمْ يَكْتُبُونَ', why: '"Onlar" {{يَـ}} ile başlar; {{تَكْتُبُونَ}} "siz" demektir.' },
      { bad: 'يَلْعَبُونَ الْأَوْلَادُ', good: 'يَلْعَبُ الْأَوْلَادُ', why: 'Fiil önce gelince tekil kalır.' }
    ],
    words: [
      { ar: 'يَكْتُبُ', tl: 'yektubu', tr: 'yazar, yazıyor', en: 'writes' },
      { ar: 'يَدْرُسُ', tl: 'yedrusu', tr: 'ders çalışır', en: 'studies' },
      { ar: 'يَعْمَلُ', tl: "ya‘melu", tr: 'çalışır', en: 'works' },
      { ar: 'يَلْعَبُ', tl: "yel‘abu", tr: 'oynar', en: 'plays' },
      { ar: 'يَسْكُنُ', tl: 'yeskunu', tr: 'oturur, ikamet eder', en: 'lives' },
      { ar: 'يَجْلِسُ', tl: 'yeclisu', tr: 'oturur', en: 'sits' },
      { ar: 'يَفْتَحُ', tl: 'yeftehu', tr: 'açar', en: 'opens' },
      { ar: 'يَشْرَبُ', tl: 'yeşrabu', tr: 'içer', en: 'drinks' },
      { ar: 'يُسَافِرُ', tl: 'yusâfiru', tr: 'yolculuk eder', en: 'travels' },
      { ar: 'شَرِكَة', tl: 'şirke', tr: 'şirket', en: 'company' }
    ],
    acts: [
      { type: 'flash', title: 'Fiil kartları', desc: 'Muzari fiilleri kartlarla tekrar et.', glyph: 'يَكْتُبُ', items: null },
      {
        type: 'match', title: 'Fiil ve şahıs', desc: 'Çekimli fiili anlamıyla eşleştir.', glyph: 'نَـ',
        items: [['أَكْتُبُ', 'yazıyorum'], ['نَكْتُبُ', 'yazıyoruz'], ['تَكْتُبِينَ', 'yazıyorsun (kadın)'], ['يَكْتُبُونَ', 'yazıyorlar'], ['تَكْتُبُونَ', 'yazıyorsunuz'], ['يَكْتُبَانِ', 'ikisi yazıyor']]
      },
      {
        type: 'mc', title: 'Doğru çekim', desc: 'Zamire uyan fiili seç.', glyph: 'تَـ',
        items: [
          { q: '{{نَحْنُ}} + {{يَدْرُسُ}}', options: ['نَدْرُسُ', 'يَدْرُسُونَ', 'تَدْرُسُ', 'أَدْرُسُ'], a: 'نَدْرُسُ' },
          { q: '{{أَنْتِ}} + {{يَعْمَلُ}}', options: ['تَعْمَلِينَ', 'تَعْمَلُ', 'يَعْمَلْنَ', 'تَعْمَلْنَ'], a: 'تَعْمَلِينَ' },
          { q: '{{هُمْ}} + {{يَلْعَبُ}}', options: ['يَلْعَبُونَ', 'تَلْعَبُونَ', 'يَلْعَبْنَ', 'نَلْعَبُ'], a: 'يَلْعَبُونَ' },
          { q: '{{هُنَّ}} + {{يَشْرَبُ}}', options: ['يَشْرَبْنَ', 'تَشْرَبْنَ', 'يَشْرَبُونَ', 'تَشْرَبِينَ'], a: 'يَشْرَبْنَ' },
          { q: '{{تَكْتُبُ}} hangi iki şahıs için kullanılır?', options: ['sen (erkek) ve o (kadın)', 'ben ve biz', 'o (erkek) ve onlar', 'sen (kadın) ve siz'], a: 'sen (erkek) ve o (kadın)' },
          { q: '{{نُسَافِرُ}} ne demektir?', options: ['yolculuk ediyoruz', 'yolculuk ediyorum', 'yolculuk ediyorlar', 'yolculuk ettik'], a: 'yolculuk ediyoruz' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Cümleye uyan çekimi seç.', glyph: '___',
        items: [
          { s: 'الْأَوْلَادُ ___ فِي الْحَدِيقَةِ', tr: 'Çocuklar bahçede oynuyor.', hint: 'Çocuklar bahçede oynuyor.', options: ['يَلْعَبُونَ', 'يَلْعَبُ', 'تَلْعَبُونَ'], a: 'يَلْعَبُونَ', why: 'Özne önce: fiil sayıca uyar.' },
          { s: 'مَاذَا ___ يَا سَلْمَى؟', tr: 'Ne içiyorsun Selma?', hint: 'Ne içiyorsun Selma?', options: ['تَشْرَبِينَ', 'تَشْرَبُ', 'يَشْرَبُ'], a: 'تَشْرَبِينَ' },
          { s: 'أَيْنَ ___ يَا أَصْدِقَائِي؟', tr: 'Nerede oturuyorsunuz arkadaşlarım?', hint: 'Siz (erkekler)', options: ['تَسْكُنُونَ', 'يَسْكُنُونَ', 'نَسْكُنُ'], a: 'تَسْكُنُونَ' },
          { s: '___ الطُّلَّابُ لِلِامْتِحَانِ', tr: 'Öğrenciler sınava çalışıyor.', hint: 'Öğrenciler sınava çalışıyor.', options: ['يَدْرُسُ', 'يَدْرُسُونَ', 'تَدْرُسُ'], a: 'يَدْرُسُ', why: 'Fiil önce: tekil.' },
          { s: 'أَنَا ___ الْبَابَ', tr: 'Kapıyı açıyorum.', hint: 'Kapıyı açıyorum.', options: ['أَفْتَحُ', 'نَفْتَحُ', 'يَفْتَحُ'], a: 'أَفْتَحُ' }
        ]
      },
      LISTEN,
      {
        type: 'test', title: 'Şimdiki zaman testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '"Yazıyorsunuz (kadınlar)" hangisidir?', options: ['تَكْتُبْنَ', 'يَكْتُبْنَ', 'تَكْتُبُونَ', 'تَكْتُبِينَ'], a: 'تَكْتُبْنَ' },
          { t: 'tf', s: 'أَكْتُبُ hem "yazıyorum" hem "yazarım" anlamına gelebilir.', a: true },
          { t: 'tf', s: 'هُمْ تَعْمَلُونَ doğru bir çekimdir.', a: false, why: '"Onlar" için {{يَعْمَلُونَ}}.' },
          { t: 'order', w: ['نَحْنُ', 'نَسْكُنُ', 'فِي', 'الْمَدِينَةِ'], tr: 'Şehirde oturuyoruz.' },
          { t: 'order', w: ['يَعْمَلُ', 'أَبِي', 'فِي', 'الشَّرِكَةِ'], tr: 'Babam şirkette çalışıyor.' },
          { q: '{{يَجْلِسَانِ}} kimdir?', options: ['o ikisi (erkek)', 'siz ikiniz', 'onlar (kadınlar)', 'biz'], a: 'o ikisi (erkek)' },
          { t: 'fill', s: 'مَرْيَمُ ___ الرِّسَالَةَ', tr: 'Meryem mektubu yazıyor.', hint: 'Meryem mektubu yazıyor.', options: ['تَكْتُبُ', 'يَكْتُبُ', 'تَكْتُبِينَ'], a: 'تَكْتُبُ' },
          { q: '{{سَافَرَ}} fiilinin muzarisi hangisidir?', options: ['يُسَافِرُ', 'يَسْفُرُ', 'يَسَافِرُ', 'سَيُسَافِرُ'], a: 'يُسَافِرُ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 24. Olumsuzluk */
  {
    id: 'olumsuzluk', n: 24, level: 'Temel', glyph: 'ل', ar: 'النَّفْيُ', name: 'Olumsuz Cümle',
    desc: 'Her zamanın olumsuzu: {{لَا يَكْتُبُ}}, {{مَا كَتَبَ}}, {{لَمْ يَكْتُبْ}}, {{لَنْ يَكْتُبَ}}, {{لَيْسَ}}.',
    long: 'Şimdiki, geçmiş ve gelecek zamanı olumsuz yapmak; لَمْ ve لَنْ sonrası fiilin sonunun nasıl değiştiği; isim cümlesinde لَيْسَ ve çekimi.',
    tags: 'olumsuz olumsuzluk la ma lem len leyse nefy negation değil yok yapmadım yapmayacağım',
    readMins: 12,
    intro: 'Arapçada olumsuzluk için tek bir ek yoktur; <b>zamana göre</b> farklı bir kelime kullanılır. Bu derste beş olumsuzluk kelimesini, hangisinin ne zaman geldiğini ve fiilin sonunda neyi değiştirdiğini öğreneceksin.',
    lesson: [
      {
        h: 'Beş olumsuzluk kelimesi',
        table: {
          cols: ['Kelime', 'Ne zaman?', 'Örnek', 'Anlam'],
          rows: [
            ['لَا', 'şimdiki / geniş zaman', 'لَا أَكْتُبُ', 'yazmıyorum, yazmam'],
            ['مَا', 'geçmiş (mazi ile)', 'مَا كَتَبْتُ', 'yazmadım'],
            ['لَمْ', 'geçmiş (muzari ile)', 'لَمْ أَكْتُبْ', 'yazmadım'],
            ['لَنْ', 'gelecek', 'لَنْ أَكْتُبَ', 'yazmayacağım'],
            ['لَيْسَ', 'isim cümlesi', 'لَيْسَ الْبَيْتُ كَبِيرًا', 'ev büyük değil']
          ]
        },
        p2: ['{{مَا كَتَبْتُ}} ile {{لَمْ أَكْتُبْ}} aynı anlamdadır. Yazı dilinde ve haberlerde {{لَمْ}} daha sık kullanılır.']
      },
      {
        h: 'لَمْ ve لَنْ fiilin sonunu değiştirir',
        p: [
          '{{لَمْ}}\'den sonra muzarinin sonu <b>sakin</b> olur: {{يَكْتُبُ}} → {{لَمْ يَكْتُبْ}}. Ekli biçimlerde sondaki {{ن}} düşer: {{يَكْتُبُونَ}} → {{لَمْ يَكْتُبُوا}}, {{تَكْتُبِينَ}} → {{لَمْ تَكْتُبِي}}.',
          '{{لَنْ}}\'den sonra sonu <b>üstünlü</b> olur: {{لَنْ يَكْتُبَ}}. Ekli biçimlerde yine {{ن}} düşer: {{لَنْ يَكْتُبُوا}}.',
          '{{لَا}} ise fiile dokunmaz: {{لَا يَكْتُبُونَ}}.'
        ],
        table: {
          cols: ['Şahıs', 'Olumlu', 'لَا', 'لَمْ', 'لَنْ'],
          rows: [
            ['هُوَ', 'يَكْتُبُ', 'لَا يَكْتُبُ', 'لَمْ يَكْتُبْ', 'لَنْ يَكْتُبَ'],
            ['أَنْتِ', 'تَكْتُبِينَ', 'لَا تَكْتُبِينَ', 'لَمْ تَكْتُبِي', 'لَنْ تَكْتُبِي'],
            ['هُمْ', 'يَكْتُبُونَ', 'لَا يَكْتُبُونَ', 'لَمْ يَكْتُبُوا', 'لَنْ يَكْتُبُوا'],
            ['هُنَّ', 'يَكْتُبْنَ', 'لَا يَكْتُبْنَ', 'لَمْ يَكْتُبْنَ', 'لَنْ يَكْتُبْنَ']
          ]
        },
        tips: ['Kadın çoğulun {{ن}}\'si ({{يَكْتُبْنَ}}) ek değil zamirdir; hiçbir zaman düşmez.']
      },
      {
        h: 'İsim cümlesinde لَيْسَ',
        p: [
          '{{لَيْسَ}} "değil" demektir ve fiil gibi çekilir. Arkasındaki haber (yüklem) <b>üstünlü</b> olur: {{الْجَوُّ بَارِدٌ}} → {{لَيْسَ الْجَوُّ بَارِدًا}}.',
          'Haberin başına {{بِـ}} da gelebilir, o zaman esreli olur: {{لَسْتُ بِطَبِيبٍ}} "Doktor değilim."'
        ],
        table: {
          cols: ['Zamir', 'لَيْسَ', 'Örnek'],
          rows: [
            ['أَنَا', 'لَسْتُ', 'لَسْتُ طَالِبًا'],
            ['نَحْنُ', 'لَسْنَا', 'لَسْنَا مُتْعَبِينَ'],
            ['أَنْتَ / أَنْتِ', 'لَسْتَ / لَسْتِ', 'لَسْتِ وَحْدَكِ'],
            ['أَنْتُمْ', 'لَسْتُمْ', 'لَسْتُمْ فِي الْبَيْتِ'],
            ['هُوَ / هِيَ', 'لَيْسَ / لَيْسَتْ', 'لَيْسَتِ الْغُرْفَةُ نَظِيفَةً'],
            ['هُمْ / هُنَّ', 'لَيْسُوا / لَسْنَ', 'لَيْسُوا هُنَا']
          ]
        },
        tips: ['Haber bir yer ifadesiyse ({{فِي الْبَيْتِ}}, {{هُنَا}}) üstün almaz; olduğu gibi kalır.']
      },
      {
        h: 'Cümlede kullanım',
        ex: [
          { ar: 'لَا أَشْرَبُ الْقَهْوَةَ', tl: "lâ eşrabu'l-kahve", tr: 'Kahve içmem.', en: "I don't drink coffee." },
          { ar: 'لَمْ يَحْضُرِ الْمُعَلِّمُ الْيَوْمَ', tl: "lem yahduri'l-mu‘allimu'l-yevm", tr: 'Öğretmen bugün gelmedi.', en: "The teacher didn't come today." },
          { ar: 'لَنْ نُسَافِرَ هَذَا الصَّيْفَ', tl: "len nusâfira hâze's-sayf", tr: 'Bu yaz yolculuğa çıkmayacağız.', en: "We won't travel this summer." },
          { ar: 'مَا فَهِمْتُ السُّؤَالَ', tl: "mâ fehimtu's-su'âl", tr: 'Soruyu anlamadım.', en: "I didn't understand the question." },
          { ar: 'لَيْسَ عِنْدِي وَقْتٌ', tl: "leyse ‘indî vaktun", tr: 'Vaktim yok.', en: "I don't have time." }
        ],
        tips: ['{{لَمْ يَحْضُرْ}} sonra {{الـ}} gelince sakin harf esre alır: {{لَمْ يَحْضُرِ الْمُعَلِّمُ}}. Bu yalnızca okumayı kolaylaştırır.']
      }
    ],
    keys: [
      '{{لَا}} şimdiki / geniş, {{مَا}} + mazi ve {{لَمْ}} + muzari geçmiş, {{لَنْ}} gelecek, {{لَيْسَ}} isim cümlesi.',
      '{{لَمْ}} fiilin sonunu sakin yapar ({{لَمْ يَكْتُبْ}}), {{لَنْ}} üstünlü yapar ({{لَنْ يَكْتُبَ}}).',
      'Ekli biçimlerde {{ن}} düşer: {{لَمْ يَكْتُبُوا}}, {{لَنْ تَكْتُبِي}}.',
      '{{لَيْسَ}} çekilir ({{لَسْتُ، لَيْسَتْ، لَيْسُوا}}) ve haberi üstünlü yapar: {{لَيْسَ الْجَوُّ بَارِدًا}}.'
    ],
    mistakes: [
      { bad: 'لَمْ كَتَبْتُ', good: 'لَمْ أَكْتُبْ / مَا كَتَبْتُ', why: '{{لَمْ}} muzari ile, {{مَا}} mazi ile kullanılır.' },
      { bad: 'لَنْ يَذْهَبُونَ', good: 'لَنْ يَذْهَبُوا', why: '{{لَنْ}}\'den sonra {{ن}} düşer.' },
      { bad: 'لَيْسَ الْجَوُّ بَارِدٌ', good: 'لَيْسَ الْجَوُّ بَارِدًا', why: '{{لَيْسَ}}\'in haberi üstünlüdür.' },
      { bad: 'لَا أَكْتُبُ غَدًا', good: 'لَنْ أَكْتُبَ غَدًا', why: 'Gelecek için {{لَنْ}}.' }
    ],
    words: [
      { ar: 'لَا', tl: 'lâ', tr: 'değil (şimdiki / geniş zaman)', en: 'not (present)' },
      { ar: 'مَا', tl: 'mâ', tr: 'değil (mazi ile)', en: 'not (with past)' },
      { ar: 'لَمْ', tl: 'lem', tr: 'değil (geçmiş, muzari ile)', en: 'did not' },
      { ar: 'لَنْ', tl: 'len', tr: 'değil (gelecek)', en: 'will not' },
      { ar: 'لَيْسَ', tl: 'leyse', tr: 'değil (isim cümlesi)', en: 'is not' },
      { ar: 'حَضَرَ', tl: 'hadara', tr: 'geldi, hazır bulundu', en: 'attended, came' },
      { ar: 'أَمْس', tl: 'ems', tr: 'dün', en: 'yesterday' },
      { ar: 'غَدًا', tl: 'gaden', tr: 'yarın', en: 'tomorrow' },
      { ar: 'أَبَدًا', tl: 'ebeden', tr: 'asla', en: 'never' },
      { ar: 'وَحْد', tl: 'vahd', tr: 'yalnız (وَحْدَكَ: yalnız başına)', en: 'alone' }
    ],
    acts: [
      { type: 'flash', title: 'Olumsuzluk kartları', desc: 'Olumsuzluk kelimelerini ve zaman kelimelerini tekrar et.', glyph: 'لَا', items: null },
      {
        type: 'match', title: 'Olumsuz ve anlamı', desc: 'Olumsuz fiili anlamıyla eşleştir.', glyph: 'لَمْ',
        items: [['لَا أَكْتُبُ', 'yazmıyorum'], ['لَمْ أَكْتُبْ', 'yazmadım'], ['لَنْ أَكْتُبَ', 'yazmayacağım'], ['لَسْتُ كَاتِبًا', 'yazar değilim'], ['لَمْ يَكْتُبُوا', 'yazmadılar'], ['لَنْ نَكْتُبَ', 'yazmayacağız']]
      },
      {
        type: 'mc', title: 'Hangi olumsuzluk?', desc: 'Zamana uyan kelimeyi seç.', glyph: 'لَنْ',
        items: [
          { q: '"Yarın gitmeyeceğim." {{___ أَذْهَبَ غَدًا}}', options: ['لَنْ', 'لَمْ', 'لَا', 'مَا'], a: 'لَنْ' },
          { q: '"Dün gitmedim." {{___ أَذْهَبْ أَمْسِ}}', options: ['لَمْ', 'لَنْ', 'لَا', 'لَيْسَ'], a: 'لَمْ' },
          { q: '"Soruyu anlamadım." {{___ فَهِمْتُ السُّؤَالَ}}', options: ['مَا', 'لَمْ', 'لَنْ', 'لَا'], a: 'مَا', why: 'Fiil mazi: {{مَا}}.' },
          { q: '"Ben öğretmen değilim." hangisidir?', options: ['لَسْتُ مُعَلِّمًا', 'لَيْسَ مُعَلِّمٌ', 'لَا أَنَا مُعَلِّمٌ', 'لَمْ أَكُنْ مُعَلِّمٌ'], a: 'لَسْتُ مُعَلِّمًا' },
          { q: '{{لَمْ}}\'den sonra {{يَذْهَبُونَ}} nasıl olur?', options: ['يَذْهَبُوا', 'يَذْهَبُونَ', 'يَذْهَبُونْ', 'ذَهَبُوا'], a: 'يَذْهَبُوا' },
          { q: '"Kahve içmem." hangisidir?', options: ['لَا أَشْرَبُ الْقَهْوَةَ', 'لَمْ أَشْرَبُ الْقَهْوَةَ', 'لَنْ أَشْرَبُ الْقَهْوَةَ', 'لَيْسَ أَشْرَبُ الْقَهْوَةَ'], a: 'لَا أَشْرَبُ الْقَهْوَةَ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Doğru biçimi seç.', glyph: '___',
        items: [
          { s: 'لَيْسَ الْبَيْتُ ___', tr: 'Ev büyük değil.', hint: 'Ev büyük değil.', options: ['كَبِيرًا', 'كَبِيرٌ', 'كَبِيرٍ'], a: 'كَبِيرًا' },
          { s: 'لَنْ ___ هَذَا الصَّيْفَ', tr: 'Bu yaz yolculuk etmeyeceğiz.', hint: 'Bu yaz yolculuk etmeyeceğiz.', options: ['نُسَافِرَ', 'نُسَافِرُ', 'نُسَافِرْ'], a: 'نُسَافِرَ' },
          { s: 'لَمْ ___ الطُّلَّابُ الْوَاجِبَ', tr: 'Öğrenciler ödevi yazmadı.', hint: 'Fiil önce, tekil.', options: ['يَكْتُبِ', 'يَكْتُبُوا', 'يَكْتُبُونَ'], a: 'يَكْتُبِ', why: 'Fiil önce gelince tekil; sakin harf {{الـ}}\'den önce esre alır.' },
          { s: '___ عِنْدِي وَقْتٌ', tr: 'Vaktim yok.', hint: 'Vaktim yok.', options: ['لَيْسَ', 'لَا', 'لَمْ'], a: 'لَيْسَ' },
          { s: 'هِيَ ___ فِي الْبَيْتِ', tr: 'O (kadın) evde değil.', hint: 'O (kadın) evde değil.', options: ['لَيْسَتْ', 'لَيْسَ', 'لَسْتِ'], a: 'لَيْسَتْ' }
        ]
      },
      {
        type: 'test', title: 'Olumsuzluk testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '"Asla yalan söylemeyeceğim." {{___ أَكْذِبَ أَبَدًا}}', options: ['لَنْ', 'لَمْ', 'مَا', 'لَيْسَ'], a: 'لَنْ' },
          { t: 'tf', s: 'مَا كَتَبْتُ ile لَمْ أَكْتُبْ aynı anlamdadır.', a: true },
          { t: 'tf', s: 'لَيْسَ yalnızca fiil cümlesinde kullanılır.', a: false, why: '{{لَيْسَ}} isim cümlesini olumsuz yapar.' },
          { t: 'order', w: ['لَمْ', 'أَفْهَمِ', 'الدَّرْسَ'], tr: 'Dersi anlamadım.' },
          { t: 'order', w: ['لَسْنَا', 'مُتْعَبِينَ'], tr: 'Yorgun değiliz.' },
          { q: '{{لَنْ تَكْتُبِي}} kime söylenir?', options: ['bir kadına', 'bir erkeğe', 'bir gruba', 'konuşanın kendisine'], a: 'bir kadına' },
          { t: 'fill', s: 'هُمْ ___ هُنَا', tr: 'Onlar burada değil.', hint: 'Onlar burada değil.', options: ['لَيْسُوا', 'لَيْسَ', 'لَسْنَا'], a: 'لَيْسُوا' },
          { q: 'Hangisi yanlıştır?', options: ['لَنْ يَذْهَبُونَ', 'لَمْ يَذْهَبُوا', 'لَا يَذْهَبُونَ', 'مَا ذَهَبُوا'], a: 'لَنْ يَذْهَبُونَ', why: '{{لَنْ}}\'den sonra {{ن}} düşer: {{لَنْ يَذْهَبُوا}}.' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 25. Emir */
  {
    id: 'emir', n: 25, level: 'Temel', glyph: 'ا', ar: 'الْأَمْرُ وَالنَّهْيُ', name: 'Emir ve Yasaklama',
    desc: 'Emir kipi ve yasaklama: {{اُكْتُبْ}}, {{اِجْلِسِي}}, {{اِفْتَحُوا}}, {{لَا تَتَأَخَّرْ}}.',
    long: 'Muzariden emir yapmak; başa gelen elifin harekesi; kadına, ikiye ve gruba emir; لَا ile yasaklama; dört harfli fiillerde ve sık kullanılan düzensiz fiillerde emir.',
    tags: 'emir emir kipi yasaklama nehy uktub icles iftah la tef‘al yap yapma imperative command',
    readMins: 11,
    intro: 'Sınıfta, mutfakta, yolda: emir kipi her yerde. Bu derste {{اُكْتُبْ}} "yaz", {{اِجْلِسِي}} "otur (kadına)", {{لَا تَتَأَخَّرْ}} "geç kalma" gibi emir ve yasaklama cümlelerini <b>muzariden</b> nasıl yapacağını öğreneceksin.',
    lesson: [
      {
        h: 'Emir muzariden yapılır',
        p: [
          'Üç adım: 1) "sen" muzarisini al: {{تَكْتُبُ}}. 2) Baştaki {{تَـ}}\'yi at ve sonu sakin yap: {{كْتُبْ}}. 3) Kelime sakin harfle başladığı için başa elif ekle: {{اُكْتُبْ}}.',
          'Elifin harekesi ortadaki harfe bakar: ortası <b>ötre</b> ise {{اُ}} ({{اُكْتُبْ، اُدْخُلْ}}), değilse {{اِ}} ({{اِجْلِسْ، اِفْتَحْ، اِشْرَبْ}}).'
        ],
        table: {
          cols: ['Muzari', 'Emir', 'Okunuş', 'Anlam'],
          rows: [
            ['تَكْتُبُ', 'اُكْتُبْ', 'uktub', 'yaz'],
            ['تَدْخُلُ', 'اُدْخُلْ', 'udhul', 'gir'],
            ['تَجْلِسُ', 'اِجْلِسْ', 'iclis', 'otur'],
            ['تَفْتَحُ', 'اِفْتَحْ', 'iftah', 'aç'],
            ['تَسْمَعُ', 'اِسْمَعْ', 'isma‘', 'dinle'],
            ['تَشْرَبُ', 'اِشْرَبْ', 'işrab', 'iç']
          ]
        }
      },
      {
        h: 'Kadına, ikiye ve gruba emir',
        p: ['Muzarideki son ekler emirde de kalır, yalnızca {{ن}} düşer: {{تَكْتُبِينَ}} → {{اُكْتُبِي}}, {{تَكْتُبُونَ}} → {{اُكْتُبُوا}}.'],
        table: {
          cols: ['Kime?', 'Emir', 'Anlam'],
          rows: [
            ['bir erkeğe', 'اُكْتُبْ', 'yaz'],
            ['bir kadına', 'اُكْتُبِي', 'yaz'],
            ['iki kişiye', 'اُكْتُبَا', 'yazın'],
            ['erkeklere / karışık gruba', 'اُكْتُبُوا', 'yazın'],
            ['kadınlara', 'اُكْتُبْنَ', 'yazın']
          ]
        },
        ex: [
          { ar: 'اِجْلِسِي هُنَا يَا زَيْنَبُ', tl: 'iclisî hunâ yâ Zeyneb', tr: 'Buraya otur Zeyneb.', en: 'Sit here, Zaynab.' },
          { ar: 'اِفْتَحُوا الْكُتُبَ', tl: "iftehu'l-kutub", tr: 'Kitapları açın.', en: 'Open the books.' },
          { ar: 'اِسْمَعْ جَيِّدًا', tl: 'isma‘ ceyyiden', tr: 'İyi dinle.', en: 'Listen carefully.' }
        ]
      },
      {
        h: 'Yasaklama: لَا + muzari',
        p: ['"Yapma" demek için {{لَا}} + muzari kullanılır ve fiilin sonu emirdeki gibi sakin olur, ekli biçimlerde {{ن}} düşer. Buna nehy denir.'],
        table: {
          cols: ['Kime?', 'Yasaklama', 'Anlam'],
          rows: [
            ['bir erkeğe', 'لَا تَتَأَخَّرْ', 'geç kalma'],
            ['bir kadına', 'لَا تَتَأَخَّرِي', 'geç kalma'],
            ['gruba', 'لَا تَتَأَخَّرُوا', 'geç kalmayın']
          ]
        },
        tips: ['{{لَا تَكْتُبْ}} "yazma" (yasak) ile {{لَا تَكْتُبُ}} "yazmıyorsun" (bilgi) yalnızca son harekeyle ayrılır.'],
        ex: [
          { ar: 'لَا تَلْعَبُوا فِي الشَّارِعِ', tl: "lâ tel‘abû fi'ş-şâri‘", tr: 'Sokakta oynamayın.', en: "Don't play in the street." },
          { ar: 'لَا تَنْسَ الْمِفْتَاحَ', tl: "lâ tense'l-miftâh", tr: 'Anahtarı unutma.', en: "Don't forget the key." }
        ]
      },
      {
        h: 'Dört harfli ve düzensiz fiiller',
        p: [
          'Muzarisi ötreyle başlayan dört harfli fiillerde ({{تُسَافِرُ، تُرَتِّبُ}}) elif eklenmez, çünkü {{تُـ}} atılınca kelime harekeli harfle başlar: {{سَافِرْ}}, {{رَتِّبْ}}.',
          '{{أَفْعَلَ}} kalıbındaki fiillerde ise başa kesik hemzeli {{أَ}} gelir: {{تُرْسِلُ}} → {{أَرْسِلْ}} "gönder".',
          'Sık kullanılan birkaç fiilin emri kısadır; bunları olduğu gibi ezberle.'
        ],
        table: {
          cols: ['Fiil', 'Emir', 'Anlam'],
          rows: [
            ['قَالَ يَقُولُ', 'قُلْ', 'söyle'],
            ['أَكَلَ يَأْكُلُ', 'كُلْ', 'ye'],
            ['أَخَذَ يَأْخُذُ', 'خُذْ', 'al'],
            ['نَامَ يَنَامُ', 'نَمْ', 'uyu'],
            ['جَاءَ يَجِيءُ', 'تَعَالَ', 'gel'],
            ['سَافَرَ يُسَافِرُ', 'سَافِرْ', 'yolculuk et']
          ]
        }
      }
    ],
    keys: [
      'Emir: "sen" muzarisinden {{تَـ}} atılır, son sakin olur, gerekirse başa elif gelir: {{تَكْتُبُ}} → {{اُكْتُبْ}}.',
      'Elif: ortası ötreliyse {{اُ}}, değilse {{اِ}}.',
      'Kadına {{ـِي}}, gruba {{ـُوا}}: {{اِجْلِسِي}}, {{اِجْلِسُوا}}.',
      'Yasaklama: {{لَا}} + sonu sakin muzari: {{لَا تَتَأَخَّرْ}}.'
    ],
    mistakes: [
      { bad: 'اِكْتُبْ', good: 'اُكْتُبْ', why: 'Ortası ötreli ({{تَكْتُبُ}}) fiilde elif de ötreli okunur.' },
      { bad: 'اِجْلِسِينَ', good: 'اِجْلِسِي', why: 'Emirde sondaki {{ن}} düşer.' },
      { bad: 'لَا تَتَأَخَّرُ', good: 'لَا تَتَأَخَّرْ', why: 'Yasaklamada fiilin sonu sakindir.' }
    ],
    words: [
      { ar: 'اُكْتُبْ', tl: 'uktub', tr: 'yaz', en: 'write' },
      { ar: 'اِجْلِسْ', tl: 'iclis', tr: 'otur', en: 'sit' },
      { ar: 'اِفْتَحْ', tl: 'iftah', tr: 'aç', en: 'open' },
      { ar: 'اِسْمَعْ', tl: 'isma‘', tr: 'dinle', en: 'listen' },
      { ar: 'اُدْخُلْ', tl: 'udhul', tr: 'gir', en: 'enter' },
      { ar: 'قُلْ', tl: 'kul', tr: 'söyle', en: 'say' },
      { ar: 'خُذْ', tl: 'huz', tr: 'al', en: 'take' },
      { ar: 'تَعَالَ', tl: "te‘âle", tr: 'gel', en: 'come' },
      { ar: 'تَأَخَّرَ', tl: 'teahhara', tr: 'geç kaldı', en: 'was late' },
      { ar: 'نَسِيَ', tl: 'nesiye', tr: 'unuttu', en: 'forgot' }
    ],
    acts: [
      { type: 'flash', title: 'Emir kartları', desc: 'Sık kullanılan emirleri kartlarla öğren.', glyph: 'اُكْتُبْ', items: null },
      {
        type: 'match', title: 'Emir ve anlamı', desc: 'Emri anlamıyla eşleştir.', glyph: 'اِ',
        items: [['اُكْتُبْ', 'yaz'], ['اِجْلِسِي', 'otur (kadına)'], ['اِفْتَحُوا', 'açın'], ['قُلْ', 'söyle'], ['لَا تَنْسَ', 'unutma'], ['تَعَالَ', 'gel']]
      },
      {
        type: 'mc', title: 'Emri bul', desc: 'Muzariden doğru emri seç.', glyph: 'لَا',
        items: [
          { q: '{{تَدْخُلُ}} → emir', options: ['اُدْخُلْ', 'اِدْخُلْ', 'دَخَلَ', 'تَدْخُلْ'], a: 'اُدْخُلْ' },
          { q: '{{تَفْتَحُ}} → emir', options: ['اِفْتَحْ', 'اُفْتُحْ', 'فَتَحَ', 'اِفْتَحُ'], a: 'اِفْتَحْ' },
          { q: 'Bir kadına "dinle"', options: ['اِسْمَعِي', 'اِسْمَعْ', 'اِسْمَعِينَ', 'تَسْمَعِينَ'], a: 'اِسْمَعِي' },
          { q: 'Bir gruba "yazın"', options: ['اُكْتُبُوا', 'اُكْتُبُونَ', 'اُكْتُبْ', 'تَكْتُبُوا'], a: 'اُكْتُبُوا' },
          { q: '"Geç kalma." hangisidir?', options: ['لَا تَتَأَخَّرْ', 'لَا تَتَأَخَّرُ', 'لَمْ تَتَأَخَّرْ', 'لَنْ تَتَأَخَّرَ'], a: 'لَا تَتَأَخَّرْ' },
          { q: '{{تُسَافِرُ}} → emir', options: ['سَافِرْ', 'اِسْافِرْ', 'اُسَافِرْ', 'تُسَافِرْ'], a: 'سَافِرْ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Kime söylendiğine bakarak emri seç.', glyph: '___',
        items: [
          { s: '___ هُنَا يَا زَيْنَبُ', tr: 'Buraya otur Zeyneb.', hint: 'Bir kadına', options: ['اِجْلِسِي', 'اِجْلِسْ', 'اِجْلِسُوا'], a: 'اِجْلِسِي' },
          { s: '___ الْكُتُبَ يَا طُلَّابُ', tr: 'Kitapları açın öğrenciler.', hint: 'Gruba', options: ['اِفْتَحُوا', 'اِفْتَحْ', 'اِفْتَحِي'], a: 'اِفْتَحُوا' },
          { s: 'لَا ___ فِي الشَّارِعِ', tr: 'Sokakta oynamayın.', hint: 'Gruba yasak', options: ['تَلْعَبُوا', 'تَلْعَبُونَ', 'اِلْعَبُوا'], a: 'تَلْعَبُوا' },
          { s: '___ الْحَقَّ دَائِمًا', tr: 'Her zaman doğruyu söyle.', hint: 'Bir erkeğe', options: ['قُلْ', 'قُولْ', 'تَقُولُ'], a: 'قُلْ' },
          { s: 'لَا ___ الْمِفْتَاحَ يَا أَحْمَدُ', tr: 'Anahtarı unutma Ahmed.', hint: 'Bir erkeğe yasak', options: ['تَنْسَ', 'تَنْسَى', 'نَسِيتَ'], a: 'تَنْسَ', why: 'Sonu elifle biten fiilde yasaklamada elif düşer.' }
        ]
      },
      LISTEN,
      {
        type: 'test', title: 'Emir testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: 'Bir erkeğe "ye"', options: ['كُلْ', 'اُأْكُلْ', 'أَكَلَ', 'تَأْكُلْ'], a: 'كُلْ' },
          { t: 'tf', s: 'Emirde elifin harekesi ortadaki harfe göre belirlenir.', a: true },
          { t: 'tf', s: 'لَا تَكْتُبُ "yazma!" demektir.', a: false, why: 'Yasakta son sakin olur: {{لَا تَكْتُبْ}}. {{لَا تَكْتُبُ}} "yazmıyorsun".' },
          { t: 'order', w: ['اُكْتُبُوا', 'أَسْمَاءَكُمْ', 'هُنَا'], tr: 'İsimlerinizi buraya yazın.' },
          { t: 'order', w: ['لَا', 'تَتَأَخَّرِي', 'يَا', 'سَلْمَى'], tr: 'Geç kalma Selma.' },
          { q: '{{خُذْ}} ne demektir?', options: ['al', 'ver', 'yaz', 'gel'], a: 'al' },
          { t: 'fill', s: '___ الرِّسَالَةَ الْيَوْمَ', tr: 'Mektubu bugün gönder.', hint: 'تُرْسِلُ fiilinden', options: ['أَرْسِلْ', 'اِرْسِلْ', 'تُرْسِلْ'], a: 'أَرْسِلْ' },
          { q: 'İki kişiye "girin"', options: ['اُدْخُلَا', 'اُدْخُلُوا', 'اُدْخُلِي', 'اُدْخُلْنَ'], a: 'اُدْخُلَا' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 26. Çoğullar */
  {
    id: 'cogullar', n: 26, level: 'Temel', glyph: 'ج', ar: 'الْمُثَنَّى وَالْجَمْعُ', name: 'İkil ve Çoğullar',
    desc: 'İkil ({{كِتَابَانِ}}), düzenli çoğul ({{مُعَلِّمُونَ، مُعَلِّمَاتٌ}}) ve kırık çoğul ({{كُتُبٌ، بُيُوتٌ}}).',
    long: 'Arapçada tekil, ikil ve çoğul; eril ve dişil düzenli çoğul ekleri ve hâllere göre değişmeleri; en sık kırık çoğul kalıpları; cansız çoğulun dişil tekil gibi davranması.',
    tags: 'çoğul ikil müsenna cem cemi salim cemi müzekker cemi müennes kırık çoğul cemi teksir plural dual',
    readMins: 13,
    intro: 'Türkçede çoğul için tek ek var: <b>-ler, -lar</b>. Arapçada ise üç sayı vardır: tekil, <b>ikil</b> (tam iki) ve çoğul. Çoğul da iki türlüdür: sona ek alan <b>düzenli</b> çoğul ve kelimenin içi değişen <b>kırık</b> çoğul. Bu derste üçünü de öğreneceksin.',
    lesson: [
      {
        h: 'İkil: tam iki tane',
        p: [
          'İkil için sona {{ـَانِ}} eklenir: {{كِتَابٌ}} → {{كِتَابَانِ}} "iki kitap". Nesne olduğunda ve harf-i cerden sonra {{ـَيْنِ}} olur: {{قَرَأْتُ كِتَابَيْنِ}} "İki kitap okudum."',
          'ة ile biten kelimede ة, ت olur: {{سَيَّارَةٌ}} → {{سَيَّارَتَانِ}}.'
        ],
        ex: [
          { ar: 'عِنْدِي أَخَوَانِ', tl: "‘indî ehavâni", tr: 'İki erkek kardeşim var.', en: 'I have two brothers.' },
          { ar: 'فِي الْفَصْلِ طَالِبَتَانِ', tl: "fi'l-fasli tâlibetâni", tr: 'Sınıfta iki kız öğrenci var.', en: 'There are two female students in the class.' },
          { ar: 'رَأَيْتُ رَجُلَيْنِ', tl: 'raeytu raculeyni', tr: 'İki adam gördüm.', en: 'I saw two men.' }
        ],
        tips: ['İkilden sonra "iki" sayısını söylemeye gerek yoktur; {{كِتَابَانِ}} zaten "iki kitap" demektir.']
      },
      {
        h: 'Düzenli çoğul',
        p: [
          '<b>Eril düzenli çoğul</b> çoğunlukla insanları gösteren sıfat ve meslek adlarında kullanılır: {{مُعَلِّمٌ}} → {{مُعَلِّمُونَ}}. Nesne olunca ve harf-i cerden sonra {{ـِينَ}} olur: {{مَعَ الْمُعَلِّمِينَ}}.',
          '<b>Dişil düzenli çoğul</b> {{ـَاتٌ}} ile yapılır ve ة düşer: {{مُعَلِّمَةٌ}} → {{مُعَلِّمَاتٌ}}, {{سَيَّارَةٌ}} → {{سَيَّارَاتٌ}}.'
        ],
        table: {
          cols: ['Tekil', 'Eril çoğul (özne)', 'Eril çoğul (nesne / cer)', 'Dişil çoğul'],
          rows: [
            ['مُعَلِّمٌ', 'مُعَلِّمُونَ', 'مُعَلِّمِينَ', 'مُعَلِّمَاتٌ'],
            ['مُسْلِمٌ', 'مُسْلِمُونَ', 'مُسْلِمِينَ', 'مُسْلِمَاتٌ'],
            ['مُهَنْدِسٌ', 'مُهَنْدِسُونَ', 'مُهَنْدِسِينَ', 'مُهَنْدِسَاتٌ'],
            ['مُوَظَّفٌ', 'مُوَظَّفُونَ', 'مُوَظَّفِينَ', 'مُوَظَّفَاتٌ']
          ]
        }
      },
      {
        h: 'Kırık çoğul: kalıplar',
        p: ['Kelimelerin çoğu kırık çoğul alır: kök harfler aynı kalır, aralarındaki ünlüler değişir. Hangi kalıbı alacağı kelimeyle birlikte ezberlenir, ama birkaç kalıp çok sık karşına çıkar.'],
        table: {
          cols: ['Kalıp', 'Örnekler'],
          rows: [
            ['أَفْعَالٌ', 'قَلَمٌ → أَقْلَامٌ، وَلَدٌ → أَوْلَادٌ، يَوْمٌ → أَيَّامٌ'],
            ['فُعُولٌ', 'بَيْتٌ → بُيُوتٌ، دَرْسٌ → دُرُوسٌ، قَلْبٌ → قُلُوبٌ'],
            ['فُعُلٌ', 'كِتَابٌ → كُتُبٌ، مَدِينَةٌ → مُدُنٌ'],
            ['فِعَالٌ', 'رَجُلٌ → رِجَالٌ، جَبَلٌ → جِبَالٌ، كَبِيرٌ → كِبَارٌ'],
            ['فُعَلَاءُ', 'زَمِيلٌ → زُمَلَاءُ، وَزِيرٌ → وُزَرَاءُ، أَمِيرٌ → أُمَرَاءُ'],
            ['مَفَاعِلُ', 'مَدْرَسَةٌ → مَدَارِسُ، مَسْجِدٌ → مَسَاجِدُ، مَكْتَبٌ → مَكَاتِبُ'],
            ['فُعَّالٌ', 'طَالِبٌ → طُلَّابٌ، كَاتِبٌ → كُتَّابٌ']
          ]
        },
        tips: ['Türkçede bu çoğulları tanırsın: <b>evlat</b> ({{أَوْلَاد}}), <b>eyyam</b> ({{أَيَّام}}), <b>mesacid</b>, <b>ricâl</b>. Sözlükte bir kelimeye bakarken çoğulunu da öğren.']
      },
      {
        h: 'Cansız çoğul dişil tekil gibidir',
        p: ['İnsan olmayan varlıkların çoğulu cümlede <b>dişil tekil</b> gibi davranır: sıfatı, zamiri ve fiili dişil tekil olur. {{الْكُتُبُ جَدِيدَةٌ}} "Kitaplar yeni.", {{هٰذِهِ بُيُوتٌ}} "Bunlar evler."'],
        ex: [
          { ar: 'السَّيَّارَاتُ سَرِيعَةٌ', tl: "es-seyyârâtu serî‘atun", tr: 'Arabalar hızlı.', en: 'The cars are fast.' },
          { ar: 'الْمُعَلِّمُونَ مُجْتَهِدُونَ', tl: "el-mu‘allimûne muctehidûn", tr: 'Öğretmenler çalışkan.', en: 'The teachers are hard-working.' },
          { ar: 'أَيْنَ الْأَقْلَامُ؟ هِيَ عَلَى الطَّاوِلَةِ', tl: "eyne'l-eklâm? hiye ‘ale't-tâvile", tr: 'Kalemler nerede? Masanın üstünde.', en: 'Where are the pens? They are on the table.' }
        ],
        cmp: { tr: 'Türkçede de "kitaplar yeni" deriz, "kitaplar yeniler" demeyiz. Arapça cansız çoğulda benzer bir sadelik kullanır.', en: 'İngilizcede ise "they are" denir: The books are new.' }
      }
    ],
    keys: [
      'İkil: {{ـَانِ}} (özne), {{ـَيْنِ}} (nesne / cer): {{كِتَابَانِ، كِتَابَيْنِ}}.',
      'Eril düzenli çoğul {{ـُونَ / ـِينَ}}, dişil düzenli çoğul {{ـَاتٌ}}.',
      'Kırık çoğulda kelimenin içi değişir: {{كِتَابٌ → كُتُبٌ}}, {{بَيْتٌ → بُيُوتٌ}}.',
      'Cansız çoğul dişil tekil gibidir: {{الْكُتُبُ جَدِيدَةٌ}}.'
    ],
    mistakes: [
      { bad: 'الْكُتُبُ جُدُدٌ / الْكُتُبُ جَدِيدُونَ', good: 'الْكُتُبُ جَدِيدَةٌ', why: 'Cansız çoğul dişil tekil sıfat alır.' },
      { bad: 'كِتَابُونَ', good: 'كُتُبٌ', why: '{{كِتَاب}} kırık çoğul alır; {{ـُونَ}} insan sıfatları içindir.' },
      { bad: 'رَأَيْتُ الْمُعَلِّمُونَ', good: 'رَأَيْتُ الْمُعَلِّمِينَ', why: 'Nesne olunca {{ـِينَ}}.' },
      { bad: 'اثْنَانِ كِتَابٌ', good: 'كِتَابَانِ', why: 'İkil zaten "iki" demektir.' }
    ],
    words: [
      { ar: 'كُتُب', tl: 'kutub', tr: 'kitaplar', en: 'books' },
      { ar: 'بُيُوت', tl: 'buyût', tr: 'evler', en: 'houses' },
      { ar: 'أَقْلَام', tl: 'eklâm', tr: 'kalemler', en: 'pens' },
      { ar: 'أَوْلَاد', tl: 'evlâd', tr: 'çocuklar', en: 'children' },
      { ar: 'رِجَال', tl: 'ricâl', tr: 'adamlar', en: 'men' },
      { ar: 'مُدُن', tl: 'mudun', tr: 'şehirler', en: 'cities' },
      { ar: 'مَدَارِس', tl: 'medâris', tr: 'okullar', en: 'schools' },
      { ar: 'طُلَّاب', tl: 'tullâb', tr: 'öğrenciler', en: 'students' },
      { ar: 'زُمَلَاء', tl: 'zumelâ', tr: 'meslektaşlar, sınıf arkadaşları', en: 'colleagues' },
      { ar: 'أَيَّام', tl: 'eyyâm', tr: 'günler', en: 'days' }
    ],
    acts: [
      { type: 'flash', title: 'Çoğul kartları', desc: 'Kırık çoğulları kartlarla öğren.', glyph: 'كُتُب', items: null },
      {
        type: 'match', title: 'Tekil ve çoğul', desc: 'Tekili çoğuluyla eşleştir.', glyph: 'جَمْع',
        items: [['كِتَابٌ', 'كُتُبٌ'], ['بَيْتٌ', 'بُيُوتٌ'], ['قَلَمٌ', 'أَقْلَامٌ'], ['رَجُلٌ', 'رِجَالٌ'], ['مَدْرَسَةٌ', 'مَدَارِسُ'], ['طَالِبٌ', 'طُلَّابٌ']]
      },
      {
        type: 'mc', title: 'Doğru biçim', desc: 'İkil ya da çoğulu seç.', glyph: 'ـَانِ',
        items: [
          { q: '"İki araba" hangisidir?', options: ['سَيَّارَتَانِ', 'سَيَّارَةَانِ', 'سَيَّارَاتٌ', 'اِثْنَانِ سَيَّارَةٌ'], a: 'سَيَّارَتَانِ' },
          { q: '{{مُعَلِّمَةٌ}} kelimesinin çoğulu', options: ['مُعَلِّمَاتٌ', 'مُعَلِّمُونَ', 'مُعَلِّمَةَاتٌ', 'مَعَالِمُ'], a: 'مُعَلِّمَاتٌ' },
          { q: '{{دَرْسٌ}} kelimesinin çoğulu', options: ['دُرُوسٌ', 'أَدْرَاسٌ', 'دَرْسَاتٌ', 'دَرْسُونَ'], a: 'دُرُوسٌ' },
          { q: '"Arabalar hızlı." hangisidir?', options: ['السَّيَّارَاتُ سَرِيعَةٌ', 'السَّيَّارَاتُ سَرِيعَاتٌ', 'السَّيَّارَاتُ سَرِيعُونَ', 'السَّيَّارَاتُ سَرِيعٌ'], a: 'السَّيَّارَاتُ سَرِيعَةٌ', why: 'Cansız çoğul: dişil tekil.' },
          { q: '"Öğretmenlerle" hangisidir?', options: ['مَعَ الْمُعَلِّمِينَ', 'مَعَ الْمُعَلِّمُونَ', 'مَعَ الْمُعَلِّمَانِ', 'مَعَ مُعَلِّمٌ'], a: 'مَعَ الْمُعَلِّمِينَ' },
          { q: '{{مُدُنٌ}} kelimesinin tekili', options: ['مَدِينَةٌ', 'مُدِيرٌ', 'مَدَنٌ', 'مَدْرَسَةٌ'], a: 'مَدِينَةٌ' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Sayıya uyan biçimi seç.', glyph: '___',
        items: [
          { s: 'عِنْدِي ___', tr: 'İki erkek kardeşim var.', hint: 'İki erkek kardeşim var.', options: ['أَخَوَانِ', 'إِخْوَةٌ', 'أَخٌ'], a: 'أَخَوَانِ' },
          { s: 'قَرَأْتُ ___', tr: 'İki kitap okudum.', hint: 'Nesne', options: ['كِتَابَيْنِ', 'كِتَابَانِ', 'كُتُبًا'], a: 'كِتَابَيْنِ' },
          { s: 'الْبُيُوتُ ___', tr: 'Evler büyük.', hint: 'Evler büyük.', options: ['كَبِيرَةٌ', 'كِبَارٌ', 'كَبِيرُونَ'], a: 'كَبِيرَةٌ' },
          { s: 'الْمُهَنْدِسُونَ ___', tr: 'Mühendisler çalışkan.', hint: 'İnsan çoğulu', options: ['مُجْتَهِدُونَ', 'مُجْتَهِدَةٌ', 'مُجْتَهِدٌ'], a: 'مُجْتَهِدُونَ' },
          { s: 'فِي الْمَدِينَةِ ___ كَثِيرَةٌ', tr: 'Şehirde çok cami var.', hint: 'Camiler', options: ['مَسَاجِدُ', 'مَسْجِدَاتٌ', 'مَسْجِدُونَ'], a: 'مَسَاجِدُ' }
        ]
      },
      {
        type: 'test', title: 'İkil ve çoğul testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{وَلَدٌ}} kelimesinin çoğulu', options: ['أَوْلَادٌ', 'وُلُودٌ', 'وَلَدَاتٌ', 'وِلَادٌ'], a: 'أَوْلَادٌ' },
          { t: 'tf', s: 'Arapçada tam iki tane için ayrı bir biçim (ikil) vardır.', a: true },
          { t: 'tf', s: 'الْأَقْلَامُ جَدِيدُونَ doğrudur.', a: false, why: 'Cansız çoğul: {{الْأَقْلَامُ جَدِيدَةٌ}}.' },
          { t: 'order', w: ['فِي', 'الْفَصْلِ', 'طَالِبَتَانِ'], tr: 'Sınıfta iki kız öğrenci var.' },
          { t: 'order', w: ['الْمُعَلِّمَاتُ', 'مُجْتَهِدَاتٌ'], tr: 'Öğretmenler (kadın) çalışkan.' },
          { q: '{{زُمَلَاءُ}} ne demektir?', options: ['meslektaşlar', 'öğrenciler', 'komşular', 'misafirler'], a: 'meslektaşlar' },
          { t: 'fill', s: 'سَلَّمْتُ عَلَى ___', tr: 'Mühendislere selam verdim.', hint: 'Harf-i cerden sonra', options: ['الْمُهَنْدِسِينَ', 'الْمُهَنْدِسُونَ', 'الْمُهَنْدِسَانِ'], a: 'الْمُهَنْدِسِينَ' },
          { q: '{{طُلَّابٌ}} hangi kalıptadır?', options: ['فُعَّالٌ', 'فُعُولٌ', 'أَفْعَالٌ', 'مَفَاعِلُ'], a: 'فُعَّالٌ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 27. Kâne */
  {
    id: 'kane', n: 27, level: 'Temel', glyph: 'ك', ar: 'كَانَ وَأَخَوَاتُهَا', name: 'Kâne: "-idi" ve "olmak"',
    desc: 'İsim cümlesini geçmişe taşımak: {{كَانَ الْجَوُّ حَارًّا}}, {{كُنْتُ طَالِبًا}}, {{كَانَ يَدْرُسُ}}.',
    long: 'كَانَ ile "-idi" demek, haberin üstün alması, كَانَ çekimi, كَانَ + muzari ile geçmişte süren eylem, gelecekte سَيَكُونُ ve kardeşleri صَارَ، أَصْبَحَ، مَا زَالَ.',
    tags: 'kane kâne idi olmak geçmiş isim cümlesi sara asbaha ma zale leyse kunt kanat was were become still',
    readMins: 11,
    intro: 'Arapçada "Hava sıcak." demek için fiil gerekmez: {{الْجَوُّ حَارٌّ}}. Peki "Hava sıcaktı." nasıl denir? Bunun için başa {{كَانَ}} gelir. Bu derste {{كَانَ}}\'yi, çekimini ve aynı işi gören kardeşlerini öğreneceksin.',
    lesson: [
      {
        h: 'كَانَ: "-idi"',
        p: [
          'İsim cümlesinin başına {{كَانَ}} getirince cümle geçmişe döner. Özne ötreli kalır, <b>haber üstünlü</b> olur: {{الْجَوُّ حَارٌّ}} → {{كَانَ الْجَوُّ حَارًّا}}.',
          'Özne dişilse {{كَانَتْ}} kullanılır: {{كَانَتِ الْغُرْفَةُ نَظِيفَةً}} "Oda temizdi."'
        ],
        ex: [
          { ar: 'كَانَ الْجَوُّ حَارًّا أَمْسِ', tl: "kâne'l-cevvu hârran ems", tr: 'Dün hava sıcaktı.', en: 'The weather was hot yesterday.' },
          { ar: 'كَانَ الْمَطْعَمُ مُزْدَحِمًا', tl: "kâne'l-mat‘amu muzdehimen", tr: 'Lokanta kalabalıktı.', en: 'The restaurant was crowded.' },
          { ar: 'كَانَتِ الْمُحَاضَرَةُ مُفِيدَةً', tl: "kâneti'l-muhâdaratu mufîdeten", tr: 'Konferans faydalıydı.', en: 'The lecture was useful.' }
        ]
      },
      {
        h: 'كَانَ çekimi',
        p: ['{{كَانَ}} ekler alınca ortasındaki uzun ünlü kısalır: {{كَانَ}} → {{كُنْتُ}}.'],
        table: {
          cols: ['Zamir', 'Mazi', 'Örnek', 'Anlam'],
          rows: [
            ['أَنَا', 'كُنْتُ', 'كُنْتُ طَالِبًا', 'öğrenciydim'],
            ['نَحْنُ', 'كُنَّا', 'كُنَّا جِيرَانًا', 'komşuyduk'],
            ['أَنْتَ / أَنْتِ', 'كُنْتَ / كُنْتِ', 'أَيْنَ كُنْتَ؟', 'neredeydin?'],
            ['أَنْتُمْ', 'كُنْتُمْ', 'كُنْتُمْ مَشْغُولِينَ', 'meşguldünüz'],
            ['هُوَ / هِيَ', 'كَانَ / كَانَتْ', 'كَانَتْ مَرِيضَةً', 'hastaydı'],
            ['هُمْ / هُنَّ', 'كَانُوا / كُنَّ', 'كَانُوا فِي الْبَيْتِ', 'evdeydiler']
          ]
        },
        tips: ['Muzarisi {{يَكُونُ}}, gelecek {{سَيَكُونُ}}: {{سَيَكُونُ الْجَوُّ بَارِدًا غَدًا}} "Yarın hava soğuk olacak."']
      },
      {
        h: '"Vardı" ve "-yordu"',
        p: [
          '"Var" cümlesini geçmişe taşımak için de {{كَانَ}} kullanılır: {{كَانَ عِنْدِي كَلْبٌ}} "Bir köpeğim vardı.", {{كَانَ فِي الْقَرْيَةِ مَسْجِدٌ}} "Köyde bir cami vardı."',
          '{{كَانَ}} + muzari geçmişte süren ya da alışkanlık olan eylemi anlatır: {{كَانَ يَدْرُسُ}} "ders çalışıyordu / çalışırdı".'
        ],
        ex: [
          { ar: 'كُنْتُ أَلْعَبُ كُرَةَ الْقَدَمِ كُلَّ يَوْمٍ', tl: "kuntu el‘abu kurate'l-kademi kulle yevm", tr: 'Her gün futbol oynardım.', en: 'I used to play football every day.' },
          { ar: 'كَانُوا يَنْتَظِرُونَنَا فِي الْمَطَارِ', tl: "kânû yentazirûnenâ fi'l-matâr", tr: 'Bizi havalimanında bekliyorlardı.', en: 'They were waiting for us at the airport.' }
        ],
        cmp: { tr: 'Türkçedeki "-yordu" ve "-rdı" ekleri, Arapçada {{كَانَ}} ile muzariyi yan yana getirerek söylenir.', en: 'İngilizcedeki "was doing" ve "used to do" kalıplarına karşılık gelir.' }
      },
      {
        h: 'Kardeşleri: صَارَ، أَصْبَحَ، مَا زَالَ، لَيْسَ',
        p: ['Bazı fiiller {{كَانَ}} gibi davranır: özne ötreli, haber üstünlü olur. {{لَيْسَ}}\'i olumsuzluk dersinde görmüştün.'],
        table: {
          cols: ['Fiil', 'Anlam', 'Örnek'],
          rows: [
            ['صَارَ', 'oldu (dönüştü)', 'صَارَ الْمَاءُ ثَلْجًا'],
            ['أَصْبَحَ', 'oldu, (sabah) ...oldu', 'أَصْبَحَ أَخِي طَبِيبًا'],
            ['مَا زَالَ', 'hâlâ ...', 'مَا زَالَ الْجَوُّ بَارِدًا'],
            ['لَيْسَ', 'değil', 'لَيْسَ الطَّرِيقُ طَوِيلًا']
          ]
        },
        ex: [
          { ar: 'أَصْبَحَ أَخِي طَبِيبًا', tl: 'asbaha ehî tabîben', tr: 'Ağabeyim doktor oldu.', en: 'My brother became a doctor.' },
          { ar: 'مَا زِلْتُ طَالِبًا', tl: 'mâ ziltu tâliben', tr: 'Hâlâ öğrenciyim.', en: 'I am still a student.' }
        ]
      }
    ],
    keys: [
      '{{كَانَ}} isim cümlesini geçmişe taşır; haber üstünlü olur: {{كَانَ الْجَوُّ حَارًّا}}.',
      'Çekim: {{كُنْتُ، كُنَّا، كُنْتَ، كَانَ، كَانَتْ، كَانُوا}}; gelecek {{سَيَكُونُ}}.',
      '{{كَانَ}} + muzari: geçmişte süren eylem ya da alışkanlık: {{كُنْتُ أَلْعَبُ}}.',
      'Kardeşleri: {{صَارَ، أَصْبَحَ}} "oldu", {{مَا زَالَ}} "hâlâ", {{لَيْسَ}} "değil".'
    ],
    mistakes: [
      { bad: 'كَانَ الْجَوُّ حَارٌّ', good: 'كَانَ الْجَوُّ حَارًّا', why: '{{كَانَ}}\'nin haberi üstünlüdür.' },
      { bad: 'أَنَا كَانَ طَالِبًا', good: 'كُنْتُ طَالِبًا', why: '{{كَانَ}} şahsa göre çekilir.' },
      { bad: 'كَانَ الْمُعَلِّمُونَ مَشْغُولُونَ', good: 'كَانَ الْمُعَلِّمُونَ مَشْغُولِينَ', why: 'Haber üstünlü: eril çoğulda {{ـِينَ}}.' }
    ],
    words: [
      { ar: 'كَانَ', tl: 'kâne', tr: 'idi, oldu', en: 'was' },
      { ar: 'يَكُونُ', tl: 'yekûnu', tr: 'olur', en: 'is, will be' },
      { ar: 'صَارَ', tl: 'sâra', tr: 'oldu, dönüştü', en: 'became' },
      { ar: 'أَصْبَحَ', tl: 'asbaha', tr: 'oldu', en: 'became' },
      { ar: 'مَا زَالَ', tl: 'mâ zâle', tr: 'hâlâ', en: 'still' },
      { ar: 'مُزْدَحِم', tl: 'muzdehim', tr: 'kalabalık', en: 'crowded' },
      { ar: 'مُفِيد', tl: 'mufîd', tr: 'faydalı', en: 'useful' },
      { ar: 'مَشْغُول', tl: 'meşgûl', tr: 'meşgul', en: 'busy' },
      { ar: 'جَار', tl: 'câr', tr: 'komşu', en: 'neighbour' },
      { ar: 'اِنْتَظَرَ', tl: 'intezara', tr: 'bekledi', en: 'waited' }
    ],
    acts: [
      { type: 'flash', title: 'Kâne kartları', desc: 'Kâne ve kardeşlerini kartlarla tekrar et.', glyph: 'كَانَ', items: null },
      {
        type: 'match', title: 'Çekim ve anlam', desc: 'Kâne çekimini anlamıyla eşleştir.', glyph: 'كُنْتُ',
        items: [['كُنْتُ', 'idim'], ['كُنَّا', 'idik'], ['كَانَتْ', 'idi (kadın)'], ['كَانُوا', 'idiler'], ['سَيَكُونُ', 'olacak'], ['مَا زَالَ', 'hâlâ']]
      },
      {
        type: 'mc', title: 'Doğru biçim', desc: 'Cümleye uyanı seç.', glyph: 'أَصْبَحَ',
        items: [
          { q: '"Hava soğuktu." hangisidir?', options: ['كَانَ الْجَوُّ بَارِدًا', 'كَانَ الْجَوُّ بَارِدٌ', 'الْجَوُّ كَانَ بَارِدٍ', 'كَانَتِ الْجَوُّ بَارِدًا'], a: 'كَانَ الْجَوُّ بَارِدًا' },
          { q: '"Neredeydin?" (erkeğe)', options: ['أَيْنَ كُنْتَ؟', 'أَيْنَ كَانَ؟', 'أَيْنَ كُنْتِ؟', 'أَيْنَ تَكُونُ؟'], a: 'أَيْنَ كُنْتَ؟' },
          { q: '{{كُنْتُ أَقْرَأُ}} ne demektir?', options: ['okuyordum / okurdum', 'okudum', 'okuyacağım', 'okumuyorum'], a: 'okuyordum / okurdum' },
          { q: '"Bir arabam vardı." hangisidir?', options: ['كَانَتْ عِنْدِي سَيَّارَةٌ', 'كُنْتُ سَيَّارَةً', 'عِنْدِي سَيَّارَةٌ', 'سَيَكُونُ عِنْدِي سَيَّارَةٌ'], a: 'كَانَتْ عِنْدِي سَيَّارَةٌ' },
          { q: '"Hâlâ" anlamındaki hangisidir?', options: ['مَا زَالَ', 'صَارَ', 'أَصْبَحَ', 'لَيْسَ'], a: 'مَا زَالَ' },
          { q: '"Yarın hava güzel olacak." hangisidir?', options: ['سَيَكُونُ الْجَوُّ جَمِيلًا غَدًا', 'كَانَ الْجَوُّ جَمِيلًا غَدًا', 'سَيَكُونُ الْجَوُّ جَمِيلٌ غَدًا', 'يَكُونُ الْجَوُّ جَمِيلٍ غَدًا'], a: 'سَيَكُونُ الْجَوُّ جَمِيلًا غَدًا' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Kâne cümlesini tamamla.', glyph: '___',
        items: [
          { s: 'كَانَ الْمَطْعَمُ ___', tr: 'Lokanta kalabalıktı.', hint: 'Lokanta kalabalıktı.', options: ['مُزْدَحِمًا', 'مُزْدَحِمٌ', 'مُزْدَحِمٍ'], a: 'مُزْدَحِمًا' },
          { s: '___ طَالِبًا فِي هٰذِهِ الْجَامِعَةِ', tr: 'Bu üniversitede öğrenciydim.', hint: 'Ben', options: ['كُنْتُ', 'كَانَ', 'كُنَّا'], a: 'كُنْتُ' },
          { s: 'كَانَتِ الْبِنْتُ ___', tr: 'Kız hastaydı.', hint: 'Kız hastaydı.', options: ['مَرِيضَةً', 'مَرِيضَةٌ', 'مَرِيضًا'], a: 'مَرِيضَةً' },
          { s: 'أَصْبَحَ أَخِي ___', tr: 'Kardeşim mühendis oldu.', hint: 'Kardeşim mühendis oldu.', options: ['مُهَنْدِسًا', 'مُهَنْدِسٌ', 'الْمُهَنْدِسُ'], a: 'مُهَنْدِسًا' },
          { s: 'كَانَ الطُّلَّابُ ___', tr: 'Öğrenciler meşguldü.', hint: 'Eril çoğul, üstünlü', options: ['مَشْغُولِينَ', 'مَشْغُولُونَ', 'مَشْغُولَةً'], a: 'مَشْغُولِينَ' }
        ]
      },
      {
        type: 'test', title: 'Kâne testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{كَانَ}}\'nin haberi hangi harekeyi alır?', options: ['üstün', 'ötre', 'esre', 'sükun'], a: 'üstün' },
          { t: 'tf', s: 'كُنَّا جِيرَانًا "Komşuyduk." demektir.', a: true },
          { t: 'tf', s: 'كَانَ + muzari gelecek zaman bildirir.', a: false, why: 'Geçmişte süren eylem ya da alışkanlık bildirir.' },
          { t: 'order', w: ['كَانَ', 'الْجَوُّ', 'حَارًّا', 'أَمْسِ'], tr: 'Dün hava sıcaktı.' },
          { t: 'order', w: ['مَا', 'زِلْتُ', 'طَالِبًا'], tr: 'Hâlâ öğrenciyim.' },
          { q: '{{صَارَ الْمَاءُ ثَلْجًا}} ne demektir?', options: ['Su buz oldu.', 'Su buzdu.', 'Su buz değil.', 'Su buz olacak.'], a: 'Su buz oldu.' },
          { t: 'fill', s: '___ فِي الْبَيْتِ أَمْسِ', tr: 'Dün evdeydiler.', hint: 'Onlar', options: ['كَانُوا', 'كَانَ', 'كُنْتُمْ'], a: 'كَانُوا' },
          { q: '"Her gün yürürdüm." hangisidir?', options: ['كُنْتُ أَمْشِي كُلَّ يَوْمٍ', 'مَشَيْتُ كُلَّ يَوْمٍ', 'سَأَمْشِي كُلَّ يَوْمٍ', 'كُنْتُ مَشْيًا كُلَّ يَوْمٍ'], a: 'كُنْتُ أَمْشِي كُلَّ يَوْمٍ' }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- 28. İnne */
  {
    id: 'inne', n: 28, level: 'Temel', glyph: 'إ', ar: 'إِنَّ وَأَخَوَاتُهَا', name: 'İnne ve Kardeşleri',
    desc: 'Cümleyi pekiştiren ve bağlayan edatlar: {{إِنَّ}}, {{أَنَّ}}, {{لٰكِنَّ}}, {{كَأَنَّ}}, {{لَيْتَ}}, {{لَعَلَّ}}.',
    long: 'إِنَّ ve kardeşlerinden sonra ismin üstün, haberin ötre alması; zamirle birleşmeleri (إِنَّهُ، لِأَنَّهُ، أَنَّكَ); إِنَّ ile أَنَّ farkı; "çünkü", "fakat", "sanki", "keşke", "belki".',
    tags: 'inne enne lakinne keenne leyte lealle çünkü fakat sanki keşke belki li enne ki indeed that but',
    readMins: 11,
    intro: '{{كَانَ}} haberi üstünlü yapıyordu. {{إِنَّ}} ve kardeşleri bunun tersini yapar: <b>ismi üstünlü</b> yapar, haber ötreli kalır. Bu edatlarla "çünkü", "fakat", "sanki", "keşke" gibi anlamlar katar, cümleleri birbirine bağlarsın.',
    lesson: [
      {
        h: 'إِنَّ: pekiştirme',
        p: [
          '{{إِنَّ}} cümleye "gerçekten, kuşkusuz" anlamı katar; çoğu zaman Türkçeye çevrilmez. Arkasındaki isim <b>üstünlü</b> olur, haber ötreli kalır: {{الْعَرَبِيَّةُ جَمِيلَةٌ}} → {{إِنَّ الْعَرَبِيَّةَ جَمِيلَةٌ}}.',
          '{{قَالَ}} fiilinden sonra aktarılan söz {{إِنَّ}} ile başlar: {{قَالَ إِنَّ الدَّرْسَ سَهْلٌ}} "Dersin kolay olduğunu söyledi."'
        ],
        ex: [
          { ar: 'إِنَّ الصِّحَّةَ كَنْزٌ', tl: "inne's-sihhate kenzun", tr: 'Sağlık bir hazinedir.', en: 'Health is a treasure.' },
          { ar: 'إِنَّ الطُّلَّابَ مُجْتَهِدُونَ', tl: "inne't-tullâbe muctehidûn", tr: 'Öğrenciler gerçekten çalışkan.', en: 'The students are indeed hard-working.' }
        ]
      },
      {
        h: 'Kardeşleri ve anlamları',
        table: {
          cols: ['Edat', 'Anlam', 'Örnek', 'Çeviri'],
          rows: [
            ['أَنَّ', 'ki, -dığı', 'أَعْرِفُ أَنَّ الِامْتِحَانَ صَعْبٌ', 'Sınavın zor olduğunu biliyorum.'],
            ['لٰكِنَّ', 'fakat', 'الْبَيْتُ صَغِيرٌ لٰكِنَّ الْحَدِيقَةَ كَبِيرَةٌ', 'Ev küçük ama bahçe büyük.'],
            ['كَأَنَّ', 'sanki', 'كَأَنَّ الْقَمَرَ مِصْبَاحٌ', 'Ay sanki bir lamba.'],
            ['لَيْتَ', 'keşke', 'لَيْتَ الْعُطْلَةَ طَوِيلَةٌ', 'Keşke tatil uzun olsa.'],
            ['لَعَلَّ', 'belki, umulur ki', 'لَعَلَّ الْجَوَّ جَمِيلٌ غَدًا', 'Belki yarın hava güzel olur.']
          ]
        },
        tips: ['{{إِنَّ}} cümlenin başında ve {{قَالَ}}\'den sonra; {{أَنَّ}} cümlenin ortasında, "ki, -dığı" anlamında gelir.']
      },
      {
        h: 'Zamirle birleşme',
        p: ['Bu edatlar bitişik zamir alabilir; zamir ismin yerini tutar. "Çünkü" anlamındaki {{لِأَنَّ}} de {{لِـ + أَنَّ}}\'dir.'],
        table: {
          cols: ['Edat + zamir', 'Anlam'],
          rows: [
            ['إِنَّهُ / إِنَّهَا', 'o (gerçekten) ...'],
            ['إِنِّي / إِنَّنِي', 'ben (gerçekten) ...'],
            ['لِأَنِّي / لِأَنَّنِي', 'çünkü ben'],
            ['لِأَنَّهُ / لِأَنَّهَا', 'çünkü o'],
            ['أَنَّكَ / أَنَّكِ', '(senin) -dığın'],
            ['لٰكِنَّهُ', 'fakat o']
          ]
        },
        ex: [
          { ar: 'لَمْ أَخْرُجْ لِأَنِّي مَرِيضٌ', tl: "lem ahruc li-ennî marîd", tr: 'Çıkmadım çünkü hastayım.', en: "I didn't go out because I am ill." },
          { ar: 'أَعْرِفُ أَنَّكَ مَشْغُولٌ', tl: "a‘rifu enneke meşgûl", tr: 'Meşgul olduğunu biliyorum.', en: 'I know that you are busy.' },
          { ar: 'هُوَ غَنِيٌّ لٰكِنَّهُ بَخِيلٌ', tl: 'huve ganiyyun lâkinnehû bahîl', tr: 'O zengin ama cimri.', en: 'He is rich but stingy.' }
        ]
      },
      {
        h: 'إِنَّ ile كَانَ: karşılaştırma',
        p: ['İkisi de isim cümlesine gelir ama farklı kelimeyi değiştirir. Bu farkı bir kez görmek yeter.'],
        table: {
          cols: ['Cümle', 'İsim', 'Haber'],
          rows: [
            ['الْجَوُّ بَارِدٌ', 'ötre', 'ötre'],
            ['كَانَ الْجَوُّ بَارِدًا', 'ötre', 'üstün'],
            ['إِنَّ الْجَوَّ بَارِدٌ', 'üstün', 'ötre']
          ]
        }
      }
    ],
    keys: [
      '{{إِنَّ}} ve kardeşlerinden sonra isim üstünlü, haber ötrelidir: {{إِنَّ الْجَوَّ بَارِدٌ}}.',
      '{{أَنَّ}} "ki", {{لٰكِنَّ}} "fakat", {{كَأَنَّ}} "sanki", {{لَيْتَ}} "keşke", {{لَعَلَّ}} "belki".',
      '"Çünkü": {{لِأَنَّ}}; zamirle {{لِأَنِّي، لِأَنَّهُ، لِأَنَّهَا}}.',
      '{{قَالَ}}\'den sonra {{إِنَّ}}, cümle ortasında {{أَنَّ}}.'
    ],
    mistakes: [
      { bad: 'إِنَّ الْجَوُّ بَارِدٌ', good: 'إِنَّ الْجَوَّ بَارِدٌ', why: '{{إِنَّ}}\'den sonraki isim üstünlüdür.' },
      { bad: 'لِأَنَّ أَنَا مَرِيضٌ', good: 'لِأَنِّي مَرِيضٌ', why: 'Zamir edata bitişik gelir.' },
      { bad: 'أَعْرِفُ إِنَّكَ مَشْغُولٌ', good: 'أَعْرِفُ أَنَّكَ مَشْغُولٌ', why: 'Cümle ortasında "ki" anlamında {{أَنَّ}}.' }
    ],
    words: [
      { ar: 'إِنَّ', tl: 'inne', tr: 'gerçekten, kuşkusuz', en: 'indeed' },
      { ar: 'أَنَّ', tl: 'enne', tr: 'ki, -dığı', en: 'that' },
      { ar: 'لِأَنَّ', tl: 'li-enne', tr: 'çünkü', en: 'because' },
      { ar: 'لٰكِنَّ', tl: 'lâkinne', tr: 'fakat', en: 'but' },
      { ar: 'كَأَنَّ', tl: 'keenne', tr: 'sanki', en: 'as if' },
      { ar: 'لَيْتَ', tl: 'leyte', tr: 'keşke', en: 'if only' },
      { ar: 'لَعَلَّ', tl: "le‘alle", tr: 'belki, umulur ki', en: 'perhaps' },
      { ar: 'كَنْز', tl: 'kenz', tr: 'hazine', en: 'treasure' },
      { ar: 'بَخِيل', tl: 'bahîl', tr: 'cimri', en: 'stingy' },
      { ar: 'غَنِيّ', tl: 'ganiyy', tr: 'zengin', en: 'rich' }
    ],
    acts: [
      { type: 'flash', title: 'Edat kartları', desc: 'İnne ve kardeşlerini kartlarla öğren.', glyph: 'إِنَّ', items: null },
      {
        type: 'match', title: 'Edat ve anlamı', desc: 'Edatı anlamıyla eşleştir.', glyph: 'لَيْتَ',
        items: [['لِأَنَّ', 'çünkü'], ['لٰكِنَّ', 'fakat'], ['كَأَنَّ', 'sanki'], ['لَيْتَ', 'keşke'], ['لَعَلَّ', 'belki'], ['أَنَّ', 'ki, -dığı']]
      },
      {
        type: 'mc', title: 'Doğru biçim', desc: 'Cümleye uyanı seç.', glyph: 'أَنَّ',
        items: [
          { q: 'Hangisi doğrudur?', options: ['إِنَّ الْعِلْمَ نُورٌ', 'إِنَّ الْعِلْمُ نُورٌ', 'إِنَّ الْعِلْمَ نُورًا', 'إِنَّ الْعِلْمِ نُورٌ'], a: 'إِنَّ الْعِلْمَ نُورٌ' },
          { q: '"Çünkü o (kadın) yorgun." hangisidir?', options: ['لِأَنَّهَا مُتْعَبَةٌ', 'لِأَنَّ هِيَ مُتْعَبَةٌ', 'لِأَنَّهُ مُتْعَبَةٌ', 'لِأَنَّهَا مُتْعَبَةً'], a: 'لِأَنَّهَا مُتْعَبَةٌ' },
          { q: '"Keşke" hangisidir?', options: ['لَيْتَ', 'لَعَلَّ', 'كَأَنَّ', 'لٰكِنَّ'], a: 'لَيْتَ' },
          { q: '{{أَعْرِفُ ___ الدَّرْسَ سَهْلٌ}}', options: ['أَنَّ', 'إِنَّ', 'لَيْتَ', 'كَانَ'], a: 'أَنَّ' },
          { q: '{{قَالَ ___ الْجَوَّ بَارِدٌ}}', options: ['إِنَّ', 'أَنَّ', 'لَعَلَّ', 'لِأَنَّ'], a: 'إِنَّ', why: '{{قَالَ}}\'den sonra {{إِنَّ}}.' },
          { q: '{{كَأَنَّهُ أَسَدٌ}} ne demektir?', options: ['Sanki o bir aslan.', 'Keşke o aslan olsa.', 'O bir aslan değil.', 'Belki o bir aslan.'], a: 'Sanki o bir aslan.' }
        ]
      },
      {
        type: 'fill', title: 'Boşluğu doldur', desc: 'Edatı ya da ismin doğru hâlini seç.', glyph: '___',
        items: [
          { s: 'إِنَّ ___ مُفِيدَةٌ', tr: 'Spor faydalıdır.', hint: 'Spor (الرِّيَاضَة)', options: ['الرِّيَاضَةَ', 'الرِّيَاضَةُ', 'الرِّيَاضَةِ'], a: 'الرِّيَاضَةَ' },
          { s: 'لَمْ أَنَمْ ___ مَشْغُولٌ', tr: 'Uyumadım çünkü meşgulüm.', hint: 'çünkü ben', options: ['لِأَنِّي', 'لٰكِنِّي', 'لَعَلِّي'], a: 'لِأَنِّي' },
          { s: 'الْبَيْتُ صَغِيرٌ ___ الْحَدِيقَةَ كَبِيرَةٌ', tr: 'Ev küçük ama bahçe büyük.', hint: 'fakat', options: ['لٰكِنَّ', 'لِأَنَّ', 'كَأَنَّ'], a: 'لٰكِنَّ' },
          { s: '___ الْعُطْلَةَ طَوِيلَةٌ', tr: 'Keşke tatil uzun olsa.', hint: 'keşke', options: ['لَيْتَ', 'لَعَلَّ', 'إِنَّ'], a: 'لَيْتَ' },
          { s: 'لَعَلَّ ___ يَصِلُ الْيَوْمَ', tr: 'Belki misafir bugün gelir.', hint: 'Misafir (الضَّيْف)', options: ['الضَّيْفَ', 'الضَّيْفُ', 'الضَّيْفِ'], a: 'الضَّيْفَ' }
        ]
      },
      {
        type: 'test', title: 'İnne testi', desc: 'Karma değerlendirme.', glyph: '؟',
        items: [
          { q: '{{إِنَّ}}\'den sonraki isim hangi harekeyi alır?', options: ['üstün', 'ötre', 'esre', 'sükun'], a: 'üstün' },
          { t: 'tf', s: 'إِنَّ الْجَوَّ بَارِدٌ doğru bir cümledir.', a: true },
          { t: 'tf', s: 'كَانَ ve إِنَّ cümlede aynı kelimeyi değiştirir.', a: false, why: '{{كَانَ}} haberi, {{إِنَّ}} ismi üstünlü yapar.' },
          { t: 'order', w: ['أَعْرِفُ', 'أَنَّكَ', 'مَشْغُولٌ'], tr: 'Meşgul olduğunu biliyorum.' },
          { t: 'order', w: ['هُوَ', 'غَنِيٌّ', 'لٰكِنَّهُ', 'بَخِيلٌ'], tr: 'O zengin ama cimri.' },
          { q: '{{لَعَلَّ}} ne demektir?', options: ['belki', 'keşke', 'sanki', 'çünkü'], a: 'belki' },
          { t: 'fill', s: 'غِبْتُ ___ مَرِيضَةٌ', tr: 'Gelmedim çünkü hastayım (kadın).', hint: 'çünkü ben', options: ['لِأَنِّي', 'لِأَنَّهَا', 'لِأَنَّكِ'], a: 'لِأَنِّي' },
          { q: 'Hangisi yanlıştır?', options: ['إِنَّ الطُّلَّابُ مُجْتَهِدُونَ', 'إِنَّ الطُّلَّابَ مُجْتَهِدُونَ', 'كَانَ الطُّلَّابُ مُجْتَهِدِينَ', 'الطُّلَّابُ مُجْتَهِدُونَ'], a: 'إِنَّ الطُّلَّابُ مُجْتَهِدُونَ' }
        ]
      }
    ]
  }
];
