import { useEffect, useRef, type RefObject } from 'react';

/* Açık pencerenin klavye davranışı: odak pencereye girer, Tab ile dışarı (arkadaki sayfaya) çıkmaz, kapanınca pencereyi açan
   düğmeye döner. Üst üste iki pencere açıkken (etkinlik içinde hata bildirimi) yalnızca en üstteki dinler. */
const stack: RefObject<HTMLElement | null>[] = [];
const TAB = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), audio[controls], [tabindex]:not([tabindex="-1"])';

export function useDialog(ref: RefObject<HTMLElement | null>, open = true, onEscape?: () => void) {
  const esc = useRef(onEscape);
  useEffect(() => { esc.current = onEscape; });
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    const inside = () => !!ref.current?.contains(document.activeElement);
    const enter = () => { const box = ref.current; (box?.hasAttribute('tabindex') ? box : box?.querySelector<HTMLElement>(TAB))?.focus({ preventScroll: true }); };
    if (!inside()) enter();
    stack.push(ref);
    const key = (e: KeyboardEvent) => {
      const box = ref.current;
      if (!box || stack[stack.length - 1] !== ref) return;
      if (e.key === 'Tab') {
        const els = [...box.querySelectorAll<HTMLElement>(TAB)].filter((x) => x.getClientRects().length > 0);
        const at = document.activeElement;
        const edge = e.shiftKey ? els[0] : els[els.length - 1];
        if (!els.length) e.preventDefault();
        else if (!inside() || at === edge || (e.shiftKey && at === box)) { e.preventDefault(); (e.shiftKey ? els[els.length - 1] : els[0]).focus(); }
        return;
      }
      // Basılan düğme ekrandan kalkınca odak sayfaya düşer: tuşlar (Esc, 1-4) yine pencereye gider
      if (!inside() && e.isTrusted) {
        e.stopPropagation();
        enter();
        if (!box.dispatchEvent(new KeyboardEvent('keydown', { key: e.key, code: e.code, bubbles: true, cancelable: true }))) e.preventDefault();
        return;
      }
      if (e.key === 'Escape' && esc.current) { e.stopPropagation(); esc.current(); }
    };
    document.addEventListener('keydown', key, true);
    return () => {
      document.removeEventListener('keydown', key, true);
      stack.splice(stack.indexOf(ref), 1);
      if (back?.isConnected) back.focus({ preventScroll: true });
    };
  }, [ref, open]);
}
