import Link from 'next/link';
import { Ar, SayBtn } from './AppProvider';
import type { Block, Col } from '@/lib/guides';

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
  return (
    <div className="overflow-x-auto -mx-1 rounded-2xl border border-line bg-s1">
      <table className="lt">
        <thead><tr>{t.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r, i) => <tr key={i}>{r.map((v, j) => <Cell key={j} col={t.cols[j] || 't'} v={v} />)}</tr>)}</tbody>
      </table>
    </div>
  );
}
