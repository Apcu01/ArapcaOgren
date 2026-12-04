import { NextResponse } from 'next/server';
import { z } from 'zod';
import { parse } from '@/lib/api';
import { BOOK_COOKIE, checkCode } from '@/lib/book';
import { limitCheck, recordAttempt } from '@/lib/ratelimit';

const Body = z.object({ code: z.string().trim().min(1, 'Giriş kodunu yaz.').max(64) });
const cookieOpts = (maxAge: number) => ({ httpOnly: true, sameSite: 'lax' as const, secure: process.env.NODE_ENV === 'production', path: '/', maxAge });

// Kitap giriş kodu: doğruysa 180 gün geçerli çerez yazılır; hatalı denemeler IP başına sınırlıdır
export async function POST(req: Request) {
  const blocked = await limitCheck('book', req, null);
  if (blocked) return blocked;
  const p = await parse(req, Body);
  if ('res' in p) return p.res;
  const token = await checkCode(p.data.code);
  await recordAttempt('book', req, null, !!token);
  if (!token) return NextResponse.json({ error: 'Giriş kodu yanlış.' }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(BOOK_COOKIE, token, cookieOpts(180 * 86400));
  return res;
}

// Bu tarayıcıda kitabı kapat
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(BOOK_COOKIE, '', cookieOpts(0));
  return res;
}
