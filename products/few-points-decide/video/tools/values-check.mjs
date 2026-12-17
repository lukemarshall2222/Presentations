#!/usr/bin/env node
/* Asserts the video's values: src/values.json must equal check/values.json (written by check/check.py,
   59 checks), and the study figures in src/figures.mjs must match the outline. Run: node tools/values-check.mjs */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const F = await import(join(root, 'src', 'figures.mjs'));
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
eq('values.json is check.py\'s', a, b);
const V = JSON.parse(a);
eq('field width', V.field.width, 2.45);
eq('field sv', V.field.sv.length, 3);
eq('alpha balance', +(V.field.alpha['6'] + V.field.alpha['8']).toFixed(3), V.field.alpha['13']);
eq('pens gap = width', V.field.gap, V.field.width);
eq('turning ranges', [V.swing.spans['0'], V.swing.spans['2.0'], V.swing.spans['2.4']], [80.2, 29.1, 5]);
eq('reduced gap', V.stray.gap, 0.79);
eq('C table', V.stray.soft.map(s => [s.C, s.width, s.sv.length, s.errors]), [[0.1, 4.12, 7, 1], [1, 3.01, 5, 1], [100, 2.85, 5, 1]]);
eq('slacks', V.stray.slack, { 9: 2.49, 14: 0.46 });
eq('ring best', V.ring.best.acc, 0.636);
eq('ring heights', [Math.max(...V.ring.heights.slice(14)), V.ring.heights[0]], [0.64, 4.84]);
eq('count', V.count, 9711475137);
eq('rbf', V.rbf, [1, 0.61, 0.14, 0.01]);
eq('vote', [V.vote.parts, V.vote.b, V.vote.total], [[-17.97, 9.7, 6.66], -2.24, 0.63]);
eq('vote sums', +(V.vote.parts.reduce((s, x) => s + x, 0) - V.vote.b).toFixed(2), V.vote.total);
eq('sparse kept', [V.sparse.l1.filter(x => x !== 0).length, V.sparse.l2.filter(x => x !== 0).length], [3, 10]);
eq('novelty', [V.nov.outside.length, V.nov.sv.length, V.nov.outPct, V.nov.svPct], [5, 7, 8.3, 11.7]);
eq('eps', V.eps.cost, [0, 0, 0, 0.5, 2]);
eq('faces', [F.FACES_TOTAL, F.FACES_PER, F.FACES.aug / F.FACES.train], [400, 5, 7]);
eq('faces errs', F.FACES.errs.map(e => e.v), [5.5, 3.7, 1.5, 2.7]);
eq('usps', [F.USPS_SUM, F.PIXELS], [9298, 256]);
eq('nist', [F.NIST.train, F.NIST.test], [60000, 10000]);
eq('genes', [F.GENES.probes, F.GENES.samples, F.COLON_N, F.GENES.colon.wrong], [97802, 30, 62, 6]);
eq('leuk', [F.GENES.leuk.train, F.GENES.leuk.test, F.GENES.leuk.voteRight + F.GENES.leuk.voteDeclined], [38, 34, 34]);
eq('scale', [F.SCALE_ENTRIES, F.SCALE.big, F.SCALE.dims], [256000000, 60000000, 34]);
eq('pause 3', [F.PAUSE3_SMALL, F.PAUSE3_BIG], [10000, 1e12]);
console.log(`${ok}/${ok} values check`);
