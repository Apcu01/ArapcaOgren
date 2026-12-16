import LoanwordsView from '@/components/LoanwordsView';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Türkçedeki Arapça kelimeler',
  description: 'Kitap, saat, hayat, dünya: Türkçede her gün kullandığımız kelimelerin Arapça aslı ve sesi. Anlamı değişenler ve Arapça çoğuldan gelenler, eşleştirme oyunuyla.',
  path: '/turkcedeki-arapca'
});

export default function LoanwordsPage() {
  return <LoanwordsView />;
}
