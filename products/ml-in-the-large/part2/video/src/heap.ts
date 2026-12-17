// The heap example as a TypeScript port of check/p1_heaps.ml (itself a literal translation of the Standard ML).
// makeHeap is the functor Heap(Item): give it leq and initial, get top/depth/isHeap/initHeap/replace/insert.
// Every tree, item and reply drawn in the video comes from here; check/heap-test.ts compares it with p1_heaps.expected.

export type Tree<T> = {k: 'L'; i: T} | {k: 'N'; i: T; l: Tree<T>; r: Tree<T>};
export const L = <T,>(i: T): Tree<T> => ({k: 'L', i});
export const N = <T,>(i: T, l: Tree<T>, r: Tree<T>): Tree<T> => ({k: 'N', i, l, r});

/** One step of insert: at the node at `path`, the item being inserted is compared with min(top l, top r).
    dir 'stop' = it stays here; 'l'/'r' = the smaller top rises into this node and the item goes down that side. */
export type InsStep<T> = {path: string; item: T; min?: T; dir: 'stop' | 'l' | 'r' | 'leaf'; rises?: T};

export class InitHeap extends Error { constructor() { super('InitHeap'); } }

export const makeHeap = <T,>(leq: (p: T, q: T) => boolean, initial: T) => {
  const max = (p: T, q: T) => (leq(p, q) ? q : p);
  const min = (p: T, q: T) => (leq(p, q) ? p : q);
  const top = (t: Tree<T>) => t.i;
  const depth = (t: Tree<T>): number => (t.k === 'L' ? 1 : 1 + Math.max(depth(t.l), depth(t.r)));
  const isHeap = (t: Tree<T>): boolean => t.k === 'L' ? true : leq(t.i, top(t.l)) && leq(t.i, top(t.r)) && isHeap(t.l) && isHeap(t.r);
  const initHeap = (n: number): Tree<T> => {
    if (n < 1) throw new InitHeap();
    if (n === 1) return L(initial);
    const t = initHeap(n - 1);
    return N(initial, t, t);
  };
  /** insert, recording each comparison (path '' is the root, 'r' its right child, 'rl' …). */
  const insertT = (i: T, h: Tree<T>, path = '', steps: InsStep<T>[] = []): Tree<T> => {
    if (h.k === 'L') { steps.push({path, item: i, dir: 'leaf'}); return L(i); }
    const {l, r} = h;
    const m = min(top(l), top(r));
    if (leq(i, m)) { steps.push({path, item: i, min: m, dir: 'stop'}); return N(i, l, r); }
    if (leq(top(l), top(r))) { steps.push({path, item: i, min: m, dir: 'l', rises: top(l)}); return N(top(l), insertT(i, l, path + 'l', steps), r); }
    steps.push({path, item: i, min: m, dir: 'r', rises: top(r)});
    return N(top(r), l, insertT(i, r, path + 'r', steps));
  };
  const insert = (i: T, h: Tree<T>) => insertT(i, h);
  const replace = (i: T, h: Tree<T>): [T, Tree<T>] => [top(h), insert(i, h)];
  /** replace, with the insert steps. */
  const replaceTrace = (i: T, h: Tree<T>) => { const steps: InsStep<T>[] = []; const t = insertT(i, h, '', steps); return {out: top(h), tree: t, steps}; };
  return {leq, max, min, top, depth, isHeap, initHeap, insert, replace, replaceTrace, initial};
};

/** Prints a tree the way ML does: N(7, L 11, N(9, L 17, L 15)). */
export const show = <T,>(t: Tree<T>, s: (x: T) => string = x => String(x)): string =>
  t.k === 'L' ? `L ${s(t.i)}` : `N(${s(t.i)}, ${show(t.l, s)}, ${show(t.r, s)})`;
export const showStr = (x: string) => JSON.stringify(x);

/** The subtree at a path ('' root, 'l', 'r', 'rl', …). */
export const at = <T,>(t: Tree<T>, path: string): Tree<T> => {
  let n = t;
  for (const c of path) { if (n.k === 'L') throw new Error('no path ' + path); n = c === 'l' ? n.l : n.r; }
  return n;
};
/** Every path in a tree, root first, then by level. */
export const paths = <T,>(t: Tree<T>): string[] => {
  const out: string[] = []; const q: [Tree<T>, string][] = [[t, '']];
  while (q.length) { const [n, p] = q.shift()!; out.push(p); if (n.k === 'N') { q.push([n.l, p + 'l']); q.push([n.r, p + 'r']); } }
  return out;
};

// ---------------------------------------------------------------- the instances used in the video
/** The integer heap, as first typed in at top level: item = int, leq = <=, initial = 0. */
export const IntH = makeHeap<number>((p, q) => p <= q, 0);
/** The running example. */
export const T0 = N(7, L(11), N(9, L(17), L(15)));
/** StringItem: compares the code of the first character (ord(String.sub(i, 0))). */
export const ord0 = (s: string) => s.charCodeAt(0);
export const StrH = makeHeap<string>((i, j) => ord0(i) <= ord0(j), ' ');
/** A heap whose top is the largest: leq is really >=. */
export const MaxH = makeHeap<number>((p, q) => p >= q, 0);
/** Heaps of heaps: items are integer heaps, ordered by their tops; the initial item is IntHeap.initHeap 1. */
export const HeapH = makeHeap<Tree<number>>((a, b) => IntH.top(a) <= IntH.top(b), IntH.initHeap(1));
/** Fills a heap by replacing items in turn, starting from initHeap(depth). */
export const fill = <T,>(H: ReturnType<typeof makeHeap<T>>, depth: number, items: T[]) =>
  items.reduce((h, i) => H.replace(i, h)[1], H.initHeap(depth));
