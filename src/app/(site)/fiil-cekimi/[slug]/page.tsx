import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Ar, SayBtn } from '@/components/AppProvider';
import ConjTable from '@/components/ConjTable';
import Examples from '@/components/Examples';
import { getExampleMap } from '@/lib/examples';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { VERBS, verbBySlug, verbTable } from '@/lib/verbs';
import { getWordPages } from '@/lib/words';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return VERBS.map((v) => ({ slug: v.slug }));
}

const cap = (s: string) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

export async function generateMetadata({ params }: Props) {
  const v = verbBySlug((await params).slug);
  if (!v) return { title: 'Fiil bulunamadı', robots: { index: false } };
  return pageMeta({
    title: `${cap(v.tl)} fiil çekimi (${v.ar}): Arapça ${v.tr.split(',')[0]}`,
    description: `${v.ar} (${v.tl}) “${v.tr}” fiilinin mazi, muzari (${v.mu}) ve emir çekimi 14 kişide, harekeli ve okunuşlu.${v.masdar ? ` Masdarı ${v.masdar} (${v.masdarTl}).` : ''}`,
    path: `/fiil-cekimi/${v.slug}`, image: `/og?f=${v.slug}`, imageAlt: `${v.ar} (${v.tl}): ${v.tr}`, type: 'article'
  });
}

const KIND_NOTE = {
  sound: '',
  gem: 'Bu fiilin son iki kök harfi aynıdır (muzaaf). Ünsüzle başlayan eklerden önce şedde çözülür.',
  hollow: 'Bu fiilin ortasında uzun bir ünlü vardır (ecvef). Ünsüzle başlayan eklerden önce uzun ünlü kısalır.',
  defective: 'Bu fiilin son kök harfi illetlidir (nakıs). Eklerden önce son ünlü değişir ya da düşer.'
} as const;

export default async function VerbPage({ params }: Props) {
  const v = verbBySlug((await params).slug);
  if (!v) notFound();
  const [examples, words] = await Promise.all([getExampleMap(), getWordPages()]);
  const c = verbTable(v);
  const ex = examples[v.ar] ?? [];
  const word = words.find((w) => w.ar === v.ar);
  const i = VERBS.indexOf(v);
  const near = [-3, -2, -1, 1, 2, 3].map((d) => VERBS[(i + d + VERBS.length) % VERBS.length]);
  const facts: [string, string, string][] = [
    ['Mazi (geçmiş)', v.ar, v.tl], ['Muzari (şimdiki / geniş)', v.mu, v.muTl],
    ...(v.masdar ? [['Masdar (isim hâli)', v.masdar, v.masdarTl] as [string, string, string]] : []),
    ...(v.fail ? [['İsm-i fâil (yapan)', v.fail, v.failTl] as [string, string, string]] : [])
  ];
  const kind = KIND_NOTE[c.kind];
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Arapça fiil çekimi', '/fiil-cekimi'], [cap(v.tl), `/fiil-cekimi/${v.slug}`]]))} />
      <nav aria-label="Sayfa yolu" className="-mb-4 text-sm text-faint flex flex-wrap gap-2">
        <Link href="/fiil-cekimi" prefetch={false} className="text-mute hover:text-ink">Arapça fiil çekimi</Link><span>/</span><span className="text-soft">{v.tl}</span>
      </nav>

      <section className="p-6 sm:p-8 rounded-[24px] bg-s3 border border-line flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-2 min-w-0">
            <h1 className="m-0 text-[32px] sm:text-[40px] font-bold tracking-tight leading-tight">{cap(v.tl)} fiil çekimi</h1>
            <p className="m-0 text-[20px] font-semibold text-ink">{v.tr}</p>
          </div>
          <div className="flex items-center gap-3"><Ar t={v.ar} className="text-[52px] leading-[1.5] text-ink" /><SayBtn text={v.ar} name={v.tl} cls="w-12 h-12" /></div>
        </div>
        <dl className="m-0 grid gap-3 sm:grid-cols-2">
          {facts.map(([k, ar, tl]) => (
            <div key={k} className="p-4 rounded-xl bg-s1 border border-line flex items-center justify-between gap-3">
              <div className="min-w-0"><dt className="text-xs font-bold tracking-[.08em] uppercase text-lab">{k}</dt><dd className="m-0 mt-1 text-lg font-semibold">{tl}</dd></div>
              <Ar t={ar} className="text-[26px]" />
            </div>
          ))}
        </dl>
        {(v.note || kind) && <p className="m-0 text-prose leading-relaxed">{[v.note, kind].filter(Boolean).join(' ')}</p>}
      </section>

      <div className="grid gap-x-6 gap-y-10 lg:grid-cols-2 items-start">
        <ConjTable id="mazi" title="Mazi: geçmiş zaman" desc="Olumsuzu için başına mâ getirilir." cells={c.mazi} />
        <ConjTable id="muzari" title="Muzari: şimdiki ve geniş zaman" desc="Olumsuzu lâ ile, geleceği başına se- getirilerek yapılır." cells={c.muzari} />
        <ConjTable id="mansup" title="Mansup muzari" desc="En, len ve key gibi edatlardan sonra kullanılır: len (…meyecek)." cells={c.mansub} />
        <ConjTable id="meczum" title="Meczum muzari" desc="Lem (…medi) ve olumsuz emir lâ’sından sonra kullanılır." cells={c.meczum} />
        <ConjTable id="emir" title="Emir" cells={c.emir} first={6} />
        {ex.length > 0 && (
          <section aria-labelledby="ornek" className="flex flex-col gap-3 min-w-0">
            <h2 id="ornek" className="m-0 text-[22px] font-bold tracking-tight">Örnek cümleler</h2>
            <Examples items={ex} />
          </section>
        )}
      </div>

      <section aria-labelledby="diger" className="flex flex-col gap-3">
        <h2 id="diger" className="m-0 text-[22px] font-bold tracking-tight">Başka fiiller</h2>
        <div className="flex flex-wrap gap-2">
          {near.map((n) => (
            <Link key={n.slug} href={`/fiil-cekimi/${n.slug}`} prefetch={false} className="px-3 py-1.5 rounded-xl bg-s3 border border-line2 inline-flex items-center gap-2 hover:border-lineh text-ink hover:text-ink">
              <span className="font-ar text-[19px]" lang="ar" dir="rtl">{n.ar}</span><span className="text-sm text-soft">{n.tr.split(',')[0]}</span>
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
          {word && <Link href={`/kelime/${word.slug}`}>{cap(v.tl)} ne demek?</Link>}
          <Link href="/fiil-cekimi">Bütün fiiller</Link>
        </div>
      </section>
    </div>
  );
}
