# Write, Measure, Replay
### Kani's three experimental helpers: automatic harnesses that write the obvious proof for every function, coverage that shows what a passing harness reached, and concrete playback that turns a counterexample into a unit test
*An explainer for the experimental-features pages of the Kani documentation, "The Kani Rust Verifier" (model-checking.github.io/kani, printed 2026-12-05 as `material/Kani-guide.pdf`): automatic harnesses, coverage and concrete playback, PDF pp. 57–83 and 113–115. The text was read from the documentation's Markdown (model-checking/kani commit 02261a0) bundled with every included example in `products/model-checked-rust/source/part4.md`. Every snippet on screen was run through Kani 0.68.0 (CBMC 6.11.0); the output quoted is what that version prints (Appendix A).*

A rendered video (Remotion, 1920×1080) of 30 scenes that reuses the recorded voiceover in `part4/deck/audio` (Clyde, `eleven_v4`, 30 files `F01.mp3` … `F30.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. The screen never says "the guide", "the book", "the tutorial", "the reference", "this section", a page or section number, the blog or the RFC book. The old deck's series line (*Model-Checked Rust · video 4 of 5*) is dropped from the title and end cards, and nothing on screen mentions a series. The one frame of background it needs (harnesses, `kani::any()`, assumptions, results, bounds) is S1.1, stated as plain facts. One recorded line leans outside the video (the contract tease in S11.1); it is left as recorded and listed in Appendix D.
- **No people.** No authors, contributors or issue links, and none of the source's requests for comments. The recorded voiceover names no one. Anything drawn is an object, a panel or a diagram, never a figure.
- **Forward references are dropped** on screen. The source's pointers to other pages (the tutorial's first steps, the contracts and stubbing pages) are not shown. The voiceover is fixed, so its one tease (S11.1) stays as said, with nothing promised on screen beyond the contract card the video has already shown.
- **Code and Kani output are real.** Every line of Rust shown was run (or failed exactly as shown) in the old outline's check folder (`MCR/OUTLINE.md` Part 4, *Check* notes), with Kani 0.68.0. Output is cut to its key lines with the cut shown as "…": no CBMC progress lines, no `register_tool` warning, never the line that asks users to comment on a GitHub issue, and the `Manual Harness Summary:` block only where the slide is about manual harnesses (S8.3). Where the source is out of date the screen follows the tool (Appendix A). Anything drawn that is not real output is labelled on screen (*illustration*, *for example*); Appendix A.14 lists these.
- **The voiceover is fixed.** Same 30 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s2 (25.12 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "midpoint" (34.00 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause-and-predict beats** (S7.2, S8.2 and S9.3), each with the 4-second countdown ring, found by the `<gap 4>` in their recorded voiceover. During the gap nothing moves except the ring.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S7-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: what autoharness writes, which argument it can't make, where a bound cuts a loop off, what a contract lets in, what a green row doesn't cover, which character no input reached, which bytes broke the code. None is decoration.
  - No device is used twice in this video. The exceptions are the five recurring elements below and the callbacks named as callbacks.
  - Most metaphors come from one world, **a recording studio**: tracks armed and takes recorded, a patch bay, a rack of inserts, solo and mute, a noise gate, tape loops with white leader, a jog wheel, isolation booths and bleed, playback that must match the recording. Plain diagram motion (code highlighting, output printing, number lines, bits shifting) needs no world.
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11, Verified Rust Appendix F, Part 6 of this series): no conveyor, no slot machine, no staircase, no lidded boxes, no stamp pressed beside each function, no coil cut by a gold line, no unwind dial, no gold bracket over a byte strip, no rulers or gauges, no radar, no search grid, no stage. Verdict stamps still appear, but no slide's main idea is a stamp turning green or red.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The six heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `uvTranslate`: the run's output as one long tape, slid past a fixed window from *before* to *during* to *after* (S3-2);
    - `exposure`: a green row so bright its fine print can't be read, brought down until the word *generated* shows (S8-1);
    - `filmBurn`: `b`'s write burning through the `1` that `a` had just written into the shared cell (S8-3);
    - `lut`: a grade that turns every green on screen to grey, so the one amber `UNCOVERED` region is all that keeps its colour (S9-4);
    - `vibrance`: the printed test filling out from a muted, generated look to the full colours of hand-written code (S10-1);
    - `contourLines`: a fingerprint for each generated test, seeded from its hash, so two identical tests show identical whorls (S10-3).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 18:24.7 of recorded speech (1104.7 s over 30 frames), about **18:44** with ~0.65 s per scene for tails and gaps. 12 sections, 30 slides. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, borrowing, `struct`/`enum`, traits, `Vec`, `Option`, `cargo test`. Has never used a model checker. Has seen, or can take from the one-frame refresher, what a Kani proof harness is: inputs from `kani::any()`, narrowed by `kani::assume`, checked for every value, with loops unrolled to a bound. |
| **Thesis** | Every harness raises three chores: someone has to write it, someone has to ask how much of the code it reached, and when it fails, someone has to turn the counterexample into something you can step through. Kani has an experimental tool for each, each behind a `-Z` flag. **Write:** `autoharness` writes the obvious harness (`x = any(); f(x)`) for every function it can, and runs them all in parallel; its table needs reading with care: which functions got a harness and why the others didn't, what went into each argument, which defaults it ran under (60 s, 20 unwindings), and what a `Success` doesn't promise (one instantiation, bounded sizes, no shared arguments). **Measure:** `--coverage` shows, region by region, which code any input reached; a harness can stay green while part of the code goes unchecked. **Replay:** concrete playback turns a failure into an ordinary `#[test]` holding the bytes that broke the code, which you can run and debug. |
| **One-line answer** | Let Kani write the obvious harnesses, measure what they reached, and replay what broke them as a test; then read every green with its fine print. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Experimental (unstable) feature:** a Kani feature that needs `-Z <feature>` (the same as `--unstable <feature>`); its options and output may change between versions. `kani --help` lists them.
- **Automatic harness / `autoharness`:** a harness Kani writes itself for a function: every argument from `kani::any()`, then the call. **Selected / skipped:** the functions that get one and those that don't; a **skip reason** says why.
- **Summary table** (`Autoharness Summary`): one row per selected function, successes first; **terse** output (parallel, each line tagged `Thread N:`) versus **regular** (`--output-format=regular`, one harness at a time, every check). `-j` caps the threads.
- **`--include-pattern` / `--exclude-pattern`:** regular expressions matched against the function's path with the crate name in front; exclude wins. **`--list`:** shows what would run without running it.
- **Instantiation:** the one concrete type Kani picks for a generic function, shown in its name (`not_equal::<i32>`).
- **`--bounded-arguments`** and the **"(bounded)"** marker: strings and slices of non-primitive elements, generated only up to a small size.
- **Contract:** `requires` (assumed on the way in) and `ensures` (checked on the way out); its automatic harness is a `#[kani::proof_for_contract]`.
- **Defaults of automatic harnesses:** a 60-second timeout and a loop bound of 20 (`--default-unwind`); the **reminder note** after a failure.
- **What a pass doesn't cover:** one instantiation, bounded sizes, slices of numbers capped, arguments never sharing storage (no **aliasing**), closures and raw pointers modelled simply. **`Manual Harness Summary`:** the hand-written harnesses' result in the same run.
- **Source coverage:** `--coverage` with `-Z source-coverage`; a **region** is a span `line:col - line:col`, `COVERED` or `UNCOVERED`.
- **Concrete playback:** `-Z concrete-playback` with `--concrete-playback=print` or `=inplace`; `concrete_vals` holds the bytes for each `kani::any()`; `cargo kani playback` runs the test.
- Restated, not new: proof harness, `kani::any()`, `kani::assume`, check, status, verdict, unwinding assertion, `kani::cover!`.

### Notation on screen
- **Code is real, short, and in JetBrains Mono with ligatures off,** so `!=`, `<=`, `>>=`, `&&` and `#[…]` look as typed. At most about ten lines in a panel; the coverage version of `estimate_size` (23 lines) is shown with its line numbers, scrolled to the lines being read.
- **Kani's output** keeps its own spacing and spelling (`VERIFICATION:- FAILED`, `Complete - 1 successfully verified functions, 2 failures, 3 total.`). Table rows are shown as printed, with runs of spaces shortened. `Thread N:` prefixes appear only in S3.2, where the slide is about them. The tab before `- Status:` is drawn as spaces.
- **Kani** is said "Kah-nee"; on screen it is always *Kani*. Commands are shown whole, with the orange padlock beside every `-Z`.
- **Mono rules:** write 1/2, never ½; use ⇒ (never ⟹) for "becomes" in captions.
- **Never more than ~4 lines of prose** beside a code or output panel. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the rest of this family of videos: near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours** (the series palette, `MCR/OUTLINE.md` §11), with a thin bar in each code line's gutter:
  - **the code under test** (`estimate_size`, `average`, `ratio`, …): blue #6aa9ff;
  - **nondeterministic values** (`kani::any()`, the input cloud) and **contracts** (`requires`, `ensures`): lilac #b39dff;
  - **proof harnesses** and Kani's own attributes and calls (`#[kani::proof]`, `kani::assume`): teal #5ec4b6.
- **Results:** green #5fd99a with ✓ (`SUCCESS`, `Success`, `SATISFIED`, `COVERED`); red #ff6b6b with ✗ (`FAILURE`, `Failure`); amber #ffbf5e with "?" for `UNCOVERED`, the only amber state in this video. The summary line `VERIFICATION:- SUCCESSFUL` / `FAILED` is the verdict stamp.
- **Assumptions and bounds** (`kani::assume`, the loop bound, the "(bounded)" sizes) are gold #ffbf5e: they narrow the cloud or cut a loop short. Gold and amber share a hex in the series palette; the "?" glyph marks amber (Appendix D).
- **Experimental `-Z` features** are orange #e08a5b with a small padlock. **Cover properties** (`kani::cover!`) are rose #ee8fd8.
- **Studio props** (tracks, the patch bay, the insert rack, the gate, tape and its counter, booths) are drawn in slate and warm grey line-art, so they never compete with the role colours; the role colours stay on the code and values that pass through them.

### Recurring elements
1. **The CBMC machine.** A slate-grey (#9aa3b5) box labelled CBMC: the harness and the code go in, a verdict stamp comes out. It never shows its insides. It multiplies into four small machines for parallel runs (S3.2), folds back to one (S3.3), and stays dark under `--list` (S4.2).
2. **The input cloud.** Every value of an argument's type as a lilac cloud flowing into the function; a counterexample is one red value picked out of it. Gold cuts it (`kani::assume`, S1.1, S9.3).
3. **The orange padlock.** Beside every `-Z` in every command, from S0.1 to S10.4.
4. **The three transport buttons.** ● *Write*, a level-meter needle for *Measure*, ▶ *Replay*, built on the title card (S0.2). One lights when its part of the video begins (S3.1, S9.1, S10.1), and all three return in the outro (S11.1).
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only. Nothing else is in the top-right corner while it is up.

### Running examples (all checked)
- **`estimate_size`**, the same function in every part of the video: first with a panic at 1023 (S0, S1, S3, S10.1), then a second version that asserts `x < 4096` up front and returns 4 at the corner case (S9).
- **The `sizes` crate:** `estimate_size`, `average(a, b) = (a + b) / 2`, `midpoint(a, b) = a / 2 + b / 2 + (a % 2 + b % 2) / 2`, `initial(name: &str) -> Option<char>`, with no harnesses (S0, S3, S4.2).
- **`lookup`** (a `&HashMap` argument, S4.1); **`not_equal<T: Eq>`** (S4.3); **`Point`** and **`Shape`** (S5.1); **`lt20`** and **`vec_len`** (S5.2); **`short_name`** (S5.3); **`ratio_plain`** and **`ratio`** (S6); **`digits`** and **`bit_count`** (S7); **`set_both`** and **`same_cell_twice`** (S8); **`verify_success`** (S9); **`check_estimate_size`** and the two-value `proof_harness` of crate `halves` (S10); a `kani::cover!` on the corner case (S10.4).

### Pause beats (4 s countdown ring each)
1. **S7.2, Which loop gets through?** `digits` divides a `u32` by 10 each turn; `bit_count` shifts a `u64` right by one each turn. Each loop is unrolled 20 times. Which function passes? *(`digits` passes: at most 9 turns for a `u32`. `bit_count` fails its unwinding check, because a `u64` can need 64 turns: `Failed Checks: unwinding assertion loop 0`. Kani's reminder note says the failure may be the bound, not a bug.)*
2. **S8.2, Two cells.** `set_both(a: &Cell<u32>, b: &Cell<u32>)` sets `a` to 1, `b` to 2, then asserts `a.get() == 1`. Can a caller make the assert fail? What will autoharness report? *(Autoharness reports `Success`: its arguments never share storage. A caller who passes the same cell twice makes the assert fail; a manual harness `same_cell_twice` shows it.)*
3. **S9.3, Narrow the assumption.** The harness's assumption becomes `kani::assume(x < 2048)`. Will verification still pass? Which region won't be reached? *(It still passes, `VERIFICATION:- SUCCESSFUL`; the only change in the report is ` * 20:20 - 20:21 UNCOVERED`, the `9` of `return 9;`, the `x >= 2048` branch.)*

---

## S0. Cold open (~1.2 min) *[pp. 58–60]*

**S0.1: Four functions, no harnesses**
- A small crate, `sizes`, with four public functions and no tests or harnesses: `estimate_size` sorts a number into five size classes; `average` and `midpoint` both find the middle of two numbers; `initial` returns the first character of a name.
- One command, `cargo kani autoharness -Z autoharness`. Kani selects three functions and skips `initial`, with a reason.
- It checks each for every input: `midpoint` passes, `average` and `estimate_size` fail. Two bugs, no harness written.
  ```rust
  pub fn estimate_size(x: u32) -> u32 { … }
  pub fn average(a: u32, b: u32) -> u32 { … }
  pub fn midpoint(a: u32, b: u32) -> u32 { … }
  pub fn initial(name: &str) -> Option<char> { … }
  ```
  ```
  Kani generated automatic harnesses for 3 function(s):
  | sizes | average           |
  | sizes | estimate_size     |
  | sizes | midpoint          |
  Kani did not generate automatic harnesses for 1 function(s).
  | sizes | initial          | Requires --bounded-arguments for argument(s) name: &str |
  …
  Autoharness Summary:
  | Crate | Selected Function | Kind of Automatic Harness | Verification Result |
  | sizes | midpoint          | #[kani::proof]            | Success             |
  | sizes | average           | #[kani::proof]            | Failure             |
  | sizes | estimate_size     | #[kani::proof]            | Failure             |
  …
  Complete - 1 successfully verified functions, 2 failures, 3 total.
  ```

*Voiceover (recorded, F01, 45.76 s; cues s1 18.24 · s2 25.12 · s3 30.72):*
> Here's a small Rust crate with four functions. estimate size sorts a number into one of five size classes. average and midpoint both find the middle of two numbers. And initial returns the first character of a name. There are no tests here, and no harnesses. {s1} Now run one command: cargo kani autoharness, with dash Z autoharness. {s2} Kani picks three of the four functions to check, and sets initial aside, with a reason. {s3} Then it checks each one for every possible input. midpoint passes. average fails, and so does estimate size. Kani wrote a harness for three functions, checked every input, and found two bugs. We didn't write a line.

*Animation, slide S0-1 · Four functions, no harnesses*
- **The device: a four-track session.** The editor panel holds the four blue functions; beside each, a horizontal track lane (*illustration*) with the function's name on its label strip and an empty take area. The labels light as they are named: on "estimate" (3.28 s), "average" (7.76 s), "midpoint" (8.48 s), "initial" (11.92 s). On "harnesses." (17.04 s) a grey caption *no tests · no harnesses* settles over the empty take areas.
- s1 (18.24 s): a terminal types `cargo kani autoharness -Z autoharness`; on "dash" (22.64 s) the orange padlock (recurring element 3) clips on beside `-Z autoharness`.
- s2 (25.12 s): on "three" (25.84 s) the record-arm buttons of three lanes light red, one after another. On "initial" (28.24 s) `initial`'s arm button greys out instead, and on "reason." (29.76 s) its skipped row slides in under its lane: `Requires --bounded-arguments for argument(s) name: &str`.
- s3 (30.72 s): on "every" (32.24 s) a lilac band (the input cloud, recurring element 2, drawn as a stream) runs along each armed lane as its take records. The takes close as they are named: `midpoint` green ✓ on "midpoint" (34.00 s), `average` red ✗ on "average" (35.52 s), `estimate_size` red ✗ on "estimate" (37.36 s). On "two" (43.12 s) the summary table and the `Complete` line print under the lanes; on "line." (45.12 s) the editor's empty space where a harness would go is outlined: *0 lines written*.

**S0.2: Write, Measure, Replay**
- A result is only half the story: which input broke `estimate_size`? Did `midpoint`'s checks reach every line?
- Three jobs: write the harnesses, measure how much code they reached, replay a failure as an ordinary test you can step through. Kani has a tool for each, and all three are experimental.
- Title: **Write, Measure, Replay**.

*Voiceover (recorded, F02, 28.64 s; cues s1 2.72 · s2 6.40 · s3 10.96 · s4 24.00):*
> But a result is only half the story. {s1} estimate size failed. Which input broke it? {s2} midpoint passed. But did its checks actually reach every line? {s3} That's three jobs. Write the harnesses. Measure how much of the code they reached. And replay a failure as an ordinary test you can step through. Kani has a tool for each of them, and all three are experimental. {s4} This video is about all three: write, measure, replay.

*Animation, slide S0-2 · Write, Measure, Replay*
- The summary table from S0-1, centred. On "half" (1.28 s) its *Verification Result* column is bracketed *the result*, and an empty column slides in beside it, headed *the rest*.
- s1 (2.72 s): on "Which" (4.72 s) a tag pins itself to `estimate_size`'s red row: *which input?* s2 (6.40 s): on "reach" (9.28 s) a second tag pins to `midpoint`'s green row: *did it reach every line?* The two tags fill the empty column.
- s3 (10.96 s): the table slides down and out. **The device: three transport buttons** (recurring element 4, *illustration*) on a slate tape-machine panel. On "Write" (12.48 s) ● lights red; on "Measure" (13.92 s) a level-meter needle swings up; on "replay" (16.32 s) ▶ lights green. On "experimental." (23.04 s) an orange padlock clips onto each button.
- s4 (24.00 s): the title builds under the buttons, one word per button: *Write* on "write," (26.32 s), *Measure* on "measure," (27.24 s), *Replay* on "replay." (27.88 s). No series line.

---

## S1. What to carry in (~0.7 min) *(a refresher; no source pages)*

**S1.1: What to carry in**
- **A proof harness is a test with every input:** `kani::any()` stands for every `u32` at once, so one call checks `estimate_size` for all four billion of them.
- **Assumptions narrow the cloud:** with `kani::assume(x < 4096)`, the inputs it rules out are never checked.
- **Reading a result:** each check gets a status, and one failure fails the harness. Here the panic is reachable, so the verdict is failed.
- **Proofs are bounded:** Kani unrolls each loop a fixed number of times; if that isn't enough, it says so with a failed unwinding assertion.
  ```rust
  #[kani::proof]
  fn check_estimate_size() {
      let x: u32 = kani::any();
      estimate_size(x);
  }
  ```
  ```
  Check 1: estimate_size.assertion.1
           - Status: FAILURE
           - Description: "Oh no, a failing corner case!"
  …
  VERIFICATION:- FAILED
  Verification failed for - check_estimate_size
  Complete - 0 successfully verified harnesses, 1 failures, 1 total.
  ```

*Voiceover (recorded, F03, 43.52 s; cues s1 2.72 · s2 14.28 · s3 24.12 · s4 32.40):*
> First, four things to carry in. {s1} A proof harness is a test with every input. kani any stands for every u-thirty-two at once, so this one call checks estimate size for all four billion of them. {s2} Assumptions narrow that cloud. With kani assume, x less than four thousand and ninety-six, inputs the assumption rules out are never checked. {s3} Each check gets a status, and one failure fails the harness. Here the panic is reachable, so the verdict is failed. {s4} And proofs are bounded. Kani unrolls each loop a fixed number of times. If that isn't enough, it says so with a failed unwinding assertion. It doesn't stay quiet.

*Animation, slide S1-1 · What to carry in*
- Four tiles in a 2×2; the one being read is at full brightness, the others at 40%. On "four" (0.72 s) the four empty tile frames draw on.
- s1 (2.72 s), *a test with every input*: the teal harness types in. On "any" (6.40 s) the lilac cloud (recurring element 2) rises from `kani::any()` and pours into a blue `estimate_size` box; on "four" (12.56 s) a counter beside it counts up to *4,294,967,296 values*, done by "them." (13.52 s).
- s2 (14.28 s), *assumptions narrow the cloud*: under the cloud, a number line `0 … u32::MAX`. On "assume," (17.48 s) the gold line `kani::assume(x < 4096);` slides in above the call; on "rules" (21.84 s) a gold fence drops on the number line at 4096 and everything to its right turns grey; on "never" (22.84 s) the grey part falls away.
- s3 (24.12 s), *reading a result*: on "status," (25.32 s) the three check lines print, `FAILURE` in red; on "failed." (31.36 s) the red verdict stamp (recurring element 1) and the `Complete` line.
- s4 (32.40 s), *proofs are bounded*: a loop body drawn as one block (*illustration*). On "unrolls" (34.76 s) the block copies itself to the right, one copy per beat; on "fixed" (36.08 s) the copies stop at a gold mark; on "enough," (38.32 s) a dashed copy outline shows past the mark, never filled; on "unwinding" (40.40 s) a red tag hangs on the mark, `unwinding assertion` ✗.

---

## S2. Experimental means `-Z` (~0.7 min) *[p. 57]*

**S2.1: Experimental means -Z**
- All three tools sit behind a flag, because they are experimental. Without it, Kani refuses; with it, the tool runs.
- Each tool has its own key: `-Z autoharness`; `--coverage` with `-Z source-coverage`; `--concrete-playback=…` with `-Z concrete-playback`.
- `-Z` is short for `--unstable`, and `kani --help` lists every feature (18 in Kani 0.68.0). Experimental options and output can change from one version to the next.
  ```
  $ cargo kani autoharness
  error: The `autoharness` subcommand is unstable and requires -Z autoharness
  ```

*Voiceover (recorded, F04, 43.68 s; cues s1 4.32 · s2 13.52 · s3 15.84 · s4 29.36):*
> All three tools sit behind a flag, because they're experimental. {s1} Ask for autoharness without it, and Kani refuses: the autoharness subcommand is unstable and requires dash Z autoharness. {s2} Add the flag, and it runs. {s3} The other two work the same way. Coverage is the coverage option, and its key is dash Z source-coverage. Concrete playback is the concrete playback option, and its key is dash Z concrete-playback. {s4} dash Z is short for dash dash unstable, and kani dash dash help lists every feature. The flag means you always know when you're using one, because experimental options and output can change from one version to the next.

*Animation, slide S2-1 · Experimental means -Z*
- **The device: a patch bay** (*illustration*). A slate panel with three jacks labelled *autoharness*, *coverage* and *concrete playback*, each with its lamp dark and the orange padlock beside it. On "flag," (1.68 s) a loose patch cable hangs beside the panel, its plug labelled `-Z`.
- s1 (4.32 s): the terminal types `cargo kani autoharness`; on "refuses:" (6.80 s) the first jack's lamp flickers red and the error prints in red, the words `requires -Z autoharness` underlined by "autoharness." (12.16 s).
- s2 (13.52 s): on "flag," (13.84 s) the cable springs across and plugs into the first jack, and `-Z autoharness` is appended to the command; on "runs." (15.00 s) the lamp turns green and the padlock opens.
- s3 (15.84 s): the other two jacks show the cables they would need, unplugged: on "Coverage" (17.84 s) `--coverage` + `-Z source-coverage`; on "Concrete" (22.96 s) `--concrete-playback=…` + `-Z concrete-playback`.
- s4 (29.36 s): on "unstable," (31.68 s) the cable's two ends are labelled `-Z <feature>` and `--unstable <feature>`. On "help" (34.16 s) a `kani --help` panel lists the values under `-Z, --unstable <UNSTABLE_FEATURE>` (`autoharness`, `concrete-playback`, `function-contracts`, `loop-contracts`, `quantifiers`, `source-coverage`, `stubbing`, `unstable-options`, … *18 in all*), the three of this video lit. On "change" (41.88 s) a grey caption: *options and output may change between versions*.

---

## S3. The harness Kani writes (~2.0 min) *[pp. 58–61, 76]*

**S3.1: The harness you would have written**
- The harness you'd write by hand for `estimate_size`: make an arbitrary `x`, call the function. Nothing in its shape is about `estimate_size`: for any function `f`, make each argument with `kani::any()`, then call `f`.
- So Kani writes it for you, for every function it can, and checks everything that can go wrong inside: panics, overflow, division by zero, bad memory access.
- The harnesses live inside Kani; your source doesn't change. `cargo kani autoharness -Z autoharness` for a package, `kani autoharness -Z autoharness file.rs` for one file.

*Voiceover (recorded, F05, 44.00 s; cues s1 6.96 · s2 16.88 · s3 30.24):*
> Here's the harness you'd write by hand for estimate size: make an arbitrary x, then call the function. {s1} Look at its shape. Nothing in it is really about estimate size. For any function f, make each argument with kani any, then call f. {s2} That's so predictable that Kani can write it for you. For every function it can, it makes one of these harnesses, and checks everything that can go wrong inside: panics, overflow, division by zero, bad memory access. {s3} These harnesses live inside Kani, and your source doesn't change. Use cargo kani autoharness for a package, or kani autoharness with a file name for one file. Either way, with dash Z autoharness.

*Animation, slide S3-1 · The harness you would have written*
- On "write" (1.16 s) the ● *Write* button (recurring element 4) lights in the corner, then dims. The teal `check_estimate_size` harness from S1.1 sits centre; on "arbitrary" (4.00 s) its `kani::any()` glows lilac, and on "call" (5.68 s) the call line brightens.
- s1 (6.96 s): **The device: a harness emptied into a preset.** On "Nothing" (8.32 s) the two parts that name this function, `x: u32` and `estimate_size`, drain to hollow dashed slots. On "any" (11.60 s) the slots refill with generic text, `let x = kani::any();` and `f(x);`, and the card's title becomes *for any f*.
- s2 (16.88 s): on "write" (18.72 s) the card shrinks into a preset button (*illustration*) on a slate strip. On "every" (20.08 s) the preset is recalled onto the three armed lanes from S0-1 (callback), a copy of the harness materialising beside each function. Four small check icons light in each copy as they are named: "panics," (25.96 s), "overflow," (26.88 s), "division" (27.52 s), "memory" (28.88 s).
- s3 (30.24 s): on "inside" (31.28 s) the three copies slide into a side panel of the CBMC machine (recurring element 1) labelled *inside Kani*; on "source" (32.88 s) the source panel stays exactly as it was, caption *your source doesn't change*. On "package," (36.80 s) `cargo kani autoharness -Z autoharness` prints, and on "file" (39.20 s) `kani autoharness -Z autoharness file.rs`, each with its padlock.

**S3.2: Output in three stages**
- **Before** anything runs: two tables, the selected functions and the skipped ones, each with a reason.
- **During:** the harnesses run in parallel, one checker per thread, so results arrive in any order; every line is tagged with its thread, and each harness prints a short verdict. `-j` caps the number of threads if memory runs out.
- **After:** the summary table, successes first, and one line with the totals. That table is the one to read.
  ```
  Thread 12: Autoharness: Checking function average against all possible inputs...
  Thread 12:
  VERIFICATION RESULT:
   ** 1 of 3 failed
  Failed Checks: attempt to add with overflow
   File: "src/lib.rs", line 24, in average

  VERIFICATION:- FAILED
  ```

*Voiceover (recorded, F06, 32.88 s; cues s1 2.64 · s2 10.08 · s3 25.60):*
> The output comes in three stages. {s1} Before anything runs, two tables: the functions Kani selected, and the ones it skipped, each with a reason. {s2} Then the harnesses run in parallel, one checker per thread, so results arrive in whatever order they finish. Every line is tagged with its thread, and each harness prints a short verdict. If memory runs out, dash j caps the number of threads. {s3} At the end comes the summary table, successes first, and one line with the totals. That table is the one to read.

*Animation, slide S3-2 · Output in three stages*
- **The device: the run's output as one long tape** (*illustration*), three screens wide, in three segments marked *before · during · after*, moving under a fixed window in the middle of the screen. A slim map of the whole tape runs along the bottom. On "three" (1.32 s) the map's three segments light in turn.
- **`uvTranslate`, its only use.** s1 (2.64 s): the window shows *before*. On "selected," (6.52 s) the selected table prints in it; on "skipped," (7.76 s) the skipped table, its reason column lit on "reason." (9.04 s).
- s2 (10.08 s): the tape slides one third to the left (`u` from 0 to −1/3 in about 0.8 s) and the window shows *during*: four small CBMC machines (recurring element 1) side by side. On "whatever" (15.04 s) result blocks drop out of them in a mixed order, each tagged `Thread 12:`, `Thread 1:`, `Thread 9:`; on "verdict." (20.40 s) `average`'s block reads `** 1 of 3 failed` … `VERIFICATION:- FAILED`. On "dash" (22.88 s) two of the four machines go dark: *`-j N` caps the threads*.
- s3 (25.60 s): the tape slides another third (`u` to −2/3) to *after*. On "summary" (26.64 s) the summary table prints; on "successes" (27.88 s) `midpoint`'s green row rises to the top; on "totals." (30.20 s) the `Complete` line. On "read." (32.32 s) the window's frame tightens round the table. The effect is off once the tape stops.

**S3.3: One at a time, in full**
- Add `--output-format=regular` to read one failure in full: the harnesses run one at a time, and each prints every check, as plain Kani does.
- `estimate_size`: check 1, status failure, "Oh no, a failing corner case!", at line 10. `average` fails a different check: `attempt to add with overflow`, because `a + b` is computed as a `u32` and two big `u32`s add up past the top of the range.
- `midpoint` halves first, so nothing overflows, and every check passes. Terse output is for scanning a crate; regular output is for reading one failure.
  ```
  Autoharness: Checking function estimate_size against all possible inputs...
  …
  Check 1: estimate_size.assertion.1
           - Status: FAILURE
           - Description: "Oh no, a failing corner case!"
           - Location: src/lib.rs:10:13 in function estimate_size
  ```
  `average`: `Check 1: average.assertion.1` … `"attempt to add with overflow"` … `src/lib.rs:24:5`. `midpoint`: `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`.

*Voiceover (recorded, F07, 42.08 s; cues s1 5.52 · s2 20.24 · s3 31.68 · s4 36.64):*
> When you want to read one failure in full, add output-format regular. {s1} Now the harnesses run one at a time, and each prints every check, the way plain Kani does. estimate size: check one, status failure, oh no, a failing corner case, at line ten. {s2} average fails a different check: attempt to add with overflow. a plus b is computed as a u-thirty-two, and two big u-thirty-twos add up past the top of the range. {s3} midpoint halves first, so nothing overflows, and every check passes. {s4} So the terse output is for scanning a crate, and regular output is for reading one failure.

*Animation, slide S3-3 · One at a time, in full*
- On "output-format" (2.96 s) `--output-format=regular` is appended to the command. s1 (5.52 s): on "one" (6.72 s) the four small CBMC machines from S3-2 fold into one (callback). The `estimate_size` block prints check by check: `Check 1` on "check" (13.36 s), `FAILURE` in red on "failure," (15.28 s), the description on "oh" (15.84 s), the location on "ten." (19.12 s).
- s2 (20.24 s): `average`'s check prints, `attempt to add with overflow` lit on "attempt" (22.24 s); on "plus" (24.56 s) `(a + b)` is underlined in its code. **The device: overflow as clipping.** On "two" (27.84 s) two level meters (*illustration*) labelled `a` and `b` stand near the top of a scale marked `u32::MAX`; a third meter, `a + b`, rises as their sum, and on "past" (29.84 s) it hits the top and its red clip lamp latches.
- s3 (31.68 s): on "halves" (32.16 s) the `a` and `b` meters drop to half height, relabelled `a / 2` and `b / 2`; the sum meter rises again and stops below the top. On "passes." (35.84 s) a green ✓ beside `midpoint` and its `** 0 of 13 failed`.
- s4 (36.64 s): two transport keys under two panels: on "terse" (37.04 s) ⏩ under the tagged thread blocks, *scan a crate*; on "regular" (39.76 s) ▶ under the regular block, *read one failure*.

---

## S4. Which functions get one (~2.0 min) *[pp. 62–67]*

**S4.1: Who's eligible**
- Every function defined in the crate being checked is a candidate: free functions, methods, trait implementations. Functions from dependencies are not.
- Each candidate goes through a row of checks in a fixed order: can it run outside compile time? Is it generic with no type that fits? Does it have a body? Does it match your filters? Can Kani make every argument?
- The first check it fails is its skip reason, usually an argument Kani can't make. The table says which argument, and why.
  ```
  | sizes  | initial | Requires --bounded-arguments for argument(s) name: &str |
  | shapes | lookup  | Missing Arbitrary implementation for argument(s) m: &std::collections::HashMap<u32, u32> |
  ```

*Voiceover (recorded, F08, 43.68 s; cues s1 1.68 · s2 12.24 · s3 27.12):*
> Which functions get a harness? {s1} Every function defined in the crate you're checking is a candidate: free functions, methods, trait implementations. Functions from your dependencies are not. {s2} Each candidate goes through a row of checks, in a fixed order. Can it run outside compile time? Is it generic, with no type that fits? Does it have a body? Does it match your filters? Can Kani make every one of its arguments? {s3} The first check a function fails is the reason it's skipped, and usually that's an argument Kani can't make. initial takes a string slice, which needs a flag. lookup takes a hash map, which has no Arbitrary implementation. The table tells you which argument, and why.

*Animation, slide S4-1 · Who's eligible*
- s1 (1.68 s): a box labelled *crate `sizes`* holds function chips; on "free" (5.80 s), "methods," (6.80 s) and "trait" (7.64 s) a chip of each kind lights. On "dependencies" (10.16 s) a second box outside it, greyed: *dependencies: not candidates*.
- s2 (12.24 s): **The device: a rack of five insert units wired in series** (*illustration*), like a studio's outboard chain. Each unit's label and LED come up as its question is asked: on "compile" (17.20 s) *compile time only?*; on "generic," (19.00 s) *generic, no type fits?*; on "body?" (21.76 s) *no body?*; on "filters?" (23.36 s) *filtered out?*; on "arguments?" (26.00 s) *an argument Kani can't make?*
- s3 (27.12 s): the chips run through the chain. On "fails" (28.40 s) the ones that pass all five drop into a *selected* bin at the end. On "initial" (33.52 s) `initial`'s chip passes four units and stops at the fifth, whose LED goes red; it drops into a *skipped* tray with its real row. On "lookup" (36.88 s) the same for `lookup`, with its row.
- On "argument," (42.24 s) the argument names in the two rows, `name: &str` and `m: &std::collections::HashMap<u32, u32>`, light.

**S4.2: Choosing by name**
- `--include-pattern` takes a regular expression; `'^sizes::average$'` selects `average` alone, and the other three are skipped with `Did not match provided filters`.
- The pattern is matched against the function's path with the crate name in front (`sizes::average`). There is an `--exclude-pattern` too; a function that matches both is excluded.
- `--list` prints the tables without running anything: the checker never starts.
  ```
  $ cargo kani autoharness -Z autoharness --include-pattern '^sizes::average$'
  …
  | sizes | estimate_size | Did not match provided filters |
  …
  Complete - 0 successfully verified functions, 1 failures, 1 total.
  ```

*Voiceover (recorded, F09, 32.48 s; cues s1 2.72 · s2 12.24 · s3 24.88):*
> You can also choose functions by name. {s1} include-pattern takes a regular expression, and this one selects average alone. The other three are skipped: did not match provided filters. {s2} The pattern is matched against the function's path, with the crate name in front: sizes, colon colon, average. There's an exclude-pattern too, and when a function matches both, exclude wins. {s3} And to see what would run without running anything, add dash dash list. It prints the tables, and the checker never starts.

*Animation, slide S4-2 · Choosing by name*
- **The device: solo and mute.** On "name." (1.76 s) the four function names stand as channel labels on a small console strip (*illustration*), each with an S and an M button.
- s1 (2.72 s): the command types with `--include-pattern '^sizes::average$'`. On "selects" (6.24 s) `average`'s S (solo) button lights; on "skipped:" (9.04 s) the other three channels dim and their rows print `Did not match provided filters`, then the `Complete` line.
- s2 (12.24 s): on "crate" (15.12 s) a faint `sizes::` slides in front of every channel label; on "colon" (17.52 s) the regex's `^sizes::` lines up over that prefix and `average$` over the name. On "exclude-pattern" (19.76 s) the M (mute) buttons are labelled `--exclude-pattern`; on "wins." (24.16 s) a channel with both S and M lit goes dark: *matches both? exclude wins.*
- s3 (24.88 s): on "list." (28.72 s) `--list` replaces the pattern; on "tables," (30.32 s) the selected and skipped tables print; on "never" (31.56 s) the CBMC machine (recurring element 1) beside them stays dark, its power lamp off: *what would run, without running it*.

**S4.3: Generics: one type, chosen for you**
- `not_equal` takes two values of any type `T: Eq` and panics if they are equal. Kani can only check concrete code, so it picks a type for `T`: it tries `i32` first, then `u32`, `usize`, `u8` and other common types, until one fits the bounds.
- `i32` fits. The harness checks `not_equal::<i32>`, finds two equal values, and the name in the table says which instantiation was checked.
- That is the only one checked: a pass for `i32` would say nothing about `u8`, `String` or a type of your own.
  ```rust
  pub fn not_equal<T: Eq>(x: T, y: T) {
      if x == y {
          panic!("x and y are equal");
      }
  }
  ```
  `Check 1: not_equal::<i32>.assertion.1` … `Status: FAILURE` … `"x and y are equal"`; summary row `| contract | not_equal::<i32> | #[kani::proof] | Failure |`.

*Voiceover (recorded, F10, 41.36 s; cues s1 10.08 · s2 23.12 · s3 34.00):*
> Generic functions need one more choice. not equal takes two values of any type T that implements E-Q, and panics if they're equal. {s1} Kani can only check concrete code, so it picks a type for T. It tries i-thirty-two first, then u-thirty-two, u-size, u-eight and other common types, until one fits the bounds. {s2} Here i-thirty-two fits. The harness checks not equal of i-thirty-two, finds two equal values, and the name in the table says which instantiation was checked. {s3} And that's the only one. A pass for i-thirty-two would tell you nothing about u-eight, or String, or a type of your own.

*Animation, slide S4-3 · Generics: one type, chosen for you*
- The code builds. On "T" (5.84 s) both `T`s light; on "E-Q," (7.04 s) the bound `Eq` lights; on "panics" (8.24 s) the `panic!` line.
- s1 (10.08 s): **The device: an audition line.** On "concrete" (11.20 s) an empty socket opens under `T`, keyed with the shape of `Eq` (*illustration*). On "i-thirty-two" (14.96 s) type cards queue up to it, each lighting as it is named: `i32`, `u32` on "u-thirty-two," (16.88 s), `usize` on "u-size," (18.08 s), `u8` on "u-eight" (18.96 s), then `i64`, `u64`, `f64`, `f32`, `bool`, `char` together on "other" (19.92 s). On "fits" (21.76 s) the socket's key shape pulses: only a type that implements `Eq` fits.
- s2 (23.12 s): on "fits." (24.48 s) the first card, `i32`, plugs into the socket with a click. On "checks" (25.92 s) the harness runs; on "equal" (29.12 s) two equal `i32` values meet in the `if` and the check prints red. On "name" (30.64 s) the summary row prints, and `::<i32>` in `not_equal::<i32>` is underlined.
- s3 (34.00 s): on "only" (34.56 s) the queue behind the plugged card fades. On "u-eight," (38.40 s) three blank tape reels appear on a shelf (*illustration*), labelled `not_equal::<u8>`, `not_equal::<String>`, `not_equal::<MyType>` (*for example*), each tagged *never recorded*.

---

## S5. What goes into it (~1.9 min) *[pp. 67–72]*

**S5.1: Values Kani can make**
- For a type that implements `Arbitrary`, like `u32`: `kani::any()`, every value at once. For a reference: Kani makes a value, keeps it alive for the whole harness, and passes a reference to it.
- Structs and enums need nothing from you: `Point` has private fields and no `derive`, and Kani still builds one, field by field; for an enum it picks a variant too.
- So `Point::manhattan` is checked for every point, and it overflows: two absolute values can add up past the top of an `i32`, and the absolute value of the smallest `i32` overflows as well.
  ```rust
  struct Point { x: i32, y: i32 }

  impl Point {
      pub fn manhattan(&self) -> i32 {
          self.x.abs() + self.y.abs()
      }
  }

  enum Shape { Circle(u32), Square(u32) }
  ```
  `Point::manhattan`: `** 2 of 14 failed`, `Failed Checks: attempt to add with overflow` (line 10) and `attempt to negate with overflow` (inside `abs`).

*Voiceover (recorded, F11, 43.12 s; cues s1 2.56 · s2 9.92 · s3 16.56 · s4 30.72):*
> So what goes into each harness? {s1} For a type that implements Arbitrary, like u-thirty-two, it's kani any: every value at once. {s2} For a reference, Kani makes a value, keeps it alive for the whole harness, and passes a reference to it. {s3} Structs and enums don't need anything from you. Point has private fields and no derive, and Kani still builds one, field by field, each field from its own cloud. For an enum, it picks a variant too. {s4} So manhattan gets checked for every point, and it overflows: two absolute values can add up past the top of an i-thirty-two. And the absolute value of the smallest i-thirty-two overflows as well.

*Animation, slide S5-1 · Values Kani can make*
- s1 (2.56 s): an argument slot `x: u32`; on "Arbitrary," (3.84 s) the word `Arbitrary` lights beside it; on "any:" (7.04 s) the lilac cloud fills the slot.
- s2 (9.92 s): a teal bar spans the screen: the harness, start to end. On "makes" (11.48 s) a lilac value box appears on it; on "alive" (12.80 s) the box's lifetime stretches to the bar's full width; on "passes" (14.72 s) an arrow labelled `&` runs from the box to the function's `&u32` slot.
- s3 (16.56 s): **The device: a struct filled from two separate sources.** The `Point` card, a small closed lock beside each private field. On "derive," (21.76 s) a dashed empty line above it where a `#[derive(Arbitrary)]` would go, labelled *not needed*. On "field" (24.24 s) field `x` fills from its own lilac cloud; on "field," (24.96 s) `y` fills from a second cloud; on "cloud." (26.80 s) both locks are still closed. On "enum," (28.36 s) the `Shape` card: a two-position selector flips between `Circle` and `Square` on "picks" (29.01 s), and the chosen variant's `u32` fills.
- s4 (30.72 s): `manhattan`'s line `self.x.abs() + self.y.abs()`; on "overflows:" (33.60 s) its `+` turns red; on "add" (36.24 s) `Failed Checks: attempt to add with overflow` prints. On "smallest" (40.48 s) a caption: *`i32::MIN.abs()` overflows too* (`attempt to negate with overflow`).

**S5.2: Vectors and slices of numbers**
- Vectors and slices of numbers get no length bound that you set.
- A `Vec<u8>` can be any length: assert it is shorter than 20, and Kani finds a longer one. A `&[u8]` behaves differently: the same assert passes.
- In this version a slice of numbers holds at most 16 elements, and the table doesn't mark it. When length matters, check what you were given.
  ```rust
  fn vec_len(v: Vec<u8>) { assert!(v.len() < 20); }   // Failure: assertion failed: v.len() < 20
  fn lt20(data: &[u8]) { assert!(data.len() < 20); }  // Success
  ```

*Voiceover (recorded, F12, 28.56 s; cues s1 4.24 · s2 12.08 · s3 16.72):*
> Vectors and slices of numbers get no length bound that you set. {s1} A vector of u-eight can be any length. Assert that it's shorter than twenty, and Kani finds a longer one: failure. {s2} A slice of u-eight behaves differently. The same assert passes. {s3} That's because, in this version, a slice of numbers holds at most sixteen elements, and the table doesn't mark it. A vector can be any length. So when length matters, check what you were given.

*Animation, slide S5-2 · Vectors and slices of numbers*
- **The device: two lengths of tape** (*illustration*). `Vec<u8>` is tape on an open reel, `&[u8]` tape in a closed cartridge. On "bound" (2.72 s) a caption: *no length you set*.
- s1 (4.24 s): on "any" (5.96 s) the open reel unspools tape to the right, its cells numbered. On "Assert" (7.04 s) `assert!(v.len() < 20)` and a gold mark at cell 20; on "longer" (9.84 s) the tape runs on past the mark; on "failure." (11.04 s) red ✗, `assertion failed: v.len() < 20`.
- s2 (12.08 s): on "slice" (12.16 s) the cartridge's tape pulls out and stops short of the mark; on "passes." (15.68 s) the same assert, green ✓.
- s3 (16.72 s): on "sixteen" (20.56 s) the cartridge's tape end shows at cell 16, labelled *16*. On "mark" (22.80 s) its real summary row prints, `#[kani::proof]` with an empty dashed slot where a marker would be: *no marker*. On "check" (27.28 s) a caption: *this version: slices of numbers hold at most 16 elements · a `Vec` can be any length*.

**S5.3: Strings: opt in, and know the bound**
- A function that takes a string slice is skipped unless you opt in with `--bounded-arguments`; then `initial` gets a harness, and its row is marked "(bounded)".
- Bounded means small: strings up to 4 bytes, slices of other types up to 16 elements. `short_name` asserts its name is at most 4 bytes, and passes, because no longer string was tried.
- The note under the table says so: results only hold up to the bounds. Strings are capped low because reasoning about UTF-8 is expensive.
  ```
  | bounded | flags             | #[kani::proof] (bounded)  | Success             |
  | bounded | initial           | #[kani::proof] (bounded)  | Success             |
  | bounded | short_name        | #[kani::proof] (bounded)  | Success             |
  …
  Note: harnesses marked "(bounded)" use bounded nondeterministic values for some arguments (--bounded-arguments);
  their verification results only hold up to the bounds, i.e., bugs that require larger input values may be missed.
  ```

*Voiceover (recorded, F13, 40.72 s; cues s1 2.08 · s2 6.40 · s3 12.88 · s4 27.36):*
> Strings are different again. {s1} A function that takes a string slice is skipped, unless you opt in. {s2} Pass bounded-arguments, and initial gets a harness. Its row in the table is marked bounded. {s3} Bounded means small. Strings get up to four bytes, and slices of other types up to sixteen elements. short name asserts that its name is at most four bytes long, and it passes, because no longer string was ever tried. {s4} The note under the table says so: the results only hold up to the bounds. A bounded green means there's no bug in anything this small. Strings are capped low because reasoning about U-T-F eight is expensive.

*Animation, slide S5-3 · Strings: opt in, and know the bound*
- s1 (2.08 s): `initial`'s row in the skipped tray from S4-1 (callback), its reason `Requires --bounded-arguments …` lit on "skipped," (4.16 s).
- s2 (6.40 s): on "bounded-arguments," (6.80 s) the flag is typed into the command; on "initial" (8.24 s) the row lifts out of the tray into the selected table; on "bounded." (11.84 s) its *Kind* cell reads `#[kani::proof] (bounded)`, the `(bounded)` tag in gold.
- s3 (12.88 s): **The device: strings sorted by length under a gold lid.** Example strings (*for example*) stand in columns by byte length, `""`, `"a"`, `"ab"`, `"abc"`, `"abcd"`; on "four" (15.84 s) a gold lid closes over column 4, and the columns to its right are drawn empty. On "sixteen" (18.48 s) a second, narrower row of columns for slices, lidded at 16. On "short" (20.48 s) `short_name` with `assert!(name.len() <= 4);`; on "passes," (24.56 s) green ✓; on "longer" (25.44 s) the empty columns past the lid get a grey label: *never tried*.
- s4 (27.36 s): on "note" (27.60 s) the two-line note prints in grey under the table; on "small." (35.52 s) a caption: *bounded green: no bug in anything this small*. On "U-T-F" (38.64 s) a small `UTF-8` tag hangs on the 4-byte lid.

---

## S6. Contracts (~1.4 min) *[pp. 59, 73, 75]*

**S6.1: Contracts: assumed in, checked out**
- If a function has a contract, its automatic harness checks the contract. `ratio_plain`, with no contract, fails: its harness tries every `d`, including zero.
- `ratio` is the same function with a contract: it requires `d != 0` and ensures the result is at most `n`. Kani says it is checking `ratio`'s contract; the precondition is assumed on the way in, the postcondition checked on the way out, and every check passes.
- In the table its harness is a `#[kani::proof_for_contract]`. `-Z autoharness` turns on function contracts and loop contracts by itself.
  ```rust
  pub fn ratio_plain(n: u32, d: u32) -> u32 {
      n / d
  }

  #[kani::requires(d != 0)]
  #[kani::ensures(|r: &u32| *r <= n)]
  pub fn ratio(n: u32, d: u32) -> u32 {
      n / d
  }
  ```
  ```
  Autoharness: Checking function ratio's contract against all possible inputs...
  …
  | contract | ratio             | #[kani::proof_for_contract] | Success |
  | contract | ratio_plain       | #[kani::proof]              | Failure |
  ```
  `ratio_plain`: `Check 1: ratio_plain.assertion.1` … `Status: FAILURE` … `"attempt to divide by zero"`.

*Voiceover (recorded, F14, 47.68 s; cues s1 4.80 · s2 16.40 · s3 36.96):*
> If a function has a contract, its automatic harness checks the contract. {s1} Here's ratio plain: n divided by d, with no contract. Its harness tries every d, including zero, and fails: attempt to divide by zero. {s2} ratio is the same function with a contract. It requires that d is not zero, and ensures the result is at most n. Now Kani says it's checking ratio's contract. The precondition is assumed on the way in, so zero never reaches the division. The postcondition is checked on the way out, and every check passes. {s3} In the table, ratio's harness is a proof for contract. And dash Z autoharness turns on function contracts and loop contracts by itself, so you don't need those flags.

*Animation, slide S6-1 · Contracts: assumed in, checked out*
- s1 (4.80 s): `ratio_plain` in blue. On "every" (10.72 s) the lilac cloud of `d` flows into `n / d`; on "zero," (12.08 s) the `0` in the cloud turns red; on "fails:" (12.88 s) the check prints, `attempt to divide by zero` in red.
- s2 (16.40 s): `ratio`, with its lilac contract card. **The device: a gate on the way in, a meter on the way out** (*illustration*). On "requires" (19.68 s) a noise gate sits at the function's input, its threshold labelled `d != 0`; on "ensures" (21.76 s) an output meter with a line at `n` sits at its return. On "checking" (25.96 s) the terminal line `Checking function ratio's contract …` prints.
- On "assumed" (28.80 s) the cloud reaches the gate: the gate stays shut for `0` and opens for everything else, so `0` never reaches `n / d`. On "checked" (33.76 s) each result lands on the output meter, all of them under the `n` line; on "passes." (35.84 s) `VERIFICATION:- SUCCESSFUL`.
- s3 (36.96 s): on "proof" (39.12 s) the two summary rows print, `#[kani::proof_for_contract]` lit. On "function" (43.12 s) and "loop" (44.32 s) two small lamps, *function contracts* and *loop contracts*, light along the `-Z autoharness` cable from S2-1 (callback).

**S6.2: Assumed means trusted**
- Whatever you write in `requires` is assumed, not checked. Here that's fine: `d != 0` is exactly what the division needs.
- Make it stronger than needed, say `d > 100`, and the harness still passes; every `d` from 1 to 100, values a real caller could pass, was never tried. A precondition that is too strong hides inputs.
- Autoharness doesn't read the safety rules in an `unsafe` function's doc comments: if callers have obligations, write them as `requires`.

*Voiceover (recorded, F15, 36.00 s; cues s1 5.68 · s2 10.88 · s3 17.92 · s4 27.68):*
> There's a catch. Whatever you write in requires is assumed, not checked. {s1} Here that's fine. d is not zero is exactly what the division needs. {s2} But make the precondition stronger than it needs to be, say d greater than a hundred, and the harness still passes. {s3} Every d from one to a hundred is a value a real caller could pass, and none of them was tried. A precondition that's too strong hides inputs. {s4} And autoharness doesn't read the safety rules in an unsafe function's doc comments. If callers have obligations, write them as requires.

*Animation, slide S6-2 · Assumed means trusted*
- The gate from S6-1 (callback). On "assumed," (3.28 s) its rim turns gold, labelled *assumed, not checked*.
- s1 (5.68 s): on "exactly" (8.64 s) a short number line under the gate shows its threshold sitting just past 0: only `0` is held back.
- s2 (10.88 s): **The device: the gate's threshold knob turned too far.** On "stronger" (12.00 s) the knob turns; on "hundred," (15.04 s) it reads `d > 100` and the contract line retypes as `requires(d > 100)` (*for example*); on "passes." (16.80 s) the verdict is still green.
- s3 (17.92 s): on "one" (18.88 s) the band `1 … 100` on the number line lights amber; on "caller" (20.96 s) a stream of caller values in that band (*illustration*) meets the shut gate and turns back; on "tried." (23.04 s) the band is labelled *never tried*. On "hides" (26.00 s) the band dims behind the green verdict.
- s4 (27.68 s): an `unsafe fn` with a grey `/// # Safety` doc comment (*for example*). On "doc" (31.40 s) the comment is struck through, *not read*; on "requires." (35.40 s) its rule lifts out and sets as a lilac `requires` line above the function.

---

## S7. 60 seconds, 20 rounds (~1.9 min) *[pp. 76–77]*

**S7.1: Two limits on every automatic harness**
- Every automatic harness runs under two limits, so one slow function can't hold up the rest: a 60-second timeout, and a loop bound of 20 (each loop unrolled at most 20 times).
- Unwinding checks stay on: a loop that needs more turns fails, instead of being quietly cut short.
- Harnesses you wrote yourself, checked in the same run, keep the limits they'd have anyway. To change the loop bound, pass `--default-unwind`; the timeout option is itself unstable, so changing it also needs `-Z unstable-options`.
  ```
  error: The `--harness-timeout` option is unstable and requires `-Z unstable-options` to be used.
  ```

*Voiceover (recorded, F16, 35.52 s; cues s1 6.24 · s2 8.48 · s3 20.32 · s4 25.52):*
> Every automatic harness runs under two limits, so that one slow function can't hold up the rest. {s1} A timeout of sixty seconds. {s2} And a loop bound of twenty: each loop is unrolled at most twenty times. Unwinding checks stay on, so a loop that needs more turns fails, instead of being quietly cut short. {s3} Harnesses you wrote yourself, checked in the same run, keep the limits they'd have anyway. {s4} To change the loop bound, pass default-unwind. The timeout option is itself unstable, so changing it needs dash Z unstable-options as well.

*Animation, slide S7-1 · Two limits on every automatic harness*
- A teal automatic-harness card (the preset copy from S3-1, callback) beside the CBMC machine.
- **The device: two displays clipped onto the harness** (*illustration*). s1 (6.24 s): on "sixty" (7.12 s) a red seven-segment display labelled *timeout* clips onto the card, reading `1:00`. s2 (8.48 s): on "twenty:" (9.76 s) a tape counter labelled *loop bound* clips on beside it, reading `020`.
- On "Unwinding" (13.76 s) a small lamp under the counter lights: *unwinding checks: on*; on "fails," (17.20 s) its legend adds *more turns needed ⇒ FAILURE*.
- s3 (20.32 s): a second teal card, `#[kani::proof]`, a harness you wrote; on "yourself," (21.20 s) it shows bare clips with no displays; on "anyway." (24.60 s) caption *its usual limits*.
- s4 (25.52 s): on "default-unwind." (27.36 s) `--default-unwind N` is typed and the counter's wheels roll; on "unstable," (30.72 s) `--harness-timeout` brings up the real error line; on "unstable-options" (33.60 s) a second orange padlock, `-Z unstable-options`, clips beside the first.

**S7.2: Pause: which loop gets through?**
- Your turn. `digits` counts the decimal digits of a `u32`, dividing by ten each time round. `bit_count` counts the one bits of a `u64`, shifting right by one each time. Each loop is unrolled 20 times. Which function passes?
- Pause (4 s countdown).
- `digits` passes: a `u32` has at most ten digits, so its loop turns at most nine times. `bit_count` fails its unwinding assertion: a `u64` can need 64 turns. Kani prints a reminder under the table: the failure may be the bound, not a bug.
  ```rust
  pub fn digits(mut n: u32) -> u32 {
      let mut count = 1;
      while n >= 10 {
          n /= 10;
          count += 1;
      }
      count
  }

  pub fn bit_count(mut n: u64) -> u32 {
      let mut count = 0;
      while n != 0 {
          count += (n & 1) as u32;
          n >>= 1;
      }
      count
  }
  ```
  ```
  | loops | digits            | #[kani::proof]            | Success             |
  | loops | bit_count         | #[kani::proof]            | Failure             |
  Note that `kani autoharness` sets default --harness-timeout of 60s and --default-unwind of 20.
  If verification failed because of timing out or too low of an unwinding bound, try passing larger values for these arguments (or, if possible, writing a loop contract).
  Complete - 1 successfully verified functions, 1 failures, 2 total.
  ```
  `bit_count`: `Failed Checks: unwinding assertion loop 0` / `File: "loops.rs", line 12, in bit_count`.

*Voiceover (recorded, F17, 49.63 s; cues s1 21.55 · s2 21.55 · s3 35.98; pause 17.55–21.55 s):*
> Your turn. digits counts the decimal digits of a u-thirty-two, dividing by ten each time round. bit count counts the one bits of a u-sixty-four, shifting right by one each time. Each loop is unrolled twenty times. Which function passes? {s1} `<gap 4>` {s2} digits passes. A u-thirty-two has at most ten digits, so its loop turns at most nine times. bit count fails its unwinding assertion, because a u-sixty-four can need sixty-four turns. {s3} And Kani prints a reminder under the table: automatic harnesses run with a sixty-second timeout and an unwinding bound of twenty. This failure isn't a bug in bit count. It's the bound, and Kani says so.

*Animation, slide S7-2 · Pause: which loop gets through?* (pause beat 1)
- The two functions side by side. On "dividing" (4.72 s) `n /= 10` lights; on "shifting" (10.76 s) `n >>= 1`.
- **The device: each loop as a tape loop with white leader at its end** (*illustration*). Under each function, a short loop of tape whose turns are the loop's turns, and a strip of white leader spliced in where the loop exits. On "unrolled" (14.08 s) each gets the tape counter from S7-1 (callback), set to `020`. On "passes?" (16.72 s) the question card: *Each loop is unrolled 20 times. Which function passes?*
- **Pause (17.55–21.55 s):** the countdown ring runs top-right; nothing else moves.
- s2 (21.55 s): `digits`' tape runs; on "nine" (27.87 s) its leader passes the head at turn 9, well inside 20: green ✓ `Success`. On "bit" (29.39 s) `bit_count`'s tape runs to 20 with no leader in sight: red, `Failed Checks: unwinding assertion loop 0`; on "sixty-four" (33.99 s) the rest of its tape is drawn faint out to turn 64, the leader at its end.
- s3 (35.98 s): on "reminder" (37.03 s) the two-line note prints under the table; on "bound," (47.59 s) its words *too low of an unwinding bound* light.

**S7.3: Raise the bound**
- With `--default-unwind 65`, both functions pass and the reminder is gone.
- Why not 64? Sixty-four turns need a sixty-fifth unrolling to see the loop end; with 64, `bit_count` still fails.
- Kani never quietly stops at the bound: a loop that needs more turns fails its unwinding check, so a green result means every turn was checked.
  ```
  $ kani autoharness -Z autoharness loops.rs --default-unwind 65
  …
  Complete - 2 successfully verified functions, 0 failures, 2 total.
  ```

*Voiceover (recorded, F18, 26.08 s; cues s1 1.36 · s2 7.52 · s3 16.80):*
> So raise the bound. {s1} With default-unwind sixty-five, both functions pass, and the reminder is gone. {s2} Why not sixty-four? Sixty-four turns need a sixty-fifth unrolling to see the loop end. With sixty-four, bit count still fails. {s3} Kani never quietly stops at the bound. A loop that needs more turns fails its unwinding check, so a green result means every turn was checked.

*Animation, slide S7-3 · Raise the bound*
- s1 (1.36 s): on "sixty-five," (3.12 s) `--default-unwind 65` is appended and the counter rolls to `065`; on "both" (4.24 s) `bit_count`'s tape (callback S7-2) runs on and its leader passes the head: both rows green. On "gone." (6.56 s) the reminder note fades and the `Complete` line prints.
- s2 (7.52 s): **The device: a jog wheel** (*illustration*) beside the tape head, scrubbing `bit_count`'s tape one turn per click. On "Sixty-four" (9.20 s) turn 64 sits under the head; on "sixty-fifth" (10.64 s) one more click brings the leader under it: *the 65th unrolling sees the loop end*. On "sixty-four," (13.84 s) the counter is set back to `064` and the jog wheel stops one click short, tape under the head; on "fails." (15.76 s) red ✗.
- s3 (16.80 s): on "never" (17.20 s) the counter returns to `065`. On "green" (23.64 s) the green row; on "every" (24.80 s) the 65 turns tick past the head in a quick run, each a small green tick.

---

## S8. What green promises (~1.7 min) *[pp. 77–81]*

**S8.1: The fine print on a green row**
- `Success` means no check failed for any input the harness generated. The word that matters is *generated*.
- Limits already met in this video: one instantiation of each generic function; bounded strings and slices; slices of numbers capped at 16.
- Quieter ones: arguments never share storage; closures are modelled as returning anything and changing nothing; raw pointers are always aligned and never dangling. Green means none of the inputs Kani made breaks it; the question is always which inputs Kani made.

*Voiceover (recorded, F19, 38.88 s; cues s1 2.80 · s2 10.16 · s3 20.48):*
> So what does a green row promise? {s1} Success means no check failed for any input the harness generated. The word that matters is generated. {s2} Some limits you've already met. One instantiation of each generic function. Bounded strings and slices. And slices of numbers capped at sixteen. {s3} Others are quieter. Arguments never share storage. Closures are modelled as returning anything and changing nothing. Raw pointers are always aligned and never dangling. Green means none of the inputs Kani made breaks it. The question is always which inputs Kani made.

*Animation, slide S8-1 · The fine print on a green row*
- **`exposure`, its only use.** The green `midpoint` row from S0-1, magnified. On "row" (1.44 s) it is overexposed by about two stops: a white-green glare, and the faint print around it can't be read.
- s1 (2.80 s): on "Success" (2.80 s) the definition types under the row, *no check failed for any input the harness generated*. On "generated." (6.44 s) the exposure eases back to 0 over about a second, the glare clears, and the word *generated* stays lit; on "generated." (8.88 s) it is underlined.
- s2 (10.16 s): the fine print turns out to be cards round the row, each coming up as it is named, each carrying a small picture from earlier in the video (callbacks): on "One" (12.16 s) *one instantiation* (the plugged `i32` card, S4-3); on "Bounded" (15.36 s) *(bounded)* (the gold lid, S5-3); on "sixteen." (19.44 s) *slices of numbers: ≤ 16* (the cartridge, S5-2).
- s3 (20.48 s): new cards: on "Arguments" (22.32 s) *arguments never share storage* (two separate boxes); on "Closures" (24.64 s) *closures: return anything, change nothing*; on "Raw" (28.56 s) *raw pointers: aligned, never dangling*. On "made." (38.32 s) the cards dim and *generated* remains.

**S8.2: Pause: two cells**
- A function that takes two references to cells: it sets `a` to 1, sets `b` to 2, and asserts that `a` still holds 1. Can a caller make this assert fail? What will autoharness report?
- Pause (4 s countdown).
- Autoharness reports success: its harness gives `a` and `b` a cell each, so writing to `b` never touches `a`.
  ```rust
  use std::cell::Cell;

  pub fn set_both(a: &Cell<u32>, b: &Cell<u32>) {
      a.set(1);
      b.set(2);
      assert!(a.get() == 1);
  }
  ```
  ```
  | alias | set_both          | #[kani::proof]            | Success             |
  ```

*Voiceover (recorded, F20, 27.08 s; cues s1 18.52 · s2 18.52; pause 14.52–18.52 s):*
> Here's a function that takes two references to cells. It sets a to one, sets b to two, and asserts that a still holds one. Can a caller make this assert fail? And what will autoharness report? {s1} `<gap 4>` {s2} Autoharness reports success. Its harness gives a and b a cell each, so writing to b never touches a.

*Animation, slide S8-2 · Pause: two cells* (pause beat 2)
- `set_both` alone on screen, no manual harness. Its lines light as read: `a.set(1)` on "a" (4.16 s), `b.set(2)` on "b" (5.68 s), the assert on "asserts" (7.04 s).
- On "fail?" (11.36 s) the question card: *Can a caller make this assert fail? What will autoharness report?*; on "report?" (14.04 s) its second line completes.
- **Pause (14.52–18.52 s):** the countdown ring runs top-right; nothing else moves.
- s2 (18.52 s): on "success." (20.12 s) the autoharness row prints, `Success` in green. **The device: two isolation booths** (*illustration*). On "cell" (23.16 s) `a` and `b` each stand in its own booth, one cell inside each, glass between them. On "writing" (24.44 s) `2` is written into `b`'s booth; on "touches" (25.88 s) `a`'s booth still shows `1`, and the assert gets a ✓.

**S8.3: The caller Kani didn't imagine**
- A caller can pass the same cell twice. Then `a` and `b` point at one cell: `a.set(1)` writes 1, `b.set(2)` overwrites it with 2, and the assert fails.
- Write that caller as a harness of your own, `same_cell_twice`. Run the same command and you get two summaries: your harness fails, the automatic one still says success.
- Autoharness never passes the same thing twice; real callers can. An automatic harness is a fast first pass; the harness you write is where you say what callers really do.
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  fn same_cell_twice() {
      let c = Cell::new(0);
      set_both(&c, &c);
  }
  ```
  ```
  Manual Harness Summary:
  Verification failed for - same_cell_twice
  Complete - 0 successfully verified harnesses, 1 failures, 1 total.

  Autoharness Summary:
  | alias | set_both          | #[kani::proof]            | Success             |
  Complete - 1 successfully verified functions, 0 failures, 1 total.
  ```
  The manual failure: `Failed Checks: assertion failed: a.get() == 1` / `File: "alias.rs", line 6, in set_both`.

*Voiceover (recorded, F21, 37.52 s; cues s1 3.28 · s2 13.60 · s3 18.32 · s4 25.44):*
> But a caller can pass the same cell twice. {s1} Then a and b point at one cell. a dot set one writes one, b dot set two overwrites it with two, and the assert fails. {s2} So write that caller as a harness of your own: same cell twice. {s3} Run the same command, and you get two summaries. Your harness fails, and the automatic one still says success. {s4} Autoharness never passes the same thing twice; real callers can. An automatic harness is a fast first pass. The harness you write is where you say what callers really do.

*Animation, slide S8-3 · The caller Kani didn't imagine*
- The booths from S8-2 (callback). On "same" (1.44 s) the glass between them slides away: one room, one cell `c`, with both arrows, `a` and `b`, pointing into it. In studio terms, bleed: two inputs in one room.
- s1 (3.28 s): on "set" (6.72 s) `a.set(1)` writes `1` into `c`. **`filmBurn`, its only use.** On "overwrites" (10.08 s) `b`'s write burns through the `1` from its centre outward (progress 0 → 1 in about a second), and `2` shows underneath. On "fails." (12.40 s) the assert line turns red ✗.
- s2 (13.60 s): on "own:" (15.68 s) the teal `same_cell_twice` harness types in under the function.
- s3 (18.32 s): on "two" (20.08 s) the terminal prints the two summaries, the manual block above the automatic one. On "fails," (21.92 s) the manual block's `Verification failed for - same_cell_twice` lights red; on "success." (24.32 s) the green autoharness row below it lights.
- s4 (25.44 s): on "first" (32.40 s) a caption under the green row, *automatic: a fast first pass*; on "really" (36.64 s) one under the red block, *your harness: what callers really do*.

---

## S9. Coverage (~1.8 min) *[p. 83]*

**S9.1: A green that may not mean much**
- A second version of `estimate_size`: it asserts `x < 4096` up front, and the corner case now returns 4 instead of panicking. Its harness assumes `x < 4096` and checks that the result is under 10. It passes.
- But a pass only covers the code the harness reached. If someone narrows the assumption later, or the function grows a new branch, the harness can stay green while part of the code goes unchecked.
- So ask for coverage: `cargo kani --coverage -Z source-coverage --harness verify_success`.
  ```rust
  fn estimate_size(x: u32) -> u32 {
      assert!(x < 4096);

      if x < 256 {
          if x < 128 {
              return 1;
          } else {
              return 3;
          }
      } else if x < 1024 {
          if x > 1022 {
              return 4;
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

  #[cfg(kani)]
  #[kani::proof]
  fn verify_success() {
      let x: u32 = kani::any();
      kani::assume(x < 4096);
      let y = estimate_size(x);
      assert!(y < 10);
  }
  ```

*Voiceover (recorded, F22, 41.12 s; cues s1 19.52 · s2 20.88 · s3 32.96):*
> Now, measuring. Here's a second version of estimate size. It asserts that x is below four thousand and ninety-six up front, and the corner case now returns four instead of panicking. The harness assumes x is below four thousand and ninety-six, and checks that the result is under ten. {s1} It passes. {s2} But a pass only covers the code the harness reached. If someone narrows the assumption later, or the function grows a new branch, the harness can stay green while part of the code goes unchecked. {s3} So ask Kani for coverage: cargo kani with the coverage option, dash Z source-coverage, and the harness name.

*Animation, slide S9-1 · A green that may not mean much*
- On "measuring." (0.80 s) the *Measure* needle (recurring element 4) swings up in the corner, then rests. The second `estimate_size` (blue, line numbers on) and `verify_success` (teal, gold `assume`). On "asserts" (5.00 s) `assert!(x < 4096);` lights; on "four" (10.80 s) `return 4;` lights, with a small grey *was a panic*; on "assumes" (13.56 s) the gold line; on "ten." (18.64 s) `assert!(y < 10);`.
- s1 (19.52 s): on "passes." (19.96 s) the green verdict, `VERIFICATION:- SUCCESSFUL`.
- s2 (20.88 s): **The device: the function as a routing diagram** (*illustration*). The nested `if`s redraw as signal paths branching from one input to six outputs, `1`, `3`, `4`, `5`, `7`, `9`. On "reached." (23.28 s) lilac signal flows down every path and lights all six outputs. On "grows" (27.20 s) a seventh path sprouts, dashed (*a new branch, for example*), and no signal reaches it; on "green" (29.76 s) the verdict stays green; on "unchecked." (31.68 s) the dark path gets an amber "?".
- s3 (32.96 s): on "coverage:" (34.16 s) the command types with its padlock; on "name." (40.56 s) `verify_success` in it is underlined.

**S9.2: Reading the coverage report**
- Kani verifies the harness, then prints the coverage: a list of regions, grouped by function.
- Each region names a span of source, from line and column to line and column, marked covered when some input reached it. `20:20 - 20:21` is exactly one character: the `9` in `return 9;`. Here every region was reached.
- The same results are also saved under the target directory.
  ```
  Source-based code coverage results:

  src/lib.rs (estimate_size)
   * 1:1 - 4:15 COVERED
   * 5:12 - 5:19 COVERED
   …
   * 18:20 - 18:21 COVERED
   * 20:20 - 20:21 COVERED
   * 23:1 - 23:2 COVERED

  src/lib.rs (verify_success)
   * 27:1 - 32:2 COVERED
  ```
  then `[info] Coverage results saved to …/target/kani/…/kanicov_…`.

*Voiceover (recorded, F23, 28.24 s; cues s1 3.68 · s2 6.72 · s3 24.88):*
> Kani verifies the harness, and then prints the coverage. {s1} It's a list of regions, grouped by function. {s2} Each region names a span of source, from a line and column to a line and column, and it's marked covered when some input reached it. Twenty, twenty to twenty, twenty-one is exactly one character: the nine in return nine. Here, every region was reached. {s3} The same results are also saved under the target directory.

*Animation, slide S9-2 · Reading the coverage report*
- On "verifies" (0.40 s) `** 0 of 2 failed` and `VERIFICATION:- SUCCESSFUL` print small; on "coverage." (2.64 s) the heading `Source-based code coverage results:`.
- s1 (3.68 s): on "regions," (4.32 s) the region rows print; on "function." (5.68 s) they group under `src/lib.rs (estimate_size)` and `src/lib.rs (verify_success)`.
- s2 (6.72 s): **The device: coordinates that land on characters.** The code panel on the left gains line numbers down its edge and column numbers along its top. On "line" (9.44 s) a horizontal guide runs out from a line number; on "column" (9.84 s) a vertical guide drops from a column; on "covered" (12.56 s) each `COVERED` row draws a green underline under exactly the span it names, in quick order.
- On "Twenty," (15.12 s) the row `20:20 - 20:21` lifts out of the report; on "twenty" (16.04 s) the guides cross at line 20, column 20; on "twenty-one" (17.04 s) the vertical guide steps to column 21. On "nine" (20.40 s) the single character between them, the `9` of `return 9;`, lights. On "every" (23.12 s) all the underlines glow together.
- s3 (24.88 s): on "saved" (26.24 s) the grey `[info] Coverage results saved to …` line prints under the report.

**S9.3: Pause: narrow the assumption**
- Narrow the assumption: `kani::assume(x < 2048)` instead of 4096.
- Will verification still pass? Which region won't be reached?
- Pause (4 s countdown).

*Voiceover (recorded, F24, 15.07 s; cues s1 2.24 · s2 10.80; pause 11.08–15.07 s):*
> Now narrow the assumption. {s1} x below twenty forty-eight, instead of four thousand and ninety-six. Will verification still pass? And which region won't be reached? {s2} `<gap 4>`

*Animation, slide S9-3 · Pause: narrow the assumption* (pause beat 3)
- On "narrow" (0.56 s) the gold `kani::assume(x < 4096);` lights in the harness.
- s1 (2.24 s): **The device: the cloud's edge pulled back by a retyped number.** Under the harness, the lilac cloud on a number line ending at 4096. On "twenty" (2.96 s) the digits of `4096` retype one by one into `2048`, and the cloud's right edge slides back with them to 2048.
- On "pass?" (8.16 s) the question card: *Will verification still pass?*; on "region" (9.44 s) its second line, *Which region won't be reached?*
- **Pause (11.08–15.07 s):** the countdown ring runs top-right; nothing else moves.

**S9.4: Same green, one region dark**
- Verification still passes: same green verdict, same summary line.
- One line of the report has changed: `20:20 - 20:21` is now uncovered, the `9` in `return 9;`.
- No input got past 2048, so nothing in that branch was checked. Coverage is how you catch a harness that has stopped looking.
  ```
  VERIFICATION:- SUCCESSFUL
  …
  Complete - 1 successfully verified harnesses, 0 failures, 1 total.
  …
   * 18:20 - 18:21 COVERED
   * 20:20 - 20:21 UNCOVERED
   * 23:1 - 23:2 COVERED
  ```

*Voiceover (recorded, F25, 23.60 s; cues s1 2.24 · s2 5.20 · s3 14.88):*
> Verification still passes. {s1} Same green verdict, same summary line. {s2} But one line in the report has changed. Twenty, twenty to twenty, twenty-one is now uncovered: the nine in return nine. {s3} No input ever got past twenty forty-eight, so nothing in that branch was checked. Coverage is how you catch a harness that has stopped looking.

*Animation, slide S9-4 · Same green, one region dark*
- On "passes." (1.20 s) the green verdict stamp. s1 (2.24 s): on "summary" (3.92 s) the `Complete` line.
- s2 (5.20 s): the report from S9-2 with its underlined code. On "changed." (6.88 s) one row retypes: ` * 20:20 - 20:21 UNCOVERED`, amber.
- **`lut`, its only use.** On "uncovered:" (11.28 s) the whole frame is graded through a LUT that maps every green to grey: the verdict, the `COVERED` rows and the green underlines all go grey together. Only the amber row and the amber `9` of `return 9;`, now with a "?", keep their colour. On "nine." (13.84 s) the grade holds.
- s3 (14.88 s): under the code, the lilac cloud on its number line, stopping at 2048. On "past" (16.08 s) a dotted line runs from the cloud's edge up to the `else` branch around `return 9;`, which stays dim. On "checked." (19.48 s) the LUT eases off over about a second and the greens come back; on "looking." (23.08 s) only the "?" over the `9` remains lit.

---

## S10. Concrete playback (~2.4 min) *[pp. 113–115]*

**S10.1: The input, as a test**
- Go back to the harness that failed: somewhere in its cloud of inputs is one that hits the panic.
- Add `-Z concrete-playback --concrete-playback=print`, and Kani prints a unit test: the harness name, a comment saying which check failed, and a list of concrete values.
- Each `kani::any()` gets the bytes of the value that broke the code, in the order the calls happen. Here there is one, `255, 3, 0, 0`: the four bytes of a `u32`, lowest first, which make 1023.
  ```rust
  /// Test generated for harness `check_estimate_size`
  ///
  /// Check for `assertion`: "Oh no, a failing corner case!"

  #[test]
  fn kani_concrete_playback_check_estimate_size_6323293968261416923() {
      let concrete_vals: Vec<Vec<u8>> = vec![
          // 1023
          vec![255, 3, 0, 0],
      ];
      kani::concrete_playback_run(concrete_vals, check_estimate_size);
  }
  ```

*Voiceover (recorded, F26, 41.92 s; cues s1 8.32 · s2 14.08 · s3 21.92 · s4 38.48):*
> Last, replay. Go back to the harness that failed. Somewhere in that cloud of inputs is one that hits the panic. {s1} Add dash Z concrete-playback, and concrete playback equals print. {s2} Kani prints a unit test. It has the harness name, a comment saying which check failed, and a list of concrete values. {s3} Each kani any gets the bytes of the value that broke the code, in the order the calls happen. Here there's one: two fifty-five, 3, 0, 0. Those are the four bytes of a u-thirty-two, lowest first, and together they make ten twenty-three. {s4} The one input that hits the panic, as an ordinary test.

*Animation, slide S10-1 · The input, as a test*
- On "replay." (0.80 s) the ▶ *Replay* button (recurring element 4) lights in the corner. On "failed." (3.36 s) `check_estimate_size` with its red verdict; on "cloud" (5.20 s) the lilac cloud above it; on "panic." (7.28 s) one red value lifts out of the cloud, still unlabelled.
- s1 (8.32 s): on "concrete-playback," (9.68 s) the command types, `kani refresher.rs -Z concrete-playback --concrete-playback=print`, with its padlock; on "print." (13.12 s) `print` lights.
- s2 (14.08 s): the test prints line by line: `#[test]` on "test." (15.20 s), the function name on "name," (17.04 s), the `/// Check for …` comment on "comment" (17.60 s), the `concrete_vals` block on "values." (20.80 s).
- s3 (21.92 s): **The device: four bytes as four faders** (*illustration*). On "bytes" (23.44 s) `vec![255, 3, 0, 0]` lifts out and becomes four faders on a small slate console. Each settles as it is read: "two" (28.72 s) fader 1 to the top, 255; "3," (30.08 s) fader 2 just off the bottom; "0," (30.64 s) and "0." (31.04 s) faders 3 and 4 at the bottom. On "lowest" (34.72 s) a weight under each, `×1`, `×256`, `×65,536`, `×16,777,216`; on "ten" (36.96 s) a readout adds 255 + 768 and lands on `1023`, and the red value from the cloud drops onto it as the `// 1023` comment.
- s4 (38.48 s): **`vibrance`, its only use.** The whole printed test has been drawn muted, a generated look. From "input" (38.88 s) to "test." (41.48 s) vibrance swells it to the full colours of hand-written code.

**S10.2: Reading the values**
- `print` is also the quickest way to see what `kani::any()` chose. This harness makes a `u8` called `a` and a `u16` called `b`, and asserts both are even.
- The test holds two values: 254 for `a`, 65535 for `b`. 254 is even, so the left side holds.
- 65535 is odd: halve it and double it, and you get 65534, so the right side fails. The bug is in `b`, not `a`.
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  fn proof_harness() {
      let a: u8 = kani::any();
      let b: u16 = kani::any();
      assert!(a / 2 * 2 == a &&
              b / 2 * 2 == b);
  }
  ```
  ```rust
      let concrete_vals: Vec<Vec<u8>> = vec![
          // 254
          vec![254],
          // 65535
          vec![255, 255],
      ];
  ```

*Voiceover (recorded, F27, 36.00 s; cues s1 11.52 · s2 19.36 · s3 22.96):*
> print is also the quickest way to see what kani any chose. This harness makes a u-eight called a, and a u-sixteen called b, and asserts that both are even. {s1} The test holds two values: two fifty-four for a, and sixty-five thousand, five hundred and thirty-five for b. {s2} two fifty-four is even, so the left side holds. {s3} sixty-five thousand, five hundred and thirty-five is odd. Halve it and double it, and you get sixty-five thousand, five hundred and thirty-four. So the right side fails. The bug is in b, not a.

*Animation, slide S10-2 · Reading the values*
- The harness builds: `let a: u8` on "u-eight" (5.04 s), `let b: u16` on "u-sixteen" (7.04 s), the assert on "even." (10.64 s), its two sides of `&&` boxed separately.
- s1 (11.52 s): the printed values: `// 254` / `vec![254]` on "fifty-four" (13.84 s), `// 65535` / `vec![255, 255]` on "sixty-five" (15.52 s).
- s2 (19.36 s): **The device: halve-and-double as a shift.** `254` as eight bits, `1111 1110`. On "even," (20.40 s) the bits shift one place right (the lowest bit, `0`, drops off) and back left (a `0` returns): the same eight bits. On "holds." (22.00 s) the left box of `&&` gets a green ✓.
- s3 (22.96 s): `65535` as sixteen bits, all `1`. On "Halve" (26.76 s) the bits shift right and the lowest `1` drops off the end; on "double" (27.56 s) they shift back with a `0` in its place. On "thirty-four." (30.56 s) the result `65534` sits under `65535`, joined by `!=`. On "fails." (32.64 s) the right box gets a red ✗; on "b," (34.48 s) `b` lights in the harness.

**S10.3: Into your source, and run it**
- `--concrete-playback=inplace` instead of `print` adds the test to your file, right under the harness. Commit first, so it's easy to undo; running again won't add the same test twice.
- Play it back with `cargo kani playback -Z concrete-playback -- <test name>`: the output is `cargo test`'s, with the test failing and `panicked at src/lib.rs:6:5`.
- Now it's a test like any other: run it, set a breakpoint in `rust-gdb` or `lldb`, and step through.
  ```
  INFO: Now modifying the source code to include the concrete playback unit test:
    - kani_concrete_playback_proof_harness_1932303812715308806.
  ```
  ```
       Running unittests src/lib.rs (…)

  running 1 test
  test kani_concrete_playback_proof_harness_1932303812715308806 ... FAILED
  …
  thread '…' panicked at src/lib.rs:6:5:
  assertion failed: a / 2 * 2 == a && b / 2 * 2 == b
  …
  test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
  ```

*Voiceover (recorded, F28, 36.80 s; cues s1 4.64 · s2 8.16 · s3 13.92 · s4 27.84):*
> To put the test in your source, use inplace instead of print. {s1} Kani adds the test to the file, right under the harness. {s2} Commit first, so it's easy to undo. And running it again won't add the same test twice. {s3} Then play it back with cargo kani playback, dash Z concrete-playback, and the test's name. The output is the one you know from cargo test: running unit tests, the test fails, panicked at line six. {s4} Now it's a test like any other. Run it, set a breakpoint in rust G-D-B or L-L-D-B, and step through.

*Animation, slide S10-3 · Into your source, and run it*
- On "inplace" (2.24 s) the word `print` in the command retypes as `inplace`. s1 (4.64 s): the crate's `src/lib.rs` panel; on "file," (6.00 s) the `INFO: Now modifying …` lines print; on "under" (6.88 s) the test slides into the file just below `proof_harness`, and a small diff tag reads `src/lib.rs | 15 +++++++++++++++`.
- s2 (8.16 s): on "Commit" (8.16 s) a grey note *commit first*; on "undo." (10.00 s) a faint undo arrow curls over the 15 new lines. **`contourLines`, its only use: a fingerprint.** On "again" (11.28 s) a second run produces the test again, and each copy gets a fingerprint drawn with `contourLines`, seeded from the hash at the end of the test's name (masked to a small oval); on "same" (12.32 s) the two prints overlay and match whorl for whorl; on "twice." (12.96 s) the second copy fades out unadded: *identical test, not added*.
- s3 (13.92 s): on "playback," (16.16 s) the playback command types with its padlock; on "running" (23.36 s) `Running unittests src/lib.rs (…)` and `running 1 test`; on "fails," (25.12 s) `… FAILED` in red; on "six." (26.80 s) `panicked at src/lib.rs:6:5:` and the assertion line, and line 6 of the file lights.
- s4 (27.84 s): on "breakpoint" (31.28 s) a red breakpoint dot drops into the gutter at line 6; on "G-D-B" (32.40 s) and "L-L-D-B," (34.24 s) two small debugger labels, `rust-gdb` and `lldb`; on "step" (35.92 s) an execution arrow steps onto the assert.

**S10.4: Covers, and the limits**
- Covers work too: a reachable cover gives you an input that reaches it. Here the corner case is satisfied, and playback writes a test with 1023.
- A few limits: one test for each failing check; play it back with the same Kani version and the same options.
- Concrete playback isn't available with autoharness: to replay an automatic failure, write the harness yourself, then play it back.
  ```rust
  kani::cover!(x > 1022 && x < 1024, "the corner case");
  ```
  `Status: SATISFIED`; playback prints a test headed `/// Check for `cover`: "the corner case"` with `// 1023`.
  ```
  error: The autoharness subcommand does not support concrete playback
  ```

*Voiceover (recorded, F29, 26.64 s; cues s1 1.52 · s2 10.56 · s3 18.64):*
> Covers work too. {s1} A reachable cover gives you an input that reaches it. Here, the corner case is satisfied, and playback writes a test with ten twenty-three. {s2} A few limits. You get one test for each failing check. And play it back with the same Kani version, and the same options. {s3} Concrete playback isn't available with autoharness. To replay an automatic failure, write the harness yourself, then play it back.

*Animation, slide S10-4 · Covers, and the limits*
- The rose `kani::cover!` line. s1 (1.52 s): on "reachable" (1.68 s) a thin rose path runs from the cloud to it; on "satisfied," (6.36 s) `Status: SATISFIED` with a green ✓; on "ten" (8.96 s) a small test card prints under it, headed `/// Check for `cover`: "the corner case"`, with `// 1023`.
- s2 (10.56 s): on "one" (12.16 s) two failing checks each drop their own test card (*for example*): one card per check. **The device: playback must match the recording** (*illustration*). A tape box labelled *recorded with Kani 0.68.0 · these options* goes into a playback deck whose speed selector must match it; on "version," (16.64 s) the deck's selector turns to `0.68.0` and its lamp lights; on "options." (17.52 s) the options tag clicks into place.
- s3 (18.64 s): on "isn't" (19.68 s) the real error prints in red, `The autoharness subcommand does not support concrete playback`. On "yourself," (24.76 s) a teal hand-written harness card slides in under it; on "back." (26.08 s) the ▶ lamp lights beside it.

---

## S11. Outro (~0.8 min)

**S11.1: Write, Measure, Replay**
- **Write:** autoharness makes the obvious harness for every function it can, and runs them all. Read the table, then read what a green row doesn't cover: one instantiation, no shared arguments, bounded sizes, and a loop bound of 20.
- **Measure:** coverage shows which parts of the code any input reached; a pass says nothing about the rest.
- **Replay:** concrete playback turns a counterexample into a test you can run and debug.
- One last thing: a contract like `ratio`'s can also stand in for the function it describes, wherever that function is called, so the checker doesn't look inside it again.

*Voiceover (recorded, F30, 46.48 s; cues s1 3.92 · s2 20.24 · s3 27.76 · s4 33.84 · s5 44.32):*
> So: write, measure, replay. {s1} Write. autoharness makes the obvious harness for every function it can, and runs them all. Read the table, then read what a green row doesn't cover: one instantiation, no shared arguments, bounded sizes, and a loop bound of twenty. {s2} Measure. Coverage shows which parts of the code any input reached. A pass says nothing about the rest. {s3} Replay. Concrete playback turns a counterexample into a test you can run and debug. {s4} One last thing. A contract like ratio's can also stand in for the function it describes, wherever that function is called, so the checker doesn't have to look inside it again. {s5} Write, measure, replay.

*Animation, slide S11-1 · Write, Measure, Replay*
- The three transport buttons from S0-2 (callback) light in turn on "write," (0.88 s), "measure," (1.68 s) and "replay." (2.48 s).
- **The device: a track sheet** (*illustration*), the studio's paper log of a session, with three rows, *Write*, *Measure*, *Replay*, filled in as they are read. s1 (3.92 s): on "autoharness" (4.88 s) row 1 writes `autoharness: x = any(); f(x)`, with the red `estimate_size` row from S0-1 as its mark; four margin notes are added on "instantiation," (14.32 s), "shared" (15.60 s), "bounded" (16.80 s) and "twenty." (19.04 s).
- s2 (20.24 s): on "Coverage" (21.20 s) row 2 writes `--coverage`, with the amber `9` from S9-4 as its mark. s3 (27.76 s): on "Concrete" (29.04 s) row 3 writes `concrete playback`, with the `// 1023` test from S10-1 as its mark.
- s4 (33.84 s): on "contract" (35.44 s) `ratio`'s contract card from S6-1 (callback) appears beside the sheet. On "stand" (37.36 s) it slides over a call `ratio(n, d)` in a caller (*for example*) and covers it; on "inside" (42.88 s) the function body behind it stays closed, unvisited.
- s5 (44.32 s): the sheet slides away; the title, *Write, Measure, Replay*, sets under the three buttons, one word per button on "Write," (44.32 s), "measure," (45.20 s) and "replay." (45.84 s). No series line, no end card.

---

## Appendix A: Facts and corrections

All checks were run with Kani 0.68.0 (CBMC 6.11.0) in the old outline's check folder (`/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part4/`: 7 small crates, 10 single files, 34 recorded runs, each with its `.out`); the file names below are from there.
1. **Output conventions.** The default autoharness output is terse and parallel: every per-harness line is prefixed `Thread N:` and harnesses finish in any order; the summary table is sorted, successes first. The skipped-functions table is preceded by a line asking users to comment on a GitHub issue (with its URL): never shown. Every run prints a `Manual Harness Summary:` block, even with no manual harnesses (`No proof harnesses (functions with #[kani::proof]) were found to verify.`): cut, except in S8.3. CBMC's progress lines and the `register_tool` warning are cut.
2. **Cold open** (`screen_sizes/`, crate `sizes`, `12_screen_sizes.out`): the tables and `Complete - 1 successfully verified functions, 2 failures, 3 total.` as in S0.1; exit code 1. Terse `average` block: `** 1 of 3 failed`, `Failed Checks: attempt to add with overflow`, `File: "src/lib.rs", line 24, in average`. `midpoint`: `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`.
3. **Refresher** (`refresher/refresher.rs`, `00_refresher.out`): `Check 1: estimate_size.assertion.1`, `Status: FAILURE`, `"Oh no, a failing corner case!"`, `VERIFICATION:- FAILED`, `Verification failed for - check_estimate_size`, `Complete - 0 successfully verified harnesses, 1 failures, 1 total.`
4. **`-Z` gates.** Without the flag: `error: The `autoharness` subcommand is unstable and requires -Z autoharness`; ``error: The `--coverage` option is unstable and requires `-Z source-coverage` to be used.``; ``error: The `--concrete-playback` option is unstable and requires `-Z concrete-playback` to be used.`` The long form `--unstable autoharness` works. `kani --help` lists 18 values under `-Z, --unstable <UNSTABLE_FEATURE>`. The coverage feature is `source-coverage`, the option `--coverage`.
5. **Regular output, source corrected** (`12c_screen_sizes_regular.out`; the source's own crate `first-steps-v1`, `02_ah_v1_regular.out`): the failing check is `Check 1: estimate_size.assertion.1`, not `Check 3`, at `src/lib.rs:10:13`. On the source's crate a manual harness also runs and fails (`Manual Harness Summary: Verification failed for - check_estimate_size`), which the source's printed output leaves out; and no `Verification failed for - estimate_size` line is printed in 0.68.0 (the table carries the result). `average`: `Check 1: average.assertion.1`, `attempt to add with overflow`, `src/lib.rs:24:5`.
6. **Skip reasons and patterns.** `initial`: `Requires --bounded-arguments for argument(s) name: &str`. `lookup` (`probe/shapes.rs`, `11_shapes.out`): `Missing Arbitrary implementation for argument(s) m: &std::collections::HashMap<u32, u32>`. `--include-pattern '^sizes::average$'` (`12b_screen_sizes_include.out`): only `average` selected (Failure), the others `Did not match provided filters`, `Complete - 0 successfully verified functions, 1 failures, 1 total.` `--list` was run on the `sizes/` probe crate (`10_list.out`): it prints the selected and skipped tables (plus a `Contracts:` and a `Standard Harnesses` table) and verifies nothing, exit 0; S4.2 shows the selected and skipped tables only.
7. **Generics** (`probe/contract.rs`, `13_contract.out`): `not_equal<T: Eq>` (the source's `foo`, renamed) is selected as `not_equal::<i32>` and fails, `Check 1: not_equal::<i32>.assertion.1` … `"x and y are equal"`.
8. **Synthesized `Arbitrary`** (`11_shapes.out`): `Point::manhattan` `** 2 of 14 failed` with `attempt to negate with overflow` (inside `i32::abs`, file path in the toolchain's `core`; shown by name only) and `attempt to add with overflow` at line 10; `area` `** 3 of 4 failed` (not shown).
9. **Primitive slices are capped in this version (source out of date).** `probe/slice_len.rs`, `slice_len2.rs` (`05_…`, `06_…`): `lt20(data: &[u8])` and `lt17` → `Success`, `lt16` → `Failure`; the same for `&mut [u8]` and `&[i32]`, and with `--default-unwind 40`. A direct primitive slice argument has at most 16 elements in 0.68.0, with no "(bounded)" marker. `Vec<u8>` is unbounded as described: `vec_len` → `Failure`, `assertion failed: v.len() < 20`. The source says primitive slices are generated without a length bound; the recorded voice and the screen say "in this version".
10. **Bounded arguments** (`07_bounded_default.out`, `07b_bounded_args.out`): without the flag `flags`, `initial` and `short_name` are skipped with `Requires --bounded-arguments …`; with it, all three `#[kani::proof] (bounded)` `Success`, then the two-line note. `short_name` (`assert!(name.len() <= 4);`) confirms the 4-byte string bound. **Out of date:** the note does not list the bounds used; `--slice-bound`, `--string-bound` and `--bounded-arbitrary-bound` do not exist in 0.68.0 (`error: unexpected argument '--slice-bound' found`); nothing on screen mentions them.
11. **Contracts** (`13_contract.out`, single file so `#[kani::requires]` is written directly; in a crate it is `#[cfg_attr(kani, kani::requires(d != 0))]`, checked in `sizes/`, `03_ah_sizes.out`): `ratio_plain` `Check 1: ratio_plain.assertion.1` … `"attempt to divide by zero"`; `ratio`'s contract harness passes the `ensures` check (`Description: "|r: &u32| *r <= n"`) and every divide-by-zero check, `VERIFICATION:- SUCCESSFUL`; rows `#[kani::proof_for_contract] Success` and `#[kani::proof] Failure`. No `-Z function-contracts` was passed: `-Z autoharness` implies it and `-Z loop-contracts`.
12. **Defaults** (`probe/loops.rs`, `09_loops.out`): `digits` Success, `bit_count` Failure (`unwinding assertion loop 0`, line 12), the reminder note, `Complete - 1 successfully verified functions, 1 failures, 2 total.` `--default-unwind 65` (`09b_…`): both Success, no note, `Complete - 2 successfully verified functions, 0 failures, 2 total.`; `--default-unwind 64` (`09c_…`): `bit_count` still Failure. **Out of date:** `--harness-timeout` is itself unstable in 0.68.0 and needs `-Z unstable-options` (the error line in S7.1); changing the unwinding bound doesn't.
13. **Aliasing** (`probe/alias.rs`, `08_alias.out`): `set_both` is selected (`Cell<u32>` is generated); one run verifies both harnesses and prints both summaries as in S8.3; exit 1 from the manual failure.
14. **Illustrations, not from the source.** Each is labelled on screen (*illustration*, *for example*):
    - the track lanes, arm buttons and takes (S0-1); the transport buttons (S0-2, S3-1, S9-1, S10-1, S11-1);
    - the 2×2 refresher tiles, the counted cloud and the copied loop body (S1-1); the patch bay and its cable (S2-1);
    - the preset button (S3-1); the output tape and its map (S3-2); the clipping meters and the ⏩/▶ keys (S3-3);
    - the insert rack and the bins (S4-1); the console strip with solo and mute (S4-2); the keyed socket, the queue of type cards and the blank reels with their *for example* names (S4-3);
    - the harness bar and the lifetime box, the field clouds and the variant selector (S5-1); the reel and the cartridge (S5-2); the example strings and the gold lids (S5-3);
    - the gate and the output meter (S6-1); the threshold knob, `requires(d > 100)`, the caller stream and the `unsafe fn` doc comment, *for example* (S6-2);
    - the timeout display and the tape counter (S7-1); the tape loops and their leader (S7-2); the jog wheel (S7-3);
    - the fine-print cards and their pictures (S8-1); the booths (S8-2); the shared room (S8-3);
    - the routing diagram and its dashed seventh path (S9-1); the line and column guides (S9-2); the number line under the assumption (S9-3, S9-4);
    - the byte faders and their weights (S10-1); the bit rows (S10-2); the fingerprints and the debugger labels (S10-3); the two test cards and the matching playback deck (S10-4);
    - the track sheet and the caller covered by `ratio`'s contract (S11-1).
15. **Coverage** (`screen_cov/`, the source's `first-steps-v2` code without its header comments and `proptest` tests, so `estimate_size` is lines 1–23 and `return 9;` is line 20; `23_screen_cov_4096.out`): `** 0 of 2 failed`, `VERIFICATION:- SUCCESSFUL`, the regions as in S9.2, then `[info] Coverage results saved to …/target/kani/aarch64-apple-darwin/kanicov_2026-12-06_07-42`. With `x < 2048` (`24_screen_cov_2048.out`): still `SUCCESSFUL` and `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`; the only change is ` * 20:20 - 20:21 UNCOVERED`. On the source's own crate the same happens at its line numbers (` * 24:20 - 24:21 UNCOVERED`). **Out of date:** 0.68.0 prints source regions (`start_line:col - end_line:col`, `COVERED` / `UNCOVERED`, grouped by function under `Source-based code coverage results:`), not the source's per-line `FULL` / `src/lib.rs, 24, NONE`.
16. **Concrete playback** (`00b_refresher_playback.out`, same from `first-steps-v1`, `20_v1_playback.out`): the test in S10.1, then ``INFO: To automatically add the concrete playback unit test(s) to the src code, run Kani with `--concrete-playback=inplace`.`` 1023 = 0x3FF; its little-endian bytes are 255, 3, 0, 0.
17. **Playback values, source corrected** (`playback/`, crate `halves`, `16_playback_print.out`, repeated identically in `16b_…`): the failing check is `Check 7: proof_harness.assertion.5`, and the test holds `// 254` `vec![254]` and `// 65535` `vec![255, 255]` (test `kani_concrete_playback_proof_harness_1932303812715308806`), not the source's 133 and 35207 (the source says "similar"): here `a` is even and only `b` is odd. The generated test also carries a three-line doc comment the source's sample lacks.
18. **`inplace` and playback run** (`17_playback_inplace.out`, `18_playback_run.out`): the `INFO` lines and `src/lib.rs | 15 +++++++++++++++` as in S10.3; the playback run's output as in S10.3. An identical test isn't added twice (source; the second `print` run in `16b_…` gives the same name and values).
19. **Cover and autoharness** (`22_pb_cover.out`): `kani::cover!(x > 1022 && x < 1024, "the corner case")` → `Status: SATISFIED`, and playback prints a test headed ``/// Check for `cover`: "the corner case"`` with `// 1023`. With autoharness: `-Z concrete-playback --concrete-playback=print` gives `error: Conflicting options: --concrete-playback isn't compatible with --jobs specifying multiple threads.`; adding `--output-format=regular` gives `error: The autoharness subcommand does not support concrete playback` (`19_…`, `19b_…`), the line shown.
20. **Playback limits, source out of date** (`probe/pb_limits.rs`, `21_pb_limits.out`): a harness with two failing `kani::assert`s gets two tests, one per failed check, with no warning; a harness with four failing pointer (UB) checks gets four tests. The source says neither case gets a test. The recorded voice says "one test for each failing check", which matches the tool; the UB tests stay off screen (whether they fail when run was not checked).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part4/tools/gen-narr.mjs` (`SPOKEN`) and `part4/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Kani | "Kani" (said "Kah-nee") | throughout |
| `-Z` | "dash Z" | F01, F04, F05, F14, F16, F22, F26, F28 |
| `--unstable`, `--help`, `--list` | "dash dash unstable", "dash dash help", "dash dash list" | F04, F09 |
| `--output-format=regular` | "output-format regular" | F07 |
| `-j` | "dash j" | F06 |
| `estimate_size`, `not_equal`, `ratio_plain`, `bit_count`, `short_name` | underscores read as spaces: "estimate size", "not equal", … | throughout |
| `u8`, `u16`, `u32`, `u64`, `i32`, `usize` | "u-eight", "u-sixteen", "u-thirty-two", "u-sixty-four", "i-thirty-two", "u-size" | throughout |
| `u32`s | "u-thirty-twos" | F07 |
| `kani::any()`, `kani::assume` | "kani any", "kani assume" | F03, F05, F11, F26, F27 |
| `str` | "string slice" | F08, F13 |
| `HashMap` | "hash map" | F08 |
| `Vec` | "vector" | F12 |
| `Eq` | "E-Q" | F10 |
| UTF-8 | "U-T-F eight" | F13 |
| `rust-gdb`, `lldb` | "rust G-D-B", "L-L-D-B" | F28 |
| `sizes::average` | "sizes, colon colon, average" | F09 |
| `a.set(1)` | "a dot set one" | F21 |
| `20:20 - 20:21` | "twenty, twenty to twenty, twenty-one" | F23, F25 |
| 4096, 2048, 1023 | "four thousand and ninety-six", "twenty forty-eight", "ten twenty-three" | F03, F22, F24, F25, F26, F29 |
| 255, 254 | "two fifty-five", "two fifty-four" | F26, F27 |
| 65535, 65534 | "sixty-five thousand, five hundred and thirty-five / thirty-four" | F27 |
| `--default-unwind 65` | "default-unwind sixty-five" | F18 |
| `proof_for_contract` | "proof for contract" | F14 |

## Appendix C: Build plan

A Remotion project in `products/model-checked-rust/part4/video/`, on the Kani kit of *Follow the Tests*, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/model-checked-rust/part6/video/`: `package.json` (renamed `write-measure-replay`, render target `../out/write-measure-replay.mp4`), the Remotion config, `src/kit.tsx` (palette, `C`, `M`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/kani.tsx` (`CodeCard` with gutter bars, `Term`, `Results`, `Mark`, `Padlock`, the `CBMC` machine, `Contract`, `Stamp`, `TimeChip`), `src/fx.tsx` (`Fx` for `HtmlInCanvas` effects, `Illus` labels), `src/chrome.tsx` (background, chapter pill, captions), `src/lib.tsx`, and `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`, `tools/sheet.mjs`, `tools/timing.mjs`. Do not copy its scenes, `motifs.tsx`, `script.mjs`, `tools/tts.mjs` or `tools/stt.mjs`. Write a new `motifs.tsx` for this video's recurring elements and props: the input cloud and its red value, the three transport buttons, the tape-loop-with-leader and tape counter (S7), and the studio line-art props.
2. **Audio.** Copy `part4/deck/audio/F01.mp3 … F30.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 30 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F30`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between one voice's end and the next's start (no end holds). Each animation step is keyed by a cue name (`'s2'`) or a recorded time key (`'25.84s'`) taken from this outline; a helper checks at build time that each time key falls within 0.35 s of a word in that scene.
4. **Pauses.** F17, F20 and F24 each have one 4.0 s gap (at 17.55, 14.52 and 11.08 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration. F24's gap runs to the end of the scene.
5. **Heavy effects** (applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`, the kit's `Fx`):
   - `uvTranslate` (S3-2), exported from `@remotion/effects/translate` (`u`, `v`, in element widths); it doesn't wrap, so the tape is drawn three screens wide inside the effect;
   - `exposure` (S8-1), `@remotion/effects/exposure` (`stops`, −5 … 5);
   - `filmBurn` (S8-3), `@remotion/effects/film-burn` (`progress`, `center`, `seed`), applied to the `1` layer only;
   - `lut` (S9-4), `@remotion/effects/lut` (`content`: an inline `.cube`); a small cube that maps greens to grey and keeps amber must be written, and the grade's strength cross-faded by opacity since `content` isn't keyframable;
   - `vibrance` (S10-1), `@remotion/effects/vibrance` (`amount`, −1 … 1);
   - `contourLines` (S10-3), `@remotion/effects/contour-lines` (`seed` is a u32, so the test hash is taken mod 2^32; `maskToSourceAlpha` for the oval).

   **Parameters are unchecked:** the names above are from a glance at the `.d.ts` files; check each before building, and render a still of each effect early.
6. **Stills, review, render.** Storyboard stills at every cue and every quoted word time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, nothing top-right while the ring is up, no series line); then render to `part4/out/write-measure-replay.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 18:44.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (storyboard build, 2026-12-10).** Where the build departs from the plan above:
- `exposure` (S8-1): transparent pixels aren't brightened, so the row sits on an opaque backing panel inside the effect, and the peak is 4.5 stops rather than about 2 (2 stops barely showed).
- `lut` (S9-4): the grade is a second, graded copy of the slide on top of the plain one, cross-faded by opacity; the cube is 33³ and maps hues of about 95–158° to their luminance grey.
- `vibrance` (S10-1): the "muted, generated" look before the window is a CSS `saturate(0.25)`; inside the window `amount` runs −0.5 → 0.4 (38.88 → 41.48 s), then back to 0 over 10 frames, and the effect is removed. −0.5 was picked because it matches the CSS look at the hand-over; starting at −1 made a visible jump to grey.
- `contourLines` (S10-3): the seed is the hash mod 1000 (`806`), not mod 2^32. The shader adds `seed × 0.137` to pixel coordinates in f32, so a u32-sized seed flattens the field and the oval fills solid. Both copies still share one seed, so they still match whorl for whorl.
- S10-3 file panel: line 12, the `/// Check for …` comment (82 characters), soft-wraps onto a second row rather than shrinking the code below 24 px. At s3 the 15 test lines fold to one row (*the test, 15 lines (folded)*) to make room for the playback terminal. The INFO lines show for about a second before the panel moves up.
- S10-4 deck: before "version," the selector reads `?.??.?`. It is a placeholder, not a version.
- S11-1: the sheet is 1120 px wide, leaving room for the contract card, the caller and `ratio`'s body on the right. The contract slides onto the call as a small violet *contract* chip, and a shutter closes over the body on "inside".
- Smaller choices:
  - S3-1's empty slots are drawn generically (`fn check_f()`).
  - S5-3's tray row comes from the `bounded` probe crate.
  - S6-2's never-tried band is drawn in the gold of bounds.
  - S7-2's reminder note is cut with "…".
  - S4-2 shows the real `--list` tables.
  - S9-2's guides and underlines carry an *illustration* label.

## Appendix D: Decisions

- **Title.** *Write, Measure, Replay*, the old deck's title, kept: the recorded voiceover says it in F02 and F30.
- **Recorded lines that break the standalone rules,** left as recorded (the voiceover is fixed):
  - F30 (S11.1): "One last thing. A contract like ratio's can also stand in for the function it describes, wherever that function is called, so the checker doesn't have to look inside it again." A tease of material outside this video (contracts used as stubs). It names no video and no page; on screen it is drawn only with the contract card this video already showed, labelled *for example*, and nothing is promised.
  - F19 (S8.1): "Some limits you've already met." Refers to this video's own earlier slides, not to another video. Fine as is.
  - F03 (S1.1): "First, four things to carry in." A refresher stated as plain facts, with no reference to another video. Fine as is.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title and end cards said *Model-Checked Rust · video 4 of 5*; both are dropped, and the outro has no end card.
  - Devices replaced because they belong to other videos or other parts' worlds: the conveyor belt of argument types (an Alpaydın signature) became the harness bar and field clouds (S5-1); the slot machine of types (Sketches' slot reel) became the audition line (S4-3); the coil cut by a gold line (Part 6's cut coil) became tape loops with leader (S7-2) and copied loop bodies (S1-1); the ruler icon for *Measure* and the gold ruler for "(bounded)" (Part 3's workshop) became the level-meter needle and the gold lids (S0-2, S5-3); the stamp pressed beside each function (a Verified Rust signature) became the preset recall (S3-1); the three padlocked doors became the patch bay (S2-1); the two buckets became two lengths of tape (S5-2); the stopwatch became a timeout display (S7-1), so no second ring competes with the countdown ring.
  - S1-1's bounded-proof tile uses an unnamed loop body, not `bit_count` as the old deck did, so the first pause beat (S7.2) isn't answered in advance.
  - S3-2 shows the `-j` cap as machines going dark rather than a figure, since the run used the default thread count.
  - S4.2's `--list` tables: the run was on the `sizes/` probe crate; the screen shows only the selected and skipped tables, which `--list` prints in the same form as the run before verification (Appendix A.6).
  - S5.2 keeps the 16-element slice cap (an open choice in the old outline) because the recorded voice states it ("in this version … at most sixteen elements"); the caption says *this version*.
  - S6-2's `requires(d > 100)` and the `unsafe fn` doc comment are illustrations, labelled *for example*; neither was run.
  - S9-1's seventh path is labelled *a new branch, for example*; it doesn't show which region narrowing would miss, so the third pause beat isn't answered in advance.
  - Verdict stamps appear where the output prints them, but no slide's main idea is a stamp: S0-1's is the armed tracks, S7-2's the tape leader, S9-4's the grade.
- **Gold and amber.** The series palette gives gold (assumptions, bounds) and amber (`UNCOVERED`) the same hex, #ffbf5e. In this video amber appears only for the uncovered region (S9-1's "?", S9-4) and always with a "?". Recommended: keep the palette and rely on the glyph; alternative: a deeper amber (#f0a040) for `UNCOVERED` in this video only.
- **The `lut` grade.** S9-4 maps greens to grey rather than dimming the whole frame, because the slide's point is "same green": taking the green away leaves only what changed. If the cube is hard to tune, an alternative is `interpolateColors` on each green element, with `lut` moved nowhere else (it is this video's only use).
- **The fingerprint.** S10-3's `contourLines` pattern is seeded from the test's hash (its last three digits; see the build notes in Appendix C), so identical tests draw identical prints; this is an illustration of "an identical test isn't added twice", not how Kani compares tests (it is not documented how; the second `print` run gave the same name and values, Appendix A.18).

## Appendix E: Coverage

| Frame | Slide | Old outline sub-section (`MCR/OUTLINE.md`, Part 4) | Source pages |
|---|---|---|---|
| F01 | S0.1 | 4.1 Cold open | pp. 58–60 |
| F02 | S0.2 | 4.1 Cold open | pp. 58–60 |
| F03 | S1.1 | 4.2 What to carry in | (refresher) |
| F04 | S2.1 | 4.3 Experimental means `-Z` | p. 57 |
| F05 | S3.1 | 4.4 The harness you would have written | pp. 58–61 |
| F06 | S3.2 | 4.4 The harness you would have written | pp. 58–61, 76 |
| F07 | S3.3 | 4.4 The harness you would have written | pp. 58–61, 76 |
| F08 | S4.1 | 4.5 Which functions get a harness | pp. 62–67 |
| F09 | S4.2 | 4.5 Which functions get a harness | pp. 62–67 |
| F10 | S4.3 | 4.5 Which functions get a harness | pp. 62–67 |
| F11 | S5.1 | 4.6 What goes into each harness | pp. 67–72 |
| F12 | S5.2 | 4.6 What goes into each harness | pp. 67–72 |
| F13 | S5.3 | 4.6 What goes into each harness | pp. 67–72 |
| F14 | S6.1 | 4.7 Contracts | pp. 59, 73, 75 |
| F15 | S6.2 | 4.7 Contracts | pp. 73, 75 |
| F16 | S7.1 | 4.8 The defaults: 60 seconds and 20 rounds | pp. 76–77 |
| F17 | S7.2 | 4.8 The defaults (pause beat 1) | pp. 76–77 |
| F18 | S7.3 | 4.8 The defaults | pp. 76–77 |
| F19 | S8.1 | 4.9 What a green row promises | pp. 77–81 |
| F20 | S8.2 | 4.9 What a green row promises (pause beat 2) | pp. 77–81 |
| F21 | S8.3 | 4.9 What a green row promises | pp. 77–81 |
| F22 | S9.1 | 4.10 Coverage | p. 83 |
| F23 | S9.2 | 4.10 Coverage | p. 83 |
| F24 | S9.3 | 4.10 Coverage (pause beat 3) | p. 83 |
| F25 | S9.4 | 4.10 Coverage | p. 83 |
| F26 | S10.1 | 4.11 Concrete playback | pp. 113–115 |
| F27 | S10.2 | 4.11 Concrete playback | pp. 113–115 |
| F28 | S10.3 | 4.11 Concrete playback | pp. 113–115 |
| F29 | S10.4 | 4.11 Concrete playback | pp. 113–115 |
| F30 | S11.1 | 4.12 Outro | — |

Not used, as in the old outline: raw-pointer arguments and their states; `Box`/`Rc`/`Arc` and "(refcount)"; `Fn` closure models (one fine-print card only); `fmt` harnesses and the `Formatter` model; `str::pattern` searchers; `--constructor-args`, "(ctor)", mined invariants, `--check-invariants`; layout niches and the `Invariant` trait; `--std`; `--list --format markdown|json`; the details of the instantiation search; the contributor architecture section; the request-for-comments sections; coverage's raw JSON files; the UB-check playback tests.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (CBMC machine, input cloud, orange padlock, transport buttons, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a four-track session: three lanes armed, one left dark with its reason, takes recorded green or red | — |
| S0-2 | questions pinned to result rows; three transport buttons building the title | — |
| S1-1 | four-tile refresher; a counted cloud, a gold fence on a number line, a loop body copied up to a mark | — |
| S2-1 | a patch bay: the `-Z` cable plugged in turns a refused tool on | — |
| S3-1 | a harness drained to blanks, saved as a preset and recalled onto every function | — |
| S3-2 | the run's output as one tape slid past a window, before / during / after | `uvTranslate` |
| S3-3 | overflow as a clipping meter; halving first keeps it under the top | — |
| S4-1 | a rack of five insert units in series; the first red LED is the skip reason | — |
| S4-2 | solo and mute on a console strip; the regex lined up over `sizes::` | — |
| S4-3 | an audition line of type cards for a socket keyed `Eq`; blank reels for unchecked instantiations | — |
| S5-1 | a struct filled field by field from separate clouds, locks still closed; a variant selector | — |
| S5-2 | two lengths of tape: an open reel past the mark, a cartridge that ends at 16 | — |
| S5-3 | strings standing in columns by length under a gold lid at 4 | — |
| S6-1 | a noise gate on the way in, a meter on the way out | — |
| S6-2 | the gate's threshold knob turned too far; the band of callers turned away (callback S6-1) | — |
| S7-1 | two displays clipped onto the automatic harness, timeout and loop counter; a manual harness without | — |
| S7-2 | each loop as a tape loop with white leader at its exit; the counter stops at 20 (pause) | — |
| S7-3 | a jog wheel scrubbing turn 64 to 65 until the leader reaches the head (callback S7-2) | — |
| S8-1 | a green row too bright to read, brought down to show *generated* and its fine print | `exposure` |
| S8-2 | two isolation booths, one cell each (pause) | — |
| S8-3 | the booth wall removed: one room, two inputs; the overwrite burning through | `filmBurn` |
| S9-1 | the function as a routing diagram; a new path the signal never reaches | — |
| S9-2 | line and column guides crossing on one character | — |
| S9-3 | a retyped number pulling the cloud's edge back (pause) | — |
| S9-4 | a grade that greys every green, leaving the one amber region | `lut` |
| S10-1 | four bytes as four faders, weighted and summed to 1023; the test coming to full colour | `vibrance` |
| S10-2 | halve-and-double as a bit shift that drops the lowest bit | — |
| S10-3 | a test sliding into the file; fingerprints that match; a breakpoint and a step | `contourLines` |
| S10-4 | playback that must match the recording's version and options | — |
| S11-1 | a track sheet filled in row by row; a contract card covering a call (callbacks S0-2, S6-1) | — |
