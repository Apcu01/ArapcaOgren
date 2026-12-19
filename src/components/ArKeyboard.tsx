'use client';

/* Arapça ekran klavyesi: Arapça klavyesi olmayanlar için (dikte, Yazı atölyesi). Harekesiz yazmak yeterlidir. */
import { I, Raw } from './icons';

const KEYS = [
  'ض ص ث ق ف غ ع ه خ ح ج',
  'ش س ي ب ل ا ت ن م ك ط',
  'ء ر ى ة و ز ظ د ذ',
  'أ إ آ ؤ ئ'
].map((r) => r.split(' '));

export default function ArKeyboard({ onKey, onBack, extra }: {
  onKey: (ch: string) => void;
  onBack: () => void;
  /** Son satıra eklenecek tuşlar (nokta, virgül, satır başı...) */
  extra?: [label: string, ch: string][];
}) {
  return (
    <div dir="rtl" className="flex flex-col gap-1.5 p-2 rounded-2xl bg-s1 border border-line" aria-label="Arapça ekran klavyesi">
      {KEYS.map((row, i) => (
        <div key={i} className="flex justify-center gap-1.5">
          {row.map((k) => <button key={k} type="button" onClick={() => onKey(k)} className="ar flex-1 max-w-[46px] h-11 rounded-lg bg-s3 border border-line2 text-ink text-[22px] hover:border-lineh" lang="ar">{k}</button>)}
          {i === KEYS.length - 1 && (
            <>
              {extra?.map(([label, ch]) => <button key={label} type="button" onClick={() => onKey(ch)} aria-label={label} className="flex-1 max-w-[46px] h-11 rounded-lg bg-s3 border border-line2 text-soft text-lg font-semibold">{ch === '\n' ? '↵' : ch}</button>)}
              <button type="button" onClick={() => onKey(' ')} className="flex-2 max-w-[120px] h-11 rounded-lg bg-s3 border border-line2 text-soft text-xs font-semibold">boşluk</button>
              <button type="button" onClick={onBack} aria-label="Sil" className="flex-1 max-w-[60px] h-11 rounded-lg bg-s3 border border-line2 text-soft inline-flex items-center justify-center"><Raw html={I.back(18)} /></button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
