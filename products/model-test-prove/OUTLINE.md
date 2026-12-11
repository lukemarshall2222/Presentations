# Model, Test, Prove *(working title)*
### Where the Rust standard library goes when Aeneas translates your code: writing a Lean model of a std function, turning its documentation's examples into tests and specs, the vocabulary of the whole workflow, and the manifest that maps Lean back to Rust

*An outline for a presentation of the last three short pages of the Aeneas documentation, at commit 7d2dc39 (2026-12-04):*
- *"Adding a Model of the Rust Standard Library" (`documentation/std-models.md`), lines 2136–2208 of `material/aeneas-documentation.md`;*
- *the "Aeneas / Lean Verification Glossary" (`documentation/glossary.md`), lines 2212–2297;*
- *"`translation.json` produced by `-emit-json`" (`documentation/emit-json.md`), lines 2301–2373.*

*Bracketed headings name the source's sections, for the builder only. All claims were checked against the Aeneas source at the same commit (read-only copy in the scratchpad, `aeneas-src/repo`). The running example is real: Aeneas's own model of `Result::map` (`backends/lean/Aeneas/Std/Core/CoreResult.lean`) and its test crate `tests/src/results.rs`, with the generated `tests/lean/Results/Results.lean` and the proofs `tests/lean/Results/Properties.lean`.*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the documentation", "the glossary", "this page", "skill file" or any section name, and never refers to another video. A short recap introduces Aeneas, so no earlier viewing is needed.
- **One video, three sources, one story.**
  - The std-models page is the spine: model, test, prove.
  - The manifest page is the last stop: what Aeneas tells you about what it produced.
  - The glossary is not read out as a list. Its terms are **defined on screen as they come up**, as term cards; the project-structure entries become the map of a project in S7. Glossary entries that other topics already need (tactics, proof patterns) appear only as cards when used.
- **The real example over the illustrative one.** The material's sketch uses an `incr` function over `Result::map` and proves `incr_ok`/`incr_err`. The repository has the real thing for the same combinator: `doubled` (adapted from Rust's own `Result::map` documentation example) and `scale` (a capturing closure), with four proofs. The video uses those, and keeps the material's point exactly.
- **Reviewed, not run.** Nothing in Aeneas, Charon, Lean or Cargo was built or executed. `check/check.py` models the examples, their overflow boundaries and the manifest's loop rules: 13 checks, all passing.
- **It shows today's Aeneas.** Where the glossary has drifted from the code, the screen follows the code (Appendix A).
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S2.3, S3.3 and S6.3), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.** The rules:
  - Each animation shows what the narration is on: which lane the value takes, which name binds to which, which file is checked, which entry shares which id. None is decoration; one moving idea per slide, moving only while the narration is on it.
  - During each countdown only the question and the ring show, and nothing moves or hints at the answer.
  - Code is the repository's, character for character; values come from `check/check.py`; invented pictures (the Rust documentation page, the test-runner output, the longer proof in S5-2, the proof cards in S0-1) are tagged *illustration*, and the manifest's `def_id` numbers are *illustration*.
  - **Recurring elements:** the **term card and glossary rail** (cards slide in on their word and dock at the right edge; introduced S1-1, filled through S7-1, fanned out once in S8-1); the **four divider tabs** model / test / prove / map (S0-2, lit as section markers in S2–S6, callback S8-1); the **goal view** in S7-1 only, in the shared look of the earlier Aeneas videos; S2-2's **Ok/Err lanes** are called back in S2-3, S3.2's terminals in S3-3.
  - **Heavy effects, each used once and for one meaning:** `vignette`, every proof's trust converging on the hand-written model (S0-1); `linearGradientTint`, the same program changing language along the pipeline (S1-1); `emboss`, the Rust name pattern pressed into the Lean definition (S2-1); `tile`, one documented example multiplying into every test case (S3-1); `scanlines`, output from a running process, the two test runs (S3-2); `noiseDisplacement`, a wrong value that doesn't hold up (S3-3). `flannel` was allotted and left unused.
  - First choices that collided with earlier outlines and were replaced: a signature line on the model (now proof arrows converging under a vignette); a call counter and a sealed jar for the closure (now a closure box whose lid lifts once); a coloured thread for `post` (now a travelling highlight band); a 2×2 coverage grid and a cut gem for the facets (now hanging facet tags); punched cards for the `def_id` join (now two cards aligned on one guide line); a staple for `loop` + `parent_lean_name` (now a short joining bar); breadcrumbs and a label maker for loop paths (now path labels assembling as the camera steps in); a credits roll for the close (now the rail fanning out once); masking tape over `sorry` (now a highlighted gap the tactics push out).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 11 min: 9 sections, 17 beats, about 8,900 characters at the real eleven_v4 rate (about 13.7 characters a second). |
| **Assumed audience** | Someone who has heard of Aeneas and knows a little Lean and Rust; perhaps a contributor-to-be. Specs and `step` are recapped in one beat. |
| **Thesis** | Aeneas never translates the Rust standard library; it calls Lean *models* of it. A good model is a small contract with three parts: **the model**, named after its Rust path, annotated so Aeneas can find it, and faithful to Rust where it matters; **the tests**, every example in its Rust documentation, checked in Rust and evaluated in the Lean build; and **the proofs**, a spec theorem shaped so that `step` uses it without help, and specs of the examples that each prove by `unfold` and `step*`. When a proof needs more than that, fix the spec, not the proof. Afterwards, `-emit-json` writes a manifest of what Aeneas produced and where each piece came from. |
| **One-line answer** | Model it like Rust, test it with Rust's own examples, and spec it so every proof is `unfold`, `step*`. |

**Terminology** (each said once, where it first appears, with a term card):
- **Aeneas; Charon; LLBC.**
- **`Result`; `ok`/`fail`.**
- **Backward function.** The glossary's "backward continuation"; see A.1.
- **Spec; `⦃ ⦄`; step theorem.** The glossary calls this a "progress theorem"; see A.2.
- **`step`, `step*`.**
- **Model** (of a std function), **name pattern**, **`rust_fun`**.
- **`#[verify::test]`; `#guard … reducesTo`.**
- **`partial_fixpoint`.**
- **Manifest; `def_id`; loop position.**
- **`ControlFlow`/`loop`.** Once, in the manifest beat on loops.
- **Project files:** `Types.lean`, `Funs.lean`, `FunsExternal.lean`, `Properties/`, `Spec.lean`.

### Notation on screen
- **Rust** in mono, rust orange; **Lean** in mono with the Aeneas kit's colours. JetBrains Mono lacks `⦃ ⦄`; draw them as the kit does.
- **Term cards:** a small card that slides in with a word and a one-line definition, then docks in a glossary rail at the edge. It is the video's recurring element. The rail is the glossary, built up as the video goes.
- **JSON** in mono, keys in one tone and values in another.
- **Never more than about 4 lines of text** besides a code panel.

### Running examples (real, from the repository at this commit)
- **The model** (`Std/Core/CoreResult.lean`):
  ```lean
  /-- Model of `Result::map` (<https://doc.rust-lang.org/std/result/enum.Result.html#method.map>).
  The closure is called exactly once on `Ok`, and never on `Err`; `map` itself can't panic, but the closure can. -/
  @[expose, rust_fun "core::result::{core::result::Result<@T, @E>}::map"]
  def core.result.Result.map {T E U F : Type _} (fnOnce : core.ops.function.FnOnce F T U)
    (x : core.result.Result T E) (f : F) : Std.Result (core.result.Result U E) :=
    match x with
    | .Ok value => do
        let mapped ← fnOnce.call_once f value
        ok (.Ok mapped)
    | .Err error => ok (.Err error)
  ```
- **Its spec theorem** (same file):
  ```lean
  @[step]
  theorem core.result.Result.map.spec_Ok {T E U F : Type _}
      (fnOnce : core.ops.function.FnOnce F T U) (value : T) (f : F) {post : T → U → Prop}
      (hf : fnOnce.call_once f value ⦃ post value ⦄) :
      core.result.Result.map fnOnce (.Ok value : core.result.Result T E) f ⦃ y =>
        ∃ mapped, y = .Ok mapped ∧ post value mapped ⦄
  ```
  The `post` is the closure's own postcondition, which `step` infers when called with `+inferPost`.
- **The test crate** (`tests/src/results.rs`): `doubled` maps `|i| i * 2` over a `Result<i32, ()>` and returns an `Option`; `scale` maps `move |x| x * y`. The asserts:
  - `doubled(Ok(1..4))` gives `Some(2, 4, 6, 8)`, and `doubled(Err(()))` gives `None`;
  - `scale(Ok(3), 5)` gives `Ok(15)`, and `scale(Err(true), 5)` gives `Err(true)`.
  - The generated Lean has `#guard (test_doubled).reducesTo ()`.
- **The proofs** (`tests/lean/Results/Properties.lean`): `doubled_ok`, `doubled_err`, `scale_ok`, `scale_err`. Each is `unfold` then `step*`, with `+inferPost` on the two `_ok` ones. They are preceded by one `attribute [local step_simps]` line naming the two closures' `call_once`. For example:
  ```lean
  theorem doubled_ok (i : I32) (h : I32.min ≤ i.val * 2 ∧ i.val * 2 ≤ I32.max) :
      doubled (.Ok i) ⦃ o => ∃ n, o = some n ∧ n.val = i.val * 2 ⦄ := by
    unfold doubled
    step* +inferPost
  ```
- **Modelled boundaries (`check/check.py`):**
  - `doubled` succeeds at `i = 2^30 − 1` and fails at `2^30`, and succeeds at `−2^30` but fails at `−2^30 − 1`. That is exactly the precondition.
  - `scale` fails at `65536 × 65536`.
  - On `Err`, the closure is never called.
- **The manifest example** (tagged *illustration* for its ids). The tutorial's `zero` and its loop:
  - `tutorial.zero`, at `src/lib.rs` lines 162–168, marked reducible;
  - `tutorial.zero_loop`, lines 164–167, with `loop.pos = [0]` and `parent_lean_name = "tutorial.zero"`.

  Both entries share one `def_id`. The names, lines and the reducible mark are read from the generated `Tutorial.lean`; the `def_id` value itself is made up.

### Pause beats (4 s countdown ring each)
1. **S2.3, Where does it fail?** In the model of `map`, the closure overflows. Does `map` fail, and does `map` on an `Err` ever call the closure? *(Yes, it fails, because the closure's `fail` propagates through the bind; `map` itself never panics. And no: on `Err` the closure is never called.)*
2. **S3.3, A wrong model.** Suppose the model of `map` returned 16 where Rust gives 15 for `scale(Ok(3), 5)`. When would anyone notice? *(At the next Lean build. The `#guard` evaluates the translated test and the build fails, before any proof is attempted.)*
3. **S6.3, How many entries?** A Rust function has two top-level loops, and the first contains a nested loop. How many function entries does the manifest list for it, and with which positions? *(Four, all with the same `def_id`: the function itself, and three loop entries at `[0]`, `[0, 1]` and `[1]`.)*

---

## S0. Cold open (~0.8 min)

**S0.1: The library you didn't translate**
- Your Rust calls `r.map(…)`. Aeneas translates your code, but not the standard library under it: the translated code calls `core.result.Result.map`, a Lean definition somebody wrote by hand, a *model*. Every proof about your code trusts it.
- *On screen:* one Rust line with `.map`; its translation; the call to `core.result.Result.map` lit as "hand-written".

*Animation, slide S0-1*
- `pub fn scale(r: Result<u32, bool>, y: u32) -> Result<u32, bool> { r.map(move |x| x * y) }` sits on top; on "translates your code", its generated Lean types in beneath, `core.result.Result.map scale.closure.Insts.CoreOpsFunctionFnOnceTupleU32U32 r y`, with the name `core.result.Result.map` underlined as a link.
- On "a Lean definition somebody wrote by hand", the link opens the model's card to the right, its header tagged *hand-written*. On "every proof … trusts it", three small proof cards above (*illustration*) each draw a thin arrow down onto the model card, and `vignette` (this video's only use) darkens everything but the model card: all the trust converges there.
- End state: the lit model card under three converging arrows, the rest dim.

**S0.2: Title**
- Title "Model, Test, Prove"; subtitle "Adding the Rust standard library to Aeneas".
- *On screen:* the title; three steps (model → test → prove), with a small fourth, "map", after them.

*Animation, slide S0-2*
- The title sets above a set of three file-divider tabs, **model**, **test**, **prove**, cut along the top edge of an index divider; on "map", a smaller fourth tab, **map**, clips on at the end.
- Each tab lifts slightly as it is named, then settles.
- End state: the title over four tabs; the tabs return as section markers in S2, S3, S5 and S6.

## S1. Thirty seconds of Aeneas (~0.8 min) *[Glossary: Aeneas-Specific Terms; Specification Terms]*

**S1.1: Words you'll need**
- Charon reads the Rust and produces LLBC, a borrow-aware intermediate form. Aeneas turns that into pure Lean, in which every function returns `Result`: `ok` with a value, or `fail` on a panic or overflow. A spec `f x ⦃ r => P r ⦄` says `f x` succeeds with an `r` satisfying `P`. Tagged `@[step]`, it becomes a step theorem, and the `step` tactic uses it to get past calls to `f`.
- *On screen:* the pipeline Rust → Charon → LLBC → Aeneas → Lean, then a spec; term cards dock for Charon, LLBC, `Result`, spec, step theorem.

*Animation, slide S1-1*
- The pipeline draws as one horizontal strip, Rust → Charon → LLBC → Aeneas → Lean; on "turns that into pure Lean", `linearGradientTint` (this video's only use) washes the strip from rust orange at the left to Lean teal at the right: the same program, changing language along the way.
- On "`Result`", a spec line `f x ⦃ r => P r ⦄` writes under the Lean end; on "step theorem", an `@[step]` tag clips onto it.
- Term cards (the recurring element) slide in for **Charon**, **LLBC**, **`Result`**, **spec**, **step theorem**, one per word, and dock in the glossary rail at the right edge, which appears here for the first time.
- End state: the tinted strip, the tagged spec, five cards in the rail.

## S2. The model (~2 min) *[The model]*

**S2.1: Name it, place it, tag it**
- A model is named after its Rust path, and lives in the matching file: `Result::map` becomes `core.result.Result.map` in `Std/Core/CoreResult.lean`, and `Option::map` becomes `core.option.Option.map` in `CoreOption.lean`.
- An attribute tells Aeneas which Rust item it models: `rust_fun "core::result::{core::result::Result<@T, @E>}::map"`. The name pattern is the one Aeneas itself prints in the templates it generates for unknown external items. There are siblings for the other kinds of Rust item: `rust_type`, `rust_const`, `rust_trait` and `rust_trait_impl`.
- The docstring links the Rust documentation.
- *On screen:* the model's header lines; the Rust path and the Lean name side by side; term card *model*.

*Animation, slide S2-1*
- `core::result::Result::map` (rust orange) sits above `core.result.Result.map` (teal). On "named after its Rust path", each `::` in the Rust path shrinks to a `.` in place, left to right, until the two lines read the same but for the separators; a file chip `Std/Core/CoreResult.lean` slides under the Lean name, with `CoreOption.lean` beside it for `Option::map`.
- On "an attribute tells Aeneas", the line `@[expose, rust_fun "core::result::{core::result::Result<@T, @E>}::map"]` lowers onto the model's header and is pressed in under `emboss` (this video's only use): the Rust name pattern stamped in relief into the Lean definition, binding the two.
- On "siblings", four blank attribute chips (`rust_type`, `rust_const`, `rust_trait`, `rust_trait_impl`) line up in grey; on "the docstring", the doc link underlines.
- End state: the embossed header; the term card **model** docks.

**S2.2: Faithful where it matters, open to proofs**
- Follow Rust where it matters: the same calls in the same order, and `fail` wherever Rust would panic. Here, the closure is called exactly once on `Ok` and never on `Err`; `map` itself can't panic, but the closure can.
- Keep it unfoldable, so proofs can see inside: `@[expose]`, never `private`, and never `partial`. A model that must recurse uses `partial_fixpoint` instead.
- Then run `make extract-lean-std` and commit the regenerated `src/extract/ExtractBuiltinLean.ml`, the table Aeneas uses to find models; CI checks that it's up to date.
- *On screen:* the model's body; `@[expose]`, the crossed-out `private` and `partial`; the make line.

*Animation, slide S2-2*
- The model's `match` opens into two lanes: **`.Ok value`** and **`.Err error`**. On "called exactly once on `Ok`", a value token runs down the Ok lane through a closure box, which opens once (its lid lifts, the token passes, the lid shuts) and comes out as `.Ok mapped`. On "never on `Err`", an error token runs down the Err lane past the closure box, which stays shut, and comes out unchanged.
- On "keep it unfoldable", `@[expose]` lights on the header; `private` and `partial` appear beside it and are struck through; `partial_fixpoint` docks as a term card.
- On "`make extract-lean-std`", the command types at the foot; `src/extract/ExtractBuiltinLean.ml` appears with a small "CI ✓".
- End state: the two lanes (Ok: opened once; Err: shut), the header, the make line.

**S2.3: Pause: where does it fail?**
- If the closure overflows, does `map` fail? And on `Err`, is the closure called?
- *Pause, 4 s.* Answer: yes, it fails, because the closure's `fail` comes through the bind. And no, on `Err` it's never called. In the model, for example, `scale(Err(false), U32::MAX)` is still `Err(false)`, though the multiply would overflow.

*Animation, slide S2-3*
- Countdown: the question card and the ring only. Nothing moves.
- After the ring (callback to S2.2's lanes): in the Ok lane, the closure box emits a red `fail` instead of a value; the `fail` rides back up the bind arrow `←` and takes the place of `map`'s output: map fails because its closure did.
- In the Err lane, `scale(Err(false), U32::MAX)` runs past the shut closure box and comes out `Err(false)` (checked), though `x * U32::MAX` would overflow; the closure box never opens.
- End state: the Ok lane ending in `fail`, the Err lane ending in `Err(false)`.

## S3. The examples become tests (~2 min) *[The documentation's examples as tests]*

**S3.1: Every documented example**
- For each new model, write *every* example from the Rust documentation of the items it models, and their corner cases, into a small test crate in `tests/src/`. Each example has two parts:
  - a `pub fn` that does the computation;
  - a `#[verify::test]` function that calls it on the inputs from Rust's documentation and asserts the documented results.
- For `Result::map` that crate is `results.rs`. `doubled` adapts the standard library's own `map` example; `scale` adds a closure that captures a value.
- *On screen:* `results.rs`: `doubled` and `test_doubled` with its five asserts; then `scale` and `test_scale`.

*Animation, slide S3-1*
- A page from the Rust documentation of `Result::map`, *illustration*, with its "Examples" heading and one example block. On "every example … and their corner cases", the example block multiplies under `tile` (this video's only use) into a grid of copies, one per input, and each copy folds down into one line of `test_doubled`: `assert!(matches!(doubled(Ok(1)), Some(2)));` … `assert!(matches!(doubled(Err(())), None));`, five in all.
- On "`doubled` adapts…", the `pub fn doubled` body types above its test; on "`scale` adds a closure that captures a value", `scale` and `test_scale` slide in beside it, with `move |x| x * y` highlighted.
- End state: `results.rs` with two functions and their two tests; the **test** tab lit.

**S3.2: Checked twice**
- The same asserts run twice:
  - in Rust, through an ordinary `#[cfg(test)]` module, with `make cargo-test`;
  - in Lean. After every `#[verify::test]` function, Aeneas writes `#guard (test_doubled).reducesTo ()` into the generated file, so building the Lean evaluates the translated asserts against the models.
- Asserts may use only operations that have models. Generate and commit the translation with `make test-results.rs`.
- *On screen:* the Rust test and its Lean translation side by side; the `#guard` line; term card *`#[verify::test]`*.

*Animation, slide S3-2*
- One assert line, `assert!(matches!(scale(Ok(3), 5), Ok(15)));`, sits in the middle. On "the same asserts run twice", it duplicates into two terminal windows rendered with `scanlines` (this video's only use: output from a running process): on the left a Rust test run (`make cargo-test`, *illustration* of its output), on the right the Lean build.
- On "Aeneas writes `#guard (test_doubled).reducesTo ()`", the line types into the generated `Results.lean` in the right window, joined by a thin arrow from the `#[verify::test]` attribute in the Rust source; on "evaluates the translated asserts", it turns green.
- Each window gets one ✓: one assert, two ticks. Term card **`#[verify::test]`** docks; `make test-results.rs` types at the foot.
- End state: two terminals, two ticks.

**S3.3: Pause: a wrong model**
- Suppose the model returned 16 where Rust gives 15 for `scale(Ok(3), 5)`. When would anyone notice?
- *Pause, 4 s.* Answer: at the next Lean build. The `#guard` fails, before any proof is attempted.

*Animation, slide S3-3*
- Countdown: the question card and the ring only. Nothing moves.
- After the ring: in the Lean build window (callback to S3.2), the guarded test evaluates `scale(Ok(3), 5)` with the wrong model; the result slot shows `16` next to the expected `15` (checked: a wrong model fails the test). The `16` shakes apart under `noiseDisplacement` (this video's only use: a value that doesn't hold up), and the build line turns red, *build failed*.
- A tab labelled `Properties.lean` sits beyond the build, greyed: it is never reached.
- End state: the red build line; the greyed proofs tab.

## S4. The spec theorem (~1.4 min) *[Specification theorems]*

**S4.1: Written for the caller**
- Each model gets an `@[step]` theorem that makes proofs about code *calling* it effortless:
  - `step` applies it without help;
  - its preconditions are ones `step` can discharge;
  - its postcondition is exactly what those proofs need.
- `map.spec_Ok` does this for `Ok`. Its hypothesis is the closure's own spec, `post`, so the result is `.Ok mapped` with `post value mapped`. With `step* +inferPost`, `step` works out `post` by itself.
- *On screen:* `map.spec_Ok`, with `post` highlighted where it enters and where it comes out.

*Animation, slide S4-1*
- `map.spec_Ok` sets in full. On "its hypothesis is the closure's own spec", a teal highlight band lies under `post` in `hf : fnOnce.call_once f value ⦃ post value ⦄`.
- On "the result is `.Ok mapped` with `post value mapped`", the band travels down the statement and settles under `post value mapped` in the conclusion: the same `post`, in and out.
- On "`step* +inferPost`", the `post` in the hypothesis is shown as a dashed blank; `step` (a small cursor) reads the closure's own spec and fills the blank with it, and the band lights again.
- End state: the theorem, `post` banded at both ends.

## S5. Specs of the examples (~1.6 min) *[Specifications of the examples]*

**S5.1: Every facet**
- Back in the test crate, each example `pub fn` gets a spec in `tests/lean/Results/Properties.lean`. Together they cover every facet: each constructor, the empty input, the failure. For `doubled` that means `Ok` and `Err`; for `scale`, the same.
- One line comes first. `attribute [local step_simps]` names the two closures' `call_once`, so `step` sees through them.
- *On screen:* the four theorem statements, one per facet; the attribute line.

*Animation, slide S5-1*
- `doubled` and `scale` appear as two short name plates side by side; on "every facet", each grows two small hanging facet tags, **Ok** and **Err**.
- As each theorem is named, `doubled_ok`, `doubled_err`, `scale_ok`, `scale_err` dock one by one under their tags, and each tag turns green.
- On "one line comes first", the `attribute [local step_simps]` line slides in above as a header bar, and the two closures' `call_once` names in it light.
- End state: four green tags, four theorems, the header bar; the **prove** tab lit.

**S5.2: Unfold, then step**
- Each proof is two lines: `unfold doubled`, then `step*`, with `+inferPost` where a closure's result is needed.
- The aim is exactly that. If a proof needs more than `unfold`, `step*` and a short finish, the fix is a better spec theorem for the model, not a longer proof.
- Before submitting, three checks:
  - `lake build Aeneas --wfail`, so even a warning fails the build;
  - `make -C tests/lean verify`;
  - `make cargo-test`.
- *On screen:* `doubled_ok`'s proof, two lines long; the three check commands.

*Animation, slide S5-2*
- `doubled_ok`'s proof sits in a box with a dashed outline sized for `unfold` + `step*` + one short line; its two lines fill the box with room to spare.
- On "if a proof needs more", a longer proof (*illustration*) is pushed into the box and spills over its edge; on "a better spec theorem … not a longer proof", the spilled lines retract and a curved arrow runs from the box back to a small `map.spec_Ok` card, which brightens: the fix goes there.
- On "three checks", three commands stack, each with a status dot: `lake build Aeneas --wfail`, `make -C tests/lean verify`, `make cargo-test`; the dots turn from grey to green in turn.
- End state: the two-line proof in its box; three green dots.

## S6. The manifest (~1.6 min) *[`translation.json` produced by `-emit-json`]*

**S6.1: What Aeneas did**
- Run Aeneas with `-emit-json`, for the Lean backend, and it writes `translation.json` into the output directory. The file describes what Aeneas produced: every Lean declaration, and where it came from in the Rust. It records the Aeneas and Charon versions and the crate, then lists functions, types, globals, trait declarations and trait implementations.
- Each entry carries a `def_id`, the same number the `.llbc` file uses. Join the two files on it to get the full picture.
- *On screen:* the top-level JSON; term card *manifest*.

*Animation, slide S6-1*
- On "`-emit-json`", `translation.json` builds key by key in a JSON panel: `aeneas_version`, `charon_version`, `crate`, then the five list keys `functions`, `types`, `globals`, `trait_decls`, `trait_impls`, each showing `[...]`.
- On "the same number the `.llbc` file uses", a second card, `.llbc`, slides in from the left; the two cards slide until their `def_id` rows sit on one horizontal guide line, and the line brightens across both: the join key.
- Term card **manifest** docks. The **map** tab lights.
- End state: the two cards aligned on `def_id`.

**S6.2: A function entry**
- A function entry has:
  - its Lean name, its Lean file and its Rust name;
  - whether it's local to the crate, and its source lines;
  - five flags: opaque (an axiom), can fail (its result is wrapped in `Result`), can diverge, recursive, and reducible.
- A loop gets its own entry. It shares its function's `def_id`, and adds `loop` (with its position) and `parent_lean_name`; the two always appear together.
- In the tutorial's `zero`: `tutorial.zero` at lines 162–168, reducible, and `tutorial.zero_loop` at 164–167, with `pos [0]` and parent `tutorial.zero`.
- *On screen:* the two entries as JSON, *illustration* for the ids, with the shared `def_id` linked; term card *loop* (`ControlFlow`: `cont` or `done`).

*Animation, slide S6-2*
- The `tutorial.zero` entry fills in, field by field: `lean_name`, `lean_file`, `rust_name`, `is_local`, `source` (lines 162–168). In a margin strip of `src/lib.rs`, a bracket spans lines 162–168. The five flags appear as five checkboxes, with `reducible` ticked (read from the generated `@[reducible]`).
- On "a loop gets its own entry", the `tutorial.zero_loop` entry appears beside it; its `source` adds a second, inner bracket (164–167) inside the first. The keys `loop` (`{ "id": 0, "pos": [0], "is_body": … }`) and `parent_lean_name` arrive together, joined by a short bar: they always come as a pair.
- The two entries' `def_id` fields are drawn with the same value and linked by a line, *illustration* for the number. Term card **loop** (`ControlFlow`: `cont` or `done`) docks.
- End state: two entries, nested brackets, one shared `def_id`.

**S6.3: Pause: how many entries?**
- A Rust function has two top-level loops, and the first contains a nested loop. How many entries, and which positions?
- *Pause, 4 s.* Answer: four, sharing one `def_id`. The function itself, and its loops at `[0]`, `[0, 1]` and `[1]`. A position is a path: which top-level loop, then which loop inside it.
- Trait implementations also record which trait they implement. Built-in traits get no entry of their own, so `impl_trait_is_builtin` is true exactly when no `trait_decls` entry matches.
- *On screen:* the loop tree with paths; then the trait rule as one line.

*Animation, slide S6-3*
- Countdown: the question card and the ring only. Nothing moves.
- After the ring: the function draws as a box containing two loop boxes side by side, the first holding a smaller one. As the camera steps into each box, its path label assembles beneath it: `[0]`, then `[0, 1]` for the nested one, then `[1]` (checked).
- Four entry rows list down the side: the function and its three loops, each with an identical `def_id` chip.
- On "built-in traits get no entry", a one-line rule sets below the tree: `impl_trait_is_builtin` ⇔ no matching `trait_decls` entry.
- End state: the tree with three paths; four rows with one `def_id`.

## S7. The map of a project (~0.8 min) *[Glossary: Project Structure; Proof Patterns]*

**S7.1: Where things live**
- A verified project has a common shape:
  - **`Types.lean`** and **`Funs.lean`**, generated from the Rust;
  - **`FunsExternal.lean`**, hand-written models for anything external the library doesn't cover;
  - a **`Properties/`** folder for proofs;
  - a **`Spec.lean`** for pure mathematical specs.
- One working habit: write `sorry`, look at the goal it leaves, and replace it step by step with tactics.
- *On screen:* the project as a folder tree, generated files greyed; the term cards docking for each file.

*Animation, slide S7-1*
- A folder tree unfolds: `Types.lean` and `Funs.lean` arrive with a faint diagonal "generated" stripe and in grey; `FunsExternal.lean`, `Properties/` and `Spec.lean` arrive in full colour, hand-written. Each docks its term card in the rail as it's named.
- On "write `sorry`", a theorem in `Properties/` shows `sorry` in a highlighted gap; the goal view (the shared look) opens beside it with the goal `sorry` leaves. On "replace it step by step", two tactic lines (`unfold doubled`, `step*`) slide into the gap, pushing `sorry` out, and the goal view empties with a check.
- End state: the tree; one finished proof.

## S8. Close (~0.6 min)

**S8.1: Model, test, prove**
- The rail of term cards is full: that's the vocabulary.
- The contract is three files: the model, the test crate and the proofs. A model follows Rust. It is tested against Rust's own documented examples, twice. Its spec theorem makes every caller's proof two lines long. If a proof needs more, fix the spec.
- End line: "Model it like Rust, test it with Rust's own examples, and spec it so every proof is unfold, step."
- *On screen:* the three steps again; the full glossary rail; the end line.

*Animation, slide S8-1*
- Callback of the four tabs (S0-2): **model**, **test**, **prove** and **map** light in order, each showing a thumbnail of its file (the model, `results.rs`, `Properties.lean`, `translation.json`).
- On "the rail of term cards is full", the glossary rail fans its cards out once across the screen, then closes back to the edge.
- On "if a proof needs more, fix the spec", the `map.spec_Ok` thumbnail brightens; the end line sets beneath the tabs.
- End state: the four tabs, the closed rail, the end line.

---

## Storyboard notes (2026-12-10)

**The storyboard.**
- **Location:** `storyboard/index.html`, with 135 stills in `storyboard/stills/` and the thumbnail at `storyboard/thumbnail.png`. There are 17 scenes in 9 chapters, and the stills are frames of the video itself: one per narration cue, plus each scene's end state.
- **Length:** the storyboard estimate (14.3 characters a second) is 8:49. At the real eleven_v4 rate of about 13.7, the video comes to about 9:10. That is under the outline's ≈ 11 minutes: the narration came out tighter (6,476 characters against about 8,900), and every point in the outline is still said.
- **Countdowns:** there are three, in S0203, S0303 and S0603. While each runs, only the question card and the ring show.
- **Project:** `video/`, built from the Aeneas kit (`products/step-until-stuck/video`). `GoalView.tsx`, `lean.tsx` and `palette.ts` are byte-identical to the shared files in the scratchpad's `aeneas2/shared/`. node_modules is an APFS clone. There is no `.env`, because nothing has been voiced.

### Narration
- The narration is data in `video/src/script/p1.mjs` (chapters 0–4) and `p2.mjs` (chapters 5–8). Cues are marked `{cue}`, and each pause is a `<gap 4>`.
- It is written in spoken forms (outline Appendix B): "core result Result map", "rust fun", "verify test", "hash guard", "reduces to", "step star", "infer post", "W-fail", "translation dot JSON", "def I-D", "results dot R-S". The list is in a comment in `script.mjs`. `tools/meta.mjs` will map these back to code in the captions when the video is built; that mapping isn't added yet.
- To keep it short, details are shown on screen rather than read out: the template file names, the full `results.rs`, the JSON fields, and the five flag names, of which only the narration's list is spoken.

### How values are computed
- `video/src/values.ts` is a TypeScript port of `check/check.py`. Every value on screen is computed by it, and the module throws at load if one stops holding:
  - the five `test_doubled` results and the two `test_scale` results;
  - `scale(Err(false), U32::MAX) = Err(false)`, with the closure never called;
  - `scale(Ok 65536, 65536)` failing;
  - the boundary of `doubled_ok`'s precondition (2^30 − 1 succeeds, 2^30 fails, and the same for the negative side);
  - the wrong model's 16 against 15;
  - the manifest: four entries for the pause beat, loop paths `[0]`, `[0, 1]` and `[1]`, and `zero` at lines 162–168 with its loop at 164–167.

  `check/check.py` still passes 13 of 13.
- `video/src/code.ts` holds every listing, character for character from the Aeneas repository at commit 7d2dc39:
  - the `Result::map` model and `map.spec_Ok` (`Std/Core/CoreResult.lean`);
  - `doubled`, `test_doubled`, `scale` and `test_scale` (`tests/src/results.rs`);
  - the generated `scale` and the `#guard` line (`tests/lean/Results/Results.lean`);
  - the `step_simps` attribute and the four theorems (`Properties.lean`).

  The generated `scale` keeps its real line break before `y`.
- Things shown as *illustration*:
  - the manifest's `def_id` value 7, the `lean_file` path and the version strings;
  - the Rust documentation page;
  - the Rust test runner's output;
  - the three proof cards in S0001;
  - the longer proof that spills over the box in S0502.

### Changes from the per-slide animations
- **S0001:**
  - The Rust is `scale`'s real three-line definition, not a one-line version.
  - The model card shows its attribute and signature cut, visibly, with `…`.
  - The vignette runs in `alpha` mode. In colour mode it darkened its own 1920×1030 canvas and left a seam above the progress bar. Alpha mode fades everything but the model card back toward the background, which has the same effect.
- **S0002:** the four tabs stay lit once named, so the divider ends with all four marked.
- **S0101:**
  - The strip is drawn in neutral white, so that `linearGradientTint` alone produces the orange-to-teal wash.
  - The `@[step]` tag clips onto the spec line itself.
- **S0201:**
  - Each `::` shrinks to `.` in a copy of the path, so the Rust path stays above for comparison.
  - The attribute line is embossed in place over the model's header row.
  - The doc link underlines on its cue.
- **S0202:**
  - The closure box's lid lifts while the Ok token passes through, and the Err lane's box stays shut.
  - Tokens disappear as their end labels appear.
- **S0203:** after the ring, the Ok lane's token turns red inside the closure. A `← fail` rides back along the lane toward "map fails". The Err lane runs `scale(Err(false), U32::MAX)` to `Err(false)`.
- **S0301:**
  - `tile` repeats a plain example frame vertically, one copy per documented input, and the text is laid on top. `tile` mirrors alternate copies, so the copies carry no text of their own.
  - Each copy's highlight folds into its assert line.
  - The two-part caption sits under the documentation page.
- **S0302:**
  - The Rust and Lean windows sit under `scanlines`, each with its own ✓.
  - The `#[verify::test] ⇒ #guard` link is a caption under the Lean window, not an arrow.
- **S0303:** the wrong `16` sits in a slot on the build's output line, and `noiseDisplacement` shakes it apart. `Properties.lean` sits beyond the build as a dashed, never-reached file.
- **S0401:**
  - The spec theorem shows dimmed from the scene's first cue, because the narration lists the three requirements before naming it, and comes to full strength on its cue.
  - The `post` band travels from the hypothesis to the conclusion.
  - On `+inferPost`, a chip appears beside the hypothesis line, and the dashed `post value` slot fills.
- **S0501:** the four theorems dock under their Ok/Err facet tags by name only. The statements are too long for four columns.
- **S0602:**
  - The JSON's `source` rows are split onto two lines to fit their panels.
  - The shared `def_id` is shown by lighting both `def_id` rows, joined by a short amber link across the gap between the panels. A curve over the top ran through the panels' title bars.
  - Of the five flags, only `reducible` is ticked, the one value read from the generated `@[reducible]`. The other four aren't claimed either way.
- **S0603:** the camera steps into each loop box with a slight push-in, and the path labels assemble.
- **S0701:** the five project files dock their term cards in turn. In `doubled_err`, the `sorry` gap is pushed out by `unfold doubled` and `step*`, which is the real proof, and the goal view empties to "no goals".
- **S0801:** the glossary rail fans out across the screen once, on "the rail is full", then closes. The four tabs then light with thumbnails, and the `prove` thumbnail brightens on "fix the spec".

### Term cards and the glossary rail
- `motifs.tsx`'s `Rail` builds up the glossary as the video goes, 15 terms in all. Each card pops out on its word with a one-line definition, then docks in the rail at the right edge.
- Definitions follow today's code. The step theorem is "a spec tagged `@[step]`", not the glossary's "progress theorem". `loop` is `ControlFlow` `cont`/`done`.
- Code inside a definition is marked with backticks and painted as Lean.
- A card holds until shortly before the next one pops. Where the default spot would cover the scene, the card pops somewhere else (`px`/`py`).

### Heavy effects as placed

| Scene | Effect | What it shows |
|---|---|---|
| S0001 | `vignette` | Every proof's trust converging on the model card (alpha mode) |
| S0101 | `linearGradientTint` | The pipeline strip, rust orange to Lean teal |
| S0201 | `emboss` | The `rust_fun` name pattern pressed into the header row |
| S0301 | `tile` | The example frame repeated, one copy per input |
| S0302 | `scanlines` | The two test runs, each in a terminal |
| S0303 | `noiseDisplacement` | The wrong 16 shaking apart |

`flannel` stays unused. I checked frames from the middle of all six effects.

### Outline errors found
None. The storyboard follows the outline's Appendix A corrections:
- backward functions are pure;
- "step theorem", not "progress theorem";
- `translation.json`, not `translate.json`.

### Pitfalls found
- `vignette` in colour mode darkens transparent pixels too, so a vignette over a partial-frame canvas leaves a seam. Use `mode: 'alpha'`, or cover the full frame.
- The kit's `paintLean` paints a whole line, so English text with a `⦃` in it came out as code. Term-card definitions now mark their code with backticks.
- `tile` repeats the source's bounding box and mirrors alternate copies. Repeat a plain frame, and put text on top.

---

## Video notes (2026-12-10)

**The video.**
- **File:** `out/model-test-prove.mp4`, 8:20 (500.1 s), 1080p30, voiced by Clyde on eleven_v4.
- **Narration:** all 17 scenes have real timing, for 475.8 s in all, including the three 4 s countdowns (S0203, S0303, S0603).
- **Rate:** about 14.0 characters a second (6,476 characters over roughly 464 s of speech), faster than the 13.7 assumed. That is why the video is shorter than the storyboard's estimate of about 9:10. About 6,500 characters were billed.
- **The render:** it used a private temp folder, since removed, and ran at `--concurrency=3`. It succeeded on the first try.

**Chapters.**

| Start | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:30 | Thirty seconds of Aeneas |
| 1:00 | The model |
| 2:41 | The examples become tests |
| 4:01 | The spec theorem |
| 4:34 | Specs of the examples |
| 5:29 | The manifest |
| 7:20 | The map of a project |
| 7:47 | Close |

**Captions.**
- `tools/meta.mjs` now maps this video's spoken forms back to code, replacing the *Step Until Stuck* table it was copied with. For example:
  - "core result Result map" → `core.result.Result.map`
  - "rust fun" → `rust_fun`
  - "verify test" → `#[verify::test]`
  - "hash guard" → `#guard`
  - "test doubled reduces to unit" → `(test_doubled).reducesTo ()`
  - "Map spec Ok" → `map.spec_Ok`
  - "infer post" → `+inferPost`
  - "partial fixpoint" → `partial_fixpoint`
  - "translation dot JSON" → `translation.json`
  - "def I-D" → `def_id`
  - "L-L-B-C" → `LLBC`
  - "make extract lean std" → `make extract-lean-std`
  - "with W-fail" → `--wfail`
- `out/model-test-prove.srt` has 148 cues and `out/chapters.txt` lists 9 chapters. `deck/captions.vtt`, `deck/chapters.js` and `deck/video.json` are rebuilt from the real timing.

**STT check (own cache: scratchpad `stt-cache-model-test-prove.json`).**
- One scene of 17 was flagged, S0602 at 0.891 similarity, only because the transcriber writes numbers as digits and "the tutorial's zero" as "tutorial 0".
- Reading every transcript for the risky terms, all come through as intended:
  - Aeneas (every time);
  - Charon and LLBC in S0101;
  - "Rust fun", "verify test", "hash guard" and "reduces to";
  - "partial fixpoint", "infer post", "emit json", "translation.json" and "def ID".
- S0601's "Charon" is transcribed "Karon", which is the same sound as S0101's "Charon", so nothing was regenerated.

**After voicing.** The stills were rendered again with the real timing; the storyboard now reads 8:20. Every scene's end state was checked: no animation ends early or late, and nothing overlaps. No fixes were needed.

**MP4 check.** 26 frames were taken from the rendered file and reviewed in two montages:
- the three countdowns, taken mid-gap: each shows only the question card and the ring;
- all 17 scene ends;
- each heavy effect mid-motion: `vignette` in S0001, `linearGradientTint` in S0101, `emboss` in S0201, `tile` in S0301, `scanlines` in S0302 and `noiseDisplacement` in S0303.

All were correct, so there was no re-render.

**Deck.**
- `deck/index.html` is copied from *Logic Plus Control*'s and retitled "Model, Test, Prove".
- `deck/video.mp4` is a hard link to the MP4.
- `deck/thumb.jpg` is made with `sips` from `out/thumbnail.png`. The Thumb composition hasn't changed since the storyboard, so its render was reused.

**Pitfalls.**
- Loading `tools/meta.mjs` runs it. Importing it to check its syntax wrote sidecars from estimated timing, which the real run later overwrote. Check its syntax with `node --check` instead.
- A countdown's frame time comes from `gaps[0].at`. Pick a frame inside the gap; an offset that only counts from the question cue can land before the ring.

---

## Appendix A: Corrections and checks

Code over material, at commit 7d2dc39:

1. **Backward functions are pure.** The glossary types a backward continuation as `T → Result OriginalType`. The generated code at this commit has pure backward functions:
   - `choose : Result (T × (T → (T × T)))`;
   - `list_nth_mut1_loop : Result (T × (T → CList T))` (`tests/lean/Tutorial/Tutorial.lean`).

   The video says "backward function" and shows a real type.
2. **"Progress theorem"** is the glossary's old name. The attribute is `@[step]`, and `progress` survives only as a deprecated alias. The video says "step theorem".
3. **`#setup_aeneas_simps`** appears in the glossary's spec terms. At this commit it is deprecated (`Tactic/Setup.lean` warns). The video doesn't define it.
4. **"Sorry-driven development"** in the glossary says "use `goal` to inspect". That is an AI agent's tool. The video says "look at the goal".
5. **`fcongr`** is called a "congruence tactic for monadic/functional expressions". At this commit it is congruence at reducible transparency, with an optional depth (`Tactic/Misc/FCongr`). It isn't needed in this video.
6. **The material's `incr` example** is a sketch; the repository's real test for `Result::map` is `results.rs` (`doubled`, `scale`). Its real proofs use `step* +inferPost` where the material shows `step*`. The video uses the real ones.
7. **The material's spec-theorem naming** ("`<function>.spec`"): the real `map` has `map.spec_Ok`, one theorem per constructor, with an inferred `post`. The video shows the real name.
8. **Manifest typo:** the material says `lean_file` is "relative to translate.json". The source (`src/EmitJson.ml`) says relative to the manifest's directory, and the file is `translation.json` (`EmitJson.ml:334`).
9. **Checked present:**
   - `Std/Core/CoreResult.lean` and `CoreOption.lean`, with their `map` models and docstrings;
   - the attributes `rust_fun`, `rust_type`, `rust_const` and `rust_trait_impl` (`Aeneas/Extract/Extract.lean`); 94 `@[rust_fun` models in `Std`;
   - `partial_fixpoint`, used in models;
   - the Makefile targets `extract-lean-std`, `test-%`, `cargo-test` and `verify`, plus `tests/lean/Makefile`'s `verify`;
   - CI's `lake build Aeneas AeneasMeta --wfail`;
   - `src/extract/ExtractBuiltinLean.ml`;
   - `#guard (test_doubled).reducesTo ()` in the generated `Results.lean`, and `reducesTo` printed by `src/extract/Extract.ml`;
   - `-emit-json` (`Main.ml`, `Config.ml`), and every manifest field in the material, matching `src/EmitJson.ml`, including `loop` = `{id, pos, is_body}` and `impl_trait_is_builtin`;
   - the `step_simps` attribute.
10. **`check/check.py`: 13 checks, all passing.**
    - Every assert in `test_doubled` and `test_scale`, on a model of `map` and the closures.
    - The exact overflow boundaries of `doubled_ok`'s precondition and of `scale`.
    - That a wrong model would fail the test.
    - The manifest's loop rules: shared `def_id`, `pos` as a nesting path, and `loop` together with `parent_lean_name`.

## Appendix B: Pronunciation (ElevenLabs)
- Aeneas "uh-NEE-us"; Charon "KAIR-on"; LLBC "L-L-B-C"; MIR "M-I-R".
- `core.result.Result.map` "core result Result map"; `rust_fun` "rust fun"; `#[verify::test]` "verify test attribute"; `#guard` "hash guard"; `reducesTo` "reduces to".
- `partial_fixpoint` "partial fixpoint"; `@[expose]` "expose"; `step*` "step star"; `+inferPost` "infer post"; `step_simps` "step simps".
- `make extract-lean-std` "make extract lean std"; `--wfail` "W-fail"; `cargo-test` "cargo test"; `lake` "lake".
- `translation.json` "translation dot JSON"; `-emit-json` "emit JSON"; `def_id` "def I-D"; `pos` "position".
- `i32` "i thirty-two"; `U32::MAX` "U thirty-two max"; `2^30` "two to the thirty".

## Appendix C: Build plan
- A Remotion project in `video/`, from the Aeneas kit (`products/step-until-stuck/video`), with the shared goal view, Lean panel and palette (scratchpad `aeneas2/shared/`).
- New components:
  - the term card and the glossary rail;
  - the four divider tabs;
  - the Ok/Err lanes with a closure box (lid lifts once);
  - two terminal windows (with `scanlines`);
  - a JSON panel with a `def_id` guide line, nested source brackets on a `lib.rs` margin, and a nested-box loop tree with path labels;
  - a folder tree with a "generated" stripe.
- Effects: `emboss` on the attribute line only (keep the rest of the model card flat); `tile` on the example block, then fade the copies into the assert lines; `noiseDisplacement` short (about 0.6 s), on the `16` only.
- Code from the repository, character for character, with `…` where cut. Values come from `check/check.py`.

## Appendix D: Decisions
1. **One video, not three.** Together the pages are about 230 lines. The std-models page carries the story; the manifest is its natural last stop (what Aeneas reports about what it did); the glossary becomes term cards throughout, rather than a read-out list.
2. **The real `Result::map` example over the material's sketch** (A.6).
3. **The glossary's tactic and proof-pattern entries,** which other topics cover in depth, appear only where this video uses them (`step*`, `sorry`).
4. **Cuts if long, in order:** S6.3's trait rule; S5.2's list of three checks; S2.1's sibling attributes. Together they save about 40 seconds.

## Appendix E: Coverage of the source

| Source section | Where |
|---|---|
| std-models: intro (models, one PR) | S0.1, S8.1 |
| 1. The model | S2 |
| 2. The documentation's examples as tests | S3 |
| 3. Specification theorems | S4 |
| 4. Specifications of the examples (and the final checks) | S5 |
| Glossary: Aeneas-specific terms | S1.1 (cards), S2.2 (`partial_fixpoint`), S6.2 (`ControlFlow`/`loop`) |
| Glossary: specification terms | S1.1, S4.1 (cards) |
| Glossary: tactic terms | cards where used (`step`, `step*`) |
| Glossary: proof patterns | S7.1 (`sorry`) |
| Glossary: project structure | S7.1 |
| emit-json: purpose, location, schema | S6.1 |
| emit-json: function entries, loops | S6.2, S6.3 |
| emit-json: type, global, trait entries | S6.1, S6.3 |
