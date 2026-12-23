'use client';

/* Önceden yüklemesi ölçülü bağlantı. next/link ekrana giren her bağlantının sayfasını hemen indirir: ana sayfayı sona kaydıran
   ziyaretçi açmayacağı 40'tan çok dersin verisini (~400 KB) indiriyor, telefon bu verileri işlerken dokunulan sayfa da geç
   açılıyordu (ölçüldü). Burada yalnızca ekranda biraz duran bağlantı indirilir. Çok bağlantılı listelerde kullanılır;
   öbür yerlerde next/link yeterli. Veri tasarrufu açıksa ya da bağlantı 2G ise hiçbiri önceden indirilmez. */
import NextLink from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, type ComponentProps, type PointerEvent } from 'react';

/** Bağlantı ekranda bu kadar durursa (kaydırılıp geçilmiyorsa) sayfası önceden indirilir */
const DWELL = 1000;

const seen = new WeakMap<Element, (on: boolean) => void>();
let io: IntersectionObserver | null = null;
function watch(el: Element, fn: (on: boolean) => void) {
  io ??= new IntersectionObserver((es) => es.forEach((e) => seen.get(e.target)?.(e.isIntersecting)));
  seen.set(el, fn);
  io.observe(el);
  return () => { io?.unobserve(el); seen.delete(el); };
}

function frugal() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c && (!!c.saveData || /2g/.test(c.effectiveType || ''));
}

export default function Link({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, 'href' | 'prefetch' | 'ref'> & { href: string }) {
  const router = useRouter();
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver !== 'function' || frugal()) return;
    let t: ReturnType<typeof setTimeout>;
    const stop = watch(el, (on) => { clearTimeout(t); if (on) t = setTimeout(() => router.prefetch(href), DWELL); });
    return () => { clearTimeout(t); stop(); };
  }, [href, router]);
  // Bilgisayarda fareyle üstüne gelince beklemeden
  const over = (e: PointerEvent<HTMLAnchorElement>) => { if (e.pointerType === 'mouse' && !frugal()) router.prefetch(href); };
  return <NextLink {...rest} ref={ref} href={href} prefetch={false} onPointerEnter={over} />;
}
