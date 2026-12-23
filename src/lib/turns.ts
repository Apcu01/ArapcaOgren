/* Sıra: aynı anahtarla aynı anda en fazla `max` iş yürür, fazlası geliş sırasıyla bekler (sunucu belleğinde; site tek sunucuda çalışır).
   Şifre ve kod denemelerinde sayım ile kayıt arasında zaman geçer: sıra olmadan aynı anda gönderilen istekler birbirini görmez
   ve hepsi sınırın altındaymış gibi geçerdi. */
type Line = { busy: number; wait: (() => void)[] };
const g = globalThis as unknown as { __arbTurns?: Map<string, Line> };
const lines = (g.__arbTurns ??= new Map());

/** Sırada bekleyen en fazla iş; dolunca yeni gelen beklemeden BUSY alır */
export const LINE_MAX = 200;
export const BUSY = Symbol('sıra dolu');

export async function inTurn<T>(key: string, max: number, work: () => Promise<T>): Promise<T | typeof BUSY> {
  let line = lines.get(key);
  if (!line) lines.set(key, (line = { busy: 0, wait: [] }));
  if (line.busy < max) line.busy++;
  else {
    if (line.wait.length >= LINE_MAX) return BUSY;
    // Yer, işi biten tarafından devredilir (busy değişmez): araya yeni gelen giremez
    await new Promise<void>((go) => line.wait.push(go));
  }
  try {
    return await work();
  } finally {
    const next = line.wait.shift();
    if (next) next();
    else if (--line.busy === 0) lines.delete(key);
  }
}
