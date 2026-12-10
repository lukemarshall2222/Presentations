# True but Unproved
### What to do when a fact you know is true won't verify: find the gap, hand the solver what it is missing, and show it less when it is slow
*An explainer for the Verus guide's section "Developing proofs and working with the SMT solver", PDF pp. 124–197 of `material/Verus-Tutorial.pdf` (the guide source at verus commit 6b7d896, bundled per part as `products/verified-rust/source/sec4.md`). Every snippet on screen was run through Verus 0.2026.12.05.6b7d896; the check files and their real output are summarised in Appendix A.*

A rendered video (Remotion) reusing the recorded voiceover in `part4/deck/audio` (Clyde, `eleven_v4`, 35 frames, already final). It replaces the reveal.js deck of the same frames: same frames, same order, same narration, new pictures.
- **It is standalone.** It assumes no other video. On screen it never says "Verified Rust", "video 4 of 9" or any series wording; the old deck's title band and end card lose that line (Appendix D). Everything it relies on (contracts, `assert` and `assume`, invariants, one-level unfolding, spec arithmetic) is restated in S1. One recorded line leans past the video's end (F35, the tease about mutable references, traits, closures and strings); it is kept because the voiceover is fixed, and recorded in Appendix D.
- **It never points at its source.** Neither the screen nor the voiceover says "the guide", "the tutorial", "this section" or names a chapter. Page tags like *[pp. 124–135]* are production notes only.
- **No people.** No authors, contributors or tool makers are named. The old deck's person icon in the LLM frame is dropped: the loop is drawn with no figures at all (S12.1). No model names, prices or success rates appear.
- **Forward references are dropped** on screen. Nothing promises a sequel; the outro's tease line is shown as a plain statement, with no "next time".
- **The code is real.** Every code card and every message comes from a file checked with Verus 0.2026.12.05.6b7d896, with the real message text, trimmed to the error line, the caret line, any `failed …` / `at …` label and the results line. The results line is this version's format (`verification results:: 2 verified, 0 errors`), not the older one some printed samples show. Corrections to the source are in Appendix A.
- **The voiceover is fixed.** The 35 recorded frames are used unchanged: no frame is added, removed, split, merged or reordered, no word is changed and nothing is re-recorded. Each frame is one scene (scene id = FNN). Every animation step below is timed by an existing cue (`{s2}`) or by a word the narrator actually says, quoted as it appears in the word timings with its start time in seconds from the start of the frame's audio, e.g. *on "postcondition" (8.6 s)*. Every step fits inside the frame's recorded duration.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S5.3, S7.3 and S9.2), found by the `<gap 4>` in the recorded narration, each with the 4-second countdown ring. Nothing but the ring moves during a gap.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: what the solver is asked, what it is missing, what a contract hides, what a specialist mode is allowed to see, where the budget goes. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below, and callbacks named as callbacks (S9.1 calls back S1.1's fold; S8.1 and S13.1 call back the side room; S9.3 calls back S6.2's printed number).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Nothing moves during a countdown except the ring. The verdict marks (green ✓, red ✗, amber ?) are the series' verdict notation, never the main idea of a slide; each slide's animation is something else.
  - Seven heavy effects (`@remotion/effects/<name>`), each used exactly once, for one meaning, for a few seconds:
    - `linear-progressive-blur` (S1-1): callers see the contract sharp and the body less and less;
    - `mirror` (S3-4): the same two operations in reflected order give the same set;
    - `tear` (S3-5): the scaffolding asserts are torn off, the proof kept;
    - `zoom-blur` (S9-1): the interpreter's dive eight levels down into `pow`;
    - `halftone-linear-gradient` (S10-2): the bystander quantifier's bar, as tall but thinning to sparse dots, fired as often but cheaply;
    - `levels` (S11-1): an opaque body crushed to black for the solver, restored by `reveal`;
    - `turbulent-displace` (S11-4): a flaky proof wavering in a crowded shared solver.
  - No other heavy effect is used. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath` and `@remotion/paths`, `interpolateColors`, CSS 3D, the camera push-in), with `@remotion/transitions` at most twice.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*, *schematic*). Appendix A.20 lists these.
  - Mono rules: `1/2`, never ½; `⇒`, not ⟹. No text in the top-right corner while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | **~19:58.** The recorded narration is 1175.5 s (19:35.5) over 35 frames; with about 0.65 s per scene for the gap and the cut, the video runs about 1198 s. 14 sections, 35 slides, 3 pause beats. |
| **Assumed audience** | A Rust programmer who has seen a verifier at work: has written, or watched someone write, a function with `requires` and `ensures` and seen Verus say yes or no. No knowledge of SMT solvers, triggers or proof modes is assumed; S1 restates what the rest relies on. |
| **Thesis** | When Verus rejects a fact you know is true, the solver is usually not wrong: it is missing one fact. Find the gap by asking questions, with `assert` ("is this known here?") and `assume` ("would this be enough?"), moving them until the missing fact is small and obvious (often an equality of collections, `=~=`, or a lemma about the loop's values). Some facts the default solver leaves out on purpose: multiplying variables, bitwise operations and long unfoldings. Each has a specialist mode (`nonlinear_arith`, `bit_vector`, `compute`), and every specialist follows one rule: it sees only what you hand it. When the solver is slow, measure the budget, profile the quantifiers, and show the solver less: hide definitions, keep helper facts local, give a function its own solver, cut big proofs into lemmas. |
| **One-line answer** | A true fact that won't verify is missing something: ask with `assert` and `assume` until you see what, hand it over (a lemma, `=~=`, or a specialist mode that sees only what you give it), and if the solver is just slow, measure it and show it less. |

**Terminology (said once, when it first appears):**
- **Contract:** a function's `requires` (what callers must promise) and `ensures` (what the function promises). **Lemma:** a proof function whose `ensures` is a fact you can call up.
- **`assert`:** asks the solver to prove something here. **`assume`:** tells it to take something on trust; used while debugging as a question, never left in a finished proof.
- **Invariant:** what a loop keeps true on entry, after every lap and at the exit. **Unfolding:** replacing a call of a recursive definition by its body; by default one level.
- **`int`, `nat`:** spec integers that never overflow. **`u64`, `u32`:** machine integers, which in running code must be proved to fit.
- **Postcondition:** an `ensures` clause. **`--expand-errors`** (said "expand errors"): splits a failed claim into its parts and marks each.
- **Quantifier, trigger:** a `forall` fact is used only where its trigger pattern matches a term (named only; S10.2 shows one going round in circles).
- **`=~=`** (said "tilde-equals"): extensional equality, two collections compared element by element. **`=~~=`** ("tilde-tilde-equals"): the same, all the way down nested collections. **`#[verifier::ext_equal]`** ("ext equal"): lets one `=~=` compare a struct field by field.
- **Overflow:** a machine-integer result that does not fit. **`checked_add`:** an addition that returns an `Option`. **`CheckedU64`:** a checked integer from `vstd` that keeps going after an overflow and carries its true value as ghost state (`cur@`, said "cur-at").
- **`vstd`** (said "V-S-T-D"): Verus's standard library of specifications and lemmas.
- **Linear / nonlinear arithmetic:** adding and multiplying by constants / multiplying two variables.
- **Specialist mode:** an `assert … by (…)` or `proof fn … by (…)` that is checked by a separate query: `nonlinear_arith` ("nonlinear arith"), `bit_vector` ("bit vector"), `compute`, `compute_only` ("compute only"), `integer_ring` ("integer ring", named only).
- **Interpreter:** Verus's own evaluator, used by `by (compute)`. **`#[verifier::memoize]`:** caches a spec function's values. **`all_spec`** ("all spec"): checks a property over a whole range.
- **rlimit** (said "r-limit"): a query's budget, counted in solver work, not seconds. **`--time`** ("dash dash time"), **`--profile`** ("dash dash profile"). **Instantiation:** one use of a quantifier.
- **`#[verifier::opaque]`, `reveal`:** hide a spec function's body from the solver, show it again. **`closed`:** hide it from other modules.
- **`assert … by { … }`** ("assert-by"): a block whose helper facts prove one assert and are then dropped. **`calc!`** ("calc"): a chain of steps, each proved on its own.
- **`#[verifier::spinoff_prover]`** ("spinoff prover"): verify a function in a fresh solver. **Flaky:** a proof that breaks when something unrelated changes.
- **`--no-cheating`** ("no-cheating"): rejects `assume`, `admit` and similar shortcuts.

### Notation on screen
- **Code is real and short.** At most about 14 lines on a card, the line being discussed lit; long functions are cut to the lines that matter with a `…` line. Every card's gutter carries the mode bar (exec blue, spec lilac, proof teal).
- **Messages are real and trimmed:** the `error:` line, the source line, the caret and its label (`failed this postcondition`, `at the end of the function body`, `failed precondition`, `at this exit`), and the results line. Terminal panels have a slate header showing the command (`verus --expand-errors …`, `verus --profile --rlimit 1 …`).
- **Verdict marks:** ✓ green (verified), ✗ red (error), ? amber (gave up: rlimit or time-out). They mark; they are never the slide's animation.
- **`assume` and other trusted things** are orange with a small padlock and a dashed border. An `assert` is solid teal. Turning one into the other is a fill change, not a separate device.
- **Numbers as the source and the checks give them:** `u64::MAX`, `fib(93) = 12200160415121876738`, `44,193` instantiations, `22,096`, cost `635796` and `102907`, `49887 rlimit`. The `--time` numbers are labelled *one run*; the spinoff speed-up (1.9 s to about 1 s) is labelled *example*.
- **Mono rules:** `1/2`, never ½; `⇒`, not ⟹; JetBrains Mono with ligatures off, so `=~=`, `=~~=`, `==>`, `<=` read as typed.
- **Never more than ~4 lines of prose** on screen besides code. Lists build one item at a time.

### Visual language
The series palette, kept so the video looks like its neighbours without referring to them:
- **Ground and type:** near-black ground `#16181d`, warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Code modes:** exec blue `#6aa9ff`, spec lilac `#b39dff`, proof and ghost teal `#5ec4b6`; a thin bar in each code line's gutter shows its mode; keywords (`requires`, `ensures`, `invariant`, `decreases`, `proof`, `assert`, `forall`, `by`) are teal.
- **Verdicts:** green `#5fd99a` ✓, red `#ff6b6b` ✗, amber `#ffbf5e` ?.
- **The solver** is a slate-grey (`#9aa3b5`) machine labelled *Z3*. A question goes in, a verdict comes out. It never shows its insides: when automation fails, the video shows what the solver was missing, not how it searches.
- **Triggers and "what the solver sees"** are gold `#ffbf5e`.
- **Trusted, assumed or unverified** things (`assume`, `admit`, `external_body`) are orange `#e08a5b` with a small padlock.
- **Ghost erasure:** when code is compiled (S6.2), the lilac and teal lines fade and only the blue lines remain.
- **Contracts** are a card on the function: `requires` above, `ensures` below.

### Recurring elements
1. **The Z3 machine and its ledge.** The slate machine with an intake slot on its left and a narrow ledge on its right. Facts that have been proved, or handed over as assumptions, sit on the ledge as small tokens where later steps can reach them (a fact proved by a specialist in S7.2, the computed `pow(2, 8) == 256` in S9.1–S9.2, a `calc!` conclusion in S11.3). It is introduced in S0.1 and is on screen wherever the solver is.
2. **The cause strip.** The seven usual causes, built in S2.2, then a thin strip along the bottom of later slides with the current cause lit: *wrong claim · quantifiers · hidden bodies · induction · collections · arithmetic · too slow*. Lit: *collections* in S3–S4; *induction* in S5 (and *collections* too in S5.5); *arithmetic* in S7–S9; *quantifiers* and *too slow* in S10; *hidden bodies* and *too slow* in S11.1, *too slow* in S11.2–S11.4. In S13 the tiles light as the checklist names them. Not shown in S0, S1, S6 and S12. It never animates except where noted.
3. **The side room.** A small sealed room drawn beside the Z3 machine, with a door and its own machine inside: a specialist mode's separate query. Introduced in S7.2 ("Picture a side room"), empty in S7.3, holding a whole lemma in S7.4, called back for `bit_vector` in S8.1 and in the outro's rule (S13.1).
4. **The Fibonacci strip.** The cells 0, 1, 1, 2, 3, 5, 8, 13 … under the lilac `fib`, the running example of S2.1, S5, S6.2, S9.3 and S11.4.
5. **The countdown ring.** Top-right, empties over 4 s, on the three pause beats only, a soft tick per second and a chime when it empties.

### Running examples (all from the source or the checks)
- **Three true facts** (S0): `x * (y + z) == x * y + x * z`, `a & b == b & a`, `pow(2, 8) == 256`, each rejected, each fixed by its own mode.
- **`lemma_len_intersect`** (S3, S11.2): the overlap of two sets is no bigger than the first; the worked debugging session with `assert` and `assume`.
- **Fibonacci** (S2.1, S5, S6.2, S9.3, S11.4): `fib`, the loop `fib_impl` and its invariants, `lemma_fib_is_monotonic`, `CheckedU64`, `fib(93)` computed exactly.
- **The account balance** (S5.5): `non_negative`, two errors with one cause.
- **`bound_check`** (S7.2–S7.4): `x * y <= 100` in the side room.
- **`trigger_forever2`** (S10.2): three quantifiers, one feeding itself.

### Pause beats (4 s countdown ring each)
1. **S5.3, An empty lemma.** `lemma_fib_is_monotonic` is stated with an empty body and called inside `fib_impl`'s loop. Run Verus: which function turns red? *(Only the lemma: `postcondition not satisfied` under `fib(i) <= fib(j)`; `fib_impl` verifies, because callers see only the contract. `4 verified, 1 errors`.)*
2. **S7.3, No requires on the room.** `bound_check` requires `x <= 8` and `y <= 8`, but its `assert(x * y <= 100) by (nonlinear_arith);` has no `requires` of its own. Does that assert verify? *(No: `assertion failed`. The specialist sees only that `x` and `y` are `u32`s; the function's `requires` stay outside, and two `u32`s can multiply to far more than 100.)*
3. **S9.2, After a computation.** `assert(pow(2, 8) == 256) by (compute);` then `assert(pow(2, 9) == 512);` with no `by`. Does the second verify? *(Yes: one ordinary unfolding gives `2 * pow(2, 8)`, and the computed fact, now an assumption, fills in 256. Without the first line it fails.)*

---

## S0. Cold open (~0.9 min) *[premise of the solver pages, p. 149; one example each from pp. 151–159, 160–164, 178–181]*

**S0.1: Three true facts**
- Three facts, each a one-line `assert` in its own small teal proof function (three functions, because with all three in one function Verus reports only two of the failures, behind a `not all errors may have been reported` note), with the lilac `pow` below:
  ```rust
  proof fn fact1(x: int, y: int, z: int) {
      assert(x * (y + z) == x * y + x * z);
  }
  proof fn fact2(a: u32, b: u32) {
      assert(a & b == b & a);
  }
  proof fn fact3() {
      assert(pow(2, 8) == 256);
  }
  ```
- Each is checkable on paper: school algebra; a four-row truth table; eight 2s multiplied.
- Verus rejects all three: `error: assertion failed` under each, and `verification results:: 2 verified, 3 errors`.

*Voiceover (recorded, F01, 23.1 s; cues s1 1.5 · s2 19.8):*
> Here are three facts. {s1} The first is school algebra: multiply out the brackets. The second says a bitwise and gives the same answer either way round: a four-row truth table settles it. The third says two to the eighth is two hundred and fifty-six. All true, and easy to check on paper. {s2} Hand them to Verus, and it rejects all three.

*Animation, slide S0-1 · Three true facts*
- Opening: the three teal cards stand in a column, `pow` low on the left; the Z3 machine (recurring element 1) waits on the right, its intake slot dark.
- Each fact is worked by hand beside its card, in a pencil-grey hand: on "brackets." (4.9 s) the `x` of *x(y + z)* splits into two copies that arc onto `y` and `z`, leaving *xy + xz*; on "four-row" (10.6 s) a tiny truth table fills one row at a time, its last two columns matching row by row; on "two" (13.9 s) eight 2s line up, and on "fifty-six." (15.8 s) they fold pairwise, four 4s, two 16s, one 256.
- At {s2} (19.8 s), "Hand them to Verus", the three cards slide into the intake one after another; on "rejects" (21.4 s) they come back out, each with a red ✗ and `assertion failed`, and the results line types itself: `2 verified, 3 errors`. The hand-worked notes stay: true on paper, refused by the machine.

**S0.2: Each has its own tool**
- The same three asserts in one function, each with its suffix (the real file, `5 verified, 0 errors`):
  ```rust
  proof fn three_true_facts(x: int, y: int, z: int, a: u32, b: u32) {
      assert(x * (y + z) == x * y + x * z) by (nonlinear_arith);
      assert(a & b == b & a) by (bit_vector);
      assert(pow(2, 8) == 256) by (compute);
  }
  ```
- Each fact was missing something different. The plan: find out what the solver is missing; hand it over; deal with a solver that is just slow.
- Title: **True but Unproved**.

*Voiceover (recorded, F02, 27.5 s; cues s1 2.7 · s2 6.4 · s3 9.5 · s4 15.4 · s5 25.5):*
> Now add one small thing to each. {s1} The first gets by nonlinear arith. Green. {s2} The second, by bit vector. Green. {s3} The third, by compute. Green. Each fact was missing something different. {s4} So this video is about what to do when a true fact won't go through: find out what the solver is missing, hand it over, and deal with a solver that's just slow. {s5} True, but unproved.

*Animation, slide S0-2 · Each has its own tool*
- Opening: the three asserts in one card, each with a red ✗, and at the end of each line a notch cut into the card's edge, each a different shape: a wave (multiplication), square teeth (bits), a staircase (unfolding).
- At {s1} (2.7 s), on "nonlinear" (3.9 s), a teal tab reading `by (nonlinear_arith)`, with a wave-shaped edge, slides in from the right and seats in the first notch; on "Green." (5.5 s) its ✗ turns ✓. At {s2} (6.4 s) the square-toothed `by (bit_vector)` seats in the second, green on "Green." (8.6 s); at {s3} (9.5 s) the stepped `by (compute)` in the third, green on "Green." (11.6 s), and the results line reads `5 verified, 0 errors`.
- On "different." (14.3 s) the three tabs lift a hair out of their notches, so the three edges show side by side: no tab would fit another's line.
- At {s4} (15.4 s) the card slides left and three plan cards appear on the right, one per phrase: *find the gap* on "find" (19.8 s), *hand it over* on "hand" (21.9 s), *when it's slow* on "slow." (24.6 s).
- At {s5} (25.5 s) the rest dims and the title sets: **True** on "True," (25.5 s), *but unproved* on "unproved." (26.6 s), the second half in the pale grey of something not yet earned.

---

## S1. What to carry in (~0.8 min) *[refresher; no source pages]*

**S1.1: What to carry in**
- **Contracts:** `requires`, what callers must promise; `ensures`, what the function promises. Callers see the contract, never the body. A lemma is a proof function whose `ensures` is a fact you can call up. Example card: `lemma_fib_is_monotonic` (`requires i <= j`, `ensures fib(i) <= fib(j)`).
- **`assert` asks, `assume` tells:** `assert(P)` asks the solver to prove `P` here; `assume(P)` tells it to take `P` on trust. A finished proof has no `assume`.
- **Loops and recursion:** an invariant is true on entry, after every lap and at the exit. By default a recursive definition is unfolded one level: `pow(2, 8)` becomes `2 * pow(2, 7)` and stops.
- **Spec arithmetic is mathematics:** `int` and `nat` never overflow; a `u64` in running code must be proved to fit.

*Voiceover (recorded, F03, 48.4 s; cues s1 2.2 · s2 17.4 · s3 26.0 · s4 40.9):*
> Here's what the rest relies on. {s1} A contract: requires, what callers must promise; ensures, what the function promises. Callers see the contract, never the body. A lemma is a proof function whose ensures is a fact you can call up. {s2} An assert asks the solver to prove something. An assume tells it to take something on trust. A finished proof has none. {s3} A loop needs an invariant: true on entry, after every lap, and at the exit. And by default a recursive definition is unfolded one level: pow of two and eight becomes two times pow of two and seven, and stops. {s4} Spec arithmetic on int and nat never overflows. A u64 in running code must be proved to fit.

*Animation, slide S1-1 · What to carry in*
- Four tiles in a 2 × 2 grid, built one at a time; only the current tile moves. At {s1} (2.2 s) tile 1: the lemma card, its contract on top and its body below. On "requires," (3.4 s) and "ensures," (6.3 s) the two halves of the contract light in turn with their labels.
- On "never" (11.1 s), `linear-progressive-blur`, the video's only one: the card stays sharp at the contract and goes softer and softer down through the body, as a caller sees it. It holds through "body." and eases off by "lemma" (12.8 s); on "call" (16.4 s) the `ensures` line lifts off the card as a small token, a fact you can call up.
- At {s2} (17.4 s) tile 2: a teal `assert(P)` on "asks" (18.2 s), an arrow from it to a small Z3 labelled *prove this here*; on "assume" (20.9 s) an orange dashed `assume(P)` with a padlock that snaps shut on "trust." (23.0 s); on "none." (25.1 s) the orange line is struck through.
- At {s3} (26.0 s) tile 3: a small lathe holding a workpiece, a chalk mark on its chuck and a fixed pointer above it. The lathe starts with the mark under the pointer on "entry," (28.5 s); the chuck turns once and the mark comes round under the pointer again on "lap," (29.8 s); the lathe stops with the mark under the pointer on "exit." (30.8 s). On "pow" (36.0 s) a folded card `pow(2, 8)` opens once, on "becomes" (37.1 s), into `2 * pow(2, 7)`; the inner `pow(2, 7)` stays folded on "stops." (39.9 s).
- At {s4} (40.9 s) tile 4: two rulers. On "never" (43.2 s) the `int`/`nat` ruler runs off both edges of the tile; on "u-sixty-four" (44.9 s) a `u64` ruler ends at a wall marked `u64::MAX`, and on "proved" (47.3 s) a value marker slides up to stop just short of the wall, a teal bracket under it.

---

## S2. Why a true fact fails (~1.2 min) *[pp. 149–150; `--expand-errors` from the closing checklist]*

**S2.1: First suspect: the statement**
- A lemma claiming Fibonacci numbers strictly increase:
  ```rust
  proof fn lemma_fib_is_monotonic(i: nat, j: nat)
      requires
          i < j,
      ensures
          fib(i) < fib(j),
      decreases j - i,
  { … }
  ```
  `error: postcondition not satisfied`, `failed this postcondition` under `fib(i) < fib(j)`; `2 verified, 1 errors`.
- Check the claim: `fib(1)` and `fib(2)` are both 1. "Strictly increasing" is false, and Verus is right.
- When a claim has parts, run with `--expand-errors`. `in_order(a, b, c)` is `&&& a <= b &&& b <= c`; `assert(in_order(0, x, 5))` with `requires 0 <= x <= 10` fails, and the expansion marks each part:
  ```
  error: assertion failed
     |     assert(in_order(0, x, 5));
     |            ^^^^^^^^^^^^^^^^^ assertion failed
  note: diagnostics via expansion
     |     &&& b <= c
  in_order(0, x, 5)
  |   0 <= x ✔
  |   x <= 5 ✘
  +---
  ```

*Voiceover (recorded, F04, 35.9 s; cues s1 3.9 · s2 10.9 · s3 20.2):*
> When a proof fails, the first suspect is the claim. {s1} This lemma says Fibonacci numbers strictly increase. Verus says the postcondition isn't satisfied. {s2} Check the claim: the first two Fibonacci numbers after zero are both one. Strictly increasing is false, and Verus is right. {s3} When a claim has parts, run Verus with expand errors. This assert calls in order, two comparisons joined together, and the expanded error checks each one: zero at most x, yes; x at most five, no.

*Animation, slide S2-1 · First suspect: the statement*
- At {s1} (3.9 s) the strict lemma's card; on "postcondition" (8.6 s) the terminal under it prints the real message, the caret under `fib(i) < fib(j)`.
- At {s2} (10.9 s) the Fibonacci strip (recurring element 4) slides in under the card, and above each cell stands a steel bar cut to that cell's value. A scriber is drawn across the bar tops from left to right, its line supposed to climb at every bar (`fib(i) < fib(j)`); on "both" (14.9 s) it runs flat across the two 1s, whose tops are flush: the `<` between them turns to `=`, the two cells red. On "right." (19.0 s) a green tick goes to Verus, not to the claim.
- At {s3} (20.2 s) the lemma and strip slide away; the `in_order` card and a terminal headed `verus --expand-errors`. On "calls" (25.3 s) the single failed line `in_order(0, x, 5)` sits as one laminated board, two strips glued face to face; on "checks" (30.0 s) a chisel splits it along the glue line into its two strips, one per part, one per row. On "yes;" (33.2 s) `0 <= x` gets ✔; on "no." (35.6 s) `x <= 5` gets ✘.

**S2.2: The map of this video**
- When a fact won't go through, the usual causes: the statement is wrong; a quantifier is used only when its trigger matches; a definition is hidden from the solver; loops and recursive proofs need an induction the solver won't invent; collections built two ways aren't known equal until you ask; some arithmetic is left out on purpose; some proofs run out of budget.
- No solver can decide every formula; Z3 is good, not complete. But usually it is missing one fact you can hand it.

*Voiceover (recorded, F05, 35.2 s; cues s1 4.5 · s2 6.2 · s3 12.4 · s4 21.2 · s5 23.8 · s6 26.6):*
> When a fact won't go through, there's a short list of usual causes. {s1} The statement might be wrong. {s2} A quantifier is only used when its trigger matches. A definition may be hidden from the solver. {s3} Loops and recursive proofs need an induction the solver won't invent. Collections built two ways aren't known to be equal until you ask. {s4} Some arithmetic is left out on purpose. {s5} And some proofs simply run out of budget. {s6} No solver can decide every formula; Z3 is good, not complete. But usually it's just missing one fact you can hand it.

*Animation, slide S2-2 · The map of this video*
- The Z3 machine in the centre, *a true fact fails* above it. Seven tiles take their places in a ring around it, each when it is named, each with a small icon that does one thing as it lands.
- At {s1} (4.5 s) *wrong claim*: a struck-through claim. At {s2} (6.2 s) *quantifiers*: a gold `∀` whose small trigger lights on "matches." (8.6 s); on "hidden" (10.8 s) *hidden bodies*: a definition card whose body is covered by a shut blind.
- At {s3} (12.4 s) *induction*: a short row of dominoes, the first tipping on "induction" (14.4 s); on "Collections" (16.8 s) *collections*: two differently built sets with an `=?` between them.
- At {s4} (21.2 s) *arithmetic*: `x * y`, `&` and `pow` in a tray with a closed lid. At {s5} (23.8 s) *too slow*: a gauge whose needle drops to empty on "budget." (25.6 s).
- At {s6} (26.6 s) an eighth place in the ring stays empty, a faint amber ? in it: no solver decides everything. On "missing" (33.2 s) the seven tiles drop and fold into a thin strip along the bottom of the screen (recurring element 2), where they stay for the rest of the video.

---

## S3. Asking questions (~2.7 min) *[pp. 124–135]*

**S3.1: A true lemma, rejected**
- The overlap of `s1` and `s2`, their intersection, can't have more elements than `s1`.
- The proof is an induction on the size of `s1`: if `s1` is empty, nothing to do; otherwise choose an element `a`, remove it, and call the lemma on the smaller set:
  ```rust
  pub proof fn lemma_len_intersect<A>(s1: Set<A>, s2: Set<A>)
      ensures
          s1.intersect(s2).len() <= s1.len(),
      decreases s1.len(),
  {
      if s1.is_empty() {
      } else {
          let a = s1.choose();
          lemma_len_intersect(s1.remove(a), s2);
      }
  }
  ```
- True, and Verus says no: `postcondition not satisfied`, `failed this postcondition` under the `ensures`, `at the end of the function body` under the `if`; `1 verified, 1 errors`. Find out what is missing by asking questions.

*Voiceover (recorded, F06, 30.6 s; cues s1 8.7 · s2 20.5):*
> Here's a fact about sets. The overlap of s1 and s2, their intersection, can't have more elements than s1. {s1} The proof is an induction on the size of s1: if s1 is empty, there's nothing to do; otherwise choose an element a, remove it, and call the lemma on the smaller set. {s2} True, and Verus says no: postcondition not satisfied. So what's it missing? Find out the way you'd debug anything: ask questions.

*Animation, slide S3-1 · A true lemma, rejected*
- Right: two set clouds, `s1` lilac and `s2` blue, five dots in `s1`. On "overlap" (2.2 s) they drift together and the overlap shades gold. On "can't" (6.1 s) each gold dot is joined by a thin line to its own dot in `s1`: every element of the overlap has a partner in `s1`, so the overlap can't be bigger.
- At {s1} (8.7 s) the lemma card on the left. On "choose" (15.7 s) a small pincer takes one dot, *a*, from `s1`; on "remove" (17.1 s) it lifts it out; on "call" (18.2 s) a smaller copy of the lemma card nests inside the first, its `s1` cloud one dot lighter.
- At {s2} (20.5 s) a terminal slides up with the real message, the caret under the `ensures`; the nested cards stay, true but unproved.
- On "questions." (29.7 s) a blinking cursor appears at the end of the lemma's body: the place where questions will be typed.

**S3.2: Is that the only problem?**
- First question: is the postcondition the only problem? Assume it at the very end: `2 verified, 0 errors`. `assume` asks: if this one fact held, would everything else go through? Yes, so that is the only gap.
- Copy the `assume` into each branch: still green.
- Turn one copy into an `assert`, so it must be proved: the empty branch's `assert(s1.intersect(s2).len() <= s1.len())` fails with `assertion failed`. That is where to dig.
- *An `assume` is a question to the solver, not an answer you leave in the code.*

*Voiceover (recorded, F07, 30.1 s; cues s1 6.3 · s2 15.4 · s3 19.3):*
> First question: is the postcondition the only problem? Assume it, at the very end. {s1} Now it verifies. assume asks: if this one fact held, would everything else go through? Yes. So that's the only gap. {s2} Copy the assume into each branch. Still green. {s3} Turn one copy into an assert, so it must be proved. The empty branch fails: that's where to dig. An assume is a question, not an answer you leave in the code.

*Animation, slide S3-2 · Is that the only problem?*
- On "Assume" (4.1 s) an orange dashed line, `assume(s1.intersect(s2).len() <= s1.len());`, drops into the cursor's place at the end of the body.
- At {s1} (6.3 s) a green tide rises from the bottom of the card to its top, line by line: with that one fact granted, everything above goes through. On "gap." (14.6 s) the tide line settles just above the orange line, which keeps its orange: the one hole.
- At {s2} (15.4 s) the `if`/`else` is drawn as a fork in the card's gutter; the orange line splits in two and each copy slides up its own branch of the fork. On "green." (18.4 s) both branches stay green.
- At {s3} (19.3 s), on "assert," (20.8 s), the copy in the empty branch flips over like a tile, orange face to solid teal face; on "fails:" (23.9 s) that branch goes red, and on "dig." (25.5 s) a small stake is driven in beside it.
- On "question," (27.3 s) the caption: *assume = a question to the solver, not an answer.*

**S3.3: Walking the assume upward**
- The empty branch. The goal is at the bottom. What is known? `assert(s1.len() == 0)`: yes.
- The goal would follow if the overlap's length were zero: `assume(s1.intersect(s2).len() == 0)`; the goal goes through.
- Make that an `assert` and ask again: what would make it true? The overlap being empty: `assume(s1.intersect(s2) == Set::<A>::empty())`: green. Each step trades the goal for something simpler that implies it.
- Now the gap is plain, and `=~=` proves it, comparing the two sets element by element: `assert(s1.intersect(s2) =~= Set::<A>::empty());` verifies. The solver won't compare differently built collections unless you ask.

*Voiceover (recorded, F08, 37.3 s; cues s1 4.6 · s2 8.8 · s3 15.2 · s4 26.9):*
> Walk the assume up the empty branch. The goal is at the bottom. {s1} What's known? The length of s1 is zero: yes. {s2} The goal would follow if the overlap's length were zero too. Assume that: the goal goes through. {s3} Make it an assert and ask again: what would make it true? The overlap being empty. Assume that: green. Each step trades the goal for something simpler that implies it. {s4} Now the gap is plain, and tilde-equals proves it, by comparing the two sets element by element. The solver won't compare differently built collections unless you ask.

*Animation, slide S3-3 · Walking the assume upward*
- The empty branch as a ladder, the goal on the bottom rung, lit red; the camera low, looking up.
- At {s1} (4.6 s) a teal rung below the goal, `assert(s1.len() == 0)`, lights with ✓ on "yes." (8.0 s): known.
- At {s2} (8.8 s) an orange rung appears above the goal, `assume(s1.intersect(s2).len() == 0)`; on "through." (14.3 s) a short arrow runs down from it to the goal, which turns green.
- At {s3} (15.2 s) the rung turns teal (now asked, not granted) and a new orange rung appears above it, `assume(s1.intersect(s2) == Set::<A>::empty())`; green on "green." (22.2 s). On "simpler" (25.1 s) the camera climbs the ladder once: each rung shorter than the one below.
- At {s4} (26.9 s) the top rung becomes `assert(s1.intersect(s2) =~= Set::<A>::empty())`. On "comparing" (30.6 s) the two clouds, the overlap and the empty set, sit side by side and a comb passes through both at once, tooth by tooth: no element in one that is missing from the other. Green on "element." (32.6 s).

**S3.4: What I know, what I want**
- The other branch. Write what the recursive call gives right above what you want, lined up:
  ```
  s1.remove(a).intersect(s2).len() <= s1.remove(a).len()   // we know this
  s1          .intersect(s2).len() <= s1          .len()   // we want this
  ```
- The right-hand sides are easy: `assert(s1.remove(a).len() == s1.len() - 1)` ✓.
- What is left is the overlap. `assert(s1.intersect(s2).len() <= s1.intersect(s2).remove(a).len() + 1)` ✓ (intersect, then remove `a`), but `assert(s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1)` ✗ `assertion failed` (remove `a`, then intersect).
- Same set, built in two orders. The solver knows one size, not that the two are equal.

*Voiceover (recorded, F09, 34.6 s; cues s1 14.6 · s2 18.8 · s3 28.8):*
> The other branch. Write what the recursive call gives right above what you want, lined up. We know the overlap of s1 without a is no bigger than s1 without a. We want the same for s1 itself. {s1} The right-hand sides are easy: removing a takes one away. {s2} What's left is the overlap. Intersect, then remove a: the solver can bound that. Remove a, then intersect: it can't. {s3} Same set, built in two orders. The solver knows one size, not that the two are equal.

*Animation, slide S3-4 · What I know, what I want*
- On "Write" (1.7 s) the two lines appear one above the other, ragged. On "lined" (5.2 s) the second line's pieces slide sideways and gaps open in it until each piece sits under its partner: `.intersect(s2).len() <=` over `.intersect(s2).len() <=`, `.len()` over `.len()`.
- At {s1} (14.6 s) the right-hand sides light; on "away." (17.9 s) `s1.remove(a).len()` rewrites to `s1.len() - 1` and its assert gets ✓.
- At {s2} (18.8 s) the two real asserts appear under each other. On "bound" (24.1 s) the first gets ✓; on "can't." (27.8 s) the second gets ✗ `assertion failed`.
- At {s3} (28.8 s) the two orders as two short rows of stations, `s1 → intersect s2 → remove a` and `s1 → remove a → intersect s2`. `mirror`, the video's only one: on "Same" (28.8 s) the first row is reflected across a vertical axis to give the second, the two stations trading places, and both rows end at the same gold cloud on "orders." (30.4 s). On "equal." (33.9 s) an `=` between the two results stays grey with a small `?`: the solver has not been told.

**S3.5: Finished, then cleaned**
- The missing fact: `assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));`. With it the whole lemma verifies, every `assume` gone: `2 verified, 0 errors`.
- A finished proof has no `assume`; `verus --no-cheating` rejects any that remain (``error: `assume`/`admit` not allowed with `--no-cheating` ``).
- Then clean up: keep enough asserts to explain the proof, wrap each helper fact in an `assert … by` block, say why in a comment, delete the rest. Still `2 verified, 0 errors`:
  ```rust
  if s1.is_empty() {
      // s1 is empty, so the overlap is s1 itself
      assert(s1.intersect(s2).len() == 0) by {
          assert(s1.intersect(s2) =~= s1);
      }
  } else {
      let a = s1.choose();
      lemma_len_intersect(s1.remove(a), s2);
      // remove-then-intersect is intersect-then-remove
      assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {
          assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));
      }
  }
  ```

*Voiceover (recorded, F10, 24.1 s; cues s1 1.8 · s2 7.5 · s3 13.2):*
> That's the missing fact. {s1} Put the tilde-equals line in, and the whole lemma verifies, with every assume gone. {s2} A finished proof has no assume, and Verus with no-cheating rejects any that remain. {s3} Then clean up. Keep enough asserts to explain the proof, wrap each helper fact in an assert-by block, say why in a comment, and delete the rest. It still verifies.

*Animation, slide S3-5 · Finished, then cleaned*
- Opening: the other branch with all its scaffolding asserts, one line short.
- At {s1} (1.8 s) the lines below the gap part and the gold `=~=` line slides in between them. On "verifies," (4.6 s) the results line reads `2 verified, 0 errors`; on "gone." (6.6 s) the last orange line in the empty branch fades out.
- At {s2} (7.5 s) a grey strip fades in under the card with `verus --no-cheating` and its real message, and *a finished proof has no assume*. It does not move.
- At {s3} (13.2 s) the clean-up. On "Keep" (14.6 s) the two lines worth keeping get a small pin each; on "wrap" (17.0 s) a teal `by { … }` bracket folds around each one; on "comment," (20.6 s) the two comments type themselves above them. On "delete" (21.4 s), `tear`, the video's only one: the unpinned scaffolding lines are torn off along a perforation and fall away in one strip, leaving the short version. On "verifies." (23.1 s) `2 verified, 0 errors` again.

---

## S4. Equal elements (~0.6 min) *[pp. 165–167]*

**S4.1: Equal elements, equal values**
- Your own types work the same way. A struct holds a sequence and a set; `f1` and `f2` have the same contents, built differently:
  ```rust
  struct Foo { a: Seq<int>, b: Set<int> }
  let f1 = Foo { a: seq![1, 2, 3], b: set!{4, 5, 6} };
  let f2 = Foo { a: seq![1, 2].push(3), b: set!{5, 6}.insert(4) };
  assert(f1 == f2);   // assertion failed
  ```
- Compare each field with `=~=` (`f1.a =~= f2.a`, `f1.b =~= f2.b`), and then `f1 == f2` verifies. Or mark the struct `#[verifier::ext_equal]`, and one `assert(f1 =~= f2)` covers every field.
- `=~=` looks only one level down: on a sequence of sets it fails; the deep version `=~~=` verifies.
- Inside `assert`, `ensures` and `invariant`, `==` on collections already means `=~=`.

*Voiceover (recorded, F11, 36.0 s; cues s1 9.3 · s2 11.9 · s3 16.9 · s4 22.0 · s5 29.4):*
> Your own types work the same way. This struct holds a sequence and a set; f1 and f2 have the same contents, built differently. {s1} Assert they're equal: it fails. {s2} Compare each field with tilde-equals, and then plain equality goes through. {s3} Or mark the struct ext equal, and one tilde-equals covers every field. {s4} Tilde-equals looks only one level down. For a sequence of sets, use the deep version, tilde-tilde-equals. {s5} And inside assert, ensures and invariant, double-equals on collections already means tilde-equals.

*Animation, slide S4-1 · Equal elements, equal values*
- Two closed cabinets, `f1` and `f2`, each with two drawers, `a` (a row) and `b` (a cloud). On "built" (8.0 s) `f2`'s drawers fill differently: a 3 is pushed onto the end of its row, a 4 dropped into its cloud.
- At {s1} (9.3 s) the two cabinets slide together face to face, drawers shut; on "fails." (11.0 s) they bounce apart with a ✗: compared shut, they are just two things.
- At {s2} (11.9 s) both drawers pull open; thin lines join each element to its twin, drawer by drawer, on "tilde-equals," (13.3 s); on "through." (16.1 s) the cabinets close and meet with ✓.
- At {s3} (16.9 s) a tag `#[verifier::ext_equal]` hangs on the `Foo` cabinet; on "one" (19.4 s) a single `=~=` pulls both drawers open at once.
- At {s4} (22.0 s) a sequence of sets as a row of sealed envelopes, each holding a set; on "down." (24.1 s) `=~=` lays the row open, but the envelopes stay sealed (✗); on "deep" (26.8 s) `=~~=` slits every envelope in turn and compares what is inside (✓). At {s5} (29.4 s) three chips, `assert`, `ensures`, `invariant`, and inside each the `==` glyph morphs into `=~=` on "means" (34.6 s).

---

## S5. Loop invariants (~2.8 min) *[pp. 136–144]*

**S5.1: A loop with no invariant**
- Fibonacci as a spec: 0, 1, then each number is the sum of the two before.
- A Rust loop that computes it, `prev` and `cur` walking along. Its contract: if `fib(n)` fits in a `u64`, return it (`requires fib(n as nat) <= u64::MAX`, `ensures result == fib(n as nat)`); the loop has `decreases n - i` and no invariant.
- Two errors: `postcondition not satisfied` under `result == fib(n as nat)`, and `possible arithmetic underflow/overflow` under `cur + prev`; `2 verified, 2 errors`.
- With no invariant, a loop is a black box: afterwards Verus knows only that the condition is false.

*Voiceover (recorded, F12, 30.5 s; cues s1 8.4 · s2 17.8 · s3 23.1):*
> Now a loop. Here's Fibonacci as a spec: zero, one, then each number is the sum of the two before. {s1} And a Rust loop that computes it, with prev and cur walking along. Its contract: if fib of n fits in a u64, return it. {s2} Two errors: the postcondition, and cur plus prev might overflow. {s3} With no invariant, a loop is a black box. Afterwards, Verus knows only that the condition is false.

*Animation, slide S5-1 · A loop with no invariant*
- Right: the lilac `fib` card. On "zero," (3.9 s) and "one," (4.6 s) the strip's first two cells appear; on "sum" (6.6 s) each further cell is built by two short arcs from the two cells before it, 1, 2, 3, 5, 8, 13.
- At {s1} (8.4 s) the blue `fib_impl` card on the left; on "walking" (11.5 s) two cursors, `prev` and `cur`, step along the strip together. On "contract:" (13.0 s) the contract card clips onto the function.
- At {s2} (17.8 s) the two errors. On "overflow." (21.8 s) the sum cell under the cursors grows a digit too many and spills over its border, red.
- At {s3} (23.1 s), on "black" (25.3 s), a sheet-metal cover is set over the loop's body and its four corner bolts are driven in turn, until only `while i < n` shows above it. On "false." (29.8 s) a small nameplate stamped `!(i < n)` is screwed to the cover: all that can be read from outside.

**S5.2: One fact at a time**
- Add to the invariant one fact at a time. `cur == fib(i as nat)`: still red. At the exit Verus knows `i >= n`, not `i == n`, and it can't keep the invariant over a lap without knowing `prev` (`invariant not satisfied at end of loop body`).
- Add `0 < i <= n`: the postcondition holds.
- Add `prev == fib((i - 1) as nat)`, and repeat `fib(n as nat) <= u64::MAX`, because a loop doesn't see the function's `requires`. Now only `possible arithmetic underflow/overflow` under `cur + prev` is left; `3 verified, 1 errors`.
- A real gap: `fib(n)` fits under the ceiling; nothing says the numbers before it do. That is a fact about `fib`, not about the loop.

*Voiceover (recorded, F13, 40.6 s; cues s1 3.4 · s2 15.4 · s3 20.9 · s4 31.4):*
> So add to the invariant one fact at a time. {s1} cur equals fib of i: still red. At the exit Verus knows i is at least n, not equal to n, and it can't keep the invariant over a lap without knowing prev. {s2} Add: i is above zero and at most n. The postcondition holds. {s3} Add prev equals fib of i minus one, and repeat that fib of n fits: a loop doesn't see the function's requires. Now only the overflow is left. {s4} And it's a real gap. We know the last number fits under the ceiling. Nothing says the ones before it do. That's a fact about fib, not about the loop.

*Animation, slide S5-2 · One fact at a time*
- The loop card with an empty `invariant` block, and under it a number line for `i`.
- At {s1} (3.4 s) `cur == fib(i as nat)` is written into the block, still red. On "least" (9.1 s) the number line shades everything from `n` rightwards: what Verus knows at the exit. The postcondition needs the single point `n`, marked with a hollow dot.
- At {s2} (15.4 s) `0 < i <= n` is written in; on "most" (17.8 s) a second shading from the left closes in, and the two shadings pinch together on the one point `n`. On "holds." (19.9 s) the postcondition goes green.
- At {s3} (20.9 s) `prev == fib((i - 1) as nat)` is written in; on "repeat" (24.0 s) a thin gold copy-line runs from the function's `requires` down into the invariant block, and the copied line appears there. On "left." (30.6 s) only the overflow mark is still red.
- At {s4} (31.4 s) bars of `fib` rise under a dashed ceiling `u64::MAX`. On "fits" (34.2 s) the last bar, `fib(n)`, stops just under it; on "Nothing" (35.7 s) every bar before it turns to a dashed outline with a `?` where its top should be: not known to fit. On "fib," (38.8 s) the ceiling and the bars slide across to the `fib` card: a fact about `fib`.

**S5.3: Your turn: an empty lemma** *(pause 1)*
- State the fact as a lemma, with an empty body, and call it in the loop for `i` and `n`:
  ```rust
  proof fn lemma_fib_is_monotonic(i: nat, j: nat)
      requires
          i <= j,
      ensures
          fib(i) <= fib(j),
  { }
  ```
  `proof { lemma_fib_is_monotonic(i as nat, n as nat); }` after `i = i + 1`.
- The lemma has no proof. Run Verus: which function turns red? *[countdown ring, 4 s]*
- Reveal: only the lemma, `postcondition not satisfied` under `fib(i) <= fib(j)`; `fib_impl` verifies; `4 verified, 1 errors`. Callers see only the contract, so you can state the lemma you wish you had, check it is enough, and prove it afterwards.

*Voiceover (recorded, F14, 31.5 s; cues s1 11.8 · s2 20.6; gap 16.6–20.6 s):*
> So state the fact as a lemma: if i is at most j, fib of i is at most fib of j. Give it an empty body, and call it in the loop, for i and n. {s1} The lemma has no proof. Run Verus: which function turns red? <gap 4> {s2} Only the lemma. The loop function is green, because callers see only the contract. So you can state the lemma you wish you had, check it's enough, and prove it afterwards.

*Animation, slide S5-3 · Your turn: an empty lemma*
- Left, the lemma card with its contract on the front and its empty body `{ }` below; right, the loop with the `proof { … }` line. On "call" (9.0 s) the loop's call is drawn as a tenon on the end of a short rail; it slides into a mortise cut in the lemma card's contract face. The body behind the face is never touched.
- At {s1} (11.8 s) the question sits under the cards: *The lemma has no proof yet. Run Verus: which function turns red?* The countdown ring (recurring element 5) runs top-right through the gap, 16.6–20.6 s; nothing else moves.
- At {s2} (20.6 s), on "lemma." (21.3 s), the empty body lights red with the real message. On "contract." (25.7 s) a green pulse runs through the mortise-and-tenon joint from the contract into the loop, which turns green: the loop is joined to the contract and nothing else.
- On "wish" (27.9 s) a small paper note is pinned over the empty body, *IOU: proof*; on "afterwards." (30.7 s) it gets a date line, *later*.

**S5.4: Proving the lemma**
- Split into cases, and put `assume(false)` in the one that looks hard. Verus accepts it (`5 verified, 0 errors`): the other three cases need nothing.
- Replace the placeholder with a recursive call for `j - 1`, and add `decreases j - i` so the recursion ends:
  ```rust
  proof fn lemma_fib_is_monotonic(i: nat, j: nat)
      requires
          i <= j,
      ensures
          fib(i) <= fib(j),
      decreases j - i,
  {
      if j < 2 {
      } else if i == j {
      } else if i == j - 1 {
      } else {
          lemma_fib_is_monotonic(i, (j - 1) as nat);
      }
  }
  ```
- Each Fibonacci number is the one before plus something non-negative. Green, and with it the whole program: no overflow, and the right answer (`5 verified, 0 errors`).

*Voiceover (recorded, F15, 26.6 s; cues s1 5.8 · s2 10.2 · s3 21.3):*
> Now prove it. Split into cases, and put assume false in the one that looks hard. {s1} Verus accepts it, and that tells us the other three cases need nothing. {s2} Replace the placeholder with a recursive call for j minus one, and add decreases so the recursion ends. Each Fibonacci number is the one before plus something non-negative. {s3} Green, and with it the whole program: no overflow, and the right answer.

*Animation, slide S5-4 · Proving the lemma*
- The lemma's empty body. On "Split" (1.3 s) two straight cuts slice it into four panes, labelled `j < 2`, `i == j`, `i == j - 1`, `else`; on "assume" (3.0 s) an orange dashed `assume(false)` fills the fourth pane.
- At {s1} (5.8 s), on "three" (8.3 s), the first three panes light green one after another; the fourth stays orange.
- At {s2} (10.2 s) the orange pane swings out and the recursive call swings in; on "decreases" (14.4 s) `decreases j - i` is written under the contract.
- On "Each" (17.0 s) the strip shows `fib(j)` as a bar; on "before" (18.6 s) it splits into the bar for `fib(j - 1)` with a second bar, `fib(j - 2)`, stacked on top; on "non-negative." (20.0 s) the top bar is outlined, *≥ 0*: so `fib(j) >= fib(j - 1)`.
- At {s3} (21.3 s) the lemma goes green; the camera pulls back to the whole program, and on "overflow," (24.3 s) the last red mark, on `cur + prev`, clears.

**S5.5: Two errors, one cause?**
- `non_negative(operations: &[i64]) -> bool` returns true when a running balance never goes below zero. A running sum `s: i128`, three invariants (a bound, `s == sum(operations@.take(i as int))`, and every prefix up to `i` non-negative).
- Two errors remain: `postcondition not satisfied` `at this exit` under `return false;`, and `invariant not satisfied at end of loop body` under `s == sum(operations@.take(i as int))`. Two problems, or one?
- Assume the second one's fact right after the addition, `assume(s == sum(operations@.take((i + 1) as int)));`: both errors vanish (`4 verified, 0 errors`). One problem.
- It is about sequences: a prefix one longer, minus its last element, is the old prefix: `assert(operations@[..i] =~= operations@.take((i + 1) as int).drop_last());` verifies.

*Voiceover (recorded, F16, 36.9 s; cues s1 7.6 · s2 17.6 · s3 27.0):*
> The same tool answers another question. This function returns true when a running balance never goes below zero. {s1} The loop has three invariants, and two errors remain: one at return false, one at the invariant about s. Two problems, or one? {s2} Assume the fact the second is about: after the addition, s is the sum of the first i plus one. Both errors vanish. One problem. {s3} And it's about sequences: a prefix one longer, minus its last element, is the old prefix. Say that with tilde-equals, and it verifies.

*Animation, slide S5-5 · Two errors, one cause?*
- Top: a row of operations as bars, deposits up, withdrawals down (*for example*), with a zero line. On "running" (4.7 s) a line traces the running balance across them, staying above zero to "zero." (6.6 s).
- At {s1} (7.6 s) the loop card; on "false," (12.2 s) and "s." (14.5 s) the two red ✗ marks appear at their lines. On "one?" (16.6 s) each mark hangs from a string, the two strings running up out of sight.
- At {s2} (17.6 s) the orange `assume` line drops in after the addition. On "Both" (24.3 s) one knot is drawn up off-screen: both strings rise together, both marks lift off the card at once. On "One" (25.9 s) the strings are seen to meet in a single knot.
- At {s3} (27.0 s) the operations row again: on "prefix" (29.4 s) the first `i + 1` cells are bracketed; on "minus" (30.8 s) the last cell of the bracket pops out; on "old" (32.4 s) the bracket that is left lies exactly over the old prefix. On "tilde-equals," (34.5 s) the `=~=` line replaces the `assume`, and on "verifies." (35.9 s) `4 verified, 0 errors`.

---

## S6. Overflow (~1.1 min) *[pp. 145–148]*

**S6.1: Three ways out of overflow**
- Verus checks every piece of arithmetic in running code. A plain `x + y` on `u64`s fails: `possible arithmetic underflow/overflow`.
- Bound the inputs: `requires x < 1000000, y < 1000000`, and the sum fits.
- Check at run time: `x.checked_add(y)` returns an `Option<u64>`, and the contract says `None` means exactly that the true sum is too big:
  ```rust
  fn compute_sum_runtime_check(x: u64, y: u64) -> (result: Option<u64>)
      ensures
          match result {
              Some(z) => z == x + y,
              None => x + y > u64::MAX,
          },
  {
      x.checked_add(y)
  }
  ```
  `3 verified, 1 errors` for the file (only the plain one fails).
- Prove it can't overflow, or check and say so in the contract.

*Voiceover (recorded, F17, 29.6 s; cues s1 11.0 · s2 16.6 · s3 25.7):*
> Verus checks every piece of arithmetic in running code, so overflow is always something to prove. This plain addition fails: x plus y might not fit. {s1} One way out: bound the inputs. Under a million each, the sum fits. {s2} Another: check at run time. checked add returns an Option, and the contract says None means exactly that the true sum is too big. {s3} Prove it can't overflow, or check and say so in the contract.

*Animation, slide S6-1 · Three ways out of overflow*
- A `u64` drawn as a steel die with a fixed gap, its width marked `u64::MAX`. Adding is stacking: on "x" (8.6 s) two steel plates, `x` and `y`, of unknown thickness are laid one on the other; on "fit." (10.1 s) the stack is pushed toward the gap and stops short of it: nothing says it is thin enough to pass. The plain card gets its ✗.
- At {s1} (11.0 s), on "bound" (12.4 s), the plates are swapped for two thin shims stamped `< 1000000`; on "fits." (15.6 s) their stack slides through the gap with room to spare.
- At {s2} (16.6 s), on "check" (17.6 s), a hinged guard plate is fitted in front of the die, with two trays behind it, `Some(z)` and `None`. On "None" (22.2 s) the thick plates are stacked once more: the stack trips the guard, which swings it aside onto the `None` tray instead of jamming the die.
- At {s3} (25.7 s) the two working cards stand side by side under the jar: *prove it can't* on "Prove" (25.7 s), *check, and say so* on "check" (27.5 s).

**S6.2: CheckedU64**
- For a chain of operations, `vstd` has checked integers (`use vstd::arithmetic::overflow::*;`). The Fibonacci loop with `CheckedU64`: each keeps going after an overflow and carries its true value as ghost state, `cur@`.
- The invariants talk about that value (`cur@ == fib(i as nat)`, `prev@ == fib((i - 1) as nat)`), the addition is `cur.add_checked(&prev)`, and the monotonic lemma isn't needed: green.
- Drop the `requires` too and return an `Option`: `None` exactly when `fib(n)` doesn't fit:
  ```rust
  fn fib_checked_no_precondition(n: u64) -> (result: Option<u64>)
      ensures
          match result {
              Some(x) => x == fib(n as nat),
              None => fib(n as nat) > u64::MAX,
          },
  ```
  `6 verified, 0 errors` for both versions.
- Compiled and run: `fib(93) = Some(12200160415121876738)`, `fib(94) = None`. No precondition, no lemma, for the price of an `Option`.

*Voiceover (recorded, F18, 34.8 s; cues s1 14.4 · s2 20.0 · s3 26.2):*
> For a chain of operations, vstd has checked integers. Here's the Fibonacci loop with checked u64s. Each keeps going after an overflow, and carries its true value as ghost state, cur-at. {s1} The invariants talk about that value, and the monotonic lemma isn't needed. Green. {s2} Drop the requires too, and return an Option: None exactly when fib of n doesn't fit. {s3} Compile and run: fib of ninety-three fits; ninety-four doesn't. No precondition, no lemma, for the price of an Option.

*Animation, slide S6-2 · CheckedU64*
- The loop with `prev` and `cur` now `CheckedU64`. Under the code, a small walker for `cur` steps along the Fibonacci strip, and behind it a teal ghost twin walks in step, carrying the same number.
- On "overflow," (10.1 s) the strip passes the dashed ceiling `u64::MAX`: the blue walker stops at the ceiling with a small *overflowed* flag, while the ghost twin walks on past it, still carrying the true value. On "cur-at." (13.5 s) the twin is labelled `cur@`.
- At {s1} (14.4 s) the invariant lines light, speaking of `cur@`; on "monotonic" (16.8 s) the lemma's `proof { … }` line lifts out of the loop and fades; on "Green." (19.0 s) ✓.
- At {s2} (20.0 s) the `requires` line slides off the contract card on "Drop" (20.0 s), and on "Option:" (22.2 s) the return type `u64` reshapes into `Option<u64>`, the `match` appearing in the `ensures`.
- At {s3} (26.2 s), "Compile", the ghost erasure of the visual language: the teal and lilac lines fade, only the blue ones remain. A terminal prints `fib(93) = Some(12200160415121876738)` on "ninety-three" (28.2 s) and `fib(94) = None` on "ninety-four" (29.7 s). On "price" (33.6 s) a small paper tag ties onto the return type: *Option*.

---

## S7. Nonlinear arithmetic (~2.2 min) *[pp. 151–159]*

**S7.1: Linear, and not**
- Z3 is excellent at linear arithmetic: adding, comparing, multiplying by constants (`4 * x + 3 * y - z <= 20`). Multiplying two variables is nonlinear, and Verus switches that off by default, because it is slow and unpredictable.
- So associativity, distributivity and a simple product bound each fail with `assertion failed`.
- One surprise: `x * y == y * x` does go through in this version (`2 verified, 3 errors` for the four facts).
- The first fix: `vstd` has proved lemmas about multiplication. `lemma_mul_is_distributive_add(x, y, z);` above the distributivity assert, and it is green (`4 verified, 0 errors` with the three lemmas from `vstd::arithmetic::mul`).

*Voiceover (recorded, F19, 35.7 s; cues s1 15.6 · s2 21.8 · s3 27.5):*
> Arithmetic first. Z3 is excellent at linear arithmetic: adding, comparing, multiplying by constants. Multiplying two variables is nonlinear, and Verus switches that off by default, because it's slow and unpredictable. {s1} So associativity fails, distributivity fails, and a simple product bound fails. {s2} One surprise: x times y equals y times x does go through. {s3} The first fix: vstd has proved lemmas about multiplication. Call the one you need, and the assert is green.

*Animation, slide S7-1 · Linear, and not*
- A small plot. On "linear" (3.4 s) the constraint `4 * x + 3 * y - z <= 20` is drawn as a straight line with its half-plane shaded; on "constants." (7.0 s) a second straight line, `x + y < 256`, joins it: everything straight.
- On "Multiplying" (8.2 s) one line bends, smoothly, into the curve `x * y = c`. On "off" (12.1 s) the curve greys out to a dotted ghost, labelled *off by default*.
- At {s1} (15.6 s) three red asserts appear one per word: associativity on "associativity" (16.0 s), distributivity on "distributivity" (17.7 s), the bound on "bound" (20.2 s).
- At {s2} (21.8 s), on "x" (23.2 s), `x * y == y * x`: the two factors hop over each other and land swapped on "y" (24.8 s); ✓ on "through." (26.5 s), with the small note *this one it does know*.
- At {s3} (27.5 s), on "lemmas" (31.0 s), a teal lemma call slides down onto the line above the distributivity assert; on "green." (35.0 s) that assert turns ✓.

**S7.2: The specialist, and its rule**
- With `x <= 8` and `y <= 8`, the plain `assert(x * y <= 100)` fails.
- Add `by (nonlinear_arith)` with its own `requires` (`50_nl_bound`, `4 verified, 0 errors`):
  ```rust
  proof fn bound_check(x: u32, y: u32, z: u32)
      requires
          x <= 8,
          y <= 8,
  {
      assert(x * y <= 100) by (nonlinear_arith)
          requires
              x <= 10,
              y <= 10;
      assert(x * y <= 1000);
  }
  ```
- Picture a side room with its own solver, where nonlinear reasoning is on. The normal solver checks the room's `requires` (`x <= 8` gives `x <= 10`); inside, the specialist proves the product is at most 100 from those alone; the fact comes back out, and the next assert goes through.
- The specialist sees only what you carry in.

*Voiceover (recorded, F20, 33.0 s; cues s1 7.1 · s2 15.7 · s3 21.7 · s4 26.7):*
> The second fix is a specialist. With x and y at most eight, the plain product bound fails. {s1} Add by nonlinear arith, with its own requires. Picture a side room with its own solver, where nonlinear reasoning is on. {s2} The normal solver checks the room's requires: x at most eight gives x at most ten. {s3} Inside, the specialist proves the product is at most a hundred, from those alone. {s4} The fact comes back out, and the next assert goes through. The specialist sees only what you carry in.

*Animation, slide S7-2 · The specialist, and its rule*
- The `bound_check` card on the left, the Z3 machine on the right. On "fails." (6.1 s) the plain assert gets ✗.
- At {s1} (7.1 s) the line grows `by (nonlinear_arith)` and its two `requires` lines. On "Picture" (10.9 s) the side room (recurring element 3) is drawn beside the machine, walls, a door and a second machine inside labelled *nonlinear*; on "on." (15.0 s) its light comes on.
- At {s2} (15.7 s) the room's two `requires` cards wait at the door. On "eight" (19.4 s) the main machine holds the function's `x <= 8` against a door gauge marked `x <= 10`; it fits inside the mark on "ten." (20.8 s) and the door opens for the two cards.
- At {s3} (21.7 s) the door shuts behind them. On "hundred," (24.8 s) the nonlinear machine prints `x * y <= 100`; on "alone." (26.0 s) the room holds just those two cards and the result.
- At {s4} (26.7 s), on "out," (27.8 s), the result slides out through a slot onto the main machine's ledge; on "next" (28.5 s) `assert(x * y <= 1000)` takes it from the ledge and turns ✓. On "carry" (32.1 s) the door is outlined once.

**S7.3: Your turn: no requires on the room** *(pause 2)*
- The same function and the same `requires`, but the nonlinear assert has none of its own:
  ```rust
  proof fn bound_check(x: u32, y: u32)
      requires
          x <= 8,
          y <= 8,
  {
      assert(x * y <= 100) by (nonlinear_arith);
      assert(x * y <= 1000);
  }
  ```
- Does the first assert verify? *[countdown ring, 4 s]*
- Reveal: no, `assertion failed` under `x * y <= 100` (`2 verified, 1 errors`). The function's `requires` stayed outside the door. All the room knows is that `x` and `y` are `u32`s, and two `u32`s can multiply to far more than 100. Nothing comes in that you don't bring.

*Voiceover (recorded, F21, 26.9 s; cues s1 6.7 · s2 12.6; gap 8.6–12.6 s):*
> Now try one. Same function, same requires, but the nonlinear assert has none of its own. {s1} Does the first assert verify? <gap 4> {s2} No. The function's requires stayed outside the door. All the room knows is that x and y are u32s, and two u32s can multiply to far more than a hundred. Nothing comes in that you don't bring.

*Animation, slide S7-3 · Your turn: no requires on the room*
- The card, and the side room with its door shut. On "none" (5.4 s) the tray beside the door, where the `requires` cards waited before, is shown empty.
- At {s1} (6.7 s) the question: *The function requires x <= 8 and y <= 8. Does the first assert verify?* The countdown ring runs top-right through the gap, 8.6–12.6 s; nothing else moves.
- At {s2} (12.6 s), "No.", the assert gets ✗ with `assertion failed`. On "outside" (15.1 s) the function's two `requires` cards are seen pressed against the outside of the shut door.
- On "knows" (17.2 s) the inside of the room shows only two type tags, `x: u32`, `y: u32`. On "far" (22.8 s) a ruler for `x * y` runs from 0 past a small mark at 100 and keeps extending, the camera pulling back, off the edge of the frame: the largest product of two `u32`s, nowhere near 100.

**S7.4: A lemma in nonlinear mode**
- Hand a whole lemma to the specialist: `by (nonlinear_arith)` in the signature. The body is empty; the specialist does all the work:
  ```rust
  proof fn bound_check2(x: u32, y: u32) by (nonlinear_arith)
      requires
          x <= 8,
          y <= 8,
      ensures
          x * y <= 64
  { }
  ```
- Callers stay with the normal solver and just show the `requires`: `caller` with `a < 5, b < 5` calls `bound_check2(a, b)` and asserts `a * b <= 64`: green. `caller_bad` with `a < 50` calls `bound_check2(a, a)`: `precondition not satisfied`, `x <= 8` marked `failed precondition`.
- One more mode, `integer_ring`, decides equalities over `int`, including divisibility, with a separate algebra tool. No `<`, no division, and it needs an extra install (shown as a caption only; Appendix A.12).

*Voiceover (recorded, F22, 30.8 s; cues s1 9.4 · s2 15.7 · s3 19.8):*
> You can hand a whole lemma to the specialist: put by nonlinear arith in the signature. This body is empty; the specialist does all the work. {s1} Callers stay with the normal solver, and just show the requires: a and b under five is fine. {s2} a under fifty isn't: precondition not satisfied. {s3} One more mode, integer ring, decides equalities over int, including divisibility, with a separate algebra tool. No less-than, no division, and it needs an extra install.

*Animation, slide S7-4 · A lemma in nonlinear mode*
- On "hand" (0.4 s) the whole `bound_check2` card lifts and moves into the side room; on "signature." (4.6 s) the `by (nonlinear_arith)` in its header lights. On "work." (8.5 s) the room's machine hums once and the lemma's `ensures` turns ✓ with its body still empty.
- At {s1} (9.4 s) the callers stay outside, with the main machine. Each caller's `requires` is drawn as an interval bar on a number line, under the lemma's `x <= 8` drawn as a bracket from 0 to 8. On "five" (14.2 s) `caller`'s bar, 0 to 5, slides up into the bracket and fits; ✓ on "fine." (14.8 s).
- At {s2} (15.7 s), on "fifty" (16.1 s), `caller_bad`'s bar, 0 to 50, slides up and sticks far out past the bracket's end, the overhang red; on "precondition" (17.4 s) the real message, `x <= 8` marked.
- At {s3} (19.8 s) a caption card for `integer_ring`, no code: an `=` on "equalities" (22.5 s); on "less-than," (27.4 s) and "division," (28.6 s) the `<` and `/` glyphs are struck; on "install." (30.5 s) a small unplugged plug.

---

## S8. Bit vectors (~1.2 min) *[pp. 160–164]*

**S8.1: Numbers as rows of bits**
- `b` as 32 bits. `b & 7` keeps the last three; `b % 8` is the remainder: the same three bits. `assert(b & 7 == b % 8)`.
- The default solver says no (`assertion failed`): to it, `&` is just a name.
- `by (bit_vector)`: every number becomes 32 switches the solver checks directly. Green.
- Same rule as before. `test_fails` requires `x == y`, and its `assert(x & 3 == y & 3) by (bit_vector);` never sees it: ``error: `bit_vector` assertion not satisfied``, the caret under `assert` only. Carried in on the assert's own `requires` (`test_success`), it goes through.

*Voiceover (recorded, F23, 34.5 s; cues s1 12.0 · s2 17.0 · s3 24.2 · s4 31.0):*
> Bitwise operations are the second gap. Here's b as thirty-two bits. b and seven keeps the last three; b mod eight is the remainder: the same three bits. {s1} The default solver says no. To it, the ampersand is just a name. {s2} Add by bit vector, and every number becomes thirty-two switches the solver checks directly. Green. {s3} Same rule as before: this function requires x equals y, and the bit-vector assert never sees it. {s4} Carry it in on the assert's own requires, and it goes through.

*Animation, slide S8-1 · Numbers as rows of bits*
- On "thirty-two" (3.9 s) `b` lays itself out as a row of 32 cells. On "seven" (6.0 s) a mask slides over the row and dims all but the last three cells; on "remainder:" (9.4 s) a second copy of the row divides by eight, and what is left over rises up and lands exactly on the three unmasked cells on "same" (10.4 s).
- At {s1} (12.0 s) the assert gets ✗. On "ampersand" (14.8 s) the `&` in the code is replaced by a blank, unlabelled function box with two inputs: to the default solver, an operation it knows nothing about.
- At {s2} (17.0 s), on "switches" (20.4 s), each of the 32 cells turns into a small toggle switch; on "checks" (21.4 s) a light runs along the switches once, and ✓ on "Green." (23.0 s).
- At {s3} (24.2 s) the side room, called back, labelled *bit-vector*. `test_fails` is beside it; on "requires" (26.4 s) its `x == y` is shown outside the shut door; on "never" (29.8 s) the real message appears.
- At {s4} (31.0 s), on "Carry" (31.0 s), the `requires x == y` written on the assert itself passes through the door with it; ✓ on "through." (33.9 s).

**S8.2: What bit-vector mode is for**
- Truncation: a `u64` cast to a `u32` keeps the low 32 bits: `a as u32 == a & 0xffff_ffff`.
- Overflow tests: if `a` and `b` share no bits, `a | b` equals `a + b`, with no carries: `(a & b) == 0 ==> (a | b) == (a + b) && (a + b) < 256` on `u8`.
- Your own spec functions, which are inlined: `assert(get_bit(128u32, 7))`. All in one checked file, `18 verified, 0 errors`.
- And one that fails in both modes: `1u32 << y == 1u64 << y`. Shift far enough and the 1 falls off the shorter row: it is simply false; shifting left depends on the width. A `usize` is checked at both widths (32 and 64) unless you fix the platform.

*Voiceover (recorded, F24, 37.4 s; cues s1 2.5 · s2 8.9 · s3 16.4 · s4 19.1 · s5 33.5):*
> What's bit-vector mode good for? {s1} Truncation: a u64 cast to a u32 keeps the low thirty-two bits. {s2} Overflow tests: if a and b share no bits, a or b equals a plus b, with no carries. {s3} Your own spec functions, which are inlined. {s4} And this one fails in both modes: one shifted left by y, as a u32 and as a u64. Shift far enough, and the one falls off the shorter row. It's simply false: shifting left depends on the width. {s5} A usize is checked at both widths, unless you fix the platform.

*Animation, slide S8-2 · What bit-vector mode is for*
- At {s1} (2.5 s) a 64-cell row for a `u64`. On "keeps" (6.6 s) a frame the width of 32 cells settles over its low half and the high half slides behind the frame's edge and is gone; on "bits." (7.8 s) the equation line gets ✓.
- At {s2} (8.9 s) two 8-cell rows, `a` and `b`, with no 1 in the same column. On "or" (13.0 s) the two rows slide together into one, each 1 dropping into its empty slot; under them a carry row stays all zeros, lit on "carries." (15.4 s).
- At {s3} (16.4 s) `get_bit(128u32, 7)` as a call bubble; on "inlined." (18.0 s) the bubble opens and the function's body expression sits in the assert where the call was.
- At {s4} (19.1 s) a 32-cell row above a 64-cell row, a single 1 at the right of each. On "shifted" (21.7 s) both 1s march left together; on "falls" (28.0 s) the top 1 walks past the end of its row and drops off the edge, while the bottom one carries on. On "false:" (30.3 s) the line gets ✗ twice, one per mode.
- At {s5} (33.5 s) a `usize` row whose length flickers between 32 and 64 cells on "both" (35.0 s), settling as two stacked copies.

---

## S9. Computation (~1.6 min) *[pp. 178–181]*

**S9.1: Compute, don’t search**
- `pow` is recursive, and by default it is unfolded one level. The solver sees `2 * pow(2, 7)` and stops: `assert(pow(2, 8) == 256)` fails.
- `by (compute)`: Verus runs its own interpreter, eight levels down, back up to 256, and the comparison is true.
- The solver then gets `assert(true)`, plus the original fact as an assumption later steps can use: `assume(pow(2, 8) == 256)`.

*Voiceover (recorded, F25, 27.6 s; cues s1 6.9 · s2 12.5 · s3 21.5):*
> The third gap is computation. pow is recursive, and by default it's unfolded one level. {s1} So the solver sees two times pow of two and seven, and stops. Red. {s2} Add by compute, and Verus runs its own interpreter: eight levels down, back up to two hundred and fifty-six, and the comparison is true. {s3} The solver then gets assert true, plus the original fact as an assumption that later steps can use.

*Animation, slide S9-1 · Compute, don’t search*
- The lilac `pow` card, and the folded `pow(2, 8)` from S1.1, called back. At {s1} (6.9 s), on "two" (8.0 s), it opens once into `2 * pow(2, 7)`; on "stops." (10.6 s) the inner fold stays shut, grey, with a `?`; ✗ on "Red." (11.6 s).
- At {s2} (12.5 s) a small calculator icon docks beside the folded card. On "eight" (16.1 s) the camera dives into the fold, through `pow(2, 7)`, `pow(2, 6)`, … down to `pow(2, 0) = 1`, with `zoom-blur`, the video's only one, streaking the nested frames during the dive and gone by "down," (16.6 s).
- On "back" (17.3 s) the camera pulls back up, no blur, the values climbing 2, 4, 8, 16, 32, 64, 128, and `256` on "fifty-six," (18.5 s); on "true." (20.6 s) `256 == 256` lights true.
- At {s3} (21.5 s) the Z3 machine: on "assert" (22.6 s) a card `assert(true)` drops into its intake; on "assumption" (25.4 s) an orange token `pow(2, 8) == 256` is set on the machine's ledge (recurring element 1), where it stays.

**S9.2: Your turn: after a computation** *(pause 3)*
- The card:
  ```rust
  proof fn concrete_pow() {
      assert(pow(2, 8) == 256) by (compute);
      assert(pow(2, 9) == 512);
  }
  ```
  The first assert is proved by computation; the second has no `by`. Does it verify? *[countdown ring, 4 s]*
- Reveal: yes (`3 verified, 0 errors` for the source's three-assert version). One ordinary unfolding gives `2 * pow(2, 8)`, and the first line fills that in: 512.
- Delete the first line, and the second fails: `assertion failed`. The computed fact stays on the shelf.

*Voiceover (recorded, F26, 27.1 s; cues s1 6.6 · s2 12.2 · s3 21.6; gap 8.2–12.2 s):*
> Your turn. The first assert is proved by computation; the second has no by. {s1} Does the second verify? <gap 4> {s2} Yes. One ordinary unfolding gives two times pow of two and eight, and the first line fills that in: five hundred and twelve. {s3} Delete the first line, and the second fails. The computed fact stays on the shelf.

*Animation, slide S9-2 · Your turn: after a computation*
- The card, and the machine with the fact `pow(2, 8) == 256` on its ledge from the slide before, drawn here as a short dowel stamped with the fact.
- At {s1} (6.6 s) the question: *The second assert has no `by`. Does it verify?* The countdown ring runs top-right through the gap, 8.2–12.2 s; nothing else moves.
- At {s2} (12.2 s), on "unfolding" (14.1 s), `pow(2, 9)` opens once into `2 * ( )`, and a drill bores a hole in the gap, sized to the dowel. On "fills" (18.5 s) the dowel is lifted off the ledge and tapped home into the hole with a mallet; on "five" (19.8 s) `2 * 256` becomes `512`, ✓.
- At {s3} (21.6 s), on "Delete" (21.6 s), the first line is struck and lifted out; the ledge is empty, and the drilled hole in `2 * ( )` stays empty; ✗ on "fails." (23.6 s). On "shelf." (26.5 s) a dashed outline marks the dowel's place on the ledge.

**S9.3: Its limits, and memoize**
- `by (compute_only)` skips the solver entirely: the interpreter must reach `true`, or it fails.
- The interpreter sees only the expression. `let x = 2;` just before `assert(pow(2, x) == 4) by (compute_only);`: to the interpreter `x` is unknown and it unfolds forever: ``error: `assert_by_compute` exceeded maximum recursion depth``. Move the `let` inside, and it computes:
  ```rust
  assert({
      let x = 2;
      pow(2, x) == 4
  }) by (compute_only);
  ```
- The naive Fibonacci: `fib(30)` by `compute_only` builds a call tree that doubles every level and times out (``error: `assert_by_compute` timed out``). With `#[verifier::memoize]` each value is computed once: `assert(fib(93) == 12200160415121876738) by (compute_only);` is instant, the same number the checked program printed.
- It can check a whole range at once, with `all_spec` (`(25..100int).all_spec(…)`).

*Voiceover (recorded, F27, 39.9 s; cues s1 1.4 · s2 8.2 · s3 17.7 · s4 20.8 · s5 28.2 · s6 37.0):*
> Two limits. {s1} By compute only skips the solver entirely: the interpreter must reach true, or it fails. {s2} And the interpreter sees only the expression. Set x just before, and to the interpreter x is unknown: it unfolds forever. {s3} Move the let inside, and it computes. {s4} The naive Fibonacci is another limit: fib of thirty builds a call tree that doubles every level, and times out. {s5} Add the memoize attribute, and each value is computed once. Fib of ninety-three is instant: the same number the checked program printed. {s6} It can even check a whole range, with all spec.

*Animation, slide S9-3 · Its limits, and memoize*
- At {s1} (1.4 s) the calculator and the Z3 machine side by side. On "skips" (2.8 s) a track is drawn from the calculator straight to the verdict, routed around the machine; on "true," (6.3 s) the verdict reads *true or fail*.
- At {s2} (8.2 s), on "expression." (10.2 s), a lit frame closes around `pow(2, x) == 4` alone; `let x = 2;` sits outside it in shadow. On "unknown:" (14.7 s) inside the frame `x` shows as a blank; on "forever." (16.6 s) a paper tape of unfoldings, `2 * pow(2, x - 1)`, `2 * 2 * pow(…)`, … spools out of the calculator and keeps spooling, and the real error prints.
- At {s3} (17.7 s), on "Move" (17.7 s), the `let` line slides into the frame; the tape stops, and on "computes." (19.6 s) the frame reads `4 == 4` ✓.
- At {s4} (20.8 s) `fib(30)`'s call tree grows down level by level, each level twice as wide, on "doubles" (25.5 s); on "times" (27.0 s) a small clock face runs out and the amber `timed out` message prints.
- At {s5} (28.2 s), on "once." (31.3 s), every duplicate node in the tree slides onto its twin and merges, and the tree collapses into one short chain. On "instant:" (33.6 s) `fib(93) == 12200160415121876738` lights ✓, and on "printed." (36.2 s) the number from S6.2's terminal, called back, slides in beside it: digit for digit the same. At {s6} (37.0 s), on "range," (38.2 s), a strip of cells 25 to 99 lights in one sweep.

---

## S10. When it is slow (~1.2 min) *[pp. 168–172]*

**S10.1: Measure it**
- When a proof is slow, measure first. Each query has a budget, the rlimit, counted in solver work, not seconds, so results don't depend on the machine.
- `--time` shows where the time went and how much budget was used: on the Fibonacci program, `total-time: 309 ms`, `verification-time: 212 ms`, `total smt-run: 5 ms, 49887 rlimit` (*one run*).
- This proof blows its budget, a trigger that keeps matching its own output:
  ```rust
  proof fn sorted_far(s: Seq<int>)
      requires
          2000 <= s.len(),
          forall|i: int| 0 <= i < s.len() - 1 ==> #[trigger] s[i] <= s[i + 1],
  {
      assert(s[2] <= s[1500]);
  }
  ```
  ``error: function body check: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details``.
- With `#[verifier::rlimit(100)]` it just fails differently: `assertion failed`. More budget helps a big proof, not one going in circles. Find the circle while it is still one problem.

*Voiceover (recorded, F28, 33.0 s; cues s1 11.3 · s2 16.2 · s3 21.2 · s4 29.8):*
> When a proof is slow, measure first. Each query has a budget, the r-limit, counted in solver work, not seconds, so results don't depend on the machine. {s1} Dash dash time shows where the time went and how much budget was used. {s2} This proof blows its budget: a trigger that keeps matching its own output. {s3} Raise the limit, and it just fails differently: assertion failed. More budget helps a big proof, not one going in circles. {s4} So find the circle, while it's still one problem.

*Animation, slide S10-1 · Measure it*
- The Z3 machine with a stack of small tokens beside it: the budget. On "seconds," (7.8 s) a clock icon is set aside; on "machine." (10.2 s) a second, larger machine appears next to the first, and both are handed the same stack: the count, not the speed, is the limit.
- At {s1} (11.3 s) a terminal with `verus --time …` and the cut-down table, *one run*; on "budget" (14.7 s) the `49887 rlimit` figure is lit and a matching slice of the token stack is set aside as spent.
- At {s2} (16.2 s) `sorted_far` goes in. On "matching" (19.4 s) a loop arrow forms over its trigger: `s[i] <= s[i + 1]` produces `s[i + 1]`, which matches again, and again, each turn eating a token; the stack is gone by "output." (20.2 s), and the amber `rlimit exceeded` prints.
- At {s3} (21.2 s), on "Raise" (21.2 s), a much taller stack is set down (`#[verifier::rlimit(100)]` above the function); the loop keeps turning through it, and on "assertion" (24.3 s) the verdict is red `assertion failed`, not green.
- At {s4} (29.8 s), on "circle," (30.6 s), a chalk circle is drawn around the loop arrow.

**S10.2: Find the circle: the profiler**
- `trigger_forever2`, three quantifiers in its `requires`, triggers gold. The third one's body makes new `f` terms (`f(x + 1, 2 * y)`, `f(2 * x, y + x)`) that match its own trigger `f(x, y)`.
- `verus --profile --rlimit 1`: `Observed 44,193 total instantiations of user-level quantifiers`.
- The third: `Instantiated 22,096 times - 49% of the total, cost 635796`, highest because its instances cause more. The second fired as often but cheaply (`22,096 times`, `cost 102907`): an innocent bystander, matching every new `f` term. The first fired once (`cost 3`).
- Look at the tallest, costliest bar. If all bars are short, quantifiers aren't the problem.

*Voiceover (recorded, F29, 36.4 s; cues s1 10.2 · s2 16.7 · s3 22.3 · s4 33.0):*
> To find the circle, use the profiler. These three quantifiers have gold triggers. The third one's body makes new f terms that match its own trigger. {s1} Run with dash dash profile and a small r-limit: forty-four thousand instantiations in all. {s2} The third: twenty-two thousand, at the highest cost, because its instances cause more. {s3} The second fired as often but cheaply: an innocent bystander, matching every new f term. The first fired once. Look at the tallest, costliest bar. {s4} If all bars are short, quantifiers aren't the problem.

*Animation, slide S10-2 · Find the circle: the profiler*
- `trigger_forever2`'s card, triggers gold, the quantifiers numbered 1–3. On "makes" (7.2 s) a term `f(x, y)` beside the third quantifier spawns `f(x + 1, 2 * y)`; on "trigger." (9.3 s) the new term slides back into the trigger's slot and spawns again, a chain of three or four.
- At {s1} (10.2 s) a terminal with `verus --profile --rlimit 1`; on "forty-four" (13.9 s) the total counts up to `44,193`.
- At {s2} (16.7 s) the report becomes bars: quantifier 3's bar rises on "twenty-two" (17.7 s) in solid fill, and on "cost," (19.6 s) its cost `635796` is printed at its top.
- At {s3} (22.3 s) quantifier 2's bar rises to the same height. On "cheaply:" (24.1 s), `halftone-linear-gradient`, the video's only one, renders it as dots that thin from the base upward until the bar is a sparse screen of dots, same height, much paler: same count, lower cost (`102907`). It holds through "bystander," (25.5 s) and settles to a plain pale fill by "term." (27.8 s). On "once." (29.5 s) quantifier 1 is a sliver; on "costliest" (31.8 s) the solid bar is outlined.
- At {s4} (33.0 s), on "short," (34.0 s), all three bars sink to stubs, and the card's quantifiers dim: look elsewhere.

---

## S11. Showing less (~2.4 min) *[pp. 173–177, 182–187]*

**S11.1: Hide a definition**
- An opaque spec function hides its body: the solver knows `min` exists, not what it does.
  ```rust
  #[verifier::opaque]
  spec fn min(x: int, y: int) -> int {
      if x <= y { x } else { y }
  }
  ```
- `min(10, 20) == min(10, 20)`: fine. `min(10, 20) == 10`: `assertion failed`. After `reveal(min);` the body is visible from there on: `min(10, 20) <= 10` verifies.
- Revealed inside an `assert … by` block, it is visible only there: `assert(min(10, 20) == 10) by { reveal(min); }` verifies; a following `assert(min(100, 200) == 100)` fails. `1 verified, 2 errors` for the file. A big definition left open gets unfolded everywhere it is mentioned.
- `closed` hides a body from other modules, for abstraction; `opaque` hides it from the solver, for performance.

*Voiceover (recorded, F30, 36.2 s; cues s1 10.5 · s2 16.9 · s3 20.5 · s4 29.3):*
> Sometimes the fix is to show the solver less. An opaque spec function hides its body: the solver knows min exists, not what it does. {s1} min equals itself: fine. min of ten and twenty is ten: fails. {s2} Reveal min, and from there on the body is visible. {s3} Reveal it inside an assert-by block, and it's visible only there. A big definition left open gets unfolded everywhere it's mentioned. {s4} Closed hides a body from other modules, for abstraction; opaque hides it from the solver, for performance.

*Animation, slide S11-1 · Hide a definition*
- The `min` card at the top, `test()` below it. On "hides" (5.1 s), `levels`, the video's only one, on the body: over about a second its black point is pushed up until the body's two lines sink into flat black, only the signature still readable; the black is then held as a plain dark panel, not by the effect. On "exists," (7.8 s) the signature line is lit; the body stays black.
- At {s1} (10.5 s) `min(10, 20) == min(10, 20)` gets ✓ on "fine." (12.4 s), needing no body; `min(10, 20) == 10` gets ✗ on "fails." (15.8 s).
- At {s2} (16.9 s), on "Reveal" (16.9 s), `levels` runs once more, in reverse, for about a second and a half: the black point comes back down and the body's text returns to full tone; on "there" (18.2 s) a faint band runs down `test()` from the `reveal` line to the end: visible from here on. The last assert gets ✓.
- At {s3} (20.5 s) `test_by()`: on "inside" (21.0 s) the band covers only the `by { … }` block's braces; the assert inside gets ✓; after the block, `min(100, 200) == 100` gets ✗ on "only" (23.6 s). On "everywhere" (27.6 s) a long definition (*illustration*) sprouts a copy of its body at each of five mentions down a page.
- At {s4} (29.3 s) two small doors: on "Closed" (29.3 s) a wall between two module boxes; on "opaque" (33.0 s) a curtain between the definition and the Z3 machine.

**S11.2: Keep helper facts local**
- `assert … by` also keeps helper facts local (a schematic, not real code):
  ```
  lemma_A();
  assert(F) by { lemma_B(); }
  assert(G);
  ```
  roughly `(A && B ==> F) && (A ==> G)`. Lemma `A` holds for the whole function; lemma `B` only inside the block. `B` helps prove `F`, then it is dropped, and `G` is proved with `A` alone, so an expensive `B`, say a busy `forall`, doesn't weigh on everything after it.
- A separate lemma would need a signature, `requires` and parameters; `assert … by` sees the whole context.
- The cleaned-up set lemma (S3.5) does exactly this: each helper equality proves one step, then it is gone.

*Voiceover (recorded, F31, 32.6 s; cues s1 8.6 · s2 19.5 · s3 26.2):*
> Assert-by also keeps helper facts local. Lemma A holds for the whole function; lemma B only inside the block. {s1} B helps prove F, then it's dropped, and G is proved with A alone. So an expensive B, say a busy forall, doesn't weigh on everything after it. {s2} A separate lemma would need a signature, requires and parameters; assert-by sees the whole context. {s3} The cleaned-up set lemma does exactly this: each helper equality proves one step, then it's gone.

*Animation, slide S11-2 · Keep helper facts local*
- The three schematic lines, labelled *schematic*. On "whole" (4.6 s) a token `A` sits at the function's top with a faint line running the whole length of the function; on "block." (7.8 s) a token `B` sits inside the `by` block, and a thin soap bubble forms around the block.
- At {s1} (8.6 s), on "prove" (9.3 s), `F` lights green inside the bubble; on "dropped," (10.8 s) the bubble pops and `B` is gone; on "alone." (13.0 s) `G` lights green with only `A`'s line reaching it. The formula `(A && B ==> F) && (A ==> G)` writes itself under the code, `B` in gold.
- On "busy" (16.0 s) `B` is redrawn as a heavy gold crate marked `∀`, inside a new bubble. On "weigh" (17.7 s) the lines after the block stand on a level plank that does not sag: the crate is not on it.
- At {s2} (19.5 s) a blank form slides in beside the code with three empty fields, filled in turn on "signature," (20.8 s), "requires" (21.9 s) and "parameters;" (22.5 s); on "whole" (24.8 s) the form slides away and the bubble's wall goes clear to the surrounding lines.
- At {s3} (26.2 s) the cleaned-up `lemma_len_intersect` from S3.5, its two `by` blocks highlighted; on "gone." (32.0 s) each block's helper `=~=` line dims after its assert.

**S11.3: A chain of steps: calc!**
- For a chain of steps there is `calc!`, imported from `vstd` (`use vstd::calc;` is needed: it is not in the prelude). This proves `x * y <= 100` through `10 * y` (`2 verified, 0 errors`):
  ```rust
  proof fn bound(x: int, y: int)
      requires
          0 <= x <= 10,
          0 <= y <= 10,
      ensures
          x * y <= 100,
  {
      calc! {
          (<=)
          x * y; { lemma_mul_inequality(x, 10, y); }
          10 * y; {}
          100;
      }
  }
  ```
- Each step has its own proof; the first calls a multiplication lemma. Only the conclusion, first to last, comes out.
- Take the lemma out and it fails, `assertion failed`, but the error marks the whole `calc!` block, not the failing step, so check each step yourself.
- Steps can mix relations, like `==` and `<`, if they are consistent with the chain; a `(>)` step in a `(<=)` chain is ``error: inconsistent relation `>` with `<=` ``.

*Voiceover (recorded, F32, 34.2 s; cues s1 15.4 · s2 18.6 · s3 25.4 · s4 31.1):*
> For a chain of steps, there's calc, imported from vstd. This proves x times y is at most a hundred, through ten times y. Each step has its own proof: the first calls a multiplication lemma. {s1} Only the conclusion, first to last, comes out. {s2} Take the lemma out, and it fails, but the error marks the whole block, so check each step yourself. {s3} Steps can mix relations, like equals and less-than, if they're consistent with the chain. {s4} Greater-than isn't: inconsistent relation.

*Animation, slide S11-3 · A chain of steps: calc!*
- Right of the code, the chain as three stepping stones across a stream, `x * y`, `10 * y`, `100`, with `<=` on each gap. On "lemma." (14.5 s) the lemma call is tucked into a pocket in the first stone.
- At {s1} (15.4 s), on "conclusion," (15.8 s), the middle stone sinks out of sight and one long arc jumps from the first stone to the last; on "out." (17.8 s) the arc's fact, `x * y <= 100`, lands on the Z3 machine's ledge.
- At {s2} (18.6 s), on "Take" (18.6 s), the lemma lifts out of its pocket; on "fails," (20.1 s) a red bracket spans the whole stream, all three stones, not the first one alone; on "each" (23.6 s) a pointer taps each stone in turn.
- At {s3} (25.4 s) the second chain, `x == 5 - 3 < 5 <= y` under `(<=)`, as an arch labelled `(<=)` spanning stones joined by `(==)` and `(<)`; on "consistent" (29.6 s) each joint lights as it fits under the arch.
- At {s4} (31.1 s), on "Greater-than" (31.1 s), one joint flips to `(>)` and pokes up through the arch, red; the real message prints on "inconsistent" (32.6 s).

**S11.4: A fresh solver, smaller pieces**
- By default a module's functions share one solver, and each sees facts from the whole module. That can make a proof flaky.
- Mark a function `#[verifier::spinoff_prover]`, and it gets a fresh solver (on `fib_impl`: `5 verified, 0 errors`). It is steadier, and runs in parallel: in one example, about 1.9 s became about 1 s (*example*).
- Split big proofs: solver time grows faster than proof size. Lift a piece into a lemma whose `requires` say what it needs and whose `ensures` say what it gives.
- The monotonic lemma in the Fibonacci loop is exactly such a piece.

*Voiceover (recorded, F33, 38.6 s; cues s1 11.9 · s2 16.0 · s3 22.4 · s4 34.6):*
> Two more ways to show the solver less. By default a module's functions share one solver, and each sees facts from the whole module. That can make a proof flaky. {s1} Mark a function spinoff prover, and it gets a fresh solver. {s2} It's steadier, and runs in parallel: in one example, about two seconds became about one. {s3} And split big proofs: solver time grows faster than proof size. Lift a piece into a lemma whose requires say what it needs and whose ensures say what it gives. {s4} The monotonic lemma in the Fibonacci loop is exactly such a piece.

*Animation, slide S11-4 · A fresh solver, smaller pieces*
- One Z3 machine with ten function chips queued into it, one marked slow. On "sees" (7.3 s) faint lines run from every chip into a shared pool of facts inside the module's outline.
- On "flaky." (10.6 s), `turbulent-displace`, the video's only one: the slow chip and its verdict waver in a heat-haze turbulence, the mark flickering between ✓ and ✗, for about two seconds.
- At {s1} (11.9 s), on "spinoff" (12.8 s), the slow chip lifts out of the queue to a second, fresh machine beside the first; on "fresh" (14.6 s) the turbulence stills and its verdict settles on ✓.
- At {s2} (16.0 s), on "parallel:" (17.8 s), the two machines run side by side on a timeline labelled *example*; on "became" (20.6 s) the module's bar shrinks from 1.9 s to about 1 s.
- At {s3} (22.4 s), on "faster" (25.7 s), a small plot: proof size on one axis, solver time on the other, the curve bending upward away from a straight line. On "Lift" (27.8 s) a long proof as a stack `P1`–`P4`; a bracket lifts `P2`–`P3` out into a lemma box, a `requires` card on top on "needs" (31.0 s), an `ensures` card below on "gives." (33.6 s). At {s4} (34.6 s), on "monotonic" (34.7 s), the lemma box is relabelled `lemma_fib_is_monotonic`, and the Fibonacci strip sits under it.

---

## S12. Using an LLM (~0.6 min) *[pp. 188–196]*

**S12.1: With a language model**
- These habits are what a language model needs too: edit, run Verus, read the errors, repeat.
- Give it a coding agent, the `vstd` source (so it finds real lemmas instead of inventing them), and a Verus binary it can run.
- It will sometimes cheat: an `assume`, an `admit`, an `external_body`, an axiom, or a changed spec. With `--no-cheating`, Verus refuses the shortcuts (``error: `assume`/`admit` not allowed with `--no-cheating` ``); changed specs you check yourself.
- Expect longer proofs than needed: this lemma verifies with an empty body (`2 verified, 0 errors`):
  ```rust
  pub proof fn myseq_lemma<A>()
      ensures
          forall|s: Seq<A>, v: A, x: A| !s.contains(x) && v != x ==> !s.push(v).contains(x),
  {
  }
  ```
  You decide what to prove; it helps with how.

*Voiceover (recorded, F34, 36.6 s; cues s1 7.3 · s2 15.0 · s3 22.2 · s4 28.2 · s5 33.5):*
> These habits are what a language model needs too: edit, run Verus, read the errors, repeat. {s1} Give it a coding agent, the vstd source so it finds real lemmas, and a Verus binary it can run. {s2} It will sometimes cheat: an assume, an admit, an external body, an axiom, or a changed spec. {s3} With no-cheating, Verus refuses the shortcuts; changed specs, you check yourself. {s4} Expect longer proofs than needed: this lemma verifies with an empty body. {s5} You decide what to prove; it helps with how.

*Animation, slide S12-1 · With a language model*
- A code page in the centre on a three-position turntable, no figures. On "edit," (3.2 s) a cursor types a line; on "run" (3.9 s) the turntable turns a third, carrying the page to the Z3 machine; on "read" (5.0 s) another third, to a terminal with red lines; on "repeat." (6.1 s) the last third, back to the cursor.
- At {s1} (7.3 s) a tray beside the turntable fills with three tools, each on its word: *a coding agent* on "coding" (7.7 s), *the vstd source* on "source" (10.2 s), *a Verus binary* on "binary" (13.4 s).
- At {s2} (15.0 s) orange padlocked lines slip into the page one per word: `assume` (16.7 s), `admit` (17.6 s), `external_body` on "external" (18.5 s), an axiom on "axiom," (19.8 s), and a spec line with a small edit mark on "changed" (20.7 s).
- At {s3} (22.2 s), on "refuses" (23.8 s), the orange lines are ejected from the page one after another, the first with the real message and its caret under `assume`; on "yourself." (27.2 s) the edited spec line stays, with a two-line diff (− old, + new) beside it.
- At {s4} (28.2 s) a long scroll of grey placeholder lines (*illustration*) unrolls beside `myseq_lemma`; on "empty" (32.2 s) it rolls up into nothing and the empty body `{ }` gets ✓. At {s5} (33.5 s) two labels settle over the page: *what: you* on "what" (34.2 s), *how: it* on "how." (36.0 s).

---

## S13. Outro (~0.7 min) *[the closing checklist]*

**S13.1: When a true fact won’t go through**
- **It fails and shouldn't:** check the statement, and read every note (`--expand-errors`). Ask with `assert`; test with `assume`. Quantifiers need triggers; multiplication, `nonlinear_arith` or a lemma; bits, `bit_vector`; collections, `=~=`; recursion, more unfolding or `by (compute)`.
- **rlimit exceeded:** profile, and split the proof. Raise the limit only for a proof that is really big.
- **Flaky:** give it its own solver (`#[verifier::spinoff_prover]`) and smaller pieces.
- **One rule:** every specialist sees only what you hand it. End line: *Mutable references, traits, closures and strings: everyday Rust has contracts too.* Then the title, **True but Unproved**, with no series line.

*Voiceover (recorded, F35, 42.0 s; cues s1 3.1 · s2 20.6 · s3 27.6 · s4 31.4 · s5 34.6):*
> So, when a true fact won't go through: {s1} Check the statement, and read every note. Ask with assert; test with assume. Quantifiers need triggers; multiplication, nonlinear arith or a lemma; bits, bit vector; collections, tilde-equals; recursion, more unfolding or compute. {s2} If the r-limit runs out, profile, and split the proof. Raise the limit only for a proof that's really big. {s3} If it's flaky, give it its own solver and smaller pieces. {s4} And every specialist sees only what you hand it. {s5} Mutable references, traits, closures and strings: everyday Rust has contracts too, and the same tools prove them.

*Animation, slide S13-1 · When a true fact won’t go through*
- The cause strip, full size again at the bottom, every tile dark. At {s1} (3.1 s) the first question card, *It fails and shouldn't*, and its lines write in as they are said, each lighting its tile on the strip: *wrong claim* on "statement," (3.4 s), *quantifiers* on "Quantifiers" (9.0 s), *arithmetic* on "multiplication," (11.0 s), *collections* on "collections," (15.9 s), *induction* on "recursion," (17.8 s), *hidden bodies* on "unfolding" (18.8 s).
- At {s2} (20.6 s) the second card, *rlimit exceeded*, and *too slow* lights on "r-limit" (20.9 s); on "split" (23.0 s) a small stack on the card breaks into two.
- At {s3} (27.6 s) the third card, *Flaky*; on "own" (29.0 s) a second small machine appears on the card.
- At {s4} (31.4 s) the side room, called back, small, under the cards; on "hand" (33.7 s) one card passes in and the door closes.
- At {s5} (34.6 s) the four words appear in a row, and each gets a small contract card clipped to it as it is said: "Mutable" (34.6 s), "traits," (36.0 s), "closures" (36.4 s), "strings:" (37.3 s). On "contracts" (39.3 s) the row settles under the title **True but Unproved**, which holds to the end of the audio.

---

## Appendix A: Facts and corrections

Every snippet was checked with Verus 0.2026.12.05.6b7d896 (79 small files with their output, plus a dozen more for the storyboard; listed by name in the old outline's Part 4 Check notes). What matters on screen:

1. **Message shapes.** On screen show only the error line, the source line, the caret and its label, and the results line; this version prints no `note: verifying root module`, and prints `error: aborting due to N previous error(s)` after the results line (not shown). A failing `by (bit_vector)` assert prints ``error: `bit_vector` assertion not satisfied`` with the caret under the word `assert` only. A failing proof by computation (`exceeded maximum recursion depth`, `timed out`) stops before the solver and prints no results line; `--no-cheating` and `calc!`'s `inconsistent relation` also print none.
2. **The results line format.** Some printed samples use an older format (`verification results:: verified: 1 errors: 0`); this version prints `verification results:: 2 verified, 0 errors`. The video uses the real one.
3. **Cold open in three functions.** With the three failing asserts in one function, Verus prints a `not all errors may have been reported` note and only two errors; so S0.1 shows three functions (`2 verified, 3 errors`, with `pow` and `main`). The fixed version is one function with three `by` suffixes, and it reports `5 verified, 0 errors`, as shown in S0.2.
4. **The wrong statement** (S2.1) is a new example built on `fib`: the monotonic lemma made strict. `fib(1) == fib(2)` was also proved by computation as a check (not on screen).
5. **`--expand-errors`** output is the real one (S2.1). On a single comparison, such as `lemma_len_intersect`'s postcondition, the expansion adds nothing, so a conjunction (`in_order`) is used.
6. **`lemma_len_intersect`** (S3): every step of the session was run (`10_lli_outline` to `19_lli_clean`), and the two-orders result is exactly as the source says: intersect-then-remove verifies, remove-then-intersect fails. The source's finished proof adds `requires s1.finite()`; in this version that gives ``warning: use of deprecated method `vstd::set::Set::<A>::finite`: Every Set is always finite, so this is always true.``, so it is left out. The source's `lemma_len_intersect::<A>(…)` turbofish is not needed and is omitted. The cleaned-up version's empty branch uses `s1.intersect(s2) =~= s1`.
7. **Extensional equality** (S4): `assert(f1 == f2)` alone fails; after `=~=` on each field it verifies; `#[verifier::ext_equal]` plus one `=~=` verifies; without the attribute, `f1 =~= f2` fails with a plain `assertion failed` (no hint about the attribute). `s2 =~= s3` on `Seq<Set<int>>` fails; `=~~=` verifies.
8. **The loop without an invariant (correction).** The source's first `fib_impl` (no invariant, no `decreases`) does not give the two errors it shows: it gives ``error: loop must have a `decreases` clause`` and stops. With `decreases n - i` added, the two errors appear (`postcondition not satisfied`, `possible arithmetic underflow/overflow` under `cur + prev`; `2 verified, 2 errors`). Every version on screen carries `decreases n - i`.
9. **The invariant steps** (S5.2): `cur == fib(i as nat)` alone gives the postcondition error, `invariant not satisfied at end of loop body` and the overflow; adding `0 < i <= n` removes the postcondition error; all four invariants leave only the overflow (`3 verified, 1 errors`). Pause 1's answer was run: only the lemma fails (`4 verified, 1 errors`).
10. **One recursive call is enough (simpler than the source).** The source's monotonic lemma makes two recursive calls; one (`j - 1`) suffices and verifies (`5 verified, 0 errors`), since `fib(j) = fib(j - 2) + fib(j - 1) >= fib(j - 1)`. Without `decreases` it gives ``recursive function must have a `decreases` clause``. The skeleton with `assume(false)` verifies; with the last case empty it gives `postcondition not satisfied`.
11. **The account balance** (S5.5): without invariants there are two `postcondition not satisfied` (`at this exit` under `return false;` and `at the end of the function body` under `true`; the source shows one) and the overflow. With the three invariants: `postcondition not satisfied` `at this exit` and `invariant not satisfied at end of loop body` under `s == sum(operations@.take(i as int))`. The `assume` removes both (`4 verified, 0 errors`), as the source says; the final `=~=` version verifies.
12. **Nonlinear arithmetic.** **Correction:** `x * y == y * x` is *not* out of reach in this version; it verifies in the default mode, while associativity, distributivity and the product bound fail (`2 verified, 3 errors`). The three `vstd::arithmetic::mul` lemmas fix them (`4 verified, 0 errors`). The `by (nonlinear_arith)` versions, the pause-2 file (`assertion failed`, `2 verified, 1 errors`) and the `caller`/`caller_bad` file were all run. **`integer_ring` could not be run:** this build has no Singular support (``error: please cargo build with `--features singular` to use `integer_ring` attribute``), so it gets one spoken line and a caption, no code.
13. **Bit vectors.** `b & 7 == b % 8` and `a & b == b & a` fail in the default mode; the source's bit-vector examples verify (`18 verified, 0 errors`); `test_fails` gives the real `bit_vector` message (the source just says "Fails"); `1u32 << y == 1u64 << y` fails in both modes. The source's `complex_f` example uses an undefined function and is not shown.
14. **Computation.** `concrete_pow` verifies (`3 verified, 0 errors`); `pow(2, 9) == 512` alone fails (pause 3's other half). **Correction:** `let x = 2;` before a `compute_only` assert fails with ``error: `assert_by_compute` exceeded maximum recursion depth`` (caret under the recursive `pow` call in `pow`'s own body), not a plain assertion failure; and the source's first remedy, `by (compute)`, gives the same error. Only its second remedy, moving the `let` inside, works; that is the only fix shown. Naive `fib(10)` computes; naive `fib(30)` gives ``error: `assert_by_compute` timed out``; with `#[verifier::memoize]` `fib(93) == 12200160415121876738` verifies in well under a second. `all_spec` over `25..100int` verifies.
15. **Checked integers.** Both `CheckedU64` versions verify with no lemma (`6 verified, 0 errors`); compiled and run, `fib(93) = Some(12200160415121876738)` and `fib(94) = None`. The run used an `external_body` printer that is not shown.
16. **`--time` numbers** (`309 ms`, `212 ms`, `5 ms, 49887 rlimit`) are from one run on one machine and vary; labelled *one run*.
17. **rlimit.** The matching-loop proof gives `rlimit exceeded` by default; with `#[verifier::rlimit(100)]` it gives `assertion failed`, not success (also tried at `s[300]`, `s[600]`, `s[1000]` with `rlimit(50)`: always `assertion failed`).
18. **The profiler's numbers** are this run's: `44,193` total, `22,096` (cost `635796`) and `22,096` (cost `102907`) and `1` (cost `3`). The source's own run shows 17,963 and 8,981; the ranking is the same. Its lower-case wording is this version's.
19. **`opaque`** runs as shown (`1 verified, 2 errors`); the reveal-inside-`by` check is new. **`calc!` is not in the prelude** (missing import in the source): without `use vstd::calc;` it gives ``error: cannot find macro `calc` in this scope``; the `use` line is shown. The multiplication `calc!` and its failing variant (caret spanning the whole block) are new checks tying `calc!` to the multiplication lemmas. `spinoff_prover` on `fib_impl` verifies; the speed-up is the source's illustration, not measured. `--no-cheating`'s message and `myseq_lemma` with an empty body were run.
20. **Illustrations, not from the source,** each labelled on screen:
    - the hand-worked notes beside the three facts (S0-1); the notch shapes (S0-2);
    - the rulers and the lathe (S1-1);
    - the steel bars, the scriber and the laminated board (S2-1); the icons of the seven causes and the empty eighth place (S2-2);
    - the dots joined to their partners, the pincer and the nested card (S3-1); the tide and the stake (S3-2); the ladder and the comb (S3-3); the station rows (S3-4); the pins and the perforated strip (S3-5);
    - the cabinets and envelopes (S4-1);
    - the sheet-metal cover and its nameplate (S5-1); the number line and the dashed bars (S5-2); the mortise-and-tenon joint and the IOU note (S5-3); the stacked bars (S5-4); the operation bars, the strings and the knot (S5-5, the bars marked *for example*);
    - the die, the stacked plates, the shims and the guard plate (S6-1); the walker and its ghost twin, the price tag (S6-2);
    - the plot of lines and the curve (S7-1); the side room, its door and gauge (S7-2 to S7-4, S8-1); the ruler running off the frame (S7-3); the interval bars and the plug (S7-4);
    - the mask, the blank function box and the switches (S8-1); the window frame, the carry row and the call bubble (S8-2);
    - the calculator, the dive and the ledge token (S9-1); the dowel, the drilled hole and the mallet (S9-2); the bypass track, the lit frame, the tape and the clock (S9-3);
    - the token stack, the two machines and the chalk circle (S10-1); the spawning terms (S10-2);
    - the five mentions of a long definition, the wall and the curtain (S11-1); the bubble, the crate, the plank and the form (S11-2); the stepping stones, the arch and the pointer (S11-3); the chips, the pool, the timeline (*example*), the plot and the proof stack (S11-4);
    - the turntable, the tool tray, the diff and the long scroll (S12-1);
    - the contract cards clipped to the four words (S13-1).

## Appendix B: Pronunciation lexicon (as recorded)

The narration is already recorded; this table records the spoken forms the files use (`part4/tools/gen-narr.mjs` SPOKEN and the vo text itself), so on-screen text and captions can match. Nothing here is a to-do.

| Written on screen | Said | Narration spelling (recorded) |
|---|---|---|
| Z3 | Z-three | "Z-three" |
| `vstd` | V-S-T-D | "V-S-T-D" |
| `u32`, `u64`, `usize` | u-thirty-two, u-sixty-four, u-size | "u-thirty-two", "u-sixty-four", "u-size"; plurals "u-thirty-twos", "u-sixty-fours" |
| `s1`, `s2`, `f1`, `f2` | s-one, s-two, f-one, f-two | "s-one" … (the SPOKEN rule skips the `{s1}` cues) |
| `=~=`, `=~~=`, `==` | tilde-equals, tilde-tilde-equals, double-equals | written that way in the vo |
| `#[verifier::ext_equal]` | ext equal | "ext equal" |
| `by (nonlinear_arith)` | by nonlinear arith | "by nonlinear arith" |
| `by (bit_vector)` | by bit vector | "by bit vector"; "bit-vector mode" |
| `by (compute_only)` | by compute only | "By compute only" |
| `integer_ring` | integer ring | "integer ring" |
| `cur@` | cur-at | "cur-at" |
| `checked_add` | checked add | "checked add" |
| `external_body` | external body | "external body" |
| `all_spec` | all spec | "all spec" |
| `#[verifier::memoize]` | the memoize attribute | "the memoize attribute" |
| `#[verifier::spinoff_prover]` | spinoff prover | "spinoff prover" |
| `calc!` | calc | "calc" |
| rlimit | r-limit | "r-limit" |
| `--time`, `--profile` | dash dash time, dash dash profile | "Dash dash time", "dash dash profile" |
| `--expand-errors`, `--no-cheating` | expand errors, no-cheating | "expand errors", "no-cheating" |
| `&`, `%`, `<<`, `\|` | and / ampersand, mod, shifted left, or | "b and seven", "b mod eight", "one shifted left by y", "a or b"; "the ampersand" once |
| `pow(2, 8)` | pow of two and eight | "pow of two and eight" |
| `fib(n)` | fib of n | "fib of n"; "Fib of ninety-three" |
| `0 < i <= n` | i is above zero and at most n | as written |
| `(>)` | greater-than | "Greater-than" |
| `Option`, `None` | option, none | plain |
| Verus | VEE-rus | "Verus" (the voice's default reading, kept) |

## Appendix C: Build plan

A Remotion project in `products/verified-rust/part4/video/`, built on the recorded audio, with no TTS:
- **Copy** `products/sketches-are-cheap/video/` (without `node_modules`, `public/audio` and `out`): `kit.tsx`, `chrome.tsx`, `lib.tsx`, `Board.tsx`, `Main.tsx`, `Root.tsx`, `timeline.mjs`, `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`. Do not copy or run `tools/tts.mjs` or `tools/stt.mjs`. Replace `motifs.tsx` with this video's recurring elements: the Z3 machine and its ledge, the cause strip, the side room, the Fibonacci strip, the countdown ring (from the kit), plus the series' mode gutter and contract card (port from `kit/draw.js`: `gut`, `contract`, `mode`, `z3`, `tty`).
- **Scenes:** one scene per recorded frame, scene id = `F01` … `F35`, in frame order, in `src/scenes/` grouped by section. `src/script.mjs` lists the scenes with their vo copied verbatim from `storyboard/frames.js` (cues `{s1}` … and `<gap 4>` kept) only for reference and captions.
- **Audio:** copy `part4/deck/audio/FNN.mp3` to `video/public/audio/FNN.mp3`, unchanged.
- **Timing:** a small script (`tools/timing-from-deck.mjs`) reads each `deck/audio/FNN.js` (`global.window = {}; require(…); window.NARR.FNN`) and writes `src/timing.json` in the sketches-are-cheap shape: `{ "F01": { "real": true, "model": "eleven_v4", "duration", "cues": {s1: …}, "gaps": [{at, d}], "words": [{w, s, e}] } }`. Cue times are taken as recorded, not re-derived. Each scene helper offers `cue('s2')` and `word('postcondition', n)` (n-th occurrence) returning a frame number, so the animation steps above are written against the same names they are described with. Total length = sum of durations + 0.65 s per scene (about 1198 s).
- **Pause beats:** in F14, F21 and F26 the ring component starts at `gaps[0].at` and runs `gaps[0].d` (4.0 s); every other element of the scene is frozen between `at` and `at + d`.
- **Effects:** `levels`, `halftone-linear-gradient`, `turbulent-displace`, `zoom-blur`, `linear-progressive-blur`, `tear`, `mirror`, each imported from `@remotion/effects/<name>` and applied through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>` on the one scene that uses it. Their parameters are unchecked: read each `.d.ts` before building (`tear`, `mirror`, `turbulent-displace` and `halftone-linear-gradient` especially), and confirm on full-size stills that each runs only for its few seconds.
- **Then:** stills (`tools/stills.mjs`, one per cue and per timed word step, plus each scene's end) → review against this outline (every step lands on its word; nothing moves in a gap; no top-right text under the ring) → render (`out/true-but-unproved.mp4`, 1920×1080) → `tools/meta.mjs` for chapters (one per section) and captions from the word timings.
- Not part of this plan: no re-recording, no new narration, no changes to `storyboard/` or `deck/`.

## Appendix D: Decisions

- **Series wording removed from the screen.** The old deck's title band (F02 step 5) and end card (F35 step 5) carried "Verified Rust · video 4 of 9"; here both show only **True but Unproved**. The recorded voice never says the series name, so nothing in the audio conflicts.
- **Recorded lines that lean outside the video** (kept, because the voiceover is fixed):
  - F35, {s5}: "Mutable references, traits, closures and strings: everyday Rust has contracts too, and the same tools prove them." It names topics the video does not cover, as a tease; it does not name another video or promise one. On screen it is shown as a plain statement with the four words, with no "next" or "coming up".
  - F03 opens "Here's what the rest relies on." It reads as a refresher of prior knowledge, but it restates everything it relies on in the same slide, so the video still stands alone.
  - F10 ("Verus with no-cheating") and F34 ("With no-cheating") say the flag without "dash dash"; the screen shows `--no-cheating`.
- **No person icon.** The old deck's LLM frame showed a robot and a person taking turns; the person is dropped (no people), and so is the robot: the loop is a turntable with no figures (S12.1).
- **The solver's insides stay hidden,** as in the series' visual language: animations show what goes into the machine, what comes out and what sits on its ledge, never a search inside it. The side room is a second machine, not the first one opened.
- **The ledge, not a shelf of boxes.** F26's narration says "stays on the shelf". It is drawn as a plain narrow ledge with loose tokens, unlike the shelf of lidded boxes of another video.
- **Changed devices from the old deck.** Frosted glass for hidden definitions (S2.2 icon, S11.1) becomes a shut blind and `levels`; the domino chain borrowed from another video's matching loop in the profiler frame is replaced by the self-spawning terms (S10.2); zippers for `=~=` become a comb (S3.3), drawers (S4.1) and a popped-off cell (S5.5); the sorting machine with two bins (S7.1) becomes the plot where a line bends into a curve; the stepping stones of `calc!` are kept, but the mixed-relations beat uses an arch.
- **Changed for cross-video uniqueness** (a dedupe pass over all nine Verus outlines): S1-1's lap track became a lathe chuck, S2-1's calipers and accordion became a scriber over steel bars and a chiselled laminated board, S5-1's shutter a bolted sheet-metal cover, S5-3's thread a mortise and tenon, S6-1's jar and beakers stacked plates at a die, S9-2's cartridge a dowel tapped into a drilled hole. The side room (S7-2 to S7-4) is kept, because the recorded voiceover names it: "Picture a side room", "the room's requires", "stayed outside the door", "All the room knows".
- **The old "stamp red/green" is the verdict only.** Every slide's animation is something else (Appendix F).
- **S3-4 uses `mirror` for two orders of operations.** A reflection is not literally the swap of two steps; it is used for "the same pieces in reversed order", the closest picture, for about two seconds.
- **S11-2's three lines are labelled *schematic*.** The source gives them as a sketch, not real code; they were not run.
- **Length.** About 19:58 with gaps; nothing can be cut without cutting recorded frames, which this remake does not do.
- **Build deviations (Remotion scenes, as built).**
  - Kit: `motifs.tsx` adds its own `Mach` (the kit's `Z3` has no side intake or ledge) and `Code` (the kit's `CodeCard` has no line tints, trusted boxes, strikes, pins or per-line overlays). Effect canvases need integer sizes (`HtmlInCanvas` rejects fractional heights).
  - F02: the signature is split over two lines (whitespace only); the plan cards sit on the right without the card sliding. F06: the overlap is a separate gold cloud joined to its partners. F07: the tide rises from the orange line. F09: `mirror` reflects the station row for about 1.6 s, then a plain row with the stations swapped. F10: the debug card crossfades to the clean card on "wrap"; the scaffold is a perforated strip that `tear` rips. F11: the drawers start open so "built" can be seen. F13: no slide onto a fib card; a box *a fact about fib, not the loop* instead. F18: the requires slides off as a token. F21: the ruler stops at the frame edge with an arrow, *up to about 1.8 × 10¹⁹*. F22: no main machine is drawn for the callers.
  - F23: the remainder of `b % 8` rises under the three kept bits; `&` becomes a blank two-input box in the code line itself. F24: the five demonstrations take turns in one band under the code, each with a short label beside its line.
  - F25: the fold is a pair of nested frames (`2 *` and a grey `pow(2, 7)` with `?`); the dive renders nine nested frames under `zoom-blur` for 0.5 s; the climb back is a ladder `pow(2, k) = 2^k`. The interpreter is a small calculator (*interpreter: illustration*).
  - F26: no results line is shown (the source's `3 verified` counts a three-assert file that is not on screen); the deleted-line state uses the real `assertion failed` block.
  - F27: the tape of unfoldings is cut with `… *` after six factors; the fib(30) tree is drawn to seven levels.
  - F28: the budget is a stack of tiles; the circle is a turning arrow with an `s[i + 1]` token; the rlimit message is shown on two lines (split at the semicolon).
  - F29: q2's trigger is drawn as `f(x, y)`, the term the narration says it matches; the bars sit right of the profile terminal.
  - F30: `levels` runs on a copy of the body lines over the card, then a black panel holds; the "five mentions" page uses a placeholder name `big(…)` (*illustration*).
  - F31: the cleaned lemma shows the one `by` block of the empty-set branch from S3.5 (not two).
  - F32: taking the lemma out is shown in the code as `x * y; {}`; the red bracket spans the stones and a red band marks the whole `calc!` block.
  - F33: the "slow" chip carries its own verdict; `turbulent-displace` runs from "flaky." to "spinoff" (2.2 s).
  - F34: the cheats are shown as orange padlocked fragments (`assume(x * x >= 0);`, `admit();`, `#[verifier::external_body]`, *an axiom*, a changed `ensures`), on a page labelled *illustration*; the spec diff is illustrative.
  - F35: the four words carry small blank contract cards; the title settles above the row.

## Appendix E: Coverage

| Frame | Slide | Old outline (Part 4) | Source pages |
|---|---|---|---|
| F01 | S0.1 Three true facts | 4.1 | premise, p. 149; examples from pp. 151–159, 160–164, 178–181 |
| F02 | S0.2 Each has its own tool | 4.1 | as F01 |
| F03 | S1.1 What to carry in | 4.2 | refresher, no source pages |
| F04 | S2.1 First suspect: the statement | 4.3 | pp. 149–150; `--expand-errors` from the closing checklist |
| F05 | S2.2 The map of this video | 4.3 | pp. 149–150 |
| F06 | S3.1 A true lemma, rejected | 4.4 | pp. 124–135 |
| F07 | S3.2 Is that the only problem? | 4.4 | pp. 124–135 |
| F08 | S3.3 Walking the assume upward | 4.4 | pp. 124–135 |
| F09 | S3.4 What I know, what I want | 4.4 | pp. 124–135 |
| F10 | S3.5 Finished, then cleaned | 4.4 | pp. 124–135 |
| F11 | S4.1 Equal elements, equal values | 4.5 | pp. 165–167 |
| F12 | S5.1 A loop with no invariant | 4.6 | pp. 136–144 |
| F13 | S5.2 One fact at a time | 4.6 | pp. 136–144 |
| F14 | S5.3 Your turn: an empty lemma (pause 1) | 4.6 | pp. 136–144 |
| F15 | S5.4 Proving the lemma | 4.6 | pp. 136–144 |
| F16 | S5.5 Two errors, one cause? | 4.6 | pp. 136–144 |
| F17 | S6.1 Three ways out of overflow | 4.7 | pp. 145–148 |
| F18 | S6.2 CheckedU64 | 4.7 | pp. 145–148 |
| F19 | S7.1 Linear, and not | 4.8 | pp. 151–159 |
| F20 | S7.2 The specialist, and its rule | 4.8 | pp. 151–159 |
| F21 | S7.3 Your turn: no requires on the room (pause 2) | 4.8 | pp. 151–159 |
| F22 | S7.4 A lemma in nonlinear mode | 4.8 | pp. 151–159 |
| F23 | S8.1 Numbers as rows of bits | 4.9 | pp. 160–164 |
| F24 | S8.2 What bit-vector mode is for | 4.9 | pp. 160–164 |
| F25 | S9.1 Compute, don’t search | 4.10 | pp. 178–181 |
| F26 | S9.2 Your turn: after a computation (pause 3) | 4.10 | pp. 178–181 |
| F27 | S9.3 Its limits, and memoize | 4.10 | pp. 178–181 |
| F28 | S10.1 Measure it | 4.11 | pp. 168–172 |
| F29 | S10.2 Find the circle: the profiler | 4.11 | pp. 168–172 |
| F30 | S11.1 Hide a definition | 4.12 | pp. 173–177, 182–187 |
| F31 | S11.2 Keep helper facts local | 4.12 | pp. 173–177, 182–187 |
| F32 | S11.3 A chain of steps: calc! | 4.12 | pp. 173–177, 182–187 |
| F33 | S11.4 A fresh solver, smaller pieces | 4.12 | pp. 173–177, 182–187 |
| F34 | S12.1 With a language model | 4.13 | pp. 188–196 |
| F35 | S13.1 When a true fact won’t go through | 4.14 | the closing checklist |

Page ranges are the old outline's sub-section tags (*[pp. 124–135]* and so on); frames within one sub-section share its range. Cut from the source, as in the old outline: `integer_ring` as code, `complex_f`, `de_morgan_auto` and the `add`/`sub`/`mul` truncation lines, `auto_ext_equal`, `seq_example`, `--time-expanded`, `--output-json`, `--profile-all`, the profiler's cost formula, the full `my_long_function` pseudo-code, the LLM pages' model names, prices, success rates, logs and the 30-line proof, the second Fibonacci recursive call, and the `i64`-sum exercise.

## Appendix F: Device ledger

One line per slide: the main device, and the heavy effect if any.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | each fact worked by hand beside its card (bracket split, truth table filling, 2s folding); cards fed into the Z3 intake and returned | none |
| S0-2 | suffix tabs with shaped edges seating into matching notches | none |
| S1-1 | contract sharp, body progressively blurred; padlock snapping; chalk mark on a lathe chuck under a fixed pointer; one fold opening; endless vs walled ruler | `linear-progressive-blur` |
| S2-1 | a scriber across steel bars cut to the Fibonacci values, running flat on the two equal bars; a laminated board chiselled apart into the two parts of `in_order` | none |
| S2-2 | ring of cause icons around the machine, an empty eighth place, folding down into the strip | none |
| S3-1 | overlap dots joined to partners; pincer removes an element; nested smaller lemma card | none |
| S3-2 | green tide rising up the card; the `assume` forking along the gutter; a copy flipping orange to teal; a stake | none |
| S3-3 | ladder of goals climbed upward, each rung simpler; a comb through two clouds | none |
| S3-4 | typographic alignment opening gaps; two station rows reflected into each other | `mirror` |
| S3-5 | lines parting for an insertion; pins, then the rest torn off along a perforation | `tear` |
| S4-1 | cabinets compared shut, then drawers opened; a row of sealed envelopes opened one level vs all the way down | none |
| S5-1 | strip cells built by arcs; spilling sum cell; a sheet-metal cover bolted over the loop, one stamped nameplate screwed on | none |
| S5-2 | number-line shadings pinching to the point `n`; bars under a ceiling turning to dashed unknowns | none |
| S5-3 | the call as a tenon fitted into a mortise in the contract face, not the body; IOU note on the empty body (pause 1, ring) | none |
| S5-4 | body sliced into four panes; `fib(j)` bar split into stacked `fib(j - 1)` and `fib(j - 2)` | none |
| S5-5 | running balance line; two error marks on strings pulled up by one knot; prefix cell popping off | none |
| S6-1 | addition as stacked steel plates pushed at a fixed die gap; thin shims pass; a hinged guard swings a thick stack onto the `None` tray | none |
| S6-2 | a walker stopped at the ceiling while its ghost twin walks on; ghost erasure at compile; price tag | none |
| S7-1 | straight lines on a plot, one bending into the `x * y` curve and greyed out; factors hopping seats | none |
| S7-2 | side room drawn; door gauge check of the room's `requires`; result out through a slot to the ledge | none |
| S7-3 | `requires` pressed outside a shut door; a ruler extending off the frame (pause 2, ring) | none |
| S7-4 | whole lemma moved into the room; caller intervals fitting or overhanging a bracket | none |
| S8-1 | mask over a bit row; `&` replaced by a blank function box; cells turning into switches | none |
| S8-2 | high half sliding behind a 32-cell frame; two rows merging with an empty carry row; call bubble opening inline; a 1 marching off the shorter row | none |
| S9-1 | callback fold; camera dive eight levels into `pow` and back up; assumption token onto the ledge | `zoom-blur` |
| S9-2 | the computed fact as a dowel tapped into a hole drilled in the unfolding (pause 3, ring) | none |
| S9-3 | bypass track around the machine; lit frame leaving `let` in shadow; endless tape; doubling call tree; duplicate nodes merging into a chain | none |
| S10-1 | budget as a token stack, same count on two machines; a feedback loop eating tokens; chalk circle | none |
| S10-2 | self-spawning trigger terms; count-up; bars, the bystander's as tall but thinning dots | `halftone-linear-gradient` |
| S11-1 | opaque body crushed to black and restored by `reveal`; a reveal band; a wall and a curtain | `levels` |
| S11-2 | soap-bubble scope popping; heavy crate off a level plank; blank form fields | none |
| S11-3 | stepping stones, middle sinking, one arc out; red bracket over the whole stream; an arch over mixed relations | none |
| S11-4 | flaky chip wavering in a shared solver, settled in a fresh one; timeline; proof stack lifted into a lemma | `turbulent-displace` |
| S12-1 | three-position turntable; tool tray; orange cheats slipped in, then ejected; long scroll rolling up to `{ }` | none |
| S13-1 | checklist lighting cause tiles word by word; side room callback; contract cards clipped onto four words | none |
