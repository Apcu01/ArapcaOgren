import Link from 'next/link';
import { Bar, Card, Stat, dt } from '@/components/admin/ui';
import { requireAdmin } from '@/lib/auth';
import { getGrowth, GROWTH_DAYS, type PageRow, type SourceRow } from '@/lib/growth';
import type { SourceKind } from '@/lib/traffic';

export const metadata = { title: 'Büyüme' };

const KIND_COLOR: Record<SourceKind, string> = {
  search: 'rgb(var(--c-acc))',
  ai: 'rgb(var(--c-prog))',
  social: 'rgb(var(--c-ok))',
  direct: 'rgb(var(--c-faint))',
  site: 'rgb(var(--c-acct))',
  campaign: 'rgb(var(--c-bad))'
};
const rate = (n: number, of: number) => (of ? '%' + Math.round((n / of) * 100) : '-');

function Table({ head, rows, empty }: { head: string; rows: (SourceRow | PageRow)[]; empty: string }) {
  return (
    <div className="overflow-x-auto -mx-1">
      <table className="lt min-w-[520px]">
        <thead><tr><th>{head}</th><th className="text-right">Kişi</th><th className="text-right">Giriş</th><th className="text-right">Hesap açan</th><th className="text-right">Dönüşüm</th></tr></thead>
        <tbody>
          {!rows.length && <tr><td colSpan={5} className="text-center text-faint py-8">{empty}</td></tr>}
          {rows.map((r) => {
            const key = 'path' in r ? r.path : r.label;
            return (
              <tr key={key}>
                <td className="max-w-[320px]">
                  {'path' in r
                    ? <span className="font-mono text-xs break-all">{r.path}</span>
                    : <span className="inline-flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: KIND_COLOR[r.kind] }} aria-hidden /><span className="font-semibold break-all">{r.label}</span></span>}
                </td>
                <td className="text-right">{r.visitors}</td>
                <td className="text-right text-mute">{r.landings}</td>
                <td className="text-right">{r.signups || <span className="text-faint">0</span>}</td>
                <td className="text-right text-mute">{rate(r.signups, r.visitors)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default async function GrowthPage({ searchParams }: { searchParams: Promise<{ gun?: string }> }) {
  await requireAdmin();
  const { gun } = await searchParams;
  const days = GROWTH_DAYS.find((d) => String(d) === gun) ?? 30;
  const g = await getGrowth(days);
  const search = g.kinds.find((k) => k.kind === 'search')?.visitors ?? 0;
  const ai = g.kinds.find((k) => k.kind === 'ai')?.visitors ?? 0;
  const maxKind = Math.max(1, ...g.kinds.map((k) => k.visitors));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="m-0 text-3xl font-bold tracking-tight">Büyüme</h1>
          <p className="m-0 text-mute max-w-[760px]">
            Ziyaretçiler nereden geliyor, siteye hangi sayfadan giriyor, hangileri hesap açıyor ve hesap açanlar geri geliyor mu.
            {' '}Bir giriş, tarayıcı sekmesinde açılan ilk sayfadır. Yönetici hesapları sayılmaz.
            {g.since ? ` Kaynak bilgisi ${dt(g.since)} tarihinden beri tutuluyor.` : ' Kaynak bilgisi yeni sürümün yayına alınmasıyla birlikte tutulmaya başlar.'}
          </p>
        </div>
        <nav aria-label="Dönem" className="flex gap-1 p-1 rounded-xl bg-s2 border border-line3">
          {GROWTH_DAYS.map((d) => (
            <Link key={d} href={d === 30 ? '/admin/buyume' : `/admin/buyume?gun=${d}`} aria-current={d === days ? 'page' : undefined}
              className={`h-9 px-4 rounded-lg text-[13px] font-semibold inline-flex items-center ${d === days ? 'bg-acc text-onacc hover:text-onacc' : 'text-soft hover:text-ink'}`}>{d} gün</Link>
          ))}
        </nav>
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Stat label="Gelen kişi" value={g.totals.visitors} sub={`${g.totals.landings} giriş`} />
        <Stat label="Aramadan gelen" value={search} sub={`yapay zekâdan ${ai}`} />
        <Stat label="Yeni hesap" value={g.newUsers} sub={`${g.totals.signups} tanesinin geldiği yer biliniyor`} />
        <Stat label="Dönüşüm" value={rate(g.totals.signups, g.totals.visitors)} sub="gelen kişilerden hesap açanlar" />
      </div>

      <Card title="Kaynak türleri">
        {!g.kinds.length && <p className="m-0 text-sm text-faint">Henüz veri yok.</p>}
        <div className="flex flex-col gap-2.5">
          {g.kinds.map((k) => (
            <div key={k.kind} className="grid grid-cols-[minmax(0,190px)_1fr_auto] items-center gap-3 text-sm">
              <span className="text-soft truncate">{k.label}</span>
              <Bar value={k.visitors} max={maxKind} color={KIND_COLOR[k.kind]} />
              <span className="text-right text-soft whitespace-nowrap">{k.visitors} kişi <span className="text-faint">· {k.signups} hesap</span></span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Kaynaklar">
          <Table head="Kaynak" rows={g.sources.slice(0, 25)} empty="Henüz veri yok." />
        </Card>
        <Card title="Giriş yapılan bölümler">
          <Table head="Bölüm" rows={g.sections.slice(0, 25)} empty="Henüz veri yok." />
        </Card>
      </div>

      <Card title="Giriş sayfaları" right={<span className="text-xs text-faint">en çok kişi gelen 30 sayfa</span>}>
        <Table head="Sayfa" rows={g.pages.slice(0, 30)} empty="Henüz veri yok." />
      </Card>

      <Card title="Hesap açanlar geri geliyor mu" right={<span className="text-xs text-faint">kayıt haftasına göre · son 8 hafta</span>}>
        <p className="m-0 -mt-1 mb-2 text-xs text-faint">
          1. hafta: kayıttan sonraki 1-7. günlerde siteyi en az bir kez açanlar. 4. hafta: 22-28. günlerde açanlar.
          Oran, o süreyi doldurmuş hesaplar üzerinden hesaplanır; süresi dolmamışsa boş kalır.
        </p>
        <div className="overflow-x-auto -mx-1">
          <table className="lt min-w-[480px]">
            <thead><tr><th>Kayıt haftası</th><th className="text-right">Hesap</th><th className="text-right">1. hafta</th><th className="text-right">4. hafta</th></tr></thead>
            <tbody>
              {!g.cohorts.length && <tr><td colSpan={4} className="text-center text-faint py-8">Son 8 haftada hesap açılmadı.</td></tr>}
              {g.cohorts.map((c) => (
                <tr key={c.week}>
                  <td className="whitespace-nowrap">{dt(c.week)} haftası</td>
                  <td className="text-right">{c.users}</td>
                  <td className="text-right">{c.w1.of ? <>{rate(c.w1.n, c.w1.of)} <span className="text-faint text-xs">({c.w1.n}/{c.w1.of})</span></> : <span className="text-faint">-</span>}</td>
                  <td className="text-right">{c.w4.of ? <>{rate(c.w4.n, c.w4.of)} <span className="text-faint text-xs">({c.w4.n}/{c.w4.of})</span></> : <span className="text-faint">-</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
