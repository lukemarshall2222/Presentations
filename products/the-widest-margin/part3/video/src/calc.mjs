// Pure computations for One Recipe, Five Jobs (Part 3). Runs in node too: `node src/calc.mjs` prints the checks.
// Every number a scene shows comes from here; motifs.tsx asserts them against the outline's Appendix A.

/** Deterministic PRNG (mulberry32) and a normal from it. */
export const prng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

// ---------------------------------------------------------------- the two-class plane of the refresher (exact SVM)
export const PLANE = {
  pos: [[2, 2], [0, 3], [1, 0], [0, 1]], neg: [[4, 4], [6, 4], [4, 6], [6, 6]],
  w: [-0.5, -0.5], b: 3, sv: [[2, 2], [4, 4]],
};

// ---------------------------------------------------------------- ε-sensitive loss
export const epsLoss = (res, eps) => Math.max(0, Math.abs(res) - eps);
export const PAUSE7 = { eps: 0.25, res: [0.1, 0.25, 0.6, -1.0] };

// ---------------------------------------------------------------- exact 1-D linear ε-SVR: min ½w² + C Σ max(0, |r − wx − b| − ε)
const svrObjB = (xs, rs, w, eps, C) => {
  // for fixed w the objective is convex piecewise-linear in b: its minimum is at a breakpoint
  let best = { f: Infinity, b: 0 };
  for (let i = 0; i < xs.length; i++) for (const s of [-eps, eps]) {
    const b = rs[i] - w * xs[i] + s;
    let f = 0.5 * w * w;
    for (let j = 0; j < xs.length; j++) f += C * epsLoss(rs[j] - w * xs[j] - b, eps);
    if (f < best.f - 1e-15) best = { f, b };
  }
  return best;
};
export const fitSVR = (xs, rs, eps, C, lo = -2, hi = 2) => {
  const g = (Math.sqrt(5) - 1) / 2;
  let a = lo, b = hi, c = b - g * (b - a), d = a + g * (b - a);
  for (let k = 0; k < 200; k++) {
    if (svrObjB(xs, rs, c, eps, C).f < svrObjB(xs, rs, d, eps, C).f) b = d; else a = c;
    c = b - g * (b - a); d = a + g * (b - a);
  }
  const w = (a + b) / 2, { b: b0, f } = svrObjB(xs, rs, w, eps, C);
  return { w, b: b0, f };
};
/** Least squares on a basis. */
export const lstsq = (rows, ys) => {
  const p = rows[0].length, A = Array.from({ length: p }, () => Array(p + 1).fill(0));
  rows.forEach((r, i) => { for (let a = 0; a < p; a++) { for (let b = 0; b < p; b++) A[a][b] += r[a] * r[b]; A[a][p] += r[a] * ys[i]; } });
  return solve(A);
};
/** Gauss-Jordan on an augmented matrix. */
export const solve = A => {
  const n = A.length;
  for (let i = 0; i < n; i++) {
    let piv = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[piv][i])) piv = k;
    [A[i], A[piv]] = [A[piv], A[i]];
    for (let k = 0; k < n; k++) if (k !== i) { const f = A[k][i] / A[i][i]; for (let j = i; j <= n; j++) A[k][j] -= f * A[i][j]; }
  }
  return A.map((r, i) => r[n] / r[i]);
};

// ---------------------------------------------------------------- dual solvers (accelerated projected gradient)
const lamMax = K => { let v = K.map(() => 1), l = 0; for (let k = 0; k < 200; k++) { const u = K.map(r => r.reduce((s, x, j) => s + x * v[j], 0)); l = Math.hypot(...u); v = u.map(x => x / l); } return l; };
const clip = (v, C) => Math.max(0, Math.min(C, v));
const bisect = (h, lo, hi) => { for (let k = 0; k < 100; k++) { const m = (lo + hi) / 2; if (h(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
/** ε-SVR dual: min ½βᵀKβ + ε Σ(a⁺ + a⁻) − rᵀβ, β = a⁺ − a⁻, 0 ≤ a ≤ C, Σβ = 0. */
export const svrDual = (K, r, eps, C, iters = 30000) => {
  const N = r.length, L = 2 * lamMax(K), step = 1 / L;
  let ap = Array(N).fill(0), am = Array(N).fill(0), yp = ap.slice(), ym = am.slice(), t = 1;
  const proj = (p, m) => {
    const lim = C + Math.max(...p.map(Math.abs), ...m.map(Math.abs)) + 1;
    const nu = bisect(v => p.reduce((s, x) => s + clip(x - v, C), 0) - m.reduce((s, x) => s + clip(x + v, C), 0), -lim, lim);
    return [p.map(x => clip(x - nu, C)), m.map(x => clip(x + nu, C))];
  };
  for (let k = 0; k < iters; k++) {
    const beta = yp.map((x, i) => x - ym[i]), Kb = K.map(row => row.reduce((s, x, j) => s + x * beta[j], 0));
    const [np, nm] = proj(yp.map((x, i) => x - step * (Kb[i] + eps - r[i])), ym.map((x, i) => x - step * (-Kb[i] + eps + r[i])));
    const t2 = (1 + Math.sqrt(1 + 4 * t * t)) / 2, c = (t - 1) / t2;
    yp = np.map((x, i) => x + c * (x - ap[i])); ym = nm.map((x, i) => x + c * (x - am[i]));
    ap = np; am = nm; t = t2;
  }
  const beta = ap.map((x, i) => x - am[i]), Kb = K.map(row => row.reduce((s, x, j) => s + x * beta[j], 0));
  const tol = 1e-3 * C, bs = [];
  ap.forEach((a, i) => { if (a > tol && a < C - tol) bs.push(r[i] - Kb[i] - eps); });
  am.forEach((a, i) => { if (a > tol && a < C - tol) bs.push(r[i] - Kb[i] + eps); });
  const b = bs.reduce((s, x) => s + x, 0) / bs.length;
  const kind = ap.map((a, i) => { const m = Math.max(a, am[i]); return m < tol ? 'in' : m > C - tol ? 'out' : 'edge'; });
  return { ap, am, beta, b, kind, nb: bs.length };
};
/** SVDD dual: min αᵀKα − Σ αᵢKᵢᵢ, 0 ≤ α ≤ C, Σα = 1. Returns α and the squared feature-space distance to the centre. */
export const svddDual = (K, C, iters = 30000) => {
  const N = K.length, L = 2 * lamMax(K), step = 1 / L;
  const proj = y => { const nu = bisect(v => y.reduce((s, x) => s + clip(x - v, C), 0) - 1, -10 - Math.max(...y.map(Math.abs)), 10 + Math.max(...y.map(Math.abs))); return y.map(x => clip(x - nu, C)); };
  let al = Array(N).fill(1 / N), y = al.slice(), t = 1;
  for (let k = 0; k < iters; k++) {
    const g = K.map((row, i) => 2 * row.reduce((s, x, j) => s + x * y[j], 0) - K[i][i]);
    const na = proj(y.map((x, i) => x - step * g[i]));
    const t2 = (1 + Math.sqrt(1 + 4 * t * t)) / 2, c = (t - 1) / t2;
    y = na.map((x, i) => x + c * (x - al[i])); al = na; t = t2;
  }
  const aKa = al.reduce((s, a, i) => s + a * K[i].reduce((q, x, j) => q + x * al[j], 0), 0);
  const tol = 1e-3 * C;
  const kind = al.map(a => (a < tol ? 'in' : a > C - tol ? 'out' : 'edge'));
  const d2i = K.map((row, i) => K[i][i] - 2 * row.reduce((s, x, j) => s + x * al[j], 0) + aKa);
  const R2 = (() => { const e = d2i.filter((_, i) => kind[i] === 'edge'); return e.reduce((s, x) => s + x, 0) / e.length; })();
  return { al, aKa, kind, d2i, R2 };
};
export const gramOf = (pts, k) => pts.map(a => pts.map(b => k(a, b)));

// The tube data: 12 points round a line, C = 10, ε = 0.25 (seed picked for 2 edge, 3 outside points).
export const TUBE = (() => {
  const r = prng(21), xs = [], rs = [];
  for (let i = 0; i < 12; i++) { const x = 0.35 + i * 0.66 + (r() - 0.5) * 0.3; xs.push(+x.toFixed(2)); }
  xs.forEach(x => rs.push(+(1.4 + 0.12 * x + 0.3 * normal(r)).toFixed(2)));
  const eps = 0.25, C = 10;
  const lin = fitSVR(xs, rs, eps, C);
  const res = xs.map((x, i) => rs[i] - lin.w * x - lin.b);
  const kind = res.map(e => Math.abs(Math.abs(e) - eps) < 1e-6 ? 'edge' : Math.abs(e) < eps ? 'in' : 'out');
  // the same machine with the dot product swapped for a kernel
  const kfit = k => { const d = svrDual(gramOf(xs, k), rs, eps, C); return { ...d, f: x => d.b + xs.reduce((s, xj, j) => s + d.beta[j] * k(x, xj), 0) }; };
  const linD = kfit((a, b) => a * b);
  const poly = kfit((a, b) => (a * b / 16 + 1) ** 2);          // degree 2, inputs scaled by 1/4
  const gaus = kfit((a, b) => Math.exp(-((a - b) ** 2) / 2));  // s = 1
  return { xs, rs, eps, C, lin, res, kind, linD, poly, gaus };
})();

// The outlier demo for the loss comparison: 8 points on a line plus one far-off point.
export const OUTL = (() => {
  const r = prng(7), xs = [], rs = [];
  for (let i = 0; i < 8; i++) { const x = 0.5 + i * 0.9; xs.push(+x.toFixed(2)); rs.push(+(1 + 0.3 * x + 0.12 * normal(r)).toFixed(2)); }
  const clean = lstsq(xs.map(x => [1, x]), rs);
  xs.push(6.6); rs.push(-1.6);
  const ls = lstsq(xs.map(x => [1, x]), rs);
  const sv = fitSVR(xs, rs, 0.25, 10);
  return { xs, rs, clean: { b: clean[0], w: clean[1] }, ls: { b: ls[0], w: ls[1] }, sv };
})();

// ---------------------------------------------------------------- ranking
export const RANK = {
  w: [1, 1],
  items: { A: [3.0, 2.2], B: [1.0, 1.5], C: [2.4, 0.6], D: [0.6, 0.4], E: [1.8, 2.6] },
  pairs: [['A', 'C'], ['E', 'B'], ['C', 'B']],          // u before v
};
export const PAUSE8 = { w: [1, 2], u: [2, 1], v: [1, 1.2] };
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1];

// ---------------------------------------------------------------- one-class (SVDD with a linear kernel): min R² + C Σ ξ
const d2 = (p, a) => (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2;
const svddR = (pts, a, C) => {
  // fixed centre: the objective is piecewise-linear in R²; check every candidate
  const ds = pts.map(p => d2(p, a)).sort((x, y) => x - y);
  let best = { f: Infinity, R2: 0 };
  for (const R2 of [0, ...ds]) { let f = R2; for (const d of ds) f += C * Math.max(0, d - R2); if (f < best.f - 1e-15) best = { f, R2 }; }
  return best;
};
export const fitSVDD = (pts, C) => {
  let a = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  let f = svddR(pts, a, C).f, step = 0.5;
  const dirs = Array.from({ length: 16 }, (_, k) => [Math.cos(k * Math.PI / 8), Math.sin(k * Math.PI / 8)]);
  while (step > 1e-11) {
    let moved = false;
    for (const d of dirs) { const b = [a[0] + step * d[0], a[1] + step * d[1]], g = svddR(pts, b, C).f; if (g < f - 1e-15) { a = b; f = g; moved = true; break; } }
    if (!moved) step /= 2;
  }
  const { R2 } = svddR(pts, a, C);
  const kind = pts.map(p => { const d = d2(p, a); return Math.abs(d - R2) < 1e-5 * R2 ? 'edge' : d < R2 ? 'in' : 'out'; });
  return { a, R2, f, kind };
};
export const CLOUD = (() => {
  const r = prng(23), pts = [];
  for (let i = 0; i < 26; i++) { const lobe = i % 2; const c = lobe ? [0.75, 0.35] : [-0.55, -0.1]; pts.push([+(c[0] + 0.33 * normal(r)).toFixed(2), +(c[1] + 0.28 * normal(r)).toFixed(2)]); }
  pts.push([1.95, -1.05], [-1.75, 1.15]);                 // two strays
  const fit = fitSVDD(pts, 0.4);
  // the dual, three ways: linear (checks the search above), quadratic, Gaussian. d2(x) is the squared distance to the centre in the kernel's space.
  const kfit = (k, C) => { const d = svddDual(gramOf(pts, k), C); return { ...d, C, k, d2: x => k(x, x) - 2 * pts.reduce((s, p, i) => s + d.al[i] * k(x, p), 0) + d.aKa }; };
  const lin = kfit(dot, 0.4);
  const quad = kfit((x, y) => (dot(x, y) + 1) ** 2, 0.2);
  const gs2 = 0.15, gaus = kfit((x, y) => Math.exp(-d2(x, y) / (2 * gs2)), 0.1);
  return { pts, fit, lin, quad, gaus, gs2, newPt: [1.85, 1.35] };
})();
export const PAUSE9 = { a: [0, 0], R: 2, pts: [[1, 1], [2, 1], [0, 2]] };

// ---------------------------------------------------------------- LMNN toy
export const LMNN = { xi: [0, 0], xj: [1, 0], xl: [0, 0.8], M: [1, 4] };
export const mdist = (a, b, M) => M[0] * (a[0] - b[0]) ** 2 + M[1] * (a[1] - b[1]) ** 2;

// ---------------------------------------------------------------- kernel PCA (Jacobi eigen-decomposition)
export const jacobi = S => {
  const n = S.length, A = S.map(r => r.slice()), V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
    if (off < 1e-20) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-300) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  const idx = A.map((_, i) => i).sort((a, b) => A[b][b] - A[a][a]);
  return { val: idx.map(i => A[i][i]), vec: idx.map(i => V.map(r => r[i])) };
};
const centre = K => {
  const n = K.length, rm = K.map(r => r.reduce((a, b) => a + b, 0) / n), all = rm.reduce((a, b) => a + b, 0) / n;
  return K.map((r, i) => r.map((v, j) => v - rm[i] - rm[j] + all));
};
export const KPCA = (() => {
  // numpy (seed 40): 16 of class + inside, 16 of class − around them
  const X = [[-0.12, -0.91], [-0.61, -1.65], [1.67, -0.64], [0.77, 0.3], [-0.27, -0.7], [1.07, -0.57], [-1.44, 0.22], [-0.78, 1.25], [-0.99, -0.74], [-0.16, -1.3], [0.91, 0.78], [0.81, 0.66], [-1.03, -1.2], [1.0, 0.27], [1.24, 0.38], [-0.6, 1.3], [-1.4, 3.98], [-1.68, 2.87], [0.14, 3.1], [-0.35, 3.95], [0.54, 3.74], [-0.86, 3.15], [-0.9, -3.07], [3.05, 3.91], [-3.37, -3.13], [-4.22, 0.04], [1.42, 3.58], [-2.28, 4.3], [-2.02, 3.62], [-1.48, 3.92], [2.71, 2.3], [-3.82, -1.57]];
  const y = X.map((_, i) => (i < 16 ? 1 : -1));
  const quadK = X.map(a => X.map(b => (dot(a, b) + 1) ** 2));
  const e = jacobi(centre(quadK));
  const pos = e.val.filter(v => v > 1e-6 * e.val[0]);
  const frac = (pos[0] + pos[1]) / pos.reduce((a, b) => a + b, 0);
  const Z = X.map((_, t) => [Math.sqrt(e.val[0]) * e.vec[0][t], Math.sqrt(e.val[1]) * e.vec[1][t]]);
  // the widest-margin direction in the shadow, by search over angles
  let best = { m: -Infinity, ang: 0, sg: 1, thr: 0 };
  for (let k = 0; k < 3600; k++) {
    const ang = (k * Math.PI) / 3600, d = [Math.cos(ang), Math.sin(ang)];
    for (const sg of [1, -1]) {
      const s = Z.map(z => sg * dot(z, d));
      const lo = Math.min(...s.filter((_, i) => y[i] > 0)), hi = Math.max(...s.filter((_, i) => y[i] < 0));
      if (lo - hi > best.m) best = { m: lo - hi, ang, sg, thr: (lo + hi) / 2 };
    }
  }
  const gaussK = X.map(a => X.map(b => Math.exp(-d2(a, b) / 2)));
  const ge = jacobi(centre(gaussK)).val.filter(v => v > 1e-9);
  const gfrac = ge.map(v => v / ge.reduce((a, b) => a + b, 0));
  return { X, y, eig: pos.map(v => v / pos.reduce((a, b) => a + b, 0)), frac, Z, sep: best, gfrac };
})();

// ---------------------------------------------------------------- node: print the checks
if (typeof process !== 'undefined' && process.argv && process.argv[1] && process.argv[1].endsWith('calc.mjs')) {
  const f = v => (Array.isArray(v) ? v.map(f) : typeof v === 'number' ? +v.toFixed(4) : v);
  console.log('eps-loss', PAUSE7.res.map(e => epsLoss(e, 0.25)), 'sq', PAUSE7.res.map(e => e * e));
  console.log('TUBE xs', TUBE.xs, '\n rs', TUBE.rs, '\n lin', f([TUBE.lin.w, TUBE.lin.b]), '\n res', f(TUBE.res), '\n kind', TUBE.kind.join(' '), '\n linD', TUBE.linD.kind.join(' '), f(TUBE.linD.b), f(TUBE.linD.beta.reduce((s, b, j) => s + b * TUBE.xs[j], 0)), TUBE.linD.nb, '\n poly', TUBE.poly.kind.join(' '), TUBE.poly.nb, '\n gaus', TUBE.gaus.kind.join(' '), TUBE.gaus.nb, f([0, 2, 4, 6, 8].map(TUBE.gaus.f)));
  console.log('OUTL clean', f([OUTL.clean.w, OUTL.clean.b]), 'ls', f([OUTL.ls.w, OUTL.ls.b]), 'sv', f([OUTL.sv.w, OUTL.sv.b]));
  const P = PAUSE8; console.log('rank pause', dot(P.w, P.u), dot(P.w, P.v));
  RANK.pairs.forEach(([u, v]) => { const z = [RANK.items[u][0] - RANK.items[v][0], RANK.items[u][1] - RANK.items[v][1]]; console.log('pair', u, v, f(z), f(dot(RANK.w, z))); });
  console.log('SVDD a', f(CLOUD.fit.a), 'R2', f(CLOUD.fit.R2), 'kind', CLOUD.fit.kind.join(' '), '\n lin', CLOUD.lin.kind.map(k => k[0]).join(''), f(CLOUD.lin.R2), '\n quad', CLOUD.quad.kind.map(k => k[0]).join(''), f(CLOUD.quad.R2), '\n gaus', CLOUD.gaus.kind.map(k => k[0]).join(''), f(CLOUD.gaus.R2), 'new', f(CLOUD.gaus.d2(CLOUD.newPt)), f(CLOUD.quad.d2(CLOUD.newPt)));
  console.log('pause9', PAUSE9.pts.map(p => d2(p, [0, 0])));
  console.log('LMNN', mdist(LMNN.xi, LMNN.xj, [1, 1]), mdist(LMNN.xi, LMNN.xl, [1, 1]), mdist(LMNN.xi, LMNN.xj, LMNN.M), mdist(LMNN.xi, LMNN.xl, LMNN.M));
  console.log('KPCA eig', f(KPCA.eig), 'frac', f(KPCA.frac), 'sep', f([KPCA.sep.m, KPCA.sep.ang, KPCA.sep.sg, KPCA.sep.thr]), 'gfrac', f(KPCA.gfrac.slice(0, 10)));
  console.log('Z range', f([Math.min(...KPCA.Z.map(z => z[0])), Math.max(...KPCA.Z.map(z => z[0])), Math.min(...KPCA.Z.map(z => z[1])), Math.max(...KPCA.Z.map(z => z[1]))]));
}
