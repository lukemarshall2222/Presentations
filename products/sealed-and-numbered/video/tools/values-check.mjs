#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); every number said
   or shown is asserted here against the model or recomputed from it; the few figures typed into a scene's text must be the
   model's; and no scene may hard-code a figure that values.json holds.
   Run: node tools/values-check.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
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
const sum = l => l.reduce((x, y) => x + y, 0);

// numbers as the narrator says them (British "and")
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const w99 = n => n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
const w999 = n => n < 100 ? w99(n) : ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + w99(n % 100) : '');
const words = n => n >= 1e6 && n % 1e6 === 0 ? w999(n / 1e6) + ' million' : n >= 1000 ? w999(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + w999(n % 1000) : '') : w999(n);
const aWords = n => words(n).replace(/^one /, 'a ');
const ver = s => s.replace(/^v(\d+)\.(\d+)$/, (_, x, y) => `${words(+x)} point ${words(+y)}`);

// scenes: one per beat, pauses in the four right places
eq('42 scenes', SCENES.length, 42);
eq('runtime model counts 42 beats', V.runtime.beats, 42);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
eq('pause beats', SCENES.filter(s => s.vo.includes('<gap 4>')).map(s => s.id), ['S0403', 'S0503', 'S0702', 'S1101']);
eq('the model counts the pauses', V.runtime.pauses, 4);
for (const s of SCENES.filter(s => s.vo.includes('<gap 4>'))) yes(`${s.id} ends on its pause`, /<gap 4>\s*$/.test(s.vo));

// S1 the squall: forty ships, darkened one by one
eq('squall ships', [V.squall.ships.length, V.squall.dark_order.length, new Set(V.squall.dark_order).size], [40, 40, 40]);
// S2 connections
eq('TCP delivers every packet, in order', V.tcp.delivered, [1, 2, 3, 4]); yes('TCP resends the lost one', V.tcp.log.filter(([k]) => k === 3).map(([, s]) => s).join() === 'lost,ack');
eq('UDP: what arrives', V.udp.sent.filter(k => !V.udp.lost.includes(k)), [1, 3]);
eq('leaves: bars fall as cover grows', V.leaves.bars, V.leaves.cover.map(c => Math.max(0, Math.round(5 * (1 - c * 1.05)))));
says('S0202', 'two point four gigahertz', `multiply by ${words(V.leaves.hard_x)}`, 'November');
const M = V.mesh, P = M.ships, names = Object.keys(P).sort();
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const edgesOf = pos => names.flatMap((x, i) => names.slice(i + 1).filter(y => pos[x] && pos[y] && dist(pos[x], pos[y]) <= M.range).map(y => [x, y]));
eq('mesh edges are the lamps in range', edgesOf(P), M.edges);
const bfs = pos => { const E = edgesOf(pos), d = { R: 0 }, q = ['R']; while (q.length) { const u = q.shift(); for (const [x, y] of E) { const v = x === u ? y : y === u ? x : null; if (v && !(v in d)) { d[v] = d[u] + 1; q.push(v); } } } return d; };
const hp = bfs(P); eq('mesh hops', Object.fromEntries(names.map(k => [k, hp[k]])), Object.fromEntries(names.map(k => [k, M.hops[k]])));
eq('path from I runs downhill', M.path_I.map(k => M.hops[k]), [6, 5, 4, 3, 2, 1, 0]);
yes('every step of the path is a lamp in range', M.path_I.slice(1).every((k, i) => dist(P[k], P[M.path_I[i]]) <= M.range));
yes('I drifts out of reach', !('I' in bfs({ ...P, I: M.drift_I })));
eq('flooding without memory doubles', V.flood.no_memory, [1, 2, 4, 8, 16, 32]); eq('with memory, three flashes', V.flood.with_memory, 3);
says('S0204', `${words(V.flood.with_memory)} ships`, `${words(V.flood.with_memory)} flashes`);
says('S0205', String(V.modem.since));
// S3 messages
const T = V.tlv; eq('JSON bytes', [T.json.length, T.chars.join('')], [T.json_bytes, T.json]); eq('the value in hundredths', Math.round(T.fields.celsius * 100), T.fields.value);
eq('TLV bytes', [T.fields.type, T.fields.length, T.fields.value >> 8, T.fields.value & 255].map(x => x.toString(16).padStart(2, '0')).join(' '), T.tlv_hex); eq('four bytes', T.tlv_hex.split(' ').length, T.tlv_bytes);
says('S0301', `${words(23)} point two five degrees`, `As Jason, ${words(T.json_bytes)} bytes`, `${words(T.fields.length)} bytes holding the number in hundredths`, 'Four bytes');
eq('versions both know', Math.max(...V.versions.harbour.filter(x => V.versions.ship.includes(x))), V.versions.both);
says('S0302', 'versions one, two and three', 'knows one and two', `settle on ${words(V.versions.both)}`);
// S4 checks
const CK = V.checksum;
eq('sum', sum(CK.buf), CK.sum); eq('kept in 8 bits', CK.sum % 256, CK.cs8); eq('the damaged sum', sum(CK.corrupt) % 256, CK.cs8_corrupt);
eq('one byte damaged, 60 to 62', CK.buf.map((x, i) => x !== CK.corrupt[i] ? [x, CK.corrupt[i]] : null).filter(Boolean), [[60, 62]]);
eq('the swap leaves the sum', sum(CK.swapped) % 256, CK.cs8); eq('the cancelling pair leaves the sum', sum(CK.cancel) % 256, CK.cs8);
eq('running sums', CK.buf.map((_, i) => sum(CK.buf.slice(0, i + 1))), CK.running); eq('running, damaged', CK.corrupt.map((_, i) => sum(CK.corrupt.slice(0, i + 1))), CK.running_corrupt);
eq('also 44', CK.also44.map(l => sum(l) % 256), [CK.cs8, CK.cs8]);
const crcSteps = d => { let c = 0; return d.map(x => { c ^= x; for (let k = 0; k < 8; k++) c = c & 0x80 ? ((c << 1) ^ 0x07) & 255 : (c << 1) & 255; return c; }); };
const hex = n => '0x' + n.toString(16).toUpperCase().padStart(2, '0');
eq('CRC steps', [crcSteps(CK.buf), crcSteps(CK.swapped), crcSteps(CK.cancel)], [CK.crc_steps, CK.crc_steps_swapped, CK.crc_steps_cancel]);
eq('CRC-8 values', [CK.crc_steps.at(-1), CK.crc_steps_swapped.at(-1), CK.crc_steps_cancel.at(-1)].map(hex), [CK.crc8, CK.crc8_swapped, CK.crc8_cancel]);
yes('the CRC sees the swap and the cancelling pair', new Set([CK.crc8, CK.crc8_swapped, CK.crc8_cancel]).size === 3);
says('S0401', `${words(CK.buf.length)} bytes`, 'sixty became sixty-two'); says('S0402', words(CK.sum), words(CK.cs8), `With sixty-two, it gets ${words(CK.cs8_corrupt)}`, `one time in ${words(256)}`);
says('S0403', 'Sixty and eighty swap'); says('S0404', 'five more in one byte, five less', 'up to eight bits');
eq('the cancelling pair is +5 and -5', CK.buf.map((x, i) => CK.cancel[i] - x).filter(Boolean), [5, -5]);
const sha = s => createHash('sha256').update(s).digest('hex');
eq('digests', [sha('charts v1.7'), sha('charts v1.8')], [V.hash.a_full, V.hash.b_full]); eq('digest heads', [V.hash.a, V.hash.b], [V.hash.a_full.slice(0, 16), V.hash.b_full.slice(0, 16)]);
const bits = h => [...h].flatMap(c => parseInt(c, 16).toString(2).padStart(4, '0').split('').map(Number));
const ba = bits(V.hash.a_full), bb = bits(V.hash.b_full); eq('changed bits', ba.map((x, i) => x !== bb[i] ? i : -1).filter(i => i >= 0), V.hash.diff_bits);
eq('120 of 256', [V.hash.diff_bits.length, V.hash.of], [V.hash.bits_differ, 256]); yes('about half the bits', Math.abs(V.hash.bits_differ / V.hash.of - 0.5) < 0.1); says('S0405', 'about half the bits');
// S5 security
const R = V.raider, bsum = s => sum([...Buffer.from(s)]) % 256;
eq('raider sums', [bsum(R.before), bsum(R.after)], [R.sum_before, R.sum_after]); eq('raider digests', [sha(R.before), sha(R.after)].map(h => h.slice(0, 8)), [R.digest_before, R.digest_after]);
const sqmul = e => { const s = e.toString(2); return s.length - 1 + [...s].filter(x => x === '1').length - 1; };
eq('checking a signature: 16 squarings and 1 multiply', sqmul(65537), V.rsa.verify_mults); yes('signing: about 3,000', Math.abs(V.rsa.sign_mults - 3000) < 200);
says('S0502', `takes ${words(V.rsa.verify_mults)} big multiplications`, 'about three thousand');
const BR = V.brute, t56 = 2 ** 56 / 1e12; eq('56-bit time', [Math.round(t56), Math.round(t56 / 360) / 10, Math.round(t56 / 720) / 10], [BR.t56_s, BR.t56_h, BR.t56_avg_h]);
const t128 = 2 ** 128 / 1e12 / (365.25 * 86400); near('128-bit years', t128 / 1e19, parseFloat(BR.t128_years), 0.005); near('times the universe', t128 / 13.8e9 / 1e6, parseInt(BR.x_universe), 5);
says('S0503', 'fifty-six-bit keys', 'a trillion keys a second'); says('S0504', `About ${words(BR.t56_h)} hours`, 'half that on average', `a hundred and twenty-eight bits`, 'ten billion billion years');
eq('the wall: 5 rows, 19 stones', [V.wall.length, sum(V.wall.map(r => r[1].length))], [5, 19]); eq('the wall follows the checklist', V.wall.map(r => r[1].length), Object.values(V.checklist).map(l => l.length));
// S6 updates
eq('two boots', [V.boots.boot1.at(-1), V.boots.boot2.at(-1)], ['restart', 'run']); says('S0602', `So ${ver(V.boots.running)}, with ${ver(V.boots.waiting)} waiting, takes two boots`);
const st = V.stow; eq('only the runtime differs', V.stow_swap, st.program.filter((p, i) => st.spare[i] && st.spare[i][1] !== p[1]).map(p => p[0])); eq('the bootloader has no header', st.program.map(p => p[2]), [true, true, false]);
says('S0606', `runtime ${ver(st.program[0][1])} on operating system ${ver(st.program[1][1])}`, `Runtime ${ver(st.spare[0][1])}`);
eq('the runtime arriving is the one waiting', st.spare[0][1], V.boots.waiting);
// S7 bricks
const BK = V.bricks, p = 1 / BK.fail_1_in; eq('expected bricks', BK.devices * p, BK.expected); near('give or take', Math.sqrt(BK.devices * p * (1 - p)), BK.sd, 0.01); yes('none at all: effectively zero', Math.exp(BK.devices * Math.log1p(-p)) < 1e-40);
says('S0701', 'a million devices'); says('S0702', `one update in ${words(BK.fail_1_in)}`, 'a million devices'); says('S0703', `About ${aWords(BK.expected)}, give or take ${words(BK.sd)}`, `${aWords(BK.expected)} homes`); says('S0704', `one point zero`);
eq('the lifeboat is v1.0', BK.lifeboat, 'v1.0'); yes('copy stopped about half way', BK.copy_pct > 40 && BK.copy_pct < 60);
// S8 rollout
const RG = V.rings; eq('rings', RG.rings.map(([, k]) => k), [1, 10, 200, RG.fleet / 100, RG.fleet / 10, RG.fleet]);
for (const [k, n] of RG.rings) near(`iris radius ${k}`, Math.sqrt(n / RG.fleet), RG.iris_radius_fraction[k], 6e-5);
yes('the rings only widen', RG.rings.every(([, k], i) => !i || k > RG.rings[i - 1][1]));
const G = V.gauge; eq('gauge', G.level, Array.from({ length: G.days }, (_, d) => Math.round((d <= G.update_day ? 100 - 2.5 * d : 100 - 2.5 * G.update_day - 6 * (d - G.update_day)) * 10) / 10));
// S9 statistics
const F = V.fault; near('chance on any given day', 1 - Math.exp(-F.per_day), F.p_any_day, 5e-4); eq('a year', F.per_day * 365, F.per_year);
const H = V.halftone; eq('halftone', [H.ships.length, H.events.length, H.days], [576, 150, 150]); yes('every fault lands on a ship', H.events.every(i => i >= 0 && i < H.ships.length));
const lane = ([x, y]) => Math.abs(y - (820 - 0.28 * (x - 120))) < 46;
eq('faults on the lane', H.events.filter(i => lane(H.ships[i])).length, H.on_lane); yes('a band, not a dot', H.on_lane / H.days > 0.35 && H.ships.filter(lane).length / H.ships.length < 0.15);
const HB = V.heartbeats.per_day; eq('heartbeats a day', [HB['every 15 min'], HB['every minute']], [24 * 60 / 15, 24 * 60]); eq('fifteen times', HB['every minute'] / HB['every 15 min'], 15);
says('S0902', `Every fifteen minutes is ${words(HB['every 15 min'])} a day`, `Every minute is ${words(HB['every minute'])}`, `${words(HB['every minute'] / HB['every 15 min'])} times the radio time`);
const CR = V.crashes; eq('crashes a week', sum(Object.values(CR.by_day)), CR.week); eq('Tuesday by hour', sum(CR.tue_by_hour), CR.by_day.Tue);
eq('Tuesday is a normal day plus the spike', CR.by_day.Tue - CR.by_day.Mon, CR.tue_by_hour[0] - CR.tue_by_hour[1]); eq('a normal hour', CR.tue_by_hour[1] * 24, CR.by_day.Mon);
yes('only Tuesday stands out', Object.entries(CR.by_day).every(([d, n]) => d === 'Tue' || n === CR.by_day.Mon));
says('S0903', 'hundreds a day', 'every Tuesday at midnight');
// S10 the factory
const FA = V.factory, hrs = FA.boards * FA.seconds_each / 3600; eq('one at a time', Math.round(hrs * 10) / 10, FA.single_h); eq('eight at a time', Math.round(hrs / V.yard.slips * 10) / 10, FA.eight_h);
yes('under fourteen', FA.eight_h < 14); eq('yard boards', V.yard.boards, FA.boards); yes('one red hull among the slips', V.yard.fail.length === 1 && V.yard.fail[0] < V.yard.slips);
says('S1001', `${words(FA.boards)[0].toUpperCase() + words(FA.boards).slice(1)} boards at ${words(FA.seconds_each)} seconds`, `${aWords(Math.floor(FA.single_h))} hours`, `${words(V.yard.slips)[0].toUpperCase() + words(V.yard.slips).slice(1)} at a time, under fourteen`);
// S11 the ferry puzzle
const ITEMS = ['cat', 'parrot', 'seed'], safe = bank => !((bank.has('cat') && bank.has('parrot')) || (bank.has('parrot') && bank.has('seed')));
const step = ([left, side], cargo) => { const here = side === 'A' ? left : new Set(ITEMS.filter(x => !left.has(x))); if (cargo && !here.has(cargo)) return null; const nl = new Set(left); if (cargo) side === 'A' ? nl.delete(cargo) : nl.add(cargo); const ns = side === 'A' ? 'B' : 'A'; const alone = ns === 'B' ? nl : new Set(ITEMS.filter(x => !nl.has(x))); return safe(alone) ? [nl, ns] : null; };
const key = ([l, s]) => [...l].sort().join(',') + s;
const seen = { [key([new Set(ITEMS), 'A'])]: [0, 1] }; let front = [[new Set(ITEMS), 'A']];
for (let d = 1; front.length && d < 20; d++) { const nf = []; for (const s of front) for (const c of [null, ...ITEMS]) { const t = step(s, c); if (!t) continue; const k = key(t); if (!seen[k]) { seen[k] = [d, seen[key(s)][1]]; nf.push(t); } else if (seen[k][0] === d) seen[k][1] += seen[key(s)][1]; } front = nf; }
eq('fewest crossings and shortest plans', seen[key([new Set(), 'B'])], [V.ferry.crossings, V.ferry.plans]);
let fs = [new Set(ITEMS), 'A']; for (const c of V.ferry.plan) { fs = fs && step(fs, c); } yes('the plan on screen is safe and gets everyone across', fs && key(fs) === key([new Set(), 'B']));
eq('the parrot crosses three times', V.ferry.plan.filter(x => x === 'parrot').length, 3);
says('S1101', 'three passengers', 'only one at a time'); says('S1102', `${words(V.ferry.crossings)[0].toUpperCase() + words(V.ferry.crossings).slice(1)}.`);
// figures typed as text in a scene are the model's
const typed = {
  'b.tsx': ['leaves absorb 2.4 GHz'], 'c.tsx': ['23.25 °C', 'random damage passes: 1 in 256', '+5 here, −5 there', 'in 8 bits', '0x07', 'SHA-256("charts v1.7")', 'SHA-256("charts v1.8")'],
  'd.tsx': ['a trillion guesses a second', '128 bits'], 'e.tsx': ["'v1.5'", "'v1.7'"], 'f.tsx': ["'v1.7' : 'v1.5'", 'rare, times a million'], 'g.tsx': ['v1.7 · new feature'], 'j.tsx': ['t="v1.7"'],
};
for (const [f, l] of Object.entries(typed)) for (const t of l) yes(`${f} shows "${t}"`, src[f].includes(t));
eq('2.4 GHz is said', vo.S0202.includes('two point four gigahertz'), true); eq('23.25 °C', T.fields.celsius, 23.25); eq('the hashed charts are v1.7 and v1.8', V.boots.waiting, 'v1.7');
eq('a trillion a second', BR.rate.startsWith('1,000,000,000,000'), true); eq('128 bits', BR.bits[1], 128); eq('version names', [V.boots.running, V.boots.waiting], ['v1.5', 'v1.7']); eq('CRC-8 polynomial is 0x07', crcSteps([1])[0], 0x07);
// scenes read the rest from V
for (const n of ['111.1', '13.9', '1,440', '>1440', '2,166', '2166', '438', '0.632', '63%', '3,089', '3089', '72058', '72,058', '780 million', '1.08', '0x48', '0x7E', '0xEA', 'b793ad62', 'e7d3cd48', '3973da79', '8a13f2bc', '2325', '09 15', '"steer for port', '10,000 boards', '1,000,000', '1000000', '[10, 20, 40, 60, 80, 90]', '46,080', '3,072', '0.3162', '0.0141'])
  yes(`a scene hard-codes ${n}`, !all.includes(n));
for (const f of files.filter(f => /^[a-j]\.tsx$/.test(f))) yes(`${f} reads V`, /\bV\.\w+/.test(src[f]));
// wording: nothing points at a source, no people named
const spoken = Object.values(vo).join(' ');
for (const w of ['the book', 'chapter', 'section', 'page', 'figure', 'series', 'the author', 'introduction', 'tutorial', 'interview', 'video', 'earlier', 'guide'])
  yes(`narration says "${w}"`, !new RegExp(`\\b${w}s?\\b`, 'i').test(spoken));
yes('no audio tags', !/\[[a-z ]+\]/i.test(SCENES.map(s => s.vo).join(' ')));
if (bad.length) { console.error(`${bad.length} FAILED, ${ok} passed\n` + bad.join('\n')); process.exit(1); }
console.log(`${ok}/${ok} values check`);
