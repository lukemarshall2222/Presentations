// Every computed value shown on screen, asserted against the verified results of ../../check/part13-*.py.
const must = (ok: boolean, what: string) => { if (!ok) throw new Error('model: ' + what); };

// ---- max_sum on main.ml's array (check/part13-ints.py) ----
export const A = [9, 5, 0, 2, 7, 3, 2, 1, 10, 6];
const run = A.reduce((s, v, i) => {
  must(s.sum <= i * s.max, 'loop invariant');
  return {sum: s.sum + v, max: Math.max(s.max, v)};
}, {sum: 0, max: 0});
export const PRINTED = `sum=${run.sum}, max=${run.max}`;
must(PRINTED === 'sum=45, max=10', PRINTED);

// ---- OCaml's native int on a 64-bit machine (check/part13-ints.py) ----
const MAX63 = (BigInt(1) << BigInt(62)) - BigInt(1);
export const MAX63_TEXT = MAX63.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
must(MAX63_TEXT === '4 611 686 018 427 387 903', MAX63_TEXT);

// ---- what extraction of enqueue pulls in (check/part13-closure.py) ----
export const DECLS = ['queue', 'sequence', 'empty', 'head', 'create', 'tail', 'enqueue'] as const;
const DEPS: Record<string, string[]> = {queue: [], create: ['queue'], enqueue: ['queue', 'create']};
const close = (s: string): string[] => [...new Set([s, ...DEPS[s].flatMap(close)])];
export const CLOSURE = DECLS.filter(d => close('enqueue').includes(d));
must(CLOSURE.join() === 'queue,create,enqueue', CLOSURE.join());

// ---- the binary search tree's insert: greater goes right, anything else left (check/part13-functor.py) ----
export type Tree<T> = null | {l: Tree<T>; v: T; r: Tree<T>; id: number};
let nid = 0;
export const insert = <T,>(cmp: (a: T, b: T) => number, x: T, t: Tree<T>): Tree<T> =>
  t === null ? {l: null, v: x, r: null, id: nid++} : cmp(x, t.v) > 0 ? {...t, r: insert(cmp, x, t.r)} : {...t, l: insert(cmp, x, t.l)};
const intCmp = (a: number, b: number) => a - b;
const strCmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
export const NUMS = [5, 8, 7, 9].reduce<Tree<number>>((t, v) => insert(intCmp, v, t), null);
export const NUMS5 = insert(intCmp, 5, NUMS);
must(NUMS5!.l!.v === 5 && NUMS5!.v === 5 && NUMS!.l === null, 'the equal element goes left');
export const WORDS = ['kiwi', 'fig', 'plum', 'lime'].reduce<Tree<string>>((t, v) => insert(strCmp, v, t), null);
const inorder = <T,>(t: Tree<T>): T[] => (t ? [...inorder(t.l), t.v, ...inorder(t.r)] : []);
must(inorder(NUMS5).join() === '5,5,7,8,9' && inorder(WORDS).join() === 'fig,kiwi,lime,plum', 'in-order');

// ---- msb and lsb (check/part13-bits.py) ----
export const BITS = '1011111011101111'.split('').map(Number);
export const VALUE = parseInt(BITS.join(''), 2);
const ext = (v: number, i: number, j: number) => (v >> j) & ((1 << (i - j + 1)) - 1);
const b8 = (v: number) => v.toString(2).padStart(8, '0').replace(/(....)(....)/, '$1 $2');
export const MSB = b8(ext(VALUE, 15, 8)), LSB = b8(ext(VALUE, 7, 0));
must(MSB === '1011 1110' && LSB === '1110 1111' && ext(VALUE, 15, 8) === VALUE >> 8, 'msb/lsb');

// ---- the driver substitution (check/part13-driver.py) ----
export const subst = (tpl: string, args: string[]) => tpl.replace(/%(\d+)/g, (_, n) => args[+n - 1]);
must(subst('%1 + %2', ['x', 'x']) === 'x + x', 'driver substitution');

// ---- the drivers' import graph, read off the page images (the SMT part simplified) ----
export const TPTP = ['eprover.drv', 'iprover.drv', 'metis.drv', 'safeprover.drv', 'spass.drv', 'vampire.drv'];
export const SMT_FILES = 57; // 12 + 23 + 14 + 7 + 1 boxes, column by column
must(12 + 23 + 14 + 7 + 1 === SMT_FILES, 'SMT files');
