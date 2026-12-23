import localFont from 'next/font/local';

/* Yazı tipleri depoda durur ve sitenin kendisinden sunulur: tarayıcı Google'a bağlanmaz. İkisi de değişken yazı tipi:
   tek dosya bütün kalınlıkları kapsar. Manrope'un yalnızca Türkçe ve okunuş harfleri (src/fonts/README.md), tek dosyada 23 KB:
   Google'ın paketi iki dosyaydı (latin + latin-ext, 40 KB) ve ikisi de stil dosyasından önce iniyordu; zayıf bağlantıda
   sayfanın ilk çizimini o kadar geciktiriyordu. */
export const sans = localFont({ src: '../fonts/manrope-tr.woff2', weight: '400 700', variable: '--font-manrope', display: 'swap' });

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
