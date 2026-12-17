// Every value the video shows comes from ../check/values.json, written by ../check/check.py (48 checks).
// tools/values-check.mjs re-runs every query and both trees on the TypeScript engine (prolog.ts) and asserts they
// agree, that each listing is character for character the outline's, and that the pane lines below appear in it.
import raw from '../../check/values.json';

type Run = {prog: string; q: string; sols: string[]; status: 'no' | 'more' | 'infinite'; max: number};
export type TreeNode = {depth: number; rule: number | null; edge: string; goals: string; kind: 'goal' | 'fail' | 'yes' | 'more'; reason: string};
export const V = raw as unknown as {
  programs: Record<string, string>; listings: Record<string, string>; runs: Record<string, Run>;
  trees: Record<string, {q: string; nodes: TreeNode[]}>; counts: Record<string, number>; noguard_paths: string[];
};
export const LST = V.listings;
export const N = V.counts;

/** 'X=[a,b] Y=[a,b,a,b]' → 'X = [a,b], Y = [a,b,a,b]'; 'yes' → 'true'. */
export const sol = (s: string) => s === 'yes' ? 'true' : s.split(' ').map(b => b.replace('=', ' = ')).join(', ');
/** One answer's value for one variable: val('perm', 0, 'L') → '[1,2,3]'. */
export const val = (key: string, i: number, v: string) => {
  const b = V.runs[key].sols[i].split(' ').find(x => x.startsWith(v + '='));
  if (!b) throw new Error(`values: ${key}[${i}] has no ${v}`);
  return b.slice(v.length + 1);
};
export const answers = (key: string) => V.runs[key].sols.map(sol);
export const run = (key: string) => V.runs[key];
/** The end of a run as SWI prints it after the last ';': false. when the search is over, … when there are more,
    nothing (a waiting cursor) when it never ends. */
export const ending = (key: string) => ({no: 'false.', more: '…', infinite: ''} as const)[V.runs[key].status];
/** A run as pane text: each answer followed by ' ;', then the ending. A lone 'true' with nothing after prints 'true.'. */
export const paneText = (key: string): string[] => {
  const r = V.runs[key];
  if (r.status === 'no' && r.sols.length === 1 && r.sols[0] === 'yes') return ['true.'];
  if (r.status === 'no' && r.sols.length === 0) return ['false.'];
  return [...r.sols.map(s => sol(s) + ' ;'), ...(ending(key) ? [ending(key)] : [])];
};
/** The query of a run, with the graph term shortened to G where the card defines G. */
export const queryText = (key: string, shortG = false) => {
  let q = V.runs[key].q;
  if (shortG) q = q.replace(V.listings.graph.replace(/ /g, ''), 'G');
  return '?- ' + q.replace(/\.$/, '') + '.';
};
/** The graph's undirected edges, read from the term by adjacent/3. */
export const EDGES: [number, number][] = V.runs.edges.sols.map(s => s.split(' ').map(b => +b.split('=')[1]) as [number, number]).filter(([a, b]) => a < b);
export const adjacent = (a: number, b: number) => EDGES.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
/** '[1,2]' → [1, 2] */
export const listOf = (s: string) => s.replace(/[\[\]]/g, '').split(',').filter(Boolean).map(x => (isNaN(+x) ? x : +x)) as (string | number)[];
