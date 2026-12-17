// The Standard ML shown in Part 1, character for character as in OUTLINE.md (1997-legal; checked by check/p1_heaps.ml
// and check/snippets.py). Corrections from Appendix A are already applied (val t: tree; ord(String.sub(i, 0))).

export const DECLS = `
type item = int;
fun leq(p: item, q: item): bool = p <= q;
infix leq;
fun max(p, q) = if p leq q then q else p
and min(p, q) = if p leq q then p else q;
datatype tree = L of item
              | N of item * tree * tree;
val t = N(7, L 11, N(9, L 17, L 15));
fun top(L i) = i
  | top(N(i, _, _)) = i;`;

export const DEPTH = `
fun depth(L _) = 1
  | depth(N(i, l, r)) = 1 + max(depth l, depth r);

fun isHeap(L _): bool = true
  | isHeap(N(i, l, r)) =
      i leq top l andalso
      i leq top r andalso
      isHeap l andalso
      isHeap r;`;

export const INITHEAP = `
val initial = 0
exception InitHeap
fun initHeap n =
  if n < 1 then raise InitHeap
  else if n = 1 then L(initial)
  else let val t = initHeap(n - 1)
       in N(initial, t, t)
       end`;

export const REPLACE = `
fun replace(i, h) = (top h, insert(i, h))
and insert(i, L _) = L(i)
  | insert(i, N(_, l, r)) =
      if i leq min(top l, top r)
      then N(i, l, r)
      else if (top l) leq (top r) then
        N(top l, insert(i, l), r)
      else (* top r < min(i, top l) *)
        N(top r, l, insert(i, r));

val (out1, t1) = replace(10, t);
t;
val (out2, t2) = replace(20, t1)`;

export const STRUCT = `
structure Heap =
struct
  type item = int
  fun leq(p: item, q: item): bool = p <= q
  fun max(p, q) = ...
  and min(p, q) = ...
  datatype tree = L of item | N of item * tree * tree
  val t = ...
  fun top(L i) = ...
  fun depth(L _) = ...
  fun isHeap(L _): bool = ...
  val initial = 0
  exception InitHeap
  fun initHeap n = ...
  fun replace(i, h) = ...
  and insert(i, L _) = ...
end
val smallHeap = Heap.initHeap(1);
Heap.replace(20, smallHeap);`;

/** The full signature, row by row, beside the structure line it comes from (S2.2's evaporation). */
export const SIG_ROWS: {def: string; spec: string}[] = [
  {def: 'type item = int', spec: 'type item'},
  {def: 'fun leq(p: item, q: item): bool = p <= q', spec: 'val leq: item * item -> bool'},
  {def: 'fun max(p, q) = if p leq q then q else p', spec: 'val max: item * item -> item'},
  {def: 'and min(p, q) = if p leq q then p else q', spec: 'val min: item * item -> item'},
  {def: 'datatype tree = L of item | N of item * tree * tree', spec: 'datatype tree = L of item | N of item * tree * tree'},
  {def: 'val t = N(7, L 11, N(9, L 17, L 15))', spec: 'val t: tree'},
  {def: 'fun top(L i) = i | top(N(i, _, _)) = i', spec: 'val top: tree -> item'},
  {def: 'fun depth(L _) = 1 | depth(N(i, l, r)) = …', spec: 'val depth: tree -> int'},
  {def: 'fun isHeap(L _): bool = true | …', spec: 'val isHeap: tree -> bool'},
  {def: 'val initial = 0', spec: 'val initial: item'},
  {def: 'exception InitHeap', spec: 'exception InitHeap'},
  {def: 'fun initHeap n = if n < 1 then raise …', spec: 'val initHeap: int -> tree'},
  {def: 'fun replace(i, h) = (top h, insert(i, h))', spec: 'val replace: item * tree -> item * tree'},
  {def: 'and insert(i, L _) = L(i) | …', spec: 'val insert: item * tree -> tree'},
];

export const HEAP_FULL = `
signature HEAP =
sig
  type item
  val leq: item * item -> bool
  val max: item * item -> item
  val min: item * item -> item
  datatype tree = L of item | N of item * tree * tree
  val t: tree
  val top: tree -> item
  val depth: tree -> int
  val isHeap: tree -> bool
  val initial: item
  exception InitHeap
  val initHeap: int -> tree
  val replace: item * tree -> item * tree
  val insert: item * tree -> tree
end`;
/** Lines of HEAP_FULL (1-based) that the short HEAP drops (t, max, min, depth, isHeap, initial, insert). */
export const DROPPED = [5, 6, 8, 10, 11, 12, 16];
/** HEAP_FULL line 7 (the datatype) keeps `tree` but loses its constructors. */
export const DT_LINE = 7;

export const HEAP_SHORT = `
signature HEAP =
sig
  type item
  val leq: item * item -> bool
  type tree
  val top: tree -> item
  exception InitHeap
  val initHeap: int -> tree
  val replace: item * tree -> item * tree
end`;

export const CONSTRAINT = `
structure Heap: HEAP =
struct
  type item = int
  ...
end`;

export const ITEM = `
signature ITEM =
sig
  type item
  val leq: item * item -> bool
  val initial: item
end`;

/** The functor, and the integer structure it was made from, as one list of lines. Each line is the functor's text;
    where the structure differed, `was` gives the structure's text for the changed token(s) and `cue` when it changes.
    only: 'fun' = the line exists only in the functor (appears on its cue); 'str' = only in the structure (leaves on its cue). */
export type FLine = {t: string; tok?: {now: string; was: string; cue: string}[]; only?: 'fun' | 'str'; cue?: string};
export const FUNCTOR_LINES: FLine[] = [
  {t: 'functor Heap(Item: ITEM): HEAP =', tok: [{now: 'functor Heap(Item: ITEM): HEAP', was: 'structure Heap', cue: 'param'}]},
  {t: 'struct'},
  {t: '  type item = Item.item', tok: [{now: 'Item.item', was: 'int', cue: 'c1'}]},
  {t: '  fun leq(p: item, q: item): bool = Item.leq(p, q)', tok: [{now: 'Item.leq(p, q)', was: 'p <= q', cue: 'c2'}]},
  {t: '  fun intmax(i: int, j) = if i <= j then j else i', only: 'fun', cue: 'c3'},
  {t: '  infix leq'},
  {t: '  fun max(p, q) = if p leq q then q else p'},
  {t: '  and min(p, q) = if p leq q then p else q'},
  {t: '  datatype tree = L of item | N of item * tree * tree'},
  {t: '  fun top(L i) = i'},
  {t: '    | top(N(i, _, _)) = i'},
  {t: '  fun depth(L _) = 1'},
  {t: '    | depth(N(i, l, r)) = 1 + intmax(depth l, depth r)', tok: [{now: 'intmax', was: 'max', cue: 'c3'}]},
  {t: '  fun isHeap(L _): bool = true'},
  {t: '    | isHeap(N(i, l, r)) = i leq top l andalso i leq top r'},
  {t: '                           andalso isHeap l andalso isHeap r'},
  {t: '  val initial = 0', only: 'str', cue: 'c4'},
  {t: '  exception InitHeap'},
  {t: '  fun initHeap n ='},
  {t: '    if n < 1 then raise InitHeap'},
  {t: '    else if n = 1 then L(Item.initial)', tok: [{now: 'Item.initial', was: 'initial', cue: 'c4'}]},
  {t: '    else let val t = initHeap(n - 1) in N(Item.initial, t, t) end', tok: [{now: 'Item.initial', was: 'initial', cue: 'c4'}]},
  {t: '  fun replace(i, h) = (top h, insert(i, h))'},
  {t: '  and insert(i, L _) = L(i)'},
  {t: '    | insert(i, N(_, l, r)) ='},
  {t: '        if i leq min(top l, top r) then N(i, l, r)'},
  {t: '        else if (top l) leq (top r) then N(top l, insert(i, l), r)'},
  {t: '        else N(top r, l, insert(i, r))'},
  {t: 'end'},
];

export const STRING_ITEM = `
structure StringItem =
struct
  type item = string
  fun leq(i: item, j) = ord(String.sub(i, 0)) <= ord(String.sub(j, 0))
  val initial = " "
end

structure StringHeap = Heap(StringItem)`;
