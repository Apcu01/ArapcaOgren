import WritingView from '@/components/WritingView';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arapça yazı atölyesi: yazım denetimi ve yazma çalışması',
  description: 'Sınavdaki gibi bir konuda Arapça yaz: ع ve ا, ز ذ ظ ض, س ص ث gibi karışan harflerdeki yazım hatalarını bul, nedenini öğren, karıştırdığın harflerle alıştırma yap.',
  path: '/yazma'
});

export default function WritingPage() {
  return <WritingView />;
}
