import LiveLanding from '@/components/live/LiveLanding';
import { getShared } from '@/lib/lists';
import { getTopics } from '@/lib/topics';
import { READY_LISTS, unitNewWords } from '@/lib/ready-lists';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Canlı Arapça kelime yarışması',
  description: 'Sınıfça Arapça kelime yarışması: öğretmen yarışmayı açar, öğrenciler telefondan PIN ile katılır. Hesap gerekmez.',
  path: '/canli'
});

// ?paylasim= ile paylaşılan bir listeden yarışma açılabilir (listenin adı sunucuda okunur)
export default async function LivePage({ searchParams }: { searchParams: Promise<{ paylasim?: string }> }) {
  const [topics, sp] = await Promise.all([getTopics(), searchParams]);
  const s = sp.paylasim ? await getShared(sp.paylasim) : null;
  return (
    <LiveLanding
      topics={topics.map((t) => ({ id: t.id, name: t.name, n: t.n, words: (t.words || []).length }))}
      shared={s && sp.paylasim ? { token: sp.paylasim, title: s.title, count: s.count } : null}
      ready={READY_LISTS.map((l) => {
        const fresh = unitNewWords(l)?.length;
        return { slug: l.slug, title: l.title, count: l.words.length, ...(fresh ? { fresh } : {}) };
      })}
    />
  );
}
