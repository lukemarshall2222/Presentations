# Down to Zero
### Recursion that must end, a solver that unfolds only so far, induction as recursion, and loops that carry their proof down to zero
*An explainer for "Recursion, loops and data" in the Verus guide, "Verus Tutorial and Reference" (`material/Verus-Tutorial.pdf`, PDF pp. 51–95). The text was read from the guide's Markdown source at verus-lang/verus commit 6b7d896 with every example file inlined: `products/verified-rust/source/sec2.md`. Every code sample and error message was checked with Verus 0.2026.12.05.6b7d896 and its bundled Z3 4.16.0 (84 small files; the results are in the Check notes of `products/verified-rust/OUTLINE.md`, Part 2, which this outline replaces for the rendered version).*

A rendered video (Remotion, 1920×1080) that reuses the recorded voiceover in `part2/deck/audio` (Clyde, `eleven_v4`, 37 frames, F01–F37) unchanged. Only the pictures are new.
- **It is standalone.** It assumes no other video. That includes the other eight videos made from the same guide; nothing on screen refers to them or to any series. The old deck's title card and end card read *Verified Rust · video 2 of 9*; here they read only *Down to Zero*. The one frame that restates contracts, modes, spec arithmetic and lemmas (S1.1) does so as a plain refresher, not as "as we saw". The recorded voiceover has no line that points at another video (Appendix D).
- **It never points at its source.** The screen never says "the guide", "the tutorial", "this chapter", a section title or a page number. Page tags like *[pp. 56–59]* are production notes only (PDF page numbers).
- **No people.** No authors, contributors or project history. The one personal name in the voiceover is *Ackermann's function*, the standard name of a function; it is shown only as the identifier `ackermann` (Appendix D).
- **Forward references are dropped.** Nothing on screen promises a later video. The outro's last idea (a `forall` is used only where the proof points) is stated as a fact, with no "next time".
- **Code is real.** Every code sample on screen is the one that was run, and every error is the one Verus 0.2026.12.05.6b7d896 prints, cut to its error line, caret line(s), any `failed …` label line and the results line. Where the source's text is out of date or wrong, the screen follows the checked code (Appendix A).
- **The voiceover is fixed.** Same 37 frames, same order, same text, same durations, same cue times. Each animation step below is timed by a recorded cue (`{s2}`) or by a word in the recording, quoted as it appears in the recording's `words` array, with its start time in seconds from the start of the frame. Nothing needs re-recording. Each slide's *Voiceover* block quotes `frames.js` verbatim with its `{sN}` cue marks; `<gap 4>` is set in backticks there only so that it shows in rendered Markdown. Cue and gap times are from `part2/deck/audio/FNN.js`.
- **Short gaps between scenes:** about 0.6 s, no end holds (the scene is the audio plus ~0.65 s). There are **three pause-and-try beats** (S4.4, S6.4 and S10.3), each with the 4-second countdown ring running through the recorded `<gap 4>` silence. Nothing else moves during a gap, and no text sits in the top-right corner while the ring is up.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: what the solver can unfold, what a fact covers, what a loop's wall lets through, what compiles away. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and callbacks named as callbacks (S4-5 replays S4-2's tags; S5-3 points back at S5-2's dominoes; S7-1 reuses S6-2's track; S7-2 reuses S6-5's wall; S12-1 reuses S11-1's shadow; S13-1 recalls four devices).
  - Where the recorded voiceover names a picture ("a staircase", "a row of dominoes", "a track with a checkpoint flag", "an odometer", "a ladder", "a closed box", "a wall", "zips"), the slide draws that picture, since the voice cannot change; each is drawn in a way of its own (Appendix D).
  - The old deck's generic red or green stamp is never a slide's main idea. Verdicts appear in the results strip (recurring element 3).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The heavy effects, each used once, for one meaning:
    - `pixelate`: the unfolded call the solver cannot see into, a closed box (S3-1);
    - `curves`: an invariant too weak (washed flat) or too strong (crushed dark) (S6-3);
    - `lines`: the hatched wall that seals a loop off from its function (S6-5);
    - `venetian-blinds`: everything the iterator will yield, visible up front (S7-3);
    - `zigzag`: the back-and-forth of two functions calling each other, narrowing to zero (S8-2);
    - `tile`: an infinite set, every multiple of ten, forever (S10-2);
    - `rain-fall`: compiling washes the ghost code away (S12-3).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`, `interpolateColors`, CSS transforms). No other heavy effect is used.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.20 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:30 of recorded speech (1230.2 s over 37 frames), plus ~0.65 s per scene: **about 20:54** (14 sections, 37 slides). |
| **Assumed audience** | A Rust programmer: comfortable with ownership, `struct`/`enum`, closures, iterators and `Vec`. Has written unit tests. Has never used a verifier, a proof assistant or an SMT solver. School algebra and basic logic (and, or, not, "for all") are enough mathematics. S1.1 restates the four things the video leans on. |
| **Thesis** | A recursive definition must end, so every recursive spec and proof function carries a `decreases` measure that falls toward a floor. The solver unfolds a recursive definition only as far as its fuel allows: enough fuel proves a fact about one value, but a fact about every n needs induction, and in Verus induction is a proof function that calls itself on something smaller. Recursive exec code passes facts down its call stack; code that adds before it recurses needs the missing fact from a lemma. A loop is a tail-recursive function in disguise, checked on its own with only its invariants, which must hold on entry, survive every lap and be enough at the exit. The same journey runs on data: mathematical `Seq`, `Set` and `Map`, a `Vec` seen through its view, and equality checked element by element. Then the ghost code erases, and what ships is the loop you would have written anyway. |
| **One-line answer** | Recursion must end, the solver unfolds only so far, induction is recursion, and a loop carries its proof in its invariant. |

**Terminology (say each once, when it first appears; all are in the recorded voiceover):**
- **Spec function:** a piece of mathematics, never run. **Recursive:** it calls itself. **Triangle numbers:** 0 + 1 + … + n.
- **Termination:** every call eventually stops. **`decreases` clause:** the expression, the **measure**, that every recursive call must lower by at least one without going below zero.
- **Inlining / unfolding:** replacing a call by its body. **Fuel:** how many nested unfoldings the solver may make for one call (default 1). **`reveal_with_fuel`:** raises it where it is needed.
- **Contract:** `requires` (what callers must promise) and `ensures` (what the function promises back). **Overflow:** a `u32` result that does not fit in 32 bits.
- **Lint:** a check that can be switched off. For exec code, termination is one; for spec and proof code it never is.
- **`old(sum)` / `final(sum)`:** the value behind a mutable reference going in and coming out.
- **Tail recursion:** doing the work before the recursive call.
- **Monotonic:** if i ≤ j then triangle(i) ≤ triangle(j). **Induction:** base case, induction step, induction hypothesis. **Lemma:** a proof function whose `ensures` is a fact.
- **Loop invariant:** a fact true before the first lap and after every lap. **Too weak / too strong.** **Loop isolation:** a loop is checked as if it were a separate function.
- **`invariant_except_break`**, **a loop's `ensures`**, **`for` loop**, **named iterator** with `index()` and `seq()`, **prophetic value** (known up front).
- **Lexicographic measure** (two numbers, read like an odometer). **Mutual recursion.**
- **`is`, `->`, `matches`** (variant tests and fields in specs). **`by(nonlinear_arith)`** (named only).
- **`Seq`, `Set`, `Map`, `ISet`:** mathematical collections, specs and proofs only. **Spec closure**, of type **`spec_fn`**.
- **Extensional equality** `=~=`: equal element by element.
- **View** `v@`: the `Seq` of a `Vec`'s values.
- **Ghost code:** spec and proof code, checked, then erased.

### Notation on screen
- **Code is the checked code,** at most about 14 lines on a slide except where the slide is about a whole function (`loop_triangle` S6.1, S6.4; `vec_sum` S12.2, S12.3), which gets a tall card. Every snippet is in Appendix A or the slide's bullets.
- **Error output is cut** to the error line, caret line(s), any `failed …` or `at this loop exit` label line, any `help` or `hint` line the voice mentions, and the results line (`verification results:: 2 verified, 1 errors`). Omitted lines are shown as `…`. No `note: verifying root module`, no `aborting` line.
- **Mono rules:** write 1/2, never ½; use ⇒ (not ⟹) for "becomes" in mono text. Verus's own `==>` (implication) and `<==>` are shown as typed. Underscores in identifiers are kept on screen (`rec_triangle`), though the voice reads them as spaces.
- **Numbers:** only the ones in the code and checks: `triangle(10) == 55`, fuel 11 (10 fails), `u32::MAX`, `1_000_000`, `4000000000, 4000000000, 7 ⇒ 8000000007`, `ackermann(2, 3) == 9`. Any other number on screen is marked *for example*.
- **Never more than ~3 lines of prose** on screen besides code and a diagram. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code. Cards `#1b1f27`, rounded.
- **Code modes have colours, everywhere** (the palette of the old decks, kept):
  - **exec** code (compiled and run): blue `#6aa9ff`;
  - **spec** code (mathematical statements, never run): lilac `#b39dff`;
  - **proof** and ghost code (checked, then erased): teal `#5ec4b6`;
  - keywords (`requires`, `ensures`, `invariant`, `decreases`, `proof`, `assert`, `forall`…) are teal.
- **Verdicts:** verified is green `#5fd99a` with a check; an error is red `#ff6b6b` with a cross; "can't say" is amber `#ffbf5e` with a "?".
- **What the solver is missing**, and gold highlights of a single line or fact, are gold `#ffbf5e`.
- **Slate** `#9aa3b5`: the solver and anything mechanical (the fuel gauge, the track, the counter wheels).
- **Ghost erasure:** when the video compiles (S12.3), lilac and teal lines go and only blue lines remain.

### Recurring elements
1. **The Z3 machine.** A slate machine labelled *Z3*. Verus turns a function into a question; the question goes in; a verdict comes out. It never shows its insides. It carries the **fuel gauge** (a half dial, needle at 1 by default) in S3.1–S3.2, stays dark when a definition is rejected before it is asked (S2.1), shows the gauge's limit in S5.1, and takes the small, isolated question in S6.5.
2. **The contract card.** A card on the function's box: `requires` above, `ensures` below, the body behind it. It gains its `requires` row in S4.1, shares its row with another card in S4.4, and keeps that row outside the loop in S6.4–S6.5.
3. **The mode gutter and the results strip.** A thin coloured bar beside each line of code (lilac, teal, blue), and a terminal strip at the bottom-left of a code slide that shows the cut error lines and the results line. This is where every verdict lands; it is chrome, not a slide's device.
4. **The dot triangle.** triangle(n) drawn as n rows of dots, 1, 3, 6, 10 … 55. It is built and counted in S0.1, lined up under a ceiling in S5.1, turned into a row of cells in S12.1, and taken down to zero in S13.1.
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s with a tick each second, on the three pause beats only (S4.4, S6.4, S10.3).

### Running examples (all from the source except S12, which is built from its parts and checked)
- **`triangle(n)`,** the spine: defined (S0), terminated (S2), unfolded with fuel (S3), implemented recursively and tail-recursively (S4), proved monotonic by induction (S5), turned into a `while` loop (S6) and a `for` loop (S7).
- **`ackermann` and `is_even`/`is_odd`** for measures that need two numbers or one shared number (S8).
- **`Point`, `Beverage`** for datatypes in specs (S9).
- **`seq![0, 10, 20, 30, 40]`,** built in one piece and glued from three (S10).
- **`vec_sum`,** the journey replayed on a `Vec<u32>`: `sum`, `sum_bound`, a loop over a prefix of the view (S11–S12).

### Pause beats (4 s countdown ring each)
1. **S4.4, Add first.** `tail_triangle` has the very same precondition as `rec_triangle`, which verified, but it adds before it recurses. Does it verify? *(No: `possible arithmetic underflow/overflow` under `*sum + idx`. It adds on the way down, before it has the smaller facts; every call holds only "the whole of triangle(n) fits". The fix (S5.3) is a lemma: every partial sum is no bigger than the total.)*
2. **S6.4, Say it again?** Take the third invariant, `triangle(n as nat) <= u32::MAX`, out of `loop_triangle`. The function's `requires` says exactly the same, and the loop never changes `n`. Does the loop still verify? *(No: `assertion failed` at `assert(sum + idx <= u32::MAX)`. A loop is checked on its own; only its invariants reach inside. Not an overflow error: the assert comes first.)*
3. **S10.3, Two equal sequences.** `check_eq` requires `x == y`. `s1` is `seq![0, 10, 20, 30, 40]`; `s2` is `seq![0, 10] + seq![20] + seq![30, 40]`. Same five elements, same order. Does the call verify? *(No: `precondition not satisfied`, with `x == y` marked `failed precondition`. The solver does not compare differently built collections element by element until `assert(s1 =~= s2);` asks it to.)*

---

## S0. Cold open (~0.8 min) *[pp. 51–53]*

**S0.1: Verus says no**
- A spec function that adds up the numbers from zero to n, calling itself:
  ```rust
  spec fn triangle(n: nat) -> nat
      decreases n,
  {
      if n == 0 { 0 } else { n + triangle((n - 1) as nat) }
  }
  ```
- The triangle numbers: 1, 3, 6, 10, … and triangle(10) = 55.
- A test: `assert(triangle(0) == 0);` verifies; `assert(triangle(10) == 55);` gives `error: assertion failed`; `2 verified, 1 errors`.
- The definition is right, the number is right, and Verus says no: the puzzle of the first half.

*Voiceover (recorded, F01, 31.4 s; cues s1 8.6 · s2 16.5 · s3 22.5 · s4 27.2):*
> Here's a function that adds up the numbers from zero to n. It's a spec function, a piece of mathematics, and it calls itself. {s1} These are the triangle numbers: one, three, six, ten, and triangle of ten is fifty-five. {s2} Now a test. Assert that triangle of zero is zero. Verus agrees. {s3} Assert that triangle of ten is fifty-five. Assertion failed. {s4} The definition is right. The number is right. Verus says no.

*Animation, slide S0-1 · Verus says no*
- The `triangle` card types in with its lilac gutter. On "calls" (7.0 s) the inner `triangle((n - 1) as nat)` lifts slightly and a thin lilac arc loops from it back to the function's own name.
- s1 (8.6 s): the dot triangle (recurring element 4) builds beside the card, one row per number spoken: one dot on "one," (10.7 s), a row of two under it on "three," (11.4 s), three on "six," (12.1 s), four on "ten," (12.6 s); on "fifty-five." (15.0 s) six more rows drop in at once, ten rows in all, with *55* under it.
- s2 (16.5 s): the blue test card slides in under the definition. On "agrees." (21.4 s) the first assert's gutter turns green in the results strip.
- s3 (22.5 s): on "failed." (26.3 s) the second assert's line turns red and the strip shows the cut error.
- s4 (27.2 s): the dots count themselves. On "number" (28.7 s) a teal pulse runs down the triangle row by row while a counter beside it ticks 1 … 55, landing on "right." (29.2 s). On "Verus" (30.0 s) the red line in the strip pulses once beside the finished count: the number is there; the proof is not.

**S0.2: Title: Down to Zero**
- Title card: *Down to Zero*. No series line.
- Three questions, each with a colour chip: why the solver stops unfolding (slate); how to prove a fact for every n (teal); how a loop carries its proof down to zero (blue).

*Voiceover (recorded, F02, 17.1 s; cues s1 3.2 · s2 7.9 · s3 11.1):*
> This video is about recursion and loops. {s1} Why the solver can't unfold a recursive definition as far as it likes. {s2} How you prove a fact for every n anyway. {s3} And how a loop carries its proof with it, every time round, all the way down to zero.

*Animation, slide S0-2 · Title: Down to Zero*
- *Down* *to* *Zer* sits on the title band; where the last letter should be, a large slate numeral *10* hangs above the band.
- Falling numerals: on each question the numeral drops out of the bottom of the frame and the next, smaller one falls in from the top: *7* at s1 (3.2 s) as the slate line appears, *4* at s2 (7.9 s) with the teal line, *1* at s3 (11.1 s) with the blue line.
- On "down" (15.9 s) the *1* drops; on "zero." (16.5 s) a *0* falls into the title's empty last place and settles as its final letter: *Down to Zero*.

---

## S1. Four things to carry in (~0.7 min) *(refresher; no source pages)*

**S1.1: Four things to carry in**
- **Contracts:** `requires` is what callers must promise; `ensures` is what the function promises back. A caller sees the card, never the body. (The card is `rec_triangle`'s, from the checked `08_rec_ok.rs`.)
- **Three modes:** spec says what is true (lilac), proof says why (teal), exec does the work (blue). Spec and proof are ghost: checked, then erased.
- **Spec arithmetic is mathematics:** `int` and `nat` are unbounded, so in a contract `x + y` never overflows; `u32` is a short segment of the same line.
- **Lemmas give facts:** a proof function's `ensures` is a fact; `assert(P) by { lemma(…); }` hands it to the solver (the block is the one from `13_tail_ok.rs`).

*Voiceover (recorded, F03, 41.3 s; cues s1 2.6 · s2 13.3 · s3 24.5 · s4 33.3):*
> Four things this video leans on. {s1} Contracts. requires is what callers must promise, and ensures is what the function promises back. A caller sees the card, never the body. {s2} Three modes. Spec code says what's true, proof code says why, and exec code does the work. Spec and proof are ghost: checked, then erased. {s3} Spec arithmetic is mathematics. int and nat are unbounded, so in a contract, x plus y never overflows. {s4} And lemmas. A proof function's ensures is a fact. Call it inside an assert by, and the solver can use that fact.

*Animation, slide S1-1 · Four things to carry in*
- The idea is *leans on*. On "leans" (1.4 s) a slate plank labelled *what follows* appears at the top, tilted, resting on nothing.
- Each tile rises from the bottom as a post under the plank, on its cue, and the plank settles a little with each: s1 (2.6 s) *Contracts*, s2 (13.3 s) *Three modes*, s3 (24.5 s) *Spec arithmetic*, s4 (33.3 s) *Lemmas*. With the fourth post the plank is level.
- Inside the posts, one small motion each, on the voice: the contract card (recurring element 2) slides over its function's body on "never" (11.5 s), leaving only the card visible; the mode gutter (recurring element 3) lights lilac on "Spec" (14.6 s), teal on "proof" (16.6 s), blue on "exec" (18.6 s), and the lilac and teal bars turn to dashed outlines on "erased." (23.3 s).
- The integer line: on "unbounded," (28.1 s) the `int` arrow stretches off both edges, `nat` from 0 to the right, `u32` a short blue bar; on "never" (31.5 s) a marker `x + y` slides past the end of the blue bar and keeps going on the line.
- The lemma: on "fact." (36.8 s) the lemma's `ensures` line lifts off as a small card; on "use" (40.4 s) it is pinned to a little cork board labelled *known facts*.

---

## S2. Recursive definitions must end (~1.1 min) *[pp. 52–53]*

**S2.1: A definition that never ends**
- `spec fn bogus(i: int) -> int { bogus(i) + 1 }`: a definition that never ends.
- Verus rejects it before the solver sees it: `error: recursive function must have a \`decreases\` clause`, caret under `fn bogus(i: int) -> int`, no results line (A.1).
- If it were accepted: `bogus(3) == bogus(3) + 1`; take `bogus(3)` from both sides: `0 == 1`. That is false, and from false anything follows. (Shown as an argument, not as code: the source's `exploit_bogus` cannot be run, A.1.)
- So every recursive spec function must end, and you say why.

*Voiceover (recorded, F04, 32.3 s; cues s1 8.3 · s2 14.2 · s3 24.2 · s4 27.8):*
> Why must a recursive definition end? Here's one that doesn't: bogus of i is bogus of i, plus one. {s1} Verus rejects it at once: a recursive function must have a decreases clause. {s2} Suppose it were accepted. Then bogus of three equals bogus of three plus one. Take bogus of three from both sides, and zero equals one. {s3} That's false, and from false you can prove anything. {s4} So every recursive spec function must end, and you say why.

*Animation, slide S2-1 · A definition that never ends*
- s1 (8.3 s): the `bogus` card slides toward the Z3 machine (recurring element 1). On "rejects" (8.8 s) a bar drops across the machine's intake and the card stops against it; the machine stays dark: it was never asked. The error appears in the results strip.
- s2 (14.2 s): a dashed panel, *if Verus had accepted it (illustration)*. A slate balance: `bogus(3)` on the left pan, `bogus(3) + 1` on the right. On "equals" (17.5 s) the beam settles level: the definition says they are equal. On "both sides," (21.3 s) one `bogus(3)` weight lifts off each pan; the beam stays level with *0* on one pan and *1* on the other, on "zero equals one." (22.5–23.4 s).
- s3 (24.2 s): the broken balance now balances anything. On "anything." (26.8 s) a feather and an anvil (*illustration*) drop onto the pans; the beam does not move.
- s4 (27.8 s): the panel fades. On "must end," (29.8 s) a lilac banner: *Every recursive spec function must end.* On "say" (31.4 s) an empty teal slot, `decreases ___`, opens on the `bogus` card.

**S2.2: decreases: a countdown**
- The fix is a `decreases` clause: in `triangle`, `decreases n`.
- The calls as a staircase: `triangle(4)` → `triangle(3)` → … → `triangle(0)`, each beside its measure 4, 3, 2, 1, 0. Each call lowers it by at least 1, and it cannot go below 0: there is a floor, so the calls stop.
- Break it, calling `triangle(n)` instead: the measure stays at 4, the staircase becomes a loop, and Verus says `error: could not prove termination`, caret under `triangle(n)`; `1 verified, 1 errors` (`04_triangle_baddecreases.rs`).

*Voiceover (recorded, F05, 35.4 s; cues s1 5.2 · s2 17.1 · s3 24.7):*
> The fix is a decreases clause: here, decreases n. {s1} Picture the calls as a staircase. Triangle of four calls three, then two, one, zero. Beside each call is the measure, the expression after decreases. {s2} Each call must lower it by at least one, and it can't go below zero. There's a floor, so the calls must stop. {s3} Now break it: call triangle of n instead. The measure stays at four, the staircase becomes a loop, and Verus says: could not prove termination.

*Animation, slide S2-2 · decreases: a countdown*
- On the first "decreases" (3.4 s) the `decreases n,` line is underlined in teal.
- s1 (5.2 s): a staircase in side view draws from the top left (`evolvePath`): five treads. A small lilac puck labelled `triangle(4)` sits on the top tread and steps down on "three," (9.3 s), "two," (10.2 s), "one," (11.1 s), "zero." (11.8 s), its label changing with each step. On "measure," (14.0 s) the riser numbers paint on: 4, 3, 2, 1, 0.
- s2 (17.1 s): on "least" (18.8 s) a small bracket *≥ 1* marks each riser's height. On "below" (20.5 s) a solid slab drops under the bottom tread, labelled *floor: 0*. On "stop." (23.6 s) the puck rests on it.
- s3 (24.7 s): the body's call changes to `triangle(n)` (red tint) on "instead." (27.4 s). On "becomes" (30.8 s) the stair outline morphs (`interpolatePath`) into a flat ring at the height of 4; the puck runs round it and its riser number stays *4*. On "could" (33.3 s) the error appears under `triangle(n)`.

---

## S3. Fuel (~1.4 min) *[pp. 53–55]*

**S3.1: Unfolding**
- A function that is not recursive is inlined: `min(a + 1, 5)` becomes `if a + 1 <= 5 { a + 1 } else { 5 }`, and the call is gone.
- Inlining `triangle(x)` gives `if x == 0 { 0 } else { x + triangle(x - 1) }`, with another call inside, and so on: it never finishes by itself.
- So each call gets a budget, **fuel**: each nested unfolding costs one unit, and the default is 1.
- With fuel 1, `triangle(10)` becomes `10 + triangle(9)`, and `triangle(9)` stays closed: ten plus something is not enough for 55.

*Voiceover (recorded, F06, 38.9 s; cues s1 5.4 · s2 12.1 · s3 20.5 · s4 28.2):*
> So why did fifty-five fail? Look at how the solver uses a definition. {s1} A function that isn't recursive is simply inlined: min becomes an if, and the call is gone. {s2} Inline triangle, though, and you get another call to triangle. Inline that, and there's another. It never finishes by itself. {s3} So each call gets a budget, called fuel. Each nested unfolding costs one unit, and the default is one. {s4} With one unit, triangle of ten becomes ten plus triangle of nine, and triangle of nine stays a closed box. Ten plus something isn't enough for fifty-five.

*Animation, slide S3-1 · Unfolding*
- s1 (5.4 s): `min(a + 1, 5)` splits open along its parentheses on "inlined:" (7.9 s) and its `if` body slides into the gap; on "call" (10.7 s) the name `min` evaporates; a small green *no calls left*.
- s2 (12.1 s): `triangle(x)` opens the same way on "Inline" (12.1 s), but the new text holds a gold `triangle(x - 1)`. On "Inline" (15.8 s) that call opens too, pushing the line longer; on "never" (18.2 s) a third opening shoves the line off the right edge, still growing.
- s3 (20.5 s): the Z3 machine (recurring element 1) with its fuel gauge. On "fuel." (22.7 s) the gauge appears; on "costs" (25.0 s) one small token drops into its slot; on "one." (27.4 s) the needle rests at 1.
- s4 (28.2 s): `triangle(10)` opens once on "becomes" (30.2 s) into `10 + triangle(9)`. On "closed" (34.5 s) `triangle(9)` breaks into coarse blocks with `pixelate`, its only use, the blocks growing for about a second: the solver cannot see inside it. On "something" (36.4 s) a small *?* hangs under the blocks; on "enough" (37.4 s) `10 + ▒ == 55?` turns red. The pixelated box holds to the end of the scene.

**S3.2: More fuel**
- `assert(triangle(10) == 55) by { reveal_with_fuel(triangle, 11); }` raises the budget just where it is needed: it verifies (`06_fuel_ok.rs`: `5 verified, 0 errors`).
- Why 11: with 10 the bottom call stays closed and the assertion fails (`06b_fuel_10.rs`). Ten calls down, plus the bottom one.
- Or climb a ladder of asserts, `triangle(0) == 0`, `triangle(1) == 1`, … `triangle(10) == 55`: each rung needs one unfolding, standing on the rung below.
- Remove the rung below and `triangle(1) == 1` fails on its own (`06c_fuel_small.rs`). The `by` block is better: it says exactly what was missing.

*Voiceover (recorded, F07, 42.6 s; cues s1 8.3 · s2 16.2 · s3 24.6 · s4 34.6):*
> You can raise the budget, right where it's needed: reveal with fuel, triangle, eleven, inside an assert by. {s1} Now the solver unfolds all the way down to triangle of zero, and the sums come back up to fifty-five. Verified. {s2} Why eleven? With ten, the bottom box stays closed, and the assertion fails. Ten calls down, plus the bottom one. {s3} You can also climb a ladder: assert triangle of zero, then one, then two, up to ten. Each rung needs one unfolding, standing on the rung below. {s4} Remove the rung below, and triangle of one fails on its own. The by block is better: it says exactly what was missing.

*Animation, slide S3-2 · More fuel*
- The code sits at the left. On "eleven," (5.4 s) the fuel gauge on the Z3 machine swings from 1 to 11.
- s1 (8.3 s): beside it, a vertical shaft of eleven sealed boxes, `triangle(10)` at the top to `triangle(0)` at the bottom. A rope with eleven knots, one per unit of fuel, lowers a small lamp down the shaft; each box opens as the lamp passes, "down" (10.2 s) to "zero," (11.4 s), where the bottom box reads `0`. On "back" (13.1 s) the values climb the shaft, 0, 1, 3, 6 … reaching *55* at the top on "fifty-five." (13.7 s). The strip reports verified (14.9 s).
- s2 (16.2 s): on "ten," (17.7 s) the rope is cut back to ten knots; the lamp stops one box short, and on "closed," (19.4 s) the bottom box stays sealed. Nothing climbs; the strip shows `assertion failed` (20.8 s). On "plus" (23.1 s) the ten knots and the bottom box are counted off together: *10 + 1 = 11*.
- s3 (24.6 s): the rope goes. Rungs appear on the shaft wall from the bottom, one per assert, each turning green as it is said: "zero," (27.6 s), "one," (28.6 s), "two," (29.3 s), then quickly to "ten." (30.2 s). On "standing" (32.9 s) a tiny arrow joins each rung to the one below.
- s4 (34.6 s): on "Remove" (34.6 s) the bottom rung drops away down the shaft; on "fails" (37.2 s) rung 1 turns red. On "better:" (39.8 s) the shaft dims and the `by` block in the code is outlined in gold.

---

## S4. Recursive exec functions (~2.7 min) *[pp. 56–59, 62]*

**S4.1: First try: rec_triangle**
- An exec function on `u32` that ensures its result equals the spec `triangle`:
  ```rust
  fn rec_triangle(n: u32) -> (sum: u32)
      requires
          triangle(n as nat) <= u32::MAX,
      ensures
          sum == triangle(n as nat),
      decreases n,
  {
      if n == 0 {
          0
      } else {
          n + rec_triangle(n - 1)
      }
  }
  ```
- First without the `requires`: `error: possible arithmetic underflow/overflow` under `n + rec_triangle(n - 1)`; `2 verified, 1 errors` (`07b_rec_overflow_dec.rs`; A.4). For large n the answer does not fit in 32 bits.
- With the `requires`: only promise an answer when it fits. `3 verified, 0 errors`.
- A caller: `assert(triangle(10) == 55) by { reveal_with_fuel(triangle, 11); } let t = rec_triangle(10); assert(t == 55);` verifies.

*Voiceover (recorded, F08, 32.6 s; cues s1 9.8 · s2 18.5 · s3 28.2):*
> Now compute it in real code. rec_triangle is an exec function on u32, and it ensures the result equals the spec triangle of n. {s1} Verus objects to the addition: possible arithmetic overflow. Of course: for large n, the answer doesn't fit in thirty-two bits. {s2} So it promises less. It requires that triangle of n fits in a u32. Only promise an answer when it fits. Now it verifies. {s3} And a caller can use it: rec_triangle of ten returns fifty-five.

*Animation, slide S4-1 · First try: rec_triangle*
- The blue `rec_triangle` with its contract card (recurring element 2) showing only the `ensures` row. Beside it, a weightlifting rack (*illustration*) whose uprights are stamped `u32 · rated 4 294 967 295`, an empty bar on its hooks.
- s1 (9.8 s): on "addition:" (11.0 s) `n + rec_triangle(n - 1)` is underlined red: each addition is a plate on the bar. On "large" (15.0 s) the plates for a large n (*for example*, n = 100 000: triangle = 5 000 050 000) slide on one after another, and on "thirty-two" (17.1 s) the load passes the rating and the rack's hooks bend red under it.
- s2 (18.5 s): on "less." (19.5 s) the plates come off. On "requires" (20.7 s) the card grows its top row, `requires triangle(n as nat) <= u32::MAX`, and a judge's light appears by the rack: it checks the planned total `triangle(n)` against the rating before any plate goes on. The large n gets a red light and never reaches the bar; on "fits." (25.6 s) a lift within the rating gets a white light. On "verifies." (27.2 s) the strip turns green.
- s3 (28.2 s): a small caller card slides in; on "fifty-five." (31.6 s) a load of 55 sits on the bar, far below the stamped rating.

**S4.2: Facts passed down the stack**
- Why one precondition covers all ten additions of `rec_triangle(10)`.
- The top call knows `triangle(10) <= u32::MAX`. To make its recursive call it must prove `triangle(9) <= u32::MAX`; one unfolding gives `triangle(10) == 10 + triangle(9)`, so 9 fits too.
- The same step repeats at every level: the facts pass down the stack. The additions happen on the way back up, each under the fact that says it fits. Ten additions, one precondition. (All of it is static, checked and erased before compiling.)

*Voiceover (recorded, F09, 32.6 s; cues s1 3.5 · s2 8.8 · s3 20.1 · s4 24.9):*
> Why does one precondition cover every addition? {s1} The top call, rec_triangle of ten, knows that triangle of ten fits. {s2} To make its recursive call, it must prove that triangle of nine fits. One unfolding gives triangle of ten equals ten plus triangle of nine, so nine fits too. {s3} The same step repeats at every level, so the facts pass down the stack. {s4} Then the additions happen on the way back up, each under the fact that says it fits. Ten additions, one precondition.

*Animation, slide S4-2 · Facts passed down the stack*
- The call stack as eleven horizontal slabs, `rec_triangle(10)` at the top to `rec_triangle(0)` at the bottom (the middle ones compressed to a few).
- s1 (3.5 s): on "knows" (6.2 s) a folded teal paper tag, `triangle(10) <= u32::MAX`, clips onto the top slab.
- s2 (8.8 s): on "unfolding" (13.7 s) the tag unfolds like paper into two panels, `10 +` and `triangle(9)`. On "nine" (18.6 s) the second panel tears off, folds itself into a new tag, `triangle(9) <= u32::MAX`, and drops onto the next slab.
- s3 (20.1 s): on "every" (21.5 s) the unfold-tear-drop repeats faster down the stack; on "stack." (23.9 s) the last tag, `triangle(0) <= u32::MAX`, lands on the bottom slab.
- s4 (24.9 s): on "back" (26.5 s) the sums run upward, `0`, `1`, `3` … `55`, and as each lands on its slab, on "under" (27.7 s), the tag on that slab lights green. On "one" (31.4 s) only the top tag keeps an outline: *given*; the rest read *derived*.

**S4.3: A lint, and &mut**
- Take `decreases n` out of `rec_triangle`: `error: recursive function must have a \`decreases\` clause`, with `= help: to disable this check, use \`#[verifier::exec_allows_no_decreases_clause]\` on the function` (`08b_rec_nodecreases.rs`).
- Real programs may loop forever on purpose, so for exec code termination is a lint. For spec and proof functions it is never optional.
- A mutable reference: `mut_triangle(n: u32, sum: &mut u32)` with `ensures *final(sum) == triangle(n as nat)`. The contract can name the value going in, `old(sum)`, and the value coming out, `final(sum)`; Verus treats the final value like a return value. It verifies (`09_mut.rs`; A.5).

*Voiceover (recorded, F10, 34.2 s; cues s1 1.8 · s2 7.8 · s3 17.8 · s4 23.0):*
> Two smaller points. {s1} Take decreases out, and Verus complains, but its help line says how to switch the check off. {s2} Real programs may loop forever on purpose, so for exec code, termination is a lint. For spec and proof functions it's never optional. {s3} Second, mutable references. mut_triangle writes its answer through one. {s4} Its contract can name the value going in, old of sum, and the value coming out, final of sum. Verus treats the final value like a return value, and this verifies too.

*Animation, slide S4-3 · A lint, and &mut*
- s1 (1.8 s): on "Take" (1.8 s) the `decreases n,` line lifts out of the card; the error appears. On "help" (5.0 s) the help line slides out under it like a drawer, and in the drawer is a small switch labelled *termination check*.
- s2 (7.8 s): on "forever" (9.1 s) the switch flips off on the blue card, and on "lint." (13.2 s) the red error softens to an amber underline. On "never" (16.1 s) a lilac and a teal card appear beside it; where the switch would be, each has a plain bolt: *always on*.
- s3 (17.8 s): `mut_triangle` replaces them; on "through" (22.0 s) an arrow runs from `sum` to a box `*sum` outside the function.
- s4 (23.0 s): two snapshots of that box, like instant photos: on "old" (25.7 s) one slides out labelled `old(sum)`, the value at entry; on "final" (28.4 s) a second, `final(sum)`, the value at exit. On "return" (31.6 s) the `final(sum)` snapshot slides to the spot after the signature where a return value would sit. On "verifies" (33.1 s) the strip turns green.

**S4.4: Your turn: add first** *(pause 1)*
- A version that works on the way down, carrying the running sum in a mutable reference while `idx` counts up to n:
  ```rust
  fn tail_triangle(n: u32, idx: u32, sum: &mut u32)
      requires
          idx <= n,
          *old(sum) == triangle(idx as nat),
          triangle(n as nat) <= u32::MAX,
      ensures
          *final(sum) == triangle(n as nat),
      decreases n - idx,
  {
      if idx < n {
          let idx = idx + 1;
          *sum = *sum + idx;
          tail_triangle(n, idx, sum);
      }
  }
  ```
- Its precondition has the very same line as `rec_triangle`'s: `triangle(n as nat) <= u32::MAX`. The difference is the order: `rec_triangle` recurses first, then adds; `tail_triangle` adds first, then recurses.
- *Same precondition as the version that verified. Does this one verify?* *[countdown ring, 4 s]*
- Reveal: no. `error: possible arithmetic underflow/overflow` under `*sum + idx`; `2 verified, 1 errors` (`10_tail_fail.rs`).

*Voiceover (recorded, F11, 38.1 s; cues s1 9.4 · s2 15.4 · s3 24.0 · s4 32.2; gap 4.0 s at 28.2):*
> Here's a version that works on the way down. tail_triangle carries the running sum in a mutable reference, and idx counts up to n. {s1} Its precondition has the very same line: triangle of n fits in a u32. {s2} The difference is the order. rec_triangle recurses first, then adds. tail_triangle adds first, then recurses. {s3} Same precondition as the version that verified. Does this one verify? `<gap 4>` {s4} No. Possible arithmetic overflow, at sum plus idx.

*Animation, slide S4-4 · Your turn: add first*
- `rec_triangle`'s contract card and body at the left, `tail_triangle` at the right. On "counts" (7.8 s) a small `idx` counter beside it ticks 0, 1, 2.
- s1 (9.4 s): on "same" (11.0 s) the `triangle(n as nat) <= u32::MAX` rows of both cards light gold at once, joined by a gold bracket.
- s2 (15.4 s): each body shrinks to two tiles, *call* and *add*. On "recurses" (18.3 s) the left pair settles call above add. On "adds" (21.5 s) the right pair swaps places in a short arc: add above call.
- s3 (24.0 s): the question appears bottom-left. Everything is still by "verify?" (27.4 s). The countdown ring (recurring element 5) runs top-right through the 4 s gap; nothing else moves.
- s4 (32.2 s): on "No." the *add* tile on the right cracks red; on "sum" (35.5 s) the red underline lands under `*sum + idx` and the strip shows the error.

**S4.5: Sums before facts**
- The recursive version proved its facts on the way down and did its sums on the way up, each under a fact that covered it.
- The tail-recursive version adds on the way down, before it has those facts. Every call holds only one: the whole of `triangle(n)` fits. Nothing says the partial sum fits.
- What is missing is one fact: every partial sum is no bigger than the total.

*Voiceover (recorded, F12, 26.5 s; cues s1 1.0 · s2 8.5 · s3 21.1):*
> Why? {s1} The recursive version proved its facts on the way down and did its sums on the way up, each under a fact that covered it. {s2} The tail-recursive version adds on the way down, before it has those facts. Every call holds only one: the whole of triangle of n fits. Nothing says the partial sum fits. {s3} What's missing is one fact: every partial sum is no bigger than the total.

*Animation, slide S4-5 · Sums before facts*
- Two stacks side by side, `rec_triangle(10)` on the left, `tail_triangle` on the right.
- s1 (1.0 s): callback to S4-2's paper tags, on the left only, in about four seconds: tags unfold and drop on "down" (3.4 s), sums rise on "up," (5.4 s), each landing under its tag.
- s2 (8.5 s): on the right, on "adds" (10.1 s), each slab tries `*sum + idx` as the call reaches it, top to bottom. On "only" (14.6 s) the one folded tag `triangle(n) <= u32::MAX` is handed down from slab to slab and never unfolds. On "Nothing" (18.5 s) each addition on the right gets an amber *?*.
- s3 (21.1 s): on "every" (23.4 s) a gold banner: *needed: every partial sum ≤ the total*, and beside each right-hand slab a small gold socket appears where a tag should be.

---

## S5. Proof by induction (~1.6 min) *[pp. 59–61]*

**S5.1: Only ever growing**
- The triangle numbers from 0 to 10, with a ceiling at `u32::MAX`. The precondition says the last one fits under it; if they only ever grow, every one fits.
- That property is **monotonic**: `i <= j ==> triangle(i) <= triangle(j)`.
- But that is a claim about every i and j. There are infinitely many, so no amount of fuel will do.

*Voiceover (recorded, F13, 27.5 s; cues s1 3.2 · s2 9.6 · s3 13.3 · s4 21.1):*
> Here are the triangle numbers from zero to ten. {s1} Draw a ceiling at u32 max. The precondition says the last one fits under it. {s2} If they only ever grow, every one of them fits. {s3} That property is called monotonic: if i is at most j, triangle of i is at most triangle of j. {s4} But that's a claim about every i and j. There are infinitely many, so no amount of fuel will do.

*Animation, slide S5-1 · Only ever growing*
- The dot triangles (recurring element 4) for 0 … 10 in a row, each a little bigger, with their values under them.
- s1 (3.2 s): on "ceiling" (3.6 s) a gold dashed line lowers to just above the last one, labelled `u32::MAX` *(not to scale)*. On "last" (7.8 s) the 55 triangle brightens.
- s2 (9.6 s): on "grow," (10.6 s) a thin line traces the tops of the triangles, left to right, always rising. On "every" (11.5 s) the space under the ceiling tints faintly over all eleven.
- s3 (13.3 s): the main idea. Two markers drop onto the row, `i` (lilac) and `j` (teal). On "at most j," (16.5–17.0 s) `j` slides to the right of `i`; on "triangle of i is at most triangle of j." (18.0–20.2 s) a bracket compares the two triangles' heights, `≤`. The markers then wander, `j` always at or right of `i`, and the bracket holds at each stop.
- s4 (21.1 s): on "infinitely" (24.2 s) the row scrolls on past 10, 11, 12 … off the right edge. On "fuel" (26.5 s) the Z3 gauge appears small in the corner, its needle pinned at its top mark, while the row keeps scrolling.

**S5.2: Induction is recursion**
- In Verus, induction is recursion: a proof function that calls itself, with `decreases j`:
  ```rust
  proof fn triangle_is_monotonic(i: nat, j: nat)
      ensures
          i <= j ==> triangle(i) <= triangle(j),
      decreases j,
  {
      if j == 0 {
      } else {
          triangle_is_monotonic(i, (j - 1) as nat);
      }
  }
  ```
- Base case `j == 0`: then i is 0 too, so there is nothing to write (A.7). Step: for bigger j the lemma calls itself on `j - 1`; that call's `ensures` is the induction hypothesis, and one unfolding of `triangle` closes the gap.
- Remove the recursive call and `error: postcondition not satisfied`, `failed this postcondition` under the `ensures` line; `2 verified, 1 errors` (`12c_mono_nocall.rs`). The call does the work. Put it back: it verifies (`11_mono.rs`).

*Voiceover (recorded, F14, 36.8 s; cues s1 9.0 · s2 18.6 · s3 29.0 · s4 34.6):*
> You prove it by induction, and in Verus, induction is recursion. Here's the lemma: a proof function with decreases j. {s1} Think of a row of dominoes, one for each j. The base case is j equals zero. Then i is zero too, so there's nothing to write. {s2} For bigger j, the lemma calls itself on j minus one. That call's ensures is the induction hypothesis, and one unfolding of triangle closes the gap. {s3} Remove the recursive call, and the postcondition fails. The call does the work. {s4} Put it back, and it verifies.

*Animation, slide S5-2 · Induction is recursion*
- The teal lemma card. On "recursion." (3.9 s) the recursive call line pulses once.
- s1 (9.0 s): on "dominoes," (9.8 s) a row of dominoes stands up at the right, labelled `j = 0, 1, 2, …`, running off the edge. On "zero." (14.2 s) domino 0 lights and the `if j == 0 {}` branch lights green; on "nothing" (17.4 s) its empty braces glow.
- s2 (18.6 s): on "calls" (20.1 s) a teal thread runs from each domino `j` back to `j - 1`, the code's call highlighted. On "hypothesis," (24.8 s) the domino behind the current one is labelled *hypothesis*. On "closes" (27.6 s) domino 0 tips, and the chain falls, each tipping the next, off the edge.
- s3 (29.0 s): the row resets. On "Remove" (29.0 s) the call line is struck; the threads vanish and the dominoes slide apart with gaps between them. Domino 0 tips alone and the rest stay standing. On "fails." (31.8 s) the strip shows the error.
- s4 (34.6 s): on "Put" (34.6 s) the threads return and the dominoes close up; the chain falls all the way, and on "verifies." (35.8 s) the strip turns green.

**S5.3: No circular proofs; tail_triangle fixed**
- Recursive proofs need `decreases` too. `proof fn circular_reasoning() ensures false { circular_reasoning(); }` is rejected: `error: recursive function must have a \`decreases\` clause` (`12_circular.rs`; A.6). The measure is what makes the row of dominoes finite.
- Back to `tail_triangle`: before the addition, assert that it fits, by calling the lemma:
  ```rust
  if idx < n {
      let idx = idx + 1;
      assert(*sum + idx <= u32::MAX) by {
          triangle_is_monotonic(idx as nat, n as nat);
      }
      *sum = *sum + idx;
      tail_triangle(n, idx, sum);
  }
  ```
- The lemma's fact `triangle(idx) <= triangle(n)` stacks on the precondition `triangle(n) <= u32::MAX`, and the addition fits: `4 verified, 0 errors` (`13_tail_ok.rs`).
- The recursion moved out of the running code into a lemma, where it costs nothing at run time.

*Voiceover (recorded, F15, 32.2 s; cues s1 3.1 · s2 13.2 · s3 21.4 · s4 26.8):*
> Recursive proofs need decreases too. {s1} This proof calls itself and claims false. Verus rejects it for lack of a decreases clause. The measure is what makes the row of dominoes finite. {s2} Now back to tail_triangle. Before the addition, assert that it fits, by calling the lemma on idx and n. {s3} The lemma's fact stacks on the precondition, and the addition fits. Verified. {s4} The recursion moved out of the running code and into a lemma, where it costs nothing at run time.

*Animation, slide S5-3 · No circular proofs; tail_triangle fixed*
- s1 (3.1 s): the three-line `circular_reasoning` card. On "calls" (3.7 s) its call arrow curls round the card and back into its own head, a snake biting its tail; on "false." (5.3 s) `false` glows. On "rejects" (6.8 s) the error cuts the loop and the arc springs open. On "finite." (12.0 s), a callback to S5-2: a short row of dominoes appears small with an end-stop at 0.
- s2 (13.2 s): `tail_triangle`'s body. On "Before" (15.2 s) the `assert … by` block slides in above `*sum = *sum + idx;`. On "calling" (17.9 s) a teal fact card drops out of the lemma call: `triangle(idx) <= triangle(n)`.
- s3 (21.4 s): the main beat. On "stacks" (22.3 s) the fact card clicks onto the right end of the `requires` card `triangle(n) <= u32::MAX`, and the two read as one chain: `*sum + idx == triangle(idx) <= triangle(n) <= u32::MAX`. On "fits." (24.7 s) the red underline under `*sum + idx` left from S4-4 clears; on "Verified." (25.6 s) the strip reads `4 verified, 0 errors`.
- s4 (26.8 s): on "moved" (27.4 s) the lemma card slides out of the exec card to its own place; on "nothing" (31.0 s) it turns to a dashed teal outline: ghost, gone at run time.

---

## S6. While loops and invariants (~2.7 min) *[pp. 63–65]*

**S6.1: From recursion to loop**
- The same computation as a `while` loop:
  ```rust
  fn loop_triangle(n: u32) -> (sum: u32)
      requires
          triangle(n as nat) <= u32::MAX,
      ensures
          sum == triangle(n as nat),
  {
      let mut sum: u32 = 0;
      let mut idx: u32 = 0;
      while idx < n
          invariant
              idx <= n,
              sum == triangle(idx as nat),
              triangle(n as nat) <= u32::MAX,
          decreases n - idx,
      {
          idx = idx + 1;
          assert(sum + idx <= u32::MAX) by {
              triangle_is_monotonic(idx as nat, n as nat);
          }
          sum = sum + idx;
      }
      sum
  }
  ```
- Lined up against `tail_triangle`: its `requires` ⇒ the loop invariant; its `decreases` ⇒ the loop's `decreases`; the `assert … by` stays as it is; the recursive call ⇒ the jump back to the top of the loop.
- A loop is a tail-recursive function in disguise. Its invariant plays the part of the precondition, and Verus checks the loop on its own. `5 verified, 0 errors` (`20_loop_ok.rs`).

*Voiceover (recorded, F16, 31.6 s; cues s1 5.6 · s2 11.6 · s3 14.7 · s4 17.1 · s5 21.1):*
> From here, it's a short step to a loop: the same computation as a while loop. {s1} Line it up against tail_triangle. Its requires clauses become the loop invariant. {s2} Its decreases becomes the loop's decreases. {s3} The assert by stays as it is. {s4} And the recursive call becomes the jump back to the top of the loop. {s5} A loop is a tail-recursive function in disguise. Its invariant plays the part of the precondition, and Verus checks the loop on its own. This one verifies.

*Animation, slide S6-1 · From recursion to loop*
- `loop_triangle` on a tall card at the left; on "while" (4.4 s) the `while idx < n` line is underlined.
- s1 (5.6 s): `tail_triangle`'s pieces stand at the right like a team on the touchline, each in a numbered bib: 1 its `requires` rows, 2 `decreases n - idx`, 3 the `assert … by`, 4 the recursive call. Between the two cards a substitution board rises, the kind held up at the side of a pitch (*illustration*). On "requires" (8.7 s) it lights *OUT 1 · IN 1*; on "invariant." (10.5 s) the `invariant` rows of the loop pull on bib 1 and glow teal.
- s2 (11.6 s): on "decreases." (13.6 s) the board lights *OUT 2 · IN 2*, and the loop's `decreases n - idx` takes bib 2.
- s3 (14.7 s): on "stays" (15.8 s) the board shows *3 · no change*: the `assert … by` walks across in its own bib, unchanged.
- s4 (17.1 s): on "jump" (18.9 s) the board lights *OUT 4 · IN 4*: the recursive call steps off, and bib 4 goes to a curved arrow from the end of the loop body back up to `while idx < n`.
- s5 (21.1 s): on "disguise." (23.5 s) the touchline is empty and the board goes dark: every piece of `tail_triangle` is now playing in `loop_triangle`'s colours, its bib number still showing. On "verifies." (30.6 s) the strip reads `5 verified, 0 errors`.

**S6.2: Every time round**
- The loop as a track with a checkpoint flag carrying the three invariants.
- With n = 10, `idx` goes from 0 to 10. The invariants must hold before the first lap and after every lap: eleven checks for ten laps.
- That is why the first says `idx <= n`. Make it `idx < n` and Verus finds two problems, both under `idx < n`: `invariant not satisfied at end of loop body` (the last lap ends with `idx == n`) and `invariant not satisfied before loop` (if n is 0); `3 verified, 2 errors` (`21_loop_lt.rs`; A.8).

*Voiceover (recorded, F17, 34.8 s; cues s1 5.8 · s2 8.5 · s3 20.2 · s4 31.0):*
> What does an invariant promise? Picture the loop as a track with a checkpoint flag. {s1} The flag carries the three invariants. {s2} With n equal to ten, idx goes from zero to ten. The invariants must hold before the first lap and after every lap: eleven checks for ten laps. {s3} That's why the first says idx is at most n. Make it less than, and Verus finds two problems. The last lap ends with idx equal to n. {s4} And if n is zero, it fails before the loop even starts.

*Animation, slide S6-2 · Every time round*
- On "track" (3.7 s) a slate oval track draws itself, seen from above; on "checkpoint" (4.3 s) a teal flag is planted at the top.
- s1 (5.8 s): on "invariants." (7.3 s) the flag's banner unrolls with the three invariants.
- s2 (8.5 s): a small blue car with an `idx` plate. On "goes" (11.7 s) the plate reads 0. On "before" (15.0 s) a first tally mark is chalked by the flag before the car moves; on "every" (16.9 s) the car laps quickly, a tally on each pass, plate counting up. On "eleven" (17.9 s) the tally stands at eleven marks, grouped in fives.
- s3 (20.2 s): on "less" (24.5 s) the banner's first line changes to `idx < n` (red tint). On "last" (27.7 s) the car runs its last lap and crosses the line with `idx = 10`; the eleventh tally turns red, and the first error appears in the strip.
- s4 (31.0 s): the track resets with the plate *n = 0*. On "before" (33.0 s) the car sits at the start and the first tally mark, the one before any lap, turns red: the second error.

**S6.3: Three duties**
- An invariant has three duties:
  - **holds on entry:** `idx` and `sum` start at 0, and `triangle(0) == 0`;
  - **survives a lap:** add one to `idx` and `idx` to `sum`, and `sum` is still `triangle(idx)` (one unfolding);
  - **enough at the exit:** the loop condition is now false, so with `idx <= n`, `idx == n`, and `sum == triangle(n)`: the postcondition.
- It can fail two ways. Too weak, like `invariant true`: `postcondition not satisfied` (`24_inv_true.rs`). Too strong, like `invariant false`: `invariant not satisfied before loop` under `false` (`25_inv_false.rs`).

*Voiceover (recorded, F18, 38.1 s; cues s1 2.8 · s2 9.8 · s3 18.2 · s4 28.8):*
> So an invariant has three duties. {s1} It must hold on entry: idx and sum start at zero, and triangle of zero is zero. {s2} It must survive a lap: add one to idx and idx to sum, and sum is still triangle of idx. {s3} And it must be enough at the exit. The loop condition is now false, so idx equals n, and sum equals triangle of n: the postcondition. {s4} So it can fail two ways. Too weak, like true, and the postcondition fails. Too strong, like false, and it can't even hold on entry.

*Animation, slide S6-3 · Three duties*
- One live readout, `sum == triangle(idx)`, with its two sides as number wheels, and three empty slots below: *entry*, *lap*, *exit*.
- s1 (2.8 s): on "zero," (6.6 s) both wheels read 0; on "zero." (8.8 s) `0 == triangle(0) == 0`, and the *entry* slot fills green.
- s2 (9.8 s): *for example* mid-loop, `idx = 3`, `sum = 6`. On "one" (12.1 s) `idx` rolls to 4; on "sum," (14.3 s) `sum` rolls 6 → 10; on "still" (15.8 s) the right side reads `triangle(4) = 10`, the sides agree, and the *lap* slot fills.
- s3 (18.2 s): on "false," (22.1 s) `idx <= n` and `!(idx < n)` slide together and fuse into `idx == n` on "equals" (24.1 s). On "triangle of n:" (26.1–26.7 s) `n` drops into the readout, which slides up into the function's `ensures` row on "postcondition." (27.4 s); the *exit* slot fills.
- s4 (28.8 s): two side panels with `curves`, its only use, about 1.5 s each. On "weak," (31.1 s) the `invariant true` panel's tone curve flattens to a mid-grey wash: it says nothing, so nothing follows; red `postcondition not satisfied` on "fails." (33.4 s). On "strong," (34.6 s) the `invariant false` panel's curve crushes to near-black: nothing can satisfy it; red `invariant not satisfied before loop` on "entry." (37.4 s).

**S6.4: Your turn: say it again?** *(pause 2)*
- Take out the third invariant, `triangle(n as nat) <= u32::MAX`. The function's `requires` says exactly the same thing, and the loop never changes n.
- *The function already requires this. Does the loop still verify?* *[countdown ring, 4 s]*
- Reveal: no. `error: assertion failed` under `sum + idx <= u32::MAX` (the `assert … by` line); `4 verified, 1 errors` (`22_loop_isolation.rs`). Inside the loop nothing says `triangle(n)` fits, though the lemma is still called. Not an overflow error: the assert comes first.

*Voiceover (recorded, F19, 29.2 s; cues s1 1.5 · s2 11.5 · s3 19.5; gap 4.0 s at 15.5):*
> Here's one to try. {s1} Take out the third invariant: triangle of n fits. The function's requires says exactly the same thing, and the loop never changes n. {s2} The function already requires this. Does the loop still verify? `<gap 4>` {s3} No. Assertion failed, inside the loop. The lemma is still called, but inside the loop, nothing says triangle of n fits.

*Animation, slide S6-4 · Your turn: say it again?*
- `loop_triangle` on its tall card.
- s1 (1.5 s): on "Take" (1.5 s) the third invariant lifts out of the block and fades, leaving a gap. On "requires" (6.4 s) the same line in the `requires` glows gold. On "never" (9.8 s) a small pin sticks into the `n` of `while idx < n`: *constant*.
- s2 (11.5 s): the question appears bottom-left. Everything is still by "verify?" (14.6 s); the countdown ring runs top-right through the gap; nothing else moves.
- s3 (19.5 s): on "No." the assert line is underlined red and the strip shows the error. On "lemma" (23.5 s) the lemma call lights teal and its fact travels up as a small card toward the assert; on "nothing" (26.5 s) the card arrives at a gold socket in the invariant block's gap, where `triangle(n as nat) <= u32::MAX` used to sit, and finds it empty.

**S6.5: Loop isolation**
- Verus checks a loop as if it were a separate function, sealed in a box. The only facts that pass through the wall are the invariants. The function's `requires` stays outside.
- That keeps each question to the solver small, but anything the loop needs, you say again. Put the line back, and it verifies.
- Or opt out, for a function or a single loop: `#[verifier::loop_isolation(false)]` (`22b_loop_isolation_false.rs` verifies).

*Voiceover (recorded, F20, 28.0 s; cues s1 2.6 · s2 11.2 · s3 14.4 · s4 23.0):*
> This is loop isolation. {s1} Verus checks a loop as if it were a separate function, sealed in a box. The only facts that pass through the wall are the invariants. {s2} The function's requires stays outside. {s3} That keeps each question to the solver small, but anything the loop needs, you say again. Put the line back, and it verifies. {s4} Or opt out, for a function or a single loop, with loop isolation false.

*Animation, slide S6-5 · Loop isolation*
- A dashed blue outline, `loop_triangle`, with the lilac `requires` card at its top and the loop as a box inside.
- s1 (2.6 s): on "sealed" (6.1 s) the loop box's walls thicken and fill with fine diagonal hatching, `lines` masked to the walls (its only use), the stripes scrolling inward for about two seconds and then holding still as a plain hatched wall. On "pass" (8.7 s) three teal slips, the invariants, slide through three slots in the wall.
- s2 (11.2 s): on "outside." (13.5 s) a lilac slip from the `requires` card slides to the wall and stops flat against it: no slot.
- s3 (14.4 s): on "question" (15.4 s) a small question slip leaves the box for the Z3 machine (recurring element 1) at the right. On "again." (19.8 s) the missing line is written onto a new teal slip, a fourth slot opens, and it passes through; on "verifies." (21.8 s) the strip turns green.
- s4 (23.0 s): on "opt" (23.4 s) `#[verifier::loop_isolation(false)]` appears above the function; on "isolation" (26.6 s) a door swings open in the wall.

---

## S7. Early exits, for loops, iterators (~1.7 min) *[pp. 66–72]*

**S7.1: Leaving early**
- A loop that checks for overflow at run time and, if the sum will not fit, breaks out with the largest `u32`:
  ```rust
  while idx < n
      invariant_except_break
          idx <= n,
          sum == triangle(idx as nat),
      ensures
          sum == triangle(n as nat)
              || (sum == 0xffff_ffff
              && triangle(n as nat) > u32::MAX),
      decreases n - idx,
  {
      idx = idx + 1;
      if sum as u64 + idx as u64 > u32::MAX as u64 {
          proof {
              triangle_is_monotonic(idx as nat, n as nat);
          }
          sum = 0xffff_ffff;
          break;
      }
      sum = sum + idx;
  }
  ```
- After a `break` the condition might not be false, so invariants that do not hold at the break are written `invariant_except_break`, and the loop gets its own `ensures`: what is true at either exit (`31_break.rs`: `5 verified, 0 errors`).
- With plain `invariant`: `error: loop invariant not satisfied`, `failed this invariant` under `sum == triangle(idx as nat)`, `at this loop exit` under `break;`, and the hint: `(hint: if this is not supposed to be true at the break, use \`invariant_except_break\` for it instead of \`invariant\`, and use \`ensures\` for what is true at the break)` (`32_break_plaininv.rs`).
- A `return` needs none of this: the function's `ensures` already covers it.

*Voiceover (recorded, F21, 40.2 s; cues s1 9.9 · s2 16.0 · s3 27.1 · s4 33.5 · s5 36.0):*
> Loops don't always run to the end. This one checks for overflow at run time, and if the sum won't fit, it breaks out with the largest u32. {s1} A break leaves the track through a side gate, so after the loop, the condition might not be false. {s2} So the checkpoint splits. Invariants that don't hold at the break are written invariant except break. And the loop gets its own ensures: what's true at either exit. {s3} Write plain invariant instead, and Verus points at the break: loop invariant not satisfied. {s4} Then it prints the fix, in a hint. {s5} A return needs none of this: the function's ensures already covers it.

*Animation, slide S7-1 · Leaving early*
- The loop at the left. On "time," (4.6 s) the `u64` test line lights blue; on "largest" (7.8 s) `0xffff_ffff` is highlighted.
- s1 (9.9 s): a callback to S6-2's track, small, at the right, flag at the top. On "gate," (11.8 s) a gate swings open in the track's outer edge, labelled `break`, and the car takes it. On "false." (15.0 s) the sign `idx < n` over the gate shows a *?*.
- s2 (16.0 s): the main beat. On "splits." (16.9 s) the flag splits in two: the one left at the lap line now reads `invariant_except_break` *(every lap, not at the break)*. On "ensures:" (24.0 s) a second flag, the loop's `ensures`, is planted on the road out, where the track's end and the side gate meet; on "either" (25.8 s) both exits light.
- s3 (27.1 s): on "plain" (27.5 s) the first flag's label changes back to `invariant` (red tint). On "break:" (30.2 s) a red pointer from the strip's error lands on the side gate and on `break;` in the code.
- s4 (33.5 s): on "prints" (33.8 s) the hint types itself out in grey under the error, one clause at a time.
- s5 (36.0 s): on "return" (36.3 s) a third exit, a short chute from the middle of the track, runs straight to the function's `ensures` card; on "covers" (39.7 s) the card ticks.

**S7.2: for loops**
- The same sum over the range `0..n`:
  ```rust
  fn for_loop_triangle(n: u32) -> (sum: u32)
      requires
          triangle(n as nat) <= u32::MAX,
      ensures
          sum == triangle(n as nat),
  {
      let mut sum: u32 = 0;
      for idx in 0..n
          invariant
              sum == triangle(idx as nat),
              triangle(n as nat) <= u32::MAX,
      {
          assert(sum + idx + 1 <= u32::MAX) by {
              triangle_is_monotonic((idx + 1) as nat, n as nat);
          }
          sum = sum + idx + 1;
      }
      sum
  }
  ```
- Four lines are gone: the counter, its increment, its bound and `decreases`. A `for` loop counts for you, and Verus knows it ends (`34_for.rs`: `5 verified, 0 errors`).
- In the body `idx` runs from 0 to n − 1, so the body adds `idx + 1`.
- Loop isolation still applies: drop the invariant that `triangle(n)` fits and the assertion fails (`34b_for_iso.rs`).

*Voiceover (recorded, F22, 27.4 s; cues s1 5.1 · s2 14.3 · s3 21.0):*
> For loops work too. Here's the same sum over the range zero to n. {s1} Four lines are gone: the counter, its increment, its bound, and decreases. A for loop counts for you, and Verus knows it ends. {s2} In the body, idx runs from zero to n minus one, so the body adds idx plus one. {s3} Loop isolation still applies. Drop the invariant that triangle of n fits, and the assertion fails.

*Animation, slide S7-2 · for loops*
- `for_loop_triangle` at the left; on "range" (3.2 s) `0..n` is highlighted.
- s1 (5.1 s): at the right, the four lines the `while` version needed, as four strips. They fold onto each other like an accordion, one per word: `let mut idx: u32 = 0;` on "counter," (6.6 s), `idx = idx + 1;` on "increment," (7.4 s), `idx <= n,` on "bound," (8.4 s), `decreases n - idx,` on "decreases." (9.2 s). On "counts" (11.1 s) the folded stack shrinks and slides into the `0..n` of the `for` header.
- s2 (14.3 s): a ruler under the code with a half-open bracket `[0, n)`. On "from" (16.1 s) a marker steps 0, 1, 2 … and stops one short of n on "minus one," (17.1–17.5 s). On "plus" (19.8 s) the two `idx + 1` in the body glow gold.
- s3 (21.0 s): a callback to S6-5's wall: on "isolation" (21.2 s) a thin hatched outline closes round the loop body. On "Drop" (23.1 s) the `triangle(n)` invariant is struck; on "fails." (26.6 s) the assert line is underlined red and the strip shows `assertion failed`.

**S7.3: Naming the iterator**
- A `for` loop over an iterator, named `iter` (A.9: `v.iter()`, not `vec_iter(v)`):
  ```rust
  fn all_positive(v: &Vec<u8>) -> (b: bool)
      ensures
          b <==> (forall|i: int| 0 <= i < v.len() ==> v[i] > 0),
  {
      let mut b: bool = true;
      for x in iter: v.iter()
          invariant
              b <==> (forall|i: int| 0 <= i < iter.index() ==> v[i] > 0),
      {
          b = b && *x > 0;
      }
      b
  }
  ```
- The name gives the proof ghost state: `iter.seq()` is everything the loop will see, known up front (a prophetic value); `iter.index()` is how far it has got. The invariant covers every element before the index; at the end the index has reached the end, so the whole vector is covered. Verified (`35b_iter_plain.rs`).
- If the counter is all you need, skip the name: `for x in 0..10`.

*Voiceover (recorded, F23, 35.0 s; cues s1 11.4 · s2 20.1 · s3 26.6 · s4 32.3):*
> A for loop can also run over an iterator, like this one over a vector. all_positive checks that every byte is above zero, and it names its iterator: iter. {s1} The name gives the proof ghost state. iter dot seq is everything the loop will see, known up front: a prophetic value. {s2} iter dot index is how far it has got. The invariant covers every element before the index. {s3} At the end, the index has reached the end, so the whole vector is covered. Verified. {s4} If the counter is all you need, skip the name.

*Animation, slide S7-3 · Naming the iterator*
- The code at the left; at the right the vector as a row of blue cells `3, 1, 4, 1, 5` (*for example*). On "iterator:" (9.4 s) a small name tag `iter` hangs on the `v.iter()` in the code.
- s1 (11.4 s): above the row, a closed panel labelled `iter.seq()`. On "known" (17.2 s) its slats turn open with `venetian-blinds`, its only use, in about a second and a half: all five values show at once, before the loop has read any. On "prophetic" (18.5 s) a lilac label: *known up front*.
- s2 (20.1 s): on "index" (20.6 s) a teal cursor `iter.index()` appears at 0 and steps 1, 2, 3; on "before" (25.0 s) the cells left of the cursor shade green and `0 <= i < iter.index()` is highlighted in the invariant.
- s3 (26.6 s): on "reached" (28.1 s) the cursor reaches 5; on "covered." (30.4 s) the shading spans the row; on "Verified." (31.0 s) the strip turns green.
- s4 (32.3 s): on "skip" (34.1 s) a thin strip slides in below: `for x in 0..10`, its counter `x` doing the job.

---

## S8. When one number isn't enough (~1.1 min) *[pp. 73–77]*

**S8.1: Two numbers: Ackermann**
- Ackermann's function: no single number goes down in every call.
  ```rust
  spec fn ackermann(m: nat, n: nat) -> nat
      decreases m, n,
  {
      if m == 0 {
          n + 1
      } else if n == 0 {
          ackermann((m - 1) as nat, 1)
      } else {
          ackermann((m - 1) as nat, ackermann(m, (n - 1) as nat))
      }
  }
  ```
- The inner call lowers n but keeps m; the outer calls lower m but pass any n at all, even a bigger one. So `decreases m, n` reads like an odometer: either the first goes down, or it stays and the second goes down.
- With fuel the solver even checks a value: `reveal_with_fuel(ackermann, 9); assert(ackermann(2, 3) == 9);` (`36_ack.rs`: `3 verified, 0 errors`; A.10).
- Say just `decreases m`: `error: could not prove termination` under `ackermann(m, (n - 1) as nat)` (`36b_ack_single.rs`).

*Voiceover (recorded, F24, 33.6 s; cues s1 5.7 · s2 9.0 · s3 13.9 · s4 29.5):*
> Sometimes no single number goes down. Ackermann's function is the classic case. {s1} The inner call lowers n but keeps m. {s2} The outer calls lower m, but pass any n at all, even a bigger one. {s3} So the decreases clause has two numbers, m then n, read like an odometer: either the first goes down, or it stays and the second goes down. Every call does one or the other, and with fuel, the solver even checks a value. {s4} Say just decreases m, and the inner call can't be shown to end.

*Animation, slide S8-1 · Two numbers: Ackermann*
- The lilac card at the left; at the right a slate counter with two wheels, `m` and `n`, reading *2 3* (*for example*).
- s1 (5.7 s): on "lowers" (6.4 s) only the right wheel clicks down: *2 2*. On "keeps" (7.7 s) a small clamp closes on the left wheel.
- s2 (9.0 s): on "lower" (9.8 s) the left wheel clicks down to 1. On "any" (11.4 s) the right wheel spins freely and, on "bigger" (12.9 s), stops on 9: *1 9*.
- s3 (13.9 s): on "two" (15.6 s) `decreases m, n` lights. On "either" (19.8 s) and "or" (21.3 s) the two moves replay small, the left wheel drawn larger as the one that decides. On "checks" (28.1 s) a small test card, `ackermann(2, 3) == 9`, turns green.
- s4 (29.5 s): on "just" (29.8 s) the clause becomes `decreases m,` and the right wheel greys out: no longer counted. On "inner" (31.6 s) the inner call replays: the left wheel does not move and nothing counted changes; on "can't" (32.2 s) the strip shows the error.

**S8.2: Functions that call each other**
- `is_even` calls `is_odd`, which calls `is_even`, stepping toward zero from either side:
  ```rust
  spec fn is_even(i: int) -> bool
      decreases abs(i),
  {
      if i == 0 { true } else if i > 0 { is_odd(i - 1) } else { is_odd(i + 1) }
  }
  spec fn is_odd(i: int) -> bool
      decreases abs(i),
  {
      if i == 0 { false } else if i > 0 { is_even(i - 1) } else { is_even(i + 1) }
  }
  ```
  (`abs` is the spec function `if i < 0 { -i } else { i }`.)
- Functions that call each other share one measure: here, `abs(i)`. Each call moves one step closer to zero (`37_mutual.rs`: `6 verified, 0 errors`).
- If one call does not lower the measure (a variant where `is_odd(i)` is `!is_even(i)`), a second number breaks the tie: `decreases abs(i), 0int` for `is_even`, `decreases abs(i), 1int` for `is_odd` (`38_mutual_lex.rs`).

*Voiceover (recorded, F25, 31.3 s; cues s1 10.1 · s2 15.7 · s3 23.5):*
> Functions can also call each other. is_even calls is_odd, which calls is_even, stepping toward zero from either side. {s1} Functions that call each other share one measure: here, the absolute value of i. {s2} From three or from minus three, each call moves one step closer to zero, and the measure falls until it reaches zero. {s3} And if one call doesn't lower the measure, a second number can break the tie: zero for is_even, one for is_odd.

*Animation, slide S8-2 · Functions that call each other*
- The card at the left; at the right a table-tennis table seen from above, a paddle `is_even` at one end and `is_odd` at the other. On "odd," (4.3 s) a ball marked *3* crosses to `is_odd` and becomes *2*; on "even," (6.2 s) it comes back as *1*.
- s1 (10.1 s): on "share" (11.5 s) one scoreboard rises over the net, shared by both ends, labelled `abs(i)`; on "absolute" (13.8 s) it shows *3*.
- s2 (15.7 s): a rally from *3* on "three" (16.1 s) and another from *−3* on "minus" (17.0 s). The ball's path is drawn as a zigzag band, `zigzag` masked to a funnel that narrows toward the net (its only use): on "falls" (21.6 s) the zigzag's amplitude shrinks with each crossing, and on "zero." (22.8 s) it is flat. The scoreboard counts 3, 2, 1, 0.
- s3 (23.5 s): on "doesn't" (24.6 s) one crossing leaves the ball's number unchanged and the scoreboard stalls. On "second" (26.2 s) a small second digit appears on the scoreboard; it reads *0* on "even," (29.4 s) for `is_even` and *1* on "odd." (31.0 s) for `is_odd`, so the call from `is_odd` to `is_even` still counts down.

---

## S9. Structs and enums (~1.1 min) *[pp. 78–82]*

**S9.1: Structs**
- A `Point` with two `i64` fields; `len2`, a spec method, is its squared length in unbounded integers; `rotate_90` turns it a quarter turn and promises the squared length stays the same (A.11):
  ```rust
  struct Point { x: i64, y: i64 }

  impl Point {
      spec fn len2(&self) -> int {
          self.x * self.x + self.y * self.y
      }
  }

  fn rotate_90(p: Point) -> (o: Point)
      requires p.y > i64::MIN,
      ensures o.len2() == p.len2(),
  {
      let o = Point { x: -p.y, y: p.x };
      assert((-p.y) * (-p.y) == p.y * p.y) by(nonlinear_arith);
      o
  }
  ```
- Drop the `requires`: `possible arithmetic underflow/overflow` under `-p.y`; the most negative `i64` has no positive twin.
- Drop the `by(nonlinear_arith)` line: `postcondition not satisfied` under `o.len2() == p.len2()`. Products of variables need that nudge.
- With all three lines, it verifies (`40c_struct_i64.rs`).

*Voiceover (recorded, F26, 32.9 s; cues s1 11.0 · s2 16.5 · s3 24.1 · s4 30.5):*
> Your own datatypes work in specs too. A Point has two i64 fields, and len2, a spec method, is its squared length, in unbounded integers. {s1} rotate_90 turns it a quarter turn and promises the squared length stays the same. {s2} Drop the requires, and minus p dot y can overflow: the most negative i64 has no positive twin. {s3} Drop the nonlinear arith line, and the postcondition fails. Products of variables need that nudge. {s4} With all three lines, it verifies.

*Animation, slide S9-1 · Structs*
- The code at the left; at the right a grid, with `p = (3, 1)` (*for example*) as an arrow from the origin. On "squared" (8.1 s) a lilac square grows on the arrow, labelled `len2 = 10`.
- s1 (11.0 s): the main beat. On "quarter" (12.7 s) the arrow and its square turn a quarter turn together to `o = (−1, 3)`. On "same." (15.6 s) a ghost outline of the first square settles over the new one: the same size.
- s2 (16.5 s): on "Drop" (16.5 s) the `requires` line is struck. A slate number line from `i64::MIN` to `i64::MAX` appears under the grid; on "minus" (17.9 s) a marker at `i64::MIN` flips across zero and overshoots past `i64::MAX`, falling off the end on "twin." (23.2 s). The strip shows the overflow error.
- s3 (24.1 s): on "nonlinear" (24.5 s) the assert line is struck; on "fails." (27.0 s) the strip shows `postcondition not satisfied`. On "Products" (27.9 s) `(-p.y) * (-p.y)` and `p.y * p.y` stand side by side, slightly out of line; on "nudge." (29.7 s) a small push slides them into line.
- s4 (30.5 s): all three lines back; on "verifies." (31.9 s) the strip turns green.

**S9.2: Enums**
- `enum Beverage { Coffee { creamers: u8, sugar: bool }, Soda { flavor: u8 }, Water { ice: bool } }`.
- Specs get three shorthands: `bev is Coffee` asks which variant (and `!is` its negation); `bev->creamers` reads a field of that variant with no `match`; `matches` tests a pattern and binds its fields for the rest of the expression, as in `l matches Life::Mammal { legs, .. } && legs == 4`. A kangaroo has two legs, so it is not cuddly (`41_enum.rs`).
- They work in exec contracts too:
  ```rust
  fn add_cream(bev: Beverage) -> (out: Beverage)
      requires bev is Coffee, bev->creamers < 255,
      ensures out is Coffee, out->creamers == bev->creamers + 1,
  ```
  It verifies (`41c_exec_enum.rs`).

*Voiceover (recorded, F27, 32.8 s; cues s1 6.6 · s2 12.5 · s3 17.0 · s4 25.8):*
> Enums work too. A Beverage is coffee, soda or water, each with its own fields. {s1} Specs get three shorthands. bev is Coffee asks which variant it is. {s2} bev arrow creamers reads a field of that variant, with no match. {s3} And matches tests a pattern and binds its fields for the rest of the expression. A kangaroo has two legs, so it isn't cuddly. {s4} They work in exec contracts too. add_cream promises coffee with exactly one more creamer, and it verifies.

*Animation, slide S9-2 · Enums*
- A shell game (*illustration*): three upturned cups on a table, labelled *Coffee*, *Soda* and *Water*, each with a tag of its variant's fields. The value `bev` is the ball under one of them. On "Beverage" (1.8 s) the cups shuffle once; on "fields." (5.5 s) the tags flip open.
- s1 (6.6 s): on "is" (9.5 s) only the *Coffee* cup lifts, and the ball is under it: `bev is Coffee`, true. `!is` sits small beside it.
- s2 (12.5 s): on "reads" (14.0 s), with the variant already known, a reading `creamers` rises from the ball without the other two cups moving. On "no" (15.9 s) a ghost `match`, which would lift all three cups in turn, is struck out.
- s3 (17.0 s): a second round with cups labelled by `Life` variants. On "pattern" (18.4 s) the pattern `Life::Mammal { legs, .. }` is chalked on the table and the *Mammal* cup lifts, showing a kangaroo card. On "binds" (19.2 s) `legs` lifts off the card as the value *2*. On "cuddly." (24.5 s) `legs == 4` reads `2 == 4` and goes false.
- s4 (25.8 s): back to the first table and `add_cream`'s contract; on "creamer," (31.0 s) the *Coffee* tag's creamers count ticks up by one; on "verifies." (32.0 s) the strip turns green.

---

## S10. Seq, Set, Map (~2.7 min) *[pp. 83–92, 95]*

**S10.1: Three shapes of data**
- Specs get mathematical collections (`vstd`):
  - a `Seq` is a row of numbered cells: `seq![0, 10, 20, 30, 40]`, index it (`s[2]`) or slice it (`s[2..4]`);
  - a `Set` is a cloud of values, no order, no repeats: `set![…]`, `contains(20)`;
  - a `Map` pairs keys with values: `map![0 => 0, 10 => 100, …]`; its domain `dom()` is the set of keys; `m[20]`.
- Their lengths are `nat`, not `usize`. No capacity, no allocation, no overflow: they exist only in specs and proofs (`50_coll1.rs`, `51_coll2.rs`).

*Voiceover (recorded, F28, 29.9 s; cues s1 5.0 · s2 9.7 · s3 16.0 · s4 20.9):*
> Now from numbers to data. Specs get mathematical collections. {s1} A Seq is a row of numbered cells: index it, or slice it. {s2} A Set is a cloud of values: no order, no repeats. You ask what it contains. {s3} A Map pairs keys with values. Its domain is the set of keys. {s4} Their lengths are nats, not usizes. No capacity, no allocation, no overflow: they exist only in specs and proofs.

*Animation, slide S10-1 · Three shapes of data*
- One set of five value chips, `0, 10, 20, 30, 40`, rearranges itself three times (a layout morph); the chips keep their identity throughout.
- s1 (5.0 s): the chips line up in numbered cells. On "index" (7.9 s) `s[2]` lifts chip 20; on "slice" (8.6 s) a bracket `s[2..4]` takes 20 and 30.
- s2 (9.7 s): on "cloud" (10.6 s) the cells dissolve, the index numbers fall away, and the chips drift into a loose cloud. On "repeats." (13.1 s) a second *20* (*illustration*) drifts in and merges into the first. On "contains." (14.8 s) `contains(20)` ticks.
- s3 (16.0 s): on "pairs" (16.6 s) each chip pulls a partner chip under it: 0 → 0, 10 → 100, 20 → 200 …; on "domain" (19.0 s) `dom()` loops around the top row.
- s4 (20.9 s): on "nats," (21.7 s) a `len()` tag reads `: nat`. On "capacity," (23.9 s) a dotted capacity box drawn round the chips fades away. On "specs" (28.3 s) a thin lilac-and-teal frame closes round all three.

**S10.2: Finite, infinite, and closures**
- `Seq`, `Set` and `Map` are always finite. `Set::range(0, 41).filter(|i: int| i % 10 == 0)` is a small finite set; `ISet::new(|i: int| i % 10 == 0)` is every multiple of ten. An `ISet` may be infinite.
- The price: insert a new element into a `Set` and its length goes up by one; for an `ISet` the solver cannot say (`56_iset_len.rs`).
- Those constructors take closures. In specs a closure is a value, of type `spec_fn(int) -> int` (mode spec). `Seq::new(5, |i: int| 10 * i)` fills five cells.
- A spec function can return one: `spec fn adder(x: int) -> spec_fn(int) -> int { |y: int| x + y }`, and `adder(10)(20) == 30` (`57_closures.rs`).

*Voiceover (recorded, F29, 43.5 s; cues s1 3.0 · s2 15.6 · s3 24.7 · s4 36.6):*
> Seq, Set and Map are always finite. {s1} Set range, filtered to multiples of ten, is a small finite set. ISet new, with the same test, is every multiple of ten, forever. An ISet may be infinite. {s2} The price: insert a new element into a Set, and its length goes up by one. For an ISet, the solver can't say. {s3} Those constructors take closures. In specs, a closure is just a value, of type spec fn. Seq new feeds this one zero to four and fills five cells. {s4} And a spec function can return one: adder of ten adds ten, so applied to twenty, it gives thirty.

*Animation, slide S10-2 · Finite, infinite, and closures*
- s1 (3.0 s): on "finite" (7.1 s) a small solid cloud forms, `{0, 10, 20, 30, 40}`. On "I-Set" (7.9 s) a dashed band appears with `0, 10, 20` on it. On "every" (11.0 s) the band repeats itself out to both edges and beyond with `tile`, its only use; on "infinite." (15.0 s) the tiling slows and holds.
- s2 (15.6 s): on "insert" (16.8 s) a new element, `7` (*for example*), drops into the `Set`; on "one." (21.0 s) its `len()` ticks 5 → 6. The same `7` drops into the band; on "can't" (23.4 s) its `len()` shows an amber *?*.
- s3 (24.7 s): on "closures." (26.1 s) `|i: int| 10 * i` lifts out of the `ISet::new` call as a card you could pick up. On "value," (29.2 s) the card gets a type label, `spec_fn(int) -> int`. On "zero" (33.8 s) the card is pressed onto an empty row like a stamp, five times, and on "fills" (34.9 s) the row reads `0, 10, 20, 30, 40`.
- s4 (36.6 s): on "return" (37.8 s) `adder(10)` hands out a new card, `|y: int| 10 + y`. On "twenty," (41.8 s) the card takes `20`; on "thirty." (42.8 s) `30` drops out.

**S10.3: Your turn: two equal sequences** *(pause 3)*
- A proof function that requires two sequences to be equal, and a test that builds the same sequence twice:
  ```rust
  proof fn check_eq(x: Seq<int>, y: Seq<int>)
      requires x == y,
  { }

  proof fn test_eq_fail() {
      let s1: Seq<int> = seq![0, 10, 20, 30, 40];
      let s2: Seq<int> = seq![0, 10] + seq![20] + seq![30, 40];
      check_eq(s1, s2);
  }
  ```
- `s1` is built in one piece, `s2` glued together from three. Same five elements, in the same order.
- *Does the call verify?* *[countdown ring, 4 s]*
- Reveal: no. `error: precondition not satisfied`, with `x == y` marked `failed precondition` and `check_eq(s1, s2)` underlined (`52_eq_fail.rs`).

*Voiceover (recorded, F30, 28.0 s; cues s1 7.3 · s2 17.3 · s3 22.7; gap 4.0 s at 18.7):*
> Here's one to try. A proof function, check_eq, requires two sequences to be equal. {s1} The test builds the same sequence twice: s1 in one piece, s2 glued together from three pieces. Same five elements, in the same order. {s2} Does the call verify? `<gap 4>` {s3} No. Precondition not satisfied: x equals y failed.

*Animation, slide S10-3 · Your turn: two equal sequences*
- The code at the left. On "requires" (4.8 s) `x == y` glows.
- s1 (7.3 s): on "piece," (11.1 s) `s1` is drawn at the right as one strip of five cells. On "glued" (12.6 s) `s2` assembles under it from three strips, `[0, 10]`, `[20]`, `[30, 40]`, sliding together and leaving two visible glue seams. On "order." (16.5 s) the two strips line up, one over the other.
- s2 (17.3 s): the question appears bottom-left. Everything is still by "verify?" (17.8 s); the countdown ring runs top-right through the gap; nothing else moves.
- s3 (22.7 s): on "No." `check_eq(s1, s2)` is underlined red; on "x" (25.9 s) `x == y` is marked `failed precondition` and the strip shows the error.

**S10.4: Equal, element by element**
- The solver sees two objects built differently, and it does not look inside to compare them.
- Comparing element by element is **extensional equality**, `=~=`. Assert it before the call, `assert(s1 =~= s2);`, and the call verifies (`53_eq_ok.rs`).
- Inside `assert`, `ensures` and `invariant`, plain `==` on collections already means `=~=`. A call's `requires` does not, so there you say it yourself. (The promotion happens only where `==` is written directly in those places: A.13.)

*Voiceover (recorded, F31, 33.4 s; cues s1 6.7 · s2 13.3 · s3 23.0):*
> Why not? The solver sees two objects built differently, and it doesn't look inside to compare them. {s1} Comparing element by element is extensional equality, written with tildes around an equals sign. {s2} Assert it before the call. The solver zips along the rows: same length, then each pair. Now they're equal, and the call verifies. {s3} Inside assert, ensures and invariant, plain double equals on collections already means this. A call's requires doesn't, so there you say it yourself.

*Animation, slide S10-4 · Equal, element by element*
- The two strips again, `s2` with its seams. On "differently," (3.2 s) each strip is covered by an opaque sleeve printed with its recipe (`seq![0, 10, 20, 30, 40]`, `seq![0, 10] + seq![20] + seq![30, 40]`); on "look" (4.6 s) a slate scanner passes over the two sleeves, which differ, and moves on.
- s1 (6.7 s): on "extensional" (8.9 s) `s1 =~= s2` is written large in teal mono; on "tildes" (11.1 s) the two tildes ripple once.
- s2 (13.3 s): `assert(s1 =~= s2);` slides in before the call and the sleeves slide off. The main beat: on "zips" (16.1 s) a zipper pull starts between the strips; on "length," (17.9 s) it first checks the ends, *5 == 5*; on "pair." (19.1 s) it runs along, closing the teeth pair by pair. On "verifies." (21.6 s) the call turns green.
- s3 (23.0 s): three keyword chips, `assert`, `ensures`, `invariant`, appear on "assert," (23.6 s), "ensures" (24.3 s), "invariant," (25.1 s); on "already" (28.2 s) each gets a small `~` badge, and `==` inside them reads as `=~=`. On "doesn't," (30.9 s) a fourth chip, `requires`, appears with no badge.

**S10.5: Induction over a set**
- Proofs about the size of a set often need induction too. This lemma says an intersection is no bigger than `s1`:
  ```rust
  pub proof fn lemma_len_intersect<A>(s1: Set<A>, s2: Set<A>)
      ensures
          s1.intersect(s2).len() <= s1.len(),
      decreases s1.len(),
  {
      if s1.is_empty() {
          assert(s1.intersect(s2).len() == 0) by {
              assert(s1.intersect(s2) =~= s1);
          }
      } else {
          let a = s1.choose();
          lemma_len_intersect(s1.remove(a), s2);
          assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {
              assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));
          }
      }
  }
  ```
- Same shape as before: remove one element and call the lemma on the smaller set, until it is empty. The solver does most of it alone; it needs the two `=~=` lines, where two sets are equal for a reason it will not check by itself (`55_intersect.rs`).
- Without them: `postcondition not satisfied` (`55b_intersect_naive.rs`).

*Voiceover (recorded, F32, 25.1 s; cues s1 8.2 · s2 14.6 · s3 22.8):*
> Proofs about the size of a set often need induction too. This lemma says an intersection is no bigger than s1. {s1} Same shape as before: remove one element and call the lemma on the smaller set, until it's empty. {s2} The solver does most of it alone. It needs these two lines, where two sets are equal for a reason it won't check by itself. {s3} Without them, the postcondition fails.

*Animation, slide S10-5 · Induction over a set*
- The teal lemma card at the left. At the right two overlapping clouds, `s1` and `s2` (*for example*), the overlap shaded; on "bigger" (6.3 s) a `≤` compares the shaded part with `s1`.
- s1 (8.2 s): the main beat. On "remove" (9.8 s) a pair of tweezers plucks one dot, `a = s1.choose()`, out of `s1`. On "call" (11.4 s) the smaller cloud is redrawn just inside the first, and the tweezers pluck again from it, and again, until on "empty." (13.7 s) the innermost cloud is empty.
- s2 (14.6 s): on "these" (17.5 s) the two `=~=` lines glow gold. On "equal" (19.5 s) each line's two sides are drawn as two small clouds side by side, which turn out to hold the same dots.
- s3 (22.8 s): on "Without" (22.8 s) the two lines are struck; on "fails." (24.3 s) the strip shows `postcondition not satisfied`.

---

## S11. Vec and its view (~0.7 min) *[pp. 93–94]*

**S11.1: Vec and its view**
- In exec code the everyday collection is `Vec`, and its standard methods have specs.
- Code works on the `Vec`; specs talk about its **view**, `v@`: a plain `Seq` of the same values. Every `push` updates both; `set(2, 21)` changes the view too:
  ```rust
  fn test_vec2() {
      let mut v: Vec<u32> = Vec::new();
      v.push(0);
      v.push(10);
      v.push(20);
      v.push(30);
      v.push(40);
      v.set(2, 21);
      assert(v@ =~= seq![0, 10, 21, 30, 40]);
      assert(v@[2..4] =~= seq![21, 30]);
  }
  ```
  It verifies (`58_vec.rs`; A.14).
- Indexing has a contract too: `let x = v[2];` on a two-element vector gives `error: precondition not satisfied` under `v[2]`, with `= note: failed precondition` (`58b_vec_oob.rs`). An out-of-bounds index is not a panic at run time; it is a proof that fails before anything runs.

*Voiceover (recorded, F33, 39.8 s; cues s1 6.1 · s2 18.8 · s3 22.7 · s4 26.4):*
> In exec code, the everyday collection is Vec, and its standard methods have specs. {s1} Code works on the Vec: boxes in memory, with spare capacity. Specs talk about its view, v at: a plain Seq of the same values. Every push updates both. {s2} Set cell two to twenty-one, and the view changes too. {s3} So you can assert things about the view. Verified. {s4} Indexing has a contract too. Read element two of a two-element vector: precondition not satisfied. An out-of-bounds index isn't a panic at run time. It's a proof that fails before anything runs.

*Animation, slide S11-1 · Vec and its view*
- The code at the left. On "specs." (5.0 s) small contract cards hang off `push` and `set` in the code.
- s1 (6.1 s): on "boxes" (8.0 s) a blue `Vec<u32>` row appears in the upper right: a pointer, five value cells and two greyed spare-capacity cells. On "view," (12.0 s) a light comes on above it and the row casts a lilac shadow on a floor below, labelled `v@ : Seq<u32>`: the values cast a shadow, the pointer and the spare capacity do not. On "push" (17.0 s) a push replays and the new cell and its shadow appear together.
- s2 (18.8 s): on "twenty-one," (20.1 s) cell 2 becomes *21*, and on "changes" (21.4 s) its shadow changes with it.
- s3 (22.7 s): on "assert" (23.2 s) a bracket closes over shadow cells 2 and 3, `v@[2..4] =~= seq![21, 30]`; on "Verified." (25.3 s) the strip turns green.
- s4 (26.4 s): a two-element vector and its two-cell shadow. On "Read" (28.6 s) an index arrow reaches for cell 2, past the end, into bare floor where there is no shadow; on "precondition" (31.4 s) the strip shows the error. On "before" (38.2 s) a small play button beside the code greys out: nothing ran.

---

## S12. Summing a Vec (~1.5 min) *(new example built from this video's ideas; checked as `60_vecsum.rs`)*

**S12.1: Same journey, new data**
- The triangle journey again, in miniature, on a vector of `u32`:
  ```rust
  spec fn sum(s: Seq<u32>) -> int
      decreases s.len(),
  {
      if s.len() == 0 { 0 } else { sum(s.drop_last()) + s.last() }
  }

  proof fn sum_bound(s: Seq<u32>)
      ensures
          0 <= sum(s) <= s.len() * u32::MAX,
      decreases s.len(),
  {
      if s.len() > 0 {
          sum_bound(s.drop_last());
      }
  }
  ```
- A recursive spec function (`sum`), a lemma by induction (`sum_bound`), and an exec function, `vec_sum(v: &Vec<u32>) -> (total: u64)`, with `requires v.len() <= 1_000_000` and `ensures total == sum(v@)`.
- Its loop invariant says how much is done: `total == sum(v@.take(i as int))`, the sum of the first i elements of the view. The only new thing is that the data is a sequence.

*Voiceover (recorded, F34, 35.1 s; cues s1 7.0 · s2 13.9 · s3 19.8 · s4 25.8):*
> Now all of it together, on a vector of u32. It's the triangle journey again, in miniature. {s1} A recursive spec function: the sum of a sequence is the sum of all but the last element, plus the last. {s2} A lemma by induction: the sum is at most the length times u32 max. {s3} And the exec function, vec_sum, for up to a million elements, returning a u64. {s4} Its loop invariant says how much is done: total is the sum of the first i elements of the view. The only new thing is that the data is a sequence.

*Animation, slide S12-1 · Same journey, new data*
- On "triangle" (4.2 s) three small pieces from earlier sit in a row at the top: the dot triangle (recurring element 4), the `triangle_is_monotonic` card and the `loop_triangle` card.
- s1 (7.0 s): on "recursive" (7.3 s) the dot triangle slides down and its rows straighten into a row of cells, *for example* `7, 2, 9, 4, 1, 3`, as `sum` types in beside it. On "last." (13.0 s) the last cell peels off and is added back: `sum(s.drop_last()) + s.last()`.
- s2 (13.9 s): on "lemma" (14.1 s) the monotonic card turns into `sum_bound`; on "length" (17.2 s) a ceiling `s.len() * u32::MAX` settles above the row of cells.
- s3 (19.8 s): on "vec" (21.2 s) the loop card turns into `vec_sum`'s contract card (recurring element 2); `1_000_000` lights on "million" (22.6 s) and `u64` on "u-sixty-four." (24.3 s).
- s4 (25.8 s): a callback to S11-1's shadow: the cells become a `Vec` row with its shadow `v@`. On "first" (30.0 s) the prefix `v@.take(i)` shades green with the running total riding on it, then advances one cell.

**S12.2: Every ghost line has a job**
- The loop of `vec_sum`, with its three ghost lines:
  ```rust
  let mut total: u64 = 0;
  let mut i: usize = 0;
  while i < v.len()
      invariant
          i <= v.len() <= 1_000_000,
          total == sum(v@.take(i as int)),
      decreases v.len() - i,
  {
      proof {
          sum_bound(v@.take(i as int));
          assert(v@.take(i + 1).drop_last() =~= v@.take(i as int));
      }
      total = total + v[i] as u64;
      i = i + 1;
  }
  assert(v@.take(i as int) =~= v@);
  total
  ```
- Take each one out, one file each:
  - without `sum_bound(…)`: `possible arithmetic underflow/overflow` under `total + v[i] as u64`; nothing proves the total fits (`63_vecsum_nobound.rs`);
  - without the `=~=` inside the loop: `invariant not satisfied at end of loop body` under `total == sum(v@.take(i as int))`; the solver cannot see that a prefix one longer, minus its last element, is the old prefix (`62_vecsum_noext.rs`);
  - without the final `=~=`: `postcondition not satisfied` under `total == sum(v@)`, `at the end of the function body` at `total`; the full prefix is the whole vector (`64_vecsum_noend.rs`).
- All three in: `5 verified, 0 errors`.

*Voiceover (recorded, F35, 31.8 s; cues s1 6.0 · s2 11.7 · s3 22.5 · s4 29.6):*
> Here's the loop, with three ghost lines in teal. Take each one out to see its job. {s1} Without sum_bound, the addition might overflow: nothing proves the total fits. {s2} Without the equality inside the loop, the invariant isn't maintained: the solver can't see that a prefix one longer, minus its last element, is the old prefix. {s3} Without the last one, the postcondition fails: the solver doesn't see that the full prefix is the whole vector. {s4} All three in, and it verifies.

*Animation, slide S12-2 · Every ghost line has a job*
- The loop is drawn as a tower of blocks, one per line, the three ghost lines in teal; on "teal." (2.5 s) they glow. On "Take" (3.4 s) the tower is ready.
- s1 (6.0 s): on "Without" (6.0 s) the `sum_bound` block slides out sideways. The block it propped, `total = total + v[i] as u64;`, cracks red, and on "overflow:" (8.2 s) the strip shows the error. The block slides back and the crack closes.
- s2 (11.7 s): on "equality" (12.2 s) the inner `=~=` block slides out; the invariant block `total == sum(v@.take(i as int))` cracks on "maintained:" (15.0 s). On "prefix" (17.8 s) a tiny strip shows `take(i + 1)`, dropping its last cell on "minus" (19.2 s) and matching `take(i)` on "old" (21.0 s). Back in.
- s3 (22.5 s): on "last" (23.0 s) the final assert block slides out from the base; the function's `ensures` block cracks on "fails:" (24.6 s); on "whole" (28.3 s) a bracket shows the full prefix covering the whole vector. Back in.
- s4 (29.6 s): on "All" (29.6 s) the tower stands whole; on "verifies." (31.0 s) the strip reads `5 verified, 0 errors`.

**S12.3: What ships**
- Compile it (`--compile`). The spec function and the lemma vanish; in `vec_sum`, every contract, invariant and proof line goes.
- What is left is a plain Rust `while` loop.
- Run it on `4000000000, 4000000000, 7`: it prints `8000000007`, more than a `u32` holds, which is why `total` is a `u64` (`67_vecsum_run.rs`).
- What ships is the loop you would have written anyway. What does not ship is the reason it is right.

*Voiceover (recorded, F36, 25.4 s; cues s1 2.0 · s2 9.6 · s3 12.6 · s4 20.2):*
> Finally, compile it. {s1} The spec function and the lemma vanish, and in vec_sum, every contract, invariant and proof line fades away. {s2} What's left is a plain Rust while loop. {s3} Run it on four billion, four billion and seven: it prints eight billion and seven, which is why the total is a u64. {s4} What ships is the loop you'd have written anyway. What doesn't ship is the reason it's right.

*Animation, slide S12-3 · What ships*
- `vec_sum` in full on a tall card, with chips for `spec fn sum` and `proof fn sum_bound` beside it. On "compile" (0.9 s) `verus vec_sum.rs --compile` types into a small terminal.
- s1 (2.0 s): rain begins over the code with `rain-fall`, its only use, for about six seconds. On "vanish," (3.6 s) the lilac and teal chips run like wet ink and are gone. On "every" (5.6 s) the lilac and teal lines in `vec_sum` streak and wash off, top to bottom; the blue lines stay. On "away." (8.7 s) the rain stops.
- s2 (9.6 s): on "plain" (10.6 s) the blue lines that remain slide together and close the gaps: a plain `while` loop.
- s3 (12.6 s): the terminal runs it. On "four" (13.1 s) the three inputs type in; on "eight" (16.0 s) `8000000007` prints. On "why" (17.6 s) a short scale appears beside it: a `u32` ceiling at 4 294 967 295 that the value is far above, and a `u64` bracket that holds it, on "u-sixty-four." (18.6 s).
- s4 (20.2 s): on "ships" (20.4 s) the caption *What ships is the loop you'd have written anyway.* and on "doesn't" (23.2 s) its second line, *What doesn't ship is the reason it's right.*

---

## S13. Outro (~0.7 min) *(recap)*

**S13.1: Down to zero**
- Four things to take away, each with its colour chip:
  1. *Recursion must end:* recursive spec and proof functions need a `decreases` measure; in exec code it is a lint (lilac).
  2. *Fuel:* the solver unfolds a definition only so far, and `reveal_with_fuel` raises the budget (slate).
  3. *Induction is recursion:* a lemma that calls itself on something smaller proves a fact for every n (teal).
  4. *Invariants:* a loop is checked on its own, so its invariant must hold on entry, survive every lap and be enough at the exit (blue).
- One more thing to notice, over `all_positive`'s `forall|i: int| 0 <= i < iter.index() ==> v[i] > 0`: a `forall` covers infinitely many values, and the solver only uses it where something in the proof points.
- End card: *Down to Zero*.

*Voiceover (recorded, F37, 43.7 s; cues s1 2.3 · s2 10.6 · s3 17.8 · s4 24.6 · s5 33.8 · s6 42.4):*
> Four things to take away. {s1} Recursion must end: recursive spec and proof functions need a decreases measure. In exec code, it's a lint. {s2} Fuel: the solver unfolds a definition only so far, and reveal with fuel raises the budget. {s3} Induction is recursion: a lemma that calls itself on something smaller proves a fact for every n. {s4} And invariants: a loop is checked on its own, so its invariant must hold on entry, survive every lap, and be enough at the exit. {s5} One more thing to notice: a for all covers infinitely many values, and the solver only uses it where something in the proof points. {s6} Down to zero.

*Animation, slide S13-1 · Down to zero*
- Each recap row appears on its cue with a small callback beside it, each playing once and then holding still:
  - s1 (2.3 s), *Recursion must end*: S2-2's ring unbends into its staircase and the puck lands on the floor on "measure." (7.3 s); on "lint." (9.6 s) S4-3's small switch appears beside it.
  - s2 (10.6 s), *Fuel*: the gauge swings from 1 to 11 on "raises" (16.2 s).
  - s3 (17.8 s), *Induction is recursion*: five dominoes fall in a chain on "proves" (22.3 s).
  - s4 (24.6 s), *Invariants*: the car laps the track once; tally marks chalk on "entry," (29.7 s), "lap," (31.2 s) and "exit." (32.8 s).
- s5 (33.8 s): a gold box with the `forall` line. On "infinitely" (36.7 s) a row of `i` cells runs off both edges. On "points." (41.2 s) three small gold pointers touch three of the cells, and only those cells light (gold: what the solver sees).
- s6 (42.4 s): the recap dims, and the 55-dot triangle (recurring element 4) appears and loses its rows from the bottom up, one every tenth of a second, until on "zero." (43.0 s) no dots are left. The end card: *Down to Zero*.

---

## Appendix A: Facts and corrections

All from the Check notes of `products/verified-rust/OUTLINE.md` (Part 2), run with Verus 0.2026.12.05.6b7d896; file names are the check files.

1. **`bogus` and `exploit_bogus` (S2.1).** The source's comment says "error due to nontermination"; the real message is `error: recursive function must have a \`decreases\` clause`, caret under `fn bogus(i: int) -> int`, with no results line: Verus stops before the solver (`01_bogus.rs`). The source's `exploit_bogus` cannot be run, because Verus rejects `bogus` first; the video shows the `0 == 1` argument as an illustration, not as code.
2. **Bad `decreases` (S2.2).** `decreases n` with the call `triangle(n)`: `error: could not prove termination`, caret under `triangle(n)`; `1 verified, 1 errors` (`04_triangle_baddecreases.rs`). Without `decreases` at all: the missing-clause error (`03_triangle_nodecreases.rs`).
3. **Fuel (S3.2).** 11 is the least that works for `triangle(10) == 55` (`06b_fuel_10.rs` with 10 fails). With default fuel, `assert(triangle(1) == 1)` on its own fails, and so do `triangle(2) == 3` and `triangle(3) == 6` (`06c_fuel_small.rs`): one unfolding gives `1 + triangle(0)` and nothing says what `triangle(0)` is. The ladder works only because each rung is asserted after the one below. (`by (compute_only)` also proves it, `06d_compute.rs`; not in this part of the source and not shown.)
4. **`rec_triangle`'s first error (S4.1, correction).** The source's first `rec_triangle` (no `requires`, no `decreases`) does not give the overflow error it shows. The real first error is the missing-`decreases` one, with the help line (`07_rec_overflow.rs`). With `decreases n` added, the source's error appears: `possible arithmetic underflow/overflow` under `n + rec_triangle(n - 1)`; `2 verified, 1 errors` (`07b_rec_overflow_dec.rs`). The screen shows the `decreases` version.
5. **`old` and `final` (S4.3, outdated text).** The source says plain `*sum` in an `ensures` means the final value. In this version `ensures *sum == …` is an error: `to dereference a mutable reference parameter in a postcondition, disambiguate by wrapping it in either \`old\` or \`final\`` (`09b_mut_oldstyle.rs`). The screen uses `*final(sum)` and `*old(sum)`, as the source's own code samples do. In `requires`, plain `*x` is accepted (`39_old_in_requires.rs`).
6. **`circular_reasoning` (S5.3).** The source's comment says "does not terminate"; the message is the missing-`decreases` one, under `fn circular_reasoning()` (`12_circular.rs`). The real lemma without `decreases j` gives the same error (`12b_mono_nodecreases.rs`).
7. **The base case (S5.2, small inconsistency in the source).** The prose says the base case is `i == j`; the code's base case is `j == 0`. The video uses `j == 0`.
8. **`idx < n` (S6.2).** The source mentions only the end-of-body failure. Verus reports two, both under `idx < n`: `invariant not satisfied at end of loop body` and `invariant not satisfied before loop` (the second because n may be 0); `3 verified, 2 errors` (`21_loop_lt.rs`). Both are shown.
9. **`vec_iter` (S7.3, correction).** The source's `all_positive` iterates `vec_iter(v)`, a custom iterator defined in the example file and not shown on the page; pasted as printed it fails with `error[E0425]: cannot find function \`vec_iter\` in this scope` (`35_iter.rs`). With the standard `v.iter()` it verifies (`35b_iter_plain.rs`). Without the iterator name and with `invariant true`, `postcondition not satisfied` (`35c_iter_noname.rs`).
10. **Ackermann's fuel (S8.1).** The source's fuel 9 works; 8 is also enough (`36d_ack_fuel8.rs`). The screen keeps 9, as printed. `decreases n, m` fails under both outer calls (`36c_ack_nm.rs`); not shown.
11. **`Point` (S9.1, correction).** The source's `Point { x: int, y: int }` verifies, but exec code can never build one: `Point { x: 3, y: 4 }` in `main` gives `error[E0308]: mismatched types … expected \`int\`, found integer` (`40f_struct_call.rs`). The screen uses `i64` fields with `requires p.y > i64::MIN` (`40c_struct_i64.rs`). Without the `requires`: overflow under `-p.y` (`40e`); without the `by(nonlinear_arith)` line: `postcondition not satisfied` (`40d`).
12. **Enums (S9.2).** `41_enum.rs` (`4 verified, 0 errors`) includes the kangaroo test (a kangaroo is a kangaroo, walks upright and is not cuddly). The source's `make_float` calls an undefined `Dessert::new(/*...*/)` and does not compile as printed; not shown. `->Variant_field`, `s->1` and `Shape` are left out. `Beverage`'s fields are shown with `u8` (exec-friendly, as in `41c_exec_enum.rs`).
13. **Promotion of `==` (S10.4).** Inside `assert`, `ensures` and `invariant`, `==` on collections is promoted to `=~=` (`53_eq_ok.rs`, `test_eq3`). It happens only where `==` is written directly there: `let b = s1 == s2; assert(b);` fails (`54_eq_assert_then.rs`). `52_eq_fail.rs` reports two `precondition not satisfied` errors (for `s2` and `s3`) and a note that not all errors may have been reported; the pause beat shows only the `s2` call.
14. **`Vec` (S11.1).** The source says to "include `use std::vec::Vec;`"; none of the check files do, and all work: `Vec` is in Rust's prelude. The import is not shown. `v[1] = 5; assert(v@ == seq![0u32, 5]);` verifies (`58c_vec_index_assign.rs`).
15. **`ISet` length (S10.2).** With `!s.contains(x)`, `s.insert(x).len() == s.len() + 1` verifies for a `Set` and fails (`assertion failed`) for an `ISet` (`56_iset_len.rs`). The element inserted on screen, `7`, is in neither set.
16. **Spec closures (S10.2).** A spec closure that calls a proof function is rejected: `cannot call function \`…lemma_one\` with mode proof` (`57b_closure_proof.rs`). Confirms "mode spec"; not shown.
17. **`vec_sum` (S12, new example).** Exactly as on screen: `5 verified, 0 errors` (`60_vecsum.rs`). Dropping `<= 1_000_000` from the invariant gives the overflow error again, loop isolation (`65_vecsum_iso.rs`; not shown). The bound is generous: `v.len() <= 4_294_967_297` (2^32 + 1) verifies, `4_294_967_298` fails ((2^32 + 1) × (2^32 − 1) = 2^64 − 1 exactly); not shown. `assert(sum(seq![3u32, 4, 5]) == 12)` needs `reveal_with_fuel(sum, 4)` (`61_sum_test.rs`); not shown.
18. **The run (S12.3).** `67_vecsum_run.rs` with `--compile` verifies, and the binary, which pushes `4_000_000_000`, `4_000_000_000` and `7` and prints through an `external_body` printer, prints `8000000007`. The printer is not shown.
19. **Results lines quoted on screen:** `2 verified, 1 errors` (S0.1, S4.1, S4.4, S5.2), `1 verified, 1 errors` (S2.2), `3 verified, 0 errors` (S4.1), `4 verified, 0 errors` (S5.3), `5 verified, 0 errors` (S3.2, S6.1, S7.1, S7.2, S12.2), `3 verified, 2 errors` (S6.2), `4 verified, 1 errors` (S6.4). Elsewhere the strip shows the error line only, or "verified" without a count.
20. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the arc of self-reference and the counted dots (S0-1); the falling numerals (S0-2);
    - the plank and posts, the cork board (S1-1);
    - the balance, the feather and the anvil (S2-1); the staircase, the puck and the floor (S2-2);
    - the pixelated box (S3-1); the shaft, the rope and the lamp (S3-2);
    - the weightlifting rack, its judge's light and n = 100 000 (S4-1); the paper tags (S4-2, S4-5); the switch, the bolt and the snapshots (S4-3); the call and add tiles (S4-4); the sockets (S4-5, S6-4);
    - the `i` and `j` markers and the scrolling row (S5-1); the dominoes (S5-2); the snake, the fact chain (S5-3);
    - the numbered bibs and the substitution board (S6-1); the track, the car and the tally (S6-2); the number wheels and `idx = 3` (S6-3); the pin (S6-4); the hatched wall, the slips and the door (S6-5);
    - the side gate, the two flags and the chute (S7-1); the accordion and the ruler (S7-2); `3, 1, 4, 1, 5`, the name tag and the blinds (S7-3);
    - the two-wheel counter and *2 3* (S8-1); the table, paddles and scoreboard (S8-2);
    - `p = (3, 1)` and the `i64` line (S9-1); the shell game's cups and ball, the chalked pattern (S9-2);
    - the second *20* and the capacity box (S10-1); the inserted `7`, the stamp card (S10-2); the glue seams (S10-3); the sleeves, the scanner, the zipper, the badges (S10-4); the clouds and the tweezers (S10-5);
    - the light and the shadow, the play button (S11-1);
    - the cells `7, 2, 9, 4, 1, 3` (S12-1); the tower of blocks (S12-2); the rain, the `u32` scale (S12-3);
    - the callbacks and the pointers (S13-1).

## Appendix B: Pronunciation (as recorded)

These are the spoken forms already in the recording (`part2/narration/main/F01.txt` … `F37.txt`, made from `frames.js` by the `SPOKEN` list in `part2/tools/gen-narr.mjs`). The audio is final, so this is a record, not a to-do. The screen keeps the written form.

| Written on screen | Recorded as |
|---|---|
| `u32`, `u64`, `i64` | "u-thirty-two", "u-sixty-four", "i-sixty-four" |
| `u32::MAX` | "u-thirty-two max" (S5.1, S12.1); elsewhere "fits in a u-thirty-two" |
| `usize` (plural) | "u-sizes" |
| `Seq` | "Seek" (also in "Seek new" for `Seq::new`, "iter dot seek" for `iter.seq()`) |
| `ISet` | "I-Set" |
| `spec_fn` | "spec F-N" |
| `idx` | "I-D-X" |
| `check_eq` | "check E-Q" |
| `len2` | "len two" |
| `rotate_90` | "rotate ninety" |
| `s1`, `s2` (variables) | "S-one", "S-two" |
| `rec_triangle`, `tail_triangle`, `mut_triangle`, `all_positive`, `is_even`, `is_odd`, `sum_bound`, `vec_sum`, `add_cream` | underscores read as spaces: "rec triangle", "is even" … |
| `reveal_with_fuel` | "reveal with fuel" |
| `invariant_except_break` | "invariant except break" |
| `#[verifier::loop_isolation(false)]` | "loop isolation false" |
| `by(nonlinear_arith)` | "nonlinear arith" |
| `v@` | "v at" |
| `bev->creamers` | "bev arrow creamers" |
| `=~=` | "tildes around an equals sign" (S10.4); "the equality" (S12.2) |
| `==` | "plain double equals" (S10.4) |
| `forall` | "for all" |
| `0xffff_ffff` | "the largest u-thirty-two" |
| `8000000007` | "eight billion and seven" |

A speech-to-text check of the recording was not part of this brief; if one is run (`video/tools/stt.mjs`), expect "Seek" and "I-D-X" to come back as written.

## Appendix C: Build plan (Remotion)

1. **Project.** Create `products/verified-rust/part2/video/` by copying `products/sketches-are-cheap/video/` without `node_modules`, `out/`, `public/audio/` or its scenes: keep `src/kit.tsx`, `src/chrome.tsx`, `src/lib.tsx`, `src/Main.tsx`, `src/Root.tsx`, `src/Board.tsx`, `src/index.ts`, `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`. Do not copy or run `tools/tts.mjs`, `tools/timing.mjs` or `tools/stt.mjs` for narration: there is no TTS step.
2. **Audio.** Copy `part2/deck/audio/F01.mp3` … `F37.mp3` into `video/public/audio/` unchanged.
3. **Timing.** Build `video/src/timing.json` from `part2/deck/audio/F01.js` … `F37.js` with a small script (`tools/narr2timing.mjs`): for each `window.NARR["FNN"]`, write `{"FNN": {"real": true, "model": "eleven_v4", "duration", "cues", "gaps", "words"}}`, the same shape as `sketches-are-cheap/video/src/timing.json`. Scene ids are `F01`–`F37`, in order; the sections are `frames.js` `SECTIONS` (S0–S13), used for chapters. Each scene lasts its `duration` plus ~0.65 s (player tail 0.3 s plus the advance), no holds: about **20:54** in all.
4. **Script data.** `video/src/script/*.mjs` holds each scene's on-screen text and the `vo` from `frames.js` (for captions and for checking cue names); the animation steps read cue times from `timing.json` and word times from its `words` array by index, so the word-timed steps above resolve to frames.
5. **Motifs.** A new `video/src/motifs.tsx` for this video's recurring elements: the Z3 machine with its fuel gauge, the contract card, the code panel with its mode gutter and results strip, the dot triangle, and the countdown ring (from `chrome.tsx`).
6. **Heavy effects** (each imported from `@remotion/effects/<name>`, applied through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>` around the part it changes): `pixelate` (S3-1), `curves` (S6-3), `lines` (S6-5), `venetian-blinds` (S7-3), `zigzag` (S8-2), `tile` (S10-2), `rain-fall` (S12-3). **Their parameters are unchecked.** A glance at the `.d.ts` files in `sketches-are-cheap/video/node_modules/@remotion/effects/dist` suggests the knobs (`pixelate`: `blockSize`; `curves`: `points`, `amount`; `lines` and `zigzag`: generated stripe patterns with `colors`, `thickness`, `gap`, `angle`, `offset` and `maskToSourceAlpha`, plus `amplitude` and `wavelength` for `zigzag`; `venetian-blinds`: `progress`, `direction`, `slats`; `tile`: `horizontal`, `vertical`; `rain-fall`: `drops`, `time`, `speed`, `size` and more), but nothing has been tried. Note that `lines` and `zigzag` *generate* stripes rather than distort: S6-5 and S8-2 rely on `maskToSourceAlpha` to fill the wall and the funnel. Test each on a full-size still before building its scene.
7. **Then:** stills (`tools/stills.mjs`, one per cue plus each scene's end) → review against this outline (timing of each word-tied step, nothing moving in a gap, nothing top-right under the ring, no series wording) → render to `out/down-to-zero.mp4` (1920×1080) → `tools/meta.mjs` for chapters, srt/vtt (from the recorded `text`) and a thumbnail. Viewer and `VIDEO_INDEX.md` entries as for the other rendered videos.

8. **As built (deviations from the animation notes).** Scenes are in `video/src/scenes/s0.tsx` … `s13.tsx`, recurring pieces in `video/src/motifs.tsx`; the shared kit is unchanged.
   - *Heavy effects:* all seven used once, as planned. `pixelate` (F06) grows 2 → 20 px over 1 s and holds; `curves` (F18) runs about 1.6 s per panel, a CSS filter keeps the look afterwards; `lines` (F20) is masked to the walls for 2 s, then a CSS hatch holds; `venetian-blinds` (F23) 1.5 s; `zigzag` (F25) is masked to a narrowing bow-tie with its amplitude going to 0; `tile` (F29) runs about 3.6 s, its source is a mirror-symmetric band segment (dots only, no text, because `tile` mirrors every other copy) and the numbers are plain DOM under it; a clip widens from the centre so the band "spreads", and a DOM copy holds after; `rain-fall` (F36) runs from s1 to 8.7 s over the code card, while the lilac and teal lines are washed off by plain CSS (fade, blur, stretch) and the blue lines close up.
   - F01 has no headline (a cold open). F05's ring/staircase morph lerps matching points rather than interpolating paths.
   - F03 wraps the lemma code to fit its post. F10's `rec_triangle` card elides the body as `{ … }`; `*final(sum)` is shown as a chip after the signature. F12's right-hand slabs are labelled `idx = k`. F15 shows the real six-line `circular_reasoning`. F24 adds short explanation rows beside the wheels.
   - F20: the two invariant slips pass, the `requires` slip finds no slot, and the restored invariant gets the new slot (the notes counted three slips then a fourth).
   - F29: the stamp card `|i: int| 10 * i` lifts out of the `Seq::new` line, the one that contains it (the notes said `ISet::new`). `Seq::new` and `adder` lines type into the code card on their cues.
   - F31: the "5 == 5" length check is a chip beside the zipper.
   - F33: the push replay shows the fifth cell (`40`) appearing with its shadow; before that the row holds four values and three spare cells. The contract chips quote vstd's `push`/`set` ensures. The two-element vector holds `0, 5` (illustration); the code shown for the failing read is the single line `let x = v[2];`.
   - F34: the dot triangle fades and the cells `7, 2, 9, 4, 1, 3` fade in (not a row-by-row straightening). F35's tower has a header block for the signature and `ensures`, so the third ghost line has a block to crack.
   - F37: the row-1 callback starts from the ring and unbends; the switch is labelled `exec: lint`; the pointers light cells `0`, `2` and `5`.

## Appendix D: Decisions

- **Title.** *Down to Zero*, kept from the old deck (it is spoken in F02 and F37). The subtitle is new.
- **Series wording off the screen.** The old title card (F02) and end card (F37) read *Verified Rust · video 2 of 9*; both now read only *Down to Zero*. The recorded voiceover has **no non-standalone line**: F02 ("This video is about…") and F03 ("Four things this video leans on") refer only to this video, F37's last idea ("One more thing to notice: a for all covers infinitely many values…") is a statement, not a promise of a sequel, and "before" in S10.5 ("Same shape as before") and S12.1 ("the triangle journey again") points back inside this video. Nothing needed recording again.
- **A person's name in the voiceover.** F24 says "Ackermann's function". It is the standard name of the function, not a reference to a person or a source; it stays (the audio is fixed), and the screen shows only `ackermann`, with no portrait or dates.
- **Pictures the voiceover names.** The voice says "staircase" (F05), "closed box" (F06, F07), "ladder" (F07), "row of dominoes" (F14, F15), "a track with a checkpoint flag" (F17, F21), "sealed in a box … the wall" (F20), "odometer" (F24) and "zips" (F31), so those pictures stay. Two of them echo earlier videos' signature devices: the staircase (*A Frame for Every Call*'s stack of frames) and the odometer (*Sketches Are Cheap*, S8-4, with `zoom-blur`). Here the staircase is a side view with a floor that bends into a ring, with no stack frames on it, and the odometer is a two-wheel counter with a clamp, with no effect. Recommended: keep both, since the words are recorded.
- **Old-deck devices replaced.** The pocket calculator (F01) became the dots counting themselves; the "known facts shelf" (F03) became a cork board, to avoid *A Frame for Every Call*'s shelf of lidded boxes; the threads between matching lines (F16) became numbered bibs and a substitution board; the ball on a number line (F25) became a table-tennis rally with a shared scoreboard; the three cups (F27) became a shell game, which carries `is` as "which cup is the ball under"; the red and green stamps became the results strip, never a slide's main idea.
- **Series visual language kept.** The palette, the mode colours, the Z3 machine that never shows its insides, the contract card, gold for what the solver is missing and ghost erasure are those of `products/verified-rust/OUTLINE.md` §11. The shaft in S3-2 shows what is unfolded, not how the solver searches.
- **Numbers marked *for example*.** n = 100 000 in S4-1 (triangle = 5 000 050 000 > 4 294 967 295), `idx = 3`, `sum = 6` in S6-3, the vector `3, 1, 4, 1, 5` in S7-3 (the old deck's), the wheels' *2 3* in S8-1 (the source's own test value), `p = (3, 1)` in S9-1, the inserted `7` in S10-2 (the old deck's aside had no value; `7` is in neither set), the cells `7, 2, 9, 4, 1, 3` in S12-1 (the old deck's).
- **The `forall` tease (S13.1).** Kept on screen as the gold `forall` line from `all_positive` (S7.3), which the viewer has already seen, with no "coming up". The alternative is to show only the line without the pointer animation.
- **Pause beats on the recorded gaps.** The three rings run exactly over the recorded gaps: F11 28.2–32.2 s, F19 15.5–19.5 s, F30 18.7–22.7 s. The questions sit bottom-left, so the top-right corner is the ring's alone.
- **Changed for cross-video uniqueness** (after comparing the nine Verus outlines): S4-1's 32-bit register dropping its carry bit became a weightlifting rack with a judge's light; S6-1's tracing paper became numbered bibs and a substitution board; S9-2's shaped tokens, sorter and stencil became a shell game. Kept, because other parts gave them up or the voiceover names them: the balance (S2-1), the staircase (S2-2, named), the dominoes (S5-2, named), the lap track (S6-2, named), the accordion fold (S7-2), the shutter panel (S7-3) and the zipper (S10-4, "zips").
- **Length.** Fixed by the audio: about 20:54. Nothing can be cut without cutting whole frames of audio; none is recommended.

## Appendix E: Coverage

| Slide | Frame | Old outline (Part 2) | Source pages (PDF) |
|---|---|---|---|
| S0.1 Verus says no | F01 | 2.1 Cold open | 51–53 |
| S0.2 Title: Down to Zero | F02 | 2.1 Cold open | — |
| S1.1 Four things to carry in | F03 | 2.2 Four things to carry in | — (refresher) |
| S2.1 A definition that never ends | F04 | 2.3 Recursive definitions must end | 52–53 |
| S2.2 decreases: a countdown | F05 | 2.3 | 52–53 |
| S3.1 Unfolding | F06 | 2.4 Fuel | 53–55 |
| S3.2 More fuel | F07 | 2.4 | 53–55 |
| S4.1 First try: rec_triangle | F08 | 2.5 Recursive exec functions | 56–57 |
| S4.2 Facts passed down the stack | F09 | 2.5 | 57–58 |
| S4.3 A lint, and &mut | F10 | 2.5 | 58, 62 |
| S4.4 Your turn: add first (pause 1) | F11 | 2.5 | 58–59 |
| S4.5 Sums before facts | F12 | 2.5 | 59 |
| S5.1 Only ever growing | F13 | 2.6 Proof by induction | 59–60 |
| S5.2 Induction is recursion | F14 | 2.6 | 60 |
| S5.3 No circular proofs; tail_triangle fixed | F15 | 2.6 | 60–61 |
| S6.1 From recursion to loop | F16 | 2.7 While loops and invariants | 63–64 |
| S6.2 Every time round | F17 | 2.7 | 64 |
| S6.3 Three duties | F18 | 2.7 | 64–65 |
| S6.4 Your turn: say it again? (pause 2) | F19 | 2.7 | 65 |
| S6.5 Loop isolation | F20 | 2.7 | 65 |
| S7.1 Leaving early | F21 | 2.8 Early exits, `for` loops and iterators | 66–68 |
| S7.2 for loops | F22 | 2.8 | 69 |
| S7.3 Naming the iterator | F23 | 2.8 | 70–72 |
| S8.1 Two numbers: Ackermann | F24 | 2.9 When one number isn't enough | 73–74 |
| S8.2 Functions that call each other | F25 | 2.9 | 75–77 |
| S9.1 Structs | F26 | 2.10 Structs and enums | 78–79 |
| S9.2 Enums | F27 | 2.10 | 79–82 |
| S10.1 Three shapes of data | F28 | 2.11 Mathematical collections | 83–86 |
| S10.2 Finite, infinite, and closures | F29 | 2.11 | 84–88 |
| S10.3 Your turn: two equal sequences (pause 3) | F30 | 2.11 | 89–90 |
| S10.4 Equal, element by element | F31 | 2.11 | 89–90 |
| S10.5 Induction over a set | F32 | 2.11 | 90–92, 95 |
| S11.1 Vec and its view | F33 | 2.12 `Vec` and its view | 93–94 |
| S12.1 Same journey, new data | F34 | 2.13 Putting it together | — (new example) |
| S12.2 Every ghost line has a job | F35 | 2.13 | — (new example) |
| S12.3 What ships | F36 | 2.13 | — (new example) |
| S13.1 Down to zero | F37 | 2.14 Outro | — |

The per-slide page numbers within each old sub-section are estimates from the order of the source; the sub-section ranges (*[pp. 56–59, 62]* etc.) are the checked ones. Left out, as in the old outline's cut list: the full `loop_triangle_return`, `#![verifier::loop_isolation(…)]` at module and crate level, reversed iteration and `build_range`, `->Variant_field`, tuple `s->1`, `Shape`/`area_2`, `iset!`/`imap!`, `Set::full`, the `Option<Set<T>>` constructors, `Set::map` versus `map_by`, `set_build!`, `Set::congruent`/`to_iset`, the hand-written proof of `lemma_len_intersect`, and the library file list.

## Appendix F: Device ledger

One line per slide: the main device, and the heavy effect if any.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | dots building into triangles and counting themselves to 55 (recurring 4) | — |
| S0-2 | falling numerals 10 → 0 landing as the title's last letter | — |
| S1-1 | four posts rising under a tilted plank until it levels | — |
| S2-1 | a balance that stays level for `0 == 1`, then for anything | — |
| S2-2 | staircase with a floor morphing into a flat ring | — |
| S3-1 | inlined call splitting open; the unseen call breaking into blocks | `pixelate` |
| S3-2 | a shaft of sealed boxes, a knotted rope of fuel, then a ladder of rungs | — |
| S4-1 | a weightlifting rack rated at `u32::MAX`, hooks bending; a judge's light that checks the total first | — |
| S4-2 | folded paper fact tags unfolding and dropping down the stack | — |
| S4-3 | a switch for the termination check; entry and exit snapshots | — |
| S4-4 | call and add tiles swapping order (pause ring) | — |
| S4-5 | callback to S4-2's tags; one tag passed down unopened; gold sockets | — |
| S5-1 | `i` and `j` markers comparing triangle heights; row scrolling past fuel | — |
| S5-2 | domino chain with threads, falling or stopping | — |
| S5-3 | snake biting its tail, cut open; two fact cards snapping into a chain | — |
| S6-1 | numbered bibs and a substitution board: each recursive piece swapped for its loop counterpart | — |
| S6-2 | track seen from above with a lap tally | — |
| S6-3 | live `sum == triangle(idx)` readout filling three duty slots; tone curves | `curves` |
| S6-4 | a pinned `n` and an empty socket in the invariant (pause ring) | — |
| S6-5 | hatched wall with slots that only invariants pass | `lines` |
| S7-1 | callback to S6-2's track: a side gate, a split flag, a chute | — |
| S7-2 | four lines folding like an accordion into `0..n`; half-open ruler | — |
| S7-3 | shuttered `iter.seq()` panel opening; a cursor shading the row | `venetian-blinds` |
| S8-1 | two-wheel counter with a clamp | — |
| S8-2 | table-tennis rally with a shared scoreboard; narrowing zigzag path | `zigzag` |
| S9-1 | a square on an arrow turning a quarter turn; `i64::MIN` falling off the line | — |
| S9-2 | a shell game: cups for the variants, the value as the ball | — |
| S10-1 | five chips regrouping as row, cloud and pairs | — |
| S10-2 | an endlessly repeated band; a closure card used as a stamp | `tile` |
| S10-3 | a strip glued from three pieces with seams (pause ring) | — |
| S10-4 | recipe sleeves, then a zipper closing pair by pair | — |
| S10-5 | tweezers plucking one element per step to empty | — |
| S11-1 | a `Vec` casting its view as a shadow; an index into bare floor | — |
| S12-1 | the triangle pieces turning into their sequence counterparts | — |
| S12-2 | a tower of code blocks; pulling a ghost block cracks the one it propped | — |
| S12-3 | rain washing the lilac and teal ink off; a `u32`/`u64` scale | `rain-fall` |
| S13-1 | four callbacks (ring to stair, gauge, dominoes, track); gold pointers; dots down to zero | — |
