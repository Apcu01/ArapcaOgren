import { siteOrigin } from './site';

/* IndexNow: yeni ya da değişen sayfayı Bing, Yandex ve protokole katılan diğer arama motorlarına anında bildirir.
   ChatGPT'nin web araması büyük ölçüde Bing dizinini kullandığı için yeni dersler oraya da hızlı ulaşır.
   Anahtar gizli değildir: protokol gereği herkese açık bir adreste (/indexnow.txt) yayımlanır ve alan adının sahibi olduğumuzu kanıtlar. */
export const INDEXNOW_KEY = '298d6d0665c9da310e82a7ae9d8faef4';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

/** Yalnızca yayındaki https sitede çalışır; yerel geliştirmede ve testlerde hiçbir şey göndermez */
export function indexNowEnabled(origin = siteOrigin()) {
  return origin.startsWith('https://') && !/localhost|127\.0\.0\.1/.test(origin) && process.env.NODE_ENV === 'production';
}

/** Adresleri gönderir (en çok 10 000). Hata siteyi etkilemesin diye sessizce yutulur, yalnızca günlüğe yazılır. */
export async function submitIndexNow(paths: string[], origin = siteOrigin()) {
  const urls = [...new Set(paths)].map((p) => (p.startsWith('http') ? p : origin + p)).slice(0, 10_000);
  if (!urls.length) return 0;
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(origin).host, key: INDEXNOW_KEY, keyLocation: `${origin}/indexnow.txt`, urlList: urls }),
    signal: AbortSignal.timeout(10_000)
  });
  // 200 ve 202 kabul; 403 anahtar dosyası henüz yayında değil, 422 adresler bu alan adına ait değil demektir
  if (!res.ok) throw new Error(`IndexNow ${res.status}`);
  return urls.length;
}

/** Yönetim panelinden yayına alma ve kaydetmelerde çağrılır: isteği bekletmez */
export function pingIndexNow(...paths: string[]) {
  if (!indexNowEnabled()) return;
  submitIndexNow(paths).catch((e) => console.warn('IndexNow bildirimi gönderilemedi:', (e as Error).message));
}
