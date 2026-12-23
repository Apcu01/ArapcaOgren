'use client';

/* Emsile sayfasının tablosu: fiil seçilince 24 siga ve mazi/muzari çekimi o fiille kurulur. Sunucu nasara ile yazar */
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { EMSILE_VERBS, emsile, maziOf, muttaride } from '@/lib/emsile';
import { Ar, SayBtn } from './AppProvider';
import ConjTable from './ConjTable';

export default function EmsileView({ pages }: { pages: Record<string, string> }) {
  const [slug, setSlug] = useState(EMSILE_VERBS[0].slug);
  const v = EMSILE_VERBS.find((x) => x.slug === slug)!;
  const rows = useMemo(() => emsile(v), [v]);
  const conj = useMemo(() => muttaride(v), [v]);
  const name = rows[0].tl;
  return (
    <>
      <section aria-labelledby="muhtelife" className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 id="muhtelife" className="m-0 text-[24px] font-bold tracking-tight">Emsile-i muhtelife: 24 siga</h2>
          <p className="m-0 text-mute leading-relaxed">Kitaplar bu tabloyu nasara fiiliyle öğretir. Aynı kalıpları başka bir fiilde görmek için fiili değiştir.</p>
        </div>
        <div role="radiogroup" aria-label="Fiil" className="flex flex-wrap gap-2">
          {EMSILE_VERBS.map((x) => (
            <button key={x.slug} type="button" role="radio" aria-checked={x.slug === slug} onClick={() => setSlug(x.slug)}
              className={`min-h-11 px-3.5 rounded-xl border inline-flex items-center gap-2 ${x.slug === slug ? 'bg-acc border-acc text-onacc' : 'bg-s2 border-line3 text-soft hover:text-ink hover:border-lineh'}`}>
              <span className="font-ar text-[20px]" lang="ar" dir="rtl">{maziOf(x)}</span><span className="text-sm font-semibold">{x.tr.mas}</span>
            </button>
          ))}
        </div>
        <ol className="m-0 p-0 list-none border-t border-line2" aria-live="polite">
          {rows.map((r) => (
            <li key={r.n} className="grid grid-cols-[26px_minmax(0,1fr)_auto_44px] items-center gap-x-3 py-2.5 border-b border-line2">
              <span className="text-sm font-bold text-mute tabular-nums">{r.n}</span>
              <span className="min-w-0 flex flex-col"><b className="leading-snug">{r.name}</b><span className="text-[15px] text-soft leading-snug">{r.tr}</span></span>
              <span className="flex flex-col items-end text-right"><Ar t={r.ar} className="text-[25px] sm:text-[28px] leading-[1.6] text-ink" /><span className="text-sm text-mute">{r.tl}</span></span>
              <SayBtn text={r.ar} name={r.tl} cls="w-11 h-11" />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="muttaride" className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 id="muttaride" className="m-0 text-[24px] font-bold tracking-tight">Emsile-i muttaride: {name} fiilinin çekimi</h2>
          <p className="m-0 text-mute leading-relaxed">Yukarıdaki 24 biçimden her birinin kişilere göre çekilmiş hâline muttaride denir. Mazi ve muzari 14 kişiye göre çekilir.{pages[slug] && <> Emir, mansup ve meczum tabloları <Link href={pages[slug]} className="font-semibold">{name} fiil çekimi</Link> sayfasında.</>}</p>
        </div>
        <div className="grid gap-x-6 gap-y-8 lg:grid-cols-2 items-start">
          <ConjTable id="mazi" title="Mazi (geçmiş zaman)" cells={conj.mazi} />
          <ConjTable id="muzari" title="Muzari (şimdiki ve geniş zaman)" cells={conj.muzari} />
        </div>
      </section>
    </>
  );
}
