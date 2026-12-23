import Link from 'next/link';
import { ArText } from './ArText';
import { I, Raw } from './icons';
import { faqLd, type Faq } from '@/lib/faq';

/** Sık sorulan sorular: açılır kapanır liste ve FAQPage yapılandırılmış verisi (sunucuda yazılır, JavaScript gerekmez) */
export default function FaqList({ items, title = 'Sık sorulan sorular', id = 'sss' }: { items: Faq[]; title?: string; id?: string }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(items)).replace(/</g, '\\u003c') }} />
      <h2 id={id} className="m-0 text-2xl font-bold tracking-tight">{title}</h2>
      <div className="border-t border-line2">
        {items.map((f) => (
          <details key={f.q} className="group border-b border-line2">
            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer min-h-14 py-2.5 flex items-center justify-between gap-4 text-ink hover:text-acct">
              <h3 className="m-0 text-base font-bold leading-snug">{f.q}</h3>
              <span className="shrink-0 text-mute transition-transform group-open:rotate-180"><Raw html={I.down(18)} /></span>
            </summary>
            <div className="pb-4 flex flex-col gap-2 text-soft leading-relaxed max-w-[70ch]">
              <p className="m-0"><ArText text={f.a} /></p>
              {f.href && <Link href={f.href} className="self-start font-semibold">{f.link}</Link>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
