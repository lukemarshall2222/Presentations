// Pure maths for Similar Enough: kernels, a small SMO solver, contours, and every number the scenes show.
// Plain JS so it can be checked from Node (node tools/check.mjs) and imported by the scenes. Asserts stop the build.
const assert = (c, m) => { if (!c) throw new Error('svm check failed: ' + m); };
const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
export const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);

// ---------------------------------------------------------------- kernels
export const kLin = (a, b) => dot(a, b);
export const kPoly = q => (a, b) => (dot(a, b) + 1) ** q;
export const kGauss = s2 => (a, b) => Math.exp(-((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) / (2 * s2));
export const kSig = (a, b) => Math.tanh(2 * dot(a, b) + 1);
export const gram = (X, k) => X.map(a => X.map(b => k(a, b)));

// ---------------------------------------------------------------- a small, deterministic SMO (soft margin, box C)
export function smo(X, r, k, C, {tol = 1e-5, maxIter = 20000} = {}) {
  const N = X.length, K = gram(X, k), a = new Array(N).fill(0);
  let b = 0, it = 0;
  const f = i => a.reduce((s, ai, t) => s + ai * r[t] * K[t][i], 0) + b;
  const viol = i => { const E = f(i) - r[i]; return (r[i] * E < -tol && a[i] < C - 1e-12) || (r[i] * E > tol && a[i] > 1e-12); };
  let quiet = 0;
  while (quiet < 3 && it < maxIter) {
    let changed = 0;
    for (let i = 0; i < N; i++) {
      if (!viol(i)) continue;
      const Ei = f(i) - r[i];
      // second index: the largest |Ei - Ej|, then the rest in order
      const order = [...Array(N).keys()].filter(j => j !== i).sort((p, q) => Math.abs(Ei - (f(q) - r[q])) - Math.abs(Ei - (f(p) - r[p])));
      for (const j of order) {
        it++;
        const Ej = f(j) - r[j];
        const ai = a[i], aj = a[j];
        const L = r[i] !== r[j] ? Math.max(0, aj - ai) : Math.max(0, ai + aj - C);
        const H = r[i] !== r[j] ? Math.min(C, C + aj - ai) : Math.min(C, ai + aj);
        if (H - L < 1e-12) continue;
        const eta = 2 * K[i][j] - K[i][i] - K[j][j];
        if (eta >= -1e-12) continue;
        let nj = aj - (r[j] * (Ei - Ej)) / eta;
        nj = Math.min(H, Math.max(L, nj));
        if (Math.abs(nj - aj) < 1e-10) continue;
        const ni = ai + r[i] * r[j] * (aj - nj);
        const b1 = b - Ei - r[i] * (ni - ai) * K[i][i] - r[j] * (nj - aj) * K[i][j];
        const b2 = b - Ej - r[i] * (ni - ai) * K[i][j] - r[j] * (nj - aj) * K[j][j];
        a[i] = ni; a[j] = nj;
        b = ni > 1e-9 && ni < C - 1e-9 ? b1 : nj > 1e-9 && nj < C - 1e-9 ? b2 : (b1 + b2) / 2;
        changed++;
        break;
      }
    }
    quiet = changed ? 0 : quiet + 1;
  }
  // bias: average over the free support vectors
  const free = a.map((v, i) => i).filter(i => a[i] > 1e-6 && a[i] < C - 1e-6);
  if (free.length) b = free.reduce((s, i) => s + r[i] - a.reduce((u, at, t) => u + at * r[t] * K[t][i], 0), 0) / free.length;
  const g = x => a.reduce((s, at, t) => s + at * r[t] * k(X[t], x), 0) + b;
  // KKT, approximately
  assert(Math.abs(a.reduce((s, at, t) => s + at * r[t], 0)) < 1e-6, 'sum alpha r = 0');
  X.forEach((x, i) => {
    const m = r[i] * g(x);
    if (a[i] < 1e-6) assert(m > 1 - 2e-3, `kkt a=0 at ${i}: ${m}`);
    else if (a[i] > C - 1e-6) assert(m < 1 + 2e-3, `kkt a=C at ${i}: ${m}`);
    else assert(Math.abs(m - 1) < 2e-3, `kkt free at ${i}: ${m}`);
  });
  return {a, b, g, sv: a.map((v, i) => i).filter(i => a[i] > 1e-6)};
}

// ---------------------------------------------------------------- contours (marching squares, chained into polylines)
export function contour(g, [x0, x1, y0, y1], n, level = 0) {
  const ny = Math.round(n * (y1 - y0) / (x1 - x0));
  const dx = (x1 - x0) / n, dy = (y1 - y0) / ny;
  const V = [];
  for (let j = 0; j <= ny; j++) { V.push([]); for (let i = 0; i <= n; i++) V[j].push(g([x0 + i * dx, y0 + j * dy]) - level); }
  const segs = [];
  const P = (i, j) => [x0 + i * dx, y0 + j * dy];
  const it = (pa, va, pb, vb) => { const t = va / (va - vb); return [pa[0] + t * (pb[0] - pa[0]), pa[1] + t * (pb[1] - pa[1])]; };
  for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++) {
    const c = [[P(i, j), V[j][i]], [P(i + 1, j), V[j][i + 1]], [P(i + 1, j + 1), V[j + 1][i + 1]], [P(i, j + 1), V[j + 1][i]]];
    const pts = [];
    for (let e = 0; e < 4; e++) { const [pa, va] = c[e], [pb, vb] = c[(e + 1) % 4]; if ((va > 0) !== (vb > 0)) pts.push(it(pa, va, pb, vb)); }
    if (pts.length === 2) segs.push([pts[0], pts[1]]);
    else if (pts.length === 4) { segs.push([pts[0], pts[1]]); segs.push([pts[2], pts[3]]); }
  }
  // chain
  const key = p => `${p[0].toFixed(6)},${p[1].toFixed(6)}`;
  const adj = new Map();
  segs.forEach((s, k) => { for (const e of [0, 1]) { const q = key(s[e]); if (!adj.has(q)) adj.set(q, []); adj.get(q).push([k, e]); } });
  const used = new Array(segs.length).fill(false), lines = [];
  for (let s0 = 0; s0 < segs.length; s0++) {
    if (used[s0]) continue;
    used[s0] = true;
    const line = [segs[s0][0], segs[s0][1]];
    for (const dir of [1, 0]) {
      let end = dir ? line[line.length - 1] : line[0];
      for (;;) {
        const nb = (adj.get(key(end)) || []).find(([k]) => !used[k]);
        if (!nb) break;
        used[nb[0]] = true;
        const nxt = segs[nb[0]][1 - nb[1]];
        if (dir) line.push(nxt); else line.unshift(nxt);
        end = nxt;
      }
    }
    lines.push(line);
  }
  return lines;
}
/** Row runs of cells where pred(g) holds: [[x, y, w, h]] in units, for clip paths and band fills. */
export function runs(g, [x0, x1, y0, y1], n, pred) {
  const ny = Math.round(n * (y1 - y0) / (x1 - x0)), dx = (x1 - x0) / n, dy = (y1 - y0) / ny, out = [];
  for (let j = 0; j < ny; j++) {
    let st = -1;
    for (let i = 0; i <= n; i++) {
      const ok = i < n && pred(g([x0 + (i + 0.5) * dx, y0 + (j + 0.5) * dy]));
      if (ok && st < 0) st = i;
      if (!ok && st >= 0) { out.push([x0 + st * dx, y0 + j * dy, (i - st) * dx, dy]); st = -1; }
    }
  }
  return out;
}

// ---------------------------------------------------------------- 3x3 symmetric eigenvalues (Jacobi)
export function eigSym(A0) {
  const A = A0.map(r => [...r]), n = A.length;
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p][q] ** 2;
    if (off < 1e-24) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-30) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
      const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
    }
  }
  return A.map((r, i) => r[i]).sort((a, b) => b - a);
}

// ---------------------------------------------------------------- edit distance with one optimal alignment
export function align(a, b) {
  const n = a.length, m = b.length, D = Array.from({length: n + 1}, (_, i) => Array.from({length: m + 1}, (_, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  const cols = []; let i = n, j = m;
  while (i || j) {
    if (i && j && D[i][j] === D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { cols.unshift([a[i - 1], b[j - 1]]); i--; j--; }
    else if (i && D[i][j] === D[i - 1][j] + 1) { cols.unshift([a[i - 1], '-']); i--; }
    else { cols.unshift(['-', b[j - 1]]); j--; }
  }
  return {d: D[n][m], cols};
}

// ================================================================ data and checks
// --- the refresher: a linear SVM with three support vectors (computed exactly)
export const LIN = {X: [[1, 5], [5, 1], [1, 1], [6, 6], [8, 7], [7, 9]], r: [1, 1, 1, -1, -1, -1], a: [1 / 18, 1 / 18, 0, 1 / 9, 0, 0], w: [-1 / 3, -1 / 3], b: 3};
{
  const {X, r, a, w, b} = LIN;
  assert(near(a.reduce((s, v, i) => s + v * r[i], 0), 0), 'LIN sum');
  const ww = [0, 1].map(d => a.reduce((s, v, i) => s + v * r[i] * X[i][d], 0));
  assert(near(ww[0], w[0]) && near(ww[1], w[1]), 'LIN w');
  X.forEach((x, i) => { const m = r[i] * (dot(w, x) + b); assert(m > 1 - 1e-9, 'LIN margin'); if (a[i] > 0) assert(near(m, 1), 'LIN sv'); });
}
export const LIN_Q = [3, 2];
export const LIN_TERMS = LIN.X.map((x, i) => LIN.a[i] * LIN.r[i] * dot(x, LIN_Q));
export const LIN_GQ = LIN_TERMS.reduce((s, v) => s + v, 0) + LIN.b;
assert(near(LIN_GQ, 4 / 3) && near(LIN_GQ, dot(LIN.w, LIN_Q) + LIN.b), 'LIN query');

// --- XOR under (x.y + 1)^2
export const XOR = {X: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [-1, 1, 1, -1], a: [1 / 8, 1 / 8, 1 / 8, 1 / 8], b: 0};
export const XOR_K = gram(XOR.X, kPoly(2));
XOR_K.forEach((row, i) => row.forEach((v, j) => assert(v === (i === j ? 9 : 1), 'XOR gram')));
export const XOR_EIG = eigSym(XOR_K);
assert([12, 8, 8, 8].every((v, i) => near(XOR_EIG[i], v, 1e-9)), 'XOR eig ' + XOR_EIG);
export const xorG = x => XOR.X.reduce((s, xt, t) => s + XOR.a[t] * XOR.r[t] * kPoly(2)(xt, x), 0) + XOR.b;
XOR.X.forEach((x, i) => assert(near(xorG(x), XOR.r[i]), 'XOR fit'));
{ const s = smo(XOR.X, XOR.r, kPoly(2), 1e3); s.a.forEach(v => assert(near(v, 1 / 8, 1e-4), 'XOR smo ' + v)); }
export const XOR_Q = [2, 0.5];
export const XOR_QK = XOR.X.map(x => kPoly(2)(x, XOR_Q));
assert([12.25, 6.25, 0.25, 2.25].every((v, i) => near(XOR_QK[i], v)), 'XOR query K');
export const XOR_QSUM = XOR_QK.reduce((s, v, i) => s + XOR.r[i] * v, 0);
assert(near(XOR_QSUM, -8) && near(xorG(XOR_Q), -1) && near(-XOR_Q[0] * XOR_Q[1], -1), 'XOR query g');

// --- pause 4: two ways to 36
export const PHI = v => [1, Math.SQRT2 * v[0], Math.SQRT2 * v[1], Math.SQRT2 * v[0] * v[1], v[0] ** 2, v[1] ** 2];
export const PX = [1, 2], PY = [3, 1];
export const PPROD = PHI(PX).map((v, i) => v * PHI(PY)[i]);
assert([1, 6, 4, 12, 9, 4].every((v, i) => near(PPROD[i], v, 1e-12)), 'phi products');
assert(kPoly(2)(PX, PY) === 36 && near(dot(PHI(PX), PHI(PY)), 36, 1e-12), '36');

// --- Gaussian kernel values at distance 1
export const GV = [2, 0.5, 0.25, 0.1].map(s2 => [s2, Math.exp(-1 / (2 * s2))]);
assert(near(GV[0][1], 0.7788, 1e-4) && near(GV[1][1], 0.3679, 1e-4) && near(GV[3][1], 0.0067, 1e-4), 'gauss values');

// --- sigmoid kernel: not positive semidefinite
export const SIGX = [[0.1, 0], [-0.1, 0], [3, 0]];
export const SIGK = gram(SIGX, kSig);
export const SIGE = eigSym(SIGK);
assert(near(SIGE[0], 2.2427, 1e-3) && near(SIGE[1], 0.490, 1e-3) && near(SIGE[2], -0.193, 1e-3), 'sigmoid eig ' + SIGE);

// --- the Gaussian plane (illustration): two interleaved classes, trained at four spreads
export const GP = {
  X: [[-2.2, 1.6], [-1.4, 2.3], [-0.4, 2.0], [0.6, 1.2], [1.0, 0.2], [-2.4, 0.3], [-1.2, 0.9], [0.2, 2.6],
      [-1.6, -0.6], [-0.6, -0.2], [0.2, -1.0], [1.4, -1.6], [2.4, -0.6], [2.2, 0.9], [-0.4, 0.6], [1.6, 1.8], [-2.6, -1.6], [0.8, -2.4]],
  r: [1, 1, 1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
};
export const GP_BOX = [-3.2, 3.2, -2.8, 2.8];
export const GP_SPREADS = [2, 0.5, 0.25, 0.1];
export const GP_FIT = GP_SPREADS.map(s2 => smo(GP.X, GP.r, kGauss(s2), 10));
GP_FIT.forEach((m, k) => assert(m.sv.length >= 3, 'gauss svs ' + k));
GP.X.forEach((x, i) => assert(Math.sign(GP_FIT[3].g(x)) === GP.r[i], 'narrow spread fits every point'));

// --- the polynomial inset (illustration): degree 2 against degree 1
export const PQ = {
  X: [[-1.6, 1.4], [-1.0, 0.2], [0.0, -0.4], [1.0, 0.2], [1.6, 1.4], [0.0, 0.6], [-0.5, 1.6], [0.6, 1.8],
      [-2.0, -0.6], [-1.4, -1.4], [0.0, -1.8], [1.4, -1.4], [2.0, -0.6], [2.2, 0.6], [-2.2, 0.5]],
  r: [1, 1, 1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -1, -1],
};
export const PQ_BOX = [-2.6, 2.6, -2.2, 2.2];
export const PQ_FIT = smo(PQ.X, PQ.r, kPoly(2), 10);
export const PQ_LIN = smo(PQ.X, PQ.r, kLin, 10);
PQ.X.forEach((x, i) => assert(Math.sign(PQ_FIT.g(x)) === PQ.r[i], 'poly fits every point'));

// --- kernel sums: two representations of five examples
export const KA_X = [[1, 0], [0, 1], [1, 1], [2, 0], [0, 2]], KB_X = [[1, 1], [1, 0], [0, 1], [1, 2], [2, 1]];
export const KA = gram(KA_X, kLin), KB = gram(KB_X, kLin);
export const KAB = KA.map((row, i) => row.map((v, j) => v + KB[i][j]));
KAB.forEach((row, i) => row.forEach((v, j) => assert(v === dot([...KA_X[i], ...KB_X[i]], [...KA_X[j], ...KB_X[j]]), 'sum = concatenation')));

// --- multiclass
export const OVA = [[1, -1, -1, -1], [-1, 1, -1, -1], [-1, -1, 1, -1], [-1, -1, -1, 1]];
export const PAIRS = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
export const PW = [0, 1, 2, 3].map(c => PAIRS.map(([p, q]) => (c === p ? 1 : c === q ? -1 : 0)));
export const ECOC = [[1, 1, 1, 1, 1, 1, 1], [-1, -1, -1, -1, 1, 1, 1], [-1, -1, 1, 1, -1, -1, 1], [-1, 1, -1, 1, -1, 1, -1]];
export const ECOC_OUT = [-1, -1, 1, 1, -1, 1, 1];
export const ECOC_D = ECOC.map(row => row.reduce((s, v, i) => s + (v !== ECOC_OUT[i] ? 1 : 0), 0));
assert(ECOC_D.join() === '3,3,1,3', 'ecoc distances ' + ECOC_D);
export const MC = {K: 10, N: 1000, per: 100};
export const MC_OVA = MC.K, MC_PW = (MC.K * (MC.K - 1)) / 2, MC_PW_N = 2 * MC.per, MC_ONE = MC.K * MC.N;
assert(MC_PW === 45 && MC_PW_N === 200 && MC_ONE === 10000, 'multiclass counts');

// --- documents (sentences ours)
export const DOC1 = 'the kernel measures similarity between documents'.split(' ');
export const DOC2 = 'a kernel compares documents by shared words'.split(' ');
export const STOP = ['the', 'a', 'by', 'of', 'and'];
export const SHARED = DOC1.filter(w => !STOP.includes(w) && DOC2.includes(w));
assert(SHARED.join() === 'kernel,documents', 'shared words');

// --- gene strings (illustration)
export const GENE_A = 'GATTACAGT', GENE_B = 'GCTTCCGT';
export const GENE_AL = align(GENE_A, GENE_B);
assert(GENE_AL.d === 3, 'edit distance ' + GENE_AL.d);
export const TEMPLATES = ['GATTCCGT', 'CCTAGGA', 'GTTACAG'];
export const TEMPLATE_SCORES = TEMPLATES.map(t => align(GENE_B, t).d);

// --- the protein graph (illustration): two unlinked nodes and their short paths
export const PG_N = [[0, 0], [1.2, 0.9], [1.2, -0.9], [2.4, 0.2], [2.6, -1.3], [3.6, 0.9], [3.7, -0.4]];
export const PG_E = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [3, 6], [4, 6], [1, 5]];
export const PG_A = 0, PG_B = 6;
export function shortPaths(maxLen = 4) {
  const adj = PG_N.map((_, i) => PG_E.filter(e => e.includes(i)).map(e => (e[0] === i ? e[1] : e[0])));
  const out = [];
  const walk = (p) => { const u = p[p.length - 1]; if (u === PG_B) { out.push(p); return; } if (p.length > maxLen) return; for (const v of adj[u]) if (!p.includes(v)) walk([...p, v]); };
  walk([PG_A]);
  return out.sort((a, b) => a.length - b.length);
}
export const PG_PATHS = shortPaths(3);
assert(!PG_E.some(e => e.includes(PG_A) && e.includes(PG_B)) && PG_PATHS.length >= 3, 'graph paths ' + PG_PATHS.length);

// --- multiple kernel weights (illustration)
export const ETA = {gauss: 0.7, poly: 0.3, string: 0.0};
assert(near(ETA.gauss + ETA.poly + ETA.string, 1), 'eta convex');

// --- how fast the feature space grows: monomials of degree <= q in d inputs, C(d + q, q)
export const nfeat = (d, q) => { let r = 1; for (let i = 1; i <= q; i++) r = (r * (d + i)) / i; return Math.round(r); };
assert(nfeat(2, 2) === 6 && nfeat(2, 5) === 21 && PHI([1, 1]).length === nfeat(2, 2), 'feature counts');

// --- a Gaussian on Mahalanobis distance is still a valid kernel (a Gaussian on transformed inputs)
export const MAHA_S = [[1.6, 0.9], [0.9, 0.8]];
{
  const d = MAHA_S[0][0] * MAHA_S[1][1] - MAHA_S[0][1] ** 2, Si = [[MAHA_S[1][1] / d, -MAHA_S[0][1] / d], [-MAHA_S[1][0] / d, MAHA_S[0][0] / d]];
  const km = (a, b) => { const u = a[0] - b[0], v = a[1] - b[1]; return Math.exp(-(u * (Si[0][0] * u + Si[0][1] * v) + v * (Si[1][0] * u + Si[1][1] * v)) / 2); };
  const e = eigSym(gram(GP.X, km));
  assert(e[e.length - 1] > -1e-9, 'mahalanobis gram psd ' + e[e.length - 1]);
}

// --- choose C and s^2 together: three-fold cross-validation accuracy on the Gaussian plane
export const CV_C = [0.1, 1, 10, 100, 1000], CV_S2 = [2, 0.5, 0.25, 0.1, 0.05];
export const CV = CV_C.map(Cc => CV_S2.map(s2 => {
  let ok = 0;
  for (let f = 0; f < 3; f++) {
    const tr = GP.X.map((x, i) => i).filter(i => i % 3 !== f), te = GP.X.map((x, i) => i).filter(i => i % 3 === f);
    const m = smo(tr.map(i => GP.X[i]), tr.map(i => GP.r[i]), kGauss(s2), Cc);
    te.forEach(i => { if (Math.sign(m.g(GP.X[i])) === GP.r[i]) ok++; });
  }
  return ok / GP.X.length;
}));
export const CV_BEST = (() => { let b = [0, 0]; CV.forEach((row, i) => row.forEach((v, j) => { if (v > CV[b[0]][b[1]]) b = [i, j]; })); return b; })();
