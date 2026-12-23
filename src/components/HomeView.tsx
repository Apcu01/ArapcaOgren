'use client';

import Link from '@/components/Link';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import type { TopicSummary } from '@/lib/types';
import { isAr, normAr, searchKey } from '@/lib/text';
import { Ar, useApp } from './AppProvider';
import { I, Raw } from './icons';
import { InstallCard } from './InstallApp';
import { LEVELS as LEVEL_LIST, LEVEL_INFO, levelRank, type Level } from '@/lib/levels';

/** Seviyenin rengi: site.css'teki --c-l1..--c-l4 */
const lv = (l: string) => ({ '--lv': `var(--c-l${Math.min(levelRank(l), 3) + 1})` }) as CSSProperties;
/** Derslerin dışındaki alıştırmalar */
const EXTRAS: [string, string, string, string][] = [
  ['/yazma', 'ع ا', 'Yazı atölyesi', 'Bir konuda yaz; ع yerine ا gibi karışan harf hatalarını bul ve çalış.'],
  ['/alfabe#benzer-sesler', 'ق ك', 'Benzer sesler', 'قَلْب mi, كَلْب mi? Karışan sesleri dinleyerek ayırt et.'],
  ['/alfabe#rakamlar', '٣٤٥', 'Rakamlar ve sayılar', 'Arapça rakamları oku; sayı, fiyat ve telefon numarası dinle.'],
  ['/alfabe/klavye', 'ش', 'Arapça klavye', 'Bilgisayarda Arapça yazmayı harf harf öğren, hızını ölç.'],
  ['/zit-es-anlamlilar', '↔', 'Zıt ve eş anlamlılar', 'Kelimeleri çiftler hâlinde öğren, eşleştirerek pekiştir.']
];
const STEPS: [string, string][] = [
  ['Konuyu oku', 'Kurallar, tablolar ve örneklerle, Türkçe anlatım.'],
  ['Örnekleri dinle', 'Her cümle sesli; Türkçe ve İngilizce karşılığıyla.'],
  ['Etkinlikleri çöz', 'Kartlar, eşleştirme, boşluk doldurma, cümle kurma.'],
  ['Testi geç', '%70 ve üstünü al; yanlışların Hatalarım\'da toplanır.']
];

export default function HomeView({ topics }: { topics: TopicSummary[] }) {
  const { tx, topicStats, state, ready } = useApp();
  const [level, setLevel] = useState<Level | null>(null);
  const [q, setQ] = useState('');
  // Seviye testinden gelen adres: /?seviye=Temel#konular
  useEffect(() => {
    const l = new URLSearchParams(location.search).get('seviye');
    if (l && (LEVEL_LIST as readonly string[]).includes(l)) setLevel(l as Level);
  }, []);

  const searching = !!q.trim();
  const list = useMemo(() => {
    const qt = searchKey(q), qa = isAr(q) ? normAr(q.trim()) : '';
    return topics.filter((t) => (searching || !level || t.level === level) &&
      (!searching || (!!qt && searchKey(t.name + ' ' + t.desc + ' ' + (t.tags || '')).includes(qt)) || (!!qa && normAr(t.ar).includes(qa))))
      .sort((a, b) => levelRank(a.level) - levelRank(b.level) || a.n - b.n);
  }, [topics, level, q, searching]);
  // Arama yokken dersler seviye başlıkları altında
  const groups = LEVEL_LIST.map((l) => ({ l, ts: list.filter((t) => t.level === l) })).filter((g) => g.ts.length);

  const toResults = () => document.getElementById('konular')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const pick = (l: Level) => { setLevel(level === l ? null : l); setQ(''); toResults(); };

  // İlk kez gelen: ilerlemesi yok. Dönen: kaldığı ders kartı.
  const fresh = !ready || (!state.last && !Object.keys(state.progress).length);
  const cont = topics.find((x) => x.id === state.last) || topics.find((x) => topicStats(x.id, x.acts).pct < 100) || topics[0];
  const cst = cont ? topicStats(cont.id, cont.acts) : null;
  const first = topics.slice().sort((a, b) => levelRank(a.level) - levelRank(b.level) || a.n - b.n)[0];

  const card = (t: TopicSummary) => {
    const st = topicStats(t.id, t.acts);
    return (
      <Link key={t.id} style={lv(t.level)} className="cat lv-edge relative overflow-hidden flex flex-col gap-4 p-6 rounded-[18px] bg-s3 border border-line text-ink hover:text-ink" href={`/konu/${t.id}`}>
        <div className="flex justify-between items-start gap-3">
          <span className="w-14 h-14 rounded-[14px] bg-chip border border-chipln flex items-center justify-center font-ar text-[30px] text-acct" aria-hidden="true">{t.glyph}</span>
          <div className="flex flex-col items-end gap-1.5">
            <span className="lv-chip px-2.5 py-[5px] rounded-full border text-xs font-semibold">{t.level}</span>
            <span className="text-xs text-faint">Ders {t.n}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <Ar t={t.ar} className="text-[26px] leading-snug text-accs text-left" />
          <span className="text-xl font-bold">{t.name}</span>
          <Raw className="text-sm leading-relaxed text-mute2" html={tx.text(t.desc)} />
        </div>
        <div className="mt-auto flex justify-between text-[13px] text-mute2">
          <span>{t.acts.length} etkinlik</span>
          {st.pct === 100 ? <span className="text-okt font-semibold inline-flex items-center gap-1"><Raw html={I.check(14)} /> Tamamlandı</span> : st.started ? <span className="lv-text font-semibold">%{st.pct}</span> : null}
        </div>
        {st.started && <span className="absolute left-0 bottom-0 h-1 lv-bar" style={{ width: st.pct + '%' }} aria-hidden="true" />}
      </Link>
    );
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-20 flex flex-col gap-12">
      {fresh ? (
        <section className="flex flex-wrap gap-8 items-stretch">
          <div className="flex-[999_1_520px] min-w-0 flex flex-col gap-[18px] justify-center">
            <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Ücretsiz Arapça dersleri</span>
            <h1 className="m-0 text-[38px] sm:text-[52px] leading-[1.08] tracking-[-0.025em] font-bold">Arapçayı Türkçe anlatımla, adım adım öğren.</h1>
            <p className="m-0 max-w-[560px] text-lg leading-relaxed text-mute">Harflerden metin okumaya kadar dört seviyede sesli dersler, alıştırmalar ve sözlük. Üyelik gerekmez; hesap açarsan ilerlemen her cihazda seninle olur.</p>
            <div className="mt-1 flex flex-wrap gap-3">
              <Link href="/seviye-testi" className="h-[52px] px-6 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">Seviyemi bul <Raw html={I.arrow()} /></Link>
              <Link href="/alfabe" className="h-[52px] px-6 rounded-xl border border-line3 bg-s2 text-ink font-semibold inline-flex items-center gap-2 hover:border-lineh hover:text-ink">Alfabeden başla</Link>
            </div>
            {first && <span className="text-sm text-mute2">Harfleri biliyor musun? <Link href={`/konu/${first.id}`} className="text-acct font-semibold underline underline-offset-4 hover:text-ink">İlk derse geç: {first.name}</Link></span>}
            <span className="text-sm text-mute2">Öğretmen misin? <Link href="/ogretmenler" className="text-acct font-semibold underline underline-offset-4 hover:text-ink">5-8. sınıf ünite kâğıtları, canlı yarışma ve ödev</Link></span>
          </div>
          <div className="flex-[1_1_360px] min-w-0 p-7 rounded-[22px] bg-s4 border border-line3 flex flex-col gap-4">
            <span className="text-[13px] font-semibold text-lab tracking-[.08em] uppercase">Bir ders nasıl çalışılır?</span>
            <ol className="m-0 p-0 list-none flex flex-col gap-3.5">
              {STEPS.map(([h, p], i) => (
                <li key={h} className="flex gap-3.5">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-chip border border-line3 text-acct text-sm font-bold flex items-center justify-center">{i + 1}</span>
                  <span className="flex flex-col"><span className="font-bold">{h}</span><span className="text-sm text-mute2 leading-relaxed">{p}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : (
        <section className="flex flex-wrap gap-8 items-stretch">
          <div className="flex-[999_1_520px] min-w-0 flex flex-col gap-[18px] justify-center">
            <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Tekrar hoş geldin</span>
            <h1 className="m-0 text-[38px] sm:text-[52px] leading-[1.08] tracking-[-0.025em] font-bold">Kaldığın yerden<br />devam et.</h1>
            <p className="m-0 max-w-[540px] text-lg leading-relaxed text-mute">Sağdaki derse dön ya da aşağıdan seviyeni seçip yeni bir konuya başla. Yanlış yaptığın sorular Hatalarım&apos;da, kelime listelerin Listelerim&apos;de.</p>
          </div>
          {cont && cst && (
            <Link href={`/konu/${cont.id}`} style={lv(cont.level)} className="lv-edge flex-[1_1_360px] min-w-0 flex flex-col gap-[18px] p-7 rounded-[22px] bg-s4 border border-line3 text-ink hover:text-ink hover:border-lineh">
              <div className="flex justify-between items-start gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-lab tracking-[.08em] uppercase">{state.last ? 'Kaldığın yer' : 'Sıradaki ders'}</span>
                  <span className="text-2xl font-bold">{cont.name}</span>
                  <span className="text-sm text-mute2">Ders {cont.n} · <span className="lv-text font-semibold">{cont.level}</span></span>
                </div>
                <Ar t={cont.ar} className="text-[40px] leading-none text-acct" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm text-mute"><span>{cst.done} / {cst.total} etkinlik{cst.lesson ? ' · konu okundu' : ''}</span><span>%{cst.pct}</span></div>
                <div className="h-2 rounded-full bg-track overflow-hidden"><div className="h-full rounded-full lv-bar" style={{ width: cst.pct + '%' }} /></div>
              </div>
              <span className="self-start inline-flex items-center gap-2 px-5 h-[46px] rounded-xl bg-acc text-onacc font-bold text-[15px]">{cst.started ? 'Devam et' : 'Başla'} <Raw html={I.arrow()} /></span>
            </Link>
          )}
        </section>
      )}

      <InstallCard />

      <section aria-labelledby="seviye-yolu" className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-4 items-end justify-between">
          <div className="flex flex-col gap-1.5">
            <h2 id="seviye-yolu" className="m-0 text-[28px] font-bold tracking-tight">Seviye yolu</h2>
            <span className="text-[15px] text-mute2">Harflerden metin okumaya beş basamak. Bir seviyeye dokun, yalnızca onun dersleri listelensin.</span>
          </div>
          <Link href="/seviye-testi" className="h-11 px-[18px] rounded-full font-semibold text-sm border border-line2 bg-s2 text-soft hover:border-lineh hover:text-ink inline-flex items-center gap-2">Seviyemi bul <Raw html={I.arrow()} /></Link>
        </div>
        <ol className="m-0 p-0 list-none grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          <li>
            <Link href="/alfabe" className="cat h-full flex flex-col gap-2 p-5 rounded-2xl bg-s3 border border-line text-ink hover:text-ink">
              <span className="flex items-center justify-between gap-2"><span className="text-xs font-bold tracking-[.12em] uppercase text-lab whitespace-nowrap">0. basamak</span><span className="font-ar text-lg leading-none text-acct whitespace-nowrap" aria-hidden="true">أ ب ت</span></span>
              <span className="text-lg font-bold">Alfabe</span>
              <span className="text-sm text-mute2 leading-relaxed">Hiç bilmeyenler için: harfler, harekeler ve okuma.</span>
              <span className="mt-auto pt-1 text-[13px] text-acct font-semibold inline-flex items-center gap-1.5">Alfabe sayfası <Raw html={I.arrow(14)} /></span>
            </Link>
          </li>
          {LEVEL_LIST.map((l, i) => {
            const ts = topics.filter((t) => t.level === l);
            const done = ts.filter((t) => topicStats(t.id, t.acts).pct === 100).length;
            const info = LEVEL_INFO[l];
            const on = level === l && !searching;
            return (
              <li key={l}>
                <button type="button" onClick={() => pick(l)} aria-pressed={on} disabled={!ts.length} style={lv(l)}
                  className={`cat lv-edge w-full h-full text-left flex flex-col gap-2 p-5 rounded-2xl border text-ink disabled:opacity-60 disabled:cursor-default ${on ? 'bg-s4 border-acc' : 'bg-s3 border-line'}`}>
                  <span className="flex items-center justify-between gap-2"><span className="text-xs font-bold tracking-[.12em] uppercase text-lab whitespace-nowrap">{i + 1}. basamak</span><span className="lv-chip px-2 py-0.5 rounded-full border text-xs font-semibold">{info.cefr}</span></span>
                  <span className="text-lg font-bold">{l}</span>
                  <span className="text-sm text-mute2 leading-relaxed">{info.who}: {info.goal.charAt(0).toLocaleLowerCase('tr') + info.goal.slice(1)}</span>
                  <span className="mt-auto pt-1 text-[13px] text-mute2">{ts.length ? <>{ts.length} ders{done ? <> · <span className="lv-text font-semibold">{done} tamam</span></> : ''}</> : 'Dersler yakında'}</span>
                  {ts.length > 0 && <span className="h-1 rounded-full bg-track overflow-hidden" aria-hidden="true"><span className="block h-full lv-bar" style={{ width: (done / ts.length) * 100 + '%' }} /></span>}
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section id="konular" className="scroll-mt-6 flex flex-col gap-[22px]">
        <div className="flex flex-wrap gap-4 items-end justify-between">
          <div className="flex flex-col gap-1.5">
            <h2 className="m-0 text-[28px] font-bold tracking-tight">{searching ? 'Arama sonuçları' : level ? `${level} dersleri` : 'Bütün dersler'}</h2>
            <span className="text-[15px] text-mute2" aria-live="polite">
              {searching ? (list.length ? `${list.length} ders bulundu` : 'Ders bulunamadı') : level ? `${list.length} ders · ${LEVEL_INFO[level].cefr}` : `${topics.length} ders, kolaydan zora sıralı`}
              {(level || searching) && <> · <button type="button" onClick={() => { setLevel(null); setQ(''); }} className="text-acct font-semibold underline underline-offset-4 hover:text-ink">Bütün dersleri göster</button></>}
            </span>
          </div>
          <label className="w-full sm:w-[340px] flex items-center gap-3 px-4 h-12 rounded-[14px] bg-s2 border border-line2 text-faint focus-within:border-lineh">
            <Raw html={I.search()} />
            <span className="sr-only">Ders ara</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} type="search" autoComplete="off" placeholder="Ders ara: saatler, zamirler, şart" className="flex-1 min-w-0 bg-transparent border-0 outline-hidden text-ink font-medium text-base placeholder:text-faint" />
          </label>
        </div>
        {!list.length && (
          <div className="p-10 rounded-2xl border border-dashed border-line3 text-center text-mute">&quot;{q}&quot; için ders bulunamadı. Başka bir kelime dene.</div>
        )}
        {searching || level ? (
          <div className="grid gap-[18px] grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))]">{list.map(card)}</div>
        ) : groups.map(({ l, ts }) => (
          <div key={l} style={lv(l)} className="flex flex-col gap-3">
            <h3 className="m-0 flex items-baseline gap-2.5 text-lg font-bold">
              <span className="lv-chip px-2 py-0.5 rounded-full border text-xs font-semibold">{LEVEL_INFO[l].cefr}</span>
              {l}
              <span className="text-sm font-normal text-mute2">{ts.length} ders</span>
            </h3>
            <div className="gec-list grid gap-[18px] grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))] [--h:252px]">{ts.map(card)}</div>
          </div>
        ))}
      </section>

      {/* Yeni başlayana "bunları zaten biliyorum" hissi: Türkçedeki Arapça kelimeler */}
      <section aria-labelledby="turkcedeki-arapca" className="gec p-6 sm:p-8 rounded-[24px] bg-s4 border border-line3 flex flex-wrap items-center gap-6 justify-between">
        <div className="flex-[1_1_380px] flex flex-col gap-2.5">
          <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Bunları zaten biliyorsun</span>
          <h2 id="turkcedeki-arapca" className="m-0 text-[26px] sm:text-[30px] font-bold tracking-tight leading-tight">Türkçedeki Arapça kelimeler</h2>
          <Raw as="p" className="m-0 text-mute leading-relaxed" html={tx.text('Kitap, saat, hayat, dünya: Türkçede her gün kullandığın yüzü aşkın kelimenin Arapça aslını dinle. Anlamı değişenlere dikkat: Arapçada {{مَدْرَسَة}} her türlü okul, {{صَدِيق}} arkadaş demek.')} />
          <Link href="/turkcedeki-arapca" className="self-start mt-1 h-12 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">Kelimelere göz at <Raw html={I.arrow()} /></Link>
        </div>
        <ul className="m-0 p-0 list-none grid grid-cols-2 gap-2 flex-[0_1_320px]" aria-label="Örnek kelimeler">
          {([['كِتَاب', 'kitap'], ['سَاعَة', 'saat'], ['حَيَاة', 'hayat'], ['دُنْيَا', 'dünya']] as const).map(([a, t]) => (
            <li key={a}>
              <button type="button" data-say={a} aria-label={`${t}: dinle`} className="cat w-full px-3 py-2.5 rounded-2xl bg-s3 border border-line2 flex flex-col items-center gap-0.5 text-ink">
                <Raw html={tx.ar(a, 'text-[26px] leading-tight')} />
                <span className="text-sm text-mute2">{t}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ek-alistirmalar" className="gec flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 id="ek-alistirmalar" className="m-0 text-[28px] font-bold tracking-tight">Ek alıştırmalar</h2>
          <span className="text-[15px] text-mute2">Derslerin yanında kulağını, okumanı ve yazmanı geliştiren alıştırmalar.</span>
        </div>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {EXTRAS.map(([h, g, t, d]) => (
            <Link key={h} href={h} className="cat flex gap-4 p-5 rounded-2xl bg-s3 border border-line text-ink hover:text-ink">
              <span className="w-12 h-12 shrink-0 rounded-xl bg-chip border border-chipln text-acct flex items-center justify-center font-ar text-[20px]" aria-hidden="true">{g}</span>
              <span className="flex flex-col gap-1"><span className="font-bold">{t}</span><Raw className="text-sm text-mute2 leading-relaxed" html={tx.text(d)} /></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
