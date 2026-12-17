// Code shown on screen, character for character from the Aeneas repository at commit 7d2dc39.

/** backends/lean/Aeneas/Std/Core/CoreResult.lean, lines 12-21 */
export const MODEL = `/-- Model of \`Result::map\` (<https://doc.rust-lang.org/std/result/enum.Result.html#method.map>).
The closure is called exactly once on \`Ok\`, and never on \`Err\`; \`map\` itself can't panic, but the closure can. -/
@[expose, rust_fun "core::result::{core::result::Result<@T, @E>}::map"]
def core.result.Result.map {T E U F : Type _} (fnOnce : core.ops.function.FnOnce F T U)
  (x : core.result.Result T E) (f : F) : Std.Result (core.result.Result U E) :=
  match x with
  | .Ok value => do
      let mapped ← fnOnce.call_once f value
      ok (.Ok mapped)
  | .Err error => ok (.Err error)`;

export const ATTR = '@[expose, rust_fun "core::result::{core::result::Result<@T, @E>}::map"]';

/** CoreResult.lean, lines 38-43 (the statement of map.spec_Ok) */
export const SPEC_OK = `@[step]
theorem core.result.Result.map.spec_Ok {T E U F : Type _}
    (fnOnce : core.ops.function.FnOnce F T U) (value : T) (f : F) {post : T → U → Prop}
    (hf : fnOnce.call_once f value ⦃ post value ⦄) :
    core.result.Result.map fnOnce (.Ok value : core.result.Result T E) f ⦃ y =>
      ∃ mapped, y = .Ok mapped ∧ post value mapped ⦄`;

/** tests/src/results.rs */
export const RS_DOUBLED = `pub fn doubled(num: Result<i32, ()>) -> Option<i32> {
    match num.map(|i| i * 2) {
        Ok(n) => Some(n),
        Err(..) => None,
    }
}`;
export const RS_TEST_DOUBLED = `#[verify::test]
pub fn test_doubled() {
    assert!(matches!(doubled(Ok(1)), Some(2)));
    assert!(matches!(doubled(Ok(2)), Some(4)));
    assert!(matches!(doubled(Ok(3)), Some(6)));
    assert!(matches!(doubled(Ok(4)), Some(8)));
    assert!(matches!(doubled(Err(())), None));
}`;
export const RS_SCALE = `/// A closure capturing a value.
pub fn scale(r: Result<u32, bool>, y: u32) -> Result<u32, bool> {
    r.map(move |x| x * y)
}`;
export const RS_TEST_SCALE = `#[verify::test]
pub fn test_scale() {
    assert!(matches!(scale(Ok(3), 5), Ok(15)));
    assert!(matches!(scale(Err(true), 5), Err(true)));
}`;
export const RS_SCALE_FN = `pub fn scale(r: Result<u32, bool>, y: u32) -> Result<u32, bool> {
    r.map(move |x| x * y)
}`;

/** tests/lean/Results/Results.lean: the generated scale, and the guard after test_doubled (line 97) */
export const LEAN_SCALE = `def scale
  (r : core.result.Result Std.U32 Bool) (y : Std.U32) :
  Result (core.result.Result Std.U32 Bool)
  := do
  core.result.Result.map scale.closure.Insts.CoreOpsFunctionFnOnceTupleU32U32 r
    y`;
export const GUARD = '#guard (test_doubled).reducesTo ()';

/** tests/lean/Results/Properties.lean */
export const ATTR_SIMPS = `attribute [local step_simps]
  doubled.closure.Insts.CoreOpsFunctionFnOnceTupleI32I32.call_once
  scale.closure.Insts.CoreOpsFunctionFnOnceTupleU32U32.call_once`;
export const DOUBLED_OK = `theorem doubled_ok (i : I32) (h : I32.min ≤ i.val * 2 ∧ i.val * 2 ≤ I32.max) :
    doubled (.Ok i) ⦃ o => ∃ n, o = some n ∧ n.val = i.val * 2 ⦄ := by
  unfold doubled
  step* +inferPost`;
export const THEOREMS = [
  {name: 'doubled_ok', fn: 'doubled', facet: 'Ok', stmt: 'doubled (.Ok i) ⦃ o => ∃ n, o = some n ∧ n.val = i.val * 2 ⦄'},
  {name: 'doubled_err', fn: 'doubled', facet: 'Err', stmt: 'doubled (.Err ()) ⦃ o => o = none ⦄'},
  {name: 'scale_ok', fn: 'scale', facet: 'Ok', stmt: 'scale (.Ok x) y ⦃ r => ∃ z, r = .Ok z ∧ z.val = x.val * y.val ⦄'},
  {name: 'scale_err', fn: 'scale', facet: 'Err', stmt: 'scale (.Err e) y ⦃ r => r = .Err e ⦄'},
];
