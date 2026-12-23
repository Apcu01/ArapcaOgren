'use client';

/* "Listeye ekle": Kelime bul, sözlük ve kelime sayfalarından bir kelimeyi kişisel listeye ekler.
   Misafirde pencere açılmaz: kelime bu tarayıcıya kaydedilir (src/lib/saved.ts), hesap açılınca listeye aktarılır. */
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../AppProvider';
import { I, Raw } from '../icons';
import { jsonFetch } from './useList';
import { removeSaved, saveWord, useIsSaved } from '@/lib/saved';
import type { ListSummary } from '@/lib/study';

type Word = { ar: string; tl?: string; tr: string };

// Sayfa içinde birden çok düğme aynı listeyi paylaşsın
let cache: { at: number; lists: ListSummary[] } | null = null;
async function myLists(force = false) {
  if (!force && cache && Date.now() - cache.at < 60_000) return cache.lists;
  const r = await jsonFetch<{ lists: ListSummary[] }>('/api/lists');
  if (!r.ok) return null;
  cache = { at: Date.now(), lists: r.data.lists };
  return cache.lists;
}

/** Pencerenin genişliği (px) ve ekran kenarına en az uzaklığı */
const W = 270, EDGE = 12;

/** big: kelime sayfasındaki ana düğme; compact: yalnızca + simgesi */
export default function AddToList({ word, className = '', compact = false, big = false }: { word: Word; className?: string; compact?: boolean; big?: boolean }) {
  const { user, session, toast } = useApp();
  const guest = session === 'ready' && !user;
  const saved = useIsSaved(word.ar) && guest;
  const [open, setOpen] = useState(false);
  const [lists, setLists] = useState<ListSummary[] | null>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const [left, setLeft] = useState(0);
  // Pencere düğmenin sağına hizalanır, ekranın dışında kalacaksa içeri kaydırılır (telefonda düğme çoğu sayfada solda)
  function toggle() {
    if (guest) {
      if (saved) { removeSaved(word.ar); toast('Kayıttan çıkarıldı.'); }
      else toast(saveWord({ ar: word.ar, tl: word.tl || '', tr: word.tr }) ? 'Kaydedildi. Kelimelerin bu tarayıcıda, Listelerim sayfasında durur.' : 'Kaydedilemedi: bu tarayıcıda yer kalmadı. Hesap açarsan kelimelerin hesabında saklanır.');
      return;
    }
    const r = box.current?.getBoundingClientRect();
    if (r) setLeft(Math.max(EDGE, Math.min(r.right - W, document.documentElement.clientWidth - W - EDGE)) - r.left);
    setOpen(!open);
  }

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (box.current && !e.composedPath().includes(box.current)) setOpen(false); };
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', h);
    document.addEventListener('keydown', k);
    if (user) myLists().then((l) => setLists(l ?? []));
    return () => { document.removeEventListener('click', h); document.removeEventListener('keydown', k); };
  }, [open, user]);

  const item = { ar: word.ar, tl: word.tl || '', tr: word.tr, note: '' };
  async function add(l: ListSummary) {
    setBusy(true);
    const r = await jsonFetch<{ added: boolean }>(`/api/lists/${l.id}/study`, { method: 'POST', body: JSON.stringify({ action: 'add', item }) });
    setBusy(false);
    if (!r.ok) { toast(r.error); return; }
    toast(r.data.added ? `"${l.title}" listesine eklendi.` : `Bu kelime zaten "${l.title}" listesinde.`);
    cache = null;
    setOpen(false);
  }
  async function create() {
    const title = name.trim();
    if (!title) return;
    setBusy(true);
    const r = await jsonFetch<{ id: number }>('/api/lists', { method: 'POST', body: JSON.stringify({ title, description: '', items: [item] }) });
    setBusy(false);
    if (!r.ok) { toast(r.error); return; }
    toast(`"${title}" listesi oluşturuldu ve kelime eklendi.`);
    cache = null; setName(''); setOpen(false);
  }

  return (
    <span ref={box} className={`relative inline-flex ${className}`}>
      <button type="button" onClick={toggle} aria-expanded={guest ? undefined : open} aria-pressed={guest && compact ? saved : undefined}
        aria-label={compact ? `${word.tr}: ${guest ? 'kaydet' : 'listeye ekle'}` : undefined} title={guest ? (saved ? 'Kayıtlı: çıkarmak için dokun' : 'Kaydet') : 'Listeye ekle'}
        className={compact
          ? `w-9 h-9 rounded-full hover:text-ink hover:bg-s5 flex items-center justify-center ${saved ? 'text-acct' : 'text-faint'}`
          : `${big ? 'h-12 w-full px-2 sm:px-5 rounded-xl text-[15px] gap-2 justify-center' : 'px-2.5 py-1 rounded-full text-xs gap-1.5'} border font-semibold inline-flex items-center ${saved ? 'bg-chip border-chipln text-acct' : 'bg-s2 border-line3 text-soft hover:text-ink hover:border-lineh'}`}>
        <Raw html={(saved ? I.check : I.plus)(compact || big ? 17 : 13)} />{!compact && (saved ? ' Kayıtlı' : big || guest ? ' Kaydet' : ' Listeye ekle')}
      </button>
      {open && (
        <span style={{ left, width: W }} className="absolute z-40 top-full mt-2 p-2 rounded-2xl bg-s4 border border-line3 shadow-2xl flex flex-col gap-1 text-left">
          {!user ? (
            <span className="px-3 py-2 text-sm text-mute">Yükleniyor</span>
          ) : (
            <>
              <span className="px-3 pt-1.5 pb-1 text-xs font-bold tracking-[.1em] uppercase text-lab">Listeye ekle</span>
              {lists === null && <span className="px-3 py-2 text-sm text-mute">Yükleniyor</span>}
              <span className="max-h-[220px] overflow-y-auto flex flex-col">
                {lists?.map((l) => (
                  <button key={l.id} type="button" disabled={busy} onClick={() => add(l)} className="flex items-center justify-between gap-2 px-3 h-10 rounded-lg text-sm text-soft hover:text-ink hover:bg-s5 text-left">
                    <span className="truncate font-semibold">{l.title}</span><span className="text-xs text-faint shrink-0">{l.count}</span>
                  </button>
                ))}
              </span>
              <form onSubmit={(e) => { e.preventDefault(); create(); }} className="flex gap-1.5 p-1.5 border-t border-line mt-1 pt-2">
                <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder="Yeni liste adı" aria-label="Yeni liste adı"
                  className="flex-1 min-w-0 h-9 px-3 rounded-lg bg-s2 border border-line3 text-ink text-sm outline-hidden focus:border-acc" />
                <button type="submit" disabled={busy || !name.trim()} className="h-9 px-3 rounded-lg bg-acc text-onacc text-sm font-bold disabled:opacity-50">Oluştur</button>
              </form>
            </>
          )}
        </span>
      )}
    </span>
  );
}
