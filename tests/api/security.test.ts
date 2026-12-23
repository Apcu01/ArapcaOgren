import crypto from 'node:crypto';
import { hashSync } from '@node-rs/bcrypt';
import { config } from 'dotenv';
import mysql from 'mysql2/promise';
import { dbConfig } from '../../src/db/connection';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { addDays, trDay, weekStart } from '../../src/lib/league';
import { RULES } from '../../src/lib/limits';

// Güvenlik ve performans düzeltmelerinin API testleri: yönetim paneli sayfalarının verisi, başka siteden istek (CSRF),
// şifre değişince diğer oturumların kapanması ve toplu yazılan kayıtlar (hatalar, ilerleme, liste, cevaplar, lig rozeti).
// Kullanıcılar ve oturumlar kayıt sınırına takılmamak için doğrudan veritabanında açılır; hepsi sonunda silinir.

config({ path: '.env.local', quiet: true });
config({ quiet: true });

const BASE = (process.env.TEST_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const RUN = Date.now().toString(36);
const mail = (n: string) => `apitest-${RUN}-sec-${n}@example.com`;
const PASS = 'test-sifre-123';
const sha = (t: string) => crypto.createHash('sha256').update(t).digest('hex');
let db: mysql.Connection;

type Res = { status: number; json: Record<string, any>; cookie: string | null };
async function call(path: string, init: { method?: string; body?: unknown; cookie?: string | null; headers?: Record<string, string> } = {}): Promise<Res> {
  const r = await fetch(BASE + path, {
    method: init.method || (init.body ? 'POST' : 'GET'),
    headers: { 'Content-Type': 'application/json', ...(init.cookie ? { Cookie: init.cookie } : {}), ...init.headers },
    body: init.body ? JSON.stringify(init.body) : undefined,
    redirect: 'manual'
  });
  const m = r.headers.get('set-cookie')?.match(/arb_session=([^;]+)/);
  return { status: r.status, json: await r.json().catch(() => ({})), cookie: m && m[1] ? `arb_session=${m[1]}` : null };
}

/** Bir ağdan saatte açılabilen hesap */
const REG = RULES.register.perIp!;

/** Kullanıcı ve oturum doğrudan veritabanında (kayıt sınırına takılmadan) */
async function makeUser(n: string, opts: { hidden?: boolean } = {}) {
  const [r] = await db.query<mysql.ResultSetHeader>(
    'INSERT INTO users (name, email, password_hash, role, league_hidden) VALUES (?, ?, ?, ?, ?)',
    [`Güvenlik ${n}`, mail(n), hashSync(PASS, { cost: 4 }), 'user', opts.hidden ? 1 : 0]
  );
  const token = crypto.randomBytes(32).toString('base64url');
  await db.query('INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)', [sha(token), r.insertId, new Date(Date.now() + 864e5)]);
  return { id: r.insertId, cookie: `arb_session=${token}` };
}

beforeAll(async () => {
  const ping = await fetch(BASE + '/robots.txt').catch(() => null);
  if (!ping || !ping.ok) throw new Error(`Sunucu çalışmıyor: ${BASE}. Önce "npm run dev" ya da "npm start" çalıştır.`);
  db = await mysql.createConnection({ ...dbConfig(), timezone: 'Z' });
});

afterAll(async () => {
  if (!db) return;
  await db.query('DELETE FROM users WHERE email LIKE ?', [`apitest-${RUN}-sec-%`]);
  await db.query('DELETE FROM auth_attempts WHERE email LIKE ? OR ip LIKE ? OR ip LIKE ?', [`apitest-${RUN}-sec-%`, '2001:db8:%', '198.51.100.%']);
  await db.query('DELETE FROM users WHERE email LIKE ?', [`apitest-${RUN}-hiz-%`]);
  await db.end();
});

describe('yönetim paneli sayfaları', () => {
  // Yerleşim dosyasındaki yetki kontrolü sayfanın çalışmasını durdurmaz: her sayfa kendisi denetlemeli
  it('giriş yapmamış biri ya da normal kullanıcı panel sayfalarının verisini alamaz (sayfa ve RSC isteği)', async () => {
    const u = await makeUser('panel');
    // Arama yalnızca adresin başıyla yapılır: adres sayfanın URL'sinde geçmesin, yalnızca tablo görünürse yanıtta çıksın
    const paths = [`/admin/kullanicilar?q=apitest-${RUN}-sec-panel`, `/admin/kullanicilar/${u.id}`];
    for (const path of paths) {
      for (const cookie of [null, u.cookie]) {
        for (const rsc of [false, true]) {
          const r = await fetch(BASE + path, { headers: { ...(rsc ? { RSC: '1' } : {}), ...(cookie ? { Cookie: cookie } : {}) } });
          const text = await r.text();
          expect(text, `${path} ${cookie ? 'kullanıcı' : 'misafir'} ${rsc ? 'RSC' : 'sayfa'}`).not.toContain(mail('panel'));
        }
      }
    }
  });
});

describe('başka siteden istek (CSRF)', () => {
  it('aynı ana alan adındaki başka bir siteden gelen istek reddedilir, sitenin kendi isteği geçer', async () => {
    const u = await makeUser('csrf');
    const day = trDay();
    expect((await call('/api/progress', { cookie: u.cookie, body: { action: 'lesson', topicId: 'renkler', day } })).status).toBe(200);
    const evil = { Origin: 'https://baska.minefox.net' };
    expect((await call('/api/progress', { cookie: u.cookie, body: { action: 'reset' }, headers: { ...evil, 'Sec-Fetch-Site': 'same-site' } })).status).toBe(403);
    // Sec-Fetch-Site göndermeyen eski tarayıcı
    expect((await call('/api/progress', { cookie: u.cookie, body: { action: 'reset' }, headers: evil })).status).toBe(403);
    expect((await call('/api/me', { cookie: u.cookie })).json.progress.progress.renkler.lesson).toBe(true);
    const own = await call('/api/progress', { cookie: u.cookie, body: { action: 'reset' }, headers: { Origin: BASE, 'Sec-Fetch-Site': 'same-origin' } });
    expect(own.status).toBe(200);
    expect((await call('/api/me', { cookie: u.cookie })).json.progress.progress.renkler).toBeUndefined();
  });
});

describe('şifre değişince diğer oturumlar kapanır', () => {
  it('başka cihazdaki oturum düşer, şifreyi değiştiren cihaz açık kalır', async () => {
    const other = await makeUser('pw');
    // Diğer cihaz önce kullanılır (sunucu oturumu bellekte tutar; o da temizlenmeli)
    expect((await call('/api/me', { cookie: other.cookie })).json.user).toMatchObject({ id: other.id });
    const login = await call('/api/auth/login', { body: { email: mail('pw'), password: PASS } });
    expect(login.status).toBe(200);
    const here = login.cookie!;
    // Yalnızca ad değişince oturumlar kapanmaz
    expect((await call('/api/account', { method: 'PATCH', cookie: here, body: { name: 'Güvenlik Yeni' } })).status).toBe(200);
    expect((await call('/api/me', { cookie: other.cookie })).json.user).toMatchObject({ id: other.id });
    const r = await call('/api/account', { method: 'PATCH', cookie: here, body: { currentPassword: PASS, newPassword: 'yeni-sifre-456' } });
    expect(r.status).toBe(200);
    expect((await call('/api/me', { cookie: other.cookie })).json.user).toBeNull();
    expect((await call('/api/me', { cookie: here })).json.user).toMatchObject({ id: other.id, name: 'Güvenlik Yeni' });
    expect((await call('/api/auth/login', { body: { email: mail('pw'), password: 'yeni-sifre-456' } })).status).toBe(200);
  });
});

describe('toplu kayıtlar', () => {
  const question = (i: number) => ({ t: 'mc', q: 'Soru ' + i, options: ['a', 'b'], a: 'a' });

  it('misafir hataları tek seferde aktarılır; aynı soru tekrar gelince sayısı artar; 500 sınırı korunur', async () => {
    const u = await makeUser('mistakes');
    const items = Array.from({ length: 120 }, (_, i) => ({ mkey: `renkler:${RUN}:${i}`, topicId: 'renkler', question: question(i), count: 1 }));
    expect((await call('/api/mistakes', { cookie: u.cookie, body: { action: 'merge', items } })).status).toBe(200);
    const again = items.slice(0, 2).map((x) => ({ ...x, count: 3 }));
    expect((await call('/api/mistakes', { cookie: u.cookie, body: { action: 'merge', items: again } })).status).toBe(200);
    let list = (await call('/api/me', { cookie: u.cookie })).json.mistakes as { mkey: string; count: number }[];
    expect(list.length).toBe(120);
    expect(list.find((x) => x.mkey === items[0].mkey)?.count).toBe(4);
    expect(list.find((x) => x.mkey === items[5].mkey)?.count).toBe(1);
    const more = Array.from({ length: 450 }, (_, i) => ({ mkey: `sayilar:${RUN}:${i}`, topicId: 'sayilar', question: question(i), count: 1 }));
    expect((await call('/api/mistakes', { cookie: u.cookie, body: { action: 'merge', items: more } })).status).toBe(200);
    list = (await call('/api/me', { cookie: u.cookie })).json.mistakes;
    expect(list.length).toBe(500);
    // Tek hata ekleme de aynı yoldan geçer
    expect((await call('/api/mistakes', { cookie: u.cookie, body: { action: 'add', mkey: `renkler:${RUN}:yeni`, topicId: 'renkler', question: question(999) } })).status).toBe(200);
    list = (await call('/api/me', { cookie: u.cookie })).json.mistakes;
    expect(list.length).toBe(500);
    expect(list.some((x) => x.mkey === `renkler:${RUN}:yeni`)).toBe(true);
  });

  it('misafir ilerlemesi tek seferde aktarılır: en iyi skor korunur, denemeler ve gün sayıları toplanır', async () => {
    const u = await makeUser('progress');
    const first = {
      progress: {
        renkler: { lesson: true, acts: { '1': { best: 0.5, done: false, tries: 2 }, '2': { best: 0.9, done: true, tries: 1 } } },
        sayilar: { lesson: false, acts: { '3': { best: 0.7, done: true, tries: 1 } } }
      },
      last: 'sayilar', days: ['2026-01-01', '2026-01-02'], counts: { '2026-01-01': 3 }
    };
    expect((await call('/api/progress', { cookie: u.cookie, body: { action: 'merge', state: first } })).status).toBe(200);
    const second = { progress: { renkler: { lesson: false, acts: { '1': { best: 0.8, done: true, tries: 1 }, '2': { best: 0.1, done: false, tries: 1 } } } }, days: ['2026-01-01'] };
    expect((await call('/api/progress', { cookie: u.cookie, body: { action: 'merge', state: second } })).status).toBe(200);
    const p = (await call('/api/me', { cookie: u.cookie })).json.progress;
    expect(p.progress.renkler.lesson).toBe(true);
    expect(p.progress.renkler.acts['1']).toMatchObject({ best: 0.8, done: true, tries: 3 });
    expect(p.progress.renkler.acts['2']).toMatchObject({ best: 0.9, done: true, tries: 2 });
    expect(p.progress.sayilar.lesson).toBe(false);
    expect(p.progress.sayilar.acts['3']).toMatchObject({ best: 0.7, done: true, tries: 1 });
    expect(p.last).toBe('sayilar');
    expect(p.days).toEqual(['2026-01-01', '2026-01-02']);
    expect(p.counts).toMatchObject({ '2026-01-01': 4, '2026-01-02': 1 });
  });

  it('liste cevapları tek sorguda yazılır ve sırayla uygulanmış gibi sonuç verir', async () => {
    const u = await makeUser('answers');
    const items = ['كِتَاب', 'قَلَم', 'بَيْت'].map((ar, i) => ({ ar, tl: 't' + i, tr: 'anlam ' + i }));
    const id = (await call('/api/lists', { cookie: u.cookie, body: { title: 'Cevaplar', items } })).json.id;
    const [a, b, c] = (await call(`/api/lists/${id}`, { cookie: u.cookie })).json.list.items as { id: number }[];
    // a: doğru, doğru, yanlış, doğru  b: doğru, doğru  c: yanlış
    const results = [[a, true], [b, true], [a, true], [c, false], [a, false], [b, true], [a, true]].map(([x, ok]) => ({ id: (x as { id: number }).id, ok }));
    expect((await call(`/api/lists/${id}/study`, { cookie: u.cookie, body: { action: 'answers', results } })).status).toBe(200);
    // Başka listenin kelimesi etkilenmez
    const otherId = (await call('/api/lists', { cookie: u.cookie, body: { title: 'Başka', items: [{ ar: 'بَاب', tl: 'bab', tr: 'kapı' }] } })).json.id;
    const otherItem = (await call(`/api/lists/${otherId}`, { cookie: u.cookie })).json.list.items[0];
    expect((await call(`/api/lists/${id}/study`, { cookie: u.cookie, body: { action: 'answers', results: [{ id: otherItem.id, ok: true }, { id: b.id, ok: false }] } })).status).toBe(200);
    const got = (await call(`/api/lists/${id}`, { cookie: u.cookie })).json.list.items as { id: number; correct: number; wrong: number; streak: number }[];
    const of = (x: { id: number }) => got.find((g) => g.id === x.id);
    expect(of(a)).toMatchObject({ correct: 3, wrong: 1, streak: 1 });
    expect(of(b)).toMatchObject({ correct: 2, wrong: 1, streak: 0 });
    expect(of(c)).toMatchObject({ correct: 0, wrong: 1, streak: 0 });
    expect((await call(`/api/lists/${otherId}`, { cookie: u.cookie })).json.list.items[0]).toMatchObject({ correct: 0, wrong: 0, streak: 0 });
  });

  it('liste kaydı: yeri değişen kelimenin çalışma durumu ve düzeltme zamanı korunur; değişen, eklenen ve silinen doğru yazılır', async () => {
    const u = await makeUser('save');
    const items = ['كِتَاب', 'قَلَم', 'بَيْت', 'بَاب', 'مَاء'].map((ar, i) => ({ ar, tl: 't' + i, tr: 'anlam ' + i, note: '' }));
    const id = (await call('/api/lists', { cookie: u.cookie, body: { title: 'Toplu kayıt', items } })).json.id;
    const list = (await call(`/api/lists/${id}`, { cookie: u.cookie })).json.list.items as { id: number; ar: string; tl: string; tr: string; note: string }[];
    const [a, b, c, d, e] = list;
    await call(`/api/lists/${id}/study`, { cookie: u.cookie, body: { action: 'answers', results: [{ id: a.id, ok: true }, { id: a.id, ok: true }] } });
    const times = async () => new Map((await db.query<mysql.RowDataPacket[]>('SELECT id, updated_at FROM word_list_items WHERE list_id = ?', [id]))[0].map((r) => [r.id as number, new Date(r.updated_at).getTime()]));
    const before = await times();
    await new Promise((r) => setTimeout(r, 30));
    const pick = (x: typeof a) => ({ id: x.id, ar: x.ar, tl: x.tl, tr: x.tr, note: x.note });
    // e başa geçer, b silinir, d'nin anlamı değişir, sona yeni kelime eklenir
    const save = [pick(e), pick(a), pick(c), { ...pick(d), tr: 'yeni anlam' }, { ar: 'شَمْس', tl: 'şems', tr: 'güneş', note: '' }];
    expect((await call(`/api/lists/${id}`, { method: 'PUT', cookie: u.cookie, body: { title: 'Toplu kayıt', items: save } })).status).toBe(200);
    const got = (await call(`/api/lists/${id}`, { cookie: u.cookie })).json.list.items as { id: number; ar: string; tr: string; correct: number; streak: number }[];
    expect(got.map((x) => x.ar)).toEqual([e.ar, a.ar, c.ar, d.ar, 'شَمْس']);
    expect(got[1]).toMatchObject({ id: a.id, correct: 2, streak: 2 });
    expect(got[3]).toMatchObject({ id: d.id, tr: 'yeni anlam' });
    expect(got.some((x) => x.id === b.id)).toBe(false);
    const after = await times();
    // Yalnızca yeri değişenlerin düzeltme zamanı aynı kalır (kopyalara "düzeltildi" önerisi bu zamana göre çıkar)
    expect(after.get(a.id)).toBe(before.get(a.id));
    expect(after.get(e.id)).toBe(before.get(e.id));
    expect(after.get(d.id)!).toBeGreaterThan(before.get(d.id)!);
  });
});

describe('rozet: lig ilk üçü', () => {
  it('biten haftalarda ilk üçe girme sayısı veritabanında doğru hesaplanır (eşit puan, gizli ad, bu hafta ve eski haftalar)', async () => {
    const [p1, p2, p3, p4, p5] = await Promise.all(['l1', 'l2', 'l3', 'l4', 'l5'].map((n) => makeUser(n, { hidden: n === 'l5' })));
    const thisWeek = weekStart(trDay());
    const w1 = addDays(thisWeek, -7), w2 = addDays(thisWeek, -14);
    // Gerçek kullanıcılar günde en fazla 1000 puan alabildiği için test puanları onları geçer
    const rows: [number, string, number][] = [
      // Geçen hafta: p1 birinci, p2 ve p3 eşit ikinci, p4 dördüncü; p5 en yüksek ama adını gizlemiş (sayılmaz)
      [p1.id, addDays(w1, 2), 100000], [p2.id, addDays(w1, 1), 90000], [p3.id, addDays(w1, 3), 90000], [p4.id, addDays(w1, 4), 80000], [p5.id, addDays(w1, 2), 200000],
      // İki hafta önce: p4 iki günde toplam 100000 ile birinci, p1 ikinci
      [p4.id, addDays(w2, 0), 50000], [p4.id, addDays(w2, 6), 50000], [p1.id, addDays(w2, 3), 60000],
      // Bu hafta (henüz bitmedi) ve 27 hafta önce (pencere dışında) sayılmaz
      [p4.id, thisWeek, 500000], [p4.id, addDays(thisWeek, -7 * 27), 100000]
    ];
    await db.query('INSERT INTO xp_log (user_id, day, xp) VALUES ?', [rows]);
    const stats = async (u: { cookie: string }) => (await call('/api/stats', { cookie: u.cookie })).json as { podiums: number; xp: number };
    expect((await stats(p1)).podiums).toBe(2);
    expect((await stats(p2)).podiums).toBe(1);
    expect((await stats(p3)).podiums).toBe(1);
    expect(await stats(p4)).toMatchObject({ podiums: 1, xp: 780000 });
    expect((await stats(p5)).podiums).toBe(0);
  });
});

// Site Cloudflare'ın arkasındayken gelen istek gibi: ziyaretçinin adresi CF-Connecting-IP'de. Adresler belge için ayrılmış aralıklardan
const from = (ip: string) => ({ 'x-forwarded-for': '104.23.172.5', 'cf-connecting-ip': ip });
const count = (list: Res[], status: number) => list.filter((r) => r.status === status).length;
const login = (n: string, password: string, ip: string) => call('/api/auth/login', { body: { email: mail(n), password }, headers: from(ip) });

describe('hız sınırları atlatılamaz', () => {
  it('aynı anda gönderilen 40 yanlış girişten yalnızca 5 tanesi denenir', async () => {
    await makeUser('esz');
    const all = await Promise.all(Array.from({ length: 40 }, (_, i) => login('esz', 'yanlis' + i, '198.51.100.1')));
    expect([count(all, 401), count(all, 429)]).toEqual([5, 35]);
  });

  it('başkası kilitleyince hesabın sahibi kendi ağından girebilir', async () => {
    await makeUser('kilit');
    for (let i = 0; i < 6; i++) await login('kilit', 'yanlis', '198.51.100.2');
    expect((await login('kilit', PASS, '198.51.100.2')).status).toBe(429);
    expect((await login('kilit', PASS, '198.51.100.3')).status).toBe(200);
  });

  it('bir sınıf aynı ağdan aynı anda doğru şifreyle girebilir', async () => {
    const names = Array.from({ length: 30 }, (_, i) => `ogr${i}`);
    await Promise.all(names.map((n) => makeUser(n)));
    const all = await Promise.all(names.map((n) => login(n, PASS, '198.51.100.4')));
    expect(count(all, 200)).toBe(30);
  });

  it('IPv6 adresini her istekte değiştirmek kayıt sınırını aşmaz; aynı anda gelenler de sayılır', async () => {
    const reg = (i: number, ip: string) => call('/api/auth/register', { body: { name: 'Hız Testi', email: `apitest-${RUN}-hiz-${i}@example.com`, password: PASS }, headers: from(ip) });
    const all = await Promise.all(Array.from({ length: REG + 7 }, (_, i) => reg(i, `2001:db8:1:2::${(i + 1).toString(16)}`)));
    expect([count(all, 200), count(all, 429)]).toEqual([REG, 7]);
    // Başka bir ev (başka /64 ağ) etkilenmez
    expect((await reg(99, '2001:db8:1:3::1')).status).toBe(200);
  });

  it('kayıtlı e-postaları art arda sormak da kayıt sınırına girer', async () => {
    const all: Res[] = [];
    for (let i = 0; i < REG + 2; i++) all.push(await call('/api/auth/register', { body: { name: 'Hız Testi', email: mail('kilit'), password: PASS }, headers: from('198.51.100.5') }));
    expect([count(all, 409), count(all, 429)]).toEqual([REG, 2]);
  });

  it('kitap kodu: aynı anda ve farklı adreslerle denenince de ağ başına 8', async () => {
    const all = await Promise.all(Array.from({ length: 20 }, (_, i) => call('/api/kitap/giris', { body: { code: 'yanlis' + i }, headers: from(`2001:db8:5:5::${(i + 1).toString(16)}`) })));
    expect([count(all, 403), count(all, 429)]).toEqual([8, 12]);
  });

  it('girişler sürerken site öteki istekleri bekletmez', async () => {
    const times: number[] = [];
    let busy = true;
    const work = Promise.all(Array.from({ length: 24 }, (_, i) => login('yok' + i, 'x', `198.51.100.${20 + i}`))).finally(() => { busy = false; });
    while (busy) { const t = performance.now(); await fetch(BASE + '/api/me'); times.push(performance.now() - t); await new Promise((r) => setTimeout(r, 20)); }
    await work;
    times.sort((a, b) => a - b);
    expect(times.length).toBeGreaterThan(10);
    expect(times[Math.floor(times.length * 0.9)]).toBeLessThan(150);
  });

  it('çok büyük gövde okunmadan reddedilir (boyut başlığı yazılmasa da)', async () => {
    const big = 'x'.repeat(3_000_000);
    expect((await call('/api/events', { body: { type: 'view', path: big } })).status).toBe(413);
    const stream = new ReadableStream({ start(c) { for (let i = 0; i < 30; i++) c.enqueue(new TextEncoder().encode('x'.repeat(100_000))); c.close(); } });
    const r = await fetch(BASE + '/api/events', { method: 'POST', body: stream, duplex: 'half', headers: { 'Content-Type': 'application/json' } } as RequestInit & { duplex: string });
    expect(r.status).toBe(413);
  });

  it("yarışma PIN'leri sırayla denenemez; süren yarışmanın öğrencileri etkilenmez", async () => {
    const g = (await call('/api/live', { body: { source: { type: 'topic', id: 'renkler' }, count: 3, seconds: 10, dir: 'ar' }, headers: from('198.51.100.60') })).json as { code: string; hostKey: string };
    const ip = from('198.51.100.61');
    const j = (await call(`/api/live/${g.code}`, { body: { action: 'join', name: 'Zeynep' }, headers: ip })).json as { pid: string; pkey: string };
    const all: Res[] = [];
    for (let i = 0; i < 130; i++) all.push(await call(`/api/live/${String(100000 + i)}`, { headers: ip }));
    expect(count(all, 429)).toBeGreaterThanOrEqual(29);
    // Sınır dolunca doğru PIN de söylenmez, ama katılmış öğrenci oynamaya devam eder
    expect((await call(`/api/live/${g.code}`, { headers: ip })).status).toBe(429);
    expect((await call(`/api/live/${g.code}?p=${j.pid}&pk=${j.pkey}`, { headers: ip })).status).toBe(200);
    await call(`/api/live/${g.code}`, { body: { action: 'end', k: g.hostKey } });
  });
});

describe('yöneticinin verdiği geçici şifre', () => {
  it('yalnızca yönetici verebilir; eski şifre ve açık oturumlar geçersiz olur', async () => {
    const admin = await makeUser('yon'), u = await makeUser('unutan');
    await db.query("UPDATE users SET role = 'admin' WHERE id = ?", [admin.id]);
    const give = (cookie: string | null) => call(`/api/admin/users/${u.id}`, { method: 'PATCH', body: { tempPassword: true }, cookie });
    expect((await give(u.cookie)).status).toBe(403);
    expect((await give(null)).status).toBe(401);
    const r = await give(admin.cookie);
    expect(r.status).toBe(200);
    expect(r.json.password).toMatch(/^[a-z2-9]{12}$/);
    expect((await call('/api/me', { cookie: u.cookie })).json.user).toBeNull();
    expect((await login('unutan', PASS, '198.51.100.70')).status).toBe(401);
    expect((await login('unutan', r.json.password, '198.51.100.70')).status).toBe(200);
  });
});
