'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { I, Raw } from './icons';
import { formList, searchVerbs, type VerbRow } from '@/lib/verb-search';

/** Fiil bul: Türkçe mastar, okunuş ya da Arapça yazım; çekimli biçim yazılırsa hangi kişi olduğunu da söyler */
export default function VerbSearch({ rows }: { rows: VerbRow[] }) {
  const [q, setQ] = useState('');
  const typed = q.trim().length > 1;
  const forms = useMemo(() => (typed ? formList(rows) : []), [typed, rows]);
  const hits = useMemo(() => (typed ? searchVerbs(rows, forms, q) : []), [typed, rows, forms, q]);
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-3 px-4 h-14 rounded-[14px] bg-s2 border border-line2 text-faint focus-within:border-lineh">
        <Raw html={I.search()} />
        <span className="sr-only">Çekimini görmek istediğin fiil</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} type="search" autoComplete="off" placeholder="Fiil yaz: yazmak, ketebe, يكتب"
          className="flex-1 min-w-0 bg-transparent border-0 outline-hidden text-ink font-medium text-lg placeholder:text-faint" />
      </label>
      <div aria-live="polite" className="flex flex-col gap-2">
        {typed && !hits.length && <p className="m-0 text-mute leading-relaxed">“{q.trim()}” listede yok. Mastarını (yazmak, gitmek) ya da mazisini (ketebe) dene.</p>}
        {hits.map((v) => (
          <Link key={v.slug} href={`/fiil-cekimi/${v.slug}`} prefetch={false} className="cat p-4 rounded-xl bg-s3 border border-line flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-ink hover:text-ink">
            <span className="flex-1 min-w-[180px] flex flex-col">
              <span className="font-bold">{v.tr}</span>
              <span className="text-sm text-mute2">{v.form ? <>{v.form.tl}: {v.form.label}</> : <>{v.tl}, {v.muTl}</>}</span>
            </span>
            <span className="font-ar text-[25px] leading-normal" lang="ar" dir="rtl">{v.form ? v.form.ar : `${v.ar} ${v.mu}`}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
