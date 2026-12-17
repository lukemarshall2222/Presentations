// Values shown on screen, computed here and asserted against the results of check/part14-{c,ptr,java}.py.
const assert = (c: boolean, m: string) => { if (!c) throw new Error('model.ts: ' + m); };
const eq = (a: unknown, b: unknown, m: string) => assert(JSON.stringify(a) === JSON.stringify(b), m);

// ---- locate_max: the first index of the maximum, with the belt's holders along the way
const run = (a: number[], n = a.length) => { let idx = 0; const held = [0]; for (let j = 1; j <= n - 1; j++) if (a[idx] < a[j]) { idx = j; held.push(j); } return {idx, held}; };
export const BOXERS = [3, 1, 4, 1, 5, 2];
export const HOLDERS = run(BOXERS).held;
eq(HOLDERS, [0, 2, 4], 'the belt goes 0, 2, 4');

// ---- the pointer model: data plus offset (part14-ptr.py)
export const BLOCK = [9, 4, 7, 2, 8, 6, 1, 3], OFS = 2;
export const at = (i: number) => BLOCK[OFS + i];
eq([at(0), at(1), at(2)], [7, 2, 8], 'a[0], a[1], a[2]');
export const valid = (ofs: number, n: number, len: number) => ofs >= 0 && ofs + n <= len;
// the fleet of S1-3: four boats from offset 2 in a block of eight
export const FLEET = 4; assert(valid(OFS, FLEET, BLOCK.length), 'the fleet fits');

// ---- pause S1-4: a block of 8, a at offset 5
export const P_LEN = 8, P_OFS = 5;
export const VALID_N = Array.from({length: 12}, (_, n) => n).filter(n => valid(P_OFS, n, P_LEN));
export const CALL_N = VALID_N.filter(n => n > 0);
eq(VALID_N, [0, 1, 2, 3], 'valid a n for n = 0..3'); eq(CALL_N, [1, 2, 3], 'locate_max accepts 1, 2, 3');

// ---- the four calls of S1-7 (part14-c.py compiles and runs the C)
export const CALLS = [
  {call: 'locate_max(blk, 5)', blk: [2, 7, 7, 1, 3], ofs: 0, n: 5},
  {call: 'locate_max(blk + 2, 3)', blk: [100, 0, 2, 8, 1, 50], ofs: 2, n: 3},
  {call: 'locate_max(blk, 1)', blk: [4], ofs: 0, n: 1},
  {call: 'locate_max(blk, 6)', blk: [5, 3, 8, 6, 2], ofs: 0, n: 6},
].map(c => ({...c, ok: valid(c.ofs, c.n, c.blk.length), ans: valid(c.ofs, c.n, c.blk.length) ? run(c.blk.slice(c.ofs), c.n).idx : null}));
eq(CALLS.map(c => c.ans), [1, 1, 0, null], 'answers 1, 1, 0, and one read past the block');
eq(CALLS.map(c => c.ok), [true, true, true, false], 'only the fourth breaks valid a n');

// ---- the loop's hazard (S1-6)
export const INT32_MAX = 2 ** 31 - 1; eq(INT32_MAX, 2147483647, 'INT32_MAX');

// ---- swap (S2-2 to S2-5)
export const REC = {x: 1, y: 2};
const swapV = (a: {x: number; y: number}) => ({x: a.y, y: a.x});
const swapP = (a: {x: number; y: number}) => { const tmp = a.y; a.y = a.x; a.x = tmp; };
const callerV = {...REC}; export const BACK = swapV(callerV); export const KEPT = callerV;
export const CHANGED = {...REC}; swapP(CHANGED);
eq([KEPT, BACK, CHANGED], [{x: 1, y: 2}, {x: 2, y: 1}, {x: 2, y: 1}], 'by value keeps, by pointer changes');

// ---- aliasing (S2-6)
const f = (mem: number[], p: number, q: number) => { mem[p] = 1; mem[q] = 2; return mem[p]; };
export const APART = f([0, 0], 0, 1), SAME = f([0], 0, 0);
eq([APART, SAME], [1, 2], 'f returns 1 apart, 2 aliased');

// ---- the directory (S4-2 to S4-4)
const calls: [string, number][] = [['Ada', 12], ['Ada', 40]];
const v1 = new Map<string, number>(); calls.forEach(([n, r]) => v1.set(n, r));
export const DIR1 = [...v1.entries()]; eq(DIR1, [['Ada', 40]], 'one entry, room 40');
const v2 = new Map<string, number>(); export const THROWN: string[] = [];
calls.forEach(([n, r]) => { if (v2.has(n)) THROWN.push(`Employee '${n}' already exists`); else v2.set(n, r); });
export const DIR2 = [...v2.entries()]; eq(DIR2, [['Ada', 12]], 'the map is unchanged'); eq(THROWN, ["Employee 'Ada' already exists"], 'the message');
