import 'server-only';
import { createHash } from 'node:crypto';
import { cache } from 'react';
import { db, schema } from '@/db';
import { buildAudioMap } from './audio-map';
import { buildSafe, cached } from './cache';
import { getWordIndex } from './words';

/** Yüklenmiş ses kayıtlarının eşlemesi: metin anahtarı -> kayıt numarası (0: bkz. audio-map.ts) */
export const getAudioMap = cache((): Promise<Record<string, number>> => buildSafe(() => cached('audio:map', async () => {
  const [rows, words] = await Promise.all([db.select({ id: schema.audio.id, k: schema.audio.textKey, text: schema.audio.text }).from(schema.audio), getWordIndex()]);
  return buildAudioMap(rows, words.flatMap((w) => (w.muAr ? [w.ar, w.muAr] : [w.ar])));
}), {}));

/* Eşleme sayfalara gömülmez (her sayfada ~160 KB'tı): tarayıcı /api/audio/map?v=SÜRÜM adresinden bir kez indirir.
   Sürüm eşlemenin içeriğinden üretilir; ses eklenip silindikçe değişir, aynı sürümün içeriği hiç değişmez. */
const versions = new WeakMap<object, string>();
export function audioVersion(map: Record<string, number>) {
  let v = versions.get(map);
  if (!v) {
    v = createHash('sha1').update(JSON.stringify(map)).digest('base64url').slice(0, 16);
    versions.set(map, v);
  }
  return v;
}
export const getAudioVersion = cache(async () => audioVersion(await getAudioMap()));

export const AUDIO_MIMES = ['audio/mpeg', 'audio/mp3', 'audio/ogg', 'audio/webm', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/aac', 'audio/x-m4a'];
export const AUDIO_MAX_BYTES = 2 * 1024 * 1024;
