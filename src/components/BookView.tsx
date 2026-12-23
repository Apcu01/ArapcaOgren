'use client';

/* Kitap sayfası: giriş kodu formu, kitap seçme ekranı, ünitelere ayrılmış sayfa önizlemeleri ve tam ekran okuyucu */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';
import { jsonFetch } from './lists/useList';
import { bookByNo, unitLabel, type Book, type BookPage, type ShelfBook } from '@/lib/book-shared';
import { useDialog } from '@/lib/use-dialog';

// Görsel adresleri: küçük önizleme (360 px), telefon boyu (1200 px) ve tam boyut. Tarayıcı ekrana yeteni srcset'ten seçer.
const src = (id: number, k?: 'kucuk' | 'orta') => `/api/kitap/sayfa/${id}${k ? '?k=' + k : ''}`;
const srcSet = (p: BookPage) => (p.width > 1200 ? `${src(p.id, 'orta')} 1200w, ${src(p.id)} ${p.width}w` : undefined);

/** Basılı sayfa numarasıyla sayfanın sırası (bulunamazsa -1) ve kitaptaki numara aralığı */
const findPage = (pages: BookPage[], n: string) => pages.findIndex((p) => p.no !== null && String(p.no) === n.replace(/^0+/, ''));
function pageRange(pages: BookPage[]) {
  const ns = pages.flatMap((p) => (p.no === null ? [] : [p.no]));
  return ns.length ? { lo: Math.min(...ns), hi: Math.max(...ns) } : null;
}
const missing = (n: string, r: { lo: number; hi: number }) => `Bu kitapta ${n}. sayfa yok. Sayfalar ${r.lo} ile ${r.hi} arasında.`;
/** Okuyucuda ve önizlemede sayfanın adı */
const pageName = (pages: BookPage[], p: BookPage) =>
  p.no !== null ? `Sayfa ${p.no}` : `${p.unit}. ünite, ${pages.filter((x) => x.unit === p.unit).indexOf(p) + 1}. sayfa`;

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
              <img src={src(b.cover.id, 'kucuk')} alt="" width={b.cover.width} height={b.cover.height} className="w-[88px] h-auto shrink-0 rounded-lg border border-line2 bg-s3" />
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

/** Basılı sayfa numarasıyla okuyucuyu açar (sayfalara numara yazılmamışsa görünmez) */
function GoToPage({ pages, onGo }: { pages: BookPage[]; onGo: (i: number) => void }) {
  const { toast } = useApp();
  const [v, setV] = useState('');
  const range = pageRange(pages);
  if (!range) return null;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!v) return;
    const i = findPage(pages, v);
    if (i < 0) { toast(missing(v, range!)); return; }
    setV('');
    onGo(i);
  }
  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      <label htmlFor="sayfaya-git" className="text-sm font-semibold text-soft">Sayfaya git</label>
      <input id="sayfaya-git" value={v} onChange={(e) => setV(e.target.value.replace(/\D/g, '').slice(0, 4))} inputMode="numeric" enterKeyHint="go" autoComplete="off"
        placeholder={`${range.lo}-${range.hi}`} className="h-10 w-28 px-3 rounded-xl bg-s2 border border-line3 text-ink text-center tabular-nums outline-hidden focus:border-acc" />
      <button type="submit" disabled={!v} className="h-10 px-4 rounded-xl bg-acc text-onacc text-sm font-bold disabled:opacity-50">Aç</button>
    </form>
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
          {pages.length > 0 && <p className="m-0 text-mute">{pages.length} sayfa · {units.length} ünite. Büyütmek için sayfaya dokun; okurken kaydırarak sayfa çevir, iki kez dokunarak yakınlaştır.</p>}
        </div>
        <CloseBook />
      </header>
      {!pages.length && <p className="m-0 p-6 rounded-2xl bg-s1 border border-line text-center text-mute">Bu kitabın sayfaları henüz yüklenmedi.</p>}
      {units.length > 0 && (
        <div className="flex flex-col gap-4">
          <GoToPage pages={pages} onGo={setAt} />
          <nav aria-label="Üniteler" className="flex flex-wrap gap-2">
            {units.map((u) => <a key={u} href={`#unite-${u}`} className="h-9 px-3 rounded-full bg-s3 border border-line2 text-sm font-semibold text-soft inline-flex items-center hover:text-ink">{u}. {book.units[u]?.tr ?? 'ünite'}</a>)}
          </nav>
        </div>
      )}
      {units.map((u) => {
        const range = pageRange(pages.filter((p) => p.unit === u));
        return (
          <section key={u} id={`unite-${u}`} className="scroll-mt-20 flex flex-col gap-3" aria-labelledby={`unite-${u}-baslik`}>
            <h2 id={`unite-${u}-baslik`} className="m-0 text-[22px] font-bold flex flex-wrap items-baseline gap-x-3">
              {unitLabel(book, u)}
              {book.units[u] && <span lang="ar" dir="rtl" className="font-ar text-xl font-semibold text-mute">{book.units[u].ar}</span>}
              {range && <span className="text-sm font-semibold text-mute tabular-nums">Sayfa {range.lo}-{range.hi}</span>}
            </h2>
            <ul className="m-0 p-0 list-none grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {pages.map((p, i) => p.unit !== u ? null : (
                <li key={p.id}>
                  <button type="button" onClick={() => setAt(i)} aria-label={p.no !== null ? `Sayfa ${p.no}, ${unitLabel(book, u)}` : pageName(pages, p)}
                    className="group w-full flex flex-col gap-1.5">
                    <span className="block rounded-xl overflow-hidden border border-line2 bg-s2 group-hover:border-lineh">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src(p.id, 'kucuk')} alt="" loading="lazy" width={p.width} height={p.height} className="w-full h-auto block" />
                    </span>
                    {p.no !== null && <span className="text-xs font-semibold text-mute tabular-nums text-center group-hover:text-ink">{p.no}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {at !== null && <Reader book={book} pages={pages} at={at} setAt={setAt} />}
    </div>
  );
}

function Reader({ book, pages, at, setAt }: { book: Book; pages: BookPage[]; at: number; setAt: (n: number | null) => void }) {
  const p = pages[at];
  // Son sayfa çevirme yönü: yeni sayfa o yandan kayarak gelir
  const [from, setFrom] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useDialog(box);
  const go = useCallback((d: number) => {
    const n = at + d;
    if (n >= 0 && n < pages.length) { setFrom(d); setAt(n); }
  }, [at, pages.length, setAt]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      // Sayfa numarası yazılırken oklar yazı içinde kalır
      if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select')) return;
      if (e.key === 'Escape') setAt(null);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [go, setAt]);
  // Sonraki sayfayı önceden indir (ekrana göre telefon boyu ya da tam boyut)
  useEffect(() => {
    const n = pages[at + 1];
    if (!n) return;
    const im = new Image();
    im.sizes = `${Math.round(Math.min(window.innerWidth, (window.innerHeight - 112) * n.width / n.height))}px`;
    const ss = srcSet(n);
    if (ss) im.srcset = ss;
    im.src = src(n.id);
  }, [at, pages]);
  const inUnit = pages.filter((x) => x.unit === p.unit);
  const btn = 'h-10 px-3 rounded-xl bg-white/10 text-white text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-white/20 disabled:opacity-30';
  return (
    <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Kitap sayfası" className="fixed inset-0 z-50 bg-black/95 flex flex-col outline-hidden">
      <div className="flex items-center gap-2 px-3 py-2 text-white">
        {/* Ünite adı kesilmez: dar ekranda iki satıra iner */}
        <span className="flex-1 min-w-0 text-sm leading-tight">{unitLabel(book, p.unit)} <span className="whitespace-nowrap">· {inUnit.indexOf(p) + 1} / {inUnit.length}</span></span>
        <a href={src(p.id)} target="_blank" rel="noopener" className={btn}>Tam boyut</a>
        <button type="button" onClick={() => setAt(null)} aria-label="Kapat" className={btn}><Raw html={I.x(16)} /></button>
      </div>
      <PageView key={p.id} page={p} label={pageName(pages, p)} from={from} onTurn={go} canPrev={at > 0} canNext={at < pages.length - 1} />
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <button type="button" onClick={() => go(-1)} disabled={at === 0} className={btn}><Raw html={I.prev(16)} /> Önceki</button>
        <PageField pages={pages} at={at} onGo={(i) => { setFrom(Math.sign(i - at)); setAt(i); }} />
        <button type="button" onClick={() => go(1)} disabled={at === pages.length - 1} className={btn}>Sonraki <Raw html={I.next(16)} /></button>
      </div>
    </div>
  );
}

/** Okuyucunun alt çubuğu: o anki basılı sayfa numarası; yazılıp Enter'a basılınca o sayfaya gider */
function PageField({ pages, at, onGo }: { pages: BookPage[]; at: number; onGo: (i: number) => void }) {
  const { toast } = useApp();
  const [v, setV] = useState<string | null>(null);
  const p = pages[at], range = pageRange(pages);
  if (p.no === null || !range) return <span className="text-white/70 text-sm tabular-nums">{at + 1} / {pages.length}</span>;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n = v ?? '';
    const i = findPage(pages, n);
    if (n && i < 0) { toast(missing(n, range!)); return; }
    (document.activeElement as HTMLElement | null)?.blur();
    if (i >= 0 && i !== at) onGo(i);
  }
  return (
    <form onSubmit={submit} className="flex items-center gap-1.5 text-white/70 text-sm">
      <label htmlFor="okuyucu-sayfa">Sayfa</label>
      <input id="okuyucu-sayfa" value={v ?? String(p.no)} inputMode="numeric" enterKeyHint="go" autoComplete="off"
        onFocus={(e) => { setV(String(p.no)); e.currentTarget.select(); }} onBlur={() => setV(null)}
        onChange={(e) => setV(e.target.value.replace(/\D/g, '').slice(0, 4))}
        className="w-14 h-9 rounded-lg bg-white/10 text-white text-center tabular-nums outline-hidden focus:bg-white/20" />
      <span className="tabular-nums">/ {range.hi}</span>
    </form>
  );
}

const MAX_ZOOM = 4, TAP_ZOOM = 2.5;
type Gesture =
  | { mode: 'swipe' | 'pan'; sx: number; sy: number; vx: number; vy: number; moved: boolean; t: number }
  | { mode: 'pinch'; dist: number; s0: number; vx: number; vy: number; mx: number; my: number };

/** Tek sayfa: ekrana sığar; kaydırınca sayfa çevrilir, iki parmakla ya da iki kez dokununca yakınlaşır, yakındayken sürüklenir.
    Yakınlaşınca tam boyut görsel yüklenir. Sayfa değişince bileşen yeniden kurulur (key), yakınlık sıfırlanır. */
function PageView({ page: p, label, from, onTurn, canPrev, canNext }:
  { page: BookPage; label: string; from: number; onTurn: (d: number) => void; canPrev: boolean; canNext: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const view = useRef({ s: 1, x: 0, y: 0 });
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const gest = useRef<Gesture | null>(null);
  const lastTap = useRef({ t: 0, x: 0, y: 0 });
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [hi, setHi] = useState(false);
  const [hiReady, setHiReady] = useState(false);

  // Sayfa sahneye sığdırılır: dar ekranda genişliğe, geniş ekranda yüksekliğe göre
  useLayoutEffect(() => {
    const st = stage.current;
    if (!st) return;
    const fit = () => {
      const k = Math.min(st.clientWidth / p.width, st.clientHeight / p.height);
      setBox({ w: Math.round(p.width * k), h: Math.round(p.height * k) });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(st);
    return () => ro.disconnect();
  }, [p.width, p.height]);

  const apply = (anim = false) => {
    const el = layer.current;
    if (!el) return;
    const { s, x, y } = view.current;
    el.style.transition = anim ? 'transform .2s ease-out' : 'none';
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
    setZoomed(s > 1.01);
    if (s > 1.3) setHi(true);
  };
  // Yakınken sayfanın kenarı ekranın içine girmez; sayfa ekrandan küçükse ortada durur
  const clamp = () => {
    const st = stage.current, v = view.current;
    if (!st) return;
    v.s = Math.min(MAX_ZOOM, Math.max(1, v.s));
    const k = Math.min(st.clientWidth / p.width, st.clientHeight / p.height);
    const mx = Math.max(0, (p.width * k * v.s - st.clientWidth) / 2), my = Math.max(0, (p.height * k * v.s - st.clientHeight) / 2);
    v.x = Math.min(mx, Math.max(-mx, v.x));
    v.y = Math.min(my, Math.max(-my, v.y));
  };
  // (px, py): sahnenin ortasına göre nokta; yakınlaşırken o noktadaki yer yerinde kalır
  const zoomTo = (s2: number, px = 0, py = 0, anim = false) => {
    const v = view.current, k = Math.min(MAX_ZOOM, Math.max(1, s2)) / v.s;
    v.x = px - (px - v.x) * k;
    v.y = py - (py - v.y) * k;
    v.s *= k;
    clamp();
    apply(anim);
  };
  const toggle = (px = 0, py = 0) => (view.current.s > 1.01 ? zoomTo(1, 0, 0, true) : zoomTo(TAP_ZOOM, px, py, true));
  const rel = (cx: number, cy: number) => {
    const r = stage.current!.getBoundingClientRect();
    return [cx - r.left - r.width / 2, cy - r.top - r.height / 2] as const;
  };

  // Yeni sayfa çevrilen yönden kayarak gelir
  useLayoutEffect(() => {
    if (!from) return;
    view.current.x = from * 48;
    apply();
    const id = requestAnimationFrame(() => { view.current.x = 0; apply(true); });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Dokunmatik yüzeyde iki parmakla büyütme (Ctrl + tekerlek) yakınlaştırır; yakındayken tekerlek sayfayı kaydırır
  useEffect(() => {
    const st = stage.current;
    if (!st) return;
    const wheel = (e: WheelEvent) => {
      const v = view.current;
      if (e.ctrlKey) {
        e.preventDefault();
        const [px, py] = rel(e.clientX, e.clientY);
        zoomTo(v.s * Math.exp(Math.max(-0.5, Math.min(0.5, -e.deltaY * 0.01))), px, py);
      } else if (v.s > 1.01) {
        e.preventDefault();
        v.x -= e.deltaX;
        v.y -= e.deltaY;
        clamp();
        apply();
      }
    };
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select')) return;
      if (e.key === '+' || e.key === '=') zoomTo(view.current.s * 1.5, 0, 0, true);
      else if (e.key === '-') zoomTo(view.current.s / 1.5, 0, 0, true);
      else if (e.key === '0') zoomTo(1, 0, 0, true);
    };
    st.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', key);
    return () => { st.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key); };
  });

  function down(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const v = view.current;
    if (ptrs.current.size === 1) {
      gest.current = { mode: v.s > 1.01 ? 'pan' : 'swipe', sx: e.clientX, sy: e.clientY, vx: v.x, vy: v.y, moved: false, t: Date.now() };
    } else if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()];
      const [mx, my] = rel((a.x + b.x) / 2, (a.y + b.y) / 2);
      // Sayfa çevirmek için başlayan kaydırma, ikinci parmak gelince geri alınır
      if (gest.current?.mode === 'swipe') { v.x = 0; v.y = 0; }
      gest.current = { mode: 'pinch', dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), s0: v.s, vx: v.x, vy: v.y, mx, my };
    }
  }
  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (!ptrs.current.has(e.pointerId)) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gest.current, v = view.current;
    if (!g) return;
    if (g.mode === 'pinch') {
      if (ptrs.current.size < 2) return;
      const [a, b] = [...ptrs.current.values()];
      const [mx, my] = rel((a.x + b.x) / 2, (a.y + b.y) / 2);
      const s = Math.min(MAX_ZOOM, Math.max(1, g.s0 * Math.hypot(a.x - b.x, a.y - b.y) / g.dist));
      // İki parmağın ortasındaki yer parmakların altında kalır
      v.x = mx - (g.mx - g.vx) * s / g.s0;
      v.y = my - (g.my - g.vy) * s / g.s0;
      v.s = s;
      clamp();
      apply();
      return;
    }
    const dx = e.clientX - g.sx, dy = e.clientY - g.sy;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) g.moved = true;
    if (g.mode === 'pan') {
      v.x = g.vx + dx;
      v.y = g.vy + dy;
      clamp();
      apply();
    } else {
      // Sayfa parmağı izler; o yönde sayfa kalmadıysa direnir
      v.x = (dx < 0 && !canNext) || (dx > 0 && !canPrev) ? dx * 0.25 : dx;
      apply();
    }
  }
  function up(e: React.PointerEvent<HTMLDivElement>) {
    if (!ptrs.current.delete(e.pointerId)) return;
    const g = gest.current, v = view.current;
    if (!g) return;
    if (g.mode === 'pinch') {
      // Bir parmak kalırsa onunla sürükleme sürer
      const rest = [...ptrs.current.values()];
      gest.current = rest.length === 1 ? { mode: 'pan', sx: rest[0].x, sy: rest[0].y, vx: v.x, vy: v.y, moved: true, t: 0 } : null;
      if (v.s < 1.05) { v.s = 1; clamp(); apply(true); }
      return;
    }
    if (ptrs.current.size) return;
    gest.current = null;
    const dx = e.clientX - g.sx, dy = e.clientY - g.sy;
    if (g.mode === 'swipe') {
      const fast = Date.now() - g.t < 300 && Math.abs(dx) > 30;
      if (e.type === 'pointerup' && (Math.abs(dx) > 70 || fast) && Math.abs(dx) > Math.abs(dy) * 1.2 && (dx < 0 ? canNext : canPrev)) {
        onTurn(dx < 0 ? 1 : -1);
        return;
      }
      v.x = 0;
      apply(true);
    }
    if (!g.moved && e.type === 'pointerup') {
      // Çift dokunma (ya da çift tıklama) yakınlaştırır, yakındayken geri alır
      const now = Date.now(), lt = lastTap.current;
      if (now - lt.t < 320 && Math.hypot(e.clientX - lt.x, e.clientY - lt.y) < 40) {
        lastTap.current = { t: 0, x: 0, y: 0 };
        const [px, py] = rel(e.clientX, e.clientY);
        toggle(px, py);
      } else lastTap.current = { t: now, x: e.clientX, y: e.clientY };
    }
  }

  return (
    <div ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      className={`relative flex-1 min-h-0 overflow-hidden touch-none select-none ${zoomed ? 'cursor-grab active:cursor-grabbing' : ''}`}>
      <div ref={layer} className="absolute inset-0 flex items-center justify-center origin-center will-change-transform">
        {box && (
          <div className="relative shrink-0" style={{ width: box.w, height: box.h }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(p.id)} srcSet={srcSet(p)} sizes={`${box.w}px`} alt={label} width={p.width} height={p.height} draggable={false}
              className="absolute inset-0 w-full h-full" />
            {hi && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src(p.id)} alt="" aria-hidden="true" draggable={false} onLoad={() => setHiReady(true)}
                className={`absolute inset-0 w-full h-full transition-opacity duration-200 ${hiReady ? 'opacity-100' : 'opacity-0'}`} />
            )}
          </div>
        )}
      </div>
      <button type="button" onClick={() => toggle()} aria-label={zoomed ? 'Uzaklaştır' : 'Yakınlaştır'}
        className="absolute right-3 bottom-3 w-11 h-11 rounded-full bg-black/60 text-white inline-flex items-center justify-center hover:bg-black/80">
        <Raw html={zoomed ? I.zoomOut(20) : I.zoomIn(20)} />
      </button>
    </div>
  );
}
