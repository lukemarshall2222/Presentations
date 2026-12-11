# Step Until Stuck *(working title)*
### Proving things about Aeneas-generated Lean: the standard proof shape, `step*?` and refolding, monadic code, the recursion pitfall, loops, splitting big functions, reusing specs, layered specs, and what to do when you're stuck

*An outline for a presentation of "Proof Strategies for Aeneas + Lean" (`documentation/proof-strategies.md`) from the Aeneas repository, commit 7d2dc39 (2026-12-04). The combined documentation is `material/aeneas-documentation.md`, lines 690–1149; bracketed headings like [Loop Reasoning] name that page's sections, for the builder only. The tactic names, lemmas and test files were checked against the Aeneas source at the same commit (fetched read-only to the scratchpad, `aeneas-src/repo`). Running examples come from the tutorial in the test suite: `tests/src/tutorial/src/lib.rs`, its generated `tests/lean/Tutorial/Tutorial.lean`, and its proofs `tests/lean/Tutorial/Solutions.lean`.*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the documentation", "the guide", "this page", "the tactics reference", "skill file" or any section name, and never refers to another video. A 40-second recap at the start makes it watchable cold: what Aeneas produces, `Result`, and the `⦃ ⦄` spec. Crediting Aeneas's authors (Son Ho, Jonathan Protzenko) and naming SymCrypt as a real project is fine.
- **Reviewed, not run.** Nothing in Aeneas, Charon or Lean was built or executed. The claims below were cross-read against the source at the same commit. The few things a script can check (the Result monad laws, truncated subtraction, the running examples' values, the loop obligations, the list facts) are modelled in `check/check.py`: 16 checks, all passing.
- **It shows today's Aeneas.** Where the material has drifted from the code, the screen shows the code. The video never draws attention to the change except in one dim line where a viewer would otherwise be misled. See Appendix A.
- **It is written for people.** The material is partly addressed to AI agents (for example "use `lean_goal` via lean-lsp-mcp to inspect the proof state"). The video turns each such line into what a person does: look at the goal in the editor's goal view.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S2.3, S4.2 and S8.2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice** (`REMOTION_GUIDE.md` §11):
  - Each animation shows what the narration is on: which bind `step` removes, which line can fail, which goal is left, what shrinks. None is decoration. At most one moving idea per slide, moving only while the narration is on it.
  - **Every value on screen is checked:** the modelled runs come from `check/check.py`, and all code is the tutorial's or the material's. Invented pictures (the spilling goal cards in S0-1, the stand-in goals in S9) are tagged *for example*.
  - **Countdowns:** during each 4-second countdown only the question and the ring show, and nothing moves. The answer's animation starts after the ring.
  - **Recurring elements:**
    - **the goal view**: a dark panel, hypotheses in a muted tone above a thin rule, the goal in bright text below. Closed goals leave with a check. It has the same look as in the sibling tactics video, and is the main working surface;
    - **the spec lookup table**: a small two-column table, function ↦ spec, that `@[step]` adds rows to (introduced S1-2). `step` reads it in S2-2 and S4-2; those are the callbacks.
  - **Heavy effects, each used once and for one meaning** (this video's allotment, disjoint from the sibling video's):
    - `thermalVision`, where the leftover work is in a pasted `step*?` script (S3-2);
    - `skew`, a proof that only *looks* finished, tilting off true (S4-1);
    - `colorCorrection`, two sides of the fold theorem normalised until they match (S6-2);
    - `whiteBalance`, the four specs from cool maths to warm code, each neighbour a small step (S7-2);
    - `vibrance`, the goal's shape bringing its row of the table to full colour (S9-2).
  - **First choices that collided with earlier videos and were replaced:**
    - a wall of goal bricks (now cards spilling past the panel);
    - a toggle switch for `b` (now a level indicator);
    - fuses that blow (now a spillway);
    - a receipt printer for `step*?` (now connectors from each line to its goal change);
    - an hourglass or telescope for refolding (now a line counter);
    - a lasso or hoop round the helper (now a brace);
    - a number line or an elevator for truncated subtraction (now an `#eval` pair);
    - a toggle or dimmer for attributes (now indicator dots);
    - a checklist for the loop recipe (now arrows onto the real proof);
    - silhouettes for goal shapes (now head symbols).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 18 min: 11 sections (S0–S10), 31 beats. At the real eleven_v4 rate (about 13.5 characters a second) that is about 14,500 characters of narration. |
| **Assumed audience** | Someone who knows a little Lean and has seen Aeneas turn Rust into Lean, and has perhaps proved one small spec. They know `unfold` and `simp`. They have not yet had a proof go wrong on them. |
| **Thesis** | Proofs about Aeneas code follow one rhythm: unfold the function, then `step` through it one call at a time, using each callee's spec. Every strategy is a way of keeping that rhythm going. Let `step*?` write the long proof, then fold it back up. Split on a `match` before stepping, or `step` will cite the theorem you're proving. Give every loop its own theorem, with an invariant and something that shrinks. Cut a big function into named pieces. Search before writing a spec. Put a middle spec between the code and the maths. When you're stuck, read the goal: its shape tells you the next tactic. |
| **One-line answer** | Unfold, split if it branches, step until stuck, then let the goal's shape pick the next move. |

**Terminology (say each once, where it first appears):**
- **Spec** (specification theorem); **postcondition**, **precondition**.
- **`⦃ r => … ⦄`**, said as "the result satisfies …". The weakest-precondition notation: the function succeeds, and its result satisfies the condition.
- **`@[step]`**, the attribute that lets `step` find a spec automatically.
- **`step`, `step*`, `step*?`**: one call, all calls, all calls with the script printed.
- **Monadic bind** (`let x ← e`) vs **pure let** (`let x := e`).
- **Backward function** ("back"): the function that puts an updated value back.
- **Loop invariant; termination measure.**
- **Fold theorem; helper definition.**
- **Auxiliary spec**, said as "a middle spec".
- **Truncated subtraction.**
- **`agrind`**, Aeneas's tuned version of Lean's `grind`.

### Notation on screen
- **Lean** in mono with the series colours: generated code in one tone, the spec's postcondition in another, tactics in a third. `⦃ ⦄` is shown in full; JetBrains Mono has ⦃⦄, which needs a check at build time (Appendix C).
- **Rust** in mono, rust orange.
- **The goal view** as a panel: hypotheses above a rule, the goal below it, as Lean's editor shows it. It is the video's main working surface.
- **Never more than about 4 lines of text** besides a code panel or the goal view.
- Mono rules: ⇒ for steps, never ⟹; write 1/2, never ½; no ⟨⟩ except where Lean syntax needs it (`step as ⟨ … ⟩`), checked against the font.

### Running examples (all from the Aeneas tutorial at this commit)
- **`choose`**, the backward-function example.
  - Rust:
    ```rust
    pub fn choose<'a, T>(b: bool, x: &'a mut T, y: &'a mut T) -> &'a mut T {
        if b { x } else { y }
    }
    ```
  - Generated Lean:
    ```lean
    def choose {T : Type _} (b : Bool) (x : T) (y : T) : Result (T × (T → (T × T))) := do
      if b
      then let back := fun x1 => (x1, y)
           ok (x, back)
      else let back := fun y1 => (x, y1)
           ok (y, back)
    ```
  - Its spec (the material's own; the tutorial has none):
    ```lean
    @[step]
    theorem choose_spec {T : Type} (b : Bool) (x y : T) :
      choose b x y ⦃ z back =>
        (b → z = x ∧ ∀ z', back z' = (z', y)) ∧
        (¬b → z = y ∧ ∀ z', back z' = (x, z')) ⦄ := by ...
    ```
- **`list_nth_mut1`**, a mutable borrow into the `i`-th element of a linked list.
  - Rust:
    ```rust
    pub fn list_nth_mut1<'a, T>(mut l: &'a mut CList<T>, mut i: u32) -> &'a mut T {
        while let CList::CCons(x, tl) = l {
            if i == 0 { return x; }
            i -= 1;
            l = tl;
        }
        panic!()
    }
    ```
  - Generated Lean: the loop becomes `list_nth_mut1_loop`, recursive. It matches on the list, returns `(x, fun t => CList.CCons t tl)` at index 0, else calls itself on `tl` and `i - 1` and wraps the returned `back`. A `CNil` is `fail panic`.
  - Spec, proved two ways in `Solutions.lean`:
    - a verbose version, 35 tactic lines of `split`, `simp`, `step as ⟨ … ⟩`, `have` and `simp only` (counted in `Solutions.lean`, comment-only lines excluded);
    - the short version:
      ```lean
      theorem list_nth_mut1_spec'' {T: Type} [Inhabited T] (l : CList T) (i : U32)
        (h : i.val < l.toList.length) :
        list_nth_mut1 l i ⦃ x back =>
          x = l.toList[i.val] ∧
          ∀ x', (back x').toList = l.toList.set i.val x' ⦄ := by
        unfold list_nth_mut1 list_nth_mut1_loop
        step*
        simp
        simp_lists [*]
      ```
  - Modelled values (`check/check.py`), tagged *for example*: on `['a','b','c','d']` with `i = 2`, `x = 'c'` and `back 'z' = ['a','b','z','d']`. At `i = 4` it fails.
- **`zero`**, the loop example (the tutorial's bignum zeroing).
  - Rust:
    ```rust
    pub fn zero(x : &mut Bignum) {
        let mut i = 0;
        while i < x.len() {
            x[i] = 0;
            i += 1;
        }
    }
    ```
  - Generated loop function:
    ```lean
    def zero_loop (x : alloc.vec.Vec Std.U32) (i : Std.Usize) : Result (alloc.vec.Vec Std.U32) := do
      let i1 := alloc.vec.Vec.len x
      if i < i1
      then
        let (_, index_mut_back) ← alloc.vec.Vec.index_mut (core.slice.index.SliceIndexUsizeSlice Std.U32) x i
        let i2 ← i + 1#usize
        let x1 := index_mut_back 0#u32
        zero_loop x1 i2
      else ok x
    partial_fixpoint
    ```
  - Its theorem (`Solutions.lean`): precondition `i.val ≤ x.length`; postcondition: same length, cells before `i` unchanged, cells from `i` on are `0#u32`. The proof `split`s, then `step as ⟨ _, index_back ⟩`, `step as ⟨ i1 ⟩`, `step as ⟨ x1, _, hSame, hZero ⟩` (the last one is the recursive call, using the theorem itself), finishes with `simp_lists` and `scalar_tac`, and ends:
    ```lean
    termination_by x.length - i.val
    decreasing_by scalar_decr_tac
    ```
  - Modelled values: from `i = 1` on `[5, 7, 9, 11]` the measure runs 3, 2, 1, 0, and the result is `[5, 0, 0, 0]` (*for example*).
- **The monadic sketch** (the material's own): `let z ← x + y; let w ← z * 2#u32; ok w`. Modelled: `3, 4` gives `ok 14`. It fails at `x = U32.max, y = 1` (the add) and at `x = 2^31, y = 0` (the multiply).
- **The fold example** (the material's own, from SymCrypt's `Ntt.lean`): the five-bind Montgomery-reduction sequence `reduce_add_mont_reduce`. It is shown as code, with no numbers: the constants live in SymCrypt and were not checked (Appendix A.5).
- **The layered-spec chain** (from SymCrypt's `CompressEncode.lean`): `Nist spec ⟷₁ Lean spec ⟷₂ Auxiliary spec ⟷₃ Aeneas translation`.

### Pause beats (4 s countdown ring each)
1. **S2.3, Which line can fail?** In `let i1 := Vec.len x`, `let i2 ← i + 1#usize` and `let x1 := index_mut_back 0#u32`, which line can fail, and so needs a step? *(Only `i + 1#usize`: it has the arrow. `len` and applying `back` are pure lets.)*
2. **S4.2, Why the error?** `unfold f; step` "finishes", then Lean reports a termination error. What did `step` use? *(The theorem being proved. `f` starts with an `if`, so the goal still looks like `f …`, and `step` found your own spec and applied it to itself.)*
3. **S8.2, The trap in `n - 1`.** A spec says `r = n - 1` for a `Nat` `n`. What does it claim when `n = 0`? *(That `r = 0`. Nat subtraction stops at zero, so `0 - 1 = 0`, which is probably not what was meant.)*

---

## S0. Cold open (~1.2 min)

**S0.1: A proof that writes itself, then doesn't**
- A spec is stated, `step*` runs, the goal list empties. Then the next one: the same three words, and a wall of leftover goals. Most of proving things about generated code is knowing what to do with that wall.
- This is about strategy: a rhythm that works for most functions, and a short list of moves for when it doesn't.
- *On screen:* two goal views side by side, *for example*: one reads "no goals", the other holds five goals.

*Animation, slide S0-1*
- Two goal views side by side, each holding the same statement, *for example*. On "`step*` runs", `step*` types into the left one's proof line; its goals leave one by one with a check until it reads "no goals".
- On "the next one", the same three words type into the right panel. Goal cards keep arriving under the rule until they spill past the panel's bottom edge: five cards, the last two cut off by the edge.
- End state: one clean panel and one overflowing panel, held while the narrator says "knowing what to do with that wall".

**S0.2: Title and road map**
- Title "Step Until Stuck"; subtitle "Proof strategies for Aeneas-generated Lean".
- Road map, four stops: **the rhythm** (unfold, step), **the traps** (recursion, subtraction), **the big cases** (loops, big functions, layered specs), and **when stuck** (read the goal).
- *On screen:* the title card, then the four stops.

*Animation, slide S0-2*
- The title sets above an empty goal view. On "Road map", the goal view's horizontal rule extends across the frame and becomes the road map's line.
- Four ticks drop onto the rule on their words: **the rhythm**, **the traps**, **the big cases**, **when stuck**. Each label sits where a hypothesis would sit above the rule.
- End state: the rule with four labelled ticks. It shrinks back to the goal view's width, which then stays as the video's working surface.

## S1. What you are proving about (~1.5 min) *[recap; The Standard Proof Structure]*

**S1.1: Forty seconds of Aeneas**
- Aeneas turns safe Rust into pure Lean. Every function returns `Result`: `ok v` if it succeeds, `fail` if it would panic or overflow. A function that hands back a mutable borrow returns a value and a backward function that puts the updated value back.
- *On screen:* `choose` in Rust and its generated Lean, side by side; `back` underlined.

*Animation, slide S1-1*
- `choose` in Rust (left) and its generated Lean (right). On "turns safe Rust into pure Lean", the return type `&'a mut T` fades into `Result (T × (T → (T × T)))`.
- On "`ok v`", the word `ok` lights in both branches; on "`fail`", a dim note shows that this function has no failing path.
- On "a backward function that puts the updated value back", `back` is underlined. A return path then draws from it across to the Rust parameters: from `fun x1 => (x1, y)` to `x`, and from `fun y1 => (x, y1)` to `y`.
- End state: the two panels joined by the two return paths.

**S1.2: The standard shape**
- A spec says what a function returns: `my_function x ⦃ result => postcondition result ⦄`. Read it as "it succeeds, and its result satisfies this". Tag it `@[step]`, and later proofs can use it automatically.
- The proof almost always starts the same way: `unfold my_function`, then `step`. Each `step` takes the next call in the body and applies that callee's spec. Whatever is left you finish by hand.
- *On screen:* the material's template, line by line:
  ```lean
  @[step]
  theorem my_function_spec (x : U32) (h : precondition) :
    my_function x ⦃ result => postcondition result ⦄ := by
    unfold my_function
    step           -- applies specs of called functions
    -- finish remaining goals
  ```

*Animation, slide S1-2*
- The template types line by line in step with the narration. On "it succeeds, and its result satisfies this", the `⦃ result => postcondition result ⦄` braces close round `result` and the condition, with "succeeds" written under the braces.
- On "Tag it `@[step]`", the spec lookup table appears in the corner: two columns headed *function* and *spec*. A row writes itself: `my_function ↦ my_function_spec`. This is the table's first appearance.
- On "`unfold my_function`, then `step`", the last two lines highlight in turn. The comment "applies specs of called functions" gets a thin pointer to the lookup table.
- End state: the template and a table with one row.

**S1.3: When the result comes with a way back**
- If the function returns a borrow, the spec names both parts: `⦃ z back => … ⦄`. For `choose`: if `b`, the result is `x`, and putting back `z'` gives `(z', y)`; otherwise the result is `y`, and putting back `z'` gives `(x, z')`.
- *On screen:* `choose_spec`, with the two halves (`b →` and `¬b →`) in two colours.

*Animation, slide S1-3*
- `choose_spec` sets, with the `b →` half in one colour and the `¬b →` half in another. On "the spec names both parts", `z` and `back` in `⦃ z back =>` underline separately.
- A small chip reading `b = true` sits on the left edge. On "if `b`", the `b →` half lights; on "otherwise", the chip slides down to `b = false` and the light moves to the `¬b →` half, like a level indicator.
- End state: both halves visible, the second lit, the chip at `false`.

## S2. One step at a time (~2.2 min) *[Dealing with Monadic Code]*

**S2.1: The arrow is where things can fail**
- Generated bodies use `do` notation. `let z ← x + y` is a bind: the addition can overflow, so it might fail. `let x := e` is a plain let: it can't fail. `ok v` succeeds; `fail` fails; `massert c` fails if `c` is false.
- *On screen:* the material's sketch, with each line labelled:
  ```lean
  def my_function (x : U32) (y : U32) : Result U32 := do
    let z ← x + y          -- may fail on overflow
    let w ← z * 2#u32      -- may fail
    ok w
  ```
  The modelled values follow beside it: `3, 4 ⇒ ok 14`; `U32.max, 1 ⇒ fail` at the add; `2^31, 0 ⇒ fail` at the multiply.

*Animation, slide S2-1*
- The material's sketch, drawn as a channel: the `do` block's three lines stacked, each `←` line with a side outlet on the right labelled `fail`.
- On "`3, 4`", the values flow down the lines: `z = 7`, `w = 14`, and `ok 14` arrives at the bottom.
- On "`U32.max, 1`", the flow overflows at the add and spills out of the first outlet into `fail`. On "`2^31, 0`", it passes the add (`z = 2^31`) and spills at the multiply.
- The pure lines (`let x := …`, from the key-patterns list) are drawn with no outlet. End state: the channel with two marked spill points.

**S2.2: What `step` peels**
- `step` removes one arrow at a time. It looks at the first `let x ← f args`, finds the spec of `f`, and replaces the call with what the spec promises: a new name for the result, and the postcondition as a hypothesis. The precondition becomes a side goal.
- For `x + y` the spec is the library's addition spec: it succeeds when the sum fits in 32 bits, and the result's value is the sum.
- *On screen:* the goal view. The first bind disappears; `z` and `z.val = x.val + y.val` appear above the rule; the side goal `x.val + y.val ≤ U32.max` appears below.

*Animation, slide S2-2*
- The goal view holds the sketch's goal, starting `let z ← x + y; …`. On "finds the spec of `f`", the lookup table (callback) lights the row `x + y ↦ U32.add_spec`.
- On "replaces the call", the bind line is struck from the goal. The spec's parts fly from the table row to their places: `z` and `z.val = x.val + y.val` above the rule, and the side goal `x.val + y.val ≤ U32.max` below it.
- End state: the goal view with one new hypothesis, one side goal, and the rest of the body (`let w ← z * 2#u32; ok w`) still waiting.

**S2.3: Pause: which line can fail?**
- In `zero_loop`'s body: `let i1 := Vec.len x`, then `let i2 ← i + 1#usize`, then `let x1 := index_mut_back 0#u32`. Which needs a step?
- *Pause, 4 s.* Answer: only `i + 1#usize`, the line with the arrow. The other two are pure.
- *On screen:* the three lines from the real `zero_loop`, then the arrow line highlighted.

*Animation, slide S2-3*
- The three real lines of `zero_loop`'s body, with `i2`'s line in the middle. On the question, the ring starts. Nothing moves during the countdown, and nothing is highlighted.
- After the ring, the `←` in `let i2 ← i + 1#usize` lights and the line gets a small outlet (the S2-1 channel picture, as a callback). The two `:=` lines get the label *pure*.
- End state: one lit line, two labelled pure.

## S3. Let the machine write it, then fold it (~2.5 min) *[The `step*?` Workflow]*

**S3.1: `step*` and `step*?`**
- `step*` repeats `step` all the way through the body. Where the code branches, it splits the goal and carries on down each branch.
- `step*?` does the same and prints the whole proof it found as a script you can paste in: every step, every split, every leftover goal.
- *On screen:* `list_nth_mut1_spec''`'s statement, then `step*` in its proof.

*Animation, slide S3-1*
- `list_nth_mut1_spec''`'s statement in the goal view. On "repeats `step`", `step*` types and the goal advances call by call.
- On "Where the code branches", the goal card divides in two like a cell dividing, one for `CCons` and one for `CNil`, and each daughter goes on stepping.
- On "prints the whole proof", `step*?` replaces `step*`. A script panel opens beside the goal view, and each new line is tied by a thin connector to the goal change it made.
- End state: the script panel full, every line tied to a change.

**S3.2: Review, automate, refold**
- The workflow:
  1. Run `step*?` and paste the long script.
  2. Read it. It's verbose, but every line is one step or one case.
  3. Find the goals it leaves. Many are the same small fact over and over. Prove that fact once as a lemma and register it for the automation, locally: `attribute [local agrind] my_lemma1 my_lemma2`.
  4. Fold the script back up. With the lemmas registered, `step*` closes more goals by itself, until the proof is `step*` plus a short finish.
- *On screen:* the four steps as a strip; the `attribute [local agrind]` line.

*Animation, slide S3-2*
- The pasted verbose script fills the screen. On "Find the goals it leaves", `thermalVision` washes over it: lines that close their goal show cool blue, and lines that leave a goal behind glow orange to white.
- The hottest lines share one small fact. On "Prove that fact once", a lemma card appears, and `attribute [local agrind] my_lemma1 my_lemma2` types under it.
- On "Fold the script back up", the heat drains as those lines turn cool, and the effect fades off.
- End state: the four-step strip (run, read, automate, refold) along the bottom, under the plain script.

**S3.3: The same proof, twice**
- The tutorial proves `list_nth_mut1` both ways. The verbose version is thirty-five lines of splits, simps, steps and haves. The folded version is four: `unfold`, `step*`, `simp`, `simp_lists [*]`.
- *On screen:* the verbose proof as a long column, beside the four-line one.

*Animation, slide S3-3*
- The real verbose proof of `list_nth_mut1` as a long column on the left, with a counter beside it reading `35 lines`.
- On "The folded version is four", the column collapses in groups toward the right. The run of splits goes first, then the haves and simps. The counter steps down as each group goes, ending at `4`.
- End state: the four lines `unfold`, `step*`, `simp`, `simp_lists [*]`, set under the statement, with the counter at `4`.

## S4. The recursion trap (~1.6 min) *[Recursive Functions and the Termination Pitfall]*

**S4.1: Finished, then rejected**
- A proof of a recursive function: `unfold f`, then `step`. Lean accepts every line, the goals vanish, and then Lean reports a termination error.
- This happens when the function starts with a `match` or an `if`.
- *On screen:* `unfold my_recursive_fn`, `step`, "no goals", then the error banner.

*Animation, slide S4-1*
- The goal view: `unfold my_recursive_fn`, then `step`, and the panel reads "no goals" with a check.
- On "then Lean reports a termination error", the error banner lands on top. The whole proof panel tilts off true under `skew` (the video's only use), about 8 degrees, as if its floor had gone.
- On "starts with a `match` or an `if`", the first line of the function's body, its `match`, gets a thin underline.
- End state: the tilted panel and the error banner.

**S4.2: Pause: what did `step` use?**
- *Pause, 4 s.* Answer: the theorem being proved. Before the branch is split, the goal still looks like a call to `f`, and the one `@[step]` theorem about `f` in sight is the one being written. So `step` applied it to itself, which is circular.

*Animation, slide S4-2*
- The question card and the ring. Nothing moves during the countdown.
- After the ring, the lookup table (callback) opens to the row for `my_recursive_fn`. It holds one entry, `my_recursive_fn_spec`, and the editor cursor blinks *inside* that very theorem.
- An arrow runs from `step` to the row, then back to the theorem around the cursor. Caption: *the spec being written*.
- End state: the row, the cursor and the arrow.

**S4.3: Split first**
- The fix: case-split before stepping, with `split` (or `cases`, or `simp_ifs`). Then each branch shows the body's real calls, and `step` uses their specs.
  ```lean
  unfold my_recursive_fn
  split
  . step    -- first branch
    ...
  . step    -- second branch
    ...
  ```
- *On screen:* the fixed proof.

*Animation, slide S4-3*
- The fixed proof types in. On "`split`", the function's `if` line drops like a blade through the goal card and cleaves it into two cards, the first branch and the second.
- On "each branch shows the body's real calls", a `step` lands in each card, and each card shows the real callee it applies, not the theorem being proved.
- The skewed panel from S4-1 is not shown again. End state: two upright cards, each with one `step`.

## S5. Loops (~2.6 min) *[Loop Reasoning]*

**S5.1: Every loop gets its own theorem**
- Aeneas turns each loop into its own function, `..._loop`. Give each one its own theorem. Its precondition and postcondition are the loop invariant: what's true every time round.
- *On screen:* `zero`'s Rust `while`, and the generated `zero_loop`.

*Animation, slide S5-1*
- `zero`'s Rust `while` on the left, with the loop's back arrow drawn from the bottom of the body to the `while` line.
- On "its own function", the generated `zero_loop` sets on the right. The Rust back arrow lifts off, straightens, and lands as the arrow from the last line `zero_loop x1 i2` to the function's own header.
- On "the loop invariant", the precondition and postcondition boxes above the theorem name light together, with the word *invariant* across both.
- End state: the Rust loop, the Lean function and the straightened arrow.

**S5.2: Shape one: a recursive loop function**
- `zero_loop` calls itself. Its theorem: if `i ≤ x.length`, the result has the same length, the cells before `i` are unchanged, and the cells from `i` on are zero.
- The proof: `unfold`, `split` on the `if`, then step through the body. The last step is the recursive call. Here `step` *should* use the theorem being proved, and that's safe, because something shrinks.
- What shrinks goes at the end: `termination_by x.length - i.val`, and `decreasing_by scalar_decr_tac` proves it really does shrink.
- *On screen:* the real `zero_loop_spec` statement and its last two lines; a modelled run from `i = 1` on `[5, 7, 9, 11]`: the measure goes 3, 2, 1, 0, and the result is `[5, 0, 0, 0]`.

*Animation, slide S5-2*
- The cells `[5, 7, 9, 11]` with `i` at index 1. A bracket covers the unprocessed cells 1 to 3, labelled `x.length - i = 3`.
- On "the cells from `i` on are zero", a modelled run plays: each pass turns one cell to `0` and the bracket shrinks by one, `3, 2, 1, 0`. Cell 0 stays `5` throughout.
- On "`termination_by x.length - i.val`", the real last two lines of `zero_loop_spec` set under the cells, and the bracket's label slides into the `termination_by` line. Then `decreasing_by scalar_decr_tac` lights.
- End state: `[5, 0, 0, 0]`, the bracket gone, and the two lines.

**S5.3: Shape two: the `loop` combinator**
- Some loops are generated as `loop body x` instead: a body that returns either `done y` (stop with `y`) or `cont x'` (go round again with `x'`).
- For these, apply `loop.spec_decr_nat`. You give it three things: a measure (a `Nat`), an invariant, and a postcondition. Then you prove one thing about the body: if the invariant holds, it either finishes with the postcondition, or continues with the invariant still true and the measure smaller.
- `loop.spec` is the general version, for any well-founded measure.
- *On screen:* the lemma's statement (as at this commit), with its three ingredients and one obligation highlighted.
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

*Animation, slide S5-3*
- The statement of `loop.spec_decr_nat` sets with three blanks lit: `measure`, `inv`, `post`. On "a measure", "an invariant" and "a postcondition", three ingredient cards slide into the three blanks in turn.
- On "prove one thing about the body", `hBody` lights as the one obligation left. Its `match` draws as two exits: `.done y` leaves through a door labelled `post y`, and `.cont x'` curves back to the body's start, carrying `inv x' ∧ measure x' < measure x`.
- On "the general version", `loop.spec` appears as a dim line under the statement.
- End state: the filled statement with the two exits drawn.

**S5.4: The recipe**
- Five steps: name the invariant; choose a measure; apply the lemma; show the body keeps the invariant and lowers the measure when it continues; show it gives the postcondition when it's done.
- *On screen:* the five steps.

*Animation, slide S5-4*
- The five steps of the recipe on the left; the real `zero_loop_spec` on the right, condensed.
- Each step, on its word, draws an arrow to where it lives in the real proof:
  - *name the invariant* ⇒ the statement's pre- and postcondition;
  - *choose a measure* ⇒ `termination_by`;
  - *keeps the invariant and lowers the measure* ⇒ the recursive `step` and `decreasing_by`;
  - *gives the postcondition* ⇒ the base case `· simp; scalar_tac`.
- *Apply the lemma* points to a dim note: *in the `loop` shape*.
- End state: five arrows, recipe to proof.

## S6. Too big to prove in one go (~2.2 min) *[Splitting Large Functions]*

**S6.1: Name a piece**
- A big Rust function becomes a long chain of binds, too long to step through at once. The fix is on the Lean side: define a helper that is just a stretch of the chain.
- SymCrypt's verified cryptography does this. In its number-theoretic transform, five binds that perform one Montgomery reduction become `reduce_add_mont_reduce`.
- *On screen:* the five-line helper:
  ```lean
  private def reduce_add_mont_reduce (a : U32) : Result U32 := do
    let i2 ← lift (core.num.U32.wrapping_mul a ntt.NEG_Q_INV_MOD_R)
    let inv ← lift (i2 &&& ntt.RMASK)
    let i3 ← inv * ntt.Q
    let i4 ← a + i3
    let a1 ← i4 >>> ntt.RLOG2
    pure a1
  ```

*Animation, slide S6-1*
- A long chain of binds scrolls up the screen, too long for the goal view, which is drawn beside it at half height. *For example*: the chain is drawn as many dim lines.
- On "five binds that perform one Montgomery reduction", five lines of the chain light. A curly brace then closes round them, and the name `reduce_add_mont_reduce` is written along the brace.
- The brace lifts the five lines out into their own `private def` panel, exactly as quoted. End state: the helper's definition beside the gap it came from.

**S6.2: The fold theorem**
- Prove that the inline chain, followed by anything `f`, equals calling the helper and then `f`. The proof is one `simp only` with three facts:
  - binds re-associate (`bind_assoc_eq`);
  - a bind on `ok x` just passes `x` on (`bind_tc_ok`);
  - `pure` is `ok`.

  Together they normalise the chain until the helper shows up as a piece of it.
- *On screen:* the fold theorem's two sides as two boxes, with `simp only [reduce_add_mont_reduce, bind_assoc_eq, bind_tc_ok, pure]` between them. A side note shows both laws, checked on a model (`check/check.py`).

*Animation, slide S6-2*
- The fold theorem's two sides as two boxes: left, the inline chain followed by `f a1`; right, `let a1 ← reduce_add_mont_reduce a; f a1`. They are graded differently under `colorCorrection` (the video's only use): the left one warm and contrasty, the right one cool and flat.
- On each of the three facts, the grades move toward each other:
  - "binds re-associate" brings the nesting level;
  - "a bind on `ok x` just passes `x` on" removes an `ok` step;
  - "`pure` is `ok`" finishes the match.
  As each lands, its lemma name lights in `simp only [reduce_add_mont_reduce, bind_assoc_eq, bind_tc_ok, pure]` between the boxes.
- On "the helper shows up as a piece of it", both boxes share one grade, and `=` sets between them.
- The side note shows the two laws with *checked on a model*. End state: two matched boxes.

**S6.3: Then prove the pieces**
- In the main proof, `simp only [fold_reduce_add_mont_reduce]` swaps the inline chain for the helper call. The helper gets its own spec, proved on its own, and the main proof steps over it with one `step`.
- *On screen:* the long chain collapsing into one call; the helper's spec beside it.

*Animation, slide S6-3*
- The main proof's goal, with the inline chain still in it, and a step counter beside it reading `5 steps`.
- On "`simp only [fold_reduce_add_mont_reduce]`", the five lines give way to the single call `reduce_add_mont_reduce a`, and the counter drops to `1 step`.
- On "its own spec, proved on its own", the helper's spec card appears to the side with its own small goal view, closed. One `step` then removes the call from the main goal.
- End state: the main goal one call shorter, and the helper's closed spec beside it.

## S7. Before you write a spec (~2 min) *[Finding Existing Specifications; Intermediate Pure Specifications]*

**S7.1: Search first**
- Before writing a spec, look for one. Four places:
  1. the same file, or its companion file of properties;
  2. the library, which already has specs for scalar arithmetic, vectors and arrays, such as `U32.add_spec`, `Vec.push_spec` and `Array.index_usize_spec`;
  3. the hand-written models of external functions, which Aeneas puts in `FunsExternal.lean` and `TypesExternal.lean`;
  4. specs your project has already proved: search for `@[step]`.
- Write a new spec only when none exists, when the existing one says less than you need, or for a helper you split out yourself.
- *On screen:* the four places as a short list, and `grep -r "@\[step\]" . --include="*.lean"`.

*Animation, slide S7-1*
- A long project file is shown as a narrow strip with a scroll bar. On "look for one", `grep -r "@\[step\]" . --include="*.lean"` types beneath it, and yellow hit ticks appear along the scroll bar.
- On each of the four places, a labelled bracket groups its ticks:
  - *same file / properties*;
  - *library* (`U32.add_spec`, `Vec.push_spec`, `Array.index_usize_spec`);
  - *`FunsExternal.lean` / `TypesExternal.lean`*;
  - *already proved*.
- On "Write a new spec only when", three short conditions list under the strip. End state: the strip, its ticks and four brackets.

**S7.2: A middle spec**
- Proving generated code equal to a mathematical standard in one jump is hard: the two look nothing alike. SymCrypt puts specs in between, each a short step from the next:
  `Nist spec ⟷₁ Lean spec ⟷₂ Auxiliary spec ⟷₃ Aeneas translation`.
- The standard (FIPS 203); a direct Lean rendering of it, which is pure; a middle spec, also pure, that follows the code's structure; and the generated code, which lives in `Result`. Prove each link separately; each is easy because neighbours look alike.
- *On screen:* the chain as four boxes and three links.

*Animation, slide S7-2*
- The four boxes set in a row with three links: `Nist spec ⟷₁ Lean spec ⟷₂ Auxiliary spec ⟷₃ Aeneas translation`.
- On "each a short step from the next", `whiteBalance` (the video's only use) grades the row: the FIPS box cool blue, the generated-code box warm amber, the middle two in between. Each neighbour differs by only a small shift.
- On "Prove each link separately", the three links light one at a time, ₁ then ₂ then ₃. A dashed arrow straight from the first box to the last appears faintly and is crossed out.
- End state: the graded chain, all three links lit.

## S8. Three small traps (~1.8 min) *[Nat Subtraction Pitfall; Inhabited Types and getElem!; Locally Activating/Deactivating Attributes]*

**S8.1: Subtraction stops at zero**
- In Lean, subtraction on `Nat` is truncated: `3 - 5 = 0`, not `-2`.
- *On screen:* `3 - 5 = 0` on a number line that stops at zero.

*Animation, slide S8-1*
- Two `#eval` lines, side by side: `#eval (3 : Nat) - 5` and `#eval (3 : Int) - 5`.
- On "truncated", their outputs print: `0` under the `Nat` line and `-2` under the `Int` line. A caption reads *Nat stops at zero*.
- End state: the two evaluations, `0` beside `-2`.

**S8.2: Pause: the trap in `n - 1`**
- A spec says `r = n - 1` for a `Nat` `n`. What does it claim at `n = 0`?
- *Pause, 4 s.* Answer: `r = 0`. Probably not what was meant.
- Three fixes: use `Int` when subtraction is involved; add the precondition `n ≥ 1`; or turn the subtraction into an addition, writing `z + y = x` instead of `z = x - y`.
- *On screen:* the spec, then the three fixes.

*Animation, slide S8-2*
- The spec line `r = n - 1` with `(n : Nat)`. The ring runs. Nothing moves during the countdown.
- After the ring, `0` substitutes for `n` and the line evaluates to `r = 0`, with a note *probably not meant*.
- On each fix, the line is rewritten in place:
  - `(n : Int)`;
  - `(h : n ≥ 1)` added in front;
  - `z = x - y` becoming `z + y = x`.
- End state: the three rewrites stacked.

**S8.3: Two ways to index, and local switches**
- Lean has two ways to read a list at `i`:
  - `l[i]` needs a proof that `i` is in bounds;
  - `l[i]!` doesn't, and returns a default value out of bounds.
- Today's simplification sets turn `l[i]!` into `l[i]` whenever `i` is known to be in bounds. The tutorial's spec reads `l.toList[i.val]`, with the bounds proof coming from its precondition. *(Code-over-material: Appendix A.3.)*
- The sets of lemmas a tactic uses can be switched per file: `attribute [-step] UScalar.cast.step_spec` turns the default cast spec off, and `attribute [local step] UScalar.cast_inBounds_spec` turns on a simpler one for casts that can't overflow.
- Adding many local lemmas to simplifier-based tactics like `simp_scalar` and `simp_lists` is safe. They rewrite locally, and don't search the way a solver does, so the cost doesn't explode.
- *On screen:* `l[i]` and `l[i]!` side by side; the two `attribute` lines.

*Animation, slide S8-3*
- `l[i]` and `l[i]!` side by side. `l[i]` is tied by a thin line to a hypothesis `h : i < l.length` above a small rule. `l[i]!` has nothing tied to it; out of range, it shows a grey ghost value labelled *default*.
- On "Today's simplification sets turn `l[i]!` into `l[i]`", the `!` fades from `l[i]!` once `h` appears above it. The tutorial's `l.toList[i.val]` then sets as the example.
- On the two `attribute` lines, a small indicator dot sits by each spec name: `UScalar.cast.step_spec`'s dot goes dark, `UScalar.cast_inBounds_spec`'s lights.
- On "safe", a short caption: *rewriting, not searching*. End state: both forms and the two dots.

## S9. When you're stuck, read the goal (~2.4 min) *[Bit-Vector Reasoning; Modular Arithmetic Strategy; List Reasoning; the `simp [*]; agrind` Trick; Splitting Conjunctions; What To Do Next]*

**S9.1: Look at the goal**
- When a tactic stops making progress, look at the goal itself, in the editor's goal view. Its shape says what to try next.
- *On screen:* the goal view, empty, with a label for each shape the next beat fills in.

*Animation, slide S9-1*
- The goal view, with a dashed placeholder where the goal would be.
- Around it, seven head symbols appear as keys, one per goal shape, each in its own tone: `←`, `≤`, `*`, `&&&`, `%`, `[i]`, `∧`. An eighth, `if`, sets last.
- End state: the placeholder ringed by eight keys; the next slide uses them as row labels.

**S9.2: Shape by shape**

| The goal is… | Try |
|---|---|
| a bind, `let x ← f args; …` | `step`, or `step with <thm>`. If it fails, does `f` have a spec? If not, write one. |
| linear arithmetic | `scalar_tac` or `agrind`, not `omega`, which doesn't know Rust's integer types |
| nonlinear arithmetic | `scalar_tac +nonLin` |
| arithmetic that needs tidying first | `simp_scalar`, then `scalar_tac` |
| bitwise (`&&&`, `|||`, `>>>`, `<<<`) | `bv_tac 32` (or 64); for a `Nat` goal, `bvify 32` first |
| modular (`a % n`) | `zmodify`, then `ring`. For bounds like `a < n`, stay in `Nat` or `Int`. |
| list or array `get`/`set` | `agrind`; if slow, case-split on the indices and `simp_lists [*]` |
| a conjunction `A ∧ B ∧ C` | `split_conjs <;> agrind`: each part alone is easier |
| an `if` | `simp_ifs` or `split` |

- Two of these have a story:
  - **Moving to bit-vectors by hand.** If `bvify` can't move a goal, write the bit-vector version yourself as a `have`, prove it with `bv_tac`, and bring it back with `natify`.
  - **Modular arithmetic in `ZMod`.** `ZMod n` is a ring, so once a congruence is moved there, `ring` does the algebra. The Montgomery and Barrett reduction proofs in SymCrypt work this way.
- *On screen:* the table builds row by row as each shape is named; the two stories get a three-line code panel each.

*Animation, slide S9-2*
- The table builds row by row; each row's key is the symbol from S9-1. For each row, a stand-in goal, *for example*, drops into the goal view, and under `vibrance` (the video's only use) that row comes up to full colour while the rows above fall back to muted.
- On "Moving to bit-vectors by hand", a three-line panel shows the reverse-lifting route: `have h_bv … := by bv_tac 32`, then `natify at h_bv`, then `simp_scalar at h_bv`.
- On "`ZMod n` is a ring", a second panel shows `zmodify` then `ring`, with the checked identity `(a*b) % n = ((a % n)*(b % n)) % n` as its example.
- End state: the full table, every row muted, with the two panels beside it.

**S9.3: When nothing works**
- Try `simp [*]; agrind`. A current quirk in `grind` means simplifying with all the hypotheses first sometimes lets it through.
- Still stuck? Look again: you may need a `have` with one key intermediate fact. Or the theorem's preconditions may be too weak to be true.
- *On screen:* the two lines, then the closing questions as text.

*Animation, slide S9-3*
- A stuck goal sits in the goal view with four hypotheses above the rule. On "`simp [*]`", an arrow draws from every hypothesis into the goal at once, and the goal rewrites into a shorter form. On "`agrind`", it closes with a check.
- On "Still stuck?", a new stuck goal appears. A `have` line slides in above the rule as one key fact. Then the precondition `h` in the theorem statement pulses once, for "too weak".
- End state: the `have` and the pulsing precondition.

## S10. Close (~1 min) *[Proof Brevity and Performance; Summary: Proof Development Flow]*

**S10.1: Then make it short**
- A finished proof isn't done: make it shorter. Short proofs are easier to maintain as the code changes, faster to check, and easier to read.
- If a proof is slow to check, split it into lemmas, add a `have` to guide the automation, or cut the function into pieces. Raising `maxHeartbeats` is the last resort, not the first.
- *On screen:* the four moves, with the heartbeat line last and dimmed.

*Animation, slide S10-1*
- A finished proof, long. On "make it shorter", it shortens line by line, and three captions tick in as it goes: *easier to maintain*, *faster to check*, *easier to read*.
- On "If a proof is slow to check", a heartbeat trace runs along the bottom under a dashed limit line labelled `maxHeartbeats`. Each of the first three moves (split into lemmas, add a `have`, cut the function) lowers the trace's peaks below the line.
- On "the last resort", the limit line lifts upward, dimmed, with the caption *last resort*.
- End state: the short proof and the calm trace.

**S10.2: The whole flow**
- The ten-step flow:
  1. unfold;
  2. split if it branches;
  3. `step*`;
  4. if that fails, `step*?`;
  5. prove the leftovers or register lemmas;
  6. give loops an invariant and a measure;
  7. split big functions with fold theorems;
  8. bridge with a middle spec;
  9. refold;
  10. check the time.

  End line: "Unfold, split, step until stuck, then let the goal decide."
- *On screen:* the ten steps as one column; the end line.

*Animation, slide S10-2*
- The ten steps set as one column, each in step with its word.
- On the end line, a callback to S0-1: the overflowing goal view returns, and its goal cards leave one by one with checks, until it reads "no goals".
- End state: the ten-step column and the clear goal view, with the end line "Unfold, split, step until stuck, then let the goal decide." under them.

---

## Storyboard notes (2026-12-10)

**The storyboard is `storyboard/index.html`.**
- **Size:** 31 scenes in 11 chapters, 199 stills: one per narration cue, plus each scene's end state. The thumbnail is `storyboard/thumbnail.png`.
- **Project:** the Remotion project is `video/`, built from the *Pass the Dictionary* kit; node_modules is an APFS clone.
- **Length:** the storyboard's estimate is 14:07, from the script at 14.3 characters a second. At eleven_v4's real rate of about 13.5 characters a second, the narration's 10,347 characters take about 12:46. With the three 4-second countdowns, the ten chapter cards and the gaps, the video comes to about 14:50.
- **Against the outline:** the outline's target was about 18 minutes. Every point is in the narration; it runs short because the beats are short when read. Nothing was padded.

### Shared files (built here first, for both Aeneas videos)
These are in `video/src/`, and also copied to the scratchpad's `aeneas2/shared/` with a README; *Peel, Split, Lift* copies them unchanged.
- **`palette.ts`:** P, the series colours. `monoStack(MONO)` puts fallback fonts behind JetBrains Mono.
- **`lean.tsx`:** `paintLean` and `paintRust`, `CodeLine`, and `CodePanel`, with highlights, per-line opacity, strike and marks.
  - JetBrains Mono has no `⦃ ⦄`, and the system fallback draws them tiny. `WBrace` draws each as two overlapping braces in one character cell, in the spec colour.
  - `⊢ ⟨ ⟩ ← ≤ ∀ ∧ α β →` all render.
  - `⟷` and the subscripts `₁₂₃` come from a fallback and look small, so the layered chain draws its links as bars with numbers instead.
- **`GoalView.tsx`:** the goal view. Hypotheses sit above a thin rule and goals below it.
  - Lines enter on cues, leave by collapsing, and light with an amber bar.
  - A closed goal gets a green check, then fades.
  - The header counts open goals and shows "no goals" in green. The `count={false}` option, added late, hides the counter, for an empty placeholder view.

### Narration
- **Spoken forms:** the narration is written in them (outline Appendix B; listed in a comment in `script.mjs`). Examples: "step star question", "A-grind", "U thirty-two", "scalar decr tack", "Z-mod-ify".
- **Cues:** every animation step in the outline has a cue. S1002 has one cue per flow step (`f1`–`f10`).
- **Pauses:** `<gap 4>` is in S0203, S0402 and S0802. A frame from the middle of each countdown shows only the question, the code (S0203) or the spec (S0802), and the ring.

### How the values are computed or sourced
- **Code from the tutorial:** `video/src/code.ts` is extracted verbatim by a script from the Aeneas tutorial at commit 7d2dc39: `tests/src/tutorial/src/lib.rs`, `tests/lean/Tutorial/Tutorial.lean` and `Solutions.lean`.
  - It covers `choose` in Rust and Lean, `zero` and `zero_loop`, `zero_loop_spec`, and both `list_nth_mut1` proofs.
  - **The verbose proof** drops its comment-only lines and keeps 35 tactic lines, so the S0303 counter starts at 35.
  - **The folded proof** shows its four tactic lines. The file's `/- … -/` comment between `unfold` and `step*` is left out.
  - **`zero_loop`** is shown with the file's own line breaks. The outline's running-examples block puts the `index_mut` call on one line.
- **Material and SymCrypt code:** quoted exactly as the outline gives them. This covers the template, `choose_spec`, `loop.spec_decr_nat` (as in `Std/WP.lean`), the Montgomery helper, the fold theorem's two sides, and the two bind laws. The SymCrypt code itself was not checked (A.5).
- **Modelled values,** copied from `check/check.py` (16/16):
  - S0201's three runs: `3, 4 ⇒ ok 14`; `U32.max, 1` fails at the add; `2^31, 0` fails at the multiply.
  - S0502's run: `[5, 7, 9, 11]` from `i = 1`, measure 3, 2, 1, 0, giving `[5, 0, 0, 0]`.
  - S0801's `0` and `-2`; S0802's `r = 0`.
  - S0902's modular identity.
- **Made-up content, tagged *for example*:** S0001's goals, S0401's recursive function, S0403's branches, the S0601 chain, the S0701 file strip, S0902's stand-in goals, S0903's goals and S1001's proof bars.

### Changes from the per-slide animations
- **S0002:** the road-map rule stays at full width; it doesn't shrink back into the goal view.
- **S0101:** at the voice's pace, the return-type morph sits under the panels as a "returns …" line.
- **S0102:** the "it succeeds, and its result satisfies this" caption sits above the panel, with the underline on the braces' line. Below, it collided with the next line.
- **S0201:** the three modelled runs are columns of value cells beside the channel. A spill is a red arrow from the failing cell back to that line's `fail` outlet.
- **S0301:**
  - **Script lines:** the printed script is shown as a sketch of its shape (`split`, `· step`, …), tagged *sketch of its shape*. Real `step*?` output wasn't produced, because nothing was run.
  - **Goal card:** the divide is a crossfade into two cards.
- **S0302:** the pasted script is the real verbose proof from `Solutions.lean`, which also stands in for a `step*?` paste. The hot lines are the facts it really repeats: `have hi : i.val = 0 := by scalar_tac` and `have hiEq : i1.val = i.val - 1 := by scalar_tac`, with the `simp only` that uses each. The lemma card keeps the material's placeholder names `my_lemma1`, `my_lemma2`.
- **S0401:**
  - **Effect:** `skew` tilts the whole proof panel (8°, pivoting at the bottom); a panel background drawn inside the canvas makes the tilt read.
  - **Error text:** the banner reads `error: fail to show termination for my_recursive_fn`, the shape of Lean's message. It wasn't produced by running anything.
- **S0402:** the arrow goes from the cursor's `step` to the table row, then a red arrow returns to the theorem, captioned *the spec being written: circular*.
- **S0403:** the "blade" is an amber bar where the card splits, and the two branch cards drop apart. The branch goals use smaller type, so the second fits.
- **S0503:** the three ingredient boxes are drawn over `measure`, `inv` and `post` in the real statement. The `.cont` exit curves back to `body x`.
- **S0504:**
  - **Code panel:** the right panel shows selected lines of the real `zero_loop_spec`, with `…` for the gaps.
  - **Step 3:** *apply the lemma* has no arrow; its note reads *in the loop shape: loop.spec_decr_nat*.
- **S0601:** the five real lines sit inside a dim chain of `let tN ← …` placeholders, tagged *the chain: for example*. When lifted out, they leave a visible gap.
- **S0602:** the two sides are graded by `colorCorrection`:
  - left: warm, contrasty, saturated;
  - right: cool, flat, brighter.
  They converge one third per lemma and finish on "match", when `=` sets between them.
- **S0603:** the helper's spec is never stated in the material, so its card says *proved on its own* with a closed goal view, without inventing a statement. The new hypothesis is labelled *(the helper's postcondition for a1)*.
- **S0701:** the library bracket names `Array.index_usize_spec`; see the correction below. The "write a new spec only when" box sits low on the right.
- **S0702:** `whiteBalance` runs from temperature -1 on the FIPS box to +1 on the generated-code box. The boxes are light grey, so the shift shows. The links are numbered bars, not `⟷₁`.
- **S0803:** each attribute line has its indicator dot, dark for `-step` and lit for `local step`.
- **S0901:** the placeholder goal view has no goal counter.
- **S0902:** each table row sits in its own `vibrance` canvas: +0.9 while it is the row being named, -0.85 after. The stand-in goal shows in a small goal view beside the table until the two story panels replace it.
- **S1001:** the long proof is abstract bars, not text, so it doesn't repeat S0303's collapse. The heartbeat trace's peaks fall as the three moves land, and the `maxHeartbeats` line lifts and dims on "last resort".
- **S1002:** the overflowing goal view from S0001 returns and its five goals close one by one, ending in "no goals".

### Correction found while building (also fixed in OUTLINE.md)
- **`Array.index_spec` doesn't exist at commit 7d2dc39.** The array index spec is `Array.index_usize_spec` (`Std/Array/Array.lean`), and the vector one is `Vec.index_usize_spec`.
  - **Confirmed:** `Vec.push_spec` exists. `U32.add_spec` is generated by the `uscalar` template in `Std/Scalar/Ops/Add.lean`: `x + y ⦃ z => (↑z : Nat) = ↑x + ↑y ⦄` with precondition `x.val + y.val ≤ U32.max`, as S0202 draws it.
  - **Fixed:** the outline's S7.1 and S7-1 and Appendix A.6 now use the real names.
  - **Credit:** the *Peel, Split, Lift* build found this.

### Pitfalls
- **No `⦃ ⦄` in JetBrains Mono:** draw them (`WBrace`). Big `⟷` and subscripts also fall back to a small font.
- **Tool title:** `tools/stills.mjs` and `meta.mjs` hard-coded the old title and slug. They now read `TITLE` and `SLUG` from `script.mjs`.
- **Effects need an opaque surface:** `skew` on a transparent canvas only moves the text. Draw the panel inside the canvas.
- **Thermal heat comes from brightness:** `thermalVision` maps brightness to its ramp, so "hot" lines are made bright, with a white text background, before the effect.

---

## Video notes (2026-12-10)

**The video.**
- `out/step-until-stuck.mp4`: 13:42 (822.7 s), 1080p30, voiced by Clyde on eleven_v4.
- Alongside it in `out/`: `chapters.txt`, `step-until-stuck.srt` (261 cues) and `thumbnail.png`.
- The local player is `deck/`:
  - `index.html`, copied from *Logic Plus Control* and retitled;
  - `video.mp4`, a hard link;
  - `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.
- The storyboard was regenerated "as voiced" (13:43).

**Narration.**
- All 31 scenes have real timing: 786.5 s including the three 4 s countdowns (S0203, S0402, S0802).
- The script is 10,389 characters, a real rate of about **13.4 characters a second**. The storyboard's real-pace estimate of 14:50 was a minute long.

**Chapters.**

| Start | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:48 | What you are proving about |
| 2:05 | One step at a time |
| 3:44 | Let the machine write it |
| 4:55 | The recursion trap |
| 5:45 | Loops |
| 7:28 | Too big to prove in one go |
| 8:29 | Before you write a spec |
| 9:36 | Three small traps |
| 11:03 | When you are stuck |
| 12:50 | Close |

**STT check** (own cache, `stt-cache-step-until-stuck.json`). On the first pass only S0902 was flagged (0.828), but reading all the transcripts turned up three fixes:
- **S0303:** "splits, simps, steps and haves" was heard as "halves". It is now "… steps and have lines".
- **S0502:** "scalar decr tack" came out as "scalar diktak". It is now "decreasing by, with the scalar decreasing tactic, …"; the screen still shows `decreasing_by scalar_decr_tac`.
- **S0902:** "scalar tack" was heard three times as "scale_tac". It is now "the scalar tactic".

These three scenes were regenerated. S0303 and S0502 now transcribe cleanly. S0902 is still flagged (0.848), but only for the transcriber's spellings ("BVTAC", "BVFI", "SIMPLISTS").

Names that came through as intended:
- "Aeneas" is transcribed as "Aeneas" every time;
- SymCrypt is transcribed as "SimCrypt";
- "A-grind", "step star question", "Z-mod-ify" and "nat-ify" are heard as intended.

**Captions.**
- `tools/meta.mjs` now maps the narration's spoken forms back to code in the srt and vtt: `step*?`, `step*`, `agrind`, `scalar_tac`, `scalar_decr_tac`, `U32`, `U32.max`, `bvify`, `bv_tac`, `natify`, `zmodify`, `ZMod n`, `simp_lists`, `simp_scalar`, `simp_ifs`, `massert`, `@[step]`, `maxHeartbeats`, `split_conjs`, `FIPS 203` and `+nonLin`.

**After voicing.**
- I restilled as voiced and checked every scene's end state; none needed a change.
- All of the cue-timed animations land inside their scenes at the real durations: S0001's staggered closes, S0303's collapse, S0502's run and S1002's closing goals.

**MP4 check.** I took 39 frames from the rendered file and checked them:
- all 31 scene end frames;
- all 3 countdowns. Each shows only the question (with the code or spec it is about) and the ring;
- one frame partway through each heavy effect: `thermalVision` S0302, `skew` S0401, `colorCorrection` S0602, `whiteBalance` S0702, `vibrance` S0902.

All were correct, so nothing was re-rendered for content.

**Pitfalls.**
- **Render failed on a missing file:** the first full render failed at the final mux, because ffmpeg couldn't open the preprocessed `audio.aac` in the shared temp folder. Other agents saw the same thing: under heavy parallel load, temporary files in the shared temp folder disappear.
  - **The fix:** re-rendering with a private `TMPDIR` (`scratchpad/aeneas2/tmp-sus/`, deleted afterwards) succeeded.
  - **Recommendation:** render with a private `TMPDIR` whenever several renders share the machine.
- **Run tools from the video folder:** `tools/meta.mjs` reads `SLUG` from `script.mjs`, so run it from `video/`.

---

## Appendix A: Corrections and checks

Code over material, at commit 7d2dc39:

1. **Searching for proved specs.** The material's search is `grep -r "@\[progress\]"`. The attribute is now `@[step]`: `progress` survives only as a deprecated alias that warns "has been renamed to step" (`Aeneas/Tactic/Step/Deprecated.lean`). The tutorial has 50 `@[step]` tags and no `@[progress]`. The video shows the `@[step]` search.
2. **The `list_nth_mut1_spec''` example.** The material quotes it with `x = l.toList[i.val]!` and the finish `simp_all`. The real file has `x = l.toList[i.val]` (no `!`) and the finish `simp` then `simp_lists [*]`. The video shows the real proof.
3. **`getElem!` and `#setup_aeneas_simps`.** The material advises preferring `getElem!` and putting `#setup_aeneas_simps` at the top of each file. At this commit:
   - `#setup_aeneas_simps` still works but is **deprecated**: it emits a warning (`Aeneas/Tactic/Setup.lean`);
   - `simp_lists` now goes from `getElem!` to `getElem` by default (`attribute [simp_lists] getElem!_pos`, commented "Automatically go from `getElem!` to `getElem`").
   The video presents both indexing forms and today's default (S8.3), and doesn't recommend the deprecated command.
4. **Attribute names.** The material's `attribute [local simp_scalar_simps]` and `attribute [local simp_lists_simps]` name attributes that don't exist at this commit. The simp sets are `simp_scalar` and `simp_lists`, plus `_safe` and `_hyps_simps` variants (`Tactic/Simp/*/Init.lean`). The video shows only the `step` lines, which are right: `UScalar.cast.step_spec` is generated by `@[step_pure_def]`, and `UScalar.cast_inBounds_spec` exists in `Std/Scalar/Casts.lean`.
5. **Not checked: the SymCrypt code.** `Ntt.lean` and `CompressEncode.lean` are SymCrypt's, not Aeneas's, and weren't fetched. The video shows the helper and the layer header exactly as the material quotes them, and computes no Montgomery values from them.
6. **Checked against the source:**
   - `bind_assoc_eq` and `bind_tc_ok` (`Std/Primitives.lean`);
   - `loop.spec` and `loop.spec_decr_nat` (`Std/WP.lean`; S5.3 shows the statement as it is there);
   - `step*`/`step*?` (`StepStar.lean`), `step … with … as ⟨ … ⟩` (`Step.lean`), `scalar_decr_tac`;
   - `massert`;
   - the library specs `Vec.push_spec`, `Vec.index_usize_spec`, `Array.index_usize_spec`, `Array.update_spec` (`Std/Array/Array.lean`, `Std/Alloc/Vec.lean`; there is no `Array.index_spec`: the array and vector index specs are named `…index_usize_spec`), and `U32.add_spec`, generated by the `uscalar` template in `Std/Scalar/Ops/Add.lean`;
   - the tutorial's `zero_loop`, `list_nth_mut1_loop`, `choose` and both `list_nth_mut1` proofs.
7. **Not checkable here:**
   - "`step*?` prints the full script";
   - "`omega` doesn't know `U32.max`";
   - the `grind` quirk behind `simp [*]; agrind`.
   These are stated as the material's advice and dated "currently" where the material says so.
8. **`check/check.py` (16 checks, all passing):**
   - the monadic sketch's three outcomes;
   - the two bind laws on 300 random cases;
   - `3 - 5 = 0` in `Nat` and `-2` in `Int` (S8-1's `#eval` pair), and the `n - 1` trap;
   - `list_nth_mut1` and its `back` on a sample list;
   - `zero_loop`'s spec and strictly falling measure, on several inputs and starting points;
   - `loop.spec_decr_nat`'s obligations on a summing loop for n = 0..11;
   - get-after-set at another index;
   - the modular identity behind "lift to `ZMod`".
9. **Values in the animations that come from files, not the model:**
   - S3-3's counter: the verbose `list_nth_mut1_spec` proof in `Solutions.lean` has 35 tactic lines after `:= by` (36 non-blank lines, one of them comment-only). The narration now says "thirty-five", where it said "about thirty".
   - S2-2's spec row: `U32.add_spec` is generated by the `uscalar` template in `Std/Scalar/Ops/Add.lean`, with precondition `x.val + y.val ≤ U32.max` and postcondition `z.val = x.val + y.val`, as drawn.

## Appendix B: Pronunciation (ElevenLabs)
- Aeneas: "uh-NEE-us". Charon: "KAIR-on".
- `⦃ r => P ⦄`: "r such that P", or "the result satisfies P".
- `step*` "step star"; `step*?` "step star question"; `agrind` "A-grind"; `scalar_tac` "scalar tack"; `simp` "simp"; `simp_all` "simp all"; `simp_lists` "simp lists"; `zmodify` "Z-mod-ify"; `bvify` "B-V-ify"; `natify` "nat-ify"; `bv_tac` "B-V tack"; `omega` "omega".
- `U32` "U thirty-two"; `Usize` "U-size"; `ZMod` "Z mod"; `Nat` "nat"; `Int` "int".
- `l[i]!` "l at i, bang"; `getElem!` "get-elem bang".
- FIPS 203 "fips two-oh-three". SymCrypt "sim-crypt". Montgomery, Barrett: as usual.
- `maxHeartbeats` "max heartbeats". `massert` "M-assert".

## Appendix C: Build plan
- A Remotion project in `video/`, built from the newest Remotion kit (the PL-handout or Kani series kit), with Lean and Rust syntax colouring. The goal view is a reusable component: hypotheses above a rule, goals below.
- Fonts: check that JetBrains Mono has `⦃ ⦄`, `⟷`, `⟨ ⟩`, `←` and `₁₂₃` before building. Fall back to a second mono for missing glyphs. Never `⟹` or `½`.
- Values from `check/check.py`. All code is the tutorial's or the material's, character for character; long proofs are cut only with a visible `…`.
- Components the animations need:
  - `GoalView` (shared look with the sibling video; cards that divide, spill and close with a check);
  - `SpecTable` (the `@[step]` lookup table);
  - `Channel` (S2-1's do-block with side outlets);
  - a heartbeat trace (S10-1).
- Each heavy effect wraps one `HtmlInCanvas`. Check its parameters in `@remotion/effects` before use:
  - `thermalVision` `amount`;
  - `skew` `x`, `origin`;
  - `colorCorrection` `exposure`, `contrast`, `shadows`, `highlights`;
  - `whiteBalance` `temperature`, `tint`;
  - `vibrance` `amount`.

## Appendix D: Decisions
1. Title "Step Until Stuck": the video's rhythm (step through the calls) and its last section (what to do when stuck).
2. The recap (S1.1) is kept to 40 seconds, so the video stands alone without re-teaching the translation.
3. The agent-specific advice (`lean_goal` via an MCP server) becomes "look at the goal view".
4. Where the material and the code differ, the screen follows the code (Appendix A). Only S8.3 says so aloud, in half a sentence.
5. Cuts if long, in order: S7.2's FIPS detail; S6.3's spec panel; S10.1's list. They save about 1 minute.

## Appendix E: Coverage of the source

| Source section | Where |
|---|---|
| The Standard Proof Structure | S1.2, S1.3 |
| The `step*?` Workflow | S3 |
| Dealing with Monadic Code | S2 |
| Recursive Functions and the Termination Pitfall | S4 |
| Loop Reasoning (Patterns A and B) | S5 |
| Splitting Large Functions | S6 |
| Finding Existing Specifications | S7.1 |
| Intermediate Pure Specifications | S7.2 |
| Locally Activating/Deactivating Attributes | S8.3 |
| Nat Subtraction Pitfall | S8.1, S8.2 |
| Inhabited Types and `getElem!` | S8.3 (as today's default) |
| Bit-Vector Reasoning; Modular Arithmetic; List Reasoning | S9.2 |
| `simp [*]; agrind`; Splitting Conjunctions | S9.2, S9.3 |
| Proof Brevity and Performance | S10.1 |
| Summary: Proof Development Flow | S10.2 |
| What To Do Next (Decision Tree) | S9 |
