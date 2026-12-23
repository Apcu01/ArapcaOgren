import Link from 'next/link';
import EmsileView from '@/components/EmsileView';
import FaqList from '@/components/FaqList';
import TableFigure from '@/components/TableFigure';
import { Ar } from '@/components/AppProvider';
import { readAr } from '@/lib/conjugate';
import { BABS, EMSILE_VERBS, maziOf } from '@/lib/emsile';
import type { Faq } from '@/lib/faq';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { VERBS } from '@/lib/verbs';

export const metadata = pageMeta({
  title: 'Emsile: 24 siga tablosu, anlamları ve okunuşları',
  description: 'Emsile-i muhtelife ve muttaride: nasara fiilinin 24 sigası harekeli, okunuşlu ve anlamlı tabloda. Aynı tabloyu ketebe, darabe, alime ve başka fiillerle de gör, dinle, indir.',
  path: '/fiil-cekimi/emsile', type: 'article'
});

const FAQ: Faq[] = [
  { q: 'Emsile ne demek?', a: 'Emsile, misal kelimesinin çoğuludur ve “örnekler” demektir. Medrese geleneğinde Arapça sarf (kelime bilgisi) öğretimi bu kitapla başlar: tek bir fiilin bütün kalıpları örnek olarak ezberletilir.' },
  { q: 'Emsile-i muhtelife ile emsile-i muttaride arasındaki fark nedir?', a: 'Muhtelife “çeşitli” demektir: bir fiilin mazi, muzari, masdar, ism-i fâil gibi 24 farklı biçimini birer örnekle gösterir. Muttaride “düzenli giden” demektir: bu biçimlerin her birini kişilere göre çeker. Örneğin nasara muhtelifede tek satırdır, muttaridede 14 kişilik bir tablodur.' },
  { q: 'Neden nasara fiili kullanılır?', a: 'Nasara (yardım etti) sâlim bir fiildir: kökünde illet harfi (elif, vav, ye), hemze ya da tekrar eden harf yoktur. Bu yüzden kalıplar hiç bozulmadan görünür. Birinci bâbın da örnek fiilidir.' },
  { q: '24 siganın hepsi günlük dilde kullanılır mı?', a: 'Hayır. Mazi, muzari, masdar, ism-i fâil, ism-i mef\'ul, emir ve olumsuzlar her metinde geçer. İsm-i tasgîr, ism-i âlet ya da fiil-i taaccüb gibi biçimler ise her fiilden kullanılmaz; tabloda kalıbı göstermek için yer alır.' }
];

export default function EmsilePage() {
  // Sitede tam çekim sayfası olan fiiller
  const pages = Object.fromEntries(EMSILE_VERBS.flatMap((v) => { const x = VERBS.find((y) => y.ar === maziOf(v)); return x ? [[v.slug, `/fiil-cekimi/${x.slug}`]] : []; }));
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 pt-7 pb-20 flex flex-col gap-11">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Arapça fiil çekimi', '/fiil-cekimi'], ['Emsile', '/fiil-cekimi/emsile']]))} />
      <div className="flex flex-col gap-3">
        <nav aria-label="Sayfa yolu" className="text-[15px] text-mute flex flex-wrap gap-2"><Link href="/fiil-cekimi" prefetch={false} className="text-mute hover:text-ink">Arapça fiil çekimi</Link><span aria-hidden="true">/</span><span className="text-soft">Emsile</span></nav>
        <h1 className="m-0 text-[33px] sm:text-[46px] leading-[1.12] font-bold tracking-tight">Emsile: 24 siga tablosu</h1>
        <p className="m-0 text-[17px] text-soft leading-relaxed max-w-[680px]">Bir fiilden türeyen 24 biçim, kitaptaki sırasıyla: adı, harekeli yazılışı, okunuşu ve anlamı. Her biçimi dinleyebilir, tabloyu başka bir fiille kurabilirsin.</p>
      </div>
      <EmsileView pages={pages} />
      <section aria-labelledby="bablar" className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 id="bablar" className="m-0 text-[24px] font-bold tracking-tight">Altı bâb: orta harekeyi nereden bileceğim?</h2>
          <p className="m-0 text-soft leading-relaxed">Üç harfli fiiller, orta harflerinin mazide ve muzarideki harekesine göre altı gruba (bâb) ayrılır. Fiilin hangi bâbdan olduğu kuralla bulunmaz, sözlükten öğrenilir. Emir ve yer ismi de bu harekeye göre kurulur.</p>
        </div>
        <div tabIndex={0} role="region" aria-label="Tablo: altı bâb" className="focus-ring overflow-x-auto rounded-2xl border border-line bg-s1">
          <table className="lt">
            <thead><tr><th>Bâb</th><th>Mazi</th><th>Muzari</th><th>Okunuşu</th><th>Anlamı</th></tr></thead>
            <tbody>{BABS.map(([no, a, b, tr]) => <tr key={no}><td className="whitespace-nowrap font-semibold">{no}</td><td><Ar t={a} /></td><td><Ar t={b} /></td><td className="whitespace-nowrap">{readAr(a)}, {readAr(b)}</td><td>{tr}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <TableFigure id="emsile" />
      <section aria-labelledby="devam" className="flex flex-col gap-3 text-[17px] text-soft leading-relaxed">
        <h2 id="devam" className="m-0 text-[24px] font-bold text-ink tracking-tight">Kalıpları cümlede öğren</h2>
        <p className="m-0">Tabloyu ezberlemek tek başına yetmez; biçimlerin cümlede ne işe yaradığını derslerde alıştırmalarla görürsün: <Link href="/konu/mazi-cekimi">mazi</Link>, <Link href="/konu/muzari-cekimi">muzari</Link>, <Link href="/konu/masdar">masdar</Link>, <Link href="/konu/ism-i-fail">ism-i fâil, ism-i mef&apos;ul ve yer ismi</Link>, <Link href="/konu/emir">emir ve nehiy</Link>, <Link href="/konu/nasb-cezm">lem, lemmâ ve len</Link>.</p>
      </section>
      <FaqList items={FAQ} />
    </div>
  );
}
