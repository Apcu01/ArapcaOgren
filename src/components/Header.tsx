'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useApp } from './AppProvider';
import { AR_SIZES, RATES, THEMES, TXT_SIZES } from '@/lib/settings';
import { OPEN_SHORTCUTS } from './Shortcuts';
import { I, Raw } from './icons';
import Logo from './Logo';
import { clearPageCache } from './ServiceWorker';
import { OPEN_OFFLINE } from './Offline';
import { InstallButton } from './InstallApp';
import { NEWS_SEEN_EVENT, NEWS_SEEN_KEY } from '@/lib/news-shared';
import { NAV_GROUPS, NAV_SITE, OWN_SEARCH, TABS, activeGroup, activeHref, type NavGroup } from '@/lib/nav';
import SearchBox from './SearchBox';

/** "Ben" sayfasındaki Görünüm ayarları düğmesi */
export const OPEN_SETTINGS = 'arb:settings';

export const SITE = 'ArapcaOgren';

/**
 * Yenilikler noktası: en yeni yazı bu tarayıcıda görülmediyse true.
 * Siteye ilk kez gelen (ilerlemesi olmayan) ziyaretçi için o ana kadarki yazılar "görüldü" sayılır: nokta yalnızca sonradan eklenenlerde çıkar.
 * Kaydı olmayan ama siteyi zaten kullanan ziyaretçi (Yenilikler sayfası açılmadan önce gelmiş olanlar) noktayı görür.
 */
export function useNewsDot(latest: number) {
  const { ready, session, state } = useApp();
  // null: henüz okunmadı, -1: bu tarayıcıda hiç kayıt yok
  const [seen, setSeen] = useState<number | null>(null);
  useEffect(() => {
    const read = () => { try { const v = localStorage.getItem(NEWS_SEEN_KEY); setSeen(v == null ? -1 : Number(v) || 0); } catch { setSeen(latest); } };
    read();
    window.addEventListener(NEWS_SEEN_EVENT, read);
    window.addEventListener('storage', read);
    return () => { window.removeEventListener(NEWS_SEEN_EVENT, read); window.removeEventListener('storage', read); };
  }, [latest]);
  const loaded = ready && session !== 'loading';
  const fresh = !state.days.length && !Object.keys(state.progress).length;
  useEffect(() => {
    if (seen !== -1 || !loaded || !latest || !fresh) return;
    try { localStorage.setItem(NEWS_SEEN_KEY, String(latest)); } catch { /* depolama kapalı */ }
    setSeen(latest);
  }, [seen, loaded, latest, fresh]);
  if (!latest || seen === null) return false;
  return seen === -1 ? loaded && !fresh : latest > seen;
}


/* Başlıktaki bağlantılar önceden indirilmez: logo her sayfada ana sayfayı (16 KB), menüyü açmak bütün bölümleri (~240 KB, 30 istek)
   indiriyordu; telefon bu sırada meşgul olduğu için menüden seçilen sayfa daha geç açılıyordu (ölçüldü). */
export default function Header({ news = 0 }: { news?: number }) {
  const { streak, settings, setSetting, user, mistakes, refreshSession, session, hint } = useApp();
  const path = usePathname() || '/';
  const router = useRouter();
  const active = activeHref(path);
  const group = activeGroup(path);
  const newsDot = useNewsDot(news) && !path.startsWith('/yenilikler');
  const [open, setOpen] = useState<'settings' | 'account' | NavGroup['id'] | null>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // composedPath tıklama anındaki yolu verir: tıklanan simge yeniden çizilip sayfadan kalksa bile doğru çalışır
    const h = (e: MouseEvent) => { if (wrap.current && !e.composedPath().includes(wrap.current)) setOpen(null); };
    // Esc ile kapanınca odak menüyü açan düğmeye döner
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { wrap.current?.querySelector<HTMLElement>('[aria-expanded="true"][data-menu]')?.focus(); setOpen(null); } };
    // Düğme başlığın dışında: aynı tıklama yukarıdaki dinleyiciye de gider ve menüyü kapatır; bu yüzden tıklamadan sonra açılır
    const show = () => setTimeout(() => { window.scrollTo({ top: 0 }); setOpen('settings'); wrap.current?.querySelector<HTMLElement>('[aria-label="Görünüm ayarları"]')?.focus(); });
    document.addEventListener('click', h);
    document.addEventListener('keydown', k);
    window.addEventListener(OPEN_SETTINGS, show);
    return () => { document.removeEventListener('click', h); document.removeEventListener('keydown', k); window.removeEventListener(OPEN_SETTINGS, show); };
  }, []);
  useEffect(() => setOpen(null), [path]);

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    clearPageCache();
    await refreshSession();
    setOpen(null);
    router.push('/');
    router.refresh();
  }

  const rows: ['harakat' | 'tl' | 'en', string, string][] = [
    ['harakat', 'Harekeleri göster', 'بَيْتٌ / بيت'],
    ['tl', 'Okunuşu göster', 'kitâbun'],
    ['en', 'İngilizce karşılıkları göster', 'a book']
  ];

  // Kendi arama kutusu olan sayfada üstteki kutu yoktur; giriş ve kayıtta da araya girmez
  const search = !OWN_SEARCH.includes(path) && !/^\/(giris|kayit)(\/|$)/.test(path);
  const icon = 'w-11 h-11 shrink-0 rounded-full bg-chip border border-line3 text-ink items-center justify-center hover:text-ink hover:border-lineh';

  return (
    <header className="border-b border-line bg-head">
      <div ref={wrap} className="relative max-w-[1240px] mx-auto px-4 sm:px-6 py-2 lg:py-3 flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-2">
        <Link prefetch={false} href="/" className="min-h-11 flex items-center gap-2.5 text-ink hover:text-ink">
          <Logo size={38} className="shrink-0" />
          <span className="font-bold text-[17px] lg:text-lg tracking-tight">{SITE}</span>
        </Link>
        <nav className="hidden lg:flex items-center text-[15px] font-semibold ml-1" aria-label="Ana menü">
          {NAV_GROUPS.map((g) => (
            <div key={g.id} className="relative"
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(g.id); }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOpen((o) => (o === g.id ? null : o)); }}>
              <button type="button" data-menu aria-expanded={open === g.id} aria-controls={'menu-' + g.id}
                onClick={() => setOpen(open === g.id ? null : g.id)}
                className={`h-11 px-2.5 xl:px-3 rounded-full inline-flex items-center gap-1 ${group === g.id || open === g.id ? 'bg-chip text-ink' : 'text-soft hover:text-ink'}`}>
                {g.title}
                {g.id === 'practice' && mistakes.length > 0 && <span className="w-2 h-2 rounded-full bg-bad" role="img" aria-label={`${mistakes.length} hata`} />}
                <Raw html={I.down(15)} />
              </button>
              {open === g.id && (
                <div id={'menu-' + g.id} className="absolute left-0 top-full z-50 pt-2">
                  <div className="w-[340px] p-2 rounded-2xl bg-s4 border border-line3 shadow-2xl flex flex-col">
                    {g.links.map((l) => (
                      <Link key={l.href} prefetch={false} href={l.href} aria-current={l.href === active ? 'page' : undefined} onClick={() => setOpen(null)}
                        className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl ${l.href === active ? 'bg-s5' : 'hover:bg-s5'}`}>
                        <span className="flex flex-col min-w-0"><span className="text-[15px] font-semibold text-ink">{l.label}</span><span className="text-[13px] font-normal text-mute2">{l.desc}</span></span>
                        {l.key === 'mistakes' && mistakes.length > 0 && <MistakeCount n={mistakes.length} />}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        {/* Telefonda ikinci satır, bilgisayarda menünün yanında */}
        {search ? <SearchBox className="max-lg:order-last basis-full lg:basis-0 lg:flex-1 min-w-0" /> : <span className="hidden lg:block flex-1" />}
        <div className="flex items-center gap-2 max-lg:ml-auto">
          <Link prefetch={false} href="/ilerleme" title="İlerlemem: art arda çalıştığın gün sayısı" aria-label={`İlerlemem, ${streak} gün seri`} aria-current={active === '/ilerleme' ? 'page' : undefined}
            className="hidden sm:flex lg:hidden xl:flex items-center gap-2 h-11 px-3.5 rounded-full bg-pill border border-track text-sm text-acct font-semibold hover:text-ink hover:border-lineh">
            <Raw html={I.flame()} /> {streak}
          </Link>
          {/* Telefonda yer dar: Yenilikler "Ben" sayfasında */}
          <Link prefetch={false} href="/yenilikler" aria-label={newsDot ? 'Yenilikler: yeni duyuru var' : 'Yenilikler'} title="Yenilikler" aria-current={path.startsWith('/yenilikler') ? 'page' : undefined}
            className={`hidden sm:flex lg:hidden xl:flex relative ${icon}`}>
            <Raw html={I.sparkle(19)} />
            {newsDot && <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-acc border-2 border-head" aria-hidden="true" />}
          </Link>
          <button type="button" data-menu aria-label="Görünüm ayarları" aria-expanded={open === 'settings'} onClick={() => setOpen(open === 'settings' ? null : 'settings')} className={`flex ${icon}`} dangerouslySetInnerHTML={{ __html: I.gear() }} />
          {/* Oturum gelene kadar son üyenin adı gösterilir (sayfalar önceden hazırlandığı için oturum tarayıcıda yüklenir) */}
          {(user ?? (session === 'loading' ? hint : null)) ? (
            <button type="button" data-menu aria-label="Hesap menüsü" aria-expanded={open === 'account'} onClick={() => setOpen(open === 'account' ? null : 'account')} className={`flex ${icon} font-semibold text-[15px]`}>
              {((user ?? hint)!.name.trim()[0] || 'A').toLocaleUpperCase('tr')}
            </button>
          ) : (
            <Link prefetch={false} href="/giris" className="h-11 px-2 sm:px-4 rounded-full sm:bg-chip sm:border sm:border-line3 max-sm:text-acct text-ink text-[15px] font-semibold inline-flex items-center whitespace-nowrap hover:text-ink hover:border-lineh">Giriş yap</Link>
          )}

          {open === 'settings' && (
            <div className="absolute right-4 sm:right-6 top-[62px] lg:top-[68px] z-50 w-[300px] max-w-[calc(100vw-32px)] max-h-[calc(100dvh-150px)] lg:max-h-[calc(100dvh-96px)] overflow-y-auto p-5 rounded-2xl bg-s4 border border-line3 shadow-2xl">
              <p className="text-xs font-bold tracking-[.1em] uppercase text-lab mb-3">Görünüm</p>
              <div className="pb-2">
                <span className="text-[15px] font-semibold text-ink">Tema</span>
                <div role="radiogroup" aria-label="Tema" className="mt-2 grid grid-cols-3 gap-1 p-1 rounded-xl bg-s2 border border-line3">
                  {THEMES.map(([t, l]) => (
                    <button key={t} type="button" role="radio" aria-checked={settings.theme === t} onClick={() => setSetting('theme', t)}
                      className={'h-9 rounded-lg text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 ' + (settings.theme === t ? 'bg-acc text-onacc' : 'text-soft hover:text-ink')}>
                      <Raw html={t === 'dark' ? I.moon(14) : t === 'light' ? I.sun(14) : I.monitor(14)} /> {l}
                    </button>
                  ))}
                </div>
              </div>
              {rows.map(([k, l, h]) => (
                <label key={k} className="flex items-center justify-between gap-3 py-2.5 cursor-pointer">
                  <span className="flex flex-col"><span className="text-[15px] font-semibold text-ink">{l}</span><span className="text-xs text-faint">{h}</span></span>
                  <input type="checkbox" checked={settings[k]} onChange={(e) => setSetting(k, e.target.checked)} className="w-5 h-5 accent-acc" />
                </label>
              ))}
              <div className="pt-3 pb-1">
                <span className="flex items-baseline justify-between gap-3"><span className="text-[15px] font-semibold text-ink">Arapça yazı boyutu</span><span lang="ar" dir="rtl" className="ar text-faint">عَرَبِيّ</span></span>
                <div role="radiogroup" aria-label="Arapça yazı boyutu" className="mt-2 grid grid-cols-3 gap-1 p-1 rounded-xl bg-s2 border border-line3">
                  {AR_SIZES.map((l, i) => (
                    <button key={l} type="button" role="radio" aria-checked={settings.arSize === i} onClick={() => setSetting('arSize', i)}
                      className={`h-9 rounded-lg text-[13px] font-semibold ${settings.arSize === i ? 'bg-acc text-onacc' : 'text-soft hover:text-ink'}`}>{l}</button>
                  ))}
                </div>
              </div>
              <div className="pt-3 pb-1">
                <span className="text-[15px] font-semibold text-ink">Sayfa yazı boyutu</span>
                <div role="radiogroup" aria-label="Sayfa yazı boyutu" className="mt-2 grid grid-cols-3 gap-1 p-1 rounded-xl bg-s2 border border-line3">
                  {TXT_SIZES.map((l, i) => (
                    <button key={l} type="button" role="radio" aria-checked={settings.txtSize === i} onClick={() => setSetting('txtSize', i)}
                      className={`h-9 rounded-lg text-[13px] font-semibold ${settings.txtSize === i ? 'bg-acc text-onacc' : 'text-soft hover:text-ink'}`}>{l}</button>
                  ))}
                </div>
              </div>
              <div className="pt-3 pb-1">
                <span className="flex flex-col"><span className="text-[15px] font-semibold text-ink">Ses hızı</span><span className="text-xs text-faint">Kelime sesleri ve sesli okuma</span></span>
                <div role="radiogroup" aria-label="Ses hızı" className="mt-2 grid grid-cols-3 gap-1 p-1 rounded-xl bg-s2 border border-line3">
                  {RATES.map(([r, l]) => (
                    <button key={r} type="button" role="radio" aria-checked={settings.rate === r} onClick={() => setSetting('rate', r)} title={r + 'x'}
                      className={`h-9 rounded-lg text-[13px] font-semibold ${settings.rate === r ? 'bg-acc text-onacc' : 'text-soft hover:text-ink'}`}>{l}</button>
                  ))}
                </div>
              </div>
              <label className="flex items-center justify-between gap-3 pt-4 pb-1 cursor-pointer">
                <span className="flex flex-col"><span className="text-[15px] font-semibold text-ink">Canlandırmaları azalt</span><span className="text-xs text-faint">Geçiş ve hareket efektleri kapanır</span></span>
                <input type="checkbox" checked={!settings.motion} onChange={(e) => setSetting('motion', !e.target.checked)} className="w-5 h-5 accent-acc" />
              </label>
              <button type="button" onClick={() => { setOpen(null); window.dispatchEvent(new Event(OPEN_SHORTCUTS)); }}
                className="mt-2 w-full h-10 rounded-xl border border-line3 bg-s2 text-soft text-sm font-semibold hover:border-lineh hover:text-ink inline-flex items-center justify-center gap-2">
                <Raw html={I.keyboard(16)} /> Klavye kısayolları <kbd className="px-1.5 rounded bg-s4 border border-line3 text-xs">?</kbd>
              </button>
              <p className="text-xs text-faint mt-3 leading-relaxed">
                {user ? 'İlerlemen hesabına kaydediliyor; her cihazdan devam edebilirsin.' : 'İlerlemen yalnızca bu tarayıcıda saklanır. Hesap açarsan her cihazdan devam edebilirsin.'}
              </p>
              <InstallButton className="mt-3 w-full h-10 rounded-xl bg-acc text-onacc text-sm font-bold inline-flex items-center justify-center gap-2" />
              <button type="button" onClick={() => { setOpen(null); window.dispatchEvent(new Event(OPEN_OFFLINE)); }} className="mt-3 w-full h-10 rounded-xl border border-line3 bg-s2 text-soft text-sm font-semibold hover:border-lineh hover:text-ink inline-flex items-center justify-center gap-2">
                <Raw html={I.download(16)} /> Çevrimdışı kullanım
              </button>
            </div>
          )}

          {open === 'account' && user && (
            <div className="absolute right-4 sm:right-6 top-[62px] lg:top-[68px] z-50 w-[270px] p-2 rounded-2xl bg-s4 border border-line3 shadow-2xl">
              <div className="px-3 py-3 border-b border-line mb-1">
                <p className="m-0 font-bold text-ink truncate">{user.name}</p>
                <p className="m-0 text-xs text-faint truncate">{user.email}</p>
              </div>
              <Link prefetch={false} href="/hesap" className="flex items-center gap-3 px-3 h-11 rounded-xl text-soft hover:text-ink hover:bg-s5"><Raw html={I.user(17)} /> Hesabım</Link>
              <Link prefetch={false} href="/ilerleme" className="flex items-center gap-3 px-3 h-11 rounded-xl text-soft hover:text-ink hover:bg-s5"><Raw html={I.check(17)} /> İlerlemem</Link>
              <Link prefetch={false} href="/listelerim" className="flex items-center gap-3 px-3 h-11 rounded-xl text-soft hover:text-ink hover:bg-s5"><Raw html={I.list(17)} /> Listelerim</Link>
              <Link prefetch={false} href="/siniflar" className="flex items-center gap-3 px-3 h-11 rounded-xl text-soft hover:text-ink hover:bg-s5"><Raw html={I.users(17)} /> Sınıflarım</Link>
              <Link prefetch={false} href="/lig" className="flex items-center gap-3 px-3 h-11 rounded-xl text-soft hover:text-ink hover:bg-s5"><Raw html={I.trophy(17)} /> Haftalık lig</Link>
              {user.role === 'admin' && (
                <Link prefetch={false} href="/admin" className="flex items-center gap-3 px-3 h-11 rounded-xl text-soft hover:text-ink hover:bg-s5"><Raw html={I.shield(17)} /> Yönetim paneli</Link>
              )}
              <button type="button" onClick={logout} className="w-full flex items-center gap-3 px-3 h-11 rounded-xl text-bad hover:bg-badbg text-left"><Raw html={I.logout(17)} /> Çıkış yap</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/** Telefonda ekranın altında duran dört sekme: gizli menünün yarısı kadar kişi menüyü açıyor, görünen sekmeler kullanılıyor */
export function Tabs({ news = 0 }: { news?: number }) {
  const { mistakes } = useApp();
  const path = usePathname() || '/';
  const group = activeGroup(path);
  const newsDot = useNewsDot(news) && !path.startsWith('/yenilikler');
  return (
    <nav aria-label="Bölümler" className="tabs lg:hidden no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 bg-head border-t border-line3 pb-[env(safe-area-inset-bottom)]">
      {TABS.map((t) => {
        const dot = t.id === 'practice' ? (mistakes.length ? `${mistakes.length} hata` : '') : t.id === 'me' && newsDot ? 'yeni duyuru var' : '';
        return (
          <Link key={t.id} prefetch={false} href={t.href} aria-current={path === t.href ? 'page' : group === t.id ? 'true' : undefined}
            className={`min-h-[58px] flex flex-col items-center justify-center gap-0.5 text-xs font-bold ${group === t.id ? 'text-acct' : 'text-mute hover:text-ink'}`}>
            <span className="relative"><Raw html={I[t.icon](22)} />{dot && <span className={`absolute -top-0.5 -right-1.5 w-2.5 h-2.5 rounded-full border-2 border-head ${t.id === 'practice' ? 'bg-bad' : 'bg-acc'}`} />}</span>
            {t.label}{dot && <span className="sr-only">, {dot}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

/** Alt bilgi sütunları: sitenin bütün bölümlerine kısa yol */
const FOOTER = [
  ...NAV_GROUPS.map((g) => ({ title: g.title, links: g.links })),
  { title: 'Site', links: NAV_SITE }
];

function MistakeCount({ n }: { n: number }) {
  return <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-badbg border border-badln text-bad text-[11px] font-bold inline-flex items-center justify-center" aria-label={`${n} hata`}>{n > 99 ? '99+' : n}</span>;
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-head mt-6 max-lg:pb-[calc(58px+env(safe-area-inset-bottom))]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 lg:grid-cols-[1.3fr_repeat(5,1fr)]">
        <div className="flex flex-col gap-3 col-span-2 sm:col-span-3 lg:col-span-1">
          <Link href="/" prefetch={false} className="self-start flex items-center gap-3 text-ink hover:text-ink">
            <Logo size={36} className="shrink-0" />
            <span className="font-bold text-lg tracking-tight">{SITE}</span>
          </Link>
          <p className="m-0 text-sm text-mute leading-relaxed max-w-[320px]">Konu anlatımı, alıştırmalar, sözlük ve kelime listeleriyle ücretsiz Arapça öğren.</p>
          <span lang="ar" className="font-ar text-[20px] text-soft">تَعَلَّمِ العَرَبِيَّةَ</span>
        </div>
        {FOOTER.map((c) => (
          <nav key={c.title} aria-label={c.title} className="flex flex-col gap-2.5">
            <span className="text-xs font-bold tracking-[.12em] uppercase text-lab">{c.title}</span>
            {c.links.map((l) => <Link key={l.href} href={l.href} prefetch={false} className="self-start min-h-6 text-sm text-mute hover:text-ink">{l.label}</Link>)}
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 text-sm text-faint flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>© {new Date().getFullYear()} {SITE}</span>
          <Link href="/gizlilik" prefetch={false} className="text-faint hover:text-ink">Gizlilik</Link>
          <Link href="/kullanim-kosullari" prefetch={false} className="text-faint hover:text-ink">Kullanım koşulları</Link>
        </div>
      </div>
    </footer>
  );
}
