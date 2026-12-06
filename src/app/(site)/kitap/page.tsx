import { redirect } from 'next/navigation';
import { BookLock, BookShelf } from '@/components/BookView';
import { bookShelf, bookUnlocked } from '@/lib/book';

// Kitap: yalnızca giriş koduyla açılır; arama motorlarına kapalı, sitede bağlantısı yok
export const metadata = { title: 'Kitap', robots: { index: false, follow: false } };

// Kitap seçme ekranı; yalnızca bir kitabın sayfası varsa doğrudan o kitap açılır
export default async function BookShelfPage() {
  // Tablolar henüz yoksa (db:migrate çalışmadıysa) kilitli görünür
  if (!(await bookUnlocked().catch(() => false))) return <BookLock />;
  const books = await bookShelf();
  if (books.length === 1) redirect(`/kitap/${books[0].no}`);
  return <BookShelf books={books} />;
}
