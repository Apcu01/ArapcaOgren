import Link from 'next/link';
import { Contact, Sec } from '@/components/LegalDoc';
import { LEVELS, LEVEL_INFO } from '@/lib/levels';
import { getReadings } from '@/lib/reading-store';
import { pageMeta } from '@/lib/seo';
import { SITE_NAME } from '@/lib/site';
import { getTopics } from '@/lib/topics';
import { getWordPages } from '@/lib/words';

export const metadata = pageMeta({
  title: 'Hakkında',
  description: `${SITE_NAME} nedir, kimler için hazırlandı, dersler nasıl düzenlendi ve neler ücretsiz: Türkçe anlatımla dört seviyede Arapça dersleri.`,
  path: '/hakkinda'
});

export default async function AboutPage() {
  const [topics, readings, words] = await Promise.all([getTopics(), getReadings(), getWordPages()]);
  return (
    <article className="max-w-[760px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Hakkında</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">{SITE_NAME} nedir?</h1>
        <p className="m-0 text-lg text-mute leading-relaxed">{SITE_NAME}, Türkçe konuşanların Arapçayı Türkçe anlatımla, adım adım ve ücretsiz öğrenmesi için hazırlanmış bir sitedir. Harflerden başlayıp metin okumaya kadar giden bir yol sunar.</p>
      </header>

      <Sec title="Sitede neler var?">
        <ul>
          <li><b>{topics.length} ders</b>: her derste Türkçe konu anlatımı, tablolar, Türkçe ve İngilizce karşılıklı örnek cümleler, kelime listesi, etkinlikler ve konu testi.</li>
          <li><b>{readings.length} okuma metni</b>: kelimesine dokunarak okunan, anlama sorularıyla biten kısa metinler.</li>
          <li><b>{words.length} kelime</b>: <Link href="/sozluk">sözlük</Link> ve her kelime için ayrı sayfa (harekeli yazım, okunuş, anlam, kök).</li>
          <li><Link href="/alfabe">Arap alfabesi</Link>, <Link href="/seviye-testi">seviye testi</Link>, <Link href="/alfabe/klavye">Arapça klavye</Link>, hazır kelime listeleri ve kendi listelerin.</li>
          <li>Öğretmenler için <Link href="/siniflar">sınıflar</Link> ve <Link href="/canli">canlı yarışma</Link>.</li>
        </ul>
      </Sec>

      <Sec title="Hangi Arapça, hangi seviyeler?">
        <p>Sitede Fusha, yani Modern Standart Arapça öğretilir: kitapların, haberlerin ve resmî yazının dili. Günlük selamlaşmalar ve sık kullanılan kalıplar da derslerde yer alır.</p>
        <p>Dersler, Avrupa dil çerçevesine (CEFR) karşılık gelen dört seviyede düzenlenmiştir:</p>
        <ul>
          {LEVELS.map((l) => (
            <li key={l}><b>{l} ({LEVEL_INFO[l].cefr})</b>: {LEVEL_INFO[l].who.charAt(0).toLocaleLowerCase('tr') + LEVEL_INFO[l].who.slice(1)} için. {LEVEL_INFO[l].goal}</li>
          ))}
        </ul>
        <p>Bu eşleştirme sitenin kendi derslerine göre yapılmıştır; resmî bir sınav ya da sertifika yerine geçmez.</p>
      </Sec>

      <Sec title="Dersler nasıl hazırlanıyor?">
        <ul>
          <li>Anlatım Türkçedir ve Türkçe konuşanın zorlandığı yerlere odaklanır: harflerin sesleri, kelime kökleri, Türkçede olmayan yapılar.</li>
          <li>Her kural örnek cümlelerle gösterilir; örneklerin Türkçe ve İngilizce karşılıkları ile okunuşları verilir.</li>
          <li>Kelime ve cümle sesleri, doğal konuşmaya yakın yapay ses (metin okuma) teknolojisiyle üretilir.</li>
          <li>Ders sayfalarındaki &quot;Bu içerikte bir hata mı var?&quot; düğmesiyle gelen bildirimler incelenir ve gerekirse ders düzeltilir.</li>
        </ul>
      </Sec>

      <Sec title="Ücretsiz mi?">
        <p>Evet. Bütün içerik ücretsizdir ve reklam yoktur. Üyelik gerekmez; hesap açarsan ilerlemen, listelerin ve hataların her cihazda seninle olur. Hangi verilerin tutulduğu <Link href="/gizlilik">gizlilik metninde</Link> anlatılır.</p>
      </Sec>

      <Sec title="İletişim">
        <p>Öneri, hata bildirimi ya da iş birliği için: <Contact /></p>
      </Sec>
    </article>
  );
}
