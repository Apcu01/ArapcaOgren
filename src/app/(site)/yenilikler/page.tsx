import NewsView from '@/components/NewsView';
import { getNews } from '@/lib/news';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Yenilikler',
  description: 'ArapcaOgren sitesine eklenen yeni dersler, okuma metinleri, alıştırmalar ve özelliklerin duyuruları.',
  path: '/yenilikler'
});

export default async function NewsPage() {
  // Tablo henüz yoksa (yayından sonra db:migrate çalışmadıysa) sayfa boş liste gösterir
  const list = await getNews().catch(() => []);
  return <NewsView list={list} />;
}
