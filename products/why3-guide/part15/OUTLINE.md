# Not Only WhyML *(working title)*
### Other ways into Why3: micro-C and micro-Python for teaching, MLCFG for code full of gotos, S-expressions and Coma for tools, the doc, pp, show and wc commands, and how to read Why3 code written in older syntax

*An outline for one video of the Why3 guide series, from `material/Why3-docs.pdf` (the Why3 1.9.0 manual): other input formats (PDF pp. 96–105), the doc and pp commands (pp. 60–62), the show and wc commands (p. 65), and the release notes on older syntax (pp. 195–198).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people and no publications. The max_array example's provenance is left out on purpose (Appendix C). It makes no promise of later videos. It assumes the viewer has written a little WhyML, with a contract, a loop invariant and a reference. Anything else it leans on is re-taught in one line: what a ghost variable is, what a cut is, and what auto-dereference does.
- **Review only.** Why3 is not installed and is not run. The micro-C and micro-Python function is written for the video and labelled *illustration*. Its C text is compiled with clang, its Python text is run, and both are tested against their own annotations. The MLCFG example is interpreted block by block, and its cut is checked state by state. The syntax tables are checked for consistency. All of this is done by `check/part15-*.py` (Appendix B). WhyML on screen is copied from the source, or marked *illustration*, or marked *corrected* or *layout compacted* where it differs.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are three pause beats (S1-5, S2-8, S4-4), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented pictures are tagged *illustration*: the mannequin, the flame test, the steamer baskets, the advent calendar, the music stands, the ring toss, the lamplighter, the uncut stones, the lacquer boxes, the portfolio case, the box grater, the cyanotype, the bubble level, the dual-control car, the promissory note and the growth chart.
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown (#e0a84a); red cross = invalid; grey clock = timeout. Here it marks the proof pieces of the torn loop (S2-7) and the failed return in the pause answer (S2-9).
  - **The four-colour click pen**: a pen with four slider tabs, one per part of the video: *teaching languages* (blue), *graphs with gotos* (violet), *small commands* (teal), *older code* (orange). It is built in S0-2. One tab clicks down as each part begins (S1-1, S2-1, S3-1, S4-1), and the section's captions are written in that ink. In S5-1 all four tabs are called back.
  - **The treasure map**: max_array's control-flow graph, drawn in S2-2 as a hand-inked map with spots and dotted paths. In S2-5 the MLCFG blocks are laid onto its spots (a named callback).
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `mirror` | S1-4 | micro-Python as the mirror image of micro-C: the same function and contract, reflected into the other language's notation |
| `duotone` | S1-6 | two readers, two inks: every line of the two files tinted by who reads it, the compiler or interpreter, or Why3 |
| `tear` | S2-7 | the cut: the loop of the graph torn open at its invariants, so each piece becomes a straight path to prove |
| `snowFall` | S2-13 | an S-expression: parentheses falling like snow and settling into the shape of the parse tree *(reused; its first use in the series was house pairs drifting into a wildcard bin)* |
| `skew` | S3-4 | `wc --factor`: the file leans toward its specification side as the ratio grows *(reused; its first use was an ML type slanting and righting itself)* |
| `chromaticAberration` | S4-3 | old syntax out of register with today's parser: each row's colour channels drift apart, then snap together as it is rewritten |

  All six are this part's allotment in the series brief. `mirror`, `duotone`, `chromaticAberration` and `tear` are new to the series. `snowFall` and `skew` carry meanings different from their first uses.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 16.3 min: 6 sections, 33 beats. About 12,800 characters of narration at about 13.5 characters a second (≈ 15.8 min), plus three 4 s pauses and about 0.6 s between scenes. The grammars, option lists and syntax tables are shown on screen in full and spoken only in summary (Appendix A says which). Nothing important is dropped. |
| **Assumed audience** | Someone who writes a little WhyML and now meets Why3 from another side: as a teacher with C or Python students, as a tool-builder translating another language into Why3, or as a reader of a project written years ago. |
| **Thesis** | WhyML is Why3's main door, not its only one. Two teaching languages put a contract in comments that a compiler or an interpreter ignores. MLCFG accepts a graph of gotos, provided every loop crosses an invariant. S-expressions and Coma serve tools. Four small commands work on your sources. And older WhyML reads easily once you know what changed. |
| **One-line answer** | Pick the door by the file's suffix, and know the rules of the room behind it. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **micro-C**, **micro-Python** (tiny subsets of C and Python for teaching), **annotation comment** (`//@`, `/*@`, `#@`);
- **MLCFG** (WhyML with labelled blocks and gotos), **block**, **label**, **terminator** (goto, switch, return, absurd);
- **control-flow graph**, **cut** (a point where the proof stops following the program: assume here, prove at the next one);
- **ghost** (exists for the proof only; re-taught in one line);
- **S-expression**, **parse tree**, **Coma** (Continuation Machine, an intermediate verification language);
- **auto-dereference**, **partial correctness**, **existence VC**.

### Notation on screen
- Code and commands in JetBrains Mono on dark slate cards, at most 12 lines at a time; commands start with `$`.
- micro-C cards have a thin blue edge, micro-Python cards a yellow one, WhyML and MLCFG cards the series green; annotation lines are set in the series green inside any card.
- Old syntax on screen is set in amber, with today's form in green beside it.
- ⇒ never ⟹; 1/2 never ½; ≤ ≥ ≠ in prose. Code is written as its language writes it: `->`, `/\`, `<>` in WhyML; `->`, `&&`, `==>` in the C annotations.

---

## S0. Opening (~0.7 min)

### S0-1 · Not every program starts as WhyML
**VO:** Most Why3 code is written in Why M L. But the program you want to check may start somewhere else: a classroom exercise in C, or in Python; a control-flow graph full of gotos, from another tool; or Why M L written years ago, in a syntax that has since changed. Why3 has a way in for each.

*Animation, slide S0-1 · Not every program starts as WhyML*
- **The device: one function on a dressmaker's mannequin, changing outfits** (*illustration*). The function's name tag reads `find` on the mannequin's stand. A short WhyML card hangs on it like a tailored jacket.
- On "in C" the jacket slides off onto a rail and a C card, with `//@` lines stitched down its front, is put on. On "in Python" it swaps for a Python card with `#@` lines.
- On "a control-flow graph" the outfit becomes a net of boxes and arrows draped over the form.
- On "years ago" the WhyML jacket comes back, faded and amber, with `use import` and `'L:` on its lapel.
- On "a way in for each" all four outfits hang side by side on the rail. The mannequin stands in the middle, unchanged.

### S0-2 · Title: Not Only WhyML
**VO:** So: first, two teaching languages, micro-C and micro-Python. Then MLCFG, Why M L with labelled blocks and gotos. Then four small commands: doc, pp, show and wc. And last, how to read Why3 code in older syntax.

*Animation, slide S0-2 · Title*
- **The device: a four-colour click pen.** The title *Not Only WhyML* sets at the top. Below it a fat four-colour pen stands upright. On each clause one of its slider tabs is labelled: *teaching languages* (blue), *graphs with gotos* (violet), *small commands* (teal), *older code* (orange). Each tab writes a short stroke of its colour beside its label.
- The goal-status key (series element) sits small at the lower left: green ✓ proved, amber ? unknown, red ✗ invalid, grey clock timeout.

---

## S1. Two teaching languages (~3.6 min)

### S1-1 · The suffix decides
**VO:** Every Why3 tool picks its input language by the file's suffix. Dot c is micro-C, dot p y is micro-Python, dot m l c f g is MLCFG, and dot coma is Coma, short for Continuation Machine. Micro-C and micro-Python are tiny subsets of C and Python, designed for teaching, so the same file also goes through a C compiler or a Python interpreter. The specification lives in special comments.

*Animation, slide S1-1 · The suffix decides*
- The pen's blue tab clicks down; the slide's captions are blue ink.
- **The device: a flame test, suffix by suffix** (*illustration*). A small burner stands beside a chart of five rows, one per suffix, each with its flame colour: `.mlw`, `.c`, `.py`, `.mlcfg`, `.coma`. A file card `find.c` is held in the flame on a wire loop. The flame burns blue, the `.c` row lights, and the reader's name writes beside it: *micro-C*.
- On "dot p y" the card becomes `find.py`; the flame turns yellow and the `.py` row lights, *micro-Python*. The same happens on "m l c f g" (violet, *MLCFG*) and "coma" (green, *Coma: Continuation Machine*).
- On "tiny subsets" two nested outlines appear beside the burner: a large ring *C* holding a small blue disc *micro-C*, and a large ring *Python 3* holding a small yellow disc *micro-Python*.
- On "special comments" three prefixes write under the discs: `//@`, `/*@` and `#@`.

### S1-2 · A function in micro-C
**VO:** Here's a small micro-C function, written for this video: find the first position of v in an array. The contract sits between the parameters and the body, in comments starting with slash slash at, or slash star at. Requires ties n to the array's length. Ensures uses occurrence to say that minus one means v isn't there, and otherwise the answer is an index holding v. The loop's invariant and variant go before its block or right at its start. To a C compiler, all of it is only comments.

*Animation, slide S1-2 · A function in micro-C*
- **The device: a polarizing filter.** A micro-C card (*illustration; compiled and tested, Appendix B*) sits under a round glass filter:
  ```c
  int find(int v, int a[], int n)
  //@ requires n == length(a);
  //@ ensures result == -1 -> occurrence(v, a) == 0;
  //@ ensures result != -1 -> 0 <= result && result < n && a[result] == v;
  {
    for (int i = 0; i < n; i++) {
      //@ invariant 0 <= i && i <= n && forall j. 0 <= j && j < i -> a[j] != v;
      //@ variant n - i;
      if (a[i] == v) return i;
    }
    return -1;
  }
  ```
- On "between the parameters and the body" a bracket marks lines 2–4. On "length" and "occurrence" those two words outline in green.
- On "before its block or right at its start" a small ghost copy of the two loop lines flickers above the `for` line, then returns inside the block: both placements are allowed.
- On "To a C compiler" the filter rotates a quarter turn, labelled *the compiler's view*. Every `//@` line fades to a faint grey comment and the plain C stands out. The filter turns back, labelled *Why3's view*, and the green annotation lines return at full strength.

### S1-3 · The rest of micro-C
**VO:** The rest of micro-C is small: int and int-array parameters, int or void results, if, while, for, break and return, and label, assert, assume and check inside code. At the top level: logic functions, which return int only, predicates, axioms, lemmas and goals. Terms add old, at with a label, array update and quantifiers. For input and output: scanf with exactly percent d, printf, whose percent d count isn't checked, and rand. Include lines are skipped, so the file still compiles.

*Animation, slide S1-3 · The rest of micro-C*
- **The device: a stack of steamer baskets.** Six round steamer baskets stand stacked on the board, one per heading (*illustration; contents from the micro-C grammar*). On its words each basket lifts off the stack and its lid opens on a row of dumplings, each dumpling's label in mono:
  - *types*: `int x` · `int x[]` · `int` · `void`;
  - *statements*: `if` · `else` · `while` · `for` · `break` · `return` · `int x;` · `int x[e];` · `=` `+=` `-=` `*=` `/=` · `++` `--`;
  - *in-code annotations*: `//@ label L;` · `//@ assert t;` · `//@ assume t;` · `//@ check t;`;
  - *logic declarations*: `//@ function int f(…);` · `//@ function int f(…) = t;` · `//@ predicate p(…);` · `//@ predicate p(…) = t;` · `//@ axiom a: t;` · `//@ lemma l: t;` · `//@ goal g: t;`;
  - *terms*: `old(t)` · `at(t, L)` · `t[i <- v]` · `forall x, y[]. t` · `exists` · `if t then t else t` · `let x = t in t`;
  - *built-ins*: `scanf("%d", &x)` · `printf("…%d…", e)` · `rand()` · `length(a)` · `occurrence(v, a)`.
- On "return int only" the `function int` dumpling gets a small band: *int only*. On "isn't checked" the `printf` dumpling gets an amber tag: *%d count not checked*. On "include lines are skipped" a dumpling `#include <stdio.h>` is set on the bench beside the stack: *skipped by Why3, needed by the compiler*.

### S1-4 · The same function in micro-Python
**VO:** The same function in micro-Python. Annotations start with hash at, right under the def line or at the top of a loop body. Types come from Python's hints: int, list of int, or a quoted type variable. The loop runs over range, so it needs no variant, and terms use Python's and, or, not and len. And because it's real Python, you can simply run it.

*Animation, slide S1-4 · The same function in micro-Python*
- **The device: the function's reflection, `mirror`, the video's only one.** The micro-C card from S1-2 shrinks to the left half of the board. A vertical mirror line appears down the middle, and **`mirror`** reflects the card into the right half. As the reflection settles, its text re-forms, line by line, into micro-Python (*illustration; run and tested, Appendix B*):
  ```python
  def find(v: int, a: list[int]) -> int:
      #@ ensures result == -1 -> occurrence(v, a) == 0
      #@ ensures result != -1 -> 0 <= result and result < len(a) and a[result] == v
      for i in range(0, len(a)):
          #@ invariant forall j. 0 <= j and j < i -> a[j] != v
          if a[i] == v:
              return i
      return -1
  ```
- Matching lines stay level across the mirror: the two `ensures`, the two invariants, the two `return -1`. On "needs no variant" the C card's `//@ variant n - i;` line has no partner on the right; a dotted gap marks its place.
- On "you can simply run it" a terminal strip under the Python card types `>>> find(3, [1, 3, 3])` and answers `1`.

### S1-5 · Pause: who reads this line?
**VO:** Four lines, from a micro-C file and a micro-Python file. For each one: who reads it? The compiler or the interpreter, Why3, or both? Your turn. <gap 4>

*Animation, slide S1-5 · Pause*
- **The device: four lines with two empty reader boxes each.** Four mono lines stand in a column (*illustration*):
  1. `#include <stdio.h>`
  2. `//@ variant n - i;`
  3. `from random import randint`
  4. `if a[i] == v:`
- To the right of each line are two empty check boxes, headed *compiler / interpreter* and *Why3*.
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S1-6 · Answer: one file, two readers
**VO:** The include line is for the C compiler only: Why3 skips it, so that code calling printf still compiles. The variant is a comment to the compiler, and specification to Why3. The import is the include's twin: Python runs it, Why3 ignores it. The if line is read by both. That's the whole trick: one file, two readers, and neither trips over the other's lines.

*Animation, slide S1-6 · Answer*
- **The device: two readers, two inks, `duotone`, the video's only one.** The four lines tick their boxes in turn: line 1 *compiler* ✓; line 2 *Why3* ✓; line 3 *interpreter* ✓; line 4 both ✓.
- On "That's the whole trick" the two full files, the C card and the Python card, slide in behind the lines. **`duotone`** re-inks both: everything only the compiler or interpreter reads goes slate blue, everything only Why3 reads goes the series green. The shared lines carry both colours, in two bands.

### S1-7 · The rest of micro-Python
**VO:** Micro-Python's other pieces mirror micro-C's: hash at constant; hash at function above a def, so specifications can use it; top-level statements; elif, floor division, lists and conditional expressions; by and so; and built-ins like pow, input, range and randint. One limit matters: lists are modelled as arrays, so their size never changes. There's no append. And one caution: the grammar lets a logic function or predicate have a body, but the text beside it says they can't, and should be axiomatized with top-level assume. If one form is rejected, use the other.

*Animation, slide S1-7 · The rest of micro-Python*
- **The device: an advent calendar.** A card calendar of numbered paper doors (*illustration*) stands at the right, labelled `a: list[int]`. On the left a list of the remaining pieces writes itself on its words (*contents from the micro-Python grammar*): `#@ constant` · `#@ function` · top-level statements · `elif` · `//` `%` · `[e, …]` · `e if c else e` · `by` · `so` · `pow` · `len` · `int(input())` · `range(l, u)` · `randint(l, u)`.
- On "their size never changes" doors open: `a[2] = 7` swaps the picture behind door 3. Then a hand tries to glue on an extra door with `a.append(9)`. The door won't stick and falls away, with the caption *fixed size*.
- On "one caution" two small notes pin up side by side: the grammar line `#@ function f(x: int) -> int = t` with a green ✓, and the sentence *"cannot be given definitions … axiomatized using toplevel assume"* with an amber ?. An amber bracket joins them: *the two disagree*.

---

## S2. Graphs with gotos (~6.3 min)

### S2-1 · Code that jumps
**VO:** Now code with gotos. MLCFG is an experimental extension of Why M L where a function body is a set of labelled blocks joined by gotos: for algorithms written in an unstructured style, or as a target when translating unstructured code, like assembly, into Why3. The example finds an array's maximum. In C, it starts by jumping into the middle of its own loop: goto L lands inside the if. Its contract allows n equal to zero, and then that first jump reads a of zero, outside the array.

*Animation, slide S2-1 · Code that jumps*
- The pen's violet tab clicks down; captions are violet ink.
- A C card (*corrected: parentheses balanced; layout compacted*):
  ```c
  /*@ requires n >= 0 && \valid(a,0,n);
    @ ensures \forall integer j ; 0 <= j < n ==> \result >= a[j]; */
  int max_array(int a[], int n) {
    int m, i = 0;
    goto L;
    do {
      if (a[i] > m) { L: m = a[i]; }
      /*@ invariant 0 <= i < n && \forall integer j ; 0 <= j <= i ==> m >= a[j]; */
      i++;
    } while (i < n);
    return m;
  }
  ```
- **The device: a fire pole.** On "jumping into the middle" a brass fire pole drops from the `goto L;` line straight down through the `do {` line, and a small firefighter slides down it, landing on `L: m = a[i];` inside the `if`. The lines it passes dim for a moment.
- On "n equal to zero" the array under the card shows zero cells. The firefighter lands on `a[0]` and finds no cell: a red ✗ marks the read. `n >= 0` in the `requires` line turns amber, with the caption *allows n = 0*.

### S2-2 · The same code as a graph
**VO:** As a graph: from entry, set i to zero and go to L, which sets m and reaches the invariant. Then add one to i and test it: at n, exit; otherwise go to do, which compares a of i with m. Not bigger: back to the invariant. Bigger: back to L, for the new maximum. Two loops, and both pass through the invariant.

*Animation, slide S2-2 · The same code as a graph*
- **The device: the treasure map (recurring element).** A parchment map unrolls (*redrawn from the source's graph*). Six spots are inked as islands: *entry*, *L*, *invariant*, *cond*, *exit*, *do*. Dotted paths draw in as the narration follows them, each with its label written along it: `i <- 0`, `m <- a[i]`, `i <- i+1`, `i >= n`, `i < n`, `a[i] <= m`, `a[i] > m`.
- On "Two loops" the two cycles are traced in turn with a thin violet line: *invariant → cond → do → invariant*, and *L → invariant → cond → do → L*. Both lines cross the *invariant* island, which gets a small compass rose.

### S2-3 · How MLCFG is written
**VO:** MLCFG writes that graph down directly. A let cfg function has the usual contract. Its body declares variables with var, then an initial block, then labelled blocks. Each block is a run of unit-typed Why M L instructions ending in one terminator: goto a label; a switch whose branches end in terminators; return; or absurd, for a block that must never be reached. Return and absurd can only end a block. Let rec cfg defines several functions together, and files hold modules, as usual.

*Animation, slide S2-3 · How MLCFG is written*
- **The device: a choose-your-own-adventure book** (*illustration*). A paperback opens to numbered passages. Each passage is a block: a few lines of instructions, and at its foot an instruction in italics, as in such books: *turn to L*; *if True, turn to L2; if False, turn to L1*; *the story ends: return (m, ind)*; *this passage can never be reached (absurd)*.
- On "declares variables" the inside cover lists `var i m: int;` like the book's list of characters.
- Beside the book, the shape card (*from the source*):
  ```
  let cfg f (x1: t1) ... (xn: tn): t
    requires { Pre }
    ensures  { Post }
  =
   var y1: u1;  ...  var yk: uk;
   { instructions; terminator }
   L1 { instructions1; terminator1 }
   ...
   Lj { instructionsj; terminatorj }
  ```
- On "Return and absurd can only end a block" a `return` written mid-passage is struck through.

### S2-4 · max_array in MLCFG: the head
**VO:** The head of max_array returns a pair: max, and a ghost result named ind. It requires a non-empty array, and ensures that ind is a valid index whose element is at least every other. i and m are ordinary variables; ind is a ghost variable. Ghost means it exists for the proof only: it can't affect the real results, and it's dropped when code is extracted.

*Animation, slide S2-4 · The head*
- An MLCFG card (*from the source*):
  ```
  let cfg max_array (a:array int) : (max: int, ghost ind:int)
    requires { length a > 0 }
    ensures  { 0 <= ind < length a }
    ensures  { forall j. 0 <= j < length a -> a[ind] >= a[j] }
  =
  var i m: int;
  ghost var ind: int;
  ```
- **The device: three music stands.** Below the card, three stands are set up for a trio (*illustration*). Stands `i` and `m` have players seated, bows raised. Stand `ind` has sheet music open, but its chair is drawn in a dashed outline, empty: it follows the score without playing a note. On "it can't affect the real results" a note from the `ind` stand floats toward the audience and fades before it arrives. On "dropped when code is extracted" the dashed stand folds flat.

### S2-5 · max_array in MLCFG: the blocks
**VO:** The blocks follow the map. The first sets i and jumps to L. L takes a of i as the maximum, and records its position in ind. L1 holds four named invariants, adds one to i, and switches: still inside, go to L2; otherwise return the pair. L2 sends a bigger element to L, and anything else back to L1. There's no if yet: every test is a switch on True and False.

*Animation, slide S2-5 · The blocks*
- The body (*from the source; layout compacted, one comment moved to the pause*):
  ```
  { i <- 0; goto L }
  L  { m <- a[i]; ind <- i; goto L1 }
  L1 { invariant i_bounds   { 0 <= i < length a };
       invariant ind_bounds { 0 <= ind < length a };
       invariant m_and_ind  { m = a[ind] };
       invariant m_is_max   { forall j. 0 <= j <= i -> m >= a[j] };
       i <- i + 1;
       switch (i < length a)
       | True  -> goto L2
       | False -> return (m, ind) end }
  L2 { switch (a[i] > m) | True -> goto L | False -> goto L1 end }
  ```
- **Callback: the treasure map.** The S2-2 map slides in small at the right. As each block is narrated, its label flies onto an island: `L` onto *L*, `L1` onto *invariant*, `L2` onto *do*. On "otherwise return the pair" the *cond* island merges into *invariant*, because L1's switch does the test, and the `False` branch draws to *exit*.

### S2-6 · Why ind is there
**VO:** Why have ind at all? To say where the maximum is, the proof needs a position, though the computation never did. So ind is ghost, updated whenever m is, and the invariant m equals a of ind ties them together. Notice that the contract never mentions max: a function returning zero, with the right ind, would satisfy it. Adding ensures max equals a of ind would close that gap, and the invariants already give it.

*Animation, slide S2-6 · Why ind is there*
- **The device: a ring toss along the array** (*illustration*). The array `[3, 1, 4, 1, 5, 2]` stands as a row of bars, each with a numbered peg at its foot, `0` to `5`. A walker steps along the bars, holding up a placard labelled `m`. A quoit drawn in a dashed outline, labelled `ind`, rests on peg 0.
- On "updated whenever m is" the walker reaches bar 2 (value 4): `m` takes 4, and the walker tosses the dashed quoit onto peg 2. At bar 4 (value 5) it is tossed again, onto peg 4. On "ties them together" a thin line joins the placard and the quoit, labelled `m = a[ind]`.
- On "the contract never mentions max" the returned pair `(max, ind)` appears at the end of the row as `(5, 4)`. A second pair, `(0, 4)`, slides in beside it; the two postconditions tick ✓ for both. The `max` slot of the second pair turns amber. On "close that gap" a green line writes under the contract: `ensures { max = a[ind] }`, tagged *added; holds on every run (Appendix B)*.

### S2-7 · Invariants are cuts
**VO:** Now the key rule. An invariant here is an assert, it must hold when reached, and also a cut. Why3 doesn't follow the graph round and round: it cuts it at the invariants, and proves each straight piece alone, assuming the invariants where the piece starts and proving what's needed where it ends. Consecutive invariants form one cut. As separate cuts, the empty step between the first two would have to prove ind's bounds from i's bounds alone, and it can't.

*Animation, slide S2-7 · Invariants are cuts*
- **The device: a paper ring torn open at the cut, `tear`, the video's only one.** The map's two cycles become a paper ring printed with the path labels, *L1 → L2 → L → L1* and *L1 → L2 → L1*, with the four invariants printed across the ring at L1.
- On "cuts it at the invariants" **`tear`** rips the ring at the L1 line. The ring falls open into three straight strips: *start → L1*, *L1 → L2 → L1*, *L1 → L2 → L → L1*, and a fourth, *L1 → return*. Each strip has *assume* at its left end and *prove* at its right. A goal-status chip on each turns green in turn (series element).
- On "As separate cuts" the four invariant lines are cut apart as four narrow strips. The empty strip between `i_bounds` and `ind_bounds` reads *assume `0 <= i < length a` · prove `0 <= ind < length a`*, and its chip turns red ✗. The four lines tape back together as one band, *one cut*.

### S2-8 · Pause: why j ≤ i?
**VO:** The last invariant says: for every j up to and including i, m is at least a of j. The code even comments: yes, j less than or equal to i, not less than. Why does it need the equals? Your turn. <gap 4>

*Animation, slide S2-8 · Pause*
- **The device: one line with its comment, and two operators side by side.** The invariant line stands alone, with the source's comment under it:
  ```
  invariant m_is_max { forall j. 0 <= j <= i -> m >= a[j] };
                       (* yes, j <= i, not j < i ! *)
  ```
- Below, two small cards: `j <= i` in green and `j < i` in amber.
- At "Your turn" the countdown ring starts. Nothing moves.

### S2-9 · Answer: the element in hand
**VO:** Because the cut sits just before i moves on, and every path into L1 has already compared a of i with m. With less than, the invariant forgets that comparison, i moves on, and that element is never covered again. Take the array zero, one, with i at one and m at zero: it satisfies the weaker invariant, then the loop exits and returns zero. True on every real run, but as a cut, too weak to prove the result.

*Animation, slide S2-9 · Answer*
- **The device: a lamplighter on a street of lamps** (*illustration*). Each lamp post is an array cell. The lamplighter stands at lamp `i`, pole raised; the lamps behind him are lit, meaning *compared with m*.
- With `j <= i`, the lamp he stands at is lit too. On "forgets that comparison" the `j < i` version is shown: the lamp underfoot goes dark, and the lamplighter walks on to the next one. Behind, a lamp stays dark that should be lit.
- On "Take the array zero, one" the street shortens to two lamps, values `0` and `1`, with `i = 1`, `m = 0` and `ind = 0`. Lamp 0 is lit; lamp 1 is dark under the weaker rule. The lamplighter steps past the end: `i = 2`, *exit*, `return (0, 0)`. The postcondition `a[ind] >= a[j]` fails at `j = 1`, and a red ✗ chip appears (series element). Caption: *satisfies the j < i cut, never happens on a real run (Appendix B)*.

### S2-10 · Error messages
**VO:** Break the rules and the translation stops. Cycle without invariant: a loop with nothing to cut it; or, starting from I, one reachable only from invariant I. Label L not found for goto. Unreachable code after goto, since nothing may follow one. And unsupported: trailing code after switch.

*Animation, slide S2-10 · Error messages*
- **The device: a car dashboard's warning symbols.** A dark dashboard holds five symbols, each an engraved icon with its message beneath in mono:
  - a circular arrow: `cycle without invariant`;
  - a circular arrow with a tag `I`: `cycle without invariant (starting from I)`;
  - a signpost with a question mark: `label L not found for goto`;
  - a wall after an arrow: `unreachable code after goto`;
  - a fork with a tail: `unsupported: trailing code after switch`.
- Each symbol glows amber on its words. For the first, a tiny map at the side shows a two-island loop with no compass rose, and its symbol flickers.

### S2-11 · Not supported yet
**VO:** That last is a current limitation: a switch must end its block. To share code after it, move that code to a new block, and goto it from every branch that doesn't already end in a goto. Also missing for now: if then else, written as a switch on True and False, and any way to prove termination. And cfg, goto, switch and var become keywords.

*Animation, slide S2-11 · Not supported yet*
- **The device: four uncut stones in a sculptor's yard** (*illustration*). Each rough stone carries a tag: *code after a switch*, *if … then … else*, *termination proofs*, and *`cfg` `goto` `switch` `var` as names*.
- On "move that code to a new block" chips fly from the first stone, and the workaround emerges carved on its face (*illustration*):
  ```
  L1 { switch (c)
       | True  -> x <- 1; goto K
       | False -> goto K end }
  K  { y <- x; return y }
  ```
- On "a switch on True and False" the second stone is carved to show `switch (e) | True -> … | False -> … end`. The third and fourth stones stay uncut, *not yet*.

### S2-12 · Two attributes
**VO:** Two attributes change the translation. Cfg colon stackify tries to rebuild a structured body, recovering real loops where it can. Cfg colon subregion analysis adds invariants of its own: a static analysis finds the regions a loop never modifies, and states that they stay unchanged.

*Animation, slide S2-12 · Two attributes*
- **The device: nested lacquer boxes** (*illustration*). The blocks `{…}`, `L`, `L1`, `L2` lie side by side as flat lacquered lids.
- On "cfg colon stackify" the tag `[@cfg:stackify]` clips onto the function's name. The lids lift and close into boxes that nest: `L2` inside `L1`'s box, and that inside a box marked *loop*. Caption: *loops recovered where possible*.
- On "subregion analysis" the tag `[@cfg:subregion_analysis]` clips on. One box, holding the array cells the loop never writes, keeps an unbroken seal across its lid. A green line writes itself beside it: *invariant: unchanged since the loop began*.

### S2-13 · S-expressions and Coma
**VO:** Two more formats, briefly. Why3 also reads one big S-expression: a Why M L parse tree, written in parentheses. It's an intermediate format, for tools that build Why3's parse trees through its OCaml interface. Printing and reading it are generated automatically, so the tree survives the round trip exactly, which is why it's preferred to printing Why M L text. It needs Why3 built with S-expression support. And Coma, the continuation machine, is a separate intermediate verification language, a plugin with its own reference online.

*Animation, slide S2-13 · S-expressions and Coma*
- **The device: parentheses falling as snow, `snowFall`, the video's only one.** A small parse tree for `let f x = x + 1` stands as bare branches on the left (*illustration*). On "written in parentheses" **`snowFall`** brings down a flurry of `(` and `)` that settle on the branches, until the tree's shape is outlined entirely in brackets. Its silhouette prints on the right as one line: `(Dlet (f) (Efun (x) (Eapply (+) (x) (1))))` (*illustration, schematic*).
- On "survives the round trip" two arrows loop between the tree and the line: *print* and *read back*, each a green ✓.
- On "S-expression support" a small note pins on: *needs the `ppx_sexp_conv` library when Why3 is built*.
- On "Coma" a separate card slides in at the lower right: *Coma · Continuation Machine · an intermediate verification language, a Why3 plugin · `coma-ivl.codeberg.page`*.

---

## S3. Small commands (~2.0 min)

### S3-1 · why3 doc
**VO:** Now four small commands. Why3 doc turns Why M L sources into H T M L, linking every identifier to its definition. Comments with three or more stars are dropped. With two, they're prose, set beside the line above when that line isn't empty. With one, they stay as code comments. In prose, braces with a digit make headings, brace h passes raw H T M L, and backquotes set code. Options choose the output directory, an index page, the default for several files, its title, and links into the standard library. A style sheet is written alongside, and never overwritten.

*Animation, slide S3-1 · why3 doc*
- The pen's teal tab clicks down; captions are teal ink.
- **The device: an artist's portfolio case** (*illustration*). A source sheet lies on an artist's table:
  ```
  (*** build notes: not for readers *)
  (** {2 Maximum of an array} *)
  let cfg max_array (a:array int) ...
    (** the ghost result locates the maximum *)
  (* a code comment stays in the code *)
  ```
- On "three or more stars" the first line is cut off the sheet with a craft knife and falls away. On "With two" the second line is set as a heading, and the indented comment moves right, beside the line above. On "With one" the last line stays, set in code type.
- On "linking every identifier" `array` and `length` take a fine underline that runs to a definition sheet.
- On "Options" the finished sheets slide into a portfolio case, a title sheet from `--title` on top and an index sheet from `--index` behind it, and the case's name tag reads `-o <dir>`. The options list writes beside it: `-o, --output=<dir>` · `--index` · `--no-index` · `--title=<title>` · `--stdlib-url=<url>`. On "never overwritten" a loose sheet `style.css` slides into the case's inner pocket, with a small lock: *kept if it exists*.

### S3-2 · why3 pp
**VO:** Why3 pp pretty-prints declarations four ways. M L W reformats source. S-exp prints the parse tree, if that support was built in. LaTeX typesets a fragment. And dep prints module dependencies. You give a file, narrowed if you like to one module, or one object in it.

*Animation, slide S3-2 · why3 pp*
- **The device: a box grater with four faces** (*illustration*). One block of cheese, labelled with a WhyML file, is held against the grater. The usage line is printed on its handle:
  ```
  why3 pp [--output=mlw|sexp|latex|dep] [--prefix=<prefix>] \
    <filename> <file>[[.<Module>].<object>] ...
  ```
- On each output name the grater turns to one face, the block is drawn down it, and one shape falls out below: `mlw` a neatly indented code card; `sexp` a ribbon of parentheses; `latex` a typeset rule; `dep` a small node-and-arrow graph.
- On "narrowed if you like" the label on the block changes from `file.mlw` to `file.mlw.Module` to `file.mlw.Module.object`; the block is cut smaller each time, and so is what falls out.

### S3-3 · LaTeX and dependencies
**VO:** The LaTeX form covers algebraic types, directly defined logic symbols, and inductive predicates, set as inference rules with the mathpartir package. Why3 prints dummy definitions of the commands it uses, as comments, for you to fill in, with a prefix that defaults to W H Y. Trailing digits and quotes are dropped from names, so x one and x prime share a command. And dep writes a directed graph in GraphViz's dot syntax.

*Animation, slide S3-3 · LaTeX and dependencies*
- **The device: a cyanotype** (*illustration*). An inductive definition is laid on blue sun-print paper under glass:
  ```
  inductive even int =
  | even0: even 0
  | evenS: forall n. even n -> even (n + 2)
  ```
  On "inference rules" the light comes up, the card lifts, and the print shows two rules in white on blue: `even 0` over nothing, and `even (n + 2)` over a line with `even n` above it, as mathpartir sets them.
- On "dummy definitions" a strip of comment lines develops along the bottom (*illustration*): `% \newcommand{\WHYvar}[1]{…}`, `% \newcommand{\WHYfield}[1]{…}`. On "a prefix" `WHY` glows and swaps for `MY`, then back.
- On "share a command" `x1` and `x'` each lose their tail and land on the same command, `\WHYvar{x}`.
- On "dot syntax" a second print shows `digraph { "A" -> "B"; "A" -> "C"; }` (*illustration*) and, beside it, the three-node graph it draws.

### S3-4 · why3 show and why3 wc
**VO:** Why3 show lists what your installation knows: attributes, input formats, metas, printers and transformations; show formats lists this video's formats. Why3 wc counts lines, or tokens with dash t. Dash f prints the ratio of specification to code, how much of a file is there for the proof, and dash a also counts heading comments.

*Animation, slide S3-4 · why3 show and why3 wc*
- Left: `$ why3 show <subcommand>`, with five tabs fanned beneath it: `attributes`, `formats`, `metas`, `printers`, `transformations`. On "show formats" the `formats` tab lifts and an *example* list under it names micro-C, micro-Python, MLCFG and Coma beside WhyML.
- **The device: a page that leans toward its specification, with a bubble level, `skew`, the video's only one.** Right: the max_array MLCFG source as a narrow page standing on a shelf (*illustration*). A bubble level sits on top. Its lines are tinted: contract, invariants and ghost lines in green as *specification*, the rest in grey as *code*. The command `$ why3 wc -f max_array.mlcfg` types under it (*illustration; the option list is shown in full: `-l, --lines` (default), `-t, --tokens`, `-f, --factor`, `-a, --do-not-skip-header`*).
- On "ratio of specification to code" **`skew`** shears the page toward its green side as the ratio counts up. The bubble drifts the same way and stops off-centre. On "heading comments" a header block at the top of the page is ticked in with `-a`.

---

## S4. Older code (~3.5 min)

### S4-1 · References without the bangs
**VO:** Last, older code. The most visible change came in version 1.2: auto-dereference. Old code used references the OCaml way, bang to read, colon-equals to write. Now let ref x declares one, plain x reads it, and x, left arrow, writes it. It's sugar: an ampersand on a binder marks the reference itself, with type ref, and plain x stands for x dot contents. It works in logic too, but such a variable can't be introduced inside a term.

*Animation, slide S4-1 · References without the bangs*
- The pen's orange tab clicks down; captions are orange ink.
- **The device: a pentimento** (*illustration*). An old painting of code hangs on the wall, in amber:
  ```
  let x = ref 0 in
  x := !x + 1;
  f !x
  ```
- On "Now let ref x" a brush paints over it in green: `let ref x = 0 in` / `x <- x + 1;` / `f x`.
- On "It's sugar" a raking light crosses the canvas, and the underpainting shows through the green as a faint layer, the desugared form (*from the source's table*):

| written | read as |
|---|---|
| `let &x = ... in` | `let (x: ref ...) = ... in` |
| `f x` | `f x.contents` |
| `x <- ...` | `x.contents <- ...` |
| `let ref x = ...` | `let &x = ref ...` |

- A footnote strip under the frame: *`&` adds the type `ref …` · `let`/`val ref` and `let`/`val &` allowed at top level · works in logic, but not introduced inside a term*.

### S4-2 · Reference parameters
**VO:** The sugar reaches patterns, parameters and calls. A parameter ampersand x, of type ref int, receives the caller's reference itself, so incr changes the caller's variable. At a call, g ampersand x passes the reference, and the ampersand only goes on a variable. Pure logic symbols can't take such parameters. None of this needs ref dot Ref, which you import only for the ref type, the ref function, contents, colon-equals or bang; and colon-equals is fully replaced by the left arrow. One trap: in a chain like zero less than x, custom operator, seventeen, x is read anyway.

*Animation, slide S4-2 · Reference parameters*
- A card (*from the source*):
  ```
  let incr (&x: ref int) =
    x <- x + 1
  let f () =
    let ref x = 0 in
    incr x;
    x
  ```
- **The device: a dual-control car** (*illustration*). A driving-school car seen from above, with two steering wheels and two sets of pedals. The caller sits on the left with `x`; `incr` sits on the right. On "receives the caller's reference itself" `incr` presses its brake pedal, and the one car slows: the caller's `x` dial reads 1. On "passes the reference" a second car labelled `g &x` drives in with the same dual controls.
- A strip of rules writes under the car: *`(ref x: int)` = `(&x: ref int)`, type annotation optional* · *`match e with (x, &y) -> y end`* · *a let-function with such parameters keeps its argument un-dereferenced in logic* · *pure logic symbols: no such parameters* · *`&` only on a variable*.
- On "ref dot Ref" two columns: *no import needed*: `let ref`, `&x`, `g &x`; *needs `ref.Ref` (or `why3.Ref.Ref`)*: the `ref` type, the `ref` function, `.contents`; *needs `ref.Ref`*: `:=`, `!`. `:=` is struck through: *use `<-`*.
- On "One trap" the chain `0 < x :< 17` appears, and `x` is shown read as a value, with the caption *dereferenced anyway, even if `(:<)` expects a ref on its left*.

### S4-3 · The 1.0 rewrite
**VO:** Older still is version 1.0, when the program syntax was reworked. Tick L colon became label L in, and at x tick L became x at L. Backslash x dot e became fun. Namespace became scope, use import M became use M, quoted attributes became bracket-at, and loop became while true. Type model became type equals abstract. Two rules changed too: logic symbols can't appear in non-ghost code, so there's no polymorphic equality in programs; equality is defined per type, as the standard library does for int.

*Animation, slide S4-3 · The 1.0 rewrite*
- **The device: old lines printed out of register, `chromaticAberration`, the video's only one.** The 1.0 table fills the board as two columns, *0.88* (amber) and *1.0* (green), *from the source*:

| 0.88 | 1.0 |
|---|---|
| `function f ...` | `let function f ...` if called in programs |
| `'L:` | `label L in` |
| `at x 'L` | `x at L` |
| `\ x. e` | `fun x -> e` |
| `use HighOrd` | not needed any more |
| `HighOrd.pred ty` | `ty -> bool` |
| `type t model ...` | `type t = abstract ...` |
| `abstract e ensures { Q }` | `begin ensures { Q } e end` |
| `namespace N` | `scope N` |
| `use import M` | `use M` |
| `"attribute"` | `[@attribute]` |
| `meta M prop P` | `meta M lemma P`, `meta M axiom P` or `meta M goal P` |
| `loop ... end` | `while true do ... done` |
| `type ... invariant { ... self.foo ... }` | `type ... invariant { ... foo ... }` |

- At the start every amber cell is shown with **`chromaticAberration`**: its red, green and blue channels drift a few pixels apart, like a print out of register. As each row is spoken, its old cell snaps back into register while its new cell writes in. Rows not spoken (`function`, both `HighOrd` rows, `abstract`, `meta`, `self.foo`) snap together in one sweep at the end.
- On "Two rules changed" a strip appears under the table: *logic symbols: ghost code only · no polymorphic `=` in programs · equality declared per type (`int` already has one)*.

### S4-4 · Pause: what do these become?
**VO:** Three lines from before 1.0. A use import of int dot Int. A function whose name carries the label W colon diverges colon N. And any int, ensures result greater than zero. What does each become today? Your turn. <gap 4>

*Animation, slide S4-4 · Pause*
- **The device: three amber lines, each with a blank green card beside it** (*illustration*):
  1. `use import int.Int`
  2. `let f "W:diverges:N" (n: int) = body`
  3. `any int ensures { result > 0 }`
- At "Your turn" the countdown ring starts. Nothing moves.

### S4-5 · Answer: two changes of meaning
**VO:** The first is just use int dot Int. The second: before 1.0, a loop or recursive function without a variant meant partial correctness, with a warning suggesting a diverges clause, and that label silenced it. Now it's an error. Prove termination, declare the function diverges, or put vc colon divergent on the expression: the body, not the name. The third still parses, but any used to hand you a value as if an axiom said one exists. Now you must prove one exists; here, one will do. For the old meaning, write val x of type int, same ensures, in x.

*Animation, slide S4-5 · Answer*
- The three cards fill in green, in turn: `use int.Int`; `let f (n: int) = [@vc:divergent] body`; and for line 3, *still accepted; now proves ∃ r. r > 0*, with the old meaning written as `val x: int ensures { result > 0 } in x`.
- **The device: a promissory note being called in** (*illustration*). For line 2, an old note reads *"W:diverges:N" — termination waived* in amber. On "Now it's an error" a red line crosses it, and three options print beneath: *a variant* · *`diverges`* · *`[@vc:divergent]` on the expression*. The attribute tag pins onto the body, not onto `f`.
- For line 3, a second note reads *I promise a value with `result > 0` exists*. On "you must prove" the note is turned over, and the back must be filled in: *witness: 1* writes itself, with a green ✓ chip. A third note beside it, `any int ensures { result < result }`, is turned over too: no witness can be written, and its chip stays amber ?. Caption: *under the old reading, this assumed a falsehood (Appendix B)*.

### S4-6 · Two older layers
**VO:** Two older layers, briefly. At 0.80, contracts moved from braces around the body to requires, ensures, raises and writes, and records lost their bar-braces. Before that came Why 2, which Why3 redesigned: a new logic with algebraic types, pattern matching, recursive and inductive definitions, and reusable theories; tasks and transformations, with one generic way to talk to provers; a library with an API; a graphical tool with sessions and parallel provers; and plugins.

*Animation, slide S4-6 · Two older layers*
- **The device: a growth chart** (*illustration*). A tall strip of measuring tape on a wall, with dated notches inked in orange: *Why 2*, *0.73*, *0.80*, *0.88*, *1.0*, *1.2*, *1.9*.
- On "At 0.80" the notch *0.73 → 0.80* opens two cards side by side, *from the source*. Left, in amber (0.73):
  ```
  let rec f (x:int) (y:int): t
    variant { t } with rel =
    { P }
    e
    { Q }
    | Exc1 -> { R1 }
    | Exc2 n -> { R2 }
  ```
  Right, in green (0.80):
  ```
  let rec f (x:int) (y:int): t
    variant { t with rel }
    requires { P }
    ensures { Q }
    raises { Exc1 -> R1
           | Exc2 n -> R2 }
  = e
  ```
  Under them a strip of smaller pairs: `{| field: int |}` → `{ field: int }` · `{| field = 5 |}` → `{ field = 5 }` · `val f …: { P } t writes a b { Q }` → `val f …: t requires { P } writes { a, b } ensures { Q }` · `use import module M` → `use import M` · `abstract e { Q }` → `abstract e ensures { Q }`.
  (*corrected: the record row's `~:~` is a typesetting artefact*)
- On "Before that came Why 2" the bottom notch *Why 2* lights, and five short labels branch up the tape to *Why3* as each is spoken: *new logic language* · *tasks and transformations* · *a library with an API* · *a graphical tool with sessions* · *plugins*. Each label unfolds a line of detail: *algebraic types, pattern matching, recursive definitions with termination checking, inductive predicates, theories reused and instantiated* · *generic prover communication* · *documented API* · *sessions saved and restored, parallel prover calls, transformations on demand, proofs edited for interactive provers* · *new transformations, new provers*.

---

## S5. Close (~0.4 min)

### S5-1 · More than one way in
**VO:** So Why M L is the main way in, not the only one. Micro-C and micro-Python hide a contract in code that a compiler or an interpreter still accepts. MLCFG takes a graph of gotos, if every loop crosses an invariant. A few commands turn sources into pages, pictures and counts. And older code reads fine, once you know what changed.

*Animation, slide S5-1 · More than one way in*
- **Callback: the four-colour click pen.** The pen returns to the centre. Its four tabs click down one after another on the four clauses, and each writes one stroke: blue `#@`, violet `goto L1`, teal `why3 doc`, orange `let ref x`. The four strokes form a small square around the title, *Not Only WhyML*. The goal-status key fades in under it.

---

**Storyboard notes (2026-12-16)**

- **Files.** In `part15/video`:
  - `src/script.mjs` (TITLE *Not Only WhyML*, SLUG `why3-guide-part15`, 6 chapters), with the narration in `src/script/p1.mjs` (chapters 0–2) and `p2.mjs` (chapters 3–5);
  - `src/model.ts`: the computed values on screen, asserted at load (the max_array run on [3, 1, 4, 1, 5, 2], the two pairs that meet the printed contract, the j < i counterexample, `find(3, [1, 3, 3])`, the 8 and 10 lines of S3-4). All three `check/part15-*.py` scripts were re-run and pass;
  - `src/scenes/_shared.tsx` (the pen, the treasure map, the listing card), `a.tsx` (S0001–S0107), `b.tsx` (S0201–S0207), `c.tsx` (S0208–S0213), `d.tsx` (S0301–S0304), `e.tsx` (S0401–S0501), `index.ts` and `thumb.tsx` (the pen with one line of code in each ink).
  - `tools/meta.mjs` has the spoken-to-written caption forms (checked by printing them; `meta.mjs` itself was not run).
  - Storyboard page: `part15/storyboard/index.html`, with its stills in `part15/storyboard/stills/`.
- **Size.** 33 scenes, 252 stills (one per cue plus each scene's end). Narration is estimated at 17:29 including the three 4 s pauses; with gaps and chapter bumpers the timeline is **18:00** (from the text at 13.5 characters a second, no audio). This is longer than the outline's 16.3 min, because the estimate adds pauses at punctuation and counts spelled-out forms such as "M L C F G" letter by letter.
- **Narration changes:**
  - S1-2 ends with "To Why3, it's the specification", for the filter turning back.
  - S1-7 says "the published grammar" and "the rule printed with it", instead of "the text beside it".
  - S2-7 asks "What about four invariants in a row?" and gives the rule (*one cut*) after the failed separate cuts, not before.
  - S4-5 says "the value one will do". The rest is the outline's text with cue marks and small joins.
- **Deviations from the animation blocks:**
  - S1-2: the filter is a dial beside the card, and its grain lies over the whole card and turns with it. The lines are too wide for a round glass on top.
  - S1-3: the stack stays in place as a column; each lid lifts off and its dumplings come out to the right. The expression operators (coverage row 10) are added to the *statements* basket.
  - S1-4: the mirror line is horizontal, with the micro-Python card under the micro-C card. Side by side, the full lines would be under 24 px. So matching lines are not level; the unpartnered `variant` line is lit instead of facing a dotted gap.
  - S1-6: the two files are shortened (labelled), so they fit side by side.
  - S1-7: the calendar's doors carry the list's indices, 0 to 5.
  - S2-1: two rows of the card open up so that the pole is long enough to see. Before the card, the definition of MLCFG and its two uses are shown.
  - S2-3: the book's L1 passage ends "if False, turn to the end", as the real block does.
  - S2-7: each strip's status is a round badge in the goal-status colours; the failed goal uses the full chip.
  - S2-12: the boxes nest as *{…}* ⊃ *L (loop)* ⊃ *L1 (loop)* ⊃ *L2*, which are max_array's two real loops. The outline had one box marked *loop*.
  - S3-1: only `array` is underlined, because `length` is not on the sheet, and the link is drawn on the HTML page.
  - S3-4: the page and the bubble lean left, over the key *specification*. The counts (8 specification lines, 10 code lines) are by hand, and the screen says so.
  - S4-1: the third line is painted over before the second, in the order of the words (read, then write). The desugared lines show under the green ones.
  - S4-6: the 0.80 cards leave before the Why 2 labels branch out.
  - S5-1: each of the pen's strokes is one side of the square, with its code beside it.
- **Effects** (each with the outline's meaning, no swaps): `mirror` S1-4, `duotone` S1-6, `tear` S2-7, `snowFall` S2-13, `skew` S3-4, `chromaticAberration` S4-3. Details:
  - `duotone` inks the bands behind the lines, and the text lies over them, because the effect has only two colours.
  - `snowFall` makes the flakes; the parentheses that settle on the tree are drawn over it.
  - `chromaticAberration` runs on the waiting rows and, for a moment, on the row that is snapping back.
- **`series.tsx`:** not changed. Its `Code` card colours every comment grey and does not know `cfg`, `goto`, `switch`, `var` and `absurd`, so the C, Python and MLCFG listings (and the WhyML beside them) use a part-local card with the same look, a language-coloured edge and green annotation lines. The shell lines use the series card.

---

**Video (2026-12-17).** `out/why3-guide-part15.mp4`, 17:05, 1920×1080 at 30 fps, 6 chapters, 33 scenes. It was voiced by Clyde on eleven_v4 (about 12,970 characters). The storyboard was rebuilt at the voiced timing (252 stills). The three countdowns are silent, and only the ring moves during them. The transcript check heard a lone 'm' as 'n', so S2-2, S2-6, S2-8, S2-9 and S4-3 spell it 'Em' in speech (captions still show m), and S4-5 was reworded; all six were re-voiced. The dependency graph on S3-3 arrives earlier so it can be read. It plays from `deck/`.

## Appendix A: Coverage

Every point on this part's pages, where it is communicated, and how. V = spoken in the narration; S = on screen. Points shown in full on screen but spoken only in summary are marked S (+V summary).

| # | Point | Page | Slide | How |
|---|---|---|---|---|
| 1 | Why3 verifies programs in languages other than WhyML; micro-C and micro-Python are tiny subsets designed for teaching, with their own specification languages in special comments | 96 | S1-1 | V+S |
| 2 | MLCFG: an extension of WhyML with unstructured bodies and gotos | 96 | S1-1, S2-1 | V+S |
| 3 | Coma (Continuation Machine): an intermediate verification language, a plugin | 96 | S1-1, S2-13 | V+S |
| 4 | Any tool (`prove`, `ide`, …) accepts `.c`, `.py`, `.coma`, `.mlcfg`; the suffix selects the format | 96 | S1-1 | V+S |
| 5 | micro-C is a valid subset of C, so its files go to a C compiler | 96 | S1-1, S1-2 | V+S (App. C: C99) |
| 6 | Annotations in `//@` or `/*@` comments | 96 | S1-2 | V+S |
| 7 | `#include` ignored by Why3, allowed so that code using `printf` compiles | 96 | S1-3, S1-6 | V+S |
| 8 | Functions return `void` or `int`; parameters `int x` or `int x[]` | 96 | S1-3 | V+S |
| 9 | Function contract: requires, ensures, variant (comma-separated terms) | 96 | S1-2 | V+S |
| 10 | Expressions: literals, `++`/`--`, array access, arithmetic and comparison, `&&`/`||`, `!`, calls, `scanf` | 96–97 | S1-3 | S (+V summary) |
| 11 | Statements: `;`, return, `int x;`, `int x[e];`, break, if/else, while, for, expression statements, blocks | 97 | S1-3 | V+S |
| 12 | Assignment operators `=`, `+=`, `-=`, `*=`, `/=` | 97 | S1-3 | S |
| 13 | In-code annotations: label, assert, assume, check | 97 | S1-3 | V+S |
| 14 | Loop annotations (invariant, variant) before the block or at its start | 97 | S1-2 | V+S |
| 15 | Logic declarations: function (declared or defined), predicate (declared or defined), axiom, lemma, goal | 97 | S1-3 | V (kinds) + S (forms) |
| 16 | Logic functions return `int` only | 97 | S1-3 | V+S |
| 17 | Terms: `t[i]`, `t[i <- v]`, `!`, `old(t)`, `at(t, L)`, connectives `-> <-> || &&`, comparisons, arithmetic, if-then-else, let, forall/exists over `x` or `x[]`, calls | 97–98 | S1-3 | V (+S full) |
| 18 | Grammar typos `"% )` and `"else term` | 98, 100 | — | App. C |
| 19 | `scanf("%d", &x)` only | 98 | S1-3 | V+S |
| 20 | `printf(literal, e1…en)`, the `%d` count not checked | 98 | S1-3 | V+S |
| 21 | `rand()` returns 0 to RAND_MAX | 98 | S1-3 | V+S |
| 22 | Logic built-ins `length(a)`, `occurrence(v, a)` | 98 | S1-2, S1-3 | V+S |
| 23 | micro-Python is a valid subset of Python 3, so its files go to an interpreter | 98 | S1-1, S1-4 | V+S |
| 24 | Annotations in `#@` comments | 98 | S1-4 | V+S |
| 25 | `from … import` ignored by Why3, allowed so that `randint` runs | 98 | S1-6 | V+S |
| 26 | `#@ constant` above a definition | 98 | S1-7 | V+S |
| 27 | `def` with type hints (`int`, `list[int]`, `'a`), optional return type, optional `#@ function` | 99 | S1-4, S1-7 | V+S |
| 28 | Contract: requires, ensures, variant | 99 | S1-4 | V+S |
| 29 | Expressions: None/True/False, `//`, `%`, `and`/`or`/`not`, tuples, lists, conditional expression | 99 | S1-7 | V+S |
| 30 | Statements: if/elif/else, while, for-in, return, assignment, `a[i] =`, break, label, assert/assume/check | 99 | S1-7 | V (+S) |
| 31 | Loop annotations at the start of the loop body | 99 | S1-4 | V+S |
| 32 | Top-level statements allowed in a file | 98 | S1-7 | V+S |
| 33 | Logic declarations: function (optional variant and `= term`), predicate (optional `= term`), axiom, lemma | 100 | S1-7 | V+S |
| 34 | "Cannot be given definitions … axiomatized using toplevel assume", contradicting the grammar | 100 | S1-7 | V+S; App. C |
| 35 | Terms add `by` and `so` | 100 | S1-7 | V+S |
| 36 | Built-ins `pow`, `len`, `int(input())`, `range(l, u)` (and `for x in range(l, u)`), `randint(l, u)` | 100 | S1-4, S1-7 | V+S |
| 37 | Logic built-ins `len`, `occurrence` | 100 | S1-4 | V+S |
| 38 | Limitation: lists are arrays whose size cannot change | 100 | S1-7 | V+S |
| 39 | MLCFG is experimental; for unstructured algorithms; a target for unstructured languages such as assembly | 101 | S2-1 | V+S |
| 40 | `let cfg` form: contract, `var` declarations, initial block, labelled blocks | 101 | S2-3 | V+S |
| 41 | Instructions: unit-typed WhyML expressions, not return or absurd; code invariants | 101 | S2-3 | V+S |
| 42 | `invariant I { t }`: like an assert, and a cut for VC generation | 101 | S2-7 | V+S |
| 43 | Terminators: goto, switch (branches end in terminators), return, absurd | 101 | S2-3 | V+S |
| 44 | Grammar: files hold modules; `let rec cfg … with`; `scope` | 102 | S2-3 | V (+S) |
| 45 | Grammar artefacts (empty terminator alternative, unquoted `:`) | 102 | — | App. C |
| 46 | The example's provenance | 102 | — | *dropped*: names people and publications (series rule) |
| 47 | max_array in C with its annotations | 102 | S2-1 | V+S (corrected) |
| 48 | The control-flow graph: entry, L, invariant, cond, exit, do, and its edge labels | 102–103 | S2-2 | V+S |
| 49 | Label mapping: L = L, L1 = invariant, L2 = do | 103 | S2-5 | V+S |
| 50 | max_array in MLCFG, with the ghost result `ind` | 103–104 | S2-4, S2-5, S2-6 | V+S |
| 51 | The `j <= i, not j < i` comment | 104 | S2-8, S2-9 | V+S |
| 52 | Consecutive invariants act as a single cut | 104 | S2-7 | V+S |
| 53 | Error messages (five) | 104 | S2-10 | V+S |
| 54 | Every cycle needs an invariant (any loop needs a loop invariant) | 104 | S2-2, S2-10 | V+S |
| 55 | No termination proofs | 104 | S2-11 | V+S |
| 56 | `cfg`, `goto`, `switch`, `var` become keywords | 104 | S2-11 | V+S |
| 57 | No trailing code after a switch; workaround with an extra block and gotos | 104 | S2-11 | V+S |
| 58 | No if-then-else; use a switch on True/False | 104 | S2-5, S2-11 | V+S |
| 59 | `[@cfg:stackify]` reconstructs loops | 104 | S2-12 | V+S |
| 60 | `[@cfg:subregion_analysis]` infers invariants on regions never modified in a loop | 104 | S2-12 | V+S |
| 61 | S-expressions: intermediate format only, mirroring the parse trees of the OCaml interface, the same as `pp --output=sexp` | 105 | S2-13, S3-2 | V+S |
| 62 | Needs the `ppx_sexp_conv` library at build time | 105 | S2-13 | V+S |
| 63 | Recommended over WhyML text for parse-tree users, since printing and reparsing are generated | 105 | S2-13 | V+S |
| 64 | Coma's reference is online | 105 | S2-13 | V+S |
| 65 | `why3 doc`: HTML from sources, code preformatted | 60 | S3-1 | V+S |
| 66 | Comments: `(***` ignored, `(**` prose (indented right after a non-empty line), `(*` code comments | 60 | S3-1 | V+S |
| 67 | Identifiers linked to their definitions | 60 | S3-1 | V+S |
| 68 | Options `-o`, `--index` (default for several files), `--no-index`, `--title`, `--stdlib-url` | 61 | S3-1 | V (+S names) |
| 69 | Markup: `{1 …}` to `{6 …}` headings, `{h …}` raw HTML, backquoted code | 61 | S3-1 | V+S |
| 70 | `style.css` generated, never overwritten | 61 | S3-1 | V+S |
| 71 | `why3 pp` usage | 61 | S3-2 | S (+V summary) |
| 72 | `--output=mlw` reformats | 61 | S3-2 | V+S |
| 73 | `--output=sexp`, only with `ppx_sexp_conv` | 61–62 | S3-2 | V+S |
| 74 | `--output=latex`: algebraic types, direct definitions, inductive definitions as mathpartir rules | 62 | S3-3 | V+S |
| 75 | `--output=dep`: module dependencies as a GraphViz dot digraph | 62 | S3-2, S3-3 | V+S |
| 76 | `--prefix`, default WHY | 62 | S3-3 | V+S |
| 77 | Dummy LaTeX command definitions printed in comments, for the user to define | 62 | S3-3 | V+S |
| 78 | Trailing digits and quotes removed from command names | 62 | S3-3 | V+S |
| 79 | `why3 show` subcommands: attributes, formats, metas, printers, transformations | 65 | S3-4 | V+S |
| 80 | `why3 wc`: `-l` (default), `-t`, `-f` (spec/code ratio), `-a` (count heading comments) | 65 | S3-4 | V+S |
| 81 | 1.2 auto-dereference: avoids the bang syntax; the four-row table | 195 | S4-1 | V+S |
| 82 | `&` adds the typing constraint `(x: ref …)` | 195 | S4-1 | V+S |
| 83 | Top-level `let`/`val ref` and `let`/`val &` allowed | 195 | S4-1 | S |
| 84 | Works in logic; such variables can't be introduced inside logical terms | 195 | S4-1 | V+S |
| 85 | Patterns: `match e with (x, &y) -> y end` | 195 | S4-2 | V (patterns) + S |
| 86 | Parameters `(&x: ref int)`, `(ref x: int)` the same; type annotation optional | 195 | S4-2 | V+S |
| 87 | Let-functions with such parameters keep their argument un-dereferenced in logic | 195 | S4-2 | S |
| 88 | Pure logical symbols can't have such parameters | 195 | S4-2 | V+S |
| 89 | The `0 < x :< 17` relation-chain edge case | 195 | S4-2 | V+S |
| 90 | Caller side `g &x`; `&` only on a variable; works in logic | 195–196 | S4-2 | V+S |
| 91 | No `ref.Ref` import for binders; programs without references inside data structures can be rewritten that way | 196 | S4-2 | V+S |
| 92 | `ref.Ref` or `why3.Ref.Ref` needed for the `ref` type, `ref` function, `contents`; `ref.Ref` for `:=` and `!` | 196 | S4-2 | V+S |
| 93 | `:=` fully subsumed by `<-` | 196 | S4-2 | V+S |
| 94 | The example file in the distribution | 195 | — | *dropped*: distribution path (series rule) |
| 95 | 1.0 syntax table, 14 rows | 196 | S4-3 | S (+V summary of 8 rows) |
| 96 | Logic symbols not in non-ghost code; no polymorphic equality in programs; equality per type (done for int) | 196 | S4-3 | V+S |
| 97 | The change list of the release for other incompatibilities | 196 | — | *dropped*: a distribution file name |
| 98 | Partial correctness: before 1.0 a missing variant meant partial correctness with a warning, suggesting `diverges`; `"W:diverges:N"` silenced it; now an error; `[@vc:divergent]` on the expression | 197 | S4-4, S4-5 | V+S |
| 99 | `any` now generates an existence VC; the old meaning is `val x:t ensures { P } in x` | 197 | S4-4, S4-5 | V+S |
| 100 | 0.80: records `{| |}` → `{ }` | 197 | S4-6 | V+S |
| 101 | 0.80: `use import module M` → `use import M` | 197 | S4-6 | S |
| 102 | 0.80: `{ P } e { Q } | Exc -> { R }` → requires/ensures/raises; `variant { t with rel }`; `writes { a, b }` | 198 | S4-6 | V+S |
| 103 | 0.80: `abstract e { Q }` → `abstract e ensures { Q }` | 198 | S4-6 | S |
| 104 | Why 2 → Why3: new logic syntax, algebraic types, pattern matching, recursive definitions with termination checking, inductive predicates, reusable and instantiable theories | 198 | S4-6 | V+S (termination checking S) |
| 105 | Proof tasks, task transformations, a generic way to talk to provers | 198 | S4-6 | V+S |
| 106 | Source code organised as a library with an API | 198 | S4-6 | V+S |
| 107 | Graphical tool: sessions saved and restored, parallel prover calls, transformations on demand, editing proofs for interactive provers | 198 | S4-6 | S (+V summary) |
| 108 | Plugins: new transformations, new provers | 198 | S4-6 | V (plugins) + S |

108 rows. Three are dropped: the example's provenance, which would name people and publications, and two distribution file names. Two more go to Appendix C only, as grammar typos and artefacts.

---

## Appendix B: Checks

Run with `python3 -I` from `products/why3-guide/`. All pass.

| Script | What it checks | Result |
|---|---|---|
| `check/part15-micro.py` | The micro-C text of S1-2, exactly as on screen, compiles with `clang -std=c99 -Wall -Wextra -pedantic -Werror`. It fails under `-std=c89 -pedantic-errors`, because of `//` comments and the declaration in the `for` header. An instrumented copy, with each `//@` line replaced by an `assert` of the same formula, runs on 540 random arrays (lengths 0–8). The invariant holds at every loop-head arrival, the final one included. The variant stays ≥ 0 and strictly decreases. Both postconditions hold, and the result is the first index of `v`. The micro-Python text of S1-4, exactly as on screen, runs under Python; an instrumented copy (invariant asserted inside the loop and at its exit, postconditions in a wrapper) passes on the same arrays and agrees with C on every one. Each annotation line keeps to the printed grammar: an allowed keyword, `;` in C and none in Python, no chained comparison, `and`/`or` in Python, and no `\result` or `==>` in micro-C. Both listings fit 12 lines. **Pause S1-5**: a `//@` line full of non-C text still compiles; a `#@` line full of non-Python text still runs; `#include` and `from … import` are real directives to the preprocessor and the interpreter. | 2,212 checks pass |
| `check/part15-mlcfg.py` | The MLCFG blocks of S2-5 are interpreted literally on 3,000 random arrays: the four invariants hold at every arrival at L1, both postconditions hold at return, and `ind` points at the maximum. **The cut**: every state (arrays of length 1–3 over {0, 1, 2}, every `i`, `m`, `ind` in range) that satisfies the four invariants is run from the cut to the next cut or return. The printed invariants are re-established and the postconditions hold (185 states), and the path from the start establishes them. **Pause S2-8**: with `j < i` the invariant is still true on every real run, but the cut fails, as in a = [0, 1], i = 1, m = 0, ind = 0, which returns (0, 0). The failures are of two kinds, a wrong result and a broken invariant at L1. Dropping any one of the four invariants also breaks the cut. As four separate cuts, `i_bounds` alone does not give `ind_bounds` (a = [0], i = 0, ind = −1). The two cycles of the block graph both pass through L1; without invariants, both are "cycle without invariant". The picture's graph equals the block graph once `cond` is merged into L1. The C version agrees with MLCFG for n ≥ 1 on 2,000 arrays, its invariant holds, and with n = 0, which `requires n >= 0` allows, `goto L` reads `a[0]`. The printed annotation lines have unbalanced parentheses. The printed contract is met by a function returning `(0, ind)`, and `max = a[ind]` holds on every run. | 185,012 checks pass |
| `check/part15-syntax.py` | The auto-dereference table: the sugared side never shows `.contents`, the desugared side has no `&` or `let ref` (except the two sugar-to-sugar rows), and the `incr` example computes 1. The 1.0 table: every row changes something, each old-only marker (`'L`, `\ x.`, `HighOrd`, `model`, `namespace`, `use import`, quoted attribute, `prop`, `loop`, `self.`) occurs on the old side and none on the new side, and the divergence rule agrees with the attribute row (quoted label → `[@…]`, on the body). `any` on a finite model: with an impossible postcondition the old reading assumed a falsehood and the new existence VC is unprovable; with `result > 0` it is provable; `val … in x` generates no VC. The 0.80 table: braces balance; every piece (P, Q, R1, R2, rel, a, b, e, Exc1, Exc2) is carried over; requires/ensures/raises appear only on the new side. **Pause S4-4**: the three answers follow from the table and the two semantic notes. | 281 checks pass |

Not checkable without Why3: whether the illustrative micro-C and micro-Python files are accepted and proved, the exact S-expression shape, the generated LaTeX command names, and the output of `why3 show` and `why3 wc`. These are labelled *illustration*, *schematic* or *example*.

---

## Appendix C: Source notes and corrections

- **micro-Python logic definitions (p. 100).** The grammar gives `#@ function` an optional `= term`, and `#@ predicate` too, but the sentence right after it says logic functions and predicates "cannot be given definitions" and must be axiomatized with top-level `assume`. The video shows both, marks them as disagreeing, and advises using whichever form is accepted (S1-7).
- **Grammar typos.** In `"% )` (p. 98), a quote is missing: it should be `"%" )`. In `"else term` (pp. 98 and 100) the closing quote is missing: it should be `"else" term`.
- **"A valid subset of ANSI C" (p. 96).** The grammar's own `//@` comments and its `int i = e` inside a `for` header are C99, not C89. The illustration compiles as C99 and fails as C89 (Appendix B). The video says "a valid subset of C".
- **`result` in micro-C and micro-Python.** Neither grammar names the variable that holds a function's result. The illustration uses `result`, as WhyML does, and is labelled *illustration*. This is added from standard Why3 practice and is not stated on these pages.
- **Added meanings, not stated on these pages:**
  - `#@ function` above a `def` makes the Python function usable in specifications (S1-7);
  - a `for` loop over `range` needs no variant (S1-4);
  - ghost code is dropped by extraction (S2-4, a one-line re-teach).
- **The C max_array (p. 102).**
  - Its `ensures` and its loop `invariant` each have an unmatched `)`. They are shown *corrected*, with the layout compacted to 12 lines.
  - Its `requires n >= 0` allows `n = 0`, and then `goto L` reads `a[0]` out of bounds (checked). The MLCFG version's `requires { length a > 0 }` is the right condition. The video says so (S2-1).
- **The MLCFG contract (p. 103).** The postconditions never mention the result `max`, so a function returning `(0, ind)` meets them. `ensures { max = a[ind] }` holds on every run and would follow from the invariants (checked). The video shows the code as printed and adds this line as a suggestion (S2-6).
- **MLCFG grammar (p. 102).**
  - `terminator ::=` has an empty first alternative, a line-break artefact.
  - `cfg_fundef` has an unquoted `:` between `binder+` and `type`.
  - The video shows the source's informal `let cfg` shape instead of the grammar.
- **"cycle without invariant (starting from I)" (p. 104).** The explanation says "the other invariant clause named ." with the name missing; it is `I`.
- **The MLCFG listing (pp. 103–104)** is set more compactly on screen (S2-5). The comment `(* yes, j <= i, not j < i ! *)` is moved into the pause (S2-8). The tokens are as printed.
- **why3 doc (p. 60).** "Completed ignored" should be "completely ignored".
- **why3 pp usage (p. 61).** `<filename> <file>[[.<Module>].<object>]` names the file twice. The video shows the line as printed and says "a file, narrowed to a module or an object".
- **why3 wc (p. 65)** has no usage line. The video's command `why3 wc -f max_array.mlcfg` is an *illustration*.
- **0.80 table (p. 197).** `type t = { field~:~int }` is a typesetting artefact; the form is `type t = { field: int }`. It is shown *corrected*.
- **Why 2 summary (p. 198).** "Editing proofs for interactive provers (Coq only for the moment)" is dated: Why3 also drives Isabelle and PVS, and Coq is now called Rocq. The video says "editing proofs for interactive provers" without the restriction.
- **Withheld on purpose.** p. 102 traces max_array to a C specification language's reference, an early assembly language's first example, and two later research works, naming their authors. Under the series rules none of this is said or shown.
- **`use import M` → `use M` (p. 196).** The table gives the rewrite only. The video says "became use M" and does not claim that `use import` is rejected today.
- **Dated content.** The release notes are history: the video presents them as a guide to reading old code. They are not a list of current behaviour.

---

## Appendix D: Devices rejected because earlier outlines used them

The rejected devices were found by grepping the 185 `OUTLINE.md` files under `products/` (Parts 1–11 of this series included) before choosing:

- **For the suffix choosing a reader:**
  - a shape sorter (Parts 7 and 8 of this series, *Verified Rust* 3, *Car, Cdr, Cons*);
  - a revolving door (Parts 8 and 9);
  - a coin sorter (*One of These*);
  - a jukebox (*The Receiver Decides*);
  - a signpost or fingerpost (25 outlines, including *Read, Spec, Step*);
  - a radio dial (Part 13).

  Replaced by the flame test (S1-1).
- **For annotations that only one reader sees:**
  - invisible ink and a UV lamp (Parts 2, 6 and 8; *Before, After, Throughout*);
  - tracing paper (18 outlines, including *Ten Percent Right* and *The Ghost Heap*).

  Replaced by the polarizing filter (S1-2) and the duotone inks (S1-6).
- **For the micro-C reference:**
  - a periodic table (Part 7, *Turn and Sew*);
  - a parts list (Part 7);
  - Part 2's pegboards;
  - a spice rack (Part 12).

  Replaced by the steamer baskets (S1-3).
- **For fixed-size lists:**
  - theatre seats (Part 9);
  - a crossword grid (*Proving Programs*);
  - Part 9's muffin tin and Part 10's ice-cube tray;
  - a test-tube rack (*Plus One, Proved*, *Pause and Build* 1);
  - parking bays (9 outlines).

  Replaced by the advent calendar (S1-7).
- **For the jump into a loop:**
  - a trapdoor (10 outlines);
  - a chute (32).

  Replaced by the fire pole (S2-1).
- **For the control-flow graph:**
  - a maze (*Proving Programs*, *Pause and Try*);
  - a station line (rejected in Part 1);
  - Part 8's constellation and Part 11's pachinko board.

  Replaced by the treasure map (S2-2).
- **For the head and its ghost variable:**
  - a playbill (*Chip to Grip*, *Model-Checked Rust*);
  - a lab notebook (*Plus One, Proved*);
  - a ship's manifest (10 outlines);
  - mise en place (*Car, Cdr, Cons*);
  - Part 6's one-way mirror and Part 11's ghost time extensions.

  Replaced by the music stands (S2-4).
- **For the ghost index:**
  - a surveyor's flag or pin flag (Part 10, *Crash and Burn*);
  - a hot-air balloon (*Seen from Outside*);
  - Part 6's spotlight;
  - a crown on the tallest (Part 12's skittles).

  Replaced by the ring toss (S2-6).
- **For the inclusive bound:**
  - a sheepdog and pen (*Few Points Decide*);
  - wine glasses (Part 10).

  Replaced by the lamplighter (S2-9).
- **For limitations:**
  - out-of-order signs (10 outlines);
  - a detour (11);
  - scaffolding (*The Ghost Heap*, *Written, Never Run*);
  - "coming soon" easels in a shop window (Part 13 uses easels).

  Replaced by four uncut stones (S2-11).
- **For stackify:**
  - nesting dolls (13 outlines);
  - a jigsaw (Part 10 and 8 others);
  - Part 4's card inside a card.

  Replaced by lacquer boxes (S2-12).
- **For why3 doc:**
  - a newspaper (*Ten Percent Right* and 5 others);
  - Part 1's drawer;
  - a museum (24 outlines);
  - bookbinding (Part 17's sewn signatures).

  Replaced by an artist's portfolio case (S3-1).
- **For why3 pp:**
  - a cookie press with discs (Part 13).

  Replaced by a box grater (S3-2).
- **For LaTeX output:**
  - a rubbing (*Seen from Outside*, *Types from Types*);
  - Part 5's printer's type case;
  - Part 8's sign-writer.

  Replaced by the cyanotype (S3-3).
- **For the spec-to-code ratio:**
  - a spirit level (7 outlines);
  - Part 4's scale weights.

  Replaced by a bubble level on a leaning page (S3-4).
- **For auto-dereference:**
  - Part 2's bangs puffing away;
  - a lint roller (*Turn and Sew*);
  - a squeegee (*Car, Cdr, Cons*);
  - tweezers (7 outlines);
  - a zipper (*Pure and Total*);
  - a paint roller (*Pause and Build* 1);
  - a crumb sweeper (9 outlines).

  Replaced by the pentimento (S4-1).
- **For reference parameters:**
  - a remote control (*Purpose-Built*, *Not a Computer*);
  - a marionette or puppet (Part 8, *Fewer Dimensions*);
  - Part 8's dog on a leash and Part 4's relay baton;
  - Part 6's gift box for the `:<` edge case.

  Replaced by the dual-control car (S4-2).
- **For old-versus-new tables:**
  - Part 6's phrasebook and Part 2's interlinear gloss;
  - a misregistered print described as such (*Standard Issue*).

  Replaced by the table itself with `chromaticAberration` (S4-3).
- **For version history:**
  - Part 11's timeline scrubber and tree rings;
  - pencil marks on a door frame (*Proving Programs* and 4 others).

  Replaced by an inked growth-chart tape (S4-6).
- **Series rules:** conveyors, VERIFIED stamps, trains, staircases and plates are not used. The obvious metaphors of the parallel parts are avoided too: execution and counterexamples, compilation and drivers, C and Java output, interactive provers, and the API.
