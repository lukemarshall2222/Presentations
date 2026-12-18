#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py);
   the race, the stoplight's nine cells (the same written every way), the watchdog, the loop timings, the
   scheduler, the interrupts' rails, the crossroads and the six-loop table must be the outline's and the
   model's; every listing must equal the outline's block for its beat, character for character; and the
   scenes must read listings from values.json, never type them.
   Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = (...p) => readFileSync(join(root, ...p), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
const yes = (n, c) => { if (!c) throw new Error(n); ok++; };
const a = rd('src', 'values.json'), outline = rd('..', 'OUTLINE.md');
eq("values.json is check.py's", a, rd('..', 'check', 'values.json'));
const V = JSON.parse(a);
// the outline, cut into beats: 'S3.5' -> its text
const beats = {}; { const m = [...outline.matchAll(/^\*\*(S\d+\.\d+):/gm)]; m.forEach((x, i) => { beats[x[1]] = outline.slice(x.index, i + 1 < m.length ? m[i + 1].index : outline.indexOf('## Appendix A')); }); }
eq('beats', Object.keys(beats).length, 40);

// the race
eq('race verdicts', V.race.map(r => [r.slot, r.verdict]), [['before', 'merged'], ['between', 'lost'], ['after', 'kept']]);
eq('only a press in between is lost', V.race.filter(r => r.verdict === 'lost').length, 1);

// the stoplight: nine cells, three changes, the same in every way of writing it
const CY = { Red: ['Green', 'Red', 'Red'], Yellow: ['Yellow', 'Yellow', 'Red'], Green: ['Green', 'Yellow', 'Green'] };
eq('events', V.events, ['go', 'stop', 'timeout']);
V.states.forEach((s, i) => V.events.forEach((e, j) => eq(`cell ${s}/${e}`, V.cells[i][j], CY[s][j])));
eq('five ways', Object.keys(V.ways).length, 5);
for (const [w, t] of Object.entries(V.ways)) V.states.forEach((s, i) => V.events.forEach((e, j) => eq(`${w}: ${s}/${e}`, t[i][j], V.cells[i][j])));
eq('three real changes', V.cells.flatMap((r, i) => r.filter(c => c !== V.states[i])).length, 3);
const tbl = V.listings['S3.6'] || ''; // the C table must hold the same cells
for (const s of V.states) yes(`table listing names ${s}`, tbl.includes(`k${s}`));
{ const rows = [...tbl.matchAll(/\{\s*k?\w+,\s*(k\w+),\s*(k\w+),\s*(k\w+)\s*\}/g)]; eq("three table rows", rows.length, 3); rows.forEach((r, i) => eq(`table listing row ${i}`, r.slice(1, 4).map(x => x.replace(/^k|State$/g, '')), V.cells[i])); }

// the watchdog and the loops' arithmetic
const b = V.blocking;
eq('506 ms', [b.wait, b.lap], [b.write + b.toggle + b.delay, b.read + b.write + b.toggle + b.delay]);
yes('506 in the outline', beats['S5.2'].includes(`*${b.wait} ms*`) && beats['S5.2'].includes(`read ${b.read} ms, write ${b.write}, toggle ${b.toggle}, delay ${b.delay}`));
const T = V.sched.tasks, sum = T.reduce((x, q) => x + q.ms, 0);
yes('105 ms in the outline', beats['S5.6'].includes(`${T.map(q => q.ms).join(' + ')} = ${sum} ms`));
yes('the 100 ms dog bites, the 150 ms dog does not', V.sched.dogs[0] < sum && V.sched.dogs[1] > sum);
{ const last = V.sched.runs.filter(r => r[1] >= 400); eq('the last three runs are back to back', [last.length, last[0][1], last[0][2], last[1][2], last[2][2]], [3, 400, last[1][1], last[2][1], 400 + sum]); }
for (const r of V.sched.runs) eq(`run ${r[0]}@${r[1]} lasts its task's time`, r[2] - r[1], T.find(q => q.name === r[0]).ms);
for (const m of V.sched.moves) eq(`peg ${m[0]}@${m[1]} moves one period`, m[2] - m[1], T.find(q => q.name === m[0]).period);
{ const r = V.isr; r.forEach((q, i) => { yes(`interrupt ${i} starts when the last is done`, q[2] >= q[1] && (i === 0 || q[2] >= r[i - 1][3])); }); eq('the long copy makes two wait', r.filter(q => q[2] > q[1]).length, 2); }
eq('timer pets a hung system', V.watchdog.timer_period < V.watchdog.timeout, true);

// priority inversion: the high task waits out medium and low; the bars never overlap
{ const all = Object.values(V.inversion.bars).flat().sort((x, y) => x[0] - y[0]); all.forEach((q, i) => { if (i) eq(`inversion bar ${i} starts where the last ends`, q[0], all[i - 1][1]); }); eq('inversion total', all[all.length - 1][1], V.inversion.total); }

// the crossroads
eq('cycle', V.crossroads.cycle.join(' → '), beats['S6.2'].match(/\*(NS green[^*]*)\*/)[1]);
V.crossroads.lights.forEach(([n, e], i) => { yes(`step ${i}: one direction is red`, n === 'Red' || e === 'Red'); const c = V.crossroads.cycle[i]; eq(`step ${i} lights`, [n, e], c === 'all red' ? ['Red', 'Red'] : c.startsWith('NS') ? [c.slice(3)[0].toUpperCase() + c.slice(4), 'Red'] : ['Red', c.slice(3)[0].toUpperCase() + c.slice(4)]); });
eq('four lights, four sensors', [V.crossroads.lights_total, V.crossroads.sensors], [4, 4]);

// the six-loop table
eq('six loops', V.loops, [...beats['S5.9'].matchAll(/^\| (?!Loop|---)(.+?) \| (.+?) \| (.+?) \|$/gm)].map(m => m.slice(1, 4)));

// listings equal the outline's blocks, character for character; pseudocode keeps its words in order
const blocks = {}; for (const [k, t] of Object.entries(beats)) { const m = t.match(/```c\n([\s\S]*?)```/); if (m) blocks[k] = m[1].replace(/\n$/, ''); }
eq('listing beats', Object.keys(V.listings).sort(), Object.keys(blocks).sort());
for (const [k, l] of Object.entries(V.listings)) eq(`listing ${k} verbatim`, l, blocks[k]);
for (const [k, l] of Object.entries(V.pseudo)) for (const w of l.match(/[A-Za-z]{3,}( (inputs|outputs|LED|watchdog|interrupt|message))?/g)) yes(`pseudocode ${k}: "${w}" is in the outline`, outline.includes(w));

// scenes: every beat has one, each code pane is read from values.json, nothing is typed in
const dir = join(root, 'src', 'scenes'), files = readdirSync(dir).filter(f => f.endsWith('.tsx'));
const src = files.map(f => [f, readFileSync(join(dir, f), 'utf8')]), all = src.map(s => s[1]).join('\n');
const { SCENES } = await import(join(root, 'src', 'script.mjs'));
eq('scene ids are the outline beats', SCENES.map(s => s.id), Object.keys(beats).map(x => { const [c, n] = x.slice(1).split('.'); return `S${c.padStart(2, '0')}${n.padStart(2, '0')}`; }));
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
for (const [f, t] of src) {
  yes(`${f}: no inline code= strings`, !/<Code\b[^>]*code=["'`]/.test(t));
  for (const m of t.matchAll(/<Code\b[^>]*?code=\{([^}]+)\}/g)) yes(`${f}: <Code code={${m[1]}}> comes from values.json`, /^(LST|PSE)\('S\d\.\d'\)$/.test(m[1]) || /^\w+$/.test(m[1]));
}
for (const l of Object.values(V.listings).flatMap(l => l.split('\n').map(x => x.trim())).filter(l => l.length > 18)) yes(`scene sources do not type "${l}"`, !all.includes(l));
for (const n of [`${b.wait} ms`, `${sum} ms`]) yes(`scene sources do not type "${n}"`, !src.some(([, t]) => t.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '').includes(n)));
console.log(`${ok}/${ok} values check`);
