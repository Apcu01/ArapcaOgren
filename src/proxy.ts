import { NextResponse, type NextRequest } from 'next/server';
import { GONE, legacyTarget } from '@/lib/legacy-urls';

/* Başka bir siteden kullanıcı adına işlem yapılmasını (CSRF) önler.
   Oturum çerezi SameSite=Lax olduğu için başka alan adlarından gelen POST isteklerinde zaten gönderilmez; ancak aynı ana
   alan adının alt alan adları (ör. başka bir *.minefox.net sitesi) tarayıcıya göre "aynı site" sayılır ve çerez gider.
   Bu yüzden veri değiştiren API isteklerinde isteğin bu sitenin kendi sayfalarından geldiği ayrıca denetlenir.
   Tarayıcı dışı istemciler (sunucunun kendi zamanlayıcısı, dış cron, testler) bu başlıkları göndermez ve etkilenmez. */
const SAFE = new Set(['GET', 'HEAD', 'OPTIONS']);

const deny = () => NextResponse.json({ error: 'Bu istek yalnızca sitenin kendi sayfalarından gönderilebilir.' }, { status: 403 });

/* Alan adının önceki sahibinin WordPress ve forum adresleri (2014-2019): 404 yerine 410 "kalıcı olarak kaldırıldı" döner,
   Google bunları dizinden daha hızlı siler ve tekrar tekrar taramaz. Bu sitede bu adreslerle çakışan sayfa yok. */
const OLD = /^\/(feed|comments\/feed|xmlrpc\.php|wp-[^/]*(\/.*)?|(category|tag|author)\/.*|\d{4}\/.*|arabic(\/.*)?)\/?$/;
const GONE_PAGE = '<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Bu sayfa kaldırıldı</title>'
  + '<body style="font:18px/1.6 system-ui;max-width:34em;margin:12vh auto;padding:0 20px"><h1>Bu sayfa kaldırıldı</h1><p>Aradığın adres bu alan adının eski sitesine aitti. ArapcaOgren ücretsiz Arapça dersleri sunar: <a href="/">derslere göz at</a> ya da <a href="/kelime-bul">bir kelime ara</a>.</p>';
const gone = () => new NextResponse(GONE_PAGE, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } });

export function proxy(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith('/api/')) {
    // Önceki sitenin ders yazıları ve bölümleri: konusu tutan güncel sayfaya kalıcı yönlenir
    const legacy = legacyTarget(req.nextUrl.pathname);
    if (legacy && legacy !== GONE) return NextResponse.redirect(new URL(legacy, req.nextUrl.origin), 301);
    return legacy || OLD.test(req.nextUrl.pathname) ? gone() : NextResponse.next();
  }
  if (SAFE.has(req.method)) return NextResponse.next();
  // Güncel tarayıcılar isteğin nereden geldiğini bu başlıkla bildirir; sayfadaki betik değiştiremez
  const site = req.headers.get('sec-fetch-site');
  if (site) return site === 'same-origin' || site === 'none' ? NextResponse.next() : deny();
  // Bu başlığı göndermeyen eski tarayıcılar: Origin başka bir adresi gösteriyorsa reddet
  const origin = req.headers.get('origin');
  if (origin) {
    let host = '';
    try { host = new URL(origin).host; } catch { /* "null" ya da bozuk değer */ }
    const own = [req.headers.get('host'), req.headers.get('x-forwarded-host')].filter(Boolean);
    if (!host || !own.includes(host)) return deny();
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/api/:path*', '/feed', '/comments/feed', '/xmlrpc.php', '/(wp-.*)', '/category/:path*', '/tag/:path*', '/author/:path*', '/(\\d{4})/:path*', '/arabic', '/arabic/:path*', '/([^/]+\\.html)',
    // Önceki sitenin bölümleri (LEGACY_SECTIONS ile aynı; matcher sabit yazılmak zorunda)
    '/etiket/:path*', '/kategori/:path*', '/videolar/:path*', '/dersler/:path*', '/dokumanlar/:path*', '/resimler/:path*', '/sayfalar/:path*', '/kolay-arapca/:path*', '/pratik-arapca-2/:path*', '/component/:path*']
};
