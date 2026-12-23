import Link from 'next/link';
import FaqList from '@/components/FaqList';
import SpellingSearch from '@/components/SpellingSearch';
import type { Faq } from '@/lib/faq';
import { NAMES } from '@/lib/names';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { primaryMeaning } from '@/lib/word-seo';
import { getWordPages } from '@/lib/words';

export const metadata = pageMeta({
  title: 'Arapça yazılışı: Kelimeler, isimler ve dualar Arapça nasıl yazılır?',
  description: 'Türkçe kelimeyi ya da ismi yaz, Arapça yazılışını gör ve kopyala. Harekeli ve harekesiz biçimi, okunuşu ve harf harf yazılışıyla kelimeler, isimler ve maşallah, inşallah gibi ifadeler.',
  path: '/arapca-yazilisi'
});

// Öne çıkan kelimeler (Arapça yazımıyla bulunur; sözlükte olmayan atlanır)
const GROUPS: [id: string, title: string, words: string[]][] = [
  ['dini-ifadeler', 'Dualar ve dinî ifadeler', ['بِسْمِ اللّٰهِ', 'مَا شَاءَ اللّٰهُ', 'إِنْ شَاءَ اللّٰهُ', 'الْحَمْدُ لِلّٰهِ', 'سُبْحَانَ اللّٰهِ', 'بَارَكَ اللّٰهُ فِيكَ', 'جَزَاكَ اللّٰهُ خَيْرًا', 'السَّلَامُ عَلَيْكُمْ', 'وَعَلَيْكُمُ السَّلَامُ', 'فِي أَمَانِ اللّٰهِ']],
  ['sik-arananlar', 'En çok aranan kelimeler', ['كِتَاب', 'حُبّ', 'أُحِبُّ', 'أُمّ', 'أَب', 'جَدّ', 'جَدَّة', 'أَخ', 'أُخْت', 'عَائِلَة', 'قَلْب', 'حَيَاة', 'سَلَام', 'صَبْر', 'جَامِع', 'نُور', 'قَمَر', 'شَمْس', 'وَرْدَة', 'مَسْجِد', 'مَدْرَسَة', 'مُعَلِّم', 'إِمَام', 'صَدِيق', 'مَرْحَبًا', 'شُكْرًا']],
  ['ulkeler', 'Ülkeler', ['تُرْكِيَا', 'فِلَسْطِين', 'مِصْر', 'الْعِرَاق', 'سُورِيَا', 'السُّعُودِيَّة', 'الْأُرْدُنّ', 'لُبْنَان', 'الْمَغْرِب', 'تُونِس', 'قَطَر', 'الْيَمَن', 'السُّودَان', 'لِيبِيَا', 'الْجَزَائِر', 'الْكُوَيْت', 'أَلْمَانِيَا', 'فَرَنْسَا', 'إِسْبَانِيَا']]
];
const POPULAR = ['ahmet', 'mehmet', 'muhammed', 'mustafa', 'ali', 'huseyin', 'omer', 'yusuf', 'fatma', 'ayse', 'zeynep', 'emine', 'hatice', 'elif', 'meryem', 'zehra', 'esra', 'busra'];

const FAQ: Faq[] = [
  { q: 'Bir Türkçe kelimenin Arapça yazılışını nasıl bulurum?', a: 'Sayfanın başındaki kutuya kelimenin Türkçesini yaz. Arapça karşılığı, okunuşu ve kopyalama düğmesi hemen altında çıkar. Kelimeye dokununca harf harf yazılışını ve sesini bulursun.' },
  { q: 'Harekeli mi harekesiz mi yazmalıyım?', a: 'Kitap, gazete ve mesajlarda Arapça harekesiz yazılır. Harekeli yazım doğru okumak içindir; dua metinlerinde, ders kitaplarında ve çocuk kitaplarında kullanılır.' },
  { q: 'Türkçe bir kelimeyi Arap harfleriyle yazmak onu Arapça yapar mı?', a: 'Hayır. “Kalem” gibi Arapça kökenli kelimeler dışında kelimenin Arapça karşılığını bulmak gerekir: “ev” Arapçada beyt demektir. Yalnızca özel isimler sese göre yazılır.' },
  { q: 'Dövme, hediye ya da tabela için kullanabilir miyim?', a: 'Yazıyı buradan kopyalayabilirsin. Kalıcı bir yere yazdırmadan önce harflerin birbirine bitişik ve sağdan sola göründüğünü denetle: bazı tasarım programları Arapça harfleri ayırır ya da ters çevirir.' }
];

export default async function SpellingHubPage() {
  const words = new Map((await getWordPages()).map((w) => [w.ar, w]));
  const groups = GROUPS.map(([id, title, list]) => ({ id, title, items: list.flatMap((ar) => words.get(ar) ?? []) })).filter((g) => g.items.length);
  const names = POPULAR.flatMap((s) => NAMES.find((n) => n.slug === s) ?? []);
  const chip = 'cat flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-s3 border border-line text-ink hover:text-ink';
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Arapça yazılışı', '/arapca-yazilisi']]))} />
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Arapça nasıl yazılır?</h1>
        <p className="m-0 text-lg text-mute max-w-[680px] leading-relaxed">Türkçe bir kelime ya da isim yaz; Arapça yazılışını, okunuşunu gör ve kopyala.</p>
      </div>
      <SpellingSearch />

      <section aria-labelledby="isimler" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="isimler" className="m-0 text-[24px] font-bold tracking-tight">İsimlerin Arapça yazılışı</h2>
          <Link href="/arapca-yazilisi/isimler" className="text-sm font-semibold">{NAMES.length} ismin hepsi</Link>
        </div>
        <ul className="m-0 p-0 list-none grid gap-2 grid-cols-[repeat(auto-fill,minmax(min(200px,100%),1fr))]">
          {names.map((n) => <li key={n.slug}><Link href={`/arapca-yazilisi/${n.slug}`} prefetch={false} className={chip}><span className="font-semibold">{n.name}</span><span className="font-ar text-[21px]" lang="ar" dir="rtl">{n.ar}</span></Link></li>)}
        </ul>
      </section>

      <Link href="/arapca-yazilisi/dini-ifadeler" className="cat p-5 rounded-2xl bg-s5 border border-transparent text-ink hover:text-ink flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <span className="flex-[1_1_260px] flex flex-col gap-1"><b className="text-lg">Dinî ifadelerin Arapça yazılışı</b><span className="text-mute">Maşallah, inşallah, hayırlı cumalar, Allah razı olsun: yazılışı, anlamı ve cevabı</span></span>
        <span className="font-ar text-[28px] text-acct" lang="ar" dir="rtl">مَا شَاءَ اللّٰهُ</span>
      </Link>

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="gec flex flex-col gap-4">
          <h2 id={g.id} className="m-0 text-[24px] font-bold tracking-tight">{g.title}</h2>
          <ul className="m-0 p-0 list-none grid gap-2 grid-cols-[repeat(auto-fill,minmax(min(240px,100%),1fr))]">
            {g.items.map((w) => <li key={w.slug}><Link href={`/kelime/${w.slug}`} prefetch={false} className={chip}><span className="font-semibold">{primaryMeaning(w.tr)}</span><span className="font-ar text-[21px]" lang="ar" dir="rtl">{w.ar}</span></Link></li>)}
          </ul>
        </section>
      ))}

      <section aria-labelledby="kurallar" className="flex flex-col gap-3 leading-relaxed text-soft text-[17px]">
        <h2 id="kurallar" className="m-0 text-[24px] font-bold text-ink tracking-tight">Arapça yazarken bilmen gerekenler</h2>
        <ul className="m-0 pl-5 list-disc flex flex-col gap-2">
          <li>Yazı sağdan sola gider ve harfler birbirine bitişir. Yalnızca <span className="ar" lang="ar" dir="rtl">ا د ذ ر ز و</span> harfleri kendinden sonrakine bağlanmaz.</li>
          <li>Kısa ünlüler (e, i, u) harf olarak yazılmaz, <Link href="/rehber/harekeler">harekelerle</Link> gösterilir. Uzun ünlüler ise elif, ye ve vav ile yazılır.</li>
          <li>Arapçada p, ç ve j sesleri yoktur; büyük harf de yoktur.</li>
          <li>Harfleri tek tek tanımak için <Link href="/alfabe">Arap alfabesi</Link> sayfasına, bilgisayarda yazmak için <Link href="/alfabe/klavye">Arapça klavye</Link> alıştırmasına bak.</li>
        </ul>
      </section>
      <FaqList items={FAQ} />
    </div>
  );
}
