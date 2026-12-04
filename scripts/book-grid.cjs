/* Kitap fotoğrafları 1/2: köşe işaretlemek için ızgaralı önizlemeler üretir (uzun kenar 1000 px, 50 px ızgara).
   node scripts/book-grid.cjs <çıktı klasörü>   (kaynak klasörler aşağıdaki sets dizisinde)
   Sonra her önizlemede sayfanın dört köşesi (sol üst, sağ üst, sağ alt, sol alt) önizleme koordinatıyla corners.json'a yazılır.
   Kenarı çerçevenin dışında kalan köşe çerçeve dışına (ör. -10 ya da 1010) yazılır; sayfa çerçeveyi dolduruyorsa 5. öğe "nr" (inceltme yok). */
const sharp = require(process.cwd() + '/node_modules/sharp');
const fs = require('fs'), path = require('path');
const out = process.argv[2];
const sets = [['a', 'C:/Users/Administrator/Desktop/arapcakitap/Kitap1'], ['b', 'C:/Users/Administrator/Downloads/photosss']];
(async () => {
  const meta = {};
  for (const [p, dir] of sets) {
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).sort();
    for (let i = 0; i < files.length; i++) {
      const src = path.join(dir, files[i]);
      const img = sharp(src).rotate();
      const buf = await img.resize(1000, 1000, { fit: 'inside' }).toBuffer({ resolveWithObject: true });
      const { width: w, height: h } = buf.info;
      let svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">`;
      for (let x = 0; x <= w; x += 50) svg += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${x % 100 ? '#0ff' : '#f0f'}" stroke-width="1" opacity=".55"/>` + (x % 100 ? '' : `<text x="${x + 2}" y="14" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${x}</text><text x="${x + 2}" y="${h / 2}" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${x}</text>`);
      for (let y = 0; y <= h; y += 50) svg += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${y % 100 ? '#0ff' : '#f0f'}" stroke-width="1" opacity=".55"/>` + (y % 100 ? '' : `<text x="2" y="${y - 2}" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${y}</text><text x="${w / 2}" y="${y - 2}" font-size="13" fill="#ff0" stroke="#000" stroke-width=".6">${y}</text>`);
      svg += '</svg>';
      const id = p + String(i).padStart(2, '0');
      await sharp(buf.data).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 72 }).toFile(path.join(out, id + '.jpg'));
      const m = await sharp(src).rotate().metadata();
      const W = m.orientation >= 5 ? m.height : m.width, H = m.orientation >= 5 ? m.width : m.height;
      meta[id] = { src, W, H, pw: w, ph: h };
    }
  }
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify(meta, null, 1));
  console.log(Object.keys(meta).length);
})();
