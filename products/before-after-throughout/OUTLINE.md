# Before, After, Throughout *(working title)*
### The four things you write most in Creusot: preconditions, postconditions, loop invariants and variants, plus proof_assert

*An outline for a presentation of the Creusot User Guide section "Basic concepts" with its four sub-pages: "requires and ensures", "Loop invariants", "Variants" and "proof_assert!" (`material/Creusot-guide.pdf`, pages 30–38; the PDF is the dev version of the guide, printed 2026-12-05). The pages are thin in places, so the video fills gaps from the Creusot source at commit 4e12205, read and never run: `creusot-std-proc/src/dummy.rs` (what a normal build does to each macro), `creusot-std-proc/src/creusot/invariant.rs` (how `for` loops are lowered), `creusot-std/src/logic/well_founded.rs` (which types can be variants), `creusot/src/validate/terminates.rs` (when a variant is ignored), the `creusot_std` macro docs, and the test suite (`tests/should_succeed/termination/`, `unused_in_loop.rs`, `vector/06_knights_tour.rs`, `filter_positive.rs`, `syntax/06_logic_function_contracts.rs`).*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never says "the guide", "the documentation", or names a section. It explains the four ideas directly.
- **Reviewed, not run.** Nothing was installed, built or proved. Code from the pages and the tests is shown as written. The one example written for the video (`count_zeros`) copies the invariant pattern of a test (`count_degree` in the knights-tour test) and is labelled as a sketch.
- **No repeat of Plus One, Proved.** `add_one` appears only as a one-line reminder. Examples here are `head`, `apair`, `loop_add`, `count_zeros`, `sum`, `variant_int`, `recursive_add` and the `filter_positive` stepping stone.
- **Mono rules carry over:** ⇒ for steps, never ⟹; write 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14 min, ≈ 25 frames, in 9 sections. Built: 26 frames, 12:43 voiced. |
| **Assumed audience** | A Rust programmer who has seen one contract proved (requires, ensures, `@`, `cargo creusot`), but has not written a loop invariant or a variant. |
| **Thesis** | A prover never runs your code: it reasons from what you write down. You write down what holds *before* a function (`requires`), *after* it (`ensures`), *throughout* a loop (`invariant`), and what *shrinks* each time round (`variant`). When the provers need a stepping stone, `proof_assert!` gives them one. |
| **One-line answer** | Contracts are the only thing callers see; invariants turn a loop into three loop-free checks; variants prove termination where it's checked; `proof_assert!` adds a goal in the middle. |

---

## 1. Cold open: the prover doesn't run your code
- **Hook:** `loop_add` on screen. "Obviously this returns n." A prover looks at the loop and can't see why: it never runs it. What it can use is what you've written down.
- **Title:** "Before, After, Throughout", subtitle "Contracts, loop invariants and variants in Creusot". Road map: before (`requires`) → after (`ensures`) → throughout (`invariant`) → shrinking (`variant`) → stepping stones (`proof_assert!`).

## 2. Ground rules: specs vanish in a normal build
**Source:** every Creusot macro erases itself in a normal build; `#[cfg(creusot)]` for Creusot-only code; you must `use creusot_std` or get an error that the crate "is not loaded".
- `cargo build` vs `cargo creusot`. In `dummy.rs`, `requires`/`ensures` delete themselves, `proof_assert!` becomes `{}`, a `#[logic]` function disappears entirely.
- `#[cfg(creusot)]` keeps code only when `cargo creusot` compiles it.
- The prelude import. The real error: "The `creusot_std` crate is not loaded. You will not be able to verify any code using Creusot until you do so", with the note to add `use creusot_std::prelude::*;`.

## 3. Before and after: `requires` and `ensures`
**Source:** contracts are the "logical signature": when analysing a function, only other functions' contracts are visible. `head` needs `v@.len() >= 1`; `@` turns `&[i32]` into `Seq<i32>`; `ensures(v@[0] == result)`; result binders `|resultat|` and irrefutable patterns `|(fst, snd)|`.
- **The caller's view:** a caller of `head` sees the contract, not the body. It must prove the precondition at the call, and may assume the postcondition after.
- **Why the precondition:** `v[0]` is an indexed access. Indexing a slice has its own contract in `creusot_std` (`requires(ix.in_bounds(self@))`), so without the `requires` that goal fails: an empty slice would panic.
- **Pause 1 (4 s):** "Delete the requires line. Which check fails, and where?" → The bounds check on `v[0]`, inside `head`: nothing says the slice has an element. (Callers would no longer have anything to prove.)
- **`@`:** the slice viewed as a mathematical sequence: `len()` and indexing in logic.
- **Naming the result:** `|resultat|`, and patterns: `|(fst, snd)| fst <= snd` on `apair`.

## 4. Throughout: loop invariants
**Source:** `loop_add`; after a loop Creusot only knows unchanged variables and the negated condition; `#[invariant(total <= n)]` makes it provable; three loop-free checks; no invariant means `true`.
- What survives a loop with no invariant: variables the loop doesn't touch (`unused_in_loop` test: `x` stays 10 with `invariant(true)`), and that the condition is now false: `total >= n`. Not enough for `result == n`.
- Add `#[invariant(total <= n)]`: `total >= n` and `total <= n` give `total == n`.
- **Three checks**, each loop-free: establish (before the loop, from the precondition), preserve (one pass of the body, from invariant and condition), use (after the loop, from invariant and not-condition).
- **Pause 2 (4 s):** "Why `total <= n`, and not `total < n`?" → With `<`, the very first check fails when n = 0 (0 < 0 is false), and the body breaks it on the last pass, when total reaches n. And at exit, `total < n` contradicts `total >= n`.
- The word "invariant" means other things too (type invariants, resource invariants); here it always means a loop invariant.

## 5. `for` loops and `produced`
**Source:** `for` invariants can use `produced`, the sequence of items the iterator has produced so far; a desugaring into `loop` + `match next`.
- **Addition from the code:** the lowering (`desugar_for` in `invariant.rs`) also adds two invariants for free, before yours: the snapshot of the iterator at the start produces exactly `produced` and reaches the current iterator (`produces(iter_old, produced, iter)`), and `produced` satisfies its type invariant. That is what lets `produced.len()` count iterations. (The printed desugaring leaves these out, and names the iterator `it`; the code calls it `iter`.)
- **Example (sketch):** `count_zeros(v: &[i32]) -> usize` with `#[invariant(count@ <= produced.len())]`, the same invariant `count_degree` uses in the knights-tour test: it keeps `count += 1` from overflowing and gives `result@ <= v@.len()`.

## 6. Building with stable Rust
**Source:** attributes on loops need unstable features (`stmt_expr_attributes`, `proc_macro_hygiene`); `requires`/`ensures` strip `#[invariant]` in normal builds; add `#[ensures(true)]` if there's no contract.
- The error: `error[E0658]: attributes on expressions are experimental`.
- **Addition from the code:** the stripping also removes loop `#[variant]` attributes (`delete_invariants_attrs` drops both `invariant` and `variant`), and also works inside `ghost!` blocks.

## 7. Shrinking: variants
**Source (thin, a TODO):** a variant goes on a function or a loop; a strictly decreasing expression that proves termination. Filled from the code and tests:
- **When termination is checked:** logic functions (always: a non-terminating logic function could prove `false`), ghost code, and program functions marked `#[check(terminates)]`. Ordinary functions get partial correctness: *if* they return, the postcondition holds.
- **Recursive logic function:** `sum(seq: Seq<Int>)` with `#[variant(seq.len())]` (`syntax/06_logic_function_contracts.rs`).
- **Loop variant:** `variant_int` in `termination/loops.rs`: `#[check(terminates)]`, `#[variant(x)]`, `#[invariant(*total == x@ + result@)]`, `while x > 0 { x -= 1; result += 1 }`.
- **What can be a variant:** any type implementing `WellFounded`: machine integers (strictly decreasing, bounded below by MIN), `Int` (decreasing *and* staying ≥ 0), `&T`, `Box<T>`, `()`, and tuples up to eight, ordered lexicographically.
- **Pause 3 (4 s):** `recursive_add(x: Int, y: Int)` with `#[variant(x)]` and `#[requires(x >= 0)]`. "Why is the requires needed?" → An `Int` variant must stay at or above zero. Without it, `x = -1` recurses on -2, -3, … forever.
- **Ignored variants:** on a function that isn't logical and isn't marked to terminate, Creusot warns "variant will be ignored" (test `warn_unneeded_variant`). (The note in that warning still says `#[terminates]`; the attribute is `#[check(terminates)]`.)

## 8. Stepping stones: `proof_assert!`
**Source:** insert a verification condition anywhere, for debugging or to help provers; `proof_assert!(x@ + y@ == 3)`; must be a Pearlite boolean.
- Checked by the provers, never at run time: a normal build turns it into `{}`. Unlike `assert!`, it costs nothing and can use logic (`@`, `forall`).
- **Helping the provers:** from `filter_positive`: `proof_assert! { count@ < u@.len() };` right before `u[count] = t[i]`, so the bounds check has a proved fact to lean on.
- **Debugging:** move a `proof_assert!` through the function to find where a fact stops holding.
- **Addition from the code:** `#[trusted]` on a `proof_assert!` turns it into an assumption with no proof obligation; it widens what you trust, so use it rarely.

## 9. Outro
- The loop: write what holds before, after and throughout; add a variant where termination is checked; add stepping stones where provers stall.
- Closing line: the prover never ran the loop, yet it knows `loop_add` returns n.

---

## Check (claims against the code)
1. Normal build: `requires`/`ensures` vanish and strip loop `invariant`/`variant`; `proof_assert!` becomes `{}`; `#[logic]` items vanish (`dummy.rs`). ✓
2. Missing prelude error text (`contracts_items/intrinsics.rs`). ✓
3. Slice indexing requires `ix.in_bounds(self@)` (`creusot-std/src/std/slice.rs`). ✓
4. `for` lowering adds `inv(produced)` and `produces(iter_old, produced, iter)` (`invariant.rs`). ✓
5. `WellFounded` impls: `Int` uses `self >= 0 && self > other`; machine ints `>`; tuples lexicographic; `&T`, `Box<T>`, `()` (`well_founded.rs`). ✓
6. "variant will be ignored" warning for non-logic, non-terminating functions (`validate/terminates.rs`). ✓
7. `#[trusted] proof_assert!` is an assumption (`creusot_std` macro docs). ✓

## Corrections and additions to the source
1. The `for` desugaring also inserts two invariants for free (`inv(produced)`, `produces(iter_old, produced, iter)`); the printed version omits them and calls the iterator `it`.
2. Stable-Rust stripping removes loop `#[variant]`s too, not only `#[invariant]`s.
3. Variants: where they matter (logic, ghost, `#[check(terminates)]`), what types qualify (`WellFounded`), that `Int` variants must stay ≥ 0, and that otherwise they are ignored with a warning. The page has only a TODO.
4. `proof_assert!` is erased to `{}` in a normal build, and `#[trusted]` turns it into an assumption.
5. The sub-page title "requires and ensure" is missing an s; the video just says requires and ensures.
6. "Any variable not referenced in the loop is unchanged" is stated as "variables the loop doesn't change keep their values" (the test `unused_in_loop` shows it with `invariant(true)`).

## Open decisions
- Title (alternatives: *Promises and Progress*, *What the Prover Knows*).
- Whether to show the full `for` lowering or only the two free invariants.
- Whether pause 3 should use `recursive_add` (Int ≥ 0) or a tuple variant.
