import Link from 'next/link';
import { notFound } from 'next/navigation';
import OpenList from '@/components/lists/OpenList';
import { READY_LISTS, readyList, unitNewWords } from '@/lib/ready-lists';
import { listSeo, unitList } from '@/lib/list-seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { readyWords } from '@/lib/words';
import { breadcrumbLd, jsonLd, NOINDEX, pageMeta } from '@/lib/seo';
import { gradeSlug } from '@/lib/school-units';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return READY_LISTS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Params) {
  const l = readyList((await params).slug);
  if (!l) return { title: 'Liste bulunamadı', robots: { index: false } };
  // Okul ünitelerinin kelimeleri sınıf sayfasında da var: aramada o sayfa çıksın. Kurs kitabının ünite listelerini kimse adıyla aramaz
  return { ...pageMeta({ title: listSeo(l).title, description: `${l.description} ${l.words.length} kelime, okunuşu ve sesiyle; kartlar, test ve oyunlarla üyeliksiz çalış.`, path: `/hazir-listeler/${l.slug}` }), ...(l.grade || unitList(l) ? { robots: NOINDEX } : {}) };
}

export default async function ReadyListPage({ params }: Params) {
  const l = readyList((await params).slug);
  if (!l) notFound();
  const words = await readyWords(l.words);
  // Kitap ünite listesinde bu ünitede ilk kez geçen kelimeler işaretlenir ("yalnızca yeni" seçimi için)
  const fresh = new Set(unitNewWords(l) ?? []);
  const others = READY_LISTS.filter((x) => x.group === l.group && x.slug !== l.slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Hazır listeler', '/hazir-listeler'], [l.title, `/hazir-listeler/${l.slug}`]]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: `${l.title} (Arapça)`, description: l.description,
        hasDefinedTerm: words.map((w) => ({ '@type': 'DefinedTerm', name: w.ar, description: w.tr, alternateName: w.tl })),
        publisher: { '@type': 'Organization', name: SITE_NAME }
      }).replace(/</g, '\\u003c') }} />
      <OpenList store={l.slug} page={`/hazir-listeler/${l.slug}`} title={l.title} words={words.map((w) => (fresh.has(w.ar) ? { ...w, fresh: true as const } : w))}
        copyUrl={`/api/ready/${l.slug}/copy`} live={`/canli?hazir=${l.slug}`} sheet={`/calisma-kagidi/${l.slug}`}
        intro={<>
          <nav aria-label="Sayfa yolu" className="text-[15px] text-mute flex flex-wrap gap-x-2"><Link href="/hazir-listeler" prefetch={false} className="text-mute hover:text-ink">Hazır listeler</Link><span aria-hidden="true">/</span><span className="text-soft">{l.title}</span></nav>
          <div className="flex flex-col gap-2">
            <h1 className="m-0 text-[32px] sm:text-[46px] leading-[1.12] font-bold tracking-tight">{listSeo(l).h1}</h1>
            <p className="m-0 text-[17px] text-mute leading-relaxed max-w-[720px]">{words.length} kelime, hepsi sesli. {l.description}</p>
          </div>
        </>}
        after={<>
          {l.grade && <p className="m-0"><Link href={`/calisma-kagidi/${gradeSlug(l.grade)}`} prefetch={false} className="font-semibold">{l.grade}. sınıfın bütün üniteleri ve çalışma kâğıtları</Link></p>}
          {others.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="m-0 text-[20px] font-bold">Aynı gruptaki diğer listeler</h2>
              <div className="flex flex-wrap gap-2">
                {others.map((o) => <Link key={o.slug} href={`/hazir-listeler/${o.slug}`} prefetch={false} className="px-4 min-h-11 py-1.5 rounded-[20px] bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">{o.title}</Link>)}
              </div>
            </section>
          )}
        </>} />
    </>
  );
}
