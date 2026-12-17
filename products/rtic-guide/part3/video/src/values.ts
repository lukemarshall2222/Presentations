// Every value on screen. Program outputs, results, counts, lane names and every listing come from
// check/check.py, which writes check/values.json (copied here as src/values.json; tools/values-check.mjs keeps them equal).
import VJ from './values.json';

type Prog = 'spawn' | 'spawn_loop' | 'spawn_err' | 'spawn_arguments' | 'zero_prio' | 'spawn_local';
export const V = VJ as any as {
  listings: Record<'hw_attr' | 'sw_attr' | 'dispatchers' | 'divergent' | Exclude<Prog, never>, string>;
  out: Record<Prog, string[]>;
  cmd: Record<Prog, string>;
  results: {spawn_err: string[]; spawn_arguments: string[]};
  args: [number, number][];
  foo_runs: number;
  local_static_spawn_rejected: boolean;
  pause: {prios: number[]; need: number; zero_need: number};
  lanes: string[];
  example: {dispatchers: string[]; levels: number[]};
  too_few: {dispatchers: string[]; levels: number[]; need: number; error: string};
  clash: {interrupt: string; error: string};
  defaults: {software: number; hardware: number};
  spare: Record<string, number>;
};
/** 1-based line number of the first line of a listing containing `sub` (throws if absent, so a listing change can't silently misplace a highlight). */
export const lineOf = (code: string, sub: string, from = 1) => {
  const ls = code.split('\n');
  for (let i = from - 1; i < ls.length; i++) if (ls[i].includes(sub)) return i + 1;
  throw new Error(`lineOf: "${sub}" not found`);
};
/** the signature with " -> !" removed: the returning shape shown beside the divergent one */
export const returningShape = (sig: string) => sig.replace(' -> !', '');
