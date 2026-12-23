import { expect, test } from '@playwright/test';

/* Ana sayfa, hesapsız liste çalışma, emsile ve dinî ifadeler (misafir; veritabanına yazmaz) */

test('ana sayfa: ilk ekranda Arapça ve üç yol; dönen kişi kaldığı yeri görür', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: /kitap.*dinle/ })).toBeInViewport();
  for (const n of [/Harfleri bilmiyorum/, /Biraz biliyorum/, /Öğretmenim/]) await expect(page.getByRole('link', { name: n })).toBeVisible();
  // Eskiden 26 ekrandı
  expect(await page.evaluate(() => document.documentElement.scrollHeight / innerHeight)).toBeLessThan(9);
  // Bütün dersler HTML'de, görünen beşi; düğme hepsini açar
  expect(await page.locator('#konular a[href^="/konu/"]').count()).toBeGreaterThan(40);
  await expect(page.locator('#konular a[href^="/konu/"]:visible')).toHaveCount(5);
  await page.getByRole('button', { name: /Başlangıç derslerinin hepsi/ }).click();
  await expect(page.locator('#konular a[href^="/konu/"]:visible')).toHaveCount(18);

  await page.evaluate(() => localStorage.setItem('arblearn:v1', JSON.stringify({ progress: { saatler: { lesson: true, acts: {} } }, last: 'saatler', days: [], counts: {} })));
  await page.reload();
  await expect(page.getByText('Kaldığın yer · Ders 7')).toBeVisible();
  await expect(page.getByRole('link', { name: /^Devam et:/ })).toHaveAttribute('href', '/konu/saatler#etkinlikler');
});

test('seviye testinden gelen seviye açık gelir', async ({ page }) => {
  await page.goto('/?seviye=Orta#konular');
  await expect(page.getByRole('link', { name: /Masdar: Fiilin İsmi/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /^1 ?Belirlilik/ })).toBeHidden();
});

test('hazır liste hesapsız çalışılır: kartlar, test ve oyun; ilerleme bu tarayıcıda kalır', async ({ page }) => {
  await page.goto('/hazir-listeler/duygular');
  const card = page.getByRole('button', { name: /Anlamını tahmin et/ });
  await card.click();
  await expect(page.getByText('mutlu', { exact: false }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Biliyorum' }).click();
  await expect(page.getByText('2 / 20')).toBeVisible();
  await page.getByRole('button', { name: 'Tekrar sor' }).click();
  // Mod aynı sayfada açılır, geri düğmesi listeye döner
  await page.getByRole('link', { name: 'Test', exact: true }).click();
  await expect(page).toHaveURL(/#test$/);
  await expect(page.getByRole('heading', { name: 'Test ayarları' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Arapça duygular', level: 1 })).toBeVisible();
  await page.goto('/hazir-listeler/duygular#blast');
  await expect(page.getByRole('heading', { name: 'Göktaşı' })).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('arblearn:hazir:duygular')!));
  expect(Object.values(saved.w)).toEqual([[1, 0, 1, 0], [0, 1, 0, 0]]);
});

test('Alıştır sayfasında konu seçilir, oyun o listeyle açılır', async ({ page }) => {
  await page.goto('/alistir');
  await page.getByLabel('Konu', { exact: true }).selectOption('meslekler');
  await page.getByRole('link', { name: /Eşleştir/ }).click();
  await expect(page).toHaveURL(/\/hazir-listeler\/meslekler#eslestir$/);
  await expect(page.getByRole('link', { name: 'Meslekler', exact: true })).toBeVisible();
});

test('sözlük, derslerde geçmeyen Türkçe kelimeyi de bulur', async ({ page }) => {
  await page.goto('/sozluk');
  await page.getByPlaceholder('Ara: kitap, book, كتاب').fill('elma');
  await expect(page.getByRole('link', { name: /^elma/ })).toHaveAttribute('href', /\/kelime\//);
  await page.getByPlaceholder('Ara: kitap, book, كتاب').fill('tesekkur');
  await expect(page.getByRole('link', { name: /teşekkür/ }).first()).toBeVisible();
});

test('emsile tablosu seçilen fiille yeniden kurulur', async ({ page }) => {
  await page.goto('/fiil-cekimi/emsile');
  await expect(page.getByText('لَمْ يَنْصُرْ')).toBeVisible();
  await page.getByRole('radio', { name: /yazmak/ }).click();
  await expect(page.getByText('لَمْ يَكْتُبْ')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Emsile-i muttaride: ketebe fiilinin çekimi' })).toBeVisible();
  // Ok tuşu sonraki fiile geçer
  await page.getByRole('radio', { name: /yazmak/ }).press('ArrowRight');
  await expect(page.getByText('لَمْ يَطْلُبْ')).toBeVisible();
  const img = page.getByRole('img', { name: /nasara fiilinin 24 sigası/ });
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(1000);
});

test('dinî ifade harekesiz kopyalanır', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/arapca-yazilisi/dini-ifadeler');
  await page.getByRole('button', { name: 'Maşallah: Harekesiz' }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('ما شاء الله');
});

test('etkinlik penceresi klavyeyle: odak içeride kalır, Esc kapatır; düşük sonuçta yanlışlar tekrar çözülür', async ({ page }) => {
  await page.goto('/konu/renkler#etkinlikler');
  const act = page.getByRole('button', { name: /Hangi renk\?/ }).first();
  await expect(async () => { await act.click(); await expect(page.locator('#player')).toBeVisible({ timeout: 1000 }); }).toPass();
  const player = page.locator('#player');
  for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
  expect(await player.evaluate((e) => e.contains(document.activeElement))).toBe(true);
  // Doğru cevabı bilerek vermeyip sona gelinir: yanlış seçenek sonuç ekranından okunur
  for (let i = 0; i < 60; i++) {
    const back = player.getByRole('button', { name: 'Etkinliklere dön' }), opt = player.locator('.opt[data-v]').first();
    await expect(back.or(opt)).toBeVisible();
    if (await back.isVisible()) break;
    await opt.click();
    await player.locator('[data-next]').click();
  }
  const redo = player.getByRole('button', { name: /Yanlışlarını tekrar çöz/ });
  const pct = Number((await player.locator('svg text').first().textContent())!.replace('%', ''));
  if (pct < 70) {
    await redo.click();
    await expect(player.locator('.opt[data-v]').first()).toBeVisible();
  } else await expect(redo).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(player).toHaveCount(0);
});

test('eski adresler: alfabe yazısı alfabeye yönlenir, ilgisiz adres 410', async ({ request }) => {
  const r = await request.get('/rehber/arap-alfabesi', { maxRedirects: 0 });
  expect([301, 308]).toContain(r.status());
  expect(r.headers().location).toMatch(/\/alfabe$/);
  expect((await request.get('/arabic/index.php', { maxRedirects: 0 })).status()).toBe(410);
});
