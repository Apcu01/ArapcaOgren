import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Rich } from '@/components/GuideBody';
import { tokenKeys, wordKeys } from '@/lib/example-match';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { BASMALA, SURAHS, surahBySlug } from '@/lib/surahs';
import { primaryMeaning } from '@/lib/word-seo';
import { getWordPages } from '@/lib/words';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SURAHS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = surahBySlug((await params).slug);
  if (!s) return { title: 'Sure bulunamadı', robots: { index: false } };
  return pageMeta({
    title: `${s.name} suresi kelime kelime anlamı, Arapçası ve okunuşu`,
    description: `${s.name} suresinin harekeli Arapçası, okunuşu ve her kelimesinin Türkçe anlamı. ${s.verses.length} ayet: ${s.verses[0].tr}`,
    path: `/kisa-sureler/${s.slug}`, type: 'article'
  });
}

export default async function SurahPage({ params }: Props) {
  const s = surahBySlug((await params).slug);
  if (!s) notFound();
  // Surede geçen, sitede sayfası olan kelimeler (harfler ve tek heceliler hariç)
  const pages = new Map((await getWordPages()).filter((w) => !['harf', ''].includes(w.type) || w.topics.length).map((w) => [wordKeys(w.ar).join(' '), w]));
  const words = [...new Set(s.verses.flatMap((v) => v.ar.split(' ').flatMap((t) => tokenKeys(t).flatMap((k) => (k.length > 3 ? pages.get(k) ?? [] : [])))))].slice(0, 14);
  const h2 = 'm-0 text-[22px] font-bold tracking-tight';
  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Kısa sureler', '/kisa-sureler'], [`${s.name} suresi`, `/kisa-sureler/${s.slug}`]]))} />
      <nav aria-label="Sayfa yolu" className="-mb-2 text-sm text-faint flex flex-wrap gap-2">
        <Link href="/kisa-sureler" prefetch={false} className="text-mute hover:text-ink">Kısa sureler</Link><span>/</span><span className="text-soft">{s.name}</span>
      </nav>
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[32px] sm:text-[40px] leading-tight font-bold tracking-tight">{s.name} suresi: kelime kelime anlamı</h1>
        <p className="m-0 text-mute">Kur’an’ın {s.n}. suresi, {s.verses.length} ayet. Adının anlamı: {s.mean}.</p>
        <p className="m-0 text-prose leading-relaxed"><Rich text={s.note} /></p>
      </div>

      {s.n !== 1 && <p className="m-0 text-center text-[28px] leading-[1.9] font-ar text-soft" lang="ar" dir="rtl">{BASMALA}</p>}
      <ol className="m-0 p-0 list-none flex flex-col gap-5">
        {s.verses.map((v, i) => (
          <li key={i} className="p-5 sm:p-6 rounded-[20px] bg-s3 border border-line flex flex-col gap-4">
            <span className="text-xs font-bold tracking-[.08em] uppercase text-lab">{i + 1}. ayet</span>
            {/* Kelime kutuları sağdan sola dizilir; Kur'an metni harekesiz gösterim ayarından etkilenmez */}
            <ul className="m-0 p-0 list-none flex flex-wrap gap-2" dir="rtl" aria-label={v.ar}>
              {v.ar.split(' ').map((w, j) => (
                <li key={j} className="px-3 py-2 rounded-xl bg-s1 border border-line2 flex flex-col items-center text-center max-w-[170px]">
                  <span className="font-ar text-[29px] leading-[1.75] text-ink whitespace-nowrap" lang="ar">{w}</span>
                  <span className="text-[13px] leading-snug text-mute" dir="ltr">{v.w[j]}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 text-mute2">{v.tl}</p>
            <p className="m-0 text-lg text-ink leading-relaxed">{v.tr}</p>
          </li>
        ))}
      </ol>

      {words.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className={h2}>Bu surede geçen kelimeler</h2>
          <div className="flex flex-wrap gap-2">
            {words.map((w) => (
              <Link key={w.slug} href={`/kelime/${w.slug}`} prefetch={false} className="px-3 py-1.5 rounded-xl bg-s3 border border-line2 inline-flex items-center gap-2 hover:border-lineh text-ink hover:text-ink">
                <span className="font-ar text-[19px]" lang="ar" dir="rtl">{w.ar}</span><span className="text-sm text-soft">{primaryMeaning(w.tr)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <section className="flex flex-col gap-3">
        <h2 className={h2}>Öteki sureler</h2>
        <div className="flex flex-wrap gap-2">
          {SURAHS.filter((x) => x !== s).map((x) => <Link key={x.slug} href={`/kisa-sureler/${x.slug}`} prefetch={false} className="px-4 h-10 rounded-full bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">{x.name}</Link>)}
        </div>
      </section>
      <p className="m-0 text-sm text-mute2 leading-relaxed">
        Arapça metin: <a href="https://tanzil.net" rel="noopener">Tanzil Projesi</a>. Kelime karşılıkları dil öğrenmek içindir, meal yerine geçmez; meal ve tefsir için <a href="https://kuran.diyanet.gov.tr" rel="noopener">Diyanet’in Kur’an sayfasına</a> bak. Hata görürsen lütfen bildir.
      </p>
    </div>
  );
}
