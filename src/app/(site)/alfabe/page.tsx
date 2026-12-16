import AlphabetView from '@/components/AlphabetView';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arap alfabesi: 28 harf, harekeler ve okuma',
  description: 'Arap alfabesinin 28 harfi, harflerin başta, ortada ve sondaki biçimleri, harekeler ve okuma. Her harfi dinle, çizerek yazmayı öğren, benzer sesleri ayırt et.',
  path: '/alfabe'
});

export default function AlphabetPage() {
  return <AlphabetView />;
}
