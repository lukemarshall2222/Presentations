# Read the Verdict
### Using Kani: a proof harness whose inputs are every value, the checks Kani adds on its own, and how to read what it reports, including the green results that test nothing
*An explainer for the "Using Kani" and "Verification results" pages of the Kani documentation, "The Kani Rust Verifier" (model-checking.github.io/kani, printed as `material/Kani-guide.pdf`, PDF pp. 9–18; read from the Markdown source at model-checking/kani commit 02261a0, bundled with every included example in `products/model-checked-rust/source/part1.md`). Every snippet on screen was run with Kani 0.68.0 (CBMC 6.11.0); the output quoted is what that version prints (Appendix A).*

A rendered video (Remotion, 1920×1080) of 26 scenes that reuses the recorded voiceover in `part1/deck/audio` (Clyde, `eleven_v4`, 26 files `F01.mp3` … `F26.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no "Model-Checked Rust", no "video 1 of 5", no refresher that says "as we saw". The screen never says "the guide", "the book", "the tutorial", "the reference", "this section", a page or section number, or a page title used as a pointer, and never mentions the blog or the RFC book. Page tags like *[pp. 13–15]* are production notes only. The recorded voiceover has no line that breaks these rules (Appendix D).
- **No people.** No authors or contributors. The voice's one "someone" (F16, "Someone typed and where they meant or") is a generic typist; nothing on screen draws a person. Anything drawn is an object, a symbol or a diagram.
- **Forward references are dropped** on screen. The voice is fixed; its two statements about loop bounds (F06, F26) are said as plain facts, and the screen shows only real output for them (Appendix A.12), with nothing promised.
- **Code and Kani output are real,** exactly as in the old outline's Check notes and the deck built from them (Kani 0.68.0). Output is cut to its key lines with the cut shown as "…"; the `register_tool` warning and CBMC's progress lines are never shown; the tab before `- Status:` is drawn as spaces. Anything drawn that is not real output is labelled on screen (*illustration*, *for example*).
- **The voiceover is fixed.** Same 26 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s2 (14.00 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "harness" (4.04 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S4.2, S4.4 and S5.3), found by the `<gap 4>` in their recorded voiceover. Each shows the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: what a harness asks, what `kani::any()` stands for, where Kani adds a check, what a status means, why a green verdict can be empty. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it (`REMOTION_GUIDE.md` §11). Every GPU effect runs for a few seconds, never a whole scene.
  - No device is used twice in the video. The exceptions are the five recurring elements in §0 and callbacks named as callbacks (S5-2 and S7-1 reuse S1-4's holding pattern; S4-6 and S5-5 reuse S4-2's taxiway and S4-4's altitude tape; S7-1 reprints four earlier slides as thumbnails).
  - Metaphors come from one world, an **air-traffic control tower**: radar, flight strips, call signs, clearances, restricted airspace, holding patterns, stop bars, NOTAMs, waypoints and parking stands. Plain diagram motion (highlighting, counters, code) needs no world.
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11, Part 6 of this series, Verified Rust Appendices F): no conveyor, staircase, lidded boxes, claim tickets, unwind dial, cut coil, gold bracket over a byte strip, dealt cards, ladder, codebase map or *VERIFIED* stamp. The verdict readout shows on many slides but is the main idea of none; S4-5's green readout is the subject, but its device is the reach trace.
- **Heavy effects** (`@remotion/effects/<name>`), each used once, for one meaning:
  - `gridlines` (S0-1): the plane of all `(x, align)` pairs cut into cells that shrink past seeing;
  - `xyTranslate` (S3-1): the source file shifted by line, then by column, until the check's location sits under a fixed crosshair;
  - `colorKey` (S2-2): the teal harness module keyed out of a plain `cargo build`, so it simply isn't there;
  - `contrast` (S4-6): two green verdicts that tested nothing, flattened to grey;
  - `shine` (S5-5): one glint along the cover line of the summary, the line to read;
  - `cylinder` (S6-2): the long regular report wrapped round a turning drum, before `terse` cuts it to the summary.

  Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D). Effect parameters are unchecked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 16:39 of recorded speech (998.9 s over 26 frames), about **16:56** with ~0.65 s per scene for tails and gaps. 8 sections, 26 slides. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, `struct`/`enum`, `Option`/`Result`, `cargo test`, and ideally property-based testing. Has never used a model checker, a SAT solver or a formal verification tool. No mathematics beyond "for every input". |
| **Thesis** | A test tries the inputs you think of; a Kani proof harness looks like a test, but its inputs come from `kani::any()` and stand for every value at once. Kani hands the harness and the code it calls to CBMC as one logical question and gets back either "no input breaks it" or a counterexample. It adds a check wherever Rust could panic, gives each check a status (SUCCESS, FAILURE, UNREACHABLE, UNDETERMINED), and rolls them up into a verdict. A green verdict can be empty: an unreachable check or an over-constrained harness passes without testing anything. `kani::cover!` asks the other question, "can this happen?", and the summary's cover line is where the answer shows, because a cover never turns the verdict red. |
| **One-line answer** | Write a harness, let every input be possible, and let Kani show you the one that breaks your code. |

**Terminology and notation on screen** (each is already in the recorded voiceover):
- **Kani** (said "Kah-nee"): runs as `kani <file>.rs` or `cargo kani`. **CBMC** (said "C-B-M-C"): the checker Kani hands the problem to; a **solver** inside it answers.
- **Proof harness:** a function marked `#[kani::proof]`, shaped like a test. **`kani::any()`:** a value that stands for every value of its type. **`kani::assume(c)`:** keeps only the executions where `c` is true.
- **Check** (property): one thing Kani verifies, with a number, a name, a status, a description and a location. **Status:** `SUCCESS`, `FAILURE`, `UNREACHABLE`, `UNDETERMINED`. **Verdict:** `VERIFICATION:- SUCCESSFUL` or `FAILED`.
- **Over-constrained harness:** one whose assumes rule out every input. **Unsupported construct:** code Kani can't model (here, inline assembly).
- **Cover property:** `kani::cover!(c)`: can execution reach this point with `c` true? Results `SATISFIED`, `UNSATISFIABLE`, `UNREACHABLE`, `UNDETERMINED`.
- **Bound:** loops are unrolled up to a limit (`#[kani::unwind(n)]`, `--default-unwind <n>`); the unwinding check says whether it was enough.
- **`cfg(kani)`**, **`cfg(kani_host)`**, `--harness`, `--tests`, `--output-format terse`, `--sarif`, `-Z unstable-options --export-json`.
- Code in JetBrains Mono, ligatures off, so `>=`, `!=`, `&&`, `||` look as typed. At most about twelve lines in a panel. **Mono rules:** write 1/2, never ½; use ⇒, never ⟹.

**Visual language** (the series' roles, from §11 of the series outline):
- Near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono for code.
- **Code under test** (`round_up` and the other example functions): blue #6aa9ff. **Nondeterministic values** (`kani::any()`): lilac #b39dff. **Harnesses** and Kani's own attributes and calls (`#[kani::proof]`, `kani::assume`, `#[kani::unwind]`): teal #5ec4b6. A code panel marks each line's role with a thin bar in its gutter.
- **Results:** a check that holds is green #5fd99a with ✓ (`SUCCESS`, `SATISFIED`); a failed one red #ff6b6b with ✗ (`FAILURE`, `UNSATISFIABLE`); `UNREACHABLE` and `UNDETERMINED` amber #ffbf5e with "?".
- **Assumptions and bounds** are gold #ffbf5e (same hex as amber; the "?" glyph tells a status apart). **Cover properties** are rose #ee8fd8. **`-Z` features** are orange #e08a5b with a small padlock.
- The ATC world is drawn in the same palette, thin-lined and flat: scopes are dark discs with a faint slate rim, strips are slim slate cards. No people, no aircraft drawings beyond a small blip or a flat silhouette.

**Recurring elements** (not counted as any slide's device):
1. **The code panel** with role gutter bars, `round_up` in it more often than not (S0-1 to S1-4, S3-1, S4-4 to S4-6, S5-5).
2. **The lilac cloud** of possible inputs flowing into a function, and a red value picked out of it as a counterexample (S0-1, S0-2, S1-1, S4-4, S7-1).
3. **The CBMC machine and its verdict readout:** a slate-grey (#9aa3b5) box labelled CBMC, with a smaller SAT box inside when the narration says "solver". The harness and the code it calls go in; the readout shows `VERIFICATION:- SUCCESSFUL` or `FAILED` on a one-line display, green or red.
4. **The strip bay:** each check drawn as a slim flight strip (`Check N: name`, status, description), racked in a bay at the side of the screen. It first fills in S1-3, where each operator files its strip, and holds the report on every slide that shows one.
5. **The countdown ring**, top-right, 4 s, on the three pause beats only.

**Running examples:**
- **`round_up`** (invented for the video, labelled *for example*): rounds `x` up to the next multiple of `align`, with a two-case unit test and a harness `check_round_up` (S0, S1, S3); its fixed `Option` version (S1-4, S2, S6-2); the over-constrained `check_round_up_small` (S4-4 to S4-6, S5-5).
- **The status examples:** `success_example`, `failure_example`, `unreachable_example`, `undetermined_example` with `unsupp` (S4).
- **The cover examples:** `cover_satisfied_example`, `cover_unsatisfiable_example`, `cover_unreachable_example` (S5).
- **The `align` package:** `round_up` in `src/lib.rs` with a test module and `#[cfg(kani)] mod verification` holding `check_round_up` and `check_align_one` (S2, S6-2); the `testsflag` package with `check_double` (S2-3).

**Pause beats (4 s countdown ring each):**
1. **S4.2, An assert behind an `if`.**
   ```rust
   #[kani::proof]
   fn unreachable_example() {
       let x = 5;
       let y = x + 2;
       if x > y {
           assert!(x < 8);
       }
   }
   ```
   *What status does Kani give `assert!(x < 8)`?* *(`UNREACHABLE`, and the harness passes: `Check 2: unreachable_example.assertion.2` · `UNREACHABLE` · `"assertion failed: x < 8"`; `** 0 of 2 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. 5 is never greater than 7, so no execution reaches the assert.)*
2. **S4.4, A harness that asks too much.**
   ```rust
   #[kani::proof]
   fn check_round_up_small() {
       let x: u32 = kani::any();
       let align: u32 = kani::any();
       kani::assume(align > 0 && align < 8);
       kani::assume(x < 100 && x > 1000);
       let r = round_up(x, align);
       assert!(r >= x);
   }
   ```
   *`round_up` still has its overflow bug. What is the verdict?* *(SUCCESSFUL, with nothing actually checked: `round_up.assertion.1`–`.4` and `check_round_up_small.assertion.1` are `UNREACHABLE`, the two checker-level checks `SUCCESS`; `** 0 of 7 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`. No `x` is both below 100 and above 1000.)*
3. **S5.3, One character from five bytes?**
   ```rust
   #[kani::proof]
   #[kani::unwind(6)]
   fn cover_unsatisfiable_example() {
       let bytes: [u8; 5] = kani::any();
       let s = std::str::from_utf8(&bytes);
       if let Ok(s) = s {
           kani::cover!(s.chars().count() <= 1);
       }
   }
   ```
   *Five bytes of valid UTF-8, read as one character or none. SATISFIED or UNSATISFIABLE?* *(`UNSATISFIABLE`; a UTF-8 character is at most 4 bytes, so 5 valid bytes are at least 2 characters. `Check 67: cover_unsatisfiable_example.cover.1` · `UNSATISFIABLE`; it took Kani a few minutes.)*

---

## S0. Cold open (~1.4 min) *[pp. 9, 11]*

**S0.1: It passes its test**
- A small function, `round_up(x, align)`, rounds `x` up to the next multiple of `align`: 10 ⇒ 16, 16 ⇒ 16. A unit test checks both cases and passes.
- But `x` and `align` can each be any `u32`: 4,294,967,296 values each, about eighteen billion billion pairs. The test tried two.
- A test tries the inputs you think of; this video is about a tool that checks all of them.
  ```rust
  /// Round `x` up to the next multiple of `align`.
  fn round_up(x: u32, align: u32) -> u32 {
      (x + align - 1) / align * align
  }

  #[test]
  fn rounds_up() {
      assert_eq!(round_up(10, 8), 16);
      assert_eq!(round_up(16, 8), 16);
  }
  ```
  `rustc --test`: `test result: ok. 1 passed; 0 failed`.

*Voiceover (recorded, F01, 33.2 s; cues s1 9.84 · s2 14.00 · s3 27.52):*
> Here's a small Rust function. round-up rounds x up to the next multiple of align: ten rounds up to sixteen, and sixteen stays sixteen. {s1} A test checks both cases, and it passes. Ship it? {s2} Look at what goes in, though. x can be any u-thirty-two, and so can align. That's over four billion values each, so about eighteen billion billion pairs. The test tried two. {s3} A test tries the inputs you think of. This video is about a tool that checks all of them.

*Animation, slide S0-1 · It passes its test*
- The code panel (recurring 1) sets in with blue `round_up`, labelled *for example*. On "ten" (5.92 s) a small chip `10 ⇒ 16` clips to its right; on "sixteen" (7.92 s) a second, `16 ⇒ 16`.
- s1 (9.84 s): the `#[test]` types in below. On "passes" (12.00 s) a terminal strip prints `test result: ok. 1 passed; 0 failed` in green.
- **The device: the airspace of all inputs, with `gridlines`, the video's only one.** s2 (14.00 s): the panel slides left and a square plane opens beside it, axes labelled on "x" (15.84 s) `x: u32` and on "align" (18.88 s) `align: u32`, each 0 … 4294967295. On "billion" (20.64 s) `gridlines` cuts the plane into cells and its `gridSize` falls from 240 px towards 2 px, the cells multiplying; by "pairs" (24.48 s) the lines are too fine to see and the plane reads as an even haze, under a counter *4,294,967,296 × 4,294,967,296 pairs*. The effect is off by 25.5 s.
- On "two" (26.64 s) two tiny blips light in the bottom-left corner of the plane, at `(10, 8)` and `(16, 8)`, each with a thin leader line so it can be found: *what the test tried*.
- s3 (27.52 s): on "all" (32.40 s) the whole plane fills lilac at once: the cloud of inputs (recurring 2), first appearance.

**S0.2: Kani checks every input**
- The tool is Kani. A proof harness, written below the test, looks like a test, but `x` and `align` come from `kani::any()`, which stands for every `u32` at once.
- `kani round_up.rs` hands the harness and the code it calls to a checker called CBMC. Verdict: FAILED, with three ways that one line goes wrong. One input that does it: `align = 0`.
- No check was written for any of these, and nothing was run. This video is about reading what Kani tells you.
  ```rust
  #[kani::proof]
  fn check_round_up() {
      let x: u32 = kani::any();
      let align: u32 = kani::any();
      let r = round_up(x, align);
      assert!(r >= x);
  }
  ```
  ```
  Failed Checks: attempt to add with overflow
  Failed Checks: attempt to subtract with overflow
  Failed Checks: attempt to divide by zero
  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F02, 50.2 s; cues s1 2.08 · s2 17.12 · s3 25.04 · s4 37.36 · s5 47.28):*
> That tool is Kani. {s1} Below the test, write a proof harness. It looks like a test, but x and align come from kani any, which stands for every u-thirty-two at once. It calls round-up and asserts the result is at least x. {s2} Run kani on the file. Kani hands the harness, and the code it calls, to a checker called C-B-M-C. {s3} A few seconds later: verification failed. Three things can go wrong in that one line: an add that overflows, a subtract that overflows, and a divide by zero. {s4} Here's one input that does it: align equals zero. You wrote no check for any of these. Kani found all three, without running the code. {s5} This video is about reading what Kani tells you.

*Animation, slide S0-2 · Kani checks every input*
- s1 (2.08 s): the teal harness types in under the test. On "kani" (8.56 s) both `kani::any()` calls glow lilac and the lilac plane of S0-1, shrunk to a small cloud, pours into them; on "asserts" (14.56 s) the `assert!(r >= x)` line gets its teal gutter bar.
- s2 (17.12 s): a terminal line `$ kani round_up.rs`. On "checker" (22.44 s) the CBMC machine (recurring 3) slides in and the harness and `round_up` panels feed into its intake.
- **The device: a split-flap departure board** over the machine. s3 (25.04 s): on "failed" (27.60 s) the readout turns red, `VERIFICATION:- FAILED`. On "add" (32.24 s), "subtract" (34.16 s) and "divide" (36.00 s) one row of the board clatters through its letters and settles, red: `attempt to add with overflow`, `attempt to subtract with overflow`, `attempt to divide by zero`.
- s4 (37.36 s): on "align" (39.60 s) one red value is picked out of the cloud and held under the board: `align = 0`. On "running" (45.92 s) a small grey caption: *nothing was run*.
- s5 (47.28 s): on "reading" (48.64 s) the board flips one last time, all rows at once, to the title **Read the Verdict**, with the subtitle *using Kani, and reading its results*. No series line.

---

## S1. A proof harness (~2.8 min) *[p. 11]*

**S1.1: A harness looks like a test**
- Side by side: a test marked `#[test]`, a proof harness marked `#[kani::proof]`. Same shape: set up inputs, call the code, assert something.
- The difference is where the inputs come from: the test picks two values of `x`; the harness takes `x` from `kani::any()`, every `u32` there is.
- Just as `cargo test` finds and runs every test in a crate, Kani finds every harness and checks it. A harness is a test whose inputs are every value.

*Voiceover (recorded, F03, 36.4 s; cues s1 15.04 · s2 25.92 · s3 33.16):*
> Put the two side by side. On the left, a test, marked with the test attribute. On the right, a proof harness, marked with the kani proof attribute. Same shape: set up some inputs, call the code, assert something. {s1} The difference is where the inputs come from. The test picks two values of x. The harness takes x from kani any, so it covers every u-thirty-two there is. {s2} And just as cargo test finds and runs every test in a crate, Kani finds every harness, and checks it. {s3} A harness is a test whose inputs are every value.

*Animation, slide S1-1 · A harness looks like a test*
- On "left" (2.32 s) the blue-labelled `#[test] fn rounds_up()` panel sets in; on "right" (6.00 s) the teal `#[kani::proof] fn check_round_up()` beside it. On "Same" (10.32 s) three dotted rails run across both panels at the lines that match: *set up* on "set" (11.44 s), *call* on "call" (12.68 s), *assert* on "assert" (13.72 s).
- s1 (15.04 s): the rails fade and a `u32` ruler lies under each panel. On "two" (18.88 s) two small lamps light on the left ruler, at 10 and 16. On "kani" (22.00 s) the right ruler starts to fill lilac from the `kani::any()` line down, and by "every" (23.76 s) it is full end to end.
- **The device: a radar sweep that finds harnesses.** s2 (25.92 s): the panels shrink and a radar scope opens, a crate's items scattered on it as faint blips. On "cargo" (26.48 s) a grey sweep line turns once and each `#[test]` blip it passes lights grey. On "Kani" (30.00 s) the sweep turns teal for a second pass, and now the `#[kani::proof]` blips light; on "checks" (32.08 s) each teal blip draws a slim strip tag beside it, the first sight of the strip bay's strips.
- s3 (33.16 s): the scope dims under one line, *A harness is a test whose inputs are every value.* On "every" (35.36 s) the word *every* turns lilac.

**S1.2: kani::any(): every value at once**
- `kani::any()` doesn't pick a number: its value stands for every `u32` at once, from 0 to 4294967295. Not a random value: every value.
- That is the difference from property testing, which runs the code on a few hundred random inputs. Kani doesn't sample.
- It doesn't run the code at all. It turns the harness and everything it calls into one logical question, and a solver inside CBMC answers it: no input breaks it, or here's one that does.

*Voiceover (recorded, F04, 38.6 s; cues s1 2.08 · s2 10.00 · s3 13.20 · s4 22.60):*
> Look closer at kani any. {s1} It doesn't pick a number. The value it returns stands for every u-thirty-two at once, from zero up to the largest. {s2} Not a random value. Every value. {s3} If you've used property testing, this is the difference. A property test runs your code on a few hundred random inputs. Kani doesn't sample. {s4} In fact, it doesn't run the code at all. It turns the harness, and everything it calls, into one big logical question, and a solver inside C-B-M-C answers it. The answer is either: no input breaks it. Or: here's one that does.

*Animation, slide S1-2 · kani::any(): every value at once*
- The line `let align: u32 = kani::any();` alone, large. s1 (2.08 s): on "pick" (2.72 s) a one-digit reel under the call spins and stops on `37`; on "number" (3.16 s) the `37` is struck through. On "every" (5.68 s) the value box under `kani::any()` stretches into a ruler, and on "largest" (8.96 s) its right end is labelled `4294967295`.
- s2 (10.00 s): on "random" (10.32 s) a small die beside the ruler is crossed out; on "Every" (11.68 s) the whole ruler fills lilac in a single frame, not a sweep.
- s3 (13.20 s): a second, grey ruler slides in above, *property test*. On "few" (18.80 s) about three hundred one-pixel specks dust it at random, with a caption *300 of 4,294,967,296* (*illustration*). On "sample" (21.68 s) the gaps between the specks, nearly the whole ruler, pulse once.
- **The device: the code bends into a question mark.** s4 (22.60 s): on "run" (23.68 s) a grey play button is crossed out. On "question" (29.52 s) the harness and `round_up` lines, small, bend along a path (`interpolatePath`) into the outline of one large "?". On "solver" (30.64 s) the "?" drops into the SAT box inside the CBMC machine (recurring 3).
- Two answer lamps under the machine: on "no" (35.04 s) the green one, *no input breaks it*; on "here's" (37.28 s) the red one, with a single red value beside it, *here's one that does*.

**S1.3: What gets checked**
- The harness has one assert, yet three checks failed: Kani adds a check of its own wherever Rust could panic. In `round_up`: the `+` and `-` can overflow, the `/` can divide by zero (it gets a few checks of its own), the `*` could overflow but never does here.
- With the harness's assert, seven checks: three fail, the rest hold, including yours: whenever `round_up` returns at all, the result is at least `x`.
- Arithmetic overflow, division by zero, an index out of bounds, an `unwrap` on `None`, and your own asserts: each becomes a check, and the harness passes only if every check does.
  ```
  round_up.assertion.1           FAILURE  "attempt to add with overflow"
  round_up.assertion.2           FAILURE  "attempt to subtract with overflow"
  round_up.assertion.3           FAILURE  "attempt to divide by zero"
  round_up.arithmetic_overflow.1 SUCCESS  "attempt to divide by zero"
  round_up.division-by-zero.1    SUCCESS  "division by zero"
  round_up.assertion.4           SUCCESS  "attempt to multiply with overflow"
  check_round_up.assertion.1     SUCCESS  "assertion failed: r >= x"
  ```
  (The seven checks of the `round_up.rs` run, one per line; on screen each is its own strip.)

*Voiceover (recorded, F05, 44.5 s; cues s1 5.36 · s2 10.48 · s3 11.92 · s4 16.08 · s5 20.00 · s6 31.44):*
> So where did three failures come from, when the harness has just one assert? {s1} Kani adds a check of its own wherever Rust could panic. The plus can overflow. {s2} So can the minus. {s3} The divide can divide by zero, and it gets a few checks of its own. {s4} The multiply could overflow too, though here it never does. {s5} And then there's your assert. Seven checks in all. Three fail. The rest hold, including yours: whenever round-up returns at all, the result is at least x. {s6} So: arithmetic overflow, division by zero, an index out of bounds, an unwrap on None, and your own asserts. Each one becomes a check, and the harness passes only if every check does.

*Animation, slide S1-3 · What gets checked*
- `round_up`'s body line large, `(x + align - 1) / align * align`, over the harness's `assert!(r >= x);`. On "one" (3.92 s) a small teal "1" tags the assert. An empty strip bay (recurring 4) stands at the right.
- **The device: each operator files its own flight strip.** On "plus" (8.88 s) the `+` lights and a strip slides out of it along a thin track into the bay: `round_up.assertion.1 · "attempt to add with overflow"`. On "minus" (10.96 s) the `-` files `round_up.assertion.2`. On "divide" (12.00 s) the `/` files `round_up.assertion.3`, and on "few" (14.56 s) two more strips peel off behind it: `round_up.arithmetic_overflow.1` and `round_up.division-by-zero.1`. On "multiply" (16.24 s) the `*` files `round_up.assertion.4`; on "never" (18.92 s) a faint caption under it, *never overflows here*.
- s5 (20.00 s): on "assert" (21.24 s) the harness's assert files the seventh strip, `check_round_up.assertion.1`, with a teal edge. Statuses arrive in the bay: on "Three" (23.60 s) the add, subtract and first divide strips turn red ✗; on "rest" (24.88 s) the other four green ✓; on "yours" (26.24 s) the teal-edged strip brightens.
- s6 (31.44 s): five category tabs light along the top of the bay, one per phrase: on "arithmetic" (32.08 s) *overflow*, on "division" (33.52 s) *divide by zero*, on "index" (34.96 s) *index out of bounds*, on "unwrap" (36.64 s) *`unwrap` on `None`*, on "own" (38.32 s) *your asserts*. On "every" (43.20 s) a thin bracket closes round all seven strips: *passes only if every check does*.

**S1.4: Fix it, then narrow it**
- A fixed `round_up` returns an `Option`: `None` if `align` is zero or the add would overflow. The harness asserts only when there is a result, and adds a second claim, `r - x < align`. Kani: thirteen checks, none failed, SUCCESSFUL; the new subtraction got its own overflow check, and it passed.
- `kani::assume(c)` keeps only the executions where `c` is true. Assume `align` is between 1 and 7, and the cloud of `align` values shrinks to seven: only inputs that get past an assume are checked.
- Loops are unrolled up to a bound you can set, and Kani says when the bound wasn't enough.
  ```rust
  fn round_up(x: u32, align: u32) -> Option<u32> {
      if align == 0 {
          return None;
      }
      Some(x.checked_add(align - 1)? / align * align)
  }

  #[kani::proof]
  fn check_round_up() {
      let x: u32 = kani::any();
      let align: u32 = kani::any();
      if let Some(r) = round_up(x, align) {
          assert!(r >= x);
          assert!(r - x < align);
      }
  }
  ```
  ```
   ** 0 of 13 failed
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F06, 50.5 s; cues s1 15.36 · s2 21.28 · s3 26.88 · s4 43.44):*
> Here's a fixed version. It returns an Option: None if align is zero, or if the add would overflow. The harness asserts only when there's a result, and adds a second claim: r minus x is less than align. {s1} Run Kani again. Thirteen checks, none failed: verification successful. {s2} The new subtraction, r minus x, got an overflow check of its own, and it passed. {s3} There's another way to rule inputs out: kani assume. It keeps only the executions where its condition is true. Assume align is between one and seven, and the cloud of align values shrinks to seven. Only inputs that get past an assume are checked. {s4} One more limit: loops. Kani unrolls them up to a bound you can set, and it tells you when the bound wasn't enough.

*Animation, slide S1-4 · Fix it, then narrow it*
- The `Option` version replaces `round_up`'s body in the code panel. On "None" (3.52 s) the `if align == 0 { return None; }` lines get a pale highlight; on "overflow" (6.88 s) `checked_add(align - 1)?` does. On "claim" (11.60 s) `assert!(r - x < align);` types into the harness.
- s1 (15.36 s): the panel feeds the CBMC machine. On "Thirteen" (16.96 s) the strip bay refills with thirteen slim strips, all green ✓, and a counter reads `** 0 of 13 failed`; on "successful" (20.16 s) the readout shows green `VERIFICATION:- SUCCESSFUL`.
- s2 (21.28 s): on "subtraction" (21.60 s) `r - x` in the harness is underlined, and a thin line runs from it to its own strip in the bay, `"attempt to subtract with overflow"`, which pulses green on "passed" (25.84 s).
- **The device: restricted airspace.** s3 (26.88 s): the bay slides off; a radar scope opens with the `align` values as scattered lilac blips, labelled *align: u32* (*illustration*: a handful of blips stand for all of them). On "assume" (29.68 s) the gold line `kani::assume(align > 0 && align < 8);` types into the harness. On "seven" (36.24 s) a gold sector boundary draws round a narrow wedge of the scope, *1 … 7*; on "shrinks" (38.56 s) every blip outside the wedge fades out, and seven remain, numbered 1 to 7. On "checked" (42.44 s) the wedge's edge brightens: *only these are checked*.
- **A holding pattern** (it returns in S5-2 and S7-1). s4 (43.44 s): a small gold strip at the foot of the screen. On "loops" (44.88 s) a blip flies a racetrack holding pattern; on "bound" (47.28 s) three gold lap ticks appear beside it, *unrolled up to a bound*; on "enough" (50.00 s) an amber flag rises after the last tick, *Kani says if it wasn't enough*.

---

## S2. Running Kani (~2.5 min) *[pp. 9–11]*

**S2.1: One file, or a whole package**
- Kani installs as a cargo plugin, with two commands: `cargo install --locked kani-verifier`, then `cargo kani setup`.
- `kani <file>.rs` builds one file and checks every harness in it: handy for small examples. `cargo kani` works on a package like `cargo test`: it builds the crate with its dependencies and finds every harness instead of every test.
- In the `align` package it finds two harnesses inside `mod verification`; their names carry the module path.
  ```
  Checking harness verification::check_align_one...
  …
  Checking harness verification::check_round_up...
  …
  Complete - 2 successfully verified harnesses, 0 failures, 2 total.
  ```

*Voiceover (recorded, F07, 33.8 s; cues s1 3.84 · s2 12.56 · s3 23.92):*
> Kani installs as a cargo plugin, with two commands. {s1} Then there are two ways to run it. kani on a single file builds that file and checks every harness in it. Handy for small examples. {s2} For a real project, run cargo kani in the package. It works like cargo test: it builds the crate with its dependencies, and it finds every harness instead of every test. {s3} In this package it found two harnesses, both inside a module called verification, so their names carry the module path. Two verified, no failures.

*Animation, slide S2-1 · One file, or a whole package*
- A grey strip at the top. On "two" (2.56 s) the two install commands set into it, `cargo install --locked kani-verifier` · `cargo kani setup`, and stay dim.
- s1 (3.84 s): left half. On "single" (6.72 s) one file icon, `round_up.rs`, with `$ kani round_up.rs` under it; on "every" (9.20 s) the harness inside it lights teal, *one file, every harness in it*.
- s2 (12.56 s): right half. On "package" (15.44 s) a package folder opens, `Cargo.toml` and `src/`; behind `$ cargo kani` sits a faint `$ cargo test`, which slides away on "test" (17.44 s). On "dependencies" (19.88 s) two small dependency crates clip under the package.
- **The device: module paths as call signs.** s3 (23.92 s): on "two" (25.32 s) the two `Checking harness …` lines print. On "path" (30.56 s) the prefix `verification::` lifts off both names and resettles as a highlighted code in front of each, the way an airline code sits in front of a flight number: *module path · harness name*.
- On "Two" (31.44 s) the closing line prints: `Complete - 2 successfully verified harnesses, 0 failures, 2 total.`

**S2.2: Where harnesses live**
- The package's `src/lib.rs`: `round_up`, a test module, and a module of harnesses.
- A plain `cargo build` has never heard of the `kani` crate, so the harnesses sit behind `#[cfg(kani)]`, the way tests sit behind `#[cfg(test)]`. In a normal build they simply aren't there.
- Under `cargo kani`, `cfg(kani)` is set for the crate and its dependencies, and Kani injects its own `kani` crate, so `kani::any()` and `#[kani::proof]` resolve. Build scripts and procedural macros get `cfg(kani_host)` instead, because they run while the crate is being built.
  ```rust
  pub fn round_up(x: u32, align: u32) -> Option<u32> { … }

  #[cfg(test)]
  mod tests {
      use super::*;
      #[test]
      fn rounds_up() { … }
  }

  #[cfg(kani)]
  mod verification {
      use super::*;
      #[kani::proof]
      fn check_round_up() { … }
      #[kani::proof]
      fn check_align_one() { … }
  }
  ```

*Voiceover (recorded, F08, 43.7 s; cues s1 8.72 · s2 22.48 · s3 36.48):*
> Where do harnesses go? Here's the package's lib dot R-S: round-up, a test module, and a module of harnesses. {s1} An ordinary cargo build has never heard of the kani crate. So the harness module sits behind C-F-G kani, the same way tests sit behind C-F-G test. In a normal build it simply isn't there. {s2} Under cargo kani, the kani C-F-G is set for your crate and its dependencies, and Kani injects its own kani crate, so kani any and the proof attribute resolve. The harnesses go to the checker. {s3} Build scripts and procedural macros get a different C-F-G, kani host, because they run while the crate is being built.

*Animation, slide S2-2 · Where harnesses live*
- `src/lib.rs` builds block by block: on "round-up" (4.88 s) the blue `round_up`; on "test" (5.84 s) the grey `#[cfg(test)] mod tests`; on "harnesses" (7.44 s) the teal `#[cfg(kani)] mod verification`.
- s1 (8.72 s): a lane labelled `$ cargo build` runs from the file. On "kani" (11.12 s) a small `kani` crate icon appears outside the lane with a "?" on it. On "C-F-G" (14.32 s) the `#[cfg(kani)]` line brightens, and on "test" (18.56 s) its twin `#[cfg(test)]` pulses once.
- **The device: the harnesses keyed out, with `colorKey`, the video's only one.** On "isn't" (21.20 s) the build lane's copy of the file runs through `colorKey` with the harness teal as its key colour; similarity ramps up over about a second, and the teal module goes transparent, block and gutter, leaving blue and grey behind. A green *Finished* ticks at the lane's end. The effect is off by 22.4 s.
- s2 (22.48 s): a second lane, `$ cargo kani`, where the teal module is whole and lit. On "set" (25.56 s) a small switch `cfg(kani)` flips on over the crate, and on "dependencies" (27.16 s) over its dependency boxes. On "injects" (28.68 s) the `kani` crate slides into the lane, tag *injected*; on "resolve" (32.96 s) red squiggles under `kani::any()` and `#[kani::proof]` clear. On "checker" (35.36 s) the module flows into the CBMC machine.
- s3 (36.48 s): on "scripts" (36.92 s) a `build.rs` box and a proc-macro box dock beside the lane; on "host" (40.76 s) each gets a small tag `cfg(kani_host)`, and on "built" (43.04 s) a thin arrow shows them running before the crate.

**S2.3: Two things that trip people up**
- Since Rust 1.80 the compiler checks `cfg` names, and it has never heard of `kani`: `cargo build` warns `` unexpected `cfg` condition name: `kani` ``. Declaring it in `Cargo.toml` makes the warning go away.
- A harness inside a `#[cfg(test)]` module: plain `cargo kani` doesn't build in test mode, so it finds no harnesses. `cargo kani --tests` builds with `cfg(test)` set, finds `tests::check_double`, and verifies it.
  ```toml
  [lints.rust]
  unexpected_cfgs = { level = "warn", check-cfg = ['cfg(kani)'] }
  ```
  ```
  $ cargo kani
  No proof harnesses (functions with #[kani::proof]) were found to verify.
  ```

*Voiceover (recorded, F09, 38.9 s; cues s1 2.16 · s2 15.28 · s3 23.04 · s4 32.32):*
> Two things trip people up. {s1} First: since Rust one point eighty, the compiler checks C-F-G names, and it has never heard of kani. So cargo build warns: unexpected C-F-G condition name, kani. {s2} The fix goes in Cargo dot toml. Tell the lint that kani is an expected C-F-G, and the warning goes away. {s3} Second: a harness inside a C-F-G test module. Plain cargo kani doesn't build in test mode, so it finds no harnesses at all. {s4} Add dash dash tests. Now it builds with C-F-G test set, finds the harness, and verifies it.

*Animation, slide S2-3 · Two things that trip people up*
- **The device, first half: a transponder roll call.** s1 (2.16 s): on "eighty" (4.32 s) a chip `Rust 1.80` sets in the corner. On "checks" (5.76 s) the compiler sends a ping to each `cfg` name in `src/lib.rs`: `cfg(test)` answers with a green code; on "kani" (8.72 s) `cfg(kani)` gives no answer, and its blip shows "?". On "warns" (10.64 s) the yellow warning prints under it, `` warning: unexpected `cfg` condition name: `kani` ``, with its caret on `#[cfg(kani)]`.
- s2 (15.28 s): on "Cargo" (16.16 s) a `Cargo.toml` card slides up with the two-line `[lints.rust]` entry. On "expected" (19.20 s) `cfg(kani)` is pinged again and answers with a code of its own; on "away" (21.60 s) the warning line fades.
- **Second half: a hangar door.** s3 (23.04 s): `#[cfg(test)] mod tests` is drawn as a hangar with its door down, the teal `check_double` harness inside. On "Plain" (27.04 s) `$ cargo kani`; on "no" (30.56 s) the amber line `No proof harnesses (functions with #[kani::proof]) were found to verify.`
- s4 (32.32 s): on "tests" (33.84 s) `--tests` is added to the command. On "set" (36.40 s) the door rolls up; on "harness" (37.20 s) `tests::check_double` rolls out; on "verifies" (38.08 s) a green ✓ beside it.

**S2.4: Flags, and their defaults**
- `--harness <name>` checks one harness by name: here only `check_align_one` runs.
- `--default-unwind <n>` sets a loop bound for every harness; `--tests` builds in test mode; `cargo kani --help` lists the rest.
- Any flag can live in `Cargo.toml` as a default, under `[package.metadata.kani.flags]`, with the same name as on the command line; a plain `cargo kani` picks it up.
  ```
  $ cargo kani --harness check_align_one
  Checking harness verification::check_align_one...
  …
  Complete - 1 successfully verified harnesses, 0 failures, 1 total.
  ```
  ```toml
  [package.metadata.kani.flags]
  default-unwind = "1"
  ```

*Voiceover (recorded, F10, 34.8 s; cues s1 2.56 · s2 10.56 · s3 22.48):*
> A few flags work with both commands. {s1} dash dash harness checks one harness by name, instead of all of them. Here, only check align one runs. {s2} dash dash default unwind sets a loop bound for every harness. dash dash tests builds in test mode. And cargo kani dash dash help lists the rest. {s3} Any of these can also live in Cargo dot toml as a default, under package dot metadata dot kani dot flags, with the same name as on the command line. Then a plain cargo kani picks them up.

*Animation, slide S2-4 · Flags, and their defaults*
- s1 (2.56 s): a terminal, `$ cargo kani --harness check_align_one`. On "name" (5.20 s) `check_align_one` highlights; on "runs" (9.52 s) the output prints down to the `Complete - 1 …` line, while `check_round_up`, drawn dim beside the terminal, is never sent.
- s2 (10.56 s): a flag card builds beside the terminal, one row at a time: on "default" (11.28 s) `--default-unwind <n>` in gold, *loop bound*; on "tests" (15.92 s) `--tests`, *build with cfg(test)*; on "help" (20.32 s) `cargo kani --help`, *the rest*.
- **The device: a flag that keeps its name.** s3 (22.48 s): on "Cargo" (24.08 s) a `Cargo.toml` card appears; on "flags" (28.96 s) its header types, `[package.metadata.kani.flags]`. On "same" (30.08 s) the token `--default-unwind 1` lifts off the flag card, its `--` drops away, and it lands in the TOML as `default-unwind = "1"`, the name unchanged.
- On "picks" (33.92 s) a bare `$ cargo kani` appears, and a thin gold line runs from the TOML entry into it.

---

## S3. Reading a report (~1.2 min) *[pp. 13, 17]*

**S3.1: Anatomy of a check**
- For each harness Kani prints a list of results, one block per check, each with the same four lines.
- The check's number in this run and its name: the function where the check sits, the kind of check, a counter. This one lives in `round_up`, not in the harness.
- The status is the answer (here `FAILURE`); the description says what was checked; the location gives file, line and column. Of the four, the status is the one that matters.
  ```
  Check 2: round_up.assertion.1
           - Status: FAILURE
           - Description: "attempt to add with overflow"
           - Location: round_up.rs:3:6 in function round_up
  ```

*Voiceover (recorded, F11, 37.4 s; cues s1 10.72 · s2 21.84 · s3 26.00 · s4 30.64):*
> Now, reading what comes back. For each harness, Kani prints a list of results, one block per check, and every block has the same four lines. {s1} First, the check's number in this run, and its name: the function where the check sits, the kind of check, and a counter. This one lives in round-up, not in the harness. {s2} Then the status. That's the answer: here, failure. {s3} The description says what was checked: attempt to add with overflow. {s4} And the location: file, line and column. Of the four lines, the status is the one that matters.

*Animation, slide S3-1 · Anatomy of a check*
- `RESULTS:` scrolls past as a column of check blocks. On "four" (9.28 s) one block, the add-overflow check, lifts out and enlarges to fill the left half; the others fade.
- s1 (10.72 s): on "number" (11.76 s) `Check 2:` gets a tag, *its number in this run*. The name splits into three labelled parts: on "function" (14.56 s) `round_up`, on "kind" (16.48 s) `assertion`, on "counter" (17.92 s) `.1`. On "harness" (20.80 s) a grey tag `check_round_up` slides up beside the name and is struck through: *not the harness*.
- s2 (21.84 s): on "status" (22.64 s) `Status: FAILURE` turns red with ✗, tag *the answer*. s3 (26.00 s): on "description" (26.64 s) the description line gets its tag, *what was checked*.
- **The device: the location as coordinates, with `xyTranslate`, the video's only one.** s4 (30.64 s): on "location" (31.36 s) a small window opens on the right with `round_up.rs` inside it and a fixed crosshair at its centre. On "line" (32.80 s) `xyTranslate` shifts the file vertically until line 3 sits under the crosshair; on "column" (33.44 s) it shifts horizontally until column 6 does, the start of `x + align`. The window reads *3:6*.
- On "status" (35.92 s) the other three lines dim and the status line stays bright.

**S3.2: Three levels of verdict**
- At the bottom, the checks: seven here, three failed. One failed check fails the harness; its summary counts them, `** 3 of 7 failed`, and ends with the verdict, `VERIFICATION:- FAILED`.
- After every harness has run, the last line counts harnesses: `Complete - 0 successfully verified harnesses, 1 failures, 1 total.`
- As a shortcut, a failing harness lists its failed checks again, just before the verdict, with file and line. If you read nothing else, read those.
  ```
  Failed Checks: attempt to add with overflow
   File: "round_up.rs", line 3, in round_up
  Failed Checks: attempt to subtract with overflow
   File: "round_up.rs", line 3, in round_up
  Failed Checks: attempt to divide by zero
   File: "round_up.rs", line 3, in round_up

  VERIFICATION:- FAILED
  …
  Manual Harness Summary:
  Verification failed for - check_round_up
  Complete - 0 successfully verified harnesses, 1 failures, 1 total.
  ```

*Voiceover (recorded, F12, 34.6 s; cues s1 2.64 · s2 17.12 · s3 24.80):*
> Statuses roll up in three levels. {s1} At the bottom, the checks: seven here, and three of them failed. One failed check fails the harness. Its summary counts them, three of seven failed, and ends with the verdict: verification failed. {s2} After every harness has run, the last line counts harnesses: zero verified, one failure, one total. {s3} And as a shortcut, a failing harness lists its failed checks again, just before the verdict, with file and line. If you read nothing else, read those.

*Animation, slide S3-2 · Three levels of verdict*
- s1 (2.64 s): on "seven" (4.80 s) the seven strips of S1-3 sit in the strip bay (recurring 4), inside a teal-rimmed tray labelled `check_round_up`; on "three" (5.84 s) the three red ones nudge forward.
- **The device: red that runs uphill.** On "fails" (8.64 s) red ink runs out of the three red strips and up the tray's rim (`interpolateColors` travelling along the rim's path) until the whole rim is red. On "three" (11.68 s) the tray's summary line counts up, `** 3 of 7 failed`; on "verification" (15.40 s) the tray's readout shows red `VERIFICATION:- FAILED`.
- s2 (17.12 s): the tray shrinks into the single slot of a run rack. On "counts" (19.76 s) the rack's last line types, `Complete - 0 successfully verified harnesses, 1 failures, 1 total.`, and its three numbers brighten in turn on "zero" (21.20 s), "one" (22.56 s) and "total" (23.92 s).
- s3 (24.80 s): back into the tray. On "again" (28.44 s) the three red descriptions slide out of their strips and stack at the tray's foot, just above the readout, as the `Failed Checks:` list with its `File:` lines. On "those" (33.84 s) the list gets a thin bright outline.

---

## S4. Four results (~3.5 min) *[pp. 13–15]*

**S4.1: Four results for a check**
- A check's status is one of four: `SUCCESS` (the property holds), `FAILURE` (it doesn't), `UNREACHABLE` (no execution ever reaches the check), `UNDETERMINED` (Kani couldn't decide).
- Success: a loop adds 1, 2 and 3, and the harness asserts the sum is 6. Failure: an array of three and an assert that its length isn't 3.
- Those two say what you'd expect; the other two are why this video exists.
  ```rust
  #[kani::proof]
  fn success_example() {
      let mut sum = 0;
      for i in 1..4 {
          sum += i;
      }
      assert_eq!(sum, 6);
  }

  #[kani::proof]
  fn failure_example() {
      let arr = [1, 2, 3];
      assert_ne!(arr.len(), 3);
  }
  ```
  ```
  Check 8: success_example.assertion.2
           - Status: SUCCESS
           - Description: "assertion failed: sum == 6"

  Check 1: failure_example.assertion.1
           - Status: FAILURE
           - Description: "assertion failed: arr.len() != 3"
  ```

*Voiceover (recorded, F13, 34.7 s; cues s1 14.32 · s2 22.64 · s3 29.92):*
> A check's status is one of four. Success: the property holds. Failure: it doesn't. Unreachable: no execution ever reaches the check. And undetermined: Kani couldn't decide. {s1} Here's success. A loop adds one, two and three, and the harness asserts that the sum is six. It is: success. {s2} And here's failure. An array of three, and an assert that its length isn't three. Failure, as you'd expect. {s3} Those two say what you'd expect. The other two are why this video exists.

*Animation, slide S4-1 · Four results for a check*
- **The device: four radar returns.** Four small scopes in a row, each drawing its status as a picture. On "Success" (2.40 s) the first shows a blip with its label attached, green ✓ `SUCCESS`; on "Failure" (5.04 s) the second, a blip flashing red, ✗ `FAILURE`; on "Unreachable" (7.04 s) the third, an empty scope that the sweep passes over, amber ? `UNREACHABLE`; on "undetermined" (11.28 s) the fourth, a blip with no label, amber ? `UNDETERMINED`. The row shrinks to a legend along the top and stays for the rest of S4.
- s1 (14.32 s): `success_example` on the left, and beside it a vertical climb bar. On "one" (16.56 s), "two" (17.08 s) and "three" (17.52 s) `sum += i` highlights and the bar climbs to 1, then 3, then 6. On "six" (19.92 s) `assert_eq!(sum, 6);` lights; on "success" (21.52 s) the strip `Check 8: success_example.assertion.2` arrives green.
- s2 (22.64 s): `failure_example` on the right. On "three" (24.72 s) `[1, 2, 3]` draws as three boxes under a brace, *len 3*; on "isn't" (26.72 s) `assert_ne!(arr.len(), 3)` lights; on "Failure" (27.92 s) the strip `Check 1: failure_example.assertion.1` arrives red.
- s3 (29.92 s): on "other" (32.16 s) the two amber scopes of the legend slide down to the centre and the green and red ones dim.

**S4.2: Pause: an assert behind an if** *(pause beat 1)*
- `unreachable_example`: `x` is 5, `y` is `x + 2`, and if `x > y` it asserts `x < 8`. What status does Kani give that assert?
- Answer: `UNREACHABLE`. 5 is never greater than 7, so no execution gets inside the `if`; the assert was never tested, and the harness still passes.
- Kani tracks reachability for asserts, overflow, out-of-bounds indexing and division by zero, and an unreachable check counts as a pass.
  ```rust
  #[kani::proof]
  fn unreachable_example() {
      let x = 5;
      let y = x + 2;
      if x > y {
          assert!(x < 8);
      }
  }
  ```
  ```
  Check 2: unreachable_example.assertion.2
           - Status: UNREACHABLE
           - Description: "assertion failed: x < 8"
  …
   ** 0 of 2 failed (1 unreachable)
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F14, 41.9 s; cues s1 16.35 · s2 16.35 · s3 32.67; gap 4.0 s at 12.36):*
> Here's a harness. x is five, y is x plus two, and if x is greater than y, it asserts that x is less than eight. What status does Kani give that assert? {s1} <gap 4> {s2} Unreachable. Five is never greater than seven, so no execution ever gets inside the if. The assert was never tested. And the harness still passes: zero of two failed, one unreachable, verification successful. {s3} Kani tracks reachability for asserts, overflow, out-of-bounds indexing and division by zero, and an unreachable check counts as a pass.

*Animation, slide S4-2 · Pause: an assert behind an if*
- The code builds line by line; on "five" (2.08 s) and "two" (4.16 s) small value tags `x = 5` and `y = 7` clip to their lines; on "eight" (8.88 s) the assert line sets. On "What" (9.84 s) the question card appears at the left: *What status does Kani give `assert!(x < 8)`?*
- Pause (12.36 s to 16.35 s): the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves, and nothing else is in that corner.
- **The device: a stop bar on the taxiway.** s2 (16.35 s): the code's left margin becomes a taxiway, and a small execution blip taxis down it. On "never" (18.43 s), at the `if`, the side taxiway towards the assert shows a lit red stop bar labelled `5 > 7: false`, and the blip rolls past it. On "inside" (21.95 s) the side taxiway is redrawn dashed, never used; on "tested" (24.43 s) the assert gets amber ? `UNREACHABLE`.
- On "zero" (27.63 s) the summary prints, `** 0 of 2 failed (1 unreachable)`; on "successful" (31.47 s) the readout shows green `VERIFICATION:- SUCCESSFUL`.
- s3 (32.67 s): four small tags set under the taxiway, one per word: on "asserts" (34.71 s), "overflow" (35.39 s), "out-of-bounds" (36.27 s) and "division" (37.79 s), under the heading *reachability tracked for*. On "pass" (41.15 s) the amber ? and a green ✓ sit side by side with an "=" between them.

**S4.3: UNDETERMINED, and a twist**
- The fourth status. A harness calls `unsupp`, a function with one line of inline assembly. Kani can't model assembly; the build warns up front that verification will fail if the construct is reachable.
- The assert after the call is `UNDETERMINED`: Kani can't say what `x` is any more.
- The twist: Kani puts a check on the unsupported code itself, `unsupported_construct`, and it fails, so the whole harness fails, with a warning that unsupported code was reached. Kani won't guess.
  ```rust
  #[kani::proof]
  fn undetermined_example() {
      let mut x = 0;
      unsupp(&mut x);
      assert!(x == 0);
  }

  fn unsupp(x: &mut u8) {
      unsafe {
          std::arch::asm!("nop");
      }
  }
  ```
  ```
  Found the following unsupported constructs:
      - TerminatorKind::InlineAsm (1)

  Verification will fail if one or more of these constructs is reachable.
  …
  Check 1: unsupp.unsupported_construct.1
           - Status: FAILURE
           - Description: "TerminatorKind::InlineAsm is not currently supported by Kani. …"
  Check 2: undetermined_example.assertion.1
           - Status: UNDETERMINED
           - Description: "assertion failed: x == 0"
  …
   ** 1 of 2 failed (1 undetermined)
  VERIFICATION:- FAILED
  ** WARNING: A Rust construct that is not currently supported by Kani was found to be reachable. Check the results for more details.
  ```

*Voiceover (recorded, F15, 38.8 s; cues s1 5.76 · s2 15.32 · s3 20.88 · s4 34.08):*
> The fourth status. This harness calls a function with one line of inline assembly. {s1} Kani can't model assembly. That line is a sealed box, and the build warns you up front: verification will fail if this construct is reachable. {s2} The assert after the call is undetermined. Kani can't say what x is any more. {s3} And here's the part that's easy to miss. Kani puts a check on the box itself, unsupported construct, and that check fails. So the whole harness fails, with a warning that unsupported code was reached. {s4} Kani won't guess. If it reaches code it can't model, the harness fails.

*Animation, slide S4-3 · UNDETERMINED, and a twist*
- The harness and `unsupp` set in; the `asm!("nop")` line is outlined. **The device: a radar shadow, with a NOTAM.** s1 (5.76 s): on "model" (6.64 s) the `asm!` line goes dark and a black shadow spreads from it over `unsupp`'s body, the area the scope can't see, labelled *sealed*. On "warns" (10.48 s) a notice card pins to the top of the screen before anything runs, in the style of a NOTAM: the two real lines `Found the following unsupported constructs: …` and `Verification will fail if one or more of these constructs is reachable.`
- s2 (15.32 s): a small execution blip, tagged `x = 0`, flies from the harness into `unsupp`. On "after" (16.04 s) it comes out of the shadow with its tag reading `x = ?`; on "undetermined" (16.96 s) the assert gets amber ? `UNDETERMINED`, and its strip arrives in the bay.
- s3 (20.88 s): on "box" (24.40 s) a red strip clips onto the shadow itself, `unsupp.unsupported_construct.1 · FAILURE · "TerminatorKind::InlineAsm is not currently supported by Kani. …"`. On "harness" (29.84 s) the summary `** 1 of 2 failed (1 undetermined)` and the red readout `VERIFICATION:- FAILED`; on "warning" (31.20 s) the `** WARNING: …` line types under it.
- s4 (34.08 s): on "guess" (34.80 s) the blip's `x = ?` tag stays a "?"; on "fails" (38.08 s) the shadow and the red readout get one shared outline.

**S4.4: Pause: a harness that asks too much** *(pause beat 2)*
- Back to the broken `round_up`, with a narrower harness: assume `align` is between 1 and 7, and assume `x` is less than 100 and greater than 1000. `round_up` still has its overflow bug. What's the verdict?
- Answer: SUCCESSFUL. The first assume narrows `align` to seven values; the second asks for an `x` below 100 and above 1000 at once. No such `x` exists, so no input gets through.
- Someone typed `&&` where they meant `||`.
  ```rust
  fn round_up(x: u32, align: u32) -> u32 {
      (x + align - 1) / align * align
  }

  #[kani::proof]
  fn check_round_up_small() {
      let x: u32 = kani::any();
      let align: u32 = kani::any();
      kani::assume(align > 0 && align < 8);
      kani::assume(x < 100 && x > 1000);
      let r = round_up(x, align);
      assert!(r >= x);
  }
  ```

*Voiceover (recorded, F16, 37.2 s; cues s1 19.07 · s2 19.07; gap 4.0 s at 15.07):*
> Back to the broken round-up, with a narrower harness. Assume align is between one and seven. And assume x is less than a hundred, and greater than a thousand. round-up still has its overflow bug. So what's the verdict? {s1} <gap 4> {s2} Successful. The first assume narrows align to seven values. The second asks for an x below a hundred and above a thousand at the same time. No such x exists, so the cloud is empty, and no input gets through. Someone typed and where they meant or.

*Animation, slide S4-4 · Pause: a harness that asks too much*
- The code panel with `round_up` (the overflowing version) and the harness, built line by line: on "seven" (5.92 s) the first gold `assume` line, on "thousand" (9.92 s) the second. On "bug" (12.72 s) a small red tag on `round_up`, *still overflows*; on "verdict" (14.48 s) the question card: *`round_up` still has its overflow bug. What is the verdict?*
- Pause (15.07 s to 19.07 s): the countdown ring in the top-right corner. Nothing else moves.
- s2 (19.07 s): on "Successful" (19.07 s) a small green readout, `VERIFICATION:- SUCCESSFUL`, sets beside the question card. On "seven" (22.59 s) the `align` stream into `round_up` thins to seven lilac dots.
- **The device: an altitude tape with two restrictions.** The `x` values are drawn as a vertical altitude tape, lilac from bottom to top, marked 0, 100, 1000, … 4294967295. On "below" (25.71 s) a gold band shades the tape from 0 to 99, *x < 100*; on "above" (26.75 s) a second gold band shades it from 1001 up, *x > 1000*. On "same" (27.99 s) the two bands slide sideways onto one track, and where they would overlap there is nothing: no altitude is in both. On "empty" (31.63 s) the lilac drains out of the tape entirely, and the stream into `round_up` stops.
- On "and" (35.39 s) the `&&` in the second assume gets a gold ring; on "or" (36.43 s) a faint `||` appears above it, not yet swapped in.

**S4.5: Green, for broken code**
- The report: five checks unreachable (the add, the subtract, the divide, the multiply, and the harness's own assert). Two more come from the checker itself and say `SUCCESS`; Kani doesn't track whether those are reachable.
- Zero of seven failed, five unreachable, and the verdict is green, for a function known to be broken.
- Nothing reached the checks, so nothing failed. A passing harness only tells you about the inputs that got through.
  ```
  round_up.assertion.1               UNREACHABLE  "attempt to add with overflow"
  round_up.assertion.2               UNREACHABLE  "attempt to subtract with overflow"
  round_up.assertion.3               UNREACHABLE  "attempt to divide by zero"
  round_up.assertion.4               UNREACHABLE  "attempt to multiply with overflow"
  check_round_up_small.assertion.1   UNREACHABLE  "assertion failed: r >= x"
  round_up.arithmetic_overflow.1     SUCCESS      "attempt to divide by zero"
  round_up.division-by-zero.1        SUCCESS      "division by zero"
   ** 0 of 7 failed (5 unreachable)
  VERIFICATION:- SUCCESSFUL
  Complete - 1 successfully verified harnesses, 0 failures, 1 total.
  ```
  (One line per check; on screen each is its own strip.)

*Voiceover (recorded, F17, 29.4 s; cues s1 1.44 · s2 8.88 · s3 15.60 · s4 22.88):*
> Here's the report. {s1} Five checks are unreachable: the add, the subtract, the divide, the multiply, and your own assert. {s2} Two more come from the checker itself, and they say success. Kani doesn't track whether those are reachable. {s3} Zero of seven failed, five unreachable, and the verdict is green, for a function we know is broken. {s4} Nothing reached the checks, so nothing failed. A passing harness only tells you about the inputs that got through.

*Animation, slide S4-5 · Green, for broken code*
- s1 (1.44 s): the operators in `round_up`'s body take amber "?" marks one at a time: on "add" (3.60 s) the `+`, on "subtract" (4.32 s) the `-`, on "divide" (5.48 s) the `/`, on "multiply" (6.16 s) the `*`; on "assert" (8.04 s) the harness's assert. Each mark drops an amber `UNREACHABLE` strip into the bay.
- s2 (8.88 s): on "checker" (9.92 s) two green strips arrive, `round_up.arithmetic_overflow.1` and `round_up.division-by-zero.1`, each with a small slate CBMC tag, *from the checker*. On "reachable" (14.48 s) a grey note under them: *reachability not tracked*.
- s3 (15.60 s): on "Zero" (15.60 s) the summary `** 0 of 7 failed (5 unreachable)`; on "green" (19.68 s) the readout turns green, `VERIFICATION:- SUCCESSFUL`, with the `Complete - 1 …` line; on "broken" (21.84 s) the red *still overflows* tag from S4-4 returns on `round_up`.
- **The device: the reach trace.** s4 (22.88 s): a warm light runs down the harness line by line, marking where executions go. On "reached" (23.24 s) it stops dead at the second `assume`: every line below it, and all of `round_up`, stays unlit. On "through" (29.00 s) a thin outline closes round the lit part only, captioned *the inputs that got through: none*.

**S4.6: Two kinds of empty success**
- Two ways to get a green verdict without testing anything: an unreachable check behind a condition that's never true, and an over-constrained harness whose assumes rule out every input.
- Both pass, and both test nothing. They show up in the summary as unreachable checks, so read that count.
- A better fix: ask Kani a different kind of question. Not "can this fail?" but "can this happen?"

*Voiceover (recorded, F18, 29.5 s; cues s1 4.32 · s2 8.48 · s3 13.44 · s4 21.36):*
> So there are two ways to get a green verdict without testing anything. {s1} An unreachable check, behind a condition that's never true. {s2} And an over-constrained harness, whose assumes rule out every input. {s3} Both pass, and both test nothing. They show up in the summary as unreachable checks, so read that count. {s4} There's a better fix, though: ask Kani a different kind of question. Not, can this fail? But, can this happen?

*Animation, slide S4-6 · Two kinds of empty success*
- Two small panels, each with a green readout. s1 (4.32 s): on "unreachable" (4.56 s) the left one fills with S4-2's taxiway in miniature (a callback); on "never" (7.28 s) its red stop bar lights.
- s2 (8.48 s): on "over-constrained" (9.04 s) the right one fills with S4-4's altitude tape in miniature (a callback); on "every" (12.08 s) its two gold bands meet over nothing.
- **The device: green with nothing in it, with `contrast`, the video's only one.** s3 (13.44 s): on "nothing" (15.52 s) both panels, green readouts included, run through `contrast` with `amount` falling from 1 to 0 over about a second: they go flat grey, two pictures that carry no information. On "summary" (17.36 s) each panel's summary line rises out of the grey on its own layer at full colour, `** 0 of 2 failed (1 unreachable)` and `** 0 of 7 failed (5 unreachable)`; on "count" (20.32 s) the two `unreachable` counts get amber rings. The effect is off by 21.2 s, and the panels fade.
- s4 (21.36 s): on "question" (24.80 s) two cards slide up: on "fail" (26.88 s) a teal `assert!` card, *can this fail?*; on "happen" (28.80 s) a rose card beside it, *can this happen?*

---

## S5. Cover properties (~3.0 min) *[pp. 15–17]*

**S5.1: Can this happen?**
- `kani::cover!(c)` asks the other question. An assert asks whether any input breaks a condition; a cover asks whether any execution reaches this point with the condition true. Kani answers with an example, or a proof that there is none.
- A cover has its own results: `SATISFIED` (Kani found an execution that gets there), `UNSATISFIABLE` (it proved none can), `UNREACHABLE` (the cover itself is never reached), `UNDETERMINED`.
- An unsatisfiable or unreachable cover can mean your harness isn't checking what you think it is.

*Voiceover (recorded, F19, 37.8 s; cues s1 6.24 · s2 15.60 · s3 32.00):*
> That's what kani cover is for. An assert asks whether any input breaks a condition. {s1} A cover asks whether any execution reaches this point with the condition true. Kani answers with an example, or a proof that there is none. {s2} A cover has its own results. Satisfied: Kani found an execution that gets there. Unsatisfiable: it proved that none can. Unreachable: the cover itself is never reached. And undetermined, as before. {s3} An unsatisfiable or unreachable cover can mean your harness isn't checking what you think it is.

*Animation, slide S5-1 · Can this happen?*
- A teal `assert!(c)` card, *must always hold*. On "breaks" (4.72 s) a red arrow runs into it from a small lilac cloud: *any input that breaks it?*
- **The device: a waypoint.** s1 (6.24 s): a rose `kani::cover!(c)` card sets beside it, *can this ever happen?*, and a rose diamond, a waypoint, is set on a short drawn route of code. On "point" (9.28 s) faint tracks fan out from the cloud along the route towards it; on "example" (12.92 s) one track reaches the diamond and brightens, *an example*; on "none" (14.88 s) a second copy of the diamond is crossed through, *or a proof that there is none*.
- s2 (15.60 s): the waypoint is drawn four times in a row, one state each: on "Satisfied" (18.16 s) a track arrives and the diamond fills green ✓ `SATISFIED`; on "Unsatisfiable" (22.24 s) tracks arrive but the condition never holds, red ✗ `UNSATISFIABLE`; on "Unreachable" (25.84 s) no track comes near it, amber ? `UNREACHABLE`; on "undetermined" (29.92 s) a track fades out before it, amber ? `UNDETERMINED`.
- s3 (32.00 s): on "harness" (35.56 s) the second and third waypoints get a rose outline, *your harness may not check what you think*.

**S5.2: SATISFIED: here is one**
- `cover_satisfied_example`: two arbitrary bytes; `y` is halved; a loop subtracts the smaller from the larger until one is zero. Can `x` be 24 and `y` 72 after more than two rounds?
- `#[kani::unwind(256)]` unrolls the loop up to 256 times, and Kani checks that's enough.
- Kani found a run: `x = 240`, `y = 144` halved to 72; take away 72 three times, and `x` is 24 with `i` at 3. `SATISFIED`, the unwinding check passes too, one of one cover properties satisfied.
  ```rust
  #[kani::proof]
  #[kani::unwind(256)]
  fn cover_satisfied_example() {
      let mut x: u8 = kani::any();
      let mut y: u8 = kani::any();
      y /= 2;
      let mut i = 0;
      while x != 0 && y != 0 {
          kani::cover!(i > 2 && x == 24 && y == 72);
          if x >= y { x -= y; }
          else { y -= x; }
          i += 1;
      }
  }
  ```
  ```
  Check 3: cover_satisfied_example.cover.1
           - Status: SATISFIED
           - Description: "cover condition: i > 2 && x == 24 && y == 72"
  …
  Check 7: cover_satisfied_example.unwind.0
           - Status: SUCCESS
           - Description: "unwinding assertion loop 0"
  …
   ** 0 of 6 failed
   ** 1 of 1 cover properties satisfied
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F20, 43.4 s; cues s1 14.88 · s2 22.48 · s3 36.32):*
> Here's a cover that's satisfied. Two arbitrary bytes. y is halved, then a loop subtracts the smaller from the larger until one of them is zero. Can x be twenty-four and y seventy-two, after more than two rounds? {s1} The kani unwind attribute on top unrolls the loop up to two hundred and fifty-six times, and Kani checks that's enough. {s2} Kani found a run that gets there. Here's one: x is two forty, and y is one forty-four, halved to seventy-two. Take away seventy-two three times, and x is twenty-four, with i at three. {s3} Satisfied. The unwinding check passes too, so the bound was enough. One of one cover properties satisfied.

*Animation, slide S5-2 · SATISFIED: here is one*
- The code builds: on "bytes" (3.20 s) the two `kani::any()` lines glow lilac; on "halved" (4.72 s) `y /= 2;` highlights; on "loop" (5.68 s) the `while` block; on "twenty-four" (10.64 s) the rose `kani::cover!` line.
- s1 (14.88 s): on "unwind" (15.44 s) the gold `#[kani::unwind(256)]` line. S1-4's holding pattern returns small beside it (a callback); on "two" (18.40 s) its lap counter reads `256`, and on "enough" (21.52 s) a grey ✓ waits beside it, not yet lit.
- **The device: a track replay.** s2 (22.48 s): a plot opens on the right, `x` across and `y` up, both 0 … 255, with a rose waypoint at `(24, 72)`. On "two" (26.24 s) a blip appears at `x = 240`; on "one" (27.84 s) it rises to `y = 144`, and on "halved" (29.04 s) drops to `72`. On "three" (32.08 s) it flies three legs to the left, 72 each, `240 → 168 → 96 → 24`, a small `i = 1, 2, 3` at each turn; on "twenty-four" (33.68 s) it enters the waypoint, and on "three" (35.44 s) a chip `i = 3` sets beside it.
- s3 (36.32 s): on "Satisfied" (36.32 s) the strip `Check 3: cover_satisfied_example.cover.1 · SATISFIED` arrives green. On "unwinding" (37.36 s) the strip `Check 7: cover_satisfied_example.unwind.0 · SUCCESS`, and the holding pattern's grey ✓ turns green. On "One" (40.96 s) the summary prints with its rose second line, `** 1 of 1 cover properties satisfied`, over a green readout.

**S5.3: Pause: one character from five bytes?** *(pause beat 3)*
- Five arbitrary bytes. If they're valid UTF-8, the cover asks: can that string be at most one character long? Satisfied, or unsatisfiable?
- Answer: `UNSATISFIABLE`. A UTF-8 character is one to four bytes long; five valid bytes can't fit in one character, so the string always has at least two.
- Not "didn't find one": a proof that none exists, over every five-byte array. That run took a few minutes.
  ```rust
  #[kani::proof]
  #[kani::unwind(6)]
  fn cover_unsatisfiable_example() {
      let bytes: [u8; 5] = kani::any();
      let s = std::str::from_utf8(&bytes);
      if let Ok(s) = s {
          kani::cover!(s.chars().count() <= 1);
      }
  }
  ```
  ```
  Check 67: cover_unsatisfiable_example.cover.1
            - Status: UNSATISFIABLE
            - Description: "cover condition: s.chars().count() <= 1"
  …
   ** 0 of 1 cover properties satisfied
  ```

*Voiceover (recorded, F21, 36.8 s; cues s1 16.35 · s2 16.35 · s3 27.77; gap 4.0 s at 12.36):*
> Your turn. Five arbitrary bytes. If they're valid U-T-F eight, the cover asks: can that string be at most one character long? Satisfied, or unsatisfiable? {s1} <gap 4> {s2} Unsatisfiable. A U-T-F eight character is one to four bytes long. Five valid bytes can't fit in one character, so the string always has at least two. {s3} And that's not Kani saying it didn't find one. It's a proof that none exists, over every five-byte array. That one took a few minutes.

*Animation, slide S5-3 · Pause: one character from five bytes?*
- The code builds. On "Five" (1.20 s) five lilac byte boxes set under `let bytes: [u8; 5]`; on "valid" (3.80 s) `from_utf8` lights; on "character" (8.24 s) the rose `kani::cover!` line. On "Satisfied" (9.60 s) the question card: *Five bytes of valid UTF-8, read as one character or none. SATISFIED or UNSATISFIABLE?*
- Pause (12.36 s to 16.35 s): the countdown ring in the top-right corner. Nothing else moves.
- s2 (16.35 s): on "Unsatisfiable" (16.35 s) the cover line gets red ✗ `UNSATISFIABLE`. **The device: parking stands.** On "one" (20.11 s) four stands draw along the bottom, 1, 2, 3 and 4 bytes wide, labelled *one UTF-8 character*. On "Five" (22.11 s) the row of five byte boxes taxis along them and overhangs each one in turn, never fitting. On "two" (26.91 s) it parks across two stands instead (4 + 1 shown, *for example*).
- s3 (27.77 s): on "proof" (30.94 s) the strip `Check 67: cover_unsatisfiable_example.cover.1 · UNSATISFIABLE` arrives; on "every" (32.91 s) the summary line `** 0 of 1 cover properties satisfied`; on "minutes" (35.87 s) a small time chip, *a few minutes*.

**S5.4: UNREACHABLE: a range that can't be drawn**
- Two non-empty ranges of `i32`. If `r2` starts after `r1` ends, and also ends before `r1` ends, it ends to the left of where it started. A non-empty range can't do that.
- So the cover is never reached: `UNREACHABLE`. The verdict is still SUCCESSFUL, zero of forty-nine failed: a cover that isn't satisfied doesn't fail the harness.
  ```rust
  #[kani::proof]
  #[kani::unwind(6)]
  fn cover_unreachable_example() {
      let r1: std::ops::Range<i32> = kani::any()..kani::any();
      let r2: std::ops::Range<i32> = kani::any()..kani::any();
      kani::assume(!r1.is_empty());
      kani::assume(!r2.is_empty());
      if r2.start > r1.end {
          if r2.end < r1.end {
              kani::cover!(r2.contains(&0));
          }
      }
  }
  ```
  ```
  Check 1: cover_unreachable_example.cover.1
           - Status: UNREACHABLE
           - Description: "cover condition: r2.contains(&0)"
  …
   ** 0 of 49 failed
   ** 0 of 1 cover properties satisfied (1 unreachable)
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F22, 29.4 s; cues s1 4.32 · s2 9.84 · s3 17.92):*
> One more. Two non-empty ranges of i-thirty-two. {s1} If r two starts after r one ends, its start is out here, to the right. {s2} And if r two also ends before r one ends, it ends to the left of where it started. A non-empty range can't do that. {s3} So the cover is never reached: unreachable. And the verdict? Still successful. Zero of forty-nine failed. A cover that isn't satisfied doesn't fail the harness.

*Animation, slide S5-4 · UNREACHABLE: a range that can't be drawn*
- One `i32` number line. On "non-empty" (1.44 s) two lilac bars sit on it, `r1` and `r2`, each with a start handle and an end handle.
- s1 (4.32 s): on "starts" (5.12 s) `r2`'s start handle slides right past `r1`'s end, and the gold condition `r2.start > r1.end` lights in the code; on "here" (8.24 s) a small marker under the handle, *out here*.
- **The device: a bar turned inside out.** s2 (9.84 s): on "ends" (11.04 s) `r2`'s end handle starts sliding left, towards `r1`'s end, with `r2.end < r1.end` lit in the code. On "left" (13.76 s) it passes `r2`'s own start: the bar's fill flips inside out into a hatched amber ghost with negative width, *can't be drawn*. On "non-empty" (15.68 s) a tag pins to it, *non-empty: start < end*.
- s3 (17.92 s): on "unreachable" (20.04 s) the rose `kani::cover!` line gets amber ? `UNREACHABLE`, and its strip arrives. On "successful" (22.72 s) the readout shows green; on "forty-nine" (24.52 s) the summary prints, its cover line `** 0 of 1 cover properties satisfied (1 unreachable)` in rose. On "harness" (28.64 s) a thin rose line links that cover line to the green readout, captioned *does not fail the harness*.

**S5.5: A cover as a guard**
- A cover guards against empty success. Drop a bare `kani::cover!()` right after the call in the over-constrained harness: it comes back `UNREACHABLE`, and the summary gains a second line, `** 0 of 1 cover properties satisfied (1 unreachable)`. The verdict is still green.
- Fix the typo (`||` instead of `&&`), keep `x` under a million, and cover `x > 1000`: `SATISFIED`, one of one.
- The verdict stays green either way. The cover line is what tells you the harness reached anything.
  ```
  Check 1: check_round_up_small.cover.1
           - Status: UNREACHABLE
           - Description: "cover location"
   ** 0 of 7 failed (5 unreachable)
   ** 0 of 1 cover properties satisfied (1 unreachable)
  VERIFICATION:- SUCCESSFUL
  ```
  ```rust
  #[kani::proof]
  fn check_round_up_small_fixed() {
      let x: u32 = kani::any();
      let align: u32 = kani::any();
      kani::assume(align > 0 && align < 8);
      kani::assume(x < 100 || x > 1000);
      kani::assume(x < 1_000_000);
      let r = round_up(x, align);
      kani::cover!(x > 1000);
      assert!(r >= x);
  }
  ```
  ```
  Check 1: check_round_up_small_fixed.cover.1
           - Status: SATISFIED
           - Description: "cover condition: x > 1000"
   ** 0 of 7 failed
   ** 1 of 1 cover properties satisfied
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F23, 35.4 s; cues s1 8.56 · s2 19.04 · s3 27.52):*
> That makes cover a guard against empty success. Take the over-constrained harness, and drop in a bare Kah-nee cover right after the call. {s1} It comes back unreachable, and the summary gains a second line: zero of one cover properties satisfied, one unreachable. The verdict is still green. {s2} Now fix the typo. Or, instead of and. Keep x under a million, and cover x greater than a thousand. {s3} Satisfied: one of one. The verdict stays green either way. The cover line is what tells you the harness reached anything.

*Animation, slide S5-5 · A cover as a guard*
- The over-constrained harness, its altitude tape small beside it, empty (a callback to S4-4). **The device: a guard beacon.** On "drop" (5.56 s) the rose line `kani::cover!();` drops in after the call, with an unlit beacon on a post beside it.
- s1 (8.56 s): on "unreachable" (9.40 s) the beacon stays dark and the strip `check_round_up_small.cover.1 · UNREACHABLE · "cover location"` arrives. On "second" (11.36 s) the summary grows a second line in rose, `** 0 of 1 cover properties satisfied (1 unreachable)`; on "green" (18.08 s) the readout above it is still green, `VERIFICATION:- SUCCESSFUL`.
- s2 (19.04 s): on "typo" (19.68 s) the `&&` in the second assume gets a gold ring; on "Or" (20.64 s) it is struck and `||` takes its place, and the altitude tape refills lilac below 100 and above 1000. On "million" (23.84 s) the gold line `kani::assume(x < 1_000_000);` types in and caps the tape; on "cover" (25.12 s) the bare cover is retyped as `kani::cover!(x > 1000);`.
- s3 (27.52 s): on "Satisfied" (27.52 s) the beacon lights rose and the summary's cover line changes to `** 1 of 1 cover properties satisfied`. On "green" (30.64 s) the readout, unchanged, pulses once.
- **`shine`, the video's only one.** On "cover" (32.40 s) a single shine sweep (`progress` 0 → 1 over about 1.5 s, angle along the line) runs along the summary's cover line and nowhere else: *this is the line to read*. It is gone by "anything" (34.56 s).

---

## S6. The summary (~1.2 min) *[pp. 17–18]*

**S6.1: Read the whole summary**
- The habit to take away, on the summary of the UTF-8 harness: `** 0 of 448 failed`: nothing broke. `(29 unreachable)`: checks nothing reached; are any of them yours? `** 0 of 1 cover properties satisfied`: was that expected? Here, yes. Then the verdict: SUCCESSFUL.
- Three numbers, not one. The verdict tells you nothing failed; the other two tell you how much was really tested.
- Most of those checks are in the standard library's UTF-8 code, which Kani checks too.
  ```
   ** 0 of 448 failed (29 unreachable)
   ** 0 of 1 cover properties satisfied
  VERIFICATION:- SUCCESSFUL
  ```

*Voiceover (recorded, F24, 35.9 s; cues s1 6.16 · s2 10.16 · s3 15.28 · s4 21.12 · s5 23.52):*
> So, the habit to take away. Here's the summary from the U-T-F eight harness. {s1} Zero of four hundred and forty-eight failed. Nothing broke. {s2} Twenty-nine unreachable: checks nothing reached. Are any of them yours? {s3} Zero of one cover properties satisfied. Was that what you expected? Here, yes. {s4} And the verdict: successful. {s5} Three numbers, not one. The verdict tells you nothing failed; the other two tell you how much was really tested. Most of those checks are in the standard library's U-T-F eight code, which Kani checks too.

*Animation, slide S6-1 · Read the whole summary*
- The three-line summary large in the centre, its verdict line dimmed to start. **The device: a controller's scan path.** A dotted line, the order a controller's eye scans a scope, hops from item to item and leaves a ring where it lands.
- s1 (6.16 s): on "Zero" (6.16 s) the path lands on `** 0 of 448 failed` and leaves a green ring; on "Nothing" (8.96 s) the note *nothing broke*.
- s2 (10.16 s): on "Twenty-nine" (10.16 s) it hops to `(29 unreachable)`, amber ring; on "yours" (14.24 s) the note *are any of them yours?* s3 (15.28 s): it hops to the cover line, rose ring; on "expected" (19.12 s) *was this expected?*, and on "yes" (20.48 s) a small *here, yes*.
- s4 (21.12 s): on "successful" (22.88 s) it hops last to the verdict, which brightens to green; it gets no ring.
- s5 (23.52 s): on "Three" (23.52 s) the three rings pulse together, *three numbers, not one*; on "really" (29.76 s) the verdict dims again. On "standard" (32.48 s) a grey aside under the summary: a strip of 448 tiny cells, most of them tinted grey, *mostly the standard library's UTF-8 code* (*illustration*: the proportion is not measured).

**S6.2: Shorter, and for machines**
- The full report is long, a block for every check. `--output-format terse` cuts it to the summary and the verdict for each harness.
- `--sarif` writes a SARIF report, the format code-scanning tools read: each failed check becomes one result, with its harness, its description, and file, line and column.
- Kani can export JSON (tool versions, configuration, every harness's result). It is unstable: it needs `-Z unstable-options`, and its format may change.
  ```
  $ cargo kani --output-format terse
  …
  Checking harness verification::check_round_up...

  VERIFICATION RESULT:
   ** 0 of 13 failed

  VERIFICATION:- SUCCESSFUL
  …
  ```
  ```
  $ kani round_up.rs --sarif round_up.sarif
  "ruleId": "kani.cbmc.assertion"
  "level": "error"
  [check_round_up] attempt to add with overflow
  round_up.rs · line 3 · column 6
  … and two more results
  ```
  ```
  $ cargo kani -Z unstable-options --export-json kani.json
  metadata · project · tools · harness_metadata · error_details
  property_details · cbmc · verification_results · coverage
  ```

*Voiceover (recorded, F25, 36.9 s; cues s1 3.84 · s2 11.76 · s3 24.72):*
> The full report is long: a block for every check. {s1} Output format terse cuts it down to the summary: zero of thirteen failed, and the verdict, for each harness. {s2} For other tools, dash dash sarif writes a Sarif report, the format code-scanning tools read. Each failed check becomes one result, with its harness, its description, and the file, line and column. {s3} And Kani can export JSON: tool versions, configuration, and every harness's result. That one is unstable. It needs dash Z unstable options, and its format may change.

*Animation, slide S6-2 · Shorter, and for machines*
- **The device: the report on a drum, with `cylinder`, the video's only one.** From the start, the regular report for the `align` package, every check block of it, is wrapped round a horizontal drum by `cylinder` (render front faces, light shading). On "long" (1.04 s) the drum starts to turn (`rotation` driven by the frame), block after block rolling past like a teleprinter roll; on "check" (2.88 s) it reaches full speed.
- s1 (3.84 s): on "terse" (4.72 s) the command `--output-format terse` types above the drum; the drum slows to a stop and unrolls flat as it shrinks away, leaving only the terse lines. The effect is off by 6.5 s. On "thirteen" (7.84 s) `** 0 of 13 failed` brightens.
- s2 (11.76 s): on "sarif" (13.52 s) a file, `round_up.sarif`, slides out of the CBMC machine with `$ kani round_up.rs --sarif round_up.sarif` over it. On "code-scanning" (16.16 s) a tag, *for code-scanning tools*. On "result" (19.92 s) one result opens from the file: `[check_round_up] attempt to add with overflow` · `round_up.rs · line 3 · column 6`, then a dim *… and two more results*.
- s3 (24.72 s): on "JSON" (25.92 s) a second file, `kani.json`, with an orange padlock. On "versions" (27.12 s) its top-level keys list beside it. On "unstable" (31.60 s) the padlock clicks shut; on "options" (34.48 s) the working command types over it, `-Z unstable-options --export-json kani.json`; on "change" (36.16 s) a tag, *format may change*.

---

## S7. Outro (~0.9 min)

**S7.1: Recap**
- A harness is a test whose inputs are every value: `#[kani::proof]` and `kani::any()`, run with `kani` or `cargo kani`.
- Kani checks more than your asserts: overflow, division by zero, out-of-bounds indexing, panics, each a check with a status.
- Green can be empty: unreachable checks and over-constrained assumes test nothing, and `UNDETERMINED` means Kani couldn't model the code, so the harness fails. Ask "can this happen?" with a cover, and read the cover line, because a cover never turns the verdict red.
- A harness can check four billion squared inputs in seconds; with loops it needs a bound, and Kani says when the bound was too small. Write a harness, let every input be possible, and let Kani show you the one that breaks your code.
  ```
  check_loop_bound.unwind.0
           - Status: FAILURE
           - Description: "unwinding assertion loop 0"
  …
  [Kani] info: Verification output shows one or more unwinding failures.
  ```

*Voiceover (recorded, F26, 55.5 s; cues s1 2.56 · s2 11.92 · s3 21.76 · s4 32.64 · s5 40.40 · s6 49.44):*
> So, reading the verdict. {s1} A harness is a test whose inputs are every value: the kani proof attribute and kani any, run with kani or cargo kani. {s2} Kani checks more than your asserts: overflow, division by zero, out-of-bounds indexing, panics. Each one is a check with a status. {s3} Green can be empty. Unreachable checks and over-constrained assumes test nothing, and undetermined means Kani couldn't model the code, so the harness fails. {s4} Ask, can this happen, with a cover, and read the cover line of the summary, because a cover never turns the verdict red. {s5} A harness can check four billion squared inputs in seconds. With loops, it needs a bound, and Kani tells you when the bound was too small. {s6} Write a harness, let every input be possible, and let Kani show you the one that breaks your code.

*Animation, slide S7-1 · Recap*
- **The device: four thumbnails from the video, each a named callback,** in a 2×2 at the left, each with one recap line beside it. The one being read is at full brightness, the others at 40%.
- s1 (2.56 s): on "harness" (2.72 s) thumbnail 1, S1-1's test and harness side by side with their rulers; on "kani" (6.48 s) the right ruler fills lilac; on "cargo" (10.48 s) the line's tail `kani` / `cargo kani` sets. s2 (11.92 s): thumbnail 2, S1-3's strips filing out of the operators; on "overflow" (14.80 s) and "panics" (18.20 s) the bay's tabs light; on "status" (20.72 s) one strip shows its status.
- s3 (21.76 s): on "empty" (22.48 s) thumbnail 3, S4-6's two grey panels; on "nothing" (26.88 s) their unreachable counts ring amber; on "undetermined" (27.92 s) a small radar shadow (S4-3) joins them, and on "fails" (31.52 s) its readout turns red. s4 (32.64 s): on "cover" (34.64 s) thumbnail 4, S5-1's waypoint; on "red" (39.44 s) the summary's cover line glows rose under a verdict that stays green.
- s5 (40.40 s): the thumbnails dim. On "squared" (42.32 s) the S0-1 plane returns, solid lilac, with a time chip *seconds*. On "loops" (44.64 s) S1-4's holding pattern flies small beside it (a callback); on "small" (48.40 s) the amber flag rises and the real lines print under it, `check_loop_bound.unwind.0 · FAILURE · "unwinding assertion loop 0"` and `[Kani] info: Verification output shows one or more unwinding failures.`
- s6 (49.44 s): the plane fills the screen. On "every" (50.96 s) the lilac brightens; on "one" (54.04 s) a single red value is picked out of it, as in S0-2; on "code" (54.96 s) the title **Read the Verdict** settles under it. No series line, no end card.

---

## Appendix A: Facts and corrections

All runs are from the old outline's check folder for this part (`OUTLINE.md` Part 1, *Check* notes: `results/`, `align/`, `hostcfg/`, `testsflag/`, and the single files) with Kani 0.68.0 (CBMC 6.11.0).
1. **Output conventions.** Every run begins with `Kani Rust Verifier 0.68.0` / `CBMC 6.11.0` and a `warning: use of an unstable feature` block about `#![feature(register_tool)]`; never shown. CBMC's progress lines between `Checking harness …` and `RESULTS:` are cut as "…". Kani indents `- Status:` with a tab; on screen it is spaces.
2. **The `round_up` file name and check numbers.** The old outline's run used `01_round_up.rs`, where the add-overflow check is `Check 1`. The deck re-ran the same code as `round_up.rs`, where it is `Check 2: round_up.assertion.1` with `Location: round_up.rs:3:6 in function round_up`; the screen follows the deck, since the terminal on screen says `kani round_up.rs`. Names, statuses and descriptions are identical in both runs.
3. **The cold open.** `kani round_up.rs` (3.6 s): seven checks, three `FAILURE` (add overflow, subtract overflow, divide by zero), `** 3 of 7 failed`, `VERIFICATION:- FAILED`, `Complete - 0 successfully verified harnesses, 1 failures, 1 total.` The harness's own `assert!(r >= x)` is `SUCCESS`. Failing inputs from concrete playback: add overflow at `x = 4294967295, align = 4294967295`; subtract overflow at `x = 0, align = 0`; divide by zero at `x = 4294967295, align = 0`. Only `align = 0` is shown; concrete playback itself is not.
4. **The fixed `round_up`** (`03_round_up_checked.rs`, 2.9 s): `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`; the `r - x` subtraction gets its own `attempt to subtract with overflow` check, `SUCCESS`. With `kani::assume` instead (`05_vacuous_cover.rs`, `check_round_up_small_fixed`): `** 0 of 7 failed`, SUCCESSFUL (not shown).
5. **The automatic checks the voice lists** are confirmed by `10_panics.rs`: `"index out of bounds: the length is less than or equal to the given index"` and `` "called `Option::unwrap()` on a `None` value" ``, both `FAILURE`. Not shown as output; the voice names them.
6. **Running Kani.** `cargo kani` on `align/`: `Checking harness verification::check_align_one...`, `Checking harness verification::check_round_up...`, `Complete - 2 successfully verified harnesses, 0 failures, 2 total.` `--harness check_align_one`: `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` `[package.metadata.kani.flags]` with `default-unwind = "1"` is honoured (`cargo kani -v` shows `--unwind 1` passed to `cbmc`). `hostcfg/`: build scripts see `cfg(kani_host)` under `cargo kani`. Installation was not run (it needs the network); the two commands are shown dim, as the voice names them.
7. **The `cfg` lint.** `cargo build` without the lint entry: `` warning: unexpected `cfg` condition name: `kani` ``, caret at `#[cfg(kani)]` (`src/lib.rs:19:7`); with `[lints.rust] unexpected_cfgs = { level = "warn", check-cfg = ['cfg(kani)'] }`: no warning. `testsflag/`: `cargo kani` prints `No proof harnesses (functions with #[kani::proof]) were found to verify.`; `cargo kani --tests` finds `tests::check_double` and verifies it.
8. **Out of date in the source, `--concrete-playback`:** it now needs `-Z concrete-playback`. Not shown.
9. **Check numbers in the source's printed outputs are out of date:** `success_example.assertion.4` is now `Check 8: success_example.assertion.2`; `failure_example.assertion.2` is `Check 1: failure_example.assertion.1`; `undetermined_example.assertion.2` is `undetermined_example.assertion.1`; the cover checks 1 / 46 / 3 are now 3 / 67 / 1. Statuses, descriptions and locations match. The screen uses the real ones.
10. **UNDETERMINED fails the harness (correction).** The source shows only the `UNDETERMINED` check. In 0.68.0 Kani adds `Check 1: unsupp.unsupported_construct.1` / `FAILURE` / `"TerminatorKind::InlineAsm is not currently supported by Kani. …"` (the description is cut after "supported by Kani." on screen; it ends in an issue link), the summary is `** 1 of 2 failed (1 undetermined)`, the verdict `VERIFICATION:- FAILED`, followed by the `** WARNING: …` line; the build warned beforehand with `Found the following unsupported constructs: - TerminatorKind::InlineAsm (1)` / `Verification will fail if one or more of these constructs is reachable.` The source's `#[feature(asm)]` on `unsupp` is unneeded and draws a warning; the screen drops it (`08_undetermined_clean.rs` gives the same results).
11. **Over-constrained harness** (`04_vacuous.rs`): `round_up.assertion.1`–`.4` and `check_round_up_small.assertion.1` are `UNREACHABLE`; `round_up.arithmetic_overflow.1` and `round_up.division-by-zero.1` are `SUCCESS`; `** 0 of 7 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` In this version an over-constrained harness shows mostly as `UNREACHABLE`, not `SUCCESS`; only the checks whose reachability Kani doesn't track say `SUCCESS`, which is what the voice says.
12. **The loop bound.** `10_panics.rs`, `check_loop_bound` (`for i in 0..n`, `n: u8 = kani::any()`, `#[kani::unwind(3)]`): `check_loop_bound.unwind.0` / `FAILURE` / `"unwinding assertion loop 0"`, `VERIFICATION:- FAILED`, then `[Kani] info: Verification output shows one or more unwinding failures.` and a tip line. This backs F06's and F26's statements and is the output S7-1 shows. Its check number was not recorded, so the screen shows the name, status and description without a `Check N:` prefix.
13. **Covers.** `cover_satisfied_example` (8.6 s): `Check 3 … SATISFIED`, `Check 7: cover_satisfied_example.unwind.0` / `SUCCESS` / `"unwinding assertion loop 0"`; `** 0 of 6 failed` / `** 1 of 1 cover properties satisfied` / SUCCESSFUL. The run traced in S5-2 (`09_cover_trace.rs`): `x = 240`, `y = 144` (halved to 72): `(240, 72) → (168, 72) → (96, 72) → (24, 72)` at `i = 3`. `cover_unsatisfiable_example` (207 s, "a few minutes"): `Check 67 … UNSATISFIABLE`, `** 0 of 448 failed (29 unreachable)` / `** 0 of 1 cover properties satisfied` / SUCCESSFUL. `cover_unreachable_example` (0.02 s): `Check 1 … UNREACHABLE`, `** 0 of 49 failed` / `** 0 of 1 cover properties satisfied (1 unreachable)` / SUCCESSFUL. An unsatisfied cover never changes the verdict; the source doesn't say so.
14. **Cover as a guard** (`05_vacuous_cover.rs`): bare `kani::cover!()` in `check_round_up_small`: `Check 1: check_round_up_small.cover.1` / `UNREACHABLE` / `"cover location"`, `** 0 of 7 failed (5 unreachable)` / `** 0 of 1 cover properties satisfied (1 unreachable)` / SUCCESSFUL. Fixed (`check_round_up_small_fixed`, `x < 100 || x > 1000`, `x < 1_000_000`, `kani::cover!(x > 1000)`): `SATISFIED`, `** 0 of 7 failed`, `** 1 of 1 cover properties satisfied`, SUCCESSFUL.
15. **The summary.** The source's sample `** 0 of 786 failed (41 unreachable)` is not a real run; the screen shows the UTF-8 harness's real `** 0 of 448 failed (29 unreachable)`.
16. **Terse, SARIF, JSON.** `--output-format terse`: per harness only `VERIFICATION RESULT:` / ` ** 0 of 13 failed` / the verdict / a time line (cut as "…" on screen), then the harness summary and the `Complete` line. `--sarif`: SARIF 2.1.0, driver `Kani` 0.68.0, three results with `"ruleId": "kani.cbmc.assertion"`, `"level": "error"`, message `[check_round_up] attempt to add with overflow` (and subtract, divide), with file, line and column. **JSON (correction):** `-Z export-json` is rejected in 0.68.0 (`error: invalid value 'export-json' for '--unstable <UNSTABLE_FEATURE>'`); the working form is `-Z unstable-options --export-json kani.json`, which is what the voice says and the screen shows. Top-level keys as listed in S6.2. The `INCOMPLETE` marker and the GitHub Actions upload step were not checked and are not shown.
17. **Keep off screen:** `%` of two free `u32`s (a run of it did not finish in 3 minutes).
18. **Illustrations, not output or source,** each labelled on screen (*illustration*, *for example*):
    - the `round_up` function and its harnesses (*for example*), the `10 ⇒ 16` chips and the plane of pairs with its two blips (S0-1); the split-flap board (S0-2);
    - the rails and the radar sweep over a crate (S1-1); the reel, the die, the dusted ruler of 300 specks and the code bending into "?" (S1-2); the operator tracks and category tabs (S1-3); the restricted sector with its handful of blips and the holding pattern (S1-4);
    - the call-sign prefixes (S2-1); the build lanes, switches and squiggles (S2-2); the transponder pings and the hangar (S2-3); the flag token turning into a TOML key (S2-4);
    - the crosshair window (S3-1); the tray, the red ink and the run rack (S3-2);
    - the four scopes and the climb bar (S4-1); the taxiway and stop bar (S4-2); the radar shadow, the NOTAM-style card and the execution blip (S4-3); the altitude tape (S4-4); the reach trace (S4-5); the flattened panels (S4-6);
    - the waypoints and tracks (S5-1); the track replay plot (S5-2); the parking stands (S5-3); the inside-out bar (S5-4); the beacon (S5-5);
    - the scan path and the 448-cell strip (S6-1); the drum and the file icons (S6-2);
    - the thumbnails and the closing plane (S7-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part1/tools/gen-narr.mjs` (`SPOKEN`) and `part1/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Kani | "Kani" in the text, voiced "Kah-nee"; spelled "Kah-nee" once, in "a bare Kah-nee cover" | throughout; F23 |
| `kani::any()` | "kani any" | F02, F03, F04, F08, F26 |
| `kani::assume` | "kani assume" | F06 |
| `kani::cover!` | "kani cover", "a bare Kah-nee cover" | F19, F23 |
| `#[kani::proof]` | "the kani proof attribute" | F03, F26 |
| `#[kani::unwind(256)]` | "the kani unwind attribute" | F20 |
| CBMC | "C-B-M-C" | F02, F04 |
| `cfg` | "C-F-G" | F08, F09 |
| `cfg(kani_host)` | "C-F-G, kani host" | F08 |
| `lib.rs` | "lib dot R-S" | F08 |
| `Cargo.toml` | "Cargo dot toml" | F09, F10 |
| `round_up` | "round-up" | throughout |
| `u32`, `i32` | "u-thirty-two", "i-thirty-two" | F01–F04, F22 |
| UTF-8 | "U-T-F eight" | F21, F24 |
| `r1`, `r2` | "r one", "r two" | F22 |
| SARIF, `--sarif` | "Sarif", "dash dash sarif" | F25 |
| `--harness`, `--default-unwind`, `--tests`, `--help` | "dash dash harness", "dash dash default unwind", "dash dash tests", "dash dash help" | F09, F10 |
| `-Z unstable-options` | "dash Z unstable options" | F25 |
| `[package.metadata.kani.flags]` | "package dot metadata dot kani dot flags" | F10 |
| `check_align_one` | "check align one" | F10 |
| Rust 1.80 | "Rust one point eighty" | F09 |
| `&&`, `\|\|` | "and", "or" | F16, F23 |

## Appendix C: Build plan

A Remotion project in `products/model-checked-rust/part1/video/`, on the Kani kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/model-checked-rust/part6/video/`: `package.json`, the Remotion config, `src/kit.tsx` (palette, fonts, `In`, `Card`, `Chip`, `Ring`), `src/kani.tsx` (`CodeCard` with role gutter bars, `Term`, `Results`, `Mark`, `Padlock`, the `CBMC` machine), `src/chrome.tsx` (background, captions), `src/fx.tsx`, the time chip, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`, `sheet.mjs`, `timing.mjs`). Do not copy Part 6's scenes, `script.mjs`, `spoken.mjs` or `tts.mjs`. Write a new `motifs.tsx` for this video's recurring elements: the strip bay and its strips (status colours, a teal edge for the harness's own assert, a rose second summary line), the verdict readout, the lilac cloud with a pick-out, and the countdown ring.
2. **Audio.** Copy `part1/deck/audio/F01.mp3 … F26.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 26 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene its `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F26`; a scene lasts its audio plus a 0.3 s tail, with about 0.6 s between one voice ending and the next starting, and no end holds. Each animation step is keyed by a cue name (`s2`) or by a recorded time key such as `'21.2s'` for a quoted word; a helper `at('isn't')` that finds a word's start in the scene's `words` keeps scene code readable, with this outline's time as the check.
4. **Pauses.** F14, F16 and F21 each have one 4.0 s gap (at 12.36, 15.07 and 12.36 s). The countdown ring runs exactly over the gap, top-right; every other element in those scenes is frozen for its duration.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM and SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `gridlines` (S0-1), `xyTranslate` (S3-1, from `@remotion/effects/translate`), `colorKey` (S2-2, `color-key`), `contrast` (S4-6), `shine` (S5-5), `cylinder` (S6-2). **Parameters are unchecked:** a glance at the `.d.ts` files found `gridlines` (`gridSize`, `lineWidth`, `lineColor`, `backgroundColor`, rotations), `xyTranslate` (`x`, `y` in pixels), `colorKey` (`keyColor`, `similarity`, `smoothness`, `spillSuppression`), `contrast` (`amount`), `shine` (`progress`, `angle`, `haloSigma`, `coreSigma`, intensities) and `cylinder` (`radius`, `rotation`, `rotationX/Y/Z`, `position`, `render`, `shading`), but none has been rendered. `gridlines` is a generated pattern and will likely replace its input, so draw it on its own layer over the plane. `colorKey` needs the teal module rendered on a layer whose teal is exact, so the key does not eat the teal `kani::any()` elsewhere; `contrast` in S4-6 is applied to the panel layer only, with the summary lines on a layer above. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, output text exactly as in Appendix A); then render to `out/read-the-verdict.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 16:56.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Read the Verdict*, the old deck's title, kept: the recorded voiceover opens its recap with "So, reading the verdict."
- **Recorded lines and the rules.** None of the 26 recorded files names the documentation, another video or a person, and none points forward to another video. Three lines come close and are left as recorded:
  - F16: "Someone typed and where they meant or." A generic typist, not a person; nothing on screen draws one.
  - F06 and F26: "it tells you when the bound wasn't enough" / "Kani tells you when the bound was too small". Plain statements about the tool, true in 0.68.0 (Appendix A.12), not references to another video; S7-1 shows the real unwinding output so the claim is backed on screen.
  - F13: "The other two are why this video exists." Self-reference only; fine.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title band (F02) and end card (F26) said *Model-Checked Rust · video 1 of 5*; both are dropped. The title card carries the title and a plain subtitle.
  - The old deck's stamps are now a one-line verdict readout on the CBMC machine. It shows on many slides, but no slide's animation is built on it.
  - The old deck's chips for checks become strips in a bay, a recurring element, so the report always looks the same.
  - New pictures, from the ATC world: the airspace grid, the split-flap board, the radar sweep, the restricted sector, the holding pattern, call-sign prefixes, transponder pings, the hangar door, the four scopes, the taxiway stop bar, the radar shadow and NOTAM, the altitude tape, the waypoint, the track replay, the parking stands, the beacon and the scan path. Plain-diagram pictures: the code bending into "?", operators filing strips, the colour-keyed module, the flag token, the crosshair window, red ink running uphill, the climb bar, the reach trace, the flattened panels, the inside-out bar and the report drum.
  - The old UTF-8 "ruler" becomes parking stands of 1–4 bytes; the old range "can't be drawn" becomes a bar that turns inside out; the old dashed branch becomes a taxiway with a stop bar.
- **The radar sweep (S1-1).** A sweep line over a scope is close in spirit to the sonar ping of another series' video; it is kept because the ATC world calls for it, and it is drawn as a rotating line that lights blips, with no rings or echoes, and used once.
- **`assume` twice.** S1-4 (a restricted sector on a radar scope) and S4-4 (an altitude tape with two bands) both show an assume narrowing the cloud. They are different devices for different points: one narrows, the other narrows to nothing.
- **The file name and check number in S3.1** follow the deck's re-run (`round_up.rs`, `Check 2`), not the old outline's `01_round_up.rs` / `Check 1` (Appendix A.2).
- **The verdict on S4-5.** It is the one slide whose subject is a green verdict; its device is the reach trace, so the stamp is not the idea. The "Don't make stamp green/red the main idea" rule is met.
- **Effect durations.** `gridlines` runs about 5 s (20.6 s to 25.5 s); the others run 1–2 s. If S0-1's grid reads as too busy in stills, stop its shrink at "pairs" and fade it from there.

- **Build deviations (Remotion build, 2026-12-10).** Where the built scenes differ from the animation notes above:
  - Greeked blocks: F11's other check blocks, F05/F06's thirteen slim strips (blank, no names), and every check block on F25's drum are grey bars, not real output, labelled *illustration*. Only the lines named in Appendix A are printed as text.
  - F13: the four-scope legend stays within S4-1, not "for the rest of S4" (it would sit in the top-right corner the pause ring needs in S4-2 and S4-4).
  - F05: the caption *never overflows here* sits above the `*`, not under it. F09: the `No proof harnesses …` line and F15: the `** WARNING: …` line are wrapped onto two lines to fit.
  - F18: `contrast` brings `amount` from 1 to 0 over one second from "nothing" (15.52 s), then holds at 0 until 21.2 s, so the effect is on for about 5.7 s, not 1–2 s.
  - F21: the five byte boxes set under the code card, not inline beside `let bytes`; the strip, summary line and time chip print under the code, the caption on the right.
  - F22: the rose link from the cover line to the verdict is a short bracket on the readout's left edge.
  - F23: the altitude tape (callback) sits under the readout at the right, not beside the code; the shine runs over a copy of the cover line laid on the readout, about 1.5 s from 32.40 s.
  - F24: the scan path is a dotted line that runs in the gaps between the summary's lines, so it never crosses text; the 448 cells are tinted about 8% teal for "yours", by a seeded random, not measured.
  - F25: the drum is a vertical-axis `cylinder` turned 90° (`rotationZ: 90`) over a pre-rotated report strip, so the blocks roll top to bottom; it slows, widens (radius 200 to 420) and fades by 6.3 s. The `round_up.sarif` and `kani.json` icons, the `unstable` tag and the dashed line from the file to the result card are additions.
  - F26: the thumbnails are the real scenes frozen at a moment (F03 at 21.5 s then 24.6 s, F05 at 22.4 s, F18 at 14 s with a CSS greyscale filter instead of `contrast`, F19 at 37 s); the tab lights, the strip's status, the unreachable counts, the radar shadow and the cover readout are drawn beside each thumbnail, not inside it. The headline reads *Recap*.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`MCR/OUTLINE.md`, Part 1) | Source pages |
|---|---|---|---|
| F01 | S0.1 | 1.1 Cold open | p. 9 (example of our own) |
| F02 | S0.2 | 1.1 Cold open | pp. 9, 11 |
| F03 | S1.1 | 1.2 A proof harness, and what Kani checks | p. 11 |
| F04 | S1.2 | 1.2 | p. 11 |
| F05 | S1.3 | 1.2 | p. 11 |
| F06 | S1.4 | 1.2 | p. 11 |
| F07 | S2.1 | 1.3 Running Kani: one file, or a whole package | pp. 9–10 |
| F08 | S2.2 | 1.3 | pp. 10–11 |
| F09 | S2.3 | 1.3 | pp. 10–11 |
| F10 | S2.4 | 1.3 | p. 10 |
| F11 | S3.1 | 1.4 Reading a report | p. 13 |
| F12 | S3.2 | 1.4 | pp. 13, 17 |
| F13 | S4.1 | 1.5 Four results for a check | pp. 13–14 |
| F14 | S4.2 | 1.5 (pause beat 1) | p. 14 |
| F15 | S4.3 | 1.5 | pp. 14–15 |
| F16 | S4.4 | 1.5 (pause beat 2) | p. 13 (vacuous success) |
| F17 | S4.5 | 1.5 | p. 13 |
| F18 | S4.6 | 1.5 | pp. 13–14 |
| F19 | S5.1 | 1.6 Cover properties: can this happen? | pp. 15–16 |
| F20 | S5.2 | 1.6 | pp. 15–16 |
| F21 | S5.3 | 1.6 (pause beat 3) | p. 16 |
| F22 | S5.4 | 1.6 | pp. 16–17 |
| F23 | S5.5 | 1.6 | p. 16 (incomplete proofs) |
| F24 | S6.1 | 1.7 The summary, and results for other tools | p. 17 |
| F25 | S6.2 | 1.7 | pp. 17–18 |
| F26 | S7.1 | 1.8 Outro | — |

Not used, as in the old outline: Rust Analyzer setup, `[workspace.metadata.kani.flags]`, concrete playback, `--output-format old`, the JSON schema and the `INCOMPLETE` marker, the GitHub Actions upload step.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (code panel, lilac cloud, CBMC machine and readout, strip bay, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the plane of all `(x, align)` pairs, cut into ever finer cells; two blips for the test | `gridlines` |
| S0-2 | a split-flap departure board clattering to three failures, then the title | — |
| S1-1 | rails joining test and harness line for line; a radar sweep finding tests, then harnesses | — |
| S1-2 | a reel's pick struck out; a ruler filled at once versus dusted with specks; code bending into one "?" | — |
| S1-3 | each operator filing its own flight strip into the bay | — |
| S1-4 | restricted airspace: a gold sector that leaves seven `align` blips; a holding pattern with lap ticks | — |
| S2-1 | module paths lifting off harness names like airline codes on call signs | — |
| S2-2 | the teal harness module keyed out of a plain build | `colorKey` |
| S2-3 | a transponder roll call where `cfg(kani)` doesn't answer; a hangar door that `--tests` opens | — |
| S2-4 | a command-line flag dropping its `--` and landing in `Cargo.toml` under the same name | — |
| S3-1 | the four lines labelled; the source file shifted by line, then column, under a crosshair | `xyTranslate` |
| S3-2 | red ink running from failed strips up a harness tray's rim; the run rack's count | — |
| S4-1 | four radar returns, one per status; a climb bar 1 → 3 → 6 | — |
| S4-2 | a taxiway with a lit stop bar at the `if`; the side taxiway never used (pause ring) | — |
| S4-3 | a radar shadow over inline assembly, a NOTAM before the run, a red strip on the shadow | — |
| S4-4 | an altitude tape with two gold bands that share nothing (pause ring) | — |
| S4-5 | the reach trace stopping dead at the second `assume` | — |
| S4-6 | two green panels flattened to grey, their unreachable counts lifted out (callbacks S4-2, S4-4) | `contrast` |
| S5-1 | a waypoint on a route: reached, unreachable, crossed through | — |
| S5-2 | a radar track replay on an `(x, y)` plot into the waypoint (holding pattern callback S1-4) | — |
| S5-3 | parking stands of 1–4 bytes that a five-byte row never fits (pause ring) | — |
| S5-4 | a range bar turned inside out by its own end handle | — |
| S5-5 | a guard beacon that lights only when the typo is fixed; one glint along the cover line | `shine` |
| S6-1 | a controller's scan path ringing the three numbers in order | — |
| S6-2 | the long report wrapped round a turning drum that unrolls to the terse lines; two files out | `cylinder` |
| S7-1 | four thumbnails of earlier slides (callbacks S1-1, S1-3, S4-6, S5-1); the plane, the holding pattern and one red value | — |
