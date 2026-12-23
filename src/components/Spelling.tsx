import CopyBtn from './CopyBtn';
import { bareSpelling, spellOut } from '@/lib/ar-spelling';

/* Bir kelimenin ya da ismin Arapça yazılışı: harekeli ve harekesiz biçimi (kopyalanabilir) ve harf harf çözümü.
   Harf kutuları sağdan sola dizilir; her harf kelimenin içindeki biçimiyle görünür. */

const MAX_LETTERS = 24;

export function SpellingForms({ ar }: { ar: string }) {
  const bare = bareSpelling(ar);
  const rows: [string, string][] = bare === ar ? [['Yazılışı', ar]] : [['Harekeli', ar], ['Harekesiz', bare]];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k} className="p-4 rounded-xl bg-s2 border border-line flex items-center justify-between gap-3">
          <div className="min-w-0 flex flex-col gap-1"><span className="text-xs font-bold tracking-[.08em] uppercase text-lab">{k}</span><span className="font-ar text-[28px] leading-normal text-left" lang="ar" dir="rtl">{v}</span></div>
          <CopyBtn text={v} what={k} />
        </div>
      ))}
    </div>
  );
}

export function LetterByLetter({ ar }: { ar: string }) {
  const words = spellOut(ar);
  const count = words.reduce((n, w) => n + w.length, 0);
  if (!count || count > MAX_LETTERS) return null;
  return (
    <div className="flex flex-col gap-3" dir="rtl">
      {words.map((w, i) => (
        <ol key={i} className="m-0 p-0 list-none flex flex-wrap gap-2">
          {w.map((l, j) => (
            <li key={j} className="min-w-[84px] px-3 py-2.5 rounded-xl bg-s3 border border-line2 flex flex-col items-center gap-0.5 text-center">
              <span className="font-ar text-[32px] leading-[1.6] text-ink" lang="ar">{l.shape}</span>
              <span className="text-sm font-semibold text-soft" dir="ltr">{l.name}</span>
              {l.marks && <span className="text-xs text-mute2" dir="ltr">{l.marks}</span>}
            </li>
          ))}
        </ol>
      ))}
    </div>
  );
}
