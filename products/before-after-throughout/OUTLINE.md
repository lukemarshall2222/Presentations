# Before, After, Throughout
### The four things you write most in Creusot: preconditions, postconditions, loop invariants and variants, plus `proof_assert!` for the steps in between
*An explainer for the Creusot user guide's "Basic concepts" pages (`material/Creusot-guide.pdf`, PDF pp. 30–38: the ground rules, `requires` and `ensures`, loop invariants and `produced`, compiling with stable Rust, variants, `proof_assert!`; the dev version of the guide, printed 2026-12-05). Where the pages are thin (variants is a TODO), facts come from the Creusot source at commit 4e12205 (`creusot-std-proc/src/dummy.rs`, `creusot-std-proc/src/creusot/invariant.rs`, `creusot-std/src/logic/well_founded.rs`, `creusot/src/validate/terminates.rs`, the `creusot_std` macro docs and the test suite), read and never run.*

A rendered video (Remotion, 1920×1080) of 26 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 26 files `F01.mp3` … `F26.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series, and nothing on screen says "as we saw". The screen never says "the guide", "the documentation", "the tutorial", "this section" or a section name, and never gives a page number; page tags like *[pp. 31–32]* are production notes only (PDF page numbers). The old frame title "The view, again" is shown as **The view** (Appendix D). The recorded voice points outside the video only at Creusot's own test suite ("from Creu-zoh's tests", F17 and F25), which names no document or video; nothing recorded breaks this rule (Appendix D).
- **No people.** The recorded voice names nobody, and nothing on screen does. Everything drawn is an object, a card, a token or a diagram, never a figure: the museum of the metaphor has exhibits, labels and reports, no visitors or staff drawn.
- **Forward references are dropped** on screen. The source's pointers to Pearlite, views, type invariants and `ghost` resources are not followed; the voice names type and resource invariants once (F14) as other meanings of the word, and the screen shows them only as two dimmed signposts.
- **Code and messages are real,** exactly as in the old outline's Check notes (reviewed, never run): `head`, `apair`, `loop_add`, the three-check shape, the `for` desugaring, `unused_in_loop`, `sum`, `variant_int`, `recursive_add`, the `proof_assert!` example and the `filter_positive` loop, plus the real texts of the missing-prelude error, `error[E0658]` and the `variant will be ignored` warning (Appendix A). Code written for the video (`twice`/`double`, `only_for_proofs`, `count_zeros`, `nonsense`, the `0..4` loop) carries a *for example* or *sketch* label; anything drawn that is not real output (the goal lines of the condition report, the prover box, the number lines, tallies and sample values) is labelled *illustration* or *for example* where it could be mistaken for tool output. Nothing was installed, built or proved.
- **The voiceover is fixed.** Same 26 frames, same order, same text, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (19.60 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "invariant" (1.44 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.5, S3.5 and S6.5), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a build keeps, what the caller sees of a function, what survives a loop, what an invariant gives back, what a loop is cut into, what shrinks, where a goal sits. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S2-6 re-engraves S2-3's plinth; S3-2 restores S3-1's state card; S6-3 reuses S4-1's record photograph for a snapshot; S2-5 reopens S2-4's caller; S7-1 recalls S1-1's `{}`; S8-1 recalls S0-2's audio-guide keypad, S0-1's vitrine, and one small picture each from S2-1, S2-3, S3-3, S6-3 and S7-1).
  - The metaphor world of this video is **a museum**: exhibits behind glass, wall labels, handling tags, condition reports with damage diagrams, before/after restoration, record photographs, accession numbers, a de-installation inventory, a conservator's UV lamp, the audio guide, the lift. Plain diagram motion (code highlighting, goal lines, number lines, state cards) needs no metaphor. Nothing is borrowed from the other worlds of these videos (lab bench, railway, library, hotel, border crossing; control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour).
  - Nothing repeats earlier signature devices (`REMOTION_GUIDE.md` §11 and the device ledgers of the Kani and Verified Rust outlines): no conveyor, no staircase (S6-2's old bar staircase becomes an inventory, S6-5's descent is a lift indicator), no lidded boxes, no claim tickets, no nested-frame dive, no floor plan, no display case of operations, no *VERIFIED* stamp as a slide's idea. A green ✓ on the condition report is the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `pixel-dissolve` (`pixelDissolve`, S1-1): the specifications breaking up and falling away in an ordinary `cargo build`;
    - `hue` (S2-2): the slice's cells seen under the `@` lamp, their colour turning from Rust blue to logic teal as the reference becomes a sequence;
    - `grayscale` (S3-1): after the loop, everything the loop touched drains of colour; only what survives regains it;
    - `saturation` (S3-2): the restorer's line sweeping across the grey state card, colour coming back where the invariant restores `total <= n`;
    - `radial-wipe` (`radialWipe`, S3-3): the loop's round gallery wiped away around its circle, leaving three straight corridors;
    - `light-trail` (`lightTrail`, S7-2): the UV lamp of a debugging `proof_assert!` moved up and down a function, its trail marking where the fact still holds.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** write `⇒` for "becomes" in captions, never `⟹`; write 1/2, never `½`.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 12:29.8 of recorded speech (749.8 s over 26 frames), about **12:47** with ~0.65 s per scene for tails and gaps. 9 sections, 26 slides. |
| **Assumed audience** | A Rust programmer who has seen one function proved with Creusot (a `requires`, an `ensures`, `@`, `cargo creusot`), but has not written a loop invariant or a variant. The video restates what it needs (contracts, the view) as it goes. |
| **Thesis** | A prover never runs your code: it reasons from the code and from what you write down. You write down what holds *before* a function (`requires`), *after* it (`ensures`), *throughout* a loop (`invariant`), and what *shrinks* each time round (`variant`). Callers see only the contract. An invariant cuts a loop into three loop-free checks. A variant proves termination where termination is checked. When the provers need a stepping stone, `proof_assert!` adds a goal in the middle. |
| **One-line answer** | Contracts are all a caller sees; invariants turn a loop into three loop-free checks; variants prove termination where it is checked; `proof_assert!` puts a goal anywhere. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Precondition** (`requires`), **postcondition** (`ensures`); together the **contract**, the function's **logical signature**.
- **The view operator `@`:** turns a Rust value into its logical model; `v@` of a `&[i32]` is a `Seq<i32>`, a mathematical sequence with `len()` and indexing usable in logic. **Logic:** the language contracts are written in; program functions like the slice's `len` can't be called there.
- **`result`:** the default name of the returned value; **binder** `|name|` or a pattern `|(fst, snd)|`.
- **Loop invariant** (`#[invariant(…)]`): a fact that holds every time the loop is about to test its condition. The three checks: **establish**, **preserve**, **use** (on screen as *establish* · *preserve* · *after the loop*).
- **`produced`:** in a `for` loop's invariant, the sequence of items the iterator has handed out so far, a **snapshot** (exists only for the proof).
- **Partial correctness:** if the function returns, its postcondition holds. **Termination** is checked for **logic functions**, **ghost code** and functions marked **`#[check(terminates)]`**.
- **Variant** (`#[variant(…)]`): an expression that strictly decreases each time and can't decrease forever; its type implements **`WellFounded`**. **`Int`**: the unbounded mathematical integer.
- **`proof_assert!`:** a goal anywhere in a body, proved and never run; **`#[trusted]`** on one makes it an assumption.
- **`cargo creusot`** versus an ordinary **`cargo build`**; **`#[cfg(creusot)]`**; the **prelude** import `use creusot_std::prelude::*;`. **The provers**: what `cargo creusot` hands the goals to. Coma and Why3 are not named: the voice never says them.

### Notation on screen
- **Code is real, short, in JetBrains Mono with ligatures off,** so `<=`, `>=`, `@`, `|…|` and `#[…]` look as typed. At most about twelve lines in a panel (`variant_int`, 13 lines, is the longest, at 20 px).
- **Creusot is said "Creu-zoh"**; on screen it is always written Creusot, and commands keep their code form (`cargo creusot`).
- **Contracts are read in plain words beside the code** the first time: `v@.len() >= 1` is *v has at least one element*; `v@[0] == result` is *head returns v's first element*.
- **Mono rules:** `⇒` for "becomes" in captions (`proof_assert!(…)  ⇒  {}`), never `⟹`; 1/2, never `½`.
- **Never more than ~4 lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground #16181d, warm paper-white text #ebe7e0, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours, everywhere,** with a thin bar in each code line's gutter:
  - **Rust code** (ordinary program code, compiled and run): blue #6aa9ff;
  - **specifications** (`requires`, `ensures`, `invariant`, `variant`, result binders): lilac #b39dff;
  - **logic and ghost** (the `@` view, `Seq`, `#[logic]` functions, `snapshot!`, `produced`, `proof_assert!`): teal #5ec4b6.
- **The provers** are slate #9aa3b5.
- **Results:** a goal that is proved is green #5fd99a with ✓; a goal that fails, or an error, is red #ff6b6b with ✗; a goal not yet settled carries a gold "?".
- **Trusted** (`#[trusted]`) is orange #e08a5b.
- **Gold #ffbf5e** marks the one thing to look at: a highlight, a question, a warning.
- The five pieces are told apart by their audio-guide stop number and name (S0-2), not by five more colours; the old deck's gold/green/blue/pink/teal per piece is dropped (Appendix D).
- **The ground stays calm.** Panels are rounded cards on the dark ground; museum objects (labels, tags, cards) are drawn as thin-bordered cards in the text colour at low fill, never as photographs.

### Recurring elements
1. **The condition report.** A clipboard card headed *Condition report* and the function's name, one line per goal, each with a tick box: empty, gold "?", green ✓ or red ✗. Its goal lines are *illustration*: Creusot's real goal names are not shown. It is how goals are listed; it is never a slide's main idea. Appears in S1-1, S2-1, S2-4, S2-5, S3-1, S3-2, S4-2, S7-1, S7-2 and S8-1.
2. **The prover box.** A slate cabinet labelled *provers*, with an intake slot on its left. It takes goal lines; it never shows its insides and has no "run" button. Appears in S0-1, S1-1, S7-1, S7-2.
3. **The wall label.** A museum wall label beside a function: its signature line and its contract lines only, never its body. Lines are typed into it as the voice says them. First drawn in S2-3; appears in S2-4 and S2-5.
4. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only.

### Running examples
- **`loop_add`** (the source's loop): without an invariant (S0-1, S3-1), with `#[invariant(total <= n)]` (S3-2, S3-5, S8-1). The video's spine: obvious to us, not to a prover.
- **`head`** and **`apair`** (the source's contract examples): S2-1 to S2-6.
- **The three-check shape** (the source's `PRE`, `CODE_BEFORE_LOOP`, `INVARIANT`, …): S3-3.
- **`unused_in_loop`** (test): S3-4. **The `for` desugaring** (source, shortened) and **`count_zeros`** (*sketch*, with the invariant of `count_degree` in the knights-tour test): S4.
- **`sum`** (test `syntax/06_logic_function_contracts.rs`), **`variant_int`** (test `termination/loops.rs`), **`recursive_add`** (the `variant` macro docs): S6.
- **The `proof_assert!` example** (source) and the **`filter_positive`** loop (test): S7.

### Pause beats (4 s countdown ring each)
1. **S2.5, delete the requires.** *Delete the requires line from head. Which check fails, and where?* *(The bounds check on `v[0]`, inside head itself: nothing says the slice has an element any more. The callers are fine: with no precondition, they have nothing to prove. The failure shows up exactly where the risk is.)*
2. **S3.5, at most, not less than.** *Why is the invariant `total <= n`, and not `total < n`?* *(Because the strict version isn't true. When n is zero the loop never runs, and 0 is not less than 0, so the first check fails. When n is bigger, the last pass makes total equal to n, so the second check fails. An invariant has to hold every time the condition is tested, including the last time.)*
3. **S6.5, why `x >= 0`?** `recursive_add(x: Int, y: Int)` with `#[variant(x)]` and `#[requires(x >= 0)]`. *Why does it need the requires?* *(An `Int` variant only counts while it stays at zero or above. Start at −1 and the calls go to −2, −3, and never reach the base case. The precondition rules that out, so x shrinks toward zero and stops.)*

---

## S0. Cold open (~0.9 min) *[p. 33]*

**S0.1: Obviously it returns n**
- `loop_add` with its postcondition and no invariant:
  ```rust
  #[ensures(result == n)]
  fn loop_add(n: u64) -> u64 {
      let mut total = 0;
      while total < n {
          total += 1;
      }
      total
  }
  ```
- Obviously it returns n. But a prover never runs the loop: it reasons from the code and from what is written down, and nothing here says how `total` relates to `n` while the loop runs.
- So you write those facts down: before, after, throughout, and what shrinks.

*Voiceover (recorded, F01, 30.2 s; cues s1 10.16 · s2 20.56):*
> Here's a small Rust function. It starts a total at zero, adds one until the total reaches n, and returns it. Obviously, it returns n. {s1} But a prover never runs this loop. It reasons from the code and from what you've written down, and nothing here says how total relates to n while the loop is running. {s2} So you write those facts down: what holds before a function, what holds after it, what holds all the way through a loop, and what shrinks each time round.

*Animation, slide S0-1 · Obviously it returns n*
- **The device: an exhibit behind glass, marked *not in operation*.** `loop_add` sets in on the left, blue gutter, its `ensures` line lilac. On "starts" (2.32 s) a small tally `total 0` appears beside the `let` line, with a chip `n = 3` (*for example*); on "adds" (4.16 s) it ticks 1, 2, 3, one tick per loop line flash; on "returns" (6.80 s) the `3` slides out past the closing brace. On "Obviously," (7.92 s) a dim handwritten caption: *returns n? obviously.*
- s1 (10.16 s): a glass vitrine front lowers over the code panel, with a small brass plaque, *not in operation*; the prover box (recurring element 2) stands to the right, facing the glass. On "never" (11.04 s) the tally freezes and fades: nothing moves inside the case.
- On "written" (14.92 s) only the code's lettering stays lit, as if printed on the glass. On "nothing" (16.16 s) a dotted gap opens between `total` in the `while` line and `n`, with a gold "?" in it; on "relates" (17.92 s) the "?" pulses once.
- s2 (20.56 s): four blank wall cards hang on pins under the vitrine. Each gets its word as it is said: *before* on "before" (23.28 s), *after* on "after" (25.04 s), *throughout* on "through" (27.12 s), *shrinks* on "shrinks" (28.48 s).

**S0.2: Title: Before, After, Throughout**
- Title: **Before, After, Throughout**, subtitle *Contracts, loop invariants and variants in Creusot*.
- Five pieces, each with what it is for: `requires` (what holds before) · `ensures` (what holds after) · `invariant` (what holds throughout a loop) · `variant` (what shrinks) · `proof_assert!` (stepping stones in between).
- First, one ground rule that applies to all of them.

*Voiceover (recorded, F02, 23.6 s; cue s1 2.92):*
> Before, after, throughout. {s1} Five pieces: requires, for what holds before. Ensures, for what holds after. Invariant, for what holds throughout a loop. Variant, for what shrinks. And proof assert, for stepping stones in between. But first, one ground rule that applies to all of them.

*Animation, slide S0-2 · Title: Before, After, Throughout*
- The title sets in one word at a time: **Before,** on "Before," (0.00 s), **After,** on "after," (0.96 s), **Throughout** on "throughout." (1.84 s); the subtitle fades in under it. No series line.
- **The device: a museum audio-guide keypad.** s1 (2.92 s): the title rises, and along the bottom of the frame a row of five wall plaques appears, each with a large audio-guide stop number in a circle, 1 to 5, and a keypad at the left edge. Each stop's number lights on the keypad and its plaque fills as it is named: stop 1 `requires` *what holds before* on "requires," (5.20 s); stop 2 `ensures` *what holds after* on "Ensures," (7.92 s); stop 3 `invariant` *throughout a loop* on "Invariant," (11.20 s); stop 4 `variant` *what shrinks* on "Variant," (14.48 s); stop 5 `proof_assert!` *stepping stones* on "proof" (16.96 s).
- On "ground" (21.68 s) a sixth plaque, stop **0**, slides in at the front of the row, gold: *ground rule*; the keypad shows `0`.

---

## S1. Ground rules (~0.9 min) *[p. 30]*

**S1.1: Two builds**
- Every specification is a Rust attribute or macro; what happens to it depends on who compiles the code. *For example:*
  ```rust
  #[logic]
  fn double(x: Int) -> Int { x + x }

  #[requires(x < 100u32)]
  #[ensures(result@ == double(x@))]
  fn twice(x: u32) -> u32 {
      let y = x * 2;
      proof_assert!(y@ == x@ + x@);
      y
  }
  ```
- In an ordinary `cargo build` they erase themselves: `requires` and `ensures` vanish, `proof_assert!(…)  ⇒  {}`, a `#[logic]` function disappears completely. The program runs exactly as if they had never been written.
- Only `cargo creusot` keeps them, and turns each one into something to prove.

*Voiceover (recorded, F03, 27.8 s; cues s1 7.36 · s2 22.80):*
> Every one of these is written as a Rust attribute or macro, and what happens to it depends on who compiles your code. {s1} In an ordinary cargo build, they erase themselves. Requires and ensures vanish. A proof assert becomes an empty block. A logic function disappears completely. Your program runs exactly as if they had never been written. {s2} Only cargo creu-zoh keeps them, and turns each one into something to prove.

*Animation, slide S1-1 · Two builds*
- The `twice` panel sets in, labelled *for example*. On "attribute" (2.36 s) the gutter bars of `#[logic]`, `#[requires]` and `#[ensures]` light (teal, lilac, lilac); on "macro," (2.88 s) the `proof_assert!` line's teal bar lights. On "compiles" (5.68 s) two chips appear above the panel, side by side: `$ cargo build` and `$ cargo creusot`.
- **`pixel-dissolve`, the video's only one.** s1 (7.36 s): the `cargo build` chip lights and the panel slides under it. On "vanish." (12.64 s) the `requires` and `ensures` lines break into pixels and fall away (about 1.5 s); on "empty" (15.04 s) the `proof_assert!` line dissolves, leaving a dim `{}` in its place, and a caption sets: `proof_assert!(…)  ⇒  {}`; on "disappears" (17.28 s) the whole `#[logic] fn double` dissolves.
- On "exactly" (20.20 s) the surviving lines close up into plain blue Rust: `fn twice`, `let y = x * 2;`, `{}`, `y`. Caption: *runs as if never written*.
- s2 (22.80 s): the `cargo creusot` chip lights and the full panel returns beside the plain one, every line intact; on "keeps" (24.24 s) the specification bars relight. On "turns" (25.32 s) three goal lines tear off the panel onto the condition report (recurring element 1), each with an empty box: `x * 2` *does not overflow (from the requires)*, `y@ == x@ + x@`, `result@ == double(x@)` (*illustration*); on "prove." (27.12 s) the report slides to the prover box's intake.

**S1.2: cfg(creusot) and the prelude**
- Code that exists only for verification is marked `#[cfg(creusot)]`; `cargo creusot` sets that flag, so the item is compiled there, and an ordinary build skips it. *For example:*
  ```rust
  #[cfg(creusot)]
  fn only_for_proofs() { /* … */ }
  ```
- The crate must actually use `creusot_std`, usually through the prelude import:
  ```rust
  use creusot_std::prelude::*;
  ```
- Without it, `cargo creusot` stops with an error, and the note under it gives exactly that line:
  ```
  error: The `creusot_std` crate is not loaded. You will not be able to verify any code using Creusot until you do so.
    = note: Don't forget to actually use creusot_std: `use creusot_std::prelude::*;`
  ```

*Voiceover (recorded, F04, 28.5 s; cue s1 12.24):*
> If you need code that exists only for verification, mark it with C-F-G creu-zoh. cargo creu-zoh sets that flag, so the item is compiled there, and an ordinary build skips it. {s1} One more rule: your crate has to actually use creu-zoh S-T-D, usually with this prelude import. Forget it, and cargo creu-zoh stops with an error: the creu-zoh S-T-D crate is not loaded. The note underneath tells you to add exactly this line.

*Animation, slide S1-2 · cfg(creusot) and the prelude*
- **The device: the building's two doors, a staff-only side door and the main entrance.** The `only_for_proofs` item (*for example*) sits in a doorway drawn round it. On "mark" (3.20 s) a small brass door plate reading `#[cfg(creusot)]` fixes to the frame, with *staff only* under it.
- On "sets" (7.04 s) a teal route line labelled `cargo creusot` runs in through the door and the item lights; on "compiled" (9.16 s) a caption *compiled here*. On "skips" (11.04 s) a dashed blue route labelled `cargo build` passes the closed door without turning; the item dims.
- s1 (12.24 s): the frame pans right to the main entrance, a turnstile with a pass slot. On "use" (14.80 s) the slot holds the pass, `use creusot_std::prelude::*;` in a gold frame; on "prelude" (17.80 s) the word `prelude` glows. On "Forget" (19.12 s) the pass lifts out of the slot and the turnstile bar stays down.
- On "error:" (21.76 s) a red error card prints the error line, wrapped over two lines; on "loaded." (24.56 s) *not loaded* underlines. On "note" (25.52 s) the note line prints under it; on "exactly" (27.08 s) the quoted `use creusot_std::prelude::*;` lifts out of the note, drops back into the pass slot, and the bar rises.

---

## S2. Before and after (~2.4 min) *[pp. 31–32]*

**S2.1: A function that can panic**
- `head` returns the first element of a slice:
  ```rust
  fn head(v: &[i32]) -> i32 {
      v[0]
  }
  ```
- Indexing has a contract of its own (`requires(ix.in_bounds(self@))` on slice indexing in `creusot_std`): the index must be in bounds. So Creusot must show `0 < v@.len()`, and nothing says so; an empty slice would panic.
- The fix is a precondition; inside `head` it is assumed, and the bounds check goes through:
  ```rust
  #[requires(v@.len() >= 1)]
  fn head(v: &[i32]) -> i32 {
      v[0]
  }
  ```

*Voiceover (recorded, F05, 30.2 s; cues s1 5.52 · s2 19.60):*
> Now the contract. Here's head, which returns the first element of a slice. {s1} Indexing has a contract of its own: the index must be in bounds. So Creu-zoh has to show that zero is less than the slice's length, and nothing here says so. Given an empty slice, this would panic. {s2} The fix is a precondition. Requires, v at dot len, at least one. Inside head, that can now be assumed, and the bounds check goes through.

*Animation, slide S2-1 · A function that can panic*
- `head` sets in on "head," (2.00 s), blue gutter, no contract. On "slice." (4.40 s) a strip of five cells under it (`7, -2, 41, 0, 5`, *for example*), the first cell outlined.
- **The device: a museum handling tag.** s1 (5.52 s): on "Indexing" (5.52 s) a card tag on a string is tied to `v[0]`, like the handling tag on an object: `requires(ix.in_bounds(self@))`, and under it in words *handle only if the index is in bounds*. On "show" (11.80 s) the condition report (recurring element 1) opens for `head` with one line, `0 < v@.len()`, its box empty; on "nothing" (15.04 s) the box gets a gold "?".
- On "empty" (17.28 s) the cell strip empties to a bare `[ ]`; on "panic." (18.76 s) the index pointer from `v[0]` reaches into the empty bracket and the tag flashes red once.
- s2 (19.60 s): the strip refills. On "precondition." (20.60 s) a slot opens above `fn head`; on "Requires," (21.76 s) `#[requires(v@.len() >= 1)]` types into it, lilac, with *v has at least one element* beside it. On "assumed," (27.72 s) a thin lilac thread runs from the `requires` line down to the handling tag; on "through." (29.76 s) the report's box turns green ✓.

**S2.2: The view, again**
- On screen the title is **The view**. The `@` sign is the view operator: it turns the slice, a Rust reference, into a mathematical sequence of `i32`s, `v@ : Seq<i32>`.
- Contracts are written in a logic, where the slice's own `len` method can't be called: it is ordinary program code.
- On the sequence, length and indexing are logical operations, so a contract can use `v@.len()` and `v@[0]` freely.

*Voiceover (recorded, F06, 22.6 s; cue s1 16.64):*
> The at sign is the view operator. It turns the slice, a Rust reference, into a mathematical sequence of i-thirty-twos. Contracts are written in a logic, and in that logic you can't call the slice's own len method, which is ordinary program code. {s1} On the sequence, length and indexing are logical operations, so a contract can use them freely.

*Animation, slide S2-2 · The view*
- On "at" (0.24 s) a large teal `@` sets in at the top; on "view" (1.28 s) it becomes the head of a gallery lamp on a stand. On "turns" (2.72 s) the slice is drawn as `v : &[i32]`, a blue reference arrow pointing at the five-cell strip from S2-1 (`7, -2, 41, 0, 5`); on "reference," (4.48 s) the arrow pulses.
- **`hue`, the video's only one.** On "mathematical" (5.68 s) the lamp swings over the strip and its light falls on the cells: under it their colour turns from Rust blue to logic teal, the hue rotating across the strip from left to right (about 1.5 s). The reference arrow fades; on "sequence" (6.32 s) the label under the strip reads `v@ : Seq<i32>`.
- On "logic," (9.84 s) a vertical line divides the frame: *program* on the left (blue), *logic* on the right (teal), the sequence on the logic side. On "len" (13.52 s) a blue chip `v.len()` slides toward the line from the left and stops against it; on "ordinary" (14.88 s) its caption: *program code: not callable in logic*.
- s1 (16.64 s): on "length" (17.68 s) a teal chip `v@.len()` sets under the sequence and the cells count 1 to 5 under it; on "indexing" (18.24 s) `v@[0]` sets beside it and the first cell lifts a little. On "freely." (21.92 s) both chips slot into the line `#[requires(v@.len() >= 1)]`.

**S2.3: After: ensures**
- A postcondition says what holds when the function returns. `ensures(v@[0] == result)`:
  ```rust
  #[requires(v@.len() >= 1)]
  #[ensures(v@[0] == result)]
  fn head(v: &[i32]) -> i32 {
      v[0]
  }
  ```
- `result` is the name of the value being returned. Both sides are ordinary `i32`s, so the comparison needs no view of its own.

*Voiceover (recorded, F07, 17.1 s; cue s1 8.80):*
> A postcondition says what holds when the function returns. Here: ensures, v at index zero equals result. {s1} Result is the name for the value being returned. Both sides are ordinary i-thirty-twos, so the comparison needs no view of its own.

*Animation, slide S2-3 · After: ensures*
- `head` with its `requires` on the left; beside it the wall label (recurring element 3) is hung for the first time: `fn head(v: &[i32]) -> i32` and its `requires` line. On "postcondition" (0.24 s) a second, empty line opens on the label; on "returns." (2.80 s) an exit arrow leaves `head`'s closing brace.
- On "ensures," (4.64 s) `#[ensures(v@[0] == result)]` types into the code and onto the label at once, lilac; caption *head returns v's first element*.
- **The device: the result plinth.** s1 (8.80 s): on "Result" (8.80 s) an empty plinth appears at the end of the exit arrow, its brass plate engraved `result`. On "returned." (11.08 s) the first cell of the strip, `7`, travels along the arrow and is set down on the plinth.
- On "Both" (12.00 s) a small type tag `i32` hangs on `v@[0]` and another on `result`. On "view" (16.00 s) a faint `@` hovers over `result` and fades: *no view needed*.

**S2.4: Only the contract crosses**
- The precondition and postcondition together are the function's contract, its logical signature. When Creusot checks a caller, it doesn't look inside `head` at all.
- At the call, the caller must prove the precondition: `w` has at least one element. After the call, it may assume the postcondition: `x` is `w`'s first element.
  ```rust
  // a caller
  let x = head(&w);
  ```
- Change `head`'s body however you like: as long as it still meets its contract, every caller's proof still holds.

*Voiceover (recorded, F08, 31.4 s; cues s1 12.80 · s2 19.04):*
> Together, the precondition and the postcondition are the function's contract, its logical signature. And here's the important part: when Creu-zoh checks a caller, it doesn't look inside head at all. {s1} At the call, the caller has to prove the precondition: that w has at least one element. {s2} After the call, it gets to assume the postcondition: x is w's first element. Change head's body however you like, and as long as it still meets its contract, every caller's proof still holds.

*Animation, slide S2-4 · Only the contract crosses*
- **The device: a closed gallery, where only the wall label is on view.** On "contract," (4.00 s) the wall label shows both contract lines under the signature; on "signature." (5.52 s) a small heading on the label: *logical signature*.
- On "important" (7.12 s) the caller panel (`// a caller`, `let x = head(&w);`, *for example*) sets in on the left. On "inside" (10.96 s) `head`'s body slides behind a frosted gallery door to the right of the label; a sign on the door: *closed: not looked at*. Only the label stays lit.
- s1 (12.80 s): on "prove" (14.64 s) a lilac line runs from the call to the label's `requires` line and comes back as a goal on the caller's own condition report: `w@.len() >= 1`, box empty; on "element." (18.00 s) caption *the caller must prove*.
- s2 (19.04 s): on "assume" (20.68 s) a second line runs from the label's `ensures` back to the caller and sets under the call as a known fact, no box: `x == w@[0]`; caption *the caller may assume*.
- On "Change" (24.64 s) the shadow of the body behind the frosted door rearranges twice (*illustration*); on "holds." (30.72 s) the caller's goal and fact stay exactly where they were, and the label glows once.

**S2.5: Pause: delete the requires**
- Question card: `head` with its `requires` line struck through. *Which check fails, and where?*
- Answer: the bounds check on `v[0]`, inside `head` itself. Nothing says the slice has an element any more. The callers are fine: with no precondition, they have nothing to prove. The failure shows up exactly where the risk is.

*Voiceover (recorded, F09, 24.7 s; gap 6.35–10.34 · cue s1 10.34):*
> Quick question. Delete the requires line from head. Which check fails, and where? `<gap 4>` {s1} The bounds check on v at zero, inside head itself. Nothing says the slice has an element any more. The callers are fine: with no precondition, they have nothing to prove. The failure shows up exactly where the risk is.

*Animation, slide S2-5 · Pause: delete the requires*
- `head` with its contract, centre-left; the wall label beside it. On "Delete" (1.36 s) the `requires` line is struck through in red in the code and on the label; on "requires" (2.00 s) it lifts off both and fades. On "Which" (4.24 s) a gold question card: *Which check fails, and where?*
- The gap (6.35 s to 10.34 s): the countdown ring (recurring element 4) empties in the top-right corner; nothing else moves.
- **The device: the condition report's damage diagram.** s1 (10.34 s): the condition report for `head` opens with a line drawing of the function's outline, the way a condition report sketches an object. On "bounds" (10.50 s) a red arrow points into the outline at `v[0]`, and the goal line `0 < v@.len()` gets a red ✗; on "itself." (13.38 s) the arrow's tag reads *inside head*.
- On "callers" (17.38 s) the caller panel from S2-4 slides in at the left (callback), its goal list now empty; on "nothing" (20.26 s) caption *nothing to prove*. On "exactly" (22.66 s) the camera pushes in on the red arrow.

**S2.6: Naming the result**
- `result` is only the default name. You can bind your own with closure notation: a bar, a name, another bar, then the condition.
  ```rust
  #[ensures(|resultat| v@[0] == resultat)]
  ```
- The binder can even be a pattern. `apair` returns a pair; its postcondition takes it apart into `fst` and `snd` and says the first is at most the second:
  ```rust
  #[ensures(|(fst, snd)| fst <= snd)]
  pub fn apair() -> (i32, i32) {
      (0, 1)
  }
  ```

*Voiceover (recorded, F10, 20.3 s; cue s1 9.28):*
> Result is only the default name. You can bind your own, with closure notation: a bar, a name, another bar, then the condition. {s1} The binder can even be a pattern. A-pair returns a pair, and its postcondition takes it apart into F-S-T and S-N-D, and says the first is at most the second.

*Animation, slide S2-6 · Naming the result*
- The `result` plinth from S2-3 returns (callback) with `7` on it; on "default" (1.20 s) its brass plate glows.
- On "bind" (2.84 s) the plate is re-engraved letter by letter from `result` to `resultat`. The line `#[ensures(|resultat| v@[0] == resultat)]` builds in step with the voice: the first `|` on "bar," (5.64 s), `resultat` on "name," (6.24 s), the second `|` on "another" (7.04 s), and `v@[0] == resultat` on "condition." (8.44 s). The binder `|resultat|` is outlined lilac.
- **The device: a diptych opened.** s1 (9.28 s): the plinth leaves; on "pattern." (10.64 s) `apair` sets in. On "pair," (12.64 s) its return value `(0, 1)` appears as a closed diptych, two hinged panels folded together. On "apart" (14.88 s) the diptych opens: the left panel tagged `fst = 0` on "F-S-T" (15.60 s), the right panel `snd = 1` on "S-N-D," (16.64 s), and `|(fst, snd)|` is outlined lilac in the code.
- On "most" (19.16 s) a `<=` sets between the two open panels, mirroring `fst <= snd`.

---

## S3. Throughout (~2.4 min) *[pp. 33–35]*

**S3.1: What survives a loop**
- Back to `loop_add`. After a loop, Creusot knows surprisingly little: variables the loop never changes keep their values (`n` is the same), and the loop's condition is now false (`total >= n`).
- That isn't enough to show `result == n`: as far as the prover knows, `total` could have overshot. What's missing is that `total` never passes `n`.

*Voiceover (recorded, F11, 27.1 s; cue s1 16.96):*
> Back to loop add. After a loop, Creu-zoh knows surprisingly little. It knows that variables the loop never changes keep their values, so n is the same. And it knows the loop's condition is now false, so total is at least n. {s1} That isn't enough to show the result equals n. As far as the prover knows, total could have overshot. What's missing is that total never passes n.

*Animation, slide S3-1 · What survives a loop*
- On "loop" (0.48 s) `loop_add` returns on the left, without its invariant. On "After" (1.60 s) a state card sets in on the right, headed *after the loop*, in full colour: `n` (blue), `total` (blue), and a small ring arrow for the loop that ran.
- **`grayscale`, the video's only one.** On "little." (4.32 s) the whole state card drains of colour (about 1.5 s): what the loop did is gone.
- On "changes" (7.44 s) `n` alone regains its colour, with a note *never written by the loop*; on "same." (10.56 s) `n` gets a small `=`. On "false," (13.52 s) `!(total < n)` writes itself in colour on the card and on "least" (15.60 s) turns into `total >= n`.
- s1 (16.96 s): the condition report for `loop_add` shows `result == n`, box empty; on "enough" (17.36 s) the box gets a gold "?". On "overshot." (22.40 s) a small number line under the card (*for example*, `n = 3`) shows a dashed `total` marker running past 3 to 5, still satisfying `total >= n`.
- On "missing" (24.00 s) an empty dashed slot opens on the grey card; on "passes" (25.92 s) a faint lilac `total <= n` hovers over it, not yet filled.

**S3.2: Add an invariant**
- You say it with an invariant attribute on the loop: `total` is at most `n`. It holds every time the loop is about to test its condition:
  ```rust
  #[ensures(result == n)]
  fn loop_add(n: u64) -> u64 {
      let mut total = 0;
      #[invariant(total <= n)]
      while total < n {
          total += 1;
      }
      total
  }
  ```
- At the exit, Creusot has both halves: `total >= n` because the loop stopped, `total <= n` because of the invariant. So `total == n`, and the postcondition follows.

*Voiceover (recorded, F12, 23.4 s; cue s1 11.20):*
> So you say it, with an invariant attribute on the loop. Invariant: total is at most n. It's a fact that holds every time the loop is about to test its condition. {s1} Now, at the exit, Creu-zoh has both halves: total is at least n because the loop stopped, and at most n because of the invariant. So total equals n, and the postcondition follows.

*Animation, slide S3-2 · Add an invariant*
- On "invariant" (1.44 s) a line opens above `while` in `loop_add`; on "Invariant:" (3.76 s) `#[invariant(total <= n)]` types into it, lilac. On "most" (5.68 s) a copy of it flies into the dashed slot left on S3-1's grey state card (callback), which stays grey.
- On "every" (8.08 s) the `while total < n` condition is underlined; on "test" (9.72 s) a tag on the underline: *holds here, every time*.
- **The device: a before/after restoration, and `saturation`, the video's only one.** s1 (11.20 s): the grey state card is mounted like a restoration photograph, a tag *before* on its left edge. On "exit," (11.92 s) a restorer's vertical line sweeps across it from left to right (about 2 s); behind the line, colour comes back into the card, and the tag on the right edge reads *after*.
- On "both" (13.40 s) two lines stand out in the restored card: `total >= n` with *the loop stopped* on "least" (15.28 s), and `total <= n` with *the invariant* on "most" (17.68 s).
- On "equals" (20.72 s) the two lines slide together into `total == n`; on "follows." (22.72 s) the condition report's `result == n` box turns from "?" to green ✓.

**S3.3: Three loop-free checks**
- Invariants cut a loop into three pieces of straight-line code, each checked on its own. The general shape:
  ```rust
  #[requires(PRE)]
  #[ensures(POST(result))]
  fn f(x: A) -> B {
      CODE_BEFORE_LOOP;
      #[invariant(INVARIANT)]
      while CONDITION {
          LOOP_BODY;
      }
      CODE_AFTER_LOOP
  }
  ```
- The three checks, in pseudo-code:
  ```rust
  assume! { PRE }
  CODE_BEFORE_LOOP;
  assert! { INVARIANT }
  ```
  ```rust
  assume! { INVARIANT && CONDITION }
  LOOP_BODY
  assert! { INVARIANT }
  ```
  ```rust
  assume! { INVARIANT && !CONDITION }
  let result = { CODE_AFTER_LOOP };
  assert! { POST(result) }
  ```
- None of the three ever has to think about how many times the loop runs.

*Voiceover (recorded, F13, 33.8 s; cues s1 7.60 · s2 13.36 · s3 22.24):*
> Here's why invariants work. They cut a loop into three pieces of straight-line code, each checked on its own. {s1} First, the code before the loop must establish the invariant, assuming the precondition. {s2} Second, one pass of the body must preserve it: assume the invariant and the condition, run the body once, and show the invariant again. {s3} Third, the code after the loop must establish the postcondition, assuming the invariant, and that the condition is false. None of the three ever has to think about how many times the loop runs.

*Animation, slide S3-3 · Three loop-free checks*
- The general shape sits small and dim at the left. Beside it, **the device: the loop as a round gallery**, a rotunda drawn in plan: an entrance corridor `CODE_BEFORE_LOOP`, the round gallery itself with `LOOP_BODY` around its wall and `CONDITION` at its door, and an exit corridor `CODE_AFTER_LOOP`.
- **`radial-wipe`, the video's only one.** On "cut" (2.56 s) a radial sweep starts at the rotunda's centre and wipes the round wall away (about 1.2 s), clockwise; on "pieces" (3.68 s) what remains is three straight corridors, which on "straight-line" (4.24 s) slide apart and lie side by side. On "own." (6.72 s) each gets an empty card.
- s1 (7.60 s): corridor 1's card fills: on "establish" (9.84 s) `CODE_BEFORE_LOOP;` and `assert! { INVARIANT }` set, with a tag *establish*; on "assuming" (11.60 s) `assume! { PRE }` slides in above them.
- s2 (13.36 s): corridor 2: on "preserve" (15.52 s) a tag *preserve*; on "assume" (16.64 s) `assume! { INVARIANT && CONDITION }`; on "run" (18.96 s) `LOOP_BODY`, once; on "again." (21.36 s) `assert! { INVARIANT }`.
- s3 (22.24 s): corridor 3: on "postcondition," (25.28 s) `assert! { POST(result) }` and a tag *after the loop*; on "false." (28.80 s) `assume! { INVARIANT && !CONDITION }` above it, `!CONDITION` outlined. On "many" (32.08 s) a dim badge `passes: ?` appears where the rotunda stood and fades without ever being filled.

**S3.4: No invariant, and other invariants**
- Leave out the invariant and it defaults to `true`, which tells the prover nothing. Facts about variables the loop never touches still survive: `x` stays 10 (a test from Creusot's suite):
  ```rust
  #[ensures(result == 10u32)]
  pub fn unused_in_loop(b: bool) -> u32 {
      let x = 10;
      #[invariant(true)]
      loop {
          if b {
              break;
          }
      }
      x
  }
  ```
- Anything about what the loop changes is lost.
- "Invariant" means other things too (type invariants, resource invariants); here it always means a loop invariant.

*Voiceover (recorded, F14, 24.8 s; cue s1 14.88):*
> Leave out the invariant, and it defaults to true, which tells the prover nothing. Facts about variables the loop never touches still survive, like x here, which stays ten. Anything about what the loop changes is lost. {s1} One word of warning: invariant means other things too, like type invariants and resource invariants. Here it always means a loop invariant.

*Animation, slide S3-4 · No invariant, and other invariants*
- `unused_in_loop` sets in. On "true," (2.32 s) `#[invariant(true)]` is outlined; on "nothing." (4.00 s) it dims to grey, caption *says nothing*.
- **The device: a tamper seal.** On "touches" (7.24 s) a round numbered seal, like the ones fixed on a museum object's case, closes over `let x = 10;`, stamped `10`; the loop's arc is drawn round the `loop { … }` lines and passes the seal without touching it. On "x" (9.12 s) the seal glows; on "ten." (10.60 s) a line runs from the seal to the `ensures(result == 10u32)` line, which lights lilac.
- On "lost." (13.60 s) a faint tag inside the loop's arc: *anything written here: unknown after the loop*.
- s1 (14.88 s): three gallery signposts stand to the right, each reading *invariant* with a second word under it. On "warning:" (15.44 s) they appear; *type invariant* lights on "type" (18.96 s) and dims; *resource invariant* lights on "resource" (20.16 s) and dims; on "loop" (23.60 s) *loop invariant* lights and stays, the other two fading out.

**S3.5: Pause: why at most, not less than?**
- Question card: `#[invariant(total <= n)]` against `#[invariant(total < n)]`. *Why `<=`, and not `<`?*
- Answer: the strict version isn't true. When n is 0 the loop never runs, and 0 is not less than 0, so the first check fails. When n is bigger, the last pass makes `total` equal to `n`, so the second check fails. An invariant has to hold every time the condition is tested, including the last time.

*Voiceover (recorded, F15, 33.9 s; gap 6.69–10.68 · cue s1 10.68):*
> Your turn. Why is the invariant total at most n, and not total strictly less than n? `<gap 4>` {s1} Because the strict version isn't true. When n is zero, the loop never runs, and zero is not less than zero, so the first check fails. When n is bigger, the last pass makes total equal to n, so the second check fails. An invariant has to hold every time the condition is tested, including the last time, when the loop is about to stop.

*Animation, slide S3-5 · Pause: why at most, not less than?*
- On "Why" (1.28 s) a gold question card sets in with the two invariant lines one above the other; on "strictly" (5.12 s) the `<` of the second line is outlined gold.
- The gap (6.69 s to 10.68 s): the countdown ring empties in the top-right corner; nothing else moves.
- **The device: the condition tests as ticks on a number line, against a shaded zone.** s1 (10.68 s): on "strict" (11.32 s) a number line sets in under the card with a lilac shaded zone for `total < n`, open at its right end. On "zero," (14.36 s) the line is set to `n = 0`: the zone shrinks to nothing; on "runs," (15.48 s) a single tick appears at `total = 0`, the only test, and lands outside the zone, red; on "first" (19.04 s) its tag reads *check 1, establish: fails*.
- On "bigger," (21.36 s) the line resets to `n = 3` (*for example*): ticks land at 0, 1 and 2 inside the zone; on "last" (22.20 s) the fourth tick lands at 3, on the zone's open edge, red; on "second" (25.24 s) its tag reads *check 2, preserve: fails*.
- On "every" (28.44 s) the zone's right end closes to `total <= n` and all four ticks turn green; on "last" (31.40 s) the tick at 3 glows: *the last test too*.

---

## S4. for loops (~1.3 min) *[p. 35]*

**S4.1: for loops and produced**
- Inside a `for` loop's invariant you can use `produced`: the sequence of items the iterator has handed out so far. Before the first pass it's empty; it grows by one item every time round.
- Underneath, Creusot rewrites the `for` loop as a plain loop that calls `next` and appends each item to `produced`, a snapshot that exists only for the proof (shortened):
  ```rust
  let iter_old = snapshot! { it };
  let mut produced = snapshot! { ::creusot_std::logic::Seq::empty() };
  #[invariant(I)]
  loop {
      match ::std::iter::Iterator::next(&mut it) {
          Some(elem) => {
              produced = snapshot! { produced.inner().concat(::creusot_std::logic::Seq::singleton(elem)) };
              let PAT = elem;
              BODY
          },
          None => break,
      }
  }
  ```
- It also adds two invariants of its own, ahead of yours (from the lowering code): the iterator as it was at the start produces exactly `produced` and arrives at the current iterator (`produces(iter_old, produced, iter)`), and `produced` is well formed (`inv(produced)`). That makes `produced.len()` a count of finished passes.

*Voiceover (recorded, F16, 41.3 s; cues s1 14.72 · s2 24.72):*
> For loops get a helper. Inside a for loop's invariant, you can use produced: the sequence of items the iterator has handed out so far. Before the first pass it's empty, and it grows by one item every time round. {s1} Underneath, Creu-zoh rewrites the for loop as a plain loop that calls next, and appends each item to produced, a snapshot that exists only for the proof. {s2} It also adds two invariants of its own, ahead of yours. The iterator, as it was at the start, produces exactly that sequence and arrives at the current iterator. And produced is well formed. That's what makes produced dot len a count of finished passes.

*Animation, slide S4-1 · for loops and produced*
- On "helper." (1.04 s) `for i in 0..4 { … }` sets in at the top (*for example*). **The device: a storage drawer and a display rail, with a record photograph.** On "produced:" (4.72 s) an empty display rail appears, its label `produced` in teal; beside it a closed storage drawer labelled `iter`, holding `0 1 2 3`. On "handed" (7.76 s) the drawer opens and pushes `0` onto the rail, then slides it back: *handed out so far*.
- On "empty," (11.08 s) the rail is empty again, tagged `[ ]`; on "grows" (11.84 s) the drawer hands out `0`, `1`, `2`, `3` onto the rail, one per pass, a small pass counter beside it counting 1 to 4.
- s1 (14.72 s): the shortened desugaring sets in on the right, labelled *shortened*. On "next," (18.72 s) the `Iterator::next(&mut it)` call lights; on "appends" (19.60 s) the `produced = … concat(… singleton(elem))` line lights and an item drops onto the rail again. On "snapshot" (21.84 s) a teal record-photograph frame snaps round the rail with a small caption *snapshot*; on "proof." (23.76 s) its tag: *exists only for the proof*.
- s2 (24.72 s): on "two" (25.60 s) two teal lines slide in above the `#[invariant(I)]` line; on "ahead" (27.20 s) they settle above it, labelled *added for free*. On "produces" (30.92 s) the first, `produces(iter_old, produced, iter)`: a photo of the full drawer at the start (`iter_old`), an arrow through the rail's items, ending at the drawer as it is now (`iter`), on "arrives" (33.08 s). On "formed." (36.48 s) the second, `inv(produced)`.
- On "len" (38.96 s) `produced.len()` sets under the rail and reads `4`, matching the pass counter; on "finished" (40.20 s) the counter's label reads *finished passes*.

**S4.2: Counting, safely**
- A typical use, counting the zeros in a slice (*sketch*; the invariant is the one `count_degree` uses in Creusot's knights-tour test):
  ```rust
  #[ensures(result@ <= v@.len())]
  fn count_zeros(v: &[i32]) -> usize {
      let mut count = 0;
      #[invariant(count@ <= produced.len())]
      for i in 0..v.len() {
          if v[i] == 0 { count += 1; }
      }
      count
  }
  ```
- It rules out overflow: `count` grows only when another index comes out, and there are never more of those than the slice's length, so `count + 1` always fits.
- At the end every index has been produced, so the postcondition follows: the count is at most the length of the slice.

*Voiceover (recorded, F17, 33.8 s; cues s1 14.80 · s2 26.00):*
> Here's a typical use: counting the zeros in a slice. The invariant says count is at most the number of indices produced so far. It's the same invariant used by a knights tour example in Creu-zoh's own tests. {s1} It's what rules out overflow. Count only grows when another index comes out, and there are never more of those than the slice's length, so count plus one always fits. {s2} And at the end, every index has been produced, so the postcondition follows: the count is at most the length of the slice.

*Animation, slide S4-2 · Counting, safely*
- On "zeros" (2.40 s) `count_zeros` sets in, labelled *sketch*, with a strip of six cells under it (`0, 4, 0, 7, 2, 0`, *for example*). On "invariant" (4.40 s) the invariant line lights lilac.
- **The device: three gauges, nested under a ceiling.** On "count" (5.76 s) a short teal gauge `count@` rises beside the code; on "produced" (8.24 s) a lilac gauge `produced.len()` stands next to it, always at least as tall. On "knights" (11.76 s) a small chip sets under the invariant line: *the same invariant as `count_degree`, knights-tour test*.
- s1 (14.80 s): on "overflow." (15.92 s) a red ceiling line is drawn high above the gauges, `usize::MAX`, and the condition report shows `count += 1` *does not overflow*, box empty. On "grows" (17.84 s) the loop steps through the strip: the `produced` gauge rises one notch per cell, the `count` gauge only on the three zeros. On "length," (22.56 s) a fixed blue gauge `v@.len()` = 6 stands beside them as their cap, far under the ceiling; on "fits." (25.04 s) the overflow box turns green ✓.
- s2 (26.00 s): on "every" (27.04 s) the `produced` gauge reaches the length gauge; on "postcondition" (29.32 s) the `ensures` line lights lilac; on "length" (32.68 s) the `count` gauge (3) is drawn against the length gauge (6) with a `<=` between them.

---

## S5. Stable Rust (~0.5 min) *[p. 36]*

**S5.1: Building with stable Rust**
- Attributes on loops aren't allowed in stable Rust; an ordinary `cargo build` would stop with:
  ```
  error[E0658]: attributes on expressions are experimental
  ```
- Creusot works around it: in a normal build, the `requires` and `ensures` attributes remove the `#[invariant]` and `#[variant]` attributes from the loops inside their function.
- So a function with a loop invariant needs at least one of them. With no real contract, `#[ensures(true)]` does the job: it promises nothing, but it clears the loops.

*Voiceover (recorded, F18, 32.6 s; cues s1 11.52 · s2 21.80):*
> One practical snag. Attributes on loops aren't allowed in stable Rust, so an ordinary cargo build would stop with: attributes on expressions are experimental. {s1} Creu-zoh works around it. In a normal build, the requires and ensures attributes remove the invariant and variant attributes from the loops inside their function. {s2} So a function with a loop invariant needs at least one of them. If it has no real contract, ensures true does the job. It promises nothing, but it clears the loops.

*Animation, slide S5-1 · Building with stable Rust*
- `loop_add` with its invariant sits centre-left, a `$ cargo build` chip above it. On "Attributes" (2.16 s) the `#[invariant(total <= n)]` line is outlined red; on "stable" (4.32 s) a small chip *stable Rust*. On "experimental." (10.08 s) a red error card prints `error[E0658]: attributes on expressions are experimental`, a leader line to the outlined attribute.
- **The device: the contract's de-installation hook.** s1 (11.52 s): the error card fades. On "around" (12.48 s) the `#[ensures(result == n)]` line at the top glows lilac. On "remove" (16.96 s) a thin lilac hook reaches down from it into the function body; it lifts the `#[invariant(…)]` tag off the loop on "invariant" (17.52 s) and a dashed slot where a `#[variant(…)]` tag would sit on "variant" (18.40 s), stowing both behind the `ensures` line. On "function." (20.72 s) a dashed bracket round the whole function: *only the loops inside this function*.
- s2 (21.80 s): a second function with a loop invariant and no contract (*for example*) sets in at the right; on "needs" (23.76 s) a dashed empty slot opens above its `fn` line, and its invariant tag stays outlined red. On "true" (28.20 s) `#[ensures(true)]` drops into the slot, lilac, caption *promises nothing*; on "clears" (31.48 s) its hook lifts the loop's tag and the red outline goes.

---

## S6. Variants (~2.5 min) *[p. 37]*

**S6.1: If it returns**
- Every proof so far has had a hidden *if*. By default Creusot proves partial correctness: if the function returns, its postcondition holds.
- A function that loops forever satisfies any postcondition, because it never returns at all (*for example*):
  ```rust
  #[ensures(result@ == 42)]
  fn nonsense() -> u64 {
      while true {}
      1
  }
  ```
- Termination is checked in three places: logic functions, always (one that recursed forever could be used to prove false); ghost code; and ordinary functions marked `#[check(terminates)]`. That's where variants come in.

*Voiceover (recorded, F19, 32.2 s; cue s1 17.44):*
> So far, every proof has had a hidden if. By default, Creu-zoh proves partial correctness: if the function returns, its postcondition holds. A function that loops forever, like this one, satisfies any postcondition, because it never returns at all. {s1} Termination is checked in three places. Logic functions, always, because one that recursed forever could be used to prove false. Ghost code, too. And ordinary functions you mark with check terminates. That's where variants come in.

*Animation, slide S6-1 · If it returns*
- On "if." (2.56 s) a small gold *if it returns,* slides in front of a dim `ensures` line from earlier (`#[ensures(result == n)]`). On "partial" (5.36 s) caption *partial correctness*; on "returns," (7.88 s) the gold *if* pulses.
- **The device: a tour route that never reaches the exit.** `nonsense` sets in (*for example*). Its body is drawn as a gallery route: a dotted path from the entrance to a ring round `while true {}`, and an exit door beyond it whose sign is the postcondition, `result@ == 42`. On "forever," (11.56 s) a dot enters the ring and circles it. On "any" (13.96 s) the exit sign flips through other postconditions, `result@ == 7`, then `false` (*illustration*), all of them unreached; on "never" (15.72 s) the dot completes one more circle and the path stops drawing.
- s1 (17.44 s): the route fades to grey. On "Termination" (17.44 s) a heading sets on the right, *termination is checked for*; three rows build: *logic functions* on "Logic" (20.08 s), with *always: otherwise you could prove false* on "false." (24.64 s); *ghost code* on "Ghost" (25.72 s); `#[check(terminates)]` on "check" (29.12 s), lilac, with *you opt in*.
- On "variants" (31.04 s) a small `#[variant(…)]` chip sets beside all three rows at once.

**S6.2: A recursive logic function**
- A variant is an expression that strictly decreases each time the function calls itself, and can't decrease forever.
- A logic function that sums a sequence of integers: the last element, plus the sum of everything before it. Its variant is the sequence's length:
  ```rust
  #[logic(open)]
  #[variant(seq.len())]
  pub fn sum(seq: Seq<Int>) -> Int {
      pearlite! {
          if seq.len() == 0 { 0 }
          else {
              seq[seq.len() - 1] + sum(seq.subsequence(0, seq.len() - 1))
          }
      }
  }
  ```
- Each recursive call gets a sequence one shorter; a length can't go below zero, so the recursion has to end.

*Voiceover (recorded, F20, 26.5 s; cue s1 14.56):*
> A variant is an expression that strictly decreases each time the function calls itself, and can't decrease forever. Here's a logic function that sums a sequence of integers: the last element, plus the sum of everything before it. {s1} Its variant is the sequence's length. Each recursive call gets a sequence one shorter, so the length goes down every time, and since a length can't go below zero, the recursion has to end.

*Animation, slide S6-2 · A recursive logic function*
- On "strictly" (1.84 s) a caption sets: *strictly smaller at every call*; on "itself," (4.72 s) a small arrow loops from the call back to the function name; on "forever." (6.44 s) a floor line is drawn under the caption: *and it can't go down forever*.
- **The device: a de-installation, the case emptied one object at a time.** On "sums" (9.20 s) `sum` sets in, and beside it a display row of four objects on a shelf, `3 1 4 1` (*for example*), with an inventory card. On "last" (11.36 s) the last object lifts off the shelf and sets on a tray marked `+`; on "before" (13.60 s) the three left on the shelf are outlined: *sum of the rest*.
- s1 (14.56 s): on "variant" (15.20 s) the `#[variant(seq.len())]` line lights lilac; on "length." (16.56 s) the inventory card reads `seq.len() = 4`.
- On "shorter," (19.68 s) the de-installation runs: each call takes the last object to the tray, and the inventory count ticks `3`, then `2`, `1` on "down" (21.44 s). On "below" (24.00 s) the last object leaves and the card reads `0`, the shelf empty; on "end." (26.16 s) the `if seq.len() == 0 { 0 }` line lights: the base case.

**S6.3: A loop variant**
- Loops take variants too. This function is marked `#[check(terminates)]`, so its `while` loop needs one (from Creusot's termination tests):
  ```rust
  #[check(terminates)]
  #[ensures(result == x)]
  pub fn variant_int(mut x: u32) -> u32 {
      let mut result = 0;
      let total = snapshot!(x@);
      #[variant(x)]
      #[invariant(*total == x@ + result@)]
      while x > 0 {
          x -= 1;
          result += 1
      }
      result
  }
  ```
- `x` goes down by one every pass, and as an unsigned number it can't go below zero. The invariant: `x` plus `result` always equals the original `x`, kept in a snapshot. So the loop must stop, and when it does, `x` is zero and `result` is the original `x`.

*Voiceover (recorded, F21, 26.4 s; cue s1 20.56):*
> Loops take variants too. This function is marked check terminates, so its while loop needs one. Variant x: x goes down by one on every pass, and as an unsigned number it can't go below zero. The invariant says x plus result always equals the original x, kept in a snapshot. {s1} So the loop must stop, and when it does, x is zero, and result is the original x.

*Animation, slide S6-3 · A loop variant*
- `variant_int` sets in at 20 px on the left. On "terminates," (3.76 s) `#[check(terminates)]` lights lilac.
- **The device: a sand-glass on a museum stand.** On "Variant" (6.88 s) `#[variant(x)]` lights and a sand-glass stands on the right: the top bulb labelled `x`, the bottom bulb `result`, with three grains up top (`x = 3`, *for example*). On "down" (8.88 s) one grain falls per pass: top 3, 2, 1, 0 and bottom 0, 1, 2, 3, the `while x > 0` line flashing each time. On "below" (13.20 s) the floor of the top bulb is marked `0`: *unsigned: can't go below*.
- On "invariant" (14.72 s) the invariant line lights and is engraved on the stand's brass plate: `*total == x@ + result@`. On "snapshot." (19.52 s) a small record photograph (callback to S4-1's snapshot frame) leans against the stand, showing the glass as it was at the start: `total = 3`.
- s1 (20.56 s): the glass is turned back to the start and runs once more, quickly; on "stop," (21.44 s) the last grain falls. On "zero," (23.80 s) the top bulb's `0` glows; on "original" (25.28 s) the bottom bulb's level lines up with the photograph: `result == x`, and the `ensures` line lights.

**S6.4: What can shrink**
- Any type with a well-founded order, given by the `WellFounded` trait, can be a variant:
  - machine integers (`u32`, `i64`, `usize`, …): smaller each time, bounded below;
  - `Int`: smaller each time, but only while it stays at zero or above;
  - tuples, compared left to right: the first part goes down, or it stays equal while the next part goes down;
  - references and boxes (`&T`, `Box<T>`): like the `T` they point to.
- A variant on an ordinary function that isn't marked to terminate is not checked; Creusot warns instead:
  ```
  warning: variant will be ignored
  note: This function is not a logical function, and is not marked with `#[terminates]`.
  ```

*Voiceover (recorded, F22, 34.1 s; cue s1 24.92):*
> Which types can be variants? Any type with a well-founded order, given by the Well Founded trait. Machine integers count, because they're bounded below. Int counts too, but only while it stays at zero or above. Tuples are compared left to right: the first part goes down, or it stays equal while the next part goes down. References and boxes follow whatever they point to. {s1} And if you put a variant on an ordinary function that isn't marked to terminate, Creu-zoh doesn't check it. It warns you instead: variant will be ignored.

*Animation, slide S6-4 · What can shrink*
- On "well-founded" (3.12 s) a heading sets: `WellFounded`, *an order with no endless way down*. Four cards build in a 2 × 2 grid, one per type.
- On "Machine" (6.80 s) card 1, `u32, i64, usize, …`: a short column of values with a solid floor under it; on "below." (9.44 s) the floor is labelled `MIN`.
- On "Int" (10.24 s) card 2, `Int`: a column of values with no floor of its own; on "only" (11.84 s) a lilac floor is drawn at `0`, dashed below it: *counts only while >= 0*.
- **The device: museum accession numbers.** On "Tuples" (14.72 s) card 3 shows tuples written like accession numbers, read left to right: `(2, 5)` above `(1, 9)`, the first part stepping down, gold; on "equal" (19.04 s) `(1, 9)` above `(1, 4)`, the first part equal and the second stepping down (*for example*).
- On "References" (21.52 s) card 4, `&T`, `Box<T>`: a label on a string tied to an object `T`; on "point" (23.84 s) the comparison arrow passes along the string to the object.
- s1 (24.92 s): the grid shrinks up. An ordinary function with a `#[variant(…)]` line sets in (*for example*); on "ordinary" (26.52 s) its missing `#[check(terminates)]` is shown as an empty dashed slot. On "warns" (30.96 s) a gold warning card prints the warning and its note; on "ignored." (33.28 s) the `#[variant(…)]` line dims to grey.

**S6.5: Pause: why x >= 0?**
- A logic function that adds by moving one from `x` to `y` at a time; its variant is `x`, an `Int`:
  ```rust
  #[logic]
  #[variant(x)]
  #[requires(x >= 0)]
  fn recursive_add(x: Int, y: Int) -> Int {
      if x == 0 {
          y
      } else {
          recursive_add(x - 1, y + 1)
      }
  }
  ```
- Question: *Why does it need the requires, `x >= 0`?*
- Answer: an `Int` variant only counts while it stays at zero or above. Start at −1 and the calls go to −2, −3, and never reach the base case. The precondition rules that out, so `x` shrinks toward zero and stops.

*Voiceover (recorded, F23, 31.7 s; gap 11.55–15.54 · cue s1 15.54):*
> Here's a logic function that adds by moving one from x to y at a time. Its variant is x, an Int. Why does it need the requires, x at least zero? `<gap 4>` {s1} Because an Int variant only counts while it stays at zero or above. Start at minus one, and the calls go to minus two, minus three, and never reach the base case. The precondition rules that out, so x shrinks toward zero and stops.

*Animation, slide S6-5 · Pause: why x >= 0?*
- `recursive_add` sets in, kept to the left half (the top-right corner stays clear; the question cards of all three pauses sit left of centre for the same reason). On "moving" (2.16 s) two small counters, `x` and `y`, appear under it and one token moves from `x` to `y`. On "variant" (5.44 s) `#[variant(x)]` lights lilac; on "Int." (7.20 s) a tag `Int` on `x`. On "requires," (9.12 s) the `#[requires(x >= 0)]` line is outlined gold, and on "zero?" (10.88 s) a gold "?" sits beside it.
- The gap (11.55 s to 15.54 s): the countdown ring empties in the top-right corner; nothing else moves.
- **The device: the museum lift's floor indicator.** s1 (15.54 s): a lift panel sets in at the right, below the ring's corner: floors `3 2 1 0 −1 −2 −3 …`, with floor `0` labelled *base case: x == 0*. On "Int" (16.10 s) the indicator lights; on "zero" (18.50 s) floor `0` gets a gold line.
- On "minus" (20.58 s) the indicator starts at `−1`; on "two," (22.90 s) it moves to `−2`, on "three," (23.86 s) to `−3`; on "never" (24.86 s) the arrow keeps pointing down past the panel's last floor, `…`, and floor `0` is never lit.
- On "precondition" (26.90 s) the `requires` line drops a barrier under floor `0`; the floors below it grey out. On "shrinks" (29.38 s) the indicator starts at `3` and steps `2`, `1`, `0`; on "stops." (30.98 s) it stops at `0`, which lights.

---

## S7. proof_assert! (~1.2 min) *[p. 38]*

**S7.1: A goal in the middle**
- `proof_assert!` puts a goal anywhere in a function body:
  ```rust
  fn f() {
      // ...
      let x = 1;
      let y = 2;
      proof_assert!(x@ + y@ == 3);
      // ...
  }
  ```
- It's written in the same logic as contracts, so it can use views and quantifiers.
- Unlike `assert!`, it's never checked at run time: a normal build turns it into an empty block, `proof_assert!(…)  ⇒  {}`. Only the provers ever see it.

*Voiceover (recorded, F24, 25.3 s; cue s1 17.20):*
> Last, proof assert. It puts a goal anywhere in a function body. Here, after setting x to one and y to two, it asserts that x plus y is three. It's written in the same logic as contracts, so it can use views and quantifiers. {s1} Unlike assert, it's never checked at run time. In a normal build it turns into an empty block. Only the provers ever see it.

*Animation, slide S7-1 · A goal in the middle*
- **The device: a goal pin pushed into the body.** `fn f()` sets in with only its two `let` lines and the `// ...` comments. On "goal" (3.08 s) a teal pin appears above the panel; on "anywhere" (3.44 s) it hovers along the gaps between lines, then pushes into the gap after `let y = 2;`.
- On "setting" (6.40 s) the `let x = 1;` and `let y = 2;` lines light in turn; the line `proof_assert!(x@ + y@ == 3);` grows out of the pin, teal. On "three." (11.12 s) a goal line drops onto a condition report at the right: `x@ + y@ == 3`, box empty.
- On "logic" (13.20 s) the macro's argument is outlined teal; on "views" (15.28 s) the two `@`s glow; on "quantifiers." (15.84 s) a caption chip: *views (`@`) and quantifiers (`forall`, `exists`)*.
- s1 (17.20 s): a blue `assert!` chip sets above the panel with a run-time arrow passing through the code; on "Unlike" (17.20 s) the arrow stops at `assert!`, the place a running program checks. On "run" (19.36 s) the same arrow passes the `proof_assert!` line without stopping. On "empty" (22.48 s) the line shrinks into `{}` (callback to S1-1's result, plain motion). On "provers" (23.92 s) the goal line on the report slides into the prover box's intake.

**S7.2: Stepping stones**
- Use one: helping the provers. In this loop from Creusot's tests (`filter_positive`), copying the positive numbers into a new vector, the bounds check on `u[count]` isn't obvious. So the code first proves, with a little help (a lemma call), that `count` is below `u`'s length, as a goal of its own; the indexing leans on that fact:
  ```rust
  if t[i] > 0 {
      // …
      proof_assert! {
          lemma_num_of_pos_increasing(0,i@+1,t@.len(),t@);
          count@ < u@.len()
      };
      u[count] = t[i];
      count += 1;
  }
  ```
- Use two: debugging. When a proof fails, put a `proof_assert!` halfway through the function and see whether it proves; move it up or down until you find where your fact stops holding.
- `#[trusted]` on a `proof_assert!` makes it an assumption, not proved at all. Use it rarely, and only on purpose.

*Voiceover (recorded, F25, 44.0 s; cues s1 13.04 · s2 22.72 · s3 35.08):*
> It has two uses. The first is helping the provers. This loop, from Creu-zoh's tests, copies the positive numbers into a new vector, and the bounds check on u at count isn't obvious. {s1} So the code first proves, with a little help, that count is below u's length, as a goal of its own. The indexing then leans on that fact. {s2} The second use is debugging. When a proof fails, put a proof assert halfway through the function and see whether it proves. Move it up or down until you find where your fact stops holding. {s3} You can also mark a proof assert as trusted. Then it isn't proved at all: it's an assumption. Use that rarely, and only on purpose.

*Animation, slide S7-2 · Stepping stones*
- On "helping" (2.60 s) the `filter_positive` snippet sets in, the `proof_assert!` block dimmed. On "copies" (6.56 s) a small `t` strip (`3, -1, 5`, *for example*) and an empty `u` strip appear under it, and the positive cells copy across. On "count" (11.12 s) `u[count]` is outlined; on "obvious." (12.00 s) the condition report gets `count@ < u@.len()` *(bounds of `u[count]`)* with a gold "?".
- s1 (13.04 s): on "proves," (14.08 s) the `proof_assert!` block lights teal; on "help," (15.20 s) its lemma line glows, caption *a lemma call: the little help*; on "below" (16.64 s) the block's own goal line `count@ < u@.len()` is sent to the prover box and comes back ✓. On "leans" (20.88 s) a teal bracket joins the block to `u[count]`, and the bounds line's "?" turns green ✓.
- **The device: a conservator's UV lamp, and `light-trail`, the video's only one.** s2 (22.72 s): the snippet slides aside; a function is drawn as a strip of ten grey line-blocks (*illustration*), a red ✗ at its end: *proof fails*. On "halfway" (27.48 s) a small UV lamp labelled `proof_assert!` is placed at line 5; on "proves." (29.68 s) its pool of light shows ✓. On "Move" (30.72 s) the lamp moves down the strip, its glow leaving a fading trail (about 2 s): ✓ at 6, ✓ at 7, ✗ at 8; then a short move back up to 7.
- On "stops" (33.76 s) the boundary between lines 7 and 8 is outlined gold: *the fact stops holding here*.
- s3 (35.08 s): the strip fades. A `proof_assert!(…);` line returns with the bounds report; on "trusted." (37.04 s) an orange `#[trusted]` tag clips on above it. On "isn't" (38.56 s) its goal line leaves the condition report, struck through, and is not sent to the prover box; on "assumption." (40.20 s) it reappears in orange as a plain fact, no box: *assumed*. On "rarely," (41.84 s) an orange caption: *it widens what you trust*.

---

## S8. Outro (~0.4 min)

**S8.1: Before, after, throughout**
- The toolkit: `requires`, what holds before; `ensures`, what holds after; invariants, what holds throughout a loop; variants, what shrinks; `proof_assert!`, stepping stones in between.
- The prover never ran `loop_add`. It still knows that, for every n, it returns n.

*Voiceover (recorded, F26, 22.6 s; cue s1 16.64):*
> So that's the toolkit. Requires, for what holds before. Ensures, for what holds after. Invariants, for what holds throughout a loop. Variants, for what shrinks. And proof assert, for stepping stones in between. {s1} The prover never ran loop add. It still knows that, for every n, it returns n.

*Animation, slide S8-1 · Before, after, throughout*
- The audio-guide keypad and the five plaques of S0-2 return along the bottom (callback), stop 0 gone. Each stop relights as it is named, its plaque now carrying one small picture from its section: stop 1 `requires` with the handling tag on "Requires," (1.92 s); stop 2 `ensures` with the `result` plinth on "Ensures," (4.72 s); stop 3 `invariant` with the three corridors on "Invariants," (7.60 s); stop 4 `variant` with the sand-glass on "Variants," (10.88 s); stop 5 `proof_assert!` with the goal pin on "proof" (13.36 s).
- s1 (16.64 s): above the plaques, `loop_add` with its invariant returns behind S0-1's vitrine, still plaqued *not in operation* (callback). On "never" (17.28 s) the plaque glows; nothing in the case moves.
- On "knows" (19.52 s) the invariant line glows lilac and the condition report beside the case shows `result == n` with its green ✓. On "every" (20.32 s) S0-1's `n = 3` chip widens into *for every n*.
- On "returns" (21.56 s) the title **Before, After, Throughout** sets under the vitrine. No series line, no end card.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`creusot` at commit 4e12205, read, never run) and the source pages; only what bears on the screen.
1. **Normal build** (`dummy.rs`): `requires` and `ensures` erase themselves (and strip loop `invariant` and `variant` attributes inside their function); `proof_assert!` becomes `{}`; a `#[logic]` item disappears entirely. S1-1, S5-1, S7-1.
2. **Missing prelude** (`contracts_items/intrinsics.rs`): a fatal error, `The \`creusot_std\` crate is not loaded. You will not be able to verify any code using Creusot until you do so.`, with the note `Don't forget to actually use creusot_std: \`use creusot_std::prelude::*;\``. On screen as printed, prefixed `error:` and `= note:` as rustc prints them. S1-2.
3. **Slice indexing** has its own contract in `creusot_std` (`creusot-std/src/std/slice.rs`): `requires(ix.in_bounds(self@))`. S2-1 shows it on the handling tag.
4. **The source's page title "requires and ensure"** is missing an s; the video says requires and ensures, and shows no page title.
5. **What survives a loop.** The source says "any variable not referenced in the loop is unchanged at the end"; the video says variables the loop never changes keep their values, and shows the `unused_in_loop` test (`x` stays 10 under `#[invariant(true)]`). S3-1, S3-4.
6. **The three checks** are the source's pseudo-code exactly (`assume! { … }`, `assert! { … }`, `let result = { CODE_AFTER_LOOP };`). S3-3.
7. **The `for` desugaring** (`desugar_for` in `invariant.rs`) adds two invariants ahead of the user's, which the printed desugaring omits: `produces(iter_old, produced, iter)` and `inv(produced)` (in the code, `IteratorSpec::produces(iter_old.inner(), produced.inner(), iter)` and `inv(*produced)`). The printed version names the iterator `it`; the code calls it `iter`. S4-1 shows the printed version shortened (its first line, `let mut it = ::std::iter::IntoIterator::into_iter(ITER);`, is cut) and the two free invariants in the simplified form the old outline used.
8. **`count_zeros`** is a sketch written for the video; its invariant `count@ <= produced.len()` is the one `count_degree` uses in `tests/should_succeed/vector/06_knights_tour.rs`. S4-2.
9. **Stable Rust:** the source gives `error[E0658]: attributes on expressions are experimental` and says `requires`/`ensures` strip `#[invariant(...)]`; the code (`delete_invariants_attrs`) strips loop `#[variant]`s too, which the voice says (F18). S5-1.
10. **Variants (the source page is a TODO):** partial correctness by default; termination is checked for logic functions, ghost code and `#[check(terminates)]` functions (`validate/terminates.rs`); `WellFounded` (`logic/well_founded.rs`): machine integers by `>` and bounded below, `Int` by `self >= 0 && self > other`, tuples lexicographically (up to eight), `&T`, `Box<T>` and `()` like what they hold. S6-1 to S6-4.
11. **The ignored-variant warning** prints `variant will be ignored`, with the note `This function is not a logical function, and is not marked with \`#[terminates]\`.` The note still names `#[terminates]`; the attribute is `#[check(terminates)]`. The screen shows the note as printed and the slot as `#[check(terminates)]`. S6-4.
12. **`recursive_add`** is the example in the `variant` macro docs (`creusot-std/src/lib.rs`), shown as written there. S6-5.
13. **`#[trusted]` on `proof_assert!`** turns it into an assumption with no proof obligation (`creusot_std` macro docs). S7-2.
14. **Illustrations, not from the source,** labelled where they could be mistaken for data: the `n = 3` tally (S0-1, S3-1, S3-5, S8-1); the goal lines of every condition report (Creusot's goal names are not shown); the five-cell strip `7, -2, 41, 0, 5` (S2-1, S2-2, S2-3); the body's shadow behind the door (S2-4); the damage diagram (S2-5); the `t`/`u` strips and the ten-line function strip (S7-2); the six-cell strip (S4-2); the other postconditions on the exit sign (S6-1); the `3 1 4 1` shelf (S6-2); the three grains (S6-3); the tuples `(2, 5)`, `(1, 9)`, `(1, 4)` (S6-4). Code written for the video: `twice`/`double` (S1-1), `only_for_proofs` (S1-2), the caller line (S2-4), `count_zeros` (S4-2), the contract-less loop function (S5-1), `nonsense` (S6-1), the ordinary function with a variant (S6-4).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `tools/gen-narr.mjs` (`SPOKEN`) and `narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Creusot | "Creu-zoh" | F05, F08, F11, F12, F16–F19, F22, F25 |
| `cargo creusot`, `#[cfg(creusot)]`, `creusot_std` | "cargo creu-zoh", "C-F-G creu-zoh", "creu-zoh S-T-D" | F03, F04 |
| `i32`s | "i-thirty-twos" | F06, F07 |
| `fst`, `snd` | "F-S-T", "S-N-D" | F10 |
| `apair` | "A-pair" | F10 |
| `WellFounded` | "Well Founded" | F22 |
| `proof_assert!` | "proof assert" | F02, F03, F24–F26 |
| `loop_add` | "loop add" | F11, F26 |
| `v@.len() >= 1` | "v at dot len, at least one" | F05 |
| `v@[0] == result` | "v at index zero equals result" | F07 |
| `@` | "the at sign" | F06 |
| `produced.len()` | "produced dot len" | F16 |
| `#[check(terminates)]` | "check terminates" | F19, F21 |
| `#[ensures(true)]` | "ensures true" | F18 |
| `u[count]` | "u at count" | F25 |
| `Int` | "Int" | F22, F23 |

## Appendix C: Build plan

A Remotion project in `products/before-after-throughout/video/`, from the Remotion kit at `products/verified-rust/kit/remotion`, with the recorded audio instead of new TTS:
1. **Copy the kit.** `package.json`, `package-lock.json`, `src/kit.tsx` (palette `C`, role map `M`, `In`, `Card`, `Chip`, `Arrow`, `Ring`, `secF` time keys), `src/lib.tsx` (`Code` with gutter bars and highlights, `Tag`, `Box`, `Bul`), `src/fx.tsx` (`Fx` for heavy effects, `Illus` for *illustration* labels), `src/chrome.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts` as the frame, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). `new-video.mjs` assumes the Verified Rust `partN` layout; run its steps by hand (or a copy pointed at this folder) rather than as is. Do not copy `verus.tsx` or the kit's scenes. **Recolour to this palette:** Rust code blue #6aa9ff, specifications lilac #b39dff, logic and ghost teal #5ec4b6, provers slate #9aa3b5, proved green #5fd99a, failed red #ff6b6b, trusted orange #e08a5b, gold #ffbf5e, ground #16181d, text #ebe7e0. Write a `museum.tsx` for the recurring elements: the condition report (goal lines with empty / "?" / ✓ / ✗ boxes, a damage-diagram slot), the prover box, the wall label, and the countdown ring if the kit's `Ring` does not already match.
2. **Audio.** Copy `deck/audio/F01.mp3 … F26.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 26 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F26`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s between one voice's end and the next one's start (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'12.64s'`, the word's start as written in this outline); a helper `at('vanish', 12.64)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F09, F15 and F23 each have one 4.0 s gap (at 6.35, 6.69 and 11.55 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up (S6-5's lift panel sits below the ring's corner).
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`, via the kit's `Fx`): `pixel-dissolve` (S1-1), `hue` (S2-2), `grayscale` (S3-1), `saturation` (S3-2), `radial-wipe` (S3-3), `light-trail` (S7-2). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `pixel-dissolve` on the dissolving lines only (three short windows, one per line group), never the whole panel; `hue` on the cell strip only, its angle ramped across the strip with a left-to-right mask so the change travels with the lamp; `grayscale` and `saturation` on the state card only (`saturation` masked to the left of the restorer's line); `radial-wipe` on the rotunda layer only, centred on the rotunda; `light-trail` on the lamp layer only, so the trail does not smear the code strip. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no ✓ as a slide's idea); then render to `out/before-after-throughout.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 12:47.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build deviations (Remotion storyboard, 2026-12-10).** Built on the shared Creusot kit (`kit.tsx`, `creusot.tsx`, `fx.tsx`); the museum pieces live in `video/src/motifs.tsx` (condition report, prover box, wall label, vitrine, plaques, keypad), not `museum.tsx`. Where the build differs from the slide notes above:
- F01: the "?" over `total` and `n` is drawn as gold underlines on both names, joined by a dotted line to a "?" beside the glass, captioned *how does total relate to n?*.
- F03: each dissolving line group is its own `pixel-dissolve` layer (48×3 blocks, feather 0.1) over a 40–45-frame window; the full panel never dissolves.
- F04: the turnstile arm drops (rotates down 80°) to open, rather than swinging.
- F06: `hue` is applied per cell, staggered seven frames a cell from the lamp's start, instead of one layer with a moving mask; each cell then holds its native teal.
- F09: the push-in is 7%.
- F12: `saturation` is two clipped copies of the state card split at the restorer's line (left side ramps 0.3→1, right side 0), instead of a mask.
- F13: a gold `passes: ?` badge sits under the three corridors.
- F16: the long `produced = snapshot! { … }` line is wrapped over two lines; the two free invariants appear as teal lines in the listing (24 px, titled *shortened*); the `produced` label moves under the rail once the drawer goes to the right column, and the *snapshot* chip sits under the frame.
- F17: the gauges start from an illustrative count 1 / produced 2 before they climb.
- F18: the contract-less example is `fn spin(mut k: u32)` with `#[invariant(k <= 10)]`.
- F20: a self-loop glyph on `f` shows before `sum` appears.
- F22: the example under the warning is `fn count_down(n: u32)`.
- F24: a run-time pointer and an `assert!` chip are added beside `proof_assert!` for the normal-build contrast.
- F25: the `#[trusted]` tag is placed above `proof_assert!(…);`; `light-trail` (direction 90, distance 170, intensity 2.6, decay 0.9, 32 samples, lilac) is on the lamp layer only and only while the lamp moves.

## Appendix D: Decisions

- **Title.** *Before, After, Throughout*, the old deck's title, kept; "(working title)" dropped. The recorded voice opens F02 with it and closes F26 on it. The on-screen subtitle is *Contracts, loop invariants and variants in Creusot*, as in the old deck.
- **Recorded lines that break a rule:** none. Lines checked and left as recorded:
  - F17 "the same invariant used by a knights tour example in Creu-zoh's own tests" and F25 "This loop, from Creu-zoh's tests": they name Creusot's test suite, not a document, a video or a section; true at commit 4e12205.
  - F02 "But first, one ground rule", F11 "Back to loop add", F19 "So far, every proof has had a hidden if", F24 "Last, proof assert": they refer only to this video.
  - F06's frame title was "The view, again" (it was never spoken); the screen shows **The view** so nothing implies an earlier video.
- **On screen versus the old reveal.js deck:**
  - Colours: the old deck gave each piece its own colour (requires gold, ensures green, invariant blue, variant pink, `proof_assert!` teal). The remake uses roles instead (specifications lilac, logic and ghost teal, Rust blue), so green means only "proved" and gold only "look here"; the five pieces are told apart by their audio-guide stop (S0-2, S8-1).
  - The old title road map (five numbered circles joined by arrows, F02) becomes the audio-guide keypad and plaques; the old four pills (F01) become blank wall cards on pins.
  - The old "goal ticket" cards become lines on the condition report; the old sealed box with a slate shutter (F08) becomes a closed gallery door with only the wall label on view.
  - The old green answer cards on the three pauses become a damage diagram (F09), ticks against a shaded zone (F15) and a lift indicator (F23).
  - The old staircase of bars for `sum` (F20) becomes a de-installation and its inventory count (staircases are an earlier video's signature); the old swapping bars for `variant_int` (F21) become a sand-glass with a record photograph for the snapshot.
  - The old grid of `WellFounded` cards (F22) is kept as a grid, with tuples drawn as accession numbers and references as tied labels.
  - The old debugging strip (F25) keeps its ✓ ✓ ✗ but the marker becomes a UV lamp with a light trail.
  - **`filter_positive` (F25).** The old deck elided the lemma calls with a comment line and showed `proof_assert! { count@ < u@.len() };`. The remake shows the second `proof_assert!` whole, with its lemma call inside the block, because the voice's "with a little help" is that call; the first `proof_assert!` (another lemma and its fact) stays cut, shown as `// …`. This was read from the local checkout (commit 18f2d371e), not 4e12205: **confirm the block against 4e12205 before building**, and if it differs, fall back to the old deck's elided form.
  - **The prelude note (F04).** The old deck printed the note as `Don't forget to actually use creusot_std`; the code's note continues `: \`use creusot_std::prelude::*;\``, which is what the voice ("tells you to add exactly this line") describes. The full note is shown; confirm against 4e12205.
- **The old outline's open decisions, settled:**
  - Title: *Before, After, Throughout* (not *Promises and Progress* or *What the Prover Knows*): it is recorded.
  - The `for` lowering: both, as recorded in F16: the printed desugaring (shortened, labelled) on s1, and the two free invariants on s2.
  - Pause 3: `recursive_add` with an `Int` variant, as recorded in F23.
- **Heavy effects.** The six were allotted to this video. `grayscale` and `saturation` are on adjacent slides on purpose, as a before/after pair with different meanings: what the prover forgets after a loop (S3-1) and what the invariant gives back (S3-2). `pixel-dissolve` is used once, for erasure in a normal build; S7-1's `proof_assert!` turning into `{}` is plain motion, named as a callback.

## Appendix E: Coverage

| Frame | Slide | Old outline beat | Source pages (PDF) |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open | p. 33 |
| F02 | S0.2 | 1 Cold open (title, road map) | — |
| F03 | S1.1 | 2 Ground rules | p. 30 |
| F04 | S1.2 | 2 Ground rules | p. 30 |
| F05 | S2.1 | 3 Before and after | p. 31 |
| F06 | S2.2 | 3 Before and after | pp. 31–32 |
| F07 | S2.3 | 3 Before and after | pp. 31–32 |
| F08 | S2.4 | 3 Before and after | p. 31 |
| F09 | S2.5 | 3 Before and after (pause beat 1) | p. 31 |
| F10 | S2.6 | 3 Before and after | p. 32 |
| F11 | S3.1 | 4 Throughout | p. 33 |
| F12 | S3.2 | 4 Throughout | pp. 33–34 |
| F13 | S3.3 | 4 Throughout | pp. 34–35 |
| F14 | S3.4 | 4 Throughout | pp. 33, 35 |
| F15 | S3.5 | 4 Throughout (pause beat 2) | pp. 33–35 |
| F16 | S4.1 | 5 `for` loops and `produced` | p. 35 |
| F17 | S4.2 | 5 `for` loops and `produced` | p. 35 (and the knights-tour test) |
| F18 | S5.1 | 6 Building with stable Rust | p. 36 |
| F19 | S6.1 | 7 Shrinking: variants | p. 37 (and `terminates.rs`) |
| F20 | S6.2 | 7 Shrinking: variants | p. 37 (and the `sum` test) |
| F21 | S6.3 | 7 Shrinking: variants | p. 37 (and `termination/loops.rs`) |
| F22 | S6.4 | 7 Shrinking: variants | p. 37 (and `well_founded.rs`, `terminates.rs`) |
| F23 | S6.5 | 7 Shrinking: variants (pause beat 3) | p. 37 (and the `variant` macro docs) |
| F24 | S7.1 | 8 Stepping stones: `proof_assert!` | p. 38 |
| F25 | S7.2 | 8 Stepping stones: `proof_assert!` | p. 38 (and `filter_positive`, the `trusted` docs) |
| F26 | S8.1 | 9 Outro | — |

Pages within a beat are approximate (the old outline tagged the whole video pp. 30–38). Not used, as in the old outline: the pointers to the Pearlite and view chapters, the type-invariant and resource-invariant chapters (named only), and the source's `it` naming in the full desugaring.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (condition report, prover box, wall label, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | an exhibit behind a vitrine plaqued *not in operation*; the tally that stops; four blank wall cards on pins | — |
| S0-2 | a museum audio-guide keypad and five numbered plaques; stop 0, the ground rule | — |
| S1-1 | specifications breaking into pixels in `cargo build`; goal lines torn off for `cargo creusot` | `pixel-dissolve` |
| S1-2 | the building's two doors: a staff-only plate for `cfg(creusot)`, a turnstile pass for the prelude | — |
| S2-1 | a handling tag tied to `v[0]`; an empty slice | — |
| S2-2 | the slice under the `@` lamp, its cells turning from blue to teal; the program/logic line | `hue` |
| S2-3 | the `result` plinth the returned value is set on | — |
| S2-4 | a closed gallery: the body behind a frosted door, only the wall label on view | — |
| S2-5 | a condition report's damage diagram, the red arrow at `v[0]` (pause ring; callback S2-4) | — |
| S2-6 | the plinth re-engraved `resultat` (callback S2-3); a diptych opened into `fst` and `snd` | — |
| S3-1 | the state card drained to grey; only `n` and `total >= n` regain colour | `grayscale` |
| S3-2 | a before/after restoration: the restorer's line bringing `total <= n` back (callback S3-1) | `saturation` |
| S3-3 | the loop as a rotunda, wiped round its circle into three straight corridors | `radial-wipe` |
| S3-4 | a tamper seal on `x` the loop never breaks; three *invariant* signposts | — |
| S3-5 | condition tests as ticks against a shaded `<` / `<=` zone (pause ring) | — |
| S4-1 | a storage drawer handing items to a display rail; a record-photograph frame for the snapshot | — |
| S4-2 | three nested gauges (`count`, `produced`, length) under a `usize::MAX` ceiling | — |
| S5-1 | the contract's de-installation hook lifting loop tags in a normal build | — |
| S6-1 | a tour route circling forever, never reaching the postcondition's exit; three checked places | — |
| S6-2 | a de-installation: objects taken off the shelf one per call, the inventory counting down | — |
| S6-3 | a sand-glass, `x` draining into `result`; a record photograph of the start (callback S4-1) | — |
| S6-4 | four `WellFounded` cards, three with floors; tuples as accession numbers; labels tied to objects; the warning | — |
| S6-5 | the lift's floor indicator going below 0 and never reaching it (pause ring) | — |
| S7-1 | a goal pin pushed into the body; the run-time arrow passing `proof_assert!` (callback S1-1) | — |
| S7-2 | a lemma as the little help; a UV lamp moved along a function, its trail ✓ ✓ ✗; a `#[trusted]` tag | `light-trail` |
| S8-1 | the audio-guide plaques with one picture each; the vitrine, still not in operation (callbacks S0-1, S0-2) | — |
