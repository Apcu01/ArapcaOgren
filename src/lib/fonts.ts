import { Manrope } from 'next/font/google';
import localFont from 'next/font/local';

/* Yazı tipleri derlemede indirilir ve sitenin kendisinden sunulur: tarayıcı Google'a bağlanmaz,
   sayfa çizimi Google'ın stil dosyasını beklemez. İkisi de değişken yazı tipi: tek dosya bütün kalınlıkları kapsar.
   Manrope küçük (latin + latin-ext, Türkçe harfler latin-ext'te ~40 KB) ve her yazıda kullanılır: sayfayla önceden yüklenir. */
export const sans = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope', display: 'swap' });

/* Arapça yazı tipi: Noto Sans Arabic'in yalnızca Arapça harfleri (src/fonts/README.md), 42 KB. Google'ın paketi 166 KB'tı ve
   Arapça metindeki boşluk ve noktalama yüzünden Latin ve simge parçalarını da (~70 KB) indiriyordu. Sayfayla birlikte önceden yüklenince zayıf bağlantıda sayfa kodunu geciktiriyordu
   (ölçüm, yavaş 4G: düğmeler ~1,2 sn geç çalıştı). Bu yüzden önceden yüklenmez ve hemen etkin değildir:
   --font-ar-face tanımlıdır ama .ar yazıları onu html'de ar-font sınıfı varken kullanır. İlk ziyarette sınıfı
   AppProvider, sayfa kodu çalıştıktan ve yazı tipi indikten sonra ekler; sonraki ziyaretlerde (dosya önbellekte)
   kök düzendeki betik sayfa çizilmeden önce ekler. O zamana kadar cihazın Arapça yazı tipi görünür. */
export const arabic = localFont({
  src: '../fonts/noto-sans-arabic.woff2', weight: '400 700', variable: '--font-ar-face', display: 'swap', preload: false,
  // Latin harf ve noktalama bu dosyayı indirtmez, sıradaki yazı tipinden gelir
  declarations: [{ prop: 'unicode-range', value: 'U+0600-06FF, U+200C-200F, U+25CC, U+FDF2, U+FDFA-FDFB, U+FDFD' }]
});

/** Arapça yazı tipi bu tarayıcıda bir kez indirildi (önbellekte): sonraki açılışlarda hemen etkinleştirilir */
export const AR_FONT_FLAG = 'arblearn:arfont2';
