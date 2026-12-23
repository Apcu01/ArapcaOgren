import Link from 'next/link';
import { notFound } from 'next/navigation';
import Worksheet, { LetterSheet, type SheetLetter } from '@/components/Worksheet';
import GradePage, { gradeMeta } from '@/components/school/GradePage';
import { LETTERS } from '@/lib/alphabet';
import { READY_LISTS, readyList } from '@/lib/ready-lists';
import { GRADES, gradeOf, gradeSlug, SCHOOL_UNITS, unitPdf, unitSlug } from '@/lib/school-units';
import { NOINDEX, pageMeta } from '@/lib/seo';
import { siteOrigin } from '@/lib/site';
import { readyWords } from '@/lib/words';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ slug: 'harfler' }, ...GRADES.map((g) => ({ slug: gradeSlug(g) })), ...READY_LISTS.map((l) => ({ slug: l.slug }))];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === 'harfler') return pageMeta({ title: 'Arap harfleri yazma föyü: yazdırılabilir PDF', description: '28 Arap harfinin tek başına, başta, ortada ve sonda yazılışı. Silik örneklerin üstünden giderek yazmayı öğren; yazdır ya da PDF kaydet.', path: '/calisma-kagidi/harfler' });
  const g = gradeOf(slug);
  if (g) return pageMeta(gradeMeta(g));
  const l = readyList(slug);
  if (!l) return { title: 'Liste bulunamadı', robots: { index: false } };
  const u = l.grade ? SCHOOL_UNITS.find((x) => unitSlug(x) === slug) : undefined;
  if (u) return { ...pageMeta({ title: `${u.grade}. sınıf Arapça ${u.n}. ünite çalışma kâğıdı: ${u.title}`, description: `${u.about}: kelime listesi, alıştırmalar ve cevap anahtarı.`, path: `/calisma-kagidi/${slug}` }), robots: NOINDEX };
  // Kelimeler /hazir-listeler sayfasındakiyle aynı: arama sonuçlarında o sayfa çıksın
  return { ...pageMeta({ title: `${l.title}: Arapça çalışma kâğıdı`, description: `${l.title} konusunda yazdırılabilir Arapça alıştırma kâğıdı.`, path: `/calisma-kagidi/${l.slug}` }), robots: NOINDEX };
}

const Z = '\u200D';
const NO_JOIN = 'ادذرزو';

export default async function WorksheetPage({ params }: Props) {
  const { slug } = await params;
  const g = gradeOf(slug);
  if (g) return <GradePage grade={g} />;
  const l = slug === 'harfler' ? null : readyList(slug);
  if (slug !== 'harfler' && !l) notFound();
  const sheet = async (ws: string[]) => (await readyWords(ws)).map(({ ar, tl, tr }) => ({ ar, tl, tr }));
  const words = l ? await sheet(l.words) : [];
  // Okul ünitesi: kelimeler kitaptaki başlıklarıyla, ilk seçenek ünite takımı; hazır PDF de verilir
  const unit = l?.grade ? SCHOOL_UNITS.find((u) => unitSlug(u) === slug) : undefined;
  const groups = unit && await Promise.all(unit.groups.map(async ([t, ws]) => [t, await sheet(ws)] as [string, typeof words]));
  const letters: SheetLetter[] = LETTERS.map(([ch, name]) => ({
    ch, name,
    // Kendinden sonrakine bitişmeyen harflerin başta ve ortada ayrı biçimi yoktur
    forms: NO_JOIN.includes(ch) ? [['tek', ch], ['sonda', Z + ch]] : [['başta', ch + Z], ['ortada', Z + ch + Z], ['sonda', Z + ch]]
  }));
  return (
    <div className="print-wrap max-w-[860px] mx-auto px-4 sm:px-6 pt-8 pb-20 flex flex-col gap-6">
      <div className="no-print flex flex-col gap-3">
        <Link href={unit ? `/calisma-kagidi/${gradeSlug(unit.grade)}` : '/calisma-kagidi'} className="self-start text-sm text-mute hover:text-ink">← {unit ? `${unit.grade}. sınıfın bütün üniteleri` : 'Çalışma kâğıtları'}</Link>
        <h1 className="m-0 text-[30px] sm:text-[38px] leading-tight font-bold tracking-tight">{unit ? `${unit.grade}. sınıf ${unit.n}. ünite çalışma kâğıdı: ${unit.title}` : l ? `${l.title}: çalışma kâğıdı` : 'Arap harfleri yazma föyü'}</h1>
        {l
          ? <p className="m-0 text-mute">Kelimeleri kart ve oyunlarla da çalışabilirsin: <Link href={`/hazir-listeler/${l.slug}`} className="underline underline-offset-4">{l.title} listesi</Link>{unit && <>. Hiçbir şeyi değiştirmeden basmak için: <a href={unitPdf(unit)} download className="font-semibold">hazır PDF&apos;i indir</a></>}</p>
          : <p className="m-0 text-mute">Harflerin sesini dinlemek ve ekranda çizmek için <Link href="/alfabe">Alfabe</Link> sayfasına bak.</p>}
      </div>
      {l ? <Worksheet title={l.title} words={words} groups={groups} audio={unit && { url: `${siteOrigin()}/hazir-listeler/${slug}`, label: `${siteOrigin().replace(/^https?:\/\//, '')}/calisma-kagidi/${gradeSlug(unit.grade)}` }} /> : <LetterSheet letters={letters} />}
    </div>
  );
}
