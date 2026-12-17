// Writes src/data.json from the storyboard's DATA block (frames.js) and computes what the outline asks for at build time:
// the batch k-means iterations from M0, the ART founding order (rho = 2 and 1, one pass, eta 0.1), the bell heights.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../../storyboard/frames.js'), 'utf8');
const m = /const DATA = (\{.*?\});\n/s.exec(src);
const D = JSON.parse(m[1]);
const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const near = (M, x) => { let bi = 0; M.forEach((c, i) => { if (d2(c, x) < d2(M[bi], x)) bi = i; }); return bi; };
const r2 = v => Math.round(v * 1000) / 1000;
// online k-means, three passes in stored order: check against traj's end
let M = D.M0.map(p => [...p]);
for (let pass = 0; pass < 3; pass++) for (const x of D.X) { const i = near(M, x); M[i][0] += 0.1 * (x[0] - M[i][0]); M[i][1] += 0.1 * (x[1] - M[i][1]); }
console.log('online end', M.map(p => p.map(v => v.toFixed(2))).join(' | '), 'stored', JSON.stringify(D.Mk));
// batch k-means (Lloyd) from M0
let B = D.M0.map(p => [...p]); const iters = [B.map(p => p.map(r2))];
for (let it = 0; it < 50; it++) {
  const s = B.map(() => [0, 0, 0]);
  D.X.forEach(x => { const i = near(B, x); s[i][0] += x[0]; s[i][1] += x[1]; s[i][2]++; });
  const nb = s.map((q, i) => q[2] ? [q[0] / q[2], q[1] / q[2]] : B[i]);
  const ch = nb.some((p, i) => d2(p, B[i]) > 1e-12);
  B = nb; iters.push(B.map(p => p.map(r2)));
  if (!ch) break;
}
const E = C => D.X.reduce((s, x) => s + d2(C[near(C, x)], x), 0);
console.log('batch iters', iters.length, 'end', JSON.stringify(iters[iters.length - 1]), 'stored', JSON.stringify(D.Mb), 'E batch', E(B).toFixed(2), 'E online', E(M).toFixed(2), 'E Mb', E(D.Mb).toFixed(2), 'E Mk', E(D.Mk).toFixed(2));
// ART: one pass, eta 0.1
const art = rho => {
  const U = [], found = [];
  D.X.forEach((x, t) => {
    if (!U.length) { U.push([...x]); found.push(t); return; }
    const i = near(U, x);
    if (Math.sqrt(d2(U[i], x)) > rho) { U.push([...x]); found.push(t); }
    else { U[i][0] += 0.1 * (x[0] - U[i][0]); U[i][1] += 0.1 * (x[1] - U[i][1]); }
  });
  return {found, end: U.map(p => p.map(r2))};
};
const a2 = art(2), a1 = art(1);
console.log('ART rho2', a2.found, JSON.stringify(a2.end), 'stored', JSON.stringify(D.artBig));
console.log('ART rho1', a1.found.length, a1.found, JSON.stringify(a1.end.map(p => p.map(v => +v.toFixed(2)))), 'stored', JSON.stringify(D.artSmall));
const bell = [0, 1, 2, 3].map(k => Math.exp(-(k * k) / 2));
console.log('bell', bell.map(v => v.toFixed(2)), 'peak', (1 / Math.sqrt(2 * Math.PI)).toFixed(3));
// time series of center 1-3 positions with dead unit is the same run (unit 4 never wins): check 4 is never nearest
let M4 = D.M0d.map(p => [...p]); const wins = [0, 0, 0, 0];
for (let pass = 0; pass < 3; pass++) for (const x of D.X) { const i = near(M4, x); wins[i]++; M4[i][0] += 0.1 * (x[0] - M4[i][0]); M4[i][1] += 0.1 * (x[1] - M4[i][1]); }
console.log('wins with 4th', wins);
const out = {...D, batchIters: iters, art2: a2, art1: a1, bell, Ebatch_check: E(B), Eonline_check: E(M)};
fs.writeFileSync(path.join(__dirname, '../src/data.json'), JSON.stringify(out));
console.log('wrote data.json', Object.keys(out).join(','));
