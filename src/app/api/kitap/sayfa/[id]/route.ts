import { bookImage, bookUnlocked } from '@/lib/book';

type Ctx = { params: Promise<{ id: string }> };
const notFound = () => new Response('Bulunamadı', { status: 404, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
const SIZES = { kucuk: 'thumb', orta: 'mid' } as const;

// Kitap sayfası görüntüsü (?k=kucuk: küçük önizleme, ?k=orta: telefon boyu); giriş kodu açılmamışsa sayfa yokmuş gibi davranır.
// Görsel değişince sayfa yeni kimlikle yüklenir (scripts/book.ts), bu yüzden bir kimliğin görseli hiç değişmez: tarayıcı bir yıl saklar.
// Vary: Cookie: kitap bu tarayıcıda kapatılınca saklanan görsel de çerezsiz istekte kullanılmaz.
export async function GET(req: Request, { params }: Ctx) {
  if (!(await bookUnlocked())) return notFound();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) return notFound();
  const k = new URL(req.url).searchParams.get('k');
  const img = await bookImage(id, k && Object.hasOwn(SIZES, k) ? SIZES[k as keyof typeof SIZES] : 'full');
  if (!img) return notFound();
  return new Response(new Uint8Array(img.data), {
    headers: { 'Content-Type': img.mime, 'Cache-Control': 'private, max-age=31536000, immutable', 'X-Robots-Tag': 'noindex', 'Vary': 'Cookie' }
  });
}
