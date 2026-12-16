import Link from 'next/link';
import { faqLd, type Faq } from '@/lib/faq';

/** Sık sorulan sorular: açılır kapanır liste ve FAQPage yapılandırılmış verisi (sunucuda yazılır, JavaScript gerekmez) */
export default function FaqList({ items, title = 'Sık sorulan sorular', id = 'sss' }: { items: Faq[]; title?: string; id?: string }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(items)).replace(/</g, '\\u003c') }} />
      <h2 id={id} className="m-0 text-[28px] font-bold tracking-tight">{title}</h2>
      <div className="rounded-[20px] bg-s1 border border-line overflow-hidden">
        {items.map((f) => (
          <details key={f.q} className="group border-b border-line4 last:border-b-0">
            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-5 py-4 flex items-center justify-between gap-4 font-semibold text-ink hover:bg-s3">
              <h3 className="m-0 text-base font-semibold">{f.q}</h3>
              <span aria-hidden="true" className="shrink-0 text-acct text-xl leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 pb-4 -mt-1 flex flex-col gap-2 text-mute leading-relaxed">
              <p className="m-0">{f.a}</p>
              {f.href && <Link href={f.href} className="self-start text-sm font-semibold">{f.link}</Link>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
