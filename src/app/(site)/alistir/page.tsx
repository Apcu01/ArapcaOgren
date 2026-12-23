import PracticeView from '@/components/PracticeView';
import { unitList } from '@/lib/list-seo';
import { READY_LISTS } from '@/lib/ready-lists';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arapça alıştırmalar ve kelime oyunları',
  description: 'Üyelik istemeyen Arapça alıştırmalar: kelime kartları, test, eşleştirme, dört kelime oyunu, dinleme, dikte, okuma ve yazma. Konunu seç, hemen başla.',
  path: '/alistir'
});

export default function PracticePage() {
  // Oyunlarda seçilecek listeler: kelime sayısı oyuna yeten konu listeleri
  const lists = READY_LISTS.filter((l) => !l.grade && !unitList(l)).map((l) => ({ slug: l.slug, title: l.title, n: l.words.length }));
  const units = READY_LISTS.filter((l) => l.grade).map((l) => ({ slug: l.slug, title: l.title, n: l.words.length }));
  return <PracticeView lists={lists} units={units} />;
}
