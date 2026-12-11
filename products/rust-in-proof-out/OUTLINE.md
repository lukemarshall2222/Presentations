# Rust In, Proof Out
### From a Rust crate to a first checked proof with Aeneas: four tools, six steps, and what each file is for
*An explainer for "From Rust to First Proof: Getting Started" (`documentation/getting-started.md`) from the Aeneas repository at commit 7d2dc39 (2026-12-04), in `material/aeneas-documentation.md`, lines 65–219. Where the walkthrough leans on ideas it doesn't explain (`Result`, `U32`, the `⦃ ⦄` notation, what `step` does), the background comes from "Aeneas Overview for Proof Engineers" in the same file (lines 223–686). Reviewed, never run: nothing was installed, built or proved. Code and messages are the material's own, corrected where the old outline's Check notes found a slip (Appendix A).*

A rendered video (Remotion, 1920×1080) of 26 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 26 files `F01.mp3` … `F26.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line and nothing says "part", "last time" or "as we saw". The one stretch of background it needs (what Charon and Aeneas do, why references can become values, `Result`, checked integers) is S1, stated as plain facts. The screen never says "the documentation", "the guide", "the walkthrough", "the overview", "the README", "skill file", "this section" or a section name, and never gives a line number; tags like *[lines 81–95]* are production notes only. The recorded voice refers only to "this video" (F01), never outside it (Appendix D).
- **No people.** The recorded voice names none ("a person" in F07 is a role). The old deck's figure at the end of the pipeline is gone: anything drawn is a card, a page, a desk, a form, a seal, a booth window or a diagram, never a figure.
- **Forward references are dropped** on screen. The material's pointer to a separate lean-lsp-mcp reference is not shown; the voice says nothing outside the video.
- **Code and messages are real,** exactly as the old outline and old deck had them (reviewed, never run), with the old outline's corrections applied: `-split-files` splits types, functions and templates (not "one file per declaration group"); `#setup_aeneas_simps` is left out of the proof file and shown only as a deprecated line from older examples; the bound is `≤`; no `lean_edit`; `lake build` runs once before proving as well as at the end. The Rust `add_overflow` (the material gives only its Lean), the `incr` pair (F04), the caller `add3` (F22), the crate's file list (F08), the manuscript items (F09) and the stub lines (F15) are labelled *for example*. Anything drawn that is not real output is labelled: terminal lines (*sketch*), the LLBC page (*sketch*), the memory picture (*sketch*), and the bureau props (*illustration*) where they could be mistaken for data.
- **The voiceover is fixed.** Same 26 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (12.56 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "covers" (22.40 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Two pause beats** (S1.4, F06; S6.4, F20), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what Charon writes, what a borrow becomes as a value, what `fail` stops, what each flag decides, where each file comes from and who owns it, what the spec promises, what `step` takes from a callee's spec, what "done" counts. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S6-3 and S6-4 recall S0-1's input square; S8-1 recalls S0-1's square, S0-2's facing pages and the route strip).
  - The metaphor world of this video is **a translation bureau**: Charon and Aeneas are two desks of a relay translation through a pivot language (LLBC); the Rust and the Lean sit side by side like a source text and its translation, with alignment links between their words; the `aeneas` command fills in a translation order; template stubs are words left untranslated with a translator's note; reading the spec aloud is a back-translation; the `⦃ ⦄` brackets get a dictionary entry; the live goal is an interpreter's booth; a proved `@[step]` spec is a certified translation whose seal later documents reuse. Plain diagram motion (code highlighting, goal views, folder trees, terminals) needs no metaphor. Nothing is borrowed from the other worlds of these Aeneas videos (a dry cleaner's counter, a mountain trail, a tool rack, shores and ferries, a canal, a glossary rail of docking term cards, divider tabs) or of earlier series (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border or notary, kitchen, carpenter, shipping port, print shop).
  - Nothing repeats the signature devices of earlier videos: no conveyor (the old deck's pipeline belt is replaced by two desks), staircase, lidded boxes, claim tickets or *VERIFIED* stamp; no spec lookup table with rows added (the `@[step]` slide uses sealed cards instead); no Ok/Err lanes (the `Result` slide uses a return slip); no odometer; no rows of status chips. "Proved" is the main idea of two slides only (S6-5 the goal closing, S8-1 the closing seal).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `shrinkwrap` (S3-1): the crate's many files pulled tight into one `.llbc` file: your whole crate, as data;
    - `venetianBlinds` (S3-2): `--opaque` closing slats over an item's body while its name and type stay in view;
    - `glow` (S5-4): the compiled dependencies lit warm after the first `lake build`, ready to answer quickly;
    - `outline` (S6-4): the hypothesis `h` traced as the exact border of the inputs on which the function works;
    - `xyTranslate` (S7-1): the interpreter's booth, the goal's live caption strip scrolling as you type;
    - `longShadows` (S7-2): an unfilled template stub casting its shadow over everything that relies on it.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½. Inside Lean code, symbols stay exactly as written (`≤`, `⦃ ⦄`, `=>`, `←`, `«»`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:57.7 of recorded speech (717.7 s over 26 frames, including the two 4 s pauses), about **12:15** with ~0.65 s per scene for tails and gaps. 9 sections, 26 slides. |
| **Assumed audience** | A Rust programmer who has heard of formal verification and maybe seen a proof assistant, but has not used Aeneas. Lean is introduced only as far as one theorem needs: a function call, a type, `theorem … := by …`. |
| **Thesis** | Aeneas lets you prove things about real Rust by turning it into pure Lean code. Getting there is six steps: Charon turns your crate into LLBC, Aeneas turns LLBC into Lean files, you wrap those in a Lean project pinned to the same Lean as Aeneas, you state what a function does as a theorem, you prove it with feedback after every step, and a final build confirms it all. |
| **One-line answer** | Charon, then Aeneas, then a Lean project around the output, then a spec, then `step`, until there are no errors and no `sorry`. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Aeneas; Charon** (a plugin for the Rust compiler); **crate**.
- **LLBC**, Low-Level Borrow Calculus: the program with every borrow made explicit; written out as `my_crate.llbc`.
- **`Result`; `ok v` / `fail`**: every translated function returns a `Result`; `fail` covers a panic, an overflow, an index out of bounds, a division by zero.
- **`U32`, `.val`, `U32.max`**: the checked integer that a `u32` becomes, the plain number inside it, and its largest value, 4,294,967,295.
- **Lean project:** `lakefile.lean`, `lean-toolchain`, `MyCrate.lean`; **`lake build`**.
- **Templates** (`…_Template.lean`) and their **stubs**: what Aeneas couldn't translate.
- **Spec** (a theorem about a function); **hypothesis** `h`; **`⦃ c => … ⦄`**, said as "succeeds, with a result c, and …".
- **`@[step]`** (the step attribute), **`step`**, **`unfold`**; **goal**, "No goals".
- **`sorry`**: Lean's placeholder for a proof not yet written.
- **lean-lsp-mcp**, an MCP server, and its tools `lean_goal`, `lean_diagnostic_messages`, `lean_multi_attempt`.
- *Not named on screen:* backward functions and region abstractions. The recorded voice doesn't name them; S1-2 shows only their effect for one `&mut` argument (the new value comes back as the result).

### Notation on screen
- **Code is real, short, in JetBrains Mono with ligatures off,** so `->`, `=>`, `:=` and `≤` look as typed; `⦃ ⦄` through the kit's `monoStack` fallback. At most 9 lines in a panel (the lakefile, S5-2).
- **Large numbers** in captions with commas (4,294,967,295; 18,446,744,073,709,551,616; 8,589,934,590).
- **Commands** in terminal sketches with their real flags, exactly as the material writes them; the prompt (`~/my_crate $`, `~/proofs $`) is part of the sketch.
- **Never more than ~3 lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **The Aeneas palette** of the other Aeneas Remotion videos: `products/step-until-stuck/video/src/palette.ts` (`P`) over that project's `kit.tsx` colours (`C`):
  - ground #0a0f1f; cards #151c36 and #1b2444; code and goal panels #0d1328; rules #33406b; text #f1f4ff; dim #9eabd0;
  - **Rust code** orange #ff8a4c;
  - **Lean**: generated code #f1f4ff, keywords violet #b08cff, tactics teal #3fd6c6, specs (`⦃ ⦄` and the postcondition) gold #ffcf5c, types slate #b3bdd8, numerals amber #ff9d4d, attributes (`@[step]`) green #5fe08a, comments dim #9eabd0;
  - **the goal view**: hypotheses #a9b4d4, goal #f6f8ff, thin rule #4a5888, a closed goal's check green #5fe08a;
  - **errors and `fail`** red #ff6b7a, always with a word or ✗, never colour alone.
- **New roles, chosen not to clash:**
  - **LLBC** magenta #f07ad8 (the pivot page, `my_crate.llbc`, the flags that shape it), only in S1–S3;
  - **commands and file names** in terminals and trees: blue #5b9dff;
  - **who writes a file** (S5-1 and after): generated by Aeneas, blue #5b9dff in an even typeset face; yours, gold #ffcf5c with a pen-ruled underline; configuration, slate #b3bdd8;
  - **bureau props** (the order form, the return slip, the dictionary card, the certificate): a paper outline #d8ccb4 at low opacity over a #151c36 card, their text in the role colours. Flat, never textured.
- **The certified seal** is green #5fe08a, the colour of `@[step]`: a proved spec that others can reuse.
- **Type:** Figtree for words, JetBrains Mono (no ligatures) for code.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust card and the Lean card.** One shared look: a #0d1328 code panel with a folded top-right corner and a small language tag at its top-left (*Rust* in orange, *Lean* in violet), with a thin gutter bar in the same colour. Side by side or one above the other, they read as a source text and its translation. First in S0-1 (Rust) and S1-1 (Lean); every code panel after uses this look.
2. **The route strip.** Six numbered stations along a thin line at the bottom of the frame: *1 Rust → LLBC* `charon`, *2 LLBC → Lean* `aeneas`, *3 a Lean project* `lakefile.lean`, *4 a spec* `@[step]`, *5 a proof* `step`, *6 a full build* `lake build`. Built in S0-2; the current station lights at the start of each step (S3-1, S4-1, S5-1, S6-1, S7-1, S7-2), S5-4 adds a small *build once* mark between stations 3 and 4, and S8-1 walks it once more.
3. **The goal view,** in the shared look of the earlier Aeneas videos: a dark panel, hypotheses in a muted tone above a thin rule, the goal in bright text below, a closed goal leaving with a check. Used in S6-5 (main) and small in S7-1.
4. **The input square** for `add_overflow`: `a` along the bottom and `b` up the side, each from 0 to `U32.max`; the diagonal `a.val + b.val = U32.max`; the triangle under it shaded gold, *the sum fits*. First drawn in S0-1; called back in S6-3 (its edge), S6-4 (its far corner and its outline) and S8-1 (a thumbnail).
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the two pause beats only.

### Running examples
- **`add_overflow`**, Rust (*for example*: the obvious source of the Lean the material gives) and its Lean translation (the material's own, line 177):
  ```rust
  pub fn add_overflow(a: u32, b: u32) -> u32 {
      a + b
  }
  ```
  ```lean
  def add_overflow (a : U32) (b : U32) : Result U32 :=
    a + b
  ```
- **The spec and its proof** (lines 179–183), without `#setup_aeneas_simps`:
  ```lean
  @[step]
  theorem add_overflow_spec (a b : U32) (h : a.val + b.val ≤ U32.max) :
    add_overflow a b ⦃ c => c.val = a.val + b.val ⦄ := by
    unfold add_overflow
    step
  ```
- **The proof file's header** (lines 169–172): `import Aeneas`, `import MyCrate.Code.Funs`, `open MyCrate`.
- **The commands** (lines 86, 99, 207): `charon cargo --preset=aeneas --dest-file=my_crate.llbc`; `aeneas -backend lean my_crate.llbc -dest proofs -subdir /MyCrate/Code -split-files -namespace MyCrate`; `cd proofs && lake build`.
- **The project tree and `lakefile.lean`** (lines 122–135, 145–153).
- **`incr`** (S1-2, *for example*; the old outline's corrected version of the overview's example): `fn incr(x: &mut u32) { *x += 1; }` and `def incr (x : U32) : Result U32 := x + 1#u32`.
- **`add3`** (S6-6, *for example*): a caller of `add_overflow`, from the old deck.

### Pause beats (4 s countdown ring each)
1. **S1.4, four billion plus half a billion.** *What does add_overflow give for four billion, and five hundred million?* *(It fails. The true sum is four and a half billion, and that's more than `U32.max`, which is about four point three billion. So the addition fails, and the whole function fails with it. Exactly: 4,500,000,000 > 4,294,967,295, by 205,032,705.)*
2. **S6.4, could you drop `h`?** *Could you drop the hypothesis h, and prove that add_overflow always succeeds?* *(No. Take `a` and `b` both equal to `U32.max`. Their sum, 8,589,934,590, doesn't fit, so the addition fails, and there's no result `c` at all. The claim is false for those inputs, and false things can't be proved. The hypothesis is exactly the condition under which the function works.)*

---

## S0. Cold open (~1.0 min) *[lines 70–72; road map from lines 74–219]*

**S0.1: A promise about a Rust function**
- A tiny Rust function that adds two `u32`s (*for example*):
  ```rust
  pub fn add_overflow(a: u32, b: u32) -> u32 {
      a + b
  }
  ```
- A promise about it in plain words: if the sum fits in a `u32`, it returns the sum, and it never panics.
- Tests check a handful of the 18,446,744,073,709,551,616 input pairs; a proof covers every one.
- The video's aim: a first checked proof about real Rust code, with Aeneas.

*Voiceover (recorded, F01, 32.00 s; cues s1 5.28 · s2 12.56 · s3 21.60):*
> Here's a tiny Rust function. It adds two unsigned thirty-two-bit numbers. {s1} And here's a promise about it: if the sum fits in a u-thirty-two, it returns the sum, and it never panics. {s2} Tests can check that promise on a handful of inputs. But there are more than eighteen quintillion pairs of inputs, and the tests only ever see a few. {s3} A proof covers every one of them. This video shows how to get one, for real Rust code, with a tool called Aeneas: from your crate, to a first checked proof.

*Animation, slide S0-1 · A promise about a Rust function*
- On "Rust" (0.88 s) the Rust card (recurring 1) sets in on the left with `add_overflow`, tagged *for example*; on "adds" (2.40 s) `a + b` takes an orange underline; on "unsigned" (2.96 s) both `u32` light slate.
- s1 (5.28 s): on "promise" (5.92 s) a note card (*illustration*) clips under the Rust card and the promise writes itself in three phrases: on "fits" (7.68 s) *if the sum fits in a u32,*; on "returns" (9.44 s) *it returns the sum,*; on "never" (11.20 s) *and never panics.*
- **The device: the input square (recurring 4).** s2 (12.56 s): on the right the square draws, `a` along the bottom and `b` up the side, each to `U32.max`; the diagonal draws and the triangle under it shades faint gold, *the sum fits*. On "handful" (14.44 s) six small blue pinpricks land in it one by one, *tests (for example)*. On "eighteen" (16.56 s) a counter under the square counts up to `18,446,744,073,709,551,616 pairs`, done by "inputs," (18.40 s). On "few." (20.88 s) the pinpricks pulse once, tiny against the square.
- s3 (21.60 s): on "covers" (22.40 s) one sweep crosses the whole square from the origin outwards: the triangle fills solid gold, *returns the sum*, and the rest takes a dim slate wash, *doesn't fit: the promise says nothing*; the pinpricks vanish into it. On "Aeneas:" (28.40 s) the word *Aeneas* sets under the Rust card; nothing else moves to the end.

**S0.2: Title and road map**
- The title, *Rust In, Proof Out*.
- Six steps, in three groups: Charon turns the crate into an intermediate form and Aeneas turns that into Lean; a Lean project around the code; a spec, a proof and a full build.
- Before the steps: what Aeneas actually does.

*Voiceover (recorded, F02, 25.52 s; cues s1 4.56 · s2 12.68 · s3 15.60):*
> Rust In, Proof Out. Getting there takes six steps. {s1} First, a tool called Charon turns your Rust crate into an intermediate form, and Aeneas turns that into Lean code. {s2} Then you wrap that code in a Lean project. {s3} And then you state what a function does, you prove it, and you build the whole thing to confirm it. But before the steps, a minute on what Aeneas actually does.

*Animation, slide S0-2 · Title and road map*
- **The device: the title as a facing-page spread.** On "In," (0.40 s) a left page sets in with *Rust In,* in orange; on "Proof" (0.72 s) the facing right page with *Proof Out.* in bright white, the fold between them a thin rule: source and translation.
- On "six" (3.32 s) the spread lifts to the upper third and the route strip (recurring 2) draws along the bottom: six empty station marks on a line.
- s1 (4.56 s): on "Charon" (5.92 s) station 1 fills, *Rust → LLBC* with `charon`; on "Aeneas" (9.72 s) station 2, *LLBC → Lean* with `aeneas`.
- s2 (12.68 s): on "project." (14.56 s) station 3, *a Lean project* with `lakefile.lean`.
- s3 (15.60 s): on "state" (16.52 s) station 4, *a spec* with `@[step]`; on "prove" (18.28 s) station 5, *a proof* with `step`; on "build" (19.40 s) station 6, *a full build* with `lake build`. On "before" (21.84 s) a small gold marker settles just before station 1, *first: what Aeneas does*; nothing moves after.

---

## S1. What Aeneas does (~2.1 min) *[Overview lines 230–269, 273–293, 338–360, 440–453; context only]*

**S1.1: A pipeline**
- Rust code goes in at one end. Charon, a plugin for the Rust compiler, reads the crate and writes it out as LLBC, Low-Level Borrow Calculus: the program with every borrow made explicit.
- Aeneas reads the LLBC and writes pure functional code. It can target several proof assistants (F\*, Coq, HOL4); Lean is the most mature.
- You stand at the end: you write down what each function should do, and prove that it does.

*Voiceover (recorded, F03, 31.92 s; cues s1 4.40 · s2 16.96 · s3 26.00):*
> Aeneas is a pipeline. Your Rust code goes in at one end. {s1} Charon, a plugin for the Rust compiler, reads your crate and writes it out as L-L-B-C, short for Low-Level Borrow Calculus: your program, with every borrow made explicit. {s2} Then Aeneas reads the L-L-B-C and writes pure functional code. It can target several proof assistants, but Lean is the most mature. {s3} And you stand at the end, writing down what each function should do, and proving that it does.

*Animation, slide S1-1 · A pipeline*
- On "Rust" (2.24 s) a Rust card (recurring 1), `lib.rs`, sets in at the far left; on "goes" (2.88 s) it slides one step right.
- **The device: a relay translation through a pivot language.** s1 (4.40 s): a desk (*illustration*: a flat desk with a slot and a lamp, no figure) sets in, labelled *Charon · a plugin for the Rust compiler*. On "reads" (7.04 s) the Rust card slides into its slot; on "L-L-B-C," (9.12 s) a magenta page comes out the far side, `my_crate.llbc` (*sketch*), with a small tag *pivot*; on "Low-Level" (11.52 s) the tag opens to *Low-Level Borrow Calculus*. On "borrow" (15.20 s) small magenta brackets close round each borrow in the page's lines, one after another, until every one is marked by "explicit." (15.84 s).
- s2 (16.96 s): a second desk, *Aeneas*. On "reads" (17.84 s) the pivot page slides into it; on "pure" (20.08 s) a Lean card (recurring 1) comes out, *pure functional code*. On "several" (22.56 s) three faint pages fan out behind it, *F\*, Coq, HOL4*; on "mature." (25.00 s) they dim back and the Lean card stays in front.
- s3 (26.00 s): on "end," (27.12 s) a blank gold card sets beside the Lean card; on "writing" (27.84 s) a gold line writes on it, *what each function should do*; on "proving" (30.56 s) a thin green rule joins it to the Lean card.

**S1.2: References become values**
- A Rust function that adds one through a mutable reference, and its Lean translation (both *for example*):
  ```rust
  fn incr(x: &mut u32) {
      *x += 1;
  }
  ```
  ```lean
  def incr (x : U32) : Result U32 :=
    x + 1#u32
  ```
- In Lean, `x` comes in as a plain value and the new value goes back out as the result: the reference is gone.
- This works because Rust's borrow checker lets only one place change `x` at a time. So there is no heap to model and no pointers to reason about: the proof only ever sees values.

*Voiceover (recorded, F04, 33.04 s; cues s1 6.96 · s2 13.12 · s3 21.20):*
> Why can Rust be turned into pure code at all? Take a function that adds one through a mutable reference. {s1} In Lean, it becomes a function that takes x as a plain value, and gives back the new value. {s2} The reference is gone. What came in by reference goes in as a value, and the change comes back out as the result. {s3} This works because Rust's borrow checker lets only one place change x at a time. So there's no heap to model, and no pointers to reason about. The proof only ever sees values.

*Animation, slide S1-2 · References become values*
- On "function" (3.76 s) the Rust card with `incr` sets in on the left (*for example*), and under it a memory sketch (*sketch*): one cell holding `x`. On "reference." (5.92 s) an orange arrow draws from `&mut` to the cell.
- s1 (6.96 s): on "Lean," (7.32 s) the Lean card with `incr` sets in on the right (*for example*); on "plain" (10.16 s) `(x : U32)` lights slate; on "new" (12.00 s) `Result U32` takes an amber outline, *the new value*.
- **The device: the pointer arrow retracting into its value.** s2 (13.12 s): on "gone." (14.08 s) the orange arrow pulls back into the cell, and the cell's contents slide along a path into `(x : U32)`. On "value," (17.44 s) a caption under the path, *goes in as a value*; on "result." (20.32 s) a chip `x + 1` slides out of `Result U32` and settles where the cell was, *comes back as the result*.
- s3 (21.20 s): on "borrow" (22.80 s) a single orange handle sits on the cell; on "one" (24.32 s) a second dashed arrow reaches for it and stops short with a red ✗, *one at a time*. On "heap" (27.36 s) the memory sketch fades; on "pointers" (28.64 s) the last arrow stub fades with it; on "values." (32.16 s) only the two value chips remain.

**S1.3: Result: ok or fail**
- Rust programs can go wrong at run time, so every translated function returns a `Result`: `ok v` means it worked, with the value `v`; `fail` means something went wrong (a panic, an overflow, an index out of bounds, a division by zero).
- A `u32` becomes a `U32`: a number from 0 up to `U32.max`, a little over four billion (4,294,967,295). `.val` gives the plain number inside.
- An addition that would go past the maximum doesn't wrap around: it fails.

*Voiceover (recorded, F05, 38.80 s; cues s1 6.24 · s2 20.88):*
> There's one more thing the translation has to capture: Rust programs can go wrong at run time. {s1} So every translated function returns a Result. Ok v means it worked, with the value v. Fail means something went wrong: a panic, an overflow, an index out of bounds, a division by zero. {s2} Integers are checked too. A u-thirty-two becomes a U-thirty-two, which holds a number from zero up to U-thirty-two dot max, a little over four billion. Dot val gives you the plain number inside. And an addition that would go past the maximum doesn't wrap around. It fails.

*Animation, slide S1-3 · Result: ok or fail*
- On "wrong" (4.56 s) the Lean `add_overflow` card sets in, and `a + b` takes a faint red underline.
- **The device: a return slip with two boxes.** s1 (6.24 s): on "Result." (8.64 s) a return slip (*illustration*) pins under the card's `: Result U32`, with two boxes. On "Ok" (9.76 s) the first box fills: `ok v`, gold, *it worked, with value v*. On "Fail" (13.60 s) the second box fills: `fail`, red, and its reasons write into it one at a time: on "panic," (16.00 s) *a panic*; on "overflow," (16.80 s) *an overflow*; on "index" (17.84 s) *an index out of bounds*; on "division" (19.40 s) *a division by zero*.
- s2 (20.88 s): on "u-thirty-two" (22.72 s) an orange `u32` chip sets beside the slip; on "U-thirty-two," (24.48 s) it turns into a slate `U32` chip. On "zero" (26.72 s) a band opens under it from `0`; on "max," (28.80 s) its far end is labelled `U32.max = 4,294,967,295`. On "val" (31.60 s) the chip opens like a box and shows a plain number inside, *.val*.
- On "past" (35.44 s) an arrow runs along the band and past its end; on "wrap" (36.92 s) a dashed arc draws from the end back round to `0` and is struck through in red, *no wrap-around*; on "fails." (38.32 s) the slip's `fail` box ticks.

**S1.4: Pause: four billion plus half a billion** *(pause beat 1)*
- Question: what does `add_overflow` give for `a` = 4,000,000,000 and `b` = 500,000,000?
- Answer: it fails. The true sum is 4,500,000,000, more than `U32.max` (4,294,967,295, about four point three billion), so the addition fails, and the whole function fails with it.

*Voiceover (recorded, F06, 23.40 s; cues s1 10.68; pause 6.69–10.68):*
> So here's one to try. What does add-overflow give for four billion, and five hundred million? `<gap 4>` {s1} It fails. The true sum is four and a half billion, and that's more than U-thirty-two dot max, which is about four point three billion. So the addition fails, and the whole function fails with it.

*Animation, slide S1-4 · Pause: four billion plus half a billion*
- On "try." (1.04 s) a gold question card sets in: `add_overflow a b` with `a = 4,000,000,000` and `b = 500,000,000` beneath it; on "million?" (6.08 s) *= ?* appears after it.
- Pause, 6.69–10.68 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: two bars end to end against a ceiling.** s1 (10.68 s): on "fails." (10.92 s) a red `fail` tile replaces the *?*. On "sum" (12.44 s) two bars lay down end to end under the card, to scale: `a`, 4,000,000,000, and `b`, 500,000,000; on "half" (13.64 s) the total reads *4,500,000,000*. On "max," (16.44 s) a vertical gold line drops across the bars at `U32.max`; on "four" (17.88 s) it is labelled *4,294,967,295, about 4.3 billion*, and the part of `b` past the line turns red, *205,032,705 too many*.
- On "addition" (19.88 s) the card's `a + b` (shown under the call as its body) turns red; on "function" (21.92 s) the red spreads up to the whole `add_overflow a b`.

---

## S2. What you need (~0.4 min) *[lines 74–79]*

**S2.1: Four tools**
- Lean, at exactly the version that Aeneas is built against.
- Charon, which reads Rust; Aeneas itself, which writes Lean.
- If an AI agent is doing the proof work: lean-lsp-mcp, an MCP server that gives the agent the same live feedback a person gets from the Lean editor plugin.

*Voiceover (recorded, F07, 24.48 s; cues s1 2.96 · s2 6.96 · s3 9.36 · s4 12.16):*
> To follow along, you need four tools. {s1} Lean, at exactly the version that Aeneas is built against. {s2} Charon, which reads Rust. {s3} Aeneas itself, which writes Lean. {s4} And, if an AI agent is doing the proof work, an M-C-P server called lean-L-S-P-M-C-P. It gives the agent the same live feedback that a person gets from the Lean editor plugin.

*Animation, slide S2-1 · Four tools*
- On "four" (1.52 s) four empty card outlines set in a row.
- **The device: language-pair badges, like an interpreter's.** s1 (2.96 s): the first card fills, *Lean*; on "exactly" (3.96 s) a small version tag hangs from it; on "Aeneas" (5.20 s) a second tag, *Aeneas is built with*, slides up beside it and the two tags snap together edge to edge, *same version*.
- s2 (6.96 s): the second card, *Charon*; on "reads" (8.08 s) its badge flips in, *Rust → LLBC* (orange to magenta).
- s3 (9.36 s): the third card, *Aeneas*; on "writes" (10.88 s) its badge, *LLBC → Lean* (magenta to violet).
- s4 (12.16 s): the fourth card, dashed, *lean-lsp-mcp*; on "agent" (13.52 s) its badge, *for AI agents*; on "M-C-P" (15.52 s) *an MCP server*. On "same" (20.64 s) a thin line runs from it to a small label below the row; on "person" (22.16 s) the label fills, *people: the Lean editor plugin*, and the line reads *same live feedback*.

---

## S3. Step 1: Rust to LLBC (~0.9 min) *[lines 81–94]*

**S3.1: Step 1: charon cargo**
- In the crate root, where `Cargo.toml` lives:
  ```
  charon cargo --preset=aeneas --dest-file=my_crate.llbc
  ```
- `charon cargo` builds the crate the usual way, with Charon inside the compiler; `--preset=aeneas` picks the settings Aeneas expects; `--dest-file` says where to write.
- Out comes one file, `my_crate.llbc`: the whole crate, as data, ready for Aeneas.

*Voiceover (recorded, F08, 28.16 s; cues s1 8.96 · s2 14.48 · s3 17.92 · s4 20.88):*
> Step one: Rust to L-L-B-C. Go to the root of your crate, where Cargo dot toml lives, and run Charon. {s1} Charon cargo builds your crate the usual way, with Charon riding along inside the compiler. {s2} The aeneas preset picks the settings that Aeneas expects. {s3} And dest-file says where to write the result. {s4} Out comes one file, my-crate dot L-L-B-C: your whole crate, as data, ready for Aeneas.

*Animation, slide S3-1 · Step 1: charon cargo*
- On "one:" (0.40 s) station 1 of the route strip (recurring 2) lights. On "root" (4.48 s) a terminal (*sketch*) sets in at `~/my_crate $`, with the crate's files listed dim beside it: `Cargo.toml`, `src/lib.rs`, `src/parse.rs`, `src/util.rs` (*for example*); on "Cargo" (5.84 s) `Cargo.toml` lights. On "Charon." (7.92 s) the command types out in full.
- s1 (8.96 s): a blue bracket under `charon cargo`, *build the crate through Charon*; on "inside" (13.08 s) a small box `rustc` sets under it with a magenta *Charon* tag inside its edge.
- s2 (14.48 s): on "preset" (15.04 s) a magenta bracket under `--preset=aeneas`, *the settings Aeneas expects*. s3 (17.92 s): on "dest-file" (18.16 s) a bracket under `--dest-file=my_crate.llbc`, *where to write*.
- **The device: the crate shrink-wrapped into one file. `shrinkwrap`, the video's only one.** s4 (20.88 s): on "file," (21.76 s) the dim file list gathers into one bundle and the shrinkwrap pulls a film tight round it over about 1.8 s, so the separate files press into one flat shape; by "L-L-B-C:" (23.60 s) the effect is off and the shape is a single magenta file, `my_crate.llbc`. On "data," (26.36 s) it is captioned *your whole crate, as data*; on "Aeneas." (27.32 s) a short arrow points from it towards station 2.

**S3.2: Three Charon flags**
- `--exclude=<path>` leaves an item out entirely, for example debug formatting (`core::fmt::Debug::fmt`), which a proof never needs.
- `--opaque=<path>` keeps an item's name and type but not its body: callers can still use it, and you describe what it does yourself.
- `--translate-all-methods` brings along every method of every trait implementation.

*Voiceover (recorded, F09, 24.48 s; cues s1 2.72 · s2 9.76 · s3 17.76):*
> Three Charon flags come up often. {s1} Exclude leaves an item out entirely: debug formatting, for example, which a proof never needs. {s2} Opaque keeps an item's name and type, but not its body. Callers can still use it, and you describe what it does yourself. {s3} And translate-all-methods brings along every method of every trait implementation, so none is left out.

*Animation, slide S3-2 · Three Charon flags*
- On "flags" (0.88 s) a manuscript page (*illustration*) sets in, listing a crate's items as short Rust signatures (*for example*): `impl fmt::Debug for Point { fn fmt(…) }`, `fn read_config(path: &str) -> Config { … }`, `impl Shape for Square { fn area(…) fn perimeter(…) }`, `pub fn add_overflow(…)`.
- s1 (2.72 s): a magenta chip `--exclude` sets in the margin; on "entirely:" (4.64 s) the `Debug` item is struck through with an editor's delete mark and lifts off the page, and the lines below close up; on "debug" (5.84 s) the lifted item shows its path, `core::fmt::Debug::fmt`, and fades.
- **The device: blinds drawn over a body. `venetianBlinds`, the video's only one.** s2 (9.76 s): a chip `--opaque`; on "name" (11.56 s) the signature line `fn read_config(path: &str) -> Config` lights; on "body." (13.12 s) the blinds close slat by slat over the body below it, about 1.5 s, leaving the signature line open. On "Callers" (14.00 s) a short call `read_config(…)` from another item draws an arrow that still reaches the signature; on "describe" (15.76 s) a blank gold note clips beside the closed body, *you describe what it does*.
- s3 (17.76 s): a chip `--translate-all-methods`; on "every" (20.48 s) both methods of `impl Shape for Square` light, the dimmer one brightening to match; on "none" (23.36 s) a bracket closes round them both.

---

## S4. Step 2: LLBC to Lean (~1.3 min) *[lines 96–115; Overview lines 424–438, 523–535]*

**S4.1: Step 2: aeneas**
- One `aeneas` command:
  ```
  aeneas -backend lean my_crate.llbc -dest proofs -subdir /MyCrate/Code -split-files -namespace MyCrate
  ```
- `-backend lean` says which language to write; `-dest` and `-subdir` say where (`proofs/MyCrate/Code/`); `-split-files` puts the types, the functions and the templates in separate files instead of one big file; `-namespace` puts every name under `MyCrate`, so none clash with yours.

*Voiceover (recorded, F10, 27.28 s; cues s1 6.88 · s2 10.00 · s3 16.00 · s4 22.40):*
> Step two: L-L-B-C to Lean. One aeneas command does it. {s1} Backend lean says which language to write. {s2} Dest and subdir say where: here, proofs, slash My Crate, slash Code. {s3} Split-files puts the types, the functions, and the templates in separate files, instead of one big file. {s4} And namespace puts every name under My Crate, so none of them clash with yours.

*Animation, slide S4-1 · Step 2: aeneas*
- On "two:" (0.40 s) station 2 of the route strip lights. On "command" (5.68 s) a terminal (*sketch*) types the command over three lines (`\` continuations), and under it an empty translation order (*illustration*) with four fields: *Target language*, *Deliver to*, *Files*, *Names*.
- **The device: a translation order filled in from the command.** s1 (6.88 s): `-backend lean` lights blue; on "language" (8.56 s) it lifts out of the terminal and drops into *Target language*: `Lean`.
- s2 (10.00 s): `-dest proofs -subdir /MyCrate/Code` lights; on "proofs," (13.04 s) *Deliver to* reads `proofs/`; on "Code." (15.04 s) it extends to `proofs/MyCrate/Code/`.
- s3 (16.00 s): `-split-files` lights; on "separate" (19.68 s) *Files* fills with three small page icons, *types · functions · templates, separately*.
- s4 (22.40 s): `-namespace MyCrate` lights; on "under" (24.32 s) *Names* reads `MyCrate.…`; on "clash" (26.08 s) a sample `MyCrate.add_overflow` sits beside a plain `add_overflow` of yours, a clear gap between them.

**S4.2: What lands in Code/**
- `Types.lean`: your Rust structs and enums, as Lean types. `Funs.lean`: your functions, each returning a `Result`.
- Two templates, `TypesExternal_Template.lean` and `FunsExternal_Template.lean`, hold stubs: one for each type or function that Aeneas couldn't translate, like a call into C, or the insides of the standard library. Those are yours to finish.
- Without `-split-files`, all of this would come out as a single file.

*Voiceover (recorded, F11, 27.12 s; cues s1 2.24 · s2 11.60 · s3 23.52):*
> Here's what lands in that folder. {s1} Types dot lean holds your Rust structs and enums, as Lean types. Funs dot lean holds your functions, each one returning a Result. {s2} And two template files hold stubs: one for each type or function that Aeneas couldn't translate, like a call into C, or the insides of the standard library. Those are yours to finish. {s3} Without split-files, all of this would come out as a single file.

*Animation, slide S4-2 · What lands in Code/*
- On "folder." (1.20 s) a folder label `proofs/MyCrate/Code/` sets in at the top left.
- s1 (2.24 s): on "Types" (2.24 s) a Lean page `Types.lean` sets in under it, *structs and enums, as Lean types*; on "Funs" (7.28 s) a second page `Funs.lean`, *functions*; on "Result." (10.64 s) a `Result` on that page lights slate.
- **The device: words left untranslated, with a translator's note.** s2 (11.60 s): on "template" (12.00 s) two dashed pages set in, `TypesExternal_Template.lean` and `FunsExternal_Template.lean`, each with a few bracketed gaps `[ … ]` in its lines. On "translate," (16.96 s) each gap gets a small footnote mark and a translator's note at the page foot, *no translation*; on "C," (18.72 s) one note reads *a call into C*; on "library." (20.64 s) another, *standard-library internals*. On "yours" (22.08 s) a gold tag hangs on both pages, *yours to finish*.
- s3 (23.52 s): on "single" (26.24 s) a dim ghost of the four pages slides together into one page beside them, *without -split-files: one file*; the real four stay apart.

**S4.3: The function, translated**
- The Rust from the start, on top; its Lean translation underneath. Same name, same arguments; each `u32` becomes a `U32`.
- The return type has changed: `Result U32`. The Lean says out loud what the Rust left unsaid: this addition might fail.
  ```lean
  def add_overflow (a : U32) (b : U32) : Result U32 :=
    a + b
  ```

*Voiceover (recorded, F12, 22.08 s; cues s1 3.20 · s2 8.48 · s3 11.92):*
> And here's the function from the start, translated. {s1} The Rust on top, the Lean underneath. Same name, same arguments. {s2} Each u-thirty-two becomes a U-thirty-two. {s3} But the return type has changed: it's now Result U-thirty-two. The Lean version says out loud what the Rust left unsaid: this addition might fail.

*Animation, slide S4-3 · The function, translated*
- On "function" (0.56 s) the Rust card from S0-1 slides in at the top; on "translated." (2.00 s) the Lean card sets in under it, the two as one source page and its translation.
- **The device: word-alignment links, with one word added in translation.** s1 (3.20 s): on "Same" (6.32 s) a thin link draws from the Rust `add_overflow` down to the Lean `add_overflow`; on "arguments." (7.52 s) links from `a` and `b` to `a` and `b`, and from the body's `a + b` to `a + b`.
- s2 (8.48 s): on "u-thirty-two" (8.88 s) slate links run from each `u32` to its `U32`.
- s3 (11.92 s): on "return" (12.28 s) a link runs from `-> u32` to the `U32` inside `Result U32`; on "Result" (14.56 s) `Result` alone has no link: it lights gold with a margin mark, *added in translation*. On "unsaid:" (19.12 s) a caption under the pair, *the Rust leaves this unsaid:*; on "fail." (21.36 s) it completes, *this addition might fail*.

---

## S5. Step 3: a Lean project (~1.6 min) *[lines 117–162; Overview lines 424–438, 589–650]*

**S5.1: Step 3: the project folder**
- A Lean project in the `proofs` folder:
  ```
  proofs/
  ├── lakefile.lean
  ├── lean-toolchain
  ├── MyCrate.lean
  └── MyCrate/
      ├── Code/
      │   ├── Types.lean
      │   ├── Funs.lean
      │   ├── FunsExternal.lean
      │   └── TypesExternal.lean
      ├── Spec/
      │   └── Basic.lean
      └── Properties/
          └── Basic.lean
  ```
- At the top: the lakefile (how to build), `lean-toolchain` (which Lean to use), `MyCrate.lean` (imports everything). `Code/` holds what Aeneas generated; `Spec/` (plain specifications) and `Properties/` (proofs) hold your own work.

*Voiceover (recorded, F13, 27.76 s; cues s1 5.68 · s2 16.88 · s3 21.16):*
> Step three: a Lean project around the code. It lives in the proofs folder. {s1} At the top: a lakefile, which says how to build; a lean-toolchain file, which says which Lean to use; and My Crate dot lean, which imports everything. {s2} Inside My Crate, the Code folder holds what Aeneas generated. {s3} And two folders hold your own work: Spec, for plain specifications, and Properties, for your proofs.

*Animation, slide S5-1 · Step 3: the project folder*
- On "three:" (0.40 s) station 3 of the route strip lights. On "proofs" (4.40 s) the tree's root row, `proofs/`, sets in at the left.
- **The device: two inks, typeset for what Aeneas writes and pen-ruled for yours.** s1 (5.68 s): the configuration rows write in slate: on "lakefile," (6.80 s) `lakefile.lean`, *how to build*; on "lean-toolchain" (9.44 s) `lean-toolchain`, *which Lean*; on "My" (13.44 s) `MyCrate.lean`, *imports everything*; on "everything." (15.76 s) thin import lines fan from `MyCrate.lean` down into the space where `MyCrate/` will be.
- s2 (16.88 s): on "Code" (18.32 s) `MyCrate/Code/` sets in, and under it `Types.lean` and `Funs.lean` type themselves in an even blue face, letter by letter; `FunsExternal.lean` and `TypesExternal.lean` sit dim gold under them. On "generated." (20.00 s) a small blue tag on the blue rows, *written by Aeneas*.
- s3 (21.16 s): on "Spec," (23.44 s) `Spec/Basic.lean` writes in gold and a pen stroke rules under it, *your specifications*; on "Properties," (26.20 s) `Properties/Basic.lean` the same, *your proofs*.

**S5.2: Toolchain and lakefile**
- `lean-toolchain` is copied straight from Aeneas (`backends/lean/lean-toolchain`). Lean libraries are compiled for one exact Lean version, so the project has to use the same one as the Aeneas library.
- `lakefile.lean` requires Aeneas from its folder on your disk:
  ```lean
  import Lake
  open Lake DSL

  require aeneas from "/path/to/aeneas/backends/lean"

  package «my-crate» {}

  @[default_target]
  lean_lib «MyCrate»
  ```
- That one line brings in everything the generated code needs: `U32`, `Result`, and the tactics.

*Voiceover (recorded, F14, 24.56 s; cues s1 2.32 · s2 13.12 · s3 17.04):*
> Two of those files need care. {s1} The lean-toolchain file is copied straight from Aeneas. Lean libraries are compiled for one exact Lean version, so your project has to use the same one as the Aeneas library. {s2} And the lakefile requires Aeneas, from its folder on your disk. {s3} That one line brings in everything the generated code needs: U-thirty-two, Result, and the tactics you'll prove with.

*Animation, slide S5-2 · Toolchain and lakefile*
- On "care." (1.36 s) the tree from S5-1 shrinks to the left edge and its rows `lean-toolchain` and `lakefile.lean` light.
- **The device: a carbon copy laid over its original until the two lines coincide.** s1 (2.32 s): Aeneas's file sets in at the upper left, `aeneas/backends/lean/lean-toolchain`, one line, `leanprover/lean4:v4.…` (the version left out on purpose, Appendix D). On "copied" (3.84 s) a carbon copy slides off it to the right, `proofs/lean-toolchain`. On "exact" (7.68 s) the Aeneas library's own label sets in below, *built with* and the same line; on "same" (11.00 s) the copy slides down over it, the two lines coincide and the doubled outline goes crisp, *same Lean as the Aeneas library*.
- s2 (13.12 s): the lakefile panel (Lean card) sets in on the right; on "requires" (14.24 s) the `require aeneas from …` line lights; on "disk." (16.24 s) a dotted path runs from the line to a small folder icon, `aeneas/backends/lean`.
- s3 (17.04 s): on "brings" (17.96 s) the path carries chips back along it into the project: on "U-thirty-two," (20.88 s) `U32`; on "Result," (22.16 s) `Result`; on "tactics" (23.04 s) a teal chip, *the tactics*.

**S5.3: Templates: copy, then fill in**
- Copy each template to the same name without `_Template`:
  ```
  cp FunsExternal_Template.lean FunsExternal.lean
  cp TypesExternal_Template.lean TypesExternal.lean
  ```
- Why: every time Aeneas runs again, it writes the template files from scratch, but it never touches your copies.
- In the copies, fill in the stubs: a model of each thing Aeneas couldn't translate, saying what it does.

*Voiceover (recorded, F15, 20.88 s; cues s1 1.44 · s2 5.92 · s3 14.00):*
> Now the templates. {s1} Copy each one to the same name, without underscore Template. {s2} Here's why. Every time you run Aeneas again, it writes the template files from scratch. But it never touches your copies. {s3} So in your copies, you fill in the stubs: a model of each thing Aeneas couldn't translate, saying what it does.

*Animation, slide S5-3 · Templates: copy, then fill in*
- On "templates." (0.48 s) `FunsExternal_Template.lean` sets in on the left as the top sheet of a pad of identical dashed sheets, its stub lines bracketed gaps.
- s1 (1.44 s): on "each" (2.00 s) a copy peels off the pad and slides to the right; on "without" (3.96 s) its name loses `_Template` letter by letter, leaving `FunsExternal.lean` (gold). A dim second row repeats it for `TypesExternal_Template.lean` → `TypesExternal.lean`.
- **The device: a tear-off pad of fresh templates, and your copy left alone.** s2 (5.92 s): on "again," (8.40 s) a blue *aeneas* run mark sweeps across from the left; on "scratch." (10.72 s) the pad's top sheet tears away and the fresh blank sheet under it takes its place. On "never" (12.08 s) the sweep stops short of your copy, which has not moved; on "copies." (13.24 s) a small note under it, *left alone*.
- s3 (14.00 s): on "fill" (15.44 s) the copy's bracketed gaps begin to fill with gold lines (*for example*); on "model" (17.00 s) the first reads `-- your model of it`; on "translate," (18.96 s) a footnote ties it back to the translator's note of S4-2, *what Aeneas couldn't translate*; on "does." (20.24 s) the last gap fills.

**S5.4: Build once, before proving**
- Before proving anything, build once: in the proofs folder, `lake build`.
- If it succeeds, the generated code compiles against Aeneas, and the setup is right.
- Every dependency is now compiled, so the editor can answer quickly from here on. The long build happens once, now, not in the middle of a proof.

*Voiceover (recorded, F16, 22.00 s; cues s1 3.68 · s2 12.56):*
> Before you prove anything, build once. {s1} In the proofs folder, run lake build. If it succeeds, the generated code compiles against Aeneas, and your setup is right. {s2} And every dependency is now compiled, so the editor can answer quickly from here on. The long build happens once, now, and not in the middle of a proof.

*Animation, slide S5-4 · Build once, before proving*
- On "once." (2.56 s) a small blue *build once* mark drops onto the route strip between stations 3 and 4.
- s1 (3.68 s): a terminal (*sketch*) at `~/proofs $`; on "lake" (5.60 s) `lake build` types; on "succeeds," (7.28 s) a green ✓ line, *build succeeded* (*sketch*). On "compiles" (9.28 s) two blocks draw under it, `Aeneas library` and `MyCrate/Code`, joined by a line; on "right." (11.76 s) small ✓ marks land on the `lakefile.lean` and `lean-toolchain` rows of the tree at the edge.
- **The device: the dependencies lit warm. `glow`, the video's only one.** s2 (12.56 s): on "dependency" (13.04 s) a row of dependency blocks behind `Aeneas library` (unlabelled, *for example*) lights one after another, each taking a soft warm glow as it compiles, the last done about 1.6 s after "compiled," (14.08 s); the glow then settles to a steady lit colour.
- On "quickly" (16.16 s) a small editor bubble asks `⊢ …` and is answered in a blink. On "long" (18.04 s) a long progress bar labelled *the long build* compresses into the *build once* mark on the strip; nothing moves after.

---

## S6. Step 4: the first spec (~2.8 min) *[lines 164–190; Overview lines 474–551]*

**S6.1: Step 4: the proof file**
- The first spec goes in a file under Properties (`proofs/MyCrate/Properties/Basic.lean`):
  ```lean
  import Aeneas
  import MyCrate.Code.Funs

  open MyCrate
  ```
- `import Aeneas` brings in its definitions and tactics; `import MyCrate.Code.Funs` brings in your translated code; `open MyCrate` lets you write `add_overflow` instead of `MyCrate.add_overflow`.
- Older examples also have `#setup_aeneas_simps` here. It's deprecated: it still works, but prints a warning, so leave it out.

*Voiceover (recorded, F17, 30.48 s; cues s1 5.36 · s2 8.96 · s3 13.76 · s4 20.48):*
> Step four: the first spec. It goes in a file under Properties. {s1} Import Aeneas brings in its definitions and tactics. {s2} Import My Crate dot Code dot Funs brings in your translated code. {s3} And open My Crate lets you write add-overflow, instead of My Crate dot add-overflow. {s4} Older examples also have a line here: hash setup aeneas simps. It's deprecated now. It still works, but it prints a warning, so leave it out.

*Animation, slide S6-1 · Step 4: the proof file*
- On "four:" (0.32 s) station 4 of the route strip lights. On "Properties." (4.16 s) a Lean card opens with the tab `Properties/Basic.lean`, empty.
- s1 (5.36 s): `import Aeneas` types; on "tactics." (7.84 s) a note to its right, *its definitions and tactics*.
- s2 (8.96 s): `import MyCrate.Code.Funs` types; on "translated" (12.24 s) a note, *your translated code*.
- **The device: the namespace prefix sliding off a name.** s3 (13.76 s): `open MyCrate` types. On "add-overflow," (16.00 s) a sample name sets under the file, `MyCrate.add_overflow`; on "instead" (17.40 s) the prefix `MyCrate.` slides left off the name and fades, and `add_overflow` closes up to stand alone.
- s4 (20.48 s): on "Older" (20.48 s) a dim side card sets in at the right, *older examples*, holding `#setup_aeneas_simps`; on "deprecated" (25.76 s) a red tag clips to it, *deprecated*; on "warning," (28.64 s) a dim line under it, *warning: deprecated* (*sketch*). On "leave" (29.68 s) the side card slides out; the file keeps its three lines.

**S6.2: The spec, part by part**
- The spec, read left to right like a sentence:
  ```lean
  @[step]
  theorem add_overflow_spec (a b : U32) (h : a.val + b.val ≤ U32.max) :
    add_overflow a b ⦃ c => c.val = a.val + b.val ⦄ := by
  ```
- The theorem's name, `add_overflow_spec`; for any two `U32` values `a` and `b`; if `a.val + b.val` is at most `U32.max` (if the sum fits); then `add_overflow a b` succeeds with a result `c`, and `c`'s value is `a + b`.

*Voiceover (recorded, F18, 27.36 s; cues s1 4.80 · s2 8.56 · s3 12.60 · s4 20.20):*
> Here is the spec itself. It reads left to right, like a sentence. {s1} The theorem's name: add-overflow-spec. {s2} For any two U-thirty-two values, a and b... {s3} if a dot val plus b dot val is at most U-thirty-two dot max, in other words, if the sum fits... {s4} then add-overflow of a and b succeeds, with a result c, and c's value is a plus b.

*Animation, slide S6-2 · The spec, part by part*
- On "spec" (0.48 s) the spec sets in on a Lean card across the upper half; on "sentence." (3.60 s) an empty ruled line draws under it, labelled at its left *back-translation*.
- **The device: a back-translation, phrase by phrase.** s1 (4.80 s): on "name:" (5.44 s) `add_overflow_spec` lights, and its English drops onto the ruled line: *A fact called add_overflow_spec:*.
- s2 (8.56 s): on "any" (8.72 s) `(a b : U32)` lights slate; *for any two U32 values a and b,* drops in after it.
- s3 (12.60 s): on "if" (12.60 s) `(h : a.val + b.val ≤ U32.max)` lights; on "fits..." (19.20 s) *if the sum fits,* drops in, and a small tag hangs from the `h`, *h: the name of this assumption*.
- s4 (20.20 s): on "succeeds," (22.32 s) `add_overflow a b ⦃ c => … ⦄` lights gold; *add_overflow a b succeeds, with a result c,* drops in; on "value" (25.28 s) `c.val = a.val + b.val` lights and the line ends *and c's value is a + b.*

**S6.3: Reading the brackets, and the bound**
- `f ⦃ x => P x ⦄` means: `f` succeeds, with some value `x`, and `P x` holds. So the claim also says the function doesn't fail.
- The bound is `≤` (at most), not `<`. A sum of exactly `U32.max` still fits, so `≤` is exactly the right condition; a theorem with `<` would still be true, but weaker: it would say nothing about that one case.

*Voiceover (recorded, F19, 33.04 s; cues s1 3.12 · s2 16.16):*
> That last part uses special brackets. {s1} f, then brackets around x arrow P of x, means: f succeeds, with some value x, and P holds of x. So the claim also says that the function doesn't fail. {s2} And notice the bound is at most, not less than. A sum of exactly U-thirty-two dot max still fits, so at most is exactly the right condition. A theorem with less than would still be true, but weaker: it would say nothing about that one case.

*Animation, slide S6-3 · Reading the brackets, and the bound*
- On "brackets." (1.84 s) the `⦃` and `⦄` in the spec (now a strip at the top) light gold.
- **The device: a dictionary entry for the brackets.** s1 (3.12 s): a dictionary card (*illustration*) sets in, its headword `f ⦃ x => P x ⦄` in gold mono. On "succeeds," (8.00 s) sense 1 writes in, *1. f succeeds, with some value x*; on "holds" (11.04 s) sense 2, *2. and P x holds*. On "doesn't" (14.80 s) a usage note in a smaller face, *so it also says: f does not fail*.
- s2 (16.16 s): the card slides left and the input square (recurring 4) returns on the right, as a callback to S0-1. On "most," (17.76 s) the diagonal, where the sum is exactly `U32.max`, redraws solid green, *≤ includes the edge*; on "less" (18.80 s) a dashed copy of it draws just inside, stopping short, *< stops short*. On "exactly" (20.52 s) one point on the diagonal pulses; on "fits," (22.96 s) it takes a small green ✓.
- On "weaker:" (29.76 s) the green edge greys, showing what the `<` version gives up; on "case." (32.32 s) a caption under it, *the `<` spec says nothing here*.

**S6.4: Pause: could you drop h?** *(pause beat 2)*
- Question: could you drop the hypothesis `h`, and prove that `add_overflow` always succeeds?
- Answer: no. With `a` and `b` both `U32.max`, the sum (8,589,934,590) doesn't fit, so the addition fails and there's no result `c` at all. The claim is false for those inputs, and false things can't be proved.
- The hypothesis isn't decoration: it's exactly the condition under which the function works.

*Voiceover (recorded, F20, 32.20 s; cues s1 10.76; pause 6.77–10.76):*
> Here's a question. Could you drop the hypothesis h, and prove that add-overflow always succeeds? `<gap 4>` {s1} No. Take a and b both equal to U-thirty-two dot max. Their sum doesn't fit, so the addition fails, and there's no result c at all. The claim is false for those inputs, and false things can't be proved. The hypothesis isn't decoration. It's exactly the condition under which the function works.

*Animation, slide S6-4 · Pause: could you drop h?*
- On "question." (0.64 s) a gold question card sets in with the spec's first two lines; on "drop" (1.88 s) `(h : a.val + b.val ≤ U32.max)` fades to a dashed outline; on "succeeds?" (5.96 s) the question writes under it, *Could you drop h, and prove that add_overflow always succeeds?*
- Pause, 6.77–10.76 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- s1 (10.76 s): on "No." (10.76 s) a red *No* sets beside the question. On "both" (13.04 s) the input square (recurring 4, callback to S0-1) returns; on "max." (15.00 s) a pin drops into its far corner, `(U32.max, U32.max)`. On "fit," (17.00 s) a label by the pin, *sum 8,589,934,590 > U32.max*; on "fails," (18.80 s) the pin turns red, `fail`; on "c" (20.28 s) a dashed slot for `c` beside it stays empty, *no result c*.
- **The device: `h` traced as a border. `outline`, the video's only one.** On "decoration." (27.80 s) the dashed `h` on the card fills back in; on "condition" (30.00 s) the outline effect traces the gold triangle's border, the two axes and the diagonal, over about 1.4 s, and a label `h` sets on the diagonal: the hypothesis is exactly the region where the function works.

**S6.5: The proof: unfold, step**
- The proof is two lines:
  ```lean
    unfold add_overflow
    step
  ```
- `unfold add_overflow` replaces the name with its body, so the goal is about `a + b` directly: `⊢ (a + b) ⦃ c => c.val = a.val + b.val ⦄`.
- `step` looks up the spec Aeneas already has for adding two `U32` values, checks the overflow condition using `h`, and closes the goal. No goals left: the theorem is proved.

*Voiceover (recorded, F21, 23.52 s; cues s1 2.88 · s2 10.00):*
> Now the proof. Two lines. {s1} Unfold add-overflow replaces the name with its body, so the goal is about a plus b directly. {s2} Then step. It looks up the spec that Aeneas already has for adding two U-thirty-two values, checks the overflow condition using h, and the goal is closed. No goals left: the theorem is proved.

*Animation, slide S6-5 · The proof: unfold, step*
- On "proof." (0.48 s) the whole theorem sets in on a Lean card at the top with its two proof lines, and the goal view (recurring 3) under it: hypotheses `a b : U32` and `h : a.val + b.val ≤ U32.max`, goal `⊢ add_overflow a b ⦃ c => c.val = a.val + b.val ⦄`. On "lines." (1.76 s) the two proof lines light teal.
- **The device: a name replaced by its body, then a side condition met by `h`.** s1 (2.88 s): `unfold add_overflow` brightens. On "replaces" (4.72 s) `add_overflow a b` lifts out of the goal; on "body," (6.00 s) `(a + b)` drops into its place from a small copy of the definition at the side. On "directly." (9.00 s) the goal reads `⊢ (a + b) ⦃ c => c.val = a.val + b.val ⦄`.
- s2 (10.00 s): on "step." (10.48 s) `step` brightens. On "spec" (12.20 s) a small card slides in beside the goal, *Aeneas's spec for U32 addition*. On "overflow" (16.96 s) a side condition appears under the card, *a.val + b.val ≤ U32.max*, and the `h` row slides across to meet it; on "using" (18.00 s) they match and it ticks green.
- On "closed." (19.60 s) the goal leaves with a check; on "No" (20.64 s) the goal view reads `No goals`.

**S6.6: @[step]: specs that compose**
- The step attribute files the theorem in a list that the `step` tactic searches.
- When another function calls `add_overflow`, `step` finds this spec, and the caller's proof uses it without looking inside `add_overflow` again (*for example*):
  ```lean
  def add3 (a b c : U32) : Result U32 := do
    let s ← add_overflow a b
    add_overflow s c
  ```
- Proofs build up from the bottom: prove the small functions once, and every caller gets them for free.

*Voiceover (recorded, F22, 24.00 s; cues s1 4.08 · s2 8.56 · s3 17.84):*
> One more thing about that first line: the step attribute. {s1} It files the theorem away, in a list that the step tactic searches. {s2} So when another function calls add-overflow, step finds this spec, and the caller's proof uses it, without looking inside add-overflow again. {s3} Proofs build up from the bottom: prove the small functions once, and every caller gets them for free.

*Animation, slide S6-6 · @[step]: specs that compose*
- On "attribute." (3.04 s) `@[step]` on the theorem's first line lights green.
- **The device: a certified spec used in place of an unopened body.** s1 (4.08 s): on "files" (4.32 s) the theorem folds down into a small card, `add_overflow_spec`, and a green seal presses onto its corner. On "list" (6.16 s) it slides into a short row of other sealed cards, dim (*U32 addition*, *for example*); on "searches." (7.52 s) a teal `step` marker passes along the row once.
- s2 (8.56 s): the caller `add3` sets in on the right on a Lean card (*for example*). On "calls" (9.68 s) its line `let s ← add_overflow a b` lights; on "finds" (11.92 s) the sealed card lifts from the row and travels to that line; on "uses" (14.16 s) its seal presses onto the line. On "inside" (15.84 s) a closed envelope marked *add_overflow's body* sits beside the line with its flap still down, *not opened*.
- s3 (17.84 s): on "bottom:" (19.12 s) the view pulls back to three tiers: `add_overflow` with its seal at the bottom, `add3` above it, and a dim caller of `add3` above that (*for example*). On "once," (21.28 s) the bottom seal brightens; on "caller" (22.48 s) a copy of it rises to the tier above, then the next, ending by "free." (23.60 s).

---

## S7. Steps 5 and 6: prove, then build (~1.4 min) *[lines 192–219; lean-lsp-mcp tool list, read only]*

**S7.1: Step 5: prove with fast feedback**
- In the editor, Lean shows the current goal and any errors as you type, in well under a second: change a line, look, change it again.
- An AI agent gets the same loop through lean-lsp-mcp: `lean_goal` shows the goal, `lean_diagnostic_messages` shows the errors, `lean_multi_attempt` tries several tactics at once.
- Not a full build after every change: it can take minutes, and it doesn't show the goal.

*Voiceover (recorded, F23, 34.08 s; cues s1 4.16 · s2 13.68 · s3 27.20):*
> Step five is the proving itself, and it should be quick. {s1} In the editor, Lean shows you the current goal and any errors as you type, in well under a second. Change a line, look, change it again. {s2} An AI agent gets the same loop through lean-L-S-P-M-C-P. lean-goal shows the goal, lean-diagnostic-messages shows the errors, and lean-multi-attempt tries several tactics at once. {s3} What you shouldn't do is run a full build after every change. That can take minutes, and it doesn't show you the goal.

*Animation, slide S7-1 · Step 5: prove with fast feedback*
- On "five" (0.48 s) station 5 of the route strip lights.
- **The device: the interpreter's booth, with a live caption strip. `xyTranslate`, the video's only one.** s1 (4.16 s): the editor (Lean card with the proof) sets in on the left, and beside it a booth window: the goal view (recurring 3), small, behind a pane of glass with a headset hook above it (*illustration*). On "type," (8.24 s) a cursor types in the proof. On "second." (9.60 s) a caption strip under the booth starts to run: the goal's states pass through it as the lines change, `⊢ add_overflow a b ⦃ … ⦄`, `⊢ (a + b) ⦃ … ⦄`, `No goals`, carried by `xyTranslate` sideways as live captions, through "Change" (10.56 s) and until "again." (12.92 s), when the strip stops; label *in well under a second*.
- s2 (13.68 s): on "agent" (14.32 s) a second booth sets in on the right, *an AI agent, through lean-lsp-mcp*. On "lean-goal" (18.48 s) a pill `lean_goal`, *the goal*; on "lean-diagnostic-messages" (20.60 s) a pill `lean_diagnostic_messages`, *the errors*; on "lean-multi-attempt" (23.60 s) a pill `lean_multi_attempt`, *several tactics at once*.
- s3 (27.20 s): on "full" (28.92 s) a sealed batch envelope drops in across the bottom, `lake build`, *a full build after every change*, with a small clock face; on "minutes," (31.76 s) the clock's hand creeps round, *minutes*; on "goal." (33.44 s) the envelope's window stays blank, *no goal shown*, and a red rule underlines it.

**S7.2: Done means zero and zero**
- A proof is done when there are zero errors and zero `sorry` (`sorry` is Lean's placeholder for a proof you haven't written yet).
- That counts everything the proof relies on: a template stub never filled in is a hole too, even if your own file is clean.
- Step 6: one last `lake build` of the whole project:
  ```
  cd proofs && lake build
  ```

*Voiceover (recorded, F24, 24.00 s; cues s1 1.92 · s2 9.84 · s3 18.40):*
> So when is a proof done? {s1} When there are zero errors, and zero sorry. Sorry is Lean's placeholder for a proof you haven't written yet. {s2} And that counts everything your proof relies on. A template stub you never filled in is a hole too, even if your own file is clean. {s3} Step six: one last lake build of the whole project, to confirm that it all fits together.

*Animation, slide S7-2 · Done means zero and zero*
- On "done?" (1.36 s) two counters set in side by side, *errors* and *sorry*, blank.
- s1 (1.92 s): on "zero" (3.04 s) the *errors* counter rolls to `0` and turns green; on "zero" (4.56 s) the *sorry* counter does the same. On "placeholder" (7.44 s) a note under it, *sorry: a proof not written yet*.
- **The device: an unfilled stub's long shadow. `longShadows`, the video's only one.** s2 (9.84 s): on "everything" (10.64 s) the chain your proof relies on lays out left to right: `FunsExternal.lean`, `Funs.lean`, `Properties/Basic.lean`, joined by thin lines. On "stub" (13.36 s) one of `FunsExternal.lean`'s lines is still a bracketed gap `[ … ]` (the untranslated word of S4-2). On "hole" (14.64 s) the gap casts a long shadow that stretches, over about 2 s, across `Funs.lean` and onto `Properties/Basic.lean`; on "clean." (16.88 s) your file, clean in itself, sits in the shadow, and the *sorry* counter's green dims to grey with a small mark, *counts this too*.
- s3 (18.40 s): on "six:" (18.88 s) station 6 of the route strip lights; on "lake" (20.24 s) a terminal (*sketch*) types `cd proofs && lake build`; on "together." (23.44 s) a green ✓ line, *the whole project builds*.

**S7.3: The checklist**
- The whole route as a checklist: Charon writes the `.llbc` file without errors; Aeneas writes `Types.lean` and `Funs.lean`.
- The templates are copied and filled in; `lean-toolchain` matches Aeneas.
- `lakefile.lean` requires Aeneas; `lake build` succeeds.
- The first `@[step]` theorem checks; for an agent, the lean-lsp-mcp tools can open and query your files.

*Voiceover (recorded, F25, 26.88 s; cues s1 2.80 · s2 9.44 · s3 13.92 · s4 17.92):*
> Here's the whole route, as a checklist. {s1} Charon writes the L-L-B-C file without errors, and Aeneas writes Types and Funs. {s2} The templates are copied and filled in, and the toolchain matches Aeneas. {s3} The lakefile requires Aeneas, and lake build succeeds. {s4} The first step theorem checks. And, for an agent, the lean-L-S-P-M-C-P tools can open and query your files.

*Animation, slide S7-3 · The checklist*
- **The device: a certificate of accuracy, its lines initialled in pairs.** On "checklist." (1.60 s) a certificate form (*illustration*) sets in with eight ruled lines and a blank initials box at the end of each.
- s1 (2.80 s): on "Charon" (2.80 s) line 1 writes in, *`charon cargo --preset=aeneas` writes `my_crate.llbc`, no errors*, and its box takes a green initial mark; on "Aeneas" (6.80 s) line 2, *`aeneas -backend lean` writes `Types.lean` and `Funs.lean`*.
- s2 (9.44 s): on "copied" (10.28 s) line 3, *the `_Template` files copied and filled in*; on "toolchain" (11.84 s) line 4, *`lean-toolchain` matches Aeneas*.
- s3 (13.92 s): on "lakefile" (14.00 s) line 5, *`lakefile.lean` has `require aeneas from …`*; on "lake" (16.08 s) line 6, *`lake build` succeeds*.
- s4 (17.92 s): on "checks." (19.12 s) line 7, *the first `@[step]` theorem checks*; on "agent," (20.96 s) line 8, *for agents: the `lean-lsp-mcp` tools can open and query your files*, with a small dim tag *agents only*. Nothing moves after.

---

## S8. Outro (~0.5 min)

**S8.1: Rust in, proof out**
- The route: Charon turns Rust into LLBC; Aeneas turns LLBC into Lean; a Lean project, pinned to the same Lean, holds it; you state what a function does, and `step` proves it, until there are no errors and no `sorry`.
- What you get: a checked fact about the real Rust function, for every input there is, and a spec the next proof up can reuse.
- *Rust in, proof out.*

*Voiceover (recorded, F26, 28.64 s; cues s1 18.56 · s2 26.80):*
> So that's the route. Charon turns Rust into L-L-B-C. Aeneas turns L-L-B-C into Lean. A Lean project, pinned to the same Lean, holds it. You state what a function does, and step proves it, until there are no errors and no sorry. {s1} And what you get is a checked fact about the real Rust function, for every input there is, and a spec the next proof up can reuse. {s2} Rust in, proof out.

*Animation, slide S8-1 · Rust in, proof out*
- The route strip (recurring 2) rises from the bottom to the middle, full width, each station dim. On "Charon" (1.68 s) station 1 lights; on "Aeneas" (5.20 s) station 2; on "project," (9.28 s) station 3, with *pinned to the same Lean* under it; on "state" (12.88 s) station 4; on "step" (14.56 s) station 5; on "sorry." (17.68 s) station 6, with *0 errors · 0 sorry*.
- **The device: the source and its proof bound under one seal** (callbacks: S0-2's facing pages, S0-1's square). s1 (18.56 s): the strip sinks back to the bottom. On "checked" (19.84 s) a facing-page spread opens: the Rust card with `add_overflow` on the left page, the Lean card with `add_overflow_spec` and its proof on the right. On "every" (22.40 s) a thumbnail of the input square under the left page fills gold in one sweep. On "spec" (24.28 s) a green seal presses across the fold, holding both pages, *a spec the next proof can reuse*.
- s2 (26.80 s): on "Rust" (26.80 s) *Rust in,* sets across the top of the left page in orange; on "proof" (27.68 s) *proof out.* across the right page. The frame holds to the end.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (read, not run, against the Aeneas source at commit 7d2dc39). Those that bear on what is shown:
1. **`-split-files`.** The material says "one file per declaration group". In Aeneas's `src/Main.ml` the flag "splits the definitions between different files for types, functions, etc.", which is what the material's own table of generated files shows; without it everything goes into one file. The screen says *types · functions · templates, separately* (S4-1) and shows the single-file ghost (S4-2), as the recorded voice does.
2. **`#setup_aeneas_simps` is deprecated.** The material puts it in the proof file and calls it a key element. In `backends/lean/Aeneas/Tactic/Setup.lean` at this commit it has printed a deprecation warning since May 2026. It still runs, but the proof file on screen leaves it out; it appears only in S6-1's side card for older examples.
3. **The bound is `≤`.** The material's `a.val + b.val ≤ U32.max` is exactly "the sum fits". The overview's version of the example (line 540) uses `<`, which is stronger than needed (it rules out a sum of exactly `U32.max`). The screen uses `≤` throughout, and S6-3 shows what `<` leaves out.
4. **lean-lsp-mcp has no `lean_edit` tool.** The material lists `lean_goal`, `lean_edit` and `lean_diagnostic_messages`; the lean-lsp-mcp reference in the same folder lists `lean_goal`, `lean_diagnostic_messages`, `lean_hover_info`, `lean_multi_attempt`, `lean_code_actions`, `lean_verify` and others, but no `lean_edit`. S7-1 names `lean_goal`, `lean_diagnostic_messages` and `lean_multi_attempt`.
5. **Build once before proving, as well as at the end.** The material puts `lake build` only at step 6, but its own checklist expects the generated code to build before the first theorem, and the lean-lsp-mcp reference says to run `lake build` before the first interactive use, or the first query times out compiling dependencies. S5-4 builds first; S7-2 builds again at the end.
6. **The overview's `incr` drops a result.** It translates `fn incr(x: &mut i32) -> i32 { *x = *x + 1; *x }` to `def incr (x : I32) : Result I32`, but a function that both returns a value and changes `*x` must hand back the new `x` as well. S1-2 uses `fn incr(x: &mut u32) { *x += 1; }`, whose translation really is one value in and one value out: `def incr (x : U32) : Result U32 := x + 1#u32` (*for example*).
7. **"Zero sorry" includes what the proof relies on:** a template stub left unfilled is a hole too (S7-2). `lean_verify` reports axiom use; it is not shown.
8. **Numbers** (computed): `U32.max` = 2^32 − 1 = 4,294,967,295; the input pairs number 2^64 = 18,446,744,073,709,551,616, "more than eighteen quintillion" (S0-1); 4,500,000,000 − 4,294,967,295 = 205,032,705 (S1-4); 2 × 4,294,967,295 = 8,589,934,590 (S6-4).
9. **Why the templates are copied:** Aeneas regenerates the `_Template` files on every run but never overwrites `TypesExternal.lean` / `FunsExternal.lean` (overview lines 424–438). Why the toolchain must match: the Aeneas Lean library is compiled with one Lean version, and a project can only use a library built for the Lean it runs.
10. **Illustrations, not from the material.** Each is labelled where it could be mistaken for data: the note card and the test pinpricks (S0-1); the input square is exact in shape (a triangle under the diagonal) but not to scale in its pinpricks; the desks and the pivot page's borrow brackets (S1-1); the memory cell and arrows (S1-2); the return slip (S1-3); the bars (S1-4, to scale); the language-pair badges (S2-1); the crate's file list and the `rustc` box (S3-1); the manuscript items (S3-2); the translation order (S4-1); the translator's notes (S4-2); the alignment links (S4-3); the carbon copy (S5-2); the pad and the stub lines (S5-3); the dependency blocks (S5-4); the dictionary card (S6-3); the sealed cards, the envelope and `add3` (S6-6); the booth and the batch envelope with its clock (S7-1); the dependency chain and its shadow (S7-2); the certificate (S7-3); the seal (S6-6, S8-1). Terminal lines are *sketch*.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the rows marked †; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `add_overflow` † | "add-overflow" | F06, F17, F18, F20–F22 |
| `add_overflow_spec` † | "add-overflow-spec" | F18 |
| LLBC † | "L-L-B-C" | F03, F08, F10, F25, F26 |
| `my_crate.llbc` † | "my-crate dot L-L-B-C" | F08 |
| `u32` † | "u-thirty-two" (and "unsigned thirty-two-bit", F01) | F01, F05, F12 |
| `U32` † | "U-thirty-two" | F05, F12, F14, F18, F21 |
| `U32.max` † | "U-thirty-two dot max" | F05, F06, F18–F20 |
| `.val` | "dot val" | F05, F18 |
| `Cargo.toml` † | "Cargo dot toml" | F08 |
| `MyCrate` † | "My Crate" | F10, F13, F17 |
| `MyCrate.lean`, `MyCrate.Code.Funs` | "My Crate dot lean", "My Crate dot Code dot Funs" | F13, F17 |
| `/MyCrate/Code` | "slash My Crate, slash Code" | F10 |
| `Types.lean`, `Funs.lean` | "Types dot lean", "Funs dot lean" | F11 |
| `_Template` | "underscore Template" | F15 |
| `#setup_aeneas_simps` | "hash setup aeneas simps" | F17 |
| `--preset=aeneas` | "the aeneas preset" | F08 |
| `--dest-file` † | "dest-file" | F08 |
| `-backend lean`, `-split-files`, `-namespace` | "Backend lean", "Split-files", "namespace" | F10, F11 |
| `--exclude`, `--opaque`, `--translate-all-methods` | "Exclude", "Opaque", "translate-all-methods" | F09 |
| MCP † | "M-C-P" | F07 |
| lean-lsp-mcp † | "lean-L-S-P-M-C-P" | F07, F23, F25 |
| `lean_goal`, `lean_diagnostic_messages`, `lean_multi_attempt` † | "lean-goal", "lean-diagnostic-messages", "lean-multi-attempt" | F23 |
| `@[step]` | "the step attribute", "step theorem" | F22, F25 |
| `f ⦃ x => P x ⦄` | "f, then brackets around x arrow P of x" | F19 |
| `≤`, `<` | "at most", "less than" | F18, F19 |
| `ok v`, `fail` | "Ok v", "Fail" | F05 |
| 18,446,744,073,709,551,616 | "more than eighteen quintillion" | F01 |
| 4,294,967,295 | "a little over four billion", "about four point three billion" | F05, F06 |

## Appendix C: Build plan

A Remotion project in `products/rust-in-proof-out/video/`, from the Aeneas kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/step-until-stuck/video/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `In`, `Card`, `Chip`, `Ring`, …), `src/palette.ts` (`P`, `monoStack`, unchanged), `src/lean.tsx` (`paintLean`, `paintRust`, `CodePanel`), `src/GoalView.tsx`, `src/lib.tsx`, `src/chrome.tsx`, the `fx` helpers, `src/Main.tsx`/`Root.tsx`/`index.ts`, and `tools/` (`timing.mjs`, `stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out the source project's scenes, `motifs.tsx`, `Board.tsx`, `script/` and `tools/tts.mjs`. Add this video's colours in a separate file (`palette-ripo.ts`: LLBC magenta #f07ad8, commands blue, paper #d8ccb4, the seal green), and write `motifs.tsx` for the recurring elements: the shared Rust/Lean card frame (folded corner, language tag; a wrapper round `CodePanel`), the route strip (six stations, `lit` keyed to a time, the *build once* mark), and the input square (axes, diagonal, gold triangle, pins, an edge style for S6-3). The goal view is `GoalView.tsx`; the countdown ring is the kit's `Ring`.
2. **Audio.** Copy `deck/audio/F01.mp3 … F26.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 26 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F26`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'22.40s'`, the word's start as written in this outline); a helper `at('covers', 22.40)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F06 and F20 each have one 4.0 s gap (at 6.69 and 6.77 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied through the kit's `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window: `shrinkwrap` (S3-1, on the file bundle only, 21.76–23.60 s), `venetianBlinds` (S3-2, on the `read_config` body only, 13.12–14.60 s), `glow` (S5-4, on the dependency row, 13.04–15.70 s, then plain lit colour), `outline` (S6-4, on the input square's triangle, 30.00–31.40 s), `xyTranslate` (S7-1, on the caption strip only, 9.60–12.92 s), `longShadows` (S7-2, from the stub gap across the chain, 14.64–16.90 s). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `xyTranslate` offsets its input, so the captions are drawn as one long strip and the offset is driven by frame; `longShadows` needs its light direction set so the shadow runs along the chain, left to right; `outline` traces an alpha edge, so render the triangle alone on its layer; `venetianBlinds` may be a reveal, so run it in reverse if it opens rather than closes. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no figure drawn, "proved" the main idea of S6-5 and S8-1 only); then render to `out/rust-in-proof-out.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 12:15.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Rust In, Proof Out*, the old deck's title, kept: the recorded voice says it in F02 and ends on it in F26. The old outline's alternatives (*Six Steps to a Proof*; *Charon, Aeneas, Lean*) are dropped.
- **Recorded lines that break a rule:** none. F01 ("This video shows how to get one") refers only to this video. F07's "a person gets from the Lean editor plugin" is a role, not a named person. The voice names no source, section, document or other video, and makes no forward reference outside the video.
- **The old outline's open decisions, settled:**
  - The final title is *Rust In, Proof Out* (above).
  - The one-minute "what Aeneas does" section is kept: F03–F06 are recorded, and the video is standalone, so it needs them. It runs about two minutes with the pause beat.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere; no figure drawn. The old deck's person at the end of the pipeline (F03) becomes a blank spec card; the old "you" panel in F23 becomes the editor's booth.
  - The old conveyor (F03), an earlier signature device, becomes two desks of a relay translation through LLBC as a pivot.
  - The old square of all pairs (F01) is kept and made a recurring element with its diagonal and triangle; it replaces the old number line for `≤` versus `<` (F19) and carries the pause answer of F20.
  - **F06's question** is shown as `add_overflow a b` with `a = 4,000,000,000` and `b = 500,000,000`, not the old deck's `add_overflow 4000000000 500000000`: how a bare numeral elaborates to a `U32` was not checked in the material, so the screen avoids writing Lean that might not parse.
  - **The `lean-toolchain` version** is shown as `leanprover/lean4:v4.…`. The old deck showed `v4.36.0`, which is not in the material and was not checked against Aeneas at this commit; the point (the two lines must be identical) doesn't need the number.
  - The old `Result` box with two exits (F05) becomes a return slip, to avoid the Ok/Err lanes of an earlier Aeneas video; the old flags-in-rows pictures (F09, F10) become manuscript markup and a translation order; the old drawer "step looks here" (F22) becomes sealed cards, to avoid the spec lookup table of an earlier Aeneas video; the old eight ticks (F25) become a certificate's initialled lines.
  - The old "rewritten" stamp on the template (F15) becomes a tear-off pad, so the only stamps in the video are the green seals of S6-6 and S8-1.
  - The stub lines filled in S5-3 (`-- your model of it`) and the old deck's `def ffi_call … :=` are illustrative; only the comment line is kept, labelled *for example*. The material gives no stub's contents.
  - The old outline's *[Overview §…]* tags become line ranges in `material/aeneas-documentation.md`.
- **Terminology.** Backward functions and region abstractions are not named: the recorded voice doesn't name them, and S1-2 shows only the effect for one `&mut` argument.
- **LLBC colour.** Magenta #f07ad8, a role of its own, used only in S1–S3; it never sits next to a red `fail` without the word.
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `shrinkwrap` the crate packed into data, `venetianBlinds` a body kept out of view, `glow` dependencies warmed by the first build, `outline` the hypothesis as the border of where the function works, `xyTranslate` live captions, `longShadows` how far a hole reaches.
- **Build deviations (Remotion build, 2026-12-10).**
  - No `palette-ripo.ts`: the shared kit files were left alone, so this video's colours (LLBC magenta `MAG`, paper `PAPER`) and every recurring element live in `video/src/motifs.tsx`.
  - **Effect parameters, as built.**
    - `shrinkwrap`: `amount` 0→1, `displacement` up to 10, `wrinkleDensity` 0.55 and `edgeTension` 0.6, from 21.76 to 23.60 s.
    - `venetianBlinds`: this effect is a reveal (`progress` 1 means fully shown), so it runs in reverse to close over the body, with 8 horizontal slats from 13.12 s.
    - `glow`: radius 22, threshold 0.3 and an intensity envelope, from 13.04 to 15.70 s.
    - `outline`: it colours the whole alpha silhouette, so the triangle on its layer is filled opaque dark and the effect draws only the gold rim. The width is 0→6 from 30.00 s for 42 frames, then a plain SVG gold stroke takes over.
    - `xyTranslate`: the captions are one 6×760 px strip offset by up to 1520 px from 9.60 to 12.92 s, with a CSS translate outside that window.
    - `longShadows`: the schema caps `length` at 1000, so the chain was compacted (cards at x 100, 600 and 1100) to keep the shadow on the cards. Angle 0 and opacity 0.62, from 14.64 to 16.90 s, then a plain 1000 px band.
  - **Layout changes from the outline.**
    - S1-1: the desks sit 50 px lower than first drawn.
    - S2-1: the lean-lsp-mcp line ends at a box labelled *people: the Lean editor plugin* (a role).
    - S3-1: the arrow on "Aeneas." runs from the `.llbc` file all the way to station 2, not a short stub.
    - S3-2: the lifted `Debug` item shrinks to 70 % so it stays on screen, and the caller arrow bends round the note.
    - S5-2 and S5-4: the folder tree is shown cut after five lines when it is made small.
    - S5-3: the second template row shows file names only.
    - S6-2: the `h` name tag sits below the card.
    - S8-1: the facing pages are wider, so the Rust card's folded corner does not clip.
  - **Extra labels.** These are added for clarity and are not in the outline: *a caller* over the `read_config(…)` chip, *the Rust leaves this unsaid: this addition might fail* (S4-3), and *in well under a second* (S7-1). Every drawn prop carries an *illustration*, *sketch* or *for example* label as listed in note 10.
  - **Runtime.** The stills storyboard runs 12:28, against about 12:15 planned.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`, the old outline's section) | Source lines in `material/aeneas-documentation.md` |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open (the promise) | 70–72; 177–181 |
| F02 | S0.2 | 1 Cold open (title, road map) | 74–219 (road map) |
| F03 | S1.1 | 2 What Aeneas does (pipeline) | 230–269 |
| F04 | S1.2 | 2 What Aeneas does (references become values) | 254–256, 273–293 (corrected, A.6) |
| F05 | S1.3 | 2 What Aeneas does (`Result`, checked integers) | 338–360, 440–453 |
| F06 | S1.4 | 2 What Aeneas does (pause beat 1) | 440–453 (computed) |
| F07 | S2.1 | 3 What you need | 74–79 |
| F08 | S3.1 | 4 Step 1 (`charon cargo`) | 81–89 |
| F09 | S3.2 | 4 Step 1 (flags) | 91–94 |
| F10 | S4.1 | 5 Step 2 (`aeneas` and its flags) | 96–100, 111–115 (corrected, A.1) |
| F11 | S4.2 | 5 Step 2 (generated files) | 102–109; 424–438 |
| F12 | S4.3 | 5 Step 2 (the function, translated) | 176–177; 523–535 |
| F13 | S5.1 | 6 Step 3 (the project folder) | 117–136 |
| F14 | S5.2 | 6 Step 3 (toolchain, lakefile) | 138–154 |
| F15 | S5.3 | 6 Step 3 (templates) | 156–162; 424–438 |
| F16 | S5.4 | 8 Steps 5 and 6 (build once first) | 204–208, 217 (moved, A.5) |
| F17 | S6.1 | 7 Step 4 (the proof file) | 164–174, 186–188 (corrected, A.2) |
| F18 | S6.2 | 7 Step 4 (the spec, part by part) | 179–181 |
| F19 | S6.3 | 7 Step 4 (brackets, the bound) | 190; 490–502; 538–541 (A.3) |
| F20 | S6.4 | 7 Step 4 (pause beat 2) | 180 (computed) |
| F21 | S6.5 | 7 Step 4 (the proof) | 182–183; 543–550 |
| F22 | S6.6 | 7 Step 4 (`@[step]`) | 189; 503–508 |
| F23 | S7.1 | 8 Steps 5 and 6 (fast feedback) | 192–200 (corrected, A.4) |
| F24 | S7.2 | 8 Steps 5 and 6 (zero and zero; step 6) | 202, 204–208 |
| F25 | S7.3 | 8 Steps 5 and 6 (checklist) | 210–219 |
| F26 | S8.1 | 9 Outro | — |

Not used, as in the old outline: the other backends beyond one dim line (S1-1); `uvx lean-lsp-mcp` and `pip install`; the pointer to the lean-lsp-mcp reference; `lean_verify`; the overview's backward continuations, loops and collections.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (Rust and Lean cards, route strip, goal view, input square, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | test pinpricks in the input square, then one sweep filling it | — |
| S0-2 | the title as a facing-page spread; the route strip built in three groups | — |
| S1-1 | a relay translation: two desks and a magenta pivot page with its borrows bracketed | — |
| S1-2 | the `&mut` arrow retracting into its value; a second writer refused | — |
| S1-3 | a return slip with `ok v` and `fail` boxes; a wrap-around arc struck through | — |
| S1-4 | two bars end to end against the `U32.max` line, the overhang red (pause ring) | — |
| S2-1 | language-pair badges; two version tags snapping together | — |
| S3-1 | brackets under the command; the crate's files shrink-wrapped into one `.llbc` | `shrinkwrap` |
| S3-2 | manuscript markup: a struck item lifted out; blinds over a body; a bracket round all methods | `venetianBlinds` |
| S4-1 | flags lifting out of the command into a translation order's fields | — |
| S4-2 | two finished pages and two pages with untranslated gaps and translator's notes; a single-file ghost | — |
| S4-3 | word-alignment links from Rust to Lean; `Result` as the one word added in translation | — |
| S5-1 | the tree written in two inks: typeset for Aeneas, pen-ruled for yours | — |
| S5-2 | a carbon copy laid over the library's line until they coincide; chips carried back along a path | — |
| S5-3 | a tear-off pad of fresh templates; your copy left alone, its gaps filled | — |
| S5-4 | a build that lights the dependency row warm; the long bar compressed into *build once* | `glow` |
| S6-1 | the namespace prefix sliding off a name; a deprecated side card leaving | — |
| S6-2 | a back-translation of the spec, phrase by phrase, onto a ruled line | — |
| S6-3 | a dictionary entry for `⦃ ⦄`; the square's edge solid for `≤`, short for `<` (callback S0-1) | — |
| S6-4 | a pin in the square's far corner with an empty `c` slot; the triangle's border traced as `h` (pause ring; callback S0-1) | `outline` |
| S6-5 | in the goal view, a name lifted out for its body; `h` meeting the side condition; No goals | — |
| S6-6 | a sealed spec card pressed onto a caller's line beside an unopened envelope; seals rising tier by tier | — |
| S7-1 | the interpreter's booth with a live caption strip; three tool pills; a slow batch envelope | `xyTranslate` |
| S7-2 | two counters rolling to 0; an unfilled stub's shadow across the chain | `longShadows` |
| S7-3 | a certificate of accuracy, eight lines initialled in pairs | — |
| S8-1 | the route walked once more; source and proof bound under one seal (callbacks S0-1, S0-2) | — |
