import type { Metadata } from 'next';
import Form from 'next/form';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Ar, SayBtn } from '@/components/AppProvider';
import ConjTable from '@/components/ConjTable';
import CopyBtn from '@/components/CopyBtn';
import Examples from '@/components/Examples';
import { LetterByLetter, SpellingForms } from '@/components/Spelling';
import WordQuiz from '@/components/WordQuiz';
import AddToList from '@/components/lists/AddToList';
import { I, Raw } from '@/components/icons';
import { PERSONS } from '@/lib/conjugate';
import { getExampleMap } from '@/lib/examples';
import { READY_LISTS, UNIT_GROUP } from '@/lib/ready-lists';
import { rootOf, spaced } from '@/lib/roots';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { formOf, TENSE_TR, verbTable } from '@/lib/verbs';
import { strip } from '@/lib/text';
import { getQuizPool, getWord, getWordPages, movedWord, toQuizWord } from '@/lib/words';
import { wordQuiz } from '@/lib/word-quiz';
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

// Anlam ve Arapça yazım ilk ekrana sığsın: uzun olan küçülür
const bySize = (n: number, steps: [max: number, cls: string][], last: string) => steps.find(([max]) => n <= max)?.[1] ?? last;
const trSize = (s: string) => bySize(s.length, [[14, 'text-[38px] sm:text-[46px]'], [30, 'text-[29px] sm:text-[36px]'], [60, 'text-[23px] sm:text-[28px]']], 'text-[20px] sm:text-[22px]');
const arSize = (s: string) => bySize(strip(s).length, [[6, 'text-[64px] sm:text-[80px]'], [10, 'text-[52px] sm:text-[64px]'], [18, 'text-[38px] sm:text-[48px]']], 'text-[29px] sm:text-[36px]');

function StudyLink({ href, icon, kind, name }: { href: string; icon: string; kind: string; name: string }) {
  return (
    <Link href={href} className="cat min-h-16 px-4 py-3 rounded-2xl bg-s1 border border-line text-ink hover:text-ink flex items-center gap-3.5">
      <span className="text-acct shrink-0"><Raw html={icon} /></span>
      <span className="min-w-0 flex-1 flex flex-col"><span className="text-[13px] text-mute2">{kind}</span><span className="font-bold leading-snug">{name}</span></span>
      <span className="text-mute2 shrink-0"><Raw html={I.arrow(16)} /></span>
    </Link>
  );
}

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
  const [w, all, examples, pool] = await Promise.all([getWord(slug), getWordPages(), getExampleMap(), getQuizPool()]);
  if (!w) {
    const to = await movedWord(slug);
    if (to) permanentRedirect(`/kelime/${to}`);
    notFound();
  }
  const root = rootOf(w.ar);
  const family = root ? all.filter((x) => x.slug !== w.slug && x.root === root.letters).slice(0, 12) : [];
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

  const quiz = wordQuiz(toQuizWord(w), pool);
  // Kelimenin geçtiği konu listeleri (kitap ünite listeleri hariç: çok kelimede geçer, konuyu göstermez)
  const lists = READY_LISTS.filter((l) => l.group !== UNIT_GROUP && !l.grade && l.words.includes(w.ar)).slice(0, 2);
  const next = w.topics[0] ? { href: `/konu/${w.topics[0].id}`, label: `Dersine geç: ${w.topics[0].name}` }
    : lists[0] ? { href: `/hazir-listeler/${lists[0].slug}`, label: `Listesini çalış: ${lists[0].title}` } : { href: '/seviye-testi', label: 'Seviyeni bul: 5 dakika' };

  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-20 flex flex-col gap-6 sm:gap-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <Form action="/kelime-bul" prefetch={false} role="search" className="relative flex">
        <label htmlFor="kelime-ara" className="sr-only">Kelime ara</label>
        <input id="kelime-ara" name="q" required maxLength={40} autoComplete="off" enterKeyHint="search" placeholder="Kelime ara: kitap, kitâb, كتاب"
          className="w-full h-12 pl-4 pr-14 rounded-xl bg-s2 border border-line3 text-ink text-base outline-hidden focus:border-acc placeholder:text-mute2" />
        <button type="submit" aria-label="Ara" className="absolute right-1 top-1 w-10 h-10 rounded-lg text-acct hover:bg-s5 inline-flex items-center justify-center"><Raw html={I.search(18)} /></button>
      </Form>

      <header className="flex flex-col gap-4">
        <nav aria-label="Sayfa yolu" className="text-sm text-faint flex flex-wrap gap-2">
          <Link href="/kelime" prefetch={false} className="text-mute hover:text-ink">Arapça kelimeler</Link><span>/</span><span className="text-soft">{w.tl}</span>
        </nav>
        <h1 className="m-0 text-[21px] sm:text-2xl font-semibold text-mute leading-snug">{cap(w.tl)} ne demek?</h1>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div className="min-w-0 flex-[1_1_150px] flex flex-col gap-2">
            <p className={`m-0 font-bold text-ink leading-[1.15] tracking-tight wrap-break-word ${trSize(w.tr)}`}>{w.tr}</p>
            <p className="m-0 flex flex-wrap gap-x-3.5 gap-y-0.5 text-mute leading-relaxed"><span>okunuşu <strong className="text-ink">{w.tl}</strong></span>{w.type && <span>{w.type}</span>}{w.en && <span className="en">İng. {w.en}</span>}</p>
          </div>
          <Ar t={w.ar} className={`ml-auto max-w-full text-right text-acct leading-[1.5] ${arSize(w.ar)}`} />
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:flex max-[339px]:[&_svg]:hidden">
          <button type="button" data-say={w.ar} className="h-12 px-2 sm:px-6 rounded-xl bg-acc text-onacc text-[15px] font-bold inline-flex items-center justify-center gap-2"><Raw html={I.speaker(18)} /> Dinle</button>
          <AddToList word={w} big className="w-full sm:w-auto" />
          <CopyBtn text={w.ar} big />
        </div>
        {w.muAr && (
          <div className="pl-4 pr-2.5 py-2 rounded-xl bg-s1 border border-line flex items-center justify-between gap-3">
            <p className="m-0 flex flex-col text-[13px] text-mute2">Şimdiki / geniş zaman <strong className="text-base text-soft">{w.muTl}</strong></p>
            <span className="flex items-center gap-3"><Ar t={w.muAr} className="text-[27px] leading-[1.5] text-ink" /><SayBtn text={w.muAr} /></span>
          </div>
        )}
        {homographs.length > 0 && (
          <p className="m-0 text-[15px] text-mute leading-relaxed">
            Aynı okunuşla başka anlamlar:{' '}
            {homographs.map((h, i) => (
              <span key={h.slug}>{i > 0 && ', '}<Link href={`/kelime/${h.slug}`} prefetch={false} className="text-acct font-semibold hover:text-ink">{h.tl} ({primaryMeaning(h.tr)})</Link></span>
            ))}
          </p>
        )}
        {w.note && <p className="m-0 flex gap-2 text-[15px] text-prose leading-relaxed"><span className="text-acct shrink-0 mt-0.5"><Raw html={I.bulb(17)} /></span>{w.note}</p>}
      </header>

      {quiz.length > 0 && <WordQuiz key={w.slug} items={quiz} next={next} />}

      {(w.topics.length > 0 || lists.length > 0) && (
        <nav aria-label="Bu kelimeyi çalış" className="grid gap-2.5 sm:grid-cols-2">
          {w.topics.slice(0, 2).map((t) => <StudyLink key={t.id} href={`/konu/${t.id}`} icon={I.book(19)} kind="Bu kelimenin dersi" name={t.name} />)}
          {lists.map((l) => <StudyLink key={l.slug} href={`/hazir-listeler/${l.slug}`} icon={I.cards(19)} kind={`Kelime listesi · ${l.words.length} kelime`} name={l.title} />)}
        </nav>
      )}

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
        <Link href="/kelime-bul" prefetch={false} className="h-11 px-4 rounded-xl bg-s2 border border-line3 text-soft font-semibold inline-flex items-center gap-2 hover:text-ink hover:border-lineh"><Raw html={I.search(15)} /> Başka bir kelime bul</Link>
        <Link href="/arapca-yazilisi" prefetch={false} className="h-11 px-4 rounded-xl bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">Başka kelimelerin Arapça yazılışı</Link>
        <Link href="/kelime" prefetch={false} className="h-11 px-4 rounded-xl bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">Tüm kelimeler</Link>
      </section>
    </div>
  );
}
