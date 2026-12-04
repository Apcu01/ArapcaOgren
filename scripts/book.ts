/**
 * Kodla açılan kitap sayfası (/kitap) için yardımcı betik.
 *
 *   npx tsx scripts/book.ts code <kod>            Giriş kodunu belirler ya da değiştirir (eski kodla açılmış tarayıcılar kapanır)
 *   npx tsx scripts/book.ts upload <klasör>       Klasördeki sayfa.json'a göre sayfaları yükler (aynı sıradaki sayfa yenilenir)
 *
 * sayfa.json: [{ "file": "a00.webp", "unit": 1 }, ...] sırası kitaptaki sıradır.
 * Gerekli: .env.local içinde DATABASE_URL
 */
import { config } from 'dotenv';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import mysql from 'mysql2/promise';
import sharp from 'sharp';

config({ path: '.env.local', quiet: true });
config({ quiet: true });

const BOOK = 'silsiletul-lisan-1';
const normCode = (s: string) => s.toLowerCase().replace(/[\s-]+/g, '');

async function main() {
  const [cmd, arg] = process.argv.slice(2);
  if (!cmd || !arg) { console.log('Kullanım: book.ts code <kod> | upload <klasör>'); process.exit(1); }
  const c = await mysql.createConnection(process.env.DATABASE_URL!);
  if (cmd === 'code') {
    if (normCode(arg).length < 8) throw new Error('Kod en az 8 karakter olmalı.');
    const salt = crypto.randomBytes(16).toString('hex');
    const v = 'scrypt$' + salt + '$' + crypto.scryptSync(normCode(arg), salt, 32).toString('hex');
    await c.query('INSERT INTO site_settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)', ['book_code', v]);
    console.log('Giriş kodu kaydedildi.');
  } else if (cmd === 'upload') {
    const list = JSON.parse(fs.readFileSync(path.join(arg, 'sayfa.json'), 'utf8')) as { file: string; unit: number }[];
    for (const [i, p] of list.entries()) {
      const file = path.join(arg, p.file);
      const data = fs.readFileSync(file);
      const m = await sharp(data).metadata();
      const thumb = await sharp(data).resize(360).webp({ quality: 70 }).toBuffer();
      await c.query(`INSERT INTO book_pages (book, unit, position, mime, width, height, data, thumb) VALUES (?, ?, ?, 'image/webp', ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE unit = VALUES(unit), mime = VALUES(mime), width = VALUES(width), height = VALUES(height), data = VALUES(data), thumb = VALUES(thumb)`,
        [BOOK, p.unit, i + 1, m.width, m.height, data, thumb]);
      if ((i + 1) % 10 === 0 || i === list.length - 1) console.log(`  ${i + 1} / ${list.length}`);
    }
    await c.query('DELETE FROM book_pages WHERE book = ? AND position > ?', [BOOK, list.length]);
  }
  await c.end();
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
