import { HARAKAT, LETTERS } from './alphabet';
import { PERSONS } from './conjugate';
import { EMSILE_VERBS, emsile, muttaride } from './emsile';
import { GUIDES, type Block } from './guides';
import { numberRow } from './numbers';

/* İndirilip yazdırılabilen tablolar: görsel (public/tablolar/*.webp) ve A4 PDF. Tabloların kelimeleri sitedeki derslerden ve yazılardan
   gelir; burada ayrıca yazılmaz. Dosyaları scripts/table-figures.ts üretir: içerik değişince yeniden çalıştırılır. */

export type FigCol = 'ar' | 'big' | 'tl' | 't';
/** split: satırlar kaç sütuna bölünür */
export type FigPart = { h?: string; head: string[]; cols: FigCol[]; rows: string[][]; split?: number };
export type TableFig = {
  id: string; file: string; title: string; alt: string;
  parts: () => FigPart[];
};

const table = (slug: string, section: string, n = 0) => {
  const s = GUIDES.find((g) => g.slug === slug)!.sections.find((x) => x.id === section)!;
  return (s.blocks.filter((b): b is Extract<Block, { table: unknown }> => 'table' in b)[n]).table;
};
const pick = (rows: string[][], ...at: number[]) => rows.map((r) => at.map((i) => r[i]));
const Z = '\u200D';

export const TABLE_FIGS: TableFig[] = [
  {
    id: 'harfler', file: 'arapca-harfler', title: 'Arapça harfler: okunuşları ve kelimedeki biçimleri', alt: 'Arap alfabesinin 28 harfi: adı, sesi, tek başına, başta, ortada ve sonda yazılışı',
    parts: () => [{ head: ['Harf', 'Adı', 'Ses', 'Başta', 'Ortada', 'Sonda'], cols: ['big', 't', 'tl', 'ar', 'ar', 'ar'], split: 2, rows: LETTERS.map(([c, n, , s, , j]) => [c, n, s, j ? c + Z : c, j ? Z + c + Z : Z + c, Z + c]) }]
  },
  {
    id: 'harekeler', file: 'arapca-harekeler', title: 'Arapça harekeler', alt: 'Üstün, esre, ötre, cezm, şedde, tenvin ve uzatma harfleri: işareti, adı ve okunuşu',
    parts: () => [{ head: ['Örnek', 'Adı', 'Okunuş'], cols: ['big', 't', 'tl'], split: 2, rows: HARAKAT.map(([c, n, tl]) => [c, n, tl]) }]
  },
  {
    id: 'sayilar', file: 'arapca-sayilar-1-100', title: 'Arapça sayılar: 1\'den 100\'e', alt: '1\'den 100\'e kadar Arapça sayılar: rakamı, yazılışı ve okunuşu',
    parts: () => [{ head: ['', 'Rakam', 'Yazılışı', 'Okunuşu'], cols: ['t', 'ar', 'ar', 'tl'], split: 2, rows: Array.from({ length: 100 }, (_, i) => numberRow(i + 1)) }]
  },
  {
    id: 'zamirler', file: 'arapca-zamirler', title: 'Arapça zamirler', alt: 'Arapça ayrı (munfasıl) ve bitişik (muttasıl) zamirler ile işaret zamirleri tablosu',
    parts: () => [
      { h: 'Ayrı (munfasıl) zamirler', head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: table('arapca-zamirler', 'ayri').rows },
      { h: 'Bitişik (muttasıl) zamirler', head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: pick(table('arapca-zamirler', 'bitisik').rows, 0, 2, 3) },
      { h: 'İşaret zamirleri', head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: table('arapca-zamirler', 'isaret').rows }
    ]
  },
  {
    id: 'renkler', file: 'arapca-renkler', title: 'Arapça renkler', alt: 'Arapça renkler tablosu: eril ve dişil biçimleri, okunuşları',
    parts: () => [{ head: ['Renk', 'Eril', 'Okunuş', 'Dişil', 'Okunuş'], cols: ['t', 'ar', 'tl', 'ar', 'tl'], rows: [...table('arapca-renkler', 'temel').rows, ...table('arapca-renkler', 'diger').rows] }]
  },
  {
    id: 'gunler-aylar', file: 'arapca-gunler-aylar', title: 'Arapça günler ve aylar', alt: 'Arapça haftanın günleri, miladi aylar ve hicri aylar tablosu',
    parts: () => [
      { h: 'Haftanın günleri', head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: pick(table('arapca-gunler-aylar', 'gunler').rows, 0, 1, 2) },
      { h: 'Miladi aylar', head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: pick(table('arapca-gunler-aylar', 'miladi').rows, 0, 1, 2) },
      { h: 'Hicri aylar', head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: table('arapca-gunler-aylar', 'hicri').rows }
    ]
  },
  {
    id: 'saatler', file: 'arapca-saatler', title: 'Arapça saatler', alt: 'Arapça saatler tablosu: tam saatler, buçuk, çeyrek ve dakikalar',
    parts: () => [
      { h: 'Saat kaç? السَّاعَةُ ...', head: ['Saat', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: table('arapca-saat', 'saatler').rows },
      { h: 'Buçuk, çeyrek ve dakikalar', head: ['Türkçe', 'Arapça', 'Okunuş'], cols: ['t', 'ar', 'tl'], split: 2, rows: table('arapca-saat', 'kesirler').rows }
    ]
  },
  {
    id: 'fiil-cekimi', file: 'arapca-fiil-cekimi-mazi-muzari', title: 'Arapça fiil çekimi: mazi ve muzari', alt: 'Ketebe (yazdı) fiilinin 14 kişide mazi ve muzari çekim tablosu',
    parts: () => {
      const c = muttaride(EMSILE_VERBS.find((v) => v.slug === 'ketebe')!);
      return [{ head: ['Kişi', 'Zamir', 'Mazi (yazdı)', 'Okunuş', 'Muzari (yazıyor)', 'Okunuş'], cols: ['t', 'ar', 'ar', 'tl', 'ar', 'tl'], rows: PERSONS.map((p, i) => [p.tr, p.ar, c.mazi[i].ar, c.mazi[i].tl, c.muzari[i].ar, c.muzari[i].tl]) }];
    }
  },
  {
    id: 'emsile', file: 'emsile-24-siga', title: 'Emsile-i muhtelife: 24 siga', alt: 'Emsile tablosu: nasara fiilinin 24 sigası, okunuşu, adı ve anlamı',
    parts: () => [{ head: ['', 'Siga', 'Okunuş', 'Adı', 'Anlamı'], cols: ['t', 'ar', 'tl', 't', 't'], rows: emsile(EMSILE_VERBS[0]).map((r) => [String(r.n), r.ar, r.tl, r.name, r.tr]) }]
  }
];

export const tableFig = (id: string) => TABLE_FIGS.find((f) => f.id === id);

/** Rehber yazısının altında gösterilen tablo */
export const GUIDE_FIG: Record<string, string> = {
  harekeler: 'harekeler', 'arapca-sayilar': 'sayilar', 'arapca-zamirler': 'zamirler', 'arapca-renkler': 'renkler', 'arapca-gunler-aylar': 'gunler-aylar',
  'arapca-saat': 'saatler', 'arapca-gecmis-zaman': 'fiil-cekimi', 'arapca-simdiki-zaman': 'fiil-cekimi'
};
