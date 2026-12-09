# Verified Rust *(working title for the series)*
### Writing Rust that is proved correct with Verus: specifications, proofs, the SMT solver, and the Rust features it covers, in nine standalone videos

*An outline for a nine-video series on the Verus guide, "Verus Tutorial and Reference" (verus-lang.github.io/verus/guide, printed 2026-12-05 as `material/Verus-Tutorial.pdf`, 561 pages). The text was read from the guide's Markdown source at the same date (verus-lang/verus commit 6b7d896, `docs/guide/src`) with every included example file inlined; the per-section bundles are in `source/sec1.md` … `source/sec9.md`. Code was checked with Verus 0.2026.12.05.6b7d896 (the same commit) and its bundled Z3 4.16.0.*

**Remotion remake (2026-12-09):** each part now also has its own outline in the newer Remotion format, `partN/OUTLINE.md`: one slide per recorded frame, the recorded voiceover quoted verbatim and reused unchanged from `partN/deck/audio`, and one animation per slide timed to its cues and spoken words. This file stays as the record the voiced decks were built from.

This is one outline for the whole guide. It is split into nine parts, and each part is one video. Every part is written so it can be watched on its own: anything it needs from another part comes back as a short refresher on screen, never as "as we saw".

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** A video assumes no other video. It never says "the guide", "the tutorial", "the reference", "this chapter", "the next chapter", "a later section", "see …", a chapter or page title used as a pointer, or a page or section number. Tags like *[pp. 12–27]* are production notes only.
- **Forward references become plain statements.** Where the source says "we'll see later", the video says what is true now, or leaves it out.
- **No people or project-history names on screen** (authors, contributors, the TODO notes in the source). The video is about Verus, not about its documentation. Unwritten pages of the guide are not mentioned at all.
- **Code is real.** Every code sample that appears on screen was run through Verus 0.2026.12.05.6b7d896, and every error message shown is the one that version prints, cut to its key lines with the cut shown as "…". Each part's **Check** notes say what was run and what came back.
- **Mono rules carry over:** write 1/2, never ½; use ⇒ (not ⟹) for "evaluates to" or "becomes" in mono text. Verus's own `==>` (implication) is shown as typed.

---

## 0. Production frame

| | |
|---|---|
| **Series** | Nine videos, "Verified Rust · video N of 9", one per part below. Each is about 18–22 min (about 30–36 frames), with two or three pause beats (a 4-second countdown) where the viewer predicts what Verus will say. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, borrowing, `struct`/`enum`, traits, closures, iterators and `Vec`. Has written unit tests. Has never used a verifier, a proof assistant or an SMT solver. School algebra and basic logic (and, or, not, "for all") are enough mathematics. |
| **Thesis** | Verus lets you write a Rust function together with a precise statement of what it must do and, when needed, the argument for why it does it. An SMT solver checks that argument for every possible input before the code ever runs. Specifications and proofs are ghost code: they are checked, then erased, so the compiled program is ordinary Rust. When the solver can't see something on its own, you help it with the same few tools throughout: assertions, lemmas, loop invariants, and triggers. |
| **One-line answer** | Say what the code must do, show why it does it, and let the solver check it for every input. |

---

<!-- Each part below is added after its section of the guide has been read in full. Parts follow the guide's order. -->

## Part 1. Getting started and the three kinds of code *[pp. 1–50]*

**Video:** "Three Kinds of Code" — video 1 of 9 · ≈ 20 min · ≈ 33 frames · pause beats: 3 (§1.3 a call without a postcondition; §1.5 a `requires` about overflow; §1.6 what escapes an `assert … by`)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part1/` (58 small files) with Verus 0.2026.12.05.6b7d896. Two output details hold for every message shown below: this version no longer prints `note: verifying root module`, and it prints `error: aborting due to 1 previous error` (not "due to previous error") after the `verification results::` line. On screen, show only the error line, the caret line and the results line.

### 1.1 Cold open *[pp. 13–18]*

**What the source covers:**
- The running example of the basic-specification pages: `octuple` multiplies an `i8` by 8 with three doublings.
  ```rust
  fn octuple(x1: i8) -> i8 {
      let x2 = x1 + x1;
      let x4 = x2 + x2;
      x4 + x4
  }
  ```
- Verus rejects it before anything runs: `x1 + x1` may not fit in an `i8` (range -128 … 127). With `requires -16 <= x1 < 16` it verifies.

**Check:**
- Plain Rust (rustc, outside Verus): `octuple(10)` prints `80`; `octuple(20)` prints `-96` in a release build (160 wraps round) and panics with `attempt to add with overflow` at `x4 + x4` in a debug build. So a unit test `assert_eq!(octuple(10), 80)` passes.
- Verus on the bare function: three errors, `possible arithmetic underflow/overflow`, one under each of `x1 + x1`, `x2 + x2`, `x4 + x4` (plus a note that not all errors may have been reported). The source shows only the first one; the real run flags all three.
- With `requires -16 <= x1 < 16` (and `ensures x8 == 8 * x1`, return named `x8`): verifies. The bound is tight: 8 × 15 = 120 and 8 × (-16) = -128 both fit; 8 × 16 = 128 does not.

**How it plays in the video:**
- A plain Rust editor (no colours yet) with `octuple` and a test `assert_eq!(octuple(10), 80)` beside it; the test runner ticks green. "This function passes its test."
- A second call slides in: `octuple(20)`. The output panel shows `-96`. A small "release build" tag; a second tag "debug build: panic". "It also has a bug the test never tried."
- The same code drops into a frame labelled `verus!`. The Z3 machine hums for a beat and stamps red three times: each `+` is underlined, with `possible arithmetic underflow/overflow`. "Verus found it without running anything, and without being given the bad input."
- One teal line types itself in: `requires -16 <= x1 < 16,`. The machine stamps green. Under the code, an i8 number line from -128 to 127 with the allowed inputs -16 … 15 highlighted, and every one of them mapping inside the line after ×8. "Not checked for 32 inputs one at a time: proved for all of them at once. This video is about how that works, and about the three kinds of code that make it work."
- Title card: **Three Kinds of Code** · Verified Rust · video 1 of 9.

**Terms introduced:** verifier, overflow, precondition (named only).

---

### 1.2 What Verus is, and how you run it *[pp. 1–11]*

**What the source covers:**
- **Verus verifies Rust code against specifications.** Its main goal is full functional correctness of low-level systems code. Verification is static: Verus adds no run-time checks; it uses computer-aided theorem proving to show that executable Rust code satisfies user-written specifications for all possible executions.
- **What Verus provides:** a pure mathematical language for specifications; a language for proofs, based on classical logic; Rust itself as the low-level imperative language for executable code; small verification conditions that an SMT solver such as Z3 can solve efficiently. The specification language is kept close to the solver's own mathematical language. Memory and aliasing are handled by Rust's ownership and borrowing ("lightweight linear type checking"), not by the solver, so the rest of the reasoning can treat Rust code almost like purely functional code.
- **One language.** There is no separate specification or proof language: specifications and proofs are written in Rust syntax and type-checked by Rust's type checker. Verus adds `requires`, `ensures`, `forall`, `exists`, and the mathematical integer types `int` and `nat`.
- **The SMT solver** (Z3, a "satisfiability modulo theories" solver) proves simple facts about booleans and integer arithmetic with no help. Harder proofs need help from the programmer. Solvers usually can't do induction on their own, but a proof by induction can be written as a recursive function whose `ensures` is the induction hypothesis.
- **Not goals:** supporting all Rust features and libraries; verifying Verus itself; verifying the Rust/LLVM compilers.
- **The `verus!` macro.** A file is ordinary Rust: `use vstd::prelude::*;` then `verus! { … }`. The macro extends Rust's syntax with verification features and tells Verus to verify everything inside it; code outside it is ignored. (An attribute-based syntax also exists for keeping changes to an existing project small.)
- **First program** (`getting_started.rs`):
  ```rust
  spec fn min(x: int, y: int) -> int {
      if x <= y { x } else { y }
  }

  fn main() {
      assert(min(10, 20) == 10);
      assert(min(-10, -20) == -20);
      assert(forall|i: int, j: int| min(i, j) <= i && min(i, j) <= j);
      assert(forall|i: int, j: int| min(i, j) == i || min(i, j) == j);
      assert(forall|i: int, j: int| min(i, j) == min(j, i));
  }
  ```
  `verus getting_started.rs` prints `verification results:: 1 verified, 0 errors` (one function, `main`, verified). Adding `assert(forall|i: int, j: int| min(i, j) == min(i, i));` gives `error: assertion failed` under that whole expression and `0 verified, 1 errors`.
- **Compiling:** `verus getting_started.rs --compile` produces a binary. This one does nothing, because `main` holds only assertions, and assertions are erased before compilation.
- **Editors:** VS Code with the verus-analyzer extension (described as very experimental) shows Verus errors in the editor on save; rust-analyzer should be disabled for the workspace. A browser playground also runs Verus with no install.

**Check:**
- `01_getting_started.rs`: `verification results:: 1 verified, 0 errors`.
- `02_getting_started_fail.rs` (extra `min(i, i)` line): `error: assertion failed`, caret under the whole `forall|i: int, j: int| min(i, j) == min(i, i)` expression, then `verification results:: 0 verified, 1 errors`. The command-line page of the source shows the caret under just `forall` and prints `note: verifying root module` and `aborting due to previous error`; that output is out of date. Use the real one.
- `--compile` on the same file builds a binary that exits 0 and prints nothing.
- Leave out: install steps, `cargo init`, the list of other verification tools, Windows paths, the attribute syntax.

**How it plays in the video:**
- **The pipeline**, drawn once and reused all series: a Rust file → Verus → a stack of questions → the slate-grey Z3 machine → a verdict stamp. Caption under the machine: *SMT solver: decides whether a logical formula can be made true.* "Verus asks Z3 one kind of question: is there *any* input that breaks this? If the answer is no, the code is verified." A second caption, smaller: *static: nothing is added to the running program.*
- **One language:** a Rust file with a `verus! { … }` frame drawn round its contents; inside, three kinds of line light up in turn with their mode colours (a preview: blue code, lilac `spec fn`, teal `assert`). "Specifications and proofs are written in Rust syntax, checked by Rust's type checker, inside one macro."
- **First run:** the `min` file on the left (lilac `spec fn min`, blue `fn main`, teal `assert` lines). A terminal on the right types `verus getting_started.rs`; the machine stamps green; the terminal shows `verification results:: 1 verified, 0 errors`. "`forall` means: for every pair of integers, not just the ones written down."
- A sixth `assert` types in, `min(i, j) == min(i, i)`. Red stamp; the terminal shows the `assertion failed` box with the caret under the expression. "Take i = 2, j = 1: min is 1 on the left and 2 on the right. Verus doesn't tell you that counterexample; it tells you the claim isn't true for every input."
- **Compile:** `--compile` appended; the teal `assert` lines fade out (first appearance of ghost erasure), leaving an empty blue `fn main() {}`. "The checks are gone from the binary. They were never meant to run." One small strip at the bottom: *VS Code: verus-analyzer · browser: playground*.
- **Scope note (one line, grey):** *Verus covers a large part of Rust, not all of it; it trusts the solver and the compiler.*

**Terms introduced:** Verus, `verus!` macro, `vstd::prelude`, SMT solver, Z3, static verification, `spec fn` (named), `assert`, `forall` (named), `--compile`.

---

### 1.3 Contracts: requires and ensures *[pp. 12–17]*

**What the source covers:**
- **Specifications** describe intended behaviour: preconditions, postconditions, assertions, loop invariants. They are one form of **ghost code**: code that is in the source for verification and not in the compiled executable.
- **`requires` (preconditions):** zero or more boolean expressions, comma-separated, after the signature. They say which arguments are allowed.
  - `requires -64 <= x1, x1 < 64,` fixes `x1 + x1` but `x2 + x2` still may overflow.
  - `requires -16 <= x1, x1 < 16,` verifies.
- **Calls are checked against preconditions:** `let n = octuple(20);` gives `error: precondition not satisfied`, pointing at the failed clause `x1 < 16` and the call. `octuple(10)` verifies.
- **`ensures` (postconditions):** `let n = octuple(10); assert(n == 80);` fails with `assertion failed`, even though `octuple(10)` really returns 80, because `octuple` doesn't make that fact public. The fix names the return value with `-> (x8: i8)` and adds `ensures x8 == 8 * x1,`:
  ```rust
  fn octuple(x1: i8) -> (x8: i8)
      requires
          -16 <= x1 < 16,
      ensures
          x8 == 8 * x1,
  {
      let x2 = x1 + x1;
      let x4 = x2 + x2;
      x4 + x4
  }
  ```
- **Chained comparison:** `-16 <= x1 < 16` means `-16 <= x1 && x1 < 16`.
- **Modular verification:** at a call, Verus checks the caller's arguments against the callee's `requires`, then assumes the callee's `ensures`, knowing nothing of its body. When verifying the body, Verus assumes the `requires`, knowing nothing of the callers. Each function is verified on its own. This keeps verification small and fast; the cost is that writing contracts takes real programmer effort.

**Check:**
- `04_octuple_64.rs` (bounds ±64): two errors remain, `x2 + x2` and `x4 + x4` (the source shows only `x2 + x2`).
- `05_octuple_16_call20.rs`: `error: precondition not satisfied` with `x1 < 16` marked `failed precondition` and `octuple(20)` underlined; `1 verified, 1 errors`.
- `06_octuple_16_call10.rs`: `2 verified, 0 errors`.
- `07_octuple_noensures_assert.rs` (requires, no ensures, `assert(n == 80)` in `main`): `error: assertion failed` under `n == 80`; `1 verified, 1 errors`. **Pause beat 1 answer: fails.**
- `08_octuple_final.rs` (with ensures): verifies. `x8 == 8 * x1` is spec arithmetic, so `8 * x1` can't overflow there (§1.5 explains why).

**How it plays in the video:**
- **Tightening the range:** the `octuple` panel with an i8 number line under it. `requires -64 <= x1, x1 < 64` appears in teal; the first `+` turns green, the second still red. The highlighted range on the line shrinks from ±64 to ±16 as the bounds are edited; all three `+` turn green. "A precondition is a promise the caller makes. Inside the function, Verus may assume it."
- **The contract card** is introduced: a card attached to the top of `octuple`'s box reading `requires -16 <= x1 < 16`. Then `main` appears beside it calling `octuple(20)`. The `20` travels to the card and fails at the `x1 < 16` row; red stamp and the cut-down message (`precondition not satisfied` / `x1 < 16  failed precondition` / `octuple(20)`). Swap in `10`: green.
- **Pause beat 1 (4 s countdown):** the precondition-only `octuple` (no ensures) on the left; on the right
  ```rust
  fn main() {
      let n = octuple(10);
      assert(n == 80);
  }
  ```
  On screen: *octuple(10) really is 80. Does Verus accept the assert?* Countdown ring top-right. Reveal: red stamp, `assertion failed` under `n == 80`.
- **Why:** `octuple`'s box goes opaque from `main`'s side; only the contract card is visible, and it says nothing about the result. "Callers never see a function's body. They see its contract, and this contract doesn't promise anything about what comes back." Then the bottom half of the card fills in: `ensures x8 == 8 * x1`, with the return value labelled `x8` in the signature. Green.
- **Modular verification diagram:** two boxes, `main` and `octuple`, with the card between them. Verifying `main`: the card's top half lights as "must show", the bottom half as "may assume". Verifying `octuple`: the reverse. "Each function is checked once, against contracts only. A big program becomes many small questions." One line on the cost: *contracts are where the work goes.*

**Terms introduced:** specification, precondition (`requires`), postcondition (`ensures`), named return value, contract, modular verification, ghost code (first definition).

---

### 1.4 assert, assume, and what gets compiled *[pp. 15–18]*

**What the source covers:**
- **`assert(e)`** asks the solver to prove `e` at that point. It is static. Rust's `assert!(…)` macro is a different thing: a run-time check.
- **`assume(e)`** tells the solver to accept `e` without proof. `assume(false); assert(2 + 2 == 5);` succeeds: from a false assumption anything follows. `assert` can never make a proof unsound; `assume` easily can.
- **How they are used while developing:** temporary `assert`s find out what the solver can already prove; temporary `assume`s find which extra facts a proof needs, or stand in for unwritten parts. As the proof grows, `assume`s are replaced by `assert`s, and the `assert`s may be removed. A finished proof may contain `assert`s and should contain no `assume`s. (A "no-cheating" mode can enforce this, rejecting leftover `assume`s outside explicitly trusted code.)
- **The verified/unverified boundary:** `#[verifier::external_body]` tells Verus to trust a function's contract and ignore its body. Typical use: I/O.
  ```rust
  #[verifier::external_body]
  fn print_two_digit_number(i: i8)
      requires
          -99 <= i < 100,
  {
      println!("The answer is {}", i);
  }

  fn main() {
      let n = octuple(10);
      assert(n == 80);
      print_two_digit_number(n);
  }
  ```
- `verus … --compile` builds an executable that prints `The answer is 80`. It contains none of the `requires`, `ensures`, `assert` or `assume` code: these are **ghost code**, erased before compilation, with no run-time cost. **Executable code** is what gets compiled.

**Check:**
- `09_assume_false.rs`: verifies (`1 verified, 0 errors`). `09b_assert_2225.rs` (the same `assert` without the `assume`): `assertion failed`.
- `08_octuple_final.rs` with `--compile`: binary prints `The answer is 80`. Verification reports `2 verified, 0 errors`: `main` and `octuple`; the `external_body` function is not counted.
- `print_two_digit_number`'s precondition is checked at the call: `n == 80` is within -99 … 99 because of `octuple`'s `ensures`.

**How it plays in the video:**
- **`assert` vs `assert!`:** two lines side by side. `assert(x > 0)` in teal with the Z3 machine above it: *checked before running, for every input.* `assert!(x > 0)` in blue with a stopwatch: *checked while running, for this input.*
- **The evil twin:** `assume(false)` appears in orange with a padlock; below it `assert(2 + 2 == 5)` stamps green. A beat of silence, then the green stamp gets an orange outline. "`assume` isn't checked. It's a promise you make to the solver, and if the promise is false, everything after it is worthless."
- **Scaffolding:** a small proof drawn as a wall of bricks; two orange `assume` bricks hold up a gap. Over two beats each turns teal (`assert`) as the proof is filled in. Caption: *a finished proof has no `assume`.*
- **The boundary:** `print_two_digit_number` gets an orange padlock on its body (`external_body`); its contract card stays white and checked. "Verus trusts what this function promises and checks every call against it. The body is your responsibility." A line marks the boundary between verified (blue/lilac/teal) and trusted (orange) code.
- **Compile and erase:** the full program with all mode bars. `--compile`: the teal `requires`, `ensures`, `assert` lines fade; the blue lines close up; a terminal prints `The answer is 80`. "Everything teal or lilac was for the checker. The binary is the Rust you would have written anyway."

**Terms introduced:** `assert`, `assume`, soundness (informally: "a proof that can't lie"), `#[verifier::external_body]`, trusted code, executable code, ghost erasure.

---

### 1.5 Spec arithmetic, operators and equality *[pp. 19–27]*

**What the source covers:**
- **Two new integer types** besides Rust's 12 fixed-width ones (`i8 … isize`, `u8 … usize`):
  - `int`: all mathematical integers, positive and negative, unbounded. The solver reasons about it directly. Verus represents every other integer type as an `int` with range constraints: `fn test_u8(u: u8) { assert(0 <= u < 256); }` verifies.
  - `nat`: integers ≥ 0.
  - `usize`/`isize` are assumed to be 32 or 64 bits unless configured; `usize::BITS`, `usize::MAX`, `isize::MAX`, `isize::MIN` are understood symbolically.
- **Which to use in specs:** `int` by default (most general, cheapest for the solver, and what spec arithmetic produces); `nat` where the lower bound 0 is useful information (lengths, e.g. `Seq::len()` returns `nat`; also parameters of recursive definitions such as `factorial`); fixed-width types for fixed-width data such as bytes (`Seq<u8>`).
- **`int` and `nat` are ghost-only:** they can't be compiled. Constants can carry suffixes `2int`, `3nat`, and `int` constants may be arbitrarily large (a 65-digit hex `int` doubles correctly). Comparisons `<= < >= > == !=` may mix integer types in ghost code: `0 <= u < i < n < 4` with `u: u8`, `i: int`, `n: nat`.
- **Arithmetic differs by mode:**
  - In **exec** code Verus must prove no overflow: `let sum1: u8 = x + y;` with `x, y: u8` fails with `possible arithmetic underflow/overflow`.
  - In **ghost** code, `+ - * / %` never overflow or wrap: Rust integers are widened, e.g. `u8 + u8` is an `int`. `let sum2: int = x + y; 0 <= sum2 < 511` verifies.
  - So a spec *about* overflow is easy: `requires x + y < 256` makes the exec `let sum1: u8 = x + y;` verify. Mixed types work too: `x + y >= y` and `x - y <= x` with `x: u8, y: u16` both verify.
  - Ghost `/` and `%` are Euclidean (remainder never negative), not Rust's truncating division, when either side is negative. Division and remainder by 0 are errors in exec code and unspecified (some integer) in ghost code.
- **`as` casts:** `as int`, `as nat` in ghost code. A cast out of range gives an arbitrary value of the target type: `let v: u16 = 257; let u: u8 = v as u8; assert(u == v);` fails, with a note that the value may be out of range of the target type.
- **Spec operators:**
  - chained comparisons: `0 <= i <= j < len` means `0 <= i && i <= j && j < len`;
  - implication `a ==> b` ("a implies b"), the same as `!a || b`; it binds more loosely than `&&` and `||`, so `a ==> b && c` is `a ==> (b && c)`;
  - `<==>` (two-way implication), looser still: `a <==> b && c` is `a == (b && c)`;
  - `&&&` and `|||`: `&&` and `||` with the lowest precedence, usable as a bulleted list:
    ```
    &&& a ==> b
    &&& c
    &&& d <==> e && f
    ```
    means `(a ==> b) && c && (d <==> (e && f))`;
  - `matches`, `is`, `->` for enums and structs, e.g. `x matches Some(x) ==> r matches Some(r) && r <= x` in `option_min`'s `ensures`.
- **Equality:** in exec code, `x == y` is a call to `PartialEq::eq`. For built-in integers it is what you'd expect; for a user type `eq` could have side effects, be nondeterministic, or not be an equivalence relation, even under `Eq`. So with `A: Eq`, `let eq1 = x == y; let eq2 = y == x; assert(eq1 ==> eq2);` fails. In ghost code `==` is always mathematical equality (reflexive, symmetric, transitive): integers and booleans by value; structs and enums by type and fields; `&`, `Box`, `Rc`, `Arc` by the pointed-to value; `Cell`/`RefCell` by the pointer to the interior, not its contents. `Seq`, `Set` and `Map` have their own equality (equal elements), sometimes needing the extensional-equality operator `=~=`.

**Check:**
- `12_ints.rs` (`test_u8`, `test_consts`, `test_consts_infer`, `test_consts_large`, `test_coerce`, `test_sum2`, `test_sum3`, `test_sum_mixed`): all verify (`9 verified, 0 errors`).
- `15_sum_fail.rs`: `possible arithmetic underflow/overflow` under `x + y`.
- `test_sum3` (`requires x + y < 256` then `let sum1: u8 = x + y;`): verifies. **Pause beat 2 answer: verifies; the `x + y` in `requires` is an `int` and cannot overflow.**
- **Correction:** the source's `fn main() { let i: int = 5; }` comment says the error is "executable variable `i` cannot have type `int`, which is ghost-only". The real result is a plain Rust type error, `error[E0308]: mismatched types … expected \`int\`, found integer`. The Verus ghost-only message appears for `let i = u as int;` in exec code (`13d_int_exec.rs`): `The Verus types 'nat' and 'int' can only be used in ghost code (e.g., in a 'spec' or 'proof' function, inside a 'proof' block, or when assigning to a 'ghost' or 'tracked' variable)`. Show that one.
- `14_coerce_fail.rs`: `note: recommendation not met: value may be out of range of the target type (use \`#[verifier::truncate]\` on the cast to silence this warning)` under `v as u8`, then `assertion failed` under `u == v`. This version prints the note *before* the error (the source shows it after).
- `18_div_semantics.rs`: ghost `(-7int) / 2 == -4`, `(-7int) % 2 == 1`, `7int / -2 == -3`, `7int % -2 == 1` all verify; exec `i32` `-7 / 2 == -3`, `-7 % 2 == -1` verify (Rust truncation). `usize::MAX == 0xffff_ffff || usize::MAX == 0xffff_ffff_ffff_ffff` verifies.
- `11_operators.rs`: the chained, `==>`, `<==>` and `&&&` equivalences above all verify as stated. `10_option_min.rs`: verifies.
- `16_equal.rs` (`equal1`, `equal3`): verify. `17_equal2.rs` (generic `A: Eq`): `assertion failed` under `eq1 ==> eq2`.
- Leave out: named `add`/`sub`/`mul`, `wrapping_add`/`checked_add`, `#[verifier::truncate]` (beyond the note's text), `is` and `->`, the Cell/RefCell equality detail, `=~=`.

**How it plays in the video:**
- **The integer line** (recurring motif): one long horizontal line labelled `int`, running off both edges. `nat` is the half from 0 rightwards. Rust's types are short bright segments laid on it: `u8` from 0 to 255, `i8` from -128 to 127, `u64` a longer bar. "To Verus, a `u8` is just an integer that happens to be between 0 and 255." `assert(0 <= u < 256)` stamps green.
- **Ghost-only:** a blue `let i = u as int;` inside `fn main` → red stamp with the ghost-only message, cut to its first clause: *The Verus types 'nat' and 'int' can only be used in ghost code …*. "Infinite integers don't fit in a register. They live only in the parts that get erased."
- **Two kinds of `+`:** split screen. Left, blue: `let sum1: u8 = x + y;` — on the integer line two `u8` arrows add and the sum shoots past 255, off the `u8` segment: red, `possible arithmetic underflow/overflow`. Right, teal: `let sum2: int = x + y;` inside an `assert` — the same sum lands on the infinite `int` line, nothing to overflow: green. Caption: *in specs, arithmetic is mathematics.*
- **Pause beat 2 (4 s countdown):**
  ```rust
  fn test_sum3(x: u8, y: u8)
      requires
          x + y < 256,
  {
      let sum1: u8 = x + y;
  }
  ```
  On screen: *The `x + y` in `requires` adds two u8s too. Does this verify?* Reveal: green. The `requires` line's `+` glows lilac with a tag `: int`. "The `x + y` in the contract is an `int`, so it can say exactly when the real `x + y` would overflow."
- **Casts and division, one frame:** `v as u8` with `v = 257` lands on an arbitrary point of the `u8` segment (a die icon); the note's text appears in grey under the red `assertion failed`. A strip below: ghost `x / 0` gives an unnamed integer (a "?" chip), exec `x / 0` is red. A tiny table: ghost `-7 / 2 = -4`, Rust `-7 / 2 = -3`. Keep this frame quick.
- **Spec operators:** three cards. `0 <= i <= j < len` unfolds into its three `&&` parts. `a ==> b` with its truth table (false only when a is true and b is false) and the gloss *if a, then b*. The `&&&` bulleted list, shown next to the fully parenthesised version it means. "Specs get long. These operators keep them readable."
- **Two kinds of `==`:** left, blue `x == y` turning into `x.eq(y)` with a box marked `eq` whose insides are a question mark ("a user's `eq` could do anything"); the generic `equal2` stamps red. Right, lilac `==` drawn as a plain equals sign: *same value, always symmetric.* `equal3` stamps green.

**Terms introduced:** `int`, `nat`, ghost-only type, widening, Euclidean division (named), `as int`, `==>`, `<==>`, chained comparison, `&&&`/`|||`, `matches`, spec equality.

---

### 1.6 Three modes: spec, proof, exec *[pp. 28–37]*

**What the source covers:**
- **Every function has a mode:** `spec` (describes properties), `proof` (proves that code has properties), `exec` (ordinary compiled Rust; the default, so `exec` is usually omitted). `spec` and `proof` are both ghost.
  ```rust
  spec fn f1(x: int) -> int { x / 2 }
  proof fn f2(x: int) -> int { x / 2 }
  exec fn f3(x: u64) -> u64 { x / 2 }   // same as: fn f3(…)
  ```
- **Who can call whom:** spec code can use only spec; proof code can use spec and proof; exec code can use all three. (Exec calls proof only from inside proof code; see below.)
- **spec functions:** pure, functional, mathematical; may use `int` and `nat`. Their bodies are visible to other functions in the same module, so `assert(min(10, 20) == 10)` succeeds without any contract.
  - Across modules: `pub` makes the declaration public; `open` makes the body public (an *abbreviation*), `closed` keeps it private to the module (an *abstraction*). Every `pub spec fn` must say `open` or `closed`.
  - With `min` closed, another module can still prove `min(10, 20) == min(10, 20)` (anything equals itself) but not `min(10, 20) == 10`.
  - spec functions are used inside exec contracts:
    ```rust
    spec fn min3(x: int, y: int, z: int) -> int { min(x, min(y, z)) }

    fn compute_min3(x: u64, y: u64, z: u64) -> (m: u64)
        ensures m == min3(x as int, y as int, z as int),
    {
        let mut m = x;
        if y < m { m = y; }
        if z < m { m = z; }
        m
    }
    ```
    A caller `let m = compute_min3(10, 20, 30);` can then prove `assert(m == 10)`. The spec is pure mathematics; the exec code uses mutation and compilable types.
- **proof functions** reveal or prove facts about specs. They have `requires`/`ensures` like exec functions, but are ghost and never compiled. A lemma with an empty body:
  ```rust
  pub proof fn lemma_min(x: int, y: int)
      ensures
          min(x, y) <= x,
          min(x, y) <= y,
          min(x, y) == x || min(x, y) == y,
  {
  }
  ```
  Inside `min`'s module the solver proves the `ensures` from `min`'s body. Outside, `lemma_min(10, 20);` gives the caller those three facts for 10 and 20, enough for `min(10, 20) == 10`; `min(100, 200) == 100` still fails until `lemma_min(100, 200)` is called too.
- **proof blocks:** exec functions contain proof code in `proof { … }`. A proof block may use `int`/`nat` locals; all of it is erased. Calls from exec to proof functions must be inside proof code. Facts learned in a proof block stay known after it ends.
- **`assert(P) by { … }`:** the block's proof code serves only to prove `P`. After the block, `P` is known, and nothing else the block learned escapes:
  ```rust
  assert(min(10, 20) == 10) by {
      lemma_min(10, 20);
      lemma_min(100, 200);
  }
  assert(min(10, 20) == 10);    // succeeds
  assert(min(100, 200) == 100); // FAILS
  ```

**Check:**
- `20_modes.rs` (f1, f2, f3, and `fn f4` without `exec`): verifies.
- `21_spec_min.rs` (same-module spec body): verifies. `22_open.rs`: verifies. `25_min3.rs`: verifies.
- `24_pub_noopen.rs`: `error: non-private spec function must be marked open or closed to indicate whether the function body is public (pub open) or private (pub closed)`.
- `23_closed.rs`: `assertion failed` only under `min(10, 20) == 10`; the self-equality and the post-lemma `min(10, 20) <= 10` verify.
- `26_proof_fn.rs`: `assertion failed` under `min(100, 200) == 100` only.
- `27_proof_block.rs` (both lemmas in a proof block, then both asserts; and the `int`/`nat` locals in a proof block): verifies.
- `exec_calls_proof.rs` (exec fn calls a proof fn outside a proof block): `error: cannot call function \`exec_calls_proof::lemma_small\` with mode proof`. `spec_calls_proof.rs`: `cannot call function … with mode proof`; `proof_calls_exec.rs`: `cannot call function … with mode exec`. These confirm the call table.
- `28_assert_by.rs` and the lower-case screen version `screen_min_modules.rs` (modules `m1`/`m2`, each with `use vstd::prelude::*;`): only `min(100, 200) == 100` fails after the `by` block. **Pause beat 3 answer: the second assert verifies, the third fails.**
- The source's modules `M1`/`M2` with `use verus_builtin::*;` verify but trigger rustc's non-snake-case warnings. On screen use `m1`/`m2` (checked) and hide the `use` lines.

**How it plays in the video:**
- **Three modes, three colours:** a single "code" box splits into *ghost* (lilac + teal) and *exec* (blue); ghost splits into spec and proof. Each gets its one-line job: *spec says what's true · proof shows why · exec does the work.* The three `f1/f2/f3` one-liners appear with gutter bars in their colours.
- **The call table** as a staircase: three steps, exec on top, proof in the middle, spec at the bottom; arrows only go down or across. "Code can call its own mode or anything more ghostly. Ghost code can never call into running code."
- **Spec bodies are visible:** lilac `min` with its body shown through a glass panel; `test` in the same module sees through it and asserts `min(10, 20) == 10` (green). Contrast with the opaque exec box of `octuple` from §1.3. "A spec function is a definition, so the solver can unfold it. An exec function is a promise, so only its contract counts."
- **open vs closed:** two module boxes `m1` and `m2`. `pub open spec fn min`: the glass panel faces outward. `pub closed`: the panel frosts from `m2`'s side; `m2` can assert `min(10, 20) == min(10, 20)` (green, "anything equals itself") but `min(10, 20) == 10` is red. Captions: *open = abbreviation · closed = abstraction.*
- **Spec as meaning, exec as method:** `min3` (lilac, one line) above `compute_min3` (blue, mutation), joined by the `ensures` line `m == min3(x as int, y as int, z as int)`. "The spec says what the answer is. The code says how to get it. The contract says they agree."
- **Lemmas:** `lemma_min` in teal, with an empty body `{}` drawn as an empty tray. Inside `m1` the solver fills its `ensures` card from `min`'s body. In `m2`, calling `lemma_min(10, 20)` drops three fact cards (with 10 and 20 filled in) onto a "known facts" shelf; `min(10, 20) == 10` goes green; `min(100, 200) == 100` stays red until `lemma_min(100, 200)` drops its own cards. "A lemma is a function whose result is a fact."
- **Proof blocks:** an exec function with a teal `proof { … }` band across it; the lemma calls sit in the band; their fact cards land on the shelf and stay there after the band ends. One red insert: the lemma called outside the band, `cannot call function … with mode proof`.
- **Pause beat 3 (4 s countdown):** the `assert(min(10, 20) == 10) by { lemma_min(10, 20); lemma_min(100, 200); }` block, then the two asserts below it with blank verdict boxes. On screen: *Which of the last two asserts verify?* Reveal: the `by` block is drawn as a sealed box; its facts stay inside it, and only `min(10, 20) == 10` is passed out through a slot. Second assert green, third red. "`assert … by` keeps the helpers local. Only the thing you asserted leaves the box."

**Terms introduced:** mode, `spec fn`, `proof fn`, `exec fn`, ghost code (as spec + proof), `open`/`closed`, lemma, proof block, `assert … by`.

---

### 1.7 What ghost code can do, and what it can't *[pp. 38–48]*

**What the source covers:**
- **spec vs proof vs exec**, the rest of the table: spec code is purely functional, proof and exec allow mutation; spec bodies may be visible, proof and exec bodies never are; a spec function may have no body; spec functions are deterministic, proof and exec functions are not; spec functions take `recommends`, the others `requires`/`ensures`.
- **Uninterpreted spec functions:** `spec fn f(i: int) -> int;` with no body; used in libraries that declare an abstract function plus trusted axioms about it.
- **Determinism:** with `s` a closed spec fn and `p` a proof fn (both `i + 1`), in another module `s(10) == s(10)` holds but `p(10) == p(10)` (two calls) does not: a proof function may in principle return a different result each call (in practice that's unusual).
- **`recommends`:** spec functions can't have `requires`/`ensures` (to keep the spec language close to the solver's logic), but may have `recommends`, a lightweight, unchecked precondition. `spec fn f(i: nat) -> nat recommends i > 0 { (i - 1) as nat }`: `assert(f(0) == f(0))` is fine, no warning. When a function fails to verify, Verus re-runs it with recommendation checking and prints failed recommendations as notes, as diagnostic hints. Calls from spec functions aren't checked unless the caller is `spec(checked)`, which turns violations into warnings.
- **Ghost code talks about values; exec code manipulates them.** Ghost code can do things no running program could: use `int`/`nat`; reason about `x / 0` (`assert(x / 0 == x / 0)` succeeds; exec `x / 0` is `possible division by zero`); copy a value of any type, even without `Copy`; create a value of any type, even one with only private fields (`spec fn make_S() -> S;`, `spec fn duplicate_S(s: S) -> (S, S) { (s, s) }`). `Seq::index` uses this: in bounds it duplicates an element, out of bounds it returns an arbitrary value.
- **What happens in ghost code stays in ghost code:** `let pair = duplicate_S(s);` in an exec function is a compile-time error, `cannot call function … with mode spec`.
- **`const` has modes too** (a const is a 0-argument function): `spec const SPEC_ONE: int = 1;` is ghost only; `exec const C: u64 ensures C == 7 { 7 }` ties a run-time constant to a spec fact; a `const` with no mode is dual spec/exec, usable in both (`ret == x + ONE` in `ensures`, `x + ONE` in the body), so it must obey both: a compilable type and no calls to exec functions (`const C: u64 = foo();` with `const fn foo` fails). `#[verifier::when_used_as_spec(…)]` lets an exec const stand for a spec const; `#[verifier::nonlinear]` helps with overflow in const arithmetic.
- Verus can, in some cases, generate an exec function that implements a spec function, and the reverse.

**Check:**
- `30_determinism.rs`: only `p1 == p2` fails (`assertion failed`).
- **Outdated:** a body-less `spec fn f(i: int) -> int;` now warns: `uninterpreted functions (\`spec\` functions defined without a body) need to be marked as \`uninterp\` … this will become a hard error in the future`. Write `uninterp spec fn f(i: int) -> int;` (`uninterp_ok.rs`: verifies, no warning). Same for `make_S`.
- `32_recommends.rs` (`test1`, `caller1`): verify, no output. `33_recommends_fail.rs`: `note: recommendation not met` (marking `i > 0` and the `f(0)` call) printed *before* `error: assertion failed` under `f(0) <= f(1)`. `34_spec_checked.rs`: `warning: recommendation not met`, `1 verified, 0 errors`.
- `35_divzero.rs`: `error: possible division by zero` under exec `x / 0`; `35b_divzero_ghost.rs` (ghost line alone): verifies.
- `36_ghost_powers.rs`: verifies (with the `uninterp` warning as above). `ghost_leak.rs`: `error: cannot call function \`ghost_leak::MB::duplicate_S\` with mode spec`. On screen cut the path to `…duplicate_S`.
- `const_spec.rs` (SPEC_ONE, C, `e`/E, ONE/add_one, and an exec read of `C` with `assert(c == 7)`): verifies. `const_fail.rs`: `cannot call function \`const_fail::foo\` with mode exec`. `const_spec_int.rs` (exec reads a `spec const`): `cannot read const with mode spec`. `const_layout.rs` and `const_nonlinear.rs`: verify; without `#[verifier::nonlinear]`, `G` gives `possible arithmetic underflow/overflow`.
- `spec_mutation.rs`: assignment in a spec fn gives `assignment is not allowed inside pure context` (confirms "purely functional").
- Leave out: `when_used_as_spec`, `nonlinear`, `global layout`, `tracked`, the exec/spec generation features, `Seq::index`; keep `recommends` to one beat and `const` to one frame.

**How it plays in the video:**
- **Determinism, one beat:** lilac `s(10)` called twice drops the same number twice (green `==`); teal `p(10)` called twice drops two sealed envelopes (red: *a proof function's result is just "some value that meets its ensures"*). "Spec functions are mathematical functions. Proof functions are only judged by their contracts."
- **recommends, one beat:** `f` with a lilac `recommends i > 0` drawn as a dotted (not solid) contract line. `assert(f(0) <= f(1))` fails; under the red error a grey note slides in: *recommendation not met · i > 0*. "Not a rule. A hint Verus offers when something already went wrong."
- **Ghost superpowers:** a ghost figure (teal outline) beside a blue CPU chip. Three things the ghost can hold and the chip can't: an `int` running off to infinity, `x / 0` as a "?" chip (green in ghost, red `possible division by zero` in exec), and a struct `S` with a locked private field being duplicated into two copies. Then the ghost tries to hand a copy to the chip: a wall stops it, red `cannot call function …duplicate_S with mode spec`. "Ghost code can talk about anything. It can never hand anything to the code that runs."
- **Consts, one frame:** three cards. `spec const SPEC_ONE: int = 1` (lilac), `exec const C: u64 ensures C == 7 { 7 }` (blue with a teal card), `const ONE: u8 = 1` split diagonally lilac/blue, used in both the `ensures` and the body of `add_one`. Caption: *a const is a function with no arguments, and it has a mode too.*

**Terms introduced:** uninterpreted function (`uninterp`), determinism, `recommends`, `spec(checked)` (named only), ghost value, `spec const` / `exec const`.

---

### 1.8 Putting it together: triangle numbers *[pp. 49–50]*

**What the source covers:**
- **spec:** the n-th triangular number, defined recursively on `nat` (the `decreases n` clause tells Verus the recursion ends):
  ```rust
  spec fn triangle(n: nat) -> nat
      decreases n,
  {
      if n == 0 { 0 } else { n + triangle((n - 1) as nat) }
  }
  ```
- **proof:** `triangle` is monotonic, proved by induction on `j` with a recursive proof function. The recursive call on `j - 1` brings the induction hypothesis into scope; the solver does the rest. The base case needs no lines.
  ```rust
  proof fn triangle_is_monotonic(i: nat, j: nat)
      ensures
          i <= j ==> triangle(i) <= triangle(j),
      decreases j,
  {
      if j == 0 {
      } else {
          triangle_is_monotonic(i, (j - 1) as nat);
      }
  }
  ```
- **exec:** an iterative implementation whose `ensures` ties it to the spec. The `requires` says the final answer fits in a `u32`; the `assert … by` uses the lemma to show each step `sum + idx` fits too. A `while` loop needs `invariant`s (facts true every time round) and a `decreases` measure.
  ```rust
  fn loop_triangle(n: u32) -> (sum: u32)
      requires
          triangle(n as nat) <= u32::MAX,
      ensures
          sum == triangle(n as nat),
  {
      let mut sum: u32 = 0;
      let mut idx: u32 = 0;
      while idx < n
          invariant
              idx <= n,
              sum == triangle(idx as nat),
              triangle(n as nat) <= u32::MAX,
          decreases n - idx,
      {
          idx = idx + 1;
          assert(sum + idx <= u32::MAX) by {
              triangle_is_monotonic(idx as nat, n as nat);
          }
          sum = sum + idx;
      }
      sum
  }
  ```
- At the call site of the lemma, Verus checks its preconditions (none here) and then assumes its postcondition.

**Check:**
- `triangle_ok.rs` (the three functions): `5 verified, 0 errors`.
- `triangle_nohint.rs` (the same loop with the `assert … by` removed): `error: possible arithmetic underflow/overflow` under `sum + idx`. The lemma is what makes it verify.
- `triangle_run.rs`: a `main` with `assert(triangle(10) == 55) by (compute_only); let t = loop_triangle(10); assert(t == 55);` verifies. Without that first line, the call fails `precondition not satisfied` (the solver doesn't unfold `triangle(10)` all the way on its own). Not needed on screen; keep in mind if a call is shown.
- Loops, invariants, `decreases` and induction are named only; don't explain them here.

**How it plays in the video:**
- **Three colours, one program:** the three functions stacked, lilac `triangle` on top, teal `triangle_is_monotonic` in the middle, blue `loop_triangle` below, each gutter bar in its colour. A dot-triangle picture (1, 3, 6, 10 dots) beside `triangle`. "The spec says what a triangle number is. The proof says bigger n never gives a smaller answer. The code computes it with a loop."
- **The lemma earns its place:** the `assert(sum + idx <= u32::MAX) by { … }` lines fade out; `sum = sum + idx` turns red with `possible arithmetic underflow/overflow`. They fade back in; a thread runs from the lemma call up to `triangle_is_monotonic`'s `ensures` card; green. "Verus knows the final total fits. The lemma tells it every partial sum is smaller, so every step fits too."
- **Induction as recursion,** one line under the teal function: *a recursive call on j - 1 = the induction hypothesis.* Caption only; no deeper explanation.
- **Erasure finale:** `--compile`. The lilac function and the teal function fade out entirely; in `loop_triangle` the `requires`, `ensures`, `invariant`, `decreases` and `assert … by` lines fade; what remains is a ten-line Rust loop, blue. "This is what ships. Everything else was the argument for why it's right."

**Terms introduced:** triangular number, `decreases` (named), loop invariant (named), induction (named).

---

### 1.9 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the triangle program's three-colour silhouette:
  1. *Contracts:* `requires` is what callers promise, `ensures` is what the function promises; callers see only the contract.
  2. *The solver checks every input:* Verus turns each function into questions for Z3; "verified" means no input breaks it.
  3. *Spec arithmetic is mathematics:* `int` and `nat` never overflow, which makes it easy to say when real arithmetic won't.
  4. *Three modes:* spec says what's true, proof shows why, exec does the work; ghost code is checked, then erased.
- One-line tease, shown on the teal `triangle_is_monotonic`: "A proof by induction in Verus is a recursive function that calls itself on a smaller input."
- End card: *Verified Rust · video 1 of 9*.

**Terms introduced:** none.

---

**Frame plan:**
- 1.1 Cold open — 2
- 1.2 What Verus is, and how you run it — 3
- 1.3 Contracts: requires and ensures — 6 (pause beat 1)
- 1.4 assert, assume, and what gets compiled — 4
- 1.5 Spec arithmetic, operators and equality — 5 (pause beat 2)
- 1.6 Three modes: spec, proof, exec — 7 (pause beat 3)
- 1.7 What ghost code can do, and what it can't — 3
- 1.8 Putting it together: triangle numbers — 2
- 1.9 Outro — 1
- **Total: 33 frames, ≈ 20 min**

---

## Part 2. Recursion, loops and data *[pp. 51–95]*

**Video:** "Down to Zero" — video 2 of 9 · ≈ 21 min · ≈ 34 frames · pause beats: 3 (§2.5 a tail-recursive version with the same precondition; §2.7 a loop that drops a fact its function already requires; §2.11 a call that needs two equal sequences to be equal)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part2/` (84 small files, each with its `.out`) with Verus 0.2026.12.05.6b7d896. The output conventions of Part 1 hold: no `note: verifying root module`, and `error: aborting due to 1 previous error` after the results line. On screen, show only the error line, the caret line(s), any `failed …` label line, and the results line.

**The spine.** One function, `triangle(n) = 0 + 1 + … + n`, followed all the way: defined as a recursive spec function → evaluated (fuel) → implemented recursively → made tail-recursive, which breaks → repaired by a proof by induction → turned into a `while` loop with invariants → other loop shapes. The data half then swaps `nat` for `Seq<u32>` and does the same journey once more in miniature: a recursive spec `sum` over a sequence, an induction lemma, and a loop over a `Vec` whose invariant talks about its `Seq` view. Side topics (lexicographic and mutual recursion, `ISet`/`IMap`, spec closures, enum syntax) get one beat each.

### 2.1 Cold open *[pp. 51–53]*

**What the source covers:**
- The running example: the n-th triangular number as a recursive spec function.
  ```rust
  spec fn triangle(n: nat) -> nat
      decreases n,
  {
      if n == 0 { 0 } else { n + triangle((n - 1) as nat) }
  }
  ```
- With that definition, `assert(triangle(0) == 0)` verifies and `assert(triangle(10) == 55)` fails, although `triangle(10)` really is 55: SMT solvers cannot prove every true fact about every recursive function automatically.

**Check:**
- `05_fuel_fail.rs` (`test_triangle_fail`): `error: assertion failed` under `triangle(10) == 55` only; `2 verified, 1 errors`. The `triangle(0) == 0` line verifies.

**How it plays in the video:**
- The lilac `triangle` panel, with a dot-triangle picture beside it growing 1, 3, 6, 10 … 55 dots. Under it a blue `fn test` with two teal asserts. `triangle(0) == 0` stamps green. `triangle(10) == 55` stamps red: `assertion failed`. Beside the red stamp, a pocket calculator shows `55`. "The definition is right. The number is right. Verus says no."
- Beat: "This video is about recursion and loops: why the solver can't run a recursive definition as far as it likes, how you prove things about every n anyway, and how a loop carries its proof with it all the way down to zero." Title card: **Down to Zero** · Verified Rust · video 2 of 9.

**Terms introduced:** recursive spec function (named), triangular number.

---

### 2.2 Four things to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- Every snippet on this frame is taken from files that verify here: the contract card from `08_rec_ok.rs`, the `assert … by` from `13_tail_ok.rs`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts:* the contract card on a function box, `requires` on top ("what callers must promise"), `ensures` below ("what the function promises"). "A caller sees the card, never the body."
  2. *Three modes:* lilac spec (what's true), teal proof (why), blue exec (does the work). "Spec and proof are ghost: checked, then erased."
  3. *Spec arithmetic is mathematics:* `int` and `nat` on the infinite integer line; `u32` a short segment on it. "In a contract, `x + y` never overflows. That's what lets a contract say when the real `x + y` would."
  4. *Lemmas give facts:* `assert(P) by { lemma(a, b); }` — a proof function's `ensures` drops onto a "known facts" shelf. "Calling a lemma is how you hand the solver a fact it couldn't find."

**Terms introduced:** none new (contract, mode, ghost, `int`/`nat`, lemma, `assert … by` restated).

---

### 2.3 Recursive definitions must end *[pp. 52–53]*

**What the source covers:**
- A recursive spec function must terminate on every input, for soundness. `spec fn bogus(i: int) -> int { bogus(i) + 1 }` is rejected; if it were accepted you could prove `false`: the definition says `bogus(3) == bogus(3) + 1`, so `0 == 1`.
- Every recursive spec function needs a `decreases` clause. Each recursive call must decrease the expression by at least 1 and may not take it below 0, so the expression bounds the depth of recursion. Verus usually proves this automatically.

**Check:**
- `01_bogus.rs`: `error: recursive function must have a \`decreases\` clause`, caret under `fn bogus(i: int) -> int`. No verification results line (it stops before the solver). The source's comment says "error due to nontermination"; the real message is the missing-`decreases` one.
- The source's `exploit_bogus` can't be run: Verus rejects `bogus` first. Show it only as the argument, not as code that runs.
- `03_triangle_nodecreases.rs` (`triangle` without `decreases`): the same `must have a \`decreases\` clause` error.
- `04_triangle_baddecreases.rs` (`decreases n` but the call is `triangle(n)`): `error: could not prove termination`, caret under `triangle(n)`; `1 verified, 1 errors`.

**How it plays in the video:**
- **Why it matters:** `bogus` in lilac; Verus stamps red with `recursive function must have a \`decreases\` clause`. Then a ghostly "what if Verus had accepted it" panel (dashed outline): `bogus(3) == bogus(3) + 1` → subtract `bogus(3)` from both sides → `0 == 1`, which turns into a red `false`. "A definition that never ends lets you prove anything. So Verus insists that every recursive spec function ends."
- **`decreases` as a countdown:** `triangle` with `decreases n,` highlighted teal. A call stack drawn as a staircase going down: `triangle(4)` → `triangle(3)` → … → `triangle(0)`, a counter beside each step ticking 4, 3, 2, 1, 0, and a floor at 0. "Each call must lower the number by at least one, and it can't go below zero. So the calls must stop." Swap the call for `triangle(n)`: the counter stays at 4 and the staircase turns into a flat loop; red `could not prove termination` under `triangle(n)`.

**Terms introduced:** termination, `decreases` clause, measure (the decreasing expression).

---

### 2.4 Fuel: how far the solver unfolds *[pp. 53–55]*

**What the source covers:**
- A non-recursive spec function is handled by inlining: `min(a + 1, 5)` becomes `if a + 1 <= 5 { a + 1 } else { 5 }`. Inlining a recursive function produces another call to itself, so the solver could inline forever.
- Verus limits how many nested unfoldings a call may spawn. The limit is the **fuel**; each nested unfolding costs one unit; the default is 1. That is enough for `triangle(0) == 0` and not for `triangle(10) == 55`.
- `reveal_with_fuel(triangle, 11)` (inside `proof { … }` in exec code) gives 11 units: enough for `triangle(0)` … `triangle(10)`.
- With fuel 1, a ladder of asserts `triangle(0) == 0`, `triangle(1) == 1`, … `triangle(10) == 55` also works: each step needs only one unfolding plus the previous fact. Better: `assert(triangle(10) == 55) by { reveal_with_fuel(triangle, 11); }`, which says exactly what was missing.

**Check:**
- `06_fuel_ok.rs` (`test_triangle_reveal`, `test_triangle_step_by_step`, `test_triangle_assert_by`): `5 verified, 0 errors`.
- `06b_fuel_10.rs` (`reveal_with_fuel(triangle, 10)`): `assertion failed`. 11 is the least that works, as the source says.
- `06c_fuel_small.rs`: with default fuel, `assert(triangle(1) == 1)` *on its own* fails (and so do `triangle(2) == 3`, `triangle(3) == 6`): one unfolding gives `1 + triangle(0)` and nothing says what `triangle(0)` is. The ladder works only because each rung is asserted after the one below it. This is worth one caption.
- `06d_compute.rs`: `assert(triangle(10) == 55) by (compute_only);` also verifies. Not in this section of the source; leave out.

**How it plays in the video:**
- **Unfolding:** `min(a + 1, 5)` unfolds once into its `if` and the call vanishes (green). `triangle(x)` unfolds into `if x == 0 { 0 } else { x + triangle(x - 1) }`, and the inner `triangle(x - 1)` is still there, glowing; it unfolds again, and again, each version longer, running off the right edge. "Unfolding a recursive definition never finishes by itself. So Verus gives each call a budget." A fuel gauge appears on the Z3 machine, needle at 1.
- **Fuel 1:** `triangle(10)` unfolds one level into `10 + triangle(9)`, and `triangle(9)` stays a grey box marked "?": red, as in the cold open. "With one unit, the solver knows triangle of 10 is 10 plus *something*."
- **More fuel:** `reveal_with_fuel(triangle, 11)` written inside an `assert … by` block; the gauge swings to 11; the boxes open one by one from `triangle(10)` down to `triangle(0) = 0`, then the sums flow back up to 55: green. Swap 11 for 10: the last box (`triangle(0)`) stays "?", red. "Ten calls down plus the bottom one: eleven."
- **The ladder, one beat:** eleven asserts climbing a ladder, each rung green, with a caption: *one unfolding per rung, standing on the rung below.* Then the first rung is removed and `triangle(1) == 1` alone turns red. "Fuel is the budget. You can also spend it a step at a time." Caption: *prefer the `by` block: it says exactly what was missing.*

**Terms introduced:** inlining / unfolding, fuel, `reveal_with_fuel`.

---

### 2.5 Recursive exec functions *[pp. 56–59, 62]*

**What the source covers:**
- `rec_triangle(n: u32) -> (sum: u32)` with `ensures sum == triangle(n as nat)` computes the sum recursively; `n + rec_triangle(n - 1)` may overflow a `u32`. Adding `requires triangle(n as nat) <= u32::MAX` (and `decreases n`) makes it verify.
- **Why that one precondition covers all ten additions** of `rec_triangle(10)`: the recursive call must satisfy the precondition for `n - 1`. Unfolding `triangle(n)` once gives `triangle(n) == n + triangle(n - 1)`; with `n >= 0` this gives `triangle(n - 1) <= u32::MAX`. So the facts are passed down the stack: `triangle(10)` fits, so `triangle(9)` fits, … (purely static, erased before compilation).
- **`&mut` version:** `mut_triangle(n, sum: &mut u32)` with `ensures *final(sum) == triangle(n as nat)`; Verus treats the final value of `*sum` like a return value, so nothing important changes.
- **Tail-recursive version:** `tail_triangle(n, idx, sum: &mut u32)` with `requires idx <= n, *old(sum) == triangle(idx as nat), triangle(n as nat) <= u32::MAX`, `ensures *final(sum) == triangle(n as nat)`, `decreases n - idx`. It does the addition *before* the recursive call, and Verus reports possible overflow at `*sum + idx`: it never gets to derive the smaller facts from the original one.
- **Lightweight termination checking:** exec functions are allowed not to terminate, but by default Verus still requires `decreases` on recursive exec functions and on loops in exec code. It guarantees only that this function terminates assuming its callees do, so treat it as a lint. `#[verifier::exec_allows_no_decreases_clause]` turns it off for a function, module or crate.

**Check:**
- **Correction:** the source's first `rec_triangle` (no `requires`, no `decreases`) does not give the overflow error it shows. The real first error is `07_rec_overflow.rs`: `error: recursive function must have a \`decreases\` clause` under the signature, with `= help: to disable this check, use \`#[verifier::exec_allows_no_decreases_clause]\` on the function`. With `decreases n` added (`07b_rec_overflow_dec.rs`) the source's error appears: `possible arithmetic underflow/overflow` under `n + rec_triangle(n - 1)`; `2 verified, 1 errors`. On screen, show the `decreases` version.
- `08_rec_ok.rs` (requires + decreases): `3 verified, 0 errors`. `08b_rec_nodecreases.rs`: the `decreases` error and help line above. `08c_rec_allow.rs` (with `#[verifier::exec_allows_no_decreases_clause]`, no `decreases`): verifies.
- `07c_rec_call.rs`: a caller `assert(triangle(10) == 55) by { reveal_with_fuel(triangle, 11); } let t = rec_triangle(10); assert(t == 55);` verifies.
- `09_mut.rs` (`*final(sum)`): verifies. **Outdated text:** the source says that in `ensures`, plain `*sum` means the final value. In this version `09b_mut_oldstyle.rs` (`ensures *sum == …`) is an error: `to dereference a mutable reference parameter in a postcondition, disambiguate by wrapping it in either \`old\` or \`final\``. The code samples already use `*final(sum)` and `*old(sum)`; follow the code. In `requires`, plain `*x` is accepted (`39_old_in_requires.rs` verifies).
- `10_tail_fail.rs`: `error: possible arithmetic underflow/overflow` under `*sum + idx`; `2 verified, 1 errors`. **Pause beat 1 answer: fails.**

**How it plays in the video:**
- **First try:** blue `rec_triangle` with its contract card (`ensures sum == triangle(n as nat)`, `decreases n`). Red under `n + rec_triangle(n - 1)`: `possible arithmetic underflow/overflow`. "Of course: the answer may not fit in 32 bits." The card grows a `requires triangle(n as nat) <= u32::MAX` row: green. "Only promise an answer when it fits."
- **Facts passed down the stack:** the call stack drawn vertically, `rec_triangle(10)` at the top down to `rec_triangle(0)`. A teal fact token `triangle(10) <= u32::MAX` sits on the top frame; it's unfolded once (`triangle(10) = 10 + triangle(9)`) and a smaller token `triangle(9) <= u32::MAX` drops to the next frame, and so on down. Then the additions happen on the way back up, each one landing under its token: green ticks all the way up. "Ten additions, one precondition. Each call proves the next call's precondition, and that's exactly what each addition needs."
- **The termination lint, one beat:** the `decreases n` line fades out; red `recursive function must have a \`decreases\` clause` with its help line in grey. Caption: *for exec code this is a lint: running code may loop forever if you say so* (`#[verifier::exec_allows_no_decreases_clause]` shown small).
- **`&mut` and old/final, one beat:** `mut_triangle` with `sum: &mut u32`. A small box labelled `*sum` with two snapshots: `old(sum)` on entry, `final(sum)` on exit. "For a mutable reference, a contract can name the value going in and the value coming out." Green.
- **Pause beat 1 (4 s countdown):** `tail_triangle` (the full version, no `assert … by`) beside `rec_triangle`, with the shared row `triangle(n as nat) <= u32::MAX` highlighted on both cards. The body's order is highlighted: add first, then recurse. On screen: *Same precondition as the version that verified. Does this one verify?* Reveal: red, `possible arithmetic underflow/overflow` under `*sum + idx`.
- **Why:** the stack animation again, but now each frame tries to add *before* its call, while it holds only the one top token `triangle(n) <= u32::MAX`; the smaller tokens never get made. "The recursive version proved its facts on the way down and did its sums on the way up. This one does its sums on the way down, before it has the facts." Caption: *we need: every partial sum is no bigger than the total.*

**Terms introduced:** passing facts down the stack, `&mut` with `old(…)`/`final(…)`, tail recursion, termination lint, `#[verifier::exec_allows_no_decreases_clause]`.

---

### 2.6 Proof by induction *[pp. 59–61]*

**What the source covers:**
- The missing fact is that `triangle` is monotonic: `i <= j ==> triangle(i) <= triangle(j)`. With it, `triangle(idx) <= triangle(n) <= u32::MAX` for every `idx` along the way.
- The lemma, by induction on `j`:
  ```rust
  proof fn triangle_is_monotonic(i: nat, j: nat)
      ensures
          i <= j ==> triangle(i) <= triangle(j),
      decreases j,
  {
      if j == 0 {
          // base case: nothing to write
      } else {
          triangle_is_monotonic(i, (j - 1) as nat); // induction hypothesis
      }
  }
  ```
  The induction step is a recursive call on `j - 1`, which brings the statement for `j - 1` into scope; the solver does the rest.
- Recursive proof functions need `decreases` too: otherwise `proof fn circular_reasoning() ensures false { circular_reasoning(); }` would prove `false`.
- `tail_triangle` is fixed with `assert(*sum + idx <= u32::MAX) by { triangle_is_monotonic(idx as nat, n as nat); }` before the addition. The recursive reasoning has moved out of the exec code into a separate lemma.

**Check:**
- `11_mono.rs`: verifies. `12c_mono_nocall.rs` (body empty, no recursive call): `error: postcondition not satisfied`, `failed this postcondition` under the `ensures` line; `2 verified, 1 errors`. So the recursive call is what does the work.
- `12_circular.rs`: `error: recursive function must have a \`decreases\` clause` under `fn circular_reasoning()`. (The source's comment says "does not terminate"; the message is about the missing clause.) `12b_mono_nodecreases.rs`: the same error for the real lemma without `decreases j`.
- `13_tail_ok.rs`: `4 verified, 0 errors`.
- **Small inconsistency in the source:** its prose says "the base case of the induction is `i == j`", while the code's base case is `j == 0`. The video uses `j == 0`.

**How it plays in the video:**
- **What we need, as a picture:** the dot-triangles for 0 … 10 in a row, each a little bigger than the last, with a ceiling line at `u32::MAX` above the last one. "If the last one fits under the ceiling and they only ever grow, every one fits." Caption: *monotonic: i <= j ==> triangle(i) <= triangle(j).*
- **The lemma as dominoes:** teal `triangle_is_monotonic` on the left. On the right, a row of dominoes labelled `j = 0, 1, 2, …`. The `if j == 0 {}` branch lights up with the first domino: "Base case: when j is 0, i must be 0 too. Nothing to write." The `else` branch: the recursive call `triangle_is_monotonic(i, (j - 1) as nat)` draws a thread from domino `j` back to domino `j - 1`. "To prove it for j, call yourself on j - 1. That call's ensures is the induction hypothesis, and the solver closes the gap with one unfolding of triangle." Then the call is deleted: red `postcondition not satisfied`. Put it back: green.
- **No circular proofs:** `circular_reasoning` (teal, three lines, `ensures false`) stamps red with the `decreases` error. "A proof that calls itself forever would prove anything. `decreases j` is what makes the dominoes a finite row."
- **Fixing tail_triangle:** the `assert(*sum + idx <= u32::MAX) by { triangle_is_monotonic(idx as nat, n as nat); }` block slides in above `*sum = *sum + idx;`. A fact card drops: `triangle(idx) <= triangle(n)`; it stacks on the precondition card `triangle(n) <= u32::MAX`; the overflow error turns green. "The recursion didn't disappear. It moved from the running code into a lemma, where it costs nothing at run time."

**Terms introduced:** monotonic, induction, base case, induction step / hypothesis, lemma by recursion.

---

### 2.7 While loops and invariants *[pp. 63–65]*

**What the source covers:**
- `tail_triangle` rewritten as a loop:
  ```rust
  fn loop_triangle(n: u32) -> (sum: u32)
      requires
          triangle(n as nat) <= u32::MAX,
      ensures
          sum == triangle(n as nat),
  {
      let mut sum: u32 = 0;
      let mut idx: u32 = 0;
      while idx < n
          invariant
              idx <= n,
              sum == triangle(idx as nat),
              triangle(n as nat) <= u32::MAX,
          decreases n - idx,
      {
          idx = idx + 1;
          assert(sum + idx <= u32::MAX) by {
              triangle_is_monotonic(idx as nat, n as nat);
          }
          sum = sum + idx;
      }
      sum
  }
  ```
  Verus verifies the loop as if it were a separate function. Where the tail-recursive function had preconditions, the loop has **loop invariants**: facts that must hold before and after every iteration (11 times for `n = 10`).
- `idx <= n`, not `idx < n`: after the last iteration `idx == n`. After the loop Verus knows the invariant and that the condition `idx < n` is false, so `idx == n`, and `sum == triangle(idx)` becomes the postcondition.
- Invariants must be neither too weak (`true`) nor too strong (`false`): they must hold on entry, be maintained by the body, and be strong enough for what comes after the loop.
- **Loop isolation:** the loop does not inherit the function's preconditions; anything it needs (here `triangle(n as nat) <= u32::MAX`) must be repeated as an invariant. This keeps solver queries small. `#[verifier::loop_isolation(false)]` on a function or loop (or `#![…]` on a module or crate) opts out.

**Check:**
- `20_loop_ok.rs`: `5 verified, 0 errors`.
- `21_loop_lt.rs` (`idx < n` as the invariant): **two** errors, `invariant not satisfied at end of loop body` and `invariant not satisfied before loop`, both under `idx < n`; `3 verified, 2 errors`. The source mentions only the end-of-body failure; the before-loop one is there because `n` may be 0 (then `idx = 0 < 0` is false on entry). Show both.
- `22_loop_isolation.rs` (third invariant removed): `error: assertion failed` under `sum + idx <= u32::MAX` (the `assert … by` line), not an overflow error; `4 verified, 1 errors`. **Pause beat 2 answer: fails.** `22b_loop_isolation_false.rs` (same, with `#[verifier::loop_isolation(false)]` on the function): verifies.
- `23_loop_noidx.rs` (`idx <= n` replaced by `true`): `postcondition not satisfied` under `sum == triangle(n as nat)`, labelled `at the end of the function body` at the final `sum`. That's the "too weak" case.
- `23c_loop_nosuminv.rs` (no `sum == triangle(idx as nat)`): the same postcondition failure and also `assertion failed` at the `assert … by`.
- `23d_loop_nohint.rs` (no `assert … by`): `possible arithmetic underflow/overflow` under `sum + idx`.
- `24_inv_true.rs` (the whole invariant replaced by `true`): `postcondition not satisfied` and `assertion failed` at the `assert … by`; `25_inv_false.rs` (`invariant false`): `invariant not satisfied before loop` under `false`. These are the two side panels.
- `23b_loop_nodecreases.rs`: `error: loop must have a \`decreases\` clause` under `while idx < n`, with the same `exec_allows_no_decreases_clause` help line.

**How it plays in the video:**
- **From recursion to loop:** `tail_triangle` on the left, `loop_triangle` on the right. Matching lines are joined by threads: the `requires` rows ⇒ the `invariant` rows, `decreases n - idx` ⇒ `decreases n - idx`, the `assert … by` ⇒ the same `assert … by`, the recursive call ⇒ the jump back to the top of the loop. "A loop is a tail-recursive function in disguise. Its invariant plays the part of the precondition, and Verus checks it as its own little function."
- **Every time round:** a circular track with a checkpoint flag at the top labelled with the three invariants. `n = 10`; a counter runs `idx = 0 … 10`; the flag flashes green at each pass, 11 flashes, the 11th as the car leaves the track. "An invariant is true before the first lap, after every lap, and when the loop ends. Eleven times for ten laps."
- **Three duties**, as three stamps on the flag: *holds on entry* (`idx = 0`, `sum = 0 = triangle(0)`), *survives a lap* (body animation: `idx` up one, `sum` up `idx`, still `sum == triangle(idx)`), *enough at the exit*: `idx <= n` and `!(idx < n)` merge into `idx == n`; substitute into `sum == triangle(idx)` ⇒ `sum == triangle(n)`, which slides into the `ensures` slot: green. Two small side panels: `invariant true` (too weak: red `postcondition not satisfied`) and `invariant false` (too strong: red `invariant not satisfied before loop`).
- **`<` versus `<=`, one beat:** `idx <= n` edited to `idx < n`. Two red stamps on the flag: `invariant not satisfied before loop` (a small `n = 0` tag: the car never starts) and `invariant not satisfied at end of loop body` (the last lap ends with `idx == n`). "The invariant has to survive the last lap too."
- **Pause beat 2 (4 s countdown):** the green `loop_triangle`; the third invariant `triangle(n as nat) <= u32::MAX` fades out. The same line in the function's `requires` glows. On screen: *The function already requires this. Does the loop still verify?* Reveal: red, `assertion failed` under `sum + idx <= u32::MAX`.
- **Why: loop isolation.** The loop body is lifted into its own sealed box, like a separate function; only the invariants pass through its wall. The `requires` card stays outside. "Verus checks the loop on its own, with only its invariants to go on. That keeps each question to the solver small, but anything the loop needs, you say again." Caption, small: *opt out per function or loop: `#[verifier::loop_isolation(false)]`.*

**Terms introduced:** loop invariant, entry / maintenance / exit, too weak / too strong, loop isolation, `#[verifier::loop_isolation(false)]`.

---

### 2.8 Early exits, `for` loops and iterators *[pp. 66–72]*

**What the source covers:**
- **`return` from a loop:** `loop_triangle_return` drops the `requires`, checks for overflow at run time with `sum as u64 + idx as u64 > u32::MAX as u64`, and returns `0xffff_ffff` in that case. Its `ensures`: `sum == triangle(n as nat) || (sum == 0xffff_ffff && triangle(n as nat) > u32::MAX)`. A `proof { triangle_is_monotonic(idx as nat, n as nat); }` before the `return` proves the second half.
- **`break`:** after a loop with `break` (and after any `loop`), the condition isn't necessarily false, so such loops state what holds at exit with their own `ensures` clause, and invariants that don't hold at the `break` are written `invariant_except_break`.
- **`for` loops:** `for idx in 0..n` with `invariant sum == triangle(idx as nat), triangle(n as nat) <= u32::MAX`: `idx` advances automatically and `idx <= n` is no longer needed.
- **Iterators:** a `for` loop over any iterator with Verus specifications. Naming the iterator, `for x in it: expr`, gives ghost access to `it.index()` (iterations so far) and `it.seq()` (everything it will yield, known up front: a "prophetic" value). Without `break`, after the loop `it.index() == it.seq().len()`. Examples: `all_positive` over a `Vec<u8>`, `build_range` over `0..n`, `sum_multiples_of_3` (no name needed), `.rev()`.

**Check:**
- `30_return.rs`, `31_break.rs`: both `5 verified, 0 errors`.
- `32_break_plaininv.rs` (`invariant` instead of `invariant_except_break`): `error: loop invariant not satisfied`, `failed this invariant` under `sum == triangle(idx as nat)`, `at this loop exit` under `break;`, and Verus's own hint: `(hint: if this is not supposed to be true at the break, use \`invariant_except_break\` for it instead of \`invariant\`, and use \`ensures\` for what is true at the break)`. Good on screen: the error message teaches the rule.
- `33_break_noensures.rs` (no loop `ensures`): `postcondition not satisfied` on the function's `ensures`.
- `34_for.rs`: `5 verified, 0 errors`. `34b_for_iso.rs` (without the `triangle(n) <= u32::MAX` invariant): `assertion failed` at the `assert … by`; loop isolation applies to `for` loops too.
- **Correction:** the source's `all_positive` iterates `vec_iter(v)`, which is not in `vstd`: it is a custom iterator defined in the example file and not shown on the page. Pasted as printed it fails with `error[E0425]: cannot find function \`vec_iter\` in this scope` (`35_iter.rs`). With the standard `v.iter()` it verifies (`35b_iter_plain.rs`). Use `v.iter()` on screen.
- `35d_iter_rest.rs` (`build_range`, `sum_multiples_of_3`, `test_reversed`): `7 verified, 0 errors`.
- `35c_iter_noname.rs` (`all_positive` with no iterator name and `invariant true`): `postcondition not satisfied`; without `iter.index()` there's nothing to say how far the loop has got.

**How it plays in the video:**
- **Leaving early (`break`):** `loop_triangle_break` with a blue run-time overflow test (`if sum as u64 + idx as u64 > u32::MAX as u64`) and a `break` arrow leaving the circular track sideways through a side gate. The checkpoint flag splits: `invariant_except_break` rows (checked at every lap, not at the side gate) and the new loop `ensures` row (what's true at *either* exit, the end of the track or the side gate). Then `invariant_except_break` is changed back to `invariant`: red `loop invariant not satisfied` with `at this loop exit` under `break;`, and the hint line typed out below in grey. "Verus tells you the fix." Caption: *`return` needs nothing extra: the function's `ensures` already covers it.*
- **`for` over a range:** `for_loop_triangle` beside `loop_triangle`; the `let mut idx`, `idx = idx + 1` and `idx <= n` lines fade out of the `while` version and the rest lines up. "A `for` loop counts for you, and it knows its counter stays in range."
- **Naming the iterator:** `all_positive(v: &Vec<u8>) -> (b: bool)`, `ensures b <==> (forall|i: int| 0 <= i < v.len() ==> v[i] > 0)`, loop `for x in iter: v.iter()`. Under the code, the vector drawn as a row of cells; a teal cursor `iter.index()` moves along it, and above the row a ghost ribbon `iter.seq()` shows all the elements at once, before the loop has read them. The invariant's range `0 <= i < iter.index()` shades the cells already checked. At the end the shaded region covers the whole row: green. "Ghost state for the loop: how far it has got, and what it will see." One strip below: *no ghost state needed? write `for x in 0..10` and the counter `x` is enough.*

**Terms introduced:** early `return`, `break`, loop `ensures`, `invariant_except_break`, `for` loop, named iterator, `index()`, `seq()`, prophetic value (named).

---

### 2.9 When one number isn't enough *[pp. 73–77]*

**What the source covers:**
- **Lexicographic `decreases`:** for Ackermann's function, neither `m` nor `n` goes down in every call. `decreases m, n` means: either `m` goes down (and `n` may do anything), or `m` stays and `n` goes down. `reveal_with_fuel(ackermann, 9); assert(ackermann(2, 3) == 9);`.
- **Mutual recursion:** `is_even` calls `is_odd` and back, on positive and negative `i`; both use `decreases abs(i)`. A lemma `even_odd_mod2` proves `is_even(i) <==> i % 2 == 0` and `is_odd(i) <==> i % 2 == 1`, also by `decreases abs(i)`. A variant in which `is_odd(i)` is `!is_even(i)` (no decrease in `abs(i)`) uses `decreases abs(i), 1int` against `abs(i), 0int`: the tie on the first part is broken by the second.

**Check:**
- `36_ack.rs`: `3 verified, 0 errors`. (Fuel 8 is also enough, `36d_ack_fuel8.rs`; the source's 9 is not the minimum, but it's harmless.)
- `36b_ack_single.rs` (`decreases m` only): `could not prove termination` under the inner call `ackermann(m, (n - 1) as nat)`. `36c_ack_nm.rs` (`decreases n, m`): `could not prove termination` under both outer calls.
- `37_mutual.rs` and `38_mutual_lex.rs` (both versions with the tests): `6 verified, 0 errors` each. `38b_mutual_abs_only.rs` (the `!is_even(i)` variant with plain `decreases abs(i)`): `could not prove termination` under `is_even(i)`.

**How it plays in the video:**
- One frame, two halves. **Left:** `ackermann` with `decreases m, n` and its three calls. A two-digit odometer `(m, n)` beside it: the call `ackermann(m, n - 1)` turns only the right wheel down; `ackermann(m - 1, anything)` turns the left wheel down and spins the right wheel to any value. "Like a dictionary order: the first number going down wins, whatever the second does." Change it to `decreases m`: red `could not prove termination` under `ackermann(m, (n - 1) as nat)`.
- **Right:** `is_even` and `is_odd` as two boxes passing a ball back and forth along a number line, the ball stepping toward 0 from either side; label `decreases abs(i)`. "Functions that call each other share one measure." Caption only for the `abs(i), 0int` / `abs(i), 1int` trick: *a second number can break a tie.*

**Terms introduced:** lexicographic order, mutual recursion.

---

### 2.10 Structs and enums *[pp. 78–82]*

**What the source covers:**
- `struct` and `enum` define datatypes in both exec and spec code, as in Rust. Spec and exec code can read fields.
- Struct example: `Point { x: int, y: int }` with `spec fn len2(&self) -> int { self.x * self.x + self.y * self.y }` and `fn rotate_90(p: Point) -> (o: Point) ensures o.len2() == p.len2()`, whose body needs `assert((-p.y) * (-p.y) == p.y * p.y) by(nonlinear_arith);`.
- Enums: `Beverage { Coffee { creamers: nat, sugar: bool }, Soda { flavor: Syrup }, Water { ice: bool } }`.
  - `bev is Soda` (spec only) tests the variant; `!is` is its negation.
  - `bev->creamers` reads a field without a `match` when field names are distinct; `l->Arthropod_legs` when they're not; `s->1` for tuple-like variants.
  - `match` works as in Rust.
  - `l matches Life::Mammal { legs, .. } && legs == 4` binds `legs` for the rest of the expression; also with `==>` and `&&&`.

**Check:**
- `40_struct.rs` (exactly as printed, `int` fields, exec `rotate_90`): verifies, and even compiles. But it can never be called from exec code: `40f_struct_call.rs` (`Point { x: 3, y: 4 }` in `main`) gives `error[E0308]: mismatched types … expected \`int\`, found integer`, because exec code can't make an `int`. So on screen use an exec-friendly version, checked:
  ```rust
  struct Point { x: i64, y: i64 }

  impl Point {
      spec fn len2(&self) -> int {
          self.x * self.x + self.y * self.y
      }
  }

  fn rotate_90(p: Point) -> (o: Point)
      requires p.y > i64::MIN,
      ensures o.len2() == p.len2(),
  {
      let o = Point { x: -p.y, y: p.x };
      assert((-p.y) * (-p.y) == p.y * p.y) by(nonlinear_arith);
      o
  }
  ```
  `40c_struct_i64.rs`: verifies. Without the `requires` (`40e`): `possible arithmetic underflow/overflow` under `-p.y` (negating `i64::MIN` doesn't fit). Without the `assert … by(nonlinear_arith)` (`40d`): `postcondition not satisfied` under `o.len2() == p.len2()`.
- `41_enum.rs` (`Syrup`, `Beverage`, `sufficiently_creamy` as both a `spec fn … recommends bev is Coffee` and the source's `proof fn … requires`, `bev !is Coffee`, `Life`, `is_insect`, `Shape`, `area_2`, `rect_height`, `cuddly`, `is_kangaroo`, `walks_upright`, plus a test that a kangaroo is a kangaroo, walks upright and isn't cuddly, a wingless 8-legged arthropod is cuddly, and `area_2(Rect(3, 4)) == 12`): `4 verified, 0 errors`. The source's `make_float` calls an undefined `Dessert::new(/*...*/)` and doesn't compile as printed; its `bev !is Coffee` line was checked inside a proof fn.
- `41c_exec_enum.rs` (exec `add_cream` on a `Beverage` with `u8` creamers, `requires bev is Coffee, bev->creamers < 255`, `ensures out is Coffee, out->creamers == bev->creamers + 1`): verifies. `is` and `->` work in exec contracts.
- Leave out: `->Variant_field`, `s->1`, `Syrup`'s flavours beyond one line, `Shape`.

**How it plays in the video:**
- **Struct:** a `Point` drawn as an arrow from the origin on a grid; `len2` as the square on the arrow (lilac). `rotate_90` turns the arrow a quarter turn; the square turns with it and keeps its size. The contract card: `ensures o.len2() == p.len2()`. Two red beats in quick succession: drop `requires p.y > i64::MIN` ⇒ red under `-p.y` ("the most negative `i64` has no positive twin"); drop the `by(nonlinear_arith)` line ⇒ red `postcondition not satisfied`. Caption for the second: *products of variables need a nudge: `by(nonlinear_arith)` hands that one fact to a solver mode built for multiplication.* All three lines in: green.
- **Enum:** three cups (coffee, soda, water) as the variants of `Beverage`, each with its fields on a tag. Three teal operators, one line each, applied to the coffee cup: `bev is Coffee` (a check-mark on the cup), `bev->creamers` (an arrow reaching into the tag, no `match` needed), and `l matches Life::Mammal { legs, .. } && legs == 4` (a pattern stencil dropping over a kangaroo card, `legs` lifted out and used after the `&&`). One blue line at the bottom: `add_cream`'s contract `requires bev is Coffee … ensures out->creamers == bev->creamers + 1`, green. "Your own types work in contracts just as they do in code, with three shorthands for talking about variants."

**Terms introduced:** `is`, `!is`, `->` (field of a variant), `matches` (with binding), `by(nonlinear_arith)` (named only).

---

### 2.11 Mathematical collections: Seq, Set, Map *[pp. 83–92, 95]*

**What the source covers:**
- `vstd` (via `use vstd::prelude::*;`) provides spec types `Seq<T>`, `Set<T>`, `ISet<T>`, `Map<K, V>`, `IMap<K, V>`: sequences, finite sets, possibly-infinite sets, finite maps, possibly-infinite maps. Their sizes are unbounded: `len()` returns `nat`, not `usize`.
- `Seq`, `Set`, `Map` are always finite. `ISet`/`IMap` can be built without proving finiteness; the finite ones can appear inside recursive types and come with finiteness for free (inserting a new element into a `Set` adds 1 to `len()`; not so for an `ISet`).
- Construction: `seq![0, 10, 20, 30, 40]` (indexing `s[2]`, slices `s[2..4]`, `s[2..]`, `s[..4]`), `set![…]`, `map![0 => 0, 10 => 100, …]` (`m.dom().contains(20)`, `m[20]`), `iset!`, `imap!`; `Seq::new(5, |i: int| 10 * i)`, `Set::range(0, 41).filter(|i: int| i % 10 == 0)`, `ISet::new(|i: int| i % 10 == 0)` (infinite), `IMap::new(dom, f)`, `Map::new(Set::range(0, 41), |i: int| 10 * i)`. Some `Set` constructors (`Set::new`, `Set::full`, `complement`, `new_from_iset`) return `Option<Set<T>>`, `Some` only when finite; `Set::map` is harder to reason about than `Set::filter`.
- **Spec closures:** `|i: int| 10 * i` has type `spec_fn(int) -> int` and mode spec (it may call only spec functions). `spec_fn` is a type, not a trait, so a spec function can return one directly: `spec fn adder(x: int) -> spec_fn(int) -> int { |y: int| x + y }`, `adder(10)(20) == 30`.
- **Extensional equality:** collections with the same elements are equal, but the solver doesn't notice on its own when they were built differently. `check_eq(s1, s2)` with `requires x == y` fails for `s1 = seq![0, 10, 20, 30, 40]`, `s2 = seq![0, 10] + seq![20] + seq![30, 40]` and `s3 = Seq::new(5, |i| 10 * i)`. `=~=` makes the solver compare element by element: `assert(s1 =~= s2);` first, then the call verifies. Inside `assert`, `ensures` and `invariant`, `==` on collections is promoted to `=~=` automatically. A `Set` and an `ISet` can never be equal (different types).
- Proofs about `len()` and finiteness often need induction. `lemma_len_intersect` proves `s1.intersect(s2).len() <= s1.len()` by `decreases s1.len()`, removing `s1.choose()` each step; the naive version fails, and two `=~=` asserts (the base case `s1.intersect(s2) =~= s1`; the step `s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2)`) make it verify. Wrapping each in `assert … by` documents why it's there.

**Check:**
- `50_coll1.rs` (`test_seq1`, `test_set1`, `test_map1`) and `51_coll2.rs` (`test_seq2`, `test_set2`, `test_map2`): `4 verified, 0 errors` each.
- `56_iset_len.rs`: with `!s.contains(x)`, `s.insert(x).len() == s.len() + 1` verifies for a `Set`; the same for an `ISet` fails (`assertion failed`). Confirms the source.
- `57_closures.rs` (`adder`, `test_adder`): verifies. `57b_closure_proof.rs` (a spec closure calling a proof fn): `cannot call function \`…lemma_one\` with mode proof`. Confirms "mode spec".
- `52_eq_fail.rs`: two `error: precondition not satisfied`, each with `x == y` marked `failed precondition` and the call underlined (`check_eq(s1, s2)`, `check_eq(s1, s3)`), plus a note that not all errors may have been reported; `2 verified, 1 errors`. **Pause beat 3 answer: fails.**
- `53_eq_ok.rs` (`check_eq_extensionally`, `test_eq2` with `assert(s1 =~= s2); assert(s1 =~= s3);` before the calls, and `test_eq3` with plain `assert(s1 == s2)`): `6 verified, 0 errors`. So the automatic promotion is real. `54_eq_assert_then.rs` (`let b = s1 == s2; assert(b);`): `assertion failed`: the promotion happens only where `==` is written directly in `assert`/`ensures`/`invariant`.
- `55b_intersect_naive.rs`: `postcondition not satisfied`. `55c_intersect_mid.rs` (bare `=~=` asserts) and `55_intersect.rs` (wrapped in `assert … by`): verify.
- Leave out: `iset!`/`imap!` beyond one line, `Set::full`, `FiniteFull`, `Set::new` returning `Option`, `Set::map` vs `map_by`, `set_build!`, `Set::congruent`/`to_iset`, the hand-written 20-line proof of `lemma_len_intersect`, the list of library files.

**How it plays in the video:**
- **The three shapes** (one frame): a `Seq` as a row of numbered cells `[0, 10, 20, 30, 40]` with `s[2]` lighting one and `s[2..4]` bracketing two; a `Set` as a loose cloud of the same numbers (no order, no repeats) with `contains(20)` ticking; a `Map` as a two-column table `0 → 0, 10 → 100, …` with `dom()` circling the left column. Over all three, a `len()` tag reading `: nat`. "These are mathematical objects: no capacity, no allocation, no overflow. They exist only in specs and proofs."
- **Finite and infinite, closures** (one frame): `Set::range(0, 41).filter(|i: int| i % 10 == 0)` makes a small cloud; `ISet::new(|i: int| i % 10 == 0)` makes a dotted cloud running off the edges ("every multiple of 10: allowed, because an ISet doesn't have to be finite"). A small aside under it: insert a new element and the `Set`'s `len()` ticks up by one; the `ISet`'s `len()` shows "?" (red). Then the closure `|i: int| 10 * i` itself is lifted out and labelled `spec_fn(int) -> int`; `Seq::new(5, …)` feeds it 0 … 4 and fills five cells. One line: `adder(10)` returns a closure; `f(20) == 30` green. "In specs, a closure is just a value, and a function can hand one back."
- **Pause beat 3 (4 s countdown):**
  ```rust
  proof fn check_eq(x: Seq<int>, y: Seq<int>)
      requires x == y,
  { }

  proof fn test_eq_fail() {
      let s1: Seq<int> = seq![0, 10, 20, 30, 40];
      let s2: Seq<int> = seq![0, 10] + seq![20] + seq![30, 40];
      check_eq(s1, s2);
  }
  ```
  `s1` and `s2` drawn as two rows of the same five cells, one built in a piece, one glued from three pieces. On screen: *Same five elements, same order. Does the call verify?* Reveal: red, `precondition not satisfied` with `x == y` marked `failed precondition`.
- **Why, and the fix:** the solver sees two differently-built objects and doesn't compare their insides. Add `assert(s1 =~= s2);`: a zipper runs along the two rows, matching length and then each cell pair: green; the call goes green. "`=~=` means: check them element by element. After that, they're equal." Caption: *inside `assert`, `ensures` and `invariant`, `==` on collections already means `=~=`.*
- **One beat on induction over a set:** `lemma_len_intersect` in teal with `decreases s1.len()`, the cloud `s1` losing one element per step (`s1.remove(s1.choose())`), like the triangle dominoes. Its two `assert(… =~= …)` lines glow gold: "Same shape as before: a recursive call on something smaller. Most of the steps the solver does alone; it needs `=~=` where two sets are equal for a reason it won't check by itself."

**Terms introduced:** `Seq`, `Set`, `Map`, `ISet`, `IMap`, `seq!`/`set!`/`map!`, `dom()`, spec closure, `spec_fn`, extensional equality, `=~=`.

---

### 2.12 `Vec` and its view *[pp. 93–94]*

**What the source covers:**
- `Vec` is supported with specifications on the standard methods (`Vec::new`, `push`, `set`, indexing, `insert`, …); code calls them directly. Assertions can talk about `v.len()` and `v[i]`.
- Verus encourages writing specs and proofs over mathematical types (`Seq`, `Set`, `Map`, `int`, `nat`), not concrete ones, and moving between them with a **view**: `v@` is the `Seq` of the vector's elements. `assert(v@ =~= seq![0, 10, 21, 30, 40])`, `v@[2..4] =~= seq![21, 30]`, `has_five_sorted_numbers(v@)` for a spec function over `Seq<u32>`.

**Check:**
- `58_vec.rs` (`test_vec1`, `test_vec2` as printed, and a third function, below): the two printed tests verify.
- Out-of-bounds index: `58b_vec_oob.rs` (`let x = v[2];` on a 2-element vector): `error: precondition not satisfied` under `v[2]`, with `= note: failed precondition` pointing into `vstd/std_specs/vec.rs`. Same for `v[2] = 5;` in `58_vec.rs`. `58c_vec_index_assign.rs` (`v[1] = 5; assert(v@ == seq![0u32, 5]);`): verifies.
- The source says to "include `use std::vec::Vec;`"; none of the check files do, and all work: `Vec` is in Rust's prelude. Don't show the import.

**How it plays in the video:**
- One frame. A blue `Vec<u32>` drawn as a row of boxes in memory (with a pointer and a capacity tag); a lilac shadow row under it labelled `v@ : Seq<u32>`, the same values with no capacity tag. `push(0) … push(40)` and `set(2, 21)` update both rows at once. `assert(v@[2..4] =~= seq![21, 30])` brackets two shadow cells: green. "Code works on the `Vec`. Specs talk about its view, a plain sequence."
- One red beat: `let x = v[2];` on a two-element vector: `precondition not satisfied` under `v[2]`. "Indexing has a contract too. An out-of-bounds index isn't a panic at run time; it's a proof that fails before anything runs."

**Terms introduced:** view, `@`, `Vec` specifications.

---

### 2.13 Putting it together: summing a `Vec` *(new example, built from this part's ideas)*

**What the source covers:** no single example; this one is built for the video to run the whole spine once more on data: a recursive spec function over `Seq`, a lemma by induction, a loop invariant over a prefix of a `Vec`'s view, and `=~=`.

**Check:**
- `60_vecsum.rs`, exactly as on screen: `5 verified, 0 errors`.
  ```rust
  spec fn sum(s: Seq<u32>) -> int
      decreases s.len(),
  {
      if s.len() == 0 { 0 } else { sum(s.drop_last()) + s.last() }
  }

  proof fn sum_bound(s: Seq<u32>)
      ensures
          0 <= sum(s) <= s.len() * u32::MAX,
      decreases s.len(),
  {
      if s.len() > 0 {
          sum_bound(s.drop_last());
      }
  }

  fn vec_sum(v: &Vec<u32>) -> (total: u64)
      requires
          v.len() <= 1_000_000,
      ensures
          total == sum(v@),
  {
      let mut total: u64 = 0;
      let mut i: usize = 0;
      while i < v.len()
          invariant
              i <= v.len() <= 1_000_000,
              total == sum(v@.take(i as int)),
          decreases v.len() - i,
      {
          proof {
              sum_bound(v@.take(i as int));
              assert(v@.take(i + 1).drop_last() =~= v@.take(i as int));
          }
          total = total + v[i] as u64;
          i = i + 1;
      }
      assert(v@.take(i as int) =~= v@);
      total
  }
  ```
- Each ghost line removed in turn (one file each):
  - `63_vecsum_nobound.rs` (no `sum_bound` call): `possible arithmetic underflow/overflow` under `total + v[i] as u64`.
  - `62_vecsum_noext.rs` (no `=~=` in the loop): `invariant not satisfied at end of loop body` under `total == sum(v@.take(i as int))`.
  - `64_vecsum_noend.rs` (no final `=~=`): `postcondition not satisfied` under `total == sum(v@)`, `at the end of the function body` at `total`.
  - `65_vecsum_iso.rs` (`<= 1_000_000` dropped from the invariant): `possible arithmetic underflow/overflow` again (loop isolation).
- The bound is generous. `66_vecsum_big.rs` with `v.len() <= 4_294_967_297` (2^32 + 1) verifies; `66b` with `4_294_967_298` fails with overflow: (2^32 + 1) × (2^32 - 1) = 2^64 - 1 exactly. A possible caption, not needed.
- `61_sum_test.rs`: `assert(sum(seq![3u32, 4, 5]) == 12)` fails with default fuel and verifies with `reveal_with_fuel(sum, 4)`. Fuel again; not shown.
- `67_vecsum_run.rs` (`main` pushes 4_000_000_000, 4_000_000_000, 7 and prints via an `external_body` printer) with `--compile`: verifies, and the binary prints `8000000007` (more than a `u32` holds, which is why `total` is a `u64`).

**How it plays in the video:**
- **Same journey, new data** (one frame): the three pieces stacked with gutter colours, lilac `sum`, teal `sum_bound`, blue `vec_sum`, and a tiny map in the corner pairing them with the triangle versions: `triangle` ↔ `sum`, `triangle_is_monotonic` ↔ `sum_bound`, `loop_triangle` ↔ `vec_sum`. "A recursive definition, a lemma by induction, a loop whose invariant says how much is done. The only new thing: the data is a sequence." Under `vec_sum`, the `Vec` row with its shadow `v@`; the invariant shades the prefix `v@.take(i)` and a running total sits on it.
- **Every ghost line has a job** (one frame): the three ghost lines in `vec_sum` glow teal. Each is knocked out in turn and its own red message appears, then it's put back: `sum_bound(…)` ⇒ `possible arithmetic underflow/overflow` ("no proof the total fits"); the `=~=` inside the loop ⇒ `invariant not satisfied at end of loop body` ("the solver can't see that a prefix one longer, minus its last element, is the old prefix"); the final `=~=` ⇒ `postcondition not satisfied` ("nor that the prefix of length `v.len()` is the whole thing"). All back: green.
- **Erasure finale** (one frame): `--compile`. `sum` and `sum_bound` fade out; in `vec_sum`, the `requires`, `ensures`, `invariant`, `decreases`, the `proof { … }` block and the final `assert` fade; what remains is a plain Rust `while` loop over the vector, blue. A terminal: three elements `4000000000, 4000000000, 7` go in, `8000000007` comes out. "What ships is the loop you'd have written anyway. What doesn't ship is the reason it's right."

**Terms introduced:** `drop_last`, `last`, `take` (prefix), invariant over a prefix.

---

### 2.14 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the triangle dominoes and the `Vec` with its shadow row:
  1. *Recursion must end:* every recursive spec and proof function needs a `decreases` measure; in exec code it's a lint.
  2. *Fuel:* the solver unfolds a recursive definition only so far; `reveal_with_fuel` raises the budget.
  3. *Induction is recursion:* a lemma that calls itself on something smaller proves a fact for every n.
  4. *Invariants:* a loop is checked on its own; its invariant must hold on entry, survive every lap, and be enough at the exit.
- One-line tease, over `all_positive`'s `forall|i: int| 0 <= i < iter.index() ==> v[i] > 0`: "A `forall` in a contract covers infinitely many values, and the solver only uses it for the ones something in the proof points at."
- End card: *Verified Rust · video 2 of 9*.

**Terms introduced:** none.

---

**Cut, and why:** the full code of `loop_triangle_return` (one caption instead: `return` needs no loop `ensures`); `exploit_bogus` as code (Verus rejects `bogus` first, so it can't be run); `#![verifier::loop_isolation(…)]` at module/crate level and the override rules; the alternate (`abs(i), 0int`) mutual-recursion version beyond one caption; reversed iteration, `build_range` and the `seq()[k] == k` detail for ranges; `->Variant_field`, tuple `s->1`, `Shape`/`area_2`; `iset!`/`imap!`, `Set::full`/`FiniteFull`, the `Option<Set<T>>` constructors, `Set::map` vs `map_by`, `set_build!`, `Set::congruent`/`to_iset`; the 20-line hand-written proof of `lemma_len_intersect`; `test_vec1`'s non-view asserts. These are API detail or variations on a point already made; the spine (triangle → induction → loop → `Vec` loop) carries the ideas a viewer needs, and the time goes to the three failures that teach the most (tail recursion, loop isolation, extensional equality).

**Frame plan:**
- 2.1 Cold open — 2
- 2.2 Four things to carry in — 1
- 2.3 Recursive definitions must end — 2
- 2.4 Fuel: how far the solver unfolds — 2
- 2.5 Recursive exec functions — 4 (pause beat 1)
- 2.6 Proof by induction — 3
- 2.7 While loops and invariants — 5 (pause beat 2)
- 2.8 Early exits, `for` loops and iterators — 3
- 2.9 When one number isn't enough — 1
- 2.10 Structs and enums — 2
- 2.11 Mathematical collections: Seq, Set, Map — 4 (pause beat 3)
- 2.12 `Vec` and its view — 1
- 2.13 Putting it together: summing a `Vec` — 3
- 2.14 Outro — 1
- **Total: 34 frames, ≈ 21 min**

---

## Part 3. Quantifiers and triggers *[pp. 96–123]*

**Video:** "What the Solver Sees" — video 3 of 9 · ≈ 20 min · ≈ 32 frames · pause beats: 3 (§3.4 a second assert after the trigger has fired; §3.8 an `exists` whose only candidate is odd; §3.10 a call to `binary_search` without the line that names a witness)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part3/` (55 small files, each with its `.out`) with Verus 0.2026.12.05.6b7d896. The output conventions of Parts 1–2 hold: no `note: verifying root module`, and `error: aborting due to 1 previous error` after the results line. On screen, show only the error line, the caret line(s), any `failed …` label line, and the results line. Trigger notes and warnings are quoted below exactly as printed.

**The spine.** One question, asked again and again: *which instances of a `forall` does the solver actually use?* The answer, "only the ones some term in the proof points at", is shown first on the smallest possible example (`is_even(s[3])` verifies, `s[3] % 2 == 0` fails, though they are the same fact), then turned into a working tool: choosing a trigger, writing a pair of terms as one trigger, avoiding triggers that feed themselves (matching loops), and the same idea run backwards for `exists` (the solver needs a term to suggest a witness). The four cases of proving and using `forall`/`exists` are then put in one 2×2 table, and the whole thing is run on binary search, where the invariant `exists|i| i1 <= i <= i2 && k == v[i]` is kept alive lap after lap by two gold terms, `v[ix]` and `v[i_witness]`. The gold colour (§11) marks every trigger and every term that matches one, so the viewer always sees what the solver sees. `broadcast` lemmas close the video as "a `forall` you can switch on".

### 3.1 Cold open

**What the source covers:**
- A sequence whose elements are all even, stated with a `forall`, and two asserts about element 3 that mean the same thing:
  ```rust
  spec fn is_even(i: int) -> bool {
      i % 2 == 0
  }

  proof fn test_use_forall_fail(s: Seq<int>)
      requires
          5 <= s.len(),
          forall|i: int| 0 <= i < s.len() ==> #[trigger] is_even(s[i]),
  {
      assert(s[3] % 2 == 0); // FAILS
  }
  ```
  With `assert(is_even(s[3]))` instead, it verifies.

**Check:**
- `02_use_forall.rs` (`assert(is_even(s[3]))`): `2 verified, 0 errors`.
- `03_use_forall_fail.rs` (`assert(s[3] % 2 == 0)`): `error: assertion failed`, caret under `s[3] % 2 == 0`; `1 verified, 1 errors`.

**How it plays in the video:**
- A lilac `is_even` one-liner on top; below it a teal `proof fn` whose `requires` holds the `forall`. A row of five cells under the code, `s[0] … s[4]`, every one tagged "even". "Every element of s is even. So element 3 is even."
- `assert(is_even(s[3]))` types in: green stamp.
- The line is edited, character by character, into `assert(s[3] % 2 == 0)`. A small card beside it: *is_even(x) is defined as x % 2 == 0.* Red stamp, `assertion failed`. "Same fact. The definition says so. Verus says no."
- Beat: "A `forall` holds infinitely many facts. The solver can't use them all, so it uses the ones something in your proof points at. This video is about how that pointing works, and how to do it on purpose." Title card: **What the Solver Sees** · Verified Rust · video 3 of 9.

**Terms introduced:** `forall` (named), trigger (named only).

---

### 3.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- Every snippet on this frame comes from files that verify here: the contract and `proof fn` from `02_use_forall.rs`, the `Vec` contract from `20_binary_search.rs`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts:* the contract card on a function box, `requires` on top ("what callers must promise"), `ensures` below ("what the function promises"). "A caller sees the card, never the body; the body may assume the `requires`."
  2. *Three modes:* lilac spec (what's true), teal proof (why), blue exec (does the work). "Spec and proof are ghost: checked, then erased." A `proof fn` with an empty body: "a lemma: its `ensures` is a fact you can call up."
  3. *Sequences:* `Seq<int>` as a row of cells with `s[i]` lighting one and `s.len()` under it; a `Vec<u64>` with its shadow row: "in a spec, `v[i]` reads the vector's elements as a plain sequence."
  4. *`==>`:* `a ==> b` read "if a, then b", with the gloss *true whenever a is false*. "So `0 <= i < s.len() ==> …` says nothing at all about indexes out of range."

**Terms introduced:** none new (contract, mode, ghost, lemma, `Seq`, view, `==>` restated).

---

### 3.3 forall and exists: infinitely many facts *[pp. 96–97]*

**What the source covers:**
- To say that every element of a sequence is even: one `requires` line per element works only for a fixed, small length. A recursive spec `all_evens(s)` (last element even and `all_evens(s.drop_last())`) works for any length, but proofs about it need fuel or induction: `assert(is_even(s[3])) by { reveal_with_fuel(all_evens, 2); }`.
- `forall` and `exists` are infinite `&&` and `||`:
  ```
  (forall|i: int| f(i)) = ... f(-2) && f(-1) && f(0) && f(1) && f(2) && ...
  (exists|i: int| f(i)) = ... f(-2) || f(-1) || f(0) || f(1) || f(2) || ...
  ```
- Deciding whether a formula with quantifiers, functions and arithmetic is valid is undecidable, so no solver can be complete. SMT solvers use an incomplete strategy based on **triggers**: they instantiate a quantifier when an expression matches a trigger pattern.

**Check:**
- `01_seq5.rs` (`test_seq_5_is_evens`, `all_evens`, `test_seq_recursive` with fuel 2): `4 verified, 0 errors`.
- **Slip in the source:** `test_seq_5_is_evens` lists `is_even(s[3])` twice and never `is_even(s[2])`. It verifies anyway (it only asserts `s[3]`). On screen, write `s[0] … s[4]` once each.
- `01b_seq_recursive_nofuel.rs`: with default fuel, `assert(is_even(s[3]))` fails (`assertion failed`); with fuel 2, `assert(is_even(s[0]))` also fails. Fuel 2 unfolds `all_evens` two levels from the end, which reaches `s[4]` and `s[3]` only; `s[0]` would need 5. A good caption for why recursion is clumsy here.

**How it plays in the video:**
- **Three ways to say "all even"**, as three cards side by side:
  1. five `requires` lines (`is_even(s[0])` … `is_even(s[4])`), with a stamp *only for length 5*;
  2. lilac `all_evens` (recursive). Below it, `reveal_with_fuel(all_evens, 2)` unfolds two levels from the right end of the cell row, lighting `s[4]` and `s[3]`; `s[0]` stays grey with a "?". Caption: *recursion: every proof pays in fuel or induction.*
  3. one line: `forall|i: int| 0 <= i < s.len() ==> is_even(s[i])`. "One line, any length."
- **Infinite conjunction:** the `forall` unrolls into a strip of instances running off both edges of the screen, `… && f(-1) && f(0) && f(1) && f(2) && …`; a second strip below with `||` for `exists`. "`forall` is an `and` that never ends. `exists` is an `or` that never ends."
- **The catch:** the Z3 machine faces the infinite strip and can't swallow it. "No solver can decide every statement like this; it's mathematically impossible. So Z3 makes a bet: it only takes the instances that the proof in front of it seems to need." The word **trigger** appears in gold.

**Terms introduced:** `forall`, `exists`, quantifier, instance / instantiation, undecidable (named only), trigger.

---

### 3.4 Triggers: how a `forall` gets used *[pp. 98–101]*

**What the source covers:**
- The `forall` in `test_use_forall` stands for infinitely many facts `0 <= i < s.len() ==> is_even(s[i])`, one per integer `i`. Only `i = 3` matters for `assert(is_even(s[3]))`.
- A **trigger** is an expression, or set of expressions, the solver uses as a pattern. `#[trigger]` marks `is_even(s[i])` as the trigger, so the solver looks for terms of the form `is_even(s[…])`. The assert contains `is_even(s[3])`, which matches with `i = 3`, and the solver adds `0 <= 3 < s.len() ==> is_even(s[3])`.
- `assert(s[3] % 2 == 0)` fails: no term mentions `is_even`. Fix 1: assert `is_even(s[3])` first; the instance stays known, so the second assert succeeds. Fix 2: a less picky trigger, `is_even(#[trigger] s[i])`, which matches any `s[…]`.
- With no `#[trigger]`, Verus chooses one itself (here `s[i]`, smaller than `is_even(s[i])`) and, when unsure, prints a note. `#![auto]` after `forall|i: int|` accepts the choice and silences the note.

**Check:**
- `02_use_forall.rs`: verifies. `03_use_forall_fail.rs`: `assertion failed` under `s[3] % 2 == 0`.
- `04_succeeds1.rs` (`assert(is_even(s[3])); assert(s[3] % 2 == 0);`): `2 verified, 0 errors`. **Pause beat 1 answer: verifies.**
- `05_succeeds2.rs` (`is_even(#[trigger] s[i])`): verifies.
- `06_succeeds3_auto.rs` (no annotation): verifies, `2 verified, 0 errors`, and prints, exactly:
  ```
  note: automatically chose triggers for this expression:
    --> 06_succeeds3_auto.rs:10:9
     |
  10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),
     |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

  note:   trigger 1 of 1:
    --> 06_succeeds3_auto.rs:10:53
     |
  10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),
     |                                                     ^^^^

  note: Verus printed one or more automatically chosen quantifier triggers
        because it had low confidence in the chosen triggers.
        To suppress these messages, do one of the following:
          (1) manually annotate a single desired trigger using `#[trigger]`
              (example: `forall|i: int, j: int| f(i) && #[trigger] g(i) && #[trigger] h(j)`),
          (2) manually annotate multiple desired triggers using `#![trigger ...]`
              (example: `forall|i: int| #![trigger f(i)] #![trigger g(i)] f(i) && g(i)`),
          (3) accept the automatically chosen trigger using `#![auto]`
              (example: `forall|i: int, j: int| #![auto] f(i) && g(i) && h(j)`)
          (4) use the `--triggers-mode silent` command-line option to suppress all printing of triggers.
        (Note: triggers are used by the underlying SMT theorem prover to instantiate quantifiers;
        the theorem prover instantiates a quantifier whenever some expression matches the
        pattern specified by one of the quantifier's triggers.)
    --> 06_succeeds3_auto.rs:10:9
  ```
  The source prints only the first two lines of the last note; the real note goes on to list four ways to silence it. On screen, show the two `note:` boxes with the carets and the first two lines of the third, then "…".
- `07_succeeds4_hashauto.rs` (`#![auto]`): verifies with no note.

**How it plays in the video:**
- **Pattern matching, drawn:** the `forall` sits on a shelf as a stamp: a rubber stamp whose face reads `is_even(s[ ? ])` in gold. Below it, the proof's own text scrolls by; the solver's searchlight sweeps it for anything shaped like the stamp. `is_even(s[3])` in the assert lights gold; the stamp comes down on it and prints an instance card: `0 <= 3 < s.len() ==> is_even(s[3])`, with `i = 3` circled. The card lands on the "known facts" shelf; green. "The trigger is the shape the solver looks for. Every term in the proof that has that shape gets an instance; nothing else does."
- **Why the cold open failed:** the searchlight sweeps `assert(s[3] % 2 == 0)`. `s[3]` is there, but no `is_even(…)`; nothing lights gold; no card is printed; red. "Mathematically the same; to the solver, nothing to match."
- **Pause beat 1 (4 s countdown):**
  ```rust
  proof fn test_use_forall_succeeds1(s: Seq<int>)
      requires
          5 <= s.len(),
          forall|i: int| 0 <= i < s.len() ==> #[trigger] is_even(s[i]),
  {
      assert(is_even(s[3]));
      assert(s[3] % 2 == 0);
  }
  ```
  On screen: *The trigger hasn't changed. Does the second assert verify now?* Reveal: both green. The instance card printed by the first assert is still on the shelf when the second runs; the `is_even` definition card sits beside it. "Once an instance is made, it stays. The first line doesn't prove anything new to you, but it hands the solver the term it needed."
- **A less picky trigger:** the gold stamp shrinks to `s[ ? ]` (`is_even(#[trigger] s[i])`). Now the `s[3]` inside `s[3] % 2 == 0` lights gold on its own: green. "Pick the pattern, and you pick which instances the solver makes."
- **Letting Verus choose:** the `#[trigger]` disappears; Verus draws its own gold underline under `s[i]` and a terminal shows the two note boxes (cut as above, the carets under the `forall` and under `s[i]`). "When Verus isn't sure, it tells you what it picked. Read it." One line types in, `#![auto]`; the note disappears. Caption: *`#![auto]`: "I've read it, keep it."*

**Terms introduced:** trigger, `#[trigger]`, matching, instance, automatically chosen trigger, `#![auto]`.

---

### 3.5 Valid triggers and good triggers *[pp. 101–103]*

**What the source covers:**
- Two rules: a trigger must contain every quantified variable (splitting it into several expressions if needed); and it can't contain `==`, `!=` (or `===`, `!==`), integer comparisons or arithmetic, or boolean operators.
- `(#[trigger](0 <= i))` is rejected. Wrapping it in a spec function, `#[trigger] nonnegative(i)`, is legal but nothing in the proof mentions `nonnegative(…)`, so `assert(is_even(s[3]))` now fails; it would need `assert(nonnegative(3))` first.
- **Good vs bad:** more matches make a proof more likely to find what it needs, but also flood the solver with useless instances and slow it down. `s[i]` is a good trigger here: it fires whenever the proof talks about an element of `s`. `0 <= i` (if it were legal) would fire on any non-negative number; `nonnegative(i)` doesn't mention `s` at all, and the `forall` is *about* `s`.

**Check:**
- `08_bad1.rs`: `error: trigger must be a function call, a field access, or arithmetic operator`, caret under `(#[trigger](0 <= i))`; no results line (it stops before the solver). **The source's text is out of date**: it prints "a function call, a field access, or a bitwise operator". Show the real one.
- **The source's second rule is partly out of date too:** `08b_arith_trigger.rs` with `#[trigger] (i + 1)` is accepted and verifies; arithmetic is now allowed in a trigger, as the new message says. Comparisons and equality are still rejected: `08c_le_in_body_trigger.rs` (`#[trigger] (s[i] == 0)`) gives the same `trigger must be …` error. On screen, the rule is: *no `==`, `!=`, `<`, `<=`, `&&`, `||` in a trigger.*
- `09_bad2.rs`: `assertion failed` under `is_even(s[3])`. `09b_bad2_fixed.rs` (with `assert(nonnegative(3));` first): verifies.

**How it plays in the video:**
- **The rules, one frame:** two cards. *Must mention every variable* (a stamp `s[ ? ]` with the `?` wired to `i`). *Must be built from calls, fields and indexes; no `==`, `!=`, `<`, `<=`, `&&`* (a comparison sign with a red slash). Then `(#[trigger](0 <= i))` is tried: red, `trigger must be a function call, a field access, or arithmetic operator`, caret under it. "A trigger is a shape to look for in the proof, so it has to be a term, not a test."
- **Legal but useless:** `#[trigger] nonnegative(i)` stamps fine; the searchlight sweeps the proof and finds no `nonnegative(…)`; red under `is_even(s[3])`. An `assert(nonnegative(3))` line types in: the stamp fires, green, then the line fades again. "It works if you feed it by hand. But this `forall` is about `s`; a good trigger talks about `s`."
- **A dial:** a horizontal dial from *picky* to *eager*. Left end: `is_even(s[i])` (few matches; may miss the one you need). Middle: `s[i]` (fires whenever the proof touches `s`). Right end, greyed: `0 <= i` (would fire on every number in sight; illegal anyway). As the needle moves right, a pile of instance cards grows on the shelf and the Z3 machine's fan speeds up. "More matches: more likely to find the right fact, and more junk to wade through."

**Terms introduced:** valid trigger, good / bad trigger, the match trade-off.

---

### 3.6 Two variables, one trigger, several triggers *[pp. 104–107]*

**What the source covers:**
- "All elements distinct": `forall|i: int, j: int| 0 <= i < j < s.len() ==> #[trigger] is_distinct(s[i], s[j])`; `is_distinct(s[2], s[4])` matches with `i = 2, j = 4`.
- Written directly as `s[i] != s[j]`, the `!=` can't be part of a trigger, but a trigger may be **several expressions**: `#[trigger] s[i] != #[trigger] s[j]`, or the same thing as `#![trigger s[i], s[j]]` after the bars. With terms `s[2]` and `s[4]` around, both expressions match independently: four instances (2,2), (2,4), (4,2), (4,4); only (2,4) has a true left side.
- The trigger must mention every variable: `s[i] != #[trigger] s[j]` alone is an error. All expressions of a trigger must match, so adding expressions makes a trigger *more* restrictive: `#![trigger s[i], s[j], is_even(i)]` fails until `assert(is_even(2))`.
- A quantifier may have **several triggers** (only with `#![trigger …]`); it fires if *any* matches, so more triggers mean *more* instances. Example: `#![trigger a[i], b[j]]` and `#![trigger a[i], c[j]]` for `a[i] != b[j] && a[i] != c[j]`; `a[2] != c[4]` matches the second. With only the first, or with the single trigger `a[i], b[j], c[j]`, it fails. Verus infers exactly these two triggers here, but usually avoids inferring more than one (example: for `s.update(j, a)[i] == s[i]` it picks only `s.update(j, a)[i]`, not also `s.update(j, a), s[i]`). `--triggers` prints the chosen triggers.

**Check:**
- `10_distinct.rs` (`test_distinct1`, `2`, `3`): `4 verified, 0 errors`. `10b_distinct_auto.rs` (no annotation): verifies, no note.
- `11_distinct_fail1.rs`: `error: trigger does not cover variable i`, caret spanning the whole `forall`; no results line.
- `12_distinct_fail2.rs`: `assertion failed` under `s[4] != s[2]`. `12b_distinct_fail2_fixed.rs` (with `assert(is_even(2));`): verifies.
- `13_multitriggers.rs`: verifies. `13b_multitriggers_one.rs` (only `#![trigger a[i], b[j]]`): `assertion failed` under `a[2] != c[4]`. `13c_multitriggers_three.rs` (`#![trigger a[i], b[j], c[j]]`): the same failure.
- `13d_multitriggers_auto.rs`: verifies with no note; `13e` (`--triggers`) shows `trigger 1 of 2` (carets under `a[i]` and `b[j]`) and `trigger 2 of 2` (`a[i]` and `c[j]`). Confirms the source.
- `14_seq_update.rs`: verifies; `14b` with `--triggers` prints `trigger 1 of 1` with the caret under `s.update(j, a)[i]` only. (The source's note shows `===` in the quantifier; this version's code and note both use `==`.) It also prints trigger notes for two quantifiers inside `vstd/seq.rs`; ignore those.

**How it plays in the video:**
- **A pair stamp:** `forall|i: int, j: int| 0 <= i < j < s.len() ==> s[i] != s[j]` with `#![trigger s[i], s[j]]`. The gold stamp now has two faces, `s[ i ]` and `s[ j ]`. The proof's terms `s[2]` and `s[4]` light gold; the two faces drop onto them in every combination, printing four instance cards in a 2×2 grid. Three cards grey out at once (`2 < 2`, `4 < 2`, `4 < 4` are false, so they say nothing); the (2, 4) card lights: `s[2] != s[4]`; green. "Each face matches on its own. Two terms, two faces, four instances; one of them is the one you need."
- **Missing a variable:** delete the first face: red `trigger does not cover variable i`. "If the pattern doesn't fix i, the solver has no idea which i to try."
- **AND vs OR**, one frame split down the middle. Left, *more expressions in one trigger = all must match*: a third face `is_even(i)` is added; nothing in the proof matches it, so the stamp never comes down; red. Right, *more triggers = any may match*: two separate stamps over `a[i] != b[j] && a[i] != c[j]`, `[a[i], b[j]]` and `[a[i], c[j]]`; `assert(a[2] != c[4])` lights `a[2]` and `c[4]`; the second stamp fires; green. Remove the second stamp: red. Caption: *one trigger with more parts: fewer instances · more triggers: more instances.* Small grey strip: *`verus --triggers` prints every trigger Verus chose.*

**Terms introduced:** multi-variable quantifier, multi-expression trigger, `#![trigger …]`, multiple triggers, `--triggers`.

---

### 3.7 Matching loops *[pp. 107–109]*

**What the source covers:**
- Sortedness, the good way: `forall|i: int, j: int| 0 <= i <= j < s.len() ==> s[i] <= s[j]` (trigger `s[i], s[j]`) proves `s[2] <= s[4]` directly.
- The tempting way: `forall|i: int| 0 <= i < s.len() - 1 ==> s[i] <= s[i + 1]`. Verus refuses to infer a trigger: every candidate but `s[i]` contains arithmetic, and `s[i]` could start a **matching loop**. Forcing `#[trigger] s[i]` works for `s[2] <= s[4]` (instances `i = 2`, then `i = 3` from the new term `s[3]`), but each instance creates a new term `s[i + 1]` that matches again: `s[4]`, `s[5]`, `s[6]`, … The solver cuts off eventually, but it's wasteful, and can run away.

**Check:**
- `15_sorted_good.rs`: verifies.
- `16_sorted_bad.rs`: `error: could not automatically infer triggers for this quantifier; use \`#[trigger]\` annotations to manually mark trigger terms instead`, caret spanning the `forall`. **The source's text is out of date** ("Could not automatically infer triggers for this quantifer.  Use #[trigger] annotations …"). Show the real one.
- `16b_sorted_bad_trigger.rs` (forced `#[trigger] s[i]`): `2 verified, 0 errors`, and **no warning about the matching loop** (the source has a TODO saying there should be one; there still isn't). Don't promise a warning on screen.
- `16c_sorted_bad_far.rs` (length ≥ 100, `assert(s[2] <= s[90])`): verifies: the chain of 88 instances really runs. `16d_sorted_bad_farther.rs` (length ≥ 2000, `s[2] <= s[1500]`): `error: function body check: resource limit (rlimit) exceeded; consider rerunning with \`--profile\` for more details`, caret under the function name; `1 verified, 1 errors`. A real, checked picture of a matching loop getting out of hand; use it.

**How it plays in the video:**
- **Two ways to say sorted**, side by side. Left: the `i, j` version, a pair stamp; `s[2]` and `s[4]` light gold; one instance; green. Right: the `i, i + 1` version, red `could not automatically infer triggers for this quantifier; …`. "Verus refuses. Let's force it and see why."
- **The loop, animated:** `#[trigger] s[i]` forced. The cell row `s[0] … s[9]`. The stamp hits `s[2]`; its instance card reads `s[2] <= s[3]`, and the new term `s[3]` lights gold *inside the card*; the stamp hits it; the card `s[3] <= s[4]` makes `s[4]`; then `s[5]`, `s[6]` …, the cards toppling to the right like dominoes, faster and faster. "Every instance contains a fresh term that matches the trigger again. The trigger feeds itself." The assert `s[2] <= s[4]` went green after the second domino; the dominoes keep falling anyway.
- **Out of hand:** caption *s[2] <= s[90]: still verifies, 88 instances later.* Then `s[2] <= s[1500]`: the domino line runs off the screen, the Z3 machine's gauge hits the red, amber "?" turns red: `resource limit (rlimit) exceeded`. "A matching loop is an infinite loop you wrote in a trigger." Caption: *quantify over i and j, not i and i + 1.*

**Terms introduced:** sortedness (as a `forall`), matching loop, resource limit (rlimit).

---

### 3.8 `exists` and `choose` *[pp. 110–112]*

**What the source covers:**
- `exists|i: int| f(i)` is true if `f(i)` holds for at least one `i`, called a **witness**. To *prove* an `exists`, the solver uses the `exists`'s trigger to find candidate witnesses among the proof's terms.
- `assert(is_even(4)); assert(!is_even(5)); assert(is_even(6)); assert(exists|i: int| #[trigger] is_even(i));` succeeds (witness 4 or 6). The same `exists` on its own fails: nothing matches.
- **`choose`:** if an `exists` is known (say, from `requires`), `choose|i: int| f(i)` picks a witness (the Hilbert choice operator). Without the `exists`, it returns some arbitrary value that may not satisfy `f`. It always returns the same value for the same expression. It can choose several values at once into a tuple: `let (x, y) = choose|i: int, j: int| less_than(i, j);` after `assert(less_than(3, 7))`.

**Check:**
- `30_exists.rs`: verifies. `31_exists_fails.rs`: `assertion failed` under the `exists`; `1 verified, 1 errors`.
- `31b_exists_one_witness.rs`: `test_exists_by_odd` (`assert(!is_even(5)); assert(exists|i: int| #[trigger] is_even(i));`) fails with `assertion failed` under the `exists`; `test_exists_one` (with `is_even(6)` mentioned) verifies. **Pause beat 2 answer: fails.**
- `32_choose.rs` (`test_choose_succeeds`, `test_choose_same`, `test_choose_succeeds2`): `4 verified, 0 errors`. Uses `uninterp spec fn f(i: int) -> bool;`.
- **Outdated syntax in the source:** `spec fn f(i: int) -> bool;` (no body) now warns: `uninterpreted functions (\`spec\` functions defined without a body) need to be marked as \`uninterp\`` … `this will become a hard error in the future` (`33b_choose_src_nouninterp.rs`). On screen write `uninterp spec fn`.
- `33_choose_fails.rs`: this version prints a note the source doesn't show, *before* the error: `note: recommendation not met: cannot prove that there exist values that satisfy the condition of the choose expression`, caret under `f(i)` in the `choose`; then `error: assertion failed` under `f(i_witness)`; the `i_witness < 0 || i_witness >= 0` line verifies. Show both; the note says exactly what's missing.
- `33c_choose_pair_nowitness.rs` (the tuple `choose` without `assert(less_than(3, 7))`): the same note and `assertion failed` under `x < y`. So the source's comment "promote i = 3, j = 7 as a witness" is accurate: that line is needed.

**How it plays in the video:**
- **The other direction:** for `forall`, the trigger decided which instances to *use*. For `exists`, it decides which candidates to *try*. Drawn: the `exists` as a gold stamp `is_even( ? )` hovering over the proof; the terms `is_even(4)`, `is_even(5)`, `is_even(6)` light gold; three candidate cards: 4 ✓, 5 ✗, 6 ✓. One true card is enough: green. "A witness is one value that makes it true. The solver only considers values the proof has mentioned in the trigger's shape."
- Clear the three asserts: the stamp hovers over an empty proof; red. "There are infinitely many even numbers. The solver didn't think of one."
- **Pause beat 2 (4 s countdown):**
  ```rust
  proof fn test_exists_by_odd() {
      assert(!is_even(5));
      assert(exists|i: int| #[trigger] is_even(i));
  }
  ```
  On screen: *The proof mentions `is_even(5)`. Does the exists verify?* Reveal: red, `assertion failed` under the `exists`. The candidate card for 5 flips to ✗; no other card. "The trigger found a candidate. The candidate is odd. It doesn't go looking for 6."
- **`choose`, one frame:** a blue-grey bag labelled `exists|i: int| f(i)` (from `requires`); `choose|i: int| f(i)` reaches in and pulls out a ghost token `i_witness`, tagged `f(i_witness)`; green. Then the bag is taken away: `choose` still returns a token, but its tag is blank; the grey note appears first, `recommendation not met: cannot prove that there exist values that satisfy the condition of the choose expression`, then red `assertion failed` under `f(i_witness)`. "`choose` names a witness, if there is one. If there isn't, you get some value, with no promises." Two small captions: *the same `choose` always gives the same value* (`x == y` green) and *choose several at once: `let (x, y) = choose|i: int, j: int| less_than(i, j);`*.

**Terms introduced:** `exists`, witness, `choose`, Hilbert choice (named only), `uninterp` (restated in one word).

---

### 3.9 Proving `forall`, using `exists` *[pp. 113–116]*

**What the source covers:**
- *Using* a `forall` and *proving* an `exists` rely on triggers. The other two cases, *proving* a `forall` and *using* an `exists`, don't: the solver can treat the variable as a fresh unknown (as if it were a parameter), and they usually just work. A table:

  |        | proving                                 | using                                |
  |--------|-----------------------------------------|--------------------------------------|
  | forall | usually just works; otherwise assert-by | triggers                             |
  | exists | triggers                                | usually just works; otherwise choose |
- `prove_forall` (`ensures forall|i, j| is_distinct(i, j) ==> is_distinct(j, i)`, trigger on a `dummy` function that appears nowhere) and `use_exists` (`requires exists|i| x == i + 1 && is_distinct(i, 5)`, then `assert(x != 6)`) both verify with empty bodies; `hoisted_forall`/`hoisted_exists` show the same proofs with the variable as a parameter.
- When the proof of a `forall` needs a lemma (e.g. one proved by induction), the lemma needs the quantified `i`, which isn't in scope. **`assert forall|i: int| is_even(i) implies f(i) by { lemma_even_f(i); }`**: inside the block `i` is in scope and the left side is assumed; the block must prove the right side.
- When using an `exists` needs a lemma that takes the witness: `lemma_g_proves_f(i, choose|j: int| g(i, j));`.

**Check:**
- `34_prove_forall_use_exists.rs` (all four functions, with `uninterp spec fn dummy`): `5 verified, 0 errors`.
- The source leaves `f`, `g` and both lemma bodies as `{ ... }`. For the check (and the screen) they were made concrete:
  ```rust
  spec fn f(i: int) -> bool {
      is_even(i * i)
  }

  proof fn lemma_even_f(i: int)
      requires
          is_even(i),
      ensures
          f(i),
  {
      let k = i / 2;
      assert(i * i == 2 * (2 * k * k)) by (nonlinear_arith)
          requires i == 2 * k;
  }

  proof fn test_even_f()
      ensures
          forall|i: int| is_even(i) ==> f(i),
  {
      assert forall|i: int| is_even(i) implies f(i) by {
          lemma_even_f(i);
      }
  }
  ```
  On screen the lemma's body is shown as `{ … }`; the statement is what matters ("the square of an even number is even").
  - `40_even_f_nocall.rs` (empty body): `error: postcondition not satisfied`, `failed this postcondition` under the `forall`; `3 verified, 1 errors`.
  - `41_even_f_scope.rs` (`lemma_even_f(i);` in the body): `error[E0425]: cannot find value \`i\` in this scope`, caret under the `i`, labelled `not found in this scope`. It is a plain Rust error; rustc also suggests `f` as a "similar name", which is noise; cut it.
  - `42_even_f_assert_forall.rs`: `4 verified, 0 errors`. `42b` (the `assert forall … by` with an empty block): `assertion failed` under `f(i)`.
  - A first attempt at the lemma body, `assert(is_even(i * i)) by (nonlinear_arith) requires i % 2 == 0;`, hit `assert_nonlinear_by: resource limit (rlimit) exceeded`; the `k = i / 2` version above is quick. Production note only.
- For the `choose` case, `g(i, j) = (i == j * j)`, `f(i) = (i >= 0)`, lemma body `assert(j * j >= 0) by (nonlinear_arith);`. `43_g_nocall.rs` (empty body): `postcondition not satisfied` under `f(i)`. `44_g_scope.rs` (`lemma_g_proves_f(i, j);`): `error[E0425]: cannot find value \`j\` in this scope`. `45_g_choose.rs`: `4 verified, 0 errors`.

**How it plays in the video:**
- **The 2×2 table** (one frame), built cell by cell. Two cells (*using forall*, *proving exists*) get a gold border: *needs a trigger*. The other two are plain: *usually just works*. For the plain ones, a quick picture: proving `forall|i| …` is like proving it for a parameter `i` you know nothing about (`prove_forall` beside `hoisted_forall`, both green); using a known `exists` is like being handed an `i` (`use_exists` beside `hoisted_exists`, both green). "When the solver is the one picking `i`, it needs a trigger. When it's handed an arbitrary `i`, it doesn't."
- **When "just works" doesn't:** `test_even_f` with its `ensures forall|i: int| is_even(i) ==> f(i)` and an empty body: red `postcondition not satisfied`. A lemma card beside it, `lemma_even_f(i)` *(the square of an even number is even)*. "We have the lemma. We just need an `i` to hand it." Type `lemma_even_f(i);` into the body: red `cannot find value \`i\` in this scope`. "There is no `i` out here. It lives inside the `forall`."
- **`assert forall … by`:** the block opens like a door in the `forall`: inside, `i` is a teal local and `is_even(i)` sits on the shelf as an assumption; the lemma call drops `f(i)`; the door closes and the whole `forall` comes out as a fact: green. Caption: *`assert forall|x| A implies B by { … }`: inside, x is yours and A is assumed; prove B.*
- **The mirror case, one beat:** `requires exists|j: int| g(i, j)`, a lemma that needs `j`. `lemma_g_proves_f(i, choose|j: int| g(i, j));`: `choose` reaches into the `exists` bag, hands the token to the lemma; green. "To prove a `forall`, step inside it. To use an `exists`, take its witness out."

**Terms introduced:** proving vs using a quantifier, `assert forall … implies … by`, `choose` as the way to use an `exists` in a lemma call.

---

### 3.10 Putting it together: binary search *[pp. 117–121]*

**What the source covers:**
- `binary_search(v: &Vec<u64>, k: u64) -> (r: usize)`:
  ```rust
  fn binary_search(v: &Vec<u64>, k: u64) -> (r: usize)
      requires
          forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],
          exists|i: int| 0 <= i < v.len() && k == v[i],
      ensures
          r < v.len(),
          k == v[r as int],
  {
      let mut i1: usize = 0;
      let mut i2: usize = v.len() - 1;
      while i1 != i2
          invariant
              i2 < v.len(),
              exists|i: int| i1 <= i <= i2 && k == v[i],
              forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],
          decreases i2 - i1,
      {
          let ix = i1 + (i2 - i1) / 2;
          if v[ix] < k {
              i1 = ix + 1;
          } else {
              i2 = ix;
          }
      }
      i1
  }
  ```
  The `exists` in `requires` says `k` is in the vector; the `exists` invariant says it is between `i1` and `i2`. At the exit `i1 == i2`, so the witness is `i1`.
- `main` pushes `0, 10, 20, 30, 40` and needs `assert(v[3] == 30);` before `binary_search(&v, 30)`: the inferred trigger for the `exists` is `v[i]`, and the assert supplies the term `v[3]`.
- **Keeping the invariant, case `v[ix] < k`:** the old invariant gives a witness `i_witness` with `k == v[i_witness]`. The new goal is `exists|i| ix + 1 <= i <= i2 && k == v[i]`; its trigger `v[i]` finds candidates `v[i_witness]` and `v[ix]`; `ix` is a dead end (`ix + 1 <= ix`). For `i_witness` the solver needs `ix < i_witness`: the `forall` with trigger `v[i], v[j]` matches the same two terms in four ways; the instance `0 <= i_witness <= ix < v.len() ==> v[i_witness] <= v[ix]` would give `k <= v[ix]`, contradicting `v[ix] < k`, so `i_witness <= ix` is false. All automatic.
- **Helping the automation:** with sortedness as `forall|i: int| 0 <= i < v.len() - 1 ==> #[trigger] v[i] <= v[i + 1]`, the loop hits a matching loop and the resource limit; and even without the loop, the one-variable form can't relate `v[i_witness]` and `v[ix]`, which may be far apart, without a proof by induction. Better to fix the definitions than to pile on manual proof: "if your car breaks down, it's usually better to fix the car than to push it."

**Check:**
- `20_binary_search.rs` (function + `main` as printed): `3 verified, 0 errors`, no trigger notes. `20b` with `--triggers` confirms: `v[i], v[j]` for both sortedness `forall`s and `v[i]` for both `exists`.
- `21_bs_main_notrigger.rs` (`main` without `assert(v[3] == 30)`): `error: precondition not satisfied`, `failed precondition` under `exists|i: int| 0 <= i < v.len() && k == v[i]`, call `binary_search(&v, 30)` underlined; `2 verified, 1 errors`. **Pause beat 3 answer: fails.** (The later `assert(r == 3)` is not reported.)
- `22_bs_adjacent.rs` (the `v[i] <= v[i + 1]` form in both places): `error: while loop: resource limit (rlimit) exceeded; consider rerunning with \`--profile\` for more details`; `2 verified, 1 errors`. The caret is under `while i1 != i2` only, not the whole loop as in the source, and the wording is lower-case "resource limit" with `--profile` in backticks. Use the real text.
- `23_bs_noforall_inv.rs` (sortedness dropped from the invariant, kept in `requires`): `invariant not satisfied at end of loop body` under the `exists` invariant. Loop isolation, as for any loop; worth one caption: the `forall` is in the invariant because the loop needs it.

**How it plays in the video:**
- **The contract** (one frame): the code with `binary_search`'s card. The sortedness line gets a pair stamp `v[i], v[j]` in gold; the `exists` line a single stamp `v[i]`. A sorted row of cells, `k` marked somewhere in it. "Sorted, stated with two indices. And `k` is in there somewhere: that's an `exists`, and its witness is wherever `k` lives."
- **The loop** (one frame): the row with two pointers `i1` and `i2` closing in; the region between them shaded; a hidden gold dot under the cell holding `k` (`i_witness`) that always stays inside the shaded region. "The invariant: the witness is still between `i1` and `i2`. When they meet, the witness has nowhere to hide." `ensures` slot fills, green.
- **Pause beat 3 (4 s countdown):** `main` with the five pushes and the call, the `assert(v[3] == 30)` line greyed out (removed). The `exists` stamp `v[i]` in the callee's card glows. On screen: *Without the assert, does the call verify?* Reveal: red, `precondition not satisfied` with the `exists` marked `failed precondition`. The stamp sweeps `main`: `push(30)` is not shaped like `v[ ? ]`; nothing lights. Put the line back: `v[3]` lights, candidate 3 ✓, green. "The line does nothing when the program runs. For the proof, it's the witness."
- **One lap, with gold** (one frame, the heart of the video): case `v[ix] < k`. Two gold terms in view: `v[ix]` (from the `if`) and `v[i_witness]` (from the old invariant). The new `exists` stamp tries both: `ix` greys out (`ix + 1 <= ix`). For `i_witness`, the sortedness pair stamp drops on the same two terms, printing four cards; one lights: `i_witness <= ix ==> v[i_witness] <= v[ix]`, i.e. `k <= v[ix]`, which clashes with `v[ix] < k` (a red spark), so `ix < i_witness`; the gold dot is still inside the new shaded region; green. "Two terms, two stamps, and the solver does every step by itself. Your job was choosing statements whose triggers meet the terms the code already has."
- **Push or fix** (one frame): the sortedness lines swapped for `v[i] <= v[i + 1]`. Domino animation from §3.7 in miniature; amber then red: `while loop: resource limit (rlimit) exceeded`. Then the reason it can't work even without the loop: `v[i_witness]` and `v[ix]` far apart on the row, joined only by a chain of one-step links. "The search jumps; this definition only steps." A small car icon: "When the automation fails, check the definitions before you start pushing the proof by hand."

**Terms introduced:** witness carried by an invariant, case split (named only), "fix the definitions, not the proof".

---

### 3.11 `broadcast`: a lemma that's always on *[pp. 122–123]*

**What the source covers:**
- A lemma's fact is normally available only where it's called: `seq_contains_orig_elems_after_push(s, v, x)` (requires `s.contains(x)`, ensures `s.push(v).contains(x)`) must be called before `assert(t.contains(x))` succeeds.
- `broadcast proof fn` turns the lemma into an ambient quantified fact, `forall|s, v, x| s.contains(x) ==> s.push(v).contains(x)`, which needs a trigger: `ensures #[trigger] s.push(v).contains(x)`. `broadcast use name;` brings it into scope for a proof or a whole module. Every ambient fact slows the solver, so use it with care.
- `vstd` has broadcast lemmas and **broadcast groups** (several lemmas under one name), e.g. `broadcast use vstd::seq_lib::group_seq_properties;` proves the example. `-V axiom-usage-info` lists which broadcast lemmas a function may have used.

**Check:**
- The source shows the lemma body as `...`; the check gives it a real body (`choose` the index of `x`, then `assert(s.push(v)[i] == x)`), and the source's `assume(s.contains(x))` was written as `requires s.contains(x)`.
- `50_push_nocall.rs`: `assertion failed` under `t.contains(x)`. `51_push_call.rs`: `3 verified, 0 errors`.
- `52_push_broadcast_notrigger.rs` (`broadcast` with no `#[trigger]`): verifies with `warning: broadcast functions should have explicit \`#[trigger]\` or \`#![trigger ...]\``, caret under the whole signature, and `= help: to suppress this warning, use \`#[verifier::allow(broadcast_without_trigger)]\` on the surrounding function, datatype, or module or \`#![verifier::allow(broadcast_without_trigger)]\` in the module or crate`. (The source says Verus "will typically ask you" for a trigger; this is the request, as printed.)
- `53_push_broadcast.rs` (`#[trigger] s.push(v).contains(x)`): with `broadcast use` inside `example`, verifies without a call; the same assert in a function *without* `broadcast use` fails (`assertion failed`). So `broadcast use` is what switches it on.
- `54_push_group.rs` (`broadcast use vstd::seq_lib::group_seq_properties;` only): `2 verified, 0 errors`.

**How it plays in the video:**
- One frame, three steps left to right. (1) The lemma as an ordinary card: `example` calls it; its fact drops onto the shelf; green. Delete the call: red. (2) The word `broadcast` is added to the signature and the card turns into a gold-stamped `forall` that floats above the shelf; the `#[trigger]` lands on `s.push(v).contains(x)` (a grey ghost of the trigger warning flickers first, then clears). (3) `broadcast use seq_contains_orig_elems_after_push;` switches it on: in `example`, the term `t.contains(x)` (with `t = s.push(v)`) lights gold, the stamp fires by itself; green. "A broadcast lemma is a `forall` you switch on. Every term that matches its trigger gets the fact for free, which is also why each one costs the solver a little."
- One strip below: *`vstd` ships these in groups: `broadcast use vstd::seq_lib::group_seq_properties;`* — green on the same example.

**Terms introduced:** `broadcast proof fn`, `broadcast use`, ambient fact, broadcast group.

---

### 3.12 Outro

**How it plays in the video:**
- Recap as four short lines, each with a gold chip, built up over the binary-search row with its two gold terms:
  1. *A `forall` is used only where a trigger matches:* the solver makes instances for terms in your proof that have the trigger's shape, and no others.
  2. *Choose triggers on purpose:* every variable covered, no `==` or `<`; one pattern with several parts means all must match, several patterns mean any may.
  3. *Watch for matching loops:* a trigger whose instances make new matches never stops; quantify over `i` and `j`, not `i` and `i + 1`.
  4. *`exists` needs a witness:* mention one to prove it, `choose` one to use it; `assert forall … by` to prove a `forall` with a lemma.
- One-line tease, over the `rlimit exceeded` stamp from §3.10: "When the solver runs out of budget, there are tools for seeing what it was doing all that time."
- End card: *Verified Rust · video 3 of 9*.

**Terms introduced:** none.

---

**Cut, and why:** the `-V axiom-usage-info` flag and its sample output (a production detail of large projects); `--verify-only-module`/`--verify-function`; the `seq_update_different` trigger discussion beyond its inclusion in the §3.6 check (one more example of "Verus picks one trigger" adds nothing to the AND/OR frame); the `===`/`!==` operators (not used elsewhere in the video); the full text derivation of `ix < i_witness` (shown as one animated lap instead of eight code blocks); the `v[ix] >= k` case of the loop (symmetric); `use_exists`/`prove_forall`'s `dummy` trigger detail beyond one caption; the source's mention of closures in its introduction (nothing about them in these pages); the long tail of the auto-trigger note (four ways to silence it), cut to "…". These are flags, variants or repetitions of a point already made; the time goes to the gold-term pictures that carry the one idea (what the solver sees), and to the three failures that teach it best: the cold-open `% 2`, the odd candidate, and the missing witness in `main`.

**Frame plan:**
- 3.1 Cold open — 2
- 3.2 What to carry in — 1
- 3.3 forall and exists: infinitely many facts — 2
- 3.4 Triggers: how a `forall` gets used — 4 (pause beat 1)
- 3.5 Valid triggers and good triggers — 2
- 3.6 Two variables, one trigger, several triggers — 3
- 3.7 Matching loops — 3
- 3.8 `exists` and `choose` — 4 (pause beat 2)
- 3.9 Proving `forall`, using `exists` — 3
- 3.10 Putting it together: binary search — 5 (pause beat 3)
- 3.11 `broadcast`: a lemma that's always on — 2
- 3.12 Outro — 1
- **Total: 32 frames, ≈ 20 min**

---

## Part 4. Developing proofs and working with the SMT solver *[pp. 124–197]*

**Video:** "True but Unproved" — video 4 of 9 · ≈ 21 min · ≈ 35 frames · pause beats: 3 (§4.6 which function turns red when a lemma is called but not yet proved; §4.8 a `by (nonlinear_arith)` assert without its own `requires`; §4.10 an ordinary assert right after a `by (compute)`)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part4/` (79 small files, each with its `.out`) with Verus 0.2026.12.05.6b7d896. The output conventions of Parts 1–3 hold: no `note: verifying root module`, and `error: aborting due to N previous error(s)` after the results line. On screen, show only the error line, the caret line(s), any `failed …` / `at …` label line, and the results line. Two new shapes of message appear here: a failing `by (bit_vector)` assert prints ``error: `bit_vector` assertion not satisfied`` with the caret under the word `assert` only; and a failing proof by computation (``exceeded maximum recursion depth``, ``timed out``) stops before the solver and prints no results line. The source's sample outputs use an old results format (`verification results:: verified: 1 errors: 0`); this version prints `verification results:: 2 verified, 0 errors`. Use the real one.

**The spine.** One situation, met again and again: *a fact you know is true, and Verus won't accept it.* The video opens on three such facts (a product, a bitwise `&`, a power of 2) and closes on the checklist of what to try. In between it goes the way a real proof session goes. First, **find the gap**: ask the solver questions with `assert` and `assume`, moving an `assume` down until it pins the missing fact (`lemma_len_intersect`, where the gap is twice an equality of sets), then build loop invariants one at a time and state a lemma before proving it (Fibonacci), and use the same `assume` test to see whether two errors share one cause (an account balance). Second, **hand over what's missing**: the default solver leaves out multiplication of variables, bitwise operations and long unfoldings on purpose, and Verus has a specialist mode for each (`nonlinear_arith`, `bit_vector`, `compute`), all with one shared rule: a specialist query sees only what you hand it. Third, **when the solver is slow**: measure, profile the quantifiers, and show the solver less (`opaque`/`reveal`, `assert … by`, `calc!`, a fresh solver, smaller lemmas). Fibonacci runs through the whole video as the recurring example: invariants, the monotonic lemma, `CheckedU64`, and `fib(93)` computed exactly. One frame on using an LLM, stated plainly, before the outro.

### 4.1 Cold open

**What the source covers:**
- The section's premise (stated at the head of its "SMT solving and automation" page): sometimes an assertion fails even though it's true. The default solver mode intentionally leaves out nonlinear arithmetic and bitwise reasoning, and unfolds recursive definitions only once.
- Three representatives, one from each of the specialist-mode pages:
  ```rust
  spec fn pow(base: nat, exp: nat) -> nat
      decreases exp,
  {
      if exp == 0 { 1 } else { base * pow(base, (exp - 1) as nat) }
  }

  proof fn fact1(x: int, y: int, z: int) {
      assert(x * (y + z) == x * y + x * z);
  }

  proof fn fact2(a: u32, b: u32) {
      assert(a & b == b & a);
  }

  proof fn fact3() {
      assert(pow(2, 8) == 256);
  }
  ```

**Check:**
- `01_cold_three.rs`: three `error: assertion failed`, one under each asserted expression; `2 verified, 3 errors` (`pow` and `main` verify).
- `01b_cold_three_fixed.rs` (the same three with `by (nonlinear_arith)`, `by (bit_vector)` and `by (compute)` appended): `5 verified, 0 errors`.
- With all three asserts in one function, Verus prints a `not all errors may have been reported` note and only two errors; so on screen they are three separate functions.

**How it plays in the video:**
- Three cards side by side, each a one-line teal `assert` on a dark panel, with a hand-written "obviously" beside it: *x(y + z) = xy + xz* (school algebra), *a AND b = b AND a* (a truth table, four rows), *2⁸ = 256* (eight 2s multiplied). "Three facts. All true. You could check each one on paper in a few seconds."
- The Z3 machine takes each card in turn; three red stamps, `assertion failed`. "Verus rejects all three."
- One by one, each card grows a suffix: `by (nonlinear_arith)`, `by (bit_vector)`, `by (compute)`. Green, green, green. "Each one was missing something different, and each has its own tool."
- Beat: "This video is about what to do when a true fact won't go through: how to find out what the solver is missing, how to hand it over, and what to do when the solver is just slow." Title card: **True but Unproved** · Verified Rust · video 4 of 9.

**Terms introduced:** specialist prover mode (named only).

---

### 4.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- Every snippet on this frame comes from files that verify here: the contract card and the `invariant` block from `26c_fib_lemma_onecall.rs`, the `assert … by` from `19_lli_clean.rs`, `pow` from `01b_cold_three_fixed.rs`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts:* the contract card, `requires` on top ("what callers must promise"), `ensures` below ("what the function promises"). "A caller sees the card, never the body. A lemma is a proof function whose `ensures` is a fact you can call up."
  2. *`assert` asks, `assume` tells:* teal `assert(P)` with the Z3 machine over it ("prove this here"); orange `assume(P)` with a padlock ("take this on trust"). "A finished proof has no `assume`."
  3. *Loops and recursion:* a loop's `invariant` drawn as a checkpoint flag on a circular track: *true on entry, after every lap, and at the exit*. A recursive definition needs `decreases`; `pow(2, 8)` unfolds once, into `2 * pow(2, 7)`, and stops: "By default, Verus unfolds a recursive definition one level."
  4. *Spec arithmetic is mathematics:* `int` and `nat` never overflow; exec arithmetic on `u64` must be proved not to.

**Terms introduced:** none new (contract, lemma, `assert`, `assume`, invariant, `decreases`, unfolding, `int`/`nat` restated).

---

### 4.3 Why a true fact fails *[pp. 149–150]*

**What the source covers:**
- Verus turns assertions and specifications into formulas, **verification conditions**, and Z3 checks them. Proving them is undecidable in general, so Verus is limited by what Z3 can prove.
- Reasons a proof fails: (1) the statement is wrong; (2) quantifiers, used only through triggers; (3) opaque and closed functions, whose bodies are hidden; (4) loops and recursive lemmas, which need an inductive invariant Z3 can't invent; (5) extensional equality of collections, which needs an explicit assertion; (6) library axioms that are incomplete or need induction; (7) slow proofs, cut off by the resource limit (rlimit). Verus's philosophy: improve solver performance rather than rely on a slow proof.
- From the closing checklist: `--expand-errors` gives more specific information about what is failing.

**Check:**
- **The statement is wrong** (a new example, built on the Fibonacci function of §4.6): `D0_fib_strict_wrong.rs`, the monotonic lemma made strict (`requires i < j, ensures fib(i) < fib(j)`): `error: postcondition not satisfied`, `failed this postcondition` under `fib(i) < fib(j)`; `2 verified, 1 errors`. It is false: `fib(1) == fib(2)` (`D1_fib_counterexample.rs` proves that by computation; check only, not on screen).
- **`--expand-errors`** (`C3_expand_errors.rs`, a spec fn `in_order(a, b, c)` defined as `&&& a <= b &&& b <= c`, and `assert(in_order(0, x, 5))` with `requires 0 <= x <= 10`), exactly:
  ```
  error: assertion failed
     |     assert(in_order(0, x, 5));
     |            ^^^^^^^^^^^^^^^^^ assertion failed

  note: diagnostics via expansion
     |     &&& b <= c
     |         ^^^^^^

  in_order(0, x, 5)
  |   0 <= x ✔
  |   x <= 5 ✘
  +---
  ```
  (On a single comparison, such as `lemma_len_intersect`'s postcondition, the expansion adds nothing; use a conjunction on screen.)

**How it plays in the video:**
- **First suspect: the statement.** A teal lemma `fib(i) < fib(j)` for `i < j`; red `postcondition not satisfied`. Beside it, the Fibonacci numbers 0, 1, 1, 2, 3, 5, 8 on a strip, the two 1s circled. "Before you blame the solver, check the claim. The first two Fibonacci numbers after zero are equal, so 'strictly increasing' is false, and Verus is right." Then the `--expand-errors` box: the assert splits into its two parts, one ✔ and one ✘. "When a claim has parts, `--expand-errors` tells you which part failed."
- **The map of the video** (one frame): seven tiles arranged around the Z3 machine, each with an icon: *wrong statement* (crossed-out claim), *quantifiers* (gold stamp), *hidden definitions* (frosted glass), *induction: loops and recursion* (dominoes), *equal collections* (a zipper), *arithmetic the default mode leaves out* (`x * y`, `&`, `pow`), *too slow* (the amber "?" with a gauge). Caption: *no solver can decide every formula; Z3 is good, not complete.* "Each failure has a different cause, and a different fix. Most of the time the solver isn't wrong. It's missing one fact you can hand it." The tiles stay on a strip at the bottom of later frames; the current one lights.

**Terms introduced:** verification condition, undecidable (restated), `--expand-errors`.

---

### 4.4 Asking questions with assert and assume *[pp. 124–135]*

**What the source covers:**
- A worked session on a lemma about sets: the intersection of `s1` with any `s2` has no more elements than `s1`. The outline is an induction on `s1.len()`, removing one element `a = s1.choose()` each step:
  ```rust
  pub proof fn lemma_len_intersect<A>(s1: Set<A>, s2: Set<A>)
      ensures
          s1.intersect(s2).len() <= s1.len(),
      decreases s1.len(),
  {
      if s1.is_empty() {
      } else {
          let a = s1.choose();
          lemma_len_intersect(s1.remove(a), s2);
      }
  }
  ```
  It fails. Two questions: why, and if the postcondition held, would the rest go through?
- **The method:** `assume` the postcondition at the end (verifies: so it's the only problem); copy the `assume` into each branch; turn one into an `assert` at a time; when an `assert` fails, `assume` a simpler fact that would imply it and `assert` the old goal under it, walking back step by step until the missing fact is small and obvious.
- **Empty branch:** `assert(s1.len() == 0)` succeeds; what's needed is `s1.intersect(s2).len() <= 0`, i.e. `== 0`, i.e. `s1.intersect(s2) == Set::empty()`. The solver doesn't prove equalities between collections on its own; `assert(s1.intersect(s2) =~= Set::<A>::empty())` does it.
- **Other branch:** write out what the recursive call gives (`s1.remove(a).intersect(s2).len() <= s1.remove(a).len()`), set it beside what's wanted, and make them look alike: `s1.remove(a).len() == s1.len() - 1`; the remaining gap is `s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1`. The same inequality with `s1.intersect(s2).remove(a)` (operations swapped) succeeds; with `s1.remove(a).intersect(s2)` it fails. So the missing fact is that the two are equal, and again `=~=` proves it.
- All `assume`s gone means the proof is done; a no-cheating mode enforces that none remain. Then clean up: keep enough `assert`s to explain the proof, wrap them in `assert … by`, and add comments.

**Check:**
- `10_lli_outline.rs`: `error: postcondition not satisfied`, `failed this postcondition` under `s1.intersect(s2).len() <= s1.len()`, `at the end of the function body` under the `if`; `1 verified, 1 errors`.
- `11_lli_assume_end.rs` (`assume` of the postcondition after the `if`): `2 verified, 0 errors`.
- `12_lli_assert_empty.rs` (empty branch `assert`, other branch `assume`): `assertion failed` under the empty-branch assert.
- `13_lli_empty_narrow.rs` (`assert(s1.len() == 0)`, `assume(s1.intersect(s2) == Set::<A>::empty())`, then the two asserts it implies): verifies. `14_lli_empty_ext.rs` (`assume` replaced by `assert(… =~= Set::<A>::empty())`): verifies.
- `15_lli_else_assert.rs`: `assertion failed` under the other branch's assert.
- `16_lli_know_want.rs` (the call's fact restated, `s1.remove(a).len() == s1.len() - 1`, `… + 1 <= s1.len()`, and the remaining `assume`): verifies.
- `17_lli_two_orders.rs`: the `s1.intersect(s2).remove(a)` line verifies and the `s1.remove(a).intersect(s2)` line fails: `assertion failed` under `s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1`. Exactly as the source says.
- `18_lli_done.rs` (with `assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2))`): `2 verified, 0 errors`. `19_lli_clean.rs` (the cleaned-up version, two `assert … by` blocks): `2 verified, 0 errors`.
- **Outdated in the source:** its "finished proof" adds `requires s1.finite()`. Here that line (`18b_lli_done_finite.rs`) gives `warning: use of deprecated method \`vstd::set::Set::<A>::finite\`: Every Set is always finite, so this is always true.` Leave it out; the cleaned-up version already does. The source's `lemma_len_intersect::<A>(…)` turbofish isn't needed; the screen code omits it.

**How it plays in the video:**
- **The lemma** (one frame): two set clouds `s1` and `s2` overlapping; the overlap shaded. "The overlap can't be bigger than s1." The teal lemma beside it; the induction drawn as `s1` losing one element `a` per step, like dominoes. Red `postcondition not satisfied`. "True, and Verus says no. Here's how you find out what it's missing: by asking it questions."
- **Is that the only problem?** An orange `assume` of the postcondition types in at the bottom: green. "`assume` lets you ask *what if*. If this one fact held, everything else would go through." Then the `assume` splits into two copies, one in each branch (green), and the first turns teal (`assert`): red. Caption: *assume = a question to the solver, not an answer.*
- **Walking the assume upward** (one frame, the empty branch): a vertical ladder of facts, the goal at the bottom. Each rung appears as an orange `assume` with the old goal now a teal `assert` below it: `len() <= 0` → `len() == 0` → `s1.intersect(s2) == Set::empty()`. Every rung green. "Each step trades the goal for something simpler that would imply it. Now the missing fact is plain: the overlap with an empty set is empty." The top orange rung becomes `assert(s1.intersect(s2) =~= Set::<A>::empty())`; a zipper runs along the two clouds element by element: green. Caption: *`=~=`: compare element by element. The solver won't compare two differently built collections unless you ask.*
- **What I know vs what I want** (one frame, the other branch): two lines aligned with gaps, exactly as the source lays them out:
  ```
  s1.remove(a).intersect(s2).len() <= s1.remove(a).len()   // WE KNOW THIS
  s1          .intersect(s2).len() <= s1          .len()   // WE WANT THIS
  ```
  `s1.remove(a).len()` rewrites to `s1.len() - 1` (green). What's left: two expressions that differ only in order, `s1.intersect(s2).remove(a)` and `s1.remove(a).intersect(s2)`, each in an assert: one green, one red. "Same set, built two ways. The solver only knows the first one's size." Picture: remove-then-intersect and intersect-then-remove as two paths to the same cloud.
- **Finished and cleaned** (one frame): the `=~=` line goes in; every orange line is gone; green. A grey strip: *a finished proof has no `assume`; `verus --no-cheating` rejects any that are left* (with the real message from §4.13). Then the cleanup: the dozen scaffolding asserts collapse into the two-block version of `19_lli_clean.rs`, with its two comments. "Keep enough to explain the proof to the next reader. Delete the rest."

**Terms introduced:** proof by questioning (assert to ask "is this known?", assume to ask "would this be enough?"), walking the assume, `=~=` (extensional equality), `Set`, `intersect`, `remove`, `choose`, `--no-cheating` (named).

---

### 4.5 Equal elements, equal values *[pp. 165–167]*

**What the source covers:**
- `=~=` proves two collections equal by proving they contain equal elements. Inside `assert`, `ensures` and `invariant`, Verus promotes `==` to `=~=` automatically; writing `=~=` explicitly documents where it's the key step (`auto_ext_equal` attributes change the promotion).
- A struct with `Seq` and `Set` fields: `assert(f1 == f2)` fails until `=~=` has been used on each field. `#[verifier::ext_equal]` on the struct lets `f1 =~= f2` do all fields at once; it doesn't change what `==` means.
- `=~=` applies extensionality only at the top level; `=~~=` ("deep") goes into nested collections, `spec_fn`s and datatypes.

**Check:**
- `80_ext_struct.rs`: `assert(f1 == f2)` alone: `assertion failed` under `f1 == f2`; after `f1.a =~= f2.a` and `f1.b =~= f2.b`: verifies.
- `81_ext_attr.rs` (`#[verifier::ext_equal]`, `assert(f1 =~= f2)`; the nested `s2 =~~= s3` and `s4 =~~= s5`; closures `|i| i + 1 =~= |i| 1 + i`): `4 verified, 0 errors`.
- `83_ext_noattr.rs` (`f1 =~= f2` without the attribute): `assertion failed` (no message about the missing attribute). `82_ext_nested_fail.rs` (`s2 =~= s3` on `Seq<Set<int>>`): `assertion failed`.

**How it plays in the video:**
- One frame. A `Foo` box with two compartments, a `Seq` row and a `Set` cloud; `f1` built in one go, `f2` built with `.push(3)` and `.insert(4)`. `assert(f1 == f2)`: red. Zip each compartment (`f1.a =~= f2.a`, `f1.b =~= f2.b`): green. Then the attribute `#[verifier::ext_equal]` appears on the struct and one zipper does both: `assert(f1 =~= f2)` green. "Your own types can opt in to element-by-element comparison." One strip below: a sequence of sets, `=~=` zips the outer row only (red), `=~~=` zips all the way down (green). Caption: *inside `assert`, `ensures` and `invariant`, `==` on collections already means `=~=`.*

**Terms introduced:** `#[verifier::ext_equal]`, `=~~=` (deep extensional equality), auto-promotion of `==`.

---

### 4.6 Devising loop invariants *[pp. 136–144]*

**What the source covers:**
- **Fibonacci.** Spec `fib(n)` (0, 1, then the sum of the previous two) and an iterative `fib_impl(n: u64) -> u64` with `requires fib(n as nat) <= u64::MAX`, `ensures result == fib(n as nat)`; the loop keeps `prev` and `cur` and does `new_cur = cur + prev`.
- Building the invariant one fact at a time:
  - no invariant: the postcondition fails (after the loop Verus knows only `!(i < n)`) and `cur + prev` may overflow;
  - `cur == fib(i as nat)`: still not enough: Verus doesn't know `i == n` at the exit;
  - `1 <= i <= n` (in the code, `0 < i <= n`; `<=` because the last lap ends at `i == n`): postcondition fixed;
  - for the overflow: repeat `fib(n as nat) <= u64::MAX` as an invariant (loops don't see the function's `requires`) and add `prev == fib((i - 1) as nat)`. Still overflow: `fib(n)` fits, but nothing says `fib(i)` does.
- **State the lemma before proving it:** `lemma_fib_is_monotonic(i, j)` (`requires i <= j`, `ensures fib(i) <= fib(j)`) with an empty body, called in a `proof { }` block after `i = i + 1`. With the call, `fib_impl` verifies. Then prove the lemma: a skeleton of cases (`j < 2`, `i == j`, `i == j - 1`, else) with `assume(false)` in the hard case shows the other cases need no help; the hard case gets recursive calls and `decreases j - i`.
- **Account balance:** `non_negative(operations: &[i64]) -> bool`, true iff no prefix sum is negative (spec `always_non_negative`, via a recursive `sum`). An `i128` running sum `s`. Invariants: `i64::MIN <= s <= i64::MAX * i` (no overflow), `s == sum(operations@.take(i))`, and every prefix up to `i` non-negative. Two errors remain; assuming `s == sum(operations@.take(i + 1))` right after the addition removes *both*, so they have one cause. The fix is an equality of sequences: `operations@[..i] =~= operations@.take(i + 1).drop_last()`.

**Check:**
- **Correction:** the source's first `fib_impl` (no invariant, no `decreases`) doesn't give the two errors it shows. Here (`20_fib_noinv.rs`) it gives `error: loop must have a \`decreases\` clause` under `while i < n`, with `= help: to disable this check, use \`#[verifier::exec_allows_no_decreases_clause]\` on the function`, and stops. With `decreases n - i` added (`20b_fib_noinv_dec.rs`) the source's two errors appear: `postcondition not satisfied` under `result == fib(n as nat)` (`at the end of the function body` at `cur`) and `possible arithmetic underflow/overflow` under `cur + prev`; `2 verified, 2 errors`. On screen, every version carries `decreases n - i`.
- `21_fib_cur.rs` (`cur == fib(i as nat)` only): `postcondition not satisfied`, `invariant not satisfied at end of loop body` under `cur == fib(i as nat)`, and the overflow, behind a `not all errors may have been reported` note.
- `22_fib_i.rs` (+ `1 <= i <= n`): postcondition error gone; `invariant not satisfied at end of loop body` under `cur == fib(i as nat)` and the overflow remain. Matches the source's "a new error".
- `23_fib_prev.rs` (all four invariants, no lemma): only `possible arithmetic underflow/overflow` under `cur + prev`; `3 verified, 1 errors`.
- `24_fib_lemma_empty.rs` (lemma with empty body, called in the loop): **only the lemma fails**: `error: postcondition not satisfied`, `failed this postcondition` under `fib(i) <= fib(j)`, `at the end of the function body` under the lemma's signature; `fib_impl` verifies; `4 verified, 1 errors`. **Pause beat 1 answer: the lemma is red, `fib_impl` is green.**
- `25_fib_skeleton.rs` (cases + `assume(false)`): `5 verified, 0 errors`. `25b_fib_skeleton_noassume.rs` (empty last case): `postcondition not satisfied`.
- `26_fib_full.rs` (two recursive calls, `decreases j - i`): `5 verified, 0 errors`. `26b_fib_lemma_nodecreases.rs`: `recursive function must have a \`decreases\` clause`.
- **Simpler than the source:** one recursive call is enough. `26c_fib_lemma_onecall.rs` (only `lemma_fib_is_monotonic(i, (j - 1) as nat)`) and `26d` (only the `j - 2` call) both verify: `fib(j)` is `fib(j - 2) + fib(j - 1)`, so it is at least `fib(j - 1)`. On screen use the one-call `j - 1` version; it reads as "each number is at least the one before".
- Account balance: `30_acct_noinv.rs`: two `postcondition not satisfied` (`at this exit` under `return false;` and `at the end of the function body` under `true`; the source shows one) and the overflow under `s + operations[i] as i128`. `30b_acct_bound.rs` (the bound invariant only): the overflow is gone. `31_acct_inv.rs` (all three invariants): `postcondition not satisfied` `at this exit` under `return false;` and `invariant not satisfied at end of loop body` under `s == sum(operations@.take(i as int))`. `32_acct_assume.rs`: `4 verified, 0 errors` (both gone, as the source says). `33_acct_eq.rs` (`assert(operations@.take(i as int) == ops_i_plus_1.drop_last())`, plain `==`, auto-promoted) and `34_acct_full.rs` (the source's final version with `=~=`): both `4 verified, 0 errors`.

**How it plays in the video:**
- **The task** (one frame): lilac `fib` beside a strip 0, 1, 1, 2, 3, 5, 8, 13 …; blue `fib_impl` with its contract card and the loop, two cursors `prev` and `cur` walking along the strip. Red twice: `postcondition not satisfied` and `possible arithmetic underflow/overflow` under `cur + prev`. "A loop with no invariant is a black box: after it, Verus knows only that the condition is false."
- **One fact at a time** (one frame): the checkpoint flag from the refresher, invariants added as rows. `cur == fib(i as nat)` → still red (caption: *knows i >= n, not i == n*). `0 < i <= n` → the postcondition turns green. `fib(n as nat) <= u64::MAX` and `prev == fib((i - 1) as nat)` → only the overflow is left. Under it, a ceiling line at `u64::MAX` over the strip, `fib(n)` just under it, `fib(i)` far to the left. "We know the last one fits. Nothing says the ones before it do. That's a fact about `fib`, not about the loop."
- **Pause beat 1 (4 s countdown):** the teal `lemma_fib_is_monotonic` with an **empty body** `{ }` on the left; on the right, `fib_impl` with the `proof { lemma_fib_is_monotonic(i as nat, n as nat); }` line glowing. On screen: *The lemma has no proof yet. Run Verus: which function turns red?* Reveal: the lemma red, `postcondition not satisfied`; `fib_impl` green. "Callers see only the contract. So you can state the lemma you wish you had, check that it's enough, and prove it afterwards."
- **Proving it** (one frame): the lemma's body as four case boxes (`j < 2`, `i == j`, `i == j - 1`, else). The last holds an orange `assume(false)`: green. "Three of four cases need nothing. Now we know where the work is." The `assume(false)` is replaced by `lemma_fib_is_monotonic(i, (j - 1) as nat);` and `decreases j - i` is added; a domino thread from `j` back to `j - 1`; green. "Each Fibonacci number is the one before plus something that can't be negative." Whole program: green.
- **Two errors, one cause?** (one frame): `non_negative` with its account-balance strip (deposits up, withdrawals down, a running line that must stay above zero). Two red errors: one at `return false`, one at the `s == sum(…)` invariant. One orange line, `assume(s == sum(operations@.take((i + 1) as int)));`, types in after the addition: both errors vanish. "Assume the first, and the second goes away: they're one problem." The `assume` becomes the `=~=` line from the final version (a prefix one longer, minus its last element, is the old prefix): green. Caption: *the same tool, asking a different question: are these two errors the same error?*

**Terms introduced:** devising an invariant incrementally, stating a lemma before proving it, `assume(false)` as a placeholder for an unproved case, one-cause test.

---

### 4.7 Proving absence of overflow *[pp. 145–148]*

**What the source covers:**
- Verus proves that no exec arithmetic overflows. That prevents a common bug and keeps reasoning simple (no `% 2^32` everywhere), but every operation becomes a proof obligation.
- Ways to discharge it: bounds in `requires` (`x < 1000000, y < 1000000` makes `x + y` safe); a run-time check with `checked_add`/`checked_mul`, which return `Option` and have Verus specifications; and, for chains of operations, `vstd`'s `CheckedU8` … `CheckedU64`, which keep going after an overflow and track the true value in ghost state. With `CheckedU64`, `fib_checked` needs no monotonic lemma; `fib_checked_no_precondition` drops the `requires` and returns `None` exactly when `fib(n)` doesn't fit. Small cost: an `Option<u64>` instead of a `u64`.

**Check:**
- `40_overflow_sum.rs`: `compute_sum_fails`: `possible arithmetic underflow/overflow` under `x + y`; `compute_sum_limited` and `compute_sum_runtime_check` (`ensures match result { Some(z) => z == x + y, None => x + y > u64::MAX }`): verify; `3 verified, 1 errors`.
- `41_fib_checked.rs` (`use vstd::arithmetic::overflow::*;`, both checked versions, no lemma anywhere): `6 verified, 0 errors`.
- `41b_fib_checked_run.rs` (a `main` printing `fib_checked_no_precondition(93)` and `(94)` through an `external_body` printer) with `--compile`: verifies, and the binary prints `fib(93) = Some(12200160415121876738)` and `fib(94) = None`.

**How it plays in the video:**
- **Three ways out** (one frame), three blue cards: *bound the inputs* (`requires x < 1000000, y < 1000000`: green); *check at run time* (`x.checked_add(y)` returning `Option<u64>`, with the `match` in the `ensures`: `None` exactly when `x + y > u64::MAX`; green); and the original `x + y` with no help (red). "Either prove it can't overflow, or check it while running and say so in the contract."
- **CheckedU64** (one frame): `fib_checked` beside `fib_impl`; the `proof { lemma_fib_is_monotonic(…) }` lines fade out of the new one, `cur` and `prev` become `CheckedU64` with a ghost tag `cur@` showing the true value. Green. Then `fib_checked_no_precondition`: the `requires` line fades too. A terminal: `fib(93) = Some(12200160415121876738)`, `fib(94) = None`. "No precondition and no lemma: the type keeps the true value as ghost state and tells you at the end whether it fit." Caption: *costs an `Option` per number.*

**Terms introduced:** `checked_add`, `CheckedU64`, ghost value in a checked integer (`cur@`).

---

### 4.8 Nonlinear arithmetic *[pp. 151–159]*

**What the source covers:**
- Z3 is excellent at **linear** integer arithmetic: equalities, inequalities, `+`, `-`, and `*` or `/` by constants (`4 * x + 3 * y - z <= 20`). Verus intentionally switches off nonlinear reasoning (`x * y`, `x / y` with neither a constant) in the default mode, because it's unpredictable. The source lists four facts that are therefore out of reach: commutativity, associativity, distributivity, and `0 <= x <= y && 0 <= z <= w ==> x * z <= y * w`.
- Fixes: lemmas from `vstd::arithmetic` (`lemma_mul_is_commutative`, `lemma_mul_is_associative`, `lemma_mul_is_distributive_add`, `lemma_mul_upper_bound`, …), or a specialist mode.
- **`assert(…) by (nonlinear_arith)`**: a separate Z3 query with nonlinear heuristics on. It does **not** include the surrounding facts (`requires`, earlier assignments), only type ranges and what's supplied in its own `requires`. Verus proves that `requires` with the normal solver, the implication with the nonlinear one, and the asserted fact is then available to later asserts.
- **`proof fn … by (nonlinear_arith)`**: the lemma body is proved in nonlinear mode; callers check its `requires` with the normal solver.
- **`integer_ring`**: a decidable theory of rings, run by the external algebra system Singular; only `int` parameters, only equalities (including congruences `(a - b) % m == 0`), no inequalities, no division. Often used as a helper lemma for a `nonlinear_arith` lemma. Needs extra installation.

**Check:**
- **Correction:** `x * y == y * x` is *not* out of reach in this version. `01c_commutative.rs`: the commutativity assert verifies in the default mode; associativity, distributivity and the bound each fail with `assertion failed`; `2 verified, 3 errors`. On screen, use distributivity (as in the cold open), not commutativity, as the example of what fails.
- `01d_lemmas.rs` (`lemma_mul_is_associative`, `lemma_mul_is_distributive_add`, `lemma_mul_upper_bound` from `vstd::arithmetic::mul`): `4 verified, 0 errors`.
- `52_nl_plain.rs` (`requires x <= 8, y <= 8`, then plain `assert(x * y <= 100)`): `assertion failed`.
- `50_nl_bound.rs` (the source's `bound_check` with `requires x <= 10, y <= 10;` on the assert, then `assert(x * y <= 1000)`; and `bound_check2` as a `proof fn … by (nonlinear_arith)` ensuring `x * y <= 64`): `4 verified, 0 errors`.
- `51_nl_noreq.rs` (the same with the assert's own `requires` removed: `assert(x * y <= 100) by (nonlinear_arith);`): `error: assertion failed` under `x * y <= 100`; `2 verified, 1 errors`. **Pause beat 2 answer: fails.**
- `54_nl_lemma_call.rs`: `caller` (`requires a < 5, b < 5`, calls `bound_check2(a, b)`, asserts `a * b <= 64`): verifies. `caller_bad` (`requires a < 50`, calls `bound_check2(a, a)`): `precondition not satisfied`, `x <= 8` marked `failed precondition`.
- **Not runnable here:** `53_integer_ring.rs` (the source's `lemma_mod_after_mul`) gives `error: please cargo build with \`--features singular\` to use \`integer_ring\` attribute`: this build has no Singular support. So no `integer_ring` code goes on screen; it gets one spoken line and a caption only.

**How it plays in the video:**
- **Linear and not** (one frame): a sorting machine with two bins. Into *linear*: `4 * x + 3 * y - z <= 20`, `2 * pow(2, 8)`, `x + y < 256`. Into *nonlinear*: `x * y`, `x / y`, `x * (y + z)`. "Multiply a variable by a constant, and Z3 is superb. Multiply two variables together, and Verus turns that reasoning off, on purpose: it's slow and unpredictable." Three red asserts from `01c` (associativity, distributivity, the bound), one small green surprise line: `x * y == y * x` *(this one it does know)*. Fix 1, in a strip: `lemma_mul_is_distributive_add(x, a, b);` above the distributivity assert: green. "`vstd` has a shelf of proved facts about multiplication. Call the one you need."
- **The specialist, and its rule** (one frame): `bound_check` in teal. First the plain `assert(x * y <= 100)` (red, from `52`). Then the `by (nonlinear_arith) requires x <= 10, y <= 10;` version, drawn as a sealed side room off the main proof: the normal Z3 machine checks the room's `requires` from the function's `requires` (`x <= 8` gives `x <= 10`); inside the room a second machine, labelled *nonlinear*, proves `x * y <= 100`; the fact comes back out through a slot onto the shelf; `assert(x * y <= 1000)` green. "The specialist works in a room of its own. It sees only what you carry in through its `requires`."
- **Pause beat 2 (4 s countdown):**
  ```rust
  proof fn bound_check(x: u32, y: u32)
      requires
          x <= 8,
          y <= 8,
  {
      assert(x * y <= 100) by (nonlinear_arith);
      assert(x * y <= 1000);
  }
  ```
  On screen: *The function requires x <= 8 and y <= 8. Does the first assert verify?* Reveal: red, `assertion failed` under `x * y <= 100`. The side room is drawn empty: the function's `requires` stayed outside its door. "Nothing comes in that you don't bring. Without its own `requires`, all the room knows is that x and y are `u32`s, and two `u32`s can multiply to far more than 100."
- **A lemma in nonlinear mode** (one frame): `bound_check2` with `by (nonlinear_arith)` in its signature and an empty body; `caller` calls it: green. `caller_bad` with `a < 50`: red, `precondition not satisfied` with `x <= 8` marked. "Mark a whole lemma for the specialist; its callers stay with the normal solver." Caption for the last mode, no code: *`integer_ring`: equalities over `int`, including "divisible by m", decided by a separate algebra tool; no `<`, no division; needs an extra install.*

**Terms introduced:** linear / nonlinear arithmetic, `vstd::arithmetic` lemmas, `by (nonlinear_arith)`, the specialist's own `requires`, `proof fn … by (nonlinear_arith)`, `integer_ring` (named only).

---

### 4.9 Bit vectors *[pp. 160–164]*

**What the source covers:**
- In the default mode, `&`, `|`, `^`, `<<`, `>>` are uninterpreted: even `x & y == y & x` isn't known. `by (bit_vector)` (on an `assert` or a `proof fn`) switches to a bit-vector encoding: every integer becomes a fixed-width bit vector, solved by "bit blasting". Ideal for bitwise operations; decent for bounded `+ - * / %`; it can't handle unbounded `int`.
- Same rule as `nonlinear_arith`: no surrounding facts; `requires` on the assert imports them. On a `proof fn`, callers use the normal solver.
- Spec functions are inlined (`get_bit(val, index)`); overflow conditions can be stated (`(a & b) == 0 ==> (a | b) == (a + b) && (a + b) < 256`); truncation is natural (`a as u32 == a & 0xffff_ffff`, `a as u32 == a % 0x1_0000_0000`; `add(a, b) == (a + b) as u64`). `usize`/`isize` give two queries (32 and 64 bits) unless the platform is fixed. `&`, `|`, `^`, `>>` don't depend on width; `<<` does: `1u32 << y == 1u64 << y` is false.

**Check:**
- `61_bv_plain.rs` (default mode, `assert(b & 7 == b % 8)`): `assertion failed`. Cold open `fact2` (`a & b == b & a`): `assertion failed`.
- `60_bv_basic.rs` (`test_passes`, `test_success` with `requires x == y` on the assert, `de_morgan_auto`, `get_bit`/`test_get_bit`, the overflow check, both truncation identities, `add(a, b)`, the XOR width example in both modes): `18 verified, 0 errors`.
- `62_bv_fails_ctx.rs` (`test_fails`: function `requires x == y`, assert without its own `requires`): ``error: `bit_vector` assertion not satisfied``, caret under `assert` only; `2 verified, 1 errors`. The source just says "Fails"; this is the message.
- `63_bv_shift.rs`: `1u32 << y == 1u64 << y` gives `assertion failed` in the default mode and ``bit_vector` assertion not satisfied`` in bit-vector mode, as the source says ("FAILS in either mode because it's not true").
- The source's opaque-call example `test_overflow_check` uses an undefined `complex_f`; not checked, not shown.

**How it plays in the video:**
- **Numbers as rows of bits** (one frame): `b` drawn as 32 cells of 0s and 1s; `b & 7` masks the last three cells; `b % 8` is the remainder; they line up cell for cell. Default mode: red. `by (bit_vector)`: the Z3 machine swaps its label to *bit-vector* and the cells light: green. "To the normal solver, `&` is just a name. In bit-vector mode, every number is 32 little switches, and the solver can check them all." Then `test_fails`: the side room from §4.8 again, empty: ``bit_vector` assertion not satisfied``; with `requires x == y` carried in: green. Caption: *same rule as nonlinear: the specialist sees only what you hand it.*
- **What it's for** (one frame), three short green lines: truncation `a as u32 == a & 0xffff_ffff` (a 64-cell row cut to its low 32), an overflow test `(a & b) == 0 ==> (a | b) == (a + b) && (a + b) < 256` ("no shared bits, no carries"), and a helper spec fn `get_bit(128u32, 7)` (inlined). Then one red line in both modes: `1u32 << y == 1u64 << y`. A 32-cell row and a 64-cell row; shift a 1 left far enough and it falls off the 32-cell row but not the 64. "Not a solver weakness: it's false. Shifting left depends on the width; `&`, `|`, `^` and `>>` don't." Small grey caption: *`usize` is checked at both 32 and 64 bits unless you fix the platform.*

**Terms introduced:** uninterpreted operator, `by (bit_vector)`, bit blasting (named), truncation, width dependence.

---

### 4.10 Proof by computation *[pp. 178–181]*

**What the source covers:**
- Some facts should follow by just computing: `pow(2, 8) == 256`. But recursive definitions unfold once by default, and Z3 sometimes doesn't unfold enough or won't simplify nonlinear operations on constants.
- `assert(e) by (compute)` runs Verus's own interpreter on `e`. What's left after simplification is asserted to Z3, and the original `e` is *assumed*, so it can trigger other facts: after `assert(pow(2, 8) == 256) by (compute)`, a plain `assert(pow(2, 9) == 512)` succeeds by one unfolding. `by (compute_only)` fails unless the interpreter reduces `e` all the way to `true`, independent of Z3 heuristics.
- The interpreter takes **no context**: `let x = 2; assert(pow(2, x) == 4) by (compute_only);` fails (`x` is symbolic); the source says `by (compute)` or moving the `let` inside the assertion fixes it. Symbolic values work in some cases (`seq![a, b, c, d] =~= seq![a, b].add(seq![c, d])`). `all_spec` proves a property for every integer in a range. The time limit is the `--rlimit` value in seconds. `#[verifier::memoize]` caches results, needed for the naive Fibonacci. Expressions must be spec mode; deep recursion can overflow the stack.

**Check:**
- `70_compute_pow.rs` (the source's `concrete_pow`, assertions 1–3): `3 verified, 0 errors`.
- `71_compute_pow9_alone.rs` (`assert(pow(2, 9) == 512)` with nothing before it): `assertion failed`. **Pause beat 3 answer: verifies after the `by (compute)` line; fails without it.**
- **Correction:** `72a_compute_let_only.rs` (`let x = 2;` then `by (compute_only)`) fails, but not as a plain assertion failure: ``error: `assert_by_compute` exceeded maximum recursion depth``, caret under the recursive call `pow` inside `pow`'s own body, no results line (the interpreter, holding a symbolic `x`, unfolds forever). And the source's first remedy does **not** work here: `72b_compute_let_compute.rs` (`by (compute)`) gives the same error. Its second remedy does: `72c_compute_let_inside.rs` (`let` inside the asserted block) verifies, and so does `seq_example`; `4 verified, 0 errors`. On screen show only the move-the-`let`-inside fix.
- `73_compute_range.rs` (`use vstd::compute::RangeAll;`, `(25..100int).all_spec(|x: int| p(x as usize))`, then `assert(prop(u as int))`): verifies.
- `74c_compute_fib10_nomemo.rs`: `fib(10) == 55` by `compute_only`, no memoize: verifies. `74d_compute_fib30_nomemo.rs` (`fib(30) == 832040`): ``error: `assert_by_compute` timed out``, caret under `n == 1` in `fib`'s body. `74_compute_fib_memo.rs` (`#[verifier::memoize]` on `fib`; `fib(10) == 55` and `fib(93) == 12200160415121876738`): verifies in well under a second.

**How it plays in the video:**
- **Compute, don't search** (one frame): `pow(2, 8) == 256` from the cold open. Default: the unfold-once picture, `2 * pow(2, 7)` with a grey "?" box: red. `by (compute)`: a small calculator icon beside the Z3 machine runs the definition eight times down and back up to 256; `true`. Under it, what Z3 receives: `assert(true); assume(pow(2, 8) == 256);`. "Verus computes the answer itself, then hands the solver the finished fact."
- **Pause beat 3 (4 s countdown):**
  ```rust
  proof fn concrete_pow() {
      assert(pow(2, 8) == 256) by (compute);
      assert(pow(2, 9) == 512);
  }
  ```
  On screen: *The second assert has no `by`. Does it verify?* Reveal: green. One unfold, `pow(2, 9)` = `2 * pow(2, 8)`, and the fact from the first line fills the box: 2 × 256 = 512. Then the first line is deleted: red. "The computed fact stays on the shelf, and one ordinary unfolding is enough to use it."
- **Its limits, and memoize** (one frame): `by (compute_only)` labelled *no Z3 at all: stable, or it fails*. Then the context rule for the third time: `let x = 2;` outside the assert: red ``assert_by_compute` exceeded maximum recursion depth`` (the calculator spinning on a symbolic `x`); the `let` moved inside the braces: green. "The interpreter sees only the expression. Put what it needs inside it." Last, the naive `fib`: `fib(30)` by computation, ``timed out`` (a call tree that doubles at every level); add `#[verifier::memoize]`: the tree collapses into a single chain, and `fib(93) == 12200160415121876738` goes green instantly, the same number the `CheckedU64` program printed. Caption: *a whole range at once: `(25..100int).all_spec(…)` by `compute_only`.*

**Terms introduced:** proof by computation, `by (compute)`, `by (compute_only)`, interpreter, `#[verifier::memoize]`, `all_spec` (named).

---

### 4.11 When the solver is slow *[pp. 168–172]*

**What the source covers:**
- Slow verification usually has a cause; fix it as it appears, while it's one problem and not several, and keep the code–prove cycle short. `--time` (and `--time-expanded`, `--output-json`) break down where time goes and how many SMT resources (rlimit) were used: a very rough measure of how hard the solver worked.
- The resource limit is counted in solver work, not seconds, so it doesn't depend on the machine. Raising it (`#[verifier::rlimit(N)]`) is on the closing checklist for proofs that really are just big.
- **Quantifier profiling:** too-eager quantifiers flood the solver. `--profile` (best with `--rlimit 1`) reruns a timed-out function and reports, for each user quantifier, how many times it was instantiated and a "cost" that weights instantiations that cause further instantiations. Example `trigger_forever2`: three quantifiers in `requires`; the third's trigger `f(x, y)` makes new `f` terms (`f(x + 1, 2 * y)`, `f(2 * x, y + x)`) that match it again, and every one also fires the second. The profiler ranks the third first, the second (same count, lower cost, an "innocent bystander") second, the first last. `--profile-all` profiles a slow but successful function.

**Check:**
- `91_time_fib.rs` (the full Fibonacci program with `--time`): `5 verified, 0 errors`, then a table; key lines `total-time: 309 ms`, `verification-time: 212 ms`, `total smt-run: 5 ms, 49887 rlimit`. Times vary per run; on screen, label them *one run*.
- `90_trigger_forever.rs` (no flags): `error: function body check: resource limit (rlimit) exceeded; consider rerunning with \`--profile\` for more details`, caret under `trigger_forever2`; `1 verified, 1 errors`.
- `90b_trigger_forever_profile.rs` with `--profile --rlimit 1`: the source's report shape, with this run's numbers and lower-case wording (`note: profile statistics for …`, `triggers selected for this quantifier`): `Observed 44,193 total instantiations of user-level quantifiers`; top 1: the third quantifier, `Instantiated 22,096 times - 49% of the total, cost 635796`, carets under `f(x, y)`; top 2: the second, `22,096 times - 49%`, `cost 102907`, carets under `h(x, y)` and `f(x, y)`; top 3: the first, `Instantiated 1 times`, `cost 3`. (The source's run shows 17,963 and 8,981; the ranking is the same.)
- `92_rlimit_attr.rs` (Part 3's runaway `s[i] <= s[i + 1]` matching loop, asserting `s[2] <= s[1500]`): with the default limit, `rlimit exceeded`; the same function with `#[verifier::rlimit(100)]`: `assertion failed`, not success. Also tried at `s[300]`, `s[600]`, `s[1000]` with `rlimit(50)`: always `assertion failed`. A bigger budget doesn't rescue a matching loop.

**How it plays in the video:**
- **Measure it** (one frame): the Z3 machine with a fuel-style gauge labelled *rlimit*. "Every query gets a budget, counted in solver steps rather than seconds, so the same proof passes or fails on any machine." A terminal with `verus --time` and the cut-down table (total, verification, smt-run with its rlimit count). Then a red stamp: `resource limit (rlimit) exceeded`. A dial labelled `#[verifier::rlimit(100)]` turns up the budget on the matching-loop proof: the stamp changes from amber to red `assertion failed`. "More budget helps a proof that's big. It doesn't help a proof that's going in circles. Find the circle." Caption: *slow proofs get slower as you add to them; fix them while they're one problem.*
- **Find the circle: the profiler** (one frame): `trigger_forever2` with its three quantifiers, each with its gold trigger. `verus --profile --rlimit 1`. The report becomes a bar chart: quantifier 3 a tall bar (22,096 instances, highest cost), quantifier 2 an equally tall but paler bar ("same count, lower cost: an innocent bystander, dragged along by every new `f` term"), quantifier 1 a sliver (1 instance). Above the bars, the domino animation from Part 3's matching loop in miniature: `f(x, y)` making `f(x + 1, 2 * y)` making … "The profiler counts who fired, and who made whom fire. The tallest, most expensive bar is where to look." Caption: *all bars short? Then quantifiers aren't the problem.*

**Terms introduced:** `--time`, resource limit (rlimit) as a machine-independent budget, `#[verifier::rlimit(N)]`, quantifier profiler, `--profile`, instantiation count, cost.

---

### 4.12 Showing the solver less *[pp. 173–177, 182–187]*

**What the source covers:**
- **`opaque` and `reveal`:** `#[verifier::opaque]` hides a spec function's body from the solver, even in its own module; `reveal(f)` exposes it where wanted. `closed` is for abstraction across modules; `opaque` is for controlling automation and performance.
- **`assert(F) by { P }` for hiding:** facts from `P` are used to prove `F` and then dropped. `lemma_A(); assert(F) by { lemma_B(); }; assert(G);` is encoded roughly as `(A && B ==> F) && (A ==> G)`: an expensive `B` (say a `forall`) doesn't burden the proof of `G`. Compared with moving `P` into a separate lemma, there's no need to work out which context facts and variables to pass in.
- **`calc!`:** prove `a_1 R a_n` through steps `a_1 R a_2`, …, each with its own local proof block; each expression is written once; only the final relation is visible outside. Intermediate steps may use other relations (`==`, `<`) consistent with the top-level one; an inconsistent one is reported.
- **Spinning off a solver:** by default one Z3 instance per module, so a function sees facts from its whole module, which can make "flaky" proofs unstable. `#[verifier::spinoff_prover]` verifies a function in a fresh instance: more stable, a little setup overhead, and it runs in parallel (the source's example: ten functions, one slow; module time from 1.9 s to about 1 s).
- **Breaking proofs into pieces:** solver time grows faster than proof size. Move a modest-size sub-proof into a lemma whose `requires` are the context it needs and whose `ensures` are the facts it gives; often parts of it become unnecessary once it's on its own. Or cut a long proof into parts 1 … n, each lemma's `requires` being the previous one's `ensures`.

**Check:**
- `A1_opaque.rs`: in `test` (exec), `min(10, 20) == min(10, 20)` verifies, `min(10, 20) == 10` gives `assertion failed`, and after `reveal(min);` `min(10, 20) <= 10` verifies. In `test_by` (a new check), `assert(min(10, 20) == 10) by { reveal(min); }` verifies and a following `assert(min(100, 200) == 100)` gives `assertion failed`: the reveal stays inside the `by` block. `1 verified, 2 errors`.
- `A0_opaque_src.rs` (the source's version in `mod M1` with `use verus_builtin::*;`): the same single failure; no warnings printed. On screen use the module-free `A1` version.
- **Missing import in the source:** `calc!` is not in the prelude. `B0_calc.rs` as printed: `error: cannot find macro \`calc\` in this scope`, with rustc's `help: consider importing this macro … use vstd::calc;`. With `use vstd::calc;` (`B0_calc_import.rs`, both the `a <= a + 3 <= 5` and the `x == 5 - 3 < 5 <= y` examples): `3 verified, 0 errors`. Show the `use` line on screen.
- `B1_calc_bad_import.rs` (`(>)` inside a `(<=)` chain): ``error: inconsistent relation `>` with `<=` ``, caret under `(>)`; no results line. This is the "helpful error message" the source promises.
- `B2_calc_mul.rs` (new, ties `calc!` to the multiplication lemmas the source recommends it for): `x * y <= 100` for `0 <= x, y <= 10` via `x * y; { lemma_mul_inequality(x, 10, y); } 10 * y; {} 100;`: verifies. `B3_calc_mul_nostep.rs` (the lemma call removed): `assertion failed`, with the caret spanning the whole `calc! { … }` (not the failing step) and a note that the error originates in the `calc` macro.
- `C0_spinoff.rs` (`#[verifier::spinoff_prover]` on `fib_impl`): `5 verified, 0 errors`. The parallel speed-up is the source's illustration, not measured here; on screen it's labelled *example*.
- Breaking into pieces: the source gives pseudo-code only (`P1; P2; …`, `s1(x)`, `mid1(x, y)`); it appears as a box diagram, not as code.

**How it plays in the video:**
- **Hide a definition** (one frame): lilac `min` behind frosted glass, `#[verifier::opaque]` on top. `min(10, 20) == 10`: red. `reveal(min);` wipes the glass in one place: the next assert green. Then the same reveal inside an `assert … by` block: the glass is wiped inside the block only; afterwards `min(100, 200) == 100` is red. "Opaque means: don't unfold this unless I say so. A big definition left open gets unfolded everywhere it's mentioned." Caption: *`closed`: hidden from other modules (abstraction) · `opaque`: hidden from the solver until revealed (performance).*
- **Keep helper facts local** (one frame): three lines in a function, `lemma_A();`, `assert(F) by { lemma_B(); }`, `assert(G);`, with `B` drawn as a heavy gold `forall` crate. Under them, the formula `(A && B ==> F) && (A ==> G)`: the crate is in the room where `F` is proved and not where `G` is. "The block's facts prove one thing, then leave. Less for the solver to wade through everywhere else." Side note: the same thing done with a separate lemma needs a signature, the right `requires` and the right parameters; `assert … by` needs none of that. The clean `lemma_len_intersect` from §4.4 appears as the real example, its two `by` blocks highlighted.
- **A chain of steps: `calc!`** (one frame): `bound` (`x * y <= 100`) with `use vstd::calc;` shown. The chain drawn as stepping stones: `x * y` —`<=` (lemma call in the stone's pocket)→ `10 * y` —`<=`→ `100`; only the arrow from first to last comes out onto the shelf. Remove the lemma from its pocket: red, and the red box spans the whole `calc!` ("Verus marks the whole chain, so check each step"). One beat on mixed relations: `x; (==) 5 - 3; (<) 5int; y` under `(<=)`: green; swap one `(<)` for `(>)`: red `inconsistent relation \`>\` with \`<=\``. "Each step is written once, proved on its own, and only the conclusion escapes."
- **Fresh solver, smaller pieces** (one frame): left, a module drawn as one Z3 machine with ten functions queued; `#[verifier::spinoff_prover]` on the slow one lifts it into a second machine running alongside; a timeline labelled *example* shrinks from 1.9 s to about 1 s. "A function in its own solver sees only what it uses: steadier, and in parallel." Right, a long proof as a tall stack of blocks `P1 … P4`; a bracket lifts `P2`–`P3` out into a lemma box with a `requires` card (what it needs) and an `ensures` card (what it gives), and the box shrinks once it's on its own. "Solver time grows faster than proof size. Ten small proofs are easier than one big one." Thread back to `fib_impl`: `lemma_fib_is_monotonic` *is* such a piece.

**Terms introduced:** `#[verifier::opaque]`, `reveal`, `assert … by` as hiding, `calc!`, `#[verifier::spinoff_prover]`, flaky proof, breaking a proof into lemmas.

---

### 4.13 Using an LLM *[pp. 188–196]*

**What the source covers:**
- LLMs can help write Verus proofs and specifications. Recommended setup: a coding agent (not bare API calls); access to `vstd` and other Verus sources (to learn syntax and find real lemmas instead of inventing them); a Verus binary it can run, seeing full error output (the run → read errors → edit loop is good practice for people too; `--expand-errors` gives more detail); a cheat checker.
- Cheating patterns: `assume`/`admit`, added `external_body`, added `axiom` tags, changed specifications, changed executable code. A diff plus a text search catches most; Verus's no-cheating mode rejects `assume`, `admit`, `external_body`, `assume_specification` and similar outside code marked trusted.
- LLMs struggle with inductive invariants, macro-generated code, heavy abstraction and very large tasks. Their proofs are often 2–3× longer than human ones; an example lemma that verifies with an empty body got a 30-line proof. Costs can be high; break tasks into smaller pieces first. Best used as a collaborator: a person writes the skeleton and makes the design, specification and architecture decisions.

**Check:**
- `C1b_no_cheating_flag.rs` (a lemma whose body is `assume(x * x >= 0);`) with `--no-cheating`: ``error: `assume`/`admit` not allowed with `--no-cheating` ``, caret under `assume`; no results line. Without the flag (`C1_no_cheating.rs`): `2 verified, 0 errors`.
- `C4_myseq_empty.rs` (`myseq_lemma`: `forall|s: Seq<A>, v: A, x: A| !s.contains(x) && v != x ==> !s.push(v).contains(x)`, empty body): `2 verified, 0 errors`, no trigger note. Confirms the source's point.
- No model names, prices or reasoning logs on screen: they date quickly, and the video doesn't need them.

**How it plays in the video:**
- One frame. A loop of three arrows around a code file: *edit → run Verus → read the errors → edit*, with a robot icon and a person icon taking turns on it. Four setup chips beside it: *a coding agent* · *the `vstd` source* · *a Verus binary to run* · *a cheat check*. "An LLM can fill in proofs, given the same things you'd need: the library, the verifier, and the error messages." The cheat check as a short list of orange items (`assume`, `admit`, `external_body`, axioms, edited specs or code); `verus --no-cheating` stamps the `assume` line red with its real message. "It will sometimes cheat. Verus can refuse the shortcuts for you; edited specifications you check yourself." One caption: *expect longer proofs than needed: this lemma verifies with an empty body* (`myseq_lemma`, `{ }`, green). Last line: "Hard invariants, heavy abstraction and big tasks are still hard. You decide what to prove; it helps with how."

**Terms introduced:** coding agent, cheat checker, `--no-cheating` (restated).

---

### 4.14 Outro

**How it plays in the video:**
- The closing checklist, as three question cards built up over the map of §4.3 (each tool lighting its tile):
  1. *A proof fails and it shouldn't:* check the statement; read every note (`--expand-errors`, failed `recommends`); add `assert`s to ask, `assume`s to test what would be enough; quantifiers → triggers; multiplication → `nonlinear_arith` or a `vstd` lemma; bits and truncation → `bit_vector`; equal collections → `=~=`; recursion → fuel, or `by (compute)`.
  2. *"rlimit exceeded":* profile the quantifiers; break the proof into pieces; raise the `rlimit` only for a proof that really is just big.
  3. *Flaky, breaks when something unrelated changes:* `#[verifier::spinoff_prover]`; smaller pieces.
- One shared rule, in a strip under the cards: *a specialist mode sees only what you hand it.*
- One-line tease: "Mutable references, traits, closures and strings: everyday Rust has contracts too, and the same tools prove them."
- End card: *Verified Rust · video 4 of 9*.

**Terms introduced:** none.

---

**Cut, and why:** `integer_ring` as code (this build has no Singular support, so nothing could be checked; it keeps one caption), its encoding into Singular, its limitations list and the `lemma_mod_*` and `multiple_offsed_mod_gt_0` helper examples; the `complex_f` opaque-call bit-vector example (undefined in the source); `de_morgan_auto` and `add`/`sub`/`mul` (one more of the same green lines); the `usize`/`isize` two-query detail beyond one caption; `auto_ext_equal` attributes and the `spec_fn`-in-a-struct `=~~=` example; `seq_example` and the symbolic side of the interpreter; `--time-expanded`, `--output-json`, `--profile-all`, `--verify-function`, `--log-dir`; the profiler's cost formula (the bars carry the idea); the full `my_long_function` pseudo-code (shown as boxes); the LLM pages' model names, success rates, prices, reasoning logs and the 30-line proof itself (they date, and the point fits in one caption); the second Fibonacci recursive call (one is enough here); the `i64`-sum exercise for the account example. These are variants, flags and reference detail; the time goes to the method (questions with `assert` and `assume`), the three specialist modes and their one shared rule, and the three pause beats that test them.

**Frame plan:**
- 4.1 Cold open — 2
- 4.2 What to carry in — 1
- 4.3 Why a true fact fails — 2
- 4.4 Asking questions with assert and assume — 5
- 4.5 Equal elements, equal values — 1
- 4.6 Devising loop invariants — 5 (pause beat 1)
- 4.7 Proving absence of overflow — 2
- 4.8 Nonlinear arithmetic — 4 (pause beat 2)
- 4.9 Bit vectors — 2
- 4.10 Proof by computation — 3 (pause beat 3)
- 4.11 When the solver is slow — 2
- 4.12 Showing the solver less — 4
- 4.13 Using an LLM — 1
- 4.14 Outro — 1
- **Total: 35 frames, ≈ 21 min**

---

## Part 5. Verifying everyday Rust *[pp. 198–243]*

**Video:** "The Rust You Already Write" — video 5 of 9 · ≈ 20 min · ≈ 33 frames · pause beats: 3 (§5.5 a loop that runs once around a mutable borrow; §5.7 the same assert in a generic and a concrete caller of a trait method; §5.11 a higher-order function that calls its argument with 50)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part5/` (76 small files, each with its `.out`; `run.sh` runs them) with Verus 0.2026.12.05.6b7d896. The output conventions of Parts 1–4 hold: no `note: verifying root module`, and `error: aborting due to N previous error(s)` after the results line. On screen, show only the error line, the caret line(s), any `failed …` / `at …` label line, and the results line. Three shapes of message are new here. A spec read of a mutably borrowed variable is a Rust borrow error (`error[E0502]`) with three labelled spans, and it stops before the solver (no results line). When code breaks a contract that lives in the library (an iterator's `next`, `get_char`'s precondition), the `failed …` note points into `vstd/…` instead of the user's file. A call to a function value whose precondition isn't known gives `Call to non-static function fails to satisfy \`callee.requires(args)\``. Two of the source's longer examples (`vec_map` and the unannotated `build_zero_list`) have `while` loops with no `decreases` and fail as printed with `loop must have a \`decreases\` clause`; the screen versions add one.

**The spine.** Every feature of everyday Rust gets the same question: *what does its contract look like?* A `&mut` parameter has two moments, the value going in (`old`) and the value at the end (`final`). The one genuinely new idea comes next: a function that *returns* a mutable borrow can't know what the caller will write through it, so its contract states how the final values are *connected*. The final value is drawn as a sealed envelope throughout: known to exist, opened only when the borrow is done. The same envelope carries `after_borrow`, `has_resolved`, the list built from the root down, and the prophetic `remaining()` of a custom iterator. The second half moves from data to behaviour. A trait carries a contract that every impl must keep and that every generic caller relies on. An iterator is a trait whose contract the library already wrote. A function passed as a value carries its contract as `call_requires` / `call_ensures`. A closure takes `requires` / `ensures` directly. One principle runs underneath and is tested by the last two pause beats: *a caller sees only the contract it can name.* A generic caller sees only the trait's contract, and a higher-order function sees only what its own `requires` says about `f`. Strings close the video as a one-frame coda.

### 5.1 Cold open

**What the source covers:**
- A function that returns a mutable borrow into its argument, and a caller that writes through it:
  ```rust
  fn get_mut_fst<A, B>(pair: &mut (A, B)) -> (ret: &mut A)
      ensures
          *ret == old(pair).0,
          *final(pair) == (*final(ret), old(pair).1),
  {
      &mut pair.0
  }

  fn get_mut_fst_test() {
      let mut p = (10, 20);
      let r = get_mut_fst(&mut p);
      *r = 100;
      assert(p == (100, 20));
  }
  ```
- The challenge the source poses: the final value of `pair.0` isn't known when `get_mut_fst` returns; the caller decides it later, through `ret`.

**Check:**
- `01_get_mut_fst.rs`: `3 verified, 0 errors`.
- `01c_get_mut_fst_noensures.rs` (no `ensures` at all): `error: assertion failed` under `p == (100, 20)`; `2 verified, 1 errors`.
- The source writes `p === (100, 20)`; `01d` shows `===` still verifies, but `==` (as above) does too. On screen use `==`.

**How it plays in the video:**
- Plain Rust first: `get_mut_fst` (three lines, returns `&mut pair.0`) and the test. A tuple drawn as two slots `(10, 20)`; `r` is an arrow into slot 0; `*r = 100` overwrites it. "Obvious Rust. The borrow checker is happy, and any test would pass."
- The same code inside `verus!`, no contract: red, `assertion failed` under `p == (100, 20)`. "Verus checks the caller against `get_mut_fst`'s contract, and there isn't one."
- The puzzle, on screen: *get_mut_fst has already returned when 100 is written. What could its contract possibly say about that?* A sealed envelope appears on the arrow `ret`, labelled `final(ret)`.
- The two `ensures` lines type in; a wire runs from the envelope into slot 0 of a second tuple labelled `final(pair)`. Green. "It can't know the value. It can promise where the value ends up."
- Beat: "This video takes the Rust you already write (mutable references, traits, iterators, closures) and asks what each one's contract looks like." Title card: **The Rust You Already Write** · Verified Rust · video 5 of 9.

**Terms introduced:** returned mutable borrow (named), `final` (named).

---

### 5.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- Every snippet on this frame comes from files that verify here: the contract card from `04_add_1.rs`, the `v@` line from `06_pair_split.rs` (`vec_index_mut`), the loop with its invariant from `05_check_and_assert.rs` (`decrease`), the `forall` from `18c_hof_ensures.rs`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts:* the contract card, `requires` on top ("what callers must promise"), `ensures` below ("what the function promises"). "A caller sees the card, never the body. Each function is checked once, for every caller it could have."
  2. *Three modes:* lilac spec (what's true), teal proof (why), blue exec (does the work). "Spec and proof are ghost: checked, then erased."
  3. *Views:* a `Vec<u64>` with its lilac shadow row `v@ : Seq<u64>`. "Specs talk about a mathematical view of the data, not the data structure."
  4. *Loops are checked on their own:* the checkpoint flag on a circular track; the loop body in a sealed box with only the `invariant` rows passing through its wall. "A loop knows only what its invariant says. Anything else it needs, you say again."

**Terms introduced:** none new (contract, mode, ghost, view `@`, invariant, loop isolation restated).

---

### 5.3 Borrows in contracts: `old` and `final` *[pp. 198–202, 214–215]*

**What the source covers:**
- **Rust review:** every value has one owner; references give access without ownership; at any time a location has no references, any number of shared `&T`, or exactly one `&mut T`. This discipline makes Verus's verification conditions much simpler.
- **Shared references:** Verus treats a `&u32` like a `u32`; there's almost never a need to reason about addresses. Two references to two different variables holding 0 compare equal. **Lifetimes** are checked by Rust as usual and ignored by the proof.
- **`&mut` inside one function** (no loops) is tracked precisely: `let a_ref = &mut a; *a_ref = 5; assert(a == 5);` verifies; so does writing through a `&mut` obtained by `match &mut a { Some(inner_ref) => … }`.
- **Contracts on `&mut` parameters:**
  ```rust
  fn add_1(x: &mut u8)
      requires *x < 255
      ensures *final(x) == *old(x) + 1
  {
      *x += 1;
  }
  ```
  In `requires`, `*x` is the value on entry. In `ensures`, `*old(x)` is the value on entry and `*final(x)` the value at the end. Plain `*x` in a postcondition is not allowed: Verus once let it mean the updated value, but that was incompatible with its formal theory, so you must say which moment you mean.
- **Inside the body,** `*a` is the current value and `*old(a)` stays the entry value (`check_and_assert`: `*a` goes 0, 1, 2; `*old(a) == 0` throughout). A loop over `*b` (`decrease`: `requires *old(b) == 10`, `ensures *final(b) == 0`, `invariant *b == 10 - i`), and a caller `decrease(&mut d); assert(d == 0);`.

**Check:**
- `02_immut_ref.rs`: `2 verified, 0 errors` (including `immut_ref_x == immut_ref_y`).
- `03_mut_local.rs` (`example_basic`, `example_pattern` with `===`, and the same with `==`): `4 verified, 0 errors`.
- `04_add_1.rs` (with a caller `let mut z: u8 = 41; add_1(&mut z); assert(z == 42);`): `3 verified, 0 errors`. `04c_add_1_noreq.rs`: `possible arithmetic underflow/overflow` under `*x += 1`. `04d_add_1_noensures_caller.rs`: `assertion failed` under `z == 42`.
- `04b_add_1_plain.rs` (`ensures *x == *old(x) + 1`), exactly:
  ```
  error: to dereference a mutable reference parameter in a postcondition, disambiguate by wrapping it in either `old` or `final`
   --> 04b_add_1_plain.rs:6:14
    |
  6 |     ensures *x == *old(x) + 1
    |              ^
    |
    = help: for information on the new mutable reference support, see: https://github.com/verus-lang/verus/blob/main/source/docs/migration-mut-ref.md
  ```
  No results line. The source's aside agrees with this version (unlike the older text in the recursion pages, which Part 2 corrected); its wording "requires … writing `old(x)`" is slightly narrower than the message, which offers `old` or `final`. On screen show the error line and caret; cut the help URL.
- `05_check_and_assert.rs` (`check_and_assert`, `asserts`, `decrease`, `complex_example`): `6 verified, 0 errors`.
- `05b_check_final_in_body.rs` (new: `ensures *final(a) == 2`, and `assert(*final(a) == 2)` in the body *before* the second write): `assertion failed` under that assert. Inside the body, `final` is not something you can read early. Worth one caption.

**How it plays in the video:**
- **Shared borrows are just values** (one frame): two variables `x` and `y`, both 0, two arrows `immut_ref_x`, `immut_ref_y` pointing at different boxes. `assert(immut_ref_x == immut_ref_y)`: green. "To Verus, a shared reference *is* the value it points to. Addresses almost never matter." Caption: *lifetimes: checked by Rust, ignored by the proof.* Then a `&mut` within one function: `*a_ref = 5; assert(a == 5);` green. "Inside one function, with no loop, Verus follows a mutable borrow without help."
- **Two moments** (one frame): `add_1` with its contract card. A timeline under the box: on the left a snapshot `*old(x)` (entry), on the right a sealed envelope `*final(x)` (end). "A `&mut` parameter has a value going in and a value coming out. The contract names both." The caller `z = 41` → `add_1(&mut z)` → `z == 42` green. Red beat: `ensures *x == *old(x) + 1`, the error line above with the caret under `x`. "Plain `*x` would be ambiguous here, so Verus makes you choose: `old` or `final`." The `requires *x < 255` row glows: *in `requires` there is only one moment, so `*x` is fine.*
- **Inside the body** (one frame): `check_and_assert`, with `*a` drawn as a counter ticking 0, 1, 2 beside each assert and `*old(a)` pinned at 0. Then `decrease`: the loop drains `*b` from 10 to 0 with the invariant `*b == 10 - i` on the flag; the caller's `assert(d == 0)` green, the `*final(b) == 0` envelope opening to 0 at the call site. One grey caption from `05b`: *`final(a)` is a promise about the end. In the middle of the body you can't read it.*

**Terms introduced:** ownership, shared reference, mutable reference, `old(…)`, `final(…)`, entry value / final value.

---

### 5.4 Returning a mutable borrow *[pp. 202–206]*

**What the source covers:**
- `get_mut_fst` (the cold open): the final value of `pair` must be expressed in terms of the final value of `ret`. `*final(pair) == (*final(ret), old(pair).1)` is a *relation* that is known even though neither side is known concretely when the function returns.
- How the caller is proved: the call gives `*final(pair_ref) == (*final(r), 20)`; `*r = 100` gives `*final(r) == 100`; so `*final(pair_ref) == (100, 20)`; once the borrow has expired, `p == (100, 20)`.
- **More examples:** `pair_split` returns two borrows, `*final(pair) == (*final(fst), *final(snd))`; `vec_index_mut` returns a borrow of one element, `final(vec)@ == old(vec)@.update(i as int, *final(element))`, and `*vec_index_mut(&mut v, 1) = 200;` gives `v[0] == 10`, `v[1] == 200`, `v.len() == 2`.

**Check:**
- `01_get_mut_fst.rs`: verifies. `01b_get_mut_fst_nolink.rs` (only `*ret == old(pair).0`): `assertion failed` under `p == (100, 20)`; `2 verified, 1 errors`. `01e_get_mut_fst_wrongsnd.rs` (asserting `(100, 21)`): `assertion failed`, as it should.
- `06_pair_split.rs` (`pair_split`, its test with `===`, `vec_index_mut`, its test): `5 verified, 0 errors`. `06b`: the source's `pair_split` has an empty `requires` (the keyword with nothing after it); this is accepted (`2 verified, 0 errors`). On screen, drop the empty line.

**How it plays in the video:**
- **The wiring** (one frame): the `pair` box with two slots. The first `ensures` line: `*ret == old(pair).0`, an arrow from `ret` into slot 0 showing `10`. The second: a second box `final(pair)` whose slot 0 is a socket; the envelope `final(ret)` plugs into it, slot 1 holds `old(pair).1`. "The function doesn't know what the caller will write. It promises that whatever `ret` ends up holding is what `pair.0` ends up holding."
- **The caller** (one frame): a timeline under `get_mut_fst_test`. The call drops the wiring card on the shelf. `*r = 100`: nothing else will ever write through `r`, so its envelope opens, showing 100; the 100 runs down the wire into `final(pair)`, which now reads `(100, 20)`. The borrow ends (a bracket over the timeline closes) and `p == (100, 20)` goes green. Then the second `ensures` line is deleted (`01b`): the wire is cut; red. "Without the connection, the caller knows what `r` started as, and nothing about what happens to `p`."
- **Same pattern, two more shapes** (one frame): `pair_split`, two envelopes `final(fst)` and `final(snd)` plugged into both slots; `*fst = 10; *snd = 20;` gives `(10, 20)`, green. `vec_index_mut`: a `Vec` row with its shadow `v@`; the element borrow's envelope plugs into position `i` of `old(vec)@.update(i, …)`; `*vec_index_mut(&mut v, 1) = 200;` and the three asserts go green. "Every function that hands out a mutable borrow says the same thing: where the borrow's final value lands."

**Terms introduced:** relation between final values, borrow expiry, `Seq::update`.

---

### 5.5 Borrowed data, loops, and when a borrow is done *[pp. 206–211]*

**What the source covers:**
- **No reading while borrowed:** `assert(x == 0)` while `x_ref = &mut x` is still in use is rejected like a borrow error. Verus inserts an artificial variable "`Verus spec x`" into Rust's borrow checking, borrowed for as long as `x` is.
- **`after_borrow(x)`** reads a local at any time, but gives the value `x` *will* have once its outstanding borrows expire. Before the write it's unknown (`after_borrow(x) == 20` fails before `*x_ref = 20`, holds after), but relations hold: `after_borrow(x) == *final(x_ref)`.
- **Loops:** `loop_test` takes `a_ref = &mut a`, and inside a `loop` writes `*a_ref = 30; return a;`; `ensures r == 30` fails, because the loop loses the relation between `a` and `a_ref`. `invariant after_borrow(a) == *final(a_ref)` fixes it.
- **`has_resolved`:** a reference is *resolved* at a point from which it is never written again. Verus finds those points by a reachability analysis over the writes to `*x_ref`. `has_resolved(x_ref)` fails before and between the writes, holds after the last; and `has_resolved(r) ==> *r == *final(r)`. The full chain for `x == 30`: `after_borrow(x) == *final(x_ref)`, resolved so `*x_ref == *final(x_ref)`, `*x_ref == 30`. `has_resolved` applies to any value: for a tuple, struct or enum it means every nested borrow is resolved (`has_resolved((t, u)) ==> has_resolved(t) && has_resolved(u)`; for a `Vec`, every element).

**Check:**
- `07_borrowed_spec.rs`, exactly as the source prints it:
  ```
  error[E0502]: cannot borrow `(Verus spec x)` as immutable because it is also borrowed as mutable
    --> 07_borrowed_spec.rs:8:12
     |
   6 |     let x_ref = &mut x;
     |                 ------ mutable borrow occurs here
   7 |
   8 |     assert(x == 0); // ??? Will this pass?
     |            ^ immutable borrow occurs here
   9 |
  10 |     *x_ref = 20;
     |     ----------- mutable borrow later used here
  ```
  No results line. (This version also prints rustc's `For more information about this error, try \`rustc --explain E0502\`.`; cut it.)
- `07b_after_borrow.rs` (`after_borrow(x) == after_borrow(x)`, `after_borrow(x) == *final(x_ref)`, and `== 20` after the write): `4 verified, 0 errors`. `07c_after_borrow_fail.rs`: `assertion failed` under the first `after_borrow(x) == 20` only; `0 verified, 1 errors`.
- `08_loop_test_fail.rs`: `error: postcondition not satisfied`, `failed this postcondition` under `r == 30`, `at this exit` under `return a;`; `2 verified, 1 errors`. **Pause beat 1 answer: fails.** `08c_loop_test_noloop.rs` (the same three lines without the `loop`): verifies. `08b_loop_test_ok.rs` (with the invariant): `3 verified, 0 errors`.
- `09_has_resolved.rs`: two `assertion failed`, under the first and second `has_resolved(x_ref)`, preceded by a `not all errors may have been reported` note; the third and `x == 30` pass; `0 verified, 1 errors` (one function). `09b_resolved_plain.rs` (no `has_resolved` asserts, just the two writes and `assert(x == 30)`): verifies. Exactly as the source says.

**How it plays in the video:**
- **Not even a ghost may look** (one frame): `x`, then `x_ref = &mut x`, then `assert(x == 0)`. The red E0502 box with its three labels lined up on the three lines. "While someone holds `&mut x`, nobody reads `x`, not even the proof. Verus enforces it with Rust's own borrow checker." Then `after_borrow(x)`: an envelope on `x` labelled *the value after the borrows end*. `after_borrow(x) == 20` before the write: red. After the write: green. `after_borrow(x) == *final(x_ref)`: two envelopes joined by a wire, green from the start. "You can't open the envelope early, but you can say which other envelope it matches."
- **Pause beat 1 (4 s countdown):**
  ```rust
  fn loop_test() -> (r: u64)
      ensures r == 30,
  {
      let mut a = 0;
      let a_ref = &mut a;

      loop
          decreases 0nat
      {
          *a_ref = 30;
          return a;
      }
  }
  ```
  Beside it, the same function without the `loop` (from `08c`), stamped green. On screen: *The loop body runs exactly once. Does this version verify?* Reveal: red, `postcondition not satisfied` with `at this exit` under `return a;`.
- **Why** (one frame): the loop body lifts into its sealed box; outside it, the wire between `a`'s envelope and `a_ref`'s envelope stays on the shelf and doesn't pass through the wall. Inside, `a_ref` is just "some mutable reference". "A loop knows only its invariant, and that includes which variable a borrow came from." Type `invariant after_borrow(a) == *final(a_ref),`: the wire passes through the wall; green.
- **When is a borrow done?** (one frame): a timeline of `main` with `*x_ref = 20` and `*x_ref = 30`. A cursor runs along it testing `has_resolved(x_ref)`: red before the first write, red between, green after the last ("no write is reachable from here"). At that point the rule card `has_resolved(r) ==> *r == *final(r)` fires: the envelope opens and shows 30. The chain builds in three lines, `after_borrow(x) == *final(x_ref)` → `*final(x_ref) == *x_ref` → `*x_ref == 30` ⇒ `x == 30`, green. "Usually all this happens without you. It's worth knowing the name when it doesn't." Caption: *`has_resolved` of a pair or a `Vec` means every borrow inside it is done.*

**Terms introduced:** `after_borrow`, resolved, `has_resolved`.

---

### 5.6 Building a list from the root down *[pp. 211–213]*

**What the source covers:**
- `build_zero_list(len)` builds a cons list of `len` zeros by keeping `cur: &mut List` pointed at the `Nil` at the tail: each lap writes `*cur = Cons(0, Box::new(Nil))` and then moves `cur` down to the new child (`cur = &mut *b`). It writes *through* `cur` and also overwrites `cur` itself.
- The proof idea: as the loop runs, `list`'s final value becomes more concrete. At the start it's whatever `cur` ends up as; after one lap it's `Cons(0, <whatever cur ends up as>)`; and so on. Only when the last lap ends and `cur` expires is the last node known to be `Nil`. So the invariant relates `after_borrow(list)` to `*final(cur)`:
  ```rust
  spec fn append_zeros(n: nat, list: List) -> List
      decreases n
  {
      if n == 0 { list } else { append_zeros((n-1) as nat, List::Cons(0, Box::new(list))) }
  }

  fn build_zero_list(len: u64) -> (list: List)
      ensures list == append_zeros(len as nat, List::Nil),
  {
      let mut list = List::Nil;
      let mut cur = &mut list;
      let mut i = 0;
      while i < len
          invariant
              0 <= i <= len,
              *cur == List::Nil,
              after_borrow(list) == append_zeros(i as nat, *final(cur)),
          decreases len - i
      {
          *cur = List::Cons(0, Box::new(List::Nil));
          match cur {
              List::Cons(_, b) => { cur = &mut *b; }
              _ => { }
          }
          i += 1;
      }
      return list;
  }
  ```

**Check:**
- `10b_build_list.rs` (as above): `4 verified, 0 errors`.
- `10c_build_list_noafter.rs` (no `after_borrow` invariant): `postcondition not satisfied` under the `ensures`, `at this exit` under `return list;`; `3 verified, 1 errors`. `10d_build_list_nonil.rs` (no `*cur == List::Nil`): the same failure. Both invariants carry weight.
- `10_build_list_plain.rs`: the source's first, unannotated version fails with `loop must have a \`decreases\` clause` (plus the `exec_allows_no_decreases_clause` help line). The source shows it only as the program to be verified, so this is not shown.
- `10e_build_list_len.rs`: a caller `build_zero_list(2)` can prove the result is `Cons(0, Cons(0, Nil))` only with `reveal_with_fuel(append_zeros, 3)`. Fuel again; production note only.

**How it plays in the video:**
- **The list grows downward** (one frame): three snapshots side by side, as in the source's diagram. Top row, the real memory: `list = Nil` with `cur` pointing at it; then `Cons(0) → Nil` with `cur` on the new `Nil`; then `Cons(0) → Cons(0) → Nil`. Bottom row, what's known about `list`'s final value: one envelope `final(cur)`; then `Cons(0, [envelope])`; then `Cons(0, Cons(0, [envelope]))`. Each lap, one more node turns solid. "Every lap sets one node in stone. The tail is still an envelope, because `cur` can still change it."
- **The invariant, and the exit** (one frame): the three invariant rows on the checkpoint flag; the third reads exactly the bottom row of the picture: `after_borrow(list) == append_zeros(i, *final(cur))`. At the exit, `cur` is resolved, so its envelope opens, and by the second row it holds `Nil`: `list == append_zeros(len, Nil)`, green. Two quick knock-outs: drop the third row → red `postcondition not satisfied`; drop `*cur == List::Nil` → the same red ("the envelope opens to something, but nothing says what"). "This is the whole idea of mutable borrows in a proof: describe the final value before you know it, and let it become concrete as the code runs."

**Terms introduced:** cons list, `append_zeros` (the example's spec), "set in stone" (final value becoming concrete).

---

### 5.7 Contracts on traits *[pp. 216–218]*

**What the source covers:**
- Trait functions take `requires` and `ensures`. They form a contract that every implementation must satisfy and that callers rely on when they call through a trait bound:
  ```rust
  trait Compressor {
      fn compress(&self, input: u64) -> (output: u64)
          ensures output <= input;
  }
  ```
- An `impl` inherits the trait's clauses. It **may add** `ensures` (`HalfCompressor`: `ensures output == input / 2`, verified alongside the inherited one). It **may not add** `requires`: a caller using `C: Compressor` has no obligation to meet a requirement the trait doesn't mention. A trait function may also have both (`Bounded::clamp`: `requires lo <= hi`, `ensures lo <= result <= hi`; `Saturate` adds the exact formula).
- **Generic vs concrete dispatch:** when Verus knows the concrete type, it uses the impl's stronger spec (`compress_concrete(c: &HalfCompressor, …)` can prove `r == x / 2`); through a generic parameter (`compress_generic<C: Compressor>`) it knows only the trait's (`r <= x`).

**Check:**
- `11_traits.rs` (`Compressor`, `HalfCompressor`, `Bounded`, `Saturate`, `compress_generic`, `compress_concrete`): `5 verified, 0 errors`.
- `11b_impl_requires.rs` (impl adds `requires input > 0`): `error: trait method implementation cannot declare \`requires\` clauses; these can only be inherited from the trait declaration`, caret under the impl's signature; no results line.
- `11d_impl_violates.rs` (new: a `Doubler` impl returning `input * 2` for `input < 100`): `error: postcondition not satisfied` with `failed this postcondition` under the *trait's* `output <= input`, and `at the end of the function body` under the impl's body; `1 verified, 1 errors`.
- `11c_generic_stronger.rs` (`compress_generic` asserting `r == x / 2`, with a caller passing `&HalfCompressor`, the only impl in the program): `assertion failed` under `r == x / 2`; `3 verified, 1 errors`. `11f_impl_ensures_only_impl.rs` (the same assert in `compress_concrete`, and with a local `let h = HalfCompressor;`): verifies. **Pause beat 2 answer: the concrete caller verifies, the generic one fails.**
- `11e_generic_called_concrete.rs` (a generic `compress_generic` with `ensures r <= x`, called on `HalfCompressor` with 10, asserting `r == 5`): `assertion failed`. Going through a generic function loses the impl's extra promise. Not shown; supports the narration.

**How it plays in the video:**
- **One card for every impl** (one frame): the trait `Compressor` drawn as a contract card with one `ensures` row, `output <= input`, hanging above a rack of impl boxes. `HalfCompressor` slots in and stacks a second row under the inherited one, `output == input / 2`: green. A `Doubler` impl slots in, returning `input * 2` for small inputs: red, `postcondition not satisfied`, the caret on the *trait's* row. "The trait's promise is checked in every implementation, even when the implementation doesn't repeat it."
- **Add promises, never demands** (one frame): `HalfCompressor` tries to add `requires input > 0`: red, `trait method implementation cannot declare \`requires\` clauses; …`. The reason as a picture: a generic caller on the far side of the trait card, holding only that card, calls `compress(0)`. "That caller has never heard of your requirement. An implementation may promise more than the trait; it may never ask for more." Caption: *a trait can have `requires` too, and every impl inherits them: `Bounded::clamp` requires `lo <= hi`.*
- **Pause beat 2 (4 s countdown):**
  ```rust
  fn compress_generic<C: Compressor>(c: &C, x: u64) {
      let r = c.compress(x);
      assert(r == x / 2);
  }

  fn compress_concrete(c: &HalfCompressor, x: u64) {
      let r = c.compress(x);
      assert(r == x / 2);
  }
  ```
  A small note under the code: *HalfCompressor is the only Compressor in the program.* On screen: *Same assert, two callers. Which verify?* Reveal: `compress_concrete` green; `compress_generic` red, `assertion failed` under `r == x / 2`.
- **Why** (one frame): `compress_generic`'s view of the world: a box labelled `C` with only the trait's card on it. `compress_concrete`'s: the `HalfCompressor` box with both rows. "A generic function is checked once, for every type that could ever implement the trait, including ones nobody has written yet. So it gets the trait's promise, and nothing more."

**Terms introduced:** trait contract, inherited `requires`/`ensures`, strengthening `ensures` in an impl, generic vs concrete dispatch.

---

### 5.8 Spec and proof functions in traits, and `View` *[pp. 218–220]*

**What the source covers:**
- A trait can declare `spec` and `proof` functions. `Distance` asks each implementation for a spec `dist` (the metric), an exec `distance` whose `ensures` says it computes `dist`, and a proof `valid_distance_metric` that `dist` really is a metric: symmetric, zero exactly for equal values, and obeying the triangle inequality. The impl for `struct P { u: u64 }` defines `dist` as `abs(self.u - other.u)` and proves the lemma with an empty body. Impls needn't repeat the inherited `requires`/`ensures`.
- **`View`**, the most used trait in `vstd`: `type V; spec fn view(&self) -> Self::V;`, written `x@`. `vstd` provides views for `Vec<T>` → `Seq<T>`, `HashMap<K, V>` → `Map<K, V>`, `HashSet<K>` → `Set<K>`, and primitive types → themselves.
- For your own type: `Stack { data: Vec<u64> }` with `type V = Seq<u64>` and a `closed` `view` (the field is private). Callers can't see the definition but can reason through the methods' contracts: `push` ensures `final(self)@ == old(self)@.push(val)`, `is_empty` ensures `result <==> self@.len() == 0`. Use `open spec fn view` when callers should unfold it. `DeepView` applies views to nested elements.

**Check:**
- `12_distance.rs` (the trait, `P`, and a new client `use_it` that calls `distance`, then `P::valid_distance_metric()`, and asserts `d as nat == b.dist(a)`): `4 verified, 0 errors`. The empty-bodied metric lemma does verify, as the source says.
- `12b_distance_bad.rs` (a lopsided `dist`, `(self.u - other.u) as nat`, which is 0 whenever `self.u < other.u`, with a matching one-sided `distance`): `valid_distance_metric` reports two failures, `postcondition not satisfied` under the symmetry `forall` and under the `== 0 <==> x == y` `forall`, behind a `not all errors may have been reported` note (so the triangle row isn't settled either way); `distance` fails too. `12c_distance_wrongbody.rs` (correct `dist`, `distance` returning `self.u - self.u` in one branch): `postcondition not satisfied` under the trait's `d as nat == self.dist(other)`.
- `13c_view_src_exact.rs` (the source's `Stack` as printed): `3 verified, 0 errors`. `13_view_stack.rs` (`Stack` in its own module with `pub` methods and a `new()` ensuring `s@ == Seq::<u64>::empty()`; a client outside the module pushes 7 and 9 and proves `s@ == seq![7u64, 9]` and `!s.is_empty()`): `5 verified, 0 errors`. `13b_view_closed_client.rs`: the client proves `s@.len() == 1` after one push without seeing `view`'s body. So "callers reason through contracts" holds.

**How it plays in the video:**
- **A trait that asks for a proof** (one frame): `Distance` as a form with three rows, each in its mode colour: lilac *what the distance is* (`spec fn dist`), blue *compute it* (`fn distance`, `ensures d as nat == self.dist(other)`), teal *prove it's a distance* (three `forall` rows: symmetric, zero only for equal, triangle). `P` fills in the form: two points on a number line, `dist` the gap between them. The proof row's body is an empty tray: green. Then a lopsided `dist` (zero whenever the first point is to the left): the symmetry and zero rows turn red. "The trait doesn't just name operations. It can demand a proof, and every implementation has to supply one."
- **`View`** (one frame): a `Stack` box with a padlocked `Vec` inside (private field) and a lilac shadow row `s@ : Seq<u64>` under it, behind frosted glass (`closed`). A client outside pushes 7 and 9; the contract cards of `push` and `is_empty` light; `s@ == seq![7, 9]` and `!is_empty()` go green without the glass ever clearing. "Clients reason about the abstraction through contracts. The representation can change without breaking them." A small table in the corner: `Vec<T>` → `Seq<T>` · `HashMap<K, V>` → `Map<K, V>` · `HashSet<K>` → `Set<K>` · `u64` → `u64`. Caption: *`open spec fn view` lets callers see through; `DeepView` views nested elements too.*

**Terms introduced:** spec and proof functions in a trait, metric (informally), `View`, `type V`, `@` as `view()`, closed view, `DeepView` (named only).

---

### 5.9 `default_ensures` *[pp. 221–222]*

**What the source covers:**
- A trait function with a default body faces a tension: the trait-level `ensures` must be weak enough for any override, but the default body may promise more. `default_ensures` holds only for types that use the default:
  ```rust
  trait Reducer {
      fn halve(&self, input: u64) -> (output: u64)
          ensures output <= input,
          default_ensures output == input / 2,
      {
          input / 2
      }
  }
  ```
- Rules: only on a trait function with a default body; checked against that body like an `ensures`; callers that know the type uses the default get both, generic callers get only `ensures`. `DefaultReducer` (no override) gets `r == x / 2`; `ThirdReducer` overrides with `input / 3` and gets its own `r == x / 3`, not `x / 2`.

**Check:**
- `14_default_ensures.rs` (trait, both impls, `call_generic`, `call_default`, `call_override`): `6 verified, 0 errors`.
- `14b_default_ensures_fails.rs` (the two lines the source marks "Would FAIL", uncommented): two `assertion failed` under `r == x / 2`, in `call_generic` and in `call_override`. Confirms the source.
- `14c_default_ensures_nobody.rs` (no default body): ``error: `default_ensures` not allowed here``, caret under the clause. `14d_default_ensures_wrongbody.rs` (body `input / 4`): `postcondition not satisfied` under the `default_ensures` clause.

**How it plays in the video:**
- One frame. The `Reducer` trait card with two rows: `ensures output <= input` (solid, for everyone) and `default_ensures output == input / 2` (dashed, stapled to the default body). Three callers in a grid with ticks and crosses for `r <= x`, `r == x / 2`, `r == x / 3`: generic `H: Reducer` (✓ ✗ ✗), `DefaultReducer` (✓ ✓ ✗), `ThirdReducer` (✓ ✗ ✓). "The default can promise more than the trait, but only to callers who know they're getting the default."

**Terms introduced:** default implementation, `default_ensures`.

---

### 5.10 Iterators you write yourself *[pp. 222–232]*

**What the source covers:**
- `vstd` specifies standard traits, often behind an opt-in guard so that unverified implementations aren't trusted: `PartialEq`/`Eq` (`obeys_eq_spec()`), `PartialOrd`/`Ord` (`obeys_ord_spec()`), and `Iterator`, whose spec a custom iterator provides through `IteratorSpecImpl`.
- **Four steps** for a custom iterator: (1) the iterator struct; (2) the ordinary Rust `Iterator::next`; (3) an `IteratorSpecImpl`; (4) a constructor with useful `ensures`. Iterators that return `None` and later `Some` again are not supported.
- **Finite example, `VecIterator`:** fields `v: &Vec<T>`, `i`, `j` with a type invariant `i <= j <= v.len()` (so the fields are private) and a closed `elts()`. `next` is plain Rust; it must meet the generic spec `vstd` gives `next`. The spec functions:
  - `obeys_prophetic_iter_laws`: `true` (this iterator really obeys the spec);
  - `remaining`: a *prophetic* sequence of every item it will still produce, here `v@[i..j].as_ref()`;
  - `produces`: whether each item is actually produced (all `true` here);
  - `decrease`: `Some(j - i)`, a termination measure for `for` loops (infinite iterators return `None`);
  - `peek`: a non-prophetic look-ahead.
  The constructor `vec_iter` ensures `remaining == v@.as_ref()`, `remaining.unref() == iter.elts()`, and `decrease is Some`. `DoubleEndedIterator::next_back` and a `DoubleEndedIteratorSpecImpl::peek_back` support `.rev()`.
- **Infinite example, `IterCtr`:** a `u64` counter that wraps, plus a prophecy `len: Tracked<ProphecyGhost<nat>>` giving the (unknown) length of `remaining`. `next` swaps in a fresh prophecy and resolves the old one to one more than the new. `decrease` is `None`; the client loop needs `#[verifier::exec_allows_no_decreases_clause]` and proves `x == iter.index@ % (u64::MAX as int + 1)`. Soundness: at every point the proof quantifies over all sequences consistent with what has been seen so far, and that set is never empty. `Iter42_43` (42s from the front, 43s from the back) does the same with two prophecies.

**Check:**
- `15_iterators_full.rs` (the source's complete example file: `VecIterator` with its `ExactSizeIterator` extras, `test_basic`, `test_next`, `all_positive`, `build_range`, `sum_multiples_of_3`, `test_reversed`, `IterCtr` with `infinite_ctr`, `Iter42_43` with `infinite_42_43s`): `27 verified, 0 errors`.
- **Error in the source:** the printed `IteratorSpecImpl` uses `self.elts_remaining()` in `produces`, but that helper isn't on the page (it is defined elsewhere in the example file). As printed (`15b_iter_page_printed.rs`): `error[E0599]: no method named \`elts_remaining\` found for reference \`&VecIterator<'a, T>\` in the current scope`. With `Seq::new((self.j - self.i) as nat, |_i: int| true)` instead (`15c_iter_page_fixed.rs`): `24 verified, 0 errors`. Use that on screen.
- **Also missing:** the infinite iterator's "constructor" step shows no code. `IterCtr::new()` (from the example file, `ensures r.count == 0`) is in `15_iterators_full.rs`.
- `15d_iter_wrong_next.rs` (`next` returns `v[j - 1]` instead of `v[i]`): `error: postcondition not satisfied`, with the `failed this postcondition` note pointing into `vstd/std_specs/iter.rs` and `at this exit` under the `return`; `23 verified, 1 errors`. The contract of `next` lives in the library.
- `16_iter_module.rs` (the iterator in its own module, clients `all_positive`, a reversing loop over `vec_iter(v).rev()`, and a `.rev().next()` returning `Some(&3u8)` outside it): `9 verified, 0 errors`. `16b_iter_module_nodecrease.rs` (constructor without `decrease is Some`): `invariant not satisfied before loop`, caret under `vec_iter(v)` (and `vec_iter(v).rev()`) in each `for` loop; `7 verified, 2 errors`. In the same module (`15e`) the line isn't needed, because `decrease`'s closed body is visible there; across modules it is.
- **Not reproduced:** the source says that without `peek_back` "Verus will not know what elements the reversed iterator will produce". `16c_iter_module_nopeekback.rs` (the module version with the `DoubleEndedIteratorSpecImpl` removed) still proves `w@ == v@.reverse()` and the `.rev().next()` result: `9 verified, 0 errors`. So the video doesn't make that claim.

**How it plays in the video:**
- **A trait whose contract is already written** (one frame): four cards for the four steps. `VecIterator` drawn as the `Vec` row with two cursors `i` and `j`; a padlock on the fields with the type invariant `i <= j <= v.len()` engraved on it. The blue `next` (eight lines, no annotations) slides into a slot under a card labelled *`next`'s contract, from `vstd`*. Swap the body to return the last element: red `postcondition not satisfied`, the note pointing into `vstd/std_specs/iter.rs`. "You don't write `next`'s contract. The library already did. Your job is to describe your iterator in its terms." Small grey strip: *`PartialEq`, `Ord` and `Iterator` all get specs this way, and only for types that opt in.*
- **Describing it** (one frame): the ghost ribbon above the row, `remaining()`, holding every element from `i` to `j` before any is read. "Prophetic: the sequence of everything this iterator will still hand out, known up front." `decrease` as a countdown `j - i`; `peek` as a short arrow looking ahead from `i`. The constructor's three `ensures` rows; delete `decrease is Some`: the client's `for x in iter: vec_iter(v)` turns red, `invariant not satisfied before loop` under `vec_iter(v)`. "A `for` loop needs to know the iterator ends." Put it back: `all_positive`, written over the custom iterator, green.
- **An iterator that never ends** (one frame): `IterCtr` as an odometer wheel wrapping from `u64::MAX` to 0. Its `remaining()` is a ribbon whose far end is a sealed envelope: a `ProphecyGhost` holding its length. Each `next` swaps in a new envelope one shorter. The client `for x in iter: IterCtr::new()` with `#[verifier::exec_allows_no_decreases_clause]` and `assert(x == iter.index@ % (u64::MAX as int + 1))`: green. "A finite sequence of unknown length. Whatever length you imagine, nothing the program does ever contradicts it." Caption: *runs both ways too: `next_back` and `.rev()`; an iterator that hands out 42s from the front and 43s from the back uses two envelopes.*

**Terms introduced:** `IteratorSpecImpl`, `obeys_prophetic_iter_laws`, `remaining` (prophetic sequence), `decrease`, `peek` (named), type invariant (named), prophecy / `ProphecyGhost` (named), infinite iterator.

---

### 5.11 Functions as values *[pp. 233–239]*

**What the source covers:**
- Rust passes functions as values through `FnOnce`, `FnMut`, `Fn`. Verus reasons about their contracts with two spec functions: `call_requires(f, args)` (it's allowed to call `f` on `args`) and `call_ensures(f, args, output)` (`output` is a possible result). Arguments are always a tuple: `(50,)` is a 1-tuple. Aliases: `f.requires(args)`, `f.ensures(args, output)`.
- A call to a function value must meet its precondition. `higher_order_fn(f: impl Fn(u8) -> u8)` calling `f(50)` fails, even when `test` passes `double` (which requires `x < 128`), because `higher_order_fn` doesn't know that. Fix: `requires call_requires(f, (50,))`. To learn about the result: `requires forall|x, y| call_ensures(f, x, y) ==> y % 2 == 0` gives `ensures res % 2 == 0`.
- **Positive and negative:** `call_requires` is used positively ("`f` accepts this"); `call_ensures` on the left of `==>` ("whatever `f` returns satisfies …"). The tempting `requires call_ensures(f, args, expected)` only says `expected` is *a possible* output; `f` may be nondeterministic. Write `forall|ret| call_ensures(f, args, ret) ==> ret == expected`.
- **`vec_map`:** requires `f` accepts every element; ensures the same length and that each `result[i]` is a possible output of `f` on `v[i]` (`#[trigger] result[i]`). A loop with the matching invariants; `vec_map(&v, double)` on `[0, 10, 20]` gives `w[2] == 40`.

**Check:**
- `18_hof_fail.rs`: `error: Call to non-static function fails to satisfy \`callee.requires(args)\``, caret under `f(50)`; `3 verified, 1 errors`. Matches the source. **Pause beat 3 answer: fails.**
- `18b_hof_requires.rs`, `18c_hof_ensures.rs`, `18d_hof_aliases.rs` (the `.requires`/`.ensures` spelling): each `4 verified, 0 errors`.
- `18e_hof_caller_bad.rs` (new: `requires call_requires(f, (200,))`, then `higher_order_fn(double)`): `precondition not satisfied` at the call in `test`, `call_requires(f, (200,))` marked `failed precondition`. The obligation has moved to the caller, who can see `double`'s contract.
- `18f_hof_positive_ensures.rs` (new): with `requires call_requires(f, (50,)), call_ensures(f, (50,), 100)`, `ensures res == 100` fails (`postcondition not satisfied`); with `forall|ret| call_ensures(f, (50,), ret) ==> ret == 100` it verifies, and `test` passing `double` verifies. `18g_hof_positive_caller.rs`: a caller *can* establish `call_ensures(double, (50,), 100)` here (`double`'s `ensures` pins its result). So the source's "Verus may not even let you prove it" is about the caller in general; the sure failure is on the callee's side, which can't conclude anything from it.
- **Error in the source:** `vec_map` as printed (`19_vec_map_printed.rs`) has no `decreases` on its `while` loop: `error: loop must have a \`decreases\` clause` under `while j < v.len()`, with the `exec_allows_no_decreases_clause` help line. With `decreases v.len() - j` (`19b_vec_map.rs`): `8 verified, 0 errors`, but Verus prints low-confidence trigger notes for the two `call_requires` `forall`s (it chose `v[i]`). With `#![auto]` added to those (`19e_vec_map_screen.rs`): clean, `8 verified, 0 errors`. Use the `19e` version on screen.
- `19c_vec_map_big.rs` (new: `[0, 100, 200]` with `double`): `precondition not satisfied` at `vec_map(&v, double)`, the `forall … call_requires` marked `failed precondition`. `19d_vec_map_inv_noreq.rs` (the `call_requires` `forall` dropped from the loop invariant): `Call to non-static function fails to satisfy \`callee.requires(args)\`` under `f(v[j])`. Loop isolation again.

**How it plays in the video:**
- **Pause beat 3 (4 s countdown):**
  ```rust
  fn double(x: u8) -> (res: u8)
      requires 0 <= x < 128,
      ensures res == 2 * x,
  {
      2 * x
  }

  fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8) {
      f(50)
  }

  fn test() {
      higher_order_fn(double);
  }
  ```
  On screen: *`double` accepts 50, and `test` passes `double`. Does this verify?* Reveal: red, `Call to non-static function fails to satisfy \`callee.requires(args)\`` under `f(50)`.
- **Why** (one frame): `higher_order_fn`'s box with a parameter slot shaped like `impl Fn(u8) -> u8`, holding a blank contract card with a "?". `double` sits outside in `test`, with its full card. "`higher_order_fn` is checked once, for every function it could ever be handed. Some of them don't accept 50." The blank card gets slots: top `call_requires(f, (50,))`, bottom `call_ensures(f, args, ret)`. Type `requires call_requires(f, (50,)),`: green; now `test` must show `double` accepts 50, and it does: green. Swap in 200: red at the call in `test`. Caption: *`(50,)`: arguments always go in a tuple; this one has one element.*
- **What comes back** (one frame): add `forall|x, y| call_ensures(f, x, y) ==> y % 2 == 0` and `ensures res % 2 == 0`: green. Then the trap, side by side: left, `requires call_ensures(f, (50,), 100)` with `ensures res == 100`: red. Right, `forall|ret| call_ensures(f, (50,), ret) ==> ret == 100`: green. Picture for the left: `f(50)` as a fan of possible outputs, one of them 100, the others hidden. "The left says 100 is *a* possible answer. A function value might not be deterministic. Say instead: *whatever* it returns is 100." Caption: *`call_requires`: say it holds · `call_ensures`: put it left of `==>`.*
- **`vec_map`** (one frame): the contract card: `requires` every element is accepted (a row of ticks over `v`), `ensures` same length and each `result[i]` is a possible `f(v[i])` (arrows from each cell of `v` to the cell below in `result`, gold on `result[i]`). The loop with its invariant fills `result` left to right. `vec_map(&v, double)` on `[0, 10, 20]`: `w[2] == 40` green. Change 20 to 200: red at the call, the `forall … call_requires` marked `failed precondition`. "The function's contract travels with it into `vec_map`, and comes back out in the result."

**Terms introduced:** function value, `Fn` / `FnMut` / `FnOnce` (named), `call_requires`, `call_ensures`, `.requires` / `.ensures` (aliases), 1-tuple, nondeterministic function value, positive / negative position.

---

### 5.12 Closures *[pp. 240–241]*

**What the source covers:**
- A closure takes `requires` and `ensures` like any function: `|x: u8| -> (res: u8) requires 0 <= x < 128 ensures res == 2 * x { 2 * x }`. Its contract can be stated with `call_requires`/`call_ensures`, and it can be passed to `vec_map`.
- **Capture:** `FnOnce` (may call once; may move captured variables), `FnMut` (call many times through `&mut`; may borrow mutably), `Fn` (call many times through `&`; may borrow immutably). Verus handles moves and shared borrows (a captured value is what it was where the closure was created: `assert(x == 20)` inside the closure works) but not mutable borrows from the context, so it doesn't use `FnMut`'s extra capture power.

**Check:**
- `19b_vec_map.rs` / `19e`: `test_vec_map_with_closure` (the closure, the two `assert(forall …)` lines, and `vec_map(&v, double)` with `w[2] == 40`) and `example_closure_capture` verify.
- `add_k` in the same files (new, for the capture beat): `vec_map(v, |x: u8| -> (y: u8) requires x + k <= 255 ensures y == x + k { x + k })` with `k` captured from the parameter; `requires forall|i: int| 0 <= i < v.len() ==> v[i] + k <= 255`, `ensures … w[i] == v[i] + k`: verifies.
- `20_closure_noreq.rs` (closure without `requires`): `possible arithmetic underflow/overflow` under `2 * x`. `20d_closure_direct_call.rs` (calling the closure directly with 200): `Call to non-static function fails to satisfy \`callee.requires(args)\``. `20c_closure_noensures_caller.rs` (no `ensures`, `double(10)` then `assert(y == 20)`): `assertion failed`. A closure is opaque to its caller like any function.
- `20b_closure_fnmut.rs` (a closure that does `count = count + 1`): `error: Verus does not currently support closures capturing a mutable reference for variables of any mode`, caret under the assignment; no results line. Confirms the source's limitation, with the real message.

**How it plays in the video:**
- **A closure is a function with a contract** (one frame): the closure `double` with its `requires`/`ensures` written inline, drawn as a small function box with its own card. It's handed to `vec_map`: green, `w[2] == 40`. Drop its `requires`: red, overflow under `2 * x`. Call it directly with 200: red, the same `callee.requires(args)` message. "Inline or named, a function value comes with a card, and every call is checked against it."
- **Capture** (one frame): `add_k`: the closure reaches out of its box and picks up `k` from the surrounding function; its contract uses `k` (`requires x + k <= 255, ensures y == x + k`): green. "A captured value is frozen at the moment the closure is made, so its contract can talk about it like a constant." Then the three-trait table (`FnOnce` / `FnMut` / `Fn`, with *may call* and *may capture* columns), with a status chip on each row: moves ✓, shared borrows ✓, mutable borrows ✗. The ✗ row shows the red `Verus does not currently support closures capturing a mutable reference …` under `count = count + 1`.

**Terms introduced:** closure contract, capture (move / shared borrow / mutable borrow).

---

### 5.13 Strings *[pp. 242–243]*

**What the source covers:**
- `&str` and `String` have a view `x@ : Seq<char>`. A string literal is opaque by default: `assert(x@.len() == 11)` for `"hello world"` fails until `reveal_strlit("hello world")`; after it, `x.get_char(0)` is `'h'`. Equality of two equal literals needs no reveal. To relate a literal to a slice of another, reveal both (`"Hello"` and `"H"`). Operations come from `vstd::string`; `is_ascii()` enables cheap slicing (`substring_ascii`).

**Check:**
- `21_strings.rs` (`get_char`, `literal_eq`, `str_view`, the two-reveal `subrange`, and `test` with `is_ascii`/`substring_ascii`): `6 verified, 0 errors`. The source's `String::from_str(("ABC"))` has a stray pair of parentheses; harmless.
- `21b_strings_opaque.rs`: `assertion failed` under `x@.len() == 11`, as the source prints it.
- `21e_get_char_noreveal.rs` (new: `x.get_char(0)` with no reveal): `precondition not satisfied`, the `failed precondition` note pointing into `vstd/string.rs`: without the reveal, Verus can't show index 0 is in range.
- `21c_subrange_noreveal.rs` (the source's first `subrange`, no reveal): a `recommendation not met` note, then `assertion failed`. `21d_subrange_onereveal.rs` (revealing only `"Hello"`): still `assertion failed`. Revealing both is needed, as the source says.
- `21f_literal_neq.rs` (new): `assert("hello"@ != "world"@)` verifies without any reveal.

**How it plays in the video:**
- One frame. `"hello world"` drawn as a sealed packet with a lilac `x@ : Seq<char>` label. `assert(x@.len() == 11)`: red. `reveal_strlit("hello world")` unseals it into eleven character cells; the assert goes green; `get_char(0)` lights the `'h'` cell. Beside it, two sealed packets with the same text: `x@ == y@` green without opening them. "Literals stay sealed until a proof needs what's inside. Saying two of them are equal doesn't need that." Caption: *ASCII strings: `is_ascii()` unlocks fast slicing (`substring_ascii`).*

**Terms introduced:** `&str` view (`Seq<char>`), opaque literal, `reveal_strlit`, `is_ascii`.

---

### 5.14 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the envelope wired into `final(pair)` from the cold open:
  1. *`&mut` has two moments:* `old` going in, `final` at the end; a function that hands out a borrow promises where its final value lands.
  2. *Loops forget borrows too:* `after_borrow` and an invariant carry the connection; a borrow is done when nothing can write through it again.
  3. *Traits carry contracts:* every impl keeps them and may promise more, never demand more; a generic caller sees only the trait's.
  4. *Functions as values carry contracts:* `call_requires` says what `f` accepts, `call_ensures` what it may return; closures write `requires`/`ensures` inline.
- One-line tease, over the borrow checker's E0502 box: "Some Rust gets past the borrow checker only with `unsafe`: raw pointers, shared memory, threads. There the proof has to keep track of who owns what."
- End card: *Verified Rust · video 5 of 9*.

**Terms introduced:** none.

---

**Cut, and why:** the ownership rules beyond one line; `example_pattern` (the `match &mut` case, one more of "tracked inside one function"); the source's comment-by-comment derivations for `get_mut_fst_test` and `has_resolved` (shown as animated chains instead); the `has_resolved` container axioms beyond one caption, and containers of mutable references (the source defers them); `Bounded`/`Saturate` beyond one caption; `DeepView` beyond one caption; the `obeys_eq_spec`/`obeys_ord_spec` guards and external trait specifications (pointer only in these pages); `produces`, `as_ref`/`unref`, the type-invariant mechanics (`use_type_invariant`), `ExactSizeIterator`, the prophecy-swapping code in `next` (`tracked_swap`, `resolve_dependent`), `Iter42_43`'s code, and `DoubleEndedIteratorSpecImpl`/`peek_back` (not needed in the checks; one caption covers `.rev()`); `FnOnce`/`FnMut` beyond the capture table; `str_view`, `substring_ascii` code and the `vstd::string` API. These are API detail or repeats of a point already made. The time goes to the final-value envelope (the one new idea of `&mut`), to "a caller sees only the contract it can name" (tested by the generic-trait and higher-order pause beats), and to the list and iterator pictures, where final values become concrete as the code runs.

**Frame plan:**
- 5.1 Cold open — 2
- 5.2 What to carry in — 1
- 5.3 Borrows in contracts: `old` and `final` — 3
- 5.4 Returning a mutable borrow — 3
- 5.5 Borrowed data, loops, and when a borrow is done — 4 (pause beat 1)
- 5.6 Building a list from the root down — 2
- 5.7 Contracts on traits — 4 (pause beat 2)
- 5.8 Spec and proof functions in traits, and `View` — 2
- 5.9 `default_ensures` — 1
- 5.10 Iterators you write yourself — 3
- 5.11 Functions as values — 4 (pause beat 3)
- 5.12 Closures — 2
- 5.13 Strings — 1
- 5.14 Outro — 1
- **Total: 33 frames, ≈ 20 min**

---

## Part 6. Unsafe code, ownership and concurrency *[pp. 244–266]*

**Video:** "Ownership You Can't See" — video 6 of 9 · ≈ 19 min · ≈ 30 frames · pause beats: 3 (§6.4 reading an `InvCell` right after writing 13; §6.6 reading through a copy of a pointer after the memory is freed; §6.10 an `increment` that tries its compare-exchange once and commits)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part6/` (60 small files, each with its `.out`; `run.sh` runs them) with Verus 0.2026.12.05.6b7d896. Three of them (`00_plain_uaf.rs`, `37_plain_counting_to_2.rs`, `38_plain_reset_increment.rs`) are plain Rust, compiled with rustc 1.98.1 and run; the other 57 went through Verus. The output conventions of Parts 1–5 hold: no `note: verifying root module`, and `error: aborting due to N previous error(s)` after the results line. On screen, show only the error line, the caret line(s), any `failed …` / `at …` / `help:` label line, and the results line. Four shapes of message are new here. (1) Misusing a ghost permission token is a plain Rust ownership error (`error[E0382]: borrow of moved value` / `use of moved value`) on a value that doesn't exist at run time; like every borrow error it stops before the solver (no results line; cut rustc's `For more information …` line). (2) Using the *wrong* token, or a token in the wrong state, is `precondition not satisfied` with the `failed precondition` note pointing into `vstd/cell/…` or `vstd/simple_pptr.rs`. (3) Invariant blocks have their own messages: `open_atomic_invariant cannot contain more than one atomic operation`, `… cannot contain non-atomic operations`, `cannot show invariant holds at end of block`; sharing a non-thread-safe invariant across threads is Rust's `error[E0277]: … cannot be shared between threads safely`. (4) Logical atomicity adds `cannot show atomic update resolves at end of function`, `cannot show atomic postcondition holds at end of block` and `cannot show atomic update was committed`. The section's pages on pointers and concurrency are one paragraph each and point elsewhere; the `PCell`/`PPtr` and VerusSync material below was built from `vstd` (`vstd/cell/pcell.rs`, `vstd/cell/invcell.rs`, `vstd/simple_pptr.rs`, `vstd/invariant.rs`, `vstd/atomic.rs`) and from the Verus repository's `examples/` (`even_cell.rs`, `guide/interior_mutability.rs`, `guide/logatom.rs`, `helping.rs`, `state_machines/tutorial/counting_to_2.rs`), and each sub-section says so.

**The spine.** Ownership you can't see in the types. Rust's borrow checker proves memory safety by looking at types: one owner, many `&` or one `&mut`. Three kinds of code hide ownership from it: a `&Cell` whose contents change, a raw pointer that is `Copy`, and memory shared between threads. Verus's answer is the same each time: *move the ownership into something the checker can see.* First, a cell whose contents may be anything that obeys a rule (`InvCell`): a read gives "some value that satisfies the invariant". Then the central picture of the video: the data and the right to touch it travel separately. A `PCell` or `PPtr` is just an address; a **tracked ghost token** (`PointsTo`) carries the permission and the current contents, and Rust's own borrow checker polices the token. Use-after-free, double free and data races become `use of moved value`. Then tokens are locked in **invariants** to share them: a local invariant for one thread, an atomic invariant for many, opened for exactly one atomic step; and VerusSync turns a whole protocol into tokens handed to threads. The last third meets the one gap this leaves: a function like a compare-and-swap `increment` takes *several* atomic steps, so it can't be called while an atomic invariant is open. **Logical atomicity** lets it promise to behave as one step: the caller hands it a tracked **atomic update**, and the function opens it at exactly one point, the linearization point. The token motif (a small key card with a teal outline) is on screen in every section, so the viewer always sees who holds the key.

### 6.1 Cold open

**What the source covers:**
- The section's opening page: Rust patterns with "complex ownership": interior mutability (mutating through a shared `&T`), raw pointers (which need correct ownership handling to keep their safety contracts), and concurrency (objects owned by different threads that must coordinate).
- The cold open's code is built from `vstd`'s `simple_pptr` module (the source only links to it): a heap cell written, read, freed, then read again.

**Check:**
- `00_plain_uaf.rs` (plain Rust, rustc 1.98.1): `Box::into_raw(Box::new(5))`, `*p = 17`, `let x = *p`, `drop(Box::from_raw(p))`, `let y = *p`, all inside `unsafe { … }`. Compiles with no warning. Release build prints `17 0`, debug build prints `17 2`: the read after free returns garbage, and different garbage per build.
- `21_pptr_uaf.rs`, the same program with `PPtr`, exactly:
  ```rust
  fn main() {
      let (p, Tracked(mut perm)) = PPtr::<u64>::new(5);
      p.write(Tracked(&mut perm), 17);
      let x = p.read(Tracked(&perm));
      let v = p.into_inner(Tracked(perm)); // free
      let y = p.read(Tracked(&perm));      // read after free
  }
  ```
  Result:
  ```
  error[E0382]: borrow of moved value: `perm`
    --> 21_pptr_uaf.rs:10:28
     |
   6 |     let (p, Tracked(mut perm)) = PPtr::<u64>::new(5);
     |                     -------- move occurs because `perm` has type `vstd::simple_pptr::PointsTo<u64>`, which does not implement the `Copy` trait
  ...
   9 |     let v = p.into_inner(Tracked(perm)); // free
     |                                  ---- value moved here
  10 |     let y = p.read(Tracked(&perm));      // read after free
     |                            ^^^^^ value borrowed here after move
  ```
  No results line. No `unsafe` block is needed anywhere in the Verus version.
- `21d_pptr_cold_fixed.rs` (the last line removed, plus `assert(x == 17 && v == 17)` and an `external_body` printer): `1 verified, 0 errors`; with `--compile` the binary prints `17 17`.

**How it plays in the video:**
- A plain Rust editor: the six-line `unsafe` program. A heap box drawn on the right holding `5`, then `17`; `drop(Box::from_raw(p))` turns the box to rubble, but the arrow `p` still points at it. The terminal prints `17 0`; a second tab labelled *debug build* prints `17 2`. "It compiles. It runs. The last read is of memory that's been handed back, and what it returns depends on the build."
- The same program in `verus!`, now with `PPtr`. Beside the arrow `p`, a small teal-outlined key card labelled `perm: PointsTo<u64>` holding `17`. `into_inner` takes the card away (it slides into the function and vanishes with the box). The next line reaches for the card: red, the E0382 box with its three labels lined up on lines 6, 9 and 10. "The bug is caught by Rust's own borrow checker, on a value that doesn't exist when the program runs."
- Delete the last line: green; `--compile`; the card fades out of the picture (ghost erasure), the binary prints `17 17`. "Same pointer, same memory, no run-time checks. The permission to touch the memory was carried separately, and checked."
- Beat: "This video is about Rust whose ownership doesn't show in the types: cells you can write through a shared reference, raw pointers, and memory shared between threads. Verus makes that ownership visible again." Title card: **Ownership You Can't See** · Verified Rust · video 6 of 9.

**Terms introduced:** permission token (named), use-after-free.

---

### 6.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- Every snippet on this frame comes from files that verify here: the contract card from `01_invcell_memo.rs` (`expensive_computation`, `ensures res == result_of_computation()`), the `&mut` line and the loop from `34b_plain_increment_alone.rs`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts:* the contract card, `requires` on top ("what callers must promise"), `ensures` below ("what the function promises"). "A caller sees the card, never the body."
  2. *Three modes:* lilac spec (what's true), teal proof (why), blue exec (does the work). "Spec and proof are ghost: checked, then erased."
  3. *Rust ownership:* a value with one owner; a move hands it on and the old name is dead; at any moment either many `&` or one `&mut`. "The borrow checker enforces this before anything runs, and Verus keeps every rule."
  4. *A shared reference is its value:* `&x` drawn as a window onto `x`, with a lock icon. "To Verus, a `&T` is just the `T` it points to, and while the borrow lasts, that value can't change." (This tile is the one the next section breaks.)

**Terms introduced:** none new (contract, mode, ghost, ownership, `&`/`&mut` restated).

---

### 6.3 A shared reference that changes *[pp. 244–246]*

**What the source covers:**
- **Interior mutability:** a Rust pattern in which the contents of a value can be changed through a shared borrow `&` (here called a "shared" rather than an "immutable" borrow). `Cell` and `RefCell` are the usual examples.
- **The key problem:** Verus's SMT encoding assumes a value of type `&T` never changes, yet the contents of a `&Cell<T>` can. So the encoded "value" of a cell must not depend on its contents: it is only a unique identifier for the cell, like a pointer's address. Consequence: spec equality on cells compares *which cell*, never the contents, unlike Rust's `==` on `Cell`, which compares contents.
- **Two approaches:** (1) model a read from the cell as receiving *some* value of the type, nondeterministically, and narrow it down with a **data invariant** on what the cell may hold; (2) track the exact value with `tracked` ghost code. Sophisticated (especially concurrent) structures need both.

**Check:**
- `15_std_cell.rs` (Rust's own `std::cell::Cell`: `new`, `set` through one `&`, `get` through another): four errors, starting `` error: `core::cell::Cell` is not supported (note: you may be able to add a Verus specification to this type with the `external_type_specification` attribute) … ``, then one each for `new`, `set`, `get`. So `vstd` provides its own cells; the video uses those and never shows `std::cell::Cell` in `verus!`.
- `12_pcell_equality.rs` (with `vstd::cell::pcell::PCell`): `assert(a == a)` verifies; after `a.write(Tracked(&mut perm_a), 13)`, `assert(a == a_before)` (a ghost copy taken before the write) verifies, and `perm_a.value() == 13` verifies; in a second function two cells both made with `PCell::new(5u64)` give `assertion failed` under `a == b`; `1 verified, 1 errors`. Confirms "a cell's value is its identity": writing doesn't change the cell, two cells with equal contents aren't equal.
- The source writes `===` for spec equality; `==` in `assert` means the same thing here and is what the screen uses (as in Part 5).

**How it plays in the video:**
- **The contradiction** (one frame): tile 4 from the refresher comes back, `&x` with its lock. Beside it, a Rust `Cell` drawn as a box with a little hatch: two references `r1`, `r2` look at it; `r1.set(13)` opens the hatch and swaps the contents. The lock on the window cracks. "Rust allows this: it's called interior mutability. But Verus assumes what's behind a `&` never changes. Both can't be true of the contents." Resolution: the box's contents slide out of the picture into a separate tray; what's left in the window is just a number plate, `id: #1`. "So in a proof, a cell *is* its identity. Like a pointer, it says where, not what." One grey caption: *Rust's own `Cell` isn't supported inside `verus!`; `vstd` provides cells built for proofs.*
- **Two consequences, then two roads** (one frame): two plates `#1` and `#2`, both trays holding 5: `assert(a == b)` red ("same contents, different cells"). After writing 13 into `#1`'s tray, `assert(a == a_before)` green ("the cell didn't change; only what's inside did"). Then a fork in the road, two signposts: *a rule about what's inside* (any value, as long as it obeys the rule) and *a key that knows exactly what's inside* (tracked ghost state). "Verus offers both. We take them in that order."

**Terms introduced:** interior mutability, cell identity, data invariant (named), tracked ghost state (named).

---

### 6.4 A rule about what's inside: `InvCell` *[pp. 246–248]*

**What the source covers:**
- **Memoization:** compute an expensive value once, store it in a cell initialised to `None`, and on later calls return the stored `Some(x)`. Correctness doesn't depend on predicting which case a call takes, only on knowing it takes *one* of them. So the cell gets a data invariant: the contents are `None`, or `Some(x)` with `x` the right answer.
- **`InvCell<T, Pred>`** from `vstd`: `Pred` implements `Predicate<T>`, a boolean predicate on `T` (the invariant). `InvCell::new(val, Ghost(pred))` requires `val` to satisfy it. Every write must satisfy it (`cell.inv(val)`); every read is known to satisfy it.
- The example:
  ```rust
  spec fn result_of_computation() -> u64 { 2 }

  fn expensive_computation() -> (res: u64)
      ensures res == result_of_computation(),
  {
      1 + 1
  }

  struct MemoizedCellInvariant;
  impl Predicate<Option<u64>> for MemoizedCellInvariant {
      closed spec fn predicate(&self, v: Option<u64>) -> bool {
          match v {
              Option::Some(i) => i == result_of_computation(),
              Option::None => true,
          }
      }
  }

  fn memoized_computation(cell: &InvCell<Option<u64>, MemoizedCellInvariant>) -> (res: u64)
      ensures res == result_of_computation(),
  {
      let c = cell.get();
      match c {
          Option::Some(i) => i,
          Option::None => {
              let i = expensive_computation();
              cell.replace(Option::Some(i));
              i
          },
      }
  }
  ```
- *From `vstd` (`vstd/cell/invcell.rs`):* the doc example with a `spec_fn` predicate, `InvCell::<u64, spec_fn(u64) -> bool>::new(5, Ghost(|v: u64| v == 5 || v == 13))`, and the contracts: `set`/`replace` require `self.inv(val)`, `get` ensures `self.inv(val)`. `InvCell` itself is written in verified Verus on top of `PCell` and a `LocalInvariant` (§6.5, §6.7).

**Check:**
- `01_invcell_memo.rs` (the source's example file): `2 verified, 0 errors`. `01b_invcell_memo_client.rs` (a client: `InvCell::new(Option::None, Ghost(MemoizedCellInvariant))`, two calls, `assert(a == 2 && b == 2)`): `3 verified, 0 errors`; compiled, it prints `2` twice. `01c_invcell_memo_screen.rs` (the screen version above: comments dropped, the `Some` arm on one line, imports `vstd::cell::invcell::InvCell` and `vstd::predicate::Predicate`): `3 verified, 0 errors`.
- `02_invcell_read_after_write.rs`, exactly:
  ```rust
  fn main() {
      let cell = InvCell::<u64, spec_fn(u64) -> bool>::new(5, Ghost(|v: u64| v == 5 || v == 13));
      let r1 = &cell;
      let r2 = &cell;
      r1.set(13);
      let y = r2.get();
      assert(y == 13);
  }
  ```
  `error: assertion failed` under `y == 13`; `0 verified, 1 errors`. **Pause beat 1 answer: fails.** `02b_invcell_read_inv.rs` (the same with `assert(y == 5 || y == 13)`): `1 verified, 0 errors`.
- `03_invcell_bad_write.rs` (`cell.set(7)`): `precondition not satisfied` under the call, note into `vstd/cell/invcell.rs`. `03b_invcell_bad_init.rs` (`new(7, …)`): the same at `InvCell::…::new(…)`.
- `04_invcell_memo_weak.rs` (predicate's `Some(i)` arm weakened to `true`): `postcondition not satisfied`, `failed this postcondition` under `res == result_of_computation()`, `at the end of the function body` under the `match`; `1 verified, 1 errors`. `04b_invcell_memo_wrong_store.rs` (storing `Some(i + 1)`): `precondition not satisfied` at `cell.replace(…)`. The invariant does the work in both directions.
- `05_invcell_threads.rs` (an `Arc<InvCell<…>>` handed to `vstd::thread::spawn`): `` error[E0277]: `LocalInvariant<…>` cannot be shared between threads safely `` (help line: `Sync` is not implemented, within `InvCell<…>`). Production note for §6.7: an `InvCell` stays on one thread.
- The source links `InvCell` and `PCell` at `vstd::cell::…`; in this `vstd` those top-level types are deprecated (`16_old_pcell_deprecated.rs`: verifies with `use of deprecated struct \`vstd::cell::PCell\`: use \`vstd::cell::pcell::PCell\` or \`vstd::cell::pcell_maybe_uninit::PCell\` instead`). The source's example code already imports `vstd::cell::invcell::*`; the screen code uses `vstd::cell::invcell::InvCell` and `vstd::cell::pcell::PCell`.

**How it plays in the video:**
- **Memo with a rule** (one frame): the memo code, lilac `result_of_computation` and the `Predicate` impl on top, blue `memoized_computation` below. The cell drawn as a box with a rule engraved on its lid: *None, or Some(the right answer)*. Two calls animate: first call finds `None` (a dotted path to `expensive_computation`, then `Some(2)` goes in through the lid, the rule checking it at the slot); second call finds `Some(2)` and returns it. Green. "It doesn't matter which path a call takes. Either way the answer is right, because of what the cell is allowed to hold."
- **Pause beat 1 (4 s countdown):** the `02` program on screen, with the cell drawn with its lid rule `v == 5 || v == 13`. On screen: *You just wrote 13 through `r1`. Does `assert(y == 13)` verify?* Reveal: red, `assertion failed` under `y == 13`.
- **Why** (one frame): the read drawn as a hand going into the box and coming out with a sealed chip stamped only with the lid's rule: *5 or 13*. "A read from an `InvCell` gives you *some* value that obeys the rule. Nothing more. To the proof, a shared reference can't have changed, so it can't remember what you wrote." Change the assert to `y == 5 || y == 13`: green. Then the other side of the deal, two quick red beats: `cell.set(7)` stopped at the lid's slot (`precondition not satisfied`), and the memo's rule weakened to `Some(_) => true` makes `memoized_computation` red (`postcondition not satisfied`). "Every write must obey the rule. In exchange, every read is guaranteed to." Caption: *the rule is all you know; make it say what you need.*

**Terms introduced:** memoization, `InvCell`, `Predicate`, data invariant, nondeterministic read.

---

### 6.5 The key travels separately: `PCell` *[p. 248 heading, p. 249; content from `vstd`]*

**What the source covers:**
- The source gives only a heading ("Tracked ghost state with `PCell`") and a one-paragraph page of links: `PCell` for cells, `PPtr` for fixed-size heap allocations, `vstd::raw_ptr` for general `*mut T` / `*const T`.
- *From `vstd` (`vstd/cell/pcell.rs` and its docs):* `PCell<T>` ("permissioned cell") is the most primitive Verus cell, a replacement for `UnsafeCell`, with no run-time checks. Access needs a **ghost permission token** `PointsTo<T>`: `perm.id()` names the cell it belongs to (`cell.id()`), `perm.value()` is the current contents. `PCell::new(v)` returns `(cell, Tracked(perm))` with `perm.id() == cell.id()` and `perm.value() == v`. `write` needs `Tracked<&mut PointsTo<T>>` (requires `self.id() == old(perm).id()`, ensures the new value); `read`/`borrow` need `Tracked<&PointsTo<T>>`; `into_inner` consumes the token. `PCell` is always `Send` and `Sync`; it is the token whose marker traits matter ("it doesn't matter if you move the bytes to another thread if you can't access them"). `PCell`'s few primitive operations are `external_body` (trusted); `InvCell` is verified on top of it.
- **`tracked`:** the token is ghost (erased, no run-time representation) but, unlike a spec value, it is checked by Rust's ownership and borrow checker: it can be moved, borrowed and consumed, never copied.

**Check:**
- `10_pcell_ok.rs`, exactly as on screen:
  ```rust
  fn main() {
      let (cell, Tracked(mut perm)) = PCell::new(5u64);
      assert(perm.id() == cell.id());
      assert(perm.value() == 5);

      let r1 = &cell;
      let r2 = &cell;
      r1.write(Tracked(&mut perm), 13);
      let y = r2.read(Tracked(&perm));
      assert(y == 13);

      let x = cell.into_inner(Tracked(perm));
      assert(x == 13);
  }
  ```
  `1 verified, 0 errors`. The same two-reference program as the pause beat, and this time `y == 13` verifies: the token carries the exact value.
- `11_pcell_wrong_token.rs` (`a.write(Tracked(&mut perm_b), 13)` with `b`'s token): `precondition not satisfied` under the call, note into `vstd/cell/pcell.rs`.
- `14_pcell_dup_token.rs` (`let tracked t1 = perm; let tracked t2 = perm;`): `` error[E0382]: use of moved value: `perm` `` (``move occurs because `perm` has type `vstd::cell::pcell::PointsTo<u64>`, which does not implement the `Copy` trait``).
- `13_pcell_ghost_not_tracked.rs` (`let ghost g = perm;` then `assert(g.value() == 5)` and `cell.read(Tracked(&g))`): the assert is fine, the read is `error: expression has mode spec, expected mode proof` under `&g`. A ghost copy can describe the token; only the tracked token itself is a permission.

**How it plays in the video:**
- **Two things, not one** (one frame): `PCell::new(5u64)` splits into two objects that fly apart: a blue box with a number plate `cell.id() = #1` and no visible contents, and a teal-outlined key card `perm` reading *for #1 · holds 5*. "The cell is just an address. The token says which cell it opens and what's inside." The `10` program runs: `r1.write(Tracked(&mut perm), 13)` presents the key (held, not handed over: `&mut`) and the card's *holds* line changes to 13; `r2.read(Tracked(&perm))` shows the key (`&`) and reads 13; `assert(y == 13)` green. A small inset of the pause-beat program, red, beside it. "With a rule, a read gave you *something* allowed. With the key, you know exactly what's there."
- **A new mode: tracked** (one frame): the three mode chips from the refresher gain a fourth label beside teal proof: *tracked — ghost, but owned*. Three cards: `let ghost g = perm;` (a photocopy of the key, grey; `assert(g.value() == 5)` green; `cell.read(Tracked(&g))` red, `expression has mode spec, expected mode proof`: "a photo of a key doesn't open the door"); `let tracked t2 = perm;` twice (red E0382, "a key can be handed on, never duplicated"); `a.write(Tracked(&mut perm_b), 13)` (red `precondition not satisfied`, "the key for `#2` doesn't open `#1`"). "Tracked ghost state is checked by the borrow checker you already know, then erased."
- **What it costs at run time** (one frame): `--compile`; every teal key card fades; the cell is left as a bare `UnsafeCell` drawn as an open box. Caption: *no run-time checks, no lock, no counter: the checking all happened before.* A small orange padlock on `PCell`'s three primitive operations, with the caption *trusted core: a few lines; `InvCell` is built and verified on top.* "That's why a `PCell` can even cross threads: moving the bytes doesn't matter if you can't touch them without the key."

**Terms introduced:** `PCell`, permission token, `PointsTo`, `id()`, `value()`, `tracked` mode, `Tracked(…)`, `let tracked`, `Ghost(…)` vs `Tracked(…)`.

---

### 6.6 Pointers: `PPtr` *[p. 249; content from `vstd`]*

**What the source covers:**
- The one line: for pointers to fixed-size heap allocations, see `PPtr`; for general `*mut T` / `*const T`, see `vstd::raw_ptr`.
- *From `vstd` (`vstd/simple_pptr.rs` and its docs):* `PPtr<V>` ("permissioned pointer") wraps a raw pointer to a heap-allocated `V`. It is just its `usize` address and is `Copy`; what matters is the token `PointsTo<V>`, which tracks `perm.pptr()` (the pointer it belongs to) and `perm.mem_contents()`: `MemContents::Uninit` or `MemContents::Init(v)`. Read access to the token (`&PointsTo<V>`) lets you read; mutable access lets you write; full ownership lets you free. API: `PPtr::empty()` (uninitialised; ensures `pt.1@.pptr() == pt.0`, `pt.1@.is_uninit()`), `new(v)`, `write` (needs `V: Copy`), `read` (requires `perm.pptr() == self`, `perm.is_init()`), `put`/`take`, `free` (requires `perm.is_uninit()`), `into_inner` (take and free). The docs' two "incorrect usage" examples: read-after-free (rejected by the ownership checker) and reading `p` with `q`'s token (rejected by `read`'s precondition). `PPtr` used to be a trusted primitive; it is now implemented and verified on top of `vstd::raw_ptr`, which models Rust's pointer semantics more precisely (provenance, typed points-to, separate deallocation permission). The docs relate `PointsTo` to separation logic's points-to, *ptr ↦ value*.

**Check:**
- `20_pptr_ok.rs`, as on screen:
  ```rust
  fn main() {
      let (p, Tracked(mut perm)) = PPtr::<u64>::empty();
      assert(perm.pptr() == p);
      assert(perm.is_uninit());

      p.write(Tracked(&mut perm), 17);
      assert(perm.value() == 17);

      let x = p.read(Tracked(&perm));
      assert(x == 17);

      let v = p.take(Tracked(&mut perm));
      assert(perm.is_uninit());
      p.free(Tracked(perm));
  }
  ```
  `1 verified, 0 errors`. The `vstd` docs wrap their example in `unsafe { … }`; it isn't needed (none of the check files use it).
- `21b_pptr_free_needs_uninit.rs` (write 17, then `free` directly): `precondition not satisfied` under `p.free(…)`, note into `vstd/simple_pptr.rs`: `free` requires the contents to be moved out first (`take`), or use `into_inner`, which does both.
- `23_pptr_uninit_read.rs` (`empty()` then `read`): `precondition not satisfied` under `p.read(…)`.
- `22_pptr_mixed.rs` (two pointers, `p.read(Tracked(&perm_q))`): `precondition not satisfied`. Same lesson as `11`; production note only.
- `24_pptr_copy.rs`, exactly:
  ```rust
  fn main() {
      let (p, Tracked(perm)) = PPtr::<u64>::new(5);
      let p2 = p;                       // the pointer is Copy
      let v = p.into_inner(Tracked(perm));
      let w = p2.read(Tracked(&perm));
  }
  ```
  `` error[E0382]: borrow of moved value: `perm` `` with `value moved here` under `perm` in `into_inner` and `value borrowed here after move` under `&perm` in `p2.read`. No results line. **Pause beat 2 answer: rejected.**
- `25_pptr_double_free.rs` (`free` twice): `` error[E0382]: use of moved value: `perm` ``. `21c_pptr_uaf_free.rs` (free, then read): `borrow of moved value`.
- `vstd::raw_ptr` is named only; nothing from it goes on screen.

**How it plays in the video:**
- **The life of a heap cell** (one frame): a horizontal timeline under the `20` program. The key card's *holds* line runs `Uninit` → `Init(17)` → `Init(17)` → `Uninit` → (card handed to `free`, gone). Each call shows which grip it needs on the card: `write` a hand holding it (`&mut`), `read` a glance (`&`), `free` handing it over (move). Two red beats on the same timeline: `read` straight after `empty()` (card says `Uninit`: `precondition not satisfied`) and `free` while it still holds 17 (red: "move the value out first"). "The token doesn't just say *you may*; it says what's there. Reading uninitialised memory and leaking a value on free are both contract failures."
- **Pause beat 2 (4 s countdown):** the `24` program. The arrow `p` is drawn, then `p2` as a second identical arrow ("a pointer is just an address, and it's `Copy`"); one key card. On screen: *`p2` is a copy of `p`. Free through `p`, read through `p2`. Does Verus accept it?* Reveal: red, the E0382 box: `value moved here` at `into_inner`, `value borrowed here after move` at `p2.read`.
- **Why** (one frame): two arrows, one key. "Copying the pointer copies the address. It doesn't copy the key, and there's only ever one." Then the table that sums up the section, three rows with Rust's C-style bug on the left and what Verus says on the right: *use after free* → `borrow of moved value`; *double free* → `use of moved value`; *wrong pointer's permission* → `precondition not satisfied`. Grey caption: *for general `*mut T` and `*const T`, `vstd::raw_ptr` uses the same idea, with more detail about how real pointers work.*

**Terms introduced:** `PPtr`, `MemContents` (`Uninit` / `Init`), `empty` / `write` / `read` / `take` / `free` / `into_inner`, `vstd::raw_ptr` (named), points-to (named).

---

### 6.7 Locking a key in a box: invariants *(from `vstd` and examples; the invariant types the source uses on pp. 251, 263–266)*

**What the source covers:**
- The section text uses `AtomicInvariant` and `open_atomic_invariant!` in its logical-atomicity clients without introducing them; the section's opening says concurrent objects owned by different threads "may need to coordinate". This sub-section introduces just enough to make those pages make sense.
- *From `vstd/invariant.rs` and `examples/even_cell.rs`:* an invariant is a tracked object that *owns* a value (often a permission token) together with a rule (`InvariantPredicate::inv(constant, value)`) and a namespace number. `LocalInvariant` for one thread, `AtomicInvariant` for sharing between threads. `open_local_invariant!(inv => x => { … })` / `open_atomic_invariant!(…)` take the value out for the duration of a block, which must put back a value that satisfies the rule. An atomic invariant's block may contain at most one atomic operation. `even_cell.rs` is a `PCell<u8>` whose token lives in a `LocalInvariant` with the rule "initialised and even"; `add_2` opens it, `take`s, adds 2 (wrapping 254 to 0), `put`s back. That is exactly how `InvCell` is built.
- *From `vstd/atomic.rs`:* `PAtomicU64` with its token `PermissionU64` (`perm@.patomic`, `perm@.value`; `perm.is_for(var)`, `perm.points_to(v)`); every operation (`load`, `store`, `compare_exchange_weak`, `fetch_add_wrapping`, …) is marked `#[verifier::atomic]` and takes the token.

**Check:**
- `30_local_inv_even_cell.rs` (the example as is): `2 verified, 0 errors`.
- `31_atomic_inv_ok.rs` (an `EvenInv` rule `perm.id() == id && perm.value() % 2 == 0`; `set_to_four` does one `store(…, 4)` inside `open_atomic_invariant!`; `read_even` does one `load` and ensures `r % 2 == 0`): `3 verified, 0 errors`.
- `33_atomic_inv_break.rs` (`store(…, 3)`): `error: cannot show invariant holds at end of block`, caret under the whole `open_atomic_invariant!` block; `1 verified, 1 errors`.
- `32b_atomic_inv_two_stores.rs` (`store 2` then `store 4` in one block): `error: open_atomic_invariant cannot contain more than one atomic operation`, caret over the block; no results line. `32_atomic_inv_two_ops.rs` (`load`, then `store(…, x.wrapping_add(2))`): `error: open_atomic_invariant cannot contain non-atomic operations`, with `non-atomic here` under `x.wrapping_add(2)` (any ordinary exec call counts).
- `35_threads_atomic_inv.rs`, the screen version for threads (a `Shared { var: PAtomicU64, inv: Tracked<AtomicInvariant<int, PermissionU64, EvenInv>> }` in an `Arc`; `add_two` opens the invariant around one `fetch_add_wrapping(…, 2)`; `main` spawns a thread with `vstd::thread::spawn` and both threads call `add_two`): `2 verified, 0 errors`. The wrap-around case is covered: 2^64 is even.
- `35b_threads_local_inv.rs` (the same with `LocalInvariant`): `` error[E0277]: `vstd::invariant::LocalInvariant<…>` cannot be shared between threads safely ``, caret under the closure passed to `spawn`. Rust's `Sync` check does the work.

**How it plays in the video:**
- **A key in a box** (one frame): the `even_cell` picture: the `PCell` box with its key card, and the card going into a glass case engraved with a rule, *initialised and even*. `add_2` (blue, ten lines) opens the case (`open_local_invariant!`), takes the card, `take`s 4, `put`s 6, puts the card back; the rule glows green as the case closes. "An invariant owns the key, and anyone may borrow it for a moment, as long as the rule holds when they give it back." Reveal: the case-and-cell pair shrinks and slots into the outline of an `InvCell` from §6.4. "That's all an `InvCell` is: a `PCell` whose key is locked in an invariant. It's written and verified in Verus, in `vstd`."
- **Across threads** (one frame): `35`: two threads drawn as two lanes, both holding an `Arc` to the same `Shared`; the case is now gold-rimmed (*atomic invariant*). Each lane opens the case, does one `fetch_add_wrapping(…, 2)`, closes it: green. Swap the case for a `LocalInvariant`: red E0277 at `spawn`, `cannot be shared between threads safely`. "A local invariant can be opened at any time by its one thread. An atomic one can be shared, and that costs something."
- **The price: one step** (one frame): inside the gold case, the block `store 2; store 4`: red, `open_atomic_invariant cannot contain more than one atomic operation`. "Another thread could look between the two steps, and see the case open. So an atomic invariant may be opened only around a single atomic operation." One more red beat: `store 3`: `cannot show invariant holds at end of block` ("and the rule must hold when it closes"). A teal chip on `store`: `#[verifier::atomic]`. Caption: *every `PAtomicU64` operation is one atomic step and takes the `PermissionU64` token.*

**Terms introduced:** invariant (owning a token), `InvariantPredicate`, `LocalInvariant`, `AtomicInvariant`, `open_local_invariant!` / `open_atomic_invariant!`, namespace (named), `PAtomicU64` / `PermissionU64`, `#[verifier::atomic]`, `Send`/`Sync` (restated).

---

### 6.8 A protocol made of tokens: VerusSync *[p. 250; content from `examples/state_machines`]*

**What the source covers:**
- One paragraph: the **VerusSync** framework verifies programs that need a nontrivial ownership discipline, including multi-threaded code and nontrivial uses of pointers and unsafe cells; it is covered in its own documentation.
- *From `examples/state_machines/tutorial/counting_to_2.rs` and its plain-Rust twin `unverified_counting_to_2.rs`:* two threads each `fetch_add(1)` an atomic `u32` that starts at 0; after joining both, the main thread asserts it is 2. The verified version declares a `tokenized_state_machine!` `X` with fields `counter: int`, `inc_a: bool`, `inc_b: bool` (each `#[sharding(variable)]`: one token per field), an `#[invariant]` `counter == (if inc_a {1} else {0}) + (if inc_b {1} else {0})`, transitions `tr_inc_a` (`require(!pre.inc_a); update counter = pre.counter + 1; update inc_a = true;`) and `tr_inc_b`, and a `property!` `finalize` (with `inc_a` and `inc_b` both true, `counter == 2`). Each transition comes with an `#[inductive(…)]` proof that it preserves the invariant (empty bodies here). `X::Instance::initialize()` returns the instance and three tokens; the `counter` token lives in the atomic's invariant (`AtomicU32<_, X::counter, _>`); `inc_a` moves into thread 1 and `inc_b` into thread 2; each thread's `atomic_with_ghost!(… => fetch_add(1); ghost c => { … tr_inc_a(&mut c, &mut token); })` updates the real atomic and the ghost tokens in one step, and returns its token when joined; `finalize(&c, &inc_a_token, &inc_b_token)` then gives `x == 2`.

**Check:**
- `37_plain_counting_to_2.rs` (plain Rust, rustc): compiles, runs, the `assert!(val == 2)` passes (exit 0).
- `36_verussync_counting_to_2.rs` (the example as is): `6 verified, 0 errors`, plus rustc's `module \`X\` should have a snake case name` warning (hide it on screen, or rename to `x`).
- `36b_verussync_no_require.rs` (`require(!pre.inc_a)` removed from `tr_inc_a`): ``error: could not show invariant `main_inv` on the `post` state``, caret under `#[inductive(tr_inc_a)] fn tr_inc_a_preserves …`; `5 verified, 1 errors`. Without the guard, thread A could count twice.
- `36c_verussync_no_finalize.rs` (the `finalize` call removed): `assertion failed` under `x == 2`; `5 verified, 1 errors`. The tokens are what carry the fact.
- Only the state machine's `fields`, `#[invariant]` and one `transition!` go on screen (excerpts of `36`); the 200-line program is not shown.

**How it plays in the video:**
- **A protocol on paper** (one frame): the plain-Rust two-thread program on the left (two lanes, each `fetch_add(1)`, then `assert!(val == 2)`), green from rustc but with a grey caption *a test, not a proof*. On the right, lilac: the state machine's three fields and its invariant, then `tr_inc_a` in four lines. "Write the protocol down as a little state machine: what the shared state is, which steps are allowed, and the rule every step must keep." Verus checks each step against the rule: remove `require(!pre.inc_a)` and the `#[inductive(tr_inc_a)]` proof turns red, `could not show invariant \`main_inv\` on the \`post\` state`. "Without the guard, one thread could count twice."
- **The protocol, handed out as keys** (one frame): `initialize()` drops three key cards: `counter` (slides into the atomic's gold case), `inc_a` and `inc_b` (one into each thread lane). In each lane, one `atomic_with_ghost!` step does the real `fetch_add(1)` and, in the same step, the ghost transition: the lane's card flips from `false` to `true`, the counter card ticks up. Both lanes hand their cards back at `join`; `finalize` takes the three cards and stamps `x == 2` green. Remove the `finalize` line: red `assertion failed`. "Each thread holds the key to its own part of the protocol. Put the keys back together and the protocol tells you the total." Caption: *VerusSync: a state machine whose fields are split into tokens, one per part of the shared state.*

**Terms introduced:** VerusSync, tokenized state machine (`tokenized_state_machine!`), shard / token per field, transition, inductive invariant, `atomic_with_ghost!` (named).

---

### 6.9 Logical atomicity: many steps that act as one *[pp. 251–254]*

**What the source covers:**
- **Logical atomicity** is a proof technique that treats an exec function as if it ran in one atomic step, even though it performs several atomic operations inside, so that it can be called while an atomic invariant is open. **Marked experimental**: implemented and tested, but still being developed; details may change.
- **Running examples** (plain Rust): `reset(var: &AtomicU64)` stores 0 (one atomic operation, so it is physically atomic: `#[verifier::atomic]` would do instead); `increment(var: &AtomicU64) -> u64` loads, then retries `compare_exchange_weak(curr, curr + 1)` in an unbounded loop until it succeeds, returning the old value. Observationally it is one atomic operation.
- **Linearization point (LP):** the single atomic step at which the function's effect happens; for `increment`, the successful `compare_exchange_weak`. Finding it is the first step of the proof.
- **Atomic pre- and postcondition** describe the state just before and just after the LP, alongside the ordinary ones: four moments in time: function pre (at entry), atomic pre (just before the LP), atomic post (just after), function post (at return).
- **Atomic update (AU):** a tracked ghost object that stands for the LP. The caller (client) constructs it; the callee (library) opens it.
- **The abort case:** opening an AU at the LP consumes it, but `increment` also needs to read the atomic before the LP (the initial load, the failed compare-exchanges). So an AU can be opened and either **committed** (prove the atomic post at the LP) or **aborted** (re-establish the atomic pre and get the AU back, to open again later).
- **Helping:** in lock-free algorithms one process may finish another's operation, so one function's LP happens on another thread. An AU can be sent to another thread through an `AtomicInvariant` and taken out there; the same invariant reports back that it was committed. `examples/helping.rs`: a flag whose logically atomic `flip`, called by two threads at once, logically flips twice while the physical bit doesn't change.
- **Related work:** two styles of logical atomicity in the literature; an older higher-order "ghost callback" encoding exists in `vstd::logatom`, verbose and too weak for these two examples; Verus follows the atomic specifications verified in a separation-logic framework.

**Check:**
- `38_plain_reset_increment.rs` (plain Rust, rustc; the source's two functions, four threads × 1000 `increment`s from 3, then `reset`): prints `4003`, then `0`. Calling `increment` on `u64::MAX`: the debug build panics (`attempt to add with overflow` at `curr + 1`); the release build prints `18446744073709551615`. The verified version's spec uses `wrapping_add(1)`; the source's plain Rust says `curr + 1`. On screen keep the plain panel exactly as checked (`curr + 1`) and say nothing about overflow there.
- `34b_plain_increment_alone.rs` (new: an *ordinary* verified `increment_plain(var, Tracked(perm): Tracked<&mut PermissionU64>)` with a `loop` and `ensures final(perm)@.value == old(perm)@.value.wrapping_add(1)`): `3 verified, 0 errors`. It works when you own the token outright.
- `34_plain_increment_in_inv.rs` (calling it inside `open_atomic_invariant!`): `error: open_atomic_invariant cannot contain non-atomic operations`, `non-atomic here` under `increment_plain(var, Tracked(&mut perm));`; no results line. This is the problem logical atomicity solves.
- `46_physically_atomic.rs` (a one-`store` `reset_physical` marked `#[verifier::atomic]`, with `opens_invariants none` and `no_unwind`, called inside `open_atomic_invariant!`): `3 verified, 0 errors`. Confirms the `#[verifier::atomic]` alternative for `reset`.
- `47_reset_plain_call.rs` (calling the logically atomic `reset(&var)` like a normal function): `` error[E0061]: this function takes 2 arguments but 1 argument was supplied ``, `argument #2 of type \`Tracked<AtomicUpdate<PermissionU64, Commit<PermissionU64>, ResetAtomicUpdatePredicate>>\` is missing`. So the AU really is a hidden tracked argument that the caller builds. Production note; supports "the client constructs it".
- `48_helping.rs` (the example as is): `11 verified, 0 errors`. Caption only.
- Related work: names of logics, papers and systems are not shown (no project-history names). Cut.

**How it plays in the video:**
- **The gap** (one frame): the plain-Rust `increment` on the left; on the right, a timeline of one call with four ticks: `load`, `compare_exchange_weak` ✗, `compare_exchange_weak` ✗, `compare_exchange_weak` ✓. Two other threads' lanes run alongside, poking the atomic between the ticks. "Several steps, any number of retries, and other threads acting in between. Yet from outside it behaves like one atomic `+1`." Then the verified `increment_plain` with its `&mut PermissionU64` (green on its own) is dropped inside the gold case of §6.7: red, `open_atomic_invariant cannot contain non-atomic operations`, `non-atomic here` under the call. "If the counter's key is shared in an atomic invariant, nobody can hold it for four steps. We need `increment` to promise that only one of its steps matters." Small amber tag in the corner for the rest of the video: *experimental feature*.
- **The linearization point and four moments** (one frame): the same timeline; the successful compare-exchange lights up as the LP, a vertical gold line. Four flags: *function pre* at entry, *atomic pre* just before the LP, *atomic post* just after it, *function post* at return. "The ordinary contract talks about entry and return. The atomic contract talks about the instant the change happens." Caption: *`reset` has only one step, so it's atomic for real: mark it `#[verifier::atomic]`.*
- **The atomic update** (one frame): the caller (left) builds a sealed teal envelope labelled *atomic update* and passes it into `increment` (right). Inside, at the LP, `increment` opens it: the envelope holds the key (`PermissionU64`); the function uses the key for its one step and seals the result back (*commit*). Earlier, at the initial load and at each failed compare-exchange, it opens the envelope, glances at the key, and re-seals it unchanged (*abort*), getting the envelope back. "Abort means: I looked, nothing happened, I'll try again. Commit means: this is the step." One-line caption for helping: *an envelope can even be passed to another thread through an atomic invariant, which then commits it on your behalf.*

**Terms introduced:** logical atomicity, physically atomic (`#[verifier::atomic]`), linearization point (LP), atomic precondition / postcondition, atomic update (AU), commit, abort, helping (named).

---

### 6.10 Writing a logically atomic function *[pp. 255–262]*

**What the source covers:**
- **The `atomically` block** in a signature: `atomically (atomic_update) { type PredType, (ax: AX) -> (ay: AY), requires atomic_pre, ensures atomic_post, outer_mask […], inner_mask […] }`, alongside ordinary `requires`/`ensures` (which may mention `ax`/`ay`). `ax` (input) and `ay` (output) are always tracked. The block binds a tracked `atomic_update: AtomicUpdate<AX, AY, PredType>`.
- **Abort case:** the output type implements `UpdateTry` (`branch()` returns `Commit` or `Abort`). `vstd` provides `Result<T, E>` (commit with `Ok`, abort with `Err`) and `Commit<T>` (can't abort). An abort-only type is possible but would make the call never terminate.
- **Predicate type:** generated automatically, storing the function's arguments; `au.pred().args(…)` re-states them when the AU crosses functions or loops. Custom predicate types aren't supported.
- **`reset`'s spec:** `(perm: PermissionU64) -> (commit: Commit<PermissionU64>)`, atomic `requires perm@.patomic == var.id()`, atomic `ensures commit@@.patomic == perm@.patomic, commit@@.value == 0`, `outer_mask any, inner_mask none`.
- **`increment`'s spec:** output `Result<PermissionU64, (PermissionU64, OpenInvariantCredit)>`; atomic ensures `match res { Err((p, _)) => p@ == perm@, Ok(p) => p@.patomic == perm@.patomic && p@.value == perm@.value.wrapping_add(1) }`; ordinary `ensures out == perm@.value`. On abort, the library also hands the client an `OpenInvariantCredit` (§6.11).
- **Opening it:** `try_open_atomic_update!(au, mut? ax => { … Tracked(ay) })` consumes the AU, gives the body `ax` and the atomic pre, and requires the atomic post of the returned `ay`. It returns `Tracked<Result<(), AtomicUpdate<…>>>`: `Ok(())` if committed, `Err(au)` (the same AU) if aborted.
- **The resolves check:** the body must prove the AU was opened and committed by the time it returns, through the prophecy `au.resolves()` (also `au.input()`, `au.output()`; rarely asserted by hand except with helping).
- **Masks:** to open the AU, its outer mask must be openable at that point; inside the macro only `au.inner_mask()` may be opened.
- **Full definitions** of `reset` (open, `store` 0, `Tracked(Commit(perm))`, `assert(atomic_update.resolves())`) and `increment` (create a credit; open and abort for the initial `load`; recover `au` with `wrapped_au.get().tracked_unwrap_err()`; `loop invariant au == atomic_update`, each lap a fresh credit, `compare_exchange_weak`, commit on `Ok`, abort on `Err`, return `curr` on success). Two attributes are needed: `#[verifier::exec_allows_no_decreases_clause]` (unbounded loop) and `#[verifier::loop_isolation(false)]` (simpler invariant).

**Check:**
- `40_logatom_full.rs` (the source's example file `guide/logatom.rs`, all four clients included, plus `fn main() {}`): `6 verified, 0 errors`. **The experimental feature works on this build as printed.**
- `41b_reset_no_assert.rs` (without `assert(atomic_update.resolves())`): still `6 verified, 0 errors`; the assert is a confirmation, the check itself is automatic.
- `41_reset_no_open.rs` (body never opens the AU): `error: cannot show atomic update resolves at end of function`, `unresolved atomic update` under `atomic_update` in the signature, `at the end of the function body`; `5 verified, 1 errors`.
- `41d_reset_wrong_value.rs` (`store(…, 1)`): `error: cannot show atomic postcondition holds at end of block`, caret over the `try_open_atomic_update!` call.
- `41c_reset_open_twice.rs` (a second `try_open_atomic_update!(atomic_update, …)`): `` error[E0382]: use of moved value: `atomic_update` `` (`AtomicUpdate<PermissionU64, Commit<PermissionU64>, _>` is not `Copy`).
- `42c_increment_once_commit.rs` (new: initial load and abort as printed, then *one* `compare_exchange_weak` and `Tracked(Ok(perm))` whatever it returned, then `curr`; no loop), the body as on screen:
  ```rust
  {
      let tracked credit = vstd::invariant::create_open_invariant_credit();
      let tracked mut au = atomic_update;
      let mut curr;

      let wrapped_au = try_open_atomic_update!(au, perm => {
          curr = var.load(Tracked(&perm));
          Tracked(Err((perm, credit)))
      });
      proof { au = wrapped_au.get().tracked_unwrap_err() };

      // one try, no retry loop
      let next = curr.wrapping_add(1);
      let res;
      try_open_atomic_update!(au, mut perm => {
          res = var.compare_exchange_weak(Tracked(&mut perm), curr, next);
          Tracked(Ok(perm))     // commit, whatever happened
      });
      curr
  }
  ```
  Two errors: `postcondition not satisfied` under `out == perm@.value`, and `cannot show atomic postcondition holds at end of block` over the second `try_open_atomic_update!`; `5 verified, 1 errors`. **Pause beat 3 answer: fails.** If the compare-exchange failed, the value didn't go up, but the commit claims it did; and `curr` may be stale.
- `42d_increment_once_abort.rs` (the same, but commit on `Ok`, abort on `Err`): `cannot show atomic update resolves at end of function` (and the function postcondition). One try isn't enough: hence the loop.
- `42_increment_always_commit.rs` / `42b_increment_load_commits.rs` (committing at every compare-exchange in the loop, or at the initial `load`): `cannot show atomic postcondition holds at end of block` at that open, plus `precondition not satisfied` at the following `tracked_unwrap_err()` (note into `vstd/std_specs/result.rs`). Production notes.
- `43_no_decreases_attr.rs`: ``error: loop must have a `decreases` clause`` under `loop`, with the `exec_allows_no_decreases_clause` help line. `43b_loop_isolation_on.rs`: 4 errors: in `increment`, `precondition not satisfied` at `compare_exchange_weak` and the atomic postcondition; in the clients, `cannot show atomic precondition holds before update function` at `update(perm)` and the client's loop invariant / asserts. Both attributes are needed, as the source says (and the clients rely on the second too).
- `type PredType`, `au.pred().args(…)`, `UpdateTry` for custom types, `au.input()`/`au.output()`: not checked separately; not on screen.

**How it plays in the video:**
- **`reset`, the simplest case** (one frame): `reset`'s signature with its `atomically` block drawn as a second, gold-edged contract card under the ordinary one: top half `(perm: PermissionU64) -> (commit: Commit<PermissionU64>)` and the atomic `requires`, bottom half the atomic `ensures` (`… value == 0`). The body: `try_open_atomic_update!(atomic_update, mut perm => { var.store(Tracked(&mut perm), 0); Tracked(Commit(perm)) });`. Animated: the envelope opens, the key comes out, `store` 0, the key goes back in labelled `Commit`, the envelope is gone. Green. Three quick reds: body empty (`cannot show atomic update resolves at end of function`: "the function must reach its linearization point before it returns"), `store 1` (`cannot show atomic postcondition holds at end of block`), opening twice (E0382 `use of moved value: \`atomic_update\``: "the envelope is a tracked object too; once opened for good, it's gone"). Caption: *`outer_mask any, inner_mask none`: which invariants the caller may open around the step; the most general choice.*
- **`increment`'s promise** (one frame): `increment`'s two cards. The arrow `(perm) -> (res: Result<…>)` is highlighted: `Err((p, _))` on a grey *abort* row reads `p@ == perm@` ("looked, didn't touch"); `Ok(p)` on a gold *commit* row reads `value == perm@.value.wrapping_add(1)`. The ordinary card below: `ensures out == perm@.value` ("returns the value it saw at the moment it committed"). One grey caption on the extra `OpenInvariantCredit` in the `Err` row: *a credit handed back to the caller on every abort.*
- **`increment`'s proof** (one frame): the body in two panels. Top: the initial `load`, inside an open that returns `Tracked(Err((perm, credit)))`, then `proof { au = wrapped_au.get().tracked_unwrap_err() };` (the envelope comes back). Bottom: the loop, each lap a compare-exchange inside an open that returns `Ok(perm)` or `Err((perm, credit))` depending on the result; on `Ok`, `return curr`. Under it, the timeline from §6.9 with the abort/abort/abort/commit pattern. Green. Grey caption: *needs `#[verifier::exec_allows_no_decreases_clause]` (the loop may retry forever) and `#[verifier::loop_isolation(false)]`.*
- **Pause beat 3 (4 s countdown):** the `42c` body. On screen: *This version tries the compare-exchange once and commits. Does it verify?* Reveal: two red marks, `cannot show atomic postcondition holds at end of block` over the second open, and `postcondition not satisfied` under `out == perm@.value`.
- **Why** (one frame): the timeline split in two: compare-exchange succeeds (value 3 ⇒ 4, gold commit row satisfied) and compare-exchange fails because another lane changed the value first (value stays 7, but the commit row claims 8: red). "Committing is a claim that *this* was the step. When the step didn't happen, you have to abort and try again, and that's the loop." A small inset of `42d` (commit on success, abort on failure, but no loop): red `cannot show atomic update resolves at end of function`: "abort, and you still owe a commit."

**Terms introduced:** `atomically` block, input / output of an atomic update, `AtomicUpdate`, `Commit<T>`, `Result` as commit/abort, `UpdateTry` (named), `try_open_atomic_update!`, `tracked_unwrap_err`, resolves check (`au.resolves()`), outer / inner mask (named).

---

### 6.11 Calling a logically atomic function *[pp. 263–266]*

**What the source covers:**
- **Call syntax:** `let py = function(px) atomically loop |update| -> (au) invariant …, { … let ay = update(ax); … break/continue }`. `update` is a proof-mode function standing for the `try_open_atomic_update!` on the other side (same inputs, outputs, pre- and postcondition); the block body is proof mode too. `-> (au)` gives spec access to the AU being built.
- **Abort means loop:** because the library may open the AU many times, the call is a loop with `invariant_except_break`, `invariant`, `ensures`. On commit the client must `break`; on abort it must `continue` (Verus checks `ay.branch()` at each). If the output can't abort (`Commit<T>`), the `loop` keyword is dropped.
- **Masks:** the outer mask limits which invariants may be opened in the `atomically` block; the inner mask limits which may be opened around `update`. `outer_mask any, inner_mask none` is the most general; if the inner mask isn't a subset of the outer, the function can't be called.
- **Synchronous clients** (own the permission):
  ```rust
  let (var, Tracked(mut perm)) = PAtomicU64::new(3);

  reset(&var) atomically |update| {
      perm = Commit::get(update(perm));
  };

  assert(perm.is_for(var));
  assert(perm.points_to(0));
  ```
  and `increment` with `atomically loop |update| invariant perm.is_for(var), perm.points_to(3), { match update(perm) { Err((p, _)) => perm = p, Ok(p) => { perm = p; break } } }`, giving `prev == 3` and `perm.points_to(4)`.
- **Asynchronous clients** (the permission in an `AtomicInvariant` shared with other threads): `let tracked mut credit = create_open_invariant_credit();` then `reset(&var) atomically |update| { open_atomic_invariant!(credit => &inv => perm => { perm = Commit::get(update(perm)); }); };`. For `increment`, inside `atomically loop`, open the invariant around `update(perm)`; on `Err((p, c))` keep the returned credit in `spare`; after closing the invariant, `None => break`, `Some(c) => credit = c`. (Two `match`es, because `break`/`continue` aren't allowed inside `open_atomic_invariant!`; Verus sees that the `break` happens exactly when the update committed.)
- **Credits:** the block body is proof mode, so opening an invariant there spends an `OpenInvariantCredit`. `reset` needs one; `increment` may open it an unbounded number of times, so the library hands back a credit on every abort, and the client starts with one.

**Check:**
- `40_logatom_full.rs`: all four clients verify (within the `6 verified`). The async clients on the page use an `inv` whose set-up isn't shown; it's in the example file: `struct UserInv` with `inv(id, perm) = perm.id() == id`, and `AtomicInvariant::<int, PermissionU64, UserInv>::new(perm.id(), perm, 235)` after `PAtomicU64::new(6)`. Show those two lines on screen.
- `44b_reset_client_wrong.rs` (`assert(perm.points_to(3))` after `reset`): `assertion failed`. As expected; not shown.
- `44c_increment_client_noloop_nobreak.rs` (the `increment` client with `atomically |update|`, no `loop`, no `break`): `error: cannot show atomic update was committed`, caret over the whole call, `= help: if the atomic update has an abort case, please use \`atomically loop\` instead`; plus `assertion failed` under `prev == 3`; `5 verified, 1 errors`. (`44_increment_client_noloop.rs`, keeping the `break`: rustc's `error[E0267]: \`break\` inside of a closure`.)
- `45c_async_make_credit_in_loop.rs` (minting a fresh credit inside the `atomically loop` body instead): `error: creating an invariant credit in potentially-unbounded ghost code`, with `in this \`atomically\` block with a loop` under `loop`. `45_async_drop_credit.rs` (ignoring the returned credit, `Some(c) => {}`): `` error[E0382]: use of moved value: `credit` `` with `value moved here, in previous iteration of loop`. Together these show why the library returns a credit on every abort.
- Compare `34_plain_increment_in_inv.rs` (red, `non-atomic here`) with the async `increment` client (green): the same shared counter, now callable.

**How it plays in the video:**
- **Owning the key outright** (one frame): the `reset` sync client: `atomically |update|` drawn as the caller building the envelope; `update(perm)` is the slot where the key goes in and comes back (`Commit::get`). `perm.points_to(0)` green. Then the `increment` sync client with `atomically loop`: each abort brings the key back unchanged (the loop's invariant `perm.points_to(3)` on its checkpoint flag); the commit brings it back holding 4, and `break`. `prev == 3`, `points_to(4)` green. Red beat: drop `loop`: `cannot show atomic update was committed`, and the help line typed out in grey. "If the function may abort, the caller has to be ready to be asked again."
- **The key in a shared case** (one frame): the async `increment` client. The counter's key sits in the gold case from §6.7 (`AtomicInvariant` with `UserInv`, set up in two lines). Inside the `atomically loop`, the case is opened around exactly one thing, `update(perm)`; the gold LP line from §6.9 runs through it. Green. Side by side with the red `34` (`non-atomic here`): "Before, the case couldn't stay open across four steps. Now it opens for one step at a time, and only the step that commits changes anything." One line for masks: *`outer_mask any`: the caller may open any invariant here; `inner_mask none`: the function itself opens none while the case is open.*
- **Paying to open** (one frame): a credit drawn as a small coin. Proof-mode blocks pay a coin each time they open an invariant. `reset`: one coin bought before the call (`create_open_invariant_credit()`), spent once. `increment`: the loop might go round forever, so coins can't be minted inside it (red, `creating an invariant credit in potentially-unbounded ghost code`). Instead each abort pays a coin back (`Err((p, c))`), which funds the next lap; dropping it is red, `use of moved value: \`credit\``. "That's what the second half of `increment`'s `Err` was for: a refund."

**Terms introduced:** `atomically |update|` / `atomically loop |update|`, the `update` function, synchronous / asynchronous client, `OpenInvariantCredit`, `create_open_invariant_credit`.

---

### 6.12 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the picture of two arrows and one key card from §6.6:
  1. *A cell is its identity:* through `&`, its contents may be anything its invariant allows (`InvCell`).
  2. *The data and the right to touch it travel separately:* a `PCell` or `PPtr` is just an address; a tracked `PointsTo` token holds the permission and the contents, and the borrow checker polices it.
  3. *Share a key by locking it in an invariant:* local for one thread, atomic for many, opened for one atomic step; VerusSync splits a whole protocol into keys.
  4. *Logical atomicity:* a function of many steps promises one linearization point, opened through a tracked atomic update that commits once.
- One-line tease, over the `Predicate` card on the `InvCell`: "An invariant on what a data structure may hold is the heart of verifying one, whether it's a cell or a whole search tree."
- End card: *Verified Rust · video 6 of 9*.

**Terms introduced:** none.

---

**Cut, and why:** the "TODO" heading for `PCell` (the video teaches `PCell` from `vstd` and never mentions an unwritten page); `RefCell` and `pcell_maybe_uninit` beyond the `even_cell` code; `vstd::raw_ptr` beyond one caption (provenance, `expose_provenance`, `Dealloc` are API detail); `PointsTo::is_disjoint`/`is_distinct`, `borrow_mut`, `put`; the VerusSync program's thread and join code, `struct_with_invariants!`, `property!`, and any of VerusSync's own reference (one example, two frames, is enough for "a protocol made of tokens"); the general `atomically` shape's `type PredType` clause, the generated `UpdatePredicate` code and `au.pred().args(…)`, custom `UpdateTry` types and the abort-only type, `au.input()`/`au.output()` (all described in the source but not needed to read the two examples); masks beyond one caption each (namespaces aren't otherwise used in the video); helping beyond one caption (`helping.rs` is 450 lines); the related-work page (names of logics, papers and systems: no project-history names on screen, and nothing in it changes how the code is written); the `vstd::logatom` callback encoding. These are API detail or history. The time goes to the one picture that carries the whole section (the address and the key travel separately), to the three ways a shared key is kept safe (a rule, an invariant, one atomic step), and to logical atomicity's commit/abort, which is tested by the last pause beat. The material honestly supports about 30 frames: the section text is about 5k words, and the pointer and concurrency pages are one paragraph each, filled from `vstd` and the examples only as far as the spine needs.

**Frame plan:**
- 6.1 Cold open — 2
- 6.2 What to carry in — 1
- 6.3 A shared reference that changes — 2
- 6.4 A rule about what's inside: `InvCell` — 3 (pause beat 1)
- 6.5 The key travels separately: `PCell` — 3
- 6.6 Pointers: `PPtr` — 3 (pause beat 2)
- 6.7 Locking a key in a box: invariants — 3
- 6.8 A protocol made of tokens: VerusSync — 2
- 6.9 Logical atomicity: many steps that act as one — 3
- 6.10 Writing a logically atomic function — 4 (pause beat 3)
- 6.11 Calling a logically atomic function — 3
- 6.12 Outro — 1
- **Total: 30 frames, ≈ 19 min**

---

## Part 7. Case study: a verified binary search tree *[pp. 267–338]*

**Video:** "A Tree That Is a Map" — video 7 of 9 · ≈ 20 min · ≈ 32 frames · pause beats: 3 (§7.6 a function that takes a tree and inserts into it, with no `requires`; §7.9 the one-line `u64` proof hint with a generic key; §7.12 the resolution lemma called for two keys out of three)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part7/` (34 files, each with its `.out`; `run.sh` runs them; `edits/` holds the small scripts that derive each variant from its full listing) with Verus 0.2026.12.05.6b7d896. One of them (`00_plain_bst_bug.rs`) is plain Rust, compiled with rustc 1.98.1 and run; the other 33 went through Verus. The source's three full listings (pp. 307–338) were extracted verbatim, with `fn main() {}` appended, and each verifies as a whole: `01_first_draft.rs` `20 verified, 0 errors`; `10_type_inv.rs` `19 verified, 0 errors`; `20_generic.rs` `35 verified, 0 errors` (it also prints one "automatically chose triggers" note on `test_clone_weird_int`'s `forall`; with `#[trigger]` on `tree_map@.dom().contains(k)`, `20b_generic_trigger.rs` verifies silently, so the screen uses that). Every on-screen excerpt below names the full file it comes from, and every failing variant is one of these files with a few lines changed. The output conventions of Parts 1–6 hold: no `note: verifying root module`, and `error: aborting due to N previous error(s)` after the results line. On screen, show only the error line, the caret line(s), any `failed …` / `at …` / `… declared here` label line, and the results line. Results-line counts include `main`. Four shapes of message are new here. (1) A type invariant that may not hold when a value is built: `constructed value may fail to meet its declared type invariant`, with `type invariant declared here` pointing at the predicate. (2) A `&mut` to a field of such a type passed to a function that might panic: `this function call takes a mutable reference to a field of a datatype with a user-defined type invariant; thus, this function should be marked \`no_unwind\` (…)`. It stops before the solver, so there is no results line. (3) Inside a `no_unwind` function: `cannot show this call will not unwind, in function marked \`no_unwind\``. (4) A recursive `clone` through `Option::clone`: `found a cyclic self-reference in a definition, which may result in nontermination` (no results line).

**The spine.** One container, built four times. The screen is split for the whole video. On the left is the **tree**: blue boxes, keys and values, `Box` arrows. This is what runs. On the right is the **map** it stands for: a lilac two-column table, `Map<u64, V>`. This is what the specs talk about. A thin wire, labelled `@`, joins them. Every public operation's contract is written on the right-hand side only: `insert` is `Map::insert`, `delete` is `Map::remove`, `get` is indexing. The proofs work out why the left side keeps matching the right. **Stage 1, the first draft:** the view, a well-formedness predicate (the search-tree ordering), and `new`/`insert`/`delete`/`get`/`get_mut` proved against the map. Its flaw is that clients have to carry the predicate around, and the first pause beat makes that concrete. **Stage 2, a type invariant:** well-formedness moves into the type itself. It is checked whenever a tree is built or changed, assumed whenever it's needed, and disappears from the interface. The cost is that the tree must be well-formed at every moment, even halfway through an insert. **Stage 3, a generic key:** the solver's built-in knowledge of `<` on integers is replaced by a trait that carries a total order *and its proofs*, so the proof hints that were one line each now need a lemma call. That is the second pause beat. `Clone` then gets a contract written in terms of the value type's own `clone` contract. **Stage 4, `&mut` values in the tree:** values written through references stored in a container flow back only once the container is known to be *resolved*. A detour through `Vec` shows the idea, and then the tree gets its own resolution lemma, proved by induction over the nodes. That is the third pause beat. The two-panel tree | map picture is on screen in every section, and each stage changes what is written on the contract cards between the two panels.

### 7.1 Cold open

**What the source covers:**
- Nothing on these pages is a cold open as such. The source introduces a map data structure, implemented as an unbalanced binary search tree with `u64` keys, and says the case study is about writing a modular specification that hides both the implementation and the verification details.
- The cold open's bug is new. It is one line changed in the source's `delete_rightmost` (the helper that removes the largest key from a subtree, used when deleting a node with two children): `*node = boxed_node.left;` becomes `*node = None;`, which throws away the left child of the node being popped.

**Check:**
- `00_plain_bst_bug.rs` (plain Rust: the first draft with every spec and proof removed, plus the bug), `rustc -O` and run: the source's own client sequence (insert 17, 18, 17; delete 17; get 17 and 18) passes its `assert_eq!`s, and a second test (insert 50, 30, 70; delete 50; get each) passes too. The program prints `tests pass`. Then insert 50, 30, 40, 35, 70 and delete 50: `get(35)` prints `None`. The largest key left of 50 is 40, which has a left child 35, and the bug drops it.
- `06_draft_rightmost_bug.rs` (the same one-line change in `01_first_draft.rs`): `error: postcondition not satisfied`, `failed this postcondition` under `Node::<V>::optional_as_map(*final(node)) =~= Node::<V>::optional_as_map(*old(node)).remove(popped.0)`, `at this exit` under `return (boxed_node.key, boxed_node.value);`; `19 verified, 1 errors`.

**How it plays in the video:**
- A plain Rust editor: `TreeMap` with `insert`, `delete`, `get`. Beside it a test panel ticks green twice. On the right, the tree draws itself for 50, 30, 70, 40, 35: 50 at the root, 30 and 70 under it, 40 right of 30, 35 left of 40. `delete(50)`: 40 climbs up to replace 50, and 35 silently drops off the bottom of the picture. The terminal prints `get(35) after delete(50): None`. "Two tests pass. The bug needs a key whose predecessor has a left child, and neither test built one."
- The same code inside `verus!`, now with its contracts. The Z3 machine hums and stamps red on one line of `delete_rightmost`'s contract: the map afterwards must equal the map before, minus the popped key (cut-down message above). The split screen appears for the first time: tree on the left, the lilac map table on the right, with the row `35 ⇒ 35` struck out in red where it shouldn't be. "Verus never tried that input. It checked a promise about every key, and 35 is a key."
- Beat: "This video builds one verified data structure, a search tree that behaves as a map, and rebuilds it three more times: with its rules locked inside the type, with keys of any type, and holding mutable references." Title card: **A Tree That Is a Map** · Verified Rust · video 7 of 9.

**Terms introduced:** binary search tree (named), map (named).

---

### 7.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- Every snippet on this frame comes from files that verify here: the contract card from `01_first_draft.rs` (`TreeMap::insert`), the `map![…]` line from its `test`, and the `old`/`final` line from its `TreeMap::get_mut`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts:* the contract card, `requires` on top ("what callers must promise"), `ensures` below ("what the function promises"). "A caller sees the card, never the body."
  2. *Three modes:* lilac spec (what's true), teal proof (why), blue exec (does the work). "Spec and proof are ghost: checked, then erased."
  3. *`Map` and views:* a lilac table `{17 ⇒ true, 18 ⇒ false}` with its four operations as chips, `.dom()`, `m[k]`, `.insert(k, v)` and `.remove(k)`, and below it a `Vec` with its shadow `v@`. "Specs describe data through a mathematical view, written with `@`."
  4. *`&mut` has two moments:* `old(x)` going in, `final(x)` at the end (the sealed envelope). "A function that hands out a `&mut` can't know what will be written through it. It promises where that final value lands."

**Terms introduced:** none new (contract, mode, ghost, `Map`, view `@`, `old`/`final` restated).

---

### 7.3 A tree, and the map it stands for *[pp. 267–271]*

**What the source covers:**
- **The structs.** Every node holds one key–value pair and two optional children. There is no separate kind of leaf, and an empty tree has no root.
  ```rust
  struct Node<V> {
      key: u64,
      value: V,
      left: Option<Box<Node<V>>>,
      right: Option<Box<Node<V>>>,
  }

  pub struct TreeMap<V> {
      root: Option<Box<Node<V>>>,
  }
  ```
  Only `TreeMap` is `pub`. `root` and the whole `Node` type are implementation details.
- **Two first steps for any new data structure:** an interpretation as an abstract type that specs are written in, and the well-formedness invariant. The view comes first, because it helps define the invariant.
- **The view** is a `Map<u64, V>`, defined recursively. A node's map is its left subtree's map united with its right subtree's map (`union_prefer_right`), plus its own key and value:
  ```rust
  spec fn as_map(self) -> Map<u64, V>
      decreases self,
  {
      Node::<V>::optional_as_map(self.left)
        .union_prefer_right(Node::<V>::optional_as_map(self.right))
        .insert(self.key, self.value)
  }
  ```
  `optional_as_map` maps `None` to `Map::empty()`. `TreeMap::as_map` is `pub closed`: the name is public, but the definition is an implementation detail. A `View` impl (`type V = Map<u64, V>`, `open spec fn view(&self) { self.as_map() }`) lets clients write `tree_map@`, and every spec is written in terms of it.
- **Well-formedness** is the search-tree ordering: every key in a node's left subtree is less than the node's key, every key in the right subtree is greater, and both subtrees are well-formed. It is a recursive spec function with two `forall`s and two recursive `match`es, and `TreeMap::well_formed` (`pub closed`) applies it to the root, with an empty tree always well-formed.

**Check:**
- All three excerpts are from `01_first_draft.rs` (`20 verified, 0 errors`).
- `31_draft_module_client.rs` (the whole library moved into `mod tree`, with `test`/`test2`/`test_callee` outside it, importing `tree::TreeMap`): `20 verified, 0 errors`. In the source's listings the client and the library share one module, where `closed` hides nothing from the solver. This check confirms the client verifies the same way from another module, where `closed` really is closed. The screen may show the `mod tree` boundary as a dashed line.

**How it plays in the video:**
- **The shape** (one frame): the two structs on the left, with `pub` on `TreeMap` highlighted and `Node` greyed as private. The tree from the cold open (without the bug) draws itself with `Box` arrows. "No leaves and no special cases: a node, two optional children, and an optional root."
- **The view** (one frame): the split screen. `as_map` types in, lilac. The animation runs it bottom-up: each leaf becomes a one-row table, and each parent merges its children's tables (left, then right laid over it) and adds its own row. The tables flow rightwards into one map: `{30, 35, 40, 50, 70}`, each with its value. The `@` wire is drawn between the two panels. Caption: *`pub closed spec fn as_map`: clients may name it, never unfold it.* "From here on, every promise this tree makes is a sentence about the table on the right."
- **The rule** (one frame): `well_formed` with its four `&&&` rows. On the tree, every node in turn tints its left subtree "< key" and its right subtree "> key". Then a broken tree: 5 at the root with 7 as its left child. The 7 is outlined red, and the first `forall` row lights red. Caption: *the view says what the tree means; well-formedness says the tree is a search tree.*

**Terms introduced:** `TreeMap`, `Node`, abstract view, `as_map`, `union_prefer_right`, `View`/`@`, well-formedness, search-tree ordering.

---

### 7.4 Every operation, stated over the map *[pp. 271–276]*

**What the source covers:**
- **`new`:** `ensures tree_map.well_formed(), tree_map@ == Map::<u64, V>::empty()`. The spec never mentions the tree's insides, only that it's well-formed and that its view is the empty map.
- **`insert`:** a recursive traversal. Either it finds the key and overwrites the value, or it reaches an empty spot and creates a node. `Option::take` takes ownership of a child, instead of borrowing into it. Two functions call each other: `insert_into_optional` (on an `&mut Option<Box<Node>>`) and `Node::insert` (on a node). Both have `decreases *old(…)`. The public contract:
  ```rust
  pub fn insert(&mut self, key: u64, value: V)
      requires
          old(self).well_formed(),
      ensures
          final(self).well_formed(),
          final(self)@ == old(self)@.insert(key, value),
  ```
  `Node::insert`'s proof is three one-line hints, one per branch, saying which subtree the key can *not* be in: for example, after inserting on the left, `assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));`.
- **`delete`:** harder, because removing an interior node may reshape the tree. With no child or one child, the node is replaced by the other child. With two children, `delete_rightmost` pops the largest key–value pair from the left subtree, and that pair replaces the deleted one. `delete_rightmost`'s contract says: the map afterwards is the map before with `popped.0` removed; `popped.0` was in the map, with value `popped.1`; and `popped.0` is at least every key in the map. The public contract is `final(self)@ == old(self)@.remove(key)`.
- **`get`:** returns `Option<&V>`, specified with `returns`:
  ```rust
  pub fn get(&self, key: u64) -> Option<&V>
      requires
          self.well_formed(),
      returns
          (if self@.dom().contains(key) { Some(&self@[key]) } else { None }),
  ```
  Its proof uses the same one-line hint as `insert`.

**Check:**
- All excerpts are from `01_first_draft.rs` (verifies).
- `02_draft_insert_noasserts.rs` (all of `Node::insert`'s asserts removed): `error: postcondition not satisfied`, `failed this postcondition` under `final(self).as_map() =~= old(self).as_map().insert(key, value)`, `at the end of the function body` under the `if`; `19 verified, 1 errors`. `02b_draft_insert_noassert_left.rs` (only the left-branch assert removed): the same error. Each hint carries weight.
- `03_draft_get_noassert.rs` (the hint removed from `Node::get`'s `key < self.key` branch): `postcondition not satisfied` under the `returns` expression; `19 verified, 1 errors`.
- `06_draft_rightmost_bug.rs`: as in §7.1.
- `07_draft_insert_eq.rs` (`Node::insert`'s `=~=` changed to `==`): verifies. In this version plain `==` on maps is enough here. The screen shows the public contracts, which already use `==`, and doesn't explain `=~=`.
- `returns e` means `ensures result == e` for an unnamed result. It needs no separate check; all the `get` functions in the three listings use it and verify.

**How it plays in the video:**
- **Contracts on the map side** (one frame): the interface card for `new`, `insert` and `delete`. Each has the grey `well_formed` pair (`requires old(self).well_formed()` / `ensures final(self).well_formed()`) and one lilac line of map algebra. The split screen runs `insert(40, …)`: on the left, a node appears under 30; on the right, the table gains the row `40 ⇒ …`, and the lilac line `old(self)@.insert(key, value)` glows as the row slides in. Then `delete(70)`: the node leaves, the row leaves, and `.remove(key)` glows. "Each contract is one operation on a map. Nothing on the card mentions a node."
- **The proof is a hint** (one frame): `Node::insert` with its three teal asserts. Delete them (`02`): red, cut-down `postcondition not satisfied`. Why, as a picture: inserting `key` into the left subtree; the node's map is *left ∪ right, then its own row*. If `key` were also in the right subtree, the right side's old value would win the union and the insert would seem not to happen. The hint, `!…right…contains(key)`, is drawn as a gold arrow from the `forall` rows of `well_formed` (right-subtree keys are greater than this key, and `key` is smaller). Green. "The solver can work this out. It just doesn't know it should. One line tells it where to look."
- **Delete, and the cold-open bug** (one frame): three mini-trees for the three cases (no left child, no right child, both). In the third, the largest key on the left (`delete_rightmost`) climbs into the deleted node's place. `delete_rightmost`'s five `ensures` lines are shown as three captions on the map panel: *one row removed · it was there, with this value · it was the largest*. The one-line bug from the cold open swaps in; the first caption goes red with the real error. "Lose a subtree, and some key vanishes from the map. The contract says no key may."
- **`get`, and `returns`** (one frame): `TreeMap::get`'s card. `returns` is drawn as `ensures result ==` collapsing into one keyword. On the map panel, `get(40)` lights the row and returns `Some(&…)`; `get(45)` finds no row and returns `None`. Below, `Node::get`'s left branch with its one teal hint; delete it (`03`) → red. "Same hint, same reason: the key can only be on one side."

**Terms introduced:** `Map::empty`, `Map::insert`, `Map::remove`, `.dom().contains`, `returns`, `Option::take`, `delete_rightmost` (the example's helper), proof hint.

---

### 7.5 Handing out a `&mut` into the tree: `get_mut` *[pp. 276–279]*

**What the source covers:**
- `get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)` is like `get`, but passes mutable references around. The interesting part is the spec, which follows the general pattern for functions that return a mutable borrow:
  - the *initial* value of the output reference (`*r`) is a function of the *initial* value of the input (`old(self)`): here, an index into the map;
  - the *final* value of the input (`final(self)`) is a function of the *final* value of the output (`*final(r)`): here, a map update.
  ```rust
  pub fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)
      requires
          self.well_formed(),
      ensures
          (match ret {
              Some(r) =>
                  old(self)@.dom().contains(key)
                    && *r == old(self)@[key]
                    && final(self).well_formed()
                    && final(self).as_map() == old(self)@.insert(key, *final(r)),
              None =>
                  !old(self)@.dom().contains(key)
                    && *final(self) == *old(self)
          })
  ```
- The `Node`-level helpers are specified the same way, with one extra conjunct: the set of keys is unchanged.

**Check:**
- Excerpt from `01_first_draft.rs` (verifies). Its `test` ends `*tree_map.get_mut(18).unwrap() = true; assert(tree_map@ == map![18u64 => true]);`, which verifies.
- `05_draft_getmut_nolink.rs` (the `final(self).as_map() == old(self)@.insert(key, *final(r))` conjunct removed from `TreeMap::get_mut`): the function itself still verifies (it now promises less), and the client fails: `assertion failed` under `tree_map@ == map![18u64 => true]`; `19 verified, 1 errors`.

**How it plays in the video:**
- **Where the final value lands** (one frame): the `get_mut` card on the split screen. `get_mut(18)` draws an arrow `r` into node 18's value slot on the left, and the row `18 ⇒ false` on the right shows `*r == old(self)@[key]`. A sealed envelope `final(r)` appears on the arrow. A second map table, `final(self)@`, slides in under the first, a copy with the row for 18 replaced by a socket, and the envelope plugs into it: `old(self)@.insert(key, *final(r))`. "The tree doesn't know what you'll write. It promises that whatever you write is what its map will hold at key 18, and nothing else changes." The `None` arm: a key that isn't there, and the whole tree is unchanged: `*final(self) == *old(self)`.
- **Cut the wire** (one frame, quick): the client writes `true` through `r` and asserts the new map: green. Delete the `insert(key, *final(r))` conjunct (`05`): the envelope's wire is cut, and the client's assert goes red. "Without that line, the client knows what it was handed, and nothing about what the tree turns into."

**Terms introduced:** none new (returned mutable borrow, `final` applied to a container).

---

### 7.6 The client's side, and the predicate it has to carry *[pp. 279–282]*

**What the source covers:**
- **A client** reasons about a `TreeMap` as if it were a `Map`:
  ```rust
  fn test() {
      let mut tree_map = TreeMap::<bool>::new();
      tree_map.insert(17, false);
      tree_map.insert(18, false);
      tree_map.insert(17, true);

      assert(tree_map@ == map![17u64 => true, 18u64 => false]);

      tree_map.delete(17);

      assert(tree_map@ == map![18u64 => false]);

      let elem17 = tree_map.get(17);
      let elem18 = tree_map.get(18);
      assert(elem17.is_none());
      assert(elem18 == Some(&false));

      *tree_map.get_mut(18).unwrap() = true;
      assert(tree_map@ == map![18u64 => true]);
  }
  ```
- **The burden** (the start of the type-invariant pages): every contract mentions `well_formed()`, so a client has to carry it through its own code. In this example, `test_callee` fails to verify without its `requires tree_map.well_formed()`. Yet by encapsulation, a client can never create a `TreeMap` that *isn't* well-formed.

**Check:**
- `test` is from `01_first_draft.rs` (verifies), and from another module in `31_draft_module_client.rs` (verifies).
- `04_draft_callee_norequires.rs` (`test2` and `test_callee` as in the pause beat below, i.e. without `requires`), exactly:
  ```
  error: precondition not satisfied
     --> 04_draft_callee_norequires.rs:382:5
      |
  138 |             old(self).well_formed(),
      |             ----------------------- failed precondition
  ...
  382 |     tree_map.insert(25, true);
      |     ^^^^^^^^^^^^^^^^^^^^^^^^^
  ```
  `19 verified, 1 errors`. Only the first `insert` is reported. **Pause beat 1 answer: fails.** With the `requires` restored (`01_first_draft.rs`), it verifies, as the source says.

**How it plays in the video:**
- **A Map, as far as the client knows** (one frame): `test` on the left, and on the right only the map panel (the tree is hidden behind a frosted pane). Each line animates the table: two rows appear, 17's value flips to `true`, the row for 17 leaves, `get(17)` finds nothing, `get(18)` returns `Some(&false)`, and the write through `get_mut` flips 18 to `true`. Each assert stamps green. "Not one line of this mentions a node. The client proved six facts about a search tree by reasoning about a table."
- **Pause beat 1 (4 s countdown):**
  ```rust
  fn test2() {
      let mut tree_map = TreeMap::<bool>::new();
      test_callee(tree_map);
  }

  fn test_callee(tree_map: TreeMap<bool>) {
      let mut tree_map = tree_map;
      tree_map.insert(25, true);
      tree_map.insert(100, true);
  }
  ```
  Beside it, the `insert` card with its grey `requires old(self).well_formed()`. On screen: *Every TreeMap anyone can build is well-formed. Does test_callee verify?* Reveal: red, `precondition not satisfied` under `tree_map.insert(25, true)`, with `failed precondition` on the `well_formed` line.
- **Why, and the cost of the fix** (one frame): `test_callee` drawn as its own sealed box. Its argument arrives as "some `TreeMap<bool>`", and its contract card is blank. "`test_callee` is checked once, for every caller it could ever have. Nothing on its card says the tree is well-formed, so the solver can't assume it." Type `requires tree_map.well_formed(),`: green. Then the camera pulls back to a call graph of a larger client, where the grey `well_formed` line spreads onto card after card. "And now every function that touches a tree must say it, about a predicate the client can't even read, because it's closed." The frame ends on the question: *it's always true; can Verus be told that once, in one place?*

**Terms introduced:** client, `map![…]` literal, encapsulation.

---

### 7.7 Well-formedness moves into the type *[pp. 281–285]*

**What the source covers:**
- **`#[verifier::type_invariant]`** on `TreeMap::well_formed`, with `pub` *removed*: now neither the body nor even the name is visible to clients.
  ```rust
  impl<V> TreeMap<V> {
      #[verifier::type_invariant]
      spec fn well_formed(self) -> bool {
          match self.root {
              Some(node) => node.well_formed(),
              None => true,
          }
      }
  }
  ```
  It has two effects. *Every* `TreeMap` must satisfy `well_formed()`, and Verus checks this whenever one is constructed or modified. In exchange, the programmer may *assume* it anywhere, even with no `requires`.
- **`new`** drops the `well_formed` postcondition: `ensures s@ == Map::<u64, V>::empty()`. Verus still checks well-formedness when the constructor returns.
- **`get`** drops `requires self.well_formed()`. The fact is obtained with the built-in pseudo-lemma `use_type_invariant`:
  ```rust
  pub fn get(&self, key: u64) -> Option<&V>
      returns
          (if self@.dom().contains(key) { Some(&self@[key]) } else { None }),
  {
      proof { use_type_invariant(&*self); }
      Node::<V>::get_from_optional(&self.root, key)
  }
  ```
- **The new interface** is the old one with every `well_formed` clause gone. There are no `requires` clauses left at all, so any function can be called at any time. (The source notes this matters for proving an API "safe" in the Rust sense; the video leaves that out.) The client's `test2` now passes a tree to a callee with no `requires`.

**Check:**
- Excerpts from `10_type_inv.rs` (`19 verified, 0 errors`). Its `test2(tree_map: TreeMap<bool>)` has no `requires` and verifies.
- `13_ti_bad_tree.rs` (a new `pub fn bad(v1: V, v2: V)` that builds root 5 with left child 7): `error: constructed value may fail to meet its declared type invariant` under the `TreeMap::<V> { root: … }` expression, with `type invariant declared here` under `spec fn well_formed(self) -> bool`; `19 verified, 1 errors`.
- `11_ti_get_nouse.rs` (`use_type_invariant` removed from `get`): `error: precondition not satisfied` under `Node::<V>::get_from_optional(&self.root, key)`, `failed precondition` under `node.is_some() ==> node.unwrap().well_formed()`; `18 verified, 1 errors`.
- `30_ti_module_client.rs` (the type-invariant library in `mod tree`, the client outside): `19 verified, 0 errors`. `30b_ti_module_client_wf.rs` (the client adds `assert(tree_map.well_formed())`): `` error[E0624]: method `well_formed` is private `` (no results line). This confirms that the name really is gone from the client's side.

**How it plays in the video:**
- **A rule stamped on the type** (one frame): the `well_formed` card lifts off the function contracts and is stamped onto the `TreeMap` type name itself, as a seal. Two arrows from the seal: *checked: whenever a TreeMap is built or changed* and *assumable: anywhere*. Red demo: `bad` builds a 5 with a 7 on its left; the seal cracks; the cut-down `constructed value may fail to meet its declared type invariant` with `type invariant declared here` pointing back to the seal. "You can't hand out a tree that breaks the rule, so nobody receiving one has to check."
- **Asking for it** (one frame): `new` with its single map `ensures`, green ("still checked on the way out"). `get` with `proof { use_type_invariant(&*self); }` in teal. Delete that line (`11`): red, `precondition not satisfied`. "The invariant is always true, but the solver isn't told it at every step. `use_type_invariant` is how you say: this one, here." Caption: *`use_type_invariant(&x)`: assume `x`'s type invariant, now.*
- **The interface, cleaned** (one frame): the interface card from §7.4, and every grey `well_formed` line is struck out and fades. What's left: five functions, no `requires` at all, each with a single lilac map line (and the `get_mut` envelope). The call graph from §7.6 comes back, and the grey lines vanish from every client card. `test2` without `requires`: green. One red inset from `30b`: `tree_map.well_formed()` from outside the module → `method \`well_formed\` is private`. "The client doesn't carry it, doesn't see it, and can't even name it. The tree carries its own rule."

**Terms introduced:** type invariant, `#[verifier::type_invariant]`, `use_type_invariant`.

---

### 7.8 Changing a tree that must always be well-formed *[pp. 284–289]*

**What the source covers:**
- **`insert`** with a type invariant:
  ```rust
  pub fn insert(&mut self, key: u64, value: V)
      ensures
          final(self)@ == old(self)@.insert(key, value),
  {
      proof { use_type_invariant(&*self); }
      let mut root = None;
      std::mem::swap(&mut root, &mut self.root);
      Node::<V>::insert_into_optional(&mut root, key, value);
      self.root = root;
  }
  ```
  The type invariant makes intermediate steps tricky. Calling `insert_into_optional(&mut self.root, …)` directly would require the call to be *unwind-safe*: if it panicked partway, the tree would be left mid-change with the invariant broken. Today, Verus's only way to ensure that is to require that no unwinding happens at all (`no_unwind`), and `insert_into_optional` can't be `no_unwind` because it calls `Box::new`. So the root is swapped out for `None` (an empty tree, which is trivially well-formed), the work is done on a local, and the result is put back. `delete` is the same.
- **`get_mut`** is more interesting: the map's final value isn't known when the call returns, only once the returned reference is resolved. But the type invariant doesn't depend on the *values*, so nothing a client writes through that borrow can break it. It holds for all possible final values. The `Node` helpers are marked `no_unwind` (they don't allocate), and the public `get_mut` drops `final(self).well_formed()` from its `ensures`.

**Check:**
- Excerpts from `10_type_inv.rs` (verifies).
- `12_ti_insert_noswap.rs` (`insert` calls `insert_into_optional(&mut self.root, key, value)` directly), exactly:
  ```
  error: this function call takes a mutable reference to a field of a datatype with a user-defined type invariant; thus, this function should be marked `no_unwind` (note: this check is currently implemented overly-conservatively and requires the function to be marked `no_unwind` in its signature)
     --> 12_ti_insert_noswap.rs:143:46
      |
   68 |     spec fn well_formed(self) -> bool {
      |          ---------------------------- type invariant declared here
  ...
  143 |         Node::<V>::insert_into_optional(&mut self.root, key, value);
      |                                              ^^^^ mutable reference to this place
  ```
  No results line. On screen, cut the message after "`no_unwind`" and show the parenthesis as a grey caption: *(currently implemented overly-conservatively)*.
- `12b_ti_insert_nounwind.rs` (the same, with `no_unwind` added to `insert_into_optional` and `Node::insert`): `error: cannot show this call will not unwind, in function marked \`no_unwind\``, under `Box::new(Node::<V> { … })` with `call to alloc::boxed::impl&%0::new might unwind`, and a second one under `tmp.unwrap()`; `18 verified, 1 errors`. This confirms the source's reason, and adds that `unwrap` is a second obstacle.
- `14_ti_getmut_nounwind.rs` (`no_unwind` removed from both `Node` `get_mut` helpers): the same "should be marked `no_unwind`" error at `&mut self.root` in `TreeMap::get_mut`.
- `15_ti_take.rs`: the type-invariant listing quietly replaces the first draft's `node.take()` with a `swap` against a local `None` inside the `Node` helpers. Putting `take()` back in `insert_into_optional` still verifies (`19 verified, 0 errors`), because `Node` has no type invariant. Production note only: the swap that matters is the one on `self.root`.

**How it plays in the video:**
- **Lift it out, work, put it back** (one frame): the split screen. A direct `insert_into_optional(&mut self.root, …)` is drawn as a hand reaching into the live tree; a lightning bolt labelled *panic* strikes halfway, leaving a half-attached node with the seal cracking. Red: the cut-down "should be marked `no_unwind`" error. Then `no_unwind` is tried: red again, under `Box::new` (*allocation can fail*). Then the swap: the whole tree lifts out into a local `root`, an empty tree (seal intact: *empty is well-formed*) sits in its place, the insert happens off to the side, and the tree drops back in. Green. "A type invariant must hold at every moment someone else could see the tree. So you take the tree out of sight while you work on it." Caption: *`delete`: the same trick.*
- **Writing through `get_mut` can't break the rule** (one frame): the `get_mut` envelope from §7.5 on node 18's value slot. Values tumble through it (`true`, `false`, anything), and the seal stays intact each time, because `well_formed` is drawn only over the keys (the values column of each node is greyed out of the predicate). "The rule is about keys. The client may only change a value. Whatever it writes, the tree stays a search tree." The `Node` helpers carry a teal `no_unwind` tag; remove it (`14`) → the same red message. Caption: *no allocation, so `no_unwind` is provable here.*

**Terms introduced:** unwinding (panic), unwind-safety, `no_unwind`, `std::mem::swap` (the trick).

---

### 7.9 Keys of any type: a total order as a trait *[pp. 290–295]*

**What the source covers:**
- To make `TreeMap<K, V>` generic over keys, the tree needs to compare keys, in the code (to find or place a node) and in the spec (well-formedness). A trait defines a total order, *and its proofs*:
  ```rust
  pub enum Cmp { Less, Equal, Greater }

  pub trait TotalOrdered : Sized {
      spec fn le(self, other: Self) -> bool;

      proof fn reflexive(x: Self)
          ensures Self::le(x, x);
      proof fn transitive(x: Self, y: Self, z: Self)
          requires Self::le(x, y), Self::le(y, z),
          ensures Self::le(x, z);
      proof fn antisymmetric(x: Self, y: Self)
          requires Self::le(x, y), Self::le(y, x),
          ensures x == y;
      proof fn total(x: Self, y: Self)
          ensures Self::le(x, y) || Self::le(y, x);

      fn compare(&self, other: &Self) -> (c: Cmp)
          ensures (match c {
              Cmp::Less => self.le(*other) && self != other,
              Cmp::Equal => self == other,
              Cmp::Greater => other.le(*self) && self != other,
          }),
          no_unwind;
  }
  ```
  It requires a relation `le`, proofs that it is a total order, and an executable three-way comparison. A simplification: "equal" here is spec equality. A more general design would allow an order up to some equivalence relation.
- The structs become `Node<K: TotalOrdered, V>` and `TreeMap<K: TotalOrdered, V>`. In `well_formed`, `a < b` becomes `a.le(b) && a != b` (with explicit `#[trigger]`s). `as_map` doesn't use the order and is unchanged.
- **Proofs get longer.** Verus has good automation for integer `<`, and none for a hand-made trait. In `Node::get`, when `key` compares `Less`, the proof must show `key` is not in the right subtree. If it were, well-formedness gives `self.key ≤ key`, and the comparison gives `key ≤ self.key`, so antisymmetry makes them equal, which contradicts `key != self.key`. In code: `if …right….contains(key) { TotalOrdered::antisymmetric(self.key, key); assert(false); }`. `insert`, `delete` and `get_mut` are updated the same way.

**Check:**
- Excerpts from `20_generic.rs` (verifies). Its `impl TotalOrdered for u64` has `le` as `self <= other`, four *empty* proof bodies (the solver proves them for integers), and a `compare` with two `if`s.
- `21b_gen_get_u64style.rs` (the `Less` branch of the generic `Node::get` with its proof block replaced by the first draft's one-line hint, `assert(!Node::<K, V>::optional_as_map(self.right).dom().contains(key));`): `error: assertion failed` under that assert; `34 verified, 1 errors`. **Pause beat 2 answer: fails.**
- `21_gen_get_noanti.rs` (the source's proof block with just the `antisymmetric` call removed): `assertion failed` under `assert(false)`; `34 verified, 1 errors`. The lemma call is what does the work.
- `21c_gen_get_noeqassert.rs` (the `Less` block cut to the `if … { antisymmetric; assert(false); }` alone, dropping the source's `assert(key != self.key)` and its long `match … == …` assert): `35 verified, 0 errors`. The extra two asserts aren't needed in this version. The screen shows the short block from `21c`.
- In `20_generic.rs`, `antisymmetric` is called 10 times, `transitive` twice and `reflexive` once; `total` is never called.

**How it plays in the video:**
- **An order you have to prove** (one frame): the trait card. The lilac `le` at the top, four teal lemma rows under it, each with a small diagram (a loop for reflexive, a chain a ≤ b ≤ c for transitive, two arrows meeting for antisymmetric, "one way or the other" for total), and the blue `compare` at the bottom with its three-way `ensures`. "A trait can demand proofs, not just code. Any key type must say what ≤ means, prove it behaves like ≤, and give a way to compute it." Beside it, `impl TotalOrdered for u64` with its four empty lemma bodies stamped green: "for integers, the solver proves all four on its own." Then the split screen returns with `K` keys drawn as blank tiles, and the `well_formed` rows rewritten with `le`.
- **Pause beat 2 (4 s countdown):** the generic `Node::get` `Less` branch:
  ```rust
  Cmp::Less => {
      proof {
          assert(!Node::<K, V>::optional_as_map(self.right).dom().contains(key));
      }
      Self::get_from_optional(&self.left, key)
  }
  ```
  On screen: *With u64 keys, this one line was the whole proof. With a generic K, does it verify?* Reveal: red, `assertion failed` under the assert.
- **Why, and the fix** (one frame): the two facts on the shelf, `key.le(self.key) && key != self.key` (from `compare`) and *every right key k: `self.key.le(k) && k != self.key`* (from `well_formed`). For integers a gold spark joins them at once ("≤ both ways means equal; the solver knows that about numbers"). For `K` the spark doesn't fire: `le` is just a name. The short proof types in: `if …right….contains(key) { TotalOrdered::antisymmetric(self.key, key); assert(false); }`. The lemma drops its fact card, `self.key == key`, which collides with `key != self.key`, and the `assert(false)` goes green. "Suppose it were there. Antisymmetry says the keys are equal, and the comparison says they're not. So it isn't there." Caption: *the generic tree calls `antisymmetric` 10 times, `transitive` twice: each one-line hint became a short argument.*

**Terms introduced:** total order, `TotalOrdered`, `le`, reflexive / transitive / antisymmetric / total, `Cmp`, `compare`, proof by contradiction (`assert(false)` in an impossible branch).

---

### 7.10 Cloning: a contract built from another contract *[pp. 296–301]*

**What the source covers:**
- **The signature** to prove:
  ```rust
  impl<K: Copy + TotalOrdered, V: Clone> Clone for TreeMap<K, V> {
      fn clone(&self) -> (res: Self)
          ensures self@.dom() =~= res@.dom(),
              forall |key| #[trigger] res@.dom().contains(key) ==>
                  cloned::<V>(self@[key], res@[key]),
  ```
- **Keys:** cloning a key must respect the order, or the copied tree would need re-sorting. Rather than state that compatibility, the example keeps it simple and requires `K: Copy`, so keys are preserved exactly and `self@.dom() =~= res@.dom()`.
- **Values:** Verus places no constraint on what `clone` does. `V::clone` might return an unequal value, or even be nondeterministic. So the tree's `ensures` is written *in terms of* `V::clone`'s own `ensures`. `call_ensures(V::clone, (&self@[key],), res@[key])` says the two values are a possible input–output pair of `V::clone`, and `vstd`'s helper `cloned::<V>(a, b)` abbreviates it.
- **Three clients:** a `TreeMap<u64, u32>` clone has an equal view (`u32::clone` is specified as a copy); a user type `IntWrapper` whose `clone` `ensures s == *self` gives the same, through the tree's contract, without the client ever calling `IntWrapper::clone`; `WeirdInt`, whose `clone` copies `int_value` but resets `other` to 0 and only `ensures s.int_value == self.int_value`, gives equal domains and equal `int_value`s, but not an equal view.
- **The implementation:** `Clone` for `Node` is recursive. It copies the key, clones the value and clones the children, and then a proof block asserts that the children's domains match. The children are cloned with an inline `match` instead of `Option::clone`, to work around a Verus issue. `TreeMap::clone` calls `use_type_invariant(self)` and then `self.root.clone()`.

**Check:**
- Excerpts from `20b_generic_trigger.rs` (`20_generic.rs` with one `#[trigger]` added to `test_clone_weird_int`; `35 verified, 0 errors`).
- `22_gen_clone_weird_eq.rs` (the source's commented-out `assert(tree_map2@ =~= tree_map@)` in `test_clone_weird_int` switched on): `assertion failed` under it; `34 verified, 1 errors`. `test_clone_u32` and `test_clone_int_wrapper` verify in `20_generic.rs`.
- `23_gen_node_clone_option.rs` (`left: self.left.clone(), right: self.right.clone()` in `Node::clone`): `error: found a cyclic self-reference in a definition, which may result in nontermination`, naming the `clone` function, the `self.right.clone()` call and the `impl` as three nodes of the cycle; no results line. The workaround is still needed in this version. The issue link in the source's comment is not shown.
- `28_gen_node_clone_noproof.rs` (the two domain asserts removed): `postcondition not satisfied` under `self.well_formed() ==> res.well_formed()`, `at this exit` under `return res;`; `34 verified, 1 errors`.
- `24_gen_treemap_clone_nouse.rs` (`use_type_invariant(self)` removed from `TreeMap::clone`): `constructed value may fail to meet its declared type invariant` under the `TreeMap { root: self.root.clone() }` expression; `34 verified, 1 errors`. Cloning builds a new tree, so the invariant is checked there too.
- **Correction (small):** the source presents `cloned::<V>(a, b)` as an abbreviation of `call_ensures(V::clone, (&a,), b)`. In this `vstd` (`pervasive.rs`) it is `strictly_cloned(a, b) || a == b`, where `strictly_cloned` is that `call_ensures`. Any value also counts as a clone of itself, because the standard library may turn clones into copies. On screen: *`cloned(a, b)`: b could be what `a.clone()` returns, or is a itself.*

**How it plays in the video:**
- **What can a clone promise?** (one frame): the `TreeMap::clone` card. Its two lines are split across the panels. The domain line is on the key column ("keys are `Copy`: the copy has exactly the same keys, in the same order"). The `cloned` line is on the value column, drawn as a socket labelled *whatever `V::clone` promises*. "The tree can't promise more about its values than the value type promises about itself. So its contract plugs into that one." Caption with the corrected definition of `cloned`.
- **Three value types** (one frame): three rows. `u32`: the socket fills with `==` and `tree_map2@ =~= tree_map@` is green. `IntWrapper` (`ensures s == *self`): the socket fills with `==`, green. "This client never calls `IntWrapper::clone`, but its contract still reaches the client, through the tree's." `WeirdInt` (`ensures s.int_value == self.int_value`, `other: 0`): the socket fills with only the `int_value` field; `=~=` is red (`22`), while the per-key `int_value` `forall` is green. "Exactly what each `clone` promises, passed through every key of the tree, and not one fact more."
- **Implementing it** (one frame, quick): `Node::clone`, recursive, with keys copied (`self.key`), values cloned and children cloned by an inline `match`. The teal proof block lights; remove it (`28`) → red. Two grey captions with their red stamps: *`TreeMap::clone` builds a tree, so the type invariant is checked: `use_type_invariant(self)` first* (`24`), and *cloning the children through `Option::clone` is rejected as a possible cycle; match by hand* (`23`).

**Terms introduced:** `Clone` contract, `cloned`, `call_ensures` (restated), `K: Copy` as a simplification.

---

### 7.11 References inside a container: a detour through `Vec` *[pp. 302–304]*

**What the source covers:**
- Storing `&mut` references in a container is uncommon but not unheard of, and in Verus it takes extra know-how. The source first reviews the idea with a `Vec` that "indexes" three local variables:
  ```rust
  fn vec_with_mut_refs(i: usize)
      requires 0 <= i < 3
  {
      let mut a = 0;
      let mut b = 0;
      let mut c = 0;

      let mut v = vec![&mut a, &mut b, &mut c];

      *v[i] = 1;

      assert(i == 0 ==> (a, b, c) == (1, 0, 0));
      assert(i == 1 ==> (a, b, c) == (0, 1, 0));
      assert(i == 2 ==> (a, b, c) == (0, 0, 1));
  }
  ```
  All three asserts fail, though obviously true.
- **Why:** for a local `x: &mut u64`, Verus finds the last mutation and inserts the *resolution assumption* `has_resolved(x)`, which is what lets the updated value flow back to the borrowed variable. Here the local is `v: Vec<&mut u64>`, so right after `*v[i] = 1` Verus learns `has_resolved(v)`. For a container, `has_resolved` is recursive: every reference inside is resolved. Getting from `v` to `v[0]`, `v[1]`, `v[2]` needs `vstd`'s axiom:
  ```rust
  pub broadcast axiom fn axiom_vec_has_resolved<T>(vec: Vec<T>, i: int)
      ensures
          0 <= i < vec.len() ==> has_resolved::<Vec<T>>(vec) ==> has_resolved(vec@[i]);
  ```
  You can call it, or just trigger it: three lines `assert(has_resolved(v[0]));` … `assert(has_resolved(v[2]));` before the asserts make the function verify.

**Check:**
- `25_gen_vec_noresolve.rs` (the source's commented-out first version, switched on as `vec_with_mut_refs_plain`): a `not all errors may have been reported` note, then three `assertion failed`s, one under each assert; `35 verified, 1 errors`. As the source says.
- The fixed version is in `20_generic.rs` (verifies).
- In `vstd/std_specs/vec.rs` the axiom carries explicit triggers, `#[trigger] has_resolved::<Vec<T>>(vec)` and `#[trigger] vec@[i]`, and it is in a broadcast group that is on by default. That is why mentioning `v[k]` is enough. On screen, show the axiom as the source prints it, with the two trigger terms highlighted in gold.

**How it plays in the video:**
- **Three arrows in a box** (one frame): `a`, `b`, `c` as three slots holding 0, and a `Vec` drawn as a tray holding three arrows into them, each arrow carrying its sealed `final` envelope. `*v[i] = 1` writes through one arrow (the `i` cursor flickers between the three). The three asserts: all red. "Every value is written. None of them comes back." Then the timeline: after the write, a stamp on the tray, `has_resolved(v)`: *nothing will write through this Vec again*. "For a single reference, that stamp is what opens the envelope. Here it's on the tray, not on the arrows."
- **One rule, three mentions** (one frame): the axiom card, gold on `has_resolved(vec)` and `vec@[i]`. Three lines type in, `assert(has_resolved(v[0]));` and so on. Each one mentions an element, the rule fires, and a stamp moves from the tray onto that arrow; its envelope opens and the value flows back into `a`, `b` or `c`. All three asserts go green. "Resolved container, resolved contents, but only for the elements you mention."

**Terms introduced:** resolution assumption, `has_resolved` on a container, `axiom_vec_has_resolved`.

---

### 7.12 A resolution lemma for the tree *[pp. 304–306]*

**What the source covers:**
- A `TreeMap<u64, &mut u64>` needs its own law: `has_resolved(map) ==> map@.dom().contains(k) ==> has_resolved(map@[k])`.
- **How to prove it:** Verus automatically emits `has_resolved` axioms for each struct and enum, including user-defined ones (at least where the field is visible). From `TreeMap`'s field, `has_resolved(map) ==> has_resolved(map.root)`; from `Option`, `has_resolved(Some(x)) ==> has_resolved(x)`; from `Box`, `has_resolved(b) ==> has_resolved(*b)`. Chained together, these give the root node, and from there the proof recurses into `left` and `right` until it reaches the value. It is an inductive proof:
  ```rust
  proof fn lemma_node_has_resolved<K: TotalOrdered, V>(node: Node<K, V>, k: K)
      requires
          has_resolved(node),
          node.as_map().dom().contains(k),
      ensures
          has_resolved(node.as_map()[k])
      decreases node,
  {
      if node.left.is_some() && node.left.unwrap().as_map().dom().contains(k) {
          lemma_node_has_resolved(*node.left.unwrap(), k);
      }
      if node.right.is_some() && node.right.unwrap().as_map().dom().contains(k) {
          lemma_node_has_resolved(*node.right.unwrap(), k);
      }
  }
  ```
  `lemma_tree_map_has_resolved(map, k)` matches on `map.root` and calls it.
- **The client:**
  ```rust
  fn tree_map_with_mut_refs(i: u64)
      requires 0 <= i < 3
  {
      let mut a = 0;
      let mut b = 0;
      let mut c = 0;

      let mut tree_map = TreeMap::<u64, &mut u64>::new();
      tree_map.insert(0, &mut a);
      tree_map.insert(1, &mut b);
      tree_map.insert(2, &mut c);

      **tree_map.get_mut(i).unwrap() = 1;

      proof {
          lemma_tree_map_has_resolved(tree_map, 0);
          lemma_tree_map_has_resolved(tree_map, 1);
          lemma_tree_map_has_resolved(tree_map, 2);
      }

      assert(i == 0 ==> (a, b, c) == (1, 0, 0));
      assert(i == 1 ==> (a, b, c) == (0, 1, 0));
      assert(i == 2 ==> (a, b, c) == (0, 0, 1));
  }
  ```

**Check:**
- Excerpts from `20_generic.rs` (verifies).
- `40_resolved_axioms.rs` (new: `struct W<T> { root: Option<Box<T>> }`; a proof fn requiring `has_resolved(w)` and `w.root is Some` ensures `has_resolved(w.root)`, `has_resolved(w.root.unwrap())` and `has_resolved(*w.root.unwrap())` with an empty body): verifies. The same `ensures` without `has_resolved(w)` in `requires` fails (`postcondition not satisfied`); `2 verified, 1 errors`. This confirms the automatic field / `Option` / `Box` chain.
- `41_gen_lemma_noinduction.rs` (`lemma_node_has_resolved` with an empty body): `postcondition not satisfied` under `has_resolved(node.as_map()[k])`; `34 verified, 1 errors`. The recursive calls are the induction.
- `26_gen_tree_noresolve.rs` (no proof block): three `assertion failed`s; `34 verified, 1 errors`.
- `27_gen_tree_two_lemmas.rs` (the lemma called for keys 0 and 1, not 2): the `not all errors may have been reported` note, then three `assertion failed`s, under all three asserts; `34 verified, 1 errors`. **Pause beat 3 answer: none of them verifies.** Every assert names `c`, and with `c`'s reference not known to be resolved, `c`'s value after the borrow is unknown, including the 0 it started with.

**How it plays in the video:**
- **From the tree down to one value** (one frame): the split screen, with the tree now holding three arrows as values (keys 0, 1, 2 → `&mut a`, `&mut b`, `&mut c`). A `has_resolved` stamp lands on the `TreeMap` box and falls down the structure by the automatic rules, drawn as three small gates: *struct field* → *`Some`* → *`Box`*, reaching the root node. From there, the stamp has to choose left or right to reach key `k`; the teal lemma does it, one recursive call per level, `decreases node`. Empty the body (`41`): the stamp stops at the root, red. "Verus gives you one step per type for free. Going down a tree of any depth is an induction, and you write it once."
- **The client, and pause beat 3** (one frame): `tree_map_with_mut_refs` with its three lemma calls, green; the three envelopes open and the 1 flows back into `a`, `b` or `c`. Then the third lemma line is deleted. **Pause beat 3 (4 s countdown):** on screen: *The lemma is called for keys 0 and 1, but not 2. Which of the three asserts verify?* Reveal: all three red.
- **Why** (one frame): the three asserts with `c` highlighted in gold in each tuple. The envelope on `c`'s arrow stays sealed, so its final value is unknown, and `c` might be anything after the borrow. "Every assert talks about all three variables. Even when `i` is 0, the assert needs `c` back, still 0, and nothing has said `c`'s borrow is done." Put the line back: green. Closing line over the full split screen: "The map view, the type invariant, the order, the clone and now the stored borrows: each one was a contract on the right-hand side and a proof that the left-hand side keeps up."

**Terms introduced:** automatic `has_resolved` axioms (struct, `Option`, `Box`), resolution lemma, `lemma_tree_map_has_resolved` (the example's).

---

### 7.13 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the tree | map split screen:
  1. *Specify the view:* a container's contracts are sentences about the `Map` it stands for; the tree's shape never appears on the interface.
  2. *Put the rule in the type:* a type invariant is checked whenever a value is built or changed, assumed with `use_type_invariant`, and invisible to clients; swap the tree out while you work on it.
  3. *Generic means proving what the solver used to know:* a total-order trait carries its lemmas, and `Clone`'s contract passes through `V::clone`'s.
  4. *References flow back only when resolved:* a container needs a lemma from "the container is done" to "each element is done".
- One-line tease, over the orange padlocks that mark `Box::new`'s and `Vec`'s trusted specifications in the corner of the split screen: "Every proof here rests on a few specifications of the standard library that Verus trusts without proof. Where that trust starts, and how a real project keeps it small, is a question of its own."
- End card: *Verified Rust · video 7 of 9*.

**Terms introduced:** none.

---

**Cut, and why:** the balancing strategies the source only names (red–black, AVL and so on; the example is deliberately unbalanced); the line-by-line bodies of `delete_from_optional` and `delete_rightmost` (shown as three cases and three captions instead); the `Node`-level `get_mut` helpers' extra "same keys" conjunct and their full `match` specs; `=~=` versus `==` in the `Node` contracts (`==` verifies too, and the public contracts already use it); the `Option::take` versus local-`swap` difference inside the `Node` helpers; the "safe API" and memory-safety pointer (about the absence of `requires`); the generic `insert`, `delete` and `get_mut` proofs, the `transitive`/`reflexive` call sites and the longer asserts in the source's generic `get` (one branch of `get` carries the point, and `21c` shows the short form suffices); `HashMapWithView` and orders up to an equivalence relation; ordering-compatible `Clone` for keys (the example sidesteps it with `Copy`); `strictly_cloned`; the issue link behind the inline `match` in `Node::clone`; the trigger note on `test_clone_weird_int`; the "Full source" pages themselves, which are the three listings checked above. These are API detail, implementation detail, or repeats of a point already made. The time goes to the two-panel picture that carries the whole case study (contracts on the map, proofs on the tree), to the predicate the client has to carry and the type invariant that removes it (pause beat 1), to what changes when the solver no longer knows the order (pause beat 2), and to resolution flowing back through a container (pause beat 3).

**Frame plan:**
- 7.1 Cold open — 2
- 7.2 What to carry in — 1
- 7.3 A tree, and the map it stands for — 3
- 7.4 Every operation, stated over the map — 4
- 7.5 Handing out a `&mut` into the tree: `get_mut` — 2
- 7.6 The client's side, and the predicate it has to carry — 3 (pause beat 1)
- 7.7 Well-formedness moves into the type — 3
- 7.8 Changing a tree that must always be well-formed — 2
- 7.9 Keys of any type: a total order as a trait — 3 (pause beat 2)
- 7.10 Cloning: a contract built from another contract — 3
- 7.11 References inside a container: a detour through `Vec` — 2
- 7.12 A resolution lemma for the tree — 3 (pause beat 3)
- 7.13 Outro — 1
- **Total: 32 frames, ≈ 20 min**

---

## Part 8. Trust boundaries and real projects *[pp. 339–368]*

**Video:** "Where the Proof Stops" — video 8 of 9 · ≈ 21 min · ≈ 34 frames · pause beats: 3 (§8.4 a slightly wrong `assume_specification`, then `assert(false)`; §8.8 which of five marked lines `--no-cheating` rejects; §8.11 a function verified through a `cfg(verus_only)` branch, built with plain `cargo build`)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part8/` with Verus 0.2026.12.05.6b7d896 and the `cargo-verus` binary from the same build. There are 62 small files, each next to its `.out`. `run.sh` runs the plain ones; `run_flags.sh` re-runs the ones that need a flag, and each such run has its own output: `NAME.nocheat.out` (`--no-cheating`), `NAME.apisafety.out` (`-V check-api-safety`), `NAME.compile.out` (`--compile`, then the binary's output and exit code). The files that need `--no-vstd` or `--crate-type=lib` write plain `NAME.out`. Of the 62, 58 went through `verus` directly. One (`13c_plain_index.rs`) is plain Rust, compiled with rustc 1.98.1 and run. Three (`41_cfg_cargo_main.rs`, `42_ghost_use_cargo_main.rs`, `42b_ghost_use_cfg_cargo_main.rs`) are `main.rs` files from a cargo project, built both with `cargo verus` and with plain `cargo build`. `cargo-verus` ran offline in `cargo/`, with three projects there and every command's output in `cargo/*.out`. `my_project` is made by `cargo verus new --bin`. `ws/` is a workspace whose two crates, `digits` (lib) and `app` (bin), were both made with `cargo verus new`. `existing` is a plain `cargo new` crate converted by hand. The output conventions of Parts 1–7 hold: no `note: verifying root module`, and `error: aborting due to N previous error(s)` after the results line. On screen, show only the error line, the caret line(s), any `failed …` / `help:` label line, and the results line. In this part, paths in messages carry a crate prefix such as `$~21_nocheat_pause::`, which the screen cuts to the bare name.

Five shapes of message are new here:
1. **`--no-cheating` rejections:** `` `assume`/`admit` not allowed with `--no-cheating` ``, `` `external_body`/`assume_specification` not allowed with `--no-cheating` `` and `trusted code may not reference an untrusted item in the same crate; trusted code must be transitively closed`. They stop before the solver, so there is no results line.
2. **Things Verus doesn't know:** `` `…` is not supported (note: you may be able to add a Verus specification to this function with `assume_specification`) `` and `cannot use type/function … which is ignored because it is either declared outside the verus! macro or it is marked as \`external\``. Both come with a `help:` line that spells out the declaration to add.
3. **A second specification for the same function:** `duplicate specification for \`core::mem::swap\``, pointing at both declarations.
4. **The experimental API check:** `` safe API violation: `requires` clause is nontrivial for function … `` and `` … `ensures` clause is nontrivial for trait method … ``.
5. **Cargo output:** each crate prints `Checking <crate>`, then its own results line. A crate that isn't opted in prints no results line at all.

**The spine.** Where the proof stops. One picture is built up through the whole video: the **trust map**, a plan view of a Rust crate.
- **In the middle, a walled garden labelled `verus!`.** Code inside it appears in its mode colours, and its wall is green: this is what Verus checks.
- **Outside, grey land:** ordinary Rust that Verus never reads.
- **Along the inside of the wall, orange tiles with padlocks.** These are the places where Verus takes your word: `assume`, `external_body`, `assume_specification`, and specifications for outside types and traits.
- **Under the whole map, a strip of bedrock:** the command you ran, the solver, the compiler.

The cold open shows a verified program printing a wrong answer, and the bug is in an orange tile.

The video then crosses the wall in both directions:
- **Inward**, verified code calls code Verus can't see. You write a contract, Verus checks every call against it and never proves it. One slightly wrong trusted line makes `assert(false)` provable (pause beat 1).
- **Outward**, unverified code calls verified code. Every `requires` becomes an assumption about a stranger, and so does every `ensures` on a trait that a stranger implements. Memory safety itself is only as good as those assumptions. A verified function read out of bounds when an unverified `main` called it. A division Verus proved safe divided by zero when an unverified trait impl broke its promise. Defensive APIs move preconditions into postconditions, and `-V check-api-safety` checks that they did.

**No-cheating mode** then turns the orange tiles into an audit. Every assumption must live in code marked `#[verus::trusted]`, and that trusted code must be closed under its own references (pause beat 2). A short frame on what "verified" does and doesn't promise lays the bedrock under the map.

The last third is practical: a real project with `cargo verus` (new and existing crates, the three subcommands, passing arguments, workspaces), then the one trapdoor in the build. `cfg(verus_only)` can make the code Verus checks differ from the code `cargo build` compiles (pause beat 3).

The map stays in a corner of every frame, and each section adds a tile, a gate or a crack to it.

### 8.1 Cold open

**What the source covers:**
- The `external_body` example: an iterative Fibonacci `fib_impl` whose contract is trusted and whose body is never verified ("correct, but unproved"). The warning: "wrong specifications can subvert Verus's guarantees".
- The cold open's bug is new: one character changed in that body, `while i < n` → `while i <= n`, so the loop runs one step too far.

**Check:**
- `01_fib_external_body.rs` (the source's `fib_impl` under `#[verifier::external_body]`, a recursive `spec fn fib`, an `external_body` printer, and a `main` that runs `assert(fib(10) == 55) by (compute_only); let r = fib_impl(10); assert(r == 55);` and prints): `2 verified, 0 errors`. With `--compile` the binary prints `fib(10) = 55`.
- `02_fib_trusted_bug.rs` (the same with `while i <= n`): `2 verified, 0 errors`. With `--compile` it prints `fib(10) = 89`.
- `02_fib_trusted_bug.nocheat.out` (`--no-cheating`): two errors, `` `external_body`/`assume_specification` not allowed with `--no-cheating` ``, one under `fn fib_impl(n: u64) -> (result: u64)` and one under `fn print_u64(x: u64)`. No results line.

**How it plays in the video:**
- A `verus!` file: lilac `spec fn fib`, then `fib_impl` with an orange padlock on its body and its contract card (`ensures result == fib(n as nat)`) in white. The blue `main` asserts `r == 55`. The Z3 machine stamps green: `2 verified, 0 errors`. Then `--compile`, and the terminal prints `fib(10) = 89`. A beat of silence. "Verified. And wrong."
- The camera moves into the padlocked body and finds `while i <= n`, highlighted in gold. "Verus never read this loop. Its contract was taken on trust, and the contract was right. The body isn't."
- Second frame: the same command with `--no-cheating`. Two red stamps, one on each padlocked function. "Verus will tell you exactly where it took your word. You only have to ask."
- The trust map draws itself for the first time: green garden, orange padlocked tiles on the wall where `fib_impl` and `print_u64` sit, grey land outside. Beat: "This video is about that wall: what crosses it, in each direction, what Verus takes on trust when it does, and how a real project keeps the trusted part small enough to check by hand." Title card: **Where the Proof Stops** · Verified Rust · video 8 of 9.

**Terms introduced:** trusted code (named), `--no-cheating` (named).

---

### 8.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- `00_refresher.rs` (`double` with `requires x < 1000, ensures r == 2 * x`; a proof fn with `assume(false); assert(2 + 2 == 5);`; a proof fn with `requires a == 3, b == 5` asserting `a - b == -2` for `a, b: u64`; a `main` calling `double(21)`): `4 verified, 0 errors`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts are checked at both ends:* the contract card on `double`. On the caller's side, `requires` lights as "must show". In the body, it lights as "may assume". "A caller sees the card, never the body. Each function is checked once, against contracts only."
  2. *Three modes:* lilac spec (what's true), teal proof (why), blue exec (does the work). "Spec and proof are ghost: checked, then erased. Only the blue code is compiled."
  3. *`assume` is not checked:* `assume(false)` in orange with a padlock, then `assert(2 + 2 == 5)` stamped green. "An assumption is a promise to the solver. If it's false, everything after it is worthless."
  4. *Spec arithmetic is mathematics:* `a - b` with `a = 3`, `b = 5` lands at -2 on the infinite `int` line, off the `u64` segment. "In a contract, `a - b` can be negative, even when `a` and `b` are `u64`."

**Terms introduced:** none new (contract, mode, ghost erasure, `assume`, `int` restated).

---

### 8.3 Where Verus looks, and `external_body` *[pp. 339–340, 346, 348–349]*

**What the source covers:**
- Usually only part of a code base is verified. Verus examines only code that opts in, by being inside `verus!` (or carrying the `#[verus_spec]` / `#[verus_verify]` attributes). It doesn't inspect anything else and promises nothing about it.
- For verified code to call unverified code, Verus must be told the code exists and what to **assume without proof** about it.
- **`#[verifier::external_body]`:** Verus processes the function's specification, not its body, and assumes the specification without proof. "Wrong specifications can subvert Verus's guarantees." The example is `fib_impl`, which is correct but unproved. Without the attribute, Verus would try the body and fail for lack of loop invariants.
- **`#[verifier::external]`:** Verus ignores the item entirely. On its own this adds no assumption, and calling such a function from verified code is an error. The usual pattern is an `external` function `f` called from an `external_body` function `g`, so that the assumption about `g` covers `f` indirectly. (`external` on a trait impl, e.g. `unsafe impl Send`, needs extra care.)
- **The ways to introduce an assumption:**
  - `assume`;
  - axioms: an `external_body` proof function, or an `axiom fn`;
  - axiomatic specifications: an `external_body` exec function, `external_fn_specification`, or `assume_specification`;
  - `external`, indirectly.

  A type marked `external_body` adds no assumption by itself.

**Check:**
- `01_fib_external_body.rs`: as in §8.1.
- `01b_fib_no_external_body.rs` (the attribute removed): the first error is not about invariants. It is `error: loop must have a \`decreases\` clause` under `while i < n`, with `help: to disable this check, use \`#[verifier::exec_allows_no_decreases_clause]\` on the function`, and there is no results line. `01c_fib_no_external_body_dec.rs` (`decreases n - i` added) gives what the source describes: `postcondition not satisfied` under `result == fib(n as nat)` (`at the end of the function body` under `cur`) and `possible arithmetic underflow/overflow` under `cur + prev`; `2 verified, 2 errors`. Show `01c`.
- `51_external_call.rs` (`#[verifier::external] fn log_line(s: &str)` called from `main`): `` error: cannot use function `…log_line` which is ignored because it is either declared outside the verus! macro or it is marked as `external` ``, with `help: the following declaration may resolve this error: assume_specification [crate::log_line] (_0: &str);`. `51b_external_via_body.rs` (the call wrapped in an `external_body` `log_hello`): `1 verified, 0 errors`. The count is `main` alone; `external_body` functions are never counted.

**How it plays in the video:**
- **The trust map** (one frame): the map from the cold open, drawn large and labelled.
  - The garden is a `verus!` block, with code in its mode colours.
  - The grey land is everything outside it: "Verus never reads this, and promises nothing about it."
  - Orange padlocked tiles sit along the inside of the wall.

  "Everything in this video is about one line, the wall: what crosses it, in which direction, and what Verus takes on trust when it does." Caption: *Verus checks only code that opts in.*
- **A contract with no proof behind it** (one frame): the correct `fib_impl` with its orange padlock and white contract card. Pull off the padlock: the body turns blue, and the Z3 machine stamps red twice (the `01c` messages, cut down). "This loop is correct. Proving it needs loop invariants. `external_body` says: not today, take the contract on trust." Put the padlock back: green, and the terminal prints `fib(10) = 55`. Caption: *every call is checked against the contract; the body is never read.*
- **`external` vs `external_body`** (one frame):
  - `log_line`, marked `external`, sits in the grey land. `main` calls it directly: red, with the `cannot use function … ignored` message, and its `help:` line typing itself out in grey.
  - Wrap the call in `log_hello` with an orange padlock: the tile sits on the wall, reaching over it. Green.

  "`external` hides a function from Verus completely. To call it, you need a door in the wall, and the door is an `external_body` function whose contract you vouch for." A strip along the bottom names the orange family: *`assume` · `external_body` · `assume_specification` · axioms*.

**Terms introduced:** unverified code, `#[verifier::external_body]` (as a trust boundary), `#[verifier::external]`, assumption, axiom (named).

---

### 8.4 Specifications for code you didn't write: `assume_specification` *[pp. 340–342]*

**What the source covers:**
- To give a contract to an existing function, say in another crate or in the standard library, you can write an `external_body` **wrapper** that calls it. The source's example wraps `std::mem::swap` in `wrapper_swap`. The catch is that callers must then use the wrapper's name.
- **`assume_specification`** attaches the contract to the existing function itself. It is an item-level directive:
  ```rust
  pub assume_specification<T>[ std::mem::swap::<T> ](a: &mut T, b: &mut T)
      ensures
          *a == *old(b),
          *b == *old(a);
  ```
  After this, `std::mem::swap` can be called from verified code.
- `vstd` already provides this specification, and Verus doesn't allow duplicates. Trying the example needs `--no-vstd`, which isn't recommended.
- `vstd` provides a wide range of standard-library specifications this way, imported automatically with `vstd`. If one is missing, you can add your own `assume_specification` in your crate.

**Check:**
- **Correction:** the source's `ensures *a == *old(b), *b == *old(a)` (in both the wrapper and the directive) is rejected in this version:
  - The error is `error: to dereference a mutable reference parameter in a postcondition, disambiguate by wrapping it in either \`old\` or \`final\``, under the first `a` (`03_wrapper_swap.rs`, and `05b_assume_spec_novstd.rs` with `--no-vstd`).
  - Written the way `vstd` itself writes it (`vstd/std_specs/core.rs`), `*final(a) == *old(b), *final(b) == *old(a)`, both verify: `03_wrapper_swap_final.rs` gives `2 verified, 0 errors` with a test asserting `x == 2 && y == 1` after the swap, and `05b_assume_spec_novstd_final.rs` (`--no-vstd`, the same test) gives `2 verified, 0 errors`.
  - The screen uses the `final` form.
- `04_std_swap_vstd.rs`: with `vstd`, a plain `std::mem::swap(&mut x, &mut y)` followed by `assert(x == 2 && y == 1)` verifies.
- `05_assume_spec_dup_final.rs` (the directive with `vstd` loaded): `` error: duplicate specification for `core::mem::swap` ``, with one span on the user's declaration and one on `vstd/std_specs/core.rs:177`, both labelled `specification declared via \`assume_specification\``.
- `05c_std_swap_novstd_nospec.rs` (`--no-vstd`, no specification): `` `core::mem::swap` is not supported (note: you may be able to add a Verus specification to this function with `assume_specification`) (note: the vstd library provides some specification for the Rust std library, but it is currently limited) ``, with a `help:` giving the declaration.
- `06_abs_diff_nospec.rs` (`3u64.abs_diff(5)`; `vstd` has no specification for `abs_diff`): `` `core::num::impl&%9::abs_diff` is not supported … `` with `help: the following declaration may resolve this error: pub assume_specification [core::num::<impl u64>::abs_diff] (_0: u64, _1: u64) -> u64;`. On screen, cut the path to `…abs_diff`.
- `06b_abs_diff_right.rs` (`ensures r == (if a >= b { a - b } else { b - a })`): `assert(d == 2)` verifies.
- `06c_abs_diff_wrong.rs` (`ensures r == a - b;` then `let d = 3u64.abs_diff(5); assert(false);`): `1 verified, 0 errors`. **Pause beat 1 answer: verifies.** With `--no-cheating`: one error, under the `assume_specification` line.
- `06d_abs_diff_wrong_main.rs` (the same wrong spec): `5u64.abs_diff(3)` then `assert(d == 2)` verifies, and `3u64.abs_diff(5)` then `assert(e == 1000)` verifies too. `06e_abs_diff_wrong_run.rs` (the second half with a printer), with `--compile`: `1 verified, 0 errors`, then the binary prints `3.abs_diff(5) = 2`.
- `grep` over this `vstd` finds more than 600 `assume_specification` declarations (some inside macros that generate several). The screen says "hundreds".

**How it plays in the video:**
- **A label on someone else's function** (one frame):
  - Left: `wrapper_swap` with an orange padlock, calling `std::mem::swap`. It's drawn as a door in the wall with a new name on it.
  - Right: `assume_specification` drawn as an orange label stuck directly onto `std::mem::swap`, out in the grey land, with the two `final` lines on it. "Same contract, and now the name everyone already uses just works."
  - Type it into a file that loads `vstd`: red, `duplicate specification for \`core::mem::swap\``. An arrow runs to `vstd`'s identical label.

  "`vstd` already ships hundreds of these labels for the standard library, and every one of them is orange."
- **When there's no label** (one frame): `3u64.abs_diff(5)`: red, `…abs_diff is not supported`, and the `help:` line types itself out as a template with an empty `ensures`. Fill it in with the `if` version: green, `assert(d == 2)`. "Verus tells you exactly which declaration is missing. What goes into the `ensures` is up to you, and Verus will never check it."
- **Pause beat 1 (4 s countdown):**
  ```rust
  pub assume_specification[ u64::abs_diff ](a: u64, b: u64) -> (r: u64)
      ensures
          r == a - b;

  fn main() {
      let d = 3u64.abs_diff(5);
      assert(false);
  }
  ```
  On screen: *The spec forgot the case a < b. Does `assert(false)` verify?* Reveal: green, `1 verified, 0 errors`.
- **Why** (one frame):
  - The integer line from the refresher: `a - b` with 3 and 5 lands at -2. The result `r` is a `u64`, a segment that starts at 0. The assumed fact `r == -2` has nowhere to land, and the line flashes orange. "The label says `r` is -2. No `u64` is -2. So Verus has been told something impossible, and from an impossible fact anything follows, `false` included."
  - Then `06d`: `5u64.abs_diff(3)`, `assert(d == 2)`, green. "The cases you'd think to test come out right." Then `assert(e == 1000)`, also green, and the terminal from `06e` prints `3.abs_diff(5) = 2`.

  "A wrong trusted spec doesn't fail loudly. It makes wrong things provable."

**Terms introduced:** `assume_specification`, wrapper function, `vstd` standard-library specifications.

---

### 8.5 Types and traits from outside *[p. 342]*

**What the source covers:**
- **Types:** when Verus doesn't recognise a type, `#[verifier::external_type_specification]` makes it aware of the type and all its fields (or variants):
  ```rust
  #[verifier::external_type_specification]
  struct ExSomeStruct(SomeStruct);
  ```
  It must have exactly this form. The name `ExSomeStruct` is arbitrary and is never used anywhere else. Adding `#[verifier::external_body]` keeps the fields or variants hidden.
- **Caution:** Verus assumes no type has a destructor that can panic. Anyone using `external_type_specification` must make sure that holds.
- **Traits:** `#[verifier::external_trait_specification]` adds `requires` / `ensures` to an outside trait's methods. `#[verifier::external_trait_extension]` can add spec helpers. The details are elsewhere in the source.

**Check:**
- `07_ext_type_none.rs` (`pub struct Point { pub x: u32, pub y: u32 }` outside `verus!`, used by `get_x(p: &Point)` inside it):
  - `` error: cannot use type `…Point` which is ignored because it is either declared outside the verus! macro or it is marked as `external` ``;
  - a `help:` that offers `#[verifier::external_type_specification] pub struct ExPoint(crate::Point);`.
- `07b_ext_type_spec.rs` (with that declaration): `2 verified, 0 errors`, including `ensures r == p.x`.
- `07c_ext_type_body.rs` (`#[verifier::external_body]` added to `ExPoint`):
  - `error: disallowed: field expression for an opaque datatype` under `p.x`, labelled `this field expression is disallowed`;
  - a second label on the declaration: `Verus treats this datatype as \`opaque\` because it is marked \`external_body\``.
- `08b_ext_trait_none.rs` (`pub trait Shape { fn sides(&self) -> u32; }` outside `verus!`, called by a generic function inside it): `` `…Shape::sides` is not supported (note: you may be able to add a Verus specification to this function with `assume_specification`) ``.
- `08_ext_trait_spec.rs`:
  ```rust
  #[verifier::external_trait_specification]
  pub trait ExShape {
      type ExternalTraitSpecificationFor: Shape;

      fn sides(&self) -> (n: u32)
          ensures n >= 3;
  }
  ```
  With this, `let n = s.sides(); assert(n >= 3);` in a generic `fn at_least_three<S: Shape>` gives `2 verified, 0 errors`. The `type ExternalTraitSpecificationFor` line is the form `vstd` uses (`vstd/std_specs/clone.rs`); this section of the source doesn't show it.

**How it plays in the video:**
- **A visitor badge for a type** (one frame):
  - `Point` sits in the grey land. `get_x` inside the garden reaches for it: red, `cannot use type … ignored`, with the `help:` line.
  - Type the two-line declaration, and `ExPoint(Point)` is drawn as a badge clipped onto `Point`. It walks through the gate, with its fields visible. Green.
  - Add `external_body` to the badge: the fields frost over, and `p.x` goes red (`field expression for an opaque datatype`).

  Caption: *Verus assumes no type's destructor can panic; with an outside type, that's on you.*
- **A contract for an outside trait** (one frame): `Shape` in the grey land, and `s.sides()` red, `not supported`. The `ExShape` card types in, with `ensures n >= 3` and a padlock: green. Then a fan of `impl Shape for …` boxes appears in the grey land, each with a small orange question mark. "This promise now binds every implementation of `Shape`, including ones Verus will never see. Remember that; it comes back from the other side of the wall."

**Terms introduced:** `#[verifier::external_type_specification]`, opaque type, `#[verifier::external_trait_specification]`.

---

### 8.6 Calling in: unverified callers and memory safety *[pp. 343, 352–355]*

**What the source covers:**
- When unverified code calls verified code, nobody checks the contract at the call. The developer must meet two kinds of assumption:
  - every `requires` of the called function;
  - every trait specification that the called function relies on, for the trait impls that the caller supplies.

  The source's example is verified code **V**, with a trait `Trait` whose `trait_fn` has an `ensures`, and a function `f<T: Trait>`. Unverified code **U** defines `X` and `impl Trait for X`. U may only call `f` safely if `X::trait_fn` really meets V's `ensures`. The stronger the preconditions, the likelier a caller fails them, "meaning that all of your verification work may be undermined".
- **Memory safety is conditional on verification.**
  - Rust enforces memory safety through a contract between safe and unsafe code. Safe code can never cause undefined behaviour (UB). A library built on `unsafe` must offer a safe API that no client can misuse, even a buggy one. This is "unsafe encapsulation", and it is why `Vec`'s index must bounds-check and panic.
  - Verus has no safe/unsafe distinction and no unsafe encapsulation. It verifies memory safety and correctness alike, through specifications.
  - The source's example is a Verus `index` with `requires i < self.len()` and an unchecked read. As plain Rust, it isn't safely encapsulated. Verus makes every verified call meet the `requires`, so UB can't happen in a verified program, but type-checking alone doesn't ensure that.
  - The source's conclusion: if the program verifies, it is memory safe and runs according to its specifications; if it fails to verify, "all bets are off". It adds a warning: calling verified code from unverified code could be memory-unsafe.

**Check:**
- `13c_plain_index.rs` (plain Rust, `v[5]` on a 3-element `Vec`): prints `v[1] = 20`, then panics with `index out of bounds: the len is 3 but the index is 5`; exit 101.
- `13b_get_verified_caller.rs`. The library function is:
  ```rust
  #[verifier::external_body]
  pub fn get(v: &Vec<u64>, i: usize) -> (r: u64)
      requires i < v.len(),
      ensures r == v@[i as int],
  {
      unsafe { *v.get_unchecked(i) }
  }
  ```
  A verified `main` calls `get(&v, 1)`, then `get(&v, 5)`. Verus reports `precondition not satisfied` under `get(&v, 5)` with `failed precondition` on `i < v.len()`; `0 verified, 1 errors`.
- `13_get_unverified_caller.rs` (the same `get`, with `main` *outside* `verus!`): `0 verified, 0 errors`. Nothing was checked: `get` is `external_body`, and `main` was never read. Compiled with `--compile`, it behaved three ways:
  - **Default build:** prints `get(&v, 1) = 20`, then Rust's optional debug check aborts with `unsafe precondition(s) violated: slice::get_unchecked requires that the index is within the slice` and `This Undefined Behavior check is optional, and cannot be relied on for safety.`; exit 134.
  - **`-C debug-assertions=off`:** prints `get(&v, 5) = 35871566856192` and exits 0.
  - **`-C opt-level=3 -C debug-assertions=off`:** prints the first line, then dies with no message; exit 133.
- `33_unverified_trait_impl.rs`. The verified part is a trait `Digit` (`fn digit(&self) -> (d: u64) ensures d < 10;`) and a function `spread<T: Digit>` that returns `100 / (10 - d)`. Outside `verus!`, `struct Ten` has `impl Digit for Ten` returning 10, and `main` calls `spread(&Ten)`. Verus gives `1 verified, 0 errors`: `spread` is proved free of division by zero. Compiled and run, it panics with `attempt to divide by zero` at the line in `spread`; exit 101.
- `33b_verified_trait_impl.rs` (the same `impl Digit for Ten` moved inside `verus!`): `postcondition not satisfied` under `ensures d < 10`, `at the end of the function body` under the `10`; `2 verified, 1 errors`.

**How it plays in the video:**
- **Two ways to keep memory safe** (one frame), split screen:
  - Left, Rust: `v[5]` on a 3-element vector. The terminal shows the `index out of bounds` panic. "Rust's safe API has to survive any caller, so it checks every time and panics."
  - Right, Verus: `get` with its card `requires i < v.len()` and an unchecked read inside. A verified caller tries `get(&v, 5)`: red, `precondition not satisfied`. "Verus doesn't need the check. No verified caller can get past the contract."
- **A caller from outside the wall** (one frame): the same `get`, but `main` now sits in the grey land, outside `verus!`. The verdict reads `0 verified, 0 errors`, with the zero highlighted in gold. Run it: the first line prints `20`. For the second call, three terminal tabs show the three builds side by side: the optional UB check aborting, a 14-digit number of garbage, and a silent death. "The contract was never checked, because the caller was never verified. In Verus, memory safety is a consequence of verification, and that has to hold on both sides of every call." Caption: *if it verifies, it's memory safe; if part of it isn't verified, all bets are off.*
- **Promises a stranger has to keep** (one frame):
  - The `Digit` trait card with `ensures d < 10`, and the verified `spread`, whose `100 / (10 - d)` stamps green: no division by zero is possible.
  - In the grey land, `impl Digit for Ten` returns 10, and one of the orange question marks from §8.5 lights up. Run: `attempt to divide by zero` at a line Verus proved safe.
  - Inset: the same impl inside the garden goes red (`postcondition not satisfied`).

  "An unverified caller owes you two things: every `requires` on what it calls, and every `ensures` on every trait it implements for you."

**Terms introduced:** undefined behaviour (UB), unsafe encapsulation, memory safety conditional on verification, unverified caller.

---

### 8.7 Defensive APIs, and `Drop` *[pp. 343–344, 354–355]*

**What the source covers:**
- **Aim for no preconditions** on functions (and trait functions) that unverified code can reach: "if you don't make any assumptions about your caller, you'll never be disappointed!" Two moves:
  - shift `requires P, ensures Q` into `ensures P ==> Q`;
  - wrap a function that needs `P` for safety in one that checks `P` at run time, and mark the inner function `unsafe`, so a client has to declare that it is bypassing the check.

  The source's example is `index_unchecked` / `index`. For state passed back and forth, a public struct with private fields (or a type invariant) lets pre- and postconditions hold "reasonably" safely.
- **A flag that checks the discipline:** `-V check-api-safety` (experimental) checks that a crate is safe to use from any unverified code that doesn't use `unsafe`.
- **`Drop`:** Verus treats every `drop` as `opens_invariants none` and `no_unwind`. It checks that for verified `Drop` impls; for unverified ones the user must ensure it, and must not instantiate generic type parameters with types whose destructor might panic.

**Check:**
- `12_api_div_requires.rs` (`pub fn average(total: u32, count: u32) -> (r: u32) requires count != 0, ensures r == total / count`): `1 verified, 0 errors`. With `-V check-api-safety`:
  - `` error: safe API violation: `requires` clause is nontrivial for function `…average`; unverified, safe client code may be able to call this function without satisfying the precondition ``, under the signature;
  - no results line.
- `12b_api_div_implication.rs` (returns `Option<u32>`, `ensures count != 0 ==> r == Some(total / count), count == 0 ==> r is None`): `1 verified, 0 errors`, and it passes `-V check-api-safety`.
- `12c_api_div_unsafe.rs` (`pub unsafe fn average_unchecked` with the `requires`, plus a checking `average` wrapper calling it in `unsafe { … }`): `2 verified, 0 errors`, and it passes `-V check-api-safety`. `12d_api_div_unsafe_nocheck.rs` (the wrapper without its `if`): `precondition not satisfied` under `average_unchecked(total, count)`, `failed precondition` on `count != 0`; `1 verified, 1 errors`.
- `10_index_wrapper.rs` (the source's `index_unchecked` / `index`, with `&vec[i]` filling in the `/* ... */` body): `3 verified, 0 errors`. Under `-V check-api-safety` it fails, but on `vstd`'s own function: `` safe API violation: `requires` clause is nontrivial for function `vstd::std_specs::vec::vec_index` ``. The experimental check reports the crate's use of `vec[i]`, even inside the `unsafe` inner function. The screen uses `average`.
- `33_unverified_trait_impl.apisafety.out` (`-V check-api-safety` on the `Digit` example): `` safe API violation: `ensures` clause is nontrivial for trait method `…Digit::digit`; unverified, safe client code may be able to implement this trait without satisfying the postcondition ``, under `ensures d < 10`; `1 verified, 1 errors`.
- **Correction:** the first page on calling verified code from unverified code names the flag `-V check-safe-api`. This version answers `error: unexpected extended option \`-V check-safe-api\`` (`10_index_wrapper.checksafeapi.out`). The other two pages, and `verus --help`, call it `-V check-api-safety`, which is the one that works.
- **`Drop`.** In this version a verified `Drop` must write both clauses itself, rather than having them assumed as the source's "treats `drop` as if it has" suggests:
  - `32b_drop_plain.rs` (a plain `fn drop(&mut self) {}`): `` error: a `Drop` implementation must be marked `opens_invariants none` ``.
  - `32e_drop_no_nounwind.rs` (`opens_invariants none` only): `` error: a `Drop` implementation must be marked `no_unwind` ``.
  - `32_drop_verified.rs` (both clauses, but the body calls an ordinary helper):
    - `` cannot show this call will not unwind, in function marked `no_unwind` ``, with `` perhaps you need to mark this function as `no_unwind`? `` on the helper;
    - `callee may open invariants that caller cannot`;
    - `2 verified, 1 errors`.
  - `32d_drop_ok.rs` (the helper marked `opens_invariants none` and `no_unwind` too): `3 verified, 0 errors`.

**How it plays in the video:**
- **Move the precondition into the promise** (one frame):
  - `average` with `requires count != 0` sits on a gate in the wall facing the grey land. `-V check-api-safety` runs: red, `safe API violation: requires clause is nontrivial …`.
  - Rewrite it to return `Option<u32>`, with `ensures count != 0 ==> r == Some(total / count)` and `count == 0 ==> r is None`. Green, and the API check goes green too.

  "A precondition is a gate you can't guard from outside the wall. An implication is a promise you keep whatever comes in."
- **A fast path behind `unsafe`** (one frame):
  - `pub unsafe fn average_unchecked` keeps the `requires`. The safe `average` checks `count == 0` first, then calls it inside `unsafe { … }`. Both are green, and the API check is green.
  - Delete the `if`: red, `precondition not satisfied` (`12d`).

  "`unsafe` is how Rust says that the caller must promise something. Verus checks that promise for every verified caller, and the keyword warns everyone else." Then the trait from §8.6 runs through the same check: red, `ensures clause is nontrivial for trait method …`. "Trait promises count too."
- **`Drop` runs everywhere** (one frame):
  - A struct leaves scope and its `drop` fires, drawn as a trapdoor that can open from any line of any function.
  - The two required clauses appear as labels on the trapdoor: `opens_invariants none` and `no_unwind`. A plain `drop` goes red, once for each missing clause (`32b`, `32e`). Then `32`: the helper might unwind, red. Mark the helper: green.

  Caption: *an unverified `Drop` must keep the same promise, and nobody checks it; don't fill a generic with a type whose destructor might panic.*

**Terms introduced:** defensive programming, `-V check-api-safety`, `unsafe fn` as a checked fast path, `Drop` requirements (`opens_invariants none`, `no_unwind`).

---

### 8.8 No-cheating mode *[pp. 347–351]*

**What the source covers:**
- **What `--no-cheating` rejects**, anywhere assumptions aren't explicitly allowed:
  - `assume` and `admit`;
  - `#[verifier::external_body]` on functions, axioms included;
  - `assume_specification` and `#[verifier::external_fn_specification]`;
  - `#[verifier::assume_termination]`;
  - `#[verifier::assume_external_impl]`;
  - calls enabled by `externals_available_without_declaration`.

  `#[verifier::external]` is not affected, since on its own it introduces no assumption. The source recommends the flag "to increase your project's assurance".
- **Marking trusted code:**
  - Code is untrusted by default.
  - `#[verus::trusted]` permits assumptions in a file (as an inner attribute, `#![verus::trusted]`), a module, or an item.
  - Children inherit it. `#[verus::untrusted]` opts a child back into checking, and after that none of its descendants may be trusted.
- **Trusted closure:** trusted code must be transitively closed within its crate. Every local item it references must also be trusted, so changes to untrusted code can't affect what trusted code says. References to `vstd` and other crates are fine, and untrusted code may freely reference trusted code. The point is a self-contained trusted base that can be audited.
- **`#[verus::trusted(spec)]`:** only a function's interface (signature and Verus specification) is trusted. Its body stays untrusted.
- **The layout the source suggests:** `#[verus::trusted] mod trusted;` in `lib.rs` holds the models of the environment and external dependencies, and the rest of the crate is fully verified.
- **The command line is trusted too** (from the guarantees page). Flags such as `--verify-function` and `--no-verify` turn checks off during development. "No-cheating mode will report an error if these specific flags are provided", but invoking Verus is still a trusted action.

**Check:**
- `21_nocheat_pause.rs` contains five numbered things:
  1. `assume(a * b == b * a)` in the body of `proof fn lemma_mul_comm`;
  2. `#[verifier::external_body] fn print_u64`;
  3. `#[verifier::external] fn log_line`;
  4. `requires x < 1000` on `double`;
  5. `assert(d == 42)` in `main`.

  Plain run: `3 verified, 0 errors`. With `--no-cheating`: `` `assume`/`admit` not allowed with `--no-cheating` `` under `assume` (1) and `` `external_body`/`assume_specification` not allowed with `--no-cheating` `` under `fn print_u64(x: u64)` (2). `error: aborting due to 2 previous errors`, and no results line. **Pause beat 2 answer: 1 and 2 only.**
- `20b_nocheat_which_uninterp.rs` (the same pattern, plus `uninterp spec fn ready() -> bool;`): with `--no-cheating` the uninterpreted spec function is rejected too, reported as `` `external_body`/`assume_specification` not allowed `` under its name. The source's list doesn't mention uninterpreted functions. A body-less `spec fn` without `uninterp` (`20_nocheat_which.rs`) gets the same error, plus the `uninterp` warning. Not on screen; production note.
- `22_trusted_mod.rs` (1 and 2 moved into `#[verus::trusted] mod environment`, with `main` using `environment::print_u64`): `3 verified, 0 errors`, both plain and with `--no-cheating`.
- `23_trusted_closure.rs` (a crate-level `pub open spec fn limit() -> u64 { 1000 }`, used in the `ensures r < limit()` of an `external_body` `read_input` inside the trusted module), with `--no-cheating`: `error: trusted code may not reference an untrusted item in the same crate; trusted code must be transitively closed` under `limit` in that `ensures`. `23b_trusted_closure_fixed.rs` (`limit` moved into the trusted module): `1 verified, 0 errors`.
- `24_untrusted_child.rs` (a trusted module with an `assume` in `platform_axiom`, and a `#[verus::untrusted] pub mod verified_model` with `assume(false)` inside), with `--no-cheating`: exactly one error, `` `assume`/`admit` not allowed `` under the inner `assume(false)`. The parent's `assume` is accepted.
- `02_fib_trusted_bug.nocheat.out`: as in §8.1.
- **Flags.** `rust_verify/src/config.rs` lists the flags that `--no-cheating` refuses: `--verify-root`, `--verify-module`, `--verify-only-module`, `--verify-function`, `--no-lifetime`, `--no-erasure-check`, `--no-trait-conflicts`, `--no-check-drops`, `--is-vstd`, `--is-core`, `--is-stdlib-outside-of-core`, `-V allow-inline-air` and `-V ignore-unexpected-smt`. Runs on `22_trusted_mod.rs`:
  - `--no-cheating --verify-root --verify-function double`: `` error: `--verify-root` is not allowed with `--no-cheating` `` (`25_nocheat_flags.verifyfn.out`). (`--verify-function` alone is refused anyway: it needs `--verify-root` or `--verify-only-module`.)
  - Without `--no-cheating`, the same flags verify one function and say so: `1 verified, 0 errors (partial verification with \`--verify-*\`)`.
- **Correction:** `--no-verify` is *not* refused.
  - `--no-cheating --no-verify` on `22_trusted_mod.rs` exits 0 and prints nothing at all: no results line (`25_nocheat_flags.noverify.out`).
  - On a file with assumptions (`21_nocheat_pause.rs`), the no-cheating errors still appear (`25_nocheat_flags.noverify_cheatfile.out`), because they are reported before verification.
  - The source's sentence about `--no-verify` is out of date. On screen, the lesson is the results line.
- `trusted(spec)` and the file-level `#![verus::trusted]` were not run; neither is on screen.

**How it plays in the video:**
- **The orange tiles, called to account** (one frame): the trust map. `--no-cheating` switches on, and every orange tile in the garden flashes red, each labelled with its kind (`assume`, `admit`, `external_body`, `assume_specification`, …). `external` items stay grey: they sit outside and assume nothing by themselves. "No-cheating doesn't make assumptions go away. It makes you say where they live."
- **Pause beat 2 (4 s countdown):** `21_nocheat_pause.rs` on screen with five numbered markers in the gutter:
  1. the `assume` in `lemma_mul_comm`;
  2. `#[verifier::external_body] fn print_u64`;
  3. `#[verifier::external] fn log_line`;
  4. `requires x < 1000`;
  5. `assert(d == 42)`.

  On screen: *Run with --no-cheating. Which numbered lines are rejected?* Reveal: red under 1 and 2, with the two cut-down messages. Lines 3, 4 and 5 are untouched. "`requires` and `assert` are checked, so they're never cheating. `external` assumes nothing until something trusted calls it."
- **A fenced yard for the trusted code** (one frame):
  - Lines 1 and 2 move into `#[verus::trusted] mod environment`, drawn as a fenced orange yard inside the garden. `--no-cheating`: green.
  - A trusted `ensures r < limit()` reaches out of the yard to a `limit()` defined in the open garden: red, `trusted code may not reference an untrusted item …`. Move `limit` into the yard: green.
  - A `#[verus::untrusted]` sub-module inside the yard is drawn as a green patch with an `assume(false)` in it: red.

  "An auditor reads the yard and nothing else. So everything the yard depends on has to be in the yard."
- **The command line is trusted too** (one frame): `--no-cheating --verify-root …`: red, `` `--verify-root` is not allowed with `--no-cheating` ``. Then `--no-cheating --no-verify`: the terminal stays empty, and an outline marks where the results line should be. "That run proved nothing, and it didn't say so. The one line to look for is `verification results`. No line, no proof."

**Terms introduced:** no-cheating mode, `#[verus::trusted]`, `#[verus::untrusted]`, trusted closure, trusted base, results line (as a check).

---

### 8.9 What "verified" promises *[pp. 345–347]*

**What the source covers:**
- **Three promises** for code that has opted in and verifies:
  1. memory safe and free of undefined behaviour;
  2. panic-free, modulo resource exhaustion;
  3. correct, in the sense that it meets its specification.

  The third is only as strong as the specification. If a function returning `Option<T>` only promises things about `Some`, it might always return `None`.
- **Not promised:**
  - performance;
  - absence of resource exhaustion (memory, stack), though Verus does verify defensively against unwinding panics;
  - termination of executable code. `decreases` checks are lightweight, and std functions may never return, `Rc` plus interior mutability can encode recursion, and concurrency is harder still;
  - defence against UB in unverified code.
- **Contingent on:**
  - the invocation of Verus being trusted;
  - the assumptions;
  - `vstd`'s specifications, which are written for the pinned Rust toolchain;
  - the precautions for unverified callers;
  - proc macros, which can change code before Verus sees it;
  - unstable Rust features, which Verus tries to reject but may miss;
  - the correctness of Verus, its solvers, and Rust itself (`rustc`, `cargo`).

**Check:**
- `30_weak_spec_none.rs` (`fn find(v: &Vec<u64>, x: u64) -> (r: Option<usize>) ensures r matches Some(i) ==> i < v.len() && v@[i as int] == x`, body `None`): `2 verified, 0 errors`.
- `30b_strong_spec_none.rs` (adding `r is None ==> forall|j: int| 0 <= j < v.len() ==> v@[j] != x`, body still `None`): `postcondition not satisfied` under the new line, `at the end of the function body` under `None`; `1 verified, 1 errors`.
- `30c_strong_spec_impl.rs` (a `while` loop with the invariant `forall|j: int| 0 <= j < k ==> v@[j] != x`): `3 verified, 0 errors`.
- **Termination.**
  - Executable code does get a termination check by default. `31_nonterm_loop.rs` (`loop {}`): `` loop must have a `decreases` clause ``. `31c_nonterm_rec.rs` (a function calling itself): `` recursive function must have a `decreases` clause ``. Both come with the `help:` naming `#[verifier::exec_allows_no_decreases_clause]`.
  - With that attribute, `31d_nonterm_seven.rs` (`fn spin() -> (r: u64) ensures r == 7 { loop {} }`, and `main` asserting `spin() == 7`) gives `3 verified, 0 errors`. `31b_nonterm_allowed.rs` (`ensures false`, and `assert(false)` in `main` after the call) also gives `3 verified, 0 errors`.
  - `--no-cheating` does not reject the attribute (`31b_nonterm_allowed.nocheat.out`: `3 verified, 0 errors`). A verified postcondition means "if it returns".

**How it plays in the video:**
- **Three promises, and the small print on the third** (one frame):
  - Three stamps fill the garden gate: *memory safe · no panics · meets its spec*.
  - `find` with a one-line `ensures` about `Some`, and a body that is just `None`: green. "This function never finds anything, and it meets its spec."
  - Add the `None` line: red. Write the real loop: green.

  "The third promise is exactly as strong as what you wrote down."
- **What isn't promised** (one frame): four grey cards.
  - *fast*;
  - *won't run out of memory or stack*;
  - *returns at all*;
  - *nothing about code Verus never saw*.

  On the third card: `loop {}` goes red without `decreases`. With `#[verifier::exec_allows_no_decreases_clause]`, `ensures r == 7` goes green, and the attribute passes `--no-cheating`. "Verus checks that loops and recursion end, unless you switch that off, and switching it off isn't counted as cheating. A verified result says what a function returns, if it returns."
- **The bedrock** (one frame): the trust map lifts, and a cross-section shows the layers beneath it, bottom to top:
  - Verus, Z3, `rustc` and `cargo`;
  - unstable features and proc macros, both drawn as cracks;
  - `vstd`'s standard-library specs, labelled *for the pinned Rust toolchain*;
  - the orange ring;
  - the command you ran, as the top layer.

  "Every verified result rests on all of these. The orange ring is the part you write, so keep it small, and keep it where an auditor can find it. The rest you share with everyone who uses Verus."

**Terms introduced:** weak specification, partial correctness ("if it returns"), resource exhaustion, trusted computing base (shown as the bedrock; not named in narration).

---

### 8.10 A real project: `cargo verus` *[pp. 358–364]*

**What the source covers:**
- `cargo verus` integrates verification into the normal Cargo workflow, for projects with several crates. `cargo-verus` ships with `verus` in the release packages; check it with `cargo verus --help`.
- **New project:** `cargo verus new --bin my_project` (or `--lib my_library`) creates a correctly configured `Cargo.toml` (with `vstd` as a dependency and the `[package.metadata.verus]` section), `src/main.rs` or `src/lib.rs`, and a `.gitignore`.
- **Existing project:** `cargo add vstd`, `use vstd::prelude::*;` in each root module, and in `Cargo.toml`:
  ```toml
  [package.metadata.verus]
  verify = true
  ```
  Outside a workspace, also add `[lints.rust] unexpected_cfgs = { level = "warn", check-cfg = ['cfg(verus_only)'] }`. In a workspace, add `[workspace.lints.rust]` with the same entry at the root, and `[lints.rust] workspace = true` in each member. Ordinary `cargo` commands (e.g. `cargo build`) still work.
- **Subcommands:**
  - `cargo verus verify` verifies all crates with `verify = true`, dependencies included, and produces no binary. `-p my_crate` limits it to one crate and its dependencies.
  - `cargo verus focus` is like `verify` but skips re-verifying dependencies; they are still built. It keeps its own `target/verus-partial`. Run a full `verify` before committing.
  - `cargo verus build` verifies and compiles; `--release` works.
- **Passing arguments:**
  - Before `--` goes to `cargo`; after `--` goes to every `verus` invocation, e.g. `cargo verus verify -p my_crate --release -- --rlimit 60 --expand-errors`.
  - Verus-relevant cargo options (`-p`, `--workspace`, `--features`, …) must come before generic flags such as `--release`.
  - Crate-specific Verus flags like `--verify-function` are unlikely to work for every crate. `--fwd-verus-args-to all | roots | deps` chooses which crates get the Verus arguments. The default is `all` for `verify`/`build` and `roots` for `focus`.
- **Workspaces:** each crate opts in by itself, and crates without `verify = true` are compiled normally. Use `--workspace` or `-p`.
- **Incremental verification:** `.vir` files sit next to the `.rlib`s, and Cargo's fingerprints trigger re-verification downstream. `cargo clean` removes them.

**Check:** all of this was run offline in `cargo/`, with `cargo-verus` from the same build on `PATH`.
- **`cargo verus new --bin my_project`:**
  - It prints `Created new Verus project at my_project` and creates `Cargo.toml`, `src/main.rs` and `.gitignore` (`/target`).
  - The `Cargo.toml` has `vstd` as a *path* dependency on this local checkout; a release install would point at the published crate, which wasn't checked. It also has `[package.metadata.verus] verify = true`, and the `[lints.rust]` `verus_only` entry with a long explanatory comment.
  - `src/main.rs` holds `fn main() { assert(1 == 0 + 1); }` inside `verus!`.
  - `cargo verus new --help` shows `<--bin <BIN>|--lib <LIB>>`.
- **`cargo verus verify`:**
  - Output is `Checking …` per crate, each followed by its results line. In this setup `vstd` is itself verified as a dependency (`verification results:: 2368 verified, 0 errors`), then `my_project` gives `1 verified, 0 errors`.
  - With the assert changed to `0 + 2`: `assertion failed`, `0 verified, 1 errors`, then `` error: could not compile `my_project` (bin "my_project") due to 1 previous error ``; exit 101.
- **Incremental:**
  - A second `verify` re-checks only `my_project` (`Finished … in 0.62s`), but only once `VERUS_Z3_PATH` is set explicitly.
  - Without that, this development build re-verified `vstd` on every run (Cargo's fingerprint log: `stale: changed env "VERUS_Z3_PATH"`). Production note.
- **An existing crate:** `cargo new --bin existing`, with `vstd` added by hand as a path dependency (`cargo add vstd` was not run: it needs the registry; **unchecked**) and `use vstd::prelude::*;`.
  - *Without* `verify = true`: `cargo verus verify` compiles the crate silently. The wrong `assert(1 == 0 + 2)` passes, and there is no results line, only two `unexpected cfg` warnings about `verus_keep_ghost`.
  - After adding `verify = true`: still no results line. Cargo's cached build isn't invalidated by the metadata change.
  - Once the source changed (or after `cargo clean -p existing`): `assertion failed`, `0 verified, 1 errors`.
  - Production note: after opting in a crate that was already built, change a file or clean it.
- **The lint:** with `#[cfg(verus_only)]` in the code, a plain `cargo build` without the `[lints.rust]` entry warns `` unexpected `cfg` condition name: `verus_only` `` at the attribute. With the entry, there is no warning.
- **Workspace `ws/`:** `digits` (lib, `pub fn last_digit(n: u64) -> (d: u64) ensures d < 10, d == n % 10`) and `app` (bin, path dependency on `digits`, with a `#[verus::trusted] mod io` holding an `external_body` printer, and `main` asserting `last_digit(1234) == 4`). The root `Cargo.toml` is `[workspace] members = ["digits", "app"]`.
  - `cargo verus verify`: `digits` `1 verified`, `app` `1 verified`.
  - `cargo verus verify --workspace` after no change: only `app` re-checked, `0.68s`.
  - `cargo verus focus -p app`: `digits` shows `Checking` with no results line (built, not verified), and `app` gives `1 verified`.
  - `cargo verus build --release`, then `./target/release/app`: prints `4`.
- **Arguments:**
  - `cargo verus verify -p app --release -- --rlimit 60 --expand-errors` works.
  - The reverse order, `--release -p app`, also worked here, so the ordering rule didn't bite in this case. The screen keeps the documented order.
  - `cargo verus verify -- --no-cheating` (the default, `all`) fails on `vstd`: `` error: `--is-vstd` is not allowed with `--no-cheating` ``.
  - `cargo verus verify --fwd-verus-args-to roots -- --no-cheating`: all green.
  - With `#[verus::trusted]` removed from `app`'s `io` module: `` `external_body`/`assume_specification` not allowed with `--no-cheating` `` at `app/src/main.rs:9`, then `` could not compile `app` ``.

**How it plays in the video:**
- **A new project** (one frame):
  - A terminal: `cargo verus new --bin my_project`, then the file tree (`Cargo.toml`, `src/main.rs`, `.gitignore`).
  - `Cargo.toml` opens with three highlighted parts: the `vstd` dependency; `[package.metadata.verus] verify = true` in gold ("the opt-in"); and the `[lints.rust]` entry, with a grey caption *for `verus_only`; more on that in a moment*.
  - `cargo verus verify`: a results line for each crate. Change the assert to `0 + 2`: red, with the familiar message inside cargo's output.
- **Opting in an existing crate** (one frame): a three-item checklist, ticked in turn: *add `vstd` as a dependency (`cargo add vstd`)* · *`use vstd::prelude::*;` in each root module* · *`verify = true`*. Then untick the third: the wrong assert compiles silently, and the outline from §8.8 marks the missing results line. "A crate that hasn't opted in is just compiled. No error, no warning, no results line." Grey caption: *opted in a crate that was already built? change a file or `cargo clean` before trusting the result.*
- **Three subcommands** (one frame): the workspace drawn as two crates, `digits` → `app`, with three lanes across it.
  - `verify`: both crates stamped green.
  - `focus -p app`: `digits` drawn as a grey box, built but not stamped, and `app` stamped. "Fast while you're working on one crate; run a full `verify` before you commit."
  - `build --release`: a binary prints `4`.

  Caption: *plain `cargo build` works too.*
- **Arguments and the whole workspace** (one frame):
  - The command `cargo verus verify -p my_crate --release -- --rlimit 60 --expand-errors`, with two brackets under it: *Cargo arguments* and *Verus arguments*.
  - The `--fwd-verus-args-to` table (`all`, `roots`, `deps`).
  - Then a demonstration: `-- --no-cheating` with the default goes to every verified crate, `vstd` included, and comes back red (`--is-vstd is not allowed with --no-cheating`). With `--fwd-verus-args-to roots` it goes only to your own crates: green. Remove `#[verus::trusted]` from `app`'s `io` module: red, at `app/src/main.rs:9`.

  "That's no-cheating as a habit: one flag in the command you run before every commit."

**Terms introduced:** `cargo verus`, `cargo verus new` / `verify` / `focus` / `build`, `[package.metadata.verus] verify = true`, workspace, `--fwd-verus-args-to`, incremental verification.

---

### 8.11 Ghost erasure and the `verus_only` switch *[pp. 362, 367–368]*

**What the source covers:**
- **Ghost erasure** removes ghost code from executables, so some names that exist while verifying don't exist when compiling. A `use crate::ghost_mod::ghost_fn;` of a spec function fails to compile.
- **`verus_only`** is a `cfg` flag that is on during verification and off otherwise, so `#[cfg(verus_only)]` can guard such `use` lines. It can also set verification-only attributes, e.g. `#![cfg_attr(verus_only, verifier::loop_isolation(false))]`.
- **Caution:** use it only for `use` statements and config attributes. Conditional compilation of *code* can be unsound. The source's example:
  ```rust
  fn f() -> (u: u32)
    ensures u != 0
  {
    #[cfg(verus_only)]
    { return 0; }
    #[cfg(not(verus_only))]
    { return 42; }
  }
  ```
  The source says this "will verify successfully, even though `f()` returns 42 when running the executable". The option may change, since Verus is under active development.
- **`Cargo.toml`:** since Rust 1.80, an undeclared `cfg` warns. The `[lints.rust]` entry declares it, and `cargo verus new` adds it.

**Check:**
- `42_ghost_use_cargo_main.rs` (the source's `ghost_mod` / `test_mod` in `my_project`):
  - `cargo verus verify`: `2 verified, 0 errors`.
  - Plain `cargo build`: `` error[E0432]: unresolved import `crate::ghost_mod::ghost_fn` ``, labelled `` no `ghost_fn` in `ghost_mod` ``.
  - `42b_ghost_use_cfg_cargo_main.rs` (the `use` guarded with `#[cfg(verus_only)]`): plain `cargo build` succeeds.
- **Correction.** The source's unsoundness example has its two branches the wrong way round.
  - `40_cfg_verus_only_source.rs` (exactly as printed) does *not* verify: `postcondition not satisfied` under `u != 0`, `at this exit` under `return 0;`; `1 verified, 1 errors`. Verus checks the `verus_only` branch, and that branch returns 0.
  - `40b_cfg_verus_only_swapped.rs` (`return 42` under `verus_only`, `return 0` under `not(verus_only)`, plus a `main` that asserts `u != 0` and prints): `2 verified, 0 errors`.
- **Which builds see which branch:**
  - `verus --compile` keeps `verus_only` on, so its binary prints `f() = 42` (`40b_cfg_verus_only_swapped.compile.out`).
  - `41_cfg_cargo_main.rs` (the same file as `my_project/src/main.rs`): `cargo verus build` gives `2 verified, 0 errors`, and the binary prints `f() = 42`.
  - Plain `cargo build` compiles without verifying, and the binary prints `f() = 0`. **Pause beat 3 answer: 0.**
  - So the gap opens only in builds that don't go through Verus.

**How it plays in the video:**
- **What erasure leaves behind** (one frame):
  - `ghost_mod` with a lilac `ghost_fn`, and `test_mod` with its `use` line pointing at it. `cargo verus verify`: green.
  - Plain `cargo build`: the lilac code fades (erasure), the `use` line now points at nothing, and E0432 appears in red.
  - Add `#[cfg(verus_only)]` above the `use`: it fades together with the ghost code. Green.

  Caption: *`verus_only` is on while Verus runs, and off in a plain build.*
- **Pause beat 3 (4 s countdown):**
  ```rust
  fn f() -> (u: u32)
      ensures u != 0,
  {
      #[cfg(verus_only)]
      { return 42; }
      #[cfg(not(verus_only))]
      { return 0; }
  }
  ```
  Below it, `main` with `let u = f(); assert(u != 0);` and a print, and the `cargo verus verify` result in green. On screen: *Verus proved u != 0. Built with plain `cargo build`, what does this print?* Reveal: the terminal prints `f() = 0`.
- **Why** (one frame):
  - Two copies of `f` side by side: *what Verus checked* (`verus_only` on: `return 42`) and *what `cargo build` compiled* (`verus_only` off: `return 0`). For the first time, the trust map's wall runs through the middle of a function.
  - Two small terminals: `cargo verus build` prints 42, plain `cargo build` prints 0.

  "`cfg(verus_only)` lets the code Verus checks differ from the code that ships. Use it on `use` lines and attributes, never on code."

**Terms introduced:** ghost erasure (restated for builds), `cfg(verus_only)`, `#[cfg(verus_only)]` on `use`.

---

### 8.12 Tools around the edges *[pp. 356–357, 365–366]*

**What the source covers:**
- **Editors:** VS Code with `verus-analyzer` (a Verus fork of `rust-analyzer`); Emacs with `verus-mode.el` (syntax highlighting, verification on save, jump-to-definition), set up by pointing `verus-home` at Verus.
- **Singular** is needed for the `integer_ring` solver mode:
  - install version 4.3.2 (other versions are untested, and 4.4.0 is known to be incompatible), via `brew` or `apt-get`;
  - set `VERUS_SINGULAR_PATH`;
  - build Verus with `--features singular`.
- **Verusdoc** post-processes `rustdoc` output so that specifications (`requires`, `ensures`) appear in the generated documentation. The `rustdoc` invocation has to be set up by hand.

**Check:**
- `50_integer_ring.rs` (`proof fn … by (integer_ring) requires (x - y) % m == 0, ensures (x * x - y * y) % m == 0`) with this build: `` error: please cargo build with `--features singular` to use `integer_ring` attribute ``. Singular isn't installed here.
- The editor set-ups and Verusdoc were not run (**unchecked**); the frame shows only their names, and no command from them.

**How it plays in the video:**
- One frame, three tiles:
  - **An editor** showing a red squiggle under a failed `ensures`: *VS Code: verus-analyzer · Emacs: verus-mode*. "Errors appear on save, where you're typing."
  - **The `integer_ring` error** in red, with the caption *needs Singular 4.3.2 and a Verus built with `--features singular`*.
  - **A drawn documentation page** for a function, with its `ensures` line under the signature: *Verusdoc: specs in your docs.*

  Keep it quick.

**Terms introduced:** verus-analyzer, Singular (named), Verusdoc (named).

---

### 8.13 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the completed trust map:
  1. *Inward:* `external_body` and `assume_specification` are contracts that Verus checks every call against and never proves. A wrong one makes wrong things provable.
  2. *Outward:* an unverified caller owes every `requires` and every trait `ensures`. Memory safety is conditional on verification, so a public API shouldn't have preconditions, and `-V check-api-safety` checks that it doesn't.
  3. *Audit:* `--no-cheating` confines every assumption to `#[verus::trusted]` code that is closed under its own references. Look for the results line.
  4. *Build:* `cargo verus` verifies the crates that opt in; `cfg(verus_only)` is for `use` lines and attributes only.
- One-line tease, over the orange tiles: "Every attribute, flag and keyword in this video has a precise meaning, and so do the dozens that never made it on screen. Knowing exactly what each one promises is the last piece."
- End card: *Verified Rust · video 8 of 9*.

**Terms introduced:** none.

---

**Cut, and why:**
- **Commands and set-up text** (manual, long, and unchecked here): the Verusdoc `rustdoc` command and its example output, the Emacs configuration snippet, and Singular's per-platform installation steps beyond one caption.
- **Rare directives and flags.** These are named in a list at most:
  - the other directives `--no-cheating` covers (`external_fn_specification`, `assume_termination`, `assume_external_impl`, `externals_available_without_declaration`);
  - `#[verus::trusted(spec)]` and the file-level `#![verus::trusted]` (not run; the module form carries the idea);
  - `#[verifier::external_trait_extension]`;
  - the `#[verus_spec]` / `#[verus_verify]` attribute syntax;
  - `--no-vstd` (used only in the checks);
  - `external` on a trait impl (`unsafe impl Send`).
- **Secondary routes:**
  - the public-struct-with-private-fields route to safe APIs (type invariants are another video's subject, and this one stays standalone);
  - the source's `index_unchecked` example on screen (it verifies, but the experimental API check reports `vstd`'s `vec_index` on it, so `average` carries the same point cleanly).
- **Cargo detail:** the `-Z` spelling, the full list of Verus-relevant cargo options, and `target/verus-partial`.
- **Edge cases:** the `loop_isolation` `cfg_attr` example; exception safety and the `Rc`-knot route to non-termination; the uninterpreted-function and `--no-verify` findings beyond the one "no results line" beat.
- **Links and pointers:** the Rustonomicon link, the GitHub discussion link, and "see …" pointers.

These are API detail, set-up text that dates quickly, or points already made once. The time goes to the trust map: a wrong trusted spec (pause beat 1), unverified callers breaking memory safety and trait promises, the no-cheating audit (pause beat 2), and the one build switch that can split what is verified from what runs (pause beat 3).

The material honestly supports about 34 frames. The section text is about 6k words, but a good third of it is set-up instructions, and the checks added runnable demonstrations (the wrong `abs_diff` spec, the out-of-bounds read, the divide-by-zero through a trait, the `cargo build` that prints 0) that carry most of the frames.

**Frame plan:**
- 8.1 Cold open — 2
- 8.2 What to carry in — 1
- 8.3 Where Verus looks, and `external_body` — 3
- 8.4 Specifications for code you didn't write: `assume_specification` — 4 (pause beat 1)
- 8.5 Types and traits from outside — 2
- 8.6 Calling in: unverified callers and memory safety — 3
- 8.7 Defensive APIs, and `Drop` — 3
- 8.8 No-cheating mode — 4 (pause beat 2)
- 8.9 What "verified" promises — 3
- 8.10 A real project: `cargo verus` — 4
- 8.11 Ghost erasure and the `verus_only` switch — 3 (pause beat 3)
- 8.12 Tools around the edges — 1
- 8.13 Outro — 1
- **Total: 34 frames, ≈ 21 min**

---

## Part 9. Reference *[pp. 369–561]*

**Video:** "The Fine Print" — video 9 of 9 · ≈ 21 min · ≈ 34 frames · pause beats: 3 (§9.4 a `&&&` list and an `&&` chain around the same `forall`, on the empty sequence; §9.8 `assert(false)` after a call that can only unwind; §9.10 `exec_spec_verified!` on a spec `avg` with no `recommends`)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part9/` with Verus 0.2026.12.05.6b7d896 and the `cargo-verus` binary from the same build. There are 108 small files, each next to its `.out`. `run.sh` runs the plain ones; `run_flags.sh` re-runs the two that need `--compile` and writes `NAME.compile.out` (verification, then the binary's output and exit code). Of the 108, 107 went through `verus` directly. One (`81_verus_spec_cargo_main.rs`) is the `main.rs` of a cargo project in `cargo/spec_attr/`, run with both `cargo verus verify` and plain `cargo build` (default toolchain 1.98.1); its outputs are in `cargo/spec_attr_*.out`, summarised in `81_verus_spec_cargo_main.out`. The source's whole syntax-by-example listing (pp. 373–387) was also run as one file, `02_syntax_example.rs`: `46 verified, 0 errors`. The output conventions of Parts 1–8 hold: no `note: verifying root module`, and `error: aborting due to N previous error(s)` after the results line. On screen, show only the error line, the caret line(s), any `failed …` / `help:` / `note:` label line, and the results line. Paths in messages carry a crate prefix such as `$~51e_no_unwind_when_bail::`, which the screen cuts to the bare name.

Six shapes of message are new here:
1. **Termination:** `could not prove termination`, under the recursive call.
2. **Parsing the spec language:** `non-associative operator requires additional parentheses` (a chain of `<==>`), and a `Chainable` trait error for `a == b == c` on booleans.
3. **Invariant names:** `callee may open invariants that caller cannot`, with three labels (callee, caller, call site).
4. **Unwinding:** `cannot show this call will not unwind, in function marked \`no_unwind\``, with the label `this condition needs to hold to show that the callee will not unwind` on the callee's `no_unwind when …`.
5. **Signature inheritance:** `trait method implementation cannot declare \`requires\` clauses; these can only be inherited from the trait declaration` (and the same for an `unwind` specification).
6. **Not supported yet:** `Verus does not currently support destructuring assignment` and `… function pointer types`.

**The spine.** The fine print. A reference can't be narrated front to back, and half of it restates rules taught elsewhere, so this video is built around one question asked of one file: *can you read every line of this?* The file is `01_fine_print.rs`: 45 non-blank lines about decimal digits that verify. Between them they use a chained comparison on `char`, a `&&&` list, `<==`, a cast inside a cast, `matches … ==>` with `is`, `decreases … via`, `returns`, `no_unwind`, and a proof function whose parameter is ghost without saying so. It sits in the corner of every frame with nine numbered gold markers on those spots. The cold open asks about one of them: flip `<==` to `==>`, one character, and the file stops verifying.

Each section starts from a marker, zooms out to the precise rule behind it, proves the rule with a small check (usually one that fails in a surprising way), and ends with the marker turning into a plain footnote number. The order is the order in which you read a line:
- **What a value is** in a spec: integers, `char`, `Box`, `&`, `&mut`, raw pointers, strings.
- **How an expression parses:** the precedence ladder, the arrows, `&&&` (pause beat 1).
- **What the operators compute:** widening, the named wrapping operations, bits, casts; and the operators that are really method calls, `@`, `[]`, `has`, with `is` and `matches`.
- **Whole items:** termination clauses (`decreases_to!`, `when`, `via`), every clause a signature can carry (pause beat 2 on `no_unwind when`), and variable modes.

The last third leaves the file's syntax behind and asks what else the same code could be: spec functions turned into running code by `exec_spec_verified!` (pause beat 3), the same functions written as ordinary Rust with `#[verus_spec]`, then the attributes worth knowing, what isn't supported yet, and one card of precise rules for features taught elsewhere. The outro shows the file again, every marker resolved.

### 9.1 Cold open

**What the source covers:**
- The cold open's file is new, written for this video from features the source lists: `01_fine_print.rs`, with `is_digit` (`'0' <= c <= '9'`), `all_digits` (a two-line `&&&` list), `bit_len` (recursion on `n >> 1`, with `decreases n via bit_len_ends` and a `#[via_fn]` proof), `digit_value` (`returns (c as u32 - '0' as u32) as u32`, `no_unwind`) and `first_digit`:
  ```rust
  fn first_digit(v: &Vec<char>) -> (r: Option<u32>)
      ensures
          r matches Some(d) ==> d < 10,
          r is None <== v@.len() == 0,
  ```
- The source's implication page (p. 489): `P <== Q` is `Q ==> P`, "sometimes useful for readability when the consequent is more naturally written first".

**Check:**
- `01_fine_print.rs`: `5 verified, 0 errors` (with `#[trigger] s[i]` in `all_digits` to silence the trigger note).
- `01b_fine_print_arrow.rs` (the last line flipped to `r is None ==> v@.len() == 0`): `postcondition not satisfied` under that line, `at the end of the function body` under the final `if`; `4 verified, 1 errors`. A vector `['x']` is non-empty and still gives `None`.

**How it plays in the video:**
- The whole file fills the screen in small type. The Z3 machine stamps green: `5 verified, 0 errors`. Nine numbered gold markers pop up over it, one at a time: (1) `'0' <= c <= '9'`, (2) `&&&`, (3) `<==`, (4) the double `as`, (5) `matches` and `is`, (6) `via`, (7) `returns`, (8) `no_unwind`, (9) the parameter `n` of the `#[via_fn]` proof. "This file verifies. Every line of it is legal Verus. How many of these lines could you explain, exactly?"
- Zoom on the last two lines of `first_digit`'s contract. "This arrow points left. It says: if the vector is empty, the result is `None`." The `<==` flips to `==>`: red, `postcondition not satisfied`. A small drawn panel: a one-element vector holding `'x'` goes into `first_digit`, and `None` comes out (no code, just the picture). "One character, and it's a different promise. Here, the fine print *is* the meaning."
- Title card: **The Fine Print** · Verified Rust · video 9 of 9. The file shrinks into the bottom-left corner, markers still lit, and stays there.

**Terms introduced:** `<==` (named), fine print (the video's frame).

---

### 9.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates what the rest of the video relies on, so it stands alone.

**Check:**
- `00_refresher.rs` (`double` with `requires x < 1000, ensures r == 2 * x`; a `spec fn min` with a `proof fn lemma_min`; a proof fn with `requires a == 3, b == 5` asserting `a - b == -2` for `a, b: u64`; a `main` calling `double(21)`): `4 verified, 0 errors`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *Contracts:* the card on `double`. "A caller must show the `requires` and may assume the `ensures`. It never sees the body."
  2. *Three modes:* lilac spec (what's true), teal proof (why), blue exec (does the work). "Spec and proof code are ghost: checked, then erased."
  3. *Spec arithmetic is mathematics:* `a - b` with 3 and 5 lands at -2 on the infinite `int` line, off the `u64` segment.
  4. *Sequences and views:* `v@` turns a `Vec` into a `Seq`, and `forall|i: int| 0 <= i < s.len() ==> …` reads "for every index of `s`".

**Terms introduced:** none new (contract, mode, ghost erasure, `int`, view, `forall` restated).

---

### 9.3 What a value means in a spec *[pp. 466–472, 485]*

**What the source covers:**
- **Every type gets a mathematical domain**, sometimes cut down by a validity predicate. Integer types are ℤ with a range; `bool` is {true, false}.
- **`char` is an integer** in the ranges `[0, 0xD7FF] ∪ [0xE000, 0x10FFFF]` (Unicode scalar values; the surrogates 0xD800–0xDFFF are left out). Spec equality on `char` is integer equality. In spec code `char` converts to and from every integer type with `as`, which is more permissive than exec code.
- **`Box<T>` and `&T` are just `T`.** `Box::new`, `&x` and `*x` are the identity in specs; equality is the pointee's.
- **`&mut T` is an abstract type**, compatible with a triple (current value, pointer, borrow id), reasoned about through `*x` and `*final(x)`. There is no extensional equality: two mutable references are provably equal only if they come from the same borrow and nothing was written in between. Spec `==` on `&mut` differs from exec `==`, which compares the values.
- **Raw pointers** `*const T` / `*mut T` are the triple `(addr(), metadata, provenance)`, and `*const`/`*mut` are the same in specs. Spec equality compares all three; exec `==` compares only address and metadata.
- **`String` and `str`** are abstract, with a surjective view to `Seq<char>`. They have no extensional equality, so reason about equality through `@`. Ill-formed UTF-8 isn't supported. String literals are opaque until `reveal_strlit`.

**Check:**
- `10_char.rs`: `0 <= c as int <= 0x10FFFF`, `!(0xD800 <= c as int <= 0xDFFF)`, `'A' as u32 == 65`, `is_digit('7')` with `'0' <= c <= '9'` (a chain on `char`), `!is_digit('x')` and `(65u16 as char) == 'A'` all verify: `2 verified, 0 errors`.
- `10b_char_exec_cast.rs` (`x as char` with `x: u16` in an exec fn): `error[E0604]: only \`u8\` can be cast as \`char\`, not \`u16\``, from rustc, with `help: consider using \`char::from_u32\` instead`.
- `11b_box_ref_ok.rs`: `*Box::new(x) == x`, `Box::new(x) == Box::new(x)`, and `x == y` with `x: &u64, y: u64` all verify: `3 verified, 0 errors`. `11_box_ref.rs` (`Box<u64> == &u64`) is a type error (`SpecEq<&u64>` not implemented); `==` across wrappers works between `T` and `&T`, not between `Box<T>` and `&T`.
- `12_mutref_eq.rs` (the source's two examples): `assertion failed` under `a_ref1 == a_ref2` (two borrows of `a`, both holding 0) and under `snapshot1 == snapshot3` (before and after `*a_ref = 30`); `a_ref1 == a_ref1` and `snapshot1 == snapshot2` verify. `1 verified, 2 errors`.
- `13_ptr_eq.rs` (exec `let b = x == y;` on two `*mut u8`, then inside `if b`): `assert(x.addr() == y.addr())` verifies and `assert(x == y)` fails. `1 verified, 1 errors`. Exec equality didn't tell the solver anything about provenance.
- `14_str_eq.rs` (`requires a@ == b@`, two `&str`): `assert(a == b)` fails; `15_string_view_eq.rs`: `a@ =~= b@` verifies. A literal's length is unknown without `reveal_strlit` (`lit_hidden`: `assertion failed` under `s@.len() == 3`); with it, `s@[0] == 'a'` verifies.

**How it plays in the video:**
- **Values as points** (one frame): the integer line again. `u8` is a bright segment from 0 to 255. Then `char` slides in as a segment from 0 to 0x10FFFF with a dark hole cut out at 0xD800–0xDFFF, labelled *surrogates: not chars*. Marker 1 in the corner file (`'0' <= c <= '9'`) lights: two short ticks at 48 and 57. "In a spec, a character is a number. That's why you can chain comparisons on it." A small split: lilac `(65u16 as char) == 'A'` green; blue `x as char` with `x: u16` red with rustc's E0604. "Specs can convert anything to anything; running code can't." Then `Box<T>` and `&T` drawn as glass wrappers around a value: *in a spec, the wrapper isn't there.*
- **Two references to one thing** (one frame): `let a_ref1 = &mut a; let a_ref2 = &mut a;` drawn as two arrows into the same box holding 0. `assert(a_ref1 == a_ref2)`: red. Each arrow carries a sealed envelope (its final value, drawn with the sealed-envelope motif for `final`) and a small tag with its own borrow number. "A mutable reference isn't just an address and a value. It also carries what it will hold when the borrow ends. Two separate borrows are two separate things." Then the snapshot strip: `snapshot1`, `snapshot2`, a write of 30, `snapshot3`. The first two match (green); the third doesn't (red). Caption: *in a spec, `&mut` equality is "the same borrow, unchanged", never "same value"*.
- **Equal when running, not when proving** (one frame): two raw pointers drawn as cards with three fields, `addr`, `metadata` and a coloured *provenance* stripe. The exec `x == y` compares the first two fields and returns `true`; inside the `if`, `x.addr() == y.addr()` goes green and `x == y` goes red, with the stripes highlighted in gold. Then two `&str` cards whose `@` views are both `"hi"`: `a@ == b@` green, `a == b` red. "For pointers and strings, compare what you can see: the address, or the view."

**Terms introduced:** mathematical domain, validity range, Unicode scalar value (named), provenance (named), spec equality vs exec equality on `&mut`, pointers and strings.

---

### 9.4 Reading a spec expression *[pp. 473–477, 486–489]*

**What the source covers:**
- **Spec expressions** look like a subset of Rust, with differences: only pure calls; `let` but no `let mut`; `&&` and `||` don't short-circuit, because nothing in a spec has effects; `&`, `*` and `Box::new` are accepted only to satisfy the type checker.
- **The precedence table**, tightest first: `.` `->`; `has` `is` `matches`; `*` `/` `%`; `+` `-`; `<<` `>>`; `&`; `^`; `|`; the comparisons `==` `!=` `<=` `<` `>=` `>` (which require parentheses); `&&`; `||`; `==>` (right-associative); `<==` (left-associative); `<==>` (requires parentheses); `..`; `=`; closures, `forall`, `exists`, `choose`; `&&&`; `|||`. Rust's own operators keep Rust's ordering.
- **Implication:** `P ==> Q` is `!P || Q`; `P <== Q` is `Q ==> P`; `P <==> Q` is `P == Q`, and binds much more loosely than `==`, so it often needs no parentheses.
- **Chained comparisons:** `a op1 b op2 c …` is the conjunction of adjacent pairs, with the middle values shared; the operators are `<`, `<=`, `>`, `>=`, `==`, and all operands must be integer types.
- **`&&&` and `|||`:** prefix forms of `&&` and `||`, looser than every other operator, including `forall`. Each operand is introduced by its operator, so clauses can be added or reordered without touching the others.
- **`=~=` and `=~~=`** mean exactly `==`; they only change what the solver tries (extensionality).

**Check:**
- `21_implication.rs`: `(a ==> b ==> c) == (a ==> (b ==> c))`, `(a ==> b ==> c) == (a && b ==> c)`, `(a <== b) == (b ==> a)`, `(a <== b <== c) == ((a <== b) <== c)`, `(a <==> b && c) == (a == (b && c))`, `(a ==> b <==> !a || b)`, and the source's `false <== false <== false` all verify: `3 verified, 0 errors`.
- `22_chain_eq.rs`: `requires a <= b < c == d` gives `a < d`, and `a < b > c` (directions may mix) means `a < b && b > c`: `3 verified, 0 errors`. `22d_mixed_eq_imp.rs`: `a == b ==> c || !c` and `a == b <==> b == a` parse without parentheses and verify.
- `22b_iff_chain.rs` (`a <==> b <==> c`): `error: non-associative operator requires additional parentheses`, caret on the second `<==>`.
- `22c_eq_chain_bool.rs` (`a == b == c` with three `bool`s): three `the trait bound \`bool: vstd::prelude::Chainable\` is not satisfied` errors. A chain is for integers; on booleans write `(a == b) == c`.
- `50c_returns_prec.rs` (`returns 2 * x as u16` for `x: u8`, return type `u16`): `type of \`returns\` clause does not match function return type`, `the \`returns\` clause has type \`int\``. `as` binds tighter than `*`, so this is `2 * (x as u16)`, widened to `int`. Shown here as the precedence trap that Rust's own ordering sets.
- `24b_has_prec.rs` (`requires s has x + 1`): `error[E0599]: no method named \`spec_add\` found for type \`bool\``. `has` binds tighter than `+`, so this is `(s has x) + 1`.
- `20_prefix_forall.rs`:
  ```rust
  spec fn p1(s: Seq<int>) -> bool {
      &&& forall|i: int| 0 <= i < s.len() ==> s[i] > 0
      &&& s.len() > 2
  }

  spec fn p2(s: Seq<int>) -> bool {
      forall|i: int| 0 <= i < s.len() ==> s[i] > 0 && s.len() > 2
  }
  ```
  With `s = Seq::<int>::empty()`, `assert(!p1(s))` and `assert(p2(s))` both verify: `2 verified, 0 errors`. `20b_pause_question.rs` (asserting `p1(s)` and `p2(s)`): `assertion failed` under `p1(s)` only. **Pause beat 1 answer: `p1(s)` is false, `p2(s)` is true.** In `p2`, `s.len() > 2` sits inside the `forall`, behind the `==>`, so on an empty sequence there's nothing to check.

**How it plays in the video:**
- **The ladder** (one frame): the precedence table drawn as a vertical ladder, *binds tighter* at the top and *binds looser* at the bottom. Rungs are coloured by family: field access; `has is matches`; arithmetic; bits; comparisons (marked *needs parentheses*); `&&` `||`; the three arrows; `forall exists choose`; `&&&` `|||` at the very bottom. Two traps drop onto their rungs:
  - `2 * x as u16` with brackets drawing themselves around `x as u16`, and the red `the \`returns\` clause has type \`int\``. "`as` binds tighter than times. That's Rust's rule, and it holds in specs too."
  - `s has x + 1` with brackets around `s has x`: red.

  "When a spec says something odd, the first suspect is where the brackets really are."
- **Arrows and chains** (one frame): three cards.
  - `a ==> b ==> c` folds into `a && b ==> c` (right-associative).
  - `r is None <== v@.len() == 0` from the corner file (marker 3 lights) is redrawn with its arrow turned round: `v@.len() == 0 ==> r is None`. "`<==` is the same arrow, read from the right."
  - `a <==> b <==> c`: red, `non-associative operator requires additional parentheses`. `a <= b < c == d` unfolds into three `&&` parts; `a == b == c` on booleans: red. Caption: *chains are for integers (and `char`)*.
- **Bullets** (one frame): `all_digits` from the corner file (marker 2) with its two `&&&` bullets. The ladder appears beside it with `&&&` at the very bottom, below `forall`. "`&&&` is the loosest operator in the language. Each bullet ends everything before it, a `forall` included. That's why it's safe to write long contracts as lists." A grey caption: *`=~=` and `=~~=` mean `==`; they only change what the solver tries*.
- **Pause beat 1 (4 s countdown):** `p1` and `p2` side by side, and below them `let s = Seq::<int>::empty();` with two blank verdict boxes, `p1(s)` and `p2(s)`. On screen: *s is empty. Which of p1(s) and p2(s) is true?* Reveal: `p1(s)` red, `p2(s)` green. In `p2`, a lilac bracket stretches from `forall` to the end of the line, swallowing `s.len() > 2`, with the `==>` highlighted in gold; for an empty `s`, no `i` passes `0 <= i < 0`, so the whole thing is true. In `p1`, the bracket stops at the next `&&&`, and `s.len() > 2` stands alone: false. "`forall` reaches as far right as it can. `&&&` is the one thing that stops it."

**Terms introduced:** operator precedence, associativity (left / right / non-associative), `<==`, prefix `&&&`/`|||` (restated with their rule), chained comparison (rule: integers only), no short-circuiting in specs.

---

### 9.5 Arithmetic, bits and casts: the edge cases *[pp. 478–484]*

**What the source covers:**
- **Result types:** `+`, `-` and `*` give `int` (except `nat + nat` and `nat * nat`, which give `nat`); `/` gives `int` for signed types and `int`, and keeps the type for unsigned types and `nat`; `%` keeps the type. Operands need not have the same type. The named `add`, `sub` and `mul` keep the operand type and truncate.
- **Quotient and remainder** are Euclidean (remainder never negative), and unspecified for a zero divisor; restated with a table against Rust's `/` and `%`. `vstd` adds `pow`, `pow2` and `log`.
- **Bit operators:** `&`, `|`, `^` need operands of one type and are independent of width, even for negatives. Shifts may mix types; a negative shift amount is unspecified, and in specs there's no upper bound on it. `>>` is width-independent; `<<` has the left operand's type and truncates (no widening). The default solver doesn't know these definitions: use `bit_vector` or `compute`.
- **`as`:** any of the integer types, `int`, `nat` and `char` cast to any other. To `int`: always exact. To `nat`: unspecified if negative. To `char`: unspecified outside the valid range. To a fixed-width type: truncation (the low N bits), but that definition isn't exported to the default solver; use `bit_vector` or `compute`. A pointer cast to an integer means `ptr.addr() as …`; casting an integer to a pointer with `as` isn't supported.

**Check:**
- `30_result_types.rs` (`let s: int = a + b; let p: nat = n * m; let t: nat = n + m; let q: u8 = a / b; let r: u8 = a % b; let d: int = x / y; let e: i8 = x % y; let f: int = n - m;` with `a, b: u8`, `n, m: nat`, `x, y: i8`): `2 verified, 0 errors`. `30b_result_types_bad.rs` (`let d: i8 = x / y;`): `error[E0308]: mismatched types … expected \`i8\`, found \`int\``.
- `31b_add_wrap_split.rs`: `add(3u8, 4u8) == 7u8` verifies with the default solver; `add(255u8, 1u8) == 0u8` fails (`assertion failed`) and verifies `by (bit_vector)`, as does `add(x, 1u8) == 0u8 || add(x, 1u8) == x + 1`. `5 verified, 1 errors`.
- `33_bits.rs`: `assert(x & 0 == 0)` for `x: u8` fails with the default solver; `by (bit_vector)` proves it, `(1u8 << 8u8) == 0u8` and `(-1i8) & 5i8 == 5i8`. In exec code, `x << 8u8` on a `u8` gives `error: possible bit shift underflow/overflow`. `5 verified, 2 errors`.
- `32b_cast_split.rs`:
  - `assert((300u16 as u8) == 44)`: `assertion failed`, with `note: recommendation not met: value may be out of range of the target type (use \`#[verifier::truncate]\` on the cast to silence this warning)`.
  - `by (bit_vector)`: verifies, and so does `(x as u8) == x % 256` for any `x: u16`.
  - `x < 256` ⇒ `(x as u8) == x` verifies with the default solver.
  - `((-1int) as nat) >= 0` verifies (it's a `nat`); `((-1int) as nat) == 0` fails.
- **Correction:** the source says truncation can be reasoned about with the compute solver as well as `bit_vector`. In this version it can't.
  - `32b_cast_split.rs`, `(300u16 as u8) == 44` `by (compute)`: `warning: computation clipped an integer that was out of range`, then `assertion failed … simplified to clip(u8, 300) == 44`.
  - `32_cast.rs`, `by (compute_only)`: `error: \`assert_by_compute_only\` failed to simplify down to true; instead got: clip(u8, 300) == 44`.
  - `31_add_wrap.rs`: the same for `add(255u8, 1u8) == 0u8` (`clip(u8, 256) == 0`).
  - On screen, only `bit_vector` is offered for truncation.
- `99_truncate.rs` (`let b = #[verifier::truncate] (x as u8);` then `assert(b == x % 256)`): `assertion failed` with no recommendation note. The attribute only silences the note. (`99b_truncate_bv.rs`: `by (bit_vector)` doesn't see `b`'s definition, because the bit-vector solver treats every free variable symbolically, so it fails too. Production note.)

**How it plays in the video:**
- **What type comes out** (one frame): a small table with operand chips going in and a result chip coming out. `u8 + u8 → int`, `nat * nat → nat`, `u8 / u8 → u8`, `i8 / i8 → int`, `u8 % u8 → u8`. The `i8 / i8` row flashes the red `expected \`i8\`, found \`int\``. Then marker 4 in the corner file lights: `(c as u32 - '0' as u32) as u32`. The inner subtraction drops onto the integer line as an `int`, and the outer `as u32` puts it back on the `u32` segment. "In a spec, subtracting two `u32`s gives an `int`. To promise a `u32` you have to say so." A strip below: `add(255u8, 1u8)` wraps to 0, drawn as a dial; *the named `add`, `sub`, `mul` stay in their type and wrap; the default solver knows them only when nothing wraps*.
- **Bits** (one frame): `x & 0 == 0` red with the default solver, green `by (bit_vector)`. `1u8 << 8u8` drawn as eight bits sliding off the left edge into a bin: 0, no widening. Then the same shift in blue exec code: red, `possible bit shift underflow/overflow`. "The default solver treats bit operators as unknown functions. Ask the bit-vector solver."
- **Casts** (one frame): four lanes into `as`:
  - *to `int`*: always exact (green);
  - *to `nat`*: a negative number goes in and a "?" chip comes out;
  - *to `char`*: a number in the surrogate hole goes in and a "?" comes out;
  - *to `u8`*: 300 goes in, a dial wraps to 44, but the default solver's stamp is red, with the note in grey. `by (bit_vector)` turns it green.

  "Truncation is defined. It just isn't something the default solver knows. Inside the range, a cast is exact and nothing special is needed." Grey caption: *`#[verifier::truncate]` silences the note; it proves nothing.*

**Terms introduced:** widening (restated as a result-type table), `add`/`sub`/`mul` (truncating), width-independent bit operators, truncation not exported, `#[verifier::truncate]`.

---

### 9.6 Operators that are really method calls *[pp. 497–501]*

**What the source covers:**
- **Desugaring:** `e@` is `e.view()`, `e[i]` in a spec is `e.spec_index(i)`, `a has b` is `a.spec_has(b)` and `a !has b` is `!a.spec_has(b)`, each resolved by ordinary Rust method lookup. In exec code `[]` is still Rust's indexing.
- **`is` / `!is`:** the left side is an enum value and the right side an unqualified variant name.
- **`matches`** has two forms. `e matches pat && cond` is a `match` that gives `cond` on a match and `false` otherwise. `e matches pat ==> cond` gives `true` otherwise. The pattern's variables are in scope in `cond`.

**Check:**
- `24c_has_custom.rs` (a `struct Bag { items: Vec<u64> }` with `spec fn spec_has(&self, x: u64) -> bool { self.items@.contains(x) }` and `spec fn spec_index(&self, i: int) -> u64 { self.items@[i] }`; a bag of 7 and 9): `b[1] == 9`, `b has 9` and `b !has 8` all verify, with no hints. `24_has_custom.rs`, the same with a `=~=` hint, and the source's `set![1, 2]` with `s has 1`, `s !has 3`: verifies. Both `3 verified, 0 errors`.
- `24d_view_custom.rs` (`struct Celsius { tenths: i32 }` with a plain `spec fn view(&self) -> int { self.tenths / 10 }`, no `View` trait): `assert(t@ == 21)` for `tenths: 215` verifies.
- `23_matches.rs`: for `x: Option<int> = None`, `!(x matches Some(v) && v > 3)`, `x matches Some(v) ==> v > 3`, `x is None`, `x !is Some` all verify; for `Some(5)` both forms and `x->0 == 5` verify. `3 verified, 0 errors`.

**How it plays in the video:**
- **Your type, the same operators** (one frame): the `Bag` struct with two short lilac methods, `spec_has` and `spec_index`. Then three lines light up one at a time, each with its desugaring sliding out beneath it in grey: `b has 9` → `b.spec_has(9)`, `b[1]` → `b.spec_index(1)`, `t@` → `t.view()` (on `Celsius`). All green. "These operators are spelled like syntax, but they're method calls. Give your type the method, and it gets the operator."
- **Two ways to match** (one frame): marker 5 lights on `r matches Some(d) ==> d < 10` (and the `is` beside it) in the corner file. Two rows run the same `None` through both forms: `matches … &&` drops into a box marked *no match ⇒ false*, `matches … ==>` into *no match ⇒ true*. "The arrow form says: *if* it's a `Some`, then this holds. That's why the contract still holds when `first_digit` finds nothing." `is` and `!is` appear as one-line chips beside it.

**Terms introduced:** desugaring, `spec_has` / `spec_index` / `view` as hooks, `!has`, matches-and vs matches-implies.

---

### 9.7 Termination fine print: `decreases_to!`, `when`, `via` *[pp. 502–504, 522–523, 535–538]*

**What the source covers:**
- **The check:** at every recursive call (including calls round a mutually recursive group), the caller's `decreases` measure must *decrease-to* the callee's. Mutually recursive functions need measures of the same length.
- **`decreases_to!(e1, …, en => f1, …, fn)`** is that relation as a spec expression: lexicographic over the top-level lists. The relation covers all values:
  - integers `x > y >= 0`;
  - a datatype to a "potentially recursive" field (one that mentions the type or a type parameter);
  - a `spec_fn` to its result;
  - a `Seq` to an element, or to a strictly smaller subrange (`axiom_seq_len_decreases` is more general and must be called explicitly);
  - a `Vec` to its view.

  Tuples are datatypes, not lexicographic. `*final(x)` is not a subfield of `x`.
- **`when cond`:** the condition may be assumed when proving termination, but the function is only defined where it holds. Outside it, the function is "some unknown function".
- **Helping Verus prove termination:** a `proof { }` block inside the spec function (it helps only with termination), or `via f` naming a `#[via_fn]` proof function with the same parameters, for keeping the definition clean. The example is `floor_log2` on `n >> 1`, which needs `by (bit_vector)` to see `(n >> 1) < n`.

**Check:**
- `40_decreases_to.rs` (the source's examples, plus `20int, 9int => 11int, 15int`): all verify. `40b_decreases_to_fail.rs`: `8int => -2int` and `(20int, 9int) => (11int, 15int)` fail (`assertion failed`); `s => s.drop_last()` verifies. `40e_seq_push.rs`: `s.push(1) => s` and `s => s.update(0, 7)` both fail; length alone doesn't count, as the source says.
- **Correction (minor):** the source's commented-out failing examples use unsuffixed literals (`decreases_to!(8 => -2)`, `(20, 9) => (11, 15)`). Uncommented, those are type errors (`40c_source_range.rs`: `type annotations needed … hint_please_add_suffix_on_literal_like_100u32_or_100int_or_100nat`), not failed assertions. The screen uses `8int` and so on. `40d_source_slice.rs`: the source's `s => s[1..3]` verifies.
- `41_when_none.rs` (`spec fn steps(n: int) -> int decreases n { if n == 0 { 0 } else { 1 + steps(n - 1) } }`): `error: could not prove termination` under `steps(n - 1)`; `1 verified, 1 errors`.
- `41b_when.rs` (the same with `when n >= 0`):
  - `reveal_with_fuel(steps, 3); assert(steps(2) == 2);` verifies, and so does `steps(-1) == steps(-1)`.
  - `steps(-1) == 1 + steps(-2)` fails. It is printed between two `note: recommendation not met` notes, each pointing at `when n >= 0` and at a call with a negative argument.
  - `4 verified, 1 errors`.

  So the `when` condition also acts as a `recommends`, which the source doesn't mention.
- `42_floor_log2_plain.rs`: `could not prove termination` under `floor_log2(n >> 1)`. `42b_floor_log2_proof_block.rs` (the inline `proof { assert(n > 1 ==> (n >> 1) < n) by (bit_vector); }`, plus `floor_log2(8) == 3` `by (compute_only)`): `4 verified, 0 errors`. `42c_floor_log2_via.rs` (the `via` version): `3 verified, 0 errors`. `42d_via_empty.rs` (a `#[via_fn]` with an empty body): `could not prove termination` again.
- `01_fine_print.rs`'s `bit_len` uses the same `via` pattern (`n != 0 ==> (n >> 1) < n`).

**How it plays in the video:**
- **What "smaller" means** (one frame): a staircase going down, with a pair on each step: `8 ⇒ 4` (green), `8 ⇒ -2` (red, the step below 0 is missing), `Some(8) ⇒ 8` (a box to its contents), `s ⇒ s[2]`, `s ⇒ s[1..3]`, `s.push(1) ⇒ s` (red: *not by length alone*). Then two lists: `12, 8, 1 ⇒ 12, 4, 50000` green, with the first equal pair greyed and the second pair circled: "a list decreases if its first difference goes down, whatever comes after." And `(20, 9) ⇒ (11, 15)` written as one tuple: red. "Inside a tuple, the order doesn't count. The comma list does."
- **Defined only where it ends** (one frame): `steps` on the integer line. Without `when`, a recursive call at -1 points to -2, -3, … off the left edge: red, `could not prove termination`. Add `when n >= 0`: the right half of the line goes lilac (defined), the left half grey with a "?" (*some unknown function*). `steps(2) == 2` green; `steps(-1) == 1 + steps(-2)` red, with the grey `recommendation not met` note pointing at `when`. "`when` buys termination by giving up the values outside it."
- **A proof that the measure shrinks** (one frame): `floor_log2` red under `floor_log2(n >> 1)`. Two fixes side by side:
  - left, the `proof { … by (bit_vector) }` block inside the lilac body;
  - right, the body clean, with `via floor_log2_decreases_proof` and a separate teal `#[via_fn]` function.

  Both green. Then marker 6 in the corner file lights on `bit_len`'s `via`. "Same proof, kept out of the definition. Leave the `via` function empty and the red comes back."

**Terms introduced:** decreases-to, `decreases_to!`, lexicographic order (restated), potentially recursive field, `when` clause, `via` / `#[via_fn]`.

---

### 9.8 Everything a signature can say *[pp. 519–530]*

**What the source covers:**
- **The three signature shapes:**
  - An exec signature takes `requires`, `ensures`, `returns`, `opens_invariants` and an unwind clause. Its arguments and results must be exec.
  - A proof signature adds an optional `by (integer_ring | bit_vector | nonlinear_arith)` and `decreases`; `axiom fn` is a proof fn with no body. Its arguments are ghost by default, or `tracked`.
  - A spec signature takes `recommends` and `decreases`, an openness (`open`, `closed`, or `open(crate)` and the like; `closed` means `open(self)`), and `uninterp`.
- **`returns e`** is sugar for `ensures result == e`, alone or with `ensures`. `#[verifier::allow_in_spec]` lets an exec function with `returns` be used in specs, meaning its `returns` value.
- **`opens_invariants any | none | [names…]`:** exec defaults to `any`, proof to `none`.
- **Unwinding:** no clause means the function may unwind; `no_unwind`; `no_unwind when cond` (if `cond` holds, the call won't unwind). Verus rules out common causes of unwinding (such as overflow) anyway. Nothing may unwind while an invariant is open; `Drop` must be `no_unwind`. The source's example:
  ```rust
  fn get(&self, i: usize) -> (res: T)
      ensures i < self.len() && res == self[i]
      no_unwind when i < self.len()
  ```
  "If the function returns normally, then `i < self.len()`."
- **Inheritance:** a trait impl inherits `requires` (it can't add any), inherits `ensures` (it may add more), and inherits `opens_invariants` and the unwind clause unchanged. A call that resolves statically uses the impl's stronger spec.
- **`FnOnce`:** `call_requires(f, args)` and `call_ensures(f, args, out)`. The source says the generated axioms are only implications (`requires ==> call_requires`, `call_ensures ==> ensures`) for every function. A non-static call is treated as if it might open any invariant.

**Check:**
- `50_returns.rs` (`#[verifier::allow_in_spec] fn double(x: u8) -> u16 returns (2 * x) as u16 { 2 * (x as u16) }`, a `spec fn quad(x: u8) -> int { 2 * double(x) }`, and a caller asserting `double(100) == 200` and `quad(3) == 12`): `3 verified, 0 errors`. `50b_returns_no_allow.rs` (no attribute): `error: cannot call function \`…double\` with mode exec` in `quad`.
- `51d_panic.rs` (`if i >= n { panic!("out of bounds"); }`): `precondition not satisfied`, `failed precondition` on `false` in `vstd`'s specification of `core::panicking::panic`. Verified code can't simply panic: every `panic!` must be proved unreachable.
- So the source's `get` can't be written with a `panic!` in its body, and `51g_get_no_bail.rs` (body just `v[i]`) fails `precondition not satisfied` on the index. `51e_no_unwind_when_bail.rs` gives it a body that unwinds through a trusted helper:
  ```rust
  #[verifier::external_body]
  fn bail()
      ensures
          false,
  {
      panic!("index out of bounds");
  }

  fn get(v: &Vec<u64>, i: usize) -> (res: u64)
      ensures
          i < v.len() && res == v@[i as int],
      no_unwind when i < v.len()
  {
      if i < v.len() {
          v[i]
      } else {
          bail();
          0
      }
  }
  ```
  In a `no_unwind` caller, `get(v, 1)` (with `v.len() == 3`) verifies. `get(v, 5)` gives `cannot show this call will not unwind, in function marked \`no_unwind\``, labelled `call to …get might unwind`, with `this condition needs to hold to show that the callee will not unwind` under `i < v.len()`. `4 verified, 1 errors`.
- `51f_pause_get.rs` (the same `bail` and `get`; a caller with `requires v.len() == 3` doing `let y = get(v, 5); assert(false);`): `3 verified, 0 errors`. **Pause beat 2 answer: verifies.** The `ensures` says that if `get` returns, `5 < 3`. So the line after the call is reachable only if the call never returns normally.
- `51_no_unwind_when.rs` and `51b_no_unwind_caller_bad.rs` (production notes): `vec![…]` inside a `no_unwind` function can't be shown not to unwind (allocation, `write_box_via_move`, `new_uninit`). The screen's callers take `v` as a parameter.
- `52_opens_invariants.rs`: a function marked `opens_invariants none` may call another `opens_invariants none` function and a proof fn. A call to a plain exec fn gives `callee may open invariants that caller cannot`, with labels `invariants opened by callee` (on the callee), `invariants opened by caller` (on `none`) and `at this call-site`. Calling a generic `F: Fn(u8) -> u8` from such a function gives the same error. `4 verified, 2 errors`.
- `53_inherit.rs` (trait `Scale` with `requires x < 100, ensures r >= x`; `impl Scale for Twice` adding `ensures r == 2 * x`): the concrete call `t.scale(10)` proves `r == 20`, and the generic call proves only `r >= 10`. `4 verified, 0 errors`. `53b_inherit_requires.rs` (the impl adds `requires x < 50`): `trait method implementation cannot declare \`requires\` clauses; these can only be inherited from the trait declaration`. `53c_inherit_nounwind.rs` (the impl adds `no_unwind`): `trait method implementation cannot declare an \`unwind\` specification; this can only be inherited from the trait declaration`.
- **Correction:** `54_fnonce.rs` (a named `fn inc(x: u8) -> (r: u8) requires x < 10 ensures r == x + 1`) proves `call_requires(inc, (5u8,))` and also the converse directions:
  - `call_ensures(inc, (5u8,), 6u8)` verifies;
  - `!call_requires(inc, (50u8,))` verifies.

  `7 verified, 0 errors`. `54b_fnonce_closure_trait.rs`: a closure with the same contract behaves the same way (both directions). For a trait method called through `S::m`, only the implication holds: `forall|r| call_ensures(S::m, (&s, 5u8), r) ==> r == 6` verifies and `call_ensures(S::m, (&s, 5u8), 6u8)` fails. So in this version, the implication-only form holds for trait methods, not for "all functions" as the source says. Not on screen beyond one caption.

**How it plays in the video:**
- **The full card** (one frame): the contract card from the refresher grows extra rows, each a labelled slot: `requires` · `ensures` · `returns` · `opens_invariants` · `no_unwind`. Beside it, the proof card adds `by (…)` and `decreases`, and the spec card has `recommends` · `decreases … when … via` · `open`/`closed` · `uninterp`. Marker 7 in the corner file lights on `digit_value`'s `returns`, and `returns e` folds into `ensures result == e`. Then `double` with `#[verifier::allow_in_spec]`: a lilac `quad` calls it and goes green; delete the attribute and it's red (`cannot call function … with mode exec`). "With `returns`, an exec function can stand in a spec as the value it returns."
- **Two ways out of a function** (one frame): marker 8 lights on `digit_value`'s `no_unwind`, then `get` is drawn as a box with two exits, *returns* at the bottom and *unwinds* on the side (a trapdoor). The `ensures` is painted on the bottom exit only; `no_unwind when i < v.len()` is painted on the trapdoor as *closed when …*. The trapdoor's only way out is `bail()`, with an orange padlock. Before that, a red flash of `51d`: a plain `panic!` in verified code fails `precondition not satisfied`. "In verified code a panic is something you prove can't happen. So the only way through this trapdoor is code you trust." A `no_unwind` caller calls `get(v, 1)`: green. `get(v, 5)`: red, with the condition highlighted under the callee.
- **Pause beat 2 (4 s countdown):**
  ```rust
  fn caller(v: &Vec<u64>)
      requires
          v.len() == 3,
  {
      let y = get(v, 5);
      assert(false);
  }
  ```
  with `get`'s card visible above it. On screen: *v has 3 elements. Does assert(false) verify?* Reveal: green, `3 verified, 0 errors`. The bottom exit's `ensures` is filled in with 5 and 3, `5 < 3`, and crossed out; the only exit left is the trapdoor, and `assert(false)` sits on a path nothing can reach. "If `get` returns, then 5 is less than 3. It doesn't, so the next line never runs, and anything is true there."
- **Inherited, and generic** (one frame): three short beats on one frame.
  - The `Scale` trait card, with an impl card under it. Adding an `ensures` line is green, and a concrete call sees `r == 20`. Adding a `requires` line is red, with the cut-down inheritance message. Adding `no_unwind` is red too. "An impl may promise more. It may never ask for more, or change how it exits."
  - `opens_invariants`: a `none` function calling a plain exec function is red (`callee may open invariants that caller cannot`), and calling a closure is red as well. Caption: *exec defaults to `any`, proof to `none`; a call through a function value counts as `any`*.
  - Grey caption: *for a function value, `call_requires` and `call_ensures` carry the contract; through a trait method, only one way.*

**Terms introduced:** signature clause, `returns`, `#[verifier::allow_in_spec]`, `opens_invariants any / none`, unwinding (restated), `no_unwind when`, signature inheritance, static resolution, `call_requires` / `call_ensures` (restated).

---

### 9.9 Variable modes: ghost, tracked and the wrappers *[pp. 388–393; the mode lines of the syntax example, pp. 373–387]*

**What the source covers:**
- **Three variable modes:** `exec`, `ghost` and `tracked`; only `exec` variables exist in compiled code.
  - Spec code: variables are always ghost.
  - Proof code: ghost by default, `tracked` if marked.
  - Exec code: exec by default; `let ghost` and `let tracked` are allowed, but those may only be assigned inside `proof { }`.
- **Ghost vs tracked:** both are erased. Ghost values have no lifetime checking and can be created or copied freely. Tracked values are checked for ownership like real ones, which is what permission tokens rely on.
- **Exec signatures and struct fields must be exec,** so ghost and tracked data travel inside `Ghost<T>` and `Tracked<T>`, unwrapped by `Ghost(x)` / `Tracked(x)` patterns, with `x@` for the inner value. A proof fn's `tracked` return applies to the whole return type, so mixed returns use `(Tracked<X>, Ghost<Y>)` or a `tracked struct` with `ghost`/`tracked` fields. `let tracked (Tracked(x), Ghost(y)) = …;` also lets exec code call a proof fn outside a proof block. A tracked `&mut` parameter is `Tracked(x): Tracked<&mut X>`, passed as `Tracked(&mut x)`.
- A cheat sheet of seven call patterns.

**Check:**
- `60_ghost_assign.rs` (`let ghost mut x = 5int; proof { x = 7; } x = 9;`): `error: cannot access spec-mode place in executable context` under the `x` of `x = 9`. `60b_ghost_assign_ok.rs` (without that line, then `assert(x == 7)`): `2 verified, 0 errors`.
- `63_tracked_move.rs` (`proof fn twice(tracked t: Token) { consume(t); consume(t); }`): rustc's `error[E0382]: use of moved value: \`t\``. `63c_ghost_copies.rs` (`let a = t; let b = t;` with a ghost `t: Token`): `4 verified, 0 errors`. `63b_ghost_to_tracked.rs` (passing a ghost `t` to a `tracked` parameter): `error: expression has mode spec, expected mode proof`.
- `61_exec_param_ghost.rs` (`fn takes(x: u32, ghost bound: int)`): `error: expected \`:\``. `62_wrappers.rs` (`fn takes(x: u32, Ghost(bound): Ghost<int>) requires x < bound`, called as `takes(5, Ghost(10))`; the source's `test_tracked_mut` / `test_call_ghost_mut` with `*final(g) == *old(g) + 1`): `5 verified, 0 errors`.
- **Correction:** the cheat sheet's first pattern, `proof fn example(tracked x: X, ghost y: Y)`, doesn't parse: `64a_cheat_sheet_source_ghost_kw.rs` gives `error: expected \`:\`` at `y`. Proof parameters are ghost by default, so write `y: Y`. `64_cheat_sheet.rs` (with `y: int`; a proof fn returning `(tracked ret: (Tracked<X>, Ghost<int>))` with `ensures ret.1@ == 7`, unwrapped in exec code by `let tracked (Tracked(x), Ghost(y)) = make();`, then `example_exec(Tracked(x), Ghost(y))`; and a `proof { example(x, y); }` call): `7 verified, 0 errors`.
- Production note (not on screen): `61b_exec_param_int.rs`, an exec fn with a plain `bound: int` parameter, verifies and even compiles when nothing calls it; `61c_exec_param_int_call.rs` (called as `takes(5, 10)`) fails as a type error, `expected \`int\`, found integer`. The screen uses the `Ghost<int>` form only.

**How it plays in the video:**
- **Two kinds of ghost** (one frame): marker 9 lights in the corner file on `proof fn bit_len_ends(n: u64)`: "This `n` is ghost: in proof code, every variable is, unless you mark it `tracked`." Then a 3×3 table (rows spec / proof / exec code, columns ghost / tracked / exec variables) fills in with ticks. Two figures follow, both teal outlines:
  - a *ghost*, which copies a `Token` twice without complaint (green);
  - a *tracked* value, drawn as a teal coin, which is handed to `consume` and then can't be handed over again (red, `use of moved value`).

  A ghost tries to pass itself off as the coin: red, `expression has mode spec, expected mode proof`. "Both are erased. A ghost value is just a fact. A tracked value behaves like something you own, so it can stand for a permission."
- **Crossing into exec code** (one frame): a blue function signature with a gate in it.
  - `ghost bound: int` tries to walk through: red, `expected \`:\``.
  - It comes back wrapped as `Ghost(bound): Ghost<int>`, a lilac parcel in a blue box: green, and the call site writes `Ghost(10)`.
  - The same for `Tracked(g): Tracked<&mut int>`, with `*final(g) == *old(g) + 1` and the caller's `assert(g == 11)`: green.
  - Below, `let ghost mut x`: assigned inside `proof { }` green, assigned outside red (`cannot access spec-mode place in executable context`).

  "Running code only passes running values. Ghosts ride along in a box the compiler can erase."
- **The cheat sheet** (one frame): a card with four rows, each a signature and its call:
  - `proof fn example(tracked x: X, y: Y)`, called as `proof { example(x, y); }`;
  - `proof fn make() -> (tracked ret: (Tracked<X>, Ghost<Y>))`, called as `let tracked (Tracked(x), Ghost(y)) = make();`;
  - `fn example(Tracked(x): Tracked<X>, Ghost(y): Ghost<Y>)`, called as `example(Tracked(x), Ghost(y))`;
  - `fn f(Tracked(x): Tracked<&mut X>)`, called as `f(Tracked(&mut x))`.

  Lower-case `tracked`/`ghost` declare a mode, and capitalised `Tracked(…)`/`Ghost(…)` wrap or unwrap. Hold for a beat; it's meant to be paused on.

**Terms introduced:** variable mode, `ghost` / `tracked` / `exec` variables, `let ghost` / `let tracked`, `Ghost<T>` / `Tracked<T>` (restated), `Ghost(x)` / `Tracked(x)` patterns, tracked return, `tracked struct` (named).

---

### 9.10 Running a spec: `exec_spec_verified!` *[pp. 394–404, 462–464]*

**What the source covers:**
- **`exec_spec_verified!`** (a contributed `vstd` extension) takes spec items written in a supported fragment and generates exec versions with proofs of equivalence. Those proofs include termination, no overflow and no precondition violations. A `struct Point` gets an `ExecPoint` with a `DeepView`; a `spec fn on_line(points: Seq<Point>)` gets `fn exec_on_line(points: &[ExecPoint]) -> (res: bool) ensures res == on_line(points.deep_view())`.
- **The fragment:**
  - arithmetic, logic (including `&&&`), `if`/`match`/`matches`, calls and recursion;
  - bounded quantifiers over primitive integers;
  - `SpecString`, `Option`, `Result`, `Seq` (to `Vec`/slice), `Map` (to `HashMap`), `Set`, `Multiset`;
  - user structs and enums, and primitive integers and `char`, but no `int`, `nat` or `real`.

  Functions marked \* have unverified translations.
- **Preconditions:** a spec fn has no `requires`, so its `recommends` becomes the generated function's `requires`. Missing or weak `recommends` makes the generated code fail (`precondition not satisfied`, `possible arithmetic underflow/overflow`).
- **Common errors:** widening (`x + y` with `u64`s is `int`, so cast the result or use `add`); `Seq` indices must be `usize` cast to `int`; `Map` indexing needs a primitive key; no fully qualified paths; `impl` blocks only with `&self`, and no generics or trait impls.
- **`exec_spec_unverified!`:** the same translation (and a larger fragment) marked `#[verifier::external_body]`. It's for running specs on test inputs; the generated code panics at run time on overflow.
- **The reverse:** `#[verus_verify(dual_spec)]` on a `#[verus_spec]` exec function generates a spec function with the same logic and attaches it with `when_used_as_spec`; closed by default, or `open`/`opaque`.

**Check:**
- `70_exec_spec_verified.rs` (the source's `Point` / `on_line` example and its `main`): `8 verified, 0 errors`.
- `73_exec_spec_is_digit.rs` (the corner file's `is_digit` and `all_digits` inside the macro, with `exec_all_digits(v.as_slice())` on `['4', '2']` and `exec_is_digit('x')`): `3 verified, 0 errors` (plus a trigger note).
  - Two limitations the source doesn't list. A chained comparison `'0' <= c <= '9'` inside the macro is a type error (`73a_exec_spec_chain.rs`: `expected \`bool\`, found \`char\``), so write `'0' <= c && c <= '9'`.
  - A manual `#[trigger]` inside the macro gives `cannot use both manual triggers (\`#[trigger]\` or \`#![trigger ...]\`) and \`#![auto]\``: the macro adds `#![auto]` itself.
- `71a_exec_spec_avg.rs` (`spec fn avg(x: u64, y: u64) -> u64 { (x + y) / 2 }`): `error[E0308]: mismatched types … expected \`u64\`, found \`int\``.
- `71b_exec_spec_avg.rs` (`((x + y) / 2) as u64`, no `recommends`): `error: possible arithmetic underflow/overflow` under `(x + y`; `1 verified, 1 errors`. **Pause beat 3 answer: fails.**
- `71c_exec_spec_avg.rs` (with `recommends x + y <= u64::MAX`): `2 verified, 0 errors`. `71d_exec_spec_avg_run.compile.out`: `assert(a == 4)` after `let a = exec_avg(3, 5);` verifies, and the binary prints `exec_avg(3, 5) = 4`.
- `72_exec_spec_unverified.compile.out` (`exec_spec_unverified!`, same `avg` without `recommends`, called from a plain `main`): `0 verified, 0 errors`. The binary prints `exec_avg(3, 5) = 4`, then panics with `attempt to add with overflow` for `exec_avg(u64::MAX, 1)`; exit 101.
- `82_dual_spec.rs` (`#[verus_verify(dual_spec)]` on `f` without a `returns`, used in `g`'s `ensures r == f(x, 1)`): `postcondition not satisfied`. The exec `f`'s result isn't tied to its spec twin unless `f` says so. `82b_dual_spec_returns.rs` (with `returns f(x, y)`, as the source's example has): `3 verified, 0 errors`, including a `proof fn` asserting `f(2, 3) == 5`.

**How it plays in the video:**
- **A spec that runs** (one frame): `is_digit` and `all_digits` from the corner file, lilac, dropped into an `exec_spec_verified! { … }` frame. Out of the other side come blue `exec_is_digit` and `exec_all_digits(s: &[char])`, each with a teal `ensures res == all_digits(s.deep_view())` card and a green stamp. The chained comparison has to be split into `&&` first (red flash of the type error, then fixed). "Write it once as mathematics, and Verus writes the code and proves the code matches." A strip lists the fragment as chips: *integers and `char` (no `int`/`nat`)*, *bounded `forall`/`exists`*, *`Seq` → `Vec`*, *`Map` → `HashMap`*, *`Set` → `HashSet`*, *your structs and enums*.
- **Pause beat 3 (4 s countdown):**
  ```rust
  exec_spec_verified! {

  spec fn avg(x: u64, y: u64) -> u64 {
      ((x + y) / 2) as u64
  }

  }
  ```
  On screen: *In the spec, x + y is an int. Does the generated exec_avg verify?* Reveal: red, `possible arithmetic underflow/overflow` under `x + y`. The generated blue `x + y` is drawn on a `u64` segment and shoots off its end. "The spec can't overflow. The code it turns into can."
- **Recommends becomes requires** (one frame):
  - `recommends x + y <= u64::MAX` types in on the lilac side, and a matching teal `requires` appears on the generated function. Green; the terminal prints `exec_avg(3, 5) = 4`.
  - Below, `exec_spec_unverified!` makes the same function with an orange padlock: it runs, prints 4, then panics on `u64::MAX, 1`. "Unverified is for trying a spec on examples. Verified is for code you'll ship."
  - A grey strip at the bottom, the other direction: *`#[verus_verify(dual_spec)]`: write exec code, get a spec twin*.

**Terms introduced:** `exec_spec_verified!`, `exec_spec_unverified!`, generated exec items (`ExecPoint`, `exec_…`), `DeepView` (named), `recommends` → `requires`, `dual_spec` (named).

---

### 9.11 Verus without `verus!`: `#[verus_spec]` *[pp. 405–461]*

**What the source covers:**
- **Why:** to add specifications and proofs to an existing project without changing its syntax or its function APIs, to adopt verification gradually, and to keep code readable for people who don't use Verus.
- **`#[verus_spec(ret => requires …, ensures …)]`** on a plain Rust function, with `ret =>` naming the result. `#[verus_verify(…)]` carries hints (`external`, `external_body`, `spinoff_prover`, `rlimit(n)`, `dual_spec`). Inside the function:
  - `proof! { … }` is a proof block;
  - `proof_decl! { … }` declares ghost or tracked locals that live across proof blocks;
  - `#[verus_spec(invariant …)]` goes on a loop.

  When Rust builds the code without Verus, the proof code is erased.
- **Ghost and tracked arguments** ride along with `#[verus_spec(with Tracked(y): …, Ghost(w): … -> z: Ghost<u32>)]`, and callers use `proof_with!`. Two versions are generated: a verified one, and an unverified one with the original signature (and `requires false`).
- The preferred mix is `#[verus_spec]` for exec functions and `verus!` for spec and proof functions. `proof_with!` doesn't work with exec functions written in `verus!` (`cannot find function \`_VERUS_VERIFIED_xxx\``); the workaround is a trusted wrapper.
- About 50 pages of the section are Verus's own test cases for the attribute syntax.

**Check:**
- `84_verus_spec_digit.rs` (`is_digit` in a small `verus!` block; `digit_value` and `first_digit` from the corner file rewritten as plain Rust with `#[verus_spec(requires is_digit(c), returns (c as u32 - '0' as u32) as u32)]` and `#[verus_spec(r => ensures r matches Some(d) ==> d < 10)]`): `2 verified, 0 errors`.
- `80_verus_spec.rs` (the source's `my_exec_fun` with `sum =>`; a `zeros(n)` whose `while` loop carries `#[verus_spec(invariant v.len() == i, i <= n, decreases n - i)]`; a `#[verus_spec] fn caller()` with `proof! { assert(s < 200); }`): `4 verified, 0 errors`. The attribute must sit on the `while` itself.
  - `80b_verus_spec_nofeature.rs` (the same without `#![feature(proc_macro_hygiene)]`): `error[E0658]: macro attributes on expressions are unstable`. Function-level attributes don't need the feature, but loop attributes do (a nightly feature).
  - Adding `#![feature(stmt_expr_attributes)]` as well is an error, `the feature \`stmt_expr_attributes\` has already been enabled`: Verus enables it itself.
- `81_verus_spec_cargo_main.rs` (`cargo/spec_attr/src/main.rs`: a `#[verus_spec]` `add_small` with `requires x < 100, y < 100, ensures sum < 200`, a `#[verus_spec]` `thirty()` with a `proof!` block, and a plain `main` that prints `thirty()`):
  - `cargo verus verify`: `2 verified, 0 errors`.
  - Plain `cargo build`: succeeds (with `vstd`'s own warnings), and the binary prints `thirty() = 30`.
  - A first try with `println!` inside a `#[verus_spec]` `main` failed under `cargo verus verify`: `std::io::_print` is not supported. Printing stays in unverified code.
- `83_verus_spec_with.rs` (the source's `exec_tracked` with `with Tracked(y): Tracked<&mut int>, Ghost(w): Ghost<u32> -> z: Ghost<u32>`, `proof_with!(|= Ghost(x))`, `proof_decl!` and the caller's `proof_with!{Tracked(&mut y), Ghost(0) => Ghost(z)}`, plus an unverified caller using the plain signature): `2 verified, 0 errors`.

**How it plays in the video:**
- **The same function, two spellings** (one frame): `digit_value` and `first_digit` from the corner file on the left, inside `verus!`; on the right, the same code as plain Rust with the contract lifted into a `#[verus_spec(…)]` attribute above each signature. The bodies line up line for line and are identical. Both stamp green. "The contract moves into an attribute. The function itself goes back to being plain Rust that any Rust tool can read." Two small inserts:
  - `proof! { assert(s < 200); }` inside a body;
  - `#[verus_spec(invariant …)]` above a `while`, with a grey caption *loop attributes need `#![feature(proc_macro_hygiene)]`*.
- **Two builds, one file** (one frame): the cargo project. Two terminals side by side.
  - `cargo verus verify`: `2 verified, 0 errors`.
  - Plain `cargo build` then `./target/debug/spec_attr`: `thirty() = 30`. The attributes and the `proof!` block fade out of the plain build (ghost erasure).

  "Verus checks it. Cargo just builds it." A small card at the bottom shows `with Tracked(y): …, Ghost(w): …` and `proof_with!`, captioned *ghost arguments ride alongside; unverified callers see the original signature*. Caption: *the usual mix: `#[verus_spec]` for exec code, `verus!` for spec and proof*.

**Terms introduced:** `#[verus_spec]`, `#[verus_verify]`, `proof!`, `proof_decl!`, `with` / `proof_with!` (named), incremental adoption.

---

### 9.12 Attributes worth knowing, and what isn't supported yet *[pp. 369–372, 542–551, 555–559]*

**What the source covers:**
- **The attribute list** (27 entries). Several are new here:
  - `#![verifier::custom_err("…")]` on a `requires`/`ensures` clause, or `#[…]` on an `assert`/`assume`, replaces the error message.
  - `proof_note("…")` adds a note to the message and to the JSON output (`func-details`). The two can't be combined.
  - `#[verifier::truncate]` silences the out-of-range cast note.
  - `allow_in_spec` (in §9.8), `prophetic` (marks spec values that depend on the future, such as `*final(x)`), `allow_complex_invariants`, `assume_external_impl`, `memoize`, `inline`, `rlimit(infinity)`, `all_triggers`, `auto`.
- **`global layout T is size == n, align == m`:** gives Verus `size_of`/`align_of` facts, which it otherwise doesn't have, and adds a static check that they are right. The source says that check "only happens when codegen is run". For `usize`, it also fixes the integer range (by default Verus allows either 32 or 64 bits).
- **Unions:** read through `is_variant(u, "x")` and `get_union_field::<U, T>(u, "x")` in specs. Exec reads like `u.x` (inside `unsafe`) are checked for the right variant.
- **Statics** must be `exec static` and can't be read in specs.
- **The supported-features table**, "last updated 2026-05-13", lists:
  - *not supported:* async functions and blocks, `await`, destructuring assignment, function pointer types, `Pin`, hardware intrinsics, printing and I/O, transmute, `Debug`/`serde`, user-defined `Drop`, std `Mutex`/`RwLock`;
  - *partially supported:* associated constants, const functions and items, statics, const generics, nested items, `for`, `as`, array fill expressions, index expressions, floating point, pointers, closure types (no mutable captures), `dyn`, `impl` types, iterators, GATs (lifetimes only), standard operator traits, panic-unwinding, multi-crate projects, verified + unverified crates;
  - *`vstd` alternatives for:* `Cell`/`RefCell`, atomics, `UnsafeCell`.
- `--record` packages a run (sources, output, versions) into a zip for bug reports.

**Check:**
- `90_custom_err.rs` (`#![verifier::custom_err("cannot withdraw more than the balance")]` on `requires amount <= balance`, called as `withdraw(10, 20)`): `error: cannot withdraw more than the balance` under the call. The usual `precondition not satisfied` text is gone.
- `90b_proof_note.rs` (`#![verifier::proof_note("REQ-7: no overdrafts")]` instead): `precondition not satisfied`, with `failed precondition` and `note: REQ-7: no overdrafts` stacked under the clause.
- `91b_usize_default.rs` (`assert(x <= 0xffffffff)` for `x: usize`): fails. `91_global_usize.rs` (`global layout usize is size == 4;` then the same assert and `usize::BITS == 32`): `2 verified, 0 errors`.
  - **Correction:** in that same plain run (no `--compile`), rustc then reports `error[E0080]: evaluation panicked: does not have the expected size` on the `verus!` block, and the exit code is 1.
  - So the size check does happen in an ordinary verification run here, on this 64-bit machine, not only at codegen as the source says.
  - `91c_global_usize8.rs` (`size == 8`): `2 verified, 0 errors`, no error.
- `92_unsupported.rs` (`(x, y) = (y, x);`): `error: Verus does not currently support destructuring assignment`. `92c_fn_ptr.rs` (`f: fn(u64) -> u64`): `error: Verus does not currently support function pointer types`. `92g_debug_mutex.rs` (`std::sync::Mutex::new(5u64)`): `` `std::sync::poison::mutex::Mutex` is not supported (note: you may be able to add a Verus specification to this type with the `external_type_specification` attribute) …`` with a `help:` declaration, and the same for `…::new`.
- **Correction (the table is out of date):** async works in this version.
  - `92d_async_ensures.rs` (`async fn fetch() -> (r: u64) ensures r == 8 { 7 }`): `postcondition not satisfied`. The async function was verified.
  - `92f_async_await_spec.rs` (`fetch` with `ensures r == 7`, and `caller` doing `let a = fetch().await; a + a` with `ensures r == 14`): `3 verified, 0 errors`.
  - The table's "Async functions / await: Not supported" doesn't match this build. Likewise "User-defined destructors (`Drop`): Not supported" doesn't match the verified `Drop` with `opens_invariants none` and `no_unwind` (`part8/32d_drop_ok.rs`, `3 verified, 0 errors`).
  - The screen lists neither async nor `Drop` as unsupported. `92h_debug.rs`: `#[derive(Debug)]` on a struct inside `verus!` verifies (the derived impl is ignored).
- `93_union.rs` (the source's union example): `error: requirement not met: to access this field, the union must be in the correct variant` under `u.y`; `is_variant(u, "x")`, `get_union_field::<U, u8>(u, "x") == 3` and `u.x == 3` verify. `1 verified, 1 errors`.
- `94_static.rs` (`exec static LIMIT: u64 = 100;` read in exec code): verifies. `94b_static_unmarked.rs` (`static` without `exec`): `explicitly mark the \`static\` item as \`exec\` and use an \`ensures\` clause`. `94c_static_spec.rs` (`ensures r == LIMIT`): `cannot read static with mode exec`. Not on screen; production note.

**How it plays in the video:**
- **Four attributes worth knowing** (one frame), four cards:
  - `custom_err`: the `withdraw` call goes red and the error line reads in plain English, *cannot withdraw more than the balance*. "For a contract other people will trip over, say what went wrong in their words."
  - `proof_note`: the same failure, with `note: REQ-7: no overdrafts` under the clause. "Or tie the obligation back to the requirement it came from."
  - `global layout usize is size == 4`: `x <= 0xffffffff` flips from red to green. Then a caption in grey with a small red E0080: *Verus also checks the claim against the machine you build on.*
  - `#[verifier::truncate]`: the out-of-range note disappears and the assert is still red. *Silences the note; proves nothing.*

  A thin strip along the bottom names the rest without explaining them: `prophetic` · `memoize` · `inline` · `rlimit(infinity)` · `all_triggers` · `allow_complex_invariants` · `assume_external_impl`.
- **Not yet** (one frame): the supported-features table drawn as a long shelf of labelled boxes, mostly green.
  - A few red boxes are pulled forward, each with the real error: destructuring assignment `(x, y) = (y, x)`, a `fn(u64) -> u64` pointer type, `std::sync::Mutex` (with its `help:` line offering an `external_type_specification`). Grey labels on the shelf: *`Pin`*, *transmute*, *printing and I/O* (with a pointer: *through trusted code*).
  - Amber boxes for *partially supported*: `for`, iterators, closures (no mutable captures), `dyn`, floats, raw pointers, const generics.
  - One union card: reading the wrong field goes red, *Verus checks which variant you're in*.

  "Verus covers most of the Rust you write, and it says exactly where it stops. When it doesn't support something, it tells you so before it proves anything."

**Terms introduced:** `#[verifier::custom_err]`, `#[verifier::proof_note]`, `global layout`, `is_variant` / `get_union_field` (named), supported / partially supported / not supported.

---

### 9.13 One precise rule each *[pp. 490–496, 505–518, 539–541]*

**What the source covers:** formal pages for features taught elsewhere: quantifiers, `choose`, trigger annotations and trigger groups, `assert`, `assume`, `assert … by`, `assert forall … by`, `assert … by (prover)`, `reveal`/`hide`/`reveal_with_fuel`, `reveal_strlit`, the four prover modes, and type invariants. Each adds a precise rule. These four are the most useful:
- **`choose` is deterministic:** the same `choose` expression always gives the same value. Without an `exists`, it gives an arbitrary value with no guarantee.
- **`assert(Q) by (nonlinear_arith | bit_vector) requires P`:** `P` is proved with the full context, then `P ==> Q` in isolation, and `Q` is assumed afterwards. Without `requires`, the specialised solver sees none of the surrounding facts.
- **Type invariants** are checked at every constructor, after every assignment to a field, and after every call that takes a `&mut` to the value. They apply to exec and tracked objects, not to spec values, and there is no way to break one temporarily. `use_type_invariant` makes the invariant available.
- **Trigger groups:** a quantifier fires when *any* group matches, and a group matches only when *all* its expressions do. The source adds a `#[trigger(n)]` form for numbered groups.

**Check:**
- `95_choose_det.rs`, with a `spec fn big(x: int) -> bool { x > 5 }`:
  - two `choose|x: int| big(x)` are equal (verifies);
  - `big(c)` for an unsupported choice fails, after `note: recommendation not met: cannot prove that there exist values that satisfy the condition of the choose expression`;
  - with `assert(big(6))` first, it verifies;
  - `choose|x: int| never(x)` (no witness possible) still gives a value equal to itself.

  `4 verified, 1 errors`. A first version with `choose|x: int| x > 5` was rejected: `could not automatically infer triggers for this quantifier`.
- `97_nonlinear_requires.rs`: with `requires 0 <= x <= 10, 0 <= y <= 10` on the function, `assert(x * y <= 100) by (nonlinear_arith);` fails; the same with the bounds repeated in the assert's own `requires` verifies. `4 verified, 1 errors`.
- `98_type_inv.rs` (`struct Range { lo: u8, hi: u8 }` with `#[verifier::type_invariant] spec fn inv(self) -> bool { self.lo <= self.hi }`): `widen` (increments `hi`) verifies; `shift_lo` (increments `lo`) gives `error: value may fail to meet its declared type invariant after assignment`, with `type invariant declared here` on `inv`. `2 verified, 1 errors`.
- **Correction:** `96_trigger_groups.rs` (`forall|x: int| #[trigger(1)] f(x) && #[trigger(2)] g(x) ==> x > 0`): `error: invalid trigger attribute: to provide a trigger expression, use the \`#![trigger <expr>]\` attribute`. In this version the `verus!` macro rejects any `#[trigger(…)]` with arguments (`builtin_macros/src/syntax.rs`), although the verifier itself understands numbered groups. Write separate groups as `#![trigger f(x)] #![trigger g(x)]`. `96b_trigger_groups_root.rs` (that form, and `#![all_triggers]`): `3 verified, 0 errors`.

**How it plays in the video:**
- One frame, four cards, each with one line of code and its stamp:
  1. *`choose` is a function:* two identical `choose` expressions, joined by a green `==`. "The same question always gets the same answer, even when there's no right one."
  2. *Specialist solvers start blind:* `x * y <= 100` `by (nonlinear_arith)` red; with its own `requires`, green. "They see only what you hand them."
  3. *A type invariant is checked after every write:* `shift_lo` red at `self.lo = self.lo + 1`.
  4. *Any group fires, all of a group must match:* `#![trigger f(x)] #![trigger g(x)]` drawn as two keys, each opening the lock alone.

  Keep it quick; each card is one sentence.

**Terms introduced:** deterministic choice, specialist solver context (restated as a rule), type-invariant obligation points, trigger group (restated as a rule).

---

### 9.14 Outro

**How it plays in the video:**
- The corner file comes back full screen. Its nine gold markers turn one by one into small numbered footnotes, each with a three-word gloss in the margin: (1) *a char is a number* · (2) *&&& ends a forall* · (3) *<== reads backwards* · (4) *spec subtraction is int* · (5) *no match ⇒ true* · (6) *via proves it shrinks* · (7) *returns is ensures r ==* · (8) *never the trapdoor* · (9) *proof variables are ghost*.
- Recap as four short lines, each with its colour chip:
  1. *Values:* in a spec, every type means a piece of mathematics; `&mut`, pointers and strings are equal only in the ways you can prove.
  2. *Expressions:* the brackets are where precedence puts them; `forall` reaches right until a `&&&` stops it.
  3. *Signatures:* `returns`, `no_unwind when`, `opens_invariants`, and the rule that an impl may promise more but never ask for more.
  4. *Other spellings:* `exec_spec_verified!` turns specs into checked code; `#[verus_spec]` keeps a function plain Rust.
- One closing line, over the green stamp: "Say exactly what the code must do, and let the solver check it for every input. That's all Verus asks, and now you can read all of it."
- End card: *Verified Rust · video 9 of 9*.

**Terms introduced:** none.

---

**Cut, and why:**
- **Test-suite and grammar text:**
  - the roughly 50 pages of `#[verus_spec]` test cases (one example per idea is enough);
  - the `verus-grammar` productions and the full list of spec-expression forms;
  - the long `exec_spec` function list with its unverified-translation stars, plus `exec_spec_type!`, `MemContents`, the `Map`-indexing, fully-qualified-path and `impl`-block errors (two of the macro's limits appear as captions instead).
- **Pages that restate a taught feature** with no new rule beyond the §9.13 card:
  - `assert`, `assume`, `assert … by`, `assert forall … by`, `reveal`/`hide`/`reveal_with_fuel`, `reveal_strlit`;
  - the `bit_vector`, `nonlinear_arith`, `integer_ring` and compute pages (truncation and bit operators keep one frame in §9.5);
  - quantifier semantics, `--triggers-mode`, `@` and `[]` beyond their desugaring;
  - the empty `recommends` page.
- **Trust-boundary pages** (that material has its own video, and this one stays standalone): `assume_specification` and its `Sized` matching table, external trait specifications, `external_trait_extension` and the `obeys_*` pattern, `assume_external_impl` beyond its name. The `assume_specification` page's `swap` example writes `*a == *old(b)`, the form found to be rejected when this material was checked for the trust-boundary video (`part8/03_wrapper_swap.out`); it isn't shown here.
- **Rare or deep features:**
  - `#[verifier::prophetic]` and prophecy variables;
  - `opens_invariants [names…]`;
  - `tracked struct` declarations beyond a name, and `spec(checked)`;
  - `open(crate)` and the other openness variants beyond one slot on the card;
  - statics (checked, niche), raw-pointer cast rules and `ptr_from_data`;
  - the pointers-and-cells page (links only), `--record`;
  - `axiom_seq_len_decreases`, `*final(x)` in `decreases`, mutual-recursion measure lengths;
  - `allow_complex_invariants`;
  - the exec-`int`-parameter oddity (production note in §9.9).
- **Duplicated tables:** the Euclidean-division table (an introduction to integers already covers it, and the result-type table is the new part), and `pow`/`pow2`/`log`.

These are lookup material, or rules already met. The time goes to what changes how a line is read: what values mean (`&mut`, pointers and strings that look equal and aren't), where the brackets really are (pause beat 1), what a signature can promise about how a function exits (pause beat 2), and the two ways to write the same code differently: specs turned into running code (pause beat 3), and plain Rust with attributes.

The material honestly supports about 34 frames. The section is about 33k words, but roughly two thirds of it is test listings, grammar and pages that restate taught features. The checks supplied most of the frames' content: the flipped arrow, the provenance stripe, the empty-sequence `forall`, the `assert(false)` after an unwinding call, the overflowing `avg`, the plain `cargo build`. They also turned up seven places where this Verus version and the source disagree.

**Frame plan:**
- 9.1 Cold open — 2
- 9.2 What to carry in — 1
- 9.3 What a value means in a spec — 3
- 9.4 Reading a spec expression — 4 (pause beat 1)
- 9.5 Arithmetic, bits and casts: the edge cases — 3
- 9.6 Operators that are really method calls — 2
- 9.7 Termination fine print: `decreases_to!`, `when`, `via` — 3
- 9.8 Everything a signature can say — 4 (pause beat 2)
- 9.9 Variable modes: ghost, tracked and the wrappers — 3
- 9.10 Running a spec: `exec_spec_verified!` — 3 (pause beat 3)
- 9.11 Verus without `verus!`: `#[verus_spec]` — 2
- 9.12 Attributes worth knowing, and what isn't supported yet — 2
- 9.13 One precise rule each — 1
- 9.14 Outro — 1
- **Total: 34 frames, ≈ 21 min**

---

## 10. Running order and runtime

| # | Working title | Part | Frames | Runtime | Pause beats |
|---|---|---|---|---|---|
| 1 | Three Kinds of Code | Getting started and three kinds of code | ≈ 33 | ≈ 20 min | 3 |
| 2 | Down to Zero | Recursion, loops and data | ≈ 34 | ≈ 21 min | 3 |
| 3 | What the Solver Sees | Quantifiers and triggers | ≈ 32 | ≈ 20 min | 3 |
| 4 | True but Unproved | Developing proofs and the SMT solver | ≈ 35 | ≈ 21 min | 3 |
| 5 | The Rust You Already Write | Verifying everyday Rust | ≈ 33 | ≈ 20 min | 3 |
| 6 | Ownership You Can't See | Unsafe code, ownership and concurrency | ≈ 30 | ≈ 19 min | 3 |
| 7 | A Tree That Is a Map | Case study: a verified binary search tree | ≈ 32 | ≈ 20 min | 3 |
| 8 | Where the Proof Stops | Trust boundaries and real projects | ≈ 34 | ≈ 21 min | 3 |
| 9 | The Fine Print | Reference | ≈ 34 | ≈ 21 min | 3 |
| | **Total** | | **≈ 297** | **≈ 3 h 03 min** | **27** |

Each video stands alone. Watched in order, each one assumes only a one-frame refresher of what came before.

---

## 11. Visual language and recurring motifs

These hold across all nine videos so that a viewer who watches several sees one system.

- **Ground and type:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Code modes have colours, everywhere:**
  - **exec** code (compiled and run): blue #6aa9ff
  - **spec** code (mathematical statements, never run): lilac #b39dff
  - **proof** and ghost code (checked, then erased): teal #5ec4b6
  - A code panel marks each line's mode with a thin coloured bar in its gutter, and keywords (`requires`, `ensures`, `invariant`, `decreases`, `proof`, `assert`, `forall`…) are teal.
- **Verdicts:** verified is green #5fd99a with a check; an error or failed check is red #ff6b6b with a cross; "solver gave up / timed out" is amber #ffbf5e with a "?".
- **The solver** is a slate-grey (#9aa3b5) machine labelled Z3. Verus turns a function into a question, the question goes into the machine, and a verdict stamp comes out. The machine never shows its insides: when automation fails, the video shows what the solver was *missing*, not how it searches.
- **Triggers and "what the solver sees"** are highlighted in gold #ffbf5e.
- **Trusted, assumed or unverified** things (`assume`, `external_body`, `assume_specification`, unverified callers) are orange #e08a5b with a small padlock.
- **Ghost erasure:** when a video shows compilation, the lilac and teal lines fade out and only the blue lines remain.
- **Contracts** are drawn as a card on the function: `requires` above, `ensures` below, like a label on a box.
- **Pause beats** use the countdown ring in the top-right corner (4 s) and ask the viewer to predict Verus's verdict before it appears.
