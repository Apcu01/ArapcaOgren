import { expect, test, type Page } from '@playwright/test';

// Misafir kullanıcı: hesap açmadan ders okuma, etkinlik çözme ve ilerlemenin tarayıcıda saklanması

/** Açık olan soru tabanlı etkinliği sonuna kadar çözer (her soruda ilk seçenek) */
async function finishQuiz(page: Page) {
  const player = page.locator('#player');
  for (let i = 0; i < 40; i++) {
    // Sıradaki soru ya da sonuç ekranı çizilene kadar bekle
    const done = player.getByRole('button', { name: 'Etkinliklere dön' });
    const opt = player.locator('.opt[data-v]').first();
    await expect(done.or(opt)).toBeVisible();
    if (await done.isVisible()) return;
    await opt.click();
    await player.locator('[data-next]').click();
  }
  throw new Error('Etkinlik bitmedi');
}

test('üstteki arama Türkçe karakter olmadan da ders ve kelime bulur', async ({ page }) => {
  await page.goto('/');
  const box = page.getByRole('combobox', { name: 'Sitede ara' });
  await box.fill('sifat');
  await expect(page.getByRole('option', { name: /Sıfatlar Ders/ })).toBeVisible();
  await box.fill('elma');
  await expect(page.getByRole('option', { name: /^elma/ })).toBeVisible();
  await box.press('Enter');
  await expect(page).toHaveURL(/\/kelime-bul\?q=elma/);
  await expect(page.getByRole('heading', { name: 'Türkçe “elma” kelimesinin Arapçası' })).toBeVisible();
  // Kelime bulun kendi kutusu var: üstteki kutu gizli, sayfada tek arama
  await expect(page.getByRole('combobox')).toHaveCount(0);
});

test('ders okunur, etkinlik çözülür ve ilerleme sayfasına yansır', async ({ page }) => {
  await page.goto('/konu/renkler');
  // Sayfa etkileşime hazır olana kadar (React yüklenene kadar) dokunuşu tekrarla
  await expect(async () => {
    await page.getByRole('button', { name: /Okudum, etkinliklere geç|^Etkinliklere geç/ }).first().click();
    await page.getByRole('button', { name: /Hangi renk\?/ }).first().click();
    await expect(page.locator('#player')).toBeVisible({ timeout: 1000 });
  }).toPass();
  await finishQuiz(page);
  await page.getByRole('button', { name: 'Etkinliklere dön' }).click();

  await page.goto('/ilerleme');
  const card = page.locator('a[href="/konu/renkler"]').locator('xpath=ancestor::div[contains(@class,"rounded-[18px]")][1]');
  await expect(card.getByText('Konu okundu')).toBeVisible();
  await expect(card.getByText(/Çoktan seçmeli · %\d+/)).toBeVisible();
  // Çalışma takvimi: bugün iki çalışma (ders + etkinlik)
  const cal = page.locator('section', { has: page.getByRole('heading', { name: 'Çalışma takvimi' }) });
  await expect(cal.getByText('Çalışılan gün').locator('xpath=following-sibling::span')).toHaveText('1');
  await expect(cal.getByText('Toplam çalışma').locator('xpath=following-sibling::span')).toHaveText('2');
});

test('tema cihazın ayarına uyar; seçilen tema sayfa yenilenince korunur', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(246, 240, 231)');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(14, 11, 9)');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'system');
  await page.getByRole('button', { name: 'Görünüm ayarları' }).click();
  await page.getByRole('radio', { name: /Açık/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(246, 240, 231)');
});

test('sözlükte kök ailesi açılır', async ({ page }) => {
  await page.goto('/sozluk');
  await page.getByPlaceholder('Ara: kitap, book, كتاب').fill('kitap');
  const row = page.locator('div.border-b', { hasText: 'kitâb' }).first();
  await row.getByRole('button', { name: /Kök/ }).click();
  await expect(row.getByText('Türkçede bu kökten')).toBeVisible();
  await expect(row.getByText('mektup', { exact: true })).toBeVisible();
  await expect(row.getByText('Kök anlamı').locator('xpath=following-sibling::span')).toHaveText('yazmak');
});

test('harf çizme alıştırması çizimi değerlendirir', async ({ page }) => {
  await page.goto('/alfabe');
  const sec = page.locator('section', { has: page.getByRole('heading', { name: 'Harf yazma alıştırması' }) });
  const pad = sec.getByLabel('Be harfini çizme alanı');
  await pad.scrollIntoViewIfNeeded();
  const box = (await pad.boundingBox())!;
  // Harfin dışına taşan bir karalama
  await page.mouse.move(box.x + 10, box.y + 10);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width - 10, box.y + 20, { steps: 10 });
  await page.mouse.move(box.x + 20, box.y + box.height - 10, { steps: 10 });
  await page.mouse.up();
  await sec.getByRole('button', { name: 'Kontrol et' }).click();
  await expect(sec.getByText(/harfin dışına taştı/)).toBeVisible();
  await sec.getByRole('button', { name: 'Temizle' }).click();
  await expect(sec.getByRole('button', { name: 'Kontrol et' })).toBeDisabled();
});

test.describe('mobil', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test('telefon menüsünden sayfa ve görünüm ayarları açılır, sayfa yana taşmaz', async ({ page }) => {
    const menu = page.locator('#mobil-menu');
    const open = () => expect(async () => {
      // Sayfa etkileşime hazır olana kadar (React yüklenene kadar) dokunuşu tekrarla
      if (!(await menu.isVisible())) await page.getByRole('button', { name: 'Menüyü aç' }).click();
      await expect(menu).toBeVisible({ timeout: 1000 });
    }).toPass();
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    await open();
    // Bulunulan bölüm açık gelir; menünün tamamı ekrana sığar
    await expect(menu.getByRole('link', { name: 'Alfabe' })).toBeVisible();
    expect(await menu.evaluate((e) => e.scrollHeight - e.clientHeight)).toBeLessThanOrEqual(1);
    await menu.getByRole('button', { name: 'Kelimeler' }).click();
    await expect(menu.getByRole('link', { name: 'Alfabe' })).toHaveCount(0);
    await menu.getByRole('link', { name: 'Sözlük' }).click();
    await expect(page).toHaveURL(/\/sozluk$/);
    await expect(menu).toHaveCount(0);
    await open();
    await expect(menu.getByRole('link', { name: 'Sözlük' })).toHaveAttribute('aria-current', 'page');
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Menüyü aç' })).toBeFocused();
    await open();
    await menu.getByRole('button', { name: 'Görünüm ayarları' }).click();
    await expect(page.getByRole('radiogroup', { name: 'Tema' })).toBeVisible();
  });
});

test('misafir kelimeyi hesapsız kaydeder: kelime sayfasından ve sözlükten, Listelerim sayfasında görür', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/kelime/kitab');
  await page.getByRole('button', { name: 'Kaydet', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Kayıtlı', exact: true })).toBeVisible();
  await page.goto('/sozluk');
  await page.locator('main button[title="Kaydet"]').nth(3).click();
  await page.goto('/listelerim');
  await expect(page.getByRole('heading', { name: 'Kaydettiğin kelimeler' })).toBeVisible();
  await expect(page.locator('main li')).toHaveCount(2);
  await page.getByRole('button', { name: 'kitap: kayıttan çıkar' }).click();
  await expect(page.locator('main li')).toHaveCount(1);
  // Kayıt kelime sayfasında da kalkmıştır
  await page.goto('/kelime/kitab');
  await expect(page.getByRole('button', { name: 'Kaydet', exact: true })).toBeVisible();
});

test('kelime sayfası: kısa deneme çözülür, derse geçilir; arama kutusu Kelime bul sonucunu açar', async ({ page }) => {
  await page.goto('/kelime/kitab');
  const quiz = page.locator('section', { has: page.getByRole('heading', { name: 'Kendini dene' }) });
  for (let i = 0; i < 4; i++) {
    await quiz.getByRole('group', { name: 'Seçenekler' }).getByRole('button').first().click();
    await expect(quiz.getByText(/^(Doğru|Yanlış)\.$/)).toBeVisible();
    await quiz.getByRole('button', { name: i < 3 ? 'Devam et' : 'Bitir' }).click();
  }
  await expect(quiz.getByText(/^4 soru(dan|nun)/)).toBeVisible();
  await expect(quiz.getByRole('link', { name: /^Dersine geç/ })).toHaveAttribute('href', /^\/konu\//);
  const box = page.getByRole('combobox', { name: 'Sitede ara' });
  await box.fill('elma');
  await box.press('Enter');
  await expect(page).toHaveURL(/\/kelime-bul\?q=elma$/);
  await expect(page.getByRole('heading', { name: 'Türkçe “elma” kelimesinin Arapçası' })).toBeVisible();
});

test('ders sayfası: başlıkta "Arapça" geçer, aynı konunun rehber yazısına bağlanır', async ({ page }) => {
  await page.goto('/konu/renkler');
  await expect(page.getByRole('heading', { level: 1, name: 'Arapça renkler' })).toBeVisible();
  await expect(page).toHaveTitle(/^Arapça renkler dersi/);
  await page.getByRole('link', { name: 'Arapça renkler rehberi' }).click();
  await expect(page).toHaveURL(/\/rehber\/arapca-renkler$/);
});

test('Türkçe cümledeki kök harfleri tek parça ve sağdan sola yazılır', async ({ page }) => {
  await page.goto('/konu/renkler');
  const root = page.locator('.ar[data-v="ح-م-ر"]').first();
  await expect(root).toHaveAttribute('dir', 'rtl');
  await expect(root).toHaveText('ح-م-ر');
});
