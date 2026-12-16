import FaqList from '@/components/FaqList';
import HomeView from '@/components/HomeView';
import { HOME_FAQ } from '@/lib/faq';
import { SITE_DESC, SITE_NAME, siteOrigin } from '@/lib/site';
import { getTopics, topicSummary } from '@/lib/topics';
import { pageMeta } from '@/lib/seo';

// Ana sayfa başlığı arayanların yazdığı sözcüklerle başlar
export const metadata = pageMeta({ title: `Arapça Öğren: Ücretsiz Arapça Dersleri | ${SITE_NAME}`, absolute: true, description: SITE_DESC, path: '/' });

export default async function HomePage() {
  const topics = await getTopics();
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
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 -mt-8 pb-20"><FaqList items={HOME_FAQ} /></div>
    </>
  );
}
