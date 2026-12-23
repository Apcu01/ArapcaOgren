import type { Activity, ActType, Topic } from './types';

/* ---------- Metin yardımcıları (eski common.js ile aynı davranış) ---------- */
export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const AR_RE = /[؀-ۿ]/;
export const isAr = (s: unknown) => AR_RE.test(String(s || ''));
/** Görünmez biçim karakterleri (sıfır genişlikli boşluk, yön işaretleri, BOM): kopyala-yapıştırla gelir, eşleştirmeyi ve ses bulmayı bozar */
export const INVISIBLE_RE = /[\u00AD\u061C\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;
/** Kullanıcıdan gelen metni temizler: görünmez karakterler atılır, harfler birleşik biçime (NFC) getirilir */
export const cleanText = (s: unknown) => String(s ?? '').replace(INVISIBLE_RE, '').normalize('NFC');
export const strip = (s: unknown) => String(s || '').replace(INVISIBLE_RE, '').replace(/[ً-ٰٟـ]/g, '');
export const normAr = (s: unknown) => strip(s).replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
/** Ses kaydı eşleştirme anahtarı: harekesiz, noktalamasız, tek boşluklu Arapça */
export const audioKey = (s: unknown) => normAr(s).replace(/[؟،؛.!?,:;"'()]/g, '').replace(/\s+/g, ' ').trim().slice(0, 191);

/* Harekesi farklı, harfleri aynı kelimeler (مِنْ / مَنْ, كَمْ / ـكُمْ) harekesiz anahtarda tek kaydı paylaşır.
   Bunlara ayrıca "v:" önekli harekeli anahtarla kayıt üretilir; çalarken önce harekeli anahtara, yoksa harekesize bakılır.
   Harekeli anahtarda tenvin kendi harekesine iner, cezm ve hançer elif atılır (yazımdaki küçük farklar ayrı kayıt istemesin). */
const TANWIN: Record<string, string> = { 'ً': 'َ', 'ٌ': 'ُ', 'ٍ': 'ِ' };
const vocBody = (s: unknown) => String(s || '').replace(INVISIBLE_RE, '').normalize('NFC').replace(/ـ/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ًٌٍ]/g, (m) => TANWIN[m]).replace(/[ْٰ]/g, '')
  .replace(/[؟،؛.!?,:;"'()]/g, '').replace(/\s+/g, ' ').trim();
export const vocKey = (s: unknown) => ('v:' + vocBody(s)).slice(0, 191);

/** Her harfin harekesi (a/u/i ya da boş), cezmi, şeddesi ve medli elif (آ) olup olmadığı; harf dizisi audioKey ile aynı sırada */
function vowelSlots(s: unknown) {
  const out: { v: string; o: boolean; sh: boolean; md: boolean }[] = [];
  const body = String(s || '').replace(INVISIBLE_RE, '').normalize('NFC').replace(/ـ/g, '').replace(/[؟،؛.!?,:;"'()]/g, '').replace(/\s+/g, ' ').trim();
  const last = () => out[out.length - 1];
  for (const ch of body) {
    const v = ch === 'َ' || ch === 'ً' ? 'a' : ch === 'ُ' || ch === 'ٌ' ? 'u' : ch === 'ِ' || ch === 'ٍ' ? 'i' : '';
    if (v) { if (out.length) last().v = v; }
    else if (ch === 'ْ') { if (out.length) last().o = true; }
    else if (ch === 'ّ') { if (out.length) last().sh = true; }
    else if (!/[ً-ٰٟ]/.test(ch)) out.push({ v: '', o: false, sh: false, md: ch === 'آ' });
  }
  return out;
}

/** İki yazım farklı kelime mi: ikisinde de harekesi yazılı bir harfte hareke farklıysa, birinde şedde varken
   ötekinde harekeli ya da cezmli şeddesiz harf varsa (سَلْ / سَلَّ), ya da birinde medli elif ötekinde harekeli elif varsa (أَب / آب) evet.
   Eksik harekeli yazımlar (مُشتَري / مُشْتَرِي) aynı kelime sayılır. */
export function vocConflict(a: string, b: string) {
  if (audioKey(a) !== audioKey(b)) return false;
  const x = vowelSlots(a), y = vowelSlots(b);
  if (x.length !== y.length) return false;
  const marked = (p: (typeof x)[number]) => !!p.v || p.o;
  for (let i = 0; i < x.length; i++) {
    const p = x[i], q = y[i];
    if (p.v && q.v && p.v !== q.v) return true;
    if (p.sh !== q.sh && marked(p) && marked(q)) return true;
    if (p.md !== q.md && (p.md ? q.v : p.v)) return true;
  }
  return false;
}
export const normTr = (s: unknown) =>
  String(s || '').toLocaleLowerCase('tr').replace(/[âà]/g, 'a').replace(/[îì]/g, 'i').replace(/[ûù]/g, 'u').replace(/[''ʿʾ-]/g, '');
/** Arama anahtarı: Türkçe harfler sadeleşir (sıfat = sifat), boşluk ve tireler yok sayılır (harf-i cer = harficer) */
export const searchKey = (s: unknown) =>
  normTr(s).replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]/g, '');
const LATIN = /[A-Za-zÇĞİÖŞÜçğıöşüâîû]/;
/* Metindeki Arapça parçalar ayrı sarılır. Kök yazımındaki tire (ك-ت-ب) parçanın içindedir: dışarıda kalırsa her harf ayrı
   sarılır ve kök soldan sağa, yani ters dizilir. AR_PART Türkçe cümlenin içindeki parçadır: harfle başlar, harfle ya da ؟ ile
   biter; baştaki ve sondaki virgül Türkçe cümleye aittir. */
const AR_RUN = /[\u0600-\u06FF](?:[\u0600-\u06FF\s]|[-–](?=[\u0621-\u06D3]))*[\u0600-\u06FF]|[\u0600-\u06FF]/g;
const AR_PART = /[\u0621-\u06D3](?:[\u0600-\u06FF\s]|[-–](?=[\u0621-\u06D3]))*[\u0621-\u06FF\u061F]|[\u0621-\u06D3\u061F]/g;

export function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** HTML üreten yardımcılar; harekeli/harekesiz gösterim ayara bağlı */
export function makeText(harakat: boolean) {
  const showAr = (s: string) => (harakat ? s : strip(s));
  const ar = (text: string, cls = '') =>
    `<span class="ar ${cls}" lang="ar" dir="rtl" data-v="${esc(text)}">${esc(showAr(text))}</span>`;
  const run = (s: string, cls: string) => ar(s, /[-–]/.test(s) ? `${cls} whitespace-nowrap` : cls);
  /* Türkçe metinde virgülle ayrılmış kısa parçalar (لَمْ، لَا) cümle değil listedir: her biri ayrı sarılır ki Türkçe cümlenin
     yönünde dizilsin ve ardından gelen açıklama doğru kelimenin yanında kalsın. Uzun parçalar cümledir, bölünmez. */
  const wrap = (s: string, cls: string, mixed: boolean) =>
    !mixed ? s.replace(AR_RUN, (m) => run(m, cls)) : s.replace(AR_PART, (m) => {
      const parts = m.split(/(\s*[،؛]\s*)/);
      if (parts.some((p, i) => i % 2 === 0 && p.split(/\s+/).length > 2)) return run(m, cls);
      return parts.map((p, i) => (i % 2 ? p : run(p, cls))).join('');
    });
  // {{...}} işaretli ve işaretsiz Arapçayı sarar (içerik güvenilir ders verisidir, HTML içerebilir)
  const rich = (html: string | undefined | null, cls = '') => {
    const v = String(html || '');
    const mixed = LATIN.test(v.replace(/<[^>]*>|&[#\w]+;/g, ' '));
    return v
      .split(/(\{\{.+?\}\})/)
      .map((part) => {
        const m = part.match(/^\{\{(.+)\}\}$/);
        return m ? ar(m[1], cls) : wrap(part, cls, mixed);
      })
      .join('');
  };
  const text = (s: unknown, cls = '') => {
    const v = String(s ?? '');
    if (v.includes('{{')) return rich(v, cls);
    if (!isAr(v)) return esc(v);
    return wrap(esc(v), cls, LATIN.test(v));
  };
  const auto = (s: unknown, cls = '') => {
    const v = String(s ?? '');
    return isAr(v) && !LATIN.test(v) ? ar(v, cls) : text(v, cls);
  };
  return { showAr, ar, rich, text, auto };
}
export type TextFns = ReturnType<typeof makeText>;

/* ---------- Etkinlik türleri ---------- */
export const TYPE: Record<ActType, { label: string; kind: string }> = {
  flash: { label: 'Kelime kartları', kind: 'Kelime' },
  match: { label: 'Eşleştirme', kind: 'Eşleştirme' },
  mc: { label: 'Çoktan seçmeli', kind: 'Alıştırma' },
  fill: { label: 'Boşluk doldurma', kind: 'Alıştırma' },
  order: { label: 'Cümle kurma', kind: 'Alıştırma' },
  tf: { label: 'Doğru / Yanlış', kind: 'Alıştırma' },
  listen: { label: 'Dinle ve seç', kind: 'Dinleme' },
  test: { label: 'Konu testi', kind: 'Test' },
  clock: { label: 'Sınırsız pratik', kind: 'Pratik' },
  speak: { label: 'Telaffuz', kind: 'Konuşma' },
  dictate: { label: 'Dikte', kind: 'Dinleme' },
  harakat: { label: 'Hareke koy', kind: 'Yazı' },
  endless: { label: 'Sınırsız pratik', kind: 'Pratik' }
};

/** Dikte etkinliğinde sorulan en fazla kelime */
export const DICTATE_MAX = 10;
/** Ders sayfasındaki ek dikte (ilerleme yüzdesine sayılmaz, kaydı bu anahtarla tutulur) */
export const DICTATE_KEY = 'dikte';
/** Hareke koyma: en fazla kelime, ders sayfasındaki ek pratik anahtarı ve kelimenin uygun olması için en az sorulan harf */
export const HARAKAT_MAX = 8;
export const HARAKAT_KEY = 'hareke';
export const HARAKAT_MIN_LETTERS = 2;

/** Telaffuz etkinliğinde sorulan en fazla kelime */
export const SPEAK_MAX = 8;

/** blitz: sınırsız pratik 60 saniye meydan okumayla açılır. redo: yalnızca yanlışların tekrarı; asıl etkinliği taşır, skoru kaydedilmez */
export type ActView = Activity & { count: number; meta: string; mins: number; blitz?: boolean; redo?: ActView };

/** Etkinlik listesi + kart bilgileri (dinleme etkinliği item'sızsa kelimelerden üretilir) */
export function actsOf(t: Pick<Topic, 'acts' | 'words'> & { autoListen?: boolean }): ActView[] {
  const list: Activity[] = t.acts.map((a) => ({ ...a }));
  if (t.autoListen && (t.words || []).length >= 4 && !list.some((a) => a.type === 'listen')) {
    const listen: Activity = { id: '', type: 'listen', title: 'Dinle ve anlamını seç', desc: 'Kelimeyi dinle, Türkçe anlamını bul. Kulağını Arapçaya alıştır.', glyph: 'اِسْمَعْ', auto: true };
    const ti = list.findIndex((a) => a.type === 'test');
    if (ti === -1) list.push(listen); else list.splice(ti, 0, listen);
  }
  return list.map((a, i) => {
    const id = a.id || a.type + i;
    const items = a.items || [];
    let count = a.type === 'flash' ? (a.items || t.words || []).length
      : a.type === 'listen' && !a.items?.length ? Math.min(10, (t.words || []).length)
      : a.type === 'speak' ? Math.min(SPEAK_MAX, (a.items?.length ? a.items : t.words || []).length)
      : a.type === 'dictate' ? Math.min(DICTATE_MAX, (a.items?.length ? a.items : t.words || []).length)
      : a.type === 'harakat' ? Math.min(HARAKAT_MAX, (a.items?.length ? a.items : t.words || []).length)
      : items.length;
    let meta = a.type === 'flash' ? count + ' kart' : a.type === 'speak' || a.type === 'dictate' || a.type === 'harakat' ? count + ' kelime' : a.type === 'match' ? count + ' çift' : count + ' soru';
    let mins = Math.max(3, Math.round(count * (a.type === 'flash' ? 0.35 : 0.55)));
    if (a.type === 'clock' || a.type === 'endless') { count = 0; meta = 'Sınırsız soru'; mins = 5; }
    return { ...a, id, count, meta, mins };
  });
}

export const dayKey = (d: Date) =>
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

export function streakOf(days: string[]) {
  const set = new Set(days);
  const d = new Date();
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
