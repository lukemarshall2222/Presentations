# Pause and Backtrack
### Four worked Prolog problems: queries built from `append` alone, permutations and even lengths, two search trees for one query, and cliques by generate and test, each with four seconds to try it first

*A worked-problems video for four Prolog problems, from photos of the questions supplied on 2026-12-12; they are not in `material/`. Two problems are textbook exercises: Sethi, *Programming Languages: Concepts and Constructs*, 2nd ed., Exercises 11.2 and 11.9. Exercise 11.9 uses Exercise 11.8's `member`. The other two are programming problems with Prolog interactions: `permute` and `evenLength`, and `clique`. The questions give no answers; the worked answers are in this outline. Every query on screen was run when this outline was written (`check/check.py`, 40 checks, all pass; Appendix A). No Prolog system is installed, so the queries were run on the small Prolog from Logic Plus Control (`products/logic-plus-control/check/miniprolog.py`). It searches in the same order as SWI-Prolog: leftmost goal, first clause, depth first, with backtracking.*

*Animation content written with the outline (2026-12-12): one animation per slide, directly under each beat as an *Animation, slide …* block. Slide ids follow the beats: `S0` (intro), `A` (Toolkit card A), `P1-Q2` (Problem 1's second question card), `P1-W2` (its second work frame), `S1` (outro).*

**Animation rules** (after `REMOTION_GUIDE.md` §11):
- **One moving idea per slide**, on the words the VO says. The cue words quoted in each block are from the drafted VO; the storyboard re-times them to the recorded words. Nothing is scheduled after a slide's last narrated word.
- **Pauses are still.** During each `<gap 4>` only the countdown ring (R2) moves. No question card shows or hints at its answer before the countdown ends; answer pictures start on the work frame.
- **No device twice**, within this video or against earlier videos. The exceptions are the recurring elements below and callbacks named as callbacks.
  - Devices were checked by grepping all 169 earlier outlines.
  - That includes the two that cover the same ground: *Logic Plus Control* (Prolog, search trees, these very `member` queries) and *Pause and Trace* (the same `clique` problem, done another way).
  - They were also kept apart from *Pause and Encode*, the ML companion written at the same time. Its devices come from workshops, manufacturing and machine parts; this video's come from exploration, search, maps and nature.
- **Invented pictures are labelled** *illustration*. Every value shown in an animation is one already in the slide's checked content.
- **Heavy effects** (`@remotion/effects`) are used once each, for one meaning, for a few seconds. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, CSS transforms).

**Recurring elements** (the only devices that repeat):
- **R1 question card.** Deals in with the tag *Problem k of 4*. Its text prints as it is read; then everything stops.
- **R2 countdown ring.** 4 s, top right; the only motion during a pause.
- **R3 question strip.** On the first work frame the card shrinks to a strip along the top.
- **R4 answer box and ✗.** The green answer box lands with a spring. A tempting wrong answer gets a red ✗ and its one-line reason.
- **R5 takeaway banner.** Slides up under the work on the takeaway sentence.
- **R6 Toolkit card.** A card whose rows print one per phrase, with its own device beside the rows.
- **R7 four-step strip** *Question → 4 s → Answer → In plain words*, shown once, in the intro.
- **R8 run pane.** An SWI-style interaction pane: `?- query.`, then answers `X = … ;`, ending in `false.` or `true.`. Answers print in the order the search finds them.

**Heavy effects** (allotted to this video only):

| Effect | Slide | Meaning |
|---|---|---|
| `paper` | A (Toolkit: drawing a search tree) | a search tree is drawn by hand, on paper, by fixed rules |
| `saturation` | P2-W1 | each found permutation coming to full colour as it matches the question's order |
| `rings` | P2-W3 | `evenLength(L)`'s answers growing ring after ring, without end |
| `radialProgressiveBlur` | P3-W2 | the `…`: the part of an infinite tree that can never be drawn |
| `checkerboard` | P4-W3 | every ordered selection, of which only the order-kept ones are ever generated |

`halftoneLinearGradient` was allotted but fitted no meaning, so it is unused.

**Collisions replaced** (devices that earlier videos already use):

| Planned device | Already used in | Replaced by |
|---|---|---|
| a compass rose for the four-step strip | four earlier outlines | a four-leaf clover |
| a cairn at a trail fork, footprints walked back | several outlines | a squirrel and its acorns |
| a herbarium sheet for the search-tree convention | *Types from Types* | a field guide's identification key |
| stepping stones for a split list | nine outlines | a bamboo cane cut at a joint |
| map dividers stepping along a list | seven outlines | a bird's song phrase |
| birds landing on a wire | four outlines | saplings planted in the gaps of a row |
| ripples on a pond | over thirty outlines | a tree trunk's growth rings |
| a signpost for goal order | twenty outlines | a fishing net against a fishing line |
| a constellation for a clique | *Two Ways to Write a Seven* and others | a spider web whose strands must join every pair |
| a map legend for the outro | five outlines | a honeycomb |
| a colour drain for duplicate answers | *Two Ways to Write a Seven* | colour that rises, not drains, and only for answers matching the card |

These earlier devices on the same topics were avoided outright: the elevator shaft with goals as floors, Ariadne's thread, the depth gauge on an infinite tree, candidates walking in and being rejected (the same `member` queries), the pinball tree, the trivision billboard, the printer's case and proof, press-studs, the choice pin, the ruled sheet of candidates, nodes lighting with a flashing dashed gap, unit blocks, the rock face with ledges, and lamps collecting answers.

- **One video, four problems, in the order given.**
  - Problem 1: queries from `append` alone.
  - Problem 2: `permute` and `evenLength`.
  - Problem 3: two search trees for `member`.
  - Problem 4: cliques.
  - The first three need only lists, so they lead up to the fourth.
- **It is standalone and never points at its source.**
  - The screen and the voiceover never say "the exercise", "the homework", "the assignment", "the problem set", "the course", "the book", "chapter", "section", "figure", an exercise number, or any submission system.
  - Problems are numbered on screen as *Problem k of 4*.
  - What a question takes from elsewhere is put on screen instead:
    - `append`'s two clauses go on Problem 1's card;
    - `member`'s two clauses go on Problem 3's card;
    - the way to draw a search tree goes on Toolkit card B.
  - "Without a built-in permutation predicate" is the only mention of what a system provides.
- **One pause per question card**, 8 in all.
  - Problem 1's five items share two cards: three small queries, then two that need a second goal.
  - Problem 2 has three cards: `permute`, `evenLength`, and what `evenLength` does with a variable.
  - Problem 3 has one card per query.
  - Problem 4 has one card.
- **Model answers are short and concrete.** Each answer is a few lines of Prolog plus a run pane. Every run on screen was made (Appendix A).
- **Short gaps between frames:** about 0.6 s after each frame's narration, and no end holds.
- **Mono rules:**
  - JetBrains Mono for code.
  - Prolog in SWI style: `?-`, `X = … ;`, `false.`, `true.`.
  - Fresh variables are written `_1`, `_2`, … in run panes and trees alike (Appendix A.3).
  - Use ⇒, never ⟹; use `≠` in prose and trees, `\=` only inside code.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~12 min. This comes from the drafted voiceover (24 beats, about 9,200 characters at 13.5 characters a second, ~11:20), plus 4 s for each of 8 pauses and 0.6 s for each of 24 frames. Recent narration has run at 12.3–13.6 characters a second, so the recorded video may reach ~13 min. |
| **Assumed audience** | Students who have written a little Prolog: facts, rules, lists with `[H|T]`, and queries at a prompt. They want to practise thinking about how a query runs, not only what it means. The Toolkit cards recap the search order and the tree drawing; they don't teach Prolog from scratch. |
| **Promise** | Every problem the same way: the question, four seconds to try it, the worked answer with a run, and one line on why it works. |
| **One-line answer** | Read each query twice: once as logic (what it says) and once as a search (in what order Prolog tries things, and whether that search ever ends). |

### 0.1 The four problems

| # | Short title | Cards (pauses) | Estimate |
|---|---|---|---|
| 1 | Only `append` | 2 | ~3 min |
| 2 | Shuffle and pair | 3 | ~3 min |
| 3 | Same goals, other order | 2 | ~2.5 min |
| 4 | Cliques by select and check | 1 | ~2.5 min |

The video runs in this order:
1. **Intro** (1 frame).
2. **Toolkit A**, how Prolog answers a query.
3. **Toolkit B**, drawing a search tree.
4. The four problems.
5. **Outro** (1 frame).

Toolkit B comes before Problem 1 even though only Problem 3 asks for trees: Problems 1 and 2 talk about searches that end or don't, and the tree is the picture for that.

### 0.2 Terminology (each said once, on the Toolkit card or problem that introduces it)
- **Goal, query:** what Prolog is asked to prove. A query is a list of goals separated by commas, all of which must hold.
- **Unify:** make two terms equal by binding variables. A **substitution** such as `{X → [1,2,3]}` records the bindings.
- **Leftmost goal, first clause:** Prolog works on the leftmost goal, and tries the program's clauses for it from the top.
- **Backtracking:** when a goal fails, Prolog returns to the most recent choice with an untried clause, undoes the bindings made since, and tries that clause.
- **`;` and `false.`:** `;` asks for another answer; `false.` says there are no more.
- **Fresh variables:** each time a clause is used its variables are renamed, written `_1`, `_2`, ….
- **Search tree:** goals at the nodes, one branch per clause tried, the substitution written on the branch; leaves are `yes`, a failure, or `…` for "goes on".
- **Generate and test:** one goal produces candidates by backtracking; a later goal rejects the ones that don't fit.
- **Clique:** a set of nodes all joined to one another. A **k-clique** has k nodes.

### 0.3 Notation on screen
- **Question cards:** the question text as given, lightly trimmed (e.g. the clique question's long note on graph consistency is cut to one line), with code exactly as given.
- **Code:** never more than ~12 lines on screen at once. Each clause's role is in small grey text to its right (*base case*, *take one*, *skip one*).
- **Run pane (R8):** the queries and their answers exactly as the check produced them (Appendix A.1).
- **Search trees:**
  - The root at the top, children below.
  - A clause label (*rule 1*, *rule 2*) and the substitution on each branch.
  - A failing leaf ends in a small grey bar with its reason (*a ≠ 1*).
- **Answers:** the final answer in a green answer box. A wrong-but-tempting answer, when shown, gets a red ✗ and a one-line reason.

### 0.4 The frame template (every problem uses it)
1. **Question frame (Q).**
   - The top-left tag reads *Problem k of 4*, and the card holds the question.
   - The VO reads it in plain words, then gives a short cue: "Pause the video and try it." the first time, then "Your turn." or "Try it."
   - Then `<gap 4>`: 4 s of silence with the countdown ring.
2. **Work frame(s) (W).** The question shrinks to a strip along the top, and the working builds below it. The answer lands in the green box.
3. **Takeaway (T).** The last work frame of each problem ends with one sentence in a banner, read by the VO.

---

## S0. Intro (~20 s)
- Title card *Pause and Backtrack*; the four-step strip.
  - VO: "Four Prolog problems, and each one is really about search: what Prolog tries first, and whether it ever stops trying. For every question you'll get four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together."

*Animation, slide S0 · Pause and Backtrack*
- The title types in.
- Below it, the four-step strip (R7) is a **four-leaf clover** (*illustration*), seen from above.
  - On "four seconds of quiet" the first two leaves unfold from the stem: *Question*, then *4 s*. The *4 s* leaf carries a tiny, already-complete ring (static).
  - On "work it out" the third leaf unfolds: *Answer*.
  - On "together" the fourth unfolds: *In plain words*.
- End state: the clover open under the title. Nothing moves after "together".

## A. Toolkit: how Prolog answers a query (~40 s)
- Card rows:
  1. **A query is a list of goals**, all of which must hold: `?- X = [1,2,3], member(a, X).`
  2. **Leftmost goal first.** For it, try the program's clauses **from the top**. A clause applies if its head **unifies** with the goal; its body's goals replace the goal, at the front of the list.
  3. **Each use of a clause gets fresh variables**, written `_1`, `_2`, ….
  4. **Backtracking:** when a goal fails, go back to the most recent choice that still has an untried clause, undo the bindings made since, and try that clause.
  5. **`;`** asks for another answer (it backtracks too). **`false.`** means there are no more.
  - VO: "First, how Prolog answers a query. A query is a list of goals, and all of them must hold. Prolog always works on the leftmost goal. It tries the program's clauses for it from the top: a clause applies if its head unifies with the goal, and then the clause's body takes the goal's place. Each time a clause is used, its variables are fresh. When a goal fails, Prolog goes back to the most recent choice that still has an untried clause, undoes whatever it bound since then, and tries that clause. Typing a semicolon asks for another answer the same way; false means there are none left."

*Animation, slide A · Toolkit: how Prolog answers a query*
- R6 rows print on their phrases.
- Beside them (*illustration*), a small tree with three forks.
  - A row of **acorns** along the bottom of the card stands for the goal list. A **squirrel** sits at the root.
- On "works on the leftmost goal" the leftmost acorn brightens.
- On "tries the program's clauses for it from the top" the squirrel climbs the topmost branch of the first fork.
  - On "the clause's body takes the goal's place" that acorn splits into two smaller acorns, which take its place at the front of the row.
- On "When a goal fails" the squirrel reaches a bare twig with no acorn. On "goes back to the most recent choice" it climbs back down to the last fork, but only to that fork.
  - On "undoes whatever it bound" the acorns it had split close back up.
  - On "tries that clause" it climbs the fork's next branch.
- Row 5 prints without motion.

## B. Toolkit: drawing a search tree (~35 s)
- Card rows:
  1. **Each node holds the whole goal list** still to prove. The root is the query.
  2. **One branch per clause tried** for the leftmost goal, in clause order, left to right. On the branch: the clause, and the **substitution**, e.g. `{X → [1,2,3]}`.
  3. **Leaves:** `yes` (nothing left to prove), a **failure** (no clause applies), or `…` (the branch goes on).
  4. **Prolog explores it depth first, left to right.** Backtracking is moving to the next untried branch. An answer is a `yes` leaf; the answer `false.` comes only once every branch is finished.
  - VO: "And a way to draw what Prolog does: a search tree. Each node holds the whole list of goals still to prove, starting with the query at the root. From a node there's one branch for each clause that Prolog tries on the leftmost goal, in order, and on each branch we write the clause and the substitution it makes. A leaf is yes, when nothing is left to prove, or a failure, when no clause applies, or three dots, when the branch goes on. Prolog explores this tree depth first, left to right. It can only say false once every branch has been finished."

*Animation, slide B · Toolkit: drawing a search tree*
- Beside the rows, a page from a **field guide's identification key** (*illustration*).
  - The page is a printed branching key, the kind that names a plant by asking one question at each fork.
  - **`paper`** gives the page its fibre and tooth: its only use, meaning a tree drawn by hand, on paper, by fixed rules.
- On "Each node holds the whole list of goals" the key's first entry is set: `X = [1,2,3], member(a, X)`. (This is Problem 3's query, so the picture is used again there, named.)
- On "one branch for each clause" two leader lines fork from the entry. On "the substitution it makes" the left one is labelled *rule 1* and the right one `{X → [1,2,3]}`.
- On "A leaf is yes … or a failure … or three dots" three end-marks are printed in a row at the foot of the page, as the key's three kinds of ending: `yes`, a grey bar *fail*, and `…`.
- On "depth first, left to right" a pencil traces the branches in that order. On "every branch has been finished" it ticks each finished branch, and only then writes `false.` at the bottom margin.

---

## Problem 1. Only `append` (~3 min)

**P1.Q1**
- Card:
```prolog
append([], Y, Y).
append([H|X], Y, [H|Z]) :- append(X, Y, Z).
```
  *Using only the append relation, write queries to find:*
  *(a) the third element of a list,*
  *(b) the last element of a list,*
  *(c) all but the last element of a list.*
  - VO: "Problem one. Here's append, the usual two clauses. Using nothing but append, write a query for the third element of a list L, one for the last element, and one for everything except the last element. Pause the video and try it." `<gap 4>`

*Animation, slide P1-Q1 · Q: third, last, all but last*
- R1 with append's clauses and items (a)–(c). On "nothing but append" the word *only* underlines.
- R2 for 4 s.

**P1.W1: one split, read three ways**
- The idea: `append(X, Y, L)` holds when L is X followed by Y. Give the shape of X or Y, and append finds the split.
```prolog
?- append([_,_,E], _, L).     % (a) a three-element front, E last in it
?- append(_, [E], L).         % (b) a one-element back
?- append(B, [_], L).         % (c) the front, before a one-element back
```
- Run with L = `[a,b,c,d,e]`:
```
?- append([_,_,E], _, [a,b,c,d,e]).    E = c ;  false.
?- append(_, [E], [a,b,c,d,e]).        E = e ;  false.
?- append(B, [_], [a,b,c,d,e]).        B = [a,b,c,d] ;  false.
?- append([_,_,E], _, [a,b]).          false.
?- append(_, [E], []).                 false.
```
- Green box: **(a) `append([_,_,E], _, L)` · (b) `append(_, [E], L)` · (c) `append(B, [_], L)`.**
  - VO: "Append says L is some X followed by some Y. So describe the shape you want, and let append find the split. For the third element, ask for a front of exactly three elements, the last of which is E; the rest is anything. For the last element, ask for a back that's a one-element list, E. And for everything but the last, the same split: keep the front, B, and ignore the one-element back. On a, b, c, d, e that gives c, e, and a b c d. A list that's too short simply has no third element, and the empty list has no last one: both fail."
- **T:** *Give append the shape of one part; it finds where to cut.*

*Animation, slide P1-W1 · W: one split, read three ways*
- R3. The three queries type in.
- Beside them, the list `[a,b,c,d,e]` is drawn as a **bamboo cane** of five segments, each segment carrying its letter (*illustration*). Each joint is a place append could cut.
- On "a front of exactly three elements" a cut appears after the third joint. The front piece slides left, and its third segment, `c`, is outlined: `E = c`.
- On "a back that's a one-element list" the cane rejoins and is cut again before the last segment. The short piece `e` drops slightly: `E = e`.
- On "keep the front" the same cut stays, and the long piece is outlined instead: `B = [a,b,c,d]`.
- On "too short" a two-segment cane `[a,b]` appears below. The three-segment template is held against it and overhangs empty air: `false.`.
- The run pane fills line by line with these. R4 box. R5 banner.

**P1.Q2**
- Card: *Still using only append, write queries to determine:*
  *(d) whether a list L is the concatenation of three copies of the same list,*
  *(e) whether a list Y is formed by inserting an element A somewhere in a list X.*
  - VO: "Two more, still with nothing but append. Is a list L made of three copies of the same list? And is a list Y the list X with one element A inserted somewhere? Each needs two append goals, so think about their order too. Your turn." `<gap 4>`

*Animation, slide P1-Q2 · Q: three copies, and an insertion*
- R1 with items (d) and (e). R2 for 4 s.

**P1.W2: (d) three copies, and the order of the goals**
```prolog
?- append(X, Y, L), append(X, X, Y).
```
- First split L into a front X and the rest Y, then check that Y is X twice.
- Run:
```
?- append(X, Y, [a,b,a,b,a,b]), append(X, X, Y).
X = [a,b], Y = [a,b,a,b] ;
false.
?- append(X, Y, [a,b,a,b,a]), append(X, X, Y).
false.
?- append(X, Y, [x,x,x]), append(X, X, Y).
X = [x], Y = [x,x] ;
false.
?- append(X, Y, []), append(X, X, Y).
X = [], Y = [] ;
false.
```
- Red ✗, with the goals the other way round:
```prolog
?- append(X, X, Y), append(Y, X, [a,b,a,b,a,b]).
X = [a,b], Y = [a,b,a,b] ;
                                  % … and then nothing, ever
```
  - With X unknown, `append(X, X, Y)` makes up lists forever: X = `[]`, `[_1]`, `[_1,_2]`, …. After the first answer, every longer one fails the second goal, but the first goal never runs out of them.
- Green box: **`append(X, Y, L), append(X, X, Y)`: split the known list first.**
  - VO: "For three copies, split L into a front X and the rest Y; then ask whether Y is X followed by X. Both goals are finite: the first splits a list we know, so there are only so many splits, and by the time the second runs, X and Y are known. a b a b a b gives X equals a b, and then false. Now swap the goals. It still finds a b, but ask for another answer and it never comes back. With X unknown, append X X Y invents longer and longer lists, without end, and each one is tested and rejected. The logic is the same; the search isn't."

*Animation, slide P1-W2 · W: three copies, and goal order*
- The good query types in. Beside it, L is drawn as a strip of **birdsong** (*illustration*): a row of six notes, `a b a b a b`, as on a spectrogram, low and high.
- On "split L into a front X" a bracket marks off the first phrase, `a b`. On "whether Y is X followed by X" the phrase lifts as a translucent copy and lays over the next two phrases in turn. The notes match and light.
  - The run pane prints the answer, then `false.`.
- On "Now swap the goals" the strip greys. A new bird starts singing phrases of growing length: none, one note, two, three, …, each phrase laid against the strip.
  - On "never comes back" the phrases are already longer than the strip and keep growing. The song scrolls off the right edge, and the pane shows the waiting cursor after `;`.
- R4 ✗ on the swapped query, then the green box on the good one.

**P1.W3: (e) inserting A**
```prolog
?- append(P, S, X), append(P, [A|S], Y).
```
- Split X into a front P and a back S; Y is P, then A, then S.
- Run with X = `[a,b]` and A = `z`:
```
?- append(P, S, [a,b]), append(P, [z|S], Y).
P = [], S = [a,b], Y = [z,a,b] ;
P = [a], S = [b], Y = [a,z,b] ;
P = [a,b], S = [], Y = [a,b,z] ;
false.
```
- Green box: **`append(P, S, X), append(P, [A|S], Y)`: one answer for each of the n + 1 gaps.**
  - VO: "Inserting A: split X into a front P and a back S, then build Y as P followed by A and S. Again the known list goes first, so there are finitely many splits: for a two-element list, three. Inserting z into a b gives z a b, a z b, and a b z, then false. Given a Y as well, the same query just checks it."
- **T:** *Put the goal that works on what you know first; let it hand the next goal something finite.*

*Animation, slide P1-W3 · W: inserting A*
- The query types in. Beside it, `[a,b]` is a row of two **saplings** in a bed of soil, with three planting gaps marked by small stakes: before, between and after (*illustration*).
- On "split X into a front P and a back S" a string is pulled across the bed at the first gap. On "build Y as P followed by A and S" a seedling `z` is planted there: `[z,a,b]`.
- On "z a b, a z b, and a b z" the string moves to the second gap and the third, and the seedling is replanted each time. Each planting prints in the run pane.
- On "then false" the last stake is pulled. R4 box, R5 banner.

---

## Problem 2. Shuffle and pair (~3 min)

**P2.Q1**
- Card: *Define `permute(L1, L2)`, which holds when L1 and L2 are lists and L2 is a permutation of L1. You may assume L1 is fully given; L2 may or may not be. Don't use a built-in permutation predicate. It should behave like this:*
```
?- permute([1,2,3], [2,1,3]).
true.
?- permute([1,2,3], [2,1]).
false.
?- permute([1,2,3], L).
L = [1,2,3] ;
L = [1,3,2] ;
L = [2,1,3] ;
L = [2,3,1] ;
L = [3,1,2] ;
L = [3,2,1] ;
false.
```
  *(The answers may come in any order, but all six must come.)*
  - VO: "Problem two. Define permute: it holds when the second list is a rearrangement of the first. The first list is always given; the second may be given, or left as a variable, and then Prolog should list all six rearrangements of one two three. Write it from scratch, without a built-in permutation. Your turn." `<gap 4>`

*Animation, slide P2-Q1 · Q: permute*
- R1 with the three interactions. On "all six rearrangements" a brace spans the six answer lines. R2 for 4 s.

**P2.W1: take one out, permute the rest**
```prolog
permute([], []).
permute(L, [H|T]) :- takeout(H, L, R), permute(R, T).

takeout(X, [X|R], R).                             % take the head
takeout(X, [Y|R], [Y|S]) :- takeout(X, R, S).     % or take from the tail
```
- `takeout(X, L, R)`: X is an element of L, and R is L without it. On `[1,2,3]` it gives X = 1, R = `[2,3]` ; X = 2, R = `[1,3]` ; X = 3, R = `[1,2]`.
- A permutation of L starts with some element H taken out of L, followed by a permutation of what's left.
- Run: `permute([1,2,3], L)` gives the six answers **in exactly the card's order**, then `false.`. `permute([1,2,3],[2,1,3])` is `true`. `permute([1,2,3],[2,1])` is `false`: after taking 2 and 1, the rest `[3]` would have to be a permutation of `[]`.
- Grey aside: `permute([1,1], L)` gives `L = [1,1]` twice, one answer for each 1 taken first. Every permutation still comes, which is all the question asks; identical elements just give identical answers.
- Green box: **`permute([], [])` and `permute(L, [H|T]) :- takeout(H, L, R), permute(R, T)`.**
  - VO: "First a helper, takeout: X is in the list, and R is the list without it. Either X is the head, and R is the tail, or X comes from the tail. On one two three, it takes out one, then two, then three. Now a permutation is easy: the empty list permutes to itself; otherwise the permutation starts with some H taken out of L, and continues with a permutation of what's left. Because takeout tries elements from the front, the six answers come out in exactly the order on the card. Two one has the wrong length, so after taking two and one there's a three left over with nothing to match, and it fails."

*Animation, slide P2-W1 · W: take one out, permute the rest*
- The four clauses type in.
- Beside them, the answers grow as a **fern frond** unfurling (*illustration*).
  - On "starts with some H taken out of L" the main stem puts out three leaflets, labelled `1`, `2`, `3`.
  - On "continues with a permutation of what's left" each leaflet unfurls into two smaller ones, and each of those into one tip.
  - That makes six tips, read top to bottom: `[1,2,3]`, `[1,3,2]`, `[2,1,3]`, `[2,3,1]`, `[3,1,2]`, `[3,2,1]`.
- The tips start pale. On "in exactly the order on the card" the card's six answer lines appear in a column beside them. As each tip is matched against its line, **`saturation`** brings it to full green; this is its only use, meaning a found answer matching the shown order.
- On "Two one has the wrong length" a second, stunted frond grows for `[2,1]`. Its last leaflet, `3`, has no tip to unfurl into, and it stays curled: `false.`.
- The aside prints in grey. R4 box.

**P2.Q2**
- Card: *Define a unary relation `evenLength(L)` that holds exactly when L is a list with an even number of elements.*
  - VO: "Part two. Define evenLength: it holds exactly when a list has an even number of elements. Try it." `<gap 4>`

*Animation, slide P2-Q2 · Q: evenLength*
- R1 only. R2 for 4 s.

**P2.W2: two at a time**
```prolog
evenLength([]).
evenLength([_,_|T]) :- evenLength(T).
```
- Zero is even, and removing two elements keeps evenness. A list of one element matches neither clause, so odd lengths fail.
- Run:
```
?- evenLength([]).          true.
?- evenLength([a,b,c,d]).   true.
?- evenLength([a,b,c]).     false.
```
- Green box: **`evenLength([])` · `evenLength([_,_|T]) :- evenLength(T)`.**
  - VO: "Two clauses, and no arithmetic. The empty list has even length. A list that starts with two elements has even length if the rest does. Take a b c d: drop two, drop two, empty, true. Take a b c: drop two, and one element is left, which matches neither clause. False."

*Animation, slide P2-W2 · W: two at a time*
- The clauses type in. Beside them, `[a,b,c,d]` is a **pea pod** holding four peas, each lettered (*illustration*).
- On "starts with two elements" two thumbs split the pod's seam and push out the first two peas together. On "drop two, drop two, empty" the next pair goes, and the empty pod shows a green ✓ `true.`.
- On "Take a b c" a three-pea pod is shelled the same way. On "one element is left" the last pea sits alone in the pod: no clause takes a single pea. `false.`.

**P2.Q3**
- Card: *What happens if you call `evenLength` with a variable, as in `?- evenLength(L).`?*
  - VO: "And one more question. What happens if you ask evenLength about a variable, not a list? Your turn." `<gap 4>`

*Animation, slide P2-Q3 · Q: with a variable*
- R1 only. R2 for 4 s.

**P2.W3: it generates, forever**
- Run:
```
?- evenLength(L).
L = [] ;
L = [_1,_2] ;
L = [_1,_2,_3,_4] ;
L = [_1,_2,_3,_4,_5,_6] ;
…
```
- The first clause gives `[]`. On `;`, the second clause makes L `[_1,_2|T]` and asks the same question about T, which again gives `[]` first, and so on. Every even length comes, each a list of fresh variables, and **`false.` never comes**: there is always another, longer list.
- It does not hang without answering: each `;` gets a new answer at once. Only asking for **all** of them (for example, collecting them into one list) would run forever.
- Grey aside: given part of a list, it fills in the rest. `evenLength([a|T])` gives T = `[_1]` ; `[_1,_2,_3]` ; ….
- Green box: **It lists every even-length list of fresh variables, one per `;`, forever; it never says `false.`.**
  - VO: "It answers, and it keeps answering. First L is the empty list. Ask for another, and the second clause makes L two unknown elements followed by a tail T, then asks the same question about T, which is the empty list first. So the next answer is a list of two fresh variables, then four, then six. There's always a longer one, so false never comes. Each answer arrives straight away; only asking for all of them at once would run forever. And give it part of a list, a followed by T, and it fills in the odd-length tails that make it even."
- **T:** *A relation can run backwards: given a variable, a test becomes a generator, and a generator can be endless.*

*Animation, slide P2-W3 · W: it generates, forever*
- The run pane prints `L = []` on "First L is the empty list".
- Beside it, a **tree trunk's cross-section** (*illustration*), with only a pith dot at the centre.
- On "then four, then six" each new answer adds a growth ring around the trunk. A ring is labelled with its answer, two variables wider than the last; **`rings`** draws them, its only use, meaning answers that grow ring after ring.
- On "There's always a longer one" the rings keep forming out to the edge of the frame. The pane's last line is `…`, with no `false.`.
- On "a followed by T" the aside prints in grey. R4 box, R5 banner.

---

## Problem 3. Same goals, other order (~2.5 min)

**P3.Q1**
- Card:
```prolog
member(M, [M|_]).
member(M, [_|T]) :- member(M, T).
```
  *With this definition of `member`, draw the Prolog search tree for the query*
```
?- X = [1,2,3], member(a, X).
```
  - VO: "Problem three. Here is member: M is a member of a list that starts with M, or of a list whose tail has M as a member. Draw the search tree for this query: X is one two three, and a is a member of X. Pause and try it." `<gap 4>`

*Animation, slide P3-Q1 · Q: the tree for X first*
- R1 with `member`'s clauses, labelled *rule 1* and *rule 2* in grey, and the query. R2 for 4 s.

**P3.W1: a finite tree, and `no`**
```
X = [1,2,3], member(a, X)
 │ {X → [1,2,3]}
member(a, [1,2,3])
 ├─ rule 1: a = 1?                ✗ a ≠ 1
 └─ rule 2: {T → [2,3]}
member(a, [2,3])
 ├─ rule 1:                       ✗ a ≠ 2
 └─ rule 2: {T → [3]}
member(a, [3])
 ├─ rule 1:                       ✗ a ≠ 3
 └─ rule 2: {T → []}
member(a, [])
 ├─ rule 1:                       ✗ [] has no head
 └─ rule 2:                       ✗ [] has no tail
```
- Every branch fails and none goes on, so the tree is finite and the answer is `false.`: Prolog's "no".
- Green box: **One spine of four `member` goals, a failed branch off each; then `false.`.**
  - VO: "The first goal binds X to one two three. Now member of a in one two three. Rule one needs a to be one: fail. Rule two passes to the tail: member of a in two three. Again rule one fails, because a isn't two, and rule two passes on to the list three; that fails too, and we reach member of a in the empty list. The empty list has no head and no tail, so neither rule applies. Every branch has failed, and the tree is finished: the answer is false."

*Animation, slide P3-W1 · W: a finite tree*
- The tree builds top to bottom on the phrases.
- Behind it, drawn faintly, a **mountain stream** runs down the tree's spine (*illustration*).
  - At each `member` goal a side **gully** branches off. On each "fail" its water stops at a grey stone carrying the reason (*a ≠ 1*, *a ≠ 2*, *a ≠ 3*).
- On "neither rule applies" the stream reaches a basin with no outlet and simply stops. Its two last gullies are dry.
- On "the tree is finished" every branch end shows a stone. The run pane prints `false.`, and the R4 box lands.

**P3.Q2**
- Card: *Now draw the search tree for the same two goals in the other order:*
```
?- member(a, X), X = [1,2,3].
```
  - VO: "Now the same two goals, the other way round: first a is a member of X, then X is one two three. Draw its search tree. Your turn." `<gap 4>`

*Animation, slide P3-Q2 · Q: the tree for member first*
- R1, the query under the same `member` clauses. R2 for 4 s.

**P3.W2: an infinite tree**
```
member(a, X), X = [1,2,3]
 ├─ rule 1: {X → [a|_1]}
 │    [a|_1] = [1,2,3]                         ✗ a ≠ 1
 └─ rule 2: {X → [_2|_3]}
member(a, _3), [_2|_3] = [1,2,3]
 ├─ rule 1: {_3 → [a|_4]}
 │    [_2,a|_4] = [1,2,3]                      ✗ a ≠ 2
 └─ rule 2: {_3 → [_5|_6]}
member(a, _6), [_2,_5|_6] = [1,2,3]
 ├─ rule 1: {_6 → [a|_7]}
 │    [_2,_5,a|_7] = [1,2,3]                   ✗ a ≠ 3
 └─ rule 2: {_6 → [_8|_9]}
member(a, _9), [_2,_5,_8|_9] = [1,2,3]
 ├─ rule 1: {_9 → [a|_10]}
 │    [_2,_5,_8,a|_10] = [1,2,3]               ✗ too long
 └─ rule 2: …
```
- With X unknown, `member(a, X)` doesn't test a list; it **builds** one: X = `[a|_1]`, then `[_2,a|_4]`, then `[_2,_5,a|_7]`, …, with `a` one place further along each time. Each candidate fails `X = [1,2,3]`. From the fourth on they are too long, but rule 2 can always be used again, so the rightmost branch never ends.
- No `yes`, and never `false.`: **the query runs forever**. In practice it stops when memory runs out.
- Green box: **An infinite tree: every left branch fails, the right branch goes on for ever. No answer.**
  - VO: "This time member of a in X comes first, with X unknown. Rule one makes X a list starting with a; then X equals one two three fails, because a isn't one. Backtrack to rule two. Now X is some element followed by a tail, and we need a in the tail: rule one puts a second, and that fails against two; rule two goes one deeper, and a lands third, which fails against three. From then on every candidate is longer than one two three, and every one fails. But rule two can always be used once more, so the right-hand branch never ends. No yes, and no false either: this query runs forever."

*Animation, slide P3-W2 · W: an infinite tree*
- The tree builds as a **stalactite** growing down from the cave roof (*illustration*). The root goal is set into the roof, and each new `member` goal is a new length of stone along the stalactite's spine.
- On "Rule one makes X a list starting with a" a drip falls from the spine to the floor, carrying the candidate `[a|_1]`. On "fails" it splashes on a grey stone marked *a ≠ 1*.
- On "one deeper" the stalactite lengthens. Each new level lets fall its own drip: `[_2,a|_4]` splashes on *a ≠ 2*, `[_2,_5,a|_7]` on *a ≠ 3*. From the fourth on, each splashes on *too long*.
- On "the right-hand branch never ends" the stalactite keeps growing, faster, down past the floor line.
  - **`radialProgressiveBlur`**, centred on the cave roof, blurs everything further down more and more: the `…` of a tree that cannot be drawn. This is its only use.
- The run pane shows the query with a blinking cursor and no reply. R4 box.

**P3.W3: logically equal, procedurally different**
- The two queries side by side:

| | `X = [1,2,3], member(a, X)` | `member(a, X), X = [1,2,3]` |
|---|---|---|
| Logic | X is `[1,2,3]` and a is in X | the same |
| `member` | **tests** a known list | **generates** lists without end |
| Tree | finite, 4 `member` goals | infinite |
| Answer | `false.` | none: runs forever |

- Even when there is an answer, the generating order can't finish. Checked:
```
?- X = [1,2,3], member(2, X).     X = [1,2,3] ;  false.
?- member(2, X), X = [1,2,3].     X = [1,2,3] ;  (runs forever)
```
- Green box: **The same goals in another order: bind X first and `member` tests; leave X open and `member` generates forever.**
  - VO: "Put the two trees side by side. As logic, the two queries say exactly the same thing. As searches, they're different: with X bound first, member is a test on a known list, the tree is finite, and the answer is false. With X open, member becomes a generator of endless candidates, and the test after it rejects every one. Even when there is an answer, say member of two, the generating order finds it, then searches forever if you ask for more."
- **T:** *Conjunction is symmetric in logic, not in Prolog: put the goal that binds variables before the goal that would generate them.*

*Animation, slide P3-W3 · W: same goals, other order*
- Small callbacks, named, of the stream and the stalactite sit above the table's two columns.
- On "member is a test on a known list" the left column's picture becomes a **fishing net** already hauled in, holding three fish `1`, `2`, `3` (*illustration*). `member` checks the catch fish by fish, finds no `a`, and the net is set down: `false.`.
- On "a generator of endless candidates" the right column's picture becomes a **fishing line** cast into open water. It reels in one candidate after another, `[a|_1]`, `[_2,a|_4]`, …, and each is thrown back by the test. The line goes straight back in.
- On "member of two" the two checked runs print beneath. The left run ends in `false.`; the right one ends with the line still out.
- R4 box, R5 banner.

---

## Problem 4. Cliques by select and check (~2.5 min)

**P4.Q**
- Card:
  - *A graph is a pair: its list of nodes, and each node with its list of neighbours. This graph:*
    ```
          2
         /|\
        1 | 4
         \|/
          3
    ```
    *is the term*
    `([1,2,3,4], [(1,[2,3]), (2,[1,3,4]), (3,[1,2,4]), (4,[2,3])])`.
  - *A **clique** is a set of nodes all connected to one another; a **k-clique** has k nodes.*
  - *Define `clique(Graph, K, Clique)`: Clique is a list of K distinct nodes, kept in the order the graph lists them, that form a clique in Graph.*
  - *It should list all of them (G is the graph above):*
    ```
    ?- clique(G, 2, C).        C = [1,2] ; [1,3] ; [2,3] ; [2,4] ; [3,4] ; false.
    ?- clique(G, 3, C).        C = [1,2,3] ; [2,3,4] ; false.
    ?- clique(G, 4, C).        false.
    ?- clique(G, 3, [1,2,3]).  true
    ?- clique(G, 3, [2,1,3]).  false.    (out of the graph's order)
    ```
  - *Hint: generate and test. First define `selectk(L1, K, L2)`, where L2 is K members selected from L1, and `isclique(G, Ns)`, where the nodes Ns form a clique in G. Then `clique` is one line.*
  - VO: "Problem four. A graph is written as its list of nodes, plus each node paired with its neighbours. A clique is a set of nodes that are all connected to each other. Define clique: given the graph and a size K, it lists the K-node cliques, keeping the graph's order. In this graph there are five of size two, two of size three, and none of size four. The hint: generate and test. Write selectk, which selects K members of a list, and isclique, which checks a set of nodes. Your turn." `<gap 4>`

*Animation, slide P4-Q · Q: cliques*
- R1. The card deals in in two halves: first the graph drawing and its term, then the queries and the hint.
- On "five of size two, two of size three, and none of size four" the three counts underline in the query lines.
- R2 for 4 s.

**P4.W1: generate: `selectk`**
```prolog
selectk(_, 0, []).                                                   % done: none left to pick
selectk([X|Xs], K, [X|Ys]) :- K > 0, K1 is K - 1, selectk(Xs, K1, Ys).   % pick X
selectk([_|Xs], K, Ys)     :- K > 0, selectk(Xs, K, Ys).                  % skip it
```
- Walk along the list: pick each item or skip it, until K have been picked. Picked items keep their order, and none is picked twice.
- Run:
```
?- selectk([1,2,3,4], 2, S).
S = [1,2] ; S = [1,3] ; S = [1,4] ; S = [2,3] ; S = [2,4] ; S = [3,4] ; false.
```
- Six selections: the six ways to choose 2 of 4.
  - VO: "Generate first. Selectk walks along the list. If K is zero, we're done, and the selection is empty. Otherwise, either pick the head and select K minus one from the rest, or skip the head and select K from the rest. Picking comes first, so selections come out in order: one two, one three, one four, two three, two four, three four. Six, the ways to choose two of four, each in the list's own order."

*Animation, slide P4-W1 · W: generate with selectk*
- The clauses type in. Beside them, a woodland path passes four **mushrooms** in order, `1 2 3 4`, and a forager carries a **basket** with two empty places (*illustration*).
- On "either pick the head" the forager picks `1`, and one place in the basket fills. On "or skip the head" a mushroom is passed by with a glance.
- On "one two, one three, one four …" the basket fills and empties for each selection in turn, and each full basket prints in the run pane. The basket never takes a mushroom from behind the forager, so the order is kept.
- On "Six" the count `6` appears in the pane's margin.

**P4.W2: test: `isclique`, and the one-line `clique`**
```prolog
isclique(_, []).
isclique(G, [N|Ns]) :- adjall(G, N, Ns), isclique(G, Ns).

adjall(_, _, []).
adjall(G, N, [M|Ms]) :- adjacent(G, N, M), adjall(G, N, Ms).
adjacent((_, Adj), N, M) :- member((N, Nbrs), Adj), member(M, Nbrs).

clique((Nodes, Adj), K, Clique) :-
    selectk(Nodes, K, Clique), isclique((Nodes, Adj), Clique).
```
- `isclique`: each node is adjacent to all the nodes after it. Every pair gets checked once.
- `adjacent`: look up N's neighbour list and find M in it. `member` here is the usual one: built in, or the two clauses from Problem 3.
- Run (G the graph on the card):
```
?- clique(G, 2, C).        C = [1,2] ; C = [1,3] ; C = [2,3] ; C = [2,4] ; C = [3,4] ; false.
?- clique(G, 3, C).        C = [1,2,3] ; C = [2,3,4] ; false.
?- clique(G, 4, C).        false.
?- clique(G, 3, [1,2,3]).  true
?- clique(G, 3, [2,1,3]).  false.
```
- For K = 2, `selectk` offers all six pairs; `[1,4]` is the one rejected, because 1 and 4 aren't neighbours. That leaves exactly the five answers on the card, in the same order.
- Grey aside: `isclique(G, [2,3,4])` is true and `isclique(G, [1,4])` is false; K = 1 gives `[1]`, `[2]`, `[3]`, `[4]`; K = 0 gives `[]`.
- Green box: **`clique((Nodes, Adj), K, C) :- selectk(Nodes, K, C), isclique((Nodes, Adj), C).`**
  - VO: "Now test. Isclique: the empty set is a clique, and so is N followed by Ns, if N is adjacent to every node in Ns, and Ns is a clique itself. Adjacent looks up N's neighbour list and finds M in it. Then clique is one line: select K of the graph's nodes, and check that they form a clique. For size two, selectk offers all six pairs, and only one four is rejected, because one and four aren't neighbours: exactly the five answers on the card. Size three gives one two three and two three four. There's no clique of four."

*Animation, slide P4-W2 · W: test with isclique*
- The code types in. The graph is redrawn beside it as four anchor points on twigs, and a **spider** waits at the centre (*illustration*).
- On "N is adjacent to every node in Ns" the spider spins a silk strand between each pair in the current candidate. A strand can only be spun along one of the graph's edges, shown faintly.
- On "For size two" the six candidates are tried in turn. On "one and four aren't neighbours" the spider starts toward 4 from 1, finds no edge to follow, and the strand doesn't hold: `[1,4]` ✗. The five that hold print in the run pane.
- On "Size three" the spider spins a complete triangle for `[1,2,3]`, then for `[2,3,4]`.
- On "no clique of four" a fourth corner is attempted and the 1–4 strand fails again: `false.`. R4 box.

**P4.W3: why each clique comes once**
- **Order kept.** `selectk` only ever picks in the graph's order. So `[2,1,3]` is never generated, and each 3-clique is found once, not 3! = 6 times.
- **The `K > 0` guards.** Without them, the skip clause still applies after K reaches 0, so the same selection comes out again and again. Checked: `selectk([1,2,3,4], 2, S)` without the guards gives 10 answers instead of 6. `[1,2]` comes three times, `[1,3]` and `[2,3]` twice each.
- Green box: **Generate each candidate once, in order, then test it. The guards stop finished selections being found again.**
  - VO: "Two details make each clique come out exactly once. First, selectk keeps the graph's order, so two one three is never even generated, and a three-clique isn't found in all six of its orders. Second, the K greater than zero guards. Without them, once K reaches zero the skip clause still applies, and the finished selection is found again with every remaining item skipped: ten answers instead of six, one two three times over."
- **T:** *Generate well-formed candidates, each once, then test the property.*

*Animation, slide P4-W3 · W: each clique once*
- A 4 × 4 grid of every **ordered** pair of nodes is laid down under **`checkerboard`**, its only use: every ordered selection there could be.
- On "selectk keeps the graph's order" only the six squares above the diagonal stay lit, the ones `selectk` can generate. The diagonal and the lower half dim, and `[2,1]` sits among the dimmed squares. A small line below reads *for K = 3: 4 selections in order, not 24*.
- On "Without them" the grid clears to a single column listing the ten unguarded answers. The three extra `[1,2]` and two extra each of `[1,3]` and `[2,3]` stand out, each with its extra skips shown in grey; then the four extras are struck. R4 box, R5 banner.

---

## S1. Outro (~20 s)
- The four problems in one line each: *give append a shape · take one out, two at a time, forever · same goals, other order · generate once, then test.*
  - VO: "That's four. Append, given the shape of one part, finds the cut. Permute takes one element out and permutes the rest; evenLength, asked about a variable, lists answers forever. The same two goals, in the other order, turned a finite tree into an infinite one. And cliques came from generating each candidate once, in order, then testing it. In Prolog, what a query means and how it runs are two different questions; ask both."

*Animation, slide S1 · Outro*
- A **honeycomb** of four cells (*illustration*). As each lesson is said, its cell fills with honey and its line is written across the wax: one cell per problem.
- On "ask both" the four cells are full; nothing moves after that.

---

## Appendix A: Checks, and corrections

### A.1 Machine checks (`check/check.py`: 40/40 pass)
No Prolog system is installed, and none was installed.
- The answers were run on the small Prolog from *Logic Plus Control*. It uses the leftmost goal, the first clause, depth-first backtracking and cut, with no occurs check: SWI-Prolog's search order.
- The check gives each query a step budget. A query that is still searching when the budget runs out is reported as *infinite*. That is how the endless searches here are checked.

| Problem | What was run | Checks |
|---|---|---|
| 1 | `append` with its two clauses, as on the card. (a)–(c) on `[a,b,c,d,e]` (E = c, E = e, B = `[a,b,c,d]`), plus the failing short and empty lists. (d) on `[a,b,a,b,a,b]`, `[]`, `[a,b,a,b,a]` and `[x,x,x]`, and the swapped order: one answer, then *infinite*. (e) inserting `z` into `[a,b]`: three answers, then no more. | 12 |
| 2 | `permute` and `takeout`, as on screen. The six answers in the card's order, then no more. `[2,1,3]` true, `[2,1]` false, `[]`, and `[1,1]` twice. `takeout`'s three answers. `evenLength` on `[]`, `[a,b,c,d]` and `[a,b,c]`. `evenLength(L)`: four answers and still more. `evenLength([a|T])`: two answers and still more. | 11 |
| 3 | `member` as on the card. `member(b,[a,b,c])`. `member(b,X)` generating. `X = [1,2,3], member(a, X)`: no answers, and the search ends. `member(a, X), X = [1,2,3]`: *infinite*. The contrasts with `2`: one answer then the end, and one answer then *infinite*. | 6 |
| 4 | `clique`, `selectk`, `isclique`, `adjall` and `adjacent` as on screen, on the card's graph. K = 2, 3 and 4, the given `[1,2,3]`, the out-of-order `[2,1,3]`, K = 1 and K = 0. `selectk`'s six selections. `isclique` on `[1,4]` and on `[2,3,4]`. `selectk` without the `K > 0` guards: 10 answers, listed. | 11 |

The search trees in P3.W1 and P3.W2 were drawn by hand by following the clauses. Their outcomes are the checked ones: the first ends with no answer, and the second never ends. Their variable numbering follows the order in which clauses are renamed. It is shown with `_1`, `_2`, … and is not output from any system.

### A.2 Points in the questions, and how the video handles them
1. **"The append relation" and "member as in" another exercise** refer to definitions given elsewhere. Both definitions are put on the question cards (P1.Q1, P3.Q1): the standard two clauses each, which the check runs.
2. **(d) "three copies of the same sublist".** Read as: L is S followed by S followed by S, for some list S. "Sublist" here can't mean a contiguous piece of some other list, because no other list is given. The empty list counts, with S = `[]`; the check confirms the query says yes there.
3. **The question asks for search trees for both queries; it doesn't ask for the answers.** The video draws both trees and also states the outcomes (`false.`, runs forever), because they are the point of the pair.
4. **`permute`'s "first list completely specified".** The answer relies on it, and the card states it. What happens with the first list unknown was not checked, so the video says nothing about it.
5. **Repeated elements** give repeated answers (`permute([1,1], L)` gives `[1,1]` twice). The question asks only that all permutations appear, so this is fine. It is a grey aside, not a correction.
6. **The `clique` query that succeeds** is shown with a bare `true`, no full stop, as on the question. In SWI, a success with choice points left prints `true` and waits for `;`; the check finds no second answer, so `;` would give `false.`. The pane keeps the card's `true`.
7. **The source's out-of-order example uses K = 3** and fails because of the order, as intended. It needs no fix.
No errors were found in the questions.

### A.3 Points to keep straight when building
- **Clause order matters in every answer shown.**
  - `takeout` must try the head first; otherwise the six permutations come in another order.
  - `selectk` must try *pick* before *skip*.
  - In (d), the split goal must come first.
  - Keep the code on screen exactly as checked.
- **The `K > 0` guards** are on both recursive `selectk` clauses. Without them, P4.W3's 10 answers appear.
- **The trailing `; false.` on single answers.**
  - The panes show it wherever the check found no further answer after `;`.
  - SWI may print a single answer with a full stop straight away, when its first-argument indexing sees that no choice is left (e.g. `append([_,_,E], _, L)`).
  - The narration never depends on which of the two appears.
- **Fresh variables.** SWI prints them as `_A`, `_123` or `_`, depending on version and settings. The video writes `_1`, `_2`, … everywhere, consistently with the trees.
- **"Runs forever".** In practice the search stops when memory runs out, with a resource error. Say "runs forever" only, as the VO does, and never quote an error text.
- **The P3.W2 tree** stops being drawn after the fourth `member` goal; everything below is the `…` under the radial blur.

---

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `append` | uh-PEND | "append" |
| `permute` | per-MYOOT | "permute" |
| `takeout` | take out | "takeout" (as two words in sound) |
| `evenLength` | even length | "evenLength" → write "even length" in the VO text |
| `selectk` | select K | "select K" |
| `isclique` | is clique | "is clique" |
| `adjall` | adjacent to all | not spoken; the VO says "adjacent to every node" |
| clique | KLEEK | "kleek" in the pronunciation dictionary; check it isn't read "click" |
| `[H\|T]` | H bar T | "head H, tail T" |
| `_`, `_1` | underscore, underscore one | "anything", "a fresh variable" (the VO avoids reading names) |
| `;` | semicolon | "a semicolon" / "ask for another" |
| `:-` | if | "if" |
| `false.` | false | "false" |
| `[a,b,c]` | a, b, c | "a b c" (letters spoken plainly) |
| `[1,2,3]` | one two three | "one two three" |
| `K > 0` | K greater than zero | "K greater than zero" |
| `3!` | three factorial | "all six of its orders" (the VO avoids the symbol) |

---

## Appendix C: Build plan
- **Kit:** a Remotion project at `products/pause-and-backtrack/video`, copied from the most recent worked-problems kit (*Pause and Sort*). Bring its countdown ring, plus the `prolog.ts` engine from *Logic Plus Control*'s kit for the run panes.
- **Computed on screen:** every run pane's answers come from the TS engine running the clauses shown, with the same step budget as `check.py`. That covers the six permutations, the clique lists, the ten unguarded selections, and the first answers of `evenLength(L)`. The two search trees are laid out from a small TS model that applies `member`'s two rules, giving the same goals and substitutions as P3.W1 and P3.W2. Nothing that a model can compute is typed by hand.
- **Pauses:** `<gap 4>` after each question card's VO, 8 in all. Check every countdown in the rendered MP4.
- **Voice:** Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final. Budget about 12.3–13.6 characters a second.
- **Order of work:** storyboard next (24 frames), then the video. After it is rendered, add it to `viewer/catalog.py` and `VIDEO_INDEX.md`. Add the heavy-effects ledger row to `REMOTION_GUIDE.md` §11: `paper`, `saturation`, `rings`, `radialProgressiveBlur`, `checkerboard`.
