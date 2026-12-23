import type { Metadata, Viewport } from 'next';
import './globals.css';
import './hiz.css';
import { AppProvider } from '@/components/AppProvider';
import NavProgress from '@/components/NavProgress';
import ServiceWorker from '@/components/ServiceWorker';
import { getAudioVersion } from '@/lib/audio';
import { AR_FONT_FLAG, arabic, sans } from '@/lib/fonts';
import { SETTINGS_COOKIE, THEME_COLOR } from '@/lib/settings';
import { SITE_DESC, SITE_NAME, siteOrigin } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: { default: `${SITE_NAME} | Arapça Öğren`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  keywords: ['Arapça öğren', 'Arapça dersleri', 'Arapça dilbilgisi', 'Arapça kelimeler', 'Arapça saatler', 'Arapça zamirler', 'Arap alfabesi'],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Arapça Öğren`,
    description: SITE_DESC,
    images: [{ url: '/og', width: 1200, height: 630, alt: SITE_NAME }]
  },
  twitter: { card: 'summary_large_image', title: `${SITE_NAME} | Arapça Öğren`, description: SITE_DESC, images: ['/og'] },
  appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
  // Arama motoru site doğrulamaları (Yandex Webmaster); dosya yöntemi için public/yandex_*.html de var
  verification: { yandex: 'fb151395a5b58fa8' }
};

// Tarayıcı çubuğu rengi cihazın temasına göre; kullanıcı ayarı seçtiyse sayfa açılınca istemci günceller
export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: THEME_COLOR.dark }, { media: '(prefers-color-scheme: light)', color: THEME_COLOR.light }]
};

// Sayfalar önceden hazırlanır ve en geç saatte bir yenilenir; yönetim panelindeki değişiklikler hemen yenilenir
export const revalidate = 3600;

// Görünüm ayarlarını (tema, yazı boyutu, okunuş, İngilizce) sayfa çizilmeden önce çerezden uygular: renk ya da düzen sıçraması olmaz
// Arapça yazı tipi bu tarayıcıda daha önce indirildiyse (önbellekte) çizimden önce etkinleştirilir: yazı tipi sıçraması olmaz
// Yenilenen ya da geri dönülen sayfada html'e tam sınıfı eklenir: ekran dışındaki bölümler de yerleşir, kaydırılan yer şaşmaz (hiz.css)
const LAYOUT_SCRIPT = `try{var d=document.documentElement.classList;if(performance.getEntriesByType('navigation')[0].type!=='navigate')d.add('tam');addEventListener('popstate',function(){d.add('tam')},true);addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href]'))d.remove('tam')},true)}catch(e){}`;
const SETTINGS_SCRIPT = `(function(){try{if(localStorage.getItem('${AR_FONT_FLAG}'))document.documentElement.classList.add('ar-font')}catch(e){}try{var m=document.cookie.match(/(?:^|; )${SETTINGS_COOKIE}=([^;]*)/);if(!m)return;var s=JSON.parse(decodeURIComponent(m[1]));var b=document.body;if(['dark','light','system'].indexOf(s.theme)>=0)document.documentElement.setAttribute('data-theme',s.theme);if(s.tl===false)b.classList.add('no-tl');if(s.en===false)b.classList.add('no-en');if(s.arSize===1||s.arSize===2)b.classList.add('ar-'+s.arSize);if(s.txtSize===1||s.txtSize===2)b.classList.add('txt-'+s.txtSize);if(s.motion===false)b.classList.add('no-motion')}catch(e){}})()`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Ses eşlemesinin yalnızca sürümü gömülür; eşlemenin kendisini tarayıcı bir kez indirip saklar
  const audioV = await getAudioVersion();
  return (
    <html lang="tr" data-theme="system" className={`${sans.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        {/* Ziyaretçi istatistikleri (stats.minefox.net) — çerezsiz; /admin sayfaları sayılmaz */}
        <script defer src="https://stats.minefox.net/script.js" data-site="4v8cc95jeg" data-exclude="/admin" />
      </head>
      <body className="bg-bg text-ink font-sans min-h-screen flex flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_SCRIPT + ';' + LAYOUT_SCRIPT }} />
        <a href="#app" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-acc focus:text-onacc">İçeriğe geç</a>
        <AppProvider audioV={audioV}>
          {children}
        </AppProvider>
        <NavProgress />
        <ServiceWorker />
      </body>
    </html>
  );
}
