import AlphabetView from '@/components/AlphabetView';
import FaqList from '@/components/FaqList';
import { GuideSections } from '@/components/GuideBody';
import TableFigure from '@/components/TableFigure';
import { ALPHABET_GUIDE } from '@/lib/guides';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Arapça harfler (alfabe): 28 harfin okunuşu ve yazılışı',
  description: 'Arap alfabesinin 28 harfi: okunuşları, sesleri, başta, ortada ve sondaki yazılışları. Harfi dinle, çizerek yaz, harekeleri ve benzer sesleri öğren.',
  path: '/alfabe'
});

export default function AlphabetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Arap alfabesi', '/alfabe']]))} />
      <AlphabetView />
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 pb-20 flex flex-col gap-10">
        <GuideSections sections={ALPHABET_GUIDE.sections} />
        <TableFigure id="harfler" />
        <FaqList items={ALPHABET_GUIDE.faq} />
      </div>
    </>
  );
}
