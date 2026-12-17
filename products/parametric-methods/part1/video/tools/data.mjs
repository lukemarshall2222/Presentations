#!/usr/bin/env node
// Computes every number "As Likely as Possible" shows and writes src/data.json. Each value is checked against
// OUTLINE.md Appendix A; a failed check stops the script. Run from video/: node tools/data.mjs
import {writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ok = (c, m) => { if (!c) throw new Error('check failed: ' + m); };
const near = (a, b, e) => Math.abs(a - b) <= e;
const npdf = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
const D = {};

// the coin
const l = p => p ** 7 * (1 - p) ** 3;
D.coin = {l7: l(0.7), l5: l(0.5), ratio: l(0.5) / l(0.7), log7: Math.log(l(0.7)), log5: Math.log(l(0.5)), slope02: 7 / 0.2 - 3 / 0.8};
ok(near(D.coin.l7, 0.0022236, 1e-6) && near(D.coin.l5, 0.00097656, 1e-7) && near(D.coin.ratio, 0.44, 0.005), 'coin');
ok(near(D.coin.log7, -6.109, 0.001) && near(D.coin.log5, -6.931, 0.001) && near(D.coin.slope02, 31.25, 1e-9), 'coin logs');

// the histogram (S1-1)
const counts = [1, 3, 6, 11, 15, 16, 13, 9, 5, 2, 1];
const mids = counts.map((_, i) => -3.4 + 0.8 * i + 0.4);
const n = counts.reduce((a, b) => a + b, 0);
const hm = counts.reduce((a, c, i) => a + c * mids[i], 0) / n;
const hv = counts.reduce((a, c, i) => a + c * (mids[i] - hm) ** 2, 0) / n;
D.hist = {counts, lo: -3.4, w: 0.8, n, m: hm, s2: hv};
ok(n === 82 && near(hm, 0.873, 0.001) && near(hv, 2.614, 0.001), 'histogram');

// five points (S1-2)
const five = [-0.6, 0.2, 0.9, 1.3, 2.1];
const h8 = five.map(x => npdf(x, 0.8, 1)), h32 = five.map(x => npdf(x, 3.2, 1));
const prod = a => a.reduce((s, v) => s * v, 1);
let best = 0, bestMu = 0;
for (let mu = -1; mu <= 3; mu += 0.001) { const v = prod(five.map(x => npdf(x, mu, 1))); if (v > best) { best = v; bestMu = mu; } }
D.five = {pts: five, h8, h32, p8: prod(h8), p32: prod(h32), argmax: bestMu, max: best};
ok([0.150, 0.333, 0.397, 0.352, 0.171].every((v, i) => near(h8[i], v, 0.0006)), 'heights at 0.8');
ok([0.0003, 0.004, 0.028, 0.066, 0.218].every((v, i) => near(h32[i], v, 0.0006)), 'heights at 3.2');
ok(near(D.five.p8, 1.195e-3, 0.002e-3) && near(D.five.p32, 5.24e-10, 0.01e-10) && near(bestMu, 0.78, 0.001), 'products');

// spread of p-hat (S2-3), exact binomial
const pmf = N => Array.from({length: N + 1}, (_, k) => binom(N, k) * 0.7 ** k * 0.3 ** (N - k));
const b10 = pmf(10), b100 = pmf(100);
const in10 = b10.reduce((s, v, k) => s + (k >= 5 && k <= 9 ? v : 0), 0);
const in100 = b100.reduce((s, v, k) => s + (k >= 65 && k <= 75 ? v : 0), 0);
D.binom = {b10, b100, in10, in100, sd10: Math.sqrt(0.21 / 10), sd100: Math.sqrt(0.21 / 100)};
ok(near(b10[7], 0.267, 0.001) && near(in10, 0.924, 0.001) && near(in100, 0.770, 0.001), 'binomial');
ok(near(D.binom.sd10, 0.1449, 0.0001) && near(D.binom.sd100, 0.0458, 0.0001), 'spreads');

// the die (S2-4)
D.die = {counts: [8, 11, 9, 12, 10, 10]};
ok(D.die.counts.reduce((a, b) => a + b, 0) === 60 && D.die.counts[3] / 60 === 0.2, 'die');

// eight points (S2-6) and pause 1
const eight = [1.2, 2.0, 2.4, 3.1, 3.3, 3.9, 4.6, 5.5];
const em = eight.reduce((a, b) => a + b, 0) / 8, ev = eight.reduce((a, x) => a + (x - em) ** 2, 0) / 8;
D.eight = {pts: eight, m: em, s2: ev, s: Math.sqrt(ev)};
ok(near(em, 3.25, 1e-9) && near(ev, 1.7275, 1e-9) && near(Math.sqrt(ev), 1.314, 0.001), 'eight points');
const p1 = [2, 4, 4, 4, 6]; const p1m = 4; ok(p1.reduce((a, b) => a + b, 0) / 5 === p1m && p1.reduce((a, x) => a + (x - 4) ** 2, 0) / 5 === 1.6, 'pause 1');

// seven guesses (S3-1, S3-2)
const g = [3.6, 4.1, 4.4, 4.9, 5.1, 5.6, 6.0];
const gm = g.reduce((a, b) => a + b, 0) / 7, gv = g.reduce((a, x) => a + (x - gm) ** 2, 0) / 7;
const mse = g.reduce((a, x) => a + (x - 6) ** 2, 0) / 7;
D.guess = {pts: g, theta: 6, Ed: gm, v: gv, sd: Math.sqrt(gv), bias: gm - 6, b2: (gm - 6) ** 2, mse, rmse: Math.sqrt(mse)};
ok(near(gm, 4.814, 0.001) && near(gv, 0.610, 0.001) && near(gm - 6, -1.186, 0.001) && near(mse, 2.016, 0.001) && near(mse, gv + (gm - 6) ** 2, 1e-9), 'guesses');

// the prior and posterior (S4-1, S4-2)
const s0 = 2 / 1.64, w0 = 1 / s0 ** 2, w1 = 1;
D.prior = {s0, postM: (w0 * 7 + w1 * 10) / (w0 + w1), postV: 1 / (w0 + w1), postS: Math.sqrt(1 / (w0 + w1))};
ok(near(s0, 1.2195, 0.0001) && near(D.prior.postM, 8.794, 0.001) && near(D.prior.postS, 0.773, 0.001), 'prior/posterior');

// chips (S4-3): 30 chips in proportion to a posterior N(8.5, 0.6^2) (for example)
const sq = [7.5, 8, 8.5, 9, 9.5], wq = sq.map(t => npdf(t, 8.5, 0.6)), ws = wq.reduce((a, b) => a + b, 0);
D.chips = {sq, n: wq.map(w => Math.round(30 * w / ws))};
ok(JSON.stringify(D.chips.n) === '[3,7,10,7,3]', 'chips ' + D.chips.n);

// lopsided posterior (S4-4): gamma, shape 3, scale 1.4
const cs = [2.8, 3.5, 4.2, 5, 6];
D.gamma = {k: 3, th: 1.4, peak: 2 * 1.4, mean: 3 * 1.4, v: 3 * 1.4 ** 2, cs, pen: cs.map(c => (4.2 - c) ** 2)};
ok(near(D.gamma.v, 5.88, 1e-9) && [1.96, 0.49, 0, 0.64, 3.24].every((v, i) => near(D.gamma.pen[i], v, 1e-9)), 'gamma');

// pause 3 and the two-humped posterior (S4-6, S4-7)
ok((4 / 4 * 10 + 1 / 1 * 7) / (4 / 4 + 1 / 1) === 8.5, 'pause 3');
const mix = x => 0.6 * npdf(x, 3.5, 0.9) + 0.4 * npdf(x, 8.5, 0.9);
D.mix = {peak: mix(3.5), mean: 0.6 * 3.5 + 0.4 * 8.5, atMean: mix(5.5), ratio: mix(5.5) / mix(3.5)};
ok(near(D.mix.peak, 0.266, 0.001) && D.mix.mean === 5.5 && near(D.mix.ratio, 0.087, 0.001), 'two humps');
// one simulation, seeded: 600 draws from the mixture (mulberry32 + Box-Muller)
let st = 20261209;
const r = () => { st = (st + 0x6d2b79f5) | 0; let t = Math.imul(st ^ (st >>> 15), 1 | st); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
D.draws = Array.from({length: 600}, () => { const hump = r() < 0.6 ? 3.5 : 8.5; const z = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); return +(hump + 0.9 * z).toFixed(3); });

// the coin with a prior worth twenty fair tosses (S5-1)
D.coinPrior = {small: (7 + 10) / (10 + 20), big: (70 + 10) / (100 + 20)};
ok(near(D.coinPrior.small, 0.567, 0.001) && near(D.coinPrior.big, 0.667, 0.001), 'coin with prior');

writeFileSync(join(root, 'src', 'data.json'), JSON.stringify(D));
console.log('wrote src/data.json; all checks passed');
