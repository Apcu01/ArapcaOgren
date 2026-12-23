import { describe, expect, it } from 'vitest';
import { BUSY, inTurn, LINE_MAX } from '@/lib/turns';

const tick = () => new Promise((r) => setTimeout(r, 1));

describe('sıra', () => {
  it('aynı anahtarla aynı anda en fazla verilen sayıda iş yürür, sıra bozulmaz', async () => {
    let now = 0, peak = 0;
    const order: number[] = [];
    await Promise.all(Array.from({ length: 12 }, (_, i) => inTurn('a', 3, async () => {
      peak = Math.max(peak, ++now);
      order.push(i);
      await tick();
      now--;
    })));
    expect(peak).toBe(3);
    expect(order).toEqual(Array.from({ length: 12 }, (_, i) => i));
  });

  it('sayıp sonra yazan bir sınır, aynı anda gelen isteklerle aşılamaz', async () => {
    // Giriş denemesi gibi: önce sayar, araya zaman girer, sonra yazar
    const tryAll = async (max: number) => {
      let written = 0, passed = 0;
      await Promise.all(Array.from({ length: 40 }, () => inTurn('b' + max, max, async () => {
        if (written >= 5) return;
        passed++;
        await tick();
        written++;
      })));
      return passed;
    };
    expect(await tryAll(1)).toBe(5);
    expect(await tryAll(1000)).toBe(40);
  });

  it('iş hata verse de sıra ilerler', async () => {
    const r = await Promise.allSettled([inTurn('c', 1, async () => { throw new Error('x'); }), inTurn('c', 1, async () => 7)]);
    expect(r[0].status).toBe('rejected');
    expect(r[1]).toEqual({ status: 'fulfilled', value: 7 });
  });

  it('farklı anahtarlar birbirini bekletmez; sıra dolunca beklemeden döner', async () => {
    let open = () => {};
    const gate = new Promise<void>((r) => { open = r; });
    const held = Array.from({ length: LINE_MAX + 1 }, () => inTurn('d', 1, () => gate));
    expect(await inTurn('d', 1, async () => 1)).toBe(BUSY);
    expect(await inTurn('e', 1, async () => 2)).toBe(2);
    open();
    await Promise.all(held);
    expect(await inTurn('d', 1, async () => 3)).toBe(3);
  });
});
