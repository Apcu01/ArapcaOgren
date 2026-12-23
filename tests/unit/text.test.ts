import { describe, expect, it } from 'vitest';
import { actsOf, audioKey, dayKey, makeText, normAr, normTr, strip, streakOf, vocConflict, vocKey } from '@/lib/text';
import type { Activity, Word } from '@/lib/types';

describe('Arapça metin yardımcıları', () => {
  it('harekeleri siler', () => {
    expect(strip('كِتَابٌ')).toBe('كتاب');
    expect(strip('السَّاعَةُ')).toBe('الساعة');
  });

  it('arama için hemze ve tâ merbûtayı sadeleştirir', () => {
    expect(normAr('أَحْمَد')).toBe('احمد');
    expect(normAr('مَدْرَسَة')).toBe('مدرسه');
    expect(normAr('عَلَى')).toBe('علي');
  });

  it('ses anahtarı harekeden ve noktalamadan bağımsızdır', () => {
    expect(audioKey('كَيْفَ حَالُكَ؟')).toBe(audioKey('كيف حالك'));
    expect(audioKey('  بَيْتٌ  ')).toBe('بيت');
  });

  it('Türkçe aramayı şapka ve kesme işaretinden bağımsız yapar', () => {
    expect(normTr('Kitâb')).toBe('kitab');
    expect(normTr("mu'allim")).toBe('muallim');
    expect(normTr('İSTANBUL')).toBe('istanbul');
  });
});

describe('makeText', () => {
  const tx = makeText(true);
  const plain = makeText(false);

  it('{{...}} içindeki Arapçayı Arapça yazı tipi alanına sarar', () => {
    const html = tx.rich('Örnek: {{كِتَابٌ}} demektir');
    expect(html).toContain('<span class="ar ');
    expect(html).toContain('dir="rtl"');
    expect(html).toContain('كِتَابٌ');
    expect(html).not.toContain('{{');
  });

  it('işaretsiz Arapçayı da otomatik algılar', () => {
    expect(tx.text('ال takısı')).toContain('<span class="ar');
  });

  it('harekeler kapalıysa harekesiz gösterir ama asıl metni saklar', () => {
    const html = plain.ar('كِتَابٌ');
    expect(html).toContain('>كتاب<');
    expect(html).toContain('data-v="كِتَابٌ"');
  });

  it('düz metindeki HTML karakterlerini kaçışlar', () => {
    expect(tx.text('<script>')).toBe('&lt;script&gt;');
  });

  // Sarılan parçaları ⟨ ⟩ ile gösterir: sıralama hataları gözle okunur
  const show = (h: string) => h.replace(/<span class="ar[^>]*>/g, '⟨').replace(/<\/span>/g, '⟩');

  it('kök harflerini tek parça sarar: ayrı sarılırsa soldan sağa, ters dizilir', () => {
    expect(show(tx.text('Kök harfleri: ح-م-ر (kırmızı)'))).toBe('Kök harfleri: ⟨ح-م-ر⟩ (kırmızı)');
    expect(tx.text('ك-ت-ب kökü')).toContain('whitespace-nowrap');
    expect(tx.text('كِتَاب demek')).not.toContain('whitespace-nowrap');
  });

  it('virgül sonraki kelimeye yapışmaz', () => {
    expect(show(tx.rich('ث-ل-ث → {{ثَالِثَة}}، ر-ب-ع → {{رَابِعَة}} olur'))).toBe('⟨ث-ل-ث⟩ → ⟨ثَالِثَة⟩، ⟨ر-ب-ع⟩ → ⟨رَابِعَة⟩ olur');
  });

  it('Türkçe cümledeki kelime listesi Türkçenin yönünde dizilir, açıklama doğru kelimenin yanında kalır', () => {
    expect(show(tx.text('cezm edatları لَمْ، لَا (nehy)، لِـ (emir)، إِنْ'))).toBe('cezm edatları ⟨لَمْ⟩، ⟨لَا⟩ (nehy)، ⟨لِـ⟩ (emir)، ⟨إِنْ⟩');
  });

  it('Arapça cümle virgülden bölünmez', () => {
    expect(show(tx.text('Örnek: نَعَمْ، أَنَا طَالِبٌ جَدِيدٌ'))).toBe('Örnek: ⟨نَعَمْ، أَنَا طَالِبٌ جَدِيدٌ⟩');
    expect(show(tx.text('يَا أَحْمَدُ، ___ فِي الدَّفْتَرِ'))).toBe('⟨يَا أَحْمَدُ،⟩ ___ ⟨فِي الدَّفْتَرِ⟩');
  });

  it('HTML etiketleri metni karışık saydırmaz', () => {
    expect(show(tx.rich('<b>مَا، لَا</b>'))).toBe('<b>⟨مَا، لَا⟩</b>');
  });

  it('auto: yalnızca Arapça olanı tek alan yapar, karışık metni parçalar', () => {
    expect(tx.auto('بَيْتٌ')).toMatch(/^<span class="ar/);
    expect(tx.auto('Güneş harfi')).toBe('Güneş harfi');
  });
});

describe('actsOf', () => {
  const words: Word[] = Array.from({ length: 6 }, (_, i) => ({ ar: 'ك' + i, tr: 'k' + i }));
  const acts: Activity[] = [
    { id: '1', type: 'flash', title: 'Kartlar', desc: '' },
    { id: '2', type: 'mc', title: 'Test', desc: '', items: [{ q: 'a', options: ['x', 'y'], a: 'x' }] },
    { id: '3', type: 'clock', mode: 'mix', title: 'Saat', desc: '' }
  ];

  it('kart ve soru sayılarını hesaplar', () => {
    const v = actsOf({ acts, words });
    expect(v[0].meta).toBe('6 kart');
    expect(v[1].meta).toBe('1 soru');
    expect(v[2].meta).toBe('Sınırsız soru');
  });

  it('autoListen ile kelimelerden dinleme etkinliği ekler', () => {
    const v = actsOf({ acts, words, autoListen: true });
    expect(v.some((a) => a.type === 'listen')).toBe(true);
  });
});

describe('streakOf', () => {
  it('bugünden geriye art arda günleri sayar', () => {
    const d = new Date();
    const days = [0, 1, 2].map((i) => dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - i)));
    expect(streakOf(days)).toBe(3);
  });
  it('bugün çalışılmadıysa dünden başlar', () => {
    const d = new Date();
    const days = [1, 2].map((i) => dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - i)));
    expect(streakOf(days)).toBe(2);
  });
  it('boşluk varsa seri kırılır', () => {
    const d = new Date();
    const days = [0, 2, 3].map((i) => dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - i)));
    expect(streakOf(days)).toBe(1);
  });
});

describe('harekesi farklı kelimeler', () => {
  it('farklı kelimeleri ayırır', () => {
    expect(vocConflict('مِنْ', 'مَنْ')).toBe(true);
    expect(vocConflict('سَلْ', 'سَلَّ')).toBe(true);
    expect(vocConflict('أَب', 'آبُ')).toBe(true);
    expect(vocConflict('إِنْ', 'إِنَّ')).toBe(true);
  });
  it('eksik harekeli yazımı aynı kelime sayar', () => {
    expect(vocConflict('مُشتَري', 'مُشْتَرِي')).toBe(false);
    expect(vocConflict('كِتَابْ', 'كِتَابُ')).toBe(false);
    expect(vocConflict('الشّمس', 'الشَّمْسُ')).toBe(false);
    expect(vocConflict('آب', 'اب')).toBe(false);
  });
  it('harekeli anahtar cezmi ve tenvini sadeleştirir', () => {
    expect(vocKey('مِنْ')).toBe(vocKey('مِن'));
    expect(vocKey('كِتَابٌ')).toBe(vocKey('كِتَابُ'));
  });
});
