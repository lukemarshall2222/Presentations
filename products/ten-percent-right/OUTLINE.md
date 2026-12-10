# Ten Percent Right
### Writing correct programs: binary search developed from a loop invariant, checked line by line, tested, and the principles of program verification behind it
*An explainer for Jon Bentley, "Programming Pearls: Writing Correct Programs", Communications of the ACM 26(12), December 1983, pp. 1040–1045, with David Gries's short essay "Which Typewriter Do You Choose?" (from* The Science of Programming*, 1981) reprinted at its end. The source is `material/PL-handouts/Bentley-WritingCorrectPrograms.pdf`, 6 pages. Code, the annotated program and the BASIC listing were read from the page images, because the PDF's text layer drops digits and ligatures.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video. Arrays, sorted order and integer division are explained where they're first needed.
- **It never points at its source.** The screen and the voiceover never say "the paper", "the article", "the column", "the handout", "Figure 1" or "Problem 4". Crediting Bentley, Knuth, Gries, Dijkstra, Mills and Good as history is fine. Production notes in *[brackets]* name the source's parts, for the builder only.
- **Forward and backward references are dropped.** The source refers back to "the three previous columns" (problem definition, algorithm design, data structures), to a September 1983 column on search speed, and ahead to "the next column". The video keeps the point (coding is a small part of programming) and drops the pointers.
- **It is honest about dates.** This is 1983. The pseudocode and the BASIC are period pieces. Where the world has moved on, the video says so in a phrase: verification tools, `assert`, and the 32-bit overflow later found in many binary searches (S8.2, flagged as an addition).
- **Corrections are made silently on screen and listed in Appendix A.** There are no outright errors in Bentley's code. The typewriter essay's history is contested, and the video keeps it as Gries's metaphor, not as fact.
- **Every value on screen is computed.** `check/check.py` runs the program exactly as written: Bentley's own test plan, an exhaustive test with the invariant asserted on every iteration, the traces, the two buggy variants, the overflow and the coffee can. 36 checks, all passing (Appendix A.6).
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S2.6, S3.4 and S8.1), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows what the narration is on: which cell is probed, which half is discarded, which line keeps the invariant, what must shrink. None is decoration.
  - **Every value, trace, count and bean on screen is computed** by `check/check.py` (Appendix A.6). Invented pictures (the lecture hall, the newspaper clipping, the road, the card tray, the example assertions in S5-1) are tagged *illustration*; the ten primes are tagged *for example*.
  - Restraint (`REMOTION_GUIDE.md` §11): at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question and the ring show, and nothing moves.
  - **Recurring elements:**
    - **the corral**: `L` and `U` as two fence posts with a rope between them, enclosing the cells where `T` must be if it is anywhere (introduced S2-1; S2-2 to S2-6, called back in S8-3). It shrinks as the range does and drops when the posts cross;
    - **the trace table** of `L U M X[M]` rows (S2-5, S2-6);
    - **the fanfold printout** of the annotated program (S3-1 to S3-4; line 12 called back in S8-2).
  - **Heavy effects, each used once and for one meaning** (this video's allotment, checked against the ledger in `REMOTION_GUIDE.md` §11):
    - `pixelDissolve`, the 1960s promise of programs that check programs breaking up (S0-2);
    - `scale`, the camera doubling its magnification with every probe (S1-2);
    - `grayscale`, the half that *can't be here* (S2-3);
    - `paper`, hand-checking on a 1983 printout (S3-1);
    - `saturation`, colour rising with confidence as the test plan passes (S4-2);
    - `lightning`, the one fault beat: the sign bit flipping on overflow (S8-2).
  - First choices that collided with earlier videos and were replaced: calipers or a vise for `L` and `U` (now the corral), bookends, a tally, card flips, a ladder and dominoes for induction (now a torch handed on), a baton, a tripwire (now a smoke detector), cracks in the easy parts (now potholes), an odometer for the overflow (now a 32-bit register), a typewriter (now keycaps), tracing paper, stepping stones, frosted glass and a stack of paper.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~18.5 min (9 sections, 25 beats). The cuts in Appendix D bring it to about 15. |
| **Assumed audience** | Someone who has written loops and arrays in some language. No logic, no proofs and no verification is assumed. Assertions, invariants, preconditions and postconditions are each introduced as they come. |
| **Thesis** | Binary search is a few lines long, yet most professional programmers get it wrong. The cure is not a machine that says "good" or "bad" but a way of thinking. **State what must stay true** (the loop invariant: *if T is anywhere in the array, it is in the range L..U*). **Let every line be chosen to keep it true.** Then **check the loop in three parts** (it starts true, each pass keeps it true, and at exit it gives the answer), **prove termination separately** (the range shrinks every pass), and **test anyway**. The same habits (assertions, pre- and postconditions, invariants) explain code as it is written, debug it and maintain it. |
| **One-line answer** | Write down what must stay true, and let it choose each line. |

**Terminology (say each once, when it first appears):**
- **Program verification; correctness.**
- **Binary search; sorted (nondecreasing) array; probe.**
- **Assertion.**
- **Loop invariant.**
- **`MustBe(range)` and `CantBe(range)`** (Bentley's shorthand).
- **`div`, integer division.**
- **Initialization, preservation, termination.**
- **Partial correctness vs halting**, said as "if it stops, it's right" vs "it does stop".
- **Precondition, postcondition; contract.**
- **Sequential, selection and iteration control structures.**
- **Test case; test plan.**
- **`assert` statement.**
- **Formal verification system; Gypsy.**

### Notation on screen
- **Pseudocode** in mono, as Bentley wrote it: `:=` for assignment, `loop … endloop`, `break`, `case`, `div`. Assertions sit in braces in a second colour: `{ MustBe(L,U) }`.
- **The array** as a row of cells indexed 1..N, with `L`, `M` and `U` as markers beneath and the live range bracketed.
- **Logic**, kept to words where possible: *if T is anywhere in X[1..N], it is in X[L..U]*. Symbols only for the two shorthands and `L ≤ M ≤ U`.
- **BASIC** in mono with line numbers, exactly as printed.
- **Never more than ~4 lines of text** on screen besides a code panel or a diagram.

### Running examples (all values computed by `check/check.py`)
- **The specification.** Sorted array `X[1..N]` with `N ≥ 0` and `X[1] ≤ X[2] ≤ … ≤ X[N]`; target `T`. The answer goes in `P`: `P = 0` if `T` is not in `X[1..N]`; otherwise `1 ≤ P ≤ N` and `T = X[P]`. The element type doesn't matter: integers, reals or strings.
- **The program (ten lines and one invariant):**
  ```
  L:=1; U:=N
  loop
      { MustBe(L,U) }
      if L>U then
          P:=0; break
      M := (L+U) div 2
      case
          X[M] < T:  L:=M+1
          X[M] = T:  P:=M; break
          X[M] > T:  U:=M-1
  endloop
  ```
- **The annotated program** (28 numbered lines; the source's Figure 1), reproduced exactly in S3.1.
- **The illustration array** (tagged *for example*; not in the source): the first ten primes, `X = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]`, `N = 10`.
  - `T = 17`: `(L,U,M)` goes `(1,10,5)`, `(6,10,8)`, `(6,7,6)`, `(7,7,7)`. It probes 11, 19, 13, 17 and returns `P = 7`.
  - `T = 8` (pause beat 1): `(1,10,5)`, `(1,4,2)`, `(3,4,3)`, `(4,4,4)`, then `L = 5 > U = 4`. It probes 11, 3, 5, 7 and returns `P = 0`.
- **Sizes.**
  - At most 4 probes for `N = 10`, and 10 for `N = 1000` (⌊log₂ N⌋ + 1).
  - A sequential search of 1000 items averages 500.5 probes when the item is there.
- **The bugs.**
  - Change `L:=M+1` to `L:=M`, then search for 2 in `[1, 2]`: `L = 1, U = 2, M = 1`, and `X[1] = 1 < 2` sets `L` to 1 again, forever. It still finds 1.
  - Symmetrically, `U:=M` loops when searching for 0 in `[1]`.
- **The test plan.**
  - For each `N` from 0 to 10, an array `X[0..N+1]` with `X[I] = I`.
  - `N` successful searches for 1..N; `N+1` unsuccessful ones for 0.5, 1.5, …, N+0.5; and searches for 0 and N+1, which lie in the array but outside the search bounds.
  - That's `2N + 3` searches per size and **143** in all. The program passes; the `L:=M` version fails.
- **The BASIC subroutine** (the source's Figure 2), exactly as printed, in S4.1.
- **The coffee can** (Gries's problem).
  - Pick two beans. If they're the same colour, throw both out and put in a black one. If they're different, put the white one back and throw out the black.
  - Each step removes one bean, and the number of white beans changes by 0 or 2, so its **parity never changes**.
  - The last bean is white exactly when the number of white beans at the start was odd. 3 white and 5 black always ends white; 4 white and 5 black always ends black (simulated thousands of times).

### Pause beats (4 s countdown ring each)
1. **S2.6, A miss.** Same ten primes, now search for `T = 8`. Which values does it probe, and what is `P`? *(11, 3, 5, 7, then the range is empty: `P = 0`.)*
2. **S3.4, One character off.** Replace `L:=M+1` with `L:=M`, then search for 2 in the array `[1, 2]`. What happens? *(It never stops. `M = 1`, `X[1] < 2`, so `L` becomes 1 again, and the range never shrinks.)*
3. **S8.1, The coffee can.** Start with 3 white beans and 5 black. What colour is the last bean? *(White. Each step removes either no white beans or two, so the number of whites stays odd, and an odd number can't reach zero.)*

---

## S0. Cold open (~1.3 min) *[opening; "The Challenge of Binary Search", last two paragraphs]*

**S0.1: One hour, ninety percent**
- Bentley set professional programmers at Bell Labs and IBM a small task: write binary search. They had an hour, in any language, and pseudocode was fine.
- Almost all of them said they had finished. Then they spent thirty minutes testing their code. In class after class, with over a hundred programmers, about **90 percent** found a bug, and Bentley wasn't always convinced by the code of the other ten.
- *On screen:* the task card ("sorted array, find T, one hour"), then a tally of 100 marks, 90 of them turning red.

*Animation, slide S0-1 · One hour, ninety percent*
- A lecture hall seen from above, tagged *illustration*: 100 seats in ten rows, each a small desk with a sheet of paper. The task card ("sorted array, find T, one hour") is pinned to the lectern.
- On "said they had finished", every sheet gets a small check mark at once. On "about 90 percent found a bug", the seats turn red row by row, back to front, until 90 are red; a counter in the corner reads `90 / 100`.
- On "wasn't always convinced", the 10 seats left unchanged each gain a faint grey "?" over their check mark. End state: the hall, 90 red, 10 doubtful.

**S0.2: Sixteen years**
- They aren't alone. Knuth's history: the first binary search was published in **1946**; the first one without bugs, in **1962**.
- In the late 1960s, people talked of programs that would verify other programs. By the mid-1980s there was still little more than talk. What the research did deliver was **a fundamental understanding of programming**, and that understanding helps you write correct code by hand.
- Put it in proportion: writing the code is a small part of the job. Most of it is defining the problem, designing the algorithm and choosing the data structures. Do those well and correct code is usually easy. This video is about the rare piece of code that is genuinely subtle.
- *On screen:* a timeline with 1946 and 1962, the gap labelled "16 years"; then "1960s: programs that verify programs?" with a 1980s marker saying "still mostly talk".

*Animation, slide S0-2 · Sixteen years*
- A timeline draws left to right. On "1946", a flag with the year; on "1962", a second flag; the span between them fills with a count-up, `0 → 16 years`, in step with the narration's pause.
- On "programs that would verify other programs", a 1960s newspaper clipping, tagged *illustration*, slides in above the timeline with the headline **PROGRAMS THAT CHECK PROGRAMS?** On "little more than talk", the clipping breaks up under `pixelDissolve` (the video's only use, for a promise that never arrived), leaving the caption *1980s: still mostly talk* and, beneath it, the one thing that stayed: **a fundamental understanding of programming**.
- On "writing the code is a small part", a static strip appears under the timeline: *define the problem · design the algorithm · choose the data structures · code*, the last cell visibly the smallest. Nothing moves after it lands.

## S1. The problem (~1.6 min) *["The Challenge of Binary Search"]*

**S1.1: Say exactly what is wanted**
- The specification, precisely:
  - a sorted array `X[1..N]`, with `N ≥ 0` and `X[1] ≤ X[2] ≤ … ≤ X[N]`;
  - a target `T`.
- The answer goes in an integer `P`. **`P = 0`** means `T` is not in `X[1..N]`. Otherwise **`1 ≤ P ≤ N` and `T = X[P]`**.
- The elements can be integers, reals or strings; the code shouldn't care. `N` may be 0: the empty array is allowed.
- *On screen:* the array of cells with indices 1..N, `≤` signs between neighbours, and the two outcomes for `P`.

*Animation, slide S1-1 · Say exactly what is wanted*
- The array `X[1..N]` arrives as a row of ten cells, tagged *for example*, each with a bar rising from it to its value's height, so the sorted order reads as a **skyline that never steps down**. On "X one is at most X two", the `≤` signs appear between neighbours left to right, one per bar.
- On "the answer goes in P", two outcome cards drop beneath the row: `P = 0` *(T is not here)* and `1 ≤ P ≤ N, X[P] = T`.
- On "N may be 0", the skyline sinks back into the floor and the cells vanish, leaving the empty brackets `X[1..0]` and the caption *the empty array is allowed*; both outcome cards stay. End state: empty brackets and the two cards.

**S1.2: The idea**
- Keep track of a **range** in which `T` must be if it is anywhere in the array. At first the range is the whole array.
- Compare `T` with the **middle element** of the range and discard the half where it can't be. Stop when `T` is found, or when the range is empty.
- Each comparison halves the range, so it takes about **log₂ N** comparisons. For 1000 items that's at most **10 probes**; a sequential search averages about **500**.
- Most programmers think that with this description in hand, writing the code is easy. It isn't. *(Spoken invitation: "If you want to find out, stop the video now and write it." This is not one of the timed pause beats.)*
- *On screen:* the range bracket halving over a 1000-cell strip; the counter "probes: 10" beside "sequential: ~500".

*Animation, slide S1-2 · The idea*
- A strip of 1000 cells, too fine to see individually, with the whole strip bracketed. On "compare T with the middle element", a probe tick lands at the middle and one half greys out.
- From "each comparison halves the range", the camera follows the surviving half under `scale` (the video's only use): each probe doubles the magnification, so the live range always fills the frame while the discarded halves slide off the edges. A counter reads `probes: 1 … 10`; by the tenth probe single cells are visible and the last one is being probed.
- On "a sequential search averages about 500", a static caption appears beside the counter: `sequential: ~500`. End state: one cell, `probes: 10`, `sequential: ~500`.

## S2. Writing the program (~3.6 min) *["Writing The Program"]*

**S2.1: An invariant first**
- The key idea, written down: **if `T` is anywhere in `X[1..N]`, then it is in a certain range**. Bentley's shorthand is **`MustBe(range)`**: *if T is anywhere in the array, it must be in range*.
- The program sketch:
  ```
  initialize range to designate X[1..N]
  loop
      { invariant: MustBe(range) }
      if range is empty,
          return that T is nowhere in the array
      compute M, the middle of the range
      use M as a probe to shrink the range
          if T is found during the shrinking process, return its position
  endloop
  ```
- The braced line is the **loop invariant**: an **assertion**, a claim about the program's state, that is true at the beginning and end of every iteration. It makes the intuitive idea formal. From here on, every line we write must keep it true.
- *On screen:* the sketch, with the invariant in its own colour.

*Animation, slide S2-1 · An invariant first*
- The seven-line sketch types in at the left. The braced line `{ invariant: MustBe(range) }` is set in the assertion colour and stays lit.
- On "if T is anywhere in the array, then it is in a certain range", **the corral** is introduced beneath the sketch: two wooden fence posts stand at the ends of the ten-cell array and a rope fence runs between them, enclosing every cell. A tag hangs on the rope: *T, if anywhere, is inside*.
- On "every line we write must keep it true", the braced line and the rope's tag pulse once together; this is the pairing the rest of the video keeps. End state: sketch and corral.

**S2.2: Two numbers for a range**
- Represent the range by two indices, **`L`** for lower and **`U`** for upper: the range is `L..U`. (A start and a length would also work.)
- **Initialization:** what makes `MustBe(L,U)` true at the start? `L := 1`, `U := N`. `MustBe(1,N)` says *if T is in X, it is in X[1..N]*, which is exactly what we know.
- **Empty:** the range `L..U` is empty when `L > U`. Then `T` is nowhere, so `P := 0` and leave the loop: `if L>U then P:=0; break`.
- **Midpoint:** `M := (L+U) div 2`. `div` is integer division: `6 div 2` is 3, and so is `7 div 2`.
- *On screen:* the code growing line by line beside the array, with `L` and `U` markers placed at 1 and N.

*Animation, slide S2-2 · Two numbers for a range*
- The two fence posts are lettered `L` and `U`. On "L becomes one, U becomes N", the line `L:=1; U:=N` types into the code panel and the posts settle at cells 1 and 10.
- On "empty when L is greater than U", a ghost demonstration plays above the array: the posts slide toward each other, pass, and the rope between them goes slack and drops with nothing inside; the ghost fades and the posts return. The line `if L>U then P:=0; break` types in.
- On "integer division", `M := (L+U) div 2` types in; beside it `7 / 2 = 3.5`, and the `.5` snaps off and falls out of frame, leaving `3`; `6 div 2 = 3` sits beside it. End state: three lines of code, posts at 1 and 10.

**S2.3: Three cases**
- Compare `T` with `X[M]`:
  ```
  case
      X[M] < T:  Action a
      X[M] = T:  Action b
      X[M] > T:  Action c
  ```
- **Action b** is easy: `T` is at position `M`, so `P := M` and break.
- **Action a**, `X[M] < T`. Then `X[1] ≤ … ≤ X[M] < T`, so `T` can't be anywhere in `X[1..M]`. Combined with the invariant (if `T` is anywhere, it's in `X[L..U]`), **if `T` is anywhere, it's in `X[M+1..U]`**: `MustBe(M+1, U)`. To make `MustBe(L,U)` true again: **`L := M+1`**.
- **Action c** is the mirror image: **`U := M-1`**. The two symmetric cases are why the code gets checked carefully next.
- *On screen:* the array with `X[M]` highlighted; on `X[M] < T`, cells 1..M grey out as *can't be here*, and `L` jumps to `M+1`.

*Animation, slide S2-3 · Three cases*
- The `case` block types in with its three arms. `X[M]` is lit in the middle of the corral and `T` hangs above it on a tag.
- On "X of M is less than T", cells `1..M` drain to grey under `grayscale` (its only use: *can't be here*), from cell 1 up to `M`, each with a faint *can't be here* tick as it greys.
- On "L becomes M plus one", the `L` post is pulled up and replanted at `M+1`; the rope re-ties so the corral now holds only `M+1..U`. On "the mirror image", arm c's text `U:=M-1` lights without a second animation. End state: the corral holding the right half.

**S2.4: Ten lines and one invariant**
- The whole program (Running examples). It is short: **ten lines of code and one invariant**.
- Stating the invariant precisely and keeping an eye on it while writing each line turned the sketch into code. That gives some confidence, but not certainty. *(Spoken invitation: "convince yourself it's right before going on".)*
- *On screen:* the ten lines, assembled.

*Animation, slide S2-4 · Ten lines and one invariant*
- The English sketch (S2-1) sits on a top sheet laid over the code panel, like a carbon set. On "it is short", the top sheet peels away from the top corner and lifts off, revealing beneath it the ten lines of code in exactly the places where the English lines were: each phrase has left its code as its copy.
- As the sheet clears, a counter in the margin reads `10 lines · 1 invariant`, and the invariant line, the only line that kept its words, stays in its colour. End state: the ten-line program with the counter.

**S2.5: Run it once**
- *For example*, the first ten primes, `N = 10`, searching for `T = 17`:
  - `L=1, U=10`: `M = 5`, `X[5] = 11 < 17`, so `L = 6`;
  - `L=6, U=10`: `M = 8`, `X[8] = 19 > 17`, so `U = 7`;
  - `L=6, U=7`: `M = 6`, `X[6] = 13 < 17`, so `L = 7`;
  - `L=7, U=7`: `M = 7`, `X[7] = 17`. Found: `P = 7`.
- Four probes, the most it ever takes for ten items.
- *On screen:* the array of primes with `L`, `M` and `U` markers, and a small table of `L U M X[M]` rows filling in.

*Animation, slide S2-5 · Run it once*
- The ten primes, *for example*, in the corral (posts at 1 and 10). The cells show only their indices: values are hidden until probed.
- Each probe is a **core sample**: on "M is five", a thin drill descends into cell 5 and draws up a core with `11` printed on it; the value stays shown on the cell. `11 < 17`, and the `L` post is replanted at 6; a row `1 10 5 11` writes into the table at the right.
- The same for `M = 8` (core `19`, `U` post to 7), `M = 6` (core `13`, `L` to 7), `M = 7` (core `17`: the core comes up gold, `P = 7`). Only four cells have ever been opened. End state: four cored cells, posts together at 7, the table of four rows, `P = 7`.

**S2.6: A miss** *(pause beat 1)*
- Same array, `T = 8`. *(Question on screen; countdown.)* Which values does it probe, and what is `P`?
- Answer: `M = 5` (11 > 8, `U = 4`), `M = 2` (3 < 8, `L = 3`), `M = 3` (5 < 8, `L = 4`), `M = 4` (7 < 8, `L = 5`). Now `L = 5 > U = 4`: the range is empty, so `P = 0`. The invariant is what makes that answer right: *if 8 were anywhere, it would be in an empty range*.
- *On screen:* the same table, four rows, then the empty range.

*Animation, slide S2-6 · A miss*
- **During the question:** the ten primes in the corral, posts at 1 and 10, values hidden, `T = 8` on its tag, the question and the countdown ring. Nothing moves until the ring ends.
- **Answer:** the four probes play as rows writing into the table, the posts stepping in with each one (`U` to 4, `L` to 3, `L` to 4, `L` to 5), no cores this time: just the values appearing on the cells (11, 3, 5, 7).
- On "L is five, U is four", the `L` post passes the `U` post (callback: the ghost demonstration of S2-2, now for real). The rope goes slack and drops, the corral holds nothing, and `P = 0` appears. On "if 8 were anywhere", the tag *T, if anywhere, is inside* hangs over the empty space. End state: crossed posts, empty corral, `P = 0`.

## S3. Understanding the program (~3.4 min) *["Understanding the Program"; Figure 1]*

**S3.1: Every line annotated**
- To be sure, analyse it at a picky level of detail (in practice, Bentley says, he'd go through it much less formally). Developing the code went top-down; checking it goes **bottom-up**, from individual lines to how they work together.
- The program with an assertion between every pair of lines:
  ```
   1. { MustBe(1,N) }
   2. L := 1; U := N
   3. { MustBe(L,U) }
   4. loop
   5.     { MustBe(L,U) }
   6.     if L>U then
   7.         { L>U and MustBe(L,U) }
   8.         { T is nowhere in the array }
   9.         P := 0; break
  10.     { MustBe(L,U) and L<=U }
  11.     M := (L+U) div 2
  12.     { MustBe(L,U) and L<=M<=U }
  13.     case
  14.         X[M] < T:
  15.             { MustBe(L,U) and CantBe(1,M) }
  16.             { MustBe(M+1,U) }
  17.             L := M+1
  18.             { MustBe(L,U) }
  19.         X[M] = T:
  20.             { X[M] = T }
  21.             P := M; break
  22.         X[M] > T:
  23.             { MustBe(L,U) and CantBe(M,N) }
  24.             { MustBe(L,M-1) }
  25.             U := M-1
  26.             { MustBe(L,U) }
  27.     { MustBe(L,U) }
  28. endloop
  ```
- Lines 1 to 3 are easy: line 1 is true by definition, and the assignment in line 2 gives line 3.
- *On screen:* the 28-line listing, with lines 1–3 lit.

*Animation, slide S3-1 · Every line annotated*
- The 28-line annotated listing feeds in as a fanfold computer printout, unrolling from the top of the frame, under `paper` (its only use: hand-checking on paper, the way it was done in 1983).
- On "picky level of detail", the paper stops with lines 1–28 visible. On "lines 1 to 3 are easy", a pencil tick is drawn in the margin beside lines 1, 2 and 3, one per phrase ("true by definition", "the assignment", "gives line 3"). End state: the printout with three pencil ticks.

**S3.2: Three things to show about a loop**
- The argument for the loop has three parts, each tied to the invariant:
  - **Initialization:** the invariant is true when the loop begins.
  - **Preservation:** if it holds at the start of an iteration and the body runs, it still holds afterwards.
  - **Termination:** when the loop ends, the desired result holds (here: `P` has the right value). Showing this uses what the invariant established.
- Initialization: line 3 is the same as line 5.
- *On screen:* the three words as headings over the listing, the first one ticked.

*Animation, slide S3-2 · Three things to show about a loop*
- The three words *Initialization · Preservation · Termination* appear as headings above the printout, unticked.
- On "line 3 is the same as line 5", line 3's text lifts off the printout, travels down and lays itself exactly over line 5: the characters coincide letter for letter (`{ MustBe(L,U) }`), and the overlap flashes once.
- *Initialization* gets its tick. End state: the printout, line 3 resting on line 5, one heading ticked.

**S3.3: Line by line**
- **Lines 6–9.** If `L > U` (line 7), the range is empty, and *if T were anywhere it would be in an empty range*, so `T` is nowhere (line 8). Setting `P := 0` and leaving is correct. That is the first of the two exits, and it's right.
- **Lines 10–12.** If the test failed, `L ≤ U` and the invariant still holds (line 10). `M` is the average of `L` and `U` rounded down, and an average always lies between the two, so `L ≤ M ≤ U` (line 12).
- **Lines 19–21.** If `X[M] = T`, setting `P := M` is right: the second exit, also correct.
- **Lines 22–26.** If `T < X[M]`, then since `T < X[M] ≤ X[M+1] ≤ … ≤ X[N]`, `T` can't be anywhere at or above `M`: **`CantBe(M,N)`** (line 23). With `MustBe(L,U)`, if `T` is anywhere it's in `L..M-1` (line 24). Then `U := M-1` makes line 26 true, by the definition of assignment.
- **Lines 14–18** have exactly the same form. So every branch either ends the loop correctly or keeps the invariant (line 27 = line 5).
- So far that proves: **if the loop stops, `P` is right.**
- *On screen:* the listing with each block lit in turn, its assertions in colour; for line 23, the array with `M..N` greyed out as *can't be here*.

*Animation, slide S3-3 · Line by line*
- The loop body, lines 5–27, is redrawn as a flow: from line 5 the path forks at line 6 and at the `case`. The invariant's colour is a dye that starts at line 5.
- Branch by branch, on each block's narration, the dye flows down that branch: on "lines 6 to 9" it reaches the first exit and drains into a basin marked **correct: P = 0**; on "lines 19 to 21" into a second basin, **correct: P = M**.
- On "lines 22 to 26", the third branch: beside it the array shows `M..N` with a red stencil *CantBe(M,N)* laid over it; the dye passes `U := M-1` and arrives at line 26 still coloured. On "exactly the same form", the first `case` branch fills in one move. Both rejoin at line 27, whose colour matches line 5's.
- On "if the loop stops, P is right", *Preservation* is ticked. End state: every path coloured, two basins, two headings ticked.

**S3.4: But does it stop?** *(pause beat 2)*
- It could still have a bug: it might **never halt**. That was the most common error in the programmers' code.
- The halting proof uses a different fact: the range `L..U` starts with `N` elements, and lines 6–9 stop the loop once it has fewer than one. So show the range **shrinks every iteration**.
- Line 12 says `M` is inside the range. If the first branch runs, line 17 raises the bottom past `M`: at least one higher. If the third runs, line 25 lowers the top below `M`: at least one lower. Either way the range loses at least one element, so the loop must stop.
- *(Question on screen; countdown.)* One character off: replace `L:=M+1` by `L:=M`, and search for 2 in the array `[1, 2]`. What happens?
- Answer: `L = 1, U = 2`, `M = 1`, `X[1] = 1 < 2`, so `L := 1`: nothing changed, and the loop repeats forever. It would still find 1, and it fails Bentley's test plan (S4.2). Mirror bug: `U:=M` loops forever searching for 0 in `[1]`.
- *On screen:* the range size `U − L + 1` as a number that must go down each pass; then the two-cell array with the counter stuck.

*Animation, slide S3-4 · But does it stop?*
- Beside the listing, a candle stands on the array: its height is the range size `U − L + 1`, marked in notches, one per cell. On "shrinks every iteration", it burns down at least one notch per pass in a quick replay of the `T = 8` search, `10, 4, 2, 1, 0`, and on "the loop must stop" it goes out at zero. *Termination* is ticked.
- **During the question:** the two-cell array `[1, 2]`, the line `L := M` in red, the question and the ring. Nothing moves.
- **Answer:** a new candle, two notches tall, lit. On "nothing changed", the pass replays: `L` becomes 1 again; the flame burns but the candle doesn't get shorter. The pass repeats twice more, the iteration counter climbing (`1, 2, 3, …`) while the height stays at `2`. End state: the counter still climbing, a candle that never burns down, caption *it would still find 1*.

## S4. Implementing and testing (~2.0 min) *["Implementing the Program"; Figure 2]*

**S4.1: Into a real language**
- Pseudocode let us invent a control structure and ignore any one language. Eventually it has to be real code. To show the language doesn't make it easy, Bentley used BASIC, whose few control structures and short global variable names get in the way of real programs:
  ```
  1000 '
  1010 ' BINARY SEARCH FOR T IN X(1..N)
  1020 '   PRE:  X(1..N) IS SORTED IN NONDECREASING ORDER
  1030 '   POST: P=0  =>  T IS NOT IN X(1..N)
  1040 '         P>0  =>  P<N+1 AND X(P)=T
  1045 '   SIDE EFFECTS: L, U AND M ARE ALTERED
  1050 '
  1060 L=1: U=N
  1070 ' MAIN LOOP
  1080 '   INVARIANT: IF T IS ANYWHERE IN THE ARRAY,
  1090 '              THEN IT MUST BE BETWEEN L AND U
  1100 IF L>U THEN P=0: RETURN
  1110 M=CINT((L+U)/2)
  1120 IF X(M)<T THEN L=M+1: GOTO 1070
  1130 IF X(M)>T THEN U=M-1: GOTO 1070
  1140 '   X(M)=T
  1150 P=M: RETURN
  ```
- The comments carry the precondition, postcondition and invariant into the code. Because it was translated from the carefully checked pseudocode, there was good reason to believe it.
- *On screen:* the listing, with the comment lines matched to the pseudocode they came from.

*Animation, slide S4-1 · Into a real language*
- The pseudocode shrinks to the left third. On "Bentley used BASIC", the right two-thirds become a green-phosphor terminal, and the BASIC listing types out line by line at an even rate.
- As each comment line types (`PRE`, `POST`, `INVARIANT`), a thin bracket draws from it back to the pseudocode line it came from: the precondition and postcondition to the specification card, the invariant to `{ MustBe(L,U) }`. The `CINT` line types without comment.
- End state: the terminal with the full listing, three brackets linking it to its source.

**S4.2: Then test it anyway**
- Before using it, Bentley tested it, in about 25 lines of BASIC:
  - for each `N` from 0 to 10, an array of `N + 2` elements indexed 0 to `N + 1`, with `X[I] = I`;
  - `N` searches for 1 through `N`, each expecting `P = I`;
  - `N + 1` searches for 0.5, 1.5, …, `N + 0.5`, each expecting `P = 0`;
  - and searches for 0 and `N + 1`. These values are in the array, but outside `X[1..N]`, so the answer must be 0.
- That's `2N + 3` searches for each size, **143** in all. The first version passed them all.
- Why these sizes: the empty array, the usual bug sizes of one, two and three, several powers of two, and many sizes one away from a power of two. By hand that would have been dreadfully boring and error-prone; for a computer it's an insignificant amount of time.
- Three things together: sound principles to derive the code, analysis to verify it, and a computer to bombard it with tests.
- *On screen:* the 0..N+1 strip with the probes as ticks (integers found, halves missed, the two ends guarded); a counter running to 143, all green. Beside it, the `L:=M` version going red on its first failure.

*Animation, slide S4-2 · Then test it anyway*
- For each size `N` from 0 to 10, a row of cells `0..N+1` with `X[I] = I` is added below the last, so the rows build a triangle. On each row, its `2N + 3` searches show as ticks: found values as dots on cells, half-values as dots between cells, the two ends (0 and `N+1`) as dots outside the bracket `1..N`.
- The triangle starts nearly colourless. Under `saturation` (its only use: confidence from testing), each passing row brings its colour up, and the counter climbs to **143**; the last row lands at full colour with *all pass*.
- On "the L becomes M version", a second, smaller triangle starts beside it in grey and stops at its first failing search, which shows red with *never stops*. End state: the full-colour triangle with 143, the stalled grey one.

## S5. Principles of verification (~2.0 min) *["Principles of Program Verification"]*

**S5.1: What the exercise shows**
- Its weakness is the level of detail; in practice you'd argue more informally. But the details show general principles.
- **Assertions:** the relations between input, program variables and output describe the "state" of a program; assertions let you say them precisely.
- **Sequence:** "do this, then that". Place an assertion between the statements and check each step on its own.
- **Selection** (`if`, `case`): check each choice separately, and use the fact that it was chosen. After `if I > J`, you may assume `I > J`.
- *On screen:* three small panels: a sequence with assertions between its steps; an `if` with `{ I > J }` written inside the branch.

*Animation, slide S5-1 · What the exercise shows*
- **Sequence:** three statements are laid as bricks, one above the other, and between each pair the mortar line is an assertion (`{ X ≥ 0 }` style, *illustration*). On "check each step on its own", each brick is lit with the mortar above and below it, one at a time.
- **Selection:** on "if I is greater than J", the wall splits into two columns; the left column's first mortar line reads `{ I > J }`, the right one's `{ I ≤ J }`. End state: the brick wall, forked.

**S5.2: Loops and subroutines**
- **Iteration:** initialization, preservation, termination, as in S3. The first two together work like **mathematical induction**: true at the start, true after every pass, so true whenever we look. Termination is proved separately, usually with a quantity that must shrink.
- **Subroutines:** state the purpose with two assertions. The **precondition** is what must be true before the call; the **postcondition** is what the routine guarantees on return (as in the BASIC comments). These are **a contract**, not statements of fact: *if you call me with the precondition true, I'll establish the postcondition.*
- Once the body is proved to meet them, use the pre- and postconditions **without ever again looking at the implementation**.
- *On screen:* a ladder of iterations with the invariant on every rung; then a box labelled with PRE above and POST below, its inside going opaque.

*Animation, slide S5-2 · Loops and subroutines*
- **Iteration:** the passes of a loop are runners in a row, *pass 1, pass 2, pass 3, …*. On "true at the start", the first runner is handed a lit torch labelled with the invariant; on "true after every pass", the torch passes runner to runner, never going out, like the steps of an induction. On "a quantity that must shrink", the track beneath them shortens with each handoff.
- **Subroutines:** on "precondition", the binary search's body appears as a box with `PRE` written above it and `POST` below. On "without ever again looking at the implementation", the two assertions are painted over the box's whole face, covering the code, so all that's left to read is the contract. End state: the painted box.

## S6. The role of verification (~1.6 min) *["The Role of Program Verification"]*

**S6.1: A language for understanding**
- When one programmer tries to convince another that code is correct, the main tool is the **test case**: run it by hand on an input. Good for finding bugs, easy and well understood. But programmers clearly understand programs more deeply than that, or they couldn't write them.
- Verification gives them **a language** for that understanding.
  - **While writing:** explain every line as you write it. The important explanations stay in the code as assertions, and choosing which to keep is an art that comes with practice.
  - **Running:** some languages have an **`assert`** statement. The assertion is tested as the program runs, a false one is reported and the run stops, and the checking can usually be switched off when it costs too much.
  - **Debugging:** a violated assertion points at the bug, and its form shows how to fix it without making another.
  - **Maintenance:** when you pick up code no one has looked at for years, assertions about its state are invaluable.
- *On screen:* the line `{ MustBe(L,U) }` turning into a running check, one per language era: braces, then `assert`.

*Animation, slide S6-1 · A language for understanding*
- The ten-line program, with `{ MustBe(L,U) }` in place. On "an assert statement", the braced line becomes a smoke detector mounted on the code panel's top edge, with `assert` stencilled on it.
- An illustrative run, tagged *illustration*: the `L:=M` bug is swapped in; when the state stops matching the assertion, the detector's lamp goes red and the run stops at that line, with the caption *assertion failed: line 5*. On "switched off when it costs too much", a small switch on its side flips and the lamp goes dark grey.
- On "debugging" and "maintenance", no new motion: two captions appear under the detector. End state: the detector, switched off.

**S6.2: The easy parts**
- A trap Bentley admits to: when you build a program, the **hard** parts work the first time, because you used the careful techniques there, and the bugs are in the **easy** parts, where you went back to old habits. Good motivation to use the techniques throughout.
- *On screen:* a program as blocks, the hard ones green, two small easy ones red.

*Animation, slide S6-2 · The easy parts*
- A program drawn as a road, tagged *illustration*. The climb over the hard mountain pass has guardrails on every bend, and a car crosses it cleanly.
- On "the bugs are in the easy parts", the car comes down onto the flat straight and drops into the first of two potholes, each labelled *easy part*. The car stops there. End state: the road, two potholes on the easy stretch.

## S7. Industrial strength (~1.6 min) *["Industrial-Strength Program Verification"; "Further Reading"]*

**S7.1: At scale**
- The informal tools work for anyone: specify the inputs and outputs of every module carefully, develop the code from them, and "verify" it. Verification is one of many activities that deliver correct, robust code.
- **Harlan Mills** described verification at IBM's Federal Systems Division (1980). It was part of a course required of all programmers there. One project delivered **three million words of code and data**, built with **200 staff-years**, on time and under budget.
- *On screen:* a block of "3,000,000 words" beside "200 staff-years", "on time".

*Animation, slide S7-1 · At scale*
- A punched-card tray, tagged *illustration*, fills from the left as a counter runs to **3,000,000 words of code and data**; a second counter beneath it reads **200 staff-years**.
- A due-date tag is clipped to the tray in amber. On "on time and under budget", the tray is full and the tag turns green: *on time*. End state: the full tray with its green tag.

**S7.2: Machine-checked**
- Full verification systems weren't ready for production, but research was under way: Cornell, USC's Information Sciences Institute, Stanford, and the University of Texas at Austin.
- **Gypsy**, at Austin, led by **Don Good**, combines a method with tools: the programmer writes specifications and code, and the system keeps track of them and helps prove most theorems. Two substantial programs:
  - a message flow modulator that filters illegal messages, **556** executable lines;
  - a network interface, **4211** lines, running in parallel on two computers.
- Both were tested extensively; testing found **no bugs**.
- **The fine print:**
  - Only the smaller one was proved fully correct; the larger was shown to have certain properties, such as never passing along an inappropriate message.
  - Productivity was a few lines per programmer per day: **two** on the small program, **four** on the large one.
  - Bentley expected the cost might be acceptable for high-security and life-critical work.
- **Dijkstra** championed developing a program hand in hand with its proof in the early 1970s. **David Gries's** *The Science of Programming* (1981) is the introduction Bentley recommends: logic, then a formal view of developing programs, then programming in common languages.
- *On screen:* the two Gypsy programs as bars, 556 and 4211; "bugs found in testing: 0"; then the fine print as two stamps, "proved: small one only" and "2–4 lines per day".

*Animation, slide S7-2 · Machine-checked*
- Two bars rise for the Gypsy programs: **556** lines and **4211** lines; beside them, *bugs found in testing: 0*.
- Each bar carries a small asterisk. On "the fine print", the first asterisk unfurls downward like a footnote strip: *proved fully correct: the small one only*; the second unfurls: *2–4 lines per programmer per day*. On "Dijkstra" and "Gries", their names and dates are set beneath, without motion. End state: the bars with their footnotes down.

## S8. Close (~1.5 min) *[Problems 1, 2 and 4; "Which Typewriter Do You Choose?"]*

**S8.1: The coffee can** *(pause beat 3)*
- A puzzle Gries calls the Coffee Can Problem, to practise finding an invariant.
  - A can holds some black beans and some white; there's a large pile of extra black beans.
  - Until one bean is left: pick two at random. **Same colour:** throw both out and add a black bean. **Different colours:** put the white one back and throw out the black.
- *(Question on screen; countdown.)* Start with 3 white and 5 black. What colour is the last bean?
- Answer: **white**. Each step removes exactly one bean, so it ends. The number of white beans goes down by two or not at all, so **its parity never changes**. Three is odd, and an odd count can't reach zero, so the last bean is white. In general the last bean is white exactly when the starting number of white beans is odd; the number of black beans doesn't matter.
- *On screen:* the can, the rule card, a "white: odd" counter that stays odd while beans come and go.

*Animation, slide S8-1 · The coffee can*
- A coffee can with its rule card beside it (same colour: throw both out, add a black; different: white back, black out). Inside, beans as dots: 3 white and 5 black. On the can's lid sits a small pilot light labelled *white count: odd*, lit.
- **During the question:** the can, the rule card, the question and the ring. Nothing moves.
- **Answer:** a seeded run (from the checked simulator) plays one draw per beat of the narration: two beans rise, the rule applies, the count drops by one. The white count changes by 0 or 2 each time, and the pilot light stays lit through every step. When one bean is left, it is white. On "the number of black beans doesn't matter", the caption *last bean white ⇔ whites at start odd*. End state: one white bean, the light still on.

**S8.2: Still unfinished** *(addition beyond the source; tagged, cuttable)*
- Bentley himself said the proof was unfinished by some standards. It ignored runtime errors such as indices out of bounds and **word overflow**.
- History caught up. In **2006**, Joshua Bloch reported that the binary search in Java's standard library, derived from Bentley's own later version, failed for arrays of about a billion elements: on 32-bit integers, `L + U` overflows past 2³¹ − 1 and goes negative. The usual repair is `M := L + (U − L) div 2`.
- Same lesson: the invariant was right, but the assertion `L ≤ M ≤ U` (line 12) silently assumed unbounded integers.
- *On screen:* line 12 with `L + U` at 2³⁰ + 2³⁰ + 2 wrapping round to a negative number; the fixed line beneath.

*Animation, slide S8-2 · Still unfinished*
- Line 12 of the printout (callback to S3-1) with `L + U` below it as a 32-bit register: a strip of 32 small cells, the leftmost marked *sign*.
- On "about a billion elements", `L = 2³⁰` and `U = 2³⁰ + 2` are added in the register. On "overflows past two to the thirty-one minus one", the carry runs into the sign cell, which flips under a single `lightning` strike (the video's one fault beat), and the readout turns red: `−2147483646`.
- On "the usual repair", the line `M := L + (U − L) div 2` slides in beneath and its result reads `2³⁰ + 1`, inside the range. End state: the red overflow above, the repaired line below.

**S8.3: The QWERTY programmer**
- Gries's short essay. The typewriter keyboard was fixed in the 1870s; Gries tells it as a layout chosen to slow typists and keep the keys from jamming, and says better layouts have never caught on because too much is invested in the old one. In the same way, the average programmer is a "QWERTY programmer", thinking with the same mental tools as in the 1940s and 50s. *(Told as Gries's story: its history is disputed, Appendix A.3.)*
- His way out needs no new hardware: **mental tools matter more than notation**. You can use these principles even if the final program has to be in FORTRAN. In his words, **one programs *into* a language, not *in* it.**
- Close on the method: **write down what must stay true, and let it choose each line.** Ten lines, one invariant, three things to check about the loop, one thing that must shrink, and then the tests.
- *On screen:* the keyboard's top row Q W E R T Y; then the ten-line program with its single invariant, alone on screen.

*Animation, slide S8-3 · The QWERTY programmer*
- The keyboard's top row as six keycaps: Q W E R T Y. On "better layouts", the keycaps lift and start to shuffle into a different order; on "too much is invested in the old one", they snap back into Q W E R T Y.
- On "one programs into a language", the keycaps clear away. Callback to the corral of S2-1: the ten-line program stands alone and the corral's rope is drawn once around its single invariant line. End state: the ten lines, the invariant roped, and the one-line answer: *Write down what must stay true, and let it choose each line.*

---

## Storyboard notes (2026-12-10)

**The storyboard.**
- The storyboard is `storyboard/index.html`: 25 scenes in 9 chapters, with 145 stills.
- The stills are frames of the video itself: one per narration cue, plus each scene's end state.
- **Running time.** The script-based estimate is **17:18**, but that estimator assumes 14.3 characters a second. eleven_v4 speaks at about 12.3, which puts the real length at about **18:30**. That is on the outline's target of ~18.5 min.
- **The project.** The Remotion project is `video/`, built from the *Logic Plus Control* kit. Its node_modules is an APFS clone.

**Narration.**
- **Where it lives.** The narration is written as data in `video/src/script/p1.mjs` and `p2.mjs`, with `{cue}` marks and `<gap 4>` at the three pauses (S0206, S0304, S0801). In all it is 13,117 characters. Spoken forms follow Appendix B and are listed in `script.mjs`.
- **What was cut for length.** No point in the outline was dropped. The cuts:
  - S0702 drops the research-centre list (Cornell, ISI, Stanford), the first cut in Appendix D's order.
  - S0702 shortens the Gypsy programs' descriptions.
  - S0402's search list is said once.
  - Several examples are shown rather than read out: the BASIC listing, the three selection columns, and the assertions in the brick wall.
- **Wording changed to stay standalone.**
  - S0001 says "session after session", not "in class after class".
  - S0002 says "by the eighties" rather than "mid-1980s", since the source dates from 1983.
- **Close.** S0803 ends on the recap line from the outline: ten lines, one invariant, three checks, one thing that shrinks, then the tests.

**Every value is computed.**
- `video/src/engine.ts` is a TypeScript port of `check/check.py`. It provides:
  - `bsearch`, with the `L:=M` and `U:=M` variants;
  - `testPlan` and `firstFailure`;
  - a seeded coffee-can simulator;
  - 32-bit wrap and bits.
- `check/engine-test.mjs` runs the engine in Node against the values `check.py` asserts: **24/24 pass**.
- **Computed in the scenes from the engine:**
  - the T = 17 and T = 8 traces and tables;
  - the candle heights 10, 4, 2, 1, 0;
  - the stuck pass on [1, 2];
  - the 143-search triangle;
  - the first failure of the `L:=M` version: **N = 1, searching for 1.5**, which the narration now says;
  - the 10-probe target on the 1000-cell strip (618, the 10-probe value nearest the middle);
  - the 7-draw coffee-can run (seed 1983, last bean white). Over 3,000 seeds, 3 white and 5 black always ends white, and 4 white and 5 black always ends black;
  - the overflow: 2³⁰ + 2³⁰ + 2 wraps to −2,147,483,646, and the repair gives 1,073,741,825 = 2³⁰ + 1.

**Heavy effects as placed.** Each is used once, with the outline's meaning:

| Effect | Scene | What it shows |
|---|---|---|
| `pixelDissolve` | S0002 | the 1968 clipping breaking up |
| `scale` | S0102 | each zoom step |
| `grayscale` | S0203 | cells 1..M, each cell its own canvas, so they drain in turn |
| `paper` | S0301 | the fanfold printout |
| `saturation` | S0402 | the test triangle, rising with the rows passed |
| `lightning` | S0802 | a strike of about 0.6 s on the sign cell as the carry reaches it |

**Changes from the per-slide animations.**
- **S0001.** The 10 seats that stay unchanged are one per row, chosen by seed. The red sweep still runs row by row, back to front, to 90.
- **S0002.**
  - The clipping's masthead ("THE DAILY COMPUTER · 1968") is made up; the clipping is tagged *illustration*.
  - The count-up runs on the 1946–1962 span.
- **S0101.** The skyline uses the ten primes, tagged *for example*.
- **S0102.** The `scale` shader does the ×2 within each step, and the strip is then redrawn as vectors at 2ᵏ. A shader zoom all the way to 512× would blur.
  - The camera follows the range after each probe.
  - The ranges shrink by about half, not exactly, so the live range fills between about half and all of the frame.
- **S0201.** The corral's cells carry no values. This slide is about the idea, so the *for example* tag is dropped.
- **S0202.** The posts slide out from the middle and settle on 1 and 10 at "L becomes one". The ghost demonstration is drawn, desaturated, above the array.
- **S0203.** The cells carry a colour ramp, so that `grayscale` has colour to remove. The *can't be here* ticks are small ✕ marks. `MustBe(M+1, U)` labels the new corral.
- **S0204.** The top sheet carries the English sketch, its lines over the program lines they became. It peels by rotating up and away from its lower-left corner, showing a folded corner.
- **S0206 and the corral.** When L = U + 1, the two posts stand at the same cell boundary. From then on they are drawn 20 px apart, with L to the right of U, so the crossing is visible.
- **S0302.** The three headings sit in a row at the top left, not above the printout: the 28-line printout needs the full height. They stay through S0303 and S0304, so their ticks accumulate there.
- **S0303.** The `CantBe(M,N)` stencil lies over a small 10-cell array below the flow.
- **S0304.**
  - The candle replays the T = 8 range sizes and is snuffed at 0.
  - In the answer, the pass counter keeps climbing while the candle stays at 2.
  - The first candle and the printout fade out at the question, so only the question, the array, the red `L:=M` and the ring are on screen during the countdown.
- **S0401.** A small *specification* card is added under the pseudocode. It is the target of the PRE and POST brackets; the outline points them "to the specification card" without placing one.
- **S0501.** The brick wall's assertions (`X >= 0`, `Y := X + 1`, …) and the selection bricks (`M := I` / `M := J`) are made up and tagged *illustration*.
- **S0601: an outline error, fixed.**
  - The outline's illustrative run swaps in the `L:=M` bug and has the `MustBe(L,U)` assert fire. It can't: `L:=M` never breaks the invariant. It fails only by never stopping.
  - The run therefore uses a typo, `L:=M+2`, searching the ten primes for 13. After one pass L = 7, while 13 is at position 6, so the assert at the top of the loop fires (computed).
  - The caption reads *assertion failed: line 3*. That is the invariant's line in the ten-line program; the outline's "line 5" is its number in the annotated listing.
- **S0602.** The car is a simple drawn sedan. It stops in the first pothole.
- **S0702.** The footnotes unfurl beside the bars rather than below them, to keep the bars' labels clear.
- **S0802.** The lightning strike lasts 18 frames. It falls between stills, so it was checked with `tools/frame.mjs` (S0802 at flip+78 and flip+84).
- **S0803.** The keycaps shuffle into a permutation of the same six keys, then snap back. The rope is a dash-drawn rounded rectangle around the invariant line.

**Pitfalls found.**
- **The `L:=M` assertion error** (S0601 above). An outline that has an assertion fire must be checked against the assertion's actual meaning.
- **Stills can miss short events.** Stills fall at cue + 16 frames, so a brief effect can land between them (S0802's lightning). Check such moments with `tools/frame.mjs`.
- **There is no tsconfig in the kit.** Type errors only show up at bundle time.

---

## Video notes (2026-12-10)

**The video.**
- **File.** `out/ten-percent-right.mp4`: 1920×1080, 30 fps, AAC stereo, 178 MB.
- **Length.** 16:26 in all; the narration is 15:57 (956.7 s, including three 4-second countdowns).
- **Voice.** Clyde on eleven_v4. All 25 scenes have real timing.
- **Files beside it.** The deck in `deck/` has `index.html`, `video.mp4` (a hard link), `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`. `out/` also has `chapters.txt`, `ten-percent-right.srt` (314 cues) and `thumbnail.png`.

**Chapters.**

| Starts | Chapter |
|---|---|
| 0:00 | Cold open |
| 1:14 | The problem |
| 2:31 | Writing the program |
| 5:50 | Understanding the program |
| 8:48 | Implementing and testing |
| 10:16 | Principles of verification |
| 11:38 | The role of verification |
| 12:42 | Industrial strength |
| 14:05 | Close |

**Real rate: 13.89 characters a second** (13,118 characters over 944.7 s of speech). That is faster than the 12.3 assumed from *Logic Plus Control*, so the video came in at 16:26 rather than the estimated ~18:30.

**STT check.** All 25 scenes were checked and 4 flagged: S0202, S0205, S0206 and S0402, with the lowest similarity 0.797 (S0205). Reading the transcripts showed no mispronunciations and no repeated words.
- The flags come from digits against spelled-out numbers.
- They also come from the transcriber hearing the letter "M" as "N" ("so N is 5", "L becomes N"). It transcribed M correctly elsewhere in the same scenes, and the screen always shows M, so the audio was kept. No scene was regenerated.

**Post-voicing fixes.**
- **S0801 crashed the first render.** In the frames between the `{run}` cue and the first draw, the draw index was negative (`sim.steps[-2].after`). The index is now clamped at 0. Stills never land in that window, so the storyboard didn't catch it.
- Once the durations were real, every scene's end state was checked in the as-voiced stills. No animation ended too early or ran late.

**MP4 check.** Frames were grabbed from the MP4 and looked at:
- all 25 scene end frames;
- all three countdowns (S0206, S0304 and S0801), which show only the question, its static picture and the ring;
- effects mid-way: the `lightning` strike on the sign bit (S0802), the `scale` zoom at probe 4 (S0102), the `grayscale` drain (S0203), the `paper` printout (S0301) and the `pixelDissolve` clipping (S0002).

All were correct.

**Pitfalls.**
- **Short windows.** Stills only sample cue + 16 frames, so code that runs only in the frames just after a cue can still crash the render. Clamp every index that is computed from `S.f - cue`.
- **ffmpeg eats the frame list.** In a `while read` loop, `npx remotion ffmpeg` reads stdin and swallows characters from the next line. Pass `-nostdin`, or feed the loop on another file descriptor.

---

## Appendix A: Facts to confirm or decide before building

1. **No errors in the code.** The pseudocode, the 28-line annotated program and the BASIC subroutine were run as written. All three are correct for every input tested, including duplicates and the empty array (A.6).
2. **`CINT` is not `div`.** The BASIC uses `M=CINT((L+U)/2)`, which **rounds** to the nearest integer where the pseudocode's `div` truncates. The result still lies in `L..U`, so the proof carries over. With either rounding rule (round half up, or half to even), the BASIC passes the whole test plan (checked). The video doesn't dwell on it. If it is mentioned: "rounding instead of truncating; any midpoint inside the range works".
3. **The typewriter story is contested.** Gries's essay says QWERTY's layout was "arbitrarily distributed in order to reduce speed so jamming wouldn't occur so easily" and that tests show typists retrained on a new layout "type much faster". Both are disputed: Liebowitz and Margolis, "The Fable of the Keys" (1990), questioned the speed claims for the Dvorak layout, and the slow-down purpose is a simplification. The video tells it as Gries's story and keeps his conclusion (mental tools over notation), which doesn't depend on it. Gries's dates, 1867 for the typewriter's introduction and 1873 for the layout, aren't shown.
4. **"About 10 percent", "over a hundred programmers"** are Bentley's own reports of his classes, and the video says so ("Bentley found").
5. **Dates and attributions,** from the source and consistent with the standard histories:
   - the first binary search published in 1946 and the first bug-free one in 1962, from Knuth's *Sorting and Searching*;
   - Mills's article in the *IBM Systems Journal* 19(4), 1980;
   - *Structured Programming* by Linger, Mills and Witt, 1979;
   - Gypsy and Don Good, with the technical report "The Proof of a Distributed System in Gypsy", 1982;
   - Gries's *The Science of Programming*, 1981;
   - Dijkstra and proof-with-program in the early 1970s;
   - the column itself, December 1983.

   The 2006 overflow (S8.2) is an **addition**: Joshua Bloch, "Extra, Extra – Read All About It: Nearly All Binary Searches and Mergesorts are Broken", Google Research Blog, 2 June 2006. Confirm the wording before building, or cut S8.2 (Appendix D).
6. **Checked by script** (`products/ten-percent-right/check/check.py`): **36 checks, all passing**. They cover:
   - **the program:** Bentley's pseudocode run with the invariant `MustBe(L,U)` and `L ≤ M ≤ U` asserted on every iteration;
   - **the test plan:** 143 searches, passing; also passing with the BASIC's rounded midpoint under both rounding rules;
   - **exhaustive correctness:** every sorted array over {0,1,2,3} up to `N = 7`, searching every value and every half-value between, 218,450 searches;
   - **termination:** the range size shrinks every iteration, on the same arrays;
   - **traces and sizes:** both illustration traces (`T = 17` and `T = 8`), the probe bounds for `N = 10` and `N = 1000`, the sequential average 500.5, and `6 div 2 = 7 div 2 = 3`;
   - **the two bugs:** `L:=M` loops on `[1,2]` for `T = 2`, and `U:=M` loops on `[1]` for `T = 0`. The `L:=M` version still finds 1, and it fails the test plan;
   - **the overflow:** `L + U` past 2³¹ − 1, and the repair;
   - **the coffee can:** 3 white and 5 black always ends white, and 4 white and 5 black always ends black, over thousands of random runs; the parity rule holds for every start up to 7 and 7.
7. **References dropped:** "the three previous columns", "September 1983", "the next column", "Section 6.2.1", "Figure 1/2", the problem numbers, and the solutions to the previous column's problems (tax tables, recurrences, block letters, dates, suffix storage), which belong to other columns.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Bentley | BENT-lee | "Bentley" |
| Knuth | kuh-NOOTH | "Knuth"; test, fall back to "Kuh-nooth" |
| Gries | GREES | "Gries"; test, fall back to "Grees" |
| Dijkstra | DIKE-struh | "Dijkstra"; test |
| Gypsy (the system) | JIP-see | "Gypsy" |
| `MustBe(L,U)` | must be L U | "must be, L to U" |
| `CantBe(1,M)` | can't be 1 M | "can't be, one to M" |
| `X[1..N]` | X one to N | "X, one to N" |
| `L..U` | L to U | "L to U" |
| `:=` | becomes | "becomes" or "set to" |
| `div` | div | "div" |
| `log₂ N` | log base two of N | "log base two of N" |
| `X[M]` | X of M | "X of M" |
| 2³¹ − 1 | two to the thirty-one minus one | spelled out |
| QWERTY | KWER-tee | "QWERTY" |
| FORTRAN | FOR-tran | "Fortran" |

## Appendix C: Build plan

The same Remotion pipeline as *Logic Plus Control*:
- the project in `products/ten-percent-right/video/`, copied from that video's kit;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, storyboard stills, narration (v2 experiments, v4 final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry under a new category for these handouts, and a `VIDEO_INDEX.md` row.

New pieces:
- an **array strip** with `L`, `M` and `U` markers and a bracketed live range, driven by a TypeScript port of the search, so every trace on screen is computed;
- an **annotated-listing** component that lights assertion lines in turn (S3);
- a **test-plan runner** that animates the 143 searches from the same port (S4.2);
- a **coffee-can simulator** driven by a seeded random generator, so the run shown is reproducible (S8.1).

## Appendix D: Decisions

- **Title.** *Ten Percent Right* is a working title. Alternatives: *Must Be in Range*, *Ten Lines, One Invariant*, *The Easy Parts*.
- **One video.** About 18.5 minutes; there's no natural split.
- **The illustration array** (the ten primes) isn't in the source, which has no worked trace. It's tagged *for example*. An alternative is Bentley's own test array `X[I] = I`, which is accurate but shows less.
- **S8.2, the 2006 overflow,** goes beyond the source. Keep it (recommended: it answers Bentley's own question about word overflow), or cut it to stay strictly within 1983.
- **Pause beats.** Other candidates:
  - how many searches the test plan runs for `N` from 0 to 10 (143);
  - at most how many probes for 1000 items (10);
  - the mirror bug `U:=M`, searching for 0 in `[1]` (never stops).
- **Problems not used.**
  - Problem 1 (runtime errors, a formal proof) appears only in S8.2.
  - Problem 2, returning the *first* occurrence in about log₂ N comparisons, would make a good follow-up beat. Its usual solution, with the invariant `X[L] < T ≤ X[U]` and imagined sentinels, isn't in the source, so it's left out.
  - Problem 3 (verify your own code) is left out.
  - Problem 5 (lines like the rungs of a crooked ladder: binary search on the lines) is left out.
  - Problem 6 (making binary search faster on 1000 integers) is left out.
- **Length.** If time is short, cut in this order:
  1. S7.2's research-centre list;
  2. S5.1's sequence and selection panels, keeping loops and contracts;
  3. S8.2;
  4. S6.2.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Opening: verification's promise, a fundamental understanding; coding is one small part | S0.2 |
| "The Challenge of Binary Search": the specification, the algorithm, log₂ N | S1.1, S1.2 |
| The classroom experiment: one hour, 90 percent with bugs | S0.1 |
| Knuth: 1946 and 1962 | S0.2 |
| "Writing The Program": MustBe, the sketch, the loop invariant | S2.1 |
| L and U, initialization, the empty test, `div`, the midpoint | S2.2 |
| The case statement, `L:=M+1`, symmetry | S2.3 |
| "ten lines of code and one invariant" | S2.4 |
| (no worked trace in the source; illustration) | S2.5, S2.6 |
| "Understanding the Program": top-down vs bottom-up, Figure 1 | S3.1 |
| Initialization, preservation, termination | S3.2 |
| The line-by-line analysis (lines 6–27, CantBe) | S3.3 |
| The halting proof; non-termination as the most common error | S3.4 |
| "Implementing the Program": BASIC, Figure 2 | S4.1 |
| The test program and its rationale | S4.2 |
| "Principles of Program Verification": assertions, sequence, selection | S5.1 |
| Iteration (induction), subroutines (pre/postconditions as contracts) | S5.2 |
| "The Role of Program Verification": test cases, a language, `assert`, debugging, maintenance | S6.1 |
| Hard parts work, bugs in the easy parts | S6.2 |
| "Industrial-Strength Program Verification": Mills, IBM FSD | S7.1 |
| Gypsy, Don Good, the two programs and their caveats; research centres | S7.2 |
| "Further Reading": Dijkstra, Gries | S7.2 |
| Problem 1 (runtime errors, overflow) | S8.2 (with the 2006 addition) |
| Problem 4 (coffee can) | S8.1 |
| Problems 2, 3, 5, 6 | not used (Appendix D) |
| Solutions to Old Problems (previous column's problems) | not used (Appendix A.7) |
| "Which Typewriter Do You Choose?" (Gries) | S8.3 |
