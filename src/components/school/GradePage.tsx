import Link from 'next/link';
import FaqList from '../FaqList';
import { I, Raw } from '../icons';
import { SayBtn } from '../AppProvider';
import type { Faq } from '@/lib/faq';
import { GRADES, gradeSlug, gradeUnits, NEW_PROGRAM, PROGRAM_URL, SCHOOL_YEAR, unitPdf, unitSlug, unitWords, type Grade } from '@/lib/school-units';
import { breadcrumbLd, jsonLd } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { getTopics } from '@/lib/topics';
import { readyWords } from '@/lib/words';

/* Bir sınıfın bütün üniteleri (/calisma-kagidi/5-sinif ... 8-sinif): hazır PDF, düzenlenebilir kâğıt, canlı yarışma ve ünitenin kelimeleri */

const FAQ = (g: Grade): Faq[] => [
  { q: 'Kâğıtlar ücretsiz mi, sınıfta dağıtabilir miyim?', a: 'Evet. PDF\'leri indirip dilediğin kadar yazdırabilir, okulda dağıtabilirsin. Üyelik gerekmez.' },
  { q: 'Bir ünite takımında neler var?', a: 'Ünitenin kelime listesi, eşleştirme, Türkçe anlamını yazma, Arapçasını yazma, harflerin üstünden gitme ve cevap anahtarı: toplam altı sayfa.' },
  { q: 'Her öğrenciye ya da şubeye farklı kâğıt verebilir miyim?', a: '“Kâğıdı düzenle” sayfasında “Kelimeleri karıştır” düğmesi soruları ve sıralarını değiştirir, cevap anahtarı da ona göre hazırlanır. Harekesiz yazdırmak ya da yalnızca bir alıştırmayı basmak da oradan yapılır.' },
  { q: 'Kelimeler nereden seçildi?', a: NEW_PROGRAM.includes(g)
    ? `${g}. sınıf Arapça öğretim programının (2025) her ünite için verdiği hedef kelimelerden. Okunuşları ve sesleri site hazırladı; sayfa MEB'in resmî yayını değildir.`
    : `${SCHOOL_YEAR} öğretim yılında okutulan ${g}. sınıf kitabının ünite sırası izlendi; kelimeler ünitelerin konularına göre sitenin sözlüğünden seçildi. Kitaptan metin ya da soru alınmadı; sayfa MEB'in resmî yayını değildir.` }
];

export const gradeMeta = (g: Grade) => ({
  title: `${g}. sınıf Arapça çalışma kâğıtları: ünite ünite PDF`,
  description: `${g}. sınıf Arapça ünite kelimeleri ve yazdırılabilir çalışma kâğıtları (${gradeUnits(g).map((u) => u.title).join(', ')}): eşleştirme, yazma, cevap anahtarı. Ücretsiz PDF.`,
  path: `/calisma-kagidi/${gradeSlug(g)}`
});

export default async function GradePage({ grade: g }: { grade: Grade }) {
  const base = siteOrigin(), path = `/calisma-kagidi/${gradeSlug(g)}`;
  const [topics, units] = await Promise.all([getTopics(), Promise.all(gradeUnits(g).map(async (u) => ({
    ...u, slug: unitSlug(u), pdf: unitPdf(u), count: unitWords(u).length,
    sets: await Promise.all(u.groups.map(async ([t, ws]) => [t, await readyWords(ws)] as const))
  })))]);
  const btn = 'min-h-11 px-4 py-1.5 rounded-xl border font-semibold inline-flex items-center gap-2';
  const soft = `${btn} bg-s2 border-line3 text-soft hover:text-ink hover:border-lineh`;
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
        breadcrumbLd(base, [[SITE_NAME, '/'], ['Çalışma kâğıdı', '/calisma-kagidi'], [`${g}. sınıf`, path]]),
        ...units.map((u) => ({
          '@context': 'https://schema.org', '@type': 'LearningResource', name: `${g}. sınıf Arapça ${u.n}. ünite: ${u.title} çalışma kâğıdı`, description: `${u.about}: ${u.count} kelime, alıştırmalar ve cevap anahtarı.`,
          inLanguage: 'tr', educationalLevel: `${g}. sınıf`, learningResourceType: 'Çalışma kâğıdı', isAccessibleForFree: true, teaches: 'Arapça', url: `${base}${path}#unite-${u.n}`,
          encoding: { '@type': 'MediaObject', contentUrl: base + u.pdf, encodingFormat: 'application/pdf' }, publisher: { '@type': 'Organization', name: SITE_NAME, url: base }
        }))
      ])} />
      <div className="flex flex-col gap-3">
        <Link href="/calisma-kagidi" className="self-start text-sm text-mute hover:text-ink">← Çalışma kâğıtları</Link>
        <h1 className="m-0 text-[32px] sm:text-[42px] leading-tight font-bold tracking-tight">{g}. sınıf Arapça çalışma kâğıtları</h1>
        <p className="m-0 text-lg text-mute max-w-[720px] leading-relaxed">Her ünite için altı sayfalık hazır PDF: kelime listesi, eşleştirme, yazma alıştırmaları ve cevap anahtarı. İndir, yazdır, dağıt. Aynı kelimelerle sınıfta canlı yarışma da açabilirsin.</p>
        <p className="m-0 text-[15px] text-mute2 max-w-[720px] leading-relaxed">{NEW_PROGRAM.includes(g)
          ? <>Kelimeler MEB&apos;in <a href={PROGRAM_URL} rel="noopener" target="_blank">2025 Arapça dersi öğretim programındaki</a> hedef kelimelerdir.</>
          : <>Üniteler {SCHOOL_YEAR} öğretim yılında okutulan kitabın sırasındadır.</>}</p>
        <nav aria-label="Üniteler" className="mt-1 flex flex-wrap gap-2">
          {units.map((u) => <a key={u.n} href={`#unite-${u.n}`} className={soft}>{u.n}. {u.title}</a>)}
        </nav>
      </div>

      {units.map((u) => (
        <section key={u.n} id={`unite-${u.n}`} aria-labelledby={`unite-${u.n}-ad`} className="scroll-mt-6 flex flex-col gap-5 p-5 sm:p-7 rounded-[24px] bg-s3 border border-line">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 id={`unite-${u.n}-ad`} className="m-0 text-[24px] sm:text-[28px] leading-tight font-bold tracking-tight">{u.n}. ünite: {u.title}</h2>
              <span className="ml-auto font-ar text-[26px] leading-[1.5] text-acct" lang="ar" dir="rtl">{u.ar}</span>
            </div>
            <p className="m-0 text-mute">{u.about.charAt(0).toLocaleUpperCase('tr') + u.about.slice(1)} · {u.count} kelime</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href={u.pdf} download className={`${btn} bg-acc border-acc text-onacc hover:text-onacc`}><Raw html={I.download(18)} /> PDF indir</a>
            <Link href={`/calisma-kagidi/${u.slug}`} prefetch={false} className={soft}><Raw html={I.pen(17)} /> Kâğıdı düzenle</Link>
            <Link href={`/canli?hazir=${u.slug}`} prefetch={false} className={soft}><Raw html={I.trophy(17)} /> Canlı yarışma aç</Link>
            <Link href={`/hazir-listeler/${u.slug}`} prefetch={false} className={soft}><Raw html={I.headphones(17)} /> Dinle ve çalış</Link>
          </div>
          <div className="flex flex-col gap-5">
            {u.sets.map(([t, ws]) => (
              <div key={t} className="flex flex-col gap-2">
                <h3 className="m-0 text-[15px] font-bold text-lab">{t}</h3>
                <ul className="m-0 p-0 list-none grid gap-x-6 grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))]">
                  {ws.map((w) => (
                    <li key={w.ar} className="min-h-12 py-1.5 border-b border-line4 flex flex-wrap items-center justify-between gap-x-3">
                      <span className="flex-[1_1_115px] min-w-0 flex flex-col leading-snug">
                        {w.slug ? <Link href={`/kelime/${w.slug}`} prefetch={false} className="font-semibold text-ink hover:text-acct wrap-break-word">{w.tr}</Link> : <span className="font-semibold wrap-break-word">{w.tr}</span>}
                        <span className="text-[13px] text-mute2">{w.tl}</span>
                      </span>
                      <span className="ml-auto max-w-full flex items-center gap-2"><span className="font-ar text-[21px] leading-[1.5] text-right" lang="ar" dir="rtl">{w.ar}</span><SayBtn text={w.ar} cls="w-8 h-8" size={14} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {u.lessons.length > 0 && (
            <p className="m-0 text-[15px] text-mute leading-relaxed">Bu ünitenin dersleri: {u.lessons.map((id, i) => {
              const t = topics.find((x) => x.id === id);
              return t && <span key={id}>{i > 0 && ', '}<Link href={`/konu/${id}`} prefetch={false} className="font-semibold">{t.name}</Link></span>;
            })}</p>
          )}
        </section>
      ))}

      <nav aria-label="Diğer sınıflar" className="flex flex-wrap items-center gap-2.5">
        {GRADES.filter((x) => x !== g).map((x) => <Link key={x} href={`/calisma-kagidi/${gradeSlug(x)}`} className={soft}>{x}. sınıf</Link>)}
        <Link href="/ogretmenler" className={soft}>Öğretmenler için</Link>
      </nav>
      <FaqList items={FAQ(g)} />
    </div>
  );
}
