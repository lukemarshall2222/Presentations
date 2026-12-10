# Every Time Round
### Proving a loop with Creusot: a contract for `sum_up_to`, four ways to handle overflow, a loop invariant checked on entry, after every pass and at the exit, reading the goals in the Why3 IDE, and the `for` loop with `produced`
*An explainer for the `sum_up_to` part of the Tutorial in the Creusot user guide (`material/Creusot-guide.pdf`, pp. 13–21; source `guide/src/tutorial.md` at Creusot commit 4e12205). Read and never run: nothing was installed, built or proved. Code and messages are the source's, corrected where the old outline's Check notes found a slip (Appendix A).*

A rendered video (Remotion, 1920×1080) of 25 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 25 files `F01.mp3` … `F25.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "Part 1 of three", no "as we saw". The one frame of background it needs (`requires`, `ensures`, `result`, `@`, what a proof means) is S1.1, stated as plain facts with the source's own `add_one`. The screen never says "the guide", "the documentation", "the tutorial", "this section" or a section name, and never gives a page number; page tags like *[pp. 17–19]* are production notes only. The recorded voice refers only to "this video" (F01, F02), never outside it (Appendix D).
- **No people.** The recorded voice names none ("a Rust programmer" is a role, not a person). Anything drawn is a track, a signal, a wagon, a token or a diagram, never a figure.
- **Forward references are dropped** on screen. The source's closing pointer to the rest of its pages is not shown; the voice says nothing outside the video.
- **Code and messages are real,** exactly as in the old outline's Check notes (reviewed, never run). Three corrections from those notes are on screen: the wrapping modulus is `u64::MAX@ + 1`, the wrapping option needs `wrapping_add` in the body, and the widening option needs `sum` declared as a `u128` (Appendix A). Anything drawn that is not real output is labelled: terminal lines (*sketch*), the Why3 IDE panes (*sketch of the Why3 IDE*), body changes the source doesn't spell out (*for example*), and the railway pictures (*illustration*) where they could be mistaken for data.
- **The voiceover is fixed.** Same 25 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (21.28 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "invariant:" (17.12 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.3, S3.4 and S6.1), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a test covers and a contract covers, where overflow sits, what an invariant keeps true at the loop's head, which goal sits at which point of the program, what the prover knows about `sum` and what it doesn't, what `produced` holds. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S3-2 reuses S3-1's line of mileposts; S6-1 recalls S2-1's triangle; S6-2 recalls S2-3's loading gauge; S6-3 recalls S3-2's buffer stop; S8-1 recalls S0-1, S3-2, S4-1 and S5-3; S8-2 recalls S0-1's timetable).
  - The metaphor world of this video is **a railway**: the loop is a loop line, the invariant is the signal at the loop's head that must clear every time a train passes it, a value's size is a load under a loading gauge, the inputs a precondition allows are a line of mileposts closed by a buffer stop, the iterator is a tablet instrument. Plain diagram motion (code highlighting, goal lists, arithmetic) needs no metaphor. Nothing is borrowed from the other worlds of these videos (a lab bench, a library, a hotel, a museum, a border crossing) or of earlier series (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets or *VERIFIED* stamp; no split-flap departure board, turntable, lap tally or track seen from above with a counter; no dots counting themselves into a triangle. The goal lamps turn green or red often, but "proved / unproved" is the main idea of one slide only (S6-3).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `tint` (S1-1): a machine integer passing through the `@` and coming out the lilac of the mathematical integers, with no ceiling over it;
    - `scale` (S3-1): the line of mileposts scaling out from 0 … 1,000 across the screen to 0 … 6 billion, until the simple bound's buffer stop sits a few pixels from the start;
    - `linear-progressive-blur` (`linearProgressiveBlur`, S4-1): the loop unrolled pass after pass towards the horizon, sharp near and lost far off: the passes a prover cannot run;
    - `vignette` (S5-1): the frame closing in on one function's Coma file, which is what the path to `-i` is for;
    - `rain-fall` (`rainFall`, S5-4): weather over the part of the line the invariant says nothing about, until `sum` could be anything;
    - `white-balance` (`whiteBalance`, S7-3): the same invariant seen in a different light, the cast lifted as the division is multiplied out and the proof goes through.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2 (or `/ 2` in code), never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:32.2 of recorded speech (692.2 s over 25 frames), about **11:48** with ~0.65 s per scene for tails and gaps. 9 sections, 25 slides. |
| **Assumed audience** | A Rust programmer who has seen a contract (`requires`, `ensures`, `@`) once but has never proved a loop. S1.1 restates the four facts the video relies on. |
| **Thesis** | A loop is proved by an invariant: a fact that holds on entry and is kept by every pass, so it holds at the exit however many passes there were. It is all the prover knows about the loop, so it must be strong enough at the exit to give the postcondition, and say enough about every variable for the overflow checks. Before that, the contract must decide what happens at the edges (overflow); after it, the Why3 IDE shows which goal is stuck and why. A `for` loop has no `i` to talk about, so its invariant talks about `produced`. |
| **One-line answer** | Write the contract, decide about overflow, give the loop an invariant (entry, each pass, exit), and open what won't prove with `-i`. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Contract:** attributes above a function. **`requires`** (precondition): what every caller must promise. **`ensures`** (postcondition): what the function promises back; **`result`** stands for the value returned.
- **View `@`:** turns a machine integer into a mathematical integer, an **`Int`**, which has no ceiling and never overflows; a contract's arithmetic on views is exact.
- **Proved:** when `cargo creusot` succeeds, the postcondition holds for every input the precondition allows. **`cargo creusot --only=coma`**: just compiles, which checks the contract is well-formed.
- **Triangular number:** `1 + 2 + … + n = n (n + 1) / 2`.
- **Overflow:** a `u64` value going past `u64::MAX`. **`wrapping_add`**: addition that wraps instead.
- **Loop invariant** (`#[invariant(…)]` above the loop): a fact that holds when the loop starts and after every pass through the body.
- **Why3 IDE** (opened by `cargo creusot -i`), **Coma file** (`verif/<crate>_rlib/<module path>/<function>.coma`), **goal** / **verification condition**: a fact that must hold at one point in the program. Goal labels `[loop invariant]`, `[sum_up_to ensures]`, `[integer overflow]`.
- **Iterator; `produced`:** the sequence of values a `for` loop's iterator has handed out so far.

### Notation on screen
- **Code is real, short, in JetBrains Mono with ligatures off,** so `<=`, `..=` and `#[…]` look as typed. At most 13 lines in a panel (the whole `while` version, S6.3).
- **Creusot is said "Creu-zoh"**; on screen it is always written Creusot, and the command keeps its code form, `cargo creusot`.
- **Large numbers** in captions with commas (6,074,000,999; 18,446,744,073,709,551,616).
- **Maths in captions** is plain: `n (n + 1) / 2`, `i ≤ n`, `¬(i < n)  ∧  i ≤ n  ⇒  i = n`. In code it is exactly as written, with `@`.
- **Never more than ~3 lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, warm paper-white text #ebe7e0, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours, everywhere,** with a thin bar in each code line's gutter:
  - **Rust code** (the function body, the test): blue #6aa9ff;
  - **contracts** (`requires`, `ensures`, `result`, the `@` views, `Int`): lilac #b39dff;
  - **proof annotations** (`#[invariant(…)]`, `produced`): teal #5ec4b6;
  - **the prover** (the signal box, its lamps unlit): slate #9aa3b5;
  - **proved** green #5fd99a with ✓; **stuck or failing** red #ff6b6b with "?" or ✗;
  - **gold** #ffbf5e for highlights and for bounds (`u64::MAX`, `1000`, the loading gauge's top bar);
  - orange #e08a5b (trusted) is not used in this video.
- **The IDE's own colours** appear only inside the Why3 IDE sketches (S5.1–S5.3): yellow #f2e35c for what a goal must prove, green #5fd99a at low opacity for what it may assume. The real IDE marks unproved goals with blue "?"; the sketches draw that "?" red, so blue stays Rust code (Appendix D).
- **The railway is drawn flat:** dark sleepers, pale rails, signals as simple posts with round lamps, wagons as rounded rectangles. No people, no locomotive faces.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The loop line.** The `while` loop drawn as a railway loop: entry points from the left, the loop itself with the body as a short platform (`i += 1; sum += i;`), and exit points to the right towards a stop marked `sum` (the return). Lineside markers can be placed at the program points. First drawn in S4-1; appears in S4-2, S5-2, S5-4, S6-1, S6-2, S8-1 and S8-2.
2. **The loop-head signal.** A signal at the loop's entry, with a teal plate under its lamp that carries the invariant: blank in S4-1, `i ≤ n` from S4-2, a second plate `sum = i (i + 1) / 2` from S6-1. It clears green each time a train passes it with the plate true. It is the invariant's picture: checked on entry and after every pass, never in between.
3. **The signal box.** A slate cabin labelled *provers*, with a panel of small lamps, one per goal, unlit until a run. It is how results arrive (red "?" stuck, green ✓ proved); it is the main idea of one slide only (S6-3).
4. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only.

The contract card (the `requires` and `ensures` lines, lilac) sits above the function throughout, as part of the code panel; it is not counted as a device.

### Running examples (all from the source)
- **`sum_up_to`, `while` version:**
  ```rust
  pub fn sum_up_to(n: u64) -> u64 {
      let mut sum = 0;
      let mut i = 0;
      while i < n {
          i += 1;
          sum += i;
      }
      sum
  }
  ```
  and its test, `assert_eq!(sum_up_to(4), 10);` (S0–S6).
- **`add_one`** for the recap (S1.1).
- **The four contracts** (S3): `#[requires(n@ < 1000)]`; `#[requires(n@ * (n@ + 1) / 2 <= u64::MAX@)]` (kept); `#[ensures(result@ == (n@ * (n@ + 1) / 2) % (u64::MAX@ + 1))]`; `-> u128`.
- **The `for` version** with `produced` (S7).
- **Crate name** `my-sums`, so the Coma path is `verif/my_sums_rlib/my_sums/sum_up_to.coma` (S5.1; the source's own crate name contains a banned word, Appendix D).

### Pause beats (4 s countdown ring each)
1. **S2.3, why can't it be proved?** The ensures line over the loop, with a hint chip `sum: u64`. *Why can't this contract be proved as it stands?* *(Overflow. `sum` is a `u64`; for a big enough `n` the true sum is larger than the biggest `u64`, so `sum += i` overflows and the function never returns that answer. The largest `n` whose sum fits is 6,074,000,999.)*
2. **S3.4, which ones can be proved?** Four route cards: the simple bound, the exact bound, the wrapping postcondition, the `u128` result, with the body exactly as written. *Which of these four can actually be proved?* *(Only the two preconditions. The wrapping contract still has a plain `+=` in the body, which Creusot checks for overflow, so the body has to use `wrapping_add`. The `u128` version doesn't compile: Rust won't add a `u64` to a `u128`; `sum` has to be declared a `u128` and each `i` converted. A contract describes the code; it doesn't change it.)*
3. **S6.1, what about `sum`?** The first invariant and an empty second one. *What should the invariant say about `sum`, each time round?* *(That `sum` is the triangle of size `i`: `#[invariant(sum@ == i@ * (i@ + 1) / 2)]`.)*

---

## S0. Cold open (~0.7 min) *[pp. 14–15]*

**S0.1: A loop, and a test**
- `sum_up_to(n: u64) -> u64` adds up the whole numbers from 1 to `n` with a `while` loop (code above, under Running examples).
- A test passes: one plus two plus three plus four is ten.
  ```rust
  #[test]
  pub fn test_sum_up_to() {
      // 1 + 2 + 3 + 4 = 10
      assert_eq!(sum_up_to(4), 10);
  }
  ```
- A test checks one input; a contract can say what the answer is for every `n` at once, and Creusot can prove it.
- This function has a loop, and a prover needs one more ingredient before it can check a loop.

*Voiceover (recorded, F01, 30.72 s; cues s1 13.28 · s2 21.28):*
> Here's a function that adds up the whole numbers from one to n, with a loop. And here's a test: sum up to four should be ten, because one plus two plus three plus four is ten. It passes. {s1} But a test checks one input. A contract can say what the answer is for every n at once, and Creu-zoh can prove it. {s2} This time, though, the function has a loop. Before a prover can check a loop, it needs one more ingredient, and that ingredient is what this video is about.

*Animation, slide S0-1 · A loop, and a test*
- On "function" (0.60 s) `sum_up_to` sets in on the left, blue gutter; on "loop." (4.00 s) the four lines of the `while` block take a thin blue bracket.
- **The device: one trial run against the whole timetable.** On "test:" (5.48 s) the test card sets in on the right, and under it a ruled timetable sheet (*illustration*) with two column heads, `n` and `sum_up_to(n)`, and one row filled: on "four" (6.96 s) `4`; on "one" (8.64 s) a caption `1 + 2 + 3 + 4` builds term by term, finishing on "four" (10.64 s); on "ten." (11.36 s) `10` writes into the row; on "passes." (12.24 s) a small green ✓ beside the test card.
- s1 (13.28 s): on "input." (14.72 s) the sheet extends above and below the filled row with empty rows `0, 1, 2, 3, 5, 6, …`, ending in a row `n`, all dim. On "contract" (15.68 s) a lilac contract card clips to the sheet's head: *for every n: 1 + 2 + … + n*; on "every" (17.76 s) the empty rows fill in lilac in one sweep, top to bottom. On "prove" (20.24 s) the signal box (recurring 3) appears small at the right, its lamps unlit.
- s2 (21.28 s): on "loop." (23.20 s) the camera pushes back to the code and the `while` line turns gold. On "ingredient," (26.88 s) a dashed empty slot opens on the line just above `while`, holding a "?"; on "video" (29.60 s) the slot brightens once and holds.

**S0.2: Title: Every Time Round**
- The title, *Every Time Round*, and the subtitle *Proving a loop with Creusot*.
- A road map of five stops: the contract, overflow, the invariant, reading the goals, a `for` loop.

*Voiceover (recorded, F02, 13.20 s; cues s1 2.56):*
> In this video we'll prove that loop. {s1} We'll write its contract, decide what to do about overflow, find the invariant the loop needs, read the goals the prover gets stuck on, and finally switch to a for loop.

*Animation, slide S0-2 · Title: Every Time Round*
- On "prove" (1.28 s) the title sets in large, centred; on "loop." (1.84 s) the subtitle under it.
- **The device: a line diagram of five stations.** s1 (2.56 s): the title lifts to the upper third and a straight line draws across the screen, with five station ticks along it (*illustration*). Each station's name sets as it is said: on "contract," (3.40 s) *the contract*; on "overflow," (5.20 s) *overflow*; on "invariant" (6.76 s) *the invariant*; on "goals" (8.88 s) *reading the goals*; on "for" (12.40 s) *a `for` loop*. The first station's tick fills gold; nothing moves after.

---

## S1. Contracts, in one frame (~0.6 min) *[pp. 13–14]*

**S1.1: Contracts, in one frame**
- A contract sits above a function as attributes:
  ```rust
  use creusot_std::prelude::*;

  #[requires(x@ < i64::MAX@)]
  #[ensures(result@ == x@ + 1)]
  pub fn add_one(x: i64) -> i64 {
      x + 1
  }
  ```
- `requires` is the precondition, what every caller must promise; `ensures` is the postcondition, what the function promises back, where `result` stands for the value returned.
- `@` is the view: it turns a machine integer into a mathematical integer, an `Int`, which has no ceiling and never overflows, so a contract's arithmetic is exact.
- When `cargo creusot` succeeds, the postcondition holds for every input the precondition allows.

*Voiceover (recorded, F03, 36.88 s; cues s1 18.32 · s2 30.64):*
> First, a quick recap of contracts. A contract sits above a function as attributes. Requires is the precondition: what every caller must promise. Ensures is the postcondition: what the function promises back, where result stands for the value returned. {s1} The at sign is the view operator. It turns a machine integer into a mathematical integer, an Int, which has no ceiling and never overflows, so a contract's arithmetic is exact. {s2} And when cargo creu-zoh succeeds, the postcondition holds for every input the precondition allows.

*Animation, slide S1-1 · Contracts, in one frame*
- On "contract" (3.12 s) `add_one` sets in, its body blue; on "attributes." (5.12 s) the two attribute lines lift a few pixels off the function and settle back, lilac gutter.
- On "Requires" (6.32 s) the requires line takes a lilac underline and a side label *precondition: what every caller must promise*; on "Ensures" (10.88 s) the ensures line, *postcondition: what the function promises back*; on "result" (15.44 s) `result` is ringed and a thin arrow runs from it to the return type `-> i64`.
- **The device: the view as a change of colour. `tint`, the video's only one.** s1 (18.32 s): on "at" (18.56 s) each `@` lights gold. On "machine" (21.44 s) a blue value token `x: i64` sits under a gold ceiling line marked `i64::MAX`. On "mathematical" (22.80 s) the token passes through a large `@` and the tint washes it lilac over about a second: `x@ : Int`. On "ceiling" (25.76 s) the ceiling line over the lilac token fades away; by "exact." (29.60 s) the tint is off and the token stays lilac as plain colour.
- s2 (30.64 s): on "succeeds," (31.96 s) a band under the function: the inputs the precondition allows, a lilac strip that stops one tick short of `i64::MAX`. On "every" (34.40 s) small green ✓ marks run along the whole strip at once; on "allows." (36.08 s) the last tick, `i64::MAX`, stays bare.

---

## S2. The contract (~1.5 min) *[pp. 15–16]*

**S2.1: Triangular numbers**
- Adding up one to `n` gives the triangular numbers. Rows of 1, 2, 3, 4 dots make a triangle of 10.
- A second copy, upside down, fills the rest of a 4 × 5 rectangle: 20 dots, so the triangle is half of it.
- In general the sum is `n (n + 1) / 2`, always whole because `n` or `n + 1` is even.

*Voiceover (recorded, F04, 31.52 s; cues s1 12.48 · s2 22.24):*
> So what should the contract say? Adding up one to n gives the triangular numbers. Stack one dot, then two, then three, then four, and you get a triangle of ten dots. {s1} Put a second copy next to it, upside down, and the two together make a rectangle, four by five: twenty dots. So the triangle is half of that. {s2} In general, the sum is n times n plus one, over two. And since either n or n plus one is even, that's always a whole number.

*Animation, slide S2-1 · Triangular numbers*
- On "triangular" (4.48 s) a caption *triangular numbers*. The dots stack, left-aligned: on "one" (6.48 s) one dot; on "two," (7.60 s) a row of two under it; on "three," (8.48 s) three; on "four," (9.36 s) four. On "ten" (11.28 s) a small `10` beside the triangle.
- **The device: the half-turn copy.** s1 (12.48 s): on "second" (12.80 s) a teal copy of the triangle lifts off the first; on "upside" (14.16 s) it turns half a turn about its centre; on "together" (15.76 s) it slides into the gap so the two fill a rectangle. On "four" (17.44 s) the rectangle's sides are labelled `4` and `5`; on "twenty" (18.80 s) `4 × 5 = 20`. On "half" (21.08 s) the teal copy lifts away again: `20 / 2 = 10`.
- s2 (22.24 s): on "general," (22.40 s) the side labels change to `n` and `n + 1`; on "two." (26.00 s) the formula sets in gold: `1 + 2 + … + n = n (n + 1) / 2`. On "even," (29.16 s) the label `n + 1` is marked *one of these is even*; on "whole" (30.68 s) a caption: *always a whole number*.

**S2.2: The postcondition**
- The postcondition, in exact arithmetic:
  ```rust
  #[ensures(result@ == n@ * (n@ + 1) / 2)]
  pub fn sum_up_to(n: u64) -> u64 {
  ```
- `cargo creusot --only=coma` just compiles: a quick check that the contract is well-formed (it typechecks, and it refers to things that exist).
- The full `cargo creusot` fails: the contract is too naive as it stands.

*Voiceover (recorded, F05, 25.60 s; cues s1 9.92 · s2 20.88):*
> So the postcondition says: the result, viewed as an Int, equals n times n plus one, over two, all in exact arithmetic. {s1} Running cargo creu-zoh with only equals coma just compiles. That's a quick way to check the contract is well-formed: it typechecks, and it refers to things that exist. {s2} But the full run fails. As it stands, the contract is too naive.

*Animation, slide S2-2 · The postcondition*
- On "postcondition" (0.32 s) the ensures line types in above `sum_up_to`, lilac. On "result," (2.20 s) `result@` lights; on "equals" (4.20 s) the right-hand side; on "exact" (8.00 s) a small lilac tag `Int` hangs under the line.
- **The device: threads from each name to what it names.** s1 (9.92 s): a terminal strip (*sketch*) prints `$ cargo creusot --only=coma`; on "compiles." (13.44 s) it prints a green line *compiles*. On "well-formed:" (16.48 s) the ensures line is checked: on "typechecks," (17.84 s) each operand gets a tiny `Int` tag; on "refers" (18.88 s) a thread runs from `n@` to the parameter `n: u64`, and another from `result@` to `-> u64`, each tying off with a small knot.
- s2 (20.88 s): the terminal prints `$ cargo creusot`; on "fails." (22.32 s) the signal box (recurring 3) lights one lamp red, "?". On "naive." (24.96 s) a caption: *too naive, so far*.

**S2.3: Pause: why can't it be proved?** *(pause beat 1)*
- Question: why can't this contract be proved as it stands?
- Answer: overflow. `sum` is a `u64`; for a big enough `n` the true sum is larger than the biggest `u64`, so `sum += i` overflows and the function never returns that answer.
- The largest `n` whose sum fits is 6,074,000,999 (computed: its sum is 18,446,744,070,963,499,500; the next one's is past `u64::MAX`).

*Voiceover (recorded, F06, 34.60 s; cues s1 9.64; pause 5.64–9.64):*
> Before fixing it, a question. Why can't this contract be proved as it stands? `<gap 4>` {s1} Because of overflow. sum is a u-sixty-four, and for a big enough n, the true sum is larger than the biggest u-sixty-four. Then sum plus equals i overflows, and the function never returns that answer. The cutoff is just over six billion: n can be at most six billion, seventy-four million, nine hundred and ninety-nine before the sum stops fitting.

*Animation, slide S2-3 · Pause: why can't it be proved?*
- On "question." (1.60 s) a gold question card sets in: the ensures line over the loop, a hint chip `sum: u64`; on "proved" (4.08 s) the question under it: *Why can't this contract be proved as it stands?*
- Pause, 5.64–9.64 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: a loading gauge.** s1 (9.64 s): on "overflow." (10.20 s) the card slides aside and a loading gauge (the frame a wagon must pass under, *illustration*) stands over a short length of track, its top bar gold and labelled `u64::MAX`. On "u-sixty-four," (12.28 s) a wagon labelled `sum` stands before it. On "big" (14.16 s) its load grows as `n` grows; on "larger" (16.36 s) the load rises past the bar's height. On "overflows," (21.16 s) the wagon rolls forward, the load strikes the bar and the bar flashes red; on "never" (22.96 s) the function's return arrow is struck through.
- On "cutoff" (25.16 s) the load sinks back to just under the bar; on "six" (29.00 s) a number counts up beside the gauge to `6,074,000,999`, gold, captioned *the largest n whose sum fits*.

---

## S3. Four ways out (~1.9 min) *[pp. 16–17]*

**S3.1: A simple bound**
- The simplest way out: a precondition that keeps `n` small.
  ```rust
  #[requires(n@ < 1000)]
  #[ensures(result@ == n@ * (n@ + 1) / 2)]
  pub fn sum_up_to(n: u64) -> u64 { … }
  ```
- It rules out overflow with lots of room to spare, but turns away nearly every input that would have worked: everything from 1,000 up to six billion.

*Voiceover (recorded, F07, 17.84 s; cues s1 7.68):*
> There are several ways out. The simplest is a precondition that keeps n small: say, n below a thousand. {s1} That rules out overflow with lots of room to spare. But it also turns away nearly every input that would have worked fine: everything from a thousand up to six billion.

*Animation, slide S3-1 · A simple bound*
- On "simplest" (2.08 s) the precondition line types in above the ensures, lilac, with a gold mark under `1000`.
- **The device: a buffer stop at milepost 1,000. `scale`, the video's only one.** On "small:" (4.40 s) a straight line of track runs across the screen with mileposts `0`, `100`, … `1,000` spread over its whole width; on "thousand." (6.64 s) a buffer stop sets down at milepost 1,000. s1 (7.68 s): on "overflow" (8.40 s) the track up to the buffer stop is laid green, *allowed*.
- On "turns" (11.64 s) the scale effect runs out: the line and its mileposts shrink towards the left until milepost 1,000 and its buffer stop are a few pixels from `0`, and new mileposts read `1 billion`, `2 billion`, … `6 billion`; the effect is over by "worked" (13.76 s).
- On "everything" (15.08 s) the stretch from the buffer stop to milepost 6,074,000,999 is laid as dashed grey track, *turned away, but would work*; on "billion." (17.12 s) the line beyond it turns red, *overflows*.

**S3.2: The exact bound**
- The second way is exact: require that the answer itself fits.
  ```rust
  #[requires(n@ * (n@ + 1) / 2 <= u64::MAX@)]
  #[ensures(result@ == n@ * (n@ + 1) / 2)]
  pub fn sum_up_to(n: u64) -> u64 { … }
  ```
- Now every `n` whose answer fits is allowed, and only those.
- The precondition is written with views: the multiplication happens on mathematical integers, so the check itself can't overflow. This is the version the video keeps.

*Voiceover (recorded, F08, 25.52 s; cues s1 11.28 · s2 15.76):*
> The second way is exact: require that the answer itself fits. n times n plus one, over two, must be at most the largest u-sixty-four. {s1} Now every n whose answer fits is allowed, and only those. {s2} Notice the precondition is written with views. The multiplication happens on mathematical integers, so the check itself can't overflow. This is the version we'll keep.

*Animation, slide S3-2 · The exact bound* (callback: S3-1's line of mileposts)
- On "exact:" (1.12 s) the requires line rewrites to the exact bound; on "fits." (4.08 s) `<= u64::MAX@` turns gold. On "largest" (8.88 s) a small gold tag: `u64::MAX = 18,446,744,073,709,551,615`.
- s1 (11.28 s): S3-1's line returns at the scale it ended on. On "every" (11.60 s) the buffer stop rolls from milepost 1,000 along the line, the dashed grey track turning green under it; on "allowed," (13.60 s) it stops exactly at milepost 6,074,000,999. On "only" (14.40 s) the red beyond it stays red.
- **The device: the check's arithmetic on a lilac ledger with no end.** s2 (15.76 s): on "views." (17.84 s) the three `@`s in the requires line light. On "multiplication" (18.72 s) a lilac ledger strip unrolls under it with the product for the largest allowed `n`, `n@ * (n@ + 1) = 36,893,488,141,926,999,000`, and beside it a gold bar the length of `u64::MAX`; the product's lilac bar runs about twice as far. On "overflow." (23.36 s) the lilac bar's end stays open, with no frame to hit (*on Int*). On "keep." (25.28 s) a green pin on the requires line: *the version we keep*.

**S3.3: Or change the promise**
- Two ways that change what the function promises:
  - allow overflow and say so: the result is the true sum, modulo 2^64:
    ```rust
    #[ensures(result@ == (n@ * (n@ + 1) / 2) % (u64::MAX@ + 1))]
    ```
  - give the result a type big enough for any answer: `pub fn sum_up_to(n: u64) -> u128 { … }`.
- One detail in the modulus: `u64::MAX@ + 1` adds on `Int`s. Without the view it would be `u64` arithmetic, where `u64::MAX + 1` wraps around to 0.

*Voiceover (recorded, F09, 30.16 s; cues s1 10.48 · s2 16.40):*
> The other two ways change what the function promises. One allows overflow, and says so: the result is the true sum, modulo two to the sixty-four. {s1} The other gives the result a type big enough for any answer: a u-one-twenty-eight. {s2} One detail in that modulus. It's u-sixty-four max, viewed, plus one, so the addition happens on Ints. Without the view it would be u-sixty-four arithmetic, where max plus one wraps around to zero.

*Animation, slide S3-3 · Or change the promise*
- **The device: a circle line for the modulus, then a change of gauge.** On "allows" (3.84 s) a lilac card, *allow overflow, and say so*, with the wrapping ensures line. On "true" (7.28 s) a ring of track draws beside it (*illustration*), one point marked `0`, its length labelled `2^64`; on "modulo" (8.16 s) a marker runs round the ring more than once and stops: where it stops is the result.
- s1 (10.48 s): a blue card, *a result type big enough*, with `-> u128`. On "big" (12.16 s) a short length of track beside it widens its gauge, the rails spreading apart from a label `u64` to a label `u128`; on "u-one-twenty-eight." (14.32 s) `u128` takes a gold underline.
- s2 (16.40 s): on "modulus." (17.44 s) the camera pushes onto `(u64::MAX@ + 1)`. On "viewed," (20.40 s) under it, lilac: `u64::MAX@ + 1 = 18,446,744,073,709,551,616` *(on Int)*. On "Without" (24.40 s) beside it, blue: `u64::MAX + 1`; on "wraps" (28.80 s) its result rolls over to `0`, red *(on u64)*.

**S3.4: Pause: which ones can be proved?** *(pause beat 2)*
- Question: with the loop exactly as it is, which of the four can be proved?
- Answer: only the two preconditions.
  - The wrapping contract: the body still uses a plain `+=`, and Creusot checks every plain addition for overflow, so the body has to use `wrapping_add` instead.
  - The `u128` version doesn't even compile: Rust won't add a `u64` to a `u128`. `sum` has to be declared a `u128`, and each `i` converted as it's added.
- A contract describes the code; it doesn't change it.

*Voiceover (recorded, F10, 40.60 s; cues s1 9.56; pause 5.56–9.56):*
> So, with the loop exactly as it is, which of these four can actually be proved? `<gap 4>` {s1} Only the two preconditions. For the wrapping contract, the body still uses a plain plus equals, and Creu-zoh checks every plain addition for overflow, so the body has to use wrapping add instead. And the u-one-twenty-eight version doesn't even compile: sum becomes a u-one-twenty-eight, and Rust won't add a u-sixty-four to it. sum has to be declared as a u-one-twenty-eight, and each i converted as it's added. A contract describes the code. It doesn't change it.

*Animation, slide S3-4 · Pause: which ones can be proved?*
- On "loop" (0.96 s) the loop body sets in small, `sum += i;` marked gold. **The device: four route cards, and a coupling that won't couple.** On "four" (3.52 s) four cards deal into a 2 × 2 grid: `requires(n@ < 1000)`, `requires(… <= u64::MAX@)`, `ensures(… % (u64::MAX@ + 1))`, `-> u128`; on "proved?" (4.80 s) the question over them.
- Pause, 5.56–9.56 s: the countdown ring empties in the top-right corner. Nothing else moves.
- s1 (9.56 s): on "two" (10.12 s) the two requires cards take a green ✓. On "wrapping" (12.00 s) the wrap card turns over: on "plain" (14.44 s) `sum += i;` with `+=` in red; on "overflow," (18.60 s) a red label `[integer overflow]` beside it; on "wrapping" (20.76 s) the line rewrites to `sum = sum.wrapping_add(i);` (*for example*).
- On "u-one-twenty-eight" (23.00 s) the `u128` card turns over: on "compile:" (25.40 s) two wagons, `sum: u128` and `i: u64`, roll together and their couplings don't meet, one higher than the other. On "declared" (32.20 s) the code above them shows `let mut sum: u128 = 0;`, and on "converted" (35.16 s) `sum += i as u128;` (*for example*): an adaptor drops between the couplings and they couple. On "describes" (37.72 s) a caption: *a contract describes the code; it doesn't change it*.

---

## S4. Loop invariants (~1.2 min) *[p. 17]*

**S4.1: What a loop needs**
- With the exact bound the contract is true, but `cargo creusot` still can't prove it: a prover can't run the loop for every possible `n`. It needs a summary of what the loop keeps true.
- That summary is a **loop invariant**: a fact that holds when the loop starts and still holds after every pass through the body.
- If it holds on entry and each pass preserves it, it holds on exit too, however many passes there were. It is all the prover gets to know about the loop.

*Voiceover (recorded, F11, 34.16 s; cues s1 15.40 · s2 23.84):*
> Say we keep the exact bound. The contract is now true, but cargo creu-zoh still can't prove it. The problem is the loop. A prover can't run the loop for every possible n; it needs a summary of what the loop keeps true. {s1} That summary is called a loop invariant: a fact that holds when the loop starts, and still holds after every pass through the body. {s2} If it holds on entry, and each pass preserves it, then it holds on exit too, however many passes there were. And that is all the prover gets to know about the loop.

*Animation, slide S4-1 · What a loop needs*
- On "exact" (0.80 s) the exact requires line and the ensures line lock above the function; on "still" (5.44 s) the signal box's lamp stays red.
- **The device: the loop unrolled to the horizon. `linear-progressive-blur`, the video's only one.** On "loop." (8.16 s) the loop's body is copied out pass after pass as track sections running away into the distance in perspective, labelled `pass 1`, `pass 2`, `pass 3`, …; on "run" (9.92 s) the blur takes hold along the line, sharp at the front and lost towards the horizon; on "possible" (11.28 s) far labels such as `pass 6,074,000,999` are only smears. On "summary" (12.88 s) the blur's window ends and the unrolled track folds back into a single loop.
- s1 (15.40 s): the loop line (recurring 1) draws, entry points, loop, exit points. On "invariant:" (17.12 s) the loop-head signal (recurring 2) stands at the loop's entry, its plate teal and blank. On "starts," (19.76 s) a train enters and the signal clears green as it passes; on "every" (21.92 s) the train goes round the loop once and the signal clears again as it passes it a second time.
- s2 (23.84 s): on "entry," (24.56 s) a teal tick at the entry points; on "preserves" (26.08 s) a teal arc drawn once round the loop; on "exit" (27.92 s) the exit points swing, the train leaves, and a teal tick lands at the exit. On "all" (32.00 s) everything inside the loop dims: only the signal and its plate stay lit, *all the prover knows*.

**S4.2: A first invariant**
- The invariant is an attribute just above the `while`:
  ```rust
  let mut sum = 0;
  let mut i = 0;
  #[invariant(i@ <= n@)]
  while i < n {
      i += 1;
      sum += i;
  }
  ```
- On entry `i = 0`, so it holds. In the body the loop condition gives `i < n`, so after `i += 1`, `i ≤ n` still. At the exit the condition is false, `¬(i < n)`, and with the invariant that means `i = n`.
- It could be written without views, `#[invariant(i <= n)]`: comparing two machine integers needs no view; arithmetic is where the view matters.

*Voiceover (recorded, F12, 35.92 s; cues s1 6.96 · s2 10.28 · s3 18.80 · s4 28.00):*
> Here's a first invariant, written as an attribute just above the while: i is at most n. {s1} On entry, i is zero, so that's true. {s2} In the body, the loop condition says i is below n, so after i goes up by one, i is still at most n. {s3} And at the exit, the loop condition is false, so i is not below n. Together with the invariant, that means i equals n. {s4} You could also write this one without the views. Comparing two machine integers is fine as it is; it's arithmetic where the view matters.

*Animation, slide S4-2 · A first invariant*
- On "invariant," (0.88 s) the line `#[invariant(i@ <= n@)]` types in, teal; on "above" (3.36 s) a short tick links it to `while i < n {`. On "most" (5.52 s) the loop-head signal's plate (recurring 2) reads `i ≤ n`.
- **The device: mileposts from 0 to n, with the train never past the n post.** Beside the loop line, a straight line with mileposts `0 … n`, the `n` post gold. s1 (6.96 s): on "zero," (8.32 s) a train marker stands at milepost 0, and the signal clears green with `0 ≤ n` on its plate.
- s2 (10.28 s): on "below" (13.16 s) the marker stands somewhere before `n`, a dashed bracket *i < n* behind it; on "one," (15.84 s) it moves one post on; on "still" (17.12 s) the signal clears again: `i + 1 ≤ n`.
- s3 (18.80 s): on "false," (20.80 s) the marker is at the `n` post and the loop's points swing to the exit. On "equals" (26.56 s) two facts slide together under the line: `¬(i < n)  ∧  i ≤ n  ⇒  i = n`.
- s4 (28.00 s): on "without" (29.40 s) the line is rewritten `#[invariant(i <= n)]`, the two `@` lifting off; on "Comparing" (30.56 s) a caption *comparing: no view needed*; on "arithmetic" (33.92 s) a second caption, *arithmetic: the view matters*, beside `n@ * (n@ + 1)`.

---

## S5. Reading the goals (~2.2 min) *[pp. 17–19]*

**S5.1: Open the IDE**
- `cargo creusot` still fails. `-i` opens the Why3 IDE; to focus on one function, give it that function's Coma file:
  ```
  cargo creusot -i verif/my_sums_rlib/my_sums/sum_up_to.coma
  ```
- Coma files live under `verif/`; next a folder named after the crate with `_rlib` on the end, then the module path, and last the function's name, `.coma`.
- The crate here is `my-sums`; in the folder names the dash becomes an underscore, as it does when the crate is named in Rust code.

*Voiceover (recorded, F13, 36.16 s; cues s1 15.44 · s2 27.28):*
> That invariant is a start, but cargo creu-zoh still fails, so let's look at what the prover is stuck on. Dash i opens the Why3 IDE, and to focus on one function, you give it that function's Coma file. {s1} Coma files live under verif. Next comes a folder named after the crate, with underscore r-lib on the end, then the module path, and last the function's name, dot coma. {s2} The crate here is called my dash sums. In the folder names, the dash becomes an underscore, just as it does when you name the crate in Rust code.

*Animation, slide S5-1 · Open the IDE*
- On "fails," (4.00 s) the signal box's lamp, red; on "stuck" (6.80 s) the camera turns to a terminal strip.
- **`vignette`, the video's only one.** On "Dash" (8.00 s) the terminal types `$ cargo creusot -i`; on "IDE," (10.16 s) an empty window outline, *sketch of the Why3 IDE*. On "focus" (11.44 s) a column of Coma files sits in the frame (`sum_up_to.coma` among a few others, *for example*), and the vignette closes in on `sum_up_to.coma` until it is the only thing lit; the vignette eases off by "file." (14.56 s) and the command completes to the full path.
- **The device: the path read as a route through junctions.** s1 (15.44 s): the path lifts out large and is laid along a route that forks at each `/`, one branch taken and the others faint (*illustration*). On "verif." (16.80 s) `verif/`, *Coma files*; on "crate," (19.76 s) `my_sums_rlib/`, and on "r-lib" (21.28 s) its `_rlib` lights; on "module" (23.20 s) `my_sums/`, *module path*; on "name," (25.44 s) `sum_up_to` and on "coma." (26.32 s) `.coma`.
- s2 (27.28 s): on "sums." (29.36 s) the crate name `my-sums` sets above the route; on "dash" (31.76 s) its `-` drops to the baseline and becomes `_`, and a thread runs from `my_sums` to both of its places in the path. On "Rust" (35.28 s) a line under it: `use my_sums::sum_up_to;` (*for example*).

**S5.2: Five goals**
- The goal tree (*sketch of the Why3 IDE*) lists five goals, each a verification condition: a fact that must hold at one point in the program.
  ```
  [loop invariant]
  [sum_up_to ensures]
  [integer overflow]
  [integer overflow]
  [loop invariant]
  ```
- First `[loop invariant]`: the invariant holds on entry. Inside the body, from any `i` and `sum` where the invariant and the loop condition hold: `i += 1` must not overflow (first `[integer overflow]`), nor may `sum += i` (second). Then the invariant holds again at the end of the body (second `[loop invariant]`).
- At the exit the postcondition must hold: `[sum_up_to ensures]`, listed second, which is only the order the goals happen to be generated in.

*Voiceover (recorded, F14, 37.20 s; cues s1 8.80 · s2 13.76 · s3 23.28 · s4 25.92 · s5 29.44):*
> The tree on the left lists five goals. Each is a verification condition: a fact that must hold at one point in the program. {s1} The first loop invariant goal says the invariant holds when the loop starts. {s2} Inside the body, starting from any i and sum where the invariant and the loop condition hold, i plus equals one must not overflow. {s3} Nor may sum plus equals i. {s4} Then the invariant has to hold again at the end of the body. {s5} And at the exit, the postcondition must hold. It's listed second in the tree, which is just the order the goals happen to be generated in.

*Animation, slide S5-2 · Five goals*
- On "tree" (0.28 s) the IDE sketch's left pane: the goal tree under `sum_up_to`, five rows, each with a red "?". On "five" (1.60 s) the rows number themselves 1–5.
- **The device: goals pinned to the loop line at their program points.** The loop line (recurring 1) sits to the right, with the code's lines beside it. On "verification" (3.60 s) a caption, *verification condition: a fact that must hold at one point*; on "point" (7.28 s) five empty lineside markers appear on the loop line: at the entry, at `i += 1`, at `sum += i`, at the end of the body, at the exit.
- s1 (8.80 s): on "first" (8.96 s) row 1 lifts out of the tree and flies to the entry marker; `let mut i = 0;` lights in the code.
- s2 (13.76 s): on "any" (15.52 s) a train on the loop carries tags `i = ?` and `sum = ?`; on "hold," (18.96 s) the loop-head signal's plate lights; on "overflow." (22.08 s) row 3 flies to the `i += 1` marker.
- s3 (23.28 s): on "sum" (23.92 s) row 4 flies to the `sum += i` marker. s4 (25.92 s): on "again" (27.44 s) row 5 flies to the end of the body.
- s5 (29.44 s): on "exit," (29.84 s) row 2 flies to the exit marker; on "second" (33.04 s) a thin line runs back from it to its slot, second in the tree; on "order" (34.96 s) a caption: *the tree's order is arbitrary*.

**S5.3: Yellow and green**
- Click a goal and open the `lib.rs` tab: the code appears with highlights (*sketch of the Why3 IDE*).
- For `[sum_up_to ensures]`: yellow is what the goal must prove (the `ensures` clause); green is what it may assume (the `requires` clause and the invariant).
- Both `[loop invariant]` goals highlight the invariant in yellow; one also highlights the `0` that `i` starts at (the entry check), the other the `1` in `i += 1` (the check after a pass).

*Voiceover (recorded, F15, 32.48 s; cues s1 17.84):*
> To see where a goal comes from, click it, and open the lib dot rs tab. The code appears with highlights. Yellow is what the goal is trying to prove: here, the ensures clause. Green marks what it gets to assume: the requires clause, and the invariant. {s1} The two loop invariant goals both highlight the invariant in yellow. But one also highlights the zero that i starts at, so that's the entry check. The other highlights the one in i plus equals one, so that's the check after a pass.

*Animation, slide S5-3 · Yellow and green*
- On "click" (2.00 s) a pointer clicks `[sum_up_to ensures]` in the tree; on "lib" (3.44 s) a `lib.rs` tab opens in the right pane with the whole annotated function.
- **The device: two highlighter strokes, then a spot-the-difference.** On "Yellow" (7.60 s) a yellow highlighter strokes the ensures line; on "prove:" (9.68 s) a key chip, *yellow: must prove*. On "Green" (12.56 s) a green highlighter: on "requires" (15.04 s) the requires line, on "invariant." (16.64 s) the invariant line; a second key chip, *green: may assume*.
- s1 (17.84 s): the pane splits into two copies side by side, each headed `[loop invariant]`; on "yellow." (21.24 s) both show the invariant in yellow and are otherwise identical. On "zero" (23.44 s) the left copy's `0` in `let mut i = 0;` is circled, *entry check*; on "one" (28.28 s) the right copy's `1` in `i += 1;` is circled, *after a pass*. The two circles are the only difference.

**S5.4: What's stuck**
- Some goals already prove: both invariant goals, and `i += 1` (the loop condition says `i < n`, so adding one can't overflow).
- `sum += i` can't be checked, and neither can the postcondition, for the same reason: the invariant says nothing about `sum`. As far as the prover knows, after a few passes `sum` could be anything.

*Voiceover (recorded, F16, 25.44 s; cues s1 12.40):*
> Some of these already prove. Both invariant goals are fine, and so is i plus equals one: the loop condition says i is below n, so adding one can't overflow. {s1} But sum plus equals i can't be checked, and neither can the postcondition, for the same reason. The invariant says nothing at all about sum. As far as the prover knows, after a few passes sum could be anything.

*Animation, slide S5-4 · What's stuck*
- The loop line with its five goal markers, as S5-2 left it. On "Both" (2.32 s) the two invariant markers' lamps turn green; on "one:" (6.16 s) the `i += 1` lamp; on "below" (8.92 s) a caption *i < n, so i + 1 fits*.
- s1 (12.40 s): on "checked," (14.92 s) the `sum += i` lamp stays red with its "?"; on "postcondition," (16.24 s) the exit lamp, red "?".
- **The device: weather over what the invariant doesn't cover. `rain-fall`, the video's only one.** On "nothing" (19.52 s) the signal's plate `i ≤ n` is pulled close: it mentions `i` and `n`, nothing else. Rain sets in over the stretch of line where the `sum` wagon stands, the signal and its plate left dry. On "passes" (23.68 s) the wagon's readout `sum = …` blurs behind the rain, flickering through values; on "anything." (24.96 s) it shows only `?`, and the rain holds to the end of the scene.

---

## S6. Completing the invariant (~1.1 min) *[pp. 19–20]*

**S6.1: Pause: what about sum?** *(pause beat 3)*
- Question: what should the invariant say about `sum`, each time round?
- Answer: that `sum` is the sum of the numbers up to `i`, the same triangle formula with `i` in place of `n`:
  ```rust
  #[invariant(sum@ == i@ * (i@ + 1) / 2)]
  ```

*Voiceover (recorded, F17, 20.36 s; cues s1 9.48; pause 5.49–9.48):*
> So what's missing? What should the invariant say about sum, each time round? `<gap 4>` {s1} That sum is the sum of the numbers up to i: the same triangle formula, with i in place of n. sum equals i times i plus one, over two.

*Animation, slide S6-1 · Pause: what about sum?*
- On "missing?" (0.88 s) the code: `#[invariant(i@ <= n@)]` and under it a gold placeholder `#[invariant(/* ? */)]`. **The device: the signal's second plate.** On "sum," (3.76 s) the loop-head signal gets an empty second plate under its first; on "round?" (4.88 s) the question, *What should the invariant say about sum?*
- Pause, 5.49–9.48 s: the countdown ring empties in the top-right corner. Nothing else moves.
- s1 (9.48 s): on "numbers" (11.08 s) a triangle of dots of size `i` stands beside the `sum` wagon (callback: S2-1's triangle). On "triangle" (13.32 s) the formula `n (n + 1) / 2` sets, and on "place" (15.28 s) each `n` is swapped for `i`. On "equals" (17.00 s) the placeholder becomes `#[invariant(sum@ == i@ * (i@ + 1) / 2)]`, teal, and on "two." (19.64 s) the second plate reads `sum = i (i + 1) / 2`.

**S6.2: Why it's enough**
- On entry, `i` and `sum` are both 0, and 0 is the triangle of size 0.
- In the body, adding the new `i` to a triangle of size `i` gives the triangle of size `i + 1`: one more row.
- At the exit, `i = n`, so `sum` is exactly what the postcondition promises.
- The overflow goal now has what it needs: the new sum is a triangle of size at most `n`, and the precondition says that fits in a `u64`.

*Voiceover (recorded, F18, 30.88 s; cues s1 1.52 · s2 7.76 · s3 15.76 · s4 21.52):*
> Check it the same way. {s1} On entry, i and sum are both zero, and zero is the triangle of size zero. {s2} In the body, adding the new i to a triangle of size i gives the triangle of size i plus one: one more row. {s3} At the exit, i equals n, so sum is exactly what the postcondition promises. {s4} And the overflow goal now has what it needs. The new sum is a triangle of size at most n, and the precondition says that fits in a u-sixty-four.

*Animation, slide S6-2 · Why it's enough*
- The loop line with its two-plate signal, and the triangle of dots beside the `sum` wagon. **The device: a row coupled on at each pass.**
- s1 (1.52 s): on "zero," (4.08 s) the wagon is empty and its tags read `i = 0`, `sum = 0`; on "triangle" (5.84 s) an empty triangle outline, size `0`; the second plate lights green, `0 = 0`.
- s2 (7.76 s): on "new" (9.20 s) a flat wagon carrying a row of `i + 1` dots rolls up; on "gives" (11.68 s) it couples under the triangle's base and the triangle grows by one row; on "row." (14.88 s) the plate clears green: `sum + (i + 1) = (i + 1) (i + 2) / 2`.
- s3 (15.76 s): on "equals" (17.04 s) the train passes the exit points with `i = n` on its tag; on "promises." (20.48 s) the plate's `i` changes to `n` and the plate slides across onto the ensures line, which takes a ✓.
- s4 (21.52 s): on "overflow" (21.76 s) S2-3's loading gauge returns (callback) over the line; on "size" (25.92 s) the triangle of size at most `n` passes under it, a hair below the bar; on "precondition" (27.92 s) the bar's label changes to the requires line: *fits, by the precondition*.

**S6.3: Proved**
- The whole function, with the exact precondition, the postcondition and two invariants:
  ```rust
  #[requires(n@ * (n@ + 1) / 2 <= u64::MAX@)]
  #[ensures(result@ == n@ * (n@ + 1) / 2)]
  pub fn sum_up_to(n: u64) -> u64 {
      let mut sum = 0;
      let mut i = 0;
      #[invariant(i@ <= n@)]
      #[invariant(sum@ == i@ * (i@ + 1) / 2)]
      while i < n {
          i += 1;
          sum += i;
      }
      sum
  }
  ```
- `cargo creusot` again: every goal proves. The loop computes the triangle formula for every `n` whose answer fits.

*Voiceover (recorded, F19, 14.80 s; cues s1 6.32):*
> Here's the whole function: the exact precondition, the postcondition, and two invariants. {s1} Run cargo creu-zoh again, and every goal proves. The loop computes the triangle formula, for every n whose answer fits.

*Animation, slide S6-3 · Proved*
- On "whole" (0.48 s) the full function sets into one panel. On "precondition," (2.32 s) the requires line lights lilac, on "postcondition," (3.44 s) the ensures line, on "invariants." (5.04 s) both invariants teal.
- **The device: the signal box panel clearing, lamp by lamp.** s1 (6.32 s): on "Run" (6.32 s) a terminal strip (*sketch*), `$ cargo creusot`. On "every" (8.40 s) the signal box (recurring 3) comes forward, its five lamps labelled with the five goals; they turn green one after another, left to right, the last by "proves." (9.20 s).
- On "fits." (14.08 s) S3-2's line of mileposts returns small under the panel (callback), green all the way to the buffer stop at 6,074,000,999.

---

## S7. A for loop (~1.6 min) *[pp. 20–21]*

**S7.1: A for loop**
- The idiomatic version:
  ```rust
  let mut sum = 0;
  for i in 1..=n {
      sum += i;
  }
  sum
  ```
- It is harder to verify: a `for` loop is an iterator underneath, and the proof has to reason about it.
- The invariant can't talk about `i`: it has to hold before the first pass and after the last one, when there is no current value of `i` at all.

*Voiceover (recorded, F20, 23.20 s; cues s1 7.68 · s2 14.64):*
> A Rust programmer would write this with a for loop: for i in one to n inclusive, add i to sum. {s1} That's harder to verify. A for loop is really an iterator underneath, and the proof has to reason about it. {s2} And the invariant can't talk about i, because it has to hold before the first pass and after the last one, when there's no current value of i at all.

*Animation, slide S7-1 · A for loop*
- On "for" (2.08 s) the `for` version types in, blue; on "inclusive," (5.08 s) `..=` takes a gold underline.
- **The device: a tablet instrument that hands out one numbered tablet at a time.** s1 (7.68 s): on "iterator" (11.24 s) `1..=n` lifts out of the code into a slate cabinet with a slot (a single-line tablet instrument, *illustration*) holding a stack of tablets numbered `1`, `2`, … `n`; on "reason" (13.36 s) a label over the slot, `(1..=n).next()`: *hands out the next value, or None*.
- s2 (14.64 s): on "talk" (15.96 s) a teal plate with a slot for `i`. On "before" (18.12 s) the slot is empty and the instrument still full: no tablet drawn yet. On "after" (19.76 s) the instrument is empty, a label `None` on its slot, and the plate's slot is empty again. On "value" (21.92 s) the two empty slots stand side by side, *no i*.

**S7.2: produced**
- Creusot gives every `for` loop a special variable, `produced`: the sequence of values the iterator has handed out so far. It starts empty and each pass adds one element, so its length is the number of passes so far, which is also the last value of `i`.
- The invariant becomes: `sum` is the triangle whose size is the length of `produced`:
  ```rust
  #[invariant(sum@ == produced.len() * (produced.len() + 1) / 2)]
  ```
- `i@ <= n@` isn't needed any more: `i` isn't in scope there, and every `for` loop also gets an invariant of its own from the range's specification, which already says what values it can hand out.

*Voiceover (recorded, F21, 38.08 s; cues s1 18.60 · s2 24.36):*
> Instead, Creu-zoh gives every for loop a special variable called produced: the sequence of values the iterator has handed out so far. It starts empty, and each pass adds one element. So its length is the number of passes so far, which is also the last value of i. {s1} The invariant becomes: sum is the triangle whose size is the length of produced. {s2} The other invariant, i at most n, isn't needed any more. i isn't even in scope there, and every for loop also gets an invariant of its own, from the range's specification, which already says what values it can hand out.

*Animation, slide S7-2 · produced*
- **The device: the drawn tablets threaded on a hoop, in order.** On "produced:" (4.16 s) a teal hoop labelled `produced` hangs beside S7-1's instrument; on "empty," (9.68 s) it is shown bare, `[]`. On "each" (10.60 s) tablet `1` is drawn from the slot and threaded onto the hoop, then `2`, then `3`: `[1, 2, 3]`. On "length" (13.20 s) a counter beside the hoop, `produced.len() = 3`; on "last" (16.88 s) the last tablet threaded, `3`, is marked *= the last i*.
- s1 (18.60 s): on "becomes:" (19.36 s) the invariant line types in, teal; on "length" (22.80 s) its `produced.len()` is linked to the hoop's counter by a thin line.
- s2 (24.36 s): on "invariant," (24.72 s) `#[invariant(i@ <= n@)]` appears dim above it, and on "needed" (27.20 s) it is struck through. On "scope" (29.44 s) a bracket marks the scope of `i`, the loop's body, ending short of the invariant line. On "specification," (34.44 s) a plate on the instrument's front: *range 1..=n: hands out only 1 … n*; on "out." (37.60 s) the plate brightens once.

**S7.3: One more wrinkle**
- In principle that's enough; in practice the provers don't manage it, probably because of the division.
- Multiply both sides by two. The same fact, with no division in it, and the proof goes through:
  ```rust
  #[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))]
  ```
- Small rewrites like this are a normal part of working with automatic provers: when a fact is true but won't prove, try saying it another way.

*Voiceover (recorded, F22, 27.52 s; cues s1 6.88 · s2 18.80):*
> In principle that's enough. In practice, the provers don't manage it, probably because of the division. {s1} So multiply both sides by two: twice sum equals the length times the length plus one. It's the same fact, with no division in it, and now the proof goes through. {s2} Small rewrites like this are a normal part of working with automatic provers. When a fact is true but won't prove, try saying it another way.

*Animation, slide S7-3 · One more wrinkle*
- On "principle" (0.16 s) the `produced` invariant with the division; on "manage" (3.84 s) the signal box's lamp turns red; on "division." (5.76 s) the `/ 2` takes a red underline.
- **The device: `/ 2` crossing the equals sign.** s1 (6.88 s): on "multiply" (7.20 s) the `/ 2` lifts off the right-hand side, passes over `==` and lands on the left as `* 2`; the line settles as `#[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))]` by "one." (12.80 s).
- **`white-balance`, the video's only one.** On "same" (14.00 s) the old line is laid over the new one under a cool, blue-grey cast; over about two seconds the white balance warms it to neutral as it fades into the new line, the effect ending by "now" (16.48 s). On "through." (17.60 s) the lamp turns green.
- s2 (18.80 s): on "rewrites" (19.12 s) a caption, *a normal part of working with automatic provers*; on "another" (26.64 s) a second line, *true but won't prove? say it another way*.

**S7.4: The for loop, proved**
- The `for` version in full: the same contract, one invariant about `produced`, no counter to manage:
  ```rust
  #[requires(n@ * (n@ + 1) / 2 <= u64::MAX@)]
  #[ensures(result@ == n@ * (n@ + 1) / 2)]
  pub fn sum_up_to(n: u64) -> u64 {
      let mut sum = 0;
      #[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))]
      for i in 1..=n {
          sum += i;
      }
      sum
  }
  ```
- `cargo creusot` proves it.

*Voiceover (recorded, F23, 9.52 s; cues s1 7.52):*
> Here's the for loop version in full: the same contract, one invariant about produced, and no counter to manage. {s1} And cargo creu-zoh proves it.

*Animation, slide S7-4 · The for loop, proved*
- **The device: the counter uncoupled.** On "full:" (1.52 s) the `while` version from S6.3 sets in whole; on "same" (2.48 s) its requires and ensures lines stay where they are, lit lilac. On "invariant" (3.84 s) its two invariants are replaced by the one `produced` invariant and `while i < n {` by `for i in 1..=n {`. On "counter" (6.00 s) the counter's two remaining lines, `let mut i = 0;` and `i += 1;`, uncouple like wagons and roll off to the left, and the code closes up into the `for` version.
- s1 (7.52 s): a terminal strip (*sketch*), `$ cargo creusot`; on "proves" (8.72 s) the signal box's lamp turns green.

---

## S8. Outro (~0.7 min)

**S8.1: Proving a loop**
- The pattern:
  1. Write the contract: what the function does, for every input.
  2. Decide what happens at the edges, like overflow, and say it in the contract, or change the code to match.
  3. Give the loop an invariant: true on entry, kept by every pass, strong enough at the exit to give the postcondition.
  4. When a goal won't prove, open it, and read what it has to show and what it gets to assume.

*Voiceover (recorded, F24, 28.32 s; cues s1 7.20 · s2 14.08 · s3 22.56):*
> So here's the pattern for proving a loop. Write the contract: what the function does, for every input. {s1} Decide what happens at the edges, like overflow, and say it in the contract, or change the code to match. {s2} Give the loop an invariant: something true on entry, kept by every pass, and strong enough at the exit to give you the postcondition. {s3} And when a goal won't prove, open it, and read what it has to show and what it gets to assume.

*Animation, slide S8-1 · Proving a loop*
- **The device: a working timetable of four entries, each with a small picture from earlier** (callbacks: S0-1's contract card, S3-2's buffer stop, S4-1's loop-head signal, S5-3's highlighter strokes). On "contract:" (3.36 s) row 1, *Write the contract*, with the contract card in miniature; on "every" (5.92 s) its note, *for every input*.
- s1 (7.20 s): on "edges," (8.48 s) row 2, *Decide about the edges*, with the buffer stop; on "contract," (11.12 s) *say it in the contract*, on "change" (12.24 s) *or change the code*.
- s2 (14.08 s): on "invariant:" (14.92 s) row 3, *Give the loop an invariant*, with the loop-head signal; its three notes: on "entry," (16.88 s) *true on entry*, on "kept" (17.60 s) *kept by every pass*, on "strong" (19.44 s) *strong enough at the exit*.
- s3 (22.56 s): on "open" (24.40 s) row 4, *Open what won't prove* (`cargo creusot -i`), with the two highlighter strokes; on "show" (26.24 s) *yellow: what it has to show*; on "assume." (27.60 s) *green: what it gets to assume*.

**S8.2: Every time round**
- A test checks the inputs you thought to try. An invariant is a promise about every pass of the loop, for every `n` the contract allows.
- It holds every time round. The title, *Every Time Round*.

*Voiceover (recorded, F25, 11.52 s; cues s1 9.52):*
> A test checks the inputs you thought to try. An invariant is a promise about every pass of the loop, for every n the contract allows. {s1} It holds every time round.

*Animation, slide S8-2 · Every time round*
- **The device: one trial run against a signal that clears every time round.** On "test" (0.24 s) S0-1's timetable returns (callback) with its one filled row, `4 → 10`; on "try." (2.56 s) the rows around it dim.
- On "invariant" (3.52 s) the loop line with its two-plate signal slides in beside it; on "every" (5.36 s) a train goes round the loop and the signal clears green each time it passes, three times, a little quicker each time; on "allows." (8.68 s) the train runs on round without a pause.
- s1 (9.52 s): on "holds" (9.68 s) the signal clears once more and the title *Every Time Round* sets along the loop; on "round." (10.88 s) it settles, and nothing else moves.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (read, not run, against Creusot commit 4e12205). Those that bear on what is shown:
1. **The wrap option's modulus.** The source writes `% (u64::MAX + 1)`. In logic, `+` on a `u64` is the machine type's own addition (`AddLogic for u64` is a builtin `.add` in `creusot-std/src/std/num.rs`), so `u64::MAX + 1` would wrap; an `Int % u64` doesn't typecheck either. The screen writes `u64::MAX@ + 1`, as `examples/bdd.rs` does, and S3.3's detail (`= 18,446,744,073,709,551,616` on `Int`, `0` on `u64`) shows why.
2. **The wrap option needs a body change.** A plain `sum += i` is checked for overflow (`[integer overflow]`, `prelude-generator/int.in.coma`), so the wrapping postcondition can't be proved unless the body uses `wrapping_add`. The source lists it as if the body stays the same. S3.4 shows `sum = sum.wrapping_add(i);` as *for example*.
3. **The widen option doesn't compile as written.** With `-> u128` and `let mut sum = 0; … sum += i;` (`i: u64`), Rust has no `u128 += u64`. `sum` has to be a `u128` and each `i` converted. S3.4 shows `let mut sum: u128 = 0;` and `sum += i as u128;` as *for example* (one way to convert).
4. **Goal order.** The source lists the goals as loop invariant, ensures, overflow, overflow, loop invariant, then says ensures "appears first". The screen shows the listed order (ensures second) and says only that the order is arbitrary, as the recorded voice does.
5. **`produced`.** `creusot-std-proc/src/creusot/invariant.rs` starts it as `Seq::empty()` and appends each element, and every `for` loop gets an automatic `produces` invariant: that is why `i <= n` isn't needed. `examples/sum_first_n.rs` uses exactly the division-free invariant.
6. **The cutoff.** The largest `n` whose sum fits in a `u64` is 6,074,000,999 (computed: its sum is 18,446,744,070,963,499,500 ≤ 18,446,744,073,709,551,615; for 6,074,001,000 it is not). S3.2's product for that `n`, `n (n + 1) = 36,893,488,141,926,999,000`, is about twice `u64::MAX`.
7. **The IDE.** Why3 IDE shows a goal tree (left), the source tabs and Task (top right) and messages (bottom right); proved goals have green checkmarks, unproved ones blue question marks. Yellow is what a goal must prove, green what it may assume; the two `[loop invariant]` goals differ by the highlighted `0` of `let mut i = 0` and `1` of `i += 1`. All IDE pictures are sketches; no screenshot is reproduced.
8. **Partial correctness.** The video never claims termination is proved; nothing on screen says it is.
9. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the timetable sheet (S0-1, S8-2); the station line (S0-2); the value token and ceiling line (S1-1); the threads and knots (S2-2); the loading gauge and the wagon's load (S2-3, S6-2); the mileposts and buffer stops (S3-1, S3-2, S6-3); the ring of track and the widening gauge (S3-3); the couplings and adaptor (S3-4); the unrolled passes (S4-1); the loop line, signal, plates and train (S4–S8); the file column and the junction route (S5-1); the rain and flickering readout (S5-4); the coupled row wagon (S6-2); the tablet instrument, tablets and hoop (S7-1, S7-2); the cast on the old invariant (S7-3); the uncoupled counter lines (S7-4).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied Creu-zoh, u-sixty-four, u-one-twenty-eight and the spelled-out cutoff; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Creusot | "Creu-zoh" | F01, F10, F21 |
| `cargo creusot` | "cargo creu-zoh" | F03, F05, F11, F13, F19, F23 |
| `--only=coma` | "with only equals coma" | F05 |
| `-i` | "Dash i" | F13 |
| `_rlib` | "underscore r-lib" | F13 |
| `my-sums` | "my dash sums" | F13 |
| `.coma`, `lib.rs` | "dot coma", "lib dot rs" | F13, F15 |
| Why3 | "Why3" | F13 |
| `u64`, `u128` | "u-sixty-four", "u-one-twenty-eight" | F06–F10, F18 |
| `u64::MAX@ + 1` | "u-sixty-four max, viewed, plus one" | F09 |
| `+=` | "plus equals" | F06, F10, F14–F16 |
| `wrapping_add` | "wrapping add" | F10 |
| `@` | "the at sign", "the view operator", "viewed" | F03, F05, F09 |
| `Int` | "an Int", "Ints" | F03, F05, F09 |
| `1..=n` | "one to n inclusive" | F20 |
| 6,074,000,999 | "six billion, seventy-four million, nine hundred and ninety-nine" | F06 |
| 2^64 | "two to the sixty-four" | F09 |

## Appendix C: Build plan

A Remotion project in `products/every-time-round/video/`, from the Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/` (or with its `new-video.mjs`): `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/lib.tsx`, `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/verus.tsx` for `CodeCard` (gutter bars, marks), `Term` and `Mark`, `src/Main.tsx`/`Root.tsx`/`index.ts`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Recolour to this video's roles: Rust code blue, contracts lilac (`violet`), proof annotations teal, prover slate, proved green, stuck red, gold for bounds; text #ebe7e0; add the IDE yellow #f2e35c. Rename `verus.tsx`'s Verus-only pieces out of the build (`ModeChip`, `Z3`), and write `motifs.tsx` for the recurring elements: the loop line (entry and exit points, body platform, lineside markers, a train), the loop-head signal (lamp, one or two teal plates, `clear` keyed to a time), the signal box (lamp panel, per-lamp state and time). The countdown ring is the kit's `Ring`.
2. **Audio.** Copy `deck/audio/F01.mp3 … F25.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 25 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F25`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'21.92s'`, the word's start as written in this outline); a helper `at('every', 21.92)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F06, F10 and F17 each have one 4.0 s gap (at 5.64, 5.56 and 5.49 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window: `tint` (S1-1, on the value token only, 22.80–29.60 s), `scale` (S3-1, on the line of mileposts only, 11.64–13.76 s), `linear-progressive-blur` (S4-1, on the unrolled track, 9.92–12.88 s), `vignette` (S5-1, whole frame, 11.44–14.56 s), `rain-fall` (S5-4, masked to the `sum` wagon's stretch of line, 19.52 s to the scene's end), `white-balance` (S7-3, on the old invariant line only, 14.00–16.48 s). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `scale` transforms its input, so the zoom-out is driven by its scale parameter while the milepost labels are redrawn as plain DOM at each scale; `rain-fall` is generated, so render it on its own layer and mask it to the wagon's region; `linear-progressive-blur` needs its direction set along the track's vanishing line. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no "proved" lamp as a slide's main idea except S6-3); then render to `out/every-time-round.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 11:48.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (Remotion storyboard, 2026-12-10).** What the built scenes do differently from the animation notes above:
- **Headlines.** Every scene but the title (S0-2) and the close (S8-2) carries a short headline top-left (the slide's own title, or the question for the pause beats). Proof annotations (`#[invariant(…)]`) are drawn teal in every code panel, overriding the shared kit's lilac for attributes.
- **S0-1.** The "camera push back to the code" is a 1.32× push onto the code panel while the test, timetable and contract card fade.
- **S1-1 (`tint`).** Runs 22.80–29.60 s on the token only; the amount follows the token through the `@`, and over the last second the effect fades while the token's own colour turns lilac, so the hand-off is seamless. Small labels added: *machine integer*, *mathematical integer*, *no ceiling*.
- **S2-2.** The tiny `Int` tags go on the three named operands (`result@`, `n@`, `n@`); the literals get none. The *exact: Int* tag sits above the line, right.
- **S2-3.** "The function's return arrow is struck through" is drawn as a red strike over `-> u64` in the (shrunken) question card.
- **S3-1 (`scale`).** The effect's own range is 0.1 to 10, so it carries the first factor of ten of the zoom-out (horizontal only, about milepost 0) and a plain CSS `scaleX` carries the rest, down to about 1/250, so milepost 1,000 ends a few pixels from 0. The billion mileposts fade in as plain SVG and replace the effect layer when its window ends (13.76 s).
- **S3-3.** The ring of track is labelled `2^64` *round*; after the push onto the modulus the two worked lines sit under the card.
- **S3-4.** Turned-over cards show their back in place (the wrapping card's `+=`, `[integer overflow]`, then the `wrapping_add` rewrite); the `u128` card's couplings and adaptor play out in a strip under the grid, with the two *for example* code lines above the wagons.
- **S4-1 (`linear-progressive-blur`).** The unrolled passes are a CSS-3D strip of track sections; the blur runs 9.92–12.88 s from the near end (sharp) to the vanishing point (up to 22 px).
- **S4-2.** The train on the mileposts is a small wagon marked `i`.
- **S5-1 (`vignette`).** Whole frame, 11.44–14.56 s, centred on `sum_up_to.coma`; the other file names (`add_one.coma`, `max.coma`, `swap.coma`) are labelled *for example*.
- **S5-2.** Goal rows fly as chips and leave numbered lineside markers (1–5); the train's `i = ?` / `sum = ?` tags sit beside it.
- **S5-4 (`rain-fall`).** The `sum` wagon is the train standing on the loop's left side, under the rain box (which also covers the `sum += i` marker); the readout (drawn over the rain so it stays legible) flickers and blurs, then reads `sum = ?`. Rain runs from 19.52 s to the scene's end. A closing caption repeats the narration's point (*sum could be anything*).
- **S6-1.** The triangle of size `i` stands above the `sum` wagon's tag (right of the loop), after the pause.
- **S6-2.** `sum + (i + 1) = (i + 1) (i + 2) / 2` is too long for the plate: it is shown as a green line under the triangle while the plate clears. The loading gauge returns in the left half, where the triangle was.
- **S6-3.** The signal box's five lamps are a column with the goal names beside them; they clear top to bottom.
- **S7-3 (`white-balance`).** The old line reappears just above the new one under the cool cast (temperature −0.95 → 0 over 2 s, 14.00–16.48 s) and settles down onto it as it fades; laid exactly over the new line the two texts collided. A small line *the same fact, with no division in it* sits under it.
- **S8-2.** The train's laps take 40, 34, 28 and 27 frames, clearing the signal at each pass, the last on "holds"; the train then stops. The platform label is hidden so the title can run along the top of the loop.

## Appendix D: Decisions

- **Title.** *Every Time Round*, the old deck's title, kept: the recorded voice ends on "It holds every time round" (F25) and asks "each time round?" (F17). The old outline's alternatives (*Sum Up To, Proved*; *Each Pass Keeps It*) are dropped.
- **Recorded lines that break a rule:** none. F01 ("that ingredient is what this video is about") and F02 ("In this video we'll prove that loop") refer only to this video, and are fine as they are. The voice names no person, no source, no section and no other video; "a Rust programmer" (F20) is a role.
- **The old outline's open decisions, settled:**
  - Options 3 and 4 (wrap, widen) are shown, since the recorded voice covers both (F09, F10); each gets one slide's share, and the body changes they need are shown as *for example*.
  - The one-frame recap of contracts is kept (S1.1, F03 is recorded) and, being standalone, refers to nothing outside the video. It shows the source's `add_one` with `x`, as the source writes it; the old deck drew it with `a`.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere. The old title card's subtitle *Proving a loop with Creusot* stays; nothing says "Part 1".
  - The old road map of five numbered stops becomes a line of five stations (S0-2).
  - The old number line for the bounds (F07, F08) becomes a line of mileposts closed by a buffer stop; its scale change is the `scale` effect (S3-1).
  - The old flow "on entry → loop body → on exit" (F11) becomes the loop line with its loop-head signal, kept as recurring elements 1 and 2 for the rest of the video.
  - The old goal rows with captions (F14, F16) become markers pinned to the loop line at their program points; the old rows of ✓/? become the lamps of the signal box.
  - The old green and teal triangles (F04) keep the dots the voice names, but the device is the half-turn copy filling a rectangle; the triangle is never animated counting itself up, which an earlier Verus video did.
  - The old 2 × 2 cards in F18 become a row of dots coupled onto the triangle at each pass, and the loading gauge from S2-3 returns for the overflow goal.
  - The old `(1..=n).next()` card (F20) becomes a tablet instrument; `produced` (F21) is its drawn tablets threaded on a hoop. Railway tablets, not tickets, so nothing echoes the claim tickets of *A Frame for Every Call*.
  - The old "terminal · sketch" cards stay labelled *sketch*; the old green "✓ compiles" line keeps its wording as a sketch.
- **IDE colours.** The real IDE marks unproved goals with blue "?". In the sketches the "?" is red, so blue stays Rust code throughout; the yellow and green highlights keep the IDE's own meanings and are named on screen by key chips.
- **Crate name.** `my-sums`, as recorded ("my dash sums", F13). The source's crate name contains the word the standalone rule bans, and `my-sums` still shows the dash-to-underscore rule.
- **Page tags.** The source PDF could not be rendered in this pass; the tags are placed from the position of each topic in `guide/src/tutorial.md` across pp. 13–21 and are approximate.
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `tint` the view, `scale` the bound's scale, `linear-progressive-blur` the passes no prover can run, `vignette` the focus on one function, `rain-fall` the unknown `sum`, `white-balance` the same fact in a new light.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`, the old outline's section) | Source pages (approx.) |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open: a loop and a test | pp. 14–15 |
| F02 | S0.2 | 1 Cold open (title, road map) | — |
| F03 | S1.1 | 2 Recap of contracts | pp. 13–14 |
| F04 | S2.1 | 3 The contract (triangular numbers) | p. 15 |
| F05 | S2.2 | 3 The contract (postcondition, `--only=coma`) | pp. 15–16 |
| F06 | S2.3 | 3 The contract (pause beat 1) | p. 16 |
| F07 | S3.1 | 4 Four ways out (simple bound) | p. 16 |
| F08 | S3.2 | 4 Four ways out (exact bound) | p. 16 |
| F09 | S3.3 | 4 Four ways out (wrap, widen) | pp. 16–17 |
| F10 | S3.4 | 4 Four ways out (pause beat 2) | p. 17 |
| F11 | S4.1 | 5 Loop invariants | p. 17 |
| F12 | S4.2 | 5 Loop invariants (`i@ <= n@`) | p. 17 |
| F13 | S5.1 | 6 Reading the goals (opening the IDE) | pp. 17–18 |
| F14 | S5.2 | 6 Reading the goals (five goals) | p. 18 |
| F15 | S5.3 | 6 Reading the goals (highlights) | pp. 18–19 |
| F16 | S5.4 | 6 Reading the goals (what's stuck) | p. 19 |
| F17 | S6.1 | 7 Completing the invariant (pause beat 3) | p. 19 |
| F18 | S6.2 | 7 Completing the invariant (why it's enough) | pp. 19–20 |
| F19 | S6.3 | 7 Completing the invariant (proved) | p. 20 |
| F20 | S7.1 | 8 A `for` loop | p. 20 |
| F21 | S7.2 | 8 A `for` loop (`produced`) | pp. 20–21 |
| F22 | S7.3 | 8 A `for` loop (the division wrinkle) | p. 21 |
| F23 | S7.4 | 8 A `for` loop (proved) | p. 21 |
| F24 | S8.1 | 9 Outro (the pattern) | — |
| F25 | S8.2 | 9 Outro (close) | — |

Not used, as in the old outline: setup and installation; "My first contract" beyond the one-frame recap; the screenshots of the IDE (redrawn as sketches); the source's closing pointer to the rest of its pages.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (loop line, loop-head signal, signal box, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | one trial run on a timetable; the empty rows filled at once by the contract; a dashed slot above `while` | — |
| S0-2 | a line diagram of five stations named as said | — |
| S1-1 | a machine-integer token tinted lilac through the `@`, its ceiling gone | `tint` |
| S2-1 | the half-turn copy filling a 4 × 5 rectangle | — |
| S2-2 | threads tied from each name in the contract to what it names | — |
| S2-3 | a wagon's load striking a loading gauge's `u64::MAX` bar (pause ring) | — |
| S3-1 | a buffer stop at milepost 1,000; the line scaled out to six billion | `scale` |
| S3-2 | the buffer stop rolled to 6,074,000,999 (callback S3-1); a lilac ledger bar with no end | — |
| S3-3 | a circle line for the modulus; track regauged from `u64` to `u128` | — |
| S3-4 | four route cards turned over; couplings at two heights joined by an adaptor (pause ring) | — |
| S4-1 | the loop unrolled to a blurred horizon; the signal clearing on entry and after a pass | `linearProgressiveBlur` |
| S4-2 | mileposts 0 to n, the train never past the n post | — |
| S5-1 | a column of Coma files narrowed to one; the path as a route through junctions; a dash dropping to `_` | `vignette` |
| S5-2 | goal rows flying from the tree to their program points on the loop line | — |
| S5-3 | yellow and green highlighter strokes; a spot-the-difference between two panes | — |
| S5-4 | rain over the `sum` wagon, its readout flickering to `?` | `rainFall` |
| S6-1 | an empty second plate on the signal, filled (pause ring; callback S2-1's triangle) | — |
| S6-2 | a row of dots coupled onto the triangle at each pass (callback S2-3's gauge) | — |
| S6-3 | the signal box's lamps clearing one by one (callback S3-2's line) | — |
| S7-1 | a tablet instrument handing out numbered tablets; the empty `i` slot before and after | — |
| S7-2 | drawn tablets threaded on the `produced` hoop; a scope bracket short of the invariant | — |
| S7-3 | `/ 2` crossing the equals sign to become `* 2`; the old line's cast lifted | `whiteBalance` |
| S7-4 | the counter's lines uncoupled like wagons, the `while` closing into the `for` | — |
| S8-1 | a working timetable of four entries with callback pictures (S0-1, S3-2, S4-1, S5-3) | — |
| S8-2 | the trial run against a signal clearing every time round; the title along the loop (callback S0-1) | — |
