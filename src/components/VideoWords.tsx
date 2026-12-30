'use client';

/* Videolardaki kelimeler: en yeni video büyük, sonra kısa deneme, sonra eskiler. Satırın kendisi dinleme düğmesidir:
   videodan gelen kişi duyduğu kelimeyi arar, önce sesini duymak ister. */
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { VideoEntry, VideoWord } from '@/lib/video-words';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';

type Word = VideoWord & { slug: string };
type Entry = Omit<VideoEntry, 'words'> & { words: Word[] };

export default function VideoWords({ list, quiz }: { list: Entry[]; quiz: ReactNode }) {
  const { tx } = useApp();
  const [last, ...rest] = list;
  if (!last) return null;

  const row = (x: Word, big: boolean) => (
    <li key={x.ar} className="flex items-stretch border-t border-line2">
      <button type="button" data-say={x.ar} aria-label={`${x.tr}: dinle`} className="flex-1 min-w-0 min-h-[72px] py-2 pr-2 bg-transparent text-ink text-left flex items-center gap-3 hover:bg-s1">
        <span className="w-10 h-10 shrink-0 rounded-full border border-line3 bg-chip text-acct flex items-center justify-center"><Raw html={I.speaker(17)} /></span>
        <span className="flex-1 min-w-0 flex flex-col"><b className={`leading-tight wrap-break-word ${big ? 'text-[22px]' : 'text-[18px]'}`}>{x.tr}</b><span className="tl text-[15px] text-mute">{x.tl}</span></span>
        <Raw html={tx.ar(x.ar, `${big ? 'text-[44px]' : 'text-[34px]'} leading-[1.5] text-accs shrink-0`)} />
      </button>
      {x.slug ? <Link href={`/kelime/${x.slug}`} prefetch={false} aria-label={`${x.tr}: kelime sayfası`} className="w-11 shrink-0 flex items-center justify-center text-mute2 hover:text-ink"><Raw html={I.arrow(17)} /></Link> : <span className="w-11 shrink-0" />}
    </li>
  );
  const entry = (v: Entry, big = false) => (
    <article key={v.id} id={v.id} aria-labelledby={'v-' + v.id} className={`scroll-mt-20 flex flex-col ${big ? 'p-5 sm:p-6 rounded-[22px] bg-s4 border border-line3 gap-2' : 'gap-1.5'}`}>
      {big && <span className="text-[13px] font-bold text-lab">Son video</span>}
      <h2 id={'v-' + v.id} className={`m-0 font-bold tracking-tight leading-snug ${big ? 'text-[25px]' : 'text-xl'}`}>{v.title}</h2>
      {v.heard && <p className="m-0 text-[15px] text-mute">Türkçede <b className="text-soft line-through decoration-2 decoration-bad/70">{v.heard}</b> sanılır.</p>}
      {v.note && <Raw as="p" className="m-0 text-[17px] text-soft leading-relaxed" html={tx.text(v.note)} />}
      {v.words.length > 0 && <ul className="m-0 mt-1.5 p-0 list-none border-b border-line2">{v.words.map((x) => row(x, big && v.words.length < 4))}</ul>}
      {v.link && <Link href={v.link.href} className="self-start min-h-11 inline-flex items-center gap-2 font-semibold">{v.link.label} <Raw html={I.arrow(16)} /></Link>}
    </article>
  );

  return (
    <>
      {entry(last, true)}
      {quiz}
      {rest.length > 0 && <div className="flex flex-col gap-9">{rest.map((v) => entry(v))}</div>}
    </>
  );
}
