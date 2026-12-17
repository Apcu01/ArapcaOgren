import 'server-only';
import { sql } from 'drizzle-orm';
import { db } from '@/db';
import { classify, KIND_LABEL, type SourceKind } from './traffic';

/* Yönetim panelindeki büyüme sayfası: ziyaretçiler nereden geliyor, hangi sayfadan giriyor,
   hangileri hesap açıyor ve hesap açanlar geri geliyor mu. Yönetici hesapları sayılmaz. */

type Row = Record<string, unknown>;
async function q<T = Row>(query: ReturnType<typeof sql>): Promise<T[]> {
  const [rows] = (await db.execute(query)) as unknown as [T[]];
  return rows;
}

export const GROWTH_DAYS = [7, 30, 90] as const;

export type Landing = { ref: string; path: string; visitor: string; at: number };
export type Signup = { visitor: string; at: number };
export type Tally = { landings: number; visitors: number; signups: number };
export type SourceRow = Tally & { label: string; kind: SourceKind };
export type PageRow = Tally & { path: string };
export type Cohort = { week: string; users: number; w1: { n: number; of: number }; w4: { n: number; of: number } };

/** Sayfa adresinin bölümü: /kelime/kitap → /kelime/… */
export function section(path: string) {
  const parts = path.split('?')[0].split('/').filter(Boolean);
  if (!parts.length) return '/';
  return parts.length > 1 ? `/${parts[0]}/…` : `/${parts[0]}`;
}

/** Girişleri kaynaklara ve sayfalara göre sayar. Hesap açma, hesap açılmadan önceki son girişe yazılır. */
export function tallyLandings(landings: Landing[], signups: Signup[]) {
  const regAt = new Map(signups.map((s) => [s.visitor, s.at]));
  // Her hesap açan ziyaretçi için, hesap açılmadan önceki (en geç bir dakika sonraki) son giriş
  const credited = new Map<string, Landing>();
  for (const l of landings) {
    const reg = regAt.get(l.visitor);
    if (reg == null || l.at > reg + 60_000) continue;
    const prev = credited.get(l.visitor);
    if (!prev || l.at > prev.at) credited.set(l.visitor, l);
  }
  const winners = new Set(credited.values());

  type Acc = { landings: number; people: Set<string>; signups: number };
  const add = (m: Map<string, Acc>, k: string, l: Landing) => {
    const a = m.get(k) || { landings: 0, people: new Set<string>(), signups: 0 };
    a.landings++; a.people.add(l.visitor); if (winners.has(l)) a.signups++;
    m.set(k, a);
  };
  const bySource = new Map<string, Acc>(), byKind = new Map<string, Acc>(), byPage = new Map<string, Acc>(), bySection = new Map<string, Acc>();
  const kindOf = new Map<string, SourceKind>();
  const people = new Set<string>();
  for (const l of landings) {
    const s = classify(l.ref);
    kindOf.set(s.label, s.kind);
    add(bySource, s.label, l); add(byKind, s.kind, l); add(byPage, l.path, l); add(bySection, section(l.path), l);
    people.add(l.visitor);
  }
  const out = (a: Acc): Tally => ({ landings: a.landings, visitors: a.people.size, signups: a.signups });
  const sort = <T extends Tally>(xs: T[]) => xs.sort((a, b) => b.visitors - a.visitors || b.landings - a.landings);
  return {
    totals: { landings: landings.length, visitors: people.size, signups: winners.size },
    kinds: sort([...byKind].map(([k, a]) => ({ kind: k as SourceKind, label: KIND_LABEL[k as SourceKind], ...out(a) }))),
    sources: sort([...bySource].map(([label, a]) => ({ label, kind: kindOf.get(label)!, ...out(a) }))),
    pages: sort([...byPage].map(([path, a]) => ({ path, ...out(a) }))),
    sections: sort([...bySection].map(([path, a]) => ({ path, ...out(a) })))
  };
}

const DAY = 86_400_000;
/** Pazartesi başlayan haftanın ilk günü (YYYY-AA-GG) */
export function weekOf(t: number) {
  const d = new Date(t);
  const day = (d.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day)).toISOString().slice(0, 10);
}

/** Kayıt haftasına göre: ilk hafta (1-7. gün) ve dördüncü hafta (22-28. gün) siteye geri gelenler */
export function cohorts(users: { id: number; at: number }[], activeDays: Map<number, number[]>, now: number): Cohort[] {
  const m = new Map<string, Cohort>();
  for (const u of users) {
    const k = weekOf(u.at);
    const c = m.get(k) || { week: k, users: 0, w1: { n: 0, of: 0 }, w4: { n: 0, of: 0 } };
    c.users++;
    const age = (now - u.at) / DAY;
    const days = activeDays.get(u.id) || [];
    if (age >= 8) { c.w1.of++; if (days.some((d) => d >= 1 && d <= 7)) c.w1.n++; }
    if (age >= 29) { c.w4.of++; if (days.some((d) => d >= 22 && d <= 28)) c.w4.n++; }
    m.set(k, c);
  }
  return [...m.values()].sort((a, b) => b.week.localeCompare(a.week));
}

export async function getGrowth(days: number) {
  const [landRows, regRows, [since], cohortUsers, activity, [newUsers]] = await Promise.all([
    q<{ ref: string; path: string | null; visitor: string; at: Date }>(sql`
      SELECT e.ref, e.path, COALESCE(e.anon_id, CONCAT('u', e.user_id)) visitor, e.created_at at
      FROM events e LEFT JOIN users u ON u.id = e.user_id
      WHERE e.type = 'view' AND e.ref IS NOT NULL AND e.created_at >= NOW() - INTERVAL ${days} DAY
        AND (u.role IS NULL OR u.role <> 'admin')`),
    // Hesap açan ziyaretçiler: aynı tarayıcının (anon_id) olaylarında sonradan üye kimliği görünür
    q<{ visitor: string; at: Date }>(sql`
      SELECT e.anon_id visitor, MIN(u.created_at) at
      FROM events e JOIN users u ON u.id = e.user_id
      WHERE e.anon_id IS NOT NULL AND u.role <> 'admin' AND u.created_at >= NOW() - INTERVAL ${days + 1} DAY
      GROUP BY e.anon_id`),
    q<{ at: Date | null }>(sql`SELECT MIN(created_at) at FROM events WHERE ref IS NOT NULL`),
    q<{ id: number; at: Date }>(sql`SELECT id, created_at at FROM users WHERE role <> 'admin' AND created_at >= NOW() - INTERVAL 63 DAY`),
    q<{ userId: number; d: number }>(sql`
      SELECT e.user_id userId, DATEDIFF(DATE(e.created_at), DATE(u.created_at)) d
      FROM events e JOIN users u ON u.id = e.user_id
      WHERE u.role <> 'admin' AND u.created_at >= NOW() - INTERVAL 63 DAY
      GROUP BY e.user_id, d`),
    q<{ n: number }>(sql`SELECT COUNT(*) n FROM users WHERE role <> 'admin' AND created_at >= NOW() - INTERVAL ${days} DAY`)
  ]);
  const landings: Landing[] = landRows.map((r) => ({ ref: r.ref, path: r.path || '/', visitor: r.visitor, at: new Date(r.at).getTime() }));
  const signups: Signup[] = regRows.map((r) => ({ visitor: r.visitor, at: new Date(r.at).getTime() }));
  const t = tallyLandings(landings, signups);
  const active = new Map<number, number[]>();
  for (const r of activity) active.set(Number(r.userId), [...(active.get(Number(r.userId)) || []), Number(r.d)]);
  return {
    days,
    since: since?.at ? new Date(since.at) : null,
    newUsers: Number(newUsers?.n ?? 0),
    ...t,
    cohorts: cohorts(cohortUsers.map((u) => ({ id: Number(u.id), at: new Date(u.at).getTime() })), active, Date.now()).slice(0, 8)
  };
}
