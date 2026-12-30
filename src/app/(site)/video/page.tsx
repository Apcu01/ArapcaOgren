import Link from 'next/link';
import VideoWords from '@/components/VideoWords';
import WordQuiz from '@/components/WordQuiz';
import { I, Raw } from '@/components/icons';
import { pageMeta } from '@/lib/seo';
import { shownVideos, videoQuiz } from '@/lib/video-words';
import { getWordSlugMap } from '@/lib/words';

export const metadata = pageMeta({
  title: 'Videolardaki Arapça kelimeler',
  description: 'Instagram ve TikTok videolarında geçen Arapça kelimeler: eyne, nâr, kum, kelb. Sesini dinle, gerçek anlamını gör, dört soruyla kendini dene.',
  path: '/video'
});

const NEXT = [
  ['/turkcedeki-arapca', 'كِتَاب', 'Zaten bildiğin kelimeler', 'Türkçedeki Arapça kelimeler ve anlam farkları'],
  ['/alfabe', 'أ ب ت', 'Harfleri öğren', '28 harf, sesli ve yazılışıyla'],
  ['/seviye-testi', '؟', 'Seviyeni bul', '20 soru, 5 dakika']
] as const;

export default async function VideosPage() {
  const shown = shownVideos(), quiz = videoQuiz(shown), slugs = await getWordSlugMap();
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 pt-7 sm:pt-12 pb-16 flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[33px] sm:text-[46px] font-bold tracking-tight leading-[1.12]">Videolardaki kelimeler</h1>
        <p className="m-0 text-mute text-[17px] leading-relaxed">Videoda duyduğun kelime burada. Dokun, sesini dinle.</p>
      </div>
      <VideoWords list={shown.map((v) => ({ ...v, words: v.words.map((x) => ({ ...x, slug: slugs[x.ar] ?? '' })) }))} quiz={quiz.length === 4 ? <WordQuiz items={quiz} next={{ href: '/turkcedeki-arapca', label: 'Bildiğin kelimelere bak' }} /> : null} />
      <section aria-labelledby="devam" className="flex flex-col gap-3">
        <h2 id="devam" className="m-0 text-2xl font-bold tracking-tight">Buradan devam et</h2>
        <nav aria-labelledby="devam" className="grid gap-2.5">
          {NEXT.map(([href, ar, t, d]) => (
            <Link key={href} href={href} className="cat min-h-[76px] px-4 py-3 rounded-2xl bg-s4 border border-line3 text-ink hover:text-ink grid grid-cols-[72px_minmax(0,1fr)_20px] items-center gap-3.5">
              <span aria-hidden="true" lang="ar" className="h-[52px] rounded-xl bg-chip text-acct font-ar text-[22px] flex items-center justify-center whitespace-nowrap">{ar}</span>
              <span className="flex flex-col gap-0.5"><b className="text-[17px] leading-tight">{t}</b><span className="text-sm text-mute leading-snug">{d}</span></span>
              <span className="text-acct"><Raw html={I.arrow(19)} /></span>
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
