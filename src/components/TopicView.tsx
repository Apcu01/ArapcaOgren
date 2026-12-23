'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Example, Section, Topic } from '@/lib/types';
import { actsOf, DICTATE_KEY, DICTATE_MAX, esc, HARAKAT_KEY, HARAKAT_MAX, HARAKAT_MIN_LETTERS, isAr, TYPE, type ActView, type TextFns } from '@/lib/text';
import { askedCount } from '@/lib/harakat';
import { ring } from '@/lib/clock';
import { useApp, SayBtn } from './AppProvider';
import { I, Raw } from './icons';
import Player, { usePreloadPlayer } from './LazyPlayer';
import ShareCard from './ShareCard';
import ReportButton from './ReportButton';
import SectionCheck from './SectionCheck';
import { ListenCard, NowPlaying, SectionListen, useLessonAudio, type LessonAudio, type NarrIds } from './LessonAudio';
import { smooth } from '@/lib/scroll';

type Nav = { id: string; name: string } | null;

export default function TopicView({ topic: t, prev, next, narr, h1 = t.name, terms, guide }: {
  topic: Topic; prev: Nav; next: Nav; narr?: NarrIds;
  /** Sayfa başlığı, konunun geleneksel adı ve aynı konunun rehber yazısı (src/lib/topic-seo.ts) */
  h1?: string; terms?: string; guide?: { href: string; label: string } | null;
}) {
  usePreloadPlayer();
  const app = useApp();
  const { tx, topicStats, actState, setLast, setLesson, track } = app;
  const list = useMemo(() => actsOf(t), [t]);
  // Ek dikte: etkinlik listesinde yoksa kelimelerden açılır; dersin ilerleme yüzdesine sayılmaz
  const dictAct = useMemo<ActView | null>(() => {
    if (t.words.length < 4 || list.some((a) => a.type === 'dictate')) return null;
    const count = Math.min(DICTATE_MAX, t.words.length);
    return { id: DICTATE_KEY, type: 'dictate', title: 'Dikte: dinle ve yaz', desc: 'Kelimeyi dinle, duyduğunu Arapça harflerle ya da okunuşuyla yaz.', glyph: 'اُكْتُبْ', auto: true, count, meta: count + ' kelime', mins: 5 };
  }, [t.words.length, list]);
  // Ek hareke koyma: en az 2 harekeli harfi olan kelimelerden
  const harakatAct = useMemo<ActView | null>(() => {
    const ok = t.words.filter((w) => askedCount(w.ar) >= HARAKAT_MIN_LETTERS).length;
    if (ok < 3 || list.some((a) => a.type === 'harakat')) return null;
    const count = Math.min(HARAKAT_MAX, ok);
    return { id: HARAKAT_KEY, type: 'harakat', title: 'Hareke koy', desc: 'Harekesiz kelimenin harflerine doğru harekeleri koy.', glyph: 'حَرَكَة', auto: true, count, meta: count + ' kelime', mins: 5 };
  }, [t.words, list]);
  const extras = useMemo(() => [dictAct, harakatAct].filter((x): x is ActView => !!x), [dictAct, harakatAct]);
  const [tab, setTab] = useState<'lesson' | 'acts'>('lesson');
  const [kind, setKind] = useState('Tümü');
  const [playing, setPlaying] = useState<{ act: ActView; nonce: number } | null>(null);

  useEffect(() => { setLast(t.id); track('view', { path: '/konu/' + t.id, topicId: t.id }); }, [t.id, setLast, track]);
  useEffect(() => { if (location.hash === '#etkinlikler') setTab('acts'); }, []);

  const tracks = useMemo(() => {
    const out = t.lesson.flatMap((s, i) => (narr?.sections[i] ? [{ id: narr.sections[i]!, title: `${i + 1}. ${s.h}`, anchor: `b${i + 1}` }] : []));
    if (narr?.summary) out.push({ id: narr.summary, title: 'Özet: akılda kalacaklar', anchor: 'puf' });
    return out;
  }, [t.lesson, narr]);
  const la = useLessonAudio(tracks);
  const st = topicStats(t.id, list);
  const [share, setShare] = useState<null | { congrats: boolean }>(null);
  const pctAtOpen = useRef(st.pct);
  // Ders kartı için: denenen etkinliklerin en iyi skorlarının ortalaması
  const tried = list.map((a) => actState(t.id, a.id)).filter((x): x is NonNullable<typeof x> => !!x);
  const avgScore = tried.length ? tried.reduce((n, x) => n + x.best, 0) / tried.length : 0;
  const nextAct = list.find((a) => !actState(t.id, a.id)?.done) || null;
  // Toplam süre (ortanca 40 dk) göz korkutuyor ve bir oturuşta bitirmek gerekmiyor: bölüm başına süre yazılır
  const perPart = Math.max(2, Math.round((t.readMins || 10) / Math.max(1, t.lesson.length)));

  function changeTab(v: 'lesson' | 'acts') {
    setTab(v);
    history.replaceState(null, '', v === 'acts' ? '#etkinlikler' : location.pathname + location.search);
  }
  const openAct = (a: ActView) => {
    la.stop(); if (!playing) pctAtOpen.current = st.pct; setPlaying({ act: a, nonce: Date.now() }); };
  function readDone() {
    if (!st.lesson) track('lesson', { topicId: t.id });
    setLesson(t.id);
    changeTab('acts');
    window.scrollTo({ top: 0, behavior: smooth() });
  }
  function goNext() {
    if (!st.lesson) { changeTab('lesson'); setTimeout(() => document.getElementById('pane')?.scrollIntoView({ behavior: smooth() }), 0); return; }
    openAct(nextAct || list[list.length - 1]);
  }

  return (
    <div className={`max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 ${la.cur != null ? 'pb-44' : 'pb-20'} flex flex-col gap-8`}>
      <nav aria-label="Sayfa yolu" className="flex items-center gap-2.5 text-sm text-faint">
        <Link href="/" className="inline-flex items-center gap-1.5 text-mute hover:text-ink"><Raw html={I.back()} /> Dersler</Link>
        <span aria-hidden="true">/</span><span className="text-ink">{t.name}</span>
      </nav>

      <section className="flex flex-wrap gap-8 items-center justify-between p-6 sm:p-9 rounded-3xl bg-s3 border border-track">
        <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-3.5">
          <div className="flex flex-wrap items-baseline gap-x-[18px] gap-y-1">
            <h1 className="m-0 text-[36px] sm:text-[46px] leading-[1.1] tracking-[-0.025em] font-bold">{h1}</h1>
            <Raw html={tx.ar(t.ar, 'text-[36px] sm:text-[46px] leading-[1.1] text-acct')} />
          </div>
          <Raw as="p" className="m-0 max-w-[560px] text-[17px] leading-relaxed text-mute" html={tx.text(t.long || t.desc)} />
          {terms && <p className="m-0 max-w-[560px] text-[15px] leading-relaxed text-mute2">Dil bilgisindeki adı: <span className="text-soft">{terms.split(/(\S*-\S*)/).map((x, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{x}</span> : x))}</span></p>}
          {guide && <p className="m-0 max-w-[560px] text-[15px] leading-relaxed text-mute2">Yalnızca kuralı ve tabloyu görmek istersen: <Link href={guide.href} prefetch={false} className="font-semibold">{guide.label} rehberi</Link></p>}
          <div className="flex flex-wrap gap-2.5 mt-1">
            {[t.level, 'Ders ' + t.n, `${t.lesson.length} bölüm, bölüm başına ~${perPart} dk`, list.length + ' etkinlik'].map((c) => (
              <span key={c} className="px-3 py-1.5 rounded-full bg-s5 border border-line2 text-[13px] font-semibold text-soft">{c}</span>
            ))}
          </div>
        </div>
        <div className="flex-[1_1_300px] min-w-0 flex items-center gap-[22px]">
          <Raw html={ring(st.pct)} />
          <div className="flex flex-col gap-2.5">
            <span className="text-[15px] text-mute">{st.done} / {st.total} etkinlik{st.lesson ? ' · konu okundu' : ''}</span>
            <button type="button" onClick={goNext} className="inline-flex items-center justify-center gap-2 px-5 h-[46px] rounded-xl bg-acc text-onacc font-bold text-[15px] whitespace-nowrap">
              {!st.lesson ? 'Konuyu oku' : nextAct ? 'Sıradakine geç' : 'Tekrar et'} <Raw html={I.arrow()} />
            </button>
            {st.pct === 100 && (
              <button type="button" onClick={() => setShare({ congrats: false })} className="inline-flex items-center justify-center gap-2 px-5 h-[42px] rounded-xl border border-line3 bg-s2 text-soft font-semibold text-sm hover:border-lineh hover:text-ink">Paylaşım kartı</button>
            )}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-7 items-start">
        <section className="flex-[999_1_600px] min-w-0 flex flex-col gap-6">
          <div role="tablist" aria-label="Bölüm" className="grid grid-cols-2 sm:flex gap-1 p-1 rounded-2xl bg-s1 border border-line sm:self-start">
            <button type="button" role="tab" id="sekme-konu" aria-controls="pane" aria-selected={tab === 'lesson'} onClick={() => changeTab('lesson')} className={`h-11 px-2 sm:px-5 rounded-xl font-bold text-[14px] sm:text-[15px] whitespace-nowrap inline-flex items-center justify-center gap-1.5 sm:gap-2 ${tab === 'lesson' ? 'bg-chip text-ink border border-line3' : 'text-mute hover:text-ink border border-transparent'}`}><Raw html={I.book(17)} /> Konu anlatımı</button>
            <button type="button" role="tab" id="sekme-etkinlik" aria-controls="pane" aria-selected={tab === 'acts'} onClick={() => changeTab('acts')} className={`h-11 px-2 sm:px-5 rounded-xl font-bold text-[14px] sm:text-[15px] whitespace-nowrap inline-flex items-center justify-center gap-1.5 sm:gap-2 ${tab === 'acts' ? 'bg-chip text-ink border border-line3' : 'text-mute hover:text-ink border border-transparent'}`}>Etkinlikler <span className="text-xs px-2 py-0.5 rounded-full bg-s5 border border-line2 text-soft">{list.length}</span></button>
          </div>
          <div id="pane" role="tabpanel" aria-labelledby={tab === 'lesson' ? 'sekme-konu' : 'sekme-etkinlik'}>
            {tab === 'lesson'
              ? <Lesson t={t} tx={tx} lessonRead={st.lesson} onDone={readDone} la={la} />
              : <Activities t={t} list={list} kind={kind} setKind={setKind} nextId={nextAct?.id} onOpen={openAct} extras={extras} />}
          </div>
          <div className="flex flex-wrap justify-between gap-3 pt-4 border-t border-line">
            {prev ? <Link href={`/konu/${prev.id}`} className="inline-flex items-center gap-2 text-mute hover:text-ink"><Raw html={I.back()} /> {prev.name}</Link> : <span />}
            {next && <Link href={`/konu/${next.id}`} className="inline-flex items-center gap-2 text-acct">Sonraki ders: {next.name} <Raw html={I.arrow(16)} /></Link>}
          </div>
        </section>
        <Words t={t} extras={extras} onOpen={openAct} />
      </div>

      <NowPlaying la={la} />
      {share && <ShareCard topicId={t.id} topicName={t.name} topicAr={t.ar} score={avgScore} acts={st.done} congrats={share.congrats} onClose={() => setShare(null)} />}
      {playing && (
        <Player
          key={playing.act.id + playing.nonce}
          topic={t}
          act={playing.act}
          list={list}
          onClose={() => {
            setPlaying(null);
            changeTab('acts');
            // Son etkinlikle ders tamamlandıysa tebrik kartını aç
            if (pctAtOpen.current < 100 && st.pct === 100) setShare({ congrats: true });
          }}
          onSwitch={openAct}
        />
      )}
    </div>
  );
}

/* ---------- Anlatım ---------- */
function Lesson({ t, tx, lessonRead, onDone, la }: { t: Topic; tx: TextFns; lessonRead: boolean; onDone: () => void; la: LessonAudio }) {
  const rich = (h: string) => tx.rich(h);
  const pool = useMemo(() => t.lesson.flatMap((s) => s.ex || []), [t.lesson]);
  const example = (e: Example, i: number) => (
    <div key={i} className="flex flex-col gap-2 p-4 sm:p-5 rounded-2xl bg-s1 border border-line">
      <div className="flex items-center justify-between gap-3">
        <SayBtn text={e.ar} name={e.tr} />
        <Raw html={tx.ar(e.ar, 'text-[28px] sm:text-[30px] text-ink text-right flex-1')} />
      </div>
      {e.tl && <div className="tl text-sm text-faint text-right">{e.tl}</div>}
      <div className="flex flex-col gap-1 pt-2 border-t border-line4">
        <div className="flex gap-2 text-[15px]"><span className="shrink-0 w-7 text-xs font-bold text-lab pt-0.5">TR</span><span className="text-ink">{e.tr}</span></div>
        {e.en && <div className="en flex gap-2 text-[15px]"><span className="shrink-0 w-7 text-xs font-bold text-lab pt-0.5">EN</span><span className="text-mute">{e.en}</span></div>}
        {e.note && <Raw as="div" className="text-sm text-mute2 leading-relaxed mt-1" html={rich(e.note)} />}
      </div>
    </div>
  );
  const cell = (c: string) => {
    if (c.includes('{{') || /[A-Za-zÇĞİÖŞÜçğıöşü0-9]/.test(c)) return rich(c);
    if (isAr(c)) return `<span class="inline-flex items-center gap-2">${tx.ar(c)}<button type="button" data-say="${esc(c)}" aria-label="${esc(c)}: dinle" class="w-9 h-9 -my-1.5 shrink-0 inline-flex items-center justify-center rounded-full text-mute2 hover:text-acct">${I.speaker(16)}</button></span>`;
    return c;
  };
  const table = (tb: NonNullable<Section['table']>) => (
    <div tabIndex={0} role="region" aria-label={`Tablo: ${tb.cols.map((c) => c.replace(/<[^>]*>|[{}]/g, '')).filter(Boolean).join(', ')}`} className="focus-ring overflow-x-auto rounded-2xl border border-line2 bg-s1">
      <table className="lt">
        <thead><tr>{tb.cols.map((c, i) => <th key={i} dangerouslySetInnerHTML={{ __html: tx.text(c) }} />)}</tr></thead>
        <tbody>{tb.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} dangerouslySetInnerHTML={{ __html: cell(c) }} />)}</tr>)}</tbody>
      </table>
    </div>
  );
  const tip = (text: string, i: number) => (
    <div key={i} className="flex gap-3 p-4 sm:p-5 rounded-2xl bg-progbg/60 border border-progln">
      <span className="text-prog shrink-0 mt-0.5"><Raw html={I.bulb(20)} /></span>
      <div className="prose-l"><p className="text-[15.5px]!"><b className="text-prog">Püf noktası: </b><Raw html={rich(text)} /></p></div>
    </div>
  );
  const compare = (c: NonNullable<Section['cmp']>) => (
    <div className="grid sm:grid-cols-2 gap-3">
      {c.tr && <div className="p-4 sm:p-5 rounded-2xl bg-s1 border border-line flex flex-col gap-2"><span className="text-xs font-bold tracking-[.1em] uppercase text-lab">Türkçede</span><div className="prose-l"><p className="text-[15px]!" dangerouslySetInnerHTML={{ __html: rich(c.tr) }} /></div></div>}
      {c.en && <div className="en p-4 sm:p-5 rounded-2xl bg-s1 border border-line flex flex-col gap-2"><span className="text-xs font-bold tracking-[.1em] uppercase text-lab">İngilizcede</span><div className="prose-l"><p className="text-[15px]!" dangerouslySetInnerHTML={{ __html: rich(c.en) }} /></div></div>}
    </div>
  );

  return (
    <div className="flex flex-col gap-8">
      <ListenCard la={la} />
      <div className="p-5 sm:p-6 rounded-2xl bg-s3 border border-line2 flex flex-col gap-3">
        <span className="text-xs font-bold tracking-[.12em] uppercase text-lab">Bu derste</span>
        <div className="prose-l"><p dangerouslySetInnerHTML={{ __html: rich(t.intro) }} /></div>
        <nav aria-label="Bölümler" className="flex flex-wrap gap-2 mt-1">
          {t.lesson.map((s, i) => <a key={i} href={`#b${i + 1}`} className="px-3 py-1.5 rounded-full bg-s5 border border-line2 text-[13px] font-semibold text-soft hover:text-ink hover:border-lineh">{i + 1}. {s.h}</a>)}
          <a href="#puf" className="px-3 py-1.5 rounded-full bg-s5 border border-line2 text-[13px] font-semibold text-soft hover:text-ink hover:border-lineh">Özet & hatalar</a>
        </nav>
      </div>
      {t.lesson.map((s, i) => (
        <div key={i} className="contents">
          {i > 0 && <hr className="border-0 h-px bg-line my-2" />}
          <section id={`b${i + 1}`} className={`gec scroll-mt-24 flex flex-col gap-4 pt-2 ${la.activeAnchor === `b${i + 1}` ? 'narr-on' : ''}`}>
            <h2 className="m-0 flex flex-wrap items-baseline gap-3 text-[22px] sm:text-2xl font-bold tracking-tight"><span className="text-acct text-base font-bold">{i + 1}.</span>{s.h}<SectionListen la={la} anchor={`b${i + 1}`} /></h2>
            {s.p && s.p.length > 0 && <div className="prose-l">{s.p.map((p, j) => <p key={j} dangerouslySetInnerHTML={{ __html: rich(p) }} />)}</div>}
            {s.table && table(s.table)}
            {s.p2 && s.p2.length > 0 && <div className="prose-l">{s.p2.map((p, j) => <p key={j} dangerouslySetInnerHTML={{ __html: rich(p) }} />)}</div>}
            {s.ex && s.ex.length > 0 && <div className="grid gap-3 grid-cols-1 md:grid-cols-2">{s.ex.map(example)}</div>}
            {s.cmp && (s.cmp.tr || s.cmp.en) && compare(s.cmp)}
            {(s.tips || []).map(tip)}
            {s.ex && s.ex.length > 0 && <SectionCheck id={`${t.id}:${i}`} ex={s.ex} pool={pool} no={i + 1} total={t.lesson.length} />}
            <div className="flex justify-end"><ReportButton topicId={t.id} kind="section" label="Bu bölümde hata mı var?" context={{ label: (i + 1) + '. ' + s.h, section: s.h }} /></div>
          </section>
        </div>
      ))}
      <section id="puf" className={`gec scroll-mt-24 flex flex-col gap-4 ${la.activeAnchor === 'puf' ? 'narr-on' : ''}`}>
        <h2 className="m-0 flex flex-wrap items-baseline gap-3 text-2xl font-bold tracking-tight">Özet: akılda kalacaklar<SectionListen la={la} anchor="puf" /></h2>
        <ul className="m-0 p-0 list-none grid gap-2.5">
          {t.keys.map((k, i) => (
            <li key={i} className="flex gap-3 p-4 rounded-xl bg-s1 border border-line"><span className="text-ok shrink-0 mt-0.5"><Raw html={I.check(18)} /></span><span className="prose-l"><span className="text-[15.5px] leading-relaxed text-prose" dangerouslySetInnerHTML={{ __html: rich(k) }} /></span></li>
          ))}
        </ul>
        {t.mistakes.length > 0 && (
          <>
            <h3 className="m-0 mt-4 text-xl font-bold flex items-center gap-2"><span className="text-bad"><Raw html={I.alert(20)} /></span> Sık yapılan hatalar</h3>
            <div className="grid gap-3">
              {t.mistakes.map((m, i) => (
                <div key={i} className="rounded-2xl bg-s1 border border-line p-4 sm:p-5 flex flex-col gap-3">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-badbg border border-badln"><span className="text-bad shrink-0"><Raw html={I.x(18)} /></span><Raw html={tx.auto(m.bad, 'text-2xl text-badfg')} /></div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-okbg border border-okln"><span className="text-okt shrink-0"><Raw html={I.check(18)} /></span><Raw html={tx.auto(m.good, 'text-2xl text-okfg')} /></div>
                  </div>
                  <p className="m-0 text-[15px] text-mute leading-relaxed" dangerouslySetInnerHTML={{ __html: rich(m.why) }} />
                </div>
              ))}
            </div>
          </>
        )}
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-s4 border border-line3">
        <div className="flex flex-col gap-1">
          <span className="font-bold text-lg">{lessonRead ? 'Konuyu okudun' : 'Konuyu okudun mu?'}</span>
          <span className="text-sm text-mute">Şimdi öğrendiklerini etkinliklerle pekiştirme zamanı.</span>
        </div>
        <button type="button" onClick={onDone} className="inline-flex items-center gap-2 px-5 h-[46px] rounded-xl bg-acc text-onacc font-bold">{lessonRead ? 'Etkinliklere geç' : 'Okudum, etkinliklere geç'} <Raw html={I.arrow()} /></button>
      </div>
    </div>
  );
}

/* ---------- Etkinlik kartları ---------- */
function Activities({ t, list, kind, setKind, nextId, onOpen, extras }: {
  t: Topic; list: ActView[]; kind: string; setKind: (k: string) => void; nextId?: string; onOpen: (a: ActView) => void; extras: ActView[];
}) {
  const { tx, actState } = useApp();
  const kinds = ['Tümü', ...new Set(list.map((a) => TYPE[a.type].kind))];
  const shown = list.filter((a) => kind === 'Tümü' || TYPE[a.type].kind === kind);
  const badge = (a: ActView): [string, string] => {
    const s = actState(t.id, a.id);
    if (s && s.done) return ['Tamamlandı · %' + Math.round(s.best * 100), 'bg-okbg text-okt border-okln'];
    if (s) return ['Denendi · %' + Math.round(s.best * 100), 'bg-progbg text-prog border-progln'];
    return ['Başlanmadı', 'bg-s0 text-dim border-edge'];
  };
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-3.5 items-center justify-between">
        <p className="m-0 text-mute text-[15px]">Etkinlikler önerilen sırada. %70 ve üstü başarı tamamlanmış sayılır.</p>
        <div role="group" aria-label="Etkinlik türü" className="flex flex-wrap gap-2">
          {kinds.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`h-11 px-4 rounded-full font-semibold text-sm border ${kind === k ? 'bg-acc text-onacc border-acc' : 'bg-s2 text-soft border-line2 hover:border-lineh'}`}>{k}</button>)}
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]">
        {shown.map((a) => {
          const [bl, bc] = badge(a);
          const cur = nextId === a.id;
          return (
            <button key={a.id} type="button" onClick={() => onOpen(a)} className={`act-card text-left flex flex-col gap-[18px] p-[22px] rounded-[18px] text-ink ${cur ? 'bg-s4 border border-lineh' : 'bg-s3 border border-line'}`}>
              <span className="flex justify-between items-center gap-3 w-full">
                <span className="text-xs font-bold tracking-[.08em] uppercase text-lab">{TYPE[a.type].label}</span>
                <span className={`px-2.5 py-[5px] rounded-full text-xs font-bold border ${bc}`}>{bl}</span>
              </span>
              <span className="flex items-center gap-4">
                <span className="flex-none w-[60px] h-[60px] rounded-[14px] bg-chip border border-chipln flex items-center justify-center font-ar text-[20px] text-acct overflow-hidden" aria-hidden="true">{tx.showAr(a.glyph || t.glyph)}</span>
                <span className="flex flex-col gap-1 min-w-0">
                  <span className="text-lg font-bold">{a.title}</span>
                  <Raw className="text-sm leading-relaxed text-mute2" html={tx.text(a.desc)} />
                </span>
              </span>
              <span className="flex justify-between items-center w-full pt-3.5 border-t border-line text-[13px] text-mute2 mt-auto">
                <span className="inline-flex items-center gap-1.5"><Raw html={I.clock()} /> {a.mins} dk</span>
                <span>{cur && <><b className="text-acct">Sıradaki</b> · </>}{a.meta}</span>
              </span>
            </button>
          );
        })}
      </div>
      {extras.map((extra) => (
        <div key={extra.id} className="flex flex-wrap items-center gap-4 p-5 rounded-[18px] border border-dashed border-line3">
          <span className="flex-none w-[52px] h-[52px] rounded-[14px] bg-chip border border-chipln flex items-center justify-center text-acct font-ar text-[22px]" aria-hidden="true">{extra.type === 'dictate' ? <Raw html={I.pen(22)} /> : tx.showAr('حَ')}</span>
          <span className="flex-1 min-w-[200px] flex flex-col gap-0.5">
            <span className="font-bold">Ek pratik: {extra.title}</span>
            <span className="text-sm text-mute2">{extra.type === 'dictate' ? 'Bu dersin kelimelerini dinleyip yaz.' : 'Bu dersin kelimelerine harekelerini koy.'} Ders ilerlemene sayılmaz.{actState(t.id, extra.id) ? ` En iyi: %${Math.round(actState(t.id, extra.id)!.best * 100)}` : ''}</span>
          </span>
          <button type="button" onClick={() => onOpen(extra)} className="h-11 px-5 rounded-xl bg-s2 border border-line3 text-soft font-semibold hover:border-lineh hover:text-ink">{extra.type === 'dictate' ? 'Dikteye başla' : 'Başla'}</button>
        </div>
      ))}
    </div>
  );
}

/* ---------- Kelime paneli ---------- */
function Words({ t, extras, onOpen }: { t: Topic; extras: ActView[]; onOpen: (a: ActView) => void }) {
  const { tx } = useApp();
  return (
    <aside className="flex-[1_1_320px] min-w-0 flex flex-col gap-4 p-6 rounded-[20px] bg-s1 border border-line lg:sticky lg:top-6">
      <div className="flex justify-between items-center">
        <h2 className="m-0 text-lg font-bold">Kelime önizleme</h2>
        <span className="text-[13px] text-faint">{t.words.length} kelime</span>
      </div>
      <div className="flex flex-col max-h-[560px] overflow-y-auto pr-1">
        {t.words.map((w, i) => (
          <div key={i} className="flex justify-between items-center gap-3 py-3 border-b border-line4">
            <span className="flex flex-col min-w-0"><span className="text-[15px] text-soft">{w.tr}</span>{w.tl && <span className="tl text-xs text-faint">{w.tl}</span>}</span>
            <span className="flex items-center gap-2">
              <Raw html={tx.ar(w.ar, 'text-[22px] text-ink')} />
              <button type="button" data-say={w.ar} aria-label={`${w.tr}: dinle`} className="w-10 h-10 -my-1 inline-flex items-center justify-center rounded-full text-mute2 hover:text-acct" dangerouslySetInnerHTML={{ __html: I.speaker(15) }} />
            </span>
          </div>
        ))}
      </div>
      <Link href={`/sozluk?konu=${t.id}`} className="h-[46px] rounded-xl border border-line3 text-acct font-semibold text-[15px] inline-flex items-center justify-center hover:border-lineh">Sözlükte gör</Link>
      {extras.map((a) => <button key={a.id} type="button" onClick={() => onOpen(a)} className="h-[46px] rounded-xl border border-line3 text-acct font-semibold text-[15px] inline-flex items-center justify-center gap-2 hover:border-lineh">{a.type === 'dictate' && <Raw html={I.pen(17)} />}{a.title}</button>)}
      {t.words.length >= 4 && <Link href={`/canli?konu=${t.id}`} className="h-[46px] rounded-xl border border-line3 text-acct font-semibold text-[15px] inline-flex items-center justify-center hover:border-lineh">Bu kelimelerle canlı yarışma</Link>}
    </aside>
  );
}
