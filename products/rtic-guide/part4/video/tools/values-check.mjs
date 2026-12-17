#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py);
   the outputs, ceilings, priorities, strip and refused declarations the scenes show must be the model's;
   every listing must equal the outline's block for its beat, character for character; and the scene
   sources must not hard-code any printed output or listing text (they read them from values.json).
   Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
const yes = (n, c) => { if (!c) throw new Error(n); ok++; };
eq("values.json is check.py's", a, b);
const V = JSON.parse(a);

// printed outputs (as the source prints them)
eq('lock output', V.lock.output, ['A', 'B - shared = 1', 'C', 'D - shared = 2', 'E']);
eq('multilock output', V.multilock.output, ['Multiple locks, s1: 1, s2: 1, s3: 1']);
eq('only-shared output', V['only-shared-access'].output, ['bar(key = 0xdeadbeef)', 'foo(key = 0xdeadbeef)']);
eq('lock-free output', V['lock-free'].output, ['  foo = 1', '  bar = 2']);
eq('locals output', V.locals.output, ['bar: local_to_bar = 1', 'foo: local_to_foo = 1', 'idle: local_to_idle = 1']);
eq('destructure output', V.destructure.output, ['bar: a = 0, b = 1, c = 2', 'foo: a = 0, b = 1, c = 2']);
eq('static queue output', V['static-resources-in-init'].output, ['received message: 1', 'received message: 2', 'received message: 3']);
// the pause answers are the consoles shown after each countdown
eq('S3.4 answer', V.consoles['S3.4'].lines, V.pauses['S3.4']);
eq('S4.2 answer', V.consoles['S4.2'].lines, V.pauses['S4.2']);
eq('S5.3 answer', V.consoles['S5.3'].lines, V.pauses['S5.3']);
for (const [beat, c] of Object.entries(V.consoles)) {
  eq(`console ${beat} command`, c.cmd, `$ cargo xtask qemu --verbose --example ${c.example}`);
  eq(`console ${beat} lines`, c.lines, V[c.example].output);
}
// small numbers drawn in the kitchen
eq('ceilings', [V.lock.ceiling, V.ceilings['lock.shared'], V.ceilings['lock-free.counter'], V.ceilings.multilock], [2, 2, 1, 0]);
eq('lock priorities', V.lock.priorities, { foo: 0, bar: 2, baz: 3 });
eq('defaults', V.defaults, { software: 0, hardware: 1, idle: 0 });
eq('lock-free priorities', V.priorities['lock-free'], { foo: 1, bar: 1 });
eq('only-shared priorities', V.priorities['only-shared-access'], { foo: 0, bar: 2 });
eq('locals counters', [V.locals.initial, V.locals.final], [{ local_to_foo: 0, local_to_bar: 0, local_to_idle: 0 }, { local_to_bar: 1, local_to_foo: 1, local_to_idle: 1 }]);
eq('multilock 0 -> 1', [V.multilock.before, V.multilock.after], [[0, 0, 0], [1, 1, 1]]);
eq('lock-free counts', V['lock-free'].counts, [1, 2]);
eq('destructure a b c', V.destructure.abc, [0, 1, 2]);
eq('queue messages', V['static-resources-in-init'].messages, [1, 2, 3]);
eq('key', V['only-shared-access'].key, '0xdeadbeef');
eq('cold open', [V.lost_update.start, V.lost_update.lost, V.lost_update.right, V.lost_update.plates, V.lost_update.ceiling], [5, 4, 3, 2, 2]);
// the strip (S0305): levels in order, prints in order, C above the ceiling
eq('strip levels', V.lock.strip.map(g => `${g.task}@${g.level}`), ['foo@0', 'foo@2', 'baz@3', 'foo@2', 'foo@0', 'bar@2', 'foo@0']);
eq('strip prints', V.lock.strip.flatMap(g => g.events.filter(e => e[0] === 'print').map(e => e[1])), V.lock.output);
eq('strip instant (bar preempts as foo drops)', V.lock.strip.map((g, i) => g.instant ? i : -1).filter(i => i >= 0), [4]);
// refused declarations (S0601): four, each with a model error
eq('refused count', V.refused_shown.length, 4);
for (const r of V.refused_shown) yes(`refused '${r.title}' has an error`, r.error.length > 0);
// listings equal the outline's blocks, character for character
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
let beat = null; const blocks = {};
for (const m of outline.matchAll(/^\*\*(S\d+\.\d+)|^```rust\n([\s\S]*?)```/gm)) { if (m[1]) beat = m[1]; else blocks[beat] = m[2].replace(/\n$/, ''); }
eq('listing beats', Object.keys(V.listings).sort(), Object.keys(blocks).sort());
for (const [k, l] of Object.entries(V.listings)) eq(`listing ${k} verbatim`, l.text, blocks[k]);
// scenes read outputs and listings from values.json: no printed line or listing line is typed into a scene
const scenes = readdirSync(join(root, 'src', 'scenes')).filter(f => f.endsWith('.tsx')).map(f => readFileSync(join(root, 'src', 'scenes', f), 'utf8')).join('\n');
const printed = Object.values(V.consoles).flatMap(c => c.lines.map(l => l.trim())).filter(l => l.length > 3);
for (const l of new Set(printed)) yes(`scene sources do not hard-code "${l}"`, !scenes.includes(l));
// every code pane shows a listing read with LST() from values.json (needles used to find lines are fine)
for (const f of readdirSync(join(root, 'src', 'scenes')).filter(f => f.endsWith('.tsx'))) {
  const src = readFileSync(join(root, 'src', 'scenes', f), 'utf8');
  for (const m of src.matchAll(/<Code\b[^>]*?code=\{(\w+)\}/g)) yes(`${f}: <Code code={${m[1]}}> is a listing from values.json`, new RegExp(`const ${m[1]} = LST\\(`).test(src));
  yes(`${f}: no inline code= strings`, !/<Code\b[^>]*code=["'`]/.test(src));
}
console.log(`${ok}/${ok} values check`);
