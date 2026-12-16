import Link from 'next/link';
import { CONTACT_EMAIL, LEGAL_UPDATED } from '@/lib/site';

/* Gizlilik ve kullanım koşulları sayfalarının ortak düzeni: başlık, güncelleme tarihi, bölümler */

export function LegalDoc({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <article className="max-w-[760px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">{eyebrow}</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">{title}</h1>
        <p className="m-0 text-mute leading-relaxed">{intro}</p>
        <p className="m-0 text-sm text-faint">Son güncelleme: {LEGAL_UPDATED}</p>
      </header>
      {children}
      <nav aria-label="Yasal sayfalar" className="flex flex-wrap gap-x-5 gap-y-2 pt-4 border-t border-line text-sm">
        <Link href="/gizlilik">Gizlilik ve aydınlatma metni</Link>
        <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
        <Link href="/hesap">Hesabım (hesabı silme)</Link>
      </nav>
    </article>
  );
}

export function Sec({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 leading-relaxed text-soft [&_ul]:m-0 [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:list-disc [&_p]:m-0 [&_b]:text-ink">
      <h2 className="m-0 text-[22px] font-bold text-ink">{title}</h2>
      {children}
    </section>
  );
}

/** İletişim adresi: tanımlıysa e-posta bağlantısı */
export function Contact() {
  return CONTACT_EMAIL
    ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    : <span>sitenin iletişim adresi</span>;
}
