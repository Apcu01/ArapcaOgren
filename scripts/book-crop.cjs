/* Kitap fotoğrafları 2/2: corners.json'daki köşelerle sayfayı düzleştirir, kenarları inceltir, gölgeyi açar, netleştirir.
   Köşe dosyasının yanındaki parmak dosyası varsa (book-corners.json için book-fingers.json, 2. kitabın book2-corners.json
   dosyası için book2-fingers.json) sayfayı tutan parmakları siler (çokgenler 1800 px genişlikteki çıktının pikselidir).
   node scripts/book-crop.cjs <ızgara klasörü> <corners.json> <çıktı klasörü> [a01,b02]
   Çıktı 1800 px genişlikte webp; ardından sayfa.json yazılıp npx tsx scripts/book.ts upload <kitap> <çıktı klasörü> ile yüklenir. */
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

// Kenar inceltme: kenarın iki ucunu normal yönünde ±R kaydırıp renk geçişinin en güçlü olduğu çizgiyi seç.
// keep: olduğu gibi bırakılacak kenarlar (t üst, r sağ, b alt, l sol), ör. fotoğrafın dışına taşan kenar
function refine(img, W, H, q, R, keep = '') {
  const px = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) return null; const i = (y * W + x) * 3; return [img[i], img[i + 1], img[i + 2]]; };
  const out = q.map((p) => p.slice());
  const lines = [];
  for (let s = 0; s < 4; s++) {
    const A = q[s], B = q[(s + 1) % 4];
    if (keep.includes('trbl'[s])) { lines.push([A, B]); continue; }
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

// Parmak silme: book-fingers.json'daki çokgenler (çıktı pikseli) biraz büyütülür, içi çevredeki sayfadan doldurulur
// (piramitle kaba doldurma, ardından düzgünleştirme) ve kenarda yumuşak geçişle eski görüntüye karışır
const GROW = 10, FEATHER = 10;
function pushPull(C, known, w, h) {
  const lv = [];
  let W0 = w, H0 = h, wt = Float32Array.from(known), col = C.map((a) => a.map((v, i) => v * wt[i]));
  lv.push({ w: W0, h: H0, wt, col });
  while (W0 > 1 || H0 > 1) {
    const w2 = Math.ceil(W0 / 2), h2 = Math.ceil(H0 / 2);
    const wt2 = new Float32Array(w2 * h2), col2 = [0, 1, 2].map(() => new Float32Array(w2 * h2));
    for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) {
      let sw = 0; const s = [0, 0, 0];
      for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
        const xx = 2 * x + dx, yy = 2 * y + dy;
        if (xx >= W0 || yy >= H0) continue;
        const j = yy * W0 + xx;
        sw += wt[j]; for (let c = 0; c < 3; c++) s[c] += col[c][j];
      }
      if (sw > 0) { const i = y * w2 + x, k = Math.min(1, sw) / sw; wt2[i] = Math.min(1, sw); for (let c = 0; c < 3; c++) col2[c][i] = s[c] * k; }
    }
    W0 = w2; H0 = h2; wt = wt2; col = col2;
    lv.push({ w: W0, h: H0, wt, col });
  }
  let F = lv[lv.length - 1].col.map((a, c) => a.map((v, i) => v / Math.max(1e-6, lv[lv.length - 1].wt[i])));
  for (let l = lv.length - 2; l >= 0; l--) {
    const { w: lw, h: lh, wt: lwt, col: lcol } = lv[l], { w: cw, h: ch } = lv[l + 1];
    const N = [0, 1, 2].map(() => new Float32Array(lw * lh));
    for (let y = 0; y < lh; y++) for (let x = 0; x < lw; x++) {
      const i = y * lw + x, a = 1 - lwt[i];
      if (a <= 0) { for (let c = 0; c < 3; c++) N[c][i] = lcol[c][i]; continue; }
      const sx = Math.min(cw - 1, Math.max(0, (x + 0.5) / 2 - 0.5)), sy = Math.min(ch - 1, Math.max(0, (y + 0.5) / 2 - 0.5));
      const x0 = Math.floor(sx), y0 = Math.floor(sy), x1 = Math.min(cw - 1, x0 + 1), y1 = Math.min(ch - 1, y0 + 1), fx = sx - x0, fy = sy - y0;
      for (let c = 0; c < 3; c++) {
        const f = F[c];
        const up = (f[y0 * cw + x0] * (1 - fx) + f[y0 * cw + x1] * fx) * (1 - fy) + (f[y1 * cw + x0] * (1 - fx) + f[y1 * cw + x1] * fx) * fy;
        N[c][i] = lcol[c][i] + a * up;
      }
    }
    F = N;
  }
  return F;
}
// Hücre: [x0, y0, x1, y1] dikdörtgeni ya da [[x, y], ...] çokgeni (ör. bir simgenin dış çizgisi)
function inCell(cell, X, Y) {
  if (!Array.isArray(cell[0])) return X >= cell[0] && X < cell[2] && Y >= cell[1] && Y < cell[3];
  let inside = false;
  for (let i = 0, j = cell.length - 1; i < cell.length; j = i++) {
    const [xi, yi] = cell[i], [xj, yj] = cell[j];
    if ((yi > Y) !== (yj > Y) && X < xi + (Y - yi) / (yj - yi) * (xj - xi)) inside = !inside;
  }
  return inside;
}
// entry: çokgen listesi ya da { polys, cells, grow, feather }. cells: hücre listesi; her biri yalnızca
// kendi içindeki sayfadan doldurulur (kalan yer ayrıca), böylece parmağın altındaki fotoğraf kenarı bulanıklaşmaz.
// grow/feather: çokgenin ne kadar büyütüleceği ve geçişin genişliği (parmak bir resme çok yakınsa küçültülür)
function removeFingers(buf, W, H, entry) {
  const polys = Array.isArray(entry) ? entry : entry.polys, cells = Array.isArray(entry) ? [] : entry.cells || [];
  const GR = entry.grow ?? GROW, FE = entry.feather ?? FEATHER;
  const PAD = GR + FE + 2, M = 60;
  const xs = polys.flat().map((p) => p[0]), ys = polys.flat().map((p) => p[1]);
  const rx0 = Math.max(0, Math.floor(Math.min(...xs) - PAD - M)), ry0 = Math.max(0, Math.floor(Math.min(...ys) - PAD - M));
  const rx1 = Math.min(W, Math.ceil(Math.max(...xs) + PAD + M)), ry1 = Math.min(H, Math.ceil(Math.max(...ys) + PAD + M));
  const w = rx1 - rx0, h = ry1 - ry0, n = w * h;
  // Çokgenlerin içi (tarama satırı)
  const d = new Float32Array(n).fill(1e9);
  for (const poly of polys) {
    const P = poly.map(([x, y]) => [x - rx0, y - ry0]);
    for (let y = 0; y < h; y++) {
      const yc = y + 0.5, cut = [];
      for (let i = 0; i < P.length; i++) {
        const [ax, ay] = P[i], [bx, by] = P[(i + 1) % P.length];
        if ((ay <= yc) !== (by <= yc)) cut.push(ax + (yc - ay) / (by - ay) * (bx - ax));
      }
      cut.sort((a, b) => a - b);
      for (let k = 0; k + 1 < cut.length; k += 2)
        for (let x = Math.max(0, Math.ceil(cut[k] - 0.5)); x <= Math.min(w - 1, Math.floor(cut[k + 1] - 0.5)); x++) d[y * w + x] = 0;
    }
  }
  // Çokgene uzaklık (iki geçişli yaklaşık uzaklık dönüşümü)
  const S2 = Math.SQRT2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; let v = d[i];
    if (x > 0) v = Math.min(v, d[i - 1] + 1);
    if (y > 0) { v = Math.min(v, d[i - w] + 1); if (x > 0) v = Math.min(v, d[i - w - 1] + S2); if (x < w - 1) v = Math.min(v, d[i - w + 1] + S2); }
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; let v = d[i];
    if (x < w - 1) v = Math.min(v, d[i + 1] + 1);
    if (y < h - 1) { v = Math.min(v, d[i + w] + 1); if (x < w - 1) v = Math.min(v, d[i + w + 1] + S2); if (x > 0) v = Math.min(v, d[i + w - 1] + S2); }
    d[i] = v;
  }
  const R = GR + FE;
  const C = [0, 1, 2].map(() => new Float32Array(n));
  // Bölge: 0 = kalan yer, k = k. hücre. Fotoğrafın dışında kalan saf beyaz pikseller (255) ne kaynak ne hedeftir.
  const region = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, o = ((y + ry0) * W + x + rx0) * 3;
    for (let c = 0; c < 3; c++) C[c][i] = buf[o + c];
    const k = cells.findIndex((cell) => inCell(cell, x + rx0 + 0.5, y + ry0 + 0.5));
    region[i] = C[0][i] === 255 && C[1][i] === 255 && C[2][i] === 255 ? 255 : k + 1;
  }
  for (let r = 0; r <= cells.length; r++) {
    const known = new Uint8Array(n), hole = [];
    let anyKnown = false;
    for (let i = 0; i < n; i++) {
      if (region[i] !== r) continue;
      if (d[i] > R) { known[i] = 1; anyKnown = true; } else hole.push(i);
    }
    if (!hole.length || !anyKnown) continue;
    const F = pushPull(C, known, w, h);
    // Düzgünleştirme: deliğin içi aynı bölgedeki komşularının ortalamasına yaklaşır (SOR)
    for (let it = 0; it < 300; it++) for (const i of hole) {
      const x = i % w, y = (i - x) / w;
      for (let c = 0; c < 3; c++) {
        const f = F[c]; let s = 0, k = 0;
        if (x > 0 && region[i - 1] === r) { s += f[i - 1]; k++; }
        if (x < w - 1 && region[i + 1] === r) { s += f[i + 1]; k++; }
        if (y > 0 && region[i - w] === r) { s += f[i - w]; k++; }
        if (y < h - 1 && region[i + w] === r) { s += f[i + w]; k++; }
        if (k) f[i] += 1.85 * (s / k - f[i]);
      }
    }
    for (const i of hole) {
      const x = i % w, y = (i - x) / w, t = d[i] <= GR ? 1 : 1 - (d[i] - GR) / FE, a = t * t * (3 - 2 * t);
      const o = ((y + ry0) * W + x + rx0) * 3;
      for (let c = 0; c < 3; c++) buf[o + c] = Math.max(0, Math.min(255, Math.round(buf[o + c] * (1 - a) + F[c][i] * a)));
    }
  }
}
// Her kitabın kendi parmak dosyası: adı köşe dosyasının adından (corners yerine fingers)
const fingersFile = path.join(path.dirname(cornersFile), path.basename(cornersFile).replace('corners', 'fingers'));
const fingers = fs.existsSync(fingersFile) ? JSON.parse(fs.readFileSync(fingersFile, 'utf8')) : {};

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const ids = Object.keys(corners).filter((k) => !only || only.split(',').includes(k));
  for (const id of ids) {
    const m = meta[id];
    // Çalışma görüntüsü: uzun kenar 3600 px
    const WK = 3600 / Math.max(m.W, m.H);
    let img = sharp(m.src).rotate();
    if (m.rot) img = img.rotate(m.rot); // yan çekilmiş fotoğraf (book-grid.cjs)
    const { data, info } = await img.resize(Math.round(m.W * WK), Math.round(m.H * WK)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width, H = info.height;
    const sc = W / m.pw;
    // 5. öğe: "nr" hiçbir kenar inceltilmez; "lt" gibi harfler yalnızca o kenarlar olduğu gibi kalır
    const flags = typeof corners[id][4] === 'string' ? corners[id][4] : '';
    const nr = flags === 'nr';
    let q = corners[id].slice(0, 4).map(([x, y]) => [x * sc, y * sc]);
    // Kenarı fotoğrafın kendisi olan sayfalarda köşe fotoğrafın dışına taşmasın (taşan yer beyaz şerit olarak kalıyordu)
    if (flags) q = q.map(([x, y]) => [Math.min(Math.max(x, 0), W - 1), Math.min(Math.max(y, 0), H - 1)]);
    // İnceltme küçük görüntüde (hız), sonra ölçeklenir
    const small = await sharp(data, { raw: { width: W, height: H, channels: 3 } }).resize(1200).blur(1.2).raw().toBuffer({ resolveWithObject: true });
    const ss = small.info.width / W;
    if (!nr) q = refine(small.data, small.info.width, small.info.height, q.map(([x, y]) => [x * ss, y * ss]), 24, flags).map(([x, y]) => [x / ss, y / ss]);
    // İnceltilen köşe fotoğrafın dışına çıktıysa çerçeveye çekilir (yoksa kesimin köşesinde beyaz üçgen kalıyordu)
    q = q.map(([x, y]) => [Math.min(Math.max(x, 0), W - 1), Math.min(Math.max(y, 0), H - 1)]);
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
    if (fingers[id]) removeFingers(base, OUT_W, OH, fingers[id]);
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
