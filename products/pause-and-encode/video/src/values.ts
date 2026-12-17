// Every value on screen. Run values come from check/ml/answers.ml (OCaml translations of the SML answers), types from
// ocamlc -i, C outputs from clang, and every listing, pane and trace from check/listings.txt, which check/run_all.py
// keeps verbatim in step with OUTLINE.md. run_all.py writes check/values.json; it is copied here as src/values.json,
// and tools/values-check.mjs keeps the two equal and checks the panes against the run values.
import VJ from './values.json';
import type {Tree} from './motifs';

type Pair = [number, number];
export const V = VJ as any as {
  p1: {nums: Tree; numsPrint: string; fruit: Tree; fruitPrint: string; inorder: number[]; member7: boolean; member6: boolean; path7: string[]; path6: string[];
    kiwi: boolean; grape: boolean; small: Tree; small7: Tree; rebuilt: number[]; shared: number[]};
  p3: {evalFT: boolean; evalTT: boolean; unbound: string; probeFT: {log: [string, boolean][]; value: boolean}; probeTT: {log: [string, boolean][]; value: boolean};
    vars1: string[]; vars2: string[]; occ2: {v: string; added: boolean}[]; taut: {e: string; taut: boolean; trials: string[]}[]; counter: {v: string; b: boolean}[]};
  p4: {gcd: {in: Pair; out: Pair}[]; gcdTrace: Pair[]; isqrt: {in: Pair; out: Pair}[]; isqrtYs: number[]; repeatOnce: Pair; whileZero: Pair; fixFrom: Pair; fixTo: Pair; badOverflows: boolean};
  d: {fact5: number; facttr5: number; factcc5: number; steps: Pair[]};
  p5: {fib11: number; fibcc11: number; fibcc3: number; str10: string; calls11fib: number; calls11cc: number; calls3: number; events3: [string, number][]; calls11n: number[]; pending11: number[]};
  p6: {intPrint: string; strPrint: string; m50: boolean; m60: boolean; m55: boolean; mEmpty: boolean; emptyPrint: string; fig: boolean; FIG: boolean};
  types: Record<string, string>;
  c: {right: string; wrong: string; warnings: string};
  listings: Record<string, string>;
};
export const LST = V.listings;
/** a listing's lines a..b (1-based, inclusive) */
export const lines = (name: string, a: number, b?: number) => LST[name].split('\n').slice(a - 1, b ?? a).join('\n');
export const pair = (p: Pair) => `(${p[0]},${p[1]})`;
