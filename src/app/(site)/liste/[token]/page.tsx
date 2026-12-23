import Link from 'next/link';
import OpenList from '@/components/lists/OpenList';
import { getShared } from '@/lib/lists';

type Params = { params: Promise<{ token: string }> };

// Paylaşılan listeler gizli bağlantıyla açılır: arama motorlarına kapalı
export async function generateMetadata({ params }: Params) {
  const l = await getShared((await params).token);
  return {
    title: l ? `${l.title} (kelime listesi)` : 'Liste bulunamadı',
    description: l ? `${l.owner} tarafından paylaşılan ${l.count} kelimelik Arapça kelime listesi.` : undefined,
    robots: { index: false, follow: false }
  };
}

export default async function SharedListPage({ params }: Params) {
  const { token } = await params;
  const l = await getShared(token);
  if (!l) {
    return (
      <div className="max-w-[560px] mx-auto px-4 py-16 flex flex-col items-center text-center gap-4">
        <h1 className="m-0 text-[28px] font-bold">Bu liste artık paylaşılmıyor</h1>
        <p className="m-0 text-mute">Listenin sahibi paylaşımı kapatmış ya da bağlantıyı yenilemiş olabilir. Güncel bağlantıyı listenin sahibinden iste.</p>
        <Link href="/listelerim" className="h-11 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center hover:text-onacc">Listelerime git</Link>
      </div>
    );
  }
  return (
    <OpenList store={`liste:${token}`} page={`/liste/${token}`} title={l.title} words={l.items} copyUrl={`/api/shared/${token}/copy`} live={`/canli?paylasim=${token}`}
      intro={
        <div className="flex flex-col gap-2">
          <h1 className="m-0 text-[32px] sm:text-[46px] leading-[1.12] font-bold tracking-tight wrap-break-word">{l.title}</h1>
          <p className="m-0 text-[17px] text-mute leading-relaxed max-w-[720px]">{l.owner} paylaştı. {l.count} kelime.{l.description ? ' ' + l.description : ''}</p>
        </div>
      } />
  );
}
