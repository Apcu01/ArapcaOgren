import Link from 'next/link';
import { Ar, SayBtn } from './AppProvider';
import { I, Raw } from './icons';
import type { Block, Col, GuideSection } from '@/lib/guides';

/* Rehber yazılarının gövdesi: src/lib/guides.ts içindeki bloklar sunucuda çizilir.
   Satır içi biçimler: [yazı](/adres), **kalın**, {{Arapça}} */

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\{\{([^}]+)\}\}/g;

export function Rich({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] != null) {
      const href = m[2];
      out.push(href.startsWith('/') ? <Link key={k++} href={href}>{m[1]}</Link> : <a key={k++} href={href} rel="noopener">{m[1]}</a>);
    } else if (m[3] != null) out.push(<b key={k++}>{m[3]}</b>);
    else out.push(<Ar key={k++} t={m[4]} className="text-[1.25em] leading-none" />);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function Cell({ col, v }: { col: Col; v: string }) {
  if (!v) return <td />;
  if (col === 'ar') return <td><span className="inline-flex items-center gap-2 whitespace-nowrap"><Ar t={v} /><SayBtn text={v} size={15} cls="w-8 h-8" /></span></td>;
  if (col === 'glyph') return <td><span className="ar" lang="ar" dir="rtl">{v}</span></td>;
  if (col === 'tl') return <td className="text-mute whitespace-nowrap">{v}</td>;
  return <td className={v.length > 40 ? 'min-w-[220px]' : undefined}>{v}</td>;
}

export function GuideBlock({ b }: { b: Block }) {
  if ('p' in b) return <p><Rich text={b.p} /></p>;
  if ('note' in b) return <p className="px-4 py-3 rounded-xl bg-s2 border border-line3 text-sm"><Rich text={b.note} /></p>;
  if ('ul' in b) return <ul>{b.ul.map((x, i) => <li key={i}><Rich text={x} /></li>)}</ul>;
  if ('ol' in b) return <ol>{b.ol.map((x, i) => <li key={i}><Rich text={x} /></li>)}</ol>;
  const t = b.table;
  if ('more' in b) {
    return (
      <details className="group border-y border-line2 -mt-px">
        <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer min-h-14 flex items-center justify-between gap-4 font-bold text-ink hover:text-acct">{b.more}<span className="text-mute group-open:rotate-180 transition-transform"><Raw html={I.down(18)} /></span></summary>
        <div className="pb-4"><GuideBlock b={{ table: t }} /></div>
      </details>
    );
  }
  return (
    // Dar ekranda yana kayar: klavyeyle de kaydırılabilsin diye odaklanır
    <div tabIndex={0} role="region" aria-label={`Tablo: ${t.head.filter(Boolean).join(', ')}`} className="focus-ring overflow-x-auto -mx-1 rounded-2xl border border-line bg-s1">
      <table className="lt">
        <thead><tr>{t.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r, i) => <tr key={i}>{r.map((v, j) => <Cell key={j} col={t.cols[j] || 't'} v={v} />)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** Yazının bölümleri: rehber yazıları ve alfabe sayfasının altındaki anlatım */
export function GuideSections({ sections }: { sections: GuideSection[] }) {
  return sections.map((s) => (
    <section key={s.id} id={s.id} className="gec scroll-mt-20 flex flex-col gap-3 leading-relaxed text-soft text-[17px] [&_ul]:m-0 [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:list-disc [&_ol]:m-0 [&_ol]:pl-5 [&_ol]:flex [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:list-decimal [&_p]:m-0 [&_b]:text-ink">
      <h2 className="m-0 text-[24px] font-bold text-ink tracking-tight">{s.h}</h2>
      {s.blocks.map((b, i) => <GuideBlock key={i} b={b} />)}
    </section>
  ));
}
