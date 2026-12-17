// Every number Part 3 shows, in one place. tools/check-model.mjs asserts these against ../../check/hw6.py.
export const FRAG_RESULTS = {           // (a[1], a[2]) after p(a[i]); i ends as 2 in all four
  value: [5, 20], reference: [6, 20], 'value-result': [11, 20], name: [5, 21],
};
export const DEPTH = { M: 1, P: 2, Q: 3, R: 4 };
export const LOCALS = { M: ['x'], P: ['w', 'y', 'z'], Q: ['x'], R: [] };
/** Address pairs (hops, slot) the compiler emits for each assignment target, and the declaring block. */
export const ADDR = [
  { asg: 'x := Q', in: 'P', v: 'x', decl: 'M', hops: 1, slot: 0 },
  { asg: 'w := Q', in: 'P', v: 'w', decl: 'P', hops: 0, slot: 0 },
  { asg: 'y := R', in: 'Q', v: 'y', decl: 'P', hops: 1, slot: 1 },
  { asg: 'z := P', in: 'R', v: 'z', decl: 'P', hops: 2, slot: 2 },
];
/** Links followed to set a new access link: depth(caller) − depth(callee) + 1. */
export const CALL_HOPS = { 'P→Q': 0, 'Q→R': 0, 'R→P': 3 };
export const callHops = (caller, callee) => DEPTH[caller] - DEPTH[callee] + 1;
/** The display around R1's call to P. */
export const DISPLAY = { before: ['M1', 'P1', 'Q1', 'R1'], during: ['M1', 'P2', 'Q1', 'R1'], after: ['M1', 'P1', 'Q1', 'R1'] };
