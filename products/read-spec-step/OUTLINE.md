# Read, Spec, Step
### Reading Aeneas's Lean and proving things about it: values for references, backward functions, `Result`, loops as functions, `⦃ ⦄` specs, `@[step]` and the proof pattern
*An explainer for "Aeneas Overview for Proof Engineers" (`documentation/aeneas-overview.md`) from the Aeneas repository at commit 7d2dc39 (2026-12-04); the combined documentation is `material/aeneas-documentation.md`, lines 223–686. Generated code is checked against the Aeneas test suite at the same commit (`tests/lean/NoNestedBorrows.lean`, `Loops.lean`, `LoopsRec.lean`) and library names against `backends/lean/Aeneas`. Reviewed and never run: nothing in Aeneas, Charon or Lean was built or executed. Code is the old deck's, with the old outline's corrections applied (Appendix A).*

A rendered video (Remotion, 1920×1080) of 33 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 33 files `F01.mp3` … `F33.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line and no "as we saw"; the one minute of background it needs (where the code comes from: Rust → Charon → LLBC → Aeneas → Lean) is S0.2, stated as plain facts. The screen never says "the documentation", "the guide", "the overview", "the tutorial", "the README", "this section" or a section name or number, and never refers to another video; page tags like *[§2.4]* are production notes only. The recorded voice refers only to "this video" (F03) and to "the page we started with" (F33), never outside it (Appendix D).
- **No people.** The recorded voice names none. Anything drawn is code, a diagram, or a piece of the trail (a post, a sign, a stone, a map, a book), never a figure; the walker on the trail is a dot.
- **Forward references are dropped** on screen. The voice's "That job comes later, in the proof" (F19) points inside this video (S8.2), and nothing points outside it.
- **Code and messages are real,** exactly as the old outline and old deck had them (reviewed, never run): Rust from `tests/src/no_nested_borrows.rs` and `tests/src/loops.rs`, generated Lean from the test suite (`incr`, `call_incr`, `read_then_incr`, `choose`, `choose_test`, both shapes of `clear_loop`, `clear`), library statements from `backends/lean/Aeneas` (`loop`, `loop.spec_decr_nat`). As in the old deck, generated code drops the `Std.` prefix (the generated header opens `Aeneas.Std`), reflows long lines, and elides `index_mut`'s instance argument as `…`. The old outline's corrections are applied: `incr` is the one-value case, `Vec` is written `alloc.vec.Vec`, the addition bound is `≤`, `ok`/`fail`/`div` are "outcomes", never "constructors", and `partial_fixpoint` is "accepted without a termination proof" (Appendix A). Anything drawn that is not real output is labelled: the source's own small examples (`sum_three`, the addition spec's shape) as *example*, the proof outline as *outline*, the terminal lines as *sketch*, invented values as *for example*, and the trail pictures as *illustration* where they could be mistaken for data.
- **The voiceover is fixed.** Same 33 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (20.08 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "partial" (38.24 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Two pause beats** (S2.5, F11, and S7.2, F26), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a borrow arrow becoming a value that goes in and comes out, a type peeled of its wrapper, a write that must land in one of two slots, a call's three ways out, a loop cut out of its function, a spec read as a sentence, a fact laid down by `step`, a measure that can only go down. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S2-5 recalls S2-3's two slots; S3-2, S3-3, S6-1 and S9-1 recall S3-1's fingerpost; S5-2 recalls S2-3's slots; S8-2 and S8-4 recall S7-3's cairn; S8-4 recalls S8-1's you-are-here pin and S8-2's trail; S9-1 recalls S0-3's route card, S8-3's summit register, S1-1's value chip and S2-3's slots; S9-2 recalls S0-1's page and S0-2's strip).
  - The metaphor world of this video is **a mountain trail**: a call's three outcomes are the arms of a fingerpost at a junction; a spec marked `@[step]` is a waymark on the trail map that lets every route pass a stretch it would otherwise have to cross on foot; each `step` lays a stone on a cairn, a fact you can stand on; a loop's measure is a contour map that every round steps down; an invariant is the blaze painted on every waymark; the end of a loop is the summit register. Plain diagram motion (code highlighting, a value trace, a parse of a type, rows of cells) needs no metaphor. Nothing is borrowed from the other worlds of these videos (a translation bureau, a dry cleaner's counter) or of earlier series (control tower, search parties, workshop, recording studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border or notary, kitchen, carpenter, shipping port, print shop).
  - Nothing repeats the devices of the other Aeneas videos except their shared look (code cards and palette): **no goal view** (hypotheses over a rule) and no spec lookup table, no search box narrowing to one theorem, no tool rack with hooks, no channel with `fail` outlets, no level indicator for `b`, no back arrow straightened into a recursive call, no shrinking bracket over cells for the measure, no three-blank statement with ingredient cards or `done` door / `cont` curve, no tri-fold leaflet, no folder tree with a generated stripe, no two columns with flags and flipping loop icons, no pipeline strip under a gradient tint. Nor the earlier signature devices: no conveyor, staircase, lidded boxes, claim tickets or *VERIFIED* stamp. `step` is never shown as a goal view: it is a stone laid on a cairn (S7-3), a route passing a waymark (S6-2), a footprint in a legend (S6-3), and three footprints against a long climb (S8-4). "Proved / unproved" is the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `whiteNoise` (S0-1): static over a page of generated Lean, code you cannot read yet, with its four strange pieces punching through as they are named;
    - `chromaticAberration` (S1-2): one value split into colour-fringed copies when a second mutable reference reaches it, two views that could drift apart, snapping back to one when the compiler rejects the second;
    - `magnify` (S2-3): the lens itself: a magnifier over one slot of the pair, read through (get) and written back through (put);
    - `turbulentDisplace` (S3-2): the line `let ab ← a + b` warping as 4,500,000,000 fails to fit in a `U32`, the moment the arrow stops the block;
    - `radialWipe` (S5-3): the `loop` combinator going round: each clockwise sweep wipes the loop's state to the next round's, until `done`;
    - `liquidContours` (S8-2): the termination measure `v.length - i.val` as a contour map that each recursive call steps down, to a floor at 0.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½. Inside Lean code, symbols stay exactly as written (`→`, `×`, `←`, `⦃ ⦄`, `∀`, `≤`, `!`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:15.0 of recorded speech (1155.0 s over 33 frames, including the two 4 s pauses), about **19:36** with ~0.65 s per scene for tails and gaps. 10 sections, 33 slides. |
| **Assumed audience** | Someone who knows a little Lean (or another proof assistant) and a little Rust, and knows that Aeneas turns Rust into Lean, but has never had to read the output or prove something about it. S0.2 restates where the code comes from. |
| **Thesis** | Aeneas's Lean looks alien at first, but it follows four rules. References become values. A returned mutable borrow becomes a value plus a backward function that puts the new value back: a get and a put. Anything that can go wrong at run time becomes `fail` in `Result`. Loops become their own functions. Once you can read those four shapes, proofs follow one pattern: state a `⦃ ⦄` spec, mark it `@[step]`, then unfold and `step` through the body, closing side conditions with `scalar_tac` or `agrind`; a loop gets its own theorem, with an invariant and a measure. |
| **One-line answer** | Values, not references; a get and a put for every returned borrow; checked execution; one theorem per function, loops included. Read the shape, write the spec, step through it. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Charon** (a Rust compiler plugin), **LLBC** (its intermediate form), **Aeneas** (LLBC to pure functional code), **backend** (Lean; F*, Coq and HOL4 named once, dim).
- **Mutable reference** `&mut T`, **shared reference** `&T`, **`Box<T>`**; **borrow**, **region** `'a`.
- **Backward function** (`back`, `choose_back`, `index_mut_back`): the function that puts the final value of a returned borrow back. **Lens**, **get**, **put**.
- **`Result`**, with three outcomes **`ok v`**, **`fail e`**, **`div`** (divergence); error kinds `integerOverflow`, `arrayOutOfBounds`, `divisionByZero`, `assertionFailure`, `panic`. **`do`** notation; **bind** `←`; **`massert`**.
- **Scalar types** `U32`, `Usize`, …; **literals** `1#i32`; **`.val`**; **`U32.max`**.
- **`_loop` function**; **`partial_fixpoint`**; **`ControlFlow`** with **`cont`** and **`done`**; the **`loop`** combinator; options **`-loops-to-rec`**, **`-loops-no-rec`**, **`-split-files`**.
- **Spec** `f args ⦃ x => P x ⦄` (total correctness: no `fail`, no `div`); the two-name form `⦃ x back => … ⦄`; **precondition**, **postcondition**, **hypothesis**.
- **`@[step]`**; tactics **`unfold`**, **`step`**, **`step*`**, **`scalar_tac`**, **`simp`**, **`simp_all`**, **`agrind`**; old names **`progress`**, **`progress*`**.
- **Loop invariant**; **measure**; **`termination_by`**, **`decreasing_by scalar_decr_tac`**; **`loop.spec_decr_nat`**, **`loop.spec`**.

### Notation on screen
- **Code in JetBrains Mono with ligatures off**, with the fallback chain of the Aeneas kit (`monoStack`) for `⦃ ⦄`, `×`, `←` and `∀`. At most 11 lines in a code card (`clear_loop`, S5.2; the opening page, S0.1).
- **Steps of a translation** use ⇒ (`&mut T ⇒ T`). Captions are plain English, at most ~3 lines beside a code card; lists build one item at a time.
- **Large numbers** in captions with commas (4,294,967,295; 4,500,000,000); in code exactly as written.
- **Spoken forms** are as recorded (Appendix B); the screen always writes the code form (`scalar_tac`, `agrind`, `massert`, `'a`, `list_nth_mut1`).

### Visual language
- **The Aeneas palette**, as in the other Aeneas Remotion videos: `products/step-until-stuck/video/src/palette.ts` (`P`) over that project's `kit.tsx` colours (`C`).
  - ground #0a0f1f; cards #151c36; **code panels #0d1328**; text #f1f4ff; dim text #9eabd0; Figtree for words.
  - **Rust code** orange #ff8a4c;
  - **Lean**: generated code #f1f4ff, keywords violet #b08cff, **tactics** teal #3fd6c6, **specs** (`⦃ ⦄`, postconditions, invariants) gold #ffcf5c, **types** slate #b3bdd8, **numerals** and literals amber #ff9d4d, **attributes** (`@[step]`) green #5fe08a, comments dim #9eabd0;
  - **errors** and `fail` red #ff6b7a; `ok` green #5fe08a; `div` dim #9eabd0.
- **New roles for this video** (added in a separate file, never in `palette.ts`):
  - **LLBC** blue #5b9dff (S0.2 and S9.2 only);
  - **backward functions and the put side** (`back`, `choose_back`, `index_mut_back`, the lens's put arrow) magenta #f07ad8, so they never read as keywords;
  - **the trail**: posts, boards and paths in tan #c9a77c; cairn stones #8e96ad with their facts in spec gold; contour lines #5b6b9a; the walker a small white dot.
- **The trail is drawn flat and calm:** thin strokes, no textures, no people. Code cards are rounded panels; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The code cards.** A Rust card (orange gutter bar, title *Rust*) and a Lean card (violet gutter bar, title *Lean · generated by Aeneas*, *Lean · a spec you write*, or *Lean · in the Aeneas library*), in the shared look of the Aeneas kit (`CodePanel`, `paintRust`, `paintLean`). Lines light, underline or dim; they are not counted as devices.
2. **The fingerpost.** A trail signpost at a junction with three arms: `ok v` (green, the path goes on), `fail e` (red), `div` (grey, a path curling into mist). Introduced in S3-1; it returns small in S3-2 (the arm a failed bind takes), S3-3 (two arms taped off by the preconditions), S6-1 (only `ok` left) and S9-1 (the rule-three icon).
3. **The cairn.** A pile of flat stones, each laid by one `step` and inscribed with the fact the callee's spec gives. Introduced in S7-3; it returns in S8-2 (the stone inscribed with the theorem being proved), S8-4 (the parent's one stone) and S9-1 (the rule-four icon).
4. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the two pause beats only.

### Running examples (all real, from the test suite or the source)
- **`incr` and its callers** (`tests/src/no_nested_borrows.rs`, `tests/lean/NoNestedBorrows.lean`), S1:
  ```rust
  pub fn incr(x: &mut u32) {
      *x += 1;
  }
  ```
  ```lean
  def incr (x : U32) : Result U32 := do
    x + 1#u32
  ```
  `call_incr` (`incr(&mut x); x` ⇒ `incr x`) and `read_then_incr` (`Result (U32 × U32)`, `ok (x, x1)`).
- **`choose`** and its translated test, S2:
  ```rust
  pub fn choose<'a, T>(b: bool, x: &'a mut T, y: &'a mut T) -> &'a mut T {
      if b { x } else { y }
  }
  ```
  ```lean
  def choose {T : Type _} (b : Bool) (x : T) (y : T) :
    Result (T × (T → (T × T)))
  ```
  Body shown with the closure written inline (`ok (x, fun z => (z, y))`); `choose_test` in full (S2.4).
- **`sum_three`**, the source's own example (S3.2), labelled *example*.
- **`clear`** (`tests/src/loops.rs`), S5 and S8:
  ```rust
  pub fn clear(v: &mut Vec<u32>) {
      let mut i = 0;
      while i < v.len() {
          v[i] = 0;
          i += 1;
      }
  }
  ```
  Shape A from `tests/lean/LoopsRec.lean` (`-loops-to-rec`), shape B from `tests/lean/Loops.lean` (default options), and `clear` itself, `clear_loop v 0#usize`.
- **Specs:** the shape of the library's addition spec (S6.1, *example*); `list_nth_mut1_spec` (S7.1); `clear_loop_spec` and `clear_spec` (S8, written for this video from the source's `zero_loop_spec`, never checked); `loop.spec_decr_nat` exactly as in `Aeneas/Std/WP.lean` (S8.3).

### Pause beats (4 s countdown ring each)
1. **S2.5, choose false.** The question card: `choose false 3 7` gives `(z, back)`. *What value do you get, and what does `back 10` give?* *(With `b` false, you're borrowing `y`. So the value is seven. And `back 10` puts ten into y's slot, leaving `x` alone. That's the pair `(3, 10)`.)*
2. **S7.2, what does back give?** The question card: the list is `[a, b, c]` and `i` is 1; you get `x` and `back`. *What is `back z`?* *(It's `[a, z, c]`. Position one, which held `b`, is replaced by `z`, and nothing else changes. And by the first half of the spec, `x` was `b`.)*

---

## S0. Cold open (~1.5 min) *[§1]*

**S0.1: Code you didn't write**
- A page of generated Lean: excerpts of `choose` and of a loop, cut with "…" (*excerpts of generated code*):
  ```lean
  def choose {T : Type _} (b : Bool) (x : T) (y : T) :
    Result (T × (T → (T × T))) := do
    if b then let back := fun x1 => (x1, y)
              ok (x, back)
    …
      let (_, index_mut_back) ← alloc.vec.Vec.index_mut … v i
      let i2 ← i + 1#usize
      let v1 := index_mut_back 0#u32
      ok (cont (v1, i2))
    else ok (done v)
  partial_fixpoint
  ```
- A tool wrote it from a Rust program, and it is full of strange shapes: a result type with a function inside it, something called back, `cont` and `done`, a definition that ends in `partial_fixpoint`.
- Two questions: what does it mean, and how do you prove anything about it?

*Voiceover (recorded, F01, 25.76 s; cues s1 6.16 · s2 17.76):*
> Here's some Lean code. You didn't write it. A tool wrote it for you, from a Rust program. {s1} And it's full of strange shapes. A result type with a function inside it. Something called back. Cont and done. A definition that ends in partial fixpoint. {s2} Now you have to prove things about it. So there are two questions. What does all of this mean? And how do you prove anything about it?

*Animation, slide S0-1 · Code you didn't write*
- On "Here's" (0.00 s) the Lean card sets in, the whole page, labelled *excerpts of generated code*; on "tool" (3.28 s) a small dim caption under it, *written by a tool*; on "Rust" (4.88 s) it extends to *from a Rust program*.
- **The device: static over the page, the strange pieces punching through. `whiteNoise`, the video's only use.** s1 (6.16 s): on "strange" (6.88 s) `whiteNoise` rises over the card until no line can be read. Each piece clears through the static as it is named, and takes a small amber "?" tag: on "function" (9.52 s) `(T → (T × T))`; on "back." (11.84 s) `back` and `index_mut_back`; on "Cont" (12.72 s) `cont`, and on "done." (13.60 s) `done`; on "partial" (16.00 s) `partial_fixpoint`.
- s2 (17.76 s): on "prove" (18.56 s) the static drains away over a second and the effect is off by "it." (19.44 s); the page stays at 40 %, the four tagged pieces bright.
- On "two" (20.56 s) two question cards set under the page: on "What" (21.84 s) *What does it mean?*; on "how" (23.92 s) *How do you prove anything about it?*. Nothing moves after.

**S0.2: Rust in, Lean out**
- The pipeline: Rust, through Charon (a Rust compiler plugin) to LLBC (an intermediate form), then through Aeneas to pure functional code, usually Lean.
- Three properties make the output usable: **ownership-driven** (Rust's rules let references become plain values, so there's no heap model), **modular** (each function is translated on its own), **sound** (panics and overflow are modelled, not ignored).
- Other backends, dim: F*, Coq and HOL4; Lean is the most mature, and the one this video reads.

*Voiceover (recorded, F02, 40.40 s; cues s1 15.20 · s2 32.64):*
> Quickly, where the code comes from. You start with Rust. Charon, a Rust compiler plugin, turns it into L-L-B-C, an intermediate form. Then Aeneas turns that into pure functional code, usually Lean. {s1} Three things make the output usable. It's ownership-driven: Rust's rules let references become plain values, so there's no heap model. It's modular: each function is translated on its own. And it's sound: panics and overflow are modelled, not ignored. {s2} Aeneas can also target F-star, Coq and HOL four, but Lean is the most mature backend, and it's the one we'll read.

*Animation, slide S0-2 · Rust in, Lean out*
- On "Rust." (2.96 s) a small Rust card sits at the left of an empty strip. The strip draws stage by stage: on "Charon," (3.84 s) a station *Charon · compiler plugin*; on "L-L-B-C," (6.96 s) a blue block `LLBC` *intermediate form*; on "Aeneas" (10.48 s) a station *Aeneas*; on "Lean." (14.16 s) a Lean card at the right end.
- **The device: three tokens ride the strip, each showing one property.** s1 (15.20 s): on "ownership-driven:" (17.76 s) a `&mut` arrow token enters at the Rust end and rides through; at the Aeneas station its arrowhead drops off and it arrives as a plain value chip. On "heap" (22.80 s) a small cloud of pointer arrows left at the Rust end greys and fades: *no heap model*.
- On "modular:" (24.16 s) a Rust file token splits into three function tiles that go through the strip one after another, each alone; on "own." (26.88 s) the third arrives. On "panics" (29.12 s) a red `panic!` token rides through and arrives at the Lean end as a red `fail` chip; on "modelled," (30.56 s) the chip settles beside the Lean card: *modelled, not ignored*.
- s2 (32.64 s): three dim side paths branch off after the Aeneas station: on "F-star," (34.08 s) *F\**; on "Coq" (34.80 s) *Coq*; on "HOL" (35.44 s) *HOL4*. On "Lean" (37.04 s) the main path to the Lean card brightens, *the most mature backend*; on "read." (40.00 s) the side paths dim further.

**S0.3: Title: Read, Spec, Step**
- The title, *Read, Spec, Step*, and the subtitle *Reading Aeneas's Lean, and proving things about it*.
- Three stops: **read** (four rules, and the strange shapes become obvious), **spec** (how to state what a function does, in a form the tools can use), **step** (the proof pattern that turns a spec into a finished proof, loops too).

*Voiceover (recorded, F03, 22.56 s; cues s1 2.64):*
> So this video has three parts. {s1} First, reading. The translation follows four rules, and once you know them, the strange shapes become obvious. Second, specs: how to state what a function does, in a form the tools can use. And third, step: the proof pattern that turns a spec into a finished proof, for loops too.

*Animation, slide S0-3 · Title: Read, Spec, Step*
- On "video" (0.64 s) the title sets on a route card (*illustration*): a ruled card with an empty elevation strip along its foot. On "parts." (1.60 s) the subtitle under the title.
- **The device: the route card's elevation profile, drawn leg by leg.** s1 (2.64 s): on "reading." (3.36 s) the first leg climbs to a waypoint marked *read*; on "four" (5.60 s) four small ticks set along that leg, *four rules*. On "specs:" (11.04 s) the second leg climbs to *spec*; on "step:" (17.28 s) the third leg reaches the summit, *step*. On "loops" (21.68 s) a small loop sign hangs on the summit marker; nothing moves after.

---

## S1. Values, not references (~1.6 min) *[§2.1, §3.4, §6]*

**S1.1: A reference becomes a value**
- Rule one: references become values. `incr` takes a mutable reference to a `u32` and adds one to what it points to:
  ```rust
  pub fn incr(x: &mut u32) {
      *x += 1;
  }
  ```
  ```lean
  def incr (x : U32) : Result U32 := do
    x + 1#u32
  ```
- No reference is left: the type changed from a mutable reference to a value, and the result is the new value of `x`.
- A caller that lent `x` to `incr` takes the result as its new `x`: `incr(&mut x); x` becomes `incr x`. The borrow, and its end, leave no trace.

*Voiceover (recorded, F04, 32.96 s; cues s1 10.80 · s2 17.76 · s3 25.52):*
> Rule one: references become values. Here's incr. It takes a mutable reference to a u-thirty-two, and adds one to what it points to. {s1} Aeneas turns it into a Lean function that takes x as a plain U-thirty-two, and returns x plus one. {s2} There's no reference left. The type changed from a mutable reference to a value, and the result is the new value of x. {s3} A caller that lent x to incr just takes the result as its new x. The borrow, and its end, leave no trace.

*Animation, slide S1-1 · A reference becomes a value*
- On "incr." (4.56 s) the Rust card sets left. On "mutable" (6.16 s) `&mut u32` lights orange; on "points" (9.68 s) a caller's slot `x = 5` (*for example*) appears under it, with a borrow arrow from the slot into `incr`.
- s1 (10.80 s): the Lean card sets right. On "plain" (14.24 s) `U32` lights slate, tied to `&mut u32` by a thin line; on "returns" (15.96 s) `x + 1#u32` lights.
- **The device: the borrow arrow turns into a value that goes in and comes out.** s2 (17.76 s): on "no" (18.08 s) the borrow arrow loses its head and shrinks into a value chip `5`, which slides into the Lean function's parameter. On "result" (23.12 s) a chip `6` comes out of the function's right side; on "new" (24.00 s) it is labelled *the new x*.
- s3 (25.52 s): `call_incr` sets below, Rust `incr(&mut x); x` and Lean `incr x` side by side. On "lent" (26.24 s) the Rust line `incr(&mut x);` lights; on "result" (28.16 s) the Lean `incr x` lights and the chip `6` drops into the caller's slot. On "trace." (32.24 s) the last faint outline of the borrow arrow fades away.

**S1.2: Why it's allowed, and what comes back**
- In safe Rust, while a function holds a mutable reference, nobody else can see the value; two mutable references to the same thing are rejected by the compiler. So following the value is enough.
- `read_then_incr` returns the old value of `x` and also adds one to `x`:
  ```rust
  pub fn read_then_incr(x: &mut u32) -> u32 {
      let r = *x;
      *x += 1;
      r
  }
  ```
  ```lean
  def read_then_incr (x : U32) :
      Result (U32 × U32) := do
    let x1 ← x + 1#u32
    ok (x, x1)
  ```
- Its translation returns a pair: the result, and the new `x`. The general rule: whatever a function returns, the final value of each mutable argument comes back out too.

*Voiceover (recorded, F05, 36.64 s; cues s1 15.04 · s2 23.04 · s3 27.76):*
> Why is that allowed? Because in safe Rust, while a function holds a mutable reference, nobody else can see the value. Two mutable references to the same thing are rejected by the compiler. So following the value is enough. {s1} Now a function that does two things. read then incr returns the old value of x, and also adds one to x. {s2} Its translation returns a pair: the result, and the new x. {s3} That's the general rule. Whatever a function returns, the final value of each mutable argument comes back out too, so the caller can carry on with it.

*Animation, slide S1-2 · Why it's allowed, and what comes back*
- **The device: one value seen double. `chromaticAberration`, the video's only use.** On "holds" (4.04 s) a value box `x` with one borrow arrow from a function card; on "nobody" (5.68 s) a second, dim function card waits outside, blocked by a thin line.
- On "Two" (7.92 s) a second `&mut` arrow reaches the same box, and the box splits under `chromaticAberration`: its red, green and blue channels slide apart into offset copies, two views of one value that could drift apart. On "rejected" (10.32 s) a red bar strikes the second arrow, *rejected by the compiler*, and the channels slide back into one box by "compiler." (11.40 s); the effect is off. On "enough." (13.68 s) a caption: *following the value is enough*.
- s1 (15.04 s): on "read" (17.52 s) the Rust card `read_then_incr` sets; on "old" (19.44 s) `let r = *x;` and the final `r` light; on "adds" (21.28 s) `*x += 1;` lights.
- s2 (23.04 s): the Lean card sets beside it. On "pair:" (24.68 s) `(U32 × U32)` lights; on "result," (25.36 s) `x` in `ok (x, x1)` is ringed, *the result*; on "new" (26.40 s) `x1` is ringed, *the new x*.
- s3 (27.76 s): on "general" (28.16 s) a return tray draws under the cards, one slot *result*; on "each" (32.08 s) one more slot per mutable argument slides in beside it (two, for a function with two, *for example*); on "carry" (35.76 s) a thin arrow runs from the tray back to the caller.

**S1.3: Three erasures**
- The first rule as a table:
  - `&mut T` ⇒ `T`, and it comes back out at the end;
  - `&T` ⇒ `T`: nobody can change it, so it can simply be copied;
  - `Box<T>` ⇒ `T`: the pointer to the heap is erased.
- No pointers and no heap. Only values.

*Voiceover (recorded, F06, 23.76 s; cues s1 7.76 · s2 13.68 · s3 20.56):*
> So here's the first rule as a table. A mutable reference to a T becomes a T, and comes back out at the end. {s1} A shared reference becomes a T as well. Nobody can change it, so it can simply be copied. {s2} And a Box, a pointer to the heap, becomes just the T inside it. The indirection is erased. {s3} No pointers and no heap. Only values.

*Animation, slide S1-3 · Three erasures*
- **The device: wrappers peel off the types.** On "table." (1.60 s) a two-column frame, *Rust* ⇒ *Lean*. On "mutable" (2.84 s) row one sets `&mut T`; on "becomes" (4.48 s) the `&mut ` shell peels away to the right and only `T` slides across; on "back" (6.20 s) a small return hook loops from that `T` back out of the row's end, *comes back out*.
- s1 (7.76 s): on "shared" (8.08 s) row two sets `&T`; on "becomes" (8.80 s) the `&` peels away; on "copied." (12.84 s) the `T` duplicates into two side by side, *copied*.
- s2 (13.68 s): on "Box," (14.00 s) row three sets `Box<T>`; on "pointer" (15.04 s) an arrow runs from `Box` to a small heap cell holding `T`; on "erased." (19.60 s) the arrow shortens to nothing and the cell slides into the row: `T`.
- s3 (20.56 s): on "No" (20.56 s) the three peeled shells fade off; on "values." (22.96 s) the three `T`s line up in one column under the caption *only values*.

---

## S2. Handing back a borrow (~2.9 min) *[§2.2, §4.5, §6]*

**S2.1: A function that returns a borrow**
- Rule two: what happens when a function returns a mutable reference? `choose` takes a flag and two mutable references, `x` and `y`, and hands back one of them:
  ```rust
  pub fn choose<'a, T>(b: bool, x: &'a mut T, y: &'a mut T) -> &'a mut T {
      if b { x } else { y }
  }
  ```
- Both go in, one comes out (called `z` here); all three live in the same region, `'a`.
- The caller can write through `z`, but when `'a` ends, that write has to land in `x` or in `y`. The pure translation has to say which, and with what value.

*Voiceover (recorded, F07, 31.52 s; cues s1 13.04 · s2 20.08):*
> Rule two is the interesting one. What happens when a function returns a mutable reference? choose takes a flag and two mutable references, x and y, and hands back one of them. {s1} Both go in, and one comes out, called z here. All three live in the same region, tick a. {s2} The caller can now write through z. But when tick a ends, that write has to land in x or in y. The pure translation has to say which, and with what value.

*Animation, slide S2-1 · A function that returns a borrow*
- On "choose" (6.40 s) the Rust card sets. On "flag" (7.36 s) `b: bool` lights; on "x" (9.76 s) `x: &'a mut T`; on "y," (10.40 s) `y: &'a mut T`; on "hands" (11.36 s) `-> &'a mut T`.
- **The device: the region as a bubble that pops.** s1 (13.04 s): two slots `x` and `y` sit under the card. On "Both" (13.04 s) a borrow arrow from each enters a translucent bubble; on "out," (14.72 s) one arrow leaves it, and on "z" (15.52 s) it is labelled `z`. On "region," (18.16 s) the bubble takes the label `'a` in Rust orange.
- s2 (20.08 s): on "write" (21.12 s) a new value writes into `z`; on "ends," (23.68 s) the bubble pops. On "x" (25.84 s) and "y." (26.80 s) two dashed landing paths run from the written value, one to each slot, each with a "?"; on "which," (29.52 s) both "?" marks pulse once, and nothing moves after.

**S2.2: Reading the type**
- The Lean signature Aeneas gives `choose`: the references are gone, so `x` and `y` are plain values of type `T`:
  ```lean
  def choose {T : Type _} (b : Bool) (x : T) (y : T) :
    Result (T × (T → (T × T)))
  ```
- Read the result type piece by piece: `Result` (the call may fail); on success a pair; first a `T`, the value you chose (what the caller reads and updates); second a function from `T` to a pair of `T`s, the **backward function**: give it the final value written through the borrow, and it gives back the new `x` and the new `y`.
- A returned borrow becomes two things: a value, and a way to put it back.

*Voiceover (recorded, F08, 42.48 s; cues s1 12.88 · s2 16.00 · s3 24.96 · s4 37.36):*
> Here's the Lean signature Aeneas gives choose. The references are gone, so x and y are plain values of type T. The interesting part is the result type, so let's read it piece by piece. {s1} The outer Result means the call may fail. {s2} If it succeeds, it gives a pair. The first part is a T: the value you chose. That's what the caller reads and updates. {s3} The second part is a function from T, to a pair of T's. It's called the backward function. You give it the final value that was written through the borrow, and it gives you back the new x and the new y. {s4} So a returned borrow becomes two things: a value, and a way to put it back.

*Animation, slide S2-2 · Reading the type*
- On "signature" (0.88 s) the Lean card sets with the two-line signature. On "gone," (4.00 s) a ghost of the Rust parameters `x: &'a mut T` fades over `(x : T)` and is gone; on "plain" (6.08 s) `(x : T) (y : T)` light slate.
- **The device: the type parsed into a tree, layer by layer.** On "piece" (11.36 s) nested underlines draw under `Result (T × (T → (T × T)))`, one per bracket level, the outer one longest.
- s1 (12.88 s): on "Result" (13.36 s) the outer underline drops a label *may fail*.
- s2 (16.00 s): on "pair." (17.60 s) the `×` drops *a pair*; on "T:" (19.84 s) the first `T` drops *the value you chose*.
- s3 (24.96 s): on "function" (26.00 s) `(T → (T × T))` turns magenta and drops *the backward function*; on "final" (31.60 s) a small arrow enters its first `T`, *final value*; on "new" (35.20 s) its `(T × T)` drops *new x, new y*.
- s4 (37.36 s): on "two" (39.04 s) the tree folds up into two chips under the signature: on "value," (40.24 s) *a value*; on "way" (41.28 s) a magenta chip *a way to put it back*.

**S2.3: Get and put**
- The body, with the closure written inline (the generated code names it `back`; Appendix A):
  ```lean
    if b
    then ok (x, fun z => (z, y))
    else ok (y, fun z => (x, z))
  ```
- If `b` is true you get `x`, and the function puts a new value `z` in x's place, with `y` unchanged. If `b` is false, you get `y`, and `z` goes back into y's place.
- This is a lens: the forward part is a get (it reads a view of the data), the backward part is a put (it writes a changed view back). The twist: which slot it focuses on is decided at run time.

*Voiceover (recorded, F09, 39.12 s; cues s1 6.56 · s2 15.60 · s3 22.16):*
> Now the body. Both branches return the same shape: a value, and a little function. {s1} If b is true, you get x. And the function takes a new value z, and returns z in x's place, with y unchanged. {s2} If b is false, it's the other way round. You get y, and z goes back into y's place. {s3} If you know lenses from functional programming, this is one. The forward part is a get: it reads a view of the data. The backward part is a put: it writes a changed view back. The only twist is that which slot it focuses on is decided at run time.

*Animation, slide S2-3 · Get and put*
- On "body." (0.56 s) the Lean card sets, titled *the body (closure written inline)*. On "branches" (2.08 s) the `then` and `else` lines light together; two slots `x` and `y` set under the card.
- s1 (6.56 s): on "true," (7.20 s) the `then` line lights alone; on "x." (8.32 s) x's value lifts out of its slot, *you get x*. On "z," (11.04 s) a chip `z` appears; on "x's" (12.88 s) it drops into x's slot (magenta path); on "unchanged." (14.40 s) y's slot shows a small tick.
- s2 (15.60 s): on "false," (16.24 s) the `else` line lights; on "y," (18.80 s) y's value lifts out; on "y's" (20.80 s) `z` drops into y's slot.
- **The device: the lens itself. `magnify`, the video's only use.** s3 (22.16 s): on "lenses" (22.64 s) a magnifier outline settles over x's slot. On "forward" (26.24 s) `magnify` comes on inside it and the slot swells as if under glass; on "get:" (27.36 s) the value is read up out through the lens, *get*; on "put:" (31.52 s) a changed value is written back down through it along a magenta arrow, *put*; the effect is off by "back." (33.60 s). On "which" (35.76 s) the lens outline slides from x's slot to y's and back; on "run" (38.24 s) a small `b` chip under it reads *decided at run time*.

**S2.4: The caller**
- The caller's side, the way Aeneas translates the Rust test for `choose`:
  ```lean
  def choose_test : Result Unit := do
    let (z, choose_back) ← choose true 0#i32 0#i32
    let z1 ← z + 1#i32
    massert (z1 = 1#i32)
    let (x, y) := choose_back z1
    massert (x = 1#i32)
    massert (y = 0#i32)
  ```
- The call gives `z` and a function, `choose_back`; the test adds one to `z` and checks the result is one.
- The line where the borrow ends: in Rust there's nothing to see; in Lean it's a call to `choose_back` with the final value, and out come the new `x` and the new `y`. The asserts: `x` is one, `y` is still zero.

*Voiceover (recorded, F10, 36.72 s; cues s1 5.20 · s2 10.80 · s3 15.44 · s4 27.44):*
> Here's the caller's side, the way Aeneas translates the Rust test for choose. {s1} The call to choose gives two things: z, and a function, choose back. {s2} Then the test adds one to z, and checks that the result is one. {s3} Next is the line where the borrow ends. In Rust you wouldn't see anything here. In Lean, it's a call to choose back with the final value, and out come the new x and the new y. {s4} Then the asserts: x is one, and y is still zero. The borrow has disappeared from the code, but its effect is spelled out exactly.

*Animation, slide S2-4 · The caller*
- On "caller's" (0.48 s) the Lean card sets, all seven lines dim; an empty column at its right is headed *values in this run*.
- **The device: a value trace beside the code, and the line Rust never writes.** s1 (5.20 s): on "call" (5.28 s) line 2 lights; on "z," (7.76 s) the column writes `z = 0`; on "choose" (9.44 s) `choose_back` takes a magenta underline.
- s2 (10.80 s): on "adds" (11.52 s) line 3 lights and the column writes `z1 = 1`; on "checks" (13.04 s) line 4 lights and a tick sets beside it.
- s3 (15.44 s): on "line" (16.16 s) line 5 lights. On "Rust" (18.32 s) a narrow Rust-orange lane opens at the card's left edge and shows, level with line 5, an empty dashed row: *nothing written here in Rust*. On "Lean," (20.80 s) line 5's text glows magenta; on "new" (25.20 s) the column writes `(x, y) = (1, 0)`.
- s4 (27.44 s): on "x" (28.96 s) line 6 ticks; on "y" (30.16 s) line 7 ticks. On "disappeared" (32.80 s) the dashed Rust row fades out; on "exactly." (35.76 s) line 5 stays lit, alone.

**S2.5: Pause: choose false** *(pause beat 1)*
- Question: call `choose` with `false`, `3` and `7`. What value do you get, and what does `back 10` give?
- Answer: with `b` false you're borrowing `y`, so the value is `7`; `back 10` puts `10` into y's slot, leaving `x` alone: the pair `(3, 10)`.

*Voiceover (recorded, F11, 23.41 s; cues s1 11.81; pause 7.81–11.81):*
> Your turn. Call choose with false, three and seven. What value do you get, and what does back of ten give? `<gap 4>` {s1} With b false, you're borrowing y. So the value is seven. And back of ten puts ten into y's slot, leaving x alone. That's the pair three, ten.

*Animation, slide S2-5 · Pause: choose false*
- On "turn." (0.40 s) a gold question card sets: `choose false 3 7` *gives (z, back)*. On "value" (4.64 s) a first line under it, *What is z?*; on "back" (6.56 s) a second, *What is back 10?*.
- Pause, 7.81–11.81 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: S2-3's two slots, filled with numbers (callback).** s1 (11.81 s): the slots `x: 3` and `y: 7` set beside the card. On "borrowing" (13.65 s) a borrow tag hangs on y's slot; on "seven." (15.73 s) `7` lifts out: `z = 7`.
- On "ten" (17.97 s) a chip `10` drops into y's slot along a magenta path; on "alone." (20.29 s) x's `3` takes a tick; on "pair" (21.89 s) the slots read out as the pair `(3, 10)` in gold, and nothing moves after.

---

## S3. Result: checked execution (~1.5 min) *[§2.3, §6]*

**S3.1: Three outcomes**
- Rule three: execution is checked. Every function Aeneas produces returns a `Result`, with three possible outcomes: `ok` with a value, `fail` with an error, or `div` for divergence.
- Failure covers everything Rust would panic on: integer overflow, an index out of bounds, division by zero, a failed assertion, an explicit panic (`integerOverflow`, `arrayOutOfBounds`, `divisionByZero`, `assertionFailure`, `panic`).
- `div` means the computation never finishes, like a loop that runs forever. Nothing goes wrong silently: every possible failure is in the type.

*Voiceover (recorded, F12, 36.24 s; cues s1 16.32 · s2 26.32 · s3 31.04):*
> Rule three: execution is checked. Every function Aeneas produces returns a Result, and a Result has three possible outcomes. Ok, with a value. Fail, with an error. Or div, for divergence. {s1} Failure covers everything Rust would panic on: integer overflow, an index out of bounds, division by zero, a failed assertion, an explicit panic. {s2} Div means the computation never finishes, like a loop that runs forever. {s3} So nothing goes wrong silently. Every possible failure is right there in the type.

*Animation, slide S3-1 · Three outcomes*
- **The device: the fingerpost (recurring 2, introduced here).** On "checked." (2.48 s) a trail fingerpost (*illustration*) stands at a junction, a function box `f args` at its foot. On "Result," (6.00 s) its post is lettered `Result`; on "three" (8.00 s) three blank arms swing out. On "Ok," (10.00 s) arm one turns green, `ok v`, its path running on; on "Fail," (12.00 s) arm two red, `fail e`; on "div," (14.08 s) arm three grey, `div`.
- s1 (16.32 s): small red tags hang under the fail arm, one per word: on "overflow," (19.68 s) `integerOverflow`; on "index" (20.64 s) `arrayOutOfBounds`; on "division" (22.00 s) `divisionByZero`; on "assertion," (23.88 s) `assertionFailure`; on "panic." (25.28 s) `panic`.
- s2 (26.32 s): on "never" (27.84 s) the div arm's path curls round into a loop that thins into mist and never comes out; on "forever." (30.00 s) *runs forever*.
- s3 (31.04 s): on "silently." (32.24 s) the lettering `Result` on the post brightens; on "type." (35.68 s) a caption under it: *every possible failure is in the type*.

**S3.2: do, and the arrow that can stop**
- Code that can fail is sequenced with Lean's `do` notation (*example*):
  ```lean
  def sum_three (a b c : U32) : Result U32 := do
    let ab ← a + b
    ab + c
  ```
- Each left arrow is a bind: it runs the call on its right and, if that succeeded, names the value and carries on. If it failed, everything after it is skipped and the whole function fails with that error.
- With `a = 4,000,000,000` and `b = 500,000,000` as `U32`s, the first addition overflows (4,500,000,000 > 4,294,967,295), and the second line never runs.

*Voiceover (recorded, F13, 27.68 s; cues s1 7.28 · s2 14.88):*
> Code that can fail is sequenced with Lean's do notation. Here, sum three adds three numbers. {s1} Each left arrow is a bind. It runs the call on its right, and if that succeeded, it names the value and carries on. {s2} If it failed, everything after it is skipped, and the whole function fails with that error. Add four billion and half a billion as U-thirty-twos, and the first addition overflows. The second line never runs.

*Animation, slide S3-2 · do, and the arrow that can stop*
- On "do" (2.64 s) the Lean card sets, titled *example*. On "sum" (4.80 s) the parameters `a b c` light.
- **The device: each `←` as a stile on the trail.** s1 (7.28 s): on "arrow" (7.92 s) the `←` in line 2 grows a small stile glyph above it; on "runs" (9.80 s) a value token walks to the stile and through it; on "names" (12.72 s) the token takes the name `ab`; on "carries" (13.76 s) it walks on to line 3.
- s2 (14.88 s): on "skipped," (16.96 s) line 3 dims, to show what a stop would cost. On "four" (20.56 s) example values set above the card, `a = 4,000,000,000`, and on "half" (21.44 s) `b = 500,000,000` (*for example*); a fresh token starts at line 2.
- On "overflows." (24.64 s) `turbulentDisplace` (the video's only use) warps line 2 for about 1.2 s as the sum, 4,500,000,000, fails to fit under `U32.max`; the stile shuts, and the token leaves by a small fingerpost's red arm (recurring 2): `fail integerOverflow`. On "never" (26.64 s) line 3 stays dark, *never runs*.

**S3.3: massert, and the job of a spec**
- Rust's `assert` becomes `massert`, a check in the same `Result`: one line from `choose_test`, `massert (x = 1#i32)`. False ⇒ `fail assertionFailure`; true ⇒ `ok ()`.
- The job of a specification: for the inputs you allow, show that the `fail` exit and the `div` exit are never taken, and say what comes out of the `ok` exit.
- The inputs you allow are your preconditions: they rule out the bad exits.

*Voiceover (recorded, F14, 27.92 s; cues s1 10.32 · s2 22.72):*
> Rust's assert becomes em-assert. It's a check in the same Result: if the condition is false, the function fails, with an assertion failure. {s1} So here's the job of a specification. It has to show that, for the inputs you allow, the fail exit and the div exit are never taken. And it has to say what comes out of the ok exit. {s2} The inputs you allow are your preconditions. They're what rules out the bad exits.

*Animation, slide S3-3 · massert, and the job of a spec*
- On "em-assert." (1.92 s) one Lean line sets, `massert (x = 1#i32)`. On "check" (3.44 s) a green gloss under it, `true ⇒ ok ()`; on "false," (6.08 s) a red one, `false ⇒ fail`; on "assertion" (8.52 s) it completes, `fail assertionFailure`.
- **The device: tape across two arms of the fingerpost.** s1 (10.32 s): the fingerpost (recurring 2) returns, smaller. On "allow," (14.88 s) a trailhead board at its foot reads *inputs you allow*. On "fail" (15.84 s) striped tape is strung across the fail arm; on "div" (16.96 s) across the div arm. On "ok" (21.28 s) the ok arm takes a blank gold label, *what comes out*.
- s2 (22.72 s): on "preconditions." (24.32 s) the trailhead board is relettered *preconditions*; on "rules" (26.08 s) both tapes take a small tag, *ruled out*.

---

## S4. Reading the generated files (~2.1 min) *[§3.1–§3.4]*

**S4.1: Six files**
- Aeneas writes the type definitions to `Types.lean` (Rust structs and enums become inductive types) and the function bodies to `Funs.lean`. Both are rewritten every time it runs.
- What it can't translate (opaque types, functions from Rust's standard library) gets two templates as starting points: `TypesExternal_Template.lean`, `FunsExternal_Template.lean`.
- You copy them into `TypesExternal.lean` and `FunsExternal.lean` and write your models there; those two are yours, never overwritten. `Types` imports the external types; `Funs` imports both. This layout is what the `-split-files` option gives you, handy for large crates.

*Voiceover (recorded, F15, 46.24 s; cues s1 14.48 · s2 24.24 · s3 37.64):*
> Now the files. Aeneas writes the type definitions to Types dot lean, where Rust structs and enums become inductive types, and the function bodies to Funs dot lean. Both are rewritten every time you run it. {s1} Some things it can't translate, like opaque types or functions from Rust's standard library. For those it writes two templates, as starting points. {s2} You copy them into Types External and Funs External, and write your models there. Those two are yours: Aeneas never overwrites them. Types imports the external types, and Funs imports both. {s3} This layout, with types, functions and templates in separate files, is what the split files option gives you. It's handy for large crates.

*Animation, slide S4-1 · Six files*
- On "Types" (3.76 s) a file card `Types.lean`; on "inductive" (7.52 s) its line *structs, enums ⇒ inductive types*. On "Funs" (10.16 s) a card `Funs.lean`, *function bodies*.
- **The device: a re-run sweep that rewrites some files and leaves others.** On "rewritten" (12.28 s) a thin sweep line crosses both cards and their text is rewritten fresh behind it.
- s1 (14.48 s): on "opaque" (16.72 s) a chip *opaque types*; on "standard" (19.16 s) a chip *standard-library functions*. On "templates," (21.92 s) two dashed cards set: `TypesExternal_Template.lean`, `FunsExternal_Template.lean`, *starting points*.
- s2 (24.24 s): on "copy" (24.40 s) a copy slides out of each template into a solid card, `TypesExternal.lean` and `FunsExternal.lean`; on "models" (28.16 s) a few hand-written lines appear in them, *your models*. On "never" (31.60 s) the sweep runs again across the row: `Types.lean` and `Funs.lean` are rewritten, while the two External cards keep their lines and take a small padlock, *yours*. On "imports" (33.68 s) an import line draws from `Types.lean` to `TypesExternal.lean`; on "both." (36.56 s) two from `Funs.lean`, to `Types.lean` and to `FunsExternal.lean`.
- s3 (37.64 s): on "split" (42.32 s) a dim strip under the six cards: `-split-files` *gives this layout*; on "large" (45.12 s) *handy for large crates*.

**S4.2: Numbers with a ceiling**
- Rust's integer types become bounded scalar types with capital letters: `i8 … i128` ⇒ `I8 … I128`, `u8 … u128` ⇒ `U8 … U128`, `isize, usize` ⇒ `Isize, Usize`.
- A literal carries its type after a hash sign: `1#i32` is the number one, as an `i32`.
- Every scalar has a `.val` field, the plain mathematical number inside, which is what specs talk about: an ordinary natural number or integer, with no wrap-around. The bound is in the type: `U32.max` = 4,294,967,295. Arithmetic on these types returns a `Result`, because it can overflow.

*Voiceover (recorded, F16, 44.16 s; cues s1 12.16 · s2 20.32 · s3 40.00):*
> Rust's integer types become bounded scalar types with capital letters: i eight to i one-twenty-eight, u eight to u one-twenty-eight, and isize and usize. {s1} A literal carries its type after a hash sign. One hash i thirty-two is the number one, as an i thirty-two. {s2} Every scalar has a dot val field, which gives you the plain mathematical number inside. That's what specs talk about: dot val is an ordinary natural number or integer, with no wrap-around. The bound is in the type. For U-thirty-two the maximum is four billion, two hundred ninety-four million and change. {s3} And arithmetic on these types returns a Result, because it can overflow.

*Animation, slide S4-2 · Numbers with a ceiling*
- On "capital" (3.36 s) a small table frame. On "i" (4.80 s) row one, `i8 … i128 ⇒ I8 … I128`; on "u" (7.28 s) `u8 … u128 ⇒ U8 … U128`; on "isize" (9.76 s) `isize, usize ⇒ Isize, Usize`.
- s1 (12.16 s): on "literal" (12.24 s) `1#i32` sets large; on "hash" (14.24 s) it parts at the `#`, `1` amber and `i32` slate; on "number" (17.52 s) under the `1`, *the number one*; on "as" (18.48 s) under `i32`, *as an i32*.
- **The device: a bounded band on an unbounded scale.** s2 (20.32 s): on "val" (21.84 s) a box `x : U32` sets, and `x.val` beside it. On "mathematical" (23.76 s) a tall vertical scale rises beside them with no top, *ℕ*; on "wrap-around." (31.36 s) `x.val` rides up the scale, past where a machine integer would wrap, and keeps going. On "bound" (32.80 s) a shaded band draws from 0 up to a ceiling line, labelled `U32`; on "maximum" (35.84 s) the ceiling takes its label `U32.max`, and on "four" (36.64 s) the number `4,294,967,295` counts up beside it, finishing by "change." (39.04 s).
- s3 (40.00 s): on "arithmetic" (40.16 s) a token `x + y` rises inside the band toward the ceiling; on "overflow." (43.28 s) it touches the ceiling and turns red, and a tag `Result` hangs on it.

**S4.3: Collections, and the rest**
- Rust ⇒ Lean: `[T; N]` ⇒ `Array T n` (length in the type); `Vec<T>` ⇒ `alloc.vec.Vec T` (the full path); `Box<T>` ⇒ `T`.
- `match` ⇒ `match`; recursive `fn` ⇒ recursive `def`; trait ⇒ type class; `panic!()` ⇒ `fail`.
- Each generated file opens a few namespaces at the top, which is why `ok`, `fail`, `cont` and `done` appear bare:
  ```lean
  open Aeneas Aeneas.Std Result ControlFlow Error
  ```

*Voiceover (recorded, F17, 35.28 s; cues s1 15.12 · s2 25.52):*
> Collections next. A fixed-size Rust array becomes an Array with its length in the type. A Vec becomes a vector type that the generated code writes with its full path, alloc dot vec dot Vec. A Box disappears. {s1} Pattern matching stays pattern matching, and recursive functions stay recursive. Traits become Lean type classes. And panic becomes fail. {s2} One more reading tip. Each generated file opens a few namespaces at the top, which is why you'll see ok, fail, cont and done written bare.

*Animation, slide S4-3 · Collections, and the rest*
- On "array" (3.00 s) row one, `[T; N] ⇒ Array T n`; on "length" (4.56 s) the `n` lights amber. On "Vec" (6.16 s) row two starts, `Vec<T> ⇒`; on "full" (9.84 s) the Lean side writes out its path segment by segment: on "alloc" (11.08 s) `alloc.`, on "vec" (11.60 s) `vec.`, on "Vec." (12.24 s) `Vec T`. On "Box" (13.28 s) `Box<T> ⇒ T`.
- s1 (15.12 s): a second column fills: on "Pattern" (15.12 s) `match ⇒ match`; on "recursive" (17.80 s) `recursive fn ⇒ recursive def`; on "Traits" (20.16 s) `trait ⇒ type class`; on "panic" (22.96 s) `panic!() ⇒ fail`.
- **The device: prefixes lifting off to the open line.** s2 (25.52 s): on "namespaces" (29.36 s) the header line `open Aeneas Aeneas.Std Result ControlFlow Error` sets at the top, and four full names sit under the table: `Result.ok`, `Result.fail`, `ControlFlow.cont`, `ControlFlow.done`. On "ok," (32.24 s) the prefix `Result.` lifts off `Result.ok` and flies up into `Result` in the open line; on "fail," (32.88 s) the same for `fail`; on "cont" (33.44 s) `ControlFlow.` flies; on "done" (34.16 s) the same. On "bare." (34.96 s) the four bare names stand in a row.

---

## S5. Loops become functions (~2.3 min) *[§2.4]*

**S5.1: A loop becomes a function**
- Rule four: loops. `clear` walks through a vector of `u32`s, setting each element to zero (Rust card, under Running examples).
- Lean has no while loops, so Aeneas lifts the loop into its own function, named after the parent with `_loop` on the end: `clear_loop`. Its arguments are whatever the loop works on: the vector and the index `i`.
- The parent becomes one line:
  ```lean
  def clear (v : alloc.vec.Vec U32) : Result (alloc.vec.Vec U32) := do
    clear_loop v 0#usize
  ```

*Voiceover (recorded, F18, 30.56 s; cues s1 8.56 · s2 24.88):*
> Rule four: loops. Here's clear. It walks through a vector of u-thirty-twos, setting each element to zero. {s1} Lean has no while loops, so Aeneas lifts the loop into its own function. It's named after the parent with underscore loop on the end, so here it's clear loop. Its arguments are whatever the loop works on: the vector, and the index i. {s2} The parent function becomes one line: call clear loop, starting at i equals zero.

*Animation, slide S5-1 · A loop becomes a function*
- On "clear." (2.80 s) the Rust card `clear` sets; on "zero." (7.60 s) `v[i] = 0;` lights.
- **The device: the loop cut out, its outside names turned into parameters.** s1 (8.56 s): on "while" (9.52 s) a dashed cut line traces round the `while` block; on "lifts" (11.36 s) the block lifts out into its own card, leaving a gap in `clear`. On "loop." (18.72 s) the new card's header writes `clear_loop`. On "arguments" (19.76 s) the names the block uses from outside rise out of its body into the header as parameters: on "vector," (22.48 s) `(v : alloc.vec.Vec U32)`; on "index" (23.44 s) `(i : Usize)`.
- s2 (24.88 s): on "line:" (26.56 s) the gap in `clear` closes and the Lean `clear` card sets below, two lines; on "zero." (29.92 s) `0#usize` lights amber.

**S5.2: Shape A: it calls itself**
- In the first shape, the loop function calls itself (from `tests/lean/LoopsRec.lean`):
  ```lean
  def clear_loop (v : alloc.vec.Vec U32) (i : Usize) :
      Result (alloc.vec.Vec U32) := do
    let i1 := alloc.vec.Vec.len v
    if i < i1
    then
      let (_, index_mut_back) ← alloc.vec.Vec.index_mut … v i
      let i2 ← i + 1#usize
      let v1 := index_mut_back 0#u32
      clear_loop v1 i2
    else ok v
  partial_fixpoint
  ```
- Mutable indexing returns a value and a backward function, `index_mut_back`; calling it with zero puts zero into that slot. It's rule two again.
- The last line, `partial_fixpoint`, is how Lean accepts a recursive definition without a termination proof. Lean doesn't check that this loop ends; that job comes later, in the proof.

*Voiceover (recorded, F19, 49.28 s; cues s1 13.60 · s2 29.28 · s3 36.88):*
> There are two shapes a loop can take. In the first, the loop function calls itself. If i is less than the length, it indexes into the vector, bumps i, writes the zero, and goes round again. {s1} Look at the indexing. Mutable indexing in Rust returns a mutable reference, so here it returns a value and a backward function: index mut back. Calling it with zero puts zero into that slot. It's rule two again. {s2} Then the function calls itself with the new vector and i plus one. When i reaches the length, it returns the vector. {s3} And the last line says partial fixpoint. That's how Lean accepts a recursive definition without a termination proof. Lean doesn't check that this loop ends. That job comes later, in the proof.

*Animation, slide S5-2 · Shape A: it calls itself*
- On "first," (2.72 s) the Lean card sets; on "itself." (4.64 s) `clear_loop v1 i2` lights.
- **The device: switchbacks, one turn per call.** Beside the card a slope draws (*illustration*), with the walker at its foot. On "less" (6.64 s) `if i < i1` lights; on "indexes" (8.20 s) the `index_mut` line; on "bumps" (9.60 s) the `i2` line; on "writes" (10.80 s) the `v1` line; on "again." (12.40 s) the path makes its first switchback up the slope.
- s1 (13.60 s): on "indexing." (14.00 s) the `index_mut` line lights again; on "backward" (21.12 s) `index_mut_back` takes a magenta underline. On "zero" (25.04 s) a small pair of slots from S2-3 (callback, no lens) shows `0#u32` dropping into slot `i`; on "two" (28.08 s) a tag, *rule two*.
- s2 (29.28 s): on "itself" (30.40 s) the path turns again, the turn labelled `clear_loop v1 i2`; on "plus" (32.40 s) the turns take their values of `i`, `1`, `2`, `3`; on "reaches" (34.00 s) the path arrives at the top, a marker `ok v`; on "vector." (36.04 s) `else ok v` lights.
- s3 (36.88 s): on "partial" (38.24 s) `partial_fixpoint` lights amber. On "without" (42.40 s) the stretch of path between the switchbacks and the top turns dashed, with a "?": *not checked that it gets there*. On "later," (47.88 s) the "?" takes a small tag, *proved later*.

**S5.3: Shape B: a body and a combinator**
- In the second shape (from `tests/lean/Loops.lean`), the body is its own function, which does one round and says what happens next: `cont` with the new vector and index means go round again; `done` with the vector means stop, and this is the result.
  ```lean
  def clear_loop.body (v : alloc.vec.Vec U32) (i : Usize) :
      Result (ControlFlow (alloc.vec.Vec U32 × Usize) (alloc.vec.Vec U32)) := do
    …
      ok (cont (v1, i2))
    else ok (done v)

  def clear_loop (v : alloc.vec.Vec U32) (i : Usize) : Result (alloc.vec.Vec U32) := do
    loop (fun (v1, i1) => clear_loop.body v1 i1) (v, i)
  ```
- The loop function hands the body to a combinator called `loop`, with the starting state; `loop` keeps running the body until it says `done`:
  ```lean
  loop (body : α → Result (ControlFlow α β)) (x : α) : Result β
  ```
- Same loop, same middle, but the recursion lives inside the library.

*Voiceover (recorded, F20, 31.68 s; cues s1 9.20 · s2 13.68 · s3 18.32):*
> In the second shape, the same loop is split differently. The body is its own function, which does one round and then says what happens next. {s1} Cont, with the new vector and index, means go round again. {s2} Done, with the vector, means stop, and this is the result. {s3} The loop function itself just hands the body to a combinator called loop, with the starting state. Loop keeps running the body until it says done. Same loop, same middle, but the recursion lives inside the library.

*Animation, slide S5-3 · Shape B: a body and a combinator*
- On "second" (0.24 s) the Lean card sets, both definitions. On "body" (3.96 s) `clear_loop.body` lights; on "round" (6.40 s) its middle `…` pulses once.
- s1 (9.20 s): on "Cont," (9.20 s) `ok (cont (v1, i2))` lights blue, and a chip `(v1, i2)` sets beside it, *next state*.
- s2 (13.68 s): on "Done," (13.68 s) `ok (done v)` lights green; on "result." (17.52 s) a chip `v` beside it, *the result*.
- **The device: a round as a clockwise sweep. `radialWipe`, the video's only use.** s3 (18.32 s): on "combinator" (20.96 s) the `loop (fun (v1, i1) => …) (v, i)` line lights, and the combinator's statement sets under the card, *in the Aeneas library*. A state panel sets beside it (*for example*): `v = [7, 3, 9]`, `i = 0`. On "Loop" (24.08 s) `radialWipe` sweeps the panel round three times, each sweep wiping it to the next state: `[0, 3, 9]`, `1`; `[0, 0, 9]`, `2`; `[0, 0, 0]`, `3`. On "done." (26.32 s) the last state leaves the panel as a green chip `done [0, 0, 0]`. On "library." (30.88 s) the word `loop` in the statement lights.

**S5.4: Which shape, and one rule**
- Two options decide: `-loops-to-rec` always gives the first shape (a function that calls itself); `-loops-no-rec` never does, so you get the combinator; with neither, Aeneas decides loop by loop.
- Either way: prove a separate theorem about each loop function. Then the parent's proof just uses it, the same way it would use any other function's spec.

*Voiceover (recorded, F21, 26.16 s; cues s1 15.76):*
> Which shape do you get? Two options decide. Loops to rec always gives the first shape, a function that calls itself. Loops no rec never does, so you get the combinator. With neither, Aeneas decides loop by loop. {s1} Either way, the advice is the same. Prove a separate theorem about each loop function. Then the parent's proof just uses it, the same way it would use any other function's spec.

*Animation, slide S5-4 · Which shape, and one rule*
- **The device: one flag in a command line, and the output changing with it.** On "options" (1.84 s) a terminal strip sets (*sketch*): `aeneas -backend lean … crate.llbc`, with a thumbnail of the output to its right. On "Loops" (3.44 s) `-loops-to-rec` types into the line, and the thumbnail settles on shape A: a tiny card ending in `partial_fixpoint`. On "Loops" (8.48 s) the flag is retyped as `-loops-no-rec`, and the thumbnail turns into shape B: a tiny card ending in `loop (…)`. On "neither," (12.56 s) the flag is deleted and the thumbnail shows a "?", *decided loop by loop*.
- s1 (15.76 s): the terminal strip dims. On "separate" (18.64 s) a gold theorem card clips onto the loop function's card, *one theorem per loop function*. On "parent's" (21.68 s) the parent `clear`'s card sets beside it; on "uses" (22.72 s) a thin teal thread runs from it to the theorem card, labelled `step`; on "spec." (25.76 s) a caption: *like any other function's spec*.

---

## S6. Writing a spec (~1.8 min) *[§4.1, §4.2, §4.3]*

**S6.1: The spec notation**
- A spec is a theorem about one function, written with double braces: `f args ⦃ x => P x ⦄`. Read it as: f succeeds, and the value x it returns has that property.
- "Succeeds" makes it a total-correctness statement: no `fail` and no `div`.
- The shape of the library's addition spec (*example*, `U32` form):
  ```lean
  (h : x.val + y.val ≤ U32.max) :
    x + y ⦃ z => z.val = x.val + y.val ⦄
  ```
  If `x + y`, as plain numbers, is at most the maximum, the addition succeeds and the result's value is the sum. The hypothesis is what rules out the overflow exit.

*Voiceover (recorded, F22, 38.56 s; cues s1 18.32 · s2 24.00):*
> So, specs. A spec is a theorem about one function, written with these double braces. f of its arguments, then x, an arrow, and a property of x. Read it as: f succeeds, and the value x it returns has that property. {s1} Succeeds means it's a total-correctness statement. No fail and no div. {s2} Here's the shape of the addition spec from the library. If x plus y, as plain numbers, is at most the maximum, then the addition succeeds, and the result's value is the sum. The hypothesis is what rules out the overflow exit.

*Animation, slide S6-1 · The spec notation*
- **The device: the braces read as a sentence, word by word.** On "braces." (5.92 s) `f args ⦃ x => P x ⦄` sets large, the braces gold. A gloss writes itself under each part: on "f" (7.04 s) under `f args`, *f, run on its arguments,*; on "x," (9.04 s) under `x =>`, *returns some x*; on "property" (10.80 s) under `P x`, *with property P*. On "succeeds," (13.84 s) the word *succeeds* writes in gold under `⦃`; on "property." (17.12 s) the four glosses close up into one sentence.
- s1 (18.32 s): on "total-correctness" (20.00 s) a chip *total correctness* clips to the sentence. On "fail" (21.92 s) a small fingerpost (recurring 2) appears beside it and its fail arm falls away; on "div." (22.96 s) its div arm falls away, leaving only `ok`.
- s2 (24.00 s): on "addition" (24.96 s) the addition spec's two lines set below, titled *the shape of the addition spec (U32 form)*. On "plain" (28.80 s) `x.val + y.val` lights; on "most" (30.00 s) `≤ U32.max` lights; on "succeeds," (32.12 s) the braces glow; on "sum." (34.56 s) `z.val = x.val + y.val` lights. On "hypothesis" (35.56 s) `h` is underlined, and on "overflow" (37.52 s) a ghost of the fail arm returns on the fingerpost, struck through and tagged `h`.

**S6.2: Naming the way back, and @[step]**
- When a function returns a backward function, the braces can name both: `f args ⦃ x back => … ⦄`. `x` is the value you get; `back` is the function that puts a new value back. The spec can say what each one does.
- You mark a spec with the step attribute, `@[step]`, which files it in a database:
  ```lean
  @[step]
  theorem f_spec … :
    f args ⦃ x => … ⦄
  ```
- Later, proving something about a function that calls `f`, the `step` tactic looks `f` up and uses this spec instead of going back into `f`'s body. Prove a spec once and every caller gets it for free: proofs are compositional, built bottom-up.

*Voiceover (recorded, F23, 34.64 s; cues s1 12.96 · s2 17.60):*
> When a function returns a backward function, the braces can name both. x is the value you get, and back is the function that puts a new value back. The spec can then say what each one does. {s1} You mark a spec with the step attribute. That files it in a database. {s2} Later, when you prove something about a function that calls f, the step tactic looks f up and uses this spec, instead of going back into f's body. Prove a spec once, and every caller gets it for free. That's what makes the proofs compositional: you build them bottom-up.

*Animation, slide S6-2 · Naming the way back, and @[step]*
- On "both." (3.60 s) `f args ⦃ x back => … ⦄` sets. On "x" (4.72 s) `x` takes a small label *get*; on "back" (6.80 s) `back` turns magenta, *put*. On "does." (12.00 s) the `…` glows gold, *what each one does*.
- **The device: a waymark on the trail map, and routes that pass it.** s1 (12.96 s): the `@[step] theorem f_spec …` card sets. On "step" (14.16 s) `@[step]` lights green; on "files" (15.76 s) the card shrinks into a waymark pin and drops onto a trail map (*illustration*) at the edge of a region labelled `f`, its body drawn as dense scrub; on "database." (16.48 s) the pin's head lights, *on the map*.
- s2 (17.60 s): on "calls" (20.08 s) a caller's route, `g`, draws across the map toward `f`'s region; on "looks" (22.24 s) it reaches the pin; on "instead" (24.76 s) it crosses over the scrub on a dotted line, carrying a small gold tag (the spec's promise), and never enters. On "every" (28.64 s) two more callers' routes reach the same pin and cross the same way. On "bottom-up." (33.84 s) the routes higher up the map light in turn, each built on the ones below.

**S6.3: The tactic kit**
- Moving through code: `unfold` opens a definition so you can see its body; `step` handles the next call in a `do` block using that call's registered spec; `step*` does that repeatedly.
- Closing goals: `scalar_tac` (arithmetic about bounded integers: bounds, overflow, indices); `simp` and `simp_all` (simplify); `agrind` (arithmetic combined with reasoning about equalities).
- Older proofs say `progress` and `progress*`: the old names for `step` and `step*`.

*Voiceover (recorded, F24, 34.88 s; cues s1 12.96 · s2 27.84):*
> Here's the toolkit. Unfold opens a definition, so you can see its body. Step handles the next call in a do block, using that call's registered spec. Step star does that repeatedly. {s1} Then the closers. Scalar tac solves arithmetic about bounded integers: bounds, overflow, indices. Simp and simp all simplify. And ay-grind combines arithmetic with reasoning about equalities. {s2} If you read older proofs, you'll see progress and progress star. Those are the old names for step and step star.

*Animation, slide S6-3 · The tactic kit*
- **The device: the kit as a map legend.** On "toolkit." (0.48 s) a legend box sets (*illustration*), two headings, *moving through code* and *closing goals*. Each entry is a small map symbol and a tactic name in teal: on "Unfold" (1.52 s) a folded map opening, `unfold`; on "Step" (5.28 s) a single footprint, `step`; on "star" (10.80 s) a line of footprints, `step*`.
- s1 (12.96 s): on "Scalar" (14.48 s) a scale bar with a ceiling tick, `scalar_tac`; on "Simp" (20.88 s) a wiggly path pulling straight, `simp`, `simp_all`; on "ay-grind" (23.76 s) a `+` joined to an `=`, `agrind`.
- s2 (27.84 s): on "progress" (29.84 s) two dim old entries set under the footprints, `progress` and `progress*`; on "old" (32.56 s) a thin arrow from each to its new name, *old names*.

---

## S7. Specs for backward functions (~1.7 min) *[§4.5, §4.6]*

**S7.1: A spec for a get and a put**
- A spec for a function that returns a mutable reference: `list_nth_mut1`, which finds the i-th element of a linked list and lends it out:
  ```lean
  @[step]
  theorem list_nth_mut1_spec {T : Type} [Inhabited T] (l : CList T) (i : U32)
      (h : i.val < l.toList.length) :
      list_nth_mut1 l i ⦃ x back =>
        x = l.toList[i.val]! ∧
        ∀ x', (back x').toList = l.toList.set i.val x' ⦄
  ```
- The precondition says `i` is a valid index. The first half of the postcondition is the get: `x`, the value handed out, is the i-th element. The second half is the put: for any new value `x'`, `back x'` is the original list with position `i` replaced by `x'`.
- The complete behaviour of a mutable borrow into a list, in plain list terms.

*Voiceover (recorded, F25, 35.44 s; cues s1 9.76 · s2 13.04 · s3 20.08):*
> Here's a spec for a function that returns a mutable reference: list nth mut one, which finds the i-th element of a linked list and lends it out. {s1} The precondition says i is a valid index. {s2} The first half of the postcondition is the get: x, the value handed out, is the i-th element of the list. {s3} The second half is the put. For any new value x prime, back of x prime is the original list, with position i replaced by x prime. That's the complete behaviour of a mutable borrow into a list, stated in plain list terms.

*Animation, slide S7-1 · A spec for a get and a put*
- On "spec" (0.40 s) the Lean card sets, titled *a spec you write*; on "list" (3.84 s) `list_nth_mut1` lights. Under it, a list of four cells, *for example* `[p, q, r, s]`, with `i = 2`.
- s1 (9.76 s): on "precondition" (9.92 s) `(h : i.val < l.toList.length)` lights amber; on "valid" (11.60 s) a bracket spans the four cells and the marker `i` sits inside it.
- s2 (13.04 s): on "get:" (15.04 s) `x = l.toList[i.val]!` lights gold; on "x," (16.00 s) cell 2 lifts out: `x = r`.
- **The device: "for any" as values cycling through one slot.** s3 (20.08 s): on "put." (21.28 s) the `∀ x', …` line lights magenta. On "any" (22.32 s) values cycle into slot 2, one after another, `w`, `k`, `m`, while cells 0, 1 and 3 stay pinned, each time giving a whole list (`[p, q, w, s]`, `[p, q, k, s]`, …). On "replaced" (27.84 s) the cycling settles on `x'`: `[p, q, x', s]`. On "complete" (30.24 s) a caption: *a mutable borrow, in plain list terms*.

**S7.2: Pause: what does back give?** *(pause beat 2)*
- Question: the list is `[a, b, c]` and `i` is one; you get `x` and `back`. What is `back z`?
- Answer: `[a, z, c]`. Position one, which held `b`, is replaced by `z`, and nothing else changes. By the first half of the spec, `x` was `b`.

*Voiceover (recorded, F26, 24.11 s; cues s1 12.59; pause 8.59–12.59):*
> Quick check. The list is a, b, c, and i is one. You get x and back. What is back of z? `<gap 4>` {s1} It's a, z, c. Position one, which held b, is replaced by z, and nothing else changes. And by the first half of the spec, x was b.

*Animation, slide S7-2 · Pause: what does back give?*
- On "check." (0.32 s) a gold question card sets: `l = [a, b, c]`, `i = 1`, *you get x and back*. On "z?" (8.08 s) the question under it: *What is back z?*.
- Pause, 8.59–12.59 s: the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: a value dropped in, the old one pushed out.** s1 (12.59 s): on "a," (13.07 s) three cells set, `a b c`; on "z," (13.71 s) `z` drops into cell 1 along a magenta path; on "c." (14.35 s) the row reads `[a, z, c]` in gold.
- On "held" (16.59 s) `b`, pushed out of cell 1, slides to the side; on "nothing" (19.31 s) cells 0 and 2 take small ticks. On "x" (22.91 s) the displaced `b` is labelled `x = b`, and nothing moves after.

**S7.3: The proof pattern**
- Most Aeneas proofs follow one pattern:
  1. **unfold** the function, so the goal is about its body;
  2. **step**: each step takes the next call in the `do` block, finds that callee's spec, and replaces the call with what the spec promises about its result; the block gets shorter, one line at a time;
  3. **side goals**: each spec's preconditions (an index in range, a sum not overflowing) become side goals, usually closed by `scalar_tac` or `agrind`;
  4. **conclude**: when the block is gone, what's left is the postcondition, finished by `simp_all` or a short argument.
- For a recursive function: induction on whatever decreases, and the same pattern in each case.

*Voiceover (recorded, F27, 45.28 s; cues s1 7.20 · s2 20.48 · s3 31.84 · s4 39.04):*
> Most Aeneas proofs follow one pattern. First, unfold the function, so the goal is about its body. {s1} Then step. Each step takes the next call in the do block, finds that callee's spec, and replaces the call with what the spec promises about its result. The block gets shorter, one line at a time. {s2} Each spec has preconditions, like an index being in range, or a sum not overflowing. Those become side goals, and scalar tack or ay-grind usually closes them. {s3} When the block is gone, what's left is the postcondition, and the simp all tactic, or a short argument, finishes it. {s4} For a recursive function, do induction on whatever decreases, and run the same pattern in each case.

*Animation, slide S7-3 · The proof pattern*
- **The device: the cairn (recurring 3, introduced here): each `step` lays one stone.** On "pattern." (1.92 s) a call `my_fn x` sits under a summit flag reading `⦃ r => post r ⦄` (*for example*). On "unfold" (3.68 s) the call unfolds like a folded map into its body, three lines: `let a ← f x`, `let b ← g a`, `h b`.
- s1 (7.20 s): on "step." (7.76 s) a flat base stone sets beside the block. On "next" (9.76 s) line 1 lights; on "spec," (12.64 s) the callee's spec flashes beside it, `f x ⦃ a => P a ⦄`; on "replaces" (13.60 s) line 1 lifts off the block and settles on the cairn as a stone inscribed `P a`. On "shorter," (18.00 s) line 2 does the same, a stone `Q b`; the block is one line now.
- s2 (20.48 s): on "preconditions," (21.36 s) a small flag hangs off the first stone, `i.val < len` (*for example*); on "overflowing." (25.36 s) a second, `x.val + y.val ≤ U32.max`. On "scalar" (28.32 s) the first flag folds away, `scalar_tac`; on "ay-grind" (29.52 s) the second, `agrind`.
- s3 (31.84 s): on "gone," (32.48 s) the last line becomes the top stone; on "postcondition," (34.00 s) only the summit flag `post r` is left, resting on the cairn; on "finishes" (37.84 s) `simp_all` and the flag lights green.
- s4 (39.04 s): on "induction" (40.92 s) the trail forks, and a second cairn base sets on the other branch (*for example* one per case); on "same" (43.52 s) both cairns rise the same way, a stone each, quickly.

---

## S8. Proving a loop (~2.7 min) *[§2.4]*

**S8.1: The loop invariant**
- Picture `clear_loop` part-way through: the cursor `i` says where it has got to.
- The spec takes any `i` up to the length (the precondition) and says what the call returns (written for this video from the source's `zero_loop_spec`; Appendix A):
  ```lean
  @[step]
  theorem clear_loop_spec (v : alloc.vec.Vec U32) (i : Usize) (h : i.val ≤ v.length) :
    clear_loop v i ⦃ v' =>
      v'.length = v.length ∧
      (∀ j, j < i.val → v'[j]! = v[j]!) ∧
      (∀ j, i.val ≤ j → j < v.length → v'[j]! = 0#u32) ⦄
  ```
- The result has the same length; every element before `i` is exactly what it was; every element from `i` to the end is zero in the result.
- It says what the loop does from any starting point, not just from zero: that is what lets the proof call it for the rest of the loop.

*Voiceover (recorded, F28, 36.88 s; cues s1 7.44 · s2 14.72 · s3 17.04 · s4 23.68):*
> Now let's prove a loop. Picture clear loop part-way through: the cursor i says where it has got to. {s1} Here's the spec. It takes any i up to the length, which is the precondition, and says what the call returns. {s2} The result has the same length. {s3} Every element before i is exactly what it was. The call starting at i doesn't touch those. {s4} And every element from i to the end is zero in the result. Notice how this is built. It says what the loop does from any starting point, not just from zero. That's what lets the proof call it for the rest of the loop.

*Animation, slide S8-1 · The loop invariant*
- **The device: a you-are-here pin on a row of trail stages.** On "Picture" (1.92 s) a row of eight cells sets, labelled `v`, *for example* `7 3 9 1 4 8 2 6`, drawn as numbered stages of a trail; on "cursor" (4.72 s) a you-are-here pin drops at stage `i = 3`.
- s1 (7.44 s): on "spec." (7.84 s) the Lean card sets above the row. On "up" (10.00 s) `(h : i.val ≤ v.length)` lights amber, and faint pin marks show at every stage from 0 to 8.
- s2 (14.72 s): a second row sets under the first, labelled `v'`, *the result*, empty. On "same" (15.84 s) a ruler spans both rows end to end, and `v'.length = v.length` lights.
- s3 (17.04 s): on "before" (17.96 s) cells 0–2 of `v'` fill from `v` (`7 3 9`), joined to them by thin equality ties; the second conjunct lights.
- s4 (23.68 s): on "zero" (26.24 s) cells 3–7 of `v'` read `0`; the third conjunct lights. On "any" (31.44 s) the pin jumps to stage 1 and then to stage 6, and the lower row redraws each time (copied behind the pin, zero from it on) while the three conjuncts stay lit; on "rest" (36.16 s) the pin returns to stage 3.

**S8.2: Proving shape A**
- The proof for the recursive shape, in outline (*outline*, never run; Appendix A):
  ```lean
    unfold clear_loop
    simp; split
    · step …          -- the recursive call: this same spec
    · simp; scalar_tac  -- i = length: nothing to do
  termination_by v.length - i.val
  decreasing_by scalar_decr_tac
  ```
- Unfold, simplify, split on the `if`. First case: the body indexes, writes the zero and calls `clear_loop` again at `i + 1`; `step` handles each call, and for that last one it uses the very theorem being proved, which is fine as long as the recursion is well-founded. Second case: the vector comes back unchanged, and `scalar_tac` closes what's left.
- `termination_by` says what decreases, the length minus `i`; `decreasing_by scalar_decr_tac` proves it goes down on every call. This is where the loop is shown to terminate, because `partial_fixpoint` never checked it.

*Voiceover (recorded, F29, 52.80 s; cues s1 3.36 · s2 11.84 · s3 27.28 · s4 33.04):*
> Here's the outline of the proof for the recursive shape. {s1} Unfold clear loop, simplify, and split on the if: either i is still inside the vector, or it has reached the end. {s2} In the first case, the body indexes, writes the zero, and calls clear loop again at i plus one. Step handles each call, and for that last one it uses the very theorem we're proving. That's fine, as long as the recursion is well-founded. {s3} In the second case, the vector comes back unchanged, and scalar tack closes what's left. {s4} And here's the part that makes the recursion well-founded. Termination by says what decreases: the length minus i. Decreasing by, with scalar decrease tack, proves that it really does go down on every call. This is where the loop is finally shown to terminate, because partial fixpoint never checked it.

*Animation, slide S8-2 · Proving shape A*
- On "outline" (0.48 s) the Lean card sets, titled *the proof, in outline*.
- s1 (3.36 s): on "Unfold" (3.36 s) line 1 lights teal; on "split" (6.00 s) line 2, and a trail forks below the card: on "inside" (8.64 s) the left branch is signed `i < v.length`; on "end." (10.88 s) the right branch `i = v.length`.
- s2 (11.84 s): on "indexes," (13.36 s) a cairn base (recurring 3, callback) sets on the left branch and two stones go on it, one for the indexing and one for `i + 1`. On "again" (16.52 s) the recursive call `clear_loop v1 i2` lights in the cairn's place; on "very" (22.00 s) its stone is inscribed `clear_loop_spec`, and the theorem's name at the top of the proof lights with it; on "well-founded." (26.04 s) that stone takes a small "?".
- s3 (27.28 s): on "unchanged," (29.64 s) the right branch ends at `ok v`; on "scalar" (30.76 s) a teal `scalar_tac` closes it.
- **The device: the measure as a contour map that every call steps down. `liquidContours`, the video's only use.** s4 (33.04 s): on "Termination" (36.24 s) `termination_by v.length - i.val` lights and `liquidContours` draws a contour map behind the left branch, its bands the values of the measure (*for example* length 8 from `i = 3`: `5, 4, 3, 2, 1, 0`). On "minus" (39.76 s) the bands take their numbers. On "Decreasing" (41.04 s) `decreasing_by scalar_decr_tac` lights; the walker steps down one contour per call, and on "every" (46.32 s) it reaches the floor at `0`, with no contour below it; the effect is off by "call." (46.64 s). On "partial" (50.72 s) the "?" on the recursive stone clears, *terminates*.

**S8.3: Proving shape B**
- For the combinator shape the library gives a ready-made theorem, exactly as in `Aeneas/Std/WP.lean`:
  ```lean
  theorem loop.spec_decr_nat
    (measure : α → Nat) (inv : α → Prop) (post : β → Prop)
    (body : α → Result (ControlFlow α β)) (x : α)
    (hBody : ∀ x, inv x → body x ⦃ r =>
        match r with
        | .done y => post y
        | .cont x' => inv x' ∧ measure x' < measure x ⦄)
    (hInv : inv x) :
    loop body x ⦃ post ⦄
  ```
- You supply three things: a measure (a natural number that should go down, like the length minus `i`), an invariant (holds at the start of each round) and a postcondition (what you want at the end).
- You prove one fact, about a single round: if the body says `done`, the postcondition holds; if it says `cont`, the invariant holds again and the measure is smaller. Show the invariant holds at the start, and the theorem gives the whole loop. If a natural number isn't the right measure, the more general `loop.spec` takes any well-founded one.

*Voiceover (recorded, F30, 42.88 s; cues s1 6.80 · s2 20.32 · s3 32.32):*
> For the combinator shape, the library gives you a ready-made theorem: loop spec decrease nat. {s1} You supply three things. A measure, a natural number that should go down, like the length minus i. An invariant, which holds at the start of each round. And a postcondition, what you want at the end. {s2} Then you prove one fact, about a single round of the body. If the body says done, the postcondition holds. If it says cont, the invariant holds again, and the measure is smaller. {s3} Show the invariant holds at the start, and the theorem gives you the whole loop. If a natural number isn't the right measure, the more general loop spec takes any well-founded one.

*Animation, slide S8-3 · Proving shape B*
- On "ready-made" (2.72 s) the Lean card sets, titled *in the Aeneas library*; on "spec" (4.76 s) `loop.spec_decr_nat` lights.
- **The device: blazes on the waymarks, one stretch checked, then laid end to end.** s1 (6.80 s): a trail draws under the card with five waymark posts (*illustration*) and the summit at its end. On "measure," (8.72 s) `measure` lights and each post takes a painted number, `5, 4, 3, 2, 1`; on "length" (12.16 s) a caption *the length minus i*. On "invariant," (14.00 s) `inv` lights and each post takes a gold blaze; on "postcondition," (17.36 s) `post` lights and a summit register (a small open book) at the summit takes one gold line, *post*.
- s2 (20.32 s): all but one stretch, between the first and second posts, dims. On "single" (22.40 s) `hBody` lights. On "done," (25.12 s) a branch from that stretch runs to the register and `.done y => post y` lights. On "cont," (28.16 s) the stretch runs on to the next post: on "invariant" (29.04 s) its blaze lights, and on "smaller." (31.28 s) its number is seen to be smaller, `measure x' < measure x`.
- s3 (32.32 s): on "start," (33.84 s) `hInv` lights and the first post's blaze lights. On "whole" (35.76 s) the checked stretch copies itself down the trail, stretch after stretch, until it reaches the register, and `loop body x ⦃ post ⦄` lights gold. On "general" (39.60 s) a dim line under the card: `loop.spec`, *any well-founded measure*.

**S8.4: The parent, in one step**
- `clear`'s spec: every element of the result is zero, and the length is unchanged (written for this video):
  ```lean
  theorem clear_spec (v : alloc.vec.Vec U32) :
    clear v ⦃ v' => v'.length = v.length ∧
      ∀ j, j < v.length → v'[j]! = 0#u32 ⦄ := by
    unfold clear
    step
    simp_all
  ```
- Its body is a single call to `clear_loop` at zero. At `i = 0` the loop spec's precondition is trivial, the part about elements before `i` says nothing, and the part about elements from `i` on covers the whole vector.
- The proof: unfold, one step, simplify. Once the loop has its own theorem, the function that contains it costs almost nothing.

*Voiceover (recorded, F31, 31.84 s; cues s1 7.64 · s2 22.40):*
> Finally, the parent. clear's spec says every element of the result is zero, and the length is unchanged. {s1} Its body is a single call to clear loop at zero. At i equals zero, the loop spec's precondition is trivial. The part about elements before i says nothing, and the part about elements from i on covers the whole vector. {s2} So the proof is: unfold, one step, and simplify. Once the loop has its own theorem, the function that contains it costs almost nothing.

*Animation, slide S8-4 · The parent, in one step*
- On "parent." (1.04 s) the Lean card sets with the statement (the three proof lines hidden). On "zero," (4.88 s) `v'[j]! = 0#u32` lights gold; on "unchanged." (6.32 s) `v'.length = v.length`.
- s1 (7.64 s): on "body" (7.92 s) the two-line Lean `clear` sets beside it; on "zero." (10.32 s) `0#usize` lights. On "equals" (12.04 s) S8-1's two rows return (callback) with the you-are-here pin at stage 0. On "trivial." (14.64 s) `0 ≤ v.length` sets with a tick; on "nothing," (17.76 s) the region behind the pin shrinks to nothing; on "covers" (20.56 s) the region from the pin on spans the whole row, every cell `0`.
- **The device: the parent's route, three footprints long, beside the loop's climb.** s2 (22.40 s): the three proof lines reveal as three footprints in a row: on "unfold," (23.68 s) `unfold clear`; on "step," (24.80 s) `step`, which lays one stone inscribed `clear_loop_spec` (recurring 3); on "simplify." (25.60 s) `simp_all`. On "theorem," (28.16 s) the loop's own proof sets beside it, small, as a long climbing route (S8-2's forked trail and contour map, greyed, callback); on "nothing." (31.20 s) the two routes sit side by side, three footprints against the long climb.

---

## S9. Outro (~1.1 min) *[§6]*

**S9.1: Four rules**
- One: every mutable reference becomes a value, and its new value comes back out.
- Two: a returned borrow becomes a value and a backward function that puts the new value back. A get and a put.
- Three: every function returns a `Result`; your preconditions rule out the `fail` and `div` exits.
- Four: give every function a spec, loops included, mark it with `@[step]`, and the specs compose, so proofs are built bottom-up.
- Read the shape. Write the spec. Step through it.

*Voiceover (recorded, F32, 35.76 s; cues s1 8.72 · s2 16.72 · s3 23.52 · s4 32.48):*
> So here are the four rules for reading it. One: every mutable reference becomes a value, and its new value comes back out. {s1} Two: a returned borrow becomes a value, and a backward function that puts the new value back. A get and a put. {s2} Three: every function returns a Result. Your preconditions rule out the fail and div exits. {s3} And four: give every function a spec, loops included, mark it with step, and the specs compose, so proofs are built bottom-up. {s4} Read the shape. Write the spec. Step through it.

*Animation, slide S9-1 · Four rules*
- **The device: the summit register (callback of S8-3's book), four rules signed in.** On "four" (0.92 s) the register opens at a clean page, with S0-3's route card (callback) clipped to its corner. On "One:" (2.88 s) the first line writes, *values, not references*, with S1-1's value chip as its mark; on "back" (7.68 s) a small return hook beside it.
- s1 (8.72 s): on "Two:" (8.72 s) line two, *a get and a put*, with the two slots as its mark; on "put." (15.76 s) the put side turns magenta.
- s2 (16.72 s): on "Three:" (16.72 s) line three, *checked execution*, with the fingerpost (recurring 2) as its mark; on "preconditions" (20.08 s) its fail and div arms take their tape.
- s3 (23.52 s): on "four:" (23.76 s) line four, *specs compose*, with the cairn (recurring 3) as its mark; on "step," (28.08 s) `@[step]` in green beside it; on "bottom-up." (31.36 s) the cairn's stones light from the bottom up.
- s4 (32.48 s): the route card's three legs light in turn: on "Read" (32.48 s) *read the shape*; on "Write" (33.60 s) *write the spec*; on "Step" (34.80 s) *step through it*. Nothing moves after.

**S9.2: Where the code comes from, and the last word**
- To get code like this for your own crate (*sketch*): run Charon with the Aeneas preset, then Aeneas with the Lean backend, and work in a Lean project that depends on the Aeneas library:
  ```
  charon cargo --preset=aeneas
  aeneas -backend lean -split-files -dest … crate.llbc
  ```
- The opening page again: the function inside the result is a way to put a borrow back; `cont` and `done` are a loop deciding whether to go round again; `partial_fixpoint` means termination is left to your proof.
- It's not alien code anymore: it's your Rust program, with every effect written down.

*Voiceover (recorded, F33, 31.44 s; cues s1 11.44 · s2 25.68):*
> To get code like this for your own crate, run Charon with the Aeneas preset, then Aeneas with the Lean backend, and work in a Lean project that depends on the Aeneas library. {s1} And here's the page we started with. The function inside the result is a way to put a borrow back. Cont and done are a loop deciding whether to go round again. Partial fixpoint means termination is left to your proof. {s2} It's not alien code anymore. It's your Rust program, with every effect written down.

*Animation, slide S9-2 · Where the code comes from, and the last word*
- On "crate," (1.68 s) a trailhead board sets (*sketch*), with S0-2's strip small above it (callback). On "Charon" (2.72 s) its first line, `charon cargo --preset=aeneas`; on "Aeneas" (5.20 s) the second, `aeneas -backend lean -split-files -dest … crate.llbc`; on "project" (8.16 s) a dim third, *a Lake project that requires the Aeneas Lean library*.
- **The device: the opening page, each strange piece labelled with its rule (callback of S0-1, without the static).** s1 (11.44 s): on "page" (12.04 s) the board slides aside and S0-1's page returns, clear, its four amber "?" tags still on. On "function" (13.76 s) the tag on `(T → (T × T))` turns into a magenta label, *a way to put a borrow back · rule 2*; on "Cont" (17.52 s) and "done" (18.24 s) the tags on `cont` and `done` become *a loop deciding · rule 4*; on "Partial" (21.60 s) the tag on `partial_fixpoint` becomes *termination: your proof*.
- s2 (25.68 s): on "alien" (26.08 s) the page comes up to full brightness; on "effect" (30.00 s) a caption sets under it, *your Rust program, every effect written down*, and nothing moves after.

---

## Appendix A: Facts and corrections

From the old outline's Check notes and "Corrections to the source" (read, not run, against the Aeneas source at commit 7d2dc39). Those that bear on what is shown:
1. **`incr` is the one-value case.** The source translates `fn incr(x: &mut i32) -> i32 { *x = *x + 1; *x }` to `def incr (x : I32) : Result I32`, which drops the updated `x`. The screen uses the test suite's one-value case, `fn incr(x: &mut u32) { *x += 1; }` ⇒ `def incr (x : U32) : Result U32 := do x + 1#u32` (`tests/lean/NoNestedBorrows.lean` l. 522), and shows the returning case with the real `read_then_incr` (l. 534, `Result (U32 × U32)`, `ok (x, x1)`) and `call_incr` (l. 528).
2. **`choose`'s closure.** The generated code names it (`then let back := fun x1 => (x1, y); ok (x, back)`, l. 235–243); the source inlines it (`ok (x, fun z => (z, y))`). They are the same; S2.2 shows the real signature, S2.3 the inline body, titled *closure written inline*. `choose_test` (S2.4) is the real translated test (l. 248–254).
3. **`ok`, `fail` and `div` are outcomes, not constructors.** At this commit `Result α` is an interaction tree (`ITree RustEffect α`, `Aeneas/Std/Primitives.lean`), with `Result.ok`, `Result.fail` and `Result.div` defined on top. They are written and read as before, and the error kinds are unchanged (`assertionFailure`, `integerOverflow`, `divisionByZero`, `arrayOutOfBounds`, `maximumSizeExceeded`, `panic`, `undef`); S3.1 shows the five the voice names. The screen says "outcomes", never "constructors", and gives the internal change no time.
4. **`-split-files` splits by kind**, types, functions and templates into separate files (Aeneas's help text in `src/Main.ml`), not "one file per declaration group" as the source says twice. S4.1 shows that layout.
5. **`Vec` has its full path.** Generated code writes `alloc.vec.Vec U32`, not `Vec U32` (S4.3, S5).
6. **The generated header** is `open Aeneas Aeneas.Std Result ControlFlow Error` (seen in `tests/lean/NoNestedBorrows.lean`), which is why bare `ok`, `fail`, `cont` and `done` appear (S4.3). Generated files write scalar types as `Std.U32`, `Std.Usize`; the screen drops `Std.`, as the old deck did, and reflows long lines and elides `index_mut`'s instance argument (`core.slice.index.SliceIndexUsizeSlice Std.U32`) as `…`.
7. **`partial_fixpoint` is accepted without a termination proof.** The source says the recursive `_loop` is defined "with Lean's termination checker verifying termination", but its own example ends in `partial_fixpoint`, which is how Lean accepts a definition *without* one. Termination is proved later, in the spec's proof (`termination_by`, `decreasing_by`). S5.2 and S8.2 say so.
8. **Which loop shape you get** (an addition, not a fix): `-loops-to-rec` "Always extract loops to recursive functions" (shape A), `-loops-no-rec` "Never attempt to extract loops to recursive functions" (shape B); with neither, Aeneas decides loop by loop. The same Rust `clear` comes out as shape B in `tests/lean/Loops.lean` (default options) and as shape A in `tests/lean/LoopsRec.lean` (`-loops-to-rec`). The source's own loop example (`zero` / `zero_loop`) elides its body; the screen uses `clear`, which has the same shape and a real body.
9. **The addition bound is `≤`.** The library's spec states `↑x + ↑y ≤ UScalar.max ty` (`Aeneas/Std/Scalar/Ops/Add.lean`); the source's `add_spec` uses `<`, stronger than needed. S6.1 shows the spec's shape in `U32` form with `≤`, labelled *the shape of the addition spec (U32 form)*.
10. **Tactic names.** `step`, `step*`, `scalar_tac`, `scalar_decr_tac` and `agrind` exist at this commit (`Aeneas/Tactic`); `progress` and `progress*` are deprecated aliases (S6.3).
11. **`list_nth_mut1_spec`** is shown as the source states it, with `l.toList[i.val]!`; Aeneas's tutorial solutions write `l.toList[i.val]`, which says the same under the precondition. The source's three-line proof (`unfold …; step*; simp_all`) is shorter than the tutorial's worked proofs; nothing is run, so S7 shows the spec exactly and the proof only as the four-step pattern.
12. **`clear_loop_spec` and `clear_spec`** are the source's `zero_loop_spec` renamed to the `clear` example, written for this video and never checked. The shape-A proof outline (`unfold`, `simp; split`, `step`, `scalar_tac`, `termination_by`, `decreasing_by scalar_decr_tac`) follows Aeneas's own hash-map proofs (`tests/lean/Hashmap/Properties.lean`, `termination_by slots.val.length - i.val`, `decreasing_by scalar_decr_tac`); it is titled *the proof, in outline*, not shown as checked text.
13. **`loop.spec_decr_nat`** (S8.3) is exactly as in `Aeneas/Std/WP.lean` (l. 784–795, universe arguments `{α : Type u} {β : Type v}` left off): `measure`, `inv`, `post`, the body, and the one obligation `hBody` (each round is `done y` with `post y`, or `cont x'` with `inv x'` and a smaller measure), plus `hInv`.
14. **Numbers:** `U32.max` = 4,294,967,295; 4,000,000,000 + 500,000,000 = 4,500,000,000 > 4,294,967,295, and each summand fits in a `U32`. `choose_test`'s trace: `choose true 0 0` gives `z = 0`, `z1 = 1`, `choose_back 1 = (1, 0)`. `choose false 3 7` gives `z = 7` and `back 10 = (3, 10)`. On `[7, 3, 9, 1, 4, 8, 2, 6]` from `i = 3`, `clear_loop` returns `[7, 3, 9, 0, 0, 0, 0, 0]` and the measure runs 5, 4, 3, 2, 1, 0. On `[7, 3, 9]` shape B's rounds give `[0, 3, 9]`, `[0, 0, 9]`, `[0, 0, 0]`, then `done`.
15. **`sum_three`** is the source's own example (`sum_three a b c := do let ab ← a + b; ab + c`), with the signature the old deck gave it; it is labelled *example*.
16. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the static (S0-1); the pipeline tokens and side paths (S0-2); the route card (S0-3, S9-1); the borrow arrow and value chips (S1-1); the value box seen double and the return tray (S1-2); the peeled shells and heap cell (S1-3); the region bubble (S2-1); the slots and the lens (S2-3, S2-5, S5-2); the value trace and the dashed Rust row (S2-4); the fingerpost, tapes and mist (S3); the stile and token (S3-2); the sweep, padlocks and import lines (S4-1); the vertical scale and band (S4-2); the flying prefixes (S4-3); the cut line (S5-1); the switchbacks (S5-2); the state panel (S5-3); the terminal strip and thumbnails (S5-4); the gloss (S6-1); the trail map, scrub and routes (S6-2); the legend symbols (S6-3); the cycling values (S7-1); the cairn and summit flag (S7-3, S8-2, S8-4); the trail stages and pin (S8-1, S8-4); the contour map (S8-2); the waymarks, blazes and register (S8-3, S9-1); the trailhead board (S9-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied L-L-B-C, u-thirty-two(s), U-thirty-two(s), scalar tack, scalar decrease tack, spec decrease nat, em-assert, ay-grind, Types External and Funs External; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| LLBC | "L-L-B-C" | F02 |
| F*, HOL4 | "F-star", "HOL four" | F02 |
| `u32`, `U32`, `u32`s, `U32`s | "u-thirty-two", "U-thirty-two", "u-thirty-twos", "U-thirty-twos" | F04, F13, F16, F18 |
| `'a` | "tick a" | F07 |
| `choose_back`, `index_mut_back` | "choose back", "index mut back" | F10, F19 |
| `massert` | "em-assert" | F14 |
| `Types.lean`, `Funs.lean` | "Types dot lean", "Funs dot lean" | F15 |
| `TypesExternal`, `FunsExternal` | "Types External", "Funs External" | F15 |
| `-split-files` | "the split files option" | F15 |
| `i8 … i128`, `u8 … u128` | "i eight to i one-twenty-eight", "u eight to u one-twenty-eight" | F16 |
| `1#i32` | "One hash i thirty-two" | F16 |
| `.val` | "dot val" | F16 |
| 4,294,967,295 | "four billion, two hundred ninety-four million and change" | F16 |
| `alloc.vec.Vec` | "alloc dot vec dot Vec" | F17 |
| `_loop`, `clear_loop` | "underscore loop", "clear loop" | F18 |
| `partial_fixpoint` | "partial fixpoint" | F01, F19, F29, F33 |
| `-loops-to-rec`, `-loops-no-rec` | "Loops to rec", "Loops no rec" | F21 |
| `step*`, `progress*` | "step star", "progress star" | F24 |
| `scalar_tac` | "Scalar tac" (F24), "scalar tack" (F27, F29) | F24, F27, F29 |
| `simp_all` | "simp all" | F24, F27 |
| `agrind` | "ay-grind" | F24, F27 |
| `list_nth_mut1` | "list nth mut one" | F25 |
| i-th, `x'` | "i-th", "x prime" | F25 |
| `termination_by`, `decreasing_by` | "Termination by", "Decreasing by" | F29 |
| `scalar_decr_tac` | "scalar decrease tack" | F29 |
| `loop.spec_decr_nat` | "loop spec decrease nat" | F30 |

## Appendix C: Build plan

A Remotion project in `products/read-spec-step/video/`, from the Aeneas kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/step-until-stuck/video`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/palette.ts` (unchanged), `src/lean.tsx` (`paintLean`, `paintRust`, `CodePanel`), `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, and `tools/` (timing and stills). `GoalView.tsx` is copied but **not used**: this video has no goal view. Add `src/palette2.ts` for this video's new roles (LLBC blue #5b9dff, put magenta #f07ad8, trail tan #c9a77c, stone #8e96ad, contours #5b6b9a), and `src/motifs.tsx` for the recurring elements: the fingerpost (three arms with per-arm state: lit, taped, fallen away, ghost struck), the cairn (stones with inscriptions, laid at times), and the trail pieces used more than once (route card, slots pair, you-are-here row, summit register). The countdown ring is the kit's `Ring`.
2. **Audio.** Copy `deck/audio/F01.mp3 … F33.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 33 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F33`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'38.24s'`, the word's start as written in this outline); a helper `at('partial', 38.24)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F11 and F26 each have one 4.0 s gap (at 7.81 s and 8.59 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window: `whiteNoise` (S0-1, on the page card only, 6.88–19.44 s, its strength stepping down as each strange piece punches through; the pieces themselves are drawn above the effect layer), `chromaticAberration` (S1-2, on the value box only, 7.92–11.40 s), `magnify` (S2-3, inside the lens over x's slot, 26.24–33.60 s), `turbulentDisplace` (S3-2, on line 2 of `sum_three` only, 24.64–25.84 s), `radialWipe` (S5-3, on the state panel, three sweeps from 24.08 s to 26.32 s, each from one state to the next), `liquidContours` (S8-2, behind the left branch, 36.24–46.64 s). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `radialWipe` is a transition between two images, so render each state as its own layer and drive the wipe's progress per sweep; `liquidContours` generates its own pattern, so mask it to the contour map's region and draw the band numbers as plain DOM above it; `magnify` needs its centre and radius tied to the lens outline. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time, checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no goal view, no device repeated outside the named recurring elements and callbacks); then render to `out/read-spec-step.mp4` (1920×1080). Expected length about 19:36.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Read, Spec, Step*, the old deck's title, kept: the recorded voice names the three parts (F03) and ends on "Read the shape. Write the spec. Step through it." (F32). The old outline's alternatives (*Get, Put, Step*; *Reading the Translation*) are dropped.
- **Recorded lines that break a rule:** none. F03 ("So this video has three parts") and F33 ("here's the page we started with") refer only to this video; F19's "That job comes later, in the proof" points to S8.2 of this video. The voice names no person, no source, no section and no other video.
- **The old outline's open decisions, settled:**
  - The one-frame pipeline recap is kept (S0.2, F02 is recorded); being standalone, it refers to nothing outside the video.
  - Shape B gets its own frame in both places, as recorded: F20 (the definition) and F30 (the proof).
- **On screen versus the old reveal.js deck:**
  - The old conveyor of five machines (F02) becomes a strip with three tokens riding it, one per property, so nothing echoes the conveyor of earlier videos; the other backends become side paths.
  - The old road map of three numbered stops (F03) becomes a route card's elevation profile, called back in S9-1.
  - The old two-sided pictures for `incr` and `read_then_incr` keep their real code; the device is the borrow arrow turning into a value (S1-1) and the value seen double (S1-2).
  - The old magnifier icon for lenses (F09) becomes the `magnify` effect on the slot itself; in S5-2 the get/put is a callback of the slots without the lens.
  - The old function box with three exits (F12, F14) becomes the fingerpost, kept as recurring element 2.
  - The old shaded "never runs" line (F13) keeps its meaning; the `←` is drawn as a stile.
  - The old six file cards (F15) keep their names; the device is the re-run sweep, which shows what "rewritten" and "yours" mean.
  - The old ruler for `U32.max` (F16) becomes a band under a ceiling on an unbounded vertical scale, so nothing echoes a horizontal powers-of-ten zoom.
  - The old three-way table for the loop options (F21) becomes a command line whose flag changes an output thumbnail; the old drawer for `@[step]` (F23) becomes a waymark on a trail map; the old six tool cards (F24) become a map legend, so nothing echoes a tool rack.
  - The old shrinking goal sketch (F27) is replaced by the cairn, kept as recurring element 3: no goal view appears anywhere.
  - The old row of cells with a cursor (F28) becomes a you-are-here pin on two rows, before and after, with the pin moved to show "from any starting point"; the old shrinking bar for `termination_by` (F29) becomes the contour map; the old three-blank form for `loop.spec_decr_nat` (F30) becomes blazed waymarks and one checked stretch laid end to end.
  - The old four rule cards (F32) become four lines signed into the summit register.
- **`step` without a goal view.** The other Aeneas videos already show `step` in depth on a goal view. Here it is a route passing a waymark (S6-2), a footprint in a legend (S6-3), a stone on a cairn (S7-3, S8-2, S8-4), and three footprints against a long climb (S8-4).
- **Example values** are added where a picture needs them, each tagged *for example*: `x = 5` (S1-1); the list `[p, q, r, s]` (S7-1); the vector `[7, 3, 9, 1, 4, 8, 2, 6]` (S8-1, S8-2, from the old deck); `[7, 3, 9]` (S5-3); the side-goal formulas in S7-3. All are computed (Appendix A.14).
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `whiteNoise` code you can't read yet, `chromaticAberration` two views of one value, `magnify` the lens, `turbulentDisplace` the value that doesn't fit, `radialWipe` a round of the loop, `liquidContours` the measure going down.

### Build deviations (Remotion build, 2026-12-10)

- **Heavy effects.** `whiteNoise`, `chromaticAberration`, `turbulentDisplace` and `radialWipe` were built as planned, on their windows. For `magnify` the lens magnification is kept low, and x's value stays visible in its slot during the get, so the lens has something to enlarge. For `liquidContours`, a CSS mask around the effect made `HtmlInCanvas` fail ("no cached paint record"). Instead the effect is sized to the map region (x 70–630, y 670–1000) and an inset vignette is drawn above it. The six band lines and the numbers 5…0 are SVG/DOM above the effect. It fades in at 36.24 s, fades out from 46.32 s, and its list is empty from 46.64 s.
- **Sub-24 px text avoided:**
  - The small fingerpost in S3-2 drops its arm lettering; `fail integerOverflow` beside it says which arm is taken.
  - In S9-1 the arm labels are drawn as 26 px text beside a 0.48-scale fingerpost.
- **S9-2:**
  - S0-2's strip is shown at full size above the board. Scaled down, it would fall below the size floor.
  - The page is placed 150 px lower than in S0-1, so that it sits under the headline.
  - The `back` tags turn magenta along with the function type, under the rule-2 label.
- **S8-2:**
  - The proof card is titled *the proof of `clear_loop_spec`, in outline*, so the theorem's name can light on "very".
  - The recursive stone reads `clear_loop v1 i2` until it is re-inscribed `clear_loop_spec`.
- **S8-4:** the Lean `clear` is the same three-line reflow used in S5-4, not two lines. The loop's own proof is a simplified greyed drawing: a fork, contour lines and a small cairn.
- **Captions added:**
  - S0-2: three property labels.
  - S3-3: the "job of a specification" list.
  - S7-3: a numbered list of the four steps.
  - S8-1: *what the loop does from any starting point*, top right.
  - S8-3: a "you supply three things" column.
- **Other changes:**
  - In S5-1 the Rust card switches to a three-line *loop lifted out* version once the loop has gone.
  - In S2-1 and S2-3 the slots hold the symbolic type `T` before any value arrives.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`, the old outline's section) | Source (§ of the overview, lines 223–686) |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open (hook) | §1 |
| F02 | S0.2 | 1 Cold open (pipeline recap) | §1 |
| F03 | S0.3 | 1 Cold open (title, road map) | — |
| F04 | S1.1 | 2 Values, not references (`incr`) | §2.1 |
| F05 | S1.2 | 2 Values, not references (why; the returning case) | §2.1 |
| F06 | S1.3 | 2 Values, not references (table) | §3.4, §6 |
| F07 | S2.1 | 3 Handing back a borrow (`choose`) | §2.2 |
| F08 | S2.2 | 3 Handing back a borrow (the type) | §2.2 |
| F09 | S2.3 | 3 Handing back a borrow (body, lens) | §2.2, §6 |
| F10 | S2.4 | 3 Handing back a borrow (`choose_test`) | §2.2, §4.5 |
| F11 | S2.5 | 3 Handing back a borrow (pause beat 1) | §2.2 |
| F12 | S3.1 | 4 Result (three outcomes) | §2.3 |
| F13 | S3.2 | 4 Result (`do`, bind) | §2.3 |
| F14 | S3.3 | 4 Result (`massert`, a spec's job) | §2.3, §6 |
| F15 | S4.1 | 5 Generated files (six files) | §3.1 |
| F16 | S4.2 | 5 Generated files (scalars) | §3.2, §3.3 |
| F17 | S4.3 | 5 Generated files (collections, conventions) | §3.4 |
| F18 | S5.1 | 6 Loops become functions | §2.4 |
| F19 | S5.2 | 6 Loops (shape A) | §2.4 |
| F20 | S5.3 | 6 Loops (shape B) | §2.4 |
| F21 | S5.4 | 6 Loops (which shape; one theorem per loop) | §2.4 |
| F22 | S6.1 | 7 Writing a spec (notation) | §4.1, §4.2 |
| F23 | S6.2 | 7 Writing a spec (two names; `@[step]`) | §4.1, §4.5 |
| F24 | S6.3 | 7 Writing a spec (tactic kit) | §4.3 |
| F25 | S7.1 | 8 Specs for backward functions (`list_nth_mut1`) | §4.5 |
| F26 | S7.2 | 8 Specs for backward functions (pause beat 2) | §4.5 |
| F27 | S7.3 | 8 Specs for backward functions (proof pattern) | §4.6 |
| F28 | S8.1 | 9 Proving a loop (invariant) | §2.4 |
| F29 | S8.2 | 9 Proving a loop (shape A) | §2.4 |
| F30 | S8.3 | 9 Proving a loop (shape B) | §2.4 |
| F31 | S8.4 | 9 Proving a loop (the parent) | §2.4 |
| F32 | S9.1 | 10 Outro (four rules) | §6 |
| F33 | S9.2 | 10 Outro (setup, last word) | §1, §6 |

Not used, as in the old outline: project setup beyond one line (S9.2); the source's `add` example (only the addition spec's shape appears, S6.1); the `zero` / `zero_loop` sketch (replaced by `clear`); the source's three-line proof of `list_nth_mut1_spec` (shown only as the pattern, S7.3).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (code cards, fingerpost, cairn, countdown ring) are not counted as devices except where they are introduced.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | static over a page of generated Lean; four strange pieces punching through with "?" tags | `whiteNoise` |
| S0-2 | three tokens riding the Rust → LLBC → Lean strip, one per property; dim side paths for other backends | — |
| S0-3 | a route card's elevation profile drawn leg by leg: read, spec, step | — |
| S1-1 | a borrow arrow shrinking into a value chip that goes in, and a new value coming out | — |
| S1-2 | one value box seen double when a second `&mut` reaches it; a return tray with a slot per mutable argument | `chromaticAberration` |
| S1-3 | wrappers peeling off types (`&mut`, `&`, `Box`), leaving only `T` | — |
| S2-1 | the region `'a` as a bubble that pops, and a write with two possible landings | — |
| S2-2 | the result type parsed into a tree of nested underlines, folded into two chips | — |
| S2-3 | the lens: a magnifier over one slot, read through and written back through | `magnify` |
| S2-4 | a value trace beside the code; the Rust line that is never written, as a dashed row | — |
| S2-5 | S2-3's two slots with `3` and `7`; `10` dropped into y's (pause ring; callback) | — |
| S3-1 | the fingerpost with three arms and the error kinds hanging from `fail` (introduced) | — |
| S3-2 | each `←` as a stile; a token stopped at the overflowing line | `turbulentDisplace` |
| S3-3 | tape across the fingerpost's `fail` and `div` arms, relabelled *preconditions* | — |
| S4-1 | a re-run sweep that rewrites the generated files and leaves yours | — |
| S4-2 | a bounded band under a ceiling on an unbounded vertical scale | — |
| S4-3 | namespace prefixes lifting off four names into the `open` line | — |
| S5-1 | the `while` block cut out, its outside names rising into the header as parameters | — |
| S5-2 | switchbacks up a slope, one turn per call; a dashed "?" stretch for `partial_fixpoint` | — |
| S5-3 | a state panel swept round once per round until `done` | `radialWipe` |
| S5-4 | a command line whose flag turns the output thumbnail from shape A to B to "?" | — |
| S6-1 | the braces read as a sentence, word by word; the fingerpost left with `ok` only | — |
| S6-2 | `@[step]` as a waymark pin on a trail map; callers' routes crossing over `f`'s body | — |
| S6-3 | the tactic kit as a map legend, old names arrowed to new | — |
| S7-1 | "for any" as values cycling through one slot while the rest stay pinned | — |
| S7-2 | `z` dropped into cell 1, `b` pushed out and named `x` (pause ring) | — |
| S7-3 | the cairn: each `step` lays one inscribed stone; side flags folded away (introduced) | — |
| S8-1 | a you-are-here pin on two rows (before, result), moved to show "from any starting point" | — |
| S8-2 | a trail fork for `split`; a stone inscribed with the theorem itself; the measure as a contour map stepped down to 0 | `liquidContours` |
| S8-3 | blazed, numbered waymarks; one stretch checked, then laid end to end to the summit register | — |
| S8-4 | the parent's three footprints beside the loop's long climb (callback S8-1's pin) | — |
| S9-1 | the summit register with four rules signed in (callbacks S0-3, S8-3) | — |
| S9-2 | a trailhead board; the opening page relabelled rule by rule (callbacks S0-1, S0-2) | — |
