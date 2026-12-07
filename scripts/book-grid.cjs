/* Kitap fotoğrafları 1/2: köşe işaretlemek için ızgaralı önizlemeler üretir (uzun kenar 1000 px, 50 px ızgara).
   node scripts/book-grid.cjs <çıktı klasörü> [c]   (kaynak klasörler aşağıdaki sets dizisinde; harf verilirse yalnızca o
   takımlar üretilir ve klasördeki meta.json'a eklenir)
   Sonra her önizlemede sayfanın dört köşesi (sol üst, sağ üst, sağ alt, sol alt) önizleme koordinatıyla corners.json'a yazılır.
   Kenarı çerçevenin dışında kalan köşe çerçeve dışına (ör. -10 ya da 1010) yazılır; sayfa çerçeveyi dolduruyorsa 5. öğe "nr" (inceltme yok).
   Yalnızca bazı kenarlar çerçevenin dışındaysa 5. öğe o kenarların harfleri olur (t üst, r sağ, b alt, l sol; ör. "lt"):
   o kenarlar olduğu gibi kalır, köşeler çerçeveye çekilir, diğer kenarlar inceltilir. */
const sharp = require(process.cwd() + '/node_modules/sharp');
const fs = require('fs'), path = require('path');
const [out, only] = process.argv.slice(2);
// [harf, klasör, ek döndürme açısı (sıra numarası, fotoğrafın eni ve boyu ile)]
const sets = [
  ['a', 'C:/Users/Administrator/Desktop/arapcakitap/Kitap1', () => 0],
  ['b', 'C:/Users/Administrator/Downloads/photosss', () => 0],
  // Eksik sayfalar ve 9-13. üniteler; c21-c53 yan çekilmiş (sayfanın üstü sağda)
  ['c', 'C:/Users/Administrator/Desktop/arapcakitap/Kitap1/part2/fotolar', (i) => (i >= 21 && i <= 53 ? 270 : 0)],
  // 2. kitap (köşeleri scripts/book2-corners.json); yan çekilenlerde (d67, d68, d73-d158) sayfanın üstü sağda.
  // Yeni fotoğraf klasörleri yeni harflerle (e, f, ...) eklenir
  ['d', 'C:/Users/Administrator/Desktop/arapcakitap/Kitap2', (i, w, h) => (w > h ? 270 : 0)]
];
(async () => {
  const metaFile = path.join(out, 'meta.json');
  const meta = only && fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, 'utf8')) : {};
  for (const [p, dir, rotOf] of sets) {
    if (only && !only.split(',').includes(p)) continue;
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).sort();
    for (let i = 0; i < files.length; i++) {
      const src = path.join(dir, files[i]);
      const m = await sharp(src).metadata();
      let W = m.orientation >= 5 ? m.height : m.width, H = m.orientation >= 5 ? m.width : m.height;
      const rot = rotOf(i, W, H);
      let img = sharp(src).rotate();
      if (rot) img = sharp(await img.toBuffer()).rotate(rot);
      const buf = await img.resize(1000, 1000, { fit: 'inside' }).toBuffer({ resolveWithObject: true });
      if (rot % 180) [W, H] = [H, W];
      const { width: w, height: h } = buf.info;
      let svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">`;
      for (let x = 0; x <= w; x += 50) svg += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${x % 100 ? '#0ff' : '#f0f'}" stroke-width="1" opacity=".55"/>` + (x % 100 ? '' : `<text x="${x + 2}" y="14" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${x}</text><text x="${x + 2}" y="${h / 2}" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${x}</text>`);
      for (let y = 0; y <= h; y += 50) svg += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${y % 100 ? '#0ff' : '#f0f'}" stroke-width="1" opacity=".55"/>` + (y % 100 ? '' : `<text x="2" y="${y - 2}" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${y}</text><text x="${w / 2}" y="${y - 2}" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${y}</text>`);
      svg += '</svg>';
      const id = p + String(i).padStart(2, '0');
      await sharp(buf.data).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 72 }).toFile(path.join(out, id + '.jpg'));
      meta[id] = { src, W, H, pw: w, ph: h, ...(rot ? { rot } : {}) };
    }
  }
  fs.writeFileSync(metaFile, JSON.stringify(meta, null, 1));
  console.log(Object.keys(meta).length);
})();
