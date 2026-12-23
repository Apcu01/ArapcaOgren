'use client';

/* Tanıtım turu: Yenilikler sayfasındaki "Siteyi tanı" düğmesiyle açılan 4 adımlık kısa tanıtım. Kendiliğinden açılmaz: yeni gelen
   önce sayfayı görmeli, dört paragraflık pencereyi değil. */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';
import { useDialog } from '@/lib/use-dialog';

const STEPS: { icon: keyof typeof I; title: string; text: string }[] = [
  { icon: 'book', title: 'Hoş geldin!', text: 'Burada Arapçayı Türkçe anlatımla adım adım öğrenirsin. Her derste kısa bir konu anlatımı, sesli öğretmen anlatımı ve sesli örnekler var. Nereden başlayacağını bilmiyorsan Seviye testini çöz; harfleri bilmiyorsan Alfabe ile başla.' },
  { icon: 'rocket', title: 'Etkinlikler ve sınırsız pratik', text: "Kartlar, eşleştirme ve boşluk doldurmayla pekiştir. Sınırsız pratikte sorular bitmez. Yanlış yaptığın sorular Hatalarım'da toplanır; doğru cevaplayınca listeden düşer." },
  { icon: 'search', title: 'Her sayfada arama', text: 'Üstteki kutuya Türkçe bir kelime (elma), Arapça bir kelimenin okunuşunu (kitâb) ya da Arapça yazılışını yaz: anlamını, sesini, kökünü ve örnek cümlesini gör. Bilgisayarda / tuşu kutuya götürür.' },
  { icon: 'list', title: 'Menüde dört bölüm', text: 'Dersler: konular, alfabe ve okuma. Kelimeler: sözlük, yazılış ve fiil çekimi. Alıştır: listeler, hatalar, oyunlar. Öğretmenler: sınıf, yarışma ve kâğıtlar. İlerlemen bu tarayıcıda saklanır; hesap açarsan her cihazda seninle olur.' }
];

export default function Tour({ onClose: close }: { onClose: () => void }) {
  const { user } = useApp();
  const [step, setStep] = useState(0);
  const dlg = useRef<HTMLDivElement>(null);
  useDialog(dlg, true, close);
  useEffect(() => { dlg.current?.focus(); }, [step]);

  const s = STEPS[step];
  const last = step === STEPS.length - 1;
  return (
    <div className="fixed inset-0 z-95 bg-black/60 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={dlg} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="tur-baslik" aria-describedby="tur-metin"
        className="pop w-full max-w-[460px] p-6 sm:p-7 rounded-2xl bg-s4 border border-line3 shadow-2xl outline-hidden flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <span className="w-14 h-14 rounded-2xl bg-chip border border-chipln text-acct flex items-center justify-center"><Raw html={I[s.icon](26)} /></span>
          <button type="button" onClick={close} className="h-9 px-3 rounded-lg text-sm font-semibold text-faint hover:text-ink">Atla</button>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold tracking-[.1em] uppercase text-lab">Tanıtım · {step + 1} / {STEPS.length}</span>
          <h2 id="tur-baslik" className="m-0 text-2xl font-bold">{s.title}</h2>
          <p id="tur-metin" className="m-0 text-soft leading-relaxed">{s.text}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            {STEPS.map((_, i) => <span key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-6 bg-acc' : 'w-2 bg-track'}`} />)}
          </span>
          <span className="flex gap-2">
            {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="h-11 px-4 rounded-xl border border-line3 bg-s2 text-soft font-semibold hover:border-lineh hover:text-ink">Geri</button>}
            <button type="button" onClick={() => (last ? close() : setStep(step + 1))} className="h-11 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2">
              {last ? 'Başla' : <>İleri <Raw html={I.arrow(16)} /></>}
            </button>
          </span>
        </div>
        {last && !user && <p className="m-0 -mt-1 text-sm text-mute">İlerlemeni kaybetmemek için <Link href="/kayit" onClick={close}>hesap açabilirsin</Link>.</p>}
      </div>
    </div>
  );
}
