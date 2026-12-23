'use client';

/* Hazır listenin sayfasındaki kartlar: basılacak düğme aramadan, hesap açmadan çalışmaya başlanır.
   "Tekrar sor" denen kelime destenin sonuna gider; kelimelerin durumu öbür çalışma modlarıyla ortaktır. */
import { useState } from 'react';
import { Ar, SayBtn } from '../AppProvider';
import { I, Raw } from '../icons';
import type { ModeProps } from './StudyShell';
import { statusOf, type ListItem } from '@/lib/study';

export default function QuickCards({ list, study, next }: Pick<ModeProps, 'list' | 'study'> & { next: string }) {
  // Deste kelimenin numarasıyla tutulur: çalıştıkça listedeki durum değişir, sıra değişmez
  const [queue, setQueue] = useState<number[] | null>(null);
  const [asked, setAsked] = useState(0);
  const [again, setAgain] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const all = list.items;
  // Yarıda bırakılan listede öğrenilenler yeniden gösterilmez; hepsi öğrenildiyse baştan
  const fresh = all.filter((x) => statusOf(x) !== 'learned');
  const start = (fresh.length ? fresh : all).map((x) => x.id);
  const deck = queue ?? start;
  const total = queue ? asked + new Set(deck).size : start.length;
  const card: ListItem | undefined = all[deck[0] - 1];
  const learned = all.length - fresh.length;

  function answer(ok: boolean) {
    study.answer(card!.id, ok);
    setOpen(false);
    if (ok) { setQueue(deck.slice(1)); setAsked(asked + 1); }
    else { setQueue([...deck.slice(1), deck[0]]); setAgain((a) => (a.includes(card!.id) ? a : [...a, card!.id])); }
  }
  function restart(ids: number[]) { setQueue(ids); setAsked(0); setAgain([]); setOpen(false); }

  return (
    <section aria-labelledby="kartlarla" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3 text-[15px]">
        <h2 id="kartlarla" className="m-0 text-[15px] font-semibold text-soft">Kartlarla çalış</h2>
        <span className="text-mute tabular-nums" aria-live="polite">{card ? `${Math.min(asked + 1, total)} / ${total}` : `${total} / ${total}`}</span>
      </div>
      {card ? (
        <>
          <div className="relative">
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
              className="w-full min-h-[216px] px-5 py-8 rounded-[22px] bg-s4 border-[1.5px] border-lineh flex flex-col items-center justify-center gap-3 text-center text-ink">
              <Ar t={card.ar} className={`leading-[1.6] ${card.ar.length > 34 ? 'text-[27px]' : card.ar.length > 18 ? 'text-[34px]' : 'text-[44px]'}`} />
              {open ? (
                <span className="pop flex flex-col gap-1">
                  <span className="text-[22px] font-bold leading-snug wrap-break-word">{card.tr}</span>
                  {card.tl && <span className="tl text-mute">{card.tl}</span>}
                </span>
              ) : <span className="text-mute">Anlamını tahmin et, sonra dokun</span>}
            </button>
            <span className="absolute top-2.5 right-2.5"><SayBtn text={card.ar} name="Kartı sesli" cls="w-11 h-11" /></span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button type="button" onClick={() => answer(false)} className="h-[52px] rounded-xl border-[1.5px] border-line3 bg-s4 text-ink font-bold hover:border-lineh">Tekrar sor</button>
            <button type="button" onClick={() => answer(true)} className="h-[52px] rounded-xl bg-acc text-onacc font-bold">Biliyorum</button>
          </div>
        </>
      ) : (
        <div className="pop min-h-[216px] px-5 py-7 rounded-[22px] bg-s4 border-[1.5px] border-line3 flex flex-col items-center justify-center gap-4 text-center">
          <p className="m-0 text-xl font-bold">{again.length ? `${total} kelime bitti, ${again.length} tanesinde takıldın.` : `${total} kelimenin hepsini bildin.`}</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {again.length > 0
              ? <button type="button" onClick={() => restart(again)} className="h-12 px-5 rounded-xl bg-acc text-onacc font-bold">Takıldıklarımı sor</button>
              : <a href={next} className="h-12 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">Şimdi test et <Raw html={I.arrow(16)} /></a>}
            <button type="button" onClick={() => restart(all.map((x) => x.id))} className="h-12 px-5 rounded-xl border border-line3 bg-s2 text-soft font-semibold hover:text-ink hover:border-lineh">Baştan başla</button>
          </div>
        </div>
      )}
      {learned > 0 && <p className="m-0 text-sm text-mute2">Bu listede {learned} / {all.length} kelimeyi öğrendin.</p>}
    </section>
  );
}
