#!/usr/bin/env node
/* Asserts the video's values. src/values.json must equal check/values.json (written by check/check.py); every number said
   or shown is asserted here against the model or recomputed from it (integer arithmetic redone in JavaScript, with
   Math.floor for Python's >> and //); the few figures typed into a scene's text must be the model's; and no scene may
   hard-code a figure that values.json holds.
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
const shr = (x, s) => Math.floor(x / 2 ** s), shl = (x, s) => x * 2 ** s;
const bits = x => Math.abs(x).toString(2).length;
const sum = l => l.reduce((p, q) => p + q, 0);

// scenes: one per beat, pauses in the four right places
eq('41 scenes', SCENES.length, 41);
for (const s of SCENES) yes(`${s.id} is drawn`, new RegExp(`export const ${s.id}\\b`).test(all));
eq('pause beats', SCENES.filter(s => s.vo.includes('<gap 4>')).map(s => s.id), ['S0302', 'S0405', 'S0504', 'S0604']);
yes('pause beats end on the gap', SCENES.filter(s => s.vo.includes('<gap 4>')).every(s => s.vo.trim().endsWith('<gap 4>')));

// S0 / S1: precision, the price list, shifts
yes('electron: the precise answer', V.electron[0].startsWith('12.12345124')); eq('electron: the true power', Math.round(V.electronTrue), -30);
says('S0002', 'Twelve point one two three four five one two four', 'Ten to the minus thirty kilograms', 'Nine point one zero nine times ten to the minus thirty-one');
eq('every tenth time', V.bells.mod10, Array.from({ length: 10 }, (_, i) => i * 10));
eq('lowest three bits zero', V.bells.and7, Array.from({ length: 100 }, (_, i) => i).filter(i => (i & 7) === 0)); says('S0102', 'thirteen times in a hundred', 'instead of ten');
eq('shift left', [shl(V.shift.a, 3), V.shift.a.toString(2), shl(V.shift.a, 3).toString(2)], [V.shift.aOut, V.shift.aBits, V.shift.aOutBits]);
eq('shift right', [shr(V.shift.b, 3), V.shift.b.toString(2), shr(V.shift.b, 3).toString(2)], [V.shift.bOut, V.shift.bBits, V.shift.bOutBits]);
eq('45 / 8', V.shift.b / 8, V.shift.exact); says('S0103', 'forty-five becomes five');

// S2: averages
const sig = V.signal; eq('fifty readings', sig.length, 50);
const W = V.window; eq('the window', sig.slice(W.t - 4, W.t + 1), W.rows); near('its average', sum(W.rows) / 5, W.avg);
near('rolling step', W.avg + W.newest / 5 - W.oldest / 5, W.next); says('S0201', 'Three point eight, plus a fifth of one, minus a fifth of six, is two point eight');
V.avg.roll.forEach((r, i) => near(`rolling ${i}`, sum(sig.slice(i, i + 5)) / 5, r));
eq('sums', V.sums, sig.slice(0, 46).map((_, i) => sum(sig.slice(i, i + 5))));
eq('the junk average ends at seven', V.avg.badC.at(-1), 7); near('the truth is 5.4', V.avg.roll.at(-1), 5.4); says('S0202', 'ends at seven', 'five point four');
eq('exponential average', [V.emaLevel.int, Math.round(V.emaLevel.float)], [2, 4]); says('S0205', 'settles near two', 'nearly four');
const M5 = V.median5; eq('median', [...M5.win].sort((x, y) => x - y), M5.sorted); eq('middle', M5.sorted[2], M5.median); near('mean', sum(M5.win) / 5, M5.mean);
says('S0206', 'Four, three, one, one and ten', 'three point eight', 'the median is three');

// S3: variance
const VA = V.variance; eq('mean of 1..5', sum(VA.xs) / 5, VA.mean); eq('squared distances', sum(VA.xs.map(x => (x - VA.mean) ** 2)), 10); eq('variance', 10 / 5, VA.var);
says('S0301', 'the mean is three', 'add up to ten', 'the variance is two');
eq('one pass', sum(VA.xs.map(x => x * x)) / 5 - VA.mean ** 2, VA.var); eq('fifty-five', sum(VA.xs.map(x => x * x)), 55); says('S0302', 'Fifty-five over five, minus three squared, is two');
eq('127 squared', 127 ** 2, VA.sq); eq('four and five of them', [4 * VA.sq, 5 * VA.sq], [VA.four, VA.five]);
yes('four fit 16 bits, five do not', VA.four < 2 ** 16 && VA.five >= 2 ** 16 && bits(VA.five) === 17);
says('S0303', 'sixty-four thousand, five hundred and sixteen', 'eighty thousand, six hundred and forty-five', 'seventeen bits');
// running mean in integers: m += (x - m) / k, M2 += (x - m_old)(x - m_new)
{ let m = 0, m2 = 0; const tr = []; VA.xs.forEach((x, i) => { const k = i + 1, d = x - m; m += Math.trunc(d / k); m2 += d * (x - m); tr.push([m, m2]); });
  eq('integer running variance', tr, V.welford.int); eq('it sticks', [m, m2, m2 / 5], [VA.intMean, VA.intM2, VA.intVar]); }
says('S0304', 'the mean sticks at one', 'the variance comes out six, not two');

// S4: shaping the sum
const H = V.horner; eq('Horner', [H.A * H.x ** 3, H.B * H.x ** 2, H.C * H.x], H.terms);
eq('rings', [H.A * H.x + H.B, (H.A * H.x + H.B) * H.x + H.C, ((H.A * H.x + H.B) * H.x + H.C) * H.x], H.rings); eq('both 345', sum(H.terms), H.rings[2]);
says('S0402', 'two, three and four, at ex equals five, both give three hundred and forty-five', 'Three multiplications');
const four1 = 1 - 1 / 6 + 1 / 120 - 1 / 5040; eq('four terms at 1', four1.toFixed(6), '0.841468'); eq('sine 1', Math.sin(1).toFixed(6), '0.841471');
says('S0403', 'point eight four one four six eight', 'point eight four one four seven one');
const T = V.taylor, tay = (x, n) => sum(Array.from({ length: n }, (_, k) => (-1) ** k * x ** (2 * k + 1) / [1, 6, 120, 5040, 362880][k]));
near('four terms at a quarter turn', Math.abs(tay(Math.PI / 2, 4) - 1), T.half[3], 1e-9); near('four terms at a half turn', Math.abs(tay(Math.PI, 4)), T.full4, 1e-9);
yes('within a fifth of pi: x alone under 7%', T.rel1 < 0.07); yes('two terms within a seventh of 1%', T.rel2 < 0.01 / 7); yes('four terms under 2 in 10,000', T.half[3] < 2e-4);
near('seven hundredths at the edges', T.full4, 0.07, 0.006);
says('S0404', 'never more than seven percent', 'a seventh of one percent', 'under two parts in ten thousand', 'seven hundredths');
const D6 = V.div6; D6.rows.forEach(([m, d, s, e]) => { eq(`÷6 row ${m}`, [2 ** s, Math.round(d / 6)], [d, m]); near(`÷6 row ${m} error`, Math.abs(m / d * 6 - 1) * 100, e, 6e-4); });
near('3/16 is 12.5% over', D6.rows[0][3], 12.5); says('S0405', 'Multiply by three and shift by four', 'twelve and a half percent');
eq('smallest shift within 1%', D6.rows.find(r => r[3] < 1).slice(0, 3), [43, 256, 8]); says('S0406', 'Shift by eight, and multiply by forty-three', 'under eight tenths of a percent');
yes('each bit halves the error', D6.rows.slice(1).every((r, i) => Math.abs(r[3] / D6.rows[i][3] - 0.5) < 0.1));
eq('245 → 40', [shr(245 * 171, 10), Math.floor(245 / 6)], [40, 40]);
{ let f = 0; for (let x = 0; x < 100000 && !f; x++) if (shr(x * 171, 10) !== Math.floor(x / 6)) f = x; eq('first miss for 171', f, D6.first171); }
says('S0406', 'a hundred and seventy-one and a shift of ten, two hundred and forty-five becomes forty', 'five hundred and fifteen');
const SI = V.scaleIn; eq('plain sine', SI.inputs.map(v => Math.round(Math.sin(v)) || 0), SI.plain); eq('three answers', new Set(SI.plain).size, 3);
eq('scaled range', [Math.round(Math.PI * 1024), 2 * SI.scaledIn + 1, 2 * 1024 + 1], [SI.scaledIn, SI.nIn, SI.nOut]);
says('S0407', 'seven possible inputs and three possible answers', 'one thousand and twenty-four', 'three thousand, two hundred and seventeen');
const fsin = (v, S = 10) => { const sc = 2 ** S, i3 = Math.round(sc / 6), i5 = S === 10 ? Math.trunc(sc / 120) : Math.round(sc / 120); const xs = shr(v * v, S);
  let t = -Math.floor(xs / 5040); t = shr(xs * (i5 + t), S); t = shr(xs * (-i3 + t), S); return v + shr(v * t, S); };
eq('fsin at a quarter turn', [fsin(1608), Math.round(1024 * Math.sin(1608 / 1024))], [V.fsin.pi2, 1024]); eq('fsin at π', fsin(3216), V.fsin.atPi);
eq('fsin curve', Array.from({ length: 202 }, (_, i) => fsin(i * 16)), V.fsin.curve); eq('fsinFull', V.fsinFull.x.map(v => fsin(v)), V.fsinFull.y);
eq('1,608²', [1608 * 1608, shr(1608 * 1608, 10)], [V.fsinFull.sq, V.fsinFull.sqShift]); near('1/5! scaled', 1024 / 120, 8.53, 0.005); eq('1/3! scaled', Math.round(1024 / 6), 171);
says('S0408', 'a hundred and seventy-one', 'eight point five three', 'one thousand and nineteen', 'one thousand and twenty-four');
near('a quarter off', V.fsin.atPi / 1024, -0.25, 0.005); near('parts add up', sum(V.fsin.parts), V.fsin.atPi / 1024 - Math.sin(3216 / 1024), 1e-9);
near('series part', V.fsin.parts[0], -0.07, 0.006); near('the 8 costs 16 hundredths', V.fsin.parts[2], -0.16, 0.005);
let w12 = 0; for (let v = 0; v <= 4 * 3217; v++) w12 = Math.max(w12, Math.abs(fsin(v, 12) / 4096 - Math.sin(v / 4096))); near('worst at 4,096', w12, V.fsin.worst12, 1e-12); yes('under a tenth', w12 < 0.1);
says('S0409', 'two hundred and fifty-five below zero, a quarter off', 'seven hundredths', 'sixteen hundredths', 'four thousand and ninety-six', 'under a tenth');

// S5: tables
const L = V.lut; eq('17 rows', [L.x17.length, L.x17[0], L.x17.at(-1), L.x17[1] - L.x17[0]], [17, -3200, 3200, 400]);
eq('sine × 1,000', L.x17.map(x => Math.round(1000 * Math.sin(x / 1000)) || 0), V.sin17); says('S0501', 'seventeen inputs four hundred milliradians apart', 'divide by four hundred');
eq('step 512', [L.cx.length, L.cx[1] - L.cx[0], 2 ** 9], [13, 512, 512]); yes('the table: sine × 1,000 at each row, within 1', L.cx.every((x, k) => Math.abs(1000 * Math.sin(x / 1000) - L.cen[k]) < 1));
const RB = V.row1200; eq('row for 1,200', [RB.x + RB.base, (RB.x + RB.base).toString(2), shr(RB.x + RB.base, 9), L.cen[RB.row], Math.round(1000 * Math.sin(RB.x / 1000))], [RB.sum, RB.bits, RB.row, RB.val, RB.true]);
eq('the start', -L.cx[0], RB.base); says('S0502', 'five hundred and twelve, thirteen rows', 'a shift by nine', 'one thousand two hundred', 'three thousand, one hundred and forty-five', 'row eight says eight hundred and thirteen', 'nine hundred and thirty-two');
near('about a half', L.eOff / 1000, 0.5, 0.01); near('about a quarter', L.eCtr / 1000, 0.25, 0.01); yes('halves', Math.abs(L.eCtr / L.eOff - 0.5) < 0.02); says('S0503', 'from about a half to about a quarter');
const TW = V.twoPi; eq('2π', [Math.round(2000 * Math.PI), RB.base + 256, TW.x + TW.base, shr(TW.x + TW.base, 9), L.cx.length - 1], [TW.x, TW.base, TW.sum, TW.row, TW.last]);
says('S0504', 'six thousand, two hundred and eighty-three', 'three thousand, four hundred and one', 'shift right by nine'); says('S0505', 'Row eighteen, in a table of thirteen', 'six rows past the end'); eq('six past', TW.row - TW.last, 6);
const IP = V.interp; eq('neighbours', [IP.x0, IP.y0, IP.x1, IP.y1], [L.cx[8], L.cen[8], L.cx[9], L.cen[9]]);
eq('interpolate', [IP.x - IP.x0, IP.y1 - IP.y0, IP.dx * IP.dy, shr(IP.dx * IP.dy, 9), IP.y0 + shr(IP.dx * IP.dy, 9)], [IP.dx, IP.dy, IP.prod, IP.add, IP.y]);
eq('the old answers', [Math.round(L.eCtr), Math.round(L.eLin)], [254, 32]);
says('S0506', 'nine fifty-one and fourteen sixty-three gives nine hundred and one', 'The truth is nine thirty-two', 'eight thirteen', 'two hundred and fifty-four to thirty-two');
eq('twelve knots', L.knots.length, 12); eq('rounded errors', [Math.round(L.eMine), Math.round(L.eEven)], [23, 41]); says('S0507', 'Twelve points', 'twenty-three', 'forty-one');

// S6: fake floating point
const SC = V.scaling; eq('fpu bytes', SC.fpuBytes, 532); says('S0601', 'five hundred and thirty-two bytes');
eq('a quarter, and four', [SC.quarter[0] / 2 ** SC.quarter[1], SC.four[0] / 2 ** SC.four[1]], [0.25, 4]);
eq('ten billion and one', [SC.big, shr(SC.big, 3), SC.bigNum * 2 ** -SC.bigShift], [10000000001, SC.bigNum, SC.bigVal]); yes('fits 32 bits', SC.bigNum < 2 ** 32);
near('one part in ten billion', (SC.big - SC.bigVal) / SC.big, 1e-10, 1e-12); says('S0602', 'ten billion and one, divided by eight', 'thirty-two bits with a shift of minus three', 'one part in ten billion');
const F = V.fake; for (const [n, bt, s, v, e] of F.t122) { eq(`12.345, shift ${s}`, [Math.round(12.345 * 2 ** s), bits(n), n / 2 ** s], [n, bt, v]); near(`its error`, Math.abs(v - 12.345), e, 1e-12); }
const byS = s => F.t122.find(r => r[2] === s); eq('shift 3: 99, 7 bits', [byS(3)[0], byS(3)[1]], [99, 7]); eq('shift 10: 14 bits', byS(10)[1], 14); eq('shift 27: 31 bits', byS(27)[1], 31);
near('a third', byS(0)[4], 1 / 3, 0.02); near('three hundredths', byS(3)[4], 0.03, 0.001); near('three ten-thousandths', byS(10)[4], 0.0003, 0.00003); near('a billionth', byS(27)[4], 1e-9, 3e-10);
says('S0603', 'twelve, off by a third', 'ninety-nine eighths, off by three hundredths, in seven bits', 'off by three ten-thousandths, in fourteen bits', 'off by about a billionth', 'thirty-one bits');
const FA = V.fakeAdd; eq('add', [shl(FA.a[0], 2), FA.aUp + FA.b[0], shr(FA.sum, 1), shr(FA.sum, 2), FA.h2 / 2 ** FA.out[1]], [FA.aUp, FA.sum, FA.h1, FA.h2, FA.val]);
eq('the add model', F.add, [FA.sum, FA.h1, FA.h2]); yes('507 is too wide, 126 fits', FA.sum > 127 && FA.h1 > 127 && FA.h2 <= 127); eq('shift 5 → 3', FA.b[1] - 2, FA.out[1]);
eq('the numbers stood for', [Math.round(12.345 * 8), Math.round(3.456 * 32)], [FA.a[0], FA.b[0]]); near('their sum', 12.345 + 3.456, FA.aim, 1e-9);
says('S0604', 'ninety-nine, with a shift of three', 'a hundred and eleven, with a shift of five', 'a hundred and twenty-seven');
says('S0605', 'A hundred and twenty-six, with a shift of three: fifteen point seven five', 'Three hundred and ninety-six plus a hundred and eleven is five hundred and seven', 'fifteen point eight zero one');
const FM = V.fakeMul; eq('the operands', [FM.a, FM.b[0] / 2 ** FM.b[1]], [byS(27).slice(0, 3).filter((_, i) => i !== 1), 0.5]);
eq('multiply', [FM.a[0] * FM.b[0], FM.a[1] + FM.b[1]], [FM.tmp, FM.sh]); eq('the halvings', FM.steps, Array.from({ length: 8 }, (_, i) => shr(FM.tmp, i)));
eq('seven halvings to 32 bits', [FM.steps.findIndex(s => s < 2 ** 31), FM.steps[7], FM.sh - 7], [FM.halvings, FM.out[0], FM.out[1]]); eq('the model', F.mul, { tmp: FM.tmp, halvings: FM.halvings });
near('6.1725', FM.out[0] / 2 ** FM.out[1], FM.val, 1e-6); near('about 212 billion', FM.tmp / 1e9, 212, 0.1);
says('S0606', 'about two hundred and twelve billion, with a shift of thirty-five', 'Halve it seven times to fit thirty-two bits: six point one seven two five');
const CP = V.comp, A20 = Math.round(CP.A * 2 ** 20), B20 = Math.round(CP.B * 2 ** 20), C20 = Math.round(CP.C * 2 ** 20);
eq('scaled constants', [A20, B20, C20], [F.comp20[0], F.comp20[1], F.comp20[2]]); eq('x²', CP.x * CP.x, CP.xx);
eq('products', [A20 * CP.xx, B20 * CP.x, C20], CP.parts20); eq('total', sum(CP.parts20), CP.total20); eq('the answer', shr(CP.total20, 20), CP.out20);
yes('every product fits', CP.parts20.every(p => p <= CP.max32) && CP.total20 <= CP.max32); eq('max32', 2 ** 31 - 1, CP.max32);
near('floating point', CP.A * CP.x ** 2 + CP.B * CP.x + CP.C, CP.y, 0.05); eq('one more bit', [Math.round(CP.A * 2 ** 21), Math.round(CP.A * 2 ** 21) * CP.xx], [CP.A21, CP.ax21]);
yes('overflows', CP.ax21 > CP.max32); eq('comp21', F.comp21, [CP.A21, CP.ax21]); eq('ten-bit reading', CP.x, 2 ** 10 - 1);
says('S0607', 'two to the twentieth', 'twelve fifty-four, against twelve fifty-four point one', 'one more bit, and the first product overflows');

// S7: the sum from 1 to 100
const G = V.gauss; eq('Gauss', [G.n * (G.n + 1) / 2, G.n + 1, G.n / 2, sum(Array.from({ length: G.n }, (_, i) => i + 1))], [G.sum, G.pair, G.pairs, G.sum]);
eq('16-bit', [G.n16, G.n16 * (G.n16 + 1) / 2], [2 ** 16 - 1, G.sum16]); yes('needs 32 bits', G.sum16 > 2 ** 16 && G.sum16 < 2 ** 32);
says('S0702', 'a hundred additions', 'fifty pairs of a hundred and one', 'Five thousand and fifty', 'a sixteen-bit count needs a thirty-two-bit answer');

// figures typed as text in a scene are the model's
const typed = {
  'e.tsx': ['171 for 170.67', '683 for 682.67', 'scale by 4,096 (683 and 34)', '1,608 × 1,608', 'at π (x = 3,216)', 'x245 = 245'],
  'f.tsx': ['x = −3,200 … 3,200, every 400', "'index = (x + 3200) / 400;'", "'index = (x + 3145) >> 9;'", "'index = (x + 3145 + 256) >> 9;'", '>6,283<'],
  'g.tsx': ['507 units: far too wide', '8-bit numerator: −127 … 127', 'y = A·x²', '8 bits · 127 wide'],
};
for (const [f, l] of Object.entries(typed)) for (const t of l) yes(`${f} shows "${t}"`, src[f].includes(t));
eq('170.67 and 682.67', [(1024 / 6).toFixed(2), (4096 / 6).toFixed(2), Math.round(4096 / 6), Math.round(4096 / 120)], ['170.67', '682.67', 683, 34]);
eq('3,216 is the last input under π', [Math.floor(Math.PI * 1024), Math.round(Math.PI / 2 * 1024)], [3216, 1608]);
eq('3,145 + 256', [RB.base, TW.base - RB.base, 512 / 2], [3145, 256, 256]); eq('6,283', TW.x, 6283); eq('507', FA.sum, 507); eq('127', 2 ** 7 - 1, 127);
// scenes read the rest from V
for (const n of ['4,345', '4345', '1000011111001', '9,684', '9684', '45,069', '45069', '212,085,485,056', '212085485056', '1,315,493,094', '1315493094', '2,194,571,313', '2194571313', '1,097,808,921', '214,538,445', '3,145,728', '1,656,917,852', '1656917852', '10,000,000,001', '1,250,000,000', '2,147,450,880', '64,516', '80,645', '5,050', '1254.1', '15.801', '6.1725', '0.841468', '12,944,671', '414,229,463']) yes(`a scene hard-codes ${n}`, !all.includes(n));
for (const f of files.filter(f => /^[a-h]\.tsx$/.test(f))) yes(`${f} reads V`, /\bV\.\w+/.test(src[f]));
// wording: nothing points at a source; "series" only as the maths word
const spoken = Object.values(vo).join(' ');
for (const w of ['the book', 'chapter', 'section', 'page', 'figure', 'the author', 'introduction', 'tutorial', 'interview', 'video', 'earlier', 'guide']) yes(`narration says "${w}"`, !new RegExp(`\\b${w}s?\\b`, 'i').test(spoken));
yes('"series" is the sum of terms', [...spoken.matchAll(/(\w+) series\b/gi)].every(m => /^(a|the|taylor)$/i.test(m[1])));
const shown = all.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
for (const w of ['the book', 'chapter', 'figure', 'the author', 'tutorial', 'interview']) yes(`a scene shows "${w}"`, !new RegExp(`\\b${w}s?\\b`, 'i').test(shown));
if (bad.length) { console.error(`${bad.length} FAILED, ${ok} passed\n` + bad.join('\n')); process.exit(1); }
console.log(`${ok}/${ok} values check`);
