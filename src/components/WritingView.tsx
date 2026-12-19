'use client';

/* Yazı atölyesi: sınav gibi bir konuda Arapça yazı yazma, yazım denetimi (karışan harfler), karışıklık profili,
   "Doğru harfi seç" alıştırması ve yapay zekâ değerlendirmesi. */
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Question } from '@/lib/types';
import type { ActView } from '@/lib/text';
import { shuffle } from '@/lib/text';
import { bare, countWords, groupById, pairGroup, pairText, SPELL_GROUPS, tokenize, type CheckStatus, type SpellGroupId, type VWord } from '@/lib/spelling';
import { yazimGen, YAZIM_TOPIC, type DrillItem } from '@/lib/spelling-drill';
import { WRITING_MAX, WRITING_TIMES, WRITING_TOPIC_MAX, WRITING_TOPICS, writingTopic } from '@/lib/writing-topics';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';
import ArKeyboard from './ArKeyboard';
import Player, { usePreloadPlayer } from './LazyPlayer';
import type { PTopic } from './Player';

/* ---------- Sunucudan gelen biçimler ---------- */
type Edit = { op: 'sub' | 'ins' | 'del'; at: number; typed: string; right: string; g: SpellGroupId };
type Fix = { fixed: string; word: VWord; edits: Edit[]; why: string[]; hints: string[]; pairs: string[] };
type Tok = { start: number; end: number; text: string; status: CheckStatus; fix?: Fix; alts?: { fixed: string; word: VWord }[] };
type Checked = { text: string; tokens: Tok[]; words: number; errors: number; unknown: number };
type Review = {
  score: number; level: string; summary: string; strengths: string[]; tips: string[]; improved: string;
  corrections: { wrong: string; right: string; why: string; type: 'yazim' | 'dilbilgisi' | 'kelime' | 'noktalama' }[];
};
type Profile = Record<string, number>;

const DRAFT_KEY = 'arblearn:yazi';
const PROFILE_KEY = 'arblearn:yazim-profil';
const TYPE_TR: Record<Review['corrections'][number]['type'], string> = { yazim: 'Yazım', dilbilgisi: 'Dilbilgisi', kelime: 'Kelime', noktalama: 'Noktalama' };
const TARGETS = [0, 40, 60, 80, 120];

const readJSON = <T,>(k: string, d: T): T => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v ?? d; } catch { return d; } };
const writeJSON = (k: string, v: unknown) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* yok */ } };
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
/** Yapay zekâ metni: içindeki {{...}} işaretleri yok sayılır, HTML kaçışlı gösterilir */
const plain = (s: string) => s.replace(/\{\{|\}\}/g, '');
const merge = (a: Profile, b: Profile) => { const o = { ...a }; for (const [k, n] of Object.entries(b)) o[k] = (o[k] || 0) + n; return o; };

async function postJSON<T>(url: string, body: unknown): Promise<{ ok: boolean; status: number; data: T & { error?: string; needLogin?: boolean } }> {
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return { ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) };
  } catch { return { ok: false, status: 0, data: { error: 'Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.' } as T & { error: string } }; }
}

/** Hatalarım'a eklenen soru: doğru yazılışı seç */
function mistakeQ(t: Tok): Question | null {
  const f = t.fix;
  if (!f) return null;
  const typed = bare(t.text);
  const options = [...new Set([f.fixed, typed, ...(t.alts || []).map((a) => a.fixed)])];
  if (options.length < 2) return null;
  return {
    t: 'mc', q: 'Doğru yazılışı hangisi?' + (f.word.tr ? ` (${f.word.tr})` : ''), options: shuffle(options), a: f.fixed,
    why: f.why.join(' ') + (f.word.ar && f.word.tr ? ` {{${f.word.ar}}} "${f.word.tr}".` : ''), g: 'yazim-' + (f.edits[0]?.g || 'ayn')
  };
}

export default function WritingView() {
  usePreloadPlayer();
  const { tx, user, session, toast, metric, addMistakes, speak } = useApp();

  /* ---------- Konu, metin, süre ---------- */
  const [topicId, setTopicId] = useState<string>(WRITING_TOPICS[0].id);
  const [custom, setCustom] = useState('');
  const [text, setText] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [mins, setMins] = useState(0);
  const [target, setTarget] = useState(0);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [left, setLeft] = useState(0);
  const [locked, setLocked] = useState(false);
  const [kb, setKb] = useState(false);
  const [tab, setTab] = useState<'yaz' | 'harfler'>('yaz');
  const area = useRef<HTMLTextAreaElement>(null);
  const preset = topicId === 'kendi' ? undefined : writingTopic(topicId);
  const topicTitle = preset ? preset.title : custom.trim();
  const words = useMemo(() => countWords(text), [text]);

  // Taslak: tarayıcıda saklanır, sayfa yenilenince kaybolmaz
  useEffect(() => {
    const d = readJSON<{ topicId?: string; custom?: string; text?: string; mins?: number; target?: number } | null>(DRAFT_KEY, null);
    if (d) {
      if (d.topicId && (d.topicId === 'kendi' || writingTopic(d.topicId))) setTopicId(d.topicId);
      setCustom(String(d.custom || '').slice(0, WRITING_TOPIC_MAX));
      setText(String(d.text || '').slice(0, WRITING_MAX));
      if (WRITING_TIMES.includes(Number(d.mins))) setMins(Number(d.mins));
      if (TARGETS.includes(Number(d.target))) setTarget(Number(d.target));
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => writeJSON(DRAFT_KEY, { topicId, custom, text, mins, target }), 400);
    return () => clearTimeout(t);
  }, [loaded, topicId, custom, text, mins, target]);

  /* ---------- Kelime bankası ---------- */
  const [bankOpen, setBankOpen] = useState(true);
  const [bankAll, setBankAll] = useState(false);
  const [bank, setBank] = useState<{ ar: string; tr: string }[] | null>(null);
  const [bankBusy, setBankBusy] = useState(false);
  const loadBank = useCallback(async (id: string, txt: string) => {
    if (id === 'kendi' && txt.trim().length < 3) { setBank([]); return; }
    setBankBusy(true);
    const r = await postJSON<{ words: { ar: string; tr: string }[] }>('/api/yazma/kelimeler', id === 'kendi' ? { text: txt.trim() } : { id });
    setBankBusy(false);
    setBank(r.ok ? r.data.words || [] : []);
  }, []);
  useEffect(() => {
    if (!loaded || !bankOpen) return;
    const t = setTimeout(() => loadBank(topicId, custom), topicId === 'kendi' ? 700 : 0);
    return () => clearTimeout(t);
  }, [loaded, bankOpen, topicId, custom, loadBank]);

  /* ---------- Yazma alanı ---------- */
  const insert = (s: string) => {
    if (locked) return;
    const el = area.current;
    const st = el?.selectionStart ?? text.length, en = el?.selectionEnd ?? text.length;
    const v = (text.slice(0, st) + s + text.slice(en)).slice(0, WRITING_MAX);
    setText(v);
    requestAnimationFrame(() => { if (el) { el.focus(); el.setSelectionRange(st + s.length, st + s.length); } });
  };
  const back = () => {
    if (locked) return;
    const el = area.current;
    const st = el?.selectionStart ?? text.length, en = el?.selectionEnd ?? text.length;
    const from = st === en ? Math.max(0, st - 1) : st;
    setText(text.slice(0, from) + text.slice(en));
    requestAnimationFrame(() => { if (el) { el.focus(); el.setSelectionRange(from, from); } });
  };
  const addWord = (ar: string) => {
    const w = bare(ar);
    const el = area.current;
    const st = el?.selectionStart ?? text.length;
    const before = text.slice(0, st);
    insert((before && !/\s$/.test(before) ? ' ' : '') + w + ' ');
  };

  /* ---------- Süre ---------- */
  const startTimer = () => { setEndsAt(Date.now() + mins * 60_000); setLocked(false); area.current?.focus(); };
  useEffect(() => {
    if (!endsAt) return;
    const tick = () => {
      const l = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(l);
      if (l <= 0) { setEndsAt(null); setLocked(true); toast('Süre doldu. Yazın kilitlendi; şimdi kontrol edebilirsin.'); }
    };
    tick();
    const t = setInterval(tick, 500);
    return () => clearInterval(t);
  }, [endsAt, toast]);

  /* ---------- Karışıklık profili ---------- */
  const [profile, setProfile] = useState<Profile>({});
  useEffect(() => {
    if (session !== 'ready') return;
    const local = readJSON<Profile>(PROFILE_KEY, {});
    if (!user) { setProfile(local); return; }
    let live = true;
    (async () => {
      // Misafirken biriken profil hesaba aktarılır
      if (Object.keys(local).length) {
        const r = await postJSON<{ profile: Profile }>('/api/yazma/profil', { action: 'add', add: local });
        if (r.ok) { writeJSON(PROFILE_KEY, null); if (live) setProfile(r.data.profile); return; }
      }
      const r = await fetch('/api/yazma/profil').then((x) => (x.ok ? x.json() : null)).catch(() => null) as { profile?: Profile } | null;
      if (live && r?.profile) setProfile(r.profile);
    })();
    return () => { live = false; };
  }, [user, session]);
  const counted = useRef(new Set<string>());
  /** Hatalı kelimeleri profile ve Hatalarım'a işler (aynı kelime bir kez) */
  const record = useCallback((toks: Tok[]) => {
    const add: Profile = {};
    const qs: Question[] = [];
    for (const t of toks) {
      const k = bare(t.text);
      if (!t.fix || counted.current.has(k)) continue;
      counted.current.add(k);
      for (const p of t.fix.pairs) add[p] = (add[p] || 0) + 1;
      const q = mistakeQ(t);
      if (q) qs.push(q);
    }
    if (qs.length) addMistakes(YAZIM_TOPIC, qs);
    if (!Object.keys(add).length) return;
    setProfile((p) => merge(p, add));
    if (user) postJSON('/api/yazma/profil', { action: 'add', add });
    else writeJSON(PROFILE_KEY, merge(readJSON<Profile>(PROFILE_KEY, {}), add));
  }, [user, addMistakes]);
  const resetProfile = async () => {
    if (!confirm('Karışan harfler listen sıfırlansın mı?')) return;
    setProfile({});
    if (user) await postJSON('/api/yazma/profil', { action: 'clear' }); else writeJSON(PROFILE_KEY, null);
  };

  /* ---------- Yazım denetimi ---------- */
  const [checked, setChecked] = useState<Checked | null>(null);
  const [busy, setBusy] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const stale = !!checked && checked.text !== text;
  const check = async (src = text) => {
    if (!src.trim()) { toast('Önce bir şeyler yaz.'); return; }
    if (!countWords(src)) { toast('Yazında Arapça kelime yok. Arapça klavyeyi açabilirsin.'); return; }
    setBusy(true);
    const r = await postJSON<Omit<Checked, 'text'>>('/api/yazma/kontrol', { text: src });
    setBusy(false);
    if (!r.ok) { toast(r.data.error || 'Kontrol edilemedi.'); return; }
    setChecked({ ...r.data, text: src });
    setSel(null);
    metric('writing_check');
    record(r.data.tokens.filter((t) => t.status === 'error'));
    requestAnimationFrame(() => document.getElementById('yazim-sonuc')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  /** Düzeltmeleri metne uygular: kontrol edilen metin değişmediyse yerlerinden, değiştiyse aynı yazılan kelimelerin hepsine */
  const applyFixes = (list: Tok[]) => {
    if (locked) { toast('Süre doldu; yazın kilitli. Yeni yazıya başlayabilirsin.'); return; }
    const by = new Map(list.filter((t) => t.fix).map((t) => [t.text, t.fix!.fixed]));
    if (!by.size) return;
    const toks = tokenize(text).filter((t) => by.has(t.text)).sort((a, b) => b.start - a.start);
    let v = text;
    for (const t of toks) v = v.slice(0, t.start) + by.get(t.text)! + v.slice(t.end);
    setText(v);
    // "Belki" düzeltmesi kabul edildiyse karışıklık o zaman işlenir
    record(list.filter((t) => t.status === 'maybe'));
    check(v);
  };
  const issues = useMemo(() => {
    if (!checked) return [] as Tok[];
    const seen = new Set<string>();
    return checked.tokens.filter((t) => (t.status === 'error' || t.status === 'maybe') && !dismissed.has(t.text) && !seen.has(t.text) && seen.add(t.text));
  }, [checked, dismissed]);
  const unknown = useMemo(() => [...new Set((checked?.tokens || []).filter((t) => t.status === 'unknown').map((t) => bare(t.text)))], [checked]);

  /* ---------- Yapay zekâ değerlendirmesi ---------- */
  const [review, setReview] = useState<{ status: 'idle' | 'busy' | 'login' | 'error' | 'done'; data?: Review; err?: string; for?: string }>({ status: 'idle' });
  const [showImproved, setShowImproved] = useState(false);
  const askAI = async () => {
    if (!topicTitle) { toast('Önce konuyu seç ya da yaz.'); return; }
    if (countWords(text) < 5) { toast('Değerlendirme için en az 5 Arapça kelime yaz.'); return; }
    setReview({ status: 'busy' });
    setShowImproved(false);
    const r = await postJSON<{ review: Review }>('/api/yazma/degerlendir', { topic: preset ? `${preset.title} (${preset.task})` : topicTitle, text });
    if (r.status === 401 && r.data.needLogin) { setReview({ status: 'login' }); return; }
    if (!r.ok) { setReview({ status: 'error', err: r.data.error || 'Değerlendirme alınamadı.' }); return; }
    setReview({ status: 'done', data: r.data.review, for: text });
    requestAnimationFrame(() => document.getElementById('yazi-degerlendirme')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  /* ---------- "Doğru harfi seç" alıştırması ---------- */
  const [playing, setPlaying] = useState<{ topic: PTopic; act: ActView; nonce: number } | null>(null);
  const [drillBusy, setDrillBusy] = useState<string | null>(null);
  const practice = async (groups: SpellGroupId[], key: string) => {
    setDrillBusy(key);
    const r = await postJSON<{ items: DrillItem[] }>('/api/yazma/alistirma', { groups });
    setDrillBusy(null);
    const gen = r.ok ? yazimGen(r.data.items || []) : null;
    if (!gen) { toast(r.data.error || 'Bu harfler için yeterli kelime bulunamadı.'); return; }
    const title = groups.length === 1 ? `Doğru harfi seç: ${groupById(groups[0])?.title}` : 'Doğru harfi seç';
    setPlaying({
      topic: { id: YAZIM_TOPIC, name: 'Yazı atölyesi', words: [], gen },
      act: { id: 'harf-' + (groups.length === 1 ? groups[0] : groups.length ? 'benim' : 'hepsi'), type: 'endless', title, desc: '', items: null, count: 0, meta: 'Sınırsız', mins: 5 },
      nonce: Date.now()
    });
  };
  const pairs = useMemo(() => Object.entries(profile).filter(([k, n]) => n > 0 && pairGroup(k)).sort((a, b) => b[1] - a[1]), [profile]);
  const myGroups = useMemo(() => {
    const out: SpellGroupId[] = [];
    for (const [k] of pairs) { const g = pairGroup(k); if (g && g !== 'elif' && !out.includes(g)) out.push(g); }
    return out.slice(0, 3);
  }, [pairs]);
  const maxPair = pairs[0]?.[1] || 1;

  /* ---------- Görünüm ---------- */
  const chip = (on: boolean) => `h-10 px-3.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 ${on ? 'border-acc text-acct bg-chip' : 'border-line3 text-soft bg-s2 hover:text-ink'}`;
  const statusCls: Record<CheckStatus, string> = {
    ok: '', unknown: 'underline decoration-dotted decoration-faint underline-offset-8',
    error: 'text-bad underline decoration-wavy decoration-bad underline-offset-8 cursor-pointer', maybe: 'text-acct underline decoration-wavy decoration-acc underline-offset-8 cursor-pointer'
  };
  /** Yazılan kelime, düzeltilen harfler işaretli */
  const marked = (t: Tok) => {
    const raw = bare(t.text), at = new Set((t.fix?.edits || []).filter((e) => e.op !== 'ins').map((e) => e.at));
    return [...raw].map((c, i) => (at.has(i) ? <mark key={i} className="bg-badbg text-bad rounded-sm">{c}</mark> : <span key={i}>{c}</span>));
  };

  const annotated = checked && (
    <div dir="rtl" lang="ar" className="ar text-[24px] leading-[2.4] whitespace-pre-wrap break-words p-5 rounded-2xl bg-s2 border border-line">
      {(() => {
        const out: React.ReactNode[] = [];
        let pos = 0;
        checked.tokens.forEach((t, i) => {
          if (t.start > pos) out.push(<span key={'s' + i}>{checked.text.slice(pos, t.start)}</span>);
          const live = (t.status === 'error' || t.status === 'maybe') && !dismissed.has(t.text);
          out.push(live
            ? <button key={i} type="button" onClick={() => { setSel(t.text); document.getElementById('hata-' + i)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }} className={`ar bg-transparent p-0 border-0 ${statusCls[t.status]} ${sel === t.text ? 'bg-chip rounded-md' : ''}`}>{t.text}</button>
            : <span key={i} className={t.status === 'unknown' ? statusCls.unknown : ''} title={t.status === 'unknown' ? 'Sözlükte yok, kontrol edilemedi' : undefined}>{t.text}</span>);
          pos = t.end;
        });
        if (pos < checked.text.length) out.push(<span key="end">{checked.text.slice(pos)}</span>);
        return out;
      })()}
    </div>
  );

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-8">
      <div className="flex flex-col gap-3 max-w-[780px]">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Yazma çalışması</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] font-bold tracking-tight leading-tight">Yazı atölyesi</h1>
        <p className="m-0 text-mute text-lg leading-relaxed">
          Bir konu seç ve sınavdaki gibi Arapça yaz. Yazım denetimi, Türkçede aynı okunan harfleri karıştırdığın yerleri bulur:
          {' '}<Raw html={tx.ar('ع')} /> yerine <Raw html={tx.ar('ا')} />, <Raw html={tx.ar('ز')} /> yerine <Raw html={tx.ar('ذ')} /> ya da <Raw html={tx.ar('ظ')} /> gibi. Hangi harfleri karıştırdığını takip eder ve onlarla alıştırma yaptırır.
        </p>
      </div>

      <div role="tablist" aria-label="Yazı atölyesi bölümleri" className="flex gap-2 flex-wrap">
        <button role="tab" type="button" aria-selected={tab === 'yaz'} onClick={() => setTab('yaz')} className={chip(tab === 'yaz')}><Raw html={I.pen(16)} /> Yaz ve kontrol et</button>
        <button role="tab" type="button" aria-selected={tab === 'harfler'} onClick={() => setTab('harfler')} className={chip(tab === 'harfler')}>
          <Raw html={I.chart(16)} /> Karışan harflerim {pairs.length > 0 && <span className="text-xs px-1.5 py-0.5 rounded-md bg-s3 text-ink">{pairs.reduce((n, [, x]) => n + x, 0)}</span>}
        </button>
      </div>

      {tab === 'yaz' ? (
        <>
          {/* Konu */}
          <section className="flex flex-col gap-3" aria-label="Konu">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="m-0 text-xl font-bold">1. Konunu seç</h2>
              <button type="button" onClick={() => { const o = WRITING_TOPICS.filter((t) => t.id !== topicId); setTopicId(o[Math.floor(Math.random() * o.length)].id); }} className="h-9 px-3 rounded-xl border border-line3 bg-s2 text-soft text-sm font-semibold inline-flex items-center gap-2 hover:text-ink"><Raw html={I.shuffle(15)} /> Rastgele konu</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {WRITING_TOPICS.map((t) => <button key={t.id} type="button" aria-pressed={topicId === t.id} onClick={() => setTopicId(t.id)} className={chip(topicId === t.id)}>{t.title}</button>)}
              <button type="button" aria-pressed={topicId === 'kendi'} onClick={() => setTopicId('kendi')} className={chip(topicId === 'kendi')}><Raw html={I.edit(15)} /> Hocamın verdiği konu</button>
            </div>
            {preset ? (
              <div className="p-5 rounded-2xl bg-s1 border border-line flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <Raw html={tx.ar(preset.ar, 'text-[30px] text-ink')} />
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-lg">{preset.title}</span>
                  <span className="text-mute2 text-sm leading-relaxed">{preset.task}</span>
                </div>
              </div>
            ) : (
              <label className="flex flex-col gap-1.5">
                <span className="text-sm text-mute2">Konuyu Türkçe ya da Arapça yaz (kelime bankası buna göre seçilir)</span>
                <input value={custom} onChange={(e) => setCustom(e.target.value.slice(0, WRITING_TOPIC_MAX))} maxLength={WRITING_TOPIC_MAX} placeholder="Örneğin: Ramazan ayı, en sevdiğim kitap, çevre kirliliği"
                  className="h-12 px-4 rounded-xl bg-s2 border border-line3 text-ink outline-hidden focus:border-acc" />
              </label>
            )}
          </section>

          {/* Kelime bankası */}
          <section className="flex flex-col gap-3" aria-label="Kelime bankası">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="m-0 text-xl font-bold">2. Kelime bankası <span className="text-sm font-semibold text-faint">· yazmadan önce doğru yazılışlara göz at</span></h2>
              <button type="button" onClick={() => setBankOpen(!bankOpen)} aria-expanded={bankOpen} className="h-9 px-3 rounded-xl border border-line3 bg-s2 text-soft text-sm font-semibold hover:text-ink">{bankOpen ? 'Gizle (sınav modu)' : 'Göster'}</button>
            </div>
            {bankOpen && (
              bankBusy && !bank ? <p className="m-0 text-faint text-sm">Kelimeler hazırlanıyor…</p>
                : bank && bank.length ? (
                  <div className="flex flex-wrap gap-2">
                    {(bankAll ? bank : bank.slice(0, 12)).map((w) => (
                      <span key={w.ar} className="inline-flex items-stretch rounded-xl bg-s1 border border-line overflow-hidden">
                        <button type="button" onClick={() => addWord(w.ar)} title="Yazına ekle" className="px-3 py-1.5 flex items-center gap-2 text-ink hover:bg-s3">
                          <Raw html={tx.ar(w.ar, 'text-[20px]')} /><span className="text-xs text-mute2 max-w-[160px] truncate">{w.tr}</span>
                        </button>
                        <button type="button" data-say={w.ar} aria-label={`${w.tr}: dinle`} className="px-2 border-l border-line text-soft hover:text-ink hover:bg-s3"><Raw html={I.speaker(15)} /></button>
                      </span>
                    ))}
                    {bank.length > 12 && <button type="button" onClick={() => setBankAll(!bankAll)} className="px-3 py-1.5 rounded-xl border border-line3 bg-s2 text-soft text-sm font-semibold hover:text-ink">{bankAll ? 'Daha az göster' : `${bank.length - 12} kelime daha`}</button>}
                  </div>
                ) : <p className="m-0 text-faint text-sm">{topicId === 'kendi' && custom.trim().length < 3 ? 'Konuyu yazınca kelimeler burada çıkar.' : 'Bu konuya uyan kelime bulunamadı.'}</p>
            )}
          </section>

          {/* Yazma alanı */}
          <section className="flex flex-col gap-3" aria-label="Yazın">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="m-0 text-xl font-bold">3. Yaz</h2>
              <div className="flex items-center gap-2 flex-wrap text-sm">
                <label className="inline-flex items-center gap-2 text-mute2">Süre
                  <select value={mins} onChange={(e) => { setMins(Number(e.target.value)); setEndsAt(null); setLocked(false); }} disabled={!!endsAt} className="h-9 px-2 rounded-lg bg-s2 border border-line3 text-ink">
                    {WRITING_TIMES.map((m) => <option key={m} value={m}>{m ? `${m} dk` : 'Süresiz'}</option>)}
                  </select>
                </label>
                <label className="inline-flex items-center gap-2 text-mute2">Hedef
                  <select value={target} onChange={(e) => setTarget(Number(e.target.value))} className="h-9 px-2 rounded-lg bg-s2 border border-line3 text-ink">
                    {TARGETS.map((n) => <option key={n} value={n}>{n ? `${n} kelime` : 'Yok'}</option>)}
                  </select>
                </label>
                {mins > 0 && !endsAt && !locked && <button type="button" onClick={startTimer} className="h-9 px-3 rounded-lg bg-acc text-onacc font-bold inline-flex items-center gap-1.5"><Raw html={I.clock(15)} /> Süreyi başlat</button>}
                {endsAt && <span className={`h-9 px-3 rounded-lg border inline-flex items-center gap-1.5 font-bold tabular-nums ${left <= 60 ? 'border-badln text-bad bg-badbg' : 'border-line3 text-ink bg-s2'}`} aria-live="polite"><Raw html={I.clock(15)} /> {mmss(left)}</span>}
                {endsAt && <button type="button" onClick={() => { setEndsAt(null); }} className="h-9 px-3 rounded-lg text-soft font-semibold hover:text-ink">Durdur</button>}
              </div>
            </div>
            <textarea ref={area} value={text} readOnly={locked} onChange={(e) => setText(e.target.value.slice(0, WRITING_MAX))}
              onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); check(); } }}
              dir="rtl" lang="ar" rows={9} maxLength={WRITING_MAX} spellCheck={false} autoCorrect="off" autoCapitalize="off" aria-label="Arapça yazın"
              placeholder="اُكْتُبْ هُنَا…" className={`ar w-full p-4 rounded-2xl bg-s2 border text-ink text-[24px] leading-[1.9] outline-hidden focus:border-acc resize-y ${locked ? 'border-badln opacity-90' : 'border-line3'}`} />
            <div className="flex items-center gap-2 flex-wrap">
              <button type="button" onClick={() => setKb(!kb)} aria-pressed={kb} className={chip(kb)}><Raw html={I.keyboard(16)} /> Arapça klavye</button>
              <span className="text-sm text-mute2 tabular-nums">{words} kelime{target ? ` / ${target}` : ''}</span>
              {target > 0 && <span className="w-28 h-2 rounded-full bg-progbg overflow-hidden" aria-hidden="true"><span className="block h-full rounded-full bg-prog" style={{ width: Math.min(100, Math.round((words / target) * 100)) + '%' }} /></span>}
              {locked && <span className="text-sm font-semibold text-bad">Süre doldu, yazı kilitli</span>}
              <span className="flex-1" />
              {(text || locked) && <button type="button" onClick={() => { if (!text || confirm('Yazın silinsin ve yeni yazıya başlansın mı?')) { setText(''); setChecked(null); setReview({ status: 'idle' }); setLocked(false); setEndsAt(null); setDismissed(new Set()); counted.current.clear(); } }} className="h-10 px-3.5 rounded-xl text-soft font-semibold hover:text-ink">Yeni yazı</button>}
              <button type="button" onClick={askAI} disabled={review.status === 'busy'} className="h-11 px-4 rounded-xl border border-line3 bg-s2 text-ink font-semibold inline-flex items-center gap-2 hover:border-lineh disabled:opacity-60"><Raw html={I.sparkle(16)} /> {review.status === 'busy' ? 'Değerlendiriliyor…' : 'Yapay zekâ değerlendirsin'}</button>
              <button type="button" onClick={() => check()} disabled={busy} className="h-11 px-6 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 disabled:opacity-60"><Raw html={I.check(17)} /> {busy ? 'Kontrol ediliyor…' : 'Yazımı kontrol et'}</button>
            </div>
            {kb && !locked && <ArKeyboard onKey={insert} onBack={back} extra={[['Nokta', '.'], ['Virgül', '،'], ['Soru işareti', '؟'], ['Yeni satır', '\n']]} />}
            <p className="m-0 text-xs text-faint">Yazın bu cihazda saklanır. Kısayol: Ctrl + Enter ile kontrol et.</p>
          </section>

          {/* Yazım denetimi sonucu */}
          {checked && (
            <section id="yazim-sonuc" className="flex flex-col gap-4 scroll-mt-24" aria-label="Yazım denetimi" aria-live="polite">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h2 className="m-0 text-xl font-bold">Yazım denetimi</h2>
                <div className="flex items-center gap-2 flex-wrap text-sm">
                  <span className="px-2.5 py-1 rounded-lg bg-s2 border border-line text-soft">{checked.words} kelime</span>
                  <span className={`px-2.5 py-1 rounded-lg border ${checked.errors ? 'bg-badbg border-badln text-bad' : 'bg-okbg border-okln text-okt'}`}>{checked.errors ? `${checked.errors} yazım hatası` : 'Yazım hatası bulunmadı'}</span>
                  {issues.some((t) => t.status === 'maybe') && <span className="px-2.5 py-1 rounded-lg bg-chip border border-chipln text-acct">{issues.filter((t) => t.status === 'maybe').length} şüpheli</span>}
                  {unknown.length > 0 && <span className="px-2.5 py-1 rounded-lg bg-s2 border border-line text-faint">{unknown.length} kontrol edilemedi</span>}
                </div>
              </div>
              {stale && (
                <div className="flex items-center gap-3 flex-wrap p-3 rounded-xl bg-s2 border border-line3 text-sm text-mute">
                  Metni değiştirdin; aşağıdaki sonuç önceki hâline göre.
                  <button type="button" onClick={() => check()} className="h-9 px-3 rounded-lg bg-acc text-onacc font-bold">Tekrar kontrol et</button>
                </div>
              )}
              {annotated}
              <div className="flex items-center gap-4 flex-wrap text-xs text-faint">
                <span><span className="text-bad underline decoration-wavy">kırmızı</span>: yazım hatası</span>
                <span><span className="text-acct underline decoration-wavy">turuncu</span>: büyük ihtimalle hata</span>
                <span><span className="underline decoration-dotted">noktalı</span>: sözlükte yok, kontrol edilemedi</span>
              </div>

              {issues.length > 0 && (
                <div className="flex flex-col gap-3">
                  {issues.some((t) => t.status === 'error') && (
                    <div className="flex justify-end"><button type="button" onClick={() => applyFixes(issues.filter((t) => t.status === 'error'))} className="h-10 px-4 rounded-xl border border-line3 bg-s2 text-ink font-semibold inline-flex items-center gap-2 hover:border-lineh"><Raw html={I.check(16)} /> Bütün hataları düzelt</button></div>
                  )}
                  {issues.map((t) => {
                    const f = t.fix!;
                    const idx = checked.tokens.indexOf(t);
                    return (
                      <article key={t.text} id={'hata-' + idx} className={`p-5 rounded-2xl border flex flex-col gap-3 scroll-mt-28 ${t.status === 'error' ? 'bg-badbg border-badln' : 'bg-s1 border-chipln'} ${sel === t.text ? 'ring-2 ring-acc' : ''}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className={`text-sm font-bold ${t.status === 'error' ? 'text-bad' : 'text-acct'}`}>{t.status === 'error' ? 'Yazım hatası' : 'Bunu mu demek istedin?'}</span>
                        </div>
                        <div dir="rtl" className="flex items-center gap-3 flex-wrap justify-end sm:justify-start">
                          <span lang="ar" className="ar text-[30px] text-ink line-through decoration-bad/60">{marked(t)}</span>
                          <span className="text-mute2" aria-hidden="true">←</span>
                          <span lang="ar" className="ar text-[30px] text-okt font-semibold">{f.fixed}</span>
                          {t.alts?.length ? <span className="text-sm text-mute2" dir="ltr">ya da {t.alts.map((a) => <Raw key={a.fixed} html={tx.ar(a.fixed, 'text-[20px] mx-1')} />)}</span> : null}
                        </div>
                        {f.word.tr && (
                          <div className="flex items-center gap-3 flex-wrap text-sm">
                            <button type="button" onClick={() => speak(f.word.ar)} aria-label="Dinle" className="w-9 h-9 rounded-lg bg-s3 border border-line2 inline-flex items-center justify-center text-soft hover:text-ink"><Raw html={I.speaker(16)} /></button>
                            <Raw html={tx.ar(f.word.ar, 'text-[22px] text-ink')} />
                            <span className="text-soft">"{f.word.tr}"</span>
                          </div>
                        )}
                        <ul className="m-0 pl-5 flex flex-col gap-1 text-ink">
                          {f.why.map((w, i) => <li key={i}><Raw html={tx.text(w)} /></li>)}
                          {t.status === 'maybe' && (f.edits[0]?.typed === 'ه' && f.edits[0]?.right === 'ة'
                            ? <li className="text-mute2">Sondaki ه "onun" eki de olabilir: yazdığın "onun …" anlamında doğrudur. {f.word.tr ? `"${f.word.tr}" demek istediysen` : 'Dişil bir isim yazmak istediysen'} sonu iki noktalı ة ile yazılır.</li>
                            : <li className="text-mute2">Yazdığın da doğru bir kelime olabilir (sözlükte bulamadık). Demek istediğin buysa düzelt.</li>)}
                        </ul>
                        {f.hints.length > 0 && (
                          <details className="rounded-xl bg-s2 border border-line px-4 py-3">
                            <summary className="cursor-pointer font-semibold text-sm text-acct inline-flex items-center gap-2"><Raw html={I.bulb(15)} /> Nasıl hatırlarım?</summary>
                            <ul className="m-0 mt-2 pl-5 flex flex-col gap-1.5 text-sm text-mute leading-relaxed">
                              {f.hints.map((h, i) => <li key={i}><Raw html={tx.text(h)} /></li>)}
                            </ul>
                          </details>
                        )}
                        <div className="flex gap-2 flex-wrap justify-end">
                          {t.status === 'maybe' && <button type="button" onClick={() => setDismissed(new Set([...dismissed, t.text]))} className="h-10 px-4 rounded-xl text-soft font-semibold hover:text-ink">Doğru yazmışım</button>}
                          {f.edits[0] && f.edits[0].g !== 'elif' && <button type="button" onClick={() => practice([f.edits[0].g], 'k' + t.text)} disabled={!!drillBusy} className="h-10 px-4 rounded-xl border border-line3 bg-s2 text-soft font-semibold hover:text-ink disabled:opacity-60">Bu harflerle alıştırma</button>}
                          <button type="button" onClick={() => applyFixes([t])} className="h-10 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2"><Raw html={I.check(16)} /> Düzelt</button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
              {!issues.length && checked.errors === 0 && (
                <p className="m-0 p-4 rounded-xl bg-okbg border border-okln text-okt font-semibold">Harika! Karışan harf hatası bulamadık.{unknown.length ? ' Sözlükte olmayan kelimeleri yapay zekâ değerlendirmesiyle de kontrol edebilirsin.' : ''}</p>
              )}
              {unknown.length > 0 && (
                <details className="rounded-xl bg-s1 border border-line px-4 py-3">
                  <summary className="cursor-pointer text-sm font-semibold text-soft">Kontrol edilemeyen kelimeler ({unknown.length})</summary>
                  <p className="m-0 mt-2 text-sm text-mute2 leading-relaxed">Bu kelimeler sitedeki sözlükte yok, bu yüzden yazımları kontrol edilemedi. Özel isim, çekimli bir fiil ya da yeni bir kelime olabilir; yanlış olduklarını göstermez. Emin değilsen Kelime bul ile bakabilir ya da yapay zekâ değerlendirmesi isteyebilirsin.</p>
                  <div dir="rtl" className="mt-2 flex flex-wrap gap-2">{unknown.map((w) => <Link key={w} href={`/kelime-bul?q=${encodeURIComponent(w)}`} className="ar px-2.5 py-1 rounded-lg bg-s2 border border-line text-ink text-[20px]" lang="ar">{w}</Link>)}</div>
                </details>
              )}
            </section>
          )}

          {/* Yapay zekâ değerlendirmesi */}
          {review.status !== 'idle' && (
            <section id="yazi-degerlendirme" className="flex flex-col gap-4 scroll-mt-24" aria-label="Yapay zekâ değerlendirmesi" aria-live="polite">
              <h2 className="m-0 text-xl font-bold inline-flex items-center gap-2"><Raw html={I.sparkle(18)} /> Yapay zekâ değerlendirmesi</h2>
              {review.status === 'busy' && <p className="m-0 p-4 rounded-xl bg-s1 border border-line text-mute">Yazın okunuyor; bu 20-40 saniye sürebilir…</p>}
              {review.status === 'login' && (
                <div className="p-5 rounded-2xl bg-s1 border border-line flex items-center gap-4 flex-wrap">
                  <span className="text-mute flex-1 min-w-[220px]">Yapay zekâ değerlendirmesi için giriş yapmalısın. Yazım denetimi ve alıştırmalar hesapsız da çalışır; yazın bu cihazda saklı kalır.</span>
                  <Link href="/giris" className="h-11 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">Giriş yap</Link>
                </div>
              )}
              {review.status === 'error' && <p className="m-0 p-4 rounded-xl bg-badbg border border-badln text-bad">{review.err}</p>}
              {review.status === 'done' && review.data && (() => {
                const d = review.data;
                return (
                  <div className="flex flex-col gap-4">
                    {review.for !== text && <p className="m-0 text-sm text-faint">Bu değerlendirme yazının önceki hâline göre.</p>}
                    <div className="p-5 rounded-2xl bg-s1 border border-line flex flex-col sm:flex-row gap-5 sm:items-center">
                      <div className="flex items-center gap-3">
                        <span className={`w-20 h-20 rounded-full border-4 inline-flex items-center justify-center text-[26px] font-bold ${d.score >= 75 ? 'border-ok text-okt' : d.score >= 50 ? 'border-acc text-acct' : 'border-bad text-bad'}`}>{d.score}</span>
                        {d.level && <span className="px-2.5 py-1 rounded-lg bg-chip border border-chipln text-acct font-bold text-sm">{d.level}</span>}
                      </div>
                      <p className="m-0 text-ink leading-relaxed"><Raw html={tx.text(plain(d.summary))} /></p>
                    </div>
                    {d.strengths.length > 0 && (
                      <div className="p-5 rounded-2xl bg-okbg border border-okln flex flex-col gap-2">
                        <span className="font-bold text-okt">İyi yaptıkların</span>
                        <ul className="m-0 pl-5 flex flex-col gap-1 text-ink">{d.strengths.map((s, i) => <li key={i}><Raw html={tx.text(plain(s))} /></li>)}</ul>
                      </div>
                    )}
                    {d.corrections.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="font-bold">Düzeltmeler</span>
                        {d.corrections.map((c, i) => (
                          <div key={i} className="p-4 rounded-2xl bg-s1 border border-line flex flex-col gap-2">
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-s3 border border-line2 text-soft">{TYPE_TR[c.type]}</span>
                              <span dir="rtl" className="flex items-center gap-2 flex-wrap">
                                <span lang="ar" className="ar text-[22px] text-bad line-through decoration-bad/60">{c.wrong}</span>
                                <span className="text-mute2" aria-hidden="true">←</span>
                                <span lang="ar" className="ar text-[22px] text-okt font-semibold">{c.right}</span>
                              </span>
                            </div>
                            {c.why && <p className="m-0 text-sm text-mute leading-relaxed"><Raw html={tx.text(plain(c.why))} /></p>}
                          </div>
                        ))}
                      </div>
                    )}
                    {d.tips.length > 0 && (
                      <div className="p-5 rounded-2xl bg-s1 border border-line flex flex-col gap-2">
                        <span className="font-bold inline-flex items-center gap-2"><Raw html={I.bulb(16)} /> Sınav için öneriler</span>
                        <ul className="m-0 pl-5 flex flex-col gap-1 text-ink">{d.tips.map((s, i) => <li key={i}><Raw html={tx.text(plain(s))} /></li>)}</ul>
                      </div>
                    )}
                    {d.improved && (
                      <div className="flex flex-col gap-2">
                        <div className="flex gap-2 flex-wrap">
                          <button type="button" onClick={() => setShowImproved(!showImproved)} aria-expanded={showImproved} className={chip(showImproved)}>{showImproved ? 'Düzeltilmiş metni gizle' : 'Düzeltilmiş metni göster'}</button>
                          {showImproved && <button type="button" onClick={() => { navigator.clipboard?.writeText(d.improved).then(() => toast('Kopyalandı.'), () => toast('Kopyalanamadı.')); }} className={chip(false)}>Kopyala</button>}
                        </div>
                        {showImproved && <div dir="rtl" lang="ar" className="ar text-[22px] leading-[2.2] whitespace-pre-wrap p-5 rounded-2xl bg-s2 border border-line">{d.improved}</div>}
                      </div>
                    )}
                    <p className="m-0 text-xs text-faint">Yapay zekâ yanılabilir; emin olmadığın düzeltmeyi hocana sor.</p>
                  </div>
                );
              })()}
            </section>
          )}
        </>
      ) : (
        /* Karışan harflerim */
        <section className="flex flex-col gap-6" aria-label="Karışan harflerim">
          {pairs.length ? (
            <div className="p-5 sm:p-6 rounded-[20px] bg-s1 border border-line flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex flex-col gap-0.5">
                  <h2 className="m-0 text-xl font-bold">En çok karıştırdıkların</h2>
                  <span className="text-sm text-mute2">Yazım denetiminde bulunan hatalardan{user ? '' : ' (bu cihazda saklanır; giriş yaparsan hesabına aktarılır)'}.</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {myGroups.length > 0 && <button type="button" onClick={() => practice(myGroups, 'benim')} disabled={!!drillBusy} className="h-11 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 disabled:opacity-60"><Raw html={I.rocket(16)} /> {drillBusy === 'benim' ? 'Hazırlanıyor…' : 'Bunlarla alıştırma yap'}</button>}
                  <button type="button" onClick={resetProfile} className="h-11 px-4 rounded-xl text-soft font-semibold hover:text-ink">Sıfırla</button>
                </div>
              </div>
              <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
                {pairs.slice(0, 12).map(([k, n]) => (
                  <li key={k} className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="text-ink flex-1 min-w-[180px]"><Raw html={tx.text(pairText(k), 'text-[22px]')} /></span>
                    <span className="order-last sm:order-none w-full sm:w-48 h-2 rounded-full bg-progbg overflow-hidden"><span className="block h-full rounded-full bg-bad" style={{ width: Math.max(6, Math.round((n / maxPair) * 100)) + '%' }} /></span>
                    <span className="text-sm text-mute2 tabular-nums w-14 text-right">{n} kez</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="p-6 rounded-[20px] bg-s1 border border-line flex flex-col gap-2">
              <h2 className="m-0 text-xl font-bold">Henüz bir şey yok</h2>
              <p className="m-0 text-mute leading-relaxed">Yazım denetiminde bulunan her hatada hangi harfi hangisiyle karıştırdığın burada sayılır. Birkaç yazıdan sonra en çok karıştırdığın harfleri görür, onlarla alıştırma yaparsın. Şimdiden aşağıdaki harf gruplarıyla çalışabilirsin.</p>
              <div><button type="button" onClick={() => setTab('yaz')} className="h-10 px-4 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 mt-1"><Raw html={I.pen(16)} /> Yazmaya başla</button></div>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex flex-col gap-0.5">
                <h2 className="m-0 text-xl font-bold">Doğru harfi seç</h2>
                <span className="text-sm text-mute2">Kelimenin doğru yazılışını bul, boşluğa doğru harfi koy, dinleyip seç. Yanlışların Hatalarım'a düşer.</span>
              </div>
              <button type="button" onClick={() => practice([], 'hepsi')} disabled={!!drillBusy} className="h-11 px-5 rounded-xl border border-line3 bg-s2 text-ink font-semibold inline-flex items-center gap-2 hover:border-lineh disabled:opacity-60"><Raw html={I.shuffle(16)} /> {drillBusy === 'hepsi' ? 'Hazırlanıyor…' : 'Bütün harflerle'}</button>
            </div>
            <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))]">
              {SPELL_GROUPS.filter((g) => g.id !== 'elif').map((g) => {
                const mine = pairs.filter(([k]) => pairGroup(k) === g.id).reduce((s, [, n]) => s + n, 0);
                return (
                  <button key={g.id} type="button" onClick={() => practice([g.id], g.id)} disabled={!!drillBusy} className="cat text-left p-5 rounded-[20px] bg-s4 border border-line3 flex flex-col gap-2 text-ink disabled:opacity-70">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-lg font-bold"><Raw html={tx.text(g.title.replace(/([\u0600-\u06FF]+)/g, '{{$1}}'), 'text-[22px]')} /></span>
                      {mine > 0 && <span className="shrink-0 whitespace-nowrap text-xs font-bold px-2 py-0.5 rounded-md bg-badbg border border-badln text-bad">{mine} hata</span>}
                    </span>
                    <Raw className="text-sm text-mute2 leading-relaxed" html={tx.text(g.tip, 'text-[17px]')} />
                    <span className="text-xs font-semibold text-acct">{drillBusy === g.id ? 'Hazırlanıyor…' : 'Alıştırma yap →'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {playing && (
        <Player key={playing.act.id + playing.nonce} topic={playing.topic} act={playing.act} list={[playing.act]}
          onClose={() => setPlaying(null)} onSwitch={() => setPlaying(null)} />
      )}
    </div>
  );
}

