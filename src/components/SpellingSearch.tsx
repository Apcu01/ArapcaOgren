'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import CopyBtn from './CopyBtn';
import { I, Raw } from './icons';
import { searchSpelling, type SpellingRow } from '@/lib/spelling-search';

/** Türkçe kelime ya da isim yaz, Arapça yazılışını gör. Veri kutuya ilk dokunuşta bir kez iner. */
export default function SpellingSearch() {
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<SpellingRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);
  const load = async () => {
    if (rows || loading.current) return;
    loading.current = true;
    setFailed(false);
    try {
      const r = await fetch('/arapca-yazilisi/veri');
      if (!r.ok) throw new Error(String(r.status));
      setRows(await r.json());
    } catch { setFailed(true); } finally { loading.current = false; }
  };
  const typed = q.trim().length > 1;
  const hits = useMemo(() => (rows ? searchSpelling(rows, q) : []), [rows, q]);
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-3 px-4 h-14 rounded-[14px] bg-s2 border border-line2 text-faint focus-within:border-lineh">
        <Raw html={I.search()} />
        <span className="sr-only">Türkçe kelime ya da isim</span>
        <input value={q} onFocus={load} onChange={(e) => { setQ(e.target.value); load(); }} type="search" autoComplete="off" placeholder="Türkçe yaz: kitap, Fatma, Türkiye"
          className="flex-1 min-w-0 bg-transparent border-0 outline-hidden text-ink font-medium text-lg placeholder:text-faint" />
      </label>
      <div aria-live="polite" className="flex flex-col gap-2">
        {typed && failed && <p className="m-0 text-mute">Liste indirilemedi. <button type="button" onClick={load} className="text-acct font-semibold underline underline-offset-4">Yeniden dene</button></p>}
        {typed && !rows && !failed && <p className="m-0 text-mute">Aranıyor…</p>}
        {typed && rows && !hits.length && (
          <p className="m-0 text-mute leading-relaxed">“{q.trim()}” listede yok. Daha kısa bir karşılığını dene. Bir isimse <Link href="/arapca-yazilisi/isimler#sese-gore">sese göre nasıl yazıldığına</Link> bakabilirsin.</p>
        )}
        {hits.map(([tr, ar, tl, href]) => (
          <div key={href} className="p-4 rounded-xl bg-s3 border border-line flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <Link href={href} prefetch={false} className="flex-1 min-w-[180px] flex flex-col text-ink hover:text-acct">
              <span className="font-bold">{tr}</span><span className="text-sm text-mute2">{tl}</span>
            </Link>
            <span className="font-ar text-[28px] leading-normal" lang="ar" dir="rtl">{ar}</span>
            <CopyBtn text={ar} what={tr} />
          </div>
        ))}
      </div>
    </div>
  );
}
