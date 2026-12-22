import Link from 'next/link';
import FaqList from '@/components/FaqList';
import type { Faq } from '@/lib/faq';
import { READY_LISTS } from '@/lib/ready-lists';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Arapça çalışma kâğıdı: yazdırılabilir PDF alıştırmalar ve harf yazma föyü',
  description: 'Konu seç, yazdır: eşleştirme, anlamını yazma, Arapçasını yazma, üstünden gitme ve kelime kartları. Arap harfleri yazma föyü de var. Ücretsiz, cevap anahtarlı.',
  path: '/calisma-kagidi'
});

const FAQ: Faq[] = [
  { q: 'Çalışma kâğıdını PDF olarak nasıl indiririm?', a: 'Kâğıdı hazırladıktan sonra “Yazdır ya da PDF kaydet” düğmesine bas. Açılan pencerede yazıcı yerine “PDF olarak kaydet” seçeneğini seç.' },
  { q: 'Kâğıtları sınıfımda kullanabilir miyim?', a: 'Evet. Derslerinde ücretsiz yazdırıp dağıtabilirsin; üyelik gerekmez.' },
  { q: 'Her öğrenciye farklı kâğıt verebilir miyim?', a: 'Evet. “Kelimeleri karıştır” düğmesi soruların sırasını ve seçilen kelimeleri değiştirir. Cevap anahtarı o kâğıda göre hazırlanır.' }
];

export default function WorksheetsPage() {
  const groups = [...new Set(READY_LISTS.map((l) => l.group))].map((g) => ({ g, lists: READY_LISTS.filter((l) => l.group === g) }));
  // Kitap ünite listeleri sonda: konu listeleri herkes için, üniteler kitabı izleyenler için
  groups.sort((a, b) => Number(a.g === 'Ünite kelimeleri') - Number(b.g === 'Ünite kelimeleri'));
  const chip = 'cat flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-s3 border border-line text-ink hover:text-ink';
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Çalışma kâğıdı', '/calisma-kagidi']]))} />
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Arapça çalışma kâğıtları</h1>
        <p className="m-0 text-lg text-mute max-w-[700px] leading-relaxed">Bir konu seç, kâğıt türünü belirle ve yazdır. Eşleştirme, yazma ve kelime kartları cevap anahtarıyla hazırlanır.</p>
      </div>
      <Link href="/calisma-kagidi/harfler" className="cat p-6 rounded-[20px] bg-s3 border border-line flex items-center justify-between gap-5 text-ink hover:text-ink">
        <span className="min-w-0"><span className="block text-xl font-bold">Arap harfleri yazma föyü</span><span className="block text-mute">28 harfin başta, ortada ve sonda yazılışı; silik örneklerin üstünden gidilir</span></span>
        <span className="font-ar text-[34px] shrink-0" lang="ar" dir="rtl">أ ب ت</span>
      </Link>
      {groups.map(({ g, lists }) => (
        <section key={g} className="flex flex-col gap-4">
          <h2 className="m-0 text-[24px] font-bold tracking-tight">{g}</h2>
          <ul className="m-0 p-0 list-none grid gap-2 grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]">
            {lists.map((l) => <li key={l.slug}><Link href={`/calisma-kagidi/${l.slug}`} prefetch={false} className={chip}><span className="font-semibold">{l.title}</span><span className="text-sm text-mute2 shrink-0">{l.words.length} kelime</span></Link></li>)}
          </ul>
        </section>
      ))}
      <FaqList items={FAQ} />
    </div>
  );
}
