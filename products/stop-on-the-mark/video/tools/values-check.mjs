#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); every number said
   or shown is asserted here against the model or recomputed from it; the code on screen is the outline's, character for
   character; the few figures typed into a scene's text must be the model's; and no scene may hard-code a figure that
   values.json holds.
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
const rail = readFileSync(join(root, 'src', 'rail.tsx'), 'utf8');
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8');

// scenes: one per beat, pauses in the four right places
eq('39 scenes', SCENES.length, 39);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
eq('pause beats', SCENES.filter(s => s.vo.includes('<gap 4>')).map(s => s.id), ['S0203', 'S0305', 'S0403', 'S0502']);
for (const s of SCENES.filter(s => s.vo.includes('<gap'))) yes(`${s.id} ends on its pause`, /<gap 4>\s*$/.test(s.vo));

// what makes it move
const St = V.stepper; eq('stepper', [360 / St.steps_per_turn, St.roads * St.steps_per_road], [St.deg_per_step, St.steps_per_turn]);
eq('stepper pattern: one coil at a time', St.pattern.map(p => [...p].filter(c => c === '1').length), [1, 1, 1, 1]);
// where it is
const EA = V.encoder_abs; eq('absolute encoder', [2 ** EA.rings, 360 / EA.positions, EA.mm_per_turn / EA.positions], [EA.positions, EA.deg, EA.mm_per_position]);
const bits = (x, y) => [...x].filter((c, i) => c !== y[i]).length;
eq('one ring changes at each border', EA.gray.map((g, i) => bits(g, EA.gray[(i + 1) % EA.gray.length])), Array(EA.positions).fill(1));
eq('every position once', new Set(EA.gray).size, EA.positions);
const EI = V.encoder_inc; near('circumference', Math.PI * EI.wheel_mm, EI.circumference_mm, 0.05); near('mm a count', EI.circumference_mm / EI.edges_per_turn, EI.mm_per_count, 0.01);
// how hard to push
const W = V.pwm; eq('PWM volts', W.duties.map(d => W.supply_v * d / 100), W.avg_v); eq('PWM speeds', W.duties.map(d => V.pid.plant.top_mm_s * d / 100), W.speeds_mm_s);
const IR = V.inrush; eq('inrush', [IR.v / IR.ohms, (IR.v - IR.back_emf) / IR.ohms, IR.start_a / IR.run_a], [IR.start_a, IR.run_a, IR.ratio]);
eq('inrush curve starts at 3 A', IR.curve[0].amps, IR.start_a); near('and settles towards 0.5 A', IR.curve.at(-1).amps, IR.run_a, 0.02);
const SU = V.supply; near('supply total', SU.cpu_a + SU.motor_a, SU.total_a, 1e-9); near('three times', SU.total_a * SU.factor, SU.need_a, 1e-9);
const BU = V.budget; eq('lamp budget', BU.lamps * BU.ma_each / 1000, BU.total_a);
const town = [...rail.matchAll(/c: (\d+), r: (\d+)/g)].reduce((s, m) => s + (+m[1]) * (+m[2]), 0);
eq('the town has a window for every lamp', town, BU.lamps);
eq('reversing is half a turn of hue', V.polarity.hue_turn, 180); near('the two rail colours are half a turn apart', V.polarity.apart_deg, 180, 1);
eq('-20 as an unsigned 16-bit value', [(V.negative.signed + 65536) % 65536, Math.min(100, V.negative.unsigned)], [V.negative.unsigned, V.negative.duty_pct]);
// bang-bang
const BG = V.bang; eq('coast', Math.round(BG.legs_past_mm[0]), BG.coast_mm); near('back the other way', BG.legs_past_mm[1], BG.back_past_mm, 0.5);
yes('every leg overshoots by about the same', BG.legs_past_mm.every(x => x > 75 && x < 90));
// PID
const P = V.pid, PS = P.stats, PL = P.plant;
eq('two percent a millimetre', P.gains.P.Kp / 2, 2); eq('ten percent to stand still', PL.hold_pct, 10);
eq('a hundred millimetres off', PL.mark_mm - PL.start_mm, 100);
near('P overshoots by eighteen', PS.P.overshoot_mm, 18, 0.5); near('P stops five short', PS.P.final_error_mm, 5, 0.05);
eq('five short is where the error asks for the hold', PS.P.final_error_mm * P.gains.P.Kp / 2, PL.hold_pct);
near('PI overshoots by twenty-three', PS.PI.overshoot_mm, 23, 0.5); yes('PID overshoots by less than a millimetre', PS.PID.overshoot_mm < 1 && PS.PID.overshoot_mm > 0);
yes('PID within a millimetre in under two seconds', PS.PID.within_1mm_s < 2); eq('too much P crosses eight times', PS.tooP.crossings, 8);
near('too much I overshoots by half the trip', PS.tooI.overshoot_mm / (PL.mark_mm - PL.start_mm), 0.5, 0.01); yes('and stops short of the buffers', PL.mark_mm + PS.tooI.overshoot_mm < PL.buffer_mm);
eq('PD is still five short', PS.PD.final_error_mm, PS.P.final_error_mm);
for (const k of Object.keys(P.curves)) {
  const c = P.curves[k], last = c.at(-1);
  near(`${k} curve ends at its final error`, last.e, PS[k].final_error_mm, 0.06);
  near(`${k} curve overshoot (50 ms samples)`, Math.max(...c.map(q => q.x)) - PL.mark_mm, PS[k].overshoot_mm, 0.1);
}
yes('averaging four tames the D swing', V.noise.d_swing_avg4_pct < V.noise.d_swing_raw_pct);
// profiles
const F = V.profiles, D = F.distance_cm, A = F.a_max;
near('triangle', 2 * Math.sqrt(D / A), F.tri.arrive_s); near('triangle top', A * F.tri.arrive_s / 2, F.tri.top); near('half way', D / 2, 0.5 * A * (F.tri.arrive_s / 2) ** 2);
near('trapezoid up', F.trap.top / A, F.trap.accel_s); near('trapezoid cruise', (D - F.trap.top * F.trap.accel_s) / F.trap.top, F.trap.cruise_s); near('trapezoid', 2 * F.trap.accel_s + F.trap.cruise_s, F.trap.arrive_s);
near('six slower', F.trap.arrive_s - F.tri.arrive_s, 6.25); near('trapezoid at 3', 2 * 3 / A + (D - 3 * 3 / A) / 3, F.trap3.arrive_s);
yes('the S-curve loses to the trapezoid at 4 and beats the one at 3', F.scurve.arrive_s > F.trap.arrive_s && F.scurve.arrive_s < F.trap3.arrive_s);
yes('held to 4 cm/s, the S-curve is slower still', F.scurve_capped4.arrive_s > F.trap.arrive_s);
for (const k of Object.keys(F.curves)) { const c = F.curves[k]; near(`${k} ends at ${D} cm`, c.at(-1).x, D, 0.05); near(`${k} ends at rest`, c.at(-1).v, 0, 0.01); }
near('S-curve top', Math.max(...F.curves.scurve.map(q => q.v)), F.scurve.top, 0.02);
eq('step sizes', [F.tri.biggest_jump, F.trap.biggest_jump, F.scurve.biggest_jump], [2, 1, 0]);

// figures spoken
says('S0202', 'sixteen stripes', 'ten millimetres', 'about two millimetres'); says('S0203', 'three rings', 'one millimetre');
says('S0204', 'Eight', 'eighths of a turn', 'an eighth of a millimetre'); says('S0301', 'twelve volts', 'quarter of the time gives three', 'Half gives six', 'Three quarters gives nine');
says('S0304', 'twelve volts across four ohms is three amps', 'half an amp'); says('S0305', 'three milliamps', 'two amps', 'two point zero zero three amps', 'three times');
says('S0306', 'About six amps'); says('S0307', 'Two hundred lamps at five milliamps each is one amp');
says('S0401', 'eighty-four millimetres', 'eighty the other way'); says('S0402', 'a hundred millimetres off', 'eighteen millimetres');
says('S0403', 'ten percent', 'two percent for every millimetre'); says('S0404', 'Five millimetres short', 'twenty-three');
says('S0405', 'less than a millimetre', 'under two seconds'); says('S0407', 'eight times', 'half the trip');
says('S0502', 'eighty-one centimetres', 'one centimetre per second, every second'); says('S0503', 'Eighteen seconds', 'nine centimetres a second', 'forty and a half', 'nine seconds');
says('S0504', 'four centimetres a second', 'four seconds up', 'sixteen and a quarter', 'Twenty-four and a quarter seconds', 'six slower');
says('S0505', 'twenty-five and a half seconds', 'six point four', 'thirty seconds');

// the code on screen is the outline's, character for character
const ticks = new Set([...outline.matchAll(/`([^`]+)`/g)].map(m => m[1]));
const codeLines = [...all.matchAll(/\{t: '([^']+)'/g)].map(m => m[1]).filter(t => /[;=]/.test(t));
const g = src['g.tsx'];
const c1 = g.match(/const CODE1 = '([^']+)'/)[1], c2 = g.match(/const CODE2a = '([^']+)'/)[1] + g.match(/const CODE2b = '([^']+)'/)[1];
codeLines.push(c1, c2);
eq('code lines on screen', codeLines.length, 8);
for (const t of codeLines) yes(`code "${t}" is the outline's`, ticks.has(t));
// figures typed as text in a scene are the model's
eq('typed: 65,516', c2.includes(V.negative.unsigned.toLocaleString('en-US')), true); eq('typed: -20', c1.includes(String(V.negative.signed)), true);
eq('typed: 100%', c2.includes(`${V.negative.duty_pct}%`), true);
// scenes read the rest from V
for (const n of ['18.3', '23.3', '49.4', '6.009', '2.003', '25.46', '24.25', '16.25', '6.36', '0.157', '1.86', '65516', '28.25', '0.125', '31.4', '1.96', '83.8', '80.5', '168 mm', '140%', '37%', '12 V', '4 Ω', '0.5 A', '3.0 A']) yes(`a scene hard-codes ${n}`, !new RegExp(`(?<![\\d.,])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\d])`).test(all));
for (const f of files.filter(f => /^[a-g]\.tsx$/.test(f))) yes(`${f} reads V`, /\bV\.\w+/.test(src[f]));
// wording: nothing points at a source, and nobody is named
const spoken = Object.values(vo).join(' ');
for (const w of ['the book', 'chapter', 'section', 'page', 'figure', 'series', 'the author', 'introduction', 'tutorial', 'interview', 'earlier video', 'next video']) yes(`narration says "${w}"`, !new RegExp(`\\b${w}s?\\b`, 'i').test(spoken));
for (const w of ['the book', 'chapter', 'figure', 'tutorial', 'the author']) yes(`a scene shows "${w}"`, !new RegExp(`>[^<{]*\\b${w}\\b`, 'i').test(all));
yes('no audio tags', !/\[[a-z ]+\]/i.test(SCENES.map(s => s.vo).join(' ')));
if (bad.length) { console.error(`${bad.length} FAILED, ${ok} passed\n` + bad.join('\n')); process.exit(1); }
console.log(`${ok}/${ok} values check`);
