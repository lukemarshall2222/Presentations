# Where the Proof Stops
### What Verus takes on trust, who owes what across the wall, how to audit the trusted part, and the one build switch that can split what is proved from what ships
*An explainer for "Trust boundaries and real projects" in the Verus guide ("Verus Tutorial and Reference", `material/Verus-Tutorial.pdf`), PDF pp. 339–368. The text with every included example inlined is in `products/verified-rust/source/sec8.md`. Every code sample and message on screen was run with Verus 0.2026.12.05.6b7d896 (its bundled Z3 4.16.0 and the `cargo-verus` of the same build); the Check notes of Part 8 in `products/verified-rust/OUTLINE.md` (lines 3254–3907) list what was run and what came back.*

A rendered video (Remotion), reusing the recorded voiceover in `part8/deck/audio` unchanged: 34 files, F01–F34, in Clyde's voice (`eleven_v4`, final). Remotion redraws every picture at 1920×1080. It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and needs only Rust: ownership, traits, `Vec`, `unsafe` as a keyword. What it needs from Verus itself (contracts, modes, `assume`, spec arithmetic) is restated in S1.1. On screen there is no series line: the deck's *Verified Rust · video 8 of 9* is dropped from the title card (S0.2) and the end card (S12.1). One recorded line leans on a series ("… is the last piece", S12.1); it stays, because the voice is fixed, and is recorded in Appendix D.
- **It never points at its source.** The screen and the voiceover never say "the guide", "the reference", "this chapter", "see …", a page title or a page number. Page tags like *[pp. 343–344]* are production notes only.
- **No people.** The source names no one in this section's text, and the video names no one. Links (the Rustonomicon, a discussion thread) are left out. "Someone wrote the abs diff label in a hurry" (S3.3) is a generic someone.
- **Forward references are dropped** on screen. The source's "the details are elsewhere", "see …" and the pointers to type invariants are not shown. The one forward pointer inside the recorded voice, "That comes back from the other side of the wall" (S4.2), is to S5.3 of this same video, and S5.3 pays it off.
- **Code is real.** Every snippet on screen is from the checked files (the old outline's Check notes; reformatted snippets were re-run when the deck was built). Each message is the one this Verus version prints, cut to its error line, its caret or label line, any `help:` line and the results line; crate prefixes such as `$~21_nocheat_pause::` are cut to the bare name. The source's slips are corrected on screen (Appendix A).
- **The voiceover is fixed.** Same 34 frames, same order, same text, same durations, same cue times. Every animation step below is timed by an existing cue (`s2`) or by a word the narrator says, quoted as it appears in the recorded word list with its time in the frame, e.g. *on "postcondition" (16.6 s)*. Nothing is timed past a frame's recorded length.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S3.3, S7.2 and S10.2), each found by its `<gap 4>` and each with the 4-second countdown ring. Only the ring moves during the 4 s.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: what crosses the wall, what a contract hides, what a build erases, where an assumption lives. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and callbacks named as callbacks (S3-1 reuses S2-3's door; S5-3 reuses S4-2's orange "?"; S7-1 reuses S2-3's blocked call; S9-2 reuses S7-4's dashed outline; S9-4 reuses S7-3's fence).
  - Nothing repeats the signature devices of earlier videos listed in `REMOTION_GUIDE.md` §11: no *VERIFIED* stamp, no rows of status chips, no conveyor, no staircase, no lidded boxes, no claim tickets. The old deck's red/green stamps are gone: the verdict is the results line (recurring element 3), and every slide's animation is something else.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Nothing moves during a `<gap 4>` except the ring.
  - The heavy effects (`@remotion/effects/<name>`), exactly the seven allotted to this video, each used once, for one meaning:
    - `speckle`: an outside type turned opaque, its fields grained over (S4-1);
    - `film-burn`: the optimized build that dies with no message (S5-2);
    - `radial-wipe`: no-cheating as one radar sweep over the orange tiles (S7-1);
    - `checkerboard`: `--no-verify` printing nothing, shown as an empty transparent layer (S7-4);
    - `barrel-distortion`: cargo replaying an old build on a curved old screen (S9-2);
    - `color-correction`: an untrusted module inside the trusted yard re-graded from trusted orange back to checked green (S7-3);
    - `chromatic-aberration`: one function splitting into two images, what Verus checked and what cargo built (S10-3).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`/`@remotion/paths`, `interpolateColors`), camera push-ins and pans, and one CSS 3D tilt (S8-3). No `@remotion/transitions` are needed.
  - Anything drawn that is not in the source or the checks is labelled on screen (*illustration*, *for example*). Appendix A.20 lists these.
  - Mono rules: write 1/2, never ½; use ⇒ (not ⟹) for "becomes" in mono text. Verus's own `==>` is shown as typed. No text in the top-right corner while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | **20:43** of recorded narration (1,243.3 s over F01–F34), plus about 0.65 s per scene for the gaps between 34 scenes: **about 21:05**. Three pause beats are inside the recorded audio (4.0 s of spliced silence each). |
| **Assumed audience** | A Rust programmer who knows ownership, borrowing, traits, generics, `Vec` and what `unsafe` marks, and has seen a function contract (`requires`/`ensures`) checked by a tool. S1.1 restates the four Verus facts the video leans on. No knowledge of SMT solvers or of how Verus works inside. |
| **Thesis** | Verus proves only the code that opts in, inside `verus!`. Wherever that code meets code Verus can't see, Verus takes your word: an `external_body` contract, an `assume_specification`, a specification for an outside type or trait. Those contracts are checked at every call and never proved, so one wrong line can make `false` provable. In the other direction, an unverified caller owes every `requires` and every trait `ensures`, and memory safety itself depends on it, so public APIs should have no preconditions; `-V check-api-safety` checks that. `--no-cheating` confines every assumption to `#[verus::trusted]` code that is closed under its own references, so an auditor can read it alone. A verified result promises memory safety, no panics and the specification, if it returns, and rests on the command you ran, `vstd`, the compiler and Verus itself. In a real project `cargo verus` verifies the crates that opt in, and `cfg(verus_only)`, used on code, can make what Verus checks differ from what ships. |
| **One-line answer** | The proof stops at the wall: keep what crosses it on trust small, written down, audited with `--no-cheating`, and look for the results line. |

**Terminology (say each once, when it first appears):**
- **Contract:** `requires` (what a caller must show, and the body may assume) and `ensures` (what the body must show, and the caller gets). **Modes:** spec (what's true), proof (why), exec (does the work). **Ghost code:** spec and proof, checked, then erased.
- **`assume`:** a fact given to the solver without proof. **Assumption / axiom:** anything Verus takes on trust.
- **`#[verifier::external_body]`:** Verus reads the function's contract, not its body, and assumes the contract. **`#[verifier::external]`:** Verus ignores the item entirely; on its own it adds no assumption.
- **`assume_specification`:** a contract attached to an existing function, such as one in the standard library. **`vstd`:** Verus's standard library, which ships hundreds of these.
- **`#[verifier::external_type_specification]`:** makes Verus aware of an outside type and its fields. **Opaque:** a type whose fields Verus may not see. **`#[verifier::external_trait_specification]`:** a contract for an outside trait's methods.
- **Unverified caller:** code Verus never read that calls verified code. **Undefined behaviour (UB):** what a program does when it breaks the language's rules; anything. **Unsafe encapsulation:** Rust's rule that a safe API built on `unsafe` must survive any caller.
- **`-V check-api-safety`:** an experimental check that a crate's public, safe API has no nontrivial preconditions or trait postconditions.
- **`Drop` obligations:** `opens_invariants none` and `no_unwind`.
- **No-cheating mode (`--no-cheating`):** rejects every assumption outside trusted code. **`#[verus::trusted]`:** marks where assumptions are allowed. **`#[verus::untrusted]`:** opts a child back into checking. **Trusted closure:** trusted code may reference only trusted items in its own crate.
- **Results line:** `verification results:: N verified, M errors`. No line, no proof.
- **"If it returns":** a verified postcondition says what a function returns, if it returns.
- **`cargo verus`** and its subcommands `new`, `verify`, `focus`, `build`. **Opt-in:** `[package.metadata.verus] verify = true`. **Workspace:** several crates built together. **`--fwd-verus-args-to`:** which crates get the Verus arguments.
- **`cfg(verus_only)`:** a configuration flag that is on while Verus runs and off in a plain build.
- **Singular**, **verus-analyzer**, **verus-mode**, **Verusdoc:** named once, in S11.1.

### Notation on screen
- **Code is short and real.** At most about 17 lines on one card (`fib_impl`, S0.1, at small size); most cards are 4–9 lines. Keywords (`requires`, `ensures`, `assume`, `assert`, `decreases`, `invariant`) are teal.
- **Messages are cut,** as described above, with any cut shown as `…`. Results lines are shown whole: `verification results:: 2 verified, 0 errors`.
- **Commands** are shown with a `$` prompt: `verus fib.rs --no-cheating`, `cargo verus verify -p app`.
- **No numbers the checks don't give.** The only run-time numbers are the checks' own: `fib(10) = 89` and `= 55`, `get(&v, 1) = 20`, the 14-digit garbage `35871566856192` (one run, labelled so), exit codes 101, 133 and 134, `3.abs_diff(5) = 2`, `4`, `f() = 42` and `f() = 0`.
- **Never more than about 4 lines of prose** on screen besides code and a diagram. Lists build one item at a time, on the word that names them.

### Visual language
- **Ground and type:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Code modes have colours** (the series' palette, kept):
  - **exec** (compiled and run): blue #6aa9ff;
  - **spec** (mathematical, never run): lilac #b39dff;
  - **proof** and ghost code (checked, then erased): teal #5ec4b6.
  A code card marks each line's mode with a thin bar in its gutter. A line Verus never reads (an `external_body` body) has no bar.
- **Verdicts:** verified green #5fd99a; error red #ff6b6b; gold #ffbf5e for "look here" (the bug, the zeros, the missing results line, a highlight).
- **Trusted, assumed or unverified** things (`assume`, `external_body`, `assume_specification`, outside-type and outside-trait specs, unverified callers) are orange #e08a5b with a small padlock.
- **The grey land** (ordinary Rust, never read) is slate grey #3a3f4a; **the wall** of the `verus!` garden is green.
- **The solver** is not shown working in this video. Z3 appears once, as a slate block (#9aa3b5) in the bedrock (S8.3).
- **Ghost erasure:** when a build compiles, lilac and teal fade out and only blue remains (in S10.1, shown as marker buoys hauled out of the water).

### Recurring elements
1. **The trust map.** A plan view of one crate: a green-walled garden labelled `verus!` with code bars in mode colours, grey land outside, orange padlocked tiles along the inside of the wall, a bedrock strip underneath. Drawn in S0.2, shown large in S2.1, then kept small in the **bottom-right** corner of every frame (moved from the deck's top bar so it never meets the countdown ring), and each section adds to it: labels on grey-land functions (S3), a flag on an outside type (S4), a caller arrow from the grey land (S5), a gate (S6), a fenced yard for the trusted code (S7), the bedrock lit (S8), a second crate (S9), a crack through a function (S10). S12.1 shows it complete.
2. **The contract card.** `requires` above, `ensures` below, a white label on a function; orange with a padlock when it is trusted rather than proved.
3. **The results line.** `verification results:: …`, typed into a terminal at the moment Verus answers. It is the verdict throughout (no stamps), and the video's practical lesson: S7.4 and S9.2 show runs where it is missing.
4. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only.

### Running examples (all from the checks)
- **`fib_impl`.** A loop under `external_body` whose contract is right; with one character changed (`i <= n`, the video's own bug) it is still verified and prints 89 (S0, S2.2).
- **`log_line` and `log_hello`.** An `external` function and the `external_body` door that calls it (S2.3, S7.2).
- **`std::mem::swap` and `u64::abs_diff`.** A function `vstd` already labels, and one it doesn't, whose label you write, then write wrong (S3).
- **`Point` and `Shape`.** An outside struct and an outside trait (S4).
- **`get` and `Digit`.** An unchecked read behind a contract, called from outside the wall; a trait promise broken by an outside impl (S5, S6.2).
- **`average`.** A precondition moved into the promise, and a fast path behind `unsafe` (S6).
- **The five numbered lines** of the no-cheating file, then the trusted module `environment` with `read_input` and `limit` (S7).
- **`find` and `spin`.** A weak spec met by doing nothing; a loop that never ends and verifies (S8).
- **`my_project`, `existing`, and the workspace `digits` → `app`** (S9).
- **`ghost_mod` and the two-branch `f`** (S10).

### Pause beats (4 s countdown ring each)
1. **S3.3, A slightly wrong label.** `pub assume_specification[ u64::abs_diff ](a: u64, b: u64) -> (r: u64) ensures r == a - b;` forgets the case `a < b`. `main` calls `3u64.abs_diff(5)`, then `assert(false)`. Does it verify? *(Yes: `1 verified, 0 errors`. In a spec, `3 - 5` is -2, and no `u64` is -2, so the label is an impossible fact, and from it anything follows, `false` included.)*
2. **S7.2, Which lines are rejected?** Five numbered things: an `assume` in a lemma, an `external_body` printer, an `external` logger, a `requires`, an `assert`. With `--no-cheating`, which are rejected? *(Only 1 and 2. `requires` and `assert` are checked, so they are never cheating, and `external` assumes nothing until something trusted calls it.)*
3. **S10.2, What does `cargo build` print?** `f` promises `u != 0`; under `cfg(verus_only)` it returns 42, otherwise 0. Verus verifies `main`'s `assert(u != 0)`. Built with plain `cargo build` and run, what does it print? *(`f() = 0`: Verus checked the `verus_only` branch; the plain build compiled the other one.)*

---

## S0. Cold open (~1.3 min) *[pp. 339–340, the `external_body` example; the bug is the video's own]*

**S0.1: Verified. And wrong.**
- A `verus!` file: a lilac `spec fn fib`, a `fib_impl` under `#[verifier::external_body]` whose contract says `result == fib(n as nat)`, and a blue `main` that asserts `fib(10) == 55` by computation, calls `fib_impl(10)` and asserts `r == 55`.
- `verus fib.rs`: `verification results:: 2 verified, 0 errors`. Compiled and run: `fib(10) = 89`. Verified, and wrong.
- The bug is one character, `while i <= n`, so the loop runs one step too far, in a body Verus never read. The contract was right; the body isn't. (The source's `fib_impl` is correct; the bug is the video's own, labelled *for example*, Appendix A.1.)
```rust
#[verifier::external_body]
fn fib_impl(n: u64) -> (result: u64)
    requires fib(n as nat) <= u64::MAX,
    ensures result == fib(n as nat),
{
    if n == 0 { return 0; }
    let mut prev: u64 = 0;
    let mut cur: u64 = 1;
    let mut i: u64 = 1;
    while i <= n {
        i = i + 1;
        let new_cur = cur + prev;
        prev = cur;
        cur = new_cur;
    }
    cur
}
```

*Voiceover (recorded, F01, 38.0 s; cues s1 13.8 · s2 17.5 · s3 23.7):*
> Here's a small Verus file. fib impl computes Fibonacci numbers with a loop, and its contract says the result equals the spec function fib of n. main asserts that fib impl of ten is fifty-five. {s1} Verus checks it: two verified, zero errors. {s2} Now compile it and run it. It prints eighty-nine. Verified. And wrong. {s3} The bug: less than or equal, so the loop runs one step too far. Verus never read this loop: fib impl is external body, so its contract was taken on trust. The contract was right. The body isn't.

*Animation, slide S0-1 · Verified. And wrong.*
- Under the cards, a strip of twelve small tiles holds the Fibonacci numbers 0 1 1 2 3 5 8 13 21 34 55 89, indexed `fib(0)` to `fib(11)`. On "fifty-five" (12.5 s) `main`'s assert plants a small blue flag on 55.
- s1 (13.8 s): the results line types into the terminal (recurring element 3).
- s2 (17.5 s): on "eighty-nine" (20.1 s) the printed value drops onto the strip at 89, one tile right of the flag; on "wrong" (22.7 s) a red bracket spans the two tiles.
- s3 (23.7 s): on "less" (24.6 s) `<=` lights gold in the card. On "one step too far" (27.2–28.0 s) a counter marked `i` hops along the strip, one hop per loop turn, quickly, from `fib(1)` to `fib(10)`, then makes one more hop to `fib(11)`, drawn as a gold arc labelled `i <= n`.
- On "never read" (29.4 s) the body's lines dim behind the padlock while the contract lines stay bright; the slide holds still to the end.

**S0.2: Where it took your word**
- The same file under `verus fib.rs --no-cheating`: two errors, no results line, one under each trusted function:
```
error: `external_body`/`assume_specification` not allowed with `--no-cheating`
   | fn fib_impl(n: u64) -> (result: u64)
error: `external_body`/`assume_specification` not allowed with `--no-cheating`
   | fn print_u64(x: u64)
```
- The trust map, first drawing: the green wall is `verus!`, what Verus checks; outside is ordinary Rust it never reads; the orange tiles along the wall are where Verus takes your word.
- Title card: **Where the Proof Stops**. No series line.

*Voiceover (recorded, F02, 37.4 s; cues s1 4.8 · s2 13.6 · s3 27.6):*
> Verus will tell you exactly where it took your word. You only have to ask. {s1} Run the same file with no-cheating, and it refuses two functions, fib impl and the printer, both marked external body. {s2} Picture the crate as a map. Inside the green wall is the verus macro: what Verus checks. Outside is ordinary Rust it never reads. Along the wall sit orange tiles, where Verus takes your word. {s3} This video is about that wall: what crosses it, what Verus takes on trust, and how a real project keeps the trusted part small enough to check by hand.

*Animation, slide S0-2 · Where it took your word*
- s1 (4.8 s): on "refuses" (7.4 s) the two errors print; as "fib" (9.2 s) and "printer" (10.3 s) are named, a small red map pin drops onto each padlocked function in the code.
- s2 (13.6 s): the code dims. On "green" (16.2 s) the wall is drawn as one closed stroke (`evolvePath`) and the garden fills behind it; on "Outside" (20.1 s) the grey land fills in around it.
- On "orange" (24.5 s) the two pins lift off the code and fly along arcs to the wall, where each lands as an orange padlocked tile: the errors are the tiles.
- s3 (27.6 s): on "wall" (29.2 s) the map shrinks to its corner home, bottom right (recurring element 1), and the title **Where the Proof Stops** sets where it was; on "small" (35.4 s) the two tiles pulse once.

---

## S1. What to carry in (~0.7 min) *[no source pages: a refresher so the video stands alone]*

**S1.1: What to carry in**
- Four tiles, built in turn, each with its colour chip:
  1. *A contract is checked at both ends:* `double` with `requires x < 1000, ensures r == 2 * x`. `requires`: the caller must show it, the body may assume it. `ensures`: the body must show it, the caller gets it.
  2. *Three modes:* spec (lilac) says what's true, proof (teal) says why, exec (blue) does the work. Spec and proof are ghost: checked, then erased.
  3. *`assume` is not checked:* after `assume(false)`, even `assert(2 + 2 == 5)` goes through.
  4. *Spec arithmetic is mathematics:* with `a == 3` and `b == 5` (both `u64`), `a - b` is -2 on the infinite `int` line, off the `u64` segment.
- All four checked in one file (`00_refresher.rs`): `4 verified, 0 errors`.

*Voiceover (recorded, F03, 43.4 s; cues s1 1.5 · s2 13.1 · s3 25.1 · s4 32.4):*
> Four things to carry in. {s1} First, a contract. requires is what a caller must show, and the body may assume. ensures is what the body must show, and the caller gets. {s2} Second, three modes. Spec says what's true, proof says why, and exec does the work. Spec and proof are ghost code: checked, then erased. {s3} Third, assume isn't checked. Assume false, and even two plus two equals five goes through. {s4} Fourth, arithmetic in a spec is mathematics. If a is three and b is five, a minus b is minus two, even when both are u64 values.

*Animation, slide S1-1 · What to carry in*
- s1 (1.5 s): the contract card (recurring element 2) on `double`. On "requires" (4.1 s) an arrow runs from a small caller box into the card, labelled *must show*, and on through into the body, labelled *may assume*. On "ensures" (8.6 s) a second arrow runs the other way: *must show* in the body, *gets* at the caller.
- s2 (13.1 s): three mode chips land in their colours as each is named: "Spec" (15.4 s), "proof" (17.5 s), "exec" (19.1 s). On "checked" (23.0 s) the spec and proof chips each take a tick; on "erased" (23.8 s) they hollow to outlines, and only the blue chip stays filled.
- s3 (25.1 s): on "Assume" (27.9 s) the orange `assume(false)` line sets with its padlock; on "goes" (30.9 s) the line `assert(2 + 2 == 5)` slides down past it without slowing and takes a green tick, labelled *assume is not checked*.
- s4 (32.4 s): an `int` line with the blue `u64` segment starting at 0. On "minus" (39.7 s) a lilac dot steps left from 3, five unit hops, over the segment's end at 0, and settles at -2.

---

## S2. Where Verus looks (~1.7 min) *[pp. 339–340, 346, 348–349]*

**S2.1: The trust map**
- The map from the cold open, drawn large and labelled once:
  - **the garden:** code inside `verus!`; Verus checks this, and only this;
  - **the grey land:** everything else; Verus never reads it, and promises nothing about it;
  - **the orange tiles:** where verified code meets code Verus can't see; Verus must be told it exists and what to assume about it, without proof.
- Caption: *Verus checks only code that opts in.*

*Voiceover (recorded, F04, 27.8 s; cues s1 2.3 · s2 8.4 · s3 14.4 · s4 25.3):*
> Here's that map, larger. {s1} The garden is code inside the verus macro. Verus checks this, and only this. {s2} The grey land is everything else. Verus never reads it, and promises nothing about it. {s3} The orange tiles along the wall are where verified code meets code Verus can't see. Verus has to be told that code exists, and what to assume about it, without proof. {s4} Verus checks only code that opts in.

*Animation, slide S2-1 · The trust map*
- On "larger" (1.3 s) a camera push-in brings the map out of its bottom-right corner to fill the left two-thirds of the frame.
- s1 (2.3 s): on "garden" (2.4 s) a small green dot starts walking the inside of the wall, all the way round in about four seconds, leaving a faint trail: Verus's patrol. On "only" (7.1 s) it closes the loop and stops.
- s2 (8.4 s): on "never" (11.4 s) the dot casts a dotted sight-line outward; it stops dead at the wall and never reaches the grey land.
- s3 (14.4 s): on "tiles" (15.0 s) the four tiles' padlocks click shut one after another; on "without" (24.0 s) a leader line labels them *assumed, not proved*.
- s4 (25.3 s): the caption band rises. Nothing else moves.

**S2.2: A contract with no proof behind it**
- The correct `fib_impl` (`while i < n`), still under `external_body`.
- Without the attribute, Verus reads the body. The first thing it wants is a `decreases` clause (`loop must have a decreases clause`). With `decreases n - i` added, two errors, because proving the loop needs loop invariants:
```
error: postcondition not satisfied
error: possible arithmetic underflow/overflow
verification results:: 2 verified, 2 errors
```
- With the attribute back: `2 verified, 0 errors`, and the program prints `fib(10) = 55`. Caption: *every call is checked against the contract; the body is never read.*

*Voiceover (recorded, F05, 35.5 s; cues s1 7.2 · s2 14.2 · s3 22.9):*
> Here's fib impl again, with the bug fixed. This loop is correct, but it still carries external body. {s1} Take that attribute off, and Verus reads the body. Loops need a decreases clause, so add one. {s2} Now two errors: Verus can't prove the postcondition, and it can't rule out overflow. Proving this loop needs loop invariants. {s3} External body says: not today, take the contract on trust. Put it back, and it's green, and the program prints fifty-five. Every call is checked against the contract; the body is never read.

*Animation, slide S2-2 · A contract with no proof behind it*
- Opening: the padlocked card. A thin gold bar, the reading cursor (*what Verus reads*), rests on the contract lines only.
- s1 (7.2 s): on "off" (8.0 s) the attribute line is struck through and the padlock lifts away. On "reads" (9.3 s) the cursor descends through the body line by line, and each line gains its blue gutter bar as the cursor passes. On "decreases" (11.3 s) the line `decreases n - i,` unfolds into the loop head.
- s2 (14.2 s): on "postcondition" (16.6 s) and "overflow" (19.1 s) the cursor stops at the two failing lines and leaves a red underline at each. On "invariants" (21.5 s) an empty dashed slot, `invariant …`, opens under the loop head: what the proof is missing.
- s3 (22.9 s): on "today" (24.8 s) the padlock drops back, the slot and the body's gutter bars vanish, and the cursor jumps back up to the contract. On "fifty-five" (30.2 s) the terminal prints `fib(10) = 55`. On "Every" (31.5 s) three caller arrows arrive at the contract card and stop there; none reaches the body.

**S2.3: external, and a door in the wall**
- `#[verifier::external]` hides a function from Verus completely; on its own it adds no assumption. When `main` calls `log_line` directly, Verus refuses:
```
error: cannot use function `log_line` which is ignored because it is either declared outside the verus! macro or it is marked as `external`
help: the following declaration may resolve this error: assume_specification [crate::log_line] (_0: &str);
```
- The usual pattern is a door: `log_hello`, marked `external_body`, with a contract you vouch for, calls `log_line` inside. `main` verifies: `1 verified, 0 errors` (`main` alone; `external_body` functions are never counted).
- The orange family: `assume` · `external_body` · `assume_specification` · axioms.

*Voiceover (recorded, F06, 36.0 s; cues s1 8.9 · s2 18.5 · s3 29.8):*
> A second attribute, external, is different. It hides a function from Verus completely, and on its own it adds no assumption. {s1} So when main calls log line directly, Verus refuses: it can't use an ignored function. The help line suggests a contract you could vouch for. {s2} The usual pattern is a door in the wall. log hello is external body, with a contract you vouch for, and inside, it calls log line. Now main verifies. {s3} That's the orange family: assume, external body, assume specification, and axioms.

*Animation, slide S2-3 · external, and a door in the wall*
- Opening: `log_line` in the grey land, `main` in the garden. On "hides" (3.8 s) `log_line`'s outline thins to a faint dashed ghost: Verus can't see it.
- s1 (8.9 s): on "calls" (9.5 s) `main`'s call arrow runs out to the wall and stops against it, ending in a red cross. On "help" (15.4 s) the `help:` line types itself out in grey under the error.
- s2 (18.5 s): on "door" (19.8 s) a section of the wall is cut away and a door frame is drawn into the gap, with an orange padlock on its lintel. On "log" (21.1 s) the `log_hello` card settles into the doorway, half in, half out. On "calls" (26.4 s) the arrow runs `main` → door → `log_line`; on "verifies" (28.6 s) the results line.
- s3 (29.8 s): an orange strip rises along the bottom, and the four names set in it as spoken: "assume" (31.7 s), "external" (32.2 s), "assume" (33.6 s, *assume_specification*), "axioms" (35.2 s).

---

## S3. assume_specification (~2.4 min) *[pp. 340–342]*

**S3.1: A label on someone else's function**
- The wrapper: `wrapper_swap`, `external_body`, calls `std::mem::swap` and promises the swap. The catch: every caller must use the wrapper's name.
- `assume_specification` attaches the same contract to `std::mem::swap` itself. No body, just the contract; the name everyone already uses now works (shown in the `final` form, Appendix A.2):
```rust
pub assume_specification<T>[ std::mem::swap::<T> ](a: &mut T, b: &mut T)
    ensures
        *final(a) == *old(b),
        *final(b) == *old(a);
```
- Typed into a file that loads `vstd`: `` error: duplicate specification for `core::mem::swap` ``, with a second span on `vstd/std_specs/core.rs:177`, both labelled ``specification declared via `assume_specification` ``.
- `vstd` ships hundreds of these labels for the standard library, and every one is orange.

*Voiceover (recorded, F07, 40.8 s; cues s1 17.0 · s2 27.6 · s3 34.9):*
> Now the inward direction: verified code calling code you didn't write. One way is a wrapper. wrapper swap is external body, calls std mem swap, and promises the swap. The catch: every caller has to use the wrapper's name. {s1} assume specification attaches the same contract to std mem swap itself. No body, just the contract. Now the name everyone already uses just works. {s2} Type this in, though, and Verus says: duplicate specification. vstd already has this one. {s3} vstd ships hundreds of these labels for the standard library, and every one is orange.

*Animation, slide S3-1 · A label on someone else's function*
- Opening: `wrapper_swap` stands in a doorway in the wall (S2-3's door, as a callback), with a new nameplate, *wrapper_swap*; `std::mem::swap` sits out in the grey land. On "catch" (13.4 s) three small caller arrows bend away from `swap` to the nameplate, a detour around the name they wanted.
- s1 (17.0 s): on "attaches" (18.3 s) an orange label peels off a backing sheet, its corner curling first, and sticks onto `std::mem::swap`, carrying the two `final` lines. On "works" (26.6 s) the three caller arrows straighten and go straight to `swap`.
- s2 (27.6 s): on "duplicate" (30.1 s) a second, identical label slides out from under the first, slightly offset; both outlines go red, and the second points to `vstd`'s file.
- s3 (34.9 s): on "hundreds" (36.2 s) the camera pans right across the grey land: function after function wears the same orange label (`Vec::push`, `Vec::len`, `u64::checked_add`, …, captioned *a few of them*). The pan stops on "orange" (40.1 s).

**S3.2: When there's no label**
- `3u64.abs_diff(5)`: `vstd` has no specification for `abs_diff`.
```
error: `…abs_diff` is not supported (note: you may be able to add a Verus specification to this function with `assume_specification`)
help: the following declaration may resolve this error: pub assume_specification [core::num::<impl u64>::abs_diff] (_0: u64, _1: u64) -> u64;
```
- Filled in: `ensures r == (if a >= b { a - b } else { b - a })`. Now `assert(d == 2)` verifies.
- What goes into the `ensures` is up to you, and Verus never checks it.

*Voiceover (recorded, F08, 30.5 s; cues s1 7.2 · s2 16.5 · s3 26.2):*
> What if there's no label? Call abs diff on a u64. vstd has no spec for it. {s1} Verus says it's not supported, and tells you exactly what to add: an assume specification, with the signature filled in and the contract left empty. {s2} So fill it in: a minus b if a is at least b, and b minus a otherwise. Now asserting that d is two verifies. {s3} What goes into the ensures is up to you, and Verus will never check it.

*Animation, slide S3-2 · When there's no label*
- s1 (7.2 s): on "add" (10.7 s) the `help:` line lifts out of the terminal and unfolds into a form: the signature printed and fixed, and an empty field `ensures ______` with a blinking caret. On "empty" (15.5 s) the empty field's outline pulses once.
- s2 (16.5 s): the field fills as the narrator says it: `a - b` on "minus" (18.0 s), `if a >= b` on "least" (19.8 s), `else { b - a }` on "otherwise" (21.9 s). Beside the field the two branches split as a small fork, `a >= b` and `a < b`. On "verifies" (25.0 s) the results line.
- s3 (26.2 s): on "never" (29.5 s) the filled field takes an orange padlock tab and the note *yours; never checked*.

**S3.3: Your turn: a slightly wrong label** *(pause 1)*
- The label written in a hurry, and a `main` that uses it:
```rust
pub assume_specification[ u64::abs_diff ](a: u64, b: u64) -> (r: u64)
    ensures
        r == a - b;

fn main() {
    let d = 3u64.abs_diff(5);
    assert(false);
}
```
- On screen: *The label forgot the case a < b. Does `assert(false)` verify?* *[countdown ring, 4 s]*
- Reveal: it does. `verification results:: 1 verified, 0 errors`. Verus proved `false`.

*Voiceover (recorded, F09, 27.7 s; cues s1 16.1 · s2 22.0; gap 18.1–22.0 s):*
> Here's one to try. Someone wrote the abs diff label in a hurry: r equals a minus b. That's right when a is at least b. It forgot the other case. Then main calls three abs diff five, and asserts false. {s1} Does assert false verify? <gap 4> {s2} It does. One verified, zero errors. Verus proved false.

*Animation, slide S3-3 · Your turn: a slightly wrong label*
- Opening: the wrong label, drawn in the same label shape as S3-1, on `abs_diff`; `r == a - b` in gold.
- On "forgot" (10.1 s) the label's lower corner tears away along a ragged line: the missing piece is the `a < b` branch of S3-2's fork, outlined in gold, *forgot: a < b*.
- s1 (16.1 s): the question sets; the countdown ring appears top-right. During the gap (18.1–22.1 s) the ring empties; nothing else moves.
- s2 (22.0 s): on "does" (22.2 s) the results line types `1 verified, 0 errors`; on "proved" (26.4 s) a green underline is drawn left to right under `false` in `assert(false)`.

**S3.4: Why false became provable**
- In a spec, `a - b` is mathematics: 3 − 5 is −2. So the label says `r` is −2. But `r` is a `u64`, and no `u64` is −2: Verus has been told something impossible, and from an impossible fact anything follows, `false` included.
- And it hides. With the same wrong label, `5u64.abs_diff(3)` then `assert(d == 2)` verifies, as you'd test it; `3u64.abs_diff(5)` then `assert(e == 1000)` verifies too.
- Run it (`--compile`): `3.abs_diff(5) = 2`.
- A wrong trusted spec doesn't fail loudly. It makes wrong things provable.

*Voiceover (recorded, F10, 42.0 s; cues s1 8.5 · s2 23.8 · s3 34.4 · s4 36.5):*
> Why? Put the numbers on a line. In a spec, a minus b is mathematics: three minus five is minus two. {s1} So the label says r is minus two. But r is a u64, and no u64 is minus two. Verus has been told something impossible, and from an impossible fact, anything follows. False included. {s2} And it hides. Five abs diff three is two, verified, just as you'd test it. Three abs diff five equals a thousand? Also verified. {s3} Run it, and it prints two. {s4} A wrong trusted spec doesn't fail loudly. It makes wrong things provable.

*Animation, slide S3-4 · Why false became provable*
- Opening: a lilac `int` line with the `u64` segment drawn as a raised blue platform starting at 0. On "three" (6.0 s) and "five" (6.6 s) the two numbers are marked; on "two" (7.7 s) the difference lands at −2, below the platform's left end.
- s1 (8.5 s): on "r" (9.5 s) a marker labelled `r` drops from above toward −2; on "no" (13.8 s) it comes down off the left end of the platform, where nothing can hold it, and hangs in a dashed orange circle, *r == -2 ?*.
- On "anything" (20.7 s) a fan of thin arrows springs out of the circle to a row of statements: `false`, `1 == 2`, `e == 1000`; on "False" (22.1 s) `false` lights.
- s2 (23.8 s): `main`'s card. On "verified" (28.1 s) a green tick beside `assert(d == 2)`; on "thousand" (32.2 s) the `e == 1000` statement from the fan slides down into `main`'s second assert, and on "Also" (33.0 s) it takes a tick too.
- s3 (34.4 s): on "two" (35.5 s) the terminal prints `3.abs_diff(5) = 2`. s4 (36.5 s): the orange caption band; nothing else moves.

---

## S4. Outside types and traits (~1.2 min) *[p. 342]*

**S4.1: A visitor badge for a type**
- `pub struct Point { pub x: u32, pub y: u32 }` is declared outside `verus!`; `get_x` inside reads its field. Verus refuses:
```
error: cannot use type `Point` which is ignored because it is either declared outside the verus! macro or it is marked as `external`
help: … #[verifier::external_type_specification] pub struct ExPoint(crate::Point);
```
- Two lines make Verus aware of `Point` and its fields; the name `ExPoint` is arbitrary and never used again. `get_x` (with `ensures r == p.x`) verifies: `2 verified, 0 errors`.
```rust
#[verifier::external_type_specification]
pub struct ExPoint(Point);
```
- Add `#[verifier::external_body]` to it, and `Point` becomes opaque: `error: disallowed: field expression for an opaque datatype`, under `p.x`, with the label ``Verus treats this datatype as `opaque` because it is marked `external_body` ``.
- Caption: *Verus assumes no type's destructor can panic; with an outside type, that's on you.*

*Voiceover (recorded, F11, 39.8 s; cues s1 9.1 · s2 14.2 · s3 27.0):*
> Types cross the wall too. Point is an ordinary struct, declared outside the verus macro, and get x reads its x field. {s1} Verus refuses: it can't use Point, because it's declared outside. {s2} Two lines: an external type specification. The name, Ex Point, is arbitrary and never used again. It makes Verus aware of Point and its fields. Now it verifies. {s3} Add external body to it, and Point becomes opaque: its fields are hidden, and p dot x is an error. And Verus assumes every type's destructor can't panic. With an outside type, that's on you.

*Animation, slide S4-1 · A visitor badge for a type*
- Opening: the wall drawn here as a harbour wall with a narrow harbour mouth. `Point` is a small foreign cargo vessel waiting outside it, with two cargo hatches marked `x: u32` and `y: u32`; `get_x` stands on the quay inside.
- s1 (9.1 s): on "refuses" (9.6 s) the light on the pier head at the harbour mouth turns red, and the vessel holds outside.
- s2 (14.2 s): on "lines" (14.4 s) a courtesy flag reading `ExPoint` is run up the vessel's mast, the flag a ship flies to enter a host's waters. On "never" (20.6 s) the flag's name greys: nothing refers to it again. On "aware" (22.9 s) the pier-head light turns green and the vessel comes in and moors at the quay, its hatches open; on "verifies" (25.8 s) the results line.
- s3 (27.0 s): on "opaque" (29.4 s) `speckle` (the video's only one) grains over the two open hatches for about 2.5 s until their contents can't be read; the hull stays sharp, the fields are still there, just not visible. On "error" (33.0 s) `p.x` in `get_x` underlines red.
- On "destructor" (35.6 s) the caption sets. Nothing else moves.

**S4.2: A contract for an outside trait**
- `pub trait Shape { fn sides(&self) -> u32; }` is outside `verus!`; the generic `at_least_three<S: Shape>` calls `s.sides()`. Verus: `` `Shape::sides` is not supported ``.
- An external trait specification names the trait it's for and gives `sides` a contract:
```rust
#[verifier::external_trait_specification]
pub trait ExShape {
    type ExternalTraitSpecificationFor: Shape;

    fn sides(&self) -> (n: u32)
        ensures n >= 3;
}
```
  Now `let n = s.sides(); assert(n >= 3);` verifies: `2 verified, 0 errors`.
- That promise binds every implementation of `Shape`, including ones Verus will never see.

*Voiceover (recorded, F12, 31.9 s; cues s1 8.1 · s2 12.2 · s3 21.8):*
> Traits are the same story. Shape is an outside trait, and at least three is a generic function that calls sides. {s1} Verus knows nothing about sides, so the call isn't supported. {s2} An external trait specification names the trait it's for, and gives sides a contract: n is at least three. Now the assert verifies. {s3} But look at what that promise covers. It binds every implementation of Shape, including ones Verus will never see. That comes back from the other side of the wall.

*Animation, slide S4-2 · A contract for an outside trait*
- Opening: the trait `Shape` drawn as a socket outline in the grey land; `at_least_three` in the garden reaches for `s.sides()`.
- s1 (8.1 s): on "nothing" (8.8 s) the inside of the socket shows blank: Verus knows no shape for it. The red `not supported` line.
- s2 (12.2 s): on "external" (12.4 s) the `ExShape` card sets with its padlock; on "contract" (16.6 s) a notch is cut into the socket's outline, labelled `n >= 3`; on "verifies" (20.6 s) the results line.
- s3 (21.8 s): on "every" (25.0 s) two plugs, `impl Shape for Triangle` and `impl Shape for Square` (*for example*), slide toward the socket; on "never" (28.2 s) more plugs fade in at the edge of the frame, out of the garden's sight, each with a small orange "?" on the part that must fit the notch. On "comes" (29.7 s) one "?" stays lit as the others fade: it returns in S5-3.

---

## S5. Unverified callers (~1.9 min) *[pp. 343, 352–355]*

**S5.1: Two ways to keep memory safe**
- Left, plain Rust: `v[5]` on a three-element `Vec` prints `v[1] = 20`, then panics: `index out of bounds: the len is 3 but the index is 5` (exit 101). A safe API has to survive any caller, so the index checks every time.
- Right, Verus: `get` has a contract and an unchecked read inside, with no run-time check:
```rust
#[verifier::external_body]
pub fn get(v: &Vec<u64>, i: usize) -> (r: u64)
    requires
        i < v.len(),
    ensures
        r == v@[i as int],
{
    unsafe { *v.get_unchecked(i) }
}
```
- A verified caller asking for `get(&v, 5)` doesn't get past the contract: `precondition not satisfied`, with `failed precondition` on `i < v.len()`; `0 verified, 1 errors`.

*Voiceover (recorded, F13, 35.0 s; cues s1 11.8 · s2 18.4 · s3 28.3):*
> Now the other direction: unverified code calling verified code. First, memory safety. In Rust, indexing past the end of a vector can't read garbage. {s1} The index checks every time, and panics. A safe API has to survive any caller. {s2} Verus works differently. Here's get, with a contract: i must be less than the length. Inside is an unchecked read, with no run-time check. {s3} A verified caller that asks for index five doesn't get past the contract: precondition not satisfied.

*Animation, slide S5-1 · Two ways to keep memory safe*
- Opening, left half: the vector as three memory cells, 10 20 30, on a longer strip of memory, with a bumper fixed at the end of the third cell, labelled *bounds check*. On "garbage" (10.8 s) an index arm reaches along the strip toward cell 5.
- s1 (11.8 s): on "checks" (12.4 s) the arm hits the bumper; on "panics" (13.9 s) the bumper flashes red and the panic line prints.
- s2 (18.4 s): right half, the same strip, no bumper. On "contract" (21.4 s) the bumper lifts off the memory and travels along an arc up to the call site, where it becomes `get`'s contract card, `requires i < v.len()`. On "unchecked" (25.5 s) the read arm inside `get` is drawn with nothing to stop it.
- s3 (28.3 s): on "five" (30.5 s) a call `get(&v, 5)` arrives at the card and stops there; on "precondition" (33.0 s) the red message. The memory is never touched.

**S5.2: A caller from outside the wall**
- The same `get`, but `main` now sits outside `verus!`, in ordinary Rust. Verus: `verification results:: 0 verified, 0 errors`. `get` is trusted and `main` was never read: nothing was checked.
- Compiled and run, the first call prints `get(&v, 1) = 20`. The second depends on the build:
  - default: Rust's optional debug check aborts with `unsafe precondition(s) violated: slice::get_unchecked requires that the index is within the slice` and `This Undefined Behavior check is optional, and cannot be relied on for safety.`; exit 134;
  - `-C debug-assertions=off`: prints `get(&v, 5) = 35871566856192` (one run's value), exit 0;
  - `-C opt-level=3 -C debug-assertions=off`: dies with no message; exit 133.
- Caption: *if it verifies, it's memory safe; if part of it isn't verified, all bets are off.*

*Voiceover (recorded, F14, 41.4 s; cues s1 5.8 · s2 14.2 · s3 32.5):*
> Now move main outside the wall, into ordinary Rust that Verus never reads. {s1} Verus says zero verified, zero errors. get is trusted, and main was never read, so nothing was checked. {s2} Run it. The first call prints twenty. The second depends on the build. A default build trips an optional undefined-behaviour check, and aborts. With debug assertions off, it prints a fourteen-digit number from beyond the vector. Optimized, it dies with no message at all. {s3} The contract was never checked, because the caller was never verified. Memory safety comes from verification, on both sides of every call.

*Animation, slide S5-2 · A caller from outside the wall*
- On "outside" (1.0 s) `main`'s card lifts over the wall and settles in the grey land; the corner map gains a caller arrow from the grey land.
- s1 (5.8 s): on "zero" (6.7 s and 8.1 s) the results line types with both zeros in gold. On "nothing" (12.8 s) `get`'s contract card greys out: nobody read it.
- s2 (14.2 s): the memory strip from S5-1, the three cells now followed by neighbouring cells labelled *not the vector · illustration*. On "twenty" (16.2 s) cell 1 lights. On "build" (18.4 s) three terminal tabs open side by side. On "aborts" (22.9 s) tab 1 prints the check's message and `exit 134`. On "fourteen-digit" (26.3 s) a pointer reaches past the third cell into the neighbouring memory and pulls out `35871566856192`, which drops into tab 2.
- On "dies" (30.3 s) tab 3 prints its first line, then `film-burn` (the video's only one) burns the tab from its centre outward over about 2 s, leaving black with only `exit 133`.
- s3 (32.5 s): the caption sets; nothing else moves.

**S5.3: Promises a stranger has to keep**
- A verified trait and a function that relies on it:
```rust
pub trait Digit {
    fn digit(&self) -> (d: u64)
        ensures d < 10;
}

pub fn spread<T: Digit>(t: &T) -> u64 {
    let d = t.digit();
    100 / (10 - d)
}
```
  Verus proves `10 - d` is never zero: `1 verified, 0 errors`.
- Out in the grey land, `impl Digit for Ten` returns 10; `main` calls `spread(&Ten)`. Run: `attempt to divide by zero`, at the line in `spread` Verus proved safe (exit 101).
- The same impl inside `verus!`: `postcondition not satisfied` under `ensures d < 10`; `2 verified, 1 errors`.
- An unverified caller owes two things: every `requires` on what it calls, and every `ensures` on every trait it implements for you.

*Voiceover (recorded, F15, 39.6 s; cues s1 11.2 · s2 15.2 · s3 21.4 · s4 26.0):*
> And here's that trait promise, coming back. Digit is a verified trait: digit promises a value under ten, and spread divides a hundred by ten minus d. {s1} Verus proves it: ten minus d is never zero. {s2} Out in the grey land, an impl of Digit for Ten returns ten. Verus never sees it. {s3} Run it: attempt to divide by zero, at a line Verus proved safe. {s4} Inside the wall, Verus would have caught it: postcondition not satisfied. So an unverified caller owes you two things: every requires on what it calls, and every ensures on every trait it implements for you.

*Animation, slide S5-3 · Promises a stranger has to keep*
- Opening: beside `spread`, a dial for the divisor `10 - d`, numbered from 10 down to 0, with 0 in a red zone.
- s1 (11.2 s): on "never" (13.8 s) a green stop pin is set just short of the red zone, labelled `d < 10`.
- s2 (15.2 s): `impl Digit for Ten` appears in the grey land wearing the orange "?" from S4-2 (callback); on "ten" (18.6 s) the "?" lights.
- s3 (21.4 s): on "divide" (22.6 s) the needle swings past the stop pin, which was only a promise, into the red zone; the panic line prints.
- s4 (26.0 s): on "wall" (26.6 s) a copy of the impl is drawn inside the garden and gets `postcondition not satisfied`. On "requires" (34.4 s) and "ensures" (36.9 s) the two debts set as two lines under it.

---

## S6. Defensive APIs and Drop (~2.0 min) *[pp. 343–344, 354–355]*

**S6.1: Move the precondition into the promise**
- `average` with `requires count != 0` and `ensures r == total / count` verifies. Under the experimental `-V check-api-safety`:
```
error: safe API violation: `requires` clause is nontrivial for function `average`; unverified, safe client code may be able to call this function without satisfying the precondition
```
- The fix moves the precondition into the promise:
```rust
pub fn average(total: u32, count: u32) -> (r: Option<u32>)
    ensures
        count != 0 ==> r == Some(total / count),
        count == 0 ==> r is None,
{
    if count == 0 { None } else { Some(total / count) }
}
```
  `1 verified, 0 errors`, and the API check passes.
- A precondition is a gate you can't guard from outside the wall; an implication is a promise you keep, whatever comes in.

*Voiceover (recorded, F16, 40.7 s; cues s1 6.3 · s2 19.9 · s3 32.7):*
> Here's average, with a precondition: count must not be zero. It verifies. {s1} An experimental flag, check API safety, asks exactly this question, and reports a safe API violation: safe, unverified code could call average without meeting the precondition. {s2} The fix is to move the precondition into the promise. Return an Option: Some of the average if count isn't zero, None if it is. It verifies, and the API check passes. {s3} A precondition is a gate you can't guard from outside the wall. An implication is a promise you keep, whatever comes in.

*Animation, slide S6-1 · Move the precondition into the promise*
- Opening: the first `average`, with its `requires` block.
- s1 (6.3 s): on "check" (8.0 s) the flag types into the command line. On "violation" (13.5 s) the `requires` block is outlined red, and a dotted arrow from the grey land (*unverified caller*) runs straight past it to the function.
- s2 (19.9 s): on "move" (20.9 s) the text `count != 0` lifts out of `requires`; the `requires` block folds shut; on "promise" (22.4 s) the text drops into `ensures` as the left side of `==>`, and `r == Some(total / count)` writes after it. On "Option" (24.1 s) the return type turns from `u32` to `Option<u32>`. On "None" (27.8 s) the second line, `count == 0 ==> r is None`, writes in. On "passes" (31.4 s) the results line and the API check, both clean.
- s3 (32.7 s): on "whatever" (39.4 s) three input chips, `count = 0`, `count = 4`, `count = 7` (*for example*), arrive from the grey land, and each gets its answer back: `None`, `Some(…)`, `Some(…)`.

**S6.2: A fast path behind unsafe**
- Keep the precondition on an inner function, marked `unsafe`; the safe `average` checks `count` first, then calls it inside an `unsafe` block:
```rust
pub unsafe fn average_unchecked(total: u32, count: u32) -> (r: u32)
    requires count != 0,
    ensures r == total / count,
{
    total / count
}
```
  Both verify (`2 verified, 0 errors`), and the API check passes: the public, safe function has no precondition.
- Delete the check: `precondition not satisfied` under `average_unchecked(total, count)`, `failed precondition` on `count != 0`; `1 verified, 1 errors`. Verus checks the unsafe function's promise for every verified caller; the keyword warns everyone else.
- Trait promises count too. On the `Digit` trait: `` safe API violation: `ensures` clause is nontrivial for trait method `Digit::digit`; unverified, safe client code may be able to implement this trait without satisfying the postcondition ``.

*Voiceover (recorded, F17, 38.6 s; cues s1 12.2 · s2 18.8 · s3 30.5):*
> A second move gives you a fast path. Keep the precondition on an inner function, and mark it unsafe. The safe average checks count first, then calls it inside an unsafe block. {s1} Both verify, and the API check passes: the public, safe function has no precondition. {s2} Delete the check, and Verus catches it: precondition not satisfied. Verus checks the unsafe function's promise for every verified caller, and the keyword warns everyone else. {s3} Trait promises count too. On the Digit trait, the check reports that safe code could implement digit without meeting its ensures.

*Animation, slide S6-2 · A fast path behind unsafe*
- Opening: beside the code, a small circuit drawing: an input terminal → `average` → `average_unchecked`. On "unsafe" (5.7 s) the inner component gets a hazard-striped casing labelled `unsafe`. On "checks" (7.8 s) a fuse symbol is drawn in series inside `average`, labelled `if count == 0`.
- s1 (12.2 s): on "passes" (14.4 s) a current pulse runs the whole circuit once; on "no" (17.3 s) the outer terminal is labelled *no requires*.
- s2 (18.8 s): on "Delete" (18.8 s) the fuse is lifted out, leaving a bare wire; on "catches" (20.4 s) the junction at the casing lights red, and the message prints. On "keyword" (28.2 s) the hazard stripes flash once.
- s3 (30.5 s): on "Trait" (30.5 s) the `Digit` trait card slides in under the circuit; on "reports" (34.2 s) the red `ensures clause is nontrivial` line sets under it.

**S6.3: Drop runs everywhere**
- `Drop` crosses the wall without being called: it runs wherever a value leaves scope. So Verus treats every drop as opening no invariants and never unwinding, and a verified `Drop` must say both (Appendix A.6):
  - a plain `fn drop(&mut self) {}`: ``a `Drop` implementation must be marked `opens_invariants none` ``;
  - with that: ``a `Drop` implementation must be marked `no_unwind` ``;
  - with both, calling an ordinary helper: ``cannot show this call will not unwind, in function marked `no_unwind` `` and `callee may open invariants that caller cannot`; `2 verified, 1 errors`;
  - with the helper marked too: `3 verified, 0 errors`.
```rust
impl Drop for Noisy {
    fn drop(&mut self)
        opens_invariants none
        no_unwind
    {
        log_drop(self.id);
    }
}
```
- Caption: *an unverified `Drop` must keep the same promise, unchecked; don't fill a generic with a type whose destructor might panic.*

*Voiceover (recorded, F18, 39.8 s; cues s1 13.7 · s2 18.7 · s3 22.4 · s4 29.2):*
> Drop crosses the wall without being called: it runs wherever a value leaves scope. So Verus treats every drop as opening no invariants and never unwinding, and a verified Drop must say both. {s1} A plain drop is rejected: it must be marked opens invariants none. {s2} Add that, and it must be marked no unwind too. {s3} Add both and call a helper, and the helper is the problem: it might unwind, or open invariants. {s4} Mark the helper too, and it verifies. An unverified Drop must keep the same promise, unchecked. So don't fill a generic with a type whose destructor might panic.

*Animation, slide S6-3 · Drop runs everywhere*
- Opening: three small function bodies drawn as three basins of one harbour, each closing brace `}` a gap in its breakwater. On "scope" (4.8 s) a boat carrying a `Noisy` value slips out through each gap in turn, and as it passes, the bell buoy at that gap rings (drawn rings of sound): `drop` runs wherever the value leaves.
- On "both" (12.6 s) `drop` is drawn large as a quayside winch with two fittings, both empty: a sealed cover over its gearbox, labelled `opens_invariants none`, and a ratchet pawl on its drum, labelled `no_unwind`.
- s1 (13.7 s): on "rejected" (14.9 s) the gearbox stands open, outlined red. s2 (18.7 s): on "Add" (18.7 s) the cover closes and seals; on "unwind" (20.7 s) the drum's empty pawl seat turns red.
- s3 (22.4 s): the pawl drops into the ratchet. On "helper" (23.6 s) a second, smaller drum, `log_drop`, is geared to the winch; on "unwind" (26.7 s) the helper drum, which has no pawl, starts to pay out cable, and on "invariants" (28.0 s) its open gearbox goes red.
- s4 (29.2 s): on "helper" (29.6 s) the helper drum gets its own pawl and sealed cover, and the cable stops; on "verifies" (30.8 s) the results line. On "unverified" (32.2 s) the caption sets.

---

## S7. No-cheating mode (~2.3 min) *[pp. 347–351]*

**S7.1: The orange tiles, called to account**
- With `--no-cheating`, every orange tile is an error unless it is in code marked trusted. It rejects:
  - `assume` and `admit`;
  - `#[verifier::external_body]` on any function, axioms included;
  - `assume_specification` and `#[verifier::external_fn_specification]`;
  - three rarer attributes: `#[verifier::assume_termination]`, `#[verifier::assume_external_impl]`, `externals_available_without_declaration`.
- Plain `#[verifier::external]` is not on the list: on its own it assumes nothing, and verified code just can't call it.
- No-cheating doesn't make assumptions go away. It makes you say where they live.

*Voiceover (recorded, F19, 32.4 s; cues s1 1.3 · s2 7.3 · s3 20.5 · s4 27.5):*
> Back to the map. {s1} With no-cheating, every orange tile is an error, unless it's in code marked as trusted. {s2} It rejects assume and admit. External body on any function, axioms included. Assume specification and external fn specification. And three rarer attributes. {s3} Plain external isn't on the list. On its own it assumes nothing: verified code just can't call it. {s4} No-cheating doesn't make assumptions go away. It makes you say where they live.

*Animation, slide S7-1 · The orange tiles, called to account*
- Opening: the trust map large, with its four orange tiles.
- s1 (1.3 s): on "no-cheating" (1.5 s) `radial-wipe` (the video's only one) sweeps once clockwise around the map's centre over about 2.5 s, like a radar arm; behind the sweep every orange tile has turned red.
- s2 (7.3 s): the list builds on the right as spoken: "assume" (8.2 s), "admit" (9.0 s), "External" (10.1 s), "axioms" (12.4 s), "Assume" (13.9 s), "external" (15.6 s); on "rarer" (18.9 s) the last three set together, in smaller type.
- s3 (20.5 s): on "Plain" (20.5 s) an `external` item in the grey land stays grey: the sweep never reached it. On "can't" (26.2 s) the blocked call from S2-3, small, as a callback.
- s4 (27.5 s): on "live" (31.8 s) each red tile takes a small address tag (`file:line`, *for example*).

**S7.2: Your turn: which lines are rejected?** *(pause 2)*
- One file (`21_nocheat_pause.rs`), five numbered things:
  1. `assume(a * b == b * a);` in `proof fn lemma_mul_comm`;
  2. `#[verifier::external_body] fn print_u64`;
  3. `#[verifier::external] fn log_line`;
  4. `requires x < 1000,` on `double`;
  5. `assert(d == 42);` in `main`.

  Without the flag: `3 verified, 0 errors`.
- On screen: *Run with --no-cheating. Which numbered lines are rejected?* *[countdown ring, 4 s]*
- Reveal: only 1 and 2.
```
error: `assume`/`admit` not allowed with `--no-cheating`
error: `external_body`/`assume_specification` not allowed with `--no-cheating`
error: aborting due to 2 previous errors
```
  No results line. `requires` and `assert` are checked, so they are never cheating; `external` assumes nothing until something trusted calls it.

*Voiceover (recorded, F20, 32.9 s; cues s1 13.8 · s2 21.0; gap 17.0–21.0 s):*
> Here's one to try. Five numbered things: an assume in a lemma, an external body printer, an external logger, a requires, and an assert. Without the flag, it verifies. {s1} With no-cheating, which of the five are rejected? <gap 4> {s2} Just one and two: the assume, and the external body. Requires and assert are checked, so they're never cheating. And external assumes nothing, until something trusted calls it.

*Animation, slide S7-2 · Your turn: which lines are rejected?*
- Opening: the two code cards. Numbered gold markers pop into the gutter as each thing is named: 1 on "assume" (3.6 s), 2 on "external" (5.3 s), 3 on "logger" (7.7 s), 4 on "requires" (8.6 s), 5 on "assert" (10.4 s). On "verifies" (12.6 s) the plain results line.
- s1 (13.8 s): the question sets and the ring appears. During the gap (17.0–21.0 s) the ring empties; nothing else moves.
- s2 (21.0 s): on "one" (21.4 s) and "two" (22.0 s) markers 1 and 2 drop out of the gutter into a red tray below, labelled *rejected*, and the two errors print.
- On "checked" (26.9 s) markers 4 and 5 take teal outlines (*checked*); on "until" (30.9 s) marker 3 takes a dotted outline (*assumes nothing yet*).

**S7.3: A fenced yard for the trusted code**
- Assumptions go into a module marked `#[verus::trusted]`. With lines 1 and 2 moved into `#[verus::trusted] mod environment`, no-cheating passes: `3 verified, 0 errors`. Code is untrusted by default; a trusted module's contents inherit it.
- The one rule, trusted closure. A trusted `read_input` with `ensures r < limit()`, where `limit` lives outside the module:
```
error: trusted code may not reference an untrusted item in the same crate; trusted code must be transitively closed
```
  Move `limit` into the module: `1 verified, 0 errors`.
- A `#[verus::untrusted]` module inside it is checked again: its `assume(false)` gets `` `assume`/`admit` not allowed with `--no-cheating` ``, while the parent's `assume` is accepted.
- An auditor reads only the yard, so everything it depends on has to be in it.

*Voiceover (recorded, F21, 41.7 s; cues s1 6.7 · s2 14.0 · s3 28.4 · s4 31.1):*
> So where do assumptions go? Into a module marked verus trusted: a fenced yard. {s1} Now no-cheating passes. Code is untrusted by default; a trusted module's contents inherit it. {s2} But the yard has one rule. Here, a trusted read input promises r is under limit, and limit lives out in the open garden. No-cheating says: trusted code may not reference an untrusted item in the same crate. {s3} Move limit into the yard, and it passes. {s4} And a module marked untrusted, inside the yard, is checked again, assume false and all. An auditor reads only the yard, so everything it depends on has to be in it.

*Animation, slide S7-3 · A fenced yard for the trusted code*
- On "fenced" (5.4 s) fence posts drive in one by one around `lemma_mul_comm` and `print_u64`, and a rail joins them, labelled `#[verus::trusted] mod environment`; the corner map gains the yard.
- s1 (6.7 s): on "passes" (8.0 s) the results line. On "inherit" (13.0 s) an orange tint flows from the module header down into each item inside the fence.
- s2 (14.0 s): on "read" (17.2 s) `read_input` appears inside the fence as a small boat. On "limit" (19.6 s) `limit()` stands out in the open garden as a lighthouse, and the boat takes a compass bearing on it: a dashed line from its `ensures r < limit()` toward the light. On "reference" (25.4 s) the fence blocks the bearing, the lighthouse is outlined red, and the error prints.
- s3 (28.4 s): on "limit" (28.6 s) a dockside crane swings the lighthouse over the fence and sets it down inside the yard; the bearing line is short and clear; on "passes" (30.3 s) the results line.
- s4 (31.1 s): on "untrusted" (32.1 s) a patch inside the fence is marked `#[verus::untrusted]`; it still carries the yard's orange. On "checked" (34.4 s) `color-correction` (the video's only one) re-grades the patch alone over about 2 s, from trusted orange back to the garden's checked green: it is classed as checked code again. On "assume" (35.5 s) red under its `assume(false)`. On "only" (38.0 s) everything outside the fence dims to a third.

**S7.4: The command line is trusted too**
- Flags that switch checks off during development are refused under no-cheating:
```
$ verus env.rs --no-cheating --verify-root --verify-function double
error: `--verify-root` is not allowed with `--no-cheating`
```
- Without `--no-cheating`, the same flags verify just one function, and the results line says so: `verification results:: 1 verified, 0 errors (partial verification with `--verify-*`)`.
- Not every flag is refused: `--no-cheating --no-verify` exits cleanly (exit 0) and prints nothing at all (Appendix A.7).
- The one line to look for is `verification results`. No line, no proof.

*Voiceover (recorded, F22, 29.9 s; cues s1 10.0 · s2 17.9 · s3 24.6):*
> The command you ran is trusted too. Flags that switch checks off during development are refused under no-cheating: verify root is not allowed. {s1} Without no-cheating, the same flags verify just one function, and the results line says so: partial verification. {s2} But not every flag is refused. With no verify, the run exits cleanly and prints nothing at all. {s3} So the one line to look for is verification results. No line, no proof.

*Animation, slide S7-4 · The command line is trusted too*
- Opening: the command written out as separate flag tokens. On "verify" (7.4 s) the `--verify-root` token is pushed back out of the line, red, and the error prints.
- s1 (10.0 s): on "Without" (10.0 s) the `--no-cheating` token slides out and `--verify-root` slides back in; on "partial" (16.1 s) the results line types, its `(partial verification …)` suffix in gold.
- s2 (17.9 s): on "no" (20.4 s) the command changes to `--no-cheating --no-verify`. On "nothing" (23.4 s) the terminal's output area turns into a `checkerboard` (the video's only one), the transparency grid of an image editor, for about 3 s, labelled *nothing here*; under it `echo $?` prints `0`.
- s3 (24.6 s): on "verification" (26.3 s) the checkerboard clears to black, and a dashed gold outline stays where the results line should be. On "proof" (29.3 s) the outline pulses once.

---

## S8. What verified promises (~1.9 min) *[pp. 345–347]*

**S8.1: Three promises, and the small print**
- For code that opted in and verifies, three promises: memory safe; no panics (modulo running out of resources); it meets its specification.
- The third is only as strong as the spec. `find` promises only that a `Some(i)` is a real hit, and a body that just returns `None` verifies (`2 verified, 0 errors`):
```rust
fn find(v: &Vec<u64>, x: u64) -> (r: Option<usize>)
    ensures
        r matches Some(i) ==> i < v.len() && v@[i as int] == x,
{
    None
}
```
- Add what `None` should mean, `r is None ==> forall|j: int| 0 <= j < v.len() ==> v@[j] != x`: the lazy body fails (`postcondition not satisfied`, `1 verified, 1 errors`). The real loop, with the invariant `forall|j: int| 0 <= j < k ==> v@[j] != x`, verifies: `3 verified, 0 errors`.
- The third promise is exactly as strong as what you wrote down.

*Voiceover (recorded, F23, 39.4 s; cues s1 11.1 · s2 26.2 · s3 32.4):*
> So what does verified promise? For code that opted in and verifies, three things. Memory safe, no panics, and it meets its specification. {s1} The last is only as strong as the spec. find promises that if it returns Some of i, then v at i is x. The body just returns None. Verified. It never finds anything, and it meets its spec. {s2} Add what None should mean: x isn't in v. Now the lazy body fails. {s3} Write the real loop, with an invariant, and it verifies. The third promise is exactly as strong as what you wrote down.

*Animation, slide S8-1 · Three promises, and the small print*
- Opening: the three promises set as three short lines; on "specification" (9.8 s) the third is underlined.
- s1 (11.1 s): on "strong" (12.6 s) the `ensures` is drawn as a net slung under the function's output. On "Some" (16.1 s) the net's mesh fills in over the `Some` half only. On "None" (20.7 s) a `None` ball rolls out of the body and drops through the open half; on "Verified" (21.6 s) the results line.
- s2 (26.2 s): on "mean" (27.4 s) the missing half of the net is knotted in as the second `ensures` line writes; on "fails" (31.4 s) the `None` ball is caught and goes red.
- s3 (32.4 s): on "loop" (33.1 s) the body changes to the loop with its invariant; on "verifies" (34.9 s) the results line, and a correct `Some` and `None` both land in the net. On "wrote" (38.6 s) the net's two halves are labelled with the two `ensures` lines.

**S8.2: What isn't promised**
- Four things a verified result does not promise: speed; that it won't run out of memory or stack; anything about code Verus never saw; that a function returns at all.
- Verus does check that loops and recursion end: `loop {}` without a `decreases` clause is `loop must have a decreases clause`, with a `help:` naming `#[verifier::exec_allows_no_decreases_clause]`.
- With that attribute, `spin`, which loops forever, verifies with `ensures r == 7`, and so does `main`'s `assert(r == 7)`: `3 verified, 0 errors`. `--no-cheating` accepts it too.
```rust
#[verifier::exec_allows_no_decreases_clause]
fn spin() -> (r: u64)
    ensures r == 7,
{
    loop {}
}
```
- A verified result says what a function returns, if it returns.

*Voiceover (recorded, F24, 35.1 s; cues s1 2.6 · s2 10.2 · s3 16.3 · s4 26.2):*
> And four things it doesn't promise. {s1} Speed. Running out of memory or stack. Code Verus never saw. And that a function returns at all. {s2} Verus does check that loops and recursion end. A loop with no decreases clause is an error. {s3} But you can switch that check off for a function. Then spin, which loops forever, verifies with the promise that it returns seven, and so does main's assert. {s4} And no-cheating accepts it: switching off termination checks isn't cheating. A verified result says what a function returns, if it returns.

*Animation, slide S8-2 · What isn't promised*
- Opening: the three promises from S8-1 at the top, set like the terms of a warranty.
- s1 (2.6 s): for each exclusion an asterisk appears after the promises and a footnote line sets at the foot of the page: "Speed" (2.6 s), "memory" (4.2 s), "saw" (7.0 s), "returns" (8.6 s).
- s2 (10.2 s): on "check" (11.0 s) the fourth footnote expands into the `spin` code; on "error" (15.5 s) the red `decreases` message.
- s3 (16.3 s): on "switch" (16.8 s) the attribute slides in over the function like a clipped slip, and the red message peels away under it. On "forever" (20.7 s) a circular arrow draws once around `loop {}`; on "seven" (23.9 s) the results line.
- s4 (26.2 s): on "accepts" (27.0 s) `--no-cheating` joins the command, and the results line stays green. On "if" (34.0 s) a grey prefix, *if it returns:*, writes in front of `ensures r == 7`.

**S8.3: The bedrock**
- Every verified result rests on layers underneath, bottom to top:
  - Verus itself, the Z3 solver, Rust's compiler and `cargo`;
  - two cracks: proc macros, which can change code before Verus sees it, and unstable Rust features, which Verus tries to reject but may miss;
  - `vstd`'s specifications for the standard library, written for one pinned Rust toolchain;
  - the orange ring: your own assumptions, and what unverified callers owe;
  - on top, the command you ran.
- The orange ring is the part you write: keep it small, and where an auditor can find it.

*Voiceover (recorded, F25, 40.9 s; cues s1 3.4 · s2 9.8 · s3 20.5 · s4 27.5 · s5 33.0):*
> All three promises rest on layers underneath. {s1} At the bottom: Verus itself, the Z3 solver, and Rust's compiler and cargo. {s2} Above that, two cracks. Proc macros can change code before Verus sees it. And unstable Rust features, which Verus tries to reject, but may miss. {s3} Then vstd's specifications for the standard library, written for one pinned Rust toolchain. {s4} Then the orange ring: your own assumptions, and what unverified callers owe. {s5} And on top, the command you ran. The orange ring is the part you write: keep it small, and where an auditor can find it.

*Animation, slide S8-3 · The bedrock*
- On "underneath" (2.2 s) the trust map tilts back in CSS 3D like a lid on a hinge, and a cross-section opens beneath it.
- s1 (3.4 s): four slate blocks slide in to form the bottom layer as named: "Verus" (4.5 s), "Z-three" (6.1 s, the series' slate solver, here one brick), "compiler" (7.9 s), "cargo" (8.7 s).
- s2 (9.8 s): a pale layer settles above; on "macros" (12.3 s) a gold crack runs up through it (`evolvePath`), and on "miss" (19.6 s) a second.
- s3 (20.5 s): on "V-S-T-D's" (21.0 s) a lilac layer slides in; on "pinned" (25.7 s) a pin is pushed into it with a tag, *one pinned Rust toolchain*.
- s4 (27.5 s): on "orange" (28.2 s) the orange layer: *your assumptions · what unverified callers owe*. s5 (33.0 s): on "command" (34.2 s) the top slab, `$ verus …`. On "small" (38.4 s) the orange layer thins to a narrow band.

---

## S9. cargo verus (~2.6 min) *[pp. 358–364]*

**S9.1: A new project**
- `cargo verus new --bin my_project` prints `Created new Verus project at my_project` and creates `Cargo.toml`, `src/main.rs` and `.gitignore`.
- The `Cargo.toml` has three parts that matter:
```toml
[dependencies]
vstd = { … }

[package.metadata.verus]
verify = true

[lints.rust]
unexpected_cfgs = { level = "warn", check-cfg = [
  'cfg(verus_only)',
] }
```
  `vstd` as a dependency; `verify = true`, the opt-in (gold); a lint entry for the flag `verus_only` (grey).
- `src/main.rs` holds `fn main() { assert(1 == 0 + 1); }` inside `verus!`. `cargo verus verify`: each crate that opted in prints `Checking …` and its own results line (`my_project`: `1 verified, 0 errors`).
- With the assert broken (`0 + 2`): `assertion failed`, `0 verified, 1 errors`, then `` error: could not compile `my_project` (bin "my_project") due to 1 previous error ``.

*Voiceover (recorded, F26, 39.7 s; cues s1 11.1 · s2 26.3 · s3 33.9):*
> Now a real project. cargo verus new, with a name, creates one that's ready to verify: a Cargo toml, a main dot rs, and a git ignore. {s1} The Cargo toml has three parts that matter. vstd as a dependency. A package metadata verus section with verify equals true: that's the opt-in. And a lint entry for a config flag called verus only. {s2} main holds one assertion. Run cargo verus verify, and each crate that opted in prints its own results line. {s3} Break the assert, and you get the familiar message, inside cargo's output, and the build fails.

*Animation, slide S9-1 · A new project*
- On "creates" (4.6 s) the file tree grows up out of the command line like a sprouting stem, one branch for each file as named: "Cargo" (7.2 s), "main" (8.3 s), "git" (9.9 s).
- s1 (11.1 s): `Cargo.toml` opens out of its leaf. Its three parts light in turn: "V-S-T-D" (14.1 s); "verify" (19.4 s), in gold, with *the opt-in* on "opt-in" (21.6 s); "verus" (25.0 s), in grey, captioned *for `cfg(verus_only)`*.
- s2 (26.3 s): on "verify" (29.5 s) the results line types for each crate checked, and a small green leaf grows on `my_project`'s branch.
- s3 (33.9 s): on "Break" (33.9 s) the `1` in `0 + 1` flips to `2`; on "familiar" (35.4 s) `assertion failed` inside cargo's output; on "fails" (39.0 s) the leaf wilts red.

**S9.2: Opting in an existing crate**
- Three steps for an existing crate:
  1. add `vstd` as a dependency (`cargo add vstd`);
  2. `use vstd::prelude::*;` in each root module;
  3. `[package.metadata.verus] verify = true`.
- Skip the third: the assert is wrong, but `cargo verus verify` prints ``WARNING: You asked for verification, but cargo did not find any crates that opted into verification.``, then `Checking existing v0.1.0` and `Finished`. No error, and no results line.
- One more catch: opt in a crate that was already built, and cargo may reuse the old build, still with no results line. Change a file, or `cargo clean`, before you trust the result.

*Voiceover (recorded, F27, 33.7 s; cues s1 2.6 · s2 6.2 · s3 8.9 · s4 12.2 · s5 22.6):*
> An existing crate takes three steps. {s1} Add vstd as a dependency. {s2} Import its prelude in each root module. {s3} And opt in, with verify equals true. {s4} Skip the third step. The assert is wrong, but cargo verus warns that nothing opted in, then compiles the crate anyway. No error, and no results line. {s5} One more catch: opt in a crate that was already built, and cargo may reuse the old build, still with no results line. Change a file, or clean it, before you trust the result.

*Animation, slide S9-2 · Opting in an existing crate*
- s1–s3: a handwritten tick draws itself (`evolvePath`) in each box of the checklist as its step is named: "Add" (2.6 s), "Import" (6.2 s), "opt" (9.1 s).
- s4 (12.2 s): on "third" (12.6 s) the third tick un-draws, stroke by stroke. On "warns" (16.1 s) the `WARNING` line prints; on "anyway" (19.1 s) `Finished`. On "results" (21.2 s) S7-4's dashed gold outline (callback) marks where the results line should be.
- s5 (22.6 s): on "reuse" (26.7 s) the terminal output bulges into the curved glass of an old screen with `barrel-distortion` (the video's only one), with a small tag *replay* in its corner, for about 3 s: what's on screen is the old run.
- On "Change" (30.3 s) a file icon takes a fresh-edit dot, and the bulge relaxes flat.

**S9.3: Three subcommands**
- A workspace: a library crate `digits` (`pub fn last_digit(n: u64) -> (d: u64) ensures d < 10, d == n % 10`) and a binary crate `app` that uses it (`main` asserts `last_digit(1234) == 4`).
- `cargo verus verify` checks every crate that opted in, dependencies included, and builds no binary: `digits` and `app`, `1 verified` each.
- `cargo verus focus -p app` still builds `digits` (`Checking digits`, no results line) but doesn't verify it again; `app` gives `1 verified`. Fast while you work on one crate; run a full `verify` before you commit.
- `cargo verus build --release` verifies, then compiles; `./target/release/app` prints `4`. Caption: *plain `cargo build` still just compiles.*

*Voiceover (recorded, F28, 37.7 s; cues s1 10.3 · s2 17.4 · s3 27.9):*
> Bigger projects are workspaces. Here, a library crate, digits, with a verified last digit function, and a binary crate, app, that uses it. {s1} cargo verus verify checks every crate that opted in, dependencies included, and builds no binary. {s2} cargo verus focus, for app, still builds digits, but doesn't verify it again. It's fast while you work on one crate; run a full verify before you commit. {s3} And cargo verus build verifies, then compiles, release mode included. The binary prints four. Plain cargo build still just compiles.

*Animation, slide S9-3 · Three subcommands*
- Opening: two crate boxes, `digits` → `app`, joined by their dependency arrow; the corner map gains a second crate.
- s1 (10.3 s): on "checks" (11.9 s) a green token travels along the arrow, stopping at `digits`, then `app`, and leaves a results line under each. On "binary" (16.3 s) a dashed, empty output slot under `app`.
- s2 (17.4 s): on "focus" (18.2 s) the token sets out again but hops over `digits`, which takes a grey outline, *built, not verified*, and lands on `app`. On "commit" (27.1 s) a small tag hangs on `app`: *full verify first*.
- s3 (27.9 s): on "build" (29.0 s) the token passes both crates and drops a binary icon into the empty slot; on "four" (34.2 s) the binary prints `4`. On "Plain" (35.0 s) the caption.

**S9.4: Arguments, and no-cheating as a habit**
- `cargo verus verify -p my_crate --release -- --rlimit 60 --expand-errors`: before `--` goes to cargo (which crate, release mode); after it goes to every Verus run.
- `--fwd-verus-args-to` chooses which crates get the Verus arguments: `all` (the default for `verify` and `build`), `roots` (the crates you asked for; the default for `focus`), `deps` (their dependencies).
- In the workspace: `cargo verus verify -- --no-cheating` reaches `vstd` and is refused, `` error: `--is-vstd` is not allowed with `--no-cheating` ``. With `--fwd-verus-args-to roots`, both crates pass.
- Remove `#[verus::trusted]` from `app`'s `io` module: `` `external_body`/`assume_specification` not allowed with `--no-cheating` `` at `app/src/main.rs:9`, then `` could not compile `app` ``. No-cheating as a habit: one flag in the command you run before every commit.

*Voiceover (recorded, F29, 43.2 s; cues s1 10.0 · s2 22.6 · s3 28.1 · s4 31.6):*
> Arguments come in two groups. Before the double dash, they go to cargo: which crate, release mode. After it, they go to every Verus run: {s1} A flag meant for your crate may not suit your dependencies. The forward-verus-args-to option chooses who gets them: all verified crates, just the roots you asked for, or just their dependencies. {s2} Pass no-cheating to everything, and vstd itself is refused. {s3} Send it only to the roots, and both of your crates pass. {s4} Take verus trusted off app's IO module, and no-cheating finds the external body at once. That's no-cheating as a habit: one flag in the command you run before every commit.

*Animation, slide S9-4 · Arguments, and no-cheating as a habit*
- Opening: the command drawn as a short train of argument cars. On "dash" (3.0 s) the coupling at `--` opens; on "cargo" (4.1 s) the cars on the left roll off to a station marked *cargo*; on "run" (9.4 s) the cars on the right roll the other way.
- s1 (10.0 s): their track fans out to three crate stations, `vstd`, `digits` and `app`, through a railway switch labelled `--fwd-verus-args-to`. The switch is thrown as each setting is named: "all" (17.5 s) lights all three tracks; "roots" (19.3 s) lights `digits` and `app`; "dependencies" (21.6 s) lights `vstd`.
- s2 (22.6 s): a `--no-cheating` car runs down all three tracks; on "refused" (27.0 s) it bounces back from `vstd`, red, with the error.
- s3 (28.1 s): on "roots" (29.0 s) the switch throws to the roots; the car reaches `digits` and `app`; on "pass" (30.6 s) two results lines.
- s4 (31.6 s): on "off" (32.9 s) the fence around `app`'s `io` module (S7-3's yard, small, as a callback) is lifted away; on "finds" (35.7 s) the red error at `app/src/main.rs:9`. On "habit" (39.4 s) the caption band.

---

## S10. The verus_only switch (~1.6 min) *[pp. 362, 367–368]*

**S10.1: What erasure leaves behind**
- Ghost code is erased when you compile: spec and proof functions don't exist in the executable. Here, `test_mod` imports a spec function:
```rust
pub mod ghost_mod {
    use vstd::prelude::*;
    pub closed spec fn ghost_fn() -> bool { true }
}

pub mod test_mod {
    #[cfg(verus_only)]
    use crate::ghost_mod::ghost_fn;
    …
}
```
- Without the `#[cfg(verus_only)]` line: `cargo verus verify` gives `2 verified, 0 errors`, but a plain `cargo build` fails, `` error[E0432]: unresolved import `crate::ghost_mod::ghost_fn` ``, labelled `` no `ghost_fn` in `ghost_mod` ``.
- `verus_only` is on while Verus runs and off in a plain build. Guard the `use` with it, and plain `cargo build` works too.

*Voiceover (recorded, F30, 35.0 s; cues s1 10.6 · s2 13.3 · s3 20.5):*
> Ghost code is erased when you compile: spec and proof functions don't exist in the executable. Here, test mod imports a spec function, ghost fn. {s1} cargo verus verify is happy. {s2} But a plain cargo build erases the spec function, and the use line points at nothing: unresolved import. {s3} The fix is that config flag, verus only. It's on while Verus runs, and off in a plain build. Guard the use line with it, and the import disappears along with the ghost code. Now plain cargo build works too.

*Animation, slide S10-1 · What erasure leaves behind*
- Opening: beside the card, a small harbour drawn under it: the blue exec items float as boats, the lilac spec function `ghost_fn` as a lilac marker buoy, and the `use` line as a mooring rope from `test_mod`'s boat to that buoy (*illustration*). On "ghost" (9.3 s) the buoy bobs once.
- s1 (10.6 s): on "happy" (12.5 s) the results line.
- s2 (13.3 s): on "erases" (14.8 s) a quay crane hauls the lilac buoy up out of the water and stows it on the quay, and its line in the card fades: ghost code does not sail with the executable. On "points" (17.4 s) the mooring rope hangs slack into empty water; on "unresolved" (18.6 s) E0432 in red.
- s3 (20.5 s): on "verus" (22.8 s) `#[cfg(verus_only)]` writes above the `use` line, and the rope takes a lilac tag: it is now verification-only. On "disappears" (30.2 s) the rope is coiled and stowed on the quay beside the buoy, and its line in the card fades. On "works" (34.1 s) `Finished`, and the boats leave harbour with nothing left tied to the quay.

**S10.2: Your turn: what does cargo build print?** *(pause 3)*
- The source's example, with its branches put the right way round (Appendix A.8):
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
  `main` asserts `u != 0` and prints it. `cargo verus build`: `2 verified, 0 errors`.
- On screen: *Verus proved u != 0. Built with plain `cargo build`, what does this print?* *[countdown ring, 4 s]*
- Reveal: `f() = 0`. Verus proved `u` isn't zero, and the program prints zero.

*Voiceover (recorded, F31, 29.2 s; cues s1 15.7 · s2 24.0; gap 20.0–24.0 s):*
> Here's one to try. f promises a non-zero result. Under verus only, it returns forty-two. Otherwise, it returns zero. main asserts that u isn't zero, and prints it. Verus verifies it. {s1} Now build it with plain cargo build, and run it. What does it print? <gap 4> {s2} Zero. Verus proved u isn't zero, and the program prints zero.

*Animation, slide S10-2 · Your turn: what does cargo build print?*
- Opening: the card. On "non-zero" (2.9 s) a gold highlight bar rests on `ensures u != 0`; on "forty-two" (6.8 s) it moves to `{ return 42; }` and its `cfg` line; on "zero" (9.4 s) to `{ return 0; }`. On "verifies" (14.4 s) the results line.
- s1 (15.7 s): the question sets and the ring appears. During the gap (20.0–24.0 s) the ring empties; nothing else moves.
- s2 (24.0 s): on "Zero" (24.0 s) the terminal prints `f() = 0` in red. On "proved" (25.5 s) a red thread is drawn from the printed `0` back up to `ensures u != 0`, tying the claim to the output that contradicts it.

**S10.3: Two programs in one function**
- Verus checks with `verus_only` on, so it sees `return 42`, and the proof is right about that program. A plain `cargo build` switches it off and compiles `return 0`.
- Two copies of `f`: *what Verus checked* (`verus_only` on) and *what cargo build compiled* (`verus_only` off). Built through `cargo verus build`, the binary prints `f() = 42`; built plainly, `f() = 0`.
- For the first time, the wall runs through the middle of a function. `verus_only` lets the code Verus checks differ from the code that ships: use it on `use` lines and attributes, never on code.

*Voiceover (recorded, F32, 31.6 s; cues s1 12.6 · s2 22.9):*
> Why? Verus checks with verus only on, so it sees return forty-two, and the proof is right about that program. A plain cargo build switches it off, and compiles return zero. {s1} Built through cargo verus, the binary prints forty-two. Built plainly, it prints zero. For the first time, the wall runs through the middle of a function. {s2} So verus only lets the code Verus checks differ from the code that ships. Use it on use lines and attributes. Never on code.

*Animation, slide S10-3 · Two programs in one function*
- On "verus" (2.1 s) `chromatic-aberration` (the video's only one) splits the single `f` card into offset colour images, which drift apart over about 3 s; by "off" (10.0 s) they have settled as two clean cards: left, *what Verus checked · verus_only on*, the `not` branch dimmed and `return 42` lit green; right, *what cargo build compiled · verus_only off*, the `verus_only` branch dimmed and `return 0` lit red.
- s1 (12.6 s): on "forty-two" (15.2 s) and "zero" (17.9 s) the two terminals print under their cards. On "wall" (20.3 s) the green wall draws down between the two cards, through the function; the corner map gains a crack through one tile.
- s2 (22.9 s): the caption band rises; nothing else moves.

---

## S11. Tools (~0.5 min) *[pp. 356–357, 365–366]*

**S11.1: Tools around the edges**
- **Editors:** verus-analyzer for VS Code, and verus-mode for Emacs, show Verus errors where you're typing (names only; not run here).
- **Singular:** the `integer_ring` proof mode needs Singular 4.3.2 and a Verus built with `--features singular`. Without it:
```
error: please cargo build with `--features singular` to use `integer_ring` attribute
```
- **Verusdoc** post-processes `rustdoc` output, so `requires` and `ensures` show up in the documentation (named only; not run here).

*Voiceover (recorded, F33, 28.2 s; cues s1 2.6 · s2 10.4 · s3 21.0):*
> Three tools around the edges, quickly. {s1} Editors: verus-analyzer for VS Code, and verus-mode for Emacs, show Verus errors where you're typing. {s2} The integer ring proof mode needs an extra solver, Singular, version four point three point two, and a Verus built with the singular feature. Without it, you get this error. {s3} And Verusdoc post-processes rustdoc output, so requires and ensures show up in your documentation.

*Animation, slide S11-1 · Tools around the edges*
- Opening: a pegboard with three empty tool outlines.
- s1 (2.6 s): on "Editors" (2.6 s) the editor tile hangs on its outline; on "typing" (9.5 s) a caret types the end of an `ensures` line and a red squiggle draws under it.
- s2 (10.4 s): on "integer" (10.6 s) the terminal tile hangs; on "Singular" (13.4 s) the error types; on "four" (14.6 s) the caption *Singular 4.3.2 · Verus built with `--features singular`*.
- s3 (21.0 s): on "Verus" (21.3 s) a drawn documentation page hangs; on "requires" (24.7 s) and "ensures" (25.8 s) those two lines lift from a small code snippet and settle under the signature on the page.

---

## S12. Outro (~0.8 min)

**S12.1: Where the proof stops**
- The completed trust map: tiles, labels in the grey land, a flag on an outside type, a gate, the fenced yard, a second crate, a crack, the bedrock.
- Four recap lines, each with its colour chip:
  1. *Inward* (orange): `external_body` and `assume_specification` are contracts Verus checks every call against, and never proves.
  2. *Outward* (blue): an unverified caller owes every `requires` and every trait `ensures`; public APIs shouldn't have preconditions, and `-V check-api-safety` checks that.
  3. *Audit* (red): `--no-cheating` confines every assumption to trusted code, closed under its own references; look for the results line.
  4. *Build* (green): `cargo verus` verifies the crates that opt in; `verus_only` is for `use` lines and attributes.
- End card: **Where the Proof Stops**. No series line, and nothing on screen echoes the voice's closing "last piece" (Appendix D).

*Voiceover (recorded, F34, 46.6 s; cues s1 2.9 · s2 10.9 · s3 22.8 · s4 31.4 · s5 38.8):*
> So, where does the proof stop? {s1} Inward: external body and assume specification are contracts Verus checks every call against, and never proves. {s2} Outward: an unverified caller owes every requires and every trait ensures. So public APIs shouldn't have preconditions, and check API safety checks that. {s3} Audit: no-cheating confines every assumption to trusted code, closed under its own references. And look for the results line. {s4} Build: cargo verus verifies the crates that opt in, and verus only is for use lines and attributes. {s5} Every attribute, flag and keyword here has a precise meaning. Knowing exactly what each one promises is the last piece.

*Animation, slide S12-1 · Where the proof stops*
- Opening: the corner map grows to the left half of the frame, complete.
- s1–s4: a dotted trail is drawn across the map from stop to stop as each recap line sets, like a route on a walking map: *Inward* (2.9 s) through the orange tiles into the garden; *Outward* (10.9 s) from a grey-land caller to the gate; *Audit* (22.8 s) once around the yard's fence; *Build* (31.4 s) out to the second crate and the crack.
- s5 (38.8 s): the trail fades; on "last" (45.7 s) the end card title sets. Nothing else moves.

---

## Appendix A: Facts and corrections

1. **The cold open's bug is the video's own.** The source's `fib_impl` is correct (`while i < n`). `02_fib_trusted_bug.rs` changes one character (`while i <= n`): `2 verified, 0 errors`, and with `--compile` it prints `fib(10) = 89`; the correct file prints `fib(10) = 55`. With `--no-cheating`: two errors, under `fn fib_impl(n: u64) -> (result: u64)` and `fn print_u64(x: u64)`, no results line. The strip of Fibonacci tiles is labelled *for example*.
2. **The swap specification (correction).** The source's `ensures *a == *old(b), *b == *old(a)` is rejected in this version: `error: to dereference a mutable reference parameter in a postcondition, disambiguate by wrapping it in either `old` or `final``. Written as `vstd` writes it, `*final(a) == *old(b), *final(b) == *old(a)`, both the wrapper and the `assume_specification` verify (`2 verified, 0 errors` each; the latter with `--no-vstd`). The screen uses the `final` form. With `vstd` loaded, the directive gives `duplicate specification for `core::mem::swap``, with a span on `vstd/std_specs/core.rs:177`.
3. **Without `external_body`, the first error is about termination, not invariants.** Removing the attribute gives `loop must have a decreases clause` (with a `help:` naming `#[verifier::exec_allows_no_decreases_clause]`) and no results line. With `decreases n - i` added, the source's point appears: `postcondition not satisfied` and `possible arithmetic underflow/overflow`, `2 verified, 2 errors`. S2.2 shows the second, and says "Loops need a decreases clause, so add one".
4. **`abs_diff`.** `vstd` has no specification for it; the error path is `core::num::impl&%9::abs_diff`, cut to `…abs_diff` on screen. The wrong label with `assert(false)`: `1 verified, 0 errors` (pause 1). `--no-cheating` rejects it under the `assume_specification` line (not shown). With the wrong label, `3u64.abs_diff(5)` with `assert(e == 1000)` verifies, and the compiled program prints `3.abs_diff(5) = 2`. `vstd` holds more than 600 `assume_specification` declarations (some inside macros); the screen says "hundreds". The few example names on the pan in S3-1 (`Vec::push`, `Vec::len`, `u64::checked_add`) come from the deck and are labelled *a few of them*; confirm each against `vstd` before building.
5. **External trait specification.** The line `type ExternalTraitSpecificationFor: Shape;` is required; it is the form `vstd` uses (`vstd/std_specs/clone.rs`); the source's section doesn't show it. `Triangle` and `Square` in S4-2 are labelled *for example*.
6. **`Drop` (correction).** The source says Verus treats every `drop` as if it had `opens_invariants none` and `no_unwind`. In this version a verified `Drop` must write both itself: a plain `drop` gets `must be marked `opens_invariants none``, then `must be marked `no_unwind``; with both and an ordinary helper, `cannot show this call will not unwind, in function marked `no_unwind`` and `callee may open invariants that caller cannot` (`2 verified, 1 errors`); with the helper marked, `3 verified, 0 errors`. The recorded voice says "a verified Drop must say both", which matches.
7. **`--no-verify` is not refused (correction).** The source says no-cheating mode reports an error for flags like `--no-verify`. `--no-cheating --no-verify` exits 0 and prints nothing at all; on a file with assumptions the no-cheating errors still appear, because they are reported before verification. The flags `--no-cheating` does refuse (from `rust_verify/src/config.rs`): `--verify-root`, `--verify-module`, `--verify-only-module`, `--verify-function`, `--no-lifetime`, `--no-erasure-check`, `--no-trait-conflicts`, `--no-check-drops`, `--is-vstd`, `--is-core`, `--is-stdlib-outside-of-core`, `-V allow-inline-air`, `-V ignore-unexpected-smt`. `--verify-function` alone is refused anyway (it needs `--verify-root` or `--verify-only-module`), which is why S7.4's command includes `--verify-root`.
8. **The `verus_only` example (correction).** As printed, the source's unsoundness example (`return 0` under `verus_only`, `return 42` otherwise) does not verify: `postcondition not satisfied` under `u != 0`, `at this exit` under `return 0;`. With the branches swapped, it verifies (`2 verified, 0 errors`); `verus --compile` and `cargo verus build` keep `verus_only` on and print `f() = 42`; plain `cargo build` prints `f() = 0`. The gap opens only in builds that don't go through Verus.
9. **The API check's name (correction).** One page names the flag `-V check-safe-api`; this version answers `unexpected extended option `-V check-safe-api``. `-V check-api-safety` works and is shown. The source's `index_unchecked`/`index` example verifies (`3 verified, 0 errors`) but fails the experimental check on `vstd`'s own `vec_index`, so the screen uses `average` instead.
10. **The three behaviours of the unverified caller** (`13_get_unverified_caller.rs`): default build, exit 134 with the optional UB-check message; `-C debug-assertions=off`, `get(&v, 5) = 35871566856192`, exit 0; `-C opt-level=3 -C debug-assertions=off`, no message, exit 133. The 14-digit number is one run's garbage and is labelled so; the neighbouring memory cells in S5-2 are an *illustration*.
11. **Uninterpreted spec functions** (`uninterp spec fn ready() -> bool;`) are also rejected by `--no-cheating`, as `external_body`/`assume_specification`; the source's list doesn't mention them. Production note; not on screen.
12. **`#[verus::untrusted]`.** With a trusted parent containing an `assume` and an untrusted child containing `assume(false)`, `--no-cheating` gives exactly one error, under the child's `assume(false)`.
13. **Termination isn't cheating.** `#[verifier::exec_allows_no_decreases_clause]` is accepted by `--no-cheating` (`3 verified, 0 errors`); `ensures false` with `assert(false)` after the call also verifies with it. A verified postcondition means "if it returns".
14. **`cargo verus` was run offline** with the same build. `vstd` was a path dependency on the local checkout (a release install would point at the published crate; unchecked); `cargo add vstd` needs the registry and was not run (**unchecked**; it stays in the checklist as the documented step). In this setup `vstd` itself is verified as a dependency (`2368 verified, 0 errors`). A second `verify` re-checks only the changed crate once `VERUS_Z3_PATH` is set; without it this development build re-verified `vstd` every run (production note).
15. **Opt-in and caching.** Without `verify = true`, `cargo verus verify` prints the WARNING, compiles silently, and the wrong assert passes with no results line. After adding `verify = true`, still no results line until the source changes or `cargo clean -p existing`. The S9-2 *replay* screen is an *illustration* of that cached build.
16. **Argument order.** The documented rule (Verus-relevant cargo options before generic ones like `--release`) didn't bite in this setup (`--release -p app` also worked); the screen keeps the documented order. `-- --no-cheating` with the default `all` fails on `vstd` (`--is-vstd is not allowed with --no-cheating`); with `--fwd-verus-args-to roots`, all green.
17. **The lint.** With `#[cfg(verus_only)]` in the code and no `[lints.rust]` entry, plain `cargo build` warns `` unexpected `cfg` condition name: `verus_only` ``; with the entry, no warning.
18. **Singular.** `50_integer_ring.rs` with this build gives `please cargo build with `--features singular` to use `integer_ring` attribute`. The editor set-ups and Verusdoc were not run (**unchecked**); the slide shows their names and no commands.
19. **Message conventions.** No `note: verifying root module`; `error: aborting due to N previous error(s)` follows the results line and is not shown except in S7.2 (where there is no results line). External-body functions are never counted in the results (`51b`: `1 verified`, `main` alone).
20. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the Fibonacci strip and the hopping counter (S0-1); the map pins (S0-2);
    - the patrol dot and its sight-line (S2-1); the reading cursor and the empty invariant slot (S2-2); the door (S2-3);
    - the peeling label and the pan of labelled functions (S3-1); the form and its fork (S3-2); the torn corner (S3-3); the platform, the falling marker and the fan of statements (S3-4);
    - the harbour mouth, the pier-head light, the vessel and its courtesy flag (S4-1); the socket, the notch and the plugs `Triangle` and `Square` (S4-2);
    - the bumper and the memory strip (S5-1); the neighbouring memory cells and the burnt tab (S5-2); the divisor dial (S5-3);
    - the input chips (S6-1); the circuit, fuse and hazard casing (S6-2); the basins, the bell buoys, the winch, its sealed cover, pawl and helper drum (S6-3);
    - the radar sweep and the address tags (S7-1); the tray (S7-2); the fence, the tint, the lighthouse, the bearing line, the crane and the re-graded patch (S7-3); the flag tokens and the checkerboard (S7-4);
    - the net and the `None` ball (S8-1); the warranty and its footnotes (S8-2); the strata, the cracks and the pin (S8-3);
    - the sprouting tree and its leaf (S9-1); the replay screen (S9-2); the travelling token (S9-3); the train, the switch and the stations (S9-4);
    - the harbour, the buoy, the mooring rope and the crane (S10-1); the red thread (S10-2); the channel split (S10-3);
    - the pegboard, the editor window and the documentation page (S11-1); the trail (S12-1).

## Appendix B: Pronunciation (recorded; a record, not a to-do)

The narration files (`part8/narration/main/F01.txt` … `F34.txt`) were made from `frames.js` with the `SPOKEN` list in `part8/tools/gen-narr.mjs`; the voice said these forms. The `vo` text in this outline is the written form from `frames.js`; the word list in `deck/audio/FNN.js` has the spoken form (so a word quoted for timing is quoted as spoken, e.g. "V-S-T-D", "Z-three", "u-sixty-four").

| Written (screen) | Narration spelling (as recorded) |
|---|---|
| `verus!` | "the verus macro" |
| `vstd` | "V-S-T-D" |
| Z3 | "Z-three" |
| `u64`, `u32`, `usize` | "u-sixty-four", "u-thirty-two", "u-size" |
| `==>` | "implies" (not spoken in this video's text; listed in the kit) |
| `std::mem::swap` | "standard mem swap" (written "std mem swap" in `frames.js`) |
| `main.rs` | "main dot R-S" |
| `Cargo.toml` | "Cargo toml" |
| `.gitignore` | "git ignore" |
| `--fwd-verus-args-to` | "forward verus args to" |
| `io` module | "I-O module" |
| VS Code | "V-S Code" |
| verus-analyzer, verus-mode | "verus analyzer", "verus mode" |
| Verusdoc, rustdoc | "Verus doc", "rust doc" |
| `fib_impl`, `log_line`, `log_hello`, `wrapper_swap`, `abs_diff`, `get_x`, `at_least_three`, `read_input`, `ghost_fn`, `test_mod`, `last_digit` | "fib impl", "log line", "log hello", "wrapper swap", "abs diff", "get x", "at least three", "read input", "ghost fn", "test mod", "last digit" |
| `ExPoint` | "Ex Point" |
| `#[verifier::external_body]`, `#[verifier::external]` | "external body", "external" |
| `assume_specification`, `external_fn_specification` | "assume specification", "external fn specification" |
| `external_type_specification`, `external_trait_specification` | "external type specification", "external trait specification" |
| `-V check-api-safety` | "check API safety" |
| `--no-cheating` | "no-cheating" |
| `opens_invariants none`, `no_unwind` | "opens invariants none", "no unwind" |
| `#[verus::trusted]`, `#[verus::untrusted]` | "verus trusted", "untrusted" |
| `--verify-root`, `--no-verify` | "verify root", "no verify" |
| `cfg(verus_only)` | "verus only" |
| `integer_ring` | "integer ring" |
| Singular 4.3.2 | "Singular, version four point three point two" |
| `3u64.abs_diff(5)` | "three abs diff five" |
| `fib(10) = 89` | "eighty-nine" |

## Appendix C: Build plan for Remotion

The Remotion pipeline of *Sketches Are Cheap*, with the recorded audio instead of new TTS:
- **Project.** `products/verified-rust/part8/video/`, copied from `products/sketches-are-cheap/video/`: `package.json`, `src/kit.tsx`, `src/chrome.tsx`, `src/lib.tsx`, `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs` (not `tools/tts.mjs`, and `tools/stt.mjs` is optional since the audio was already checked). A new `src/motifs.tsx` for this video's pieces: the trust map with its per-section stages (recurring element 1), the contract card, the code card with mode gutter bars and the padlock, the terminal with the typed results line, the countdown ring.
- **Script.** `src/script.mjs` lists 34 scenes with ids **`F01`–`F34`** (the audio file names), each with its `vo` copied verbatim from `part8/storyboard/frames.js`, cue marks and `<gap 4>` kept.
- **Audio.** `public/audio/` filled by copying `part8/deck/audio/F01.mp3` … `F34.mp3` unchanged.
- **Timing, without TTS.** `src/timing.json` is built from the 34 `deck/audio/FNN.js` files: for each id, `{ real: true, model: 'eleven_v4', duration, cues, gaps, words }` taken directly from `window.NARR["FNN"]` (load each with `global.window = {}; require('./FNN.js')`). Do not re-derive cues from the text: the recorded `cues` are authoritative. A small `tools/timing-from-deck.mjs` replaces `tools/timing.mjs`. The scene length is `duration` plus the ~0.6 s gap; total ≈ 21:05.
- **Scenes.** `src/scenes/a.tsx`–`f.tsx` (S0–S2, S3–S4, S5–S6, S7, S8–S9, S10–S12). Each animation step reads its time from `timing.json` (`cue('s2')` or `word('fifty-five')`, the latter by index within the frame's `words` to avoid duplicates such as the two "zero"s of F14).
- **Heavy effects.** Seven, one each: `@remotion/effects/speckle` (S4-1), `film-burn` (S5-2), `radial-wipe` (S7-1), `checkerboard` (S7-4), `color-correction` (S7-3), `barrel-distortion` (S9-2), `chromatic-aberration` (S10-3), each applied through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>` around the part of the slide it changes, and only for its few seconds. **Their parameters are unchecked:** read each effect's `.d.ts` before building, and in particular check that `color-correction` can be confined to the untrusted patch and can shift orange to green (if it only grades globally, wrap only the patch in `<HtmlInCanvas>`), that `radial-wipe` can be run as a single sweep that reveals a second state, and that `checkerboard` can be confined to the terminal's output box.
- **Then:** stills (one per cue, plus each scene's end) → review against this outline and the audio → render to `out/where-the-proof-stops.mp4` → meta (chapters from the section starts, srt/vtt from the word lists) and a thumbnail → a viewer entry beside the existing Part 8 deck. Don't publish.

**Build deviations (recorded at the storyboard build, 2026-12-09).**
- *Scene files.* Scenes live in `src/scenes/s0.tsx`–`s12.tsx`, one file per section, not `a.tsx`–`f.tsx`. Timing keys are cues, recorded word times or frames through the shared `useS()`; local helpers (trust map stages, results line, terminal box, orange label, caption band) are in `src/motifs.tsx`. No shared kit file was changed.
- *Speckle (S4-1).* At its largest the effect only punches holes over about an eighth of the area, too little to read as anything on a dark card. It is used as grain over an opaque striped cover plate that slides over the hatches (fields hidden) for about 2.5 s; after that the plain cover stays. The meaning is unchanged.
- *Radial-wipe (S7-1).* Run as planned: the orange map is wiped clockwise from twelve o'clock over a red copy underneath, with a drawn radar arm on top. The grey-land labels turn red with the tiles; the S4 flag and S5 caller stay their colours (not on the rejected list).
- *Color-correction (S7-3).* Confined to the untrusted patch (wrapped alone). Temperature and tint can only cool the orange towards yellow-green, so for the last ~0.8 s of the regrade a plain green copy of the patch fades in over it.
- *Checkerboard (S7-4)* and *barrel-distortion (S9-2)* confined to the terminal output box; *film-burn (S5-2)* to the third tab; *chromatic-aberration (S10-3)* to the card band, all as planned.
- *vstd pan (S3-1).* The label names in the pan (`Vec::push`, `Vec::len`, `Vec::pop`, `Option::unwrap`, `Option::is_some`, `u64::checked_add`) were checked against the vendored vstd build 2026-10-04 (`std_specs`).
- *Small additions.* S7-4 ends with a short caption band (*No results line, no proof.*); S8-3 has no corner map (the map is the lid); made-up drawings carry an *illustration* or *for example* tag.

## Appendix D: Decisions

- **Title.** *Where the Proof Stops*, as recorded ("So, where does the proof stop?"). Kept.
- **Standalone on screen.** Dropped *Verified Rust · video 8 of 9* from the title card (S0.2) and the end card (S12.1). The corner map moved from the deck's top bar (beside the ring's corner) to the bottom-right, so no text sits top-right during a countdown.
- **Recorded lines that break the standalone rule.** One: F34 (S12.1), "Every attribute, flag and keyword here has a precise meaning. Knowing exactly what each one promises is the last piece." It reads as a pointer to a following video (the series' reference part) and to a series that ends. It stays, since the voice is fixed; on screen nothing echoes it (no tease text, no "next"), and the end card shows only the title. If a re-record is ever made, end on "…has a precise meaning." Other lines checked and kept: "This video is about that wall" (F02) is about this video; "That comes back from the other side of the wall" (F12) points to S5.3 of this video; "Four things to carry in" (F03) is a refresher, phrased without reference to another video.
- **Verdicts.** The old deck's red/green stamps and the *VERIFIED* style are replaced by the typed results line (recurring element 3), so no slide's animation is a stamp.
- **Heavy effects already seen in earlier videos.** `film-burn`, `barrel-distortion`, `checkerboard` and `speckle` appear in *Sketches Are Cheap*, and `film-burn` and `radial-wipe` in *A Frame for Every Call*. They are this video's allotment; here each carries a different meaning (a silent crash, a replayed build, an empty output, an opaque type, a radar audit, a module re-classed as checked, a split function).
- **Changed for cross-video uniqueness** (the nine Verus outlines were compared): S4-1's turnstile and visitor badge became a foreign vessel held at the harbour mouth and let in under a courtesy flag (`speckle` kept); S6-3's trapdoors and latches became boats leaving through a breakwater past bell buoys, and a winch with a sealed cover and a ratchet pawl; S7-3's snapping tether became a lighthouse bearing blocked by the fence, and a crane that moves the lighthouse in; `color-correction` moved from S10-1 (where it meant erasure, the same meaning as another part's grade) to S7-3, where it re-grades the untrusted patch from orange to green; S10-1 now shows erasure as a marker buoy hauled out of the water and a mooring rope left slack. All replacements come from one world, a harbour and the sea.
- **The error message cut-downs** follow the old outline: error line, caret or label line, `help:` line, results line; crate prefixes cut.
- **Code shown from the deck's reformatted files** (e.g. `fib_impl` with its `requires fib(n as nat) <= u64::MAX`), which were re-run when the deck was built; keep them, rather than reformatting again.
- **What stays off screen** (as in the old outline's cut list): `external_fn_specification`'s and the rarer attributes' details beyond one line; `#[verus::trusted(spec)]` and file-level `#![verus::trusted]` (not run); `#[verifier::external_trait_extension]`; the `#[verus_spec]`/`#[verus_verify]` syntax; `--no-vstd`; `external` on a trait impl; the public-struct-with-private-fields route; the `loop_isolation` `cfg_attr`; set-up commands for Verusdoc, Emacs and Singular; links.
- **Length.** Fixed by the recording: about 21:05.

## Appendix E: Coverage

| Frame | Slide | Old outline (Part 8) | Source pages |
|---|---|---|---|
| F01 | S0.1 Verified. And wrong. | §8.1 | pp. 339–340 (the bug is new) |
| F02 | S0.2 Where it took your word | §8.1 | pp. 339–340, 347–349 |
| F03 | S1.1 What to carry in | §8.2 | none (refresher) |
| F04 | S2.1 The trust map | §8.3 | p. 339 |
| F05 | S2.2 A contract with no proof behind it | §8.3 | pp. 339–340 |
| F06 | S2.3 external, and a door in the wall | §8.3 | pp. 340, 346, 348–349 |
| F07 | S3.1 A label on someone else's function | §8.4 | pp. 340–342 |
| F08 | S3.2 When there's no label | §8.4 | p. 342 |
| F09 | S3.3 Your turn: a slightly wrong label | §8.4 | p. 342 (check `06c`) |
| F10 | S3.4 Why false became provable | §8.4 | p. 342 (checks `06d`, `06e`) |
| F11 | S4.1 A visitor badge for a type | §8.5 | p. 342 |
| F12 | S4.2 A contract for an outside trait | §8.5 | p. 342 |
| F13 | S5.1 Two ways to keep memory safe | §8.6 | pp. 352–355 |
| F14 | S5.2 A caller from outside the wall | §8.6 | pp. 343, 354–355 |
| F15 | S5.3 Promises a stranger has to keep | §8.6 | p. 343 |
| F16 | S6.1 Move the precondition into the promise | §8.7 | pp. 343–344, 354 |
| F17 | S6.2 A fast path behind unsafe | §8.7 | pp. 343–344, 355 |
| F18 | S6.3 Drop runs everywhere | §8.7 | pp. 344, 355 |
| F19 | S7.1 The orange tiles, called to account | §8.8 | pp. 347–349 |
| F20 | S7.2 Your turn: which lines are rejected? | §8.8 | pp. 347–349 (check `21`) |
| F21 | S7.3 A fenced yard for the trusted code | §8.8 | pp. 349–351 |
| F22 | S7.4 The command line is trusted too | §8.8 | pp. 345–347, 351 |
| F23 | S8.1 Three promises, and the small print | §8.9 | pp. 345–346 |
| F24 | S8.2 What isn't promised | §8.9 | pp. 346–347 |
| F25 | S8.3 The bedrock | §8.9 | p. 347 |
| F26 | S9.1 A new project | §8.10 | pp. 358–360 |
| F27 | S9.2 Opting in an existing crate | §8.10 | pp. 360–361 |
| F28 | S9.3 Three subcommands | §8.10 | pp. 361–363 |
| F29 | S9.4 Arguments, and no-cheating as a habit | §8.10 | pp. 363–364 |
| F30 | S10.1 What erasure leaves behind | §8.11 | pp. 362, 367 |
| F31 | S10.2 Your turn: what does cargo build print? | §8.11 | pp. 367–368 (corrected, A.8) |
| F32 | S10.3 Two programs in one function | §8.11 | pp. 367–368 |
| F33 | S11.1 Tools around the edges | §8.12 | pp. 356–357, 365–366 |
| F34 | S12.1 Where the proof stops | §8.13 | none (recap) |

Page numbers within a section are the old outline's section ranges narrowed by topic; where the old outline gives only the section's range, confirm against `source/sec8.md` before quoting a page.

## Appendix F: Device ledger

One line per slide: the main device, and the heavy effect if any.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | Fibonacci tile strip; a counter `i` hops one tile too far | |
| S0-2 | error pins fly from the code to become the map's tiles | |
| S1-1 | four refresher tiles: two-way contract arrows, chips hollowing, a line sliding past a padlock, a dot hopping off the `u64` segment | |
| S2-1 | a patrol dot walks the inside of the wall; its sight-line stops at the wall | |
| S2-2 | a reading cursor descends the body only when the padlock is off | |
| S2-3 | a door cut into the wall (later callback) | |
| S3-1 | an orange label peels off a sheet and sticks onto `std::mem::swap`; camera pan over labelled functions | |
| S3-2 | the `help:` line unfolds into a form whose blank fills as spoken | |
| S3-3 | the label's corner tears away: the forgotten branch | |
| S3-4 | a marker falls off the end of the `u64` platform; a fan of implications | |
| S4-1 | a foreign vessel held at the harbour mouth, let in under a courtesy flag; its hatches grain over | `speckle` |
| S4-2 | trait as a socket; a contract notch; plugs with an orange "?" | |
| S5-1 | the bounds bumper moves from the memory's end to the call site | |
| S5-2 | a pointer pulls garbage out of the neighbouring memory; the third terminal burns out | `film-burn` |
| S5-3 | a divisor dial; the needle swings past a promised stop pin | |
| S6-1 | `count != 0` lifts out of `requires` and drops into `ensures` | |
| S6-2 | a circuit: fuse in series, hazard-striped `unsafe` casing, fuse removed | |
| S6-3 | boats leave through breakwater gaps past ringing bell buoys; a winch with a sealed cover and a ratchet pawl; a helper drum paying out | |
| S7-1 | one radar sweep turns the tiles red; address tags | `radial-wipe` |
| S7-2 | numbered gutter markers drop into a *rejected* tray | |
| S7-3 | fence posts; orange tint flows to children; a lighthouse bearing blocked by the fence, the lighthouse craned inside; the untrusted patch re-graded orange to green | `color-correction` |
| S7-4 | flag tokens pushed in and out of the command; an empty transparent output | `checkerboard` |
| S8-1 | the `ensures` as a net; a `None` ball falls through the hole | |
| S8-2 | warranty footnotes; a waiver slip over the error | |
| S8-3 | the map lifts like a lid (CSS 3D); strata, cracks, a pin | |
| S9-1 | a file tree sprouts from the command; a leaf grows and wilts | |
| S9-2 | handwritten ticks draw and un-draw; the cached output on a curved old screen | `barrel-distortion` |
| S9-3 | a token travels the dependency arrow, hopping over `digits` for `focus` | |
| S9-4 | the command as a train uncoupling at `--`; a railway switch | |
| S10-1 | a lilac marker buoy hauled out of the water; the `use` mooring rope left slack, then coiled and stowed | |
| S10-2 | a highlight bar walks the branches; a red thread from the output to the claim | |
| S10-3 | one card splits into two colour images; the wall draws through the function | `chromatic-aberration` |
| S11-1 | tools hang on a pegboard's outlines | |
| S12-1 | a dotted trail visits four stops on the finished map | |
