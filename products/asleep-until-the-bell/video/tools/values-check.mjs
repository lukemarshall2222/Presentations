#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); every number said
   or shown is asserted here against the model or recomputed from it; the few figures typed into a scene's text must be the
   model's; no scene may hard-code a figure that values.json holds; the C code pane is the outline's, char for char.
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
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');

// scenes: one per beat, pauses in the four right places, each ending on its 4 s gap
eq('36 scenes', SCENES.length, 36);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
const pauses = SCENES.filter(s => s.vo.includes('<gap 4>'));
eq('pause beats', pauses.map(s => s.id), ['S0203', 'S0303', 'S0502', 'S0702']);
for (const s of pauses) yes(`${s.id} ends on <gap 4>`, s.vo.trim().endsWith('<gap 4>'));
yes('no audio tags', !SCENES.some(s => /\[[a-z ]+\]/i.test(s.vo)));

// S1: power and energy
const p = V.s1_1; eq('33 mW and 18 mW', [p.i_mA * p.v_hi, p.i_mA * p.v_lo].map(x => Math.round(x * 10) / 10), [p.p_hi_mW, p.p_lo_mW]);
near('nearly half', (1 - p.p_lo_mW / p.p_hi_mW) * 100, p.saving_pct, 0.5);
eq('same energy', V.s1_2.a_mW * V.s1_2.a_h, V.s1_2.b_mW * V.s1_2.b_h); eq('144 J', V.s1_2.a_mW * 1e-3 * V.s1_2.a_h * 3600, V.s1_2.joules);
for (const r of V.s1_3) { near(`${r.r_ohm} ohm current`, 3 / r.r_ohm * 1e3, r.i_mA); near(`${r.r_ohm} ohm power`, 9 / r.r_ohm * 1e3, r.p_mW); }
yes('lower resistance at fixed voltage draws more', V.s1_3[1].p_mW > V.s1_3[0].p_mW);
// S2: measuring
for (const r of V.table) near(`V = IR for ${r.i_A} A`, r.i_A * r.r_ohm, r.v_V, 1e-12);
const verdict = r => r.v_V >= V.bands.most ? 'easy' : r.v_V < V.bands.good ? 'too small' : 'good meter';
eq('verdicts from the bands', V.table.map(verdict), V.verdict);
near('the pause: 4.5 mV over 100 ohm is 45 uA', V.pause_s2.v_mV * 1e-3 / V.pause_s2.r_ohm * 1e6, V.pause_s2.i_uA, 1e-9);
eq('the pause is the table\'s last row', [V.table[3].i_A * 1e6, V.table[3].r_ohm], [V.pause_s2.i_uA, V.pause_s2.r_ohm]);
eq('axis decades', Math.round(Math.log10(V.axis.hi_V / V.axis.lo_V)), V.axis.decades);
for (const [k, x] of [['burden', V.burden], ['burden_small', V.burden_small]]) {
  const mV = V.burden.i_mA * x.r_ohm; eq(`${k} drop`, mV, x.drop_mV); near(`${k} share`, mV / 3000 * 100, x.share_pct, 1e-9); near(`${k} left`, 3 - mV / 1000, x.left_V, 1e-9);
}
eq('3333 times', Math.floor(V.decades.awake_A / V.decades.asleep_A), V.decades.ratio); near('3.5 decades', Math.log10(V.decades.awake_A / V.decades.asleep_A), V.decades.decades, 0.03);
near('100 kOhm: 90 mV asleep', V.trace.asleep_uA * 1e-6 * 100e3 * 1e3, 90, 1e-9); near('100 kOhm: 300 V awake', V.trace.awake_mA * 1e-3 * 100e3, 300, 1e-9);
eq('S2.2 reading', [V.s2_2.reading_mA.toFixed(1), (V.s2_2.reading_mA / 1000).toFixed(2)], [V.s2_2.on_mA, V.s2_2.on_10A]);
// S3: the budget
const bt = V.battery; for (const r of bt.runs) near(`${r.mA} mA runs`, bt.cap_mAh / r.mA, r.h); near('four days', bt.runs[0].h / 24, bt.days_30, 0.005);
eq('log totals', [V.log.rows.reduce((s, r) => s + r[1], 0), V.log.rows.reduce((s, r) => s + r[2], 0)], [V.log.on_total, V.log.sleep_total]);
const d = V.duty; eq('duty inputs', [d.on_mA, d.sleep_mA], [V.log.on_total, V.log.sleep_total]);
near('on part', d.duty * d.on_mA, d.on_part); near('sleep part', (1 - d.duty) * d.sleep_mA, d.sleep_part, 1e-9); near('average', d.on_part + d.sleep_part, d.avg_mA, 1e-9);
near('life in hours', bt.cap_mAh / d.avg_mA, d.life_h, 1); near('life in days', d.life_h / 24, d.life_days, 1); near('always on', bt.cap_mAh / d.on_mA / 24, d.always_on_days, 0.05);
near('sleep share', d.sleep_part / d.avg_mA * 100, d.sleep_share_pct, 0.05); near('on share', 100 - d.sleep_share_pct, d.on_share_pct, 1e-9);
const bw = V.backwards; eq('hours in a year', 365 * 24, bw.hours); near('allowed', bt.cap_mAh / bw.hours, bw.allowed_mA, 5e-4);
const ra = V.ration; near('per day', bt.cap_mAh / 365, ra.per_day_mAh, 0.005); near('sleep per day', d.sleep_mA * 24, ra.sleep_mAh, 1e-9); near('left', ra.per_day_mAh - ra.sleep_mAh, ra.left_mAh, 1e-9);
near('half an hour awake', ra.left_mAh / d.on_mA * 60, ra.awake_min, 0.5); eq('a year of cups', ra.months.reduce((s, x) => s + x, 0), 365); eq('S3.5 minutes', bw.minutes_per_day, ra.awake_min);
// S4: switch it off
eq('pin order', V.pins.order, ['input, pull-down', 'output low', 'input, pull-up']);
eq('the pipes', V.pins.pipes.filter(x => x === 'fighting' || x === 'floating').length, 2);
// S5: slow down
const sp = V.sprint;
eq('run currents', [sp.fixed_mA + sp.per_mhz_mA * sp.mhz_fast, sp.fixed_mA + sp.per_mhz_mA * sp.mhz_slow].map(x => Math.round(x * 100) / 100), [sp.run_fast_mA, sp.run_slow_mA]);
near('an eighth of a second', sp.cycles / (sp.mhz_fast * 1e6), sp.t_fast_s, 1e-12); near('a whole second at 1 MHz', sp.cycles / (sp.mhz_slow * 1e6), 1, 1e-12);
near('sprint average', sp.run_fast_mA * sp.t_fast_s + sp.sleep_mA * (1 - sp.t_fast_s), sp.avg_fast_mA, 5e-4); eq('slow average', sp.avg_slow_mA, sp.run_slow_mA);
near('nearly three times', sp.avg_slow_mA / sp.avg_fast_mA, sp.ratio, 0.05); near('same work', sp.per_mhz_mA * sp.mhz_fast * sp.t_fast_s, sp.work_mAs, 1e-12);
near('10% slower', sp.fixed_mA + sp.per_mhz_mA * sp.mhz_fast * 0.9, sp.slower_mA, 1e-9); near('saves 7.6%', (1 - sp.slower_mA / sp.run_fast_mA) * 100, sp.ten_pct_slower_saving_pct, 0.05);
eq('governor', [V.governor.notches.length, [...V.governor.rel].sort((x, y) => x - y)], [3, V.governor.rel]);
const k = V.clocks; eq('2^15', 2 ** k.bits, k.nominal); near('244 ppm', (k.nominal - k.counted) / k.nominal * 1e6, k.ppm, 0.5);
near('21 s a day', k.ppm * 1e-6 * 86400, k.s_per_day, 0.05); near('half a tick a day', 0.5 / k.nominal * 86400, k.half_tick_s_per_day, 0.05); near('fast ticks per slow tick, as counted', k.fast_hz / k.counted, k.fast_per_slow, 0.01);
// S6: sleep
eq('ladder rungs', Object.keys(V.ladder), V.rungs);
V.rungs.forEach((r, i) => i && yes(`${r} keeps no more than ${V.rungs[i - 1]}`, V.ladder[r].every(x => V.ladder[V.rungs[i - 1]].includes(x))));
const L = V.loop_board; eq('9 mW', L.mA * L.volts, L.mW); eq('300 mV', L.mA * 100, L.mV_100); near('2.7 uW', L.asleep_uA * L.volts, L.asleep_uW, 1e-9); near('90 uV', L.asleep_uA * 100, L.uV_100, 1e-9);
eq('3333 again', Math.floor(L.mA * 1000 / L.asleep_uA), L.ratio); eq('board matches the trace', [L.mA, L.asleep_uA], [V.trace.awake_mA, V.trace.asleep_uA]);
// S7: the loop and its race
eq('flags clear lowest bit first', V.flags.map(x => parseInt(x, 2)), [3, 3 & ~1, 0]);
eq('lost only in the gap', V.race.orig.map((x, i) => x === 'lost' ? i : -1).filter(i => i >= 0), V.race.gap);
yes('fixed loop loses nothing', V.race.fixed.every(x => x === 'handled'));
eq('tape is the two causes', [...new Set(V.tape)].sort(), ['00', '01', '02']);
const vts = readFileSync(join(root, 'src', 'values.ts'), 'utf8');
const loop = /export const LOOP = `([\s\S]*?)`;/.exec(vts)[1], fix = /export const FIX = '([^']*)'/.exec(vts)[1];
for (const l of loop.split('\n').filter(l => l.trim())) yes(`code line is the outline's: ${l.trim()}`, outline.includes(l));
yes('the fix is the outline\'s', outline.includes(fix));
// S8: wake rarely
const v8 = V.veto, row = l => v8.levels.indexOf(l);
const stop = mods => v8.levels[Math.min(...mods.map(m => v8.pegs[m] ? row(v8.pegs[m]) : v8.levels.length - 1))];
eq('the most cautious wins', stop(Object.keys(v8.pegs)), v8.first); eq('radio done', stop(Object.keys(v8.pegs).filter(m => m !== 'radio')), v8.after);
const w = V.wakeups; eq('6 uA.s per wake', w.wake_ms * w.wake_mA, w.per_wake_uAs); eq('once a second', w.per_wake_uAs, w.one_timer_uA); eq('twice', 2 * w.one_timer_uA, w.two_timers_uA);
near('6.7 times', w.one_timer_uA / w.sleep_uA, w.ratio_to_sleep, 0.05); near('two timers', w.two_timers_uA + w.sleep_uA, w.total_two_uA, 1e-9); near('one timer', w.one_timer_uA + w.sleep_uA, w.total_one_uA, 1e-9);
near('47% less', (1 - w.total_one_uA / w.total_two_uA) * 100, w.saving_pct, 0.5); eq('gate', [V.gate.openings_two * V.gate.puff_uAs, V.gate.openings_one * V.gate.puff_uAs], [w.two_timers_uA, w.one_timer_uA]);
eq('sand to spare', (V.watchdog.timeout_s - V.watchdog.wake_s) / V.watchdog.timeout_s * 100, V.watchdog.spare_pct);
yes('R1 ends with a margin', V.gauge.margin > 0 && V.gauge.margin < V.gauge.winter && V.gauge.winter < V.gauge.full);

// figures spoken
says('S0002', 'a year on two batteries');
says('S0101', 'one point eight volts', 'Ten milliamps at three point three volts is thirty-three milliwatts', 'it\'s eighteen', 'Nearly half');
says('S0102', 'Forty milliwatts for one hour', 'ten milliwatts for four');
says('S0203', 'a hundred ohms', 'four point five millivolts');
says('S0204', 'Forty-five microamps', 'Twelve milliamps through one ohm gives twelve millivolts', 'Twenty-three microamps through one ohm gives twenty-three microvolts', 'Thirty-four microamps through ten ohms', 'Forty-five through a hundred is easy');
says('S0205', 'three milliamps', 'three hundred millivolts', 'a tenth of a three-volt supply', 'two point seven', 'zero-ohm');
says('S0206', 'under a microamp', 'three milliamps', 'over three thousand times', 'a hundred thousand ohms', 'ninety millivolts', 'three hundred volts');
says('S0301', 'one and a half volts', 'three thousand milliamp hours', 'At thirty milliamps, it lasts about a hundred hours, four days', 'At three hundred, ten hours', 'one hour');
says('S0302', 'twelve milliamps', 'point six make twelve point six', 'eighty microamps');
says('S0303', 'one percent', 'twelve point six milliamps', 'eighty microamps');
says('S0304', 'About point two milliamps', 'point one two six', 'point oh eight', 'point two oh five', 'about six hundred days', 'lasts ten', 'almost forty percent');
says('S0305', 'eight thousand, seven hundred and sixty hours', 'point three four milliamps', 'half an hour awake a day');
says('S0501', 'ten percent slower saves up to about ten percent', 'Three speeds');
says('S0502', 'a million cycles', 'half a milliamp', 'point two milliamps for every megahertz', 'one microamp', 'eight megahertz', 'one megahertz');
says('S0503', 'an eighth of a second at two point one milliamps', 'point seven for the whole second', 'nearly three times', 'under eight');
says('S0504', 'thirty-two thousand, seven hundred and sixty-eight', 'two to the fifteen', 'fifteen-bit', 'thirty-two thousand, seven hundred and sixty.', 'twenty-one seconds a day');
says('S0603', 'three milliamps at three volts, nine milliwatts', 'three hundred millivolts', 'point nine microamps', 'under three microwatts', 'more than three thousand times');
says('S0701', 'hex one', 'hex two');
says('S0803', 'two milliseconds at three milliamps', 'six microamps', 'nearly seven times', 'twice', 'nearly half');
// the same figures, from the model
near('"twenty-one seconds"', Math.round(k.s_per_day), 21, 0); near('"about six hundred days"', Math.round(d.life_days / 100) * 100, 600, 0); near('"ten"', Math.round(d.always_on_days), 10, 0);
yes('"under eight"', sp.ten_pct_slower_saving_pct < 8); yes('"almost forty"', d.sleep_share_pct < 40 && d.sleep_share_pct > 35); yes('"nearly seven"', w.ratio_to_sleep < 7 && w.ratio_to_sleep > 6.5); yes('"nearly half"', w.saving_pct < 50 && w.saving_pct > 45);
yes('"nearly three times"', sp.ratio < 3 && sp.ratio > 2.5); yes('"over three thousand"', V.decades.ratio > 3000); yes('"under three microwatts"', L.asleep_uW < 3); yes('"under a microamp"', V.trace.asleep_uA < 1);

// figures typed as text in a scene are the model's (or the narration's own example)
const typed = {
  'a.tsx': ['for example: 1 year on 2 batteries'], 'b.tsx': ['<B>1.8 V</B>', 'the rest of the board at 3 or 5', "'1 kΩ'", 'at 3 V'], 'c.tsx': ['ranges: µA · mA · 10 A'],
  'd.tsx': ['>0 Ω<', '>3 V<', 'label="100 kΩ"'], 'e.tsx': ['on: 1%'], 'g.tsx': ['10% slower: <B>up to</B> about 10% less', '= 2¹⁵'], 'h.tsx': ['100 Ω shows', '100 Ω would show'],
};
for (const [f, l] of Object.entries(typed)) for (const t of l) yes(`${f} shows "${t}"`, src[f].includes(t));
eq('1.8 V', p.v_lo, 1.8); says('S0101', 'three or five'); eq('1 kOhm at 3 V', [V.s1_3[0].r_ohm, V.s1_3[0].p_mW / V.s1_3[0].i_mA], [1000, 3]); says('S0202', 'microamps');
eq('the 3 V supply', [V.loop_board.volts, V.burden.left_V + V.burden.drop_mV / 1000], [3, 3]); eq('on 1%', d.duty * 100, 1); eq('2^15', V.clocks.bits, 15);
eq('100 ohm', [V.burden.r_ohm, V.pause_s2.r_ohm], [100, 100]); says('S0205', 'zero-ohm'); says('S0206', 'a hundred thousand ohms');
// scenes read the rest from V
for (const x of ['12.6', '0.2052', '14620', '14,620', '8760', '8,760', '0.342', '32768', '32,768', '32760', '32,760', '21.1', '12.9', '3333', '3,333', '2.97', '0.126', '0.0792', '38.6', '61.4', '8.22', '1.92', '0.263', '1.94', '4.17', '47%', '6.9 µA', '12.9 µA', '0.9 µA', '3 mA<', '45 µA', '4.5 mV', '300 mV', '90 µV', '2.7 µW', '9 mW', '00000011', '00000010'])
  yes(`a scene hard-codes ${x}`, !all.includes(x));
for (const f of files.filter(f => /^[a-j]\.tsx$/.test(f))) yes(`${f} reads V`, /\bV\.\w+/.test(src[f]));
// wording: nothing points at a source, no earlier or next video
const spoken = Object.values(vo).join(' ');
for (const wd of ['the book', 'chapter', 'section', 'page', 'figure', 'the author', 'introduction', 'tutorial', 'interview', 'video', 'episode', 'last time', 'next time'])
  yes(`narration says "${wd}"`, !new RegExp(`\\b${wd}s?\\b`, 'i').test(spoken));
yes('"series" only as "in series"', !/\bseries\b/i.test(spoken.replace(/\bin series\b/gi, '')));
const shown = all.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
for (const wd of ['the book', 'chapter', 'tutorial', 'the author', 'introduction', 'interview'])
  yes(`a scene shows "${wd}"`, !new RegExp(`\\b${wd}\\b`, 'i').test(shown));
if (bad.length) { console.error(`${bad.length} FAILED, ${ok} passed\n` + bad.join('\n')); process.exit(1); }
console.log(`${ok}/${ok} values check`);
