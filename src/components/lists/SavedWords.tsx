'use client';

/* Listelerim sayfasının misafir hâli: hesapsız kaydedilen kelimeler (src/lib/saved.ts). Kayıt yoksa giriş önerisi gösterilir */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { removeSaved, useSaved } from '@/lib/saved';
import { SAVED_LIST } from '@/lib/study';
import { Ar, SayBtn } from '../AppProvider';
import { I, Raw } from '../icons';

export default function SavedWords({ fallback }: { fallback: ReactNode }) {
  const words = useSaved();
  if (!words.length) return fallback;
  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-7">
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[32px] sm:text-[40px] leading-tight font-bold tracking-tight">Kaydettiğin kelimeler</h1>
        <p className="m-0 text-mute max-w-[600px] leading-relaxed">Bu {words.length} kelime yalnızca bu tarayıcıda durur. Ücretsiz hesap açarsan “{SAVED_LIST}” listene aktarılır; kart, test ve oyunlarla çalışır, başka cihazdan da devam edersin.</p>
        <div className="flex flex-wrap gap-2.5 mt-1">
          <Link href="/kayit?next=/listelerim" className="h-12 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center hover:text-onacc">Hesap aç</Link>
          <Link href="/giris?next=/listelerim" className="h-12 px-5 rounded-xl border border-line3 bg-s2 text-ink font-semibold inline-flex items-center hover:text-ink hover:border-lineh">Giriş yap</Link>
        </div>
      </div>
      <ul className="m-0 p-0 list-none flex flex-col gap-2">
        {words.map((w) => (
          <li key={w.ar} className="flex items-center gap-2.5 sm:gap-4 pl-4 pr-2 py-2.5 rounded-2xl bg-s4 border border-line3">
            <div className="flex-1 min-w-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <span className="flex-[1_1_130px] min-w-0 font-semibold text-ink wrap-break-word">{w.tr}</span>
              <span className="ml-auto max-w-full flex flex-col items-end text-right"><Ar t={w.ar} className="text-[23px] leading-[1.5] text-ink" /><span className="tl text-xs text-mute">{w.tl}</span></span>
            </div>
            <SayBtn text={w.ar} name={w.tr} />
            <button type="button" onClick={() => removeSaved(w.ar)} aria-label={`${w.tr}: kayıttan çıkar`} title="Kayıttan çıkar" className="w-10 h-10 shrink-0 rounded-full text-faint hover:text-bad hover:bg-badbg inline-flex items-center justify-center"><Raw html={I.trash(17)} /></button>
          </li>
        ))}
      </ul>
      <Link href="/hazir-listeler" className="self-start font-semibold">Hazır kelime listelerine bak</Link>
    </div>
  );
}
