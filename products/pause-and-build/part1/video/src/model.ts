// Every array and number on screen, computed here and asserted against ../../check
// (partition-trace.txt, partition.c's named tests, part1-check.c's slips). A mismatch throws at load.

export type Item = {id: number; v: number};
export type Pass = {k: number; val: number; swap: [number, number] | null; i: number; kAfter: number; arr: Item[]};

const fail = (m: string) => { throw new Error('model check failed: ' + m); };
const eq = (a: unknown, b: unknown, m: string) => { if (JSON.stringify(a) !== JSON.stringify(b)) fail(`${m}: ${JSON.stringify(a)} vs ${JSON.stringify(b)}`); };

/** The program as shown on screen, run with identity-tracked cells so the animation can move keys. */
export function trace(vals: number[], m: number, n: number, v: number) {
  const arr: Item[] = vals.map((x, id) => ({id, v: x}));
  let i = m - 1, k = m;
  const passes: Pass[] = [];
  while (k <= n) {
    const val = arr[k].v;
    let swap: [number, number] | null = null;
    if (arr[k].v < v) { const t = arr[i + 1]; arr[i + 1] = arr[k]; arr[k] = t; swap = [i + 1, k]; i = i + 1; }
    k = k + 1;
    passes.push({k: k - 1, val, swap, i, kAfter: k, arr: arr.map(x => ({...x}))});
  }
  return {i, arr, passes};
}

// ---- the worked run (check/partition-trace.txt)
export const RUN_IN = [7, 2, 9, 4, 4, 1, 8, 3];
export const RUN_V = 4;
export const RUN = trace(RUN_IN, 0, 7, RUN_V);
eq(RUN.i, 2, 'run returns 2');
eq(RUN.arr.map(x => x.v), [2, 1, 3, 4, 4, 7, 8, 9], 'run final array');
eq(RUN.passes.map(p => p.swap), [null, [0, 1], null, null, null, [1, 5], null, [2, 7]], 'run swaps');
eq(RUN.passes.map(p => p.i), [-1, 0, 0, 0, 0, 1, 1, 2], 'run i per pass');
export const SORTED = [...RUN_IN].sort((a, b) => a - b);

// ---- postcondition (with the permutation clause) and the slips
const post = (before: number[], after: number[], m: number, n: number, v: number, i: number) => {
  if (!(m - 1 <= i && i <= n)) return false;
  for (let j = m; j <= i; j++) if (!(after[j] <= v)) return false;
  for (let j = i + 1; j <= n; j++) if (!(after[j] >= v)) return false;
  const a = before.slice(m, n + 1).sort((x, y) => x - y), b = after.slice(m, n + 1).sort((x, y) => x - y);
  if (JSON.stringify(a) !== JSON.stringify(b)) return false;
  for (let j = 0; j < before.length; j++) if ((j < m || j > n) && before[j] !== after[j]) return false;
  return true;
};
type Variant = 'right' | 'copy' | 'im' | 'klt' | 'le';
function run(vals: number[], m: number, n: number, v: number, kind: Variant) {
  const A = [...vals];
  let i = kind === 'im' ? m : m - 1, k = m;
  let guard = 0;
  while (kind === 'klt' ? k < n : k <= n) {
    if (++guard > 100) break;
    const small = kind === 'le' ? A[k] <= v : A[k] < v;
    if (small) {
      if (kind === 'copy') A[i + 1] = A[k];
      else { const t = A[i + 1]; A[i + 1] = A[k]; A[k] = t; }
      i = i + 1;
    }
    k = k + 1;
  }
  return {i, A};
}

// ---- the ten named tests (partition.c), in rack order
export type Test = {name: string; why: string; input: string; v: number; vals: number[]; m: number; n: number; expect: number; ret: string};
export const TESTS: Test[] = [
  {name: 'empty stretch', why: 'loop must not run', input: 'm = n+1', v: 3, vals: [5, 6], m: 1, n: 0, expect: 0, ret: 'i = m−1'},
  {name: 'one cell < v', why: 'smallest stretch', input: '2', v: 3, vals: [2], m: 0, n: 0, expect: 0, ret: '0'},
  {name: 'one cell = v', why: 'ties go right', input: '3', v: 3, vals: [3], m: 0, n: 0, expect: -1, ret: '−1'},
  {name: 'all < v', why: 'i reaches n', input: '1 2 0', v: 5, vals: [1, 2, 0], m: 0, n: 2, expect: 2, ret: '2'},
  {name: 'all ≥ v', why: 'i stays at m−1', input: '5 6 5', v: 5, vals: [5, 6, 5], m: 0, n: 2, expect: -1, ret: '−1'},
  {name: 'all equal to v', why: 'ties everywhere', input: '4 4 4 4', v: 4, vals: [4, 4, 4, 4], m: 0, n: 3, expect: -1, ret: '−1'},
  {name: 'already partitioned', why: 'only self-swaps', input: '1 2 7 8', v: 5, vals: [1, 2, 7, 8], m: 0, n: 3, expect: 1, ret: '1'},
  {name: 'reverse order', why: 'must travel', input: '8 7 2 1', v: 5, vals: [8, 7, 2, 1], m: 0, n: 3, expect: 1, ret: '1'},
  {name: 'negatives, v absent', why: 'v not in array', input: '−3 5 −1 0 9', v: 1, vals: [-3, 5, -1, 0, 9], m: 0, n: 4, expect: 2, ret: '2'},
  {name: 'inner stretch only', why: 'outside must not move', input: '9 [1 8 2 7] 0', v: 5, vals: [9, 1, 8, 2, 7, 0], m: 1, n: 4, expect: 2, ret: '2'},
];
TESTS.forEach(t => {
  const r = run(t.vals, t.m, t.n, t.v, 'right');
  eq(r.i, t.expect, `test ${t.name} returns`);
  if (!post(t.vals, r.A, t.m, t.n, t.v, r.i)) fail(`test ${t.name} postcondition`);
});
/** Which tests (1-based, rack order) catch each slip. part1-check.c: copy {8,9,10}, i=m {1,2,4,7,8,9,10}, k<n {2,4,8}, <= none. */
export const CATCH: Record<'copy' | 'im' | 'klt' | 'le', number[]> = {copy: [], im: [], klt: [], le: []};
(['copy', 'im', 'klt', 'le'] as const).forEach(kind => {
  TESTS.forEach((t, ti) => { const r = run(t.vals, t.m, t.n, t.v, kind); if (!post(t.vals, r.A, t.m, t.n, t.v, r.i)) CATCH[kind].push(ti + 1); });
});
eq(CATCH, {copy: [8, 9, 10], im: [1, 2, 4, 7, 8, 9, 10], klt: [2, 4, 8], le: []}, 'slip catches');

// ---- the two tempting wrong answers
export const FILL = {vals: [7, 2, 9, 4], v: 4, out: [4, 4, 4, 4], i: -1};
if (!(FILL.out.every(x => x <= 4) && FILL.out.every(x => x >= 4))) fail('fill meets the inequalities');
if (post(FILL.vals, FILL.out, 0, 3, 4, FILL.i)) fail('fill must fail the permutation clause');
export const COPY = run([7, 2], 0, 1, 4, 'copy');
eq([COPY.i, COPY.A], [0, [2, 2]], 'copy on 7 2');

// ---- self-swaps on 1 2 7 8, v = 5
export const SELF = trace([1, 2, 7, 8], 0, 3, 5);
eq(SELF.passes.slice(0, 2).map(p => p.swap), [[0, 0], [1, 1]], 'two self-swaps');

// ---- the random runs (partition.c)
export const RANDOM = {runs: 20000, checks: 1531728};
