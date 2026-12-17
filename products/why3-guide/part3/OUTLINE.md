# Stops, Leaves Early, Keeps Its Shape *(working title)*
### Variants, exceptions and type invariants in WhyML, through three verified programs: a list search that provably stops, an N-queens solver that leaves its loops early, and a two-list queue that keeps its shape

*An outline for a standalone video drawn from `material/Why3-docs.pdf` (the Why3 1.9.0 manual), PDF pp. 20–29 (the last three of its worked examples), plus the type-invariant rules on p.109 and pp. 81–83. Part 3 of the Why3 guide series (`products/why3-guide/BRIEF.md`).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.**
  - It never says "the manual", "the documentation", "this chapter", "Section 3.4", a figure or a page number, and never refers to another video.
  - It names no people, and the problems are introduced as "three classic verification problems", without naming the competition they come from.
  - Ideas taught elsewhere in the series are re-taught on the Toolkit card (S0.2) or in one line where they're used: contracts, `use`, loop invariants, verification conditions and goal status.
- **Review only.** Why3 isn't installed, and nothing here was run through it. The source's claim that each module's verification conditions are discharged automatically is reported as its claim ("every one is proved automatically") and is not re-shown as our result. Everything that *can* be computed was, in `products/why3-guide/check/part3-*.py` (Appendix B).
- **Code on screen is copied exactly from the source**, at most 12 lines per slide, with these exceptions, each labelled on screen:
  - the search loop's invariant (S2.4), which the source leaves to the reader and which we wrote: *illustration: written for this video*;
  - `use option.Option` restored in the search module's listing (S1.2): *corrected*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S2.3, S4.6, S5.8), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device used twice.**
  - Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it.
  - During each countdown only the question, its code and the ring show. Nothing moves or hints at the answer.
  - Pictures invented to explain (the list chain, the board, the clotheslines) are tagged *illustration* the first time they appear. Every value drawn in them comes from the check scripts.
- **Recurring elements** (series-wide, not counted as repeated devices):
  - **The code panel**: JetBrains Mono on the dark board, WhyML keywords in the series green.
  - **The goal-status chip**: a green check (proved), an amber question mark (not proved), a red cross (invalid), a grey clock (timeout). Here it appears beside goals in S0.2, S1.6, S3.4, S4.5, S5.3 and S5.8.
  - **The Toolkit card** (S0.2, and its callback in S7.1).
  - **The countdown ring.**
  - **The three keys**: `variant`, `raise`, `invariant`, introduced in S0.1, then lit one by one as each tool is taught (S1.5, S3.3, S5.2), and all three called back in S7.1.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `roughenEdges` | S2-1 | `absurd`: the Nil branch's box crumbles at the edges. This is the road that doesn't exist. |
| `brightness` | S3-4 | the assertion as a stepping stone: it lights up, proved once and then relied on |
| `linearProgressivePixelate` | S4-4 | rows below `pos` are undecided: the further down, the coarser |
| `radialWipe` | S4-5 | `raise Solution` clears every level of recursion in one sweep |
| `levels` | S5-4 | `sequence` exists only in specifications: drawn washed out, never in running code |
| `turbulentDisplace` | S6-1 | a type invariant temporarily broken in the middle of a function: its formula ripples, then steadies at exit |

All six are among the least used in the ledger (10 uses each). *True Between Calls* used `roughenEdges` for a broken invariant and `radialWipe` for a borrow's lifetime. Both meanings differ here, and this video's broken invariant uses `turbulentDisplace`, not a ragged outline (Appendix D).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 16 min: 8 sections, 34 beats, about 12,000 characters of narration at about 13.5 characters a second (≈ 14.8 min), plus three 4 s pauses and scene gaps. |
| **Assumed audience** | A programmer who has seen a WhyML function with `requires`/`ensures`, a `for` loop with an invariant, and a goal turning green in Why3. They know what a linked list, an array and an exception are. They may not have seen a variant, a `raises` clause, `old`, `absurd` or a type invariant. |
| **Thesis** | Contracts and loop invariants say what code computes. Three more tools say more: a **variant** proves it stops, an **exception** with a `raises` clause lets it leave early and still be specified, and a **type invariant** keeps a data structure in shape everywhere it goes. Three classic problems show each one at work, and every verification condition goes through automatically. |
| **One-line answer** | A decreasing measure, a specified way out, and a rule the data always keeps. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **variant** (a value that strictly decreases at each step, in a **well-founded order**: no endless descent), **lexicographic** (compare by the first, then the next);
- **tail call**;
- **option**: `Some x` or `None`;
- **`absurd`** (code that can never run; its goal is `false`);
- **exception**, **`raise`**, **`try … with`**, **`raises`** clause;
- **assertion as a cut** (a stepping stone: proved, then assumed);
- **`old`** (the value at function entry);
- **partial solution**, **prefix**;
- **type invariant**, **witness** (`by`);
- **logic function** (usable in specifications only);
- **smart constructor**;
- **amortized** (an occasional big cost spread over many cheap operations).

### Notation on screen
- WhyML code exactly as the source prints it (`->`, `/\`, `\/`, `<>`, `!x`, `:=`, `<-`), in JetBrains Mono.
- In prose captions: ≤ ≥ ≠, and ⇒ (never ⟹).
- The list `[3, 8, 0, 5, 0]` is the running list example (*illustration*; answers from `part3-search.py`).
- The 8 × 8 board uses the first solution the search finds: columns `0, 4, 7, 5, 2, 6, 1, 3` (`part3-queens.py`).
- The queue pause uses front `[1]`, rear `[2]`, enqueue `3` (`part3-queue.py`).
- Series colours: green #4fb37a = proved / kept; amber #e0a84a = unknown / not yet; rose for broken or failing; the three keys in lilac.

### Pause beats (4 s countdown ring each)
1. S2.3: *What loop invariant makes the while version's proof go through?*
2. S4.6: *`queens` returns normally on a 3 × 3 board. What exactly has been proved?*
3. S5.8: *Front is `[1]`, rear is `[2]`. Enqueue `3`. What are the two lists afterwards?*

---

## S0. Three new promises (~1.0 min)

**S0.1: More than a contract**
- A contract says what a function needs and what it gives back. Here are three programs that need more than that. A search down a list, where we want proof that it stops. A solver for the N-queens puzzle that leaves a loop the moment it finds trouble, where we want proof that leaving early is safe. And a queue built from two lists, which must stay in a particular shape after every operation. WhyML has a tool for each: a variant, an exception, and a type invariant. All three programs are verified, and every one of their goals is proved automatically.
- *On screen:* three cards: *a list search: does it stop?*, *N-queens: can it leave early?*, *a two-list queue: does it keep its shape?* Three keys: `variant`, `raise`, `invariant`.

*Animation, slide S0-1*
- Three program cards stand side by side, each with a small brass keyhole at its lower edge and its question above.
- On "a variant, an exception, and a type invariant", three lilac keys drop from the top edge, one above each keyhole, and hang there unturned: they'll turn when each tool is taught.
- End state: three cards, three hanging keys, the title *Stops, Leaves Early, Keeps Its Shape*.

**S0.2: What we build on (Toolkit)**
- A quick reminder of the pieces this builds on. A module starts with `use` lines that bring in parts of the standard library. A function's contract has `requires` clauses, which the caller must establish, and `ensures` clauses, which the function promises; inside them, `result` names the return value. A loop carries an invariant: true before the loop, and kept by every pass. Why3 turns all of this into goals for automatic provers and shows each goal's status: a green check when it's proved, an amber question mark when it isn't.
- *On screen:* **Toolkit card**: `use int.Int`; `requires { … }` *the caller's duty*; `ensures { … result … }` *the function's promise*; `invariant { … }` *true before the loop, kept by each pass*; goal-status chips ✓ and ?.

*Animation, slide S0-2*
- The Toolkit card slides up from the bottom edge, its four rows typing in one per clause as the narration names them.
- On "green check … amber question mark", two goal-status chips pop in at the card's foot: ✓ in green, ? in amber (recurring element, first appearance).

---

## S1. Searching a list (~3.3 min)

**S1.1: The task**
- First task. Given a linked list of integers, find the index of the first element equal to zero. If there's no zero, return the length of the list. Otherwise, the element at the returned index must be zero, and every element before it must be non-zero. For this list, the answer is two. For a list with no zero, like four, seven, one, the answer is three.
- *On screen:* *find the index of the first 0; if there is none, return the length*; `[3, 8, 0, 5, 0]` → `2`; `[4, 7, 1]` → `3` (*illustration*).

*Animation, slide S1-1*
- `3 8 0 5 0` drawn as five linked cells, arrows between them, index numbers 0–4 underneath (*illustration*).
- On "the first element equal to zero", a horseshoe magnet sweeps in from the left above the chain. It passes over 3 and 8, and the 0 at index 2 jumps up and clicks onto it; the second 0, at index 4, stays put. The answer `2` prints under the magnet.
- On "four, seven, one", a second chain `4 7 1` slides in below. The magnet sweeps its whole length without a click and parks one cell past the end, over a dashed empty slot labelled `3`.

**S1.2: Lists from the library**
- The list is never changed, so we can use the standard library's polymorphic lists. A list is an algebraic type: either `Nil`, or `Cons` of a head and the rest. `list.Length` provides `length`, and `list.Nth` provides `nth`, which returns an option: `Some` of the element when the index is in range, and `None` when it isn't. `use export` brings these in and passes them on to any module that uses this one.
- *On screen:*
  ```
  module SearchingALinkedList
    use int.Int
    use option.Option
    use export list.List
    use export list.Length
    use export list.Nth
  ```
  `nth 2 l = Some 0`, `nth 9 l = None` (for `l = [3, 8, 0, 5, 0]`). `use option.Option` carries a small *corrected* tag: the source's full listing leaves it out (Appendix C).

*Animation, slide S1-2*
- Beside the code, a small cabinet of numbered drawers 0–4 stands under the chain, one drawer per cell.
- On "`Some` of the element", drawer 2 slides open and a capsule rises from it, printed `Some 0`.
- On "`None` when it isn't", the cabinet's ghost drawer 9 (dashed, past the end) slides open and nothing rises. An empty tray reads `None`.

**S1.3: Two predicates**
- Two predicates name the two outcomes. `zero_at l i` says the element at index `i` is zero and no earlier one is. `no_zero l` says no index in range holds a zero. Both compare with `Some 0`, because `nth` returns an option.
- *On screen:*
  ```
  predicate zero_at (l: list int) (i: int) =
    nth i l = Some 0 /\ forall j. 0 <= j < i -> nth j l <> Some 0

  predicate no_zero (l: list int) =
    forall j. 0 <= j < length l -> nth j l <> Some 0
  ```

*Animation, slide S1-3*
- The chain `3 8 0 5 0` again. On "`zero_at l i`", a green highlighter stroke lands on cell 2. Grey hatching marked `≠ 0` sweeps over cells 0 and 1 to its left, matching the `forall j. 0 <= j < i` clause, which lights in step.
- On "`no_zero l`", the chain swaps for `4 7 1`, and the grey hatching runs its whole length, matching `0 <= j < length l`.

**S1.4: The recursive search**
- Here's the search as a recursive function. It carries an index, `i`, along with the list. On `Nil`, it returns `i`. On `Cons x r`, it returns `i` if `x` is zero; otherwise it searches the rest, `r`, with `i` plus one. Passing the index along makes the recursive call the last thing the function does, a tail call. A simpler version would return zero on `Nil` and one plus the search of the rest, with no extra argument, but it's less efficient.
- *On screen:*
  ```
  let rec search (i: int) (l: list int) : int =
    match l with
    | Nil      -> i
    | Cons x r -> if x = 0 then i else search (i+1) r
    end
  ```
  *tail call: the recursive call is the last step*

*Animation, slide S1-4*
- One call slot, a rounded box, reads `search 0 [3, 8, 0, 5, 0]`.
- On "searches the rest … with `i` plus one", the slot's label rewrites itself in place: `search 1 [8, 0, 5, 0]`, then `search 2 [0, 5, 0]`, then the slot collapses to the answer `2`. It's the same box every time; no new boxes pile up.
- On "a simpler version", a faint second column shows what the non-tail version would do. Boxes `1 + …` stack up three high, each waiting for the one below. They fade out on "less efficient".

**S1.5: Why it stops: the variant**
- Before the result: termination. A recursive function needs a variant, a value that strictly decreases at every recursive call in a well-founded order, one with no endless descent. Here, the variant is the list itself. Each call receives `r`, a strict part of `l`, so the list keeps getting smaller and can't do so forever. Variants aren't limited to lists and other algebraic values. A non-negative integer works, `length l` for instance, and so does any type with a well-founded order. List several terms with commas, and they're compared lexicographically: by the first, and on a tie, by the next.
- *On screen:* `let rec search (i: int) (l: list int) : int variant { l } = ...`; *variant: decreases at every call, and can't decrease forever*; *also: a non-negative int (`length l`), any well-founded order, several terms with commas: compared lexicographically*.

*Animation, slide S1-5*
- The list is drawn as a collapsing telescope of five nested tubes, labelled 3, 8, 0, 5, 0 from the eyepiece end.
- On "Each call receives `r`", the outermost tube slides into the next with a soft click, leaving four, then three. Each click lights `variant { l }` in the code.
- On "can't do so forever", the telescope bottoms out at its last tube: there's nothing left to slide.
- On "a variant", the first lilac key (from S0.1) turns in its keyhole on the list-search card in the corner (recurring element).
- On "compared lexicographically", two chips appear beside it: `(2, 0)` and then `(1, 9)`, with a `<` sliding between them: *smaller, because the first number fell*.

**S1.6: The two-way promise**
- `search` has no precondition. Its postcondition has two cases. Either a zero was found: the result lies between `i` and `i` plus the length of `l`, and `zero_at` holds at result minus `i`. Or no zero was found, and the result is exactly `i` plus the length of `l`, with `no_zero l`. Solving the original problem is one call: `search_list` starts the search at zero. Every goal in this module is proved automatically.
- *On screen:*
  ```
  let rec search (i: int) (l: list int) : int variant { l }
    ensures { (i <= result < i + length l /\ zero_at l (result - i))
           \/ (result = i + length l /\ no_zero l) }
  = match l with
    | Nil -> i
    | Cons x r -> if x = 0 then i else search (i+1) r
    end

  let search_list (l: list int) : int
    ensures { (0 <= result < length l /\ zero_at l result)
           \/ (result = length l /\ no_zero l) }
  = search 0 l
  ```

*Animation, slide S1-6*
- A signpost with two arms grows out of the `\/` in the postcondition. The left arm reads *found: `zero_at`*, and the right arm reads *not found: `no_zero`*.
- On "Either a zero was found", the `[3, 8, 0, 5, 0]` chip walks down the left road. On "Or no zero was found", the `[4, 7, 1]` chip walks down the right.
- On "proved automatically", goal-status chips for `search`'s goals and `search_list`'s goals turn green one after another.

---

## S2. The same search, as a loop (~2.5 min)

**S2.1: `head`, `tail` and `absurd`**
- The same search can be written as a while loop. That needs references, from `ref.Ref`, and `list.HdTl`, whose `hd` and `tl` return options because they're partial. Inside the loop, it's simpler to have versions that don't return options but have preconditions instead. `head` requires a non-empty list and returns its first element. Its `Nil` branch says `absurd`: code that can never run. `absurd` produces the goal `false`, which can only be proved because the precondition rules `Nil` out. `tail` is defined the same way.
- *On screen:*
  ```
  let head (l: list 'a) : 'a
    requires { l <> Nil } ensures { hd l = Some result }
  = match l with Nil -> absurd | Cons h _ -> h end

  let tail (l: list 'a) : list 'a
    requires { l <> Nil } ensures { tl l = Some result }
  = match l with Nil -> absurd | Cons _ t -> t end
  ```
  *`absurd`: unreachable code; its goal is `false`*

*Animation, slide S2-1*
- `head`'s `match` is drawn as two paths branching right from the function's entrance. The entrance is a gate labelled `requires { l <> Nil }`.
- On "code that can never run", the `Nil` path's box crumbles at its edges (`roughenEdges`), like a ledge broken off a cliff. The `Cons` path stays crisp.
- On "the goal `false`", a goal chip `false` appears on the crumbling box, amber at first. On "the precondition rules `Nil` out", the gate's label glows, a line runs from the gate to the chip, and the chip turns green.

**S2.2: The loop and its variant**
- Now the loop. A reference `i` holds the index, and a reference `s` holds the part of the list still to scan. While `s` isn't empty and its head isn't zero, add one to `i` and move `s` to its tail. A loop's variant works like a recursive function's: it must strictly decrease on every pass, and here it's the list `s`. The postcondition is exactly `search_list`'s. What's missing is the loop invariant, which is left for us to write.
- *On screen:*
  ```
  let search_loop (l: list int) : int
    ensures { ... same postcondition as in search_list ... }
  = let i = ref 0 in
    let s = ref l in
    while not (is_nil !s) && head !s <> 0 do
      invariant { ... }
      variant   { !s }
      i := !i + 1;
      s := tail !s
    done;
    !i
  ```

*Animation, slide S2-2*
- The chain `3 8 0 5 0` with a long bracket underneath, labelled `s`, spanning all five cells, and a counter box `i = 0` at its left end.
- On "add one to `i` and move `s` to its tail", the bracket's left end steps right one cell, and the counter ticks to `1`. It steps again and the counter ticks to `2`; the bracket now starts at the 0. On "its head isn't zero", the loop condition line flashes amber and the stepping stops.
- On "here it's the list `s`", the bracket's length label (5, 4, 3) glows beside `variant { !s }`.
- On "left for us to write", the `invariant { ... }` line pulses amber.

**S2.3: Pause: what invariant?**
- Before the answer: what loop invariant makes this proof go through? Think about what `i` and `s` mean at the top of each pass.
- *[4 s countdown]*
- *On screen during the countdown:* the question, the `search_loop` code with `invariant { ... }` highlighted, the countdown ring.

*Animation, slide S2-3*
- Nothing moves. Only the question, the code and the countdown ring are on screen.

**S2.4: One invariant that works**
- One that works has three parts. First, `i` is never negative. Second, `s` is exactly `l` with its first `i` elements dropped: `i` plus the length of `s` is the length of `l`, and element `j` of `s` is element `i` plus `j` of `l`. Third, none of the first `i` elements is zero. At the start, `i` is zero and `s` is `l`, so all three hold. Each pass moves one non-zero element from `s` into the checked part, so they still hold. When the loop stops, either `s` is empty and there's no zero, or its head is zero, and that zero sits at index `i`. That's the postcondition. This invariant is our own: we checked it by running the loop on twenty thousand random lists, not with Why3.
- *On screen (illustration: written for this video):*
  ```
  invariant { 0 <= !i /\ !i + length !s = length l }
  invariant { forall j. 0 <= j -> nth j !s = nth (!i + j) l }
  invariant { forall j. 0 <= j < !i -> nth j l <> Some 0 }
  ```
  *checked on 20,000 random lists*

*Animation, slide S2-4*
- A dashed scissor line drops between cells at position `i` on the chain, cutting it into a left piece labelled *checked* and a right piece labelled `s`.
- On "dropped", the right piece lifts and slides down to sit under the full list, aligned at its first cell. Faint vertical guides pair `nth j !s` with `nth (!i + j) l`, and the second invariant line lights.
- On "none of the first `i` elements is zero", the left piece gets the grey `≠ 0` hatching, and the third line lights.
- On "that zero sits at index `i`", the scissor line stands right before the 0 at index 2.

---

## S3. N-queens: checking one row (~2.7 min)

**S3.1: The puzzle and the board**
- Second program, and the hardest of the three. Place N queens on an N-by-N chessboard so that no queen can capture another. The program must return a placement if there is one, and say so if there isn't. A placement is an array of N numbers: the queen on row `i` sits in column `board[i]`, so one queen per row is built into the representation. The algorithm is plain backtracking: place a queen on each row in turn, and back up when stuck.
- *On screen:* `module NQueens`, `use int.Int`, `use array.Array`; *board[i] = the column of the queen on row i*; an 8 × 8 placement and its array `[0, 4, 7, 5, 2, 6, 1, 3]` (*illustration*; a real solution, from `part3-queens.py`).

*Animation, slide S3-1*
- An 8 × 8 board with eight queens in the placement above.
- On "an array of N numbers", each row of the board slides left and folds up until only its queen's square remains, and the square becomes a number: its column. The eight rows stack into one vertical array `0 4 7 5 2 6 1 3`, with row indices on its left.
- On "one queen per row is built in", a single bracket spans the array: *one slot per row*.

**S3.2: When do two queens clash?**
- First, a predicate for two rows. Queens on rows `pos` and `q` don't attack each other when three things hold: they're in different columns, and neither difference of columns equals the distance between the rows, `pos` minus `q`. Those are the two diagonals. `is_consistent` says row `pos` is consistent with every earlier row.
- *On screen:*
  ```
  predicate consistent_row (board: array int) (pos: int) (q: int) =
    board[q] <> board[pos] /\
    board[q] - board[pos] <> pos - q /\
    board[pos] - board[q] <> pos - q

  predicate is_consistent (board: array int) (pos: int) =
    forall q. 0 <= q < pos -> consistent_row board pos q
  ```

*Animation, slide S3-2*
- A 5 × 5 corner of a board: a queen on row `pos` = 3 and one on row `q` = 1 (*illustration*).
- On "different columns", a vertical sight line rises from the lower queen. It misses the upper queen and goes dark, and the first conjunct lights green. On "neither difference of columns", the two diagonal sight lines rise; each misses and goes dark, lighting its conjunct.
- On "`is_consistent`", sight lines fan up to rows 0, 1 and 2 at once and all go dark.

**S3.3: Leaving the loop early**
- To decide that predicate efficiently, the check should stop at the first attacking queen. WhyML does that with an exception. `exception Inconsistent int` declares one that carries an integer: the attacker's row. The check scans rows zero to `pos` minus one inside a `try`. Each of the three tests can raise `Inconsistent q`, which jumps straight out of the loop to the handler. If the loop finishes, the answer is true. The loop invariant says every row scanned so far is consistent.
- *On screen:* `exception Inconsistent int`, then lines 4–15 of `check_is_consistent`:
  ```
  = try
      for q = 0 to pos - 1 do
        invariant {
          forall j:int. 0 <= j < q -> consistent_row board pos j
        }
        let bq   = board[q]   in
        let bpos = board[pos] in
        if bq        = bpos    then raise (Inconsistent q);
        if bq - bpos = pos - q then raise (Inconsistent q);
        if bpos - bq = pos - q then raise (Inconsistent q)
      done;
      True
  ```

*Animation, slide S3-3*
- The `for` loop's body is framed by a thin loop bracket.
- On "raise `Inconsistent q`", the second `raise` line throws a small rose ball printed `q = 1`. It arcs over the remaining lines, clears the bracket and `done;`, and lands at the panel's lower edge in a waiting mitt labelled `with Inconsistent q ->`. The lines it skipped dim for a moment.
- On "an exception", the second lilac key turns in the N-queens card's keyhole (recurring element).

**S3.4: The handler, the cut and the contract**
- The handler doesn't just return false. First it asserts that row `q` really is inconsistent with row `pos`. An assertion is a stepping stone: it's proved on its own, then assumed for the rest. Here it splits one goal into two easier ones for the automatic provers, which is why it's called a cut. The contract sums it up. Given a valid row, the result is true exactly when the row is consistent; the double arrow says both directions at once.
- *On screen:*
  ```
  let check_is_consistent (board: array int) (pos: int) : bool
    requires { 0 <= pos < length board }
    ensures  { result <-> is_consistent board pos }
  = try
      ...
    with Inconsistent q ->
      assert { not (consistent_row board pos q) };
      False
    end
  ```
  *assert: proved here, then assumed: a cut*

*Animation, slide S3-4*
- Two goal-status chips stand far apart: *the handler's state* on the left, and *`result <-> is_consistent`* on the right, with a gap between them like a river.
- On "a stepping stone", the `assert` line drops into the gap as a flat stone. It brightens to full white (`brightness`) as its own goal chip turns green: *proved here*.
- On "then assumed for the rest", the right chip turns green, and a line runs from the lit stone to it.
- On "both directions at once", the `<->` sprouts arrowheads at both ends.

---

## S4. N-queens: the search (~3.7 min)

**S4.1: Partial solutions**
- The search extends a partial solution: a board filled in up to some row. Two predicates describe one. `is_board` says every column number before `pos` is on the board. `solution` adds that each of those rows is consistent with the rows above it. A full solution is `solution board n`. The search won't change the prefix it's given, so a third predicate compares two boards on their first `pos` rows: `eq_board`.
- *On screen:*
  ```
  predicate is_board (board: array int) (pos: int) =
    forall q. 0 <= q < pos -> 0 <= board[q] < length board

  predicate solution (board: array int) (pos: int) =
    is_board board pos /\
    forall q. 0 <= q < pos -> is_consistent board q

  predicate eq_board (b1 b2: array int) (pos: int) =
    forall q. 0 <= q < pos -> b1[q] = b2[q]
  ```

*Animation, slide S4-1*
- Two boards' arrays stand side by side as two combs, with teeth hanging down, one tooth per row, each tooth's length its column.
- A sliding divider marked `pos = 3` drops across both combs. On "`eq_board`", the two combs slide together tooth by tooth above the divider: their first three teeth match exactly and click into place. Below it they differ, and the mismatch doesn't matter (grey).

**S4.2: Success is an exception**
- The search signals success by raising another exception: `Solution`. That flips the usual roles: finding a placement makes the function leave abruptly, and returning normally means the search failed. `bt_queens` takes the board, its size `n`, and the row `pos` to start from. It terminates because `n` minus `pos` decreases: each recursive call starts one row further down. It requires a board of length `n`, `pos` between zero and `n`, and a partial solution up to `pos`.
- *On screen:*
  ```
  exception Solution

  let rec bt_queens (board: array int) (n: int) (pos: int) : unit
    variant  { n - pos }
    requires { 0 <= pos <= n = length board }
    requires { solution board pos }
  ```

*Animation, slide S4-2*
- `bt_queens` is drawn as a box with two exits on its right side. The upper exit is a plain doorway; the lower one is a hatch marked `Solution`.
- On "flips the usual roles", each exit's sign flips over like a hinged plate. The doorway's sign reads *returned normally: nothing found*; the hatch's reads *raised `Solution`: found one*.
- On "`n` minus `pos` decreases", a small counter beside `variant { n - pos }` reads 8, 7, 6 … for three steps.

**S4.3: What each exit promises**
- The contract covers both exits. On a normal return, two things hold. First, the prefix is unchanged: `eq_board board (old board) pos`, where `old board` means the board as it was when the function was called. Second, no board of size `n` that agrees with this prefix is a solution: the search failed because there was nothing to find. On the exceptional exit, `raises Solution` promises the board is now a full solution.
- *On screen:*
  ```
    ensures  { eq_board board (old board) pos }
    ensures  { forall b:array int. length b = n -> is_board b n ->
                 eq_board board b pos -> not (solution b n) }
    raises   { Solution -> solution board n }
  ```
  *`old board`: the board when the function was called*

*Animation, slide S4-3*
- The board as it was at the call, copied onto a sheet of tracing paper labelled `old board`.
- On "the prefix is unchanged", the tracing paper lowers onto the current board. Its first `pos` rows line up exactly with the board's, and those rows glow green. The rows below don't line up, and that's allowed.
- On "`raises Solution`", the tracing paper lifts away, and the hatch from S4-2 lights with the third clause beside it.

**S4.4: The search loop**
- The body is short. If `pos` equals `n`, every row is filled, so raise `Solution`. Otherwise, try every column `i` for row `pos`. Put the queen there, check it against the rows above, and if it's consistent, recurse on the next row. The loop invariant has two parts. The prefix is still the board the function received: inside a loop, `old` still means the function's entry, which is exactly what's wanted here. And no solution extends the prefix with a queen in row `pos` left of column `i`, because every column already tried led nowhere.
- *On screen:*
  ```
  = if pos = n then raise Solution;
    for i = 0 to n - 1 do
      invariant { eq_board board (old board) pos }
      invariant { forall b:array int.  length b = n -> is_board b n ->
        eq_board board b pos -> 0 <= b[pos] < i -> not (solution b n) }
      board[pos] <- i;
      if check_is_consistent board pos then bt_queens board n (pos + 1)
    done
  ```

*Animation, slide S4-4*
- A 6 × 6 board mid-search (*illustration*; states from the search's own run, `part3-queens.py`): rows 0–1 placed and crisp.
- Rows 2–5 are undecided: the further down, the coarser the pixels (`linearProgressivePixelate`).
- On "try every column `i` for row `pos`", the queen on row 2 steps right column by column. Each column it leaves gets a pale *tried: no solution* shading, and that region grows rightward in step with the `0 <= b[pos] < i` clause.
- On "recurse on the next row", row 3's pixels sharpen by one step as the search moves down to it.

**S4.5: Out in one jump**
- When the last row is filled, `raise Solution` leaves every level of the recursion at once, and the board holds the placement. The wrapper, `queens`, starts the search at row zero. Its postcondition is simpler: on a normal return, no board of size `n` at all is a solution, and if `Solution` is raised, the board is one. With a few helper lemmas, kept in the example's sources but not shown here, every goal is proved automatically, the lemmas included.
- *On screen:*
  ```
  let queens (board: array int) (n: int) : unit
    requires { length board = n }
    ensures  { forall b:array int.
                 length b = n -> is_board b n -> not (solution b n) }
    raises   { Solution -> solution board n }
  = bt_queens board n 0
  ```

*Animation, slide S4-5*
- Eight translucent call panels, `bt_queens … 0` through `bt_queens … 8`, stand fanned one behind another, the deepest at the front.
- On "leaves every level of the recursion at once", a radial wipe (`radialWipe`) sweeps clockwise from the deepest panel's centre. In one turn it clears all eight panels and reveals `queens` underneath, holding the full board `0 4 7 5 2 6 1 3`.
- On "proved automatically", a row of goal-status chips under `queens` turns green.

**S4.6: Pause: a normal return**
- Before the answer: `queens` returns normally on a 3-by-3 board. What exactly has been proved?
- *[4 s countdown]*
- That no placement exists at all. With `pos` at zero, the prefix is empty, so the promise for a normal return covers every board of size three. Running the search agrees. For boards of size one to eight, the number of solutions is one, zero, zero, two, ten, four, forty and ninety-two. For sizes two and three it returns normally; for all the others it raises `Solution`.
- *On screen during the countdown:* the question, `queens`'s contract, the ring. Then: *no 3 × 3 placement exists*; solution counts n = 1…8: `1 0 0 2 10 4 40 92` (`part3-queens.py`).

*Animation, slide S4-6*
- During the countdown, nothing moves.
- On "no placement exists at all", the `forall b` clause of `queens`'s ensures lights, and a small 3 × 3 board appears beside it with the empty-prefix divider at row 0.
- On "the number of solutions", eight bars rise along a baseline labelled n = 1…8 to their counts. Bars 2 and 3 stay at zero, drawn as dashed outlines, with a *returns normally* tag. The others carry a small hatch icon: *raises `Solution`*.

---

## S5. A queue from two lists (~3.9 min)

**S5.1: Two lists make a queue**
- Third program: a well-known purely functional queue, built from two lists. Elements are pushed onto the head of the rear list and popped off the head of the front list. The queue's contents are the front list followed by the rear list reversed. To keep popping cheap, the front list is always kept at least as long as the rear one. The task is to implement `empty`, `head`, `tail` and `enqueue`, prove that the length rule is kept, and prove that a user of the queue sees an ordinary sequence.
- *On screen:* *front: pop here*; *rear: push here*; *contents = front, then rear reversed*; *rule: length front ≥ length rear*.

*Animation, slide S5-1*
- Two clotheslines strung across the board (*illustration*). The front line has pegged cards `1 2` reading left to right, with a *pop* arrow at its left end. The rear line has cards `4 3` pegged right to left, with a *push* arrow at its left end.
- On "followed by the rear list reversed", the rear cards' shadows drop and flip onto the end of the front line, and the reading order `1 2 3 4` underlines in green.
- On "at least as long", the front line's two cards and the rear line's two cards pair off with thin ties, and none is left over on the rear: *2 ≥ 2*.

**S5.2: A record with a rule**
- The queue is a polymorphic record with four fields: the two lists, plus their lengths, stored so they needn't be recomputed. `list.ListRich`, a combined theory, brings in length, reversal and concatenation. Then comes the invariant: `length front` equals `lenf`, which is at least `length rear`, which equals `lenr`. A chain of comparisons like this one means each neighbouring pair. A type invariant is a property every value of the type must have. Why3 assumes it whenever a queue enters a function, and requires it whenever a queue leaves one, whether newly built or modified.
- *On screen:*
  ```
  module AmortizedQueue
    use int.Int
    use option.Option
    use export list.ListRich

    type queue 'a = { front: list 'a; lenf: int;
                      rear : list 'a; lenr: int; }
    invariant { length front = lenf >= length rear = lenr }
  ```
  *a chain: `length front = lenf`, `lenf >= length rear`, `length rear = lenr`*; *assumed on entry to every function, required on exit*

*Animation, slide S5-2*
- Four round gauges on an instrument panel: *length front*, *lenf*, *length rear*, *lenr*, their needles at 2, 2, 2, 2.
- On "means each neighbouring pair", three links snap between neighbouring gauges, labelled `=`, `>=`, `=`, each lighting green as its pair agrees.
- On "a type invariant", the third lilac key turns in the queue card's keyhole (recurring element).

**S5.3: Proof that such a queue can exist**
- One more line: `by`, followed by a record with both lists empty and both lengths zero. A type with an invariant might have no values at all, and reasoning about such a type would let you prove anything. So Why3 asks for proof that at least one value satisfies the invariant. Without `by`, that's a goal with an *exists* in it, which provers find harder. With `by`, it's a check of one example: zero equals zero, which is at least zero, which equals zero.
- *On screen:*
  ```
    invariant { length front = lenf >= length rear = lenr }
    by { front = Nil; lenf = 0; rear = Nil; lenr = 0 }
  ```
  *without `by`: prove some queue exists; with `by`: check this one*

*Animation, slide S5-3*
- A museum plinth under a glass case, labelled `by`. On "a record with both lists empty", the record `{ Nil; 0; Nil; 0 }` sets down on the plinth as the type's display specimen.
- On "a goal with an exists in it", an amber goal chip *some queue exists* floats beside the case. On "a check of one example", the four gauges from S5-2 show 0, 0, 0, 0 on the plinth's label, their links light, and the chip turns green.

**S5.4: A view for specifications only**
- To state what the operations do, a function, `sequence`, builds the queue's contents: front, followed by rear reversed. It's a logic function, so it can be used only in specifications, never in running code. `empty` returns the empty record and promises that its sequence is `Nil`. Another promise is implicit: the returned queue satisfies the invariant, so Why3 checks that here. The return type, `queue 'a`, ties down the type variable, which the type checker needs.
- *On screen:*
  ```
    function sequence (q: queue 'a) : list 'a =
      q.front ++ reverse q.rear

    let empty () : queue 'a
      ensures { sequence result = Nil }
    = { front = Nil; lenf = 0; rear = Nil; lenr = 0 }
  ```
  *logic function: specifications only*; *implicit: the result satisfies the invariant*. A *corrected* note on `: queue 'a`: *the return type does this; there is no cast in the code* (Appendix C).

*Animation, slide S5-4*
- The code panel at full contrast. On "used only in specifications", the `sequence` lines wash out, their tonal range squeezed to pale greys (`levels`), like a plan drawn on a blueprint layer above the running code. `empty` stays fully dark and crisp.
- On "Another promise is implicit", a dotted line `ensures { invariant holds }` fades in under `empty`'s contract, labelled *implicit*. Then it turns into a small green goal chip.

**S5.5: `head` needs the invariant**
- `head` requires a non-empty sequence and returns its first element. The code just takes the head of the front list: `let Cons x _ = q.front`. That pattern only fits a non-empty list, so Why3 must prove the front isn't `Nil`. The precondition alone can't do that, but the invariant can: if the front were empty, the rear would be no longer, so empty too, and the whole sequence would be `Nil`.
- *On screen:*
  ```
    let head (q: queue 'a) : 'a
      requires { sequence q <> Nil }
      ensures  { hd (sequence q) = Some result }
    = let Cons x _ = q.front in x
  ```
  *front = Nil ⇒ rear = Nil (invariant) ⇒ sequence q = Nil: impossible*

*Animation, slide S5-5*
- The pattern `Cons x _` drawn as a socket shape that only a non-empty list's plug fits.
- On "if the front were empty", three reasoning steps light up left to right as a fuse train of small sparks: `front = Nil` → `rear = Nil` (the invariant's link from S5-2 flashes) → `sequence q = Nil` → it hits `requires { sequence q <> Nil }` and stops with a ✗: *impossible*. The socket clicks shut on a non-empty front.

**S5.6: The smart constructor**
- `tail` and `enqueue` both build a new queue from two lists that may break the rule, so one helper handles that: `create`, a smart constructor. It takes the two lists with their lengths, passed in to avoid recomputing them. If the front is at least as long, it simply builds the record. Otherwise it empties the rear: the new front is the old front followed by the rear reversed. Reversing takes time, but it happens rarely enough that the cost is spread out, amortized, over all the queue's operations.
- *On screen:*
  ```
    let create (f: list 'a) (lf: int) (r: list 'a) (lr: int) : queue 'a
      requires { lf = length f /\ lr = length r }
      ensures  { sequence result = f ++ reverse r }
    = if lf >= lr then
        { front = f; lenf = lf; rear = r; lenr = lr }
      else
        let f = f ++ reverse r in
        { front = f; lenf = lf + lr; rear = Nil; lenr = 0 }
  ```
  *amortized: an occasional big cost, spread over many cheap operations*

*Animation, slide S5-6*
- The two clotheslines from S5-1, with front `1` and rear `3 2`, so the rear is longer.
- On "Otherwise it empties the rear", the whole rear line unhooks and swings over, card order flipping as it turns. It joins the end of the front line, which now reads `1 2 3`, and the rear line hangs empty.
- On "amortized", a small tally under the lines adds one tick per cheap push and three ticks for the rebuild, and the ticks spread out evenly along the timeline.

**S5.7: `tail` and `enqueue`, one line each**
- With `create`, `tail` takes the rest of the front and rebuilds, and `enqueue` pushes onto the rear and rebuilds. Each promise is about sequences: `tail` drops the first element, and `enqueue` appends `x` at the end.
- *On screen:*
  ```
    let tail (q: queue 'a) : queue 'a
      requires { sequence q <> Nil }
      ensures  { tl (sequence q) = Some (sequence result) }
    = let Cons _ r = q.front in
      create r (q.lenf - 1) q.rear q.lenr

    let enqueue (x: 'a) (q: queue 'a) : queue 'a
      ensures { sequence result = sequence q ++ Cons x Nil }
    = create q.front q.lenf (Cons x q.rear) (q.lenr + 1)
  ```

*Animation, slide S5-7*
- A funnel labelled `create` sits at the centre. On "`tail` takes the rest of the front", a short arrow from the `tail` panel pours `r`, `q.lenf - 1`, `q.rear` and `q.lenr` into the funnel. On "`enqueue` pushes onto the rear", a second arrow from `enqueue` pours `q.front`, `q.lenf`, `Cons x q.rear` and `q.lenr + 1` in.
- Both times, a well-formed queue drops out of the funnel's spout.

**S5.8: Pause: one enqueue**
- Before the answer: the front list is one, and the rear list is two. Enqueue three. What are the two lists afterwards?
- *[4 s countdown]*
- Pushing three onto the rear makes it three, two: two elements, against one in front, which breaks the rule. So `create` rebuilds: the new front is one, two, three, and the rear is empty. The sequence is one, two, three either way. Every goal in this module is proved automatically. Notice what's proved: the invariant, and the sequence each operation produces. How fast the queue runs isn't part of the proof.
- *On screen during the countdown:* the question, the clotheslines with front `[1]` and rear `[2]`, `enqueue`'s one line, the ring. Then: front `[1, 2, 3]`, rear `[]`; *sequence `[1, 2, 3]`*; *proved: the invariant and the sequence. Not proved: the running time* (`part3-queue.py`).

*Animation, slide S5-8*
- During the countdown, nothing moves.
- On "makes it three, two", card `3` pegs onto the rear line's left end, ahead of `2`, and the S5-2 gauges flash rose: *1 < 2*. On "`create` rebuilds", this time without the swing from S5-6, the rear cards fade out and reappear on the front line one at a time, in order `2`, `3`, and the gauges return to green: *3 ≥ 0*.
- On "isn't part of the proof", a stopwatch icon appears beside the result. It is outlined, empty and grey, with the caption *not proved*.

---

## S6. The rules of type invariants (~1.7 min)

**S6.1: Broken in the middle**
- One small record shows the rules. Type `t` has a mutable integer, `a`, and a boolean, `b`, with the invariant: if `b` is true, then `a` is at least zero. A function may break the invariant temporarily, as long as it's restored before the function exits. This one subtracts one from `a`, which can break it, then sets `a` to zero, which restores it. It verifies.
- *On screen:*
  ```
  type t = { mutable a: int; b: bool }
    invariant { b = true -> a >= 0 }

  let f (x: t) = x.a <- x.a - 1; x.a <- 0
  ```
  A trace (*illustration*; states from `part3-invariant.py`): `a = 0, b = true` ✓ → `a = −1` ✗ → `a = 0` ✓.

*Animation, slide S6-1*
- The invariant's formula, `b = true -> a >= 0`, floats above a small record card showing `a = 0`, `b = true`.
- On "subtracts one from `a`", the card reads `a = −1`, and the formula above it starts to ripple and churn like disturbed water (`turbulentDisplace`), its colour shifting to rose.
- On "sets `a` to zero", the card reads `a = 0`, and the ripples die away until the formula sits still and green again, just before the function's closing edge.

**S6.2: Where it must hold again**
- In the middle, three cases differ. Pass the record to another function, and the invariant must hold first, because that function assumes it. So `f1`, which calls `f` in the middle, can't be verified. Pass it to a logic predicate, and the same applies: the first `f2`, which asserts `p x`, fails too. But reading a field needs nothing: a second `f2`, which asserts that `x.a` is less than `old x.a`, verifies. And whenever a program builds a record with braces, Why3 checks the invariant right there.
- *On screen:*
  ```
  let f1 (x: t) = x.a <- x.a - 1; f x; x.a <- 0

  predicate p (x: t) = x.b
  let f2 (x: t) = x.a <- x.a - 1; assert { p x }; x.a <- 0

  let f2 (x: t) = x.a <- x.a - 1; assert { x.a < old x.a }; x.a <- 0
  ```
  ✗ *passes x to a function*; ✗ *passes x to a logic predicate*; ✓ *only reads a field*. The second `f2` carries a small tag: *a second version of `f2`* (the source reuses the name).

*Animation, slide S6-2*
- Each function is drawn as a short horizontal timeline with three tick marks for its three steps. On each timeline, a shaded band marks the stretch where the invariant may be broken.
- On "`f1`", a hand icon reaches into the band from below to take `x` (the call `f x`). The handoff point turns rose, and `f1`'s chip turns red.
- On "`p x`", the same hand icon reaches in labelled *logic*, and `f2`'s chip turns red.
- On "reading a field", a magnifier glances at `x.a` inside the band without taking `x`, and the last chip turns green.

**S6.3: In the logic, always**
- In the logic, an invariant simply always holds, so a record of this type can't be built with braces there at all. That's why the existence goal matters. It's named `t'vc`, after the type, and says there are values `a` and `b` that satisfy the invariant. A `by` clause with a witness, such as `a` equal to forty-two and `b` true, turns that goal into a simple check.
- *On screen:* `t'vc: exists a:int, b:bool. b = true -> a >= 0`; `by { a = 42; b = true }`; *in the logic: always true; no braces*.

*Animation, slide S6-3*
- The board splits into two halves, *program* on the left and *logic* on the right.
- On "can't be built with braces there", a brace pair `{ a = …; b = … }` tries to slide into the logic half and stops at a faint wall, greyed.
- On "named `t'vc`", the goal `exists a:int, b:bool. …` appears in the logic half as an amber chip. On "a witness", the values `42` and `true` drop into the `exists` slots, and the chip turns green.

---

## S7. What we added (~0.6 min)

**S7.1: Three keys**
- Three programs, three new tools. A variant proves that a loop or a recursion stops: a value that keeps decreasing, in an order with no endless descent. Exceptions let code leave early, and `raises` clauses say what holds when it does. A type invariant is a rule every value of a type keeps: assumed on entry, checked on exit, with `by` to show the type isn't empty. Along the way we met `absurd` for code that can't run, assertions as stepping stones for the provers, `old` for the value at the call, and logic functions like `sequence`, which exist only in specifications.
- *On screen:* the Toolkit card, extended: `variant { … }`; `exception E`, `raise E`, `try … with`, `raises { E -> … }`; `invariant { … } by { … }`; `absurd`; `assert` (a cut); `old x`; *logic function: specifications only*.

*Animation, slide S7-1*
- Callback to S0-1: the three program cards return, with their keys turned. On "a variant", "Exceptions" and "A type invariant", each card's keyhole glows in turn.
- On "Along the way", the Toolkit card (callback to S0-2) slides up beside them, and its new rows type in one by one. End state: the title *Stops, Leaves Early, Keeps Its Shape*.

**Storyboard notes (2026-12-15)**

- **Files.** In `part3/video/src`: `script.mjs` (TITLE *Stops, Leaves Early, Keeps Its Shape*, SLUG `why3-guide-part3`, 8 chapters) with the narration in `script/p1.mjs` (chapters 0–3) and `script/p2.mjs` (chapters 4–7); `model.ts` (every computed number on screen, asserted at load: `search` gives 2 for [3, 8, 0, 5, 0] and 3 for [4, 7, 1], `nth 2 = Some 0`, `nth 9 = None`, the loop states i 0/1/2 with |s| 5/4/3 and the three invariant lines on them, (1, 9) < (2, 0), N-queens counts 1, 0, 0, 2, 10, 4, 40, 92 for n = 1…8, first solutions for 8 and 5, the [4, 2, 6, 0] board raising `Inconsistent 1`, the 6 × 6 run states for S4.3/S4.4, the queue `create`/`enqueue`/`sequence` examples and the `t` trace a = 0, −1, 0; agrees with `check/part3-*.py`, all re-run and passing); `p3.tsx` (part-local helpers: labels, the 24 px provenance badge `Prov`, keys, keyholes, program cards, the corner key, the Toolkit card, list cells, the board, gauges, clotheslines, and `Freeze` for pause beats); `scenes/a.tsx` (S0001–S0106), `b.tsx` (S0201–S0304), `c.tsx` (S0401–S0406), `d.tsx` (S0501–S0508), `e.tsx` (S0601–S0701), `scenes/index.ts`, `scenes/thumb.tsx`. `tools/meta.mjs` has the spoken-to-written caption forms. Storyboard page: `part3/storyboard/index.html`, 216 stills in `part3/storyboard/stills/`.
- **Size.** 34 scenes (one per beat), 216 stills (one per cue plus each scene's end). Timeline **17:51** with the three 4 s pauses (S0203, S0406, S0508), scene gaps and chapter bumpers; narration alone about 17:17, estimated at 13.5 characters a second (no audio).
- **Narration tightened** by about 13 % overall (first draft estimated 20:07): shorter questions in S0001 and a shorter recap in S0701; S0102 drops the Length/Nth module names; S0403 no longer reads the `eq_board` call aloud; S0406 ends "only sizes two and three return normally"; S0508 drops "sequence either way"; S0202 adds "Here it stops at the zero." so the stop has its own cue. Identifiers are spoken in plain forms (Why M L, zero-at, no-zero, search-list, H D and T L, is-consistent, is-board, B T queens, E Q board, List Rich, len F, len R, f-one, f-two, x dot a, t-V-C, queue of alpha, p of x, Some zero, three-by-three, N-by-N), all mapped back in `tools/meta.mjs`.
- **Deviations from the animation blocks:**
  - S0204: the scissor cut starts at i = 1 as the general picture, goes back to i = 0 on "At the start" (s = l, nothing checked), then to i = 1 on "each pass" and i = 2 when the zero sits under it.
  - S0303: the raised `q = 1` ball lands beside the handler sign, not on it, so the handler's text stays readable.
  - S0304: the left bank chip reads *in the handler* (pending); the stone's word is drawn above the brightness effect so it stays legible.
  - S0401: the b2 comb's label fades as it meshes into b1.
  - S0403 and S0404 use states from a real run (tagged *illustration: states from a real run* and *a real run, n = 6*).
  - S0405 shows nine recursion panels (levels 0–8), not eight.
  - S0504: the `levels` wash is moderate (output black 0.32) so the washed code stays legible.
  - S0701 shows only the new rows, on a card titled *Toolkit, extended*.
  - The corner key's label sits inside its card, above the turned key; turned keys elsewhere lift their label clear of the bow.
  - Pause beats (S0203, S0406, S0508) use `Freeze`, now a plain wrapper: the shared `Main.tsx` holds the push-in, so nothing moves during the countdown.
  - Badges: S0102 *corrected: restored* on `use option.Option`; S0504 *corrected: there is no cast in the code*.
- **Effects** (each once, with the outline's meaning): `roughenEdges` S0201 (absurd's Nil branch crumbles), `brightness` S0304 (the assert stone lights up), `linearProgressivePixelate` S0404 (rows below pos undecided), `radialWipe` S0405 (raise Solution clears every panel), `levels` S0504 (sequence washed out), `turbulentDisplace` S0601 (the broken invariant ripples). No substitutions.
- **`series.tsx` bugs worked around (not edited):** `Illus` draws its badge at 19 px, under the 24 px floor, so the part uses `Prov` (24 px); `Code`'s title and tag text is 0.72 × size, under 24 px for sizes below 34, so no Code titles/tags are used and badges go through `Prov`.
- **Kit bug fixed locally:** `tools/meta.mjs` had literal backspace bytes where `\b` was meant in the `Why M L` pattern, so the caption rule never matched; fixed in this part's copy only (likely in every part's copy). Kit behaviour left as is: `timeline.mjs` holds the last scene 2 s.
- **Not done, per the brief:** no voicing, no MP4 render, `tools/meta.mjs` not run (it writes `out/` and `deck/`), no git.

---

**Video (2026-12-16).** `out/why3-guide-part3.mp4`, 16:09, 1920×1080 at 30 fps, 8 chapters, 34 scenes. It was voiced by Clyde on eleven_v4 (about 12,746 characters). The storyboard was rebuilt at the voiced timing (216 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the render: the opening line now fills the empty first seconds of S0-1, the magnet on S1-1 no longer covers the task, the 'by' label on S5-3 sits inside its case, and the magnifier on S6-2 is clear of the drill. It plays from `deck/`.

## Appendix A: Coverage

Every point on the source pages for this part, with the slide(s) that communicate it. *S* means spoken, *O* means on screen.

| # | Point (page) | Slide(s) | How |
|---|---|---|---|
| 1 | The task: index of the first zero in a linked list, the length if there is none; the element at the result is 0 and all earlier ones are non-zero (p.20) | S1.1 | S+O |
| 2 | The list isn't mutated, so the standard library's polymorphic algebraic lists are used (p.20) | S1.2 | S |
| 3 | `list.List`, `list.Length` (`length`), `list.Nth` (`nth`) (p.20) | S1.2 | S+O |
| 4 | `nth` returns an option, depending on whether the index is meaningful (p.20) | S1.2 | S+O |
| 5 | `use export` (the listing uses it; its meaning is explained here) (p.20) | S1.2 | S+O |
| 6 | `zero_at`: success (p.20) | S1.3 | S+O |
| 7 | `no_zero`: failure (p.20) | S1.3 | S+O |
| 8 | Recursive `search`, with the index `i` as an argument (p.21) | S1.4 | S+O |
| 9 | The extra index makes a tail call; the simpler, less efficient version is `1 + search …` (p.21) | S1.4 | S+O |
| 10 | Termination needs a variant: it strictly decreases at each recursive call in a well-founded order; here it is the list `l` (p.21) | S1.5 | S+O |
| 11 | Variants aren't limited to algebraic types: a non-negative int (`length l`) or any well-founded type (p.21) | S1.5 | S+O |
| 12 | Several variant terms, separated by commas, give a lexicographic order (p.21) | S1.5 | S+O |
| 13 | `search` has no precondition (p.21) | S1.6 | S |
| 14 | Its postcondition has two cases (p.21) | S1.6 | S+O |
| 15 | `search_list` = `search 0 l` (p.21) | S1.6 | S+O |
| 16 | All of its goals are proved automatically (p.21) | S1.6 | S+O |
| 17 | The while version needs `ref.Ref` and `list.HdTl`, whose `hd` and `tl` return options because they're partial (p.22) | S2.1 | S |
| 18 | `head` and `tail` with preconditions instead of options (p.22) | S2.1 | S+O |
| 19 | `absurd`: unreachable code, with goal `false`, provable from the precondition (p.22) | S2.1 | S+O |
| 20 | `search_loop`: refs `i` and `s`, the loop condition, the body, and the result `!i` (p.22) | S2.2 | S+O |
| 21 | A loop's variant must strictly decrease on each pass, just like a recursive function's; here it's `!s` (p.22) | S2.2 | S+O |
| 22 | Same postcondition as `search_list` (p.22) | S2.2 | S+O |
| 23 | The loop invariant is left to the reader: answered with our own invariant, checked by running it (p.22) | S2.3, S2.4 | S+O |
| 24 | N-queens: place N queens so none can capture another; return a placement if one exists, indicate failure otherwise (p.22) | S3.1 | S+O |
| 25 | A placement is an N-element array mapping each row to its column (p.22) | S3.1 | S+O |
| 26 | `use int.Int`, `use array.Array` (p.23) | S3.1 | O |
| 27 | Simple backtracking, one row at a time (p.23) | S3.1 | S |
| 28 | `consistent_row`: three conditions (p.23) | S3.2 | S+O |
| 29 | `is_consistent`: row `pos` against every previous row (p.23) | S3.2 | S+O |
| 30 | For efficiency, stop at the first attack: `exception Inconsistent int` carries the attacking row (p.23) | S3.3 | S+O |
| 31 | `check_is_consistent`: `try`, a `for` loop over 0…pos−1, three `raise`s, `True` at the end, the handler returns `False` (p.23) | S3.3, S3.4 | S+O |
| 32 | Its loop invariant (p.23) | S3.3 | S+O |
| 33 | Its contract: requires `0 <= pos < length board`; ensures `result <-> is_consistent` (p.23) | S3.4 | S+O |
| 34 | The assertion in the handler is a cut for SMT solvers (p.23) | S3.4 | S+O |
| 35 | Partial solutions, split into `is_board` and `solution` (p.24) | S4.1 | S+O |
| 36 | The algorithm doesn't mutate the prefix it's given, hence `eq_board` (p.24) | S4.1 | S+O |
| 37 | `exception Solution` signals success (p.24) | S4.2 | S+O |
| 38 | `bt_queens(board, n, pos)`; variant `n - pos` (p.24) | S4.2 | S+O |
| 39 | Its preconditions (p.25) | S4.2 | S+O |
| 40 | Twofold postcondition: on a normal exit, the prefix is unchanged (`old`) and no solution extends it; on `raises Solution`, the board is a solution (p.25) | S4.3 | S+O |
| 41 | Body: `pos = n` ⇒ `raise Solution`; a `for` loop over columns (p.25) | S4.4 | S+O |
| 42 | Loop invariants: the prefix is unchanged, and no solution has `b[pos] < i` (p.25) | S4.4 | S+O |
| 43 | Assign, check, recurse (p.25) | S4.4 | S+O |
| 44 | `queens` = `bt_queens board n 0`, with a simpler twofold postcondition (p.25) | S4.5 | S+O |
| 45 | A few auxiliary lemmas (not given; in the sources); every goal, the lemmas included, is discharged automatically (p.26) | S4.5 | S |
| 46 | Queue: purely applicative, two lists `front` and `rear`, push onto rear, pop from front (p.26) | S5.1 | S+O |
| 47 | Length of front ≥ length of rear is maintained (p.26) | S5.1, S5.2 | S+O |
| 48 | Implement `empty`, `head`, `tail` and `enqueue`; show the invariant is kept; show a client observes an abstract sequence (p.26) | S5.1 | S |
| 49 | `list.ListRich`: a combined theory providing length, reverse and concatenation (p.26) | S5.2 | S+O |
| 50 | Polymorphic record type; the lengths are stored for efficiency (p.27) | S5.2 | S+O |
| 51 | Type invariant: a property imposed on any value of the type (p.27) | S5.2 | S |
| 52 | Assumed at every function entry, required at exit, whether the value is created or modified (p.27, p.81, p.109) | S5.2, S6.1 | S+O |
| 53 | `by`: non-vacuity of the type; omit it and an existential goal is generated (p.27, p.109) | S5.3, S6.3 | S+O |
| 54 | `sequence q = front ++ reverse rear`, usable only in specifications (p.27) | S5.4 | S+O |
| 55 | `empty`: `ensures sequence result = Nil`; the invariant postcondition is implicit (p.27) | S5.4 | S+O |
| 56 | The type annotation `queue 'a` is needed for the type variable (p.27, corrected: an annotation, not a cast) | S5.4 | S+O |
| 57 | `head`: requires `sequence q <> Nil`, ensures `hd (sequence q) = Some result`, via `let Cons x _` (p.27) | S5.5 | S+O |
| 58 | The invariant is needed to rule out `front = Nil` (p.27) | S5.5 | S+O |
| 59 | `create`: a smart constructor that ensures the invariant; lengths are passed in to avoid recomputation (p.27) | S5.6 | S+O |
| 60 | `create`'s two cases; the rear is emptied by reversal; the cost is amortized over all operations (p.28) | S5.6 | S+O |
| 61 | `tail` follows `head`'s structure via `create` (p.28) | S5.7 | S+O |
| 62 | `enqueue` is one line via `create` (p.28) | S5.7 | S+O |
| 63 | All of the queue's goals are discharged automatically (p.28) | S5.8 | S |
| 64 | In the logic, a type invariant always holds; a record can't be built with braces there (p.81) | S6.3 | S+O |
| 65 | The existence goal is named `t'vc`, with the form `exists a:int, b:bool. …` (p.81) | S6.3 | S+O |
| 66 | A `by` witness gives a simpler goal (p.81, p.109) | S5.3, S6.3 | S+O |
| 67 | In programs, the invariant can be broken temporarily between entry and exit (example `f`) (p.81) | S6.1 | S+O |
| 68 | Passing the record to another function requires the invariant (`f1` fails) (p.81) | S6.2 | S+O |
| 69 | Passing it to a logic function or predicate requires it too (`f2` with `p x` fails) (p.82) | S6.2 | S+O |
| 70 | Field access needs no invariant (the second `f2` verifies) (p.82) | S6.2 | S+O |
| 71 | When a value is built in a program, a check of the invariant is inserted (p.109) | S6.2 | S |
| 72 | Mutable fields, `x.a <- 42` (p.81) | S6.1 | O (in code) |
| 73 | Proof of the amortized cost: not part of the verification (not stated by the source; added to prevent a misreading) | S5.8 | S+O |
| 74 | *Dropped:* the witness is "in fact a tuple" with fields in definition order (p.81): an implementation detail with unclear wording, not needed to use `by` | none | dropped |
| 75 | *Dropped:* `writes { x.a }` clauses (p.81): no program in this part uses them | none | dropped |
| 76 | *Dropped:* private and abstract types, the ghost-field queue model, recursive record types, record injectivity `r'eq`/`r'inj` (pp. 82–83): they belong with the type declarations and aren't used by these three programs | none | dropped |
| 77 | *Dropped:* the source distribution's file names for these examples (p.13): standalone rule | none | dropped |

77 rows: 73 communicated, 4 dropped (implementation detail; not used in this part's programs; belongs with type declarations; standalone rule).

---

## Appendix B: Checks

Why3 isn't installed and wasn't run. Everything computable was checked in Python (`python3 -I`), in `products/why3-guide/check/`.

| Script | What it checks | Result |
|---|---|---|
| `part3-search.py` | WhyML `nth` and option semantics. `search` (with the variant asserted to be the immediate tail at every call) and its postcondition, from start index 0 and from random start indexes. `search_list`'s postcondition. `search_loop` with **our invariant** asserted on entry, after every pass and at exit, the loop variant `!s` asserted to decrease, and agreement with `search_list`. Inputs: 20,000 random lists of length 0–9. The on-screen examples: `[3,8,0,5,0]` → 2; `[4,7,1]` → 3; `nth 2 = Some 0`, `nth 9 = None`. The non-tail version agrees. | **329,242 checks pass** |
| `part3-queens.py` | `consistent_row` equals "no attack" for every pair of columns. `check_is_consistent` with the exception, as written: the loop invariant, the assertion in the handler, `result <-> is_consistent`. `bt_queens` with `Solution` as an exception: the preconditions; loop invariant 1 (the prefix is unchanged); loop invariant 2 (no solution has `b[pos] < i`), checked by brute force over all solutions; both normal-exit postconditions; the raises clause. `queens` for n = 1…8. `bt_queens` from 300 random consistent prefixes (n = 6): it raises exactly when the prefix extends to a solution. | **86,887 checks pass**. Solution counts n = 1…8: **1, 0, 0, 2, 10, 4, 40, 92**. The first 8 × 8 solution found: `[0, 4, 7, 5, 2, 6, 1, 3]` (used on screen). |
| `part3-queue.py` | The type invariant after every operation. Each function's `requires`/`ensures` (`create`, `empty`, `head`, `tail`, `enqueue`), and that "invariant + non-empty sequence ⇒ front is non-empty" (`head`'s pattern). The `by` witness. 3,000 random operation sequences against a list model. The pause: front `[1]`, rear `[2]`, enqueue 3 → front `[1,2,3]`, rear `[]`. The steps from empty: enqueue 1 → `([1],[])`, 2 → `([1],[2])`, 3 → `([1,2,3],[])`. | **1,486,691 checks pass**. Cost illustration (not a proof, and not on screen as a number): 1.84 rebuild steps per operation over 100,000 single-threaded pushes. |
| `part3-invariant.py` | The concrete states for S6.1: entry `a = 0, b = true` satisfies the invariant; after `a - 1` it is broken (`a = −1`); `x.a < old x.a` holds; `a = 0` restores it from every valid entry. The witness `{42, true}`. `t'vc` is satisfiable. (Verification conditions themselves can't be checked without Why3.) | **23 checks pass** |

---

## Appendix C: Source notes and corrections

1. **p.21, the search module's final listing drops `use option.Option`.** It's in the first fragment (p.20), and `Some 0` needs it. S1.2 shows it with a *corrected* tag.
2. **p.27, "Note the cast to type `queue 'a`"**: there is no cast in the code. What ties down the type variable is the return-type annotation `: queue 'a` on `empty`. S5.4 says so, with a *corrected* note.
3. **p.22, the loop invariant of `search_loop` is left to the reader.** S2.4 supplies one, labelled as written for this video and checked by running it, not by Why3.
4. **pp.23–24, `check_is_consistent` appears twice**: the first copy has the return type `: bool` and the full listing omits it. S3.4 shows the first copy (with `: bool`), verbatim.
5. **p.27 has `use export list.ListRich`; the full listing on p.28 has `use list.ListRich`.** Both work for this module. The video shows p.27's form; it doesn't matter to anything said.
6. **pp.81–82 define two different functions both named `f2`.** S6.2 tags the second one as *a second version of `f2`*.
7. **p.22, "N*×*N"** is an extraction artefact for N × N.
8. **The source says each module's goals are discharged automatically.** That is the source's claim. This video repeats it but didn't run Why3 to confirm it. With Why3 installed, it should be re-checked before the final render.
9. **Amortized cost**: the source says the reversal's cost "will be amortized", but nothing in the proof covers running time. S5.8 says so explicitly, so viewers don't think it was proved.

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped in `products/*/OUTLINE.md` and `products/*/*/OUTLINE.md`. *True Between Calls*, *Every Call Comes Back*, *Standard Issue* and *Pause and Build* matter most.

- **A room with two airlocks** (assumed on entry, checked on exit) for type invariants, from *True Between Calls*: replaced by the four-gauge instrument panel (S5-2) and the per-function timelines with a shaded band (S6-2).
- **A ragged outline (`roughenEdges`) on a value while its invariant is broken**, from *True Between Calls*: the broken invariant here ripples with `turbulentDisplace` (S6-1). `roughenEdges` is used instead for `absurd`'s unreachable branch (S2-1).
- **A radial gauge sweeping round for a lifetime (`radialWipe`)**, from *True Between Calls*: here `radialWipe` clears the recursion levels on `raise Solution` (S4-5).
- **A boomerang that doesn't come back, a diver, and a loop rolling forever** for termination, from *Every Call Comes Back*: replaced by the collapsing telescope (S1-5) and the shrinking bracket (S2-2).
- **Queens stepping row by row across a 4 × 4 board and retreating**, from *Standard Issue*: the board here is folded into its array (S3-1), sight lines test clashes (S3-2), and rows below the search frontier are pixelated (S4-4). No queen-stepping retreat animation is used.
- **A train of cars for a stack of frames**, from *Pause and Build* Part 3: the recursion levels here are fanned translucent panels (S4-5).
- **A conveyor, a stack of plates and a plate dispenser** (several outlines): not used for the queue, which is drawn as two clotheslines (S5-1, S5-6).
- **Stamps** (*VERIFIED* and others): not used. Goal status is always the series chip.
