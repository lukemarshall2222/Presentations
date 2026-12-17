// Writes src/data.json from the DATA block frozen in ../storyboard/frames.js, plus a few values derived from it
// (LVQ misclassifications at each stored snapshot, the local fit at x = 1.6, gate transition widths).
import {readFileSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, '..', 'storyboard', 'frames.js'), 'utf8');
const m = /const DATA = (\{.*\});\s*$/m.exec(src);
if (!m) throw new Error('no DATA');
const D = JSON.parse(m[1]);
const ok = (c, msg) => { if (!c) throw new Error('check failed: ' + msg); };
const r = (v, k = 3) => Math.round(v * 10 ** k) / 10 ** k;

// LVQ: which points the nearest-prototype rule gets wrong at each stored snapshot
const L = D.lvq, pts = [...L.A.map(p => [p, 0]), ...L.B.map(p => [p, 1])];
L.wrong = L.hist.map(P => pts.map(([p, c], i) => {
  let b = 0, bd = 1e9;
  P.forEach((q, j) => { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (d < bd) { bd = d; b = j; } });
  return L.L[b] !== c ? i : -1;
}).filter(i => i >= 0));
L.acc = L.wrong.map(w => r(1 - w.length / pts.length, 3));
ok(Math.abs(L.acc[0] - L.acc0) < 0.002 && Math.abs(L.acc[L.acc.length - 1] - L.acc1) < 0.002, `lvq acc ${L.acc}`);

// local fit at the query x = 1.6, k = 15
const q = 1.6, idx = D.xs.map((x, i) => i).sort((a, b) => Math.abs(D.xs[a] - q) - Math.abs(D.xs[b] - q) || a - b).slice(0, 15);
const xs = idx.map(i => D.xs[i]), ys = idx.map(i => D.ys[i]);
const mx = xs.reduce((s, v) => s + v, 0) / 15, my = ys.reduce((s, v) => s + v, 0) / 15;
const slope = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0);
const icpt = my - slope * mx;
D.local = {q, k: 15, idx, lo: Math.min(...xs), hi: Math.max(...xs), slope: r(slope), icpt: r(icpt), pred: r(icpt + slope * q)};
ok(Math.abs(slope - 1.06) < 0.006 && Math.abs(icpt + slope * q - 1.76) < 0.006 && D.local.lo === 1.31 && D.local.hi === 1.93, JSON.stringify(D.local));

// width of the region 0.1 < g < 0.9 for both trained gates
const width = g => { const ins = D.grid.filter((x, i) => g[i] > 0.1 && g[i] < 0.9); return [Math.min(...ins), Math.max(...ins)]; };
D.moe.coop.band = width(D.moe.coop.g); D.moe.comp.band = width(D.moe.comp.g);
// RMSE of the kinked-line fits (check against the stored values)
ok(D.moe.coop.rmse === 0.078 && D.moe.comp.rmse === 0.073, 'moe rmse');
ok(D.cl['2'].ec === 0.734 && D.cl['2'].el === 0.17, 'cl rmse');

writeFileSync(join(root, 'src', 'data.json'), JSON.stringify(D));
console.log('acc', L.acc, 'wrong', L.wrong.map(w => w.length), 'local', D.local, 'bands', D.moe.coop.band, D.moe.comp.band);
