# Pause and Build, Part 1: Smaller to the Left
### One loop that splits an array around a value, built from its invariant and proved correct: the pre- and postcondition, the loop, why each pass keeps the invariant, why the exit gives the goal, why it stops, and the tests that would catch a slip; each with four seconds to try it first

*A worked-problems video for the partition task: write `partition(m, n, v)` on a global integer array `A`, built from a given invariant and a given way of making progress; argue its total correctness; devise and explain tests. Source: the problem statement the user uploaded, plus the invariant and progress method it quotes. All answers were run when this outline was written:*
- *`check/partition.c` is the program with the invariant asserted at every loop head and the variant checked. It runs 10 named tests and 20,000 random runs: 1,531,728 checks pass under clang with ASan and UBSan.*
- *`check/part1-check.c` holds the exact code shown on screen, the two tempting wrong answers, and which tests catch which slip: 20,014 checks pass.*
- *`check/partition-trace.txt` is the worked run.*

*See Appendix A.*

*Slide ids: `S0` (intro), `A` and `B` (Toolkit cards), `P2-Q` (Problem 2's question card), `P2-W3` (its third work frame), `S1` (outro). An *Animation, slide …* block sits directly under each beat.*

**Animation rules** (after `REMOTION_GUIDE.md` §11):
- **One moving idea per slide**, on the words the VO says. Cue words quoted in the blocks are from the drafted VO and are re-timed to the recorded words in the storyboard. Nothing is scheduled after a slide's last narrated word.
- **Pauses are still.** During each `<gap 4>` only the countdown ring (R2) moves. No question card shows or hints at its answer before the countdown ends; answer pictures start on the work frame.
- **No device twice** in this video, except the recurring elements below and callbacks named as callbacks.
  - Devices were checked against the outlines that cover the same ground, by grepping each candidate device word in each file: *Pause and Trace*, *One Way In*, *Ten Percent Right*, *A Frame for Every Call*, *Days Are Not Integers*, *Hide What Will Change*.
  - Avoided because those outlines use them: conveyor, chute, gate, ledger, lock, ticket, stamp, scanner, fence, snapshot, tile, ruler, rope, tray, paint roller, time ruler, viewport, recipe card, rewinding store takes, memory-cell title strip, stacked frame cards.
- **Invented pictures are labelled** *illustration*. Every value shown in an animation is one already in the slide's checked content.
- **Heavy effects** (`@remotion/effects`) are used once each, for one meaning, for a few seconds (table below). Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, CSS transforms).

**Recurring elements** (the only devices that repeat):
- **R1 question card.** Deals in with the tag *Problem k of 6*; its text prints as it is read; then everything stops.
- **R2 countdown ring.** 4 s, top right; the only motion during a pause.
- **R3 question strip.** On the first work frame the card shrinks to a strip along the top.
- **R4 answer box and ✗.** The green answer box lands with a spring; a tempting wrong answer gets a red ✗ and its one-line reason.
- **R5 takeaway banner.** Slides up under the work on the takeaway sentence.
- **R6 Toolkit card.** A card whose rows print one per phrase, with its own device beside the rows.
- **R7 proof checklist.** A small four-row checklist pinned at the bottom right from Problem 2 on: *holds at the start · kept by every pass · exit gives the goal · it stops*. A row ticks when the problem that proves it ends; it never animates otherwise.
- **R8 the array picture.** The cells of `A` are drawn as bars whose height is the value, with the number on each bar. Indices `m`, `n` sit above; markers `i` (teal caret) and `k` (amber caret) sit below. Regions are tinted: **teal** for the part known `< v`, **amber** for the part known `≥ v`, **hatched grey** for the part not yet examined. A thin horizontal line marks height `v`. Teal and amber are the same two inks everywhere.

**Heavy effects**

| Effect | Slide | Meaning |
|---|---|---|
| `shine` | P2-W3 | the finished partition: one sheen across the two halves when `i = 2` is returned |
| `mirror` | P3-W3 | the self-swap: when `i+1 = k`, the cell is exchanged with its own reflection |
| `colorKey` | P4-W1 | at the exit the grey "not yet examined" colour is keyed out: that region is empty |
| `halftone` | P4-W2 | a picture of the invariant prints only shades of regions, never which values are in them |
| `pixelDissolve` | P4-W3 | the value 7 that a copy-instead-of-swap body loses |
| `zoomBlur` | P6-W3 | the fast-forward through 20,000 random runs |

All six allotted effects are used.

- **One video, standalone.** It never refers to any other video or to its source. The screen and the voiceover never say homework, assignment, exam, course, class, lecture, the book or textbook, exercise or page numbers, or a submission system, and never name a person or publication. The task is put on screen in full (the Toolkit card *The task*). The proof rules it leans on are put on the Toolkit card *Proving a loop*, "in spirit": assignment, sequence, if, while with an invariant, and a variant for termination.
- **The one big task is cut into six question cards**, each with its own pause, in the order a solver would write the answer: (1) pre- and postcondition; (2) the loop; (3) the invariant kept by both branches; (4) the exit gives the postcondition, including the permutation property that a picture omits; (5) termination; (6) tests and why each.
- **Model answers are short and concrete.** Every step has one line of reasoning and one picture. Every array on screen is one that was run (Appendix A).
- **Short gaps between frames:** about 0.6 s after each frame's narration, no end holds.
- **Mono rules:** JetBrains Mono for code; C11; ≤ ≥ ≠ in prose and assertions, `<=` `>=` `!=` in code; ⇒, never ⟹; 1/2, never ½. Array slices are written `A[m..i]` in prose and assertions; an empty slice (like `A[m..m−1]`) is said aloud as "empty".

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~12:52. That is about 12 min 13 s of narration (9,901 characters) at 13.5 characters per second, plus 6 pauses of 4 s and 25 frame gaps of 0.6 s. See the runtime table at the end. |
| **Assumed audience** | Students who have seen assertions, loop invariants and C, and want to practise building a loop from a given invariant and arguing it correct. The Toolkit cards recap what is needed without teaching it from scratch. |
| **Promise** | One loop, six questions: the question, four seconds to try it, the worked answer, and one line on why it works. |
| **One-line answer** | Start with both known regions empty; look at one more cell per pass; if it's smaller than `v`, swap it to the end of the small region; stop when nothing is left to look at. |

### 0.1 The frames

| # | Slide | Content | Pause |
|---|---|---|---|
| 1 | S0 | Intro | |
| 2 | A | Toolkit: proving a loop | |
| 3 | B | Toolkit: the task | |
| 4–6 | P1 | Pre- and postcondition: Q, W1 precondition, W2 postcondition | 1 |
| 7–10 | P2 | The loop: Q, W1 start, W2 guard and body, W3 a run | 1 |
| 11–14 | P3 | Kept by every pass: Q, W1 `A[k] ≥ v`, W2 `A[k] < v`, W3 the self-swap | 1 |
| 15–18 | P4 | The exit: Q, W1 `k = n+1`, W2 what a picture can't show, W3 why it's a permutation | 1 |
| 19–20 | P5 | It stops: Q, W1 the variant | 1 |
| 21–24 | P6 | Tests: Q, W1 the test list, W2 which slip each catches, W3 random runs | 1 |
| 25 | S1 | Outro | |

### 0.2 Terminology (each said once, where it's introduced)
- **Precondition / postcondition:** what must hold before the code runs / what the code guarantees when it finishes.
- **Invariant:** a condition true at the top of the loop, before every test of the guard.
- **Guard:** the loop's test (`k <= n`).
- **Variant:** an integer that is never negative while the loop runs and drops on every pass, so the loop can't run forever.
- **Partial correctness:** if it finishes, the postcondition holds. **Total correctness:** partial correctness, and it finishes.
- **Permutation:** the same values, each as many times as before, possibly in a different order.

### 0.3 Notation on screen
- **Assertions** in grey braces `{ … }` above or below the statement they belong to.
- **Working:** one step per line, its reason in small grey text to the right; never more than ~6 lines of working or ~12 lines of code at once.
- **Answers:** in the green answer box (R4). A tempting wrong answer gets a red ✗ and a one-line reason.
- **Program runs:** a terminal pane, `$ ./partition` then the printed lines.
- **The array picture** as R8 throughout.

### 0.4 The frame template
1. **Question frame (Q).** The top-left tag reads *Problem k of 6*. The card holds the question. The VO reads it in plain words, then "Pause the video and try it." the first time, and "Your turn." or "Try it." after that. Then `<gap 4>`: 4 s of silence with the countdown ring.
2. **Work frame(s) (W).** The question shrinks to a strip along the top and the working builds below it. The answer lands in the green box.
3. **Takeaway (T).** The last work frame ends with one sentence in a banner, read by the VO.

---

## S0. Intro (~25 s)
- Title card *Pause and Build: Smaller to the Left*; the four-step strip *Question → 4 s → Answer → In plain words*.
  - VO: "One loop, built from its invariant. It takes a stretch of an array and a value, v, and moves everything smaller than v to the left. It's the step at the heart of quicksort. There are six questions on the way. After each one you'll get four seconds of quiet: pause the video, work it out, and then we'll build the answer together."

*Animation, slide S0 · Smaller to the Left*
- The title types in. Under it, a single horizontal **abacus rod** with four beads, each bead carrying one step of the strip: *Question*, *4 s*, *Answer*, *In plain words* (*illustration*).
- The beads start bunched at the right end. On "moves everything smaller than v to the left" they slide left one by one, each clicking against the one before, until all four sit at the left end in reading order.
- On "four seconds of quiet" the *4 s* bead shows a tiny complete ring (static); on "build the answer together" the rod's frame fades to a hairline.
- End state: the title above, four beads at the left of the rod. Nothing moves after "together".

## A. Toolkit: proving a loop (~50 s)
- Card rows:
  1. **`{P} S {Q}`:** if `P` holds before `S` runs, then `Q` holds after, if `S` finishes.
  2. **Assignment and sequence:** check each statement in turn, each one's "after" becoming the next one's "before".
  3. **if:** both branches must reach `Q`; one may assume the test was true, the other that it was false.
  4. **while, with an invariant `I`:**
     - **start:** the code before the loop makes `I` true;
     - **every pass:** `I` and the guard true before the body ⇒ `I` true after it;
     - **exit:** `I` true and the guard false ⇒ the postcondition.
  5. **It stops:** a **variant**, an integer that is never negative while the loop runs and drops on every pass.
  - Total correctness is all of these together.
  - VO: "The first toolkit: how to argue a loop is right. An assertion in braces says what's true at that point. A statement takes the assertion before it to the assertion after it, and a sequence just chains these. An if must reach its goal down both branches, knowing the test came out true in one and false in the other. A while loop gets an invariant. Three checks make it work: the code before the loop makes the invariant true; every pass keeps it true; and when the guard fails, the invariant gives you the postcondition. That's partial correctness. For total correctness, the loop must also stop. For that, find a variant: a whole number that can't go negative and drops on every pass."

*Animation, slide A · Toolkit: proving a loop*
- The Toolkit card (R6) prints its rows on their phrases. Beside it, a **clipboard** with four empty checkboxes appears on "Three checks". The rows *holds at the start*, *kept by every pass* and *exit gives the goal* write themselves on "makes the invariant true", "keeps it true" and "gives you the postcondition". The fourth row, *it stops*, writes on "the loop must also stop".
- On "partial correctness" a light bracket groups the first three rows. On "total correctness" a second bracket takes in all four.
- On "a whole number that can't go negative" the clipboard shrinks and pins itself at the bottom right, where it stays for the rest of the video as R7 with all boxes empty.

## B. Toolkit: the task (~60 s)
- Card rows:
  1. **Given:** a global integer array `A`, indices `m` and `n`, and a value `v`. **Return:** an index `i`.
  2. **Goal:** rearrange `A[m..n]` so that everything in `A[m..i]` is `≤ v` and everything in `A[i+1..n]` is `≥ v`.
  3. **Invariant to use:** `m ≤ i+1 ≤ k ≤ n+1`; everything in `A[m..i]` is `< v`; everything in `A[i+1..k−1]` is `≥ v`; and `A[m..n]` holds the same values as at the start, possibly reordered.
  4. **How to make progress:** the unexamined area is `A[k..n]`. Shrink it by moving `k` up one. If `A[k] < v`, put the invariant back by exchanging `A[k]` with `A[i+1]`.
- The picture: one bar of cells `m … n` with teal `< v` from `m` to `i`, amber `≥ v` from `i+1` to `k−1`, hatched grey from `k` to `n`.
  - VO: "The second toolkit is the task itself. A is a global array of integers. We're given two positions, m and n, and a value v. We must rearrange the stretch from m to n so that, for some position i we hand back, everything up to i is at most v, and everything after it is at least v. We're also told how to get there. We'll use two positions, i and k. From m to i, everything is known to be smaller than v. From i plus one up to just before k, everything is known to be at least v. From k to n is the part we haven't looked at yet. And through all of this, the stretch holds the same values it started with. To make progress, look at A of k and move k up by one. If A of k was smaller than v, first swap it with A of i plus one."

*Animation, slide B · Toolkit: the task*
- R6 card on the left; its rows print on their phrases. On the right, eight cells of `A` rise out of a dark floor **like piano keys pressing up** in order, each to its value's height: `7 2 9 4 4 1 8 3` (the worked example; *illustration* until P2-W3 runs it). `m` appears over the first key and `n` over the last on "two positions, m and n". The `v` line draws across at height 4 on "a value v".
- On "From m to i" a teal tint washes over a short run of keys from the left. On "up to just before k" an amber tint follows. On "haven't looked at yet" the rest takes the hatched grey. The carets `i` and `k` slide in beneath (R8). The tints here are schematic (*illustration*) and labelled *the invariant's shape*.
- On "the same values it started with" a faint dotted outline around all eight keys pulses once.
- On "look at A of k and move k up by one" the `k` caret nudges one key right and back, a hint of the motion only. Then the keys sink back to a neutral row, ready for Problem 1.

## Problem 1. Pre- and postcondition (~1 min 25 s)

**P1-Q**
- Card: *Write a precondition for the start of `partition`'s body and a postcondition for its end. They should mention `A`, `m`, `n`, `v` and `i`.*
  - VO: "Problem one. Before writing any code, say exactly what partition needs and what it promises. Write a precondition for the start of its body, and a postcondition for the end, in terms of A, m, n, v and i. Pause the video and try it." `<gap 4>`

*Animation, slide P1-Q · Q: pre- and postcondition*
- R1: the card deals in and prints as read. On "needs" and "promises" those two words underline, grey then green, in the card text. Nothing else.
- On "Pause the video" everything stops; R2 runs alone for 4 s.

**P1-W1: the precondition**
- `{ m ≤ n+1  and  A[m..n] = A₀[m..n] }`
- Two grey lines:
  - `m ≤ n+1` allows the empty stretch, `m = n+1`, and rules out a nonsensical one;
  - `A₀` names the original contents, so the postcondition can talk about them.
  - VO: "The precondition is short. First, m is at most n plus one. That allows an empty stretch, when m is n plus one, and rules out anything stranger. Second, we give a name to what's there at the start: call the original contents A-nought. Nothing in the program uses A-nought; it's there so the postcondition can say that the values were kept."

*Animation, slide P1-W1 · W: the precondition*
- R3: the card shrinks to the strip. The assertion types in.
- On "give a name to what's there at the start" an **inventory manifest** slides out from the keys: a narrow paper list headed *A₀*, one line per value, `7, 2, 9, 4, 4, 1, 8, 3`, each line ticking in as its key briefly lights. On "so the postcondition can say" the manifest folds once into an envelope marked *A₀* and tucks into the top right corner, where it waits for Problem 4.

**P1-W2: the postcondition**
- `{ m−1 ≤ i ≤ n  and  every A[j], m ≤ j ≤ i, is ≤ v  and  every A[j], i+1 ≤ j ≤ n, is ≥ v  and  A[m..n] is a permutation of A₀[m..n] }`
- Grey line: *cells outside `m..n` are unchanged* (the loop never touches them; checked in Problem 4).
- Red ✗ beside a run of the code *set every cell to `v`, return `m−1`*: on `7 2 9 4` with `v = 4` it gives `4 4 4 4` and `i = −1`, which meets everything except the permutation clause.
- Green box: **range of `i` · left part `≤ v` · right part `≥ v` · the same values.**
  - VO: "The postcondition has four parts. i lies between m minus one and n; m minus one means the left part is empty. Everything from m to i is at most v. Everything from i plus one to n is at least v. And the last part is the one people forget: the stretch is a permutation of A-nought, the same values, only reordered. Without it, here's a program that meets the promise: set every cell to v and return m minus one. Four, four, four, four is certainly at most four on the left and at least four on the right. The permutation clause is what rules it out."
- **T:** *A postcondition without "same values" can be met by destroying the data.*

*Animation, slide P1-W2 · W: the postcondition*
- The four clauses print one per phrase ("i lies between", "at most v", "at least v", "a permutation of A-nought"). On "the one people forget" the fourth clause gets a soft green underline.
- On "set every cell to v" the four keys `7 2 9 4` are shown as **communicating vessels**: tall glass columns joined by a pipe along their base (*illustration*). On "four, four, four, four" a valve opens and the levels flow into each other until every column stands exactly on the `v` line at 4. The 9 and 7 drain down and the 2 fills up.
- On "certainly at most four" the levelled columns pass both inequality clauses with a tick each. On "rules it out" the fourth clause flashes against them and R4's red ✗ lands beside the vessels. Then the green box lands, and the R5 banner rises on the takeaway.

## Problem 2. The loop (~1 min 50 s)

**P2-Q**
- Card: *Write the body of `partition` in C, using the invariant and the method of making progress: the initial values of `i` and `k`, the loop's guard, and its body. Return `i`.*
  - VO: "Problem two. Now write the code, following the invariant and the method for making progress. Choose starting values for i and k, the loop's guard, and its body. Then return i. Your turn." `<gap 4>`

*Animation, slide P2-Q · Q: the loop*
- R1 card. On "starting values", "guard" and "body" three blank slots appear under the card text, labelled with those words, empty grey outlines. Nothing else.
- R2 alone during the gap.

**P2-W1: the start**
- `int i = m - 1, k = m;`
- `{ m ≤ i+1 = m ≤ k = m ≤ n+1 }`: true by the precondition.
- `A[m..i]` and `A[i+1..k−1]` are both `A[m..m−1]`, which is empty: "everything in an empty stretch is `< v`" is true, and so is "`≥ v`". Nothing has moved, so it's a permutation.
  - VO: "To start, make both known regions empty: i is m minus one and k is m. Check the invariant. m is at most i plus one, which is m; that's at most k, which is m; and that's at most n plus one, by the precondition. Both regions run from m to m minus one, so they're empty, and a claim about every element of an empty region is automatically true. Nothing has moved yet, so the values are still a permutation of the original. The first check is done."

*Animation, slide P2-W1 · W: the start*
- R3 strip. The line of code types into the first slot.
- The teal and amber regions are drawn as two **accordion bellows** along the bottom of the keys, each pleated and labelled. On "make both known regions empty" both bellows squeeze shut to zero width at the left edge with a soft puff, leaving the carets `i` (one place left of `m`, in the margin) and `k` (under `m`). All eight keys go hatched grey.
- On "automatically true" a pair of empty braces `{ }` lights green under the closed bellows.
- On "The first check is done" R7's first row ticks.

**P2-W2: the guard and the body**
```c
int partition(int m, int n, int v) {
  int i = m - 1, k = m;
  while (k <= n) {
    if (A[k] < v) {
      int t = A[i + 1]; A[i + 1] = A[k]; A[k] = t;
      i = i + 1;
    }
    k = k + 1;
  }
  return i;
}
```
- Grey notes: *guard: there's still something to look at, `A[k..n]` not empty* · *body: the method of progress, word for word*.
  - VO: "The guard: keep going while there's something left to look at, which is while k is at most n. The body follows the method of progress exactly. If A of k is smaller than v, swap it with A of i plus one and move i up. Either way, move k up. When the loop ends, return i."

*Animation, slide P2-W2 · W: the guard and the body*
- The code types in, filling the remaining two slots.
- To the right, a single key labelled `A[k]` and a **limbo bar** set at height `v` (the `v` line made solid, with two posts). On "If A of k is smaller than v" a short key ducks under the bar, turning teal as it passes. On "Either way" a tall key comes up to the bar, can't pass, and steps aside, turning amber.
- On "return i" the `return i;` line underlines. The limbo bar folds its posts down.

**P2-W3: a run**
- `v = 4`, `A[0..7] = 7 2 9 4 4 1 8 3`, `m = 0`, `n = 7`. The eight passes, as printed by `check/partition-trace.txt`:

| pass | `A[k]` | action | `i` | `k` after | array |
|---|---|---|---|---|---|
| 1 | 7 | leave | −1 | 1 | 7 2 9 4 4 1 8 3 |
| 2 | 2 | swap `A[0]`, `A[1]` | 0 | 2 | 2 7 9 4 4 1 8 3 |
| 3 | 9 | leave | 0 | 3 | 2 7 9 4 4 1 8 3 |
| 4 | 4 | leave | 0 | 4 | 2 7 9 4 4 1 8 3 |
| 5 | 4 | leave | 0 | 5 | 2 7 9 4 4 1 8 3 |
| 6 | 1 | swap `A[1]`, `A[5]` | 1 | 6 | 2 1 9 4 4 7 8 3 |
| 7 | 8 | leave | 1 | 7 | 2 1 9 4 4 7 8 3 |
| 8 | 3 | swap `A[2]`, `A[7]` | 2 | 8 | 2 1 3 4 4 7 8 9 |

- Green box: **returns `i = 2`: `2 1 3` are below 4; `4 4 7 8 9` are at least 4.**
  - VO: "Let's run it on seven, two, nine, four, four, one, eight, three, with v equal to four. Seven is not smaller, so k just moves on. Two is: it swaps with the seven, and i moves to it. Nine, four and four are all at least four, so they're left where they are. Note the fours: equal to v goes to the right. Then the one swaps with the seven, and finally the three swaps with the nine. k has passed n, and the function returns two. Two, one and three on the left; four, four, seven, eight and nine on the right."
- **T:** *Each pass looks at one cell; only a cell smaller than `v` ever moves.*

*Animation, slide P2-W3 · W: a run*
- The keys rise again to `7 2 9 4 4 1 8 3`. Under them, a **two-pen chart recorder**: a strip of graph paper scrolling left, with a teal pen tracing `i` and an amber pen tracing `k` as step lines, one step per pass. The pens move only when their variable changes, so the teal line stays flat on the "leave" passes.
- Each pass on its words: the `k` caret moves to the key; a key that's `≥ v` gets an amber tint and the caret moves on. A key `< v` and the first amber key exchange places with a quick vertical cross-fade (they lift a few pixels, trade positions and drop), and the teal region grows by one. On "Note the fours" the two 4s glow faintly amber, sitting level with the `v` line.
- On "returns two" the recorder stops with the teal pen at 2 and the amber pen at 8. On "Two, one and three on the left", **`shine`** (its only use) sweeps once across the finished keys, teal half then amber half. The R4 box lands; the R5 banner rises.

## Problem 3. Kept by every pass (~1 min 40 s)

**P3-Q**
- Card: *Show that one pass of the body keeps the invariant: assume the invariant and `k ≤ n` at the top, and show the invariant holds again after `k = k + 1`. There are two cases.*
  - VO: "Problem three. Show that every pass keeps the invariant. Assume the invariant holds and k is at most n at the top of the body. Show it holds again at the bottom. There are two cases, one for each way the if can go. Try it." `<gap 4>`

*Animation, slide P3-Q · Q: kept by every pass*
- R1 card. On "two cases" the card text splits visually: a hairline drops down its middle and the words "two cases" sit astride it. Nothing else.
- R2 alone.

**P3-W1: case `A[k] ≥ v`**
- Before: teal `A[m..i]`, amber `A[i+1..k−1]`, and `A[k] ≥ v`.
- After `k = k + 1`: amber is `A[i+1..k]` in the old numbering, which is `A[i+1..k−1]` in the new numbering. All of it is `≥ v`.
- Bounds: `k ≤ n` before, so the new `k` is `≤ n+1`; `i` is unchanged. Nothing moved, so the values are still a permutation.
  - VO: "Case one: A of k is at least v. The body skips the swap and only moves k up. The amber region now reaches one cell further, and the cell it gained is A of k, which is at least v. So the amber claim still holds. Since k was at most n, the new k is at most n plus one, and nothing else changed. Invariant kept."

*Animation, slide P3-W1 · W: case A[k] ≥ v*
- R3 strip. A close-up of the boundary: the end of the amber region and the next grey key, which is tall (`≥ v`, *illustration*: three keys either side).
- On "reaches one cell further" the amber region **zips over** the tall key like a zipper closing one tooth: a slider runs one cell right, the teeth mesh, and the key takes the amber tint. The `k` caret rides along under the slider.
- On "at most n plus one" the bound line types in grey. On "Invariant kept" the amber region's outline firms up.

**P3-W2: case `A[k] < v`**
- The swap puts `A[k]` (which is `< v`) at position `i+1`, and puts the old `A[i+1]` (the first amber cell, `≥ v`) at position `k`.
- `i = i + 1` then takes `A[i+1]` into teal: teal is now `A[m..i]`, all `< v`.
- `k = k + 1` then takes position `k` (holding a value `≥ v`) into the far end of amber: amber is `A[i+1..k−1]`, all `≥ v`.
- Bounds: the new `i+1` is the old `i+2`, which is at most the old `k+1`, the new `k`. The swap exchanges two cells inside `m..n`, so the values are still a permutation.
- Green box: **the small value joins the left; the first big value moves to the back of the big region.**
  - VO: "Case two: A of k is smaller than v. The swap sends this small value to position i plus one, just past the small region, and sends what was there, the first cell of the big region, back to position k. Moving i up takes the small value into the small region. Moving k up takes the big value, now at k, into the far end of the big region. Each region's claim still holds. One more thing: a swap only exchanges two values, so the stretch still holds the same values."
- **T:** *The swap trades the big region's first cell for the small value, so both claims survive.*

*Animation, slide P3-W2 · W: case A[k] < v*
- Close-up: teal region, then amber region (three keys), then a short grey key at `k`.
- On "sends this small value to position i plus one": **leapfrog**. The short key jumps over the whole amber block in a low arc and lands just past the teal region, while the first amber key slides along the floor to the spot the short key left. Neither motion has been used before: this is the only arc in the video.
- On "takes the small value into the small region" the teal tint spreads onto the landed key and the `i` caret steps right. On "into the far end of the big region" the amber tint stretches over the slid key and the `k` caret steps right.
- On "the same values" the dotted outline around the stretch (from slide B) pulses once. The R4 box lands; the R5 banner rises.

**P3-W3: when `i+1 = k`**
- If the amber region is empty, `i+1 = k`, and the swap exchanges `A[k]` with itself. It does nothing, and the case-two argument still holds: `i` and `k` both move up and the small value joins teal.
- This happens in the run's first swaps if the array starts with small values. For example, `1 2 7 8` with `v = 5` swaps `A[0]` with itself, then `A[1]` with itself.
  - VO: "There's one corner to check. If the big region is empty, i plus one equals k, and the swap exchanges a cell with itself. That changes nothing, which is fine: the argument for case two still goes through. An already-partitioned array, one, two, seven, eight, with v equal to five, starts with two of these."
- **T:** *A swap with itself is harmless; the argument doesn't need the two positions to differ.*

*Animation, slide P3-W3 · W: the self-swap*
- The keys `1 2 7 8` with the `v` line at 5. The teal region is empty and the amber region is empty, so both carets point at `A[0]`.
- On "exchanges a cell with itself", **`mirror`** (its only use) reflects the key in a vertical axis through its own centre. The reflection and the key trade places and coincide; the key is visibly unchanged.
- On "starts with two of these" the same happens, quieter (no effect, just a soft blink), for `A[1]`, and the teal tint covers `1 2`. R5 banner.

## Problem 4. The exit (~2 min 15 s)

**P4-Q**
- Card: *When the loop stops, show that the invariant and the failed guard give the postcondition. Include the requirement that the values are the original ones, reordered, which a picture of the invariant does not show.*
  - VO: "Problem four. When the loop stops, the guard is false. Show that the invariant together with the false guard gives the postcondition, all four parts of it. That includes the part about keeping the same values. Try it." `<gap 4>`

*Animation, slide P4-Q · Q: the exit*
- R1 card. On "all four parts of it" four small empty pips appear in a row under the card. Nothing else.
- R2 alone.

**P4-W1: `k = n+1`**
- The guard `k <= n` is false, so `k > n`; the invariant gives `k ≤ n+1`. So **`k = n+1`**.
- The amber region `A[i+1..k−1]` is then `A[i+1..n]`: everything after `i` is `≥ v`.
- Teal `A[m..i]` is `< v`, so certainly `≤ v`.
- `m ≤ i+1 ≤ n+1` gives `m−1 ≤ i ≤ n`.
  - VO: "The guard failed, so k is greater than n. The invariant says k is at most n plus one. So k is exactly n plus one, and the region we hadn't looked at is empty. Now the big region runs from i plus one all the way to n: everything after i is at least v. Everything up to i is smaller than v, so it's certainly at most v. And from m at most i plus one at most n plus one, i lies between m minus one and n. That's three parts of the postcondition."

*Animation, slide P4-W1 · W: k = n+1*
- The final keys of the run `2 1 3 4 4 7 8 9`, with the hatched grey region drawn as a strip of colour along the floor even though it is now zero-width: a thin grey sliver at the right edge.
- On "the region we hadn't looked at is empty", **`colorKey`** (its only use) keys out the grey: the sliver and every remaining trace of hatch vanish from the picture, leaving only teal and amber.
- On "everything after i is at least v", "certainly at most v" and "between m minus one and n" three of the four pips from the question card fill green. The fourth stays empty.

**P4-W2: what a picture can't show**
- The invariant's picture shows three coloured regions. It tells you which *positions* hold small values and which hold big ones. It can't show *which values* those are, or that none were lost or copied.
- The fourth part of the postcondition, "a permutation of `A₀[m..n]`", has to come from the invariant's last clause, and that clause has to be checked for every pass, not read off the picture.
  - VO: "The fourth part is the one a picture can't carry. Draw the invariant as three coloured regions, and you see where the small values are and where the big ones are. You don't see which values they are. A picture would look exactly the same if a value had been lost and another copied twice. So the last part of the postcondition has to come from the invariant's last clause: the stretch holds the same values it started with. And that clause has to be shown for every pass."

*Animation, slide P4-W2 · W: what a picture can't show*
- The partitioned keys, with their numbers. On "Draw the invariant as three coloured regions" the image is run through **`halftone`** (its only use): the keys become fields of teal and amber dots, as if printed, and the numbers dissolve into the dot screen. Only the shapes of the regions remain.
- On "a value had been lost and another copied twice" a second halftone print slides in beside the first, made from a different array (`2 2 3 4 4 7 8 9`, *illustration*). The two prints are indistinguishable.
- On "has to be shown for every pass" the halftone lifts off and the numbered keys show through again.

**P4-W3: why it's a permutation**
- The only statements that change `A` are the three that swap `A[i+1]` and `A[k]`. A swap exchanges two values: it keeps every value, the same number of times. Both positions lie in `m..n`, because `m ≤ i+1 ≤ k ≤ n` inside the loop, so the cells outside `m..n` are never touched either.
- The start makes the clause true (nothing moved), every pass keeps it (a swap or nothing), so the exit has it.
- Red ✗: a body that *copies* instead of swapping, `A[i+1] = A[k]`, keeps the coloured picture correct and loses values. On `7 2` with `v = 4` it returns `i = 0` and leaves `2 2`: the 7 is gone.
- Green box: **swaps only, inside `m..n` ⇒ same values, outside untouched.**
  - VO: "Here's the check. The only statements that change A are the three that swap A of i plus one with A of k. A swap keeps every value, the same number of times. Both positions are between m and n, so nothing outside the stretch is ever touched. The start keeps the values, since nothing has moved, and each pass keeps them, with a swap or with nothing. So the exit keeps them, and that's the fourth part. Compare a body that copies instead of swapping. On seven, two, with v equal to four, it writes two over the seven and returns zero. The colours look right: the two on the left is small. But the seven is gone."
- **T:** *The coloured picture is a reminder, not a proof: the "same values" clause must be checked on its own.*

*Animation, slide P4-W3 · W: why it's a permutation*
- The envelope *A₀* from P1-W1 comes back out of the corner and unfolds as the manifest, now laid out as a **fingerprint strip** under the keys: the original values in sorted order, `1 2 3 4 4 7 8 9`, each as a small fixed ridge. On "A swap keeps every value" two keys trade places above the strip and the strip doesn't change.
- On "nothing outside the stretch" two dim guard keys appear at either end, outside `m` and `n`, and stay dim.
- On "Compare a body that copies" the scene cuts to two keys `7 2`. On "writes two over the seven" the 7 key breaks up in **`pixelDissolve`** (its only use) and a second 2 forms in its place. The fingerprint strip under them shows a ridge missing at 7 and a doubled ridge at 2. The fourth pip from the question card turns red for the copy version. R4 ✗ lands. Then the cut returns to the real loop, the fourth pip fills green, and R7's second and third rows tick together on "that's the fourth part". The R5 banner rises.

## Problem 5. It stops (~50 s)

**P5-Q**
- Card: *Show that the loop terminates for every input that meets the precondition.*
  - VO: "Problem five. Partial correctness only says what's true if the loop finishes. Show that it does finish, for every input that meets the precondition. Your turn." `<gap 4>`

*Animation, slide P5-Q · Q: it stops*
- R1 card. On "if the loop finishes" the word "if" is set in italics in the card text. Nothing else.
- R2 alone.

**P5-W1: the variant**
- Variant **`n + 1 − k`**.
  - An integer, `≥ 0` whenever the guard is tested (the invariant has `k ≤ n+1`).
  - Every pass ends with `k = k + 1` in both branches, so it drops by exactly 1.
  - It starts at `n + 1 − m`, the length of the stretch, so there are exactly `n − m + 1` passes. There is no inner loop, so each pass finishes.
- Red ✗: *"`i` goes up, so it stops"*. On a pass with `A[k] ≥ v`, `i` doesn't move.
- Green box: **`n + 1 − k` ≥ 0, and it drops by 1 on every pass ⇒ at most `n − m + 1` passes.**
  - VO: "Take as the variant n plus one minus k: the number of cells not yet examined. It's a whole number. The invariant keeps k at most n plus one, so it's never negative. And every pass, whichever branch it takes, ends by moving k up, so the variant drops by exactly one. It starts at the length of the stretch, so the loop runs exactly that many times. Don't use i for this: when A of k is at least v, i doesn't move at all."
- **T:** *Count what's left to look at: it can't go below zero and it shrinks every time.*

*Animation, slide P5-W1 · W: the variant*
- An **hourglass** beside the keys holds eight grains (*n + 1 − k = 8* at the start, labelled). On "drops by exactly one" the `k` caret steps once, and exactly one grain falls through the neck. This repeats for three more passes in quickening rhythm, so four grains are left above.
- On "never negative" a grey line marks the bottom of the upper bulb as *0*.
- On "Don't use i" a small teal `i` counter beside the hourglass is shown for two passes where it stays put while grains fall; the R4 ✗ lands by it. On the takeaway, R7's fourth row ticks; the R5 banner rises.

## Problem 6. Tests (~2 min 10 s)

**P6-Q**
- Card: *Devise a set of tests for `partition`, explain why you chose each one, and show the results.*
  - VO: "Problem six. A proof says the design is right; tests check the code you actually typed. Choose a set of tests, say why each one is there, and show what they print. Try it." `<gap 4>`

*Animation, slide P6-Q · Q: tests*
- R1 card. On "why each one is there" the word "why" sets in bold green. Nothing else.
- R2 alone.

**P6-W1: the tests and why**
- A terminal pane showing `$ ./partition` and these ten lines. Each test checks the full postcondition: the range of `i`, `≤ v` on the left, `≥ v` on the right, the same values (compared after sorting), and the cells outside `m..n` unchanged.

| Test | Input (`v`) | Returns | Why it's there |
|---|---|---|---|
| empty stretch | `m = n+1` (3) | `i = m−1` | the loop must not run at all |
| one cell `< v` | `2` (3) | `0` | smallest stretch, swap with itself |
| one cell `= v` | `3` (3) | `−1` | equal to `v` belongs on the right |
| all `< v` | `1 2 0` (5) | `2` | `i` reaches its top end, `n` |
| all `≥ v` | `5 6 5` (5) | `−1` | `i` stays at its bottom end, `m−1` |
| all equal to `v` | `4 4 4 4` (4) | `−1` | ties, everywhere |
| already partitioned | `1 2 7 8` (5) | `1` | only self-swaps |
| reverse order | `8 7 2 1` (5) | `1` | every small value has to travel |
| negatives, `v` absent | `−3 5 −1 0 9` (1) | `2` | `v` need not be in the array |
| inner stretch only | `9 [1 8 2 7] 0` (5) | `2` | `m > 0`; the cells outside must not move |

  - VO: "Here are ten tests, each chosen for a reason. The empty stretch: the loop shouldn't run at all, and i should come back as m minus one. A single cell smaller than v, and a single cell equal to v, which belongs on the right. All small and all big, which push i to its two extremes, n and m minus one. All equal to v. Already partitioned, which only ever swaps a cell with itself. Reverse order, where every small value has to travel. Negative numbers with a v that isn't in the array. And an inner stretch, with values on either side that must not move. Every test checks the whole postcondition, including the same values and the untouched cells, and all ten pass."

*Animation, slide P6-W1 · W: the tests and why*
- R3 strip. The terminal pane prints its ten lines one per test phrase. Beside the pane, a **test-tube rack** with ten slots: as each line prints, a tube slides into its slot, labelled with the *why* phrase (*i at m−1*, *ties go right*, *must travel*, and so on). Each tube fills with a little teal, a little amber, or both, matching that test's result (the empty-stretch tube stays empty).
- On "all ten pass" every tube gets a small green cap at once.

**P6-W2: which slip each test catches**
- Four slips a programmer might make, each run against the ten tests (from `check/part1-check.c`):

| Slip | Caught by |
|---|---|
| copy `A[i+1] = A[k]` instead of swapping | reverse order · negatives · inner stretch |
| `i = m` instead of `i = m - 1` | 7 of the 10, including the empty stretch |
| guard `k < n` instead of `k <= n` | one cell `< v` · all `< v` · reverse order |
| `A[k] <= v` instead of `A[k] < v` | **none** |

- The last slip still meets the postcondition (the left part only has to be `≤ v`), but it breaks the invariant's `< v`. Only a check of the invariant inside the loop catches it: `check/partition.c` asserts the invariant at every loop head.
  - VO: "Do the tests earn their keep? Try them against slips a programmer might really make. Copying instead of swapping is caught by three of them. Starting i at m instead of m minus one is caught by seven. A guard of k less than n, which skips the last cell, is caught by three. But writing less-than-or-equal in the if is caught by none, and that's correct: the task only asks for at most v on the left. What it breaks is the invariant we were told to use, which says strictly smaller. A test of the result can't see that. An assertion of the invariant at the top of the loop can."
- **T:** *Tests check the promise; only an assertion inside the loop checks the invariant.*

*Animation, slide P6-W2 · W: which slip each test catches*
- The code from P2-W2, small, on the left. For each slip on its phrase, a small red **sticker** with a beetle glyph lands on the offending line, the line changes to the slip, and on the right a **scoreboard** of ten lamps (one per test, in rack order) lights red for each test that catches it: three, then seven, then three. Between slips the sticker peels off and the lamps reset.
- On "caught by none" the sticker lands on `A[k] < v` → `A[k] <= v` and the scoreboard stays dark; a grey *meets the postcondition* tag appears under it.
- On "An assertion of the invariant at the top of the loop can" a small `assert(…invariant…)` line slides in at the top of the loop body, and the scoreboard's frame lights one extra amber lamp labelled *invariant check*. The R5 banner rises.

**P6-W3: random runs**
- Beyond the named tests: 20,000 random stretches of up to 12 values, with random `m`, `n` and `v`. Each run checks the full postcondition, the invariant at every loop head, and the variant's drop on every pass. All pass: 1,531,728 checks in all.
  - VO: "Finally, hand the checking to the machine. Twenty thousand random arrays, random stretches, random values of v. On every one, check the whole postcondition, the invariant at the top of every pass, and that the variant dropped. That's over one and a half million checks, and every one of them passes."

*Animation, slide P6-W3 · W: random runs*
- The terminal pane. On "Twenty thousand random arrays" small arrays flash through the pane one after another, too fast to read, with a run counter climbing in the corner. **`zoomBlur`** (its only use) streaks the stream outward from the centre while it races.
- On "every one of them passes" the stream stops dead and the pane prints *partition: 1531728 checks passed*. The R5 banner rises.

## S1. Outro (~25 s)
- The six problems in one line each: *pre and post · the loop · every pass · the exit · it stops · tests*.
  - VO: "That's the whole loop. Say what it needs and what it promises. Start with both known regions empty. Look at one more cell each time, and swap it left if it's smaller than v. When nothing's left to look at, the invariant hands you the answer. Check the values were kept, count down to show it stops, and test what you typed."

*Animation, slide S1 · Outro*
- The eight keys of the run stand in their final order. On each clause of the VO a one-line summary types under the matching problem's position. The six lines sit beneath the keys like captions, sliding in from the right and settling left, smaller to the left.
- R7's clipboard, fully ticked, is the only other element. Nothing moves after "test what you typed".

---

## Runtime estimate

Narration characters per frame were counted from the VO above. Time = characters ÷ 13.5 + 4 s per pause + 0.6 s per frame gap.

| Section | Frames | Pauses | Est. |
|---|---|---|---|
| S0, A, B | 3 | | 2:10 |
| P1 | 3 | 1 | 1:28 |
| P2 | 4 | 1 | 1:50 |
| P3 | 4 | 1 | 1:42 |
| P4 | 4 | 1 | 2:15 |
| P5 | 2 | 1 | 0:48 |
| P6 | 4 | 1 | 2:12 |
| S1 | 1 | | 0:24 |
| **Total** | **25** | **6** | **~12:52** |

Real eleven_v4 Clyde narration has run 12.4–14.5 characters per second on similar videos, so the rendered video will likely be 11:30–13:00.

---

## Storyboard notes (2026-12-12)

**Files.** All in `video/src`:
- `script.mjs` and `script/p1.mjs` hold the narration and cues.
- `model.ts` computes every array, run, test and slip set on screen and asserts each one against `../check`.
- `motifs.tsx` draws R7 (checklist), R8 (keys, tints, carets, v line), the A₀ envelope and the pips.
- The scenes are in `scenes/a.tsx` to `scenes/d.tsx`, with `scenes/index.ts` and `scenes/thumb.tsx`.
- The storyboard is `storyboard/index.html`.

**Size and runtime.** 25 scenes and 183 stills. The estimate is 14:55, counting bumpers and the end hold.

**Kit changes.**
- Copper accent `#d08a4e` on cards, strips, the pill and bumpers.
- `Fx` skips an effect that is off or fully transparent.
- Question cards can set a word in italics.
- Timing assumes 13.5 characters per second.
- Stills render at full size, then shrink.

**Deviations from the outline.**
1. The seven takeaway lines are read aloud on a `{tk}` cue. The template in 0.4 asks for this, but the VO quotes leave them out. This adds about 46 s and is the main reason the estimate is over 12:52.
2. Two question cards gained a clause so their animations have a word to act on:
   - P1-Q now starts "Say exactly what partition needs and what it promises".
   - P5-Q now starts "Partial correctness only says what holds if the loop finishes."
3. P4-W3 runs in narration order.
   - On "that's the fourth part", the fourth pip turns green and R7 rows 2 and 3 tick.
   - Then the copy demo plays: the 7 dissolves, a red pip appears on a separate "copy version" row, and the ✗ lands on "gone".
   - The scene ends on the demo instead of cutting back.
4. P5-W1 shows the `i` counter as a record of passes 3 and 4 ("i = 0 → 0", a grain fell). Two more live passes would have left two grains, not four.
5. P2-W3:
   - The pens stay still at the right and the paper scrolls.
   - The VO never names pass 7 (the 8, left in place), so it animates 42 frames before `{p8}`.
6. Smaller changes:
   - B's schematic tints sit on the example keys, labelled "the invariant's shape" with an illustration tag.
   - P2-W1's bellows start open and squeeze shut 40 frames into the scene.
   - P6-W1's tube labels are shortened to fit vertically.
   - P6-W3 has no banner, because the outline gives no takeaway for it.
   - The A₀ envelope waits at the right end of the question strip.
   - R7 sits at y 728, clear of the banner.
   - Checklist clearance, checked on every scene's end state. Three scenes needed moves:
     - P1-W2: the vessels moved right to x 1110 and the answer box narrowed to 900 px, so neither the box nor the v line touch. The vessels' `i = −1` moved up beside the illustration tag as "gives i = −1".
     - P3-W2: the answer box narrowed to 520 px.
     - P6-W2: the note rows moved up 26 px.

**Effects.** Each is used once, as allotted:
- `shine`: progress 0 → 1 over 40 frames from `{halves}`.
- `mirror`: a horizontal mirror on `A[0]`, position 1 → 0.5 → 1.
- `colorKey`: removes a solid grey sliver and floor marks; similarity ramps 0 → 0.13.
- `halftone`: fades in over both prints. The printed version uses solid region colours (dots 15, spacing 13); with the translucent tints the dots were too faint.
- `pixelDissolve`: on the copied-over 7.
- `zoomBlur`: up to 34 px while the random stream runs.

---

## Video (2026-12-12)

Voiced with Clyde on eleven_v4 (about 11.3k characters billed) and rendered at 1080p30: **13:23** (narration 12:54), 9 chapters, 6 four-second pauses. The countdowns are silent and the ring is on screen through each one. The transcript check found one real problem: a lone "m" at the edge of a sentence was heard as "n" four times in S0202 and S0302. Those lines now say "position m …" and "k is m as well", and they were re-voiced. The other differences were spelling only (postcondition, coloured). The storyboard was rebuilt at voiced timing (183 stills), and no visual fixes were needed. `video/tools/meta.mjs` maps spoken forms to written ones in the captions (A of k → A[k], A of i plus one → A[i + 1], A-nought → A₀, n plus one → n + 1, m minus one → m − 1, less-than-or-equal → <=).

Files: `out/pause-and-build-1.mp4` (+ `chapters.txt`, `pause-and-build-1.srt`), hard-linked as `deck/video.mp4` next to `thumb.jpg`, `chapters.js`, `video.json`, `captions.vtt` and `index.html`.

## Appendix A. Checks and source notes

### A.1 What was run
| File | What it checks | Result |
|---|---|---|
| `check/partition.c` | The program with the invariant asserted at every loop head (bounds, `< v` region, `≥ v` region, permutation by sorted comparison), the variant checked to drop and stay ≥ 0, the postcondition, the cells outside `m..n` unchanged. 10 named tests with expected `i`, the worked example, 20,000 random runs. clang `-fsanitize=address,undefined`. | 1,531,728 checks pass |
| `check/partition-trace.txt` | The eight passes of the worked run (P2-W3). | `i = 2`, `2 1 3 4 4 7 8 9` |
| `check/part1-check.c` | The exact code shown on screen (inline swap with `t`) against the postcondition on the 10 tests and 20,000 random runs. The worked example. "Fill with `v`" meets the postcondition only without its permutation clause (`4 4 4 4`, `i = −1`). Copy-instead-of-swap on `7 2`, `v = 4` gives `i = 0`, `2 2`. Which of the 10 tests catch each slip: copy (3), `i = m` (7), `k < n` (3), `<=` (none). It also checks a fifth slip, swapping with `A[i]`, which the outline doesn't show. | 20,014 checks pass |

Every number and array on screen comes from these runs. P3-W1, P3-W2 and P5-W1 use schematic keys labelled *illustration*. P4-W2's second print (`2 2 3 4 4 7 8 9`) is an invented array labelled *illustration*.

### A.2 Source notes
- **The task's goal and the invariant differ on purpose.** The goal asks for `≤ v` on the left. The invariant keeps `< v` there, which is stronger and therefore fine. P1-W2 states the postcondition as the task does (`≤ v`). P6-W2 shows that a `<=` slip meets the goal but breaks the given invariant, and that only an in-loop assertion catches it.
- **The picture.** The task's own description warns that the usual picture of the invariant omits the permutation property. P4-W2 makes this the point of a slide, without referring to any source picture.
- **The empty stretch.** The invariant `m ≤ i+1 ≤ k ≤ n+1` needs `m ≤ n+1`. The precondition states it, and the empty stretch (`m = n+1`, returning `i = m−1 = n`) is a test.
- **Self-swaps** (`i+1 = k`) are allowed by the method and handled in P3-W3. A program could skip them with an extra test, but the task asks for the method as given, and efficiency is explicitly not the point.
- **Cells outside `m..n`** are not in the task's wording, but they follow from the swap positions and are checked. They appear as a grey line in P1-W2 and are argued in P4-W3.
- **Indices in C.** `A` is a global `int` array. The code uses no bounds of its own: the caller must pass `m` and `n` inside `A`, plus the empty case. This is part of "meets the precondition".
- **No source errors found.** The method, word for word, gives a correct program.

### A.3 Standalone check
The VO and the screen say "the task", "the invariant we were told to use" and "a picture of the invariant". They never say homework, assignment, course, class, the book, an exercise number, a page, a submission system, or a person's or publication's name. "Quicksort" names an algorithm.

---

## Appendix B. Device ledger (one per slide)

| Slide | Device |
|---|---|
| S0 | abacus rod: four step-beads slide left |
| A | clipboard checklist forming (becomes R7) |
| B | piano keys rising to their values; region tints schematic |
| P1-W1 | inventory manifest of A₀ folding into an envelope |
| P1-W2 | communicating vessels levelling at `v` |
| P2-W1 | accordion bellows squeezing shut (empty regions) |
| P2-W2 | limbo bar at height `v` |
| P2-W3 | two-pen chart recorder for `i` and `k`; lift-and-trade swap; `shine` |
| P3-W1 | zipper closing one tooth |
| P3-W2 | leapfrog arc over the amber block |
| P3-W3 | `mirror`: a cell swapped with its reflection |
| P4-W1 | `colorKey` removing the grey region |
| P4-W2 | `halftone` print: shapes without values; two identical prints |
| P4-W3 | fingerprint strip of sorted values; `pixelDissolve` on the lost 7 |
| P5-W1 | hourglass, one grain per pass |
| P6-W1 | test-tube rack, one labelled tube per test |
| P6-W2 | beetle stickers on code lines and a ten-lamp scoreboard |
| P6-W3 | `zoomBlur` on the racing stream of random runs |
| S1 | captions sliding in and settling left |

Q slides use only R1 and R2, plus one small text treatment per card (an underline, a split, pips, italics, blank slots). None of these repeats as a device.
