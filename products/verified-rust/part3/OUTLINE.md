# What the Solver Sees
### Quantifiers, the triggers that decide which of their facts the solver uses, and how to write proofs that hand it the right terms
*An explainer for the quantifiers-and-triggers pages of the Verus guide, "Verus Tutorial and Reference" (`material/Verus-Tutorial.pdf`, PDF pp. 96–123; read from the guide's Markdown at verus-lang/verus commit 6b7d896, bundled with every included example in `products/verified-rust/source/sec3.md`). Every snippet on screen was run through Verus 0.2026.12.05.6b7d896 (bundled Z3 4.16.0); the messages quoted are the ones that version prints (Appendix A).*

A rendered video (Remotion, 1920×1080) of 32 scenes, reusing the recorded voiceover in `part3/deck/audio` (Clyde, `eleven_v4`, 32 files `F01.mp3` … `F32.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no "Verified Rust", no "video 3 of 9", no refresher that says "as we saw". The one frame of background it needs (contracts, modes, sequences, implication) is S1.1, stated as plain facts. Three recorded lines lean outside the video (a person's name in a term, a tease of other tools, and the production word "cold open"); they are left as recorded and listed in Appendix D.
- **It never points at its source.** The screen never says "the guide", "the tutorial", "this chapter", a page or section number, or a page title used as a pointer. Page tags like *[pp. 98–101]* are production notes only (PDF page numbers).
- **No people.** No authors or contributors, none of the source's TODO notes. The recorded voiceover says "Hilbert's choice operator" once (S7.3); the screen says only *the choice operator*. Anything drawn is an object, a token or a diagram, never a figure.
- **Forward references are dropped** on screen. The source's pointers to other sections ("discussed in the previous section", the profiler, the `-V axiom-usage-info` flag) are not shown. The voiceover is fixed, so its one tease (S11.1) stays as said, with nothing promised on screen.
- **Code is real.** Every line of Rust shown verified (or failed exactly as shown) in the check folder of the old outline (`VR/OUTLINE.md` Part 3, *Check* notes). Messages are cut to the error line, the caret line(s), any `failed …` label line and the results line, with the cut shown as "…". The source's out-of-date messages and slips are corrected on screen (Appendix A).
- **The voiceover is fixed.** Same 32 frames, same order, same text, same durations, same cue times. Every animation step below is timed by a cue (`s2 (12.1 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "prints" (23.5 s)*). Nothing is scheduled past a scene's recorded end, and nothing moves during a `<gap 4>` except the countdown ring.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds). There are **three pause-and-predict beats** (S3.2, S7.2 and S9.3), each with the 4-second countdown ring, found by the `<gap 4>` in their recorded voiceover.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S3-1 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: which terms the solver can see, what shape a trigger looks for, what an instance says, where a witness lives, what a quantifier's variable can and can't reach. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the trigger stamp, the facts ledge, the cell row, the Z3 machine, the countdown ring) and four callbacks named as callbacks (S8-3 reopens S8-2's dome and S7-3's bag; S9-4 reprints S5-1's 2×2 cards; S9-5 runs S6-2's dominoes in miniature and S6-1's jump-versus-hop; S11-1 echoes S0-2's focus).
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11): no conveyor, no staircase, no lidded boxes, no claim tickets, and no *VERIFIED* stamp. Verdicts are the results line and a small ✓ or ✗ in the code gutter; they are never a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
  - The seven heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `lens-blur`: the infinite field of facts out of focus, except the one a proof points at (S0-2);
    - `pattern`: one instance tile repeated into an `and` that never ends, and an `or` under it (S2-2);
    - `rings`: the solver's sweep of the proof for terms of the trigger's shape, a sonar ping that echoes off the match (S3-1);
    - `liquid-contours`: the "junk to wade through" when a trigger is too eager, flooding up round the facts ledge (S4-2);
    - `radial-progressive-pixelate`: the tag `f(i_witness)` breaking up into an unknown when `choose` has no `exists` behind it (S7-4);
    - `duotone`: what the running program sees, two tones in which the ghost `assert` line drops out of existence (S9-3);
    - `wave`: `broadcast use` switching a lemma on, a ripple spreading through one proof, then the whole module (S10-2).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins and pull-backs). Parameters of the heavy effects are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.20 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 22:13 of recorded speech (1333.2 s over 32 frames), about **22:34** with ~0.65 s per scene for tails and gaps. 12 sections, 32 slides. |
| **Assumed audience** | A Rust programmer, comfortable with `Vec`, closures and iterators, who has written unit tests but never used a verifier, a proof assistant or an SMT solver. Can read `for all` and `there exists`. Has met the idea of a function contract (the video restates it in one frame). |
| **Thesis** | A `forall` stands for infinitely many facts and an `exists` for infinitely many alternatives, and no solver can use them all. Z3 uses only the instances whose trigger, a pattern of terms, matches a term already written in the proof. So a proof can fail on a true fact that nothing pointed at, and succeed again when one line mentions the right term. Triggers must cover every variable and be terms, not tests; several parts in one trigger must all match, several triggers may each match; a trigger whose instances make new matches never stops. For `exists` the same machinery runs backwards: the solver tries only candidates the proof has written down, and `choose` takes a known witness out. Proving a `forall` and using an `exists` usually just work; when they need a lemma, `assert forall … by` steps inside and `choose` takes the witness out. On binary search, two terms the code already has carry the whole proof. A `broadcast` lemma is a `forall` you switch on. |
| **One-line answer** | The solver sees only the instances your terms point at; write the terms, and choose triggers that meet them. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Quantifier:** `forall` (an `and` that never ends) and `exists` (an `or` that never ends). **Instance:** one of those facts, for one value of the variable; making one is *instantiation*.
- **Trigger:** the term, or set of terms, the solver looks for in the proof; when a term matches, it makes the instance. Written `#[trigger]` on a term, or `#![trigger …]` after the bars. **`#![auto]`:** accept the trigger Verus chose.
- **Undecidable:** no method can decide every statement of this kind (named only).
- **Matching loop:** a trigger whose instances contain new terms that match it again. **Resource limit (rlimit):** the solver's budget for one check.
- **Witness:** a value that makes an `exists` true. **`choose`:** names a witness of a known `exists` (the choice operator). **`uninterp spec fn`:** a spec function with no body; Verus knows only its type.
- **Proving / using** a quantifier: putting it in an `ensures` or `assert` / having it in a `requires` or a known fact. **`assert forall … implies … by { … }`:** proves a `forall` by stepping inside it.
- **`broadcast proof fn`:** a lemma whose `ensures` becomes an ambient `forall`. **`broadcast use`:** switches it on. **Broadcast group:** several of them under one name, as `vstd` ships them.
- Restated, not new: contract (`requires`, `ensures`), the three modes (spec, proof, exec), ghost, lemma, `Seq`, the spec view of a `Vec` (`v[i]`), `==>`.

### Notation on screen
- **Code is real, short and in JetBrains Mono with ligatures off,** so `==>`, `<=`, `!=` and `#![…]` look as typed. At most about eight lines in a panel; longer functions (binary search) are shown with their contract card and only the lines being read.
- **Verus's messages** are cut to the error line, caret line(s), `failed …` label and results line (Appendix A.1).
- **Instances are cards** with the left side and right side of `==>` on one line, the variable's value circled: `0 <= 3 < s.len() ==> is_even(s[3])`.
- **Mono rules:** write 1/2, never ½; use ⇒ only for "becomes" in captions, never for Verus's `==>`, which is shown as typed.
- **Never more than ~4 lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the rest of this series' look: near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Code modes have colours,** with a thin bar in each code line's gutter:
  - **exec** (compiled and run): blue #6aa9ff;
  - **spec** (mathematical statements): lilac #b39dff;
  - **proof** and ghost code (checked, then erased): teal #5ec4b6; keywords (`requires`, `ensures`, `invariant`, `forall`, `exists`, `assert`, `choose`, `broadcast`) are teal too.
- **Gold #ffbf5e is "what the solver sees":** every trigger, every term that matches one, and nothing else. A viewer can always find the solver's attention by looking for gold.
- **Verdicts:** verified green #5fd99a with ✓; failed red #ff6b6b with ✗; "the solver gave up" amber with "?" (S6-3, S9-5 only). Gold and amber share a hex in the series palette; the "?" glyph tells them apart (Appendix D).
- **Contracts** are a card on the function's box: `requires` above, `ensures` below.
- **The ground stays calm.** Panels are rounded cards on the dark ground; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The trigger stamp.** A gold rubber stamp whose face is the trigger's shape, with `?` where the variable goes (`is_even(s[ ? ])`). It hovers over the proof, comes down where a term has its shape, and prints an instance card. It grows two faces for a two-term trigger (S5), and becomes a broadcast lemma's stamp (S10). The recorded voiceover names it ("Think of it as a rubber stamp", "the stamp comes down", "the stamp lands"), so it is the video's one constant metaphor. First lifts off the code in S3-1.
2. **The facts ledge.** An open ledge (no lids, no boxes) under the code where known facts lie as cards: instances the stamp printed, a lemma's `ensures`, what the solver knows at a point. The voiceover calls it "the shelf". First appears in S1-1 (a lemma's fact), filled in S3-1.
3. **The cell row.** A sequence drawn as a row of cells `s[0] … s[4]`, labelled with their index; in S9 the vector of binary search, drawn as bars whose height is the value. Gold dots mark witnesses on it.
4. **The Z3 machine.** A slate-grey (#9aa3b5) box labelled Z3 with an intake and a small budget bar. It never shows its insides: it shows what it is fed and how much budget it has left. Appears in S2-2, S4-1, S4-2, S6-3, S10-2 and S11-1.
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only. Nothing else is in the top-right corner while it is up.

### Running examples (all from the source, made concrete where the source elides)
- **All even:** `spec fn is_even(i: int) -> bool { i % 2 == 0 }` and a `Seq<int>` of length at least 5 whose elements are all even (S0, S2, S3, S4).
- **All distinct:** `forall|i: int, j: int| 0 <= i < j < s.len() ==> s[i] != s[j]` (S5.1–S5.2); and the three sequences `a`, `b`, `c` with two triggers (S5.3).
- **Sorted:** with two indices, `s[i] <= s[j]`, versus each element at most the next, `s[i] <= s[i + 1]` (S6, S9.5).
- **An even number exists:** `exists|i: int| #[trigger] is_even(i)` with candidates 4, 5, 6 (S7.1–S7.2).
- **An uninterpreted `f`** and `choose` (S7.3–S7.4); **`less_than`** and a pair `choose` (S7.4).
- **The square of an even number is even:** `f(i) = is_even(i * i)` and `lemma_even_f` (S8.2–S8.3); `g(i, j) = (i == j * j)` and `lemma_g_proves_f` (S8.3).
- **Binary search** over a sorted `Vec<u64>`, and its `main` (S9).
- **Push keeps what was there:** `seq_contains_orig_elems_after_push` (S10).

### Pause beats (4 s countdown ring each)
1. **S3.2, A second assert.** Same trigger, `#[trigger] is_even(s[i])`. The proof asserts `is_even(s[3])` first, then `s[3] % 2 == 0`. Does the second assert verify now? *(Yes. The first assert's term made the instance for `i = 3`, which stays known; with the definition of `is_even` it gives `s[3] % 2 == 0`. `2 verified, 0 errors`.)*
2. **S7.2, An odd candidate.** `assert(!is_even(5)); assert(exists|i: int| #[trigger] is_even(i));` The proof mentions `is_even(5)`. Does the `exists` verify? *(No: `assertion failed` under the `exists`. The only candidate is 5, which is odd; the solver doesn't look for 6.)*
3. **S9.3, The missing witness.** `main` pushes 0, 10, 20, 30, 40 and calls `binary_search(&v, 30)` without `assert(v[3] == 30);`. Does the call verify? *(No: `precondition not satisfied`, with the `exists` marked `failed precondition`. Nothing in `main` has the shape `v[…]`; with the line back, `v[3]` is the candidate and it verifies.)*

---

## S0. Cold open (~1.0 min) *[pp. 98–100, the trigger example]*

**S0.1: Same fact, two answers**
- A sequence `s` of at least five integers, with a promise: every element in range is even. So element 3 is even, and Verus agrees.
- Say the same thing through the definition, `s[3] % 2 == 0`, and Verus says `assertion failed`. Same fact; the definition says so.
- Nothing is broken: this is how the solver works, and seeing why lets you make it work for you.
  ```rust
  spec fn is_even(i: int) -> bool {
      i % 2 == 0
  }

  proof fn test_use_forall_fail(s: Seq<int>)
      requires
          5 <= s.len(),
          forall|i: int| 0 <= i < s.len() ==> #[trigger] is_even(s[i]),
  {
      assert(s[3] % 2 == 0); // FAILS
  }
  ```
  With `assert(is_even(s[3]))`: `2 verified, 0 errors`. With `assert(s[3] % 2 == 0)`: `error: assertion failed` under `s[3] % 2 == 0`; `1 verified, 1 errors`.

*Voiceover (recorded, F01, 39.5 s; cues s1 10.3 · s2 15.3 · s3 29.2):*
> Here's a sequence of integers, s, with at least five elements, and a promise: for every index i in range, s of i is even. {s1} So element three is even. Verus agrees: verified. {s2} Now say the same thing another way. Is even is defined as x mod 2 equals 0, so s of 3 mod 2 equals 0 is exactly the same fact. Verus says: assertion failed. {s3} Same fact. The definition says so. Verus says no. Nothing is broken; this is how the solver works, and once you see why, you can make it work for you.

*Animation, slide S0-1 · Same fact, two answers*
- The code builds in two panels (lilac `is_even`, teal `proof fn`). Under it, the cell row (recurring element 3), `s[0] … s[4]`. On "every" (5.8 s) a small tag *even* flicks onto each cell, left to right, the last by "even" (9.3 s).
- s1 (10.3 s): `assert(is_even(s[3]));` types in; on "three" (11.2 s) cell `s[3]` gets a thin outline; on "verified" (14.1 s) the gutter shows ✓ and the results line `2 verified, 0 errors`.
- s2 (15.3 s): the assert line is copied below. **The device: a definition that opens like a folded note.** On "defined" (19.0 s) a small lilac card, folded in half and printed `is_even(x)` on its front, opens on a CSS 3D hinge to show `x % 2 == 0` inside. On "so" (21.9 s) the inside text slides down into the copied line and becomes `assert(s[3] % 2 == 0)`, `x` retyping as `s[3]`. On "assertion" (27.5 s): red caret, `error: assertion failed`, `1 verified, 1 errors`.
- s3 (29.2 s): the two lines sit side by side. On "definition" (30.2 s) the open note lies between them as a bridge, labelled *same fact, by definition*; on "no" (32.7 s) ✓ at one end, ✗ at the other. On "see" (37.1 s) a gold "?" settles in the middle of the bridge: *what did the solver see?*

**S0.2: Title card**
- A `forall` holds infinitely many facts, one for every value of `i`. The solver can't use them all.
- So it uses only the ones something in the proof points at.
- The video: how that pointing works, which instances the solver actually sees, and how to make it see the one you need, on purpose.

*Voiceover (recorded, F02, 20.4 s; cues s1 7.4 · s2 11.4):*
> A forall holds infinitely many facts, one for every value of i. The solver can't use them all. {s1} So it uses only the ones that something in your proof points at. {s2} This video is about how that pointing works: which instances the solver actually sees, and how to make it see the one you need, on purpose.

*Animation, slide S0-2 · Title card*
- A deep field of instance cards, `0 <= i < s.len() ==> is_even(s[i])` for `i` = −3 … 9 and more beyond, at different depths, drifting slowly. On "one" (3.0 s) a small caption: *one for every i*.
- **`lens-blur`, the video's only one.** On "can't" (5.9 s) the field goes out of focus, a shallow depth of field in which no card can be read.
- s1 (7.4 s): a single proof line slides into the sharp foreground, `assert(is_even(s[3]));`. On "points" (10.2 s) a gold hairline runs from its `is_even(s[3])` into the field, and the card for `i = 3` racks into sharp focus while every other card stays soft.
- s2 (11.4 s): the focus pulls forward to the title, *What the Solver Sees*, which sharpens as the field fades; the blur is off by ~13 s. On "instances" (14.9 s) the subtitle: *which instances it uses, and how to choose them*. No series line.

---

## S1. What to carry in (~1.0 min) *(a refresher; no source pages)*

**S1.1: What to carry in**
- **Contracts:** a function carries a card, `requires` on top (what callers must promise), `ensures` below (what the function promises back). The body may assume the `requires`.
- **Three modes:** spec code says what's true, proof code says why, exec code does the work. Spec and proof are ghost: checked, then erased. A proof function is a lemma: call it, and its `ensures` becomes a fact.
- **Sequences:** a `Seq` is a mathematical list; `s[i]` is one element, `s.len()` its length. In a spec, `v[i]` reads a `Vec` as a plain sequence.
- **Implies:** `a ==> b` means "if a, then b", and is true whenever `a` is false. So a statement about indexes in range says nothing about indexes out of range.

*Voiceover (recorded, F03, 57.1 s; cues s1 2.6 · s2 15.7 · s3 32.3 · s4 44.6):*
> Four things this video leans on. {s1} Contracts. A function carries a card: requires on top, what callers must promise; ensures below, what the function promises back. The body may assume the requires. {s2} Three modes. Spec code says what's true, proof code says why, exec code does the work. Spec and proof are ghost: checked, then erased. A proof function is a lemma: call it, and its ensures becomes a fact. {s3} Sequences. A sequence is a mathematical list: s of i is one element, s dot len its length. In a spec, v of i reads a Vec as a plain sequence. {s4} And implies. a implies b means: if a, then b, and it's true whenever a is false. So a statement about indexes in range says nothing about indexes out of range.

*Animation, slide S1-1 · What to carry in*
- Four tiles in a 2×2; the one being read is full brightness, the others at 40%.
- s1 (2.6 s), *Contracts*: a plain function box. On "card" (5.0 s) a contract card clips onto it; on "requires" (6.2 s) its top half fills, `requires` *what callers must promise*; on "ensures" (9.3 s) the bottom half, *what the function promises back*; on "assume" (13.3 s) a teal arrow runs from the `requires` half down into the box's body.
- s2 (15.7 s), *Three modes*: three code lines with lilac, teal and blue gutter bars, each brightening on "Spec" (17.1 s), "proof" (19.2 s) and "exec" (21.1 s). On "erased" (25.8 s) the lilac and teal lines fade and only the blue line remains (the series' ghost erasure). On "lemma" (28.3 s) the teal line returns as a lemma card; on "fact" (31.3 s) its `ensures` drops onto a short ledge under the tile: the facts ledge's first appearance (recurring element 2).
- s3 (32.3 s), *Sequences*: the cell row. On "s" (36.1 s) one cell lights as `s[i]`; on "len" (38.7 s) a bracket under the row reads `s.len()`. **The tile's one new picture:** on "Vec" (42.4 s) a blue `Vec<u64>` box below the row casts a lilac shadow upward, and the shadow lands as a row of sequence cells that line up with the vector's elements: *v[i] in a spec*.
- s4 (44.6 s), *Implies*: a four-row truth table for `a ==> b`. On "if" (48.0 s) the row *a true, b true* lights; on "whenever" (50.5 s) both rows with *a false* fill green, *true whenever a is false*. On "nothing" (55.0 s) the cell row gains grey cells `s[-1]` and `s[5]` at its ends, each marked *(says nothing)*.

---

## S2. forall and exists (~1.4 min) *[pp. 96–97]*

**S2.1: Three ways to say "all even"**
- One `requires` line per element works, but only for exactly five elements.
- A recursive spec function (the last element is even, and so is everything before it) works for any length, but every proof about it pays in fuel or induction. Unfolding twice from the end reaches `s[4]` and `s[3]`; `s[0]` would need five.
- One statement: for every `i` in range, `s[i]` is even. Any length, no unfolding. That is a `forall`.
  ```rust
  spec fn all_evens(s: Seq<int>) -> bool
      decreases s.len(),
  {
      if s.len() == 0 { true } else { is_even(s.last()) && all_evens(s.drop_last()) }
  }

  proof fn test_seq_recursive(s: Seq<int>)
      requires
          s.len() == 5,
          all_evens(s),
  {
      assert(is_even(s[3])) by {
          reveal_with_fuel(all_evens, 2);
      }
  }
  ```
  `forall|i: int| 0 <= i < s.len() ==> is_even(s[i])`

*Voiceover (recorded, F04, 40.8 s; cues s1 3.8 · s2 10.4 · s3 28.5):*
> How would you say that every element of s is even? {s1} One way: a requires line per element. That works, but only for exactly five. {s2} Another: a recursive spec function. The last element is even, and so is everything before it. Any length, but every proof about it pays, in fuel or induction. Unfolding twice from the end reaches s of 4 and s of 3; element zero would need five. {s3} The third way is one statement: for every i in range, s of i is even. Any length, no unfolding. That's a forall, and the rest of this video is about how the solver uses one.

*Animation, slide S2-1 · Three ways to say "all even"*
- Three cards side by side over a shared cell row.
- s1 (3.8 s): card 1, five `requires` lines, `is_even(s[0])` … `is_even(s[4])`, each with a thin line down to its cell. On "exactly" (8.8 s) a sixth cell `s[5]` slides onto the row; no line reaches it, and it gets a grey "?": *only for length 5*.
- s2 (10.4 s): card 2, lilac `all_evens`. On "last" (13.5 s) the right-most cell lights; on "before" (15.9 s) a lilac bracket spans the rest, labelled `all_evens(s.drop_last())`. **The device: peeling from the end.** On "4" (24.6 s) the bracket lets go of `s[4]`, which lifts and turns *even*, and a small *fuel 2* gauge loses one notch; on "3" (25.4 s) the same for `s[3]`, the gauge now empty. On "zero" (26.6 s) `s[0]`, still under the bracket, shows a grey "?" and the gauge's label reads *would need 5*.
- s3 (28.5 s): card 3, the one-line `forall`. On "Any" (34.2 s) the row stretches to twelve cells, then twenty, and the line's single underline stretches with it, covering them all; nothing peels. On "forall" (36.7 s) the keyword `forall` brightens: the subject of the rest.

**S2.2: An and that never ends**
- `forall|i: int| f(i)` means `… && f(-1) && f(0) && f(1) && f(2) && …`, forever in both directions. `exists|i: int| f(i)` is the same with `||`: at least one holds.
- The solver can't take in an infinite list. Worse, once quantifiers, functions and arithmetic are mixed, no solver can decide every statement: it is mathematically impossible.
- So Z3 bets: it takes only the instances the proof in front of it seems to need. What decides which is called a **trigger**.

*Voiceover (recorded, F05, 40.5 s; cues s1 3.9 · s2 14.1 · s3 19.3 · s4 31.2):*
> A forall is really an and that never ends. {s1} For all i, f of i means f of minus four, and f of minus three, and on through zero and one, forever in both directions. {s2} An exists is an or that never ends: at least one of them holds. {s3} The solver can't swallow an infinite list. Worse, once you mix quantifiers, functions and arithmetic, no solver can decide every statement. That's mathematically impossible. {s4} So Z3 makes a bet. It only takes the instances that the proof in front of it seems to need. What decides which ones is called a trigger.

*Animation, slide S2-2 · An and that never ends*
- A card, `forall|i: int| f(i)`. On "never" (2.6 s) its `f(i)` lifts out as a single tile, `f(·) &&`.
- **`pattern`, the video's only one.** s1 (3.9 s): on "minus" (6.8 s) the tile is fed to `pattern` and repeats into an endless strip across the screen. An index ruler under the strip (plain DOM, not tiled) labels the tiles −4, −3, …; the strip and ruler scroll together (`offsetU`) so 0 and 1 pass under a fixed marker on "zero" (10.5 s) and "one" (11.1 s). On "forever" (11.8 s) both ends of the strip run off the screen.
- s2 (14.1 s): on "or" (15.4 s) a second row appears in the same tiled pattern, `f(·) ||`, under the first; on "least" (17.4 s) one tile of the lower strip, chosen at random, glows green: *at least one*. The pattern runs about 11 s in all and freezes by "holds" (18.2 s).
- s3 (19.3 s): the Z3 machine (recurring element 4) stands at the right edge. On "swallow" (20.2 s) the upper strip feeds into its intake and jams: tiles pile up against the opening. On "decide" (27.1 s) a caption: *undecidable: no method can settle every statement*.
- s4 (31.2 s): on "bet" (32.8 s) a pair of tongs (illustration) lifts three tiles out of the pile into the intake and the rest fade: *only what the proof seems to need*. On "trigger" (39.8 s) the word **trigger** appears in gold, the first gold in the video.

---

## S3. Triggers (~2.5 min) *[pp. 98–101]*

**S3.1: A trigger is a shape**
- `#[trigger]` marks `is_even(s[i])` as this `forall`'s trigger: think of a rubber stamp with the shape `is_even(s[ ? ])`.
- The solver sweeps the proof for terms with that shape. `assert(is_even(s[3]))` contains `is_even(s[3])`, which matches with `i = 3`, so it makes one instance, `0 <= 3 < s.len() ==> is_even(s[3])`; the fact is known and the assert goes through. Every term with the trigger's shape gets an instance; nothing else does.
- The cold open's `s[3] % 2 == 0` mentions `s[3]` but no `is_even`: nothing has the trigger's shape, no instance is made. Mathematically the same; to the solver, nothing to match.

*Voiceover (recorded, F06, 53.4 s; cues s1 12.1 · s2 22.1 · s3 37.1):*
> Here's what a trigger does. The annotation marks is even of s of i as this forall's trigger. Think of it as a rubber stamp with the shape: is even of s of something. {s1} The solver sweeps your proof for terms with that shape. The assert contains is even of s of 3. That matches, with i equal to 3. {s2} So the stamp comes down and prints one instance: if 3 is in range, is even of s of 3. That fact goes on the shelf, and the assert goes through. Every term with the trigger's shape gets an instance. Nothing else does. {s3} Now the cold open makes sense. s of 3 mod 2 equals 0 mentions s of 3, but there's no is even anywhere. Nothing has the stamp's shape, so no instance is printed. Mathematically the same; to the solver, nothing to match.

*Animation, slide S3-1 · A trigger is a shape*
- The code of S0.1 with `assert(is_even(s[3]))`. On "marks" (2.7 s) `#[trigger] is_even(s[i])` underlines in gold. On "rubber" (7.8 s) the marked term lifts off the code and becomes the trigger stamp (recurring element 1, its first appearance), face `is_even(s[ ? ])`; on "something" (11.3 s) the `?` pulses once.
- **`rings`, the video's only one.** s1 (12.1 s): on "sweeps" (12.7 s) faint gold sonar rings pulse out from the stamp across the proof panel, about 3.5 s; on "contains" (16.3 s) a ring returns as an echo from `is_even(s[3])`, which lights gold, and the rings stop. On "i" (20.5 s) the stamp's `?` turns into 3.
- s2 (22.1 s): on "down" (23.0 s) the stamp presses onto the term; on "prints" (23.5 s) an instance card slides out from under it, `0 <= 3 < s.len() ==> is_even(s[3])`, with `i = 3` circled. On "shelf" (30.0 s) the card lands on the facts ledge; on "through" (31.7 s) the assert's gutter shows ✓.
- s3 (37.1 s): the assert line becomes the cold open's `assert(s[3] % 2 == 0)` and the ledge empties. On "mentions" (41.8 s) the `s[3]` in it glints white, not gold: a term, but not the stamp's shape. On "anywhere" (44.9 s) the stamp's face is held over the line and is plainly wider than anything in it. On "printed" (48.9 s) the slot where a card would come out stays a dashed empty outline.

**S3.2: Your turn: a second assert** *(pause 1)*
- Same trigger. The proof asserts `is_even(s[3])` first, then `s[3] % 2 == 0`. Does the second assert verify now? *[countdown ring, 4 s]*
- Reveal: it does (`2 verified, 0 errors`). The first assert made the instance for `i = 3`, still known when the second runs; with the definition of `is_even` beside it, that gives `s[3] % 2 == 0`.
- Once an instance is made, it stays. The first line tells you nothing new, but it hands the solver the term it needed.
  ```rust
  proof fn test_use_forall_succeeds1(s: Seq<int>)
      requires
          5 <= s.len(),
          forall|i: int| 0 <= i < s.len() ==> #[trigger] is_even(s[i]),
  {
      assert(is_even(s[3]));
      assert(s[3] % 2 == 0);
  }
  ```

*Voiceover (recorded, F07, 38.0 s; cues s1 9.8 · s2 15.8; gap 4.0 s at 11.8):*
> Your turn. Same trigger. This proof asserts is even of s of 3 first, then s of 3 mod 2 equals 0. {s1} Does the second assert verify now? <gap 4> {s2} It does. The first assert printed the instance for i equal to 3, and it's still on the shelf when the second one runs. With the definition of is even beside it, that gives s of 3 mod 2 equals 0. Once an instance is made, it stays. The first line tells you nothing new, but it hands the solver the term it needed.

*Animation, slide S3-2 · Your turn: a second assert*
- The proof builds: on "first" (5.1 s) line 1, its `is_even(s[3])` in gold; on "then" (6.1 s) line 2, plain.
- s1 (9.8 s): the question, centred under the code, *Same trigger. Does the second assert verify now?* The countdown ring (recurring element 5) empties from 11.8 s to 15.8 s, the only thing that moves.
- s2 (15.8 s): on "does" (16.2 s) both gutters ✓ and `2 verified, 0 errors`. On "printed" (18.0 s) line 1's instance card is on the ledge; on "still" (21.2 s) a teal execution caret in the gutter steps down from line 1 to line 2 while the card stays put.
- **The device: two facts that fit like jigsaw pieces.** On "definition" (24.4 s) the `is_even` definition card, `is_even(x) == (x % 2 == 0)`, slides along the ledge beside the instance card, each with a matching notch; on "gives" (27.1 s) they click together, and the seam reads `s[3] % 2 == 0`, which lifts to line 2. On "stays" (32.4 s) a small pin fixes the instance card to the ledge. On "hands" (36.0 s) a gold arrow runs from line 1's term to the card: *the term it needed*.

**S3.3: A less picky trigger**
- A second fix: move the annotation from `is_even(s[i])` to just `s[i]`, written `is_even(#[trigger] s[i])`. The stamp's shape is now `s[ ? ]`.
- The `s[3]` inside `s[3] % 2 == 0` matches on its own: the instance is made and the assert verifies with no help.
- Pick the pattern, and you pick which instances the solver makes. A smaller pattern matches more terms.

*Voiceover (recorded, F08, 28.6 s; cues s1 3.4 · s2 12.1 · s3 22.5):*
> There's a second fix: a less picky trigger. {s1} Move the annotation from is even of s of i to just s of i. The stamp shrinks to the shape: s of something. {s2} Now the s of 3 inside s of 3 mod 2 equals 0 matches on its own. The instance is printed, and the assert verifies, with no help. {s3} Pick the pattern, and you pick which instances the solver makes. A smaller pattern matches more terms.

*Animation, slide S3-3 · A less picky trigger*
- s1 (3.4 s): on "Move" (3.4 s) the `#[trigger]` slides along the code line from in front of `is_even(` to in front of `s[i]`. **The device: letters falling off the stamp's face.** On "shrinks" (9.3 s) the face's outer letters, `i s _ e v e n (` and the closing `)`, come loose one at a time and drop off the bottom of the frame, and the stamp's body narrows to fit `s[ ? ]` by "something" (11.0 s).
- s2 (12.1 s): the proof is only `assert(s[3] % 2 == 0)`. On "inside" (13.6 s) its `s[3]` lights gold; on "matches" (16.6 s) the small stamp comes down on it, `?` → 3; on "printed" (19.0 s) the card `0 <= 3 < s.len() ==> is_even(s[3])` lands on the ledge; on "verifies" (20.2 s) ✓.
- s3 (22.5 s): on "pattern" (22.9 s) the old face and the new face stand side by side over a short strip of terms marked *for example*: `is_even(s[1])`, `s[3] % 2`, `s[0] + s[4]`. On "more" (27.7 s) each face's tally appears: the big face *fits 1*, the small face *fits 4*.

**S3.4: Letting Verus choose**
- Leave the annotation off and Verus chooses. When it isn't confident, it says so, and the proof still verifies:
  ```
  note: automatically chose triggers for this expression:
     |
  10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),
     |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

  note:   trigger 1 of 1:
     |
  10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),
     |                                                     ^^^^

  note: Verus printed one or more automatically chosen quantifier triggers
        because it had low confidence in the chosen triggers.
        …
  ```
- Here it picked `s[i]`, smaller than `is_even(s[i])`. Read what it picked.
- `#![auto]` after the bars accepts the choice; the note goes away. `forall|i: int| #![auto] 0 <= i < s.len() ==> is_even(s[i])`.

*Voiceover (recorded, F09, 31.1 s; cues s1 5.4 · s2 15.7 · s3 24.6):*
> You don't have to pick a trigger yourself. Leave the annotation off, and Verus chooses. {s1} When it isn't confident, it tells you: automatically chose triggers for this expression, trigger 1 of 1, and a longer note. The proof still verifies. {s2} Here it picked s of i, smaller than is even of s of i. When Verus isn't sure, it tells you what it picked. Read it. {s3} If you're happy with it, add the auto attribute after the bars. That accepts the choice, and the note goes away.

*Animation, slide S3-4 · Letting Verus choose*
- On "off" (3.3 s) the `#[trigger]` dissolves out of the line. **The device: Verus's pick sighted through a telescope reticle, brought into focus when you accept it.** On "chooses" (4.3 s) a grey reticle (a thin ring with crosshairs, illustration) drifts onto `s[i]` and settles there, soft and slightly out of focus.
- s1 (5.4 s): a terminal panel below. On "automatically" (8.0 s) the first note types, its carets under the whole `forall`; on "one" (11.3 s) the second, `trigger 1 of 1`, carets under `s[i]`; on "longer" (12.6 s) the third note appears inside a round eyepiece field: its first two lines sit in the bright circle, and the rest lies outside it in the dark, marked "…". On "verifies" (14.6 s) `2 verified, 0 errors`.
- s2 (15.7 s): on "smaller" (17.9 s) two brackets measure `s[i]` and `is_even(s[i])` in the code line; the first is the shorter. On "Read" (23.8 s) the second note's caret line pulses once.
- s3 (24.6 s): on "auto" (26.2 s) `#![auto]` types in after the bars; on "accepts" (28.8 s) the reticle over `s[i]` snaps into sharp focus and turns solid gold: the pick is locked. On "away" (30.5 s) the three notes sink below the terminal's lower edge like stars setting under a horizon, leaving `2 verified, 0 errors` alone.

---

## S4. Valid and good triggers (~1.4 min) *[pp. 101–103]*

**S4.1: What can be a trigger**
- Two rules. A trigger must mention every variable the `forall` quantifies over: when it matches, it must fix a value for each.
- It is built from function calls, field accesses, indexing and arithmetic. No `==`, no `<` or `<=`, no `&&`, no `||`.
- `(#[trigger](0 <= i))` is rejected before the solver runs, and so is `#[trigger] (s[i] == 0)`:
  ```
  error: trigger must be a function call, a field access, or arithmetic operator
     |
     |         forall|i: int| (#[trigger](0 <= i)) && i < s.len() ==> is_even(s[i]),
     |                        ^^^^^^^^^^^^^^^^^^^^
  ```
- A trigger is a shape to look for in the proof: a term, not a test.

*Voiceover (recorded, F10, 38.8 s; cues s1 3.4 · s2 11.2 · s3 20.4):*
> So what can be a trigger? Two rules. {s1} It must mention every variable the forall quantifies over: when the stamp lands, it has to fix a value for each one. {s2} And it's built from function calls, field accesses, indexing and arithmetic. No equals, no less-than, no and, no or. {s3} Try zero is at most i as a trigger, and Verus stops before the solver even runs: trigger must be a function call, a field access, or arithmetic operator. The same for s of i equals zero. A trigger is a shape to look for in the proof: a term, not a test.

*Animation, slide S4-1 · What can be a trigger*
- s1 (3.4 s): the stamp with face `s[ ? ]`, beside a binder chip `i`. On "every" (4.3 s) a wire runs from the chip to the `?` slot; on "fix" (9.2 s) the slot shows a value and a small latch closes: *each variable gets a value*.
- **The device: a shape-sorter.** s2 (11.2 s): a box lid (illustration) with four holes, labelled *call* `f(·)`, *field* `.x`, *index* `[·]`, *arithmetic* `+`. On "function" (12.4 s), "field" (13.5 s), "indexing" (14.6 s) and "arithmetic" (15.3 s) a matching block drops through each hole. Then four more blocks, one per word, on "equals" (16.6 s) `==`, "less-than" (17.5 s) `<`, "and" (18.6 s) `&&` and "or" (19.4 s) `||`: each lands on the lid, finds no hole, and tips off.
- s3 (20.4 s): the code line with `(#[trigger](0 <= i))`. On "stops" (24.0 s) the Z3 machine's intake shutter, drawn small at the right, stays shut. On "trigger" (26.6 s) the error and caret type in. On "same" (31.4 s) a second line, `#[trigger] (s[i] == 0)`, gets the same error, shown collapsed.
- On "term" (37.1 s) and "test" (38.1 s) the slide's last words: *a term* in gold, *not a test* struck through.

**S4.2: Legal, but useless**
- Wrap the test in a spec function, `nonnegative(i)`, and make that the trigger. Verus accepts it. But nothing in the proof mentions `nonnegative`, so no instance is made, and `assert(is_even(s[3]))` fails. `assert(nonnegative(3));` first makes it work.
  ```rust
  spec fn nonnegative(i: int) -> bool {
      0 <= i
  }

  proof fn test_use_forall_bad2(s: Seq<int>)
      requires
          5 <= s.len(),
          forall|i: int| #[trigger] nonnegative(i) && i < s.len() ==> is_even(s[i]),
  {
      assert(is_even(s[3])); // FAILS
  }
  ```
- This `forall` is about `s`; a good trigger talks about `s`.
- A dial from picky to eager: `is_even(s[i])` may miss the term you need; `s[i]` fires whenever the proof touches `s`; `0 <= i` (illegal anyway) would fire on every number in sight. More matches: more likely to find the fact, and more junk that slows the solver.

*Voiceover (recorded, F11, 46.7 s; cues s1 10.2 · s2 16.6 · s3 25.1 · s4 40.0):*
> A trigger can be legal and still useless. Wrap the test in a spec function, nonnegative of i, and make that the trigger. Verus accepts it. {s1} But nothing in the proof mentions nonnegative, so the stamp never comes down, and the assert fails. {s2} Assert nonnegative of 3 first, and it works. But this forall is about s, and a good trigger talks about s. {s3} Think of a dial from picky to eager. Is even of s of i is picky: it may miss the term you need. s of i fires whenever the proof touches s. Zero is at most i would fire on every number in sight. {s4} More matches: more likely the solver finds the fact you need, and more junk to wade through, which slows it down.

*Animation, slide S4-2 · Legal, but useless*
- On "Wrap" (3.3 s) a lilac spec-function box closes round `0 <= i` like a lid, and the box is labelled `nonnegative(i)`; `#[trigger]` attaches to it. On "accepts" (9.0 s) no error appears.
- s1 (10.2 s): on "mentions" (11.4 s) the stamp `nonnegative( ? )` hovers over the proof, bobbing, and never descends. On "fails" (15.4 s) a red caret under `is_even(s[3])`.
- s2 (16.6 s): `assert(nonnegative(3));` types in above the assert; on "works" (19.4 s) the stamp comes down on it and the assert gets ✓. On "about" (21.8 s) every `s` in the `forall` glows lilac, and a dotted line from the trigger `nonnegative(i)` looks for an `s` inside it and finds none.
- s3 (25.1 s): **the dial**, a horizontal gauge from *picky* to *eager*. The needle stops at `is_even(s[i])` on "picky" (29.8 s), at `s[i]` on "fires" (33.4 s), and at `0 <= i`, greyed and marked *illegal anyway*, on "Zero" (36.0 s). As it moves right, instance cards pile up on the ledge below.
- **`liquid-contours`, the video's only one.** s4 (40.0 s): the pile keeps growing; on "junk" (44.2 s) slow grey-and-slate contour bands well up from the bottom of the frame and flood round the ledge and the Z3 machine, about 2.5 s to the end of the scene; on "slows" (45.7 s) the machine's small indicator blinks at half speed.

---

## S5. Two variables, several triggers (~2.0 min) *[pp. 104–107]*

**S5.1: Two variables, one trigger**
- All elements distinct: for every `i` before `j`, `s[i] != s[j]`.
- The `!=` can't be in a trigger, but a trigger can be several terms: the pair `s[i], s[j]`, a stamp with two faces.
- `assert(s[4] != s[2])` mentions `s[4]` and `s[2]`. Each face matches on its own, so the solver tries every combination: four instances. Three have a false left side (`2 < 2`, `4 < 2`, `4 < 4`) and say nothing; `i = 2, j = 4` gives `s[2] != s[4]`.
  ```
  0 <= 2 < 2 < s.len() ==> s[2] != s[2]
  0 <= 2 < 4 < s.len() ==> s[2] != s[4]
  0 <= 4 < 2 < s.len() ==> s[4] != s[2]
  0 <= 4 < 4 < s.len() ==> s[4] != s[4]
  ```

*Voiceover (recorded, F12, 44.9 s; cues s1 8.8 · s2 19.0 · s3 28.4):*
> Now two variables: all elements distinct. For every i before j, s of i is not s of j. {s1} The not-equals can't be in a trigger, but a trigger can be several terms. This one is the pair s of i, s of j: a stamp with two faces. {s2} The assert mentions s of 4 and s of 2. Each face matches on its own, so the solver tries every combination: four instances. {s3} Three have a false left side, since i must be less than j, so they say nothing. The pair two, four gives s of 2 is not s of 4, which is what the assert needs. Two terms, two faces, four instances, and one is the one you need.

*Animation, slide S5-1 · Two variables, one trigger*
- The `forall` over the cell row. On "before" (4.6 s) two markers, `i` and `j`, sit on two cells with `i` to the left.
- s1 (8.8 s): on "not-equals" (8.9 s) the `!=` gets a thin red slash: *not in a trigger*. On "pair" (14.3 s) the stamp splits into two faces side by side, `s[ i ]` and `s[ j ]`, joined at the handle, by "faces" (17.8 s).
- **The device: two combination-lock wheels.** s2 (19.0 s): `assert(s[4] != s[2])`; on "4" (20.6 s) and "2" (21.6 s) its two terms light gold. On "Each" (22.5 s) a number wheel appears under each face, both carrying the values 2 and 4. On "combination" (25.8 s) the wheels click through all four settings, (2, 2), (2, 4), (4, 2), (4, 4), and each setting prints a card into a 2×2 grid, the fourth by "instances" (27.1 s).
- s3 (28.4 s): on "false" (29.1 s) the left sides of three cards evaluate in place, `2 < 2`, `4 < 2`, `4 < 4`, each turning red; on "nothing" (33.0 s) those three cards flip face-down, blank backs. On "two" (34.4 s) the (2, 4) card rises, `s[2] != s[4]`, and on "needs" (39.1 s) it lands on the ledge and the assert gets ✓. On "Two" (40.1 s) a counter row builds word by word: *2 terms · 2 faces · 4 instances · 1 used*.

**S5.2: Writing it, and getting it wrong**
- Three ways to write the same trigger, all verified:
  ```rust
  forall|i: int, j: int| 0 <= i < j < s.len() ==> #[trigger] is_distinct(s[i], s[j]),
  forall|i: int, j: int| 0 <= i < j < s.len() ==> #[trigger] s[i] != #[trigger] s[j],
  forall|i: int, j: int| #![trigger s[i], s[j]] 0 <= i < j < s.len() ==> s[i] != s[j],
  ```
- Drop the first mark (`s[i] != #[trigger] s[j]`) and Verus refuses: `error: trigger does not cover variable i`, caret spanning the whole `forall`.
- `s[j]` fixes `j`, and nothing fixes `i`: the solver has no idea which `i` to try.

*Voiceover (recorded, F13, 29.9 s; cues s1 2.5 · s2 15.0 · s3 21.1):*
> There's more than one way to write that. {s1} One spec call over both elements. Or mark both sides of the not-equals: the two marked terms form one trigger. Or list the terms after the bars. All three verify. {s2} But drop the first mark, and Verus refuses: trigger does not cover variable i. {s3} s of j fixes j, and nothing fixes i. If the pattern doesn't pin down i, the solver has no idea which i to try.

*Animation, slide S5-2 · Writing it, and getting it wrong*
- s1 (2.5 s): the three lines type in one by one, on "spec" (2.7 s), "mark" (5.4 s) and "list" (11.0 s), their trigger terms gold. On "verify" (13.8 s) each gets ✓ and the gold terms of all three slide together onto one two-faced stamp: three spellings, one trigger.
- s2 (15.0 s): on "drop" (15.2 s) the first `#[trigger]` in line 2 is struck out, and the stamp's `s[ i ]` face falls away. On "refuses" (17.1 s) the error, caret spanning the whole `forall`.
- **The device: pushpins on a cork strip.** s3 (21.1 s): a cork strip lies along the cell row. On "fixes" (21.9 s) a pin marked `j` presses into one cell and holds. On "nothing" (23.2 s) a second pin, marked `i`, hangs above the strip; on "pin" (25.8 s) it drifts from cell to cell without pressing in; on "try" (29.3 s) a small "?" stands over every cell.

**S5.3: More parts, or more triggers**
- Several terms in one trigger and several triggers work in opposite directions.
- One trigger with three parts, `#![trigger s[i], s[j], is_even(i)]`: all must match at once. Nothing mentions `is_even`, so `assert(s[4] != s[2])` fails; with `assert(is_even(2));` first, it verifies.
- Two triggers, `#![trigger a[i], b[j]]` and `#![trigger a[i], c[j]]`, for `a[i] != b[j] && a[i] != c[j]`: either may match. `assert(a[2] != c[4])` fits the second and verifies; with only the first, it fails (nothing mentions `b`).
  ```rust
  forall|i: int, j: int|
      #![trigger a[i], b[j]]
      #![trigger a[i], c[j]]
      0 <= i < j < a.len() ==> a[i] != b[j] && a[i] != c[j],
  ```
- More parts in one trigger: fewer instances. More triggers: more instances. `--triggers` prints the triggers Verus picked.

*Voiceover (recorded, F14, 47.3 s; cues s1 6.3 · s2 17.6 · s3 23.0 · s4 33.0 · s5 37.7):*
> Several terms in one trigger, or several triggers: these work in opposite directions. {s1} On the left, one trigger with three parts, and all of them must match at once. Nothing mentions is even of anything, so the stamp never comes down, and the assert fails. {s2} Mention is even of 2 first, and all three match. Verified. {s3} On the right, two separate triggers, and either one may match. The assert mentions a of 2 and c of 4, which fits the second, so it verifies. {s4} Keep only the first, and it fails: nothing mentions b. {s5} More parts in one trigger: fewer instances. More triggers: more instances. And to see the triggers Verus picked, run it with the triggers flag.

*Animation, slide S5-3 · More parts, or more triggers*
- The screen splits down the middle. **The device: switches in series and in parallel**, each wire ending at a small lamp labelled *instance*.
- s1 (6.3 s), left: `#![trigger s[i], s[j], is_even(i)]` drawn as three switches on one wire. On "all" (9.4 s) the wire highlights end to end. On "match" (10.1 s) the proof's `s[4]` and `s[2]` close the first two switches; on "Nothing" (11.5 s) the third, `is_even(i)`, stays open and the lamp stays dark. On "fails" (16.4 s) ✗ beside the assert.
- s2 (17.6 s): `assert(is_even(2));` types in; on "match" (20.6 s) the third switch closes and the lamp lights; on "Verified" (21.8 s) ✓.
- s3 (23.0 s), right: two branches in parallel to one lamp, `[a[i], b[j]]` above and `[a[i], c[j]]` below. On "either" (25.5 s) both branches highlight. On "A" (28.3 s) `a[2]` closes the `a[i]` switch on both branches; on "c" (29.4 s) `c[4]` closes the lower branch's second switch and the lamp lights; ✓ on "verifies" (31.9 s).
- s4 (33.0 s): on "Keep" (33.0 s) the lower branch unclips and lifts away; the lamp goes dark; on "b" (36.3 s) the upper branch's `b[j]` switch shows its gap. s5 (37.7 s): captions under each half on "fewer" (39.6 s) *more parts: fewer instances* and "more" (42.1 s) *more triggers: more instances*; on "flag" (46.6 s) a small chip, `--triggers`.

---

## S6. Matching loops (~1.8 min) *[pp. 107–109]*

**S6.1: Two ways to say sorted**
- With two indices: `forall|i: int, j: int| 0 <= i <= j < s.len() ==> s[i] <= s[j]`. Verus picks the pair `s[i], s[j]`; `assert(s[2] <= s[4])` needs one instance.
- The tempting way: each element at most the next, `forall|i: int| 0 <= i < s.len() - 1 ==> s[i] <= s[i + 1]`.
- Verus refuses:
  ```
  error: could not automatically infer triggers for this quantifier; use `#[trigger]` annotations to manually mark trigger terms instead
  ```
  with the caret spanning the `forall`.

*Voiceover (recorded, F15, 33.9 s; cues s1 3.2 · s2 19.2 · s3 26.7):*
> Here are two ways to say a sequence is sorted. {s1} With two indices: for every i at most j, s of i is at most s of j. Verus picks the pair s of i, s of j. The assert mentions s of 2 and s of 4, and one instance does it. {s2} The tempting way: each element is at most the next. s of i is at most s of i plus 1. {s3} Verus refuses: it could not automatically infer triggers for this quantifier. Let's force one and see why.

*Animation, slide S6-1 · Two ways to say sorted*
- Two panels, each over its own copy of the cell row. **The device: a jump versus hops.**
- s1 (3.2 s), left: the two-index `forall`; on "pair" (11.3 s) the two-faced stamp, `s[ i ], s[ j ]`. On "2" (15.5 s) and "4" (16.6 s) the two cells light gold; on "one" (17.4 s) a single arc leaps from `s[2]` to `s[4]` (drawn with `evolvePath`); ✓ on "it" (18.4 s).
- s2 (19.2 s), right: the one-index `forall`. On "next" (22.3 s) small hops appear between neighbouring cells, `s[0]`→`s[1]`→`s[2]`…, each a low arc, drawn left to right by "1" (25.8 s).
- s3 (26.7 s): on "refuses" (27.3 s) the right panel's error types in, caret under the whole `forall`. On "force" (32.2 s) a `#[trigger]` tag hovers over the `s[i]` in the right panel, ready.

**S6.2: A trigger that feeds itself**
- Force `#[trigger] s[i]` and assert `s[2] <= s[4]`.
- The trigger matches `s[2]`: the instance `s[2] <= s[3]` holds a new term, `s[3]`, which matches too: `s[3] <= s[4]`. The chain is there, and the assert verifies (`2 verified, 0 errors`).
- But it doesn't stop: `s[4]` is new, so `s[4] <= s[5]`, `s[5] <= s[6]`, … Every instance contains a fresh term that matches the trigger again: a **matching loop**. (Verus prints no warning for it.)

*Voiceover (recorded, F16, 43.8 s; cues s1 5.9 · s2 16.9 · s3 25.3 · s4 36.2):*
> Force the trigger to be s of i, and assert s of 2 at most s of 4. {s1} The stamp lands on s of 2. The instance says s of 2 is at most s of 3, and that card holds a new term, s of 3, which matches the trigger too. {s2} So the stamp lands again: s of 3 is at most s of 4. Now the solver has its chain, and the assert verifies. {s3} But it doesn't stop. s of 4 is new, so the stamp lands again, and again: s of 5, s of 6, s of 7. The cards topple like dominoes. {s4} Every instance contains a fresh term that matches the trigger again. The trigger feeds itself. That's a matching loop.

*Animation, slide S6-2 · A trigger that feeds itself*
- The forced line, `forall|i: int| 0 <= i < s.len() - 1 ==> #[trigger] s[i] <= s[i + 1]`, and the cell row `s[0] … s[9]`. **The device: instance cards standing as dominoes.**
- s1 (5.9 s): on "lands" (6.5 s) the stamp `s[ ? ]` comes down on `s[2]`; on "says" (9.1 s) the printed card stands up on its end as a domino, `s[2] <= s[3]`; on "new" (13.1 s) the `s[3]` written on that domino lights gold.
- s2 (16.9 s): on "again" (18.0 s) the stamp comes down on the domino's own `s[3]`, and a second domino stands, `s[3] <= s[4]`; on "chain" (22.7 s) a bracket links `s[2] ≤ s[3] ≤ s[4]`; on "verifies" (24.1 s) ✓.
- s3 (25.3 s): on "stop" (25.8 s) the second domino's `s[4]` lights; dominoes stand faster, `s[5]` on "5" (31.2 s), `s[6]` on "6" (32.2 s), `s[7]` on "7" (33.0 s); on "topple" (34.6 s) the whole line tips over, one after the next, off the right edge.
- s4 (36.2 s): on "feeds" (40.9 s) an arrow draws itself (`evolvePath`) from a fallen domino's new term back up into the stamp, then from the stamp down to the next domino, closing a loop; on "loop" (43.4 s) the loop is labelled *matching loop*.

**S6.3: Out of hand**
- With at least 100 elements, `assert(s[2] <= s[90])` still verifies, 88 instances later.
- With at least 2000, `assert(s[2] <= s[1500])`: the chain runs on, the budget drains, and Verus stops it:
  ```
  error: function body check: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details
  ```
  caret under the function name; `1 verified, 1 errors`.
- A matching loop is an infinite loop written in a trigger. The fix is in the definition: quantify over `i` and `j`, not `i` and `i + 1`.

*Voiceover (recorded, F17, 33.0 s; cues s1 1.8 · s2 8.8 · s3 18.2 · s4 23.2):*
> How far does it go? {s1} With a hundred elements, s of 2 at most s of 90 still verifies, eighty-eight instances later. {s2} With two thousand elements, s of 2 at most s of 1500, the dominoes run on and on, and the solver's budget drains. {s3} Verus stops it: function body check, resource limit exceeded. {s4} A matching loop is an infinite loop you wrote in a trigger. The fix is in the definition: quantify over i and j, not i and i plus 1.

*Animation, slide S6-3 · Out of hand*
- **The device: the camera pulls back along a row that keeps getting longer.**
- s1 (1.8 s): on "hundred" (2.0 s) the cell row extends to 100 cells and the camera pulls back to fit them; on "90" (5.0 s) `s[90]` is marked; a counter under the row runs from 0 to *88 instances* between "verifies" (5.8 s) and "later" (7.9 s), then ✓.
- s2 (8.8 s): on "thousand" (9.3 s) the camera pulls much further back: the row thins to a line of 2000 cells that runs off the right edge. On "fifteen" (12.1 s) a marker drops at `s[1500]`. On "dominoes" (13.6 s) a bright front races along the line from `s[2]`; the Z3 machine (recurring element 4) sits in the corner, and its budget bar drains in step with the front through "drains" (17.0 s).
- s3 (18.2 s): on "stops" (18.6 s) the bar is empty, the machine's amber "?" turns red, and the front halts short of `s[1500]`. On "function" (19.7 s) the error types in, `1 verified, 1 errors`.
- s4 (23.2 s): on "infinite" (24.4 s) a caption, *an infinite loop, written in a trigger*. On "quantify" (28.7 s) the code's `s[i + 1]` morphs into `s[j]` and the binder grows `, j: int`; the camera returns to a five-cell row by "1" (32.4 s).

---

## S7. exists and choose (~2.6 min) *[pp. 110–112]*

**S7.1: exists: the other direction**
- `exists` runs the same machinery the other way. For a `forall`, the trigger picks which instances to use; for an `exists`, it picks which candidates to try.
- To prove there's an even number, the solver needs a **witness**: one value that makes it true. It looks for terms shaped `is_even(…)` and finds three; 4 works, 5 doesn't, 6 works. One is enough:
  ```rust
  proof fn test_exists_succeeds() {
      assert(is_even(4));
      assert(!is_even(5));
      assert(is_even(6));
      assert(exists|i: int| #[trigger] is_even(i));
  }
  ```
- Without those three lines, the same `exists` fails (`assertion failed`): infinitely many even numbers, none mentioned.

*Voiceover (recorded, F18, 41.0 s; cues s1 11.4 · s2 28.2):*
> Exists runs the same machinery the other way. For a forall, the trigger picks which instances to use. For an exists, it picks which candidates to try. {s1} To prove there's an even number, the solver needs a witness: one value that makes it true. It looks for terms shaped like is even of something, and finds three: 4 works, 5 doesn't, 6 works. One is enough. Verified. {s2} Take those lines away and ask again. There are infinitely many even numbers, but the proof mentions none, so the stamp has nothing to land on. Assertion failed. The solver didn't think of one.

*Animation, slide S7-1 · exists: the other direction*
- Two short rows: *forall: trigger → instances to use* and *exists: trigger → candidates to try*. On "way" (2.6 s) the second row's arrow swings round to point the other way, from the proof's terms into the `exists`; "instances" (5.6 s) and "candidates" (9.3 s) light in turn.
- **The device: a witness box.** s1 (11.4 s): the code. On "witness" (14.2 s) an empty box with a small rail (illustration), labelled *witness*, appears beside `exists|i: int| is_even(i)`. On "three" (21.2 s) three number tokens, 4, 5 and 6, rise out of the three gold terms. Each steps into the box in turn: on "4" (22.2 s) it lights green; on "5" (23.2 s) it turns red and steps back out; on "6" (24.2 s) green. On "enough" (26.1 s) 4 steps back in and stays; ✓ on "Verified" (27.0 s).
- s2 (28.2 s): on "away" (28.9 s) the three asserts and their tokens fade. On "infinitely" (31.4 s) faint even numbers, 2, 8, 10, 12 …, drift past outside the code panel's border, never crossing it. On "none" (34.6 s) the stamp `is_even( ? )` hovers over the empty proof; on "Assertion" (37.7 s) the error under the `exists`; the box stays empty to the end.

**S7.2: Your turn: an odd candidate** *(pause 2)*
- The proof asserts that 5 is not even, then asks for an even number:
  ```rust
  proof fn test_exists_by_odd() {
      assert(!is_even(5));
      assert(exists|i: int| #[trigger] is_even(i));
  }
  ```
  The proof mentions `is_even(5)`. Does the `exists` verify? *[countdown ring, 4 s]*
- Reveal: it fails, `assertion failed` under the `exists`. The candidate is 5, which is odd, and the solver doesn't go looking for 6. It tries only the candidates the proof has written down.

*Voiceover (recorded, F19, 31.4 s; cues s1 7.0 · s2 16.0; gap 4.0 s at 12.0):*
> Your turn. This proof asserts that 5 is not even, then asks for an even number. {s1} The proof mentions is even of 5. Does the exists verify? <gap 4> {s2} It fails: assertion failed, under the exists. The trigger found a candidate, 5. The candidate is odd, and the solver doesn't go looking for 6. The only candidates it tries are the ones your proof has written down.

*Animation, slide S7-2 · Your turn: an odd candidate*
- The code builds on a panel drawn as a sheet of paper with a visible edge. On "5" (2.8 s) `is_even(5)` lights gold.
- s1 (7.0 s): the question under the code, *The proof mentions is_even(5). Does the exists verify?* The countdown ring empties from 12.0 s to 16.0 s; nothing else moves.
- s2 (16.0 s): on "fails" (16.2 s) the red caret under the `exists` and `assertion failed`. On "candidate" (21.2 s) a token 5 rises from the gold term and is checked against `is_even`: ✗ (*5 is odd*).
- **The device: the edge of the page.** On "6" (26.5 s) a faint 6 appears outside the sheet, just past its right edge; a dotted search path runs from the stamp toward it and stops dead at the edge. On "written" (30.5 s) the sheet's edge outlines in gold: *candidates come only from the page*.

**S7.3: choose: take the witness out**
- To use an `exists` you already know, there's `choose`. Here `f` is an uninterpreted spec function: Verus knows only its type.
- The `requires` says some `i` has `f(i)`. `choose|i: int| f(i)` names one, `i_witness`; because the `exists` is known, `f(i_witness)` holds and the assert verifies.
- The same `choose` expression always gives the same value: choose twice, and `x == y`.
  ```rust
  uninterp spec fn f(i: int) -> bool;

  proof fn test_choose_succeeds()
      requires
          exists|i: int| f(i),
  {
      let i_witness = choose|i: int| f(i);
      assert(f(i_witness));
  }

  proof fn test_choose_same() {
      let x = choose|i: int| f(i);
      let y = choose|i: int| f(i);
      assert(x == y);
  }
  ```

*Voiceover (recorded, F20, 41.3 s; cues s1 9.9 · s2 16.8 · s3 25.4 · s4 34.9):*
> To use an exists you already know, there's choose. Here f is an uninterpreted spec function: Verus knows only its type. {s1} The requires says there's some i with f of i. Think of it as a bag with at least one witness in it. {s2} choose, bar i, f of i, reaches in and pulls one out: i witness. This is Hilbert's choice operator. {s3} Because the exists is known, that value really does satisfy f, and the assert verifies. choose names a witness, when there is one. {s4} And the same choose expression always gives the same value: choose twice, and x equals y.

*Animation, slide S7-3 · choose: take the witness out*
- On "uninterpreted" (5.4 s) `f` is drawn as a closed black box whose only label is its type, `int → bool` (a caption, not code); on "type" (9.0 s) the label brightens.
- **The device: a drawstring bag.** s1 (9.9 s): the `requires` line; on "bag" (14.4 s) the `exists` gathers into a lilac drawstring bag labelled `exists|i: int| f(i)`; on "witness" (15.5 s) a faint lump shows inside, *at least one*.
- s2 (16.8 s): `let i_witness = choose|i: int| f(i);` types in. On "reaches" (19.4 s) a teal hook, drawn from the `choose` bar, dips into the bag; on "out" (20.8 s) it lifts out a token labelled `i_witness` with a tag `f(i_witness)`. On "Hilbert's" (23.4 s) a small caption: *the choice operator*.
- s3 (25.4 s): on "known" (26.6 s) the tag's text turns solid; on "verifies" (30.7 s) `assert(f(i_witness))` gets ✓.
- s4 (34.9 s): the second function. On "twice" (39.0 s) a second hook dips into the same bag and lifts a token that settles exactly on top of the first, edge for edge; on "y" (40.7 s) `x == y` gets ✓.

**S7.4: No exists, no promise**
- Without the `requires`, `choose` still returns a value; it always does. But Verus can't prove any value satisfies `f`, and says so:
  ```
  note: recommendation not met: cannot prove that there exist values that satisfy the condition of the choose expression
  ```
  (caret under `f(i)` in the `choose`), then `error: assertion failed` under `f(i_witness)`. The line `assert(i_witness < 0 || i_witness >= 0);` verifies: it is some integer.
- `choose` can pick several values at once, into a tuple. `assert(less_than(3, 7));` puts a witness pair in view; without it, the note comes back and `x < y` fails.
  ```rust
  proof fn test_choose_succeeds2() {
      assert(less_than(3, 7));
      let (x, y) = choose|i: int, j: int| less_than(i, j);
      assert(x < y);
  }
  ```

*Voiceover (recorded, F21, 43.1 s; cues s1 2.2 · s2 18.1 · s3 29.5):*
> Now take the requires away. {s1} choose still returns a value; it always does. But Verus can't prove that any value satisfies f, and says so in a note: recommendation not met, cannot prove that there exist values that satisfy the condition of the choose expression. {s2} Then the assert fails. i witness is some integer, so it's negative or it isn't; but f of i witness is unknown. No witness, no promises. {s3} choose can also pick several values at once, into a tuple. Here, asserting less than of 3 and 7 puts a witness pair in view. Without that line, the note comes back, and x less than y fails.

*Animation, slide S7-4 · No exists, no promise*
- On "away" (1.4 s) the `requires` line lifts out and the bag fades with it.
- s1 (2.2 s): on "returns" (3.3 s) the hook still comes up with a token, out of empty air: `i_witness`, its tag `f(i_witness)`. On "note" (10.2 s) the grey note types in, caret under `f(i)`.
- s2 (18.1 s): on "fails" (19.1 s) a red caret under `f(i_witness)`. On "negative" (22.9 s) a short number line appears; the token drops onto it, and `assert(i_witness < 0 || i_witness >= 0)` gets ✓.
- **`radial-progressive-pixelate`, the video's only one.** On "unknown" (25.9 s) the token's tag `f(i_witness)` breaks up into blocks, fine at its centre and coarse at its edges, over about 2 s, until it is unreadable; on "promises" (28.2 s) it rests as an unknown block.
- s3 (29.5 s): the pair example. On "tuple" (32.7 s) two tokens, `x` and `y`, on one string; on "3" (35.6 s) `less_than(3, 7)` lights gold and the tokens read 3 and 7, *for example*. On "Without" (38.9 s) the assert is struck out and the token labels go blank; on "note" (39.9 s) the note returns; on "fails" (42.4 s) `x < y` red.

---

## S8. Proving forall, using exists (~2.2 min) *[pp. 113–116]*

**S8.1: Proving and using**
- Four cases: proving or using, a `forall` or an `exists`.
- Using a `forall`: the solver picks instances, and the trigger decides which. Proving an `exists`: the solver picks a witness, and again the trigger decides.
- The other two usually just work. Proving a `forall` is like proving it for a parameter `i` you know nothing about; using a known `exists` is like being handed an `i`. Both verify with empty bodies, with a trigger on a function, `dummy`, that appears nowhere:
  ```rust
  proof fn prove_forall()
      ensures
          forall|i: int, j: int|
              #![trigger dummy(i), dummy(j)]
              is_distinct(i, j) ==> is_distinct(j, i),
  {
  }

  proof fn use_exists(x: int)
      requires
          exists|i: int| #![trigger dummy(i)] x == i + 1 && is_distinct(i, 5),
  {
      assert(x != 6);
  }
  ```
- When the solver picks `i`, it needs a trigger. When it's handed an arbitrary `i`, it doesn't.

| | proving | using |
|---|---|---|
| `forall` | usually just works | trigger |
| `exists` | trigger | usually just works |

*Voiceover (recorded, F22, 41.8 s; cues s1 5.2 · s2 11.4 · s3 17.8 · s4 20.4 · s5 32.6):*
> Four cases: proving or using, a forall or an exists. {s1} Using a forall: the solver picks instances, and the trigger decides which. {s2} Proving an exists is the mirror image: the solver picks a witness, and again the trigger decides. {s3} The other two usually just work. {s4} Proving a forall is like proving it for a parameter i you know nothing about. Both of these verify with empty bodies. The trigger is on a function that appears nowhere, and it doesn't matter. {s5} Using a known exists is like being handed an i. When the solver picks i, it needs a trigger. When it's handed an arbitrary i, it doesn't.

*Animation, slide S8-1 · Proving and using*
- An empty 2×2 table, rows `forall` and `exists`, columns *proving* and *using*.
- s1 (5.2 s): on "picks" (8.1 s) the *using forall* cell fills, *trigger*, with a gold border. s2 (11.4 s): on "mirror" (13.0 s) the *proving exists* cell fills the same way, completing a gold diagonal. s3 (17.8 s): on "usually" (18.6 s) the other two cells fill, plain, *usually just works*.
- **The device: the binder hoisted into the parameter list.** s4 (20.4 s): `prove_forall` beside the table. On "parameter" (22.7 s) the binder `forall|i: int, j: int|` lifts out of the `ensures` and slides up into the empty parentheses of the signature, which now reads `hoisted_forall(i: int, j: int)`, the body unchanged; on "empty" (26.9 s) both versions show ✓. On "nowhere" (30.2 s) `dummy(i), dummy(j)` dims, *trigger irrelevant here*.
- s5 (32.6 s): `use_exists` takes its place; on "handed" (34.7 s) its `exists|i: int|` binder slides up the same way: `hoisted_exists(x: int, i: int)`. On "picks" (36.7 s) the table's gold diagonal pulses; on "handed" (39.4 s) the plain diagonal does.

**S8.2: When "just works" doesn't**
- `f(i)` says `i * i` is even, and `test_even_f` promises `f(i)` for every even `i`. With an empty body: `error: postcondition not satisfied`, `failed this postcondition` under the `forall`. The solver can't see on its own that the square of an even number is even.
- There's a lemma that proves it for one `i`. Calling `lemma_even_f(i);` in the body gets a plain Rust error: `error[E0425]: cannot find value `i` in this scope`. There is no `i` out here; it exists only inside the `forall`.
  ```rust
  spec fn f(i: int) -> bool {
      is_even(i * i)
  }

  proof fn lemma_even_f(i: int)
      requires
          is_even(i),
      ensures
          f(i),
  { … }

  proof fn test_even_f()
      ensures
          forall|i: int| is_even(i) ==> f(i),
  {
      lemma_even_f(i); // error: cannot find value `i` in this scope
  }
  ```

*Voiceover (recorded, F23, 34.7 s; cues s1 3.0 · s2 19.2 · s3 30.6):*
> Usually just works; not always. {s1} f of i says i times i is even, and this function promises f of i for every even i. With an empty body: postcondition not satisfied. The solver can't see on its own that the square of an even number is even. {s2} There's a lemma that proves it for one i. We just need an i to hand it. Call lemma even f of i, and Verus stops: cannot find value i in this scope. {s3} There is no i out here. It only exists inside the forall.

*Animation, slide S8-2 · When "just works" doesn't*
- s1 (3.0 s): `f` types in, then `test_even_f` with an empty body. On "postcondition" (11.9 s) the red caret and `failed this postcondition` under the `forall`. On "square" (16.5 s) a small caption marked *for example*: `4 × 4 = 16`, `6 × 6 = 36`, both even.
- **The device: a glass dome over the quantifier.** s2 (19.2 s): the lemma card slides in beside the code, body `{ … }`. On "hand" (23.0 s) a clear dome settles over the `forall` in the `ensures`, the `i` visible inside it. On "Call" (24.0 s) `lemma_even_f(i);` types into the body; its `i` reaches up toward the dome and bumps against the glass. On "cannot" (28.0 s) the error types in with `not found in this scope` under the `i`.
- s3 (30.6 s): on "here" (31.7 s) the call's `(i)` shows an empty dashed slot; on "inside" (33.3 s) the `i` under the dome glows teal.

**S8.3: Step inside, or take it out**
- `assert forall|i: int| is_even(i) implies f(i) by { … }`: the block is a door into the `forall`. Inside, `i` is a local and `is_even(i)` is assumed; the block must prove `f(i)`, and the lemma call does. When it closes, the whole `forall` is a fact, and the postcondition verifies (`4 verified, 0 errors`).
  ```rust
  proof fn test_even_f()
      ensures
          forall|i: int| is_even(i) ==> f(i),
  {
      assert forall|i: int| is_even(i) implies f(i) by {
          lemma_even_f(i);
      }
  }
  ```
- The mirror case: using an `exists` when a lemma needs the witness. The `requires` says some `j` has `g(i, j)`. Passing `j` fails (`cannot find value `j` in this scope`); passing `choose|j: int| g(i, j)` takes the witness out and hands it to the lemma. Verified.
  ```rust
  proof fn test_g_proves_f(i: int)
      requires
          exists|j: int| g(i, j),
      ensures
          f(i),
  {
      lemma_g_proves_f(i, choose|j: int| g(i, j));
  }
  ```
- To prove a `forall`, step inside it. To use an `exists`, take its witness out.

*Voiceover (recorded, F24, 53.4 s; cues s1 2.4 · s2 20.2 · s3 26.8 · s4 43.3):*
> That's what assert forall is for. {s1} Assert forall i, is even of i implies f of i, by, and a block. The block is a door into the forall: inside, i is a local, and is even of i is assumed. The block has to prove f of i, and the lemma call does. {s2} When the door closes, the whole forall comes out as a fact, and the postcondition verifies. {s3} The mirror case: using an exists when a lemma needs the witness. The requires says there's some j with g of i and j. Passing j fails, since j isn't in scope. So pass choose, bar j, g of i and j. {s4} choose takes the witness out and hands it to the lemma. Verified. To prove a forall, step inside it. To use an exists, take its witness out.

*Animation, slide S8-3 · Step inside, or take it out*
- **Callback to S8-2's dome, now with a door.** s1 (2.4 s): the `assert forall … by { lemma_even_f(i); }` types in. On "door" (9.6 s) a door opens in the dome and the camera pushes through it. On "local" (12.8 s) inside, `i` is a teal chip, *local*; on "assumed" (15.2 s) `is_even(i)` sits on a short ledge inside the dome, *assumed*; on "call" (19.0 s) the lemma call drops `f(i)` beside it.
- s2 (20.2 s): on "closes" (20.8 s) the camera pulls back out and the door shuts; on "fact" (23.4 s) the whole `forall|i: int| is_even(i) ==> f(i)` slides out from under the dome as one card onto the facts ledge; on "verifies" (25.1 s) the `ensures` gets ✓ and `4 verified, 0 errors`.
- s3 (26.8 s): `test_g_proves_f` replaces it. On "Passing" (35.6 s) `lemma_g_proves_f(i, j);` types in; on "fails" (36.3 s) `cannot find value j in this scope` under the `j`. On "choose" (39.8 s) the `j` is selected and retyped as `choose|j: int| g(i, j)`.
- s4 (43.3 s): **callback to S7-3's bag**, small: on "takes" (43.8 s) the `exists` in the `requires` gathers into the bag and the hook lifts out a `j` token; on "hands" (45.0 s) the token slides into the lemma's second argument; ✓ on "Verified" (46.6 s). On "inside" (49.4 s) and "out" (52.9 s) two small arrows close the slide: one into the dome, one out of the bag.

---

## S9. Binary search (~4.1 min) *[pp. 117–121]*

**S9.1: Binary search: the contract**
- Binary search over a `Vec<u64>`. The first `requires` says the vector is sorted, with two indices; its trigger is the pair `v[i], v[j]`.
- The second says `k` is in there somewhere: an `exists` whose trigger is `v[i]`. Its witness is wherever `k` lives.
- The function promises to return an index `r` in range with `v[r] == k`.
  ```rust
  fn binary_search(v: &Vec<u64>, k: u64) -> (r: usize)
      requires
          forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],
          exists|i: int| 0 <= i < v.len() && k == v[i],
      ensures
          r < v.len(),
          k == v[r as int],
  ```

*Voiceover (recorded, F25, 40.2 s; cues s1 5.6 · s2 19.0 · s3 28.2):*
> Now all of it at once, on binary search over a vector of u64. {s1} The first requires says the vector is sorted, with two indices: for every i at most j, v of i is at most v of j. Its trigger is the pair v of i, v of j. {s2} The second says k is in there somewhere: there exists an i in range with v of i equal to k. Its trigger is v of i. {s3} Picture the vector as a sorted row. The exists has a witness: wherever k lives. And the function promises to return an index r in range, with v of r equal to k.

*Animation, slide S9-1 · Binary search: the contract*
- The signature with its contract card (`requires` above, `ensures` below), and under it the vector drawn as the cell row in its bar form (recurring element 3): eight bars, heights their values, labelled `v[0] … v[7]`, values *for example*.
- **The device: bars that sort themselves.** s1 (5.6 s): the bars arrive in a jumble; on "sorted" (7.8 s) they slide past each other into ascending order, settled by "two" (8.6 s). On "pair" (16.3 s) a small two-faced stamp, `v[ i ], v[ j ]`, clips onto the first `requires` line like a gold tag.
- s2 (19.0 s): on "somewhere" (20.9 s) a faint gold glint passes under the bars without stopping; on "trigger" (26.2 s) a single-faced stamp, `v[ ? ]`, clips onto the `exists` line.
- s3 (28.2 s): on "row" (29.9 s) the bars hold still and dim slightly. On "lives" (33.5 s) a gold dot settles under one bar, *witness*. On "return" (35.9 s) the `ensures` half of the card lights; on "k" (39.7 s) an arrow labelled `r` points down at the bar with the dot.

**S9.2: Binary search: the loop**
- Two indices, `i1` and `i2`, close in on `k`. The key invariant is an `exists`: some `i` between `i1` and `i2` still has `v[i] == k`. The witness is inside the bracket and never leaves.
- The sortedness `forall` rides along in the invariant, because the body needs it (without it: `invariant not satisfied at end of loop body`).
- Each lap looks at the midpoint `ix` and moves one end past it. When `i1` meets `i2`, the witness is `i1`; the function returns it and the `ensures` verifies (`3 verified, 0 errors`).
  ```rust
      let mut i1: usize = 0;
      let mut i2: usize = v.len() - 1;
      while i1 != i2
          invariant
              i2 < v.len(),
              exists|i: int| i1 <= i <= i2 && k == v[i],
              forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],
          decreases i2 - i1,
      {
          let ix = i1 + (i2 - i1) / 2;
          if v[ix] < k {
              i1 = ix + 1;
          } else {
              i2 = ix;
          }
      }
      i1
  ```

*Voiceover (recorded, F26, 37.0 s; cues s1 5.8 · s2 22.7 · s3 27.9):*
> Here's the loop: two indices, i1 and i2, close in on k. {s1} The key invariant is an exists: some i between i1 and i2 still has v of i equal to k. The witness is inside the bracket, and it never leaves. The sortedness forall rides along in the invariant, because the body needs it. {s2} Each lap looks at the midpoint, ix, and moves one end past it. {s3} When i1 meets i2, the witness has nowhere to hide: it's i1. So the function returns i1, and the ensures verifies.

*Animation, slide S9-2 · Binary search: the loop*
- **The device: a pair of calipers on the bars.** On "close" (4.2 s) two caliper jaws, `i1` and `i2`, rest at the two ends of the sorted bars, joined by a crossbar above.
- s1 (5.8 s): on "exists" (7.7 s) the `exists` invariant lights in the code and the region between the jaws shades; the gold dot from S9-1 is inside it. On "never" (16.7 s) the dot shifts once within the shaded region and stays inside. On "rides" (19.3 s) the two-faced `v[ i ], v[ j ]` tag hops from the contract card onto the calipers' crossbar, a passenger.
- s2 (22.7 s): on "midpoint" (23.8 s) a tick drops at `ix`; on "moves" (26.1 s) the left jaw jumps to just past it.
- s3 (27.9 s): on "meets" (28.7 s) two more laps run quickly, a jaw jumping each time, until the jaws close on one bar by "two" (29.3 s); on "hide" (31.2 s) the dot is clamped between them; on "i" (32.2 s) the closed jaws are labelled `i1`. On "verifies" (36.1 s) the `ensures` gets ✓ and `3 verified, 0 errors`.

**S9.3: Your turn: the missing witness** *(pause 3)*
- `main` builds the vector 0, 10, 20, 30, 40 and searches for 30. The line `assert(v[3] == 30);` has been taken out. The callee's `exists` has the trigger `v[i]`. Does the call verify? *[countdown ring, 4 s]*
  ```rust
  fn main() {
      let mut v: Vec<u64> = Vec::new();
      v.push(0);
      v.push(10);
      v.push(20);
      v.push(30);
      v.push(40);
      // assert(v[3] == 30);   (taken out)
      let r = binary_search(&v, 30);
      assert(r == 3);
  }
  ```
- Reveal: no. `error: precondition not satisfied` at the call, with `failed precondition` under `exists|i: int| 0 <= i < v.len() && k == v[i]`; `2 verified, 1 errors`. Nothing in `main` is shaped like `v[…]`; `v.push(30)` isn't. No candidate.
- Put the line back: `v[3]` is the candidate, and it verifies (`3 verified, 0 errors`). The line does nothing when the program runs; for the proof, it's the witness.

*Voiceover (recorded, F27, 46.4 s; cues s1 16.1 · s2 22.8 · s3 35.1; gap 4.0 s at 18.8):*
> Your turn. This main builds the vector zero, ten, twenty, thirty, forty, and searches for 30. The line asserting v of 3 equals 30 has been taken out. The callee's exists has the trigger v of i. {s1} Without the assert, does the call verify? <gap 4> {s2} It doesn't: precondition not satisfied, and the failed precondition is the exists. Nothing in main is shaped like v of something; pushing 30 isn't. No candidate. {s3} Put the line back. v of 3 lights up, 3 is a candidate, and the call verifies. The line does nothing when the program runs. For the proof, it's the witness.

*Animation, slide S9-3 · Your turn: the missing witness*
- `main` types in. A bar is pushed onto an empty row with each number: on "zero" (3.0 s), "ten" (3.8 s), "twenty" (4.4 s), "thirty" (4.9 s) and "forty" (5.6 s). On "searches" (6.5 s) the call line. On "taken" (11.4 s) the `assert` line fades to a dashed empty slot. On "callee's" (12.8 s) a small copy of `binary_search`'s contract card appears at the left, its `exists` line wearing the `v[ ? ]` stamp.
- s1 (16.1 s): the question under the code, *Without the assert, does the call verify?* The countdown ring empties from 18.8 s to 22.8 s; nothing else moves.
- s2 (22.8 s): on "precondition" (24.0 s) the red underline at the call and `failed precondition` under the `exists` in the small card. On "Nothing" (29.2 s) every line of `main` shows a dim gutter dot, none gold; on "pushing" (32.2 s) `v.push(30)` brightens to white for a moment, then dims: *a call, not v[·]*. On "candidate" (34.1 s) an empty candidate slot under the stamp.
- s3 (35.1 s): on "back" (35.6 s) the line returns into its slot; on "v" (36.6 s) its `v[3]` lights gold; on "candidate" (39.4 s) a token 3 drops into the slot; on "verifies" (40.4 s) ✓, `3 verified, 0 errors`.
- **`duotone`, the video's only one.** On "nothing" (42.3 s) the code panel drops into the running program's two tones, dark slate and pale blue: the exec lines stay readable, and the `assert` line falls below the threshold into the dark ground and vanishes (about 2 s). On "proof" (44.5 s) full colour returns, and the line is back with its gold `v[3]`: *for the proof: the witness*.

**S9.4: One lap, in gold**
- The case `v[ix] < k`, so `i1` moves to `ix + 1`.
- What the solver knows: `v[ix] < k`; from the old invariant, a witness `i_witness` between `i1` and `i2` with `k == v[i_witness]`; and sortedness. Two terms are in view, in gold: `v[ix]` and `v[i_witness]`.
- The new invariant, `exists|i: int| ix + 1 <= i <= i2 && k == v[i]`, has trigger `v[i]`, so those two terms are its candidates. `ix` is a dead end (`ix + 1 <= ix` is false). `i_witness` works if it's past `ix`.
- The sortedness `forall` matches the same two terms in all four combinations. One instance matters: `0 <= i_witness <= ix < v.len() ==> v[i_witness] <= v[ix]`, so if `i_witness <= ix`, then `k <= v[ix]`; but `v[ix] < k`. That clashes, so `i_witness` is past `ix`, still inside the new range, and the invariant holds. All automatic: the job was choosing statements whose triggers meet the terms the code already has.

*Voiceover (recorded, F28, 83.8 s; cues s1 11.5 · s2 33.0 · s3 48.6 · s4 69.8):*
> Here's one lap, and it's the heart of the whole idea. Take the case v of ix less than k, so i1 moves to ix plus 1. {s1} What does the solver know? v of ix is less than k. The old invariant gives a witness, i witness, between i1 and i2, with v of i witness equal to k. And the vector is sorted. Two terms are in view, in gold: v of ix and v of i witness. {s2} The new invariant is an exists with trigger v of i, so those two terms are its candidates. ix is a dead end: it isn't at least ix plus 1. i witness works, if it's past ix. {s3} For that, the sortedness forall lands on the same two terms, in all four combinations. One instance matters: if i witness is at most ix, then k is at most v of ix. But v of ix is less than k. That clashes, so i witness is past ix. {s4} The witness is still inside the new range, and the invariant holds. Two terms, two stamps, and the solver does every step itself. Your job was choosing statements whose triggers meet the terms the code already has.

*Animation, slide S9-4 · One lap, in gold*
- The sorted bars with the calipers (`i1`, `i2`) and the tick at `ix`. **The device: a waterline at height `k`.** On "case" (4.2 s) a gold horizontal line is drawn across the bars at the height of `k`; on "less" (6.4 s) the bar at `ix` is plainly below it. On "moves" (8.8 s) the left jaw jumps to `ix + 1`.
- s1 (11.5 s): three facts slide onto the facts ledge: `v[ix] < k` on "less" (15.1 s); `i1 <= i_witness <= i2 && k == v[i_witness]` on "invariant" (17.0 s), with the gold dot under its bar, whose top touches the waterline; and the sortedness `forall` on "sorted" (25.7 s). On "gold" (28.4 s) the terms `v[ix]` and `v[i_witness]` inside those cards turn gold; on "witness" (31.9 s) they lift out as two gold chips.
- s2 (33.0 s): the new invariant's `exists` and its `v[ ? ]` stamp. On "candidates" (38.2 s) both chips slide under the stamp. On "dead" (40.8 s) the `ix` chip's test `ix + 1 <= ix` reads false and the chip greys out. On "works" (45.5 s) the `i_witness` chip waits under the label *if i_witness > ix*.
- s3 (48.6 s): **callback to S5-1's 2×2 cards:** on "four" (53.0 s) the two-faced stamp prints four small cards from the two chips; on "One" (54.6 s) the card `i_witness <= ix ==> v[i_witness] <= v[ix]` lifts and the rest dim. Then the waterline carries the argument: on "if" (56.3 s) a ghost copy of the gold dot slides to the left of `ix`; on "then" (59.3 s) its bar, which must be no taller than the bar at `ix`, shrinks to that height, below the waterline; on "But" (62.5 s) the waterline brightens; on "clashes" (65.7 s) a small red spark where the ghost bar's top fails to meet the line, and the ghost dissolves. On "past" (67.8 s) the real dot shows clearly right of `ix`.
- s4 (69.8 s): on "inside" (70.8 s) the dot sits between the new jaws; on "holds" (73.4 s) the invariant gets ✓. On "stamps" (75.4 s) the two stamps stand side by side. On "choosing" (79.7 s) gold lines connect each stamp to the term in the code it met: `v[ix]` in the `if`, `v[i]` in the invariant; they hold to the end.

**S9.5: Push, or fix**
- With sortedness written the tempting way (`v[i] <= v[i + 1]`, in the `requires` and the invariant), the loop hits a matching loop:
  ```
  error: while loop: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details
  ```
  caret under `while i1 != i2`; `2 verified, 1 errors`.
- Even without the loop it can't do the job: `v[i_witness]` and `v[ix]` may be far apart, and relating them means walking the chain link by link, by induction. The search jumps; this definition only steps.
- If your car breaks down, it's usually better to fix the car than to push it: when the automation fails, check the definitions before pushing the proof by hand.

*Voiceover (recorded, F29, 39.1 s; cues s1 5.8 · s2 13.6 · s3 29.8):*
> What if sortedness were written the tempting way, each element at most the next? {s1} Swap it into the requires and the invariant, and the loop hits a matching loop: while loop, resource limit exceeded. {s2} Even without the loop, it can't do the job. v of i witness and v of ix may be far apart, and relating them means walking the chain link by link, by induction. The search jumps; this definition only steps. {s3} If your car breaks down, it's usually better to fix the car than to push it. When the automation fails, check the definitions before you push the proof by hand.

*Animation, slide S9-5 · Push, or fix*
- On "tempting" (1.9 s) the two sortedness lines are highlighted.
- s1 (5.8 s): on "Swap" (5.8 s) both are replaced by `forall|i: int| 0 <= i < v.len() - 1 ==> #[trigger] v[i] <= v[i + 1]`. **Callback to S6-2's dominoes**, in miniature: on "matching" (9.4 s) a short line of tiny dominoes topples along the bottom of the screen; on "while" (10.6 s) the error, caret under `while i1 != i2`, the Z3 machine's amber "?" turning red.
- **The device: a chain of links.** s2 (13.6 s): on "far" (20.2 s) two gold dots mark `ix` and `i_witness` on the bars, five bars apart. On "chain" (23.1 s) a chain is laid between them, one link per neighbouring pair; on "link" (23.5 s) a small marker starts moving link by link; on "induction" (24.8 s) a caption, *one link at a time: induction*. **Callback to S6-1's jump versus hops:** on "jumps" (26.7 s) a caliper jaw leaps the whole gap in one arc; on "steps" (29.0 s) the marker on the chain is still only two links along.
- s3 (29.8 s): on "car" (30.2 s) a small car icon (illustration) stops beside the code with a puff; on "fix" (32.5 s) a wrench turns once on the `v[i] <= v[i + 1]` line and it swaps back to the two-index form; on "push" (33.4 s) faint push arrows behind the car fade, struck through. On "definitions" (36.9 s) the two-index lines in the `requires` and the invariant light.

---

## S10. broadcast (~1.4 min) *[pp. 122–123]*

**S10.1: A lemma you have to call**
- An ordinary lemma: if `s` contains `x`, then `s` with `v` pushed on the end still contains `x`.
- The example calls it; its `ensures` becomes a fact about this `s`, this `v` and this `x`, and `assert(t.contains(x))` verifies (`3 verified, 0 errors`). Delete the call and the assert fails (`assertion failed`).
- A lemma's fact is there only where you call it.
  ```rust
  proof fn seq_contains_orig_elems_after_push<A>(s: Seq<A>, v: A, x: A)
      requires
          s.contains(x),
      ensures
          s.push(v).contains(x),
  { … }

  proof fn example<A>(s: Seq<A>, v: A, x: A)
      requires
          s.contains(x),
  {
      let t = s.push(v);
      seq_contains_orig_elems_after_push(s, v, x);
      assert(t.contains(x));
  }
  ```

*Voiceover (recorded, F30, 32.2 s; cues s1 11.7 · s2 23.1):*
> One last tool, built from everything so far. Here's an ordinary lemma: if s contains x, then s with v pushed on the end still contains x. {s1} The example function calls it. Its ensures drops onto the shelf as a fact about this s, this v and this x, and the assert that t contains x verifies. {s2} Delete the call, and the assert fails. A lemma's fact is there only where you call it. Sometimes you'd rather it were simply always there.

*Animation, slide S10-1 · A lemma you have to call*
- The lemma types in, beside a short cell row with `x` in one cell. On "pushed" (8.9 s) a new cell `v` slides onto the end of the row; on "still" (9.9 s) `x`'s cell stays lit.
- **The device: a fact on a tether.** s1 (11.7 s): `example` types in. On "calls" (12.8 s) the call line brightens; on "drops" (15.0 s) the fact card `s.push(v).contains(x)` drops onto the facts ledge, hanging from the call line by a thin teal thread. On "this" (17.0 s, 17.8 s, 18.6 s) the card's `s`, `v` and `x` underline in turn. On "verifies" (21.8 s) the assert gets ✓.
- s2 (23.1 s): on "Delete" (23.1 s) the call line is struck out; the thread snaps and the card falls off the ledge out of frame. On "fails" (24.8 s) red under `t.contains(x)`. On "always" (31.1 s) a dashed outline of the card fades in on the ledge: *always there?*

**S10.2: broadcast: a lemma that's always on**
- Add `broadcast` and the lemma becomes a `forall`: for every `s`, `v` and `x`, `s.contains(x) ==> s.push(v).contains(x)`. A `forall` needs a trigger, and Verus asks for one:
  ```
  warning: broadcast functions should have explicit `#[trigger]` or `#![trigger ...]`
  ```
- Mark `s.push(v).contains(x)` as the trigger. `broadcast use` switches it on, for one proof or a whole module; in the example, `t.contains(x)` (with `t = s.push(v)`) has the trigger's shape, and the fact arrives with no call.
  ```rust
  broadcast proof fn seq_contains_orig_elems_after_push<A>(s: Seq<A>, v: A, x: A)
      requires
          s.contains(x),
      ensures
          #[trigger] s.push(v).contains(x),
  { … }

  proof fn example<A>(s: Seq<A>, v: A, x: A)
      requires
          s.contains(x),
  {
      broadcast use seq_contains_orig_elems_after_push;
      let t = s.push(v);
      assert(t.contains(x));
  }
  ```
- `vstd` ships these in groups: `broadcast use vstd::seq_lib::group_seq_properties;` proves the same example (`2 verified, 0 errors`). Use them with care: each ambient fact matches every term of its shape, and costs the solver a little.

*Voiceover (recorded, F31, 52.3 s; cues s1 13.2 · s2 17.0 · s3 24.6 · s4 38.6):*
> That's what broadcast is for. Add the word broadcast, and the lemma becomes a forall: for every s, v and x, if s contains x, then s push v contains x. {s1} A forall needs a trigger, and Verus asks for one. {s2} Mark s push v contains x as the trigger. Now the lemma is a stamp, waiting for terms of that shape. {s3} broadcast use switches it on, for one proof or a whole module. In the example, t contains x, with t equal to s push v, has the trigger's shape, and the stamp fires by itself, with no call. {s4} vstd ships these in groups; one broadcast use of its sequence group proves the same example. Use them with care: each ambient fact matches every term of its shape, and costs the solver a little.

*Animation, slide S10-2 · broadcast: a lemma that's always on*
- On "broadcast" (3.0 s) the word `broadcast` types into the lemma's signature; on "forall" (5.2 s) the lemma's card rewrites itself into `forall|s: Seq<A>, v: A, x: A| s.contains(x) ==> s.push(v).contains(x)`.
- s1 (13.2 s): on "asks" (15.7 s) the grey warning types in under the signature. s2 (17.0 s): on "Mark" (17.0 s) `#[trigger]` lands on `s.push(v).contains(x)` and the warning clears; on "stamp" (21.8 s) the card folds into a gold stamp with face `?.push(?).contains(?)`, hovering above the module, *waiting* (22.6 s).
- **`wave`, the video's only one.** s3 (24.6 s): `broadcast use seq_contains_orig_elems_after_push;` types into `example`. On "switches" (25.6 s) a wave ripples outward from that line through the function's code; on "module" (28.1 s) it widens across the whole module panel, about 4 s in all. On "t" (30.4 s) `t.contains(x)` lights gold, with a dotted note `t = s.push(v)` on "shape" (34.6 s); on "fires" (35.9 s) the stamp comes down by itself and prints the instance onto the ledge; on "call" (37.6 s) ✓, with no call line anywhere.
- s4 (38.6 s): on "groups" (40.8 s) a card labelled `vstd::seq_lib::group_seq_properties` with several faint, unnamed rows; on "proves" (43.8 s) `broadcast use vstd::seq_lib::group_seq_properties;` replaces the single `broadcast use`, ✓ and `2 verified, 0 errors`. On "every" (49.0 s) small gold ticks appear on every `….push(…).contains(…)` term in a longer panel; on "costs" (50.7 s) the Z3 machine's budget bar, in the corner, takes a small notch.

---

## S11. Outro (~0.8 min)

**S11.1: What the solver sees**
- A `forall` is used only where a trigger matches: instances for terms in your proof with the trigger's shape, and no others.
- Choose triggers on purpose: every variable covered, no `==` or `<`. Several parts in one trigger: all must match. Several triggers: any may.
- Watch for matching loops: quantify over `i` and `j`, not `i` and `i + 1`.
- An `exists` needs a witness: mention one to prove it, `choose` one to use it. To prove a `forall` with a lemma, step inside it with `assert forall`.

*Voiceover (recorded, F32, 47.6 s; cues s1 3.0 · s2 11.2 · s3 23.2 · s4 29.5 · s5 39.8 · s6 45.2):*
> So, what does the solver see? {s1} A forall is used only where a trigger matches: instances for terms in your proof with the trigger's shape, and no others. {s2} Choose triggers on purpose: every variable covered, no equals or less-than. Several parts in one trigger: all must match. Several triggers: any may. {s3} Watch for matching loops: quantify over i and j, not i and i plus 1. {s4} An exists needs a witness: mention one to prove it, choose one to use it. And to prove a forall with a lemma, step inside it with assert forall. {s5} When the solver does run out of budget, there are tools for seeing what it was doing all that time. {s6} Write the terms, and the solver sees them.

*Animation, slide S11-1 · What the solver sees*
- Behind the text, dimmed: the sorted bars of S9-4 with the two gold terms `v[ix]` and `v[i_witness]`.
- Four lines build, each with a small gold chip at its left: on s1 (3.0 s) line 1, its chip `is_even(s[ ? ])`; on s2 (11.2 s) line 2, chip `s[ i ], s[ j ]`; on s3 (23.2 s) line 3, chip `s[i + 1]` struck through; on s4 (29.5 s) line 4, chip `v[3]`, and on "step" (37.1 s) a short tail, `assert forall … by`.
- s5 (39.8 s): on "budget" (41.4 s) the Z3 machine fades in small at the side with its amber "?"; it stays still. Nothing on screen names a tool.
- **The device: only the gold remains (an echo of S0-2's focus).** s6 (45.2 s): on "terms" (45.7 s) everything that is not gold, the text, the bars, the machine, fades to the ground, and only the gold terms are left floating where they were; on "sees" (46.8 s) the title *What the Solver Sees* settles under them. No series line.

---

## Appendix A: Facts and corrections

All checks were run with Verus 0.2026.12.05.6b7d896 in the old outline's check folder (55 small files with their `.out`); the file names below are from there.
1. **Message conventions.** This Verus prints no `note: verifying root module` and ends a failure with `error: aborting due to 1 previous error` after the results line. On screen: only the error line, caret line(s), any `failed …` label line and the results line.
2. **Cold open.** `02_use_forall.rs` (`assert(is_even(s[3]))`): `2 verified, 0 errors`. `03_use_forall_fail.rs` (`assert(s[3] % 2 == 0)`): `error: assertion failed`, caret under `s[3] % 2 == 0`; `1 verified, 1 errors`.
3. **Source slip, five requires lines.** `test_seq_5_is_evens` lists `is_even(s[3])` twice and never `is_even(s[2])`; it verifies anyway. On screen, `s[0] … s[4]` once each (S2.1).
4. **Fuel.** With default fuel, `assert(is_even(s[3]))` about `all_evens` fails; with fuel 2 it verifies, but `assert(is_even(s[0]))` still fails: two unfoldings from the end reach `s[4]` and `s[3]`; `s[0]` needs 5. The `all_evens` body on screen is the checked one (`01_seq5.rs`, `4 verified, 0 errors`).
5. **The auto-trigger note** (`06_succeeds3_auto.rs`, `2 verified, 0 errors`) continues past the two lines shown with four ways to silence it; on screen it is cut to "…" (S3.4). `#![auto]` (`07_succeeds4_hashauto.rs`) verifies with no note. Pause 1's answer (`04_succeeds1.rs`): `2 verified, 0 errors`. `is_even(#[trigger] s[i])` (`05_succeeds2.rs`) verifies.
6. **Trigger rules (source out of date).** The source prints "a function call, a field access, or a bitwise operator"; this Verus prints `trigger must be a function call, a field access, or arithmetic operator` (`08_bad1.rs`, stops before the solver, no results line). Arithmetic is now allowed in a trigger (`08b_arith_trigger.rs`, `#[trigger] (i + 1)` verifies); comparisons and equality are not (`08c`, `#[trigger] (s[i] == 0)`, same error). The rule on screen: *calls, fields, indexing, arithmetic; no `==`, `!=`, `<`, `<=`, `&&`, `||`*.
7. **`nonnegative`** (`09_bad2.rs`): `assertion failed` under `is_even(s[3])`; with `assert(nonnegative(3));` first (`09b`), verifies. The source's trigger line is `#[trigger] nonnegative(i) && i < s.len() ==> is_even(s[i])`.
8. **Distinct.** `10_distinct.rs` (three spellings): `4 verified, 0 errors`. `11_distinct_fail1.rs`: `error: trigger does not cover variable i`, caret spanning the whole `forall`, no results line. `12_distinct_fail2.rs` (`#![trigger s[i], s[j], is_even(i)]`): `assertion failed` under `s[4] != s[2]`; with `assert(is_even(2));` (`12b`), verifies.
9. **Multiple triggers.** `13_multitriggers.rs` verifies; with only `#![trigger a[i], b[j]]` (`13b`) or the single `#![trigger a[i], b[j], c[j]]` (`13c`): `assertion failed` under `a[2] != c[4]`. With no annotation (`13d`) Verus infers exactly the two triggers; `--triggers` prints `trigger 1 of 2` and `trigger 2 of 2` (`13e`).
10. **Sorted, and the matching loop (source out of date).** `16_sorted_bad.rs`: `error: could not automatically infer triggers for this quantifier; use `#[trigger]` annotations to manually mark trigger terms instead` (the source's version has a capital "Could", the misspelling "quantifer" and no backticks). Forced `#[trigger] s[i]` (`16b`): `2 verified, 0 errors` and **no matching-loop warning**; nothing on screen promises one. `16c` (length ≥ 100, `s[2] <= s[90]`) verifies. `16d` (length ≥ 2000, `s[2] <= s[1500]`): `error: function body check: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details`, caret under the function name; `1 verified, 1 errors`. "88 instances" is the chain from `s[2]` to `s[90]`.
11. **exists.** `30_exists.rs` verifies; `31_exists_fails.rs`: `assertion failed` under the `exists`, `1 verified, 1 errors`. Pause 2 (`31b`, `test_exists_by_odd`): `assertion failed` under the `exists`.
12. **choose (source syntax out of date).** The source's `spec fn f(i: int) -> bool;` now warns that bodiless spec functions need `uninterp` and that this will become a hard error; on screen `uninterp spec fn f(i: int) -> bool;` (`32_choose.rs`, `4 verified, 0 errors`). Without the `requires` (`33_choose_fails.rs`), this Verus prints, before the error, `note: recommendation not met: cannot prove that there exist values that satisfy the condition of the choose expression` (caret under `f(i)` in the `choose`), then `assertion failed` under `f(i_witness)`; the `i_witness < 0 || i_witness >= 0` line verifies. The pair `choose` without `assert(less_than(3, 7))` (`33c`): the same note and `assertion failed` under `x < y`.
13. **Source slip in a comment.** The source's pair example comments `// promote i = 3, i = 7 as a witness` (should be `j = 7`). The comment is not shown; the voiceover's "puts a witness pair in view" is accurate.
14. **Elided bodies made concrete (S8.2–S8.3).** The source leaves `f`, `g` and both lemma bodies as `{ ... }`. Checked versions: `f(i) = is_even(i * i)`, `lemma_even_f` proved with `let k = i / 2; assert(i * i == 2 * (2 * k * k)) by (nonlinear_arith) requires i == 2 * k;`; `g(i, j) = (i == j * j)`, `f(i) = (i >= 0)` for the `choose` case (a separate file), `lemma_g_proves_f` proved with `assert(j * j >= 0) by (nonlinear_arith);`. On screen the lemma bodies are `{ … }`. `34_prove_forall_use_exists.rs` (with `uninterp spec fn dummy`): `5 verified, 0 errors`.
15. **S8 messages.** Empty body (`40_even_f_nocall.rs`): `error: postcondition not satisfied`, `failed this postcondition` under the `forall`; `3 verified, 1 errors`. Lemma call in the body (`41`): `error[E0425]: cannot find value `i` in this scope`, label `not found in this scope`; rustc's "similar name" suggestion is cut. `assert forall … by` (`42`): `4 verified, 0 errors`; with an empty block (`42b`): `assertion failed` under `f(i)`. `j` case: `44_g_scope.rs` `cannot find value `j` in this scope`; `45_g_choose.rs` `4 verified, 0 errors`.
16. **Binary search.** `20_binary_search.rs` (function and `main` as printed): `3 verified, 0 errors`, no trigger notes; `--triggers` confirms `v[i], v[j]` for both sortedness quantifiers and `v[i]` for both `exists`. Pause 3 (`21_bs_main_notrigger.rs`): `error: precondition not satisfied`, `failed precondition` under the `exists`, the call underlined; `2 verified, 1 errors` (the later `assert(r == 3)` is not reported). Adjacent sortedness (`22_bs_adjacent.rs`): `error: while loop: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details`, caret under `while i1 != i2` only (the source shows the whole loop and older wording); `2 verified, 1 errors`. Sortedness dropped from the invariant (`23`): `invariant not satisfied at end of loop body` under the `exists` invariant (stated, not shown).
17. **broadcast.** The source's lemma body is `...` and its example uses `assume(s.contains(x))`; the checked version gives the lemma a real body (`choose` the index of `x`, then `assert(s.push(v)[i] == x)`) and writes the assumption as `requires s.contains(x)`. `50_push_nocall.rs`: `assertion failed` under `t.contains(x)`; `51_push_call.rs`: `3 verified, 0 errors`. Without `#[trigger]` (`52`): verifies with `warning: broadcast functions should have explicit `#[trigger]` or `#![trigger ...]``, caret under the signature, plus a `= help:` line naming `#[verifier::allow(broadcast_without_trigger)]` (not shown). With the trigger (`53`): verifies with `broadcast use` in `example`, fails without it. Group (`54`): `2 verified, 0 errors`. The source shows `pub broadcast proof fn`; the screen drops `pub` (the check file has it; it does not matter here).
18. **Trigger terms on screen are exact.** The gold marks on screen match what `--triggers` printed for each checked file; no trigger is drawn that Verus did not choose or the code did not mark.
19. **No people.** The voiceover's "Hilbert's choice operator" (S7.3) is not echoed on screen (Appendix D). The source's link to "epsilon calculus" is not shown.
20. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the folding definition note and the bridge (S0-1); the depth field of instance cards (S0-2);
    - the four tiles, the Vec's shadow and the truth table (S1-1);
    - the sixth cell and the fuel gauge (S2-1); the tiled strips, the jam and the tongs (S2-2);
    - the sonar sweep and the empty card slot (S3-1); the execution caret and the jigsaw seam (S3-2); the falling letters and the *for example* term strip with its tallies (S3-3); the reticle, the eyepiece field and the setting notes (S3-4);
    - the shape-sorter and the intake shutter (S4-1); the wrapping box, the dial and the flood (S4-2);
    - the number wheels and the face-down cards (S5-1); the cork strip and the pins (S5-2); the switches and lamps (S5-3);
    - the jump and the hops (S6-1); the dominoes and the loop arrow (S6-2); the 100- and 2000-cell rows and the budget bar (S6-3);
    - the witness box and the drifting even numbers (S7-1); the sheet's edge and the faint 6 (S7-2); the black box, the bag and the hook (S7-3); the number line and the pixelated tag (S7-4);
    - the hoisted binder (S8-1); the squares 4 × 4 and 6 × 6, *for example*, and the dome (S8-2); the door and the inner ledge (S8-3);
    - the bar values, *for example*, the jumbled start and the glint (S9-1); the calipers (S9-2); the duotone "running program" view (S9-3); the waterline and the ghost dot (S9-4); the chain, the car and the wrench (S9-5);
    - the tether (S10-1); the wave, the group card's faint rows and the ticks (S10-2);
    - the floating gold terms (S11-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part3/tools/gen-narr.mjs` (`SPOKEN`) and `part3/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Z3 | "Z-three" | F05 |
| `vstd` | "V-S-T-D" | F31 |
| `u64` | "u-sixty-four" | F25 |
| `==>` | "implies" | F03 |
| `i1`, `i2` | "i one", "i two" | F26, F28 |
| `ix` | "i-x" | F26, F28, F29 |
| `a ==> b` | "A implies B", "if A, then B", "whenever A is false" (capital A so the voice does not read the article) | F03 |
| `a[2]` | "A of 2" | F14 |
| 1500 | "fifteen hundred" | F17 |
| `trigger 1 of 1` | "trigger one of one" | F09 |
| `s[i]` | "s of i" | throughout |
| `%` | "mod" | F01, F06, F07, F08 |
| `<=` | "is at most" | F10, F15, F16, F25 |
| `!=` | "is not", "the not-equals" | F12, F13 |
| `s.len()` | "s dot len" | F03 |
| `#[trigger]` | "the annotation", "mark" | F06, F08, F13 |
| `#![auto]` | "the auto attribute after the bars" | F09 |
| `choose\|i: int\| f(i)` | "choose, bar i, f of i" | F20, F24 |
| `i_witness` | "i witness" | F20, F21, F28 |
| `less_than(3, 7)` | "less than of 3 and 7" | F21 |
| `lemma_even_f(i)` | "lemma even f of i" | F23 |
| `s.push(v).contains(x)` | "s push v contains x" | F31 |
| `rlimit` | "resource limit" | F17, F29 |
| `--triggers` | "the triggers flag" | F14 |
| `Vec` | "Vec" | F03 |

## Appendix C: Build plan

A Remotion project in `products/verified-rust/part3/video/`, on the pipeline of *Sketches Are Cheap*, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/sketches-are-cheap/video/`: the kit and chrome (title, captions, countdown ring, results-line and gutter components), `lib.tsx`, `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`, the Remotion config and `package.json`. Do not copy its scenes or its `motifs.tsx`; write a new `motifs.tsx` for this video's recurring elements: the trigger stamp (one face, two faces, a stamp that prints a card), the facts ledge, the cell row and its bar form with gold dots, the Z3 machine with its budget bar, and the series' code panel with mode gutter bars and the contract card.
2. **Audio.** Copy `part3/deck/audio/F01.mp3 … F32.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 32 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s, e}`). **No TTS is run.** Scene ids are `F01 … F32`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s between the end of one voice and the start of the next (no end holds). Animation steps are keyed by cue name or by word index (written as the word and its time in this outline); a helper `at('prints')` that finds a word's start in a scene's `words` keeps the scene code readable, with the time in this outline as a check.
4. **Pauses.** F07, F19 and F27 each have one 4.0 s gap (at 11.8, 12.0 and 18.8 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `lens-blur` (S0-2), `pattern` (S2-2), `rings` (S3-1), `liquid-contours` (S4-2), `radial-progressive-pixelate` (S7-4), `duotone` (S9-3), `wave` (S10-2). **Parameters are unchecked.** A glance at the `.d.ts` files found `pattern` (`scale`, `gapX`, `gapY`, `offsetU`, `offsetV`, `rowOffset`, crops), `rings` (`colors`, `center`, `thickness`, `gap`, `offset`), `liquid-contours` (`firstColor`, `secondColor`, `spacing`, `scale`, `complexity`, `smoothness`) and `duotone` (`darkColor`, `lightColor`, `threshold`); `lens-blur`, `radial-progressive-pixelate` and `wave` were not read. `rings` and `liquid-contours` are generated patterns: they will probably replace their input rather than distort it, so render each on its own layer and blend or mask it over the scene. `pattern` tiles its whole input, so feed it the single tile only and draw the index ruler as plain DOM over it. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Storyboard stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; then a full review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, no text top-right while the ring is up, gold only on triggers and matching terms); then render to `out/what-the-solver-sees.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 22:34.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *What the Solver Sees*, the old deck's title, kept: the recorded voiceover asks "So, what does the solver see?" and ends "the solver sees them".
- **Recorded lines that break the standalone rules,** left as recorded (the voiceover is fixed):
  - F20 (S7.3): "This is Hilbert's choice operator." It names a person. On screen only *the choice operator*; recommended: keep the line (it is a term's standard name), or, if a re-record is ever made, say "This is the choice operator."
  - F32 (S11.1): "When the solver does run out of budget, there are tools for seeing what it was doing all that time." A tease of material outside the video (profiling), though it names no video. On screen nothing is named or promised: only the still Z3 machine with its "?".
  - F06 (S3.1): "Now the cold open makes sense." It refers to this video's own opening, but "cold open" is a production word. Harmless; left.
  - F03 (S1.1): "Four things this video leans on." A refresher, but stated as plain facts with no reference to another video. Fine as is.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title and end cards said *Verified Rust · video 3 of 9*; both are dropped.
  - The trigger stamp is kept, because the recorded voiceover builds on it ("rubber stamp", "the stamp comes down", "the stamp lands", "a stamp with two faces"). It is a recurring element, not any slide's new device.
  - Verdicts are the results line and gutter ✓/✗, never stamps. The old deck's green and red stamps are gone, to avoid the *VERIFIED* stamp device of an earlier video.
  - The shelf of known facts is drawn as an open ledge, so it does not echo the lidded boxes of *A Frame for Every Call*.
  - The old searchlight sweep (S3-1) becomes a one-time `rings` sonar ping; the old dial (S4-2), dominoes (S6-2), bag (S7-3) and door (S8-3) are kept as the narration names them, each used once; the old "bag taken away, blank tag" becomes the pixelated tag (S7-4); the old "domino in miniature" in S9-5 is a named callback.
  - Several pictures are new: the folding definition note, the tiled strips and tongs, the jigsaw seam, the falling letters, the reticle and eyepiece, the shape-sorter, the number wheels, the pushpins, the series/parallel switches, the camera pull-back, the witness box, the page edge, the dome, the hoisted binder, the self-sorting bars, the calipers, the duotone runtime view, the waterline, the chain, the tether and the broadcast wave.
  - The voiceover's word "shelf" is kept; the screen labels it only by what lies on it.
- **Cross-video uniqueness (dedupe pass).** S3-4's pencil underline and accordion-folded note were changed to a telescope reticle, an eyepiece field and notes setting below a horizon, because another Verus video keeps the accordion. S6-2's dominoes were kept although another video keeps dominoes too, because the recorded voiceover names them ("The cards topple like dominoes", F16; "the dominoes run on and on", F17).
- **Gold and amber.** The series palette gives gold (triggers) and amber (solver gave up) the same hex, #ffbf5e. In this video gold carries the main idea, and amber appears only twice (S6-3, S9-5) with a "?". Recommended: keep the series palette and rely on the "?" glyph; alternative: a deeper amber (#f0a040) for the gave-up state in this video only.
- **The duotone colours.** S9-3's "what the running program sees" uses dark slate and pale blue (the exec colour), so the surviving lines read as exec code. Alternative: plain black and white.
- **The pattern's length.** S2-2's `pattern` runs about 11 s, the longest heavy effect, because the endless strip is that slide's whole idea and the narration stays on it. If it reads as too long in stills, freeze the strip at "directions" (13.0 s) and add the `||` row as plain DOM.
- **Bar values in S9.** The bars' heights are illustrative (*for example*), since the contract has no concrete vector; S9-3's bars are the real 0, 10, 20, 30, 40.

## Appendix E: Coverage

| Frame | Slide | Old outline sub-section (`VR/OUTLINE.md`, Part 3) | Source pages |
|---|---|---|---|
| F01 | S0.1 | 3.1 Cold open | pp. 98–100 |
| F02 | S0.2 | 3.1 Cold open | pp. 98–99 |
| F03 | S1.1 | 3.2 What to carry in | (refresher) |
| F04 | S2.1 | 3.3 forall and exists | p. 96 |
| F05 | S2.2 | 3.3 forall and exists | pp. 96–97 |
| F06 | S3.1 | 3.4 Triggers | pp. 98–99 |
| F07 | S3.2 | 3.4 Triggers (pause beat 1) | p. 99 |
| F08 | S3.3 | 3.4 Triggers | pp. 99–100 |
| F09 | S3.4 | 3.4 Triggers | pp. 100–101 |
| F10 | S4.1 | 3.5 Valid and good triggers | pp. 101–102 |
| F11 | S4.2 | 3.5 Valid and good triggers | pp. 102–103 |
| F12 | S5.1 | 3.6 Two variables, several triggers | pp. 104–105 |
| F13 | S5.2 | 3.6 Two variables, several triggers | pp. 105–106 |
| F14 | S5.3 | 3.6 Two variables, several triggers | pp. 106–107 |
| F15 | S6.1 | 3.7 Matching loops | pp. 107–108 |
| F16 | S6.2 | 3.7 Matching loops | pp. 108–109 |
| F17 | S6.3 | 3.7 Matching loops (checked extensions) | p. 109 |
| F18 | S7.1 | 3.8 exists and choose | pp. 110–111 |
| F19 | S7.2 | 3.8 exists and choose (pause beat 2) | p. 111 |
| F20 | S7.3 | 3.8 exists and choose | pp. 111–112 |
| F21 | S7.4 | 3.8 exists and choose | p. 112 |
| F22 | S8.1 | 3.9 Proving forall, using exists | pp. 113–114 |
| F23 | S8.2 | 3.9 Proving forall, using exists | pp. 114–115 |
| F24 | S8.3 | 3.9 Proving forall, using exists | pp. 115–116 |
| F25 | S9.1 | 3.10 Binary search | p. 117 |
| F26 | S9.2 | 3.10 Binary search | pp. 117–118 |
| F27 | S9.3 | 3.10 Binary search (pause beat 3) | p. 118 |
| F28 | S9.4 | 3.10 Binary search | pp. 118–120 |
| F29 | S9.5 | 3.10 Binary search | pp. 120–121 |
| F30 | S10.1 | 3.11 broadcast | p. 122 |
| F31 | S10.2 | 3.11 broadcast | pp. 122–123 |
| F32 | S11.1 | 3.12 Outro | — |

Not used, as in the old outline: `-V axiom-usage-info` and its output; `--verify-only-module` / `--verify-function`; the `seq_update_different` trigger discussion; `===` and `!==`; the full text derivation of `ix < i_witness` (shown as one animated lap); the `v[ix] >= k` case (symmetric); the long tail of the auto-trigger note.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (trigger stamp, facts ledge, cell row, Z3 machine, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a definition that opens like a folded note, bridging two "same" facts | — |
| S0-2 | depth-of-field field of instances; one racks into focus where a proof points | `lens-blur` |
| S1-1 | four-tile refresher; a `Vec` casting its sequence shadow; truth-table rows lighting | — |
| S2-1 | recursion peeling cells off the end against a fuel gauge; a row stretching under one line | — |
| S2-2 | one tile repeated into an endless `&&` / `||` strip; the strip jams Z3; tongs pick three | `pattern` |
| S3-1 | sonar sweep from the stamp, echo off the matching term | `rings` |
| S3-2 | instance card and definition card clicking together like jigsaw pieces | — |
| S3-3 | letters falling off the stamp's face; fit tallies | — |
| S3-4 | Verus's pick under a telescope reticle that snaps into focus at `#![auto]`; the long note seen through an eyepiece; notes setting below a horizon | — |
| S4-1 | shape-sorter: calls, fields, indexing, arithmetic drop in; comparisons tip off | — |
| S4-2 | test wrapped in a box; picky-to-eager dial; junk flooding round the ledge | `liquid-contours` |
| S5-1 | two combination-lock wheels printing a 2×2 of cards; false ones flip face-down | — |
| S5-2 | three spellings merging into one stamp; pushpins, `j` pinned, `i` drifting | — |
| S5-3 | switches in series (all must close) versus in parallel (any may) | — |
| S6-1 | one arc jumping `s[2]`→`s[4]` versus hops between neighbours | — |
| S6-2 | instance cards as dominoes; a loop arrow closing back to the stamp | — |
| S6-3 | camera pulling back along a 100-, then 2000-cell row; budget bar draining | — |
| S7-1 | a witness box; candidate tokens 4, 5, 6 stepping in | — |
| S7-2 | the edge of the page: the search path stops at it | — |
| S7-3 | a drawstring bag and a hook; two draws landing exactly on each other | — |
| S7-4 | a token from empty air; its tag breaking up into blocks | `radial-progressive-pixelate` |
| S8-1 | quantifier binder hoisted into the parameter list; gold and plain diagonals | — |
| S8-2 | a glass dome over the `forall`'s `i`; the call bumps the glass | — |
| S8-3 | a door into the dome (callback S8-2); camera through and back; bag (callback S7-3) | — |
| S9-1 | bars sorting themselves; stamps clipped to contract lines as tags; witness dot | — |
| S9-2 | calipers closing on the bars; the sortedness tag riding the crossbar | — |
| S9-3 | the running program's two-tone view, where the ghost `assert` vanishes | `duotone` |
| S9-4 | a waterline at height `k`; a ghost dot's bar sinking below it (2×2 cards callback S5-1) | — |
| S9-5 | a chain walked link by link versus a jump (callbacks S6-1, S6-2); car and wrench | — |
| S10-1 | a fact tethered to its call line; the thread snaps when the call is deleted | — |
| S10-2 | `broadcast use` sending a ripple through a proof, then the module | `wave` |
| S11-1 | everything but the gold fades; the gold terms remain (echo of S0-2) | — |
