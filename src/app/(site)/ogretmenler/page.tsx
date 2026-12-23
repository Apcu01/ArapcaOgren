import Link from 'next/link';
import FaqList from '@/components/FaqList';
import { I, Raw } from '@/components/icons';
import type { Faq } from '@/lib/faq';
import { GRADES, gradeSlug, gradeUnits } from '@/lib/school-units';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { CONTACT_EMAIL, SITE_NAME, siteOrigin } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Arapça öğretmenleri için: ünite kâğıtları, canlı yarışma, ödev',
  description: '5, 6, 7 ve 8. sınıf Arapça üniteleri için hazır PDF çalışma kâğıtları, telefondan katılınan canlı kelime yarışması, sınıf ve ödev takibi. Ücretsiz.',
  path: '/ogretmenler'
});

const STEPS: { h: string; p: string; href: string; link: string }[] = [
  { h: 'Kâğıdı yazdır', p: 'Sınıfını ve üniteyi seç, altı sayfalık PDF\'i indir. Kelime listesi, eşleştirme, yazma ve cevap anahtarı içinde. İstersen soruları karıştırıp şubelere farklı kâğıt ver.', href: '/calisma-kagidi', link: 'Çalışma kâğıtları' },
  { h: 'Canlı yarışma aç', p: 'Ünitenin kelimelerini tahtaya yansıt; öğrenciler karekodu okutup ya da PIN yazıp telefondan katılır. Hesap açmaları gerekmez. Bitince hangi kelimenin zorladığını gösteren rapor gelir, Excel\'e indirilir.', href: '/canli', link: 'Yarışma aç' },
  { h: 'Ödev ver, takip et', p: 'Sınıf aç, katılma bağlantısını paylaş. Ders etkinliği ya da kelime listesi ödevi ver; kimin bitirdiğini tek ekranda gör, Excel\'e indir.', href: '/siniflar', link: 'Sınıflarım' }
];
const TOOLS: [href: string, title: string, desc: string][] = [
  ['/calisma-kagidi/harfler', 'Harf yazma föyü', '28 harfin başta, ortada ve sonda yazılışı; silik örneklerin üstünden gidilir'],
  ['/hazir-listeler', 'Hazır kelime listeleri', 'Konu konu listeler; yarışma, ödev ve kâğıt aynı listeden hazırlanır'],
  ['/fiil-cekimi', 'Fiil çekim tabloları', 'Mazi, muzari ve emir; 14 kişi, okunuşlarıyla'],
  ['/alfabe', 'Alfabe', 'Harfleri dinleme, çizerek yazma ve benzer sesleri ayırt etme'],
  ['/kisa-sureler', 'Kısa sureler', 'Kelime kelime anlam ve okunuş'],
  ['/okuma', 'Okuma metinleri', 'Dokununca anlamı çıkan, cümle cümle dinlenen kısa metinler']
];
const FAQ: Faq[] = [
  { q: 'Ücretli mi, reklam var mı?', a: 'Hayır. Sitenin tamamı ücretsizdir, reklam gösterilmez.' },
  { q: 'Öğrencilerin hesap açması gerekiyor mu?', a: 'Canlı yarışma, dersler ve çalışma kâğıtları için gerekmez. Yalnızca sınıfına katılıp ödevlerinin takip edilmesi için hesap açarlar.' },
  { q: 'Bir yarışmaya kaç öğrenci katılabilir?', a: 'En fazla 80. Süre her öğrenci için sorunun telefonuna ulaştığı andan sayılır, bağlantısı yavaş olan geride kalmaz.' },
  { q: 'Kendi kelimelerimle yarışma ya da ödev hazırlayabilir miyim?', a: 'Evet. Giriş yapıp Listelerim sayfasında kendi listeni oluşturursan o listeyle yarışma açabilir, sınıfına ödev verebilirsin.', href: '/listelerim', link: 'Listelerim' },
  { q: 'Üniteler hangi kitaba göre?', a: '5. ve 6. sınıf 2025 öğretim programının hedef kelimelerini, 7. ve 8. sınıf 2026-2027 öğretim yılında okutulan kitapların ünite sırasını izler. Sayfalar MEB\'in resmî yayını değildir.' },
  { q: 'Bir hata gördüm ya da önerim var, nereye yazayım?', a: `${CONTACT_EMAIL} adresine yazabilirsin. Eksik gördüğün ünite, kelime ya da alıştırma türünü de bildir, ekleyelim.` }
];

export default function TeachersPage() {
  return (
    <div className="max-w-[1080px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-20 flex flex-col gap-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Öğretmenler için', '/ogretmenler']]))} />
      <header className="flex flex-col gap-4">
        <h1 className="m-0 text-[34px] sm:text-[48px] leading-[1.1] font-bold tracking-tight max-w-[760px]">Arapça öğretmenleri için hazır malzeme</h1>
        <p className="m-0 text-lg text-mute max-w-[680px] leading-relaxed">Ortaokul ve imam hatip ortaokulu üniteleri için yazdırılabilir kâğıtlar, sınıfta canlı yarışma ve ödev takibi. Hepsi ücretsiz.</p>
      </header>

      <section aria-labelledby="siniflar" className="flex flex-col gap-4">
        <h2 id="siniflar" className="m-0 text-[24px] font-bold tracking-tight">Sınıfını seç</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {GRADES.map((g) => (
            <Link key={g} href={`/calisma-kagidi/${gradeSlug(g)}`} className="cat p-5 sm:p-6 rounded-[22px] bg-s3 border border-line text-ink hover:text-ink flex items-start justify-between gap-4">
              <span className="min-w-0 flex flex-col gap-1.5"><span className="text-[22px] font-bold">{g}. sınıf</span><span className="text-mute leading-relaxed">{gradeUnits(g).map((u) => u.title).join(' · ')}</span></span>
              <span className="mt-1.5 text-acct shrink-0"><Raw html={I.arrow(20)} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="derste" className="flex flex-col gap-5">
        <h2 id="derste" className="m-0 text-[24px] font-bold tracking-tight">Derste nasıl kullanılır?</h2>
        <ol className="m-0 p-0 list-none flex flex-col">
          {STEPS.map((s, i) => (
            <li key={s.h} className="py-5 border-t border-line first:border-t-0 first:pt-0 flex gap-4 sm:gap-5">
              <span className="w-10 h-10 shrink-0 rounded-full bg-chip border border-line3 text-acct font-bold flex items-center justify-center">{i + 1}</span>
              <div className="min-w-0 flex flex-col gap-1.5 items-start">
                <h3 className="m-0 text-xl font-bold">{s.h}</h3>
                <p className="m-0 text-mute max-w-[680px] leading-relaxed">{s.p}</p>
                <Link href={s.href} className="font-semibold inline-flex items-center gap-1.5 min-h-8">{s.link} <Raw html={I.arrow(15)} /></Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="araclar" className="flex flex-col gap-4">
        <h2 id="araclar" className="m-0 text-[24px] font-bold tracking-tight">Derste işine yarayacak öbür sayfalar</h2>
        <ul className="m-0 p-0 list-none grid gap-x-8 sm:grid-cols-2">
          {TOOLS.map(([href, t, d]) => (
            <li key={href} className="border-b border-line4"><Link href={href} className="py-3.5 flex flex-col text-ink hover:text-acct"><span className="font-bold">{t}</span><span className="text-[15px] text-mute2">{d}</span></Link></li>
          ))}
        </ul>
      </section>

      <FaqList items={FAQ} />
    </div>
  );
}
