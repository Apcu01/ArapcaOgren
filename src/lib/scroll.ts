/** Sayfa içi kaydırma: cihazda ya da ayarlarda hareket azaltıldıysa kaydırma canlandırılmaz */
export const smooth = (): ScrollBehavior =>
  document.body.classList.contains('no-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
