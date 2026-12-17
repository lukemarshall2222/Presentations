// Values shown on screen, computed here and asserted against check/part12-*.py's verified results.
const assert = (c: boolean, m: string) => { if (!c) throw new Error('model.ts: ' + m); };

// ---- test_ce: requires 0 <= x <= 10 /\ 3 <= y <= 17; x <- x + y; ensures 17 <= x <= 42 (part12-values.py)
export const CE = {x0: 0, y: 3};
export const X1 = CE.x0 + CE.y;
assert(0 <= CE.x0 && CE.x0 <= 10 && 3 <= CE.y && CE.y <= 17, 'model meets the precondition');
assert(X1 === 3 && !(17 <= X1), 'x becomes 3, failing the lower bound');

// ---- test_map: Map.set x 0 3 on [|1 => 3; _ => 0|] (part12-values.py)
type Lit = {elts: [number, number][]; others: number};
const get = (m: Lit, i: number) => (m.elts.find(([k]) => k === i)?.[1] ?? m.others);
export const MAP_X: Lit = {elts: [[1, 3]], others: 0};
export const MAP_R: Lit = {elts: [[0, 3], [1, 3]], others: 0};
for (let i = -5; i <= 5; i++) assert(get(MAP_R, i) === (i === 0 ? 3 : get(MAP_X, i)), 'result = Map.set x 0 3');
assert(get(MAP_R, 0) === get(MAP_R, 1), 'result[0] = result[1]');
export const lit = (m: Lit) => `[|${m.elts.map(([k, v]) => `${k} => ${v}`).join('; ')}; _ => ${m.others}|]`;
assert(lit(MAP_X) === '[|1 => 3; _ => 0|]' && lit(MAP_R) === '[|0 => 3; 1 => 3; _ => 0|]', 'printed literals');

// ---- incr / main under --check-ce (part12-checkce.py): a = 0, model gives incr results 1 then 5
export const A = 0, R1 = 1, R2 = 5;
assert(R1 > A && R2 > R1 && R2 !== A + 2, 'abstract run: allowed by result > x, and breaks main');
assert(A + 1 + 1 === A + 2 && A + 1 !== A + 2, 'concrete run passes; one call fails');

// ---- max_sum test () (part12-execute.py): (45, 10)
export const ARR = [9, 5, 0, 2, 7, 3, 2, 1, 10, 6];
export const TALLY = ARR.reduce<number[]>((acc, v) => [...acc, (acc.at(-1) ?? 0) + v], []);
export const RUNMAX = ARR.reduce<number[]>((acc, v) => [...acc, Math.max(acc.at(-1) ?? 0, v)], []);
assert(TALLY.join(',') === '9,14,14,16,23,26,28,29,39,45', 'running tally');
assert(TALLY.at(-1) === 45 && RUNMAX.at(-1) === 10, 'test () = (45, 10)');
// a crown on each new strict maximum: index 0 (9) and index 8 (10)
export const CROWNS = ARR.map((v, i) => (i === 0 || v > RUNMAX[i - 1] ? i : -1)).filter(i => i >= 0);
assert(CROWNS.join(',') === '0,8', 'crowns at 9 and 10');

// ---- --real triples (part12-execute.py)
export const REAL_SINGLE = '-148,128,24', REAL_DEFAULT = '-16493,16384,113';
