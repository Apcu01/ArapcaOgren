import ReadingList from '@/components/reading/ReadingList';
import { readMins, wordCount } from '@/lib/readings';
import { getReadings } from '@/lib/reading-store';
import { getTopics } from '@/lib/topics';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arapça okuma metinleri',
  description: 'Her seviyeye kısa Arapça okuma metinleri: hikâyeler, mektuplar ve haberler. Kelimeye dokununca anlamı ve sesi çıkar, metnin sonunda anlama soruları var.',
  path: '/okuma'
});

export default async function ReadingsPage() {
  const [topics, readings] = await Promise.all([getTopics(), getReadings()]);
  const name = (id: string | null) => topics.find((t) => t.id === id)?.name || '';
  const cards = readings.map((r) => ({ slug: r.slug, title: r.title, ar: r.ar, level: r.level, desc: r.desc, lesson: name(r.topic), words: wordCount(r), mins: readMins(r) }));
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Okuma metinleri</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Arapça okuma metinleri</h1>
        <p className="m-0 text-mute max-w-[700px] leading-relaxed">Her seviyeye kısa metinler: hikâyeler, mektuplar ve haberler. Bilmediğin kelimeye dokun, anlamını ve sesini gör. Cümleleri tek tek ya da baştan sona dinleyebilir, sonunda anlama sorularıyla kendini sınayabilirsin.</p>
      </div>
      <ReadingList cards={cards} />
    </div>
  );
}
