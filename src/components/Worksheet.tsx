'use client';

import { useState } from 'react';
import { strip } from '@/lib/text';
import { PACK, packOf, pickWords, seeded, seedOf, SHEET_KINDS, type SheetKind, type SheetWord } from '@/lib/worksheet';
import QrCode from './live/QrCode';

const MATCH_SIZE = 10;

function Paper({ title, sub, children, answers, plain }: { title: string; sub: string; children: React.ReactNode; answers?: boolean; plain?: boolean }) {
  return (
    <article className="sheet">
      <header className="sheet-head">
        <div><h2>{title}</h2><p>{sub}</p></div>
        {answers ? <strong>Cevap anahtarı</strong> : !plain && <p className="sheet-name"><span>Adı soyadı:</span><span>Sınıfı:</span><span>Tarih:</span></p>}
      </header>
      {children}
      <footer className="sheet-foot">arapcaogren.com · ücretsiz Arapça dersleri</footer>
    </article>
  );
}

function Body({ kind, words, seed, answers, show }: { kind: SheetKind; words: SheetWord[]; seed: number; answers?: boolean; show: (s: string) => string }) {
  const ar = (s: string, cls = '') => <span className={`sheet-ar ${cls}`} lang="ar" dir="rtl">{show(s)}</span>;
  if (kind === 'liste') {
    return (
      <table className="sheet-table">
        <thead><tr><th>#</th><th>Türkçe</th><th>Okunuşu</th><th className="r">Arapça</th></tr></thead>
        <tbody>{words.map((w, i) => <tr key={i}><td>{i + 1}</td><td>{w.tr}</td><td>{w.tl}</td><td className="r">{ar(w.ar)}</td></tr>)}</tbody>
      </table>
    );
  }
  if (kind === 'anlam' || kind === 'arapca') {
    return (
      <ol className="sheet-lines">
        {words.map((w, i) => (
          <li key={i}>
            <span className="n">{i + 1}.</span>
            {kind === 'anlam' ? <><span className="line">{answers && w.tr}</span>{ar(w.ar)}</> : <><span className="tr">{w.tr}</span><span className="line r">{answers && ar(w.ar)}</span></>}
          </li>
        ))}
      </ol>
    );
  }
  if (kind === 'eslestir') {
    const groups: SheetWord[][] = [];
    for (let i = 0; i < words.length; i += MATCH_SIZE) groups.push(words.slice(i, i + MATCH_SIZE));
    return (
      <>{groups.map((g, k) => {
        const right = seeded(g, seed + k + 7);
        return (
          <div key={k} className="sheet-match">
            <ol>{g.map((w, i) => <li key={i}><span className="n">{i + 1}.</span><span className="tr">{w.tr}</span>{answers ? <b>{String.fromCharCode(97 + right.indexOf(w))}</b> : <i />}</li>)}</ol>
            <ol>{right.map((w, i) => <li key={i}><i /><span className="n">{String.fromCharCode(97 + i)}.</span>{ar(w.ar)}</li>)}</ol>
          </div>
        );
      })}</>
    );
  }
  if (kind === 'cizgi') {
    return <ul className="sheet-trace">{words.map((w, i) => <li key={i}><span className="tr">{w.tr} <em>({w.tl})</em></span><div dir="rtl">{ar(w.ar)}{ar(w.ar, 'pale')}{w.ar.length < 14 && ar(w.ar, 'pale')}</div></li>)}</ul>;
  }
  return <ul className="sheet-cards">{words.map((w, i) => <li key={i}><div>{ar(w.ar)}</div><div><strong>{w.tr}</strong><span>{w.tl}</span></div></li>)}</ul>;
}

/** Ünite takımı: tek dosyada kelime listesi, dört alıştırma ve tek sayfalık cevap anahtarı */
function Pack({ title, groups, words, seed, answers, show, audio }: { title: string; groups: [string, SheetWord[]][]; words: SheetWord[]; seed: number; answers: boolean; show: (s: string) => string; audio: { url: string; label: string } }) {
  const p = packOf(words, seed);
  const ar = (s: string) => <span className="sheet-ar" lang="ar" dir="rtl">{show(s)}</span>;
  // Eşleştirmenin cevabı: Body'nin sağ sütunu aynı tohumla karıştırılır
  const pairs = Array.from({ length: Math.ceil(p.match.length / MATCH_SIZE) }, (_, k) => {
    const g = p.match.slice(k * MATCH_SIZE, (k + 1) * MATCH_SIZE), right = seeded(g, seed + k + 7);
    return g.map((w, i) => `${i + 1}${String.fromCharCode(97 + right.indexOf(w))}`).join('  ');
  });
  return (
    <>
      <Paper title={title} sub="Ünitenin kelimeleri" plain>
        <div className="sheet-words">
          {groups.map(([g, ws]) => (
            <section key={g}><h3>{g}</h3><ul>{ws.map((w) => <li key={w.ar}><span><strong>{w.tr}</strong><em>{w.tl}</em></span>{ar(w.ar)}</li>)}</ul></section>
          ))}
        </div>
        <div className="sheet-qr"><span className="qr"><QrCode text={audio.url} size={92} label="Kelimeleri dinleme sayfasının karekodu" /></span><p><strong>Kelimeleri dinle.</strong> Karekodu telefonla okut: her kelimenin okunuşu ve sesi, kartlar ve oyunlar. <span>{audio.label}</span></p></div>
      </Paper>
      <Paper title={title} sub="Eşleştir: kelimeyi anlamıyla birleştir"><Body kind="eslestir" words={p.match} seed={seed} show={show} /></Paper>
      <Paper title={title} sub="Türkçe anlamını yaz"><Body kind="anlam" words={p.mean} seed={seed} show={show} /></Paper>
      <Paper title={title} sub="Arapçasını yaz"><Body kind="arapca" words={p.write} seed={seed} show={show} /></Paper>
      <Paper title={title} sub="Üstünden git, sonra yanına kendin yaz"><Body kind="cizgi" words={p.trace} seed={seed} show={show} /></Paper>
      {answers && (
        <Paper title={title} sub="Bütün alıştırmalar" answers>
          <div className="sheet-key">
            <h3>Eşleştir</h3>
            {pairs.map((x, i) => <p key={i}>{i + 1}. bölüm: {x}</p>)}
            <h3>Türkçe anlamını yaz</h3>
            <ol>{p.mean.map((w, i) => <li key={i}>{w.tr}</li>)}</ol>
            <h3>Arapçasını yaz</h3>
            <ol>{p.write.map((w, i) => <li key={i}>{ar(w.ar)}</li>)}</ol>
          </div>
        </Paper>
      )}
    </>
  );
}

/** Hazır listeden çalışma kâğıdı: tür ve kelime sayısı seçilir, tarayıcının yazdırma penceresiyle basılır ya da PDF kaydedilir.
    groups verilirse (okul ünitesi) ilk tür ünite takımıdır */
export default function Worksheet({ title, words, groups, audio }: { title: string; words: SheetWord[]; groups?: [string, SheetWord[]][]; audio?: { url: string; label: string } }) {
  const kinds = groups && audio ? [PACK, ...SHEET_KINDS] : SHEET_KINDS;
  const [kind, setKind] = useState<SheetKind | 'takim'>(groups && audio ? 'takim' : 'anlam');
  const pack = kind === 'takim';
  const [count, setCount] = useState(20);
  const [seed, setSeed] = useState(() => (groups ? seedOf(title) : 1));
  const [vowels, setVowels] = useState(true);
  const [key, setKey] = useState(true);
  const list = pickWords(words, count, seed, kind === 'eslestir');
  const k = kinds.find((x) => x.id === kind)!;
  const show = (s: string) => (vowels ? s : strip(s));
  const hasKey = pack || kind === 'anlam' || kind === 'arapca' || kind === 'eslestir';
  const btn = 'h-11 px-4 rounded-xl border font-semibold inline-flex items-center gap-2';
  const counts = [10, 20, 30].filter((n) => n < words.length);
  return (
    <div className="flex flex-col gap-6">
      <div className="no-print flex flex-col gap-5 p-5 rounded-[20px] bg-s1 border border-line">
        <fieldset className="m-0 p-0 border-0 flex flex-col gap-2">
          <legend className="p-0 mb-2 text-sm font-bold text-lab">Kâğıt türü</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Kâğıt türü">
            {kinds.map((x) => <button key={x.id} type="button" role="radio" aria-checked={kind === x.id} onClick={() => setKind(x.id)} className={`${btn} ${kind === x.id ? 'bg-acc border-acc text-onacc' : 'bg-s2 border-line3 text-soft hover:text-ink hover:border-lineh'}`}>{x.label}</button>)}
          </div>
          <p className="m-0 text-sm text-mute">{k.desc}</p>
        </fieldset>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {!pack && <label className="flex items-center gap-2 text-soft font-semibold">Kelime sayısı
            <select value={count} onChange={(e) => setCount(+e.target.value)} className="h-11 px-3 rounded-xl bg-s2 border border-line3 text-ink">
              {counts.map((n) => <option key={n} value={n}>{n}</option>)}<option value={counts.includes(count) ? 0 : count}>Hepsi ({words.length})</option>
            </select>
          </label>}
          <label className="flex items-center gap-2 min-h-11 text-soft font-semibold cursor-pointer"><input type="checkbox" checked={vowels} onChange={(e) => setVowels(e.target.checked)} className="w-5 h-5 accent-acc" />Harekeli yaz</label>
          {hasKey && <label className="flex items-center gap-2 min-h-11 text-soft font-semibold cursor-pointer"><input type="checkbox" checked={key} onChange={(e) => setKey(e.target.checked)} className="w-5 h-5 accent-acc" />Cevap anahtarı ekle</label>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => window.print()} className={`${btn} bg-acc border-acc text-onacc`}>Yazdır ya da PDF kaydet</button>
          <button type="button" onClick={() => setSeed((s) => s + 1)} className={`${btn} bg-s2 border-line3 text-soft hover:text-ink hover:border-lineh`}>Kelimeleri karıştır</button>
        </div>
        <p className="m-0 text-sm text-mute2">PDF için açılan pencerede yazıcı olarak “PDF olarak kaydet”i seç.</p>
      </div>
      <div className="sheets">
        {pack
          ? <Pack title={title} groups={groups!} words={words} seed={seed} answers={key} show={show} audio={audio!} />
          : <>
              <Paper title={title} sub={k.label}><Body kind={kind} words={list} seed={seed} show={show} /></Paper>
              {hasKey && key && <Paper title={title} sub={k.label} answers><Body kind={kind} words={list} seed={seed} answers show={show} /></Paper>}
            </>}
      </div>
    </div>
  );
}

export type SheetLetter = { ch: string; name: string; forms: [string, string][] };

/** Harf yazma föyü: her harfin dört biçimi, üstünden gitmek için silik örnekler ve boş satır */
export function LetterSheet({ letters }: { letters: SheetLetter[] }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="no-print flex flex-col gap-2 p-5 rounded-[20px] bg-s1 border border-line">
        <button type="button" onClick={() => window.print()} className="self-start h-11 px-4 rounded-xl border font-semibold bg-acc border-acc text-onacc">Yazdır ya da PDF kaydet</button>
        <p className="m-0 text-sm text-mute2">28 harf, sayfa başına dört harf. Yalnızca birkaç harf için yazdırma penceresinde sayfa aralığı seç.</p>
      </div>
      <div className="sheets">
        {Array.from({ length: Math.ceil(letters.length / 4) }, (_, p) => (
          <Paper key={p} title="Arap harfleri" sub={`Yazma föyü ${p + 1}`}>
            <ul className="sheet-letters">
              {letters.slice(p * 4, p * 4 + 4).map((l) => (
                <li key={l.ch}>
                  <div className="big"><span className="sheet-ar" lang="ar">{l.ch}</span><strong>{l.name}</strong></div>
                  <div className="rows" dir="rtl">
                    {l.forms.map(([label, f]) => <p key={label}><small>{label}</small><span className="sheet-ar" lang="ar">{f}</span>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="sheet-ar pale" lang="ar">{f}</span>)}</p>)}
                  </div>
                </li>
              ))}
            </ul>
          </Paper>
        ))}
      </div>
    </div>
  );
}
