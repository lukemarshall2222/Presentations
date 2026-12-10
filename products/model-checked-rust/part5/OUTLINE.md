# Stand-Ins
### Stubs, function contracts, loop invariants and quantifiers: putting something smaller in the code's place, and making Kani check the replacement
*An explainer for the experimental-features pages of the Kani documentation, "The Kani Rust Verifier" (model-checking.github.io/kani, printed 2026-12-05 as `material/Kani-guide.pdf`, PDF pp. 84–112 and 116–118; read from the documentation's Markdown at model-checking/kani commit 02261a0, bundled with every included example in `products/model-checked-rust/source/part5.md`). Every snippet on screen was run through Kani 0.68.0 (CBMC 6.11.0); the output quoted is what that version prints (Appendix A).*

A rendered video (Remotion, 1920×1080) of 30 scenes that reuses the recorded voiceover in `part5/deck/audio` (Clyde, `eleven_v4`, 30 files `F01.mp3` … `F30.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no "Model-Checked Rust", no "video 5 of 5" (the old deck's title card and end card both carried that line; both are dropped). The background it needs (harnesses, `kani::any`, unwinding, `-Z` flags) is S1.1, stated as plain facts. The screen never says "the guide", "the book", "the tutorial", "the reference", "this section", a page or section number, or a page title used as a pointer, and never mentions the blog or the RFC book. Page tags like *[pp. 84–93]* are production notes only. The recorded voice says nothing that leans outside the video; the two people's names inside standard terms it does say are recorded in Appendix D.
- **No people** beyond what the recorded voice already names (Euclid and Fibonacci, inside the names of an algorithm and a sequence, F10). Nothing drawn is a figure: the theatre of this video is all objects (a revolve, tape marks, curtains, lights, flats, props), never an actor.
- **Forward references are dropped** on screen. The source's pointers (to the blog post on contracts, to "future" stub-set components, to the decreases section's comparison with other tools) are not shown. The voice is fixed and makes no forward reference of its own.
- **Code and Kani output are real,** exactly as in the old outline's Check notes (`MCR/OUTLINE.md` Part 5) and the run files behind them, with Kani 0.68.0. Output is cut to the lines named in each beat, then `SUMMARY`-style totals, the verdict line and, where it matters, the `Complete - …` line; cuts are shown as "…". Kani's own added checks (`__CPROVER_contracts_…`, `pointer_dereference`, `free`) are never listed. Stub lines are shown as printed, with spaces round `::`. The three `warning: use of an unstable feature` blocks that loop-contract runs print are never shown. Anything drawn that is not real output is labelled on screen (*illustration*, *for example*); Appendix A.19 lists them.
- **The voiceover is fixed.** Same 30 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (12.08 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "harness" (0.40 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause-and-predict beats** (S3.3, S4.5 and S5.5), each with the 4-second countdown ring in the top-right corner, found by the `<gap 4>` in their recorded voiceover. Nothing moves during a gap except the ring, and nothing else is in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: what CBMC is asked, what `kani::any` stands for, where an unwinding bound cuts a loop off, what a stub replaces, what a contract lets a caller skip, what one turn of a loop stands in for. None is decoration.
  - No device is used twice in this video. The exceptions are the five recurring elements below and the callbacks named as callbacks.
  - The metaphors come from one world, **a theatre**: understudies and stand-ins, the playbill, the prompt book, tape marks on the stage floor, the revolve, curtains, flats, the prop table, gels and house lights. No other part of this series uses it. Plain diagram motion (code highlighting, a trace, a counter, a range) needs no world.
  - Nothing repeats the signature devices of other videos: none of Part 6's (the unwind dial, the cut coil, the gold bracket over a byte strip, the codebase map, the face-down card stack, the collapsing call tree, the grey drain); none of `REMOTION_GUIDE.md` §11's (no conveyor, no staircase, no lidded boxes, no claim tickets, no *VERIFIED* stamp); and none of the Verified Rust ledgers' (no lap-tally track, no comfort blanket, no shelf pin, no old curved screen).
  - The verdict (the stamp and the `VERIFICATION:-` line) shows wherever Kani answers, but it is the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
- **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
  - `brightness`: the house lights coming up on what was really on stage, the stub `always_42` where the harness thought it had `rand` (S3-3);
  - `cornerPin`: a stub's flat pinned corner by corner onto the original's frame, one corner per rule a stub must meet (S3-4);
  - `colorCorrection`: one contract card under two gels, warm where its `requires` is assumed (inside `gcd`'s proof), cold where it must be shown (at every call) (S4-5);
  - `evolve`: the loop-free code that Kani writes in the loop's place, revealed as it is written (S5-2);
  - `flannel`: the house curtain that closes over a loop that never ends, while every check in front of it is green (S5-5);
  - `barrelDistortion`: the array swelling to a hundred thousand elements, still all there in the question (S7-2).

  Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, one camera push-in). Effect parameters are unchecked (Appendix C).
- **Mono rules:** write 1/2, never ½; use ⇒, never ⟹, and only in captions.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:27 of recorded speech (1227.3 s over 30 frames), about **20:47** with ~0.65 s per scene for tails and gaps. 9 sections, 30 slides. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, `struct`, traits, closures, `Vec`, arrays and `cargo test`. Has never used a model checker or a SAT solver; may have seen Kani run once. No mathematics beyond "for every input" and a first look at induction. |
| **Thesis** | Kani checks code by running all of it symbolically, and every loop and every recursive call is unrolled up to a bound. That stops working when the code is unsupported, slow, or loops billions of times. The answer is one idea used three ways: put something smaller in the code's place, and check the replacement separately. A *stub* replaces a function with one you wrote, and Kani trusts it, so it must allow everything the real one could do. A *function contract* replaces a function with its promise; Kani checks the promise once in its own harness, then uses it at every call, where the `requires` must be shown. A *loop invariant* replaces a loop with one arbitrary turn of it, checked by induction, with no bound; it proves the result *if* the loop ends, so termination is checked another way. *Quantifiers* are the words that let one line describe every element. |
| **One-line answer** | Write a harness, let every input be possible, and when the code is too big to unroll, put something smaller in its place, and make Kani check that too. |

**Terminology** (each is said once where it first appears, all in the recorded voiceover):
- **Stand-in:** the video's own word for the idea (not a Kani term): something smaller than the code, put in its place, checked on its own.
- **Stub** (or **mock**): a function swapped for another, for one harness, with `#[kani::stub(original, replacement)]` and `-Z stubbing`. **Stub set:** a named group of stubs (`kani::stub_set!`, `#[kani::use_stub_set]`).
- **Function contract:** `#[kani::requires(…)]` (what callers must promise) and `#[kani::ensures(|result| …)]` (what the function promises back). `#[kani::recursion]` on a recursive function with a contract. **`#[kani::proof_for_contract(f)]`:** the harness that checks `f` against its contract. **`#[kani::stub_verified(f)]`:** replaces every call to `f` with its checked contract (a **verified stub**). Flags: `-Z function-contracts`, and `-Z stubbing` for `stub_verified`.
- **Loop invariant:** `#[kani::loop_invariant(cond)]`, a fact true every time the loop is about to go round; `-Z loop-contracts`. **Base case**, **inductive step**, **induction**. **Partial correctness:** if the loop ends, the result holds. **`#[kani::loop_decreases]`:** named once, with its caveat. **`on_entry`**, **`prev`**, **`kani::index`**, **`#[kani::loop_modifies]`**.
- **Quantifier:** `kani::forall!` and `kani::exists!` over a `usize` range `(start, end)`, end left out; `-Z quantifiers`. **Witness.** **SAT** and **SMT** solver (named), `#[kani::solver(z3)]` (named).
- Restated, not new: harness, `kani::any`, `kani::any_where`, `kani::assume`, unwinding, the unwinding assertion, `-Z`.

### Notation on screen
- **Kani is said "Kah-nee".** Code is JetBrains Mono with ligatures off, so `>=`, `!=` and `#![feature(…)]` look as typed. At most about ten lines in a panel.
- **Output** is cut to the check lines named in the beat (`Check N: …`, `- Status: …`, `- Description: "…"`), the totals line (` ** 0 of 56 failed`), the verdict line and, where it matters, `Complete - …`. The tab before `- Status:` is drawn as spaces. Times are rough sizes in a small **time chip** ("a few hundredths of a second", "about 12 s", "still unrolling after 2 minutes"), never to the millisecond.
- **The two `#![feature(…)]` lines** a single file needs for loop contracts are shown once (S5.1) and hidden after that.
- **Mono rules:** 1/2, never ½; ⇒ only in captions, never in code.

### Visual language
- **Ground and type,** as in the rest of the series' look: near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours** (`MCR/OUTLINE.md` §11), with a thin bar in each code line's gutter:
  - the **code under test** (ordinary Rust): blue #6aa9ff;
  - **nondeterministic values** (`kani::any`, `any_where`) and **contracts** (`requires`, `ensures`, loop invariants, quantifiers): lilac #b39dff;
  - **proof harnesses** and Kani's own attributes and calls (`#[kani::proof]`, `kani::assume`, `#[kani::unwind]`, `#[kani::stub]`): teal #5ec4b6.
- **Results:** a check that holds is green #5fd99a with ✓; a failed one red #ff6b6b with ✗; `UNREACHABLE`/`UNDETERMINED` amber #ffbf5e with "?".
- **Assumptions and bounds** (`kani::assume`, `requires` inside its own proof, unwind limits) are gold #ffbf5e.
- **Stubs, `-Z` features and unchecked ground** are orange #e08a5b with a small padlock. Every `-Z` flag on screen is an orange padlocked tag.
- **Every possible input** is a lilac cloud flowing into the code; a counterexample is one red value picked out of it.
- **The theatre** is drawn in the same palette, flat and simple: a dark stage floor, a slate-grey proscenium line, warm-white light. It never becomes a set with people in it.

### Recurring elements
1. **The CBMC machine and its verdict readout.** A slate-grey (#9aa3b5) box labelled CBMC, with a small SAT box inside when the narration says "solver" (S6.4). The harness and what it calls go in; the verdict comes out as the series' stamp with the `VERIFICATION:-` line under it. It never shows its insides.
2. **The revolve.** The countdown loop drawn as a revolving stage seen from above at a slight tilt: each turn of the loop is one turn of the revolve, with the body `x = x - 1` written on its edge. **The stage mark** is the loop invariant: a strip of lilac spike tape on the stage floor at the revolve's edge, with a small lilac pennant on it reading `x >= 1`. The recorded voice calls it "the flag" (F17, F20). First laid in S0.2; used in S5.1–S5.5.
3. **The contract card.** A card clipped to a function's box: `requires` on the top half (*what callers must promise*), `ensures` on the bottom (*what the function promises back*). It is the role's script. First in S2.1; built in S4.2; used through S4.6, in S5.8 and the recap.
4. **The playbill slip.** The small printed insert a theatre slips into a programme when an understudy goes on. Here it carries Kani's real stub line, as printed, at the top of a run: `- Stub: rand :: random -> mock_random`, `- Stub: rand :: random -> always_42`, `- Verified stub: c05_stub_verified::gcd`. The slip's frame and its heading *At this performance* are *illustration*; the line in it is real output. First in S0.2 (title, labelled illustration), then S3.2, S3.3, S4.4.
5. **The countdown ring.** Top-right, empties over 4 s, on the three pause beats only (S3.3, S4.5, S5.5).

### Running examples
- **The countdown loop:** `x: u64 = kani::any_where(|i| *i >= 1)`, `while x > 1 { x = x - 1; }`, `assert!(x == 1)`. Unrolled (S0.1), with its invariant `x >= 1` (S0.2, S5.1–S5.3), with `true` and `x > 1` (S5.4), with the decrement forgotten (S5.5–S5.6).
- **Encrypt, then decrypt:** a `u32` XORed with a key from `rand::random()` and back (S3.2); the key's stub `mock_random`, and the second stub `always_42` (S3.3).
- **`gcd` and `simplify`:** Euclid's algorithm on two `u8`s, its contract, its `proof_for_contract` harness, and a caller `simplify(num, den)` checked three ways (S4.1–S4.6).
- **Other turns and touched memory:** `loop_with_old_and_prev` (from 100 down by 2) (S5.7); the 20-element array loop with `loop_modifies(&i, &a)` and `has_loop` (S5.8).
- **Arrays:** `[10; 10]` under `forall!` (S6.1), `[1, 2, 3, 4, 5]` under `exists!` (S6.2), any `[u8; 8]` assumed sorted (S6.3), a range whose end is any value up to 10 (S6.4).
- **The sum:** any `[u8; 1000]`, every element at most 20, summed under an invariant with `kani::index` (S7.1–S7.2).

### Pause beats (4 s countdown ring each)
1. **S3.3, A stub that says 42.** `always_42<T: From<u8>>() -> T { T::from(42) }` stands in for `rand::random` in a harness that asserts `encryption_key != 0`. A real random `u32` can be 0. What does Kani report? *(SUCCESSFUL: `- Stub: rand :: random -> always_42`, ` ** 0 of 1 failed`, `VERIFICATION:- SUCCESSFUL`. Kani checked the harness against the stub, not `rand`. With `mock_random` back: `Status: FAILURE`, `"assertion failed: encryption_key != 0"`, `VERIFICATION:- FAILED`.)*
2. **S4.5, Forget the assume.** The caller's harness with `#[kani::stub_verified(gcd)]`, but the `kani::assume(num != 0 && den != 0)` line is gone; `gcd`'s contract has been verified. What does Kani report now? *(FAILED, on `gcd`'s `requires`: `Check 13: gcd::{closure#1}.assertion.1`, `Status: FAILURE`, `Description: "min != 0 && max != 0"`, ` ** 1 of 231 failed (8 unreachable)`, `VERIFICATION:- FAILED`. At a call, the `requires` must be shown.)*
3. **S5.5, The loop that never ends.** The countdown with `x = x;` in place of `x = x - 1;`, still under `#[kani::loop_invariant(x >= 1)]`. For any `x > 1` it never ends. What does Kani report? *(SUCCESSFUL: ` ** 0 of 55 failed`, `VERIFICATION:- SUCCESSFUL`, and `Check 16: forgot_the_decrement.assertion.1`, `Status: SUCCESS`, `"assertion failed: x == 1"`. The checks prove that if the loop ends, `x` is 1: partial correctness.)*

---

## S0. Cold open (~1.2 min) *[pp. 96–98]*

**S0.1: Eighteen quintillion turns**
- A loop that counts `x` down to 1, for every `u64` from 1 up, then asserts `x == 1`.
- Kani checks loops by unrolling them, one copy of the body per turn. This loop could run 2⁶⁴ − 1 times; after 90 s Kani has unrolled 5,428 turns and is nowhere near the end.
- Capped at ten turns, Kani answers at once and honestly: the unwinding assertion fails.
  ```rust
  #[kani::proof]
  fn simple_loop() {
      let mut x: u64 = kani::any_where(|i| *i >= 1);

      while x > 1 {
          x = x - 1;
      }

      assert!(x == 1);
  }
  ```
  Plain `kani`: `Unwinding loop … iteration 5428 …` after 90 s (stopped). With `--default-unwind 10`:
  ```
  Check 9: simple_loop.unwind.0
       - Status: FAILURE
       - Description: "unwinding assertion loop 0"
  …
   ** 1 of 9 failed (8 undetermined)
  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F01, 39.5 s; cues s1 11.44 · s2 28.88):*
> Here's a loop that counts down. x is any u-sixty-four from one upward. The loop takes one off until x is one, and afterwards we assert that x is one. {s1} Kani checks loops by unrolling them: one copy of the body for every turn. This x could be eighteen quintillion, so the loop could run eighteen quintillion times. After ninety seconds, Kani has unrolled five thousand turns, and it's nowhere near the end. {s2} Cap the unrolling at ten turns, and Kani answers at once, and honestly: the unwinding assertion fails. Ten turns weren't enough, and Kani won't pretend they were.

*Animation, slide S0-1 · Eighteen quintillion turns*
- The code panel sets in at the left (teal harness lines, blue loop). On "any" (2.88 s) a lilac cloud of numbers *1, 2, 3, … 2⁶⁴ − 1* pours into `x`; on "takes" (6.24 s) the line `x = x - 1;` brightens; on "assert" (9.68 s) the `assert!` line gets its teal bar.
- s1 (11.44 s). **The device: the prompt book being written out.** On "copy" (14.32 s) the loop body lifts off the panel as a script page headed *turn 1* and drops into an open prompt book on the right; pages follow, *turn 2, turn 3, …*, riffling faster and faster, with a page counter on the book's spine. On "quintillion" (18.24 s) a gold ruler rises beside the book, *2⁶⁴ pages*, its top far off the frame.
- On "ninety" (22.88 s) a small clock *90 s* appears under the book; on "thousand" (25.36 s) the counter settles at *5,428*. On "nowhere" (26.96 s) the camera pulls back up the gold ruler: the book's thickness is a hairline at its foot.
- s2 (28.88 s): the riffling stops. On "ten" (29.92 s) the book closes after page 10 with a gold ribbon marked `--default-unwind 10`. On "fails" (35.04 s) the last page, still showing, turns red: the `Check 9` lines and `VERIFICATION:- FAILED` print on it, from the CBMC machine (recurring element 1) at its foot. Nothing moves after that.

**S0.2: One line**
- One lilac line above the loop, `#[kani::loop_invariant(x >= 1)]`, and the flag `-Z loop-contracts`.
- For every `u64`, with no unrolling at all, in a few hundredths of a second: successful.
- That line is a stand-in: smaller than the loop, put in its place, checked on its own. Title: **Stand-Ins** (no series line).
  ```rust
  #[kani::loop_invariant(x >= 1)]
  while x > 1 {
      x = x - 1;
  }
  ```
  `kani simple_loop_with_loop_contracts.rs -Z loop-contracts`:
  ```
  Check 10: simple_loop_with_loop_contracts.loop_invariant_base.1
       - Status: SUCCESS
  …
  Check 14: simple_loop_with_loop_contracts.loop_invariant_step.1
       - Status: SUCCESS
  …
  Check 17: simple_loop_with_loop_contracts.assertion.2
       - Status: SUCCESS
       - Description: "assertion failed: x == 1"
  …
   ** 0 of 56 failed
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F02, 30.8 s; cues s1 7.20 · s2 12.08 · s3 18.88):*
> Now add one line, just above the loop: a loop invariant, saying x is at least one. {s1} Turn on loop contracts with a dash Z flag, and run Kani again. {s2} Successful. For every u-sixty-four, with no unrolling at all, in a few hundredths of a second. {s3} That line is a stand-in: something smaller than the loop, put in its place, and checked on its own. This video is about stand-ins, for functions and for loops, and what each one costs you.

*Animation, slide S0-2 · One line*
- The loop's panel stays; the prompt book is gone. On "line" (0.96 s) a gap opens above `while` and the lilac line types into it.
- **The device: laying the first stage mark.** On "invariant" (3.52 s) the loop beside the panel becomes the revolve (recurring element 2), seen from above, with `x = x - 1` on its edge; on "least" (6.08 s) a strip of lilac spike tape is pressed onto the floor at its edge and its small pennant, `x >= 1`, pops up.
- s1 (7.2 s): on "dash" (8.88 s) the orange padlocked tag `-Z loop-contracts` clicks onto the command line; on "again" (11.04 s) the CBMC machine hums for a blink.
- s2 (12.08 s): green stamp, then the three check lines and ` ** 0 of 56 failed` print beside it. On "unrolling" (15.36 s) the revolve stays still: it does not turn once. On "hundredths" (17.12 s) the time chip: *a few hundredths of a second*.
- s3 (18.88 s): on "stand-in" (19.76 s) a playbill slip (recurring element 4, first appearance, *illustration*) slides in over the corner of the panel: *At this performance, the part of* `while x > 1 { … }` *will be played by* `#[kani::loop_invariant(x >= 1)]`. On "video" (25.20 s) everything else dims and the title sets in the slip's place: **Stand-Ins**; on "functions" (27.28 s) the subtitle *for functions, and for loops*. No series line.

---

## S1. What to carry in (~0.8 min) *(a refresher; no source pages)*

**S1.1: What to carry in**
- **A harness** (`#[kani::proof]`) looks like a test, but Kani checks it for every input at once.
- **Every input:** `kani::any()` and `kani::any_where(|…| …)` give every value; `kani::assume(…)` narrows them. A failing check comes with one input picked out of them all.
- **Loops are unrolled,** up to a bound set with `#[kani::unwind(N)]`; if the loop could still go round after the last copy, the unwinding assertion fails. Kani never quietly stops early.
- **Experimental means `-Z`:** `-Z stubbing`, `-Z function-contracts`, `-Z loop-contracts`, `-Z quantifiers`. Using the attribute without its flag is an error (`error: Using the stub attribute requires activating the unstable \`stubbing\` feature`), except loop invariants: without their flag they are silently ignored.

*Voiceover (recorded, F03, 50.1 s; cues s1 2.88 · s2 8.40 · s3 21.44 · s4 34.80):*
> First, four things to carry in. {s1} A proof harness looks like a test, but Kani checks it for every input at once. {s2} Those inputs come from kani any, or kani any where, with a condition, and kani assume narrows them further. When a check fails, Kani picks one input out of all of them, and shows it to you. {s3} Loops are unrolled, up to a bound you set with the kani unwind attribute. If the loop could still go round after the last copy, the unwinding assertion fails. Kani never quietly stops early. {s4} And everything in this video is experimental, so each feature needs its own dash Z flag. Use the attribute without its flag, and Kani stops with an error. Loop invariants are the exception: without their flag, they're silently ignored.

*Animation, slide S1-1 · What to carry in*
- **The device: a rehearsal call sheet chalked up line by line.** A dark board with four ruled rows; each row is chalked in as it is named, with a small drawing at its right, and the row being read is full brightness while the others sit at 40%.
- s1 (2.88 s), *A harness*: on "test" (4.40 s) a grey `#[test]` line is chalked; on "every" (6.56 s) a teal `#[kani::proof]` line is chalked over it, and a lilac fan opens behind it.
- s2 (8.4 s), *Every input*: on "any" (10.08 s) a lilac cloud chalks itself beside `kani::any()`; on "assume" (13.92 s) a gold line rubs out the edge of the cloud, narrower; on "picks" (17.92 s) one value is circled red and lifted out.
- s3 (21.44 s), *Loops are unrolled*: on "unrolled" (22.04 s) a short row of body copies; on "unwind" (25.00 s) a gold `#[kani::unwind(6)]` closes the row after the sixth; on "unwinding" (29.84 s) a red *unwinding assertion* tag where a seventh would start.
- s4 (34.8 s), *Experimental means `-Z`*: on "dash" (39.20 s) four orange padlocked tags; on "error" (44.32 s) the first error line chalks in red under `-Z stubbing`; on "exception" (46.67 s) the `-Z loop-contracts` tag gets a grey note instead, *ignored without it*. Nothing moves after "ignored" (49.56 s).

---

## S2. Three stand-ins (~0.7 min) *[pp. 84, 94, 96]*

**S2.1: One idea, three stand-ins**
- One idea, used three ways: put something smaller in the code's place, and check the replacement separately.
- **Stub:** a function swapped for one you wrote; Kani doesn't check it, you vouch for it. **Function contract:** a function swapped for its promise, checked once in its own harness, used at every call. **Loop invariant:** a loop swapped for one arbitrary turn, checked by induction, no bound.
- **Quantifiers** (`forall!`, `exists!`): the words that let one line say something about every element.

*Voiceover (recorded, F04, 44.3 s; cues s1 7.92 · s2 14.64 · s3 26.24 · s4 34.48):*
> Here's the whole idea, used three ways: put something smaller in the code's place, and check the replacement separately. {s1} A stub replaces a function with one you wrote. Kani doesn't check the stub. You vouch for it. {s2} A function contract replaces a function with its promise: what it needs, and what it gives back. Kani checks that promise once, in its own harness, then uses it at every call. {s3} A loop invariant replaces a whole loop with one arbitrary turn of it. Kani checks it by induction, so there's no bound at all. {s4} And quantifiers, for all and exists, are the words that let one line say something about every element. Three stand-ins, and the words to describe them.

*Animation, slide S2-1 · One idea, three stand-ins*
- **The device: the cast board.** Three name placards on stands along a stage edge, each reading the original's name in blue: `rand::random`, `gcd`, `while x > 1 { … }`. On "smaller" (3.68 s) a caption across the top: *put something smaller in its place*; on "separately" (6.72 s) a second line: *and check it separately*.
- s1 (7.92 s): on "wrote" (10.32 s) placard 1 turns on a vertical hinge (CSS 3D) to show its back, `mock_random` in orange; on "vouch" (13.36 s) a small orange padlock hangs from it, *you vouch for it*.
- s2 (14.64 s): on "promise" (17.36 s) placard 2 turns to show the contract card (recurring element 3, first appearance); its top half lights on "needs" (18.68 s), its bottom half on "back" (19.76 s); on "once" (21.92 s) a teal tick, *checked once*; on "every" (24.96 s) three faint copies of the card drop onto three call sites below the stage.
- s3 (26.24 s): on "whole" (28.00 s) placard 3 turns to show one turn of the loop, a single arrow round once; on "induction" (31.84 s) a teal tick, *checked by induction*; on "bound" (33.20 s) a gold *unwind* label under it is struck through.
- s4 (34.48 s): on "quantifiers" (34.64 s) a smaller fourth placard rises in front, `forall!` · `exists!`; on "element" (40.64 s) a row of small slots under it is underlined end to end. All four placards then hold still.

---

## S3. Stubs (~3.6 min) *[pp. 84–93]*

**S3.1: Why stub**
- Three reasons to swap a function out: Kani can't model it at all (inline assembly); Kani can model it, but slowly (deserialization code with a branch for every format); or it has been checked somewhere else.
- In each case you write a simpler function and tell Kani to use it instead: a stub, or a mock. One function swapped for another, for one harness, while Kani checks it.

*Voiceover (recorded, F05, 32.4 s; cues s1 4.24 · s2 8.16 · s3 16.24 · s4 20.88):*
> Why would you swap a function out? There are three reasons. {s1} Kani can't model it at all: inline assembly, say. {s2} Kani can model it, but slowly: deserialization code, say, with a long tail of branches for every format it accepts. {s3} Or it's already been checked somewhere else, and you'd rather not pay for it again. {s4} In each case, you write a simpler function, and tell Kani to use it instead. That's a stub, or a mock: one function swapped for another, for one harness, while Kani checks it.

*Animation, slide S3-1 · Why stub*
- Three blue function boxes stand on a stage floor, side by side.
- s1 (4.24 s): box 1 fills with an `asm!("…")` block (*for example*); on "assembly" (6.96 s) a grey "?" settles on it, *Kani can't model it*.
- s2 (8.16 s): on "deserialization" (10.80 s) box 2 grows a long tail of `match` arms down the screen; on "every" (14.40 s) a slow clock beside it starts to tick, *slowly*.
- s3 (16.24 s): on "checked" (17.44 s) box 3 carries a green tick from a small *checked elsewhere* tag; on "again" (19.92 s) a second, ghosted tick tries to stack on it and fades.
- s4 (20.88 s). **The device: the stage lift.** On "simpler" (22.36 s) a trap opens in the floor under each box; on "instead" (24.64 s) the three originals sink through their traps and three smaller orange boxes, each with a padlock, rise on the same lifts into exactly their places. On "harness" (30.36 s) a teal frame draws round the middle box only, *for one harness*.

**S3.2: Stubbing rand**
- The harness XORs a `u32` with a key from `rand::random()`, XORs it back, and checks it got the data back.
- Without a stub, Kani can't get through `rand`'s code: `error: internal compiler error: Kani unexpectedly panicked …`.
- With `mock_random` (it returns `kani::any()`) and `#[kani::stub(rand::random, mock_random)]`, run with `-Z stubbing`: the stub line prints first, then one check, SUCCESS.
- A fair swap: a random key can be any `u32`, and so can `kani::any()`.
  ```rust
  use rand::random;

  #[cfg(kani)]
  fn mock_random<T: kani::Arbitrary>() -> T {
      kani::any()
  }

  #[cfg(kani)]
  #[kani::proof]
  #[kani::stub(rand::random, mock_random)]
  fn encrypt_then_decrypt_is_identity() {
      let data: u32 = kani::any();
      let encryption_key: u32 = rand::random();
      let encrypted_data = data ^ encryption_key;
      let decrypted_data = encrypted_data ^ encryption_key;
      assert_eq!(data, decrypted_data);
  }
  ```
  `cargo kani -Z stubbing --harness encrypt_then_decrypt_is_identity`:
  ```
  Checking harness encrypt_then_decrypt_is_identity...
    - Stub: rand :: random -> mock_random
  …
  Check 1: encrypt_then_decrypt_is_identity.assertion.1
       - Status: SUCCESS
       - Description: "assertion failed: data == decrypted_data"
  …
   ** 0 of 1 failed
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F06, 49.0 s; cues s1 11.36 · s2 20.16 · s3 31.44 · s4 40.00):*
> Here's a harness that encrypts some data by ex-or-ing it with a random key, decrypts it the same way, and checks it gets the data back. The key comes from rand's random function. {s1} Run Kani on it, and it doesn't get as far as checking. Kani can't get through rand's code, and the build stops with an internal compiler error. {s2} So stub it. Write mock random, which just returns kani any. Then add the kani stub attribute: in this harness, replace rand's random with mock random. {s3} Run it with dash Z stubbing. Before anything else, Kani tells you which stubs it used. Then one check, and it holds. {s4} Is the swap fair? A random key can be any u-thirty-two, and so can kani any. So nothing the real function could return has been left out.

*Animation, slide S3-2 · Stubbing rand*
- The harness without its stub lines on the left (teal and blue). **The device: the XOR as bits that flip and flip back.** On "ex-or-ing" (2.40 s) two 32-cell bit rows appear under the panel, `data` (blue) and `key` (lilac); every `data` bit under a 1 in `key` flips. On "decrypts" (4.76 s) the same bits flip back; on "back" (7.52 s) the row matches the original, a thin ✓. On "rand's" (9.36 s) the call `rand::random()` is outlined.
- s1 (11.36 s): the CBMC machine draws in. On "through" (15.72 s) a thread runs from the outlined call down into a dense, tangled block labelled `rand` and knots there; on "internal" (18.40 s) a red line under the machine: `error: internal compiler error: Kani unexpectedly panicked …`. No stamp: nothing was checked.
- s2 (20.16 s): on "mock" (21.76 s) `mock_random` types in above the harness, orange, with a padlock; on "attribute" (26.56 s) the line `#[kani::stub(rand::random, mock_random)]` types in; on "replace" (28.48 s) the thread into the tangle is cut and rejoined to `mock_random`.
- s3 (31.44 s): on "stubbing" (32.72 s) the padlocked tag `-Z stubbing` joins the command. On "Before" (33.76 s) the playbill slip (recurring element 4) prints first, holding `- Stub: rand :: random -> mock_random` exactly as printed; on "check" (38.16 s) `Check 1 … SUCCESS` and the green stamp follow under it.
- s4 (40.00 s): on "fair" (40.64 s) two lilac clouds side by side, labelled `rand::random::<u32>()` and `kani::any::<u32>()`; on "so" (44.40 s) the second slides over the first and covers it exactly, edge to edge. On "nothing" (46.08 s) caption: *nothing the real function could return is left out*.

**S3.3: Pause: a stub that says 42**
- A second stub, `always_42`, returns 42 every time. The harness uses it for `rand::random` and asserts the key is never 0. A real random `u32` can be 0: what does Kani report?
- **Successful.** Correct, for what Kani was asked: it checked the harness against the stub, not against `rand`, and printed the stub it used at the top.
- Swap `mock_random` back in: Kani picks out 0, and the assertion fails. A stub must be able to return anything the real function could; Kani trusts it completely.
  ```rust
  fn always_42<T: From<u8>>() -> T {
      T::from(42)
  }

  #[kani::proof]
  #[kani::stub(rand::random, always_42)]
  fn key_is_never_zero() {
      let encryption_key: u32 = rand::random();
      assert!(encryption_key != 0);
  }
  ```
  With `always_42`: `- Stub: rand :: random -> always_42`, `Check 1: key_is_never_zero.assertion.1`, `Status: SUCCESS`, ` ** 0 of 1 failed`, `VERIFICATION:- SUCCESSFUL`. With `mock_random`: `Status: FAILURE`, `Description: "assertion failed: encryption_key != 0"`, `VERIFICATION:- FAILED`.

*Voiceover (recorded, F07, 53.7 s; cues s1 23.41 · s2 23.41 · s3 24.69 · s4 38.93; pause 19.41–23.41):*
> Now a second stub. always 42 ignores everything, and returns forty-two, every time. This harness uses it in place of rand's random, and asserts that the key is never zero. A real random u-thirty-two can certainly be zero. So what does Kani report? {s1} <gap 4> {s2} Successful. {s3} And that's correct, for what Kani was asked. It checked your harness against the stub, not against rand, and it printed the stub it used, right at the top. The stub said forty-two, so the key is never zero. {s4} Swap mock random back in, and every u-thirty-two is possible again. Kani picks out zero, and the assertion fails. So a stub must be able to return anything the real function could. Kani trusts it completely.

*Animation, slide S3-3 · Pause: a stub that says 42* (pause beat 1)
- The stage is dim, house lights down. On "always" (1.64 s) the `always_42` panel sets in, orange; on "forty-two" (5.36 s) `T::from(42)` brightens. On "harness" (7.96 s) the harness panel sets in beside it, with `rand::random()` shown in blue as if it were the real call; on "asserts" (11.04 s) the `assert!` line lights.
- On "certainly" (15.92 s) a caption: *a real random `u32` can be 0*. On "report?" (19.20 s) the question: *What does Kani report?*
- 19.41–23.41 s, the `<gap 4>`: the countdown ring (recurring element 5) empties in the top-right corner. Nothing else moves.
- s2 (23.41 s): the CBMC machine, green stamp, `VERIFICATION:- SUCCESSFUL`.
- s3 (24.69 s). **`brightness`, the video's only one: the house lights come up.** On "stub" (29.49 s) the brightness of the whole stage ramps up over about 2 s, from dim to full, and what the harness took for `rand::random` stands revealed as a flat painted *42*, propped on the stage. On "printed" (31.97 s) the playbill slip at the top glows: `- Stub: rand :: random -> always_42`. The lights settle by "top" (34.25 s); on "never" (37.57 s) the green stamp gains a thin orange outline, *checked against the stub*.
- s4 (38.93 s): on "Swap" (38.93 s) the flat slides off and `mock_random` slides on; on "every" (41.01 s) the lilac cloud pours in; on "picks" (44.05 s) one red `0` is lifted out of it; on "fails" (46.57 s) red stamp, `assertion failed: encryption_key != 0`, `VERIFICATION:- FAILED`. On "trusts" (52.05 s) caption: *a stub must be able to return anything the real function could*.

**S3.4: Stubs that don't fit**
- A stub must fit what it replaces: the same number of parameters, the same parameter types, the same return type, the same number of generic parameters (names may differ). Trait bounds may differ as long as every call meets the stub's: `mock_random` needs `T: kani::Arbitrary`, and `u32` is.
- Three real errors, all at compile time, before anything is checked:
  ```
  error: failed to resolve `no_such_stub`: unable to find `no_such_stub` inside module `s05_missing`
  error: duplicate stub mapping: original mapped to one and two
  error: Cannot stub `original` by `wrong`.
          - Expected type `u32` for parameter 1, but found `u64`
  ```

*Voiceover (recorded, F08, 43.2 s; cues s1 3.04 · s2 21.20 · s3 24.96 · s4 29.36):*
> A stub has to fit the function it replaces: {s1} the same number of parameters, the same parameter types, the same return type, and the same number of generic parameters, though their names may differ. Trait bounds may differ too, as long as every call can meet the stub's. mock random needs T to be arbitrary, and u-thirty-two is. {s2} Name a stub that doesn't exist, and Kani can't resolve it. {s3} Map one function to two stubs on the same harness, and that's a duplicate. {s4} Take a u-sixty-four where the original takes a u-thirty-two, and Kani tells you exactly which parameter is wrong. These are all compile errors. Kani refuses a stub that doesn't fit, before it checks anything.

*Animation, slide S3-4 · Stubs that don't fit*
- An empty scenery frame stands on the stage, labelled with the original's signature in blue, `fn original(x: u32) -> u32` (*for example*); its four corners are four small brackets, one per rule. A painted flat lies flat on the floor in front of it, orange, labelled with the stub's signature.
- s1 (3.04 s). **`cornerPin`, the video's only one: the flat pinned to the frame corner by corner.** The flat's four corners are driven by `cornerPin`: on "parameters" (4.08 s) its top-left corner lifts and pins to the frame's, *same number of parameters*; on "types" (5.52 s) top-right, *same parameter types*; on "return" (6.64 s) bottom-right, *same return type*; on "generic" (8.72 s) bottom-left, *same number of generic parameters*. With each pin the flat's perspective straightens, until on "differ" (11.00 s) it hangs square in the frame; the effect ends there.
- On "Trait" (12.04 s) a lilac bound tag `T: kani::Arbitrary` hangs on the flat; on "u-thirty-two" (19.36 s) a `u32` chip from the call site touches it and it ticks.
- s2 (21.2 s): on "exist" (22.24 s) a second flat with no frame to go to, labelled `no_such_stub`, wavers in the wings and the first error line prints in red. s3 (24.96 s): on "duplicate" (28.60 s) two flats, `one` and `two`, slide at the same frame and jam in its opening; the second error line prints.
- s4 (29.36 s): on "u-sixty-four" (29.76 s) a flat for `wrong(x: u64)` pins three corners, and its fourth stops short of the frame with a red gap; on "exactly" (34.24 s) the third error prints, its `Expected type` line under the gap. On "compile" (37.52 s) the three red lines group under a grey header *compile errors*; on "before" (41.68 s) the CBMC machine at the edge stays dark.

**S3.5: What else can be stubbed**
- **`extern "C"` functions** (no Rust body: a system call, a C library function) can be stubbed with a Rust one: `- Stub: my_c_function -> my_c_function_stub`.
- **Trait methods,** named by their full path, even when the call goes through `dyn`: `#[kani::stub(<MyType as MyTrait>::method, stub_method)]`, printed `- Stub: < MyType as MyTrait > :: method -> stub_method`.
- **Stub sets** name a group of stubs for many harnesses: `kani::stub_set!(io_stubs, stub(std::fs::read, mock_read), stub(std::fs::write, mock_write));` with `#[kani::use_stub_set(io_stubs)]`, where `mock_read<P: AsRef<Path>>` and `mock_write<P: AsRef<Path>, C: AsRef<[u8]>>` match the generic originals (the corrected version, Appendix A.6).
- Only functions and methods, not types or macros. Stubbing a private method works, but is brittle: it breaks when the code changes.

*Voiceover (recorded, F09, 36.9 s; cues s1 2.40 · s2 10.00 · s3 19.28 · s4 27.28):*
> A few more things can be stubbed. {s1} Functions with no Rust body at all: an extern C function, like a system call, can be stubbed with a Rust one. {s2} Trait methods, named by their full path: this type, as this trait, then the method. That works even when the call goes through dine. {s3} And when many harnesses need the same stubs, a stub set gives the group a name, and each harness uses it with one attribute. {s4} Only functions and methods can be stubbed, though, not types or macros. And while you can stub a private method, it's brittle. It breaks when the code changes.

*Animation, slide S3-5 · What else can be stubbed*
- **The device: the prop table.** A backstage table with taped outlines on it, one per prop, each outline labelled with what goes there.
- s1 (2.4 s): on "body" (3.76 s) a dashed outline labelled `extern "C" fn my_c_function(input: u32) -> u32` lies empty: nothing Rust can see; on "system" (6.96 s) a small grey caption *a system call, a C library*; on "Rust" (8.88 s) an orange `my_c_function_stub` drops into the outline and fits, and its real stub line prints under the table.
- s2 (10 s): on "full" (11.92 s) a label builds segment by segment as said: `<MyType` on "type" (13.36 s), `as MyTrait>` on "trait" (14.48 s), `::method` on "method" (15.44 s); on "dine" (18.32 s) a second path, `dyn MyTrait`, arrives at the same outline from the other side.
- s3 (19.28 s): on "set" (22.48 s) a prop crate stencilled `io_stubs` takes `mock_read` and `mock_write` off the table; on "attribute" (26.00 s) two harness cards each get `#[kani::use_stub_set(io_stubs)]`, and the crate's shadow falls on both.
- s4 (27.28 s): on "types" (30.28 s) a large `struct` set piece is offered to the table and slides off its edge, then a `macro_rules!` one on "macros" (30.64 s); on "private" (32.92 s) one prop hangs by a thin thread to a closed box; on "breaks" (35.20 s) the box changes shape and the thread snaps.

---

## S4. Function contracts (~4.2 min) *[pp. 94–95, 88]*

**S4.1: Every caller pays**
- `gcd` finds the greatest common divisor of two bytes by Euclid's algorithm, calling itself on smaller pairs; `simplify(num, den)` divides both by their `gcd`.
- For bytes the worst case is two neighbouring Fibonacci numbers: `gcd(233, 144)` goes eleven calls deep, and Kani has to unroll every one, for every pair.
- Checking `simplify` for every nonzero pair: with no bound, still unrolling after 2 minutes; with `#[kani::unwind(14)]`, about 4 s (` ** 0 of 242 failed (5 unreachable)`, SUCCESSFUL). Every caller pays that again.
  ```rust
  fn gcd(mut max: u8, mut min: u8) -> u8 {
      if min > max {
          std::mem::swap(&mut max, &mut min);
      }

      let rest = max % min;
      if rest == 0 { min } else { gcd(min, rest) }
  }

  fn simplify(num: u8, den: u8) -> (u8, u8) {
      let g = gcd(num, den);
      (num / g, den / g)
  }
  ```

*Voiceover (recorded, F10, 42.6 s; cues s1 13.28 · s2 26.88 · s3 35.04):*
> G-C-D finds the greatest common divisor of two bytes, by Euclid's algorithm, calling itself on smaller and smaller pairs. simplify divides a fraction's top and bottom by their G-C-D. {s1} For bytes, the worst case is two neighbouring Fibonacci numbers: G-C-D of two thirty-three and a hundred and forty-four goes eleven calls deep. Kani has to unroll every one of them, for every pair. {s2} So check simplify for every nonzero pair, with no bound, and after two minutes, Kani is still unrolling the recursion. {s3} Bound it at fourteen, and it takes about four seconds. And every caller of G-C-D pays that again, every time.

*Animation, slide S4-1 · Every caller pays*
- `gcd` and `simplify` set in, blue. On "smaller" (6.64 s) the recursive call `gcd(min, rest)` brightens. On "fraction's" (10.28 s) a small worked line under `simplify`: *12/18 ⇒ 2/3* (*for example*).
- s1 (13.28 s). **The device: a play within a play.** On "Fibonacci" (15.84 s) a proscenium arch frames the call `gcd(233, 144)`; on "eleven" (21.04 s) arches open one inside another, receding into depth, each framing the next call: `gcd(144, 89)`, `gcd(89, 55)`, `gcd(55, 34)`, `gcd(34, 21)`, `gcd(21, 13)`, `gcd(13, 8)`, `gcd(8, 5)`, `gcd(5, 3)`, `gcd(3, 2)`, `gcd(2, 1)`, eleven deep, the innermost answering `1`. On "pair" (25.84 s) faint copies of the whole tunnel stack up behind it, one per pair.
- s2 (26.88 s): three empty time bars appear under the code, for the caller's harness. On "bound" (30.16 s) the first starts to grow, grey and open-ended; on "minutes" (31.60 s) its label: *no bound: still unrolling after 2 minutes*.
- s3 (35.04 s): on "fourteen" (35.64 s) the second bar fills gold to a mark, `#[kani::unwind(14)]`; on "seconds" (37.44 s) *about 4 s*. On "caller" (39.04 s) two more callers appear at the edge, each with its own small tunnel; the third time bar stays empty.

**S4.2: The contract**
- A function contract says what `gcd` guarantees, so its callers don't have to look inside. Two attributes: `requires` (both inputs nonzero) and `ensures` (the result is nonzero and divides both). The `ensures` is a closure that gets the result.
- Read it as a card: the top half is what callers must promise, the bottom half what `gcd` promises back. `#[kani::recursion]` is needed because `gcd` calls itself.
- Inside `gcd`'s own check, the `requires` narrows the inputs like `assume`: Kani never tries a zero, so `max % min` can't divide by zero.
  ```rust
  #[kani::requires(min != 0 && max != 0)]
  #[kani::ensures(|result| *result != 0 && max % *result == 0 && min % *result == 0)]
  #[kani::recursion]
  fn gcd(mut max: u8, mut min: u8) -> u8 { … }
  ```

*Voiceover (recorded, F11, 47.4 s; cues s1 6.48 · s2 22.08 · s3 29.60 · s4 37.36):*
> A function contract says what G-C-D guarantees, so its callers don't have to look inside. {s1} It's two attributes. Requires: min and max are both nonzero. Ensures: the result is nonzero, and it divides both inputs. The ensures is a closure. It gets the result, and checks it against the inputs. {s2} Read it as a card. The top half is what callers must promise. The bottom half is what G-C-D promises back. {s3} One more attribute. G-C-D calls itself, and a recursive function with a contract needs the kani recursion attribute. {s4} Inside G-C-D's own check, the requires narrows the inputs, just like assume. Kani never tries a zero, so max mod min can't divide by zero.

*Animation, slide S4-2 · The contract*
- `gcd`'s body, blue, dims to 60%. On "inside" (5.44 s) a thin border closes round the body: callers will not see past it.
- s1 (6.48 s): on "Requires" (8.24 s) the lilac `requires` line types in above the function; on "Ensures" (12.16 s) the `ensures` line. **The device: the result handed to the closure.** On "closure" (18.08 s) the closure's bars `|result|` open like a pair of hands; on "result" (19.68 s) a lilac chip leaves the function's return arrow and settles between the bars; on "inputs" (21.04 s) two thin lines run from the chip to `max` and `min`.
- s2 (22.08 s): on "card" (22.64 s) the two lines lift off the code and fold into the contract card (recurring element 3), clipped to `gcd`'s box; on "top" (23.72 s) its top half lights, *what callers must promise*; on "bottom" (26.16 s) the bottom half, *what `gcd` promises back*.
- s3 (29.6 s): on "itself" (32.16 s) an arrow curls from the recursive call back to `gcd`'s name; on "recursion" (35.84 s) the teal tag `#[kani::recursion]` clips on, *needed because `gcd` calls itself*.
- s4 (37.36 s): on "narrows" (40.32 s) two lilac clouds `max` and `min` flow toward the body and the `requires` half of the card lights gold; on "assume" (41.92 s) a gold note on it, *inside `gcd`'s own check: like `assume`*; on "zero" (44.08 s) the 0 in each cloud falls away; on "divide" (46.32 s) `max % min` gets a small ✓.

**S4.3: Checking the contract**
- A harness with `#[kani::proof_for_contract(gcd)]`: two arbitrary bytes and one call. The contract does the talking.
- Kani assumes the `requires`, runs the body for every other pair, and checks the `ensures` on every result: ` ** 0 of 346 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`, about 12 s.
- Delete the `requires` line: a zero gets through to `max % min`, `Status: FAILURE`, `"attempt to calculate the remainder with a divisor of zero"`. Put it back: green again. The body has been checked against the card, for every pair, once.
  ```rust
  #[kani::proof_for_contract(gcd)]
  fn check_gcd() {
      let max: u8 = kani::any();
      let min: u8 = kani::any();
      gcd(max, min);
  }
  ```

*Voiceover (recorded, F12, 40.9 s; cues s1 13.36 · s2 27.12 · s3 34.56):*
> To check the contract, write a harness with the kani proof for contract attribute, naming G-C-D. The harness is short: two arbitrary bytes, and one call. The contract does the talking. {s1} Kani assumes the requires, so a zero never gets in. It runs the body for every other pair, and checks the ensures on every result. Three hundred and forty-six checks, none failed, in about twelve seconds. {s2} Delete the requires line, and a zero gets through to max mod min. Kani reports a remainder with a divisor of zero. {s3} Put it back, and it's green again. The body has been checked against the card, for every pair, once.

*Animation, slide S4-3 · Checking the contract*
- On "proof" (2.88 s) the teal `#[kani::proof_for_contract(gcd)]` line types in; on "arbitrary" (8.96 s) the two lilac `kani::any()` lines; on "call" (10.56 s) `gcd(max, min);`. On "talking" (12.48 s) the contract card beside the harness glows once.
- s1 (13.36 s). **The device: a seating chart of every pair.** A house plan of seats, 16 rows by 16, labelled *max* down the side and *min* along the front (*256 × 256 pairs, drawn 16 × 16*). On "assumes" (13.80 s) a gold velvet rope closes off row 0 and seat column 0. On "every" (18.40 s) the seats light in a sweep from the stage outward, each a small green dot; on "ensures" (20.08 s) the dots tick. On "Three" (22.08 s) ` ** 0 of 346 failed (5 unreachable)` and the green stamp print under the chart; on "twelve" (25.68 s) the time chip *about 12 s*.
- s2 (27.12 s): on "Delete" (27.12 s) the `requires` half of the card is struck through; on "zero" (28.88 s) the rope drops; on "max" (29.92 s) one seat in column 0 lights red; on "remainder" (32.16 s) the failure lines print: `Status: FAILURE`, `"attempt to calculate the remainder with a divisor of zero"`, and the stamp turns red.
- s3 (34.56 s): on "back" (34.88 s) the rope rises back into place and the red seat goes dark; on "green" (35.76 s) the stamp turns green. On "once" (40.16 s) caption: *the body, checked against the card, for every pair, once*.

**S4.4: The swap: stub_verified**
- The caller's harness: two nonzero bytes, simplify them, check neither result is zero. Every call to `gcd` in it would be unrolled.
- Add `#[kani::stub_verified(gcd)]`, and run with `-Z function-contracts -Z stubbing`. Every call to `gcd` is replaced by its contract; Kani prints `- Verified stub: c05_stub_verified::gcd` at the top, then ` ** 0 of 231 failed (8 unreachable)`, `VERIFICATION:- SUCCESSFUL`.
- About a tenth of a second, where unrolling took four or never finished. A stub you vouch for is a promise; a verified stub is a promise with a receipt: the `proof_for_contract` harness, which has to exist.
  ```rust
  #[kani::proof]
  #[kani::stub_verified(gcd)]
  fn check_simplify() {
      let num: u8 = kani::any();
      let den: u8 = kani::any();
      kani::assume(num != 0 && den != 0);
      let (n, d) = simplify(num, den);
      assert!(n != 0 && d != 0);
  }
  ```

*Voiceover (recorded, F13, 43.4 s; cues s1 10.40 · s2 20.64 · s3 29.12):*
> Here's the caller's harness: two nonzero bytes, simplify them, and check that neither result is zero. Every call to G-C-D in it would be unrolled. {s1} Add the kani stub verified attribute, naming G-C-D. Run it with two flags: dash Z function-contracts, and dash Z stubbing as well. {s2} Now every call to G-C-D is replaced by its contract. Kani prints the verified stub at the top, then: successful. {s3} In about a tenth of a second, where unrolling took four, or never finished. A stub you vouch for is a promise. A verified stub is a promise with a receipt: the proof for contract harness, which has to exist for this to work.

*Animation, slide S4-4 · The swap: stub_verified*
- The caller's harness types in, teal and lilac, without its attribute. On "simplify" (3.68 s) the call brightens; on "unrolled" (9.28 s) behind the `gcd` call inside `simplify` the tunnel of arches stands again (callback to S4-1).
- s1 (10.4 s): on "stub" (11.28 s) the `#[kani::stub_verified(gcd)]` line types in; on "function-contracts" (16.88 s) and "stubbing" (19.20 s) the two orange padlocked tags click onto the command, one each.
- s2 (20.64 s). **The device: the tunnel folding flat like a pop-up book closing.** On "replaced" (22.72 s) the arches fold forward one onto the next, innermost first, until the whole tunnel is a single flat page, and that page is the contract card (recurring element 3). On "prints" (25.12 s) the playbill slip (recurring element 4) prints `- Verified stub: c05_stub_verified::gcd`; on "successful" (28.00 s) the totals line and the green stamp.
- s3 (29.12 s): the three time bars from S4-1 return small at the foot; on "tenth" (29.68 s) the third fills, barely a sliver, *about 0.1 s*; on "four" (32.00 s) the gold *about 4 s* bar beside it brightens for comparison. On "receipt" (38.80 s) a torn ticket stub, printed `proof_for_contract: check_gcd`, is clipped to the card's corner; on "exist" (41.92 s) a caption: *it must exist*.

**S4.5: Pause: forget the assume**
- The same caller, but the harness forgets to rule out zero: the `kani::assume` line is gone. `gcd`'s contract has been verified. What does Kani report now?
- **Failed,** and the failing check's description is the `requires` itself.
- At a call the contract turns round: the `ensures` is something the caller may assume, the `requires` something the caller must show; with a zero possible, it can't. Inside `gcd`'s proof the `requires` was assumed; at every call it is checked. That is the price of the stand-in, and what makes it sound.
  ```rust
  #[kani::proof]
  #[kani::stub_verified(gcd)]
  fn check_simplify_no_assume() {
      let num: u8 = kani::any();
      let den: u8 = kani::any();
      let (n, d) = simplify(num, den);
      assert!(n != 0 && d != 0);
  }
  ```
  ```
  Check 13: gcd::{closure#1}.assertion.1
       - Status: FAILURE
       - Description: "min != 0 && max != 0"
  …
   ** 1 of 231 failed (8 unreachable)
  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F14, 45.0 s; cues s1 15.73 · s2 15.73 · s3 23.97; pause 11.73–15.73):*
> Same caller, but this time the harness forgets to rule out zero: the assume line is gone. G-C-D's contract has been verified. So what does Kani report now? {s1} <gap 4> {s2} Failed. And the failing check's description is the requires itself: min is nonzero, and max is nonzero. {s3} At a call, the contract turns round. The ensures is something the caller may assume. The requires is something the caller must show, and with a zero possible, it can't. Inside G-C-D's own proof, the requires was assumed. At every call, it's checked. That's the price of the stand-in, and it's what makes it sound.

*Animation, slide S4-5 · Pause: forget the assume* (pause beat 2)
- The harness from S4-4 on the left, the contract card with its ticket stub on the right. On "assume" (4.72 s) the `kani::assume(…)` line is struck through and slides out; on "verified" (8.48 s) the ticket stub glints. On "now?" (11.12 s) the question: *What does Kani report now?*
- 11.73–15.73 s, the `<gap 4>`: the countdown ring empties in the top-right corner. Nothing else moves.
- s2 (15.73 s): on "Failed" (15.73 s) red stamp, `VERIFICATION:- FAILED`; on "description" (17.73 s) the three `Check 13` lines print; on "requires" (19.01 s) the description `"min != 0 && max != 0"` and the card's top half light together, joined by a thin red line.
- s3 (23.97 s): on "turns" (25.53 s) the card swings round on its clip to face the caller. On "assume" (28.77 s) its bottom half reads *may assume*; on "show" (32.33 s) its top half reads *must show*, and a red `0` from the caller's lilac cloud bumps against it.
- **`colorCorrection`, the video's only one: one card under two gels.** On "Inside" (35.33 s) the scene moves into `gcd`'s own proof and is graded warm (temperature toward amber, about 1 s), the card's top half gold: *assumed here*. On "every" (39.65 s) it cuts back to the call site and the grade swings cold (temperature toward blue): the same top half, now *checked here*. The grade returns to neutral by "sound" (44.37 s).

**S4.6: Two kinds of stand-in**
- `#[kani::stub(f, g)]` swaps in a function you wrote. Nothing checks it: you vouch for it.
- `#[kani::stub_verified(f)]` swaps in a contract that has its own harness. Kani has checked it, once, for every input its `requires` allows.
- When something fails, the report says where to look: a `requires` that fails at a call is a bug in the caller; an `ensures` that fails in the contract harness is a bug in the function.

*Voiceover (recorded, F15, 30.5 s; cues s1 3.28 · s2 9.60 · s3 18.40):*
> So there are two kinds of stand-in for a function. {s1} The kani stub attribute swaps in a function you wrote. Nothing checks it, so you vouch for it. {s2} The stub verified attribute swaps in a contract that has its own harness. Kani has checked it, once, for every input it allows. {s3} And when something fails, the report tells you where to look. A requires that fails at a call is a bug in the caller. An ensures that fails in the contract harness is a bug in the function.

*Animation, slide S4-6 · Two kinds of stand-in*
- Two dressing-room doors side by side, each with a name plate.
- s1 (3.28 s): on "stub" (3.92 s) the left door's plate reads `#[kani::stub(f, g)]`; on "Nothing" (6.88 s) the empty space for a tick on the plate stays empty; on "vouch" (8.32 s) an orange padlock hangs on the handle, *you vouch for it*.
- s2 (9.6 s): on "verified" (10.16 s) the right door's plate reads `#[kani::stub_verified(f)]`; on "own" (13.20 s) the ticket stub from S4-4 is tucked into the plate's frame (callback); on "checked" (15.04 s) a teal tick, *checked once, for every input it allows*.
- s3 (18.4 s). **The device: the footlights as the line between caller and function.** The doors slide back; a row of footlights draws across the middle of the frame, the caller's harness out in the house below it, the function and its card up on the stage above. On "caller" (25.20 s) a red `requires` marker lights on the house side, *bug in the caller*; on "function" (29.68 s) a red `ensures` marker lights on the stage side, *bug in the function*.

---

## S5. Loop invariants (~5.6 min) *[pp. 96–112]*

**S5.1: Putting an invariant on**
- `#[kani::loop_invariant(x >= 1)]` goes directly on the `while`; inside is a condition over the loop's variables.
- An invariant is a fact that's true every time the loop is about to go round. It works on `while`, `loop` and `for`; several invariants on one loop must all hold.
- On a single file, Rust needs two feature lines first; without them the compiler stops (`error[E0658]: attributes on expressions are experimental`). And Kani needs `-Z loop-contracts`: without it there is no error at all, the invariant is ignored, and the loop is unrolled forever.
  ```rust
  #![feature(stmt_expr_attributes)]
  #![feature(proc_macro_hygiene)]

  #[kani::proof]
  fn simple_loop_with_loop_contracts() {
      let mut x: u64 = kani::any_where(|i| *i >= 1);

      #[kani::loop_invariant(x >= 1)]
      while x > 1 {
          x = x - 1;
      }

      assert!(x == 1);
  }
  ```

*Voiceover (recorded, F16, 42.2 s; cues s1 12.00 · s2 23.52 · s3 32.00):*
> Here's the countdown loop again. The kani loop invariant attribute goes directly on the while. Inside it is a condition over the loop's variables: here, x is at least one. {s1} An invariant is a fact that's true every time the loop is about to go round. It works on while loops, on loop, and on for loops. If you give several, they all have to hold. {s2} On a single file, Rust needs two feature lines at the top before it accepts an attribute on a loop. Leave them out, and the compiler stops. {s3} And Kani needs dash Z loop-contracts. Leave that flag out, and there's no error at all. Kani ignores the invariant, and goes back to unrolling, forever.

*Animation, slide S5-1 · Putting an invariant on*
- The countdown panel at the left; the revolve (recurring element 2) at the right, its tape mark not yet laid.
- **The device: spike tape run along the line it marks.** On "directly" (4.60 s) the attribute slides down onto the `while` line, and a strip of lilac tape unrolls from it along the floor to the revolve's edge; on "condition" (7.20 s) the tape's label reads `cond`; on "one" (11.20 s) it reads `x >= 1` and the pennant pops up.
- s1 (12 s): on "round" (15.76 s) the revolve makes one slow turn and its edge passes the mark, which glows as it passes. On "while" (17.28 s), "loop" (18.40 s) and "for" (19.44 s) three keyword chips set on the tape in turn. On "several" (21.12 s) two more strips of tape are laid over the first, each with its own small label, and a lilac `&&` joins them.
- s2 (23.52 s): on "feature" (25.76 s) the two grey `#![feature(…)]` lines slide in at the top of the panel, *needed on a single file*; on "compiler" (30.48 s) a ghost copy without them shows the red `error[E0658]: attributes on expressions are experimental`, then fades.
- s3 (32 s): on "loop-contracts" (33.68 s) the orange padlocked tag joins the command; on "out" (35.84 s) it is lifted away again; on "ignores" (38.40 s) the tape mark goes grey and its pennant droops; on "unrolling" (40.40 s) the revolve starts to spin, a turn counter beside it climbing, and keeps spinning to the end of the scene.

**S5.2: How Kani uses it**
- Kani rewrites the loop into code with no loop in it, in three beats.
- **Base case:** before the first turn, it asserts the invariant. **Any turn at all:** it forgets which turn this is, gives `x` an arbitrary value, and assumes only the invariant. **Inductive step:** if the loop would go round, the body runs once and the invariant is asserted again; then that path stops, with `assume(false)`.
- One turn, from any state where the invariant holds, lands back where it holds.
  ```rust
  assert!(x >= 1); // base case
  x = kani::any();
  kani::assume(x >= 1);
  if x > 1 {
      x = x - 1;
      assert!(x >= 1); // inductive step
      kani::assume(false);
  }
  assert!(x == 1); // after the loop: x <= 1 && x >= 1
  ```
  *(What Kani does, written as Rust: an illustration of the transformation, not code Kani shows.)*

*Voiceover (recorded, F17, 42.2 s; cues s1 8.80 · s2 14.32 · s3 26.64):*
> So how does one line stand in for a whole loop? Kani rewrites the loop into code with no loop in it, in three beats. {s1} First, before the first turn, it asserts the invariant. That's the base case. {s2} Then it forgets which turn this is. It gives x an arbitrary value, and assumes only that the invariant holds. We don't know which turn this is. We only know the flag holds. {s3} If the loop would go round, the body runs once, and the invariant is asserted again. That's the inductive step. Then that path stops, with assume false. One turn, from any state where the flag holds, lands back where it holds.

*Animation, slide S5-2 · How Kani uses it*
- The loop with its invariant at the left, the revolve with its mark at the right.
- **`evolve`, the video's only one: the loop-free code revealed as Kani writes it.** On "rewrites" (4.24 s) the rewritten code above appears in the centre under `evolve`, its reveal running top to bottom over about 2.5 s with a soft edge, labelled *what Kani checks instead (illustration)*; the effect is done by "it" (6.80 s). On "three" (7.44 s) three numbered markers set in its gutter.
- s1 (8.8 s): on "before" (9.60 s) the first line lights; on the revolve, the mark is checked once at its starting position before any turn, a small lilac tick by the pennant. On "base" (13.12 s) the label *base case*.
- s2 (14.32 s): on "forgets" (14.96 s) the revolve spins in a blur and stops at an unknown position, the turn counter blanking to "?"; on "arbitrary" (18.00 s) `x = kani::any()` lights and `x` shows as a lilac "?"; on "assumes" (19.28 s) the gold `kani::assume(x >= 1)` lights and the pennant lights gold with it. On "flag" (25.12 s) the pennant is the only lit thing on the revolve.
- s3 (26.64 s): on "body" (28.32 s) the revolve turns by one notch, `x - 1` on its edge; on "asserted" (30.56 s) the pennant is checked again, a second lilac tick; on "inductive" (32.32 s) the label *inductive step*. On "stops" (34.80 s) a blackout falls on that branch of the code, `kani::assume(false)` lit in gold on the dark; on "lands" (40.56 s) a caption: *one turn, from anywhere the flag holds, lands where it holds*.

**S5.3: The way out**
- If the loop wouldn't go round, Kani carries on after it, knowing two things: the guard failed, so `x <= 1`; the invariant holds, so `x >= 1`. Together they squeeze `x` to exactly 1, and the assertion after the loop holds.
- The real report, cut to three checks: the invariant before the loop, the invariant after a step, and the assertion. All three succeed.
- Two small checks, base and step, and one turn of the loop stands in for all of them: induction.
  ```
  Check 10: simple_loop_with_loop_contracts.loop_invariant_base.1
       - Status: SUCCESS
       - Description: "Check invariant before entry for loop simple_loop_with_loop_contracts.0"
  …
  Check 14: simple_loop_with_loop_contracts.loop_invariant_step.1
       - Status: SUCCESS
       - Description: "Check invariant after step for loop simple_loop_with_loop_contracts.0"
  …
  Check 17: simple_loop_with_loop_contracts.assertion.2
       - Status: SUCCESS
       - Description: "assertion failed: x == 1"
  …
   ** 0 of 56 failed
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F18, 35.5 s; cues s1 5.44 · s2 15.68 · s3 18.64 · s4 28.56):*
> And if the loop wouldn't go round, Kani carries on after it, knowing two things. {s1} The guard failed, so x is at most one. The invariant holds, so x is at least one. Together, they squeeze x to exactly one. {s2} So the assertion after the loop holds. {s3} Here's the real report, cut to three checks: the invariant before the loop, the invariant after a step, and the assertion. All three succeed. {s4} Two small checks, base and step, and one turn of the loop stands in for all of them. That's induction.

*Animation, slide S5-3 · The way out*
- On "after" (2.96 s) an exit sign lights at the revolve's side and a path runs off the stage through it; on "two" (4.24 s) two dark lamps hang over that path, one each side.
- s1 (5.44 s). **The device: two follow spots whose beams overlap on one mark.** A row of stage marks is taped along the exit path: `0`, `1`, `2`, `3`, … On "guard" (5.52 s) the left spot opens and lights the marks at or below 1, `x <= 1`; on "invariant" (9.04 s) the right spot opens and lights the marks at or above 1, `x >= 1`. On "squeeze" (13.28 s) both beams narrow onto the one place they overlap, mark `1`, which brightens to double light; on "exactly" (14.24 s) its label reads `x == 1`.
- s2 (15.68 s): on "assertion" (16.12 s) `assert!(x == 1)` under the mark gets a green ✓.
- s3 (18.64 s): on "report" (19.52 s) the real output scrolls up beside the stage, cut to the three checks; on "before" (22.40 s), "after" (24.24 s) and "assertion" (25.88 s) each check's lines brighten in turn; on "succeed" (27.52 s) the totals line and the green stamp.
- s4 (28.56 s): on "base" (29.96 s) and "step" (30.40 s) two small chips, *base*, *step*; on "induction" (34.56 s) the word **induction** sets between them.

**S5.4: Too weak, too strong**
- Choosing the invariant is the real work, and it goes wrong two ways.
- **Too weak:** `loop_invariant(true)`. Base and step pass, but after the loop all Kani knows is that `x` isn't above 1, and 0 fits that: `Check 17: weak.assertion.2`, `Status: FAILURE`, `"assertion failed: x == 1"`, ` ** 1 of 44 failed`.
- **Too strong:** `loop_invariant(x > 1)`. The body can take `x` from 2 to 1, where it doesn't hold: `Check 6: strong.loop_invariant_step.1`, `Status: FAILURE`, `"Check invariant after step for loop strong.0"`.
- Read the symptom: the assertion after the loop fails ⇒ too weak; the base fails ⇒ too strong; the step fails ⇒ either. Start from what you need after the loop, add the bounds on the loop variables, and add how the variables relate.

*Voiceover (recorded, F19, 52.6 s; cues s1 5.20 · s2 21.44 · s3 34.24 · s4 46.08):*
> Choosing the invariant is the real work, and it goes wrong two ways. {s1} Too weak: an invariant of just true. The base and the step both pass, since true is always true. But after the loop, all Kani knows is that x isn't above one, and zero fits that. The assertion fails. {s2} Too strong: x is greater than one. That holds whenever the loop goes round, but the body can take x from two down to one, where it doesn't. The check after a step fails. {s3} So read the symptom. If the assertion after the loop fails, the invariant is too weak. If the base fails, it's too strong. If the step fails, it could be either. {s4} Start from what you need after the loop, add the bounds on the loop variables, and add how the variables relate.

*Animation, slide S5-4 · Too weak, too strong*
- Two copies of the revolve, small, side by side; the left one labelled `loop_invariant(true)`, the right one `loop_invariant(x > 1)`.
- s1 (5.2 s). **The device: a tape mark that covers the whole stage, and one too small to land on.** On "true" (7.68 s) the left revolve's lilac tape spreads until it covers its entire stage floor, so every position is "on the mark"; on "pass" (10.24 s) base and step get ticks. On "after" (13.60 s) the exit path and its two spots return small (callback to S5-3), but the invariant's spot now floods everything; on "zero" (17.84 s) mark `0` lights alongside `1`, red; on "fails" (20.08 s) the `Check 17` failure lines print under it.
- s2 (21.44 s): on "strong" (21.68 s) the right revolve's tape shrinks to a narrow strip covering only `2` and above; on "round" (26.48 s) a lilac value chip stands on `2`; on "two" (28.80 s) the body turns it and on "one" (29.60 s) it lands on `1`, just off the tape, and the tape's pennant falls; on "fails" (32.88 s) the `Check 6` failure lines print.
- s3 (34.24 s): on "symptom" (34.88 s) a three-row cue sheet slides in under both; rows fill on "weak" (39.44 s) *assertion after the loop fails ⇒ too weak*, "strong" (42.00 s) *base fails ⇒ too strong*, and "either" (44.96 s) *step fails ⇒ either*.
- s4 (46.08 s): three advice chips set under the sheet on "need" (47.04 s) *start from what you need after the loop*, "bounds" (48.84 s) *add the bounds*, "relate" (51.84 s) *add how the variables relate*.

**S5.5: Pause: the loop that never ends**
- Break the loop: the decrement is gone, `x = x;`. For any `x` above 1 this loop never ends. The invariant is still `x >= 1`. What does Kani report?
- **Successful,** and the assertion after the loop, `x == 1`, is reported SUCCESS too (not UNREACHABLE).
- Every check is right: the base holds; one turn keeps `x >= 1` (it keeps everything); the way out still squeezes `x` to 1. What they prove is: *if* the loop ends, `x` is 1. They never asked whether it ends. That is partial correctness.
  ```rust
  #[kani::loop_invariant(x >= 1)]
  while x > 1 {
      x = x; // forgot: x = x - 1;
  }
  assert!(x == 1);
  ```
  ```
  Check 16: forgot_the_decrement.assertion.1
       - Status: SUCCESS
       - Description: "assertion failed: x == 1"
  …
   ** 0 of 55 failed
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F20, 43.5 s; cues s1 17.24 · s2 17.24 · s3 24.04; pause 13.24–17.24):*
> Now break the loop. The decrement is gone: x equals x. For any x above one, this loop never ends. The invariant is still x at least one. What does Kani report? {s1} <gap 4> {s2} Successful. And the assertion after the loop, x equals one, is reported as a success too. {s3} Every check is right. The base holds. One turn keeps x at least one: it keeps everything. And the way out still squeezes x to one. What they prove is: if the loop ends, x is one. They never asked whether it ends. That's called partial correctness.

*Animation, slide S5-5 · Pause: the loop that never ends* (pause beat 3)
- The countdown panel and the revolve with its mark. On "decrement" (1.84 s) `x = x - 1;` is struck through; on "equals" (3.76 s) `x = x; // forgot: x = x - 1;` types in, and the edge of the revolve now reads `x = x`. On "never" (7.52 s) the revolve turns once and comes back to the same place, with no change to `x`. On "invariant" (8.80 s) the pennant brightens. On "report?" (12.80 s) the question: *For any x > 1 this loop never ends. What does Kani report?*
- 13.24–17.24 s, the `<gap 4>`: the countdown ring empties in the top-right corner. Nothing else moves.
- s2 (17.24 s): green stamp, `VERIFICATION:- SUCCESSFUL`; on "assertion" (18.80 s) the `Check 16` lines print, `Status: SUCCESS` against `assertion failed: x == 1`.
- s3 (24.04 s): on "base" (25.96 s) a lilac tick by the pennant; on "keeps" (27.96 s) a second tick as the revolve turns once and keeps `x`; on "squeezes" (32.76 s) a small copy of the two follow spots meeting on mark `1` (callback to S5-3) lights at the exit.
- **`flannel`, the video's only one: the house curtain over what was never asked.** On "prove" (35.24 s) a house curtain, woven cloth from `flannel` (deep red base, near-black stripes, soft), drops in front of the revolve at stage-front: the three ticks, the exit and the stamp stay lit in front of it. On "never" (39.24 s) the curtain closes; behind it, the revolve's turn counter is still faintly heard ticking as a small grey numeral climbing at the curtain's hem. On "partial" (42.20 s) the caption *partial correctness: if the loop ends, x is 1* sets on the curtain; the texture holds still to the end.

**S5.6: Does it end?**
- Unrolling notices: give `x` a small range, 1 to 5, and bound the loop at six turns. The unwinding assertion fails: after six turns the loop could still go round.
- Kani does have an attribute meant for termination, `#[kani::loop_decreases(…)]`, naming a value that must go down every turn and is bounded below. In Kani 0.68 it isn't dependable: on this very loop it reported success. So check that loops end with a small bounded harness, like this one.
  ```rust
  #[kani::proof]
  #[kani::unwind(6)]
  fn forgot_the_decrement_bounded() {
      let mut x: u64 = kani::any_where(|i| *i >= 1 && *i <= 5);

      while x > 1 {
          x = x; // forgot: x = x - 1;
      }

      assert!(x == 1);
  }
  ```
  ```
  Check 14: forgot_the_decrement_bounded.unwind.0
       - Status: FAILURE
       - Description: "unwinding assertion loop 0"
  …
   ** 1 of 14 failed (13 undetermined)
  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F21, 41.0 s; cues s1 10.08 · s2 22.08):*
> So how do you check that a loop ends? Unrolling notices. Give x a small range, one to five, and bound the loop at six turns. {s1} Kani reports that the unwinding assertion fails: after six turns, the loop could still go round. Unrolling notices a loop that doesn't stop. An invariant doesn't look. {s2} Kani does have an attribute meant for this: loop decreases, naming a value that must go down every turn, and is bounded below. But in this version it isn't dependable yet. On this very loop, it reported success. So for now, check that loops end with a small bounded harness, like this one.

*Animation, slide S5-6 · Does it end?*
- On "range" (5.84 s) the `any_where(|i| *i >= 1 && *i <= 5)` line lights gold. **The device: a cue-light panel, one lamp per turn.** On "six" (8.72 s) a panel of six small cue lamps sets beside the loop, labelled `#[kani::unwind(6)]`, with a seventh socket after them, empty.
- s1 (10.08 s): on "reports" (10.64 s) the six lamps light in quick succession, one per unrolled turn; on "fails" (12.56 s) the seventh socket flashes red and the `Check 14` failure lines print. On "notices" (17.36 s) the red flash holds; on "look" (21.20 s) the invariant's pennant from S5-5, small at the edge, stays unlit.
- s2 (22.08 s): on "decreases" (25.04 s) the attribute `#[kani::loop_decreases(x)]` slides in beside the loop; **a counterweight on a fly line** hangs beside it, labelled with the measure; on "down" (27.60 s) it drops one notch for a turn; on "below" (29.52 s) a stop on the floor under it, *bounded below*.
- On "dependable" (32.12 s) an orange padlocked tag hangs on the attribute: *not reliable in Kani 0.68*; on "success" (35.36 s), with `x = x` restored on the loop, the counterweight stays put and the tag adds *on this loop it reported success*. On "bounded" (39.04 s) an arrow from the tag points back to the lit cue-light panel.

**S5.7: Other turns**
- An invariant sometimes needs to talk about other turns of the loop.
- `on_entry(i)`: `i`'s value just before the loop started (here 100). `prev(i)`: its value one turn ago; this loop steps down by 2, so `prev(i) == i + 2`. Using `prev` means the loop must run at least once, and Kani checks that too.
- `kani::index`: in a `for` loop, which turn this is. All three checked here (` ** 0 of 157 failed (4 unreachable)`, SUCCESSFUL for this loop). They work on `while`, `loop` and most `for` loops; `while let` isn't supported.
  ```rust
  #[kani::proof]
  pub fn loop_with_old_and_prev() {
      let mut i = 100;
      #[kani::loop_invariant((i >= 2) && (i <= 100) && (i % 2 == 0)
          && (on_entry(i) == 100) && (prev(i) == i + 2))]
      while i > 2 {
          if i == 1 {
              break;
          }
          i = i - 2;
      }
      assert!(i == 2);
  }
  ```

*Voiceover (recorded, F22, 37.2 s; cues s1 4.56 · s2 10.72 · s3 24.48):*
> Sometimes an invariant needs to talk about other turns of the loop. {s1} on entry of i is i's value just before the loop started: here, a hundred. {s2} prev of i is its value one turn ago. This loop steps down by two, so prev of i is i plus two. Using prev means the loop must run at least once, and Kani checks that too. {s3} And in a for loop, kani index says which turn this is. All three are checked here. They work on while, on loop, and on most for loops. One kind isn't supported: while let.

*Animation, slide S5-7 · Other turns*
- The loop panel at the left. **The device: continuity snapshots.** On "turns" (2.96 s) a small instant camera icon sets at the corner of the stage.
- s1 (4.56 s): on "entry" (4.72 s) the camera flashes once as the loop starts and a snapshot slides out, showing `i = 100`, and is clipped to the top of the frame, labelled `on_entry(i)`; on "hundred" (9.60 s) the invariant's `on_entry(i) == 100` lights to match it.
- s2 (10.72 s): on "prev" (10.72 s) a value chip `i` moves along a track in steps; behind it a faint ghost copy trails exactly one step, labelled `prev(i)`; on "two" (15.36 s) the gap between them is marked `+ 2`. On "once" (21.84 s) a small tag on the ghost, *at least one turn: checked*.
- s3 (24.48 s): on "index" (26.08 s) a `for` loop over a short row of slots appears, a number badge riding along with the current slot, `kani::index`. On "checked" (29.36 s) three ticks, one per term. On "let" (36.56 s) a grey chip `while let` is set aside with a ✗.

**S5.8: What the loop may touch**
- In the arbitrary turn, Kani has to know what the loop might have changed. Usually it works this out itself; `#[kani::loop_modifies(&i, &a)]` says it explicitly: only `i` and the array `a`. Everything else is kept as it was.
- Loops can sit inside functions with contracts: `has_loop` requires `i >= 2`, ensures it returns 2, and its loop carries an invariant. Its `proof_for_contract` harness runs with both flags, `-Z loop-contracts -Z function-contracts`, and verifies (` ** 0 of 137 failed (1 unreachable)`). The loop's invariant proves the function's contract: stand-ins compose.
  ```rust
  #[kani::loop_invariant(i <= 20)]
  #[kani::loop_modifies(&i, &a)]
  while i < 20 {
      a[i] = 1;
      i = i + 1;
  }
  ```
  ```rust
  #[kani::requires(i>=2)]
  #[kani::ensures(|ret| *ret == 2)]
  pub fn has_loop(mut i: u16) -> u16 {
      #[kani::loop_invariant(i>=2)]
      while i > 2 {
          i = i - 1
      }
      i
  }

  #[kani::proof_for_contract(has_loop)]
  fn contract_proof() {
      let i: u16 = kani::any();
      let j = has_loop(i);
  }
  ```

*Voiceover (recorded, F23, 41.0 s; cues s1 1.56 · s2 18.08 · s3 28.32):*
> Two more pieces. {s1} In that arbitrary turn, Kani has to know what the loop might have changed. Usually it works this out itself. The kani loop modifies attribute says it explicitly: only i, and the array a. Everything else is kept as it was. {s2} And loops can sit inside functions with contracts. has loop requires i to be at least two, ensures it returns two, and its loop carries an invariant. {s3} Its proof for contract harness runs with both flags, loop contracts and function contracts, and it verifies. The loop's invariant proves the function's contract. Stand-ins compose.

*Animation, slide S5-8 · What the loop may touch*
- s1 (1.56 s): the program's memory drawn as a row of labelled cells, `i`, `a[0]` … `a[19]`, and a few others in grey (*for example*: `n`, `flag`). On "changed" (5.68 s) every cell shimmers lilac, *might have changed*; on "itself" (8.00 s) a small caption, *usually inferred*.
- **The device: dust sheets over what stays put.** On "modifies" (10.08 s) the attribute types onto the loop; on "only" (13.04 s) white dust sheets settle over every cell except `i`, and on "a" (14.88 s) the sheet over the array's cells lifts away again; on "Everything" (15.76 s) the sheeted cells read *kept as it was*, and only `i` and `a` still shimmer.
- s2 (18.08 s): the cells fade; `has_loop` sets in, a blue function box with the contract card (recurring element 3) clipped on. On "requires" (22.08 s) the top half reads `i >= 2`; on "ensures" (24.44 s) the bottom half reads `*ret == 2`; on "invariant" (27.28 s) a tiny revolve inside the box gets its lilac mark, `i >= 2`.
- s3 (28.32 s): on "both" (30.68 s) two orange padlocked tags; on "verifies" (34.40 s) the green stamp. On "proves" (36.72 s) a lilac line runs from the small revolve's pennant up to the card's bottom half; on "compose" (40.00 s) the caption *stand-ins compose*.

---

## S6. Quantifiers (~2.2 min) *[pp. 116–118, 101]*

**S6.1: forall!**
- `kani::forall!` takes a variable, a range and a condition: here `i` over 0 to 10, `v[i] == 10`. Kani checks it for every `i`, and it holds (` ** 0 of 9 failed`, SUCCESSFUL).
- Change one element, `v[7]`, to 11: the same assertion fails, `"assertion failed: kani::forall!(|i in (0,10)| v[i] == 10)"`.
- The variable is always a `usize`; the range runs from start to end with the end left out, so `(0, 10)` covers all ten slots. Needs `-Z quantifiers`.
  ```rust
  #[kani::proof]
  fn test_forall() {
      let v : [u8;10] = [10; 10];
      assert!(kani::forall!(|i in (0,10)| v[i] == 10) );
  }
  ```

*Voiceover (recorded, F24, 37.2 s; cues s1 8.72 · s2 18.64 · s3 23.92):*
> Quantifiers let one line say something about every element. kani for all takes a variable, a range, and a condition. {s1} Here, i runs over zero to ten, and the condition is that v of i equals ten. Kani checks it for every i in the range, and it holds. {s2} Change one element, v of seven, to eleven, and the same assertion fails. {s3} The variable is always a u-size, and the range runs from start to end, with the end left out: zero to ten covers all ten slots. Quantifiers need their own flag: dash Z quantifiers.

*Animation, slide S6-1 · forall!*
- s0: on "for" (4.64 s) the syntax types under the code, part by part: `|i` on "variable" (5.92 s), `in (0,10)|` on "range" (6.80 s), `v[i] == 10` on "condition" (7.68 s), each part lilac.
- s1 (8.72 s). **The device: a lighting desk of ten faders.** On "zero" (10.40 s) ten faders set in a row, labelled `v[0]` … `v[9]`, every one at level 10. On "every" (16.00 s) a thin scan line runs across the desk, fader by fader, each ticking green as it passes; on "holds" (17.76 s) the green stamp.
- s2 (18.64 s): on "seven" (20.24 s) fader `v[7]` is singled out; on "eleven" (20.96 s) it slides up one notch, to 11; on "fails" (22.88 s) the scan runs again and stops on it, red, and the failure line prints.
- s3 (23.92 s): on "u-size" (25.44 s) a chip `i: usize`; on "end" (28.16 s) a bracket under the desk, closed at 0 and open at 10; on "ten" (31.92 s) the bracket's span covers exactly the ten faders. On "dash" (35.52 s) the orange padlocked tag `-Z quantifiers`.

**S6.2: exists!**
- `kani::exists!`: the condition `v[i] == 3`, over the whole array. Kani doesn't need every slot to match, only one: a witness.
- Slot 2 holds a 3, so it succeeds (` ** 0 of 9 failed`). The range ends at `v.len()`, which is fine: the length is fixed at 5.
- `forall!` asks every slot; `exists!` needs one witness. For every `i`, and for some `i`.
  ```rust
  #[kani::proof]
  fn test_exists() {
      let v : [u8;5] = [1, 2, 3, 4, 5];
      assert!(kani::exists!(|i in (0,v.len())| v[i] == 3));
  }
  ```

*Voiceover (recorded, F25, 28.5 s; cues s1 2.80 · s2 12.80 · s3 21.12):*
> Its partner is kani exists. {s1} Here, the condition is that v of i equals three, over the whole array. Kani doesn't need every slot to match, only one: a witness. {s2} Slot two holds a three, so it succeeds. The range ends at v's length, and that's fine: the length is fixed at five. {s3} So for all asks every slot. exists needs one witness. For every i, and for some i.

*Animation, slide S6-2 · exists!*
- A row of five slots, `[1, 2, 3, 4, 5]`, under the code.
- s1 (2.8 s): on "three" (5.76 s) `v[i] == 3` lights; on "whole" (6.88 s) `(0, v.len())` lights. **The device: one candidate in every slot at once, until only the witness is left.** On "every" (9.12 s) five faint lilac `i` chips hover, one over each slot together; on "one" (10.80 s) the four over `1, 2, 4, 5` evaporate; on "witness" (11.68 s) the last one settles onto slot 2, labelled *witness*.
- s2 (12.8 s): on "holds" (13.44 s) slot 2's `3` brightens; on "succeeds" (15.04 s) the green stamp. On "length" (17.60 s) `v.len()` swaps to `5` with a small lock on "five" (20.24 s), *fixed*.
- s3 (21.12 s): the fader desk from S6-1 returns small on the left (callback) with its scan line; on "every" (22.72 s) the scan crosses it; on "one" (24.96 s) the witness chip on the right glows. On "some" (27.60 s) the captions under each: *for every i* · *for some i*.

**S6.3: Describing inputs**
- Quantifiers also work inside `kani::assume`, and that is where they shine: describing inputs.
- `a` is any array of eight bytes, sorted or not. The assume says: for every `i` from 0 to 7, `a[i] <= a[i + 1]`. Only the sorted arrays get through.
- So the first is at most the last, and Kani agrees (` ** 0 of 23 failed`, SUCCESSFUL). One line says *sorted*, for every array Kani considers.
  ```rust
  #[kani::proof]
  fn sorted_pairs() {
      let a: [u8; 8] = kani::any();
      kani::assume(kani::forall!(|i in (0, 7)| a[i] <= a[i + 1]));
      assert!(a[0] <= a[7]);
  }
  ```

*Voiceover (recorded, F26, 29.7 s; cues s1 7.28 · s2 12.24 · s3 21.76):*
> Quantifiers also work inside kani assume, and that's where they shine: describing inputs. {s1} a is any array of eight bytes: every one of them, sorted or not. {s2} The assume says: for every i from zero to seven, a of i is at most a of i plus one. Only the sorted arrays get through. {s3} So the first is at most the last, and Kani agrees. One line says sorted, for every array Kani considers.

*Animation, slide S6-3 · Describing inputs*
- On "inputs" (6.08 s) the code panel sets in.
- s1 (7.28 s). **The device: arrays as seating rakes.** On "any" (8.08 s) a lilac cloud of small 8-bar profiles pours in, each array drawn as eight steps of different heights; on "every" (9.96 s) they flicker through many shapes; on "sorted" (11.00 s) a few profiles that rise steadily, like a raked auditorium, are marked with a thin outline, while most zig-zag.
- s2 (12.24 s): on "assume" (12.56 s) the gold `kani::assume(…)` line lights; on "every" (13.84 s) a gold comparator walks along one profile, pair by pair, `a[i]` against `a[i + 1]`; on "Only" (19.44 s) every profile with a step down drops out of the cloud; on "through" (21.04 s) only the rakes remain.
- s3 (21.76 s): on "first" (22.20 s) the first step of every remaining rake lights, on "last" (23.36 s) the last; on "agrees" (24.64 s) `assert!(a[0] <= a[7])` gets a ✓ and the totals line prints. On "sorted" (26.72 s) the caption: *one line says sorted*.

**S6.4: Bounds must be fixed**
- One limit: the range has to be fixed. Here its end, `n`, is itself any value up to 10.
- The default solver is a SAT solver, and it can't encode a quantifier whose bounds aren't constants. Kani doesn't let it pass silently: the check fails, and Kani says why, and which kind of solver can.
- With a fixed range, the default solver is fine.
  ```rust
  #[kani::proof]
  fn symbolic_bound() {
      let v: [u8; 10] = [10; 10];
      let n: usize = kani::any_where(|n| *n <= 10);
      assert!(kani::forall!(|i in (0, n)| v[i] == 10));
  }
  ```
  ```
  Check 1: symbolic_bound.assertion.1
       - Status: FAILURE
       - Description: "assertion failed: kani::forall!(|i in (0, n)| v[i] == 10)"
  …
  error: the solver backend does not support quantifiers with non-constant bounds and ignored 1 quantifier expression(s), replacing them with unconstrained values.
  …
  Use an SMT solver backend that supports quantifiers, e.g. `#[kani::solver(z3)]`.
  VERIFICATION:- FAILED
  ```
  *(The Z3 route is named only: no Z3 run is shown, Appendix A.16.)*

*Voiceover (recorded, F27, 36.3 s; cues s1 8.72 · s2 15.36 · s3 33.36):*
> One limit: the range has to be fixed. Here, the end of the range, n, is itself any value up to ten. {s1} Kani's default solver is a sat solver, and it can't encode a quantifier whose bounds aren't constants. {s2} So Kani doesn't let it pass silently. The check fails, and Kani says why: the solver backend doesn't support non-constant bounds. It also tells you which kind of solver can: an S-M-T solver, such as Z-three, chosen with the kani solver attribute. {s3} With a fixed range, the default solver is fine.

*Animation, slide S6-4 · Bounds must be fixed*
- The code panel. **The device: a range whose end won't stay still, and a slot cut to a fixed size.** On "fixed" (2.24 s) the range `(0, n)` lifts out as a bracket; on "n" (5.20 s) its right end becomes a lilac chip that slides back and forth between 0 and 10 and won't settle; on "ten" (7.76 s) a faint scale marks the 10.
- s1 (8.72 s): on "default" (9.20 s) the CBMC machine draws in with its small SAT box inside; on "sat" (10.40 s) the SAT box's intake shows a slot with a fixed width; on "encode" (11.92 s) the bracket is pushed at the slot, its moving end catching on the edge; on "constants" (14.08 s) it springs back out.
- s2 (15.36 s): on "silently" (17.20 s) a dashed ghost of the quantifier is shown being dropped, then struck out: *not this*; on "fails" (18.80 s) the `Check 1` lines print red; on "why" (20.40 s) the `error: the solver backend does not support quantifiers with non-constant bounds …` line; on "S-M-T" (28.08 s) the `Use an SMT solver backend …` line, with `#[kani::solver(z3)]` lit; on "attribute" (32.40 s) a grey note: *not run here*.
- s3 (33.36 s): on "fixed" (33.60 s) the bracket's end locks at 10, `(0, 10)`, and the bracket slides into the slot cleanly.

---

## S7. Putting it together (~1.3 min) *[pp. 101, 116]*

**S7.1: Three colours, one harness**
- A harness that sums an array, with no bound in sight. `a` is any array of 1,000 bytes; one assume with a `forall!` says every element is at most 20.
- A `for` loop adds them up; its invariant uses `kani::index`: after k turns the sum is at most 20·k. After the loop, the sum is at most 20,000.
- Run with `-Z loop-contracts -Z quantifiers`: successful, in about a second. No unrolling: the invariant covers every turn, and the quantifier describes all thousand inputs in one line.
  ```rust
  #[kani::proof]
  fn forloop() {
      let mut sum: u32 = 0;
      let a: [u8; 1000] = kani::any();
      kani::assume(kani::forall!(|i in (0,1000)| a[i] <= 20));
      #[kani::loop_invariant(sum <= (kani::index as u32 * 20) )]
      for x in a.iter() {
          sum = sum + *x as u32;
      }
      assert!(sum <= 20000);
  }
  ```
  ` ** 0 of 233 failed (3 unreachable)`, `VERIFICATION:- SUCCESSFUL`, about 1 s.

*Voiceover (recorded, F28, 37.7 s; cues s1 5.92 · s2 8.88 · s3 13.80 · s4 22.24 · s5 25.68):*
> Now all of it together: a harness that sums an array, with no bound in sight. {s1} a is any array of a thousand bytes. {s2} One assume, with a for all: every element is at most twenty. {s3} A for loop adds them up, and its invariant uses kani index: after k turns, the sum is at most twenty times k. {s4} After the loop, the sum is at most twenty thousand. {s5} Run it with loop contracts and quantifiers. Successful, in about a second. No unrolling: the invariant covers every turn, and the quantifier describes all thousand inputs in one line.

*Animation, slide S7-1 · Three colours, one harness*
- On "harness" (2.00 s) the empty harness frame, teal. On "sight" (4.96 s) a caption: *no unwind bound*.
- s1 (5.92 s): on "thousand" (7.44 s) the `kani::any()` line, lilac, and a long thin strip of 1,000 bars pours from the lilac cloud across the bottom of the frame, every height from 0 to 255.
- s2 (8.88 s): on "assume" (9.32 s) the gold assume line; on "twenty" (12.80 s) a gold line at height 20 runs along the strip and every bar is clipped under it.
- s3 (13.8 s). **The device: a batten flown out 20 per turn, with the sum rising beneath it.** On "loop" (14.32 s) the `for` loop types in, blue; on "invariant" (15.92 s) its lilac invariant line; on "index" (17.36 s) a counter `kani::index = k` appears over the strip; on "k" (18.64 s) a lighting batten hangs over a single tall sum bar, at height `20·k`; on "times" (21.04 s) k ticks up a few times and the batten flies out one step each turn, the sum bar growing under it but never touching it.
- s4 (22.24 s): on "thousand" (24.64 s) the batten is at `20000`, and `assert!(sum <= 20000)` lights teal under it. s5 (25.68 s): on "quantifiers" (27.12 s) the two padlocked tags; on "Successful" (28.32 s) the CBMC machine and the green stamp; on "second" (29.68 s) the time chip *about 1 s*.

**S7.2: The size dial**
- Turn the array length up. At 10 elements both ways are instant: unrolled about 0.2 s, with the invariant about 0.1 s.
- At 1,000: unrolled about 4 1/2 minutes, the invariant about a second. At 100,000: the invariant about 2 minutes; unrolling wasn't even tried.
- The invariant's cost still grows with the array, because the whole array is still in the question. What the stand-in removes is the thousand copies of the loop.
- One caveat: this loop walks the array with `.iter()`. Looping over the array by value, the step check failed at 100 elements in this version.

*Voiceover (recorded, F29, 41.8 s; cues s1 3.36 · s2 11.12 · s3 17.20 · s4 23.00):*
> How much does that buy? Turn the array length up. {s1} At ten elements, both ways are instant. Unrolled, about a fifth of a second. With the invariant, about a tenth. {s2} At a thousand, unrolling takes about four and a half minutes. The invariant takes about a second. {s3} At a hundred thousand, the invariant takes about two minutes. Unrolling wasn't even tried. {s4} The invariant's cost still grows with the array, because the whole array is still there in the question. What the stand-in removes is the thousand copies of the loop. One caveat: this loop walks the array with itter. Looping over the array by value, the step check failed at a hundred elements in this version.

*Animation, slide S7-2 · The size dial*
- On "length" (2.48 s) a strip of array cells and a length readout; two horizontal time bars under it, *unrolled* (gold) and *invariant* (lilac), on a log scale with ticks at *1 s*, *1 min*, *10 min*.
- s1 (3.36 s): on "ten" (3.72 s) the strip shows 10 cells; on "Unrolled" (6.24 s) the gold bar stops at *about 0.2 s*; on "invariant" (9.04 s) the lilac bar at *about 0.1 s*.
- s2 (11.12 s): on "thousand" (11.44 s) the strip divides into 1,000 fine cells; on "four" (13.36 s) the gold bar runs out to *about 4 1/2 min*; on "second" (16.44 s) the lilac bar stops at *about 1 s*.
- s3 (17.2 s). **`barrelDistortion`, the video's only one: the array swelling to a hundred thousand.** On "hundred" (17.44 s) the strip goes to 100,000 cells and bulges toward the viewer under `barrelDistortion`, as if through a lens, too big to read cell by cell; on "two" (19.84 s) the lilac bar reaches *about 2 min*; on "tried" (22.00 s) the gold bar's slot shows only a dashed outline, *not tried*. The bulge holds while the lilac bar is read.
- s4 (23 s): on "question" (27.84 s) the bulging strip relaxes flat as it slides into the CBMC machine's intake: the data stays in. On "copies" (31.12 s) a ghost stack of loop copies beside the machine, thick as the prompt book from S0-1 (callback), lifts away and evaporates. On "caveat" (32.88 s) a grey caption sets at the foot: *`a.iter()` here; by value, the step check failed at 100 elements in this version*.

---

## S8. Outro (~0.9 min)

**S8.1: Recap**
- **Stubs** replace a function for one harness; Kani checks your code against the stub, so the stub must allow everything the real function could do.
- **Function contracts:** `requires` and `ensures`, checked once by a `proof_for_contract` harness, then used at every call by `stub_verified`. At a call, the `requires` must be shown.
- **Loop invariants:** the base case plus one arbitrary turn replaces every turn. That proves that *if* the loop ends the result holds, so check that it ends separately. **Quantifiers:** `forall!` and `exists!`, over a fixed range, say one thing about every element.
- Write a harness, let every input be possible, and when the code is too big to unroll, put something smaller in its place, and make Kani check that too. End card: **Stand-Ins** (no series line).

*Voiceover (recorded, F30, 51.4 s; cues s1 1.76 · s2 10.96 · s3 23.60 · s4 35.36 · s5 42.32):*
> So, to recap. {s1} Stubs replace a function for one harness. Kani checks your code against the stub, so the stub must allow everything the real function could do. {s2} Function contracts: requires and ensures, checked once by a proof for contract harness, then used at every call by stub verified. At a call, the requires must be shown. {s3} Loop invariants: the base case, plus one arbitrary turn, replaces every turn. That proves that if the loop ends, the result holds, so check that it ends separately. {s4} And quantifiers, for all and exists, over a fixed range, say one thing about every element. {s5} Write a harness, let every input be possible, and when the code is too big to unroll, put something smaller in its place, and make Kani check that too.

*Animation, slide S8-1 · Recap*
- **The device: a curtain call of the stand-ins.** An empty stage; the four stand-ins come forward, one at a time, and take their place in a row at the front, each with a one-line label set under it as it is read.
- s1 (1.76 s): on "Stubs" (1.76 s) the orange padlocked stub box rises on its lift (callback to S3-1); on "everything" (8.32 s) its label: *must allow everything the real function could do*.
- s2 (10.96 s): on "contracts" (11.36 s) the contract card with its ticket stub steps forward; on "once" (14.64 s) its teal tick; on "every" (17.76 s) its faint copies at the call sites; on "shown" (22.52 s) its top half glows, *at a call: must show*.
- s3 (23.6 s): on "invariants" (23.92 s) the lilac pennant on its strip of tape; on "replaces" (27.84 s) the revolve turns once under it; on "ends" (31.04 s) a corner of the curtain from S5-5 (callback) brushes in and out, *if it ends*; on "separately" (34.08 s) the cue lamps from S5-6 light once (callback).
- s4 (35.36 s): on "quantifiers" (35.68 s) the fader desk steps forward with its scan line; on "fixed" (38.84 s) its open-ended bracket locks.
- s5 (42.32 s): the four stand in a row, still. On "smaller" (48.08 s) the closing line sets above them; on "check" (50.32 s) everything but the title dims, **Stand-Ins**, and nothing moves to the end. No series line, no end card text beyond the title.

---

## Appendix A: Facts and corrections

All runs are from the old outline's check folder (`/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part5/`, one crate `stub-rand/` and single files in `stubs/`, `contracts/`, `loops/`, `quant/`, each with its `.out`), Kani 0.68.0, CBMC 6.11.0.
1. **Output conventions.** Loop-contract runs on a single file need `#![feature(stmt_expr_attributes)]` and `#![feature(proc_macro_hygiene)]`, and then print three `warning: use of an unstable feature` blocks: never shown; the two feature lines are shown in S5.1 only. Contract and loop-contract runs list many checks Kani adds itself (`__CPROVER_contracts_…`, `pointer_dereference`, `free`): never listed; only the checks named in each beat, the totals line, the verdict and (where it matters) `Complete - …`. The tab before `- Status:` is drawn as spaces.
2. **Cold open.** `l01_simple_loop.rs`, plain `kani`: `Unwinding loop … iteration 5428 …` after 90 s, stopped. `--default-unwind 10` (`l01b.out`): `Check 9: simple_loop.unwind.0`, `FAILURE`, `"unwinding assertion loop 0"`, ` ** 1 of 9 failed (8 undetermined)`, `VERIFICATION:- FAILED`. The voice's "five thousand turns" is the 5,428 rounded down; the screen shows *5,428*.
3. **Source out of date, loop-contract output.** `l02_simple_loop_contract.rs` with `-Z loop-contracts`: `Check 10 … loop_invariant_base.1` (`"Check invariant before entry for loop simple_loop_with_loop_contracts.0"`), `Check 14 … loop_invariant_step.1` (`"Check invariant after step for loop …"`), `Check 17 … assertion.2` (`"assertion failed: x == 1"`), all SUCCESS; ` ** 0 of 56 failed`; `VERIFICATION:- SUCCESSFUL`; `Verification Time: 0.04…s`. The source prints ` ** 0 of 99 failed` and numbers the step checks 14 and 15; 0.68.0 has one `loop_invariant_step` check and two new `loop_step_unwinding` checks (15, 16). The screen uses the real output.
4. **Refresher errors.** `stubs/s08_noflag.out`: `error: Using the stub attribute requires activating the unstable \`stubbing\` feature`. Also checked: `contracts/c09_noflag.out` (`proof_for_contract` without its flag) and `quant/q09_noflag.out` (`error: Use of unstable feature \`quantifiers\`: experimental quantifiers`). Loop invariants without `-Z loop-contracts` (`l22_loop_noflag.rs`): no error, no warning, CBMC unwinds without end (stopped after 300 s).
5. **Stubbing `rand`.** `stub-rand/` (`rand` 0.8.8, built offline): `h1.out` as on screen. **Out of date:** the stub line prints spaces round `::` (`rand :: random`). Without a stub (`h_unstubbed.out`) the build stops with `error: internal compiler error: Kani unexpectedly panicked at … kani-compiler/src/intrinsics.rs:243:17`; the screen shows only `error: internal compiler error: Kani unexpectedly panicked …`.
6. **Stub errors and the stub-set correction.** `s05_missing`, `s06_conflict`, `s07_incompatible` give the three lines in S3.4 exactly; all are compile errors (no verification runs). **Correction:** the source's stub-set example (`mock_read(_path: PathBuf)`) fails: `error: mismatch in the number of generic parameters: original function/method \`std::fs::read\` takes 1 generic parameters(s), stub \`mock_read\` takes 0`. The fixed `s10_stub_set_fixed.rs` (`mock_read<P: AsRef<Path>>`, `mock_write<P: AsRef<Path>, C: AsRef<[u8]>>`) verifies, printing `- Stub: std :: fs :: read -> mock_read` and `- Stub: std :: fs :: write -> mock_write`. Only the fixed form is on screen. `s01_ffi` (`- Stub: my_c_function -> my_c_function_stub`) and `s02_trait` (`- Stub: < MyType as MyTrait > :: method -> stub_method`) verify.
7. **Pause beat 1.** `h_key_is_never_zero.out`: `- Stub: rand :: random -> always_42`, `Check 1: key_is_never_zero.assertion.1`, `Status: SUCCESS`, ` ** 0 of 1 failed`, `VERIFICATION:- SUCCESSFUL`. With `mock_random` (`h_key_is_never_zero_any.out`): `FAILURE`, `"assertion failed: encryption_key != 0"`, `VERIFICATION:- FAILED`.
8. **`gcd` and its contract.** `c01_gcd_contract.rs`: ` ** 0 of 346 failed (5 unreachable)`, SUCCESSFUL, `Verification Time: 12.4…s`. A `Found the following unsupported constructs: caller_location, foreign function …` warning prints; the constructs aren't reachable; hidden. Without `requires` (`c02`): `Check 85: gcd::{closure#0}::{closure#1}::{closure#1}.assertion.1`, `FAILURE`, `"attempt to calculate the remainder with a divisor of zero"`. Without `#[kani::recursion]` (`c03`): `No recursive call to function … when checking contract …` (not on screen).
9. **The caller, three ways** (`c05_stub_verified.rs`, `-Z function-contracts -Z stubbing --harness … --exact`): unstubbed, `Unwinding recursion gcd… iteration 643` after 120 s, stopped; `#[kani::unwind(14)]`: ` ** 0 of 242 failed (5 unreachable)`, SUCCESSFUL, about 4 s (the old outline's note dropped the "(5 unreachable)"; the run file has it); `stub_verified`: `- Verified stub: c05_stub_verified::gcd`, ` ** 0 of 231 failed (8 unreachable)`, SUCCESSFUL, about 0.1 s. The worst case for `u8` is `gcd(233, 144)`, eleven calls deep (checked by hand: 233, 144, 89, 55, 34, 21, 13, 8, 5, 3, 2, 1).
10. **Pause beat 2.** `check_simplify_no_assume`: `Check 13: gcd::{closure#1}.assertion.1`, `Status: FAILURE`, `Description: "min != 0 && max != 0"`, ` ** 1 of 231 failed (8 unreachable)`, `VERIFICATION:- FAILED`.
11. **Corrections, contracts.** `stub_verified` needs `-Z stubbing` as well as `-Z function-contracts` (with only the latter: `error: Using the stub_verified attribute requires activating the unstable \`stubbing\` feature`); the screen always shows both flags. `#[kani::panics_if]` / `#[kani::panics_only_if]` don't exist in 0.68.0 (`error[E0433]: cannot find \`panics_if\` in \`kani\``): not shown. The 64-bit `gcd` contract harness did not finish within 550 s, so the demo stays at `u8` and nothing about 64-bit timings is said.
12. **Invariant runs.** `l23_nofeature.rs`: `error[E0658]: attributes on expressions are experimental` (and `macro attributes on expressions are unstable`). `l03_inv_true.rs`: `Check 17: weak.assertion.2`, `FAILURE`, `"assertion failed: x == 1"`, ` ** 1 of 44 failed`. `l04_inv_strong.rs`: `Check 6: strong.loop_invariant_step.1`, `FAILURE`, `"Check invariant after step for loop strong.0"`, base SUCCESS, ` ** 1 of 56 failed`.
13. **Correction, the base check.** It applies only when the loop is entered: `diag/F.rs` (`x = 1`, invariant `x > 1`) verifies; `diag/E.rs` (`x >= 1`, invariant `x > 1000`) fails its base check. The screen says "before the first turn". The voice's "If the base fails, it's too strong" (F19) stays true.
14. **Pause beat 3 and the bounded contrast.** `l18_forgot.rs`: `Check 16: forgot_the_decrement.assertion.1`, `Status: SUCCESS`, `"assertion failed: x == 1"`, ` ** 0 of 55 failed`, `VERIFICATION:- SUCCESSFUL`. `l24_forgot_unwind.rs`: `Check 14: forgot_the_decrement_bounded.unwind.0`, `FAILURE`, `"unwinding assertion loop 0"`, ` ** 1 of 14 failed (13 undetermined)`, `VERIFICATION:- FAILED`. **Out of date:** the source's own `while true { x = x; }` example (`l05_infinite.rs`) is not "proved": its assertion is `UNREACHABLE` (` ** 0 of 54 failed (1 unreachable)`); the `l18` loop is used because there the assertion really is SUCCESS.
15. **`loop_decreases` in 0.68.0** (the series' decision, `MCR/OUTLINE.md` §10). A plain-variable measure produces no decreases check: `l19_forgot_decreases.rs` (the forgotten decrement with `loop_decreases(x)`) verifies, ` ** 0 of 55 failed`; this is the voice's "On this very loop, it reported success". A measure with arithmetic fails on loops that do decrease (`l21_n_minus_i.rs`: `"Check variant decreases after step for loop count_up.0"`, FAILURE; the source's binary search fails the same way). A two-part measure is a hard error. On screen: the attribute once, with the orange tag *not reliable in Kani 0.68*; the binary-search walkthrough is left out.
16. **Other turns and touched memory.** `l10_old_prev.rs`: ` ** 0 of 157 failed (4 unreachable)`, SUCCESSFUL. `l11_forloop.rs` (`kani::index`, also needs `-Z quantifiers`): SUCCESSFUL. `l14_modifies_ref.rs` (the `loop_modifies(&i, &a)` loop): SUCCESSFUL. `l12_has_loop.rs` with both flags: ` ** 0 of 137 failed (1 unreachable)`, SUCCESSFUL. The source's `loop_with_old_and_prev` invariant is one line; on screen it is wrapped after `(i % 2 == 0)` to fit the panel.
17. **Quantifiers.** `q01_forall.rs`, `q02_exists.rs`: ` ** 0 of 9 failed`, SUCCESSFUL. `q06_forall_fail.rs` (`v[7] = 11`): `Check 2: test_forall_fails.assertion.2`, `FAILURE`, `"assertion failed: kani::forall!(|i in (0,10)| v[i] == 10)"`. `q07_any_array.rs`: ` ** 0 of 23 failed`, SUCCESSFUL. `q04_symbolic.rs`: the four lines in S6.4 exactly (a further sentence after the `error:` line, `Kani cannot soundly verify this harness: …`, is cut as "…"). **Z3 is not installed** on the checking machine (`q05_symbolic_z3.rs` gives `Status: ERROR` on every check), so the Z3 route is a named hint only, with no output shown. Quantifiers inside loop invariants that mention loop variables proved fragile (`diag/B.rs`, `l26`, `l27`): none on screen.
18. **The sum.** `l31_forloop_iter_1000.rs` (as on screen): SUCCESSFUL, ` ** 0 of 233 failed (3 unreachable)`, about 0.9 s. `l33_forloop_iter_100000`: SUCCESSFUL, `Verification Time: 118…s`. Unrolled: 10 elements with `#[kani::unwind(11)]` (`l30`) about 0.2 s; 1,000 with `#[kani::unwind(1001)]` (`l34`) ` ** 0 of 73 failed (1 unreachable)`, `Verification Time: 271…s` (about 4 1/2 min). **Correction:** the source's `for x in a` (by value) stops verifying between 64 and 100 elements (`l32_forloop_100`: `Check invariant after step for loop forloop.0 … FAILURE`); `.iter()` scales. The screen shows `.iter()`, and the voice's caveat says so. The invariant's cost is not constant, and nothing on screen says it is.
19. **Illustrations in the animations, not from the source.** Each is labelled on screen (*illustration* or *for example*) where it carries text:
    - the prompt book, its page counter and the gold *2⁶⁴ pages* ruler (S0-1); the revolve, the tape mark and pennant, the playbill slip's frame and heading *At this performance* (S0-2, and wherever they recur);
    - the chalked call sheet (S1-1); the cast board's placards (S2-1);
    - the `asm!` block, the `match` tail, the stage lift (S3-1); the 32-bit rows and the `rand` tangle (S3-2); the painted *42* flat and the house lights (S3-3); the scenery frame with `fn original(x: u32) -> u32`, the flats (S3-4); the prop table, the crate, the thread (S3-5);
    - the *12/18 ⇒ 2/3* example and the tunnel of arches (S4-1); the closure's hands and the result chip (S4-2); the 16 × 16 seating chart and its rope (S4-3); the pop-up fold and the ticket stub (S4-4); the gels (S4-5); the doors and the footlights (S4-6);
    - the tape strips and chips (S5-1); the rewrite labelled *what Kani checks instead* and the blackout (S5-2); the exit sign, the marks and the two follow spots (S5-3); the swollen and shrunken tapes and the cue sheet (S5-4); the curtain (S5-5); the cue lamps and the counterweight (S5-6); the instant camera, snapshot and ghost (S5-7); the memory cells with *for example* extras, and the dust sheets (S5-8);
    - the fader desk (S6-1); the five candidate chips (S6-2); the 8-bar rakes (S6-3); the sliding bracket and the fixed slot (S6-4);
    - the 1,000-bar strip, the batten and the sum bar (S7-1); the log-scale time bars and the bulging strip (S7-2);
    - the curtain call (S8-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms it uses, from `part5/tools/gen-narr.mjs` (`SPOKEN`) and `part5/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Kani | "Kani" (voiced "Kah-nee") | throughout |
| `gcd` | "G-C-D" | F10–F14 |
| `u32`, `u64`, `usize` | "u-thirty-two", "u-sixty-four", "u-size" | F01, F02, F06–F08, F24 |
| `-Z stubbing` etc. | "dash Z stubbing", "dash Z function-contracts", "dash Z loop-contracts", "dash Z quantifiers" | F02, F03, F06, F13, F16, F24 |
| `kani::any()`, `kani::any_where`, `kani::assume`, `kani::index` | "kani any", "kani any where", "kani assume", "kani index" | F03, F06, F22, F26, F28 |
| `#[kani::stub(…)]`, `#[kani::unwind(…)]` | "the kani stub attribute", "the kani unwind attribute" | F03, F06, F15 |
| `#[kani::stub_verified(…)]`, `#[kani::proof_for_contract(…)]` | "the kani stub verified attribute", "the kani proof for contract attribute" | F12, F13, F15 |
| `#[kani::loop_invariant(…)]`, `#[kani::loop_modifies(…)]`, `#[kani::recursion]` | "the kani loop invariant attribute", "the kani loop modifies attribute", "the kani recursion attribute" | F11, F16, F23 |
| `kani::forall!`, `kani::exists!`, `forall` | "kani for all", "kani exists", "for all" | F04, F24–F26, F28, F30 |
| `loop_decreases` | "loop decreases" | F21 |
| `on_entry(i)`, `prev(i)` | "on entry of i", "prev of i" | F22 |
| `mock_random`, `always_42`, `has_loop` | "mock random", "always 42", "has loop" | F06–F08, F23 |
| `rand::random` | "rand's random", "rand's random function" | F06, F07 |
| XOR-ing | "ex-or-ing" | F06 |
| `dyn` | "dine" | F09 |
| `extern "C"` | "extern C" | F09 |
| `.iter()` | "itter" | F29 |
| SAT, SMT, Z3 | "sat", "S-M-T", "Z-three" | F27 |
| `%` | "mod" | F11, F12 |
| `v[i]`, `a[i]` | "v of i", "a of i" | F24–F26 |
| `while let` | "while let" | F22 |
| 2⁶⁴ (as a count) | "eighteen quintillion" | F01 |

## Appendix C: Build plan

A Remotion project in `products/model-checked-rust/part5/video/`, from the Kani kit of *Follow the Tests*, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `MCR/part6/video/`: `package.json`, the Remotion config, `src/kit.tsx`, `src/kani.tsx` (palette, `CodeCard`, `Term`, `CBMC`, `Contract`, `Padlock`, `Stamp`, `Mark`), `src/lib.tsx`, `src/chrome.tsx` (title, captions, countdown ring), `src/fx.tsx`, `src/timeline.mjs`, `src/Board.tsx`, `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, and `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`, `tools/sheet.mjs`. Do not copy its scenes, its `motifs.tsx`, `tools/tts.mjs` or `tools/stt.mjs`. Write a new `motifs.tsx` for this video's recurring elements: the revolve with its tape mark and pennant (states: unmarked, marked, ticked, spinning, grey), the playbill slip (holding one real output line), and the kit's `Contract` card with an optional ticket stub. Add a `TimeChip` if the kit's is not already in `kit.tsx`.
2. **Audio.** Copy `part5/deck/audio/F01.mp3 … F30.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 30 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F30`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other about 0.6 s apart (no end holds). Each animation step is keyed by a cue name (`s2`) or a recorded time key like `'12.4s'`, written in this outline as the word and its time; a helper `at('prints')` that finds a word's start in the scene's `words` keeps scene code readable, with this outline's time as a check.
4. **Pauses.** F07, F14 and F20 each have one 4.0 s gap (at 19.41, 11.73 and 13.24 s). The countdown ring runs exactly over the gap; everything else in those scenes is frozen for its length, and nothing else sits in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `brightness` (S3-3), `corner-pin` / `cornerPin` (S3-4), `color-correction` / `colorCorrection` (S4-5), `evolve` (S5-2), `flannel` (S5-5), `barrel-distortion` / `barrelDistortion` (S7-2). **Parameters are unchecked.** A glance at the `.d.ts` files in `part6/video/node_modules/@remotion/effects/dist/` found: `brightness` (`amount`, −1 to 1); `color-correction` (`exposure`, `contrast`, `temperature` blue-to-amber, `tint`, `saturation`, …: S4-5 animates `temperature`); `evolve` (`progress` 0–1, `direction` left/right/top/bottom/angle, feather); `flannel` (`amount`, `size`, `softness`, `baseColor`, `stripeColor`: S5-5 wants a deep red base, near-black stripes, large `size` and high `softness` so it reads as woven cloth, not tartan); `corner-pin` and `barrel-distortion` re-export from sub-folders that were not read. `flannel` probably treats its input rather than generating a texture: feed it the curtain shape on its own layer and composite it over the stage. `cornerPin` must be driven per corner (four keyed UV points) for S3-4's one-corner-at-a-time pinning. Test each on a full-size still before building its scene.
6. **Stills, review, render.** Stills at every cue and every quoted word (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, top-right clear under the ring, no series line anywhere, every illustration labelled); then render to `part5/out/stand-ins.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 20:47.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Stand-Ins*, the old deck's title, kept: the recorded voice says "That line is a stand-in" (F02), "That's the price of the stand-in" (F14), "two kinds of stand-in" (F15) and "Stand-ins compose" (F23).
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F10 (S4.1): "by Euclid's algorithm" and "two neighbouring Fibonacci numbers" name two people, inside the standard names of an algorithm and a sequence. On screen neither name appears: `gcd` is labelled only by what it computes, and the worst case is shown as the numbers `233, 144`. Recommended: keep the line (they are the terms' standard names).
  - No recorded line points at the source, names another video or series, or makes a forward reference. "This video" (F02, F03) refers to itself; "in this version" (F21, F29) refers to Kani 0.68.
- **On screen versus the old reveal.js deck:**
  - No series line: the old title card (F02) and end card (F30) said *Model-Checked Rust · video 5 of 5*; both are dropped. The title card is **Stand-Ins** with a short subtitle.
  - The old recursion staircase (§5.5 "a staircase of calls") would repeat *A Frame for Every Call*'s signature device; it becomes a play within a play, a tunnel of nested arches (S4-1), folded flat in S4-4.
  - The old circular track with a checkpoint flag (§5.6) would echo Verified Rust's lap-tally track; it becomes the revolve with a tape mark. The voice's "flag" is kept as the mark's pennant.
  - The old size dial (§5.8) would echo Part 6's unwind dial; S7-2 is two time bars on a log scale and a strip that swells. The slide keeps the recorded frame title "The size dial" (from the storyboard), which is a heading only, not a drawn dial.
  - The old four tiles of the refresher would echo Part 6's dealt cards and Verified Rust's 2×2 tiles; S1-1 is a chalked call sheet.
  - The verdict stamp is never a slide's main idea. Several stamps appear (as Kani's answer), but each slide's motion is about something else.
  - The playbill slip carries real output only; its frame and the words *At this performance* are illustration. In S0-2 the slip's content is illustration throughout and labelled so.
- **Recurring elements, five:** the CBMC machine with its verdict readout, the revolve with its tape mark, the contract card, the playbill slip and the countdown ring. **Callbacks named as callbacks:** S4-4 (the tunnel of S4-1), S4-6 (the ticket stub of S4-4), S5-4 and S5-5 (the two spots of S5-3), S6-2 (the fader desk of S6-1), S7-2 (the prompt book of S0-1), S8-1 (the lift of S3-1, the curtain of S5-5, the cue lamps of S5-6, the fader desk of S6-1).
- **Gold and amber.** The series gives gold (assumptions, bounds) and amber (UNREACHABLE/UNDETERMINED) the same hex, #ffbf5e. This video shows no amber state on screen (the `(5 unreachable)`-style counts are in totals lines only), so no clash arises.
- **The brightness lift (S3-3).** It starts after the reveal, on "stub" (29.49 s), not on "Successful": the green answer should land first, and the lights then show why. If the dim stage before it reads as too dark in stills, start it at −0.3 rather than lower.
- **The cue lamps (S5-6)** show six lamps for `#[kani::unwind(6)]` and a seventh socket for the unwinding assertion. That is a picture of the bound, not of Kani's internal unrolling count; it is labelled with the attribute only.
- **`.iter()` in S7.** Kept from the deck: the voice says "this loop walks the array with itter", so the code on screen must be the `.iter()` version.
- **Build deviations (2026-12-10, scene build):**
  - *Brightness (S3-3):* the dark house before "stub" is a black veil (opacity 0.34 → 0 over 2 s from 29.49 s); `brightness` adds a small bell-shaped lift (peak +0.14) over the same 60 frames, so its value stays inside −1..1 on every frame.
  - *Corner-pin (S3-4):* the flat lies on the floor as a CSS perspective plane until s1, then `cornerPin` pins one corner at a time (4.08, 5.52, 6.64, 8.72 s) inside an 800×740 canvas; the effect is off after 11.00 s.
  - *Color-correction (S4-5):* `temperature` +0.8 (warm) from 35.33 s, swings to −0.8 (cold) at 39.65 s, back to 0 by about 44 s.
  - *Evolve (S5-2):* direction `top`, 72 frames from 4.24 s.
  - *Flannel (S5-5):* the curtain reads as a fine red check rather than a plain weave; kept.
  - *Barrel (S7-2):* bulge up to 0.55 from 17.44 s, easing out by 27.84 s + 24 frames as the strip slides into the machine.
  - *Kani output trimmed to fit at 22 px mono:* S0-2 drops two "…" rows; S5-3 drops the two long "Check invariant before entry / after step" description lines (the check names `loop_invariant_base` / `loop_invariant_step` stay); S3-2 drops the Description line of the stub run. Every row shown is still verbatim.
  - *Cloud layout:* the value clouds use a fixed staggered grid (the longest value always in a two-slot row) so numbers never overlap.

## Appendix E: Coverage

| Frame | Slide | Old beat (`MCR/OUTLINE.md` Part 5) | Source pages |
|---|---|---|---|
| F01 | S0.1 | 5.1 Cold open | pp. 96–98 |
| F02 | S0.2 | 5.1 Cold open | pp. 96–98 |
| F03 | S1.1 | 5.2 What to carry in | (refresher) |
| F04 | S2.1 | 5.3 One idea, three stand-ins | pp. 84, 94, 96 |
| F05 | S3.1 | 5.4 Stubs | pp. 84–93 |
| F06 | S3.2 | 5.4 Stubs | pp. 84–93 |
| F07 | S3.3 | 5.4 Stubs (pause beat 1) | pp. 84–93 |
| F08 | S3.4 | 5.4 Stubs | pp. 84–93 |
| F09 | S3.5 | 5.4 Stubs | pp. 84–93 |
| F10 | S4.1 | 5.5 Function contracts | pp. 94–95, 88 |
| F11 | S4.2 | 5.5 Function contracts | pp. 94–95, 88 |
| F12 | S4.3 | 5.5 Function contracts | pp. 94–95, 88 |
| F13 | S4.4 | 5.5 Function contracts | pp. 94–95, 88 |
| F14 | S4.5 | 5.5 Function contracts (pause beat 2) | pp. 94–95, 88 |
| F15 | S4.6 | 5.5 Function contracts | pp. 94–95, 88 |
| F16 | S5.1 | 5.6 Loop invariants | pp. 96–112 |
| F17 | S5.2 | 5.6 Loop invariants | pp. 96–112 |
| F18 | S5.3 | 5.6 Loop invariants | pp. 96–112 |
| F19 | S5.4 | 5.6 Loop invariants | pp. 96–112 |
| F20 | S5.5 | 5.6 Loop invariants (pause beat 3) | pp. 96–112 |
| F21 | S5.6 | 5.6 Loop invariants | pp. 96–112 |
| F22 | S5.7 | 5.6 Loop invariants | pp. 96–112 |
| F23 | S5.8 | 5.6 Loop invariants | pp. 96–112 |
| F24 | S6.1 | 5.7 Quantifiers | pp. 116–118, 101 |
| F25 | S6.2 | 5.7 Quantifiers | pp. 116–118, 101 |
| F26 | S6.3 | 5.7 Quantifiers | pp. 116–118, 101 |
| F27 | S6.4 | 5.7 Quantifiers | pp. 116–118, 101 |
| F28 | S7.1 | 5.8 Putting it together | pp. 101, 116 |
| F29 | S7.2 | 5.8 Putting it together (checked extensions) | pp. 101, 116 |
| F30 | S8.1 | 5.9 Outro | — |

Page ranges are PDF pages of the old outline's sub-section (production notes only). Not used, as in the old outline: the lifetime-erasure note, trait-pattern details, stub-set visibility and path resolution, the `transmute` workaround (beyond the voice's "brittle"), concrete playback with stubs, `modifies`/`old` on functions, the verified-stub `Arbitrary` note, the CBMC assigns-clause background, the decreases semantics and binary-search walkthrough, the lexicographic measures, the pointer-predicate and safety-check limitations of quantifiers.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (CBMC machine and verdict, revolve and tape mark, contract card, playbill slip, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the loop written out page by page into a prompt book, against a 2⁶⁴-page ruler; the book shut at a gold ribbon | — |
| S0-2 | the first tape mark laid on the revolve; a playbill slip giving the loop's part to one line | — |
| S1-1 | a rehearsal call sheet chalked up row by row | — |
| S2-1 | a cast board of placards turning on hinges to show their stand-ins | — |
| S3-1 | a stage lift: originals sink through traps, stubs rise into their places | — |
| S3-2 | XOR bit rows flipping and flipping back; a thread knotting in `rand`'s tangle; two clouds covering each other exactly | — |
| S3-3 | the house lights come up on a painted *42* flat where `rand` was supposed to be (pause ring) | `brightness` |
| S3-4 | a stub's flat pinned to the original's frame, one corner per rule; a corner that can't reach | `cornerPin` |
| S3-5 | a prop table with taped outlines; a stub-set crate; a prop on a thread that snaps | — |
| S4-1 | a play within a play: eleven nested arches for `gcd(233, 144)`; three time bars | — |
| S4-2 | the closure's bars opening like hands to take the result chip | — |
| S4-3 | a 16 × 16 seating chart of pairs, row and column 0 roped off; the rope dropped and restored | — |
| S4-4 | the tunnel of arches folding flat like a pop-up book into the card (callback S4-1); a ticket stub as receipt | — |
| S4-5 | one contract card under a warm gel and a cold gel: assumed inside, checked at the call (pause ring) | `colorCorrection` |
| S4-6 | two dressing-room doors; the footlights as the line between caller and function | — |
| S5-1 | spike tape run from the attribute to the stage floor; several strips joined by `&&`; the mark going grey | — |
| S5-2 | the loop-free rewrite revealed as it is written; the revolve spun blind; a blackout on the cut path | `evolve` |
| S5-3 | two follow spots overlapping on one stage mark, `x == 1` | — |
| S5-4 | a tape mark swollen to cover the stage, and one too small to land back on; a cue sheet of symptoms | — |
| S5-5 | a house curtain closing over the loop that never ends, every check green in front of it (pause ring) | `flannel` |
| S5-6 | a cue-light panel, one lamp per bounded turn, the seventh flashing; a counterweight on a fly line | — |
| S5-7 | continuity snapshots: the entry photo, a ghost one turn behind, an index badge | — |
| S5-8 | dust sheets over the memory the loop may not touch; a small revolve inside a function proving its card | — |
| S6-1 | a lighting desk of ten faders, a scan line, one fader pushed to 11 | — |
| S6-2 | one candidate chip over every slot at once, evaporating to the witness | — |
| S6-3 | arrays as seating rakes; a comparator walking each; only rakes pass | — |
| S6-4 | a range whose end won't stay still, refused by a slot cut to a fixed width | — |
| S7-1 | a batten flown out 20 per turn over a rising sum bar | — |
| S7-2 | two log-scale time bars; the array swelling to 100,000 and relaxing into the machine | `barrelDistortion` |
| S8-1 | a curtain call of the four stand-ins (callbacks S3-1, S5-5, S5-6, S6-1) | — |
