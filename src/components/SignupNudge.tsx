'use client';

/* Hesapsız çalışan birine, birkaç etkinlik bitirince ilerlemesinin yalnızca bu tarayıcıda olduğunu hatırlatan küçük kart.
   "Şimdi değil" denince o anki sayı saklanır; ancak AGAIN kadar daha çalışınca bir kez daha görünür, en fazla MAX_SHOWS kez. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useApp } from './AppProvider';
import { I } from './icons';
import type { ProgressState } from '@/lib/types';

const KEY = 'arblearn:signup-nudge';
const FIRST = 3;
const AGAIN = 15;
const MAX_SHOWS = 3;
// Giriş, kayıt ve canlı yarışma (öğrenci telefonda PIN ile katılır) sırasında araya girmez
const QUIET = /^\/(giris|kayit|canli)(\/|$)/;

type Saved = { at: number; shows: number };

/** Biten adım sayısı: okunan ders anlatımları ve bitirilen etkinlikler */
export function doneSteps(s: ProgressState) {
  let n = 0;
  for (const p of Object.values(s.progress)) {
    if (p.lesson) n++;
    for (const a of Object.values(p.acts)) if (a.done) n++;
  }
  return n;
}

export function shouldNudge(done: number, saved: Saved | null) {
  if (!saved) return done >= FIRST;
  return saved.shows < MAX_SHOWS && done >= saved.at + AGAIN;
}

function read(): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    return v && typeof v.at === 'number' && typeof v.shows === 'number' ? v : null;
  } catch { return null; }
}

export default function SignupNudge() {
  const { user, session, ready, state } = useApp();
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const done = ready ? doneSteps(state) : 0;
  const eligible = session === 'ready' && ready && !user;

  useEffect(() => {
    if (!eligible || open) return;
    if (shouldNudge(done, read())) setOpen(true);
  }, [eligible, done, open]);

  if (!open || !eligible || QUIET.test(pathname)) return null;

  function close() {
    setOpen(false);
    const prev = read();
    try { localStorage.setItem(KEY, JSON.stringify({ at: done, shows: (prev?.shows || 0) + 1 })); } catch { /* depolama kapalı */ }
  }

  return (
    <aside
      aria-label="Hesap aç"
      className="pop fixed z-60 bottom-[calc(74px+env(safe-area-inset-bottom))] left-4 right-4 sm:left-auto sm:right-6 lg:bottom-6 sm:w-[380px] rounded-2xl bg-s4 border border-line3 shadow-2xl p-5 pr-12 flex flex-col gap-2"
    >
      <span className="font-bold text-ink">İlerlemen yalnızca bu tarayıcıda</span>
      <span className="text-sm text-mute2 leading-relaxed">
        {done} adım tamamladın. Ücretsiz hesap açarsan bunlar kaybolmaz; telefonda ve bilgisayarda kaldığın yerden devam edersin.
      </span>
      <div className="flex items-center gap-3 mt-2">
        <Link href={`/kayit?next=${encodeURIComponent(pathname)}`} onClick={close} className="h-10 px-5 rounded-xl bg-acc text-onacc text-sm font-bold inline-flex items-center">
          Hesap aç
        </Link>
        <button type="button" onClick={close} className="h-10 px-3 rounded-xl text-sm text-mute hover:text-ink">Şimdi değil</button>
      </div>
      <button type="button" onClick={close} aria-label="Kapat" className="absolute top-2 right-2 w-9 h-9 rounded-full text-faint hover:text-ink flex items-center justify-center" dangerouslySetInnerHTML={{ __html: I.x(15) }} />
    </aside>
  );
}
