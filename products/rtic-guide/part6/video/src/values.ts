// Every value on screen comes from check/check.py, which writes check/values.json
// (copied here as src/values.json; tools/values-check.mjs keeps the two equal and asserts what the scenes show).
import VJ from './values.json';

type Ev = {t: number; e: string};
export const V = VJ as any as {
  table1: {processor: string; architecture: string; method: string}[];
  table1_counts: {rows: number; masking: number; ceiling: number};
  priority_levels: {lowest: number; highest: number; count: number};
  backends: {name: string; targets: string; config: boolean; hardware_tasks: boolean; software_tasks: boolean; bounded: boolean}[];
  backends_p8: string[];
  table2_ticks: number[];
  figure: {priorities: Record<string, number>; ceiling_R: number; masking: Ev[]; basepri: Ev[]};
  pause1: {C: number; ceiling: number; starts: boolean; masked: string[]; masking: Ev[]; basepri: Ev[]};
  same_level_nonsharer: {D: number; waits: boolean; masking: Ev[]; basepri: Ev[]};
  exhaustive_runs: number;
  exceptions: string[];
  scr: {expr: string; value: number; binary: string; bit: number; name: string};
  expansion_lines: number;
  listings: {expansion: string[]; clint: string[]; run_forever: string[]; v1: string[]; v2: string[]};
  full: {v1: string[]; v2: string[]};
  diff: {removed: string[]; added: string[]; n_removed: number; n_added: number};
  published_diff: {lines: string[]; marks: {systick: number; token: number; monotonics: number; delay: number; brace_after: number}; n_removed: number; n_added: number; note: string};
  published_diff_mismatches: string[];
  blinks: {v1: [number, string][]; v2: [number, string][]; published: [number, string][]; init_led: string};
  blinky: {hz: number; ticks: number; clock: number; delay_ms: number; first_v1: number; first_v2: number};
  quotes: {sel4: string[]; sel4_by: string};
  commands: {file: string; rustfmt: string; expand: string};
  rust_stable: string;
};

/** Time of the first event whose text starts with `prefix`. */
export const tOf = (log: Ev[], prefix: string) => {
  const e = log.find(x => x.e.startsWith(prefix));
  if (!e) throw new Error(`no event "${prefix}"`);
  return e.t;
};
export const fmtInt = (n: number) => n.toLocaleString('en-US');
/** Outcome events (who starts, pends, completes, and when): the part both methods must agree on. */
export const outcome = (log: Ev[]) => log.filter(x => /starts|pending|completes/.test(x.e));
