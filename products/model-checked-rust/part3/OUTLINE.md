# Up to Sixteen
### What `kani::any()` really gives a harness, the attributes written on top of it, and how far a bounded proof reaches

*An explainer for the Kani documentation, "The Kani Rust Verifier" (model-checking.github.io/kani, printed as `material/Kani-guide.pdf`), PDF pp. 40–56: arbitrary values, the harness attributes, bounded values and `kani list`. The text was read from the documentation's Markdown source (model-checking/kani commit 02261a0, 2026-11-30) with every included example inlined, bundled in `products/model-checked-rust/source/part3.md`. Every snippet on screen was run with Kani 0.68.0 (CBMC 6.11.0); the messages quoted are the ones that version prints (Appendix A).*

A rendered video (Remotion, 1920×1080) of 31 scenes, reusing the recorded voiceover in `part3/deck/audio` (Clyde, `eleven_v4`, 31 files `F01.mp3` … `F31.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no "Model-Checked Rust", no "video 3 of 5", no end card naming a series. The Kani basics it needs (a harness, `kani::any()`, reading a result) come back as one frame of plain facts (S1.1). It never says "the guide", "the book", "the tutorial", "the reference", "this section", a page or section number, or a page title used as a pointer, and it never mentions the blog or the RFC book. Page tags like *[pp. 45–46]* are production notes only. No recorded line breaks these rules; the borderline ones are listed in Appendix D and left as recorded.
- **No people.** No authors, contributors or issue numbers. The recorded voice names nobody ("someone changes init", F18, is nobody in particular), and the screen adds nobody. Anything drawn is an object, a tool or a diagram, never a figure.
- **Forward references are dropped** on screen. The source points at the pages on stubbing, contracts and loop contracts; the screen names those features in one line each, with the orange padlock, and promises nothing more. The voiceover is fixed and makes no such promise.
- **Code and Kani output are real.** Every line of Rust on screen ran through Kani 0.68.0 in the old outline's check folder (`MCR/OUTLINE.md` Part 3, *Check* notes, and the storyboard's extra run in Appendix A.17), and every message is the one that version printed, cut to its key lines with the cut shown as "…". The two compile warnings every run prints are never shown. The source's slips are corrected on screen (Appendix A). Anything drawn that is not real output (moulds, stencils, gauges, the sorting chute) is labelled *illustration*, and invented values are labelled *for example*.
- **The voiceover is fixed.** Same 31 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s2 (11.28 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "harness" (12.0 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause-and-predict beats** (S2.3, S6.2 and S7.2), found by the `<gap 4>` in their recorded voiceover. Each shows its question, then the 4-second countdown ring runs in the top-right corner over the recorded silence. Nothing else moves during a gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S2-1 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what `kani::any()` stands for, what a constraint cuts away, what an attribute changes, where an unwinding bound stops a loop, what a stub replaces, how far a bound reaches. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-4's trough in S4-2 and S10-1; S3-2's comb in S4-3; S7-1's printed road in S7-3; S0-1's harness in S7-3; S11-1's shadow board in S12-1).
  - The metaphors come from one world, **a workshop**: moulds and casting trays, a stencil, a finger-joint jig, a cutting mat, a job ticket, a go / no-go gauge, a pattern roller, drill bits, a tape measure, a template, a shadow board. Each object appears on one slide only, apart from the named callbacks.
  - Nothing repeats the signature devices of other videos (`REMOTION_GUIDE.md` §11, the Verified Rust outlines' Appendix F, Part 6 of this series): no conveyor, staircase, lidded boxes, claim tickets, cartridges, calipers, clamp, sieve, unwind dial, cut coil, gold bracket over a byte strip, or *VERIFIED* stamp. The verdict stamp is the series' readout, a recurring element; it is the main idea of no slide except the answer to pause beat 2, where the device is the regrade.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - The six heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning, for a few seconds:
    - `emboss`: `#[derive(kani::Arbitrary)]` taking an impression of the struct's shape in clay (S4-1);
    - `drop-shadow`: the harnesses lifted off the page when Kani collects them (S5-2);
    - `curves`: the whole frame regraded while the failed check stays exactly as it was, because `should_panic` changes only the judgement (S6-2);
    - `waves`: every reading the hardware could give, rolling across the readout once the stub is in (S9-1);
    - `sphere`: the bug as a blister rising under the surface just past the checked edge (S10-3);
    - `checkerboard`: one shared bound making a square of length pairs for two bounded fields (S10-4).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins and pans). The effects' parameters are not yet checked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:27.8 of recorded speech (1167.8 s over 31 frames), about **19:48** with ~0.65 s per scene for tails and gaps. 13 sections, 31 slides. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, `struct`/`enum`, traits, `Vec`, `Option`, `cargo test`, and ideally property-based testing. Has never used a model checker or a SAT solver. |
| **Thesis** | A harness has two halves: the values that go in, and the instructions written on top. `kani::any()` is every *valid* value of a type, through the `Arbitrary` trait; `any_where` and `assume` narrow it, and you can derive it or write it for your own types. Attributes mark a harness and change how it is checked: `proof`, `should_panic`, `unwind`, `solver`, and the experimental `stub` and contract attributes. Types with no fixed size, like `Vec`, get no `any()`; `bounded_any` gives every value up to a bound, and a proof with a bounded input is exactly as strong as its bound. `kani list` shows what harnesses and contracts a project has. |
| **One-line answer** | Let every input be possible, know how far your proof reaches, and let Kani show you the one that breaks your code. |

**Terminology (each is already in the recorded voiceover):**
- **Harness:** a function marked `#[kani::proof]`, like a test with no chosen input; the smallest unit Kani verifies, with one verdict. **Attribute:** what is written on top of it.
- **`kani::any()`:** every value of a type at once. **`Arbitrary`:** the trait it comes from (`any()`, `any_array`). **Valid value:** a value the type can legally hold (no surrogate `char`, no zero `NonZeroU8`).
- **`kani::any_where`**, **`kani::assume`:** keep only the values where a condition holds; a narrower cloud is a weaker claim.
- **Derive** (`#[derive(kani::Arbitrary)]`) and a hand-written `impl kani::Arbitrary`; **`Invariant`** (named only).
- **Check:** one property Kani verifies, named *function.class.number*, with a status. **Verdict:** the `VERIFICATION:-` line. **Class:** the middle part of a check's name; in 0.68.0 every panic is in class `assertion`.
- **Negative verification:** `#[kani::should_panic]`, a harness expected to panic.
- **Unwinding, unwinding assertion, unwind value:** a loop copied out lap by lap, the check at the end that asks for more laps, and `#[kani::unwind(N)]`'s N (most iterations + 1).
- **SAT solver** (CaDiCaL, MiniSat, Kissat), **SMT solver** (Z3, Bitwuzla, cvc5, named), `#[kani::solver]`.
- **Stub** (`#[kani::stub]`), **contract attributes** (names only), **`-Z` flag** (experimental features).
- **Bound, `kani::bounded_any`, `BoundedArbitrary`, `#[bounded]`:** every value up to a size; a bounded proof says nothing past its bound.
- **`kani list`**, **`cargo kani list`:** the Contracts and Standard Harnesses tables.
- **Kani** is said "Kah-nee" (Appendix B records how this recording reads it).

### Notation on screen
- **Code is real and short,** JetBrains Mono with ligatures off, at most about twelve lines in a panel. Each line has a thin gutter bar for its role.
- **Kani's output is cut** to the `Check N:` block(s) that matter, the `SUMMARY` lines, the `VERIFICATION:-` line and, where it matters, the `Complete - …` line, with "…" for the cut. The `#![feature(register_tool)]` warning (every run) and the `unsupported constructs: caller_location (1), foreign function (1)` warning (every run that makes a `char`) are never shown. Tabs before `- Status:` become spaces.
- **Code that needs `use kani::Arbitrary;`** comes from the Cargo crate `my_crate/` (edition 2021); single-file runs compile as Rust 2015, where that import fails without `extern crate kani;`. The screen avoids the import where it can (`kani::any()` on an array type instead of `any_array`).
- **Mono rules:** write 1/2, never ½; use ⇒, never ⟹, for "becomes" in captions. Large numbers in captions are spaced (`4 294 967 295`); in code they are as typed.
- **Never more than about four lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours,** as everywhere in the series, with a thin gutter bar on each code line:
  - **the code under test** (ordinary Rust): blue #6aa9ff;
  - **nondeterministic values** (`kani::any()`, `any_where`, `Arbitrary`, `bounded_any`) and **contracts**: lilac #b39dff;
  - **harnesses** and Kani's own attributes and calls (`#[kani::proof]`, `kani::assume`, `#[kani::unwind]`, `#[kani::solver]`): teal #5ec4b6.
- **Results:** a check that holds is green #5fd99a with ✓ (`SUCCESS`, `SATISFIED`); a failed check red #ff6b6b with ✗ (`FAILURE`, `UNSATISFIABLE`); `UNREACHABLE` and `UNDETERMINED` amber #ffbf5e with "?".
- **Assumptions and bounds** (`kani::assume`, unwind limits, `bounded_any` sizes, the stop block, the tape's lock) are gold #ffbf5e. Gold and amber share a hex in the series palette; amber always carries a "?" or the word `NONE`, so the two never meet without a glyph.
- **Stubs, experimental `-Z` features and unchecked ground** are orange #e08a5b with a small padlock.
- **Cover properties** (`kani::cover!`) are rose #ee8fd8.
- **Workshop objects** (moulds, stencil, jig, gauge, roller, bits, tape, template, board) are drawn as flat line art in slate #9aa3b5 with the role colour of what they hold, never photographic, and each carries the label *illustration*.

### Recurring elements
1. **The code panel.** Rounded card, role gutter bars, lines that light in their role colour when spoken.
2. **The CBMC machine.** A slate box labelled *CBMC*, with a small SAT box inside when the narration says "solver". The harness and the code it calls go in; a verdict comes out. It never shows its insides (S0-1, S5-2, S8-1).
3. **The verdict readout.** The cut `SUMMARY` line and the `VERIFICATION:-` stamp line (the kit's `Stamp`), green or red, beside the run it belongs to. It reports; it is not a slide's device.
4. **The lilac pour.** Every possible input drawn as lilac poured into a shape (a mould, a tray, a cavity, a rule), and a counterexample as one red value lifted out of it.
5. **The countdown ring.** Top-right, 4 s, on the three pause beats only (S2.3, S6.2, S7.2).

### Running examples (all from the source or the check folder)
- **Reversing a vector:** `reverse_vector`, `bad_reverse_vector` (stops reversing after 16 elements and pushes `T::default()`), and `check_reverse_is_its_own_inverse` with `kani::bounded_any::<_, 16>()` and `#[kani::unwind(17)]` (S0, S7.3, S10.1–S10.3).
- **Halve, then double:** `halve_then_double(x: u8)` and `check_round_trip` (S1).
- **Three inputs:** `my_function(x: u32, y: bool, z: [char; 10])` asserting `z[3] != 'Q'` when `y && x == 7` (S2.2).
- **Valid values:** `char_is_always_valid`, `NonZeroU8`, and `Vec<u8>`, which has no `any()` (S2.3–S2.4).
- **Even numbers below 1000:** `verify_with_constraints` with `any_where` and `assume` (S3).
- **Your own types:** `Point`, `Status`, `Bag`, `Even` (S4); `MyVector<T>` and `TwoBags` (S10.4).
- **A device that initialises once:** `Device`, `init`, `cannot_init_device_twice` (S6).
- **Loops:** `sum_to` over `0..n` (S7.1); `my_sum` over `vec![1, 2, 3]` (S7.2–S7.3).
- **Sorting three numbers** under `#[kani::solver(cadical)]` (S8); **a sensor** stubbed by `mock_sensor` (S9.1).
- **`my_crate`:** four functions under contract and six harnesses, for `kani list` (S11).

### Pause beats (4 s countdown ring each)
1. **S2.3, A char that isn't.** The `char_is_always_valid` harness. *Can `kani::any()` hand back a `char` that's in the gap, or above 0x10FFFF?* *(No; `kani::any()` only produces valid `char`s: `** 0 of 69 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`.)*
2. **S6.2, A check failed.** `cannot_init_device_twice` under `#[kani::should_panic]`, and its real check block, `Check 1: Device::init.assertion.1 … Status: FAILURE … "assertion failed: !self.is_init"`, `** 1 of 13 failed`. *A check failed. What's the verdict?* *(SUCCESSFUL, even though a check failed: `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`.)*
3. **S7.2, Three elements, unwind 3.** `my_sum` over `vec![1, 2, 3]`, the harness under `#[kani::unwind(3)]`. *Three elements, unwind 3. What does Kani say?* *(It fails; 3 isn't enough for 3 iterations: `Failed Checks: unwinding assertion loop 0`, `** 1 of 202 failed (201 undetermined)`, `VERIFICATION:- FAILED`.)*

---

## S0. Cold open (~1.1 min) *[pp. 51–52]*

**S0.1: It passes for every vector**
- A function that reverses a vector, with a bug: past sixteen elements it stops reversing and pushes `T::default()`, which for a `bool` is `false`.
- A harness asks for every `Vec<bool>` up to length 16, reverses it twice and checks every element comes back where it started.
  ```rust
  fn bad_reverse_vector<T: Default>(mut input: Vec<T>) -> Vec<T> {
      let mut reversed = vec![];
      for i in 0..input.len() {
          if i < 16 {
              reversed.push(input.pop().unwrap());
          } else {
              reversed.push(T::default())
          }
      }
      reversed
  }

  #[kani::proof]
  #[kani::unwind(17)]
  fn check_reverse_is_its_own_inverse() {
      let input: Vec<bool> = kani::bounded_any::<_, 16>();
      let double_reversed = bad_reverse_vector(bad_reverse_vector(input.clone()));
      for i in 0..input.len() {
          assert_eq!(input[i], double_reversed[i])
      }
  }
  ```
- Kani checks every length from 0 to 16 and every pattern of `true` and `false` at once: `** 0 of 605 failed (10 unreachable)`, `VERIFICATION:- SUCCESSFUL`.

*Voiceover (recorded, F01, 33.6 s; cues s1 2.64 · s2 11.28 · s3 21.36 · s4 29.12):*
> Here's a function that reverses a vector. {s1} It has a bug. After sixteen elements it stops reversing, and pushes the default value instead, which for a bool is false. {s2} Here's a Kani harness for it. It asks for any vector of bools up to length sixteen, reverses it twice, and checks that every element comes back where it started. {s3} Kani checks every one of those vectors at once: every length from zero to sixteen, every pattern of trues and falses. {s4} The verdict: verification successful. Not one of them fails.

*Animation, slide S0-1 · It passes for every vector*
- `bad_reverse_vector` sets in at the left (blue gutter). After s1 (2.64 s), on "sixteen" (4.3 s) the `if i < 16` line warms gold; on "default" (7.4 s) the `T::default()` line takes a red underline, and on "false" (10.3 s) a small chip under it reads `bool::default() == false`.
- s2 (11.28 s): the harness card slides in at the right (teal gutter). On "any" (14.0 s) `kani::bounded_any::<_, 16>()` lights lilac with its `16` in gold; on "twice" (17.4 s) two curved arrows loop over the nested calls; on "started" (20.4 s) the `assert_eq!` line lights.
- **The device: a casting tray with a stop block.** s3 (21.36 s): under the harness, a long open tray of cells with a gold stop block after the sixteenth cell (*illustration*). On "every" (22.2 s) lilac pours along the tray up to the block. On "length" (24.6 s) the castings lift out in a stepped fan, one per length, from an empty one on "zero" (25.2 s) to the full 16-cell one on "sixteen" (25.8 s). On "pattern" (27.0 s) each casting's cells show `T` and `F` in its own pattern, every casting different (seeded by its length, not by the frame).
- s4 (29.12 s): the fan slides into the CBMC machine. On "successful" (30.9 s) the green readout: `** 0 of 605 failed (10 unreachable)`, `VERIFICATION:- SUCCESSFUL`. Nothing else moves to the end.

**S0.2: One element more**
- The proof is real, and the code is wrong. Raise the bound by one: `bounded_any::<_, 17>()` and `#[kani::unwind(18)]`.
- Kani finds a counterexample: a vector of 17 `bool`s whose first element is `true` (the rest don't matter). Twice "reversed", position 0 comes back `false`.
  ```
  Check 34: check_reverse_is_its_own_inverse.assertion.1
           - Status: FAILURE
           - Description: "assertion failed: input[i] == double_reversed[i]"
  …
   ** 1 of 605 failed (10 unreachable)
  …
  VERIFICATION:- FAILED
  ```
- The first proof was true; it just wasn't about what we thought. Title card: **Up to Sixteen**, and the promise: what goes into a harness, what goes on top of it, how far a proof reaches.

*Voiceover (recorded, F02, 35.2 s; cues s1 3.68 · s2 10.40 · s3 23.84 · s4 28.40):*
> So the proof is real, and the code is wrong. {s1} Now raise the bound by one: vectors up to length seventeen, and the unwind limit up to eighteen. {s2} This time Kani finds a counterexample. A vector of seventeen bools, the first one true. Reverse it twice with the broken function, and position zero comes back false. Verification failed. {s3} The first proof was true. It just wasn't about what we thought it was about. {s4} This video is about what goes into a harness, what goes on top of it, and how far a proof really reaches.

*Animation, slide S0-2 · One element more*
- The tray from S0-1 stays, small, at the top, its green readout beside it. On "real" (1.1 s) the readout gets a small ✓ chip, *the proof*; on "wrong" (2.6 s) the `if i < 16` line flashes red once, *the code*.
- **The device: the stop block moves one notch.** s1 (3.68 s): on "raise" (3.9 s) the gold stop block slides one cell to the right, and the `16` in the call rolls to `17` like an odometer digit; on "unwind" (8.1 s) `#[kani::unwind(17)]` rolls to `18`.
- s2 (10.4 s): on "counterexample" (12.1 s) one red 17-cell casting drops out of the tray; on "true" (16.1 s) its first cell reads `T`. On "Reverse" (17.0 s) the casting turns end over end on a CSS 3D axis, twice; on "zero" (19.8 s) position 0 rings red, and on "false" (20.9 s) it reads `F`. On "failed" (22.8 s) the red readout: the `Check 34` block, `** 1 of 605 failed (10 unreachable)`, `VERIFICATION:- FAILED`.
- s3 (23.84 s): the two readouts sit side by side, green under a gold *16*, red under a gold *17*. Nothing moves until s4.
- s4 (28.4 s): the tray fades to a faint outline and the title sets over it: **Up to Sixteen**. Three short lines appear under it: on "harness" (30.5 s) *what goes into a harness*, on "top" (31.9 s) *what goes on top of it*, on "far" (33.2 s) *how far a proof reaches*. No series line.

---

## S1. What to carry in (~0.7 min) *(a refresher; no source pages)*

**S1.1: What to carry in**
- Three things this video leans on, stated as plain facts: a harness is like a test with no chosen input, marked `#[kani::proof]`; `kani::any()` is every value at once; the result is a list of checks, each with a name (*function.class.number*) and a status, and a verdict at the bottom.
  ```rust
  fn halve_then_double(x: u8) -> u8 {
      (x / 2) * 2
  }

  #[kani::proof]
  fn check_round_trip() {
      let x: u8 = kani::any();
      assert!(halve_then_double(x) == x);
  }
  ```
  ```
  Check 4: check_round_trip.assertion.1
           - Status: FAILURE
           - Description: "assertion failed: halve_then_double(x) == x"
  …
   ** 1 of 4 failed
  …
  VERIFICATION:- FAILED
  ```
- Any odd number breaks it: 1 halves to 0 and doubles back to 0.

*Voiceover (recorded, F03, 41.7 s; cues s1 8.24 · s2 16.32 · s3 23.60):*
> Three things to carry in. Here's a tiny function: halve a byte, then double it. And under it, a harness. {s1} A harness is like a test with no chosen input. Kani finds every function marked the kani proof attribute and checks it. {s2} The input comes from kani any. That's not a random byte. It's all two hundred and fifty-six of them at once. {s3} And the result comes back as a list of checks. Each has a name, function dot class dot number, and a status. Check four failed, so the stamp at the bottom says verification failed. Any odd number breaks it: one halves to zero, and doubles back to zero.

*Animation, slide S1-1 · What to carry in*
- **The device: a tool roll.** On "carry" (0.8 s) a rolled canvas tool roll at the left unrolls across the lower half of the screen, showing three empty pockets (*illustration*). Above it, `halve_then_double` types in on "halve" (3.6 s) (blue gutter), and `check_round_trip` on "harness" (7.1 s) (teal gutter).
- s1 (8.24 s): pocket 1 fills with the `#[kani::proof]` line, teal. Behind it a grey test line, `assert_eq!(halve_then_double(6), 6)` (*for example*), and on "chosen" (10.2 s) its `6` is struck through. On "marked" (13.2 s) the attribute in the code panel above glows teal.
- s2 (16.32 s): pocket 2 fills with `let x: u8 = kani::any();`, lilac. On "random" (19.4 s) a single grey byte, `173`, appears and is struck through; on "fifty-six" (21.6 s) a 16 × 16 grid of all 256 bytes fills with lilac at once, with a count chip *256*.
- s3 (23.6 s): pocket 3 fills with the cut output. Small labels set under the check's name as they are read: "function" (27.8 s) under `check_round_trip`, "class" (28.6 s) under `assertion`, "number" (29.4 s) under `1`; on "status" (30.6 s) the `FAILURE` line takes ✗; on "stamp" (33.2 s) the red `VERIFICATION:- FAILED`.
- On "odd" (37.0 s) the cell `1` lifts out of the grid in red; on "halves" (39.0 s) it becomes `0`, and on "doubles" (40.2 s) `0` again, beside the struck-out `1`.

---

## S2. Every value of a type (~2.6 min) *[pp. 41–42]*

**S2.1: Where any() comes from**
- `kani::any()` comes from a trait, `Arbitrary`. Its one method that matters, `any()`, has one job: stand for every value of the type. For `kani::any::<u32>()` you get `u32`'s method.
  ```rust
  pub trait Arbitrary
  where
      Self: Sized,
  {
      fn any() -> Self;
      fn any_array<const MAX_ARRAY_LENGTH: usize>() -> [Self; MAX_ARRAY_LENGTH] {
          [(); MAX_ARRAY_LENGTH].map(|_| Self::any())
      }
  }
  ```
- `any_array` builds an array of N independent `any()` values; `kani::any()` on an array type does the same job and needs no import.
- Kani implements it for the primitive types and some standard library types (arrays, tuples, `Option`, the non-zero integers): a type gets `any()` when Kani can represent every value it could hold.

*Voiceover (recorded, F04, 44.4 s; cues s1 5.12 · s2 17.92 · s3 29.12):*
> So where does kani any come from? From a trait, Arbitrary. {s1} It has one method that matters, any, and one job: stand for every value of the type. When you write kani any and the type is u-thirty-two, you get this method for u-thirty-two. {s2} There's a helper, any array, which builds an array of N independent any values. You rarely need it by name: asking kani any for an array type does the same job. {s3} Kani implements Arbitrary for the primitive types, and for some standard library types: arrays, tuples, Option, the non-zero integers. The rule behind the list: a type gets any when Kani can represent every value it could hold.

*Animation, slide S2-1 · Where any() comes from*
- On "trait" (3.3 s) the `Arbitrary` trait card sets in at the left (lilac gutter); on "Arbitrary" (4.0 s) its name lights.
- s1 (5.12 s): on "any" (7.2 s) `fn any() -> Self;` lights and the rest of the card dims. **The device: a mould per type.** On "every" (9.7 s) an empty mould labelled `Self` appears beside the method (*illustration*); on "type" (10.6 s) lilac fills it to the brim, *every value of the type*. On "u-thirty-two" (14.0 s) the label changes to `u32` and `let x: u32 = kani::any();` appears beside it; on "method" (16.0 s) a thin arrow joins the call to the mould.
- s2 (17.92 s): on "array" (19.4 s) `any_array` lights faintly, and a gang mould slides in, N identical cavities side by side. On "independent" (21.4 s) the cavities fill one by one, left to right, each to its own shade of lilac. On "type" (27.2 s) `let z: [u8; 4] = kani::any();` replaces the `any_array` call under the same gang mould: *same job*.
- s3 (29.12 s): a pegboard rack slides in at the right, and one small mould is hung on a peg for each type as it is named: "primitive" (31.0 s) `u8` … `i128`, `bool`, `char`; "arrays" (34.7 s) `[T; N]`; "tuples" (35.2 s) `(A, B)`; "Option" (36.0 s) `Option<T>`; "non-zero" (36.8 s) `NonZeroU8` …. On "rule" (38.8 s) a caption sets under the rack: *a type gets `any()` when Kani can hold every value it could take*.

**S2.2: Three inputs at once**
- `my_function` takes a `u32`, a `bool` and ten `char`s, and asserts that the fourth `char` isn't `'Q'`, but only when the `bool` is true and the number is 7. The harness asks `kani::any()` for all three.
  ```rust
  fn my_function(x: u32, y: bool, z: [char; 10]) {
      if y && x == 7 {
          assert!(z[3] != 'Q');
      }
  }

  #[kani::proof]
  fn verify_function() {
      let x: u32 = kani::any();
      let y: bool = kani::any();
      let z: [char; 10] = kani::any();
      my_function(x, y, z);
  }
  ```
- `x` is every `u32`, `y` is both values, `z` is ten independent `char`s. Kani reports `Check 7: my_function.assertion.2 … FAILURE … "assertion failed: z[3] != 'Q'"`, `** 1 of 265 failed (7 unreachable)`.
- It doesn't try values one at a time: it finds the one combination that breaks the assert, `y = true`, `x = 7`, `z[3] = 'Q'`.

*Voiceover (recorded, F05, 42.4 s; cues s1 17.20 · s2 27.84 · s3 31.60):*
> Here's a function with three inputs: a u-thirty-two, a bool, and an array of ten chars. It asserts that the fourth char isn't a capital Q, but only when the bool is true and the number is seven. The harness asks kani any for all three. {s1} So x is every u-thirty-two, y is both true and false, and z is ten slots, each one any char, independent of the others. {s2} Kani reports a failure: the assertion about the Q. {s3} It doesn't try values one at a time and hope. It found the one combination of three inputs that breaks the assert: y true, x seven, and a Q in slot three.

*Animation, slide S2-2 · Three inputs at once*
- `my_function` (blue) and `verify_function` (teal) set in at the left. On "Q" (9.6 s) `z[3] != 'Q'` lights; on "seven" (13.0 s) the guard `y && x == 7`; on "harness" (14.0 s) the three `kani::any()` lines, lilac.
- **The device: three perforated templates.** s1 (17.2 s): three thin plates stand in a row at the right, seen at an angle in CSS 3D, one per input (*illustration*). On "x" (17.9 s) the `x: u32` plate, punched along its whole length, *0 … 4 294 967 295*; on "y" (20.2 s) the `y: bool` plate with two holes, `true` and `false`; on "z" (22.7 s) the `z: [char; 10]` plate with ten slots, and on "independent" (26.0 s) a small lilac char cloud wells up in each slot, each out of step with the others.
- s2 (27.84 s): on "failure" (28.8 s) a terminal under the code prints the `Check 7` block and `** 1 of 265 failed (7 unreachable)`; red readout.
- s3 (31.6 s): on "time" (33.2 s) a grey pointer starts stepping along the `x` plate one hole at a time, and is struck through after three steps. On "combination" (35.4 s) the plates swing to face the viewer and slide until three holes line up, each lighting red as it is named: on "true" (39.0 s) `true`, on "seven" (40.1 s) `7`, on "three" (41.8 s) `'Q'` in slot 3. A single red beam passes straight through all three.

**S2.3: Pause: a char that isn't?** *(pause 1)*
- Every value means every *valid* value. A `char` is stored in 32 bits, but most bit patterns aren't a `char`: the surrogate gap `0xD800 … 0xDFFF`, and everything above `0x10FFFF`.
  ```rust
  #[kani::proof]
  fn char_is_always_valid() {
      let c: char = kani::any();
      let n = c as u32;
      assert!(n <= 0x10FFFF);
      assert!(n < 0xD800 || n > 0xDFFF);
  }
  ```
- **Pause:** *Can `kani::any()` hand back a `char` that's in the gap, or above 0x10FFFF?*
- Never: `** 0 of 69 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`. `kani::any()` only makes values that are legal for the type, the same values safe Rust can make.

*Voiceover (recorded, F06, 39.1 s; cues s1 6.24 · s2 15.92 · s3 30.20 · s4 30.20; pause 26.20–30.20 s):*
> Every value means every valid value. A char is stored in thirty-two bits. {s1} But most of those bit patterns aren't a char. There's a gap in the middle, the surrogate range, and everything above the highest Unicode code point is out too. {s2} Here's a harness that takes any char, turns it into a number, and asserts it's in neither of those places. Can kani any hand back a char in the gap, or above the top? {s3} `<gap 4>` {s4} Never. Verification successful. kani any only makes values that are legal for the type, the same values safe Rust can make.

*Animation, slide S2-3 · Pause: a char that isn't?*
- On "char" (3.5 s) a single `char` cell sets in; on "thirty-two" (4.7 s) it stretches into a long steel rule of 32 bits, `0` to `0xFFFFFFFF`, marked *not to scale*.
- **The device: masking tape over what isn't a `char`.** s1 (6.24 s): on "gap" (9.4 s) a strip of hatched masking tape is laid over `0xD800 … 0xDFFF`, labelled *surrogates* on "surrogate" (10.6 s); on "above" (12.4 s) a second, much longer strip rolls out over everything past `0x10FFFF`, covering most of the rule. On "out" (14.8 s) a caption: *most bit patterns aren't a `char`*.
- s2 (15.92 s): `char_is_always_valid` types in (teal). On "number" (18.8 s) `let n = c as u32;` lights; on "neither" (20.6 s) the two asserts light, each joined by a thin line to its strip of tape. On "Can" (22.3 s) the question sets in, amber: *Can `kani::any()` hand back a `char` that's in the gap, or above 0x10FFFF?*
- **Pause** (26.20–30.20 s): the countdown ring runs, top right. Nothing else moves.
- s4 (30.20 s): on "Never" (30.2 s) lilac pours along the rule and pools only on the bare steel, running off both strips of tape; on "successful" (32.0 s) the green readout, `** 0 of 69 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`. On "legal" (35.5 s) a caption: *only values legal for the type, as in safe Rust*.

**S2.4: Valid values, and where it stops**
- `NonZeroU8` is a byte that can't be zero; the type says so. `kani::any()` never gives zero for it, so the divide-by-zero check in `200 / n.get()` passes (`** 0 of 10 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`).
- Ask `kani::any()` for a `Vec<u8>` and the harness doesn't compile:
  ```
  error[E0277]: the trait bound `std::vec::Vec<u8>: kani::Arbitrary` is not satisfied
  ```
- A vector can be any length; there's no "every value" Kani could hold for it. To get one, you give it a bound.

*Voiceover (recorded, F07, 33.0 s; cues s1 2.48 · s2 7.76 · s3 16.24 · s4 25.52):*
> One more example of the same idea. {s1} A non-zero u-eight is a byte that can't be zero. The type says so. {s2} So when Kani checks two hundred divided by n, the divide-by-zero check passes. any never gives zero for this type. {s3} And here's where it stops. Ask kani any for a Vec of u-eight, and the harness doesn't even compile: Vec doesn't implement Arbitrary. {s4} A vector can be any length. There's no every value that Kani could hold for it. To get one, you have to give it a bound.

*Animation, slide S2-4 · Valid values, and where it stops*
- s1 (2.48 s): a byte mould of 256 small cavities (16 × 16) sets in, labelled `NonZeroU8`. On "zero" (5.4 s) a slate plug is pressed into cavity `0`; on "so" (7.0 s) lilac fills the other 255.
- s2 (7.76 s): `nonzero_is_never_zero` types in (teal). On "divided" (9.4 s) `200 / n.get()` lights; on "passes" (12.3 s) a green ✓ sets beside it and the readout prints `** 0 of 10 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. On "never" (14.0 s) the plug glints once.
- s3 (16.24 s): on "Vec" (19.8 s) `let v: Vec<u8> = kani::any();` types in; on "compile" (22.1 s) the red `error[E0277]` line sets under it.
- **The device: a trough with no end wall.** s4 (25.52 s): on "vector" (25.7 s) a trough of cells sets in from the left edge (*illustration*); on "length" (26.7 s) the camera pans right along it while cells keep coming, no end wall in sight, and a thin lilac pour runs along its floor without ever filling it. On "bound" (32.2 s) the pan stops and a dashed gold outline of a stop block appears in the trough: *give it a bound*. (It becomes solid in S10-1.)

---

## S3. Narrowing the cloud (~1.3 min) *[p. 42]*

**S3.1: any_where: keep what fits**
- Sometimes every value is too many. `kani::any_where` takes a condition and keeps only the values that meet it: here, `x < 1000`.
  ```rust
  #[kani::proof]
  fn verify_with_constraints() {
      let x: u32 = kani::any_where(|t| *t < 1000); // x < 1000
      kani::assume(x % 2 == 0);                    // x is even
      my_function(x);
  }
  ```
- What's left is 0 … 999: two steps in one line, any value, then keep only those where the condition holds.

*Voiceover (recorded, F08, 34.7 s; cues s1 10.56 · s2 22.16 · s3 27.20):*
> Sometimes every value is too many. Here's a harness that starts with an ordinary u-thirty-two: every value from zero to about four billion. {s1} The first line uses kani any where. It takes a closure, a condition, and keeps only the values that meet it. Here, x less than a thousand. Everything else is gone. {s2} Zoom in, and what's left is the numbers from zero to nine hundred and ninety-nine. {s3} You can read any where as two steps in one line: make any value, then keep only the ones where the condition holds.

*Animation, slide S3-1 · any_where: keep what fits*
- On "harness" (3.7 s) `verify_with_constraints` types in (teal), its second line dimmed for now. On "every" (7.1 s) the whole `u32` bar draws under it in lilac, labelled `0` and, on "billion" (9.5 s), `4 294 967 295`.
- s1 (10.56 s): on "where" (12.5 s) `kani::any_where(|t| *t < 1000)` lights lilac, and on "closure" (13.7 s) the closure turns gold. **The device: a stencil.** On "thousand" (19.3 s) a gold stencil sheet drops over the bar (*illustration*); its only cut-out is a sliver at the far left. On "Everything" (20.2 s) a spray of lilac passes over it, and when the sheet lifts on "gone" (21.2 s) only the sliver is painted; the rest of the bar is bare.
- s2 (22.16 s): on "Zoom" (22.2 s) the camera pushes in on the sliver until it fills the width; its ends are labelled on "zero" (24.6 s) `0` and on "ninety-nine" (25.9 s) `999`.
- s3 (27.2 s): two small step tiles set under the bar: on "make" (30.7 s) *1 · any value*, on "keep" (32.2 s) *2 · keep it if the condition holds*.

**S3.2: assume: a comb**
- The second line, `kani::assume(x % 2 == 0)`, does the same job as its own line: Kani throws away every path where the condition is false. What's left is a comb: 0, 2, 4, … 998.
- The function being checked asserts all three facts, and all hold:
  ```rust
  fn my_function(x: u32) {
      assert!(x < 1000);
      assert!(x % 2 == 0);
      assert!(x <= 998);
  }
  ```
  `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`.
- The top end is exact: with `kani::cover!`, 998 is reached and 999 never is (`** 1 of 2 cover properties satisfied`). A narrower cloud means a weaker claim: the function is proved only for the values that are left.

*Voiceover (recorded, F09, 44.6 s; cues s1 2.40 · s2 20.48 · s3 29.88 · s4 37.52):*
> The second line narrows it again. {s1} kani assume says x modulo two is zero. It does the same job as any where, as its own line: Kani throws away every path where the condition is false. Every odd number is gone, and what's left is a comb: zero, two, four, and so on. {s2} The function being checked asserts all three facts: under a thousand, even, and at most nine hundred and ninety-eight. All three hold. {s3} And the top end is exactly right: Kani can reach nine hundred and ninety-eight, and never reaches nine hundred and ninety-nine. {s4} One warning. A narrower cloud means a weaker claim. You've proved the function only for the values that are left.

*Animation, slide S3-2 · assume: a comb*
- The painted sliver from S3-1 lies along the bottom as a board of numbered fingers, `0 … 15`, `…`, `996 … 999`.
- **The device: a finger-joint jig.** s1 (2.4 s): on "assume" (3.0 s) `kani::assume(x % 2 == 0);` lights gold. The board slides into a finger-joint jig (*illustration*); on "throws" (10.4 s) a gold router bit runs along it, and on "odd" (14.0 s) it takes out every odd finger in one pass. On "comb" (16.7 s) the comb is left; the first fingers are labelled as they are read, "zero" (17.4 s), "two" (18.2 s), "four" (18.9 s).
- s2 (20.48 s): `my_function` (blue) sets in at the top right. Its three asserts take ✓ in turn: on "thousand" (24.2 s) `x < 1000`, on "even" (25.2 s) `x % 2 == 0`, on "ninety-eight" (27.2 s) `x <= 998`. On "hold" (29.0 s) the readout: `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`.
- s3 (29.88 s): two rose markers stand over the comb's right end: on "reach" (32.6 s) the one over 998 lights, *reached*; on "never" (34.6 s) the one over 999 stays dark, *never reached*.
- s4 (37.52 s): on "narrower" (38.8 s) the full `u32` bar returns faintly above the comb, for scale; on "proved" (41.8 s) a caption: *proved only for the values that are left*.

---

## S4. Your own types (~1.7 min) *[pp. 42–43]*

**S4.1: Derive it: a struct**
- For your own types, derive it: put `#[derive(kani::Arbitrary)]` on a struct and `kani::any()` works for it. A `Point` gets any `x` and any `y`, each a full `i32`.
  ```rust
  #[derive(kani::Arbitrary)]
  struct Point {
      x: i32,
      y: i32,
  }

  fn process_point(p: Point) -> i32 {
      p.x + p.y
  }
  ```
- Kani finds the addition can overflow: `Check 1: process_point.assertion.1 … FAILURE … "attempt to add with overflow"`, `** 1 of 1 failed`. For example, the largest `i32` plus one.
- Deriving `Arbitrary` gives every `Point`, including the ones you didn't think of.

*Voiceover (recorded, F10, 28.1 s; cues s1 9.20 · s2 14.80 · s3 19.92):*
> For your own types, the easiest way in is to derive it. Put derive kani Arbitrary on a struct, and kani any works for it. {s1} A Point gets any x and any y, each a full i-thirty-two cloud. {s2} This function adds the two fields, and Kani finds that the addition can overflow. {s3} For example, the largest i-thirty-two plus one. Deriving Arbitrary gives you every Point, including the ones you didn't think of.

*Animation, slide S4-1 · Derive it: a struct*
- `Point` types in with its `#[derive(kani::Arbitrary)]` line (lilac gutter on the derive), and `process_point` (blue) and `verify_point` (teal) under it.
- **The device: an impression taken from the type.** On "derive" (4.4 s) a copy of the `Point` card lifts off the code and presses face-down into a slab of lilac clay at the right (*illustration*). On "struct" (6.2 s) the card lifts away, and `emboss` brings up the impression in relief for about 2.5 s: the card's outline and two cavities, `x: i32` and `y: i32`. The relief has settled into a plain drawn mould by "works" (8.1 s).
- s1 (9.2 s): on "x" (10.5 s) lilac pours into the `x` cavity, on "y" (11.4 s) into `y`; on "cloud" (13.8 s) each is labelled *every `i32`*.
- s2 (14.8 s): on "adds" (15.5 s) `p.x + p.y` lights; on "overflow" (18.7 s) the terminal prints the `Check 1` block and `** 1 of 1 failed`; red readout.
- s3 (19.92 s): on "largest" (21.0 s) `2147483647` lifts out of the `x` cavity in red, and on "one" (22.8 s) `1` out of the `y` cavity, labelled *for example*. On "Point" (25.7 s) a caption: *every `Point`, including the ones you didn't think of*.

**S4.2: Derive it: an enum**
- Enums work the same way: a derived `any()` can be any variant with any payload.
  ```rust
  #[derive(kani::Arbitrary)]
  enum Status {
      Ready,
      Processing(u32),
      Error { code: (char, i32) },
  }
  ```
- A harness matches on it with a `kani::cover!` in each arm, at the extremes (`Processing(u32::MAX)`, `Error` with `'\u{10FFFF}'` and `-1`): `** 3 of 3 cover properties satisfied`.
- The rule: derive works when every field already implements `Arbitrary`. `#[derive(kani::Arbitrary)] struct Bag { items: Vec<u8> }` fails: `error[E0277]: the trait bound \`std::vec::Vec<u8>: kani::Arbitrary\` is not satisfied`.

*Voiceover (recorded, F11, 38.2 s; cues s1 11.20 · s2 15.20 · s3 27.76):*
> Enums work the same way. Here's a Status with three variants: Ready, Processing with a u-thirty-two, and Error with a pair of a char and an i-thirty-two. {s1} A derived any can be any variant, with any payload. {s2} This harness matches on it and puts a cover in each arm, at the extremes: Processing with the largest u-thirty-two, Error with the highest char and minus one. Kani reaches all three. {s3} There's one rule. Derive works when every field already implements Arbitrary. A struct with a Vec field doesn't derive: the Vec has no any of its own.

*Animation, slide S4-2 · Derive it: an enum*
- `Status` types in with its derive line (lilac). Each variant line lights as it is named: "Ready" (4.6 s), "Processing" (5.2 s), "Error" (7.7 s).
- **The device: a family mould.** s1 (11.2 s): one mould with three different cavities, fed by a single branching runner (*illustration*): a small empty pocket for `Ready`, a long bar for `Processing(u32)`, a two-part pocket `(char, i32)` for `Error`. On "variant" (13.0 s) lilac enters the sprue at the top and splits down all three branches at once; on "payload" (14.2 s) each cavity is full.
- s2 (15.2 s): `verify_status` types in under the code, one `kani::cover!` per arm. Rose ticks land on the cavities as the narration reaches them: on "cover" (17.4 s) `Ready`; on "Processing" (20.2 s) the bar's far end lights, `u32::MAX`; on "Error" (22.6 s) the pair's ends light, `'\u{10FFFF}'` and `-1`. On "reaches" (26.0 s) `** 3 of 3 cover properties satisfied`.
- s3 (27.76 s): on "rule" (28.3 s) the rule sets under the mould: *derive works when every field implements `Arbitrary`*. On "Vec" (34.0 s) `Bag { items: Vec<u8> }` tries to join the mould; its cavity is the open-ended trough from S2-4 (callback). On "derive" (35.4 s) the red `error[E0277]` line.

**S4.3: Write it yourself**
- To keep only some values of your type, write the `impl` yourself: make any value, assume what you want, wrap what's left.
  ```rust
  struct Even(u32);

  impl kani::Arbitrary for Even {
      fn any() -> Self {
          let val: u32 = kani::any();
          kani::assume(val % 2 == 0);
          Even(val)
      }
  }
  ```
- Kani builds its own `NonZeroU8` the same way: any byte, assume it isn't zero, wrap it. A harness asserting `(e.0 / 2) * 2 == e.0` for any `Even` verifies: `** 0 of 6 failed`, `VERIFICATION:- SUCCESSFUL`.
- Another way to say which values are valid: the `kani::Invariant` trait, with one method, `fn is_safe(&self) -> bool`.

*Voiceover (recorded, F12, 38.3 s; cues s1 9.04 · s2 14.40 · s3 24.64 · s4 31.52):*
> When you want only some values of your type, write the impl yourself. Here's Even, a u-thirty-two that should always be even. {s1} The any method makes any u-thirty-two, assumes it's even, and wraps what's left. {s2} So the cloud of u-thirty-twos becomes a comb. Kani builds its own non-zero u-eight the same way: take any byte, assume it isn't zero, wrap it. {s3} With that, a harness can take any Even and check that halving and doubling gives it back. It verifies. {s4} There's also another way to say which values of a type are valid: the Invariant trait, with one method, is safe.

*Animation, slide S4-3 · Write it yourself*
- On "Even" (5.2 s) `struct Even(u32);` and its hand-written `impl kani::Arbitrary for Even` type in (lilac gutter), with the `assume` line gold.
- **The device: cutting your own template.** s1 (9.04 s): a green cutting mat with a grid slides in at the right (*illustration*). On "makes" (10.0 s) a lilac `u32` strip is laid on it and the first body line lights; on "assumes" (11.8 s) a craft knife nicks out every odd notch along the strip and the `assume` line lights; on "wraps" (13.1 s) the cut strip slides into a sleeve printed `Even( )` and the last line lights.
- s2 (14.4 s): on "comb" (16.6 s) the cut strip is shown to be S3-2's comb (callback). On "non-zero" (18.7 s) a second, smaller mat below takes a `u8` strip, labelled *`NonZeroU8`, inside Kani*; on "zero" (23.0 s) the knife takes out only cell `0`, and on "wrap" (23.8 s) the strip slides into `NonZeroU8( )`.
- s3 (24.64 s): `even_halves_exactly` types in (teal); on "halving" (27.8 s) its assert `(e.0 / 2) * 2 == e.0` lights; on "verifies" (30.2 s) the green readout, `** 0 of 6 failed`.
- s4 (31.52 s): on "Invariant" (35.3 s) a grey footnote card: `trait kani::Invariant { fn is_safe(&self) -> bool; }`; on "method" (37.1 s) `is_safe` lights.

---

## S5. Marking a harness (~1.4 min) *[p. 44]*

**S5.1: Written on top of a harness**
- The second half of a harness: what's written on top of it. Everything Kani needs to know about a harness, apart from its body, goes there as an attribute.
- `#[kani::proof]` turns a function into a proof harness: like a test, especially a property-based test, and allowed to use Kani's API, like `kani::any()`.
- The attributes that change how it's checked: `#[kani::should_panic]`, `#[kani::unwind(<number>)]`, `#[kani::solver(<solver>)]`, `#[kani::stub(<original>, <replacement>)]`, and the contract attributes. The last two are experimental and need a `-Z` flag. A harness is the smallest unit Kani verifies, with its own verdict.

*Voiceover (recorded, F13, 44.4 s; cues s1 10.40 · s2 23.76 · s3 32.32 · s4 38.80):*
> Now the second half of a harness: what's written on top of it. Everything Kani needs to know about a harness, apart from its body, goes up there as an attribute. {s1} The first one you've already met. the kani proof attribute turns a function into a proof harness: like a test, especially a property-based test, and allowed to use Kani's API, like kani any. {s2} Then there are attributes that change how it's checked: should panic, unwind, solver, stub, and the contract attributes. {s3} The last two belong to Kani's experimental features. They need a dash Z flag to switch them on. {s4} And a harness is the smallest unit Kani verifies. Each one gets its own verdict.

*Animation, slide S5-1 · Written on top of a harness*
- On "half" (0.9 s) a teal harness card sets in with only its body, `fn my_harness() { … }`. **The device: a job ticket.** On "top" (3.0 s) a small ticket on a clipboard clips onto the card's top edge, blank, headed *how to check it* (*illustration*). On "body" (7.4 s) the body dims; on "attribute" (9.5 s) the ticket's first line becomes a dashed slot.
- s1 (10.4 s): on "proof" (13.0 s) `#[kani::proof]` is written into the slot, teal. On "test" (17.1 s) a grey `#[test]` sits faintly behind it, and slides away on "API" (21.2 s); on "any" (22.8 s) a lilac `kani::any()` chip appears in the body.
- s2 (23.76 s): tick-box lines are written onto the ticket as named: "should" (26.8 s) `#[kani::should_panic]`, "unwind" (27.8 s) `#[kani::unwind(N)]`, "solver" (28.7 s) `#[kani::solver(…)]`, "stub" (29.6 s) `#[kani::stub(…)]`, "contract" (30.6 s) *contract attributes*.
- s3 (32.32 s): on "experimental" (34.2 s) the last two lines turn orange with small padlocks; on "flag" (37.0 s) a `-Z …` chip clips on beside them.
- s4 (38.8 s): on "smallest" (40.0 s) the card and its ticket shrink to one tile in a row of identical tiles; on "verdict" (43.7 s) a small blank verdict box sets at the foot of each tile.

**S5.2: Collect, then check**
- `kani` on a file, or `cargo kani` on a crate, collects every function with `#[kani::proof]`; each harness is checked on its own and gets its own verdict.
- The smallest possible one, `#[kani::proof] fn my_harness() { assert!(1 + 1 == 2); }`:
  ```
  Checking harness my_harness...
  …
   ** 0 of 2 failed
  …
  VERIFICATION:- SUCCESSFUL
  …
  Complete - 1 successfully verified harnesses, 0 failures, 1 total.
  ```
- Two rules. A harness can't take parameters (`error: functions used as harnesses cannot have any arguments`); its inputs come from `kani::any()` inside the body. The other attributes need `#[kani::proof]` (`error: the \`unwind\` attribute also requires the \`#[kani::proof]\` attribute`).

*Voiceover (recorded, F14, 40.6 s; cues s1 7.52 · s2 11.76 · s3 24.72 · s4 33.44):*
> Run kani on a file, or cargo kani on a crate, and it collects every function with the proof attribute. {s1} Each harness is checked on its own, and each one gets its own verdict. {s2} Here's the smallest possible one, asserting one plus one is two. Kani prints checking harness my harness, verification successful, and a final count: one harness verified. {s3} Two rules come with the attribute. A harness can't take parameters. Its inputs come from kani any inside the body, never from a caller. {s4} And the other Kani attributes only go on a harness. Put unwind on a plain function, and Kani refuses to compile it.

*Animation, slide S5-2 · Collect, then check*
- On "file" (1.0 s) a page of code sets in, lying flat on the ground: a mix of plain `fn` blocks (grey) and `#[kani::proof] fn` blocks (teal) (*illustration*); on "crate" (3.4 s) two more pages slide in beside it.
- **The device: picked up off the page.** On "collects" (4.6 s) every teal block lifts off its page, and `drop-shadow` gives each a soft shadow that grows and drifts away as it rises, for about 3 s. The grey blocks stay flat, with no shadow.
- s1 (7.52 s): the lifted blocks line up and pass one at a time into the CBMC machine; on "verdict" (10.6 s) each comes out with its own small verdict box.
- s2 (11.76 s): `my_harness` types in (teal). A terminal prints as the words come: on "checking" (17.2 s) `Checking harness my_harness...`; on "successful" (20.1 s) `** 0 of 2 failed` and `VERIFICATION:- SUCCESSFUL`; on "verified" (23.1 s) the `Complete - 1 successfully verified harnesses …` line.
- s3 (24.72 s): two small red rule cards. On "parameters" (28.5 s) card 1: `fn harness_with_input(x: u8)` with `(x: u8)` circled, and its error; on "inside" (31.0 s) a lilac `kani::any()` arrow points into the body instead. s4 (33.44 s): on "plain" (37.8 s) card 2, `#[kani::unwind(4)]` over a plain `fn`; on "refuses" (39.3 s) its error.

---

## S6. Expecting a panic (~2.4 min) *[pp. 45–46]*

**S6.1: Expecting a panic**
- Sometimes the right behaviour is a panic. A `Device` whose `init` first asserts it isn't initialised yet: calling `init` twice should panic.
  ```rust
  impl Device {
      fn new() -> Self {
          Device { is_init: false }
      }

      fn init(&mut self) {
          assert!(!self.is_init);
          self.is_init = true;
      }
  }

  #[kani::proof]
  #[kani::should_panic]
  fn cannot_init_device_twice() {
      let mut device = Device::new();
      device.init();
      device.init();
  }
  ```
- `#[kani::should_panic]` says the harness is expected to panic: negative verification, like `#[should_panic]` on a unit test.

*Voiceover (recorded, F15, 33.4 s; cues s1 5.84 · s2 15.28 · s3 27.60):*
> Sometimes the right behaviour is a panic. Here's a device with an init method. {s1} The first thing init does is assert that the device isn't initialised yet. So calling init twice should panic, and that's what we want to check. {s2} The harness creates a device and calls init twice. On top of it, next to the proof attribute, goes the kani should panic attribute. It says: this harness is expected to panic. {s3} This is negative verification, the same idea as should panic on an ordinary unit test.

*Animation, slide S6-1 · Expecting a panic*
- On "device" (3.6 s) `Device` (blue) types in with `new` and `init`.
- s1 (5.84 s): on "assert" (7.6 s) `assert!(!self.is_init);` takes a red underline; on "twice" (11.6 s) a ghost second call, `device.init();`, is drawn beside it, *must panic*.
- s2 (15.28 s): `cannot_init_device_twice` types in (teal); on "twice" (17.8 s) its two `init()` lines light; on "should" (22.2 s) `#[kani::should_panic]` drops in under `#[kani::proof]`.
- **The device: a go / no-go gauge.** s3 (27.6 s): a two-ended plug gauge sets in beside the harness (*illustration*), a green *GO* end and a red *NO-GO* end. On "negative" (28.2 s) it turns end for end so the *NO-GO* end points at the harness: *passes when the code refuses*. On "unit" (32.4 s) a grey `#[test] #[should_panic]` pair sits beside it, *the same idea for unit tests*.

**S6.2: Pause: a check failed** *(pause 2)*
- Kani's report for that harness: one check failed.
  ```
  Check 1: Device::init.assertion.1
           - Status: FAILURE
           - Description: "assertion failed: !self.is_init"
  …
   ** 1 of 13 failed
  ```
- **Pause:** *A check failed. What's the verdict?*
- `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`. The check still fails, exactly as before; `should_panic` only changes how the whole harness is judged.

*Voiceover (recorded, F16, 30.3 s; cues s1 19.07 · s2 19.07; pause 15.07–19.07 s):*
> Here's what Kani reports for that harness. Check one, in Device init, failed: the assertion that the device isn't initialised. One of thirteen checks failed. So, with should panic on the harness, what's the verdict? {s1} `<gap 4>` {s2} Successful: encountered one or more panics, as expected. The check still fails, exactly as before. should panic only changes how the whole harness is judged.

*Animation, slide S6-2 · Pause: a check failed*
- The harness and `Device::init` sit side by side at the top. On "Check" (2.8 s) the real check block types into a terminal under them, line by line: the `Check 1:` line, then `- Status: FAILURE` on "failed" (5.1 s), then the `Description` on "assertion" (6.3 s). On "thirteen" (9.4 s) `** 1 of 13 failed`. On "verdict" (14.5 s) the line `VERIFICATION:-` appears with a dashed empty box after it, and the question sets in: *A check failed. What's the verdict?*
- **Pause** (15.07–19.07 s): the countdown ring runs, top right. Nothing else moves.
- s2 (19.07 s): on "Successful" (19.1 s) the box fills green: `SUCCESSFUL (encountered one or more panics as expected)`.
- **The device: the same picture, regraded.** On "still" (23.9 s) `curves` runs over the whole frame for about 2.5 s: the tone curve bends and settles, the way a photo is regraded without being retaken. The `Status: FAILURE` line sits on a layer outside the effect and keeps its exact red; on "exactly" (24.9 s) a thin outline marks it, *unchanged*. On "judged" (29.4 s) a caption: *same checks; `should_panic` changes how the harness is judged*.

**S6.3: Three outcomes**
- A `should_panic` harness can come out three ways:
  - no check fails: `VERIFICATION:- FAILED (encountered no panics, but at least one was expected)` (`init_once_does_not_panic`, which calls `init` once);
  - only panics fail: `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`;
  - something that isn't a panic fails: `VERIFICATION:- FAILED (encountered failures other than panics, which were unexpected)`.
- The third: a null pointer dereferenced is undefined behaviour, reported as a safety check (`Check 1: bad_pointer_is_not_a_panic.safety_check.1 … "null pointer dereference occurred"`), not a panic.

*Voiceover (recorded, F17, 32.2 s; cues s1 3.36 · s2 13.68 · s3 17.84):*
> There are three ways a should panic harness can come out. {s1} If no check fails at all, it's a failure: encountered no panics, but at least one was expected. That's what happens if the harness calls init only once. {s2} If the only failures are panics, it's a success, as you just saw. {s3} And if something fails that isn't a panic, it's a failure again. Here a null pointer is dereferenced: that's undefined behaviour, reported as a safety check, not a panic. Undefined behaviour is never what you expected.

*Animation, slide S6-3 · Three outcomes*
- **The device: a sorting chute.** On "three" (0.5 s) a chute draws top to bottom with two gates and three exits (*illustration*): gate 1, *did any check fail?*; gate 2, *were they all panics?*; the exits, left to right, red, green, red.
- s1 (3.36 s): on "no" (3.5 s) a token labelled `init_once_does_not_panic`, with `** 0 of 13 failed` on it, drops in; on "fails" (4.0 s) gate 1 swings it to the left exit, which prints its verdict line on "encountered" (6.4 s). On "once" (12.6 s) the token shows its single `device.init();`.
- s2 (13.68 s): on "only" (13.9 s) a `cannot_init_device_twice` token drops, passes gate 1, and on "panics" (14.8 s) gate 2 sends it to the middle exit, which prints the green line on "success" (15.8 s).
- s3 (17.84 s): on "null" (22.5 s) a `bad_pointer_is_not_a_panic` token drops with `let _v = unsafe { *p };` on it; on "safety" (27.1 s) its check name lights, the class `safety_check` in red; on "panic" (28.3 s) gate 2 sends it right, and the exit prints `FAILED (encountered failures other than panics, which were unexpected)`.

**S6.4: What counts as a panic**
- A check's name has three parts: the function, the class, a number. The class decides. In Kani 0.68.0, `assert!`, `panic!`, `unwrap()` on `None`, overflow, an index out of bounds and division by zero all land in class `assertion`, and all count as panics.
- The catch: `should_panic` can't tell you which panic it saw. Change `init` so the assert is gone and a counter underflows instead, and the harness still passes, for a different reason:
  ```rust
  fn init(&mut self) {
      self.power -= 1;   // power starts at 1
      self.is_init = true;
  }
  ```
  `Check 1: Device::init.assertion.1 … FAILURE … "attempt to subtract with overflow"`, `** 1 of 19 failed`, `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`.
- Use `should_panic` beside positive harnesses that prove what the code does, never instead of them.

*Voiceover (recorded, F18, 46.7 s; cues s1 4.00 · s2 10.24 · s3 24.00 · s4 31.84):*
> So what counts as a panic? Look at the check's name. {s1} It has three parts: the function, the class, and a number. The class decides. {s2} assert, panic, unwrap on None, overflow, indexing out of bounds, dividing by zero: in Kani zero point sixty-eight they all land in the assertion class, and they all count as panics. {s3} There's a catch. should panic can't tell you which panic it saw. Here's init as written, and the harness passes. {s4} Now someone changes init: the assert is gone, and a counter underflows instead. The harness still passes, for a different reason. So use should panic beside positive harnesses that prove what the code does, never instead of them.

*Animation, slide S6-4 · What counts as a panic*
- On "name" (3.4 s) the check name `Device::init.assertion.1` sets in as a long brass name plate.
- **The device: a name plate sawn into its parts.** s1 (4.0 s): two saw kerfs cut the plate at the dots, and the three pieces part slightly, each labelled as named: "function" (5.7 s) `Device::init`, "class" (6.6 s) `assertion`, "number" (7.4 s) `1`. On "decides" (9.0 s) the middle piece rises a little and lights.
- s2 (10.24 s): the plate drops to the top of a stack on "assert" (10.2 s), marked `assert!`, and five more real check names from the check folder slide in under it, one on each word, each with a chip for what raised it: "panic" (11.2 s) `panic_macro.assertion.1`; "unwrap" (12.0 s) `std::option::unwrap_failed.assertion.1`; "overflow" (13.6 s) `overflow_is_a_panic.assertion.1`; "indexing" (14.7 s) `index_is_a_panic.assertion.1`; "dividing" (16.1 s) `div_zero_is_a_panic.assertion.1`. On "assertion" (20.6 s) the plates slide sideways until their `assertion` pieces stand in one column against a gold straightedge.
- s3 (24.0 s): the plates clear. Two versions of `init` set in side by side, each under the same `should_panic` harness. On "written" (29.6 s) the left one, with its `assert!`; on "passes" (31.1 s) its green verdict line.
- s4 (31.84 s): on "changes" (32.5 s) the right one: on "gone" (34.6 s) its assert line slides out, and on "counter" (35.5 s) `self.power -= 1;` slides in (*for example*; run on Kani 0.68.0). On "passes" (38.3 s) its green verdict, with its failed check under it, `"attempt to subtract with overflow"`. On "different" (39.4 s) a thin line joins each verdict to the line that caused it: two different lines. On "positive" (42.3 s) a teal *positive harness* card slots in beside the pair.

---

## S7. Loop bounds (~1.9 min) *[pp. 47–48]*

**S7.1: Unwinding a loop**
- Kani can't check a loop as a loop. It unwinds it: copies the body out once per lap and puts a check at the end of the copies, the unwinding assertion, which asks whether the loop needed more laps. If it fails, the proof is incomplete and verification fails.
- With no limit, Kani tries to find the number of laps itself, and that doesn't always end: for a loop over `0..n` with `n: u32 = kani::any()`, it keeps unwinding past five thousand laps with no verdict (stopped by hand).
- `#[kani::unwind(N)]` sets the limit: unwind every loop up to N times.

*Voiceover (recorded, F19, 43.4 s; cues s1 4.56 · s2 21.12 · s3 37.52):*
> Next, loops. Kani can't check a loop as a loop. {s1} It unwinds it: it copies the body out, once per lap, and puts a check at the end of the copies. Did the loop need more laps than this? That check is the unwinding assertion. If it fails, the proof is incomplete, and verification fails. {s2} With no limit, Kani tries to find the number of laps itself. That doesn't always end. Here the loop runs to n, and n is any u-thirty-two. Kani keeps unwinding, past five thousand laps, and never reaches a verdict. {s3} The kani unwind attribute sets the limit: unwind every loop up to this many times.

*Animation, slide S7-1 · Unwinding a loop*
- On "loop" (3.2 s) a `for … { body }` loop is drawn as a small roller with the loop body carved round its face (*illustration*).
- **The device: a pattern roller.** s1 (4.56 s): on "copies" (6.2 s) the roller rolls across a strip of paper, and each full turn prints one copy of the body, *lap 1*, *lap 2*, *lap 3*, the last on "lap" (8.2 s): the printed strip is the straight road the voice comes back to in S7-3. On "check" (9.2 s) a gold flag is planted at the end of the print, *more laps needed?*; on "unwinding" (14.8 s) its label becomes *unwinding assertion*. On "fails" (16.8 s) the flag turns red with ✗, and on "incomplete" (18.2 s) a dashed, unprinted fourth copy appears past it, *the proof is incomplete*.
- s2 (21.12 s): `sum_to` and `check_sum_to` (`let n: u32 = kani::any();`) type in at the lower left. On "itself" (24.2 s) the roller starts again with no flag ahead of it; the strip scrolls and the prints run off the left edge. On "unwinding" (32.8 s) a terminal beside it shows the real lines, cut: `Unwinding loop … iteration 1 file 34_unbounded_loop.rs line 3 …`, `… iteration 2 …`, `…`; on "five" (33.9 s) the last line reads `iteration 5676`; on "verdict" (36.4 s) a dim line, *no verdict; stopped by hand*.
- s3 (37.52 s): on "unwind" (38.1 s) `#[kani::unwind(N)]` sets in, teal with a gold `N`; on "limit" (39.6 s) a gold end-stop drops onto the strip, and the roller comes to rest against it.

**S7.2: Pause: three elements, unwind 3** *(pause 3)*
- A loop that sums a vector, and a harness that sums 1, 2, 3 and checks the answer is 6, under `#[kani::unwind(3)]`.
  ```rust
  fn my_sum(vec: &Vec<u32>) -> u32 {
      let mut sum = 0;
      for elem in vec {
          sum += elem;
      }
      sum
  }

  #[kani::proof]
  #[kani::unwind(3)]
  fn my_harness() {
      let vec = vec![1, 2, 3];
      let sum = my_sum(&vec);
      assert!(sum == 6);
  }
  ```
- **Pause:** *Three elements, unwind 3. What does Kani say?*
- It fails, on the unwinding assertion. The limit counts every arrival at the top of the loop; three elements need four (three that go round, one that finds nothing and exits). Kani never sees the loop end, so the other 201 checks are undetermined:
  ```
  SUMMARY:
   ** 1 of 202 failed (201 undetermined)
  Failed Checks: unwinding assertion loop 0
   File: "18_unwind_3.rs", line 3, in my_sum

  VERIFICATION:- FAILED
  [Kani] info: Verification output shows one or more unwinding failures.
  [Kani] tip: Consider increasing the unwinding value or disabling `--unwinding-assertions`.
  ```

*Voiceover (recorded, F20, 42.0 s; cues s1 17.87 · s2 17.87; pause 13.87–17.87 s):*
> Here's a loop that sums a vector, and a harness that sums one, two, three and checks the answer is six. On top: unwind three. Three elements, and a limit of three. What does Kani say? {s1} `<gap 4>` {s2} It fails, on the unwinding assertion. The limit counts every arrival at the top of the loop, where it asks for the next element. Three elements need four of those: three that go round, and one that finds nothing left and exits. With three, Kani never gets to see the loop end. So it can't promise anything else either: the other two hundred and one checks are undetermined.

*Animation, slide S7-2 · Pause: three elements, unwind 3*
- On "sums" (1.0 s) `my_sum` (blue) types in; on "harness" (2.6 s) `my_harness` (teal). `vec![1, 2, 3]` draws as three cells as they are said, "one" (3.7 s), "two" (4.3 s), "three" (4.8 s). On "unwind" (8.4 s) `#[kani::unwind(3)]` lights gold. On "What" (12.6 s) the question sets in: *Three elements, unwind 3. What does Kani say?*
- **Pause** (13.87–17.87 s): the countdown ring runs, top right. Nothing else moves.
- s2 (17.87 s): on "fails" (18.1 s) the terminal prints `Check 202: my_sum.unwind.0 … FAILURE … "unwinding assertion loop 0"` and the SUMMARY block, the `[Kani] tip:` line in grey; red readout.
- **The device: a tally counter at the loop's head.** On "arrival" (22.1 s) a hand tally counter clips onto the `for elem in vec` line, reading `0` (*illustration*). On "four" (27.4 s) four arrival marks are drawn above the loop's head; on "three" (28.6 s) the first three click the counter on, each carrying one cell (`1`, `2`, `3`) into the body; on "nothing" (31.1 s) the fourth finds an empty cell and points to the exit. On "With" (33.1 s) a gold cap at `3` sits on the counter, and the fourth mark greys out behind it: Kani never sees it.
- On "undetermined" (40.8 s) `(201 undetermined)` in the summary lights amber, with a small "?".

**S7.3: Unwind 4**
- With `#[kani::unwind(4)]` the last short segment, the test that exits, is there: `** 0 of 201 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`.
- The unwind value is the most iterations any loop makes, plus one. With no attribute Kani works this one out by itself (the vector has a fixed length) and also succeeds; the attribute matters when it can't.
- That's why the reversing harness said `bounded_any::<_, 16>()` and `#[kani::unwind(17)]`.

*Voiceover (recorded, F21, 28.2 s; cues s1 1.36 · s2 8.56 · s3 23.28):*
> Raise it to four. {s1} Now the road has its last short segment, the test that exits, and verification is successful. {s2} So the unwind value is the most iterations any loop makes, plus one. Without any attribute, Kani works this one out by itself and also succeeds, because the vector has a fixed length. The attribute matters when it can't. {s3} That's why the reversing harness said sixteen elements, and unwind seventeen.

*Animation, slide S7-3 · Unwind 4*
- On "four" (0.5 s) the gold `3` in `#[kani::unwind(3)]` rolls to `4`, and the gold end-stop moves one place on.
- s1 (1.36 s): callback to S7-1's printed road: on "segment" (3.5 s) the roller prints three laps and then one short fourth segment, green, labelled *the test that exits* on "exits" (5.0 s). On "successful" (7.6 s) the green readout, `** 0 of 201 failed (2 unreachable)`.
- **The device: the print counted into a formula.** s2 (8.56 s): on "iterations" (10.5 s) the three lap prints lift up into one tile, *3 iterations*; on "plus" (12.4 s) the short segment lifts into a second, *+ 1*; on "one" (12.7 s) they join as *unwind value = most iterations + 1*. On "Without" (13.6 s) the attribute line dims; on "succeeds" (17.6 s) a grey line, *no attribute: Kani finds 4 here by itself*; on "fixed" (19.6 s) `vec![1, 2, 3]` lights.
- s3 (23.28 s): callback to S0-1: on "reversing" (23.8 s) the cold open's `kani::bounded_any::<_, 16>()` and `#[kani::unwind(17)]` slide in side by side, both numbers gold; on "sixteen" (25.2 s) the `16` lights, and on "seventeen" (27.4 s) the `17`, *16 + 1*.

---

## S8. Choosing the solver (~0.8 min) *[pp. 48–49]*

**S8.1: Choosing the solver**
- Inside CBMC there's a SAT solver, and `#[kani::solver(<solver>)]` swaps it for one harness. CaDiCaL is the default in Kani 0.68.
  ```rust
  #[kani::proof]
  #[kani::solver(cadical)]
  fn check() {
      let mut a = [2, 3, 1];
      a.sort();
      assert_eq!(a[0], 1);
      assert_eq!(a[1], 2);
      assert_eq!(a[2], 3);
  }
  ```
- The choices: `minisat`, `cadical`, `kissat`; three SMT solvers, `z3`, `bitwuzla` and `cvc5`, which you install yourself; and `bin="<SAT_SOLVER_BINARY>"` for a custom SAT solver.
- Same question, different engine: the answer doesn't change, the time can (about a third of a second for CaDiCaL and MiniSat, about half a second for Kissat). The default can change between versions, so if a harness is only fast with one solver, write it down.

*Voiceover (recorded, F22, 50.2 s; cues s1 5.36 · s2 16.56 · s3 30.32 · s4 41.44):*
> Inside C-B-M-C there's a sat solver, and you can swap it. {s1} The kani solver attribute picks one for a harness. Here, Cadical, which is the default in Kani zero point sixty-eight. This harness sorts three numbers and checks the result. {s2} The choices are MiniSat, Cadical, Kissat, three S-M-T solvers, Z-three, bitwuzla and C-V-C-five, which you have to install yourself, and a custom sat solver binary. {s3} Same question, different engine. The answer doesn't change. The time it takes can: here about a third of a second for Cadical and MiniSat, half a second for Kissat. {s4} The default can change between versions. So if a harness is only fast with one solver, write that solver down, even if it's today's default.

*Animation, slide S8-1 · Choosing the solver*
- On "C-B-M-C" (0.6 s) the CBMC machine sets in at the right; on "sat" (3.0 s) its small SAT box glows. **The device: a chuck and its bits.** The SAT box is drawn as the bit in a drill chuck at the machine's base (*illustration*); on "swap" (4.4 s) the chuck loosens a quarter turn.
- s1 (5.36 s): the sort harness types in at the left; on "attribute" (6.2 s) `#[kani::solver(cadical)]` lights teal; on "Cadical" (9.2 s) the bit in the chuck is labelled `cadical`, and on "default" (10.5 s) a small tag, *default in 0.68*. On "sorts" (13.8 s) `a.sort();` lights.
- s2 (16.56 s): a fitted case of bits opens beside the machine, each bit lighting as it is named: "MiniSat" (17.8 s) `minisat`, "Cadical" (18.8 s) `cadical`, "Kissat" (19.5 s) `kissat`. On "S-M-T" (20.8 s) a second row, *SMT solvers*: "Z-three" (22.3 s) `z3`, "bitwuzla" (23.4 s) `bitwuzla`, "C-V-C-five" (24.6 s) `cvc5`, with a tag *install separately* on "install" (26.5 s). On "binary" (29.1 s) a blank bit, `bin="…"`.
- s3 (30.32 s): on "engine" (31.7 s) three bits go into the chuck in turn, `cadical`, `minisat`, `kissat`, and on "answer" (32.8 s) all three runs show the same green ✓. Time chips set under them: on "third" (37.2 s) *about a third of a second* under `cadical` and `minisat`; on "half" (39.7 s) *about half a second* under `kissat`.
- s4 (41.44 s): on "write" (47.0 s) a gold underline is drawn under `#[kani::solver(cadical)]` in the harness, *write it down*.

---

## S9. Stubs and contracts (~1.2 min) *[pp. 49–50]*

**S9.1: Stubs**
- `#[kani::stub(<original>, <replacement>)]` on a harness replaces one function with another while Kani checks it. Here `scaled` calls `read_sensor`, which stands for real hardware:
  ```rust
  fn read_sensor() -> u8 {
      42 // stands for real hardware I/O
  }

  fn mock_sensor() -> u8 {
      kani::any()
  }

  fn scaled() -> u16 {
      read_sensor() as u16 * 4
  }

  #[kani::proof]
  #[kani::stub(read_sensor, mock_sensor)]
  fn check_scaled() {
      assert!(scaled() <= 1020);
  }
  ```
- Every call to `read_sensor` goes to `mock_sensor`, which returns any byte: the proof covers every reading the hardware could give, not just 42. Handy for code Kani can't or shouldn't look into.
- Stubbing is experimental. Without the flag: `error: Using the stub attribute requires activating the unstable \`stubbing\` feature`. With `-Z stubbing`: `VERIFICATION:- SUCCESSFUL`.

*Voiceover (recorded, F23, 38.1 s; cues s1 10.48 · s2 15.04 · s3 30.88):*
> The attribute list ends with two experimental groups. First, stubs. Here, scaled calls read sensor, which stands for real hardware. {s1} The kani stub attribute on the harness names a function and its replacement. {s2} While Kani checks this harness, every call to read sensor goes to mock sensor instead, which returns any byte. So the proof covers every reading the hardware could give, not just forty-two. That's handy for code Kani can't or shouldn't look into. {s3} Stubbing is experimental. Without the flag, Kani refuses. With dash Z stubbing, the harness verifies.

*Animation, slide S9-1 · Stubs*
- The stub file types in at the left (`read_sensor` and `scaled` blue, `mock_sensor` lilac, `check_scaled` teal). On "scaled" (6.0 s) a small diagram sets in at the right: a `scaled` box wired to a `read_sensor` part bolted into a socket (*illustration*); on "hardware" (9.4 s) a readout panel beside the part draws a flat trace at `42`.
- s1 (10.48 s): on "attribute" (11.4 s) `#[kani::stub(read_sensor, mock_sensor)]` lights orange with a padlock; on "replacement" (13.9 s) an arrow links its two names.
- **The device: a test fixture in the socket.** s2 (15.04 s): on "every" (17.1 s) the `read_sensor` part is unbolted and lifted out; on "mock" (19.1 s) a `mock_sensor` fixture is fitted in its place. On "any" (21.4 s) the readout panel fills with `waves` for about 3 s, lilac bands at every height from `0` to `255` rolling across it: every reading at once. On "forty-two" (26.0 s) the waves have settled into a still, full lilac band, and the old flat trace at `42` is drawn as one thin line inside it.
- s3 (30.88 s): two short terminals. On "refuses" (34.0 s) the first prints the unstable-feature error; on "stubbing" (36.0 s) the second command shows `-Z stubbing`, and its padlock opens; on "verifies" (37.1 s) `VERIFICATION:- SUCCESSFUL`.

**S9.2: Contract attributes**
- The contract attributes let you state what a function or a loop promises, and check that promise once. Names only, in four groups:
  - checking a function against its contract: `#[kani::proof_for_contract(name-of-function)]`;
  - using a checked contract in place of the function: `#[kani::stub_verified]`;
  - writing the contract: `#[kani::requires]`, `#[kani::ensures]`, `#[kani::modifies]`, `#[kani::recursion]`;
  - loop contracts: `#[kani::loop_invariant]`, `#[kani::loop_modifies]`, `#[kani::loop_decreases]`.
- All are experimental, each with its own `-Z` flag (`-Z function-contracts`, `-Z loop-contracts`; `stub_verified` also needs `-Z stubbing`).

*Voiceover (recorded, F24, 34.2 s; cues s1 8.00 · s2 12.88 · s3 18.56 · s4 24.48):*
> Second, the contract attributes. They let you state what a function or a loop promises, and check that promise once. {s1} proof for contract marks a harness that checks a function against its contract. {s2} stub verified uses a contract that's already been checked in place of the function itself. {s3} requires, ensures, modifies and recursion write the contract on the function. {s4} And loop invariant, loop modifies and loop decreases do the same for loops. All of them are experimental, each with its own dash Z flag.

*Animation, slide S9-2 · Contract attributes*
- On "function" (3.8 s) a plain blue block sets in, *a function* (no code). **The device: a spec plate.** On "promises" (5.0 s) a blank lilac plate is riveted to its side, four rivets in turn (*illustration*); on "once" (7.0 s) a single gold tick is punched into the plate's corner, *checked once*.
- s1 (8.0 s): on "marks" (9.2 s) a teal tag, `#[kani::proof_for_contract(…)]`, hangs on a harness card beside it; on "against" (11.1 s) the harness sets a try square against the function and its plate together, and both edges meet it.
- s2 (12.88 s): on "verified" (13.3 s) a teal tag, `#[kani::stub_verified(…)]`; on "place" (16.7 s) the function block slides away and the plate alone stays in the call, standing in for it.
- s3 (18.56 s): the plate's face is engraved line by line, lilac, as named: "requires" (18.6 s) `#[kani::requires]`, "ensures" (19.5 s) `#[kani::ensures]`, "modifies" (20.3 s) `#[kani::modifies]`, "recursion" (21.3 s) `#[kani::recursion]`.
- s4 (24.48 s): a smaller plate is riveted to a loop ring and engraved as named: "invariant" (25.0 s) `#[kani::loop_invariant]`, "modifies" (26.2 s) `#[kani::loop_modifies]`, "decreases" (27.5 s) `#[kani::loop_decreases]`, the last with a small orange note, *not reliable in Kani 0.68*. On "experimental" (30.8 s) an orange padlock sets on each plate; on "flag" (33.6 s) the flags hang under them: `-Z function-contracts`, `-Z loop-contracts`, and `-Z stubbing` beside `stub_verified`.

---

## S10. Bounded values (~2.2 min) *[pp. 51–53]*

**S10.1: Every vector up to a bound**
- There's no "every vector", but there is every vector up to a length you choose. `kani::bounded_any::<_, 16>()` gives every length from 0 to 16, every element any value. In Kani 0.68 it needs no extra flag.
- It works for more than `Vec`: a `String`, an `Option<Vec<u8>>`, anything that implements `kani::BoundedArbitrary`.
- A proof with a bounded input is true up to the bound, and says nothing past it.

*Voiceover (recorded, F25, 32.6 s; cues s1 3.76 · s2 7.28 · s3 19.68 · s4 27.20):*
> Back to vectors. There's no every vector. {s1} But there is every vector up to a length you choose. {s2} kani bounded any, with a bound of sixteen, gives every length from zero to sixteen, and every element any value. In Kani zero point sixty-eight it needs no extra flag. {s3} It works for more than Vec: a String, or an Option of a Vec, anything that implements the Bounded Arbitrary trait. {s4} A proof with a bounded input is true up to the bound. It says nothing past it.

*Animation, slide S10-1 · Every vector up to a bound*
- On "vectors" (0.4 s) the endless trough from S2-4 returns (callback), its dashed gold stop-block outline still in place; on "no" (1.8 s) a small chip, *no `kani::any()`*.
- **The device: a tape measure, locked.** s1 (3.76 s): on "every" (4.5 s) a steel tape is pulled out along the trough from its left end (*illustration*); on "choose" (6.2 s) it stops, its gold lock button clicks down, and the dashed stop block turns solid at that mark.
- s2 (7.28 s): on "bounded" (7.7 s) `kani::bounded_any::<_, 16>()` types in, lilac with a gold `16`, and on "sixteen" (9.4 s) the tape's lock mark reads `16`. On "length" (11.1 s) seventeen thin strips stack under the tape in a triangle, from length `0` on "zero" (11.6 s) to length `16` on "sixteen" (12.3 s); on "element" (13.8 s) their cells turn lilac. On "flag" (18.6 s) a small chip: *no `-Z` flag in 0.68*.
- s3 (19.68 s): chips for other types, as named: "Vec" (20.7 s) `Vec<T>`, "String" (21.8 s) `String`, "Option" (22.6 s) `Option<Vec<u8>>`; on "Bounded" (25.2 s) the trait name `kani::BoundedArbitrary`.
- s4 (27.2 s): on "true" (29.2 s) the tape up to the lock lights green; on "nothing" (31.4 s) the trough beyond the stop block stays dark, with a small amber "?".

**S10.2: Both pass**
- What a bound costs: a correct `reverse_vector` and the broken one from the start get the same harness (every vector up to length 16, reversed twice).
  ```rust
  fn reverse_vector<T>(mut input: Vec<T>) -> Vec<T> {
      let mut reversed = vec![];
      for _ in 0..input.len() {
          reversed.push(input.pop().unwrap());
      }
      reversed
  }
  ```
- Both verify: same checks, same counts, `** 0 of 605 failed (10 unreachable)`, `VERIFICATION:- SUCCESSFUL`, both green.
- This isn't Kani making a mistake: the proof is exactly as strong as its bound, and the bug only shows up past it.

*Voiceover (recorded, F26, 27.0 s; cues s1 13.20 · s2 15.12 · s3 19.84):*
> Here's what a bound costs. On top, a correct reverse. Underneath, the broken one from the start of this video. Both get the same harness: any vector up to length sixteen, reversed twice. {s1} The correct one verifies. {s2} So does the broken one. Same checks, same counts, both green. {s3} This isn't Kani making a mistake. The proof is exactly as strong as its bound, and the bug only shows up past it.

*Animation, slide S10-2 · Both pass*
- On "correct" (3.0 s) `reverse_vector` sets in on top; on "broken" (5.4 s) `bad_reverse_vector` under it, both blue, with the `if i < 16` line faintly marked as in S0-1. On "harness" (8.8 s) the shared harness line appears between them, with `bounded_any::<_, 16>()` and `unwind(17)` in gold.
- **The device: one template against two parts.** On "sixteen" (11.0 s) each function's behaviour is drawn as a long bar to its right, a *part* (*illustration*): the two parts are identical up to cell 16, and the broken one's surface changes texture from cell 17 on. On "twice" (12.2 s) a gold template exactly 16 cells long is laid against both.
- s1 (13.2 s): on "verifies" (13.9 s) the top part fits the template along its whole edge; green ✓ and `** 0 of 605 failed (10 unreachable)`, time chip *about 7 s*.
- s2 (15.12 s): on "broken" (15.6 s) the bottom part fits too; green ✓, the same summary, time chip *about 9.5 s*. On "counts" (17.9 s) the two summary lines flash together, character for character the same.
- s3 (19.84 s): on "bound" (24.2 s) the template's right edge lights gold; on "past" (26.3 s) the broken part's changed texture past the edge is picked out in red, *the bug lives past the template*.

**S10.3: Where the bug lives**
- On a line of lengths, the proof covered 0 … 16. The bug lives at 17 and up, just past the edge.
- Move the bound to 17 and the counterexample drops out: 17 elements, the first one `true`; after two reversals, position 0 is `false` (`** 1 of 605 failed (10 unreachable)`, `VERIFICATION:- FAILED`).
- A bounded proof says nothing past its bound. It's useful, not complete; try more than one bound. Bigger bounds cost more time: for the broken version, about 9.5 s at 16 and 12 s at 17.

*Voiceover (recorded, F27, 35.8 s; cues s1 2.00 · s2 8.52 · s3 19.60 · s4 28.08):*
> Put the lengths on a line. {s1} The proof covered zero to sixteen. The bug lives at seventeen and up, just past the edge. {s2} Move the bound to seventeen, and the counterexample drops straight out: seventeen elements, the first one true, and after two reversals position zero is false. {s3} A bounded proof says nothing past its bound. It's useful, but it isn't complete, and it's worth trying more than one bound. {s4} Bigger bounds cost more time: for the broken version, about nine and a half seconds at sixteen, and twelve at seventeen.

*Animation, slide S10-3 · Where the bug lives*
- On "line" (1.0 s) a length axis `0 … 20` draws as a smooth board.
- **The device: a blister past the edge.** s1 (2.0 s): on "covered" (2.5 s) gold veneer is laid along the board from `0` to `16`, *checked*. On "lives" (5.1 s) the bare board from `17` on swells under its surface: `sphere` raises a rounded blister centred near `18` for about 3 s, the way a defect shows as a bump under a finish; on "seventeen" (5.6 s) it is labelled *the bug lives here*. On "edge" (7.4 s) the veneer's edge at `16` lights.
- s2 (8.52 s): on "Move" (8.5 s) the veneer is pushed one cell on, to `17`, and the blister flattens under it as it goes. On "counterexample" (10.5 s) the defect drops out below the axis as a red 17-cell rod; on "true" (15.0 s) its first cell reads `T`; on "reversals" (16.5 s) a second rod under it, the input reversed twice, whose cell 0 reads `F` on "false" (18.5 s). Red readout, `** 1 of 605 failed (10 unreachable)`.
- s3 (19.6 s): on "nothing" (21.0 s) a caption, *a bounded proof says nothing past its bound*; on "more" (26.3 s) two gold tick marks stand on the axis at `16` and `17`, *try more than one*.
- s4 (28.08 s): time chips by the two ticks: on "nine" (32.0 s) *about 9.5 s* at `16`, on "twelve" (34.4 s) *about 12 s* at `17`.

**S10.4: Your own bounded types**
- Your own types can have bounded values too: derive `kani::BoundedArbitrary` (written with the `kani::` path) and mark the fields that need a bound with `#[bounded]`. Everything else is ordinary `Arbitrary`.
  ```rust
  #[derive(kani::BoundedArbitrary)]
  struct MyVector<T> {
      #[bounded]
      vector: Vec<T>,
      capacity: usize,
  }

  #[kani::proof]
  #[kani::unwind(5)]
  fn check_my_vector() {
      let v: MyVector<u8> = kani::bounded_any::<_, 4>();
      assert!(v.vector.len() <= 4);
      kani::cover!(v.vector.len() == 4 && v.capacity == usize::MAX);
  }
  ```
  `** 0 of 155 failed (2 unreachable)`, `** 1 of 1 cover properties satisfied`, `VERIFICATION:- SUCCESSFUL`: length 4 and the largest capacity are reachable together.
- One limit: the bound is per type. In `TwoBags`, with `a: Vec<u8>` and `b: Vec<u8>` both `#[bounded]` and `bounded_any::<_, 3>()`, both share the bound 3, and `a.len() == 3 && b.len() == 3` is reachable.

*Voiceover (recorded, F28, 34.4 s; cues s1 7.92 · s2 17.36 · s3 25.36):*
> Your own types can have bounded values too. Derive kani Bounded Arbitrary, written with the kani path. {s1} Then mark the fields that need a bound with the bounded attribute. Everything else is ordinary Arbitrary: here, capacity is any u-size. {s2} With a bound of four, this harness verifies, and a cover shows that length four and the largest capacity are reachable together. {s3} There's one limit. The bound is per type. Mark two fields, and both share the same bound: three here, for both a and b.

*Animation, slide S10-4 · Your own bounded types*
- On "Derive" (2.9 s) `MyVector<T>` types in, its `#[derive(kani::BoundedArbitrary)]` line lilac; on "path" (7.0 s) the `kani::` prefix takes a thin gold underline.
- s1 (7.92 s): on "bounded" (10.2 s) `#[bounded]` lights gold, and at the right the `vector` field is drawn as a row of cells under a gold cap; on "capacity" (15.1 s) `capacity: usize` gets an ordinary lilac cloud, *every `usize`*.
- s2 (17.36 s): `check_my_vector` types in (teal); on "four" (18.1 s) its gold `4` lights and the cap closes at 4 cells. On "verifies" (19.4 s) the green readout; on "cover" (20.7 s) a rose tick, `** 1 of 1 cover properties satisfied`, and on "largest" (22.7 s) the four cells and `usize::MAX` light rose together.
- s3 (25.36 s): on "per" (27.5 s) the cap's label reads *one bound per type*. On "two" (29.0 s) `TwoBags` replaces `MyVector`, with `a` and `b` both `#[bounded]` and `bounded_any::<_, 3>()`. **The device: one bound makes a square.** On "share" (30.5 s) `checkerboard` lays a 4 × 4 board between two axes, *length of `a`* `0 … 3` and *length of `b`* `0 … 3`, for about 3 s: every square is a pair of lengths the harness covers. On "three" (32.1 s) both axes end at the same gold `3`; on "b" (33.9 s) the far corner square, (3, 3), lights rose, *reachable*.

---

## S11. kani list (~1.1 min) *[pp. 54–56]*

**S11.1: kani list: contracts**
- `cargo kani list`, or `kani list` on a single file, gives an overview of the harnesses and contracts in a project. This crate uses contracts, so it needs `-Z function-contracts`.
- The first table lists every function with a contract and the harnesses that check it (shown as two columns, the crate column left out):
  ```
  Kani Rust Verifier 0.68.0 (cargo plugin)
  …
  Contracts:
  | Function                      | Contract Harnesses (#[kani::proof_for_contract])               |
  | example::implementation::bar  | example::verify::check_bar                                     |
  | example::implementation::foo  | example::verify::check_foo_u32, example::verify::check_foo_u64 |
  | example::implementation::func | example::verify::check_func                                    |
  | example::prep::parse          | NONE                                                           |
  | Total: 4                      | 4                                                              |
  ```
- `parse` has none: four functions have contracts, and one isn't checked by anything. This table is how you'd notice.

*Voiceover (recorded, F29, 37.6 s; cues s1 16.16 · s2 29.28):*
> Last, a way to see what you've got. cargo kani list, or kani list on a single file, gives an overview of the harnesses and contracts in a project. This crate uses contracts, so it needs the dash Z function-contracts flag. {s1} The first table lists every function with a contract, and the harnesses that check each one. bar has one. foo has two, one for u-thirty-two and one for u-sixty-four. func has one. {s2} And parse has none. Four functions have contracts, and one of them isn't checked by anything. This table is how you'd notice.

*Animation, slide S11-1 · kani list: contracts*
- On "cargo" (3.0 s) a terminal types `cargo kani list -Z function-contracts`; on "overview" (7.2 s) the header line `Kani Rust Verifier 0.68.0 (cargo plugin)` follows. On "flag" (15.2 s) the `-Z function-contracts` flag takes an orange padlock.
- s1 (16.16 s): on "table" (16.6 s) the Contracts table draws as two clean columns, row by row. **The device: a shadow board.** Beside the table, a pegboard with a painted outline for each function under contract (*illustration*); each harness hangs on its function's outline as a teal tag when its row is read: on "bar" (21.5 s) `check_bar`; on "foo" (22.9 s) two hooks, `check_foo_u32` on "u-thirty-two" (24.8 s) and `check_foo_u64` on "u-sixty-four" (26.4 s); on "func" (28.0 s) `check_func`.
- s2 (29.28 s): on "parse" (29.5 s) the last outline stays empty; on "none" (30.3 s) the table's `NONE` cell and the empty outline flash amber together. On "Four" (31.3 s) the `Total` row draws; on "notice" (36.8 s) the empty outline keeps a faint amber glow.

**S11.2: kani list: harnesses and files**
- The second table lists every ordinary harness by name:
  ```
  Standard Harnesses (#[kani::proof]):
  | Harness                       |
  | example::verify::check_modify |
  | example::verify::check_new    |
  | Total: 2                      |
  ```
- `--format markdown` or `--format json` writes the same overview to a file (`kani-list.md`, `kani-list.json`, with totals `"standard-harnesses": 2, "contract-harnesses": 4, "functions-under-contract": 4`), to keep, check in CI, or track over time.
- `list` only reads the code; it doesn't verify anything. `cargo kani -Z function-contracts` checks the six harnesses: `Complete - 6 successfully verified harnesses, 0 failures, 6 total.`

*Voiceover (recorded, F30, 30.2 s; cues s1 8.00 · s2 19.28):*
> The second table lists every ordinary harness, by name: check modify and check new, two in total. {s1} Add dash dash format markdown, or dash dash format json, and you get the same overview as a file you can keep, check in C-I, or track over time. {s2} One thing to keep straight. list only reads the code. It doesn't verify anything. To check the six harnesses, you run cargo kani, and here all six verify.

*Animation, slide S11-2 · kani list: harnesses and files*
- On "table" (0.6 s) the Standard Harnesses table draws under the first; its rows come on "modify" (4.6 s) and "new" (5.9 s), and the `Total` row on "total" (7.0 s).
- **The device: a tear-off pad.** s1 (8.0 s): both tables shrink onto the top sheet of a paper pad (*illustration*). On "markdown" (9.5 s) a sheet tears off along its perforation, labelled `kani-list.md`, `--format markdown` under it; on "json" (11.9 s) a second tears off, `kani-list.json`, showing its totals. On "time" (18.2 s) earlier sheets fan out behind each, *one per run*.
- s2 (19.28 s): on "reads" (21.8 s) a column headed *verdict* is ruled down the pad's top sheet, every cell blank; on "verify" (23.3 s) a caption, *`list` reads the code; it doesn't verify anything*. On "cargo" (26.8 s) a terminal runs `cargo kani -Z function-contracts`; on "six" (29.0 s) the column's six cells fill green and the terminal ends with the `Complete - 6 successfully verified harnesses …` line.

---

## S12. Outro (~0.9 min)

**S12.1: Recap**
- Four lines, each with its colour:
  1. *`kani::any()` is every valid value of a type:* `Arbitrary` gives it for primitives and arrays; derive it or write it for your own types; `any_where` and `assume` narrow it.
  2. *Attributes say how a harness is checked:* `proof` marks it, `should_panic` flips the verdict for panics, `unwind` sets the loop limit, `solver` picks the engine; stubs and contracts are experimental.
  3. *A bounded proof is exactly as strong as its bound:* `bounded_any` gives every value up to N, and nothing past it.
  4. *`kani list` shows what you have:* harnesses, contracts, and the contracts nothing checks.
- A contract with no harness is a promise nobody has checked yet. Let every input be possible, know how far your proof reaches, and let Kani show you the one that breaks your code.

*Voiceover (recorded, F31, 53.0 s; cues s1 2.32 · s2 14.64 · s3 28.24 · s4 36.08 · s5 42.08 · s6 46.16):*
> So: up to sixteen. {s1} kani any is every valid value of a type. Arbitrary gives it for primitives and arrays, you can derive it or write it for your own types, and any where and assume narrow it. {s2} Attributes say how a harness is checked. proof marks it, should panic flips the verdict for panics, unwind sets the loop limit, and solver picks the engine. Stubs and contracts are experimental. {s3} A bounded proof is exactly as strong as its bound. bounded any gives every value up to N, and nothing past it. {s4} And kani list shows what you have: harnesses, contracts, and the contracts nothing checks. {s5} A contract with no harness is a promise nobody has checked yet. {s6} Let every input be possible, know how far your proof reaches, and let Kani show you the one that breaks your code.

*Animation, slide S12-1 · Recap*
- On "sixteen" (1.2 s) **Up to Sixteen** sets at the top, with the cold open's two readouts small beside it, green under *16*, red under *17* (callback S0-2).
- **Callback to S11-1's shadow board:** an empty pegboard fills the lower screen with four painted outlines. Each recap line hangs a miniature of its own slide's object on its outline as it is said, with the line written beside it:
  - s1 (2.32 s): on "valid" (3.9 s) the type mould from S2-1 (lilac), *`kani::any()` is every valid value*; small beside it, the clay impression from S4-1 on "derive" (8.9 s) and the comb from S3-2 on "assume" (13.3 s);
  - s2 (14.64 s): on "Attributes" (14.6 s) the job ticket from S5-1 (teal), whose lines tick as named, "proof" (17.4 s), "should" (18.7 s), "unwind" (21.4 s), "solver" (23.5 s), with the padlocks on "experimental" (26.9 s);
  - s3 (28.24 s): on "bounded" (28.3 s) the locked tape from S10-1 (gold), *a bounded proof is as strong as its bound*, and on "nothing" (34.7 s) the dark trough past its lock;
  - s4 (36.08 s): on "shows" (37.1 s) a small copy of the shadow board itself (slate), *`kani list` shows what you have*, and on "nothing" (40.9 s) its empty `parse` outline.
- s5 (42.08 s): on "promise" (44.1 s) the camera pushes in on the empty amber outline, *a contract with no harness is a promise nobody has checked yet*.
- s6 (46.16 s): the camera pulls back, and the one-line answer sets under the board, phrase by phrase: on "possible" (47.4 s) *let every input be possible*, on "reaches" (49.4 s) *know how far your proof reaches*, on "breaks" (52.1 s) *let Kani show you the one that breaks your code*. No series line, no end card.

---

## Appendix A: Facts and corrections

All runs were made with Kani 0.68.0 (CBMC 6.11.0) in the old outline's check folder (`/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part3/`: 44 single files, each with its `.out`, and the Cargo crate `my_crate/`), plus one storyboard run (A.17). File names below are from there.
1. **Output conventions.** Every compile prints `warning: use of an unstable feature … #![feature(register_tool)]` before `Checking harness …`, and any harness that makes a `char` prints `warning: Found the following unsupported constructs: caller_location (1), foreign function (1)`. Neither affects the result; neither is shown.
2. **Single file versus crate.** Single-file `kani` compiles as Rust 2015, so `use kani::Arbitrary;` fails there (`error[E0432]: unresolved import \`kani\``) unless `extern crate kani;` comes first. `u8::any_array::<4>()` therefore needs the trait in scope; `<u8 as kani::Arbitrary>::any_array::<4>()` (`04b`) and `my_crate`'s `check_modify` verify. The screen shows `kani::any()` on an array type, which needs no import (S2.1).
3. **Cold open.** `22_reverse_good.rs` and `23_reverse_bad.rs` (bound 16, `unwind(17)`): `** 0 of 605 failed (10 unreachable)`, `VERIFICATION:- SUCCESSFUL`. `24_reverse_bad_17.rs` (bound 17, `unwind(18)`): `Check 34: check_reverse_is_its_own_inverse.assertion.1 … "assertion failed: input[i] == double_reversed[i]"`, `** 1 of 605 failed (10 unreachable)`, `VERIFICATION:- FAILED`. `24b_playback.out` (`-Z concrete-playback --concrete-playback=print`): the counterexample is a vector of length 17 whose first element is `true`; twice "reversed", position 0 is `false`. The S0.1 code panel shows the harness calling `bad_reverse_vector`, as in `23_reverse_bad.rs`.
4. **Times.** The later runs in the check folder record `Verification Time` 6.96 s (`22`, correct, bound 16), 9.50 s (`23`, broken, bound 16) and 11.86 s (`24`, broken, bound 17); the old outline's first runs were about 8, 10 and 13 s. The voiceover (F27) and the screen use the later figures, *about 7 s*, *about 9.5 s*, *about 12 s*. Times vary between runs; they are rough sizes, never exact.
5. **Refresher.** `01_refresher.rs`: `Check 4: check_round_trip.assertion.1 … FAILURE … "assertion failed: halve_then_double(x) == x" - Location: 01_refresher.rs:8:5 in function check_round_trip`, `** 1 of 4 failed`, `VERIFICATION:- FAILED`, `Complete - 0 successfully verified harnesses, 1 failures, 1 total.` Checks 1–3 (division by zero, overflow) are `SUCCESS`.
6. **Basic `any()`.** `02_basic_any.rs`: `Check 7: my_function.assertion.2 … FAILURE … "assertion failed: z[3] != 'Q'"`, `** 1 of 265 failed (7 unreachable)`, `VERIFICATION:- FAILED`.
7. **Valid values.** `03_char_valid.rs`: `** 0 of 69 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL` (pause 1's answer). `08_nonzero.rs`: `** 0 of 10 failed (1 unreachable)`; the division-by-zero check passes. `10_vec_any.rs`: `error[E0277]: the trait bound \`std::vec::Vec<u8>: kani::Arbitrary\` is not satisfied`. The 32-bit rule in S2.3 is *not to scale*: valid `char`s are 0 … 0xD7FF and 0xE000 … 0x10FFFF, 1 112 064 of 4 294 967 296 patterns.
8. **`any_where` and `assume`.** `05_any_where.rs`: `verify_with_constraints` `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`; `verify_998_reachable` cover 1 (`x == 998`) `SATISFIED`, cover 2 (`x == 999`) `UNSATISFIABLE`, `** 1 of 2 cover properties satisfied`. The covers are evidence only; on screen they are two rose markers, not code.
9. **Derive.** `06_derive_point.rs`: `Check 1: process_point.assertion.1 … "attempt to add with overflow"`, `** 1 of 1 failed`. The pair `2147483647`, `1` on screen is *for example*, one of many. `07_derive_status.rs`: `** 3 of 3 cover properties satisfied`, `VERIFICATION:- SUCCESSFUL`. `11_derive_vec_field.rs` (`Bag`): the same `E0277` as A.7.
10. **Manual `impl` (source slip).** The source's `impl Arbitrary for NonZeroU8` is Kani's own and can't be written in user code (orphan rule: neither the trait nor the type is yours). The screen shows the same pattern on a user type, `Even` (`09b_manual_impl_fq.rs`: `** 0 of 6 failed`, `VERIFICATION:- SUCCESSFUL`), and only describes `NonZeroU8` (S4.3).
11. **`Invariant`.** `33_invariant.rs`: `kani::Invariant` exists in 0.68.0 with one method, `fn is_safe(&self) -> bool`, and a *safe* `impl` (`unsafe impl` gives `error[E0199]: implementing the trait \`kani::Invariant\` is not unsafe`). Named only.
12. **`#[kani::proof]`.** `12_my_harness.rs`: `Checking harness my_harness...`, `** 0 of 2 failed`, `VERIFICATION:- SUCCESSFUL`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` `13_proof_params.rs`: `error: functions used as harnesses cannot have any arguments`. `14_unwind_no_proof.rs`: `error: the \`unwind\` attribute also requires the \`#[kani::proof]\` attribute` (and the same for `should_panic`, `31_should_panic_no_proof.rs`).
13. **`should_panic`.** `15_should_panic_device.rs`: `cannot_init_device_twice` `Check 1: Device::init.assertion.1 … FAILURE … "assertion failed: !self.is_init"`, `** 1 of 13 failed`, `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)` (pause 2's answer); the same body without the attribute `VERIFICATION:- FAILED`; `init_once_does_not_panic` `** 0 of 13 failed`, `VERIFICATION:- FAILED (encountered no panics, but at least one was expected)`.
14. **Correction (class name).** The source says a panic's class is `panic` (`my_harness.panic.1`). In 0.68.0 it is `assertion`: `Device::init.assertion.1`, `panic_macro.assertion.1`, `overflow_is_a_panic.assertion.1`, `index_is_a_panic.assertion.1`, `div_zero_is_a_panic.assertion.1`, `std::option::unwrap_failed.assertion.1` (`16_should_panic_kassert.rs`, all `SUCCESSFUL (encountered one or more panics as expected)`). The screen uses these real names (S6.4).
15. **Correction (`kani::assert`, `kani::check`).** The source says `kani::assert` failures are not panics. In 0.68.0 a `should_panic` harness whose only failure is `kani::assert(x < 255, "x is below the top")` reports `SUCCESSFUL (encountered one or more panics as expected)`; and `kani::check` does not exist (`error[E0425]: cannot find function \`check\` in crate \`kani\``). The video makes neither claim.
16. **"Failures other than panics".** `17_should_panic_other.rs`: a null-pointer dereference (`Check 1: bad_pointer_is_not_a_panic.safety_check.1 … "null pointer dereference occurred"`, `** 1 of 7 failed`) and an unwinding failure (`unwinding_is_not_a_panic.unwind.0`) each give `VERIFICATION:- FAILED (encountered failures other than panics, which were unexpected)`, also when a real panic fails alongside (`ub_and_panic`).
17. **The changed `init` (S6.4).** Run for the storyboard, `…/kani/sb/part3/check/35_should_panic_changed.rs` (`Device` with `power: u8` starting at 1; `init` does `self.power -= 1; self.is_init = true;`): `Check 1: Device::init.assertion.1 … FAILURE … "attempt to subtract with overflow"`, `** 1 of 19 failed`, `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`. The change itself is invented (*for example*); the output is real.
18. **`unwind` (source out of date).** `18_unwind_none.rs` (no attribute) and `18_unwind_4.rs`: `** 0 of 201 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`. `18_unwind_3.rs`: `Check 202: my_sum.unwind.0 … FAILURE … "unwinding assertion loop 0"`, `** 1 of 202 failed (201 undetermined)`, `Failed Checks: unwinding assertion loop 0`, `File: "18_unwind_3.rs", line 3, in my_sum`, `VERIFICATION:- FAILED`, and the `[Kani] info:` and `[Kani] tip:` lines (pause 3's answer). The source prints `1 of 187 failed (186 undetermined)`, `0 of 186 failed` and the path `/home/ubuntu/devices/src/main.rs, line 32`; the screen uses the real counts and file.
19. **Unbounded loop.** `34_unbounded_loop.rs` (`for i in 0..n`, `n: u32 = kani::any()`, no attribute) never reaches a verdict and is stopped by hand. The first run was killed after 60 s at iteration 2243; the deck's run showed `iteration 5676` (the frame on screen in S7-1); the latest `.out` in the folder reaches iteration 61 224. "Past five thousand laps" (F19) holds.
20. **Solvers.** `19_solver_*.rs`: no attribute and `cadical` print `Solving with CaDiCaL 3.0.0`, `VERIFICATION:- SUCCESSFUL`, about 0.36 s; `minisat` `Solving with MiniSAT 2.2.1 with simplifier`, about 0.37 s; `kissat` `Solving with External SAT solver`, about 0.54 s (Kani ships a `kissat` binary). **A missing solver shows as a misleading FAILED:** `z3`, `bitwuzla` and `cvc5` are not installed here, and each run prints `** 0 of 930 failed (101 unreachable)` but `VERIFICATION:- FAILED`, with no clearer message. Those runs stay off screen; the screen says only *install separately*.
21. **Stubs.** `20_stub.rs` without a flag: `error: Using the stub attribute requires activating the unstable \`stubbing\` feature`; with `-Z stubbing`, `check_scaled` `VERIFICATION:- SUCCESSFUL`, and a second harness asserting `scaled() == 168` (true for the real `read_sensor`) fails, which shows the stub really replaced it.
22. **Contract attributes.** `21_contract_attrs.rs`: all nine names compile and run under `-Z function-contracts -Z loop-contracts -Z stubbing` (`stub_verified` needs `-Z stubbing` too; loop contracts also need `#![feature(stmt_expr_attributes)]` and `#![feature(proc_macro_hygiene)]`). **`loop_decreases` is not reliable in 0.68** (the series' decision, from Part 5's runs: it reports FAILURE on a loop that does decrease, and a plain-variable measure produces no check); S9.2 names it with a small orange note and claims nothing more.
23. **Bounded values.** No `-Z` flag is needed for `bounded_any` in 0.68.0, though the source calls it experimental. The source's text calls it "`BoundedAny`"; the function is `kani::bounded_any` and the trait `kani::BoundedArbitrary`. `26_bounded_other.rs`: `String` and `Option<Vec<u8>>` work with `bounded_any::<_, 3>()`.
24. **Correction (derive path).** The source's bare `#[derive(BoundedArbitrary)]` fails without an import (`25b_derive_bounded_bare.rs`: `error: cannot find derive macro \`BoundedArbitrary\` in this scope`, `error: cannot find attribute \`bounded\` in this scope`). The screen writes `#[derive(kani::BoundedArbitrary)]`. `25_derive_bounded.rs`: `** 0 of 155 failed (2 unreachable)`, `** 1 of 1 cover properties satisfied`, `VERIFICATION:- SUCCESSFUL`. `32_two_bounded.rs` (`TwoBags`, `bounded_any::<_, 3>()`): both lengths ≤ 3, and `a.len() == 3 && b.len() == 3` is `SATISFIED`; `VERIFICATION:- SUCCESSFUL`.
25. **`kani list` (source out of date).** `cargo kani list -Z function-contracts` on `my_crate` prints exactly the source's two tables (the rows, `NONE` for `parse`, `Total | 4 | 4` and `Total | 2`); the header reads `Kani Rust Verifier 0.68.0 (cargo plugin)`, not the source's `0.65.0 (standalone)`. Without `-Z function-contracts` it stops: `error: Using the proof_for_contract attribute requires activating the unstable \`function-contracts\` feature` (the source doesn't mention the flag). The screen redraws the tables as two columns, leaving out the empty first column and the `Crate` column (all `my_crate`). `--format markdown` prints `Wrote list results to …/kani-list.md`; `--format json` writes `kani-list.json` with totals `"standard-harnesses": 2, "contract-harnesses": 4, "functions-under-contract": 4`. `cargo kani -Z function-contracts`: `Complete - 6 successfully verified harnesses, 0 failures, 6 total.` `--std` was not run and is left out.
26. **Illustrations, not from the source,** each labelled on screen: the casting tray and stop block (S0-1, S0-2); the tool roll and the example test line (S1-1); the type moulds, gang mould and pegboard rack (S2-1); the perforated templates (S2-2); the 32-bit rule and the masking tape (S2-3); the plugged byte mould and the endless trough (S2-4); the stencil (S3-1); the finger-joint jig (S3-2); the clay impression (S4-1); the family mould (S4-2); the cutting mat, knife and sleeves (S4-3); the job ticket and the row of tiles (S5-1); the pages of code (S5-2); the go / no-go gauge (S6-1); the regrade (S6-2); the sorting chute (S6-3); the name plates and the straightedge (S6-4); the pattern roller and its printed road (S7-1, S7-3); the tally counter (S7-2); the chuck and the case of bits (S8-1); the socket, part and test fixture, and the readout panel (S9-1); the spec plates and the try square (S9-2); the tape measure (S10-1); the parts and the template (S10-2); the veneered board and the blister (S10-3); the board of length pairs (S10-4); the shadow board (S11-1, S12-1); the tear-off pad (S11-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms in `part3/narration/main/F*.txt`, produced by `part3/tools/gen-narr.mjs` (`SPOKEN`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Kani | "Kani" (written as is: Part 3's `SPOKEN` table has no respelling; the "Kah-nee" respelling was added later, in Part 6's `spoken.mjs`, because eleven_v4 sometimes misreads the name; this recording was not checked by speech-to-text) | throughout |
| CBMC | "C-B-M-C" | F22 |
| SAT | "sat" | F22 |
| SMT | "S-M-T" | F22 |
| CI | "C-I" | F30 |
| `z3`, `cvc5` | "Z-three", "C-V-C-five" | F22 |
| `cadical`, `kissat`, `minisat` | "Cadical", "Kissat", "MiniSat" | F22 |
| `bitwuzla` | "bitwuzla" | F22 |
| `0.68` | "zero point sixty-eight" | F18, F22, F25 |
| `u8`, `u32`, `u64` | "u-eight", "u-thirty-two", "u-sixty-four" | F07, F04, F29 |
| `u32`s | "u-thirty-twos" | F12 |
| `i32` | "i-thirty-two" | F10, F11 |
| `usize` | "u-size" | F28 |
| `kani::any()` | "kani any" | throughout |
| `kani::any_where` | "kani any where", "any where" | F08, F09, F31 |
| `kani::assume` | "kani assume" | F09 |
| `any_array` | "any array" | F04 |
| `kani::bounded_any` | "kani bounded any", "bounded any" | F25, F31 |
| `BoundedArbitrary` | "Bounded Arbitrary" | F25, F28 |
| `#[kani::proof]` | "the kani proof attribute", "the proof attribute" | F03, F13, F14, F15 |
| `#[kani::should_panic]` | "the kani should panic attribute", "should panic" | F15–F18 |
| `#[kani::unwind]`, `#[kani::solver]`, `#[kani::stub]` | "the kani unwind attribute", "the kani solver attribute", "the kani stub attribute" | F19, F22, F23 |
| `proof_for_contract`, `stub_verified` | "proof for contract", "stub verified" | F24 |
| `loop_invariant`, `loop_modifies`, `loop_decreases` | "loop invariant", "loop modifies", "loop decreases" | F24 |
| `-Z` | "dash Z" | F13, F23, F24, F29 |
| `--format` | "dash dash format" | F30 |
| `NonZeroU8` | "a non-zero u-eight" | F07, F12 |
| `x % 2 == 0` | "x modulo two is zero" | F09 |
| `Device::init` | "Device init" | F16 |
| `read_sensor`, `mock_sensor` | "read sensor", "mock sensor" | F23 |
| `my_harness`, `check_modify`, `check_new` | "my harness", "check modify", "check new" | F14, F30 |
| `function.class.number` | "function dot class dot number" | F03 |
| `0x10FFFF` | "the highest Unicode code point" (not read as a number) | F06 |
| `'Q'` | "a capital Q" | F05 |

## Appendix C: Build plan

A Remotion project in `products/model-checked-rust/part3/video/`, on the Kani kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/model-checked-rust/part6/video/`: `package.json`, the Remotion config, `src/kit.tsx` (palette, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/kani.tsx` (`CodeCard` with role gutters, `Term`, `Results`, `ErrBlock`, `Mark`, `Padlock`, the `CBMC` machine, `Stamp`, `TimeChip`), `src/lib.tsx` (`Tbl`, `Code`, `Tag`, `Box`, `Chips`), `src/fx.tsx` (`Fx`, the `HtmlInCanvas` wrapper, and `Illus` for the *illustration* label), `src/chrome.tsx` (background, captions; drop the series pill) and `tools/` (`timing.mjs`, `stills.mjs`, `frame.mjs`, `sheet.mjs`, `meta.mjs`). Do not copy Part 6's scenes, `motifs.tsx`, `script.mjs`, `spoken.mjs` or `tts.mjs`. Write a new `motifs.tsx` for this video: the role-coloured mould and its lilac pour, the length strip and casting tray, the 32-bit rule, the pattern roller and its printed road, and the shadow board (used in S11-1 and S12-1).
2. **Audio.** Copy `part3/deck/audio/F01.mp3 … F31.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 31 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`), with `real: true` and `model: 'eleven_v4'`. **No TTS is run.** Scene ids are `F01 … F31`. Each animation step is keyed by a cue name (`s2`) or by a recorded time key such as `'12.0s'`, which a small helper turns into a frame; the outline's quoted word and time are the check (`at('harness')` may find the word's start in `words` to keep scene code readable). Scene length is the audio duration plus a 0.3 s tail; scenes follow each other with about 0.6 s between voices, no end holds.
4. **Pauses.** F06, F16 and F20 each have one 4.0 s gap (26.20–30.20, 15.07–19.07 and 13.87–17.87 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and the top-right corner is clear.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`, i.e. the kit's `Fx`): `emboss` (S4-1), `drop-shadow` (S5-2), `curves` (S6-2), `waves` (S9-1), `sphere` (S10-3), `checkerboard` (S10-4). **Their parameters are unchecked.** A glance at the `.d.ts` files in `part6/video/node_modules/@remotion/effects/dist/` found `emboss` (`amount`, `size`, `lineWidth`, `depth`, …), `curves` (`points`, `channel`, `interpolation`, `amount`), `waves` (`colors`, `direction`, `thickness`, …) and `checkerboard` (`colors`, `cellSize`, `gap`, …); `sphere` and `drop-shadow` were not read. `waves` and `checkerboard` are generated patterns that will probably replace their input rather than distort it: render each on its own layer, masked to the readout panel (S9-1) and the 4 × 4 board (S10-4). `curves` must leave the `FAILURE` line untouched: put that line on a layer above the `Fx` wrapper. `sphere` should be centred on the blister and confined to the bare board past 16, so the code panel and the checked region stay flat. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and every quoted word (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea at a time, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, each heavy effect once and only for a few seconds, every illustration labelled); then render to `out/up-to-sixteen.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 19:48.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
8. **Build deviations (storyboard build, 2026-12-10).** Where the built scenes differ from the animation notes above:
   - F04: the `any_array` line is shown in its fully qualified form, `let z: [u8; 4] = <u8 as kani::Arbitrary>::any_array::<4>();` (the check folder's 04b).
   - F06: each `assert!` is joined to its tape by an elbow line routed around the code, not a straight line across it.
   - F13: the row of tiles is identical copies of the ticket.
   - F19: the code is one 12-line card with no blank line.
   - F20: the tip line is cut at a word boundary with "…".
   - F23: the two runs are shown as `kani 20_stub.rs` and `kani -Z stubbing 20_stub.rs`.
   - F25: the chip reads *no `kani::any()` for `Vec`*.
   - F26: small *correct* / *broken* labels sit over the two parts; the shared harness line is three chips (*same harness*, `bounded_any::<_, 16>()`, `unwind(17)`).
   - F27: the blister is a patch of the board's grain with red flecks, wrapped by `sphere` and centred on 18; it is gone once the veneer has been pushed to 17.
   - F28: the gold `4` sits to the right of the row of cells; *one bound per type* is a gold chip above the cap; the `TwoBags` harness is one chip (`let t: TwoBags = kani::bounded_any::<_, 3>();`). After the `checkerboard` window the board stays as plain squares, and (3, 3) lights rose on those.
   - F29: the shadow board sits under the table, not beside it (the 62-character harness cell needs the width); the empty `parse` outline carries *no harness hangs here*.
   - F30: the pad's top sheet lists the six harness names (the two tables shrunk would fall under the text-size floor); the verdict column is ruled beside them. The `kani-list.md` sheet shows its first lines, cut with "…"; the `kani-list.json` sheet shows the real `totals` block.
   - F31: the miniature ticket repeats S5-1's rows; the comb has eight fingers. The four recap lines sit under their outlines, inside the board.

## Appendix D: Decisions

- **Title.** *Up to Sixteen*, the old deck's title, kept: the recorded voiceover opens its recap with "So: up to sixteen."
- **Recorded lines and the rules.** No recorded line breaks a standalone rule, names a person, or points at the source. The borderline ones, all left as recorded:
  - F02: "This video is about what goes into a harness …": refers to this video itself. Fine.
  - F13: "The first one you've already met.": refers to S1.1 of this video, not to another video. Fine.
  - F17: "as you just saw" (S6.2), and F26: "the broken one from the start of this video" (S0.1): both inside this video. Fine.
  - F18: "Now someone changes init": an unnamed someone, not a person. Fine.
  - F21: "Now the road has its last short segment": the voice's "road" was the old deck's straightened loop. Here it is the strip printed by S7-1's roller, drawn as a straight road of prints, so the word still points at what is on screen.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title card (F02) and end band (F31) said *Model-Checked Rust · video 3 of 5*; both are dropped. The recap ends on the one-line answer.
  - The old gold clamp on the `u32` bar (F08) becomes a stencil, because a clamp is another video's device; the old three doors (F11) become a family mould; the old circular track cut into a road (F19) becomes a pattern roller, because Part 6 has a cut coil; the old solver cartridges (F22) become drill bits, because a Verified Rust video pushes cartridges into slots; the old three-row outcome table (F17) becomes a sorting chute, with the real verdict lines kept; the old gold cap on `Vec` (F25) becomes a locked tape measure.
  - The old inverted-stamp outline for `should_panic` (F15) becomes a go / no-go gauge, and the old green stamp reveal of pause 2 (F16) keeps the real line but gets its meaning from the `curves` regrade.
  - Kept from the old deck because they are real: the `iteration 5676` line (F19), the changed `init` with `power -= 1` (F18), the times *about 7 s*, *about 9.5 s*, *about 12 s* (F26–F27), the redrawn two-column `kani list` tables (F29–F30).
  - The verdict readout (summary line and `VERIFICATION:-` stamp) stays as the series' recurring element; it is the main idea of no slide.
- **Heavy effects.** All six are used once each and chosen for their meaning in this video: `emboss` is a pressed impression, so it carries `derive` taking the shape of a type; `drop-shadow` is lift, so it carries collection; `curves` regrades without changing content, so it carries `should_panic`'s judgement; `waves` is a moving field of bands, so it carries every reading at once; `sphere` is a bulge, so it carries a defect just past the checked edge; `checkerboard` is a square grid, so it carries one shared bound over two fields. None of them is used for decoration, and none runs longer than about 3 s.
- **The horizon idea rejected.** S10-3 first had the length line wrapping over a globe with 17 and up past the horizon. Verified Rust 1 has a horizon and Verified Rust 7 a globe (`sphere`), so the blister under a finish replaced it.
- **`loop_decreases`** gets a small orange note in S9.2 (*not reliable in Kani 0.68*), following the series' decision, although the voice names it without comment.
- **Gold and amber.** They share a hex in the series palette. In this video gold carries bounds and assumptions (stop block, stencil, tape lock, template), and amber appears only with "?" or `NONE` (S7-2's undetermined checks, S10-1's dark trough, S11-1's empty outline).
- **The `char` rule** in S2.3 is not to scale (the surrogate gap would be invisible); it is labelled so.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`MCR/OUTLINE.md`, Part 3) | Source pages |
|---|---|---|---|
| F01 | S0.1 | 3.1 Cold open | pp. 51–52 |
| F02 | S0.2 | 3.1 Cold open | pp. 51–52 |
| F03 | S1.1 | 3.2 What to carry in | (refresher) |
| F04 | S2.1 | 3.3 The `Arbitrary` trait | pp. 41–42 |
| F05 | S2.2 | 3.3 The `Arbitrary` trait | pp. 41–42 |
| F06 | S2.3 | 3.3 The `Arbitrary` trait (pause beat 1) | pp. 41–42 |
| F07 | S2.4 | 3.3 The `Arbitrary` trait | pp. 41–42 |
| F08 | S3.1 | 3.4 `any_where` and `assume` | p. 42 |
| F09 | S3.2 | 3.4 `any_where` and `assume` | p. 42 |
| F10 | S4.1 | 3.5 Derive or write `Arbitrary` | pp. 42–43 |
| F11 | S4.2 | 3.5 Derive or write `Arbitrary` | pp. 42–43 |
| F12 | S4.3 | 3.5 Derive or write `Arbitrary` | pp. 42–43 |
| F13 | S5.1 | 3.6 `#[kani::proof]` | p. 44 |
| F14 | S5.2 | 3.6 `#[kani::proof]` | p. 44 |
| F15 | S6.1 | 3.7 `#[kani::should_panic]` | pp. 45–46 |
| F16 | S6.2 | 3.7 `#[kani::should_panic]` (pause beat 2) | pp. 45–46 |
| F17 | S6.3 | 3.7 `#[kani::should_panic]` | pp. 45–46 |
| F18 | S6.4 | 3.7 `#[kani::should_panic]` | pp. 45–46 |
| F19 | S7.1 | 3.8 `#[kani::unwind]` | pp. 47–48 |
| F20 | S7.2 | 3.8 `#[kani::unwind]` (pause beat 3) | pp. 47–48 |
| F21 | S7.3 | 3.8 `#[kani::unwind]` | pp. 47–48 |
| F22 | S8.1 | 3.9 `#[kani::solver]` | pp. 48–49 |
| F23 | S9.1 | 3.10 Stubs and contracts | pp. 49–50 |
| F24 | S9.2 | 3.10 Stubs and contracts | pp. 49–50 |
| F25 | S10.1 | 3.11 Bounded values | pp. 51–53 |
| F26 | S10.2 | 3.11 Bounded values | pp. 51–53 |
| F27 | S10.3 | 3.11 Bounded values | pp. 51–53 |
| F28 | S10.4 | 3.11 Bounded values | pp. 51–53 |
| F29 | S11.1 | 3.12 `kani list` | pp. 54–56 |
| F30 | S11.2 | 3.12 `kani list` | pp. 54–56 |
| F31 | S12.1 | 3.13 Outro | — |

Not used, as in the old outline: the `--std` option of `kani list` (needs a local standard-library checkout); the autoharness `--list` flag; the full list of `Arbitrary` implementations; `bin="…"` beyond its blank bit in S8.1; the runs of `z3`, `bitwuzla` and `cvc5` (A.20).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (code panel, CBMC machine, verdict readout, lilac pour, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a casting tray with a gold stop block; castings of every length fan out | — |
| S0-2 | the stop block moves one notch; a 17-cell casting flips end over end twice; title over the tray | — |
| S1-1 | a canvas tool roll unrolled, three pockets filled | — |
| S2-1 | a mould per type; a gang mould filling cavity by cavity; a pegboard rack of type moulds | — |
| S2-2 | three perforated templates in 3D; one beam through the three holes that line up | — |
| S2-3 | a 32-bit steel rule with masking tape over invalid ranges; lilac pools on bare steel (pause) | — |
| S2-4 | a plugged cavity at zero; a trough with no end wall, panned along | — |
| S3-1 | a stencil over the `u32` bar, sprayed; push-in to the painted sliver | — |
| S3-2 | a finger-joint jig routing out odd fingers into a comb; rose reach markers | — |
| S4-1 | the struct pressed into clay, its impression in relief | `emboss` |
| S4-2 | a family mould: one runner splitting into three variant cavities (trough callback S2-4) | — |
| S4-3 | a cutting mat and craft knife; the cut strip slid into a sleeve (comb callback S3-2) | — |
| S5-1 | a job ticket clipped on top of the harness, tick-box lines | — |
| S5-2 | harnesses lifted off flat pages of code, casting shadows | `drop-shadow` |
| S6-1 | a two-ended go / no-go gauge turned to NO-GO | — |
| S6-2 | the whole frame regraded while the failed check stays exactly red (pause) | `curves` |
| S6-3 | a two-gate sorting chute with three exits | — |
| S6-4 | a name plate sawn at its dots; plates aligned on their middle piece against a straightedge | — |
| S7-1 | a pattern roller printing one copy per turn; a flag at the end; a runaway roller | — |
| S7-2 | a tally counter clipped to the loop's head, capped at 3 (pause) | — |
| S7-3 | the print counted into *iterations + 1* (road callback S7-1; harness callback S0-1) | — |
| S8-1 | a drill chuck and a fitted case of solver bits | — |
| S9-1 | a part unbolted from its socket, a test fixture fitted; every reading rolling across the readout | `waves` |
| S9-2 | spec plates riveted to a function and a loop; a try square; engraved attribute names | — |
| S10-1 | a steel tape pulled along the trough and locked at 16 (trough callback S2-4) | — |
| S10-2 | one 16-cell template laid against two parts | — |
| S10-3 | a blister rising under the bare board just past the veneered 0 … 16 | `sphere` |
| S10-4 | one shared bound as a 4 × 4 board of length pairs | `checkerboard` |
| S11-1 | a shadow board: harness tags hung on painted outlines, one outline empty | — |
| S11-2 | a tear-off pad of list sheets; a blank verdict column filled only by `cargo kani` | — |
| S12-1 | miniatures hung back on the shadow board (callbacks S2-1, S4-1, S3-2, S5-1, S10-1, S11-1); push-in on the empty outline | — |
