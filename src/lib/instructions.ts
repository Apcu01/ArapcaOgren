import { normAr } from './text';

/* Kitaptaki alıştırma yönergeleri: emir kipindeki yönerge fiiliyle başlayan, en az iki kelimelik kalıplar.
   Kelime listelerinde çalışılır ama kelime sayfası, dizin ve site haritası için anlamsızdır. */
const INSTR = ['اكتب', 'استمع', 'انظر', 'صل', 'اجب', 'لاحظ', 'ضع', 'اقرا', 'حول', 'اكمل', 'اشترك', 'صف', 'رتب', 'صحح', 'اختر', 'تدرب', 'استخدم'];
export function isInstruction(ar: string) {
  const ws = normAr(ar).trim().split(/\s+/);
  if (ws.length < 2) return false;
  const first = ws[0].replace(/^و/, '');
  return INSTR.includes(first) || (first === 'اعد' && ws[1] === 'الحوار') || (first === 'سل' && ws[1].startsWith('زميل'));
}
