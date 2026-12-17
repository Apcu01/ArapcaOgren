/* Ziyaretçinin siteye nereden geldiği. Tarayıcı, sekmedeki ilk sayfa görüntülemesiyle birlikte
   yönlendiren sitenin adını (document.referrer) ya da bağlantıdaki utm_source değerini gönderir;
   yönetim panelindeki büyüme sayfası bunları kaynaklara ayırır. */

export type SourceKind = 'search' | 'ai' | 'social' | 'direct' | 'site' | 'campaign';
export const KIND_LABEL: Record<SourceKind, string> = {
  search: 'Arama motoru',
  ai: 'Yapay zekâ',
  social: 'Sosyal medya ve mesajlaşma',
  direct: 'Doğrudan',
  site: 'Başka site',
  campaign: 'Kampanya bağlantısı'
};

/** Doğrudan gelişlerde (adres çubuğu, yer imi, uygulama) saklanan değer */
export const DIRECT = 'direct';
/** utm_source ile gelen değerler bu önekle saklanır */
export const UTM = 'utm:';

// Sıra önemli: gemini.google.com Google aramasından önce gelmeli
const RULES: [RegExp, string, SourceKind][] = [
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$|^chatgpt$/, 'ChatGPT', 'ai'],
  [/(^|\.)perplexity\.ai$|^perplexity$/, 'Perplexity', 'ai'],
  [/(^|\.)gemini\.google\.com$|^(gemini|bard)$/, 'Gemini', 'ai'],
  [/(^|\.)copilot\.microsoft\.com$|^copilot$/, 'Copilot', 'ai'],
  [/(^|\.)claude\.ai$|^claude$/, 'Claude', 'ai'],
  [/(^|\.)(deepseek\.com|chat\.deepseek\.com)$|^deepseek$/, 'DeepSeek', 'ai'],
  [/(^|\.)grok\.com$|^grok$/, 'Grok', 'ai'],
  [/(^|\.)google\.[a-z.]+$|^com\.google\.android\.(googlequicksearchbox|gm)$|^google$/, 'Google', 'search'],
  [/(^|\.)bing\.com$|^bing$/, 'Bing', 'search'],
  [/(^|\.)yandex\.[a-z.]+$|^ya\.ru$|^yandex$/, 'Yandex', 'search'],
  [/(^|\.)duckduckgo\.com$|^duckduckgo$/, 'DuckDuckGo', 'search'],
  [/(^|\.)yahoo\.[a-z.]+$/, 'Yahoo', 'search'],
  [/(^|\.)ecosia\.org$/, 'Ecosia', 'search'],
  [/(^|\.)search\.brave\.com$/, 'Brave Search', 'search'],
  [/(^|\.)(whatsapp\.com|whatsapp\.net|wa\.me)$|^com\.whatsapp$|^whatsapp$/, 'WhatsApp', 'social'],
  [/(^|\.)instagram\.com$|^com\.instagram\.android$|^instagram$|^ig$/, 'Instagram', 'social'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$|^com\.facebook\.katana$|^(facebook|fb)$/, 'Facebook', 'social'],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$|^(twitter|x)$/, 'X (Twitter)', 'social'],
  [/(^|\.)(youtube\.com|youtu\.be)$|^com\.google\.android\.youtube$|^youtube$/, 'YouTube', 'social'],
  [/(^|\.)(t\.me|telegram\.org|telegram\.me)$|^org\.telegram\.messenger$|^telegram$/, 'Telegram', 'social'],
  [/(^|\.)tiktok\.com$|^tiktok$/, 'TikTok', 'social'],
  [/(^|\.)reddit\.com$|^reddit$/, 'Reddit', 'social'],
  [/(^|\.)eksisozluk\.com$|^eksi$/, 'Ekşi Sözlük', 'social'],
  [/(^|\.)linkedin\.com$|^lnkd\.in$|^linkedin$/, 'LinkedIn', 'social'],
  [/(^|\.)pinterest\.[a-z.]+$|^pinterest$/, 'Pinterest', 'social'],
  [/(^|\.)discord(app)?\.com$|^discord$/, 'Discord', 'social']
];

export type Source = { label: string; kind: SourceKind };

/** Saklanan değerden (alan adı, utm:değer ya da direct) kaynak adı ve türü */
export function classify(ref: string | null | undefined): Source {
  const raw = (ref || '').trim().toLowerCase();
  if (!raw || raw === DIRECT) return { label: 'Doğrudan', kind: 'direct' };
  const utm = raw.startsWith(UTM);
  const v = (utm ? raw.slice(UTM.length) : raw).replace(/^www\./, '');
  for (const [re, label, kind] of RULES) if (re.test(v)) return { label, kind };
  if (utm) return { label: v || 'Kampanya', kind: 'campaign' };
  return { label: v, kind: 'site' };
}

/** Tarayıcıda: sekmenin ilk sayfasında gönderilecek kaynak değeri. Siteden yeni sekmede açılan sayfa giriş sayılmaz (null). */
export function entryRef(referrer: string, search: string, ownHost: string): string | null {
  const utm = new URLSearchParams(search).get('utm_source')?.trim().toLowerCase();
  if (utm) return (UTM + utm.replace(/[^a-z0-9._-]/g, '')).slice(0, 120);
  if (!referrer) return DIRECT;
  try {
    const host = new URL(referrer).host.toLowerCase();
    if (!host) return DIRECT;
    if (host === ownHost.toLowerCase()) return null;
    return host.slice(0, 120);
  } catch { return DIRECT; }
}
