import Link from 'next/link';
import FaqList from '@/components/FaqList';
import type { Faq } from '@/lib/faq';
import { I, Raw } from '@/components/icons';
import { READY_LISTS, UNIT_GROUP } from '@/lib/ready-lists';
import { GRADES, gradeSlug, gradeUnits } from '@/lib/school-units';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Arapça çalışma kâğıdı: 5-8. sınıf ünite PDF\'leri ve harf föyü',
  description: '5, 6, 7 ve 8. sınıf Arapça üniteleri için hazır PDF çalışma kâğıtları; her konuda eşleştirme, yazma, üstünden gitme ve kelime kartları. Ücretsiz, cevap anahtarlı.',
  path: '/calisma-kagidi'
});

const FAQ: Faq[] = [
  { q: 'Çalışma kâğıdını PDF olarak nasıl indiririm?', a: 'Ortaokul ünitelerinin PDF\'leri hazırdır: sınıfını seç, ünitenin yanındaki “PDF indir” düğmesine bas. Öbür konularda kâğıdı hazırladıktan sonra “Yazdır ya da PDF kaydet” düğmesine bas ve yazıcı yerine “PDF olarak kaydet” seçeneğini seç.' },
  { q: 'Kâğıtları sınıfımda kullanabilir miyim?', a: 'Evet. Derslerinde ücretsiz yazdırıp dağıtabilirsin; üyelik gerekmez.' },
  { q: 'Her öğrenciye farklı kâğıt verebilir miyim?', a: 'Evet. “Kelimeleri karıştır” düğmesi soruların sırasını ve seçilen kelimeleri değiştirir. Cevap anahtarı o kâğıda göre hazırlanır.' }
];

export default function WorksheetsPage() {
  // Ortaokul üniteleri kendi sınıf sayfalarında
  const topical = READY_LISTS.filter((l) => !l.grade);
  const groups = [...new Set(topical.map((l) => l.group))].map((g) => ({ g, lists: topical.filter((l) => l.group === g) }));
  // Kitap ünite listeleri sonda: konu listeleri herkes için, üniteler kitabı izleyenler için
  groups.sort((a, b) => Number(a.g === UNIT_GROUP) - Number(b.g === UNIT_GROUP));
  const chip = 'cat flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-s3 border border-line text-ink hover:text-ink';
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Çalışma kâğıdı', '/calisma-kagidi']]))} />
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Arapça çalışma kâğıtları</h1>
        <p className="m-0 text-lg text-mute max-w-[700px] leading-relaxed">Bir konu seç, kâğıt türünü belirle ve yazdır. Eşleştirme, yazma ve kelime kartları cevap anahtarıyla hazırlanır.</p>
      </div>
      <section aria-labelledby="sinifa-gore" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="sinifa-gore" className="m-0 text-[24px] font-bold tracking-tight">Sınıfa ve üniteye göre hazır PDF</h2>
          <Link href="/ogretmenler" className="font-semibold">Öğretmenler için</Link>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {GRADES.map((g) => (
            <Link key={g} href={`/calisma-kagidi/${gradeSlug(g)}`} className="cat p-5 rounded-[20px] bg-s3 border border-line text-ink hover:text-ink flex items-start justify-between gap-4">
              <span className="min-w-0 flex flex-col gap-1"><span className="text-xl font-bold">{g}. sınıf</span><span className="text-[15px] text-mute leading-relaxed">{gradeUnits(g).map((u) => u.title).join(' · ')}</span></span>
              <span className="mt-1 text-acct shrink-0"><Raw html={I.arrow(18)} /></span>
            </Link>
          ))}
        </div>
      </section>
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
