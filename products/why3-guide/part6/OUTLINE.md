# State, Ghosts and Loops *(working title)*
### The program side of WhyML: the shape of a program function and every clause of its contract; footprints and checkpoints; code that exists only for the proof; mutable variables without a bang; the order in which arguments run; for and for-each loops and how to leave them; function literals in programs; and a value chosen by its contract

*An outline for Part 6 of a Why3 series, from `material/Why3-docs.pdf` (Why3 1.9.0 manual). Sources: the program-expression grammar and its subsections (PDF pp. 74–79, read in full; pp. 75–77 also read as images for the grammar and the two-column tables). Supporting evidence for clauses the source never explains: p. 81 (`writes { x.a }`), p. 140 (a `writes { a }` contract), p. 197 (the abstract-block syntax change). Checks: `products/why3-guide/check/part6-*.py` (Appendix B).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final. WhyML is spoken "Why M L".

- **It is standalone.**
  - It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video.
  - It names no people, papers or events.
  - Anything it leans on (a contract, a loop invariant, a variant, a verification condition) is re-taught in one line, or on a Toolkit card, where it is used.
- **Why3 is not run.** Every evaluation order, count and edge case on screen is checked by computation (Appendix B) or copied exactly from the source. Code the video writes itself is tagged *illustration*.
- **Meanings the source does not state.** The source lists `reads`, `writes`, `alias`, `assume`, `check` and the abstract block in its grammar but never explains them. The video gives their standard Why3 meaning, in one line each, built from what the rest of the source shows (Appendix C, note 1). Nothing else is added.
- **Corrections and additions shown on screen** (Appendix C):
  - The for-loop preservation formula is written without the loop body; the video says "after one run of the body".
  - The for-each desugaring runs `while true`, so it can only be shown to stop with a variant; the source doesn't say so, the video does (one line, marked as following from the desugaring).
  - With a duplicate key in a function literal, the first pair wins. This follows from the translation; the source doesn't say it.
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S2-2, S4-1, S6-2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.**
  - One moving idea per slide, cued on the narration's words.
  - During a countdown only the question, its code and the ring show; nothing moves or hints at the answer.
  - **Recurring elements** (named, so allowed to repeat):
    1. **The tool roll.** A canvas roll with eight pockets, one tool per topic. It opens in S0-1 and rolls up in S7-3. Nowhere else.
    2. **The goal-status chip** (series element): green ✓ proved (#4fb37a), amber ? unknown (#e0a84a), red ✗ invalid, grey clock timeout.
    3. **The code card.** WhyML in JetBrains Mono, at most 12 lines, keywords in the series' blue, contracts in lilac, ghost code in a pale grey-green, attributes `[@…]` in amber.
    4. **The countdown ring**, top right.
  - **Heavy effects, each used once and for one meaning:**
    - `blur`: the body inside an abstract block, which the code outside can't see (S1-5);
    - `pixelate`: the value an `any` expression picks, unknown except for its contract (S7-1);
    - `noise`: what follows from an impossible assumption: everything, so nothing useful (S7-2);
    - `scale`: the one-line for-each loop growing into the code it stands for (S5-2);
    - `rainFall`: elements falling out of an iterator one `next` at a time (S5-3);
    - `tvSignalOff`: both loops switching off at once when `break A` fires (S5-4).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14.5 min: 8 sections, 27 beats, about 11,200 characters of narration at about 13.5 characters a second (≈ 13:51), plus three 4 s pauses and scene gaps (≈ 14:20). Voiced videos have run 10–25 % under estimates, so expect 11–13 min. |
| **Assumed audience** | Has written a small WhyML function with `requires` and `ensures`, and knows what a loop invariant and a variant are (each is re-taught in a line). Has used a mutable variable in some language. No knowledge of how Why3 treats effects. |
| **Thesis** | Program code in WhyML looks like ordinary code, but every construct carries a rule for the proof: what it may touch, what it leaves for the prover, what runs first, and what must exist. Learn those rules, and the code says exactly what you mean. |
| **One-line answer** | Know what each construct promises the prover. |

**Terminology** (each term defined once, where it first appears, with a caption on screen):
- **Contract:** the clauses attached to a function: what it needs (`requires`), what it promises (`ensures`), and what else it may do.
- **Effect:** anything a function does besides returning a value: reading or writing memory, raising an exception, failing to stop.
- **Verification condition** (VC): a formula Why3 must prove for the code to be correct.
- **Ghost code:** code that exists only for the proof and is removed before the program runs.
- **Reference:** a mutable variable, a box whose contents can change.
- **Auto-dereference:** reading or writing a reference's contents without writing `!` or `.contents`.
- **Iterator:** the object a for-each loop asks for the next element, named `it`.
- **Function literal:** a finite table written as a function, `[| key => value; … |]`.

**Notation on screen:** WhyML exactly as written (`->`, `/\`, `<-`, `&&`, `||`); ≤ ≥ ≠ in prose; ⇒ in prose formulas.

---

## 1. Section map

| § | Section | Beats | ≈ VO chars |
|---|---|---|---|
| 0 | Cold open | S0-1 | 548 |
| 1 | The shape of a program function | S1-1, S1-2, S1-3, S1-4, S1-5 | 2,926 |
| 2 | Ghost code and assignment | S2-1, S2-2 (pause), S2-3, S2-4 | 1,260 |
| 3 | References without bangs | S3-1, S3-2, S3-3, S3-4 | 1,691 |
| 4 | Who runs first | S4-1 (pause), S4-2, S4-3 | 801 |
| 5 | Loops | S5-1, S5-2, S5-3, S5-4 | 1,782 |
| 6 | Function literals in programs | S6-1, S6-2 (pause), S6-3 | 844 |
| 7 | A value chosen by its contract, and close | S7-1, S7-2, S7-3 | 1,367 |

*(Character counts are of the drafted VO below, counted by script: total 11,219, ≈ 13:51 spoken, ≈ 14:20 with pauses and gaps.)*

---

## S0. Cold open

### S0-1 · Eight tools
> **VO:** In logic, nothing changes and nothing happens. Programs are different. They change memory, they run in an order, they loop, they stop early, and some of their lines exist only to help the proof. Why M L has a construct for each of these, and each one comes with a rule for the prover. In this video: the shape of a contract and every clause it can hold, code that exists only for the proof, mutable variables without the bang, the order arguments run in, loops and how to leave them, tables written as functions, and a value picked by its contract.

*Animation, slide S0-1 · The tool roll*
- Dark board. A canvas tool roll (recurring 1) lies tied in the centre. On "Programs are different" the tie slips and the roll unrolls left to right across the board, revealing eight stitched pockets.
- Each pocket holds a flat line-drawn tool, and each tool lifts slightly as its topic is named:
  1. a prescription label (contracts);
  2. a climbing piton (checkpoints);
  3. a twist of bonsai wire (ghost code);
  4. a phrasebook (references);
  5. a croupier's rake (evaluation order);
  6. a folded origami square (loops);
  7. a spark plug (function literals);
  8. a claw-machine claw (`any`).
- Each pocket gets a small caption in mono under it as it lifts.
- On "a value picked by its contract" the title sets across the top: *State, Ghosts and Loops*.

---

## S1. The shape of a program function

### S1-1 · Two pages of one atlas
> **VO:** Program expressions share most of their shape with logical terms: constants, names, records, field access, if, match, let. On top of that, programs add their own country. Collections can be read with square brackets, updated with an arrow inside the brackets, and sliced from i to j, from i onward, or up to j. There is assignment, with a left arrow. Sequences with a semicolon. While loops, for loops and for-each loops, with break and continue. Exceptions, raised and caught. Checkpoints: assert, assume and check. Labels. And two operators change meaning: in programs, double ampersand and double bar are lazy. They stop as soon as the answer is known. Comparisons can still be chained, as in zero less than x less than or equal to ten.

*Animation, slide S1-1 · An atlas opened flat*
- **The device: an atlas two-page spread.** A large book opens flat on the board, the gutter down the middle.
  - The left page is a muted map titled *shared with logic*: island labels in mono, `42`, `x`, `{ f = e; }`, `{ e with f = e; }`, `e.f`, `if`, `match`, `let`, `fun`.
  - The right page is titled *programs only* and starts as a blank coastline.
- As each construct is named, a region on the right page fills in with colour and a mono label:
  - `a[i]`, `a[i <- v]`, `a[i..j]`, `a[i..]`, `a[..j]` (one region, *collections*; a small note: primes `'` allowed after the brackets);
  - `e1 <- e2` (*assignment*), `e1; e2` (*sequence*);
  - `while`, `for … to/downto`, `for p in e with S`, `break`, `continue` (*loops*);
  - `raise`, `try … with … end` (*exceptions*);
  - `assert`, `assume`, `check` (*checkpoints*);
  - `label A in` (*labels*).
- On "two operators change meaning" a narrow strait between the pages lights amber, labelled `&&` `||`, with the caption *lazy in programs*.
- On "chained" a small inset on the left page: `0 < x <= 10` (*illustration*), with a bracket underneath reading *one chain: `0 < x /\ x <= 10`*.
- Margin note, bottom left, small: *grammar listed in order of decreasing precedence*.

### S1-2 · The label on the bottle
> **VO:** A function's contract is a list of clauses, and each one says something different. Requires: call me only if this holds. Ensures: this will hold when I return, with result naming the value returned. Returns does the same job with a pattern for each shape of result. Raises says which exceptions may escape: either just their names, or with what holds when each one does. Variant says why a recursive call or a loop must stop: a measure that goes down, several of them compared in order, or a measure with an order of your own, after the word with. And diverges admits that the function may never stop at all. Requires and ensures clauses can be given names, and clauses may even sit after the equals sign, right before the body.

*Animation, slide S1-2 · A prescription label*
- **The device: a pharmacy label being printed onto a bottle.** A brown bottle stands centre right. A blank paper label wraps it.
- Line by line, a label printer on the left feeds text onto the label as each clause is named. Each line pairs the clause (mono, lilac) with a plain-English gloss in the label's style:
  - `requires { … }` — *take only if*;
  - `ensures { … result … }` — *what it does*;
  - `returns { | (a, b) -> … }` — *what it does, by shape*;
  - `raises { E1, E2 }` and `raises { | E1 x -> … }` — *possible side effects*;
  - `variant { n }`, `variant { a, b }`, `variant { t with lt }` — *course ends when*;
  - `diverges` — *may continue indefinitely*, printed in amber.
- On "given names" a small tag `requires pos { … }` (*illustration*) clips on beside the first line.
- On "after the equals sign" the code card (recurring 3) slides in at the bottom: `let f (x: int) : int = requires { x > 0 } ensures { result > x } x + 1` (*illustration*, split over three lines), the two clauses after `=` underlined. Caption: *`fun_head spec* "=" spec* expr`*.

### S1-3 · Footprints on the floor
> **VO:** Three more clauses describe effects: what a function touches. Writes lists the memory it may change, by path: a variable, or a field of a field. Reads lists the outside variables it looks at. Alias says that the result may share memory with an argument. Each can also be empty: writes with nothing inside promises to change nothing. For a function with a body, Why3 works out the effects itself and checks any you write against them. For a declared function with no body, these clauses are all it has. So the effect clauses matter most on val declarations, where nothing else tells the prover what may change.

*Animation, slide S1-3 · Footprints on a memory floor*
- **The device: a floor of square tiles seen from above, each tile a memory cell.** Tiles carry mono labels: `x`, `x.a`, `x.a.b`, `y`, `count`, `res`.
- A small function card (`let f …`, *illustration*) walks across the floor. On "writes", inked footprints stamp onto the tiles `x.a` and `count`; a label above reads `writes { x.a, count }`. The caption *path: v.field1.field2* sits under `x.a.b`.
- On "reads", outlined (hollow) footprints mark the tile `y`: `reads { y }`.
- On "alias", a thin tether stretches from the result tile `res` to argument tile `x`: `alias { x with result }` (*illustration*; the source's gloss: *arg1 with result*).
- On "empty", the floor is swept clean and a sign reads `writes {}` — *touches nothing*.
- On "with a body", footprints appear on their own and the declared clause is checked against them: a green ✓ chip (recurring 2).
- On "no body" the card is replaced by a `val g …` card with no legs, and the footprint labels are the only marks on the floor.
- Note under the floor: *standard meaning; the grammar lists these clauses without describing them*.

### S1-4 · Pitons on the wall
> **VO:** Inside a body, three checkpoints state facts mid-way. Assert asks the prover to prove its formula at that point, and then the formula is known from there on. Check asks for the same proof, but the fact is not kept afterwards. Assume asks for no proof at all: the formula is simply taken as true. That makes assume the dangerous one. A wrong assumption is never caught, and everything after it rests on it.

*Animation, slide S1-4 · Three pitons on a climbing wall*
- **The device: a rock face with a climber's rope.** Three pitons stand ready at different heights, one per keyword, each with its mono tag: `assert { P }`, `check { P }`, `assume { P }`.
- `assert`: a hammer tests the piton (a small goal chip appears beside it, turning green ✓), then the rope clips in. A small caption below: *proved, then used*.
- `check`: the hammer tests the piton (green ✓), and then the piton is pulled out again, the rope running free. Caption: *proved, not kept*.
- `assume`: the piton is pushed in by hand, no hammer, no chip; the rope clips in. Caption: *taken without proof*.
- On "dangerous one" the assume piton wobbles; the rope's line above it turns amber.
- Note bottom left: *standard meaning; the grammar lists check and assume without describing them*.

### S1-5 · What the outside sees
> **VO:** A contract can also be put around a piece of code inside a function. Begin, a contract, the code, end: that is an abstract block. From the outside, only its contract is visible, as if the code were a call to a function with that contract. The code inside is checked against the contract, but nothing after it can rely on how it does its job. A contract can also be attached directly to a single expression, by writing the clauses right after it.

*Animation, slide S1-5 · A chef's cloche*
- **The device: a silver serving cloche on a pass.** The code card shows `begin ensures { result >= 0 } … end` (*illustration*: the body is three lines computing an absolute value), placed on a plate.
- On "only its contract is visible" the cloche lowers over the plate. A menu card is clipped to the front of the cloche, reading `ensures { result >= 0 }`.
- **The effect:** the three body lines, still faintly visible through the cloche's polished side, go to a heavy `blur` as the cloche settles; only the menu card stays sharp.
- On "checked against the contract" the cloche lifts a little and a green ✓ chip sets on the menu card, then the cloche lowers again.
- On "nothing after it can rely" a line of code below the plate, `assert { result = x }` (*illustration*), gets an amber ? chip: the code that follows sees only the menu.
- On "attached directly" a small separate card: `e ensures { … }`, labelled *added specification*.
- Note: *abstract block: grammar `begin spec+ expr end`; meaning is standard Why3*.

---

## S2. Ghost code and assignment

### S2-1 · The wire comes off
> **VO:** Some code exists only for the proof. A counter that tracks how many steps were taken. A copy of an old value, to compare with later. Mark it ghost. Ghost code is removed before the program runs, so it can never affect what the program computes or the memory anyone can observe. Parameters can be ghost, results can be ghost, let bindings can be ghost, and so can parts of a pattern. And these markers are for program code only: inside logic, everything is already ghost.

*Animation, slide S2-1 · Bonsai wire*
- **The device: a small bonsai tree, its trunk and branches wrapped in copper training wire.** The tree is drawn in dark green, the wire in bright copper.
- Beside the tree, the code card: `let f (x: int) (ghost steps: int) : int` / `let ghost old_x = x in` / `…` (*illustration*). The ghost parts are in grey-green and match the copper wire by a fine dotted line.
- On "removed before the program runs" the wire unwinds and drops away; the ghost lines on the card fade at the same moment. The tree keeps exactly its shape: an outline of the pre-removal tree is traced over it and matches.
- On "can never affect" a caption: *results unchanged · observable memory unchanged*.
- On the list (parameters, results, let, patterns), four small mono tags pin to the card in turn: `(ghost x: int)`, `: (int, ghost int)`, `let ghost y = …`, `| (a, ghost b) -> …`.
- On "program code only" the tags get a thin bracket labelled *programs*; a separate small panel labelled *logic* shows the same tags crossed out with the note *not allowed in logical terms*.

### S2-2 · PAUSE 1: which line is rejected?
> **VO:** Here x is an ordinary mutable variable and n is ghost. Three lines. One of them Why3 rejects. Which?

*Animation, slide S2-2 · A one-way mirror (the question)*
- **The device: a one-way mirror down the middle of the board.** On the right, the bright side, *real*: the variable `x`. On the left, the dim side, *ghost*: `n`. An eye on the ghost side looks through the glass; on the real side the glass shows only a reflection.
- Below, the code card (*illustration*):
  ```
  let ghost m = x * 2
  x <- x + n
  n <- n + x
  ```
  (with `let ref x = 0` and `let ghost ref n = 0` set above, small).
- The countdown ring (recurring 4) runs 4 s. Nothing moves.

### S2-3 · Information flows one way
> **VO:** The middle line. It writes a ghost value into a real variable, so the running program would depend on code that has been removed. The other two are fine: ghost code may read real values, and may write ghost ones. Information flows into ghost code, never out.

*Animation, slide S2-3 · Through the glass (the answer)*
- The middle line gets a red ✗ chip; the first and third get green ✓.
- For line 2, an arrow tries to carry `n` from the dim side through the mirror into `x`; it hits the glass and stops.
- For lines 1 and 3, arrows carry `x` from the bright side through the glass into the ghost side, passing freely.
- On "never out" the caption sets under the mirror: *real → ghost: yes · ghost → real: no*.

### S2-4 · All at once
> **VO:** Assignment updates a mutable field, or an element of a collection, in place. Several fields can be updated at once: x dot f, y dot g, left arrow, a, b. All the right-hand sides are read first, then all the fields are written together. That is how you swap two fields in one line. Collection elements are different. A of i, left arrow, v, is really a call to a bracket-update operator, so it can't take part in a multiple assignment.

*Animation, slide S2-4 · Trapeze artists*
- **The device: two trapeze artists mid-swing.** Each holds a bar labelled with a field, `x.f` holding `1` and `y.f` holding `2`.
- The code card: `x.f, y.f <- y.f, x.f` (*illustration*).
- On "read first" both artists' values light up together. On "written together" they release and catch the opposite bars in the same frame: `x.f` now holds `2`, `y.f` holds `1`. Caption: *simultaneous: swap*.
- A faint replay underneath shows the one-at-a-time version, `x.f <- y.f; y.f <- x.f`: the first artist leaps, the second catches its own value back, ending `2, 2`. Caption: *one by one: both 2*.
- On "collection elements" a third card slides up, `a[i] <- v`, which unfolds to its true form, `([]<-) a i v`, in mono. It tries to join the multiple-assignment line and doesn't fit the slot: a red ✗ chip.

---

## S3. References without bangs

### S3-1 · The phrasebook
> **VO:** A reference is a box whose contents can change. In older code you wrote bang x to read it, and x colon equals to write it. Not any more. Declare it with let ref, and the name x stands for the contents: read x, assign x left arrow, and Why3 fills in the dot contents for you. The same works in logic, so an invariant can just say zero is at most x is at most a hundred. Writing ampersand x in a binder says: x is the box itself. And let ref x equals v is simply let ampersand x equals ref v.

*Animation, slide S3-1 · A pocket phrasebook*
- **The device: a small phrasebook open in two columns**, *you write* on the left, *Why3 reads* on the right, the source's first table printed one entry per line:
  - `let &x = ... in` · `let (x: ref ...) = ... in`
  - `f x` · `f x.contents`
  - `x <- ...` · `x.contents <- ...`
  - `let ref x = ...` · `let &x = ref ...`
- As each line is spoken, a thin translator's arrow draws from left to right.
- On "older code", a ghosted margin line shows `!x` and `x := …`, crossed through lightly.
- On "in logic" the code card below shows the source's example:
  ```
  let ref x = 0 in
  while x < 100 do
    invariant { 0 <= x <= 100 }
    x <- x + 1
  done
  ```
  The `x` inside the invariant glows: no bang.
- A footnote: *top-level `let ref`, `val ref`, `let &`, `val &` allowed · such variables can't be introduced inside a logical term*.

### S3-2 · Hand over the box
> **VO:** Functions can take the box itself. Write ampersand x colon ref int, or just ref x colon int, and the type can be left out. Inside the function, x again means its contents: incr adds one with x left arrow x plus one. The caller passes x, and the box goes in, not a copy of the number. One consequence: when such a function is used in logic, its argument is not dereferenced. And pure logical functions can't have these parameters at all, since logic has no boxes to hand over.

*Animation, slide S3-2 · A safe-deposit box*
- **The device: a bank counter.** On the left, a safe-deposit box (steel, with a number plate `x`) containing a slip reading `0`. On the right, a function window labelled `incr`.
- The code card, the source's second table, desugared column alongside:
  ```
  let incr (&x: ref int) =      let incr (x: ref int) =
    x <- x + 1                     x.contents <- x.contents + 1
  let f () =                    let f () =
    let ref x = 0 in              let x = ref 0 in
    incr x;                       incr x;
    x                             x.contents
  ```
- On "the box goes in", the whole box slides across the counter into the window; inside, the slip changes to `1`; the box slides back. A faint alternative shows a photocopy of the slip going in instead, changing, and the original box staying `0`, crossed out: *not a copy*.
- On "ref x colon int", a tag flips: `(ref x: int)` ≡ `(&x: ref int)`, and the `: int` fades to show *type not required*.
- After the box returns, a caption for the pattern form (on screen only): `match e with (x,&y) -> y end` ⇒ `… (x,(y: ref ...)) -> y.contents end`.
- On "in logic", a small logic panel: the call's argument shows as `x`, not `x.contents`.
- On "pure logical functions", a `function` card tries to take the box and gets a red ✗.

### S3-3 · The breaker panel
> **VO:** At the call site, ampersand x hands over the box explicitly: g ampersand x. It only attaches to a variable, and it works in logic too. None of this needs an import. Ref binders and ampersand binders work on their own. You only need the reference module when you name the type ref, call the function ref, touch the field contents directly, or use the old bang and colon equals. And colon equals is no longer needed at all: the left arrow does everything it did.

*Animation, slide S3-3 · A circuit-breaker panel*
- **The device: a breaker panel with labelled switches.** The top row, *always on*, has three lit switches: `let ref x`, `(&x: ref t)`, `g &x`.
- The code card on the left: the source's caller-side pair, `let f () = let ref x = 0 in g &x` ⇒ `let f () = let x = ref 0 in g x`.
- On "needs an import" the bottom row, labelled `use ref.Ref` (with `why3.Ref.Ref` in smaller type), shows five switches, all off: `ref` (type), `ref` (function), `.contents`, `!`, `:=`. On "only need" the main breaker for that row flips up and the five switches light.
- On "no longer needed", the `:=` switch is taped over with a strip reading `<-`.
- Small caption: *`&` attaches only to a variable · works in logic*.

### S3-4 · Opened too early
> **VO:** One corner case. Normally, when a parameter expects the box, the argument isn't opened. But in the middle of a chain of comparisons that protection is lost. In zero less than x, colon less than, seventeen, x is opened even if that operator wants the box on its left.

*Animation, slide S3-4 · A gift box unwrapped*
- **The device: a wrapped gift box labelled `x`** sitting in a row of mono tokens: `0 <` `x` `:< 17`.
- The operator `:<` is drawn as a pair of hands reaching left for the wrapped box.
- On "protection is lost" the chain bracket `0 < x` closes first: the wrapping paper tears away and the box opens to its number before the hands arrive. The hands close on a bare number instead.
- Caption: *in a chain, `x` is dereferenced even if `(:<)` expects a ref on its left*.

---

## S4. Who runs first

### S4-1 · PAUSE 2: what is the result?
> **VO:** Tick adds one to a counter and returns its new value. The counter starts at zero. What does tick minus tick give?

*Animation, slide S4-1 · The question*
- The code card (*illustration*):
  ```
  let ref counter = 0
  let tick () = counter <- counter + 1; counter
  ...
  tick () - tick ()
  ```
- A counter readout `0` sits beside it. Two empty chips under the two calls.
- The countdown ring runs 4 s. Nothing moves.

### S4-2 · Dealt from the right
> **VO:** One. In Why M L, arguments are evaluated from right to left, and that includes the two sides of an infix operator. The right tick runs first and returns one. The left tick runs second and returns two. Two minus one is one. Left to right would have given minus one. The same holds for ordinary calls: in f of tick, tick, the second argument gets one and the first gets two.

*Animation, slide S4-2 · A croupier's rake*
- **The device: a felt card table with a croupier's rake.** The two calls in `tick () - tick ()` are two places at the table.
- On "right to left" the rake pushes a numbered chip to the **right** place first: `1`; the counter readout ticks `0 → 1`. Then to the left place: `2`; readout `1 → 2`.
- The expression resolves on the felt: `2 - 1` = `1`, with a green ✓ chip beside the answer.
- On "left to right" a faded overlay deals the other way: `1 - 2` = `-1`, crossed out.
- On "ordinary calls", the felt shows `f (tick ()) (tick ())` and the rake deals `2` and `1` to its first and second places.

### S4-3 · Lazy from the left
> **VO:** There are exactly two exceptions: the lazy and, and the lazy or. They go left to right, and stop as soon as they know. If the left side of an and is false, the right side never runs. If the left side of an or is true, the right side never runs. So a test like i less than the length, and a of i equals zero, is safe.

*Animation, slide S4-3 · A spotlight*
- **The device: a stage spotlight moving across operands.** The code card: `i < length a && a[i] = 0` (*illustration*).
- The spotlight starts on the left operand. Case one: `i < length a` lights `true`, the spotlight moves right to `a[i] = 0`.
- Case two (with `i = length a`): the left operand lights `false`, and the spotlight goes out at once. The right operand stays in the dark; a small caption under it: *never evaluated: no out-of-bounds access*.
- A second line repeats it briefly for `||` with the left operand `true`.
- Caption: *`&&`, `||`: left to right, lazily · everything else: right to left*.

---

## S5. Loops

### S5-1 · Toolkit card: the for loop
> **VO:** A quick recap of the for loop. For v from e1 to e2. Both bounds are evaluated once, before the loop starts. The loop variable is an integer that can't be changed, and the body returns nothing. If the start is above the end, the body never runs. To prove it, the invariant must hold at the start, and must hold for the next value after one run of the body. When the loop ends, the invariant holds at one past the end. Two edge cases. If the start is exactly one past the end, that exit fact must be proved directly. If it's further past, the loop does nothing and there is nothing to prove. Downto runs the same loop backwards, and v can also be a range type.

*Animation, slide S5-1 · Toolkit card: a bookshelf*
- A Toolkit card frame (titled *Toolkit: the for loop*) holds the device.
- **The device: a bookshelf with numbered volumes** `n1`, `n1+1`, …, `n2` standing upright, and a bookend at the far right stamped `n2+1`.
- The code line on the card: `for v = e1 to e2 do invariant { i } e3 done`.
- On "evaluated once", two labels freeze above the shelf: `e1 ⇒ n1`, `e2 ⇒ n2`.
- On "must hold at the start", the first volume gets a green ✓: `i[v <- n1]`. On "next value after one run of the body", a hand slides a finger from volume `n` to volume `n+1`: `i[v <- n] ⇒ i[v <- n+1]` (caption: *after one run of e3*). On "one past the end", the bookend lights: `i[v <- n2+1]`.
- Two small shelves underneath for the edge cases:
  - `n1 = n2+1`: no volumes, the bookend alone, with an amber ? chip: *the exit fact must be proved*;
  - `n1 > n2+1`: an empty shelf, greyed: *no VC at all*.
- On "downto", the volumes reverse order. On "range type", a small tag: *v may be an integer range type*.

### S5-2 · One line, unfolded
> **VO:** The for-each loop walks through a collection. For p in e1 with S, do, body, done. It is shorthand for longer code. First, it creates an iterator, called it, from the collection. Then it loops forever. Each time round, it asks S dot next for the next element, binds it to the pattern p, and runs the body. When S dot next has nothing left, it raises the exception S dot Done, and that exception is caught to end the loop. So S must provide three things: create, next, and Done.

*Animation, slide S5-2 · An origami fold opening*
- **The device: an origami square folded flat**, on whose top face is printed the one line `for p in e1 with S do invariant/variant... e2 done`.
- **The effect:** on "shorthand for longer code" the square unfolds panel by panel, and the board uses `scale` to grow the unfolded sheet from the one-line size to full size. The creased sheet carries the source's desugaring:
  ```
  let it = S.create e1 in
  try
    while true do
      invariant/variant...
      let p = S.next it in
      e2
    done
  with S.Done -> ()
  ```
- As each part is named, its crease brightens: `S.create e1`, `while true`, `S.next it`, `let p = …`, `with S.Done -> ()`.
- On "three things", three small labelled tabs pin to the margin: `create`, `next`, `Done` (an exception).

### S5-3 · One at a time
> **VO:** The iterator is named it, and the annotations can talk about it. That is what makes an invariant possible: total equals the sum of what it has produced so far. If it is already taken, write with S as x, and the iterator is called x instead. One more thing follows from the shape of the shorthand. It is a while true loop, so the only way to prove that it stops is to give it a variant.

*Animation, slide S5-3 · A cloud letting go*
- **The device: a small cloud labelled `it`** above a cup labelled `total`.
- **The effect:** `rainFall`, but sparse and timed: on each `S.next`, one drop falls from the cloud, carrying a number (`3`, `1`, `4`, `1`, `5` — *illustration*). Each drop lands in the cup, and the cup's mono readout updates: `total = 3`, `4`, `8`, `9`, `14`.
- Beside the cloud, a small ledger titled `it.seen` (*illustration*: a field of the example iterator) lists the numbers that have fallen. The invariant line glows: `invariant { total = sum it.seen }` (*illustration*).
- When the cloud is empty, a small flag pops out of it: `S.Done`, and the rain stops.
- On "with S as x", the cloud's label flips from `it` to `x`.
- On "give it a variant", a caption sets: *`while true` stops only if a variant says why* (marked *follows from the desugaring*).

### S5-4 · Leaving by name
> **VO:** Break leaves a loop, continue skips to the next round, in while, for and for-each loops alike. With nested loops, plain break leaves only the inner one. To leave an outer loop from inside, give it a name with label A in, and write break A. Both loops end at once.

*Animation, slide S5-4 · Nested roundabouts*
- **The device: two concentric roundabouts seen from above**, outer and inner, each with a small car circling. The outer has an exit road signposted `A`.
- The code card shows the source's example:
  ```
  label A in
  while true do
    variant...
    while true do
      variant...
      break A (* abort the outer loop *)
    done
  done
  ```
- On "plain break", the inner car takes a slip road back to the outer roundabout and keeps circling the outer one: *inner loop left*.
- On "continue", the inner car skips one stop sign on its circuit.
- **The effect:** on "Both loops end at once", the car takes exit `A` and both roundabouts go dark in one `tvSignalOff` collapse, the picture shrinking to a line and a dot. A trace beneath, from the check: `(0,0) (0,1) (0,2) (1,0)` then *exit A* (*illustration*).

---

## S6. Function literals in programs

### S6-1 · The matching tool
> **VO:** A function literal writes a small table as a function: square bracket bar, keys to values, a default after an underscore, bar square bracket. Without keys, it's indexed from zero. Inside logic, these just work. In program code there is a catch: the program must compare keys, so an equality operator for the key type, of type t to t to bool, has to be visible where the literal is written. Logic has a built-in equality for every type. Programs don't.

*Animation, slide S6-1 · A key-cutting machine*
- **The device: a key-cutting machine** that compares a blank against a master. The literal sits on the machine's input tray: `[|t1 => u1; t2 => u2; _ => u3|]`. The second form is shown underneath: `[|e0; e1; e2|]` with small index labels `0 1 2` (*domain over nat*).
- On "must compare keys", the machine's comparison jaw lights and a label appears on it: `(=) : t -> t -> bool`.
- Two versions side by side:
  - *program, `=` on t in scope*: the jaw works, a green ✓ chip;
  - *program, no `=` on t*: the jaw is missing; a red ✗ chip with the caption *not well typed*.
- On "Logic has a built-in equality", a third, smaller machine labelled *logic* shows a jaw that fits every key: *polymorphic equality*.

### S6-2 · PAUSE 3: which runs first?
> **VO:** This literal has five expressions in it: two keys, two values and a default. In what order does Why3 evaluate them?

*Animation, slide S6-2 · The question*
- The code card: `[|t1 => u1; t2 => u2; _ => u3|]`, with each of the five expressions in its own small box.
- Five numbered empty slots below, `1` to `5`.
- The countdown ring runs 4 s. Nothing moves.

### S6-3 · Firing order
> **VO:** Default first, then from the last pair back to the first, key before value: u3, t2, u2, t1, u1. That's the order of the lets in the code Why3 translates it to. The function that comes out tests the keys from the first pair onwards. So if two keys are equal, the first pair wins.

*Animation, slide S6-3 · Spark plugs firing*
- **The device: a five-cylinder engine block seen from above.** The five plugs are labelled `u3`, `t2`, `u2`, `t1`, `u1` along the block, and the firing order `1 2 3 4 5` is stencilled on the head.
- Each plug sparks in turn, filling the five slots from S6-2: `u3`, `t2`, `u2`, `t1`, `u1`.
- On "translates it to", the source's translation appears on the code card:
  ```
  let def'e = u3 in
  let d'i1 = t2 in
  let r'i1 = u2 in
  let d'i0 = t1 in
  let r'i0 = u1 in
  fun x'x -> if x'x = d'i0 then r'i0 else
             if x'x = d'i1 then r'i1 else
             def'e
  ```
  Each `let` line flashes in step with its plug.
- On "first pair wins", a small inset: `[|1 => 10; 1 => 20; _ => 0|]` (*illustration*), applied to `1`, gives `10`. Caption: *derived from the translation*.

---

## S7. A value chosen by its contract, and close

### S7-1 · The claw machine
> **VO:** Sometimes you want any value with a given property, without saying which one. Any int, ensures, zero is at most result, less than a hundred, gives some number from zero to ninety-nine, and the code that follows may rely only on the contract. You can name the result with a pattern: any pair a, b with a at most b. An any expression can't write memory or raise exceptions. And it carries one obligation: you must prove that such a value exists. There exists a result of that type satisfying the postcondition.

*Animation, slide S7-1 · A claw machine*
- **The device: an arcade claw machine** with a glass case full of prizes. The tag on the front of the machine reads the code: `let x = any int ensures { 0 <= result < 100 } in ...`.
- On "without saying which one", the claw drops, grabs one prize, and lifts it toward the chute.
- **The effect:** the prize in the claw is `pixelate`d into large blocks, so its number can't be read; only the contract tag swinging from it is legible: `0 <= result < 100`.
- On "name the result with a pattern", the tag changes to `any (int,int) returns { (a,b) -> a <= b }`.
- On "can't write memory or raise", two struck-out keywords on the cabinet side: `writes`, `raises`.
- On "prove that such a value exists", the camera tilts to the glass case: it must be non-empty. The obligation sets beneath: `exists result: int. 0 <= result < 100`, with a green ✓ chip. A small counter beside it, from the check: *100 values qualify*.

### S7-2 · Trusted unopened
> **VO:** Compare val x of a type, with a contract, in x. It looks the same, but it generates no obligation at all. The existence of x is simply taken for granted. Usually that's harmless. But give it a contract no value can meet, say result less than zero and greater than zero, and the any version leaves a goal no prover can close, while the val version quietly assumes something false. From a false assumption, anything follows.

*Animation, slide S7-2 · A tin can*
- **The device: a tin can on a shelf, its label printed with the contract**: `val x: int ensures { … } in x`. Beside it, a can opener, unused.
- On "taken for granted", a stamp lands on the label: *assumed*. No goal chip appears.
- On "a contract no value can meet", the label reprints: `result < 0 /\ result > 0` (*illustration*).
- Split board:
  - left, the claw machine from S7-1 in miniature with this contract: its glass case is empty, and its existence goal shows a red ✗ chip (*no witness*);
  - right, the can, still unopened, its stamp still reading *assumed*.
- **The effect:** on "anything follows", the right half of the board breaks into `noise`, out of which unrelated formulas flicker green for an instant, `1 = 2`, `false`, each with a ✓ chip (*illustration*), before the static settles. The left half stays clean.

### S7-3 · Rolled up
> **VO:** So a program in Why M L says more than what it computes. Its contract lists what it needs, promises and touches. Checkpoints prove facts or assume them. Ghost code helps the proof and disappears. References need no bang. Arguments run from the right, except the lazy and and or. For-each loops are a while loop in disguise, and labels let break leave more than one. Function literals need an equality, and any must show its value exists.

*Animation, slide S7-3 · The tool roll closes*
- The tool roll (recurring 1) lies open as in S0-1. As each topic is named, its tool slides back into its pocket and the pocket's caption brightens once:
  label, piton, wire, phrasebook, rake, origami, spark plug, claw.
- On the last phrase the roll rolls up right to left and its tie knots itself.
- The title, *State, Ghosts and Loops*, sets above, with the one-line answer beneath: *Know what each construct promises the prover.*

---

**Storyboard notes (2026-12-15)**

- **Files.** In `part6/video/src`: `script.mjs` (TITLE, SLUG `why3-guide-part6`, 8 chapters) with the narration in `script/p1.mjs` (chapters 0–3) and `script/p2.mjs` (chapters 4–7); `model.ts` (every computed number on screen, asserted at load: tick − tick = 2 − 1 = 1, f gets (2, 1), swap (2, 1) versus one-by-one (2, 2), literal order u3 t2 u2 t1 u1, first duplicate key wins (10), running totals 3 4 8 9 14, the break-A trace, 100 witnesses, no witness for `result < 0 /\ result > 0`; all agree with `check/part6-order.py` and `check/part6-loops.py`, both re-run and passing); `scenes/_shared.tsx` (helpers and the tool roll), `scenes/a.tsx` (S0001–S0105), `b.tsx` (S0201–S0304), `c.tsx` (S0401–S0504), `d.tsx` (S0601–S0703), `scenes/index.ts`, `scenes/thumb.tsx` (the open tool roll under the title). `tools/meta.mjs` has the spoken-to-written caption forms. Storyboard page: `part6/storyboard/index.html`, 179 stills in `part6/storyboard/stills/`.
- **Size.** 27 scenes (S0001 … S0703, one per beat), 179 stills (one per cue plus each scene's end). Narration estimate 15:16 including the three 4 s pauses; with scene gaps and chapter bumpers the timeline is **15:46** (estimated from the text at 13.5 characters a second, no audio). The outline's 14:20 did not count the tool's punctuation pauses or the bumpers; voiced videos usually come in 10–25 % under the estimate.
- **Narration changes** (everything else is the outline's VO, with cue marks added):
  - S0-1 adds "checkpoints that state facts mid-way", so each of the eight pockets is named as its tool lifts.
  - S1-1 joins assignment and sequences into one sentence; S1-2 drops "either"; S1-3 says "So they matter most" for "So the effect clauses matter most"; S5-1 and S5-2 fold the loop's spoken form into the first sentence; S7-1 adds a comma ("any pair a, b, with a at most b").
  - Spoken forms: "e one", "e two", "u three", "t two" and so on for e1, e2, u3, t2; all are mapped back in `tools/meta.mjs` for captions.
- **Deviations from the animation blocks:**
  - S0-1: the tied roll starts at the left edge, not the centre, so it can unroll in place; a one-line caption "in logic: nothing changes, nothing happens" shows until "Programs are different".
  - S1-2: the variant gloss reads *treatment ends when*, not *course ends when*, to keep the word "course" off screen; the variant row prints on three lines (`variant { n }`, `variant { a, b }`, `variant { t with lt }`) so the label stays legible; the named-clause tag sits under the printer with an arrow to the first line.
  - S1-3: the "checked" chip reads *declared ⊆ inferred*.
  - S1-5: the plate's card is `let y = begin ensures { result >= 0 } if x >= 0 then x else - x end in` (*illustration*), and the line after it is `assert { y = x \/ y = - x }` instead of `assert { result = x }`: it is true of the hidden code but can't be derived from the menu, which is the point the amber ? makes.
  - S2-1: ghost parts of the code card are coloured by hand (the series `Code` card has no ghost colouring).
  - S2-2/S2-3: lines are numbered 1–3; the declarations sit above the card in small type.
  - S2-4: the one-by-one replay sits under the code card (left), not under the trapezes; the collection card moves toward a dashed "slot: a field to assign" and stops short, with a red ✗ *a call, not a field*.
  - S3-1: arrows draw in narration order (read, assign, `&`, `let ref`), not table order.
  - S3-2: cues follow the VO (the `(ref x: int)` tag before the box is passed); the photocopy alternative is a struck sentence with *not a copy*, not a second animated box.
  - S3-4: the opened box shows `5` (*illustration*).
  - S4-3: the `||` row uses `i >= length a || a[i] <> 0` (*illustration*).
  - S5-1: one added line on screen, "v: int, can't be changed · e3: unit · n1 > n2: the body never runs" (all spoken in the VO); on "downto" the volumes reverse and the `n2+1` bookend leaves.
  - S5-3: the cup and drops come with a small for-each card (*illustration*) whose invariant glows on "invariant" and whose header becomes `with S as x` on "as"; drops `3 1 4 1 5` (*illustration*).
  - S5-4: cues follow the VO (continue before plain break); the trace is labelled "visits before break A, 3 × 3 nest, breaking at (1,1)".
  - S6-3: one cue per spoken name (`p1`–`p5`), so each plug fires on its word; on "translates" the plugs re-fire with their `let` lines.
  - S7-2: before the split the left half shows the two forms as code with "obligation" / "no obligation at all"; after it, the empty claw machine with a red ✗ on `exists result: int. result < 0 /\ result > 0`.
  - S7-3: tools start lifted out above their pockets and slide in on their phrase; the roll closes 2 s after the last phrase, inside the final hold.
- **Effects** (each once, with the outline's meaning): `blur` S1-5, `noise` S7-2, `pixelate` S7-1, `scale` S5-2, `rainFall` S5-3, `tvSignalOff` S5-4. No swaps. Two adjustments: `tvSignalOff` only blends into colour bars, so the collapse to a line and a dot is CSS scaling of the effect wrapper; `rainFall` can't carry numbers, so it is a sparse soft-solid shower under the cloud that stops at `S.Done`, and the numbered drops are drawn in SVG.
- **`series.tsx`:** no bug hit in this part. Two gaps noted, not worked around because Part 6 doesn't need them: `Code` colours only the `[@` of an attribute, and it has no ghost colouring (S2-1 colours its ghost spans by hand).
- **Kit bug fixed locally:** `tools/meta.mjs` had literal backspace characters in `/\bWhy M L\b/`, so the caption regex never matched. Fixed in this part's copy.

---

**Video (2026-12-16).** `out/why3-guide-part6.mp4`, 14:17, 1920×1080 at 30 fps, 8 chapters, 27 scenes. It was voiced by Clyde on eleven_v4 (about 11,275 characters). The storyboard was rebuilt at the voiced timing (179 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the render: on S1-5 the dome waits above the frame instead of over the title, the loop-exit trace on S5-4 arrives in time to be read, and labels on S1-4, S3-2 and S3-4 are clear of the art. It plays from `deck/`.

## Appendix A. Coverage

Every point on the source pages, where the video communicates it. "Both" means spoken and on screen.

| # | Point (page) | Slide(s) | How |
|---|---|---|---|
| 1 | Program expressions listed in decreasing precedence; tight/prefix/infix/bracket rules as for terms (74) | S1-1 | screen (margin note) |
| 2 | Group-1 infix operators chain (74) | S1-1 | both |
| 3 | `&&` and `||` are lazy in programs (74) | S1-1, S4-3 | both |
| 4 | Constants, `()`, qualid, `begin … end`, scoped expressions (74) | S1-1 | screen |
| 5 | Record, record update, field access (74–75) | S1-1 | both |
| 6 | Collection access `a[i]`, update `a[i <- v]`, slices `a[i..j]`, `a[i..]`, `a[..j]`, optional primes (75) | S1-1 | both (primes on screen) |
| 7 | Function literal with keys and default; function literal over nat (75) | S6-1 | both |
| 8 | Application; prefix ops; infix groups 4–1; `not` (75) | S1-1 | screen (atlas left page) |
| 9 | Type cast `expr : type`; attributes; tuples (75) | — | *dropped*: shared with logic, nothing program-specific to say |
| 10 | `ghost expr` (75, 76) | S2-1 | both |
| 11 | Assignment `expr <- expr` (75, 76) | S1-1, S2-4 | both |
| 12 | Added specification `expr spec+` (75) | S1-5 | both (grammar only; Appendix C note 1) |
| 13 | if, match, let, local `let` function, `let rec … with`, `fun` (75) | S1-1 | screen (left page) |
| 14 | Abstract block `begin spec+ expr end` (75) | S1-5 | both (meaning from standard Why3, Appendix C note 1) |
| 15 | Sequence `;` (75) | S1-1 | both |
| 16 | `any result spec*` (75, 79) | S7-1 | both |
| 17 | while loop with invariants and a variant (75) | S1-1 | screen |
| 18 | for loop `to`/`downto` with invariants, no variant (75, 77) | S5-1 | both |
| 19 | for-each with `with uident (as lident)?`, invariants, variant (75, 78) | S5-2, S5-3 | both |
| 20 | `break lident?`, `continue lident?` (75, 78) | S5-4 | both |
| 21 | `assert`, `assume`, `check` (75) | S1-4 | both (meanings from standard Why3, Appendix C note 1) |
| 22 | `raise` in two forms; `try … with` handlers; handler syntax (75) | S1-1 | screen (*exceptions* region) |
| 23 | `label uident in expr` (75) | S1-1, S5-4 | both |
| 24 | fun_defn: specs before and after `=` (75) | S1-2 | both |
| 25 | fun_head: `ghost`, kind `function`/`predicate`/`lemma` (75) | — | *dropped*: ghost/lemma functions are taught where they are used (lemma functions belong to the VC material); a list of kinds adds nothing here |
| 26 | Results: unnamed, tuple, named, ghost results (75) | S1-2, S2-1 | both (`result`, ghost results) |
| 27 | `requires ident?`, `ensures ident?` (named clauses) (75) | S1-2 | both |
| 28 | `returns { | pattern -> term }` (75) | S1-2, S7-1 | both |
| 29 | `raises` with postconditions; `raises { E1, E2 }` (75) | S1-2 | both |
| 30 | `reads { … }` external reads (75) | S1-3 | both (meaning added) |
| 31 | `writes { path, … }`, paths `v.field1.field2` (75) | S1-3 | both |
| 32 | `alias { path with path }`, "arg1 with result" (75) | S1-3 | both (meaning added) |
| 33 | variant; `diverges` (75) | S1-2 | both |
| 34 | Empty effects `reads {}`, `writes {}`, `alias {}` (75) | S1-3 | both |
| 35 | `invariant ident? { term }` for loops and types (75) | S5-1, S5-3 | screen (invariants used) |
| 36 | `variant ident? { term (with lqualid)?, … }`: several terms, custom order (76) | S1-2 | both |
| 37 | Ghost code removed from final code; can't affect results or observable memory (76) | S2-1, S2-2, S2-3 | both |
| 38 | Ghost patterns, `as ghost`, ghost parameters only in programs, not in logic (74) | S2-1 | both |
| 39 | Assignment updates a mutable field or a collection element in place (76) | S2-4 | both |
| 40 | Multiple assignment `x.f, y.g <- a, b` is simultaneous (76) | S2-4 | both |
| 41 | `a[i] <- v` is a call of `([]<-)`, not allowed in multiple assignment (76) | S2-4 | both |
| 42 | Auto-dereference: no bang needed, in logic and programs (76) | S3-1 | both |
| 43 | Table 1: `let &x`, `f x`, `x <- …`, `let ref x` (76) | S3-1 | both |
| 44 | `&` adds the constraint `(x: ref ...)` (76) | S3-1 | both |
| 45 | Top-level `let/val ref`, `let/val &` allowed (76) | S3-1 | screen (footnote) |
| 46 | Works in logic, but such variables can't be introduced in logical terms (76) | S3-1 | both / screen |
| 47 | The `while x < 100` example (76) | S3-1 | both |
| 48 | Pattern `(x,&y)` desugaring (76) | S3-2 | screen |
| 49 | `incr (&x: ref int)` and caller `f`, desugared (76–77) | S3-2 | both |
| 50 | `(ref x: int)` ≡ `(&x: ref int)`; type annotation not required (77) | S3-2 | both |
| 51 | Such parameters suppress auto-dereference of the argument in logic (77) | S3-2 | both |
| 52 | Pure logical symbols can't have such parameters (77) | S3-2 | both |
| 53 | `0 < x :< 17`: dereferenced despite `(:<)` expecting a ref (77) | S3-4 | both |
| 54 | Caller side `g &x` ⇒ `g x` (77) | S3-3 | both |
| 55 | `&` only on a variable; works in logic (77) | S3-3 | both |
| 56 | Ref-binders and `&`-binders need no `ref.Ref` import (77) | S3-3 | both |
| 57 | Examples without refs in data structures can be rewritten with ref-binders (77) | — | *dropped*: a consequence of row 56, no new rule |
| 58 | Type `ref`, function `ref`, field `contents` need `ref.Ref` or `why3.Ref.Ref`; `(:=)`, `(!)` need `ref.Ref` (77) | S3-3 | both |
| 59 | `(:=)` fully subsumed by `<-` (77) | S3-3 | both |
| 60 | Arguments evaluated right to left, infix included (77) | S4-1, S4-2 | both |
| 61 | Except `&&` and `||`: left to right, lazily (77) | S4-3 | both |
| 62 | For loop: v bound, int, immutable, in i and e3; e3 unit (77) | S5-1 | both |
| 63 | e1, e2 evaluated first to n1, n2; n1 > n2: no iteration (77) | S5-1 | both |
| 64 | VCs: initialization, preservation, exit `i[v <- n2+1]` (78) | S5-1 | both (Toolkit card; body added, Appendix C note 2) |
| 65 | n1 > n2+1: no VC; n1 = n2+1: exit formula must be proved (78) | S5-1 | both |
| 66 | `downto` iterates backwards (78) | S5-1 | both |
| 67 | v may be an integer range type (78) | S5-1 | both |
| 68 | For-each syntax and desugaring (78) | S5-2 | both |
| 69 | S must declare `create`, `next`, exception `Done` (78) | S5-2 | both |
| 70 | Iterator named `it`, usable in annotations; `with S as x` (78) | S5-3 | both |
| 71 | break/continue in while, for, for-each, with expected meaning (78) | S5-4 | both |
| 72 | Optional label to leave nested loops; the `label A` example (78) | S5-4 | both |
| 73 | Function literals in programs need `=` of type `t -> t -> bool` in scope (78–79) | S6-1 | both |
| 74 | Not a problem in terms: polymorphic equality (79) | S6-1 | both |
| 75 | Translation of `[|t1 => u1; t2 => u2; _ => u3|]` (79) | S6-2, S6-3 | both |
| 76 | `any <type> <contract>`: non-deterministic value meeting the contract (79) | S7-1 | both |
| 77 | Example `any int ensures { 0 <= result < 100 }` (79) | S7-1 | both |
| 78 | Result may be named or given a pattern; `any (int,int) returns { (a,b) -> a <= b }` (79) | S7-1 | both |
| 79 | No side effects: no `writes`, no `raises` in its contract (79) | S7-1 | both |
| 80 | VC `exists result:<type>. <post-condition>` (79) | S7-1 | both |
| 81 | `val x:<type> <contract> in x` generates no obligation; existence taken for granted (79) | S7-2 | both |

**81 rows; 3 dropped** (rows 9, 25, 57): casts, attributes and tuples have nothing program-specific to say; the list of function kinds belongs where ghost and lemma functions are used; and the rewriting remark is a restatement of the import rule. Pattern syntax and non-exhaustive matches (p. 74, upper half) belong to the logic-term material and are not counted here.

---

## Appendix B. Checks

All in `products/why3-guide/check/`, run with `python3 -I`; all pass.

- **`part6-order.py`** — 14 checks passed.
  - Right-to-left evaluation with a side-effecting `tick` starting at 0: `tick () - tick ()` = 2 − 1 = **1** (left to right would give −1) (S4-1, S4-2).
  - `f (tick ()) (tick ())` receives **(2, 1)**; three arguments receive (3, 2, 1) (S4-2).
  - Lazy `&&` and `||` evaluate the right side only when the left doesn't decide (S4-3).
  - Multiple assignment `x.f, y.f <- y.f, x.f` swaps (1, 2) → (2, 1); sequential assignment gives **(2, 2)** (S2-4).
  - The function-literal translation evaluates **u3, t2, u2, t1, u1** in that order (S6-2, S6-3); lookups return the right value and the default; with a duplicate key, **the first pair wins** (S6-3).
- **`part6-loops.py`** — 11,802 checks passed.
  - The for-each desugaring, with a `ListIter` namespace (`create`, `next`, `Done`; `it` records what it has produced), over 2,000 random lists: the invariant `total = sum it.seen` holds every round, the result equals a direct loop, each element is visited exactly once in order, and an empty collection gives no iterations (S5-2, S5-3).
  - Labelled `break A` leaves both loops after **(0,0), (0,1), (0,2), (1,0)**; plain `break` leaves only the inner loop; `continue` skips one round (S5-4).
  - For-loop obligations: n1 > n2+1 gives none, n1 = n2+1 gives only the exit formula, the normal case gives initialization and preservation; iteration counts match (S5-1).
  - `any`: values in [0, 100) exist, exactly **100** of them; a pair with a ≤ b exists; the contract `result < 0 /\ result > 0` has **no witness**, so `any` leaves an unprovable goal, while `val` assuming it lets `1 = 2` follow vacuously (S7-1, S7-2).
- **Ghost pause (S2-2).** Not computed: the answer follows directly from the stated rule that ghost code can't affect the program's results or observable memory. Lines 1 and 3 only write ghost state; line 2 writes ghost data into real state.

---

## Appendix C. Source notes and corrections

1. **Meanings the source does not give.** The grammar (p. 75) lists `reads`, `writes`, `alias`, `assume`, `check`, the abstract block and the added specification without any prose. The video adds their standard Why3 meaning, one line each:
   - `writes`: the memory a function may change, by path. Supported by p. 81 (`writes { x.a }` lists mutable fields) and p. 140 (`writes { a }` on a function that assigns `a[0]`).
   - `reads`: the external (global) variables read. The grammar's own comment says "external reads".
   - `alias`: the result may share memory with an argument. The grammar's comment says "arg1 with result".
   - That Why3 infers effects for functions with bodies and checks declared ones, and relies on the clauses for `val` declarations: standard behaviour, said in one line (S1-3).
   - `assert`: proved, then assumed. `check`: proved, not kept. `assume`: assumed, not proved (S1-4).
   - Abstract block: the outside sees only its contract (S1-5); p. 197 confirms the block syntax changed to take `ensures`.
   - Added specification `expr spec+`: shown only as "a contract on a single expression", with no claim about its proof behaviour.
2. **For-loop preservation** (p. 78) is written `forall n. n1 <= n <= n2 /\ i[v <- n] -> i[v <- n+1]`, without the body. The real obligation runs one iteration of `e3` between the two. The video says "after one run of the body" (S5-1).
3. **For-each termination.** The desugaring is a `while true` loop ended only by `S.Done`. The source doesn't say how it is shown to stop; the video adds one line (a variant is the only way), marked as following from the desugaring (S5-3).
4. **Duplicate keys in a function literal.** The source doesn't say what happens. From its translation, the generated `if` chain tests `d'i0` (the first key) before `d'i1`, so the first pair wins. Checked, and marked *derived from the translation* (S6-3).
5. **Two kinds of for loop in the grammar.** The plain for loop accepts invariants but no variant; the while and for-each loops accept a variant. The video uses this silently (the for loop always stops; the for-each needs a variant).
6. **The `it.seen` field** in S5-3 is the check's illustrative iterator, not part of any standard library iterator; it is labelled *illustration*.

---

## Appendix D. Devices rejected because earlier outlines used them

Grepped: Parts 1–5 of this series; `plus-one-proved`, `every-time-round`, `every-call-comes-back`, `pure-and-total`, `the-ghost-heap`, `what-actually-runs`, `frozen-for-the-proof` (Creusot); `proving-programs`; `verified-rust/part1–9`; `one-way-in`; `ten-percent-right`; `pause-and-build/part1`; `pause-and-trace`; `a-frame-for-every-call`.

- **A ladder, fence posts, a calendar** for loop iterations (loop outlines in the Creusot and verified-rust sets): S5-1 uses a bookshelf with a bookend.
- **Hops on a number line** (Parts 2 and 4): S5-1's bookshelf again.
- **Dominoes** (verified-rust 2–4) for evaluation order: S4-2 uses a croupier's rake.
- **Invisible ink / UV light, pencil marks, scaffolding, a camera viewfinder, stagehands** for ghost code and erasure (the ghost and erasure videos): S2-1 uses bonsai wire.
- **A letter board / felt board** (pointers videos) and **a jar, a parcel, a socket and plug, a padlock** for references: S3-2 uses a safe-deposit box.
- **An IOU** (verified-rust 4 and 6) for an assumed value: S7-2 uses a tin can trusted unopened.
- **A raffle drum** for a non-deterministic value: S7-1 uses a claw machine.
- **Calipers, a tuning fork** (*Pure and Total*): not used.
- **A turntable** (*Every Time Round*, verified-rust 4) and **a racetrack with an exit ramp** (*One Way In*) for loops and breaking out: S5-4 uses nested roundabouts.
- **A zipper and an abacus** (*Pause and Build*, verified-rust) for simultaneous assignment: S2-4 uses trapeze artists.
- **A curtain, a lid, frosted glass** for hidden code: S1-5 uses a chef's cloche.
- **Map pins, bookmarks, ribbons** for labels: S5-4 uses a signposted exit.
- **A valve** (*Pause and Build*, verified-rust 1) and **a bridge** (*Proving Programs*, verified-rust 3): not used.
- **A punch card** (*Ten Percent Right*, verified-rust, *What Actually Runs*): S5-2 uses an origami fold.
- **Lamps clearing one by one** (several): S6-3 uses spark plugs firing.
- **Claim tickets** (*A Frame for Every Call*): S3-2 hands over the box itself.
- **Subtitles, shorthand notes** (many outlines, Part 2) for desugaring: S3-1 uses a phrasebook.
- **An x-ray, an exploded view** (*Proving Programs*) for unfolding sugar: S5-2's origami.
- **The dispatch desk, two ledgers, a daybook** (Part 1), **the wall with a letterbox slot, the copier, blank chips, the blurred context column** (Part 4), **the corridor of doors, the type case, the forked path** (Part 5): not reused. S1-5's cloche uses a different effect (`blur`, not a progressive blur) for a different meaning (hidden body, not a fading fact).
- **Rain** appears in *Every Time Round* as the weather where an invariant says nothing; here `rainFall` carries a different meaning (elements falling out of an iterator), so it is kept.
