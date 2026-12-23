import { audioKey, vocConflict, vocKey } from './text';

/* Ses eşlemesi: metin anahtarı -> kayıt numarası (bkz. vocKey, text.ts). Bir kelimenin kendi kaydı yoksa harekesiz anahtardaki kayıt çalınır;
   ama o kayıt harfleri aynı başka bir kelimeninse (شِعْر "şiir" / شَعْر "saç") yanlış okunuş öğretir. Böyle kelimelerin harekeli anahtarına
   0 yazılır: kayıt çalınmaz, cihazın Arapça sesi okur. Kelimenin kendi kaydı üretilince (npm run audio:generate) numarası gelir. */
export function buildAudioMap(rows: { id: number; k: string; text: string }[], words: string[]): Record<string, number> {
  const map: Record<string, number> = Object.fromEntries(rows.map((r) => [r.k, r.id]));
  const said = new Map(rows.map((r) => [r.k, r.text]));
  for (const w of words) {
    const vk = vocKey(w), other = said.get(audioKey(w));
    if (other && !(vk in map) && vocConflict(w, other)) map[vk] = 0;
  }
  return map;
}

/** Metnin kayıt numarası; yoksa ya da kayıt başka bir kelimeninse 0 */
export const recordOf = (map: Record<string, number>, text: string) => map[vocKey(text)] ?? map[audioKey(text)] ?? 0;
