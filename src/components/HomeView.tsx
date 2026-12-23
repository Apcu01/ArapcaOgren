'use client';

/* Ana sayfa. Yeni gelen ilk ekranda Arapçanın kendisini (zaten bildiği dört kelime) ve üç yolu görür; dönen kişi kaldığı yeri, hatalarını
   ve ödevini. Dersler kart değil satırdır ve seviye seviye açılır: 43 kart telefonda 17 ekran tutuyordu. */
import Link from '@/components/Link';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import type { TopicSummary } from '@/lib/types';
import { LEVELS as LEVEL_LIST, LEVEL_INFO, levelRank, type Level } from '@/lib/levels';
import type { OpenTasks } from '@/lib/class-shared';
import { Ar, useApp } from './AppProvider';
import { I, Raw } from './icons';

/** Seviyenin rengi: site.css'teki --c-l1..--c-l4 */
const lv = (l: string) => ({ '--lv': `var(--c-l${Math.min(levelRank(l), 3) + 1})` }) as CSSProperties;

/** Türkçede de her gün kullanılan kelimeler */
const KNOWN = [['كِتَاب', 'kitap'], ['سَاعَة', 'saat'], ['دُنْيَا', 'dünya'], ['حَيَاة', 'hayat']] as const;
const SHORT: [string, string, string][] = [
  ['/alfabe#benzer-sesler', 'ق ك', 'Benzer sesler'],
  ['/alfabe#rakamlar', '٣٤٥', 'Rakamlar'],
  ['/zit-es-anlamlilar', 'كَبِير', 'Zıt anlamlılar'],
  ['/okuma', 'أُسْرَتِي', 'Kısa metin oku'],
  ['/kisa-sureler', 'قُلْ', 'Kısa sureler'],
  ['/alistir', 'لُعْبَة', 'Kelime oyunları']
];
const TEACH: ['trophy' | 'users' | 'printer', string, string][] = [
  ['printer', 'Çalışma kâğıdı.', '5-8. sınıf üniteleri için cevap anahtarlı, hazır PDF.'],
  ['trophy', 'Canlı yarışma.', 'Öğrenciler telefondan PIN ile katılır, hesap gerekmez.'],
  ['users', 'Sınıf ve ödev.', 'Ders, metin ya da liste ver; kim bitirdi gör.']
];
/** short: dersin sonunda ne diyebileceğin (topic-seo.ts); panelden eklenen yeni derste yoktur */
export type HomeTopic = TopicSummary & { short?: string };
/** Açık seviyede ilk bakışta görünen ders sayısı */
const SHOW = 5;

/** Hat noktası: logodaki elmas. Her biri bir ders ya da bir etkinlik, bittikçe dolar */
function Dots({ states, label, big }: { states: ('done' | 'half' | '')[]; label: string; big?: boolean }) {
  return (
    <span role="img" aria-label={label} className={`flex flex-wrap ${big ? 'gap-x-3 gap-y-2.5' : 'gap-x-[9px] gap-y-2'} p-[3px]`}>
      {states.map((s, i) => <i key={i} className={`nokta ${big ? 'w-3 h-3' : 'w-[9px] h-[9px]'} ${s === 'done' ? 'is-done' : s === 'half' ? 'is-half' : ''}`} />)}
    </span>
  );
}

function dueLabel(due: string | null) {
  if (!due) return '';
  const days = Math.round((Date.parse(due + 'T00:00:00') - new Date().setHours(0, 0, 0, 0)) / 864e5);
  return ', son gün ' + (days <= 0 ? 'bugün' : days === 1 ? 'yarın' : new Date(due + 'T00:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }));
}

export default function HomeView({ topics }: { topics: HomeTopic[] }) {
  const { tx, topicStats, actState, state, ready, mistakes, user } = useApp();
  // Seviye testinden gelen adres: /?seviye=Temel#konular
  const [wanted, setWanted] = useState<Level | null>(null);
  const [all, setAll] = useState<Level | null>(null);
  useEffect(() => {
    const l = new URLSearchParams(location.search).get('seviye');
    if (l && (LEVEL_LIST as readonly string[]).includes(l)) { setWanted(l as Level); document.getElementById('konular')?.scrollIntoView({ block: 'start' }); }
  }, []);

  const [tasks, setTasks] = useState<OpenTasks[]>([]);
  useEffect(() => {
    if (!user) { setTasks([]); return; }
    let live = true;
    fetch('/api/classes?odev=1').then((r) => (r.ok ? r.json() : null)).then((j: { open: OpenTasks[] } | null) => { if (live && j?.open) setTasks(j.open); }).catch(() => null);
    return () => { live = false; };
  }, [user]);

  const sorted = useMemo(() => topics.slice().sort((a, b) => levelRank(a.level) - levelRank(b.level) || a.n - b.n), [topics]);
  // İlk kez gelen: ilerlemesi yok. Dönen: kaldığı ders
  const fresh = !ready || (!state.last && !Object.keys(state.progress).length);
  const cur = fresh ? undefined : sorted.find((x) => x.id === state.last && topicStats(x.id, x.acts).pct < 100) || sorted.find((x) => topicStats(x.id, x.acts).pct < 100) || sorted[0];
  const cst = cur ? topicStats(cur.id, cur.acts) : null;
  const nextAct = cur?.acts.find((a) => !actState(cur.id, a.id)?.done);
  const openLevel = wanted ?? (cur && (LEVEL_LIST as readonly string[]).includes(cur.level) ? cur.level : LEVEL_LIST[0]);

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-6 lg:pt-12 pb-11 lg:pb-16 flex flex-col gap-11 lg:gap-[72px]">
      {cur && cst ? (
        <section aria-labelledby="kaldigin-yer" style={lv(cur.level)} className="flex flex-col items-start gap-3.5">
          <p className="m-0 text-[15px] font-bold text-mute">{cst.started ? 'Kaldığın yer' : 'Sıradaki ders'} · Ders {cur.n}</p>
          <h1 id="kaldigin-yer" className="m-0 -mt-1.5 flex flex-wrap items-baseline gap-x-4 text-[33px] sm:text-[50px] leading-[1.2] font-bold tracking-tight">{cur.name} <Ar t={cur.ar} className="text-[35px] sm:text-[52px] font-normal text-accs leading-[1.4]" /></h1>
          <Dots big label={`${cst.total} etkinliğin ${cst.done} tanesi bitti`} states={cur.acts.map((a) => { const s = actState(cur.id, a.id); return s?.done ? 'done' : s ? 'half' : ''; })} />
          <Link href={`/konu/${cur.id}${cst.lesson ? '#etkinlikler' : ''}`} className="mt-1 min-h-[52px] max-sm:w-full px-6 py-2.5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center justify-center gap-2 text-center hover:text-onacc">
            {!cst.lesson ? 'Konuyu oku' : nextAct ? `Devam et: ${nextAct.title}` : 'Tekrar et'} <Raw html={I.arrow()} />
          </Link>
          {(mistakes.length > 0 || tasks.length > 0) && (
            <p className="m-0 max-sm:w-full flex max-sm:flex-col gap-x-8 font-bold">
              {mistakes.length > 0 && <Link href="/hatalarim" className="min-h-12 flex items-center max-sm:border-t border-line2">{mistakes.length} hatanı tekrar çöz</Link>}
              {tasks.map((t) => <Link key={t.id} href={`/siniflar/${t.id}`} className="min-h-12 flex items-center max-sm:border-t border-line2">{t.name}: {t.n} ödev{dueLabel(t.due)}</Link>)}
            </p>
          )}
        </section>
      ) : (
        <section className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] items-start">
          <div>
            <h1 className="m-0 text-[33px] sm:text-[54px] leading-[1.1] tracking-[-0.025em] font-bold">Arapçayı Türkçe anlatımla öğren.</h1>
            <p className="m-0 mt-3 text-[17px] lg:text-[19px] leading-relaxed text-soft max-w-[30em]">Ücretsiz, kayıt gerekmez. Sıfırdan da başlamıyorsun: <Link href="/turkcedeki-arapca" className="font-semibold">yüzden fazla kelimeyi</Link> zaten biliyorsun.</p>
          </div>
          {/* Arapça ilk ekranda: yazı görsel gibi büyük, dokununca dinlenir */}
          <div role="group" aria-label="Zaten bildiğin kelimeler" className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-stretch grid grid-cols-2 auto-rows-fr gap-px bg-line2 border-y border-line2">
            {KNOWN.map(([a, t], i) => (
              <button key={a} type="button" data-say={a} className={`min-h-[72px] lg:min-h-[150px] px-3 py-1.5 bg-bg text-ink hover:bg-s1 flex lg:flex-col items-center justify-between lg:justify-center gap-2 lg:gap-0 ${i % 2 ? 'max-lg:pr-0.5' : 'max-lg:pl-0.5'}`}>
                <b className="flex items-center gap-1.5 lg:text-soft"><span className="text-mute"><Raw html={I.speaker(15)} /></span>{t}<span className="sr-only">: dinle</span></b>
                <Raw html={tx.ar(a, 'text-[35px] lg:text-[62px] leading-[1.5] text-accs lg:-order-1')} />
              </button>
            ))}
          </div>
          <nav aria-label="Nereden başlayayım?" className="grid gap-2.5">
            {([
              ['/alfabe', <span key="a" className="font-ar text-xl whitespace-nowrap" lang="ar">أ ب ت</span>, 'Harfleri bilmiyorum', 'Alfabeden başla: 28 harf, sesli'],
              ['/seviye-testi', <span key="b" className="font-ar text-[25px]" lang="ar">؟</span>, 'Biraz biliyorum', 'Seviyeni bul: 20 soru, 5 dakika'],
              ['/ogretmenler', <Raw key="c" html={I.users(26)} />, 'Öğretmenim', 'Çalışma kâğıdı, canlı yarışma, sınıf']
            ] as const).map(([href, g, t, d], i) => (
              <Link key={href} href={href} className={`min-h-[84px] pl-3 pr-4 py-3 rounded-2xl border-[1.5px] grid grid-cols-[64px_minmax(0,1fr)_20px] items-center gap-3.5 ${i ? 'bg-s4 border-line3 text-ink hover:text-ink hover:border-lineh' : 'bg-acc border-acc text-onacc hover:text-onacc hover:brightness-105'}`}>
                <span aria-hidden="true" className={`h-[60px] rounded-xl flex items-center justify-center ${i ? 'bg-chip text-acct' : 'bg-onacc text-[#e3b583]'}`}>{g}</span>
                <span className="flex flex-col gap-0.5"><b className="text-[17px] leading-tight">{t}</b><span className={`text-sm leading-snug ${i ? 'text-mute' : ''}`}>{d}</span></span>
                <span className={i ? 'text-acct' : ''}><Raw html={I.arrow(19)} /></span>
              </Link>
            ))}
          </nav>
        </section>
      )}

      <section id="konular" aria-labelledby="dersler" className="scroll-mt-4 grid gap-x-16 gap-y-3.5 lg:grid-cols-[280px_minmax(0,1fr)] items-start">
        <div>
          <h2 id="dersler" className="m-0 text-2xl font-bold tracking-tight">{topics.length} ders, dört seviye</h2>
          <p className="m-0 mt-1 text-mute">Her elmas bir ders. Bitirdikçe dolar.</p>
        </div>
        <div className="border-b border-line2">
          {LEVEL_LIST.map((l) => {
            const ts = sorted.filter((t) => t.level === l);
            if (!ts.length) return null;
            const st = ts.map((t) => topicStats(t.id, t.acts));
            const done = st.filter((x) => x.pct === 100).length;
            // Kaldığı ders ortadaysa görünen satırlar oradan başlar
            const from = Math.max(0, Math.min(ts.length - SHOW, Math.max(0, st.findIndex((x) => x.pct < 100) - (done ? 1 : 0))));
            const full = all === l || ts.length <= SHOW + 1;
            return (
              <details key={l} open={openLevel === l} style={lv(l)} className="group border-t border-line2">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer min-h-[76px] py-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2">
                  <h3 className="m-0 flex flex-wrap items-baseline gap-x-2.5 text-[19px] font-bold">{l} <span className="lv-text text-sm">{LEVEL_INFO[l].cefr} · {ts.length} ders{done ? `, ${done} bitti` : ''}</span></h3>
                  <span className="text-mute group-open:rotate-180 transition-transform"><Raw html={I.down(19)} /></span>
                  <span className="col-span-2"><Dots label={`${ts.length} dersin ${done} tanesi bitti`} states={st.map((x) => (x.pct === 100 ? 'done' : x.started ? 'half' : ''))} /></span>
                </summary>
                <p className="m-0 pb-3 text-[15px] text-mute max-w-[52ch]">{LEVEL_INFO[l].goal}</p>
                <ol className="m-0 p-0 list-none pb-2 grid sm:grid-cols-2 gap-x-9">
                  {ts.map((t, i) => (
                    // Gizli satırlar da HTML'dedir: arama motoru ve sayfada bul (Ctrl+F) hepsini görür
                    <li key={t.id} hidden={!full && (i < from || i >= from + SHOW)}>
                      <Link href={`/konu/${t.id}`} className="min-h-[60px] py-2 grid grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2.5 border-t border-line text-ink hover:text-acct">
                        <span className={`text-sm font-bold ${st[i].pct === 100 ? 'lv-text' : 'text-mute'}`}>{st[i].pct === 100 ? <Raw html={I.check(16)} /> : t.n}{st[i].pct === 100 && <span className="sr-only">Bitti: </span>}</span>
                        <span className="min-w-0 flex flex-col"><b className="leading-tight">{t.name}</b><span className="text-sm text-mute leading-snug line-clamp-2">{st[i].started && st[i].pct < 100 ? `%${st[i].pct} tamam` : t.short ?? plain(t.desc)}</span></span>
                        <Ar t={t.ar} className="text-[18px] sm:text-[21px] leading-[1.6] text-accs text-right max-w-[34vw] sm:max-w-[190px]" />
                      </Link>
                    </li>
                  ))}
                </ol>
                {!full && <button type="button" onClick={() => setAll(l)} className="min-h-11 mb-3 font-bold text-acct hover:text-ink inline-flex items-center gap-2">{l} derslerinin hepsi ({ts.length}) <Raw html={I.down(17)} /></button>}
              </details>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="kisa-isler" className="gec flex flex-col gap-3">
        <h2 id="kisa-isler" className="m-0 text-2xl font-bold tracking-tight">5 dakikan varsa</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {SHORT.map(([h, g, t]) => (
            <Link key={h} href={h} className="cat min-h-[92px] lg:min-h-[120px] px-3.5 py-3 rounded-[14px] bg-s5 border border-transparent text-ink hover:text-ink font-bold flex flex-col justify-between gap-2">
              <span className="font-ar font-normal text-[26px] leading-[1.35] text-acct" lang="ar" aria-hidden="true">{tx.showAr(g)}</span>{t}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="ogretmen" className="gec px-5 py-6 lg:px-10 lg:py-9 rounded-[20px] bg-s5 grid lg:grid-cols-[1fr_1.35fr] gap-x-12 gap-y-4 items-center">
        <h2 id="ogretmen" className="m-0 text-2xl font-bold tracking-tight lg:self-end">Arapça öğretmeni misin?</h2>
        <ul className="m-0 p-0 list-none grid gap-2.5 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {TEACH.map(([ic, h, d]) => <li key={h} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3 leading-relaxed"><span className="text-acct mt-0.5"><Raw html={I[ic](20)} /></span><span><b>{h}</b> {d}</span></li>)}
        </ul>
        <Link href="/ogretmenler" className="justify-self-start lg:self-start min-h-12 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">Öğretmen sayfasına git <Raw html={I.arrow()} /></Link>
      </section>
    </div>
  );
}

/** Kart açıklamasındaki Arapça işaretleri ve HTML kalkar: satırda tek sıra düz yazı gösterilir */
const plain = (s: string) => s.replace(/\{\{|\}\}|<[^>]+>/g, '');
