'use client';

/* Kelime sayfasındaki "Kendini dene": anlamı öğrenip çıkacak ziyaretçiye tek dokunuşluk bir soru. Hesap istemez, sonuç saklanmaz. */
import Link from 'next/link';
import { useRef, useState } from 'react';
import type { QuizItem } from '@/lib/word-quiz';
import { Ar, SayBtn } from './AppProvider';
import { I, Raw } from './icons';

export default function WordQuiz({ items, next }: { items: QuizItem[]; next: { href: string; label: string } }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const head = useRef<HTMLHeadingElement>(null);
  const done = n >= items.length;
  const q = items[Math.min(n, items.length - 1)];
  const left = items.length - n - 1;
  const score = right === 0 ? 'hiçbiri' : right + ({ 1: '\'i', 2: '\'si', 3: '\'ü', 4: '\'ü' }[right] ?? '');

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setRight((r) => r + 1);
  }
  function go() { setPicked(null); setN(n + 1); head.current?.focus({ preventScroll: true }); }

  return (
    <section aria-labelledby="kendini-dene" className="p-5 sm:p-6 rounded-[22px] bg-s3 border border-line3 flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="kendini-dene" ref={head} tabIndex={-1} className="m-0 text-xl font-bold outline-hidden">Kendini dene</h2>
        {!done && <span className="text-sm text-mute2 tabular-nums">{n + 1} / {items.length}</span>}
      </div>
      {done ? (
        <div className="flex flex-col gap-4">
          <p className="m-0 text-soft text-[17px]"><strong className="text-ink">{right === items.length ? `${items.length} sorunun hepsi doğru.` : `${items.length} sorudan ${score} doğru.`}</strong> {right === items.length ? 'Güzel iş.' : 'Bir daha denersen aklında kalır.'}</p>
          <div className="flex flex-wrap gap-2.5">
            <Link href={next.href} prefetch={false} className="min-h-12 px-5 py-2 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">{next.label} <Raw html={I.arrow(16)} /></Link>
            <button type="button" onClick={() => { setN(0); setRight(0); setPicked(null); }} className="h-12 px-5 rounded-xl border border-line3 bg-s2 text-soft font-semibold hover:text-ink hover:border-lineh">Baştan dene</button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3 min-h-14">
            {q.kind === 'anlam'
              ? <><Ar t={q.ar} className="text-[36px] leading-[1.5] text-ink shrink-0" /><p className="m-0 text-[17px] text-soft leading-snug">{q.kin ? 'aynı kökten. Sence ne demek?' : 'Sence ne demek?'}</p></>
              : <p className="m-0 text-[17px] text-soft leading-snug"><strong className="text-ink">“{q.tr}”</strong> Arapçada hangisi?</p>}
          </div>
          <div role="group" aria-label="Seçenekler" className="grid grid-cols-2 gap-2.5">
            {q.options.map((o, i) => {
              const good = picked !== null && i === q.answer, bad = picked === i && i !== q.answer;
              return (
                <button key={i} type="button" onClick={() => pick(i)} aria-disabled={picked !== null}
                  className={`min-h-13 px-4 py-2.5 rounded-xl border text-left font-semibold flex items-center justify-between gap-2 ${good ? 'bg-okbg border-okln text-okt' : bad ? 'bg-badbg border-badln text-bad' : picked !== null ? 'bg-s1 border-line text-mute' : 'bg-s1 border-line3 text-ink hover:border-lineh'}`}>
                  {q.kind === 'anlam' ? <span className="min-w-0 wrap-break-word">{o}</span> : <Ar t={o} className="text-[24px] leading-[1.5]" />}
                  {(good || bad) && <Raw html={good ? I.check(17) : I.x(15)} />}
                </button>
              );
            })}
          </div>
          <div aria-live="polite" className="flex flex-wrap items-center justify-between gap-3 min-h-11">
            {picked === null
              ? <span className="text-sm text-mute2">{left > 0 ? `${left} soru daha var, 1 dakika sürer.` : 'Son soru.'}</span>
              : <span className="text-[15px] text-soft flex items-center gap-2 min-w-0"><SayBtn text={q.ar} name={q.tr} cls="w-9 h-9" size={16} /><span className="min-w-0"><strong className={picked === q.answer ? 'text-okt' : 'text-bad'}>{picked === q.answer ? 'Doğru.' : 'Yanlış.'}</strong> <span lang="ar" dir="rtl" className="font-ar text-[19px]">{q.ar}</span> ({q.tl}): {q.tr}</span></span>}
            {picked !== null && <button type="button" onClick={go} className="h-11 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 shrink-0">{left > 0 ? 'Devam et' : 'Bitir'} <Raw html={I.arrow(16)} /></button>}
          </div>
        </>
      )}
    </section>
  );
}
