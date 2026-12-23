'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Topic, Word } from '@/lib/types';
import { esc, isAr, normAr, searchKey } from '@/lib/text';
import { rootOf, spaced, type Root } from '@/lib/roots';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';
import AddToList from './lists/AddToList';
import { SayBtn } from './AppProvider';
import { loadSearch, suggest, useSearchData, useSearchFailed } from '@/lib/site-search';

/** slug: kelime sayfasının adresi (sayfası olmayan kelimede yok) */
type DictWord = Word & { slug?: string };
type Row = DictWord & { topics: { id: string; name: string }[]; root: Root | null };

/* Bütün satırlar düğmeleriyle birden yazılınca sayfa 1,2 MB tutuyor ve telefonda saniyelerce donuyordu: satırlar STEP'er, sona
   yaklaştıkça yazılır. Arama ve süzgeç her zaman bütün kelimelere bakar. */
const STEP = 60;
/** Süzgeçsiz listede yazılmış satır sayısı: kelime sayfasından geri dönünce kaydırılan yer bulunabilsin */
let shown = STEP;

/* Henüz yazılmayan kelimeler de ilk HTML'de bağlantılarıyla durur (arama motoru hepsini görür), ama ekranda yer kaplamaz.
   hidden="until-found": tarayıcının sayfada bul'u (Ctrl+F) burada da arar, bulduğu parçayı gösterir. */
const later = (words: Row[]) => Array.from({ length: Math.max(0, Math.ceil(words.length / STEP) - 1) }, (_, i) => (i + 1) * STEP)
  .map((from) => `<ul hidden="until-found" data-from="${from}">${words.slice(from, from + STEP).map(plain).join('')}</ul>`).join('');
const plain = (w: Row) => `<li>${w.slug ? `<a href="/kelime/${esc(w.slug)}">${esc(w.tr)}</a>` : esc(w.tr)} <span class="ar" lang="ar" dir="rtl">${esc(w.ar)}</span> <span class="tl">${esc(w.tl)}</span> ${w.en ? `<span class="en">EN: ${esc(w.en)}</span> ` : ''}${w.topics.map((t) => `<a href="/konu/${esc(t.id)}">${esc(t.name)}</a>`).join(', ')}</li>`;
/** Tarayıcıda hep aynı boş nesne verilir: React sunucunun yazdığı satırlara dokunmaz */
const KEEP = { __html: '' };

export default function DictionaryView({ topics }: { topics: (Pick<Topic, 'id' | 'n' | 'name'> & { words: DictWord[] })[] }) {
  const { tx } = useApp();
  const [q, setQ] = useState('');
  const [konu, setKonu] = useState('');
  // Ders sayfasından gelen ?konu= süzgeci (sayfa önceden hazırlandığı için tarayıcıda okunur)
  useEffect(() => { const k = new URLSearchParams(location.search).get('konu'); if (k) setKonu(k); }, []);
  const [open, setOpen] = useState<string | null>(null);

  // Tüm derslerin kelimelerini tek listede topla
  const words = useMemo(() => {
    const seen = new Map<string, Row>();
    topics.forEach((t) => (t.words || []).forEach((w) => {
      const k = normAr(w.ar) + '|' + w.tr;
      const ref = { id: t.id, name: t.name };
      if (seen.has(k)) seen.get(k)!.topics.push(ref);
      else seen.set(k, { ...w, topics: [ref], root: rootOf(w.ar) });
    }));
    return [...seen.values()];
  }, [topics]);
  // Kök -> o kökten gelen sözlük kelimeleri
  const families = useMemo(() => {
    const m = new Map<string, Row[]>();
    for (const w of words) if (w.root) m.set(w.root.letters, [...(m.get(w.root.letters) || []), w]);
    return m;
  }, [words]);

  const list = useMemo(() => {
    const s = q.trim(), qt = searchKey(s), qa = normAr(s);
    return words.filter((w) => (!konu || w.topics.some((t) => t.id === konu)) &&
      (!s || (!!qt && searchKey(w.tr + ' ' + (w.en || '') + ' ' + (w.tl || '')).includes(qt)) || (isAr(s) && normAr(w.ar).includes(qa))));
  }, [words, q, konu]);

  // Derslerde geçmeyen kelimeler (elma) sitede ayrı sayfa olarak var: "sonuç yok" denmesin
  const data = useSearchData();
  const failed = useSearchFailed();
  const typed = q.trim();
  const others = useMemo(() => {
    if (!data || typed.length < 2 || konu) return [];
    const here = new Set(list.map((w) => w.ar));
    return suggest(data.rows, typed, 12).filter((r) => !here.has(r[1]));
  }, [data, typed, konu, list]);
  const waiting = typed.length > 1 && !data && !failed && !konu;

  const key = q.trim() + '|' + konu;
  const [part, setPart] = useState({ key: '|', n: shown });
  const n = part.key === key ? part.n : STEP;
  const more = useRef<HTMLButtonElement>(null);
  const rest = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (key === '|') shown = n;
    // Yazılan parçanın sade kopyası kalkar
    rest.current?.querySelectorAll<HTMLElement>('ul').forEach((u) => { if (Number(u.dataset.from) < shown) u.remove(); });
    const el = more.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setPart({ key, n: n + STEP }); }, { rootMargin: '1500px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [key, n]);

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-7">
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[36px] sm:text-[44px] font-bold tracking-tight leading-tight">Arapça-Türkçe sözlük</h1>
        {/* Telefonda arama yapılınca açıklama çekilir: sonuç ekranın altında kalmasın */}
        <p className={`m-0 text-mute text-[17px] leading-relaxed max-w-[640px] ${typed ? 'max-sm:hidden' : ''}`}>Türkçe, İngilizce, okunuş ya da harekesiz Arapça yaz. Kutu boşken derslerde geçen kelimeler sıralanır; <b className="text-ink">Kök</b> düğmesi kelimenin ailesini ve Türkçedeki akrabalarını gösterir.</p>
        <div className={`mt-1 flex-wrap gap-2 ${typed ? 'hidden sm:flex' : 'flex'}`}>
          <Link href="/zit-es-anlamlilar" className="h-11 px-4 rounded-xl border border-line3 bg-s2 text-soft font-semibold inline-flex items-center gap-2 hover:text-ink hover:border-lineh"><Raw html={I.pairs(17)} /> Zıt ve eş anlamlılar <Raw html={I.arrow()} /></Link>
          <Link href="/turkcedeki-arapca" className="h-11 px-4 rounded-xl border border-line3 bg-s2 text-soft font-semibold inline-flex items-center gap-2 hover:text-ink hover:border-lineh"><Raw html={I.book(17)} /> Türkçedeki Arapça kelimeler <Raw html={I.arrow()} /></Link>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <label className="flex-[1_1_280px] min-w-0 flex items-center gap-3 px-[18px] h-[54px] rounded-[14px] bg-s2 border border-line2 text-faint focus-within:border-lineh">
          <Raw html={I.search()} /><span className="sr-only">Kelime ara</span>
          <input data-search value={q} onFocus={loadSearch} onChange={(e) => { setQ(e.target.value); loadSearch(); }} type="search" autoComplete="off" placeholder="Ara: kitap, book, كتاب" className="flex-1 min-w-0 bg-transparent border-0 outline-hidden text-ink font-medium text-base placeholder:text-faint" />
        </label>
        <label className="flex-[1_1_220px] min-w-0 sm:flex-[0_1_260px] flex items-center gap-2 px-4 h-[54px] rounded-[14px] bg-s2 border border-line2 text-mute">
          <span className="sr-only">Derse göre filtrele</span>
          <select value={konu} onChange={(e) => setKonu(e.target.value)} className="flex-1 min-w-0 w-full bg-transparent border-0 outline-hidden text-ink font-semibold text-[15px] truncate">
            <option value="" className="bg-s2">Tüm dersler</option>
            {topics.map((t) => <option key={t.id} value={t.id} className="bg-s2">{t.n}. {t.name}</option>)}
          </select>
        </label>
      </div>
      <div className="flex justify-between gap-4 text-sm text-mute2"><span aria-live="polite">{typed ? `Derslerde ${list.length} kelime` : `${list.length} kelime`}</span><span>Dinlemek için hoparlöre dokun</span></div>
      {(list.length > 0 || !others.length) && <div className="rounded-[20px] bg-s1 border border-line overflow-hidden">
        {!list.length && <div className="p-8 text-center text-mute" role="status">{waiting ? 'Aranıyor…' : konu ? 'Bu derste eşleşen kelime yok.' : <>Eşleşen kelime yok. Okunuşundan emin değilsen <Link href={`/kelime-bul?q=${encodeURIComponent(typed)}`} prefetch={false} className="font-semibold">Kelime bul&apos;da ara</Link>.</>}</div>}
        {list.slice(0, n).map((w, i) => {
          const id = w.ar + '|' + w.tr;
          const isOpen = open === id && !!w.root;
          return (
          <div key={i} className="border-b border-line4 last:border-b-0">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4">
            <div className="flex items-center gap-3 min-w-[180px] flex-1 sm:flex-none sm:w-[260px] justify-between sm:justify-start">
              <button type="button" data-say={w.ar} aria-label={`${w.tr}: dinle`} className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-chip border border-line3 text-acct hover:text-ink" dangerouslySetInnerHTML={{ __html: I.speaker(16) }} />
              <Raw html={tx.ar(w.ar, 'text-[26px] text-ink')} />
            </div>
            <div className="flex flex-col min-w-0 flex-[1_1_150px] wrap-break-word">
              {w.slug ? <Link href={`/kelime/${w.slug}`} prefetch={false} className="text-[16px] font-semibold text-ink hover:text-acct">{w.tr}</Link> : <span className="text-[16px] font-semibold text-ink">{w.tr}</span>}
              <span className="text-sm text-faint"><span className="tl">{w.tl || ''}</span>{w.en && <span className="en">{w.tl ? ' · ' : ''}EN: {w.en}</span>}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 items-center">
              {w.root && (
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}
                  className={`px-2.5 py-1 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 ${isOpen ? 'bg-acc text-onacc border-acc' : 'bg-chip border-chipln text-acct hover:text-ink'}`}>
                  Kök <span lang="ar" dir="rtl" className="font-ar text-[13px]">{spaced(w.root.letters)}</span>
                </button>
              )}
              {w.topics.map((t) => <Link key={t.id} href={`/konu/${t.id}`} prefetch={false} className="px-2.5 py-1 rounded-full bg-s5 border border-line2 text-xs font-semibold text-soft hover:text-ink">{t.name}</Link>)}
              <AddToList word={w} compact />
            </div>
          </div>
          {isOpen && w.root && <RootPanel root={w.root} family={families.get(w.root.letters) || []} current={id} />}
          </div>
          );
        })}
      </div>}
      {others.length > 0 && (
        <section aria-labelledby="oteki" className="flex flex-col">
          <h2 id="oteki" className="m-0 pb-3 text-xl font-bold">{list.length ? 'Derslerde geçmeyen kelimeler' : 'Sözlüğümüzden'}</h2>
          <ul className="m-0 p-0 list-none">
            {others.map(([tr, ar, tl, href]) => (
              <li key={href} className="flex items-center gap-3.5 py-2.5 border-t border-line2">
                <SayBtn text={ar} name={tr} />
                <Link href={href} prefetch={false} className="flex-1 min-w-0 min-h-11 flex items-center justify-between gap-4 text-ink hover:text-acct">
                  <span className="min-w-0 flex flex-col"><span className="font-bold wrap-break-word">{tr}</span><span className="tl text-sm text-mute">{tl}</span></span>
                  <span className="font-ar text-[27px] leading-[1.6] text-right" lang="ar" dir="rtl">{ar}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {list.length > n && (
        <button ref={more} type="button" onClick={() => setPart({ key, n: n + STEP })} className="self-center h-11 px-5 rounded-xl border border-line3 bg-s2 text-soft font-semibold hover:text-ink hover:border-lineh">Daha fazla göster ({list.length - n} kelime)</button>
      )}
      <div ref={rest} hidden={key !== '|'} suppressHydrationWarning
        className="text-sm text-faint [&_ul]:m-0 [&_ul]:p-0 [&_ul]:list-none [&_li]:px-5 [&_li]:py-1"
        dangerouslySetInnerHTML={typeof window === 'undefined' ? { __html: later(words) } : KEEP} />
    </div>
  );
}

/** Kök ailesi: kökün anlamı, sözlükte aynı kökten kelimeler ve Türkçedeki karşılıkları */
function RootPanel({ root, family, current }: { root: Root; family: Row[]; current: string }) {
  const { tx } = useApp();
  return (
    <div className="pop mx-5 mb-4 p-4 sm:p-5 rounded-2xl bg-s3 border border-line2 flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <span lang="ar" dir="rtl" className="font-ar text-[34px] leading-none text-acct tracking-wide">{spaced(root.letters)}</span>
        <span className="flex flex-col"><span className="text-xs font-bold tracking-[.08em] uppercase text-lab">Kök anlamı</span><span className="text-[16px] font-semibold text-ink">{root.meaning}</span></span>
      </div>
      {root.note && <Raw as="p" className="m-0 text-[15px] leading-relaxed text-prose" html={tx.text(root.note)} />}
      {family.length > 1 && (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold tracking-[.08em] uppercase text-lab">Derslerde bu kökten</span>
          <div className="flex flex-wrap gap-2">
            {family.map((f) => (
              <button key={f.ar + f.tr} type="button" data-say={f.ar} className={`px-3 py-1.5 rounded-xl border inline-flex items-center gap-2 ${f.ar + '|' + f.tr === current ? 'bg-s5 border-lineh' : 'bg-s1 border-line2 hover:border-lineh'}`}>
                <Raw html={tx.ar(f.ar, 'text-[20px] text-ink')} /><span className="text-sm text-soft">{f.tr}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {root.tr.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold tracking-[.08em] uppercase text-lab">Türkçede bu kökten</span>
          <div className="flex flex-wrap gap-1.5">{root.tr.map((t) => <span key={t} className="px-2.5 py-1 rounded-full bg-chip border border-chipln text-[13px] font-semibold text-acct">{t}</span>)}</div>
        </div>
      )}
    </div>
  );
}
