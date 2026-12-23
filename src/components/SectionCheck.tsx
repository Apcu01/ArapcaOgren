'use client';

/* Ders bölümünün sonundaki kısa kontrol: bölümün örnek cümlelerinden bir iki soru. Okuyan, uzun dersin ortasında da nerede olduğunu ve
   anlayıp anlamadığını görsün. Sonuç saklanmaz, ders yüzdesine sayılmaz. Sorular rastgele değildir: sunucu ve tarayıcı aynısını çizer. */
import { useMemo, useState } from 'react';
import type { Example } from '@/lib/types';
import { hash53 } from '@/lib/qkey';
import { Ar, SayBtn } from './AppProvider';
import { I, Raw } from './icons';

type Item = { ex: Example; toAr: boolean; options: string[]; answer: string };

/** ex: bölümün örnekleri; pool: dersin bütün örnekleri (yanlış seçenekler) */
export function sectionQuiz(seed: string, ex: Example[], pool: Example[]): Item[] {
  const order = <T,>(list: T[], key: (x: T) => string) => list.map((x) => [hash53(seed + key(x)), x] as const).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).map((x) => x[1]);
  const usable = order(ex.filter((e) => e.ar && e.tr), (e) => e.ar).slice(0, 2);
  return usable.flatMap((e, i) => {
    const toAr = i === 1, side = (x: Example) => (toAr ? x.ar : x.tr);
    // Yanlışlar önce aynı bölümden: yalnızca konuyu anlayan ayırt edebilsin
    const wrong = [...new Set([...order(ex, side), ...order(pool, side)].filter((x) => x.ar !== e.ar && x.tr !== e.tr).map(side))].slice(0, 2);
    return wrong.length < 2 ? [] : [{ ex: e, toAr, answer: side(e), options: order([side(e), ...wrong], (x) => 'o' + x) }];
  });
}

export default function SectionCheck({ id, ex, pool, no, total }: { id: string; ex: Example[]; pool: Example[]; no: number; total: number }) {
  const items = useMemo(() => sectionQuiz(id, ex, pool), [id, ex, pool]);
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  if (!items.length) return null;
  const q = items[n];
  const right = picked === q.answer;
  return (
    <div role="group" aria-label={`${no}. bölümün kontrol sorusu`} className="p-4 sm:p-5 rounded-2xl bg-s3 border border-line3 flex flex-col gap-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-bold">{q.toAr ? 'Arapçası hangisi?' : 'Bu cümle ne demek?'}</span>
        <span className="text-[13px] text-mute2 whitespace-nowrap">Bölüm {no} / {total}</span>
      </div>
      {q.toAr ? <p className="m-0 text-[17px] text-soft leading-snug">“{q.ex.tr}”</p> : <Ar t={q.ex.ar} className="text-[27px] text-ink text-left" />}
      <div className={`grid gap-2 ${q.toAr ? 'sm:grid-cols-3' : ''}`}>
        {q.options.map((o) => {
          const good = picked !== null && o === q.answer, bad = picked === o && !good;
          return (
            <button key={o} type="button" onClick={() => { if (picked === null) setPicked(o); }} aria-disabled={picked !== null}
              className={`min-h-12 px-4 py-2 rounded-xl border text-left flex items-center justify-between gap-3 ${good ? 'bg-okbg border-okln text-okt font-semibold' : bad ? 'bg-badbg border-badln text-bad font-semibold' : picked !== null ? 'bg-s1 border-line text-mute' : 'bg-s1 border-line3 text-ink hover:border-lineh'}`}>
              {q.toAr ? <Ar t={o} className="text-[22px] leading-[1.6]" /> : <span className="min-w-0">{o}</span>}
              {(good || bad) && <Raw html={good ? I.check(17) : I.x(15)} />}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className={picked === null ? 'sr-only' : 'flex flex-wrap items-center justify-between gap-3'}>
        {picked !== null && (
          <>
            <span className="flex items-center gap-2.5 min-w-0 text-[15px] text-soft"><SayBtn text={q.ex.ar} name={q.ex.tr} cls="w-9 h-9" size={16} /><strong className={right ? 'text-okt' : 'text-bad'}>{right ? 'Doğru.' : 'Bu değil, yeşil olan doğru.'}</strong></span>
            {items[n + 1] && <button type="button" onClick={() => { setN(n + 1); setPicked(null); }} className="h-11 px-4 rounded-xl border border-line3 bg-s2 text-soft font-semibold hover:text-ink hover:border-lineh">Bir soru daha</button>}
          </>
        )}
      </div>
    </div>
  );
}
