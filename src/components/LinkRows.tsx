'use client';

/* Binlerce satırlık bağlantı listeleri için düz HTML: her satır ayrı React bileşeni olunca /kelime 2,5 MB tutuyor ve telefonda
   saniyelerce donuyordu. Satırlar sunucuda metin olarak hazırlanır (değerler esc ile kaçırılmış olmalı); tıklama tek yerden
   yakalanıp site içi geçişe çevrilir. JavaScript yokken de bağlantılar çalışır. */
import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';

export default function LinkRows({ html, className }: { html: string; className?: string }) {
  const router = useRouter();
  function go(e: MouseEvent) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest('a');
    if (!a || a.target || a.origin !== location.origin) return;
    e.preventDefault();
    router.push(a.pathname + a.search + a.hash);
  }
  return <ul className={className} onClick={go} dangerouslySetInnerHTML={{ __html: html }} />;
}
