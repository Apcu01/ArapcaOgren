import Link from 'next/link';
import FaqList from '@/components/FaqList';
import PlacementTest from '@/components/PlacementTest';
import { TEST_FAQ } from '@/lib/faq';
import { LEVELS, LEVEL_INFO } from '@/lib/levels';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arapça seviye testi',
  description: 'Arapça seviyeni 20 soruda öğren: Başlangıç, Temel, Orta ya da İleri. Ücretsiz, kayıt gerektirmez; sonuca göre hangi derslerden başlayacağını gösterir.',
  path: '/seviye-testi'
});

export default function PlacementPage() {
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Nereden başlamalıyım?</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Arapça seviye testi</h1>
      </div>
      <PlacementTest />
      {/* Test tarayıcıda çalışır; seviyelerin anlatımı sunucuda yazılır (arama motorları ve testi çözmeden bakanlar için) */}
      <section aria-labelledby="seviyeler" className="mt-6 flex flex-col gap-4">
        <h2 id="seviyeler" className="m-0 text-2xl font-bold tracking-tight">Seviyeler ne anlama geliyor?</h2>
        <p className="m-0 text-mute leading-relaxed">Test, Avrupa dil çerçevesindeki (CEFR) A1-B2 aralığına karşılık gelen dört seviyeden her birine beşer soru sorar. Bir seviyenin beş sorusundan en az dördünü doğru cevaplarsan o seviyeyi geçmiş sayılırsın. Sonuç, geçemediğin ilk seviyedir; ondan sonra o seviyenin derslerine yönlendirilirsin. Harfleri henüz okuyamıyorsan önce <Link href="/alfabe">Arap alfabesi</Link> sayfasıyla başla.</p>
        <ul className="m-0 p-0 list-none grid gap-3 grid-cols-1 sm:grid-cols-2">
          {LEVELS.map((l) => (
            <li key={l} className="p-5 rounded-2xl bg-s3 border border-line flex flex-col gap-1.5">
              <span className="flex items-center gap-2"><Link href={`/?seviye=${encodeURIComponent(l)}#konular`} className="text-lg font-bold text-ink hover:text-acct">{l}</Link><span className="px-2 py-0.5 rounded-full bg-s5 border border-line2 text-xs font-semibold text-mute">{LEVEL_INFO[l].cefr}</span></span>
              <span className="text-sm text-mute2 leading-relaxed">{LEVEL_INFO[l].who}. Hedef: {LEVEL_INFO[l].goal.charAt(0).toLocaleLowerCase('tr') + LEVEL_INFO[l].goal.slice(1)}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-6"><FaqList items={TEST_FAQ} title="Seviye testi hakkında" /></div>
    </div>
  );
}
