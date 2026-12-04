import { notFound } from 'next/navigation';
import ClassView from '@/components/classes/ClassView';
import { getReadings } from '@/lib/reading-store';
import { READY_LISTS } from '@/lib/ready-lists';
import { getTopics } from '@/lib/topics';

export const metadata = { title: 'Sınıf', robots: { index: false } };

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const topics = (await getTopics()).map((t) => ({ id: t.id, name: `${t.n}. ${t.name}` }));
  const readings = (await getReadings()).map((r) => ({ id: r.slug, name: `${r.title} (${r.level})` }));
  const ready = READY_LISTS.map((l) => ({ id: 'ready:' + l.slug, name: `${l.title} (${l.words.length} kelime)`, group: l.group }));
  return <ClassView id={id} topics={topics} readings={readings} ready={ready} />;
}
