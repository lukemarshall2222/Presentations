# Plus One, Proved
### A first proof with Creusot: a new project, a contract read line by line, one command that proves it, and what to do when a proof fails
*An explainer for the start of the Creusot user guide, "Quick start" with its sub-page "Editor configuration" (`material/Creusot-guide.pdf`, pp. 1–4, the dev version of the guide printed 2026-12-05), with the ideas it leans on taken from the same guide's Tutorial (pp. 13–18), Basic concepts (pp. 30–31), Installation (pp. 5–11) and Command-line interface (pp. 79–83). Claims about commands were checked against the Creusot source at commit 4e12205 (2026-12-04): `cargo-creusot/src/new.rs`, `why3find_wrapper.rs`, `main.rs` and `guide/src/quickstart.md`, read and never run.*

A rendered video (Remotion, 1920×1080) of 22 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 22 files `F01.mp3` … `F22.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. The screen never says "the guide", "the documentation", "the quick start", "the tutorial", "this section", the thesis the source recommends, or any section name, and never gives a page number; page tags like *[p. 1]* are production notes only. There is no series line and no series wording on screen. The recorded voice says nothing that points outside the video (Appendix D).
- **No people beyond what the recorded voice already names**, and it names none. F12's "yours or a colleague's" is drawn as a second lab bench, never a figure. Anything drawn is an object, an instrument, a label or a diagram.
- **Forward references are dropped** on screen. The source's pointers (the Why3 IDE manual, the thesis, the troubleshooting patch) are not shown; nothing is promised beyond the video.
- **Code and messages are real.** The code on screen is the generated `src/lib.rs` exactly as `LIB_TEMPLATE` writes it (parameter `a`, not the `x` printed in the source), the commands are as the source and the command-line reference give them, and the editor settings are the source's JSON. Nothing was installed, built or proved: anything drawn that is not real output (terminal lines, the `cargo creusot version` printout, the goal labels, the Why3 IDE window, the editor's error) is labelled on screen (*sketch*, *illustration*, *for example*, *the goals, in outline*), as the old outline did (Appendix A).
- **The voiceover is fixed.** Same 22 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (26.40 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "fences" (35.52 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after each clip, no end holds).
- **Two pause beats** (S3.4 and S6.2), found by the `<gap 4>` in their recorded voiceover (F09 at 8.67 s, F16 at 3.08 s, each 4.0 s). Each has the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a test leaves out, which way a promise runs, what `@` turns a machine integer into, what a goal is and what it is handed, what the precondition buys the overflow goal, what is rebuilt and what is kept, what `-i` lets you look at. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S3-4 brings back S3-2's balance; S5-1 shows S1-1's still, small; S6-1 and S6-2 reopen S4-2's results sheet; S6-4 reopens S6-3's IDE window, small; S9-1 shows S6-3's eyepiece as an icon; S9-2 brings back S0-1's sample rack).
  - The metaphor world of this video is **a science lab bench**: inputs are samples in a rack, a contract is the label on a specimen, a goal is a thin section cut for an instrument, the provers are an analyser, proofs are a lab notebook, and the result is a results sheet. Plain diagram motion (code highlighting, a goal list, a terminal) needs no metaphor. Nothing is borrowed from the other worlds of this series or earlier ones (railways, libraries, hotels, museums, border posts; control towers, search parties, workshops, studios, theatres, weather, sport, optics, post, banks, gardens, harbours).
  - Nothing repeats earlier signature devices (`REMOTION_GUIDE.md` §11): no conveyor (the old deck's pipeline conveyor becomes a still and a microtome), no staircase, no lidded boxes, no claim tickets (the old goal tickets become rows of a results sheet), no *VERIFIED* stamp, no sonar sweep, no vessel that spills over its rim. Proved / unproved marks are small ✓ and ? on the results sheet and are the main idea of no more than one slide (S6-2, the pause answer).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - Mono rules: use ⇒ (never ⟹); write 1/2, never ½. The `≤` of the pause question is written `<=`, as Rust writes it.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `rings` (S0-1): a contract speaks about every input at once: rings spread from the contract label along the whole sample rack, reaching every slot together;
    - `wave` (S3-3): the contract attributes in an ordinary `cargo build` shimmer in heat haze over a hot plate and evaporate, leaving plain Rust;
    - `fractal-noise` (`fractalNoise`, S5-1): a stale sample: Coma that is out of date with the Rust clouds over while `--only=prove` works on it;
    - `iris-wipe` (`irisWipe`, S6-3): `-i` as a microscope eyepiece, its iris opening onto the stuck goal;
    - `light-leak` (`lightLeak`, S7-1): the older workflow as an old photograph, a warm light leak across the print;
    - `starburst` (S9-2): the last line, *Plus One, Proved*, with rays fanning out behind it once.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins and pans). Parameters of the heavy effects are not yet checked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 10:39.7 of recorded speech (639.7 s over 22 frames), about **10:54** with ~0.65 s per scene for tails and gaps. 10 sections, 22 slides. |
| **Assumed audience** | A Rust programmer who writes unit tests and has heard of formal verification, but has never used a verifier. No logic background: contracts are read aloud as sentences. |
| **Thesis** | Creusot lets you write what a Rust function should do as a contract, two attributes above the function. One command, `cargo creusot`, compiles the crate to Coma, turns it into verification conditions (goals) and hands them to automatic provers. If it succeeds, the contract holds for every input the precondition allows, not just the ones you tested. If it fails, each goal is proved or not on its own, and `-i` opens the exact goal that didn't go through. |
| **One-line answer** | `cargo creusot new`, read the `requires` and `ensures`, run `cargo creusot`, and add `-i` when something fails. |

**Terminology (all already in the recorded voiceover):**
- **Contract:** `#[requires(…)]`, the **precondition** (what every caller must promise), and `#[ensures(…)]`, the **postcondition** (what the function promises back). **`result`** is the value the function returns.
- **`@`, the view operator:** turns a Rust value into its mathematical meaning. For an `i64`, `a@` is an **`Int`**, an ordinary whole number with no ceiling. Contracts do their arithmetic on `Int`.
- **Machine integer, overflow:** an `i64` is 64 bits with a ceiling, `i64::MAX` = 9,223,372,036,854,775,807 ("about nine quintillion"); adding one at the top overflows (a panic in a debug build, a wrap-around in release).
- **Coma:** the language Creusot compiles Rust into, designed for verification, from the **Why3** platform. **Verification conditions (goals):** small logical statements, each saying one thing in the code is right. **Why3find:** the tool that hands goals to the **provers** (Alt-Ergo, Z3, CVC5 named; CVC4 and Colibri2 on one dim line). **`proof.json`:** the proofs found.
- **`cargo creusot new | init | version`**, **`--only=coma`**, **`--only=prove`**, **`-i`**, **`--ide-always`**, **`--replay`**, **`cargo creusot why3 ide`**; **Why3 IDE** (goal tree, task, messages); **rust-analyzer**.
- Not used in this video: snapshots and `old`, ghost code, `trusted`, logic functions.

### Notation on screen
- **Code is real, short, in JetBrains Mono with ligatures off,** so `<`, `==` and `#[…]` look as typed. The one code panel is the generated `src/lib.rs` (seven lines), shown whole.
- **Creusot is said "Creu-zoh"** (Appendix B); on screen it is always written Creusot, and commands keep their code form (`cargo creusot`).
- **Goal labels** are `[integer overflow]` and `[add_one ensures]`, always with the tag *the goals, in outline* (the source never lists `add_one`'s goals; Appendix A.6).
- **Large numbers** with commas in captions (9,223,372,036,854,775,807), in code as `i64::MAX`.
- **Mono rules:** ⇒ never ⟹; 1/2 never ½; `<=` for "less than or equal".
- **Never more than ~4 lines of prose** beside a panel. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground #16181d, warm paper-white text #ebe7e0, dim #8b919c, rules #2c313b (as in the old deck); Figtree for words, JetBrains Mono for code.
- **Roles have colours, everywhere,** with a thin bar in each code line's gutter:
  - **Rust code** (ordinary, compiled and run: the body, the signature, the `use` line): blue #6aa9ff;
  - **specification and contracts** (`requires`, `ensures`, `result`, the contract label): lilac #b39dff;
  - **the logic side** (`@`, `Int`, the number line, goals): teal #5ec4b6;
  - **provers and tools** (Why3, Why3find, the analyser, the compiler): slate #9aa3b5;
  - **proved:** green #5fd99a with ✓; **unproved or failed:** red #ff6b6b with ? (an open goal) or ✗ (a failed run);
  - **caution** (stale Coma, rustup only): orange #e08a5b, the colour the series keeps for `trusted`, which this video never needs;
  - **gold** #ffbf5e for highlights and for the precondition's fence on the sample rack.
- **The bench is calm.** Instruments and cards sit on a dark bench line along the lower third; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The sample rack.** The inputs of `add_one` as a long test-tube rack running off to the right, one slot per value, the last slot `i64::MAX`. A test is one labelled vial; a contract reaches every slot; the precondition is a gold fence in front of the last slot. First drawn in S0-1; returns in S9-2 (and as a small picture in S3-1).
2. **The code card with its contract label.** The generated `src/lib.rs`, its two attribute lines drawn as a lilac label stuck on the function. Born in S2-1 (as the specimen in the tray), shown whole from S3-1; appears in S3-2, S3-3, S3-4, S4-2, S6-1, S6-2, S6-3 and S8-1 (as the editor's file).
3. **The analyser.** A slate bench instrument that takes goals in on a tray and reads them with prover cartridges; two lamps on its front, *compile* and *prove*. First built in S1-1; appears in S4-1, S5-1, S5-2 and S6-4.
4. **The results sheet.** A lab results sheet with one row per goal, `[integer overflow]` and `[add_one ensures]`, and a result cell each. First filled in S4-2; appears in S6-1, S6-2 and S6-3.
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the two pause beats only.

### Running examples
- **`add_one`**, as `cargo creusot new` writes it (`LIB_TEMPLATE`, commit 4e12205), throughout:
  ```rust
  use creusot_std::prelude::*;

  #[requires(a@ < i64::MAX@)]
  #[ensures(result@ == a@ + 1)]
  pub fn add_one(a: i64) -> i64 {
      a + 1
  }
  ```
- **The broken promise** (S6): the `ensures` changed to `result@ == a@ + 2`, the body unchanged.

### Pause beats (4 s countdown ring each)
1. **S3.4, why less-than?** `#[requires(a@ < i64::MAX@)]`. *The precondition says `a` is strictly less than the maximum. Why less than, and not less than or equal?* *(Because when `a` equals the maximum, `a + 1` doesn't fit in an `i64`. It would overflow: a panic in a debug build, a wrap-around in release. Strictly less than keeps `a + 1` in range, and that's exactly what the proof will need.)*
2. **S6.2, which goal still proves?** The `ensures` now says `result@ == a@ + 2`; the body still returns `a + 1`. *Which of the two goals still goes through?* *(The overflow goal, `[integer overflow]`. The body still computes `a + 1` and the precondition still says `a` is below the maximum, so the addition still fits. Only the promise about the result is wrong, so only the ensures goal fails.)*

---

## S0. Cold open (~0.9 min) *[context: Tutorial, pp. 13–18]*

**S0.1: A test checks the inputs you thought of**
- A unit test calls `add_one(2)` and checks the answer is 3. It passes, but it only says something about the input 2. Zero, −7, a million, and the largest number an `i64` can hold are untouched.
- A contract says what the function does for every input at once: for every `a` below the maximum, the result is `a` plus one.
- If a tool can prove that, every allowed input is covered, including the ones nobody would test. The edge case is fenced off on purpose. That tool, for Rust, is **Creusot**.

*Voiceover (recorded, F01, 40.3 s; cues s1 17.84 · s2 26.40):*
> Here's a unit test. It calls add one with two, and checks that the answer is three. It passes. But it only tells you about the input two. What about zero, or minus seven, or a million? And what about the very largest number an i-sixty-four can hold? {s1} A contract says what the function does for every input at once. For every a below the maximum, the result is a plus one. {s2} If a tool can prove that, every allowed input is covered, including the ones you'd never think to test. The edge case isn't forgotten either: the contract fences it off on purpose. That tool, for Rust, is Creu-zoh.

*Animation, slide S0-1 · A test checks the inputs you thought of*
- The sample rack (recurring element 1) stands empty along the bench, its slots running off the right edge. On "test." (0.72 s) a test card types in at top left, `assert_eq!(add_one(2), 3);` (*for example*). On "two," (3.36 s) one vial labelled `2` drops into its slot; on "three." (5.12 s) a result tag `3` hangs from it, and on "passes." (6.16 s) the tag turns green with a ✓.
- On "only" (7.52 s) everything but that one vial dims. Grey vials with no result tag stand up in other slots, one each on "zero," (10.56 s) `0`, "minus" (11.52 s) `−7` and "million?" (12.64 s) `1,000,000`. On "largest" (14.80 s) the camera pans fast along the rack to its last slot, `i64::MAX`, outlined red; on "hold?" (16.80 s) its tag reads 9,223,372,036,854,775,807.
- **`rings`, the video's only one.** s1 (17.84 s): the camera pulls back to the whole rack, and on "contract" (18.16 s) a lilac contract label settles above its middle: `#[requires(a@ < i64::MAX@)]` / `#[ensures(result@ == a@ + 1)]`. On "every" (20.08 s) concentric lilac rings spread from the label along the rack in both directions, reaching every slot, filled or empty, at the same moment; they fade by "once." (21.04 s). On "below" (22.88 s) the `requires` line lights gold; on "result" (24.40 s) the `ensures` line lights lilac.
- s2 (26.40 s): on "prove" (27.20 s) the label's border turns dashed, *if proved*; on "covered," (29.36 s) every slot except the last fills at once with a faint vial and a small dashed green tick; on "never" (31.04 s) the empty-looking stretches between `0`, `−7` and `1,000,000` brighten once. On "edge" (32.84 s) the camera pans to the last slot; on "fences" (35.52 s) a gold fence drops in front of it, tagged `requires`. On "Creu-zoh." (39.52 s) the word **Creusot** sets above the bench.

**S0.2: Title: Plus One, Proved**
- Title: **Plus One, Proved**, subtitle *A first proof with Creusot*. No series line.
- The plan, four steps: a new project; read its contract line by line; run the one command that proves it; break it on purpose, and inspect the failure.

*Voiceover (recorded, F02, 15.8 s; cues s1 4.72):*
> In this video we'll take one tiny function all the way to a proof. {s1} We'll make a new project, read its contract line by line, run the one command that proves it, and then break it on purpose, to see what a failing proof looks like and how to inspect it.

*Animation, slide S0-2 · Title: Plus One, Proved*
- **The device: a lab protocol on a clipboard.** On "tiny" (1.84 s) a small `add_one` code card is clipped to the top of a clipboard; on "proof." (3.96 s) the title **Plus One, Proved** and its subtitle set above it.
- s1 (4.72 s): the clipboard's protocol writes itself one numbered step at a time, in handwriting-weight Figtree: on "new" (5.20 s) *1 · a new project*; on "contract" (6.84 s) *2 · read the contract*, its words underlined left to right from "line" (7.20 s); on "command" (9.12 s) *3 · one command*; on "break" (10.88 s) *4 · break it on purpose*.
- On "failing" (13.15 s) step 4's checkbox outlines red; on "inspect" (14.88 s) a sub-line writes under it, *and look inside*. Nothing else moves.

---

## S1. What Creusot does (~1.0 min) *[pp. 1–2; Installation, pp. 5–11]*

**S1.1: Rust in, goals out**
- `cargo creusot` compiles the Rust crate with Creusot's own compiler (`creusot-rustc`) into **Coma**, a language designed for verification, from the **Why3** platform.
- Why3 turns the Coma code into **verification conditions**: small logical goals, each saying that one thing in the code is right.
- **Why3find** hands the goals to automatic provers (Alt-Ergo, Z3, CVC5, and others: CVC4, Colibri2), which try to prove them.
- None of these is run by hand: one command does it all, `cargo creusot`.

*Voiceover (recorded, F03, 38.1 s; cues s1 12.48 · s2 21.52 · s3 31.84):*
> First, what Creu-zoh actually does. It compiles your Rust crate with its own compiler into Coma, a language designed for verification, from a platform called Why3. {s1} Why3 turns the Coma code into verification conditions: small logical goals, each saying that one thing in your code is right. {s2} A tool called Why3find hands those goals to automatic provers, Alt-Ergo, Z3, CVC5 and others, which try to prove them. {s3} You don't run any of these by hand. One command does the whole thing: cargo creu-zoh.

*Animation, slide S1-1 · Rust in, goals out*
- **The device: a still, a microtome and the analyser, left to right along the bench.** On "Rust" (4.16 s) a blue flask labelled *your crate* stands at the left; on "compiler" (5.52 s) it is fitted to a slate still labelled `creusot-rustc`, and its contents rise into the column; on "Coma," (6.64 s) a slate block condenses into the receiving mould, labelled `Coma`; on "Why3." (11.04 s) the mould's tag gains a second line, *Why3 platform*.
- s1 (12.48 s): the Coma block is clamped into a slate microtome labelled *Why3*. On "verification" (14.64 s) the blade makes its first pass; on "small" (16.56 s) thin teal sections peel off one by one and lay themselves on glass slides; on "one" (19.20 s) one slide is pushed up close with its label, *one thing in your code is right* (*illustration*, no formula), and on "right." (20.56 s) it drops back into the row.
- s2 (21.52 s): on "Why3find" (22.32 s) the slides are loaded onto the tray of the analyser (recurring element 3), the tray labelled *Why3find*; on "hands" (23.60 s) the tray slides in. Prover cartridges click into its top, one each on "Alt-Ergo," (26.24 s), "Z3," (27.36 s) and "CVC5" (28.32 s), each named; on "others," (29.68 s) a dim line under them, *also CVC4, Colibri2*. On "prove" (30.80 s) the slides' edges turn green one after another as the readout scans them.
- s3 (31.84 s): on "hand." (33.44 s) still, microtome and analyser dim to outlines; on "One" (34.36 s) a single bench switch rises in front of them, a thin wire to each; on "cargo" (36.72 s) its label types: `cargo creusot`.

**S1.2: Getting the tools**
- Three ways to install: the `INSTALL` script in the Creusot repository sets up everything, provers included; with Nix, a shell with Creusot in it and no checkout at all; or each piece by hand.
- Whichever you choose, `cargo creusot version` reports the Creusot version, the nightly Rust toolchain it uses, and the versions of its tools.

*Voiceover (recorded, F04, 24.5 s; cues s1 15.12):*
> To install it, there are three routes. A script in the Creu-zoh repository sets up everything, including the provers. If you use Nix, you can get a shell with Creu-zoh in it, with no checkout at all. Or you can install each piece by hand. {s1} Whichever you choose, cargo creu-zoh version tells you what you've got: the Creu-zoh version, the nightly Rust toolchain it uses, and the versions of its tools.

*Animation, slide S1-2 · Getting the tools*
- **The device: three ways to stock the bench, then the stock label.** On "three" (1.48 s) three empty delivery spots are marked out on the bench.
- Spot 1, on "script" (2.88 s): a complete kit case, *`INSTALL` script*, opens; on "everything," (4.96 s) its foam cut-outs fill with every piece at once, and on "provers." (6.32 s) the small prover cartridges are the last to drop in. Spot 2, on "Nix," (8.08 s): a sealed sterile pouch, *Nix*; on "shell" (9.36 s) a slate *shell* outline forms around its contents, and on "checkout" (11.12 s) a repository icon beside it is struck out, *no checkout*. Spot 3, on "hand." (14.24 s): single bottles set down one at a time, *by hand*.
- s1 (15.12 s): the three spots slide together. On "version" (17.28 s) `$ cargo creusot version` types, and a stock label prints below it line by line (*sketch*): on "Creu-zoh" (19.44 s) *Creusot version*, on "nightly" (20.72 s) *nightly toolchain*, on "tools." (23.76 s) *tool versions*.

---

## S2. A new project (~0.6 min) *[p. 1]*

**S2.1: cargo creusot new**
- `cargo creusot new project-name` makes a directory with that name, holding an ordinary Rust library set up for Creusot:
  - `Cargo.toml`, depending on `creusot-std`, the library that provides contracts;
  - `why3find.json`, the provers' settings, best left alone;
  - a `.gitignore`;
  - `src/lib.rs`, already holding an example function with a contract.
- Flags for a main file, a test suite or a no-std crate: `--main`, `--tests`, `--no-std`.

*Voiceover (recorded, F05, 34.5 s; cues s1 4.80 · s2 28.88):*
> Now a project. Run cargo creu-zoh new, with a name. {s1} You get a directory with that name, holding an ordinary Rust library, set up for Creu-zoh. Cargo dot toml depends on creu-zoh std, the library that provides contracts. why3find dot json holds settings for the provers: it's best left alone. There's a git ignore file. And source lib dot rs already contains an example function, with a contract. {s2} If you want a main file, a test suite, or a no std crate, there are flags for those too.

*Animation, slide S2-1 · cargo creusot new*
- On "cargo" (2.00 s) a terminal line types `$ cargo creusot new project-name`, and on "name." (3.84 s) `project-name` lights.
- **The device: a specimen tray unpacked compartment by compartment.** s1 (4.80 s): on "directory" (5.40 s) a shallow tray slides out from under the terminal with a tag on its lip, `project-name/`; on "ordinary" (7.12 s) four empty compartments outline themselves in it. Each fills as it is named: on "Cargo" (10.48 s) `Cargo.toml`, with a small sub-tag `creusot-std` on "std," (12.96 s); on "why3find" (16.48 s) `why3find.json`, and on "alone." (21.32 s) a paper seal is pressed across it, *prover settings: leave sealed*; on "git" (22.24 s) `.gitignore`.
- On "source" (23.92 s) the last compartment fills with `src/lib.rs`; on "example" (26.40 s) a small glass specimen stands in it with `fn add_one` etched on it, and on "contract." (27.84 s) a lilac label is stuck to the specimen (recurring element 2, first seen).
- s2 (28.88 s): three add-on chips clip to the tray's outer edge, not inside it, one each on "main" (29.36 s) `--main`, "test" (30.32 s) `--tests` and "no" (31.44 s) `--no-std`; on "flags" (33.28 s) a dim caption, *optional*.

---

## S3. The contract (~2.1 min) *[p. 1; Tutorial, pp. 13–15; Basic concepts, pp. 30–31]*

**S3.1: The example**
- The generated file (running example above).
- `use creusot_std::prelude::*;` brings in the contract attributes; without it they won't compile.
- The contract is two attributes on the function. `requires` is the precondition: what every caller must promise before calling. `ensures` is the postcondition: what the function promises back; in it, `result` is the value the function returns.
- The function itself is completely ordinary Rust: it returns `a + 1`.

*Voiceover (recorded, F06, 31.5 s; cues s1 1.60 · s2 8.80 · s3 17.36 · s4 25.44):*
> Here's the file you get. {s1} The first line imports Creu-zoh's prelude, which brings in the contract attributes. Without it, they won't compile. {s2} Then the contract, as two attributes on the function. Requires is the precondition: what every caller must promise before calling. {s3} Ensures is the postcondition: what the function promises back. In it, result means the value the function returns. {s4} And below that, the function itself, which is completely ordinary Rust: it returns a plus one.

*Animation, slide S3-1 · The example*
- On "file" (0.48 s) the specimen from S2-1 is lifted out of its tray and opens into the full code card (recurring element 2), seven lines, blue and lilac gutters. s1 (1.60 s): on "imports" (2.40 s) the `use` line lights blue; on "Without" (6.72 s) it lifts out of the card, ghosted, and the two attribute lines turn grey with a red underline, *won't compile*; on "compile." (7.68 s) the line drops back and the underline clears.
- **The device: promises drawn as arrows with a direction.** s2 (8.80 s): on "two" (10.16 s) the two attribute lines light lilac as one label; a grey chip, *caller*, stands to the card's left. On "Requires" (12.24 s) the `requires` line lifts slightly; on "promise" (15.52 s) a gold arrow runs from the caller chip *into* the function, tagged *caller promises*.
- s3 (17.36 s): the `ensures` line lifts; on "promises" (20.32 s) a lilac arrow runs the other way, from the function *out* to the caller, tagged *function promises back*. On "result" (22.32 s) `result` glows in the `ensures` line; on "returns." (24.32 s) a thin lead runs from it to `-> i64` in the signature.
- s4 (25.44 s): the arrows fade. On "function" (26.56 s) the body lines brighten blue; on "ordinary" (28.56 s) a dim caption, *ordinary Rust*; on "plus" (30.64 s) `a + 1` is underlined.

**S3.2: The view operator**
- `i64` is a machine integer: 64 bits, with a ceiling at about nine quintillion (`i64::MAX` = 9,223,372,036,854,775,807).
- `@` is Creusot's **view operator**: it turns a Rust value into its mathematical meaning. For an `i64`, `a@` is an `Int`, an ordinary whole number with no ceiling.
- On the number line `x < x + 1` always holds; for machine integers it doesn't, because at the top adding one overflows. So contracts do their arithmetic on the number line, and both sides of the `ensures` are viewed with `@`.

*Voiceover (recorded, F07, 39.8 s; cues s1 9.36 · s2 22.08 · s3 31.60):*
> Notice the little at signs. An i-sixty-four is a machine integer: sixty-four bits, with a ceiling at about nine quintillion. {s1} The at sign is Creu-zoh's view operator. It turns a Rust value into its mathematical meaning. For an i-sixty-four, a at is an Int: an ordinary whole number, with no ceiling at all. {s2} On the number line, x is always less than x plus one. For machine integers that isn't true, because at the top, adding one overflows. {s3} So contracts do their arithmetic on the number line, where it behaves the way you'd expect, and that's why both sides of the ensures are viewed with at.

*Animation, slide S3-2 · The view operator*
- The code card sits small at top left. On "at" (0.96 s) its four `@` signs light teal, one after another. **The device: a lab balance with a printed maximum, and a lab notebook.** On "machine" (3.84 s) a slate lab balance sets down on the bench; on "sixty-four" (5.28 s) its display shows a row of 64 bit cells, all lit by "bits," (5.92 s). On "ceiling" (6.80 s) the plate under the display reads *Max 9,223,372,036,854,775,807*; on "quintillion." (8.00 s) a small caption, *about 9.2 quintillion*.
- s1 (9.36 s): on "view" (11.08 s) the `@` in `a@` pulses. On "turns" (12.48 s) the balance's reading lifts off the display and is copied into an open lab notebook beside it, written in teal; on "Int:" (18.40 s) the entry is tagged `Int`; on "ceiling" (20.88 s) a teal number line is ruled across the notebook's spread and runs off both page edges, with no end mark.
- s2 (22.08 s): on "x" (23.20 s) a point `x` is marked on the notebook's line; on "plus" (25.04 s) `x + 1` one step to its right, and `x < x + 1` writes with a teal ✓. On "machine" (26.44 s) the balance brightens; on "top," (29.04 s) its display stands at the Max reading; on "adding" (29.52 s) one more grain falls on the pan, and on "overflows." (30.24 s) the display flashes red, *overflow* (*illustration*).
- s3 (31.60 s): the balance dims. On "arithmetic" (32.64 s) the `+ 1` in the `ensures` line is ringed teal and a lead runs from it to the notebook; on "both" (37.16 s) `result@` and `a@ + 1` are underlined, one each side of `==`; on "viewed" (38.80 s) their `@` signs pulse once together.

**S3.3: Reading the contract**
- Put together, the contract is one sentence: *for every `a` that's below the maximum `i64`, `add_one` returns a value which, as a number, is `a` plus one.* A claim about every possible input at once.
- It costs nothing at run time: in an ordinary `cargo build` or `cargo test` the attributes disappear. They only exist when Creusot compiles the crate.

*Voiceover (recorded, F08, 27.0 s; cues s1 3.60 · s2 15.44):*
> Put together, the contract reads as one sentence. {s1} For every a that's below the maximum i-sixty-four, add one returns a value which, as a number, is a plus one. That's a claim about every possible input at once. {s2} And it costs nothing at run time. When you build normally, with cargo build or cargo test, the attributes simply disappear. They only exist when Creu-zoh compiles the crate.

*Animation, slide S3-3 · Reading the contract*
- **The device: a specimen label transcribed onto a record card, phrase by phrase.** The code card sits on the left, a blank record card on the right; on "sentence." (2.48 s) the record card's ruled line appears. s1 (3.60 s): each phrase writes onto the card as a thin lead line runs to it from the token it comes from: on "every" (3.84 s) *for every `a`* from `a: i64`; on "below" (4.96 s) *below the maximum `i64`* from `a@ < i64::MAX@`; on "returns" (8.00 s) *`add_one` returns a value* from `result`; on "number," (9.76 s) *which, as a number,* from the `@` of `result@`; on "plus" (10.72 s) *is `a` plus one* from `a@ + 1`.
- On "claim" (12.40 s) the leads fade and the finished sentence stands alone on the card; on "every" (13.12 s) its first two words brighten.
- **`wave`, the video's only one.** s2 (15.44 s): the code card is set on a hot plate labelled `cargo build` / `cargo test`; on "costs" (15.68 s) a run-time meter beside it reads *0*. On "build" (19.84 s) the plate's coil glows; on "disappear." (22.80 s) the two attribute lines shimmer in a heat haze for about 1.5 s and evaporate, leaving the `use` line and the plain function.
- On "Creu-zoh" (25.04 s) the card slides to a second spot on the bench, labelled `cargo creusot`, and on "compiles" (25.68 s) the two attribute lines condense back into place, lilac.

**S3.4: Pause: why less-than?**
- The precondition says `a` is *strictly* less than the maximum: `#[requires(a@ < i64::MAX@)]`. Why `<`, and not `<=`?
- *(4 s countdown ring.)*
- Answer: when `a` equals the maximum, `a + 1` doesn't fit in an `i64`. It would overflow: a panic in a debug build, a wrap-around in release. Strictly less than keeps `a + 1` in range, and that is exactly what the proof will need.

*Voiceover (recorded, F09, 29.6 s; cues s1 12.67; pause 8.67–12.67 s):*
> A quick question. The precondition says a is strictly less than the maximum. Why less than, and not less than or equal? `<gap 4>` {s1} Because when a equals the maximum, a plus one doesn't fit in an i-sixty-four. It would overflow: a panic in a debug build, a wrap-around in release. Strictly less than keeps a plus one in range, and that's exactly what the proof will need.

*Animation, slide S3-4 · Pause: why less-than?* (callback: S3-2's balance)
- On "question." (0.48 s) a question card sets in the centre; on "precondition" (1.60 s) `#[requires(a@ < i64::MAX@)]` types onto it; on "strictly" (3.52 s) the `<` lights gold. On "Why" (5.84 s) the question writes under it, *why `<` and not `<=`?*, and on "equal?" (8.20 s) a ghosted second line, `a@ <= i64::MAX@`, sets beneath the first.
- **The pause, 8.67–12.67 s:** the countdown ring (recurring element 5) empties in the top-right corner; nothing else moves.
- s1 (12.67 s): the ring is gone, and the balance of S3-2 returns (callback), with one new part: a two-position selector on its side, *debug · release*. On "equals" (13.71 s) its display is set to the Max reading; on "plus" (15.47 s) one more grain drops, and on "fit" (16.59 s) the display has no room for it. **The device: one overflow, two builds.** On "panic" (20.31 s) with the selector on *debug*, lit on "debug" (20.83 s), a red lamp on the balance flashes, *panic*; on "wrap-around" (22.15 s) the selector turns to *release* (23.31 s) and the display rolls over to −9,223,372,036,854,775,808 (*illustration*).
- On "Strictly" (23.87 s) a gold fence drops in front of the Max reading on the plate; the display steps back one and the grain drops again: on "keeps" (25.07 s) it lands exactly on Max, and on "range," (26.43 s) the display turns green. On "proof" (28.43 s) a faint lead runs from the fence to a small blank tag, *needed by the proof*.

---

## S4. Compile and prove (~1.3 min) *[pp. 1–2; Tutorial, pp. 15–18]*

**S4.1: Compile, then prove**
- In the project directory, run `cargo creusot`. First it compiles the crate to Coma; then it runs the provers on every goal.
- If that succeeds, every function in the package meets its contract: for every argument that satisfies the precondition, the result satisfies the postcondition. Not for the inputs you tried: for all of them.

*Voiceover (recorded, F10, 23.2 s; cues s1 4.00 · s2 6.72 · s3 9.64):*
> In the project directory, run cargo creu-zoh. {s1} First it compiles the crate to Coma. {s2} Then it runs the provers on every goal. {s3} If that succeeds, you know that every function in the package meets its contract: for every argument that satisfies the precondition, the result satisfies the postcondition. Not for the inputs you tried. For all of them.

*Animation, slide S4-1 · Compile, then prove*
- **The device: the analyser's two run lamps.** The analyser (recurring element 3) stands centre, its two front lamps dark: *compile → Coma* and *prove*. On "directory," (0.72 s) a terminal tab beneath it reads `project-name/`; on "cargo" (2.08 s) `$ cargo creusot` types.
- s1 (4.00 s): on "compiles" (4.56 s) the first lamp lights slate and a thin bar under it fills; on "Coma." (5.76 s) the lamp turns green. s2 (6.72 s): on "provers" (7.68 s) the second lamp lights and its bar fills; on "goal." (8.72 s) it turns green.
- s3 (9.64 s): on "succeeds," (9.96 s) the terminal prints a green ✓ line (*sketch*). On "contract:" (13.64 s) a two-line guarantee writes under the analyser: on "argument" (15.04 s) *for every argument that satisfies the `requires`*, and on "postcondition." (18.96 s) *the result satisfies the `ensures`*.
- On "Not" (20.24 s) a short handwritten list sets beside it, *inputs you tried: 2, 0, −7*; on "tried." (21.20 s) a line strikes through it, and on "all" (22.32 s) *all of them* is written above the struck list.

**S4.2: Two goals**
- For `add_one` there are two things to prove (*the goals, in outline*):
  - `[integer overflow]`: `a + 1` doesn't overflow. Machine arithmetic can overflow, so every addition becomes a goal. This is where the precondition earns its keep: because `a` is less than the maximum, `a + 1` fits.
  - `[add_one ensures]`: the returned value, viewed as a number, is `a` plus one.
- Both go through, and the function is verified.

*Voiceover (recorded, F11, 29.5 s; cues s1 4.80 · s2 20.40):*
> What does it actually have to prove, for add one? Two things. {s1} First, that a plus one doesn't overflow. Machine arithmetic in Rust can overflow, so every addition becomes a goal. This is where the precondition earns its keep: because a is less than the maximum, a plus one fits. {s2} Second, the ensures: that the returned value, viewed as a number, is a plus one. Both go through, and the function is verified.

*Animation, slide S4-2 · Two goals*
- The code card on the left. On "Two" (3.60 s) the results sheet (recurring element 4) slides in on the right, two empty rows and a result column, headed *add_one* and tagged *the goals, in outline*.
- s1 (4.80 s): row 1 writes, `[integer overflow]`; on "plus" (5.84 s) `a + 1` in the body is ringed and a lead runs from it to the row. On "addition" (11.52 s) a dim caption, *every `+` on machine integers is a goal*.
- **The device: the precondition added to the assay like a reagent.** On "precondition" (14.12 s) the `requires` line lifts off the card as a small gold dropper bottle labelled `a@ < i64::MAX@`; on "earns" (14.80 s) it tips over row 1 and one gold drop falls into the row's result cell; on "less" (16.96 s) the drop spreads; on "fits." (19.28 s) the cell turns green with a ✓.
- s2 (20.40 s): on "ensures:" (21.68 s) row 2 writes, `[add_one ensures]`, with a lead from the `ensures` line; on "returned" (23.28 s) `result@` lights and on "plus" (25.60 s) `a@ + 1`. On "Both" (26.80 s) row 2's cell turns green; on "verified." (28.72 s) the sheet's signature line fills, *add_one: verified*.

**S4.3: Where the files go**
- The output lands under `verif/`: one Coma file per function, named after the crate and the function, e.g. `verif/project_name_rlib/project_name/add_one.coma`. Next to it, `add_one/proof.json` records the proofs that were found.
- The `.gitignore` that `new` wrote leaves out `*.coma` (rebuilt from your Rust on every run) but not `proof.json`: the proofs travel with your code, so the next run can start from them.

*Voiceover (recorded, F12, 27.4 s; cues s1 12.56 · s2 19.20):*
> The output lands in a folder called verif. Each function gets its own Coma file, named after the crate and the function. Next to it is a proof dot json file, recording the proofs that were found. {s1} The git ignore file that new created leaves out the Coma files, because they're rebuilt from your Rust on every run. {s2} But it doesn't leave out proof dot json. The proofs travel with your code, so the next run, yours or a colleague's, can start from them.

*Animation, slide S4-3 · Where the files go*
- **The device: disposables and the archived notebook.** On "verif." (2.00 s) a sample cabinet labelled `verif/` opens on the bench. On "Coma" (4.48 s) a disposable culture plate, `add_one.coma`, is placed on its shelf; on "named" (5.44 s) its path label writes, `verif/project_name_rlib/project_name/add_one.coma`, the crate part lighting on "crate" (6.16 s) and the function part on "function." (6.80 s). On "proof" (8.88 s) a bound lab notebook, `add_one/proof.json`, is set beside the plate; on "found." (11.80 s) a few tick lines appear on its open page.
- s1 (12.56 s): on "git" (12.72 s) the `.gitignore` unrolls as a disposal list pinned to the cabinet: `target`, `_creusot_erasure`, `*.coma`, `.why3find`, `.cargo`. On "Coma" (15.44 s) `*.coma` lights and the plate drops into a disposal bin labelled *not committed*; on "rebuilt" (16.92 s) a fresh plate appears on the shelf in its place, and on "run." (18.40 s) a caption, *rebuilt every run*.
- s2 (19.20 s): on "proof" (20.32 s) a finger of light runs down the disposal list and finds no line for the notebook. On "travel" (22.56 s) the notebook is packed into a transport box together with a `src/` folder, the box labelled *committed*; on "colleague's," (25.52 s) a second bench slides in on the right, and on "start" (26.48 s) the box opens there with the notebook on top.

---

## S5. One step at a time (~0.9 min) *[p. 2; Command-line interface, pp. 79–83]*

**S5.1: The two halves, separately**
- Plain `cargo creusot` does both halves.
- `--only=coma` just compiles: quick, and a good way to check that the contracts are well-formed and typecheck before waiting for any provers.
- `--only=prove` skips compiling and just runs the provers. Careful: if the Rust changed since the last compile, the provers are working on out-of-date Coma.

*Voiceover (recorded, F13, 27.4 s; cues s1 5.12 · s2 15.84):*
> The two halves can be run separately. Plain cargo creu-zoh does both. {s1} With only equals coma, it just compiles. That's quick, and it's a good way to check that your contracts are well-formed, that they typecheck, before you wait for any provers. {s2} With only equals prove, it skips compiling and just runs the provers. Be careful there: if you've changed your Rust since the last compile, the provers are working on out-of-date Coma.

*Animation, slide S5-1 · The two halves, separately*
- **The device: the prep bench and the analyser, pulled apart.** On "halves" (0.40 s) the bench splits in two: on the left a prep station with the code card and the still from S1-1, small, labelled *compile*; on the right the analyser, labelled *prove*; a sample tray sits between them. On "Plain" (2.48 s) a `cargo creusot` switch lights both, and on "both." (4.16 s) one Coma sample passes from left to right.
- s1 (5.12 s): on "only" (5.36 s) the switch becomes `--only=coma` and only the left station lights; on "compiles." (7.44 s) a fresh Coma sample comes out onto the tray and stays there. On "quick," (8.80 s) a stopwatch beside it stops after a short sweep. On "well-formed," (11.52 s) the contract label on the code card is checked line by line, and on "typecheck," (12.80 s) a small ✓ sets beside it, *contracts typecheck*. On "wait" (14.24 s) the analyser stays dark, and a long ghosted stopwatch sweep over it reads *provers: later*.
- **`fractal-noise`, the video's only one.** s2 (15.84 s): on "only" (16.08 s) the switch becomes `--only=prove`; on "skips" (17.84 s) the left station goes dark and the right one lights, and the sample on the tray slides into it. On "changed" (22.40 s) the code card on the dark left station gets a new line typed into its body, with a fresh timestamp. On "compile," (24.20 s) the sample inside the analyser starts to cloud over, a drifting fractal murk spreading through it for about 1.5 s; on "out-of-date" (26.16 s) an orange caution tag hangs on the analyser, *out-of-date Coma*.

**S5.2: Just one function**
- A real crate has many functions, so many Coma files, and proving all of them every time gets slow.
- Name what you want: `cargo creusot add_one` runs the proof search just for that function.
- The argument can be a plain name (`add_one`), a pattern with a star, like everything in a module (`project_name::*`), or the full path to a Coma file under `verif/`. Several can be given at once.

*Voiceover (recorded, F14, 24.2 s; cues s1 7.88 · s2 14.36):*
> In a real crate there are many functions, and so many Coma files. Proving all of them every time gets slow. {s1} You can name what you want: cargo creu-zoh add one runs the proof search just for that function. {s2} The argument can be a plain name, a pattern with a star, like everything in a module, or the full path to a Coma file under verif. You can give several at once.

*Animation, slide S5-2 · Just one function*
- **The device: a sample rack picked by label, by row, by coordinate.** On "many" (1.48 s) a tube rack fills, four rows of eight, each tube a Coma file with a function name on its cap (*illustration*), and on "files." (3.76 s) the rows get module tags on their left end. On "Proving" (4.72 s) all 32 tubes queue towards the analyser (recurring element 3) at the right; on "slow." (7.00 s) a long queue meter under it barely moves.
- s1 (7.88 s): the queue returns to the rack. On "cargo" (9.44 s) `$ cargo creusot add_one` types above it; on "add" (10.64 s) one tube, capped `add_one`, rises out of the rack by its label; on "function." (13.36 s) it alone slides into the analyser.
- s2 (14.36 s): three picking cards set beside the rack, one at a time. On "plain" (15.44 s) *a name*, `add_one`, and its one tube lifts; on "pattern" (16.56 s) *a pattern*, `project_name::*`, and on "module," (18.68 s) a whole row lifts together; on "full" (19.76 s) *a path*, `verif/…/add_one.coma`, and grid letters and numbers appear on the rack's edges, the tube at its coordinate lifting on "verif." (21.60 s). On "several" (23.04 s) two names in one command, `cargo creusot add_one …`, lift two tubes.

---

## S6. When a proof fails (~1.9 min) *[pp. 2–3; Tutorial, pp. 16–18; Command-line interface, pp. 79–83]*

**S6.1: Break it on purpose**
- Change the `ensures` to say the result is `a` plus two:
  ```rust
  #[ensures(result@ == a@ + 2)]
  ```
  The code still adds one, so the promise is now false.
- Run `cargo creusot`: this time it fails.
- Not everything failed, though: each goal is proved or not on its own, so you can see exactly which one is stuck.

*Voiceover (recorded, F15, 21.3 s; cues s1 10.48 · s2 14.24):*
> Let's break it, to see what failure looks like. Change the ensures to say the result is a plus two. The code still adds one, so the promise is now false. {s1} Run cargo creu-zoh, and this time it fails. {s2} Not everything failed, though. Each goal is proved or not on its own, so you can see exactly which one is stuck.

*Animation, slide S6-1 · Break it on purpose*
- **The device: a mislabelled specimen.** The code card, centre. On "Change" (3.20 s) a correction slip is peeled off a pad; on "ensures" (3.60 s) it is laid over the `ensures` line, and on "two." (5.84 s) its `+ 2` shows in red where `+ 1` was. On "code" (6.88 s) the body's `a + 1` brightens blue; on "adds" (7.44 s) a thin lead joins the label's `+ 2` to the body's `+ 1` with a red `≠` on it; on "false." (9.76 s) a small tag hangs from the label, *mislabelled*.
- s1 (10.48 s): on "cargo" (10.80 s) `$ cargo creusot` types in a terminal under the card; on "fails." (13.44 s) a red ✗ line prints (*sketch*).
- s2 (14.24 s): on "Not" (14.24 s) the results sheet of S4-2 returns (callback), its result cells now covered with blank slips. On "Each" (16.32 s) its two rows draw apart, and on "own," (18.32 s) a ruled divider drops between them, so each row stands as its own assay. On "exactly" (19.60 s) each covered cell gets its row's name on the slip; on "stuck." (20.72 s) nothing is uncovered yet.

**S6.2: Pause: which goal still proves?**
- With `ensures(result@ == a@ + 2)`, which of the two goals still goes through?
- *(4 s countdown ring.)*
- Answer: `[integer overflow]`. The body still computes `a + 1` and the precondition still says `a` is below the maximum, so the addition still fits. Only the promise about the result is wrong, so only `[add_one ensures]` fails.

*Voiceover (recorded, F16, 22.6 s; cues s1 7.08; pause 3.08–7.08 s):*
> So, which of the two goals still goes through? `<gap 4>` {s1} The overflow goal. The body still computes a plus one, and the precondition still says a is below the maximum, so the addition still fits. Only the promise about the result is wrong, so only the ensures goal fails.

*Animation, slide S6-2 · Pause: which goal still proves?* (callback: S6-1's covered results sheet)
- The code card on the left, the covered results sheet on the right. On "goals" (1.44 s) the two covered rows brighten; on "through?" (2.48 s) a caption, *which still proves?*
- **The pause, 3.08–7.08 s:** the countdown ring empties in the top-right corner; nothing else moves.
- **The device: tamper-evident seals on what each goal uses.** s1 (7.08 s): on "overflow" (7.32 s) row 1's slip lifts: ✓, green. On "body" (9.08 s) a green tamper-evident seal is pressed across the body line `a + 1`, *unchanged*; on "precondition" (11.48 s) a second one across the `requires` line. On "fits." (15.96 s) leads run from both seals to row 1.
- On "promise" (17.40 s) the `ensures` line shows its seal torn where S6-1's slip went on, red. On "ensures" (20.52 s) row 2's slip lifts: a red ?; on "fails." (21.64 s) a lead joins the torn seal to row 2.

**S6.3: Looking inside with -i**
- To see why, add `-i`: when a proof fails, it opens the **Why3 IDE** on that function.
- On the left, the tree of goals: proved ones get a green tick, unproved ones a question mark. Click the stuck goal, and the top right shows its task: what may be assumed (like the precondition) and what has to be shown, here `a + 1` equals `a + 2`, plainly false. The bottom right shows messages from the provers. (*Sketch* of the window.)
- If everything proves, `-i` doesn't open anything: it's only there for failures.

*Voiceover (recorded, F17, 37.8 s; cues s1 3.12 · s2 32.32):*
> To see why, add dash i. {s1} When a proof fails, this opens the Why3 IDE on that function. On the left is the tree of goals: proved ones get a green tick, unproved ones a question mark. Click the stuck goal, and the top right shows its task: what may be assumed, like the precondition, and what has to be shown. Here that's a plus one equals a plus two, which is plainly false. The bottom right shows messages from the provers. {s2} If everything proves, dash i doesn't open anything. It's only there for failures.

*Animation, slide S6-3 · Looking inside with -i*
- The results sheet sits small at the left, row 2 showing its red ?. On "add" (1.20 s) `$ cargo creusot add_one` types in a terminal; on "dash" (1.68 s) ` -i` is appended, lighting on "i." (2.16 s).
- **`iris-wipe`, the video's only one. The device: a microscope eyepiece.** s1 (3.12 s): on "fails," (3.76 s) a round eyepiece mask closes in over the bench, all black but a pinpoint; on "opens" (5.00 s) its iris opens over about a second onto a three-pane window (*sketch*), and on "IDE" (6.56 s) its title bar reads *Why3 IDE*, the eyepiece's rim staying as a soft round vignette at the corners.
- On "left" (9.28 s) the left pane fills with the goal tree: `add_one`, then its two goals; on "green" (12.48 s) the overflow goal gets a green ✓, and on "question" (14.64 s) the ensures goal a question mark (blue, as the IDE draws it). On "Click" (15.84 s) a pointer clicks the stuck goal, and on "top" (17.60 s) the top-right pane switches to its *Task* tab: on "assumed," (20.20 s) hypothesis lines print dim, and `a@ < i64::MAX@` brightens among them on "precondition," (21.28 s); on "shown." (23.28 s) a rule draws under the hypotheses and the goal prints below it, `a@ + 1 = a@ + 2`; on "plainly" (27.92 s) it is outlined red. On "bottom" (29.60 s) the bottom pane lights with grey message lines from the provers (*sketch*, no text quoted).
- s2 (32.32 s): on "everything" (32.48 s) the tree's question mark is replaced by a dashed green ✓, *if everything proves*; on "doesn't" (34.48 s) an eyepiece cap slides over the view and the window is gone; on "failures." (36.88 s) a caption on the cap, *`-i`: only on failure*.

**S6.4: --ide-always and --replay**
- `--ide-always` opens the IDE even when the proof succeeds, handy for looking around. It needs to pick out exactly one Coma file, so name one function.
- When you know a proof will fail and you're working on it, searching from scratch after every change is slow. `--replay` skips the search: it re-checks the proofs saved in `proof.json`, without looking for new ones and without updating the file.

*Voiceover (recorded, F18, 30.2 s; cues s1 14.16):*
> Two more options. Dash dash ide always opens the IDE even when the proof succeeds, handy for looking around. It needs to pick out exactly one Coma file, so name one function. {s1} And when you know a proof will fail and you're working on it, searching from scratch after every change is slow. Dash dash replay skips the search. It just re-checks the proofs saved in proof dot json, without looking for new ones, and without updating the file.

*Animation, slide S6-4 · --ide-always and --replay* (callback: S6-3's IDE window, small)
- On "Dash" (1.76 s) a chip types, `--ide-always`; on "opens" (3.92 s) a small IDE window opens beside it (no iris), and on "succeeds," (6.28 s) its goal tree is all green ✓. On "looking" (7.88 s) a pointer wanders over the tree.
- **The device: a microscope stage that holds one slide.** On "needs" (9.28 s) a slate stage with a single slide clip sets under the window; on "exactly" (10.08 s) three Coma slides slide towards it and only one fits the clip, the other two sliding back on "one" (10.72 s); on "name" (12.48 s) the chip completes, `cargo creusot add_one --ide-always`.
- s1 (14.16 s): the analyser (recurring element 3), with the notebook `proof.json` beside it. On "fail" (15.44 s) a red ? sits on its readout. **The device: a search scatter, and a notebook read back with the pen capped.** On "searching" (17.12 s) the analyser's screen fills with a scatter of faint attempt marks, the provers trying; on "change" (18.88 s) a small edit mark on the code card makes the scatter start again from empty; on "slow." (19.72 s) a timer beside it runs on.
- On "replay" (21.52 s) a chip types, `--replay`; on "skips" (22.24 s) the scatter stops and clears. On "re-checks" (24.00 s) the notebook's saved lines are read back one by one into the analyser, each re-ticked as it passes; on "new" (27.60 s) a *new search* box beside it stays struck out; on "updating" (28.88 s) the notebook's pen is capped, *not updated*.

---

## S7. Existing projects (~0.7 min) *[pp. 2–3]*

**S7.1: An existing project**
- In a crate you already have, run `cargo creusot init`. It adds `creusot-std` to your dependencies and creates `why3find.json` and a `.gitignore` if they're missing. Your source files are left alone.
- The one thing to add yourself: the prelude import, `use creusot_std::prelude::*;`, at the top of any file where you write contracts.
- An older workflow, in projects that keep Why3 session files (`why3session.xml`): `cargo creusot why3 ide FILE`. It just opens the IDE on whatever Coma is there, without recompiling; with current Creusot, `-i` is the better choice.

*Voiceover (recorded, F19, 39.8 s; cues s1 6.08 · s2 16.40 · s3 22.64):*
> You don't have to start from scratch. In a crate you already have, run cargo creu-zoh init. {s1} It adds creu-zoh std to your dependencies, and creates why3find dot json and a git ignore file if they're missing. Your source files are left alone. {s2} So the one thing to add yourself is the prelude import, at the top of any file where you write contracts. {s3} You may also meet an older workflow, in projects that keep why3 session files: cargo creu-zoh why3 ide, with a file. That just opens the IDE on whatever Coma is there, without recompiling, so with current Creu-zoh, dash i is the better choice.

*Animation, slide S7-1 · An existing project*
- **The device: an existing bench retrofitted, only its empty slots filled.** On "crate" (2.40 s) a well-used tray slides in, labelled *your crate*, holding `Cargo.toml` and a `src/` folder with three files; two of its slots are empty. On "init." (5.28 s) `$ cargo creusot init` types above it.
- s1 (6.08 s): on "adds" (6.24 s) `Cargo.toml` opens to its dependencies, and on "std" (7.20 s) a green line adds itself, `+ creusot-std` (version elided). On "why3find" (9.92 s) one empty slot fills with `why3find.json`; on "git" (12.16 s) the other with `.gitignore`; on "missing." (13.48 s) a dashed ghost shows a `.gitignore` that was already there, kept, *only if missing*. On "source" (14.52 s) a clear cover lowers over `src/`, and on "alone." (15.72 s) it is tagged *untouched*.
- s2 (16.40 s): on "yourself" (17.44 s) `src/lib.rs` opens from under the cover; on "prelude" (18.48 s) a handwritten-weight line is added at its top, `use creusot_std::prelude::*;`, lighting on "top" (19.92 s); on "contracts." (21.76 s) a lilac attribute line appears further down, under it.
- **`light-leak`, the video's only one.** s3 (22.64 s): on "older" (23.68 s) a printed photograph slides onto the bench, its edges curling, and a warm light leak washes across it for about 2 s. On it, on "session" (26.56 s), `why3session.xml`; on "ide," (29.60 s) `cargo creusot why3 ide FILE`. On "whatever" (33.44 s) a Coma plate beside the photograph shows a faint dust layer; on "recompiling," (35.20 s) a caption, *no recompile*. On "dash" (37.92 s) a fresh, plain card slides in front of the photograph, `cargo creusot -i`, and on "better" (39.00 s) it is tagged *prefer this*.

---

## S8. The editor (~0.7 min) *[p. 4]*

**S8.1: Contracts in the editor**
- rust-analyzer can check contracts as you work, with two settings (VS Code: `.vscode/settings.json`):
  ```json
  {
    "rust-analyzer.check.overrideCommand": [
      "cargo",
      "creusot",
      "--only=coma",
      "--",
      "--message-format=json"
    ],
    "rust-analyzer.cargo.extraEnv": {
      "RUSTUP_TOOLCHAIN": "nightly-2026-10-26",
      "RUSTFLAGS": "--cfg creusot --cfg feature=\"creusot\""
    }
  }
  ```
- The first replaces the check that runs on save with Creusot's compiler in only-coma mode, so contracts get typechecked too. The second sets the environment so the editor sees the crate the way Creusot does: Creusot's nightly toolchain and the `creusot` config flag. The nightly will differ from yours: `cargo creusot version` tells you which.
- A typo in a contract is underlined as soon as you save.
- Two caveats: the toolchain setting assumes rustup, so it doesn't work under Nix; and enable this only in projects that use Creusot.

*Voiceover (recorded, F20, 43.6 s; cues s1 6.88 · s2 30.08 · s3 35.12):*
> Last, the editor. Rust analyzer can check your contracts as you work, with two settings. {s1} The first replaces the check that runs on save with Creu-zoh's compiler, in only coma mode, so contracts get typechecked too. The second sets the environment so the editor sees the crate the way Creu-zoh does: Creu-zoh's nightly toolchain, and the creu-zoh config flag. The nightly in the example will differ from yours: cargo creu-zoh version tells you which one. {s2} With that in place, a typo in a contract is underlined as soon as you save. {s3} Two caveats: the toolchain setting assumes rustup, so it doesn't work under Nix, and you'll want this only in projects that use Creu-zoh.

*Animation, slide S8-1 · Contracts in the editor*
- On "editor." (1.04 s) an editor window opens on the left with `src/lib.rs` (the code card, recurring element 2, as a file); on "analyzer" (2.64 s) a small *rust-analyzer* status tag lights at its foot. On "settings." (5.76 s) the `settings.json` card sets on the right, both keys dim.
- **The device: the probe on the editor's save swapped.** s1 (6.88 s): a slate probe on a cable runs from the status tag to the file, labelled `cargo check`. On "replaces" (7.52 s) it unplugs and swings away; on "compiler," (10.72 s) a new probe plugs in, its label typing `cargo creusot --only=coma -- --message-format=json`, while the `overrideCommand` key lights; on "typechecked" (13.92 s) the probe's tip scans down the two lilac contract lines.
- On "second" (15.76 s) the `extraEnv` key lights; on "nightly" (20.72 s) the `RUSTUP_TOOLCHAIN` line, on "config" (22.64 s) the `RUSTFLAGS` line. On "nightly" (24.44 s) the date `nightly-2026-10-26` gets a dashed box, *for example: yours may differ*; on "version" (28.00 s) a chip sets under it, `cargo creusot version`.
- s2 (30.08 s): on "typo" (31.40 s) the `result@` in the `ensures` line is retyped `reslt@`; on "save." (34.00 s) the save mark flashes, and a red squiggle draws itself under `reslt` (*sketch*, no message quoted).
- s3 (35.12 s): on "caveats:" (35.36 s) two orange caution tags are tied to the settings card's corner: on "rustup," (38.00 s) *assumes rustup*, with *not under Nix* added on "Nix," (39.84 s); on "projects" (42.08 s) *only in Creusot projects*.

---

## S9. Outro (~0.5 min)

**S9.1: The loop**
- Write a contract above a function → run `cargo creusot` → a tick, and you're done; if not, add `-i` and look at the goal that's stuck → fix whichever is wrong, the code or the contract → round again.

*Voiceover (recorded, F21, 16.1 s; cues s1 3.92 · s2 5.68 · s3 11.52):*
> So that's the whole loop. Write a contract above a function. {s1} Run cargo creu-zoh. {s2} If you get a tick, you're done. If not, add dash i, and look at the goal that's stuck. {s3} Then fix whichever is wrong, the code or the contract, and go round again.

*Animation, slide S9-1 · The loop*
- **The device: the lab's working cycle, hypothesis to revision.** On "loop." (1.04 s) a faint circle sketches itself with four station marks. On "Write" (1.84 s) station 1 fills, *hypothesis: write a contract*, with a small lilac label icon on "contract" (2.16 s).
- s1 (3.92 s): station 2, *experiment: `cargo creusot`*, with a small analyser icon.
- s2 (5.68 s): station 3, *result*. On "tick," (6.16 s) a short arrow leaves the circle to a green ✓, and on "done." (6.96 s) it is tagged *done*. On "not," (7.68 s) the arc continues the other way; on "dash" (8.64 s) a `-i` tag, and on "look" (9.76 s) the eyepiece icon of S6-3, small.
- s3 (11.52 s): on "fix" (11.76 s) station 4, *revise*, with two choices lighting in turn, *the code* on "code" (13.36 s) and *the contract* on "contract," (14.00 s); on "round" (15.24 s) the arc draws itself the last quarter, back to station 1.

**S9.2: What a tick means**
- A tick doesn't mean `add_one` worked on the inputs you tried. It means that for every `a` the precondition allows, it returns `a` plus one. Every input, not a sample.
- **Plus one, proved.**

*Voiceover (recorded, F22, 15.8 s; cues s1 3.68 · s2 14.00):*
> And when you do get the tick, remember what it means. {s1} Not that add one worked on the inputs you tried, but that for every a the precondition allows, it returns a plus one. Every input, not a sample. {s2} Plus one, proved.

*Animation, slide S9-2 · What a tick means* (callback: S0-1's sample rack)
- On "tick," (1.12 s) one green ✓ sets in the centre; on "remember" (1.84 s) it shrinks to the top of the frame and the sample rack of S0-1 returns below it, as that slide left it: the tested vial `2`, the grey vials, the dashed ticks and the gold fence.
- s1 (3.68 s): on "worked" (4.64 s) the tested vial `2` lights, and on "tried," (5.76 s) it dims again. On "every" (7.12 s) the gold fence brightens; on "allows," (8.72 s) every slot inside it turns from dashed to solid green, all together. On "Every" (11.60 s) the camera pulls back until the rack runs off both edges; **the device: the one sample set aside.** On "sample." (13.04 s) the vial `2` is lifted out of the rack and set apart on the bench with a small tag, *a sample*.
- **`starburst`, the video's only one.** s2 (14.00 s): on "Plus" (14.00 s) the title **Plus One, Proved** sets over the rack, and thin rays fan out behind it for about 1.2 s; on "proved." (15.04 s) the rays settle into a faint still glow as the voice ends. No series line.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (Creusot commit 4e12205, read, never run). These bear on what is shown.
1. **The directory is `project-name`.** The source says `cargo creusot new project-name` "creates a directory `package-name`"; `new` calls `fs::create_dir(args.name)`, so the directory has the name given. The screen shows `project-name/` (S2-1).
2. **The template's parameter is `a`, not `x`.** `LIB_TEMPLATE` in `cargo-creusot/src/new.rs` writes `#[requires(a@ < i64::MAX@)]`, `#[ensures(result@ == a@ + 1)]`, `pub fn add_one(a: i64) -> i64 { a + 1 }`; the source page prints `x`. The screen follows the code.
3. **What `new` writes** (`create_project`): `Cargo.toml` (a `creusot-std` dependency and a lint entry for `cfg(creusot)`), `src/lib.rs`, `why3find.json` (Installation: "we recommend not modifying" it), a `.gitignore` listing `target`, `_creusot_erasure`, `*.coma`, `.why3find` and `.cargo`, and for a dev build of Creusot a `.cargo/config.toml`. The lint entry and the dev-build config are not voiced and stay off screen. `--main` adds `main.rs`, `--tests` adds `tests/test.rs`, `--no-std` sets up a no-std crate.
4. **Erasure.** In a normal build the Creusot attributes erase themselves; the crate must `use creusot_std::prelude::*` (Basic concepts). S3-3's evaporation leaves the `use` line, which is ordinary Rust.
5. **`@` and `Int`.** For `i64`, `a@` is an `Int`, an unbounded mathematical integer; arithmetic in contracts is on `Int`, so `x < x + 1` always holds there. `i64::MAX` = 9,223,372,036,854,775,807; `i64::MIN` = −9,223,372,036,854,775,808 (the wrap-around value in S3-4).
6. **The two goals are in outline.** The source never lists `add_one`'s goals. The labels follow the tutorial's own description of `sum_up_to`, where each `+` on machine integers gives an `[integer overflow]` goal and the postcondition a `[<fn> ensures]` goal. On screen: *the goals, in outline*.
7. **Where files go.** Coma files under `verif/` (`OUTPUT_PREFIX` in `main.rs`), named by crate and path (the tutorial's example is `verif/creusot_tutorial_rlib/creusot_tutorial/sum_up_to.coma`); proof results in `proof.json` in a directory beside each Coma file (`find_dangling`). The generated `.gitignore` excludes `*.coma` but not `proof.json`.
8. **`--only`.** `--only=coma` is "Only typecheck and compile to Coma, no provers"; `--only=prove` may prove stale Coma ("your Coma files may be out of date!") (Command-line interface).
9. **The file argument is a pattern** (addition, not a fix): a name (`add_one`), a module path with wildcards (`project_name::*`, `m/*/f`), or a path ending in `.coma` (`why3find_wrapper.rs`, `SPattern`). The source shows `verif/[COMA_FILE]`.
10. **`--replay` still checks** (correction): the source says it reuses `proof.json` "as is"; the code passes Why3find's `-r` ("Replay proofs only, no update"), and the command-line reference says it checks "if the existing proofs are valid". So it re-runs the saved proofs without searching and without updating the file (S6-4).
11. **`--ide-always` needs exactly one Coma file**, and `-i` and `--ide-always` can't be combined (`ProveIdeWhen`, `multiple = false`).
12. **`init`** sets the `creusot-std` dependency when `Cargo.toml` exists, writes `why3find.json`, the `.gitignore` and the cargo config only if missing (`create_new`), and writes no source files (addition, not a fix). The dependency line's exact text is not shown (`+ creusot-std`, version elided).
13. **The legacy workflow** is for projects with `why3session.xml`: `cargo creusot --only=coma`, then `cargo creusot why3 ide [FILE]`, which doesn't recompile; `cargo creusot -i` recompiles and searches first.
14. **Editor configuration.** The JSON on screen is the source's, with its included toolchain shown as `nightly-2026-10-26`, which matches `rust-toolchain` at 4e12205; it changes with each Creusot version (`cargo creusot version`). `extraEnv` assumes rustup and doesn't work under Nix.
15. **Provers** installed (Installation): Alt-Ergo, Z3, CVC5, CVC4, Colibri2. The voice names three and "others"; the screen names the other two on one dim line.
16. **Illustrations in the animations, not from the source,** each labelled where it could be mistaken for data: the unit test `assert_eq!(add_one(2), 3);` and the vials of the sample rack (S0-1, S9-2); the protocol clipboard (S0-2); the still, microtome, slides and the one-slide caption (S1-1); the kit case, pouch and bottles, and the `version` printout (S1-2); the specimen tray (S2-1); the promise arrows (S3-1); the balance, its 64-cell display, the notebook's number line and the overflow flash (S3-2); the record card, hot plate and run-time meter (S3-3); the debug/release selector and the wrap-around display (S3-4); the terminal ✓ line, the tried-inputs list (S4-1); the dropper bottle (S4-2); the cabinet, plate, bin and transport box (S4-3); the stopwatches and the timestamped edit (S5-1); the 32-tube rack and its module rows (S5-2); the correction slip and the terminal ✗ line (S6-1); the seals (S6-2); the IDE window, its message lines and the eyepiece (S6-3); the slide stage and the search scatter (S6-4); the photograph and the dusty plate (S7-1); the save probe and the squiggle (S8-1); the cycle's station names (S9-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `tools/gen-narr.mjs` (`SPOKEN`) and `narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Creusot | "Creu-zoh" (`creu-zoh` inside commands) | throughout |
| `cargo creusot` | "cargo creu-zoh" | F03, F04, F05, F10, F13, F14, F15, F19, F20, F21 |
| `cargo creusot new`, `init`, `version` | "cargo creu-zoh new", "… init", "… version" | F05, F19, F04, F20 |
| `creusot-std` | "creu-zoh std" | F05, F19 |
| `i64` | "i-sixty-four" | F01, F07, F08, F09 |
| `i64::MAX` | "the maximum", "the maximum i-sixty-four" | F01, F08, F09, F11, F16 |
| `add_one` | "add one" | F01, F08, F11, F14, F22 |
| `@`, `a@` | "at sign(s)", "a at" | F07 |
| `Int` | "Int" | F07 |
| `Cargo.toml`, `why3find.json`, `src/lib.rs` | "Cargo dot toml", "why3find dot json", "source lib dot rs" | F05, F19 |
| `.gitignore` | "git ignore file" | F05, F12, F19 |
| `proof.json`, `verif/` | "proof dot json", "verif" | F12, F14, F18 |
| `--only=coma`, `--only=prove` | "only equals coma", "only equals prove"; "only coma mode" | F13, F20 |
| `-i`, `--ide-always`, `--replay` | "dash i", "dash dash ide always", "dash dash replay" | F17, F18, F19, F21 |
| `no_std` / `--no-std` | "no std" | F05 |
| `cargo creusot why3 ide`, `why3session.xml` | "cargo creu-zoh why3 ide", "why3 session files" | F19 |
| rust-analyzer | "Rust analyzer" | F20 |
| `--cfg creusot` | "the creu-zoh config flag" | F20 |

`Seq`, `snoc` and the other spoken forms of the series do not occur in this video.

## Appendix C: Build plan

A Remotion project in `products/plus-one-proved/video/`, built from the kit with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion`: `package.json`, the Remotion config, `src/kit.tsx` (palette, `CodeCard` with gutter bars, `Term`, `Mark`), `src/lib.tsx`, `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts` as the frame, the `secF` time keys, and `tools/` (timing and stills). Do not copy its scenes or its TTS scripts. Recolour `kit.tsx` to the palette above (Rust blue, contracts lilac, logic teal, tools slate, proved green, failed red, caution orange, gold highlights; ground #16181d, text #ebe7e0). Write a `motifs.tsx` for this video's recurring elements: the sample rack (slots, vials, dashed and solid ticks, the gold fence), the code card with its contract label, the analyser (tray, cartridges, two lamps), the results sheet (rows, covered slips), and the countdown ring if the kit's `chrome.tsx` lacks one.
2. **Audio.** Copy `deck/audio/F01.mp3 … F22.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 22 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): per scene `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F22`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s between one voice's end and the next one's start (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'35.52s'`, the word's start as written in this outline); a helper `at('fences', 35.52)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F09 and F16 each have one 4.0 s gap (at 8.673 s and 3.082 s, `d` 3.997). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `rings` (S0-1), `wave` (S3-3), `fractal-noise` (S5-1), `iris-wipe` (S6-3), `light-leak` (S7-1), `starburst` (S9-2). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `rings`, `fractal-noise` and `starburst` are generated, so they will likely replace their input rather than alter it; render each on its own layer and mask or blend it (the rings along the rack's band only, the noise inside the sample's outline in the analyser, the rays behind the title). `wave` transforms its input: wrap only the two attribute lines. `iris-wipe` is a reveal: animate its progress from 0 to 1 over about a second on the IDE window. `light-leak` is an overlay: on the photograph only, about 2 s. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time, checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, ✓/? never a slide's idea except S6-2); then render to `out/plus-one-proved.mp4` (1920×1080). Expected length about 10:54.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (Remotion storyboard, 2026-12-10).** All 22 scenes built in `video/src/scenes/s0–s9.tsx`, recurring elements in `video/src/motifs.tsx` (the kit is unchanged). How the heavy effects were made, and where the build departs from the animation text above:
- *Heavy effects.* `rings` (S0-1): generated on a full-width band and blended `screen`, masked by a widening CSS ellipse centred on the label, so the wave reaches both ends of the rack together; about 1 s. `wave` (S3-3): on a copy of the two attribute lines only, about 1.5 s, while they rise and fade. `fractalNoise` (S5-1): on the analyser's readout screen round the stale Coma sample, about 1.5 s; a static CSS murk keeps the sample clouded afterwards. `irisWipe` (S6-3): on a black eyepiece layer, its hole closing to a 6 px pinpoint and opening over about a second; after that the eyepiece rim stays as a plain CSS vignette (the effect runs about 1.7 s, not the whole scene). `lightLeak` (S7-1): on the photograph only, blended `screen` at 0.6, 2 s. `starburst` (S9-2): behind the title, blended `screen` under a radial mask, about 1.2 s, then a still gold glow.
- *S0-1.* The test card and rack labels are shown; the rack is 40 slots, `1,000,000` in slot 15. The maximum's tag fades when the fence drops (it would sit under the fence's tag).
- *S1-1.* The slides are four; the switch's wires run to the still, the microtome and the analyser.
- *S1-2.* The "provers" cartridges drop into the kit case without a caption.
- *S3-1.* Captions name the lines as they are read (*brings in the attributes*, *precondition*, *postcondition*, *`result` = the return value*); the lead from `result` ends on a box round `-> i64`.
- *S4-1.* The terminal sits under the analyser, so the guarantee writes to its right; the terminal's ✓ line reads *✓ all goals proved* (*sketch*).
- *S5-1.* "A new line typed into its body, with a fresh timestamp" is drawn as the body line marked orange and a typed chip *edited, 10:42 · after the last compile* (*illustration*).
- *S5-2.* Tube names and module rows are illustrative; "two names in one command" types `cargo creusot add_one …` and lifts `add_one` and one other tube.
- *S6-1.* The terminal's ✗ line reads *✗ a goal was not proved* (*sketch*).
- *S6-2.* A caption *only the promise about the result is wrong* sets on "wrong,".
- *S6-4.* The small code card that gets the edit mark appears with the analyser at s1.
- *S7-1.* The edited `src/lib.rs` shows `// your existing code …`, `#[ensures(…)]` and `pub fn …` as an *illustration* of the user's own file.
- *S9-2.* The rack returns in its whole-rack view (so the tested vial is in frame) and on "Every" the camera eases until the rack runs off both edges.

## Appendix D: Decisions

- **Title.** *Plus One, Proved*, the old deck's title, kept: the recorded voice ends on it (F22). The subtitle changes from the old outline's working one to *A first proof with Creusot*. "(working title)" is dropped.
- **Recorded lines that break a rule:** none found. Checked: no "the guide", "the documentation", "the tutorial", "this section" or section names; no series wording; no people named. Lines kept as they are:
  - F02 "In this video we'll take one tiny function all the way to a proof" refers only to this video.
  - F04 "A script in the Creu-zoh repository" names the project's repository, not a document.
  - F12 "yours or a colleague's" names no one; the screen draws a second bench, no figure.
- **On screen versus the old reveal.js deck:**
  - No series line; the title is on S0-2 and again on the last picture of S9-2.
  - The old pipeline conveyor (F03) becomes a still, a microtome and the analyser, so the conveyor signature is not repeated; goals are thin sections on slides.
  - The old goal tickets (F11, F15–F17) become rows of a results sheet, so the claim-ticket signature is not repeated.
  - The old switchboard for `--only` (F13) becomes the prep bench and the analyser pulled apart.
  - The old fixed-width box and number line for `@` (F07) become a lab balance with a printed maximum and a notebook's number line; a vessel spilling over its rim is avoided (an earlier video's device).
  - The old precondition arrow to the overflow ticket (F11) becomes a gold dropper adding the precondition to the overflow assay.
  - In the Why3 IDE sketch (S6-3) the unproved goal's question mark is blue, as the IDE draws it; everywhere else an open goal is a red ?.
  - The pause question's `≤` is written `<=`.
- **The old outline's open decisions, settled:**
  - *Final title:* *Plus One, Proved* (recorded).
  - *Installation:* one frame (F04, S1.2), as recorded; the three routes and `cargo creusot version`, nothing more.
  - *Name all five provers or say "SMT solvers"?* The voice names Alt-Ergo, Z3 and CVC5 "and others"; the screen names those three on cartridges and CVC4 and Colibri2 on one dim line.
- **Not shown although the old outline lists them:** the `cfg(creusot)` lint entry in `Cargo.toml`, the dev-build `.cargo/config.toml`, and the troubleshooting `[patch.crates-io]` note (not voiced).

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`b`) | Source pages |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open | Tutorial pp. 13–18 (context) |
| F02 | S0.2 | 1 Cold open | — |
| F03 | S1.1 | 2 What Creusot does | p. 1 ("Compile and prove"); Tutorial pp. 15–16; Installation pp. 9–10 |
| F04 | S1.2 | 2 What Creusot does | Installation pp. 5–11 |
| F05 | S2.1 | 3 A new project | p. 1 ("Create a project") |
| F06 | S3.1 | 4 The contract | p. 1; Tutorial pp. 13–14; Basic concepts pp. 30–31 |
| F07 | S3.2 | 4 The contract | Tutorial pp. 13–14; Basic concepts pp. 30–31 |
| F08 | S3.3 | 4 The contract | Tutorial p. 14; Basic concepts pp. 30–31 |
| F09 | S3.4 | 4 The contract (pause beat 1) | Tutorial p. 14 |
| F10 | S4.1 | 5 Compile and prove | pp. 1–2 |
| F11 | S4.2 | 5 Compile and prove | Tutorial pp. 15–18 |
| F12 | S4.3 | 5 Compile and prove | Tutorial p. 15; source `main.rs` |
| F13 | S5.1 | 6 One step at a time | p. 2; Command-line interface pp. 79–80 |
| F14 | S5.2 | 6 One step at a time | p. 2; Command-line interface pp. 79–83 |
| F15 | S6.1 | 7 When a proof fails | Tutorial pp. 16–18 |
| F16 | S6.2 | 7 When a proof fails (pause beat 2) | Tutorial pp. 16–18 |
| F17 | S6.3 | 7 When a proof fails | p. 2 (`-i`); Tutorial pp. 16–18 |
| F18 | S6.4 | 7 When a proof fails | p. 2; Command-line interface pp. 79–83 |
| F19 | S7.1 | 8 Existing projects | pp. 2–3 |
| F20 | S8.1 | 9 The editor | p. 4 ("Editor configuration") |
| F21 | S9.1 | 10 Outro | — |
| F22 | S9.2 | 10 Outro | — |

Page numbers within a beat's range are approximate: the old outline tags each beat with a range (Quick start pp. 1–4 and the supporting pages), not each frame. Not used, as in the old outline: the troubleshooting note, the pointers to the Why3 IDE manual and the thesis.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (sample rack, code card and contract label, analyser, results sheet, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | one tested vial in an empty sample rack; rings from the contract label reaching every slot; a gold fence before `i64::MAX` | `rings` |
| S0-2 | a lab protocol written step by step on a clipboard | — |
| S1-1 | a still that condenses Rust into Coma; a microtome cutting goals as thin sections; prover cartridges | — |
| S1-2 | three ways to stock the bench (kit case, sterile pouch, single bottles); a printed stock label | — |
| S2-1 | a specimen tray unpacked compartment by compartment; a sealed settings file | — |
| S3-1 | promises as arrows with a direction: caller → function, function → caller | — |
| S3-2 | a lab balance with a printed Max that overflows; the reading copied into a notebook's endless number line | — |
| S3-3 | a label transcribed phrase by phrase onto a record card; attributes evaporating on a hot plate | `wave` |
| S3-4 | the balance's debug/release selector: one overflow, two outcomes (callback S3-2; pause ring) | — |
| S4-1 | the analyser's two run lamps; a tried-inputs list struck out for *all of them* | — |
| S4-2 | the precondition as a gold dropper added to the overflow assay | — |
| S4-3 | disposable Coma plates into a bin; the proof notebook packed to travel to a second bench | — |
| S5-1 | the prep bench and the analyser pulled apart; a stale sample clouding over | `fractalNoise` |
| S5-2 | a tube rack picked by label, by row, by grid coordinate | — |
| S6-1 | a mislabelled specimen: a correction slip `+ 2` over a body that adds 1; covered result cells | — |
| S6-2 | tamper-evident seals on the lines each goal uses, one torn (pause ring) | — |
| S6-3 | a microscope eyepiece opening onto the IDE's goal tree, task and messages | `irisWipe` |
| S6-4 | a microscope stage that holds one slide; a search scatter stopped and a notebook read back with the pen capped | — |
| S7-1 | an existing bench with only its empty slots filled; the older workflow as an old photograph | `lightLeak` |
| S8-1 | the editor's save probe unplugged and swapped; a squiggle on save; caution tags | — |
| S9-1 | the lab's working cycle: hypothesis, experiment, result, revise | — |
| S9-2 | the sample rack filled solid inside the fence; one vial set aside as *a sample* (callback S0-1) | `starburst` |
