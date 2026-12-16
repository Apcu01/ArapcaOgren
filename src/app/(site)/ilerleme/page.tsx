import ProgressView from '@/components/ProgressView';
import { getTopics, topicSummary } from '@/lib/topics';
import { NOINDEX } from '@/lib/seo';

export const metadata = { title: 'İlerlemem', robots: NOINDEX };

export default async function ProgressPage() {
  return <ProgressView topics={(await getTopics()).map(topicSummary)} />;
}
