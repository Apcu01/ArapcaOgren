'use client';

/* Üst bölümdeki arama: her sayfada aynı yerde. Yazdıkça kelime ve sayfa önerir; Enter bütün sonuçları (/kelime-bul) açar.
   JavaScript yokken de sıradan bir form olarak çalışır. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { loadSearch, searchPages, suggest, useSearchData } from '@/lib/site-search';
import { useVoice } from '@/lib/use-voice';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';

const hrefOf = (q: string) => '/kelime-bul?q=' + encodeURIComponent(q.trim().slice(0, 40));

export default function SearchBox({ className = '' }: { className?: string }) {
  const { toast } = useApp();
  const router = useRouter();
  const id = useId();
  const data = useSearchData();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(-1);
  const box = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const go = (href: string) => { setOpen(false); input.current?.blur(); setQ(''); router.push(href); };
  const voice = useVoice((said) => go(hrefOf(said)), toast);

  const typed = q.trim();
  const items = useMemo(() => {
    if (!data || typed.length < 2) return [];
    const words = suggest(data.rows, typed, 5).map(([tr, ar, tl, href]) => ({ href, title: tr, sub: tl, ar }));
    const pages = searchPages(data.pages, typed, words.length > 3 ? 2 : 4).map(([title, kind, href]) => ({ href, title, sub: kind, ar: '' }));
    return [...words, ...pages];
  }, [data, typed]);
  const show = open && typed.length > 1 && !!data;
  const last = items.length; // son satır: bütün sonuçlar

  useEffect(() => setAt(-1), [typed]);
  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent | FocusEvent) => { if (box.current && !e.composedPath().includes(box.current)) setOpen(false); };
    document.addEventListener('pointerdown', h);
    document.addEventListener('focusin', h);
    return () => { document.removeEventListener('pointerdown', h); document.removeEventListener('focusin', h); };
  }, [open]);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === 'Escape') { if (show) { e.stopPropagation(); setOpen(false); } else input.current?.blur(); return; }
    if (!show || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    setAt((i) => { const n = last + 1, x = i + (e.key === 'ArrowDown' ? 1 : -1); return x < -1 ? n - 1 : x >= n ? -1 : x; });
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!typed) { input.current?.focus(); return; }
    go(at >= 0 && at < last ? items[at].href : hrefOf(typed));
  }

  const row = (on: boolean) => `flex items-center gap-3 px-3.5 min-h-12 py-1.5 rounded-xl text-ink hover:text-ink ${on ? 'bg-s5' : 'hover:bg-s5'}`;
  return (
    <form ref={box} action="/kelime-bul" role="search" onSubmit={submit} className={`relative ${className}`}>
      <label className="flex items-center gap-2.5 h-[50px] lg:h-11 pl-3.5 pr-1 rounded-xl bg-s4 border-[1.5px] border-line3 text-mute">
        <Raw html={I.search(18)} /><span className="sr-only">Sitede ara</span>
        <input ref={input} name="q" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); loadSearch(); }} onFocus={() => { loadSearch(); setOpen(true); }} onKeyDown={onKey}
          data-search role="combobox" aria-expanded={show} aria-controls={id} aria-activedescendant={show && at >= 0 ? `${id}-${at}` : undefined} aria-autocomplete="list"
          maxLength={40} autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="search" placeholder="Kelime ara: kitap, kitâb, كتاب"
          className="flex-1 min-w-0 h-full bg-transparent border-0 outline-hidden text-ink text-base placeholder:text-mute" />
        {voice.can && !typed && (
          <button type="button" onClick={voice.toggle} aria-label={voice.listening ? 'Dinleniyor, durdurmak için dokun' : 'Söyleyerek ara'} title="Söyleyerek ara"
            className={`w-10 h-10 shrink-0 rounded-lg inline-flex items-center justify-center ${voice.listening ? 'bg-bad text-onacc animate-pulse' : 'text-acct hover:bg-s5'}`}><Raw html={I.mic(19)} /></button>
        )}
        {typed && <button type="submit" aria-label="Ara" className="w-10 h-10 shrink-0 rounded-lg text-acct hover:bg-s5 inline-flex items-center justify-center"><Raw html={I.arrow(19)} /></button>}
      </label>
      <div id={id} role="listbox" aria-label="Öneriler" hidden={!show} className="absolute left-0 right-0 top-full mt-2 z-50 p-1.5 rounded-2xl bg-s4 border border-line3 shadow-2xl max-h-[min(70dvh,480px)] overflow-y-auto">
        {items.map((x, i) => (
          <Link key={x.href} id={`${id}-${i}`} role="option" aria-selected={at === i} tabIndex={-1} prefetch={false} href={x.href} onClick={() => { setOpen(false); setQ(''); }} className={row(at === i)}>
            <span className="flex-1 min-w-0 flex flex-col"><span className="font-semibold leading-snug truncate">{x.title}</span><span className="text-[13px] text-mute2 truncate">{x.sub}</span></span>
            {x.ar && <span className="font-ar text-[22px] leading-[1.6] shrink-0 max-w-[55%] truncate" lang="ar" dir="rtl">{x.ar}</span>}
          </Link>
        ))}
        <Link id={`${id}-${last}`} role="option" aria-selected={at === last} tabIndex={-1} prefetch={false} href={hrefOf(typed || ' ')} onClick={() => { setOpen(false); setQ(''); }} className={`${row(at === last)} text-acct! font-semibold`}>
          <Raw html={I.search(16)} /> “{typed}” için bütün sonuçlar
        </Link>
      </div>
    </form>
  );
}
