import Link from '@/components/Link';
import { READY_GROUPS, READY_LISTS, SCHOOL_GROUP } from '@/lib/ready-lists';
import { GRADES, gradeUnits, unitSlug } from '@/lib/school-units';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Hazır Arapça kelime listeleri',
  description: 'Konu konu ve ünite ünite hazırlanmış Arapça kelime listeleri: selamlaşma, sık fiiller, meslekler, ev eşyaları, yiyecekler ve daha fazlası. Sesli, okunuşlu ve anlamlı.',
  path: '/hazir-listeler'
});

export default function ReadyListsPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Kelime listeleri</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Hazır Arapça kelime listeleri</h1>
        <p className="m-0 text-mute max-w-[680px] leading-relaxed">Konu konu derlenmiş Arapça kelime listeleri. Her kelimenin okunuşu, anlamı ve sesi var. Bir listeyi kendi listelerine kopyalayıp kartlarla, testlerle ve oyunlarla çalışabilir ya da sınıfınla canlı yarışma açabilirsin.</p>
      </div>
      <section className="flex flex-col gap-3" aria-labelledby="okul">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="okul" className="m-0 text-[22px] font-bold">{SCHOOL_GROUP}</h2>
          <Link href="/ogretmenler" className="font-semibold">Öğretmenler için</Link>
        </div>
        <ul className="m-0 p-0 list-none flex flex-col">
          {GRADES.map((g) => (
            <li key={g} className="py-3.5 border-t border-line first:border-t-0 flex flex-col sm:flex-row gap-x-5 gap-y-2">
              <span className="sm:w-20 shrink-0 font-bold sm:leading-10">{g}. sınıf</span>
              <span className="flex flex-wrap gap-2">{gradeUnits(g).map((u) => <Link key={u.n} href={`/hazir-listeler/${unitSlug(u)}`} className="px-4 min-h-10 py-1.5 rounded-[20px] bg-s2 border border-line3 text-soft font-semibold inline-flex items-center hover:text-ink hover:border-lineh">{u.n}. {u.title}</Link>)}</span>
            </li>
          ))}
        </ul>
      </section>
      {READY_GROUPS.filter((g) => g !== SCHOOL_GROUP).map((g) => (
        <section key={g} className="flex flex-col gap-3" aria-labelledby={`g-${g}`}>
          <h2 id={`g-${g}`} className="m-0 text-[22px] font-bold">{g}</h2>
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {READY_LISTS.filter((l) => l.group === g).map((l) => (
              <Link key={l.slug} href={`/hazir-listeler/${l.slug}`} className="cat flex flex-col gap-1.5 p-5 rounded-2xl bg-s4 border border-line3 text-ink hover:text-ink">
                <span className="text-[17px] font-bold">{l.title}</span>
                <span className="text-sm text-mute2 leading-snug">{l.description}</span>
                <span className="mt-1 text-xs font-semibold text-acct">{l.words.length} kelime</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
