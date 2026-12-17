// Values on screen, computed here and asserted against check/check.py's results (Part 1).
const assert = (c: boolean, m: string) => { if (!c) throw new Error('values.ts: ' + m); };

// shift: 1000 >>> 4 = 62 = 1000 / 16
export const SHIFT_X = 1000;
export const SHIFT_N = 4;
export const SHIFT_R = SHIFT_X >>> SHIFT_N;
assert(SHIFT_R === 62 && Math.floor(SHIFT_X / 16) === 62, 'shift');
export const bits16 = (v: number) => v.toString(2).padStart(16, '0');
assert(bits16(1000) === '0000001111101000' && bits16(62) === '0000000000111110', 'bits');

// the have chain: for a, b < q = 3329 the three facts hold (sampled, as in check.py)
export const Q = 3329;
for (let k = 0; k < 2000; k++) {
  const a = (k * 7919) % Q, b = (k * 104729 + 17) % Q, ab = a * b;
  assert(ab < 2 ** 32 && Math.floor(ab / Q) < Q && ab % Q === ab - Q * Math.floor(ab / Q), 'have chain');
}
// truncated subtraction
export const natSub = (a: number, b: number) => Math.max(a - b, 0);
assert(natSub(3, 5) === 0, 'nat sub');
