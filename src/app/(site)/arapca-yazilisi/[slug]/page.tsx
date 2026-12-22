import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Ar, SayBtn } from '@/components/AppProvider';
import { Rich } from '@/components/GuideBody';
import { LetterByLetter, SpellingForms } from '@/components/Spelling';
import { letterNames } from '@/lib/ar-spelling';
import { GENDER, nameBySlug, nameFamily, NAMES } from '@/lib/names';
import { rootOf, spaced } from '@/lib/roots';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { primaryMeaning } from '@/lib/word-seo';
import { getWordPages } from '@/lib/words';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return NAMES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props) {
  const n = nameBySlug((await params).slug);
  if (!n) return { title: 'İsim bulunamadı', robots: { index: false } };
  return pageMeta({
    title: `${n.name} Arapça yazılışı: ${n.ar}`,
    description: `${n.name} isminin Arapça yazılışı ${n.ar}, okunuşu ${n.tl}. Anlamı: ${n.meaning}. Harekeli ve harekesiz biçimi, harf harf yazılışı.`,
    path: `/arapca-yazilisi/${n.slug}`, image: `/og?i=${n.slug}`, imageAlt: `${n.name}: ${n.ar}`, type: 'article'
  });
}

export default async function NamePage({ params }: Props) {
  const n = nameBySlug((await params).slug);
  if (!n) notFound();
  const family = nameFamily(n);
  // Sözlükte aynı kökten kelimeler: Kerim → kerem, ikram
  const words = n.root ? (await getWordPages()).filter((w) => rootOf(w.ar)?.letters === n.root).slice(0, 10) : [];
  // Alfabetik komşular: sayfalar arasında gezinmek için
  const i = NAMES.findIndex((x) => x.slug === n.slug);
  const near = [-3, -2, -1, 1, 2, 3].map((d) => NAMES[(i + d + NAMES.length) % NAMES.length]).filter((x) => !family.includes(x));
  const chip = 'px-3 py-1.5 rounded-xl bg-s3 border border-line2 inline-flex items-center gap-2 hover:border-lineh text-ink hover:text-ink';
  const h2 = 'm-0 text-[22px] font-bold tracking-tight';
  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-9">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['İsimlerin Arapça yazılışı', '/arapca-yazilisi/isimler'], [n.name, `/arapca-yazilisi/${n.slug}`]]))} />
      <nav aria-label="Sayfa yolu" className="-mb-3 text-sm text-faint flex flex-wrap gap-2">
        <Link href="/arapca-yazilisi" prefetch={false} className="text-mute hover:text-ink">Arapça yazılışı</Link><span>/</span><Link href="/arapca-yazilisi/isimler" prefetch={false} className="text-mute hover:text-ink">İsimler</Link><span>/</span><span className="text-soft">{n.name}</span>
      </nav>
      <section className="p-6 sm:p-8 rounded-[24px] bg-s3 border border-line flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-2 min-w-0">
            <h1 className="m-0 text-[32px] sm:text-[40px] font-bold tracking-tight leading-tight">{n.name} Arapça nasıl yazılır?</h1>
            <p className="m-0 text-lg text-mute">Okunuşu: <strong className="text-ink">{n.tl}</strong></p>
          </div>
          <div className="flex items-center gap-3"><span className="font-ar text-[54px] leading-[1.5] text-ink" lang="ar" dir="rtl">{n.ar}</span><SayBtn text={n.ar} cls="w-12 h-12" /></div>
        </div>
        <SpellingForms ar={n.ar} />
        {n.note && <p className="m-0 text-prose leading-relaxed"><Rich text={n.note} /></p>}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>Harf harf yazılışı</h2>
        <p className="m-0 text-mute leading-relaxed">Sağdan sola: {letterNames(n.ar)}.</p>
        <LetterByLetter ar={n.ar} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className={h2}>{n.name} isminin anlamı</h2>
        <p className="m-0 text-[17px] text-prose leading-relaxed">{n.name}, Türkiye’de {GENDER[n.g]} olarak kullanılır. Anlamı: <strong className="text-ink">{n.meaning}</strong>.{n.root && <> Kökü <span className="ar" lang="ar" dir="rtl">{spaced(n.root)}</span>.</>}</p>
        <p className="m-0 text-[17px] text-prose leading-relaxed">“Benim adım {n.name}” demek için: <Ar t={`اِسْمِي ${n.ar}`} className="text-[1.3em] text-ink" /> <span className="tl text-mute">(ismî {n.tl})</span></p>
      </section>

      {(family.length > 0 || words.length > 0) && (
        <section className="flex flex-col gap-4">
          <h2 className={h2}>Aynı kökten isimler ve kelimeler</h2>
          <div className="flex flex-wrap gap-2">
            {family.map((f) => <Link key={f.slug} href={`/arapca-yazilisi/${f.slug}`} prefetch={false} className={chip}><span className="font-semibold">{f.name}</span><span className="font-ar text-[19px]" lang="ar" dir="rtl">{f.ar}</span></Link>)}
            {words.map((w) => <Link key={w.slug} href={`/kelime/${w.slug}`} prefetch={false} className={chip}><span className="text-sm text-soft">{primaryMeaning(w.tr)}</span><span className="font-ar text-[19px]" lang="ar" dir="rtl">{w.ar}</span></Link>)}
          </div>
        </section>
      )}

      <section className="flex flex-col gap-4 pt-6 border-t border-line">
        <h2 className="m-0 text-lg font-bold">Diğer isimler</h2>
        <div className="flex flex-wrap gap-2">
          {near.map((f) => <Link key={f.slug} href={`/arapca-yazilisi/${f.slug}`} prefetch={false} className={chip}><span className="font-semibold">{f.name}</span><span className="font-ar text-[19px]" lang="ar" dir="rtl">{f.ar}</span></Link>)}
          <Link href="/arapca-yazilisi/isimler" prefetch={false} className={chip}>Bütün isimler</Link>
        </div>
      </section>
    </div>
  );
}
