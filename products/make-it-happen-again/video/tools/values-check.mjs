#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); every number said
   or shown is asserted here against the model or recomputed from it; the floor is checked against the memory map; the
   baked shaft is re-run; and no scene may hard-code a figure that values.json holds.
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
const hex = (s) => parseInt(s, 16);
const shown = all.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, ''); // scene source without comments

// scenes: one per beat, pauses in the four right places
eq('42 scenes', SCENES.length, 42);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
eq('pause beats', SCENES.filter(s => s.vo.includes('<gap 4>')).map(s => s.id), ['S0203', 'S0404', 'S0409', 'S0704']);

// the floor is the memory map: one square 256 B, columns of 16 squares, flash then RAM then bare concrete
const F = await import(join(root, 'src', 'floor.mjs'));
const M = V.map;
eq('square size', [F.SQ, F.ROWS, F.COL_BYTES], [M.sq, M.rows, M.colBytes]);
eq('bays', [F.FLASH_COLS * F.COL_BYTES, F.RAM_COLS * F.COL_BYTES, F.RAM_X * F.COL_BYTES], [M.flash.len, M.ram.len, M.ram.org]);
eq('bays in KB', [M.flash.len / 1024, M.ram.len / 1024], [M.flash.kb, M.ram.kb]);
eq('RAM is half the flash bay', F.RAM_COLS * 2, F.FLASH_COLS);
eq('plates', [hex(M.flash.orgHex), hex(M.flash.lenHex), hex(M.ram.orgHex), hex(M.ram.lenHex)], [M.flash.org, M.flash.len, M.ram.org, M.ram.len]);
eq('first RAM square', F.square(M.ram.org), M.ramSquare);
eq('the wrong dot', [hex(M.wrongDotHex), M.wrongDot / 1024, F.square(M.wrongDot)], [M.wrongDot, M.wrongDotKb, M.wrongSquare]);
yes('0x08000 is still flash', M.wrongDot < M.flash.org + M.flash.len);
eq('the dump corner', [M.ram.org + M.newRamLen, hex(M.dump.orgHex), hex(M.newRamLenHex)], [M.dump.org, M.dump.org, M.newRamLen]);
eq('nothing stranded', [M.dump.org + M.dump.len, M.ram.org + M.ram.len, hex(M.dump.endHex), hex(M.dump.lenHex)], [M.end, M.end, M.end, 256]);
eq('the corner is the last square of RAM', [F.square(M.dump.org), F.square(M.end - 1), M.dump.len], [M.dump.square, M.dump.square, M.sq]);
eq('regions tile RAM', [M.regions[0].org, M.regions.at(-1).end, M.regions.every((r, i) => !i || r.org === M.regions[i - 1].end)], [M.ram.org, M.end, true]);
for (const w of M.wander) eq(`wander ${w.hex}`, [hex(w.hex), F.square(w.addr)], [w.addr, w.square]);
yes('the first wander lands on bare concrete', M.wander[0].square[0] >= F.BARE_X); yes('the second in RAM', M.wander[1].square[0] >= F.RAM_X && M.wander[1].square[0] < F.BARE_X);
// the linker listings say the same addresses
const C = V.code;
yes('ld_simple puts the dot at 0x08000', C.ld_simple.includes(`. = ${M.wrongDotHex};`) && C.ld_simple.includes(`. = ${M.flash.orgHex};`));
yes('ld_memory: flash', C.ld_memory.includes(`ORIGIN = ${M.flash.orgHex}, LENGTH = ${M.flash.lenHex}`));
yes('ld_memory: RAM', C.ld_memory.includes(`ORIGIN = ${M.ram.orgHex}, LENGTH = ${M.ram.lenHex}`));
const carve = /LENGTH = (0x[0-9A-F]+)\n.*LENGTH = (0x[0-9A-F]+)/.exec(C.ld_carve);
eq('ld_carve lengths', carve && [hex(carve[1]), hex(carve[2])], [M.newRamLen, M.dump.len]);
yes('ld_carve hides the answer', C.ld_carve.includes('0x?????') && !C.ld_carve.includes(M.dump.orgHex));
yes('ld_dump and c_dump name the buffer', C.ld_dump.includes('_coredumpBuffer = .') && C.ld_dump.includes('NOLOAD') && C.c_dump.includes('&_coredumpBuffer'));
// the recorder's contents
const D = V.dumpStruct;
eq('nine fields of four', [D.fields.length * 4, D.offsets], [D.size, D.fields.map((_, i) => i * 4)]);
eq('36 of 256', [D.size, D.region], [36, M.dump.len]);
eq('the odds', D.odds, (2 ** 32).toLocaleString('en-US'));
yes('the key is not all zeros or all ones', hex(D.key) !== 0 && hex(D.key) !== 0xFFFFFFFF);
for (const f of D.fields) yes(`struct has ${f}`, C.struct.includes(f));
yes('struct defines the key', C.struct.includes(`#define COREDUMP_KEY ${D.key}`));
yes('map file example', /^0x[0-9A-F]{8}$/.test(V.mapfile.addr) && V.mapfile.fn.endsWith('()'));
// the stack's tide line
const W = V.hwm;
eq('high-water mark', [Math.max(...W.use), W.use.indexOf(Math.max(...W.use)), W.stack - W.mark, W.mark / W.stack * 100], [W.mark, W.peakAt, W.untouched, W.pct]);
eq('red zone pattern', [V.redzone.alt, V.redzone.altBits], ['0x' + 'A5'.repeat(4), (0xA5).toString(2).replace(/(\d{4})(\d{4})/, '$1 $2')]);
// the task's shaft, re-baked
const T = V.task;
eq('crates', [T.frame * T.fit <= T.stack, T.frame * (T.fit + 1), T.frame * (T.fit + 1) > T.stack], [true, T.over, true]);
const { bakeShaft, outcome } = await import(join(root, 'src', 'shaft.mjs'));
const out = outcome(bakeShaft(T), T);
eq('shaft: ten inside, the eleventh across the wall', [out.insideA, out.firstTenInA, out.eleventhInB, out.bStillInB], [T.fit, true, true, true]);
yes(`shaft: the neighbour's top crate is knocked (${out.bTopTiltDeg.toFixed(1)} deg)`, out.bTopTiltDeg > 10);
// faults and frames
eq('eight words stacked', [V.frame.length * 4, V.frame[V.pcIndex], V.pcIndex + 1], [V.frameBytes, 'pc', 7]);
eq('CFSR fields', [V.cfsr.memory, V.cfsr.bus, V.cfsr.usage], [[0, 8], [8, 8], [16, 16]]);
const UFSR = { UNDEFINSTR: 0, INVSTATE: 1, INVPC: 2, NOCP: 3, UNALIGNED: 8, DIVBYZERO: 9 };
for (const [k, f] of Object.entries(V.faults)) eq(`fault ${k}`, hex(f.cfsr), 2 ** (16 + UFSR[f.bit]));
eq('forced hard fault', hex(V.hfsrForced), 2 ** 30);
for (const l of V.lr) eq(`lr ${l.code}`, [(hex(l.code) & 15).toString(2).padStart(4, '0'), (hex(l.code) >> 2) & 1, l.stack], [l.nib, l.bit2, l.bit2 ? 'process' : 'main']);
eq('jumps land on even addresses', V.jumps.map(j => j.bit0), [0, 0]); eq('the instruction is even', hex(V.insn) & 1, 0);
const E = V.endian;
eq('four bytes from offset 1', E.bytes.slice(E.offset, E.offset + 4), E.taken);
eq('little and big endian', ['0x' + [...E.taken].reverse().join(''), '0x' + E.taken.join('')], [E.le, E.be]);
says('S0410', `Hex ${[...E.taken].reverse().map(x => x.split('').join(' ')).join(', ')}`);
eq('the bisect', (() => { let lo = 0, hi = V.bisect.n + 1; const m = []; while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); const bad = mid >= V.bisect.firstBad; m.push({mid, bad}); if (bad) hi = mid; else lo = mid; } return [m, lo, hi]; })(), [V.bisect.moves, V.bisect.lo, V.bisect.hi]);
eq('tries', V.bisect.moves.length, V.bisect.tries); yes('seven tries cover a hundred', 2 ** V.bisect.tries >= V.bisect.n);
eq('the name', [V.name.typed - V.name.len, V.name.ret, [...V.name.tiles].length], [4, [17, 18, 19, 20], V.name.typed]);
eq('div by zero', [V.div0.off, V.div0.on], [0, 'usage fault']);
eq('the log keeps two', V.log.filter(l => l.startsWith('hardfaults.c')).length, 2);
// figures spoken
says('S0303', 'hundred', 'seven tries'); says('S0404', 'Three of these four writes'); says('S0603', 'eight words', 'seventh, the program counter');
says('S0702', 'sixty-four kilobytes of flash at address zero', 'thirty-two of RAM at hex one zero zero zero zero');
says('S0703', 'Hex eight zero zero zero is thirty-two kilobytes in', 'RAM starts at hex one zero zero zero zero');
says('S0704', 'hex seven F zero zero bytes', 'hex one zero zero bytes long');
says('S0705', 'Hex one seven F zero zero', 'two hundred and fifty-six');
eq('spoken numbers match', [M.wrongDotKb, M.flash.kb, M.ram.kb, M.dump.len, M.newRamLenHex, M.dump.orgHex, M.ram.orgHex.replace(/^0x0+/, '')], [32, 64, 32, 256, '0x7F00', '0x17F00', '10000']);
// scenes read the rest from V
for (const n of ['0x17F00', '0x7F00', '0x18000', '0x010000', '0x08000', '0x10000', '0x0BADC04E', '4,294,967,296', '0x00001A3C', 'motor_update', 'DEADBEEF', '0xA5A5A5A5', '0xE0000000', '0xFFFFFFF9', '0xFFFFFFFD', '0xEEDDCCBB', '0xBBCCDDEE', '0x02000000', '0x19A00', '0x13600'])
  yes(`a scene hard-codes ${n}`, !shown.includes(n));
for (const n of ['768', '1,024', '1024', '528', '512', '36 of', '256 B']) yes(`a scene hard-codes ${n}`, !new RegExp(`(^|[^\\w.])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w])`).test(shown));
for (const f of files.filter(f => /^[a-j]\.tsx$/.test(f))) yes(`${f} reads V`, /\b(V|CODE)\.\w+/.test(src[f]));
// wording: nothing points at a source, and no people
const spoken = Object.values(vo).join(' ');
for (const w of ['the book', 'chapter', 'this page', 'next page', 'figure', 'series', 'video', 'interview', 'tutorial', 'introduction', 'the author'])
  yes(`narration says "${w}"`, !new RegExp(`\\b${w}s?\\b`, 'i').test(spoken));
eq('"section" only for the linker\'s sections', SCENES.filter(s => /\bsections?\b/i.test(vo[s.id])).map(s => s.id), ['S0702', 'S0705']);
for (const w of ['the book', 'chapter', 'Figure', 'the author', 'tutorial']) yes(`a scene shows "${w}"`, !shown.includes(w));
if (bad.length) { console.error(`${bad.length} FAILED, ${ok} passed\n` + bad.join('\n')); process.exit(1); }
console.log(`${ok}/${ok} values check`);
