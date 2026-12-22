'use client';

import { useApp } from './AppProvider';

/** Metni panoya kopyalar (Arapça yazımı başka yere yapıştırmak için) */
export default function CopyBtn({ text, label = 'Kopyala', what }: { text: string; label?: string; what?: string }) {
  const { toast } = useApp();
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); toast('Kopyalandı.'); } catch { toast('Kopyalanamadı. Yazıya basılı tutup elle kopyalayabilirsin.'); }
  };
  return (
    <button type="button" onClick={copy} aria-label={what ? `${what}: ${label}` : undefined}
      className="h-9 px-3.5 rounded-lg border border-line3 bg-s2 text-soft text-sm font-semibold hover:border-lineh hover:text-ink">{label}</button>
  );
}
