# What the Prover Is Asked *(working title)*
### How Why3 turns a WhyML function into the one formula a prover sees, and the switches that shape it: weakest preconditions and the strongest-postcondition shortcut, termination and `diverges`, what a call leaves behind, type invariants and lemma functions, the exact shape of a for loop's proof, goals that split where you tell them, and invariants Why3 can guess

*An outline for Part 4 of a Why3 series, from `material/Why3-docs.pdf` (Why3 1.9.0 manual). Sources: the chapter on the VC generators (PDF pp. 106–111, read in full, pages 106, 108–110 also read as images because extraction drops their formulas), the for-loop rules (p. 77–78) and the non-standard connectives (p. 73). Checks: `products/why3-guide/check/part4-*.py` (Appendix B).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.**
  - It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video.
  - It names no people. The weakest-precondition calculus is "the classic calculus from the 1970s", not by its inventor, and the WhyML-specific rules are "Why3's own rules".
  - It names no papers or reports.
  - Anything it leans on (contracts, loop invariants, variants, records) is re-taught in one line where it is used.
- **Why3 is not run.** Every formula, count and edge case on screen is checked by computation (Appendix B), or copied exactly from the source. Code the video writes itself is tagged *illustration*.
- **Corrections shown on screen** (Appendix C):
  - The source's `let g1 () = f 3` calls a function that isn't the one being discussed; it should call `f1`. The video shows `f1 3`.
  - The source names the goal `f'VC`; Why3 prints it in lower case, `f'vc` (as the source's own IDE screenshot and its other pages show).
  - The source writes the for-loop preservation rule without the loop body; the video says "after one run of the body".
  - The source says `[@vc:keep_precondition]` makes "the assertion provable". It doesn't make the call's precondition provable: that goal stays unproved. The video shows both.
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S2-2, S4-1, S7-2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.**
  - One moving idea per slide, cued on the narration's words.
  - During a countdown only the question, its figure and the ring show; nothing moves or hints at the answer.
  - **Recurring elements** (named, so allowed to repeat):
    1. **The question slip.** A long paper slip, cream on the dark board, headed with the goal's name (`f'vc`). It stands for the one formula the prover receives. It appears in S0-1, S1-1, S1-3, S2-1, S2-3 and S9-1.
    2. **The goal-status chip** (series element): green ✓ proved, amber ? unknown, red ✗ invalid, grey clock timeout.
    3. **The code card.** WhyML in JetBrains Mono, at most 12 lines, keywords in the series' blue, contracts in lilac, attributes `[@…]` in amber.
    4. **The countdown ring**, top right.
  - **Heavy effects, each used once and for one meaning:**
    - `halftoneLinearGradient`: the weakest precondition worked backwards up the code, the dot screen thinning from the bottom (where the postcondition starts) to the top (S1-2);
    - `shrinkwrap`: the strongest-postcondition form pulling the four-branch formula tight around one copy (S2-3);
    - `whiteNoise`: the goal `false` that no prover can ever close (S3-1);
    - `linearProgressiveBlur`: the call's precondition fading out of what is known after the call (S4-2);
    - `colorCorrection`: a record knocked off balance in the middle of a function and corrected before it leaves (S5-1);
    - `exposure`: inferred invariants developing like a photograph, visible in the goals but never written in the code (S8-1).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 12 min: 10 sections, 23 beats, about 9,232 characters of narration at about 13.5 characters a second (≈ 11:23), plus three 4 s pauses and scene gaps (≈ 12:00). Voiced videos have run 10–25 % under estimates, so expect 10–11 min. |
| **Assumed audience** | Has written a little WhyML or seen a contract: `requires`, `ensures`, a loop invariant, a variant. Comfortable with "for all", "implies" and "there exists". No logic beyond that. |
| **Thesis** | A prover never sees your program. For each function Why3 builds one formula, "for all inputs, the precondition implies the weakest precondition of the body", and everything you control (a faster calculus, termination, what a call leaves behind, extra facts, how the goal splits) is a change to that one formula. |
| **One-line answer** | Know the question, and you know why a proof fails. |

**Terminology** (each term defined once, where it first appears, with a caption on screen):
- **Verification condition** (VC): the formula a function must satisfy; Why3 names it `f'vc`.
- **Weakest precondition** (WP): the least you must know before some code runs so that a condition holds after it.
- **Strongest postcondition** (SP): the most you know after some code has run.
- **Variant**: a value that strictly decreases at each loop turn or recursive call, in an order with no infinite descent (a *well-founded* order).
- **Diverges**: the contract's admission that a function may not terminate.
- **Type invariant**, **witness**.
- **Lemma function**.
- **Subgoal**, **splitting**.
- **Abstract interpretation**, **domain**, **widening** (S8-1 only, light).

### Notation on screen
- WhyML exactly as the source writes it: `->`, `/\`, `\/`, `<>`, `<-` in code.
- Formula notation for the general shape: `∀ x₁ … xₙ. Pre ⇒ WP(body, Post)`, with ⇒ only.
- In captions and prose: ≤, ≥, ≠.
- Spoken: "f-prime-v-c" for `f'vc`; "W-P" and "S-P"; "at-v-c-colon-s-p" is never read aloud, the narration says "the S-P attribute".

---

## 1. Section map

| § | Section | Beats | ≈ VO chars |
|---|---|---|---|
| 0 | Cold open | S0-1, S0-2 | 773 |
| 1 | One question per function | S1-1, S1-2, S1-3 | 1,353 |
| 2 | Keeping the question small | S2-1, S2-2 (pause), S2-3 | 964 |
| 3 | Must it stop? | S3-1, S3-2, S3-3 | 1,419 |
| 4 | What a call leaves behind | S4-1 (pause), S4-2 | 732 |
| 5 | Facts from types and lemmas | S5-1, S5-2 | 1,018 |
| 6 | What a for loop proves | S6-1, S6-2 | 890 |
| 7 | Splitting where you choose | S7-1, S7-2 (pause), S7-3, S7-4 | 1,193 |
| 8 | Invariants Why3 can guess | S8-1 | 558 |
| 9 | Close | S9-1 | 332 |

---

## S0. Cold open

### S0-1 · The prover never reads your code
> **VO:** Here's a function with a contract. A requirement on the way in, a promise on the way out. You hand it to Why3, and a prover says yes or no. But the prover never reads a single line of your program. It can't: it only understands logic. What it receives is one formula, built from the code. Learn to read that formula, and every failed proof starts to make sense.

*Animation, slide S0-1 · The slot in the wall*
- The code card (recurring 3) sets on the left: a small `let f (x: int) : int requires { … } ensures { … } = …` (*illustration*), the contract lines lilac.
- **The device: a wall with a letterbox slot.** On "hand it" a vertical wall draws down the middle of the board, a narrow brass slot at its centre. Behind it, on the right, a dim box labelled *prover*.
- On "never reads" the code card slides to the slot and stops: it is too wide to pass, and its edge bumps the wall.
- On "one formula" a cream slip (recurring 1, headed `f'vc`, its body a single line of grey placeholder bars) feeds out of the card's bottom edge and slides through the slot. The prover box lights faintly as it arrives.
- On "makes sense" the title sets across the top: *What the Prover Is Asked*.

### S0-2 · The plan
> **VO:** In this video: the shape of that formula, and how it's built backwards from the promise. A switch that stops it from exploding in size. What termination adds to it, and how to opt out. What a function call leaves behind for the code after it. Extra facts from type invariants and lemma functions. Exactly what a for loop must prove. How to make a goal split where you want. And invariants Why3 can guess for you.

*Animation, slide S0-2 · Index tabs on the slip*
- The slip from S0-1 lies horizontally across the lower third.
- **The device: eight coloured index tabs push up from the slip's top edge, one per topic, each on its word:** *shape* on "shape", *size* on "switch", *termination* on "termination", *calls* on "function call", *facts* on "Extra facts", *for loops* on "for loop", *splitting* on "split", *inference* on "guess". Each tab's colour is the section colour reused later as that section's title rule.

---

## S1. One question per function

### S1-1 · The shape
> **VO:** For every function you write, Why3 generates one logical goal, named after it: the function's name, a prime, then v-c, for verification condition. Its shape is always the same. For all values of the parameters: if the precondition holds, then the weakest precondition of the body, with respect to the postcondition, holds too. The weakest precondition is the least you need to know before the body runs, so that the postcondition is guaranteed after it. So the whole function becomes one implication, closed over its inputs.

*Animation, slide S1-1 · Tethered terms*
- The general function, exactly as the source gives it, on the code card: `let f (x1: t1) ... (xn: tn): t / requires { Pre } / ensures { Post } / = body`.
- The slip (recurring 1) sets on the right, its header typing `f'vc` on "named after it"; a small caption under the header: *verification condition*.
- **The device: each part of the formula is pulled out of the code on a thread.** On "For all values" a thread runs from the parameter list to the slip, and `∀ x₁ … xₙ.` writes where it lands. On "precondition holds" a lilac thread from `requires { Pre }` lands `Pre ⇒`. On "weakest precondition of the body" two threads, from `body` and from `ensures { Post }`, meet and land `WP(body, Post)`.
- On "least you need to know" a caption under `WP`: *the least you need before the body so that Post holds after*.
- On "one implication" the threads drop away; the slip holds `∀ x₁ … xₙ.  Pre ⇒ WP(body, Post)` alone.

### S1-2 · Built backwards
> **VO:** It's computed backwards. Start at the end, with the postcondition. Step up over the last line of code, and ask what must be true before it. Over an assignment, the new value takes the variable's place. Over an if, you get two conditions, one per branch. Over a sequence, you chain the steps. The rules come from the classic calculus of the nineteen seventies, adapted by Why3 to its own language, with regions to track which memory each piece of code may change.

*Animation, slide S1-2 · A condition rising through the code*
- A three-line code card (*illustration*): `x <- x + 1;` / `if x > 2 then y <- x else y <- 0` with `ensures { y > 0 }` written under it.
- **The device: the condition climbs the card from the bottom, rewritten at each line it crosses.** `halftoneLinearGradient` (its only use) lays a dot screen over the card, dense at the bottom and thinning towards the top, sweeping upward with the condition, so the code below the condition looks *already processed*.
  - On "Start at the end" `y > 0` sits under the last line, amber.
  - On "over an if" it rises past the if and becomes two stacked lines: `x > 2 ⇒ x > 0` and `x ≤ 2 ⇒ 0 > 0`.
  - On "new value takes the variable's place" it rises past `x <- x + 1` and each `x` is replaced, with a brief flash, by `x + 1`: `x + 1 > 2 ⇒ x + 1 > 0` and `x + 1 ≤ 2 ⇒ 0 > 0`.
  - On "chain" a bracket joins the two lines with `/\`.
- On "regions" a faint coloured outline settles around `x` and `y` separately, captioned *regions: which memory each piece may change*.
- Caption under the final formula: *what must be true before the code*.

### S1-3 · One goal, many pieces
> **VO:** In practice that single goal holds everything at once: the loop invariant holding on entry, the variant decreasing, the invariant surviving each turn, and the postcondition. So the first thing you usually do is split it. Each piece becomes its own subgoal, with a label saying where it came from. When one piece fails, the label tells you which promise is in trouble.

*Animation, slide S1-3 · The perforated slip*
- A small loop function, the source's `incr` (`while !i < x do variant { x - !i } incr i done; !i`, `ensures { result = max x 0 }`), on a compact code card.
- The slip (recurring 1), headed `incr'vc`, lies across the board.
- **The device: perforations.** On "split it" four lines of perforation dots appear across the slip; on "its own subgoal" it tears along them into four stubs that fan out, each stamped with its label from the source's screenshot: *loop invariant init*, *loop variant decrease*, *loop invariant preservation*, *postcondition*.
- On "which promise" each stub's line to the code draws: the first two to the `while` line, the variant one to `variant { x - !i }`, the last to `ensures`. Each stub takes an amber ? status chip (recurring 2).

---

## S2. Keeping the question small

### S2-1 · Two ifs, four copies
> **VO:** Weakest preconditions have a weakness. Here, a counter starts at zero. One if adds one or two, the next adds three or four, and we promise something about the result. Working backwards, each if splits the condition in two, and everything after it is copied into both branches. Two ifs in a row give four copies of the postcondition. The program has four paths, but only three possible results.

*Animation, slide S2-1 · A photocopier at each branch*
- The source's example on the code card: `predicate p int`, `let f (x:int) (y:int) : int / ensures { p result } / = let ref r = 0 in / if 0 < x then r <- r + 1 else r <- r + 2; / if 0 < y then r <- r + 3 else r <- r + 4; / r`.
- The slip (recurring 1), headed `f'vc`, unrolls below the card, showing the default VC exactly as the source prints it (12 lines, small mono).
- **The device: each branch point is a copier.** On "split the condition in two" the first `if` in the slip's text pulses, and a copier glyph flashes beside it: the block after it duplicates into its `then` and `else` arms. On "copied into both branches" the second `if` does the same inside each arm.
- On "four copies" the four occurrences of `p r1` light amber one after another, and a counter in the corner reads *4*.
- On "three possible results" a small tally under the card: paths `1+3`, `1+4`, `2+3`, `2+4` → results `4`, `5`, `5`, `6`; the two `5`s merge into one.

### S2-2 · Pause: three ifs
> **VO:** Suppose we add a third if, adding five or six. How many copies of the postcondition would the weakest-precondition formula hold? Pause the video and try it.

*Animation, slide S2-2 · Pause*
- The code card from S2-1 with a third line added, amber-outlined: `if 0 < z then r <- r + 5 else r <- r + 6;` (*illustration*), and `(z:int)` added to the parameters.
- Caption: *copies of `p` in the WP formula?*
- **The pause, 4 s:** the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.

### S2-3 · Eight, or one
> **VO:** Eight. Every if doubles it, so twenty ifs would give over a million. The fix is the S-P attribute. Put it on an expression, most simply on the whole body, and Why3 switches to strongest postconditions there: it works out what is known after each if, and carries that forward as an assumption. For our two ifs, the postcondition appears just once. Inside, you can switch a sub-expression back with the W-P attribute.

*Animation, slide S2-3 · Shrink-wrapped*
- On "Eight" the S2-2 card stays; a counter beside it flips *4 → 8*; on "twenty ifs" a small caption, *2²⁰ = 1,048,576 copies*.
- On "the S-P attribute" the two-if code card returns with `[@vc:sp]` typing in amber just before `let ref r = 0 in`, where the source places it.
- **The device: `shrinkwrap` (its only use).** The four-branch slip from S2-1 sits below; on "carries that forward" a clear film settles over it and pulls tight, and the slip contracts into the source's second VC: `forall x:int, y:int. / forall r:int. / (if 0 < x then r = (0 + 1) else r = (0 + 2)) -> / (forall r1:int. (if 0 < y then r1 = (r + 3) else r1 = (r + 4)) -> p r1)`.
- On "just once" the single `p r1` lights green, and the corner counter reads *1*.
- On "switch a sub-expression back" a small `[@vc:wp]` tag clips onto the second `if` line of the code card, labelled *back to WP here*.

---

## S3. Must it stop?

### S3-1 · A loop with no variant
> **VO:** By default, Why3 also asks you to prove that every loop and every recursive call terminates. Take this loop. It subtracts x from a counter until the counter drops to zero or below. It stops if x is positive, and never if x is zero or negative. With no variant, Why3 warns that termination can't be proved, and puts the formula false among the things to prove. A loop that really terminates should get a variant. A loop meant to run forever should say so.

*Animation, slide S3-1 · Static on the line*
- The source's `f1` on the code card: `let f1 (x:int) : int = / let ref r = 100 in / while r > 0 do r <- r - x done; / r`.
- On "stops if x is positive" a mini trace beside the card, `x = 30: 100, 70, 40, 10, −20 ✓ stops`; on "never" a second, `x = 0: 100, 100, 100, …` scrolling without end.
- A warning strip (*illustration of the IDE's warning*) slides down from the top: *termination of this loop cannot be proved*.
- **The device: `whiteNoise` (its only use).** On "false" a subgoal card types `false`; its face dissolves into television static, and its status chip (recurring 2) settles on red ✗, the static never clearing. Caption: *no prover can prove `false`*.
- On "should get a variant" and "should say so" two exit signs appear under the card: *give it a variant* and *declare `diverges`*.

### S3-2 · Saying it may not stop
> **VO:** You say so with diverges in the contract. Now f-one's goal no longer asks for termination, and the warning moves to its callers: a function that calls f-one with three gets the warning, and needs diverges too. Putting diverges on a function that can't actually diverge is an error, which annoys code generators. For them there is an attribute on the body, vc divergent, with the same effect: callers still see a function that may not stop.

*Animation, slide S3-2 · A baton handed up the call chain*
- The code card: `let f1 (x:int) : int diverges = …` with `diverges` lilac, and under it `let g1 () = f1 3`.
- A note beside `g1` on screen: *the source writes `f 3` here; the call is to `f1`* (correction).
- **The device: a relay baton.** A small call diagram: `g1 → f1`. On "moves to its callers" an amber baton labelled *may not stop* is handed from `f1` up the arrow to `g1`; `g1` flashes the warning strip in miniature, and on "needs diverges too" `diverges` types into `g1`'s signature.
- On "is an error" a third card, `f2`, appears with `diverges` but a body of `100 - x`; the word `diverges` shakes red.
- On "attribute on the body" it is replaced by `[@vc:divergent]` above `100 - x`, amber, exactly as the source writes `f2`.
- On "callers still see" a new arrow `g2 → f2` (`let g2 () = f2 7`), and the baton passes up it again.

### S3-3 · Your own order
> **VO:** A variant has to decrease in an order with no infinite descent, called well-founded. Integers counting down to zero, range types and algebraic values like lists come with orders Why3 already knows. You can also name your own with the keyword with. Here a thirty-two-bit counter starts at forty-two and goes down by one while it is positive, measured by signed less-than. Why3 then asks you to prove the order is well-founded, unless a meta records that you proved it once, for good. Strict bit-vector orders are already known.

*Animation, slide S3-3 · An odometer running down*
- The source's loop on the code card: `use bv.BV32 / let f () = / let ref b = (42 : BV32.t) in / while BV32.sgt b (0:BV32.t) do / variant { b with BV32.slt } / b <- BV32.sub b (1:BV32.t) / done`.
- **The device: a mechanical odometer of 32 bit wheels.** On "starts at forty-two" it shows `0…0101010`, with the decimal 42 above; on "goes down by one" the wheels roll, 42, 41, 40 … quickening to 1, 0, where it stops because `sgt b 0` fails. Each step a small `slt ✓` tick appears.
- On "well-founded" a caption: *well-founded: no endless descending chain*.
- On "unless a meta" a tag `meta vc:proved_wf` pins to the side of the card, labelled *proved once, never asked again*.
- On "already know" three small chips: *int (down to 0)*, *range types*, *algebraic types*, plus *bit-vector strict orders*.

---

## S4. What a call leaves behind

### S4-1 · Pause: two subgoals
> **VO:** When you call a function, Why3 checks its precondition at the call. But the code after the call isn't told that it held. Here f requires x greater than seven, and g one calls f with y, then asserts y is positive. After splitting, g one has two subgoals: the call's precondition, and the assertion. Which of them can be proved? Pause the video.

*Animation, slide S4-1 · Two blank chips*
- The source's code on the code card: `let f (x:int) : int / requires { x > 7 } / = x-1` and `let g1 (y:int) = / let _ = f y in / assert { y > 0 }`.
- **The device: two subgoal cards with blank chips.** On "two subgoals" they deal out to the right: *precondition of f:* `y > 7`, and *assertion:* `y > 0`, each with an empty grey status chip (recurring 2).
- Caption: *which can be proved?*
- **The pause, 4 s:** the countdown ring empties. Nothing else moves.

### S4-2 · Neither, then one
> **VO:** Neither. Nothing is known about y, so try y equals minus five: the precondition fails, and so does the assertion. Mark the call with keep-precondition, and the precondition stays in the context after the call. Now the assertion follows: y greater than seven gives y positive. The precondition itself still isn't provable here: g two would need its own requires to pass that duty to its callers.

*Animation, slide S4-2 · A fact that fades, then stays*
- On "minus five" a probe dial sets `y = −5` beside the cards; both chips turn red ✗, each with its false instance: `−5 > 7` ✗, `−5 > 0` ✗.
- **The device: the context column, with `linearProgressiveBlur` (its only use).** A narrow column on the left, headed *known after the call*. On "the code after the call isn't told" (callback to S4-1's words, replayed as a caption) the line `y > 7` appears in it and blurs out progressively from top to bottom until it's unreadable.
- On "keep-precondition" the code card's call becomes `let _ = [@vc:keep_precondition] f y in` (amber), and the blur runs in reverse: `y > 7` resolves sharp and stays.
- On "the assertion follows" a short arrow runs from `y > 7` to the assertion card, which turns green ✓; the precondition card stays red ✗, captioned *still unproved here: needs a requires on g2*.

---

## S5. Facts from types and lemmas

### S5-1 · Type invariants
> **VO:** A record type can carry an invariant: a property every value of the type must have. Why3 assumes it for every parameter on the way in, checks it whenever a value is built, and checks it again when a function returns or hands the value to another function. In between, it may break for a moment. One more goal comes from the type declaration itself: does any value satisfy the invariant at all? If none did, the logic would be inconsistent. A by clause gives a witness, an example value, which makes that goal easy.

*Animation, slide S5-1 · Knocked off balance, corrected*
- The source's record on the code card: `type t = { mutable a: int; b: bool } / invariant { b = true -> a >= 0 } / by { a = 42; b = true }`, the `by` line hidden at first.
- A small record box, two fields `a` and `b`, beside the card.
- On "on the way in" the box enters through a gate marked *assumed*; on "is built" a new box drops from a constructor chute through a gate marked *checked*.
- **The device: `colorCorrection` (its only use).** On "break for a moment" a function body (*illustration*, the source's `x.a <- x.a - 1; x.a <- 0`) runs against the box: after the first line its colours slip off balance, the hues wrong; on "returns" the second line runs, and the colour correction swings it back to true before it passes the *checked* gate at the exit.
- On "type declaration itself" a goal card types `t'vc: exists a:int, b:bool. b = true -> a >= 0`; on "inconsistent" a caption *an empty type would let anything be proved*.
- On "witness" the `by` line types into the card, and a filled sample box `{ a = 42; b = true }` drops onto the goal card, which turns green ✓.

### S5-2 · Lemma functions
> **VO:** Sometimes you need a fact the provers can't find alone. Write it as a lemma function: a program function marked lemma, returning unit, with a precondition and a postcondition. Why3 proves its goal like any other. Then, for the rest of the module, the fact "for all inputs, precondition implies postcondition" is simply known. It must have no side effects and provably terminate. And if its body calls itself, that recursive call is exactly the induction hypothesis: a proof by induction, written as code.

*Animation, slide S5-2 · Nested cards*
- The source's general form on the code card: `let lemma f (x1: t1) ... (xn: tn): unit / requires { Pre } / ensures { Post } / = body`.
- On "simply known" the card prints a fact strip, `∀ x₁ … xₙ. Pre ⇒ Post`, which pins to a board labelled *known to every later goal in this module*.
- On "no side effects" and "terminate" two conditions check off beside the card: *no side effects*, *terminates*, *returns unit*.
- **The device: a card inside a card.** On "calls itself" an example (*illustration*) replaces the general form: `let rec lemma pow2_pos (n: int) / requires { n >= 0 } / ensures { power 2 n > 0 } / variant { n } / = if n > 0 then pow2_pos (n - 1)`. On "induction hypothesis" the call `pow2_pos (n - 1)` lifts out as a smaller copy of the whole card nested inside the first, and inside that a smaller one again, three deep and fading; the smallest is labelled *n − 1: assumed*, the outer *n: proved from it*.
- Caption: *a recursive lemma function = proof by induction*.

---

## S6. What a for loop proves

### S6-1 · Three obligations
> **VO:** A for loop runs a variable v from a first value, n one, to a last value, n two. It needs no variant: it always ends. Its invariant gives three things. Prove it holds with v at n one. Prove that if it holds at some v between n one and n two, one run of the body makes it hold at v plus one. And after the loop, you may assume it with v at n two plus one: one past the end, not at the end.

*Animation, slide S6-1 · Hops along a number line*
- The source's general form on the code card: `for v=e1 to e2 do invariant { i } e3 done`, with `e1 ↦ n1`, `e2 ↦ n2` captioned *evaluated once*.
- **The device: hops on a number line.** A line with ticks from `n1` to `n2 + 1` (*illustration*: 1, 2, 3, 4). On "holds with v at n one" a green flag plants at 1, captioned *prove: i[v ← n1]*. On "one run of the body" arcs hop 1→2, 2→3, 3→4, each arc carrying a small body glyph, captioned *prove: i at v ⇒ i at v + 1, after the body (one formula, for all v from n1 to n2)*.
- On "one past the end" the final arc lands on 4, the tick under it outlined amber and labelled *n2 + 1*; a caption: *assumed after the loop: i[v ← n2 + 1]*.
- Footnote chip: *the source writes this rule without the body; the body runs between the two*.

### S6-2 · Edge cases
> **VO:** Two edge cases. If the range is empty by exactly one, say from four to three, the loop runs zero times, and the invariant at four must be proved, because it's what you'll assume after. If the start is even further past the end, say five to three, there's no obligation at all: the loop is a no-op, and nothing is assumed. That's sensible: "v is at least n one" is true on every turn, but false at n two plus one when n one is five. Use downto to count backwards. The variable can also have a range type.

*Animation, slide S6-2 · Three receipts*
- **The device: three till receipts printed side by side,** each headed with its loop and listing *prove* and *assume after* lines (values from `check/part4-for.py`):
  - `for v = 1 to 3`: *prove: i at 1; i at v ⇒ i at v + 1 for v = 1..3* / *assume after: i at 4*;
  - `for v = 4 to 3`: *runs 0 times* / *prove: i at 4* / *assume after: i at 4*;
  - `for v = 5 to 3`: *runs 0 times* / *prove: nothing* / *assume after: nothing*.
  Each prints on its word ("four to three", "five to three"), with a tear at the bottom.
- On "v is at least n one" the third receipt gets a stamp-free annotation: `v ≥ 5` at `v = 4`: *false*, in red, explaining the empty receipt.
- On "downto" and "range type" two small chips: `for v = e1 downto e2`, *v: a range type*.

---

## S7. Splitting where you choose

### S7-1 · Four connectives
> **VO:** You can also shape how a goal splits, with four extra connectives. A and-and B, as a goal, splits into A, and A implies B: the second part may use the first. A or-or B, in a case split, gives A, and not A but B. A by B means: prove B, and that B implies A. As a hypothesis, only A is kept. A so B means: prove A, and that A implies B. As a hypothesis, you get both.

*Animation, slide S7-1 · Two-faced cards*
- **The device: four cards on a table, each with a goal face and a hypothesis face.** On each connective's word a card sets, goal face up, then flips over on "as a hypothesis" (or its implied moment) to show the other face:
  - `A && B`: goal face *A, then A -> B*; hypothesis face *A /\ B*.
  - `A || B`: case-split face *A, then not A /\ B*; goal face *A \/ B*.
  - `A by B`: goal face *B, and B -> A*; hypothesis face *A (the proof is dropped)*.
  - `A so B`: goal face *A, and A -> B*; hypothesis face *A /\ B (both)*.
- The four cards stay laid out in a row for S7-2.

### S7-2 · Pause: how many subgoals?
> **VO:** Here's a goal that uses three of them: A by, there exists x such that B so C, and-and D. Split it fully. How many subgoals do you get? Pause the video and try it.

*Animation, slide S7-2 · Pause*
- The four cards from S7-1 shrink to a strip along the bottom.
- The formula, large and centred: `(A by (exists x. B so C)) && D`.
- Caption: *how many subgoals after full splitting?*
- **The pause, 4 s:** the countdown ring empties. Nothing else moves.

### S7-3 · Four
> **VO:** Four. There exists x with B: the premise is checked. For all x, B implies C: the premise justifies the conclusion. If there's an x with B and C, then A: the proof justifies the claim. And finally A implies D: the proof of A is dropped, and A itself is used to prove D.

*Animation, slide S7-3 · Cut along the joints*
- **The device: scissors cutting the formula at its connectives.** The formula from S7-2 sits centred; on "Four" a pair of scissors (*illustration*) cuts at `&&`, then at `by`, then at `so`. The pieces fall into four subgoal cards (values from `check/part4-split.py`), each placed on its phrase:
  1. `exists x. B`, captioned *the premise is checked*;
  2. `forall x. B -> C`, *the premise justifies the conclusion*;
  3. `(exists x. B /\ C) -> A`, *the proof justifies the claim*;
  4. `A -> D`, *A's proof dropped, A used*.
- Each card links back by a thin line to the connective that produced it.

### S7-4 · Binding and chains
> **VO:** Not binds tightest. And-and sits with ordinary and, or-or with ordinary or, and by, so, implies and if-and-only-if bind loosest of all. All are right-associative, except if-and-only-if, which chains: A iff B iff C means A iff B, and B iff C. To avoid confusion, an unbracketed implication right after an iff is rejected. Two attributes, stop-split and case-split, give finer control over splitting.

*Animation, slide S7-4 · A set of scale weights*
- **The device: brass scale weights on a balance beam, heaviest binding tightest.** On "Not binds tightest" a heavy weight `not` sets on the left; on "sits with ordinary and" a medium weight `&&  /\`; on "or-or with ordinary or" a lighter one `||  \/`; on "loosest" the lightest, `by  so  ->  <->`. The beam tilts with each.
- On "chains" `A <-> B <-> C` types and splits into `(A <-> B) /\ (B <-> C)`.
- On "rejected" `A <-> B -> C` types and is struck through with a red bar and a *rejected* label.
- On "two attributes" two amber tags, `[@stop_split]` and `[@case_split]`.

---

## S8. Invariants Why3 can guess

### S8-1 · Inferred invariants
> **VO:** Why3 can also try to infer simple loop invariants by abstract interpretation, if it was built with that optional feature. Turn it on for every loop in a file with the debug flag infer loop, or for one function with the infer attribute, choosing a domain, such as polyhedra, and a widening value, three by default. The invariants never appear in your code, but their goals do, labelled infer-loop. Debug flags print the control-flow graph, the computed values and the inferred invariants. For now, it only works on loops inside non-recursive let declarations.

*Animation, slide S8-1 · A photo developing*
- The source's `Incr` module on the code card, with `let incr[@infer:4:Polyhedra](x:int) : int`, the attribute amber.
- A terminal strip: `why3 ide incr.mlw --debug=infer:loop`, and a caption *default: Polyhedra, widening 3*. On "choosing a domain" a chip: *`[@infer:4:Polyhedra]` = `[@infer:Polyhedra:4]`*.
- **The device: a photograph developing in a tray, `exposure` (its only use).** On "never appear in your code" a blank photo paper floats in a tray beside the card; on "but their goals do" the exposure ramps up and the image develops: the goal list from the source's screenshot, `0 [infer-loop (loop invariant init)]`, `1 [loop variant decrease]`, `2 [infer-loop (loop invariant preservation)]`, `3 [postcondition]`, the two infer-loop rows brightest. The code card beside it stays unchanged: no invariant line is added.
- On "Debug flags" four small chips along the bottom: `infer:print_cfg` (*writes inferdbg.dot*), `infer:print_ai_result`, `print:inferred_invs`, `print:domains_loop`.
- On "non-recursive let declarations" a caption: *limitation: loops inside non-recursive `let` only*.

---

## S9. Close

### S9-1 · The question, read
> **VO:** So: each function is one question. For all inputs, the precondition implies the weakest precondition of the body. Every switch you've seen changes that question: how big it is, whether it asks for termination, what the code after a call may assume, which facts it may use, and where it splits. When a proof fails, read the question.

*Animation, slide S9-1 · Back through the slot* (callback to S0-1)
- The wall and slot from S0-1 return. The slip (recurring 1) now carries the formula `∀ x₁ … xₙ. Pre ⇒ WP(body, Post)` and the eight index tabs from S0-2, each tab now holding a one-word reminder: *backwards*, *[@vc:sp]*, *variant / diverges*, *keep_precondition*, *invariants · lemmas*, *n2 + 1*, *by · so*, *infer*.
- On "read the question" the slip slides back out through the slot towards the viewer and turns face up, filling the frame; the closing card: *Read the question.*

---

**Storyboard notes (2026-12-15).** Built in `part4/video` from this outline; the page is `part4/storyboard/index.html`. **Files:** `src/script.mjs` (TITLE, SLUG `why3-guide-part4`, 10 chapters) with the narration in `src/script/p1.mjs` and `p2.mjs`; scenes in `src/scenes/a.tsx`–`e.tsx`, wired by `src/scenes/index.ts`; `src/scenes/thumb.tsx` (the slip with its tabs and the formula); `src/p4.tsx` (part-local helpers: the question slip, a fixed code card, labels); `src/model.ts` (every computed number on screen, asserted against the results of `check/part4-*.py`); spoken forms added to `tools/meta.mjs` `WRITTEN`. **23 scenes, 138 stills, estimated runtime 13:02** (12:32 of narration at 13.5 characters a second, plus three 4 s pauses, bumpers and gaps). **Deviations and narration changes:** (1) S1-2's narration now takes the if before the assignment ("Over an if … Over an assignment …"), so the words follow the condition as it climbs the code; (2) S5-1 reorders "checked again when the function returns" after "may break for a moment", for the same reason, and the record's values (a = 0, then −1, then 0) are an illustration; (3) S1-3 shows the full `incr` from the source (tagged *shortened*: module lines and attribute removed) with a caption that its invariant is inferred, since the code has no invariant line yet its goals are labelled with one; (4) S4-2's caption replay of "the code after the call isn't told" lands on "Nothing is known about y", as that phrase is not spoken in S4-2; (5) S3-2 shows `diverges` typing into g1's node in the call diagram rather than inventing a signature in the code; (6) S7-1's cards flip as described, but each back face also keeps a small recap of its goal split, so the end state shows all four rules; (7) S7-4's lightest weight is four small weights (`by`, `so`, `->`, `<->`); (8) S9-1's tabs sit on both edges of the slip (four and four), to fit the reminders at a legible size; (9) S7-2's strip of four cards is shown in place, without a shrinking move; (10) corrections on screen avoid "the source" in notes ("corrected: g1 calls f1, the function being discussed"; "corrected: the preservation step runs the body once …"); (11) small tightenings: S5-2 drops the quotation marks around the fact, S2-2/S4-1/S7-2 keep their questions word for word. Every point Appendix A lists is still spoken or shown. **Effects:** all six used once, as listed, with no substitutions: `halftoneLinearGradient` (S1-2, a dot screen over the processed code below the rising line), `shrinkwrap` (S2-3), `whiteNoise` (S3-1), `linearProgressiveBlur` (S4-2, top blurs first, then reversed on keep-precondition), `colorCorrection` (S5-1, temperature, tint and saturation knocked off and corrected, with a small tilt), `exposure` (S8-1, +5 stops down to 0, so the goal list develops from white). **series.tsx bugs worked around (not edited):** (a) `Code`'s colouring paints only the `[@` of an attribute such as `[@vc:sp]`, in teal; the part-local `Code4` in `src/p4.tsx` is a copy that colours the whole attribute amber (and `diverges` lilac, as a contract clause); (b) `Illus` draws its badge at 19 px, under the 24 px floor; `Badge` in `src/p4.tsx` draws it at 24 px. Also found in the kit: `tools/meta.mjs` held literal backspace bytes where `\b` was meant in its `WRITTEN` regex; rewritten in this part's copy.

---

**Video (2026-12-16).** `out/why3-guide-part4.mp4`, 11:47, 1920×1080 at 30 fps, 10 chapters, 23 scenes. It was voiced by Clyde on eleven_v4 (about 9,325 characters). The storyboard was rebuilt at the voiced timing (138 stills). The three countdowns are silent, and only the ring moves during them. The transcript check found 'n-one' read as 'n minus one' and 'iff' heard as 'if', so S6-1, S6-2 and S7-4 were reworded and re-voiced. Fixed before the render: the shrink-wrap on S2-3 relaxes so the formula can be read, and the labels on S5-1 and S6-1 are clearer. It plays from `deck/`.

## Appendix A. Coverage

Every point on the source pages, where the video communicates it. "Both" means spoken and on screen.

| # | Point (page) | Slide(s) | How |
|---|---|---|---|
| 1 | VCs are generated from WhyML code (106) | S0-1, S1-1 | both |
| 2 | Each program function gives a new logic goal named after it (`f'vc`) (106) | S1-1 | both |
| 3 | Shape: ∀ params. Pre ⇒ WP(body, Post) (106) | S1-1 | both |
| 4 | WP computed automatically by rules defined recursively on the expression (106) | S1-2 | both |
| 5 | WP = weakest precondition, inspired by the classic calculus (106) | S1-1, S1-2 | both (inventor not named) |
| 6 | WhyML-specific rules, regions identify side effects (106) | S1-2 | both |
| 7 | Rules described in a separate report (106) | — | *dropped*: names a publication |
| 8 | VC generation controlled by attributes: vc:divergent, vc:sp, vc:wp, vc:keep_precondition (106) | S2-3, S3-2, S4-2 | both |
| 9 | Plain WP formulas can be exponential in program size (106) | S2-1, S2-3 | both (2²⁰ example) |
| 10 | Why3's SP variant, activated per expression with `[@vc:sp]`, simplest on the whole body (106) | S2-3 | both |
| 11 | Recommended for sequences of ifs; the two-ifs example (106) | S2-1, S2-3 | both |
| 12 | Default VC has 4 occurrences of `p r1` (107) | S2-1 | both |
| 13 | With `[@vc:sp]` before `let ref r = 0 in`, one occurrence (107) | S2-3 | both |
| 14 | SP of each if used as an assumption for the rest (107) | S2-3 | both |
| 15 | `[@vc:wp]` switches a sub-expression back (107) | S2-3 | both |
| 16 | By default, VCs for termination of loops and recursive calls (107) | S3-1 | both |
| 17 | f1: warning, and the VC contains `false` (107) | S3-1 | both |
| 18 | Terminating loop ⇒ add a variant; intentional non-termination ⇒ `diverges` (107) | S3-1, S3-2 | both |
| 19 | `diverges` propagates to callers (g1 must declare it too) (107) | S3-2 | both (call corrected to f1) |
| 20 | `diverges` on a function with nothing divergent is an error (108) | S3-2 | both |
| 21 | `[@vc:divergent]` on the body, for code generators, same effect as diverges (108) | S3-2 | both |
| 22 | Callers of f2 warned again (g2) (108) | S3-2 | both |
| 23 | Variants with a custom ordering via `with` (108) | S3-3 | both |
| 24 | The BV32 example (108) | S3-3 | both |
| 25 | The ordering must be proved well-founded; an accessibility obligation is generated (108) | S3-3 | both (simplified to "prove the order is well-founded"; "accessibility" on screen only) |
| 26 | `meta vc:proved_wf` on a goal proving it once (108) | S3-3 | both |
| 27 | Default orderings known well-founded: integers, range types, algebraic types, strict bit-vector orders (108) | S3-3 | both |
| 28 | Precondition checked at a call but not assumed afterwards (108) | S4-1 | both |
| 29 | g1: neither subgoal provable after splitting (109) | S4-1, S4-2 | both (pause) |
| 30 | g2 with `[@vc:keep_precondition]`: assertion provable (109) | S4-2 | both (precondition goal still unproved: correction) |
| 31 | Type invariant must hold on any value; assumed for parameters (109) | S5-1 | both |
| 32 | Checked when a value is constructed (109) | S5-1 | both |
| 33 | VC from the type declaration: the type is inhabited (109) | S5-1 | both (`t'vc`, from the records section) |
| 34 | `by` gives a witness to help (109) | S5-1 | both |
| 35 | Invariant may break temporarily, must be restored at exit and before passing the value on (records section, p. 81, context for 31–32) | S5-1 | both |
| 36 | Lemma functions: `let lemma`, general shape (109) | S5-2 | both |
| 37 | The VC is inserted as a known fact for the rest of the module (109) | S5-2 | both |
| 38 | Requirements: no side effects, provably terminating, returns unit (109) | S5-2 | both |
| 39 | The fact is ∀x. Pre ⇒ Post (109) | S5-2 | both |
| 40 | Recursive body simulates proof by induction (109) | S5-2 | both |
| 41 | Loop-invariant inference, needs a build with infer-loop support (109) | S8-1 | both |
| 42 | Enable by debug flag `infer:loop` or `[@infer]` on a `let` (109) | S8-1 | both |
| 43 | `why3 ide … --debug=infer:loop`; default Polyhedra, widening 3 (110) | S8-1 | on screen; spoken in part |
| 44 | GUI doesn't show the invariants in the source, but shows their VCs labelled infer-loop (110) | S8-1 | both |
| 45 | `[@infer:4:Polyhedra]`, arguments in either order (110) | S8-1 | on screen |
| 46 | The Incr example (110) | S8-1, S1-3 | on screen |
| 47 | Debug flags print_cfg (inferdbg.dot), print_ai_result, print:inferred_invs (names may differ), print:domains_loop (111) | S8-1 | both (names on screen) |
| 48 | Limitation: only loops in non-recursive let declarations (111) | S8-1 | both |
| 49 | Inference build details and the reference for the method (109) | — | *dropped*: install detail, and a publication |
| 50 | for loop: form, v bound, int, not mutable, e1/e2 evaluated once (77) | S6-1 | both |
| 51 | Not executed if n1 > n2, else v takes every value n1..n2 (77) | S6-1, S6-2 | both |
| 52 | VCs: init i[v←n1]; preservation ∀n. n1 ≤ n ≤ n2 ∧ i[v←n] ⇒ i[v←n+1] (78) | S6-1 | both (body made explicit: correction) |
| 53 | At exit, i[v←n2+1] is known (78) | S6-1 | both |
| 54 | n1 > n2 + 1: no VC, a no-op (78) | S6-2 | both |
| 55 | n1 = n2 + 1: i[v←n2+1] asserted, must be proved (78) | S6-2 | both |
| 56 | for loops need no variant (77–78, and the examples) | S6-1 | both |
| 57 | `downto` iterates backwards (78) | S6-2 | both |
| 58 | v may be a range type (78) | S6-2 | both |
| 59 | `&&`, `||`, `by`, `so` control goal splitting and give integrated proofs (73) | S7-1 | both |
| 60 | `A && B` goal: A, and A -> B; premise: normal conjunction (73) | S7-1 | both |
| 61 | `A || B` case analysis: A, and not A /\ B; goal: normal disjunction (73) | S7-1 | both |
| 62 | `A by B`: side condition B -> A; premise reduced to A; goal reduced to B (73) | S7-1 | both |
| 63 | `A so B`: side condition A -> B; premise reduced to the conjunction; goal reduced to A (73) | S7-1 | both |
| 64 | Example `(A by (exists x. B so C)) && D` gives four subgoals (73) | S7-2, S7-3 | both (pause) |
| 65 | `[@stop_split]`, `[@case_split]` (73) | S7-4 | both |
| 66 | Precedence: not; && with /\; || with \/; by, so, ->, <-> loosest (73) | S7-4 | both |
| 67 | Right-associative except <->, which chains (73) | S7-4 | both |
| 68 | `A <-> B -> C` rejected (73) | S7-4 | both |
| 69 | VCs split into labelled subgoals (Fig. 8.1: init, variant, preservation, postcondition) (110) | S1-3 | both |

69 rows: 67 communicated, 2 dropped (a named publication; an install detail plus a publication).

---

## Appendix B. Checks

All in `products/why3-guide/check/`, run with `python3 -I`; all pass.

- **`part4-wp-sp.py`.** Builds the WP and SP formulas of the two-ifs program as trees and counts the postcondition:
  - two ifs: WP 4 copies, SP 1;
  - three ifs (S2-2's pause): WP 8, SP 1.
  - Both formulas are evaluated on every x, y (and z) in −3..3 with five test predicates p (`r = 4`, `r > 5`, `r even`, `r ∈ {4, 6}`, `r < 7`): they agree in all 245 (two ifs) and 1,715 (three ifs) cases.
  - The four paths give the final values {4, 5, 6}: three results (S2-1).
- **`part4-split.py`.** Implements the splitting rules for `&&`, `by`, `so`, `exists` and plain `/\`. `(A by (exists x. B so C)) && D` splits into exactly the four subgoals listed in the source, in its order: `exists x. B`, `forall x. B -> C`, `(exists x. B /\ C) -> A`, `A -> D`. It also checks that a chained `A <-> B <-> C` differs from a bracketed `(A <-> B) <-> C` on some inputs.
- **`part4-for.py`.** Simulates `for v = n1 to n2` with the invariant `s = sum n1..v−1` for (1, 3), (0, 0), (4, 3), (5, 3) and (−2, 2), and lists the obligations. Every obligation's instance holds in the real run. It also shows why no VC is produced when n1 > n2 + 1: the invariant `v ≥ n1` holds on every turn, but is false at v = n2 + 1 = 4 when n1 = 5.
- **`part4-context.py`.**
  - `g1` at y = −5: both subgoals false.
  - `g2`: the assertion `y > 7 -> y > 0` holds for all y in −20..20; the precondition goal still fails at −5.
  - The BV32 loop runs 42 steps and ends at 0; signed less-than decreases at every step.
  - The witness `{ a = 42; b = true }` satisfies the invariant.
  - The illustration lemma `pow2_pos` holds for n = 0..199.

Not checked by running Why3 (it is not installed): the exact text of the VCs Why3 prints (copied from the source), the warning wording, and that a meta or attribute is spelt as shown (copied from the source).

---

## Appendix C. Source notes and corrections

1. **`let g1 () = f 3`** (p. 107): the discussion is about `f1`, and the function named `f` here is unrelated, so the call should be `f1 3`. Shown corrected in S3-2, with an on-screen note.
2. **`f'VC`** (p. 106): Why3 prints `f'vc` in lower case: the source's own screenshot (p. 110, `incr'vc`), its records section (`t'vc`) and its command-line section (`goal f'vc`) all use lower case. The video uses `f'vc`.
3. **For-loop preservation** (p. 78) is written as `n1 <= n <= n2 /\ i[v <- n] -> i[v <- n+1]`, with no body. Read literally, that is a statement about the invariant alone; the real obligation runs one iteration of the body between the two. The video says "after one run of the body" (S6-1).
4. **keep_precondition** (p. 109): "the precondition is known to hold after the call, making the assertion provable" is right about the assertion; the precondition subgoal itself remains unprovable inside `g2`. The video shows it still red (S4-2).
5. **Termination of f1** (p. 107): the source doesn't say when the loop stops. It ends exactly when x > 0. S3-1 adds the two traces.
6. **"Exponential size"** (p. 106): the two-ifs example shows doubling per if; the video's 2²⁰ figure is computed (S2-3), not quoted.
7. **Accessibility** (p. 108): the source's "the term y is accessible by r" is kept on screen in S3-3's caption only as *well-founded: no endless descending chain*; the technical word is not spoken.
8. The source points to a separate report for WhyML's WP rules and to a paper for invariant inference: both omitted (no publications named).

---

## Appendix D. Devices rejected because earlier outlines used them

Grepped: `plus-one-proved`, `every-time-round`, `every-call-comes-back`, `pure-and-total`, `know-the-edges` (Creusot); `proving-programs`; `verified-rust/part1–9`; `one-way-in`; `ten-percent-right`; `pause-and-build/part1`; `step-until-stuck`. No other part of this series had an outline when this one was written.

- **The loop line with a signal at its head** and **a train going round the loop** (*Every Time Round*): S6-1 uses hops on a straight number line instead.
- **A signal box whose lamps clear goal by goal** (*Every Time Round*, *Plus One, Proved*): S1-3 tears a perforated slip instead.
- **Goals pinned to program points on the loop line** (*Every Time Round*): S1-3's stubs are linked by plain lines, not pinned to a track.
- **Bellows for a decreasing variant** (*Every Call Comes Back*): S3-3 uses a bit-wheel odometer.
- **A results sheet with rows filling in**, **tamper-evident seals** and **a reagent dropper for a precondition** (*Plus One, Proved*): S4 uses blank subgoal cards and a context column that blurs.
- **Highlighter strokes on contract lines** (*Every Time Round*): contracts here are simply coloured lilac on the code card.
- **A stack of lidded boxes / shelves** (*A Frame for Every Call*): S5-2 pins the lemma's fact to a board, and nests cards for induction.
- **A stamp of approval** (*What the Proof Used*): no stamps; S7-4's rejection is a struck-through line.
- **A tree pressed flat into a list** (*Verified Rust*): S2-3 shrink-wraps the formula instead.
