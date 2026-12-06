import { notFound } from 'next/navigation';
import BookView, { BookLock } from '@/components/BookView';
import { bookPages, bookShelf, bookUnlocked } from '@/lib/book';
import { bookByNo } from '@/lib/book-shared';

// Başlıkta kitabın adı yok: kod girilmemiş tarayıcı hangi kitapların olduğunu görmez
export const metadata = { title: 'Kitap', robots: { index: false, follow: false } };

type Params = { params: Promise<{ kitap: string }> };

// Bir kitabın sayfaları (/kitap/1, /kitap/2)
export default async function BookPage({ params }: Params) {
  // Kod girilmemişse her numarada aynı form görünür; olmayan kitap ancak kod girildikten sonra 404 olur
  if (!(await bookUnlocked().catch(() => false))) return <BookLock />;
  const book = bookByNo((await params).kitap);
  if (!book) notFound();
  const [pages, shelf] = await Promise.all([bookPages(book.id), bookShelf()]);
  return <BookView no={book.no} pages={pages} shelf={shelf.some((b) => b.no !== book.no)} />;
}
