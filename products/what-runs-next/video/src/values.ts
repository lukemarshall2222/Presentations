// Every value on screen comes from check/check.py, which writes check/values.json (copied here as
// src/values.json; tools/values-check.mjs keeps the two equal and asserts what the scenes show).
import VJ from './values.json';
export type St = 'Red' | 'Yellow' | 'Green';
type Bars = Record<string, number[][]>;
type Split = {bars: Bars; crit: number[][]; crit_end: number; total: number};
export const V = VJ as any as {
  race: {slot: string; flag_after: boolean; verdict: string}[];
  array: {rows: number; cols: number; smears: number[]};
  inversion: {bars: Bars; arrive: Record<string, number>; total: number; without: Bars};
  masking: {press: number; debug: number; bad: Split; good: Split};
  latency: {deadline: number; short: number; long: number};
  states: St[]; events: string[]; cells: St[][]; ways: Record<string, St[][]>; changes: number[][];
  cycle3: St[]; drum_run: [St, string, St][]; sieve_event: [St, string, St]; signpost: Record<St, St>; order: St[];
  listings: Record<string, string>; pseudo: Record<string, string>; hidden: {green: string; next: string};
  richer: {cell: [St, string]; note: string}[]; kept: St[];
  watchdog: {timeout: number; pets: number[]; bite: number; timer_period: number}; stamps: number;
  blocking: {read: number; write: number; toggle: number; delay: number; wait: number; lap: number};
  sched: {tasks: {name: string; ms: number; period: number}[]; runs: [string, number, number, number][]; moves: [string, number, number][]; face: number; dogs: number[]};
  isr: [string, number, number, number][];
  crossroads: {cycle: string[]; lights: [St, St][]; lights_total: number; sensors: number; pairs: string[]};
  loops: string[][];
};
export const nextOf = (s: St, e: string): St => V.cells[V.states.indexOf(s)][V.events.indexOf(e)];
export const LST = (beat: string) => { const l = V.listings[beat]; if (!l) throw new Error(`no listing for ${beat}`); return l; };
export const PSE = (beat: string) => { const l = V.pseudo[beat]; if (!l) throw new Error(`no pseudocode for ${beat}`); return l; };
/** Line index (0-based) of the first line of a listing containing a piece of text. */
export const lineOf = (code: string, needle: string, from = 0) => {
  const i = code.split('\n').findIndex((l, k) => k >= from && l.includes(needle));
  if (i < 0) throw new Error(`listing has no line with ${needle}`);
  return i;
};
