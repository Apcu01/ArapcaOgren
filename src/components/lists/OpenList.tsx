'use client';

/* Herkese açık listenin sayfası (hazır listeler ve paylaşılan listeler): kartlar sayfada hazır durur, öbür çalışma modları aynı
   sayfada açılır (#ogren, #test ...). Hesap istemez; hesap yalnızca listeyi saklamak ve düzenlemek içindir.
   Modlar ayrı adres değil: 56 liste x 9 mod arama motoruna 500 boş sayfa daha demekti.
   Kitap ünite listesinde "yalnızca bu ünitede yeni" seçilince önceki ünitelerde de geçen kelimeler çıkar; kartlar, modlar, kopyalama ve
   canlı yarışma da bu seçimle yapılır (#yeni, #test-yeni). */
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState, type MouseEvent, type ReactNode } from 'react';
import { Ar, SayBtn } from '../AppProvider';
import { I, Raw } from '../icons';
import { MIN_ITEMS } from './ListOverview';
import CopyShared from './CopyShared';
import QuickCards from './QuickCards';
import { Shell } from './StudyShell';
import { useOpenList, type OpenWord } from './useOpenList';
import { MODES, type ModeKey } from '@/lib/study';

const FIRST: ModeKey[] = ['ogren', 'test', 'eslestir'];

function readHash(): { mode: ModeKey | null; fresh: boolean } {
  const h = location.hash.slice(1), m = h.replace(/-?yeni$/, '');
  return { mode: MODES.find((x) => x.key === m)?.key ?? null, fresh: /(^|-)yeni$/.test(h) };
}

export default function OpenList({ store, page, title, words, intro, after, copyUrl, live, sheet }: {
  /** Tarayıcıdaki kaydın adı */
  store: string;
  /** Listenin adresi */
  page: string;
  title: string; words: OpenWord[];
  /** Başlık bölümü ve listenin altındaki bağlantılar (sunucuda çizilir) */
  intro: ReactNode; after?: ReactNode;
  copyUrl: string; live: string; sheet?: string;
}) {
  const freshCount = words.filter((w) => w.fresh).length;
  const hasFresh = freshCount > 0 && freshCount < words.length;
  const [view, setView] = useState<{ mode: ModeKey | null; fresh: boolean }>({ mode: null, fresh: false });
  useEffect(() => {
    const read = () => setView(readHash());
    read();
    window.addEventListener('popstate', read);
    window.addEventListener('hashchange', read);
    return () => { window.removeEventListener('popstate', read); window.removeEventListener('hashchange', read); };
  }, []);

  // Sınıf ödevinden gelindi: öğretmen ilerlemeyi öğrencinin kopyasından görür, bu yüzden kopyalama ana iş olur
  const [homework, setHomework] = useState(false);
  useEffect(() => { setHomework(new URLSearchParams(location.search).get('odev') === '1'); }, []);

  const on = hasFresh && view.fresh;
  const shown = useMemo(() => (on ? words.filter((w) => w.fresh) : words), [on, words]);
  const { list, study } = useOpenList(store, title, shown);
  const href = useCallback((m: ModeKey) => `${page}#${m}${on ? '-yeni' : ''}`, [page, on]);
  const back = page + (on ? '#yeni' : '');

  function choose(fresh: boolean) {
    setView({ mode: null, fresh });
    window.history.replaceState(null, '', location.pathname + location.search + (fresh ? '#yeni' : ''));
  }
  /* Aynı sayfadaki mod bağlantıları: adres değişir ama sayfa yeniden istenmez. Geri düğmesi listeye döner */
  function onClick(e: MouseEvent) {
    const a = (e.target as HTMLElement).closest?.('a');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.origin !== location.origin || a.pathname !== location.pathname || (a.search && a.search !== location.search)) return;
    e.preventDefault();
    window.history.pushState(null, '', a.pathname + location.search + a.hash);
    setView(readHash());
    window.scrollTo({ top: 0 });
  }

  if (view.mode && shown.length >= MIN_ITEMS[view.mode]) {
    return <div onClickCapture={onClick}><Shell list={list} study={study} mode={view.mode} back={back} href={href} /></div>;
  }

  const modes = MODES.filter((m) => m.key !== 'kartlar' && shown.length >= MIN_ITEMS[m.key]);
  return (
    <div onClickCapture={onClick} className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-6 pb-20 flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        {intro}
        {hasFresh && (
          <div className="flex flex-col gap-2">
            <div role="group" aria-label="Gösterilecek kelimeler" className="self-start flex flex-wrap gap-1 p-1 rounded-xl bg-s2 border border-line3">
              {[false, true].map((v) => (
                <button key={String(v)} type="button" onClick={() => choose(v)} aria-pressed={on === v}
                  className={`min-h-10 px-4 py-1.5 rounded-lg text-sm font-semibold ${on === v ? 'bg-acc text-onacc' : 'text-soft hover:text-ink'}`}>
                  {v ? `Yalnızca bu ünitede yeni (${freshCount})` : `Bütün kelimeler (${words.length})`}
                </button>
              ))}
            </div>
            <span className="text-sm text-mute max-w-[640px]">Yalnızca yeni seçilirse önceki ünitelerin listelerinde de geçen kelimeler (yönergeler, tekrarlar) çıkar; kartlar, testler, kopyalama ve yarışma da bu seçimle yapılır.</span>
          </div>
        )}
      </div>

      {homework && <CopyShared homework copyUrl={copyUrl} back={`${page}?odev=1`} store={store} />}

      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_380px] items-start">
        <aside className="lg:order-2 min-w-0 flex flex-col gap-7 lg:sticky lg:top-6">
          <div className="flex flex-col gap-3.5">
            <QuickCards key={String(on)} list={list} study={study} next={href('test')} />
            <nav aria-label="Öbür çalışma yolları" className="flex flex-col gap-2.5">
              <div className="grid grid-cols-3 gap-2">
                {modes.filter((m) => FIRST.includes(m.key)).map((m) => (
                  <a key={m.key} href={href(m.key)} title={m.desc} className="cat min-h-[76px] px-1 py-3 rounded-[14px] bg-s5 border border-transparent text-ink hover:text-ink font-bold flex flex-col items-center justify-center gap-1.5">
                    <span className="text-acct"><Raw html={I[m.icon](21)} /></span>{m.name}
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 text-[15px]">
                {modes.filter((m) => !FIRST.includes(m.key)).map((m) => <a key={m.key} href={href(m.key)} title={m.desc} className="min-h-10 inline-flex items-center font-semibold">{m.name}</a>)}
              </div>
            </nav>
            {!homework && <CopyShared copyUrl={copyUrl + (on ? '?yeni=1' : '')} back={back} store={store} />}
          </div>
          <section aria-labelledby="sinifinda" className="p-5 rounded-[20px] bg-s5 flex flex-col gap-3">
            <h2 id="sinifinda" className="m-0 text-xl font-bold">Sınıfında kullan</h2>
            {shown.length >= 4 && <Link href={live + (on ? '&yeni=1' : '')} prefetch={false} className="min-h-12 px-5 rounded-xl border-[1.5px] border-line3 bg-s4 text-ink font-bold inline-flex items-center gap-2.5 hover:text-ink hover:border-lineh"><Raw html={I.trophy(18)} /> Canlı yarışma aç</Link>}
            {sheet && <Link href={sheet} prefetch={false} className="min-h-12 px-5 rounded-xl border-[1.5px] border-line3 bg-s4 text-ink font-bold inline-flex items-center gap-2.5 hover:text-ink hover:border-lineh"><Raw html={I.printer(18)} /> Çalışma kâğıdı yazdır</Link>}
          </section>
        </aside>

        <section aria-labelledby="kelimeler" className="min-w-0 flex flex-col">
          <h2 id="kelimeler" className="m-0 pb-3 text-[22px] font-bold">{on ? 'Bu ünitede yeni kelimeler' : 'Kelimeler'} ({shown.length})</h2>
          <ul className="gec-list m-0 p-0 list-none border-t border-line2 [--h:104px] sm:[--h:76px]">
            {shown.map((w) => (
              // Telefonda Arapça üstte sağda, Türkçesi altında; geniş ekranda yan yana. Uzun ifadeler böylece hiçbir ekranda sıkışmaz
              <li key={w.ar} className="grid grid-cols-[minmax(0,1fr)_44px] sm:grid-cols-[44px_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-0.5 items-center py-2.5 border-b border-line2">
                <Ar t={w.ar} className="max-sm:col-span-2 sm:order-2 text-[27px] leading-[1.6] text-ink text-right" />
                <div className="min-w-0 sm:order-3 flex flex-col">
                  {w.slug
                    ? <Link href={`/kelime/${w.slug}`} prefetch={false} className="min-h-6 self-start font-bold text-ink hover:text-acct wrap-break-word">{w.tr}</Link>
                    : <span className="font-bold text-ink wrap-break-word">{w.tr}</span>}
                  <span className="tl text-sm text-mute">{w.tl}</span>
                  {w.note && <span className="text-xs text-faint">{w.note}</span>}
                </div>
                <span className="sm:order-1"><SayBtn text={w.ar} name={w.tr} cls="w-11 h-11" /></span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      {after}
    </div>
  );
}
