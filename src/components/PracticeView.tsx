'use client';

/* "Alıştır" sekmesi: derslerin dışındaki bütün çalışmalar. Oyunlar hesap istemez; seçilen listenin sayfasında açılır (OpenList) */
import Link from 'next/link';
import { useState } from 'react';
import { MODES, type ModeKey } from '@/lib/study';
import { useApp } from './AppProvider';
import { I, Raw } from './icons';
import { MIN_ITEMS } from './lists/ListOverview';

type L = { slug: string; title: string; n: number };
const GAMES: ModeKey[] = ['kartlar', 'test', 'eslestir', 'blast', 'bloklar', 'tilsim'];
/** [adres, simge, ad, açıklama] */
const GROUPS: [string, [string, string, string, string][]][] = [
  ['Dinle ve oku', [
    ['/alfabe#benzer-sesler', 'ق ك', 'Benzer sesler', 'Karışan sesleri dinleyerek ayırt et'],
    ['/alfabe#rakamlar', '٣٤٥', 'Rakamlar ve sayılar', 'Fiyat, telefon numarası ve sayı dinle'],
    ['/okuma', 'أُسْرَتِي', 'Okuma metinleri', 'Kelimeye dokun, anlamını gör'],
    ['/kisa-sureler', 'قُلْ', 'Kısa sureler', 'Kelime kelime anlam ve okunuş']
  ]],
  ['Yaz', [
    ['/yazma', 'ع ا', 'Yazı atölyesi', 'Bir konuda yaz, karışan harfleri bul'],
    ['/alfabe/klavye', 'ش', 'Arapça klavye', 'Tuşları harf harf öğren, hızını ölç'],
    ['/calisma-kagidi/harfler', 'ب ت', 'Harf yazma föyü', 'Yazdır, kâğıt üzerinde çalış']
  ]],
  ['Kelime öğren', [
    ['/hazir-listeler', 'حَيَوَان', 'Hazır listeler', 'Konu konu kelimeler, hepsi sesli'],
    ['/zit-es-anlamlilar', 'كَبِير', 'Zıt ve eş anlamlılar', 'Kelimeleri çiftler hâlinde öğren'],
    ['/turkcedeki-arapca', 'كِتَاب', 'Türkçedeki Arapça', 'Zaten bildiğin kelimelerin aslı']
  ]]
];

export default function PracticeView({ lists, units }: { lists: L[]; units: L[] }) {
  const { tx, mistakes } = useApp();
  const [slug, setSlug] = useState('hayvanlar');
  const list = [...lists, ...units].find((l) => l.slug === slug) ?? lists[0];
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-7 sm:pt-12 pb-16 flex flex-col gap-11 sm:gap-14">
      <div className="flex flex-col gap-3">
        <h1 className="m-0 text-[33px] sm:text-[46px] font-bold tracking-tight leading-[1.12]">Arapça alıştırmalar</h1>
        <p className="m-0 text-mute text-[17px] leading-relaxed max-w-[620px]">Bir konu seç, oyununu aç. Hesap gerekmez; ilerlemen bu cihazda durur.</p>
      </div>

      <section aria-labelledby="oyunlar" className="flex flex-col gap-4">
        <h2 id="oyunlar" className="m-0 text-2xl font-bold tracking-tight">Kelime oyunları</h2>
        <div className="flex flex-col gap-1.5 max-w-[460px]">
          <label htmlFor="oyun-konusu" className="font-semibold text-soft">Konu</label>
          <select id="oyun-konusu" value={list.slug} onChange={(e) => setSlug(e.target.value)} className="h-[52px] px-4 rounded-xl bg-s4 border-[1.5px] border-line3 text-ink font-semibold">
            <optgroup label="Konular">{lists.map((l) => <option key={l.slug} value={l.slug}>{l.title} ({l.n} kelime)</option>)}</optgroup>
            <optgroup label="Okul üniteleri">{units.map((l) => <option key={l.slug} value={l.slug}>{l.title}</option>)}</optgroup>
          </select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          {MODES.filter((m) => GAMES.includes(m.key) && list.n >= MIN_ITEMS[m.key]).map((m) => (
            <Link key={m.key} href={`/hazir-listeler/${list.slug}${m.key === 'kartlar' ? '' : '#' + m.key}`} prefetch={false} className="cat p-4 rounded-[14px] bg-s5 border border-transparent text-ink hover:text-ink flex flex-col gap-1.5">
              <span className="text-acct"><Raw html={I[m.icon](23)} /></span>
              <span className="font-bold text-[17px]">{m.name}</span>
              <span className="text-sm text-mute leading-snug">{m.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="senin" className="flex flex-col">
        <h2 id="senin" className="m-0 pb-3 text-2xl font-bold tracking-tight">Sana özel</h2>
        {[
          { href: '/hatalarim', icon: I.refresh(20), name: 'Hatalarım', desc: mistakes.length ? `${mistakes.length} soruyu tekrar çöz` : 'Yanlış yaptığın sorular burada toplanır' },
          { href: '/listelerim', icon: I.list(20), name: 'Listelerim', desc: 'Kaydettiğin kelimeler ve kendi listelerin' }
        ].map((x) => (
          <Link key={x.href} href={x.href} prefetch={false} className="min-h-[68px] py-2.5 flex items-center gap-4 border-t border-line2 last:border-b text-ink hover:text-ink group">
            <span className="text-acct shrink-0"><Raw html={x.icon} /></span>
            <span className="flex-1 min-w-0 flex flex-col"><span className="font-bold">{x.name}</span><span className="text-[15px] text-mute">{x.desc}</span></span>
            <span className="text-mute2 group-hover:text-acct"><Raw html={I.arrow(17)} /></span>
          </Link>
        ))}
      </section>

      {GROUPS.map(([h, items]) => (
        <section key={h} className="flex flex-col gap-3.5">
          <h2 className="m-0 text-2xl font-bold tracking-tight">{h}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {items.map(([href, ar, name, desc]) => (
              <Link key={href} href={href} prefetch={false} className="min-h-[72px] py-2.5 grid grid-cols-[72px_minmax(0,1fr)] gap-4 items-center border-t border-line2 text-ink hover:text-acct">
                <span lang="ar" dir="rtl" className="font-ar text-[24px] leading-[1.5] text-acct text-center whitespace-nowrap" aria-hidden="true">{tx.showAr(ar)}</span>
                <span className="flex flex-col"><span className="font-bold">{name}</span><span className="text-[15px] text-mute">{desc}</span></span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
