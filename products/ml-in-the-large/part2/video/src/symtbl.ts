// The symbol table of Part 2, computed: a TypeScript port of check/snippets.py's SYMTBL (SymTblFct applied to
// FastIntMap, an integer map as an association list whose update puts the new entry in front, and Identifier,
// whose toy hash is the length of the symbol). Every bucket, step and value on screen comes from here.
// part2/check/symtbl.ml runs the same table in OCaml; part2/check/run-symtbl-test.mjs compares the two.
export type Pair = [string, number];
export type Table = [number, Pair[]][];          // FastIntMap: (int * 'a) list, newest first
export class NotFound extends Error {}
export class Lookup extends Error {}
export const hash = (s: string) => s.length;      // Identifier.hash: the toy hash, the length
export const empty: Table = [];
const apply = (m: Table, n: number): Pair[] => {
  for (const [k, v] of m) if (k === n) return v;
  throw new NotFound();
};
export const update = (t: Table, s: string, v: number): Table => {
  const n = hash(s);
  let l: Pair[];
  try { l = apply(t, n); } catch (e) { if (e instanceof NotFound) l = []; else throw e; }
  return [[n, [[s, v], ...l]], ...t];
};
export type LookupTrace = {sym: string; n: number; bucket: Pair[] | null; at: number; value?: number; exn?: 'NotFound' | 'Lookup'};
/** lookup(TBL map, s) with every step recorded: the hash, the bucket (null if IntMap.apply raised NotFound),
    the index where find matched (-1 if it ran off the end), the value, or which exception was raised first. */
export const trace = (t: Table, s: string): LookupTrace => {
  const n = hash(s);
  let b: Pair[];
  try { b = apply(t, n); } catch (e) { if (e instanceof NotFound) return {sym: s, n, bucket: null, at: -1, exn: 'NotFound'}; throw e; }
  const i = b.findIndex(([k]) => k === s);
  return i < 0 ? {sym: s, n, bucket: b, at: -1, exn: 'Lookup'} : {sym: s, n, bucket: b, at: i, value: b[i][1]};
};
export const lookup = (t: Table, s: string): number => {
  const r = trace(t, s);
  if (r.value === undefined) throw new Lookup();   // NotFound is turned into Lookup by lookup's handler
  return r.value;
};
/** The buckets 0..k-1 as the map currently gives them ([] where apply raises NotFound). */
export const buckets = (t: Table, k: number): Pair[][] => Array.from({length: k}, (_, n) => { try { return apply(t, n); } catch { return []; } });
/** A real as Standard ML prints it: 1.0, 3.14159. */
export const real = (x: number) => (Number.isInteger(x) ? x.toFixed(1) : String(x));

// the checked toy run: "pi" and "e", then "ab" and "cd" (same hash as "pi")
export const RUN: [string, number][] = [['pi', 3.14159], ['e', 2.71828], ['ab', 1.0], ['cd', 2.0]];
export const STEPS: Table[] = RUN.reduce<Table[]>((acc, [s, v]) => [...acc, update(acc[acc.length - 1], s, v)], [empty]);
export const T4 = STEPS[STEPS.length - 1];
export const NB = 6;                               // buckets drawn: 0..5
export const SQRT_PI = Math.sqrt(lookup(T4, 'pi')).toFixed(5);
