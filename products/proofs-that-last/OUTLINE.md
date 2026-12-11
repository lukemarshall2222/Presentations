# Proofs That Last *(working title)*
### Habits for proofs about Aeneas-generated Lean that survive change, and how verified post-quantum cryptography uses them: a two-part series

*An outline for a presentation of two pages of the Aeneas documentation, from the Aeneas repository at commit 7d2dc39 (2026-12-04):*
- *"Tips, Tricks & Pitfalls" (`documentation/tips-and-tricks.md`), lines 1417–1837 of `material/aeneas-documentation.md`, which becomes Part 1;*
- *"Verifying Cryptographic Code with Aeneas and Lean" (`documentation/crypto-verification.md`), lines 1841–2132, which becomes Part 2.*

*Bracketed headings like [Slice ↔ List interop] name the source's sections, for the builder only. Aeneas claims were checked against the source at the same commit (read-only copy in the scratchpad, `aeneas-src/repo`). The SymCrypt proof files the second page quotes (`Ntt.lean`, `MontReduction.lean`, `BarrettReduction.lean`, `CompressEncode.lean`) are not public under any name tried, so their code is shown as quoted. The arithmetic behind them is checked independently.*

Rendered videos (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two parts, each standalone.**
  - **Part 1, *Before You Unfold*** (~13 min): the habits that keep proofs about generated code short, checkable and alive when the code is regenerated.
  - **Part 2, *Modulo 3329*** (~13 min): how the verified Rust ML-KEM in Microsoft's SymCrypt library was proved, with Montgomery reduction as the worked example.
  - Neither refers to the other, or to any other video. Each opens with a 30-second recap of what Aeneas produces.
- **It never points at its source.** It never says "the documentation", "the guide", "tips and tricks", "this page", "skill file" or any section name. Naming SymCrypt, ML-KEM, FIPS 203, NIST and Microsoft as real things is fine.
- **Repetition is cut down.** About a third of the first page repeats strategy and tactic advice found elsewhere: the recursion trap, truncated subtraction, `simp_all`, `agrind` vs `grind`, reverse lifting, the `step*?` workflow, the tactic table and attribute switches. Part 1 gives that one beat (S9.1, "the short list") and spends its time on what is new. Part 2 keeps only what is specific to cryptography.
- **Reviewed, not run.** Nothing in Aeneas, Charon, Lean or SymCrypt was built or executed. `check/check.py` checks the arithmetic on screen: shifts, the `have` chain, q = 3329, the Montgomery constants and a worked reduction, and the compression modulus. 19 checks, all passing.
- **It shows today's Aeneas.** Where the material has drifted from the code, the screen follows the code. Appendix A lists every case.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each part has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.**
  - Each block is headed `*Animation, slide 1·Sx-y*` or `2·Sx-y*`. Every motion points at what the narration is on: one moving idea per slide, moving only while the narration is on it (`REMOTION_GUIDE.md` §11).
  - During each countdown, only the question and the ring show, and nothing hints at the answer.
  - Every number in an animation comes from `check/check.py` (19 checks) or is the tutorial's real code. Made-up examples are tagged *for example*; invented pictures, *illustration*.
  - **Recurring elements:**
    - **the goal view**, with the same look as in *Step Until Stuck* and *Peel, Split, Lift* (dark panel, muted hypotheses, thin rule, bright goal, a check on close);
    - **Part 1: the tri-fold leaflet**, which opens as the road map (1·S0-2) and folds shut at the close (1·S9-2);
    - **Part 2: the canal**, four basins at falling levels joined by lock gates, one per rung of the spec ladder. It is introduced in 2·S3-1, used in 2·S3-2 and 2·S3-3, and called back in 2·S8-1 and 2·S10-1.
  - **Heavy effects, each used once in its part and for one meaning.** They are disjoint from each other and from *Step Until Stuck*'s and *Peel, Split, Lift*'s sets.
    - Part 1:
      - `sphere`: unfolding inflates the goal (1·S0-1);
      - `cornerPin`: the `if` block lifting out as a helper (1·S2-1);
      - `dropShadow`: a newly stated lemma, a reusable part (1·S3-2);
      - `pageTurn`: a new edition of the generated code (1·S4-1);
      - `levels`: only the over-budget row matters (1·S8-1);
      - `lightLeak`: the closed leaflet, the proof kept (1·S9-2).
    - Part 2:
      - `evolve`: 3328 points forming 13 ranks of 256 (2·S2-1);
      - `halftone`: the printed standard (2·S3-1);
      - `fisheye`: five lines inside a long function (2·S5-1);
      - `lensBlur`: one world in focus at a time (2·S6-1);
      - `pixelate`: ℚ stepping to ℤ (2·S6-3);
      - `contourLines`: compression's quantisation bands (2·S8-1).
  - **First choices that collided with earlier outlines and were replaced:**
    - accordion and balloon (now `sphere`);
    - luggage tag, margin note, hover card, reel and acetate (now token tie lines);
    - scan line, parcel and coupling (now a re-poured slab vs precast blocks);
    - drawer and chute (now tagged columns);
    - puzzle piece, mould and casting, and the warranty seal (now a *no user-serviceable parts* plate);
    - chain links, staples and beads (now a signed logbook);
    - punch card and bookmark (now a scrubber);
    - strings (now dead links);
    - umbrella, lantern and passport (now a boarding pass);
    - squiggle and status bar (now a problems panel);
    - envelope, sleeve, display case and bell jar (now a ziplock bag);
    - gears and plug sockets (now dongles);
    - edge tabs and badge pins (now enamel pins);
    - cancellation strikes (now a husk);
    - pennants, warning triangles and red cards (now review comments);
    - zipper and droplets (now coalescing lines);
    - split-flap board, ticker, sticky notes, magnets and scratch-offs (now one-line diffs);
    - capsule and wax seal (now an ampoule);
    - x-ray, subtitle track, seam, coin and Rosetta stone (now a phrasebook);
    - beads and mosaic (now a parade formation);
    - **the ladder** (34 earlier uses) and bolts (now the canal and its lock gates);
    - one-short sliver and progress bar (now pallets);
    - cascade, lights-out and evaporation (now rinsing to zero);
    - prism and rack focus (now depth planes);
    - trays and pigeonholes (now coat hooks);
    - fountain and staircase (now `pixelate`);
    - switchboard, sockets and radio (now a mail merge);
    - pencil, watermark, vending slots and factory defaults (now place cards);
    - stopwatch and timetable (now a split-times board);
    - buoys and mileposts (now towpath stones).

---

## 0. Production frame

| | Part 1 · *Before You Unfold* | Part 2 · *Modulo 3329* |
|---|---|---|
| **Target runtime** | ≈ 13 min: 10 sections, 21 beats, about 10,500 characters at the real rate of about 13.5 characters a second | ≈ 13 min: 11 sections, 20 beats, about 10,500 characters |
| **Assumed audience** | Knows a little Lean and has written a spec or two about Aeneas code. | Same, plus school algebra. No cryptography assumed: ML-KEM and modular arithmetic are introduced as needed. |
| **Thesis** | Proofs about generated code go wrong in predictable ways: they unfold too much, they hard-code names that change, they bury arithmetic in the middle of a long run of steps, and they grow too slow to check. A few habits prevent each one. Sketch before proving. Search for a lemma instead of unfolding a library definition. Do arithmetic in small named steps. Shape the spec so it type-checks. Know how slices and lists relate. Treat constants like functions. Watch the clock. | Cryptographic code is arithmetic mod a prime, bit tricks and fixed-size arrays, and its correct behaviour is written in a standard. Verifying it means building a ladder of specs from the standard down to the code, one easy rung at a time. Big functions are cut into named pieces with fold theorems. Each piece's proof uses the right world for each fact: bit-vectors for the bit tricks, `ZMod` for congruences, integers for bounds. Montgomery reduction shows all three in one small proof. |
| **One-line answer** | Don't unfold: find the lemma, name the step, shape the spec, watch the clock. | Climb from the standard to the code one rung at a time, and prove each fact in the world where it's easy. |

**Terminology (say each once, where it first appears):**
- **Part 1:**
  - **spec** and `⦃ r => … ⦄`; **`@[step]`**; **unfold**;
  - **fold theorem**;
  - **re-extraction**, said as "regenerating the Lean from the Rust";
  - **dependent postcondition**;
  - **slice**, **coercion**, **`getElem` vs `getElem!`**;
  - **pure** vs **monadic constant**;
  - **heartbeats**.
- **Part 2:**
  - **ML-KEM** (Kyber), **post-quantum**, **key encapsulation**;
  - **FIPS 203**;
  - **q = 3329**;
  - **`ZMod q`**;
  - **Montgomery reduction**, **Barrett reduction**;
  - **NTT** (number-theoretic transform), said once;
  - **compression**;
  - **auxiliary spec**.

### Notation on screen
- **Lean** in mono: generated code in one tone, specs in another, tactics in a third. JetBrains Mono lacks `⦃ ⦄`; draw them as the sibling videos' kit does, two overlapping braces.
- **The goal view** (hypotheses, rule, goal) is the working surface in both parts.
- **Numbers** in Part 2 are always computed (`check/check.py`). `q`, `R = 2^16` and `169` get fixed colours across the part.
- **Never more than about 4 lines of text** besides a code panel or the goal view.
- Mono rules: ⇒ for steps, never ⟹; no `½`; `⟨ ⟩` only where Lean needs it; check `⟷`, `₁₂₃`, `ℚ ℤ ℕ` and `≡` in the font.

### Running examples
- **Part 1:**
  - **Shifts:** `x >>> 4 = x / 2^4`. Example: `1000 >>> 4 = 62`.
  - **The `have` chain:** for `a, b < q`, three facts each closed by `simp_scalar`: `a * b < 2^32`, `(a * b) / q < q`, and `(a * b) % q = a * b - q * ((a * b) / q)`. Checked on 10,000 pairs below 3329.
  - **The `calc` chain:** `a * b % 2^16 = a * b - 2^16 * (a * b / 2^16)`.
  - **The dependent postcondition:**
    - bad: `res.length = n ∧ res[i] = 42`;
    - good: `∃ (hlen : res.length = n), res[i] = 42`.
  - **Slices:** `Slice α` coerces to `List α` (`↑s` is `s.val`). `s[i]` needs `i < s.length`; `s[i]!` uses a default. `Slice.getElem!_Nat_eq : v[i]! = v.val[i]!`.
  - **A monadic constant:**
    - `theorem MyConst_eq : MyConst = ok value := by native_decide`, then
    - `@[step] theorem MyConst : MyConst ⦃ fun res => res = value ⦄ := by rw [MyConst_eq]; simp [WP.spec_ok]`,
    - with `WP.spec_ok (x : α) : spec (ok x) p ↔ p x`.
  - **The proof-time budget:** 3–5 binds, 0.5–2 s; 10–15 binds, 2–10 s; 20 or more, 10–60 s; over 60 s, decompose.
- **Part 2:**
  - **ML-KEM's prime:** `q = 3329`, prime, with `q − 1 = 3328 = 2^8 · 13`.
  - **Montgomery constants:** `R = 2^16`, `NEG_Q_INV_MOD_R = 3327` (since `3329 · 3327 ≡ −1 mod 2^16`), `2^16 mod q = 2285`, and `R⁻¹ mod q = 169`.
  - **The helper `reduce_add_mont_reduce`:**
    - `inv = (a · 3327) mod 2^16`, then `a1 = (a + inv · q) / 2^16`, an exact division;
    - `a1 ≡ a · 169 (mod q)`;
    - worked example (*for example*, computed): `a = 1000` gives `inv = 50200` and `a1 = 2550`, which is `1000 · 169 mod 3329` exactly;
    - the spec's bound `a1 ≤ 4711` holds for every `a < 90,639,617`. That input bound is derived in `check/check.py`; the source names its bound `reduceAddInputBound` without a value, so the video doesn't print one.
  - **Compression modulus:** `Spec.m d` is `2^d` for `d < 12` and `q` for `d = 12`. For example, `Compress₁(x) = 1` exactly for `x` in `[833, 2496]`, about `q/4` to `3q/4`; and `Compress₄(1000) = 5`.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.3, Shift first.** `x >>> 4` in a goal about division. What do you rewrite it to before `simp_scalar`? *(`x / 2^4`, that is `x / 16`, with `Nat.shiftRight_eq_div_pow`.)*
  2. **S5.2, Why won't it type-check?** `res.length = n ∧ res[i] = 42` is rejected. Why? *(`res[i]` needs a proof that `i` is in bounds, and the length fact on the left of `∧` isn't available while the right side is checked. Write `∃ (hlen : res.length = n), res[i] = 42`.)*
  3. **S8.2, Ninety seconds.** A 40-bind function's proof takes 90 s to check. Raise `maxHeartbeats`, or what? *(Decompose: cut it with fold theorems and helper lemmas. Past 60 s, a proof needs restructuring, not more time.)*
- **Part 2:**
  1. **S3.3, Which rung can fail?** Of the four rungs (standard, Lean spec, auxiliary spec, generated code), which one lives in `Result`? *(Only the generated code. Every spec is pure.)*
  2. **S4.2, Why exact?** Why is `a + inv · q` always divisible by `2^16`? *(`inv ≡ a · 3327` and `3327 · q ≡ −1 (mod 2^16)`, so `inv · q ≡ −a`, and `a + inv · q ≡ 0`.)*
  3. **S6.2, Which world?** `a1 ≤ 4711` and `a1 ≡ a · 169 (mod q)`. Which fact goes to `ZMod`, and which stays in the integers? *(The congruence goes to `ZMod`, where `ring` works. The bound stays in `Int`/`Nat` for `scalar_tac`.)*

---

# PART 1 · *Before You Unfold* (~13 min)

## 1·S0. Cold open (~1 min)

**S0.1: The unfold reflex**
- A proof stalls on `Slice.length` or `UScalar.val`. The reflex is to unfold the definition and push through. Three screens of internals later, the proof works today and breaks the next time the Lean is regenerated from the Rust.
- *On screen:* a goal view filling with unfolded library internals, *for example*.

*Animation, slide 1·S0-1*
- The goal view (the shared look) holds one modest goal mentioning `Slice.length s`, *for example*. On "unfold", the name opens into its definition, then that definition's parts open in turn; each unfold adds lines, and the panel bulges outward under `sphere` (this part's only use: unfolding inflates the goal).
- On "regenerated from the Rust", a small file badge in the corner ticks `Lean v1 → v2`; three internal names inside the bulged goal turn red at once, and the bulge holds, now broken.
- End state: an inflated goal view with three red names and the `v2` badge.

**S0.2: Title**
- Title "Before You Unfold"; subtitle "Habits for proofs about Aeneas code".
- Road map: before the proof, during it, and after it.
- *On screen:* the title card; the three stops.

*Animation, slide 1·S0-2*
- The title is printed on the cover of a tri-fold leaflet (this part's recurring element): "Before You Unfold" on the front panel.
- On "road map", the leaflet opens: two side panels swing out to show three panels labelled **before**, **during**, **after**, each with one small glyph (a pencil sketch line, a search field, a clock face).
- End state: the open leaflet, three panels; it stays parked at the top edge, small, as the section index.

## 1·S1. What you are proving about (~0.6 min) *[recap]*

**S1.1: Thirty seconds of Aeneas**
- Aeneas turns safe Rust into pure Lean. Each function returns `Result`, which fails on panic or overflow. A spec `f x ⦃ r => P r ⦄` says it succeeds with an `r` satisfying `P`. Proofs unfold the function and `step` through its calls.
- *On screen:* one Rust line, its Lean, and its spec.

*Animation, slide 1·S1-1*
- A Rust line, `pub fn mul2_add1(x: u32) -> u32 { (x + x) + 1 }`, sits on top. On "pure Lean", its Lean appears beneath, and thin tie lines join token to token: `x + x` to `let i ← x + x`, `+ 1` to `i + 1#u32`, the return type to `Result U32`.
- On "a spec", a bracket draws under the Lean and the spec `mul2_add1 x ⦃ r => … ⦄` is written in it, *for example*; on "step", a small cursor ticks down the Lean's two binds.
- End state: Rust, Lean and spec stacked, tie lines dimmed.

## 1·S2. Before the proof (~1.4 min) *[Before Starting a Proof]*

**S2.1: Sketch it in words**
- Before touching tactics, write the argument as a comment: the key steps, the invariants of any loops, and the main reason it's true.
- If a piece of the function has its own clean spec, cut it out. In particular, an `if` or `match` in the middle of a long body is often worth its own helper, joined back with a fold theorem.
- *On screen:* a comment block sketching a proof, *for example*; an `if` block lifting out into a helper.

*Animation, slide 1·S2-1*
- A comment block writes itself as a proof sketch, *for example*: `-- 1. the loop keeps i ≤ len`, `-- 2. cells before i unchanged`, `-- 3. measure len - i falls`. Each line appears on the word that names it (key steps, invariants, main reason).
- On "an `if` … worth its own helper", a dotted cut line traces round the `if … then … else` block in a long body, like a coupon. The block lifts out under `cornerPin` (this part's only use), tilting in perspective as it leaves the page, and lands flat on its own card titled `helper`.
- End state: the sketch on the left; the body with a neat gap and a `helper a` call; the helper card on the right.

**S2.2: Small goals, not one big term**
- Don't close a goal with one huge `exact ⟨ …, fun x => by …, fun y => by … ⟩`. Each edit makes the editor re-check the whole term. Instead, `refine ⟨ …, ?_, ?_ ⟩` or `apply` to leave separate goals, and prove each in its own `·` block.
- *On screen:* the one-term `exact`, then the same proof as `refine` with focus blocks.

*Animation, slide 1·S2-2*
- The big `exact ⟨ …, fun x => by …, fun y => by … ⟩` is drawn as one monolithic grey slab spanning the panel. On "each edit", a caret types one character in its middle, and the whole slab re-pours: a fill sweeps it end to end, with a re-check timer counting up over all of it.
- On "`refine ⟨ …, ?_, ?_ ⟩`", the slab splits into three precast blocks with visible joints, each now a `·` focus block. The same one-character edit re-pours only the block it's in, and the timer counts only that block.
- End state: three blocks, one freshly poured.

## 1·S3. During the proof: find, don't unfold (~2.2 min) *[Loop Translation; Standard Library: Don't Unfold, Find Lemmas; Proof style; Structuring non-linear arithmetic]*

**S3.1: Choose the loop translation**
- Aeneas can turn a Rust loop into a recursive Lean function, proved with `termination_by` and `unfold` plus `step`; or into a `loop` combinator, proved with `loop.spec_decr_nat`.
- The combinator's proof support is younger: fewer lemmas, less automation. So for a project with proofs, pass `-loops-to-rec`, which always makes loops recursive.
- Without either option, Aeneas chooses loop by loop. *(Appendix A.1.)*
- *On screen:* one Rust loop branching into its two Lean shapes; the flag under the recursive one.

*Animation, slide 1·S3-1*
- One Rust `while` loop sits at the top. On "recursive Lean function", a column appears on the left: `def f_loop … := … f_loop …` with `termination_by` at its foot. On "`loop` combinator", a column appears on the right: `loop (fun s => … .cont … .done …) x`.
- Under each column a small fill bar labelled *lemmas and automation*: the left fills high, the right fills low, on "younger".
- On "`-loops-to-rec`", the flag drops in as a label onto the left column. On "chooses loop by loop", three small loop icons beneath each flip a tag in turn, `rec`, `loop`, `rec`, with no flag set.
- End state: two columns, the flag on the left, three tagged icons.

**S3.2: Stop, search, state**
- In the middle of a proof you should never need to unfold a library definition: slices, arrays, scalars, iterators, `core.*`. If you're about to, that's a sign a lemma is missing.
- **Stop.** **Search** the library, by name and by attribute. If it isn't there, **state** the lemma you need and prove it once. Make it `private`, or put it in a local `section`, if it's specific to your proof; propose it upstream if it's general.
- The same goes for your own helper definitions. If a big proof keeps unfolding them, add bridging lemmas instead.
- *On screen:* the three words; a missing lemma stated as a one-liner.

*Animation, slide 1·S3-2*
- A goal mentions `UScalar.val`. Its library definition sits behind a small plate reading *no user-serviceable parts*; on "the reflex", a screwdriver cursor hovers at the plate, and on "a sign a lemma is missing" it stops.
- **Stop** stamps a thin bar across the plate. **Search** runs a line of hits along a short result list, *for example*, which ends empty. **State** writes a one-line lemma, *for example* `theorem val_lt_max (x : U32) : x.val ≤ U32.max`, which lifts off the page under `dropShadow` (this part's only use: a new, reusable part).
- On "your own helper definitions", the same plate appears on a project helper, and a small bridging-lemma card slides in beside it.
- End state: two plates intact, two lemma cards in front of them.

**S3.3: Pause: shift first**
- `x >>> 4` sits in a goal about division. What do you rewrite it to before `simp_scalar`?
- *Pause, 4 s.* Answer: `x / 2^4`, with `Nat.shiftRight_eq_div_pow`; for left shifts, `Nat.shiftLeft_eq_mul_pow`. Do it early. For example, `1000 >>> 4 = 62 = 1000 / 16`.

*Animation, slide 1·S3-3*
- Countdown: the question card ("`x >>> 4` in a goal about division: rewrite it to what?") and the ring only. Nothing moves.
- After the ring: `1000` appears as a 16-cell bit row (binary 1111101000). On "`x / 2^4`", the row slides right four places, and the four low bits drop off the edge one by one; the row now reads 62. Beside it, `1000 / 16 = 62` (checked).
- The lemma name `Nat.shiftRight_eq_div_pow` types under the row; `Nat.shiftLeft_eq_mul_pow` follows in grey. End state: row, equation, the two lemma names.

**S3.4: Arithmetic in named steps**
- Multi-step arithmetic (modulo, division, shifts) goes best as a chain of small facts, each closed by `simp_scalar`:
  ```lean
  have h1 : a * b < 2^32 := by simp_scalar
  have h2 : (a * b) / q < q := by simp_scalar
  have h3 : (a * b) % q = a * b - q * ((a * b) / q) := by simp_scalar
  simp only [h3]; simp_scalar
  ```
  or as a `calc` block when it's one equation after another.
- If a step won't close, give `simp_scalar` the lemma it needs, or prove the lemma first.
- If a piece of arithmetic is hard, especially in the middle of a long run of steps, move it into its own lemma, where its context is small.
- `step* n` runs exactly `n` steps (each a `step` or a `split`) and stops, so you can work at that exact point.
- *On screen:* the three-`have` chain building line by line; `step* 3` stopping a run partway.

*Animation, slide 1·S3-4*
- A logbook page with ruled lines. Each `have` is written as one log entry on its cue (`h1`, `h2`, `h3`), and `simp_scalar` signs it in the margin with a short ✓ as each closes. The last line, `simp only [h3]; simp_scalar`, is logged and signed.
- On "or as a `calc` block", the page's right half shows the `calc` form, its two `_ =` lines aligned.
- On "`step* n`", a media scrubber runs under a strip of seven step markers. On `step* 3` the playhead stops after the third marker, and the goal view shows that point.
- End state: the signed log, the `calc`, the paused scrubber.

## 1·S4. Proofs that survive regeneration (~1 min) *[Proof style: maintainability]*

**S4.1: Don't hard-code the generated names**
- The generated Lean isn't stable: regenerate it from the Rust and names change. A proof full of `simp only [ … ]` lists of generated-code lemmas will break. In implementation proofs, prefer `simp [*]`, `agrind` or a targeted rewrite. Big `simp only` lists are fine in proofs about pure specs, whose definitions don't move.
- And when Lean warns that a simp argument is unused, delete it.
- *On screen:* a long `simp only` over generated names, then the same step as `simp [*]`.

*Animation, slide 1·S4-1*
- A page of generated Lean shows names like `i2`, `i3`, `index_mut_back`. A proof card beside it has `simp only [i2_eq, i3_eq, foo_loop_eq, …]`, and each name in the list is underlined as a live link to the page.
- On "regenerate it from the Rust", the page turns under `pageTurn` (this part's only use: a new edition of the generated code). On the new page some names differ (`i2` is now `i4`), and the matching links in the proof turn into dead links: grey, struck, with a small broken-link mark.
- On "prefer `simp [*]`", the list collapses to `simp [*]`, which has no links to break. On "delete it", an unused argument fades out of a short `simp only`.
- End state: the new page; the proof with `simp [*]`.

## 1·S5. Specs that type-check (~1 min) *[Dependent postconditions with ∃]*

**S5.1: The bound has to come first**
- A postcondition that indexes a result needs to know the index is in bounds while it's being checked.
- *On screen:* the two versions, bad and good.

*Animation, slide 1·S5-1*
- The bad line `res.length = n ∧ res[i] = 42`. As Lean checks it left to right, a reading cursor passes `res.length = n`, crosses `∧`, and reaches `res[i]`, where a small gate asks for a boarding pass, *a proof `i < res.length`*. None is in hand.
- On "the bound has to come first", the good line writes below: `∃ (hlen : res.length = n), res[i] = 42`. The cursor reads `hlen`, picks up a boarding pass stamped `hlen`, and passes the gate at `res[i]`.
- End state: both lines, the bad one with its closed gate, the good one with its gate open.

**S5.2: Pause: why won't it type-check?**
- `res.length = n ∧ res[i] = 42` is rejected. Why?
- *Pause, 4 s.* Answer: `res[i]` needs a proof that `i < res.length`, and the left side of `∧` isn't in scope while the right side is checked. Write `∃ (hlen : res.length = n), res[i] = 42`; the proof `hlen` is then available inside.

*Animation, slide 1·S5-2*
- Countdown: the question ("`res.length = n ∧ res[i] = 42` is rejected. Why?") and the ring only.
- After the ring: a problems panel under the code lists one error, `failed to prove index is valid`, *for example*. The line rewrites into the `∃ (hlen : …)` form, and the panel's count drops from 1 to 0, its one row clearing.
- End state: the good line; an empty problems panel.

## 1·S6. Slices and lists (~1.6 min) *[Slice ↔ List interop; Array access with `getElem!`]*

**S6.1: A slice is a list underneath**
- An Aeneas `Slice α` is a list with a length bound. It coerces to `List α`: `↑s` is `s.val`. Indexing a slice with `s[i]` is list indexing on `s.val`, through an instance marked reducible.
- *On screen:* a slice as a list in a box; `↑s` opening the box.

*Animation, slide 1·S6-1*
- `s : Slice U8` is drawn as a list of byte cells inside a ziplock bag, with its length bound written on the bag's label strip, *for example* `length ≤ Usize.max`.
- On "`↑s` is `s.val`", the zip opens and the list slides out, now labelled `List U8`. On "through an instance marked reducible", the bag turns transparent and an `s[i]` probe reaches straight through it to the list's `i`-th cell.
- End state: an open, see-through bag, the list beside it.

**S6.2: Two ways to index**
- `s[i]` needs a proof `i < s.length`; `s[i]!` doesn't, and returns a default value out of bounds. They are different instances and don't unify, so a goal written with one and a hypothesis with the other won't match.
- Today the simplifiers go from `s[i]!` to `s[i]` whenever `i` is known to be in bounds. When you must bridge by hand:
  - `Slice.getElem!_Nat_eq` says `s[i]! = s.val[i]!`;
  - `List.Inhabited_getElem_eq_getElem!` turns a list's `l[i]` into `l[i]!` given the bound.
- An error saying it expected `List`'s `getElem` but got `Slice`'s means Lean didn't see through the slice. `simp`, or one of these two lemmas, fixes it.
- *On screen:* `s[i]` and `s[i]!` side by side; the two bridging lemmas; the error message, *for example*. *(Code-over-material: Appendix A.2.)*

*Animation, slide 1·S6-2*
- Two connectors of different standards: `s[i]` with a small key tab (it needs the bound proof), `s[i]!` with a spare cell clipped to it (the default). A hypothesis written with one and a goal written with the other try to meet, and the connectors don't fit.
- On "bridge by hand", two dongles appear: `Slice.getElem!_Nat_eq` (s[i]! to s.val[i]!) and `List.Inhabited_getElem_eq_getElem!`. Each is clipped between the mismatched shapes, and they connect.
- On "an error saying…", the type-mismatch message shows in one line, *for example*; on "`simp`", it fades. A small direction arrow `s[i]! → s[i]` (today's default, when in bounds) sits in the corner.
- End state: both connectors joined through the dongles.

## 1·S7. Constants (~1 min) *[Reasoning About Constants and Globals]*

**S7.1: Pure constants**
- A Rust constant that Aeneas translates as a plain value should be told to the automation. Tag its value lemma for `simp`, `agrind` and `scalar_tac`, and for `bvify` if it's used in bit tricks.
- *On screen:* a `Q.val = 3329` lemma with its tags. The full form appears in Part 2.

*Animation, slide 1·S7-1*
- The lemma card `theorem Q_val : Q.val = 3329 := by decide`. On "tell the automation", four enamel pins fix to its top edge one at a time, `simp`, `agrind`, `scalar_tac`, `bvify`, each in its tactic's colour.
- End state: the card with its four pins.

**S7.2: Monadic constants**
- A constant that lives in `Result` is treated like a function, in two theorems.
  - First, compute it: `theorem MyConst_eq : MyConst = ok value := by native_decide`.
  - Then give `step` a spec: `@[step] theorem MyConst : MyConst ⦃ fun res => res = value ⦄ := by rw [MyConst_eq]; simp [WP.spec_ok]`.
- The key lemma is `WP.spec_ok`: a spec about `ok x` is just the postcondition of `x`. After that, `step` handles the constant like any call.
- *On screen:* the two theorems; `WP.spec_ok` as a one-line card.

*Animation, slide 1·S7-2*
- `MyConst : Result U32` is drawn as a nut in its shell. The first theorem appears; on "compute it", `native_decide` cracks the shell and shows `ok value` inside.
- The second theorem appears. On "`WP.spec_ok`", the one-line card `spec (ok x) p ↔ p x` shows the husk `spec (ok ·)` falling away from both sides, leaving `p x`.
- On "like any call", a tiny goal view shows `let c ← MyConst` peeled by one `step`.
- End state: the two theorems, the bare kernel `p x`, and the one-step goal view.

## 1·S8. After the proof: watch the clock (~1.4 min) *[Debugging; Performance Tips; Proof Time Budget]*

**S8.1: A budget**
- A rough guide to how long a proof should take to check:

  | Function | Should check in | If over |
  |---|---|---|
  | 3–5 binds | 0.5–2 s | |
  | 10–15 binds | 2–10 s | |
  | 20 or more | 10–60 s | consider splitting it up |
  | anything over 60 s | | split it up: fold theorems, helper lemmas |

- Red flags:
  - more than about 25 `step`s in a row;
  - deeply nested quantifiers in the spec;
  - `grind` instead of `agrind`;
  - large `simp` calls with many hypotheses;
  - `simp_all` in a big function.
- To see what a tactic is doing, turn on its trace: `set_option trace.Step true`, or `trace.ScalarTac`. *(Appendix A.3.)*
- *On screen:* the budget table; the five red flags; the two trace lines.

*Animation, slide 1·S8-1*
- The budget table builds row by row as horizontal time bars against a vertical 60 s line. On "anything over 60 s", `levels` (this part's only use) crushes every within-budget row to flat grey and keeps only the over-budget bar at full contrast: only that row matters.
- On "red flags", five red review comments attach down the margin of a proof card, *for example*, one per flag. Each points at a line: a run of 25 `step`s, a nested `∀ ∃ ∀`, `grind`, a long `simp [h1, …, h9]`, `simp_all`.
- On "turn on its trace", `set_option trace.Step true` types, and three indented trace lines unroll beneath it, *for example*.
- End state: the table, five comments, the trace.

**S8.2: Pause: ninety seconds**
- A 40-bind function's proof takes 90 seconds. Raise `maxHeartbeats`, or what?
- *Pause, 4 s.* Answer: split it up, with fold theorems and helper lemmas. `maxHeartbeats` and `maxRecDepth` are escape hatches for one theorem, set with `set_option … in`. If a proof needs over a million heartbeats, it needs restructuring, not more time.

*Animation, slide 1·S8-2*
- Countdown: the question ("40 binds, 90 seconds: raise `maxHeartbeats`, or what?") and the ring only.
- After the ring: a single 90 s bar crosses the 60 s line. On "split it up", it splits into four shorter bars, three helpers and a main proof, each under the line, joined by small fold-theorem links.
- On "escape hatches", `set_option maxHeartbeats … in` appears dimmed and small, scoped to one theorem; on "over a million", a `1,000,000` marker shows in red on a heartbeat axis.
- End state: four short bars, the dimmed escape hatch.

**S8.3: Then make it shorter**
- When it works, shorten it. Can two `simp`s merge? Can a step go? Can `step*` do more, given one more registered lemma? Shorter proofs check faster and break less.
- *On screen:* the three questions.

*Animation, slide 1·S8-3*
- A finished proof with two adjacent `simp` calls. On "can two `simp`s merge?", the two lines coalesce into one, their argument lists merging without duplicates.
- On "can a step go?", one redundant line fades out. On "one more registered lemma", `step*` absorbs two following lines into itself.
- End state: a visibly shorter proof; a line count beside it ticks down, *for example* `9 → 5`.

## 1·S9. The short list, and close (~1 min) *[Common Pitfalls; Tactic Selection Quick Guide; Quick Reference: Attribute Tags]*

**S9.1: Five things that bite**
- The usual suspects, in one breath:
  - `unfold; step` on a function that starts with a `match` gives a termination error, so split first;
  - `Nat` subtraction stops at zero, so `3 - 5 = 0`;
  - `simp_all` can delete a hypothesis you need, so use `simp [*]`;
  - when `agrind` fails, try `simp [*]; agrind`;
  - `grind` can explode where `agrind` won't, and `omega` doesn't know Rust's integer types.
- *On screen:* five one-line cards, dealt quickly.

*Animation, slide 1·S9-1*
- Five one-line diffs stack quickly, each a red `-` line and a green `+` line:
  1. `- unfold f; step` / `+ unfold f; split · step`;
  2. `- r = n - 1` / `+ r + 1 = n`;
  3. `- simp_all` / `+ simp [*]`;
  4. `- agrind` / `+ simp [*]; agrind`;
  5. `- omega` / `+ scalar_tac`.
- Each diff appears on its spoken clause; nothing else moves.
- End state: the five diffs.

**S9.2: Close**
- End line: "Don't unfold: find the lemma, name the step, shape the spec, watch the clock."
- *On screen:* the end line.

*Animation, slide 1·S9-2*
- Callback of the tri-fold leaflet: its three panels fold shut, and the end line is printed on its back panel.
- As it closes, a warm `lightLeak` (this part's only use) passes once across the folded leaflet: the proof done, and kept.
- End state: the closed leaflet with the end line.

---

# PART 2 · *Modulo 3329* (~13 min)

## 2·S0. Cold open (~1.2 min) *[Overview]*

**S0.1: Keys for after quantum computers**
- ML-KEM, standardised by NIST as FIPS 203 and also known as Kyber, is a post-quantum key encapsulation mechanism: a way to agree a secret key that should survive quantum computers. Microsoft's SymCrypt library has an implementation in Rust, and that implementation has been verified with Aeneas and Lean.
- *On screen:* the name ML-KEM, "FIPS 203", and a Rust file feeding into a Lean proof.

*Animation, slide 2·S0-1*
- A small key is sealed into a glass ampoule labelled **ML-KEM**; on "FIPS 203", a standard's spine label appears beside it.
- On "post-quantum", a faint lattice of dots appears behind the ampoule, tagged *illustration*. On "verified with Aeneas and Lean", a Rust file icon slides right into a Lean file icon, and a small ✓ forms between them.
- End state: the ampoule, the label, Rust → Lean ✓.

**S0.2: Title**
- Title "Modulo 3329"; subtitle "Verifying cryptographic Rust with Aeneas".
- *On screen:* the title over the number 3329.

*Animation, slide 2·S0-2*
- The title "Modulo 3329" sets in large type. The four digits `3 3 2 9` arrive one at a time on the beat of "thirty-three twenty-nine" and lock in the prime's fixed colour (used for `q` all part).
- The subtitle fades in beneath. End state: the title card.

## 2·S1. Why this code is hard (~1.2 min) *[Overview]*

**S1.1: Thirty seconds of Aeneas**
- Aeneas turns Rust into pure Lean, in which every function returns `Result`. A spec says a function succeeds with a result that satisfies a property. Proofs `step` through the calls.
- *On screen:* one Rust line, its Lean, and its spec.

*Animation, slide 2·S1-1*
- A three-page pocket phrasebook opens flat. Page 1 shows the Rust line `x + y`; page 2 its Lean, `let z ← x + y`; page 3 the spec as the phrase's meaning, `⦃ z => z.val = x.val + y.val ⦄`.
- Each page turns in on its word ("Rust", "Lean", "spec"); on "step through the calls", a small cursor ticks the Lean page's arrow.
- End state: the three pages side by side.

**S1.2: Five difficulties**
- Cryptographic code is:
  - modular arithmetic: polynomials with coefficients mod a prime;
  - bit tricks: shifts, masks, bitwise and/or;
  - fixed-size arrays indexed by computed values;
  - long inline computations, written for speed;
  - and its meaning lives in a standard, far from the code.
- *On screen:* the five, each with a one-line example from ML-KEM: `ZMod 3329`, `&&& 0xFFFF`, `Array U32 256`, …

*Animation, slide 2·S1-2*
- A field-guide page of five specimen plates, each a captioned box drawn as a museum-style plate: `ZMod 3329` (modular arithmetic), `x &&& 0xFFFF` and `>>> 16` (bit tricks), `Array U32 256` (fixed arrays), a long run of `let … ←` lines (inline speed), and a thick standard document (meaning in a standard).
- Plates fill in order with the narration, one per difficulty.
- End state: the five plates.

## 2·S2. The prime (~0.8 min)

**S2.1: q = 3329**
- ML-KEM works modulo `q = 3329`, a prime. `q − 1 = 3328 = 2^8 · 13`, which is what lets 256-coefficient polynomials be multiplied fast with a number-theoretic transform. Polynomials are 256 numbers mod q.
- *On screen:* 3329, its factorisation of `q − 1`, and a row of 256 slots.

*Animation, slide 2·S2-1*
- `3329` with "prime" beneath. On "`q − 1 = 3328`", 3328 points appear scattered, then `evolve` (this part's only use) grows them into formation: 13 ranks of 256, a parade square, as `2^8 · 13` writes beside it (checked: 13 × 256 = 3328).
- On "polynomials are 256 numbers mod q", one rank detaches and becomes a row of 256 slots, each holding a number below 3329, *for example*.
- End state: the formation, faint, behind the 256-slot row.

## 2·S3. A ladder of specs (~2 min) *[The Multi-Level Verification Pipeline; CompressEncode]*

**S3.1: Four rungs**
- `Nist spec ⟷₁ Lean spec ⟷₂ Auxiliary spec ⟷₃ Aeneas translation`:
  - the standard's mathematics, written in Lean;
  - a direct Lean reading of it, which is pure; it may use `do` notation through the `Id` monad, but never `Result`;
  - an auxiliary spec, still pure, but shaped like the code, with its loops, indexing and bit-packing;
  - the generated code, in `Result`.
- *On screen:* the four rungs as four basins of a canal, with the standard highest and the code lowest.

*Animation, slide 2·S3-1*
- This part's recurring element, the canal: four basins at falling water levels, joined by lock gates, drawn left to right from high to low.
- Each basin fills with its rung on its cue:
  - **the standard** at the top, a page under `halftone` (this part's only use: the printed standard);
  - **Lean spec**, tagged *pure · `Id`*;
  - **auxiliary spec**, tagged *pure · shaped like the code*;
  - **generated code** at the bottom, tagged *`Result`*.
- End state: four basins, gates closed.

**S3.2: One rung at a time**
- Prove each link separately; each is easy because neighbours look alike. SymCrypt's compression-and-encoding proof writes the ladder in a comment at the top of its file, naming the definition on each rung and the theorem for each link. Its proofs come in pairs: `compress_coeff.spec_aux` (code to auxiliary spec), then `compress_coeff.spec` (code to Lean spec, using the first).
- The lesson: never bridge the standard and the generated code in a single theorem.
- *On screen:* the file's header comment, as quoted; the `spec_aux` / `spec` pair.

*Animation, slide 2·S3-2*
- A small boat (the proof) sits in the bottom basin. On "one rung at a time", the first lock gate opens, the water levels between two basins equalise, and the boat moves up one basin. The gate is labelled with its theorem, `spec_aux` (code to auxiliary spec).
- The next gate opens on `spec` (to the Lean spec, using the first). The quoted header comment appears in a panel above, its two `⟷` links lighting as their gates open.
- On "never bridge … in a single theorem", a ghost boat tries to jump straight from the bottom to the top basin and falls back.
- End state: the boat two basins up, the header panel above.

**S3.3: Pause: which rung can fail?**
- Of the four rungs, which one lives in `Result`?
- *Pause, 4 s.* Answer: only the generated code. Every spec is pure.

*Animation, slide 2·S3-3*
- Countdown: the question ("Which rung lives in `Result`?") over the canal with all basins the same grey. Only the ring moves.
- After the ring: the bottom basin's water turns the `Result` colour, with a small spillway marked `fail` at its side; the three upper basins stay clear, each tagged *pure*.
- End state: the canal with one coloured basin.

## 2·S4. Montgomery reduction, the arithmetic (~2 min)

**S4.1: Dividing by 2^16 instead of q**
- Reducing mod q needs a division, which is slow. Montgomery reduction replaces it with a multiply, a mask and a shift by 16. The price: the result is `a · R⁻¹ mod q`, where `R = 2^16`.
- The constants:
  - `NEG_Q_INV_MOD_R = 3327`, because `3329 · 3327 ≡ −1 (mod 2^16)`;
  - and `R⁻¹ mod q = 169`.
- *On screen:* `inv = (a · 3327) mod 2^16`, then `a1 = (a + inv · q) / 2^16`; the two facts about 3327 and 169.

*Animation, slide 2·S4-1*
- `a` enters a 32-cell register. On "multiply, a mask", `a · 3327` fills it; the low 16 cells stay bright and the high 16 dim (the mask). That's `inv`. On "a shift by 16", the register's divider line between the halves glows.
- On "the constants", a warehouse floor shows 169 full pallets of 65,536 boxes; the last pallet is one box short. The caption reads `3329 · 3327 = 11,075,583 = 169 · 65,536 − 1` (checked).
- On "and `R⁻¹ mod q = 169`", the same `169` lifts from the pallet count and lands in the second fact, in its fixed colour.
- End state: register, pallets, both facts.

**S4.2: Pause: why exact?**
- Why is `a + inv · q` always divisible by `2^16`?
- *Pause, 4 s.* Answer: `inv ≡ a · 3327` and `3327 · q ≡ −1 (mod 2^16)`, so `inv · q ≡ −a`, and `a + inv · q ≡ 0`. The low 16 bits cancel.
- *On screen:* the worked example, *for example* and computed: `a = 1000` gives `inv = 50200`, then `a1 = 2550`, and `1000 · 169 mod 3329` is 2550.

*Animation, slide 2·S4-2*
- Countdown: the question ("Why is `a + inv · q` always divisible by `2^16`?") and the ring only.
- After the ring: in the register, `a + inv · q` is added, and the low 16 cells rinse to `0` from right to left while the high half keeps its value. The congruence chain `inv · q ≡ −a`, `a + inv · q ≡ 0` writes beside it.
- Worked example, *for example* and computed: `a = 1000`, then `inv = 50200`, then the low half zero, then `a1 = 2550`. A check line follows: `1000 · 169 mod 3329 = 2550`.
- End state: the zeroed register and the example.

## 2·S5. Cut out the reduction (~1.6 min) *[Function Decomposition for Tractability; Ntt.lean]*

**S5.1: Helper and fold**
- In SymCrypt's NTT code those five operations sit inline in a long function. The proof names them as a helper, then proves a fold theorem: the inline five, then anything, equals the helper, then the same thing. Three facts prove it: binds re-associate, a bind on `ok` passes its value on, and `pure` is `ok`.
- *On screen:* the helper, as quoted:
  ```lean
  private def reduce_add_mont_reduce (a : U32) : Result U32 := do
    let i2 ← lift (core.num.U32.wrapping_mul a ntt.NEG_Q_INV_MOD_R)
    let inv ← lift (i2 &&& ntt.RMASK)
    let i3 ← inv * ntt.Q
    let i4 ← a + i3
    let a1 ← i4 >>> ntt.RLOG2
    pure a1
  ```
  Then `simp only [reduce_add_mont_reduce, bind_assoc_eq, bind_tc_ok, pure]`.

*Animation, slide 2·S5-1*
- A long NTT function scrolls past as a column of binds. On "five operations sit inline", `fisheye` (this part's only use) centres on the five Montgomery lines: they swell readable while the rest of the long function compresses toward the edges.
- On "names them as a helper", the five lines slide out into a cassette labelled `reduce_add_mont_reduce`. On "a fold theorem", the cassette slots back in where the lines were, and the three lemmas `bind_assoc_eq`, `bind_tc_ok` and `pure` light on the `simp only` line.
- End state: the function, unwarped, with a cassette in place of five lines.

**S5.2: Its spec**
- The helper gets a local `step` spec. If the input is below a bound, the output is at most 4711 (in the spec, `reduceAddStepBound`), and as numbers mod q it equals `a · 169`:
  ```lean
  @[local step]
  theorem reduce_add_mont_reduce_spec (a : U32) (h1 : a.val ≤ reduceAddInputBound) :
    reduce_add_mont_reduce a ⦃ a1 =>
      a1.val ≤ reduceAddStepBound ∧
      (a1.val : Spec.Zq) = (a.val : Spec.Zq) * 169 ⦄
  ```
- In the main proof, `simp only [fold_reduce_add_mont_reduce]` swaps the inline code for the helper, and one `step` uses this spec.
- *On screen:* the spec, with `169` in its fixed colour.

*Animation, slide 2·S5-2*
- Callback of the cassette: its spine label is written as the spec, `a1.val ≤ 4711 ∧ (a1 : Zq) = a · 169`, with `169` in its fixed colour.
- On "`@[local step]`", a small *local* stamp marks the cassette's case. On "one `step` uses this spec", the main proof's goal view takes the cassette as a single bind, and one `step` peels it.
- End state: the labelled cassette; the goal view one step on.

## 2·S6. One proof, three worlds (~2 min) *[Proof Patterns in Crypto; Modular Arithmetic Strategy; Bit-Vector Reasoning]*

**S6.1: Step, name, then three facts**
- The proof unfolds the helper and steps through its five operations, naming each result: `let* ⟨ amul, amul_post ⟩ ← core.num.U32.wrapping_mul.step_spec`, and so on, through `U32.ShiftRight_spec`. Then it proves three facts, each in its own world:
  - **bit-vectors:** `a1.val = (a.val + inv.val * Q.val) / 2^16`, by `bv_tac 32`;
  - **congruence:** `a1 ≡ a · 169 (mod q)`, from a general Montgomery lemma, moved into the integers with `zify` and closed by `simp`;
  - **bound:** `a1 ≤ 4711`, by `scalar_tac`.
- *On screen:* the proof's skeleton as quoted, with its three `have`s; each `have` tagged with its world.

*Animation, slide 2·S6-1*
- Five `let* ⟨ … ⟩ ← …` lines type in, each with its names in the left margin (`amul`, `inv`, `invq`, `ainvq`, `a1`).
- The three `have`s sit on three depth planes, near to far, each tagged with its world: **bit-vectors**, **ZMod / integers**, **bound**. `lensBlur` (this part's only use) racks focus from one plane to the next on its cue, keeping only the current fact sharp.
- End state: all three planes in focus together, each with its tactic (`bv_tac 32`, `zify; simp`, `scalar_tac`).

**S6.2: Pause: which world?**
- `a1 ≤ 4711` and `a1 ≡ a · 169 (mod q)`. Which fact goes to `ZMod`, and which stays in the integers?
- *Pause, 4 s.* Answer: the congruence goes to `ZMod`, where `ring` and algebra work, or through `zify` and `Int.emod` as here. The bound stays in `Int`/`Nat` for `scalar_tac`.

*Animation, slide 2·S6-2*
- Countdown: the question ("`a1 ≤ 4711` and `a1 ≡ a · 169 (mod q)`: which goes to `ZMod`?") and the ring only.
- After the ring: two coat hooks labelled `ZMod` and `Int / Nat`. The congruence chip hangs on `ZMod` and the bound chip on `Int / Nat`, each with its tactic tag (`ring` / `zify`, `scalar_tac`).
- End state: two hooks, two chips.

**S6.3: Barrett: three number systems**
- The Barrett reduction proof goes further. Its analysis is in the rationals (`ℚ`, with `field_simp`), its concrete bounds in the integers (`scalar_tac +nonLin`), and its result in the naturals.
- *On screen:* ℚ → ℤ → ℕ as three steps down.

*Animation, slide 2·S6-3*
- A smooth rational curve, labelled `ℚ · field_simp`, is drawn. On "concrete bounds in the integers", `pixelate` (this part's only use) steps it into integer blocks, labelled `ℤ · scalar_tac +nonLin`. On "the naturals", the blocks below zero clear away, leaving `ℕ`.
- End state: the stepped curve on `ℕ`, with the three labels in a column.

## 2·S7. Constants for every tactic (~0.8 min) *[Registering constants for tactics]*

**S7.1: Tell everyone that Q is 3329**
- Prove each constant's value once and tag it for every tactic that might need it:
  ```lean
  @[simp, scalar_tac_simps, bvify, agrind =]
  theorem Q_val : Q.val = 3329 := by decide

  @[simp, scalar_tac_simps, bvify, agrind =]
  theorem NEG_Q_INV_MOD_R_val : NEG_Q_INV_MOD_R.val = 3327 := by decide
  ```
- *(Code-over-material: Appendix A.4.)*
- *On screen:* the two theorems; arrows from each tag to its tactic.

*Animation, slide 2·S7-1*
- The two constant theorems sit as two letters at the top. On "tag it for every tactic", a mail merge fills the address line of four copies, `simp`, `scalar_tac`, `bvify`, `agrind`. Each copy drops into its tactic's inbox, four labelled inboxes along the bottom.
- On "`Q.val = 3329`" and "`3327`", each number lights in its fixed colour on every copy.
- End state: four inboxes, each holding both constants.

## 2·S8. Compression across the ladder (~1 min) *[Compression with intermediate spec bridging]*

**S8.1: Compress through the auxiliary rung**
- Compression maps a coefficient mod q to `d` bits. Its modulus `Spec.m d` is `2^d`, except at `d = 12`, where it's `q`. For example, with one bit, the coefficients from 833 to 2496 (about `q/4` to `3q/4`) become 1, and the rest 0.
- The code-to-standard spec starts with one step that uses the code-to-auxiliary result: `step with compress_coeff.spec_aux as ⟨ coeff', h1 ⟩`. The rest is a short finish: `split`, `simp_all`, `zify`, `simp_scalar`.
- *On screen:* a ring of 3329 values mapped onto two arcs, labelled 0 and 1; the spec's statement and the `step with` line, as quoted.

*Animation, slide 2·S8-1*
- A circle of 3329 values, `0` at the top. For `d = 1`, two arcs colour in: `833 … 2496` labelled `1`, and the rest `0` (checked).
- On "to `d` bits", `contourLines` (this part's only use) draws the quantisation levels for `d = 4` as 16 contour bands around the circle; a marker at `1000` sits in band `5` (checked: `Compress₄(1000) = 5`). `Spec.m d = 2^d` writes beside it, then `= q at d = 12`.
- Callback of the canal: the `step with compress_coeff.spec_aux` line appears as a lock gate opening at the auxiliary basin.
- End state: the contoured circle and the open gate.

## 2·S9. Arrays and time (~1 min) *[Inhabited Types and `getElem!`; List Reasoning; Performance Considerations]*

**S9.1: Arrays**
- ML-KEM's arrays have fixed sizes, such as `Array U32 256`, and their element types have defaults. So specs can index with `a[i]!`, which needs no bounds proof, and refinement proofs are cleaner for it. For reading after writing, try `agrind`; if it's slow, split on the indices and use `simp_lists`. *(Appendix A.5.)*
- *On screen:* `Array U32 256`; `a[i]!` in a spec.

*Animation, slide 2·S9-1*
- `Array U32 256` as a long table of 256 places, each with a place card already set. The place card is the type's default, `0#u32`, in pale grey. On "`a[i]!`", a probe reads place `i` and finds its card, with no bounds pass needed.
- On "read-after-write, try `agrind`", one place's card is replaced and read back; on "split on the indices", two probes at `i` and `j` show the two cases side by side.
- End state: the table, one card replaced.

**S9.2: Time**
- These proofs are expensive. Cutting functions up with fold theorems is the main tool. Raise `maxHeartbeats` for one theorem only when nothing else works. Prefer `agrind` to `grind`. SymCrypt's project tracks every proof's checking time in a file of its own.
- *On screen:* a short list; a proof-time column, *illustration*.

*Animation, slide 2·S9-2*
- A split-times board, tagged *illustration*, lists four proof names with check times in a column; one row runs long and is marked for splitting.
- On "fold theorems", that row divides into three shorter rows. On "prefer `agrind`", a `grind` entry is struck and replaced by `agrind`.
- End state: the board, all rows short.

## 2·S10. Close (~0.8 min) *[Summary: Crypto Verification Checklist]*

**S10.1: The checklist**
- Ten points, in order:
  1. set up the file's attribute switches;
  2. lay out the ladder of specs;
  3. write auxiliary specs shaped like the code;
  4. cut big functions with fold theorems;
  5. use bit-vector specs for bitwise code;
  6. use `ZMod` for congruences and integers for bounds;
  7. register constants for every tactic;
  8. index arrays with defaults where types allow;
  9. watch proof times;
  10. shorten proofs once they work.
- End line: "Climb from the standard to the code one rung at a time, and prove each fact where it's easy."
- *On screen:* the ten points along the canal's towpath; the end line.

*Animation, slide 2·S10-1*
- Callback of the canal: the boat travels from the bottom basin up to the top. It passes ten towpath stones, each carved with one checklist point, and each stone lights as the narration names it.
- On the end line, the boat reaches the top basin (the standard). The end line appears over the canal.
- End state: the full canal, ten lit stones, the end line.

---

## Storyboard notes, Part 1 · *Before You Unfold* (2026-12-10)

**The storyboard.**
- `part1/storyboard/index.html`: 21 scenes in 10 chapters, with 150 stills. The stills are frames of the video itself: one per narration cue, plus each scene's end state.
- The thumbnail is `part1/storyboard/thumbnail.png`.
- The Remotion project is `part1/video/`, built from the Aeneas pair's kit (`products/step-until-stuck/video`). Its node_modules is an APFS clone.
- The shared `GoalView.tsx`, `lean.tsx` and `palette.ts` are byte-identical to `scratchpad/aeneas2/shared/`.
- **Length.**
  - The storyboard's own estimate is 10:42, at 14.3 characters a second.
  - At the real eleven_v4 rate of about 13.5 characters a second, the 7,887 narrated characters take about 9:44. The whole video then comes to about **11:15**, with the three 4-second countdowns, nine chapter bumpers and scene gaps.
  - That is under the outline's ~13 min. Every beat is covered, and nothing is padded.

**Narration.**
- The narration is written as data in `video/src/script/p1.mjs` (chapters 0–4) and `p2.mjs` (5–9), in spoken forms (`script.mjs` lists them). There are `{cue}` marks, and `<gap 4>` at the three pause beats: S0303, S0502 and S0802.
- The first draft came out at 7,283 characters, about 9 minutes. I added a few points the source itself makes, never filler:
  - a sketch tells you which lemmas you'll need;
  - edits stay quick to re-check;
  - the combinator is less tested, and Aeneas is moving toward it but its proof support isn't there yet;
  - extracted arithmetic keeps the main proof clean;
  - an intermediate named `i2` may become `i4`;
  - the example postcondition, read aloud;
  - Q's value, as the example constant;
  - a trace prints each decision;
  - short proofs are easier to read.
- **Captions.** `tools/meta.mjs` keeps the kit's spoken-to-code caption mapping (`step*`, `agrind`, `scalar_tac`, `bvify`, …).

**Values.**
- `video/src/values.ts` computes and asserts the numbers on screen:
  - `1000 >>> 4 = 62 = 1000 / 16`, and the 16-bit rows `0000001111101000` → `0000000000111110`;
  - the `have` chain, sampled for `a, b < 3329` (2,000 pairs);
  - `3 - 5 = 0`.
- `check/check.py` still passes 19 of 19.
- **Code.** Lean and Rust code on screen is the outline's, character for character. That includes the tutorial's real `mul2_add1` (Rust and generated Lean), `Slice.getElem!_Nat_eq`, `List.Inhabited_getElem_eq_getElem!`, `WP.spec_ok`, and the `MyConst` pair.
- **Made-up code.** Every other piece of code is tagged *for example* or *illustration*: the goal internals, search hits, helper names, trace lines, error messages and proof lines.

**Heavy effects, as placed** (each once):

| Scene | Effect | What it shows |
|---|---|---|
| S0001 | `sphere` | the goal, after three screens of unfolding, inflated into a ball of internals; three names turn red at "regenerated" |
| S0201 | `cornerPin` | the `if` block tilting in perspective as it lifts out of the long body onto the helper card |
| S0302 | `dropShadow` | the newly stated lemma lifting off the page |
| S0401 | `pageTurn` | the v1 page of generated Lean turning to v2 |
| S0801 | `levels` | the within-budget bars crushed to dark, leaving the over-budget bar, redrawn on top, at full contrast |
| S0902 | `lightLeak` | one warm pass over the closed leaflet |

**Changes from the per-slide animations.**
- **S0001.** At full strength, `sphere` magnifies and crops a large panel. So the goal grows flat line by line through "unfold" and "deeper", and on "screens" it inflates into a sphere-mapped ball (radius 345 px on an 860 × 700 box). The red names show inside the ball.
- **S0002 and S0902.**
  - The leaflet is the road map in S0002 and closes in S0902. It is not kept parked at the top edge through the other scenes, because that would add a persistent element to every scene.
  - After it opens, the title "Before You Unfold" sits above it.
- **S0101.** The spec is a made-up example, tagged *for example*: `mul2_add1 x ⦃ r => r.val = 2 * x.val + 1 ⦄`.
- **S0201.**
  - The long body is made up, tagged *for example*.
  - The helper card reads `def helper (b : U32)`, and the body gains `let c ← helper b`.
  - A chip, "joined back by a fold theorem", stands for the join.
- **S0202.** The re-check "timer" is a bar, not a number, so no proof time is invented: the whole term against one block.
- **S0301.**
  - Both Lean columns are schematic, and tagged so.
  - The "lemmas and automation" fills are qualitative.
  - The three loop icons and their tags sit above the columns. The Rust loop is the tutorial's `zero` loop.
- **S0302.**
  - The screwdriver is an SVG; the emoji didn't render.
  - "Stop" also draws a red bar across the plate.
  - The search list and the lemma `val_le_max` are tagged *for example*.
- **S0303.**
  - The goal `(x >>> 4) * 16 ≤ x` is tagged *for example*.
  - The ring sits at (1640, 560), clear of the question.
  - The row's label changes from `1000 =` to `62 =` once the shift lands.
- **S0304.**
  - The outline's "lemma" and "extract" cues get a one-line card each: `simp_scalar [my_lemma]`, and a `private theorem mod_step` card.
  - The goal view after `step* 3` is *for example*.
- **S0401.**
  - The generated names (`i2_eq`, `i3_eq`, `foo_loop_eq`) and the pure-spec example (`Spec.encode`, `List.length_append`) are made up, tagged *names: for example*.
  - The unused-argument line shows `h3` fading out under the warning.
- **S0501.**
  - The gates stand above the code line, so the boom doesn't cross the text.
  - The open boom swings 55°.
- **S0502.** The error text, `failed to prove index is valid`, is tagged *message: for example*.
- **S0601.** The bytes are *for example*.
- **S0602.**
  - The two dongles are shown as two lemma cards beneath the connectors.
  - A bar labelled *bridged by the two lemmas* joins the connectors once both are in.
  - The error message is *for example*.
- **S0702.**
  - The nut is CSS.
  - The `WP.spec_ok` card drops `spec (ok x) p` and keeps `↔ p x`.
  - The one-step goal view is made up.
- **S0801.**
  - The 20-or-more bar is teal, like the other within-budget rows, so `levels` crushes it too. Amber would have saturated to red.
  - The red-flag comments sit in a column beside the proof card.
- **S0802.** The four bars (three helpers and a main proof) are an *illustration* with no stated times.
- **S0803.** The proof goes from 9 lines to 4, *for example*. The outline's "9 → 5" was itself an example; the count is computed from the lines shown.

**Source or outline errors.** None new for Part 1. The outline's Appendix A covers the drift, and the storyboard follows its corrections (`trace.Step`, `trace.ScalarTac`). I did not edit `OUTLINE.md`.

**Pitfalls found.**
- `sphere` maps the box onto a ball, magnified by radius. With a radius larger than the box, the content blows up past legibility.
- `HtmlInCanvas` failed ("no cached paint record") when its wrapper had `mixBlendMode` with `borderRadius` and `overflow: hidden`. With plain opacity it renders.
- `levels` with a high black point crushes channels separately. A saturated amber becomes pure red, not dark, so colour within-budget items in low-luminance hues.
- Spans inside a flex container lose their spaces (`ok value` became `okvalue`): wrap them in a `white-space: pre` span.

---

## Storyboard notes, Part 2 · *Modulo 3329* (2026-12-10)

**The storyboard.**
- `part2/storyboard/index.html`: 20 scenes in 11 chapters, with 129 stills. The stills are frames of the video itself: one per narration cue, plus each scene's end state.
- The thumbnail is `part2/storyboard/thumbnail.png`.
- The Remotion project is `part2/video/`, built from *Step Until Stuck*'s kit. Its `GoalView.tsx`, `lean.tsx` and `palette.ts` are unchanged; node_modules is an APFS clone.

**Length.**
- The script-based estimate is 9:53.
- The narration is 7,252 characters, about 8:57 of speech at the real eleven_v4 rate of about 13.5 characters a second. With the three 4-second countdowns, the scene gaps and the chapter bumpers, the video should come to about 9:50.
- That is well under the outline's ~13 minutes. Every point in Part 2 is covered and nothing is padded.

### Narration
- Written as data in `video/src/script/p1.mjs`, in spoken forms ("thirty-three twenty-nine", "B-V tack", "Z-ify", "the scalar tactic" for `scalar_tac`). The spoken forms are listed at the top of `script.mjs`.
- Four short explanations were added, because they help a viewer follow the arithmetic:
  - with R a power of two, mod R is a mask and ÷ R is a shift (S0401);
  - a local step spec is used only by this file's proofs (S0502);
  - why each world makes its fact easy (S0601);
  - a spec never has to carry a bounds proof around (S0901).
- **Levels, not rungs.** The animation pass replaced the outline's ladder with a canal of four basins, but the narration still said "rungs" and "ladder". It now says "levels":
  - the chapter titles are "Four levels of spec" and "Compression across the levels";
  - the end line is "Climb from the standard to the code one level at a time, and prove each fact where it's easy";
  - the checklist's second point is "Lay out the levels of spec".
- **S0302's order.** The two lock-gate theorems (`spec_aux`, then `spec`) are now spoken before the header comment, so the gates open before the panel appears, as the animation needs.

### Every value is computed
- **`video/src/values.ts`** is a port of `check/check.py`. Importing it runs its asserts, so a scene can't render a value that has changed. It covers:
  - q = 3329 is prime, and 3328 = 2^8 · 13 = 13 × 256;
  - 3329 · 3327 ≡ −1 (mod 2^16), 2^16 mod q = 2285, and R⁻¹ = 169;
  - 3329 · 3327 + 1 = 169 · 65,536, the pallets in S0401;
  - the helper step by step, with BigInt for the 32-bit wrap;
  - the worked example: a = 1000 gives a · 3327 = 3,327,000, then inv = 50,200, inv · q = 167,115,800, a + inv · q = 167,116,800 and a1 = 2550 = 1000 · 169 mod 3329;
  - the Montgomery property on 20,000 inputs below the derived bound 90,639,617, which is not shown on screen;
  - FIPS 203 rounding for compression: Compress₁'s preimage of 1 is 833..2496, Compress₄(1000) = 5, and the d = 4 band boundaries (17 runs, band 0 split at the wrap);
  - `Spec.m`.
- **The register's bits** in S0401 and S0402 are the real bits of those values.
- **SymCrypt code** is quoted exactly as the outline gives it:
  - the helper, `reduce_add_mont_reduce_spec`, the five `let*` lines and the three `have`s, with `…` where the material elides;
  - the CompressEncode header, including the ⟷₂ and ⟷₃ lines;
  - `compress_coeff.spec`;
  - the constant lemmas, with the corrected `bvify` tag.

### Changes from the per-slide animations
- **S0101:** the spec page's line is set smaller (21 px) to fit the page.
- **S0201:** the 3328 points form 13 ranks of 256. At this density each rank reads as a dotted line, which is still the parade square. The detached rank becomes a 256-slot strip, plus 8 sample values below 3329 tagged *for example*.
- **S0301:** the standard's page shows FIPS 203's real title (*Module-Lattice-Based Key-Encapsulation Mechanism Standard*); its body lines are bars. `halftone` dots only the ink: the paper sits outside the effect, and the dots are solid.
- **S0302:**
  - The boat climbs two basins, through gate `compress_coeff.spec_aux` (code to auxiliary) and gate `compress_coeff.spec` (auxiliary to Lean spec), each with its water level equalising.
  - The ghost boat's failed jump draws as a dashed arc that falls back.
  - The header's ⟷ is drawn larger, because the font lacks it and the fallback is tiny.
- **S0303:** the countdown shows the question over the canal with all basins grey, as the outline says, and the ring. After the ring, the bottom basin turns the `Result` colour with a `fail` spillway.
- **S0401:** the register uses the same worked example, a = 1000, tagged *for example*. The pallets are a 13 × 13 grid of 169, the last one notched (one box short). 169 lifts off the pallet count and lands beside `R⁻¹ mod q =`.
- **S0402:** the register shows inv · q, then + a. Its low 16 cells rinse to zero from right to left, and the high half becomes 2550's bits.
- **S0501:**
  - The long NTT function around the five quoted lines is placeholder `let tN ← …` lines, tagged *illustration*.
  - `fisheye` is gentle (radius 0.7, field of view 0.8), because stronger settings squeezed the start of the lines out of reading.
  - The five lines move into the cassette, and the cassette line takes their place in the column.
- **S0502:** the main proof's goal view is tagged *schematic* (`do let a1 ← reduce_add_mont_reduce a; …`), and its goal counter is hidden.
- **S0601:** the three `have`s sit on three cards, stepping in and down. `lensBlur` racks focus between them (radius 9 when out of focus), and all three come sharp at the end. The `hPost1` card shows three of its five quoted lines, with `…`.
- **S0603:** the curve is an *illustration*. `pixelate` steps it into blocks of up to 42 px, and the negative part (fill and stroke) clears on "naturals".
- **S0701:** the two theorems are full-width panels. The mail-merge copies drop into four inboxes, and each inbox gets a ✓.
- **S0801:**
  - The ring of 3329 values starts at 0 at the top.
  - The d = 4 bands are exact sectors from `values.ts`. `contourLines` (masked to the bands) adds their quantisation texture.
  - The quoted `compress_coeff.spec` panel shows until the gate cue. It is then replaced by a small canal whose auxiliary-to-code gate opens.
- **S0901:** the example indices (5, 3, 11) and the value `7#u32` are tagged *for example*.
- **S0902:** the split-times board is an *illustration*; its proof names and times are invented.
- **S1001:** the ten stones are two rows of five. The boat climbs as the list is read and reaches the top basin on the end line.

### Heavy effects, as placed

| Effect | Scene | What it shows |
|---|---|---|
| `evolve` | S0201 | the formation |
| `halftone` | S0301 | the printed standard |
| `fisheye` | S0501 | the five lines inside the long function |
| `lensBlur` | S0601 | one world in focus |
| `pixelate` | S0603 | ℚ stepping to ℤ |
| `contourLines` | S0801 | the quantisation bands |

### Checked
- Every still was reviewed, and the scenes with problems were fixed and restilled.
- Mid-countdown frames: S0303, S0402 and S0602 show only the question and the ring (plus the grey canal in S0303).
- Mid-effect frames: `evolve`, `pixelate` and `lensBlur`.

### Pitfalls found
- **`evolve`:** pass `feather` directly. A `featherUnit` object isn't accepted.
- **`fisheye`:** the radius must cover the whole width of what should stay readable. Otherwise the start of each line is squeezed into the edge.
- **`halftone` over a light page:** put the paper outside the effect and use `colorMode: 'solid'` on the ink.
- **Missing glyphs:** JetBrains Mono lacks ⟷, and the fallback is tiny, so it needs drawing larger. ⦃ ⦄ use the kit's `WBrace`.
- **Dense dots:** dots at 4.5 px spacing read as lines.

---

## Video notes, Part 1 · *Before You Unfold* (2026-12-10)

**The video.**
- `part1/out/proofs-that-last-1-before-you-unfold.mp4`: **10:03** (602.8 s), 1080p30.
- Voiced by Clyde on eleven_v4, about 7,911 characters billed.
- It was rendered with `--concurrency=3` and a private temp folder (`TMPDIR`), because concurrent renders once lost a shared temp audio file.
- Beside it in `part1/out/`: `chapters.txt`, `proofs-that-last-1-before-you-unfold.srt` (194 cues) and `thumbnail.png`.
- The player page is `part1/deck/`:
  - `index.html`, retitled from the *Logic Plus Control* page to "Proofs That Last 1: Before You Unfold";
  - `video.mp4`, a hard link to the MP4;
  - `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.

**Narration.**
- All 21 scenes have real timing: 9:35 (574.6 s), including the three 4-second countdowns.
- The real rate is about **14.0 characters a second** (7,887 characters in 562.6 s of speech), faster than the 13.5 assumed. So the video runs about a minute under the storyboard's ~11:15 real-pace estimate.

| Starts | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:29 | What you are proving about |
| 0:54 | Before the proof |
| 1:46 | During the proof |
| 4:20 | Proofs that survive regeneration |
| 4:57 | Specs that type-check |
| 5:51 | Slices and lists |
| 7:02 | Constants |
| 7:53 | Watch the clock |
| 9:21 | Close |

**STT check.**
- One scene was flagged of 21: S0701, at similarity 0.871. The flag is only the transcriber's spelling (digits, "agrind", "scaler"); the speech is right.
- I also read the transcripts of the scenes with risky terms, S0001, S0101, S0301, S0303, S0304, S0602, S0702, S0802 and S0901:
  - "Aeneas", "simp scalar", "native decide", "max heartbeats", "max rec depth", "A-grind", "step star n" and "loop spec decr nat" are all said as intended;
  - "the scalar tactic" is never misheard as "scale attack".
- Nothing was regenerated.

**Captions.** The narration's spoken forms are mapped back to code in `tools/meta.mjs`. This part adds `simp with star` → `simp [*]`, `native_decide`, `WP.spec_ok`, `maxRecDepth`, `Nat.shiftRight_eq_div_pow`, `hlen`, `s.val`, `simp_all`, `loop.spec_decr_nat` and `step* n`.

**After voicing.** I re-rendered the storyboard stills with the real timing and checked every scene's end state. All are complete, and none needed a fix.

**MP4 check.** 30 frames were taken from the rendered file and reviewed:
- **The three countdowns**, 2 s before each answer: only the question (and S0802's 90 s bar, which is part of the question) and the ring show.
- **All 21 scene end frames:** correct.
- **The six heavy effects, mid-motion:**
  - `sphere`, S0001;
  - `cornerPin`, S0201: the block tilting in flight;
  - `dropShadow`, S0302;
  - `pageTurn`, S0401: the page mid-curl;
  - `levels`, S0801: bars crushed, the over-budget bar lit;
  - `lightLeak`, S0902: a warm pass.

**Pitfalls.**
- zsh reads `$id:end` as a path modifier. Write `${id}:end` when building `when.mjs` specs.
- The slug is `proofs-that-last-1-before-you-unfold` (`script.mjs` SLUG), so the srt and the MP4 share the name.

---

## Video notes, Part 2 · *Modulo 3329* (2026-12-10)

**The video.**
- `part2/out/proofs-that-last-2-modulo-3329.mp4`: **9:31** (571.05 s), 1920×1080 H.264 with AAC audio.
- Voice: Clyde, on eleven_v4.
- It was rendered once, at `--concurrency=3`, with a private `TMPDIR` so concurrent renders couldn't lose its temp audio. That folder has since been removed.
- In `part2/out/`:
  - `chapters.txt`;
  - `proofs-that-last-2-modulo-3329.srt` (167 cues);
  - `thumbnail.png`.
- The player page `part2/deck/` has:
  - `index.html`, retitled from *Logic Plus Control* to *Proofs That Last: Modulo 3329*;
  - `video.mp4`, a hard link to the MP4;
  - `thumb.jpg`, `chapters.js`, `video.json` (571.03 s) and `captions.vtt`.
- The storyboard was restilled "as voiced" (9:31).

**Narration.**
- All 20 scenes have real timing: 542.0 s, including the three 4-second countdowns (S0303, S0402, S0602).
- The script is 7,257 characters over about 530 s of speech, so the real rate is about **13.7 characters a second**. That is why the video is shorter than the storyboard's 9:53 estimate.
- About 7,650 characters were billed in all, counting the two re-voicings of S0901.

**Chapters.**

| Starts | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:32 | Why this code is hard |
| 1:23 | The prime |
| 1:52 | Four levels of spec |
| 3:06 | Montgomery reduction |
| 4:35 | Cut out the reduction |
| 5:28 | One proof, three worlds |
| 7:03 | Constants for every tactic |
| 7:24 | Compression across the levels |
| 8:05 | Arrays and time |
| 8:52 | Close |

**STT check** (own cache: `scratchpad/stt-cache-proofs-that-last-p2.json`).
- 9 of 20 scenes were flagged; the lowest similarity was 0.75, in S0002.
- **One real fix, in S0901:** "M L KEM's arrays" was heard as "NLKEM's".
  - The first rewording, "In M L KEM, the arrays…", came back as "MLKN".
  - "The arrays in M L KEM have fixed sizes…" transcribes as "MLKEM". That line is now in the script, and the scene was re-voiced.
- **The other flags are only the transcriber's spelling:**
  - digits for spoken numbers: 3329, 3327, 169, 4711, "47 11", 2550, "2 to the 16";
  - "a 1" for `a1`;
  - "BVFI", "AGRIND" and "Zmod";
  - "Simcrypt" (S0302; S0001 has "SymCrypt");
  - "compress_coef_spec_aux".
- Aeneas, ML-KEM (S0001, S0201), FIPS 203, NIST, Kyber, field simp, Z-ify, B-V tack, "the scalar tactic" and N-T-T ("number theoretic transform") all came through as intended.

**After voicing.**
- I checked the end state of every scene in the as-voiced storyboard, and nothing ends early, late or overlapping. No fixes were needed.
- The fixed-length animations (the `evolve` formation, the rinse, the boat's moves, the mail merge) all finish inside their scenes.

**MP4 check.**
- I took 29 frames from the rendered file and reviewed them in two montages.
- **All 20 scene ends:** correct.
- **The 3 countdowns**, mid-ring: S0303 shows the question, the grey canal and the ring; S0402 and S0602 show only the question and the ring.
- **Six mid-effect frames:**
  - `evolve` (S0201);
  - `halftone`, with the page legible (S0301);
  - `fisheye`, the lines readable (S0501);
  - `lensBlur`, on the integers card (S0601);
  - `pixelate` (S0603);
  - `contourLines` on the bands (S0801).
- Nothing was re-rendered.

**Captions.**
- `tools/meta.mjs` maps Part 2's spoken forms back to code:
  - ML-KEM, NTT, zify, ZMod, field_simp and simp_all;
  - reduce_add_mont_reduce, compress_coeff.spec and compress_coeff.spec_aux;
  - 3329, 3328, 3327, 169, 4711, 2550, 50,200, 833 and 2496;
  - 2^16, 2^8, 2^d, 256 and a[i]!;
  - a1, amul, ainvq and invq.
- The kit's own mappings stay (bv_tac, bvify, scalar_tac, simp_scalar, simp_lists, agrind, maxHeartbeats, FIPS 203, …).
- "one thousand" stays in words.

**Pitfalls.**
- Spelled-out acronyms that end a clause ("M L KEM's", "M L KEM,") can be clipped. Put a word straight after the acronym.
- Use a private `TMPDIR` for renders when other renders share the machine.

---

## Appendix A: Corrections and checks

Code over material, at commit 7d2dc39:

1. **The loop translation default.** The material says the default is the fixed-point combinator, and that the default is being switched to it. In the code (`src/Main.ml`, `src/Config.ml`):
   - `-loops-to-rec` means "Always extract loops to recursive functions";
   - `-loops-no-rec` means "Never attempt to extract loops to recursive functions";
   - without either option, Aeneas decides loop by loop;
   - the two options are mutually exclusive.
   The video recommends `-loops-to-rec` for proofs, as the material does, and says only "without either option, Aeneas chooses loop by loop".
2. **`getElem!` and `#setup_aeneas_simps`.** The material recommends `#setup_aeneas_simps` at the top of every file and `getElem!` throughout. At this commit:
   - the command is **deprecated** and warns when used (`Tactic/Setup.lean`), and its lemma list matches the material's;
   - `simp_lists` goes from `getElem!` to `getElem` by default (`attribute [simp_lists] getElem!_pos`).
   Part 1 S6.2 describes today's direction. Part 2 S9.1 keeps indexing with defaults in specs, which is still valid, without recommending the deprecated command. Checked: `Slice.getElem!_Nat_eq : v[i]! = v.val[i]!` (`Std/Slice.lean:74`), the reducible `GetElem (Slice α) Nat α` instance (`:60`), `CoeOut (Slice α) (List α)` (`:28`) and `List.Inhabited_getElem_eq_getElem!`.
3. **Trace options.** The material's `trace.step`, `trace.scalar_tac` and `trace.Aeneas.step` don't match the trace classes registered at this commit: `Step`, `StepElab` (`Tactic/Step/Trace.lean`) and `ScalarTac` (`Tactic/Solver/ScalarTac/Init.lean`). The video shows `trace.Step` and `trace.ScalarTac`.
4. **Attribute names.** The material's attribute table and its constant examples use `simp_scalar_simps`, `simp_lists_simps`, `bvify_simps`, `natify_simps`, `zmodify_simps` and `simp_bool_prop_simps`. None of these is registered. The real names are `simp_scalar`, `simp_lists`, `bvify`, `natify`, `zmodify` and `simp_bool_prop` (plus `_safe` and `_hyps_simps` variants). `scalar_tac_simps`, `agrind`, `step` and `simp` are right. The video writes the constants' tags as `@[simp, scalar_tac_simps, bvify, agrind =]`, and doesn't show the material's table.
5. **Checked present:**
   - `step* n`: `«step*_args» := (num)? …`, the number being the fuel (`StepStar.lean:859`);
   - the `let* ⟨ … ⟩ ← thm` syntax (`StepStar.lean`);
   - `WP.spec_ok (x : α) : spec (ok x) p ↔ p x` (`Std/WP.lean:97`);
   - `UScalar.and_spec`, `U32.ShiftRight_spec`, `U32.mul_bv_spec` and `U32.add_bv_spec` (generated by the `uscalar` template), and `UScalar.wrapping_mul`;
   - `bind_assoc_eq`, `bind_tc_ok`.
6. **Not checked: SymCrypt's own files.** The ML-KEM proofs aren't public under any name tried, so these are shown exactly as the material quotes them:
   - the helper, the fold theorem and the spec;
   - the `let*` proof;
   - `compress_coeff.spec`;
   - the CompressEncode header;
   - the constant lemmas.

   Their names (`reduceAddInputBound`, `Spec.Zq`, `mont_reduce_spec`, `mlKem_mont_reduce_bounds_reduce_add`) are on screen only inside quoted code.
7. **Checked independently, in `check/check.py` (19 checks, all passing):**
   - the shift identities, and the `have` and `calc` chains for values below 3329 and 2^16;
   - truncated subtraction;
   - 3329 is prime, and 3328 = 2^8 · 13;
   - `3329 · 3327 ≡ −1 (mod 2^16)`, and the identity behind both constants, `3329 · 3327 + 1 = 169 · 65,536` (2·S4-1's pallets);
   - `3328 = 13 · 256` (2·S2-1's formation);
   - `2^16 mod 3329 = 2285` and `R⁻¹ = 169`;
   - Montgomery's exact division, congruence and bound, on 200,000 inputs below 90,639,617;
   - the worked example (`a = 1000` gives `inv = 50200` and `a1 = 2550`);
   - the compression modulus;
   - `Compress₁`'s preimage of 1 (833..2496), and `Compress₄(1000) = 5`. Compression is computed with FIPS 203's rounding, ⌈2^d·x/q⌋ mod 2^d.
8. **Not checkable here:**
   - the proof-time table and red flags;
   - "past a million heartbeats, restructure";
   - the `grind` quirk;
   - SymCrypt's tracking of proof times in a separate file.

   These are given as advice, with "rough guide" kept.

## Appendix B: Pronunciation (ElevenLabs)
- Aeneas "uh-NEE-us". SymCrypt "sim-crypt". ML-KEM "M-L-KEM" (KEM to rhyme with "them"). Kyber "KY-ber". FIPS 203 "fips two-oh-three". NIST "nist".
- 3329 "thirty-three twenty-nine"; 3327 "thirty-three twenty-seven"; 169 "one sixty-nine"; 4711 "forty-seven eleven"; 2285 "twenty-two eighty-five"; `2^16` "two to the sixteen".
- `ZMod` "Z mod"; `ℚ ℤ ℕ` "the rationals, the integers, the naturals"; `Id` "the identity monad".
- `step* n` "step star n"; `let*` "let star"; `native_decide` "native decide"; `maxHeartbeats` "max heartbeats"; `maxRecDepth` "max rec depth"; `simp_scalar` "simp scalar"; `bv_tac` "B-V tack"; `zify` "Z-ify"; `field_simp` "field simp".
- `s[i]!` "s at i, bang"; `↑s` "s as a list".
- NTT "N-T-T". Montgomery, Barrett: as usual.

## Appendix C: Build plan
- Two Remotion projects, `part1/video` and `part2/video`. Build them from the Aeneas pair's kit (`products/step-until-stuck/video`), copying unchanged the shared `GoalView.tsx`, `lean.tsx` and `palette.ts` (scratchpad `aeneas2/shared/`). Part 2 builds its own number components: the mod-q ring, and the low-16-bits register.
- Values from `check/check.py`; quoted SymCrypt code character for character, as in the material, with `…` where it elides.
- Components the animations need, beyond the shared goal view and code panel:
  - **Part 1:** `Leaflet` (tri-fold, open and close); `TieLines` (token-to-token links); `SlabBlocks` (one slab splitting into precast blocks with a re-pour sweep); `BitRow` (a shifting bit row); `Logbook` (ruled lines with ✓ signatures); `Scrubber` (a step strip with a playhead); `DeadLinks` (underlined names that can break); `ProblemsPanel`; `ZipBag`; `Dongle` connectors; `TimeBars` (bars against a limit line); `DiffLine` (red − and green + lines).
  - **Part 2:** `Canal` (four basins, lock gates, water levels, a boat); `Register32` (high and low halves, masking, rinse-to-zero); `Pallets` (169 × 65,536, one box short); `Cassette`; `DepthPlanes`; `ModCircle` (3329 values, arcs and contour bands); `PlaceCards` (256 places).
- The heavy effects come from `@remotion/effects`. `sphere`, `cornerPin` and `fisheye` act on a snapshot of the panel (`Fx` wrapper). `contourLines` is a pattern generator, so draw its bands over the circle, not as a distortion of it. `levels` needs the within-budget rows on an opaque backing.

## Appendix D: Decisions
1. **One outline, two parts.** The two pages run about 710 lines, and the second is a self-contained case study. Splitting gives two ~13-minute videos, each standalone.
2. **Repeated advice is compressed** into Part 1's S9.1 and Part 2's brief recap of the three worlds (S6.2). The tactic table and attribute table are not re-shown.
3. **Part 2 is built around one worked example,** Montgomery reduction, because its numbers can be checked independently of SymCrypt's files.
4. **Cuts if long, in order:**
   - Part 1: S2.2 (big `exact`), S4.1's unused-argument line.
   - Part 2: S6.3 (Barrett), S2.1's NTT remark.

   They save about 1 minute each.

## Appendix E: Coverage of the source

| Source section | Where |
|---|---|
| Before Starting a Proof | 1·S2 |
| Loop Translation: Prefer `-loops-to-rec` | 1·S3.1 |
| Tactic Selection Quick Guide | 1·S9.1 (by reference: shown as the five pitfalls and the worlds) |
| Standard Library: Don't Unfold, Find Lemmas | 1·S3.2 |
| Common Pitfalls 1–5 | 1·S9.1 |
| `scalar_tac`/`agrind` understand Rust models; NEVER `omega` | 1·S9.1 |
| Proof style: maintainability | 1·S4.1, 1·S3.4 |
| Structuring non-linear arithmetic proofs | 1·S3.4 |
| `step* n` | 1·S3.4 |
| Split conjunctions before agrind; `step*?` workflow; local attributes; when `simp_scalar`/`simp_lists` don't work | 1·S3.4 (one line), 1·S9.1 |
| Reverse bit-vector lifting; modular arithmetic domain | 2·S6 |
| Array access with `getElem!`; Slice ↔ List interop | 1·S6, 2·S9.1 |
| List get/set reasoning | 2·S9.1 |
| Debugging (traces, `step*?`) | 1·S8.1 |
| Performance Tips; Proof Time Budget | 1·S8 |
| Quick Reference: Attribute Tags | Appendix A.4 (not shown) |
| Reasoning About Constants and Globals | 1·S7, 2·S7 |
| Crypto: Overview | 2·S0, 2·S1 |
| Multi-Level Verification Pipeline; CompressEncode | 2·S3 |
| Ntt.lean; Function Decomposition | 2·S5 |
| Modular Arithmetic Strategy (Montgomery, Barrett) | 2·S4, 2·S6 |
| Bit-Vector Reasoning in Crypto; Registering constants | 2·S6.1, 2·S7 |
| Inhabited Types and `getElem!`; List Reasoning | 2·S9.1 |
| Proof Patterns in Crypto (Montgomery spec proof; compression bridging) | 2·S6.1, 2·S8 |
| Performance Considerations | 2·S9.2 |
| Summary: Crypto Verification Checklist | 2·S10 |
