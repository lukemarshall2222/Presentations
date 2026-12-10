# Three Kinds of Code
### What a verifier adds to a passing test, how contracts let a solver check every input, and the spec, proof and exec code that Verus is built on
*An explainer for the opening of the Verus guide, "Verus Tutorial and Reference" (verus-lang.github.io/verus/guide), from "Verus overview" and "Getting Started" through "const declarations" and the triangle-number example "Putting it all together", PDF pp. 1–50 (`material/Verus-Tutorial.pdf`, printed 2026-12-05). The text, read from the guide's Markdown source at verus-lang/verus commit 6b7d896 with every included example file inlined, is in `products/verified-rust/source/sec1.md`. Every piece of code on screen was run through Verus 0.2026.12.05.6b7d896 (the same commit) with its bundled Z3 4.16.0; what came back is in the Check notes of Part 1 of `products/verified-rust/OUTLINE.md` (lines 30–463), carried into Appendix A.*

A rendered video (Remotion, 1920×1080) that reuses the recorded voiceover in `part1/deck/audio` (Clyde, `eleven_v4`, 33 frames, F01–F33) unchanged, and redraws everything on screen.
- **The voiceover is fixed.** Same frames, same order, same text, same durations, same cue times. Nothing here adds, removes, splits, merges or reorders a frame, and nothing needs re-recording. Every animation step is timed by a recorded cue (`s2`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time, e.g. *on "postcondition" (16.2 s)*. Every step fits inside its frame's recorded duration. Nothing moves during a `<gap 4>` except the countdown ring.
- **It is standalone.** It assumes no other video, including the older reveal.js deck in `part1/deck`, which carries the same narration. On screen it never says "Verified Rust", "video 1 of 9" or anything about a series: the old title card (F02) and end band (F33) lose that line. The recorded voiceover says nothing that leans on another video; "this video" in F02 and F03 refers to itself (Appendix D).
- **It never points at its source.** The screen and the voiceover never say "the guide", "the tutorial", "this chapter", a page or a section title. Page tags like *[pp. 12–17]* are production notes only; they are PDF page numbers.
- **No people.** No authors, contributors or the source's TODO notes. Unwritten pages of the source are not mentioned.
- **Forward references are dropped on screen.** The source points ahead to loops, invariants, `decreases`, induction, no-cheating mode and more. The screen names them only where the voiceover does (S3.2, S7.1) and promises nothing later. The recorded closing line on induction (S8.1) is a statement of what is true, not a promise.
- **Code is real.** Every snippet and every Verus message on screen is one that the check run produced, cut to its key lines (error line, caret line, results line), with cuts shown as "…" (Appendix A). Where the source's printed output is out of date, the real output is shown.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause beats** (S2.3, S4.3 and S5.7), found by the `<gap 4>` in their recordings, each with the 4-second countdown ring.
- **One animation per slide.** Each frame is one beat and one slide, and its animation is written directly under it (*Animation, slide S2-4 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: what the solver is asked, what a contract hides, what ghost code is allowed to do, what is left after erasure. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks in the recap (S8.1), named there as callbacks.
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11), nor the old deck's own pictures for this narration (the ghost figure and CPU chip, the brick wall, the sealed envelopes, the fact shelf, the glass panel). The old deck's red and green stamps survive only as small verdict marks, never as a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The heavy effects (`@remotion/effects/<name>`) appear once each:
    - `cylinder`: the i8 line bent round so 127 meets −128, for wrap-around arithmetic (S0-1);
    - `light-trail`: all 32 allowed inputs streaking to their results in one long exposure, for "proved for every input" (S0-2);
    - `iris-wipe`: the caller's view closing down until only the contract is left (S2-4);
    - `gridlines`: a large program cut into small cells, one question each (S2-5);
    - `exposure`: everything after `assume(false)` blown out to white (S3-2);
    - `saturation`: the video's code, grey, taking on colour one mode at a time (S5-1);
    - `dot-grid`: the triangle numbers lit out of a field of dots (S7-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`), CSS 3D, and a few camera moves. No other heavy effects. Effect parameters are unchecked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*, *worked by hand*). Appendix A.24 lists these.
  - Mono rules: write 1/2, never ½; use ⇒ (not ⟹) for "becomes" in mono. Verus's own `==>` is shown as typed. No text in the top-right corner while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:55.5 of recorded narration in 33 frames (the sum of the F01–F33 durations), plus about 0.65 s between scenes: **about 21:17**. Sections run from 0.8 to 4.6 min. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, borrowing, `struct`/`enum`, traits, closures and `Vec`, and has written unit tests. Has never used a verifier, a proof assistant or an SMT solver. School algebra and basic logic (and, or, not, "for all") are enough mathematics. |
| **Thesis** | A test checks the inputs it tries; Verus checks every input. You write a Rust function with a contract (`requires`, what callers promise; `ensures`, what the function promises), Verus turns the function into questions of one shape, "is there any input that breaks this?", and the Z3 solver answers them before the program ever runs. Callers see only contracts, so each function is checked on its own. Code comes in three modes: spec code says what is true, using mathematical integers that never overflow; proof code shows why; exec code does the work. Spec and proof are ghost code: checked, then erased, so what ships is the Rust you would have written anyway. |
| **One-line answer** | Say what the code must do, show why it does it, and let the solver check it for every input. |

**Terminology (say or show each once, when it first appears):**
- **Verifier:** a tool that checks code against a statement of what it must do, for every input, without running it. **Verus:** the verifier for Rust shown here.
- **Specification:** a precise statement of what code must do.
- **SMT solver:** a program that decides whether a logical formula can be made true. **Z3:** the one Verus uses. **Static:** happens before the program runs; nothing is added to the running program.
- **`verus!`:** the macro that wraps the code to be checked; code outside it is ignored. **vstd:** Verus's library.
- **Precondition (`requires`):** what callers must promise. **Postcondition (`ensures`):** what the function promises back. **Named return value:** `-> (x8: i8)`, so an `ensures` can mention the result. **Contract:** the two together, drawn as a card on the function.
- **Chained comparison:** `-16 <= x1 < 16`, both comparisons joined by and.
- **Modular verification:** each function checked once, on its own, against the contracts of what it calls.
- **Ghost code:** code that is in the source for the checker and not in the compiled program: specifications and proofs. **Exec (executable) code:** what gets compiled and run. **Erasure:** removing ghost code before compiling.
- **`assert` / `assert!`:** a claim for the solver to prove / Rust's run-time check. **`assume`:** a claim the solver takes on faith. **Unsound:** able to "prove" something false.
- **`#[verifier::external_body]`:** trust this function's contract and skip its body. **Trusted code:** code Verus takes on trust.
- **`int`, `nat`:** every integer, no limits / the integers from zero up; ghost only. **Widening:** in ghost code, Rust integers become `int`, so arithmetic never overflows.
- **`==>`:** implies ("if a, then b"). **`<==>`:** both ways. **`&&&`:** and, written as a bulleted list. **`matches`:** tests a pattern.
- **Mode:** spec, proof or exec, written before `fn`; exec is the default. **`open` / `closed`:** whether other modules see a public spec function's body (an abbreviation / an abstraction).
- **Lemma:** a proof function whose result is a fact. **Proof block:** `proof { … }`, proof code inside exec code. **`assert … by`:** a block whose helper facts stay inside it.
- **Determinism:** a spec function gives the same value every time. **`recommends`:** a precondition on a spec function that is not enforced.
- **Triangle number:** 1, 3, 6, 10, …; n plus the one before it. **Induction hypothesis:** the fact a recursive proof call supplies about a smaller input. `decreases` and loop invariants are shown in code and named only.

### Notation on screen
- **Code is short and real.** At most about ten lines at once, except the triangle program (S7.1), shown as three cards. Verus messages are cut to the error line, the caret line and the results line, with cuts shown as "…" (Appendix A.1).
- **Modules are lower-case** (`m1`, `m2`), with their `use` lines hidden (A.16). Body-less spec functions are written `uninterp spec fn` (A.17). Long paths in messages are cut to `…name` (`…duplicate_S`).
- **Mono rules:** 1/2, never ½; ⇒ for "becomes"; `==>` as typed. Large values written as in code (`u32::MAX`, `2⁶⁴ − 1` in prose only).
- **Never more than about four lines of prose** besides code. The question on a pause beat sits bottom-left, in amber.
- **Every value not in the source** (200 + 100 in S4.2, `Some(7)` in S4.5, the inputs 10, 20, 30 drawn in S5.4) is marked *for example*.

### Visual language
- **Ground and type:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Code modes have colours, everywhere:**
  - **exec** code (compiled and run): blue #6aa9ff;
  - **spec** code (mathematical statements, never run): lilac #b39dff;
  - **proof** and other ghost code (checked, then erased): teal #5ec4b6.
  - Keywords (`requires`, `ensures`, `assert`, `proof`, `forall`, `invariant`, `decreases`) are teal.
- **Verdicts are small marks,** not stamps: green #5fd99a with a check for verified, red #ff6b6b with a cross for an error.
- **Trusted, assumed or unverified** things (`assume`, `external_body`) are orange #e08a5b with a small padlock.
- **Amber** #ffbf5e is for questions: the pause-beat question, a wanted input. Gold, which marks solver triggers elsewhere, is not used: this video has none.
- **The solver** is slate grey (#9aa3b5). It never shows its insides.
- **Before Verus enters** (S0.1), code is plain: no mode colours at all.

### Recurring elements
1. **The Z3 machine.** A slate-grey box labelled Z3 with a slot. Questions go in, an answer comes out; its insides are never shown. Introduced in S0.2, explained in S1.1, and seen whenever something is sent for checking.
2. **The contract card.** A card on top of a function's box: `requires` above a divider, `ensures` below. It grows out of the requires lines in S2.2, is all a caller sees in S2.4, carries the must-show and may-assume arrows in S2.5, and stays white on a trusted body in S3.3.
3. **The mode gutter, and erasure.** A thin coloured bar beside each line of code in its mode's colour, first in S0.2. At compile time the lilac and teal lines go and the blue lines close up: first glimpse in S1.3, the whole program in S3.4, the finale in S7.2. Each erasure is staged differently (a fade, an intake slot, a line counter and a crate).
4. **The integer line.** One horizontal line of integers; Rust's types are short rigid rulers on it (`i8` −128 … 127, `u8` 0 … 255). It carries wrap-around (S0.1), every allowed input (S0.2), the doubling ranges (S2.1), the −99 … 99 check (S3.3), `int` and `nat` (S4.1), and the cast that misses (S4.4).
5. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only, with a tick on each second. It runs on the recorded gap, not on a cue (Appendix D).

### Running examples (all from the source)
- **`octuple`.** Multiplies an `i8` by 8 with three doublings. Passes its test, overflows at 20, verified with `requires -16 <= x1 < 16`, given an `ensures`, called from `main`, printed through an `external_body` function, compiled (S0, S2, S3; recalled in S4.2).
- **`min` and its asserts.** The first Verus file, its `forall` claims and a false one (S1.2–S1.3); then `min` in modules `m1` and `m2`, open or closed (S5.3), its lemma `lemma_min` (S5.5), a proof block (S5.6) and an `assert … by` (S5.7).
- **`test_sum` and `test_sum3`.** The same `x + y` in exec and ghost code, and a `requires` about overflow (S4.2–S4.3).
- **`min3` and `compute_min3`.** A spec function as the meaning of an exec function (S5.4).
- **`s`, `p` and `f`; `S` and `duplicate_S`; the constants.** Determinism and `recommends` (S6.1), what ghost code can do (S6.2), constants with modes (S6.3).
- **The triangle numbers.** `triangle` (spec), `triangle_is_monotonic` (proof) and `loop_triangle` (exec): all three modes in one program (S7).

### Pause beats (4 s countdown ring each)
1. **S2.3, Does the assert hold?** `octuple` has a `requires` but no `ensures`. `main` calls `octuple(10)`, which really returns 80, and asserts `n == 80`. Does Verus accept it? *(No: `assertion failed` under `n == 80`. Callers see only the contract, and this one promises nothing about the result.)*
2. **S4.3, A requires about overflow.** `test_sum3` requires `x + y < 256` and computes `let sum1: u8 = x + y;`. The `x + y` in the `requires` adds two `u8`s too. Does it verify? *(Yes. The `x + y` in the `requires` is ghost code, so it is an `int` and cannot overflow; it says exactly when the real `u8` sum would.)*
3. **S5.7, What escapes `assert … by`.** `assert(min(10, 20) == 10) by { lemma_min(10, 20); lemma_min(100, 200); }`, then `assert(min(10, 20) == 10);` and `assert(min(100, 200) == 100);`. Which of the last two verify? *(The first does; the second fails. Only the asserted claim leaves the `by` block; the lemma's facts stay inside.)*

---

## S0. Cold open (~1.1 min) *[pp. 13–18]*

**S0.1: It passes its test**
- A small Rust function, plain, before any Verus: `octuple` multiplies an `i8` by eight by doubling three times.
  ```rust
  fn octuple(x1: i8) -> i8 {
      let x2 = x1 + x1;
      let x4 = x2 + x2;
      x4 + x4
  }
  ```
- Its test passes: `assert_eq!(octuple(10), 80);` → `test eight_times_ten ... ok`.
- `octuple(20)`: 8 × 20 = 160, but an `i8` stops at 127. A release build wraps round to `-96`; a debug build panics with `attempt to add with overflow`.
- It passes its test, and it has a bug the test never tried.

*Voiceover (recorded, F01, 29.8 s; cues s1 7.7 · s2 12.6 · s3 25.4):*
> Here's a small Rust function. octuple takes an i8 and multiplies it by eight, by doubling three times. {s1} Here's a test: octuple of ten should be eighty. It passes. {s2} Now call it with twenty. Eight times twenty is a hundred and sixty, but an i8 stops at a hundred and twenty-seven. A release build wraps round to minus ninety-six; a debug build panics. {s3} So this function passes its test, and it has a bug the test never tried.

*Animation, slide S0-1 · It passes its test*
- On "doubling" (6.0 s) the three `+` lines pulse one after another, a small *×2* beside each, ending on "times." (6.7 s).
- At s1 the test card slides in. On "passes." (11.5 s) a faint `i8` integer line appears under the code (recurring element 4), with a single green dot at 10 and its result at 80: one input, tried.
- At s2 a second dot sets at 20. On "sixty," (16.3 s) its result runs right toward 160 and on "stops" (17.9 s) reaches the 127 end. On "wraps" (21.0 s) the line bends round a `cylinder` (the video's only one) so that 127 meets −128 at the back; the dot carries on round and comes out the front at −96 on "ninety-six;" (22.2 s). The line unrolls flat again.
- On "panics." (24.3 s) a second copy of the dot stops dead at 127's end, with `attempt to add with overflow` beside it: the debug build.
- At s3 the 10 dot stays green, the 20 dot red. On "never" (28.8 s) every other point of the line turns to a grey haze labelled *untested*.

**S0.2: Checked for every input**
- The same code inside a `verus!` block. Without running anything and without being shown the bad input, Verus flags all three additions:
  ```text
  error: possible arithmetic underflow/overflow
    |     let x2 = x1 + x1;
    |              ^^^^^^^
  … and under x2 + x2 and x4 + x4
  verification results:: 1 verified, 1 errors
  ```
- One line, `requires -16 <= x1 < 16,`, and Verus accepts the function: `verification results:: 2 verified, 0 errors`.
- Not 32 inputs tested one by one: a proof that every allowed input, −16 … 15, lands inside the `i8` range after multiplying by eight (−128 … 120).
- Title: **Three Kinds of Code**.

*Voiceover (recorded, F02, 35.8 s; cues s1 4.6 · s2 12.6 · s3 21.2 · s4 30.6):*
> Now put the same code inside a verus block, and ask Verus to check it. {s1} Without running anything, and without being shown the bad input, it flags all three additions: each one might overflow. {s2} Add one line, a requires clause saying x1 is at least minus sixteen and less than sixteen, and Verus accepts the function. {s3} That isn't thirty-two inputs tested one by one. It's a proof that every allowed input lands inside the i8 range after multiplying by eight. {s4} This video is about how that works, and about the three kinds of code that make it work.

*Animation, slide S0-2 · Checked for every input*
- On "verus" (1.8 s) a `verus! {` and its closing `}` slide in from either side and clamp round the code; blue mode bars grow in its gutter (recurring element 3, first appearance). On "check" (3.8 s) a copy of the function slides into the Z3 machine (recurring element 1) at the right.
- At s1 a greyed *run* button beside the code stays unpressed. On "three" (9.1 s) and "additions:" (9.4 s) red underlines draw under the three `+` lines, top to bottom; the error appears beneath.
- At s2 the `requires` line types itself in on "requires" (14.0 s), with a lilac bar. On "accepts" (19.6 s) the underlines retract and a small green check sets beside the signature.
- At s3 two integer lines: `x1` above, `8 × x1` below. On "thirty-two" (21.8 s) 32 dots line up on −16 … 15; on "one." (23.7 s) one dot starts to hop down alone, then stops. On "proof" (24.9 s) all 32 travel down at once under a `light-trail` (the video's only one): a long exposure whose streaks fan into one band, which lands between −128 and 120 on "lands" (26.6 s).
- At s4 the band fades. On "three" (33.6 s) the title **Three Kinds of Code** sets, with three short bars under it in blue, lilac and teal.

---

## S1. What Verus is (~2.3 min) *[pp. 1–11]*

**S1.1: The pipeline**
- Verus checks Rust code against a specification: a precise statement of what the code must do.
- It turns code and specification into questions of one shape: *is there any input that breaks this?* The questions go to Z3, an SMT solver: *a program that decides whether a logical formula can be made true.*
- No breaking input: verified. One exists: an error. All before the program runs; nothing is added to the running program.
- Z3 proves simple facts on its own; harder ones need help. *Verus covers much of Rust, not all of it, and trusts the solver and the compiler.*

*Voiceover (recorded, F03, 47.6 s; cues s1 8.2 · s2 15.8 · s3 23.6 · s4 29.5 · s5 35.0):*
> So what is Verus? It checks Rust code against a specification: a precise statement of what the code must do. {s1} It turns your code and its specification into questions, all of one shape: is there any input that breaks this? {s2} The questions go to Z3, an SMT solver: a program that decides whether a logical formula can be made true. {s3} If no breaking input exists, the code is verified. If one does, you get an error. {s4} All of this happens before the program runs. Nothing is added to the running program. {s5} Z3 proves simple facts on its own; harder ones need your help, and most of this video is about that help. Verus covers much of Rust, not all of it, and it trusts the solver and the compiler.

*Animation, slide S1-1 · The pipeline*
- On "specification:" (4.0 s) a blue file card, `octuple.rs`, gets a lilac strip *specification* clipped to it, and both slide into a teal *Verus* box. At s1, on "questions," (11.0 s) Verus issues a poster: *WANTED: an input that breaks this* (illustration), with the space for the culprit blank; the blank pulses on "any" (13.8 s).
- At s2, on "Z-three," (16.8 s) the poster feeds into the Z3 machine's slot (recurring element 1, introduced by name). Its caption types in on "decides" (20.4 s).
- At s3 two posters come back. On "verified." (26.2 s) one reads *no such input* and gets a green check; on "error." (28.7 s) the other has a culprit filled in, `x1 = 20` (*for example*), and gets a red cross.
- At s4, on "before" (30.5 s), two binaries stand side by side, *built without Verus* and *built after Verus*. On "Nothing" (32.4 s) a diff bar between them reads `0 lines changed`.
- At s5, on "simple" (36.1 s), a small poster goes in and comes straight back; on "harder" (37.8 s) a large one stalls at the slot until a teal hint card clips to it on "help," (38.9 s), and it goes through. On "trusts" (45.4 s) the Z3 machine and a small *compiler* box each take an orange padlock.

**S1.2: One file, one language**
- A whole Verus file is ordinary Rust:
  ```rust
  use vstd::prelude::*;
  verus! {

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

  } // verus!
  ```
- `vstd` is Verus's library; inside `verus! { … }` everything is checked, outside it is ignored.
- Three kinds of line: a spec function `min`, ordinary code `main`, and asserts, claims to prove. No separate language: Rust syntax, checked by Rust's type checker.
- `verus getting_started.rs` → `verification results:: 1 verified, 0 errors`. `forall`: for every pair of integers, not just the ones written down.

*Voiceover (recorded, F04, 44.9 s; cues s1 3.9 · s2 14.6 · s3 32.0 · s4 36.6):*
> Here's a whole Verus file, and it's ordinary Rust. {s1} It imports Verus's library, vstd, and wraps the code in a verus macro. Everything inside is checked; anything outside is ignored. {s2} Inside are three kinds of line. A spec function, min, defines the smaller of two integers. main is ordinary code. And the asserts are claims to prove. There's no separate language: it's all Rust syntax, checked by Rust's type checker. {s3} Run verus on the file: one function verified, no errors. {s4} The last three asserts use forall: for every pair of integers, not just the ones written down. Each has been proved for all of them.

*Animation, slide S1-2 · One file, one language*
- The file appears with no colours. On "V-S-T-D," (5.9 s) the `use` line lights; on "macro." (9.5 s) the `verus! {` line and its closing brace light together. On "outside" (12.6 s) a dim stray line *outside* the braces (`fn helper() { … }`, *for example*) slides back out of focus on "ignored." (13.5 s).
- At s2 mode bars grow in the gutter, one kind at a time: lilac on "spec" (17.3 s), blue on "main" (21.6 s), teal on "asserts" (23.9 s). On "type" (30.7 s) a single thin scan line runs down all the lines at once and leaves them as they were: one checker for all three kinds.
- At s3 a terminal types `verus getting_started.rs`; on "verified," (34.4 s) the results line prints.
- At s4, on "forall:" (38.2 s), the `i` and `j` in the three `forall` lines open as small windows. On "every" (39.4 s) an endless ticker of integer pairs, `(0, 0)`, `(5, −3)`, `(−12, 7)` …, streams through them, while the two plain asserts above keep their fixed `10, 20` and `−10, −20`, lit on "written" (41.7 s). On "proved" (43.6 s) the ticker blurs into a solid band.

**S1.3: A false claim, then compile**
- A sixth assert, `assert(forall|i: int, j: int| min(i, j) == min(i, i));`, is false:
  ```text
  error: assertion failed
     |     assert(forall|i: int, j: int| min(i, j) == min(i, i));
     |            ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  verification results:: 0 verified, 1 errors
  ```
- *i = 2, j = 1:* the left side is 1, the right side is 2. Verus doesn't print that counterexample; it says the claim fails for some input.
- Without that line, `verus getting_started.rs --compile` verifies, then builds a program that does nothing: the asserts are erased before compiling.
- Also: VS Code with verus-analyzer, or a browser playground.

*Voiceover (recorded, F05, 42.6 s; cues s1 6.1 · s2 7.4 · s3 11.4 · s4 24.7 · s5 37.0):*
> Add a sixth assert: min of i and j equals min of i and i. {s1} That one's false. {s2} Verus says assertion failed, under the whole claim. {s3} Try i equals two and j equals one: the left side is one, the right side is two. Verus doesn't print that counterexample. It tells you the claim fails for some input, and you work out why. {s4} Take the line back out, and add dash dash compile. Verus verifies the file, then builds a program that does nothing: asserts are erased before compiling. They were never meant to run. {s5} You can also run Verus in VS Code, with verus-analyzer, or in a browser playground.

*Animation, slide S1-3 · A false claim, then compile*
- On "sixth" (0.5 s) the new assert types in under the other five. At s2, on "whole" (10.0 s), the red caret line draws from `forall` to the end of the expression.
- At s3 a scratch card slides out of the failed line, labelled *worked by hand*. On "two" (12.6 s) and "one:" (14.1 s) the values drop into `i` and `j`. On "one," (15.7 s) `min(2, 1)` collapses to `1`; on "two." (17.0 s) `min(2, 2)` collapses to `2`, and the `==` between them cracks into `≠`.
- On "print" (18.7 s) the scratch card turns to a dashed outline, labelled *not printed by Verus*: the terminal holds only *assertion failed*.
- At s4 the sixth line deletes itself and `--compile` types onto the command. On "nothing:" (31.6 s) the terminal shows an empty output with a blinking cursor. Erasure, first glimpse (recurring element 3): on "erased" (33.2 s) the five teal assert lines fade, and `fn main() {` closes up onto its `}`.
- At s5 two small window icons slide in along the bottom-left: *VS Code · verus-analyzer* on "V-S" (38.4 s), *browser playground* on "playground." (41.9 s).

---

## S2. Contracts (~2.9 min) *[pp. 12–17]*

**S2.1: Tightening the range**
- A `requires` clause limits which arguments are allowed. A loose bound first:
  ```rust
  fn octuple(x1: i8) -> i8
      requires
          -64 <= x1,
          x1 < 64,
  ```
  The first doubling is safe; the second and third still may overflow (two errors, under `x2 + x2` and `x4 + x4`; `1 verified, 1 errors`).
- Each doubling doubles the range: ±64 → ±128 → ±256, off the end of the `i8` line.
- With −16 and 16 every step fits: −16 … 15, −32 … 30, −64 … 60, −128 … 120 (`2 verified, 0 errors`).
- A precondition is a promise the caller makes. Inside the function, Verus may assume it.

*Voiceover (recorded, F06, 34.9 s; cues s1 10.5 · s2 20.9 · s3 29.3):*
> Back to octuple. A requires clause limits which arguments are allowed. Try a loose bound first: minus sixty-four up to sixty-four. {s1} Now the first doubling is safe, but the second and third might still overflow. Each doubling doubles the range, and the second one runs off the end of the i8 line. {s2} Tighten the bound to sixteen, and every step fits: the last one ends between minus a hundred and twenty-eight and a hundred and twenty. {s3} A precondition is a promise the caller makes. Inside the function, Verus may assume it.

*Animation, slide S2-1 · Tightening the range*
- Four integer-line rows stack under the code (recurring element 4): `x1`, `x2 = x1 + x1`, `x4 = x2 + x2`, `x4 + x4`. The `64` in the `requires` sits on a small slider knob (illustration of editing the bound). On "sixty-four" (7.8 s) the `x1` bar spans −64 … 63.
- At s1, on "safe," (11.9 s), the `x2` bar stretches to −128 … 126, just inside. On "second" (12.6 s) the `x4` bar stretches past both ends and its overhang glows red; on "off" (18.7 s) the overhang drops off the end of the line.
- At s2, on "Tighten" (20.9 s), the knob slides from 64 to 16 and all four bars shrink together, linked: −16 … 15, −32 … 30, −64 … 60, −128 … 120. On "fits:" (23.6 s) the red ends are gone; on "twenty." (28.2 s) the bottom bar's right end ticks at 120.
- At s3, on "promise" (30.6 s), the `requires` lines lift out to the left of the function, labelled *the caller's promise*; on "assume" (34.2 s) a copy drops inside the body, labelled *assumed here*.

**S2.2: Calls are checked**
- The `requires` clauses are a label on top of the function: its contract.
- `main` calls `octuple(20)`. Verus checks the argument against every `requires` clause; 20 is not less than 16:
  ```text
  error: precondition not satisfied
     |         x1 < 16,
     |         ------- failed precondition
     …
     |     let n = octuple(20);
     |             ^^^^^^^^^^^
  verification results:: 1 verified, 1 errors
  ```
- `octuple(10)`: both functions verify (`2 verified, 0 errors`).
- Chained comparison: `-16 <= x1 < 16` means `-16 <= x1 && x1 < 16`.

*Voiceover (recorded, F07, 36.8 s; cues s1 5.4 · s2 21.0 · s3 24.9):*
> Think of the requires clauses as a label on top of the function: its contract. {s1} Now main calls octuple with twenty. Verus checks the argument against every requires clause, and twenty is not less than sixteen. It reports precondition not satisfied, and points at both the clause that failed and the call. {s2} Call it with ten instead, and both functions verify. {s3} One small convenience: comparisons can be chained. Minus sixteen, less or equal x1, less than sixteen, means both comparisons at once, joined by and.

*Animation, slide S2-2 · Calls are checked*
- On "label" (2.1 s) the `requires` lines lift off the code and settle on top of `octuple`'s box as a card; on "contract." (4.2 s) its tab reads *contract* (recurring element 2, introduced).
- At s1, on "twenty." (7.5 s), the argument `20` leaves `main`'s call as a token. Each `requires` row is a gate: on "every" (10.2 s) the token passes `-16 <= x1`, whose row flashes green; on "not" (12.8 s) the `x1 < 16` gate stays shut and the token stops against it.
- On "both" (18.3 s) two red pointers draw at once, one at the `x1 < 16` row and one at the call `octuple(20)`.
- At s2, on "ten" (21.5 s), the call's `20` rolls over to `10`; the token passes both gates and drops into the body. On "verify." (23.6 s) both functions get small checks.
- At s3, on "chained." (27.8 s), the two rows merge into `-16 <= x1 < 16`. On "both" (33.6 s) the chain parts like a link into `-16 <= x1` and `x1 < 16`, and `&&` snaps in between on "and." (36.2 s).

**S2.3: Your turn: does the assert hold?** *(pause 1)*
- `octuple` with its `requires` and no `ensures`, and a `main`:
  ```rust
  fn main() {
      let n = octuple(10);
      assert(n == 80);
  }
  ```
- *octuple(10) really is 80. Does Verus accept the assert?* *[countdown ring, 4 s]*
- Reveal: no. `error: assertion failed` under `n == 80`; `1 verified, 1 errors`. The code is right and the claim is true, but Verus can't prove it.

*Voiceover (recorded, F08, 25.9 s; cues s1 16.7 · s2 16.7; gap 12.7–16.7 s):*
> Here's octuple with its requires, and a main that calls it with ten and then asserts that the result is eighty. Octuple of ten really is eighty. So, does Verus accept the assert? {s1} <gap 4> {s2} No. Assertion failed, right under n equals eighty. The code is right, and the claim is true, but Verus can't prove it.

*Animation, slide S2-3 · Your turn: does the assert hold?*
- On "calls" (3.4 s) and "asserts" (5.1 s) `main`'s two lines type in. On "really" (8.6 s) a small grey run panel beside `main` shows `n = 80`, labelled *when it runs*.
- On "So," (10.4 s) the question appears in amber at the bottom left. At 12.7 s the countdown ring (recurring element 5) empties over 4 s, top-right; nothing else moves.
- On "No." (16.7 s) a red cross beside the assert; on "under" (19.2 s) the caret draws under `n == 80`.
- On "true," (23.3 s) a lilac panel slides in beside the grey one, titled *what Verus knows about n*. It holds only `n: i8`, and on "prove" (25.2 s) a blank where a value should be: two readings of the same variable.

**S2.4: Callers see the contract**
- When Verus checks `main`, it doesn't look inside `octuple`. All `main` sees is the contract, and this contract only talks about the argument: it promises nothing about what comes back.
- Add a postcondition. Name the return value, and say what it is:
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
- Now the promise is public, and `main`'s assert verifies (`2 verified, 0 errors`). Callers never see a function's body. They see its contract.

*Voiceover (recorded, F09, 33.0 s; cues s1 5.4 · s2 15.4 · s3 25.4):*
> Here's why. When Verus checks main, it doesn't look inside octuple at all. {s1} The body is hidden. All main can see is the contract, and this contract only talks about the argument. It promises nothing about what comes back. {s2} So add a postcondition. Give the return value a name, x8, and add an ensures clause: x8 equals eight times x1. {s3} Now the promise is public, and main's assert verifies. Callers never see a function's body. They see its contract.

*Animation, slide S2-4 · Callers see the contract*
- `main` on the left; `octuple`, body and contract card, on the right. On "inside" (3.5 s) a small eye mark sets on `main`: from here on we see what `main` sees.
- At s1, on "hidden." (6.2 s), an `iris-wipe` (the video's only one) closes in on `octuple` from the edges until only the contract card shows through the aperture; the body is gone. On "argument." (11.5 s) the `requires` row glows; on "nothing" (13.2 s) the card's lower half shows as an empty dashed slot.
- At s2, on "x-eight," (19.2 s), `-> i8` in the signature rewrites to `-> (x8: i8)` inside the aperture; on "ensures" (20.9 s) the row `ensures x8 == 8 * x1` slides into the empty slot.
- At s3, on "public," (26.6 s), a thin line runs from the `ensures` row across to `main`'s assert; on "verifies." (28.1 s) the assert turns green. On "contract." (32.5 s) the iris stays closed: the card is all `main` ever sees.

**S2.5: Modular verification**
- Checking `main`: the `requires` is something `main` must show at the call; the `ensures` is something it may assume afterwards.
- Checking `octuple`: the other way round. The `requires` is assumed; the `ensures` must be shown from the body.
- Each function is checked once, on its own, against contracts only. A big program becomes many small questions. *The cost: writing the contracts.*
- `requires`, `ensures` and `assert` are specifications, and specifications are ghost code: in the source for the checker, not in the compiled program.

*Voiceover (recorded, F10, 40.2 s; cues s1 2.6 · s2 11.4 · s3 19.0 · s4 31.5):*
> This is modular verification. {s1} When Verus checks main, the requires is something main must show at the call, and the ensures is something it may assume afterwards. {s2} When it checks octuple, it's the other way round: the requires is assumed, and the ensures must be shown from the body. {s3} So each function is checked once, on its own, against contracts only. A big program becomes many small questions. The cost is writing the contracts, and that's where the real effort goes. {s4} Requires, ensures and asserts are specifications. They're ghost code: in the source for the checker, and not in the compiled program.

*Animation, slide S2-5 · Modular verification*
- Three boxes in a row: `main`, the contract card (recurring element 2), `octuple`. At s1, on "show" (6.5 s), an amber arrow runs from `main` into the card's `requires` half, *must show*; on "assume" (9.8 s) a green arrow runs out of the `ensures` half back to `main`, *may assume*.
- At s2, on "round:" (13.6 s), both arrows swing across to `octuple`'s side and reverse: on "assumed," (15.4 s) green runs from `requires` into `octuple`; on "shown" (17.4 s) amber runs from `octuple`'s body up into `ensures`.
- At s3 the camera pulls back: `main` and `octuple` are two of many function boxes in a large program (illustration). On "many" (25.1 s) `gridlines` (the video's only use) draw across it and cut it into cells, one function and the contract cards it touches per cell; each cell sends its own small question into the Z3 machine. On "cost" (27.1 s) only the contract cards stay lit, in amber: *the work goes here*.
- At s4 the camera returns to the three boxes. On "ghost" (35.8 s) the `requires`, `ensures` and assert text turn to hollow teal letters; on "compiled" (38.9 s) the caption *in the source, not in the program* sets under them.

---

## S3. assert, assume, compile (~2.5 min) *[pp. 15–18]*

**S3.1: assert and assert!**
- Inside a `verus!` block, `assert(…)` with no exclamation mark is a request to the solver: prove this is true here, for every possible run, before the program starts. Once proved, it's erased.
  ```rust
  let x: u8 = 1;
  assert(x == 1);
  ```
- Rust's `assert!(…)` is compiled into the program and checks the one value that's there when the line runs.
  ```rust
  let x: u8 = 1;
  assert!(x == 1);
  ```
- Both are allowed side by side. One is a proof obligation; the other is a test that runs every time.

*Voiceover (recorded, F11, 35.4 s; cues s1 2.2 · s2 17.0 · s3 27.4):*
> Two things look alike here. {s1} Inside a verus block, assert, with no exclamation mark, is a request to the solver: prove that this is true at this point, for every possible run, before the program ever starts. Once it's proved, it's erased. {s2} Rust's assert macro, with the exclamation mark, is a different thing. It's compiled into the program, and it checks the one value that's there when that line runs. {s3} Both are allowed, side by side in the same function. One is a proof obligation; the other is a test that runs every time.

*Animation, slide S3-1 · assert and assert!*
- A horizontal timeline with one upright line, *program starts*. At s1 the teal `assert` sits to the left of it. On "every" (10.7 s) a fan of many faint run-lines spreads out to the right of the start line, and the assert's check reaches across all of them at once. On "erased." (15.8 s) the assert fades out before the start line.
- At s2 the blue `assert!` sits to the right, on a single run-line. On "compiled" (22.2 s) it drops onto the line as a small probe; on "one" (24.4 s) a value chip `x = 1` travels along the run and passes through the probe on "runs." (26.5 s).
- At s3, on "side" (28.4 s), both lines stack in one function card, each keeping its mark: a tiny Z3 machine beside `assert`, the probe beside `assert!`. Captions set on "obligation;" (31.6 s) and "test" (33.6 s).

**S3.2: assume: the evil twin**
- `assume` tells the solver to take something on faith:
  ```rust
  fn main() {
      assume(false);
      assert(2 + 2 == 5); // succeeds
  }
  ```
  `verification results:: 1 verified, 0 errors`. Without the `assume`: `assertion failed`.
- From a false assumption, anything follows. An `assert` can never make a proof unsound; an `assume` easily can.
- While you build a proof, a temporary `assume` asks: if I had this fact, would the rest go through? Then you replace each one with something proved.
- A finished proof has no `assume`, and Verus can be set to reject leftovers.

*Voiceover (recorded, F12, 38.3 s; cues s1 3.1 · s2 10.1 · s3 22.7 · s4 30.3):*
> assert has an evil twin: assume. {s1} Assume false, then assert that two plus two is five. Verus says: verified. {s2} assume isn't checked. It tells the solver to take something on faith, and from a false assumption, anything follows. An assert can never make a proof unsound; an assume easily can. {s3} So why have it? While you build a proof, a temporary assume asks: if I had this fact, would the rest go through? {s4} Then you replace each one with something proved. A finished proof has no assumes, and Verus can be set to reject leftovers.

*Animation, slide S3-2 · assume: the evil twin*
- The teal `assert` line sits alone; on "assume." (2.4 s) its twin appears beside it in orange, with a padlock. At s1 the two lines of `main` fill in, on "false," (4.0 s) and "five." (6.6 s); on "verified." (9.0 s) a small green check.
- At s2, on "anything" (16.3 s), `exposure` (the video's only use) climbs over everything below the `assume(false)` line until it is blown out to white; a few claims flash into the white and wash out unread (`1 == 2`, `x < x`, *for example*): anything there would pass. On "never" (18.5 s) the exposure falls back; the orange `assume` keeps a faint glow on "easily" (21.4 s).
- At s3 a small proof appears as a chain of four steps (illustration), the third missing. On "temporary" (25.5 s) an orange dashed step fills the gap; on "through?" (29.4 s) the fourth step lights green, downstream of it.
- At s4, on "replace" (30.9 s), the dashed orange step turns solid teal, *proved*. On "reject" (37.0 s) a small switch beside the chain, *reject leftover assumes*, flips on.

**S3.3: Where trust begins**
- Programs also do things Verus can't reason about, like printing. `#[verifier::external_body]` tells Verus to trust the contract and skip the body:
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
- The contract is still enforced: at the call, Verus checks that `n` is between −99 and 99, which `octuple`'s `ensures` guarantees.
- A line through the program: checked by Verus on one side; taken on trust on the other (external bodies, assumes). Keep that side small.

*Voiceover (recorded, F13, 35.5 s; cues s1 8.1 · s2 14.2 · s3 24.2):*
> Real programs also do things Verus can't reason about, like printing. For that there's verifier external body. {s1} It tells Verus to trust the contract and skip the body. The body is your responsibility. {s2} The contract is still enforced: at the call, Verus checks n is between minus ninety-nine and ninety-nine, which octuple's ensures guarantees. {s3} That draws a line through the program: code Verus has checked on one side, and code it takes on trust on the other, external bodies and assumes. Keep that second side small.

*Animation, slide S3-3 · Where trust begins*
- On "printing." (3.9 s) the `println!` line appears; on "external" (6.6 s) the attribute types in above the function.
- At s1, on "skip" (10.4 s), the body lines turn orange and take a padlock; the contract card on top stays white (recurring element 2).
- At s2, on "enforced:" (15.3 s), the value of `n` travels from `main`'s call to the `requires` row. On "between" (18.8 s) a short integer line from −99 to 99 (recurring element 4) opens under the row, with 80 inside it; on "ensures" (22.3 s) a thin line traces back to `octuple`'s `ensures` row as the reason.
- At s3 the program is drawn as a map of regions, one per function body and contract (illustration). On "line" (24.8 s) a border draws through it: teal *checked by Verus* on one side, orange *taken on trust* on the other (the print body, and a marked spot for any `assume`). On "small." (34.8 s) the border slides until the orange side is a sliver.

**S3.4: Compile, and the ghosts vanish**
- `verus octuple.rs --compile`: Verus checks everything first, `verification results:: 2 verified, 0 errors`. `print_two_digit_number` isn't counted: its body was never checked.
- Then it builds the program, and every piece of ghost code is erased: the `requires` and `ensures` clauses and the assert never reach the compiler.
- The binary prints `The answer is 80`. What's left, in blue, is the Rust you'd have written anyway, with no run-time cost for the proof.

*Voiceover (recorded, F14, 36.2 s; cues s1 1.7 · s2 13.8 · s3 23.5):*
> Now compile the whole thing. {s1} Add dash dash compile, and Verus checks everything first: two functions verified, no errors. print two digit number isn't counted, because its body was never checked. {s2} Then it builds the program, and every piece of ghost code is erased. The requires and ensures clauses, the assert: none of it reaches the compiler. {s3} Run the binary, and it prints: the answer is eighty. Everything lilac and teal was there for the checker. What's left, in blue, is the Rust you'd have written anyway, with no run-time cost for the proof.

*Animation, slide S3-4 · Compile, and the ghosts vanish*
- The whole program in two cards with mode gutters. On "compile," (2.9 s) `--compile` types onto the command.
- At s1 a counter ticks 1, 2 as `main` and `octuple` take checks on "verified," (7.6 s); on "counted," (11.0 s) the padlocked `print_two_digit_number` stays without one.
- At s2 an intake slot labelled *compiler* (illustration) opens along the bottom. On "builds" (14.2 s) the lines slide down toward it. Erasure (recurring element 3): on "requires" (18.2 s) and "clauses," (19.6 s) the lilac lines thin to vapour at the rim instead of going in, then the teal assert on "assert:" (20.7 s); on "compiler." (22.5 s) only blue lines have gone through.
- At s3, on "prints:" (24.7 s), a terminal shows `$ ./octuple` and `The answer is 80`. On "lilac" (27.8 s) a faint after-image of the vanished lines flickers once above the program and is gone; on "cost" (35.0 s) a small tag sets: *no run-time checks added*.

---

## S4. Spec arithmetic (~3.9 min) *[pp. 19–27]*

**S4.1: Integers without limits**
- `int` is every integer, with no limit. `nat` is the integers from zero up.
- Rust's own types are short segments on that line: `i8` −128 … 127, `u8` 0 … 255, `u64` 0 … 2⁶⁴ − 1. To Verus a `u8` is an integer between 0 and 255, so this verifies with no help:
  ```rust
  fn test_u8(u: u8) {
      assert(0 <= u < 256);
  }
  ```
- In specs, `int` is the usual choice; `nat` when zero is a useful bound, like a length.
- An infinite integer doesn't fit in a register. In ordinary code, `let i = u as int;` gives: `The Verus types 'nat' and 'int' can only be used in ghost code (e.g., in a 'spec' or 'proof' function, …)`.

*Voiceover (recorded, F15, 40.8 s; cues s1 7.5 · s2 10.5 · s3 19.0 · s4 31.4):*
> Verus adds two integer types that Rust doesn't have. int is every integer, with no limit at all. {s1} nat is the integers from zero up. {s2} Rust's own types are short segments on that line. To Verus, a u8 is just an integer between zero and two fifty-five. {s3} So asserting that a u8 is below two fifty-six verifies with no help. In specs, int is the usual choice; nat is handy when zero is a useful bound, like a length. {s4} But an infinite integer doesn't fit in a register. Make an int in ordinary code, and Verus stops you: int and nat are for ghost code only.

*Animation, slide S4-1 · Integers without limits*
- On "every" (4.8 s) the integer line (recurring element 4) draws across the screen as a horizon under an open evening sky (illustration). On "limit" (6.2 s) the view tilts into perspective: the horizon runs off to a vanishing point at each side, its ticks crowding closer and closer toward both and never reaching an end.
- At s1 the view tilts back to flat; on "zero" (9.1 s) a lilac bar starts at 0 and runs off the right edge: `nat`.
- At s2, on "segments" (12.1 s), rigid rulers for `i8`, `u8` and `u64` drop onto the line (`u64` marked *not to scale*); on "fifty-five." (17.7 s) the `u8` ruler lights.
- At s3 `test_u8` appears; on "verifies" (22.1 s) the `0 <= u < 256` in its assert slides down and lines up with the `u8` ruler's two ends: the fact comes from the type. On "length." (30.4 s) a small tag, `len: nat`, hangs on the lilac bar.
- At s4, on "register." (33.6 s), a small picture frame labelled *64 bits* (illustration) is set over the horizon; the horizon carries straight on out of both sides of the frame toward its vanishing points, and nothing the frame holds is the whole line. On "stops" (37.0 s) the red ghost-only message sets under `let i = u as int;`.

**S4.2: Two kinds of +**
- In ordinary code `x + y` has type `u8`, and two `u8`s can add up to more than 255:
  ```rust
  fn test_sum(x: u8, y: u8) {
      let sum1: u8 = x + y; // possible arithmetic underflow/overflow
  }
  ```
- In ghost code the same `+` never overflows and never wraps: the `u8`s are widened and the sum is an `int`.
  ```rust
  fn test_sum2(x: u8, y: u8) {
      assert({
          let sum2: int = x + y;
          0 <= sum2 < 511
      });
  }
  ```
- In specifications, arithmetic is mathematics. That's why `octuple`'s `ensures x8 == 8 * x1` can't overflow.

*Voiceover (recorded, F16, 35.6 s; cues s1 2.8 · s2 16.1 · s3 25.6):*
> That split shows up in arithmetic too. {s1} In ordinary code, x plus y has type u8, and two u8s can add up to more than two fifty-five. Verus has to prove the sum fits, and here it can't: possible overflow. {s2} In ghost code, the same plus never overflows and never wraps. The u8s are widened, and the sum is an int, which has no upper end. {s3} In specifications, arithmetic is just mathematics. That's why octuple's ensures, x8 equals eight times x1, can't overflow.

*Animation, slide S4-2 · Two kinds of +*
- Split screen, the same `x + y` on both sides. At s1, left, in blue: a vessel marked 0 to 255 with a hard rim (illustration). On "add" (8.0 s) 200 and then 100 (*for example*) pour in; on "more" (8.5 s) the level passes the rim and spills. On "overflow." (15.1 s) the spill turns red and the error line sets.
- At s2, right, in lilac: the same pour into an upright integer line with no rim. On "never" (18.2 s) the level just keeps rising; on "widened," (21.6 s) the walls step outward; on "end." (24.6 s) the top fades into open space, the level at 300.
- At s3, on "mathematics." (28.2 s), the caption *in specs, arithmetic is mathematics*. On "octuple's" (29.9 s) `octuple`'s line `ensures x8 == 8 * x1` returns; its `8 * x1` glows lilac and takes a tag `: int` on "overflow." (34.7 s).

**S4.3: Your turn: a requires about overflow** *(pause 2)*
- ```rust
  fn test_sum3(x: u8, y: u8)
      requires
          x + y < 256,
  {
      let sum1: u8 = x + y;
  }
  ```
- *The x + y in requires adds two u8s too. Does this verify?* *[countdown ring, 4 s]*
- Reveal: yes. The `x + y` in the `requires` is ghost code, so it is an `int` and can't overflow. That lets it say exactly when the real `u8` `x + y` would.

*Voiceover (recorded, F17, 37.2 s; cues s1 20.2 · s2 20.2 · s3 21.4; gap 16.2–20.2 s):*
> Your turn. Here the requires clause says x plus y is less than two fifty-six, and the body computes x plus y as a u8. But the x plus y in the requires adds two u8s as well. Does this function verify? {s1} <gap 4> {s2} It does. {s3} The x plus y in the requires is ghost code, so it's an int, and it can't overflow. That lets it say exactly when the real, u8 x plus y would. Being able to state that cleanly is what makes overflow easy to rule out.

*Animation, slide S4-3 · Your turn: a requires about overflow*
- On "requires" (1.7 s) the `x + y` in the clause lights; on "computes" (7.1 s) the one in the body. On "well." (13.7 s) both take a small grey tag `: ?`.
- On "Does" (14.6 s) the question appears in amber at the bottom left. At 16.2 s the countdown ring empties over 4 s, top-right; nothing else moves.
- On "does." (20.6 s) a green check beside the signature. At s3, on "int," (25.3 s), the clause's tag turns lilac, `: int`, and the body's turns blue, `: u8`.
- On "exactly" (28.6 s) a square of every pair of `u8` values, x across and y up, 0 … 255 each way, opens beside the code (illustration). On "would." (31.6 s) the diagonal x + y = 256 cuts it: the lower-left triangle, where the `requires` holds, turns green; the rest, where the `u8` sum would overflow, red. The `requires` line and the overflow line are the same line. On "out." (36.5 s) the red half fades: excluded by the contract.

**S4.4: Casts and division**
- A cast that doesn't fit gives some value of the target type:
  ```rust
  let v: u16 = 257;
  let u: u8 = v as u8;
  assert(u == v); // fails
  ```
  ```text
  note: recommendation not met: value may be out of range of the target type (…)
  error: assertion failed
  ```
- Dividing by zero is an error in ordinary code (`possible division by zero`); in ghost code `x / 0` is just some integer, so `assert(x / 0 == x / 0)` verifies.
- Ghost division rounds differently: −7 / 2 is −4, remainder 1, never negative. In Rust it is −3, remainder −1.

*Voiceover (recorded, F18, 35.2 s; cues s1 1.8 · s2 16.3 · s3 24.1):*
> Two quick corners. {s1} A cast that doesn't fit gives some value of the target type, and Verus won't say which. Two fifty-seven as a u8 could be anything, so asserting it's still two fifty-seven fails, with a note that the value may be out of range. {s2} Dividing by zero is an error in ordinary code. In ghost code the result is just some integer nobody can name. {s3} And ghost division rounds differently: minus seven over two is minus four, remainder one, never negative. In Rust it's minus three, remainder minus one.

*Animation, slide S4-4 · Casts and division*
- At s1 257 sits just past the end of the `u8` ruler (recurring element 4); on "fit" (2.9 s) it drops into the ruler, and on "some" (3.7 s) it smears across all of it: a uniform shimmer from 0 to 255 instead of a point. On "fails," (12.6 s) the assert takes a cross, and on "note" (13.7 s) the grey note sets above the error, where Verus prints it.
- At s2, on "error" (18.1 s), the exec line `let y = x / 0;` takes a cross. On "nobody" (22.6 s) a blank name tag, `x / 0`, settles on the integer line at no particular point.
- At s3 a short line from −5 to 0, with −3.5 marked. On "four," (28.8 s) a lilac arrow rounds down to −4 and a chip *remainder 1* sets; on "three," (33.2 s) a blue arrow rounds toward zero to −3, *remainder −1*.

**S4.5: Spec operators**
- Chained comparisons: `0 <= i <= j < len` means `0 <= i && i <= j && j < len`.
- Implication: `a ==> b` means if a, then b; false only when a is true and b is false (the same as `!a || b`). `<==>` is the two-way version.
- `&&&` writes a conjunction as a bulleted list:
  ```text
  &&& a ==> b
  &&& c
  &&& d <==> e && f
  ```
  means `(a ==> b) && c && (d <==> (e && f))`.
- For enums, `matches` tests a pattern: `x matches Some(x) ==> r matches Some(r) && r <= x`.

*Voiceover (recorded, F19, 42.2 s; cues s1 5.9 · s2 16.6 · s3 29.0 · s4 34.8):*
> Specifications get long, so Verus adds a few operators to keep them readable. {s1} Comparisons chain: zero, less or equal i, less or equal j, less than len, means all three, joined by and. {s2} a implies b, written with a long double arrow, means: if a, then b. It's false only when a is true and b is false. There's a two-way version too. {s3} Triple-and writes a conjunction as a bulleted list, each bullet in its own brackets. {s4} And for enums, matches tests a pattern: if x is Some, then r is Some too, and no bigger.

*Animation, slide S4-5 · Spec operators*
- At s1 the long form `0 <= i && i <= j && j < len` is on screen. On "chain:" (6.7 s) the repeated `i` and `j` slide into each other like a zip closing, leaving `0 <= i <= j < len`; on "three," (13.8 s) the three comparisons it still means underline in turn.
- At s2 `a ==> b` with a four-row truth table. On "then" (21.8 s) the arrow draws; on "false" (23.2 s) the one row with a true and b false turns red; on "two-way" (27.4 s) the arrow grows a second head: `<==>`.
- At s3 the fully bracketed one-liner. On "bulleted" (31.2 s) it breaks at each top-level `&&` and the pieces fall into three rows, each led by `&&&`; on "brackets." (33.6 s) each row's implied brackets flash once.
- At s4, on "pattern:" (37.2 s), a value `Some(7)` (*for example*) seats itself in a `Some(_)` socket; on "bigger." (41.6 s) `r <= x` lights.

**S4.6: Two kinds of ==**
- In ordinary code `x == y` calls the `eq` method of `PartialEq`. For a type parameter, `eq` is whatever someone wrote, so Verus can't conclude `y == x` from `x == y`:
  ```rust
  fn equal2<A: Eq>(x: A, y: A) {
      let eq1 = x == y; // means x.eq(y)
      let eq2 = y == x; // means y.eq(x)
      assert(eq1 ==> eq2); // assertion failed
  }
  ```
- In ghost code `==` is mathematical equality, always: same value, symmetric, transitive (`equal3`, the same claim inside an `assert` block on `u8`s, verifies).
- Integers compare by value, structs and enums field by field, references and boxes by what they point to.

*Voiceover (recorded, F20, 38.1 s; cues s1 2.2 · s2 22.3 · s3 30.5):*
> Last, equality. {s1} In ordinary code, x equals equals y calls the eq method of PartialEq. For a type parameter, eq is whatever someone wrote: it could have side effects, or not even be symmetric. So Verus can't conclude y equals x from x equals y, and the assert fails. {s2} In ghost code, equals equals is mathematical equality, always: same value, symmetric, transitive. {s3} Integers compare by value, structs and enums field by field, and references and boxes by what they point to.

*Animation, slide S4-6 · Two kinds of ==*
- At s1, on "calls" (5.5 s), the `==` in `x == y` hinges open like a lid and `x.eq(y)` slides out from under it. On "whatever" (11.0 s) the call's body is a closed black box; on "effects," (13.4 s) a small spark escapes it; on "symmetric." (14.7 s) `x.eq(y)` → `true` sits beside `y.eq(x)` → `false` (*for example*). On "fails." (21.1 s) the assert takes a cross.
- At s2, in lilac, `==` is a plain pair of bars. On "symmetric," (28.4 s) x and y swap sides over the bars and nothing changes; on "transitive." (29.4 s) a third value chains on: x == y, y == z ⇒ x == z.
- At s3, on "value," (31.7 s), two integers line up; on "field" (33.8 s) two structs open side by side and their fields pair off row by row; on "point" (37.3 s) two reference arrows are followed to their targets, and the targets are what get compared.

---

## S5. Three modes (~4.6 min) *[pp. 28–37]*

**S5.1: Three modes**
- Everything so far comes down to three kinds of code. Verus calls them modes.
- Exec code is ordinary Rust, compiled and run. Ghost code is checked, then erased, and comes in two kinds: spec code says what's true; proof code shows why it's true. Exec code does the work.
- Every function has a mode, written in front of `fn`; exec is the default:
  ```rust
  spec fn f1(x: int) -> int { x / 2 }
  proof fn f2(x: int) -> int { x / 2 }
  exec fn f3(x: u64) -> u64 { x / 2 }
  fn f4(x: u64) -> u64 { x / 2 } // exec
  ```

*Voiceover (recorded, F21, 39.1 s; cues s1 6.0 · s2 15.4 · s3 25.2 · s4 33.6):*
> Everything so far comes down to three kinds of code. Verus calls them modes. {s1} First, split code in two. Exec code is ordinary Rust, compiled and run. Ghost code is checked, then erased. {s2} Ghost code comes in two kinds. Spec code says what's true. Proof code shows why it's true. And exec code does the work. {s3} Every function has a mode, written in front of fn: spec fn, proof fn, exec fn. {s4} Exec is the default, so a plain fn is exec, and that's how you'll usually see it.

*Animation, slide S5-1 · Three modes*
- On "Everything" (0.0 s) small cards of all the code so far tile the screen (`octuple`, `min`, `main`, `print_two_digit_number`, `test_sum3`, `equal2`), every one in greyscale: `saturation` at zero (the video's only use).
- At s1, on "split" (6.7 s), the mosaic divides in two. On "Exec" (8.6 s) the exec lines' saturation rises and they come up blue; on "Ghost" (12.5 s) the rest gathers as a second group, still grey.
- At s2, on "Spec" (17.7 s), the spec lines saturate to lilac; on "Proof" (20.0 s) the proof and assert lines saturate to teal. On "work." (24.2 s) the mosaic folds into a small tree: *code* → *ghost* (*spec*, *proof*) and *exec*.
- At s3 the four one-liners appear without keywords; the keywords slide in from the left in front of `fn` on "spec" (29.0 s), "proof" (30.5 s) and "exec" (32.0 s).
- At s4, on "plain" (35.4 s), a hollow `exec` hovers in front of `f4`'s bare `fn`, then fades: it is implied.

**S5.2: Who can call whom**
- A staircase: exec at the top, proof in the middle, spec at the bottom.
- Calls can go down (exec uses proof and spec; proof uses spec) or across, to the same mode. One catch: exec calls a proof function only from inside a block of proof code.
- Calls that go up are rejected before any proving starts, with an error that names the mode:
  ```text
  error: cannot call function `…lemma_small` with mode proof   (exec → proof, outside a proof block)
  error: cannot call function `…p` with mode proof             (spec → proof)
  error: cannot call function `…e` with mode exec              (proof → exec)
  ```
- Code can call its own mode, or anything more ghostly. Ghost code never calls into the code that runs.

*Voiceover (recorded, F22, 37.5 s; cues s1 8.9 · s2 20.6 · s3 24.0 · s4 30.1):*
> Modes decide who can call whom. Picture a staircase: exec at the top, proof in the middle, spec at the bottom. {s1} Calls can go down: exec can use proof and spec, and proof can use spec. One catch: exec calls a proof function only from inside a block of proof code. {s2} Calls can also go across, to the same mode. {s3} Calls that go up are rejected before any proving starts, with an error that names the mode. {s4} So code can call its own mode, or anything more ghostly. Ghost code never calls into the code that runs.

*Animation, slide S5-2 · Who can call whom*
- On "staircase:" (3.4 s) three steps build: blue *exec* on "top," (5.1 s), teal *proof* on "middle," (6.3 s), lilac *spec* on "bottom." (7.8 s).
- At s1 each step carries a small weathervane, and a call is a gust of wind drawn as streamlines, with the vane showing its heading. On "down:" (9.7 s) exec's vane swings to point down and a gust pours from exec onto proof; on "spec," (12.2 s) a second gust from exec down to spec, and on "spec." (13.9 s) one from proof down to spec. On "catch:" (15.0 s) the exec → proof gust draws a dashed outline round itself, labelled `only inside proof { … }`.
- At s2, on "across," (21.8 s), each vane swings level and a gust skims along its own step.
- At s3, on "up" (24.8 s), proof's vane swings to point up the riser; it jams there, quivering, and the gust stalls and dies at the riser's foot. On "names" (28.6 s) the three real errors pin to the three upward headings.
- At s4, on "ghostly." (33.3 s), the steps' colours brighten from the top down; on "runs." (36.8 s) the edge of the top step turns into a one-way lip: nothing climbs onto it.

**S5.3: Who sees a spec body**
- A spec function is a definition, so the solver can see inside it. In the same module, `assert(min(10, 20) == 10)` just verifies: Verus unfolds the body. Compare `octuple`, where only the contract counts.
- Across modules you choose. `pub open spec fn min`: other modules see the body too. `pub closed spec fn min`: they see only the name; `m2` can still prove `min(10, 20) == min(10, 20)`, but not `min(10, 20) == 10`.
- Open makes an abbreviation; closed makes an abstraction. Every public spec function must say which: `error: non-private spec function must be marked open or closed …`.

*Voiceover (recorded, F23, 37.6 s; cues s1 4.5 · s2 15.1 · s3 21.3 · s4 30.6):*
> A spec function is a definition, so the solver can see inside it. {s1} In the same module, min of ten and twenty is ten just verifies: Verus unfolds the body. Compare octuple, where only the contract counts. {s2} Across modules, you choose. Mark it pub open, and other modules see the body too. {s3} Mark it pub closed, and they see only the name. m2 can still prove that min of ten and twenty equals itself, but not that it's ten. {s4} Open makes an abbreviation; closed makes an abstraction. Every public spec function must say which.

*Animation, slide S5-3 · Who sees a spec body*
- At s1, on "unfolds" (10.0 s), the call `min(10, 20)` unfolds like a folded paper strip into `if 10 <= 20 { 10 } else { 20 }`, then folds back down to `10`. On "Compare" (11.6 s) a small `octuple` box sits beside it with its body behind its contract card, for contrast.
- At s2 two module boxes, `m1` and `m2`, sit like two valleys with a low bank of fog along the border between them (illustration). On "open," (18.3 s) the fog lifts and burns off; on "body" (20.1 s) `m2` looks across clear air at `min`'s body, and its own `min(10, 20)` unfolds the same way.
- At s3, on "closed," (22.0 s), the fog rolls back in over `m1` until the body is gone; on "name." (23.6 s) only the signature pokes up through the fog top like a mast: `min(x: int, y: int) -> int`. On "itself," (27.8 s) the two identical calls `min(10, 20)` slide together and coincide, with a check; on "ten." (29.8 s) the `== 10` line takes a cross.
- At s4 captions set on "abbreviation;" (31.4 s) and "abstraction." (33.5 s); on "which." (37.0 s) the error for a bare `pub spec fn` sets under them.

**S5.4: Spec as meaning, exec as method**
- `min3` is pure mathematics, built from `min`; `compute_min3` is ordinary Rust, with a mutable variable, two `if`s and `u64`s that compile. The `ensures` joins them:
  ```rust
  spec fn min3(x: int, y: int, z: int) -> int {
      min(x, min(y, z))
  }

  fn compute_min3(x: u64, y: u64, z: u64) -> (m: u64)
      ensures
          m == min3(x as int, y as int, z as int),
  {
      let mut m = x;
      if y < m { m = y; }
      if z < m { m = z; }
      m
  }
  ```
- The spec says what the answer is. The code says how to get it. The contract says they agree.
- A caller can use that: after `let m = compute_min3(10, 20, 30);`, Verus proves `assert(m == 10)` without looking at the body.

*Voiceover (recorded, F24, 40.3 s; cues s1 9.4 · s2 16.5 · s3 30.3):*
> Spec functions earn their keep inside contracts. min3 is pure mathematics: the smallest of three integers, built from min. {s1} compute_min3 is ordinary Rust, with a mutable variable, two ifs, and u64s that compile. {s2} The ensures clause joins them: the value returned equals min3 of the three arguments, viewed as ints. The spec says what the answer is. The code says how to get it. The contract says they agree. {s3} And a caller can use that: after compute_min3 of ten, twenty and thirty, Verus can prove the result is ten, without ever looking at the loop-free body.

*Animation, slide S5-4 · Spec as meaning, exec as method*
- On "mathematics:" (4.9 s) a straight lilac route runs from the inputs `10, 20, 30` (*for example*) to `10`; on "min." (8.5 s) its one junction, min of min, lights.
- At s1, on "mutable" (12.1 s), a winding blue road leaves the same inputs: `m = x`, then `y < m?`, then `z < m?`, with `m`'s value shown at each bend; the bends light on "ifs," (13.5 s).
- At s2, on "joins" (18.1 s), the two routes meet at one end point, `10`, and the `ensures` line stands there as a signpost. On "is." (25.7 s), "it." (27.6 s) and "agree." (29.5 s) the straight route, the road and the signpost light in turn.
- At s3 a caller sets below: `let m = compute_min3(10, 20, 30); assert(m == 10);`. On "without" (38.1 s) the winding road fades to grey; the caller's assert reads its answer off the signpost and takes a check on "body." (39.7 s).

**S5.5: Lemmas**
- Proof functions prove facts about specs. A lemma about `min`: an `ensures`, and an empty body.
  ```rust
  pub proof fn lemma_min(x: int, y: int)
      ensures
          min(x, y) <= x,
          min(x, y) <= y,
          min(x, y) == x || min(x, y) == y,
  {
  }
  ```
- Inside `m1`, where `min`'s body is visible, the solver proves it with no help.
- In `m2`, `min` is closed. Calling `lemma_min(10, 20)` puts three facts about 10 and 20 on the table: enough for `min(10, 20) == 10`. `min(100, 200) == 100` still fails (`assertion failed`) until `lemma_min(100, 200)` is called too.
- A lemma is a function whose result is a fact. Ghost code: checked once, never compiled.

*Voiceover (recorded, F25, 41.9 s; cues s1 8.4 · s2 14.6 · s3 31.3 · s4 35.1):*
> Proof functions prove facts about specs. Here's a lemma about min: an ensures clause, and an empty body. {s1} Inside m1, where min's body is visible, the solver proves those facts with no help. {s2} In m2, min is closed, but m2 can call the lemma. Calling it with ten and twenty puts three facts about those numbers on the table: enough to prove min of ten and twenty is ten. The same claim for a hundred and two hundred still fails. {s3} Call the lemma again with those numbers, and it goes through too. {s4} A lemma is a function whose result is a fact. It's ghost code: checked once, never compiled.

*Animation, slide S5-5 · Lemmas*
- On "empty" (7.0 s) the lemma's `{ }` is drawn as an empty frame. At s1, on "help." (13.8 s), `min`'s body in `m1` sends three thin lines up to the three `ensures` rows, which light one by one.
- At s2 the lemma becomes a template with two blanks, x and y. On "ten" (20.2 s) and "twenty" (20.8 s) the values drop into the blanks, and on "facts" (21.8 s) three filled-in facts slide out onto a table in `m2`. On "ten." (26.6 s) the first assert checks itself against them and turns green; on "fails." (30.2 s) the `min(100, 200)` assert finds nothing about its numbers on the table and takes a cross.
- At s3, on "again" (31.9 s), 100 and 200 drop into the template and three more facts slide onto the table; on "through" (34.0 s) the cross turns to a check.
- At s4, on "fact." (37.5 s), the template's output tray is labelled *result: a fact*; on "compiled." (41.0 s) the lemma's outline turns hollow teal.

**S5.6: Proof blocks**
- Exec code uses proofs inside a proof block. The facts the block produces stay known after it ends:
  ```rust
  fn with_block() {
      proof {
          lemma_min(10, 20);
          lemma_min(100, 200);
      }
      assert(min(10, 20) == 10);    // succeeds
      assert(min(100, 200) == 100); // succeeds
  }
  ```
- A proof block can hold `int` and `nat` variables; like all ghost code, the whole block is erased when you compile.
- Outside a proof block, exec code can't call a proof function: `cannot call function \`…lemma_small\` with mode proof`. Running code reaches ghost code only through a proof block.

*Voiceover (recorded, F26, 37.1 s; cues s1 4.0 · s2 12.8 · s3 24.0):*
> Exec code can use proofs too, inside a proof block. {s1} Here's an ordinary function with a proof block in it. The block calls the lemma twice, and the facts it produces stay known after the block ends. {s2} So both asserts below it verify. A proof block can also hold int and nat variables, and like all ghost code, the whole block is erased when you compile. {s3} Call a proof function from exec code outside such a block, though, and Verus rejects it: cannot call a function with mode proof. Running code reaches ghost code only by stepping into a proof block first.

*Animation, slide S5-6 · Proof blocks*
- The exec function is drawn as a blue corridor running down the screen, its lines along the floor. On "block." (3.0 s) a teal chamber opens across the corridor, with a door at each end.
- At s1, on "twice," (8.4 s), the two lemma calls light inside the chamber and each lifts a small lantern, *facts about min(10, 20)*, *facts about min(100, 200)*. On "ends." (11.9 s) the lanterns float out through the lower door and hang over the corridor below.
- At s2, on "both" (13.1 s), the two asserts under the lanterns take checks. On "variables," (18.5 s) small `int` and `nat` chips appear inside the chamber only; on "erased" (22.1 s) the chamber turns hollow.
- At s3 a second corridor holds `fn test() { let a: u8 = 5; lemma_small(a); }`; on "outside" (26.1 s) the call sits on the bare blue floor, and on "rejects" (28.4 s) it is struck through, with the error chip. On "stepping" (35.0 s) a dashed chamber outline pulses round the call: the way in.

**S5.7: Your turn: what escapes assert … by** *(pause 3)*
- In `m2`, with `min` closed:
  ```rust
  assert(min(10, 20) == 10) by {
      lemma_min(10, 20);
      lemma_min(100, 200);
  }
  assert(min(10, 20) == 10);
  assert(min(100, 200) == 100);
  ```
- *Which of the last two asserts verify?* *[countdown ring, 4 s]*
- Reveal: the first does; the second fails (`assertion failed` under `min(100, 200) == 100`). The `by` block is sealed: whatever its lemma calls taught the solver stays inside, and only the asserted claim comes out. Helper facts stay local.

*Voiceover (recorded, F27, 37.3 s; cues s1 21.2 · s2 21.2 · s3 24.5; gap 17.2–21.2 s):*
> One more variation: assert, then by, then a block. The block is used only to prove that one assertion. Here it calls the lemma for ten and twenty, and for a hundred and two hundred. Then come two more asserts. Which of them verify? {s1} <gap 4> {s2} The first one does. The second one fails. {s3} The by block is sealed. Whatever its lemma calls taught the solver stays inside, and only the claim you asserted comes out. That keeps helper facts local, so they don't clutter everything after.

*Animation, slide S5-7 · Your turn: what escapes assert … by*
- On "assert," (2.0 s), "by," (2.9 s) and "block." (3.8 s) the three parts of the first statement light in turn; the two lemma calls light on "twenty," (10.5 s) and "hundred." (12.3 s).
- On "asserts." (14.6 s) the two asserts appear with blank, dashed verdict boxes; on "Which" (15.6 s) the question in amber, bottom-left. At 17.2 s the countdown ring empties over 4 s, top-right; nothing else moves.
- On "does." (21.9 s) the first box fills with a check; on "fails." (23.5 s) the second with a cross and the caret.
- At s3, on "sealed." (25.6 s), the `by` block's braces close into a sealed capsule. On "inside," (29.6 s) the six lemma facts inside it press against its walls and stay put; on "comes" (32.1 s) a single slip, `min(10, 20) == 10`, passes out through a one-way valve at the bottom. On "clutter" (35.7 s) the space below the capsule holds just that one slip.

---

## S6. What ghost code can do (~2.1 min) *[pp. 38–48]*

**S6.1: Same answer twice? and recommends**
- A spec function is a mathematical function: `s(10)` is the same number every time. A proof function is judged only by its contract: its result is some value that meets its `ensures`, and here there is none.
  ```rust
  // m1:  pub closed spec fn s(i: int) -> int { i + 1 }
  //      pub proof fn p(i: int) -> int { i + 1 }
  let s1 = s(10); let s2 = s(10);
  assert(s1 == s2); // succeeds
  let p1 = p(10); let p2 = p(10);
  assert(p1 == p2); // assertion failed
  ```
- Spec functions can't have `requires`, but can have `recommends`: a precondition that isn't enforced.
  ```rust
  spec fn f(i: nat) -> nat
      recommends i > 0,
  {
      (i - 1) as nat
  }
  ```
- `f(0)` on its own is not an error. When something else fails (`assert(f(0) <= f(1))`), Verus adds `note: recommendation not met` before the error. A hint, not a rule.

*Voiceover (recorded, F28, 41.1 s; cues s1 3.4 · s2 11.6 · s3 23.4 · s4 33.8):*
> Spec and proof functions differ in other ways. {s1} A spec function is a mathematical function: s of ten is the same number every time, so two calls are equal. {s2} A proof function is judged only by its contract. Its result is just some value that meets its ensures, and here there's none, so two calls to p of ten might differ. {s3} Spec functions can't have requires, but they can have recommends: a precondition that isn't enforced. Calling f of zero isn't an error on its own. {s4} But when something else fails, Verus adds a note saying which recommendation wasn't met. It's a hint, not a rule.

*Animation, slide S6-1 · Same answer twice? and recommends*
- A small plot, input across and output up. At s1, on "mathematical" (4.6 s), `s` draws as a line; on "same" (7.6 s) two calls at input 10 land on the same point, 11; on "equal." (10.6 s) an `=` with a check.
- At s2, on "contract." (13.9 s), `p`'s line is gone. On "some" (16.1 s) its output at input 10 becomes a vertical band, and on "none," (19.3 s) the band runs the full height: no `ensures`, no limit. On "differ." (22.2 s) two calls land at two different heights in it: `= ?`, with a cross.
- At s3 `f` appears, its `recommends i > 0` drawn as a dotted line across the entrance. On "zero" (31.2 s) `f(0)` walks through the dotted line without stopping.
- At s4, on "fails," (34.7 s), `assert(f(0) <= f(1))` takes a cross; on "note" (36.3 s) a grey footnote slides in above the error, pointing at `i > 0`. On "rule." (40.6 s) the dotted line stays dotted.

**S6.2: What ghost code can do**
- Ghost code talks about values; exec code manipulates them. So ghost code can: use `int` and `nat`; talk about `x / 0` (just some integer); copy a value of any type, even one that isn't `Copy`; conjure up a struct whose fields are private.
  ```rust
  pub struct S { private_field: u8 }   // in another module; not Copy

  uninterp spec fn make_S() -> S;
  spec fn duplicate_S(s: S) -> (S, S) { (s, s) }
  ```
- What happens in ghost code stays there. Calling it from exec code, `fn test(s: S) { let pair = duplicate_S(s); }`, gives `cannot call function \`…duplicate_S\` with mode spec`.
- Ghost code can talk about anything, but it never hands anything to the code that runs.

*Voiceover (recorded, F29, 40.3 s; cues s1 8.3 · s2 10.3 · s3 14.6 · s4 25.4):*
> Ghost code talks about values; exec code manipulates them. So ghost code can do things running code can't. {s1} It can use int and nat. {s2} It can talk about x divided by zero: that's just some integer. {s3} It can copy a value of any type, even one that isn't Copy, or conjure up a struct whose fields are private. Here, duplicate S returns two copies of an S. {s4} But what happens in ghost code stays there. Call duplicate S from an exec function, and Verus refuses: cannot call a function with mode spec. Ghost code can talk about anything, but it never hands anything to the code that runs.

*Animation, slide S6-2 · What ghost code can do*
- Two zones: ghost above, outlined in teal; exec below, in blue; a thin membrane between them. On "talks" (0.7 s) a value in the ghost zone is pointed at by a label; on "manipulates" (3.4 s) a value in the exec zone is moved between two slots.
- At s1, on "int" (8.9 s), an int line runs freely across the ghost zone and stops at the membrane. At s2, on "divided" (11.5 s), `x / 0` appears in the ghost zone with a blank tag, *some integer*.
- At s3, on "copy" (14.9 s), an `S` box with a padlocked private field splits into two dotted twins; on "conjure" (18.8 s) a third `S` fades in from nothing, `make_S`. On "duplicate" (22.2 s) the `duplicate_S` line lights.
- At s4, on "Call" (28.4 s), one dotted twin drifts down toward the membrane, and as it crosses into the exec zone it evaporates on "refuses:" (31.4 s); the error sets on "cannot" (32.6 s). On "hands" (38.2 s) the membrane brightens: one way only.

**S6.3: Constants have modes**
- A const is really a function with no arguments, and it has a mode too.
- `spec const SPEC_ONE: int = 1;` is ghost only; exec code can't even read it (`cannot read const with mode spec`).
- `exec const C: u64 ensures C == 7 { 7 }` is an ordinary run-time constant whose value becomes a fact the solver knows.
- A const with no mode is both at once, so it must obey both sets of rules: a type that compiles, and no calls to exec functions (`const C: u64 = foo();` → `cannot call function \`…foo\` with mode exec`).
  ```rust
  const ONE: u8 = 1;

  fn add_one(x: u8) -> (ret: u8)
      requires x < 0xff,
      ensures ret == x + ONE,  // ONE as spec
  {
      x + ONE                  // ONE as exec
  }
  ```

*Voiceover (recorded, F30, 41.1 s; cues s1 5.4 · s2 10.0 · s3 18.5 · s4 35.8):*
> Constants have modes too. A const is really a function with no arguments. {s1} A spec const is ghost only, so exec code can't even read it. {s2} An exec const is an ordinary run-time constant, and it can carry an ensures clause, so its value becomes a fact the solver knows. {s3} A const with no mode is both at once. The constant ONE can appear in add one's ensures, as spec, and in its body, as exec. That means it has to obey both sets of rules: a type that compiles, and no calls to exec functions in its definition. {s4} A const is a function with no arguments, and like every other function, it has a mode.

*Animation, slide S6-3 · Constants have modes*
- On "function" (3.6 s) `const C: u64 = 7` morphs into `fn C() -> u64 { 7 }`, its argument list opening empty on "arguments." (4.4 s); then it morphs back.
- At s1, on "ghost" (6.7 s), `SPEC_ONE` takes a lilac bar; on "read" (9.1 s) an exec line `let x = SPEC_ONE;` reaches for it and comes back empty, with the error chip.
- At s2, on "ensures" (14.0 s), `C == 7` hangs under `C` like a tag; on "knows." (17.4 s) a copy of the tag slides into a small Z3 machine (recurring element 1).
- At s3 `const ONE: u8 = 1;` takes a two-tone bar, lilac over blue. On "spec," (24.9 s) the lilac half and the `ONE` in `add_one`'s `ensures` light; on "exec." (26.9 s) the blue half and the `ONE` in the body. On "rules:" (29.9 s) two tags set, *a type that compiles*, *no exec calls*; on "calls" (33.0 s) the failing `const C: u64 = foo();` shows its error.
- At s4, on "mode." (40.7 s), the three constants slide into a row, each under its mode's colour.

---

## S7. Triangle numbers (~1.2 min) *[pp. 49–50]*

**S7.1: Three colours, one program**
- The spec function says what a triangle number is (n plus the one before it: 1, 3, 6, 10). The proof function says a bigger n never gives a smaller answer. The exec function computes it with a loop.
  ```rust
  spec fn triangle(n: nat) -> nat
      decreases n,
  {
      if n == 0 { 0 } else { n + triangle((n - 1) as nat) }
  }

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
  ```rust
  fn loop_triangle(n: u32) -> (sum: u32)
      requires triangle(n as nat) <= u32::MAX,
      ensures sum == triangle(n as nat),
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
- Without the `assert … by`: `possible arithmetic underflow/overflow` under `sum + idx`. With it: the `requires` says the final total fits, the lemma says every partial sum is no bigger, so every step fits (`5 verified, 0 errors`).
- The lemma proves itself by calling itself on j − 1. That recursive call is the induction hypothesis; the solver does the rest.

*Voiceover (recorded, F31, 42.1 s; cues s1 2.6 · s2 17.5 · s3 24.7 · s4 33.6):*
> Here's everything in one program. {s1} The spec function says what a triangle number is: n plus the one before it, so one, three, six, ten. The proof function says a bigger n never gives a smaller answer. And the exec function computes it with a loop. {s2} Take out the assert by, and Verus complains: sum plus idx might overflow a u32. {s3} Put it back. The requires says the final total fits, and the lemma says every partial sum is no bigger, so every step fits. {s4} The lemma proves itself by calling itself on j minus one. That recursive call is the induction hypothesis; the solver does the rest.

*Animation, slide S7-1 · Three colours, one program*
- Three cards with their mode gutters: lilac `triangle`, teal `triangle_is_monotonic`, blue `loop_triangle`. At s1 a panel beside `triangle` fills with a faint `dot-grid` (the video's only one). On "plus" (6.1 s) a row of dots lights under the previous rows; on "one," (8.0 s), "three," (8.7 s), "six," (9.3 s) and "ten." (9.8 s) the lit dots grow into triangles of 1, 3, 6 and 10, one new row each time. On "loop." (16.6 s) the loop card lights.
- At s2, on "Take" (17.5 s), the three `assert … by` lines lift out of the loop; on "sum" (21.0 s) `sum = sum + idx` takes a red underline and the error.
- At s3, on "back." (25.0 s), the lines drop back in. On "total" (27.4 s) a ceiling line, `u32::MAX`, sets over a bar for `triangle(n)`; on "partial" (29.9 s) the partial sums rise as shorter bars beneath it; on "fits." (32.7 s) the underline clears.
- At s4, on "calling" (35.1 s), the lemma card casts a smaller copy of itself for j − 1, then j − 2, and so on down to an empty card for 0; on "hypothesis;" (39.4 s) the links between each copy and the next light.

**S7.2: What ships**
- `verus triangle.rs --compile`: Verus checks all of it first, `verification results:: 5 verified, 0 errors`.
- Then the ghost code goes. The spec function and the proof function disappear entirely; in the loop, the `requires`, `ensures`, `invariant`s, `decreases` and `assert … by` fade away. What's left is a ten-line Rust loop:
  ```rust
  fn loop_triangle(n: u32) -> (sum: u32)
  {
      let mut sum: u32 = 0;
      let mut idx: u32 = 0;
      while idx < n {
          idx = idx + 1;
          sum = sum + idx;
      }
      sum
  }
  ```
- This is what ships. Everything else was the argument for why it's right.

*Voiceover (recorded, F32, 27.2 s; cues s1 1.6 · s2 6.3 · s3 22.4):*
> Now compile it. {s1} Verus checks all of it first: five verified, no errors. {s2} Then the ghost code goes. The spec function and the proof function disappear entirely. In the loop, the requires, the ensures, the invariants, the decreases and the assert by all fade away. What's left is a ten-line Rust loop. {s3} This is what ships. Everything else was the argument for why it's right.

*Animation, slide S7-2 · What ships*
- At s1, on "five" (3.8 s), a results counter ticks to 5.
- At s2 a line counter in the corner of the loop card reads *21 lines*. On "disappear" (10.3 s) the spec and proof cards fold flat and slide away. Erasure, the finale (recurring element 3): one line or block goes on each word, "requires," (13.4 s), "ensures," (14.0 s), "invariants," (14.9 s), "decreases" (15.8 s), "by" (17.5 s), and the counter steps down each time; on "ten-line" (20.6 s) it reads *10 lines*.
- At s3, on "ships." (23.2 s), the ten-line loop slides into a plain crate labelled *binary*, and the lid closes. On "argument" (25.4 s) a faint outline of every removed line hangs above the crate, then fades on "right." (26.7 s).

---

## S8. Outro (~0.8 min) *[recap of S0–S7]*

**S8.1: Recap**
- *Contracts:* `requires` is what callers promise, `ensures` is what the function promises, and callers see only the contract.
- *The solver checks every input:* verified means no input breaks it.
- *Spec arithmetic is mathematics:* `int` and `nat` never overflow, so you can say exactly when real arithmetic won't.
- *Three modes:* spec says what's true, proof shows why, exec does the work; ghost code is checked, then erased. And a proof by induction in Verus is a recursive function that calls itself on a smaller input. End line: *Say what the code must do, show why it does it, and let the solver check it for every input.*

*Voiceover (recorded, F33, 46.7 s; cues s1 2.4 · s2 11.4 · s3 16.5 · s4 24.6 · s5 34.2 · s6 41.0):*
> So, three kinds of code. {s1} Contracts: requires is what callers promise, ensures is what the function promises, and callers see only the contract. {s2} The solver checks every input: verified means no input breaks it. {s3} Spec arithmetic is mathematics: int and nat never overflow, so you can say exactly when real arithmetic won't. {s4} And three modes: spec says what's true, proof shows why, exec does the work. Ghost code is checked, then erased. {s5} One more thing: a proof by induction in Verus is a recursive function that calls itself on a smaller input. {s6} Say what the code must do, show why it does it, and let the solver check it for every input.

*Animation, slide S8-1 · Recap (callbacks)*
- On "kinds" (0.9 s) a contact sheet of small stills from the video lays out, face down, to the right of the recap lines.
- At s1, on "Contracts:" (2.4 s), one still turns face up beside the first line: the contract card (callback to S2.4). At s2, on "checks" (12.1 s), the Z3 machine with its wanted poster (callback to S1.1).
- At s3, on "overflow," (20.3 s), the rimless integer line beside the spilling vessel (callback to S4.2). At s4, on "spec" (26.2 s), the coloured mode mosaic (callback to S5.1); on "erased." (33.0 s) its lilac and teal tiles go hollow.
- At s5, on "recursive" (37.6 s), the lemma's shrinking copies (callback to S7.1).
- At s6, on "Say" (41.0 s), the stills fade and the one-line answer sets alone, with no series line under it.

---

## Appendix A: Facts and corrections

1. **Verus output in this version.** Verus 0.2026.12.05.6b7d896 no longer prints `note: verifying root module`, and prints `error: aborting due to 1 previous error` (not "due to previous error") after the results line. On screen: the error line, the caret line and the `verification results:: N verified, M errors` line only.
2. **The bare `octuple` (S0.2).** Verus flags all three additions (`possible arithmetic underflow/overflow` under `x1 + x1`, `x2 + x2` and `x4 + x4`, plus a note that not all errors may have been reported); the source shows only the first. The results line `1 verified, 1 errors` is what the checked file implies: `03_octuple_bare.rs` has an empty `main`, which verifies, beside the failing `octuple`. The Check notes do not quote that line; confirm it when building.
3. **The plain-Rust run (S0.1).** Outside Verus, `octuple(10)` is 80; `octuple(20)` is −96 in a release build (160 wraps round) and panics with `attempt to add with overflow` at `x4 + x4` in a debug build. The test name `eight_times_ten` is the old deck's.
4. **The bound is tight (S0.2, S2.1).** 8 × 15 = 120 and 8 × (−16) = −128 fit in an `i8`; 8 × 16 = 128 does not. With ±64, two errors remain (`x2 + x2` and `x4 + x4`); the source shows one. The ranges drawn in S2.1 (−64 … 63 → −128 … 126 → −256 … 252) are arithmetic on the bound, not Verus output.
5. **The failing sixth assert (S1.3).** The real caret runs under the whole `forall|i: int, j: int| min(i, j) == min(i, i)` expression, and the results line is `0 verified, 1 errors`. The source's command-line page shows the caret under `forall` only and an older message format; the real output is shown. `--compile` on the passing file builds a binary that prints nothing. The counterexample i = 2, j = 1 is worked by hand and labelled so: Verus does not print it.
6. **Preconditions at a call (S2.2).** `precondition not satisfied`, with `x1 < 16` marked `failed precondition` and `octuple(20)` underlined, `1 verified, 1 errors`; with 10, `2 verified, 0 errors`.
7. **Pause 1 (S2.3).** Precondition only, no `ensures`: `assertion failed` under `n == 80`, `1 verified, 1 errors`. With the `ensures` (S2.4) it verifies. `8 * x1` in the `ensures` is spec arithmetic and can't overflow (S4.2).
8. **`assume(false)` (S3.2).** `assume(false); assert(2 + 2 == 5);` verifies (`1 verified, 0 errors`); the same assert alone fails. The setting that rejects leftover assumes is the source's no-cheating mode; the screen calls it *reject leftover assumes* and does not point to it.
9. **Compile (S3.4).** With `--compile`, `2 verified, 0 errors` (`main` and `octuple`; the `external_body` function isn't counted), and the binary prints `The answer is 80`. The call to `print_two_digit_number` is checked against its `requires` (80 is inside −99 … 99 because of `octuple`'s `ensures`).
10. **`assert` and `assert!` (S3.1).** The `assert!` snippet is `rust_assert_macro.rs` from the check folder; the Check notes don't record its result. Confirm it verifies before building; the two snippets are shown as separate cards, as in the old deck.
11. **The ghost-only message (correction).** The source says `let i: int = 5;` in exec code gives "executable variable `i` cannot have type `int`, which is ghost-only". In this version that line is a plain Rust type error (`error[E0308]: mismatched types … expected \`int\`, found integer`). The Verus message appears for `let i = u as int;` (`13d_int_exec.rs`): `The Verus types 'nat' and 'int' can only be used in ghost code (e.g., in a 'spec' or 'proof' function, inside a 'proof' block, or when assigning to a 'ghost' or 'tracked' variable)`. S4.1 shows that one, cut after its first clause.
12. **Integer checks (S4.1–S4.3).** `12_ints.rs` (`test_u8`, the constant tests, `test_coerce`, `test_sum2`, `test_sum3`, `test_sum_mixed`) verifies; `15_sum_fail.rs` gives `possible arithmetic underflow/overflow` under `x + y`. **Pause 2:** `test_sum3` verifies.
13. **The cast (S4.4).** `14_coerce_fail.rs`: `note: recommendation not met: value may be out of range of the target type (use \`#[verifier::truncate]\` on the cast to silence this warning)` under `v as u8`, then `assertion failed` under `u == v`. This version prints the note *before* the error; the source shows it after. On screen the note is cut after "target type".
14. **Division (S4.4).** Ghost: `(-7int) / 2 == -4`, `(-7int) % 2 == 1`, `7int / -2 == -3`, `7int % -2 == 1` verify (Euclidean: the remainder is never negative). Exec `i32`: `-7 / 2 == -3`, `-7 % 2 == -1` (Rust truncates). Exec `x / 0` gives `possible division by zero`; ghost `assert(x / 0 == x / 0)` verifies. The −3.5 marker in S4.4 is an illustration of rounding.
15. **Operators and equality (S4.5–S4.6).** `11_operators.rs` (chained, `==>`, `<==>`, `&&&`) and `10_option_min.rs` (the `matches` clause) verify. `17_equal2.rs` fails with `assertion failed` under `eq1 ==> eq2`; `16_equal.rs` (`equal1`, `equal3`) verifies. The `true`/`false` pair for an asymmetric `eq` in S4.6 is an illustration. Left out: `is` and `->`, the `Cell`/`RefCell` detail, `=~=`.
16. **Modules (S5.3–S5.7).** The source's `M1`/`M2` with `use verus_builtin::*;` verify but trigger rustc's non-snake-case warnings. The screen uses `m1`/`m2` with `use vstd::prelude::*;` (checked as `screen_min_modules.rs`) and hides the `use` lines. In it, `with_block` verifies both asserts, `with_by` fails only `min(100, 200) == 100` (**pause 3**), and `without` fails `min(10, 20) == 10`.
17. **`uninterp` (S6.2; outdated source).** A body-less `spec fn` now warns that uninterpreted functions need to be marked `uninterp` and that this will become a hard error. The screen writes `uninterp spec fn make_S() -> S;` (`uninterp_ok.rs` verifies without the warning).
18. **Mode errors (S5.2, S5.6, S6.2, S6.3).** Exec → proof outside a proof block: `cannot call function \`exec_calls_proof::lemma_small\` with mode proof`; spec → proof: `cannot call function … with mode proof`; proof → exec: `cannot call function … with mode exec`; ghost leak: `cannot call function \`ghost_leak::MB::duplicate_S\` with mode spec`; `cannot read const with mode spec`; `cannot call function \`const_fail::foo\` with mode exec`. Paths are cut to `…name` on screen. The `ghost_leak.rs` and `36_ghost_powers.rs` files use modules `MA`/`MB`; the screen hides the module lines and says *in another module*.
19. **open and closed (S5.3).** `pub spec fn` with neither: `non-private spec function must be marked open or closed to indicate whether the function body is public (pub open) or private (pub closed)`, cut after "open or closed". With `min` closed, `min(10, 20) == min(10, 20)` verifies and `min(10, 20) == 10` fails.
20. **Determinism and recommends (S6.1).** `30_determinism.rs`: only `p1 == p2` fails. `33_recommends_fail.rs`: `note: recommendation not met` (marking `i > 0` and the `f(0)` call) is printed before `error: assertion failed` under `f(0) <= f(1)`. `32_recommends.rs` (no failure) prints nothing. `spec(checked)` is not shown or said.
21. **Constants (S6.3).** `const_spec.rs` (`SPEC_ONE`, `C`, `ONE` with `add_one`, an exec read of `C` with `assert(c == 7)`) verifies. `const_spec_int.rs` and `const_fail.rs` give the errors above. Left out: `when_used_as_spec`, `#[verifier::nonlinear]`, the `e`/`E` example.
22. **The triangle program (S7).** `triangle_ok.rs`: `5 verified, 0 errors`. Without the `assert … by`: `possible arithmetic underflow/overflow` under `sum + idx`. `spec fn triangle` uses `decreases n`; loops, invariants and `decreases` are named only. The erased loop is shown with `while idx < n {` on one line, which makes it the ten lines the voiceover counts (Appendix D).
23. **Source wording kept as quotations:** none beyond the code and Verus's messages. The definition of an SMT solver is paraphrased.
24. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the untested haze (S0-1); the run button and the single hopping dot (S0-2);
    - the wanted poster, its culprit `x1 = 20`, the two binaries and the diff bar, the hint card and the padlocks on Z3 and the compiler (S1-1); the stray `fn helper()` line and the pair ticker (S1-2); the scratch card (S1-3);
    - the slider knob (S2-1); the gates and the token (S2-2); the run panel and *what Verus knows about n* (S2-3); the eye mark (S2-4); the large program and its cells (S2-5);
    - the timeline, the fan of runs and the probe (S3-1); the washed-out claims, the chain of proof steps and the switch (S3-2); the map and its border (S3-3); the compiler intake (S3-4);
    - the horizon, its vanishing points and the *64 bits* picture frame (S4-1); the vessel, 200 + 100 and the rimless column (S4-2); the square of `u8` pairs (S4-3); the shimmer, the name tag and the −3.5 marker (S4-4); the zip and `Some(7)` (S4-5); the lid, the spark and the asymmetric pair (S4-6);
    - the mosaic and the tree (S5-1); the weathervanes and the gusts (S5-2); the paper strip, the two valleys and the fog bank (S5-3); the route, the road, the signpost and the inputs 10, 20, 30 (S5-4); the template, the table and the tray (S5-5); the corridor, the chamber and the lanterns (S5-6); the capsule and the valve (S5-7);
    - the plot and the band (S6-1); the zones, the membrane and the twins (S6-2); the morph and the tags (S6-3);
    - the dot triangles, the bars and the shrinking copies (S7-1); the line counter and the crate (S7-2); the contact sheet (S8-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this table records the spoken forms the recording used (`part1/tools/gen-narr.mjs`, `SPOKEN`, and `part1/narration/main/*.txt`). Nothing here needs doing. The word timings in `deck/audio/FNN.js` are in the spoken form, so an animation keyed to "u-eight" must look for that spelling.

| Written on screen | Spoken (recording spelling) |
|---|---|
| `verus!` | "the verus macro" (the voiceover also says "a verus block") |
| `vstd` | "V-S-T-D" |
| Z3 | "Z-three" |
| SMT | "S-M-T" |
| `==>` | "implies" ("written with a long double arrow") |
| `&&&` | "triple-and" (written out in this recording; the kit's `SPOKEN` list would read a bare `&&&` as "and") |
| `i8`, `u8`, `u8`s | "i-eight", "u-eight", "u-eights" |
| `u16`, `u32`, `u64`, `u64`s | "u-sixteen", "u-thirty-two", "u-sixty-four", "u-sixty-fours" |
| `x1`, `x8` | "x-one", "x-eight" |
| `m1`, `m2` | "M-one", "M-two" |
| `min3`, `compute_min3` | "min three", "compute min three" |
| `fn` | "F-N" |
| `eq`, `PartialEq` | "E-Q", "Partial E-Q" |
| `idx` | "I-D-X" |
| `ONE` | "one" |
| VS Code, verus-analyzer | "V-S Code", "verus analyzer" |
| `--compile` | "dash dash compile" |
| `==` | "equals equals" |
| `#[verifier::external_body]` | "verifier external body" |
| `print_two_digit_number`, `duplicate_S`, `add_one` | "print two digit number", "duplicate S", "add one" |
| `assert … by` | "assert by" |
| 255, 256, 257 | "two fifty-five", "two fifty-six", "two fifty-seven" |

## Appendix C: Build plan (Remotion)

- **Project.** `products/verified-rust/part1/video/`, copied from `products/sketches-are-cheap/video/`: `src/kit.tsx`, `chrome.tsx`, `lib.tsx`, `Board.tsx`, `Main.tsx`, `Root.tsx`, `index.ts`, and `tools/stills.mjs`, `frame.mjs`, `meta.mjs`. Not needed: `tools/tts.mjs` and `tools/stt.mjs` (the narration is final and already checked), and `tools/timing.mjs` (below). A new `src/motifs.tsx` holds the five recurring elements: the Z3 machine, the contract card, the mode gutter with its erasure helper, the integer line with its rulers, and the countdown ring (from the kit).
- **Audio.** `public/audio/F01.mp3` … `F33.mp3`, copied unchanged from `part1/deck/audio/`. `public/sfx/` (tick, pop, whoosh) copied from the template; the ring's tick and end chime as in the old deck.
- **Timing, from the recording, not from TTS.** A small `tools/import-narr.mjs` reads each `deck/audio/FNN.js` (`global.window = {}; require('./FNN.js'); window.NARR.FNN`) and writes `src/timing.json` as `{ FNN: { real: true, model, duration, cues, gaps, words } }`, keeping the recorded cue times as they are. Do not run the template's `timing.mjs`: it re-derives cues by matching the script text to the word list, and the word list here is in the spoken form (Appendix B), so it would not match.
- **Script as data.** `src/script.mjs` with 33 scenes, ids `F01` … `F33` in deck order, each with its section, title and `vo` copied verbatim from `part1/storyboard/frames.js` (for chapters and captions only; nothing is spoken from it).
- **Keying animations to words.** A helper `w(id, 'word', n)` returns the start of the n-th occurrence of a word in `timing.json`, matched with punctuation stripped and case ignored, so the steps above can be written as they are quoted. Steps keyed to cues use `cues.sN`. The countdown ring starts at `gaps[0].at` and runs `gaps[0].d` (3.997 s) in F08, F17 and F27.
- **Scene length.** Each scene lasts its recorded `duration` plus a 0.3 s tail; scenes advance with a ~0.3 s gap, about 0.6 s in all. Total ≈ 21:17.
- **Heavy effects.** `cylinder`, `light-trail`, `iris-wipe`, `gridlines`, `exposure`, `saturation` and `dot-grid`, each imported from `@remotion/effects/<name>` and applied through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`. **Their parameters are unchecked:** read each `.d.ts` first. Known from earlier videos: `iris-wipe` hides what is inside its radius, so a growing radius closes it (*Days Are Not Integers*); `cylinder` striped digits when used on a number drum (*One Way In*), so check that the −96 label in S0-1 stays legible, and if not, wrap the line round a CSS 3D cylinder instead and record it here.
- **Order of work.** `import-narr.mjs` → scenes (one file per section, `src/scenes/s0.tsx` … `s8.tsx`) → stills (one per cue plus each scene's end, `tools/stills.mjs`) → review against this outline (every quoted word lands where it says) → render (`out/three-kinds-of-code.mp4`, 1920×1080) → `meta.mjs` for chapters (one per section), srt/vtt from `vo` and a thumbnail.
- Nothing is published or uploaded, and the reveal.js deck in `part1/deck` stays as it is.
- **Build deviations (scenes as built).**
  - *Heavy effects are gated:* each runs only for its few seconds; outside that window the same picture is drawn in plain SVG/CSS (gridlines in S2-5, saturation in S5-1 as three ~1 s ramps after a CSS greyscale, dot-grid in S7-1 from "plus" to "ten.").
  - *iris-wipe (S2-4)* is applied to a dark overlay, so it cuts a hole; a CSS `scaleY` makes the hole an ellipse, and once it has closed a CSS radial mask holds the shape.
  - *exposure (S3-2)* washes the region below the assume to a pale blue-grey, not pure white; transparent areas stay transparent, so the region has a panel fill.
  - *cylinder (S0-1)* wraps the integer line as planned; the −96 label stays legible, so no CSS fallback was needed.
  - *S5-3:* the two identical calls are highlighted in amber rather than sliding together (sliding garbled the text); the fog bank is a solid slab with a soft edge.
  - *S5-1:* the mosaic tiles are code fragments (first lines), so they fit at 22 px.
  - *S7-1:* the lemma's smaller copies are drawn as shrinking outlined cards with `j − 1`, `j − 2`, …, `0` labels, not as scaled code, so no code drops below 22 px.
  - *S0-2 and S4-2:* the outgoing picture holds until about a second before the next step ("three" at 33.6 s; the caption at 28.2 s), instead of fading at the cue and leaving the screen empty for ~3 s.
  - *S2-5:* the outline's grid ends above y 1010 (cells of 190 px).

## Appendix D: Decisions

- **Title.** *Three Kinds of Code*, as recorded in the old title card's narration ("about the three kinds of code that make it work"). The subtitle is new.
- **Standalone on screen.** The old deck's title card (F02) and end band (F33) said *Verified Rust · video 1 of 9*; both lose that line. Nothing else on screen mentions a series.
- **Non-standalone lines in the recorded voiceover:** none. All 33 frames were read: "this video" in F02 ("This video is about how that works") and F03 ("most of this video is about that help") refers to the video itself; "Back to octuple" (F06), "Compare octuple" (F23) and "octuple's ensures" (F16) point back within this video. The closing induction line (F33) is a statement, not a promise of a sequel.
- **Verdict marks, not stamps.** The old deck's *VERIFIED* stamp (F02, F12) and its red and green stamps are reduced to small checks and crosses; each slide's main idea is something else.
- **New devices for the old deck's pictures.** The ghost figure and CPU chip (old F29) become two zones and a membrane; the brick wall of assumes (F12) a chain of proof steps; the sealed envelopes (F28) a band on a plot; the fact shelf (F25–F26) a table and lanterns; the glass panel and frost (F23) a fog bank between two valleys. The staircase (F22) stays, because the voiceover says "Picture a staircase".
- **Changed for cross-video uniqueness** (after a dedupe of the nine Verus outlines): S4-1 (camera pull-back and register → a horizon tilting to vanishing points, and a picture frame it runs out of), S5-2 (balls on the staircase → weathervanes and gusts; the staircase itself stays because the voiceover says "Picture a staircase"), S5-3 (window and shutter in a module wall → a fog bank that lifts or rolls in).
- **Gold is not used.** The old deck drew `m2`'s look into `min`'s body with a gold arrow (F23). Gold marks solver triggers in the series' palette, and this video has none, so the arrow is plain.
- **The countdown ring runs on the gap, not on `s1`.** In F08, F17 and F27 the recorded `s1` falls at the end of the silence (the cue sits before `<gap 4>` in the script, but the next spoken word comes after it). The ring starts at the gap: 12.7 s, 16.2 s and 17.2 s.
- **The ten-line loop (S7.2).** The voiceover says "a ten-line Rust loop". With `while idx < n` and its `{` on separate lines the erased loop is eleven lines; written `while idx < n {`, it is ten. The screen uses the ten-line form.
- **Modules on screen.** `m1`/`m2` (checked) instead of the source's `M1`/`M2`; `MA`/`MB` hidden in S6.2.
- **The pair of `assert` snippets (S3.1)** stays as two cards rather than one function, because only the two separate files are in the check set (A.10).
- **What is left out**, as in the old outline: install steps, `cargo init`, Windows paths, the attribute syntax, the list of other tools, named `add`/`sub`, `wrapping_add`/`checked_add`, `#[verifier::truncate]` beyond the note's text, `is` and `->`, `Cell`/`RefCell` equality, `=~=`, `spec(checked)`, `when_used_as_spec`, `#[verifier::nonlinear]`, `tracked`, `Seq::index`, and generating exec code from spec code.

## Appendix E: Coverage

| Frame | Slide | Old outline (Part 1) | Source pages (PDF) |
|---|---|---|---|
| F01 | S0.1 It passes its test | 1.1 Cold open | pp. 13–18 |
| F02 | S0.2 Checked for every input | 1.1 Cold open | pp. 13–18 |
| F03 | S1.1 The pipeline | 1.2 What Verus is | pp. 1–11 (overview) |
| F04 | S1.2 One file, one language | 1.2 What Verus is | pp. 1–11 (getting started, the `verus!` macro) |
| F05 | S1.3 A false claim, then compile | 1.2 What Verus is | pp. 1–11 (command line, compile, VS Code) |
| F06 | S2.1 Tightening the range | 1.3 Contracts | pp. 12–17 (preconditions) |
| F07 | S2.2 Calls are checked | 1.3 Contracts | pp. 12–17 (preconditions) |
| F08 | S2.3 Your turn: does the assert hold? | 1.3 Contracts (pause 1) | pp. 12–17 (postconditions) |
| F09 | S2.4 Callers see the contract | 1.3 Contracts | pp. 12–17 (postconditions) |
| F10 | S2.5 Modular verification | 1.3 Contracts | pp. 12–17 |
| F11 | S3.1 assert and assert! | 1.4 assert, assume, compile | pp. 15–18 (assert and assume) |
| F12 | S3.2 assume: the evil twin | 1.4 assert, assume, compile | pp. 15–18 (assert and assume) |
| F13 | S3.3 Where trust begins | 1.4 assert, assume, compile | pp. 15–18 (executable code and ghost code) |
| F14 | S3.4 Compile, and the ghosts vanish | 1.4 assert, assume, compile | pp. 15–18 (executable code and ghost code) |
| F15 | S4.1 Integers without limits | 1.5 Spec arithmetic | pp. 19–27 (integer types) |
| F16 | S4.2 Two kinds of + | 1.5 Spec arithmetic | pp. 19–27 (integer arithmetic) |
| F17 | S4.3 Your turn: a requires about overflow | 1.5 Spec arithmetic (pause 2) | pp. 19–27 (integer arithmetic) |
| F18 | S4.4 Casts and division | 1.5 Spec arithmetic | pp. 19–27 (coercions, arithmetic) |
| F19 | S4.5 Spec operators | 1.5 Spec arithmetic | pp. 19–27 (expressions and operators) |
| F20 | S4.6 Two kinds of == | 1.5 Spec arithmetic | pp. 19–27 (equality) |
| F21 | S5.1 Three modes | 1.6 Three modes | pp. 28–37 (spec, proof, exec code) |
| F22 | S5.2 Who can call whom | 1.6 Three modes | pp. 28–37 |
| F23 | S5.3 Who sees a spec body | 1.6 Three modes | pp. 28–37 (spec functions) |
| F24 | S5.4 Spec as meaning, exec as method | 1.6 Three modes | pp. 28–37 (spec functions) |
| F25 | S5.5 Lemmas | 1.6 Three modes | pp. 28–37 (proof functions) |
| F26 | S5.6 Proof blocks | 1.6 Three modes | pp. 28–37 (proof blocks) |
| F27 | S5.7 Your turn: what escapes assert … by | 1.6 Three modes (pause 3) | pp. 28–37 (assert-by) |
| F28 | S6.1 Same answer twice? and recommends | 1.7 What ghost code can do | pp. 38–48 (spec vs. proof functions) |
| F29 | S6.2 What ghost code can do | 1.7 What ghost code can do | pp. 38–48 (ghost code vs. exec code) |
| F30 | S6.3 Constants have modes | 1.7 What ghost code can do | pp. 38–48 (const declarations) |
| F31 | S7.1 Three colours, one program | 1.8 Triangle numbers | pp. 49–50 |
| F32 | S7.2 What ships | 1.8 Triangle numbers | pp. 49–50 |
| F33 | S8.1 Recap | 1.9 Outro | (recap) |

Not covered (left out on purpose, Appendix D): installation and editor set-up beyond one line, the attribute syntax, the list of other verification tools, the overflow trouble-shooting page for consts, and the generation of exec code from spec code.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements and callbacks are marked.

- S0-1: the `i8` line bent so 127 meets −128, a dot wrapping round to −96 · **`cylinder`**
- S0-2: all 32 allowed inputs streaking to their results in one long exposure · **`light-trail`**
- S1-1: a *WANTED* poster for a breaking input, fed to Z3 (recurring 1); a `0 lines changed` diff between two binaries
- S1-2: mode bars growing one kind at a time (recurring 3); a ticker of integer pairs streaming through `forall`'s variables
- S1-3: a hand-worked scratch card where `min(2, 1)` and `min(2, 2)` collapse and `==` cracks to `≠`; first erasure (recurring 3)
- S2-1: a slider knob on the bound, four linked doubling bars stretching and shrinking (recurring 4)
- S2-2: the argument as a token stopped at a shut contract-row gate; a chained comparison parting like a link into `&&`
- S2-3: two readings of one variable, *when it runs* `n = 80` against *what Verus knows* `n: i8`; countdown ring (recurring 5)
- S2-4: the caller's view closing down to the contract card · **`iris-wipe`**
- S2-5: must-show and may-assume arrows reversing between caller and callee; a large program cut into cells · **`gridlines`**
- S3-1: a *program starts* timeline: a fan of all runs on one side, one run through a probe on the other
- S3-2: everything after `assume(false)` blown out to white; a missing proof step filled by a dashed orange assume · **`exposure`**
- S3-3: a map of the program with a trust border that slides until the trusted side is a sliver
- S3-4: a compiler intake where ghost lines vaporise at the rim (recurring 3)
- S4-1: the int line as a horizon tilting into perspective toward two vanishing points; a *64 bits* picture frame the horizon runs out of
- S4-2: a vessel with a rim that spills, against an upright line with no rim
- S4-3: type tags `: int` and `: u8`; the square of all `u8` pairs cut by x + y = 256; countdown ring (recurring 5)
- S4-4: a cast value smeared across the whole `u8` ruler; a blank name tag for `x / 0`; two rounding arrows at −3.5
- S4-5: repeated terms zipping into a chain; a one-liner falling into `&&&` bullets; a red truth-table row; a pattern socket
- S4-6: `==` hinging open onto a black-box `eq` call that sparks; x and y swapping over ghost `==` with no change
- S5-1: the video's code as a greyscale mosaic taking on colour one mode at a time · **`saturation`**
- S5-2: a three-step staircase (named in the voiceover) with a weathervane per step; calls as gusts that pour down or skim across, and a vane that jams pointing up
- S5-3: a call unfolding like a paper strip into `min`'s body; a fog bank between two module valleys that lifts (open) or rolls in leaving only the signature showing (closed)
- S5-4: a straight lilac route and a winding blue road meeting at one signpost, the `ensures`
- S5-5: a lemma as a template with two blanks, printing filled-in facts onto a table
- S5-6: an exec function as a corridor with a teal chamber; facts as lanterns that outlive the chamber
- S5-7: the `by` block as a sealed capsule with a one-way valve for one claim; countdown ring (recurring 5)
- S6-1: a plot where a spec function is a point and a proof function's result is a whole vertical band; `recommends` as a dotted line with a footnote
- S6-2: ghost and exec zones with a membrane; a ghost copy that evaporates crossing it
- S6-3: `const` morphing into a zero-argument `fn`; a two-tone lilac/blue mode bar
- S7-1: triangle numbers lit out of a field of dots; a lemma casting shrinking copies of itself down to 0 · **`dot-grid`**
- S7-2: a line counter stepping from 21 to 10 as ghost lines go; the loop packed into a crate (recurring 3)
- S8-1: a contact sheet of stills turning face up (callbacks to S2.4, S1.1, S4.2, S5.1, S7.1)
