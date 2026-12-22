import { conjugate, readAr, type Conjugation } from './conjugate';
import { wordSlug } from './slug';

/* Fiil çekimi sayfalarındaki fiiller. Çekim tabloları elle yazılmaz, conjugate.ts mazi ve muzariden üretir.
   Satır biçimi:  mazi | muzari | Türkçe mastar | masdar | ism-i fâil | not
   İsm-i fâili kullanılmayan ya da başka kalıptan gelen fiillerde alan boştur. */
const DATA = `
كَتَبَ | يَكْتُبُ | yazmak | كِتَابَة | كَاتِب
قَرَأَ | يَقْرَأُ | okumak | قِرَاءَة | قَارِئ
ذَهَبَ | يَذْهَبُ | gitmek | ذَهَاب | ذَاهِب | Gidilen yer إِلَى ile söylenir: ذَهَبَ إِلَى الْمَدْرَسَةِ.
جَاءَ | يَجِيءُ | gelmek | مَجِيء | | Emir için bu fiilin kendi emri değil, تَعَالَ (gel) kullanılır.
أَتَى | يَأْتِي | gelmek | إِتْيَان | آتٍ | Emir için daha çok تَعَالَ (gel) kullanılır.
رَجَعَ | يَرْجِعُ | geri dönmek | رُجُوع | رَاجِع
دَخَلَ | يَدْخُلُ | girmek | دُخُول | دَاخِل
خَرَجَ | يَخْرُجُ | çıkmak | خُرُوج | خَارِج | Çıkılan yer مِنْ ile söylenir: خَرَجَ مِنَ الْبَيْتِ.
جَلَسَ | يَجْلِسُ | oturmak | جُلُوس | جَالِس
قَامَ | يَقُومُ | kalkmak, ayağa kalkmak | قِيَام | قَائِم
نَامَ | يَنَامُ | uyumak | نَوْم | نَائِم
أَكَلَ | يَأْكُلُ | yemek | أَكْل | آكِل | Emirde baştaki hemze düşer: كُلْ (ye).
شَرِبَ | يَشْرَبُ | içmek | شُرْب | شَارِب
فَتَحَ | يَفْتَحُ | açmak | فَتْح | فَاتِح
أَغْلَقَ | يُغْلِقُ | kapatmak | إِغْلَاق | مُغْلِق
سَمِعَ | يَسْمَعُ | duymak, işitmek | سَمَاع | سَامِع
رَأَى | يَرَى | görmek | رُؤْيَة | | Muzaride kökteki hemze düşer: يَرَى. Emri günlük dilde kullanılmaz, yerine اُنْظُرْ (bak) denir.
نَظَرَ | يَنْظُرُ | bakmak | نَظَر | نَاظِر | Bakılan şey إِلَى ile söylenir: نَظَرَ إِلَى السَّمَاءِ.
قَالَ | يَقُولُ | demek, söylemek | قَوْل | قَائِل
تَكَلَّمَ | يَتَكَلَّمُ | konuşmak | تَكَلُّم | مُتَكَلِّم
تَحَدَّثَ | يَتَحَدَّثُ | konuşmak, sohbet etmek | تَحَدُّث | مُتَحَدِّث
سَأَلَ | يَسْأَلُ | sormak | سُؤَال | سَائِل | Emirde اِسْأَلْ yanında kısa سَلْ biçimi de kullanılır.
أَجَابَ | يُجِيبُ | cevap vermek | إِجَابَة | مُجِيب
عَرَفَ | يَعْرِفُ | bilmek, tanımak | مَعْرِفَة | عَارِف
عَلِمَ | يَعْلَمُ | bilmek | عِلْم | عَالِم
فَهِمَ | يَفْهَمُ | anlamak | فَهْم | فَاهِم
دَرَسَ | يَدْرُسُ | ders çalışmak, okumak | دِرَاسَة | دَارِس
تَعَلَّمَ | يَتَعَلَّمُ | öğrenmek | تَعَلُّم | مُتَعَلِّم
عَلَّمَ | يُعَلِّمُ | öğretmek | تَعْلِيم | مُعَلِّم
عَمِلَ | يَعْمَلُ | çalışmak, yapmak | عَمَل | عَامِل
فَعَلَ | يَفْعَلُ | yapmak | فِعْل | فَاعِل | Sarf kitaplarında kalıpların örnek fiilidir: bütün kalıplar ف ع ل harfleriyle gösterilir.
صَنَعَ | يَصْنَعُ | yapmak, imal etmek | صُنْع | صَانِع
لَعِبَ | يَلْعَبُ | oynamak | لَعِب | لَاعِب
مَشَى | يَمْشِي | yürümek | مَشْي | مَاشٍ
رَكِبَ | يَرْكَبُ | binmek | رُكُوب | رَاكِب
سَافَرَ | يُسَافِرُ | yolculuk etmek | سَفَر | مُسَافِر
أَخَذَ | يَأْخُذُ | almak | أَخْذ | آخِذ | Emirde baştaki hemze düşer: خُذْ (al).
أَعْطَى | يُعْطِي | vermek | إِعْطَاء | مُعْطٍ
اِشْتَرَى | يَشْتَرِي | satın almak | شِرَاء | مُشْتَرٍ
بَاعَ | يَبِيعُ | satmak | بَيْع | بَائِع
دَفَعَ | يَدْفَعُ | ödemek, itmek | دَفْع | دَافِع
أَرَادَ | يُرِيدُ | istemek | إِرَادَة | مُرِيد | Ardından gelen fiil أَنْ ile bağlanır: أُرِيدُ أَنْ أَنَامَ.
أَحَبَّ | يُحِبُّ | sevmek | حُبّ | مُحِبّ
كَرِهَ | يَكْرَهُ | nefret etmek, sevmemek | كُرْه | كَارِه
اِسْتَطَاعَ | يَسْتَطِيعُ | yapabilmek, gücü yetmek | اِسْتِطَاعَة | مُسْتَطِيع | Ardından gelen fiil أَنْ ile bağlanır: أَسْتَطِيعُ أَنْ أَسْبَحَ.
بَدَأَ | يَبْدَأُ | başlamak | بَدْء | بَادِئ
اِنْتَهَى | يَنْتَهِي | bitmek, sona ermek | اِنْتِهَاء | مُنْتَهٍ
سَكَنَ | يَسْكُنُ | oturmak, ikamet etmek | سَكَن | سَاكِن
عَاشَ | يَعِيشُ | yaşamak | عَيْش | عَائِش
مَاتَ | يَمُوتُ | ölmek | مَوْت | | Ölü anlamında مَيِّت kullanılır.
ضَحِكَ | يَضْحَكُ | gülmek | ضَحِك | ضَاحِك
بَكَى | يَبْكِي | ağlamak | بُكَاء | بَاكٍ
غَسَلَ | يَغْسِلُ | yıkamak | غَسْل | غَاسِل
لَبِسَ | يَلْبَسُ | giymek | لُبْس | لَابِس
طَبَخَ | يَطْبُخُ | yemek pişirmek | طَبْخ | طَابِخ
سَاعَدَ | يُسَاعِدُ | yardım etmek | مُسَاعَدَة | مُسَاعِد
اِنْتَظَرَ | يَنْتَظِرُ | beklemek | اِنْتِظَار | مُنْتَظِر
بَحَثَ | يَبْحَثُ | aramak, araştırmak | بَحْث | بَاحِث | Aranan şey عَنْ ile söylenir: بَحَثَ عَنِ الْمِفْتَاحِ.
وَجَدَ | يَجِدُ | bulmak | وُجُود | وَاجِد | Baştaki vav muzaride düşer: يَجِدُ.
نَسِيَ | يَنْسَى | unutmak | نِسْيَان | نَاسٍ
تَذَكَّرَ | يَتَذَكَّرُ | hatırlamak | تَذَكُّر | مُتَذَكِّر
ذَكَرَ | يَذْكُرُ | anmak, söylemek | ذِكْر | ذَاكِر
حَمَلَ | يَحْمِلُ | taşımak | حَمْل | حَامِل
وَضَعَ | يَضَعُ | koymak | وَضْع | وَاضِع | Baştaki vav muzaride düşer: يَضَعُ.
وَصَلَ | يَصِلُ | varmak, ulaşmak, bağlamak | وُصُول | وَاصِل | Baştaki vav muzaride düşer: يَصِلُ.
وَقَفَ | يَقِفُ | durmak, ayakta durmak | وُقُوف | وَاقِف | Baştaki vav muzaride düşer: يَقِفُ.
وَعَدَ | يَعِدُ | söz vermek | وَعْد | وَاعِد | Baştaki vav muzaride düşer: يَعِدُ.
وَصَفَ | يَصِفُ | anlatmak, betimlemek | وَصْف | وَاصِف | Baştaki vav muzaride düşer: يَصِفُ.
أَرْسَلَ | يُرْسِلُ | göndermek | إِرْسَال | مُرْسِل
اِتَّصَلَ | يَتَّصِلُ | aramak (telefonla), iletişim kurmak | اِتِّصَال | مُتَّصِل | Aranan kişi بِـ ile söylenir: اِتَّصَلَ بِأَخِيهِ.
اِسْتَخْدَمَ | يَسْتَخْدِمُ | kullanmak | اِسْتِخْدَام | مُسْتَخْدِم
اِسْتَعْمَلَ | يَسْتَعْمِلُ | kullanmak | اِسْتِعْمَال | مُسْتَعْمِل
جَرَى | يَجْرِي | koşmak, akmak | جَرْي | جَارٍ
رَكَضَ | يَرْكُضُ | koşmak | رَكْض | رَاكِض
قَفَزَ | يَقْفِزُ | zıplamak | قَفْز | قَافِز
سَبَحَ | يَسْبَحُ | yüzmek | سِبَاحَة | سَابِح
صَلَّى | يُصَلِّي | namaz kılmak | صَلَاة | مُصَلٍّ
صَامَ | يَصُومُ | oruç tutmak | صَوْم | صَائِم
تَوَضَّأَ | يَتَوَضَّأُ | abdest almak | وُضُوء | مُتَوَضِّئ
دَعَا | يَدْعُو | dua etmek, davet etmek | دُعَاء | دَاعٍ
شَكَرَ | يَشْكُرُ | teşekkür etmek | شُكْر | شَاكِر
كَانَ | يَكُونُ | olmak | كَوْن | كَائِن | İsim cümlesinin haberini mansup yapar: كَانَ الْجَوُّ جَمِيلًا.
صَارَ | يَصِيرُ | olmak, hâline gelmek | صَيْرُورَة | صَائِر
أَصْبَحَ | يُصْبِحُ | olmak, hâline gelmek | إِصْبَاح | مُصْبِح
ظَنَّ | يَظُنُّ | sanmak, zannetmek | ظَنّ | ظَانّ
حَاوَلَ | يُحَاوِلُ | denemek, çabalamak | مُحَاوَلَة | مُحَاوِل
جَرَّبَ | يُجَرِّبُ | denemek, tecrübe etmek | تَجْرِبَة | مُجَرِّب
اِسْتَيْقَظَ | يَسْتَيْقِظُ | uyanmak | اِسْتِيقَاظ | مُسْتَيْقِظ
نَزَلَ | يَنْزِلُ | inmek | نُزُول | نَازِل
صَعِدَ | يَصْعَدُ | çıkmak, yükselmek | صُعُود | صَاعِد
قَطَعَ | يَقْطَعُ | kesmek | قَطْع | قَاطِع
كَسَرَ | يَكْسِرُ | kırmak | كَسْر | كَاسِر
رَسَمَ | يَرْسُمُ | çizmek, resim yapmak | رَسْم | رَاسِم
غَنَّى | يُغَنِّي | şarkı söylemek | غِنَاء | مُغَنٍّ
رَقَصَ | يَرْقُصُ | dans etmek | رَقْص | رَاقِص
اِسْتَمَعَ | يَسْتَمِعُ | dinlemek | اِسْتِمَاع | مُسْتَمِع | Dinlenen şey إِلَى ile söylenir: اِسْتَمَعَ إِلَى الدَّرْسِ.
شَاهَدَ | يُشَاهِدُ | izlemek, seyretmek | مُشَاهَدَة | مُشَاهِد
زَارَ | يَزُورُ | ziyaret etmek | زِيَارَة | زَائِر
سَكَتَ | يَسْكُتُ | susmak | سُكُوت | سَاكِت
فَكَّرَ | يُفَكِّرُ | düşünmek | تَفْكِير | مُفَكِّر | Düşünülen şey فِي ile söylenir: فَكَّرَ فِي الْمُسْتَقْبَلِ.
أَحْضَرَ | يُحْضِرُ | getirmek | إِحْضَار | مُحْضِر
حَضَّرَ | يُحَضِّرُ | hazırlamak | تَحْضِير | مُحَضِّر
حَضَرَ | يَحْضُرُ | gelmek, katılmak | حُضُور | حَاضِر
بَنَى | يَبْنِي | inşa etmek | بِنَاء | بَانٍ
سَاقَ | يَسُوقُ | sürmek (araç) | سِيَاقَة | سَائِق
حَفِظَ | يَحْفَظُ | ezberlemek, korumak | حِفْظ | حَافِظ
تَرَكَ | يَتْرُكُ | bırakmak, terk etmek | تَرْك | تَارِك
اِحْتَاجَ | يَحْتَاجُ | ihtiyaç duymak | اِحْتِيَاج | مُحْتَاج | İhtiyaç duyulan şey إِلَى ile söylenir: أَحْتَاجُ إِلَى الْمُسَاعَدَةِ.
نَظَّفَ | يُنَظِّفُ | temizlemek | تَنْظِيف | مُنَظِّف
رَتَّبَ | يُرَتِّبُ | düzenlemek | تَرْتِيب | مُرَتِّب
سَمَحَ | يَسْمَحُ | izin vermek | سَمَاح | سَامِح | İzin verilen kişi لِـ, izin verilen şey بِـ ile söylenir.
قَبِلَ | يَقْبَلُ | kabul etmek | قَبُول | قَابِل
رَفَضَ | يَرْفُضُ | reddetmek | رَفْض | رَافِض
وَافَقَ | يُوَافِقُ | onaylamak, aynı fikirde olmak | مُوَافَقَة | مُوَافِق
طَارَ | يَطِيرُ | uçmak | طَيَرَان | طَائِر
ضَاعَ | يَضِيعُ | kaybolmak | ضَيَاع | ضَائِع
خَافَ | يَخَافُ | korkmak | خَوْف | خَائِف | Korkulan şey مِنْ ile söylenir: خَافَ مِنَ الْكَلْبِ.
اِبْتَسَمَ | يَبْتَسِمُ | gülümsemek | اِبْتِسَام | مُبْتَسِم
عَادَ | يَعُودُ | dönmek, geri gelmek | عَوْدَة | عَائِد
أَعَادَ | يُعِيدُ | tekrarlamak, geri vermek | إِعَادَة | مُعِيد
مَرَّ | يَمُرُّ | geçmek, uğramak | مُرُور | مَارّ
نَجَحَ | يَنْجَحُ | başarmak | نَجَاح | نَاجِح
فَازَ | يَفُوزُ | kazanmak (yarış, maç) | فَوْز | فَائِز
خَسِرَ | يَخْسَرُ | kaybetmek | خَسَارَة | خَاسِر
اِخْتَارَ | يَخْتَارُ | seçmek | اِخْتِيَار | مُخْتَار
سَقَطَ | يَسْقُطُ | düşmek | سُقُوط | سَاقِط
لَمَسَ | يَلْمِسُ | dokunmak | لَمْس | لَامِس
ذَاقَ | يَذُوقُ | tatmak | ذَوْق | ذَائِق
شَمَّ | يَشُمُّ | koklamak | شَمّ | شَامّ
شَعَرَ | يَشْعُرُ | hissetmek | شُعُور | شَاعِر | Hissedilen şey بِـ ile söylenir: أَشْعُرُ بِالْبَرْدِ. شَاعِر aynı zamanda "şair" demektir.
تَعِبَ | يَتْعَبُ | yorulmak | تَعَب | | Yorgun anlamında تَعْبَان ya da مُتْعَب kullanılır.
مَرِضَ | يَمْرَضُ | hastalanmak | مَرَض | | Hasta anlamında مَرِيض kullanılır.
فَرِحَ | يَفْرَحُ | sevinmek | فَرَح | | Sevinçli anlamında فَرِح ya da فَرْحَان kullanılır.
غَضِبَ | يَغْضَبُ | kızmak, öfkelenmek | غَضَب | غَاضِب
حَزِنَ | يَحْزَنُ | üzülmek | حُزْن | | Üzgün anlamında حَزِين kullanılır.
اِسْتَرَاحَ | يَسْتَرِيحُ | dinlenmek | اِسْتِرَاحَة | مُسْتَرِيح
اِحْتَفَلَ | يَحْتَفِلُ | kutlamak | اِحْتِفَال | مُحْتَفِل | Kutlanan şey بِـ ile söylenir: اِحْتَفَلَ بِالْعِيدِ.
جَمَعَ | يَجْمَعُ | toplamak | جَمْع | جَامِع
اِجْتَمَعَ | يَجْتَمِعُ | toplanmak, bir araya gelmek | اِجْتِمَاع | مُجْتَمِع
صَدَّقَ | يُصَدِّقُ | inanmak, doğrulamak | تَصْدِيق | مُصَدِّق
كَذَبَ | يَكْذِبُ | yalan söylemek | كَذِب | كَاذِب
اِعْتَذَرَ | يَعْتَذِرُ | özür dilemek | اِعْتِذَار | مُعْتَذِر
غَيَّرَ | يُغَيِّرُ | değiştirmek | تَغْيِير | مُغَيِّر
أَصْلَحَ | يُصْلِحُ | tamir etmek, düzeltmek | إِصْلَاح | مُصْلِح
اِسْتَحَمَّ | يَسْتَحِمُّ | banyo yapmak, duş almak | اِسْتِحْمَام | مُسْتَحِمّ
اِتَّفَقَ | يَتَّفِقُ | anlaşmak | اِتِّفَاق | مُتَّفِق
تَأَخَّرَ | يَتَأَخَّرُ | geç kalmak | تَأَخُّر | مُتَأَخِّر
زَرَعَ | يَزْرَعُ | ekmek (tohum), dikmek | زَرْع | زَارِع
بَقِيَ | يَبْقَى | kalmak | بَقَاء | بَاقٍ
تَخَرَّجَ | يَتَخَرَّجُ | mezun olmak | تَخَرُّج | مُتَخَرِّج
تَنَاوَلَ | يَتَنَاوَلُ | yemek, almak (yemek, ilaç) | تَنَاوُل | مُتَنَاوِل
ظَهَرَ | يَظْهَرُ | görünmek, ortaya çıkmak | ظُهُور | ظَاهِر
قَرَّرَ | يُقَرِّرُ | karar vermek | تَقْرِير | مُقَرِّر
اِسْتَأْجَرَ | يَسْتَأْجِرُ | kiralamak | اِسْتِئْجَار | مُسْتَأْجِر
حَجَزَ | يَحْجِزُ | yer ayırtmak | حَجْز | حَاجِز
فَحَصَ | يَفْحَصُ | muayene etmek, incelemek | فَحْص | فَاحِص
حَصَلَ | يَحْصُلُ | elde etmek, olmak | حُصُول | حَاصِل | "Elde etmek" anlamında عَلَى ile kullanılır: حَصَلَ عَلَى جَائِزَةٍ.
حَدَثَ | يَحْدُثُ | olmak, meydana gelmek | حُدُوث | حَادِث
حَلَمَ | يَحْلُمُ | rüya görmek, hayal etmek | حُلْم | حَالِم
أَخْبَرَ | يُخْبِرُ | haber vermek | إِخْبَار | مُخْبِر
شَارَكَ | يُشَارِكُ | katılmak, paylaşmak | مُشَارَكَة | مُشَارِك
مَارَسَ | يُمَارِسُ | yapmak (spor, meslek) | مُمَارَسَة | مُمَارِس
قَابَلَ | يُقَابِلُ | karşılaşmak, görüşmek | مُقَابَلَة | مُقَابِل
فَضَّلَ | يُفَضِّلُ | tercih etmek | تَفْضِيل | مُفَضِّل
تَمَنَّى | يَتَمَنَّى | dilemek, temenni etmek | تَمَنٍّ | مُتَمَنٍّ
قَضَى | يَقْضِي | geçirmek (vakit), hükmetmek | قَضَاء | قَاضٍ
اِهْتَمَّ | يَهْتَمُّ | ilgilenmek, önemsemek | اِهْتِمَام | مُهْتَمّ | İlgilenilen şey بِـ ile söylenir: يَهْتَمُّ بِالرِّيَاضَةِ.
اِشْتَاقَ | يَشْتَاقُ | özlemek | اِشْتِيَاق | مُشْتَاق | Özlenen kişi إِلَى ile söylenir: أَشْتَاقُ إِلَى أُمِّي.
اِحْتَرَمَ | يَحْتَرِمُ | saygı duymak | اِحْتِرَام | مُحْتَرِم
تَسَوَّقَ | يَتَسَوَّقُ | alışveriş yapmak | تَسَوُّق | مُتَسَوِّق
قَدَّمَ | يُقَدِّمُ | sunmak, takdim etmek | تَقْدِيم | مُقَدِّم
زَادَ | يَزِيدُ | artmak, artırmak | زِيَادَة | زَائِد
لَاحَظَ | يُلَاحِظُ | fark etmek, dikkat etmek | مُلَاحَظَة | مُلَاحِظ
عَالَجَ | يُعَالِجُ | tedavi etmek | مُعَالَجَة | مُعَالِج
أَفْطَرَ | يُفْطِرُ | orucunu açmak, iftar etmek | إِفْطَار | مُفْطِر
تَسَحَّرَ | يَتَسَحَّرُ | sahur yapmak | تَسَحُّر | مُتَسَحِّر
تَزَوَّجَ | يَتَزَوَّجُ | evlenmek | زَوَاج | مُتَزَوِّج
`;

/* Okunuşu kuraldan ayrılan fiiller: sözlükteki (Kelime bul) yazım esas alınır ki kelime sayfasıyla aynı görünsün */
const TL: Record<string, [mazi: string, muzari: string]> = {
  'رَجَعَ': ["race‘a", "yerci‘u"],
  'شَرِبَ': ["şeribe", "yeşrabu"],
  'فَتَحَ': ["fetaha", "yeftahu"],
  'أَغْلَقَ': ["ağlaka", "yuğliku"],
  'رَأَى': ["raâ", "yerâ"],
  'كَرِهَ': ["kerihe", "yekrahu"],
  'اِسْتَطَاعَ': ["istatâ‘a", "yestatî‘u"],
  'ضَحِكَ': ["dahike", "yadheku"],
  'طَبَخَ': ["tabaha", "yatbuhu"],
  'اِنْتَظَرَ': ["intezara", "yentaziru"],
  'بَحَثَ': ["bahase", "yebhasu"],
  'رَكَضَ': ["rakada", "yarkudu"],
  'تَوَضَّأَ': ["tevadda'e", "yetevadda'u"],
  'أَصْبَحَ': ["asbaha", "yusbihu"],
  'ظَنَّ': ["zanne", "yezunnu"],
  'رَقَصَ': ["rakasa", "yerkusu"],
  'اِسْتَمَعَ': ["istema‘a", "yestemi‘u"],
  'اِحْتَاجَ': ["ihtâce", "yehtâcu"],
  'نَظَّفَ': ["nazzafa", "yunazzıfu"],
  'رَتَّبَ': ["retteba", "yurettibu"],
  'رَفَضَ': ["rafada", "yarfudu"],
  'اِبْتَسَمَ': ["ibtesame", "yebtesimu"],
  'نَجَحَ': ["necaha", "yencehu"],
  'مَرِضَ': ["meride", "yemradu"],
  'فَرِحَ': ["feriha", "yefrahu"],
  'اِحْتَفَلَ': ["ihtefele", "yehtefilu"],
  'صَدَّقَ': ["saddaka", "yusaddiku"],
  'أَصْلَحَ': ["aslaha", "yuslihu"],
  'اِسْتَحَمَّ': ["istehamme", "yestehımmu"],
  'زَرَعَ': ["zera‘a", "yezra‘u"],
  'بَقِيَ': ["bakıye", "yebkâ"],
  'ظَهَرَ': ["zahara", "yazharu"],
  'حَجَزَ': ["hacaze", "yahcizu"]
};

export type Verb = {
  slug: string; ar: string; mu: string; tl: string; muTl: string;
  /** Türkçe mastar: "yazmak" */
  tr: string;
  masdar: string; masdarTl: string; fail: string; failTl: string; note: string;
};

export const VERBS: Verb[] = (() => {
  const used = new Set<string>();
  return DATA.trim().split('\n').map((l) => {
    const [ar, mu, tr, masdar = '', fail = '', note = ''] = l.normalize('NFC').split('|').map((x) => x.trim());
    const [tl, muTl] = TL[ar] ?? [readAr(ar), readAr(mu)];
    // Aynı okunuşlu fiiller çakışırsa anlamıyla ayrılır
    let slug = wordSlug(tl);
    if (used.has(slug)) slug += '-' + wordSlug(tr.split(/[ ,(]/)[0]);
    used.add(slug);
    return { slug, ar, mu, tl, muTl, tr, masdar, masdarTl: masdar && readAr(masdar), fail, failTl: fail && readAr(fail), note };
  });
})();

const BY_SLUG = new Map(VERBS.map((v) => [v.slug, v]));
export const verbBySlug = (slug: string) => BY_SLUG.get(slug) ?? null;

const cache = new Map<string, Conjugation>();
export function verbTable(v: Verb): Conjugation {
  let c = cache.get(v.slug);
  if (!c) cache.set(v.slug, (c = conjugate(v.ar, v.mu, { mazi: v.tl, muzari: v.muTl })));
  return c;
}

export type FormOf = { verb: Verb; tense: 'mazi' | 'muzari' | 'emir'; persons: number[] };
let formIndex: Map<string, FormOf> | null = null;
/** Çekimli bir yazımın hangi fiilin hangi kişisi olduğu: أُرِيدُ -> أَرَادَ, muzari, ben */
export function formOf(ar: string): FormOf | null {
  if (!formIndex) {
    formIndex = new Map();
    for (const verb of VERBS) {
      const c = verbTable(verb);
      for (const tense of ['mazi', 'muzari', 'emir'] as const) c[tense].forEach((x, i) => {
        const hit = formIndex!.get(x.ar);
        // Emir yalnızca muhatap kişilerdir: 6-11
        const person = tense === 'emir' ? i + 6 : i;
        if (!hit) formIndex!.set(x.ar, { verb, tense, persons: [person] });
        else if (hit.verb === verb && hit.tense === tense) hit.persons.push(person);
      });
    }
  }
  return formIndex.get(ar.normalize('NFC')) ?? null;
}
export const TENSE_TR = { mazi: 'geçmiş zaman (mazi)', muzari: 'şimdiki / geniş zaman (muzari)', emir: 'emir' } as const;
