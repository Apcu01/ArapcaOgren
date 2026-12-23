import { expect, test, type Page } from '@playwright/test';

// Öğretmenler için sayfası, sınıfların ünite kâğıtları, hazır PDF'ler ve ünite kelimeleriyle canlı yarışma. Hesap gerekmez.

/** Ünite takımında cevap anahtarı kâğıttaki sorularla tutuyor mu: kelime listesinden anlamı bilinen her eşleştirme denenir */
export async function checkKey(page: Page) {
  return page.evaluate(() => {
    const text = (e: Element | null) => (e?.textContent || '').trim();
    const mean = new Map([...document.querySelectorAll('.sheet-words li')].map((li) => [text(li.querySelector('.sheet-ar')), text(li.querySelector('strong'))]));
    const bad: string[] = [];
    const key = [...document.querySelectorAll('.sheet-key p')].map((p) => text(p).replace(/^\d+\. bölüm:\s*/, '').split(/\s+/));
    document.querySelectorAll('.sheet-match').forEach((m, k) => {
      const [left, right] = [...m.querySelectorAll('ol')].map((o) => [...o.querySelectorAll('li')]);
      left.forEach((li, i) => {
        const [, n, l] = key[k][i].match(/^(\d+)([a-z])$/)!;
        const ar = text(right[l.charCodeAt(0) - 97].querySelector('.sheet-ar'));
        if (Number(n) !== i + 1 || mean.get(ar) !== text(li.querySelector('.tr'))) bad.push(`${k + 1}. bölüm ${key[k][i]}: ${text(li.querySelector('.tr'))} / ${ar}`);
      });
    });
    const sheets = [...document.querySelectorAll('.sheet')], ols = [...document.querySelectorAll('.sheet-key ol')].map((o) => [...o.querySelectorAll('li')].map(text));
    const asked = (s: Element, cls: string) => [...s.querySelectorAll('.sheet-lines li')].map((li) => text(li.querySelector(cls)));
    asked(sheets[2], '.sheet-ar').forEach((ar, i) => { if (mean.get(ar) !== ols[0][i]) bad.push(`anlam ${i + 1}`); });
    asked(sheets[3], '.tr').forEach((tr, i) => { if (mean.get(ols[1][i]) !== tr) bad.push(`Arapça ${i + 1}`); });
    return { bad, sheets: sheets.length, matches: key.flat().length };
  });
}

test('öğretmen sayfasından sınıfa, üniteye ve hazır PDF\'e ulaşılır', async ({ page, request }) => {
  await page.goto('/ogretmenler');
  await page.getByRole('link', { name: /^6\. sınıf/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: '6. sınıf Arapça çalışma kâğıtları' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: /^\d\. ünite: / })).toHaveCount(4);
  const unit = page.locator('#unite-1');
  await expect(unit.getByText('kız torun')).toBeVisible();
  const href = await unit.getByRole('link', { name: 'PDF indir' }).getAttribute('href');
  const pdf = await request.get(href!);
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('ünite takımı altı kâğıttır, cevap anahtarı tutar, karıştırınca da tutar', async ({ page }) => {
  await page.goto('/calisma-kagidi/7-sinif-2-unite-alisveris');
  await expect(page.getByRole('radio', { name: 'Ünite takımı' })).toHaveAttribute('aria-checked', 'true');
  const first = await checkKey(page);
  expect(first).toEqual({ bad: [], sheets: 6, matches: 20 });
  const before = await page.locator('.sheet-key').innerText();
  await page.getByRole('button', { name: 'Kelimeleri karıştır' }).click();
  await expect.poll(() => page.locator('.sheet-key').innerText()).not.toBe(before);
  expect((await checkKey(page)).bad).toEqual([]);
  await page.getByLabel('Cevap anahtarı ekle').uncheck();
  await expect(page.locator('.sheet')).toHaveCount(5);
  await page.getByRole('radio', { name: 'Kelime kartları' }).click();
  await expect(page.locator('.sheet')).toHaveCount(1);
});

test('koyu temada basılan kâğıdın zemini beyazdır', async ({ page }) => {
  await page.goto('/calisma-kagidi/5-sinif-1-unite-merhaba');
  await page.emulateMedia({ media: 'print' });
  expect(await page.evaluate(() => [document.documentElement, document.body].map((e) => getComputedStyle(e).backgroundColor))).toEqual(['rgb(255, 255, 255)', 'rgb(255, 255, 255)']);
});

test('ünitenin kelimeleriyle canlı yarışma açılır', async ({ page }) => {
  await page.goto('/calisma-kagidi/5-sinif');
  await page.locator('#unite-3').getByRole('link', { name: 'Canlı yarışma aç' }).click();
  await expect(page).toHaveURL(/\/canli\?hazir=5-sinif-3-unite-ailem$/);
  await page.getByRole('button', { name: 'Yarışmayı aç' }).click();
  await expect(page).toHaveURL(/\/canli\/\d{6}\/sunucu$/);
  await expect(page.getByText('5. sınıf 3. ünite: Ailem').first()).toBeVisible();
  await page.getByRole('button', { name: /Bitir|Yarışmayı bitir|Kapat/ }).first().click();
});
