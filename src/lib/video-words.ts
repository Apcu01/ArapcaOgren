/* ---------- Videolardaki kelimeler (/video) ----------
   Instagram ve TikTok videolarında geçen kelimeler; profildeki bağlantı bu sayfaya gelir. Her kaydın ilk kelimesi videonun
   asıl kelimesidir. on: videonun çıktığı an; sayfa bir saat önbellekte kaldığı için kayıt biraz erken görünür (EARLY).
   Sesleri scripts/audio-texts.ts toplar. */
import type { QuizItem } from './word-quiz';
import { seeded } from './worksheet';

export type VideoWord = { ar: string; tl: string; tr: string };
export type VideoEntry = {
  id: string;
  /** Yayın anı, Türkiye saatiyle */
  on: string;
  title: string;
  /** Türkçede duyulduğu sanılan söz ("eyne" için ayna) */
  heard?: string;
  words: VideoWord[];
  /** Kelimesi olmayan harf videolarında kısa anlatım; {{ }} içi Arapça */
  note?: string;
  link?: { href: string; label: string };
};

const w = (ar: string, tl: string, tr: string): VideoWord => ({ ar, tl, tr });
const at = (day: string, hour: 13 | 20) => `${day}T${hour}:00:00+03:00`;
const ALPHABET = { href: '/alfabe', label: 'Bütün harfleri öğren' };

/** Çıkış sırasıyla, eskiden yeniye. Her gün 13.00'te bir kelime videosu, 20.00'de bir zil bölümü */
export const VIDEO_WORDS: VideoEntry[] = [
  { id: 'nar', on: at('2026-12-25', 13), title: 'Lokantada "nar!" diye bağırdı', heard: 'nar (meyve)', words: [w('نَار', 'nâr', 'ateş'), w('رُمَّان', 'rummân', 'nar')] },
  { id: 'kum', on: at('2026-12-26', 13), title: 'Plajda "kum!" diye bağırdılar', heard: 'kum', words: [w('قُمْ', 'kum', 'kalk'), w('رَمْل', 'reml', 'kum')] },
  { id: 'sene-saide', on: at('2026-12-26', 20), title: 'Yılbaşında "sene saîde!" dedi', heard: 'Saide adında biri', words: [w('سَنَة سَعِيدَة', 'sene sa‘îde', 'mutlu yıllar'), w('سَنَة', 'sene', 'yıl')] },
  { id: 'eyne', on: at('2026-12-27', 13), title: 'Turist "eyne?" diye sordu', heard: 'ayna', words: [w('أَيْنَ', 'eyne', 'nerede'), w('فُنْدُق', 'funduk', 'otel')] },
  { id: 'kelb', on: at('2026-12-27', 20), title: 'Sevgilisine "kelb!" dedi', heard: 'kalbim', words: [w('كَلْب', 'kelb', 'köpek'), w('قَلْب', 'kalb', 'kalp')] },
  { id: 'hammam', on: at('2026-12-28', 13), title: 'Turist "hammâm?" diye sordu', heard: 'hamam', words: [w('حَمَّام', 'hammâm', 'tuvalet, banyo'), w('خَلَاص', 'halâs', 'bitti, tamam')] },
  { id: 'isimler', on: at('2026-12-28', 20), title: 'Bu isimler ne demek?', words: [w('سَعِيد', 'se‘îd', 'mutlu (Sait)'), w('جَمِيل', 'cemîl', 'güzel (Cemil)'), w('كَرِيم', 'kerîm', 'cömert (Kerim)'), w('لَطِيف', 'latîf', 'nazik (Latif)'), w('وَاحِد', 'vâhid', 'bir (Vahit)')] },
  { id: 'cemel', on: at('2026-12-29', 13), title: 'Çölde "cemel!" diye bağırdılar', heard: 'Cemal', words: [w('جَمَل', 'cemel', 'deve'), w('جَمَال', 'cemâl', 'güzellik')] },
  { id: 'zil', on: at('2026-12-29', 20), title: 'Zili çaldıran kelimeler', words: [w('كَلِمَة', 'kelime', 'kelime'), w('خَيْر', 'hayr', 'iyilik (hayır)'), w('يَعْنِي', 'ya‘nî', 'yani'), w('مَثَلًا', 'meselen', 'mesela'), w('تَمَام', 'temâm', 'tamam'), w('لُطْفًا', 'lutfen', 'lütfen'), w('حَلَال', 'halâl', 'helal'), w('جُمْلَة', 'cumle', 'cümle')], link: { href: '/turkcedeki-arapca', label: 'Türkçedeki bütün Arapça kelimeler' } },
  { id: 'bakar', on: at('2026-12-30', 13), title: 'Garsona "bakar mısın?" dedi', heard: 'bakmak', words: [w('بَقَر', 'bakar', 'sığır'), w('بَقَرَة', 'bakara', 'inek')] },
  { id: 'zil-2', on: at('2026-12-30', 20), title: 'Yorumlarınızı zille sınadık', words: [w('دُولَاب', 'dûlâb', 'dolap'), w('مَرْحَبًا', 'merhaben', 'merhaba'), w('سَلَام', 'selâm', 'barış, selam'), w('آدَم', 'âdem', 'Âdem (adam)')], link: { href: '/turkcedeki-arapca', label: 'Türkçedeki bütün Arapça kelimeler' } },
  { id: 'pas', on: at('2026-12-31', 13), title: 'Pas vermeyen altı harf', words: [], note: '{{ا د ذ ر ز و}} kendinden sonraki harfe bağlanmaz.', link: ALPHABET },
  { id: 'batta', on: at('2026-12-31', 20), title: 'Teknede "batta!" diye bağırdılar', heard: 'battı', words: [w('بَطَّة', 'batta', 'ördek')] },
  { id: 'yemin', on: at('2027-01-01', 13), title: 'Navigasyon "yemîn" dedi', heard: 'yemin', words: [w('يَمِين', 'yemîn', 'sağ'), w('يَسَار', 'yesâr', 'sol')] },
  { id: 'siparis', on: at('2027-01-01', 20), title: 'Arapça kelime söylemeden sipariş ver', words: [w('مَرْحَبًا', 'merhaben', 'merhaba'), w('قَهْوَة', 'kahve', 'kahve'), w('عَجَبًا', '‘aceben', 'acaba'), w('كَبَاب', 'kebâb', 'kebap'), w('حِسَاب', 'hisâb', 'hesap'), w('عَافِيَة', '‘âfiye', 'sağlık (afiyet)')] },
  { id: 'kayip-p', on: at('2027-01-02', 13), title: 'Arapçada P harfi yok', words: [w('بُرْتُقَال', 'burtukâl', 'portakal'), w('بَطَاطِس', 'batâtıs', 'patates'), w('بَنْطَلُون', 'bantalûn', 'pantolon')] },
  { id: 'kiz-isteme', on: at('2027-01-02', 20), title: 'Arapça kelimeye bir kaşık tuz', words: [w('مُهَنْدِس', 'muhendis', 'mühendis'), w('مَعَاش', 'ma‘âş', 'geçim, maaş'), w('كِرَاء', "kirâ'", 'kira'), w('سَبَب', 'sebeb', 'sebep'), w('زِيَارَة', 'ziyâra', 'ziyaret'), w('مَعْلُوم', 'ma‘lûm', 'bilinen (malum)'), w('خَيْر', 'hayr', 'iyilik (hayır)')] },
  { id: 'ene', on: at('2027-01-03', 13), title: 'Kapıdaki "ene!" dedi', heard: 'ana', words: [w('أَنَا', 'ene', 'ben'), w('أُمّ', 'umm', 'anne')] },
  { id: 'berber', on: at('2027-01-03', 20), title: 'Arapça kelime söyleyen kel kalır', words: [w('خَفِيف', 'hafîf', 'hafif'), w('مِقَصّ', 'mikass', 'makas'), w('صِفْر', 'sıfr', 'sıfır'), w('أَمَان', 'emân', 'güven (aman)'), w('إِمْدَاد', 'imdâd', 'yardım gönderme (imdat)'), w('سَاعَة', 'sâ‘a', 'saat'), w('شَيْء', "şey'", 'şey'), w('صِحَّة', 'sıhha', 'sağlık (sıhhat)')] },
  { id: 'dort-harf', on: at('2027-01-04', 13), title: 'Dört harf, 20 saniye', words: [], note: '{{ب}} be, {{ت}} te, {{ث}} se, {{ن}} nun: gövdeleri benzer, noktaları ayırır.', link: ALPHABET },
  { id: 'ebi', on: at('2027-01-05', 13), title: 'Kayıp çocuk "ebî!" dedi', heard: 'abi', words: [w('أَبِي', 'ebî', 'babam'), w('أَخِي', 'ahî', 'kardeşim')] },
  { id: 'dayf', on: at('2027-01-06', 13), title: 'Misafirlikte "dayf!" dediler', heard: 'zayıf', words: [w('ضَيْف', 'dayf', 'misafir'), w('كُلْ', 'kul', 'ye'), w('حَلْوَى', 'halvâ', 'tatlı')] },
  { id: 'ayn', on: at('2027-01-07', 13), title: 'Ayn belgeseli', words: [w('عَقْل', '‘akl', 'akıl'), w('شِعْر', 'şi‘r', 'şiir'), w('جَامِع', 'câmi‘', 'cami')], link: ALPHABET },
  { id: 'fulus', on: at('2027-01-08', 13), title: 'Kasiyer "fulûs!" dedi', heard: 'polis', words: [w('فُلُوس', 'fulûs', 'para'), w('شُرْطَة', 'şurta', 'polis')] },
  { id: 'zehr', on: at('2027-01-09', 13), title: 'Çayına "zehr" koydular', heard: 'zehir', words: [w('زَهْر', 'zehr', 'çiçek'), w('سُمّ', 'summ', 'zehir')] },
  { id: 'mase', on: at('2027-01-10', 13), title: 'Kral "mâse" verdi', heard: 'masa', words: [w('مَاسَة', 'mâse', 'elmas'), w('طَاوِلَة', 'tâvile', 'masa')] },
  { id: 'kok', on: at('2027-01-11', 13), title: 'Üç harften beş kelime', words: [w('كِتَاب', 'kitâb', 'kitap'), w('كَاتِب', 'kâtib', 'yazar'), w('مَكْتُوب', 'mektûb', 'yazılmış, mektup'), w('مَكْتَب', 'mekteb', 'büro, çalışma masası')] },
  { id: 'musaade', on: at('2027-01-12', 13), title: '"Musâade!" diye bağırdı', heard: 'müsaade', words: [w('مُسَاعَدَة', 'musâ‘ade', 'yardım')] },
  { id: 'sehl', on: at('2027-01-13', 13), title: 'Hoca "sınav sehl" dedi', heard: 'sahil', words: [w('سَهْل', 'sehl', 'kolay'), w('صَعْب', 'sa‘b', 'zor')] },
  { id: 'mumtaz', on: at('2027-01-14', 13), title: 'Kâğıtta "mümtâz" yazıyordu', heard: 'Mümtaz', words: [w('مُمْتَاز', 'mumtâz', 'mükemmel')] },
  { id: 'sagir', on: at('2027-01-15', 13), title: 'Mağazada "sağîr!" dediler', heard: 'sağır', words: [w('صَغِير', 'sağîr', 'küçük'), w('كَبِير', 'kebîr', 'büyük')] },
  { id: 'teal', on: at('2027-01-16', 13), title: 'Pazarcı "teâl!" dedi', heard: 'al', words: [w('تَعَالَ', 'te‘âle', 'gel'), w('خُذْ', 'huz', 'al')] }
];

/** Sayfa ve Cloudflare kopyası birer saat eski olabilir: video çıktığında kelimesi hazır dursun */
const EARLY = 3 * 3600e3;

/** Çıkmış videolar, yeniden eskiye */
export const shownVideos = (now = Date.now()) => VIDEO_WORDS.filter((v) => Date.parse(v.on) - EARLY <= now).reverse();

/** Yanlış anlaşılan kelimelerden dört soru: şıklardan biri hep sanılan söz ("eyne" için ayna). Son videonun kelimesi
    denemenin hemen üstünde anlamıyla durduğu için, yeterince kelime varsa sorulmaz */
export function videoQuiz(shown: VideoEntry[], count = 4): QuizItem[] {
  const pool = shown.filter((v) => v.heard);
  const from = pool.length > count && pool[0] === shown[0] ? 1 : 0;
  return pool.slice(from, from + count).map((v) => {
    const q = v.words[0];
    const others = pool.filter((x) => x !== v).map((x) => x.words[0].tr).filter((t) => t !== q.tr && t !== v.heard);
    const options = seeded([q.tr, v.heard!, ...others.slice(0, 2)], [...v.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7));
    return { kind: 'anlam' as const, ar: q.ar, tl: q.tl, tr: q.tr, options, answer: options.indexOf(q.tr) };
  });
}

/** Seslendirilecek metinler */
export const videoTexts = () => [...new Set(VIDEO_WORDS.flatMap((v) => v.words.map((x) => x.ar)))];
