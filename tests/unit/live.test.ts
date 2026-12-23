import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const saved = vi.hoisted(() => ({ calls: [] as { userId: number; report: unknown }[] }));
vi.mock('@/lib/live-history', () => ({
  saveLiveResult: vi.fn(async (userId: number, report: unknown) => { saved.calls.push({ userId, report }); })
}));

import { answer, buildQuestions, correctChoice, createGame, host, hostView, join, LIVE, peek, playerView, type LiveQuestion } from '@/lib/live';

/* Canlı yarışmanın oyun kuralları: katılım, puanlama, süre, öğretmen işlemleri ve sonuç raporu.
   Saat sahte: puanlar cevap süresine bağlı olduğu için zamanı testler ilerletir. */

const WORDS = Array.from({ length: 30 }, (_, i) => ({ ar: `كلمة${i}`, tl: `kelime${i}`, tr: `anlam${i}` }));
/** Doğru cevabı bilinen sorular: doğru seçenek hep i % 4 */
const fixed = (n: number): LiveQuestion[] => Array.from({ length: n }, (_, i) => ({
  prompt: `soru${i}`, promptTl: '', side: 'ar', options: ['a', 'b', 'c', 'd'], correct: i % 4, say: `soru${i}`
}));
const wrongOf = (q: number) => (q % 4 + 1) % 4;

function game(n = 5, seconds = 20, hostUserId: number | null = null) {
  const g = createGame('Deneme', fixed(n), seconds, hostUserId)!;
  return { ...g, act: (a: Parameters<typeof host>[2], pid?: string) => host(g.code, g.hostKey, a, pid) };
}
function players(code: string, n: number) {
  return Array.from({ length: n }, (_, i) => {
    const r = join(code, `Öğrenci ${i + 1}`);
    if ('error' in r) throw new Error(r.error);
    return r;
  });
}
const view = (code: string, p: { pid: string; pkey: string }) => playerView(code, p.pid, p.pkey) as Exclude<ReturnType<typeof playerView>, { gone: true }> & { score: number; place: number };

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date('2026-12-18T09:00:00Z')); saved.calls.length = 0; });
afterEach(() => { vi.useRealTimers(); });

describe('buildQuestions', () => {
  it('istenen sayıda, dört seçenekli ve doğru cevabı kelimenin anlamı olan sorular üretir', () => {
    const qs = buildQuestions(WORDS, 12, 'ar');
    expect(qs).toHaveLength(12);
    expect(new Set(qs.map((q) => q.prompt)).size).toBe(12);
    for (const q of qs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      const w = WORDS.find((x) => x.ar === q.prompt)!;
      expect(q.options[q.correct]).toBe(w.tr);
    }
  });

  it('Türkçeden Arapçaya yönde seçenekler Arapçadır; listeden fazla soru istenirse liste kadar soru çıkar', () => {
    const qs = buildQuestions(WORDS.slice(0, 6), 50, 'tr');
    expect(qs).toHaveLength(6);
    for (const q of qs) { expect(q.side).toBe('tr'); expect(q.options[q.correct]).toBe(WORDS.find((w) => w.tr === q.prompt)!.ar); }
  });

  it('çok uzun listelerden de (268 kelime) soru üretir', () => {
    const many = Array.from({ length: 268 }, (_, i) => ({ ar: `ك${i}`, tl: '', tr: `t${i}` }));
    expect(buildQuestions(many, 268, 'mix')).toHaveLength(268);
  });
});

describe('katılım', () => {
  it('20 öğrenci katılır; PIN 6 haneli, aynı adlar numaralanır, tehlikeli karakterler silinir', () => {
    const g = game();
    expect(g.code).toMatch(/^\d{6}$/);
    const ps = players(g.code, 20);
    expect(new Set(ps.map((p) => p.pid)).size).toBe(20);
    expect(peek(g.code)).toMatchObject({ players: 20, joinable: true });
    const a = join(g.code, 'Ayşe'), b = join(g.code, 'ayşe'), c = join(g.code, '  <b>Ali</b>   Veli ');
    expect([a, b].map((r) => 'name' in r && r.name)).toEqual(['Ayşe', 'ayşe 2']);
    expect('name' in c && c.name).toBe('bAli/b Veli');
    expect(join(g.code, '   ')).toEqual({ error: 'Bir ad yaz.' });
    expect(join(g.code, 'x'.repeat(50))).toMatchObject({ name: 'x'.repeat(LIVE.nameMax) });
  });

  it(`en fazla ${LIVE.maxPlayers} kişi katılabilir; biten yarışmaya ve yanlış PIN'e katılınamaz`, () => {
    const g = game();
    players(g.code, LIVE.maxPlayers);
    expect(join(g.code, 'Fazla')).toEqual({ error: 'Yarışma dolu.' });
    expect(peek(g.code)?.joinable).toBe(false);
    const h = game();
    players(h.code, 1);
    h.act('end');
    expect(join(h.code, 'Geç')).toEqual({ error: 'Bu yarışma bitti.' });
    expect(join('000000', 'Ali')).toEqual({ error: 'Bu PIN ile süren bir yarışma yok.' });
  });
});

describe('öğretmen', () => {
  it('yanlış anahtarla yönetilemez; öğrenci yokken başlatılamaz', () => {
    const g = game();
    expect(host(g.code, 'yanlis-anahtar', 'start')).toEqual({ error: 'Yarışma bulunamadı.' });
    expect(hostView(g.code, 'yanlis-anahtar')).toBeNull();
    expect(g.act('start')).toEqual({ error: 'Önce en az bir öğrenci katılmalı.' });
    players(g.code, 1);
    expect(g.act('start')).toEqual({ ok: true });
    expect(hostView(g.code, g.hostKey)).toMatchObject({ phase: 'question', q: 0 });
  });

  it('soru → cevap → sıralama → sıradaki soru; son sorudan sonra yarışma biter', () => {
    const g = game(2);
    players(g.code, 1);
    g.act('start');
    g.act('skip');
    expect(hostView(g.code, g.hostKey)?.phase).toBe('reveal');
    g.act('next');
    expect(hostView(g.code, g.hostKey)?.phase).toBe('board');
    g.act('next');
    expect(hostView(g.code, g.hostKey)).toMatchObject({ phase: 'question', q: 1 });
    g.act('skip'); g.act('next');
    expect(hostView(g.code, g.hostKey)?.phase).toBe('end');
  });
});

describe('cevap ve puan', () => {
  it('doğru cevap soru görünürken öğrenciye gitmez, cevap ekranında gider', () => {
    const g = game();
    const [p] = players(g.code, 2);
    g.act('start');
    expect(view(g.code, p).question?.correct).toBeNull();
    expect(hostView(g.code, g.hostKey)?.question?.correct).toBeNull();
    g.act('skip');
    expect(view(g.code, p).question?.correct).toBe(0);
  });

  it('anında doğru cevap 1000, süre sonunda 500, yanlış 0 puan; art arda doğrular ek puan getirir', () => {
    const g = game(4, 20);
    const [fast, slow, wrong] = players(g.code, 3);
    g.act('start');
    answer(g.code, fast.pid, fast.pkey, 0, 0);
    answer(g.code, wrong.pid, wrong.pkey, 0, wrongOf(0));
    // Yavaş öğrencinin telefonu gerçek istemci gibi saniyede bir durum sorar
    view(g.code, slow);
    for (let i = 0; i < 19; i++) { vi.advanceTimersByTime(1000); view(g.code, slow); }
    vi.advanceTimersByTime(999);
    answer(g.code, slow.pid, slow.pkey, 0, 0);
    expect([view(g.code, fast).score, view(g.code, slow).score, view(g.code, wrong).score]).toEqual([1000, 500, 0]);
    // 2. ve 3. soru: art arda doğruda 100, 200 ek puan
    for (const q of [1, 2]) {
      g.act('next'); g.act('next');
      for (const p of [fast, slow, wrong]) answer(g.code, p.pid, p.pkey, q, q % 4);
    }
    expect(view(g.code, fast).score).toBe(1000 + 1100 + 1200);
    expect(view(g.code, wrong).score).toBe(1000 + 1100);
    expect(view(g.code, fast).place).toBe(1);
  });

  it('puan süresi soru öğrencinin telefonunda göründüğü andan sayılır', () => {
    const g = game(1, 20);
    const [late] = players(g.code, 2);
    g.act('start');
    vi.advanceTimersByTime(5000);
    view(g.code, late); // soru telefona 5 sn geç ulaştı
    answer(g.code, late.pid, late.pkey, 0, 0);
    expect(view(g.code, late).score).toBe(1000);
  });

  it('ikinci cevap puanı değiştirmez; eski soruya, süre dolunca ya da atılınca cevap verilemez', () => {
    const g = game(3, 10);
    const [a, b, c] = players(g.code, 3);
    g.act('start');
    answer(g.code, a.pid, a.pkey, 0, wrongOf(0));
    expect(answer(g.code, a.pid, a.pkey, 0, 0)).toEqual({ ok: true });
    expect(view(g.code, a).score).toBe(0);
    expect(answer(g.code, b.pid, b.pkey, 1, 0)).toEqual({ error: 'Bu sorunun süresi doldu.' });
    expect(answer(g.code, b.pid, 'sahte-anahtar', 0, 0)).toEqual({ error: 'Yarışmadan çıkarıldın.' });
    vi.advanceTimersByTime(10_001);
    expect(answer(g.code, c.pid, c.pkey, 0, 0)).toEqual({ error: 'Bu sorunun süresi doldu.' });
    expect(hostView(g.code, g.hostKey)?.phase).toBe('reveal');
  });

  it('herkes cevaplayınca süre beklenmeden cevap ekranına geçilir ve seçenek dağılımı gösterilir', () => {
    const g = game(1, 60);
    const ps = players(g.code, 20);
    g.act('start');
    ps.forEach((p, i) => answer(g.code, p.pid, p.pkey, 0, i < 15 ? 0 : 1));
    const h = hostView(g.code, g.hostKey)!;
    expect(h.phase).toBe('reveal');
    expect(h.answered).toBe(20);
    expect(h.counts).toEqual([15, 5, 0, 0]);
  });

  it('sayfasını kapatmış öğrenci beklenmez; ekranı açık ama cevap vermeyen öğrenci beklenir', () => {
    const g = game(2, 60);
    const [a, b, closed] = players(g.code, 3);
    g.act('start');
    vi.advanceTimersByTime(16_000);
    view(g.code, a); view(g.code, b); // a ve b ekranı açık tutuyor, closed 16 sn önce kapattı
    answer(g.code, a.pid, a.pkey, 0, 0);
    expect(hostView(g.code, g.hostKey)?.phase).toBe('question'); // b bekleniyor
    answer(g.code, b.pid, b.pkey, 0, 0);
    expect(hostView(g.code, g.hostKey)?.phase).toBe('reveal'); // closed beklenmedi
    // closed geri gelirse sıradaki soruda yine beklenir
    g.act('next'); g.act('next');
    view(g.code, closed);
    answer(g.code, a.pid, a.pkey, 1, 1); answer(g.code, b.pid, b.pkey, 1, 1);
    expect(hostView(g.code, g.hostKey)?.phase).toBe('question');
    answer(g.code, closed.pid, closed.pkey, 1, 1);
    expect(hostView(g.code, g.hostKey)?.phase).toBe('reveal');
  });

  it('100. sorudan sonraki cevaplar da kabul edilir', () => {
    const g = game(150, 10);
    const [p] = players(g.code, 1);
    g.act('start');
    for (let i = 0; i < 120; i++) { g.act('skip'); g.act('next'); g.act('next'); }
    expect(view(g.code, p).q).toBe(120);
    expect(answer(g.code, p.pid, p.pkey, 120, 0)).toEqual({ ok: true });
    expect(view(g.code, p).answer?.choice).toBe(0);
  });
});

describe('çıkarma, bitiş ve yeni tur', () => {
  it('çıkarılan öğrenci bunu görür, cevap veremez ve listeden düşer', () => {
    const g = game();
    const [a, b] = players(g.code, 2);
    g.act('kick', a.pid);
    expect(playerView(g.code, a.pid, a.pkey)).toEqual({ kicked: true, gone: false });
    expect(hostView(g.code, g.hostKey)?.players.map((p) => p.id)).toEqual([b.pid]);
    g.act('start');
    expect(answer(g.code, a.pid, a.pkey, 0, 0)).toEqual({ error: 'Yarışmadan çıkarıldın.' });
  });

  it('erken bitirilen yarışmanın raporunda yalnızca sorulan sorular var; giriş yapmış öğretmen için bir kez kaydedilir', () => {
    const g = game(10, 20, 42);
    const ps = players(g.code, 20);
    g.act('start');
    for (const q of [0, 1, 2]) {
      ps.forEach((p, i) => answer(g.code, p.pid, p.pkey, q, i % 2 ? q % 4 : wrongOf(q)));
      g.act('next'); if (q < 2) g.act('next');
    }
    g.act('end');
    g.act('end');
    const r = hostView(g.code, g.hostKey)!.report!;
    expect(r.questions).toHaveLength(3);
    expect(r.players).toHaveLength(20);
    expect(r.questions.every((q) => q.answered === 20 && q.right === 10)).toBe(true);
    expect(r.players.every((p) => p.right + p.wrong + p.blank === 3)).toBe(true);
    expect(saved.calls).toHaveLength(1);
    expect(saved.calls[0].userId).toBe(42);
    // Öğrencinin bitiş ekranında yalnızca kendi yanlışları
    expect(view(g.code, ps[0]).review).toHaveLength(3);
    expect(view(g.code, ps[1]).review).toHaveLength(0);
  });

  it('girişsiz açılan ya da hiç soru sorulmadan biten yarışma kaydedilmez', () => {
    const a = game(3, 20, null);
    players(a.code, 2); a.act('start'); a.act('end');
    const b = game(3, 20, 7);
    players(b.code, 2); b.act('end');
    expect(saved.calls).toHaveLength(0);
  });

  it('yeni turda puanlar sıfırlanır, sayfası kapalı öğrenci düşer, sorular yeniden karışır', () => {
    const g = game(5);
    const [here, gone] = players(g.code, 2);
    g.act('start');
    answer(g.code, here.pid, here.pkey, 0, 0);
    g.act('end');
    vi.advanceTimersByTime(30_000);
    view(g.code, here);
    g.act('again');
    const h = hostView(g.code, g.hostKey)!;
    expect(h).toMatchObject({ phase: 'lobby', round: 2, q: -1, total: 5 });
    expect(h.players.map((p) => [p.id, p.score])).toEqual([[here.pid, 0]]);
    expect(playerView(g.code, gone.pid, gone.pkey)).toMatchObject({ gone: true });
    expect(g.act('start')).toEqual({ ok: true });
  });
});

describe('correctChoice (admin kısayolu)', () => {
  it('yalnızca süren sorunun doğru seçeneğini verir', () => {
    const g = game(3);
    expect(correctChoice(g.code, 0)).toBeNull(); // lobi
    const [a] = players(g.code, 1);
    g.act('start');
    expect(correctChoice(g.code, 0)).toBe(0);
    expect(correctChoice(g.code, 1)).toBeNull(); // henüz gelmemiş soru
    expect(correctChoice('000000', 0)).toBeNull();
    answer(g.code, a.pid, a.pkey, 0, correctChoice(g.code, 0)!);
    expect(view(g.code, a).score).toBeGreaterThan(0);
  });
});

describe('ad süzgeci ve boş yarışmalar', () => {
  it('küfürlü adla katılınamaz, gerçek adlar takılmaz', () => {
    const { code } = game();
    for (const n of ['amk', 'A.M.K', 'Orospu', '0r0spu', 'siiiktir', 's i k', 'oç', 'Göt', 'yarrrak', 'Piç Ali']) expect(join(code, n), n).toEqual({ error: 'Bu ad kullanılamaz. Kendi adını yaz.' });
    for (const n of ['Amina', 'Emine', 'Sıtkı', 'Âmine', 'Götürk', 'Sikender', 'Topçu', 'Canan', 'Hanani', 'Asiye', 'Ocak', 'Doğan', 'Picasso', 'Yaren', '8-A Ali', 'Musa 2', 'محمد']) expect(join(code, n), n).toHaveProperty('pid');
  });

  it('kimsenin katılmadığı ve öğretmenin sayfasını kapattığı yarışma 10 dakika sonra kapanır', () => {
    const open = game(), left = game(), joined = game();
    players(joined.code, 1);
    vi.advanceTimersByTime(9 * 60_000);
    hostView(open.code, open.hostKey);
    vi.advanceTimersByTime(2 * 60_000);
    game();
    expect(peek(open.code)).not.toBeNull();
    expect(peek(joined.code)).not.toBeNull();
    expect(peek(left.code)).toBeNull();
  });
});
