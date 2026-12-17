// Every value the scenes show, computed here: a TypeScript port of ../check/check.py (models of tests/src/results.rs,
// the specs' overflow boundaries, a wrong model, and the manifest's loop rules). A scene that imports a value that
// stops holding throws at load (must), so the storyboard can't show a stale number.
export const must = (c: boolean, what: string) => { if (!c) throw new Error('values.ts: ' + what); };

const I32MIN = -(2 ** 31), I32MAX = 2 ** 31 - 1, U32MAX = 2 ** 32 - 1;
type R = {tag: 'ok'; v: any} | {tag: 'fail'; e: string};
const OK = (v: any): R => ({tag: 'ok', v});
const FAIL: R = {tag: 'fail', e: 'integerOverflow'};
const mulI32 = (a: number, b: number): R => (a * b >= I32MIN && a * b <= I32MAX ? OK(a * b) : FAIL);
const mulU32 = (a: number, b: number): R => (a * b <= U32MAX ? OK(a * b) : FAIL);
type RR = {k: 'Ok' | 'Err'; v: any};
let closureCalls = 0;
/** The model of Result::map: the closure is called once on Ok, never on Err; map itself can't fail. */
export const resultMap = (x: RR, f: (v: any) => R): R => {
  if (x.k === 'Ok') { closureCalls++; const r = f(x.v); return r.tag === 'fail' ? r : OK({k: 'Ok', v: r.v}); }
  return OK(x);
};
export const doubled = (num: RR): R => {
  const r = resultMap(num, i => mulI32(i, 2));
  if (r.tag === 'fail') return r;
  return OK(r.v.k === 'Ok' ? {some: r.v.v} : {none: true});
};
export const scale = (r: RR, y: number): R => resultMap(r, x => mulU32(x, y));
const show = (r: R): string => (r.tag === 'fail' ? 'fail' : 'some' in r.v ? `Some(${r.v.some})` : 'none' in r.v ? 'None' : `${r.v.k}(${r.v.v})`);

// test_doubled and test_scale, exactly as in results.rs
export const DOUBLED_ASSERTS = [1, 2, 3, 4].map(i => ({input: `Ok(${i})`, out: show(doubled({k: 'Ok', v: i}))}))
  .concat([{input: 'Err(())', out: show(doubled({k: 'Err', v: null}))}]);
must(DOUBLED_ASSERTS.map(a => a.out).join(',') === 'Some(2),Some(4),Some(6),Some(8),None', 'test_doubled');
export const SCALE_OK = show(scale({k: 'Ok', v: 3}, 5));
export const SCALE_ERR = show(scale({k: 'Err', v: 'true'}, 5));
must(SCALE_OK === 'Ok(15)' && SCALE_ERR === 'Err(true)', 'test_scale');
// the Err lane never calls the closure, even where the multiply would overflow
closureCalls = 0;
export const ERR_MAX = show(scale({k: 'Err', v: 'false'}, U32MAX));
must(ERR_MAX === 'Err(false)' && closureCalls === 0, 'scale(Err(false), U32::MAX)');
export const U32_MAX = U32MAX;
// the Ok lane fails when the closure overflows
export const OK_OVERFLOW = show(scale({k: 'Ok', v: 65536}, 65536));
must(OK_OVERFLOW === 'fail', 'scale overflow');
// doubled_ok's precondition is exactly "i * 2 fits in I32"
must(doubled({k: 'Ok', v: 2 ** 30 - 1}).tag === 'ok' && doubled({k: 'Ok', v: 2 ** 30}).tag === 'fail'
  && doubled({k: 'Ok', v: -(2 ** 30)}).tag === 'ok' && doubled({k: 'Ok', v: -(2 ** 30) - 1}).tag === 'fail', 'doubled boundary');
// a wrong model (Ok 16 for scale(Ok(3), 5)) fails the guarded test
export const WRONG = 16, RIGHT = 15;
must(RIGHT === 3 * 5 && WRONG !== RIGHT, 'wrong model');

// manifest loop rules: one entry for the function plus one per loop, same def_id; pos is the nesting path
export const LOOP_PATHS = [[0], [0, 1], [1]];
export const ENTRIES = 1 + LOOP_PATHS.length;
must(ENTRIES === 4, 'four entries');
export const ZERO = {fn: 'tutorial.zero', loop: 'tutorial.zero_loop', lines: [162, 168], loopLines: [164, 167], pos: [0]};
must(ZERO.lines[0] <= ZERO.loopLines[0] && ZERO.loopLines[1] <= ZERO.lines[1], 'zero loop inside zero');
export const DEF_ID_ILLUS = 7; // illustration: the real def_id is whatever Charon assigns
