/* Kitap fotoğrafları 2/2: corners.json'daki köşelerle sayfayı düzleştirir, kenarları inceltir, gölgeyi açar, netleştirir.
   Köşe dosyasının yanındaki parmak dosyası varsa (book-corners.json için book-fingers.json, 2. kitabın book2-corners.json
   dosyası için book2-fingers.json) sayfayı tutan parmakları siler (çokgenler 1800 px genişlikteki çıktının pikselidir).
   Gölge dosyası da varsa (book-shadows.json, book2-shadows.json: ["b04", ...]) oradaki sayfalarda telefonun ya da elin büyük
   gölgesi temizlenir; koyu fotoğraf ve resim soldurabileceği için yalnızca büyük gölgeli sayfalar yazılır, diğerleri yumuşak yöntemle açılır.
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
// yumuşatılır ve her piksel zemini beyaza yaklaştıracak kadar açılır (en fazla 2.4 kat).
// sharp tek kanallı görüntüyü büyütünce üç kanal verir: extractChannel(0) olmadan kazanç haritası satır satır kayıyordu
// (eski sayfalardaki yatay çizgiler ve kalan gölge bundandı)
async function flatten(buf, W, H) {
  const SW = 240, SH = Math.round(H * SW / W);
  const { data: sm } = await sharp(buf, { raw: { width: W, height: H, channels: 3 } }).resize(SW, SH).raw().toBuffer({ resolveWithObject: true });
  let L = new Float32Array(SW * SH);
  for (let i = 0; i < SW * SH; i++) L[i] = Math.max(sm[i * 3], sm[i * 3 + 1], sm[i * 3 + 2]);
  const K = 20;
  const maxf = (src, horiz) => { const o = new Float32Array(SW * SH); for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) { let m = 0; for (let k = -K; k <= K; k++) { const xx = horiz ? x + k : x, yy = horiz ? y : y + k; if (xx < 0 || yy < 0 || xx >= SW || yy >= SH) continue; const v = src[yy * SW + xx]; if (v > m) m = v; } o[y * SW + x] = m; } return o; };
  L = maxf(maxf(L, true), false);
  const bgSmall = Buffer.from(Array.from(L, (v) => Math.max(1, Math.min(255, Math.round(v)))));
  const bg = await sharp(bgSmall, { raw: { width: SW, height: SH, channels: 1 } }).blur(9).resize(W, H, { kernel: 'cubic' }).extractChannel(0).raw().toBuffer();
  const o = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const g = Math.min(2.4, Math.max(1, 240 / bg[i]));
    for (let c = 0; c < 3; c++) o[i * 3 + c] = Math.min(255, Math.round(buf[i * 3 + c] * g));
  }
  return o;
}

// Gölge temizleme (book-shadows.json'daki sayfalar; flatten yerine): telefonun ya da elin keskin kenarlı büyük gölgesi
// flatten'ın geniş penceresiyle gitmiyordu. Aydınlatma yalnızca kâğıt olduğu belli yerlerden ölçülür (renksiz, yazı değil,
// düz, sayfanın büyük zemininin parçası); yazının, fotoğrafların ve renkli kutuların üstü çevredeki kâğıttan doldurulur
// (push-pull). Sayfa bu aydınlatmaya göre beyaza çekilir; açma siyah noktaya göre yapılır, gölgedeki yazı soluk griye dönmez.
async function deshadow(buf, W, H) {
  const SW = 600, SH = Math.round(H * SW / W), n = SW * SH;
  const { data: sm } = await sharp(buf, { raw: { width: W, height: H, channels: 3 } }).resize(SW, SH).blur(0.8).raw().toBuffer({ resolveWithObject: true });
  // Kâğıt rengi: renk farkı az (gölgede kâğıt biraz kızarır ya da maviler, bu yüzden sınır parlaklığa göre esner).
  // Renkli: fotoğraf, ten, renkli kutu; çevresinde (±20 px, çıktıda ±60 px) renkli çok olan açık yer de kâğıt sayılmaz.
  const L = new Float32Array(n), paperish = new Uint8Array(n), colored = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const r = sm[i * 3], g = sm[i * 3 + 1], b = sm[i * 3 + 2], mx = Math.max(r, g, b), ch = mx - Math.min(r, g, b);
    L[i] = mx;
    paperish[i] = ch < 10 + 0.06 * mx && (ch < 0.21 * mx || ch < 13) ? 1 : 0;
    colored[i] = !paperish[i] && mx > 60 && ch > 18 ? 1 : 0;
  }
  const R = 20, I = new Uint32Array((SW + 1) * (SH + 1));
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++)
    I[(y + 1) * (SW + 1) + x + 1] = colored[y * SW + x] + I[y * (SW + 1) + x + 1] + I[(y + 1) * (SW + 1) + x] - I[y * (SW + 1) + x];
  const busy = (x, y) => {
    const x0 = Math.max(0, x - R), y0 = Math.max(0, y - R), x1 = Math.min(SW, x + R + 1), y1 = Math.min(SH, y + R + 1);
    const s = I[y1 * (SW + 1) + x1] - I[y0 * (SW + 1) + x1] - I[y1 * (SW + 1) + x0] + I[y0 * (SW + 1) + x0];
    return s > 0.08 * (x1 - x0) * (y1 - y0);
  };
  // Kapama (önce en büyük, sonra en küçük, ±4 px burada, çıktıda ±12 px): yazı kalkar, gölgenin kenarı yerinde kalır
  const K = 4;
  const filt = (src, horiz, big, r = K) => {
    const o = new Float32Array(n);
    for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
      let m = big ? 0 : 255;
      for (let k = -r; k <= r; k++) {
        const xx = horiz ? x + k : x, yy = horiz ? y : y + k;
        if (xx < 0 || yy < 0 || xx >= SW || yy >= SH) continue;
        const v = src[yy * SW + xx]; if (big ? v > m : v < m) m = v;
      }
      o[y * SW + x] = m;
    }
    return o;
  };
  const D = filt(filt(filt(filt(L, true, true), false, true), true, false), false, false);
  const flat = new Uint8Array(n);
  for (let y = 1; y < SH - 1; y++) for (let x = 1; x < SW - 1; x++) {
    const i = y * SW + x;
    flat[i] = L[i] >= 0.86 * D[i] && Math.abs(D[i + 1] - D[i - 1]) + Math.abs(D[i + SW] - D[i - SW]) < 30 && D[i] > 30 ? 1 : 0;
  }
  const known = new Uint8Array(n);
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) { const i = y * SW + x; known[i] = paperish[i] && flat[i] && !busy(x, y) ? 1 : 0; }
  // Kâğıt, gölgede bile sayfanın açık kâğıdının üçte birinden koyu olmaz: daha koyu renksiz düz yer (siyah ceket, karanlık
  // fotoğraf) kâğıt sayılırsa orası gölge diye griye açılıyordu. Ölçü, kâğıt sayılan yerlerin en açık onda birinin sınırı.
  {
    const frac = 0.33;
    const h = new Uint32Array(256); let c = 0;
    for (let i = 0; i < n; i++) if (known[i]) { h[Math.min(255, Math.round(D[i]))]++; c++; }
    let acc = 0, lvl = 255;
    for (let v = 255; v >= 0; v--) { acc += h[v]; if (acc >= c * 0.1) { lvl = v; break; } }
    for (let i = 0; i < n; i++) if (known[i] && D[i] < frac * lvl) known[i] = 0;
  }
  // 4 komşulu bağlantılı parçalar (mask: 1 olan pikseller), parça kimliği ve boyları
  const stack = new Int32Array(n);
  const parts = (mask) => {
    const id = new Int32Array(n).fill(-1), sizes = [];
    for (let s0 = 0; s0 < n; s0++) {
      if (!mask[s0] || id[s0] >= 0) continue;
      const k = sizes.length; let top = 0, size = 0;
      stack[top++] = s0; id[s0] = k;
      while (top) {
        const i = stack[--top], x = i % SW; size++;
        for (const j of [x > 0 ? i - 1 : -1, x < SW - 1 ? i + 1 : -1, i - SW, i + SW])
          if (j >= 0 && j < n && mask[j] && id[j] < 0) { id[j] = k; stack[top++] = j; }
      }
      sizes.push(size);
    }
    return { id, sizes };
  };
  // Kâğıt sayfanın büyük, bağlantılı zeminidir: fotoğrafın içinde kalan açık renkli adacıklar (gömlek, duvar) atılır
  {
    const { id, sizes } = parts(known);
    const minSize = Math.min(Math.max(0, ...sizes), n * 0.015);
    for (let i = 0; i < n; i++) if (known[i] && sizes[id[i]] < minSize) known[i] = 0;
  }
  let cnt = 0;
  for (let i = 0; i < n; i++) cnt += known[i];
  // Kâğıt bulunamayan sayfa (tamamı fotoğraf ya da renkli) eski yöntemle açılır
  if (cnt < n * 0.05) return flatten(buf, W, H);
  const P = Float32Array.from(D, (v, i) => (known[i] ? v : 0));
  const [F] = pushPull([P, P, P], known, SW, SH);
  // Basılı hiçbir şey kâğıttan parlak olamaz: fotoğrafın parlak yeri (yüz, beyaz gömlek) orada ışığın en az o kadar
  // olduğunu gösterir. Büyük boşluklarda (fotoğraf, resim) aydınlatma bu yerel üst sınırın altına inmez; yoksa gölgeli
  // kâğıttan tahmin edilen ışık, gölgede olmayan yüzü bembeyaz yapıyordu. Yazının küçük boşluklarına dokunulmaz.
  {
    const { id, sizes } = parts(Uint8Array.from(known, (v) => 1 - v));
    // Üst sınır: kapamanın ±8 px (çıktıda ±24 px) en büyüğü, yumuşatılmış; yüzün yanındaki saç da aynı ışıkta sayılır
    const env = await sharp(Buffer.from(Array.from(filt(filt(D, true, true, 8), false, true, 8), (v) => Math.min(255, Math.round(v)))), { raw: { width: SW, height: SH, channels: 1 } })
      .blur(3).extractChannel(0).raw().toBuffer();
    for (let i = 0; i < n; i++) if (!known[i] && sizes[id[i]] >= 300 && F[i] < 0.97 * env[i]) F[i] = 0.97 * env[i];
  }
  // Siyah nokta: sayfanın en koyu yazısı (binde 5)
  const hist = new Uint32Array(256);
  for (let i = 0; i < n; i++) hist[Math.round(L[i])]++;
  let B = 0;
  for (let acc = 0; B < 255 && (acc += hist[B]) < n * 0.005; B++);
  B = Math.min(40, Math.max(8, B));
  if (process.env.DESHADOW_LOG) console.log('  kâğıt', (cnt / n * 100).toFixed(0) + '%', 'siyah', B);
  const T = 242, CAP = 4.5;
  const gs = Buffer.alloc(n);
  for (let i = 0; i < n; i++) gs[i] = Math.round(Math.min(CAP, Math.max(1, (T - B) / Math.max(F[i] - B, 1))) * 50);
  const G = await sharp(gs, { raw: { width: SW, height: SH, channels: 1 } }).blur(1.5).resize(W, H, { kernel: 'cubic' }).extractChannel(0).raw().toBuffer();
  const o = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const g = G[i] / 50; // kazanç 50 ile çarpılıp tek baytta taşınır (en çok 5.1)
    for (let c = 0; c < 3; c++) o[i * 3 + c] = Math.max(0, Math.min(255, Math.round(B + (buf[i * 3 + c] - B) * g)));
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
// Gölgesi temizlenecek sayfalar: köşe dosyasının yanındaki shadows dosyası (book-shadows.json), ["b04", "c12", ...]
const shadowsFile = path.join(path.dirname(cornersFile), path.basename(cornersFile).replace('corners', 'shadows'));
const shadows = fs.existsSync(shadowsFile) ? JSON.parse(fs.readFileSync(shadowsFile, 'utf8')) : [];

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
    const flat = shadows.includes(id) ? await deshadow(base, OUT_W, OH) : await flatten(base, OUT_W, OH);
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
