import Link from 'next/link';
import { Ar, SayBtn } from './AppProvider';
import type { WordExample } from '@/lib/examples';

/** Örnek cümleler: Arapçası, okunuşu, Türkçesi, sesi; ders ya da okuma metninden geldiyse oraya bağlantı */
export default function Examples({ items }: { items: WordExample[] }) {
  return (
    <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
      {items.map((e) => (
        <li key={e.ar} className="p-4 rounded-xl bg-s3 border border-line flex items-start gap-3">
          <SayBtn text={e.ar} name={e.tr} cls="w-9 h-9 mt-1" size={16} />
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <Ar t={e.ar} className="text-[25px] leading-[1.8] text-ink text-right" />
            {e.tl && <span className="text-[15px] text-mute2">{e.tl}</span>}
            <span className="text-soft">{e.tr}</span>
            {e.from && <Link href={e.from.href} prefetch={false} className="self-start text-sm font-semibold">{e.from.href.startsWith('/okuma') ? 'Okuma metni' : 'Ders'}: {e.from.name}</Link>}
          </div>
        </li>
      ))}
    </ul>
  );
}
