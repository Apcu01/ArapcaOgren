import 'server-only';
import { sql } from 'drizzle-orm';
import { db } from '@/db';
import { cleanAttempts } from './ratelimit';

/* Kayıt tabloları sınırsız büyümesin. Süreler gizlilik metniyle aynı olmalı (gizlilik/page.tsx, "Ne kadar saklıyoruz").
   Sayfa açılış kayıtları en çok 30 günlük istatistikte kullanılır; ders ve alıştırma kayıtları bir yıllık karşılaştırma için kalır. */
export const KEEP_DAYS = { view: 180, study: 365, lookup: 365 } as const;
/** Bir seferde silinen satır: tablo uzun süre kilitlenmesin; kalanı sonraki turda silinir (10 dakikada bir) */
const BATCH = 5000;

export async function cleanOldRecords() {
  const jobs = [
    cleanAttempts(),
    db.execute(sql`DELETE FROM events WHERE type = 'view' AND created_at < NOW() - INTERVAL ${sql.raw(String(KEEP_DAYS.view))} DAY LIMIT ${sql.raw(String(BATCH))}`),
    db.execute(sql`DELETE FROM events WHERE created_at < NOW() - INTERVAL ${sql.raw(String(KEEP_DAYS.study))} DAY LIMIT ${sql.raw(String(BATCH))}`),
    db.execute(sql`DELETE FROM lookup_log WHERE created_at < NOW() - INTERVAL ${sql.raw(String(KEEP_DAYS.lookup))} DAY LIMIT ${sql.raw(String(BATCH))}`)
  ];
  for (const r of await Promise.allSettled(jobs)) if (r.status === 'rejected') console.error('Eski kayıtlar silinemedi:', (r.reason as Error).message);
}
