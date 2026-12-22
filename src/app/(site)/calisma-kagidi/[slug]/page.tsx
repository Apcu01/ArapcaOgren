import Link from 'next/link';
import { notFound } from 'next/navigation';
import Worksheet, { LetterSheet, type SheetLetter } from '@/components/Worksheet';
import { LETTERS } from '@/lib/alphabet';
import { READY_LISTS, readyList } from '@/lib/ready-lists';
import { NOINDEX, pageMeta } from '@/lib/seo';
import { readyWords } from '@/lib/words';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ slug: 'harfler' }, ...READY_LISTS.map((l) => ({ slug: l.slug }))];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === 'harfler') return pageMeta({ title: 'Arap harfleri yazma föyü: yazdırılabilir PDF', description: '28 Arap harfinin tek başına, başta, ortada ve sonda yazılışı. Silik örneklerin üstünden giderek yazmayı öğren; yazdır ya da PDF kaydet.', path: '/calisma-kagidi/harfler' });
  const l = readyList(slug);
  if (!l) return { title: 'Liste bulunamadı', robots: { index: false } };
  // Kelimeler /hazir-listeler sayfasındakiyle aynı: arama sonuçlarında o sayfa çıksın
  return { ...pageMeta({ title: `${l.title}: Arapça çalışma kâğıdı`, description: `${l.title} konusunda yazdırılabilir Arapça alıştırma kâğıdı.`, path: `/calisma-kagidi/${l.slug}` }), robots: NOINDEX };
}

const Z = '\u200D';
const NO_JOIN = 'ادذرزو';

export default async function WorksheetPage({ params }: Props) {
  const { slug } = await params;
  const l = slug === 'harfler' ? null : readyList(slug);
  if (slug !== 'harfler' && !l) notFound();
  const words = l ? await readyWords(l.words) : [];
  const letters: SheetLetter[] = LETTERS.map(([ch, name]) => ({
    ch, name,
    // Kendinden sonrakine bitişmeyen harflerin başta ve ortada ayrı biçimi yoktur
    forms: NO_JOIN.includes(ch) ? [['tek', ch], ['sonda', Z + ch]] : [['başta', ch + Z], ['ortada', Z + ch + Z], ['sonda', Z + ch]]
  }));
  return (
    <div className="print-wrap max-w-[860px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-6">
      <div className="no-print flex flex-col gap-3">
        <Link href="/calisma-kagidi" className="self-start text-sm text-mute hover:text-ink">← Çalışma kâğıtları</Link>
        <h1 className="m-0 text-[30px] sm:text-[38px] leading-tight font-bold tracking-tight">{l ? `${l.title}: çalışma kâğıdı` : 'Arap harfleri yazma föyü'}</h1>
        {l
          ? <p className="m-0 text-mute">Kelimeleri kart ve oyunlarla da çalışabilirsin: <Link href={`/hazir-listeler/${l.slug}`}>{l.title} listesi</Link></p>
          : <p className="m-0 text-mute">Harflerin sesini dinlemek ve ekranda çizmek için <Link href="/alfabe">Alfabe</Link> sayfasına bak.</p>}
      </div>
      {l ? <Worksheet title={l.title} words={words.map(({ ar, tl, tr }) => ({ ar, tl, tr }))} /> : <LetterSheet letters={letters} />}
    </div>
  );
}
