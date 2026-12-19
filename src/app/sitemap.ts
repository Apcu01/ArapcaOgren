import type { MetadataRoute } from 'next';
import { eq } from 'drizzle-orm';
import { db, schema } from '@/db';
import { siteOrigin } from '@/lib/site';
import { getWordPages } from '@/lib/words';
import { READY_LISTS } from '@/lib/ready-lists';
import { getReadings } from '@/lib/reading-store';
import { GUIDES } from '@/lib/guides';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteOrigin();
  const words = await getWordPages();
  const topics = await db.select({ id: schema.topics.id, updatedAt: schema.topics.updatedAt }).from(schema.topics).where(eq(schema.topics.published, true));
  const last = topics.reduce((m, t) => (t.updatedAt > m ? t.updatedAt : m), new Date(0));
  return [
    { url: `${base}/`, lastModified: last, changeFrequency: 'weekly', priority: 1 },
    ...topics.map((t) => ({ url: `${base}/konu/${t.id}`, lastModified: t.updatedAt, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${base}/seviye-testi`, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/alfabe`, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/alfabe/klavye`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${base}/zit-es-anlamlilar`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/yazma`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/turkcedeki-arapca`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/sozluk`, lastModified: last, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/yenilikler`, changeFrequency: 'weekly', priority: 0.3 },
    { url: `${base}/hakkinda`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/gizlilik`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/kullanim-kosullari`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/kelime-bul`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/canli`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/hazir-listeler`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/rehber`, changeFrequency: 'monthly', priority: 0.7 },
    ...GUIDES.map((g) => ({ url: `${base}/rehber/${g.slug}`, lastModified: new Date(g.updated), changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${base}/okuma`, changeFrequency: 'monthly', priority: 0.7 },
    ...(await getReadings()).map((r) => ({ url: `${base}/okuma/${r.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...READY_LISTS.map((l) => ({ url: `${base}/hazir-listeler/${l.slug}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${base}/kelime`, changeFrequency: 'weekly', priority: 0.6 },
    ...words.map((w) => ({ url: `${base}/kelime/${w.slug}`, changeFrequency: 'monthly' as const, priority: 0.5 }))
  ];
}
