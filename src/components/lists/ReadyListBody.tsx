'use client';

/* Hazır listenin düğmeleri ve kelimeleri. Kitap ünite listesinde "yalnızca bu ünitede yeni" seçilince önceki ünitelerin
   listelerinde de geçen kelimeler gizlenir; kopyalama ve canlı yarışma da bu seçimle yapılır. #yeni adresi bu seçimle açılır. */
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { Ar, SayBtn } from '../AppProvider';
import CopyShared from './CopyShared';

/** fresh: bu ünitede ilk kez geçiyor (yalnızca kitap ünite listelerinde işaretlenir) */
export type ReadyWord = { ar: string; tl: string; tr: string; slug: string; fresh?: true };

export default function ReadyListBody({ slug, words, intro }: { slug: string; words: ReadyWord[]; intro: ReactNode }) {
  const freshCount = words.filter((w) => w.fresh).length;
  const hasFresh = freshCount > 0 && freshCount < words.length;
  const [onlyNew, setOnlyNew] = useState(false);
  useEffect(() => { if (hasFresh && location.hash === '#yeni') setOnlyNew(true); }, [hasFresh]);

  function choose(v: boolean) {
    setOnlyNew(v);
    window.history.replaceState(null, '', location.pathname + location.search + (v ? '#yeni' : ''));
  }

  const on = hasFresh && onlyNew;
  const shown = on ? words.filter((w) => w.fresh) : words;
  const page = `/hazir-listeler/${slug}`;
  return (
    <>
      <section className="flex flex-col gap-4 p-6 sm:p-8 rounded-[24px] bg-s3 border border-line">
        {intro}
        {hasFresh && (
          <div className="flex flex-col gap-2">
            <div role="group" aria-label="Gösterilecek kelimeler" className="self-start flex flex-wrap gap-1 p-1 rounded-xl bg-s2 border border-line3">
              {[false, true].map((v) => (
                <button key={String(v)} type="button" onClick={() => choose(v)} aria-pressed={on === v}
                  className={`h-10 px-4 rounded-lg text-sm font-semibold ${on === v ? 'bg-acc text-onacc' : 'text-soft hover:text-ink'}`}>
                  {v ? `Yalnızca bu ünitede yeni (${freshCount})` : `Bütün kelimeler (${words.length})`}
                </button>
              ))}
            </div>
            <span className="text-sm text-mute max-w-[640px]">Yalnızca yeni seçilirse önceki ünitelerin listelerinde de geçen kelimeler (yönergeler, tekrarlar) çıkar; kopyalama ve yarışma da bu seçimle yapılır.</span>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <CopyShared copyUrl={`/api/ready/${slug}/copy${on ? '?yeni=1' : ''}`} back={page + (on ? '#yeni' : '')} />
          <Link href={`/canli?hazir=${slug}${on ? '&yeni=1' : ''}`} className="h-12 px-5 rounded-xl border border-line3 bg-s2 text-ink font-semibold inline-flex items-center hover:text-ink hover:border-lineh">Bu listeyle canlı yarışma aç</Link>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-[22px] font-bold">{on ? 'Bu ünitede yeni kelimeler' : 'Kelimeler'} ({shown.length})</h2>
        <div className="flex flex-col gap-2">
          {shown.map((w) => (
            <div key={w.ar} className="flex items-center gap-2.5 sm:gap-5 pl-3.5 pr-2.5 sm:px-5 py-3 rounded-2xl bg-s4 border border-line3">
              {/* Uzun ifadede ikisi yan yana sığmazsa Arapça alta geçer: Türkçe sıkışıp kelimeler ortadan bölünmesin */}
              <div className="flex-1 min-w-0 flex flex-wrap items-center justify-between gap-x-3 sm:gap-x-5 gap-y-1">
                {w.slug
                  ? <Link href={`/kelime/${w.slug}`} prefetch={false} className="flex-[1_1_130px] min-w-0 text-[15px] sm:text-[16px] font-semibold text-ink hover:text-acct wrap-break-word">{w.tr}</Link>
                  : <span className="flex-[1_1_130px] min-w-0 text-[15px] sm:text-[16px] font-semibold text-ink wrap-break-word">{w.tr}</span>}
                <div className="ml-auto max-w-full flex flex-col items-end text-right">
                  <Ar t={w.ar} className="text-[22px] sm:text-[24px] text-ink leading-[1.5]" />
                  <span className="tl text-xs text-mute">{w.tl}</span>
                </div>
              </div>
              <SayBtn text={w.ar} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
