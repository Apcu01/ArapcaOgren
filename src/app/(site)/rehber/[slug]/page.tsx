import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import FaqList from '@/components/FaqList';
import { GuideBlock } from '@/components/GuideBody';
import { GUIDES, guideBySlug, readMinutes } from '@/lib/guides';
import { pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params) {
  const g = guideBySlug((await params).slug);
  if (!g) return { title: 'Yazı bulunamadı', robots: { index: false } };
  return pageMeta({ title: g.title, description: g.desc, path: `/rehber/${g.slug}`, type: 'article' });
}

const day = (s: string) => new Date(s + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function GuidePage({ params }: Params) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const base = siteOrigin();
  const url = `${base}/rehber/${g.slug}`;
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.desc, inLanguage: 'tr',
      datePublished: g.published, dateModified: g.updated, mainEntityOfPage: url, image: `${base}/og`,
      author: { '@type': 'Organization', name: SITE_NAME, url: base }, publisher: { '@type': 'Organization', name: SITE_NAME, url: base }
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Rehber', item: `${base}/rehber` },
        { '@type': 'ListItem', position: 2, name: g.short, item: url }
      ]
    }
  ];
  return (
    <article className="max-w-[820px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <header className="flex flex-col gap-3">
        <nav aria-label="Konum" className="text-sm text-faint flex flex-wrap gap-1.5">
          <Link href="/rehber">Rehber</Link><span aria-hidden>›</span><span className="text-mute">{g.short}</span>
        </nav>
        <h1 className="m-0 text-[32px] sm:text-[42px] leading-tight font-bold tracking-tight">{g.title}</h1>
        <p className="m-0 text-lg text-mute leading-relaxed">{g.intro}</p>
        <p className="m-0 text-sm text-faint">{readMinutes(g)} dakikalık okuma · Güncelleme: <time dateTime={g.updated}>{day(g.updated)}</time></p>
      </header>

      <nav aria-labelledby="icindekiler" className="p-5 rounded-2xl bg-s1 border border-line flex flex-col gap-2">
        <h2 id="icindekiler" className="m-0 text-sm font-bold tracking-[.08em] uppercase text-lab">Bu yazıda</h2>
        <ol className="m-0 pl-5 list-decimal flex flex-col gap-1 text-[15px]">
          {g.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h}</a></li>)}
        </ol>
      </nav>

      {g.sections.map((s) => (
        <section key={s.id} id={s.id} className="gec scroll-mt-20 flex flex-col gap-3 leading-relaxed text-soft text-[17px] [&_ul]:m-0 [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:list-disc [&_ol]:m-0 [&_ol]:pl-5 [&_ol]:flex [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:list-decimal [&_p]:m-0 [&_b]:text-ink">
          <h2 className="m-0 text-[24px] font-bold text-ink tracking-tight">{s.h}</h2>
          {s.blocks.map((b, i) => <GuideBlock key={i} b={b} />)}
        </section>
      ))}

      <section aria-labelledby="calis" className="flex flex-col gap-3">
        <h2 id="calis" className="m-0 text-[24px] font-bold tracking-tight">Bu konuyu çalış</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {g.study.map((l) => (
            <Link key={l.href} href={l.href} className="p-4 rounded-2xl bg-s1 border border-line hover:border-lineh text-ink hover:text-ink flex flex-col gap-1">
              <span className="font-bold">{l.label} →</span>
              <span className="text-sm text-mute">{l.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      <FaqList items={g.faq} />

      <nav aria-labelledby="diger" className="flex flex-col gap-3 pt-4 border-t border-line">
        <h2 id="diger" className="m-0 text-lg font-bold">Diğer rehber yazıları</h2>
        <ul className="m-0 pl-5 list-disc flex flex-col gap-1.5">
          {others.map((o) => <li key={o.slug}><Link href={`/rehber/${o.slug}`}>{o.title}</Link></li>)}
        </ul>
      </nav>
    </article>
  );
}
