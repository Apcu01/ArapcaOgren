import SIZES from '@/lib/table-sizes.json';
import { tableFig } from '@/lib/table-figures';
import { I, Raw } from './icons';

/** İndirilebilir tablo görseli ve yazdırılabilir PDF'i (scripts/table-figures.ts üretir) */
export default function TableFigure({ id }: { id: string }) {
  const f = tableFig(id);
  const size = (SIZES as Record<string, number[]>)[id];
  if (!f || !size) return null;
  const btn = 'min-h-11 px-4 rounded-xl border border-line3 bg-s2 text-soft font-semibold inline-flex items-center gap-2 hover:text-ink hover:border-lineh';
  return (
    <section aria-labelledby={`tablo-${id}`} className="flex flex-col gap-3.5">
      <h2 id={`tablo-${id}`} className="m-0 text-[24px] font-bold tracking-tight">Tabloyu indir</h2>
      <a href={`/tablolar/${f.file}.webp`} target="_blank" rel="noopener" className="block rounded-2xl overflow-hidden border border-line3">
        {/* Görsel aramada bulunabilsin diye sıradan img; boyutu belli olduğu için sayfa kaymaz */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/tablolar/${f.file}.webp`} alt={f.alt} width={size[0]} height={size[1]} loading="lazy" decoding="async" className="block w-full h-auto" />
      </a>
      <div className="flex flex-wrap items-center gap-2.5">
        <a href={`/tablolar/${f.file}.pdf`} download className={btn}><Raw html={I.printer(17)} /> A4 PDF</a>
        <a href={`/tablolar/${f.file}.webp`} download className={btn}><Raw html={I.download(17)} /> Görsel</a>
        <span className="text-sm text-mute2">Sınıfta çoğaltabilir, kendi sitende kaynak göstererek paylaşabilirsin.</span>
      </div>
    </section>
  );
}
