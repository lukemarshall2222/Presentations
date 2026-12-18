#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); every number said
   or shown is asserted here against the model or recomputed from it; the few figures typed into a scene's text must be the
   model's; every code listing on screen is the outline's, character for character; and no scene may hard-code a figure
   that values.json holds.
   Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0; const bad = [];
const yes = (n, c) => { if (!c) bad.push(n); else ok++; };
const eq = (n, x, y) => yes(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`, JSON.stringify(x) === JSON.stringify(y));
const near = (n, x, y, e = 1e-3) => yes(`${n}: ${x} is not ${y}`, Math.abs(x - y) <= e);
eq("values.json is check.py's", a, b);
const V = JSON.parse(a);
const { SCENES } = await import(join(root, 'src', 'script.mjs'));
const vo = Object.fromEntries(SCENES.map(s => [s.id, s.vo.replace(/\{[^}]*\}|<gap[^>]*>/g, '').replace(/\s+/g, ' ')]));
const says = (id, ...t) => t.forEach(x => yes(`${id} does not say "${x}"`, (vo[id] || '').includes(x)));
const files = readdirSync(join(root, 'src', 'scenes')).filter(f => f.endsWith('.tsx'));
const src = Object.fromEntries(files.map(f => [f, readFileSync(join(root, 'src', 'scenes', f), 'utf8')]));
const all = Object.values(src).join('\n');
const bare = all.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, ''); // no comments (code listings lose their C comments too)
const hex = x => '0x' + x.toString(16);

// scenes: one per beat, pauses in the four right places
eq('39 scenes', SCENES.length, 39);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
eq('pause beats', SCENES.filter(s => s.vo.includes('<gap 4>')).map(s => s.id), ['S0107', 'S0202', 'S0407', 'S0501']);

// code space
const F = V.flash, FN = V.functions;
eq('flash', [F.size, hex(F.size), F.ram, hex(F.ram), F.text, F.text + F.data, F.size - F.text - F.data], [32 * 1024, F.hex_size, 8 * 1024, F.hex_ram, parseInt(F.hex_text, 16), F.used, F.left]);
near('98.5% full', F.used / F.size * 100, F.pct, 0.05);
for (const k of FN.order) eq(`${k} size`, hex(FN[k]), FN.hex[k]);
near('2.9 times main', FN.signed_division / FN.main, FN.ratio, 0.05); eq('biggest last', FN.order.map(k => FN[k]), FN.order.map(k => FN[k]).sort((x, y) => x - y));
for (const r of V.scorecard) { eq(`${r.action}: total`, r.text + r.data, r.total); eq(`${r.action}: hex`, r.total.toString(16).toUpperCase(), r.hex); }
const base = V.stream[0]; eq('stream baseline', [base.code, base.data, base.free], [F.text, F.data, F.left]);
for (const s of V.stream) { eq(`${s.step}: free`, F.size - s.code - s.data, s.free); eq(`${s.step}: freed`, s.free - base.free, s.freed); }
yes('test code out freed over five thousand', V.stream[1].freed > 5000 && V.stream[1].freed < 6000); near('own abs() freed about two thousand', V.stream[3].freed, 2000, 150);
eq('the table freed forty more', V.stream[4].freed - V.stream[3].freed, 40); eq('stream ends where the scorecard ends', V.stream.at(-1).code + V.stream.at(-1).data, V.scorecard.at(-1).total);
const R = V.rodata; eq('rodata', [hex(R.main_str), R.main_str + R.aes_str > R.aes_buf], ['0x36', true]);
const ST = V.strap, used = ST.a.reduce((x, y) => x + y, 0); eq('fill to the next word', Math.ceil(used / ST.word) * ST.word - used, ST.fill);
const M = V.macros, cross = (m, f) => m.findIndex((x, i) => f[i] < x) + 1;
eq('macro +76 a use', [M.macro[1] - M.macro[0], M.macro[2] - M.macro[1]], [76, 76]); eq('function: 20 then about 40', [M.function[0], Math.round((M.function[2] - M.function[0]) / 20) * 10], [20, 40]);
eq('function smaller from 2 calls', cross(M.macro, M.function), 2); eq('at two: 76 against 60', [M.macro[1], M.function[1]], [76, 60]);
eq('-Os: tie at 1, function smaller from 2', [M['macro -Os'][0] === M['function -Os'][0], cross(M['macro -Os'], M['function -Os'])], [true, 2]);

// RAM
const H = V.heap; let free = [[0, H.size]]; const take = n => { const i = free.findIndex(([, l]) => l >= n); if (i < 0) return null; const [s, l] = free[i]; free[i] = [s + n, l - n]; return s; };
eq('ten, then five', [take(H.ten[1]), take(H.five[1])], [H.ten[0], H.five[0]]); free = [[H.ten[0], H.ten[1]], ...free].filter(([, l]) => l).sort((x, y) => x[0] - y[0]);
eq('free after', free, H.free_after); eq('pieces', free.map(([, l]) => l), H.pieces); eq('twenty-five free', H.pieces[0] + H.pieces[1], 25);
eq('no twenty in a row', [take(H.want), Math.max(...H.pieces) < H.want], [null, true]);
eq('heap table', [H.table.free, H.table.largest], [H.table.allocated.map(x => H.size - x), H.steps.map(s => s[2])]);
const RM = V.ram; eq('RAM', [RM.data + RM.bss, RM.size - RM.used, RM.size, hex(RM.data), hex(RM.bss)], [RM.used, RM.stack, F.ram, RM.hex_data, RM.hex_bss]);
eq('data is flash data', RM.data, F.data); eq('a quarter bigger', RM.example_used * 1.25, RM.example_need); yes('the margin fits the stack', RM.example_need < RM.stack);
eq('canary', RM.canary, '0xDEADC0DE');
const O = V.overlay, bufs = Object.values(O.buffers); eq('apart', bufs.reduce((x, y) => x + y) + O.other + O.stack, O.apart); eq('together', Math.max(...bufs) + O.other + O.stack, O.together);
eq('4 KB: apart no, together yes', [O.ram, O.apart > O.ram, O.together < O.ram], [4096, true, true]);
eq('frames', [V.frames.chain.length, V.frames.tail.length, V.frames.tail.every(x => x.includes('second') || V.frames.chain.includes(x))], [7, 4, true]);

// speed: finding the time
const IO = V.io_lines; eq('work', IO.read + IO.transform + IO.lcd, IO.work); eq('waits', IO.rounds.map(r => r.wait), IO.waits);
IO.rounds.forEach((r, i) => { if (i) eq(`round ${i} starts`, r.start, IO.rounds[i - 1].start + IO.rounds[i - 1].wait + IO.work); });
eq('total', IO.rounds.at(-1).start + IO.rounds.at(-1).wait + IO.work, IO.total); yes('the display write is most of every round', IO.lcd > IO.work / 2);
const TM = V.timer; eq('ten point four', Math.round(TM.total / TM.runs * 10) / 10, TM.each); yes('one run says ten', TM.one === Math.floor(TM.each));
const SF = V.sampling_face; eq('samples', Object.values(SF.counts).reduce((x, y) => x + y), SF.n); eq('the other count', Object.values(V.sampling).reduce((x, y) => x + y), SF.n);
for (const k of SF.order) { near(`${k} share`, SF.counts[k] / SF.n, SF.share[k], 0.006); eq(`${k} pct`, Math.round(SF.share[k] * 100), SF.pct[k]); }
eq('shares', Object.values(SF.pct).reduce((x, y) => x + y), 100); near('golden', SF.phi, (Math.sqrt(5) - 1) / 2, 1e-12);
yes('1.7 Hz lines up with neither', SF.others.every(o => o % SF.odd_hz !== 0 && Math.abs(o / SF.odd_hz - Math.round(o / SF.odd_hz)) > 0.05)); yes('2 Hz lines up', SF.others[0] % SF.ghost_hz === 0);

// speed: the display driver
const L = V.lcd; eq('pixels', L.w * L.h, L.px); eq('bytes', L.px * L.bpp / 8, L.bytes); eq('a select and release a byte', L.bytes * L.once, L.selects);
yes('a 16-bit length cannot count a whole screen', L.px > 0xffff && L.bytes > 0xffff);
eq('steps', [V.steps.index.length, V.steps.pointer.length], [16, 12]); eq('index steps repeat for the upper byte', V.steps.index.slice(0, 7).join(), V.steps.index.slice(7, 15).filter(s => s !== 'shift').join());
const U = V.unroll; eq('unroll', [U.body + U.overhead, 2 * U.per_byte, 2 * U.body + U.overhead, (U.before - U.after) / U.before * 100], [U.per_byte, U.before, U.after, U.pct]);
const UA = V.unrolled_all; eq('unrolled all', [UA.lines, UA.lines * UA.min_bytes_per_line], [L.bytes, UA.min_bytes]); near('9.4 flashes', UA.min_bytes / F.size, UA.flashes, 0.05);
const SX = V.sext; eq('sign extension', [parseInt(SX.byte, 2) << 24 >> 24, 2 ** 32 + SX.signed], [SX.signed, SX.unsigned]); yes('-1 < 1u is false', !(SX.unsigned < 1));

// the bit puzzle
const rev = x => { let y = 0; for (let i = 0; i < 8; i++) if (x & 1 << i) y |= 1 << 7 - i; return y; };
const up = x => '0x' + x.toString(16).toUpperCase().padStart(2, '0'), bin = x => x.toString(2).padStart(8, '0');
const BI = V.bits, x0 = parseInt(BI.x, 16); eq('B4 reversed', [up(rev(x0)), bin(x0), bin(rev(x0))], [BI.y, BI.x_bin, BI.y_bin]);
let v = x0; const steps = [[0x55, 0xAA, 1], [0x33, 0xCC, 2], [0x0F, 0xF0, 4]].map(([m, n, s]) => (v = ((v & m) << s) & 0xff | (v & n) >> s));
eq('swap steps', steps.map(up), BI.steps); eq('swap step bits', steps.map(bin), BI.step_bins);
eq('table', BI.table, Array.from({ length: 256 }, (_, i) => rev(i))); eq('table ends', [BI.table.slice(0, 4).map(up), BI.table.slice(-2).map(up)], [BI.table_head, BI.table_tail]);
eq('table[B4]', up(BI.table[x0]).slice(2), BI.table_b4);
const LG = V.legs; eq('legs', [LG.hours.map((h, i) => i ? h / LG.hours[i - 1] : 1), LG.saving.map((s, i) => s - (LG.saving[i - 1] || 0))], [[1, 2, 2, 2], [10, 10, 10, 10]]); eq('target leg', LG.target_leg, 2);

// figures spoken
says('S0102', 'hex eight thousand bytes: thirty-two kilobytes', 'RAM, the working memory, is eight', 'hex seven C C D, nearly thirty-two thousand', 'four hundred and ninety-five bytes');
says('S0103', 'five hundred and twenty-four bytes', 'nearly three times'); says('S0104', 'four-byte word');
says('S0105', 'over five thousand', 'freed two thousand', 'forty more'); says('S0107', 'seventy-six bytes', 'twenty for the first call', 'about forty for each call after');
says('S0108', 'Two. At one call the macro is smaller', 'seventy-six against sixty', 'tie at one call', 'from two on');
says('S0202', 'thirty bytes', 'ten, then five', 'ask for twenty', 'twenty-five bytes free'); says('S0203', 'Twenty-five bytes are free', 'ten and fifteen', 'no twenty in a row');
says('S0204', 'three hundred and twenty-four bytes', 'seven thousand and thirty-six', 'eight kilobytes', 'eight hundred and thirty-two'); says('S0205', 'hex dead code', 'a quarter bigger');
says('S0206', 'four parameters'); says('S0210', 'four kilobytes'); says('S0303', 'a thousand times', 'one run says ten', 'ten thousand, four hundred and thirty-five: ten point four each', 'ten ticks', 'zero');
says('S0304', 'one point seven times a second', 'ten and fifteen'); says('S0401', 'four wait states', 'four idle cycles'); says('S0402', 'eight-bit', 'thirty-two-bit', 'four billion');
says('S0403', 'Two hundred and forty by three hundred and twenty', 'sixteen bits', 'eight wires', 'a hundred and fifty-three thousand, six hundred bytes', 'two bytes');
says('S0405', 'sixteen steps become twelve'); says('S0406', 'seventy-six thousand times', 'sixteen-bit length'); says('S0407', 'about ten instructions', 'two of those');
says('S0408', 'About ten percent', 'twenty instructions', "eight, plus eight, plus the loop's two, once: eighteen", 'seventy-six thousand times');
says('S0409', 'a hundred and fifty-three thousand, six hundred times'); says('S0501', 'hex B four: one, zero, one, one, zero, one, zero, zero');
says('S0502', 'Hex two D: zero, zero, one, zero, one, one, zero, one', 'eight bits'); says('S0503', 'Three steps', 'two hundred and fifty-six bytes'); says('S0601', 'first ten percent', 'twice as long');
eq('spoken bits are the model', [BI.x_bin, BI.y_bin], ['10110100', '00101101']); eq('seventy-six thousand', Math.floor(L.px / 1000), 76); eq('four billion', Math.floor(SX.unsigned / 1e9), 4);

// figures typed as text in a scene are the model's
const typed = {
  's1a.tsx': ['(32 KB)', '(8 KB)', 'flash, 32 KB, to scale', '.rodata.str1.1  0x36  main.o', "'Flash  0x00000000  0x00008000  xr'", "'RAM    0x10000000  0x00002000  xrw'", "'.text  0x00000000  0x7ccd'",
    "'.text.Initialize     0x0000037c  0x7c   main.o'", "'.text.main           0x000003f8  0xb4   main.o'", "'.text.__bhs_ldivmod  0x00006ec0  0x20c  rtlib.o'"],
  's1b.tsx': [': about 76 B for each use', ': 20 B for one call, then about 40 B for each call after'],
  's2a.tsx': ['a heap of 30 bytes', 'lid pocket: RAM, 8 KB', '.data  0x10000000  ${RAM.hex_data}', '.bss  ${RAM.hex_bss}'],
  's2b.tsx': ['RAM: 4 KB ('], 's3.tsx': ['a 2 Hz camera'], 's4b.tsx': ["'32 KB'"], 's56.tsx': ['swaps: 3 steps', 'lookup table: one read, 256 B'],
};
for (const [f, l] of Object.entries(typed)) for (const t of l) yes(`${f} shows "${t}"`, src[f].includes(t));
eq('typed sizes', [F.size / 1024, F.ram / 1024, R.main_str, M.macro[1], M.function[0], H.size, O.ram / 1024, SF.ghost_hz, BI.steps.length, BI.table.length], [32, 8, 0x36, 76, 20, 30, 4, 2, 3, 256]);
eq('typed map lines', [F.hex_size, F.hex_ram, F.hex_text, FN.hex.Initialize, FN.hex.main, FN.hex.signed_division], ['0x8000', '0x2000', '0x7ccd', '0x7c', '0xb4', '0x20c']);

// code listings are the outline's, character for character
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
const blocks = [...outline.matchAll(/```c\n([\s\S]*?)\n```/g)].map(m => m[1]);
const listing = name => { const m = all.match(new RegExp(`const ${name} = ([\`'])([\\s\\S]*?)\\1;`)); return m ? m[2] : null; };
eq('outline code blocks', blocks.length, 11);
['LOGCODE', 'LOOPS_V1', 'LOOPS_V2', 'PROFILE', 'DRIVER', 'DRIVER2', 'DRIVER3', 'UNROLLED', 'LOOPREV', 'SWAPS', 'LOOKUP'].forEach((k, i) => eq(`${k} is the outline's block ${i + 1}`, listing(k), blocks[i]));
yes("MIN3 is the outline's", outline.includes('`' + listing('MIN3') + '`')); yes("LINE is the unrolled loop's", blocks[7].includes('    ' + listing('LINE')));

// scenes read the rest from V
for (const n of ['31,949', '31949', '7,036', '7036', '153,600', '153600', '307,200', '307200', '76,800', '76800', '4,294,967,295', '4294967295', '10,435', '10435', '4,864', '2,816', '5,320', '2,104', '8,192', '8192', '0x2D', '0xB4', '10110100', '00101101', '1011 0100', '0010 1101', 'DEADC0DE', '0x144', '0x1b7c', '10.4', '9.4 ', '98.5', '62%'])
  yes(`a scene hard-codes ${n}`, !bare.includes(n));
for (const f of files.filter(f => /^s[1-9]/.test(f))) yes(`${f} reads V`, /\bV\.\w+/.test(src[f]));

// wording: nothing points at a source; no people
const spoken = Object.values(vo).join(' ');
for (const w of ['the book', 'chapter', 'section', 'page', 'figure', 'series', 'the author', 'introduction', 'tutorial', 'interview', 'video', 'earlier', 'guide'])
  yes(`narration says "${w}"`, !new RegExp(`\\b${w}s?\\b`, 'i').test(spoken));
for (const w of ['the book', 'the author', 'tutorial', 'interview', 'Figure ', 'Table 11', 'p\\. \\d']) yes(`a scene shows "${w}"`, !new RegExp(w).test(bare));
if (bad.length) { console.error(`${bad.length} FAILED, ${ok} passed\n` + bad.join('\n')); process.exit(1); }
console.log(`${ok}/${ok} values check`);
