// Every value on screen. Values computed from the model come from check/check.py, which writes
// check/values.json (copied here as src/values.json; tools/values-check.mjs keeps them equal).
// Figures and text the source states are in src/figures.mjs.
import VJ from './values.json';

type Ev = {t: number; event: string};
type Expo = {t: number; label: string; PI: number; running: string | null; under: string[]; pending: string[]};
export const V = VJ as any as {
  example: {pA: number; pB: number; piR: number};
  pause1: {pC: number; piR: number};
  pause2: {pD: number; PI: number; starts: boolean};
  rules_agree_cases: number;
  snapshot: {index: number; fn: string; priority: number; enabled: boolean; pending: boolean}[];
  nested: {prio: Record<string, number>; ceilings: Record<string, number>; levels: number[]; can: Record<string, string[]>};
  pause3: {PI: number; runs: string; waits: string};
  mask_words_for_32: number;
  start_safety_cases: number;
  timeline: Ev[];
  random_runs: number;
  async_example: {awaits: number; sections: number; states: number[]};
  lanes: {A_run: number[][]; A_cs: number[][]; B_pending: number[][]; B_run: number[][]};
  wait: {B: number; A_cs: number};
  exposures: Expo[];
  board: {balls: {p: number; pending: boolean; enabled: boolean}[]; basepri: number; out: Record<string, string>; passed: number[]; winner: number};
  lamps: {prio: number[]; ceiling: number; held_back: number; mask: string; bits: string};
  diorama: {idle: number; hw: number[]; sw: number[]; executors: number[]};
};
export const fmtInt = (n: number) => n.toLocaleString('en-US');
export * from './figures.mjs';
