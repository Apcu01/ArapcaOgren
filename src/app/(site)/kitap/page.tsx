import BookView from '@/components/BookView';
import { bookPages, bookUnlocked } from '@/lib/book';

// Kitap: yalnızca giriş koduyla açılır; arama motorlarına kapalı, sitede bağlantısı yok
export const metadata = { title: 'Kitap', robots: { index: false, follow: false } };

export default async function BookPage() {
  // Tablolar henüz yoksa (db:migrate çalışmadıysa) kilitli görünür
  const open = await bookUnlocked().catch(() => false);
  const pages = open ? await bookPages() : [];
  return <BookView open={open} pages={pages} />;
}
