'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { LEVEL_TOPIC, LEVELS, LEVEL_INFO, type Level } from '@/lib/levels';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';

/* Seviye testi: her seviyeden beşer soru. Bir seviyenin en az dördü doğruysa o seviye geçilmiş sayılır;
   önerilen seviye geçilemeyen ilk seviyedir. Harfleri okuyamayan alfabeden başlar. Sonuç yalnızca bu tarayıcıda saklanır; istatistik için
   testin başlatıldığı sayılır, bitince önerilen seviye ve doğru sayısı alıştırma kaydı olarak gider (yönetim panelindeki "Seviye testi"). */

type Q = { level: Level; q: string; ar?: string; options: string[]; a: string };

const QUESTIONS: Q[] = [
  { level: 'Başlangıç', q: '"Benim kitabım" hangisidir?', options: ['كِتَابِي', 'كِتَابُكَ', 'كِتَابُهُ', 'الْكِتَابُ'], a: 'كِتَابِي' },
  { level: 'Başlangıç', q: 'Boşluğa hangisi gelir? (Bu çalışkan bir kız öğrenci.)', ar: 'هٰذِهِ طَالِبَةٌ ___', options: ['مُجْتَهِدَةٌ', 'مُجْتَهِدٌ', 'مُجْتَهِدُونَ', 'مُجْتَهِدَاتٌ'], a: 'مُجْتَهِدَةٌ' },
  { level: 'Başlangıç', q: 'Boşluğa hangisi gelir? (Kalem masanın üstünde.)', ar: 'الْقَلَمُ ___ الطَّاوِلَةِ', options: ['عَلَى', 'مِنْ', 'إِلَى', 'عَنْ'], a: 'عَلَى' },
  { level: 'Başlangıç', q: '"Saat üç buçuk" hangisidir?', options: ['الثَّالِثَةُ وَالنِّصْفُ', 'الثَّالِثَةُ وَالرُّبْعُ', 'الثَّالِثَةُ إِلَّا رُبْعًا', 'الثَّانِيَةُ وَالنِّصْفُ'], a: 'الثَّالِثَةُ وَالنِّصْفُ' },
  { level: 'Başlangıç', q: 'Bu soru ne demek?', ar: 'مِنْ أَيْنَ أَنْتَ؟', options: ['Nerelisin?', 'Nereye gidiyorsun?', 'Kimsin?', 'Neredesin?'], a: 'Nerelisin?' },

  { level: 'Temel', q: 'Boşluğa hangisi gelir? (Her gün okula gideriz.)', ar: 'نَحْنُ ___ إِلَى الْمَدْرَسَةِ كُلَّ يَوْمٍ', options: ['نَذْهَبُ', 'يَذْهَبُونَ', 'أَذْهَبُ', 'تَذْهَبِينَ'], a: 'نَذْهَبُ' },
  { level: 'Temel', q: 'Boşluğa hangisi gelir? (Onlar dersi dün yazdılar.)', ar: 'هُمْ ___ الدَّرْسَ أَمْسِ', options: ['كَتَبُوا', 'كَتَبَ', 'كَتَبْنَا', 'يَكْتُبُونَ'], a: 'كَتَبُوا' },
  { level: 'Temel', q: 'Boşluğa hangisi gelir? (Dün çarşıya gitmedim.)', ar: '___ أَذْهَبْ إِلَى السُّوقِ أَمْسِ', options: ['لَمْ', 'لَنْ', 'لَا', 'لَيْسَ'], a: 'لَمْ' },
  { level: 'Temel', q: '"Kitaplar" hangisidir?', options: ['كُتُبٌ', 'كِتَابَاتٌ', 'كِتَابُونَ', 'مَكَاتِبُ'], a: 'كُتُبٌ' },
  { level: 'Temel', q: 'Boşluğa hangisi gelir? (Hava sıcaktı.)', ar: 'كَانَ الْجَوُّ ___', options: ['حَارًّا', 'حَارٌّ', 'حَارٍّ', 'الْحَارُّ'], a: 'حَارًّا' },

  { level: 'Orta', q: 'تَعَلَّمَ (öğrendi) fiilinin masdarı hangisidir?', options: ['تَعَلُّمٌ', 'تَعْلِيمٌ', 'مُتَعَلِّمٌ', 'عِلْمٌ'], a: 'تَعَلُّمٌ' },
  { level: 'Orta', q: '"Yazan, yazar" anlamındaki ism-i fail hangisidir?', options: ['كَاتِبٌ', 'مَكْتُوبٌ', 'كِتَابٌ', 'مَكْتَبٌ'], a: 'كَاتِبٌ' },
  { level: 'Orta', q: 'Boşluğa hangisi gelir? (Sınavı kazanan öğrenci)', ar: 'الطَّالِبُ ___ نَجَحَ فِي الِامْتِحَانِ', options: ['الَّذِي', 'الَّتِي', 'الَّذِينَ', 'مَنْ'], a: 'الَّذِي' },
  { level: 'Orta', q: 'Boşluğa hangisi gelir? (Çalışırsan başarırsın.)', ar: 'إِنْ ___ تَنْجَحْ', options: ['تَدْرُسْ', 'تَدْرُسُ', 'تَدْرُسَ', 'دَارِسٌ'], a: 'تَدْرُسْ' },
  { level: 'Orta', q: 'Bu cümle ne demek?', ar: 'كُتِبَ الدَّرْسُ', options: ['Ders yazıldı.', 'Dersi yazdı.', 'Dersi yaz.', 'Ders yazılacak.'], a: 'Ders yazıldı.' },

  { level: 'İleri', q: 'Boşluğa hangisi gelir?', ar: 'إِنَّ ___ مُجْتَهِدُونَ', options: ['الطُّلَّابَ', 'الطُّلَّابُ', 'الطُّلَّابِ', 'طُلَّابٌ'], a: 'الطُّلَّابَ' },
  { level: 'İleri', q: 'Boşluğa hangisi gelir? (Ahmed\'in yanından geçtim.)', ar: 'مَرَرْتُ بِـ___', options: ['أَحْمَدَ', 'أَحْمَدٍ', 'أَحْمَدُ', 'أَحْمَدًا'], a: 'أَحْمَدَ' },
  { level: 'İleri', q: 'Boşluğa hangisi gelir? (Üç kitap aldım.)', ar: 'اِشْتَرَيْتُ ___ كُتُبٍ', options: ['ثَلَاثَةَ', 'ثَلَاثَ', 'ثَلَاثُ', 'ثَلَاثَةٌ'], a: 'ثَلَاثَةَ' },
  { level: 'İleri', q: 'Boşluğa hangisi gelir? (Halid dışında öğrenciler geldi.)', ar: 'حَضَرَ الطُّلَّابُ إِلَّا ___', options: ['خَالِدًا', 'خَالِدٌ', 'خَالِدٍ', 'خَالِدُ'], a: 'خَالِدًا' },
  { level: 'İleri', q: 'Boşluğa hangisi gelir? (Sınıfta yirmi öğrenci var.)', ar: 'فِي الْفَصْلِ عِشْرُونَ ___', options: ['طَالِبًا', 'طُلَّابٍ', 'طَالِبٌ', 'طُلَّابًا'], a: 'طَالِبًا' }
];

const KEY = 'seviye-testi';
type Result = { level: Level | 'Alfabe'; scores: Record<string, number>; at: number };

function shuffle<T>(a: T[]) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

export default function PlacementTest() {
  const { track, metric } = useApp();
  const [phase, setPhase] = useState<'start' | 'test' | 'done'>('start');
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [prev, setPrev] = useState<Result | null>(null);
  // Seçenekler sayfa açılınca karıştırılır; sunucuyla uyuşmazlık olmasın diye ilk çizimde sabit sıra kullanılır
  const [opts, setOpts] = useState<string[][]>(() => QUESTIONS.map((q) => q.options));

  useEffect(() => {
    try { const r = JSON.parse(localStorage.getItem(KEY) || 'null'); if (r?.level) setPrev(r); } catch { /* yok */ }
  }, []);

  const begin = () => { setOpts(QUESTIONS.map((q) => shuffle(q.options))); setAnswers([]); setI(0); setPhase('test'); metric('level_start'); };

  const finish = (all: string[]) => {
    const scores: Record<string, number> = {};
    for (const l of LEVELS) scores[l] = QUESTIONS.reduce((n, q, k) => n + (q.level === l && all[k] === q.a ? 1 : 0), 0);
    const level = LEVELS.find((l) => scores[l] < 4) ?? 'İleri';
    const r: Result = { level, scores, at: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(r)); } catch { /* yok */ }
    setResult(r);
    setPhase('done');
    track('activity', { topicId: LEVEL_TOPIC, actKey: level, score: QUESTIONS.filter((q, k) => all[k] === q.a).length / QUESTIONS.length });
  };

  const choose = (o: string) => {
    const all = [...answers, o];
    setAnswers(all);
    if (all.length === QUESTIONS.length) finish(all);
    else setI(i + 1);
  };

  const q = QUESTIONS[i];
  const pct = useMemo(() => Math.round((i / QUESTIONS.length) * 100), [i]);

  if (phase === 'start') {
    return (
      <div className="flex flex-col gap-6">
        <p className="m-0 text-lg text-mute leading-relaxed">Her seviyeden beşer, toplam {QUESTIONS.length} soru. Yaklaşık 5 dakika sürer. Bilmediğin soruda tahmin yürütme, &quot;Bilmiyorum&quot; de: sonuç daha doğru çıkar.</p>
        {prev && (
          <p className="m-0 px-4 py-3 rounded-xl bg-s3 border border-line text-sm text-mute">
            Önceki sonucun: <b className="text-ink">{prev.level}</b>. <Link href={prev.level === 'Alfabe' ? '/alfabe' : `/?seviye=${encodeURIComponent(prev.level)}#konular`}>O seviyenin derslerine git</Link>
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={begin} className="h-[50px] px-6 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2">Teste başla <Raw html={I.arrow()} /></button>
          <Link href="/alfabe" className="min-h-[50px] px-6 py-2.5 rounded-xl border border-line2 bg-s2 text-soft font-semibold inline-flex items-center hover:text-ink">Arapça harfleri henüz okuyamıyorum</Link>
        </div>
      </div>
    );
  }

  if (phase === 'done' && result) {
    const lv = result.level;
    const info = lv === 'Alfabe' ? null : LEVEL_INFO[lv];
    return (
      <div className="flex flex-col gap-6" aria-live="polite">
        <div className="p-6 sm:p-8 rounded-[22px] bg-s4 border border-line3 flex flex-col gap-3">
          <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Önerilen seviye</span>
          <span className="text-[34px] font-bold leading-tight">{lv}{info && <span className="ml-3 text-lg text-mute font-semibold">{info.cefr}</span>}</span>
          {info && <p className="m-0 text-mute leading-relaxed">{info.goal}</p>}
          <Link href={`/?seviye=${encodeURIComponent(lv)}#konular`} className="self-start mt-1 h-12 px-5 rounded-xl bg-acc text-onacc font-bold inline-flex items-center gap-2 hover:text-onacc">{lv} derslerine git <Raw html={I.arrow()} /></Link>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="m-0 text-xl font-bold">Seviyelere göre doğruların</h2>
          <ul className="m-0 p-0 list-none grid gap-2 sm:grid-cols-2">
            {LEVELS.map((l) => (
              <li key={l} className="flex justify-between items-center px-4 py-3 rounded-xl bg-s3 border border-line">
                <span className="font-semibold">{l}</span>
                <span className={result.scores[l] >= 4 ? 'text-ok font-bold' : 'text-mute'}>{result.scores[l]} / 5</span>
              </li>
            ))}
          </ul>
          <p className="m-0 text-sm text-mute2">Bir seviyede 5 sorudan en az 4&apos;ünü doğru yapınca o seviye geçilmiş sayılır. Önerilen seviye geçemediğin ilk seviyedir; önceki seviyelerde eksik gördüğün konulara da göz atabilirsin.</p>
        </div>
        <button type="button" onClick={begin} className="self-start h-11 px-5 rounded-xl border border-line2 bg-s2 text-soft font-semibold hover:text-ink">Testi yeniden çöz</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm text-mute"><span>Soru {i + 1} / {QUESTIONS.length}</span><span>%{pct}</span></div>
        <div className="h-2 rounded-full bg-track overflow-hidden"><div className="h-full rounded-full bg-acc" style={{ width: pct + '%' }} /></div>
      </div>
      <div className="p-6 rounded-[20px] bg-s3 border border-line flex flex-col gap-4">
        <p className="m-0 text-lg font-semibold">{q.q}</p>
        {q.ar && <p lang="ar" dir="rtl" className="m-0 font-ar text-[30px] leading-relaxed text-accs">{q.ar}</p>}
        <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
          {opts[i].map((o) => {
            const ar = /[؀-ۿ]/.test(o);
            return (
              <button key={o} type="button" onClick={() => choose(o)} className={`min-h-[52px] px-4 py-2 rounded-xl bg-s2 border border-line2 text-ink hover:border-lineh ${ar ? 'font-ar text-[24px]' : 'text-base font-semibold text-left'}`} {...(ar ? { lang: 'ar', dir: 'rtl' } : {})}>{o}</button>
            );
          })}
        </div>
        <button type="button" onClick={() => choose('')} className="self-start h-11 px-4 rounded-xl text-mute font-semibold hover:text-ink">Bilmiyorum</button>
      </div>
    </div>
  );
}
