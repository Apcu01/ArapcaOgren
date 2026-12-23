import Link from 'next/link';
import { Rich } from '@/components/GuideBody';
import { NAMES, TR_TO_AR, type NameEntry } from '@/lib/names';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';

export const metadata = pageMeta({
  title: `İsimlerin Arapça yazılışı: ${NAMES.length} erkek ve kadın ismi`,
  description: `Ahmet, Mehmet, Fatma, Ayşe, Zeynep ve ${NAMES.length - 5} isim daha: Arapça yazılışı, okunuşu ve anlamı. Listede olmayan isimler Arap harfleriyle nasıl yazılır?`,
  path: '/arapca-yazilisi/isimler'
});

function NameList({ id, title, items }: { id: string; title: string; items: NameEntry[] }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className="m-0 text-[24px] font-bold tracking-tight scroll-mt-6">{title}</h2>
      <ul className="gec-list m-0 p-0 list-none grid gap-x-6 gap-y-1 grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]">
        {items.map((n) => (
          <li key={n.slug}>
            <Link href={`/arapca-yazilisi/${n.slug}`} prefetch={false} className="flex items-baseline justify-between gap-3 py-2 border-b border-line4 text-ink hover:text-acct">
              <span className="font-semibold">{n.name}</span><span className="font-ar text-[21px]" lang="ar" dir="rtl">{n.ar}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function NamesPage() {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Arapça yazılışı', '/arapca-yazilisi'], ['İsimler', '/arapca-yazilisi/isimler']]))} />
      <div className="flex flex-col gap-3">
        <nav aria-label="Sayfa yolu" className="text-sm text-faint flex flex-wrap gap-2"><Link href="/arapca-yazilisi" className="text-mute hover:text-ink">Arapça yazılışı</Link><span>/</span><span className="text-soft">İsimler</span></nav>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">İsimlerin Arapça yazılışı</h1>
        <p className="m-0 text-lg text-mute max-w-[700px] leading-relaxed">Arapça kökenli {NAMES.length} isim. Bir isme dokun: harf harf yazılışı, anlamı ve aynı kökten isimler açılır.</p>
        <p className="m-0 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-semibold"><a href="#kadin">Kadın isimleri</a><a href="#erkek">Erkek isimleri</a><a href="#sese-gore">Listede olmayan isimler</a></p>
      </div>
      <NameList id="kadin" title="Kadın isimlerinin Arapça yazılışı" items={NAMES.filter((n) => n.g !== 'e')} />
      <NameList id="erkek" title="Erkek isimlerinin Arapça yazılışı" items={NAMES.filter((n) => n.g !== 'k')} />

      <section aria-labelledby="sese-gore" className="flex flex-col gap-3 leading-relaxed text-soft text-[17px]">
        <h2 id="sese-gore" className="m-0 text-[24px] font-bold text-ink tracking-tight scroll-mt-6">Listede olmayan isimler nasıl yazılır?</h2>
        <p className="m-0">Deniz, Yağmur, Çağla gibi Türkçe isimlerin Arapçada tek bir doğru yazımı yoktur; söylenişine göre yazılır. Aynı ismi iki gazete farklı yazabilir. Örneğin Deniz <span className="ar" lang="ar" dir="rtl">دنيز</span>, Yağmur ise <span className="ar" lang="ar" dir="rtl">ياغمور</span> diye yazılır. Harflerin karşılıkları şöyle:</p>
        <div className="overflow-x-auto rounded-2xl border border-line bg-s1">
          <table className="lt">
            <thead><tr><th>Türkçe</th><th>Arapça</th><th>Açıklama</th></tr></thead>
            <tbody>{TR_TO_AR.map(([t, a, n]) => <tr key={t}><td className="whitespace-nowrap font-semibold">{t}</td><td><span className="ar whitespace-nowrap" lang="ar" dir="rtl">{a}</span></td><td><Rich text={n} /></td></tr>)}</tbody>
          </table>
        </div>
        <p className="m-0">Kendi ismini yazmayı denemek için <Link href="/alfabe/klavye">Arapça klavyeyi</Link> kullanabilirsin.</p>
      </section>
    </div>
  );
}
