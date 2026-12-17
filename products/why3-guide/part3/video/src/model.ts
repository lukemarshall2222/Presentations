// Values the scenes show, computed here and asserted against the check scripts' results
// (products/why3-guide/check/part3-*.py, all passing) and the outline's verified values.
const assert = (c: boolean, m: string) => { if (!c) throw new Error('part3 model check failed: ' + m); };
const eq = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// ---------------------------------------------------------------- list search (part3-search.py)
export type Opt = {some: number} | null;
export const nth = (i: number, l: number[]): Opt => (i >= 0 && i < l.length ? {some: l[i]} : null);
export const search = (i: number, l: number[]): number => (l.length === 0 ? i : l[0] === 0 ? i : search(i + 1, l.slice(1)));
/** search_loop, stepping: the (i, s) states at the top of each pass, then the exit state. */
export const loopStates = (l: number[]) => {
  const out: {i: number; s: number[]}[] = [];
  let i = 0, s = l;
  out.push({i, s});
  while (s.length && s[0] !== 0) { i++; s = s.slice(1); out.push({i, s}); }
  return out;
};
export const LIST_A = [3, 8, 0, 5, 0];
export const LIST_B = [4, 7, 1];
assert(search(0, LIST_A) === 2 && search(0, LIST_B) === 3, 'search results 2 and 3');
assert(eq(nth(2, LIST_A), {some: 0}) && nth(9, LIST_A) === null, 'nth 2 = Some 0, nth 9 = None');
export const LOOP_A = loopStates(LIST_A);
assert(eq(LOOP_A.map(x => x.i), [0, 1, 2]) && eq(LOOP_A.map(x => x.s.length), [5, 4, 3]), 'loop i 0,1,2 and |s| 5,4,3');
// the non-tail version: 1 + (1 + 0)
const simple = (l: number[]): number => (l.length === 0 ? 0 : l[0] === 0 ? 0 : 1 + simple(l.slice(1)));
assert(simple(LIST_A) === 2, 'non-tail version agrees');
// the three invariant lines hold at every state of the loop, on our example
for (const {i, s} of LOOP_A) {
  assert(i >= 0 && i + s.length === LIST_A.length, 'inv 1');
  s.forEach((v, j) => assert(v === LIST_A[i + j], 'inv 2'));
  for (let j = 0; j < i; j++) assert(LIST_A[j] !== 0, 'inv 3');
}
// lexicographic: (1, 9) < (2, 0)
export const LEX_A = [2, 0], LEX_B = [1, 9];
assert(LEX_B[0] < LEX_A[0], 'lexicographic step');

// ---------------------------------------------------------------- N-queens (part3-queens.py)
export const consistentRow = (b: number[], pos: number, q: number) => b[q] !== b[pos] && b[q] - b[pos] !== pos - q && b[pos] - b[q] !== pos - q;
export const isConsistent = (b: number[], pos: number) => { for (let q = 0; q < pos; q++) if (!consistentRow(b, pos, q)) return false; return true; };
/** check_is_consistent with the exception: which row and which of the three tests raises, or null. */
export const checkRaise = (b: number[], pos: number): {q: number; test: number} | null => {
  for (let q = 0; q < pos; q++) {
    const bq = b[q], bpos = b[pos];
    if (bq === bpos) return {q, test: 1};
    if (bq - bpos === pos - q) return {q, test: 2};
    if (bpos - bq === pos - q) return {q, test: 3};
  }
  return null;
};
class Found extends Error {}
/** bt_queens as the source writes it, raising Found for Solution. Records every assignment if asked. */
export const btQueens = (board: number[], n: number, pos: number, log?: {pos: number; i: number}[]): void => {
  if (pos === n) throw new Found();
  for (let i = 0; i < n; i++) {
    board[pos] = i;
    log?.push({pos, i});
    if (isConsistent(board, pos)) btQueens(board, n, pos + 1, log);
  }
};
/** Runs the search from a prefix; true if it raised Solution. */
export const runFrom = (prefix: number[], n: number, log?: {pos: number; i: number}[]) => {
  const board = [...prefix, ...Array(n - prefix.length).fill(0)];
  try { btQueens(board, n, prefix.length, log); return {raised: false, board}; } catch (e) { if (e instanceof Found) return {raised: true, board}; throw e; }
};
const countSolutions = (n: number) => {
  let c = 0;
  const go = (b: number[], pos: number) => { if (pos === n) { c++; return; } for (let i = 0; i < n; i++) { b[pos] = i; if (isConsistent(b, pos)) go(b, pos + 1); } };
  go(Array(n).fill(0), 0);
  return c;
};
export const COUNTS = [1, 2, 3, 4, 5, 6, 7, 8].map(countSolutions);
assert(eq(COUNTS, [1, 0, 0, 2, 10, 4, 40, 92]), 'solution counts 1 0 0 2 10 4 40 92');
export const RAISES = [1, 2, 3, 4, 5, 6, 7, 8].map(n => runFrom([], n).raised);
assert(eq(RAISES, [true, false, false, true, true, true, true, true]), 'queens raises except n = 2, 3');
export const SOL8 = runFrom([], 8).board;
assert(eq(SOL8, [0, 4, 7, 5, 2, 6, 1, 3]), 'first 8x8 solution');
export const SOL5 = runFrom([], 5).board;
assert(eq(SOL5, [0, 2, 4, 1, 3]), 'first 5x5 solution');
// S0302: pos = 3 and q = 1 on the 5x5 solution: safe in all three tests, and row 3 is consistent with rows 0..2
assert(consistentRow(SOL5, 3, 1) && isConsistent(SOL5, 3), 'S0302 example is consistent');
// S0303: a board where row 1 attacks row 3 through the second test, so Inconsistent 1 is raised there
export const RAISE_BOARD = [4, 2, 6, 0];
assert(eq(checkRaise(RAISE_BOARD, 3), {q: 1, test: 2}), 'S0303 raise from q = 1, second test');
// S0404: 6x6, prefix [1, 3] is reached by the run (row 0 = 0 has no solution; 3 is row 1's first consistent column),
// and in row 2 columns 0..4 lead nowhere while column 5 leads to the solution [1, 3, 5, 0, 2, 4].
export const N6 = 6, PRE6 = [1, 3];
assert(!runFrom([0], 6).raised, 'no 6x6 solution starts with 0');
assert([0, 1, 2].every(c => !isConsistent([1, c], 1)) && isConsistent([1, 3], 1), 'row 1 first tries 3');
export const ROW2 = [0, 1, 2, 3, 4, 5].map(c => ({c, consistent: isConsistent([1, 3, c], 2), extends: isConsistent([1, 3, c], 2) && runFrom([1, 3, c], 6).raised}));
assert(eq(ROW2.map(r => r.extends), [false, false, false, false, false, true]), 'row 2: only column 5 extends');
assert(eq(runFrom([], 6).board, [1, 3, 5, 0, 2, 4]), 'first 6x6 solution');
// S0403: an 8x8 prefix of three rows that the search cannot extend; the board before and after its normal return
const findDeadPrefix = () => {
  for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) for (let c = 0; c < 8; c++) {
    const p = [a, b, c];
    if (isConsistent(p, 1) && isConsistent(p, 2) && !runFrom(p, 8).raised) return p;
  }
  throw new Error('no dead prefix');
};
export const DEAD = findDeadPrefix();
export const OLD_BOARD = [...DEAD, 0, 0, 0, 0, 0];
export const NEW_BOARD = runFrom(DEAD, 8).board;
assert(eq(NEW_BOARD.slice(0, 3), DEAD) && !eq(NEW_BOARD.slice(3), OLD_BOARD.slice(3)), 'prefix kept, rows below changed');

// ---------------------------------------------------------------- the queue (part3-queue.py)
export type Q = {front: number[]; lenf: number; rear: number[]; lenr: number};
const rev = (l: number[]) => [...l].reverse();
export const inv = (q: Q) => q.front.length === q.lenf && q.lenf >= q.rear.length && q.rear.length === q.lenr;
export const create = (f: number[], lf: number, r: number[], lr: number): Q => (lf >= lr ? {front: f, lenf: lf, rear: r, lenr: lr} : {front: [...f, ...rev(r)], lenf: lf + lr, rear: [], lenr: 0});
export const enqueue = (x: number, q: Q): Q => create(q.front, q.lenf, [x, ...q.rear], q.lenr + 1);
export const sequence = (q: Q) => [...q.front, ...rev(q.rear)];
// S0501: front [1, 2], rear [4, 3]: contents 1 2 3 4, lengths 2 2 2 2
export const Q501: Q = {front: [1, 2], lenf: 2, rear: [4, 3], lenr: 2};
assert(inv(Q501) && eq(sequence(Q501), [1, 2, 3, 4]), 'S0501 queue');
// S0506: front [1], rear [3, 2]: create rebuilds to front [1, 2, 3]
export const Q506 = create([1], 1, [3, 2], 2);
assert(eq(Q506, {front: [1, 2, 3], lenf: 3, rear: [], lenr: 0}), 'S0506 rebuild');
// S0508 pause: front [1], rear [2], enqueue 3
export const Q508: Q = {front: [1], lenf: 1, rear: [2], lenr: 1};
export const Q508b = enqueue(3, Q508);
assert(inv(Q508) && eq(Q508b, {front: [1, 2, 3], lenf: 3, rear: [], lenr: 0}) && eq(sequence(Q508b), [1, 2, 3]), 'S0508 pause answer');
// the by witness
assert(inv({front: [], lenf: 0, rear: [], lenr: 0}), 'by witness');

// ---------------------------------------------------------------- type t (part3-invariant.py)
export const invT = (a: number, b: boolean) => !b || a >= 0;
export const TRACE = [{a: 0, ok: invT(0, true)}, {a: -1, ok: invT(-1, true)}, {a: 0, ok: invT(0, true)}];
assert(eq(TRACE.map(t => t.ok), [true, false, true]), 'S0601 trace');
assert(invT(42, true), 'witness 42, true');
