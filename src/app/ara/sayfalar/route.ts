import { GUIDES } from '@/lib/guides';
import { unitList } from '@/lib/list-seo';
import { NAV_GROUPS } from '@/lib/nav';
import { READY_LISTS } from '@/lib/ready-lists';
import type { PageRow } from '@/lib/site-search';
import { SURAHS } from '@/lib/surahs';
import { getTopics } from '@/lib/topics';

// Aramada kelimelerin yanında gösterilen dersler, yazılar, listeler ve sayfalar. Arama kutusuna dokunulunca bir kez indirilir
export const revalidate = 3600;

export async function GET() {
  const rows: PageRow[] = [
    ...(await getTopics()).map((t): PageRow => [t.name, 'Ders', `/konu/${t.id}`, `${t.tags || ''} ${t.desc}`.replace(/<[^>]*>|[{}]/g, ' ')]),
    ...GUIDES.map((g): PageRow => [g.short, 'Rehber', `/rehber/${g.slug}`, g.title]),
    ...READY_LISTS.filter((l) => !unitList(l)).map((l): PageRow => [l.title, 'Kelime listesi', `/hazir-listeler/${l.slug}`, l.grade ? '' : l.description]),
    ...SURAHS.map((s): PageRow => [s.name, 'Kısa sure', `/kisa-sureler/${s.slug}`, 'sure suresi']),
    ...NAV_GROUPS.flatMap((g) => g.links).filter((l) => l.href !== '/').map((l): PageRow => [l.label, 'Sayfa', l.href, l.desc])
  ];
  return Response.json([...new Map(rows.map((r) => [r[2], r])).values()], { headers: { 'X-Robots-Tag': 'noindex' } });
}
