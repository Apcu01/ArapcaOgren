`noto-sans-arabic.woff2`: Noto Sans Arabic (Google, SIL Open Font License 1.1, https://openfontlicense.org).
Yalnızca Arapça bloğu (U+0600-06FF), boşluk ve ﷲ ﷺ gibi birkaç birleşik işaret; kalınlık 400-700. 166 KB yerine 42 KB.

Yeniden üretmek için (kaynak: Google Fonts'un Arapça woff2 parçası):

    fonttools varLib.instancer noto.woff2 wght=400:700 -o lim.ttf
    fonttools subset lim.ttf --unicodes="U+0020,U+00A0,U+0600-06FF,U+200C-200F,U+25CC,U+FDF2,U+FDFA,U+FDFB,U+FDFD" --layout-features='*' --flavor=woff2 --output-file=noto-sans-arabic.woff2

`manrope-tr.woff2`: Manrope (Google, SIL Open Font License 1.1). Temel Latin, Latin-1, Türkçe harfler, okunuşlarda geçen
ā ī ū ḥ ṣ ṭ ḍ ẓ ʿ ʾ ve sitedeki noktalama ile oklar; kalınlık 400-700. İki dosyada 40 KB yerine tek dosyada 23 KB.

Yeniden üretmek için (kaynak: github.com/google/fonts, ofl/manrope/Manrope[wght].ttf):

    fonttools varLib.instancer Manrope.ttf wght=400:700 -o lim.ttf
    fonttools subset lim.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+011E-011F,U+0130-0131,U+015E-015F,U+0100-0101,U+012A-012B,U+016A-016B,U+0160-0161,U+0120-0121,U+02BB-02BF,U+1E0C-1E0D,U+1E24-1E25,U+1E62-1E63,U+1E6C-1E6D,U+1E92-1E93,U+2009,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2039-203A,U+20AC,U+20BA,U+2190-2194,U+2212,U+221E,U+FFFD" --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum,lnum,pnum' --flavor=woff2 --output-file=manrope-tr.woff2
