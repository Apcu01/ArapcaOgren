/* Kitap fotoğrafları 2/2: corners.json'daki köşelerle sayfayı düzleştirir, kenarları inceltir, gölgeyi açar, netleştirir.
   node scripts/book-crop.cjs <ızgara klasörü> <corners.json> <çıktı klasörü> [a01,b02]
   Çıktı 1800 px genişlikte webp; ardından sayfa.json yazılıp npx tsx scripts/book.ts upload <çıktı klasörü> ile yüklenir. */
// Sayfa düzeltme: kaba köşeler -> kenar inceltme -> perspektif düzeltme -> iyileştirme
const sharp = require(process.cwd() + '/node_modules/sharp');
const fs = require('fs'), path = require('path');
const [gridDir, cornersFile, outDir, only] = process.argv.slice(2);
const meta = JSON.parse(fs.readFileSync(path.join(gridDir, 'meta.json'), 'utf8'));
const corners = JSON.parse(fs.readFileSync(cornersFile, 'utf8'));
const OUT_W = 1800;

// 8 parametreli homografi: birim kare (u,v) -> kaynak dörtgen
function homography(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + h * y3, f = y0;
  return (u, v) => { const w = g * u + h * v + 1; return [(a * u + b * v + c) / w, (d * u + e * v + f) / w]; };
}

// Kenar inceltme: kenarın iki ucunu normal yönünde ±R kaydırıp renk geçişinin en güçlü olduğu çizgiyi seç
function refine(img, W, H, q, R) {
  const px = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) return null; const i = (y * W + x) * 3; return [img[i], img[i + 1], img[i + 2]]; };
  const out = q.map((p) => p.slice());
  const lines = [];
  for (let s = 0; s < 4; s++) {
    const A = q[s], B = q[(s + 1) % 4];
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const nx = -(B[1] - A[1]) / L, ny = (B[0] - A[0]) / L;
    let best = { score: -1, d1: 0, d2: 0 };
    for (let d1 = -R; d1 <= R; d1 += 2) for (let d2 = -R; d2 <= R; d2 += 2) {
      let sum = 0, n = 0;
      for (let t = 0.12; t <= 0.88; t += 0.01) {
        const d = d1 + (d2 - d1) * t;
        const x = A[0] + (B[0] - A[0]) * t + nx * d, y = A[1] + (B[1] - A[1]) * t + ny * d;
        const p = px(x + nx * 3, y + ny * 3), m = px(x - nx * 3, y - ny * 3);
        if (!p || !m) continue;
        sum += Math.abs(p[0] - m[0]) + Math.abs(p[1] - m[1]) + Math.abs(p[2] - m[2]); n++;
      }
      if (n < 30) continue;
      const sc = sum / n - 0.02 * (Math.abs(d1) + Math.abs(d2));
      if (sc > best.score) best = { score: sc, d1, d2 };
    }
    if (best.score < 0) { lines.push(null); continue; }
    lines.push([[A[0] + nx * best.d1, A[1] + ny * best.d1], [B[0] + nx * best.d2, B[1] + ny * best.d2]]);
  }
  const inter = (l1, l2) => {
    const [[x1, y1], [x2, y2]] = l1, [[x3, y3], [x4, y4]] = l2;
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  };
  for (let i = 0; i < 4; i++) {
    const prev = lines[(i + 3) % 4], cur = lines[i];
    if (prev && cur) out[i] = inter(prev, cur);
  }
  return out;
}

// Aydınlatma dengeleme: küçük görüntüde parlaklığın yerel en yüksek değeri (sayfa zemini) bulunur,
// yumuşatılır ve her piksel zemini beyaza yaklaştıracak kadar açılır (en fazla 1.9 kat)
async function flatten(buf, W, H) {
  const SW = 240, SH = Math.round(H * SW / W);
  const { data: sm } = await sharp(buf, { raw: { width: W, height: H, channels: 3 } }).resize(SW, SH).raw().toBuffer({ resolveWithObject: true });
  let L = new Float32Array(SW * SH);
  for (let i = 0; i < SW * SH; i++) L[i] = Math.max(sm[i * 3], sm[i * 3 + 1], sm[i * 3 + 2]);
  const K = 20;
  const maxf = (src, horiz) => { const o = new Float32Array(SW * SH); for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) { let m = 0; for (let k = -K; k <= K; k++) { const xx = horiz ? x + k : x, yy = horiz ? y : y + k; if (xx < 0 || yy < 0 || xx >= SW || yy >= SH) continue; const v = src[yy * SW + xx]; if (v > m) m = v; } o[y * SW + x] = m; } return o; };
  L = maxf(maxf(L, true), false);
  const bgSmall = Buffer.from(Array.from(L, (v) => Math.max(1, Math.min(255, Math.round(v)))));
  const bg = await sharp(bgSmall, { raw: { width: SW, height: SH, channels: 1 } }).blur(9).resize(W, H, { kernel: 'cubic' }).raw().toBuffer();
  const o = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const g = Math.min(2.4, Math.max(1, 240 / bg[i]));
    for (let c = 0; c < 3; c++) o[i * 3 + c] = Math.min(255, Math.round(buf[i * 3 + c] * g));
  }
  return o;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const ids = Object.keys(corners).filter((k) => !only || only.split(',').includes(k));
  for (const id of ids) {
    const m = meta[id];
    // Çalışma görüntüsü: uzun kenar 3600 px
    const WK = 3600 / Math.max(m.W, m.H);
    const { data, info } = await sharp(m.src).rotate().resize(Math.round(m.W * WK), Math.round(m.H * WK)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width, H = info.height;
    const sc = W / m.pw;
    const nr = corners[id][4] === "nr";
    let q = corners[id].slice(0, 4).map(([x, y]) => [x * sc, y * sc]);
    // İnceltme küçük görüntüde (hız), sonra ölçeklenir
    const small = await sharp(data, { raw: { width: W, height: H, channels: 3 } }).resize(1200).blur(1.2).raw().toBuffer({ resolveWithObject: true });
    const ss = small.info.width / W;
    if (!nr) q = refine(small.data, small.info.width, small.info.height, q.map(([x, y]) => [x * ss, y * ss]), 24).map(([x, y]) => [x / ss, y / ss]);
    const top = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), bot = Math.hypot(q[2][0] - q[3][0], q[2][1] - q[3][1]);
    const lef = Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]), rig = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]);
    const ow = Math.round(Math.max(top, bot)), oh = Math.round(Math.max(lef, rig));
    const Hm = homography(q);
    const out = Buffer.alloc(ow * oh * 3, 255);
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
      const [sx, sy] = Hm((x + 0.5) / ow, (y + 0.5) / oh);
      const x0 = Math.floor(sx - 0.5), y0 = Math.floor(sy - 0.5);
      if (x0 < 0 || y0 < 0 || x0 >= W - 1 || y0 >= H - 1) continue;
      const fx = sx - 0.5 - x0, fy = sy - 0.5 - y0, o = (y * ow + x) * 3;
      for (let c = 0; c < 3; c++) {
        const i00 = (y0 * W + x0) * 3 + c;
        out[o + c] = Math.round(data[i00] * (1 - fx) * (1 - fy) + data[i00 + 3] * fx * (1 - fy) + data[i00 + W * 3] * (1 - fx) * fy + data[i00 + W * 3 + 3] * fx * fy);
      }
    }
    const OH = Math.round(OUT_W * oh / ow);
    const base = await sharp(out, { raw: { width: ow, height: oh, channels: 3 } }).resize(OUT_W, OH, { kernel: 'lanczos3' }).raw().toBuffer();
    const flat = await flatten(base, OUT_W, OH);
    await sharp(flat, { raw: { width: OUT_W, height: OH, channels: 3 } })
      .normalise({ lower: 1, upper: 99.5 })
      .modulate({ saturation: 1.08 })
      .sharpen({ sigma: 1.1, m1: 0.6, m2: 2.2 })
      .webp({ quality: 82 })
      .toFile(path.join(outDir, id + '.webp'));
    fs.writeFileSync(path.join(outDir, id + '.quad.json'), JSON.stringify(q.map(([x, y]) => [Math.round(x / sc), Math.round(y / sc)])));
    console.log(id, ow + 'x' + oh, '->', JSON.stringify(q.map(([x, y]) => [Math.round(x / sc), Math.round(y / sc)])));
  }
})();
