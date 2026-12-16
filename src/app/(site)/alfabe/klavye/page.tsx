import KeyboardTrainer from '@/components/KeyboardTrainer';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Arapça klavye: Arapça yazmayı öğren',
  description: 'Bilgisayarda Arapça yazmayı öğren: Arapça (101) klavyede harflerin yeri, harf harf yazma oyunu, hız ve doğruluk ölçümü. Arapça klavye eklemeden de çalışır.',
  path: '/alfabe/klavye'
});

export default function KeyboardPage() {
  return <KeyboardTrainer />;
}
