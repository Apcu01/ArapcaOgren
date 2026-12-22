import { expect, test } from '@playwright/test';

/* Arapça yazılışı: arama, isim sayfası ve kelime sayfasındaki yazılış bölümü (misafir; veritabanına yazmaz) */

test('Türkçe yazınca Arapça yazılışı bulunur ve sayfası açılır', async ({ page }) => {
  await page.goto('/arapca-yazilisi');
  const box = page.getByPlaceholder('Türkçe yaz: kitap, Fatma, Türkiye');
  await box.fill('kitap');
  await expect(page.locator('main').getByText('كِتَاب', { exact: true }).first()).toBeVisible();
  await box.fill('fatma');
  await page.getByRole('link', { name: /^Fatma\s*Fâtıma$/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Fatma Arapça nasıl yazılır?' })).toBeVisible();
  await expect(page.getByText('Yuvarlak te', { exact: true })).toBeVisible();
});

test('isim listesi ve olmayan isim', async ({ page }) => {
  await page.goto('/arapca-yazilisi/isimler');
  await page.getByRole('link', { name: /^Zeynep/ }).click();
  await expect(page).toHaveURL(/\/arapca-yazilisi\/zeynep$/);
  expect((await page.request.get('/arapca-yazilisi/olmayan-isim')).status()).toBe(404);
});

test('kelime sayfasında yazılış kopyalanır', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/kelime/kitab');
  await expect(page.getByRole('heading', { name: 'Kitap Arapça nasıl yazılır?' })).toBeVisible();
  await page.getByRole('button', { name: 'Harekesiz: Kopyala' }).click();
  await expect(page.getByText('Kopyalandı.')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('كتاب');
});
