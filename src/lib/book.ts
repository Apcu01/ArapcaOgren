import 'server-only';
import crypto from 'node:crypto';
import { and, asc, eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { db, schema } from '@/db';
import { BOOK_ID, type BookPage } from './book-shared';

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

const cookieToken = (stored: string) => crypto.createHash('sha256').update(stored + '|kitap').digest('base64url');

/** Kod doğruysa çerez değerini döndürür */
export async function checkCode(code: string) {
  const stored = await storedHash();
  if (!stored) return null;
  const [, salt, hex] = stored.split('$');
  const want = Buffer.from(hex, 'hex');
  const got = crypto.scryptSync(normCode(code), salt, want.length);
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

export async function bookPages(): Promise<BookPage[]> {
  const P = schema.bookPages;
  return db.select({ id: P.id, unit: P.unit, position: P.position, width: P.width, height: P.height })
    .from(P).where(eq(P.book, BOOK_ID)).orderBy(asc(P.position));
}

export async function bookImage(id: number, thumb: boolean) {
  const P = schema.bookPages;
  const [r] = await db.select({ mime: P.mime, data: thumb ? P.thumb : P.data }).from(P).where(and(eq(P.id, id), eq(P.book, BOOK_ID))).limit(1);
  return r ?? null;
}
