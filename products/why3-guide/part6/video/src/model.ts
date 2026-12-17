// Values shown on screen, computed here and asserted. Each matches products/why3-guide/check/part6-*.py
// (part6-order.py: 14 checks, part6-loops.py: 11,802 checks, both passing on 2026-12-15).
const must = (ok: boolean, what: string) => { if (!ok) throw new Error('model: ' + what); };

// ---- S4-1, S4-2: right-to-left evaluation with a side-effecting tick (counter starts at 0)
const rtl = (n: number) => { let counter = 0; const tick = () => { counter += 1; return counter; };
  const args: number[] = new Array(n); for (let i = n - 1; i >= 0; i--) args[i] = tick(); return args; };
export const TICK_RL = rtl(2);                      // [left, right] = [2, 1]
export const TICK_RESULT = TICK_RL[0] - TICK_RL[1]; // 1
export const TICK_LR = 1 - 2;                       // left to right would give -1
must(TICK_RL[0] === 2 && TICK_RL[1] === 1 && TICK_RESULT === 1 && TICK_LR === -1, 'tick - tick');
export const F_ARGS = rtl(2);                       // f (tick ()) (tick ()) receives (2, 1)
must(F_ARGS[0] === 2 && F_ARGS[1] === 1, 'f args');

// ---- S2-4: multiple assignment swaps; one-by-one gives (2, 2)
export const SWAP0 = {xf: 1, yf: 2};
const sim = (() => { const r = [SWAP0.yf, SWAP0.xf]; return {xf: r[0], yf: r[1]}; })();
const seq = (() => { let xf = SWAP0.xf, yf = SWAP0.yf; xf = yf; yf = xf; return {xf, yf}; })();
export const SWAP_SIM = sim, SWAP_SEQ = seq;
must(sim.xf === 2 && sim.yf === 1 && seq.xf === 2 && seq.yf === 2, 'swap');

// ---- S6-2, S6-3: the function-literal translation [|t1 => u1; t2 => u2; _ => u3|]
// let def'e = u3 in let d'i1 = t2 in let r'i1 = u2 in let d'i0 = t1 in let r'i0 = u1 in fun x -> ...
export const LIT_ORDER = ['u3', 't2', 'u2', 't1', 'u1'];
const lit = (pairs: [number, number][], def: number) => {
  const lets: number[] = [def]; for (let i = pairs.length - 1; i >= 0; i--) lets.push(pairs[i][0], pairs[i][1]);
  return (x: number) => { for (const [k, v] of pairs) if (x === k) return v; return def; };
};
export const DUP = lit([[1, 10], [1, 20]], 0)(1);   // first pair wins: 10
must(DUP === 10, 'duplicate key');

// ---- S5-3: the for-each desugaring over [3, 1, 4, 1, 5]; total = sum it.seen every round
export const RAIN = [3, 1, 4, 1, 5];
export const TOTALS = RAIN.reduce((a: number[], v) => [...a, (a.length ? a[a.length - 1] : 0) + v], []);
must(TOTALS.join() === '3,4,8,9,14', 'running totals');

// ---- S5-4: label A, break A at (1,1) on a 3 x 3 nest: visits before leaving both loops
export const BREAK_TRACE = (() => { const v: string[] = [];
  outer: for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { if (i === 1 && j === 1) break outer; v.push(`(${i},${j})`); } return v; })();
must(BREAK_TRACE.join(' ') === '(0,0) (0,1) (0,2) (1,0)', 'break trace');

// ---- S7-1, S7-2: any int ensures { 0 <= result < 100 } has 100 witnesses; result < 0 /\ result > 0 has none
export const ANY_COUNT = (() => { let n = 0; for (let r = -1000; r < 1000; r++) if (0 <= r && r < 100) n++; return n; })();
must(ANY_COUNT === 100, 'any count');
export const NO_WITNESS = (() => { for (let r = -10000; r < 10000; r++) if (r < 0 && r > 0) return false; return true; })();
must(NO_WITNESS, 'no witness');
