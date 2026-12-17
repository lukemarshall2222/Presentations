#!/usr/bin/env node
/* Checks the values the video shows. Usage: node tools/values-check.mjs
   1. every run in ../check/values.json (from check.py's Python Prolog) gives the same answers and status on the
      TypeScript engine the video ships (src/prolog.ts), and both Problem 3 trees come out node for node the same;
   2. every listing is, character for character, a passage of ../OUTLINE.md;
   3. every pane line the scenes print (src/values.ts paneText) appears in ../OUTLINE.md, apart from the extra
      runs the animations use, which are listed and checked against the engine only. */
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
const dir = mkdtempSync(join(tmpdir(), 'pab-values-'));
const entry = join(dir, 'entry.ts');
writeFileSync(entry, `export * from ${JSON.stringify(join(root, 'src', 'prolog.ts'))};\nexport * from ${JSON.stringify(join(root, 'src', 'values.ts'))};\n`);
const outfile = join(dir, 'bundle.mjs');
await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'error' });
const M = await import(pathToFileURL(outfile).href);
const { V } = M;
rmSync(dir, { recursive: true, force: true });
let ok = 0, n = 0;
const t = (name, good, extra = '') => { n++; if (good) ok++; else console.log('FAIL', name, extra); };

// 1. the TS engine agrees with the Python check
const py = s => s.map(x => x === 'yes' ? 'yes' : x.split(' ').map(b => b.replace('=', ' = ')).join(', '));
for (const [k, r] of Object.entries(V.runs)) {
  const a = M.ask(V.programs[r.prog], r.q, r.max);
  const got = a.sols.map(M.solText);
  t(`run ${k}`, JSON.stringify(got) === JSON.stringify(py(r.sols)) && a.status === r.status, `${JSON.stringify(got)} ${a.status} vs ${JSON.stringify(py(r.sols))} ${r.status}`);
}
for (const [k, tr] of Object.entries(V.trees)) {
  const nodes = M.memberTree(V.programs.member, tr.q);
  t(`tree ${k}`, JSON.stringify(nodes) === JSON.stringify(tr.nodes), JSON.stringify(nodes, null, 0));
}
// 2. listings are the outline's text
for (const [k, s] of Object.entries(V.listings)) t(`listing ${k} is in OUTLINE.md`, outline.includes(s));
// 3. pane lines: the ones the outline prints must match it
const norm = s => s.replace(/\s+/g, ' ');
const O = norm(outline);
const EXTRA = new Set(['a_pq', 'perm_e', 'mem_b', 'mem_gen', 'cl1', 'cl0', 'isc12', 'isc13', 'isc23', 'isc24', 'isc34', 'edges', 'sel3', 'isc14', 'isc234', 'perm11', 'takeout', 'evenaT', 'noguard', 'd_empty']);
for (const k of Object.keys(V.runs)) {
  if (EXTRA.has(k)) continue;
  for (const line of M.paneText(k)) {
    const ln = line.replace(/ ;$/, '');
    t(`pane ${k}: "${line}" in OUTLINE.md`, O.includes(norm(ln)), '');
  }
}
// 4. query lines: each run's query, as printed, is the outline's (full or with the graph shortened to G)
const nsp = s => s.replace(/\s+/g, '');
const OS = nsp(outline);
for (const k of Object.keys(V.runs)) {
  if (EXTRA.has(k)) continue;
  const q = M.queryText(k), qg = M.queryText(k, true);
  t(`query ${k} in OUTLINE.md`, OS.includes(nsp(q)) || OS.includes(nsp(qg)), '');
}
// 5. the clique card's lines (scenes/e.tsx cardClique) as the outline prints them
const vals = k => V.runs[k].sols.map(s => s.split('=')[1]);
const card = [
  [M.queryText('cl2', true), `C = ${vals('cl2').join(' ; ')} ; false.`],
  [M.queryText('cl3', true), `C = ${vals('cl3').join(' ; ')} ; false.`],
  [M.queryText('cl4', true), M.paneText('cl4')[0]],
  [M.queryText('cl123', true), 'true'],
  [M.queryText('cl213', true), M.paneText('cl213')[0]],
];
for (const [q, a] of card) t(`clique card: ${q} ${a}`, O.includes(norm(q.padEnd(27) + a)) || O.includes(norm(q + ' ' + a)), '');
// the unguarded run's ten answers, and the trees' leaves, as the outline describes them
t('noguard: [1,2] ×3, [1,3] ×2, [2,3] ×2', ['[1,2]', '[1,3]', '[2,3]'].map(x => V.runs.noguard.sols.filter(s => s === 'S=' + x).length).join() === '3,2,2');
t('counts', V.counts.perms === 6 && V.counts.sel2 === 6 && V.counts.noguard === 10 && V.counts.cl2 === 5 && V.counts.cl3 === 2 && V.counts.cl4 === 0 && V.counts.ordered3 === 24 && V.counts.sel3 === 4);
t('edges: 1-2 1-3 2-3 2-4 3-4', JSON.stringify(M.EDGES) === '[[1,2],[1,3],[2,3],[2,4],[3,4]]');
console.log(`${ok}/${n} value checks pass`);
process.exit(ok === n ? 0 : 1);
