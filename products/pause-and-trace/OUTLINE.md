# Pause and Trace
### Nineteen worked problems on how programs run: parameters, scope, frames, pointers, types, invariants, continuations, unification and search, each with four seconds to try it first
*A worked-problems series for a set of 19 sample problems (I–XIX) on programming languages: `material/PL-handouts/second-mid-term-problem-set.pdf`, 11 pages. The set gives no answers: the worked answers are in this outline. Every answer that can be run was run when this outline was written (`check/run_all.py`, 133 checks, all pass; Appendix A). No ML system is installed, so the ML answers were run as OCaml translations (same inference, same call-by-value); the Prolog answers were run on the small Prolog from Logic Plus Control (`products/logic-plus-control/check/miniprolog.py`); the C answers were compiled with clang.*

*Animation content added 2026-12-10: one animation per slide, written directly under each beat as an *Animation, slide …* block. The slide ids follow the beats: `1·S0` (intro), `1·A` (Toolkit card A), `1·P2-Q3` (Problem 2's third question card), `1·P2-W3` (its work frame), `1·S1` (outro).*

**Animation rules** (after `REMOTION_GUIDE.md` §11):
- **One moving idea per slide**, on the words the VO says; the cue words quoted in each block are from the drafted VO and are re-timed to the recorded words in the storyboard. Nothing is scheduled after a slide's last narrated word.
- **Pauses are still.** During each `<gap 4>` only the countdown ring (R2) moves. No question card shows or hints at its answer before the countdown ends: answer pictures start on the work frame.
- **No device twice** within a part or across the three parts, except the recurring elements below and callbacks named as callbacks. Devices were checked against the earlier outlines (8.6 MB, including *One Way In*, *A Frame for Every Call*, *Days Are Not Integers*, *Typed and Sewn* and *Logic Plus Control*, which cover the same topics) and against the shared ledger of the five handout outlines written at the same time.
- **Invented pictures are labelled** *illustration*. Every value shown in an animation is one already in the slide's checked content.
- **Heavy effects** (`@remotion/effects`) are used once each per part, for one meaning, for a few seconds. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, CSS transforms).

**Recurring elements** (the only devices that repeat):
- **R1 question card.** Deals in with the tag *Problem k of N · part j of m*; its text prints as it is read; then everything stops.
- **R2 countdown ring.** 4 s, top right; the only motion during a pause.
- **R3 question strip.** On the first work frame the card shrinks to a strip along the top.
- **R4 answer box and ✗.** The green answer box lands with a spring; a tempting wrong answer gets a red ✗ and its one-line reason.
- **R5 takeaway banner.** Slides up under the work on the takeaway sentence.
- **R6 Toolkit card.** A card whose rows print one per phrase; each Toolkit card has its own device beside the rows.
- **R7 four-step strip** *Question → 4 s → Answer → In plain words*, laid out differently in each intro.
- **R8 inks (Part 1).** Value grey, reference blue, name violet; control link solid, access link dashed.

**Heavy effects, per part** (allotted to this series only):

| Part | Effect | Slide | Meaning |
|---|---|---|---|
| 1 | `invert` | 1·P2-W3 | the dynamic-scope answer that ML does not give |
| 1 | `shadowsHighlights` | 1·P3-W2 | the one binding that survives `adder`'s call |
| 1 | `scanlines` | 1·P4-W2 | a real machine run printing `7` |
| 1 | `fractalNoise` | 1·P4-W3 | an unreachable cell handed back by the collector |
| 1 | `turbulentDisplace` | 1·P5-W2 | the swap proof buckling under `swap(a, a)` |
| 2 | `pixelate` | 2·P1-W2 | the float `1.0` reduced to its raw bits |
| 2 | `outline` | 2·P2-W2 | structural equivalence: only the shape counts |
| 2 | `contrast` | 2·P2-W3 | C's struct declarations made distinguishable |
| 2 | `lensBlur` | 2·P3-W1 | the principal type coming into focus |
| 2 | `emboss` | 2·P5-W2 | the constructor pressed into each value |
| 2 | `glow` | 2·P5-W3 | the `Int` items, the only ones that count |
| 3 | `longShadows` | 3·P2-W3 | the closures' hidden cost in CPS `reverse` |
| 3 | `roughenEdges` | 3·P4-W | the stack running out under `cond` |
| 3 | `blur` | 3·P5-W1 | `_`: anything goes in this slot |
| 3 | `linearProgressiveBlur` | 3·P5-W2 | `f(f(f(…)))`, a term that never ends |
| 3 | `lines` | 3·P8-W | the generator's ruled list of candidates |
| 3 | `venetianBlinds` | 3·P9-W2 | partial colourings shut before they are completed |

`starburst` was allotted to Part 1 but fitted no meaning, so it is unused.

**Collisions replaced** (devices that earlier videos already use): a luggage tag (became the viewport and recipe card), a carbon copy (the translucent lift-off), find-and-replace renaming (letter-by-letter retyping), coins (unit blocks), rods along a ruler (unit blocks), a baton (handwriting crossing a seam), sleeves (the word `list` growing on a type), name plates (a hatch per struct declaration), an odometer (the 81-cell grid), a fan of cards (a brace over three spellings), a flipping tile (a U-turn track), stamps (a ghost run), dropped pins (labels sliding into squares). Against the handout outlines written alongside: a triptych of panels (one store replayed in three takes), letter-by-letter rewriting (a one-cut rename), overlaid silhouettes (parts lists), labels climbing a tree (a rising checking line), blank type tiles (an equation ledger), a downward streak of calls (a chain of `cond` boxes), elements waiting to be re-consed (a bucket brigade), an invariant dyeing the branches (a rule bar), threads (labels sliding in). Nesting dolls and funnels, considered for continuations, were already used.

- **Three parts, grouped by idea, not by the set's order.** The 19 problems interleave topics, many have three or four sub-questions, and about half ask for explanations rather than results. One video would run about 45 minutes, so the series has three standalone parts of about 12–17 minutes:
  - Part 1, *Names, Cells and Frames*: parameter passing, scope, activation records, pointers, aliasing (I, IV, V, VI, VII).
  - Part 2, *What Types Promise*: type safety, type equivalence, ML type inference, a list type that holds anything (II, III, XI, XII, XIII).
  - Part 3, *Loops, Continuations and Search*: control, first written out by hand and then left to Prolog: a loop built from an invariant, continuation-passing style, tail recursion, a conditional that isn't one, then unification and three Prolog programs that search (VIII, IX, X, XIV, XV–XIX).
- **Each part is standalone.** No part refers to another part or to any other video. Inside a part, a problem may point back to an earlier problem in the same part ("the `foo` from a moment ago").
- **It never points at its source.** The screen and the voiceover never say "the exam", "the midterm", "the course", "in class", "the lectures", "the text book", "page 352" or the set's course number, and never "Problem IX".
  - Problems are numbered **within each part** on screen (*Problem 3 of 5*). The *[IX]* tags in this outline are production notes only.
  - Whatever a problem takes from outside itself is put on screen instead, in a **Toolkit card** before the problems that need it: the small statement language with assertions (Part 3), the continuation-passing transformation (Part 3), the definition of `reduce` (Part 2), the conventions for parameter passing (Part 1) and the meaning of "strongly typed" (Part 2).
- **One pause per question card.** Each question card is read out, then **4 s of real silence** with a countdown ring, so the viewer can pause the video and try it. A problem with several sub-questions shows them one card at a time, each with its own pause, except where the sub-questions are short items of one kind (XI.2 (a)–(e), XV.1 (a)–(c), XVI 1–3), which share one card and one pause.
- **Model answers are short and concrete.** Every explanation answer gets a two- or three-sentence answer plus one small example on screen, never a wall of prose. Every example on screen is one that was run (Appendix A).
- **Corrections are made openly where they matter to a solver, silently where they don't** (Appendix A.2): the `fib` that calls itself forever is pointed out as part of the answer; the missing fourth `addsto` answer is shown and explained; the predicate's two names, the list type's two names and the `clique` query's wrong size are fixed silently.
- **Short gaps between frames:** about 0.6 s after each frame's narration, no end holds.
- **Mono rules:** JetBrains Mono for code; ML in SML syntax (`fun`, `fn x => …`, `nil`, `::`, `'a`, `~1`); Prolog in SWI style; C in C11. Use ⇒, never ⟹; write 1/2, never ½; `≠` and `≥` in prose and assertions, `<>` and `>=` inside code.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~45 min in all, from the voiceover drafted here at 13.5 characters per second, plus 4 s per pause and 0.6 s per frame: Part 1 ~12 min (13 pauses), Part 2 ~15 min (17 pauses), Part 3 ~17 min (14 pauses). The storyboard's narration may run longer where it reads code aloud; Part 3 is the one to watch (Appendix D.1). |
| **Assumed audience** | Students who have met these topics once and want to practise: parameter passing, scope, activation records, pointers in Pascal and C, type checking, ML and its type inference, Prolog. The Toolkit cards recap what each part needs but do not teach it from scratch. |
| **Promise** | Every problem in the same order: the question, four seconds to try it, the worked answer, and one line on why it works. |
| **One-line answer** | Trace it: run the fragment under each rule, expand the type equations, step the loop, follow the continuation, unify the terms, walk the search. |

### 0.1 The three parts

| Part | Title | Toolkit cards | Problems | Pauses | Estimate |
|---|---|---|---|---|---|
| 1 | *Names, Cells and Frames* | A Passing a parameter · B Scope and frames · C Pointers and aliases | 5 | 13 | ~12 min |
| 2 | *What Types Promise* | D Types and checking · E Types in ML | 5 | 17 | ~15 min |
| 3 | *Loops, Continuations and Search* | F Statements and assertions · G Tail calls and continuations · H Unification · I How Prolog searches | 9 | 14 | ~17 min |

Each part is built the same way:
1. **Intro** (1 frame): the title card and the four-step strip *Question → 4 s → Answer → In plain words*.
2. **For each group:** one **Toolkit card** frame, then that group's problems.
3. **Outro** (1 frame): the part's problems in one line each.

### 0.2 All 19 problems

**Part 1: Names, Cells and Frames**
| # | Source | Card | Short title | Pauses |
|---|---|---|---|---|
| 1 | I | A | One fragment, three answers | 1 |
| 2 | IV | B | Static or dynamic scope | 4 |
| 3 | V | B | When a frame must outlive its call | 2 |
| 4 | VI | C | What pointers break | 3 |
| 5 | VII | C | Two names for one cell | 3 |

**Part 2: What Types Promise**
| # | Source | Card | Short title | Pauses |
|---|---|---|---|---|
| 1 | II | D | Type safety | 4 |
| 2 | III | D | When are two types the same? | 3 |
| 3 | XI | E | Principal types, five declarations | 2 |
| 4 | XII | E | The type of `accumulate` | 4 |
| 5 | XIII | E | A list that holds anything | 4 |

**Part 3: Loops, Continuations and Search**
| # | Source | Card | Short title | Pauses |
|---|---|---|---|---|
| 1 | VIII | F | A loop from an invariant | 1 |
| 2 | IX | G | Tail calls by continuations | 2 |
| 3 | X | G | Summing a tree with a continuation | 3 |
| 4 | XIV | G | A conditional that isn't one | 1 |
| 5 | XV | H | What a pattern demands | 3 |
| 6 | XVI | H | Three unification problems | 1 |
| 7 | XVII | I | Subsets that add up | 1 |
| 8 | XVIII | I | Cliques by generate and test | 1 |
| 9 | XIX | I | Colouring a graph | 1 |

The cards are lettered A–I in this outline only. On screen a Toolkit card is titled by topic ("Passing a parameter").

### 0.3 Terminology (each said once, on the Toolkit card that introduces it)
- **Formal / actual parameter:** the name in the procedure's declaration / the expression in the call.
- **Call-by-value:** the actual's value is copied into a fresh local cell. **Call-by-reference:** the formal names the actual's cell, fixed at the call. **Call-by-name:** the formal stands for the actual's text, re-evaluated in the caller's environment at every use.
- **Static (lexical) scope:** a free name refers to the declaration that encloses it in the program text. **Dynamic scope:** to the most recent binding still active at run time.
- **Activation record (frame):** storage for one call: parameters, locals, saved state. **Control (dynamic) link:** points to the caller's frame. **Access (static) link:** points to the frame of the procedure that textually encloses this one.
- **Dangling pointer:** points to storage that has been freed. **Garbage:** storage no longer reachable. **Alias:** a second way of naming the same cell.
- **Type error:** an operation applied to a value of the wrong type. **Type safe:** no run of the program has a type error. **Static / dynamic checking:** before the run / during it. **Strongly typed:** no type error goes undetected.
- **Structural equivalence:** two types are the same if they are built the same way. **Name equivalence:** the same only if they have the same name.
- **Type variable** `'a`, **instance** (substitute types for type variables), **principal type** (the most general type; every other type is an instance of it).
- **Invariant, precondition, postcondition, variant** (a quantity that drops on every pass and can't drop forever).
- **Tail call:** a call whose result is the caller's result, with nothing left to do. **Tail recursive:** every recursive call is a tail call. **Continuation:** a function that receives a result and does "the rest of the computation".
- **Substitution, unifier, most general unifier (mgu), common instance, occurs check.**
- **Generate and test:** produce candidates by backtracking, then keep only those that pass a test.

### 0.4 Notation on screen
- **Question cards:** the question text as the set gives it, lightly trimmed (no "for credit" asides), with any code exactly as given except the silent fixes in Appendix A.2.
- **Working:** one step per line, its reason in small grey text to the right. Never more than ~6 lines of working, or ~12 lines of code, on screen at once.
- **Answers:** the final answer in a green answer box. A wrong-but-tempting answer, when shown, gets a red ✗ and a one-line reason.
- **Program runs:** an interaction pane in the style of each language: `- expr;` and `val it = … : …` for ML (SML/NJ style), `?- …` with `X = … ;` and `false.` for Prolog (SWI style), and `$ ./a.out` for C.
- **Store pictures:** cells as labelled boxes with their contents (`i`, `a[1]`, `a[2]`), frames as stacked cards with named slots, links as arrows labelled *control* and *access*.
- **Assertions:** `{ … }` in grey above or below the statement they belong to.
- **Search:** Prolog answers listed in the order they arrive; generate-and-test candidates listed with ✓ / ✗.

### 0.5 The frame template (every problem uses it)
1. **Question frame (Q).** The top-left tag reads *Problem k of N*. The card holds the question. The VO reads it in plain words, then a short cue: "Pause the video and try it." the first time in each part, then "Your turn." or "Try it." Then `<gap 4>`: 4 s of silence with the countdown ring.
2. **Work frame(s) (W).** The question shrinks to a strip along the top and the working builds below it. The answer lands in the green box.
3. **Takeaway (T).** The last work frame ends with one sentence in a banner, read by the VO.

A multi-card problem repeats Q and W for each card: *Problem 2 of 5 · part 3 of 4*.

---

# PART 1: Names, Cells and Frames

## 1.S0. Intro (~20 s)
- Title card *Pause and Trace: Names, Cells and Frames*; the four-step strip.
  - VO: "Five problems about where a program's values live: in cells, in frames, behind pointers, and under more than one name. For each question, I'll give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll trace it together."

*Animation, slide 1·S0 · Names, Cells and Frames*
- The title types in. Under it, the four-step strip (R7) is laid out as **four empty memory cells** in a row, each with a small address above it (`100`, `104`, `108`, `112`, *illustration*): on "cells," the cells appear empty.
- On "four seconds of quiet" the second cell fills with *4 s* and a small, already-complete ring (static); on "pause the video" the first fills with *Question*; on "trace it together" the last two fill with *Answer* and *In plain words*, the contents dropping into each cell like values being stored.
- End state: title above, four filled cells below; nothing moves after "together".

## 1.A. Toolkit: passing a parameter (~30 s)
- Card rows:
  1. **Formal and actual:** in `procedure p(x)`, `x` is the formal; in the call `p(a[i])`, `a[i]` is the actual.
  2. **By value:** the actual's value is copied into a fresh cell for `x`. Changing `x` changes only the copy.
  3. **By reference:** `x` names the actual's own cell, the one it denotes *at the call*. Changing `x` changes that cell.
  4. **By name:** `x` stands for the actual's *text*, re-evaluated in the caller's environment every time `x` is used.
  - VO: "The first toolkit. In a call, the actual parameter is handed to the formal. By value, its value is copied into a fresh cell. By reference, the formal names the actual's own cell, the one it denotes at the moment of the call. By name, the formal stands for the actual's text, and that text is evaluated again, in the caller's environment, every time the formal is used."

*Animation, slide 1·A · Toolkit: passing a parameter*
- The Toolkit card (R6) prints its rows on their phrases. To its right, a tiny store: a cell `a[1]` holding `10`, and the formal `x` waiting beside it, unbound.
- On "copied into a fresh cell": a translucent duplicate of the `10` lifts off `a[1]` and settles into a new grey cell labelled `x`; `a[1]` keeps its own 10 underneath (two separate layers). The grey is the value ink (R8).
- On "the actual's own cell": the grey cell fades, and a blue rectangular **viewport** labelled `x` slides onto the `a[1]` cell itself and stays there: `x` is a window onto that cell (reference ink, blue).
- On "the actual's text": the viewport lifts away and a small violet **recipe card** reading `a[i]` is clipped to `x`; on "every time the formal is used," a violet arrow runs from the card to `i`, then on to whichever `a[…]` that names. End state: the three small pictures stay as a legend in the card's margin for Problem 1.

## Problem 1. One fragment, three answers (~85 s) *[I]*

**1.P1.Q**
- Card: *Write one short program fragment that gives a different result under each of call-by-value, call-by-reference and call-by-name. Explain how it shows the differences. Aim for the smallest fragment that does it.*
  - VO: "Problem one. Write a single, short program fragment that gives three different results: one under call-by-value, one under call-by-reference, and one under call-by-name. Then explain how it tells them apart. Think about what's essential before you write anything. Pause the video and try it." `<gap 4>`

*Animation, slide 1·P1-Q · Q: one fragment, three answers*
- R1: the question card deals in; on "call-by-value", "call-by-reference" and "call-by-name" each mechanism's name takes its ink (grey, blue, violet, R8), so the three runs can be told apart later. Nothing else.
- On "Pause the video" everything stops; R2 runs alone for 4 s.

**1.P1.W1: what is essential**
- Two ingredients, as two grey lines:
  1. an assignment to the formal, so value differs from the other two;
  2. an actual whose *location* depends on a variable the procedure changes first, so reference (location fixed at the call) differs from name (location found again at the use).
- The fragment:
```
var i : integer;  a : array [1..2] of integer;

procedure p(x : integer);
begin  i := 2;  x := 0  end;

begin  i := 1;  a[1] := 10;  a[2] := 20;  p(a[i])  end
```
  - VO: "What do we need? First, the procedure must assign to its formal; otherwise value and reference look the same. Second, the actual should be something like a of i, whose location depends on i, and the procedure should change i before it touches x. Then reference, which fixes the location at the call, and name, which finds it again at each use, come apart. Here's a fragment with exactly that."

*Animation, slide 1·P1-W1 · W: what is essential*
- R3: the card shrinks to the strip. The two ingredient lines print in grey on "First" and "Second", then the fragment types in.
- On "assign to its formal" a thin box draws round `x := 0`. On "whose location depends on i" a dotted arrow grows from the `i` inside `a[i]` back up to `i := 2` in p's body: the location depends on what p does first.
- Under the code, a short **time ruler** draws with one marker, the call `p(a[i])`; on "fixes the location at the call" a blue tick lands on the marker, labelled *at the call*; on "finds it again at each use" a violet tick lands later on the ruler, at `x := 0`, labelled *at the use*. The two ticks stay apart: that gap is what the fragment exploits.

**1.P1.W2: the three runs**
- A three-row table, the cells `i`, `a[1]`, `a[2]` after the call:

| Mechanism | What `x := 0` does | `a[1]` | `a[2]` |
|---|---|---|---|
| value | sets p's own copy of 10 | **10** | **20** |
| reference | sets the cell `a[i]` named at the call, `a[1]` | **0** | **20** |
| name | re-evaluates `a[i]` now, with `i = 2`: sets `a[2]` | **10** | **0** |

- Green box: **value leaves `a` alone; reference zeroes `a[1]`; name zeroes `a[2]`.**
  - VO: "By value, x is a fresh cell holding ten; setting it to zero changes nothing outside, and a stays ten, twenty. By reference, x was bound to a of one when the call was made, since i was one then; so a of one becomes zero. By name, x means the text a of i, evaluated when x is used. By then i is two, so it's a of two that becomes zero. Three mechanisms, three different arrays."
- **T:** *Value copies a value, reference fixes a location at the call, name finds the location again at every use.*

*Animation, slide 1·P1-W2 · W: the three runs*
- One store, `i`, `a[1]`, `a[2]`, and the call replayed on it **three times**, as three takes labelled *value* (grey), *reference* (blue), *name* (violet). Between takes the store **rewinds**: values run backwards to `1, 10, 20`, and the take's result is left as a small snapshot in a row beneath.
- Take 1, on "By value": a private grey cell `x = 10` appears beside the store; on "setting it to zero" only that cell becomes `0`; snapshot `10, 20`.
- Take 2, on "By reference": the blue viewport (callback to the Toolkit card, named) sits on `a[1]`; on "becomes zero" `a[1]` turns `0`; snapshot `0, 20`.
- Take 3, on "By name": `i` turns `2` first, then the violet recipe card is read: its arrow passes through `i` and lands on `a[2]`, which turns `0`; snapshot `10, 0`.
- On "three different arrays" the three snapshots set bold side by side, the table rows fill in, and the R4 box lands; R5 banner on the takeaway.

## 1.B. Toolkit: scope and frames (~35 s)
- Card rows:
  1. **Static (lexical) scope:** a free name means the declaration that encloses it in the program text.
  2. **Dynamic scope:** a free name means the most recent binding still active when the code runs.
  3. **Activation record (frame):** storage for one call: parameters, locals, saved state. Frames come and go in last-in, first-out order, on a stack.
  4. **Control link:** to the caller's frame. **Access link:** to the frame of the procedure that encloses this one in the text.
  - VO: "The second toolkit. Under static scope, a free name refers to the declaration that surrounds it in the text. Under dynamic scope, it refers to the most recent binding that's still active. Each call gets an activation record, or frame, for its parameters and locals, and frames come and go last-in, first-out, on a stack. A frame holds two links: a control link back to its caller, and an access link to the frame of the procedure that encloses it in the text."

*Animation, slide 1·B · Toolkit: scope and frames*
- R6 rows print. Beside them, a four-line program in miniature (`x := 1`, `show`, `p`, `p` called), with the `x` inside `show` underlined.
- On "surrounds it in the text" a thin gold **sightline** climbs from that `x` up the text to `x := 1`. On "most recent binding that's still active" the gold line fades and a teal sightline runs instead along a little run strip of bindings, newest at the left, stopping at the first `x` it meets.
- On "activation record, or frame" three small frame cards stack; on "control link" a solid arrow from the top card to the one below, on "access link" a dashed arrow from the top card to the frame of its enclosing procedure. Solid = control, dashed = access, for the rest of the part (R8).

## Problem 2. Static or dynamic scope (~2.5 min) *[IV]*

**1.P2.Q1**
- Card: *Explain, with an example, the difference between static and dynamic scoping.*
  - VO: "Problem two has four parts. First: explain the difference between static and dynamic scoping, with an example. Your turn." `<gap 4>`

*Animation, slide 1·P2-Q1 · Q: static versus dynamic*
- R1. On "static and dynamic scoping" the two words underline in the sightline colours of the Toolkit card, gold and teal (callback, named). R2 for 4 s; nothing else moves.

**1.P2.W1**
```
x := 1;
procedure show;  begin  print(x)  end;
procedure p;     var x;  begin  x := 2;  show  end;
p
```
- Static: `show`'s `x` is the declaration around `show` in the text, the outer `x`: prints **1**.
- Dynamic: when `show` runs, the most recent active `x` is `p`'s local: prints **2**.
  - VO: "Here, show prints x, and show has no x of its own. P declares a local x, sets it to two, and calls show. Under static scope, show's x is the one around show in the text, the outer x, so it prints one. Under dynamic scope, we look for the most recent x still alive when show runs: that's p's local, so it prints two."
- **T:** *Static scope looks at where the code is written; dynamic scope looks at who called it.*

*Animation, slide 1·P2-W1 · W: one name, two answers*
- The four-line program sits left. On "Under static scope" its nesting appears as **gutter brackets** in the left margin (one for the whole program, one round `show`); the `x` in show's body steps outward through the brackets until it reaches `x := 1`; a gold chip `1` lands beside `print(x)`.
- On "Under dynamic scope" a stack column builds on the right as the run is replayed: `main`, `p` with `x = 2`, `show`; a teal pointer descends from `show`'s frame and stops at the first frame with an `x`, p's: a teal chip `2` lands under the gold one.
- R5 banner on the takeaway, its two halves underlined gold (*where the code is written*) and teal (*who called it*).

**1.P2.Q2**
- Card: *Static scoping is generally considered the better design. Explain why.*
  - VO: "Part two. Static scoping is usually considered the better design. Why? Try it." `<gap 4>`

*Animation, slide 1·P2-Q2 · Q: why static is better*
- R1 only. R2 for 4 s; nothing else moves.

**1.P2.W2**
- Three short rows:
  1. **Readable:** a procedure's names can be understood from its text alone, not from every possible caller.
  2. **Renaming is safe:** in the example above, renaming `p`'s local `x` to `y` doesn't change a static program; under dynamic scope it changes what `show` prints (2 becomes 1).
  3. **Checkable and fast:** the compiler resolves every name before the run, so it can type-check it and reach it at a fixed offset; dynamic scope needs a search at run time.
  - VO: "Three reasons. You can read a procedure on its own: its names mean what the surrounding text says, whoever calls it. Renaming a local variable is always safe; under dynamic scope, renaming p's x to y would change what show prints. And the compiler can settle every name before the program runs, so it can type-check each use and reach it directly, without searching at run time."
- **T:** *With static scope, the text alone tells you what a name means.*

*Animation, slide 1·P2-W2 · W: three reasons*
- The three rows print on "Three reasons", one per reason.
- Row 2 is the moving one: the program from W1 returns small, with two **output chips** under it, *static: 1* and *dynamic: 2*. On "renaming p's x to y" both of p's `x`s change to `y` in one cut. The static chip does not move; on "would change what show prints" the dynamic chip cross-fades from `2` to `1`.
- Row 3: on "settle every name before the program runs" each name in the small program gets a fixed coordinate tag in grey, `(1, 0)`, `(2, 0)` (*illustration*: depth and offset), and stays.

**1.P2.Q3**
- Card: *Does ML use static or dynamic scoping? Give a program that tells the two apart, and use it to back up your answer.*
  - VO: "Part three. Does ML use static or dynamic scope? Give a program that would answer differently under the two, and use it. Your turn." `<gap 4>`

*Animation, slide 1·P2-Q3 · Q: what does ML do?*
- R1; on "Does ML" a prompt `-` with a cursor appears at the card's foot, blinks twice and then stays solid, so it is still before the countdown. R2 for 4 s.

**1.P2.W3**
```
- val x = 1;
- fun f y = x + y;
- fun g x = f 0;
- g 2;
val it = 1 : int
```
- Under dynamic scope, `f`'s `x` would be `g`'s parameter, the most recent `x`: the answer would be **2**. ML answers **1**, so ML is statically scoped.
  - VO: "Here's the same idea in ML. x is one. f adds x to its argument. g has a parameter called x, and calls f of zero. Under dynamic scope, f's x would be g's x, two, so g of two would be two. ML says one: f's x is the one that surrounds f in the text. ML is statically scoped."
- **T:** *ML answers 1, the static answer.*

*Animation, slide 1·P2-W3 · W: ML answers one*
- The ML pane types the four lines on their phrases. On "Under dynamic scope … so g of two would be two" a ghost reply `val it = 2 : int` appears under **`invert`** (its only use in this part: the answer that would be, but isn't), a negative image of a reply.
- On "ML says one" the negative fades out and the real reply `val it = 1 : int` types in normally; a gold sightline (callback to the Toolkit card, named) climbs from `f`'s `x` to `val x = 1`.
- R5 banner.

**1.P2.Q4**
- Card: *A frame for a language with nested procedures and lexical scope holds two links: the static (access) link and the dynamic (control) link. Explain what each is and why both are needed.*
  - VO: "Last part. With nested procedures and static scope, each frame stores two links, an access link and a control link. What is each one, and why do we need both? Try it." `<gap 4>`

*Animation, slide 1·P2-Q4 · Q: two links*
- R1. On "an access link and a control link" a tiny legend sits beside each term: a dashed arrow beside *access*, a solid one beside *control* (R8). Static from then on; R2 for 4 s.

**1.P2.W4**
```
procedure main;
  var x : integer;
  procedure p;  begin  … x …  end;
  procedure q;  begin  p  end;
begin  q  end
```
- Stack after `main` calls `q` and `q` calls `p`: frames `main`, `q`, `p`.
  - `p`'s **control link** → `q`: where to return, and which frame to restore. Its job: undo the call.
  - `p`'s **access link** → `main`: where `p`'s non-local `x` lives. Its job: reach names from enclosing procedures.
- The links point to different frames, so one can't do the other's job. Recursion makes it sharper: if `p` calls itself, every `p` frame's control link points to the previous `p`, but every access link points to `main`.
  - VO: "Take main, with a variable x and two nested procedures, p and q. Main calls q, and q calls p. P's control link points to q's frame: that's where to go back to when p returns. P's access link points to main's frame, because main is where p is written, and that's where p's x lives. The two links point at different frames, so neither can stand in for the other. If p called itself, every p frame would link back to the previous p for control, and straight to main for access."
- **T:** *The control link follows the calls; the access link follows the text.*

*Animation, slide 1·P2-W4 · W: the control link follows calls, the access link follows text*
- Code left. On "Main calls q, and q calls p" three frame cards stack on the right, `main`, `q`, `p`.
- On "P's control link points to q's frame" a solid arrow runs down the right-hand edge from `p` to `q`. On "P's access link points to main's frame" a dashed arrow runs down the left-hand edge from `p` to `main`, hopping over `q`'s card in a small arc.
- On "If p called itself" three more `p` frames stack on top. Each solid arrow steps to the frame directly below it; the dashed arrows all leave from the left and land on `main`, a **sheaf of long arcs** gathered at one card. The contrast between the short solid steps and the sheaf is the answer; R5 banner.

## Problem 3. When a frame must outlive its call (~80 s) *[V]*

**1.P3.Q1**
- Card: *Activation records are usually allocated on a stack. What assumptions about procedure calls make that work?*
  - VO: "Problem three. Frames usually live on a stack. What has to be true of procedure calls for that to work? Your turn." `<gap 4>`

*Animation, slide 1·P3-Q1 · Q: why a stack works*
- R1 only. R2 for 4 s.

**1.P3.W1**
- Two rows:
  1. **Lifetimes nest.** A call ends before its caller does: if P calls Q, Q's activation is over before P's. That's last-in, first-out.
  2. **Nothing outlives the call.** After a call returns, nothing still needs its locals: no pointer to them, and no procedure value that carries them along (procedures are not returned as results or stored to be called later).
  - VO: "Two things. Lifetimes must nest: when P calls Q, Q finishes before P does, so the last frame pushed is the first one popped. And when a call returns, nothing may still need its frame: no pointer into it, and no procedure value that will use its locals later. Then popping the frame is safe."
- **T:** *A stack works when calls end in reverse order and leave nothing behind.*

*Animation, slide 1·P3-W1 · W: two assumptions*
- Row 1: a horizontal **time axis** draws, and each call is an arc above it from its start to its end: on "when P calls Q, Q finishes before P does" Q's arc grows inside P's, nested like parentheses. On "the last frame pushed is the first one popped" a third pair of arcs (*illustration*) is drawn crossing, one starting inside the other and ending outside it; a red ✗ marks it as impossible for calls.
- Row 2: on "nothing may still need its frame" a frame card pops off a little stack, and a stray arrow that was aiming at it is shown snipped short (*no pointer into it*); a small function icon beside it is crossed out (*no procedure value that uses its locals*).
- R5 banner.

**1.P3.Q2**
- Card: *These assumptions don't hold for ML. Give an ML fragment that shows it, and explain exactly how it violates them.*
  - VO: "Part two. In ML those assumptions fail. Show it with a fragment of ML, and explain exactly which assumption breaks. Try it." `<gap 4>`

*Animation, slide 1·P3-Q2 · Q: where ML breaks the stack*
- R1 only. R2 for 4 s.

**1.P3.W2**
```
- fun adder n = fn x => x + n;
- val add5 = adder 5;
- add5 3;
val it = 8 : int
```
- The call `adder 5` returns a function. Its frame, which holds `n = 5`, would be popped as it returns.
- But `add5 3` runs *later*, and needs that `n`. So the frame (at least `n`) must outlive the call: assumption 2 fails, and with it the last-in, first-out order.
- ML keeps such bindings in a **closure** on the heap: the code `fn x => x + n` paired with its environment, reclaimed by the garbage collector when nothing refers to it.
  - VO: "Adder takes n and returns a function that adds n. Calling adder of five returns, so on a stack its frame, with n equal to five, would be popped. But add five is called afterwards, and it still needs n. The frame has to outlive the call. That's the second assumption broken, and the last-in, first-out order goes with it. So ML keeps n in a closure on the heap: the function's code together with the bindings it uses."
- **T:** *A function returned as a value carries its frame out with it.*

*Animation, slide 1·P3-W2 · W: a frame that outlives its call*
- The ML pane types `adder`; a stack on the right holds adder's frame with a slot `n = 5` once `adder 5` is called.
- On "its frame … would be popped" **`shadowsHighlights`** (its only use: what survives the call) deepens the shadows over the whole frame except the `n = 5` slot, which stays lit.
- On "it still needs n" the lit slot lifts out of the darkening frame and drops to a heap area below, where it clasps onto a code card `fn x => x + n`: the pair is labelled *closure*. The rest of the frame pops and disappears.
- On "add five" the pane types `add5 3;` and `val it = 8 : int`; a thin line runs from the reply to the clasped `n = 5`. R5 banner.

## 1.C. Toolkit: pointers and aliases (~20 s)
- Card rows:
  1. **Pointer:** a value that holds the location of a cell. `new` / `malloc` makes a cell; `dispose` / `free` releases it.
  2. **Dangling pointer:** one that points to a cell that has been released.
  3. **Garbage:** a cell nothing points to any more.
  4. **Alias:** a second name for the same cell.
  - VO: "The last toolkit. A pointer holds the location of a cell. New or malloc makes a cell, dispose or free gives it back. A dangling pointer points to a cell that's been given back. Garbage is a cell that nothing points to any more. And an alias is a second name for the same cell."

*Animation, slide 1·C · Toolkit: pointers and aliases*
- R6 rows print. One cell sits centre right; each row acts on it as it is read:
  - "holds the location": an arrow docks into the cell;
  - "given back": the cell empties to a dotted outline, but the arrow still points at it (dangling);
  - "nothing points to any more": a second cell appears with no arrows and slowly drifts to the corner (garbage);
  - "a second name": a second arrow docks into the first cell beside the first one (alias).
- End state: the four small situations remain as icons in the card's margin.

## Problem 4. What pointers break (~2.5 min) *[VI]*

**1.P4.Q1**
- Card: *What problems commonly arise from the pointer type in Pascal and C?*
  - VO: "Problem four. What problems usually come with pointers in Pascal and C? Your turn." `<gap 4>`

*Animation, slide 1·P4-Q1 · Q: what pointers break*
- R1 only. R2 for 4 s.

**1.P4.W1**
- Rows, each with a one-line example:
  1. **Dangling pointers:** `p := q; dispose(q)`, then `p↑` reads freed storage.
  2. **Garbage and leaks:** `new(p); new(p)`: the first cell can never be reached or freed.
  3. **Uninitialised or nil pointers:** following `p` before it is set.
  4. **Aliasing:** `p` and `q` point to one cell, so a change through `p` silently changes `q↑`.
  5. **C only:** pointer arithmetic and casts: `*(p + 10)` past an array's end, `(int *) &d`: memory read as the wrong type.
  - VO: "Five. Dangling pointers, when a cell is freed while something still points to it. Garbage, cells no one can reach any more, and so can never be freed. Pointers followed before they're set. Aliasing: two pointers to one cell, so a change through one shows up through the other. And in C, pointer arithmetic and casts, which let a pointer wander off the end of an array or read memory as the wrong type."
- **T:** *Pointers let a program reach storage that's gone, lose storage that isn't, and read storage the wrong way.*

*Animation, slide 1·P4-W1 · W: five problems*
- Five rows print, each with a small glyph at its left that acts once on its key word:
  1. "freed": an arrow whose cell dissolves to a dotted outline;
  2. "no one can reach": a cell sliding off the edge of the panel;
  3. "before they're set": an arrow drawn with no tip at all, a stub;
  4. "two pointers to one cell": two arrows into one cell;
  5. "wander off the end": an arrow stepping cell by cell along a four-cell array and on past its end into grey.
- R5 banner.

**1.P4.Q2**
- Card: *In C, a careless program can produce a pointer into an activation record that has already been released. Give a simple example.*
  - VO: "Part two. In C you can end up with a pointer into a frame that's already been popped. Show a simple example. Try it." `<gap 4>`

*Animation, slide 1·P4-Q2 · Q: a pointer into a popped frame*
- R1 only. R2 for 4 s.

**1.P4.W2**
```
int *f(void) { int x = 42; return &x; }
int g(void)  { int y = 7;  return y; }

int main(void) {
    int *p = f();
    g();
    printf("%d\n", *p);
}
```
- `f` returns the address of its local `x`; `f`'s frame is popped. `g`'s frame reuses the same spot. `*p` is undefined; on one machine it printed **7**, `g`'s `y`. The compiler only warns: *address of stack memory associated with local variable 'x' returned*.
  - VO: "f returns the address of its own local x. When f returns, its frame is popped, but p still points into it. Then g is called, and its frame lands in the same place. Reading star p is undefined behaviour; when we ran it, it printed seven, g's y, not forty-two. The compiler warned, but compiled it anyway."
- **T:** *Returning `&x` hands out the address of a frame that's about to disappear.*

*Animation, slide 1·P4-W2 · W: f returns &x*
- C code left, a stack column right. On "address of its own local x" f's frame stands on the stack with `x = 42`, and an arrow `p` runs from main's frame into its `x` slot.
- On "its frame is popped" f's frame turns grey with a dashed border (released), but the arrow stays where it was. On "its frame lands in the same place" g's frame is **stamped into the released slot**, `y = 7`, and the arrow now ends on the 7.
- On "when we ran it" a terminal pane under **`scanlines`** (its only use in this part: a real machine run) prints `$ ./a.out` and then `7`. On "The compiler warned" the warning slides in above the code as a thin yellow strip.
- R5 banner.

**1.P4.Q3**
- Card: *Some of these problems don't occur in Java, ML or Prolog. Which ones, and why not? (Not one-word answers.)*
  - VO: "Part three. Some of these problems don't happen in Java, ML or Prolog. Which ones, and why? Give the reason, not just a word. Your turn." `<gap 4>`

*Animation, slide 1·P4-Q3 · Q: what Java, ML and Prolog avoid*
- R1 only. R2 for 4 s.

**1.P4.W3**
- **Dangling pointers and lost garbage don't occur.** There is no `dispose` or `free`. Storage is reclaimed by a **garbage collector**, and only when nothing can reach it, so a reference can never outlive its cell, and an unreachable cell is never lost for good.
- **No pointers into frames, no arithmetic.** There's no `&x` and no pointer arithmetic or unchecked cast. A reference can only be obtained from an allocation (`new` in Java, `ref` in ML), and it points to a whole object. Locals that must outlive a call are moved to the heap (problem 3).
- **Typed and initialised.** An ML `ref` is created with its first value and has no null; a Java reference starts as `null`, and every use is checked, so a bad one stops with an exception instead of reading garbage. Casts in Java are checked when they run.
- **Prolog has no pointer type at all.** Data are terms; sharing is the implementation's business; a variable is bound by unification and unbound again on backtracking.
- What remains: aliasing (two Java references to one object, two names for one ML `ref`), and leaks of storage that is still reachable.
  - VO: "Dangling pointers and lost garbage go away, because no program can free storage itself: a garbage collector reclaims a cell only when nothing can reach it. There's no way to take the address of a local, and no pointer arithmetic: a reference comes only from allocating an object, and it points to the whole object. References are typed and always initialised: an ML ref starts with a value and can't be null, and a null Java reference is caught when it's used, with an exception rather than garbage. Prolog doesn't have pointers at all: data are terms, and variables are bound by unification. What's left is aliasing, and leaks of storage that is still reachable."
- **T:** *Take away `free` and `&`, and a reference can't outlive what it points to.*

*Animation, slide 1·P4-W3 · W: no free, no &*
- A small heap of five cells with arrows from a root sits right. On "a garbage collector reclaims a cell only when nothing can reach it" a pale wash flows out from the root along the arrows and lights the four cells it reaches; the fifth, unreached, dissolves under **`fractalNoise`** (its only use: storage handed back).
- On "no way to take the address of a local" two keycaps `free` and `&` appear and are struck through. On "Prolog doesn't have pointers" a term tree `f(a, g(b))` draws in the corner with no arrows into it.
- On "What's left is aliasing" two arrows into one of the surviving cells turn amber and stay. R5 banner.

## Problem 5. Two names for one cell (~2.5 min) *[VII]*

**1.P5.Q1**
- Card: *Aliasing means one storage cell can be reached in more than one way. How can this happen in Pascal or C?*
  - VO: "Problem five. Aliasing: one cell, more than one name. How does it happen in Pascal or C? Your turn." `<gap 4>`

*Animation, slide 1·P5-Q1 · Q: how aliases arise*
- R1 only. R2 for 4 s.

**1.P5.W1**
- Rows:
  1. **Reference parameters:** `swap(a, a)`; or a global passed by reference into a procedure that also uses the global.
  2. **Pointers:** `p := q` (Pascal), `p = &x` (C): `p↑` and `q↑`, or `*p` and `x`, name one cell.
  3. **Array elements:** `a[i]` and `a[j]` when `i = j`.
  4. **C unions:** `u.i` and `u.f` share storage.
  - VO: "Through reference parameters, when the same variable is passed twice, or a global is passed in and also used directly. Through pointers: after p gets q, or p gets the address of x, two names reach one cell. Through array elements, a of i and a of j, when i equals j. And in C, through the members of a union."
- **T:** *Anything that hands out a location can hand it out twice.*

*Animation, slide 1·P5-W1 · W: one cell, many labels*
- A single cell sits in the centre. For each of the four ways, as its row prints, a pair of small labels slides in from the row and clips onto the cell: `x` and `y` on "reference parameters", `*p` and `x` on "pointers", `a[i]` and `a[j]` on "array elements", `u.i` and `u.f` on "a union".
- By the end the one cell carries eight labels in four pairs. R5 banner.

**1.P5.Q2**
- Card: *Why does aliasing make it hard to reason about imperative programs? Be explicit, with an example.*
  - VO: "Part two. Why does aliasing make imperative programs hard to reason about? Use an example. Try it." `<gap 4>`

*Animation, slide 1·P5-Q2 · Q: why aliasing hurts reasoning*
- R1 only. R2 for 4 s.

**1.P5.W2**
```
procedure swap(var x, y : integer);
begin  x := x + y;  y := x - y;  x := x - y  end
```
- The usual argument: after line 1, `x = x₀ + y₀`; after line 2, `y = x₀`; after line 3, `x = y₀`. Each step assumes **an assignment to `x` changes `x` and nothing else**.
- `swap(a, b)` with 3 and 5 gives 5 and 3 ✓. `swap(a, a)` with `a = 3`: line 1 sets `a` to 6, line 2 to 0, line 3 to 0. Red ✗: **`a` becomes 0**.
  - VO: "Here's a swap with no temporary. The proof that it works goes line by line: after the first line x holds the sum, after the second y holds the old x, after the third x holds the old y. Every step assumes that assigning to x changes x and nothing else. Call swap of a and b, three and five, and you get five and three. Call swap of a and a, with a equal to three: x and y are the same cell, so the first line makes it six, the second makes it zero, and it stays zero. The reasoning was right for every call without aliases, and wrong for this one."
- **T:** *Reasoning about `x := e` assumes that nothing else has changed; an alias breaks that assumption.*

*Animation, slide 1·P5-W2 · W: swap(a, a)*
- `swap` prints; to its right, the three proof annotations print on "after the first line", "after the second", "after the third", and a grey note under them on "changes x and nothing else".
- Two cells `a = 3`, `b = 5`: on "five and three" the values trade places ✓.
- On "swap of a and a" the `b` cell slides into `a`'s place and merges with it: one cell carrying both labels `x` and `y`. On "six", "zero" and "stays zero" the cell shows `6`, `0`, `0`. On the last "zero" **`turbulentDisplace`** (its only use: the reasoning buckles) briefly warps the annotation column, which settles with a red ✗ beside it (R4).
- R5 banner.

**1.P5.Q3**
- Card: *Name one useful capability you would lose if aliasing were made impossible in Pascal or C. Say how the feature creates aliases, and what would be lost without it.*
  - VO: "Last part. Features that create aliases are too useful to give up. Pick one: say how it creates aliases, and what you'd lose without it. Your turn." `<gap 4>`

*Animation, slide 1·P5-Q3 · Q: what you would give up*
- R1 only. R2 for 4 s.

**1.P5.W3**
- **Feature: pointers.** Aliases arise because two pointers can hold one location (`p := q`).
- **What's lost: linked structures with sharing.** In a doubly linked list, every inner node is reached twice: as `p↑.next` from the node before it and as `q↑.prev` from the node after it. Graphs, shared subtrees and circular buffers all depend on it. Without pointers, these must be simulated with arrays and indices, which bring the same aliasing back (`a[i]`, `a[j]`).
- *(Grey alternative: reference parameters. Without them, a procedure can't update its caller's variables, `swap` included, or receive a large array without copying it.)*
  - VO: "Take pointers. They create aliases because two of them can hold one location. Without them, you lose linked structures with sharing. In a doubly linked list, every inner node is reached twice: forward from the node before it, and backward from the node after it. Graphs and shared subtrees need the same thing. You could simulate them with arrays and indices, but then a of i and a of j alias each other instead. Reference parameters are another answer: without them, swap can't be written at all."
- **T:** *Sharing is what makes linked structures useful, and sharing is aliasing.*

*Animation, slide 1·P5-W3 · W: sharing is aliasing*
- A doubly linked list of four nodes draws. On "every inner node is reached twice" the two inner nodes pulse once each as both of their incoming arrows, *next* from the left and *prev* from the right, light together.
- On "simulate them with arrays and indices" the arrows lift away and the nodes drop into an array row with indices 0–3; on "a of i and a of j alias each other" the labels `a[i]` and `a[j]` clip onto one slot (callback to W1's clipped labels, named).
- The grey alternative row prints on "Reference parameters". R5 banner.

## 1.S1. Outro (~20 s)
- The five problems in one line each: *three mechanisms, one fragment · text or caller · frames that outlive calls · pointers without free · one cell, two names.*
  - VO: "That's five. One fragment told three parameter mechanisms apart. Static scope reads the text, dynamic scope the call chain. A function value can need its frame after the call. Garbage collection removes a whole class of pointer bugs. And aliasing is the price of sharing."

*Animation, slide 1·S1 · Outro*
- The five one-liners appear as a five-line **listing** with line numbers in the gutter. As the VO says each lesson, a small execution arrow in the gutter steps down to that line and the line brightens; after "the price of sharing" the arrow steps off the bottom and the listing stays.

---

# PART 2: What Types Promise

## 2.S0. Intro (~20 s)
- Title card *Pause and Trace: What Types Promise*; the four-step strip.
  - VO: "Five problems about types: what a type checker guarantees, when two types count as the same, and how ML works out types nobody wrote down. Each question gets four seconds of quiet. That's your cue to pause the video and try it. Then we'll work through it."

*Animation, slide 2·S0 · What Types Promise*
- The title types in. The four-step strip (R7) is written as a **function type**: on "Five problems about types" the words appear one by one, and on "four seconds of quiet" the arrows draw between them, giving `Question -> 4 s -> Answer -> In plain words` in code font, with a blue type chip at its end, *strip*.
- Nothing moves after "work through it".

## 2.D. Toolkit: types and checking (~30 s)
- Card rows:
  1. **Type error:** an operation applied to a value of the wrong type, like adding a string to a number.
  2. **Type safe:** no run of the program has a type error.
  3. **Static checking:** before the run, from the text. **Dynamic checking:** during the run, on the values.
  4. **Strongly typed:** no type error goes undetected. Strong is not the same as static.
  5. **Equivalence:** *structural*, the same if built the same way; *by name*, the same only if the same name.
  - VO: "The first toolkit. A type error applies an operation to the wrong kind of value. A program is type safe if no run ever has one. Checking can happen before the run, statically, or during it, dynamically. A language is strongly typed if no type error ever goes undetected; that's not the same thing as static. And two types can count as equal because they're built the same way, structurally, or only if they have the same name."

*Animation, slide 2·D · Toolkit: types and checking*
- R6 rows print on their phrases. Beside row 1, `+` sits with its signature `int * int -> int` above it and two argument slots below. On "the wrong kind of value" `3` slides into the first slot, which shows `int` in blue, and `"a"` into the second, which shows `int` against `string` in red.
- The other rows print without extra motion; on "that's not the same thing as static" the words *strong* and *static* in row 4 are set apart by a thin vertical rule.

## Problem 1. Type safety (~3.5 min) *[II]*

**2.P1.Q1**
- Card: *What is type safety? What process do languages use to guarantee it, and how does that process work?*
  - VO: "Problem one has four parts. First: what does type safety mean, what process guarantees it, and how does that process work? Not just its name. Pause the video and try it." `<gap 4>`

*Animation, slide 2·P1-Q1 · Q: what type safety is*
- R1 only. R2 for 4 s.

**2.P1.W1**
- **Type safety:** no operation is ever applied to operands of the wrong type during a run: nothing adds a string to an integer, calls a number as a function, or reads a float's bits as a pointer.
- **The process: type checking.** Every operation has a rule: `+ : int * int -> int`; a function of type `A -> B` applied to an `A` gives a `B`; both branches of an `if` have one type.
- **How it works (statically):** give the leaves their types (constants, declared variables), then work up the syntax tree, applying each node's rule to its children's types. A node whose rule doesn't fit is a type error, and the program is rejected before it runs.
```
if x > 0 then 1 else "no"
   x : int,  0 : int  ⇒  x > 0 : bool  ✓
   1 : int,  "no" : string  ⇒  branches differ  ✗
```
- **Dynamically:** each value carries a tag; each operation checks its operands' tags first and stops with an error instead of computing nonsense.
  - VO: "Type safety means that, in any run, no operation gets operands of the wrong type. It's guaranteed by type checking. Each operation has a typing rule: plus takes two ints and gives an int; a function from A to B, applied to an A, gives a B; the two branches of an if must agree. The checker types the leaves, the constants and declared variables, then works up the syntax tree, applying each rule to the types below it. Here, x greater than zero is a bool, fine, but the branches are an int and a string, so the program is rejected before it runs. A dynamic checker does the same work at run time, on tags carried by the values."
- **T:** *Type checking applies one rule per node, bottom up, and rejects the first node that doesn't fit.*

*Animation, slide 2·P1-W1 · W: one rule per node*
- Three bullets print. The syntax tree of `if x > 0 then 1 else "no"` draws below them.
- On "types the leaves" each leaf gets a blue type label (`int`, `int`, `int`, `string`). On "works up the syntax tree" a thin horizontal **checking line rises** through the tree from the bottom; at each node it crosses, that node's rule appears beside it for a moment and the node's type prints: `>` gets `bool` ✓. At the `if` node the line stops: its branches are `int` and `string`, and both turn red; R4 ✗ *rejected before it runs*.
- On "tags carried by the values" each leaf value grows a small gold tab: the dynamic checker's tags. R5 banner.

**2.P1.Q2**
- Card: *Is C a type-safe language? Why or why not?*
  - VO: "Part two. Is C type safe? Why, or why not? Your turn." `<gap 4>`

*Animation, slide 2·P1-Q2 · Q: is C type safe?*
- R1 only. R2 for 4 s.

**2.P1.W2**
- Green box: **No.** C's checker accepts programs that misinterpret memory:
```
union num { int i; float f; };
union num u;
u.f = 1.0f;
printf("%d\n", u.i);       /* prints 1065353216 */
```
- Also: casts (`*(int *) &d`), pointer arithmetic, unchecked array indices, dangling pointers after `free`. None of these is caught, statically or at run time.
  - VO: "No. C accepts programs that read memory as the wrong type. Store the float one point oh into a union, read it back as an int, and you get one billion, sixty-five million and change: the float's bits, read as an integer. Casts, pointer arithmetic, unchecked array indices and dangling pointers do the same. Nothing catches them, before the run or during it."
- **T:** *C trusts the programmer, so a type error can pass unnoticed.*

*Animation, slide 2·P1-W2 · W: a float read as an int*
- R4 box *No.* lands; the code types in. Beside it, the union `u` is one cell drawn as a strip.
- On "Store the float one point oh" the glyph `1.0f` sits in the cell. On "read it back as an int" **`pixelate`** (its only use: a value reduced to its raw bits) breaks the glyph into 32 squares, then the squares settle as bits `0 01111111 00000000000000000000000`; on "one billion, sixty-five million" they regroup and count up to `1065353216`.
- On "Casts, pointer arithmetic, unchecked array indices and dangling pointers" the four items print in a row beneath. R5 banner.

**2.P1.Q3**
- Card: *Distinguish dynamic from static type checking. Can a language check types dynamically and still be strongly typed? Explain.*
  - VO: "Part three. What's the difference between dynamic and static checking? And can a language check types only dynamically and still be strongly typed? Try it." `<gap 4>`

*Animation, slide 2·P1-Q3 · Q: static, dynamic, strong*
- R1 only. R2 for 4 s.

**2.P1.W3**
- **Static:** checked once, from the text, before the run. Errors show up before the program is used; no cost at run time; some safe programs are rejected.
- **Dynamic:** checked during the run, on tagged values. Nothing is rejected in advance, but each operation pays for a check, and an error in rarely run code can wait a long time to appear.
- Green box: **Yes.** Strong typing is about whether a type error can go *undetected*, not about *when* it is detected. Scheme checks every operation's operands at run time:
```
> (+ 1 "a")
;; stops with an error: + was given a string
```
  *(the exact message varies by system)*. It never adds the bits of a string; it stops. So Scheme is dynamically checked and strongly typed; C is statically checked and weakly typed.
  - VO: "Static checking looks at the text once, before the run; dynamic checking tests the values during the run, at a cost on every operation, and an error in rarely used code can lie there for years. Can dynamic checking still be strong? Yes. Strong means no type error slips through undetected, not that it's caught early. Ask Scheme to add one and a string, and it stops with an error; it never adds the string's bits. Scheme is dynamically checked and strongly typed. C is statically checked, and weak."
- **T:** *Strong is about whether errors are caught; static or dynamic is about when.*

*Animation, slide 2·P1-W3 · W: strong is not static*
- A 2 × 2 board draws: columns *checked before the run* / *during the run*, rows *strong* / *weak*. On "Static checking" and "dynamic checking" the two column heads light in turn.
- On "Ask Scheme to add one and a string" a Scheme pane types `(+ 1 "a")` and stops on its error comment. On "dynamically checked and strongly typed" a *Scheme* label slides into the during/strong square; on "C is statically checked, and weak" a *C* label slides into the before/weak square.
- R5 banner.

**2.P1.Q4**
- Card: *Give an ML program that the type checker rejects, but that would run without any type error if it were accepted.*
  - VO: "Last part. Write an ML program the type checker rejects, even though it would run without a type error. Your turn." `<gap 4>`

*Animation, slide 2·P1-Q4 · Q: rejected but harmless*
- R1 only. R2 for 4 s.

**2.P1.W4**
```
- if true then 1 else "one";
(rejected: the two branches have different types)
```
- If accepted, it would always take the `then` branch and return `1`; the string is never used. The checker doesn't run the program: it requires both branches to have one type, whichever is taken.
- A deeper one, in grey:
```
- (fn f => (f 1, f true)) (fn x => x);
(rejected: f is applied to an int and to a bool)
```
  Run, it would give `(1, true)`. A function passed as a parameter gets one type inside the body; only a `let`-bound function is used at several types: `let val f = fn x => x in (f 1, f true) end` is accepted.
  - VO: "If true then one, else the string one. It's rejected, because the two branches have different types. But if it ran, it would always return one, and the string would never be touched. The checker doesn't run programs; it insists that both branches agree. Here's a subtler one: a function that applies its argument to one and to true, given the identity function. It would return one and true, but ML rejects it, because a parameter gets a single type inside the body. Bind the identity with let instead, and it's accepted."
- **T:** *A static checker is conservative: it rejects some programs that would have run fine.*

*Animation, slide 2·P1-W4 · W: the checker is conservative*
- The pane types `if true then 1 else "one";` and its rejection line in red. On "if it ran" a **ghost run** in dashed outline (*illustration*) plays beside it: an arrow takes the `then` branch, the `else` branch greys, and `1` comes out; the real pane keeps its red line.
- On "a function that applies its argument to one and to true" the second example types; `f` gets one type slot. On "a parameter gets a single type" `int -> ?` enters the slot, then `bool -> ?` arrives; the slot can hold only one, so they sit stacked and both turn red.
- On "Bind the identity with let" the `let` version types and is accepted, `(1, true)`. R5 banner.

## Problem 2. When are two types the same? (~2.5 min) *[III]*

**2.P2.Q1**
- Card: *Why do languages need a notion of type equivalence?*
  - VO: "Problem two. Why does a language need a notion of type equivalence at all? Your turn." `<gap 4>`

*Animation, slide 2·P2-Q1 · Q: why equivalence?*
- R1 only. R2 for 4 s.

**2.P2.W1**
- The checker constantly asks "is this the type that's needed?": assigning `x := e`, passing an argument to a parameter, comparing, returning.
- Types are written as expressions and given names, so one type can be written many ways: `array [0..9] of integer` twice, or a name `vector` declared as that array. The language must say which of these count as the same.
  - VO: "Every assignment, every call, every comparison asks the checker one question: is this the type that's needed here? But types are written as expressions and given names, so the same type can be written in several ways: the same array type spelled out twice, or a name declared to stand for it. The language has to say which of those count as equal."
- **T:** *"The same type" needs a definition, because one type has many spellings.*

*Animation, slide 2·P2-W1 · W: one type, many spellings*
- A short code line with an assignment, a call, a comparison and a return; on "Every assignment, every call, every comparison" a small `=?` badge appears at each of the four places in turn.
- On "the same type can be written in several ways" three spellings stack vertically: `array [0..9] of integer`, the same again, and `vector`; on "which of those count as equal" a single brace joins all three with a question mark. R5 banner.

**2.P2.Q2**
- Card: *Explain structural equivalence of types.*
  - VO: "Part two. Explain structural equivalence. Try it." `<gap 4>`

*Animation, slide 2·P2-Q2 · Q: structural equivalence*
- R1 only. R2 for 4 s.

**2.P2.W2**
- **Structural equivalence:** two types are equivalent if they are the same basic type, or are built by the same type constructor from equivalent types. Type names are replaced by their definitions first.
```
type vector = array [0..9] of integer;
var a : vector;
    b : array [0..9] of integer;
```
  `vector` expands to `array [0..9] of integer`; same constructor, same index type, same element type: **`a` and `b` have equivalent types**.
  - VO: "Under structural equivalence, two types are the same if they're the same basic type, or if they're built by the same constructor from types that are themselves equivalent. Names are expanded first. So vector, once expanded, is an array from zero to nine of integers, exactly like b's type, and a and b are equivalent."
- **T:** *Structural: expand the names, then compare the shapes.*

*Animation, slide 2·P2-W2 · W: expand, then compare shapes*
- The declarations type in. On "Names are expanded first" the definition line `type vector = …` sends its right-hand side down onto the name `vector` in `a`'s declaration, which it replaces.
- On "exactly like b's type" **`outline`** (its only use: only the shape counts) strips both type expressions to outlines, and each is listed beside its variable as a **parts list**: *constructor array · index [0..9] · element integer*. The two parts lists are identical line for line; each matching line gets a small green tick.
- R4 box: *a and b have equivalent types*. R5 banner.

**2.P2.Q3**
- Card: *What problems does structural equivalence have, and how can they be fixed? Describe a more restrictive but still reasonable notion that avoids them; C is a good model.*
  - VO: "Part three. What goes wrong with structural equivalence, and how can it be fixed? Describe a stricter notion, but still a reasonable one. C is a good model. Your turn." `<gap 4>`

*Animation, slide 2·P2-Q3 · Q: what goes wrong, and C's fix*
- R1 only. R2 for 4 s.

**2.P2.W3**
- Three problems:
  1. **Recursive types never finish expanding.** `type link = ↑cell; cell = record info : integer; next : link end`: expanding `link` gives `↑cell`, then `↑record … next : ↑cell …`, forever. A naive checker loops.
  2. **Unrelated types are confused.** `struct point { double x, y; }` and `struct complex { double x, y; }`, or `celsius` and `fahrenheit` both `real`: built alike, meant to be different, freely mixed.
  3. **Unclear details.** Do field names count? Do `array [0..9]` and `array [1..10]` match? Each language has to decide.
- **The fix, as in C:** structural equivalence for everything **except structs and unions**. Each `struct` declaration makes a **new type, equal only to itself**. `typedef` only gives a name to an existing type.
```
typedef double celsius;   typedef double fahrenheit;
celsius c = f;           /* accepted: both are double */
struct point p;  struct complex z;
p = z;                   /* error: incompatible type 'struct complex' */
```
- Why it fixes 1 and 2: in C, a type can only refer to itself through a pointer to a struct, so comparison stops at the struct's name, and recursion never needs expanding. And two records with the same fields are different types. (Synonyms made by `typedef` still mix; to keep them apart, wrap each in its own `struct`.)
  - VO: "Three problems. Recursive types: a link points to a cell, and a cell contains a link, so expanding names never ends, and a naive checker loops. Accidental matches: a point and a complex number, both two doubles, become interchangeable. And details nobody agrees on, like whether field names count. C's fix: types are compared structurally, except structs and unions. Every struct declaration is a new type, equal only to itself, and typedef just gives an existing type another name. Assigning a complex to a point is now an error. And since a C type can only refer to itself through a struct, the comparison stops at the struct's name, and never loops."
- **T:** *Make each record declaration its own type, and the shapes stop colliding and stop looping.*

*Animation, slide 2·P2-W3 · W: a stop at every struct*
- Problem 1: on "expanding names never ends" the expansion of `link` unrolls to the right, `↑cell`, then `↑record … next : ↑cell …`, each step a little smaller, running off the right edge while a small checker spinner turns (*illustration*).
- Problem 2: on "a point and a complex number" two parts lists (callback to W2, named) appear for `struct point` and `struct complex`, identical line for line; on "interchangeable" a two-way arrow joins them.
- On "C's fix" each struct's parts list gets its own hatched header, diagonal for `point`, cross-hatch for `complex`; **`contrast`** (its only use: the declarations made distinguishable) lifts the two headers apart, and the two-way arrow breaks. `p = z;` types with its red error line.
- On "the comparison stops at the struct's name" the unrolled chain from problem 1 halts and retracts to the single name `struct cell`. R5 banner.

## 2.E. Toolkit: types in ML (~35 s)
- Card rows:
  1. **Type variables:** `'a`, `'b` stand for any type. `fn x => x : 'a -> 'a`.
  2. **Inference:** give every name a fresh type variable, write one equation per use (`f x` needs `f : t1 -> t2` where `x : t1`), and solve the equations by unification.
  3. **Overloaded `+`:** with no other clue, `+` and `>` work on `int`.
  4. **Datatypes:** `datatype t = A of int | B of bool`: values `A 3`, `B true`; taken apart by patterns.
  5. **`reduce`:** `fun reduce f nil v = v | reduce f (a::y) v = f(a, reduce f y v)`, so `reduce f [a1, a2, a3] v = f(a1, f(a2, f(a3, v)))`.
  - VO: "The second toolkit. Type variables, written tick a, stand for any type. ML infers types by giving every name an unknown type, writing one equation for each use, and solving the equations by unification. Plus and greater-than default to int. A datatype lists constructors, like A of int or B of bool, and patterns take its values apart. And one function we'll need, reduce: it combines a list from the right, f of a one with f of a two with f of a three and v."

*Animation, slide 2·E · Toolkit: types in ML*
- R6 rows print. Beside row 2, a demo `fn x => x + 1` with a small **equation ledger** (*illustration*): on "giving every name an unknown type" the line `x : t1` is written in it; on "writing one equation for each use" the line `t1 = int` (from `+`) is added; on "solving the equations" the unknown `t1` is crossed out wherever it appears and `int` written above it.
- On "reduce" row 5's expression builds **from the right**: `v` first, then `f(a3, v)` wraps it, then `f(a2, …)`, then `f(a1, …)`, each new `f(` appearing outside the last. The ledger and this build return in Problems 3 and 4 as callbacks.

## Problem 3. Principal types, five declarations (~2 min) *[XI]*

**2.P3.Q1**
- Card: *What is a principal type scheme, and why does it matter for type inference in ML?*
  - VO: "Problem three. What is a principal type scheme, and why does it matter for ML's type inference? Your turn." `<gap 4>`

*Animation, slide 2·P3-Q1 · Q: principal type schemes*
- R1 only. R2 for 4 s.

**2.P3.W1**
- **Principal type:** a type, possibly with type variables, such that **every** type the expression can have is an instance of it.
- `fun id x = x` can have `int -> int`, `bool -> bool`, `(int list) -> (int list)`, …; its principal type is `'a -> 'a`, and each of those is an instance.
- **Why it matters:** ML's inference, solving its equations with a most general unifier, always finds the principal type when there is any type at all. So no annotations are needed, the answer doesn't depend on a lucky guess, and the function can be used at every instance.
  - VO: "A principal type is a most general one: every type the expression could have is an instance of it, by substituting for its type variables. The identity function can be int to int, bool to bool, and so on; its principal type is tick a to tick a. Why it matters: ML's inference solves its type equations with a most general unifier, so whenever a declaration has any type at all, ML finds its principal type. You never write types, and the type you get is the most useful one possible."
- **T:** *The principal type is the one every other type is an instance of, and ML always finds it.*

*Animation, slide 2·P3-W1 · W: the most general type*
- On "int to int, bool to bool" three instance types appear in a ring: `int -> int`, `bool -> bool`, `int list -> int list`.
- On "its principal type is tick a to tick a" **`lensBlur`** (its only use: the most general type comes into focus) pulls focus: the three instances go soft and `'a -> 'a` sharpens in the middle. Thin lines run from it to each instance, labelled `'a := int`, `'a := bool`, `'a := int list`.
- On "most general unifier" the line *ML always finds it* prints under it. R5 banner.

**2.P3.Q2**
- Card: *For each declaration, say whether it type-checks. If it does, give the type ML infers; if not, explain the problem.*
```
(a) fun inc n = n + 1
(b) fun app a b = b (a + 1)
(c) fun alt a (h::t) = if a > 3 then t else h
(d) fun foo f nil = nil
      | foo f (h::t) = (f h)::(foo f t)
(e) fun bar k = foo (foo inc) k          (inc from (a), foo from (d))
```
  - VO: "Part two: five declarations. For each one, does it type-check? If it does, what type does ML infer? If not, what's the problem? Try them." `<gap 4>`

*Animation, slide 2·P3-Q2 · Q: five declarations*
- R1 with the five declarations. Nothing else moves; R2 for 4 s.

**2.P3.W2**
- (a) `n + 1`: `1` is an int, so `n : int`. **`inc : int -> int`**.
- (b) `a + 1` makes `a : int`; `b` is applied to an int, its result is anything: **`app : int -> (int -> 'a) -> 'a`**.
- (c) `a > 3`: `a : int`. Pattern `h::t`: `h : 'b`, `t : 'b list`. The branches must agree: `'b list = 'b`. A type can't contain itself: **type error** (the occurs check fails).
- (d) `f h` makes `f : 'a -> 'b`; the result is a list of those: **`foo : ('a -> 'b) -> 'a list -> 'b list`**.
- (e) `foo inc : int list -> int list`, so `foo (foo inc) : int list list -> int list list`: **`bar : int list list -> int list list`**.
- Run: `bar [[1,2],[],[3]]` is `[[2,3],[],[4]]`.
  - VO: "a: one is an int, so n is an int, and inc goes from int to int. b: a plus one makes a an int, and b is applied to an int and can return anything: int, to int-to-tick-a, to tick a. c: a greater than three makes a an int; the pattern makes h some type, and t a list of that type. But the two branches return t and h, so a type would have to equal a list of itself. Impossible: it doesn't type-check. d is map: a function from tick a to tick b, then a list of tick a, gives a list of tick b. And e: foo of inc adds one to every element of an int list, so foo of that works on lists of int lists."
- **T:** *Each use adds an equation; a type error is an equation with no solution.*

*Animation, slide 2·P3-W2 · W: equations and their solutions*
- Each declaration's answer types beside it in turn, on its letter.
- (a) and (b): the equation ledger of the Toolkit card (callback, named) takes one line per use, `n : int` from `+ 1`, `a : int`, `b : int -> 'a`, and the unknowns are crossed out.
- (c) On "the two branches return t and h" the types `'b list` and `'b` slide towards each other along a short rail and **refuse to snap**: they bounce back apart and turn red. R4 ✗ *a type can't equal a list of itself*.
- (e) On "foo of inc" the type `int -> int` grows the word `list` on both sides, `int list -> int list`; on "foo of that" it grows again, `int list list -> int list list`. The run `bar [[1,2],[],[3]]` prints `[[2,3],[],[4]]`. R5 banner.

## Problem 4. The type of `accumulate` (~2.5 min) *[XII]*

**2.P4.Q1**
- Card:
```
fun accumulate f v [] = v
  | accumulate f v (h::t) = accumulate f (f v h) t
```
  *What type does ML infer for `accumulate`? Show the steps.*
  - VO: "Problem four is about this function, accumulate. First: what type does ML infer for it? Show the steps. Your turn." `<gap 4>`

*Animation, slide 2·P4-Q1 · Q: the type of accumulate*
- R1 only. R2 for 4 s.

**2.P4.W1**
- Steps, one per line:
  1. `accumulate : F -> V -> L -> R`, all unknown.
  2. Clause 1: `[]` is a list, so `L = E list`; it returns `v`, so `R = V`.
  3. Clause 2: `h::t : E list`, so `h : E` and `t : E list`.
  4. `f v h`: `F = V -> E -> S`.
  5. `accumulate f (f v h) t`: its second argument is `f v h`, so `S = V`; it returns `R = V` ✓.
- Green box: **`accumulate : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a`** (renaming V to `'a`, E to `'b`).
  - VO: "Start with four unknowns: the types of f, v, the list, and the result. The first clause matches the empty list, so the third argument is a list of some E, and it returns v, so the result type is v's type. In the second clause, h is an E and t a list of E. f is applied to v and h, so f takes a V, then an E, and returns something, call it S. But f v h is passed back as accumulate's second argument, so S must be V. Rename V to tick a and E to tick b."
- **T:** *Read the type off the equations: the accumulator's type flows through f and comes out at the end.*

*Animation, slide 2·P4-W1 · W: four unknowns*
- The equation ledger (callback to the Toolkit card, named) opens with four unknowns: `F`, `V`, `L`, `R`.
- Each step line prints and adds its equation to the ledger: on "the third argument is a list" `L = E list`; on "the result type is v's type" `R = V`; on "f takes a V, then an E" `F = V -> E -> S`; on "S must be V" `S = V`, and every `S` in the ledger is crossed out and replaced by `V`.
- On "Rename V to tick a" the letters retype as `'a` and `'b`, and the assembled type drops into the R4 box. R5 banner.

**2.P4.Q2**
- Card: *In `accumulate f v k`, what does that type require of `f`, `v` and `k`? And what is the type of `accumulate f v k`?*
  - VO: "Parts two and three. In accumulate f v k, what does this type demand of f, v and k? And what's the type of the whole expression? Try it." `<gap 4>`

*Animation, slide 2·P4-Q2 · Q: what the type demands*
- R1 only. R2 for 4 s.

**2.P4.W2**
- `k` must be a list, of some element type `'b`.
- `v` can have any type `'a`.
- `f` must be curried: it takes a value of `v`'s type, then one element of `k`, and returns a value of **`v`'s type** again.
- The whole expression **has `v`'s type, `'a`**.
- Example: `accumulate (fn n => fn s => n + size s) 0 ["ab", "cde"] = 5`: `'a = int`, `'b = string`.
  - VO: "k has to be a list, of any element type, tick b. v can be anything, tick a. And f ties them together: it takes something of v's type, then one element of the list, and gives back something of v's type again. The whole expression has v's type. For example, start from zero and add the size of each string: the result is an int, five."
- **T:** *The accumulator's type goes in with `v`, round through `f`, and out as the answer.*

*Animation, slide 2·P4-W2 · W: round through f*
- The type `('a -> 'b -> 'a) -> 'a -> 'b list -> 'a` sits at the top. On "f ties them together" a gold **token** for `'a` enters at `v`, travels into `f`'s first argument, comes out of `f`'s result, and loops back to `v`'s position: one lap, its path drawn. On "The whole expression has v's type" the token leaves the lap and comes out at the final `'a`.
- On "start from zero" the lap repeats with values: the token reads `0`, then `2` after `"ab"`, then `5` after `"cde"`. R5 banner.

**2.P4.Q3**
- Card: *Fill in the blanks to define `reverse` with `accumulate`:* `fun reverse l = accumulate _ _ _`
  - VO: "Part four. Fill in the blanks to define reverse using accumulate. Your turn." `<gap 4>`

*Animation, slide 2·P4-Q3 · Q: reverse with accumulate*
- R1 only. R2 for 4 s.

**2.P4.W3**
- Green box: **`fun reverse l = accumulate (fn t => fn h => h::t) [] l`**
- Trace `reverse [1,2,3]`: `[]` → `[1]` → `[2,1]` → `[3,2,1]`.
  - VO: "Start the accumulator at the empty list, and let f put each element on the front. Going through one, two, three: empty, then one, then two one, then three two one."
- **T:** *Consing onto an accumulator from the left reverses the list.*

*Animation, slide 2·P4-W3 · W: consing onto the front*
- R4 answer. Below it the list `[1,2,3]` on the left and an empty accumulator `[]` on the right.
- On "empty, then one, then two one, then three two one" the head of the list hops over, one element per phrase, and lands at the **left end** of the accumulator: `[1]`, `[2,1]`, `[3,2,1]`. R5 banner.

**2.P4.Q4**
- Card: *Fill in the blanks to define `reduce` with `accumulate` (you may use `reverse`):* `fun reduce f l v = accumulate _ _ _` *(Toolkit row 5 recalled at the card's foot.)*
  - VO: "Last part. Define reduce, the one on the toolkit card, using accumulate. You may use reverse. Try it." `<gap 4>`

*Animation, slide 2·P4-Q4 · Q: reduce with accumulate*
- R1 with Toolkit row 5 recalled in a static strip at the card's foot. R2 for 4 s.

**2.P4.W4**
- Green box: **`fun reduce f l v = accumulate (fn r => fn h => f (h, r)) v (reverse l)`**
- Why: `reduce f [a1,a2,a3] v = f(a1, f(a2, f(a3, v)))` works from the right, `accumulate` from the left. So reverse the list, start from `v`, and pass the element first, as `reduce`'s `f` expects:
  `v` → `f(a3, v)` → `f(a2, f(a3, v))` → `f(a1, f(a2, f(a3, v)))` ✓.
- Check with subtraction, where order matters: `reduce (fn (a, r) => a - r) [1,2,3] 0 = 1 - (2 - (3 - 0)) = 2`, and the `accumulate` version gives `2`.
  - VO: "Reduce works from the right end of the list; accumulate works from the left. So reverse the list first and start from v. And reduce's f takes the element first, as a pair, while accumulate's takes the accumulator first, so swap them in the little function. Going through a three, a two, a one, you build exactly f of a one, f of a two, f of a three and v. Subtraction, where order matters, gives two both ways."
- **T:** *A right fold is a left fold over the reversed list, with the arguments swapped.*

*Animation, slide 2·P4-W4 · W: a right fold from a left fold*
- R4 answer. On "reverse the list first" the elements `a1 a2 a3` file through a small **U-turn** track and come out as `a3 a2 a1`.
- On "start from v" the right-to-left build of the Toolkit card's row 5 (callback, named) replays, now driven by `accumulate`: `v`, then `f(a3, v)`, then `f(a2, f(a3, v))`, then `f(a1, f(a2, f(a3, v)))`, each element entering from the U-turn track as its `f(` wraps.
- On "swap them in the little function" the `r` and `h` in `fn r => fn h => f (h, r)` cross over each other once. On "gives two both ways" the subtraction line types with `2` on both sides. R5 banner.

## Problem 5. A list that holds anything (~3 min) *[XIII]*

**2.P5.Q1**
- Card: *Lists of mixed items in Scheme are sometimes praised as a virtue, but they're really a necessity, because Scheme lacks other ways to structure data. Discuss, with an example.*
  - VO: "Problem five. Scheme's lists can hold items of different types, and that's often praised. The claim is that it's really a necessity, because Scheme has no other way to structure data. Discuss it, with an example. Your turn." `<gap 4>`

*Animation, slide 2·P5-Q1 · Q: mixed lists in Scheme*
- R1 only. R2 for 4 s.

**2.P5.W1**
- Scheme's one data-structuring device is the cons cell, the list. There are no records, no tuples and no tagged variants, so each of these is a list:
  - a record: an employee is `("Ada" 36 #t)`, name, age and a flag;
  - a variant: a tree is `(leaf 3)` or `(node 5 (leaf 1) (leaf 2))`, the first symbol acting as the tag.
- So mixed lists aren't an extra freedom: they're the only way to build structured data. The structure lives in conventions: `(cadr emp)` is the age only because we say so, and `(+ 1 (car emp))` fails only at run time.
- In ML the same data have their own types: `("Ada", 36, true) : string * int * bool`, and `datatype tree = Leaf of int | Node of int * tree * tree`. Lists can then hold one type, and nothing is lost.
  - VO: "In Scheme, the only way to build data is the list. There are no records and no tagged variants. So an employee, with a name, an age and a flag, has to be a list of a string, a number and a boolean. A tree node is a list whose first symbol says which kind it is. Mixed lists aren't a bonus; they're how every structure gets built, and the structure lives in conventions that nothing checks: the age is the second element because we say so. ML gives records, tuples and datatypes their own types, so its lists can hold just one, and nothing is lost."
- **T:** *Where lists are the only structure, they have to hold anything.*

*Animation, slide 2·P5-W1 · W: structure by convention*
- A chain of three cons cells draws for `("Ada" 36 #t)`. On "the age is the second element because we say so" grey **pencilled labels** *name*, *age*, *flag* (*illustration*) are written above the cells.
- On "nothing checks" `(+ 1 (car emp))` runs below and stops with a run-time error; the pencilled labels smudge.
- On "ML gives records, tuples and datatypes their own types" the same three values drop into a typed tuple frame with a printed blue type `string * int * bool`. R5 banner.

**2.P5.Q2**
- Card: *ML's type system is said to be obtrusive because it doesn't allow mixed lists. Show that this is not quite accurate: (a) declare a type `IBRSList` of lists whose items can be integers, booleans, reals or strings; (b) show how the list 1, true, "foo", 3.14 is encoded.*
  - VO: "Part two. People say ML's types get in the way, because a list can't mix types. Show that's not quite right. Declare a type, call it IBRS list, for lists of integers, booleans, reals and strings, all mixed. Then encode one, true, foo, and three point one four. Try it." `<gap 4>`

*Animation, slide 2·P5-Q2 · Q: a list that holds anything, in ML*
- R1 only. R2 for 4 s.

**2.P5.W2**
```
datatype item = Int of int | Bool of bool | Real of real | Str of string
type IBRSList = item list

val example : IBRSList = [Int 1, Bool true, Str "foo", Real 3.14]
```
- Each item wears a constructor that says which kind it is; the list itself holds one type, `item`.
  - VO: "Declare a datatype item, with one constructor for each kind: Int of int, Bool of bool, Real of real, Str of string. An IBRS list is just a list of items. The example is Int one, Bool true, Str foo, Real three point one four. Every element carries a tag saying what it is, and the list holds one type: item."
- **T:** *A datatype turns "one of several types" into one type.*

*Animation, slide 2·P5-W2 · W: a constructor on every item*
- The datatype types in. The example list's four values appear as plain tokens `1`, `true`, `"foo"`, `3.14`; on "Every element carries a tag" each token has its constructor pressed into it with **`emboss`** (its only use: the tag is part of the value): `Int 1`, `Bool true`, `Str "foo"`, `Real 3.14`, in raised lettering.
- On "the list holds one type: item" a single blue chip `item list` docks under the whole list. R5 banner.

**2.P5.Q3**
- Card: *Define `sumints`, which returns the sum of all the integers in an `IBRSList`.*
  - VO: "Part three. Write sumints, which adds up all the integers in such a list. Your turn." `<gap 4>`

*Animation, slide 2·P5-Q3 · Q: sumints*
- R1 only. R2 for 4 s.

**2.P5.W3**
```
fun sumints [] = 0
  | sumints (Int n :: rest) = n + sumints rest
  | sumints (_ :: rest) = sumints rest
```
- `sumints example = 1`; `sumints (Int 40 :: Real 2.5 :: example @ [Int 1]) = 42`.
- Type: `sumints : item list -> int`.
  - VO: "Empty list, zero. An Int item adds its number to the sum of the rest. Any other item is skipped. On the example, the answer is one."
- **T:** *The only way to get the number out of `Int n` is to match `Int`.*

*Animation, slide 2·P5-W3 · W: match Int, skip the rest*
- The three clauses type in. The embossed example list (callback to W2, named) passes under them one token at a time. On "An Int item adds its number" `Int 1` **`glow`**s (its only use: the only items that count) as the second clause catches it; the other tokens pass under the third clause, dimmed. A sum counter reads `1`.
- The second example runs fast and the counter counts to `42`; the type line prints. R5 banner.

**2.P5.Q4**
- Card: *How could you define such a list type in C? Contrast it with the ML solution from the point of view of type checking. Is the ML `sumints` safer than a similar C function?*
  - VO: "Last part. How would you define this list type in C? Compare it with the ML version from the point of view of type checking. Is ML's sumints safer than a C one? Try it." `<gap 4>`

*Animation, slide 2·P5-Q4 · Q: the same list in C*
- R1 only. R2 for 4 s.

**2.P5.W4**
- Ways in C: a struct with a **tag and a union** (below); a struct with all four fields and a tag (wasteful); or items as `void *` plus a tag, cast back on use.
```
enum tag { INT, BOOL, REAL, STR };
struct item {
    enum tag tag;
    union { int i; int b; double r; char *s; } u;
    struct item *next;
};
int sumints(struct item *p) {
    int sum = 0;
    for (; p != NULL; p = p->next)
        if (p->tag == INT) sum += p->u.i;
    return sum;
}
```
- Green box: **Yes, ML's is safer.** In C, nothing ties the tag to the union member read: drop the `if`, and `sum += p->u.i` still compiles without a warning, adding the bits of a double or a pointer. In ML, the constructor **is** the tag: the only way to reach the `int` inside is to match `Int n`, and the checker knows `n : int`. A forgotten case draws a warning that the match is not exhaustive.
  - VO: "In C you'd use a struct with a tag field and a union of the four kinds, or a void pointer plus a tag. Summing then means testing the tag and reading the int member. But nothing checks that the two agree: delete the test, and the program still compiles cleanly, and adds up the raw bits of doubles and pointers. In ML the constructor is the tag. The only way to reach the number inside Int n is to match Int, so the checker knows n is an int. ML's version is safe by construction; C's is safe only if the programmer is careful."
- **T:** *ML ties the tag to the data; C leaves that to the programmer.*

*Animation, slide 2·P5-W4 · W: a tag nothing ties down*
- The C code types in. On "testing the tag and reading the int member" a thin line links the `if (p->tag == INT)` test to the `u.i` it guards.
- On "delete the test" the `if` is struck through and the linking line breaks; a compile badge *0 warnings* stays green, and the sum counter jumps to a nonsense value (*illustration*).
- On "In ML the constructor is the tag" the embossed `Int n` token (callback to W2, named) appears beside it: tag and number are one piece. R4 box *Yes, ML's is safer*. R5 banner.

## 2.S1. Outro (~15 s)
- The five problems in one line each: *rules per node · strong is not static · same shape, different types · most general types · tags you can't forget.*
  - VO: "That's five. Type checking applies a rule at every node. Strong and static are different questions. Structural equivalence needs a stop at records. ML always finds the most general type. And a datatype makes a mixed list safe."

*Animation, slide 2·S1 · Outro*
- The five lessons type in as an ML datatype declaration (*illustration*): `datatype lesson = RulesPerNode | StrongIsNotStatic | StopAtRecords | MostGeneralTypes | TagsYouCantForget`, one constructor per lesson as the VO says it; the reply `datatype lesson = …` follows with its blue type chip.

---

# PART 3: Loops, Continuations and Search

## 3.S0. Intro (~20 s)
- Title card *Pause and Trace: Loops, Continuations and Search*; the four-step strip.
  - VO: "Nine problems about control. First we'll write it out by hand: a loop built from its invariant, recursion made tail recursive with continuations, and a conditional that turns out not to be one. Then we'll hand it to Prolog: unification, and three programs that search for their answers. Four seconds of quiet after each question: pause the video and try it. Then we'll trace it."

*Animation, slide 3·S0 · Loops, Continuations and Search*
- The title types in over a centre seam. On "write it out by hand" the left half fills with three words in handwriting, *a loop*, *continuations*, *a conditional*, one per phrase. On "hand it to Prolog" the handwriting cursor crosses the seam and turns into a blinking `?-` prompt on the right, where *unification* and *search* type in.
- The four-step strip (R7) settles below on "Four seconds of quiet"; the prompt stops blinking before the end of the line.

## 3.F. Toolkit: statements and assertions (~35 s)
- Card rows:
  1. **Statements:** `x := e` · `S1; S2` · `if E then S1 else S2` · `while E do S` · `begin S end`.
  2. **Assertions** `{ P }` state what holds when control reaches that point: precondition before, postcondition after.
  3. **While rule:** if `{ P and E } S { P }`, then `{ P } while E do S { P and not E }`. P is the **invariant**: true before every test.
  4. **Termination:** find a whole number, the **variant**, that is never negative and drops on every pass.
  - VO: "The toolkit for the first problem. A small language: assignment, sequencing, if then else, while, and begin end. Assertions in braces say what's true when control reaches them. If the body of a while keeps a condition P true, then P holds every time the loop is tested, and when it stops, P holds and the test is false. P is the invariant. And to show the loop stops, find a whole number that never goes negative and drops on every pass."

*Animation, slide 3·F · Toolkit: statements and assertions*
- R6 rows print. Beside row 3 the while rule is set as a **rule bar** (*illustration*): on "If the body of a while keeps a condition P true" the premise `{ P and E } S { P }` slides in above a horizontal bar; on "P holds every time the loop is tested" the conclusion assembles below it, the `P` from the premise copied to its left end; on "P holds and the test is false" `{ P and not E }` completes its right end.
- On "drops on every pass" a small whole number beside the bar, the variant, ticks `3`, `2`, `1`, `0` and stops.

## Problem 1. A loop from an invariant (~2 min) *[VIII]*

**3.P1.Q**
- Card:
```
f(v, w) = 0                   if v = 0 or w = 0
          f(v, w/2) * v       if v, w > 0 and w is even
          f(v-1, w-1) + v     if v, w > 0 and w is odd
```
  *Write an iterative program that computes `f(v0, w0)` for nonnegative `v0`, `w0`, using variables `v`, `w`, `x`, `y` and a while loop whose invariant is*
  `{ f(v, w) * x + y = f(v0, w0)  and  v ≥ 0  and  w ≥ 0 }`
  *The body should be a single if-then-else. Put the precondition, the invariant and the postcondition in place, say which variable holds the result, and argue that the program terminates.*
  - VO: "Problem one. Here's a peculiar function f of two nonnegative numbers. Write a loop that computes f of v zero and w zero, with four variables, v, w, x and y, and this invariant: f of v and w, times x, plus y, always equals the answer we want. The loop body should be one if then else. Mark the precondition, invariant and postcondition, and argue that it stops. Careful with the details. Pause the video and try it." `<gap 4>`

*Animation, slide 3·P1-Q · Q: a loop from an invariant*
- R1 with f's three cases; on "this invariant" the invariant line beneath the cases prints in grey. Nothing else moves; R2 for 4 s.

**3.P1.W1: starting and stopping**
- **Start:** `v := v0; w := w0; x := 1; y := 0`. The invariant reads `f(v0, w0) * 1 + 0 = f(v0, w0)` ✓.
- **Stop:** when `v = 0 or w = 0`, `f(v, w) = 0`, so the invariant says `y = f(v0, w0)`. Loop test: `v <> 0 and w <> 0`. **The result is in `y`.**
  - VO: "Start with v and w equal to the inputs, x one and y zero: the invariant just says f of the inputs equals itself. And plan the exit: once v or w is zero, f of v and w is zero, so the invariant says y is the answer. So loop while both are nonzero, and the result will be in y."

*Animation, slide 3·P1-W1 · W: starting and stopping*
- The invariant is set large: `f(v, w) * x + y = f(v0, w0)`. On "x one and y zero" the values `1` and `0` drop into the places of `x` and `y`, and a small ✓ shows the equation reads true.
- On "once v or w is zero" the term `f(v, w)` greys and turns into `0`; the left side **collapses** to `y`, leaving `y = f(v0, w0)`. On "the result will be in y" a ring draws round `y` and stays.

**3.P1.W2: the two branches**
- **w even:** `f(v, w) * x + y = f(v, w/2) * v * x + y`. Keep the invariant with `x := x * v; w := w div 2`.
- **w odd:** `f(v, w) * x + y = f(v-1, w-1) * x + (v * x + y)`. Keep it with `y := y + v * x; v := v - 1; w := w - 1`, **updating `y` before `v`**, since it needs the old `v`.
  - VO: "Now the body. If w is even, f of v and w is f of v and half of w, times v. Push that extra v into x: x becomes x times v, and w is halved. If w is odd, f of v and w is f of v minus one and w minus one, plus v. Times x, that extra v becomes v times x, so add it to y, then decrease v and w. The order matters: y must use the old v."

*Animation, slide 3·P1-W2 · W: the two branches*
- Two columns, *w even* and *w odd*, each with the invariant's left side.
- Even: on "Push that extra v into x" the rewritten `f(v, w/2) * v` has its factor `v` slide out along the line into the `x` place, which becomes `x * v`; `w` halves.
- Odd: on "add it to y" the extra term `v * x` slides out of `f(v-1, w-1) * x + …` into the `y` place.
- On "y must use the old v" a faint ghost of the old `v` stays beside `y`'s update while `v` itself decrements.

**3.P1.W3: the program**
```
{ v0 ≥ 0 and w0 ≥ 0 }
v := v0;  w := w0;  x := 1;  y := 0;
{ invariant: f(v, w) * x + y = f(v0, w0) and v ≥ 0 and w ≥ 0 }
while v <> 0 and w <> 0 do
    if w mod 2 = 0 then
        begin  x := x * v;  w := w div 2  end
    else
        begin  y := y + v * x;  v := v - 1;  w := w - 1  end;
{ y = f(v0, w0) }
```
- Trace `f(3, 5)`: `(v, w, x, y)` = `(3,5,1,0)` → `(2,4,1,3)` → `(2,2,2,3)` → `(2,1,4,3)` → `(1,0,4,11)`. Green box: **`y = 11 = f(3, 5)`**.
- **Termination:** `w` is a whole number, never negative, and drops on every pass (`w div 2 < w` and `w - 1 < w` when `w > 0`). So the loop runs at most `w0` times.
- *(Grey: `v ≥ 0` is kept because the odd branch runs only when `v > 0`.)*
  - VO: "Here's the whole program, with the precondition, the invariant at the loop, and the postcondition naming y. Try f of three and five: five is odd, so y gets three and both drop; four is even, x doubles; two, x doubles again; one is odd, y gains two times four, eight, and w hits zero. Y is eleven, which is f of three and five. And it must stop: w never goes negative and drops on every pass, halving or decreasing by one."
- **T:** *Each branch moves part of `f` out of the unknown `f(v, w)` and into `x` or `y`.*

*Animation, slide 3·P1-W3 · W: the program, and why it stops*
- The program prints with its grey assertions. A trace table on the right appends one row per pass as the VO narrates it: on "five is odd", "four is even", "two" and "one is odd" the rows `(2,4,1,3)`, `(2,2,2,3)`, `(2,1,4,3)`, `(1,0,4,11)`.
- Beside the table, a vertical **bar for `w`**, the variant, shrinks in step: 5, 4, 2, 1, 0. R4 box `y = 11 = f(3, 5)`.
- On "w never goes negative and drops on every pass" the bar's floor line at 0 brightens. R5 banner.

## 3.G. Toolkit: tail calls and continuations (~50 s)
- Card rows:
  1. **Tail call:** a call whose result is the caller's result: nothing is left to do after it. **Tail recursive:** every recursive call is a tail call, so it needs no stack growth.
  2. **Continuation `k`:** a function that receives a result and does the rest of the computation.
  3. **CPS transformation:** add a parameter `k`. Where the function returned a value `e`, call `k e`. A call in the middle of an expression, `C[f a]`, becomes `f' a (fn r => C[r] handled the same way)`.
  4. **To start it:** pass the identity, `fn r => r`.
  5. **ML evaluates arguments first:** every argument is evaluated before the function is called.
  - VO: "The toolkit for the next three problems. A tail call is one whose result is the caller's result, with nothing left to do; a function is tail recursive if all its recursive calls are tail calls. A continuation is a function that takes a result and does whatever comes next. To transform a function into continuation-passing style, give it an extra parameter k. Wherever it returned a value, call k on it instead. Where a recursive call sat in the middle of an expression, make the call, and pass a new continuation that takes its result r and finishes the expression, then hands the answer to k. Start it off with the identity. And remember that ML evaluates all of a function's arguments before calling it."

*Animation, slide 3·G · Toolkit: tail calls and continuations*
- R6 rows print. Beside row 3, a demo expression `x :: append l1 l2`.
- On "Where a recursive call sat in the middle of an expression" the call `append l1 l2` **lifts out** of the expression, leaving a hole: `x :: □`. On "takes its result r and finishes the expression" the hole-expression folds into a function, `fn r => k (x :: r)`, the hole becoming `r`.
- On "Start it off with the identity" `fn r => r` slides into the `k` slot. Row 5 prints without motion.

## Problem 2. Tail calls by continuations (~2 min) *[IX]*

**3.P2.Q1**
- Card: *Transform these definitions into tail-recursive form with the continuation-passing style transformation.*
```
fun append nil l = l
  | append (x::l1) l2 = (x::(append l1 l2))

fun reverse nil = nil
  | reverse (x::l) = append (reverse l) [x]

fun fib 0 = 1
  | fib 1 = 1
  | fib n = (fib n) + (fib (n-1))
```
  - VO: "Problem two. Transform append, reverse and fib into tail-recursive form, using the continuation-passing transformation. Your turn." `<gap 4>`

*Animation, slide 3·P2-Q1 · Q: append, reverse, fib in CPS*
- R1 only. R2 for 4 s.

**3.P2.W1: append and reverse**
```
fun appendc nil l k = k l
  | appendc (x::l1) l2 k = appendc l1 l2 (fn r => k (x::r))
fun append l1 l2 = appendc l1 l2 (fn r => r)

fun reversec nil k = k nil
  | reversec (x::l) k = reversec l (fn r => appendc r [x] k)
fun reverse l = reversec l (fn r => r)
```
- `append`'s pending work, "put `x` on the front", moves into the continuation. In `reverse`, the call to `append` becomes a tail call to `appendc`, handing over `k`.
  - VO: "Append: the empty case returns l, so call k on l. In the other case, the recursive call was waiting for x to be put on the front. Make the call a tail call, and pass a continuation that takes its result r, puts x on the front, and gives that to k. Reverse: reverse the tail first, with a continuation that takes the result r and appends x, using the CPS append, passing k along. Now every call is a tail call."

*Animation, slide 3·P2-W1 · W: append and reverse*
- `appendc`, `append`, `reversec`, `reverse` type in.
- Below, a run of `append [1,2] [3]` as a **bucket brigade** (*illustration*): on "pass a continuation that takes its result r, puts x on the front" a figure labelled `1 :: _` joins a line, then a figure `2 :: _` in front of it, one per call, with `k` (the identity) at the far end.
- On "call k on l" the value `[3]` is handed down the line: the first figure adds `2` and passes `[2,3]`, the next adds `1` and passes `[1,2,3]` to `k`. Each figure steps aside once it has passed its value on.

**3.P2.W2: fib, and a bug**
- First, a red ✗ on the last line: `fib n = (fib n) + …` calls `fib n` again, so for `n ≥ 2` it never finishes, in any style. The intended line is `fib n = fib (n-1) + fib (n-2)`.
```
fun fibc 0 k = k 1
  | fibc 1 k = k 1
  | fibc n k = fibc (n-1) (fn a => fibc (n-2) (fn b => k (a + b)))
fun fib n = fibc n (fn r => r)
```
- `fib 10 = 89`, as the ordinary definition gives.
- Two recursive calls: the first continuation makes the second call; the second one adds and calls `k`.
  - VO: "Fib first needs a fix: as written, fib of n calls fib of n again, so it never finishes, whatever style you write it in. The intended definition adds fib of n minus one and fib of n minus two. Its CPS version: the base cases call k on one. Otherwise, compute fib of n minus one, with a continuation that takes that result a, computes fib of n minus two with a continuation that takes b, and hands a plus b to k."
- **T:** *CPS turns "what's left to do" into a function, so every call can be the last thing done.*

*Animation, slide 3·P2-W2 · W: fib, and a bug*
- The original fib clause sits with a red ✗. On "fib of n calls fib of n again" a small arrow leaves its call `fib n` and curls back to the clause head: it goes round once, then stays still.
- The intended line types beneath; then `fibc`. On "with a continuation that takes that result a" and "takes b" two brigade figures (callback to W1, named) take their places: `a ⇒ compute fib (n-2)` and `b ⇒ k(a + b)`. R4 box `fib 10 = 89`. R5 banner.

**3.P2.Q2**
- Card:
```
fun rev nil l = l
  | rev (x::l1) l2 = rev l1 (x::l2)
fun reverse l = rev l nil
```
  *Contrast your CPS `reverse` with this accumulator version. Which is more efficient?*
  - VO: "Part two. Here's another tail-recursive reverse, using an accumulator. Compare it with your CPS reverse. Which is more efficient? Your turn." `<gap 4>`

*Animation, slide 3·P2-Q2 · Q: CPS reverse or accumulator?*
- R1 only. R2 for 4 s.

**3.P2.W3**
- Counted on a list of n elements:

| | cons cells built | continuation closures built | time |
|---|---|---|---|
| CPS `reverse` | n(n+1)/2 | n + n(n−1)/2 | grows like n² |
| `rev` | n | 0 | grows like n |

- For n = 10: **55 and 55 against 10 and 0.**
- Green box: **`rev` is more efficient.** CPS made every call a tail call but did the same work: `reverse` still appends one element at a time, copying the reversed part each time, and the stack frames it saved turn into closures on the heap. `rev` changes the algorithm: it builds the answer front to back in one pass.
  - VO: "Count the work. The CPS reverse still calls append once per element, and each append copies everything reversed so far; that's quadratic, fifty-five cons cells for ten elements, plus a continuation closure for every pending step, another fifty-five. Rev builds each cell once, ten in all, and makes no closures. CPS made the calls tail calls, but it didn't remove any work; it moved what the stack held into closures on the heap. The accumulator changed the algorithm."
- **T:** *CPS moves the stack into closures; an accumulator removes the work.*

*Animation, slide 3·P2-W3 · W: counted*
- The table types in. On "fifty-five cons cells for ten elements" the count rises from 0 to 55; on "another fifty-five" a second count rises beside it.
- As that second count rises, each closure is drawn as a small block in a row, and each block casts a **`longShadows`** shadow (its only use: the hidden cost the heap carries). On "Rev builds each cell once, ten in all, and makes no closures" rev's row counts to 10 and 0, and its row casts nothing.
- R4 box *`rev` is more efficient*. R5 banner.

## Problem 3. Summing a tree with a continuation (~2 min) *[X]*

**3.P3.Q1**
- Card:
```
datatype 'a btree = Empty
                  | Node of 'a * ('a btree) * ('a btree)

fun sumtree Empty = 0
  | sumtree (Node(i,l,r)) = i + (sumtree l) + (sumtree r)
```
  *Explain what it means to be tail recursive, and why `sumtree` is not.*
  - VO: "Problem three. Here's a tree type and a function that sums an integer tree. First: what does it mean to be tail recursive, and why isn't sumtree? Your turn." `<gap 4>`

*Animation, slide 3·P3-Q1 · Q: why sumtree is not tail recursive*
- R1 only. R2 for 4 s.

**3.P3.W1**
- Tail recursive: every recursive call is the last thing the function does; its result is returned as is.
- In `sumtree`, after `sumtree l` returns, there's still `i + _` and the whole of `sumtree r` to do; after `sumtree r`, there's still an addition. **Neither call is in tail position**, so each needs a stack frame that waits.
  - VO: "A function is tail recursive if every recursive call is the very last thing it does, with its result returned unchanged. In sumtree, when the call on the left subtree returns, there's still an addition and a whole call on the right subtree to do, and after that, another addition. Neither call is a tail call."
- **T:** *A call with work waiting after it is not a tail call.*

*Animation, slide 3·P3-W1 · W: work waiting after each call*
- A small four-node tree draws. On "when the call on the left subtree returns" a grey **unfinished sum** `i + □ + sumtree r` appears hovering over the root; as the descent goes left, each node visited gets its own hovering unfinished sum, a column of them waiting.
- On "Neither call is a tail call" the boxes in the hovering sums blink once. R5 banner.

**3.P3.Q2**
- Card: *Using the CPS transformation, define `sumtree_cps`, which takes a continuation as well as the tree, is tail recursive, and otherwise computes the sum the same way `sumtree` does.*
  - VO: "Part two. Write sumtree CPS: it takes a continuation as well as the tree, it's tail recursive, and it adds things up in the same order sumtree does. Try it." `<gap 4>`

*Animation, slide 3·P3-Q2 · Q: sumtree_cps*
- R1 only. R2 for 4 s.

**3.P3.W2**
```
fun sumtree_cps Empty k = k 0
  | sumtree_cps (Node(i,l,r)) k =
      sumtree_cps l (fn sl =>
        sumtree_cps r (fn sr => k (i + sl + sr)))
```
- Same order as `sumtree`: left subtree first, then right, then `(i + sl) + sr`. *(Grey ✗: a loop with a running total is tail recursive too, but it is not this transformation and doesn't compute the sum the same way.)*
  - VO: "The empty tree passes zero to k. For a node, sum the left subtree, with a continuation that takes its sum, sl, and sums the right subtree, with a continuation that takes sr and hands i plus sl plus sr to k. Left first, then right, then the same additions as sumtree. A tail-recursive loop with a running total would also work, but it's a different computation, not this transformation."

*Animation, slide 3·P3-W2 · W: the continuation as a to-do list*
- The code types in. A **to-do list** (*illustration*) sits at the right. On "sum the left subtree, with a continuation" an entry *then sum the right subtree* is added; on "takes sr and hands i plus sl plus sr to k" a second entry *then add i + sl + sr and pass it on*.
- The run over the four-node tree adds entries as calls are made and ticks them off as continuations are called, left first, then right, then the additions.
- On "a different computation, not this transformation" the grey ✗ line prints.

**3.P3.Q3**
- Card: *What continuation do you start `sumtree_cps` with, to compute what `sumtree` computes?*
  - VO: "Part three. What continuation do you start it with, so it computes what sumtree computes? Your turn." `<gap 4>`

*Animation, slide 3·P3-Q3 · Q: the first continuation*
- R1 only. R2 for 4 s.

**3.P3.W3**
- Green box: **the identity: `sumtree_cps t (fn x => x)`.**
- Example: `Node(1, Node(2, Empty, Node(4, Empty, Empty)), Node(3, Empty, Empty))` sums to **10** both ways.
  - VO: "The identity function: when everything's been added, there's nothing left to do but return the sum. On this tree, both versions give ten."
- **T:** *Start a CPS function with "nothing left to do": `fn x => x`.*

*Animation, slide 3·P3-W3 · W: nothing left to do*
- The to-do list from W2 returns (callback, named) with one entry left. On "nothing left to do but return the sum" that entry reads *nothing left: return it* and turns into `fn x => x`; R4 box.
- On "both versions give ten" the example tree's sum `10` appears under both `sumtree` and `sumtree_cps`. R5 banner.

## Problem 4. A conditional that isn't one (~60 s) *[XIV]*

**3.P4.Q**
- Card:
```
fun cond(true, left, right) = left
  | cond(false, left, right) = right

fun fact n = cond(n=0, 1, n * (fact (n-1)))
```
  *This doesn't work as a replacement for `if-then-else`. Explain exactly why, using `fact 2`.*
  - VO: "Problem four. Can we replace if then else with an ordinary function, cond, and write factorial with it? It doesn't work. Explain exactly why, by evaluating fact of two. Your turn." `<gap 4>`

*Animation, slide 3·P4-Q · Q: a conditional that isn't one*
- R1 only. R2 for 4 s.

**3.P4.W**
- ML evaluates **all** arguments before calling `cond`:
```
fact 2  = cond(2=0, 1, 2 * fact 1)        needs fact 1 first
fact 1  = cond(1=0, 1, 1 * fact 0)        needs fact 0 first
fact 0  = cond(0=0, 1, 0 * fact ~1)       needs fact ~1 first, though 0=0
fact ~1 = cond(~1=0, 1, ~1 * fact ~2)     …
```
- The base case is never chosen: `fact 0` still evaluates `fact ~1`, and so on down, forever. Run, it ends only when the stack runs out.
- Built-in `if` evaluates the test first, then **only** the branch it picks. A fix with plain functions: delay the branches, `cond(n=0, fn () => 1, fn () => n * fact (n-1))`, with `cond` calling the one it picks.
  - VO: "ML evaluates every argument before the call. Fact of two calls cond, but first it must evaluate two times fact of one. Fact of one needs fact of zero. And fact of zero, even though zero equals zero, still evaluates its third argument, zero times fact of minus one, which needs fact of minus two, and so on forever. The base case is never chosen, because the recursive branch is evaluated before cond can choose it. Built-in if evaluates its test, then only one branch. To fake it with a function, pass the branches as functions, and call only the chosen one."
- **T:** *A function evaluates all its arguments first; `if` evaluates only one branch.*

*Animation, slide 3·P4-W · W: arguments first*
- The expansion is drawn as a **chain of `cond` boxes** running left to right, each box with three argument sockets. On "Fact of two calls cond, but first it must evaluate" the third socket of `fact 2`'s box sends a cable to a new box for `fact 1`; then `fact 0`.
- On "even though zero equals zero" `fact 0`'s first socket lights `true`, but its third socket still cables out to a box for `fact ~1`. On "and so on forever" boxes keep joining, smaller and faster, and **`roughenEdges`** (its only use: the stack running out) frays the far end of the chain until it ends with *stack exhausted*.
- On "Built-in if evaluates its test, then only one branch" a side panel shows `if` with two branch boxes; only the chosen one opens. On "pass the branches as functions" the fix types, its two branches wrapped as `fn () =>`; only the chosen one is called. R5 banner.

## 3.H. Toolkit: unification (~30 s)
- Card rows:
  1. **Substitution:** maps variables to terms, like `{X ↦ g(a)}`. Applying it replaces each mapped variable everywhere.
  2. **Unifier:** a substitution that makes two terms identical; the result is their **common instance**.
  3. **Most general unifier:** every other unifier is it followed by more substitution.
  4. **Occurs check:** `X` can't be mapped to a term that contains `X`.
  5. **Lists:** `[]`, `[a,b,c]`, `[H|T]` with head H and tail T; `_` is a fresh variable each time it appears.
  - VO: "A toolkit for the second half: unification. A substitution maps variables to terms. A unifier makes two terms identical, and the result is their common instance. The most general unifier commits to as little as possible: every other unifier is it, plus more. A variable can never be mapped to a term that contains it: that's the occurs check. And Prolog lists: empty, written out, or head bar tail; the underscore is a new variable every time."

*Animation, slide 3·H · Toolkit: unification*
- R6 rows print. Beside rows 1–2, two small term trees, `f(X, b)` and `f(a, Y)`. On "A unifier makes two terms identical" the substitution `{X ↦ a, Y ↦ b}` is applied: the `X` and `Y` leaves fill with `a` and `b`, and the two trees slide together into one, the common instance `f(a, b)`.
- On "the occurs check" a small `X ↦ f(X)` prints and is crossed in red. Row 5 prints with the three list forms.

## Problem 5. What a pattern demands (~2 min) *[XV]*

**3.P5.Q1**
- Card: *Each term constrains the terms that unify with it. What is the constraint?* (a) `[]` (b) `[_,_,_]` (c) `[X,Y,X|_]`
  - VO: "Problem five has three parts. First: each of these three terms limits what can unify with it. What does each one demand? Your turn." `<gap 4>`

*Animation, slide 3·P5-Q1 · Q: what each pattern demands*
- R1 only. R2 for 4 s.

**3.P5.W1**
- (a) `[]`: **only the empty list** (or an unbound variable).
- (b) `[_,_,_]`: **any list of exactly three elements**; each `_` is separate, so the elements can be anything, equal or not. `[a,f(b),[c]]` ✓, `[a,b]` ✗, `[a|T]` gives `T = [_,_]`.
- (c) `[X,Y,X|_]`: **a list of at least three elements whose first and third unify**; the second and the rest are free. `[a,b,a]` ✓, `[a,b,a,d,e]` ✓, `[a,b,c]` ✗, and `[f(Z),b,f(c)]` gives `Z = c`.
  - VO: "The empty list unifies only with the empty list, or with a variable. Three underscores: any list of exactly three elements, each one anything, since every underscore is a new variable. X, Y, X, bar underscore: at least three elements, and the first and third must unify; with f of Z and f of c, that sets Z to c."
- **T:** *A repeated variable is a constraint; an underscore is none.*

*Animation, slide 3·P5-W1 · W: patterns as slots*
- The three patterns become rows of slots. (a) `[]` is an empty tray. (b) `[_,_,_]` is three slots under **`blur`** (its only use: anything goes here), soft and unconstrained. (c) `[X,Y,X|_]` is four slots, the two `X` slots joined by a **dotted tie**, the tail slot soft.
- On each sentence, example lists slide in under the pattern and get ✓ or ✗: `[a,f(b),[c]]` ✓ and `[a,b]` ✗ under (b); `[a,b,a]` ✓, `[a,b,c]` ✗ under (c). On "that sets Z to c" `[f(Z),b,f(c)]` slides under (c) and the tie pulls `Z` to `c`. R5 banner.

**3.P5.Q2**
- Card: *The unification problem `{ f(X) = X }` has no unifier. Explain why.*
  - VO: "Part two. f of X equals X has no unifier. Why not? Your turn." `<gap 4>`

*Animation, slide 3·P5-Q2 · Q: f(X) = X*
- R1 only. R2 for 4 s.

**3.P5.W2**
- A unifier σ would need `Xσ = f(Xσ)`: a term equal to a term that strictly contains it. Every finite term is smaller than `f` of itself, so **no finite term works**. The occurs check catches it: `X` occurs in `f(X)`.
  - VO: "Whatever term X becomes, the right side becomes f of that term, one symbol bigger. A finite term can't equal something strictly bigger than itself, so there's no unifier. That's what the occurs check detects: X occurs inside f of X."
- **T:** *A variable can't equal a term that contains it.*

*Animation, slide 3·P5-W2 · W: a term that never ends*
- On "the right side becomes f of that term" `X` is replaced by `f(X)`, then the inner `X` again: `f(f(f(X)))` grows to the right, each layer smaller, trailing off under **`linearProgressiveBlur`** (its only use: a term that never ends).
- On "X occurs inside f of X" a red ring draws round the inner `X`. R5 banner.

**3.P5.Q3**
- Card: *Write Prolog clauses for `isEvenLength`, which succeeds exactly when its argument is a list of even length: `isEvenLength([])` and `isEvenLength([1,[2]])` succeed; `isEvenLength(1)` and `isEvenLength([1,2,3])` fail.*
  - VO: "Part three. Write is-even-length, which succeeds exactly for lists of even length. Empty, and one with the list two, succeed; the number one, and one two three, fail. Try it." `<gap 4>`

*Animation, slide 3·P5-Q3 · Q: isEvenLength*
- R1 only. R2 for 4 s.

**3.P5.W3**
```
isEvenLength([]).
isEvenLength([_,_|T]) :- isEvenLength(T).
```
- `[1,[2]]` → `[]` ✓ · `[1,2,3]` → `[3]`, no clause matches ✗ · `1` matches neither head ✗ · `[a,b,c,d]` ✓.
  - VO: "The empty list is even. A list with at least two elements is even if what's left after the first two is even. One with the list two drops two elements and reaches the empty list: yes. One two three reaches the list three, which matches neither clause: no. And the number one isn't a list at all, so it matches nothing."
- **T:** *Peel off two at a time, and only the empty list is left at the bottom.*

*Animation, slide 3·P5-W3 · W: two at a time*
- The two clauses type in. `[1,[2]]` appears as two tiles; on "drops two elements" the **pair lifts off together**, leaving `[]`, which matches the first clause ✓.
- On "reaches the list three" `[1,2,3]` loses one pair; the lone `3` nudges each clause head and fits neither ✗. On "the number one isn't a list" a bare `1` tile slides up to the heads and stops short ✗. R5 banner.

## Problem 6. Three unification problems (~55 s) *[XVI]*

**3.P6.Q**
- Card: *For each set of equations, is it unifiable? If so, give the most general unifier and the common instance; if not, say why.*
```
1. { f(X, g(X)) = f(g(Y), g(g(h(Z)))),  g(a) = g(W) }
2. { f(X, g(X)) = f(g(a), g(h(a))) }
3. { f(X, Y) = f(g(Y), g(X)) }
```
  - VO: "Problem six: three sets of equations. For each one: is it unifiable? If it is, give the most general unifier and the common instance. If not, say why. Your turn." `<gap 4>`

*Animation, slide 3·P6-Q · Q: three unification problems*
- R1 only. R2 for 4 s.

**3.P6.W1**
- 1: `X = g(Y)`; `g(X) = g(g(h(Z)))` gives `X = g(h(Z))`, so `g(Y) = g(h(Z))`, `Y = h(Z)`; `W = a`.
  Green box: **`{ X ↦ g(h(Z)), Y ↦ h(Z), W ↦ a }`**; common instances **`f(g(h(Z)), g(g(h(Z))))`** and **`g(a)`**.
- 2: `X = g(a)`, then `g(X) = g(h(a))` needs `X = h(a)`: `g(a) = h(a)` is a clash of function symbols. **Not unifiable.**
- 3: `X = g(Y)` and `Y = g(X)`, so `Y = g(g(Y))`: `Y` occurs in its own value. **Not unifiable** (occurs check).
  - VO: "One. The first arguments give X equals g of Y. The second arguments give X equals g of h of Z. So g of Y equals g of h of Z, and Y is h of Z. And g of a equals g of W gives W equals a. The common instances are f of g of h of Z, g of g of h of Z, and g of a. Two. X must be g of a, but the second arguments then need it to be h of a, and g and h never match. Not unifiable. Three. X is g of Y and Y is g of X, so Y would be g of g of Y: the occurs check fails. Not unifiable either."
- **T:** *Unification fails two ways: different function symbols, or a variable inside its own value.*

*Animation, slide 3·P6-W1 · W: clash or cycle*
- Three columns, one per set, solved in turn.
- 1: on each step the binding prints and slides into a growing mgu box: `X ↦ g(Y)`, then `X ↦ g(h(Z))`, `Y ↦ h(Z)`, `W ↦ a`; on "The common instances" the two instances print beneath. R4 box.
- 2: on "g and h never match" the two function symbols move together and stop with a small red spark between them: *clash*.
- 3: on "the occurs check fails" a still thumbnail of the trailing term from Problem 5 (callback, named; the effect is not re-run) appears beside `Y = g(g(Y))`: *cycle*. R5 banner.

## 3.I. Toolkit: how Prolog searches (~30 s)
- Card rows:
  1. **Order:** solve the leftmost goal first, try clauses top to bottom, and on failure back up to the most recent choice.
  2. **`;`** asks for the next answer; `false.` means there are no more.
  3. **Generate and test:** one goal produces candidates by backtracking, the next goal rejects the bad ones.
  4. **Helpers:** `member(X, L)` picks each element of L in turn; `length(L, N)`; `X \= Y` succeeds if X and Y don't unify; `not(G)` succeeds if G can't be proved.
  - VO: "And the last toolkit: how Prolog searches. It solves the leftmost goal first, tries clauses from the top, and when something fails, backs up to the most recent choice and tries the next option. A semicolon asks for another answer, and false means there are none left. Generate and test: one goal produces candidates, the next rejects the bad ones. And a few helpers: member picks each element in turn, length, not-unifiable, and not."

*Animation, slide 3·I · Toolkit: how Prolog searches*
- R6 rows print. Beside them a small two-goal query over a three-clause predicate. On "solves the leftmost goal first" a reading arrow sits under the first goal; on "tries clauses from the top" a second arrow runs down the clause list and a **choice pin** is planted at the clause it takes.
- On "backs up to the most recent choice" the goal fails, the arrow returns to the pin, and the pin moves down one clause. Row 4 prints without motion.

## Problem 7. Subsets that add up (~45 s) *[XVII]*

**3.P7.Q**
- Card: *Define `addsto(N, L, S)`, which holds when S is an order-preserving subset of the integer list L whose elements add up to N. N and L are given. For example:*
```
?- addsto(5, [1,2,3,4,2], L).
L = [1,2,2] ;
L = [1,4] ;
L = [2,3] ;
…
```
  *(The card shows the first three answers and ends in an ellipsis; see Appendix A.2.)*
  - VO: "Problem seven. Write addsto: given a number N and a list of integers, it finds the subsets of the list, kept in order, that add up to N, one after another. Your turn." `<gap 4>`

*Animation, slide 3·P7-Q · Q: subsets that add up*
- R1 with its three shown answers and the ellipsis. R2 for 4 s.

**3.P7.W**
```
addsto(0, [], []).
addsto(N, [H|T], [H|S]) :- M is N - H, addsto(M, T, S).
addsto(N, [_|T], S)     :- addsto(N, T, S).
```
- For each element: take it (and subtract it from N), or skip it. At the end of the list, the remaining sum must be 0.
- Run:
```
?- addsto(5, [1,2,3,4,2], L).
L = [1,2,2] ;
L = [1,4] ;
L = [2,3] ;
L = [3,2] ;
false.
```
- Grey note: **`[3,2]` is the fourth answer**: 3, then the last 2, is in order and adds to 5. Any program meeting the description finds it.
  - VO: "Three clauses. With nothing left of the list, the sum must have come down to zero. Otherwise, either take the head, subtracting it from N, or skip it. Taking comes first, so answers with early elements come first: one two two, one four, two three. And then a fourth: three, followed by the last two. It's in order and it adds to five, so it belongs in the list of answers."
- **T:** *Take it or leave it, for every element; backtracking tries all the combinations.*

*Animation, slide 3·P7-W · W: take it or leave it*
- The three clauses type in. Beside them, the target `5` is a stack of five **unit blocks** (*illustration*), and the list `1 2 3 4 2` is a row of numbered tiles.
- On "either take the head, subtracting it from N, or skip it" a taken tile moves to a row of chosen tiles and knocks that many blocks off the stack; a skipped tile slides down out of play. An answer is found when the list is used up with the stack exactly empty; the answers print in the pane as found: `[1,2,2]`, `[1,4]`, `[2,3]`.
- On "And then a fourth" `[3,2]` prints, with the grey note beside it; `false.` closes the pane. R5 banner.

## Problem 8. Cliques by generate and test (~65 s) *[XVIII]*

**3.P8.Q**
- Card: *A graph is a pair: its nodes, and each node with its list of neighbours:*
  `([1,2,3,4], [(1,[2,3]), (2,[1,3,4]), (3,[1,2,4]), (4,[2,3])])`
  *Define `clique(Graph, K, Clique)`: Clique is a list of K distinct nodes, in the graph's order, all connected to one another. It should list all of them:*
```
?- clique(G, 2, C).   C = [1,2] ; [1,3] ; [2,3] ; [2,4] ; [3,4] ; false.
?- clique(G, 3, C).   C = [1,2,3] ; [2,3,4] ; false.
?- clique(G, 4, C).   false.
?- clique(G, 3, [1,2,3]).   true.
?- clique(G, 3, [2,1,3]).   false.     (out of order)
```
  *(G stands for the graph above.)*
  - VO: "Problem eight. A graph is a list of nodes, plus each node's neighbours. Define clique: a list of K nodes, in the graph's order, every one connected to every other. It should be able to list them all: five of size two, two of size three, none of size four. Use generate and test. Your turn." `<gap 4>`

*Animation, slide 3·P8-Q · Q: cliques by generate and test*
- R1 with the graph term and the shown queries. R2 for 4 s.

**3.P8.W**
```
clique((Nodes, Edges), K, Clique) :-
    sublist(Nodes, Clique),
    length(Clique, K),
    connected(Clique, Edges).

sublist([], []).
sublist([X|Xs], [X|Ys]) :- sublist(Xs, Ys).
sublist([_|Xs], Ys)     :- sublist(Xs, Ys).

connected([], _).
connected([N|Ns], Edges) :-
    member((N, Nbrs), Edges), allin(Ns, Nbrs), connected(Ns, Edges).

allin([], _).
allin([X|Xs], L) :- member(X, L), allin(Xs, L).
```
- **Generate:** `sublist` produces every order-preserving selection of the nodes, so a clique can't repeat a node or come out of order. **Test:** right size, and each node is a neighbour of every node after it.
- For K = 2 the candidates arrive `[1,2]` ✓ `[1,3]` ✓ `[1,4]` ✗ (1 and 4 aren't neighbours) `[2,3]` ✓ `[2,4]` ✓ `[3,4]` ✓: exactly the five answers, in order. K = 3 gives `[1,2,3]`, `[2,3,4]`; K = 4 none; `[2,1,3]` is never generated.
  - VO: "Generate: sublist produces every selection of the nodes that keeps their order, so nodes are never repeated or reordered. Test: the selection must have K nodes, and every node must be a neighbour of each node after it. For size two, the candidates arrive in order, and only one four fails, because one and four aren't neighbours. That's exactly the five answers. Size three gives one two three and two three four. There's no clique of four. And two one three is out of order, so it's never even generated."
- **T:** *Generate only well-formed candidates, then test the property.*

*Animation, slide 3·P8-W · W: generate, then test*
- The code types in, and the four-node graph draws beside it. On "sublist produces every selection" the candidates print one per line on a ruled sheet drawn with **`lines`** (its only use: the generator's list of candidates).
- On "For size two" each candidate in turn lights its two nodes on the graph and the edge between them is tested; on "one and four aren't neighbours" `[1,4]` lights two nodes with no edge, and a dashed gap flashes between them ✗. The five ✓ candidates collect in the answer pane.
- On "Size three" two answers; on "no clique of four" the pane prints `false.`; on "never even generated" `[2,1,3]` appears in grey and is struck. R5 banner.

## Problem 9. Colouring a graph (~1.5 min) *[XIX]*

**3.P9.Q**
- Card: *Define `color_graph(Graph, Colors, Coloring)`: Coloring gives each node of Graph a colour from the list Colors, with no two neighbours the same colour. A colouring is a list of `(node, colour)` pairs. With the graph G from problem 8:*
```
?- color_graph(G, [red,blue,green], Coloring).
Coloring = [(1,red),(2,green),(3,blue),(4,red)] ;
Coloring = [(1,red),(2,blue),(3,green),(4,red)] ;
Coloring = [(1,blue),(2,green),(3,red),(4,blue)] ;
Coloring = [(1,blue),(2,red),(3,green),(4,blue)] ;
Coloring = [(1,green),(2,blue),(3,red),(4,green)] ;
Coloring = [(1,green),(2,red),(3,blue),(4,green)] ;
false.
?- color_graph(G, [red,blue], Coloring).
false.
```
  *Generate and test is enough; better, use the colours already given to a node's neighbours to prune its choices.*
  - VO: "Problem nine. Colour the nodes of the same graph from a list of colours, so that no two neighbours share a colour. With red, blue and green there are six colourings, in this order; with only red and blue, none. Start with generate and test, then prune using the neighbours' colours. Your turn." `<gap 4>`

*Animation, slide 3·P9-Q · Q: colouring a graph*
- R1 with the six shown colourings. R2 for 4 s.

**3.P9.W1: generate and test**
```
color_graph((Nodes, Edges), Colors, Coloring) :-
    assign(Nodes, Colors, Coloring), good(Edges, Coloring).

assign([], _, []).
assign([N|Ns], Colors, [(N,C)|Rest]) :-
    assign(Ns, Colors, Rest), member(C, Colors).

good([], _).
good([(N,Nbrs)|Es], Coloring) :-
    member((N,C), Coloring), differ(Nbrs, C, Coloring), good(Es, Coloring).

differ([], _, _).
differ([M|Ms], C, Coloring) :-
    member((M,D), Coloring), C \= D, differ(Ms, C, Coloring).
```
- **Generate:** `assign` gives every node a colour, all 3⁴ = 81 ways. **Test:** for each node, every neighbour's colour differs.
- **Why this order of answers:** `assign` colours the *rest* of the nodes before choosing `C`, so node 4 is chosen first and node 1 last; backtracking varies node 1 fastest. The answers come sorted by node 4's colour, then node 3's: exactly the six in the order shown. *(Grey: with `member` before the recursive call, the same six arrive in another order, starting `(1,red),(2,blue)`.)*
- Two colours: nodes 1, 2, 3 are all neighbours of each other, so **false.**
  - VO: "Generate: assign gives each node a colour from the list. Test: good checks every node against each of its neighbours. Notice that assign colours the rest of the nodes before it picks a colour for this one, so node four is chosen first and node one last, and on backtracking, node one changes fastest. That's what produces this exact order: red-green-blue-red first. Pick the colour before the recursive call and you'd get the same six in a different order. With two colours there's no answer: one, two and three are all neighbours of one another."

*Animation, slide 3·P9-W1 · W: generate and test*
- The code types in. Beside it, a 9 × 9 **grid of 81 tiny colourings** (*illustration*), each cell four small dots in node order, filling in generation order as the VO says "assign gives each node a colour".
- On "node four is chosen first and node one last" a small arrow under the graph's nodes runs 4 → 1; the grid's fill order makes node 1 the dot that changes from cell to cell.
- On "good checks every node" the test runs over the grid and the six valid cells light; the answer pane fills in their order. On "one, two and three are all neighbours" the triangle 1–2–3 is outlined on the graph and the two-colour query prints `false.`

**3.P9.W2: pruning while generating**
```
color_graph((Nodes, Edges), Colors, Coloring) :-
    assign(Nodes, Edges, Colors, Coloring).

assign([], _, _, []).
assign([N|Ns], Edges, Colors, [(N,C)|Rest]) :-
    assign(Ns, Edges, Colors, Rest),
    member((N, Nbrs), Edges),
    member(C, Colors),
    not((member(M, Nbrs), member((M, C), Rest))).
```
- Each colour is checked against the neighbours already coloured, as soon as it is chosen, so a bad partial colouring is dropped at once instead of being completed 81 ways. Same six answers, same order; two colours: `false.`
- Grey: graph colouring is NP-complete, so pruning helps in practice but can't remove the worst case.
  - VO: "Better: test while generating. When a node gets a colour, check it at once against the neighbours that are already coloured, and if one matches, reject it there. A bad start is dropped immediately, instead of being completed in every possible way. The answers are the same six, in the same order. It's faster in practice, but graph colouring is NP-complete, so no trick like this removes the worst case."
- **T:** *Move the test into the generator, and bad choices die young.*

*Animation, slide 3·P9-W2 · W: test while you generate*
- The pruning code types in. The 81-cell grid (callback to W1, named) returns.
- On "check it at once against the neighbours that are already coloured" whole bands of the grid whose shared start already fails are shut by **`venetianBlinds`** (its only use: choices pruned before they are completed); only the bands holding the six answers stay open.
- On "The answers are the same six, in the same order" the pane repeats them; the grey NP-complete line prints. R5 banner.

## 3.S1. Outro (~25 s)
- The nine problems in one line each: *invariant first, loop second · CPS moves the stack into closures · start with the identity · arguments first · patterns as constraints · clash or occurs · take it or leave it · generate, then test · test while you generate.*
  - VO: "That's nine. The invariant wrote the loop body for us. Continuations make every call a tail call, without removing work, and a CPS function starts with the identity. A conditional can't be an ordinary function when arguments are evaluated first. A pattern is a set of constraints; unification fails on a clash or a cycle. And Prolog's search, take it or leave it, generate and test, test while generating, found every answer in order."

*Animation, slide 3·S1 · Outro*
- The nine lessons arrive as a Prolog interaction (*illustration*): `?- lesson(L).`, then `L = 'invariant first, loop second' ;` and the rest, one answer per lesson as the VO says it, ending with `false.`

---

## Storyboard notes, Part 1: *Names, Cells and Frames* (2026-12-10)

The storyboard is `part1/storyboard/index.html`. It has 32 scenes in 7 chapters and 201 stills; each still is a frame of the video itself, one per narration cue plus each scene's end state.

| Estimate | Runtime | Basis |
|---|---|---|
| Script-based | 12:00 | Estimator rate of 14.3 characters a second, so it runs fast. |
| Real | about 12:35 | eleven_v4's measured 12.3 characters a second: 8,257 characters of narration, plus 13 pauses of 4 s, about 0.65 s per scene and 6 bumpers. |

The Remotion project is `part1/video/`, built from the *Logic Plus Control* kit (`node_modules` is an APFS clone). It is also the **series kit**: Parts 2 and 3 should be copied from it (see *Reusable components* below).

### Chapters

The bumpers and the chapter pill show a kicker: *Problem k of 5* for Chapters 1–5, and a ✓ with *Recap* for Chapter 6.

| Chapter | Contents |
|---|---|
| 0 | Intro |
| 1 | Toolkit A and Problem 1 |
| 2 | Toolkit B and Problem 2 |
| 3 | Problem 3 |
| 4 | Toolkit C and Problem 4 |
| 5 | Problem 5 |
| 6 | Recap |

To support the kickers, `script.mjs` exports TITLE, SLUG, CHAPTERS and KICKERS. `chrome.tsx`, `tools/stills.mjs` and `tools/meta.mjs` read them, so no tool hard-codes a title any more.

### Narration
- **Where it lives.** `video/src/script/p1.mjs`, with `{cue}` marks. Each of the 13 question scenes ends `{try} … <gap 4>`.
  - "Pause the video and try it." is said only on the first question. After that the cue is "Your turn." or "Try it.".
- **Tightened.** The outline's drafted voiceover was 8,961 characters, about 13.5 minutes at the real rate. It was cut to 8,257 characters. No point was dropped. The longest answers (S0407, S0209, S0504) lost their restatements, and their details are shown on screen instead.
- **Takeaway banners (R5) are shown, not read.** They land on the scene's last sentence. Reading all 19 would add about 1,300 characters, about 1:45.
- **Lexicon.** It is in the comment at the top of `script.mjs`:
  - `a[i]` is "a of i";
  - `*p` is "star p";
  - `add5` is "add five".

### Every value is computed
- **`video/src/model.ts`** holds small executable models:
  - `runP1(mode)`, which runs Problem 1's fragment under value, reference and name. It gives the store after each step and which cell `x := 0` wrote.
  - A tiny interpreter that runs nested procedures and functions under static or dynamic scope:
    - `showProgram(dynamic, rename)` gives 1 / 2, and 1 / 1 after the rename;
    - `mlG2(dynamic)` gives 1 / 2.
  - `frames(calls)`, which gives each frame's control and access links by the static-chain rule. It gives the recursion picture's links.
  - `adder(5).apply(3)`, which is 8.
  - `swapTrace`, which gives (5, 3) and the aliased run 6, 0, 0.
  - `reachable()`, for the collector picture.
- **`video/check/model-test.ts`** checks the models against `check/semantics_check.py` and `check/ml/answers.ml`: 17/17. Run it with `npx esbuild check/model-test.ts --bundle --platform=node | node`.
- **The C run.** The `7` printed by the C program comes from a run: `check/c/dangling.c` was recompiled with clang on 2026-12-10. It printed 7 with the same warning, and it is labelled *one run, on one machine*.
- **Code listings** match the outline character for character, ending with Problem 5's `swap`.

### Heavy effects, as placed (each once, one meaning)

| Effect | Scene | Meaning |
|---|---|---|
| `invert` | S0207 | The negative reply `val it = 2 : int` that dynamic scope would give. |
| `shadowsHighlights` | S0304 | adder's frame darkens; the pale gold `n = 5` slot stays lit. |
| `scanlines` | S0405 | The terminal that prints `$ ./a.out` and `7`. |
| `fractalNoise` | S0407 | The unreachable cell `c5` dissolves. |
| `turbulentDisplace` | S0504 | The proof column buckles on the last "zero", then settles beside the ✗. |

`shadowsHighlights` is four stacked passes of the one effect. A single pass barely changes the dark navy cards: (26,41,82) became (18,33,66). The frame now has a mid-tone fill and darkens about 35%.

### Changes from the per-slide animations

**Chapters 0–1**
- **S0101.**
  - The tiny store has `i = 1` beside `a[1] = 10`, because the by-name arrow has to run to `i` first.
  - The unbound `x` is a dashed empty slot.
  - The three-picture legend sits at the foot of the device column, not in the card's margin.
- **S0103.** The narration is reordered: "Here's a fragment that does it. Why does it work?" comes first, so the fragment is on screen when the box draws round `x := 0` on "assigns". The time ruler marks `p(a[i])`, `i := 2` and `x := 0`.
- **S0104.**
  - Each take also sets `i` to 2 before `x := 0`, as the code does.
  - The table fills one row per take, at that take's "zero", not all at once on "three different arrays". The snapshots go bold and the answer box lands on "three", and the banner comes 0.7 s later.

**Chapter 2**
- **S0201.**
  - The dynamic-scope sightline runs along a strip labelled *active bindings, newest first*: `x = 2` in p, then `x = 1` in main.
  - The frame stack is main, p, show. The control link runs from show to p, the access link from show to main.
- **S0203.**
  - The gold step from show's `x` runs in the blank band under show's line, out through the two gutter brackets (*show*, *program*) and up to `x := 1`. Drawn over the line, it looked like a strike-through.
  - The result chips sit under the program rather than beside `print(x)`.
- **S0205.** The coordinate tags (*illustration: (depth, offset)*) go on four names:
  - the global `x` and the `x` in `print(x)`, both `(1, 0)`;
  - p's renamed local, `(2, 0)`.
- **S0207.** An R4 answer box was added: *ML answers 1, not 2: ML is statically scoped*.

**Chapter 3**
- **S0302.**
  - The crossing arcs carry an *illustration* tag, and their ✗ is labelled *not a call*.
  - The stack's frames are named P, Q and R. R is the one that pops; the snipped arrow aims at it.
- **S0304.**
  - The W2 working is shown as four rows under the pane.
  - The line from the reply `8` to the clasped `n = 5` is routed round the rows.

**Chapter 4**
- **S0401.** The device acts on the cell row by row: it docks, it is given back (dashed, *dangling*), a garbage cell drifts away, and for *alias* a new cell replaces the freed one so the second arrow docks on a live cell. The four situations stay as icons along the bottom.
- **S0405.** g's frame is stamped into the released slot with a scale thump. The arrow `p` now ends on the 7.
- **S0407.**
  - The heap's edges come from `model.ts`: c1→c2, c1→c3, c2→c4, c3→c4, c5→c3. So c4 has two reachable referrers, which are the amber alias on "What's left is aliasing".
  - c5 points into the live heap but is unreachable, which is the cell the collector reclaims.

**Chapters 5–6**
- **S0502.** The eight labels clip onto the cell's edges in their four pairs:
  - `x`, `y` on the sides;
  - `*p`, `x` on the top corners;
  - `a[i]`, `a[j]` on the bottom corners;
  - `u.i`, `u.f` on the top and bottom.
- **S0504.**
  - `swap(a, b)` and `swap(a, a)` use the same cells.
  - The aliased trace line, *line 1: 6 · line 2: 0 · line 3: 0*, comes from `swapTrace`.
  - The ✗'s reason is *with an alias, a becomes 0*.
- **S0506.** The four nodes drop into array slots 0–3. `a[i]` and `a[j]` clip under slot 1, a callback to S0502's clipped labels.
- **S0601.** The execution arrow steps off the bottom 1.8 s after "And aliasing", still inside the narration.

### Reusable components (`video/src/series.tsx`; Parts 2–3 copy it unchanged)

**Question and answer elements**

| Component | Element | What it does |
|---|---|---|
| `QCard` | R1 | Deals in on `{q}`. Its `Seg[]` text prints until `{try}`. Segments can take a colour or underline on a cue, plus an inline glyph (`after`) and optional code. |
| `QScene` | R1 + R2 | A whole question slide: the card plus the countdown `Ring` at the top right. |
| `QStrip` | R3 | The question as a strip along the top of a work frame. `shrink` animates it down from the card's position on a problem's first work frame. |
| `Answer` | R4 | The green answer box, landing with a spring. |
| `Wrong` | R4 | A red ✗ with its one-line reason. |
| `Takeaway` | R5 | The *In plain words* banner, sliding up at y 948. |

**Toolkit and store pictures**

| Component | What it does |
|---|---|
| `Toolkit` (R6) | A teal card whose rows print on cues. Its device goes beside it, drawn by the scene. |
| `INK`, `Link` (R8) | Part 1's inks: value grey, reference blue, name violet; control link solid amber, access link dashed teal. |
| `Cell` | A store cell, with an optional address, a dashed outline when released, and its label below or to the left. |
| `FrameCard` | An activation record with slots; `released` greys it out. |

**Code and working**

| Component | What it does |
|---|---|
| `Listing` | A code card in `ml`, `pascal`, `c`, `prolog` or `plain`, with a per-line typewriter (`show`) and line highlights. |
| `Pane` | An interaction pane: `- ` ML prompts, `?- ` Prolog queries, `$ ` shell lines, and teal replies, each typing in from a cue. |
| `paintCode`, `codeX`, `codeY` | Syntax colouring, and the geometry for pointing at a token. |
| `Rows` | Working lines with grey reasons, to the right or below. |

**Helpers**

| Helper | What it does |
|---|---|
| `Fx` | Wraps HTML so a `@remotion/effects` effect can act on it. |
| `Illus` | The *illustration* tag. |
| `Lab`, `Mono` | Plain and monospace labels. |
| `Strike` | A line struck through a box. |
| `typedN`, `ez`, `lerp`, `clamp01` | Timing and interpolation helpers. |
| `L` | Layout constants: the strip, work area, banner and ring positions. |

**Elsewhere in the project**
- `scenes/thumb.tsx`: the series thumbnail. Change `SUB` and `CARD` for Parts 2 and 3.
- The KICKERS-aware `chrome.tsx`.
- `tools/stills.mjs` and `tools/meta.mjs`, which take the title and slug from the script.

**For Part 3:** `prolog.ts` was not carried over. Copy it from `products/logic-plus-control/video/src/prolog.ts`, as the outline's Appendix C plans.

### Pitfalls found
- **Toolkit rows didn't wrap.** An inline `span` with a `clip-path` inside a flex row stops the text wrapping. Clip a block with `minWidth: 0` instead.
- **`shadowsHighlights` is gentle.** On dark fills it is nearly invisible. Use a mid-tone fill and stacked passes.
- **The `Arrow` component's `bend` sign depends on the direction of travel.** A positive bend bulges to the left of the travel direction, so arcs drawn right to left need the opposite sign.
- **Stills don't show the chrome.** The `Board` composition leaves out the chapter pill and progress bar, so they appear only in the render.
- **The project has no `tsconfig.json`,** so nothing type-checks it. The model test is bundled with esbuild.

## Video notes, Part 1 (2026-12-10)

- **Video:** `part1/out/pause-and-trace-1.mp4`, 11:49 (709.5 s).
  - The file name comes from the kit's SLUG. The srt is `pause-and-trace-1.srt`.
  - The narration is 11:18 (678.3 s), including the 13 four-second countdowns.
  - Voice: eleven_v4, Clyde.
  - `deck/` holds `index.html`, retitled; `video.mp4`, a hard link to the MP4; `thumb.jpg`; and `chapters.js`, `video.json` and `captions.vtt`.
- **Chapters:**

  | Start | Chapter |
  |---|---|
  | 0:00 | Intro |
  | 0:20 | One fragment, three answers |
  | 2:04 | Static or dynamic scope |
  | 5:18 | When a frame must outlive its call |
  | 6:37 | What pointers break |
  | 9:09 | Two names for one cell |
  | 11:26 | Five problems, five lessons |

- **Real rate:** 13.18 characters per second: 8,254 spoken characters over 626.3 s of speech. That is faster than Logic Plus Control's 12.3, so the video runs shorter than the storyboard's 12:35 real estimate.
- **Speech-to-text fixes:** one, in S0207. "ML" was heard as "NL" three times, and "ML. x is one" ran together as "MLX". The script now says "M L", and "The same idea in M L. First, x is one." After regenerating, the transcript is correct. The checker still scores the scene 0.87 similar only because the script spells "M L" where the transcript writes "ML". The other 31 scenes passed first time.
- **Post-voicing fixes:** none. The stills were re-rendered "as voiced" (11:49), and all 32 end states were reviewed. In the MP4:
  - all 13 countdown frames show the ring alone over a still card;
  - all 32 end frames are correct;
  - the chapter pill reads, for example, *PROBLEM 2 OF 5 · STATIC OR DYNAMIC SCOPE*;
  - the five heavy-effect frames were checked.
- **Pitfalls:**
  - Inside a `while read … < file` loop, `npx remotion ffmpeg` swallows the loop's input and the loop stops after one pass. Give it `</dev/null`.
  - A frame grab from a 130 MB MP4 takes several seconds each while other renders are running.

---

## Storyboard notes, Part 2: *What Types Promise* (2026-12-10)

The storyboard is `part2/storyboard/index.html`: 38 scenes in 7 chapters, 209 stills, each a frame of the video itself (one per narration cue, plus each scene's end state).

**Running time**

| Estimate | Time | How it's computed |
|---|---|---|
| Script-based | 14:53 | The estimator's 14.3 characters a second, so it runs fast. |
| Real | about 15:35 | eleven_v4's measured 12.3 characters a second, applied to 10,238 characters of narration. Plus 17 pauses of 4 s, about 0.65 s per scene, and 6 bumpers. |

**The project.** The Remotion project is `part2/video/`, copied from the Part 1 series kit. `node_modules` is an APFS clone.
- **Unchanged from Part 1:** `series.tsx`, `kit.tsx`, `lib.tsx`, `chrome.tsx`, `timeline.mjs` and `tools/`.
- **New for this part:** `model.ts`, `script/p2.mjs` and `scenes/a–e.tsx`.
- **Edited for this part:** `script.mjs` (title, slug, chapters and kickers) and `scenes/thumb.tsx` (`SUB` and `CARD`).

### Chapters

| Chapter | Kicker | Content |
|---|---|---|
| 0 | | Intro |
| 1 | *Problem 1 of 5* | Toolkit D, then Problem 1, Type safety (4 cards) |
| 2 | *Problem 2 of 5* | When are two types the same? (3 cards) |
| 3 | *Problem 3 of 5* | Toolkit E, then Problem 3, Principal types (2 cards) |
| 4 | *Problem 4 of 5* | The type of `accumulate` (4 cards) |
| 5 | *Problem 5 of 5* | A list that holds anything (4 cards) |
| 6 | *Recap* | Recap |

### Narration
- **Where it lives.** The narration is in `video/src/script/p2.mjs`, with `{cue}` marks. Every question scene ends with `{try} … <gap 4>`.
  - "Pause the video and try it." is said on the first question only. The others use "Your turn." or "Try it."
- **Tightened by 5%.** The outline's drafted voiceover ran 10,831 characters, which is about 16.5 minutes with pauses at the real rate. It is now 10,238. No point was dropped; restatements were cut and shown on screen instead:
  - the function-application rule (S0103);
  - "by substituting for its type variables" (S0303);
  - the `typedef` sentence, shortened (S0206).
- **Takeaway banners (R5)** are shown, not read, as in Part 1. Each lands about 1–2 s after the scene's last cue.
- **Part numbers match the cards.** The outline's Problem 4 voiceover said "Parts two and three" and then "Part four", but the problem has four cards, so the card tags would read *part 2 of 4* and *part 3 of 4*. The voiceover now says "Part two" (S0403) and "Part three" (S0405).
- **S0506.** The narration gained "on a longer list, forty-two". The outline's second `sumints` run has its animation after the last narrated word, which the animation rules don't allow.
- **Lexicon.** It is in the comment at the top of `script.mjs`: `'a` is "tick a", `IBRSList` is "I B R S list", `1.0f` is "one point oh".

### Every value is computed
- **`video/src/model.ts`** is a small Standard ML front end, run on the same code strings that appear on screen (`SRC`):
  - **A parser** for the subset the code uses: `fun` with clauses, `fn`, `if`, `let`, tuples, lists, `::`, `@`, `^`, constructors, `datatype`, `type` and `val … : ty`.
  - **Hindley–Milner inference** with let-polymorphism, datatypes, an occurs check, and SML's rule that `+`, `-` and `>` default to `int`.
  - **An evaluator** for the same code.
  - **What it produces:**
    - every inferred type, the rejections and their reasons, and the syntax-tree node types (S0103);
    - the five declaration answers, including the occurs-check failure of (c);
    - `foo inc`, `bar` and its run;
    - `accumulate`'s type and its value laps 0, 2, 5;
    - the `reverse` trace;
    - the `reduce` build `v → f(a3, v) → … → f(a1, f(a2, f(a3, v)))`, evaluated with string-building `f`;
    - the subtraction check 2 / 2, and `sumints` giving 1 and 42;
    - the tuple type `string * int * bool`.
  - **`ledger()`** solves Problem 4's step equations with the unifier. It gives `(V -> E -> V) -> V -> E list -> V`, and after renaming the inferred type.
- **`video/check/model-test.ts`** checks the models against the expected types in `check/run_all.py` and the behaviour checks in `check/ml/answers.ml`, and checks that the recap's `datatype lesson` type-checks: 37/37 pass. Run it with `npx esbuild check/model-test.ts --bundle --platform=node | node`.
- **The C facts come from clang runs on 2026-12-10:**
  - `union.c` prints `1065353216`; its bits are computed by `floatBits`.
  - `equiv.c -DMIX` gives `error: assigning to 'struct point' from incompatible type 'struct complex'`.
  - `ibrs.c` with the tag test deleted compiles with no warning at default settings. One run printed `1444924297`; other runs gave other values, because the pointer's bits vary. It is labelled *one run on one machine; it varies with the addresses*.

### Heavy effects as placed (each once, with one meaning)

| Effect | Scene | Meaning |
|---|---|---|
| `pixelate` | S0105 | The glyph `1.0f` breaks into blocks. 32 squares then settle as the bits inside the union cell, and count up to `1065353216`. |
| `outline` | S0204 | Both type expressions, `a`'s expanded one and `b`'s, are stripped to hollow outlines: only the shape counts. |
| `contrast` | S0206 | Lifts the two parts lists apart once each gets its own hatched header. |
| `lensBlur` | S0303 | The three instances go soft, and `'a -> 'a` sharpens in the middle. |
| `emboss` | S0504 | Relief while each constructor is pressed into its token. |
| `glow` | S0506 | `Int 1` as the second clause catches it. |

`outline` and `lensBlur` each act on two elements of a single scene with a single meaning, as `tear` did in Logic Plus Control.

### Changes from the per-slide animations

**Intro and Problem 1**
- **S0001.** The chip at the end of the strip reads `: strip` and lands on "work through it". Nothing moves after it.
- **S0101.** The device's slots are labelled *needs int*. The tokens' own types (`int ✓`, `string ✗`) print under the slots once the tokens land.
- **S0103.**
  - The four bullets are on the left and the tree on the right.
  - `>`'s rule `int * int -> bool` shows for about a second before its type `bool ✓`.
  - At the `if` node the reason prints as `int ≠ string`.
- **S0105.** The 32 bits settle *inside* the union cell, which is the point: one cell, two readings. The sign, exponent and fraction labels go beneath it.
- **S0107.** An R4 answer box was added: *Yes. Strong is about whether a type error can go undetected, not when it is caught.* The Scheme pane notes *the exact message varies by system*.
- **S0109.**
  - The rejection lines are written from the checker's own reasons: *the branches have types int and string*, *f is applied to an int and to a bool*.
  - `f`'s single type slot holds `int -> ?` and `bool -> ?` stacked, both red.

**Problem 2**
- **S0202.**
  - The four-place code line is language-neutral: `x := e; p(y); if u = v then …; return w`.
  - Each `=?` badge has a caption: *assign, call, compare, return*.
  - The third spelling is shown with its declaration, `type vector = array [0..9] of integer`.
- **S0204.** The two parts lists are titled `a` and `b` and sit beside the code. The ticks land on "a and b are equivalent".
- **S0206.**
  - The unrolling chain prints the source declaration above it, tagged *illustration: a naive checker*. On "the comparison stops at the struct's name" it collapses to `link ⇒ ↑ struct cell ✓ stops at the name`.
  - The parts lists are captioned *parts lists, as before*.
  - The hatching and `contrast` come on "C's fix". The two-way arrow breaks on "Every struct declaration", and its label changes to *not the same type*.
  - The clang message prints under the C listing.

**Problem 3**
- **S0301.**
  - The ledger is a small ruled paper card tagged *illustration*. A crossed-out unknown gets its solution written above it in red.
  - Row 5's build from the right is computed by the evaluator. It runs on "from the right", one step every 11 frames.
- **S0303.** Instances are checked: the model confirms `val f : T -> T = id` is accepted for each instance and that `int -> bool` is not. Each substitution label is drawn at 40% of the way from the principal type to its instance.
- **S0305.**
  - The answers print in a column beside the five declarations.
  - The equation ledger for (a) and (b) is *the equation ledger, as before*, with unknowns `t1`–`t3` crossed out.
  - (c)'s rail shows `t : 'a list` and `h : 'a`. The model names the variable `'a`; the outline wrote `'b`.
  - The run's reply is `val it = [[2,3],[],[4]] : int list list`, with the type computed.

**Problem 4**
- **S0402.**
  - The ledger carries the four unknowns on its first line.
  - The model's `ledger()` solution in V and E prints under it, then retypes to `'a` and `'b` on "Rename".
  - The full type lands in the answer box.
- **S0404.**
  - Teal brackets under the big type label `f`, `v`, `k` and *the whole* on their phrases.
  - The value laps show the current string, `"ab"` then `"cde"`, above `'b` while the token's value goes 0 → 2 → 5.
  - The run and its reply `val it = 5 : int` are in a pane.
- **S0406.** The list and the accumulator sit side by side. The trace `[] → [1] → [2,1] → [3,2,1]` builds under them.
- **S0407.** The Toolkit strip at the card's foot is static and labelled *Toolkit*.
- **S0408.**
  - On "start from v" the build shows `v`. The three wraps come on "Through a three, a two, a one", one every 20 frames, and each element leaves the U-turn track as it is used.
  - The little function line is shown with `h` and `r` crossing on "swap them".
  - The subtraction check is an ML pane plus the line *1 - (2 - (3 - 0)) = 2; the original reduce also gives 2*.

**Problem 5 and the recap**
- **S0502.**
  - The variant `(node 5 (leaf 1) (leaf 2))` is shown on "A tree node", beside the record.
  - The run-time failure is a Scheme pane noting *only when it runs; the exact message varies by system*.
  - The ML tuple's type chip `string * int * bool` is computed. `datatype tree = …` prints small under it.
- **S0504.**
  - `emboss` acts on each token for about 1.3 s while its constructor is pressed in. The raised lettering then stays as a CSS relief.
  - The recalled tokens in S0506 and S0508 use that same CSS look, with no effect.
  - The docked chip reads `item list`, which is the computed type of `example`. No SML reply line is shown, because an SML system may print the annotation's name `IBRSList` instead.
- **S0506.**
  - The example list slides through a dashed window under the clauses: clause 2 lights for `Int 1`, clause 3 for each of the others, and the token in the window dims.
  - The longer list (7 items, smaller) runs through on "forty-two" while the counter counts up to 42.
- **S0508.**
  - The link between `if (p->tag == INT)` and `u.i` is drawn *under* line 10, so it doesn't cross line 9.
  - On "delete the test" the link snaps red and the test is struck through. A badge reads *compiled · 0 warnings*, and the red sum shows the clang run's value.
  - The ML token `Int n` is captioned *the embossed token, as before*, with the computed `n : int`.
  - The answer box is short: *Yes, ML's is safer: the constructor is the tag, and the only way to the int is to match `Int`.*
- **S0601.** The reply after the declaration is written `datatype lesson = …` with a blue chip `lesson`, as the outline has it. A real SML system's reply line isn't shown, since systems differ in how they list the constructors.

### Corrections to the outline
- **Part numbers in Problem 4's voiceover** (see Narration).
- **S0305 (c)'s type variable.** The model names it `'a`, not the outline's `'b`.
- **No errors in the problem set itself** were found in Part 2.

### Pitfalls found
- **Running the model test while stills render.** It took more than 2 minutes, just from CPU contention; it is not a hang.
- **`emboss` is a relief texture of dashes, not lettering.** It reads as a pressed surface only while it fades. Keep it brief, and use CSS text-shadow for the lasting raised look.
- **`outline({outlineOnly: true})` on 36 px mono text** comes out bold and blobby at `width: 3`. `width: 2` is the most that stays legible.
- **`codeY`/`codeX`** are the reliable way to aim arrows at tokens in a `Listing`. Arcs drawn above a line cross the line before it; drawing below is safer when the next line is short.

## Video notes, Part 2 (2026-12-10)

- **The video.** `part2/out/pause-and-trace-2.mp4`, 14:35.88 long: 1920×1080 at 30 fps, H.264 with AAC audio, 163 MB.
  - Sidecars: `out/pause-and-trace-2.srt` (271 cues), `out/chapters.txt` and `out/thumbnail.png`.
  - Deck: `part2/deck/` holds `index.html` (title *Pause and Trace: What Types Promise*), `chapters.js`, `video.json`, `captions.vtt`, `thumb.jpg`, and `video.mp4` as a hard link to the MP4.
- **Narration.** eleven_v4 with the Clyde voice, all 38 scenes. It is 840.7 s (14:01) including the 17 four-second pauses, so 772.7 s of speech. That puts the real rate at **13.25 characters a second** (10,238 characters), faster than Part 1's planning figure of 12.3. The storyboard's 15:35 estimate was therefore about 1 minute long.
- **Chapters.**

  | Start | Chapter |
  |---|---|
  | 0:00 | Intro |
  | 0:20 | Type safety |
  | 3:56 | When are two types the same? |
  | 6:02 | Principal types, five declarations |
  | 8:26 | The type of accumulate |
  | 11:07 | A list that holds anything |
  | 14:15 | Five problems, five lessons |

- **STT check.** It used `stt-cache-pause-and-trace-p2.json`: 38 scenes checked, 2 flagged, both false alarms, so no fixes were needed.
  - S0408's repeated "a a" is just "a three, a two".
  - S0504 scored 0.887 only because the transcript normalises spelling: "data type", "str", "1", "3.14".
- **After voicing.** No fixes were needed. I restilled the storyboard with the real timing and checked every scene's end state.
  - The tightest scenes still finish inside their narration:
    - S0406's reverse hops are about 0.9 s apart, each hop taking 0.53 s.
    - S0506's longer list counts to 42 by 12.3 s of a 12.7 s scene.
    - S0601's reply lands at 14.3 s of 16.2 s.
- **MP4 check.** I grabbed frames with `npx remotion ffmpeg` at the times `when.mjs` gives and montaged them:
  - all 17 countdowns, 2 s into each pause: only the card and the ring, showing 3 or 4;
  - all 38 end frames;
  - mid-effect frames for `pixelate`, `outline`, `contrast`, `lensBlur`, `emboss` and `glow`.

  All were correct.
- **Pitfalls.**
  - In zsh, `$q:try` applies the `:t` (tail) modifier and produces `S0507ry`. Write `${q}:try` when building `when.mjs` specs.
  - `npx remotion ffmpeg -i file` with no output reads the whole file, which takes more than 2 minutes on a loaded machine. `-ss` before `-i` makes the frame grabs fast.

---

## Storyboard notes, Part 3: *Loops, Continuations and Search* (2026-12-10)

The storyboard is `part3/storyboard/index.html`: 38 scenes in 11 chapters, with 235 stills. Each still is a frame of the video itself: one per narration cue, plus each scene's end state.

| Estimate | Running time |
|---|---|
| Script-based, at 14.3 characters a second (runs fast) | 16:55 |
| Real, at eleven_v4's measured 12.3 characters a second | about 17:50 |

The real estimate is made up of:
- 11,971 characters of narration, about 16:13;
- 14 pauses of 4 s;
- about 0.65 s per scene;
- 10 bumpers.

The Remotion project is `part3/video/`, copied from the Part 1 series kit. Its `node_modules` is an APFS clone. `src/series.tsx` is unchanged from Part 1.

### Chapters
The bumpers and the pill show *Problem k of 9*, then ✓ *Recap*.

| Chapter | Contents |
|---|---|
| 0 | Intro |
| 1 | Toolkit F, Problem 1 |
| 2 | Toolkit G, Problem 2 |
| 3 | Problem 3 |
| 4 | Problem 4 |
| 5 | Toolkit H, Problem 5 |
| 6 | Problem 6 |
| 7 | Toolkit I, Problem 7 |
| 8 | Problem 8 |
| 9 | Problem 9 |
| 10 | Recap |

Each Toolkit card opens the chapter of the first problem that needs it, as in Part 1.

### Narration
- **Where it lives.** `video/src/script/p3a.mjs` and `p3b.mjs`, with `{cue}` marks. Each of the 14 question scenes ends `{try} … <gap 4>`.
  - "Pause the video and try it" is said only on the first question. The other cues are "Your turn." or "Try it.".
- **Takeaway banners (R5) are shown, not read**, as in Part 1.
- **Length.** The outline's narration, as drafted, was 12,313 characters, about 18:30 at the real rate with pauses and gaps. It was tightened to 11,971. No point was dropped. The cuts were:
  - Toolkit G's wording;
  - Problem 1's question;
  - S0105's opening sentence;
  - S0206's "that's quadratic";
  - S0402's last two sentences;
  - the restatement in S0602;
  - S0802's test sentence;
  - wording in S0902 and S0903.
  
  At about 17:50 the part is near the outline's ~17 min and well under the 22-minute split threshold in Appendix D.1.
- **Lexicon.** The comment at the top of `script.mjs` lists the spoken forms: "the CPS append", "sumtree C P S", "s l / s r", "is-even-length", "adds-to", "N P complete". "fn" is never spoken.

### Every value is computed
- **`video/src/prolog.ts`** is the Logic Plus Control engine (`ask`, `trace`), with Part 3's programs taken from `check/prolog_check.py` character for character: `LIB`, `EVEN`, `ADDSTO`, `CLIQUE`, `COLOR1`, `COLOR2` and `G`. Every Prolog answer, candidate and `false.` on screen comes from it:
  - the XV.1 pattern unifications;
  - `isEvenLength` on its five arguments;
  - `addsto`'s four answers, then `false.`;
  - the six size-2 candidates from `sublist` and which pass `connected`;
  - `clique` for K = 2, 3, 4, `[1,2,3]` and `[2,1,3]`;
  - all 81 colourings from `assign` in generation order, and which pass `good`;
  - both colouring programs on 3 and 2 colours;
  - the forward-order variant (it starts `(1,red),(2,blue)`);
  - Toolkit I's `p(X), X > 1`;
  - the recap's `lesson(L)`.
  
  The Problem 8 and 9 question cards print their example replies from the engine too.
- **`video/src/model.ts`:**

  | Model | What it gives |
  |---|---|
  | `loopTrace` | Problem 1's loop, with the invariant and variant asserted on every pass. The `f(3,5)` trace is `(3,5,1,0) (2,4,1,3) (2,2,2,3) (2,1,4,3) (1,0,4,11)`. |
  | `cpsCosts` | Instrumented CPS reverse and `rev`. For n = 10: 55 cons cells and 55 closures, against 10 and 0. |
  | `appendBrigade` | `append [1,2] [3]` in CPS. The values handed along are `[3]`, `[2,3]`, `[1,2,3]`. |
  | `fibc` | The corrected definition: `fib 10 = 89`. It agrees with plain fib on 0–15; JavaScript's stack limits the range. |
  | `sumtreeCps` | Records the to-do list (continuations made and called) on the example tree. Both versions give 10. |
  | `eagerFactCalls` | `fact 2` with an eager `cond`: calls 2, 1, 0, −1, −2, … until the stack runs out. The thunk fix gives `fact 2 = 2`. |
  | `unify` | A port of `check/mgu.py`, with the occurs check. It logs its steps; Problem 6's column 1 prints that log. Results: XVI.1's mgu and instances; XVI.2 a clash of `g(a)` with `h(a)`; XVI.3 and XV.2 fail the occurs check. |
  | `PRUNE` | For each of the 81 cells, the depth at which the pruned generator rejects it. The survivors are checked to be exactly COLOR2's six answers, in order. |

- **`video/check/model-test.ts`** checks all of these against the results `check/semantics_check.py`, `mgu.py`, `prolog_check.py` and `ml/answers.ml` assert: 40/40. Run it with `npx esbuild check/model-test.ts --bundle --platform=node | node`.
- **Code listings** are the outline's checked code character for character: the loop program, appendc/reversec, fibc, rev, sumtree, sumtree_cps, cond/fact, and the four Prolog programs.

### Heavy effects, as placed (each once, one meaning)

| Effect | Scene | Meaning |
|---|---|---|
| `longShadows` | S0206 | The 55 closure blocks cast long shadows: the hidden cost the heap carries. `rev`'s row casts none. |
| `roughenEdges` | S0402 | The far end of the chain of `cond` boxes frays, ending in *stack exhausted*. |
| `blur` | S0503 | The three `_` slots of `[_,_,_]`: anything goes. |
| `linearProgressiveBlur` | S0505 | `f(f(f(…` trails off: a term that never ends. |
| `lines` | S0802 | The ruled sheet of sublist's candidates. |
| `venetianBlinds` | S0903 | Pruned bands of the 81-cell grid shut: a whole row, then bands of three, then single cells, by the depth at which the partial colouring fails. |

- **`longShadows`.** A dark shadow on the navy background barely shows, so the blocks sit on a mid-tone heap panel that is outside the effect, and the shadow falls on it.
- **`lines`.** The pattern is masked to a cream sheet: 2 px rules every 52 px.

### Changes from the per-slide animations

**Chapters 0–1**
- **S0001.** The two halves are labelled *by hand* and *left to Prolog*. The four-step strip is four pills joined by `;`, as statements in sequence; Part 1 used memory cells.
- **S0101.** The rule bar's conclusion assembles in three pieces: `{ P }` (its P travels down from the premise), ` while E do S `, and `{ P and not E }`.
- **S0103.** The start and the exit are two copies of the invariant, one above the other.
  - On the start copy, `1` and `0` drop from the assignment line into x and y.
  - On the exit copy, `f(v, w)` greys, becomes `0`, and the left side collapses onto `y`.
- **S0104.** The derivation line `f(v, w) = f(v, w/2) · v` (and the odd one) is written under each column's rewrite. The ghost of the old `v` is a dashed box with an *old v* tag over `y := y + v * x`.
- **S0105.**
  - The trace table labels each pass with the `w` it tested (*5 odd*, *4 even*, …).
  - The listing lights the branch each pass takes.
  - The assertions are grey italics drawn over the listing, because `paintCode` doesn't dim Pascal braces and `series.tsx` stays unchanged.

**Chapter 2**
- **S0201.** The demo's folded form is shown as `appendc l1 l2 (fn r => k (x :: r))`. The identity slides into a dashed `k` slot in `append l1 l2 = appendc l1 l2 _`.
- **S0203.** The append narration is reordered: the continuation first, then "when the list runs out, call k on l". The figures join before the value is handed down them, as the animation needs.
  - The figures carry `2 :: _` and `1 :: _`. A figure steps aside once it has passed its value on.
  - *k called last* and *tail call ✓* tags mark the listing on "Now every call is a tail call".
- **S0204.** Added the spoken "Fib of ten comes out eighty-nine" for the R4 box.
- **S0206.** The R4 box says only *rev is more efficient*; the narration gives the reason.

**Chapters 3–4**
- **S0302.** The column of unfinished sums comes from a walk of the plain recursion on the example tree. It shows four snapshots, up to node 4's `4 + □ + sumtree r` under `2 + 0 + □`. The hole is drawn as a box, not the `□` glyph.
- **S0304.**
  - The two kinds of entry are listed under the code as the narration names them.
  - The run over the tree (16 events: entries added, then ticked with their values) plays from "Left first, then right" to the end of the scene.
  - The node being worked on lights gold; finished nodes turn green.
- **S0306.** The returning to-do entry first reads *the first continuation: ?*. It changes to *nothing left: return it*, then turns into `fn x => x`.
- **S0402.** The chain is computed from `eagerFactCalls`. The `if` panel shows `if 0 = 0`, with its *then 1* open and its *else 0 * fact ~1* hatched shut. The fix is a listing titled *the fix: delay the branches*, with `fact 2 = 2` from the model.

**Chapters 5–6**
- **S0501.** The two trees, `f(X, b)` and `f(a, Y)`, use the mgu the model computes.
- **S0503.**
  - Every example's ✓ or ✗ comes from the engine.
  - (a) also shows `[]` ✓ and `[a]` ✗.
  - The tail slot of (c) is drawn soft with a dashed border, not with a second effect.
  - `Z = c` is printed from the engine's answer.
- **S0507.** The two clause heads are shapes at the end of three lanes. Lane 1's `[]` slides into the `[]` head. A results pane runs all five arguments, including `[a,b,c,d]` (true), from the engine.
- **S0602.** Column 1's equation is set on two lines. The cycle's thumbnail is a static row of `g(` (Y = g(g(Y))), labelled *as with f(X) = X: a term that never ends*. The effect isn't re-run.

**Chapters 7–8**
- **S0701.** The demo program is `p(1). p(2). p(3).` with `?- p(X), X > 1.` On "backs up", the pin moves from `p(1)` (X = 1 fails) to `p(2)`.
- **S0703.** Before the answers, one take of tile 1 demonstrates the choice. For each answer, the take/skip path replays from its cue.
- **S0801, S0802.** The out-of-order example uses K = 3, as Appendix A.2.5 requires. S0802's answers pane is small (18 px), to fit above the banner.

**Chapters 9–10**
- **S0902.** Each of the 81 cells shows four dots in node order (1 top left … 4 bottom right, the same places as in the small graph). The six answers print on "That gives this exact order", not on "good checks every node"; the test's lighting happens on "good".
- **S1001.** The lessons come from a `lesson/1` program run on the engine, ending with `false.`

### Source and outline errors
These are handled as the outline says:
- **`fib`:** pointed out openly, then fixed.
- **XVII's missing `[3,2]`:** the card shows three answers and `…`; the work shows four, then `false.`, with the note.
- **XVIII's query:** uses K = 3.
- **XIX's answer order:** matches the generate-and-test program as checked.
- **`isEvenLength`:** used throughout.
- **"palate":** said as *colours*.

I found no new errors.

### Pitfalls found
- **`Listing` strips a leading or trailing line that is blank.** A blank placeholder line at the start or end shifts every line. Use `'​'`, which `\s` doesn't match, as a placeholder.
- **JavaScript has no tail calls,** so CPS fib overflows Node's stack around n = 20. The model checks 0–15.
- **`longShadows` needs a lighter surface** under the shapes to show on this palette.
- **`venetianBlinds` on many scattered bands** is cheapest as one `Fx` per depth, holding only the shutter rectangles.

## Video notes, Part 3 (2026-12-10)

The final video is `part3/out/pause-and-trace-3.mp4`: 16:45, 1920×1080, 30 fps, with AAC audio.
- **Narration:** eleven_v4 with the Clyde voice, 16:04 across 38 scenes. The voice ran at about 12.4 characters a second (11,971 characters in 964 s), close to the 12.3 assumed.
- **Sidecars:**
  - `out/chapters.txt`;
  - `out/pause-and-trace-3.srt` (310 cues);
  - `out/thumbnail.png`;
  - `deck/`: index.html titled *Pause and Trace: Loops, Continuations and Search*, chapters.js, video.json, captions.vtt, thumb.jpg, and video.mp4 as a hard link.

| Starts | Chapter |
|---|---|
| 0:00 | Intro |
| 0:32 | A loop from an invariant |
| 3:11 | Tail calls by continuations |
| 6:04 | Summing a tree with a continuation |
| 7:51 | A conditional that isn't one |
| 8:52 | What a pattern demands |
| 11:18 | Three unification problems |
| 12:22 | Subsets that add up |
| 13:42 | Cliques by generate and test |
| 14:42 | Colouring a graph |
| 16:11 | Nine problems, nine lessons |

### Checks
- **STT check.** It flagged 3 of 38 scenes, at similarity 0.84–0.89; all three are false alarms, so no fixes were needed:
  - S0105: the transcriber wrote the numbers as digits;
  - S0303: it wrote "sumtree C P S" as `sum_tree_cps`;
  - S0901: US spellings of colour.
- **After voicing.** The storyboard was restilled with the real timing; it now reads "16:45 as voiced". Every scene's end state is still right, so no post-voicing fixes were needed.
- **The MP4.** I checked frames from the render itself:
  - all 14 countdowns: the ring is the only thing moving, and nothing shows the answer;
  - all 38 end frames;
  - mid-effect frames for longShadows, roughenEdges, blur, linearProgressiveBlur, lines and venetianBlinds.

### Pitfalls
- One stills run failed partway: the bundle's temp folder disappeared (a 404 on index.html), presumably while other renders were running. Rerunning the missing scenes fixed it.
- Rendered with `--concurrency=3` on a busy machine; it finished on the first try.

---

## Appendix A: Checks, and corrections

### A.1 Machine checks (`check/run_all.py`: 133/133 pass)
No SML or Prolog system is installed, and none was installed. Each kind of answer was checked with the closest available tool:

| Check file | What it runs | Result |
|---|---|---|
| `check/prolog_check.py` | The mini Prolog from Logic Plus Control (leftmost goal, first clause, depth-first, cut; no occurs check), with `member/2`, `length/2` and `not/1` defined as SWI has them built in. XV.1's eleven unifications ([] vs [a], [_,_,_] vs [a\|T] ⇒ T = [_1,_2], [X,Y,X\|_] vs [f(Z),b,f(c)] ⇒ Z = c, …); XV.3 on [], [1,[2]], 1, [1,2,3], [a,b,c,d]; XVII's full answer list; XVIII's five queries (+ the size-3 `[2,1,3]`); XIX's two programs on 3 and 2 colours, compared with the six answers *in the shown order*. | 27/27 |
| `check/mgu.py` | A unification algorithm **with** the occurs check: XV.2 and XVI 1–3, with the mgu and the common instances. | 4/4 |
| `check/semantics_check.py` | Python models: problem I's fragment under value, reference and name (10 20 / 0 20 / 10 0); IV.1 under static and dynamic scope (1 / 2); VII.2's swap on (3, 5) and on (a, a) (⇒ 0); VIII's loop for all v0 ≤ 24, w0 ≤ 59 against the recursive f, the invariant and the variant asserted on every pass, the f(3,5) trace, and the slip of updating v before y; IX's CPS reverse and rev instrumented to count conses and closures (n(n+1)/2 and n + n(n−1)/2, vs n and 0); XIV's eager `cond` (fact 2 calls fact 1, 0, −1, −2, …) and the thunk fix. | 17/17 |
| `check/ml/answers.ml` | OCaml translations of every ML answer, run: XI's (a), (b), (d), (e); XII's `reverse` and `reduce` (against `reduce`'s own definition, for 3 functions × 4 lists, plus strings); IX's `appendc`, `reversec`, `fibc` (fib 0–20 against the corrected definition), `rev`; X's `sumtree` / `sumtree_cps` (= 10); XIII's `sumints` (= 1, and 42); IV.3's `g 2` (= 1); V.2's `add5 3` (= 8); the `accumulate` size example (= 5), `reduce` with subtraction (= 2), `fib 10` (= 89). | 61/61 |
| `ocamlc -i answers.ml` | The inferred types, compared with the SML types this outline states (OCaml's spelling is the same for these). | 15/15 |
| `check/ml/reject_*.ml`, `cond.ml`, `accept_let.ml` | XI(c) rejected (*'a occurs inside 'a list*); II.4's `if true then 1 else "one"` and `(fn f => (f 1, f true)) (fn x => x)` rejected, the `let` version accepted as `int * bool`; XIV's `fact 2` with `cond` ends in a stack overflow. | 5/5 |
| `check/c/*.c` (clang) | II.2's union prints 1065353216; VI.2's dangling pointer draws *address of stack memory … returned* and printed 7 on this machine; XIII.4's tagged list sums to 1, and the version without the tag test compiles with `-Wall` silently and gives a different sum; III.3's `typedef` synonyms mix while `p = z` between two structs is rejected (*incompatible type 'struct complex'*). | 4/4 |

Translation caveats (OCaml for SML): `fun … | …` became `let rec … = function …`; `~1` is `-1`; `real` is `float`; OCaml's error texts differ from SML's, and no SML system was run, so the cards never quote an error message: a rejection is shown as a grey comment saying why (*rejected: the two branches have different types*). The Scheme reply in 2.P1.W3 was not run either; it is shown as a comment, with *the exact message varies by system*. The dangling-pointer output 7 is undefined behaviour, labelled *on one machine*.

### A.2 Errors and slips in the problem set, and how the video handles them
1. **IX's `fib` never terminates** (`fib n = (fib n) + (fib (n-1))` calls itself on n). Kept on the question card as given; the answer points it out as its first step and uses `fib (n-1) + fib (n-2)` (3.P2.W2). Openly, because a solver would hit it.
2. **XVII's interaction omits a valid answer.** The spec ("an order-preserving subset … whose elements add up to the integer") admits `[3,2]` (3, then the last 2), and every program meeting it finds it: the natural take-or-skip program gives `[1,2,2]`, `[1,4]`, `[2,3]`, `[3,2]`, in that order, then `false.`. No program meeting the description reproduces the shown three-answer list (the three shown are exactly the non-decreasing ones). The card shows the first three answers followed by `…`; the answer shows all four and says why (3.P7.W).
3. **XV.3 names the predicate twice**, `isEvenList` in the instruction and `isEvenLength` in the examples. The video uses `isEvenLength` throughout, silently.
4. **XIII names the type twice**, `IBRSList` and later `IRBSList`. The video uses `IBRSList` throughout, silently.
5. **XVIII's out-of-order query uses K = 4** (`clique(G, 4, [2,1,3])`), so it fails because of the length, not the order. The card uses K = 3, which fails for the reason intended; both were run (`false.` either way).
6. **XI(e) says "parts 1 and 4"** for the declarations labelled (a) and (d). The card says *inc from (a), foo from (d)*.
7. **"palate" for "palette"** (XIX): the card says *colours*.
8. **XII.5 points to a definition elsewhere** ("the reduce function on page 352"). The definition (Sethi, *Programming Languages*, 2nd ed., Fig. 9.4, p. 352: `fun reduce f nil v = v | reduce f (a::y) v = f(a, reduce f y v)`) is put on Toolkit card E, row 5.
9. **XVII's query lacks its final full stop**, and XVIII/XIX mix SWI replies (`false.`, `true`) with XVII's Edinburgh `no`. All replies are shown in SWI style (Appendix D.4).
10. **VIII refers to "the simple statement language"**, **IX/X to "the continuation passing style transformation"** defined elsewhere: both are on Toolkit cards F and G, in the style of the statement language with `{P} S {Q}` assertions and the while rule used in Sethi Ch. 3.

### A.3 Points to keep straight when building
- Problem I depends on the *order* inside `p`: `i := 2` must come before `x := 0`. Reversing it makes reference and name agree.
- In VIII's odd branch, `y := y + v * x` must come **before** `v := v - 1` (the checked slip gives 6 instead of 11 for f(3,5)).
- f(3,5) = **11**, not the 22 one might guess; four passes.
- The CPS `reverse` counts are for the definition *as transformed here* (`appendc r [x] k`): n(n+1)/2 conses include the n one-element lists `[x]`.
- The colouring order depends on `assign` recursing **before** `member`; keep the code on screen exactly as checked.

---

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `'a`, `'b` | tick a, tick b | "tick a" (or "alpha" consistently; test both, pick one for the whole series) |
| `a[i]` | a of i | "a of i" |
| `p↑`, `*p` | p's target / star p | "what p points to", "star p" |
| `&x` | address of x | "the address of x" |
| `x := e` | x gets e | "x gets e" / "x becomes e" |
| `<>`, `≠` | not equal | "not equal to" |
| `div`, `mod` | div, mod | "halved" where it's `w div 2` |
| `IBRSList` | I B R S list | "I B R S list" |
| `sumtree_cps` | sumtree C P S | "sumtree C P S" |
| `appendc`, `reversec`, `fibc` | append C, … | "append C" |
| `fn x => …` | fun x to … | "a function of x that…" (never "fn") |
| `::` | cons | "cons", or "put on the front" |
| `[H|T]` | H bar T | "head H, tail T" |
| `_` | underscore | "underscore" |
| `\=` | doesn't unify with | "doesn't unify with" |
| `f(X)` | f of X | "f of X" |
| `X ↦ g(a)` | X goes to g of a | "X goes to g of a" |
| `~1` | minus one | "minus one" |
| Scheme | skeem | "Scheme" |
| `cadr` | KAD-er | "cadder", only if spoken; prefer "the second element" |
| Racket | — | not spoken |
| NP-complete | N P complete | "N P complete" |

---

## Appendix C: Build plan
- **Kit:** a Remotion project per part, `products/pause-and-trace/partN/video`, copied from the most recent kit (Logic Plus Control) with its `prolog.ts` engine (for Part 3's Prolog runs) and the countdown ring.
- **Computed on screen:** Part 3's Prolog answers and candidate lists from the TS port of the checker (`prolog.ts` gains `length/2`, `not/1`, `member/2` in the program text, as here); Part 3's loop trace and CPS counts computed in the scene from the same rules as `semantics_check.py`; Part 1's three-mechanism table from a small TS model of problem I. Nothing typed by hand that a model can compute.
- **Pauses:** `<gap 4>` after each question card's VO; check every countdown in each rendered MP4 (a known failure in earlier builds).
- **Voice:** Clyde; `eleven_multilingual_v2` for drafts, `eleven_v4` for the final. Narration rates measured lately run 12.3–13.6 characters per second, slower than the estimator's 14.3; budget for it.
- **Order of work:** part outlines get their animation content next (per slide, devices not repeated across the series or earlier videos), then storyboards, then videos.

---

## Appendix D: Decisions
1. **Three parts.** Grouped by idea, the problems fall into storage (I, IV–VII), types (II, III, XI–XIII), control (VIII–X, XIV) and logic programming (XV–XIX). As drafted, the last two would make parts of only ~9 and ~8 minutes, so they share Part 3 under one theme, control: first managed by hand (invariants, continuations, evaluation order), then left to Prolog's search. Part 3's two halves have their own Toolkit cards (F–G, H–I), so it can still be split at problem 5 into two standalone videos if its narration grows past ~22 minutes in the storyboard. XIII (mixed lists) joins the types part rather than the ML-control part because its questions are about type checking and C's type safety.
2. **Order inside parts** follows dependencies, not the set: in Part 1, parameter passing (I) comes first because aliasing (VII) and pointers (VI) build on locations; scope (IV) comes before stack allocation (V) because V needs frames and links. In Part 2, safety and equivalence (II, III) come before ML inference (XI, XII), and XIII last because it uses datatypes and C together.
3. **One pause per question card**, so most sub-questions get their own pause (44 pauses in all); short items of one kind share a card (XI.2's five declarations, XV.1's three patterns, XVI's three equation sets).
4. **Prolog replies in SWI style** (`X = … ;`, `false.`, `true.`) everywhere, the style of current Prolog systems, even where a question card's original used Edinburgh `no`.
5. **SML on screen, OCaml only in the checks.** The cards and answers are SML; Appendix A.1 records the translation.
6. **Model answers for explanation questions** are capped at 3–5 short rows plus one example; extra points are grey asides, not narration.
7. **II.3's "strongly typed"** is defined as *no type error goes undetected* (Toolkit D). Under the stricter textbook wording, *a type system is strong if it accepts only safe programs*, the answer is the same once a run that stops with a type error is counted as safe; the narration states the definition used and doesn't argue definitions.
8. **The `fib` slip is pointed out on screen** (A.2.1), but the `addsto` and `clique` problems are presented as solvable specs, with the missing answer explained (A.2.2) and the wrong K fixed silently (A.2.5).

---

## Appendix E: Coverage (every problem and sub-part)

| Source | Part · problem | Cards / pauses |
|---|---|---|
| I (fragment for value / reference / name, explanation) | 1 · 1 | 1 |
| II.1 type safety, checking and how it works | 2 · 1, Q1 | 1 |
| II.2 is C type safe | 2 · 1, Q2 | 1 |
| II.3 static vs dynamic; dynamic and strong | 2 · 1, Q3 | 1 |
| II.4 ML program rejected but safe | 2 · 1, Q4 | 1 |
| III.1 why equivalence | 2 · 2, Q1 | 1 |
| III.2 structural equivalence | 2 · 2, Q2 | 1 |
| III.3 problems and a C-style fix | 2 · 2, Q3 | 1 |
| IV.1 static vs dynamic, example | 1 · 2, Q1 | 1 |
| IV.2 why static is better | 1 · 2, Q2 | 1 |
| IV.3 ML is static, with a program | 1 · 2, Q3 | 1 |
| IV.4 access and control links | 1 · 2, Q4 | 1 |
| V.1 assumptions behind stack allocation | 1 · 3, Q1 | 1 |
| V.2 ML fragment that breaks them | 1 · 3, Q2 | 1 |
| VI.1 pointer problems in Pascal and C | 1 · 4, Q1 | 1 |
| VI.2 C pointer into a released frame | 1 · 4, Q2 | 1 |
| VI.3 why not in Java, ML, Prolog | 1 · 4, Q3 | 1 |
| VII.1 how aliasing arises | 1 · 5, Q1 | 1 |
| VII.2 why it hurts reasoning, example | 1 · 5, Q2 | 1 |
| VII.3 a capability lost without aliasing | 1 · 5, Q3 | 1 |
| VIII loop from the invariant: program, assertions, result variable, termination | 3 · 1 | 1 |
| IX transform append, reverse, fib | 3 · 2, Q1 | 1 |
| IX contrast with `rev`, efficiency | 3 · 2, Q2 | 1 |
| X.1 tail recursion, why not `sumtree` | 3 · 3, Q1 | 1 |
| X.2 `sumtree_cps` | 3 · 3, Q2 | 1 |
| X.3 initial continuation | 3 · 3, Q3 | 1 |
| XI.1 principal type scheme | 2 · 3, Q1 | 1 |
| XI.2 (a)–(e) | 2 · 3, Q2 | 1 |
| XII.1 type of `accumulate`, steps | 2 · 4, Q1 | 1 |
| XII.2 constraints on f, v, k; XII.3 type of the expression | 2 · 4, Q2 | 1 |
| XII.4 `reverse` | 2 · 4, Q3 | 1 |
| XII.5 `reduce` | 2 · 4, Q4 | 1 |
| XIII.1 Scheme's mixed lists as necessity | 2 · 5, Q1 | 1 |
| XIII.2 (a) type, (b) value | 2 · 5, Q2 | 1 |
| XIII.3 `sumints` | 2 · 5, Q3 | 1 |
| XIII.4 C versions, type-safety comparison | 2 · 5, Q4 | 1 |
| XIV `cond` and `fact 2` | 3 · 4 | 1 |
| XV.1 (a)–(c) | 3 · 5, Q1 | 1 |
| XV.2 `f(X) = X` | 3 · 5, Q2 | 1 |
| XV.3 `isEvenLength` | 3 · 5, Q3 | 1 |
| XVI 1–3 | 3 · 6 | 1 |
| XVII `addsto` | 3 · 7 | 1 |
| XVIII `clique` | 3 · 8 | 1 |
| XIX `color_graph`, plain and pruned | 3 · 9 | 1 |
| **Total** | 19 problems, 3 parts | **44** |

The set's opening advice (read all questions first, pace yourself, partial credit) is about taking the test, not about programming languages, and is left out.
