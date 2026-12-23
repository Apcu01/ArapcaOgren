import Link from 'next/link';
import FaqList from '@/components/FaqList';
import { GUIDES } from '@/lib/guides';
import { getReadings } from '@/lib/reading-store';
import HomeView from '@/components/HomeView';
import { HOME_FAQ } from '@/lib/faq';
import { SITE_DESC, SITE_NAME, siteOrigin } from '@/lib/site';
import { getTopics, topicSummary } from '@/lib/topics';
import { pageMeta } from '@/lib/seo';

// Ana sayfa başlığı arayanların yazdığı sözcüklerle başlar
export const metadata = pageMeta({ title: `Arapça Öğren: Ücretsiz Arapça Dersleri | ${SITE_NAME}`, absolute: true, description: SITE_DESC, path: '/' });

// Rehber yazılarına ve okuma metinlerine ana sayfadan doğrudan bağlantı: arama motorları bu sayfaları daha çabuk bulur
function LinkShelf({ id, title, all, allLabel, items }: { id: string; title: string; all: string; allLabel: string; items: { href: string; label: string }[] }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={id} className="m-0 text-[24px] font-bold tracking-tight">{title}</h2>
        <Link href={all} className="text-sm font-semibold text-acct hover:text-ink">{allLabel}</Link>
      </div>
      <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
        {items.map((l) => (
          <li key={l.href}><Link href={l.href} prefetch={false} className="inline-flex items-center h-9 px-3.5 rounded-full bg-s3 border border-line text-sm text-soft hover:text-ink hover:border-lineh">{l.label}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export default async function HomePage() {
  const [topics, readings] = await Promise.all([getTopics(), getReadings()]);
  const base = siteOrigin();
  // Google için: site ve onu yayımlayan eğitim kuruluşu
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': base + '/#site', name: SITE_NAME, description: SITE_DESC, inLanguage: 'tr', url: base + '/', publisher: { '@id': base + '/#org' } },
      {
        '@type': 'EducationalOrganization', '@id': base + '/#org', name: SITE_NAME, url: base + '/', logo: base + '/apple-icon.png', description: SITE_DESC,
        knowsLanguage: ['tr', 'ar'], areaServed: 'TR'
      }
    ]
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <HomeView topics={topics.map(topicSummary)} />
      <div className="gec max-w-[1240px] mx-auto px-4 sm:px-6 -mt-8 pb-14 grid gap-8 lg:grid-cols-2">
        <LinkShelf id="rehber-yazilari" title="Rehber yazıları" all="/rehber" allLabel="Bütün rehber" items={GUIDES.map((g) => ({ href: `/rehber/${g.slug}`, label: g.short }))} />
        <LinkShelf id="okuma-metinleri" title="Okuma metinleri" all="/okuma" allLabel="Bütün metinler" items={readings.map((r) => ({ href: `/okuma/${r.slug}`, label: `${r.title} · ${r.level}` }))} />
      </div>
      <div className="gec max-w-[1240px] mx-auto px-4 sm:px-6 pb-20"><FaqList items={HOME_FAQ} /></div>
    </>
  );
}
