// Every number on screen, computed here (a port of check/check.py's example values).
// Each value is asserted, so a wrong edit stops the bundle instead of drawing a wrong number.
const must = (name: string, ok: boolean) => { if (!ok) throw new Error(`values.ts: ${name}`); };

export const U32_MAX = 2 ** 32 - 1;                       // 4294967295
must('U32.max', U32_MAX === 4294967295);
export const U32_MAX_STR = U32_MAX.toLocaleString('en-US'); // 4,294,967,295

// scalar_tac example: h : x.val < 100 ⊢ x.val + 1 ≤ U32.max
must('x+1 fits', 99 + 1 <= U32_MAX);

// +nonLin example: the largest product of two values below 100
let best = 0;
for (let x = 0; x < 100; x++) for (let y = 0; y < 100; y++) best = Math.max(best, x * y);
export const NONLIN_MAX = best;                            // 9801
must('99*99', NONLIN_MAX === 9801 && 99 * 99 === 9801);

// simp_scalar rewrites
for (let b = 0; b < 30; b++) for (let a = 0; a <= b; a++) must('min', Math.min(a, b) === a);
for (let n = 1; n < 40; n++) for (let a = 0; a < n; a++) must('mod', a % n === a);

// simp_lists: (['a','b','c'] ++ ['d','e'])[4] = 'e' = l1[4 - 3]
export const L0 = ['a', 'b', 'c'], L1 = ['d', 'e'];
export const JOIN_I = 4;
export const JOINED = [...L0, ...L1];
export const JOIN_J = JOIN_I - L0.length;                  // 1
must('append read', JOINED[JOIN_I] === 'e' && L1[JOIN_J] === 'e' && JOIN_J === 1);

// simp_lists pause: five cells, i = 1, j = 3: read i gives v0
export const CELLS = ['p', 'q', 'r', 's', 't'];
export const SET_I = 1, SET_J = 3;
{
  const l: string[] = [...CELLS]; l[SET_I] = 'v0'; l[SET_J] = 'v1';
  must('read after set', l[SET_I] === 'v0');
}

// bvify: BitVec.ofNat 8 300 = 44 (300 in binary is 1 0010 1100; the low 8 bits read 44)
export const N300 = 300;
export const N300_BITS = N300.toString(2);                 // '100101100'
export const N300_LOW8 = N300 % 256;                       // 44
must('300 bits', N300_BITS === '100101100' && N300_LOW8 === 44 && parseInt(N300_BITS.slice(1), 2) === 44);

// bvify example: for every byte pair, x.val < y.val <-> x.bv < y.bv (unsigned)
for (let x = 0; x < 256; x += 17) for (let y = 0; y < 256; y += 13) must('bvify order', (x < y) === ((x % 256) < (y % 256)));

// natify: (x &&& 255).toNat = x % 256, x = 1000 gives 232
export const NAT_X = 1000;
export const NAT_AND = NAT_X & 255;                        // 232
must('1000 & 255', NAT_AND === 232 && NAT_X % 256 === 232);

// zmodify: (a + b) % 256 = (a % 256 + b % 256) % 256, a = 200, b = 100 gives 44
export const ZA = 200, ZB = 100;
export const ZSUM = (ZA + ZB) % 256;                       // 44
must('zmod 300', ZSUM === 44 && ((ZA % 256) + (ZB % 256)) % 256 === 44);

// decide: 2^10 = 1024, counted by ten doublings
export const DOUBLINGS = Array.from({length: 11}, (_, k) => 2 ** k); // 1, 2, 4, ..., 1024
must('2^10', DOUBLINGS[10] === 1024 && DOUBLINGS.length === 11);

// split_conjs: A ∧ (B ∧ (C ∧ D)) gives 4 goals
export const CONJS = ['A', 'B', 'C', 'D'];
must('4 conjuncts', CONJS.length === 4);

// bv_tac goal: (x &&& 255) ≤ 255 for 32-bit x (spot-checked)
for (let k = 0; k < 2000; k++) { const x = (k * 2654435761) >>> 0; must('and 255', (x & 255) <= 255); }

// Truncated Nat subtraction (mentioned, not drawn): 3 - 5 = 0
must('nat sub', Math.max(3 - 5, 0) === 0);
