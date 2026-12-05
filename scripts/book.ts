/**
 * Kodla açılan kitap sayfası (/kitap) için yardımcı betik.
 *
 *   npx tsx scripts/book.ts code <kod>            Giriş kodunu belirler ya da değiştirir (eski kodla açılmış tarayıcılar kapanır)
 *   npx tsx scripts/book.ts upload <klasör>       Klasördeki sayfa.json'a göre sayfaları yükler (görseli aynı olan sayfa
 *                                                 yalnızca yerine taşınır; yeni ya da değişen görseller yüklenir)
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
import sharp from 'sharp';

config({ path: '.env.local', quiet: true });
config({ quiet: true });

const BOOK = 'silsiletul-lisan-1';
const normCode = (s: string) => s.normalize('NFC').toLowerCase().replace(/[\s-]+/g, '');

async function main() {
  const [cmd, arg] = process.argv.slice(2);
  if (!cmd || !arg) { console.log('Kullanım: book.ts code <kod> | upload <klasör>'); process.exit(1); }
  const c = await mysql.createConnection(dbConfig());
  if (cmd === 'code') {
    if ([...normCode(arg)].length < 6) throw new Error('Kod en az 6 karakter olmalı.');
    const salt = crypto.randomBytes(16).toString('hex');
    const v = 'scrypt$' + salt + '$' + crypto.scryptSync(normCode(arg), salt, 32).toString('hex');
    await c.query('INSERT INTO site_settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)', ['book_code', v]);
    console.log('Giriş kodu kaydedildi.');
  } else if (cmd === 'upload') {
    const list = JSON.parse(fs.readFileSync(path.join(arg, 'sayfa.json'), 'utf8')) as { file: string; unit: number }[];
    // Görseli aynı olan eski satır (yeri değişmiş olsa da) korunur: kimliği ve adresi aynı kalır, yeniden yüklenmez.
    // Yeni ya da değişen sayfa yeni kimlikle eklenir: adresi değişir, tarayıcıda saklanan eski görsel gösterilmez.
    const [rows] = await c.query<(mysql.RowDataPacket & { id: number; h: string })[]>('SELECT id, SHA1(data) AS h FROM book_pages WHERE book = ? ORDER BY position', [BOOK]);
    const free = new Map<string, number[]>();
    for (const r of rows) free.set(r.h, [...(free.get(r.h) ?? []), r.id]);
    const TEMP = 1_000_000;
    let added = 0;
    // Tek işlem: site yükleme bitene kadar eski sırayı görür
    await c.beginTransaction();
    try {
      // (book, position) benzersiz olduğu için eski sayfalar önce geçici yerlere alınır
      await c.query('UPDATE book_pages SET position = position + ? WHERE book = ?', [TEMP, BOOK]);
      for (const [i, p] of list.entries()) {
        const pos = i + 1;
        const data = fs.readFileSync(path.join(arg, p.file));
        const id = free.get(crypto.createHash('sha1').update(data).digest('hex'))?.shift();
        if (id) {
          await c.query('UPDATE book_pages SET position = ?, unit = ? WHERE id = ?', [pos, p.unit, id]);
          continue;
        }
        const m = await sharp(data).metadata();
        const thumb = await sharp(data).resize(360).webp({ quality: 70 }).toBuffer();
        await c.query(`INSERT INTO book_pages (book, unit, position, mime, width, height, data, thumb) VALUES (?, ?, ?, 'image/webp', ?, ?, ?, ?)`,
          [BOOK, p.unit, pos, m.width, m.height, data, thumb]);
        added++;
      }
      // Listede artık olmayan eski sayfalar silinir
      const [del] = await c.query<mysql.ResultSetHeader>('DELETE FROM book_pages WHERE book = ? AND position > ?', [BOOK, TEMP]);
      await c.commit();
      console.log(`${added} sayfa yüklendi, ${list.length - added} sayfa aynıydı, ${del.affectedRows} eski sayfa silindi.`);
    } catch (e) {
      await c.rollback();
      throw e;
    }
  }
  await c.end();
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
