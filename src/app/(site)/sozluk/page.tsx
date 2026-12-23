import DictionaryView from '@/components/DictionaryView';
import { getTopics } from '@/lib/topics';
import { getWordSlugMap } from '@/lib/words';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arapça-Türkçe sözlük',
  description: 'Derslerde geçen bütün Arapça kelimeler: Türkçe ve İngilizce karşılıkları, okunuşları, kökleri ve sesli telaffuzları. Türkçe, İngilizce ya da Arapça ara.',
  path: '/sozluk'
});

// Önceden hazırlanır; ?konu= süzgeci tarayıcıda okunur
export default async function DictionaryPage() {
  const [topics, slugs] = await Promise.all([getTopics(), getWordSlugMap()]);
  // Sözlük yalnızca kelimeleri kullanır: anlatım ve sorular gönderilmez. Kelime sayfasının adresi kelimenin yanında gider
  // (bütün kelimelerin adres listesi ayrıca gönderilince sayfaya ~2300 satır daha giriyordu)
  return <DictionaryView topics={topics.map((t) => ({ id: t.id, n: t.n, name: t.name, words: t.words.map(({ ar, tr, tl, en }) => ({ ar, tr, tl, en, slug: slugs[ar] })) }))} />;
}
