// Values shown on screen, recomputed and asserted at load. The full checks are ../../check/part15-*.py.
const ok = (c: boolean, m: string) => { if (!c) throw new Error('model: ' + m); };

// S2-6: the run of max_array over the ring-toss array
export const ARR = [3, 1, 4, 1, 5, 2];
export type Step = {i: number; m: number; ind: number};
export const runMax = (a: number[]): {steps: Step[]; ret: [number, number]} => {
  let i = 0, m = a[0], ind = 0;
  const steps: Step[] = [{i, m, ind}];
  for (i = i + 1; i < a.length; i++) { if (a[i] > m) { m = a[i]; ind = i; } steps.push({i, m, ind}); }
  return {steps, ret: [m, ind]};
};
export const RUN = runMax(ARR);
ok(RUN.ret[0] === 5 && RUN.ret[1] === 4, 'max_array returns (5, 4)');
ok(RUN.steps[2].m === 4 && RUN.steps[2].ind === 2, 'm takes 4 at index 2');
RUN.steps.forEach(s => { ok(s.m === ARR[s.ind], 'm = a[ind]'); for (let j = 0; j <= s.i; j++) ok(s.m >= ARR[j], 'm_is_max'); });
// the printed contract accepts (0, 4) as well: it never mentions max
const post = (a: number[], ret: [number, number]) => ret[1] >= 0 && ret[1] < a.length && a.every(x => a[ret[1]] >= x);
ok(post(ARR, RUN.ret) && post(ARR, [0, 4]), 'both pairs meet the printed contract');

// S2-9: a state that satisfies the cut with j < i, from which the exit breaks the postcondition
export const CEX = {a: [0, 1], i: 1, m: 0, ind: 0};
{
  const {a, i, m, ind} = CEX;
  ok(0 <= i && i < a.length && 0 <= ind && ind < a.length && m === a[ind], 'first three invariants');
  ok(a.slice(0, i).every(x => m >= x), 'weak m_is_max holds');
  ok(!a.slice(0, i + 1).every(x => m >= x), 'strong m_is_max fails');
  ok(i + 1 === a.length, 'the loop exits');
  ok(!post(a, [m, ind]), 'the postcondition fails');
}

// S1-4: the terminal strip
const find = (v: number, a: number[]) => { for (let i = 0; i < a.length; i++) if (a[i] === v) return i; return -1; };
ok(find(3, [1, 3, 3]) === 1, 'find(3, [1, 3, 3]) = 1');

// S3-4: the max_array source by line, specification or code (counted by hand for the picture, not why3 wc's output)
export const WC: ['s' | 'c', number][] = [ // kind, relative length
  ['c', 62], ['s', 26], ['s', 34], ['s', 60], ['c', 4], ['c', 15], ['s', 19],
  ['c', 20], ['c', 34], ['s', 46], ['s', 48], ['s', 38], ['s', 64], ['c', 16], ['c', 24], ['c', 22], ['c', 34], ['c', 62],
];
export const SPEC_N = WC.filter(w => w[0] === 's').length, CODE_N = WC.filter(w => w[0] === 'c').length;
ok(SPEC_N === 8 && CODE_N === 10, '8 specification lines, 10 code lines');
