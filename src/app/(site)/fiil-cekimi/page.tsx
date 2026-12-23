import Link from 'next/link';
import FaqList from '@/components/FaqList';
import VerbSearch from '@/components/VerbSearch';
import type { Faq } from '@/lib/faq';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { VERBS, verbBySlug } from '@/lib/verbs';

export const metadata = pageMeta({
  title: `Arapça fiil çekimi: ${VERBS.length} fiilin mazi, muzari ve emir tabloları`,
  description: 'Fiili Türkçe, okunuşuyla ya da Arapça yaz; mazi, muzari, emir, mansup ve meczum çekimlerini 14 kişide, harekeli ve okunuşlu tablolarda gör.',
  path: '/fiil-cekimi'
});

const POPULAR = ['ketebe', 'zehebe', 'kale', 'kane', 'feale', 'derese', 'ekele', 'seribe', 'celese', 'dehale', 'harace', 'erade'];

const FAQ: Faq[] = [
  { q: 'Mazi ve muzari ne demek?', a: 'Mazi geçmiş zamandır: ketebe, yazdı. Muzari hem şimdiki hem geniş zamanı karşılar: yektubu, yazıyor ya da yazar. Başına sîn (se-) ya da sevfe gelirse gelecek zaman olur: seyektubu, yazacak.' },
  { q: 'Neden 14 kişi var?', a: 'Arapçada sen, siz, o ve onlar eril ve dişil olarak ayrılır; iki kişi için de ayrı bir çekim (ikil) vardır. Böylece Türkçedeki 6 kişi Arapçada 14 olur. İkil biçimler günlük dilde az, yazı dilinde sık kullanılır.' },
  { q: 'Fiil sözlükte neden ketebe diye geçiyor?', a: 'Arapçada fiilin yalın hâli mastar değil, geçmiş zamanın “o (erkek)” çekimidir. Bu biçimde ek bulunmadığı için kök harfleri açıkça görünür. Sözlükte fiiller bu biçimle aranır.' },
  { q: 'Mansup ve meczum ne zaman kullanılır?', a: 'Muzarinin önüne en (-mek, -mesi), len (-meyecek) ya da key (-mek için) gelirse fiil mansup olur: len yektube, yazmayacak. Lem (-medi) ya da emir lâmı gelirse meczum olur: lem yektub, yazmadı.' }
];

export default function VerbHubPage() {
  const rows = VERBS.map(({ slug, ar, mu, tl, muTl, tr }) => ({ slug, ar, mu, tl, muTl, tr }));
  const sorted = [...VERBS].sort((a, b) => a.tr.localeCompare(b.tr, 'tr'));
  const chip = 'cat flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-s3 border border-line text-ink hover:text-ink';
  const item = (v: (typeof VERBS)[number]) => (
    <li key={v.slug}><Link href={`/fiil-cekimi/${v.slug}`} prefetch={false} className={chip}>
      <span className="min-w-0"><span className="block font-semibold">{v.tr.split(',')[0]}</span><span className="block text-sm text-mute2">{v.tl}</span></span>
      <span className="font-ar text-[22px] shrink-0" lang="ar" dir="rtl">{v.ar}</span>
    </Link></li>
  );
  const grid = 'gec-list m-0 p-0 list-none grid gap-2 grid-cols-[repeat(auto-fill,minmax(min(230px,100%),1fr))]';
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Arapça fiil çekimi', '/fiil-cekimi']]))} />
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Arapça fiil çekimi</h1>
        <p className="m-0 text-lg text-mute max-w-[680px] leading-relaxed">Fiili yaz; geçmiş, şimdiki zaman ve emir çekimlerini bütün kişilerde, harekeli ve okunuşlu gör. “Yektubûne” gibi çekimli bir biçim yazarsan hangi fiilin hangi kişisi olduğunu bulur.</p>
      </div>
      <VerbSearch rows={rows} />
      <p className="-mt-5 m-0 text-[17px] text-soft">Bir fiilin 24 sigasını tek tabloda mı görmek istiyorsun? <Link href="/fiil-cekimi/emsile" className="font-semibold">Emsile tablosu</Link></p>
      <section aria-labelledby="sik" className="flex flex-col gap-4">
        <h2 id="sik" className="m-0 text-[24px] font-bold tracking-tight">En çok aranan fiiller</h2>
        <ul className={grid}>{POPULAR.flatMap((s) => verbBySlug(s) ?? []).map(item)}</ul>
      </section>
      <section aria-labelledby="hepsi" className="flex flex-col gap-4">
        <h2 id="hepsi" className="m-0 text-[24px] font-bold tracking-tight">Bütün fiiller</h2>
        <ul className={grid}>{sorted.map(item)}</ul>
      </section>
      <section aria-labelledby="ders" className="flex flex-col gap-3 text-soft text-[17px] leading-relaxed">
        <h2 id="ders" className="m-0 text-[24px] font-bold text-ink tracking-tight">Çekimin mantığını öğren</h2>
        <p className="m-0">Tabloları ezberlemeden önce eklerin ne anlattığını görmek işi kolaylaştırır: <Link href="/konu/mazi-cekimi">mazi çekimi</Link> ve <Link href="/konu/muzari-cekimi">muzari çekimi</Link> derslerinde ekler tek tek açıklanır, <Link href="/konu/emir">emir</Link> ve <Link href="/konu/nasb-cezm">nasb ve cezm</Link> dersleri ötekileri tamamlar.</p>
      </section>
      <FaqList items={FAQ} />
    </div>
  );
}
