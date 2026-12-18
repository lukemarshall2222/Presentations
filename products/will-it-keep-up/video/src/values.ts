// Every number and computed shape on screen comes from check/check.py, which writes check/values.json (copied here
// as src/values.json; tools/values-check.mjs keeps the two equal and asserts what the scenes show).
import VJ from './values.json';
export type V2 = [number, number];
export const V = VJ as any as {
  matrix: {keys: string[]; rows: number; cols: number; n: number; wires: number; hit: V2; hitKey: string; scan: number[][]};
  charlie: {wires: number; pairs: V2[]; square: number; n: number; perPeg: number};
  ghost: {pressed: V2[]; ghost: V2; path: V2[]; keys: string[]; ghostKey: string; diodeAt: V2};
  seg: {on: string[]; orders: {names: string[]; bits: number[]; hex: string}[]};
  calc: {buttons: number; digits: number; bars: number; points: number; things: number; buttonGrid: V2; screenGrid: V2; buttonWires: number; screenWires: number; wires: number; spare: number; duty: V2; rate: number};
  glyph3: {rows: string[]; lookup: {name: string; holds: string}[]};
  sizes: {bits: number[][]; grey: number[][]; bolts: {name: string; what: string; bytes: number; w: number; h: number}[]; font1: number; font8: number; screen: number; screenKB: number; milestones: number[]};
  rle: {flat: string; runs: [string, number][]; short: string; b1: V2; b3: V2; speck: string; speckRuns: [string, number][]; speckB: V2};
  place: {text: string[]; cells: [string, number, number][]; flipped: [string, number, number][]; cols: number; rows: number};
  horse: {w: number; h: number; split: number; pics: string[][]};
  cards: {text: string; es: number; requests: string[]; letters: string[]; nLetters: number; page: number};
  sector: {skeins: number; side: number; kb: number};
  pack: {items: {id: string; start: number; bytes: number; dim: string}[]; total: number};
  font: {chars: number; w: number; h: number; bits: number; bytes: number; kb: number; spare: number; tiny: number; tinyKB: number; program: number; tiltEmpty: number; tilt: number; tiltTiny: number; send: {dots: number; bits: number; rate: number; ms: number}};
  kv: {writes: [string, string][]; deadAt: (number | null)[]; live: number[]; fresh: [string, string][]; cap: number};
  wear: {life: number; h: number; m: number; exact: number[]; u: string; w: string; bit: number; sectors: number; each: number};
  erase: {rate: number; ms: number; samples: number; meta: number; rollover: number; days: number};
  journal: {log: [string, number][]; redo: number[]};
  adc: {curve: number[]; samples: number[]; halved: number[]; max: number};
  levels: {a: V2; b: V2};
  heart: {ms: number; step: number; trace: number[]; beats: number[]; windows: V2[]; overlap: V2[]; cut: number; caught: V2; minGap: number; bpm: number};
  heartLoop: number[];
  latency: {a: number; b: number; waitA: number; waitB: number; first: number; tick: number; fill: V2[]; rate: number; ms: number};
  cart: {track: number[]; delays: number[]; runs: number[][]; worst: number[]};
  pipeline: {channels: number; keep: number; thin: number};
  rate: {hz: number; channels: number; bits: number; b: number; B: number; mhz: number; seconds: number; burst: number; burstMB: number; trunk: number; fit: number};
  bus: {hz: number; B: number; in: number; store: number; screen: number; pct: number[]; exact: number[]; sum: number; raw2: number; disp: number[]};
  flash: {erase: number; write: number; busy: number; extra: number; over: number; pct: number};
  mb: {Mb: number; MB: number};
};
export const n0 = (v: number) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
