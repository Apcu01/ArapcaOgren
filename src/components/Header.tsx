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
import { NAV_GROUPS, NAV_PROGRESS, NAV_SITE, activeGroup, activeHref, type NavGroup } from '@/lib/nav';

export const SITE = 'ArapcaOgren';

/**
 * Yenilikler noktası: en yeni yazı bu tarayıcıda görülmediyse true.
 * Siteye ilk kez gelen (ilerlemesi olmayan) ziyaretçi için o ana kadarki yazılar "görüldü" sayılır: nokta yalnızca sonradan eklenenlerde çıkar.
 * Kaydı olmayan ama siteyi zaten kullanan ziyaretçi (Yenilikler sayfası açılmadan önce gelmiş olanlar) noktayı görür.
 */
function useNewsDot(latest: number) {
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
  const [open, setOpen] = useState<'settings' | 'account' | 'menu' | NavGroup['id'] | null>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // composedPath tıklama anındaki yolu verir: tıklanan simge yeniden çizilip sayfadan kalksa bile (menü / çarpı) doğru çalışır
    const h = (e: MouseEvent) => { if (wrap.current && !e.composedPath().includes(wrap.current)) setOpen(null); };
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('click', h);
    document.addEventListener('keydown', k);
    return () => { document.removeEventListener('click', h); document.removeEventListener('keydown', k); };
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

  return (
    <header className="border-b border-line bg-head">
      <div ref={wrap} className="max-w-[1240px] mx-auto px-4 sm:px-6 py-[18px] flex gap-4 items-center justify-between">
        <Link prefetch={false} href="/" className="flex items-center gap-3 text-ink hover:text-ink">
          <Logo size={44} className="shrink-0" />
          <span className="font-bold text-lg tracking-tight max-[379px]:sr-only">{SITE}</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1 text-[15px] font-semibold" aria-label="Ana menü">
          {NAV_GROUPS.map((g) => (
            <div key={g.id} className="relative"
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(g.id); }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOpen((o) => (o === g.id ? null : o)); }}>
              <button type="button" aria-expanded={open === g.id} aria-controls={'menu-' + g.id}
                onClick={() => setOpen(open === g.id ? null : g.id)}
                className={`h-11 px-3.5 rounded-full inline-flex items-center gap-1.5 ${group === g.id || open === g.id ? 'bg-chip text-ink' : 'text-soft hover:text-ink'}`}>
                {g.title}
                {g.id === 'study' && mistakes.length > 0 && <span className="w-2 h-2 rounded-full bg-bad" aria-label={`${mistakes.length} hata`} />}
                <Raw html={I.down(15)} />
              </button>
              {open === g.id && (
                <div id={'menu-' + g.id} className="absolute left-0 top-full z-50 pt-2">
                  <div className="w-[340px] p-2 rounded-2xl bg-s4 border border-line3 shadow-2xl flex flex-col">
                    {g.links.map((l) => (
                      <Link key={l.href} prefetch={false} href={l.href} aria-current={l.href === active ? 'page' : undefined} onClick={() => setOpen(null)}
                        className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl ${l.href === active ? 'bg-s5' : 'hover:bg-s5'}`}>
                        <span className="flex flex-col min-w-0"><span className="text-[15px] font-semibold text-ink">{l.label}</span><span className="text-[13px] font-normal text-faint">{l.desc}</span></span>
                        {l.key === 'mistakes' && mistakes.length > 0 && <MistakeCount n={mistakes.length} />}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link prefetch={false} href={NAV_PROGRESS.href} aria-current={active === NAV_PROGRESS.href ? 'page' : undefined}
            className={`h-11 px-3.5 rounded-full inline-flex items-center ${group === 'progress' ? 'bg-chip text-ink' : 'text-soft hover:text-ink'}`}>{NAV_PROGRESS.label}</Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3 relative">
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-pill border border-track text-sm text-acct font-semibold" title="Art arda çalıştığın gün sayısı">
            <Raw html={I.flame()} /> {streak}<span className="hidden 2xl:inline"> gün</span>
          </div>
          {/* Telefonda yer dar: Yenilikler menünün içinde */}
          <Link prefetch={false} href="/yenilikler" aria-label={newsDot ? 'Yenilikler: yeni duyuru var' : 'Yenilikler'} title="Yenilikler" aria-current={path.startsWith('/yenilikler') ? 'page' : undefined}
            className="hidden sm:flex relative w-11 h-11 rounded-full bg-chip border border-line3 text-ink items-center justify-center hover:text-ink hover:border-lineh">
            <Raw html={I.sparkle(19)} />
            {newsDot && <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-acc border-2 border-head" aria-hidden="true" />}
          </Link>
          <button
            type="button"
            aria-label="Görünüm ayarları"
            aria-expanded={open === 'settings'}
            onClick={() => setOpen(open === 'settings' ? null : 'settings')}
            className="w-11 h-11 rounded-full bg-chip border border-line3 text-ink flex items-center justify-center hover:border-lineh"
            dangerouslySetInnerHTML={{ __html: I.gear() }}
          />
          {/* Oturum gelene kadar son üyenin adı gösterilir (sayfalar önceden hazırlandığı için oturum tarayıcıda yüklenir) */}
          {(user ?? (session === 'loading' ? hint : null)) ? (
            <button
              type="button"
              aria-label="Hesap menüsü"
              aria-expanded={open === 'account'}
              onClick={() => setOpen(open === 'account' ? null : 'account')}
              className="w-11 h-11 rounded-full bg-chip border border-line3 text-ink font-semibold text-[15px] hover:border-lineh"
            >
              {((user ?? hint)!.name.trim()[0] || 'A').toLocaleUpperCase('tr')}
            </button>
          ) : (
            <Link prefetch={false} href="/giris" aria-label="Giriş yap" className="h-11 w-11 sm:w-auto sm:px-4 justify-center rounded-full bg-chip border border-line3 text-ink text-sm font-semibold inline-flex items-center gap-2 hover:text-ink hover:border-lineh">
              <Raw html={I.user(17)} /> <span className="hidden sm:inline">Giriş yap</span>
            </Link>
          )}
          {/* Mobilde menü bağlantıları hamburger düğmesinin altında */}
          <button
            type="button"
            aria-label={open === 'menu' ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open === 'menu'}
            aria-controls="mobil-menu"
            onClick={() => setOpen(open === 'menu' ? null : 'menu')}
            className="lg:hidden relative w-11 h-11 rounded-full bg-chip border border-line3 text-ink flex items-center justify-center hover:border-lineh"
          >
            <Raw html={open === 'menu' ? I.x(18) : I.menu(20)} />
            {open !== 'menu' && (mistakes.length > 0 || newsDot) && <span className={`absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-head ${mistakes.length > 0 ? 'bg-bad' : 'bg-acc sm:hidden'}`} aria-hidden="true" />}
          </button>

          {open === 'menu' && (
            <div id="mobil-menu" className="lg:hidden absolute right-0 top-14 z-50 w-[calc(100vw-32px)] max-w-[380px] max-h-[calc(100dvh-96px)] overflow-y-auto p-2 rounded-2xl bg-s4 border border-line3 shadow-2xl">
              <nav aria-label="Ana menü" className="flex flex-col">
                <Link prefetch={false} href={NAV_PROGRESS.href} aria-current={active === NAV_PROGRESS.href ? 'page' : undefined}
                  className={`flex items-center gap-2.5 px-3 h-11 rounded-xl text-[15px] font-semibold ${active === NAV_PROGRESS.href ? 'bg-s5 text-ink' : 'text-soft hover:text-ink hover:bg-s5'}`}>
                  <Raw html={I.check(16)} /> {NAV_PROGRESS.label}
                </Link>
                {NAV_GROUPS.map((g) => (
                  <div key={g.id} className="mt-1 pt-2 border-t border-line">
                    <span className="block px-3 pb-1 text-xs font-bold tracking-[.12em] uppercase text-lab">{g.title}</span>
                    <div className="grid grid-cols-2 gap-0.5">
                      {g.links.map((l) => (
                        <Link key={l.href} prefetch={false} href={l.href} aria-current={l.href === active ? 'page' : undefined} onClick={() => setOpen(null)}
                          className={`flex items-center justify-between gap-2 px-3 min-h-10 py-1.5 rounded-xl text-[15px] font-semibold leading-tight ${l.href === active ? 'bg-s5 text-ink' : 'text-soft hover:text-ink hover:bg-s5'}`}>
                          {l.label}
                          {l.key === 'mistakes' && mistakes.length > 0 && <MistakeCount n={mistakes.length} />}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
              <div className="mt-1 pt-1 border-t border-line">
                <Link prefetch={false} href="/yenilikler" className="flex items-center gap-2 px-3 h-11 rounded-xl text-[15px] font-semibold text-soft hover:text-ink hover:bg-s5">
                  <Raw html={I.sparkle(16)} /> Yenilikler
                  {newsDot && <span className="ml-auto px-2 h-[22px] rounded-full bg-chip border border-chipln text-acct text-[11px] font-bold inline-flex items-center">Yeni</span>}
                </Link>
              </div>
              <div className="mt-1 px-4 h-12 border-t border-line flex items-center gap-2 text-sm text-acct font-semibold">
                <Raw html={I.flame()} /> {streak} gün seri
                {!user && <Link prefetch={false} href="/giris" className="ml-auto text-soft hover:text-ink">Giriş yap</Link>}
              </div>
              <InstallButton className="w-full flex items-center gap-3 px-4 h-12 rounded-xl border-t border-line text-[16px] font-semibold text-soft hover:text-ink hover:bg-s5" />
            </div>
          )}

          {open === 'settings' && (
            <div className="absolute right-0 top-14 z-50 w-[300px] max-w-[calc(100vw-32px)] max-h-[calc(100vh-96px)] overflow-y-auto p-5 rounded-2xl bg-s4 border border-line3 shadow-2xl">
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
            <div className="absolute right-0 top-14 z-50 w-[270px] p-2 rounded-2xl bg-s4 border border-line3 shadow-2xl">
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
    <footer className="border-t border-line bg-head mt-6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="flex flex-col gap-3 col-span-2 lg:col-span-1">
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
            {c.links.map((l) => <Link key={l.href} href={l.href} prefetch={false} className="self-start text-sm text-mute hover:text-ink">{l.label}</Link>)}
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
