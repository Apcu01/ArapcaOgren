import 'server-only';
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import { and, asc, eq, inArray, sql } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { db, schema } from '@/db';
import { BOOKS, type BookPage, type ShelfBook } from './book-shared';

/* Kitap sayfaları yalnızca giriş koduyla açılır. Kodun kendisi saklanmaz: site_settings tablosunda scrypt özeti durur.
   Doğru kod girilince tarayıcıya özetten türetilen bir çerez yazılır; kod değişince eski çerezler kendiliğinden geçersizleşir. */
export const BOOK_COOKIE = 'arb_book';
const SETTING = 'book_code';

/** Kullanıcının yazdığı kod: boşluk ve tire yok sayılır, büyük küçük harf fark etmez; ü gibi harfler klavyeden iki parça gelse de aynı sayılır (NFC) */
export const normCode = (s: string) => s.normalize('NFC').toLowerCase().replace(/[\s-]+/g, '');

export function hashCode(code: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  return 'scrypt$' + salt + '$' + crypto.scryptSync(normCode(code), salt, 32).toString('hex');
}

async function storedHash() {
  const [r] = await db.select({ v: schema.siteSettings.v }).from(schema.siteSettings).where(eq(schema.siteSettings.k, SETTING)).limit(1);
  return r?.v ?? null;
}

// Ayrı iş parçacığında: denemeler sırasında sitenin geri kalanı beklemez
const scrypt = promisify<string, string, number, Buffer>(crypto.scrypt);
const cookieToken = (stored: string) => crypto.createHash('sha256').update(stored + '|kitap').digest('base64url');

/** Kod doğruysa çerez değerini döndürür */
export async function checkCode(code: string) {
  const stored = await storedHash();
  if (!stored) return null;
  const [, salt, hex] = stored.split('$');
  const want = Buffer.from(hex, 'hex');
  const got = await scrypt(normCode(code), salt, want.length);
  return crypto.timingSafeEqual(want, got) ? cookieToken(stored) : null;
}

/** Bu tarayıcı kitabı açmış mı */
export async function bookUnlocked() {
  const v = (await cookies()).get(BOOK_COOKIE)?.value;
  if (!v) return false;
  const stored = await storedHash();
  if (!stored) return false;
  const want = Buffer.from(cookieToken(stored)), got = Buffer.from(v);
  return want.length === got.length && crypto.timingSafeEqual(want, got);
}

const BOOK_IDS = BOOKS.map((b) => b.id);

/** Bir kitabın sayfaları, kitaptaki sırayla (book: veritabanındaki kitap kimliği) */
export async function bookPages(book: string): Promise<BookPage[]> {
  const P = schema.bookPages;
  return db.select({ id: P.id, unit: P.unit, position: P.position, no: P.pageNo, width: P.width, height: P.height })
    .from(P).where(eq(P.book, book)).orderBy(asc(P.position));
}

/** Sayfası yüklenmiş kitaplar (kitap seçme ekranı); kapak olarak ilk sayfa */
export async function bookShelf(): Promise<ShelfBook[]> {
  const P = schema.bookPages;
  const rows = await db.select({ book: P.book, id: P.id, unit: P.unit, width: P.width, height: P.height })
    .from(P).where(inArray(P.book, BOOK_IDS)).orderBy(asc(P.position));
  return BOOKS.flatMap((b) => {
    const r = rows.filter((x) => x.book === b.id);
    if (!r.length) return [];
    const { id, width, height } = r[0];
    return [{ no: b.no, title: b.title, pages: r.length, units: new Set(r.map((x) => x.unit)).size, cover: { id, width, height } }];
  });
}

/** Sayfa görseli: küçük önizleme (360 px), telefon boyu (1200 px; yoksa tam boyut) ya da tam boyut */
export async function bookImage(id: number, size: 'thumb' | 'mid' | 'full') {
  const P = schema.bookPages;
  const data = size === 'thumb' ? P.thumb : size === 'mid' ? sql<Buffer>`COALESCE(${P.mid}, ${P.data})` : P.data;
  const [r] = await db.select({ mime: P.mime, data }).from(P).where(and(eq(P.id, id), inArray(P.book, BOOK_IDS))).limit(1);
  return r ?? null;
}
