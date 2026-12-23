'use client';

/* Paylaşılan ya da hazır listeyi kendi listelerine kopyalama. Çalışmak için gerekmez; bu yüzden ana düğme değil, kısa bir satırdır.
   Giriş yapılmamışsa giriş sonrası bu sayfaya dönülür. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '../AppProvider';
import { I, Raw } from '../icons';
import { jsonFetch } from './useList';
import { carryOver } from './useOpenList';

/** homework: liste sınıf ödevi. Öğretmen yalnızca kopyadaki çalışmayı görür */
export default function CopyShared({ copyUrl, back: backPath, store, homework }: { copyUrl: string; back: string; store: string; homework?: boolean }) {
  const { user, session, toast } = useApp();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const back = encodeURIComponent(backPath);

  async function copy() {
    setBusy(true);
    const r = await jsonFetch<{ id: number }>(copyUrl, { method: 'POST' });
    if (r.ok) await carryOver(store, r.data.id);
    setBusy(false);
    if (!r.ok) { toast(r.error); return; }
    toast('Liste kopyalandı. Artık senin listen.');
    router.push(`/listelerim/${r.data.id}`);
  }

  if (session === 'loading') return <span className="h-11" />;
  if (homework) {
    const main = 'min-h-12 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc disabled:opacity-60';
    return (
      <section aria-label="Ödev" className="p-5 rounded-[20px] bg-s5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="m-0 flex-[1_1_300px] leading-relaxed text-soft"><b className="text-ink">Bu liste senin ödevin.</b> Çalışmanın öğretmenine görünmesi için önce listeyi al, sonra oradan çalış.</p>
        {user
          ? <button type="button" onClick={copy} disabled={busy} className={main}>{busy ? 'Alınıyor' : 'Listeyi al ve çalış'} <Raw html={I.arrow(17)} /></button>
          : <Link href={`/giris?next=${back}`} prefetch={false} className={main}>Giriş yap</Link>}
      </section>
    );
  }
  if (!user) {
    return (
      <p className="m-0 text-[15px] text-mute leading-relaxed">
        Hesap gerekmez; ilerlemen bu cihazda durur. Her cihazda görmek ve kelimeleri düzenlemek istersen <Link href={`/giris?next=${back}`} prefetch={false} className="font-semibold">giriş yapıp kopyala</Link> ya da <Link href={`/kayit?next=${back}`} prefetch={false} className="font-semibold">hesap aç</Link>.
      </p>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={copy} disabled={busy} className="min-h-11 px-4 rounded-xl border border-line3 bg-s2 text-soft font-semibold inline-flex items-center gap-2 hover:text-ink hover:border-lineh disabled:opacity-60">
        <Raw html={I.plus(17)} /> {busy ? 'Kopyalanıyor' : 'Listelerime kopyala'}
      </button>
      <span className="flex-1 min-w-[180px] text-sm text-mute2">Kopya senin olur: kelime ekleyip çıkarabilir, her cihazda çalışabilirsin.</span>
    </div>
  );
}
