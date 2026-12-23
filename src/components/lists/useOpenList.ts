'use client';

/* Hazır ve paylaşılan listelerde hesapsız çalışma: kelimelerin durumu, yıldızlar ve oyun rekorları bu tarayıcıda durur.
   Çalışma modları kendi listendekiyle aynıdır; onlara aynı biçimde (WordList ve useStudy'nin işlevleri) verilir. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../AppProvider';
import { send } from '@/lib/outbox';
import { dayKey } from '@/lib/text';
import { statusOf, type GameKey, type ListItem, type WordList } from '@/lib/study';
import type { useStudy } from './useList';

export type OpenWord = { ar: string; tl: string; tr: string; note?: string; slug?: string; fresh?: true };
/** Arapça yazım -> [doğru, yanlış, seri, yıldız] */
type Saved = { w: Record<string, [number, number, number, 0 | 1]>; best: WordList['best'] };
const KEY = 'arblearn:hazir:';
/** Hazır listelerin ilerleme kaydındaki konu adı (okuma metinlerindeki gibi) */
const TOPIC = 'hazir';

export function readOpen(store: string): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(KEY + store) || 'null') as Saved | null;
    if (s && typeof s.w === 'object' && s.w) return { w: s.w, best: s.best || {} };
  } catch { /* depolama kapalı */ }
  return { w: {}, best: {} };
}

export function useOpenList(store: string, title: string, words: OpenWord[]) {
  const { noteStudy, metric, user } = useApp();
  const uid = user?.id ?? null;
  const [saved, setSaved] = useState<Saved>({ w: {}, best: {} });
  // Sunucudaki çizimle aynı başlasın diye kayıt sonradan okunur
  useEffect(() => { setSaved(readOpen(store)); }, [store]);
  const write = useCallback((fn: (s: Saved) => Saved) => {
    setSaved((prev) => {
      const next = fn(prev);
      try { localStorage.setItem(KEY + store, JSON.stringify(next)); } catch { /* depolama kapalı ya da dolu */ }
      return next;
    });
  }, [store]);

  const list = useMemo<WordList>(() => ({
    id: 0, title, description: '', folder: '', tags: [], best: saved.best, shareToken: null, copies: 0, linked: false,
    items: words.map((w, i): ListItem => {
      const [correct, wrong, streak, star] = saved.w[w.ar] ?? [0, 0, 0, 0];
      return { id: i + 1, ar: w.ar, tl: w.tl, tr: w.tr, note: w.note || '', starred: !!star, correct, wrong, streak };
    })
  }), [title, words, saved]);

  const byId = useRef(list.items);
  byId.current = list.items;
  const noted = useRef(false);
  const touch = useCallback(() => { if (!noted.current) { noted.current = true; noteStudy(); } }, [noteStudy]);

  // Üyede çalışılan gün ve listenin ne kadarının öğrenildiği hesaba da yazılır (sayfadan ayrılırken bir kez)
  const dirty = useRef(false);
  const flush = useCallback(() => {
    if (!dirty.current || !uid) return;
    dirty.current = false;
    const items = byId.current, score = items.filter((it) => statusOf(it) === 'learned').length / Math.max(1, items.length);
    void send('/api/progress', { action: 'act', topicId: TOPIC, actKey: store.slice(0, 64), score, done: score >= 0.7, day: dayKey(new Date()) }, uid);
  }, [uid, store]);
  useEffect(() => {
    window.addEventListener('pagehide', flush);
    return () => { window.removeEventListener('pagehide', flush); flush(); };
  }, [flush]);

  const set = useCallback((id: number, fn: (x: [number, number, number, 0 | 1]) => [number, number, number, 0 | 1]) => {
    const ar = byId.current[id - 1]?.ar;
    if (ar) write((s) => ({ ...s, w: { ...s.w, [ar]: fn(s.w[ar] ?? [0, 0, 0, 0]) } }));
  }, [write]);

  const study = useMemo<ReturnType<typeof useStudy>>(() => ({
    answer: (id, ok) => {
      metric(ok ? 'correct' : 'wrong');
      touch();
      dirty.current = true;
      set(id, ([c, w, s, star]) => (ok ? [c + 1, w, s + 1, star] : [c, w + 1, 0, star]));
    },
    gameAnswer: (ok) => { metric(ok ? 'correct' : 'wrong'); touch(); },
    star: (it) => set(it.id, ([c, w, s, star]) => [c, w, s, star ? 0 : 1]),
    best: async (game: GameKey, value: number) => {
      touch();
      const v = Math.round(value), old = readOpen(store).best[game];
      // Eşleştirmede kısa süre, oyunlarda yüksek puan iyidir
      const record = old == null || (game === 'match' ? v < old : v > old);
      if (record) write((s) => ({ ...s, best: { ...s.best, [game]: v } }));
      return { record, best: record ? v : old! };
    },
    flush
  }), [metric, touch, set, store, write, flush]);

  return { list, study };
}

/** Kopyalanan listeye bu tarayıcıdaki ilerleme de taşınır: öğrenilen kelimeler yeniden "çalışılmamış" görünmesin */
export async function carryOver(store: string, listId: number) {
  const saved = readOpen(store).w;
  if (!Object.keys(saved).length) return;
  const r = await fetch(`/api/lists/${listId}`).then((x) => (x.ok ? (x.json() as Promise<{ list: WordList }>) : null)).catch(() => null);
  const results = (r?.list.items ?? []).flatMap((it) => {
    const [c, w, s] = saved[it.ar] ?? [0, 0, 0];
    return s >= 2 ? [{ id: it.id, ok: true }, { id: it.id, ok: true }] : c + w > 0 ? [{ id: it.id, ok: s > 0 }] : [];
  });
  for (let i = 0; i < results.length; i += 300) {
    await fetch(`/api/lists/${listId}/study`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'answers', results: results.slice(i, i + 300), day: dayKey(new Date()) }) }).catch(() => null);
  }
}
