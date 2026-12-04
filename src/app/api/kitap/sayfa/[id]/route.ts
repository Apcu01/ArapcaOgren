import { bookImage, bookUnlocked } from '@/lib/book';

type Ctx = { params: Promise<{ id: string }> };
const notFound = () => new Response('Bulunamadı', { status: 404, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });

// Kitap sayfası görüntüsü (?k=kucuk: küçük önizleme); giriş kodu açılmamışsa sayfa yokmuş gibi davranır
export async function GET(req: Request, { params }: Ctx) {
  if (!(await bookUnlocked())) return notFound();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) return notFound();
  const thumb = new URL(req.url).searchParams.get('k') === 'kucuk';
  const img = await bookImage(id, thumb);
  if (!img) return notFound();
  return new Response(new Uint8Array(img.data), {
    headers: { 'Content-Type': img.mime, 'Cache-Control': 'private, max-age=86400', 'X-Robots-Tag': 'noindex', 'Vary': 'Cookie' }
  });
}
