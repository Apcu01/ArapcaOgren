import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Ar, SayBtn } from '@/components/AppProvider';
import ConjTable from '@/components/ConjTable';
import Examples from '@/components/Examples';
import { LetterByLetter, SpellingForms } from '@/components/Spelling';
import AddToList from '@/components/lists/AddToList';
import { I, Raw } from '@/components/icons';
import { PERSONS } from '@/lib/conjugate';
import { getExampleMap } from '@/lib/examples';
import { rootOf, spaced } from '@/lib/roots';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { formOf, TENSE_TR, verbTable } from '@/lib/verbs';
import { getWord, getWordPages, movedWord } from '@/lib/words';
import { pageMeta } from '@/lib/seo';
import { wordSlug } from '@/lib/slug';
import { primaryMeaning, spellingVariants, wordDescription, wordTitle } from '@/lib/word-seo';

type Props = { params: Promise<{ slug: string }> };

// Kelime sayfaları önceden hazırlanır; yeni kelimeler ilk ziyarette hazırlanıp saklanır
export const dynamicParams = true;
export async function generateStaticParams() {
  return (await getWordPages()).map((w) => ({ slug: w.slug }));
}

/** Kelime sayfasındaki kısa tabloda ikiller gösterilmez: o, onlar, sen, siz, ben, biz */
const MAIN = [0, 2, 3, 5, 6, 8, 9, 11, 12, 13];

const cap = (s: string) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = await getWord((await params).slug);
  if (!w) return { title: 'Kelime bulunamadı', robots: { index: false } };
  const title = wordTitle(w);
  const description = wordDescription(w);
  return {
    ...pageMeta({ title, description, path: `/kelime/${w.slug}`, image: `/og?w=${encodeURIComponent(w.slug)}`, imageAlt: `${w.ar} (${w.tl}): ${w.tr}`, type: 'article' }),
    keywords: [`${w.tl} ne demek`, `${w.tl} anlamı`, `${primaryMeaning(w.tr)} arapça`, `${primaryMeaning(w.tr)} arapça yazılışı`, w.ar, 'Arapça kelime']
  };
}

export default async function WordPageView({ params }: Props) {
  const { slug } = await params;
  const [w, all, examples] = await Promise.all([getWord(slug), getWordPages(), getExampleMap()]);
  if (!w) {
    const to = await movedWord(slug);
    if (to) permanentRedirect(`/kelime/${to}`);
    notFound();
  }
  const root = rootOf(w.ar);
  const family = root ? all.filter((x) => x.slug !== w.slug && rootOf(x.ar)?.letters === root.letters).slice(0, 12) : [];
  // Aynı okunuşlu başka kelimeler (emsi "dün" / emşî "yürüyorum"): sayfalar birbirine bağlanır, arama aynı sayfada toplanır
  const homographs = all.filter((x) => x.slug !== w.slug && wordSlug(x.tl) === wordSlug(w.tl)).slice(0, 8);
  const ex = examples[w.ar] ?? [];
  // Fiil çekimi: kelime fiilin kendisiyse kısa tablo, çekimli biçimiyse (urîdu) hangi kişi olduğu gösterilir
  const form = w.type === 'fiil' || !w.type ? formOf(w.ar.split(' ')[0]) : null;
  const isBase = !!form && (form.verb.ar === w.ar || w.ar === `${form.verb.ar} ${form.verb.mu}`);
  const conj = form && isBase ? verbTable(form.verb) : null;
  const variants = spellingVariants(w.tl);
  const meaning = primaryMeaning(w.tr);
  const base = siteOrigin();
  const url = `${base}/kelime/${w.slug}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTerm',
        name: w.ar,
        alternateName: [w.tl, ...variants],
        description: w.tr,
        inLanguage: 'ar',
        url,
        inDefinedTermSet: { '@type': 'DefinedTermSet', name: `${SITE_NAME} Arapça sözlük`, url: `${base}/kelime` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Arapça kelimeler', item: `${base}/kelime` },
          { '@type': 'ListItem', position: 3, name: cap(w.tl), item: url }
        ]
      }
    ]
  };

  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <nav aria-label="Sayfa yolu" className="text-sm text-faint flex flex-wrap gap-2">
        <Link href="/kelime" prefetch={false} className="text-mute hover:text-ink">Arapça kelimeler</Link><span>/</span><span className="text-soft">{w.tl}</span>
      </nav>

      <section className="p-6 sm:p-8 rounded-[24px] bg-s3 border border-line flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex flex-col gap-2 min-w-0">
            <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Arapça kelime{w.type ? ' · ' + w.type : ''}</span>
            <h1 className="m-0 text-[34px] sm:text-[42px] font-bold tracking-tight leading-tight">{cap(w.tl)} ne demek?</h1>
            <p className="m-0 text-[22px] font-semibold text-ink leading-snug">{w.tr}</p>
            {w.en && <p className="en m-0 text-mute">İngilizce: {w.en}</p>}
          </div>
          <div className="flex items-center gap-3">
            <Ar t={w.ar} className="text-[56px] leading-tight text-ink" />
            <SayBtn text={w.ar} cls="w-12 h-12" />
          </div>
        </div>
        <div className="-mt-2">
          <AddToList word={w} big />
        </div>
        <dl className="m-0 grid gap-3 sm:grid-cols-2">
          <div className="p-4 rounded-xl bg-s1 border border-line"><dt className="text-xs font-bold tracking-[.08em] uppercase text-lab">Okunuşu</dt><dd className="m-0 mt-1 text-lg font-semibold">{w.tl}</dd></div>
          {w.muAr && (
            <div className="p-4 rounded-xl bg-s1 border border-line sm:col-span-2"><dt className="text-xs font-bold tracking-[.08em] uppercase text-lab">Şimdiki / geniş zaman</dt>
              <dd className="m-0 mt-1 flex items-center gap-3"><Ar t={w.muAr} className="text-[26px]" /><span className="text-soft">{w.muTl}</span><SayBtn text={w.muAr} cls="w-9 h-9" size={16} /></dd></div>
          )}
        </dl>
        {homographs.length > 0 && (
          <p className="m-0 text-[15px] text-mute leading-relaxed">
            Aynı okunuşla başka anlamlar:{' '}
            {homographs.map((h, i) => (
              <span key={h.slug}>{i > 0 && ', '}<Link href={`/kelime/${h.slug}`} className="text-acct font-semibold hover:text-ink">{h.tl} ({primaryMeaning(h.tr)})</Link></span>
            ))}
          </p>
        )}
        {w.note && <p className="m-0 flex gap-2 text-[15px] text-prose leading-relaxed"><span className="text-acct shrink-0 mt-0.5"><Raw html={I.bulb(17)} /></span>{w.note}</p>}
      </section>

      {ex.length > 0 && (
        <section aria-labelledby="ornek" className="flex flex-col gap-4">
          <h2 id="ornek" className="m-0 text-xl font-bold">Cümle içinde {w.tl}</h2>
          <Examples items={ex} />
        </section>
      )}

      {form && conj && (
        <div className="flex flex-col gap-4">
          <div className="grid gap-6 md:grid-cols-2 items-start">
            <ConjTable id="mazi" title={`${cap(form.verb.tl)}: geçmiş zaman`} cells={conj.mazi} only={MAIN} />
            <ConjTable id="muzari" title={`${cap(form.verb.muTl)}: şimdiki zaman`} cells={conj.muzari} only={MAIN} />
          </div>
          <Link href={`/fiil-cekimi/${form.verb.slug}`} prefetch={false} className="self-start font-semibold">{cap(form.verb.tl)} fiilinin bütün çekimleri ve emri</Link>
        </div>
      )}
      {form && !isBase && w.ar.split(' ').length === 1 && (
        <p className="m-0 p-5 rounded-xl bg-s1 border border-line text-prose leading-relaxed">
          <strong className="text-ink">{cap(w.tl)}</strong>, <Link href={`/fiil-cekimi/${form.verb.slug}`} prefetch={false} className="font-semibold">{form.verb.tl} ({form.verb.tr})</Link> fiilinin {TENSE_TR[form.tense]} çekimidir. Kişisi: {form.persons.map((p) => PERSONS[p].tr).join(' / ')}.
        </p>
      )}

      {/* "kitap arapça yazılışı" aramaları: kopyalanabilir yazım ve harf harf çözümü */}
      <section className="flex flex-col gap-4">
        <h2 className="m-0 text-xl font-bold">{meaning && meaning.length <= 40 ? cap(meaning) : cap(w.tl)} Arapça nasıl yazılır?</h2>
        {meaning && (
          <p className="m-0 text-prose leading-relaxed">
            <strong className="text-ink">{cap(meaning)}</strong> Arapçada <span className="font-ar text-[19px]" lang="ar" dir="rtl">{w.ar}</span> diye yazılır ve <strong className="text-ink">{w.tl}</strong> diye okunur.
            {variants.length > 0 && <> Diğer yazılışları: {variants.join(', ')}.</>}
          </p>
        )}
        <SpellingForms ar={w.ar} />
        <LetterByLetter ar={w.ar} />
      </section>

      {root && (
        <section className="p-6 rounded-[20px] bg-s1 border border-line flex flex-col gap-4">
          <h2 className="m-0 text-xl font-bold">Kökü: <span className="font-ar text-acct" lang="ar" dir="rtl">{spaced(root.letters)}</span> <span className="text-mute text-base font-semibold">({root.meaning})</span></h2>
          {root.note && <p className="m-0 text-prose leading-relaxed">{root.note}</p>}
          {family.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold tracking-[.08em] uppercase text-lab">Aynı kökten kelimeler</span>
              <div className="flex flex-wrap gap-2">
                {family.map((f) => (
                  <Link key={f.slug} href={`/kelime/${f.slug}`} className="px-3 py-1.5 rounded-xl bg-s3 border border-line2 inline-flex items-center gap-2 hover:border-lineh text-ink hover:text-ink">
                    <span className="font-ar text-[19px]" lang="ar" dir="rtl">{f.ar}</span><span className="text-sm text-soft">{f.tr.split(',')[0]}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {root.tr.length > 0 && <p className="m-0 text-sm text-mute2">Türkçede bu kökten: <span className="text-soft">{root.tr.join(', ')}</span></p>}
        </section>
      )}

      <section className="flex flex-wrap gap-3">
        {w.topics.map((t) => (
          <Link key={t.id} href={`/konu/${t.id}`} className="min-h-11 py-2 px-4 rounded-xl bg-okbg border border-okln text-okt font-semibold inline-flex items-center gap-2 hover:text-ink">Bu kelime derste geçiyor: {t.name} <Raw html={I.arrow(15)} /></Link>
        ))}
        <Link href="/kelime-bul" prefetch={false} className="h-11 px-4 rounded-xl bg-s2 border border-line3 text-soft font-semibold inline-flex items-center gap-2 hover:text-ink hover:border-lineh"><Raw html={I.search(15)} /> Başka bir kelime bul</Link>
        <Link href="/arapca-yazilisi" prefetch={false} className="h-11 px-4 rounded-xl bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">Başka kelimelerin Arapça yazılışı</Link>
        <Link href="/kelime" prefetch={false} className="h-11 px-4 rounded-xl bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">Tüm kelimeler</Link>
      </section>
    </div>
  );
}
