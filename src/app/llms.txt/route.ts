import { HOME_FAQ } from '@/lib/faq';
import { GUIDES } from '@/lib/guides';
import { LEVELS, LEVEL_INFO, levelRank } from '@/lib/levels';
import { NAMES } from '@/lib/names';
import { getReadings } from '@/lib/reading-store';
import { READY_LISTS } from '@/lib/ready-lists';
import { GRADES, gradeSlug } from '@/lib/school-units';
import { SITE_DESC, SITE_NAME, siteOrigin } from '@/lib/site';
import { getTopics } from '@/lib/topics';
import { VERBS } from '@/lib/verbs';
import { getWordPages } from '@/lib/words';

/* llms.txt (llmstxt.org): yapay zekâ asistanları ve araçları için sitenin kısa, düz metin haritası.
   Dersler ve okuma metinleri veritabanından gelir; sayfa saatte bir yenilenir, yönetim panelindeki değişikliklerde hemen. */
export const revalidate = 3600;

const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\{\{|\}\}/g, '').replace(/\s+/g, ' ').trim();

export async function GET() {
  const base = siteOrigin();
  const [topics, readings, words] = await Promise.all([getTopics(), getReadings(), getWordPages()]);
  const L: string[] = [];
  L.push(`# ${SITE_NAME}`, '', `> ${SITE_DESC}`, '');
  L.push(
    `${SITE_NAME}, Türkçe konuşanlar için ücretsiz bir Arapça (Fusha, Modern Standart Arapça) öğrenme sitesidir. ` +
    `Dersler Türkçe anlatılır; örnek cümleler Türkçe ve İngilizce karşılıklarıyla verilir. ` +
    `Dersler CEFR'e göre dört seviyede düzenlenmiştir: ${LEVELS.map((l) => `${l} (${LEVEL_INFO[l].cefr})`).join(', ')}. ` +
    `Her derste konu anlatımı, kelime listesi, etkinlikler (kartlar, eşleştirme, boşluk doldurma, dinleme) ve konu testi vardır. Üyelik gerekmez.`,
    ''
  );
  L.push('## Başlangıç noktaları', '');
  L.push(`- [Arapça seviye testi](${base}/seviye-testi): 20 soruda hangi seviyeden başlanacağını gösterir`);
  L.push(`- [Arap alfabesi](${base}/alfabe): 28 harf, harflerin biçimleri, harekeler, çizerek yazma`);
  L.push(`- [Bütün dersler](${base}/): seviyelere göre ders listesi`, '');
  L.push('## Rehber yazıları', '');
  for (const g of GUIDES) L.push(`- [${g.title}](${base}/rehber/${g.slug}): ${g.desc}`);
  L.push('');
  for (const lv of LEVELS) {
    const ts = topics.filter((t) => t.level === lv).sort((a, b) => a.n - b.n);
    if (!ts.length) continue;
    L.push(`## ${lv} (${LEVEL_INFO[lv].cefr}) dersleri`, '', `${LEVEL_INFO[lv].who}. Hedef: ${LEVEL_INFO[lv].goal}`, '');
    for (const t of ts) L.push(`- [Ders ${t.n}: ${t.name}](${base}/konu/${t.id}): ${plain(t.desc)}`);
    L.push('');
  }
  const rs = [...readings].sort((a, b) => levelRank(a.level) - levelRank(b.level));
  if (rs.length) {
    L.push('## Okuma metinleri', '');
    for (const r of rs) L.push(`- [${r.title}](${base}/okuma/${r.slug}) (${r.level}): ${plain(r.desc)}`);
    L.push('');
  }
  L.push('## Kelimeler ve araçlar', '');
  L.push(`- [Arapça-Türkçe sözlük](${base}/sozluk): derslerdeki bütün kelimeler, okunuş, kök ve ses`);
  L.push(`- [Arapça kelimeler](${base}/kelime): ${words.length} kelimenin her biri için ayrı sayfa (harekeli yazım, okunuş, anlam, kök)`);
  L.push(`- [Arapça yazılışı](${base}/arapca-yazilisi): Türkçe kelimenin Arapça yazımı; [${NAMES.length} ismin Arapça yazılışı](${base}/arapca-yazilisi/isimler)`);
  L.push(`- [Arapça fiil çekimi](${base}/fiil-cekimi): ${VERBS.length} fiilin mazi, muzari, mansup, meczum ve emir tabloları, okunuşlarıyla`);
  L.push(`- [Emsile tablosu](${base}/fiil-cekimi/emsile): 24 siga (emsile-i muhtelife) ve muttaride çekimi; nasara, ketebe ve 6 fiille daha`);
  L.push(`- [Dinî ifadelerin Arapça yazılışı](${base}/arapca-yazilisi/dini-ifadeler): maşallah, inşallah, hayırlı cumalar; yazılışı, okunuşu, anlamı, cevabı ve namaz vakitleri`);
  L.push(`- [Kısa sureler kelime kelime](${base}/kisa-sureler): Fâtiha, Kadir, Asr, Kevser, İhlâs, Felak ve Nâs surelerinde her kelimenin anlamı`);
  L.push(`- [Çalışma kâğıtları](${base}/calisma-kagidi): yazdırılabilir alıştırmalar, kelime kartları ve harf yazma föyü; ${GRADES.map((g) => `[${g}. sınıf](${base}/calisma-kagidi/${gradeSlug(g)})`).join(', ')} üniteleri için hazır PDF`);
  L.push(`- [Öğretmenler için](${base}/ogretmenler): ünite kâğıtları, canlı yarışma, sınıf ve ödev takibi`);
  L.push(`- [Kelime bul](${base}/kelime-bul): duyduğun kelimeyi Latin harfleriyle yazarak bul`);
  L.push(`- [Türkçedeki Arapça kelimeler](${base}/turkcedeki-arapca): Türkçeye Arapçadan geçen kelimeler ve anlam farkları`);
  L.push(`- [Videolardaki kelimeler](${base}/video): sosyal medya videolarında geçen Arapça kelimeler, sesli`);
  L.push(`- [Zıt ve eş anlamlılar](${base}/zit-es-anlamlilar)`);
  L.push(`- [Yazı atölyesi: Arapça yazım denetimi](${base}/yazma)`);
  L.push(`- [Alıştırmalar ve kelime oyunları](${base}/alistir): üyelik istemeyen kartlar, testler ve oyunlar`);
  L.push(`- [Hazır kelime listeleri](${base}/hazir-listeler): ${READY_LISTS.length} liste`);
  L.push(`- [Arapça klavye](${base}/alfabe/klavye): Arapça yazmayı öğrenme alıştırması`);
  L.push(`- [Canlı yarışma](${base}/canli): sınıflar için PIN ile katılınan kelime yarışması`, '');
  L.push('## Sık sorulan sorular', '');
  for (const f of HOME_FAQ) L.push(`### ${f.q}`, '', f.a, '');
  L.push('## Site', '');
  L.push(`- [Hakkında](${base}/hakkinda)`);
  L.push(`- [Gizlilik](${base}/gizlilik)`);
  L.push(`- [Kullanım koşulları](${base}/kullanim-kosullari)`);
  L.push(`- [Site haritası](${base}/sitemap.xml)`);
  return new Response(L.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
