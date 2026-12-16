import PairsView from '@/components/PairsView';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arapça zıt ve eş anlamlı kelimeler',
  description: 'Arapçada sık kullanılan zıt ve eş anlamlı kelimeler: büyük ve küçük, yeni ve eski, gitti ve döndü. Sesli dinle, eşleştirme oyunları ve sınırsız pratikle çalış.',
  path: '/zit-es-anlamlilar'
});

export default function PairsPage() {
  return <PairsView />;
}
