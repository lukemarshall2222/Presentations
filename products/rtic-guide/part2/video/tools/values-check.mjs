#!/usr/bin/env node
/* Asserts the video's values: src/values.json must equal check/values.json (written by check/check.py), the values
   the scenes show must be the source's, and no scene may type an output line, a size figure or a listing by hand.
   Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
const yes = (n, c) => { if (!c) throw new Error(`${n}: false`); ok++; };
eq("values.json is check.py's", a, b);
const V = JSON.parse(a), L = V.listings;
// outputs as the source prints them
eq('hardware.rs output', V.outputs.hardware, ['init', 'UART0 called 1 time', 'idle', 'UART0 called 2 times']);
eq('locals output', V.outputs.locals, ['bar: local_to_bar = 1', 'foo: local_to_foo = 1', 'idle: local_to_idle = 1']);
eq('idle / idle-wfi / init outputs', [V.outputs.idle, V.outputs['idle-wfi'], V.outputs.init], [['init', 'idle'], ['init', 'idle'], ['init']]);
eq('Stdout listing = locals output', L.stdout_locals.split('\n').slice(1), V.outputs.locals);
eq('S3.3 listing = locals output', L.out_locals.split('\n'), V.outputs.locals);
eq('S6.4 listing = command + hardware output', L.out_hardware.split('\n'), [V.commands.hardware, ...V.outputs.hardware]);
// commands
eq('plain command listing', L.run_locals, V.commands.plain_locals);
eq('--verbose inserts into the plain command', V.commands.locals.replace(' --verbose', ''), V.commands.plain_locals);
eq('size command listing', L.size.split('\n')[0], V.commands.size);
// the size table
const row = L.size.split('\n')[2].trim().split(/\s+/);
eq('size row', row.slice(0, 5), [V.size.text, V.size.data, V.size.bss, V.size.dec].map(String).concat(V.size.hex));
eq('dec = text + data + bss', V.size.text + V.size.data + V.size.bss, V.size.dec);
eq('hex = dec', parseInt(V.size.hex, 16), V.size.dec);
yes('flash under 1 kB', V.size.text + V.size.data < V.size.flashLimit);
// priorities
eq('default priorities', [V.priority.software, V.priority.hardware, V.priority.idle], [0, 1, 0]);
// the trace for S6.5
eq('trace segments', V.trace.segments.map(s => s[0]), ['init', 'uart0', 'idle', 'uart0', 'idle']);
eq('trace flag', V.trace.flag, [[1, 2], [4, 4]]);
// starting values and counters the scenes parse out of listings
eq('locals start at 0', ['foo', 'bar', 'idle'].map(n => new RegExp(`local_to_${n}: (\\d+)`).exec(L.common_init)[1]), ['0', '0', '0']);
eq('times starts at 0', /times: u32 = (\d+)/.exec(L.hw_task)[1], '0');
eq('verbose log holds Stdout and the three lines', V.log.slice(V.log.indexOf('Stdout:') + 1, V.log.indexOf('Stdout:') + 4), V.outputs.locals);
eq('18 listings', Object.keys(L).length, 18);
// no scene types an output line, a size figure or a listing line by hand
const scenes = readdirSync(join(root, 'src', 'scenes')).filter(f => f.endsWith('.tsx')).map(f => readFileSync(join(root, 'src', 'scenes', f), 'utf8')).join('\n');
const lits = [...V.outputs.hardware.filter(l => l.length > 8), ...V.outputs.locals, V.allOk, ...Object.values(V.commands), '604', '608', '0x260',
  ...Object.values(L).flatMap(t => t.split('\n')).map(l => l.trim()).filter(l => l.length > 12)];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const s of new Set(lits.filter(l => l.length >= 3 && l !== 'idle'))) yes(`not hand-typed in scenes: ${s.slice(0, 40)}`, !new RegExp(`(?<![A-Za-z0-9])${esc(s)}(?![0-9])`).test(scenes));
console.log(`${ok}/${ok} values check (check.py: ${V.checks} checks)`);
