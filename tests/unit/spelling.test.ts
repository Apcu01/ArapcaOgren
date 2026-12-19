import { describe, expect, it } from 'vitest';
import { LEXICON } from '../../scripts/lexicon-data';
import { parseLexicon } from '@/lib/lexicon';
import { bare, buildVocab, checkText, checkWord, countWords, editText, form, groupOf, pairGroup, pairKey, pairText, tokenize } from '@/lib/spelling';
import { gapWord, yazimGen, type DrillItem } from '@/lib/spelling-drill';
import { RULE_TR } from '@/lib/endless';

const lex = parseLexicon(LEXICON);
const v = buildVocab(lex.flatMap((e) => [{ ar: e.ar, tr: e.tr }, ...(e.muAr ? [{ ar: e.muAr, tr: e.tr }] : [])]));
const fix = (w: string) => checkWord(v, w);

describe('yazım biçimleri', () => {
  it('harekeler atılır, harf sayısı korunur', () => {
    expect(bare('مُعَلِّمٌ')).toBe('معلم');
    expect(form('أَمَلٌ')).toBe('امل');
    expect(form('عَلَى')).toBe('علي');
    expect(form('مستشفى').length).toBe(bare('مستشفى').length);
  });
  it('metindeki Arapça kelimeleri yerleriyle bulur', () => {
    const t = tokenize('Ben: أنا طالبٌ، وأدرس.');
    expect(t.map((x) => x.text)).toEqual(['أنا', 'طالبٌ', 'وأدرس']);
    expect('Ben: أنا طالبٌ، وأدرس.'.slice(t[1].start, t[1].end)).toBe('طالبٌ');
    expect(countWords('hello 123')).toBe(0);
  });
});

describe('karışan harfler', () => {
  it('yalnızca aynı gruptaki harfler karışmış sayılır', () => {
    expect(groupOf('ع', 'ا', false)).toBe('ayn');
    expect(groupOf('ز', 'ظ', false)).toBe('z');
    expect(groupOf('د', 'ض', false)).toBe('d');
    expect(groupOf('ك', 'ق', false)).toBe('k');
    expect(groupOf('ب', 'ت', false)).toBeNull();
    // ة / ه / ت yalnızca kelime sonunda
    expect(groupOf('ه', 'ة', true)).toBe('ta');
    expect(groupOf('ه', 'ت', false)).toBeNull();
  });
});

describe('yazım denetimi', () => {
  it('doğru kelimeler ve ekli hâlleri doğru sayılır', () => {
    for (const w of ['المدرسة', 'وكتابي', 'مدرستي', 'سيارات', 'يذهبون', 'تذهبين', 'ذهبت', 'الكتب', 'إلى', 'الى', 'هذا']) expect(fix(w).status, w).toBe('ok');
  });

  it('ayn yerine elif: معلم', () => {
    const r = fix('مالم');
    expect(r.status).toBe('error');
    expect(r.fix?.fixed).toBe('معلم');
    expect(r.fix?.edits).toEqual([{ op: 'sub', at: 1, typed: 'ا', right: 'ع', g: 'ayn' }]);
    expect(editText(r.fix!.edits[0])).toBe('ayn ({{ع}}) olmalı, elif ({{ا}}) yazılmış.');
  });

  it('z, s, t, h ve k grupları', () => {
    expect(fix('زكي').fix?.fixed).toBe('ذكي');
    expect(fix('السيف').fix?.fixed).toBe('الصيف');
    expect(fix('تبيب').fix?.fixed).toBe('طبيب');
    expect(fix('البهر').fix?.fixed).toBe('البحر');
    expect(fix('نزهب').fix?.fixed).toBe('نذهب');
    expect(fix('الضهر').fix?.fixed).toBe('الظهر');
  });

  it('kelime sonu: ة yerine ه, ى yerine ا; ortada ة', () => {
    expect(fix('الساعه')).toMatchObject({ status: 'error', fix: { fixed: 'الساعة' } });
    expect(fix('المستشفا').fix?.fixed).toBe('المستشفى');
    expect(fix('علا').fix?.fixed).toBe('على');
    expect(fix('مدرسةي')).toMatchObject({ status: 'error', fix: { fixed: 'مدرستي' } });
  });

  it('ekli de okunabilen sondaki ه ve hemzeli yazımlar "belki" sayılır', () => {
    // مدرسه "onun öğretmeni" de olabilir
    expect(fix('مدرسه')).toMatchObject({ status: 'maybe', fix: { fixed: 'مدرسة' } });
    // كتابه "onun kitabı" da كتابة "yazı" da olabilir
    expect(fix('كتابه')).toMatchObject({ status: 'maybe', fix: { fixed: 'كتابة' } });
    // ال ile iyelik eki birlikte olmaz: المدرسه kesin hata
    expect(fix('المدرسه')).toMatchObject({ status: 'error', fix: { fixed: 'المدرسة' } });
    // نائم sözlükte yok ama doğru bir kelime: kesin hata denmez
    expect(fix('نائم').status).not.toBe('error');
  });

  it('elifi yazılmayan sık kelimeler', () => {
    expect(fix('هاذا')).toMatchObject({ status: 'error', fix: { fixed: 'هذا', edits: [{ op: 'del', g: 'elif' }] } });
    expect(fix('ولاكن').fix?.fixed).toBe('ولكن');
  });

  it('bilinmeyen kelimeye uydurma düzeltme önerilmez', () => {
    expect(fix('احمد').status).toBe('unknown');
    expect(fix('التهام').status).toBe('unknown');
  });

  it('metnin tamamı: her kelimenin yeri ve sonucu', () => {
    const text = 'انا مالم في المدرسه.';
    const r = checkText(v, text);
    expect(r.map((t) => t.status)).toEqual(['ok', 'error', 'ok', 'error']);
    expect(text.slice(r[1].start, r[1].end)).toBe('مالم');
  });
});

describe('karışıklık profili', () => {
  it('anahtar, grup ve okunur hâli', () => {
    const k = pairKey({ right: 'ع', typed: 'أ' });
    expect(k).toBe('ع>ا');
    expect(pairGroup(k)).toBe('ayn');
    expect(pairGroup('ص>س')).toBe('s');
    expect(pairGroup('ة>ه')).toBe('ta');
    expect(pairGroup('ى>ا')).toBe('ya');
    expect(pairGroup('>ا')).toBe('elif');
    expect(pairGroup('ع>')).toBe('ayn');
    expect(pairText('ع>ا')).toBe('ayn ({{ع}}) yerine elif ({{ا}})');
    expect(pairText('ع>')).toBe('ayn ({{ع}}) eksik');
  });
});

describe('Doğru harfi seç', () => {
  const items: DrillItem[] = Array.from({ length: 5 }, (_, i) => ({
    ar: 'مُعَلِّم', bare: 'معلم' + 'ـ'.repeat(i), tr: 'öğretmen', g: 'ayn', wrong: ['مالم', 'مءلم'], at: 1, letter: 'ع', alts: ['ا', 'ء'], why: 'açıklama'
  }));
  it('her soru doğru cevabı seçeneklerde taşır ve kural başlığı bilinir', () => {
    const gen = yazimGen(items)!;
    for (let i = 0; i < 40; i++) {
      const q = gen();
      expect(q.options).toContain(q.a);
      expect(RULE_TR[q.g!]).toBe('Yazım: ع, ا ve ء');
    }
  });
  it('az kelimeyle üretici kurulmaz; boşluk harfin yerine konur', () => {
    expect(yazimGen(items.slice(0, 2))).toBeNull();
    expect(gapWord({ bare: 'معلم', at: 1 })).toBe('مـ▢ـلم');
  });
});

describe('yapay zekâ değerlendirmesi', () => {
  it('cevap doğrulanır, bilinmeyen tür dilbilgisi sayılır, aynı kalan düzeltme atılır', async () => {
    const { parseReview } = await import('@/lib/writing-review');
    const r = parseReview('```json\n' + JSON.stringify({
      score: '72', level: 'A2', summary: 'İyi.', strengths: ['a', 'b', 'c', 'd'],
      corrections: [{ wrong: 'مالم', right: 'معلم', why: 'ayn', type: 'yazim' }, { wrong: 'x', right: 'x', type: 'kelime' }, { wrong: 'ذهب', right: 'ذهبت', type: 'başka' }],
      tips: [], improved: 'انا معلم'
    }) + '\n```');
    expect(r.score).toBe(72);
    expect(r.strengths).toHaveLength(3);
    expect(r.corrections.map((c) => c.type)).toEqual(['yazim', 'dilbilgisi']);
    expect(() => parseReview('{"summary": 1}')).toThrow();
  });
});
