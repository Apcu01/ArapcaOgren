import 'server-only';
import { NextResponse } from 'next/server';
import type { z } from 'zod';

export const ok = (data: unknown = { ok: true }, status = 200) => NextResponse.json(data, { status });
export const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** İstek gövdesinin en büyük boyutu. En büyük gerçek gövdeler (ders düzenleme, misafir hatalarının aktarımı) bunun çok altındadır */
export const BODY_MAX = 2_000_000;

/** Gövdeyi okur; sınırı aşınca kalanını beklemeden bırakır (null). Boyut başlığı yazılmamış ya da yanlış olabilir, okunan bayt sayılır */
async function readBody(req: Request, max: number) {
  if (Number(req.headers.get('content-length')) > max) return null;
  const reader = req.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) { await reader.cancel().catch(() => null); return null; }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/** JSON gövdesini şemaya göre doğrular; hata varsa ilk mesajı döndürür */
export async function parse<T extends z.ZodType>(req: Request, schema: T): Promise<{ data: z.infer<T> } | { res: NextResponse }> {
  let body: unknown;
  try {
    const text = await readBody(req, BODY_MAX);
    if (text === null) return { res: fail('Gönderilen veri çok büyük.', 413) };
    body = JSON.parse(text);
  } catch { return { res: fail('Geçersiz istek.') }; }
  const r = schema.safeParse(body);
  if (!r.success) return { res: fail(r.error.issues[0]?.message || 'Geçersiz veri.') };
  return { data: r.data };
}
