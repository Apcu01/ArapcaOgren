import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReadyListBody from '@/components/lists/ReadyListBody';
import { READY_LISTS, readyList, unitNewWords } from '@/lib/ready-lists';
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
  // Okul ünitelerinin kelimeleri sınıf sayfasında da var: aramada o sayfa çıksın
  return { ...pageMeta({ title: `${l.title}: Arapça kelime listesi`, description: `${l.description} ${l.words.length} kelime, okunuşu ve sesiyle.`, path: `/hazir-listeler/${l.slug}` }), ...(l.grade ? { robots: NOINDEX } : {}) };
}

export default async function ReadyListPage({ params }: Params) {
  const l = readyList((await params).slug);
  if (!l) notFound();
  const words = await readyWords(l.words);
  // Kitap ünite listesinde bu ünitede ilk kez geçen kelimeler işaretlenir ("yalnızca yeni" seçimi için)
  const fresh = new Set(unitNewWords(l) ?? []);
  const others = READY_LISTS.filter((x) => x.group === l.group && x.slug !== l.slug);
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Hazır listeler', '/hazir-listeler'], [l.title, `/hazir-listeler/${l.slug}`]]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: `${l.title} (Arapça)`, description: l.description,
        hasDefinedTerm: words.map((w) => ({ '@type': 'DefinedTerm', name: w.ar, description: w.tr, alternateName: w.tl })),
        publisher: { '@type': 'Organization', name: SITE_NAME }
      }).replace(/</g, '\\u003c') }} />
      <Link href="/hazir-listeler" className="self-start text-sm text-mute hover:text-ink">← Hazır listeler</Link>
      <ReadyListBody slug={l.slug} words={words.map((w) => (fresh.has(w.ar) ? { ...w, fresh: true as const } : w))} intro={<>
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Hazır liste · {l.group}</span>
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 text-[30px] sm:text-[38px] leading-tight font-bold tracking-tight">{l.title}</h1>
          <span className="text-mute">{words.length} kelime · {l.description}</span>
        </div>
        <p className="m-0 text-soft leading-relaxed max-w-[640px]">Listeyi kendi listelerine kopyala; kartlarla, adım adım öğrenerek, testlerle ve oyunlarla çalış. Kopya senin olur, istediğin kelimeyi ekleyip çıkarabilirsin.</p>
        <span className="flex flex-wrap gap-x-6 gap-y-1 font-semibold">
          <Link href={`/calisma-kagidi/${l.slug}`} prefetch={false}>Çalışma kâğıdı yazdır</Link>
          {l.grade && <Link href={`/calisma-kagidi/${gradeSlug(l.grade)}`} prefetch={false}>{l.grade}. sınıfın bütün üniteleri</Link>}
        </span>
      </>} />

      {others.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="m-0 text-[20px] font-bold">Aynı gruptaki diğer listeler</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((o) => <Link key={o.slug} href={`/hazir-listeler/${o.slug}`} className="px-4 min-h-10 py-1.5 rounded-[20px] bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">{o.title}</Link>)}
          </div>
        </section>
      )}
    </div>
  );
}
