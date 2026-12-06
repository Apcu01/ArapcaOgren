/**
 * Kodla açılan kitap sayfası (/kitap) için yardımcı betik.
 *
 *   npx tsx scripts/book.ts code <kod>                Giriş kodunu belirler ya da değiştirir (bütün kitaplar için tek kod;
 *                                                     eski kodla açılmış tarayıcılar kapanır)
 *   npx tsx scripts/book.ts upload <kitap> <klasör>   <kitap> numaralı kitabın (src/lib/book-shared.ts içindeki BOOKS: 1, 2)
 *                                                     sayfalarını klasördeki sayfa.json'a göre yükler. Görseli aynı olan sayfa
 *                                                     yalnızca yerine taşınır; yeni ya da değişen görseller yüklenir; listede
 *                                                     olmayan sayfalar silinir. Kitabın sayfalarının dörtte birinden çoğu
 *                                                     silinecekse hiçbir şey yapmadan durur (yanlış kitap numarası ya da klasör);
 *                                                     bilerek yapılıyorsa sona --sil-onay eklenir.
 *
 * sayfa.json: [{ "file": "a00.webp", "unit": 1 }, ...] sırası kitaptaki sıradır.
 * Gerekli: .env.local içinde DATABASE_URL
 */
import { config } from 'dotenv';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import mysql from 'mysql2/promise';
import { dbConfig } from '../src/db/connection';
import { bookByNo } from '../src/lib/book-shared';
import sharp from 'sharp';

config({ path: '.env.local', quiet: true });
config({ quiet: true });

const normCode = (s: string) => s.normalize('NFC').toLowerCase().replace(/[\s-]+/g, '');
const sha1 = (b: Buffer) => crypto.createHash('sha1').update(b).digest('hex');
const USAGE = 'Kullanım: book.ts code <kod> | upload <kitap> <klasör> [--sil-onay]';

async function code(c: mysql.Connection, arg: string) {
  if ([...normCode(arg)].length < 6) throw new Error('Kod en az 6 karakter olmalı.');
  const salt = crypto.randomBytes(16).toString('hex');
  const v = 'scrypt$' + salt + '$' + crypto.scryptSync(normCode(arg), salt, 32).toString('hex');
  await c.query('INSERT INTO site_settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)', ['book_code', v]);
  console.log('Giriş kodu kaydedildi.');
}

async function upload(c: mysql.Connection, no: string, dir: string, force: boolean) {
  const book = bookByNo(no);
  if (!book) throw new Error(`Kitap numarası bilinmiyor: ${no}. ${USAGE}`);
  const list = JSON.parse(fs.readFileSync(path.join(dir, 'sayfa.json'), 'utf8')) as { file: string; unit: number }[];
  for (const p of list) {
    if (!Number.isInteger(p.unit) || p.unit < 1) throw new Error(`sayfa.json: ${p.file} için ünite numarası geçersiz.`);
    if (!fs.existsSync(path.join(dir, p.file))) throw new Error(`sayfa.json: ${p.file} klasörde yok.`);
  }
  // Görseli aynı olan eski satır (yeri değişmiş olsa da) korunur: kimliği ve adresi aynı kalır, yeniden yüklenmez.
  // Yeni ya da değişen sayfa yeni kimlikle eklenir: adresi değişir, tarayıcıda saklanan eski görsel gösterilmez.
  const [rows] = await c.query<(mysql.RowDataPacket & { id: number; h: string })[]>('SELECT id, SHA1(data) AS h FROM book_pages WHERE book = ? ORDER BY position', [book.id]);
  const free = new Map<string, number[]>();
  for (const r of rows) free.set(r.h, [...(free.get(r.h) ?? []), r.id]);
  const reuse = list.map((p) => free.get(sha1(fs.readFileSync(path.join(dir, p.file))))?.shift() ?? null);
  const removed = rows.length - reuse.filter((id) => id !== null).length;
  if (rows.length && removed > rows.length / 4 && !force)
    throw new Error(`${book.title} kitabının ${rows.length} sayfasından ${removed} tanesi silinecek ya da yenisiyle değişecekti; hiçbir şey değişmedi. Kitap numarası ve klasör doğruysa sona --sil-onay ekle.`);
  const TEMP = 1_000_000;
  let added = 0;
  // Tek işlem: site yükleme bitene kadar eski sırayı görür
  await c.beginTransaction();
  try {
    // (book, position) benzersiz olduğu için eski sayfalar önce geçici yerlere alınır
    await c.query('UPDATE book_pages SET position = position + ? WHERE book = ?', [TEMP, book.id]);
    for (const [i, p] of list.entries()) {
      const pos = i + 1;
      const id = reuse[i];
      if (id) {
        await c.query('UPDATE book_pages SET position = ?, unit = ? WHERE id = ?', [pos, p.unit, id]);
        continue;
      }
      const data = fs.readFileSync(path.join(dir, p.file));
      const m = await sharp(data).metadata();
      const thumb = await sharp(data).resize(360).webp({ quality: 70 }).toBuffer();
      await c.query(`INSERT INTO book_pages (book, unit, position, mime, width, height, data, thumb) VALUES (?, ?, ?, 'image/webp', ?, ?, ?, ?)`,
        [book.id, p.unit, pos, m.width, m.height, data, thumb]);
      added++;
    }
    // Listede artık olmayan eski sayfalar silinir
    const [del] = await c.query<mysql.ResultSetHeader>('DELETE FROM book_pages WHERE book = ? AND position > ?', [book.id, TEMP]);
    await c.commit();
    console.log(`${book.title}: ${added} sayfa yüklendi, ${list.length - added} sayfa aynıydı, ${del.affectedRows} eski sayfa silindi.`);
  } catch (e) {
    await c.rollback();
    throw e;
  }
}

async function main() {
  const args = process.argv.slice(2).filter((a) => a !== '--sil-onay');
  const force = process.argv.includes('--sil-onay');
  const [cmd, a, b] = args;
  if (!(cmd === 'code' && a) && !(cmd === 'upload' && a && b)) { console.log(USAGE); process.exit(1); }
  if (cmd === 'upload' && !bookByNo(a)) { console.error(`Kitap numarası bilinmiyor: ${a}. ${USAGE}`); process.exit(1); }
  const c = await mysql.createConnection(dbConfig());
  try {
    if (cmd === 'code') await code(c, a);
    else await upload(c, a, b, force);
  } finally {
    await c.end();
  }
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
