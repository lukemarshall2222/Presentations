// Every figure on screen, as the studies state them (outline figures block and Appendix A.4),
// plus the derived values, computed here. tools/values-check.mjs asserts them against check/check.py.

export const VERICODING = [
  {t: 'Dafny', v: 82.2}, {t: 'Verus', v: 44.3}, {t: 'Lean', v: 26.8},
];
export const SBE = {spark: {vcs: 772, unproved: 0, coq: 0, pop: 377, init: 71}, acsl: {vcs: 297, unproved: 1, coq: 3, pop: 93}, minutes: 8, algos: 50, students: 2, months: 3};
export const SBE_ACSL_AUTO = SBE.acsl.vcs - SBE.acsl.unproved - SBE.acsl.coq; // 293
export const POP_REST = SBE.spark.pop - SBE.spark.init; // 306
export const PER_STUDENT_MONTH = Math.round((SBE.algos / (SBE.students * SBE.months)) * 10) / 10; // 8.3

export const JP = {autopilot: {praxis: 97.0, z3: 98.5}, tokeneer: {praxis: 95.0, z3: 97.0, simplify: 86.4}};

export const FLOAT = {total: 619, rte: 540, rteCvc4: 470, lem: 79, lemAlt: 70};
export const pct1 = (a: number, b: number) => (Math.round((1000 * a) / b) / 10).toFixed(1);
export const FLOAT_CVC4_PCT = pct1(FLOAT.rteCvc4, FLOAT.rte); // 87.0
export const FLOAT_ALT_PCT = pct1(FLOAT.lemAlt, FLOAT.lem);   // 88.6

// EMBENCH: SPARK vs C execution time, percent (Georgiou, Butcher & Moy, Table 6); grades from Table 2
export const EMBENCH: {t: string; v: number; g: 'Silver' | 'Bronze'}[] = [
  {t: 'aha-mont64', v: -24.07, g: 'Silver'}, {t: 'crc32', v: 0.0, g: 'Silver'}, {t: 'edn', v: 8.56, g: 'Silver'},
  {t: 'huffbench', v: 2.54, g: 'Silver'}, {t: 'matmult-int', v: 4.27, g: 'Silver'}, {t: 'nettle-aes', v: 10.91, g: 'Silver'},
  {t: 'nsichneu', v: 7.55, g: 'Silver'}, {t: 'st', v: -16.7, g: 'Bronze'}, {t: 'ud', v: 9.49, g: 'Bronze'},
  {t: 'minver', v: -0.66, g: 'Bronze'}, {t: 'nbody', v: 38.83, g: 'Bronze'},
];
export const EMB_SILVER = EMBENCH.filter(e => e.g === 'Silver').length; // 7
export const EMB_WITHIN = EMBENCH.filter(e => Math.abs(e.v) <= 10).length; // 7

export const NACL = [
  {lvl: '-O0', tweet: 2.2, revised: 1.6}, {lvl: '-O1', tweet: 3.25, revised: 2.1}, {lvl: '-O2', tweet: 3.5, revised: 2.1},
];

export const RUST = {slow: 1.77, oob: 52.7, sets: [1.96, 1.35]};
export const RUST_OOB_X = Math.round((RUST.slow - 1) * RUST.oob) / 100; // 0.41

export const TINYNF = {langs: ['Ada', 'C#', 'C', 'Rust'], restricted: [229, 233, 267, 586], flexible: [375, 439, 418, 791]};
export const ADA_BELOW_C_PCT = Math.round((100 * (267 - 229)) / 267); // 14
export const RUST_OVER_ADA = Math.round((586 / 229) * 10) / 10; // 2.6

export type RatioKind = 'proof' | 'spec' | 'mixed';
export const RATIOS: {t: string; tool: string; r: number; kind: RatioKind; note?: string}[] = [
  {t: 'seL4', tool: 'Isabelle', r: 20, kind: 'proof'},
  {t: 'Verus system 1', tool: 'Verus', r: 10, kind: 'proof'},
  {t: 'Verus system 2', tool: 'Verus', r: Math.round((11 / 4.6) * 10) / 10, kind: 'proof', note: '11k : 4.6k, updated'},
  {t: 'Ironclad', tool: 'Dafny', r: 5, kind: 'proof'},
  {t: 'EverCrypt', tool: 'F*', r: 3, kind: 'proof'},
  {t: 'quicksort', tool: 'SPARK', r: 13.8, kind: 'spec'},
  {t: 'insertion sort', tool: 'SPARK', r: 8.3, kind: 'spec'},
  {t: 'hash map', tool: 'SPARK', r: 6.4, kind: 'spec'},
  {t: 'error bound', tool: 'SPARK', r: 400 / 25, kind: 'mixed', note: '400 : 25 lines, ghost : code'},
  {t: '10 case studies', tool: 'Dafny', r: 1.14, kind: 'mixed', note: 'spec + proof : code + tests'},
];
export const SHOLIS = {py: 19, kloc: 27, perPY: Math.round(27000 / 19)}; // 1421

export const VTB = [
  {t: 'CBMC', v: 18.11}, {t: 'Dafny'}, {t: 'Why3'}, {t: 'VerCors'}, {t: 'Frama-C'}, {t: 'Verus'}, {t: 'VeriFast', v: 0.43},
] as {t: string; v?: number}[];
export const ALGOVERI = [{t: 'Dafny', v: 40.3}, {t: 'Verus', v: 24.7}];
export const MARMA = {n: 71, union: 36, best: 24, unionPct: pct1(36, 71), bestPct: pct1(24, 71)}; // 50.7, 33.8
export const PIJ = {kloc: 77.7, human: 1.8, agent: Math.round((77.7 - 1.8) * 10) / 10, vcs: 49280}; // 75.9
