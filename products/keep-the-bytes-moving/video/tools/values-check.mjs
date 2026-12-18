#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py);
   the waveforms, registers, flags, ratios, thresholds and ring positions the scenes draw are recomputed
   here and compared; every listing must equal the outline's block for its beat, character for character;
   and every number typed into a scene as text must be the model's.
   Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const a = readFileSync(join(root, 'src', 'values.json'), 'utf8'), b = readFileSync(join(root, '..', 'check', 'values.json'), 'utf8');
let ok = 0;
const eq = (n, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${n}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`); ok++; };
const yes = (n, c) => { if (!c) throw new Error(n); ok++; };
const near = (n, x, y, e = 1e-6) => yes(`${n}: ${x} != ${y}`, Math.abs(x - y) <= e);
eq("values.json is check.py's", a, b);
const V = JSON.parse(a);
const bits = n => Array.from({ length: 8 }, (_, i) => (n >> (7 - i)) & 1);
const num = bs => parseInt(bs.join(''), 2);

// characters and waveforms
for (const [ch, v] of Object.entries(V.bytes)) { eq(`bits of ${ch}`, v.bits, bits(ch.charCodeAt(0))); eq(`hex of ${ch}`, v.hex, '0x' + ch.charCodeAt(0).toString(16).toUpperCase()); }
const frame = ch => [0, ...bits(ch.charCodeAt(0)).reverse(), 1];
eq('the frame for H: start, last bit first, stop', V.frameH, frame('H'));
eq("the frames for 'hi!'", V.frames_hi, [...'hi!'].map(frame));
eq('the Hel trace', V.trace_hel, [...'Hel'].flatMap(c => bits(c.charCodeAt(0))));
eq('the UU3 trace', V.trace_uu3, [...'UU3'].flatMap(c => bits(c.charCodeAt(0))));
eq('UU is a clock', V.trace_uu3.slice(0, 16), V.clock.slice(0, 16));
eq('3 is a clock at half the speed', V.trace_uu3.slice(16), V.clock.slice(0, 4).flatMap(x => [x, x]));
// serial sums
eq('19,200 baud', [V.baud, V.bytes_s, V.overhead], [19200, 1920, 20]);
near('Ethernet to serial', V.eth_ratio, V.eth_bytes_s / V.bytes_s); yes('over 5,700 to 1', V.eth_ratio > 5700 && V.eth_ratio < 5800);
near('3 V lost (m)', V.cable.low_lost_m, V.cable.loss_m * Math.log(V.cable.low_v / V.cable.readable_v), 0.01);
near('12 V left at the end', V.cable.high_at_end_v, V.cable.high_v * Math.exp(-V.cable.end_m / V.cable.loss_m), 0.01);
// SPI: the swap, tick by tick
for (const [n, st, x, y] of [['swap', V.spi.states, 0x48, 0x53], ['send FF', V.spi.ff, 0xff, 0x2e]]) {
  let A = bits(x), B = bits(y);
  for (let k = 0; k <= 8; k++) { eq(`${n} after ${k} ticks`, st[k], [A, B]); const [p, q] = [A[0], B[0]]; A = [...A.slice(1), q]; B = [...B.slice(1), p]; }
}
eq('SPI bytes', [V.spi.tx, V.spi.rx, V.spi.rx2].map(Number), [0x48, 0x53, 0x2e]);
eq('bit-bang', [V.bitbang.per_byte, V.bitbang.timer_mhz], [8 * V.bitbang.per_bit, V.bitbang.per_bit * V.bitbang.spi_mhz]);
// I2C: start, address, write, acknowledge, two bytes, stop
const F = V.i2c.flags;
eq('I2C flags', F.map(f => f[0]).join(''), `S${V.i2c.addr}WA${bits(0x48).join('')}A${bits(0x69).join('')}AP`);
yes('the device answers every ninth flag', F.every(([, who], i) => (who === 'p') === (i % 9 === 0 && i > 0 && i < F.length - 1)));
yes('one flipped digit', [...V.i2c.flipped].filter((c, i) => c !== V.i2c.plates[7][i]).length === 1 && V.i2c.plates[7] === V.i2c.plates[6]);
near('I2C KB a second', V.i2c.kb, 100000 / 9 / 1000, 0.05);
// parallel
const px = V.screen.w * V.screen.h * V.screen.bpp;
eq('a picture', V.screen.kb, px / 1024); eq('MB a second', V.screen.mb_s, Math.round(px * V.screen.fps / 2 ** 20));
yes('Mb a second, per wire', Math.abs(V.screen.mbit_s - px * V.screen.fps * 8 / 2 ** 20) < 1 && V.screen.per_wire === Math.round(V.screen.mbit_s / 8));
eq('port OR', num(V.port.ored), num(V.port.old) | num(V.port.data)); eq('port cleared', num(V.port.cleared), num(V.port.old) & ~0xff); eq('port right', num(V.port.right), num(V.port.data));
near('card marker', V.card.total, V.card.rare * V.card.times, 0.01);
// FIFO
near('bytes to wait for', V.fifo.need, V.fifo.response_us / V.fifo.us_per_byte); eq('threshold', V.fifo.threshold, Math.ceil(V.fifo.need)); eq('half', V.fifo.half, V.fifo.size / 2); near('us a byte', V.fifo.us_per_byte, 8 / 10);
// snowballs true to scale by area; the typed labels of S0607
const sn = V.snow.rows;
eq('times less', sn.map(r => r.times), [1, 32, 256, 16384]);
for (const r of sn) near(`area of ${r.k}`, (sn[0].r / r.r) ** 2, r.times, 1e-6 * r.times);
const word = v => v >= 1e6 ? `${+(v / 1e6).toFixed(2)} million` : `${v >= 1e5 ? Math.floor(v / 1e3) : +(v / 1e3).toFixed(1)} thousand`;
const src = Object.fromEntries(readdirSync(join(root, 'src', 'scenes')).filter(f => f.endsWith('.tsx')).map(f => [f, readFileSync(join(root, 'src', 'scenes', f), 'utf8')]));
const all = Object.values(src).join('\n');
const vals = /const val = \[(.*?)\];/.exec(src['f.tsx'])[1].split(', ').map(s => s.slice(1, -1));
eq('S0607 table', vals, sn.map(r => word(r.v)));
// the ring: every snapshot's length is (write - read) & 7, its full chairs run from read to write
const N = 8, check = (n, s, full8) => {
  for (const [k, p] of Object.entries(s.pos)) eq(`${n}: ${k} on its chair`, s.at[k], p % N);
  eq(`${n}: full chairs`, s.full, Array.from({ length: s.pos.write - s.pos.read }, (_, i) => (s.pos.read + i) % N));
  if (!full8) eq(`${n}: length`, s.full.length, (s.at.write - s.at.read) & (N - 1));
};
V.ring_run.forEach((s, i) => check(`run ${i}`, s)); V.ring_fill.forEach((s, i) => check(`fill ${i}`, s, i === 8)); V.ring_gap.forEach((s, i) => check(`gap ${i}`, s)); check('wrapped', V.ring_wrapped);
check('write 0', V.ring_write[0]); check('write 2', V.ring_write[2]); eq('the item sits before the hand moves', [V.ring_write[1].pos.write, V.ring_write[1].full], [V.ring_write[0].pos.write, V.ring_write[2].full]);
eq('full looks like empty', V.ring_fill[0].at, V.ring_fill[8].at);
yes('the gap stays', V.ring_gap.every(s => s.full.length <= 7 && !s.full.includes((s.at.read + 7) % 8)));
eq('(5 - 6) & 7', [num(V.stencil.ones), num(V.stencil.mask), num(V.stencil.seven), V.stencil.len], [(5 - 6) & 255, 7, ((5 - 6) & 255) & 7, 7]);
eq('the cells S0706 ropes off', [V.three.in_use, V.three.waiting], [[1, 2, 3], [4, 5, 6]]);
eq('free, read, write', [V.three.free, V.three.read, V.three.write], [1, 4, 7]);
for (const { t, pos: p } of V.pipe) yes(`pipe ${t}: the hands never pass`, p.free <= p.processed && p.processed <= p.read && p.read <= p.write && p.write < p.free + N);
eq('a turn and a half', V.pipe.at(-1).pos.write - V.pipe[0].pos.write, 12);
V.samples.forEach((s, k) => near(`sample ${k}`, s, Math.sin(2 * Math.PI * k / 12), 1e-4));
// listings equal the outline's blocks, character for character, and panes show nothing else
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');
let beat = null; const blocks = {};
for (const m of outline.matchAll(/^\*\*(S\d+\.\d+)|^```c\n([\s\S]*?)```/gm)) { if (m[1]) beat = m[1]; else blocks[beat] = m[2].replace(/\n$/, ''); }
eq('listing beats', Object.keys(V.listings).sort(), Object.keys(blocks).sort());
for (const [k, l] of Object.entries(V.listings)) { eq(`listing ${k} verbatim`, l, blocks[k]); yes(`listing ${k} is shown`, all.includes(`LST('${k}')`)); for (const ln of l.split('\n').filter(x => x.trim().length > 12)) yes(`no scene types "${ln.trim()}"`, !all.includes(ln.trim())); }
for (const [f, s] of Object.entries(src)) for (const m of s.matchAll(/<Code\b[\s\S]*?code=\{(.+?)\}\s/g)) yes(`${f}: <Code> reads a listing`, /^LST\('S\d\.\d'\)$/.test(m[1]) || new RegExp(`\\b${m[1]} = LST\\(`).test(s));
// the numbers typed as words in statements
for (const [n, t, c] of [['S0604 10 MHz sum', '10 MHz → 1.25 MB a second', V.fifo.mbs === 1.25], ['S0604 answer', '<b>3 µs</b>', V.fifo.response_us === 3], ['S0605 sum', '3 ÷ 0.8 = 3.75', V.fifo.need === 3.75], ['S0605 bars', '4 bytes: 3.2 µs', Math.abs(V.fifo.last_us - 3.2) < 1e-9], ['S0203 ratio', '5,700 to 1', V.eth_ratio > 5700], ['S0703 seven', '<b>7 of 8</b>', V.ring_gap[0].full.length === 7]]) yes(`${n}: "${t}"`, c && all.includes(t));
console.log(`${ok}/${ok} values check`);
