import { expect, test } from '@playwright/test';

/* Fiil çekimi, kısa sureler, çalışma kâğıdı ve kelime sayfasındaki örnekler (misafir; veritabanına yazmaz) */

test('fiil araması çekimli biçimi tanır ve tablo açılır', async ({ page }) => {
  await page.goto('/fiil-cekimi');
  const box = page.getByPlaceholder('Fiil yaz: yazmak, ketebe, يكتب');
  await box.fill('yektubune');
  await page.getByRole('link', { name: /onlar \(erkek\), şimdiki/ }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Ketebe fiil çekimi' })).toBeVisible();
  await expect(page.getByRole('table')).toHaveCount(5);
  await expect(page.getByRole('cell', { name: 'uktub', exact: true })).toBeVisible();
});

test('kelime sayfasında örnek cümle ve çekim bağlantısı', async ({ page }) => {
  await page.goto('/kelime/uridu');
  await expect(page.getByRole('heading', { name: 'Cümle içinde urîdu' })).toBeVisible();
  await expect(page.getByText('Arapça öğrenmek istiyorum.')).toBeVisible();
  await page.getByRole('link', { name: 'erâde (istemek)' }).click();
  await expect(page).toHaveURL(/\/fiil-cekimi\/erade$/);
});

test('kısa sure kelime kelime açılır', async ({ page }) => {
  await page.goto('/kisa-sureler');
  await page.getByRole('link', { name: /İhlâs suresi/ }).click();
  await expect(page.getByText('4. ayet')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Tanzil Projesi' })).toBeVisible();
});

test('çalışma kâğıdı: tür değişir, cevap anahtarı eklenir, baskıda menü görünmez', async ({ page }) => {
  await page.goto('/calisma-kagidi/duygular');
  await expect(page.getByRole('article')).toHaveCount(2);
  await page.getByRole('radio', { name: 'Kelime kartları' }).click();
  await expect(page.getByRole('article')).toHaveCount(1);
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('button', { name: 'Yazdır ya da PDF kaydet' })).toBeHidden();
  await expect(page.getByRole('navigation').first()).toBeHidden();
  await expect(page.getByRole('article')).toBeVisible();
});
