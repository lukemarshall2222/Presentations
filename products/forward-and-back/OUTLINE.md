# Forward and Back
### How Aeneas turns safe Rust into pure functions: references that mean nothing, a semantics with no memory addresses, calls as bags of borrows, and a forward function for the call with a backward function for the end of the borrow
*An explainer for Son Ho and Jonathan Protzenko, "Aeneas: Rust Verification by Functional Translation", Proc. ACM Program. Lang. 6, ICFP, Article 116 (August 2022), 31 pages (`material/aeneus-paper.pdf`). Tags like *[§2, pp. 5–7]* give the paper's sections and pages, for the builder only. What Aeneas does today rather than in 2022 comes from the current Aeneas material at commit 7d2dc39 (`material/aeneas-documentation.md`: Overview §1, §2, §6; Proof Strategies §2.4) and is marked "since then" on screen. Reviewed, never run: nothing in Aeneas, Charon, F\*, Lean or Cargo was built or executed. Code is the paper's, with the slips the old outline found corrected (Appendix A).*

A rendered video (Remotion, 1920×1080) of 32 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 32 files `F01.mp3` … `F32.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series; there is no series line on screen, and nothing says "part", "last time" or "as we saw". The video explains one paper and may say so, as the recorded voice does ("a 2022 paper", "the paper's central claim", "the paper defines", "the authors"): the paper is the subject, not a pointer to somewhere else. The screen never says "the documentation", "the guide", "the tutorial", "this section", never gives a section, figure or table number, and never names another video; tags like *[§3.3, pp. 12–15]* are production notes only. The current Aeneas material is never named on screen; its facts appear only as "since then" / "today".
- **2022 versus today is always visible.** Everything the paper reports is shown as it was in 2022, and anything that has since changed carries a small slate **2022** chip where it appears: the F\* output (every F\* card is titled *Aeneas output · F\*, as in 2022*), the symbolic semantics' limits (S6.4), the copied branches (S7.2), the line counts (S8.1), the Polonius verdict (S9.3) and Table 1's dashes (S9.4). Only S8.3 and the end of S9.4 show today, under a green **today** / **since then** chip. The full list is Appendix A.3.
- **No people beyond the voice.** The recorded voice names three: Graydon Hoare (F01), and the authors Son Ho and Jonathan Protzenko (F02). The authors' names appear once on screen, on the chip in S0-2 and under the title in S0-3; Graydon Hoare's name is not written (the screen says *Rust, 2006*). The experts the authors asked (F29) and the students (F29) stay unnamed. Tools and projects are not people: F\*, Lean, Charon, Polonius, RustBelt, Electrolysis, Creusot, Prusti, VST, CFML and Low\* are named as the voice names them. Anything drawn is a hanger, a garment, a ticket, a bag, a slip or a diagram, never a figure; no hands either.
- **Forward references are dropped** on screen. The paper's promises (a Coq backend, a soundness proof, merging branches) are not shown as plans; the one the voice states, merging branches "to be solved later" (F24), is captioned *later*, with no date, and S8.3 shows only what has actually changed since.
- **Code and output are real,** exactly as the paper prints them (reviewed, never run), with the old outline's corrections applied: `ref_incr`, never "incr", for the paper's function; the list written `ListCons 1 (ListCons 2 (ListCons 3 ListNil))`; `i32`, never `uint32`, in the `test_choose` walkthrough; Charon and Aeneas sized by §5's 9.5k and 13.5k lines (Appendix A). The paper writes its translations in F\* syntax, and so does the screen, titled *as in 2022*; today's Lean shape appears once, as a type, in S8.3. Anything drawn that is not the paper's code or output is labelled: the C and Rust `incr` of S0-2 (*for example*), the evaluation steps of S1-2 (*sketch*), the `Option` function of S6-1 (*sketch*), the overwrite `x = 5` of S5-1 (*for example*), the shortened lazy-ending program of S5-2 (*for example*), and every dry-cleaning picture where it could be mistaken for data (*illustration*).
- **The voiceover is fixed.** Same 32 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (21.68 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "gone." (22.96 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Two pause beats** (S2.4, F09, and S3.3, F13), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, nothing hints at the answer, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a reference dissolving into the value it guarded, ownership going into a region and coming back changed, a backward function as the forward one reversed, a value travelling with its borrow while the lender keeps a stub, a borrow ended only when the owner asks, a call as a bag of borrows, a bag opened into fresh unknowns that the backward function names. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-3 pins S2-2's timeline; S3-2 recalls S2-5's lift-and-hang; S7-1 runs along S2-2's timeline; S8-3 recalls S8-1's pipeline and S2-5's lift-and-hang; S10-1 recalls S0-3's tickets, S4-2's stub, S6-2's bag and S2-2's timeline).
  - The metaphor world of this video is **a dry cleaner's counter**: a mutable borrow is a garment handed over with a ticket, the owner keeping the stub (`loan ℓ`) while the garment travels with the ticket (`borrow ℓ v`); the environment is the rail of hangers behind the counter; a region abstraction is a garment bag holding the tickets the call took and the stub for what it gave out; ending a borrow is the garment coming back, possibly changed, and only when the owner rings for it; the annotations Aeneas does without are instructions pinned to the ticket, never sewn into the garment. Plain diagram motion (code highlighting, a term evaluating, a table filling, a pipeline) needs no metaphor. Nothing is borrowed from the other worlds of these videos (a translation bureau, a mountain trail) or of earlier ones (control tower, search parties, workshop, recording studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border/notary, kitchen, carpenter, shipping port, print shop). The coat-check of a hotel is avoided too: the counter here cleans and returns, it does not store.
  - Nothing repeats the signature devices of earlier videos: no conveyor (so no motorised garment carousel), no staircase (F01's 21 flights are a floor counter, not steps), no lidded boxes, no plate dispenser, no *VERIFIED* stamp, no rows of status chips, no magnifier for the lens, no frosted glass, no nesting dolls. The tickets here are the loan/borrow pair split from one ticket, a different meaning from the claim tickets for activation records of *A Frame for Every Call*; they are never stacked into frames. None of the earlier Aeneas devices appears: no goal view, no step-by-step peel, no spec lookup table, no tool rack with hooks, no four shores, no spec ladder or canal, no leaflet, no term cards or divider tabs. "Proved / not proved" is the main idea of no slide; the ✓ and ✗ marks are small and secondary.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `zigzag` (S0-1): the lift's firmware crashing, its floor indicator breaking into zigzags; the video's one fault beat;
    - `pixelDissolve` (S1-1): the `&mut` of `ref_incr`'s parameter dissolving away, leaving the plain `i32` the translation takes;
    - `uvTranslate` (S2-2): time itself scrolling along the timeline, forward at the call and backward when the region ends;
    - `mirror` (S2-3): `choose_fwd`'s data flow reflected into `choose_back`'s, "the direction of the assignments" reversed;
    - `cylinder` (S4-2): the ticket roll turning to give a fresh loan name, ℓ;
    - `shadowsHighlights` (S6-3): the fresh unknowns σx and σy handed back in shadow, because from outside nobody can tell which one changed.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½. Inside code, symbols stay exactly as the paper prints them (`<--`, `&`, `'a`, `'α`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:39.8 of recorded speech (1179.8 s over 32 frames, including the two 4 s pauses), about **20:01** with ~0.65 s per scene for tails and gaps. 11 sections, 32 slides. |
| **Assumed audience** | A Rust programmer who knows `&`, `&mut` and the borrow checker, and has heard of formal verification, but has not read about Aeneas. No semantics background: every rule is a picture of hangers changing, never an inference rule. |
| **Thesis** | In safe Rust, references don't change what a program means: they make it faster and control its memory layout, but because a mutable borrow is unique, a program that uses them is a pure function in disguise. Aeneas makes that precise with a semantics that tracks ownership with values and loans instead of addresses, and a symbolic version of it that treats every call as a bag of borrows. The call becomes a *forward* function and the end of its region a *backward* function. What is left is a pure, executable program that can be proved about with no memory model at all. |
| **One-line answer** | Track who owns what, not where it lives; then a call is a forward function and the end of a borrow is a backward function. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Aeneas; Charon** (a Rust compiler plugin, MIR → LLBC); **MIR**, the compiler's internal form after desugaring; **LLBC**, the Low-Level Borrow Calculus.
- **F\*** (the 2022 backend) and **Lean** (today's main backend). F\*'s `result`, `Return` and `Fail` are today's Lean `Result`, `ok` and `fail`; the screen keeps F\*'s spelling for 2022 code, and shows Lean's `Result` once, in S8.3.
- **Forward function** (`_fwd`, the call) and **backward function** (`_back`, the end of the region); `ret`, the final value of the borrowed result; **lens** (get = forward, put = backward).
- **Region** (`'a`, ρ, α, β), the paper's word for a lifetime seen as a set of borrows and loans.
- **Loan ℓ / borrow ℓ v** (mutable), **shared loan {ℓ, ℓ′} v / shared borrow ℓ**; **⊥** (moved out, unusable); **ghost value**; **reserved borrow** (two-phase).
- **Environment**: each variable mapped to a value, no addresses.
- **Symbolic value σ, σ′** (unknown, typed); **region abstraction** `A(ρ)`, said as "a bag"; **magic wand**.
- **Opaque module; termination lemma; monad** (outside world + failure).
- **Extrinsic** ("proofs from the outside") vs intrinsic.
- Not used: `⦃ ⦄` specs and `step`. They belong to today's Lean proofs, which the recorded voice never reaches; the old outline has neither.

### Notation on screen
- **Code in JetBrains Mono, ligatures off,** so `<--`, `->`, `=>` and `&'a` look as typed. Rust exactly as the paper prints it, re-indented; F\* exactly as the paper prints it. At most 10 lines in a panel (`test_choose` with `choose`, S2-1).
- **The semantics' symbols** ℓ, ℓ′, σ, σ′, σx, ρ, α, β, ⊥, ↦ in Figtree, not mono, unless the build's font check shows JetBrains Mono has them (Appendix C). The magic wand `−∗` is drawn in Figtree too.
- **Numbers in captions** as words or digits as the voice has them: *201 lines*, *4 person-days*, *9.5k lines*.
- **Never more than ~3 lines of prose** beside a code panel. Lists build one item at a time.
- **2022 chip:** a small slate outlined chip, `2022`, on anything dated. **today chip:** green, `today` or `since then`.

### Visual language
- **The Aeneas palette** shared with the other Aeneas Remotion videos: `products/step-until-stuck/video/src/palette.ts` (`P`) over that kit's `kit.tsx` colours (`C`). Ground #0a0f1f; cards #151c36; text #f1f4ff; dim #9eabd0; Figtree for words.
- **Roles have colours, everywhere,** with a thin bar in each code line's gutter:
  - **Rust code** orange #ff8a4c (the `'a` lifetimes in it too);
  - **F\* code, as in 2022** (and Lean in S8.3): text #f1f4ff, keywords (`let`, `rec`, `match`, `with`, `if`, `then`, `else`) violet #b08cff, types (`i32`, `u32`, `t`, `list_t`, `result`) slate #b3bdd8, numerals amber #ff9d4d;
  - **`Return`** green #5fe08a; **`Fail`**, panics and refused moves red #ff6b7a with ✗;
  - **the gold of specs** #ffcf5c for the insert lemma's clauses (S9.1) and for the one obligation that matters (S0-2); tactics teal #3fd6c6 and attributes green are not used (no tactics or attributes appear);
  - **code panels** #0d1328;
  - **LLBC** sky #66d9ff, a role of its own (S4.1, S8.1): its `move`, `copy`, `&mut` and the `.llbc` file;
  - **forward** blue #5b9dff: the call, `_fwd`, a borrow ticket, the forward arrow;
  - **backward** magenta #f06bd8, a role of its own: `_back`, `ret` coming back, a loan stub (what the backward direction redeems), the backward arrow;
  - **symbolic values** σ in slate italic #b3bdd8, drawn as dashed silhouettes;
  - **counter paper** cream #efe3c8: tickets, stubs, slips and the garment bag are cream, and the ink on them carries the role colour (blue on a borrow ticket, magenta on a stub).
- **The counter is drawn flat:** a dark counter-top edge, a pale rail, hangers as simple hooks with a neck tag for the variable's name, garments as rounded trapezoids with the value printed on them. No people, no hands; things move by themselves.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust card and the F\* card,** one shared look: a #0d1328 panel, a gutter bar in the role colour (orange for Rust, violet for F\*), a small title. Every F\* card is titled *Aeneas output · F\*, as in 2022* with the 2022 chip; S8.3's Lean type sits in the same panel titled *today · Lean*.
2. **The rail:** the environment, as a garment rail behind the counter. Each variable is a hanger with its name on the neck tag; what it maps to hangs below it: a value (amber numeral on a garment), a stub `loan ℓ` (magenta on cream), a ticket `borrow ℓ v` (blue on cream, clipped to the value), a shared-loan tag `loans {ℓ, ℓ′}`, `⊥` (an empty hanger, grey), σ (a dashed silhouette). There are no addresses anywhere. Shown empty as the road map's line in S0-3; the environment from S4-1 to S6-3; called back in S10-1.
3. **The garment bag:** a region abstraction `A(ρ)`, a cream bag on its own hanger on the rail, holding the borrow tickets the call consumed and the stub for what it produced. Introduced S6-2; opened S6-3; two bags in S6-4; on S7-1's track; called back in S10-1.
4. **The timeline:** a horizontal strip with two marks, *call* (blue) and *region ends* (magenta), a forward arrow above it and a backward arrow below. Introduced S2-2; pinned in S2-3; the symbolic track of S7-1; called back in S10-1.
5. **The countdown ring:** a ring in the top-right corner that empties over 4 s, on the two pause beats only.

### Running examples (all from the paper)
- **`ref_incr` and `test_incr`** (S1):
  ```rust
  fn ref_incr(x: &mut i32) {
      *x = *x + 1;
  }

  fn test_incr() {
      let mut y = 0i32;
      ref_incr(&mut y);
      assert!(y == 1);
  }
  ```
  ```
  let ref_incr_fwd (x : i32): result i32 =
    match i32_add x 1 with | Fail -> Fail | Return x0 -> Return x0

  let test_incr : result unit =
    match ref_incr_fwd 0 with
    | Fail -> Fail
    | Return y -> if not (y = 1) then Fail else Return ()

  let _ = assert (test_incr = Return ())
  ```
- **`choose` and `test_choose`** (S2, S6, S7):
  ```rust
  fn choose<'a, T>(b: bool, x: &'a mut T, y: &'a mut T) -> &'a mut T {
      if b { return x; } else { return y; }
  }

  fn test_choose() {
      let mut x = 0i32; let mut y = 0i32;
      let z = choose(true, &mut x, &mut y);
      *z = *z + 1;
      assert!(*z == 1);
      assert!(x == 1); assert!(y == 0);
  }
  ```
  ```
  let choose_fwd (t : Type) (b : bool) (x : t) (y : t) : result t =
    if b then Return x else Return y

  let choose_back (t : Type) (b : bool) (x : t) (y : t) (ret : t) : result (t & t) =
    if b then Return (ret, y) else Return (x, ret)

  let test_choose_fwd : result unit =
    i <-- choose_fwd i32 true 0 0;
    z <-- i32_add i 1;
    massert (z = 1);
    (x0, y0) <-- choose_back i32 true 0 0 z;
    massert (x0 = 1);
    massert (y0 = 0);
    Return ()
  ```
- **`list_nth_mut` and `list_nth_mut_back`** (S3):
  ```rust
  enum List<T> { Cons(T, Box<List<T>>), Nil }

  fn list_nth_mut<'a, T>(l: &'a mut List<T>, i: u32) -> &'a mut T {
      match l {
          Nil => { panic!() }
          Cons(x, tl) => { if i == 0 { x } else { list_nth_mut(tl, i - 1) } }
      }
  }
  ```
  ```
  let rec list_nth_mut_back (t : Type) (l : list_t t) (i : u32) (ret : t) : result (list_t t) =
    match l with
    | ListNil -> Fail
    | ListCons x tl ->
      match i with
      | 0 -> Return (ListCons ret tl)
      | _ -> i0 <-- u32_sub i 1;
             l0 <-- list_nth_mut_back t tl i0 ret;
             Return (ListCons x l0)
  ```
  and the test's list, corrected: `ListCons 1 (ListCons 2 (ListCons 3 ListNil))`, with `massert (i0 = 7)` after `sum_fwd`.
- **The caller's walkthrough** (S6.2–S6.3), from `test_choose`, with `i32` values: `let px = &mut x; let py = &mut y;` · `let pz = choose(true, move px, move py);` · `*pz = *pz + 1;` · `assert!(x == 1);`.
- **`swap`'s type** (S6.4): `swap : ((&'α mut u32, &'β mut u32)) -> (&'β mut u32, &'α mut u32)`.
- **`get_suffix_at_x`** (S9.3):
  ```rust
  fn get_suffix_at_x<'a>(ls: &'a mut List<u32>, x: u32) -> &'a mut List<u32> {
      match ls {
          Nil => { ls }
          Cons(hd, tl) => {
              if *hd == x { ls } else { get_suffix_at_x(tl, x) } } } }
  ```

### Pause beats (4 s countdown ring each)
1. **S2.4, F09: `choose_back i32 true 0 0 1`.** The question card, with a dim reminder of the definition line `if b then Return (ret, y) else Return (x, ret)`. *What does `choose_back` give, with `b` true, `x` and `y` both zero, and `ret` equal to one?* *(`Return (1, 0)`: one and zero. `b` is true, so `ret` goes back to `x`, and `y` keeps its zero; exactly what the Rust test asserts, `x == 1` and `y == 0`.)*
2. **S3.3, F13: `list_nth_mut_back [1; 2; 3] 2 4`.** The question card, with a dim reminder of the test's list `ListCons 1 (ListCons 2 (ListCons 3 ListNil))`. *What does `list_nth_mut_back` give for index two, with `ret` equal to four?* *(`[1; 2; 4]`. The first two levels keep their cells, one and two, and the last level puts four in place of three; one plus two plus four is seven, the assert in the Rust test.)*

---

## S0. Cold open (~2.1 min) *[§1, pp. 1–4]*

**S0.1: Rust, 2006**
- In 2006 the software in Graydon Hoare's building's lift crashed once too often; after walking up 21 flights of stairs he started designing a new language.
- It became Rust, with two goals: a systems language (references, pointers, memory you manage), and safe (the compiler rules out errors like use-after-free).
- Rust delivers that; but memory safety isn't enough for a lot of software. A safe program can still compute the wrong answer, and knowing it's right takes a proof.

*Voiceover (recorded, F01, 38.80 s; cues s1 11.12 · s2 26.32):*
> In two thousand and six, the software in Graydon Hoar's lift crashed once too often. After walking up twenty-one flights of stairs, he started designing a new language. {s1} That language became Rust, and it had two goals. It would be a systems language, with references, pointers, and memory you manage yourself. And it would be safe: the compiler would rule out errors like use after free. {s2} Rust delivers on that. But for a lot of software, memory safety isn't enough. A program can be perfectly safe, and still compute the wrong answer. To know that it's right, you need a proof.

*Animation, slide S0-1 · Rust, 2006*
- On "two" (0.24 s) a small dim chip *2006* sets top-left. On "lift" (3.20 s) a lift's floor indicator sets in on the left (*illustration*), a dark panel reading `1` in amber segments.
- **The device: a floor indicator that breaks, and a floor counter beside it. `zigzag`, the video's only one, and its one fault beat.** On "crashed" (3.60 s) the indicator's digits break into zigzag bands for about 1.2 s; on "often." (4.76 s) the effect is off and the panel reads `ERR` in red. On "twenty-one" (6.64 s) a plain floor counter beside it runs `1 → 21` (amber digits only, no steps drawn), stopping on "stairs," (7.60 s). On "language." (10.20 s) a blank card sets in to the right.
- s1 (11.12 s): on "Rust," (12.40 s) the card's title fills, *Rust*; on "goals." (14.00 s) two empty goal slots open under it. On "systems" (15.76 s) slot 1: *systems: references, pointers, memory you manage* (blue); on "safe:" (21.80 s) slot 2: *safe: the compiler rules out use-after-free* (green); on "free." (25.36 s) a small green ✓ beside slot 2.
- s2 (26.32 s): on "enough." (30.96 s) a second column opens to the right of the card, headed *correct?*, with a grey "?". On "wrong" (35.16 s) under it an output line (*for example*) `answer = 41` beside `expected 42`, the `41` ringed red, while slot 2's ✓ stays green. On "proof." (38.16 s) the grey "?" becomes an empty dashed box, *a proof*.

**S0.2: Most of the proof is about memory**
- Take a function that adds one through a pointer. A verifier for C must first establish that the pointer is valid, overlaps nothing else, and that nothing else in memory changed; only then that the addition doesn't overflow. Most of the proof is about memory.
- In Rust the borrow checker has already ruled those out, because a mutable reference is unique.
- Rust's own difficulty: when a borrow ends, whatever was written through it has to flow back to the owner. Other tools use special devices, like prophecy variables. A 2022 paper by Son Ho and Jonathan Protzenko takes a different route.

*Voiceover (recorded, F02, 48.80 s; cues s1 7.12 · s2 24.96 · s3 31.44):*
> Here's the trouble with proving things about low-level code. Take a function that adds one through a pointer. {s1} A verification tool for C has to establish a pile of facts before it reaches the interesting one: the pointer is valid, it doesn't overlap anything else, and nothing else in memory changed. Only then: the addition doesn't overflow. Most of the proof is about memory. {s2} In Rust, the borrow checker has already ruled those problems out, because a mutable reference is unique. {s3} But Rust brings a difficulty of its own. When a borrow ends, whatever was written through it has to flow back to the owner. Other tools handle that with special devices, like prophecy variables. A 2022 paper by Son Ho and Jonathan Protzenko takes a different route.

*Animation, slide S0-2 · Most of the proof is about memory*
- On "function" (4.44 s) a grey C card sets in on the left (*for example*): `void incr(int *x) { *x = *x + 1; }`.
- **The device: the obligations piling up over the one that matters.** s1 (7.12 s): on "pile" (10.00 s) an empty plinth appears to the right. On "valid," (14.00 s) a grey slab lands on it, *x is a valid pointer*; on "overlap" (15.36 s) a second, *x overlaps nothing else*; on "changed." (17.92 s) a third, *nothing else in memory changed*. On "overflow." (21.44 s) a gold slab lands last, on top, *the addition doesn't overflow*. On "Most" (22.48 s) a bracket spans the three grey slabs, *memory: 3 of 4*.
- s2 (24.96 s): on "Rust," (25.12 s) the C card is replaced by an orange Rust card (*for example*): `fn incr(x: &mut i32) { *x = *x + 1; }`. On "unique." (30.32 s) the three grey slabs slide out sideways one after another, each with a small tag *the borrow checker*; the gold slab settles onto the plinth alone.
- s3 (31.44 s): on "ends," (34.88 s) a short curved arrow runs from `x` in the Rust card back to an owner token `y` beside it, *what was written must flow back*. On "prophecy" (42.08 s) a dim chip under the arrow, *prophecy variables*. On "2022" (43.96 s) a chip sets in, *Son Ho and Jonathan Protzenko · ICFP 2022*; on "route." (48.40 s) a second arrow leaves the chip on its own line, not through the dim chip.

**S0.3: Title: Forward and Back**
- The tool is Aeneas. The claim: in safe Rust, references don't change what a program means. They make it faster and control memory layout, but a program that uses them is a pure function in disguise; Aeneas translates it into that function, and the proofs need no memory model.
- The road: three small examples; a semantics where memory has no addresses; function calls as bags of borrows; what it bought the authors on a real data structure.

*Voiceover (recorded, F03, 40.64 s; cues s1 5.12 · s2 25.04):*
> The tool is called Aeneas, and the paper's central claim is easy to say. {s1} In safe Rust, references don't change what a program means. They make it faster, and they control how memory is laid out, but a program that uses them is really a pure function in disguise. Aeneas translates it into that pure function, and you prove things about that, with no memory model at all. {s2} We'll see the idea on three small examples first. Then the semantics that makes it precise, where memory has no addresses. Then how function calls become bags of borrows. And finally, what it bought the authors on a real data structure.

*Animation, slide S0-3 · Title: Forward and Back*
- On "Aeneas," (1.04 s) the title *Forward and Back* sets in large; on "claim" (2.96 s) the subtitle *Aeneas: Rust verification by functional translation* and a dim line *Son Ho and Jonathan Protzenko · ICFP 2022*.
- **The device: a program wearing tags that come off.** s1 (5.12 s): the title lifts to the top third. On "references" (6.64 s) a card *a safe Rust program* sets in, with `&mut` marks on two of its lines. On "faster," (9.96 s) a cream tag hangs from the card on a string, *faster*; on "memory" (11.76 s) a second tag, *memory layout*. On "disguise." (16.56 s) both tags and the `&mut` marks drop off and fade, and the card's label changes to *a pure function*. On "translates" (18.48 s) a short arrow from the old label to the new; on "memory" (22.96 s) a chip *memory model* sets beside it and is struck through.
- s2 (25.04 s): the card fades and the rail (recurring 2) draws across the lower third, empty; four cream tickets clip onto it as each stop is said: on "three" (26.36 s) *1 · three small examples*; on "semantics" (28.88 s) *2 · a semantics with no addresses*; on "bags" (35.20 s) *3 · calls as bags of borrows*; on "data" (39.60 s) *4 · what it bought, on a real data structure*. The first ticket's edge turns blue; nothing moves after.

---

## S1. The idea, on the smallest example (~1.2 min) *[§2, pp. 4–5]*

**S1.1: References become values**
- `ref_incr` takes a mutable reference to an `i32` and adds one to what it points to; `test_incr` lends `y` to it and asserts that `y` is one.
- Aeneas turns `ref_incr` into a function of a plain value: `ref_incr_fwd (x : i32): result i32`. The mutable reference is gone; nobody else can see `x` while `ref_incr` has it, so tracking the value is enough.
- The addition is checked: `i32_add` returns `Fail` on overflow, as Rust would panic. That's a second property you might prove.
- Code: `ref_incr`/`test_incr` and `ref_incr_fwd`, under Running examples.

*Voiceover (recorded, F04, 39.68 s; cues s1 15.04 · s2 21.68 · s3 29.36):*
> Here's the smallest example. ref incr takes a mutable reference to an i-thirty-two, and adds one to what it points to. test incr makes a variable y, lends it to ref incr, and asserts that y is now one. {s1} Aeneas turns ref incr into a function that takes x as a plain value, and returns x plus one. {s2} The mutable reference is gone. Nobody else can see x while ref incr has it, so tracking the value is enough. {s3} One thing does remain: the addition is checked. If it overflows, the result is Fail, just as Rust would panic. That's a second property you might want to prove.

*Animation, slide S1-1 · References become values*
- On "ref" (2.16 s) the Rust card sets in on the left with `ref_incr` and `test_incr` (9 lines); on "mutable" (3.52 s) `&mut i32` takes an orange underline. On "test" (8.24 s) lines 5–9 brighten; on "lends" (10.80 s) `&mut y` is ringed; on "one." (14.08 s) `assert!(y == 1);` lights.
- s1 (15.04 s): on "turns" (15.60 s) the F\* card sets in on the right with `ref_incr_fwd` (2 lines), titled *Aeneas output · F\*, as in 2022*; on "plain" (18.68 s) `(x : i32)` lights slate; on "plus" (20.56 s) `i32_add x 1` lights.
- **The device: the reference dissolving off the parameter. `pixelDissolve`, the video's only one.** s2 (21.68 s): a copy of the Rust parameter `x: &mut i32` lifts out into the gap between the cards. On "gone." (22.96 s) its `&mut ` dissolves pixel by pixel (22.96–24.40 s), leaving `x: i32`, which closes up and slides right until it sits over F\*'s `(x : i32)`. On "enough." (28.24 s) a caption under it, *unique, so the value is enough*.
- s3 (29.36 s): on "checked." (32.00 s) the F\* line's `match i32_add x 1 with` lights, and its two arms part: `Return x0` (green) lifts slightly up, `Fail` drops slightly down. On "Fail," (34.72 s) `Fail` takes a red ring and a tag *overflow*; on "prove." (39.24 s) a dim chip beside it, *a second property*.

**S1.2: The test, translated, and run**
- The call becomes an ordinary function call: zero goes in, and the result comes back out as the new `y`.
- The borrow and its end leave no trace; the reference was an implementation detail.
- The output is a real program: F\* checks `assert (test_incr = Return ())` by evaluating it, with no solver. An executable translation, not a logical encoding.

*Voiceover (recorded, F05, 29.84 s; cues s1 8.80 · s2 15.84):*
> And here's the test. The call becomes an ordinary function call: zero goes in, and the result comes back out as the new y. {s1} The borrow, and its end, leave no trace at all. The reference really was an implementation detail. {s2} And because the output is a real program, you can run it. The F-star prover checks this test just by evaluating it, with no solver involved. Aeneas produces an executable translation, not a logical encoding.

*Animation, slide S1-2 · The test, translated, and run*
- On "test." (0.64 s) the F\* card's `test_incr` (4 lines) sets in on the right, the Rust `test_incr` dim on the left. On "zero" (4.56 s) the `0` of `ref_incr_fwd 0` lights amber; on "y." (7.84 s) the `y` of `Return y` lights, and a thin arrow runs from the `0` to it.
- **The device: threads between matching lines, one with nothing to tie to.** s1 (8.80 s): fine threads draw from each Rust line to the F\* line it became: `ref_incr(&mut y);` to `match ref_incr_fwd 0 with`, `assert!(y == 1);` to `if not (y = 1) then Fail else Return ()`. On "borrow," (8.96 s) a thread starts from `&mut y` and finds nothing: it frays and fades by "trace" (11.12 s). On "detail." (14.80 s) a caption, *the reference was an implementation detail*.
- s2 (15.84 s): on "run" (18.56 s) the last line, `let _ = assert (test_incr = Return ())`, sets under the card. On "evaluating" (22.08 s) `test_incr` rewrites in place, one step at a time (*evaluation, sketch*): ⇒ `match Return 1 with … ` ⇒ `if not (1 = 1) then Fail else Return ()` ⇒ `Return ()`. On "solver" (23.60 s) a small chip *SMT solver* sets and is struck through. On "executable" (26.32 s) a green ✓ and the caption *an executable translation*; on "logical" (28.76 s) a dim second line, *not a logical encoding*.

---

## S2. Returning a borrow: forward and back (~2.9 min) *[§2, pp. 5–7]*

**S2.1: A function that returns a borrow**
- `choose` takes a flag and two mutable references and returns one of them; both references and the result live in one region, `'a`.
- `test_choose` lends `x` and `y`, gets `z` back, adds one through `z`, then checks that `x` is one and `y` is still zero.
- The obvious translation, `if b then x else y`, loses something: after the update through `z`, what are `x` and `y`? The translation goes one function at a time, and at the call site the caller knows only `choose`'s type.
- Code: under Running examples.

*Voiceover (recorded, F06, 43.12 s; cues s1 22.72 · s2 35.60):*
> Things get interesting when a function returns a borrow. choose takes a flag and two mutable references, and returns one of them. Both references, and the result, live in the same region, tick a. The test lends x and y to choose, gets z back, and adds one through z. Then it checks that x is one, and y is still zero. {s1} The obvious translation is just: if b then x else y. But that loses something. After the update through z, what are x and y now? The pure version has no way to say. {s2} And remember, the translation goes one function at a time. At the call site, all the caller knows about choose is its type.

*Animation, slide S2-1 · A function that returns a borrow*
- On "choose" (3.84 s) the Rust card sets in with `choose` and `test_choose` (10 lines, size 16). On "references," (6.08 s) the two `&'a mut T` parameters lift a little.
- **The device: one thread through every `'a`.** On "region," (11.20 s) the three `'a` of the signature light orange; on "tick" (12.00 s) a single thread loops through them, tying `x`, `y` and the result into one region. On "lends" (13.64 s) `&mut x, &mut y` are ringed; on "z" (16.08 s) `let z` lights; on "checks" (19.28 s) the two asserts on the last line light.
- s1 (22.72 s): on "obvious" (22.80 s) a grey card sets in on the right, `if b then x else y`. On "update" (29.84 s) `*z = *z + 1;` lights in the test; on "now?" (32.24 s) the `x` and `y` of the last line each take a red "?". On "say." (34.88 s) the grey card dims.
- s2 (35.60 s): **the counter-top edge.** On "time." (38.40 s) a dark counter-top edge rises across the Rust card just under `choose`'s first line, and the body slides down behind it; on "type." (42.56 s) only the signature stays above the counter, captioned *all the caller sees*.

**S2.2: Two moments: forward and back**
- Aeneas looks at what the type says. When `choose` is called, ownership of `x` and `y` moves into region `'a` and `z` comes out: the forward direction.
- For a while the caller uses `z`, and `x` and `y` are locked away.
- When `'a` ends, `z` goes back, and `x` and `y` return to their owner, possibly changed: the backward direction.
- Both moments compute something, so each becomes a function: a forward function for the call, a backward function for the end of the region.

*Voiceover (recorded, F07, 35.12 s; cues s1 2.96 · s2 11.68 · s3 16.32 · s4 25.60):*
> So Aeneas looks at what the type says. {s1} When choose is called, ownership of x and y moves into region tick a, and z comes out. That's the forward direction. {s2} For a while, the caller uses z, and x and y are locked away. {s3} Then region tick a ends. z goes back, and x and y return to their owner, possibly changed. That's the backward direction. {s4} Both of these moments compute something. So Aeneas makes each one a function: a forward function for the call, and a backward function for the end of the region.

*Animation, slide S2-2 · Two moments: forward and back*
- On "type" (1.52 s) `choose`'s signature card (callback of S2-1's counter-top) sits small at the top.
- **The device: the timeline (recurring 4), with time itself scrolling. `uvTranslate`, the video's only one.** s1 (2.96 s): on "called," (3.76 s) the timeline draws across the middle, its marks *call* (blue) and *'a ends* (magenta), its surface a fine strip of ticks. On "ownership" (4.48 s) the tick texture starts to scroll left to right (the forward direction of time) and keeps scrolling until "out." (8.96 s). On "moves" (6.08 s) amber tokens `x` and `y` slide from the left into an orange `'a` bubble above the *call* mark; on "z" (8.24 s) a token `z` comes out of it. On "forward" (10.24 s) a blue arrow above the strip, *forward*.
- s2 (11.68 s): on "uses" (13.04 s) `z` pulses once; on "locked" (15.04 s) the `x` and `y` tokens inside the bubble turn grey behind a small hasp.
- s3 (16.32 s): on "ends." (17.76 s) the texture scrolls the other way, right to left, until "changed." (22.56 s), and the effect is off. On "z" (18.72 s) `z` goes back into the bubble; on "return" (20.84 s) `x` and `y` come out to the left; on "changed." (22.56 s) `x` carries a small magenta mark, *possibly changed*. On "backward" (24.00 s) a magenta arrow under the strip, *backward*.
- s4 (25.60 s): on "forward" (30.88 s) the blue arrow's label becomes *forward function · the call*; on "backward" (32.88 s) the magenta one's becomes *backward function · the end of the region*.

**S2.3: choose_fwd and choose_back**
- `choose_fwd` is the obvious part: `if b then Return x else Return y`.
- `choose_back` takes the same arguments plus `ret`, the final value of the borrowed result: if `b`, `ret` goes back to `x` and `y` comes back unchanged; otherwise the other way round. It reverses the direction of the assignments.
- In the translated test the call becomes `choose_fwd`, the update a checked addition, and exactly where `'a` ends comes `choose_back`, handing back the new `x` and `y`; then the asserts can be checked.
- Code: under Running examples.

*Voiceover (recorded, F08, 40.24 s; cues s1 7.84 · s2 24.72):*
> Here they are. choose forward is the obvious part: if b, return x, else return y. {s1} choose back takes the same arguments, plus ret, the final value of the borrowed result. If b was true, ret goes back to x, and y comes back unchanged. Otherwise it's the other way round. To write it, you just reverse the direction of the assignments. {s2} In the translated test, the call becomes choose forward, and the update is a checked addition. Then, exactly where region tick a ends, comes a call to choose back, which hands back the new x and y. And now the asserts can be checked.

*Animation, slide S2-3 · choose_fwd and choose_back*
- On "forward" (1.44 s) the F\* card sets in at the top with `choose_fwd` and `choose_back` (5 lines, size 14); `choose_fwd`'s two lines light blue. On "if" (3.80 s) `if b then Return x else Return y` underlines.
- s1 (7.84 s): on "back" (8.24 s) `choose_back`'s lines light magenta; on "ret," (10.56 s) `(ret : t)` is ringed. On "true," (14.48 s) `Return (ret, y)` underlines; on "Otherwise" (19.28 s) `Return (x, ret)`.
- **The device: the forward flow reflected into the backward one. `mirror`, the video's only one.** Beside the card, a small flow diagram of `choose_fwd`'s true branch: slot `x` → arrow → slot *result* (blue). On "reverse" (22.32 s) the diagram is mirrored left to right (22.32–24.40 s): the reflection reads *ret* → arrow → slot `x`, in magenta, and the effect is off; `y`'s slot sits under it, untouched. Caption: *the assignments, reversed*.
- s2 (24.72 s): the translated test sets in under the card (`test_choose_fwd`, 8 lines). On "forward," (27.60 s) line 2 `i <-- choose_fwd i32 true 0 0;` lights blue; on "checked" (29.36 s) line 3 `z <-- i32_add i 1;`. On "ends," (33.20 s) line 5 `(x0, y0) <-- choose_back i32 true 0 0 z;` lights magenta, and a small copy of S2-2's timeline (callback) slides in beside it with a pin on *'a ends* pointing at the line. On "asserts" (39.08 s) lines 6–7, `massert (x0 = 1);` and `massert (y0 = 0);`, take small green ticks.

**S2.4: Pause: choose_back true 0 0 1** *(pause beat 1)*
- The question: what does `choose_back i32 true 0 0 1` give, with `b` true, `x` and `y` both zero, and `ret` one?
- The answer after the pause: `Return (1, 0)`. `b` is true, so `ret` goes back to `x`, and `y` keeps its zero: exactly the Rust test's asserts, `x == 1` and `y == 0`.

*Voiceover (recorded, F09, 24.68 s; cues s1 12.12; pause 8.12–12.12 s):*
> Try this one. What does choose back give, with b true, x and y both zero, and ret equal to one? <gap 4> {s1} It returns one and zero. b is true, so ret goes back to x, and y keeps its zero. That's exactly what the Rust test asserts: x is one, and y is zero.

*Animation, slide S2-4 · Pause: choose_back true 0 0 1*
- On "Try" (0.00 s) the question card sets centre in large mono, `choose_back i32 true 0 0 1`, then `= ?`; a dim reminder line under it, `if b then Return (ret, y) else Return (x, ret)`. On "true," (4.08 s) `true` lights; on "zero," (5.84 s) the two `0`s light; on "ret" (6.72 s) the `1` lights.
- Pause (8.12–12.12 s): the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: a return slip filled in.** s1 (12.12 s): on "returns" (12.56 s) `Return (1, 0)` sets gold under the question, and a cream return slip with two lines, *x* and *y*, slides in beside it. On "true," (14.92 s) the reminder's `then` branch brightens; on "x," (17.00 s) the `1` drops onto the slip's *x* line; on "zero." (18.36 s) the slip's *y* line fills with `0`, unchanged. On "asserts:" (21.16 s) the Rust asserts `assert!(x == 1); assert!(y == 0);` set beside the slip; on "one," (22.68 s) the first takes a green tick, on "zero." (24.00 s) the second.

**S2.5: A lens, with more than one target**
- The forward function is a get: it focuses on one part of the data. The backward function is a put: it writes a new value back.
- The twist: a Rust borrow can point into one of several places, so the put may have to update several inputs.
- The shape of each backward function follows from the function's signature, so the translation is modular: no inlining, no whole-program analysis.

*Voiceover (recorded, F10, 29.76 s; cues s1 8.16 · s2 19.84):*
> If you've met lenses, this will feel familiar. The forward function is a get: it focuses on one part of the data. {s1} The backward function is a put: it writes a new value back. The twist is that a Rust borrow can point into one of several places, so the put may have to update several inputs. {s2} And the shape of each backward function follows from the function's signature. So the translation is modular: there's no inlining, and no analysis of the whole program.

*Animation, slide S2-5 · A lens, with more than one target*
- **The device: a garment lifted off the rail and hung back, on either hook.** On "lenses," (0.64 s) a short rail sets in with two hangers, *x* and *y*, each with a garment (*illustration*). On "get:" (4.64 s) the *x* garment lifts down onto the counter-top, a blue label *get = forward*; on "focuses" (5.60 s) the *y* hanger dims.
- s1 (8.16 s): on "put:" (9.52 s) the garment goes back up onto its hook along a magenta path, *put = backward*; on "several" (15.36 s) a dashed second magenta path appears to the *y* hook; on "inputs." (18.88 s) both hooks take a magenta ring, *the put may update either*.
- s2 (19.84 s): on "signature." (23.32 s) `choose`'s signature sets above the rail, and a thin line traces from it down to `choose_back`'s type, `(ret : t) : result (t & t)`, *from the signature alone*. On "inlining," (26.72 s) a chip *inlining* sets and is struck through; on "whole" (28.64 s) a second, *whole-program analysis*.

---

## S3. Recursion and data structures (~1.6 min) *[§2, pp. 7–8]*

**S3.1: A list, and a borrow into it**
- A linked list: each `Cons` cell holds a value and a `Box` pointing to the rest. `list_nth_mut` walks down it and returns a mutable reference to the element at index `i`, or panics if the list is too short.
- The test builds the list 1, 2, 3, takes a reference to element 2 (the third), adds one through it, and checks that the list sums to 7.
- `Box` is a uniquely owned pointer to the heap; in the translation it disappears, like the references.
- Code: under Running examples.

*Voiceover (recorded, F11, 36.32 s; cues s1 17.68 · s2 25.36):*
> Now recursion and data structures. Here's a linked list, where each Cons cell holds a value and a box pointing to the rest. list-nth-mut walks down the list and returns a mutable reference to the element at index i, or panics if the list is too short. {s1} The test builds the list one, two, three, takes a reference to element two, the third one, and adds one through it. {s2} Then it checks that the list now sums to seven. Box, by the way, is a uniquely owned pointer to the heap. In the translation, it disappears just like the references do.

*Animation, slide S3-1 · A list, and a borrow into it*
- On "recursion" (0.32 s) the Rust card sets across the top: `enum List<T>` and `list_nth_mut` (8 lines, size 15).
- **The device: hangers hooked through hangers.** On "list," (3.52 s) three hangers set in a chain below, each hook through the next hanger's neck, each with a garment (*illustration*); the last hook hangs free, *Nil*. On "box" (6.64 s) each hook takes a small label `Box`. On "walks" (10.08 s) a blue cursor ring travels hanger to hanger; on "panics" (15.36 s) it runs past the free hook and stops at a red ✗ `panic!()`, then returns to the start.
- s1 (17.68 s): on "one," (19.20 s) "two," (19.72 s) and "three," (20.16 s) the garments take the numbers 1, 2, 3. On "element" (21.68 s) the cursor stops on the third and a blue reference tag `x` clips to it; on "through" (24.48 s) its 3 turns into 4.
- s2 (25.36 s): on "seven." (27.68 s) a gold sum sets under the chain, `1 + 2 + 4 = 7`. On "Box," (28.64 s) the three `Box` labels brighten; on "disappears" (34.00 s) they fade, the hooks become plain links, and a small line sets beside them: `Box<List<T>>` ⇒ `list_t t`.

**S3.2: list_nth_mut_back rebuilds the list**
- The backward function follows the same path through the list as the forward one.
- At index 0 it puts `ret` in place of the old element and keeps the tail. Otherwise it calls itself on the tail with the index minus one, then puts its own cell back on the front: every level of the recursion rebuilds its own `Cons` cell on the way out.
- The caller uses the pair like a lens: get the element with the forward function, add one, put it back with the backward function.
- Code: under Running examples.

*Voiceover (recorded, F12, 31.20 s; cues s1 6.32 · s2 11.92 · s3 23.44):*
> Here's the backward function Aeneas generates. It follows the same path through the list as the forward one. {s1} When the index reaches zero, it puts ret in place of the old element, and keeps the tail. {s2} Otherwise it calls itself on the tail, with the index minus one, and then puts its own cell back on the front. So every level of the recursion rebuilds its own Cons cell on the way out. {s3} The caller uses the pair like a lens: get the element with the forward function, add one, and put it back with the backward function.

*Animation, slide S3-2 · list_nth_mut_back rebuilds the list*
- On "backward" (0.56 s) the F\* card sets in on the left with `list_nth_mut_back` (9 lines, size 14).
- **The device: three levels, each putting its own cell back on the way out.** On "path" (3.92 s) three rows set in on the right, indented one step each: `i = 2` holding cell `1`, `i = 1` holding cell `2`, `i = 0` holding cell `3`.
- s1 (6.32 s): on "zero," (7.44 s) line 6, `| 0 -> Return (ListCons ret tl)`, lights gold; in row `i = 0` the `3` slides out and a magenta `ret` slides in, and on "tail." (11.12 s) the empty tail `ListNil` stays attached.
- s2 (11.92 s): on "Otherwise" (11.92 s) lines 7–9 light magenta. On "front." (17.92 s) row `i = 1` lifts its finished result up and puts its own cell `2` on the front: `2 · ret · ListNil`. On "out." (22.72 s) row `i = 2` does the same with `1`, and the rebuilt list `[1; 2; ret]` stands at the top.
- s3 (23.44 s): on "lens:" (25.12 s) a strip sets under the rows, with a small icon of S2-5's garment lifted and hung back (callback): `list_nth_mut_fwd` (blue) → `+ 1` → `list_nth_mut_back` (magenta). On "get" (26.08 s) the first lights; on "add" (28.24 s) the second; on "put" (29.20 s) the third.

**S3.3: Pause: list_nth_mut_back [1; 2; 3] 2 4** *(pause beat 2)*
- The question: what does `list_nth_mut_back` give for the list 1, 2, 3, index 2, and `ret` equal to 4?
- The answer after the pause: `[1; 2; 4]`. The first two levels keep their cells, 1 and 2, and the last puts 4 in place of 3; 1 + 2 + 4 = 7, the assert in the Rust test.

*Voiceover (recorded, F13, 28.44 s; cues s1 14.60; pause 10.61–14.60 s):*
> Your turn. Take the list one, two, three. What does list-nth-mut-back give for index two, with ret equal to four? <gap 4> {s1} One, two, four. The first two levels keep their cells, one and two, and the last level puts four in place of three. And one plus two plus four is seven: the assert in the Rust test.

*Animation, slide S3-3 · Pause: list_nth_mut_back [1; 2; 3] 2 4*
- On "list" (1.44 s) a dim reminder line sets at the bottom, the test's list `ListCons 1 (ListCons 2 (ListCons 3 ListNil))`. On "list-nth-mut-back" (4.08 s) the question card sets centre in large mono, `list_nth_mut_back [1; 2; 3] 2 4`, then `= ?`. On "index" (7.96 s) the `2` lights; on "ret" (9.12 s) the `4` lights.
- Pause (10.61–14.60 s): the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: an itemised slip that totals to the assert.** s1 (14.60 s): on "One," (14.60 s) the answer `[1; 2; 4]` sets gold under the question. On "levels" (17.48 s) a cream slip slides in beside it with three item lines; the first two, *1* and *2*, fill with a small *kept* mark. On "four" (21.72 s) the third line fills: `3` struck, `4` written in magenta. On "plus" (24.12 s) a rule draws under the items; on "seven:" (26.12 s) the total `7` sets under it, and `massert (i0 = 7)` from the test sets beside the slip with a green tick.

---

## S4. A semantics with no memory (~2.1 min) *[§3, §3.1, §3.2, pp. 8–12]*

**S4.1: LLBC: a small language close to MIR**
- The paper defines LLBC, the Low-Level Borrow Calculus, close to MIR (the compiler's internal form after desugaring). Every use of a variable is explicit: a move, a copy or a borrow.
- Everything read or written is a place: a base variable plus a path of fields and dereferences, like `(*px).f`.
- Unlike MIR, LLBC keeps structured control flow, `if` and `match`, so the translation follows the shape of the source.
- The key choice: no memory addresses at all. An environment maps each variable to a value.
  ```
  let y = x.0;       ⇒  y := copy x.0
  let px = &mut x;   ⇒  px := &mut x
  let w = v;         ⇒  w := move v
  ```

*Voiceover (recorded, F14, 43.68 s; cues s1 19.60 · s2 26.56 · s3 34.88):*
> To make this precise, the paper defines a small language, the Low-Level Borrow Calculus, or L-L-B-C. It's close to M-I-R, the internal form the Rust compiler uses after desugaring. Every use of a variable is explicit: a move, a copy, or a borrow. {s1} And everything you read or write is a place: a base variable, plus a path of fields and dereferences. {s2} Unlike M-I-R, though, it keeps structured control flow, if and match, so the translation can follow the shape of the source. {s3} Then comes the key choice. The semantics has no memory addresses at all. An environment maps each variable to a value, and that's it.

*Animation, slide S4-1 · LLBC: a small language close to MIR*
- On "language," (2.96 s) the heading *LLBC: the Low-Level Borrow Calculus* sets top-left; on "M-I-R," (8.96 s) a dim chip under it, *MIR: the compiler's form after desugaring*.
- **The device: a care label sewn onto every use.** On "explicit:" (15.76 s) three Rust lines set on the left, each with its LLBC line to the right (in LLBC's own syntax). Each LLBC line carries a small cream care label in sky ink: on "move," (16.96 s) `move` on `w := move v`; on "copy," (17.76 s) `copy` on `y := copy x.0`; on "borrow." (18.64 s) `&mut` on `px := &mut x`.
- s1 (19.60 s): on "place:" (21.60 s) `(*px).f` sets large in the centre; on "base" (22.68 s) a bracket under `px`, *base variable*; on "path" (24.16 s) a second bracket under `*` and `.f`, *path: deref, then field*.
- s2 (26.56 s): on "structured" (28.80 s) two chips set beside it, `if` and `match`, *structured, like Rust*; on "shape" (33.20 s) the two chips join with a thin bracket labelled *follows the source*.
- s3 (34.88 s): on "addresses" (38.48 s) a column of memory addresses (*illustration*: `0x7ffd…a0`, `…a8`, `…b0`) sets in on the far left and is struck through as one. On "environment" (40.40 s) the rail (recurring 2) draws across the bottom with one hanger, *x*, holding an amber `0`: `x ↦ 0`.

**S4.2: A mutable borrow takes the value with it**
- After `let mut x = 0`, `x ↦ 0`.
- `let px = &mut x`: the zero moves into `px`, wrapped in a borrow with a fresh name, `borrow ℓ 0`; `x` is left holding a marker, `loan ℓ`.
- Borrow `px` in turn and the zero moves again: `ppx ↦ borrow ℓ′ (borrow ℓ 0)`, and `px ↦ loan ℓ′`.
- The value always sits with whoever currently owns it, readable right there without chasing pointers; that's what makes the translation simple. (Unlike Stacked Borrows, where the value stays in `x`.)

*Voiceover (recorded, F15, 37.76 s; cues s1 6.48 · s2 19.76 · s3 29.12):*
> Here's how a mutable borrow looks. After let x equal zero, x maps to zero. {s1} Now px borrows x mutably. The zero moves into px, wrapped in a borrow with a fresh name, loan L. And x is left holding just a marker: loaned out, under L. {s2} Borrow px in turn, and the zero moves again. ppx now holds a borrow of a borrow of zero, and px is loaned out too. {s3} So the value always sits with whoever currently owns it, and you can read it right there, without chasing pointers. That's what makes the translation simple.

*Animation, slide S4-2 · A mutable borrow takes the value with it*
- On "let" (2.80 s) three Rust lines set on the left (`let mut x = 0;` · `let mut px = &mut x;` · `let ppx = &mut px;`), the first lit; on "maps" (5.04 s) the rail shows hanger *x* holding an amber `0`.
- **The device: the garment travels with its ticket, the owner keeps the stub; the ticket comes off a roll. `cylinder`, the video's only one.** s1 (6.48 s): on "borrows" (7.60 s) line 2 lights and a hanger *px* sets beside *x*. On "moves" (10.16 s) the `0` garment slides across from *x* to *px*. A ticket roll stands at the end of the rail; on "fresh" (12.96 s) it turns (`cylinder`, 12.96–14.40 s) and a cream ticket printed `ℓ` comes off it. On "loan" (13.84 s) the ticket tears in two along its perforation; the blue half, `borrow ℓ`, clips to the `0` on *px*; on "marker:" (16.88 s) the magenta stub, `loan ℓ`, hangs on *x*'s empty hanger.
- s2 (19.76 s): on "Borrow" (19.76 s) line 3 lights and a hanger *ppx* sets in. On "moves" (22.08 s) the `0` with its ticket slides on to *ppx*, and a second ticket `ℓ′` (torn plainly from the roll, no effect) clips over the first: `borrow ℓ′ (borrow ℓ 0)`. On "too." (28.24 s) *px*'s hanger takes the stub `loan ℓ′`.
- s3 (29.12 s): on "sits" (30.24 s) the `0` on *ppx* brightens once. On "chasing" (34.24 s) a dashed pointer arrow draws from *x* towards *ppx* and is struck through; on "simple." (37.04 s) a dim line, *(Stacked Borrows keeps the value in x; here it moves)*.

**S4.3: Shared borrows leave the value in place**
- Shared borrows work the other way round: many can exist at once, and they only allow reading, so the value stays with `x`: `x ↦ loan_s {ℓ} (0, 1)`, `px1 ↦ borrow_s ℓ`.
- A second shared borrow adds ℓ′ to the set; to read through `px2`, look up who holds that loan and read the value there.
- Rust allows no cycles, so this ownership graph is always a tree. That's why Aeneas leaves unsafe code out: unrestricted aliasing could make cycles, which this representation can't express. For unsafe code, tools like RustBelt are the complement.

*Voiceover (recorded, F16, 42.16 s; cues s1 9.60 · s2 15.84 · s3 24.96):*
> Shared borrows work the other way round. Many of them can exist at once, and they only allow reading. So here, the value stays with x. {s1} px1 holds a shared borrow, L, and x records that L is one of its loans. {s2} A second shared borrow adds L-prime to the set. To read through px2, you look up who holds that loan, and read the value there. {s3} Because Rust allows no cycles, this ownership graph is always a tree. That's also why Aeneas leaves unsafe code out: unrestricted aliasing could make cycles, and this representation can't express them. For unsafe code, tools like RustBelt are the complement.

*Animation, slide S4-3 · Shared borrows leave the value in place*
- On "reading." (5.60 s) three Rust lines set on the left (`let x = (0, 1);` · `let px1 = &x;` · `let px2 = &x;`); on "stays" (7.92 s) the rail shows *x* holding a garment `(0, 1)`, which stays there for the rest of the slide.
- **The device: a tag of loan numbers on a garment that never leaves its hanger.** s1 (9.60 s): on "px1" (9.60 s) a hanger *px1* sets in holding only a blue-outlined pass, `shared ℓ`; on "records" (13.36 s) a cream tag ties onto *x*'s garment, `loans {ℓ}`.
- s2 (15.84 s): on "L-prime" (17.52 s) the tag's set grows to `{ℓ, ℓ′}` and hanger *px2* sets in with `shared ℓ′`. On "look" (21.44 s) a dashed line runs from *px2*'s pass to the tag on *x*; on "there." (23.92 s) the `(0, 1)` brightens once.
- s3 (24.96 s): on "tree." (29.04 s) the three hangers redraw above the rail as a small tree, *x* at the root. On "cycles," (35.20 s) a dashed edge tries to run from a leaf back to the root, closing a loop, and turns red; on "them." (37.88 s) it snaps and fades, *unsafe: out of scope*. On "RustBelt" (40.48 s) a dim chip, *unsafe code: RustBelt, the complement*.

---

## S5. The rules are a borrow checker (~1.1 min) *[§3.3, §3.4, pp. 12–16]*

**S5.1: What the rules forbid**
- The rules of the semantics say what may be done with these values; together they act as a borrow checker. Say `x` is loaned out to `px`.
- You can't borrow `x` mutably again (already loaned), move `x` away while the loan is outstanding, or overwrite `x` (a loaned value can't be replaced).
- Each rule looks only at the values in the environment: no lifetimes in sight.

*Voiceover (recorded, F17, 27.12 s; cues s1 9.84 · s2 13.68 · s3 17.04 · s4 22.08):*
> The rules of the semantics say what you may do with these values, and together they act as a borrow checker. Say x is loaned out to px. {s1} You can't borrow x mutably again: it's already loaned. {s2} You can't move x away while the loan is outstanding. {s3} And you can't overwrite x, because a value that's loaned out can't be replaced. {s4} Each rule just looks at the values in the environment. There are no lifetimes in sight.

*Animation, slide S5-1 · What the rules forbid*
- On "checker." (5.84 s) the rail sits right of centre: *x* with the stub `loan ℓ`, *px* with `borrow ℓ 0`. On "px." (8.72 s) the stub on *x* brightens.
- **The device: refused at the counter.** Each attempt is a card that slides across the counter-top towards *x*'s hanger and is pushed back. s1 (9.84 s): on "borrow" (10.32 s) a card `&mut x` slides in and bounces back, red ✗, *already loaned*. s2 (13.68 s): on "move" (14.16 s) a card `move x`, bounced, *can't move a loaned value*. s3 (17.04 s): on "overwrite" (17.68 s) a card `x = 5` (*for example*), bounced, *can't overwrite a loaned value*. The three refused cards stay in a column on the left.
- s4 (22.08 s): on "values" (23.52 s) a thin line runs from each refused card to the stub on *x*: each refusal reads only that. On "lifetimes" (25.76 s) a grey `'a` chip sets beside the column and is struck through, *no lifetimes*.

**S5.2: Ending a borrow, lazily**
- A borrow doesn't end at a fixed point in the code: the semantics ends it lazily, only when someone needs the value back.
- Here the assert wants to read `x`, but `x` is loaned out; so the environment is reorganised: the zero goes back into `x`, and `px` becomes `⊥`, unusable.
- Two details make real Rust fit: overwriting a reference keeps the old borrow as a ghost value, so no ownership information is lost; and two-phase borrows become reserved borrows, which turn into ordinary mutable borrows once the other borrows have ended.
  ```rust
  let mut x = 0;
  let px = &mut x;
  *px = *px + 0;
  assert!(x == 0);
  ```
  *(for example: the paper's own example is longer)*

*Voiceover (recorded, F18, 41.44 s; cues s1 10.16 · s2 14.72 · s3 24.00):*
> And how does a borrow end? Not at a fixed point in the code. The semantics ends a borrow lazily, only when someone needs the value back. {s1} Here, the assert wants to read x, but x is loaned out. {s2} So the environment is reorganised: the zero goes back into x, and px becomes unusable, marked with a bottom symbol. {s3} Two more details make real Rust fit. When you overwrite a reference, the old borrow is kept as a ghost value, so no ownership information is lost. And the compiler's two-phase borrows become reserved borrows, which turn into ordinary mutable borrows once the other borrows have ended.

*Animation, slide S5-2 · Ending a borrow, lazily*
- On "end?" (1.20 s) the four Rust lines set on the left (*for example*); the rail on the right shows *x* with `loan ℓ`, *px* with `borrow ℓ 0`. On "lazily," (6.40 s) a caption under the code, *only when someone needs the value back*.
- **The device: the counter bell.** s1 (10.16 s): on "assert" (10.80 s) the assert line lights, and a small counter bell on the counter-top in front of *x* rings once (a single dip of its button and two short arcs). On "loaned" (13.60 s) the stub on *x* glows.
- s2 (14.72 s): on "reorganised:" (15.92 s) the `0` travels back along the rail from *px* to *x*; ticket and stub meet over *x* and fold away together. On "bottom" (22.24 s) *px*'s hanger is left empty, a grey `⊥` on its neck tag, *unusable*.
- s3 (24.00 s): on "ghost" (30.08 s) a faint carbon copy of an old ticket, `borrow ℓ`, settles on a hanger at the far end, *ghost value: kept, not used*. On "reserved" (36.08 s) a hanger beside it takes a cream tag *reserved*; on "ended." (41.00 s) the tag turns into a blue `borrow` ticket.

---

## S6. Calls without looking inside (~2.5 min) *[§4, §4.1, §4.2, pp. 16–21]*

**S6.1: Unknown values, refined by match**
- The translation works one function at a time, so inside a function the parameters are unknown: symbolic values, written σ. Their type is known, their value isn't.
- A `match` refines them: in the `None` branch σ is `None`; in the `Some` branch σ becomes `Some σ′`, with σ′ a fresh unknown.
- That refinement matters for soundness: once inside `Some` with the inside borrowed, nobody can switch the outside to `None` while that borrow lives.
  ```rust
  fn f(mut o: Option<i32>) {
      match o {
          None => { … }
          Some(v) => { … }
      }
  }
  ```
  *(sketch)*

*Voiceover (recorded, F19, 35.76 s; cues s1 15.04 · s2 25.84):*
> Now, function calls. The translation works one function at a time, so inside a function, the parameters are unknown. They become symbolic values, written sigma: we know their type, but not their value. {s1} A match refines them. In the None branch, sigma is None. In the Some branch, sigma becomes Some of a fresh unknown, sigma-prime. {s2} That refinement matters for soundness. Once you're in the Some branch and you borrow the inside, nobody can switch the outside to None while that borrow lives.

*Animation, slide S6-1 · Unknown values, refined by match*
- On "calls." (1.20 s) the heading *Inside a function: unknown values*; on "unknown." (7.84 s) the Rust sketch sets on the left (*sketch*).
- **The device: a dashed silhouette that a match fills in.** On "symbolic" (9.44 s) the rail shows hanger *o* holding a dashed slate silhouette, `σ`; on "type," (13.00 s) its neck tag reads `σ : Option i32`; on "value." (14.08 s) a small "?" sits inside the silhouette.
- s1 (15.04 s): on "refines" (15.68 s) the rail forks into two short rails, *None branch* and *Some branch*, each with a copy of *o*. On "None" (17.36 s) the left copy's silhouette turns into a solid tag `None`. On "Some" (20.32 s) the right copy's silhouette firms into a solid outer garment `Some`, with a smaller dashed silhouette inside it, `σ′`, on "sigma-prime." (24.48 s).
- s2 (25.84 s): on "borrow" (30.56 s) the inner `σ′` takes a blue borrow ticket. On "nobody" (31.92 s) a small hasp closes over the outer `Some`; on "None" (33.68 s) a ghost `None` card slides at it and is stopped at the hasp.

**S6.2: A call is a bag of borrows**
- At a call the caller can't look inside `choose`; it has only the type: two borrows go in, one comes out, all in one region, ρ.
- So Aeneas makes a region abstraction, a bag. It takes ownership of the borrows of `x` and `y`; `pz` gets a borrow of a fresh unknown σ, which the bag has loaned out. A bag holds what the call consumed and what it produced.
- Adding one through `pz` just turns σ into σ′; the bag doesn't care.
- In the paper's notation: `x ↦ loan ℓx`, `y ↦ loan ℓy`, `A(ρ) = { borrow ℓx 0, borrow ℓy 0, loan ℓr }`, `pz ↦ borrow ℓr σ`.

*Voiceover (recorded, F20, 34.16 s; cues s1 14.32 · s2 28.64):*
> At a call, the caller can't look inside choose. It only has the type, which says: two borrows go in, one comes out, all in one region, rho. So Aeneas makes a region abstraction: a bag. {s1} The bag takes ownership of the two borrows, of x and of y. And pz gets a borrow of a fresh unknown, sigma, which the bag has loaned out. A bag holds what the call consumed, and what it produced. {s2} Adding one through pz just turns sigma into sigma-prime. The bag doesn't care.

*Animation, slide S6-2 · A call is a bag of borrows*
- On "choose." (2.64 s) the caller's four Rust lines set on the left (Running examples). On "type," (4.44 s) `choose`'s signature sets above them.
- **The device: the garment bag (recurring 3) taking the tickets.** On "two" (5.92 s) two small blue arrows on the signature point in at its parameters, *2 in*; on "one" (7.32 s) one points out at the result, *1 out*; on "rho." (9.76 s) the three `'a` in the signature relabel `ρ`. The rail shows *x* and *y* holding stubs `loan ℓx`, `loan ℓy`. On "bag." (13.48 s) a cream garment bag on its own hanger drops onto the rail beside them, its tag `A(ρ)`.
- s1 (14.32 s): on "borrows," (16.16 s) two blue tickets, `borrow ℓx 0` and `borrow ℓy 0`, slide into the bag. On "pz" (19.12 s) a hanger *pz* sets in; on "unknown," (21.04 s) it holds a dashed silhouette with a ticket `borrow ℓr σ`; on "loaned" (23.28 s) a magenta stub `loan ℓr` appears inside the bag, tied to *pz* by a dashed thread. On "consumed," (26.12 s) the two borrow tickets in the bag take a small label *consumed*; on "produced." (27.52 s) the stub takes *produced*.
- s2 (28.64 s): on "turns" (30.52 s) the `σ` on *pz* becomes `σ′`; on "care." (33.60 s) the bag, untouched, brightens once.

**S6.3: Opening the bag**
- The assert needs `x`. First `pz` is given up: its value σ′ goes back into the bag.
- With nothing left on loan the bag can end. It hands back the borrows of `x` and `y`, but with fresh unknowns σx and σy: from outside we can't tell which one `choose` changed, so both might have.
- Then the borrow of `x` ends and `x ↦ σx`. And σx is exactly what the backward function computes: opening a bag in the semantics is a call to a backward function in the code.

*Voiceover (recorded, F21, 38.96 s; cues s1 8.40 · s2 23.52 · s3 27.92 · s4 32.64):*
> Now the assert needs x. First, pz is given up: its value, sigma-prime, goes back into the bag. {s1} With nothing left on loan, the bag itself can end. It hands back the borrows of x and y, but with fresh unknowns, sigma-x and sigma-y. From the outside, we can't tell which one choose changed, so both might have. {s2} Then the borrow of x ends, and x holds sigma-x. {s3} And what is sigma-x? Exactly what the backward function computes. {s4} That's the whole connection: opening a bag in the semantics is a call to a backward function in the code.

*Animation, slide S6-3 · Opening the bag*
- On "assert" (0.64 s) `assert!(x == 1);` lights in the caller's lines; the rail holds S6-2's end state.
- **The device: the bag opened into shadow, then the backward function's light. `shadowsHighlights`, the video's only one.** On "up:" (4.16 s) *pz*'s ticket slides into the bag; on "bag." (7.52 s) *pz*'s hanger shows `⊥` and the bag's stub reads `σ′`.
- s1 (8.40 s): on "end." (11.12 s) the bag's zip opens down its front. On "fresh" (15.04 s) two tickets come out, `borrow ℓx σx` and `borrow ℓy σy`, and the shadows deepen over both σs (`shadowsHighlights`, 15.04–19.60 s, on the two tickets only); after the effect the σs stay dim as plain colour. On "tell" (20.04 s) a caption, *fresh: we can't tell which one changed*.
- s2 (23.52 s): on "ends," (24.88 s) the `ℓx` ticket meets *x*'s stub and they fold away; *x*'s hanger holds `σx`, still dim.
- s3 (27.92 s): on "Exactly" (29.68 s) a magenta card sets beside the rail, `choose_back i32 true 0 0 z`, and its result runs to *x*'s `σx`, which brightens to full colour. s4 (32.64 s): on "connection:" (33.36 s) an equation sets across the bottom, *opening a bag (semantics)* = *calling a backward function (code)*; on "backward" (37.28 s) its right side lights magenta.

**S6.4: One bag per region**
- When a function's type has several regions, there's one bag per region. `swap` takes a pair of borrows in regions α and β and returns them the other way round; Aeneas splits the argument and the result by region, so each bag holds only its own part.
- In separation-logic terms, a bag is a magic wand: the call gives a result plus a wand, and giving the result back gets back what was lent.
- In 2022 the symbolic semantics had limits: no loops (recursion was fine), no borrows nested inside function signatures, no borrows stored inside type definitions.

*Voiceover (recorded, F22, 41.12 s; cues s1 17.84 · s2 28.24):*
> When a function's type has several regions, there's one bag per region. swap takes a pair of borrows, in regions alpha and beta, and returns them the other way round. Aeneas splits the argument and the result by region, so each bag holds only its own part. {s1} If you know separation logic, a bag is a magic wand: the call gives you a result plus a wand, and giving the result back gets you back what you lent. {s2} In 2022, this symbolic semantics had limits: no loops, though recursion was fine; no borrows nested inside function signatures; and no borrows stored inside type definitions.

*Animation, slide S6-4 · One bag per region*
- On "regions," (1.84 s) the heading *Several regions: one bag each*. On "swap" (4.88 s) `swap`'s type sets across the top in mono. On "alpha" (7.44 s) its two `'α` light orange; on "beta," (8.08 s) its two `'β` light gold.
- **The device: a signature cut by region, its halves sorted into two bags.** On "splits" (11.64 s) a thin cut line runs through the argument and the result, separating each `&'α` part from each `&'β` part; two garment bags drop onto the rail, `A(α)` and `A(β)`. On "holds" (15.44 s) the `'α` pieces slide down into `A(α)` and the `'β` pieces into `A(β)`; on "part." (16.48 s) the bags' tags light.
- s1 (17.84 s): on "wand:" (20.96 s) a card sets beside the bags: *a magic wand*, `result −∗ what you lent`. On "back" (25.68 s) a small `result` chip slides into the wand's left side and *what you lent* comes out of its right.
- s2 (28.24 s): on "2022," (28.52 s) a 2022 chip sets over a short list. On "loops," (32.56 s) *no loops (recursion was fine)*; on "nested" (35.88 s) *no borrows nested in signatures*; on "stored" (39.12 s) *no borrows inside type definitions*. All three dim slate.

---

## S7. From bags to code (~1.4 min) *[§4.3, pp. 21–23]*

**S7.1: Writing code while walking forward**
- Aeneas walks through the function once, running the symbolic semantics and writing code as it goes.
- A call creates a bag and writes a call to the forward function, binding its result. Plain operations, like the addition, become checked operations.
- Whenever a bag is opened, it writes a call to the backward function, with the original arguments and the values being given back. Bags are opened lazily, only when something needs their values.
  ```
  i <-- choose_fwd i32 true 0 0;
  z <-- i32_add i 1;
  (x0, y0) <-- choose_back i32 true 0 0 z;
  ```

*Voiceover (recorded, F23, 30.88 s; cues s1 8.80 · s2 14.40 · s3 18.56):*
> Now the translation itself. Aeneas walks through the function once, running the symbolic semantics, and writing code as it goes. {s1} A call creates a bag, and writes a call to the forward function, binding its result. {s2} Plain operations, like the addition, become checked operations. {s3} And whenever a bag is opened, it writes a call to the backward function, passing the original arguments, and the values being given back. Bags are opened lazily, only when something needs the values they hold.

*Animation, slide S7-1 · Writing code while walking forward*
- On "translation" (0.40 s) S2-2's timeline (recurring 4, as a callback) draws across the top as the symbolic track; under it, an empty F\* card.
- **The device: a caret that writes as the walker passes.** On "walks" (3.04 s) a small walker marker sets out from the left end of the track; on "writing" (6.88 s) a text caret blinks at the top of the F\* card.
- s1 (8.80 s): on "bag," (9.92 s) a small garment bag drops onto the track at the walker's position; on "forward" (11.68 s) the caret types `i <-- choose_fwd i32 true 0 0;` in blue; on "binding" (12.84 s) its `i` underlines.
- s2 (14.40 s): the walker moves on; on "checked" (17.04 s) the caret types `z <-- i32_add i 1;`.
- s3 (18.56 s): on "opened," (19.68 s) the bag on the track unzips; on "backward" (21.44 s) the caret types `(x0, y0) <-- choose_back i32 true 0 0 z;` in magenta. On "original" (23.04 s) `true 0 0` underlines; on "back." (25.52 s) the final `z` underlines. On "lazily," (27.52 s) a dotted marker slides from the bag's point along the track to where the assert stands, *opened only when needed*.

**S7.2: Types, matches, and the callee's side**
- Types barely change: `&mut T`, `&T` and `Box<T>` all become `T`.
- A `match` on a value whose constructor is already known produces no match; on an unknown it produces a real `match`, with the fresh names as pattern variables.
- Backward functions are made the same way, by running each function's own body with `ret` coming back from the caller's side. For `choose`, `ret` lands where `x`'s borrow was, `y` comes back unchanged, and the bag closes holding `(ret, y)`.
- In 2022, code after an `if` or `match` was copied into each branch; the authors called merging the branches back a well-understood problem, to be solved later.

*Voiceover (recorded, F24, 50.48 s; cues s1 10.64 · s2 20.96 · s3 38.32):*
> The types barely change. A mutable borrow of T becomes T. A shared borrow of T becomes T. And a box of T becomes T. {s1} A match on a value whose constructor is already known produces no match at all. On an unknown, it produces a real match, with the fresh names as pattern variables. {s2} And the backward functions? Aeneas makes them the same way, by running each function's own body, with ret coming back in from the caller's side. For choose, ret lands where x's borrow was, y comes back unchanged, and the bag closes holding ret and y. {s3} One limitation in 2022: the code after an if or a match was copied into each branch. The authors call merging the branches back together a well-understood problem, to be solved later.

*Animation, slide S7-2 · Types, matches, and the callee's side*
- **The device: wrappers taken off the type, and set aside.** On "change." (1.12 s) a three-row table sets top-left. On "mutable" (2.44 s) row 1 shows `&mut T` (orange); on "becomes" (3.76 s) the `&mut ` part slides off to the right onto a small pile and `T` stays, slate. On "shared" (5.44 s) row 2, `&T`: the `&` slides off. On "box" (8.32 s) row 3, `Box<T>`: the `Box<` and `>` slide off together. The pile stays dim.
- s1 (10.64 s): on "known" (13.04 s) a small `match` node with two arms sets on the right, one arm lit; the other arm folds away and the node collapses to its one arm, *no match*. On "unknown," (15.92 s) a second node keeps both arms: the F\* lines `match l with | ListNil -> … | ListCons x tl -> …`; on "names" (18.88 s) `x` and `tl` light, *fresh names as pattern variables*.
- s2 (20.96 s): on "backward" (21.36 s) a strip sets across the middle: `choose`'s body, true branch, run from the callee's side, with two slots *x* and *y*. On "ret" (27.12 s) a magenta `ret` comes in from the right; on "lands" (31.04 s) it drops into the *x* slot; on "unchanged," (34.20 s) the *y* slot brightens, untouched; on "closes" (35.56 s) the two slots close into `Return (ret, y)` in magenta.
- s3 (38.32 s): on "2022:" (39.36 s) a 2022 chip sets bottom-left. On "copied" (43.04 s) a small block *code after the `if`* duplicates into the two branches under it; on "merging" (45.76 s) a dashed arrow joins the two copies, captioned *later*.

---

## S8. Building it, and since then (~1.7 min) *[§5, pp. 23–25; since then: current Aeneas material at 7d2dc39]*

**S8.1: Charon and Aeneas**
- Charon, a plugin for the Rust compiler, turns MIR into LLBC, sorting definitions and grouping mutually recursive ones, and writes the result to a file; it's meant to be reused by other tools. *(9.5k lines of Rust, 2022)*
- Aeneas, written in OCaml, reads that file. One interpreter, two modes: concrete runs a closed program to its value; symbolic produces the translation and acts as a borrow checker of its own. *(13.5k lines of OCaml, 2022)*
- The tool is trusted, not proven correct; but after every rule it checks a long list of invariants (well typed, borrows consistent, and so on).

*Voiceover (recorded, F25, 46.16 s; cues s1 18.40 · s2 34.80):*
> The implementation has two parts. Charon is a plugin for the Rust compiler. It turns the compiler's M-I-R into L-L-B-C, sorting the definitions and grouping mutually recursive ones, and writes the result to a file. It's meant to be reused by other tools too. {s1} Aeneas, written in O-Caml, reads that file. It has one interpreter, with two modes. The concrete mode runs a closed program to its value. The symbolic mode produces the translation, and along the way, it acts as a borrow checker of its own. {s2} The tool is trusted, not proven correct. But after every single rule, it checks a long list of invariants: the environment is well typed, the borrows are consistent, and so on.

*Animation, slide S8-1 · Charon and Aeneas*
- **The device: the pipeline, with the interpreter forking into two lanes.** On "parts." (1.60 s) a strip draws across the upper half: an orange `lib.rs` card on the left. On "Charon" (2.64 s) a box sets next, *Charon · a Rust compiler plugin*, with a small dim *9.5k lines of Rust* and a 2022 chip. On "M-I-R" (6.80 s) a token `MIR` enters it; on "L-L-B-C," (8.08 s) a sky token `LLBC` leaves. On "grouping" (11.04 s) inside the box, small definition squares sort into a row and two of them close into a bracket, *mutually recursive*. On "file." (14.60 s) a sky file card `.llbc` sets after the box; on "reused" (15.92 s) a dashed arrow from it leaves downwards, *other tools*.
- s1 (18.40 s): on "Aeneas," (18.40 s) a box sets after the file, *Aeneas · OCaml*, with *13.5k lines* and a 2022 chip; on "reads" (20.48 s) the file slides into it. On "two" (23.44 s) the strip forks after the box into two lanes. On "concrete" (24.72 s) the upper lane, *concrete: runs a closed program to its value*; on "symbolic" (28.16 s) the lower, *symbolic: writes the translation*, which ends in an F\* card titled *as in 2022*; on "checker" (33.20 s) a second line on the lower lane, *and checks borrows on the way*.
- s2 (34.80 s): on "trusted," (35.44 s) a caption under the strip, *trusted, not proven correct*. On "every" (38.40 s) small rule ticks appear along the symbolic lane, one after another, each followed by a tiny cream inspection tag pinned to it; on "typed," (43.12 s) one tag enlarges to read *environment well typed*; on "consistent," (44.72 s) another, *borrows consistent*.

**S8.2: No annotations in the Rust**
- Aeneas asks for no annotations in the Rust code. Three mechanisms connect the generated code to your own proofs instead.
- Recursive functions: the output refers to a termination lemma, proved in a separate file you maintain.
- Opaque modules: their functions are only declared, and you write lemmas about how they behave; external dependencies are handled the same way.
- Input and output: the generated code can run in a monad that combines the outside world with failure.

*Voiceover (recorded, F26, 31.84 s; cues s1 8.08 · s2 15.36 · s3 25.28):*
> Aeneas asks for no annotations in the Rust code. Instead, three mechanisms connect the generated code to your own proofs. {s1} For recursive functions, the output refers to a termination lemma, which you prove in a separate file that you maintain. {s2} Modules can be marked opaque. Their functions are then only declared, and you write lemmas about how they behave. External dependencies are handled the same way. {s3} And for input and output, the generated code can run in a monad that combines the outside world with failure.

*Animation, slide S8-2 · No annotations in the Rust*
- **The device: instructions pinned to the ticket, never sewn into the garment.** On "annotations" (1.36 s) the Rust card for `list_nth_mut` (S3-1's code) sets in on the left, untouched, with a small cream label *no annotations*. On "mechanisms" (4.48 s) a cream ticket hangs from the card's corner on a string, with three blank instruction lines.
- s1 (8.08 s): on "termination" (11.12 s) line 1 fills, *termination: a lemma*; on "separate" (13.12 s) a small file icon sets beside it, *your own file*, joined by a dashed line.
- s2 (15.36 s): on "opaque." (16.56 s) line 2 fills, *opaque module: functions only declared*; on "lemmas" (20.32 s) a second file icon, *your lemmas about them*; on "External" (22.40 s) a small chip under the line, *external dependencies too*.
- s3 (25.28 s): on "input" (25.80 s) line 3 fills, *input and output*; on "monad" (28.56 s) a small chip, *a monad: the outside world + failure*. The Rust card has not moved or changed.

**S8.3: Since then** *(today)*
- That's Aeneas as it was in 2022; several of those limits have since been lifted.
- The main backend today is Lean, not F\*. Loops are supported: each becomes an auxiliary loop function. Traits are supported and become type classes.
- The forward and backward functions now come out as one function that returns the value together with a backward closure: `Result (T × (T → …))`. Still the same lens: a get, and a set.

*Voiceover (recorded, F27, 26.80 s; cues s1 5.92 · s2 9.36 · s3 13.52 · s4 16.80):*
> That's Aeneas as it was in 2022. Several of those limits have since been lifted. {s1} The main backend today is Lean, not F-star. {s2} Loops are supported: each one becomes an auxiliary loop function. {s3} Traits are supported too, and become type classes. {s4} And the forward and backward functions now come out as one function, which returns the value together with a backward closure. It's still the same lens: a get, and a set.

*Animation, slide S8-3 · Since then*
- On "2022." (1.68 s) a two-column card sets in, headed *2022* (slate) and *today* (green); its four rows are blank stubs, each a ticket with a perforation down the middle. On "lifted." (4.96 s) a dim caption, *since then*.
- **The device: the 2022 half of each ticket torn off, today's half kept.** s1 (5.92 s): on "Lean," (7.52 s) row 1 prints *F\** on its left half and *Lean* on its right; the left half tears off and drops, leaving a faint *2022: F\** above. At the same moment the end of S8-1's pipeline (callback) shows in miniature above the card, its last card relabelling *F\** ⇒ *Lean*.
- s2 (9.36 s): on "Loops" (9.36 s) row 2: *no loops* | *each loop ⇒ an auxiliary `_loop` function*; the left half tears off. s3 (13.52 s): on "Traits" (13.52 s) row 3: *no traits* | *type classes*; torn the same way.
- s4 (16.80 s): on "one" (19.44 s) row 4: `_fwd` + `_back` | *one function: the value and a backward closure*, torn. On "closure." (22.72 s) a small Lean card under the table, *today · Lean*, shows the type shape `Result (T × (T → …))`. On "lens:" (24.52 s) a small icon of S2-5's garment lifted and hung back (callback); on "get," (25.52 s) the first `T` lights blue; on "set." (26.24 s) `(T → …)` lights magenta.

---

## S9. What it bought them (~2.5 min) *[§6, §7, Table 1, pp. 25–29]*

**S9.1: A verified hash table**
- The main case study: a resizing hash table with insert, get, get-mut and remove, each bucket a linked list; 201 lines of Rust, proved to behave like a map.
- The insert lemma: insert fails only if the key is new and the table already holds the maximum number of entries (`usize_max`).
- Otherwise the invariant still holds, the key maps to the value, every other key is unchanged, and the size goes up by one exactly when the key was new.
- Most of the work was about resizing and overflow, not memory.

*Voiceover (recorded, F28, 39.68 s; cues s1 16.32 · s2 25.04 · s3 31.68):*
> Now the payoff. The main case study is a hash table: resizing, with insert, get, get-mut and remove, where each bucket is a linked list. It's two hundred and one lines of Rust, and they proved that it behaves like a map. {s1} Here's what the insert lemma says. Insert fails only if the key is new, and the table already holds the maximum number of entries. {s2} Otherwise, the invariant still holds, the key maps to the value, and every other key is unchanged. {s3} And the size goes up by one, exactly when the key was new. Most of the work was about resizing and overflow, not memory.

*Animation, slide S9-1 · A verified hash table*
- **The device: the numbered ticket rack as a hash table.** On "hash" (3.12 s) a rack of five numbered slots sets in on the left (*illustration*), each slot holding a short chain of cream tickets with amber keys. On "resizing," (4.68 s) the rack doubles to ten slots and the tickets re-sort into their new slots. On "insert," (5.60 s) "get," (6.48 s) "get-mut" (7.24 s) and "remove," (8.28 s) four small operation chips set above the rack one by one. On "two" (11.76 s) a chip *201 lines of Rust*; on "map." (15.44 s) a caption, *behaves like a map*.
- s1 (16.32 s): on "lemma" (17.52 s) a gold card *insert* sets on the right with four empty clause lines. On "fails" (19.28 s) clause 1 fills, red-edged: *`Fail` only if the key is new and the size is already `usize_max`*.
- s2 (25.04 s): on "invariant" (25.92 s) clause 2, *the invariant still holds*; on "maps" (28.00 s) *key ↦ value*; on "unchanged." (30.48 s) *every other key unchanged*.
- s3 (31.68 s): on "size" (31.92 s) clause 3, *size + 1 exactly when the key was new*; on "overflow," (37.92 s) a small chip under the card, *resizing and overflow*; on "memory." (39.04 s) a second chip, *not memory*, dim.

**S9.2: Four person-days**
- The proofs took 4 person-days. To the authors' knowledge it was the first verified hash table in Rust, so there was no direct comparison; they asked other experts.
- VST (for C): students, about three days, but that table doesn't resize. CFML: about a week, and that code was OCaml, a higher-level language. Low\*: a map built on an association list, several weeks.
- Estimates, not a controlled study; but the gap is large.

*Voiceover (recorded, F29, 35.68 s; cues s1 12.00 · s2 19.68 · s3 26.32):*
> The proofs took four person-days. To the authors' knowledge, it was the first verified hash table in Rust, so there's no direct comparison. Instead, they asked other experts. {s1} Students can verify a hash table in V-S-T, for C, in about three days, but that table doesn't resize. {s2} One verified with C-F-M-L took about a week, and that code was in O-Caml, a higher-level language. {s3} And a map built on an association list, in Low-star, took several weeks. These are estimates, not a controlled study. But the gap is large.

*Animation, slide S9-2 · Four person-days*
- **The device: a ready-by calendar, one row of working days per job.** On "four" (0.96 s) a calendar strip sets in, its top row filling four day squares green: *Aeneas · a resizing Rust table · 4 person-days*. On "first" (4.40 s) a small chip, *first verified hash table in Rust*. On "experts." (10.80 s) three empty rows open under it.
- s1 (12.00 s): on "V-S-T," (14.08 s) row 2 fills about three grey squares, *VST · C · students*; on "resize." (18.40 s) a tag on it, *no resizing*.
- s2 (19.68 s): on "C-F-M-L" (20.72 s) row 3 fills about five grey squares, *CFML · OCaml · about a week*.
- s3 (26.32 s): on "Low-star," (28.88 s) row 4 fills grey squares that run off the right edge, fading, *Low\* · association list · several weeks*. On "estimates," (31.52 s) a caption, *estimates, not a controlled study*; on "large." (34.88 s) a bracket spans from the end of row 1 to the fading end of row 4.

**S9.3: Proofs from the outside; a borrow checker ahead of its time**
- Because the output is a pure program, you prove lemmas about existing functions from the outside, instead of threading assertions and ghost code through the program; the proof can even split cases the code doesn't, like whether a key was already present.
- The semantics turned out more general than the compiler: `get_suffix_at_x` returns the whole list in one branch after borrowing into it. The borrow checker (2022) rejects it; Polonius, a rewrite of the borrow checker then in progress, accepts it; so does Aeneas, with no special effort.
- Code: under Running examples.

*Voiceover (recorded, F30, 36.00 s; cues s1 18.48):*
> Part of the gain is the style of proof. Because the output is a pure program, you prove lemmas about existing functions, from the outside. You don't thread assertions and ghost code through the program. The proof can even split cases the code doesn't, like whether a key was already present. {s1} And the semantics turned out more general than the compiler. This function returns the whole list in one branch, after borrowing into it. The borrow checker rejects it. Polonius, a rewrite of the borrow checker that was in progress, accepts it. And so does Aeneas, with no special effort.

*Animation, slide S9-3 · Proofs from the outside; a borrow checker ahead of its time*
- **The device: a lemma pinned to the outside, against a thread run through the inside.** On "style" (1.28 s) a code card sets in on the left (*illustration*, `insert` as four grey lines). On "outside." (8.24 s) a green lemma card sets to its right, pinned to the code card's edge by a short pin line. On "thread" (9.84 s) a grey thread weaves in and out through the code lines, then fades, *not this*. On "split" (13.84 s) the lemma card splits into two, *key present* and *key absent*, while the code card keeps its four lines unbranched.
- s1 (18.48 s): the two cards slide up and shrink. On "general" (20.24 s) a caption, *more general than the compiler*; on "function" (22.32 s) the Rust card for `get_suffix_at_x` sets in (5 lines, size 14). On "whole" (23.36 s) both `ls` returns light orange; on "borrowing" (25.36 s) the `Cons(hd, tl)` pattern underlines. On "rejects" (27.60 s) a pill *the borrow checker* with a 2022 chip and a red ✗; on "Polonius," (28.72 s) a pill *Polonius · in progress* with a green ✓; on "Aeneas," (33.84 s) a pill *Aeneas* with a green ✓.

**S9.4: Where Aeneas sat**
- Among the tools for safe Rust (in 2022): Electrolysis, its closest relative, also translated Rust into pure code for Lean, but could return borrows only in very restricted cases. Creusot and Prusti handled loops and traits, but worked with annotations inside the code and produced no executable program.
- Aeneas's stance: safe Rust only, proofs from the outside, an executable translation. Its two 2022 gaps, loops and traits, were engineering, and have since been filled.
- For unsafe code, it points to RustBelt, as a complement rather than a rival.

*Voiceover (recorded, F31, 41.28 s; cues s1 22.96 · s2 36.32):*
> Here's where Aeneas sat among the other tools for safe Rust. Electrolysis, its closest relative, also translated Rust into pure code for Lean, but it could return borrows only in very restricted cases. Kreu-zo and Prusti handled loops and traits, but worked with annotations inside the code, and produced no executable program. {s1} Aeneas's stance: safe Rust only, proofs from the outside, and an executable translation. Its two gaps in 2022, loops and traits, were engineering, and they've since been filled. {s2} For unsafe code, it points to RustBelt, as a complement rather than a rival.

*Animation, slide S9-4 · Where Aeneas sat*
- **The device: a comparison table whose dated dashes are written over.** On "tools" (2.00 s) a table's header sets across the top, with a 2022 chip: *returns borrows · loops · closures, traits · extrinsic · executable*. On "Electrolysis," (3.92 s) its row fills: `–` `✓` `✓` `✓` `✓`; on "Lean," (9.36 s) a small chip on the row, *to Lean*; on "restricted" (12.56 s) its returns-borrows `–` takes a tag, *very restricted cases*. On "Kreu-zo" (14.32 s) the Creusot row; on "Prusti" (15.12 s) the Prusti row, both `✓` `✓` `✓` `–` `–`. On "annotations" (18.44 s) both extrinsic `–` light; on "executable" (20.96 s) both executable `–` light.
- s1 (22.96 s): on "stance:" (23.52 s) the Aeneas row sets in on top, highlighted: `✓` `–` `–` `✓` `✓`. On "safe" (24.56 s) a chip *safe Rust only*; on "proofs" (26.00 s) its extrinsic ✓ brightens; on "executable" (27.68 s) its executable ✓. On "2022," (30.80 s) its two dashes take small 2022 chips; on "filled." (35.36 s) a green *since then ✓* is written over each, the 2022 dash left faint underneath.
- s2 (36.32 s): on "RustBelt," (38.16 s) a separate card sets to the right of the table, *unsafe Rust: RustBelt*; on "complement" (39.36 s) a bracket joins it to the table, *a complement, not a rival*.

---

## S10. Outro (~0.5 min)

**S10.1: Forward when you borrow, back when you're done**
- In safe Rust, references don't change what a program means. So track ownership with values and loans, not addresses.
- At a call, put what the callee borrowed into a bag, one per region. Translate: the call is a forward function; opening the bag, when the borrow ends, is a backward function.
- What's left is a pure program you can run and prove things about, with no memory in sight. Forward when you borrow; back when you're done.

*Voiceover (recorded, F32, 32.16 s; cues s1 7.04 · s2 11.20 · s3 16.08 · s4 23.44):*
> So here's the idea in four steps. In safe Rust, references don't change what a program means. {s1} So track ownership with values and loans, not addresses. {s2} At a call, put what the callee borrowed into a bag, one per region. {s3} And translate: the call is a forward function, and opening the bag, when the borrow ends, is a backward function. {s4} What's left is a pure program that you can run, and prove things about, with no memory in sight. Forward when you borrow. Back when you're done.

*Animation, slide S10-1 · Forward when you borrow, back when you're done*
- **The device: S0-3's four tickets on the rail, each now filled with what it stood for (callback).** On "steps." (1.68 s) the rail draws across the middle with four blank cream tickets. On "references" (4.24 s) ticket 1 fills, *references don't change what a program means*.
- s1 (7.04 s): on "loans," (9.04 s) ticket 2 fills, *values and loans, not addresses*, with a tiny stub `loan ℓ` (callback of S4-2).
- s2 (11.20 s): on "bag," (13.92 s) ticket 3 fills, *a call is a bag of borrows, one per region*, with a tiny garment bag (callback of S6-2).
- s3 (16.08 s): on "forward" (18.16 s) ticket 4 fills its first line in blue, *the call: a forward function*; on "backward" (22.08 s) its second in magenta, *opening the bag: a backward function*.
- s4 (23.44 s): on "pure" (24.40 s) a green line sets under the rail, *a pure program you can run, and prove things about*. On "Forward" (29.44 s) S2-2's timeline (callback) draws beneath it with its blue forward arrow, and the title *Forward and Back* sets above; on "Back" (30.96 s) the magenta backward arrow draws; on "done." (31.52 s) everything settles, and nothing moves after.

---

## Appendix A: Facts and corrections

**A.1 Corrections to the source** (from the old outline's check notes; read, not run). Those that bear on screen:
1. **`ref_incr`, not "incr".** The paper's prose (§2, p. 4) says "the incr function" for the function its code names `ref_incr`. The screen and the voice say `ref_incr` ("ref incr").
2. **The list in `test_nth_fwd`.** The paper writes `ListCons (1, ListCons (2, ListConst (3, ListNil)))` (p. 7): `ListConst` is a typo, and the constructors are declared curried (`ListCons : t -> list_t t -> list_t t`). The screen writes `ListCons 1 (ListCons 2 (ListCons 3 ListNil))` (S3-3's reminder line).
3. **`i32`, not `uint32`, in the walkthrough.** The paper's §4.1 walkthrough types `x`, `y` and `pz` as `uint32`, but `test_choose` declares them `i32`. S6-2 and S6-3 keep `i32` (the values are drawn as `0`, σ, σ′, σx, σy; no type is written that could contradict it).
4. **`r`, not `o_ref`.** In the paper's `Option` example the comments call the new borrow `o_ref` while the code names it `r`. The video does not show that example: S6-1 uses its own *sketch* (`fn f(mut o: Option<i32>)`), so neither name appears.
5. **Line counts.** The introduction's 10,000 lines of Rust and 14,000 of OCaml are §5's 9.5 kLoC (Charon) and 13.5 kLoC (Aeneas), rounded up. S8-1 shows §5's figures, dated 2022.

**A.2 Check notes that bear on screen:**
- **The F\* code is the paper's, line for line,** with the corrections above. The old deck cut `ref_incr_fwd` down to `i32_add x 1` and wrote `test_incr` with `<--`; the remake shows the paper's own `match` forms (p. 5), whose `Fail` / `Return` arms S1-1 needs anyway (Appendix D).
- **`swap`'s type.** The paper writes it in LLBC's types, `(&α mut uint32, &β mut uint32)` (p. 18); the screen writes it in Rust syntax with `u32`, as the old deck did. Not a correction: the same type in the notation the rest of the screen uses.
- **LLBC syntax.** The three LLBC lines in S4-1 (`y := copy x.0`, `px := &mut x`, `w := move v`) follow the paper's grammar (p. 10: `p := rv`, `move p`, `copy p`, `&mut p`).
- **Table 1** (p. 25), cut to five of its nine columns: Aeneas ✓ (general borrows) ✓ (return borrows) – (loops) – (closures, traits) ✓ ✓ ✓ ✓ ✓; Electrolysis – – ✓ ✓ ✓ – ✓ ✓ ✓; Creusot and Prusti ✓ ✓ ✓ ✓ – – – – –. S9-4 shows returns borrows, loops, closures/traits, extrinsic and executable. Electrolysis's "–" for returning borrows is the paper's "very restricted subset", which the voice says as "very restricted cases".
- **The insert lemma** (p. 26): `Fail` only if `None? (find_s self key)` and `size_s self = usize_max`; on `Return hm'`: invariant preserved, `find_s hm' key == Some value`, other bindings unchanged, size + 1 iff the key was new. S9-1 shows it as four plain clauses.
- **Effort** (p. 26): 4 person-days for 201 LoC without blanks and comments. VST: students, three days, non-resizing. CFML: a week, OCaml. Low\*: an associative-list map, several weeks (from a paper, not an interview). S9-2's day squares are approximate (*about*), drawn as the voice says them.
- **`get_suffix_at_x`** (p. 27) is the paper's code, re-indented. The paper says Polonius accepts it and the then-current borrow checker does not; the screen dates that verdict 2022.
- **The lift** (p. 1): "yet another crash of his building's elevator's firmware" and "21 flights of stairs". The floor indicator is an *illustration*.
- **Nothing on screen claims a soundness proof;** the paper lists one as future work, and S8-1 says *trusted, not proven correct*, as the voice does.

**A.3 Dated in 2022** (shown with a 2022 chip; "since then" from the current Aeneas material at commit 7d2dc39, Overview §1, §2, §6, Proof Strategies §2.4):
- **Backend:** F\* then (every F\* card is titled *as in 2022*); Lean now, the main backend (S8-3).
- **Loops:** unsupported by the symbolic semantics then (S6-4); now each becomes an auxiliary `_loop` function (S8-3).
- **Traits:** not supported then (S9-4); now they become type classes (S8-3).
- **Separate `_fwd` and `_back` functions** then (S2-3); now one function returning the value plus a backward closure, `Result (T × (T → …))` (S8-3).
- **Branches** copied into each branch then (S7-2); the screen says only *later*, as the voice does.
- **Limits of the symbolic semantics** (S6-4), **line counts** (S8-1), **the Polonius verdict** (S9-3) and **Table 1** (S9-4) are dated 2022 and not updated beyond what the voice says ("they've since been filled", F31).

**A.4 Illustrations, not from the source,** each labelled where it could be mistaken for data: the floor indicator and floor counter, the wrong output line (S0-1); the C and Rust `incr` and the obligation slabs (S0-2); the tagged program card and the road-map tickets (S0-3); the evaluation steps (S1-2); the counter-top edge (S2-1); the timeline's tokens and bubble (S2-2); the flow diagram and its reflection (S2-3); the return slip (S2-4); the rail with two garments (S2-5); the hangers hooked through hangers (S3-1); the three levels (S3-2); the itemised slip (S3-3); the care labels and the address column (S4-1); the rail, tickets, stubs, ticket roll, tags, tree and hasps throughout S4–S6; the refused cards and `x = 5` (S5-1); the shortened program, the bell, the carbon copy and the reserved tag (S5-2); the `Option` sketch and silhouettes (S6-1); the garment bags (S6-2–S6-4, S7-1); the caret and walker (S7-1); the pile of wrappers and the callee strip (S7-2); the definition squares and inspection tags (S8-1); the pinned instruction ticket (S8-2); the torn tickets (S8-3); the ticket rack and the lemma card (S9-1); the calendar (S9-2); the pinned lemma and the thread (S9-3).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied `ref incr`, `test incr`, `list-nth-mut`, `L-L-B-C`, `M-I-R`, `i-thirty-two`, `O-Caml`, `Hoar's` and `Kreu-zo`; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `ref_incr`, `test_incr` | "ref incr", "test incr" | F04 |
| `list_nth_mut` | "list-nth-mut" | F11 |
| `list_nth_mut_back` | "list-nth-mut-back" | F13 |
| `choose_fwd`, `choose_back` | "choose forward", "choose back" | F08, F09 |
| LLBC | "L-L-B-C" (once "Low-Level Borrow Calculus") | F14, F25 |
| MIR | "M-I-R" | F14, F25 |
| `i32` | "i-thirty-two" | F04 |
| OCaml | "O-Caml" | F25, F29 |
| Hoare's | "Hoar's" | F01 |
| Creusot | "Kreu-zo" | F31 |
| F\* | "F-star" | F05, F27 |
| Low\* | "Low-star" | F29 |
| VST, CFML | "V-S-T", "C-F-M-L" | F29 |
| `'a` | "tick a" | F06–F08 |
| ρ, α, β | "rho", "alpha", "beta" | F20, F22 |
| ℓ, ℓ′ | "L", "L-prime" | F15, F16 |
| σ, σ′, σx, σy | "sigma", "sigma-prime", "sigma-x", "sigma-y" | F19–F21 |
| ⊥ | "a bottom symbol" | F18 |
| `px`, `ppx`, `px1`, `px2`, `pz` | as letters and digits | F15–F17, F20, F21 |
| `get_mut` | "get-mut" | F28 |
| 2006, 21, 201 | "two thousand and six", "twenty-one", "two hundred and one" | F01, F28 |
| 2022 | written as digits ("2022"), read by the voice as a year | F02, F22, F24, F27, F31 |

## Appendix C: Build plan

A Remotion project in `products/forward-and-back/video/`, from the Aeneas kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/step-until-stuck/video/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`, `H`), `src/palette.ts` (`P`, `monoStack`) unchanged, `src/lean.tsx` (`paintLean`, `paintRust`, `CodeLine`, `CodePanel`), `src/lib.tsx` (`Tbl`, `Flow`, `Code`, `Bul`), `src/chrome.tsx`, `src/motifs.tsx` (`Fx`, `Illus`, `Lab`, `Cells`), `src/Main.tsx`/`Root.tsx`/`index.ts`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`, `timing.mjs`). `GoalView.tsx`, `Board.tsx` and the spec table are not used in this video; leave them out of the build. Add this video's colours in a separate `colors.ts` (the shared `palette.ts` stays as it is): `fwd` #5b9dff (= `C.blue`), `back` #f06bd8, `llbc` #66d9ff, `paper` #efe3c8, `sym` #b3bdd8 italic. Add a `paintFstar` beside `paintLean` (F\* keywords `let`, `rec`, `match`, `with`, `if`, `then`, `else`, `not`; `Return` green, `Fail` red; types slate; numerals amber). Write `counter.tsx` for the recurring elements: the rail (hangers with neck tags; garment, stub, ticket, tag, `⊥` and silhouette contents, each with `at` times), the garment bag (contents list, `open` time), the timeline (marks, arrows, a `scroll` window for S2-2), and the 2022 / today chips. The countdown ring is the kit's `Ring`.
2. **Audio.** Copy `deck/audio/F01.mp3 … F32.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 32 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run** (`tools/tts.mjs` is not copied). Scene ids are `F01 … F32`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'22.96s'`, the word's start as written in this outline); a helper `at('gone.', 22.96)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F09 and F13 each have one 4.0 s gap (at 8.12 s and 10.61 s, 3.997 s long). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and to its element only: `zigzag` (S0-1, the floor indicator, 3.60–4.80 s), `pixelDissolve` (S1-1, the lifted parameter's `&mut ` only, 22.96–24.40 s), `uvTranslate` (S2-2, the timeline strip's tick texture, 4.48–8.96 s forward and 17.76–22.56 s backward), `mirror` (S2-3, the small flow diagram, 22.32–24.40 s), `cylinder` (S4-2, the ticket roll, 12.96–14.40 s), `shadowsHighlights` (S6-3, the two returned tickets' σs, 15.04–19.60 s). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `uvTranslate` needs a texture that tiles seamlessly in x, and its offset driven by frame (positive, then negative) rather than a fixed speed; `mirror` should reflect about the diagram's vertical centre line, with the magenta relabel drawn as plain DOM after the effect window; `cylinder` wraps the ticket strip around the roll's axis, with the roll's rotation driving the wrap offset; `pixelDissolve` needs the `&mut ` run on its own layer so that `x: i32` stays crisp; `shadowsHighlights` should lower shadows only (no highlight lift), and the later brightening of σx in S6-3 is a plain colour change, not the effect. Test each on a full-size still before building the scene round it.
6. **Fonts.** Check JetBrains Mono for ℓ, σ, ρ, α, β, ⊥, ↦, ′, −∗ and `×`, `→` (S8-3); anything missing is drawn in Figtree (the semantics' symbols are in Figtree by default anyway) or through `monoStack`'s fallbacks.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, every dated thing carrying its 2022 chip, no people or hands drawn); then render to `out/forward-and-back.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 20:01.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Forward and Back*, the old deck's title, kept: the recorded voice ends on "Forward when you borrow. Back when you're done." (F32), and F07 names "the forward direction" and "the backward direction". The old outline's alternatives (*Borrowed and Given Back*, *Values, Not Memory*) are dropped.
- **Recorded lines that break a rule:** none.
  - "A 2022 paper by Son Ho and Jonathan Protzenko" (F02), "the paper's central claim" (F03), "the paper defines" (F14) and "the authors" (F03, F24, F29): the paper is the video's subject, named as what it explains, not as a series reference or a pointer elsewhere. Left as recorded; the screen does the same, once, on S0-2's chip and under S0-3's title.
  - People: the voice names Graydon Hoare (F01) and the two authors (F02). No one else is named; the experts and students of F29 stay anonymous.
  - "We'll see the idea on three small examples first. Then …" (F03) is a road map of this video, not a forward reference outside it.
  - "to be solved later" (F24) is the paper's own forward-looking remark, stated as recorded; the screen shows *later* without a date and without claiming it was done.
- **The old outline's open decisions, settled:**
  - Final title: *Forward and Back* (above).
  - §6 kept as its own section (S5, two slides): F17 and F18 are recorded as their own frames, and the voice's "together they act as a borrow checker" is S5's title.
  - 2022 code stays in F\*, titled *as in 2022*, as the voice says "The F-star prover" (F05) and shows F\*-shaped code throughout; today's Lean shape appears only as a type in S8-3, as in the old deck.
- **On screen versus the old reveal.js deck:**
  - **F\* code:** the paper's own `ref_incr_fwd` and `test_incr` (with `match`), instead of the deck's cut-down `i32_add x 1` and `<--` form: code on screen is real, and the paper's exact text is the most faithful form of it. Nothing else in the F\* changes.
  - **Title card:** the deck's affiliations (Inria, Microsoft Research) are dropped; the names stay, as the voice says them.
  - **S0-1:** the deck's staircase of 21 dim steps becomes a plain floor counter (a staircase is an earlier video's signature device); the lift's *ERR* display keeps its meaning, now through `zigzag`.
  - **S0-2:** the deck's stack of obligation cards becomes slabs landing on a plinth, the gold one last; the three grey slabs leave tagged *the borrow checker*.
  - **S2-1:** the deck's teal type card becomes the counter-top edge hiding `choose`'s body; nothing frosted (frosted glass is an earlier device).
  - **S2-2:** the deck's timeline is kept as recurring element 4, now with time scrolling (`uvTranslate`).
  - **S2-5:** the deck's magnifier ("get = forward") becomes a garment lifted off its hanger and hung back: a magnifier is an overused device, and the lift-and-hang is the dry cleaner's own get and put.
  - **S3-1:** the cons chain becomes hangers hooked through hangers; `Box` is the hook.
  - **S4–S6:** the deck's environment board becomes the rail: a value on a garment, a mutable borrow as a ticket torn from a roll whose stub the lender keeps, a shared loan as a tag of ticket numbers. The deck's colours (loan lilac, borrow blue) become the Aeneas palette's forward blue and this video's backward magenta.
  - **S5-1:** the three red crosses become cards refused at the counter. **S5-2:** the reorganisation is triggered by a counter bell (the assert asking for `x`).
  - **S6-2–S6-4:** the deck's gold bag `A(ρ)` becomes a cream garment bag; the fresh σx and σy are returned in shadow (`shadowsHighlights`), and the backward function's result brings one back to full colour.
  - **S8-3:** the deck's two-column card becomes tickets whose 2022 halves are torn off, the 2022 text left faint above, so 2022 versus today stays visible.
  - **S9-2:** the deck's horizontal effort bars become a calendar of working-day squares.
  - **S9-4:** the deck's Table 1 is kept, with the Aeneas row's 2022 dashes overwritten by *since then ✓* as the voice says "they've since been filled".
- **Section and slide names** follow `frames.js` (`SECTIONS` and each frame's `ti`).
- **Heavy effects.** All six were allotted to this video and none is used by another Aeneas video; each sits where its meaning is the slide's idea: `zigzag` the crash, `pixelDissolve` the reference gone, `uvTranslate` time running forward and back, `mirror` the backward function as the forward reversed, `cylinder` a fresh name off the roll, `shadowsHighlights` the unknowns nobody outside can see into.

- **Build deviations (Remotion build, 2026-12-10).**
  - Files: the colours, `paintFstar`, the counter pieces (rail, hanger, garment, ticket, bag, slip), the timeline and the 2022 / today chips all live in `video/src/motifs.tsx`; there is no separate `colors.ts` or `counter.tsx`.
  - `uvTranslate` (S2-2) does not wrap, so the strip's tick texture is a 25 px periodic pattern in an oversized `Fx` clipped by its parent, shifted by (frame-driven offset) mod 25: forward, then negative going back. The motion reads in the video but not in single stills.
  - `mirror` (S2-3): a fixed position of 0.5 showed nothing new mid-window, so the reflection line sweeps from 0.75 to 0.5 over the window; after it, a plain DOM mirrored copy crossfades to the magenta *ret → x* relabel.
  - `cylinder` (S4-2) wraps a ticket-strip texture on the roll only in its window; outside it the roll is plain CSS.
  - `shadowsHighlights` (S6-3) only darkens dark pixels, so the σ fields on the two returned tickets are dark insets and the effect is stacked twice (shadows from 0 to −1). The tickets fade in place inside the effect box instead of sliding out of the bag, so nothing is clipped.
  - S0-1 to S0-3: the layout sits lower (y 300–340) to clear the headline; S1-1 has no arrow from the lifted parameter; it closes up and slides under the F\* card.
  - S8-1: the pipeline is narrower (Charon 400 px, Aeneas 320 px) so the symbolic lane's text and the F\* card fit side by side.
  - S9-1: the rack holds seven keys (3, 8, 12, 17, 21, 26, 30); with five slots some slots hold two, and with ten each key has its own slot. The lemma card has four clause boxes (fail; invariant; key ↦ value + every other key; size).
  - S9-2: a small *working days, approximate* label sits over the calendar; the bracket runs under row 4, from the end of row 1's fourth day to the right edge, labelled *the gap is large*, with a gold mark at the end of row 1.
  - S9-3: after s1 the two cards shrink to half size towards the top right; `get_suffix_at_x` is shown at 24 px (the brief's code floor), and the three verdict pills stack under it on the left.
  - S9-4: *to Lean* and *safe Rust only* sit under their row names; the RustBelt card stands right of the table, and the caption sits right-aligned under it.
  - S10-1: no headline; the title *Forward and Back* sets above the rail on "Forward" (29.44 s); the callback timeline's arrows are labelled *forward when you borrow* and *back when you're done*.
  - Every label is at least 24 px and code at least 24 px (several 20–22 px labels from the first pass were raised).

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`, the old outline's section) | Source (paper section, pages) |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open (lift, Rust's goals, safe ≠ correct) | §1, p. 1 |
| F02 | S0.2 | 1 Cold open (memory obligations, the bet, ending borrows) | §1, pp. 1–3 |
| F03 | S0.3 | 1 Cold open (title, claim, road map) | §1, pp. 2–4 |
| F04 | S1.1 | 2 The idea (`ref_incr` ⇒ `ref_incr_fwd`, checked addition) | §2, pp. 4–5 |
| F05 | S1.2 | 2 The idea (`test_incr`, executable) | §2, p. 5 |
| F06 | S2.1 | 3 Returning a borrow (`choose`, the naive translation) | §2, p. 5 |
| F07 | S2.2 | 3 Returning a borrow (forward and back) | §2, pp. 5–6 |
| F08 | S2.3 | 3 Returning a borrow (`choose_fwd`, `choose_back`, the test) | §2, p. 6 |
| F09 | S2.4 | 3.pause Pause beat 1 | §2, p. 6 |
| F10 | S2.5 | 3 Returning a borrow (lens, modularity) | §2, pp. 6–7 |
| F11 | S3.1 | 4 Recursion (`List`, `list_nth_mut`, `Box`) | §2, p. 7 |
| F12 | S3.2 | 4 Recursion (`list_nth_mut_back`) | §2, pp. 7–8 |
| F13 | S3.3 | 4.pause Pause beat 2 | §2, pp. 7–8 |
| F14 | S4.1 | 5 LLBC (syntax, places, structured control, no addresses) | §3, §3.1, pp. 8–11 |
| F15 | S4.2 | 5 LLBC (mutable borrows move the value) | §3.2, pp. 11–12 |
| F16 | S4.3 | 5 LLBC (shared borrows, tree, no unsafe) | §3.2, pp. 11–12; §1, p. 3 |
| F17 | S5.1 | 6 Rules (what's forbidden) | §3.3, pp. 12–15 |
| F18 | S5.2 | 6 Rules (ending borrows lazily, ghost values, reserved borrows) | §3.3–§3.4, pp. 14–16 |
| F19 | S6.1 | 7 Region abstractions (symbolic values, match refinement) | §4, §4.1, pp. 16–17 |
| F20 | S6.2 | 7 Region abstractions (the bag at the call) | §4.1, pp. 17–18 |
| F21 | S6.3 | 7 Region abstractions (ending the bag, fresh values) | §4.1, p. 18 |
| F22 | S6.4 | 7 Region abstractions (several regions, magic wand, 2022 limits) | §4, p. 16; §4.1, pp. 18–19; §2, p. 6 |
| F23 | S7.1 | 8 From bags to code (forward walk, binds, backward calls) | §4.3, pp. 21–22 |
| F24 | S7.2 | 8 From bags to code (types, matches, callee side, merging) | §4.3, pp. 21–23 |
| F25 | S8.1 | 9 Building it (Charon, Aeneas, invariants) | §5, pp. 23–24 |
| F26 | S8.2 | 9 Building it (no annotations: termination, opaque, I/O) | §5, pp. 24–25 |
| F27 | S8.3 | 9 Since then (Lean, loops, traits, one function) | current Aeneas material at 7d2dc39 |
| F28 | S9.1 | 10 What it bought (hash table, insert lemma) | §6, pp. 25–26 |
| F29 | S9.2 | 10 What it bought (effort comparison) | §6, p. 26 |
| F30 | S9.3 | 10 What it bought (extrinsic proofs, Polonius) | §6, pp. 26–27 |
| F31 | S9.4 | 10 What it bought (Table 1, RustBelt) | Table 1, p. 25; §7, pp. 27–29 |
| F32 | S10.1 | 11 Outro | — |

Not used, as in the old outline: the full evaluation rules as inference rules (shown only as pictures); the paper's longer lazy-ending example (shortened, *for example*); the `Option` example's code (a sketch instead); the projectors of §4.2 beyond "split by region"; the I/O case study's serialisation lemmas; the B∊-tree; the future-work list beyond what the voice says.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust/F\* cards, the rail, the garment bag, the timeline, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a lift's floor indicator breaking; a floor counter to 21; two goal slots; safe beside wrong | `zigzag` |
| S0-2 | memory obligations landing on a plinth over the one that matters, then sliding out | — |
| S0-3 | a program card's tags dropping off to leave a pure function; four road-map tickets on the rail | — |
| S1-1 | `&mut` dissolving off the parameter onto F\*'s `(x : i32)`; `i32_add`'s two arms | `pixelDissolve` |
| S1-2 | threads from Rust lines to F\* lines, the borrow's thread fraying; the test evaluating in place | — |
| S2-1 | one thread through every `'a`; the counter-top edge hiding `choose`'s body | — |
| S2-2 | the timeline with time scrolling forward, then back; tokens into and out of the `'a` bubble | `uvTranslate` |
| S2-3 | the forward flow reflected into the backward one; a timeline pin on `choose_back` (callback S2-2) | `mirror` |
| S2-4 | a return slip filled in, line by line (pause ring) | — |
| S2-5 | a garment lifted off the rail and hung back, on either hook | — |
| S3-1 | hangers hooked through hangers; `Box` hooks becoming plain links | — |
| S3-2 | three recursion levels each putting their own cell back on the way out (callback S2-5) | — |
| S3-3 | an itemised slip totalling to the assert (pause ring) | — |
| S4-1 | care labels on every use; an address column struck out | — |
| S4-2 | a ticket torn from a roll: the borrow travels with the value, the stub stays | `cylinder` |
| S4-3 | a tag of loan numbers on a garment that never moves; a cycle that snaps | — |
| S5-1 | cards refused at the counter | — |
| S5-2 | the counter bell; the value going home and `⊥` left behind | — |
| S6-1 | a dashed silhouette filled in by a match; a hasp on the outer `Some` | — |
| S6-2 | the garment bag taking two tickets and giving out one stub | — |
| S6-3 | the bag unzipped into fresh unknowns in shadow, one lit by the backward function | `shadowsHighlights` |
| S6-4 | a signature cut by region and sorted into two bags; the wand | — |
| S7-1 | a caret writing F\* as a walker passes along the timeline (callback S2-2) | — |
| S7-2 | wrappers slid off types onto a pile; a match collapsing; the callee strip closing into `Return (ret, y)` | — |
| S8-1 | the pipeline forking into two lanes; inspection tags after every rule | — |
| S8-2 | instructions pinned to a ticket on the outside, the Rust untouched | — |
| S8-3 | tickets whose 2022 halves are torn off (callbacks S8-1, S2-5) | — |
| S9-1 | a numbered ticket rack as the hash table; the insert lemma's clauses | — |
| S9-2 | a ready-by calendar of working-day squares | — |
| S9-3 | a lemma pinned outside against a thread through the code; three verdict pills | — |
| S9-4 | a comparison table whose 2022 dashes are written over | — |
| S10-1 | the four road-map tickets filled in (callbacks S0-3, S4-2, S6-2, S2-2) | — |
