import Link from 'next/link';
import LinkRows from '@/components/LinkRows';
import { esc } from '@/lib/text';
import { getWordPages, type WordPage } from '@/lib/words';
import { pageMeta } from '@/lib/seo';
import type { CSSProperties } from 'react';

export const metadata = pageMeta({
  title: 'Arapça kelimeler ve anlamları',
  description: 'Arapça kelimelerin anlamları, okunuşları, harekeli yazılışları ve kökleri. Selamlaşmalar, meslekler, fiiller, sıfatlar, ev eşyaları ve daha fazlası, sesli.',
  path: '/kelime'
});

// Bir satır: okunuş, anlam ve Arapçası. Görünüm sınıfları her satırda yinelenmesin diye listenin kendisinde (ROWS)
const row = (w: WordPage) => `<li><a href="/kelime/${esc(w.slug)}"><span><b>${esc(w.tl)}</b> ${esc(w.tr.split(',')[0])}</span><i lang="ar" dir="rtl">${esc(w.ar)}</i></a></li>`;
const ROWS = 'm-0 p-0 list-none grid gap-x-6 gap-y-1 grid-cols-[repeat(auto-fill,minmax(min(250px,100%),1fr))] '
  + '[&_a]:flex [&_a]:items-baseline [&_a]:justify-between [&_a]:gap-3 [&_a]:py-1.5 [&_a]:border-b [&_a]:border-line4 [&_a]:text-ink [&_a:hover_b]:text-acct [&_a:hover_i]:text-acct '
  + '[&_span]:flex-1 [&_span]:min-w-0 [&_span]:truncate [&_span]:text-sm [&_span]:leading-6 [&_span]:text-mute2 [&_b]:text-base [&_b]:font-semibold [&_b]:text-ink '
  + '[&_i]:not-italic [&_i]:font-ar [&_i]:text-[18px] [&_i]:min-w-0 [&_i]:max-w-[55%] [&_i]:truncate';
/* Ekran dışındaki harfler yerleştirilmez. Satırlar aynı boyda (44 px) olduğu için bölümün boyu bilinir: harf bağlantıları ve geri
   tuşu doğru yeri bulur. Sütun sayısı ızgaranınkiyle aynı: 556 px'e kadar 1, 846 px'e kadar 2, sonrası 3. */
const LATER = 'scroll-mt-6 flex flex-col gap-3 [content-visibility:auto] [contain-intrinsic-block-size:auto_var(--h1)] '
  + 'min-[556px]:[contain-intrinsic-block-size:auto_var(--h2)] min-[846px]:[contain-intrinsic-block-size:auto_var(--h3)]';
const heights = (n: number) => Object.fromEntries([1, 2, 3].map((c) => ['--h' + c, Math.ceil(n / c) * 44 + 40 + 'px'])) as CSSProperties;

// Bütün kelime sayfalarının dizini (okunuşa göre alfabetik): hem ziyaretçiler hem arama motorları için
export default async function WordIndexPage() {
  const words = await getWordPages();
  const groups = new Map<string, typeof words>();
  for (const w of words) {
    const k = w.slug[0]?.toLocaleUpperCase('tr') || '#';
    groups.set(k, [...(groups.get(k) || []), w]);
  }
  const letters = [...groups.keys()].sort((a, b) => a.localeCompare(b, 'tr'));
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Arapça kelimeler</span>
        <h1 className="m-0 text-[36px] sm:text-[44px] font-bold tracking-tight leading-tight">{words.length} Arapça kelime ve anlamı</h1>
        <p className="m-0 text-mute text-lg max-w-[700px]">Her kelimenin harekeli yazılışı, okunuşu, anlamı, kökü ve sesli telaffuzu. Aradığın kelimenin yazımından emin değilsen <Link href="/kelime-bul">Kelime bul</Link> ile duyduğun gibi yazarak arayabilirsin.</p>
      </div>
      <nav aria-label="Harfler" className="flex flex-wrap gap-1.5">
        {letters.map((l) => <a key={l} href={`#harf-${l}`} className="w-9 h-9 rounded-lg bg-s2 border border-line2 text-soft font-bold inline-flex items-center justify-center hover:border-lineh hover:text-ink">{l}</a>)}
      </nav>
      {letters.map((l) => (
        <section key={l} id={`harf-${l}`} className={LATER} style={heights(groups.get(l)!.length)}>
          <h2 className="m-0 text-2xl font-bold text-acct">{l}</h2>
          <LinkRows className={ROWS} html={groups.get(l)!.map(row).join('')} />
        </section>
      ))}
    </div>
  );
}
