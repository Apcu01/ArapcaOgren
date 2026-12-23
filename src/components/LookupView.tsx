'use client';

/* Kelime bul: okunuştan (ketebe, afvan) ya da Arapça yazımdan kelimenin anlamını bulur.
   Önce derslerdeki kelimelerde esnek okunuş araması yapılır; bulunamazsa yapay zekâya sorulur. */
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LookupResult } from '@/lib/types';
import type { Meaning } from '@/lib/spelling-search';
import { isAr, normAr, normTr, searchKey, strip } from '@/lib/text';
import { LOOKUP_RE } from '@/lib/translit';
import { arabicSeq, hasConsonant, latinSeq, soundMatch, type Seq } from '@/lib/soundmatch';
import { useVoice } from '@/lib/use-voice';
import { loadSearch, searchPages, useSearchData } from '@/lib/site-search';
import { rootOf, spaced } from '@/lib/roots';
import { SayBtn, useApp, anonId } from './AppProvider';
import { I, Raw } from './icons';
import { CONTEXT_MAX, contextFit, contextTerms, rankByContext, type ContextTerms } from '@/lib/context';
import AddToList from './lists/AddToList';
import { NAV_GROUPS } from '@/lib/nav';

export type DictWord = { ar: string; tr: string; tl: string; en: string; topics: { id: string; name: string; tags?: string }[] };
type Card = { ar: string; tl: string; tr: string; en?: string; type?: string; root?: string; note?: string; example?: { ar: string; tr: string }; topics?: DictWord['topics']; slug?: string; fit?: boolean; near?: boolean };
type Source = 'lexicon' | 'ai' | 'cache';
type Ai = { status: 'idle' } | { status: 'loading' } | { status: 'login' } | { status: 'done'; data: LookupResult; source: Source; near: boolean } | { status: 'error'; msg: string };

const RECENT_KEY = 'arblearn:lookup-recent';
const EXAMPLES = ['ketebe', 'afvan', 'müderris', 'şukran', 'kitâb', 'كتب'];
const arKey = (s: string) => normAr(strip(s)).replace(/^ال/, '').replace(/\s+/g, ' ').trim();

/** Ders kelimesinin bağlama uygunluğu: geçtiği dersin adı ve etiketleri, anlamı */
const localFit = (t: ContextTerms | null, w: DictWord) => contextFit(t, [...w.topics.flatMap((x) => [x.name, x.tags]), w.tr, w.en], w.ar);

/** Ders kelimesinin harf dizileri: tamamı ve (geçmiş + şimdiki zaman gibi) parçaları; bir kez hesaplanır */
const seqCache = new WeakMap<DictWord, Seq[]>();
function seqsOf(w: DictWord) {
  let s = seqCache.get(w);
  if (!s) {
    const parts = w.ar.split(/[\s/،,]+/).filter(Boolean);
    s = [arabicSeq(w.ar), ...(parts.length > 1 ? parts.map(arabicSeq) : [])];
    seqCache.set(w, s);
  }
  return s;
}

/**
 * Derslerdeki kelimelerde arama: Arapça yazım, okunuş ya da Türkçe anlam.
 * Okunuşta yazılan harfler kelimede birebir bulunmalı; harekeler, cezm ve şedde esnek (soundmatch.ts)
 */
function searchLocal(words: DictWord[], q: string) {
  const s = q.trim();
  if (!s) return { sound: [] as DictWord[], meaning: [] as DictWord[], clean: true };
  if (isAr(s)) {
    const k = arKey(s);
    return { sound: words.filter((w) => arKey(w.ar) === k || arKey(w.ar).split(' ').includes(k)), meaning: [], clean: true };
  }
  const L = latinSeq(s);
  const scored: { w: DictWord; pen: number }[] = [];
  if (hasConsonant(L)) {
    for (const w of words) {
      let best = Infinity;
      seqsOf(w).forEach((seq, i) => {
        const m = soundMatch(L, seq);
        // Tamamına uyan, parçasına uyandan önce gelir
        if (m && !m.miss) best = Math.min(best, m.pen + (i ? 0.2 : 0));
      });
      if (best < Infinity) scored.push({ w, pen: best });
    }
  }
  // En temiz eşleşmeye yakın olanlar (cezm ya da şedde payı çok artmışsa ayıklanır)
  scored.sort((a, b) => a.pen - b.pen);
  const sound = scored.filter((x) => x.pen <= scored[0].pen + 0.12).map((x) => x.w);
  const sk = searchKey(s);
  const meaning = sk.length < 2 ? [] : words.filter((w) => !sound.includes(w) && w.tr.split(/[,/;()]+|\s+/).some((t) => searchKey(t) === sk));
  // clean: okunuş neredeyse birebir (ketebe). Değilse ses yalnızca andırıyordur (elma: lem) ve yazılan kelime Türkçe olabilir
  return { sound, meaning, clean: !!scored.length && scored[0].pen <= 0.03 };
}

/** slugs: Arapça yazım -> kelime sayfası adresi (/kelime/...) */
export default function LookupView({ words, slugs }: { words: DictWord[]; slugs: Record<string, string> }) {
  return <Lookup words={words} slugs={slugs} />;
}

/** Yapay zekâya sormak hesap ister (maliyetli tek adım bu); sözlük aramaları herkese açık */
function AiLoginCard() {
  // Girişten sonra aynı aramaya dönülür (kart yalnızca aramadan sonra, tarayıcıda çizilir)
  const back = '?next=' + encodeURIComponent(location.pathname + location.search);
  return (
    <div className="pop p-5 sm:p-6 rounded-[20px] bg-s3 border border-line3 flex flex-col sm:flex-row sm:items-center gap-4">
      <span className="w-12 h-12 shrink-0 rounded-xl bg-chip border border-chipln text-acct flex items-center justify-center"><Raw html={I.bulb(22)} /></span>
      <div className="flex-1 flex flex-col gap-1">
        <span className="font-bold text-ink">Yapay zekâya sormak için giriş yap</span>
        <span className="text-sm text-mute leading-relaxed">Ders kelimeleri ve sözlüğümüz herkese açık. Sözlükte olmayan kelimeleri yapay zekâ ile bulmak için ücretsiz bir hesap yeterli.</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href={'/giris' + back} className="h-11 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">Giriş yap</Link>
        <Link href={'/kayit' + back} className="h-11 px-5 rounded-xl border border-line3 bg-s2 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">Hesap aç</Link>
      </div>
    </div>
  );
}

function Lookup({ words, slugs }: { words: DictWord[]; slugs: Record<string, string> }) {
  const { metric, toast } = useApp();
  const [input, setInput] = useState('');
  const [q, setQ] = useState('');
  // "Bu kelime nerede geçiyor?" (isteğe bağlı): kutudaki metin ve son aramada kullanılan bağlam
  const [ctxInput, setCtxInput] = useState('');
  const [ctx, setCtx] = useState('');
  const [ctxMiss, setCtxMiss] = useState(false);
  const [ai, setAi] = useState<Ai>({ status: 'idle' });
  // Yerleşik sözlük sonucu ayrı tutulur: yapay zekâya da sorulunca ikisi birlikte görünür
  const [lex, setLex] = useState<{ data: LookupResult; near: boolean } | null>(null);
  // Yazılan kelime Türkçeyse Arapçası; hold: okunuş yalnızca andırıyorsa bu cevap gelmeden sonuç gösterilmez (yanlış kelime öne çıkmasın)
  const [meaning, setMeaning] = useState<Meaning | null>(null);
  const [hold, setHold] = useState(false);
  const [err, setErr] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const reqId = useRef(0);

  const terms = useMemo(() => contextTerms(ctx), [ctx]);
  const local = useMemo(() => {
    const r = searchLocal(words, q);
    if (!terms) return r;
    const rank = (list: DictWord[]) => rankByContext(list, (w) => localFit(terms, w));
    return { sound: rank(r.sound), meaning: rank(r.meaning), clean: r.clean };
  }, [words, q, terms]);
  const dictByAr = useMemo(() => {
    const m = new Map<string, DictWord>();
    for (const w of words) if (!m.has(arKey(w.ar))) m.set(arKey(w.ar), w);
    return m;
  }, [words]);

  useEffect(() => {
    try { const r = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); if (Array.isArray(r)) setRecent(r.slice(0, 8)); } catch { /* yok */ }
  }, []);

  const askAi = useCallback(async (text: string, forceAi = false, context = '') => {
    const id = ++reqId.current;
    setAi({ status: 'loading' });
    const r = await fetch('/api/lookup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: text, ai: forceAi || undefined, anonId: anonId(), ctx: context || undefined }) }).catch(() => null);
    if (id !== reqId.current) return;
    const j = (await r?.json().catch(() => null)) as (LookupResult & { source?: Source | 'meaning'; match?: string; error?: string; needLogin?: boolean; ctxMiss?: boolean; meaning?: Meaning | null }) | null;
    if (r?.status === 401 && j?.needLogin) { setAi({ status: 'login' }); return; }
    if (!r || !r.ok || !j) { setAi({ status: 'error', msg: j?.error || 'Bağlantı kurulamadı. İnternetini kontrol et.' }); return; }
    if (j.meaning) setMeaning(j.meaning);
    if (j.source === 'meaning') { setAi({ status: 'idle' }); return; }
    if (j.source === 'lexicon') { setLex({ data: { results: j.results || [], note: j.note }, near: j.match === 'near' }); setCtxMiss(!!j.ctxMiss); setAi({ status: 'idle' }); return; }
    setAi({ status: 'done', data: { results: j.results || [], note: j.note }, source: j.source || 'ai', near: false });
  }, []);

  const run = useCallback((text: string, context?: string) => {
    const s = text.trim().replace(/\s+/g, ' ');
    if (!s) return;
    if (!LOOKUP_RE.test(s)) { setErr('Yalnızca harf kullan (en fazla 40 karakter).'); return; }
    setErr('');
    setInput(s);
    setQ(s);
    const c = (context ?? ctxInput).replace(/\s+/g, ' ').trim().slice(0, CONTEXT_MAX);
    setCtx(c);
    setCtxMiss(false);
    try { history.replaceState(null, '', '?q=' + encodeURIComponent(s) + (c ? '&b=' + encodeURIComponent(c) : '')); } catch { /* yok */ }
    metric('lookup');
    setRecent((prev) => {
      const next = [s, ...prev.filter((x) => x !== s)].slice(0, 8);
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* yok */ }
      return next;
    });
    // Derslerde okunuşuyla bulunduysa yapay zekâya otomatik gidilmez (ücretsiz ve kesin sonuç)
    setLex(null);
    setMeaning(null);
    setHold(false);
    // Bağlam verildiyse ders kelimelerinden bağlama uyan yoksa sözlüğe ve yapay zekâya da bakılır
    const t = contextTerms(c);
    const { sound, clean } = searchLocal(words, s);
    const hit = t ? sound.find((w) => localFit(t, w) > 0) : sound[0];
    if (hit) {
      const id = ++reqId.current;
      setAi({ status: 'idle' });
      setHold(!clean);
      // Sayfada bulunan arama günlüğe bildirilir; cevapta, yazılan kelime Türkçeyse Arapçası gelir
      fetch('/api/lookup/log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ q: s, ar: hit.ar, tr: hit.tr, anonId: anonId(), ctx: c || undefined }), signal: AbortSignal.timeout(4000) })
        .then((r) => (r.ok ? r.json() : null)).catch(() => null)
        .then((j: { meaning?: Meaning | null } | null) => { if (id !== reqId.current) return; if (j?.meaning) setMeaning(j.meaning); setHold(false); });
    } else void askAi(s, false, c);
  }, [words, askAi, metric, ctxInput]);

  // Söyleyerek ara
  const voice = useVoice((said) => { setInput(said); run(said); }, toast);

  // Adres çubuğundaki ?q= ile gelindiyse hemen ara. Geliştirme modunda etkiler iki kez çalışır: ilk arama yalnızca bir kez yapılsın (ve bir kez sayılsın)
  const started = useRef(false);
  useEffect(() => {
    const u = new URLSearchParams(location.search);
    const initialQ = (u.get('q') || '').slice(0, 40);
    const initialB = (u.get('b') || '').slice(0, CONTEXT_MAX);
    if (initialB) setCtxInput(initialB);
    if (initialQ && !started.current) { started.current = true; run(initialQ, initialB); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const runRef = useRef(run);
  useEffect(() => { runRef.current = run; }, [run]);
  const clearCtx = useCallback(() => { setCtxInput(''); runRef.current(q, ''); }, [q]);

  // Sonuçlar yalnızca arama değişince yeniden çizilir: kutuya yazarken her tuşta bütün kartlar çizilmez (telefonda yazma gecikmesi)
  const results = useMemo(() => {
  if (!q) return null;
  if (hold) return <Searching text="Aranıyor" />;
  const markFit = (w: DictWord): Card => ({ ...w, root: '', slug: slugs[w.ar], fit: !!terms && localFit(terms, w) > 0 });
  const aiCards: Card[] = ai.status === 'done'
    ? ai.data.results.map((r) => ({ ...r, topics: dictByAr.get(arKey(r.ar))?.topics }))
    : [];
  const hasLocal = local.sound.length + local.meaning.length > 0;
  const lexAll: Card[] = (lex?.data.results || []).map((r) => ({ ...r, topics: dictByAr.get(arKey(r.ar))?.topics }));
  // Yazılan kelime Türkçeyse Arapçası: okunuş birebir uymuyorsa en üstte, uyuyorsa (kum: "kalk") altta. Aynı kelime iki kez gösterilmez
  const trTop = !local.sound.length || !local.clean;
  const inTr = new Set(meaning?.rows.map((r) => r[1]));
  const inSound = new Set(local.sound.map((w) => w.ar));
  const trRows = meaning?.rows.filter((r) => trTop || !inSound.has(r[1])) ?? [];
  const sounds = trTop ? local.sound.filter((w) => !inTr.has(w.ar)) : local.sound;
  // Yazılan kelime Türkçede birebir varsa yalnızca andıranlar gösterilmez: su için şu, okul için kul (söyle)
  const exactTr = !!meaning && !meaning.near;
  const others = local.meaning.filter((w) => !inTr.has(w.ar) && (!exactTr || w.tr.split(/[,/;()]+|\s+/).some((t) => normTr(t) === normTr(q))));
  const lexCards = trTop ? lexAll.filter((c) => !inTr.has(c.ar)) : lexAll;
  // Bağlama uyan ders kelimesi yoksa ders sonuçları, bağlama uyan sözlük ya da yapay zekâ sonucunun altına iner
  const localLast = !!terms && ![...local.sound, ...local.meaning].some((w) => localFit(terms, w) > 0)
    && (lexCards.some((c) => c.fit) || (ai.status === 'done' && aiCards.length > 0));
  const trGroup = trRows.length > 0 && (
    <Group title={meaning!.near ? 'Türkçe anlamı yakın olanlar' : `Türkçe “${q}” kelimesinin Arapçası`} sub={meaning!.near ? undefined : 'Türkçe anlamı bu olan kelimeler.'}>
      {trRows.map(([tr, ar, tl, href]) => <ResultCard key={href} c={{ ...(lexAll.find((c) => c.ar === ar) ?? { ar, tl, tr, topics: dictByAr.get(arKey(ar))?.topics }), slug: href.slice('/kelime/'.length) }} />)}
    </Group>
  );
  const localGroups = (
    <>
      {sounds.length > 0 && (
        <Group title="Derslerde geçiyor" sub={local.clean ? 'Okunuşu yazdığın gibi olan ders kelimeleri.' : 'Okunuşu yazdığını andıran ders kelimeleri.'}>
          {sounds.map((w) => <ResultCard key={w.ar + w.tr} c={markFit(w)} />)}
        </Group>
      )}
      {others.length > 0 && (
        <Group title="Türkçe anlamı eşleşenler" sub={`Anlamında "${q}" geçen ders kelimeleri.`}>
          {others.map((w) => <ResultCard key={w.ar + w.tr} c={markFit(w)} />)}
        </Group>
      )}
    </>
  );
  return (
        <div className="flex flex-col gap-6" aria-live="polite">
          {ctx && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-mute">Bağlam:</span>
              <span className="px-3 py-1 rounded-full bg-chip border border-chipln text-acct font-semibold" dir="auto">{ctx}</span>
              <button type="button" onClick={clearCtx} className="text-faint hover:text-ink text-xs font-semibold">Bağlamı kaldır</button>
            </div>
          )}
          {trTop && trGroup}
          {!localLast && localGroups}
          {!trTop && !localLast && trGroup}

          {lex && lexCards.length > 0 && !(lex.near && exactTr) && (
            <Group title={lex.near ? 'Bunu mu demek istedin?' : 'Sözlüğümüzden'} sub={lex.near ? 'Yazdığına tam uyan kelime yok; aynı harflerle yazılan, harekeleri farklı kelimeler.' : 'Kontrol edilmiş sözlüğümüzde bulundu.'}>
              {lexCards.map((c) => <ResultCard key={c.ar + c.tr} c={{ ...c, slug: slugs[c.ar] }} />)}
            </Group>
          )}
          {ai.status === 'idle' && (hasLocal || lex || trRows.length > 0) && (
            <div className={`flex flex-wrap items-center gap-3 p-4 rounded-2xl border border-dashed ${ctxMiss ? 'border-acc' : 'border-line3'}`}>
              <span className="text-sm text-mute flex-1 min-w-[220px]">{ctxMiss
                ? 'Bulunan sonuçlar verdiğin bağlamla eşleşmedi. Yapay zekâ, kelimeyi bu bağlama göre arayabilir.'
                : 'Aradığın bu değil mi? Yapay zekâ başka anlamları ve örnek cümleleri de bulabilir.'}</span>
              <button type="button" onClick={() => askAi(q, true, ctx)} className="h-10 px-4 rounded-xl bg-s2 border border-line3 text-soft font-semibold hover:border-lineh hover:text-ink inline-flex items-center gap-2"><Raw html={I.bulb(16)} /> Yapay zekâya sor</button>
            </div>
          )}

          {ai.status === 'loading' && <Searching text="Aranıyor, birkaç saniye sürebilir" />}
          {ai.status === 'login' && <AiLoginCard />}
          {ai.status === 'error' && <p role="alert" className="m-0 px-4 py-3 rounded-xl bg-badbg border border-badln text-bad">{ai.msg}</p>}
          {ai.status === 'done' && (
            <Group title="Yapay zekâ sonucu" sub={[ctx ? 'Verdiğin bağlam dikkate alındı.' : '', ai.source === 'cache' ? 'Bu kelime daha önce de arandı.' : ''].filter(Boolean).join(' ') || undefined}>
              {aiCards.map((c) => <ResultCard key={c.ar + c.tr} c={{ ...c, slug: slugs[c.ar] }} />)}
              {!aiCards.length && <p className="m-0 p-6 rounded-2xl bg-s1 border border-line text-mute">Bu yazıma uyan bir kelime bulunamadı. Farklı bir yazımla dene (örneğin harekeleri değiştirerek).</p>}
              {ai.data.note && <p className="m-0 flex gap-2 text-[15px] text-prose leading-relaxed"><span className="text-acct shrink-0 mt-0.5"><Raw html={I.bulb(17)} /></span>{ai.data.note}</p>}
              <p className="m-0 text-xs text-faint">Yapay zekâ ile bulundu; nadiren hatalı olabilir. Derslerde geçen kelimeler işaretlidir.</p>
            </Group>
          )}
          {localLast && localGroups}
          {!trTop && localLast && trGroup}
        </div>
  );
  }, [q, ctx, ctxMiss, terms, local, lex, ai, meaning, hold, slugs, dictByAr, askAi, clearCtx]);

  // Arama yapılınca telefonda açıklamalar çekilir: sonuç ekranın dibinde kalmasın
  const tuck = q ? 'max-sm:hidden' : '';
  return (
    <div className={`max-w-[900px] mx-auto px-4 sm:px-6 pb-20 flex flex-col gap-7 ${q ? 'pt-6 sm:pt-10' : 'pt-10'}`}>
      <div className="flex flex-col gap-3">
        <h1 className={`m-0 sm:text-[44px] font-bold tracking-tight leading-tight ${q ? 'text-2xl' : 'text-[36px]'}`}>Arapça kelime bul</h1>
<p className={`m-0 text-mute text-[17px] max-w-[680px] leading-relaxed ${tuck}`}>Kelimeyi Türkçesiyle (<i>elma</i>), duyduğun gibi (<i>ketebe</i>, <i>afvan</i>) ya da Arapça harflerle yaz. Harekeyi yanlış yazsan da bulur.</p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); run(input); }} className="flex flex-col gap-3">
        <div className="flex gap-2">
          <label className="flex-1 min-w-0 flex items-center gap-3 px-4 sm:px-[18px] h-[58px] rounded-[14px] bg-s2 border border-line2 text-faint focus-within:border-lineh">
            <Raw html={I.search()} /><span className="sr-only">Kelime</span>
            <input ref={inputRef} data-search value={input} onChange={(e) => setInput(e.target.value)} maxLength={40} autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="search"
              placeholder="elma, ketebe, كتب" className="flex-1 min-w-0 bg-transparent border-0 outline-hidden text-ink font-semibold text-lg placeholder:text-faint placeholder:font-medium" />
            {voice.can && (
              <button type="button" onClick={voice.toggle} aria-label={voice.listening ? 'Dinleniyor, durdurmak için dokun' : 'Söyleyerek ara'} title="Söyleyerek ara"
                className={`w-10 h-10 -mr-2 shrink-0 rounded-full inline-flex items-center justify-center ${voice.listening ? 'bg-bad text-onacc animate-pulse' : 'text-acct hover:bg-chip'}`}>
                <Raw html={I.mic(20)} />
              </button>
            )}
          </label>
          <button type="submit" disabled={ai.status === 'loading'} className="h-[58px] shrink-0 px-5 sm:px-6 rounded-[14px] bg-acc text-onacc font-bold disabled:opacity-60">Bul</button>
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-soft">Bu kelime nerede geçiyor? <span className="font-normal text-faint">(isteğe bağlı)</span></span>
          <input value={ctxInput} onChange={(e) => setCtxInput(e.target.value)} maxLength={CONTEXT_MAX} autoComplete="off" dir="auto" enterKeyHint="search"
            placeholder="Örneğin: teknoloji ünitesi, hastanede, lokantada ya da geçtiği cümle"
            className="h-12 px-4 rounded-xl bg-s2 border border-line2 text-ink outline-hidden focus:border-lineh placeholder:text-faint" />
          <span className={`text-xs text-faint ${tuck}`}>Yazarsan o konuya uyan anlam öne çıkar; kelimenin geçtiği cümleyi Arapça da yapıştırabilirsin.</span>
        </label>
        {err && <p role="alert" className="m-0 text-sm text-bad">{err}</p>}
        <div className={`flex flex-wrap items-center gap-2 text-sm ${tuck}`}>
          <span className="text-faint">{recent.length ? 'Son aramaların:' : 'Dene:'}</span>
          {(recent.length ? recent : EXAMPLES).map((x) => (
            <button key={x} type="button" onClick={() => run(x)} className="px-3 h-8 rounded-full bg-s2 border border-line2 text-soft font-semibold hover:border-lineh hover:text-ink" dir="auto">{x}</button>
          ))}
        </div>
      </form>

      {results}
      {q && <Pages q={q} />}
      {!q && (
        <nav aria-label="Kelime sayfaları" className="grid sm:grid-cols-2 gap-x-10">
          {NAV_GROUPS.find((g) => g.id === 'words')!.links.filter((l) => l.href !== '/kelime-bul').map((l) => (
            <Link key={l.href} href={l.href} prefetch={false} className="min-h-[68px] py-2.5 flex items-center gap-4 border-t border-line2 text-ink hover:text-acct">
              <span className="flex-1 min-w-0 flex flex-col"><span className="font-bold">{l.label}</span><span className="text-[15px] text-mute">{l.desc}</span></span>
              <span className="text-mute2"><Raw html={I.arrow(17)} /></span>
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}

/** Aranan sözcükle ilgili dersler, rehber yazıları ve listeler ("saat", "zamir") */
function Pages({ q }: { q: string }) {
  const data = useSearchData();
  useEffect(() => { loadSearch(); }, []);
  const list = useMemo(() => (data ? searchPages(data.pages, q, 5) : []), [data, q]);
  if (!list.length) return null;
  return (
    <Group title="İlgili sayfalar">
      <ul className="m-0 p-0 list-none">
        {list.map(([title, kind, href]) => (
          <li key={href} className="border-t border-line2">
            <Link href={href} prefetch={false} className="min-h-14 py-2 flex items-center gap-4 text-ink hover:text-acct"><span className="flex-1 font-bold">{title}</span><span className="text-sm text-mute">{kind}</span></Link>
          </li>
        ))}
      </ul>
    </Group>
  );
}

function Searching({ text }: { text: string }) {
  return (
    <div className="p-6 rounded-2xl bg-s1 border border-line flex items-center gap-3 text-mute" role="status">
      <span className="w-4 h-4 rounded-full border-2 border-acc border-t-transparent animate-spin" aria-hidden="true" /> {text}
    </div>
  );
}

function Group({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <h2 className="m-0 text-lg font-bold">{title}</h2>
        {sub && <span className="text-sm text-mute2">{sub}</span>}
      </div>
      {children}
    </section>
  );
}

function ResultCard({ c }: { c: Card }) {
  const { tx } = useApp();
  const known = rootOf(c.ar);
  const rootLetters = known ? spaced(known.letters) : c.root || '';
  return (
    <article className="pop p-5 sm:p-6 rounded-[20px] bg-s3 border border-line flex flex-col gap-4">
      <div className="flex flex-wrap items-start gap-4 justify-between">
        <div className="flex flex-col gap-1 min-w-0">
          {(c.fit || c.near) && (
            <span className="flex flex-wrap gap-1.5">
              {c.fit && <span className="px-2 py-0.5 rounded-full bg-okbg border border-okln text-okt text-[11px] font-bold">Bağlama uygun</span>}
              {c.near && <span className="px-2 py-0.5 rounded-full bg-s5 border border-line2 text-soft text-[11px] font-bold">Harfleri aynı, harekesi farklı</span>}
            </span>
          )}
          <span className="text-[22px] font-bold text-ink leading-snug">{c.tr}</span>
          <span className="text-sm text-mute2">
            <span className="tl">{c.tl}</span>{c.type && <>{c.tl ? ' · ' : ''}{c.type}</>}{c.en && <span className="en"> · EN: {c.en}</span>}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Raw html={tx.ar(c.ar, 'text-[40px] leading-tight text-ink')} />
          <SayBtn text={c.ar} name={c.tr} cls="w-11 h-11" />
        </div>
      </div>
      {c.note && <p className="m-0 flex gap-2 text-[15px] text-prose leading-relaxed"><span className="text-acct shrink-0 mt-0.5"><Raw html={I.bulb(16)} /></span><Raw html={tx.text(c.note)} /></p>}
      {c.example?.ar && (
        <div className="flex items-center gap-3 flex-wrap p-3 rounded-xl bg-s1 border border-line">
          <SayBtn text={c.example.ar} name={c.example.tr} cls="w-9 h-9" size={16} />
          <Raw html={tx.ar(c.example.ar, 'text-[22px] text-ink')} />
          <span className="text-[15px] text-soft">{c.example.tr}</span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {rootLetters && (
          <span className="px-2.5 py-1 rounded-full bg-chip border border-chipln text-acct font-semibold inline-flex items-center gap-1.5">
            Kök <span lang="ar" dir="rtl" className="font-ar text-[14px]">{rootLetters}</span>{known && <span className="text-soft font-normal">· {known.meaning}</span>}
          </span>
        )}
        {known && known.tr.length > 0 && <span className="text-mute2">Türkçede: {known.tr.slice(0, 5).join(', ')}</span>}
        <AddToList word={c} />
        {c.slug && <Link href={`/kelime/${c.slug}`} className="px-2.5 py-1 rounded-full bg-s2 border border-line3 text-soft text-xs font-semibold hover:text-ink hover:border-lineh">Kelime sayfası</Link>}
        {c.topics?.map((t) => <Link key={t.id} href={`/konu/${t.id}`} className="px-2.5 py-1 rounded-full bg-chip border border-chipln text-acct text-xs font-semibold hover:text-ink">Derste: {t.name}</Link>)}
      </div>
    </article>
  );
}
