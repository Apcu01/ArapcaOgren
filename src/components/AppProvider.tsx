'use client';

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { ActRec, ProgressState, Question, SessionUser } from '@/lib/types';
import { mistakeKey, type MistakeItem } from '@/lib/qkey';
import { recordOf } from '@/lib/audio-map';
import { dayKey, esc, makeText, streakOf, type ActView, type TextFns } from '@/lib/text';
import { I } from './icons';

import type { Metric } from '@/lib/metrics';
import { flushOutbox, send } from '@/lib/outbox';
import { DEFAULT_SETTINGS, parseSettings, SETTINGS_CLASSES, SETTINGS_COOKIE, settingsClasses, THEME_COLOR, type Settings } from '@/lib/settings';
import { AR_FONT_FLAG, arabic } from '@/lib/fonts';
import { entryRef } from '@/lib/traffic';
export type { Settings };
const LS_KEY = 'arblearn:v1';
const ANON_KEY = 'arblearn:anon';
const MISTAKES_KEY = 'arblearn:mistakes';
const MAX_LOCAL_MISTAKES = 300;
// Oturum gelene kadar başlıkta hesap düğmesi yerine bir an 'Giriş yap' görünmesin diye son üyenin adı
const HINT_KEY = 'arblearn:user-hint';
// Sekmenin ilk sayfası kaydedildi mi (ziyaretçinin nereden geldiği yalnızca girişte gönderilir)
const ENTRY_KEY = 'arblearn:entry';
type UserHint = { name: string };

const empty = (): ProgressState => ({ progress: {}, last: null, days: [], counts: {} });
/** Ses eşlemesi henüz indirilmedi */
const NO_AUDIO: Record<string, number> = Object.freeze({});

type Ctx = {
  user: SessionUser | null;
  /** Oturum henüz sunucudan gelmediyse 'loading' */
  session: 'loading' | 'ready';
  /** Oturum gelirken gösterilecek son üye bilgisi (tarayıcıda saklanır) */
  hint: UserHint | null;
  /** Giriş, çıkış ve hesap değişikliklerinden sonra oturumu ve ilerlemeyi yeniden yükler */
  refreshSession: () => Promise<void>;
  settings: Settings;
  setSetting: <K extends keyof Settings>(k: K, v: Settings[K]) => void;
  tx: TextFns;
  state: ProgressState;
  ready: boolean;
  setLesson: (topicId: string) => void;
  setAct: (topicId: string, actKey: string, score: number, done: boolean) => void;
  actState: (topicId: string, actKey: string) => ActRec | null;
  topicStats: (topicId: string, acts: Pick<ActView, 'id'>[]) => { done: number; total: number; lesson: boolean; pct: number; started: boolean };
  setLast: (topicId: string) => void;
  /** Kelime listesi çalışıldı: bugünü takvime ve seriye işler (sunucuya liste API'si kaydeder) */
  noteStudy: () => void;
  streak: number;
  reset: () => Promise<void>;
  /** Arapça metni seslendirir; slow: ayarlardaki hızın da yavaşı (dikte, "yavaş dinle") */
  speak: (text: string, opts?: { slow?: boolean }) => boolean;
  /** Bu metnin yönetim panelinden yüklenmiş gerçek ses kaydı var mı (eşleme indirilmişse; bkz. useAudioReady) */
  hasAudio: (text: string) => boolean;
  /** Ses eşlemesini indirir (bir kez); hazırsa hemen tamamlanır */
  loadAudio: () => Promise<Record<string, number>>;
  /** Seslendirir; ses bitince (ya da başka ses başlayınca) tamamlanır */
  playUntilEnd: (text: string, opts?: { slow?: boolean }) => Promise<void>;
  /** Çalan sesi durdurur */
  stopSay: () => void;
  /** Tarayıcı çevrimiçi mi */
  online: boolean;
  canSpeak: () => boolean;
  toast: (msg: string) => void;
  track: (type: 'view' | 'lesson' | 'activity', data?: Record<string, unknown>) => void;
  /** Günlük sayaç (dinleme, arama, doğru/yanlış): biriktirilip toplu gönderilir */
  metric: (m: Metric, n?: number) => void;
  mistakes: MistakeItem[];
  addMistake: (topicId: string, q: Question) => void;
  /** Birden çok hatayı birlikte ekler (canlı yarışmanın sonu); üyede tek istekle gönderilir */
  addMistakes: (topicId: string, qs: Question[]) => void;
  resolveMistake: (topicId: string, q: Question) => void;
  removeMistake: (mkey: string) => void;
  clearMistakes: () => void;
};

const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp, AppProvider içinde kullanılmalı');
  return c;
};

/** Ses eşlemesini ister, inince true döner (hasAudio'ya göre seçim yapacak bileşenler bunu bekler) */
export function useAudioReady() {
  const { loadAudio } = useApp();
  const [ready, setReady] = useState(false);
  useEffect(() => { let live = true; void loadAudio().then(() => { if (live) setReady(true); }); return () => { live = false; }; }, [loadAudio]);
  return ready;
}

function readLocal(): ProgressState {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
    return {
      progress: raw.progress && typeof raw.progress === 'object' ? raw.progress : {},
      last: raw.last ?? null,
      days: Array.isArray(raw.days) ? raw.days : [],
      counts: raw.counts && typeof raw.counts === 'object' ? raw.counts : {}
    };
  } catch { return empty(); }
}
function writeLocal(s: ProgressState) {
  try {
    const prev = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
    localStorage.setItem(LS_KEY, JSON.stringify({ ...prev, progress: s.progress, last: s.last, days: s.days, counts: s.counts }));
  } catch { /* gizli pencere vb. */ }
}
export function anonId() {
  try {
    let id = localStorage.getItem(ANON_KEY);
    if (!id) { id = crypto.randomUUID(); localStorage.setItem(ANON_KEY, id); }
    return id;
  } catch { return null; }
}

/** İşi sayfa açılışından sonraya, tarayıcının boş anına bırakır; sayfa gizlenirse beklemeden yapar.
 *  Dönen ilk işlev işi iptal eder, ikincisi bekliyorsa hemen yapar. */
function whenIdle(fn: () => void, timeout = 3000): [cancel: () => void, flush: () => void] {
  let done = false;
  const idle = typeof window.requestIdleCallback === 'function';
  const cancel = () => {
    done = true;
    if (idle) window.cancelIdleCallback(id); else clearTimeout(id);
    document.removeEventListener('visibilitychange', hide);
    window.removeEventListener('pagehide', flush);
  };
  const flush = () => { if (done) return; cancel(); fn(); };
  const hide = () => { if (document.visibilityState === 'hidden') flush(); };
  const id = idle ? window.requestIdleCallback(flush, { timeout }) : window.setTimeout(flush, 1500);
  document.addEventListener('visibilitychange', hide);
  window.addEventListener('pagehide', flush);
  return [cancel, flush];
}

function readLocalMistakes(): MistakeItem[] {
  try { const l = JSON.parse(localStorage.getItem(MISTAKES_KEY) || '[]'); return Array.isArray(l) ? l : []; } catch { return []; }
}

function post(url: string, body: unknown) {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true })
    .catch(() => null);
}

/* Sayfalar önceden hazırlanır (statik): oturum, ilerleme ve ayarlar sunucuda değil burada, tarayıcıda okunur.
   Ayarlar sayfa çizilmeden önce çerezden uygulanır; oturum /api/me ile gelir. */
export function AppProvider({ audioV, children }: {
  /** Ses eşlemesinin sürümü; eşleme (harekesiz metin anahtarı -> kayıt numarası) ayrı indirilir */
  audioV: string;
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [settingsReady, setSettingsReady] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [session, setSession] = useState<'loading' | 'ready'>('loading');
  const [hint, setHint] = useState<UserHint | null>(null);
  const [state, setState] = useState<ProgressState>(empty());
  const [ready, setReady] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  /* ---------- Hatalarım ---------- */
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);

  // Misafirin verisi tarayıcıda. Boşsa eldeki değer korunur: değişmeyen veri için bütün sayfa yeniden çizilmesin
  const loadGuest = useCallback(() => {
    const l = readLocal(), m = readLocalMistakes();
    setState((p) => (JSON.stringify(p) === JSON.stringify(l) ? p : l));
    setMistakes((p) => (p.length || m.length ? m : p));
    setReady(true);
    setSession('ready');
  }, []);

  // Ayarlar: ekrana çizilmeden önce çerezden (sunucu varsayılan ayarlarla çizer)
  const guess = useRef(false);
  useLayoutEffect(() => {
    const s = parseSettings(document.cookie.match(new RegExp('(?:^|; )' + SETTINGS_COOKIE + '=([^;]*)'))?.[1]);
    if (JSON.stringify(s) !== JSON.stringify(DEFAULT_SETTINGS)) setSettings(s);
    setSettingsReady(true);
    let h: UserHint | null = null;
    try { h = JSON.parse(localStorage.getItem(HINT_KEY) || 'null'); } catch { /* yok */ }
    if (h) { setHint(h); return; }
    // Bu tarayıcıda giriş yapılmamış: ziyaretçi misafir sayılır, ilerlemesi sunucu beklenmeden açılır.
    // Oturum yine de sorulur (aşağıda, tarayıcı boşta kalınca); çıkarsa hesabın verisi yüklenir.
    guess.current = true;
    loadGuest();
  }, [loadGuest]);

  /* ---------- Oturum: üyeyse ilerleme ve hatalar sunucudan, misafirse tarayıcıdan ---------- */
  const refreshSession = useCallback(async () => {
    const r = await fetch('/api/me', { cache: 'no-store' }).catch(() => null);
    const j = r?.ok ? ((await r.json()) as { user: SessionUser | null; progress?: ProgressState; mistakes?: MistakeItem[] }) : null;
    if (j?.user) {
      setUser(j.user);
      setState(j.progress ?? empty());
      setMistakes(j.mistakes ?? []);
      const h = { name: j.user.name };
      setHint(h);
      try { localStorage.setItem(HINT_KEY, JSON.stringify(h)); } catch { /* yok */ }
      setReady(true);
      setSession('ready');
    } else {
      setUser(null);
      setHint(null);
      try { localStorage.removeItem(HINT_KEY); } catch { /* yok */ }
      loadGuest();
    }
  }, [loadGuest]);
  useEffect(() => {
    if (guess.current) return whenIdle(() => { void refreshSession(); })[0];
    void refreshSession();
  }, [refreshSession]);

  /* ---------- Çevrimdışı kuyruk: bağlantı gelince ve oturum açılınca bekleyen kayıtlar gönderilir ---------- */
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const on = () => setOnline(navigator.onLine);
    on();
    window.addEventListener('online', on);
    window.addEventListener('offline', on);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', on); };
  }, []);

  const saveLocalMistakes = (list: MistakeItem[]) => { try { localStorage.setItem(MISTAKES_KEY, JSON.stringify(list)); } catch { /* yok */ } };
  const mistakesRef = useRef(mistakes);
  mistakesRef.current = mistakes;
  const addMistake = useCallback((topicId: string, q: Question) => {
    const { _retry, _topic, ...clean } = q as Question & { _retry?: boolean; _topic?: string };
    void _retry; void _topic;
    const tid = (q as { _topic?: string })._topic || topicId;
    const mkey = mistakeKey(tid, clean);
    setMistakes((prev) => {
      const old = prev.find((m) => m.mkey === mkey);
      const item: MistakeItem = { mkey, topicId: tid, question: clean, count: (old?.count || 0) + 1, at: Date.now() };
      const next = [item, ...prev.filter((m) => m.mkey !== mkey)].slice(0, MAX_LOCAL_MISTAKES);
      if (!user) saveLocalMistakes(next);
      return next;
    });
    if (user) send('/api/mistakes', { action: 'add', mkey, topicId: tid, question: clean }, user.id);
  }, [user]);
  const addMistakes = useCallback((topicId: string, qs: Question[]) => {
    if (!qs.length) return;
    const items = qs.map((question) => ({ mkey: mistakeKey(topicId, question), topicId, question }));
    const at = Date.now();
    setMistakes((prev) => {
      let next = prev;
      for (const it of items) {
        const old = next.find((m) => m.mkey === it.mkey);
        next = [{ ...it, count: (old?.count || 0) + 1, at }, ...next.filter((m) => m.mkey !== it.mkey)];
      }
      next = next.slice(0, MAX_LOCAL_MISTAKES);
      if (!user) saveLocalMistakes(next);
      return next;
    });
    if (user) send('/api/mistakes', { action: 'merge', items }, user.id);
  }, [user]);
  const removeMistake = useCallback((mkey: string) => {
    if (!mistakesRef.current.some((m) => m.mkey === mkey)) return;
    setMistakes((prev) => { const next = prev.filter((m) => m.mkey !== mkey); if (!user) saveLocalMistakes(next); return next; });
    if (user) send('/api/mistakes', { action: 'resolve', mkey }, user.id);
  }, [user]);
  const resolveMistake = useCallback((topicId: string, q: Question) => {
    const { _retry, _topic, ...clean } = q as Question & { _retry?: boolean; _topic?: string };
    void _retry;
    removeMistake(mistakeKey(_topic || topicId, clean));
  }, [removeMistake]);
  const clearMistakes = useCallback(() => {
    setMistakes([]);
    if (user) send('/api/mistakes', { action: 'clear' }, user.id); else saveLocalMistakes([]);
  }, [user]);

  const commit = useCallback((fn: (s: ProgressState) => ProgressState) => {
    setState((prev) => {
      const next = fn(structuredClone(prev));
      if (!user) writeLocal(next);
      return next;
    });
  }, [user]);

  const studied = (s: ProgressState) => {
    const k = dayKey(new Date());
    if (!s.days.includes(k)) s.days = [...s.days, k].slice(-500);
    s.counts = { ...(s.counts || {}), [k]: (s.counts?.[k] || 0) + 1 };
    return s;
  };

  const setLesson = useCallback((topicId: string) => {
    commit((s) => {
      s.progress[topicId] = s.progress[topicId] || { lesson: false, acts: {} };
      s.progress[topicId].lesson = true;
      return studied(s);
    });
    if (user) send('/api/progress', { action: 'lesson', topicId, day: dayKey(new Date()) }, user.id);
  }, [commit, user]);

  const setAct = useCallback((topicId: string, actKey: string, score: number, done: boolean) => {
    commit((s) => {
      const p = (s.progress[topicId] = s.progress[topicId] || { lesson: false, acts: {} });
      const prev = p.acts[actKey] || { best: 0, done: false, tries: 0, last: 0 };
      p.acts[actKey] = { best: Math.max(prev.best, score), done: prev.done || done, tries: prev.tries + 1, last: score };
      return studied(s);
    });
    if (user) send('/api/progress', { action: 'act', topicId, actKey, score, done, day: dayKey(new Date()) }, user.id);
  }, [commit, user]);

  const noteStudy = useCallback(() => commit((s) => studied(s)), [commit]);

  const setLast = useCallback((topicId: string) => {
    if (stateRef.current.last === topicId) return;
    commit((s) => { s.last = topicId; return s; });
    if (user) send('/api/progress', { action: 'last', topicId }, user.id);
  }, [commit, user]);

  const reset = useCallback(async () => {
    if (user) await send('/api/progress', { action: 'reset' }, user.id);
    commit(() => empty());
  }, [commit, user]);

  const actState = useCallback((topicId: string, actKey: string) => state.progress[topicId]?.acts[actKey] || null, [state]);

  const topicStats = useCallback((topicId: string, acts: Pick<ActView, 'id'>[]) => {
    const p = state.progress[topicId] || { lesson: false, acts: {} };
    const done = acts.filter((a) => p.acts[a.id]?.done).length;
    const total = acts.length + 1;
    const steps = done + (p.lesson ? 1 : 0);
    return { done, total: acts.length, lesson: !!p.lesson, pct: Math.round((steps / total) * 100), started: steps > 0 || Object.keys(p.acts).length > 0 };
  }, [state]);

  /* ---------- Ayarlar (çerezde; ilk çizimde kök düzendeki betik uygular) ---------- */
  const setSetting = useCallback(<K extends keyof Settings>(k: K, v: Settings[K]) => {
    setSettings((prev) => {
      const next = { ...prev, [k]: v };
      document.cookie = `${SETTINGS_COOKIE}=${encodeURIComponent(JSON.stringify(next))}; path=/; max-age=31536000; samesite=lax`;
      return next;
    });
  }, []);
  useEffect(() => {
    if (!settingsReady) return; // ilk çizimde çerezi uygulayan betiğin eklediği sınıflara dokunma
    const on = settingsClasses(settings);
    for (const c of SETTINGS_CLASSES) document.body.classList.toggle(c, on.includes(c));
  }, [settings, settingsReady]);
  // Tema: html etiketindeki data-theme ve tarayıcı çubuğu rengi
  useEffect(() => {
    const root = document.documentElement;
    if (!settingsReady || root.dataset.theme === settings.theme) return;
    root.dataset.theme = settings.theme;
    const light = settings.theme === 'light' || (settings.theme === 'system' && matchMedia('(prefers-color-scheme: light)').matches);
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = light ? THEME_COLOR.light : THEME_COLOR.dark; });
  }, [settings.theme, settingsReady]);
  const tx = useMemo(() => makeText(settings.harakat), [settings.harakat]);

  /* Arapça yazı tipi (~160 KB) sayfa kodu çalıştıktan sonra indirilir, inince etkinleşir: zayıf bağlantıda
     düğmelerin çalışmasını geciktirmez, indirme sırasında yazı görünmez olmaz. Daha önce indirildiyse
     kök düzendeki betik onu çizimden önce etkinleştirmiştir (bkz. src/lib/fonts.ts). */
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains('ar-font')) return;
    if (!document.fonts?.load) { root.classList.add('ar-font'); return; }
    let live = true;
    document.fonts.load(`1em ${arabic.style.fontFamily}`, 'بتث').then(
      (faces) => {
        if (!live) return;
        root.classList.add('ar-font');
        if (faces.length) try { localStorage.setItem(AR_FONT_FLAG, '1'); } catch { /* gizli pencere vb. */ }
      },
      // İndirilemediyse de etkinleştir: tarayıcı yeniden dener, olmazsa yedek yazı tipini kullanır
      () => { if (live) root.classList.add('ar-font'); }
    );
    return () => { live = false; };
  }, []);

  /* ---------- Bildirim ---------- */
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 4200);
  }, []);

  useEffect(() => {
    if (!user || !online) return;
    let live = true;
    flushOutbox(user.id).then((n) => { if (live && n > 0) toast('Çevrimdışıyken yaptığın çalışmalar hesabına kaydedildi.'); });
    return () => { live = false; };
  }, [user, online, toast]);

  /* ---------- Günlük sayaçlar: 20 saniyede bir ve sekme gizlenirken toplu gönderilir ---------- */
  const counts = useRef<Partial<Record<Metric, number>>>({});
  const metric = useCallback((m: Metric, n = 1) => { counts.current[m] = (counts.current[m] || 0) + n; }, []);
  useEffect(() => {
    const flush = () => {
      const c = counts.current;
      if (!Object.keys(c).length) return;
      counts.current = {};
      post('/api/metrics', { counts: Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.min(500, v!)])) });
    };
    const t = setInterval(flush, 20_000);
    const hide = () => { if (document.visibilityState === 'hidden') flush(); };
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('pagehide', flush);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', hide); window.removeEventListener('pagehide', flush); flush(); };
  }, []);

  /* ---------- Ses (Web Speech API) ---------- */
  const voice = useRef<SpeechSynthesisVoice | null>(null);
  const warned = useRef(false);
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const pick = () => {
      try {
        const vs = speechSynthesis.getVoices();
        voice.current = vs.find((v) => /^ar[-_]SA/i.test(v.lang)) || vs.find((v) => /^ar/i.test(v.lang)) || null;
      } catch { voice.current = null; }
    };
    speechSynthesis.onvoiceschanged = pick;
    return whenIdle(pick)[0];
  }, []);
  const canSpeak = useCallback(() => !!voice.current, []);
  const audioEl = useRef<HTMLAudioElement | null>(null);
  const rateRef = useRef(settings.rate);
  rateRef.current = settings.rate;

  /* Ses eşlemesi sayfaya gömülmez (her sayfada ~160 KB'tı): sürümlü adresten bir kez indirilir.
     Tarayıcı aynı sürümü önbellekten verir; ses eklenince sürüm, dolayısıyla adres değişir.
     Sıkıştırılmış hâli de ~50 KB: sayfa açılırken değil, ziyaretçi ekrana ilk dokununca (ya da ses gerekince) indirilir. */
  const audiosRef = useRef(NO_AUDIO);
  const audioLoad = useRef<Promise<Record<string, number>> | null>(null);
  const loadAudio = useCallback(() => {
    audioLoad.current ??= fetch('/api/audio/map?v=' + encodeURIComponent(audioV))
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({}))
      .then((m: Record<string, number>) => (audiosRef.current = m));
    return audioLoad.current;
  }, [audioV]);
  useEffect(() => {
    const go = () => { off(); void loadAudio(); };
    const on = ['pointerdown', 'keydown', 'wheel'] as const;
    const off = () => on.forEach((t) => window.removeEventListener(t, go, true));
    on.forEach((t) => window.addEventListener(t, go, { capture: true, passive: true }));
    return off;
  }, [loadAudio]);
  // Kimliği değişmez: eşleme inince (çoğu zaman ilk dokunuşta) bağlamı kullanan bütün sayfa yeniden çizilmesin
  const hasAudio = useCallback((text: string) => !!recordOf(audiosRef.current, text), []);
  /* Seslendirme: biten ya da yerine yenisi başlayan sesin sözü tamamlanır (art arda okuma için) */
  const ended = useRef<(() => void) | null>(null);
  const stopSay = useCallback(() => {
    ended.current?.(); ended.current = null;
    audioEl.current?.pause();
    try { speechSynthesis.cancel(); } catch { /* yok */ }
  }, []);
  const say = useCallback((text: string, opts: { slow?: boolean } = {}): { ok: boolean; done: Promise<void> } => {
    metric('word_listen');
    stopSay();
    const rate = rateRef.current * (opts.slow ? 0.7 : 1);
    let finish = () => {};
    const done = new Promise<void>((res) => { finish = () => { if (ended.current === finish) ended.current = null; res(); }; });
    ended.current = finish;
    const play = (rec: number) => {
      const el = new Audio('/api/audio/' + rec);
      audioEl.current = el;
      el.playbackRate = rate;
      el.onended = finish; el.onerror = finish;
      el.play().catch(finish);
    };
    const tts = () => {
      if (!('speechSynthesis' in window)) { toast('Tarayıcın sesli okumayı desteklemiyor.'); finish(); return false; }
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ar-SA';
        if (voice.current) u.voice = voice.current;
        // Tarayıcı sesleri normal hızda zaten hızlı: 0.8 temel hız
        u.rate = 0.8 * rate;
        u.onend = finish; u.onerror = finish;
        speechSynthesis.speak(u);
        // Bazı tarayıcılar bitiş olayını hiç göndermez: metin uzunluğuna göre bir üst süre
        setTimeout(finish, (2500 + text.length * 160) / rate);
      } catch { finish(); return false; }
      if (!voice.current && !warned.current) {
        warned.current = true;
        toast('Bu cihazda Arapça ses bulunamadı. Edge tarayıcısı ya da işletim sisteminin Arapça ses paketi en iyi sonucu verir.');
      }
      return true;
    };
    // Önce yönetim panelinden yüklenmiş gerçek ses kaydı: harfleri aynı başka bir kelimeyle karışmasın diye önce harekeli anahtar
    const rec = recordOf(audiosRef.current, text);
    if (rec) { play(rec); return { ok: true, done }; }
    // Sayfa açılır açılmaz basıldıysa eşleme henüz gelmemiş olabilir: gelince karar verilir
    if (audiosRef.current === NO_AUDIO) {
      loadAudio().then((m) => {
        if (ended.current !== finish) return; // bu arada durduruldu ya da başka ses başladı
        const r = recordOf(m, text);
        if (r) play(r); else tts();
      });
      return { ok: true, done };
    }
    return { ok: tts(), done };
  }, [toast, metric, stopSay, loadAudio]);
  const speak = useCallback((text: string, opts: { slow?: boolean } = {}) => say(text, opts).ok, [say]);
  const playUntilEnd = useCallback((text: string, opts: { slow?: boolean } = {}) => say(text, opts).done, [say]);
  // data-say özniteliği taşıyan her düğme (zengin içerikteki tablolar dahil) sesli okur
  useEffect(() => {
    const h = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-say]');
      if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say || '', { slow: b.dataset.slow === '1' }); }
    };
    document.addEventListener('click', h);
    return () => document.removeEventListener('click', h);
  }, [speak]);

  // Sekmeler ve seçenek grupları ok tuşlarıyla gezilir (Home / End: ilk ve son)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -Infinity, End: Infinity }[e.key];
      const at = step && !e.altKey && !e.ctrlKey && !e.metaKey ? (e.target as HTMLElement).closest?.<HTMLElement>('[role="radio"], [role="tab"]') : null;
      const items = [...(at?.closest('[role="radiogroup"], [role="tablist"]')?.querySelectorAll<HTMLButtonElement>('[role="radio"], [role="tab"]') ?? [])].filter((x) => !x.disabled);
      if (!at || items.length < 2) return;
      e.preventDefault();
      const i = items.indexOf(at as HTMLButtonElement);
      const to = items[step === -Infinity ? 0 : step === Infinity ? items.length - 1 : (i + step! + items.length) % items.length];
      to.focus();
      to.click();
    };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, []);

  /* ---------- Site istatistikleri ---------- */
  const track = useCallback((type: 'view' | 'lesson' | 'activity', data: Record<string, unknown> = {}) => {
    post('/api/events', { type, anonId: anonId(), ...data });
  }, []);

  /* Değer yalnızca içindekilerden biri değişince yenilenir: bildirim gösterilince ya da sayfa değişince
     bağlamı kullanan bütün bileşenler (başlık, alt bilgi, sayfa) boşuna yeniden çizilmez */
  const streak = useMemo(() => streakOf(state.days), [state.days]);
  const value = useMemo<Ctx>(() => ({
    user, session, hint, refreshSession, settings, setSetting, tx, state, ready, setLesson, setAct, actState, topicStats, setLast,
    streak, noteStudy, reset, speak, hasAudio, loadAudio, playUntilEnd, stopSay, online, canSpeak, toast, track, metric,
    mistakes, addMistake, addMistakes, resolveMistake, removeMistake, clearMistakes
  }), [
    user, session, hint, refreshSession, settings, setSetting, tx, state, ready, setLesson, setAct, actState, topicStats, setLast,
    streak, noteStudy, reset, speak, hasAudio, loadAudio, playUntilEnd, stopSay, online, canSpeak, toast, track, metric,
    mistakes, addMistake, addMistakes, resolveMistake, removeMistake, clearMistakes
  ]);

  return (
    <AppCtx.Provider value={value}>
      <RouteSignals track={track} />
      {children}
      <div
        id="toast"
        role="status"
        className="fixed left-1/2 -translate-x-1/2 bottom-[calc(74px+env(safe-area-inset-bottom))] lg:bottom-6 z-90 max-w-[92vw] w-[440px] px-5 py-4 rounded-2xl bg-s5 border border-line3 text-sm text-ink shadow-2xl transition-opacity duration-200 pointer-events-none"
        style={{ opacity: toastMsg ? 1 : 0 }}
      >
        {toastMsg}
      </div>
    </AppCtx.Provider>
  );
}

/* Sayfa görüntüleme sayacı ve "şu an sitede" sinyali. Adresi bu küçük bileşen dinler:
   sayfa değişince AppProvider ve onu kullanan her şey yeniden çizilmez. */
function RouteSignals({ track }: { track: Ctx['track'] }) {
  const pathname = usePathname();
  useEffect(() => {
    // Konu sayfaları TopicView içinde ders kimliğiyle ayrıca sayılır
    if (!pathname || pathname.startsWith('/admin') || pathname === '/konu') return;
    let ref: string | null = null;
    try {
      if (!sessionStorage.getItem(ENTRY_KEY)) {
        sessionStorage.setItem(ENTRY_KEY, '1');
        ref = entryRef(document.referrer, location.search, location.host);
      }
    } catch { /* depolama kapalı */ }
    const r = ref;
    // Sayfa hemen değişirse sayaç kaybolmasın: ayrılırken bekleyen kayıt gönderilir
    return whenIdle(() => track('view', r ? { path: pathname, ref: r } : { path: pathname }))[1];
  }, [pathname, track]);

  // Görünür sekme dakikada bir sinyal gönderir (yönetim sayfaları hariç)
  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    const ping = () => {
      if (document.visibilityState !== 'visible') return;
      post('/api/presence', { anonId: anonId(), path: (location.pathname + location.search).slice(0, 200) });
    };
    const [stop] = whenIdle(ping);
    const t = setInterval(ping, 60_000);
    document.addEventListener('visibilitychange', ping);
    return () => { stop(); clearInterval(t); document.removeEventListener('visibilitychange', ping); };
  }, [pathname]);
  return null;
}

/** Arapça metin: ayarlara göre harekeli/harekesiz */
export function Ar({ t, className = '' }: { t: string; className?: string }) {
  const { tx } = useApp();
  return <span className={`ar ${className}`} lang="ar" dir="rtl">{tx.showAr(t)}</span>;
}

/** Boyut verilmişse (w-9 h-9 gibi) varsayılan w-10 h-10 eklenmez: iki boyut sınıfı yan yana olursa hangisinin kazanacağı Tailwind sürümüne bağlı */
const sayCls = (cls: string) => `inline-flex items-center justify-center shrink-0 ${/(^|\s)w-/.test(cls) ? '' : 'w-10 h-10 '}rounded-full border border-line3 bg-chip text-acct hover:text-ink hover:border-lineh ${cls}`;

/** Sesli dinleme düğmesi. name: kelimenin Türkçesi; düğmenin adına girer ki ekran okuyucuda sayfadaki bütün düğmeler aynı adı taşımasın */
export function SayBtn({ text, name, cls = '', size = 18 }: { text: string; name?: string; cls?: string; size?: number }) {
  return (
    <button
      type="button"
      data-say={text}
      aria-label={`${name || text}: dinle`}
      title="Dinle"
      className={sayCls(cls)}
      dangerouslySetInnerHTML={{ __html: I.speaker(size) }}
    />
  );
}
export const sayBtnHtml = (text: string, cls = '', size = 18) =>
  `<button type="button" data-say="${esc(text)}" aria-label="${esc(text)}: dinle" title="Dinle" class="${sayCls(cls)}">${I.speaker(size)}</button>`;
