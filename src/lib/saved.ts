/* Misafirin kaydettiği kelimeler: hesap açmadan "Kaydet" denen kelime bu tarayıcıda durur, Listelerim sayfasında görünür.
   Giriş yapınca "Kaydettiğim kelimeler" listesine aktarılır (AuthForm, mergeGuestProgress). */
import { useSyncExternalStore } from 'react';
import { SAVED_MAX } from './study';

export type SavedWord = { ar: string; tl: string; tr: string };
const KEY = 'arblearn:saved-words';

const NONE: SavedWord[] = [];
let list: SavedWord[] | null = null;
const subs = new Set<() => void>();

function load(): SavedWord[] {
  try {
    const l = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(l) ? l.filter((x) => x && typeof x.ar === 'string' && typeof x.tr === 'string').map((x) => ({ ar: x.ar, tl: String(x.tl || ''), tr: x.tr })).slice(0, SAVED_MAX) : NONE;
  } catch { return NONE; }
}
export const readSaved = () => (list ??= load());

function write(next: SavedWord[]) {
  list = next;
  subs.forEach((f) => f());
  try { if (next.length) localStorage.setItem(KEY, JSON.stringify(next)); else localStorage.removeItem(KEY); return true; } catch { return false; }
}
/** Kaydeder; yer kalmadıysa ya da tarayıcı saklayamıyorsa false */
export function saveWord(w: SavedWord) {
  const l = readSaved();
  if (l.some((x) => x.ar === w.ar)) return true;
  return l.length < SAVED_MAX && write([{ ar: w.ar, tl: w.tl, tr: w.tr }, ...l]);
}
export const removeSaved = (ar: string) => { write(readSaved().filter((x) => x.ar !== ar)); };
export const clearSaved = () => { write(NONE); };

function subscribe(f: () => void) {
  // Başka sekmede kaydedilen de görünsün
  const other = (e: StorageEvent) => { if (e.key === KEY || e.key === null) { list = null; f(); } };
  subs.add(f);
  window.addEventListener('storage', other);
  return () => { subs.delete(f); window.removeEventListener('storage', other); };
}
export const useSaved = () => useSyncExternalStore(subscribe, readSaved, () => NONE);
export const useIsSaved = (ar: string) => useSyncExternalStore(subscribe, () => readSaved().some((x) => x.ar === ar), () => false);
