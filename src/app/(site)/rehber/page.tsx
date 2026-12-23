import Link from '@/components/Link';
import { GUIDES, readMinutes } from '@/lib/guides';
import { pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Arapça öğrenme rehberi',
  description: 'Arapça öğrenmeye dair rehber yazılar: nereden başlanır, Arap alfabesi ve harekeler, sayılar, günler ve aylar, selamlaşma, kök sistemi, Fusha ve lehçeler, ne kadar sürer.',
  path: '/rehber'
});

export default function GuidesPage() {
  const base = siteOrigin();
  const ld = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Arapça öğrenme rehberi', inLanguage: 'tr', url: `${base}/rehber`,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: base },
    mainEntity: { '@type': 'ItemList', itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/rehber/${g.slug}`, name: g.title })) }
  };
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <header className="flex flex-col gap-2 max-w-[720px]">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Rehber</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Arapça öğrenme rehberi</h1>
        <p className="m-0 text-lg text-mute leading-relaxed">Arapçaya başlarken en çok sorulan sorular: nereden başlanır, harfler nasıl okunur, hangi Arapça öğrenilir ve ne kadar sürer. Yazılardaki her Arapça kelimeyi dinleyebilir, konuyu ilgili derste alıştırmalarla çalışabilirsin.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/rehber/${g.slug}`} className="p-5 rounded-2xl bg-s1 border border-line hover:border-lineh text-ink hover:text-ink flex flex-col gap-2">
            <h2 className="m-0 text-xl font-bold leading-snug">{g.short}</h2>
            <p className="m-0 text-[15px] text-mute leading-relaxed line-clamp-3">{g.desc}</p>
            <span className="mt-auto pt-1 text-sm text-faint">{readMinutes(g)} dakikalık okuma</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
