import { PERSONS, type Cell } from '@/lib/conjugate';

/** Çekim tablosu: kişi zamiri, Arapça biçim, okunuş. first: ilk satırın kişisi (emirde muhatap kişiler 6'dan başlar) */
export default function ConjTable({ id, title, desc, cells, first = 0, only }: { id: string; title: string; desc?: string; cells: Cell[]; first?: number; only?: number[] }) {
  const rows = cells.map((c, i) => ({ c, p: PERSONS[i + first], i: i + first })).filter((r) => !only || only.includes(r.i));
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3 min-w-0">
      <h2 id={id} className="m-0 text-[22px] font-bold tracking-tight">{title}</h2>
      {desc && <p className="m-0 text-mute leading-relaxed">{desc}</p>}
      <div className="rounded-[16px] border border-line overflow-hidden">
        <table className="w-full border-collapse bg-s1 text-left">
          <thead className="bg-s3 text-xs font-bold tracking-[.06em] uppercase text-lab">
            <tr><th scope="col" className="px-3 sm:px-4 py-2.5">Kişi</th><th scope="col" className="hidden sm:table-cell px-3 sm:px-4 py-2.5">Okunuşu</th><th scope="col" className="px-3 sm:px-4 py-2.5 text-right">Arapçası</th></tr>
          </thead>
          <tbody>
            {rows.map(({ c, p, i }) => (
              <tr key={i} className="border-t border-line4">
                <th scope="row" className="px-3 sm:px-4 py-2 font-normal align-middle">
                  <span className="block text-soft font-semibold leading-snug">{p.tr}</span>
                  <span className="font-ar text-[17px] text-mute2" lang="ar" dir="rtl">{p.ar}</span>
                </th>
                <td className="hidden sm:table-cell px-3 sm:px-4 py-2 text-soft [overflow-wrap:anywhere]">{c.tl}</td>
                {/* Telefonda okunuş Arapçanın altında: üç sütun sığmıyor, uzun okunuşlar ortadan bölünüyordu */}
                <td className="px-3 sm:px-4 py-2 text-right"><span className="font-ar text-[24px] leading-[1.7] text-ink" lang="ar" dir="rtl">{c.ar}</span><span className="sm:hidden block text-sm text-soft">{c.tl}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
