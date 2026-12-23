import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { GONE, legacyTarget } from '@/lib/legacy-urls';
import { proxy } from '@/proxy';

describe('eski sitenin adresleri', () => {
  it('ders yazıları konusu tutan sayfaya gider', () => {
    expect(legacyTarget('/arapca-dersi-9-ism-i-fail-arapca-ogreniyorum.html')).toBe('/konu/ism-i-fail');
    expect(legacyTarget('/arapca-dersi-7-mazi-mechul-fiil-cekimi-arapca-ogreniyorum.html')).toBe('/konu/mechul');
    expect(legacyTarget('/arapca-dersi-8-muzari-fiil-arapca-ogreniyorum.html')).toBe('/konu/muzari-cekimi');
    expect(legacyTarget('/arapca-dersi-24-sulasi-mezid-fiiller-ifal-babi-arapca-ogreniyorum.html')).toBe('/konu/mezid-1');
    expect(legacyTarget('/arapca-dersleri-nahiv-dersleri-kanenin-haberi-ve-irabi.html')).toBe('/konu/kane');
    expect(legacyTarget('/arapca-nahiv-dersi-innenin-ismi-ve-irabi.html')).toBe('/konu/inne');
    expect(legacyTarget('/arapca-nahiv-dersi-ismin-mecrur-oldugu-yerler.html')).toBe('/konu/harfcer');
    expect(legacyTarget('/arapca-dil-bilgisi-mufret-musenna-ve-cemi.html')).toBe('/konu/cogullar');
    expect(legacyTarget('/arapca-hikaye-ve-turkce-tercume.html')).toBe('/okuma');
  });
  it('Arapça harfli ve konusu bulunamayan adresler', () => {
    expect(legacyTarget('/arap-alfabesi-%D8%A7%D9%84%D8%AD%D8%B1%D9%88%D9%81-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9.html')).toBe('/alfabe');
    expect(legacyTarget('/amerikalin-kizin-soyledigi-arapca-sarki.html')).toBe(GONE);
    expect(legacyTarget('/%ZZ.html')).toBe(GONE);
  });
  it('eski bölümler', () => {
    expect(legacyTarget('/etiket/arapca-sayilar')).toBe('/rehber/arapca-sayilar');
    expect(legacyTarget('/videolar')).toBe(GONE);
    expect(legacyTarget('/kolay-arapca')).toBe(GONE);
  });
  it('arama motoru doğrulama dosyaları yönlenmez', () => {
    expect(legacyTarget('/yandex_fb151395a5b58fa8.html')).toBeNull();
    expect(legacyTarget('/google1234abcd.html')).toBeNull();
  });
  it('güncel sayfalara dokunmaz', () => {
    for (const p of ['/', '/konu/mechul', '/kelime/nahnu', '/rehber/harekeler', '/okuma/ailem', '/alfabe', '/sitemap.xml']) expect(legacyTarget(p), p).toBeNull();
  });
  it('proxy 301 ile yönlendirir', () => {
    const res = proxy(new NextRequest('https://arapcaogren.com/arapca-dersi-9-ism-i-fail-arapca-ogreniyorum.html'));
    expect(res.status).toBe(301);
    expect(res.headers.get('location')).toBe('https://arapcaogren.com/konu/ism-i-fail');
  });
});

describe('kaldırılan adresler', () => {
  it('konusu tutmayan eski adres ve eski forum 410 döner, ana sayfaya yönlenmez', () => {
    for (const p of ['/arabic', '/arabic/index.php', '/videolar/arapca-sarki', '/sayfalar/gizlilik-politikasi', '/2016/05/yazi', '/eski-yazi.html'])
      expect(proxy(new NextRequest('https://arapcaogren.com' + p)).status, p).toBe(410);
    for (const p of ['/', '/alfabe', '/alistir']) expect(proxy(new NextRequest('https://arapcaogren.com' + p)).status, p).toBe(200);
  });
});

describe('proxy eşleyicisi', () => {
  it('eski bölümlerin hepsi matcher listesinde', async () => {
    const { config } = await import('@/proxy');
    const { LEGACY_SECTIONS } = await import('@/lib/legacy-urls');
    for (const s of LEGACY_SECTIONS) expect(config.matcher).toContain(`/${s}/:path*`);
  });
});
