# Peel, Split, Lift *(working title)*
### The tactics for proofs about Aeneas-generated Lean: `step` and its forms, `scalar_tac` and `simp_scalar`, `simp_lists`, moving goals between `Nat`, bit-vectors and `ZMod`, the small helpers, which Lean built-ins to use and avoid, and switching lemma sets on and off

*An outline for a presentation of "Aeneas Lean Tactics Reference" (`documentation/tactics-reference.md`) from the Aeneas repository, commit 7d2dc39 (2026-12-04). The combined documentation is `material/aeneas-documentation.md`, lines 1153–1413; bracketed headings like [`scalar_tac`] name that page's sections, for the builder only. Every tactic's syntax was checked against its definition at the same commit (fetched read-only to the scratchpad, `aeneas-src/repo`; mostly `backends/lean/Aeneas/Tactic`, and `AeneasMeta/Utils.lean` for `split_conjs`).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the documentation", "the reference", "this page", "skill file" or any section name, and never refers to another video. A short recap explains what a goal about Aeneas code looks like, so no earlier viewing is needed.
- **Organised by what a tactic does to a goal**, not alphabetically: **peel** a call off (`step`), **solve** a kind of goal (`scalar_tac`, `bv_tac`, `agrind`), **rewrite** it (`simp_scalar`, `simp_lists`, `simp_ifs`), **lift** it to a better world (`bvify`, `natify`, `zmodify`), and **split** it (`split_conjs`, `fcongr`). The title names three of the five.
- **Every example goal is made up and tagged *for example*,** except the `bvify` example, which is the material's own. Each is checked true by `check/check.py`: 25 checks, all passing.
- **Reviewed, not run.** Nothing in Aeneas, Charon or Lean was built or executed. Syntax is shown as the tactic definitions accept it at this commit. Where the material differs from the code, the screen follows the code (Appendix A).
- **Overlap with proof strategy.** The `step*?` workflow, the recursion pitfall and loop lemmas appear here only as one-line notes under `step`, with no detours. This video is about the tools themselves.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S3.3, S4.2 and S7.3), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows what the narration is on: which line `step` consumes, which side condition is ticked, which shore a goal is on. None is decoration. One moving idea per slide, moving only while the narration is on it. During each countdown only the question, the goal and the ring show, and nothing moves.
  - Every value in an animation is checked in `check/check.py`. Invented examples are tagged *for example*.
  - **Recurring elements:**
    - **the goal view**, shared with the sibling video on proof strategy and drawn the same way: a dark panel, hypotheses in a muted tone, a thin rule, the goal in bright text, closed goals leaving with a check;
    - **the tool rack**, this video's own: a wall rack with five hooks, *peel · solve · rewrite · lift · split*, and a shelf for Lean's built-ins. It is empty in S0.1, and each tool is hung on its hook as it's introduced, so it is full in S9.1;
    - **the four shores**, a map of `Nat`, `Int`, `BitVec n` and `ZMod n` joined by ferry lines named `bvify`, `natify` and `zmodify` (S5.1–S5.4, called back in S9.1).
  - **Heavy effects, each used once and for one meaning** (allotted for this video, disjoint from its sibling's):
    - `starburst`, a spec matching the call (S2-1);
    - `rainFall`, pouring lemmas freely into the simplifiers (S4-3);
    - `tint`, a goal now living in bit-vectors (S5-2);
    - `rings`, arithmetic that goes round mod 256 (S5-4);
    - `wave`, `grind`'s search going out of control (S7-1);
    - `brightness`, a deprecated command fading out (S8-2).
  - **First choices that collided with earlier videos and were replaced:**
    - an hourglass (now an attempts log);
    - tool silhouettes painted on a board (now plain labelled hooks);
    - a card catalogue (now a search box that narrows a list);
    - a sticker peeling off the bind line (now the line coming apart into hypothesis and side goal);
    - form fields (now a queue of nameless seats);
    - a self-swallowing loop (now a red curve between the cited name and the header);
    - range bars and a headroom gauge (now a powers-of-ten zoom);
    - a dashed arrow turning solid (now letters dropping out after a ticked side box);
    - a film-strip splice (now a second index row);
    - chalk on slate (now ink and a pipette);
    - islands (now shores and ferries);
    - an overflow bit falling off (now an eight-cell frame cropping the ninth);
    - nesting dolls and a folding ruler (now hinge pins);
    - triptych panels and dealt cards (now three mini goal views lit in turn);
    - an eraser and a calculator (now a hypothesis sliding off the panel and a tofu box);
    - a notice board and toggle switches (now cards in a spec slot inside a file's dashed boundary);
    - a roll call (now a pull-back with labels lighting).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 16 min: 10 sections, 25 beats. At the real eleven_v4 rate (about 13.5 characters a second) that is about 12,500 characters of narration. |
| **Assumed audience** | Someone who knows a little Lean (`simp`, `rw`, `intro`) and has seen a spec about Aeneas code, but not Aeneas's own tactics. |
| **Thesis** | Aeneas adds a small toolbox on top of Lean, and each tool answers one kind of goal. `step` peels one monadic call off using the callee's spec. `scalar_tac` knows the bounds of every Rust integer type. `simp_scalar` and `simp_lists` rewrite arithmetic and lists, and you can feed them lemmas freely. `bvify`, `natify` and `zmodify` move a goal to the world where it's easy: bit-vectors for bitwise operations, `ZMod` for congruences, `Nat` for bounds. `split_conjs` breaks a big goal into small ones. Know which built-ins to trust (`agrind`) and which to avoid (`omega`), and switch lemma sets on and off per file. |
| **One-line answer** | Read the goal's shape, then pick the tool made for it: peel, solve, rewrite, lift or split. |

**Terminology (say each once, where it first appears):**
- **Goal; hypothesis; the goal view.**
- **Spec**, **`⦃ r => … ⦄`**, **`@[step]`**.
- **Scalar** (a Rust integer type: `U8` … `U128`, `I8` … `I128`, `Usize`, `Isize`).
- **Bit-vector** (`BitVec n`), **`ZMod n`** (integers mod n, a ring).
- **Lifting** a goal (moving it to another type), and the reverse.
- **Simp set** (the lemmas a simplifying tactic uses), **attribute**.
- **Transparency** (how far Lean unfolds definitions), said once for `fcongr`.

### Notation on screen
- **The goal view** as a panel: hypotheses above a rule, the goal below. Each tactic is shown acting on it: the before state, the tactic, the after state.
- **A tool rack** that fills up as the video goes: five labelled slots (peel, solve, rewrite, lift, split), plus a shelf for Lean's own built-ins. Each tactic is added when it's introduced.
- **Lean** in mono, tactics in one tone and goals in another. Never more than about 4 lines of text besides a code panel or the goal view.
- Mono rules: ⇒ for steps, never ⟹; no `½`. `⟨ ⟩` only inside `step as ⟨ … ⟩`, checked against the font.

### Example goals (all *for example*, all checked by `check/check.py`)
- **`scalar_tac`:** `h : x.val < 100 ⊢ x.val + 1 ≤ U32.max`. With `+nonLin`: `hx : x.val < 100, hy : y.val < 100 ⊢ x.val * y.val ≤ 9801`. 99 × 99 = 9801 is the true maximum.
- **`simp_scalar`:**
  - `min a b` ⇒ `a` given `a ≤ b`;
  - `a % n` ⇒ `a` given `a < n`.
- **`simp_lists`:**
  - reading at `i` after setting `i` to `v0` and then `j` to `v1`, with `i ≠ j`, gives **`v0`** (corrected; Appendix A.1);
  - `(l0 ++ l1)[i]` ⇒ `l1[i - l0.length]` given `i ≥ l0.length`.
- **`bvify`** (the material's own example):
  ```lean
  example (x y : U8) (h : x.val < y.val) : x.bv < y.bv := by
    bvify 8 at h
    apply h
  ```
  Checked over all 65,536 pairs. A conversion needs its own side goal: `BitVec.ofNat 8 300` is 44, so `a < 2^8` must be proved first.
- **`bv_tac`:** `⊢ (x &&& 255#u32).val ≤ 255` for a 32-bit `x`.
- **`natify`:** `(x &&& 255).toNat = x % 256`.
- **Shift:** `x >>> 4 = x / 16`, the kind of fact the reverse-lifting trick brings back to `Nat`.
- **`zmodify`:** `(a + b) % 256 = (a % 256 + b % 256) % 256`, then `ring` in `ZMod 256`.
- **`split_conjs`:** `A ∧ (B ∧ (C ∧ D))` becomes 4 goals.
- **`decide`:** `2^10 = 1024`.
- **Truncated subtraction**, for the `omega` beat: `3 - 5 = 0` in `Nat`.

### Pause beats (4 s countdown ring each)
1. **S3.3, Which form?** `hx : x.val < 100, hy : y.val < 100 ⊢ x.val * y.val ≤ 9801`. Plain `scalar_tac`, or something more? *(`scalar_tac +nonLin`: the goal multiplies two variables, which is nonlinear.)*
2. **S4.2, What comes back?** Set index `i` to `v0`, then index `j` to `v1`, with `i ≠ j`. Read index `i`. *(`v0`. The second write went somewhere else.)*
3. **S7.3, Why not `omega`?** `h : x.val < 100 ⊢ x.val + 1 ≤ U32.max`. Why is this goal for `scalar_tac`, not `omega`? *(`omega` doesn't know what `U32.max` is, or that `x.val` is bounded by its type. `scalar_tac` knows the bounds of every Rust integer type.)*

---

## S0. Cold open (~1 min)

**S0.1: One goal, many tools**
- A goal sits in the goal view: a bound to prove about a 32-bit add. Lean's general-purpose tactics can take minutes on it, or fail. Aeneas ships a small toolbox, and each tool is made for one shape of goal.
- *On screen:* the goal view with a scalar bound, *for example*, then the empty tool rack with its five labels.

*Animation, slide S0-1*
- The goal view slides in, *for example*: `h : x.val < 100 ⊢ x.val + 1 ≤ U32.max`.
- On "take minutes on it, or fail", an attempts log grows under the goal: `simp` ✗, `exact?` ✗, `decide` ✗, each line greying as the next appears. The goal itself never changes.
- On "a small toolbox", the tool rack draws on at the right: an empty wall rack with five hooks, labelled **peel · solve · rewrite · lift · split**, and a short shelf beneath it for Lean's own tools. End state: one open goal, the log, the empty rack.

**S0.2: Title**
- Title "Peel, Split, Lift"; subtitle "The tactics behind Aeneas proofs".
- *On screen:* the title card over the rack.

*Animation, slide S0-2*
- The log and goal fade back. The title sets word by word, and each word does what it says. "Peel": the word's top layer lifts from its left edge and settles back. "Split": its letters part down the middle by a few pixels, then rejoin. "Lift": it rises 12 px on a soft spring. Each word acts once, on its own word in the voiceover.
- The subtitle "The tactics behind Aeneas proofs" fades in under it; the empty rack stays dim behind. End state: the title card.

## S1. What a goal looks like (~1 min) *[recap]*

**S1.1: Calls, bounds, bits and lists**
- Aeneas turns Rust into Lean where every function returns `Result`, and a spec says `f x ⦃ r => P r ⦄`: it succeeds and `r` satisfies `P`. Proving one leaves four kinds of goal:
  - a monadic call still to get past;
  - an arithmetic bound;
  - a fact about bits;
  - a fact about lists.
- *On screen:* four small goal views, one of each kind, each pointing to a slot on the rack.

*Animation, slide S1-1*
- One line of Lean: `f x ⦃ r => P r ⦄`. On "succeeds", `⦃` and `⦄` brighten, then the line shrinks to a caption at the top.
- Four small goal views deal out in a row, *for example*: `let y ← g x; …` (a call), `x.val + 1 ≤ U32.max` (a bound), `(x &&& 255#u32).val ≤ 255` (bits), `(l.set i v)[i] = v` (a list).
- As each kind is named, its card's top edge takes the colour of one rack hook and a thin line runs to that hook: call → peel, bound → solve, bits → lift, list → rewrite. The split hook stays unlinked. End state: four cards and four lines.

## S2. Peel: `step` (~2.6 min) *[`step`]*

**S2.1: What `step` does**
- When the goal begins with `let x ← f args; …`, `step` finds a theorem tagged `@[step]` whose conclusion is about `f args`. It applies that theorem, introduces `x` and the postcondition, and leaves the precondition as a new goal.
- Tag your own specs `@[step]` and every later proof can use them:
  ```lean
  @[step]
  theorem my_func_spec (x : U32) (h : x.val < 100) :
    my_func x ⦃ r => r.val = x.val + 1 ⦄ := by ...
  ```
- *On screen:* the goal view before and after one `step`; the theorem panel.

*Animation, slide S2-1*
- The goal view, top line `let z ← my_func x; …` (*for example*). Beside it, a search box types `my_func x`, and under it a list of `@[step]` theorem names (`U32.add_spec`, `Vec.push_spec`, `Array.index_spec`, `my_func_spec`, …) narrows letter by letter to one.
- On "applies that theorem", `my_func_spec` is matched: one `starburst` flares behind its name (the video's only use, for the moment a spec matches the call) and fades in half a second.
- The bind line comes apart into its two outputs: `z` and `z.val = x.val + 1` slide up above the rule as hypotheses, and `x.val < 100` slides below as the new goal. The theorem panel sets beside the goal view, and `step` hangs on the peel hook.

**S2.2: Five forms**
- `step` applies the matching spec. `step with my_theorem` names the spec to use. `step*` repeats until it can't, splitting at branches. `step*?` does the same and prints the proof it found. `step as ⟨ … ⟩` names what comes back.
- *On screen:* the five forms in a column:
  ```lean
  step                    -- apply the matching spec
  step as ⟨ x, h1, h2 ⟩    -- name the result and hypotheses
  step with my_theorem    -- use a specific theorem
  step*                   -- repeat
  step*?                  -- repeat, and print the script
  ```

*Animation, slide S2-2*
- The bare word `step` sits at the left of five rows, the stem every form shares. As each form is named, only its suffix types in after the stem: ` with my_theorem`, ` as ⟨ x, h1, h2 ⟩`, `*`, `*?`.
- Each suffix takes its own colour, and its comment fades in at the right edge as it's named. Nothing else moves. End state: the five lines as in the code panel.

**S2.3: Naming what comes back**
- Without names, the new result and hypotheses get inaccessible names like `x✝`, which you can't refer to. With `step as ⟨ … ⟩`, the names are given in order: the result first, then each part of the postcondition.
  - If the spec promises `r.length = n ∧ ∀ i, r[i]! = 0`, then `step as ⟨ r ⟩` names only the result.
  - `step as ⟨ r, h_len ⟩` also names the length fact.
  - `step as ⟨ r, h_len, h_val ⟩` names both.
- Unsure how many? Run a plain `step`, look at the goal view, then add names. Give too many and Lean warns "Too many ids provided".
- *On screen:* the goal view three times, the hypotheses changing from `✝` to `h_len` and `h_val`.

*Animation, slide S2-3*
- The goal view after a plain `step`: hypotheses `r✝`, `h✝`, `h✝¹` in grey, the dagger marks bright, a small queue of three nameless seats.
- `step as ⟨ r ⟩`: one name walks down the queue and takes the first seat; the other two stay grey. `⟨ r, h_len ⟩` fills the second; `⟨ r, h_len, h_val ⟩` the third. Each seat's hypothesis text reads as its name lands (`h_len : r.length = n`).
- On "too many", a fourth name `h_x` finds no seat, stops at the end of the queue, and a yellow line under it reads `Too many ids provided`. End state: three named hypotheses and the turned-away fourth.

**S2.4: Two notes**
- If a proof that starts `unfold f; step` seems finished but Lean reports a termination error, `step` used the very theorem being proved. Split the `match` or `if` first.
- Loops have their own lemmas: `loop.spec_decr_nat`, with a `Nat` measure, an invariant and a postcondition; and `loop.spec`, for any well-founded measure.
- *On screen:* two short text cards, dimmer than the tools.

*Animation, slide S2-4*
- Two small cards, at 70% brightness and below the rack's line, so they read as notes, not tools.
- Card 1: `unfold f; step` over a thin `if`. On "the very theorem being proved", the cited name after `step` lights in the same colour as the theorem's own header, and the two are joined by a red curve. On "split first", `split` slides in between `unfold f` and `step`; the curve breaks and the cited name becomes an inner spec.
- Card 2: `loop.spec_decr_nat` with three tokens under it: `measure : α → Nat`, `inv`, `post`. Beside it, `loop.spec` with one token: "any well-founded measure". Neither card moves after it lands.

## S3. Solve and rewrite arithmetic: `scalar_tac`, `simp_scalar` (~2 min) *[`scalar_tac`; `simp_scalar`]*

**S3.1: `scalar_tac` knows the bounds**
- `scalar_tac` proves arithmetic goals about Rust integers. It knows each type's range, for `U8` through `U128`, `I8` through `I128`, `Usize` and `Isize`, and handles addition, subtraction, multiplication, division and remainder.
- `scalar_tac +nonLin` adds nonlinear reasoning: products of variables.
- Its known weak spot: switching between `Int` and `Nat`. Then convert first with `zify` or `natify`, or try `agrind`.
- *On screen:* the twelve type names along the rack's "solve" slot; the first example goal closing.

*Animation, slide S3-1*
- The twelve type names lie along the solve hook as a row of chips: `U8 … U128`, `I8 … I128`, `Usize`, `Isize`. On "knows each type's range", `U32` lifts out.
- A powers-of-ten zoom on one number line: at first it shows 0 to 1,000, with `x < 100` as a short bracket and `x + 1` beside it. The line zooms out by tens, with labels `10⁴ … 10⁹`, until `U32.max = 4294967295` arrives at the right end. The `x` bracket shrinks to a dot near zero, so the room above it is obvious. The example goal closes with a check, and `scalar_tac` hangs on the solve hook.
- On "switching between `Int` and `Nat`", one dim line appears under the rack: `zify` · `natify` · `agrind`.

**S3.2: `simp_scalar` tidies first**
- `simp_scalar` simplifies arithmetic using facts it can prove with `scalar_tac`. It's roughly `simp` with `scalar_tac` as the side-condition prover, but faster. `min a b` becomes `a` when `a ≤ b`; `a % n` becomes `a` when `a < n`.
- Give it extra lemmas in brackets, `simp_scalar [my_lemma]`, or tag them for it to use every time.
- *On screen:* the two rewrites, each with its side condition in a small box.

*Animation, slide S3-2*
- Two rewrites, one above the other. Each has a small side-condition box to its left: `a ≤ b` and `a < n`.
- `scalar_tac` ticks the first box. Then the letters `min` and ` b` drop out of `min a b`, and only `a` is left. The second box is ticked, and `% n` drops out of `a % n`. The rewrite happens only after its box is ticked.
- `simp_scalar [my_lemma]` fades in underneath, and `simp_scalar` hangs on the rewrite hook.

**S3.3: Pause: which form?**
- `hx : x.val < 100, hy : y.val < 100 ⊢ x.val * y.val ≤ 9801`.
- *Pause, 4 s.* Answer: `scalar_tac +nonLin`. Two variables are multiplied; plain `scalar_tac` reasons linearly.
- *On screen:* the goal; then `+nonLin` added and the goal closing; a note that 99 × 99 = 9801.

*Animation, slide S3-3*
- The goal view: `hx : x.val < 100, hy : y.val < 100 ⊢ x.val * y.val ≤ 9801`. During the countdown only the goal, the question and the ring show; nothing moves.
- After the ring: an area model. `x` and `y` are drawn as the two sides of a rectangle that grows to 99 by 99; its area counts up to `9801` and meets the bound exactly. On "nonlinear", the area is labelled *a product of two unknowns*, beside a single side labelled *linear*.
- `+nonLin` snaps onto `scalar_tac`, and the goal closes with a check.

## S4. Rewrite lists: `simp_lists` (~1.5 min) *[`simp_lists`]*

**S4.1: Reading after writing**
- `simp_lists` simplifies lists built by gets and sets and appends. Reading `(l0 ++ l1)` at an index past `l0` reads `l1` at that index minus `l0`'s length.
- *On screen:* two lists end to end; index `i` past the join; the rewrite.

*Animation, slide S4-1*
- `l0 = ['a','b','c']` and `l1 = ['d','e']` sit end to end in one row of five cells, with index marks 0–4 above. *For example.*
- A pointer lands on index 4 (`'e'`). Under `l1` alone a second index row fades in, starting at 0. The pointer drops onto it at `4 - 3 = 1`, and `l0.length = 3` is labelled across `l0`'s cells.
- The rewrite `(l0 ++ l1)[i]` ⇒ `l1[i - l0.length]` sets under the row, and `simp_lists` hangs on the rewrite hook.

**S4.2: Pause: what comes back?**
- Set index `i` to `v0`, then index `j` to `v1`, with `i ≠ j`. Read index `i`.
- *Pause, 4 s.* Answer: `v0`. The second write went elsewhere. `simp_lists` makes that step for you.
- *On screen:* a row of cells, two writes, one read.

*Animation, slide S4-2*
- Five cells, *for example* `['p','q','r','s','t']`, with markers `i = 1` and `j = 3` under them. The question shows above. During the countdown only the cells, the markers, the question and the ring show; nothing moves.
- After the ring: the two writes happen as ink. Blue `v0` fills cell 1, then green `v1` fills cell 3. A pipette dips into cell 1 and lifts out blue: `v0`. One line: `get (set (set l i v0) j v1) i = v0` when `i ≠ j`.

**S4.3: Feed it freely**
- Like `simp_scalar`, `simp_lists` takes extra lemmas in brackets or by attribute. It's safe to add many locally: both tactics only rewrite, step by step. Unlike a solver, they don't go off on long chains of reasoning, so more lemmas don't make them blow up.
- *On screen:* `simp_lists [my_lemma1, my_lemma2]`; the safety line.

*Animation, slide S4-3*
- The rewrite hook with `simp_scalar` and `simp_lists` hanging on it. On "add many locally", lemma names fall onto them under `rainFall` (the video's only use, for pouring in lemmas freely). The drops are small, many and quick, and each is a lemma tag.
- A small gauge beside the hook, labelled *search*, stays flat the whole time: rewriting doesn't search. The rain stops on "blow up", and `simp_lists [my_lemma1, my_lemma2]` sets as text. End state: the hook, a flat gauge, the line.

## S5. Lift: moving a goal to the right world (~2.6 min) *[`bvify`; `bv_tac`; `natify`; `zmodify`]*

**S5.1: Four worlds**
- The same number can live in four places: `Nat`, `Int`, `BitVec n` and `ZMod n`. Each makes some goals easy:
  - bounds are easy in `Nat` and `Int`;
  - bitwise identities are easy in `BitVec`, where a decision procedure checks them;
  - congruences are easy in `ZMod`, which is a ring.
- Aeneas has a tactic to move goals each way.
- *On screen:* four regions on a map, with `bvify`, `natify` and `zmodify` as roads between them.

*Animation, slide S5-1*
- The four shores: a map with four landmasses, **Nat**, **Int**, **BitVec n** and **ZMod n**, each with its own tint. Each one's easy goals are written on its shore: *bounds* (Nat, Int), *bitwise identities* (BitVec), *congruences* (ZMod).
- On "a tactic to move goals each way", dotted ferry lines draw between the shores, each labelled with its tactic: `bvify` from Nat/Int to BitVec, `natify` back to Nat, `zmodify` to ZMod.
- The map shrinks onto the lift hook. The four shores are this section's recurring map (S5.1–S5.4), called back in S9.1.

**S5.2: `bvify` and `bv_tac`**
- `bvify 32` moves a goal about `Nat` or `Int` into 32-bit vectors; `bvify 8 at h` moves a hypothesis.
- For example, from `x.val < y.val` on bytes, `bvify 8 at h` gives `x.bv < y.bv`.
- Moving isn't free. A number only fits in 8 bits if it's below 256 (`BitVec.ofNat 8 300` is 44), so some moves leave that as a goal.
- `bv_tac 32` then decides the bit-vector goal outright, such as `(x &&& 255) ≤ 255`.
- *On screen:* the `bvify` example code; 300 wrapping to 44; the `bv_tac` goal closing.

*Animation, slide S5-2*
- The goal view boards the `bvify` ferry and crosses from the Nat shore to BitVec. On arrival the whole panel takes the BitVec shore's colour under `tint` (the video's only use, meaning "this goal now lives in bit-vectors"). `x.val < y.val` now reads `x.bv < y.bv`.
- On "isn't free", `300` is written in binary across nine cells, `1 0010 1100`. An eight-cell frame slides over the low eight; the leading `1` is left outside, dimmed. The framed bits read `44`. A side goal `a < 2^8` drops into the goal view.
- `bv_tac 32` closes `(x &&& 255) ≤ 255` with a check. `bvify` and `bv_tac` hang on the lift and solve hooks.

**S5.3: When the road is closed**
- Sometimes `bvify` can't move a goal. Go the other way round:
  - **A goal won't lift:** write its bit-vector version yourself as a `have`, prove it with `bv_tac`, then `natify` it back and use it.
    ```lean
    have h_bv : (bv_equivalent_of_goal) := by bv_tac 32
    natify at h_bv
    simp_scalar at h_bv
    ```
  - **A hypothesis won't lift:** write its bit-vector version as a `have`, and in that proof `natify` the target back to the hypothesis you already have.
- *On screen:* the two routes on the map, drawn as the long way round.

*Animation, slide S5-3*
- The `bvify` ferry line between Nat and BitVec greys out and gets a small *no sailing* mark.
- Route one, "a goal won't lift": on the BitVec shore a `have h_bv` card is written directly, `bv_tac 32` proves it, and the card rides the `natify` ferry back to Nat, where `simp_scalar` tidies it and it meets the goal.
- Route two, "a hypothesis won't lift": the hypothesis stays on Nat. Its BitVec twin is written on the far shore, and inside its proof `natify` points back across to the original. Both routes stay drawn as the long way round.

**S5.4: `natify` and `zmodify`**
- `natify` moves goals from `ZMod`, `Int` or `BitVec` to `Nat`, for example `(x &&& 255).toNat = x % 256`.
- `zmodify` moves them to `ZMod`. It infers the modulus, or you give it: `zmodify to 256`. *(Code-over-material: Appendix A.2.)*
- Use `ZMod` for congruences like `a % n = b % n`, then `ring`. Stay in `Nat` or `Int` for bounds like `a < n`. The Montgomery and Barrett reduction proofs in SymCrypt's verified cryptography split their work exactly this way.
- *On screen:* `(a + b) % 256 = (a % 256 + b % 256) % 256`, moved to `ZMod 256`, closed by `ring`.

*Animation, slide S5-4*
- `natify` example: `(x &&& 255).toNat = x % 256` with *for example* `x = 1000`: both sides read `232`.
- `zmodify to 256` ferries `(a + b) % 256 = (a % 256 + b % 256) % 256` to the ZMod shore. There, concentric `rings` (the video's only use, for arithmetic that goes round) form under the equation, 256 to a turn. The example `a = 200`, `b = 100` lands at `44` on both sides.
- `ring` closes it. On "stay in Nat or Int for bounds", a bound `a < n` stays on the Nat shore, unmoved. SymCrypt's Montgomery and Barrett reductions appear as one caption line.

## S6. Split, and the small tools (~1.6 min) *[`split_conjs`; `fcongr`; `simp_ifs`; `simp_bool_prop`]*

**S6.1: `split_conjs`**
- `split_conjs` breaks a nested conjunction into its parts, however deep: `A ∧ (B ∧ (C ∧ D))` becomes four goals. `split_conjs at h` does it to a hypothesis.
- Its best partner is `split_conjs <;> agrind`: each small goal is easier, so this often works where `agrind` on the whole fails.
- *On screen:* one goal splitting into four.

*Animation, slide S6-1*
- `A ∧ (B ∧ (C ∧ D))` in the goal view, each `∧` drawn as a small hinge pin.
- `split_conjs` pulls the pins one after another, outermost first. The expression comes apart into four segments, and each drops into its own goal card: `A`, `B`, `C`, `D`. A small `4` counts beside them.
- On "its best partner", `<;> agrind` sweeps across the four cards, which tick in turn. `split_conjs` hangs on the split hook.

**S6.2: Three more**
- `simp_ifs` simplifies only the `if`s, and leaves the rest of the goal alone.
- `fcongr` is congruence: to prove `f a b = f a' b'`, prove `a = a'` and `b = b'`. It works at reducible transparency, which keeps Lean from unfolding everything and getting slow. `fcongr 3` limits the depth.
- `simp_bool_prop` is a set of lemmas that tidies booleans and propositions. It's used inside the other simplifiers, with its own attribute. *(Appendix A.4.)*
- *On screen:* each tool's before and after, small.

*Animation, slide S6-2*
- Three mini goal views side by side, each lit in turn as it's named.
  - **simp_ifs:** `if 3 < 5 then a else b + c * d`. Only the `if` is underlined; it rewrites to `a`, and the rest of the line holds perfectly still.
  - **fcongr:** `f a b = f a' b'`. Vertical lines pair `a`/`a'` and `b`/`b'`, and the two pairs drop as two goals. `fcongr 3` is shown with a depth mark of three nested brackets.
  - **simp_bool_prop:** a small set of tidy-ups, `true ∧ P` ⇒ `P`, `¬true` ⇒ `False`, labelled *lemma set*, not a tool.
- `simp_ifs` and `fcongr` hang on rewrite and split; `simp_bool_prop` goes on the shelf as a label only.

## S7. Lean's own tools: use, and avoid (~2 min) *[Lean Builtins Commonly Used]*

**S7.1: `agrind`, not `grind`**
- Lean's `grind` is a strong general prover, but on these goals it tends to pull in too much and blow up. `agrind` is Aeneas's version: it uses only lemmas tagged `@[agrind]` (or `@[agrind =]`). Prefer it.
- When `agrind` fails, try `simp [*]; agrind`. Because of a current issue in `grind`, simplifying with every hypothesis first sometimes gets it through.
- *On screen:* the shelf with `grind` greyed and `agrind` lit; the two-tactic line.

*Animation, slide S7-1*
- The shelf holds `grind`. On "pull in too much", it runs on a goal view: lemma names flood the hypotheses, and the panel ripples under `wave` (the video's only use, for a search going out of control). The goal is still open.
- `agrind` replaces it. Only lemmas carrying a small `@[agrind]` tag are let in, the panel settles flat, and `grind` dims on the shelf while `agrind` lights.
- On "simplifying with every hypothesis first", `simp [*]; agrind` types in as one line.

**S7.2: `simp`, `simp_all`, `tauto`, `decide`**
- `simp_all` simplifies everything, and can throw away a hypothesis you still need. Use `simp` with the lemmas named, or `simp [*]`, which uses every hypothesis without removing any.
- `tauto` closes propositional tautologies. `decide` computes a concrete, finite fact, such as `2^10 = 1024`.
- *On screen:* the shelf filling; a hypothesis vanishing under `simp_all`.

*Animation, slide S7-2*
- The goal view holds three hypotheses. Under `simp_all`, one needed hypothesis, `hb : b < 10`, slides off the panel's top edge and is gone; the goal is left open. Under `simp [*]`, all three hypotheses glow once as they're used and all stay.
- `tauto` closes a small `P ∧ Q → Q ∧ P` with a check.
- `decide`: `2^10 = 1024`. A doubling counter runs 1, 2, 4, 8, … , 1024 in ten ticks, then the equation closes. All three go on the shelf.

**S7.3: Pause: why not `omega`?**
- `h : x.val < 100 ⊢ x.val + 1 ≤ U32.max`.
- *Pause, 4 s.* Answer: `omega` doesn't know what `U32.max` is, the bounds that come with each scalar type, or list lengths. `scalar_tac` does. Keep `omega` out of Aeneas proofs.
- *On screen:* the goal; `omega` crossed out; `scalar_tac` closing it.

*Animation, slide S7-3*
- The goal: `h : x.val < 100 ⊢ x.val + 1 ≤ U32.max`. During the countdown only the goal, the question and the ring show; nothing moves.
- After the ring: as `omega` sees it, `U32.max` shows as a tofu box, a glyph it can't read, and `x.val` has no type tag beside it. `omega` is crossed out on the shelf.
- `scalar_tac` reads the same goal: the box becomes `4294967295`, `x.val` gets its `U32` tag, and the goal closes. One line: *keep `omega` out of Aeneas proofs*.

## S8. Switching lemma sets (~1.5 min) *[Attribute Management; The `#setup_aeneas_simps` Command]*

**S8.1: Per file, on and off**
- Tactics find their lemmas by attribute, and you can change that per file.
  - `attribute [-step] UScalar.cast.step_spec` switches off the general cast spec.
  - `attribute [local step] UScalar.cast_inBounds_spec` switches on a simpler one, for casts that can't overflow.
  - `attribute [local simp] my_custom_lemma` adds a simp lemma.
  - `attribute [local simp_scalar] my_scalar_lemma` and `attribute [local simp_lists] my_list_lemma` feed the two Aeneas simplifiers. *(Code-over-material: Appendix A.3.)*
- Switch in the narrow version when the default spec is more general than this proof needs.
- *On screen:* the attribute lines as switches on the rack.

*Animation, slide S8-1*
- A file tab, `MyProof.lean`, with a dashed boundary for "this file only". Inside it is the step engine's spec slot, holding cards.
- `attribute [-step] UScalar.cast.step_spec`: that card slides out of the slot and greys. `attribute [local step] UScalar.cast_inBounds_spec`: a new card slides into the front of the slot, inside the dashed boundary.
- The last three lines add one card each, to the simp, `simp_scalar` and `simp_lists` slots. Outside the tab, a second file's slot is unchanged, so the switch is local.

**S8.2: A setup line from older files**
- Older proof files start with `#setup_aeneas_simps`. It changes how indexing simplifies:
  - it prefers `l[i]!`, which returns a default out of bounds, over `l[i]`, which needs a bounds proof;
  - it turns `set` into `set!`;
  - it switches off two lemmas that blow up on cryptographic specs.
- At this commit it is deprecated, and warns when used. The default now goes the other way: when `i` is in bounds, `l[i]!` simplifies to `l[i]`.
- *On screen:* the command, with a dim "deprecated" tag; `l[i]!` turning into `l[i]` beside a bounds fact.

*Animation, slide S8-2*
- An older file opens with `#setup_aeneas_simps` at the top. Its three effects list under it: prefer `l[i]!`; `set` ⇒ `set!`; two lemmas off.
- On "deprecated", the command line dims under `brightness` (the video's only use, for a command fading out of use), with a small grey *deprecated* tag.
- Beside it, today's default. `l[i]!` sits in a goal, and a bounds fact `i < l.length` slides in above the rule. The `!` drops off, leaving `l[i]`.

## S9. Close (~0.8 min)

**S9.1: The full rack**
- The rack, full:
  - **peel** with `step`;
  - **solve** with `scalar_tac`, `bv_tac` and `agrind`;
  - **rewrite** with `simp_scalar`, `simp_lists` and `simp_ifs`;
  - **lift** with `bvify`, `natify` and `zmodify`;
  - **split** with `split_conjs` and `fcongr`.
- End line: "Read the goal, then pick the tool made for it."
- *On screen:* the full rack; the end line.

*Animation, slide S9-1*
- The camera pulls back to show the whole rack and the goal view beside it. Each hook holds its tools:
  - peel: `step`;
  - solve: `scalar_tac`, `bv_tac`, `agrind`;
  - rewrite: `simp_scalar`, `simp_lists`, `simp_ifs`;
  - lift: `bvify`, `natify`, `zmodify`;
  - split: `split_conjs`, `fcongr`.
  The shelf holds `simp`, `tauto` and `decide`, with `omega` crossed.
- Callback: the four shores' map, small on the lift hook. Each verb label lights as it's spoken; nothing else moves.
- The end line "Read the goal, then pick the tool made for it." sets under the rack.

---

## Storyboard notes (2026-12-10)

The storyboard is `storyboard/index.html`: 25 scenes in 10 chapters and 132 stills. Each still is a frame of the video itself, one per narration cue plus each scene's end state. The thumbnail is `storyboard/thumbnail.png`.

The Remotion project is `video/`. It was built from the *Pass the Dictionary* kit, with node_modules as an APFS clone.

### Length
- **Script estimate:** 13:13, from the estimator's 14.3 characters a second.
- **Narration:** 9,866 characters. At the real eleven_v4 rate (about 13.5 characters a second) that is about 12:10, so the video should come to about 13:40 with the three 4 s countdowns, chapter bumpers and gaps.
- **Against the outline:** the outline's target was about 16 minutes. The narration came out short. It covers every beat, and is not padded.

### Narration
- **Where it lives:** `video/src/script/p1.mjs` (chapters 0–4) and `p2.mjs` (chapters 5–9). `{cue}` marks are placed on the words the animation blocks name.
- **Spoken forms:** written straight into the narration, from outline Appendix B, and listed in a comment in `script.mjs`. Examples: `scalar_tac` is "scalar tack", `bvify` "B-V-ify", `split_conjs` "split conjunctions", `⦃ r => P ⦄` "such that the result satisfies P".
- **S0202's order:** its five forms are spoken in the code panel's order (plain, `as`, `with`, `*`, `*?`), not in the outline's narration order. The panel and the voice now agree.

### How values are computed
- **`values.ts`** computes every number on screen and asserts it, so a wrong edit stops the bundle. It is a port of `check/check.py`'s example values. The numbers are:
  - `U32.max = 4294967295`;
  - the largest product below 100 × 100, 9801;
  - the append read (index 4 ⇒ `l1[1]` = `'e'`);
  - set and read on five cells;
  - 300 = `100101100`, whose low 8 bits are 44;
  - `1000 &&& 255 = 232 = 1000 % 256`;
  - `(200 + 100) % 256 = 44`;
  - the ten doublings to 1024;
  - the four conjuncts.
- **`check/check.py`** still passes 25/25.
- **Names on screen** were checked against the Aeneas source at 7d2dc39 and the Lean toolchain source in `~/.elan`:
  - spec names: `U32.add_spec`, from the `uscalar` template, plus `Vec.push_spec`, `Vec.index_usize_spec`, `Array.index_usize_spec` and `Array.update_spec`;
  - lemma names: `Nat.add_comm`, `Nat.mul_comm`, `List.length_append`, `List.getElem_set`, `Nat.lt_irrefl`, `Nat.le_refl`, `List.length_set` and `Nat.add_assoc`.

### Shared pieces
- **Copied from Step Until Stuck:** `GoalView.tsx`, `lean.tsx` and `palette.ts`, unchanged; `cmp` confirms they are byte-identical.
- **This video's own** (`motifs.tsx`):
  - `ToolRack`: hooks and a shelf, filled from one `TOOLS` table by scene and cue, so the rack is cumulative across scenes;
  - `Shores` (with `only`) and `MiniShores`;
  - `AreaModel`, `IndexRow`, `BitFrame`, `Question` and `Fx`.
- **`scenes/common.tsx`** places the rack bottom right (`RackCorner`) in most scenes.

### Heavy effects, as placed
| Scene | Effect | What it shows |
|---|---|---|
| S0201 | `starburst` | Rays behind `my_func_spec` as it matches. The effect draws rays and replaces what it wraps, so it sits under the name and fades in half a second. Its colours are dark gold and the panel colour, because a transparent second colour renders as black. |
| S0403 | `rainFall` | Gold rain over the rewrite hook while lemmas are poured in, at opacity 0.35. Eight hand-drawn falling `@[simp_lists] …` tags make the point that the drops are lemmas. |
| S0502 | `tint` | The goal view turns violet as it lands on the BitVec shore. |
| S0504 | `rings` | Concentric rings inside a mod-256 dial, masked to the dial. A hand drawn pointer goes from 200 round to 44. |
| S0701 | `wave` | The `grind` panel ripples as lemmas flood in, and settles flat when `agrind` takes over. |
| S0802 | `brightness` | `#setup_aeneas_simps` dims, to −0.62. |

All six were checked in stills, including mid-effect frames for `starburst`, `rainFall`, `tint`, `rings` and `wave`.

### Changes from the per-slide animations
- **S0101:** the four goal cards stack in one column, with lines from each card's right edge to its hook. Dealt in a row or a grid, they overlapped or their lines crossed the other cards. The `⦃ ⦄` glow is a glow round the whole spec line, not on the braces alone.
- **S0201:**
  - The search list shows only real spec names: `Array.index_usize_spec` replaces the outline's `Array.index_spec`, which doesn't exist at this commit.
  - The goal has no `h` hypothesis, so the precondition `x.val < 100` really is left as a new goal.
- **S0203:** the dagger names carry a type, `r✝ : List U32`. Once the result is named, the remaining dagger hypotheses refer to `r`, as Lean would show them.
- **S0204:**
  - The red curve runs from the cited `f_spec` comment back to the theorem header.
  - After `split`, the cited spec reads `g_spec`, standing for an inner spec, and a green note says "inner spec, not itself".
- **S0301:** the powers-of-ten zoom shows only the tick labels that stay at least 90 px apart, because the early labels piled up at zero.
- **S0303:** the area model sits right of the goal. Its notes ("99 × 99 = 9801", "a product of two unknowns", "one side alone would be linear") sit under `scalar_tac +nonLin`, clear of the rack.
- **S0402:** the cells moved down, so the pipette doesn't cross the question.
- **S0503:** the map shows only the Nat and BitVec shores, which is all both routes use. This leaves room below for route 2.
  - Route 1's card goes from BitVec back to Nat beside the `natify` ferry, rather than on it, so the ferry labels stay readable.
  - Route 2's hypothesis and its BitVec twin sit under their shores, joined by a dashed `natify` arrow.
- **S0602:** `simp_ifs`'s example is written `(if 3 < 5 then a else b) + c * d`, bracketed so it's unambiguous, and rewrites to `a + c * d`.
- **S0702:**
  - simp_all and simp [*] are shown side by side as two goal views.
  - The goal `c < 15` is left open in both: `simp [*]` doesn't prove it.
  - `hb` turns red, then leaves.
- **S0801:** the switched-off cast spec card drops below its slot, inside the file's dashed boundary.
- **S0901:** the pull-back is a scale from 2.1 to 1.35. The opening goal sits closed beside the rack.

### Source or outline issues found
- `Array.index_spec`, in the outline's S2-1 animation list, doesn't exist at 7d2dc39. The array index spec is `Array.index_usize_spec`; the storyboard uses that.
- No other new issues. The outline's Appendix A corrections are followed: `v0` in pause 2, `zmodify to 256`, and `simp_bool_prop` shown as a lemma set.

### Pitfalls found
- `starburst` and `rings` replace or overlay what they wrap, so a transparent colour in `starburst` renders black. Use opaque colours that match the panel.
- The kit has no `tsconfig.json`, so only the bundler catches errors. Rendering a couple of stills is the quickest check.
- Emoji, such as the magnifier, may not render in headless Chrome; draw them as SVG instead.

---

## Video notes (2026-12-10)

**The video.** `out/peel-split-lift.mp4` is 12:54, voiced by Clyde on eleven_v4 (9,890 characters billed). The narration runs 744.0 s, including the three 4 s countdowns in S0303, S0402 and S0703.
- **Real rate:** about 13.5 characters a second (9,866 characters in about 732 s of speech). That is faster than the 12.3 the briefs assumed, and close to the storyboard's 13:40 real-pace estimate.
- **Rendered** at `--concurrency=3` on the first attempt.
- **Alongside it in `out/`:** `chapters.txt`, `peel-split-lift.srt` (245 cues) and `thumbnail.png`.
- **The local player** is `deck/`: the `index.html` from *Logic Plus Control*, retitled *Peel, Split, Lift*, plus `chapters.js`, `video.json`, `captions.vtt`, `thumb.jpg`, and `video.mp4` as a hard link to the MP4.
- **Captions** map the spoken forms back to the written names (`tools/meta.mjs`). For example, "scalar tack" becomes `scalar_tac`, "B-V-ify" becomes `bvify` and "split conjunctions" becomes `split_conjs`.

**Chapters**

| Start | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:35 | What a goal looks like |
| 1:05 | Peel: step |
| 3:07 | Solve and rewrite arithmetic |
| 4:52 | Rewrite lists |
| 6:10 | Lift: the right world |
| 8:46 | Split, and the small tools |
| 9:50 | Lean's own tools |
| 11:20 | Switching lemma sets |
| 12:28 | Close |

**STT check.** It used its own cache, `scratchpad/stt-cache-peel-split-lift.json`, and flagged 8 of 25 scenes (S0301, S0303, S0401, S0502, S0503, S0504, S0703, S0901); the lowest similarity was 0.727. Every flag is the transcriber's spelling:
- digits for spoken numbers;
- tactic names joined up: "Scalartac", "BVFI32", "BVTAC32", "Simplists", "Zmodify";
- "zedify", for the British "Z-ify";
- "Simcrypt".

"Aeneas" transcribes correctly everywhere. In S0303 and S0901, "scalar tack" twice comes back as "scale attack", and "B-V tack" once as "BV attack". This reads as fast speech, not a wrong word: the same voice gives "Scalartac" and "ScalarTac" in S0301 and S0703. No scene was regenerated. A listen to S0303 is worthwhile.

**After voicing.** The storyboard was restilled with the real timing, so it now reads "as voiced". Every scene's end state was checked, and none needed a change. No animation ran past its scene.

**MP4 check.** 34 frames were taken from the MP4 itself and checked in two montages:
- **the three countdowns:** each shows only the goal or cells, the question and the ring;
- **all 25 scene ends:** all correct;
- **one mid-effect frame per heavy effect:** `starburst` (S0201), `rainFall` (S0403), `tint` (S0502, the goal view mid-ferry), `rings` (S0504), `wave` (S0701) and `brightness` (S0802).

Nothing needed fixing.

**Pitfalls.**
- Frame extraction with `npx remotion ffmpeg` takes a few seconds per frame. Running the whole list in one background loop and then montaging works well.
- The kit's `meta.mjs` writes captions word by word, so a multi-word spoken form split across two caption cues won't be mapped back; that is rare here.

---

## Appendix A: Corrections and checks

Code over material, at commit 7d2dc39:

1. **The material's `simp_lists` example is wrong.** It says `List.get (List.set (List.set l i v0) j v1) i` ⇒ `v1` when `i ≠ j`. Reading index `i` after the second write (to `j ≠ i`) gives `v0`; it would be `v1` only if `i = j`. `check/check.py` checks every `i ≠ j` on lists up to length 6. The video shows `v0` and makes it pause beat 2.
2. **`zmodify`'s syntax.** The material writes `zmodify [to 256]`. The tactic's syntax is `"zmodify" optConfig ("to" term)? ("[" … "]")? (location)?` (`Tactic/Conv/ZModify/ZModify.lean`). The modulus goes outside the brackets, `zmodify to 256`; the brackets are for extra lemmas. The video shows `zmodify to 256`.
3. **Attribute names.** The material says to tag lemmas `@[simp_scalar_simps]`, `@[simp_lists_simps]`, `@[bvify_simps]` and `@[natify_simps]`. None of these is registered at this commit. The registered simp sets are:
   - `simp_scalar`, `simp_scalar_safe`, `simp_scalar_hyps_simps`;
   - `simp_lists`, `simp_lists_safe`, `simp_lists_hyps_simps`;
   - `bvify`, `bvify_hyps_simps`;
   - `natify`;
   - `zmodify`, `zmodify_hyps`;
   - `simp_bool_prop`, `simp_bool_prop_hyps_simps`;
   - `simp_ifs`, `simp_ifs_safe`.

   The video uses `simp_scalar` and `simp_lists` (S8.1) and doesn't name the others. The material's description of `simp_scalar` as `simp (discharger := scalar_tac) [simp_bool_prop_simps, simp_scalar_simps]` is kept as "roughly `simp` with `scalar_tac` proving side conditions".
4. **`simp_bool_prop` isn't a standalone tactic** at this commit. It is a simp set (`Tactic/Simp/SimpBoolProp/SimpBoolProp.lean` tags `true_implies`, `Bool.true_and`, `decide_eq_true_eq`, … with `[simp_bool_prop]`), used by the other simplifiers. The video calls it a lemma set.
5. **`#setup_aeneas_simps` is deprecated.** It is still defined, but logs "has been deprecated" (`Tactic/Setup.lean`). What it does matches the material's four points:
   - removes `getElem!_eq_getElem?_getD`, `set!_eq_setIfInBounds` and `getElem!_pos`;
   - removes `List.reduceReplicate` and `Bool.exists_bool`;
   - locally activates the `Inhabited_getElem_eq_getElem!` lemmas and `set_eq_set!`.

   Meanwhile `simp_lists` goes from `getElem!` to `getElem` by default (`attribute [simp_lists] getElem!_pos`). The video says both (S8.2).
6. **Checked against the source, as the material describes them:**
   - `step` with `with`, `as ⟨ … ⟩` and `by` (`Step.lean`), and the warning text "Too many ids provided";
   - `step*`/`step*?`;
   - `progress` as a deprecated alias;
   - `scalar_tac` and `+nonLin`, `simp_scalar`, `simp_lists`, `bvify n … at`, `bv_tac n`, `natify […] at`;
   - `fcongr (num)?`, with `.reducible` transparency in `FCongr.lean`;
   - `split_conjs` (`AeneasMeta/Utils.lean`), `simp_ifs`;
   - `agrind` with `@[agrind]` (`Tactic/Solver/Grind/Init.lean`);
   - `UScalar.cast.step_spec` (generated by `@[step_pure_def]`) and `UScalar.cast_inBounds_spec`;
   - `loop.spec` and `loop.spec_decr_nat`.
7. **Not checkable here:** the `grind` quirk behind `simp [*]; agrind`, and "`grind` calls tend to explode". They are stated as advice, with "currently".
8. **`check/check.py`: 25 checks, all passing.** Every example goal and rewrite above, including:
   - the exhaustive `bvify` check over all byte pairs;
   - 65,536 samples each for the `bv_tac`, `natify` and shift facts;
   - 10,000 cases for the `zmodify` identity;
   - seven animation values: `U32.max = 4294967295`, `300` in binary cropping to `44`, `(['a','b','c'] ++ ['d','e'])[4] = 'e'`, five cells read back `v0`, the ten doublings to `1024`, `(200 + 100) % 256 = 44`, and `1000 &&& 255 = 232`.

## Appendix B: Pronunciation (ElevenLabs)
- Aeneas "uh-NEE-us".
- `scalar_tac` "scalar tack"; `simp_scalar` "simp scalar"; `simp_lists` "simp lists"; `bvify` "B-V-ify"; `bv_tac` "B-V tack"; `natify` "nat-ify"; `zmodify` "Z-mod-ify"; `zify` "Z-ify"; `split_conjs` "split conjunctions"; `fcongr` "F-congruence"; `simp_ifs` "simp ifs"; `simp_bool_prop` "simp bool prop"; `agrind` "A-grind"; `grind` "grind"; `omega` "omega"; `tauto` "tauto"; `decide` "decide".
- `step*` "step star"; `step*?` "step star question".
- `BitVec` "bit-vec"; `ZMod` "Z mod"; `&&&` "bitwise and"; `>>>` "shift right".
- `U8` "U eight", `I128` "I one-twenty-eight", `Usize` "U-size".
- `x✝` "an inaccessible x".

## Appendix C: Build plan
- A Remotion project in `video/`, from the same kit as its sibling video, with the goal view as a shared component (hypotheses, rule, goals; a check as each closes; hypotheses that can slide off, ripple or take a tint).
- Components of this video's own:
  - **ToolRack**, five hooks and a shelf, tools hung by name;
  - **Shores**, four tinted landmasses with labelled dotted ferry lines, and a *no sailing* state;
  - **AreaModel**, a rectangle grown to two given sides, with its area counting up;
  - **IndexRow**, a cell row with index marks and an optional second row under a slice;
  - **BitFrame**, a binary strip with a sliding n-cell frame.
- Fonts: check that JetBrains Mono has `⦃ ⦄`, `✝`, `⟨ ⟩`, `⊢` and `≤` before building.
- Every example goal comes from `check/check.py`. Syntax shown is the syntax the definitions accept (Appendix A.6).

## Appendix D: Decisions
1. Title "Peel, Split, Lift": three of the five things the tools do to a goal.
2. Order by what a tool does, not as the material lists them. Lean built-ins get their own section (S7), as in the material.
3. Overlap with proof strategy (the `step*?` workflow, the recursion pitfall, loop lemmas) is reduced to S2.4's two notes.
4. Deprecated or drifted items are shown as they are today, with one dim tag each (S8.2, and A.2–A.5).
5. Cuts if long, in order: S6.2's `fcongr`; S7.2's `tauto`/`decide`; S5.3's second route. They save about 40 seconds.

## Appendix E: Coverage of the source

| Source section | Where |
|---|---|
| `step` (incl. `step as`, `@[step]`, `step*?` workflow, termination pitfall, loop reasoning) | S2 |
| `scalar_tac` | S3.1, S3.3 |
| `simp_scalar` (and the safety note) | S3.2, S4.3 |
| `simp_lists` | S4 |
| `bvify`, `bv_tac` (incl. reverse lifting, both cases) | S5.2, S5.3 |
| `natify`, `zmodify` | S5.4 |
| `simp_bool_prop`, `simp_ifs`, `fcongr`, `split_conjs` | S6 |
| `agrind`, `omega`, `simp`/`simp_all`, `tauto`, `decide` | S7 |
| The `#setup_aeneas_simps` Command | S8.2 |
| Attribute Management | S8.1 |
