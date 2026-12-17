#!/usr/bin/env node
/* Asserts the video's values: src/values.json must equal check/values.json (written by check/check.py), the
   outputs, counts and listings on screen must be the checked ones, and no scene may hard-code an output line,
   a listing line or a run command (they must come from values.ts). Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
const yes = (n, c) => { if (!c) throw new Error(n); ok++; };
eq('values.json is check.py\'s', a, b);
const V = JSON.parse(a);
// outputs as printed by the source (and reproduced by check.py's model)
eq('spawn output', V.out.spawn, ['init', 'foo']);
eq('spawn_loop output', V.out.spawn_loop, ['init', 'foo', 'idle', 'foo', 'idle', 'foo', 'idle']);
eq('spawn_err output', V.out.spawn_err, ['init', 'Cannot spawn a spawned (running) task!', 'foo']);
eq('spawn_arguments output', V.out.spawn_arguments, ['foo 1, 1']);
eq('zero-prio-task output', V.out.zero_prio, ['init', 'hello from async', 'hello from async2']);
eq('spawn_local prediction', V.out.spawn_local, ['Hello from task1!', 'Hello from task2!']);
eq('spawn results', [V.results.spawn_err, V.results.spawn_arguments], [['Ok', 'Err'], ['Ok', 'Err']]);
eq('arguments', V.args, [[1, 1], [1, 4]]);
eq('S0303 tally', V.foo_runs, 3);
eq('S0202 pause answer', [V.pause.prios, V.pause.need, V.pause.zero_need], [[1, 1, 2, 3], 3, 0]);
eq('S0203 too few', [V.too_few.dispatchers.length, V.too_few.need], [2, 3]);
eq('S0203 clash', V.clash.interrupt, 'UART0');
eq('S0201 example list covers 1-3', V.example.dispatchers.length, V.example.levels.length);
eq('lanes', V.lanes, ['UART0', 'UART1', 'SSI0', 'GPIOA', 'GPIOB', 'GPIOC']);
eq('defaults', V.defaults, { software: 0, hardware: 1 });
yes('static spawn of a local task rejected', V.local_static_spawn_rejected === true);
// listings: each is one of the outline's blocks, character for character
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
const blocks = [...outline.matchAll(/```(?:rust|console|text)\n([\s\S]*?)```/g)].map(m => m[1].replace(/\n$/, ''));
for (const [k, v] of Object.entries(V.listings)) yes(`listing ${k} is an outline block`, blocks.includes(v));
eq('listing count', Object.keys(V.listings).length, 10);
for (const [k, v] of Object.entries(V.out)) if (k !== 'spawn_local') yes(`output ${k} is an outline console block`, blocks.includes(v.join('\n')));
yes('spawn_local prediction is the outline text block', blocks.includes(V.out.spawn_local.join('\n')));
// nothing on screen is typed into a scene by hand
const scenes = readdirSync(join(root, 'src', 'scenes')).filter(f => f.endsWith('.tsx')).map(f => readFileSync(join(root, 'src', 'scenes', f), 'utf8')).join('\n');
// output lines as string literals or element text (short ones like 'foo' are also task names, so only quoted forms count)
for (const l of new Set(Object.values(V.out).flat())) yes(`output not hard-coded in a scene: ${l}`, !new RegExp(`(^|[^a-z])t: ['"]${l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]${l.length >= 8 ? '|>' + l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '<' : ''}`).test(scenes) && (l.length < 8 || !scenes.includes(l)));
// listing lines of any length worth typing
for (const l of new Set(Object.values(V.listings).flatMap(l => l.split('\n').map(s => s.trim()).filter(s => s.length >= 14)))) yes(`listing line not hard-coded in a scene: ${l}`, !scenes.includes(l));
yes('no run command hard-coded', !scenes.includes('cargo xtask'));
console.log(`${ok}/${ok} values check`);
