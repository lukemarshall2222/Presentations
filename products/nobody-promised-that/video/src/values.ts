// Every number, verdict and drawn dependency comes from check/check.py, which writes check/values.json (copied here as
// src/values.json; tools/values-check.mjs keeps the two equal and asserts what the scenes show).
import VJ from './values.json';
export type V2 = [number, number];
export const V = VJ as any as {
  account: Record<string, string>; account_tool: Record<string, string>; counter: Record<string, string>; counter_tool: Record<string, string>; account_after_fix: string;
  headline: [number, number, number]; trusted: [number, number, number];
  witness: {before: number; amount: number; answer: string; after: number};
  probe: {predictions: number; right: number; wrong: number; undecided: number; cases: number; runs: number};
  criteria: number; match: {account: V2; counter: V2; both: V2; falseProved: number};
  clauses: Record<string, {fn: string; text: string}>; falls: Record<string, string[]>; routes: Record<string, string[]>;
  ears: Record<string, string>; terms: [string, 'state' | 'event'][]; small: {M: number; compare: boolean[][]}; hints: number;
  approve: {term: string; old: string; new: string; fpOld: string; fpNew: string; uses: Record<string, string[]>; lapse: string[]};
};
export const IDS = Object.keys(V.account);   // R1 ... R10, in order
