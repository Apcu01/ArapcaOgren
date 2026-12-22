import { describe, expect, it } from 'vitest';
import { conjugate, PERSONS, readAr } from '@/lib/conjugate';
import { formOf, VERBS, verbBySlug, verbTable } from '@/lib/verbs';
import { formList, searchVerbs } from '@/lib/verb-search';

const nfc = (s: string) => s.normalize('NFC');
const forms = (c: { ar: string }[]) => c.map((x) => x.ar);
const same = (got: { ar: string }[], want: string) => expect(forms(got)).toEqual(want.split(' ').map(nfc));

/* Sıra: hüve humâ hum hiye humâ hunne ente entumâ entum enti entumâ entunne ene nahnu */
describe('fiil çekimi', () => {
  it('sahih fiil: ketebe', () => {
    const c = conjugate('كَتَبَ', 'يَكْتُبُ');
    same(c.mazi, 'كَتَبَ كَتَبَا كَتَبُوا كَتَبَتْ كَتَبَتَا كَتَبْنَ كَتَبْتَ كَتَبْتُمَا كَتَبْتُمْ كَتَبْتِ كَتَبْتُمَا كَتَبْتُنَّ كَتَبْتُ كَتَبْنَا');
    same(c.muzari, 'يَكْتُبُ يَكْتُبَانِ يَكْتُبُونَ تَكْتُبُ تَكْتُبَانِ يَكْتُبْنَ تَكْتُبُ تَكْتُبَانِ تَكْتُبُونَ تَكْتُبِينَ تَكْتُبَانِ تَكْتُبْنَ أَكْتُبُ نَكْتُبُ');
    same(c.emir, 'اُكْتُبْ اُكْتُبَا اُكْتُبُوا اُكْتُبِي اُكْتُبَا اُكْتُبْنَ');
    expect(c.muzari[2].tl).toBe('yektubûne');
    expect(c.mazi).toHaveLength(PERSONS.length);
  });
  it('ecvef: kâle, bâ‘a, nâme (ortadaki uzun ünlü kısalır)', () => {
    const k = conjugate('قَالَ', 'يَقُولُ');
    expect(forms([k.mazi[12], k.mazi[5], k.meczum[0], k.emir[0], k.muzari[5]])).toEqual(['قُلْتُ', 'قُلْنَ', 'يَقُلْ', 'قُلْ', 'يَقُلْنَ'].map(nfc));
    expect(conjugate('بَاعَ', 'يَبِيعُ').mazi[12].ar).toBe(nfc('بِعْتُ'));
    const n = conjugate('نَامَ', 'يَنَامُ');
    expect(forms([n.mazi[12], n.emir[0]])).toEqual(['نِمْتُ', 'نَمْ'].map(nfc));
    expect(conjugate('أَرَادَ', 'يُرِيدُ').mazi[12].ar).toBe(nfc('أَرَدْتُ'));
  });
  it('nakıs: meşâ, de‘â, nesiye', () => {
    const m = conjugate('مَشَى', 'يَمْشِي');
    expect(forms([m.mazi[2], m.mazi[3], m.mazi[12], m.muzari[2], m.muzari[9], m.meczum[0], m.emir[0]])).toEqual(['مَشَوْا', 'مَشَتْ', 'مَشَيْتُ', 'يَمْشُونَ', 'تَمْشِينَ', 'يَمْشِ', 'اِمْشِ'].map(nfc));
    const d = conjugate('دَعَا', 'يَدْعُو');
    expect(forms([d.mazi[1], d.mazi[12], d.muzari[2], d.emir[0]])).toEqual(['دَعَوَا', 'دَعَوْتُ', 'يَدْعُونَ', 'اُدْعُ'].map(nfc));
    const n = conjugate('نَسِيَ', 'يَنْسَى');
    expect(forms([n.mazi[2], n.mazi[12], n.muzari[2], n.muzari[9]])).toEqual(['نَسُوا', 'نَسِيتُ', 'يَنْسَوْنَ', 'تَنْسَيْنَ'].map(nfc));
  });
  it('muzaaf: şedde ünsüzle başlayan ekten önce çözülür', () => {
    const m = conjugate('مَرَّ', 'يَمُرُّ');
    expect(forms([m.mazi[12], m.muzari[5], m.emir[5]])).toEqual(['مَرَرْتُ', 'يَمْرُرْنَ', 'اُمْرُرْنَ'].map(nfc));
    expect(conjugate('أَحَبَّ', 'يُحِبُّ').mazi[12].ar).toBe(nfc('أَحْبَبْتُ'));
    expect(conjugate('اِهْتَمَّ', 'يَهْتَمُّ').mazi[12].ar).toBe(nfc('اِهْتَمَمْتُ'));
  });
  it('hemze: koltuk, birleşme ve düşme', () => {
    const e = conjugate('أَكَلَ', 'يَأْكُلُ');
    expect(forms([e.muzari[12], e.emir[0]])).toEqual(['آكُلُ', 'كُلْ'].map(nfc));
    const k = conjugate('قَرَأَ', 'يَقْرَأُ');
    expect(forms([k.mazi[1], k.mazi[2], k.muzari[1], k.muzari[9]])).toEqual(['قَرَآ', 'قَرَؤُوا', 'يَقْرَآنِ', 'تَقْرَئِينَ'].map(nfc));
    const c = conjugate('جَاءَ', 'يَجِيءُ');
    expect(forms([c.mazi[2], c.mazi[12]])).toEqual(['جَاؤُوا', 'جِئْتُ'].map(nfc));
    expect(conjugate('آمَنَ', 'يُؤْمِنُ').emir[0].ar).toBe(nfc('آمِنْ'));
  });
  it('if‘âl babının emri kesme hemzesiyle başlar, ek kök harfiyle birleşir', () => {
    expect(conjugate('أَرْسَلَ', 'يُرْسِلُ').emir[0].ar).toBe(nfc('أَرْسِلْ'));
    expect(conjugate('أَجَابَ', 'يُجِيبُ').emir[0].ar).toBe(nfc('أَجِبْ'));
    expect(conjugate('أَعْطَى', 'يُعْطِي').emir[0].ar).toBe(nfc('أَعْطِ'));
    expect(conjugate('مَاتَ', 'يَمُوتُ').mazi[12].ar).toBe(nfc('مُتُّ'));
    expect(conjugate('كَانَ', 'يَكُونُ').mazi[13].ar).toBe(nfc('كُنَّا'));
  });
  it('listedeki her fiil kendi mazi ve muzarisini birebir üretir, adresler tektir', () => {
    for (const v of VERBS) {
      const c = verbTable(v);
      expect(c.mazi[0].ar, v.ar).toBe(v.ar);
      expect(c.muzari[0].ar, v.ar).toBe(v.mu);
      expect(c.mazi[0].tl, v.ar).toBe(v.tl.replace(/(?<=[aeiuâîû])'(?=[aeiuâîû])/g, ''));
    }
    expect(new Set(VERBS.map((v) => v.slug)).size).toBe(VERBS.length);
  });
  it('isim okunuşu: yuvarlak te okunmaz, tenvin söylenir', () => {
    expect(readAr('كِتَابَة')).toBe('kitâbe');
    expect(readAr('مَاشٍ')).toBe('mâşin');
  });
  it('çekimli biçimden fiili bulur', () => {
    const f = formOf('أُرِيدُ')!;
    expect([f.verb.ar, f.tense, f.persons]).toEqual([nfc('أَرَادَ'), 'muzari', [12]]);
    expect(formOf('كِتَاب')).toBeNull();
  });
  it('arama: Türkçe mastar, okunuş ve Arapça yazım', () => {
    const rows = VERBS, all = formList(rows);
    expect(searchVerbs(rows, all, 'yazmak')[0].slug).toBe('ketebe');
    expect(searchVerbs(rows, all, 'yektubune')[0]).toMatchObject({ slug: 'ketebe', form: { ar: nfc('يَكْتُبُونَ') } });
    expect(searchVerbs(rows, all, 'ذهبت')[0].slug).toBe('zehebe');
    expect(searchVerbs(rows, all, 'qqqq')).toEqual([]);
    expect(verbBySlug('yok')).toBeNull();
  });
});
