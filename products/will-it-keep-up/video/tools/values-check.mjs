#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); every number said
   or shown is asserted here against the model or recomputed from it; the few figures typed into a scene's text must be the
   model's; and no scene may hard-code a figure that values.json holds.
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

// scenes: one per beat, pauses in the four right places
eq('39 scenes', SCENES.length, 39);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
eq('pause beats', SCENES.filter(s => s.vo.includes('<gap 4>')).map(s => s.id), ['S0103', 'S0403', 'S0606', 'S0701']);

// buttons
eq('matrix', [V.matrix.rows, V.matrix.cols, V.matrix.rows * V.matrix.cols, V.matrix.rows + V.matrix.cols], [4, 3, V.matrix.n, V.matrix.wires]);
eq('the pressed key', V.matrix.keys[V.matrix.hit[0]][V.matrix.hit[1]], V.matrix.hitKey);
eq('its scan', V.matrix.scan.map((r, i) => r.length ? i : -1).filter(i => i >= 0), [V.matrix.hit[0]]);
eq('Charlieplexing', [V.charlie.wires ** 2 - V.charlie.wires, V.charlie.pairs.length, V.charlie.square], [V.charlie.n, 12, 16]);
eq('ghost key closes the rectangle', V.ghost.pressed.map(String).includes(String([0, 0])) && !V.ghost.pressed.map(String).includes(String(V.ghost.ghost)), true);
// digits
eq('seven segments, both orders', V.seg.orders.map(o => o.hex), ['0x79', '0x4F']);
for (const o of V.seg.orders) { eq(`${o.hex} bits`, parseInt(o.bits.join(''), 2), parseInt(o.hex, 16)); eq(`${o.hex} segments`, o.names.filter((_, i) => o.bits[i]).sort(), V.seg.on); }
const c = V.calc;
eq('81 things', c.buttons + c.digits * c.bars + c.points, c.things); eq('25 wires', c.buttonWires + c.screenWires, c.wires);
eq('wires', [c.buttonGrid[0] + c.buttonGrid[1], c.screenGrid[0] + c.screenGrid[1], c.buttonGrid[0] * c.buttonGrid[1] - c.buttons], [c.buttonWires, c.screenWires, c.spare]);
// pictures
eq('sizes', V.sizes.bolts.map(x => x.bytes), [8, 64, 3968, 240 * 320 * 3]); eq('bolts to scale', V.sizes.bolts.map(x => x.w * x.h), V.sizes.bolts.map(x => x.bytes));
eq('225 KB', V.sizes.screen / 1024, V.sizes.screenKB); eq('font', [V.sizes.font1, V.sizes.font8], [62 * 8, 62 * 64]);
eq('RLE', V.rle.runs.map(([l, n]) => l.repeat(n)).join(''), V.rle.flat); eq('RLE short', V.rle.runs.map(r => r.join('')).join(' '), V.rle.short);
eq('RLE bytes', [V.rle.b1, V.rle.b3, V.rle.speckB], [[9, 2 * 3], [27, 4 * 3], [9, 2 * 9]]);
yes('flyweight: more requests than cards', V.cards.nLetters > V.cards.letters.length); eq('e is kept once', [...V.cards.text].filter(x => x === 'e').length, V.cards.es);
// memory
eq('sector', V.sector.side ** 2, V.sector.skeins); eq('sector KB', V.sector.skeins / 1024, V.sector.kb);
eq('font bytes', [V.font.chars * V.font.w * V.font.h * V.font.bits / 8, V.font.chars * 8 * 6], [V.font.bytes, V.font.tiny]); near('220 KB', V.font.bytes / 1024, V.font.kb, 0.5); near('4.4 KB', V.font.tiny / 1024, V.font.tinyKB, 0.05);
let off = 0; for (const it of V.pack.items) { eq(`${it.id} starts`, it.start, off); off += it.bytes; } eq('pack total', off, V.pack.total);
const last = {}; V.kv.writes.forEach(([k], i) => { last[k] = i; }); eq('key-value: live entries', Object.values(last).sort((x, y) => x - y), V.kv.live); eq('key-value: the new sector', V.kv.live.map(i => V.kv.writes[i]), V.kv.fresh); eq('boots reads', V.kv.fresh.find(e => e[0] === 'boots')[1], '43');
eq('wear', [Math.floor(V.wear.life / 3600), Math.round(V.wear.life % 3600 / 60)], [V.wear.h, V.wear.m]); near('157 each', V.wear.life / V.wear.sectors, V.wear.each, 1);
eq('U to W', [String.fromCharCode(parseInt(V.wear.u, 2)), String.fromCharCode(parseInt(V.wear.w, 2))], ['U', 'W']); eq('one bit', [...V.wear.u].filter((x, i) => x !== V.wear.w[i]).length, 1);
eq('erase', V.erase.rate * V.erase.ms / 1000, V.erase.samples); eq('rollover', V.erase.rollover, 2 ** 32 - 1); eq('49 days', Math.floor(2 ** 32 / 86400000), V.erase.days);
eq('journal', V.journal.log.filter(([w, n]) => w === 'erasing' && !V.journal.log.some(([x, m]) => x === 'done' && m === n)).map(e => e[1]), V.journal.redo);
// sensors
eq('ADC', [V.adc.samples, V.adc.halved], [[1, 3, 3, 2, 3], [0, 1, 1, 1, 1]]); eq('halved', V.adc.samples.map(x => x >> 1), V.adc.halved);
eq('samples are the curve, rounded', [6, 18, 30, 42, 54].map(i => Math.round(V.adc.curve[i])), V.adc.samples); eq('levels', [2 ** 8, 2 ** 16], [V.levels.a[1], V.levels.b[1]]);
// flow
const L = V.latency; eq('17 ticks', L.waitA + L.waitB, L.tick); eq('waits', [L.a - 1, L.b - 1], [L.waitA, L.waitB]); near('0.385 ms', L.tick / L.rate * 1000, L.ms, 5e-4);
eq('rooms full at 17 and not before', [L.fill[17], L.fill[16][1] < L.b, L.fill[2]], [[3, 16], true, [3, 1]]);
eq('240 ms', 60000 / V.heart.bpm, V.heart.minGap); yes('a beat is on the edge', V.heart.beats.includes(V.heart.cut)); yes('the overlap holds it', V.heart.caught[0] < V.heart.cut && V.heart.cut < V.heart.caught[1]); eq('windows are 240 long', [...V.heart.windows, ...V.heart.overlap].every(([x, y]) => y - x === V.heart.minGap), true);
yes('each room makes the cart worse', V.cart.worst.every((w, i) => !i || w > V.cart.worst[i - 1]));
// sums
const R = V.rate; eq('rate', [R.hz * R.channels * R.bits, R.b / 8, R.B * R.seconds], [R.b, R.B, R.burst]); near('2.8 MHz', R.b / 1e6, R.mhz, 0.05); near('1.35 MB', R.burst / 1024 / 1024, R.burstMB, 0.005); near('1.49 rolls', R.trunk / R.B, R.fit, 1e-3); eq('512 KB', R.trunk, 512 * 1024);
const B = V.bus; eq('bus', [B.hz / 8, R.B, B.disp[0] * B.disp[1] * B.disp[2]], [B.B, B.in, B.screen]); near('store', R.hz * 2 * 2 * 1.1, B.store, 0.5);
[B.in, B.store, B.screen].forEach((x, i) => { near(`bus share ${i}`, x / B.B * 100, B.exact[i], 1e-3); near(`bus share ${i} shown`, B.exact[i], B.pct[i], 0.05); }); near('18.2%', (B.in + B.store + B.screen) / B.B * 100, B.sum, 0.05);
eq('flash', [V.flash.erase + V.flash.write, V.flash.busy + V.flash.extra, V.flash.busy / 10], [V.flash.busy, V.flash.over, V.flash.pct]); eq('64 Mb', V.mb.Mb / 8, V.mb.MB);
// figures spoken
says('S0103', 'three'); says('S0202', 'Seventeen', 'eighty-one things'); says('S0302', 'Two hundred and twenty-five'); says('S0404', 'two hundred and twenty'); says('S0406', 'ten thousand', 'under three hours');
says('S0407', 'five hundred'); says('S0502', 'two hundred and fifty-six', 'sixty-five thousand'); says('S0605', 'two hundred and forty milliseconds'); says('S0607', 'Seventeen'); says('S0702', 'Three hundred and fifty-two thousand, eight hundred', 'two point eight megahertz', 'one point three five megabytes'); says('S0703', 'eighteen percent'); says('S0704', 'eight hundred and thirty milliseconds');
// figures typed as text in a scene are the model's
const typed = { 'b.tsx': ['about 4 KB', 'the whole font, 4 KB', '240 × 320 × 3 B', 'a 240 × 320 colour screen, three bytes a dot', 'a 62-character font'], 'g.tsx': ['512 KB of RAM', 'one shared 100 MHz bus', '2 channels + 10%'] };
for (const [f, l] of Object.entries(typed)) for (const t of l) yes(`${f} shows "${t}"`, src[f].includes(t));
near('about 4 KB', V.sizes.font8 / 1024, 4, 0.2); eq('100 MHz', B.hz, 100e6);
// scenes read the rest from V
for (const n of ['352800', '352,800', '2,822,400', '2822400', '194040', '194,040', '1728000', '1,728,000', '18.2', '1.35 MB', '0.385', '1,080', '65,536', '65536', '4,294,967,295', '4294967295', '225600', '230400', '44100', '44,100', '1.49', '13.8', '0x79', '0x4F', 'WWWWBBWWW', 'W4 B2 W3']) yes(`a scene hard-codes ${n}`, !all.includes(n));
for (const f of files.filter(f => /^[a-h]\.tsx$/.test(f))) yes(`${f} reads V`, /\bV\.\w+/.test(src[f]) || f === 'h.tsx');
// wording: nothing points at a source
const spoken = Object.values(vo).join(' ');
for (const w of ['the book', 'guide', 'documentation', 'chapter', 'section', 'this page', 'next page', 'figure', 'series', 'video', 'interview']) yes(`narration says "${w}"`, !new RegExp(`\\b${w}s?\\b`, 'i').test(spoken));
if (bad.length) { console.error(`${bad.length} FAILED, ${ok} passed\n` + bad.join('\n')); process.exit(1); }
console.log(`${ok}/${ok} values check`);
