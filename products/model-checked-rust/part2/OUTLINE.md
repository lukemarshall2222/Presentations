# One in Four Billion
### First harnesses: what Kani checks without being asked, how a harness narrows its inputs and states what should come out, why a loop needs a bound, and what `kani::any()` means for your own types
*An explainer for the first-harnesses pages of the Kani documentation, "The Kani Rust Verifier" (model-checking.github.io/kani, printed as `material/Kani-guide.pdf`, PDF pp. 20–39: the Tutorial's first steps, kinds of failure, loops and unwinding, and nondeterministic variables; read from the documentation's Markdown at model-checking/kani commit 02261a0, bundled with every included example in `products/model-checked-rust/source/part2.md`). Every snippet on screen was run through Kani 0.68.0 (CBMC 6.11.0); the output quoted is what that version prints (Appendix A).*

A rendered video (Remotion, 1920×1080) of 34 scenes that reuses the recorded voiceover in `part2/deck/audio` (Clyde, `eleven_v4`, 34 files `F01.mp3` … `F34.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no "Model-Checked Rust", no "video 2 of 5", no refresher that says "as we saw". The one frame of background it needs (harness, `kani::any()`, the checker, the verdict) is S1.1, stated as plain facts. The screen never says "the guide", "the book", "the tutorial", "the reference", "this section", the blog or the RFC book, and never gives a page or section number; page tags like *[pp. 24–25]* are production notes only (PDF page numbers). The recorded voice says nothing that points outside the video except one closing tease (F34), left as recorded and listed in Appendix D.
- **No people.** No authors or contributors; the recorded voice names none. Anything drawn is an object, a token, a map or a diagram, never a figure: the search parties of the metaphor are dots and footprints.
- **Forward references are dropped** on screen. The source's pointers ahead (contracts, the list of what Kani can't spot, Bolero) are not shown. The voiceover is fixed, so its one tease (F34, contracts) stays as said, with nothing named or promised on screen.
- **Code and Kani output are real.** Every line of Rust shown was run (or failed exactly as shown) in the old outline's check folder (`MCR/OUTLINE.md` Part 2, *Check* notes), with Kani 0.68.0. Output is cut to the failing `RESULTS:` entry (or nothing, when it succeeds), the `SUMMARY:` block and the `VERIFICATION:-` line, with the cut shown as "…". Where the source is out of date, the screen follows the tool (Appendix A). Anything drawn that is not real code or real output is labelled on screen (*illustration*, *for example*).
- **The voiceover is fixed.** Same 34 frames, same order, same text, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (16.32 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "harness" (3.52 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S6.3, S7.5 and S9.3), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: which inputs are in play, where a check sits, which inputs an `assume` leaves out, where an unwind bound cuts a loop off, which bit patterns a type allows. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S5-4 reopens S5-3's size × index map; S7-3 and S7-4 reuse S7-2's map sheets; S10-2 reopens S9-2's gazetteer; S11-1 recalls S1-1's legend, S2-2's hazard key, S4-3's overlays, S7-5's waymarkers, S8-1's fence and S9-1's byte grid).
  - The metaphor world of this video is **search parties and maps**: an input space is a survey map combed cell by cell, a counterexample is the needle found and pinned. Plain diagram motion (code highlighting, rulers, registers, counters) needs no metaphor. Nothing is borrowed from the other videos' worlds (control towers, workshops, studios, theatres), and no radar sweep.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets or *VERIFIED* stamp as a slide's idea; none of the Kani application video's devices (the unwind dial, the cut coil, the gold bracket over a byte strip, the gutter check markers, the `assume` sieve, the dealt refresher cards, the fisheye along a counterexample). The verdict readout appears often but is the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `scale` (S0-1): the map's scale changing from four billion values across the screen to one cell per value, until the one bad input can be seen;
    - `lightning` (S0-2): the single strike that lands on 1023 almost at once: not a lucky hit, the one cell that breaks the check;
    - `chromatic-aberration` (`chromaticAberration`, S5-2): the value read from someone else's memory splitting into colour fringes, a wrong value the program carries on with;
    - `liquid-contours` (`liquidContours`, S8-1): the cost of a bounded proof as terrain, the contours climbing as the bound is raised;
    - `dot-grid` (`dotGrid`, S9-1): the 256 bit patterns of a byte as a 16 × 16 grid of dots, of which a `bool` allows two;
    - `burlap` (S10-2): a heap structure of unknown size drawn as a hay sack, where Kani slows down fastest.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:30.7 of recorded speech (1170.7 s over 34 frames), about **19:53** with ~0.65 s per scene for tails and gaps. 12 sections, 34 slides. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, `struct`/`enum`, traits, `Vec`, `Option`, `cargo test`, and ideally property-based testing. Has never used a model checker or a SAT solver. The video restates the four Kani basics it relies on in one frame (S1.1). |
| **Thesis** | A random test samples the inputs; a Kani harness covers every one at once, so a bug hiding at one value in four billion comes out immediately. Kani checks panics, failed asserts, overflow, division by zero, out-of-bounds indexing and bad pointer reads without being asked, in your code and the library code it calls. A harness assumes what callers promise, calls the code, and asserts what should come out. Loops are unrolled, so they need a bound, and the unwinding assertion tells you when the bound was too low; the proof then covers problems up to the size you chose. `kani::any()` means every *valid* value of a type; derive `kani::Arbitrary` for your own types, and build collections with an explicit bound. |
| **One-line answer** | Write a harness, let every input be possible, and let Kani show you the one that breaks your code. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Proof harness:** a function marked `#[kani::proof]`, like a test with no arguments; `#[cfg(kani)]` keeps it out of normal builds. `cargo kani` runs every harness in a crate, `kani file.rs` one file, `--harness name` one harness.
- **`kani::any()`:** a nondeterministic (symbolic) value: every valid value of its type at once. **Bit-precise:** every bit pattern the type allows, and only those.
- **Check:** one thing that could go wrong; the `RESULTS:` entry gives its name, status, description and location; the `SUMMARY:` counts the failed ones; `VERIFICATION:- SUCCESSFUL` / `FAILED` is the verdict. **Undetermined:** not passed, not failed, not checked. **Unreachable:** code the harness can never get to.
- **Default checks:** panics, failing `assert!`s, arithmetic overflow, division by zero, out-of-bounds indexing, bad pointer reads. **Safety check** (the null-pointer one).
- **Concrete playback** (experimental, `-Z concrete-playback`): the counterexample written out as a unit test.
- **Precondition / postcondition; `kani::assume`:** only consider inputs where this holds. **`assert!`** in a harness: what should come out.
- **Undefined behaviour:** reading past the end doesn't have to crash.
- **Loop unwinding; unwind bound:** `#[kani::unwind(n)]`, `--unwind n` (with `--harness`), `--default-unwind n`, `default-unwind` under `[workspace.metadata.kani.flags]`. **Unwinding assertion:** no path needs another pass. **Bounded proof.**
- **`kani::Arbitrary`** (derived with `#[cfg_attr(kani, derive(kani::Arbitrary))]`); **`BoundedArbitrary`** (named only).

### Notation on screen
- **Code is real, short, in JetBrains Mono with ligatures off,** so `0..=length`, `<=` and `#[…]` look as typed. At most about ten lines in a panel; `estimate_size` (21 lines) is shown whole only in S0.1 and otherwise as its branch trails.
- **Kani is said "Kah-nee"**; on screen it is always written Kani, and `kani::any()` keeps its code form.
- **Kani's output** is cut to the failing `RESULTS:` entry (`Check N:` with `- Status:`, `- Description:`, `- Location:`), the `SUMMARY:` block and the `VERIFICATION:-` line; cuts shown as "…". Tabs before `- Status:` are spaces. The `Complete - …` line and `Verification Time` are off screen unless a slide says so.
- **Large numbers** are written with commas in captions (4,294,967,296) and as Rust prints them in output (`6809442636584189951`).
- **Mono rules:** write 1/2, never ½; use ⇒ only for "becomes" in captions, never ⟹.
- **Never more than ~4 lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the rest of this series' look: near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours, everywhere,** with a thin bar in each code line's gutter:
  - **the code under test** (ordinary Rust, compiled and run): blue #6aa9ff;
  - **nondeterministic values** (`kani::any()`, `Arbitrary`, `bounded_any`): lilac #b39dff;
  - **proof harnesses** and Kani's own attributes and calls (`#[kani::proof]`, `#[kani::unwind]`, `kani::assume`): teal #5ec4b6.
- **Assumptions and bounds** (`kani::assume`, unwind limits, `LIMIT`, `bound`) are gold #ffbf5e: they narrow the map or cut a loop short.
- **Results:** a check that holds is green #5fd99a with ✓; a failed check red #ff6b6b with ✗; `UNDETERMINED` and `UNREACHABLE` amber with "?". The `VERIFICATION:-` line is the stamp.
- **The checker** is the slate-grey (#9aa3b5) CBMC machine, with a smaller SAT box inside it when the voice says "solver".
- **Experimental (`-Z`) features** carry the orange #e08a5b padlock chip.
- **The ground stays calm.** Panels are rounded cards on the dark ground; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The search map.** An input space drawn as a lilac survey map, gridded into cells, with a scale bar under it (`0 … 4,294,967,295` for a `u32`). A random test is a scatter of white dots on it; `kani::any()` fills it whole; an `assume` ropes part of it off; a counterexample is a red pin pushed into one cell. First drawn in S0-1; appears in S0-2, S4-1, S4-2, S5-3, S5-4, S9-3 and S11-1.
2. **The trail map of `estimate_size`.** The function's branches drawn as forking trails, each trail ending at the value it returns (1, 3, 5, 7, 9), and the `panic!` trail ending at a small red ✗. The trail ends are edited in place as the function changes (null read, shift, `return 4`). First drawn in S0-1; appears in S0-2, S2-2, S3-1, S3-2, S4-1, S4-2 and S11-1.
3. **The CBMC machine.** A slate-grey box labelled CBMC with an intake on the left and an output slot on the right; a small SAT box inside it lights when the voice says "solver". It never shows more of its insides.
4. **The readout.** A dark terminal card under the machine where Kani's output prints line by line, ending in the `VERIFICATION:-` stamp (green ✓ or red ✗). It is how results arrive; it is never a slide's main idea.
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only.

### Running examples (all from the source, checked with Kani 0.68.0)
- **`estimate_size`** (crate `first-steps-v1`): a `u32` sorted into size classes, one bad input, 1023; then (crate `first-steps-v2`) `assert!(x < 4096)` and `return 4` in place of the panic (S0, S1, S2, S3, S4).
- **`get_wrapped`** (crate `kinds-of-failure`): `a[i % a.len() + 1]`, its unsafe twin `*a.as_ptr().add(…)`, the `bound_check` harness, and the guard dropped (S5, S6.1).
- **`simple_addition`** and **`find_midpoint`** (S6.2–S6.4).
- **`initialize_prefix`** (crate `loops-unwinding`), its harness with `LIMIT = 10`, and the fixed loop `0..length` (S7, S8).
- **The inventory** (crate `arbitrary-variables`): `Inventory { inner: VecMap<ProductId, NonZeroU32> }`, `safe_update`, the `Rating` enum and `any_rating`, and the `any_inventory(bound)` builder (S9, S10).

### Pause beats (4 s countdown ring each)
1. **S6.3, the midpoint.** `find_midpoint` with `(low + high) / 2` fails, `attempt to add with overflow`. The body becomes `return low + (high - low) / 2;`, the harness unchanged (`a` and `b` both `kani::any()`). *No more `low + high`. Does Kani accept it now?* *(No: `** 1 of 4 failed`, `attempt to subtract with overflow`. Nothing stops a caller passing `high` smaller than `low`, and then `high - low` goes below zero in a type that can't.)*
2. **S7.5, how high to unwind.** The bug fixed, `for i in 0..length`, at most 10 passes, and the harness with `#[kani::unwind(10)]`. *The loop now runs at most 10 times. With unwind(10), what does Kani report?* *(The unwinding assertion fails: `unwinding assertion loop 0`, `** 1 of 37 failed (36 undetermined)`. At 11: `** 0 of 37 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. The bound counts loop tests, not passes: one more than the most passes the loop can make.)*
3. **S9.3, can `kani::any()` be zero?** `let quantity: NonZeroU32 = kani::any(); assert!(quantity.get() != 0);` *`kani::any()` stands for every value. Can Kani find a zero here?* *(No: it verifies, `** 0 of 7 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. Every* valid *value, and for `NonZeroU32` zero isn't one. With `u32`: `assertion failed: quantity != 0`, `** 1 of 1 failed`.)*

---

## S0. Cold open (~1.2 min) *[pp. 21–23]*

**S0.1: Ten thousand random inputs**
- `estimate_size` sorts a `u32` into size classes; one branch, deep inside, panics.
  ```rust
  fn estimate_size(x: u32) -> u32 {
      if x < 256 {
          if x < 128 {
              return 1;
          } else {
              return 3;
          }
      } else if x < 1024 {
          if x > 1022 {
              panic!("Oh no, a failing corner case!");
          } else {
              return 5;
          }
      } else {
          if x < 2048 {
              return 7;
          } else {
              return 9;
          }
      }
  }
  ```
- A property test with 10,000 random `u32`s passes: `test tests::doesnt_crash ... ok`.
- Exactly one input fails: 1023, the only number above 1022 and below 1024. Out of 4,294,967,296 values, 10,000 random tries find it about once in 430,000 runs.

*Voiceover (recorded, F01, 32.7 s; cues s1 8.40 · s2 16.32):*
> Here's a small Rust function. It sorts a u-thirty-two into size classes, and one branch, deep inside, panics. {s1} A property test throws ten thousand random u-thirty-twos at it. Every one passes. Not one of them broke it. {s2} But there is exactly one bad input: ten twenty-three, the only number above ten twenty-two and below ten twenty-four. Out of four billion values, ten thousand random tries find it about once in every four hundred and thirty thousand runs.

*Animation, slide S0-1 · Ten thousand random inputs*
- `estimate_size` sets in on the left, blue gutter. Beside it, the trail map (recurring element 2) draws itself from a single trailhead: on "sorts" (2.32 s) the trails fork at each `if` and run out to their ends, 1, 3, 5, 7, 9; on "panics." (7.28 s) the last trail to finish, deep in the `x < 1024` branch, ends at a small red ✗.
- s1 (8.40 s): the search map (recurring element 1) opens across the bottom of the screen as one long strip, its scale bar reading `0 … 4,294,967,295`. On "random" (10.64 s) white dots start landing on it, scattered, a counter beside them running up; it reaches `10,000` by "passes." (13.60 s), every dot landing quietly. On "broke" (15.36 s) the terminal line `test tests::doesnt_crash ... ok` prints in green.
- **`scale`, the video's only one.** s2 (16.32 s): on "exactly" (16.84 s) the strip's scale bar starts to change and the map scales up around one point near its left end, the dots flying off the edges; the bar runs through `1 cell = 1,000,000 values`, `1,000`, and settles at `1 cell = 1 value`. On "ten" (19.24 s) the one cell `1023` is outlined in red; on "above" (21.56 s) its left neighbour `1022` and on "below" (23.04 s) its right neighbour `1024` are labelled, both plain.
- On "four" (25.40 s) the scale runs back out until the red cell is smaller than a pixel and only a faint red tick marks where it was; the 10,000 dots return, none on the tick. On "once" (29.44 s) a caption: *10,000 random tries: about 1 run in 430,000 hits it*.

**S0.2: Every value at once**
- The same function, checked with Kani. A proof harness looks like a test, but its input comes from `kani::any()`:
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  fn check_estimate_size() {
      let x: u32 = kani::any();
      estimate_size(x);
  }
  ```
- `x` is not one random number: it stands for every `u32` at once. The answer comes back almost at once: `VERIFICATION:- FAILED`, with the panic message. The value: `x = 1023`.
- Title: **One in Four Billion**. What the video covers: what Kani checks, how to narrow the inputs, how to handle loops, and how to make values of your own types.

*Voiceover (recorded, F02, 39.5 s; cues s1 7.84 · s2 22.40 · s3 29.68):*
> Now the same function, checked with Kani. A proof harness looks like a test, but its input comes from kani any. {s1} That x isn't one random number. It stands for every u-thirty-two at once. Kani hands the whole cloud to its checker, and the answer comes back almost at once: verification failed, with the panic message. {s2} The value that does it is ten twenty-three. Kani didn't get lucky. It checked every value at once. {s3} This video is about writing harnesses like this one: what Kani checks, how to narrow the inputs, how to handle loops, and how to make values of your own types.

*Animation, slide S0-2 · Every value at once*
- The teal harness types in above the trail map: on "proof" (3.20 s) `#[kani::proof]`, then the function line; on "kani" (6.64 s) `let x: u32 = kani::any();` with its lilac gutter bar, then `estimate_size(x);`.
- s1 (7.84 s): the search map returns, empty of dots, at its full width. On "every" (11.44 s) it fills lilac from edge to edge in one wash, not dot by dot. On "cloud" (14.96 s) the whole lilac strip lifts and pours into the CBMC machine's intake (recurring element 3). On "verification" (18.96 s) the readout (recurring element 4) prints `Check 1: estimate_size.assertion.1` / `- Status: FAILURE` / `- Description: "Oh no, a failing corner case!"`, then `VERIFICATION:- FAILED` on "message." (21.36 s).
- **`lightning`, the video's only one.** s2 (22.40 s): the strip is laid back down, lilac. On "value" (22.64 s) a single bolt leaves the machine's output slot and strikes the strip at one cell, for about half a second; where it hit, a red pin stands, and on "twenty-three." (24.28 s) the pin's flag reads `x = 1023`.
- On "lucky." (26.40 s) the 10,000 white dots of S0-1 flicker back over the strip as faint ghosts, all of them far from the pin; on "every" (27.84 s) they fade out and the lilac wash under the pin brightens once, end to end.
- s3 (29.68 s): the map dims to a band behind the title, **One in Four Billion**. A four-line subtitle builds under it, one line each on "checks," (33.68 s), "narrow" (34.56 s), "loops," (36.48 s) and "types." (38.88 s): *what Kani checks · narrowing the inputs · loops · your own types*. No series line.

---

## S1. What to carry in (~0.7 min) *(a refresher; no source pages)*

**S1.1: What to carry in**
- **A proof harness** looks like a test: a function with no arguments, marked `#[kani::proof]`; `#[cfg(kani)]` above it leaves it out of normal builds. `cargo kani` runs every harness in a crate, `kani file.rs` a single file, `--harness name` one by name.
- **`kani::any()`** doesn't pick a value: it stands for every value of its type at once.
- **The checker:** Kani turns the harness and everything it calls into one logical question for a solver: is there any input that breaks a check?
- **The answer:** `VERIFICATION:- SUCCESSFUL` means no value breaks anything; `FAILED` means at least one does.

*Voiceover (recorded, F03, 44.6 s; cues s1 3.76 · s2 23.20 · s3 28.96 · s4 37.12):*
> Before going further, four things to carry with you. {s1} A proof harness looks like a test: a function with no arguments, marked the Kah-nee proof attribute. The config Kah-nee line above it leaves it out of normal builds. cargo Kah-nee runs every harness in a crate, Kah-nee on a file runs a single file, and the harness flag picks one by name. {s2} Kah-nee any doesn't pick a value. It stands for every value of its type at once. {s3} Kah-nee turns the harness and everything it calls into one logical question for a solver: is there any input that breaks a check? {s4} And the answer. Successful means no value in the cloud breaks anything. Failed means at least one does.

*Animation, slide S1-1 · What to carry in*
- **The device: a map legend filled in key by key.** A blank legend box, *Key*, sits on the left of an empty map sheet; each idea enters as one key, a symbol on the left and its meaning on the right, and the symbols are the ones the rest of the video draws with.
- s1 (3.76 s), key 1, a teal base-camp flag: *a proof harness*. Beside the legend the harness from S0-2; on "attribute." (9.36 s) `#[kani::proof]` lights; on "config" (10.72 s) a faint grey `#[cfg(kani)]` line sets above it with *left out of normal builds*. Three command chips drop under the flag, one each on "cargo" (14.64 s) `cargo kani`, "file" (18.48 s) `kani file.rs`, and "flag" (21.04 s) `--harness name`.
- s2 (23.20 s), key 2, a lilac hatched area: *`kani::any()`*. On "pick" (24.64 s) a single dot appears on the empty map sheet; on "every" (26.48 s) the dot spreads into hatching that covers the whole sheet: *every value of its type*.
- s3 (28.96 s), key 3, a small CBMC machine: *the checker*. On "question" (32.72 s) the harness and a blue code card fold together into a single card, *is there any input that breaks a check?*; on "solver:" (33.44 s) the card slides into the machine and its SAT box lights. On "breaks" (35.84 s) the question mark on the card turns red.
- s4 (37.12 s), key 4, a pair of pins, green and red: *the answer*. On "Successful" (38.40 s) the hatched sheet shows no pin and `VERIFICATION:- SUCCESSFUL` sets under it in green; on "Failed" (42.16 s) one red pin is pushed into the sheet and the line turns to `VERIFICATION:- FAILED`.

---

## S2. Reading the answer (~1.7 min) *[pp. 22–23]*

**S2.1: Anatomy of a result**
- Kani's report has two parts. First the results, one entry per check; a check is one thing that could go wrong:
  ```
  Check 1: estimate_size.assertion.1
           - Status: FAILURE
           - Description: "Oh no, a failing corner case!"
           - Location: src/lib.rs:14:13 in function estimate_size
  ```
- The name is the function and the kind of check; then the status, the description (here the panic message) and the location: file, line and column.
- Then the summary counts the failed checks and lists each with its file and line; the last line is the verdict for the whole harness:
  ```
  SUMMARY:
   ** 1 of 1 failed
  Failed Checks: Oh no, a failing corner case!
   File: "src/lib.rs", line 14, in estimate_size

  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F04, 36.4 s; cues s1 4.64 · s2 23.84 · s3 31.60):*
> Here's that failure in full. Kani's report has two parts. {s1} First, the results: one entry per check. A check is one thing that could go wrong. This one has a name, made of the function and the kind of check; a status, failure; a description, here the panic message; and a location: file, line and column. {s2} Then the summary counts how many checks failed, here one of one, and lists each failed check with its file and line. {s3} The last line is the verdict for the whole harness: verification failed.

*Animation, slide S2-1 · Anatomy of a result*
- The readout card is pulled up to full height in the centre; the `estimate_size` code panel stands dimmed on the right. On "two" (3.44 s) a thin rule divides the card into an upper half, *results*, and a lower half, *summary*.
- s1 (4.64 s): the `RESULTS:` entry prints. On "name," (12.24 s) `estimate_size.assertion.1` lifts slightly and splits at its dot into two labelled halves, *function* on "function" (13.36 s) and *kind of check* on "kind" (14.16 s). On "status," (15.52 s) the status line turns red; on "description," (17.60 s) the description is underlined.
- **The device: a location read as a grid reference.** On "location:" (20.80 s) the location `src/lib.rs:14:13` is drawn as a map reference and the code panel brightens: on "file," (21.72 s) the panel's tab `src/lib.rs` lights; on "line" (22.36 s) a horizontal band slides down to row 14; on "column." (22.88 s) a vertical hairline slides across to column 13, and where the two cross, crosshairs settle on the `p` of `panic!`.
- s2 (23.84 s): the summary prints. On "one" (27.20 s) `** 1 of 1 failed` lights as a tally; on "lists" (28.40 s) the `Failed Checks:` line and `File: "src/lib.rs", line 14, in estimate_size` print, and the crosshairs reappear on row 14 only, without a column.
- s3 (31.60 s): on "verdict" (32.72 s) `VERIFICATION:- FAILED` sets under the card as the stamp; nothing else moves.

**S2.2: Checks you didn't write**
- The harness has no `assert!` of its own; nobody asked Kani to look for a panic. It always does.
- By default every harness is checked for: any reachable panic, any failing `assert!`, arithmetic overflow, division by zero, indexing out of bounds, and bad pointer reads. Each place where one could happen becomes a check.
- The flip side: had this come back successful, that would be a proof that no `u32` can make `estimate_size` panic.

*Voiceover (recorded, F05, 32.3 s; cues s1 6.88 · s2 24.68):*
> Notice what the harness doesn't have: an assert of its own. We never asked Kani to look for a panic. {s1} It always does. By default, every harness is checked for a whole set of errors: any reachable panic, any failing assert, arithmetic overflow, division by zero, indexing out of bounds, and bad pointer reads. Each place where one of those could happen becomes a check. {s2} And the flip side: if this had come back successful, that would be a proof. No u-thirty-two can make this function panic.

*Animation, slide S2-2 · Checks you didn't write*
- The harness sits top left; under its call line a dashed empty slot the size of one line. On "assert" (2.80 s) the slot's outline brightens: *no `assert!`*. On "panic." (6.08 s) the trail map's red ✗ is the only thing lit.
- s1 (6.88 s): **the device: a hazard key printed on the edge of the map.** On "default," (8.56 s) a narrow key strip unrolls down the right edge, headed *checked by default*. Six hazard symbols print on it one at a time, each with its words: on "panic," (13.04 s) *panic*; on "assert," (14.40 s) *failing `assert!`*; on "overflow," (15.84 s) *overflow*; on "zero," (17.20 s) *division by zero*; on "bounds," (18.72 s) *out of bounds*; on "pointer" (19.84 s) *bad pointer read*.
- On "check." (23.68 s) Kani's survey stake is driven in at the one place on the trail map where a hazard can occur, the `panic!` trail end, and its tag reads `estimate_size.assertion.1`. Every other trail end gets no stake.
- s2 (24.68 s): the stake's flag is two-sided, red on one face and green on the other. On "flip" (24.88 s) it turns over on a CSS 3D hinge to its green face, drawn dashed, labelled *if it had come back successful*; on "proof." (28.68 s) every trail of the map tints green; on "No" (29.44 s) a caption: *no `u32` can make it panic*. The flag turns back to red as the slide ends.

**S2.3: From failure to a test**
- By default Kani reports *that* a check fails, not which input made it fail. Concrete playback, an experimental feature switched on with `-Z concrete-playback`, writes the counterexample into the source file as a unit test:
  ```rust
  fn kani_concrete_playback_check_estimate_size_…() {
      let concrete_vals: Vec<Vec<u8>> = vec![
          // 1023
          vec![255, 3, 0, 0],
      ];
      kani::concrete_playback_run(concrete_vals, check_estimate_size);
  }
  ```
- The input is stored as bytes: 255, 3, 0, 0, which is 1023.
- Run it (`cargo kani playback -Z concrete-playback`) and it fails as an ordinary test: `panicked at src/lib.rs:14:13: Oh no, a failing corner case!`, `test result: FAILED. 2 passed; 1 failed`.

*Voiceover (recorded, F06, 33.9 s; cues s1 14.24 · s2 25.68):*
> By default, Kani tells you that a check fails, not which input made it fail. To get the input, there's concrete playback. It's an experimental feature, so it's switched on with dash Z concrete playback. {s1} Kani writes the counterexample into your source file as a unit test. The input is stored as bytes: two fifty-five, three, zero, zero, which is ten twenty-three. {s2} Run it, and it fails as an ordinary test, with the same panic. Kani hands you the input as a test you can run, debug and keep.

*Animation, slide S2-3 · From failure to a test*
- The search map with its red pin; on "fails," (2.48 s) the pin's flag shows only *FAILED*, its value blanked to `x = ?`.
- On "concrete" (7.12 s) an orange padlock chip slides in, *`-Z concrete-playback` (experimental)*; on "dash" (11.52 s) the command types under it: `cargo kani -Z concrete-playback --concrete-playback=inplace`.
- s1 (14.24 s): a file panel, `src/lib.rs`, scrolls to its end and the generated test types itself in, teal. **The device: bytes weighed into a number.** On "bytes:" (19.76 s) `vec![255, 3, 0, 0]` lifts out into four byte boxes, and each box takes its place value beneath it as it is read: on "two" (20.64 s) `255 × 1`, on "three," (21.84 s) `3 × 256`, on "zero," (22.52 s) `0 × 65,536` and `0 × 16,777,216`. On "which" (23.52 s) the products add, `255 + 768`, and the sum drops out as `1023`; on "twenty-three." (24.40 s) a thread runs from it to the `// 1023` comment in the test and on to the pin's flag, which fills in: `x = 1023`.
- s2 (25.68 s): a terminal under the file panel. On "fails" (26.56 s) `panicked at src/lib.rs:14:13: Oh no, a failing corner case!` and `test result: FAILED. 2 passed; 1 failed` print in red. On "keep." (33.36 s) the test's panel slides down beside the other tests in the file, labelled *yours to keep*.

---

## S3. More than panics (~1.0 min) *[pp. 23–24]*

**S3.1: A null pointer**
- Swap the panic for something worse: `unsafe { return *(0 as *const u32) };`, a read through a null pointer.
- The compiler stops this one itself: `error: dereferencing a null pointer`, ``= note: `#[deny(deref_nullptr)]` on by default``.
- With the lint switched off (`#[allow(deref_nullptr)]`, for the demo only), Kani still finds it: the read happens at `x = 1023`, and that address is null. The failing check is a safety check:
  ```
  Check 2: estimate_size.safety_check.2
           - Status: FAILURE
           - Description: "null pointer dereference occurred"
  ...
   ** 1 of 3 failed
  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F07, 29.4 s; cues s1 7.44 · s2 14.72):*
> Kani finds more than panics. Swap the panic for something worse: an unsafe read through a null pointer. {s1} These days the compiler stops this one itself. Dereferencing a null pointer is a hard error, denied by default. {s2} Switch the lint off, just for the demo, and Kani still finds it. The read happens when x is ten twenty-three, and Kani knows that address is null. The check that fails is a safety check: null pointer dereference occurred.

*Animation, slide S3-1 · A null pointer*
- The trail map, large. On "Swap" (2.40 s) the red ✗ at the panic trail's end is wiped and the trail end's label retypes as `unsafe { return *(0 as *const u32) };`; on "null" (6.08 s) the `0` in it is underlined.
- s1 (7.44 s): **the device: the trail closed, then opened.** On "compiler" (8.16 s) a striped barrier swings down across the trail just before its end, and a compiler panel beside it prints `error: dereferencing a null pointer`; on "default." (13.92 s) the note line ``= note: `#[deny(deref_nullptr)]` on by default`` prints under it.
- s2 (14.72 s): a grey line `#[allow(deref_nullptr)]` slides onto the function, tagged *for the demo only*; on "off," (15.52 s) the barrier lifts. On "ten" (20.88 s) a single walker dot labelled `1023` sets off from the trailhead and follows the forks to the trail end. On "null." (23.84 s) the trail end opens onto a short address ruler whose first cell, `0x0`, is a dark pit; the walker steps onto it and drops.
- On "safety" (26.04 s) the readout prints `Check 2: estimate_size.safety_check.2`, `- Status: FAILURE`, `- Description: "null pointer dereference occurred"`, `** 1 of 3 failed` and `VERIFICATION:- FAILED`.

**S3.2: One the compiler can't see**
- Make that branch `return 1 << x;`. It builds with no warnings.
- Kani: `Check 1: estimate_size.assertion.1`, `- Status: FAILURE`, `- Description: "attempt to shift left with overflow"`; `** 1 of 1 failed`; `VERIFICATION:- FAILED`.
- The only input that reaches the line is 1023, and a `u32` has 32 bits. Shifting by more than the width of the type is an overflow. Rust checks it in debug builds; Kani checks it for every input that can reach it.

*Voiceover (recorded, F08, 29.3 s; cues s1 7.20 · s2 14.24):*
> Here's one the compiler doesn't complain about at all. Make that branch return one, shifted left by x. {s1} It builds, with no warnings. Kani reports a failure: attempt to shift left with overflow. {s2} The only input that reaches this line is ten twenty-three, and a u-thirty-two has thirty-two bits. Shifting by more than the width of the type is an overflow. Rust checks for it in debug builds; Kani checks it for every input that can reach it.

*Animation, slide S3-2 · One the compiler can't see*
- The trail map again, its null-read label gone. On "return" (4.24 s) the trail end retypes as `return 1 << x;`.
- s1 (7.20 s): the compiler panel from S3-1 returns empty; on "warnings." (8.56 s) it prints *0 warnings* in green and slides aside. On "failure:" (10.64 s) the readout prints the `Check 1` entry with `"attempt to shift left with overflow"`, `** 1 of 1 failed`, `VERIFICATION:- FAILED`.
- s2 (14.24 s): on "ten" (16.32 s) the walker `1023` runs the forks to the shift line. **The device: a bit walked off the edge of the map.** On "thirty-two" (19.16 s) a 32-cell register for a `u32` sets in under it, a single `1` in its lowest cell, the register's left edge drawn as the map's border. On "Shifting" (20.52 s) the `1` slides left, cell by cell and then faster; it reaches the border after 31 cells and keeps going off the sheet into blank ground, a counter beside it reading *1023 places*; the register is left all zeros.
- On "debug" (25.40 s) a small tag on the border: *debug builds: panic*; on "every" (27.60 s) a second tag: *Kani: every input that reaches it*.

---

## S4. Assume, call, assert (~1.5 min) *[pp. 24–25]*

**S4.1: Say what you expect**
- The function seems built for a few thousand inputs, so let it say so: the panic branch now returns 4, and the function starts with `assert!(x < 4096);`.
- The old harness, which still hands it every `u32`, fails on the new assert: `Check 1: estimate_size.assertion.1`, `- Status: FAILURE`, `- Description: "assertion failed: x < 4096"`; `** 1 of 1 failed`.
- That's not interesting: of course a caller who breaks the precondition gets a failure. The harness has to call the function the way it's meant to be called.

*Voiceover (recorded, F09, 28.3 s; cues s1 13.16 · s2 17.44 · s3 19.84):*
> This function seems built for a few thousand inputs, so let it say so. The panic branch now returns four, and the function starts with an assert: x is less than four thousand and ninety-six. {s1} Now run the old harness, which still hands it every u-thirty-two. {s2} It fails, on the new assert. {s3} That's not interesting. Of course a caller who breaks the function's precondition gets a failure. The harness has to call the function the way it's meant to be called.

*Animation, slide S4-1 · Say what you expect*
- The trail map; on "four," (6.72 s) the panic trail's end retypes as `return 4`, its red ✗ replaced by a plain end. On "assert:" (8.80 s) `assert!(x < 4096);` types in at the top of the code panel, blue.
- **The device: the function draws its own boundary on the map.** On "ninety-six." (11.80 s) a blue dashed boundary line is drawn on the search map at 4096, round a sliver at its left end, labelled from the code panel's new line: *what this function expects*.
- s1 (13.16 s): the old harness, teal, unchanged. On "every" (15.68 s) the lilac wash fills the whole strip, flooding straight across the blue line to the far end.
- s2 (17.44 s): on "fails," (17.60 s) a red pin is pushed in far outside the boundary, and the readout prints `"assertion failed: x < 4096"` and `** 1 of 1 failed`.
- s3 (19.84 s): on "interesting." (20.32 s) the red pin greys to an outline; on "precondition" (23.20 s) the blue boundary's label changes to *precondition*; on "meant" (27.28 s) a teal arrow runs from the harness to inside the boundary only.

**S4.2: Narrow the cloud**
- A harness that calls it properly:
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  fn verify_success() {
      let x: u32 = kani::any();
      kani::assume(x < 4096);
      let y = estimate_size(x);
      assert!(y < 10);
  }
  ```
- `kani::assume` doesn't check anything: it tells Kani to consider only inputs where it holds, so `x` runs from 0 to 4095. Then call the function and assert what should come out.
- Two checks, both successful: `Check 1: estimate_size.assertion.1` `SUCCESS` `"assertion failed: x < 4096"`; `Check 2: verify_success.assertion.1` `SUCCESS` `"assertion failed: y < 10"`; `** 0 of 2 failed`; `VERIFICATION:- SUCCESSFUL`. The description is always the assertion's text, even when the check succeeds.

*Voiceover (recorded, F10, 32.4 s; cues s1 2.56 · s2 15.00 · s3 20.16 · s4 24.08):*
> Here's a harness that calls it properly. {s1} kani assume narrows the cloud. It doesn't check anything. It tells Kani: only consider inputs where this holds. Now x runs from zero to four thousand and ninety-five. {s2} Then call the function, and assert what should come out: y is less than ten. {s3} Two checks, both successful, and the harness verifies. {s4} One thing that trips people up. The description is always the assertion's text, assertion failed, even when the check succeeds.

*Animation, slide S4-2 · Narrow the cloud*
- The harness types in down to `let x: u32 = kani::any();`; the search map below is fully lilac, the blue boundary of S4-1 still drawn.
- s1 (2.56 s): on "assume" (3.12 s) the gold line `kani::assume(x < 4096);` types in. **The device: a cordon.** On "narrows" (3.44 s) gold posts drop along the blue boundary and gold tape strings between them, roping off 0 … 4095. On "check" (5.48 s) a caption on the tape: *checks nothing*. On "only" (7.84 s) the lilac outside the tape fades to grey hatching, *not considered*: nothing is turned back, it is simply not searched. On "zero" (12.16 s) and "ninety-five." (13.64 s) the tape's two ends are labelled `0` and `4095`.
- s2 (15.00 s): on "call" (15.20 s) `let y = estimate_size(x);` types in, blue; the trail map's six ends glow: 1, 3, 4, 5, 7, 9. On "assert" (16.32 s) `assert!(y < 10);` types in, teal, and on "ten." (19.36 s) a level line at 10 is drawn across the trail ends, all of them under it.
- s3 (20.16 s): the readout prints the two green entries one under the other and `** 0 of 2 failed`; on "verifies." (22.80 s) `VERIFICATION:- SUCCESSFUL`.
- s4 (24.08 s): on "description" (26.16 s) the words `assertion failed:` in both green entries take a thin amber underline; on "succeeds." (31.48 s) a small grey note: *the description is the assertion's text, whatever the status*.

**S4.3: The pattern**
- The shape of most harnesses: set up the inputs and assume what callers promise; call the code; assert what should come out.
- It's the shape of a good property test too; the difference is that the inputs are every value, not a sample.
- One caution: every `assume` removes inputs from the proof. Keep only the ones callers really promise, or you prove something about inputs that never got checked.

*Voiceover (recorded, F11, 28.2 s; cues s1 1.92 · s2 6.72 · s3 8.40 · s4 10.80 · s5 17.92):*
> That's the shape of most harnesses. {s1} First, set up the inputs, and assume what callers promise. {s2} Then call the code. {s3} Then assert what should come out. {s4} It's the shape of a good property test, too. The difference is that the inputs are every value, not a sample. {s5} One caution. Every assume removes inputs from the proof. Keep only the ones callers really promise, or you'll prove something about inputs that never got checked.

*Animation, slide S4-3 · The pattern*
- **The device: the harness pulled apart into three map overlays.** The `verify_success` harness lifts off the screen in CSS 3D and separates into three transparent acetate sheets, stacked with a little space between, each carrying its own lines.
- s1 (1.92 s): the top sheet, gold: `let x = kani::any();` and `kani::assume(x < 4096);`, with the cordoned map printed faintly on it; on "assume" (4.72 s) its label *assume what callers promise*.
- s2 (6.72 s): on "call" (7.12 s) the middle sheet lights, blue: `let y = estimate_size(x);`, *call the code*. s3 (8.40 s): on "assert" (8.88 s) the bottom sheet lights, teal: `assert!(y < 10);`, *assert what should come out*. The three settle back into one stack.
- s4 (10.80 s): on "property" (11.84 s) a second stack of three sheets slides in beside it, a property test with the same three layers. On "every" (15.28 s) the harness's input sheet shows its map fully lilac inside the cordon; on "sample." (16.64 s) the property test's input sheet shows only scattered white dots.
- s5 (17.92 s): on "removes" (20.40 s) the gold sheet's cordon pulls in further and the land it gives up greys, labelled *never checked*; on "promise," (24.40 s) a caption: *keep only what callers really promise*; on "checked." (27.60 s) a grey "?" sits on the given-up land.

---

## S5. Out of bounds (~2.1 min) *[pp. 26–28]*

**S5.1: The wrap that overshoots**
- `get_wrapped` means to wrap a too-large index back into range with `%`, but adds 1:
  ```rust
  /// Wrap "too-large" indexes back into a valid range for the array
  fn get_wrapped(i: usize, a: &[u32]) -> u32 {
      if a.len() == 0 {
          return 0;
      }
      return a[i % a.len() + 1];
  }
  ```
- The remainder runs from 0 to `len − 1`, so adding one can land one past the end.
- Safe Rust checks every index at run time, so a property test trips over it at once: `test bounds_check::tests::doesnt_crash ... FAILED`, `index out of bounds: the len is 1 but the index is 1`.

*Voiceover (recorded, F12, 29.0 s; cues s1 12.08 · s2 19.04):*
> Next, an index that goes out of bounds. This function is meant to wrap a too-large index back into range: take the index modulo the length. But there's a plus one. {s1} The remainder runs from zero to the length minus one, so adding one can land one past the end. {s2} Safe Rust checks every index at run time, so a property test trips over this at once: index out of bounds, the len is one but the index is one.

*Animation, slide S5-1 · The wrap that overshoots*
- `get_wrapped` in blue on the left; on the right a five-box array `a[0] … a[4]`.
- **The device: a long index folded like a map to fit the array.** On "index" (8.08 s) an index `i = 13` is drawn as a strip of fourteen boxes running off to the right; on "modulo" (8.64 s) it folds back on itself in panels five boxes wide, like a road map folded to pocket size, until the whole strip lies over the array; its last box ends over `a[3]` (`13 % 5 = 3`, *for example*). On "plus" (10.96 s) the `+ 1` in the code glows.
- s1 (12.08 s): on "zero" (13.36 s) a bracket under the array: *remainder: 0 … len − 1*. On "adding" (15.92 s) the strip is refolded for `i = 14`, ending over `a[4]`, and a marker hops `+ 1` from it to a dashed sixth box beyond the array's end; on "end." (18.08 s) the dashed box turns red.
- s2 (19.04 s): on "checks" (19.76 s) a short guard rail is drawn across the array's end, between `a[4]` and the dashed box. On "index" (24.96 s) a test panel prints `test bounds_check::tests::doesnt_crash ... FAILED` and `index out of bounds: the len is 1 but the index is 1`; on "one" (27.04 s) a one-box array shows the marker at index 1, stopped by the rail.

**S5.2: Remove the guard rail**
- Read through a raw pointer instead, in an `unsafe` block: `return unsafe { *a.as_ptr().add(i % a.len() + 1) };`. The bug is the same.
- The read still lands one past the end, on memory that belongs to something else. But now the property test passes: `test bounds_check::tests::doesnt_crash ... ok`.
- Reading past the end doesn't have to crash. That is what makes undefined behaviour hard to find: the program carries on, with a wrong value or worse.

*Voiceover (recorded, F13, 25.0 s; cues s1 7.28 · s2 12.32 · s3 17.76):*
> Now take away the guard rail. Read through a raw pointer instead, in an unsafe block. The bug is the same. {s1} The read still lands one past the end, on memory that belongs to something else. {s2} But now the property test passes. Reading past the end doesn't have to crash. {s3} That's what makes undefined behaviour so hard to find: the program carries on, with a wrong value or worse.

*Animation, slide S5-2 · Remove the guard rail*
- The array of S5-1 with its guard rail. On "guard" (0.96 s) the rail brightens. On "raw" (2.64 s) the code's last line morphs into `return unsafe { *a.as_ptr().add(i % a.len() + 1) };`, with a small `unsafe` tag; on "unsafe" (4.40 s) the rail dissolves.
- s1 (7.28 s): on "lands" (8.08 s) the marker hops past the end; beyond the array the ground is a hatched grey patch, and on "memory" (10.08 s) it is labelled *someone else's memory*. The marker lands on it.
- s2 (12.32 s): on "passes." (13.92 s) the test panel reprints `test bounds_check::tests::doesnt_crash ... ok` in green.
- **`chromatic-aberration`, the video's only one.** s3 (17.76 s): on "undefined" (18.40 s) the value the marker picked up from the hatched patch is carried back into the code as a small token, and as it travels it splits into red, green and blue fringes that no longer line up: a value nobody wrote, shown as `?` (*illustration*). On "carries" (21.76 s) the program's next lines run on in the code panel with the fringed token passed along; the fringes ease back together by "worse." (24.24 s), leaving the token still a `?`.

**S5.3: Kani on the unsafe version**
- The harness picks a size, assumes it's below 4096, picks any index, builds a vector of that size, and calls the function:
  ```rust
  #[kani::proof]
  fn bound_check() {
      let size: usize = kani::any();
      kani::assume(size < 4096);
      let index: usize = kani::any();
      let array: Vec<u32> = vec![0; size];
      get_wrapped(index, &array);
  }
  ```
- Kani reports it:
  ```
  Check 256: bounds_check::get_wrapped.pointer_dereference.5
           - Status: FAILURE
           - Description: "dereference failure: pointer outside object bounds"
  ...
   ** 1 of 355 failed (7 unreachable)
  VERIFICATION:- FAILED
  ```
- One counterexample: `size = 27`, `index = 6809442636584189951`; `6809442636584189951 % 27 = 26`, plus one is 27: one past the end.
- Why 355 checks: most are inside `Vec`, because Kani checks the library code the harness runs too. Seven are unreachable: code this harness can never get to.

*Voiceover (recorded, F14, 47.0 s; cues s1 12.48 · s2 22.16 · s3 34.96):*
> Now Kani, on the unsafe version. The harness picks a size, assumes it's below four thousand and ninety-six, picks any index, builds a vector of that size, and calls the function. {s1} Kani reports it: dereference failure, pointer outside object bounds. Kani checks every pointer read, whether or not anything would crash. {s2} Here's one counterexample: a vector of twenty-seven elements, and a huge index. The index modulo twenty-seven is twenty-six, and plus one is twenty-seven: one past the end. {s3} And why three hundred and fifty-five checks? Most of them are inside Vec. Kani checks the library code your harness runs, too. Seven are unreachable: code this harness can never get to.

*Animation, slide S5-3 · Kani on the unsafe version*
- The harness types in, one line per phrase: on "size," (4.24 s) the `size` line, lilac; on "assumes" (4.84 s) the gold `kani::assume(size < 4096);`; on "index," (8.48 s) the `index` line; on "vector" (9.60 s) the `vec![0; size]` line; on "calls" (11.12 s) the call. As the two `kani::any()` lines arrive, the search map becomes two-dimensional: a lilac sheet with `size` across (gold-corded at 4096) and `index` up (`0 … 18,446,744,073,709,551,615`).
- s1 (12.48 s): the sheet flows into the CBMC machine; on "dereference" (14.00 s) the readout prints the `Check 256` entry and `** 1 of 355 failed (7 unreachable)`, `VERIFICATION:- FAILED`. On "every" (18.64 s) a caption: *every pointer read is a check, crash or not*.
- s2 (22.16 s): on "twenty-seven" (24.72 s) a red pin goes into the sheet in the column `size = 27`; on "huge" (26.24 s) its flag gains `index = 6809442636584189951`. The sum works itself out under the flag: on "modulo" (28.40 s) `6809442636584189951 % 27 = 26`; on "plus" (31.20 s) `+ 1 = 27`; on "end." (34.00 s) a 27-box row draws under it with the marker on a dashed 28th box past its end.
- **The device: a territory map of where the checks live.** s3 (34.96 s): on "fifty-five" (36.16 s) 355 small check dots scatter over a fresh sheet; on "Vec." (38.96 s) the sheet is divided into territories with border lines and the dots settle in them: a large territory labelled `Vec` (allocation, `vec!`) takes most of them, a small one labelled `get_wrapped` a handful. On "library" (40.64 s) the `Vec` territory's label adds *library code, checked too*. On "Seven" (43.20 s) seven dots in a fenced pocket of the `Vec` territory turn amber with "?"; on "never" (46.00 s) the pocket is labelled *unreachable*.

**S5.4: Fix it, and both verify**
- Side by side, Kani finds the bug in both versions, in each version's own words: safe, `index out of bounds: the length is less than or equal to the given index` (`** 1 of 351 failed (7 unreachable)`); unsafe, `dereference failure: pointer outside object bounds` (`** 1 of 355 failed (7 unreachable)`).
- Delete the `+ 1`, and both verify: safe `a[i % a.len()]`, `** 0 of 350 failed (7 unreachable)`; unsafe `*a.as_ptr().add(i % a.len())`, `** 0 of 354 failed (7 unreachable)`; both `VERIFICATION:- SUCCESSFUL`.
- That is a proof: no vector up to 4095 elements, and no index at all, makes either version go wrong.

*Voiceover (recorded, F15, 26.0 s; cues s1 2.56 · s2 15.20 · s3 18.24):*
> Put the two versions side by side. {s1} Kani finds the bug in both: in the safe one, an index out of bounds; in the unsafe one, a pointer outside its object. The same bug, reported in the words of each version. {s2} Delete the plus one, and both verify. {s3} That's a proof: no vector up to four thousand and ninety-five elements, and no index at all, makes either version go wrong.

*Animation, slide S5-4 · Fix it, and both verify* (callback: S5-3's size × index sheet)
- On "side." (1.60 s) two code panels stand side by side: *safe*, `return a[i % a.len() + 1];`, and *unsafe*, `return unsafe { *a.as_ptr().add(i % a.len() + 1) };`, each over a small copy of S5-3's size × index sheet with a red pin in it.
- s1 (2.56 s): on "safe" (4.96 s) the left pin's flag prints `index out of bounds: the length is less than or equal to the given index`; on "unsafe" (8.16 s) the right pin's flag prints `dereference failure: pointer outside object bounds`. **The device: one find, two descriptions.** On "same" (11.68 s) the two pins are joined by a single red thread that runs through the `+ 1` in each panel: one find, reported in two vocabularies.
- s2 (15.20 s): on "Delete" (15.20 s) both `+ 1` tokens lift out of their lines together, still threaded, and the thread pulls them away off the bottom of the screen; both pins come out with them. On "verify." (17.12 s) the two readouts print `** 0 of 350 failed (7 unreachable)` and `** 0 of 354 failed (7 unreachable)`, both `VERIFICATION:- SUCCESSFUL`.
- s3 (18.24 s): on "proof:" (18.72 s) both sheets turn green inside the cord; on "ninety-five" (21.44 s) the size axis is labelled *every size up to 4095*; on "index" (23.04 s) the index axis is labelled *every `usize`*.

---

## S6. Overflow and arithmetic (~2.3 min) *[pp. 28–30]*

**S6.1: Division by zero**
- Fix the bounds bug carelessly, dropping the empty-slice check along with the `+ 1`: `return a[i % a.len()];` alone.
- Now the remainder divides by the length, and the length can be zero. Kani reports an arithmetic error, not a bounds error:
  ```
   ** 1 of 350 failed (7 unreachable)
  Failed Checks: attempt to calculate the remainder with a divisor of zero
  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F16, 19.4 s; cues s1 7.44 · s2 12.08):*
> A quick one. Say you fix the bounds bug carelessly, and drop the check for an empty slice along with the plus one. {s1} Now the remainder divides by the length, and the length can be zero. {s2} Kani reports it as an arithmetic error, not a bounds error: attempt to calculate the remainder with a divisor of zero.

*Animation, slide S6-1 · Division by zero*
- `get_wrapped` with its guard. On "carelessly," (2.80 s) the lines `if a.len() == 0 { return 0; }` fade out; on "plus" (6.16 s) the `+ 1` goes too, leaving `return a[i % a.len()];`.
- s1 (7.44 s): on "remainder" (8.04 s) the `%` glows. **The device: a sheet divided into `len` columns until there are none.** On "length," (9.28 s) a map sheet beside the code is ruled into three columns (`len = 3`), then two, then one; on "zero." (11.04 s) the last ruling disappears and the sheet has no columns at all; the `%` sign's divider line snaps red.
- s2 (12.08 s): on "arithmetic" (13.28 s) the readout prints `** 1 of 350 failed (7 unreachable)`; on "attempt" (16.00 s) `Failed Checks: attempt to calculate the remainder with a divisor of zero` and `VERIFICATION:- FAILED`.

**S6.2: Adding two numbers**
- `simple_addition(a, b)` returns `a + b` on `u32`. Kani finds two values whose sum runs off the end:
  ```
   ** 1 of 1 failed
  Failed Checks: attempt to add with overflow
   File: "src/overflow.rs", line 7, in overflow::simple_addition
  VERIFICATION:- FAILED
  ```
- A debug build panics here; a release build wraps round silently, unless overflow checks are turned back on.
- If wrapping is meant, say so: `a.wrapping_add(b)`. Then Kani reports `** 0 of 0 failed`, `VERIFICATION:- SUCCESSFUL`: the `+` was the only thing that could go wrong, so nothing is left to check.

*Voiceover (recorded, F17, 31.3 s; cues s1 5.20 · s2 18.16):*
> Integer overflow next. This function adds two u-thirty-twos. {s1} Kani finds two values whose sum runs off the end: attempt to add with overflow. A debug build panics here. A release build wraps round silently, unless you turn overflow checks back on. {s2} If wrapping is what you meant, say so, with wrapping add. Then Kani reports zero of zero failed. That's not a typo: the plus was the only thing that could go wrong, so there's nothing left to check.

*Animation, slide S6-2 · Adding two numbers*
- On "adds" (2.88 s) `fn simple_addition(a: u32, b: u32) -> u32 { return a + b; }` sets in, blue, with its two-line harness, teal and lilac.
- s1 (5.20 s): a `u32` ruler, `0 … 4,294,967,295`, across the screen. On "two" (5.92 s) two lilac rods, `a` and `b`, lay themselves end to end along it from 0; on "end:" (8.00 s) `b`'s tip runs past the ruler's right end into blank ground. On "attempt" (8.92 s) the readout prints `** 1 of 1 failed`, `Failed Checks: attempt to add with overflow` and its `File:` line. On "debug" (11.12 s) a tag at the ruler's end: *debug: panics*; on "release" (13.28 s) a second: *release: wraps silently*; on "unless" (15.60 s) a third, small: *unless overflow checks are on*.
- s2 (18.16 s): on "wrapping" (20.88 s) the code line becomes `return a.wrapping_add(b);`, and the part of `b` that ran off the end reappears at the ruler's left end, joined to it by a dashed arc.
- **The device: an empty check sheet.** On "zero" (23.68 s) the readout prints `** 0 of 0 failed` and `VERIFICATION:- SUCCESSFUL`, and beside it a ruled check sheet with no rows filled. On "typo:" (26.44 s) the sheet's header reads *checks: 0*; on "plus" (27.56 s) a ghost of the old `+` drifts onto the sheet's first row, labelled *the only check there was*, and fades.

**S6.3: Pause: the midpoint**
- The classic midpoint, as found in many binary searches and quicksorts: `(low + high) / 2`. `low + high` can overflow: `Check 1: overflow_quicksort::find_midpoint.assertion.1` `FAILURE` `"attempt to add with overflow"`; `** 1 of 3 failed`. That bug sat in real binary searches for years.
- The usual fix, with the harness unchanged (both values from `kani::any()`):
  ```rust
  fn find_midpoint(low: u32, high: u32) -> u32 {
      return low + (high - low) / 2;
  }
  ```
  *No more `low + high`. Does Kani accept it now?*
- Answer: no. `** 1 of 4 failed`, `Failed Checks: attempt to subtract with overflow`. Nothing stops a caller passing `high` smaller than `low`, and then `high - low` goes below zero in a type that can't.

*Voiceover (recorded, F18, 43.2 s; cues s1 6.56 · s2 13.92 · s3 31.56 · s4 31.56; pause 4.0 s at 27.56):*
> Here's a classic: the midpoint of two numbers, as found in many binary searches and quicksorts. {s1} Low plus high can overflow, and Kani says so. That bug sat in real binary searches for years. {s2} The usual fix: low, plus half the distance from low to high. There's no more low plus high, and the harness is unchanged: both values come from kani any. So, does Kani accept it now? {s3} <gap 4> {s4} No. Attempt to subtract with overflow. Nothing stops a caller passing high smaller than low, and then high minus low goes below zero, in a type that can't.

*Animation, slide S6-3 · Pause: the midpoint*
- On "midpoint" (1.60 s) `find_midpoint` with `(low + high) / 2` sets in, and under it a `u32` ruler with two flags, `low` and `high`, and a third flag halfway between them. On "binary" (4.24 s) a small inset row of sorted cells shows one halving step of a binary search (*illustration*).
- s1 (6.56 s): on "Low" (6.56 s) a lilac rod the length of `low` and a second the length of `high` lay end to end from 0; on "overflow," (7.84 s) the second runs off the ruler's end. On "says" (9.36 s) the readout prints the `Check 1` entry, `"attempt to add with overflow"`, `** 1 of 3 failed`. On "years." (12.88 s) a gold tag: *a bug that sat in binary searches for years*.
- s2 (13.92 s): **the device: the distance measured with a surveyor's chain.** On "fix:" (14.40 s) the body changes to `return low + (high - low) / 2;`; on "distance" (16.64 s) a chain is laid from the `low` flag to the `high` flag, link by link, and its middle link lights: the midpoint, reached from `low`. On "unchanged:" (21.56 s) the harness's two `kani::any()` lines glow lilac. On "accept" (26.32 s) the question sets on the left: *No more `low + high`. Does Kani accept it now?*
- **Pause** (27.56 s to 31.56 s): the countdown ring runs for 4 s, top right. Nothing else moves.
- s3 (31.56 s): on "No." (31.56 s) the readout prints `** 1 of 4 failed`; on "subtract" (33.00 s) `Failed Checks: attempt to subtract with overflow` and `VERIFICATION:- FAILED`. On "high" (37.12 s) the `high` flag slides left past `low`; on "minus" (39.60 s) the chain is laid again from `low` toward `high`, now backwards, and on "zero," (41.08 s) it runs past the ruler's `0` off the left end, its last links red; a red pin pair is pushed into the map, `high < low`.

**S6.4: Assume, then prove it right**
- Assume `a <= b`, and assert more than "no overflow": the result equals the midpoint worked out in 64 bits, where the sum can't overflow:
  ```rust
  kani::assume(a <= b);
  let result = find_midpoint(a, b);
  assert!(result as u64 == (a as u64 + b as u64) / 2);
  ```
  `** 0 of 8 failed`, `VERIFICATION:- SUCCESSFUL`: the answer is right for every valid pair.
- But that `assume` is a new way to call the function wrong: every caller now has to promise that `low` is at most `high`.
- Or compute in 64 bits in the first place, `((low as u64 + high as u64) / 2) as u32`: the `assume` goes, the same assertion verifies, `** 0 of 7 failed`. Two different ways to compute the same thing, proved equal: often the most practical meaning of correct.

*Voiceover (recorded, F19, 41.9 s; cues s1 1.76 · s2 19.04 · s3 27.12 · s4 35.60):*
> Here's one way through. {s1} Assume a is at most b, and then assert more than no overflow: the result equals the midpoint worked out in sixty-four bits, where the sum can't overflow. Zero of eight failed. Kani has proved the answer right, for every valid pair. {s2} But that assume is a new way to call the function wrong. Every caller now has to promise that low is at most high. {s3} Or compute in sixty-four bits in the first place. The assume goes, and the same assertion verifies: zero of seven failed. {s4} Two different ways to compute the same thing, proved equal: that's often the most practical meaning of correct.

*Animation, slide S6-4 · Assume, then prove it right*
- s1 (1.76 s): on "Assume" (1.76 s) the gold line `kani::assume(a <= b);` types into the harness; on "most" (3.12 s) a gold tether ties the `low` flag so it can't pass the `high` flag. On "assert" (4.72 s) the two teal lines type in, `let result = find_midpoint(a, b);` and `assert!(result as u64 == (a as u64 + b as u64) / 2);`.
- **The device: triangulation.** On "sixty-four" (9.80 s) two survey stations stand at the edges of the ruler: station A, `low + (high - low) / 2` in `u32`, and station B, `(a as u64 + b as u64) / 2` on a wider 64-bit ruler drawn under the first. Each casts a sight line toward the midpoint; on "overflow." (12.08 s) the two lines meet at one point. On "Zero" (13.28 s) the readout prints `** 0 of 8 failed` and `VERIFICATION:- SUCCESSFUL`; on "every" (17.44 s) a caption: *for every valid pair*.
- s2 (19.04 s): on "assume" (19.44 s) a small warning flag plants itself on the gold `assume` line: *a new way to call it wrong*. On "promise" (24.24 s) a grey caller box beside the function, `find_midpoint(9, 4)` (*for example*), is pushed outside the tether, labelled *outside the proof*.
- s3 (27.12 s): on "compute" (27.28 s) station A's body becomes `((low as u64 + high as u64) / 2) as u32`; on "goes," (30.68 s) the `assume` line and the tether fade away. On "zero" (33.52 s) the readout prints `** 0 of 7 failed`, `VERIFICATION:- SUCCESSFUL`.
- s4 (35.60 s): on "Two" (35.60 s) the two sight lines redraw from A and B and meet again; on "equal:" (38.40 s) a survey marker with an `=` on its cap is driven in at the meeting point. On "correct." (41.20 s) a caption under it: *two computations, proved equal*.

---

## S7. Loops and unwinding (~3.2 min) *[pp. 31–33]*

**S7.1: The off-by-one**
- `initialize_prefix` zeroes the first `length` bytes of a buffer, and ignores calls where the length is too big:
  ```rust
  fn initialize_prefix(length: usize, buffer: &mut [u8]) {
      // Let's just ignore invalid calls
      if length > buffer.len() {
          return;
      }

      for i in 0..=length {
          buffer[i] = 0;
      }
  }
  ```
- With a length of 10 and a buffer of 10, it writes 0, 1, 2, … 9, and then once more: the range includes `length` itself, so an eleventh pass writes one past the end. The bug only shows on the very last pass, with the very largest length.

*Voiceover (recorded, F20, 26.1 s; cues s1 7.92 · s2 14.36):*
> Now loops. This function zeroes the first length bytes of a buffer, and ignores calls where the length is too big. {s1} With a length of ten and a buffer of ten, it writes zero, one, two, all the way to nine. {s2} And then once more. The range includes length itself, so an eleventh pass writes one past the end. The bug only shows on the very last pass, with the very largest length.

*Animation, slide S7-1 · The off-by-one*
- On "zeroes" (2.64 s) `initialize_prefix` sets in, blue, and beside it a buffer of ten boxes, each holding `1`. On "ignores" (5.12 s) the guard `if length > buffer.len() { return; }` highlights.
- **The device: footprints along a transect.** s1 (7.92 s): on "ten" (8.56 s) a tag `length = 10` clips to the buffer. A line of footprints walks along the row, one step per pass, each step leaving a `0` in the box it lands in: on "zero," (11.20 s) box 0, on "one," (11.84 s) box 1, on "two," (12.32 s) box 2, then quicker steps to box 9 by "nine." (13.72 s).
- s2 (14.36 s): on "once" (14.80 s) an eleventh footprint lands past the end of the row, on bare ground, and splashes red. On "includes" (16.60 s) the `=` in `0..=length` takes a gold underline. On "eleventh" (18.56 s) the footprints are numbered, *1 … 11*; on "last" (23.20 s) a caption: *only the last pass, with the largest length*.

**S7.2: A loop Kani can't finish**
- A harness for it fixes a limit of 10, fills a buffer of that size with ones, picks any length up to the limit, and calls the function. No loop bound yet:
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  fn check_initialize_prefix() {
      const LIMIT: usize = 10;
      let mut buffer: [u8; LIMIT] = [1; LIMIT];

      let length = kani::any();
      kani::assume(length <= LIMIT);

      initialize_prefix(length, &mut buffer);
  }
  ```
- Kani doesn't run the loop: it copies the loop's body out, once per pass, and only then asks the solver. Here it can't tell when to stop copying, because the length is symbolic: `Unwinding loop …initialize_prefix.0 iteration …`, and counting.
- After four minutes there's still no verdict.

*Voiceover (recorded, F21, 31.0 s; cues s1 10.96 · s2 27.28):*
> Here's a harness for it. It fixes a limit of ten, fills a buffer of that size with ones, picks any length up to the limit, and calls the function. There's no loop bound yet. {s1} Kani doesn't run the loop. It copies the loop's body out, once per pass, and only then asks the solver. Here it can't tell when to stop copying: the length is symbolic, so the copies just keep coming. Iteration five thousand, and counting. {s2} After four minutes there's still no verdict, and no sign of one.

*Animation, slide S7-2 · A loop Kani can't finish*
- The harness types in, teal: on "limit" (2.36 s) `const LIMIT: usize = 10;`; on "buffer" (3.84 s) the buffer line; on "length" (6.44 s) `let length = kani::any();` and the gold `kani::assume(length <= LIMIT);`; on "calls" (7.76 s) the call. On "bound" (10.00 s) a dashed empty slot above `#[kani::proof]`, where a bound would go.
- s1 (10.96 s): the CBMC machine. On "run" (11.80 s) a play symbol over the loop is struck through. **The device: map sheets laid edge to edge.** On "copies" (12.96 s) the loop's body (`buffer[i] = 0;`) is copied out of the machine onto a map sheet, laid on the ground to its right; on "once" (14.56 s) a second sheet is laid against the first's edge, then a third. On "solver." (17.12 s) the machine's SAT box stays dim, with a small tag: *waiting*.
- On "symbolic," (21.32 s) the sheets come faster, edge to edge, and the camera starts to pan right along them, never reaching the last; a terminal strip at the bottom scrolls `Unwinding loop …initialize_prefix.0 iteration …` lines. On "Iteration" (24.08 s) a sheet counter beside them passes `5,000` and keeps counting (*illustration*).
- s2 (27.28 s): on "four" (27.60 s) a time chip under the machine reads *four minutes*; on "verdict," (29.04 s) the readout's stamp slot stays an empty dashed outline.

**S7.3: The unwind bound**
- `#[kani::unwind(1)]` gives the loop a bound, deliberately too low. Kani copies the body once and cuts the loop there; at the cut it adds one more check, the unwinding assertion: no path needs another pass.
- It fails; the bound is too low, and Kani says so:
  ```
  Check 52: initialize_prefix.unwind.0
           - Status: FAILURE
           - Description: "unwinding assertion loop 0"
           - Location: src/lib.rs:11:5 in function initialize_prefix
  ...
   ** 1 of 52 failed (51 undetermined)
  VERIFICATION:- FAILED
  ```
- The other 51 checks come back `UNDETERMINED`: not passed, not failed, just not checked.

*Voiceover (recorded, F22, 31.4 s; cues s1 7.52 · s2 17.68 · s3 25.12):*
> So Kani needs a bound, and the kani unwind attribute gives one: here, deliberately too low. {s1} Kani copies the body once, and cuts the loop there. At the cut, it adds one more check, the unwinding assertion: no path needs another pass. {s2} It fails. The bound is too low, and Kani tells you so. It doesn't pretend that one copy was the whole loop. {s3} Fifty-one other checks come back undetermined: not passed, not failed, just not checked.

*Animation, slide S7-3 · The unwind bound* (callback: S7-2's map sheets)
- On "unwind" (2.72 s) the dashed slot fills with the gold line `#[kani::unwind(1)]`; on "low." (6.56 s) a small gold tag: *deliberately too low*.
- s1 (7.52 s): on "once," (8.80 s) a single map sheet is laid, and no second. On "cuts" (9.52 s) a gold line is drawn down the sheet's far edge: the search stops here. **The device: a cairn at the edge of the search.** On "cut," (11.52 s) a small cairn of stones builds itself on the gold line; on "assertion:" (14.52 s) its label sets: *unwinding assertion: no path needs another pass*.
- s2 (17.68 s): on "fails." (17.92 s) a path drawn across the sheet runs straight on past the cairn, off the sheet; the cairn turns red, and the readout prints the `Check 52` entry with `"unwinding assertion loop 0"`. On "pretend" (22.40 s) a caption: *one copy is not the whole loop*.
- s3 (25.12 s): on "Fifty-one" (25.12 s) the sheet's grid cells turn amber with "?", 51 of them, in a quick ripple, and the summary prints `** 1 of 52 failed (51 undetermined)`. A three-symbol key builds under it: on "passed," (28.40 s) a struck ✓, on "failed," (29.36 s) a struck ✗, on "checked." (30.80 s) the amber "?", *not checked*.

**S7.4: Raise it**
- `--unwind` on the command line overrides the attribute for one harness: `cargo kani --harness check_initialize_prefix --unwind 11`.
- At 10 it's still `unwinding assertion loop 0`. At 11 the unwinding check passes and a different failure appears:
  ```
   ** 1 of 52 failed
  Failed Checks: index out of bounds: the length is less than or equal to the given index
   File: "src/lib.rs", line 12, in initialize_prefix
  ```
- Ten isn't enough because the buggy loop starts an eleventh pass. Eleven is, and now the real bug shows.

*Voiceover (recorded, F23, 26.8 s; cues s1 8.00 · s2 11.20):*
> So raise it. The unwind flag on the command line overrides the attribute for one harness, which is handy while you experiment. {s1} At ten, it's still the unwinding assertion. {s2} At eleven, the unwinding check passes, and a different failure appears: index out of bounds, on line twelve. Ten isn't enough, because the buggy loop starts an eleventh pass. Eleven is, and now we can see the real bug.

*Animation, slide S7-4 · Raise it* (callback: S7-2's map sheets and S7-3's cairn)
- **The device: an amendment slip pasted over the order.** On "flag" (1.92 s) a terminal types `cargo kani --harness check_initialize_prefix --unwind 10`. On "overrides" (3.44 s) a small paper slip printed `10` tears off the command line and flies up to the harness, where it is pasted over the `1` in `#[kani::unwind(1)]`; the attribute under it dims but stays readable.
- s1 (8.00 s): on "ten," (8.24 s) ten sheets lie edge to edge, shown small, with the cairn at the tenth sheet's edge; on "unwinding" (9.60 s) the path runs past the cairn and it turns red: `unwinding assertion loop 0`.
- s2 (11.20 s): on "eleven," (11.36 s) a fresh slip printed `11` is pasted over the first, and an eleventh sheet is laid; the cairn moves to its edge. On "passes," (13.20 s) the cairn turns green: no path crosses it. On "different" (14.24 s) a red pin is pushed into the eleventh sheet, and the readout prints `** 1 of 52 failed`, the `index out of bounds` line and `File: "src/lib.rs", line 12`; on "twelve." (18.00 s) line 12 of the code, `buffer[i] = 0;`, takes a red underline.
- On "eleventh" (21.92 s) the eleventh sheet is labelled *pass 11 (`i = 10`)*; on "real" (25.92 s) the pin's flag reads *the real bug*.

**S7.5: Pause: how high to unwind**
- Fix the bug: `for i in 0..length`, so the loop runs at most 10 times, and the harness says `#[kani::unwind(10)]`.
- *The loop now runs at most 10 times. With unwind(10), what does Kani report?*
- Answer: the unwinding assertion fails again, `** 1 of 37 failed (36 undetermined)`. With 11: `** 0 of 37 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. The bound counts loop tests, not passes: ten passes need an eleventh test, the one that finds the loop is over. So the unwind bound is one more than the most passes the loop can make.

*Voiceover (recorded, F24, 41.4 s; cues s1 19.30 · s2 19.30 · s3 26.18 · s4 28.85; pause 4.0 s at 15.31):*
> Now fix the bug: the range stops before length, so the loop runs at most ten times. And the harness says unwind ten. The loop now runs at most ten times. With an unwind of ten, what does Kani report? {s1} <gap 4> {s2} The unwinding assertion fails again. One of thirty-seven failed, thirty-six undetermined. {s3} Raise it to eleven, and it verifies. {s4} The bound counts loop tests, not passes. Ten passes need an eleventh test: the one that finds the loop is over. So the unwind bound is one more than the most passes the loop can make.

*Animation, slide S7-5 · Pause: how high to unwind*
- On "fix" (0.32 s) the `=` in `0..=length` lifts out and the line closes up to `0..length`. On "ten" (5.20 s) the footprints of S7-1 replay quickly as a static row of ten, none past the end. On "unwind" (7.60 s) the harness's attribute reads `#[kani::unwind(10)]`, gold. On "report?" (14.88 s) the question sets on the left: *The loop now runs at most 10 times. With unwind(10), what does Kani report?*
- **Pause** (15.31 s to 19.30 s): the countdown ring runs for 4 s, top right. Nothing else moves.
- s2 (19.30 s): on "unwinding" (19.46 s) the readout prints `"unwinding assertion loop 0"` in red; on "thirty-seven" (22.54 s) `** 1 of 37 failed (36 undetermined)`.
- s3 (26.18 s): on "eleven," (26.58 s) the attribute retypes as `#[kani::unwind(11)]`; on "verifies." (27.54 s) `** 0 of 37 failed (1 unreachable)` and `VERIFICATION:- SUCCESSFUL`.
- **The device: waymarkers along a trail.** s4 (28.85 s): on "tests," (30.02 s) a trail is drawn with a waymarker post at its start, *test: go on?*; on "Ten" (32.10 s) ten trail sections draw one after another, a post at the end of each, the sections numbered *pass 1 … 10*; on "eleventh" (33.38 s) the eleventh post at the trail's end lights gold; on "over." (36.26 s) its sign reads *loop over*. On "one" (38.66 s) a caption: *unwind = most passes + 1*.

**S7.6: Where a bound can come from**
- Best is the attribute on the harness, `#[kani::unwind(11)]`: it lives with the code it's about.
- `--default-unwind 11` sets a bound for every harness without its own; a harness's own attribute still wins.
- `--unwind 11` overrides one harness, so it only works together with `--harness` (alone: `error: the following required arguments were not provided: --harness <HARNESS_FILTER>`); it's for experimenting.
- One more trick, in the workspace's `Cargo.toml`: `[workspace.metadata.kani.flags]` / `default-unwind = "1"`. Then every harness with a loop stops quickly, until it states a real bound.

*Voiceover (recorded, F25, 34.6 s; cues s1 2.64 · s2 7.20 · s3 14.72 · s4 22.48):*
> A bound can come from three places. {s1} Best is the attribute on the harness: it lives with the code it's about. {s2} The default unwind flag sets a bound for every harness that doesn't have its own. A harness's own attribute still wins. {s3} And the unwind flag overrides one harness, so it only works together with the harness flag. That one's for experimenting. {s4} One more trick: set the default unwind to one in your workspace's Cargo dot toml, under Kani's flags. Then every harness with a loop stops quickly, until it states a real bound.

*Animation, slide S7-6 · Where a bound can come from*
- **The device: orders reaching a search camp.** Four tents stand in a row, each a harness, labelled `check_a` … `check_d` (*for example*); the third is `check_initialize_prefix`.
- s1 (2.64 s): on "attribute" (3.44 s) a gold pennant is run up on one tent, `#[kani::unwind(11)]`; on "lives" (5.28 s) its caption: *lives with the harness*.
- s2 (7.20 s): on "default" (7.48 s) a noticeboard at the camp's entrance posts `--default-unwind 11`; on "every" (9.68 s) gold lines run from it to each tent without a pennant. On "wins." (13.84 s) the line to the pennanted tent stops short at its pennant.
- s3 (14.72 s): on "overrides" (15.92 s) a terminal types `cargo kani --unwind 11` alone; on "only" (17.84 s) it prints `error: the following required arguments were not provided: --harness <HARNESS_FILTER>` in red. On "together" (18.40 s) `--harness check_initialize_prefix` is added, and a single gold line runs straight to that one tent by name. On "experimenting." (21.28 s) its tag: *while you experiment*.
- s4 (22.48 s): on "Cargo" (27.08 s) a `Cargo.toml` card pins to the noticeboard: `[workspace.metadata.kani.flags]` / `default-unwind = "1"`. On "stops" (31.68 s) every tent without a pennant gets a small red flag, *unwinding assertion*, at once; on "real" (33.68 s) a caption: *until it states a real bound*.

---

## S8. What a bounded proof proves (~1.1 min) *[pp. 33–34]*

**S8.1: The guarantee, drawn to scale**
- What the harness proved is exact: no length up to 10 breaks the function. Beyond the fence, at 11 and up, it says nothing at all. That's a bounded proof.
- Raising the bound costs time. With the fixed loop (`LIMIT` = N, `#[kani::unwind(N + 1)]`), all verify, `** 0 of 37 failed (1 unreachable)`; the solver's time grows: about 0.14 s at 20, 0.55 s at 50, 1.42 s at 100. This loop is cheap; others get expensive at five passes.
- Some bugs only appear on big inputs: a parser might need 20 characters or more before it misbehaves, which is where bounded proofs get hard.

*Voiceover (recorded, F26, 36.9 s; cues s1 12.32 · s2 27.76):*
> So what has this harness proved? Something exact: no length up to ten breaks the function. Beyond the fence, at eleven and up, it says nothing at all. That's a bounded proof. {s1} Raising the bound costs time. With the fixed loop, a limit of twenty takes Kani about a seventh of a second, fifty about half a second, and a hundred about one and a half. This loop is cheap. Others get expensive at five passes. {s2} And some bugs only appear on big inputs. A parser might need twenty characters or more before it misbehaves, which is where bounded proofs get hard.

*Animation, slide S8-1 · The guarantee, drawn to scale*
- On "proved?" (1.44 s) a surveyed map strip of buffer lengths `0, 1, 2, … 10`, each a green cell; on "ten" (4.96 s) a gold fence is driven in after 10. On "Beyond" (6.64 s) the strip goes on past the fence as blank parchment, cells `11, 12, …` faint, *unmapped*. On "bounded" (10.80 s) the map's title: *bounded proof*.
- **`liquid-contours`, the video's only one.** s1 (12.32 s): on "Raising" (12.32 s) the strip turns into terrain and contour lines flow across it, spacing out over the low ground and crowding as the ground rises to the right: height is the solver's time. The fence moves out as the bound is raised: on "twenty" (16.32 s) to 20, a spot height *≈ 0.14 s*; on "fifty" (19.28 s) to 50, *≈ 0.55 s*; on "hundred" (21.44 s) to 100, *≈ 1.42 s*. The contours settle and freeze by about 24 s. On "five" (26.40 s) a small inset beside it shows a much steeper hill, its contours packed tight by the fifth step: *other loops: expensive at 5 passes*.
- s2 (27.76 s): the fence returns to 10. On "big" (29.52 s) a string of characters is laid along the strip; on "twenty" (31.76 s) it grows to 20 characters and its last ten run past the fence into the unmapped parchment. On "hard." (36.36 s) a caption: *where bounded proofs get hard*.

**S8.2: The recipe**
- One: bound the problem in the harness, with a limit like `LIMIT`.
- Two: start from a guess for the unwind bound, and raise it until the unwinding assertion passes.
- Three: if that gets slow, shrink the problem, not the unwind; a lower unwind just brings the failure back.
- Kani always tells you whether the bound was enough. Choosing a problem size that's worth proving is up to you.

*Voiceover (recorded, F27, 27.0 s; cues s1 1.60 · s2 6.24 · s3 12.80 · s4 20.68):*
> Here's the recipe. {s1} One: bound the problem in the harness, with a limit like this one. {s2} Two: start from a guess for the unwind bound, and raise it until the unwinding assertion passes. {s3} Three: if that gets slow, shrink the problem, not the unwind. A lower unwind just brings the failure back. {s4} Kani always tells you whether the bound was enough. Choosing a problem size that's worth proving is up to you.

*Animation, slide S8-2 · The recipe*
- **The device: an orienteering route card,** three legs drawn as a dotted route between numbered control points, the step text beside each leg.
- s1 (1.60 s): leg 1, *bound the problem*. On "limit" (4.56 s) `const LIMIT: usize = 10;` sets on the card in gold and a fenced square marks the search area on the route.
- s2 (6.24 s): leg 2, *raise the unwind until the unwinding assertion passes*. On "guess" (7.68 s) a cairn is placed inside the fence, too close, and turns red; on "raise" (9.68 s) it is moved out in two steps to the fence; on "passes." (11.68 s) it turns green.
- s3 (12.80 s): leg 3. On "slow," (14.48 s) a time chip reads *slow*. On "shrink" (15.04 s) the fence is pulled in to a smaller square, the cairn moving in with it and staying green, and the time chip reads *quick*. On "lower" (17.84 s) the other choice is shown ghosted: the fence left large and only the cairn pulled in; on "failure" (19.56 s) it turns red, and the ghost is struck out.
- s4 (20.68 s): on "tells" (21.40 s) the cairn's tag: *Kani tells you*; on "Choosing" (23.76 s) the fence's tag: *you choose*.

---

## S9. Values of your own types (~2.7 min) *[pp. 35–38]*

**S9.1: Only valid values**
- Kani is bit-precise. For a `u32`, every one of the 4,294,967,296 bit patterns is a valid value, so `kani::any()` covers them all.
- For a `NonZeroU32`, the all-zero pattern isn't a valid value, so it never comes out.
- A `bool` is a byte, but only two of its 256 patterns are valid: 0 and 1 (checked: `let b: bool = kani::any();` read as a byte, `assert!(byte <= 1)`, `** 0 of 1 failed`).
- Kani considers every bit pattern the type allows, and only those. A value Rust says can't exist never comes out of `kani::any()`.

*Voiceover (recorded, F28, 37.0 s; cues s1 14.08 · s2 21.04 · s3 28.16):*
> Back to kani any, and the values it can produce. Kani is bit-precise. For a u-thirty-two, every one of the four billion bit patterns is a valid value, so kani any covers them all. {s1} For a non-zero u-thirty-two, the all-zero pattern isn't a valid value. So it never comes out. {s2} A bool is a byte, but only two of its two hundred and fifty-six patterns are valid: zero and one. {s3} Kani considers every bit pattern the type allows, and only those. A value Rust says can't exist never comes out of kani any.

*Animation, slide S9-1 · Only valid values*
- A 32-cell register labelled `u32`. On "billion" (8.80 s) a caption: *4,294,967,296 patterns*; on "all." (13.20 s) every cell turns lilac at once.
- s1 (14.08 s): a second register, `NonZeroU32`. On "all-zero" (16.40 s) its pattern flips to `0000 … 0000`, which is struck through and greyed; on "never" (19.68 s) the register flips back to lilac, with a small `≠ 0` tag.
- **`dot-grid`, the video's only one.** s2 (21.04 s): on "byte," (22.00 s) a third panel, `bool`, opens as a 16 × 16 grid of dots, one dot for each of a byte's 256 bit patterns, all dim. On "two" (23.24 s) the grid's dots fade out except two in the first row; on "zero" (26.48 s) the first lights, `0000 0000` *false*, and on "one." (27.28 s) the second, `0000 0001` *true*. The grid effect is off by about 28 s.
- s3 (28.16 s): the three panels side by side. On "allows," (30.64 s) a caption: *every pattern the type allows, and only those*. On "never" (35.04 s) a pattern `0000 0010` tries to rise out of `kani::any()` under the `bool` panel and sinks back.

**S9.2: The inventory**
- An inventory maps product ids to quantities, and a quantity is a `NonZeroU32`: a product in stock never has zero of it. `update` puts a quantity in, `get` reads it back. `Inventory { inner: VecMap<ProductId, NonZeroU32> }`, `ProductId = u32`.
- The harness:
  ```rust
  #[kani::proof]
  #[kani::unwind(3)]
  pub fn safe_update() {
      // Empty to start
      let mut inventory = Inventory { inner: VecMap::new() };

      // Create non-deterministic variables for id and quantity.
      let id: ProductId = kani::any();
      let quantity: NonZeroU32 = kani::any();
      assert!(quantity.get() != 0, "NonZeroU32 is internally a u32 but it should never be 0.");

      // Update the inventory and check the result.
      inventory.update(id, quantity);
      assert!(inventory.get(&id).unwrap() == quantity);
  }
  ```
- `#[kani::unwind(3)]` is there because a `VecMap` looks up keys with a loop. The last line is the property: whatever goes in with `update` comes back out of `get`.

*Voiceover (recorded, F29, 34.6 s; cues s1 15.68 · s2 24.64 · s3 29.36):*
> Now a type of your own. An inventory maps product ids to quantities, and a quantity is a non-zero u-thirty-two: a product in stock never has zero of it. Update puts a quantity in, and get reads it back. {s1} The harness starts with an empty inventory, and takes the id and the quantity from kani any. It also asserts that the quantity isn't zero. {s2} The unwind of three is there because a vec map looks up keys with a loop. {s3} The last line is the property: whatever goes in with update comes back out of get.

*Animation, slide S9-2 · The inventory*
- **The device: a gazetteer.** `Inventory` is drawn as a map's gazetteer, a two-column index: on "ids" (3.68 s) the left column's header, *product id*; on "quantities," (4.40 s) the right column's, *quantity*. On "zero" (10.80 s) the quantity column's header takes a small `≠ 0` tag. On "Update" (11.92 s) an arrow writes one entry into the index, `7 → 3` (*for example*); on "get" (14.00 s) a second arrow reads it back out.
- s1 (15.68 s): the harness types in on the right, teal. On "empty" (16.96 s) the gazetteer clears to an empty index. On "kani" (20.24 s) the two lilac `kani::any()` lines light. On "asserts" (22.04 s) the first `assert!` lights.
- s2 (24.64 s): on "unwind" (24.80 s) the gold `#[kani::unwind(3)]` lights; a few rows of entries fill the gazetteer (*illustration*), and on "loop." (28.56 s) a finger runs down the id column row by row, stopping at each, the way a lookup in a `VecMap` searches: *one pass per entry*.
- s3 (29.36 s): on "property:" (30.48 s) the last `assert!` lights; on "update" (32.40 s) a lilac entry `id → quantity` is written into the index, and on "get." (34.08 s) the same entry is read back out and laid beside it, matching.

**S9.3: Pause: can `kani::any()` be zero?**
- The first assertion on its own: `let quantity: NonZeroU32 = kani::any(); assert!(quantity.get() != 0);`
- *`kani::any()` stands for every value. Can Kani find a zero here?*
- Answer: no, it verifies: `** 0 of 7 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. Every *valid* value, and for a `NonZeroU32` zero isn't one. With a plain `u32` the same assertion fails at once: `assertion failed: quantity != 0`, `** 1 of 1 failed`.
- The whole inventory harness verifies: `** 0 of 611 failed (10 unreachable)`, `VERIFICATION:- SUCCESSFUL`. What goes in with `update` comes back out of `get`, for every id and every quantity.

*Voiceover (recorded, F30, 42.0 s; cues s1 18.21 · s2 18.21 · s3 33.09; pause 4.0 s at 14.21):*
> Here's that first assertion on its own: a non-zero u-thirty-two from kani any, and an assert that it isn't zero. kani any stands for every value. So, can Kani find a zero here? {s1} <gap 4> {s2} No. It verifies. kani any stands for every valid value, and for a non-zero u-thirty-two, zero isn't one. Change the type to a plain u-thirty-two, and the same assertion fails at once. {s3} And the whole inventory harness verifies: what goes in with update comes back out of get, for every id and every quantity.

*Animation, slide S9-3 · Pause: can `kani::any()` be zero?*
- On "non-zero" (2.80 s) `let quantity: NonZeroU32 = kani::any();` types in; on "assert" (6.24 s) `assert!(quantity.get() != 0);`. **The device: combing a haystack for a needle.** On "every" (10.24 s) the search map opens below, lilac, scale bar `1 … 4,294,967,295`. On "zero" (13.28 s) the question sets on the left: *`kani::any()` stands for every value. Can Kani find a zero here?*
- **Pause** (14.21 s to 18.21 s): the countdown ring runs for 4 s, top right. Nothing else moves.
- s2 (18.21 s): on "verifies." (19.25 s) the readout prints `** 0 of 7 failed (1 unreachable)` and `VERIFICATION:- SUCCESSFUL`. On "valid" (22.45 s) the camera pushes in on the map's left end: its first cell is `1`, and there is no cell `0` on the sheet at all; the edge of the map is drawn there. Nothing to find.
- On "plain" (29.11 s) the type token retypes as `u32`, and a cell `0` slides in at the map's left edge, extending the sheet; on "fails" (31.57 s) a red pin is pushed straight into it and the readout prints `assertion failed: quantity != 0`, `** 1 of 1 failed`.
- s3 (33.09 s): the camera pulls back to the `safe_update` harness; on "inventory" (33.73 s) its readout prints `** 0 of 611 failed (10 unreachable)` and `VERIFICATION:- SUCCESSFUL`. On "every" (39.41 s) a caption: *every id, every quantity*.

**S9.4: Your own types**
- For your own types, derive Kani's `Arbitrary` trait; the `kani` crate only exists when Kani builds your code, so the derive goes behind a `cfg_attr`:
  ```rust
  #[derive(Copy, Clone)]
  #[cfg_attr(kani, derive(kani::Arbitrary))]
  pub enum Rating {
      One,
      Two,
      Three,
  }
  ```
  `kani::any::<Rating>()` stands for all three variants. A derive works when every field already has `kani::any()`; a harness asserting the rating is 1, 2 or 3 verifies (`** 0 of 63 failed`).
- For a type from another crate, write a function that builds one from simpler values:
  ```rust
  pub fn any_rating() -> Rating {
      match kani::any() {
          0 => Rating::One,
          1 => Rating::Two,
          _ => Rating::Three,
      }
  }
  ```
- As a random generator this would almost always say `Three`. Kani isn't sampling: it sees three branches, and checks all three (`** 0 of 2 failed`).

*Voiceover (recorded, F31, 45.8 s; cues s1 10.80 · s2 23.84 · s3 40.88):*
> For your own types, derive Kani's Arbitrary trait. The kani crate only exists when Kani builds your code, so the derive goes behind a config attr. {s1} Now kani any of Rating stands for all three variants. A derive works when every field already has a kani any, and a harness asserting the rating is one, two or three verifies. {s2} For a type from another crate, where you can't add a derive, write a function that builds one from simpler values: match on kani any. Zero is One, one is Two, anything else is Three. As a random generator, this would almost always say Three. {s3} But Kani isn't sampling. It sees three branches, and checks all three.

*Animation, slide S9-4 · Your own types*
- On "derive" (1.36 s) the `Rating` enum types in with its two attribute lines, the `derive(kani::Arbitrary)` in lilac; on "config" (9.52 s) `cfg_attr(kani, …)` brightens with a caption: *only when Kani builds the code*.
- s1 (10.80 s): on "Rating" (12.28 s) `kani::any::<Rating>()` sets under it; on "three" (13.52 s) it fans into three lilac tokens, `One`, `Two`, `Three`. On "field" (16.48 s) a caption: *derive works when every field has `kani::any()`*. On "verifies." (22.32 s) a small readout: `** 0 of 63 failed`, `VERIFICATION:- SUCCESSFUL`.
- s2 (23.84 s): on "another" (24.72 s) a dashed border line is drawn down the screen, *another crate*, with `Rating` on its far side. On "match" (30.72 s) `any_rating` types in on the near side. **The device: a fork in the trail, walked by a crowd and by three parties.** Its `match` is drawn as a trailhead forking three ways: on "Zero" (32.80 s) the `0` trail to `One`, on "one" (34.00 s) the `1` trail to `Two`, on "anything" (35.36 s) the `_` trail to `Three`. On "random" (37.52 s) a crowd of random walkers sets off from the trailhead, and their footprints pile up almost all on the `_` trail, a tally beside each trail end: `One` and `Two` barely marked.
- s3 (40.88 s): on "sampling." (42.24 s) the footprints fade. On "three" (43.44 s) exactly three search parties, one dot each, set off together, one down each trail; on "all" (45.04 s) all three trail ends light equally, and `** 0 of 2 failed` prints small beneath.

---

## S10. Bounded collections (~1.1 min) *[pp. 38–39]*

**S10.1: No argument, no bound**
- `kani::any()` works for an array, because its size is part of its type: `let arr: [u8; 4] = kani::any();` is four bytes, every value of each (it verifies).
- A vector could be any length, and `kani::any()` takes no arguments, so it has nowhere to put a limit: no `kani::any()` for `Vec`.
- Give the bound yourself: build the collection (start empty, add a bounded, nondeterministic number of entries), or derive `BoundedArbitrary` and pass the bound as a parameter (`kani::bounded_any::<_, 3>()`).

*Voiceover (recorded, F32, 29.4 s; cues s1 2.80 · s2 10.40 · s3 16.80):*
> Collections need one more idea. {s1} kani any works for an array, because its size is part of its type: four bytes, every value of each. {s2} A vector could be any length, and kani any takes no arguments, so it has nowhere to put a limit. {s3} So give the bound yourself. Either build the collection: start empty, and add a bounded, nondeterministic number of entries. Or derive Bounded Arbitrary, and pass the bound as a parameter.

*Animation, slide S10-1 · No argument, no bound*
- s1 (2.80 s): on "array," (4.24 s) `let arr: [u8; 4] = kani::any();` types in, and four byte cells set under it in a fixed frame. On "type:" (6.72 s) the `4` in the type glows and a thin line runs from it to the frame's width. On "each." (9.60 s) each cell fills lilac.
- s2 (10.40 s): on "vector" (10.56 s) `kani::any::<Vec<u8>>()` sets below, and its strip of cells runs out to the right edge of the screen and off it, no frame. **The device: a bound with no slot to go in.** On "arguments," (13.92 s) the empty `()` of the call glows, and a gold token `N` drops toward it and bounces off: there is no place for it. On "limit." (15.92 s) a strike through the call: *no `kani::any()` for `Vec`*.
- s3 (16.80 s): two cards set under it. On "build" (19.28 s) the first: *build it: start empty, add a bounded number of entries*. On "Bounded" (26.08 s) the second: `#[derive(kani::BoundedArbitrary)]` and `kani::bounded_any::<_, 3>()`. On "parameter." (28.56 s) the gold `N` token drops into the slot after `_,` and becomes `3`.

**S10.2: Build it yourself**
- A builder for the inventory: pick a size, assume it's at most the bound, insert that many entries, each with any id and any quantity (up to `bound` entries):
  ```rust
  fn any_inventory(bound: u32) -> Inventory {
      let size: u32 = kani::any();
      kani::assume(size <= bound);
      let mut inner = VecMap::new();
      for _ in 0..size {
          let id: ProductId = kani::any();
          let quantity: NonZeroU32 = kani::any();
          inner.insert(id, quantity);
      }
      Inventory { inner }
  }
  ```
  For exactly `bound` entries: drop `size` and loop `bound` times.
- Starting the inventory harness from inventories built this way: up to 1 entry (`#[kani::unwind(3)]`) verifies in about 6 s, up to 2 (`#[kani::unwind(4)]`) in about 9 s (both `** 0 of 638 failed (5 unreachable)`), exactly 2 in about 7 s (`** 0 of 637 failed (5 unreachable)`). The unwind goes up with the bound.
- Keep these bounds small: heap structures of unknown size are where Kani slows down fastest.

*Voiceover (recorded, F33, 37.0 s; cues s1 10.64 · s2 17.20 · s3 31.04):*
> Here's a builder for the inventory. It picks a size, assumes it's at most the bound, and inserts that many entries, each with any id and any quantity. {s1} That gives up to bound entries. For exactly bound, drop the size and loop bound times. {s2} Start the inventory harness from inventories built this way. Up to one entry verifies in about six seconds, up to two in about nine, exactly two in about seven. Note that the unwind goes up with the bound. {s3} Keep these bounds small. Heap structures of unknown size are where Kani slows down fastest.

*Animation, slide S10-2 · Build it yourself* (callback: S9-2's gazetteer)
- `any_inventory` types in, teal and lilac. On "size," (2.80 s) the `size` line lights lilac; on "assumes" (3.64 s) the gold `kani::assume(size <= bound);`; on "inserts" (5.96 s) the loop lights, and the empty gazetteer of S9-2 sets beside it; on "quantity." (9.52 s) lilac entries drop into its rows, as many as the size.
- s1 (10.64 s): a two-position switch under the code. On "up" (11.04 s) it reads *up to `bound`* (the code as shown). On "exactly" (12.96 s) it flips to *exactly `bound`*: the two `size` lines fade and the loop retypes as `for _ in 0..bound`; the switch flips back as the slide moves on.
- s2 (17.20 s): a row of three run cards, each with a time chip: on "one" (21.12 s) `any_inventory(1)`, *about 6 s*, `** 0 of 638 failed (5 unreachable)`; on "two" (24.24 s) `any_inventory(2)`, *about 9 s*; on "exactly" (25.84 s) *exactly 2*, *about 7 s*, `** 0 of 637 failed (5 unreachable)`. On "unwind" (28.72 s) the gold attributes on the cards read `unwind(3)`, `unwind(4)`, `unwind(4)`.
- **`burlap`, the video's only one.** s3 (31.04 s): on "Heap" (32.80 s) the gazetteer's entries tip out into a heap on the ground and the heap is drawn as a hay sack, its cloth woven in `burlap`, bulging to a size that can't be read: *heap: size unknown*. On "fastest." (36.08 s) the texture settles and a caption sets beside the sack: *keep these bounds small*.

---

## S11. Outro (~1.0 min)

**S11.1: Recap**
- *Checked without asking:* panics, failed `assert!`s, overflow, division by zero, out-of-bounds indexing and bad pointer reads, in your code and in the library code it calls.
- *Assume, call, assert:* assume what callers promise, call the code, assert what must come out.
- *Loops need a bound:* an unwind of one more than the most passes; the unwinding assertion tells you when it's too low, and the proof only covers problems up to the size you chose.
- *`kani::any()` means every valid value:* derive `Arbitrary` for your own types, and build collections with an explicit bound.

*Voiceover (recorded, F34, 59.9 s; cues s1 2.64 · s2 16.80 · s3 23.84 · s4 35.60 · s5 44.24 · s6 54.08):*
> So, four things to take away. {s1} Kani checks a lot without being asked: panics, failed asserts, overflow, division by zero, out-of-bounds indexing and bad pointer reads, in your code and in the library code it calls. {s2} A harness has a shape: assume what callers promise, call the code, assert what must come out. {s3} Loops need a bound: an unwind of one more than the most passes. The unwinding assertion tells you when it's too low, and the proof only covers problems up to the size you chose. {s4} And kani any means every valid value. Derive Arbitrary for your own types, and build collections with an explicit bound. {s5} A harness proves a loop only up to its bound. Kani can also check a function once against a contract, then rely on that contract wherever the function is called. {s6} Write a harness, let every input be possible, and let Kani show you the one that breaks your code.

*Animation, slide S11-1 · Recap* (callbacks: S1-1's legend, S2-2's hazard key, S4-3's overlays, S7-5's waymarkers, S8-1's fence, S9-1's byte grid)
- **The device: the video's legend, completed.** The map legend of S1-1 returns on the left, with four new keys added to it, one per recap line, each key a small callback to the slide that taught it. s1 (2.64 s): key 1, *checked without asking*, its symbol the hazard key of S2-2 in miniature; its six symbols tick on as they are named, the first on "panics," (5.56 s) and the last by "calls." (15.60 s).
- s2 (16.80 s): key 2, *assume, call, assert*: the three acetate sheets of S4-3, small; the gold sheet lifts on "assume" (18.64 s), the blue on "call" (20.56 s), the teal on "assert" (21.80 s).
- s3 (23.84 s): key 3, *loops need a bound*: the waymarker trail of S7-5, small; on "bound:" (24.64 s) its eleven posts appear, the last gold; on "low," (31.04 s) a gold fence stands behind the trail's end (S8-1).
- s4 (35.60 s): key 4, *every valid value*: the `bool` dot panel of S9-1, drawn as a still picture (no effect), its two lit dots brightening on "valid" (37.76 s); on "Derive" (38.96 s) a tiny three-way fork beside it (S9-4).
- s5 (44.24 s): on "bound." (46.48 s) the fence of key 3 brightens alone; the legend dims a little. Nothing new is drawn or named for the rest of this cue.
- s6 (54.08 s): the trail map of `estimate_size` returns over the search map. On "harness," (54.40 s) the teal harness flag of key 1 plants at the trailhead; on "possible," (56.32 s) the map fills lilac edge to edge; on "one" (58.40 s) a red pin is pushed into the one cell, `x = 1023`. The title, **One in Four Billion**, sets under it as the voice ends. No series line.

---

## Appendix A: Facts and corrections

All checks were run with Kani 0.68.0 (CBMC 6.11.0) in the old outline's check folder (five example crates, nine modified copies and 15 single files; every run's output saved as `.out`). The details below bear on what is shown.
1. **Output conventions.** This Kani numbers and counts checks differently from the source's sample output (`Check 1:` where the source shows `Check 3:`; `1 of 1 failed` where it shows `1 of 2 failed`), and after `SUMMARY:` prints `Verification Time: …` and a closing `Complete - N successfully verified harnesses, M failures, T total.` line. On screen: the failing `RESULTS:` entry (or nothing when it succeeds), the `SUMMARY:` block and the `VERIFICATION:-` line.
2. **Cold open.** `cargo test --offline` in `first-steps-v1`: `test tests::doesnt_crash ... ok`, `test result: ok. 2 passed; 0 failed`. `cargo kani`: `Check 1: estimate_size.assertion.1` / `- Status: FAILURE` / `- Description: "Oh no, a failing corner case!"` / `- Location: src/lib.rs:14:13 in function estimate_size`; `** 1 of 1 failed`; `VERIFICATION:- FAILED`. The only failing input is 1023. 2³² = 4,294,967,296; 10,000 random cases hit 1023 about once in 430,000 runs.
3. **Concrete playback.** `cargo kani -Z concrete-playback --concrete-playback=inplace` adds `kani_concrete_playback_check_estimate_size_6323293968261416923` with `// 1023` and `vec![255, 3, 0, 0]`; the number in the name differs between runs, so the screen cuts it to `…`. `cargo kani playback -Z concrete-playback`: `panicked at src/lib.rs:14:13: Oh no, a failing corner case!`, `test result: FAILED. 2 passed; 1 failed`. Its `WARNING: Failed to rustfmt modified source code` is harmless and kept off screen.
4. **Null pointer (source out of date).** `*(0 as *const u32)` no longer compiles: `error: dereferencing a null pointer` / `this code causes undefined behavior when executed` / ``= note: `#[deny(deref_nullptr)]` on by default`` (deny-by-default, an error, not the warning the source describes). With `#[allow(deref_nullptr)]`: `Check 2: estimate_size.safety_check.2` / `- Status: FAILURE` / `- Description: "null pointer dereference occurred"`; `** 1 of 3 failed`. The source's `dereference failure: pointer NULL` still appears but reports `SUCCESS`.
5. **Shift (source out of date).** `return 1 << x;` compiles with no warning; Kani reports one failing check, `"attempt to shift left with overflow"`, `** 1 of 1 failed`. The source's `undefined-shift` / "shift distance too large" check is no longer printed.
6. **Assume, call, assert.** The old harness on `first-steps-v2`: `"assertion failed: x < 4096"`, `** 1 of 1 failed`. `verify_success`: both checks `SUCCESS`, `** 0 of 2 failed`, `VERIFICATION:- SUCCESSFUL`. The description of an `assert!` check is always `assertion failed: …`, whatever its status.
7. **Bounds (source out of date).** The example crate ships the *safe* indexing; the unsafe line is only a comment there, and was made in a copy. Safe property test: `FAILED`, `index out of bounds: the len is 1 but the index is 1`; unsafe: `ok`. Unsafe under Kani: `Check 256: bounds_check::get_wrapped.pointer_dereference.5`, `"dereference failure: pointer outside object bounds"`, `** 1 of 355 failed (7 unreachable)` (the source prints `1 of 345 failed (8 unreachable)`). Safe: `** 1 of 351 failed (7 unreachable)`, `index out of bounds: the length is less than or equal to the given index` (source: 343 / 8). Fixed: safe `** 0 of 350 failed (7 unreachable)`, unsafe `** 0 of 354 failed (7 unreachable)`.
8. **Playback reading (source slip).** This run's playback gave `size = 27`, `index = 6809442636584189951` (`% 27 = 26`, `+ 1 = 27`). The source reads its own playback as `size = 1`, `index = 2^64`; the bytes `255 × 8` are 2⁶⁴ − 1 (`usize::MAX`), and no `usize` can be 2⁶⁴. The screen uses the size-27 pair. The solver may return any counterexample.
9. **Arithmetic.** No guard: `** 1 of 350 failed (7 unreachable)`, `attempt to calculate the remainder with a divisor of zero`. `add_overflow`: `** 1 of 1 failed` (source: `1 of 2`), `attempt to add with overflow`, `File: "src/overflow.rs", line 7, in overflow::simple_addition`. `wrapping_add`: `** 0 of 0 failed`, `VERIFICATION:- SUCCESSFUL`.
10. **Midpoint.** `(low + high) / 2`: `"attempt to add with overflow"`, `** 1 of 3 failed`. Pause 1 (`low + (high - low) / 2`, no assumption): `** 1 of 4 failed`, `attempt to subtract with overflow`. With `kani::assume(a <= b)` and the `u64` assertion: `** 0 of 8 failed` (`b > a` gives the same; the screen uses the weaker `a <= b`). `((low as u64 + high as u64) / 2) as u32`, no assumption: `** 0 of 7 failed`. The bit-trick midpoint (`** 0 of 6 failed`) is kept off screen.
11. **Unwinding (source out of date).** `#[kani::unwind(1)]`: `Check 52: initialize_prefix.unwind.0` / `"unwinding assertion loop 0"` / `- Location: src/lib.rs:11:5`; `** 1 of 52 failed (51 undetermined)` (source: `1 of 67 failed (66 undetermined)`); then `[Kani] info: Verification output shows one or more unwinding failures.` and a tip line (off screen). No attribute: killed after 240 s, still printing `Unwinding loop _RNv…initialize_prefix.0 iteration 3213 file src/lib.rs line 11 …` (S7-2's counter, see Appendix D). `--unwind` 2 and 10: unwinding assertion; 11 and 12: `** 1 of 52 failed`, `index out of bounds: the length is less than or equal to the given index`, `File: "src/lib.rs", line 12` (source: `1 of 68`). `--unwind` without `--harness`: `error: the following required arguments were not provided: --harness <HARNESS_FILTER>`. `--default-unwind 11` with the attribute `unwind(1)` present: the attribute wins. `default-unwind = "1"` in `[workspace.metadata.kani.flags]`: `** 1 of 52 failed (51 undetermined)`.
12. **Why 11 (source's explanation corrected).** The source says the buggy loop needs 11 because it runs 11 iterations on an array of 10, which doesn't match its own "one more than the iterations" rule. In fact with `length = 10` the buggy loop *starts* an eleventh pass and panics in it, so no path reaches a twelfth loop test. The fixed loop shows the rule cleanly (pause 2): `0..length`, `--unwind 10`: `** 1 of 37 failed (36 undetermined)`; 11: `** 0 of 37 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. The recorded voice says "the buggy loop starts an eleventh pass" (F23) and states the rule on the fixed loop (F24), as corrected.
13. **Bounded proof timing.** Fixed loop, `LIMIT` 20, 50, 100 with `unwind(N + 1)`: all `** 0 of 37 failed (1 unreachable)`; `Verification Time` 0.14 s, 0.55 s, 1.42 s (end to end 1.0, 1.6, 2.1 s). The source's 3.8 s at 100 is machine-dependent and not shown. The voice gives "a seventh of a second", "half a second", "one and a half".
14. **Valid values.** `nonzero_any`: `** 0 of 7 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`; `plain_any` (`u32`): `"assertion failed: quantity != 0"`, `** 1 of 1 failed`. `any_bool.rs` (`bool` from `kani::any()`, transmuted to `u8`, `assert!(byte <= 1)`): `** 0 of 1 failed`.
15. **Inventory.** `safe_update`: `Check 27 … SUCCESS ""NonZeroU32 is internally a u32 but it should never be 0.""`, `Check 28 … SUCCESS "assertion failed: inventory.get(&id).unwrap() == quantity"`; `** 0 of 611 failed (10 unreachable)`. `cargo kani --harness safe_update` also runs `safe_update_with_any` (`--harness` matches any name containing the text); `--exact` with the full path runs one. The command is kept off screen.
16. **Your own types.** `check_rating` (derived `Arbitrary`): `** 0 of 63 failed`. `check_any_rating`: `** 0 of 2 failed`; `match kani::any()` with integer patterns compiles (`i32` inferred). Bolero was not run and is not shown.
17. **Bounded collections (source out of date).** `up_to_1` (`any_inventory(1)`, `unwind(3)`): `** 0 of 638 failed (5 unreachable)`, about 6 s; `up_to_2` (`unwind(4)`): the same count, about 9 s (`Verification Time: 7.508325s`), not the source's "a couple of minutes"; `exactly_2`: `** 0 of 637 failed (5 unreachable)`, about 7 s. The crate's own exercise solution calls `any_inventory(0)`. `let arr: [u8; 4] = kani::any();` verifies; `#[derive(kani::BoundedArbitrary)]` with `kani::bounded_any::<_, 3>()` verifies `len() <= 3`.
18. **Illustrations in the animations, not from the source.** Each is labelled on screen where it could be mistaken for data: the white random-test dots and the scale bar's intermediate steps (S0-1); the lightning strike and the ghost dots (S0-2); the map legend (S1-1, S11-1); the hazard key and the two-sided flag (S2-2); the byte place values (S2-3, arithmetic); the barrier and the address pit (S3-1); the register walk (S3-2); the dashed boundary and the cordon (S4-1, S4-2); the acetate overlays (S4-3); the folded index strip, `i = 13`, `i = 14` (*for example*, S5-1); the `?` value with colour fringes (S5-2); the territory map of checks (S5-3; the split between territories is schematic, only the totals are real); the column sheet (S6-1); the empty check sheet (S6-2); the binary-search inset, the surveyor's chain (S6-3); the stations and sight lines, `find_midpoint(9, 4)` (S6-4); the footprints (S7-1); the map sheets and the counter past 5,000 (S7-2); the cairn (S7-3, S7-4); the amendment slip (S7-4); the waymarkers (S7-5); the tents `check_a` … `check_d` (S7-6); the terrain and its contours (S8-1; the spot heights are the measured times); the route card (S8-2); the gazetteer and `7 → 3` (S9-2); the walkers and their tallies (S9-4); the bounce of the `N` token (S10-1); the hay sack (S10-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part2/tools/gen-narr.mjs` (`SPOKEN`, and `SPOKEN_FRAME` for F03) and `part2/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Kani | "Kani" in most frames, voiced "Kah-nee"; spelled "Kah-nee" in F03, whose first take came out as "cunning" | throughout; F03 |
| `kani::any()` | "kani any" | F02, F10, F18, F28–F32 |
| `kani::assume` | "kani assume" | F10 |
| `#[kani::proof]` | "the Kah-nee proof attribute" | F03 |
| `#[cfg(kani)]` | "the config Kah-nee line" | F03 |
| `cargo kani`, `kani file.rs` | "cargo Kah-nee", "Kah-nee on a file" | F03 |
| `--harness` | "the harness flag" | F03, F25 |
| `#[kani::unwind(n)]` | "the kani unwind attribute", "unwind ten" | F22, F24 |
| `--unwind`, `--default-unwind` | "the unwind flag", "the default unwind flag" | F23, F25 |
| `u32`, `u32`s | "u-thirty-two", "u-thirty-twos" | F01, F02, F05, F08, F09, F17, F28–F30 |
| 1023 | "ten twenty-three" | F01, F02, F06, F07, F08 |
| 4096, 4095 | "four thousand and ninety-six", "four thousand and ninety-five" | F09, F10, F14, F15 |
| `-Z concrete-playback` | "dash Z concrete playback" | F06 |
| `assert!`, `panic!` | "assert", "panic" | throughout |
| `1 << x` | "one, shifted left by x" | F08 |
| `wrapping_add` | "wrapping add" | F17 |
| `low + (high - low) / 2` | "low, plus half the distance from low to high" | F18 |
| `a <= b` | "a is at most b" | F19 |
| `0..=length` | "the range includes length itself" | F20 |
| `Cargo.toml` | "Cargo dot toml" | F25 |
| `NonZeroU32` | "non-zero u-thirty-two" | F28, F29, F30 |
| `VecMap` | "vec map" | F29 |
| `cfg_attr` | "config attr" | F31 |
| `Arbitrary`, `BoundedArbitrary` | "Arbitrary", "Bounded Arbitrary" | F31, F32, F34 |
| `Vec` | "Vec" | F14 |
| `len` | "len" (in "the len is one") | F12 |
| 355 | "three hundred and fifty-five" | F14 |
| `6809442636584189951` | not read: "a huge index" | F14 |

## Appendix C: Build plan

A Remotion project in `products/model-checked-rust/part2/video/`, built on the Kani kit of *Follow the Tests*, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/model-checked-rust/part6/video/`: `package.json`, the Remotion config, `src/kit.tsx`, `src/lib.tsx`, `src/chrome.tsx`, `src/fx.tsx`, `src/kani.tsx` (palette and role colours, `CodeCard` with gutter bars, `Term`, `Results`, `Mark`, `Padlock`, the `CBMC` machine, `Stamp`, `TimeChip`), `src/Main.tsx`/`Root.tsx`/`index.ts` as the frame, and `tools/` (`stills.mjs`, `frame.mjs`, `sheet.mjs`, `meta.mjs`, `timing.mjs`). Do not copy its scenes, `motifs.tsx`, `script.mjs`, `spoken.mjs` or `tts.mjs`. Write a new `motifs.tsx` for this video's recurring elements: the search map (strip and 2-D sheet, scale bar, red pin), the trail map of `estimate_size` (editable trail ends), the readout card, and the countdown ring if the kit's is not already in `chrome.tsx`.
2. **Audio.** Copy `part2/deck/audio/F01.mp3 … F34.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 34 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F34`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'16.84s'`, the word's start as written in this outline); a helper `at('exactly', 16.84)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F18, F24 and F30 each have one 4.0 s gap (at 27.56, 15.31 and 14.21 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `scale` (S0-1), `lightning` (S0-2), `chromatic-aberration` (S5-2), `liquid-contours` (S8-1), `dot-grid` (S9-1), `burlap` (S10-2). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `lightning`, `liquid-contours` and `dot-grid` are generated, so they will likely replace their input rather than alter it; render each on its own layer and mask or blend it over the scene (the bolt over the strip, the contours inside the terrain shape, the dot grid inside the `bool` panel with the two lit dots drawn as plain DOM above it). `scale` and `chromatic-aberration` transform their input: wrap only the map strip (S0-1) or the token and code panel (S5-2). `burlap` is a texture: apply it to the sack shape only. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no stamp as a slide's idea); then render to `out/one-in-four-billion.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 19:53.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
8. **Build deviations (scenes built 2026-12-10).** All 34 scenes follow the animation notes except as listed.
   - *Heavy effects.* All six used as planned, each gated to its window. `scale` (S0-1): two windows, the zoom-in dives from 16.84 s and the zoom-out from 25.40 s, horizontal only, the strip drawn self-similar so each dive lands on a finer grid; the zoom point is the strip's 1023 region, approximate. `lightning` (S0-2): a strike of about half a second from 22.64 s, from the strip down into the machine (the readout sits beside the machine, not under it). `chromatic-aberration` (S5-2): on the `?` token only, from 18.40 s to about 24.3 s, not on the code panel. `liquid-contours` (S8-1): the generator ignores its input, so it is clipped to the terrain shape and laid in three bands (0–20, 21–50, 51–110) whose spacing narrows to the right, so the contours crowd as the ground rises; it runs from 12.32 s to about 23.8 s and then hands over to static drawn contours, which stay. `dot-grid` (S9-1): a solid lilac sheet that resolves into 256 dots from 22.00 s, off at 28.00 s, plain DOM dots afterwards. `burlap` (S10-2): on the sack only, from 32.80 s to the end of the scene (about 4.8 s).
   - S1-1: the command chips sit under the harness; the question card slides beside the machine rather than under it.
   - S2-2: the stake with the two-sided flag stands beside the ✗, and the check's tag sits at the bottom with a leader line. S2-3: a single short arrow from the bytes to the comment, not threads across the frame.
   - S4-1, S4-2: the boundary is drawn at about 12 % of the strip, labelled *not to scale*. S4-3: the stacks do not resettle at the end.
   - S5-1: the folded index strip sits above the array. S5-2: the caller card is labelled as an illustration. S5-3: the index axis label is horizontal, above the sheet.
   - S6-2, S6-3, S6-4: the harness is shown as its body lines only (the harness name is not in the material). S6-3: the pins stand below the ruler.
   - S7-2: the sheets scroll inside the content area instead of running off the frame. S7-6: the noticeboard's lines all start from its corner.
   - S8-1: the spot heights sit just left of the fence; the long input is `GET /index.html HTTP` (20 characters, *illustration*), one character a cell from length 1. S8-2: the ghosted alternative is drawn in a separate dashed panel under the map.
   - S9-2: the long `assert!` in `safe_update` is shown wrapped over four lines (as rustfmt would) so the code stays at 22 px. S9-3: the camera push is drawn as the map's cells widening from the left edge.
   - S9-4: the random walkers are 24 dots (22 on `_`, one each on `0` and `1`), labelled *illustration*.
   - S11-1: the S1-1 legend returns as one compact row above the four new keys; at s6 the legend fades and the final picture is drawn in its place.

## Appendix D: Decisions

- **Title.** *One in Four Billion*, the old deck's title, kept: the cold open is built on it and the recorded voice says "Out of four billion values".
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F34 (S11.1, s5): "A harness proves a loop only up to its bound. Kani can also check a function once against a contract, then rely on that contract wherever the function is called." A tease of material outside this video (contracts). It names no video and no source, and is true of Kani. On screen nothing is named or promised: only S8-1's fence brightens.
  - F02 (S0.2, s3) "This video is about writing harnesses like this one" and F03 (S1.1) "Before going further, four things to carry with you" refer only to this video; fine as they are.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title card and end card said *Model-Checked Rust · video 2 of 5*; both are dropped. The title appears on S0-2 and again under the last picture of S11-1.
  - The old deck's lilac "cloud" is drawn as the search map (a strip or sheet of cells), and its "red value picked out of the cloud" as a red pin; the voice's word "cloud" (F02, F03, F10) still fits a filled map.
  - The old gold gate on `assume` (F10) becomes a cordon, so it does not echo the `assume` sieve of the application video; the old gold scissor and the old unwind dial (F22, F23) become a cairn and an amendment slip, so they do not echo that video's cut coil and unwind dial.
  - The old "slate pins" marking default checks (F05) become one survey stake on the trail map with a two-sided flag; the six default checks are a hazard key rather than markers in the gutter.
  - The old ribbon of loop-body copies (F21) becomes map sheets laid edge to edge, and the old 32-cell ruler for the shift (F08) keeps its register but walks the bit off the map's edge.
  - The old timing plot (F26) becomes contour terrain with spot heights; the numbers are the measured `Verification Time`s.
  - The old bar chart for `any_rating` (F31) becomes a crowd's footprints on a three-way fork, against three search parties.
- **The unwinding counter (S7-2).** The Check notes record the no-bound run killed at 240 s while printing `iteration 3213`; the old deck showed `iteration 5716` (another run), and the recorded voice says "Iteration five thousand, and counting". The count depends on the machine and how long the run is left. On screen the log lines are cut at the number (`iteration …`) and the sheet counter passing 5,000 is labelled *illustration*; the four-minute time chip is real.
- **Checks in S2-2.** The voice says "Each place where one of those could happen becomes a check". In `estimate_size` there is exactly one such place (`Check 1`, the panic), so exactly one stake is driven; no other trail end gets one.
- **Pause 1's assumption.** The old outline used `kani::assume(a <= b)` on screen (it also allows `low == high`); the voice says "Assume a is at most b". Kept.
- **The territory map in S5-3** shows where the 355 checks are, roughly; only the totals (355, 7 unreachable) are real, so the split is labelled *illustration*.
- **Heavy effects.** All six are from the least-used end of the ledger in this series (none appears in another Model-Checked Rust outline). `scale` is used once to change the map's scale, not as a general zoom; every other push-in in the video is a plain camera move. `lightning` is the single "fault" beat the guide allows; it lasts about half a second.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`MCR/OUTLINE.md`, Part 2) | Source pages |
|---|---|---|---|
| F01 | S0.1 | 2.1 Cold open | pp. 21–22 |
| F02 | S0.2 | 2.1 Cold open | pp. 22–23 |
| F03 | S1.1 | 2.2 What to carry in | (refresher) |
| F04 | S2.1 | 2.3 Reading the answer | pp. 22–23 |
| F05 | S2.2 | 2.3 Reading the answer | p. 23 |
| F06 | S2.3 | 2.3 Reading the answer | p. 23 |
| F07 | S3.1 | 2.4 More than panics | pp. 23–24 |
| F08 | S3.2 | 2.4 More than panics | p. 24 |
| F09 | S4.1 | 2.5 Assume, call, assert | p. 24 |
| F10 | S4.2 | 2.5 Assume, call, assert | pp. 24–25 |
| F11 | S4.3 | 2.5 Assume, call, assert | p. 25 |
| F12 | S5.1 | 2.6 Out of bounds | p. 26 |
| F13 | S5.2 | 2.6 Out of bounds | pp. 26–27 |
| F14 | S5.3 | 2.6 Out of bounds | pp. 27–28 |
| F15 | S5.4 | 2.6 Out of bounds | p. 28 |
| F16 | S6.1 | 2.7 Overflow and arithmetic | p. 28 |
| F17 | S6.2 | 2.7 Overflow and arithmetic | pp. 28–29 |
| F18 | S6.3 | 2.7 Overflow and arithmetic (pause beat 1) | pp. 29–30 |
| F19 | S6.4 | 2.7 Overflow and arithmetic | p. 30 |
| F20 | S7.1 | 2.8 Loops and unwinding | p. 31 |
| F21 | S7.2 | 2.8 Loops and unwinding | pp. 31–32 |
| F22 | S7.3 | 2.8 Loops and unwinding | p. 32 |
| F23 | S7.4 | 2.8 Loops and unwinding | pp. 32–33 |
| F24 | S7.5 | 2.8 Loops and unwinding (pause beat 2) | p. 33 |
| F25 | S7.6 | 2.8 Loops and unwinding | p. 33 |
| F26 | S8.1 | 2.9 What a bounded proof proves | pp. 33–34 |
| F27 | S8.2 | 2.9 What a bounded proof proves | p. 34 |
| F28 | S9.1 | 2.10 Nondeterministic values of your own types | p. 35 |
| F29 | S9.2 | 2.10 Nondeterministic values of your own types | pp. 35–36 |
| F30 | S9.3 | 2.10 Nondeterministic values of your own types (pause beat 3) | p. 36 |
| F31 | S9.4 | 2.10 Nondeterministic values of your own types | pp. 37–38 |
| F32 | S10.1 | 2.11 Bounding a nondeterministic collection | pp. 38–39 |
| F33 | S10.2 | 2.11 Bounding a nondeterministic collection | p. 39 |
| F34 | S11.1 | 2.12 Outro | — |

Page numbers within a beat's range are approximate (the old outline tags each beat with a range, not each frame). Not used, as in the old outline: the Bolero `TypeGenerator` route; the `break`/`continue` unwinding note; the pointer to the list of what Kani can't spot; the bit-trick midpoint; the exercises as exercises (their answers appear where the video runs them).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (search map, trail map, CBMC machine, readout, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | random dots on the input strip; the map's scale changing until one cell is one value | `scale` |
| S0-2 | the strip filled in one wash and poured into the machine; one strike on 1023 | `lightning` |
| S1-1 | a map legend filled in key by key | — |
| S2-1 | a location read as a grid reference: file, row band, column hairline, crosshairs | — |
| S2-2 | a hazard key on the map's edge; one survey stake with a two-sided flag | — |
| S2-3 | bytes weighed by place value into 1023 | — |
| S3-1 | a trail barrier that the compiler drops and the lint lifts; a walker falling into the null pit | — |
| S3-2 | a bit walked off the edge of a 32-cell register | — |
| S4-1 | the function drawing its own boundary on the map; the wash flooding past it | — |
| S4-2 | gold cordon tape roping off 0 … 4095 | — |
| S4-3 | the harness pulled apart into three acetate overlays | — |
| S5-1 | a long index folded like a road map onto the array; a hop past the end | — |
| S5-2 | a value from someone else's memory splitting into colour fringes | `chromatic-aberration` |
| S5-3 | a 2-D size × index sheet with a pin; a territory map of where 355 checks live | — |
| S5-4 | one find, two descriptions, joined by a thread through both `+ 1`s (callback S5-3) | — |
| S6-1 | a sheet ruled into `len` columns, down to none | — |
| S6-2 | rods laid end to end past the ruler; an empty check sheet | — |
| S6-3 | a surveyor's chain from `low` to `high`, laid backwards past 0 (pause ring) | — |
| S6-4 | triangulation: two stations' sight lines meeting; an `=` survey marker | — |
| S7-1 | footprints along the buffer, the eleventh off the end | — |
| S7-2 | map sheets laid edge to edge without end; an idle SAT box | — |
| S7-3 | a cairn at the edge of the search; undetermined cells (callback S7-2) | — |
| S7-4 | an amendment slip pasted over the attribute (callbacks S7-2, S7-3) | — |
| S7-5 | waymarkers: ten sections, eleven posts (pause ring) | — |
| S7-6 | orders reaching a camp of tents: pennant, noticeboard, a named radio line | — |
| S8-1 | a surveyed strip and a fence; terrain whose contours climb with the bound | `liquid-contours` |
| S8-2 | an orienteering route card: fence, cairn, shrink the fence not the cairn | — |
| S9-1 | registers for `u32` and `NonZeroU32`; a byte's 256 patterns as dots, two lit | `dot-grid` |
| S9-2 | a gazetteer; a finger running down it row by row | — |
| S9-3 | a haystack combed for a needle that has no cell to be in (pause ring) | — |
| S9-4 | a three-way fork walked by a crowd versus three parties | — |
| S10-1 | a bound with no slot to go in; a token bouncing off `()` | — |
| S10-2 | a size switch; three run cards; the heap as a hay sack (callback S9-2) | `burlap` |
| S11-1 | the legend completed with four callback keys; the last pin on 1023 | — |
