'use client';

import { useApp } from './AppProvider';
import { I, Raw } from './icons';

/** Metni panoya kopyalar (Arapça yazımı başka yere yapıştırmak için). big: kelime sayfasındaki ana düğme */
export default function CopyBtn({ text, label = 'Kopyala', what, big }: { text: string; label?: string; what?: string; big?: boolean }) {
  const { toast } = useApp();
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); toast('Kopyalandı.'); } catch { toast('Kopyalanamadı. Yazıya basılı tutup elle kopyalayabilirsin.'); }
  };
  return (
    <button type="button" onClick={copy} aria-label={what ? `${what}: ${label}` : undefined}
      className={`${big ? 'h-12 px-2 sm:px-5 rounded-xl text-[15px] inline-flex items-center justify-center gap-2' : 'h-9 px-3.5 rounded-lg text-sm'} border border-line3 bg-s2 text-soft font-semibold hover:border-lineh hover:text-ink`}>{big && <Raw html={I.copy(17)} />}{label}</button>
  );
}
