import Link from 'next/link';
import FaqList from '@/components/FaqList';
import type { Faq } from '@/lib/faq';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { SURAHS } from '@/lib/surahs';

export const metadata = pageMeta({
  title: 'Kısa sureler kelime kelime: Arapçası, okunuşu ve anlamı',
  description: 'Fâtiha, Kadir, Asr, Kevser, İhlâs, Felak ve Nâs surelerinin harekeli Arapçası, okunuşu ve her kelimenin ayrı ayrı Türkçe anlamı.',
  path: '/kisa-sureler'
});

const FAQ: Faq[] = [
  { q: 'Kur’an’ı anlamak için Fusha yeterli mi?', a: 'Kur’an’ın dili Fusha’nın klasik biçimidir. Modern Fusha öğrenen biri kelimelerin ve cümle yapısının büyük kısmını tanır, ama bazı kelimeler ve kalıplar bugünkünden farklı anlamda kullanılır.' },
  { q: 'Buradaki anlamlar meal yerine geçer mi?', a: 'Hayır. Buradaki karşılıklar kelimeyi öğretmek içindir. Ayetlerin anlamı ve yorumu için Diyanet’in meal ve tefsirine bakmalısın.' },
  { q: 'Okunuşlar neden yazılı?', a: 'Yalnızca takip etmeyi kolaylaştırmak için. Latin harfleri Arapçanın bütün seslerini gösteremez; doğru okuyuş (tecvit) bir hocadan ya da güvenilir bir kayıttan dinlenerek öğrenilir.' }
];

export default function SurahsPage() {
  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-9">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Kısa sureler', '/kisa-sureler']]))} />
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Kısa sureler, kelime kelime</h1>
        <p className="m-0 text-lg text-mute leading-relaxed">Ezbere bildiğin surelerin kelimelerini tanı: her kelimenin anlamı kendi altında yazar.</p>
      </div>
      <ul className="m-0 p-0 list-none grid gap-3 sm:grid-cols-2">
        {SURAHS.map((s) => (
          <li key={s.slug}>
            <Link href={`/kisa-sureler/${s.slug}`} className="cat p-5 rounded-[18px] bg-s3 border border-line flex items-center justify-between gap-4 text-ink hover:text-ink">
              <span className="min-w-0"><span className="block text-lg font-bold">{s.name} suresi</span><span className="block text-sm text-mute2">{s.n}. sure · {s.verses.length} ayet · {s.mean}</span></span>
              <span className="font-ar text-[24px] shrink-0" lang="ar" dir="rtl">{s.verses[0].ar.split(' ').slice(0, 2).join(' ')}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="m-0 text-mute leading-relaxed">Oruç, iftar ve bayram kelimeleri için <Link href="/rehber/ramazan-arapca">Ramazan Arapçası</Link> yazısına bak.</p>
      <FaqList items={FAQ} />
    </div>
  );
}
