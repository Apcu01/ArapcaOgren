import type { MetadataRoute } from 'next';
import { eq } from 'drizzle-orm';
import { db, schema } from '@/db';
import { siteOrigin } from '@/lib/site';
import { getWordPages } from '@/lib/words';
import { READY_LISTS } from '@/lib/ready-lists';
import { unitList } from '@/lib/list-seo';
import { getReadings } from '@/lib/reading-store';
import { GUIDES } from '@/lib/guides';
import { GRADES, gradeSlug } from '@/lib/school-units';
import { NAMES } from '@/lib/names';
import { SURAHS } from '@/lib/surahs';
import { VERBS } from '@/lib/verbs';
import { PAGES_UPDATED, SCHOOL_UPDATED, SECTION_UPDATED, SITEMAP_SECTIONS, type SitemapSection } from '@/lib/sitemap-sections';

export const dynamic = 'force-dynamic';

/* Bölüm bölüm site haritası: /sitemaps/sitemap/<bölüm>.xml. Dizin /sitemap.xml'de (src/app/sitemap.xml/route.ts). */
export async function generateSitemaps() {
  return SITEMAP_SECTIONS.map((id) => ({ id }));
}

async function publishedTopics() {
  return db.select({ id: schema.topics.id, updatedAt: schema.topics.updatedAt }).from(schema.topics).where(eq(schema.topics.published, true));
}

async function section(id: SitemapSection, base: string): Promise<MetadataRoute.Sitemap> {
  const day = id === 'genel' || id === 'rehber' ? undefined : new Date(SECTION_UPDATED[id]);
  switch (id) {
    case 'genel': {
      const topics = await publishedTopics();
      const last = topics.reduce((m, t) => (t.updatedAt > m ? t.updatedAt : m), new Date(0));
      const page = new Date(PAGES_UPDATED);
      return [
        { url: `${base}/`, lastModified: page > last ? page : last, changeFrequency: 'weekly', priority: 1 },
        { url: `${base}/seviye-testi`, changeFrequency: 'yearly', priority: 0.7 },
        { url: `${base}/alfabe`, lastModified: page, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${base}/alistir`, lastModified: page, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${base}/alfabe/klavye`, changeFrequency: 'yearly', priority: 0.5 },
        { url: `${base}/zit-es-anlamlilar`, changeFrequency: 'monthly', priority: 0.6 },
        { url: `${base}/yazma`, changeFrequency: 'monthly', priority: 0.6 },
        { url: `${base}/turkcedeki-arapca`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${base}/video`, changeFrequency: 'weekly', priority: 0.5 },
        { url: `${base}/sozluk`, lastModified: page > last ? page : last, changeFrequency: 'weekly', priority: 0.6 },
        { url: `${base}/yenilikler`, changeFrequency: 'weekly', priority: 0.3 },
        { url: `${base}/hakkinda`, changeFrequency: 'monthly', priority: 0.4 },
        { url: `${base}/gizlilik`, changeFrequency: 'yearly', priority: 0.2 },
        { url: `${base}/kullanim-kosullari`, changeFrequency: 'yearly', priority: 0.2 },
        { url: `${base}/kelime-bul`, lastModified: page, changeFrequency: 'monthly', priority: 0.6 },
        ...['/ogretmenler', '/calisma-kagidi', ...GRADES.map((g) => `/calisma-kagidi/${gradeSlug(g)}`)].map((p) => ({ url: base + p, lastModified: new Date(SCHOOL_UPDATED), changeFrequency: 'monthly' as const, priority: 0.8 })),
        { url: `${base}/calisma-kagidi/harfler`, changeFrequency: 'yearly', priority: 0.6 },
        ...['', ...SURAHS.map((s) => `/${s.slug}`)].map((x) => ({ url: `${base}/kisa-sureler${x}`, changeFrequency: 'yearly' as const, priority: 0.7 })),
        { url: `${base}/canli`, changeFrequency: 'monthly', priority: 0.5 }
      ];
    }
    case 'dersler':
      return (await publishedTopics()).map((t) => ({ url: `${base}/konu/${t.id}`, lastModified: t.updatedAt > day! ? t.updatedAt : day, changeFrequency: 'monthly' as const, priority: 0.8 }));
    case 'rehber':
      return [
        { url: `${base}/rehber`, changeFrequency: 'monthly', priority: 0.7 },
        ...GUIDES.map((g) => ({ url: `${base}/rehber/${g.slug}`, lastModified: new Date(g.updated), changeFrequency: 'monthly' as const, priority: 0.7 }))
      ];
    case 'okuma':
      return [
        { url: `${base}/okuma`, lastModified: day, changeFrequency: 'monthly', priority: 0.7 },
        ...(await getReadings()).map((r) => ({ url: `${base}/okuma/${r.slug}`, lastModified: day, changeFrequency: 'monthly' as const, priority: 0.6 }))
      ];
    case 'listeler':
      return [
        { url: `${base}/hazir-listeler`, lastModified: day, changeFrequency: 'monthly', priority: 0.6 },
        ...READY_LISTS.filter((l) => !l.grade && !unitList(l)).map((l) => ({ url: `${base}/hazir-listeler/${l.slug}`, lastModified: day, changeFrequency: 'monthly' as const, priority: 0.5 }))
      ];
    case 'yazilis':
      return ['', '/isimler', '/dini-ifadeler', ...NAMES.map((n) => `/${n.slug}`)].map((p) => ({ url: `${base}/arapca-yazilisi${p}`, lastModified: day, changeFrequency: 'monthly' as const, priority: !p || p === '/isimler' ? 0.7 : 0.5 }));
    case 'fiil':
      return ['', '/emsile', ...VERBS.map((v) => `/${v.slug}`)].map((p) => ({ url: `${base}/fiil-cekimi${p}`, lastModified: day, changeFrequency: 'monthly' as const, priority: p ? 0.6 : 0.7 }));
    case 'kelime':
      return [
        { url: `${base}/kelime`, lastModified: day, changeFrequency: 'weekly', priority: 0.6 },
        ...(await getWordPages()).map((w) => ({ url: `${base}/kelime/${w.slug}`, lastModified: day, changeFrequency: 'monthly' as const, priority: 0.5 }))
      ];
  }
}

export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const id = (await props.id).replace(/\.xml$/, '') as SitemapSection;
  if (!SITEMAP_SECTIONS.includes(id)) return [];
  return section(id, siteOrigin());
}
