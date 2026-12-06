'use client';

/* Kitap sayfası: giriş kodu formu, kitap seçme ekranı, ünitelere ayrılmış sayfa önizlemeleri ve tam ekran okuyucu */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';
import { jsonFetch } from './lists/useList';
import { bookByNo, unitLabel, type Book, type BookPage, type ShelfBook } from '@/lib/book-shared';

const src = (id: number, small = false) => `/api/kitap/sayfa/${id}${small ? '?k=kucuk' : ''}`;

export function BookLock() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true); setErr('');
    const r = await jsonFetch('/api/kitap/giris', { method: 'POST', body: JSON.stringify({ code }) });
    if (r.ok) router.refresh(); else { setErr(r.error); setBusy(false); }
  }
  return (
    <div className="max-w-[440px] mx-auto px-4 py-20 flex flex-col items-center text-center gap-5">
      <span className="w-14 h-14 rounded-2xl bg-chip border border-chipln text-acct inline-flex items-center justify-center"><Raw html={I.book(26)} /></span>
      <h1 className="m-0 text-[28px] font-bold">Kitap</h1>
      <p className="m-0 text-mute">Bu sayfa giriş koduyla açılır.</p>
      <form onSubmit={submit} className="w-full flex flex-col gap-3">
        <input value={code} onChange={(e) => setCode(e.target.value)} aria-label="Giriş kodu" placeholder="Giriş kodu" autoComplete="off" autoCapitalize="off" spellCheck={false} autoFocus
          className="h-12 px-4 rounded-xl bg-s2 border border-line3 text-ink text-center text-lg tracking-[.15em] outline-hidden focus:border-acc" />
        {err && <p role="alert" className="m-0 text-sm text-bad">{err}</p>}
        <button type="submit" disabled={busy || !code.trim()} className="h-12 rounded-xl bg-acc text-onacc font-bold disabled:opacity-50">{busy ? 'Açılıyor' : 'Aç'}</button>
      </form>
    </div>
  );
}

/** Kitabı bu tarayıcıda kapatır: çerez silinir, giriş kodu yeniden sorulur */
function CloseBook() {
  const router = useRouter();
  const { toast } = useApp();
  async function close() {
    await jsonFetch('/api/kitap/giris', { method: 'DELETE' });
    toast('Kitap bu tarayıcıda kapatıldı.');
    router.refresh();
  }
  return <button type="button" onClick={close} className="h-10 px-4 rounded-xl border border-line3 bg-s2 text-soft text-sm font-semibold inline-flex items-center gap-2 hover:text-ink"><Raw html={I.logout(15)} /> Bu tarayıcıda kapat</button>;
}

/** /kitap: sayfası yüklenmiş kitaplardan birini seçme ekranı (tek kitap varsa sunucu doğrudan o kitaba yönlendirir) */
export function BookShelf({ books }: { books: ShelfBook[] }) {
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Kitap</span>
          <h1 className="m-0 text-[28px] sm:text-[36px] leading-tight font-bold">Kitaplar</h1>
          <p className="m-0 text-mute">{books.length ? 'Okumak istediğin kitabı seç.' : 'Henüz sayfa yüklenmedi.'}</p>
        </div>
        <CloseBook />
      </header>
      <ul className="m-0 p-0 list-none grid gap-4 sm:grid-cols-2">
        {books.map((b) => (
          <li key={b.no}>
            <Link href={`/kitap/${b.no}`} className="h-full flex items-center gap-4 p-4 rounded-2xl bg-s2 border border-line2 text-ink hover:border-lineh hover:text-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(b.cover.id, true)} alt="" width={b.cover.width} height={b.cover.height} className="w-[88px] h-auto shrink-0 rounded-lg border border-line2 bg-s3" />
              <span className="flex flex-col gap-1 min-w-0">
                <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">{b.no}. kitap</span>
                <span className="text-[18px] font-bold leading-snug">{b.title}</span>
                <span className="text-sm text-mute">{b.pages} sayfa · {b.units} ünite</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** /kitap/[no]: bir kitabın ünitelere ayrılmış sayfaları; shelf: başka kitap da var, kitap seçme ekranına dönüş bağlantısı görünür */
export default function BookView({ no, pages, shelf }: { no: number; pages: BookPage[]; shelf: boolean }) {
  const book = bookByNo(no)!;
  const [at, setAt] = useState<number | null>(null);
  const units = useMemo(() => [...new Set(pages.map((p) => p.unit))], [pages]);
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-8">
      {shelf && <Link href="/kitap" className="self-start text-sm text-mute hover:text-ink">← Kitaplar</Link>}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">{book.no}. kitap</span>
          <h1 className="m-0 text-[28px] sm:text-[36px] leading-tight font-bold">{book.title}</h1>
          {pages.length > 0 && <p className="m-0 text-mute">{pages.length} sayfa · {units.length} ünite. Büyütmek için sayfaya dokun.</p>}
        </div>
        <CloseBook />
      </header>
      {!pages.length && <p className="m-0 p-6 rounded-2xl bg-s1 border border-line text-center text-mute">Bu kitabın sayfaları henüz yüklenmedi.</p>}
      {units.length > 0 && (
        <nav aria-label="Üniteler" className="flex flex-wrap gap-2">
          {units.map((u) => <a key={u} href={`#unite-${u}`} className="h-9 px-3 rounded-full bg-s3 border border-line2 text-sm font-semibold text-soft inline-flex items-center hover:text-ink">{u}. {book.units[u]?.tr ?? 'ünite'}</a>)}
        </nav>
      )}
      {units.map((u) => (
        <section key={u} id={`unite-${u}`} className="scroll-mt-20 flex flex-col gap-3" aria-labelledby={`unite-${u}-baslik`}>
          <h2 id={`unite-${u}-baslik`} className="m-0 text-[22px] font-bold flex flex-wrap items-baseline gap-x-3">
            {unitLabel(book, u)}
            {book.units[u] && <span lang="ar" dir="rtl" className="font-ar text-xl font-semibold text-mute">{book.units[u].ar}</span>}
          </h2>
          <ul className="m-0 p-0 list-none grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {pages.map((p, i) => p.unit !== u ? null : (
              <li key={p.id}>
                <button type="button" onClick={() => setAt(i)} aria-label={`${u}. ünite, ${pages.filter((x) => x.unit === u).indexOf(p) + 1}. sayfa`}
                  className="w-full block rounded-xl overflow-hidden border border-line2 bg-s2 hover:border-lineh">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(p.id, true)} alt="" loading="lazy" width={p.width} height={p.height} className="w-full h-auto block" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {at !== null && <Reader book={book} pages={pages} at={at} setAt={setAt} />}
    </div>
  );
}

function Reader({ book, pages, at, setAt }: { book: Book; pages: BookPage[]; at: number; setAt: (n: number | null) => void }) {
  const p = pages[at];
  const go = useCallback((d: number) => { const n = at + d; if (n >= 0 && n < pages.length) setAt(n); }, [at, pages.length, setAt]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAt(null);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [go, setAt]);
  // Sonraki sayfayı önceden indir
  useEffect(() => { const n = pages[at + 1]; if (n) new Image().src = src(n.id); }, [at, pages]);
  const inUnit = pages.filter((x) => x.unit === p.unit);
  const btn = 'h-10 px-3 rounded-xl bg-white/10 text-white text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-white/20 disabled:opacity-30';
  return (
    <div role="dialog" aria-modal="true" aria-label="Kitap sayfası" className="fixed inset-0 z-50 bg-black/95 flex flex-col">
      <div className="flex items-center gap-2 px-3 py-2 text-white">
        {/* Ünite adı kesilmez: dar ekranda iki satıra iner */}
        <span className="flex-1 min-w-0 text-sm leading-tight">{unitLabel(book, p.unit)} <span className="whitespace-nowrap">· {inUnit.indexOf(p) + 1} / {inUnit.length}</span></span>
        <a href={src(p.id)} target="_blank" rel="noopener" className={btn}>Tam boyut</a>
        <button type="button" onClick={() => setAt(null)} aria-label="Kapat" className={btn}><Raw html={I.x(16)} /></button>
      </div>
      <div className="flex-1 min-h-0 overflow-auto flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={p.id} src={src(p.id)} alt={`${p.unit}. ünite, ${inUnit.indexOf(p) + 1}. sayfa`} width={p.width} height={p.height}
          className="block max-w-full h-auto self-start sm:max-h-full sm:w-auto sm:object-contain" />
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <button type="button" onClick={() => go(-1)} disabled={at === 0} className={btn}><Raw html={I.prev(16)} /> Önceki</button>
        <span className="text-white/70 text-sm">{at + 1} / {pages.length}</span>
        <button type="button" onClick={() => go(1)} disabled={at === pages.length - 1} className={btn}>Sonraki <Raw html={I.next(16)} /></button>
      </div>
    </div>
  );
}
