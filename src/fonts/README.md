`noto-sans-arabic.woff2`: Noto Sans Arabic (Google, SIL Open Font License 1.1, https://openfontlicense.org).
Yalnızca Arapça bloğu (U+0600-06FF), boşluk ve ﷲ ﷺ gibi birkaç birleşik işaret; kalınlık 400-700. 166 KB yerine 42 KB.

Yeniden üretmek için (kaynak: Google Fonts'un Arapça woff2 parçası):

    fonttools varLib.instancer noto.woff2 wght=400:700 -o lim.ttf
    fonttools subset lim.ttf --unicodes="U+0020,U+00A0,U+0600-06FF,U+200C-200F,U+25CC,U+FDF2,U+FDFA,U+FDFB,U+FDFD" --layout-features='*' --flavor=woff2 --output-file=noto-sans-arabic.woff2
