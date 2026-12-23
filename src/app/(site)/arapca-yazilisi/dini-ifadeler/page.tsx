import Link from 'next/link';
import { Ar, SayBtn } from '@/components/AppProvider';
import CopyBtn from '@/components/CopyBtn';
import FaqList from '@/components/FaqList';
import { ArText } from '@/components/ArText';
import type { Faq } from '@/lib/faq';
import { PHRASES, PRAYERS } from '@/lib/phrases';
import { breadcrumbLd, jsonLd, pageMeta } from '@/lib/seo';
import { SITE_NAME, siteOrigin } from '@/lib/site';
import { strip } from '@/lib/text';

const N = PHRASES.reduce((n, g) => n + g.items.length, 0);

export const metadata = pageMeta({
  title: 'Dinî ifadelerin Arapça yazılışı: maşallah, hayırlı cumalar',
  description: `Maşallah, inşallah, hayırlı cumalar, Allah razı olsun ve ${N - 4} ifade daha: Arapça yazılışı, okunuşu, anlamı ve cevabı. Kopyala, dinle; namaz vakitlerinin Arapça adları.`,
  path: '/arapca-yazilisi/dini-ifadeler', type: 'article'
});

const FAQ: Faq[] = [
  { q: 'Maşallah Arapça nasıl yazılır?', a: 'مَا شَاءَ اللّٰهُ diye üç ayrı kelimeyle yazılır: mâ (şey, ne), şâe (diledi), Allah. Harekesiz yazımı: ما شاء الله.' },
  { q: 'İnşallah ayrı mı bitişik mi yazılır?', a: 'Arapçada ayrı yazılır: إِنْ شَاءَ اللّٰهُ. İn “eğer”, şâe “diledi” demektir. Bitişik yazılan إنشاء ise “kurma, inşa etme” anlamında başka bir kelimedir.' },
  { q: 'Hayırlı cumalar Arapça nasıl denir?', a: 'Arapçada جُمُعَة مُبَارَكَة (cumu‘a mubâreke, “mübarek cuma”) denir. Mesajlarda harekesiz yazılır: جمعة مباركة.' },
  { q: 'Beş vakit namazın Arapça adları nedir?', a: 'Sabah fecr (الْفَجْر), öğle zuhr (الظُّهْر), ikindi asr (الْعَصْر), akşam mağrib (الْمَغْرِب), yatsı ışâ (الْعِشَاء). Başlarına salât (namaz) kelimesi gelir: salâtu\'l-fecr.' }
];

export default function ReligiousPhrasesPage() {
  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-7 pb-20 flex flex-col gap-11">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(siteOrigin(), [[SITE_NAME, '/'], ['Arapça yazılışı', '/arapca-yazilisi'], ['Dinî ifadeler', '/arapca-yazilisi/dini-ifadeler']]))} />
      <div className="flex flex-col gap-3">
        <nav aria-label="Sayfa yolu" className="text-[15px] text-mute flex flex-wrap gap-2"><Link href="/arapca-yazilisi" prefetch={false} className="text-mute hover:text-ink">Arapça yazılışı</Link><span aria-hidden="true">/</span><span className="text-soft">Dinî ifadeler</span></nav>
        <h1 className="m-0 text-[33px] sm:text-[46px] leading-[1.12] font-bold tracking-tight">Dinî ifadelerin Arapça yazılışı</h1>
        <p className="m-0 text-[17px] text-soft leading-relaxed">Türkçede her gün söylediğimiz {N} ifade: doğru yazılışı, okunuşu, anlamı ve varsa cevabı. “Kopyala” harekeli, “Harekesiz” mesajlarda kullanılan yazımı alır.</p>
        <p className="m-0 flex flex-wrap gap-x-5 text-[15px] font-semibold">{PHRASES.map((g) => <a key={g.id} href={`#${g.id}`} className="min-h-9 inline-flex items-center">{g.h}</a>)}<a href="#namaz" className="min-h-9 inline-flex items-center">Namaz vakitleri</a></p>
      </div>

      {PHRASES.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="flex flex-col">
          <h2 id={g.id} className="m-0 pb-3 text-[24px] font-bold tracking-tight scroll-mt-6">{g.h}</h2>
          {g.items.map((x) => (
            <article key={x.tr} className="py-5 border-t border-line2 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-1">
                <div className="min-w-0 flex-[1_1_220px] flex flex-col gap-0.5">
                  <h3 className="m-0 text-lg font-bold leading-snug">{x.tr}</h3>
                  <span className="text-mute">{x.tl}</span>
                </div>
                <Ar t={x.ar} className="ml-auto max-w-full text-right text-[28px] sm:text-[32px] leading-[1.7] text-accs" />
              </div>
              <p className="m-0 text-soft leading-relaxed"><b className="text-ink">Anlamı:</b> {x.mean}.{x.when && <> <ArText text={x.when} /></>}</p>
              {x.reply && (
                <p className="m-0 text-soft leading-relaxed"><b className="text-ink">Cevabı:</b> <Ar t={x.reply.ar} className="text-[22px] text-ink" /> ({x.reply.tl}), “{x.reply.mean}”.</p>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <SayBtn text={x.ar} name={x.tr} />
                <CopyBtn text={x.ar} what={x.tr} />
                <CopyBtn text={strip(x.ar).replace(/ٰ/g, '')} label="Harekesiz" what={x.tr} />
              </div>
            </article>
          ))}
        </section>
      ))}

      <section aria-labelledby="namaz" className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 id="namaz" className="m-0 text-[24px] font-bold tracking-tight scroll-mt-6">Namaz vakitlerinin Arapça adları</h2>
          <p className="m-0 text-soft leading-relaxed">Vaktin adı tek başına da söylenir: <Ar t="الْفَجْر" /> fecr, <Ar t="الظُّهْر" /> zuhr. Türkçedeki “fecir” ve “mağrip” kelimeleri de buradan gelir.</p>
        </div>
        <div tabIndex={0} role="region" aria-label="Tablo: namaz vakitleri" className="focus-ring overflow-x-auto rounded-2xl border border-line bg-s1">
          <table className="lt">
            <thead><tr><th>Namaz</th><th>Arapçası</th><th>Okunuşu</th><th>Kelime anlamı</th></tr></thead>
            <tbody>{PRAYERS.map(([tr, ar, tl, m]) => <tr key={tr}><td className="font-semibold">{tr}</td><td><span className="inline-flex items-center gap-2 whitespace-nowrap"><Ar t={ar} /><SayBtn text={ar} name={`${tr} namazı`} size={15} cls="w-9 h-9" /></span></td><td className="whitespace-nowrap">{tl}</td><td>{m}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="devam" className="flex flex-col gap-3 text-[17px] text-soft leading-relaxed">
        <h2 id="devam" className="m-0 text-[24px] font-bold text-ink tracking-tight">Devamı</h2>
        <p className="m-0">Bu kalıpları <Link href="/hazir-listeler/dini-ifadeler">kart ve oyunlarla çalış</Link>, <Link href="/kisa-sureler">kısa sureleri</Link> kelime kelime oku ya da <Link href="/rehber/ramazan-arapca">Ramazan kelimelerine</Link> bak. Bir ismin yazılışını arıyorsan <Link href="/arapca-yazilisi/isimler">isimlerin Arapça yazılışı</Link> sayfası var.</p>
      </section>
      <FaqList items={FAQ} />
    </div>
  );
}
