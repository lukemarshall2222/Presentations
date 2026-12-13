# Pause and Build, Part 3: Follow the Links
### Three worked problems on what a call leaves behind: one fragment under four ways of passing a parameter, then a nested program traced link by link, first with access links and then with a display. Each question gets four seconds of quiet first.

*A worked-problems video, standalone. Its sources are two short problems on parameter passing and run-time frames (the program `M ⊃ P ⊃ Q ⊃ R`, traced with control and access links and then with a display), plus one photographed exercise: a fragment that tells four parameter methods apart. The sources give no answers; the worked answers are in this outline.*

*Every answer was checked by `../check/hw6.py` (33 checks, all pass; Appendix A). It runs the fragment under the four methods, then runs the program with access links and with a display. At every store it checks that the access chain and the display reach the same frame as the lexical ground truth.*

*Animation content: one animation per slide, written directly under each beat as an *Animation, slide …* block. Slide ids: `3·S0` (intro), `3·A` (Toolkit card A), `3·P2-Q3` (Problem 2's third question card), `3·P2-W3` (its work frame), `3·S1` (outro).*

**Animation rules:**
- **One moving idea per slide.** It runs on the words the VO says. The quoted cue words come from the drafted VO and are re-timed to the recorded words in the storyboard. Nothing is scheduled after a slide's last narrated word.
- **Pauses are still.** During each `<gap 4>` only the countdown ring (R2) moves. No question card shows or hints at its answer before the countdown ends.
- **No device twice** in this part, except the recurring elements below and callbacks that are named as callbacks.
  - Devices were checked against the earlier outlines on the same topics: *Pause and Trace*, *A Frame for Every Call*, *One Way In*, *Days Are Not Integers*, *Ten Percent Right* and *Hide What Will Change*. In particular, this part has none of the following: stacked frame cards, sightlines, gutter brackets, a sheaf of arcs, a time axis of call arcs, a switchboard, a contour map, a luggage tag, an elastic band, a stencil, lockstep lanes, a toothed key, chalk, dials, tape, a recipe card, a viewport, a time ruler, or rewinding store takes.
- **Invented pictures are labelled** *illustration*. Every value an animation shows is one already in the slide's checked content.
- **Heavy effects** (`@remotion/effects`) are used once each, for one meaning, for a few seconds. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, CSS transforms).

**Recurring elements** (the only devices that repeat):
- **R1 question card.** It deals in with the tag *Problem k of 3* (or *Problem 2 of 3 · part j of 5*), and its text prints as it is read. Then everything stops.
- **R2 countdown ring.** 4 s, top right; the only motion during a pause.
- **R3 question strip.** On the first work frame, the card shrinks to a strip along the top.
- **R4 answer box and ✗.** A green box lands with a spring. A tempting wrong answer gets a red ✗ and its one-line reason.
- **R5 takeaway banner.** It slides up under the work on the takeaway sentence.
- **R6 Toolkit card.** Its rows print one per phrase, and each Toolkit card has its own device beside the rows.
- **R7 four-step strip.** *Question → 4 s → Answer → In plain words*, in the intro only.
- **R8 the stack as a train** (Problems 2 and 3). The run-time stack is drawn as a train of cars on a track that runs left to right: the oldest record, M, is at the left, and each new record couples on at the right. Each car is one activation record, named on its side (`M1`, `P1`, `Q1`, …) and drawn in its procedure's colour: M slate, P teal, Q violet, R amber-brown.
  - **Control link:** a short steel **coupling**. It always joins a car to the car it was called from, which is its left-hand neighbour.
  - **Access link:** an amber **towline** strung in an arc above the train, from a car's roof to the roof of its enclosing procedure's most recent car. Towlines may arc over several cars.
  - **Frame pointer:** a small white lantern hung on the car that is running. **Stack top:** a buffer stop at the right end of the track.
- **R9 inks** (Problem 1). Value is grey, reference blue, value-result green and name violet. Each method also keeps the icon it gets on the Toolkit card A.

**Heavy effects in this part** (allotted to this part only):

| Effect | Slide | Meaning |
|---|---|---|
| `tint` | 3·P1-W2 | value-result's copy-out overwriting the 5 the procedure stored |
| `radialProgressiveBlur` | 3·B1 | only the record the frame pointer marks is seen directly; everything else must be reached by links |
| `fisheye` | 3·P2-W1 | looking closely at Q's `var x`, the declaration P cannot see |
| `lightTrail` | 3·P2-W4a | the three-hop walk from R1 to M that sets P2's access link |
| `filmBurn` | 3·P2-W4b | P2's record, popped, its access link discarded with it |
| `regionBlur` | 3·P3-W2 | the display's `d[3]` and `d[4]`, stale and unused while P2 runs |

All six are used.

**Shape of the part:**
- **Three problems, two Toolkit groups.**
  - Problem 1, one fragment and four results, has one pause.
  - Problem 2, the program traced with control and access links, has five pauses.
  - Problem 3, the same program with a display, has two pauses.
- **Standalone.** The screen and VO never say homework, assignment, exam, course, class, lecture, textbook or "the book". They never cite an exercise, problem or page number, never mention a submission, and name no person or publication. Problems are numbered within the part.
  - What the questions lean on from outside goes on Toolkit cards:
    - the four parameter methods, with copy-out going to the location computed at the call;
    - the record layout with its two links;
    - nesting depth, the hop rule and address pairs;
    - the display, with the save-and-restore rule.
- **Order of the trace.** Problem 2 takes the assignments in the order their calls *start*: `x := Q` and `w := Q` in P, then `y := R` in Q, then `z := P` in R, then P entered a second time through R's call. That order runs from the simplest link to the hardest. Each assignment's card covers its call, its return and its store. The VO says once (3·P2-W2a/W2b) that Q1's return comes after everything in parts 3 to 5, which happen inside Q1's body.
- **Mono rules.** JetBrains Mono for code. Pascal-style pseudocode as the source writes it (`procedure`, `var`, `begin … end`, `(* … *)`). Use ⇒, never ⟹, and 1/2, never ½. `≤ ≥ ≠` in prose; `:=` for assignment in code.
- **Short gaps between frames:** about 0.6 s after each frame's narration, and no end holds.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~13.5 min (13:33), from the drafted voiceover at 13.5 characters per second, plus 4 s per pause (8 pauses) and 0.6 s per frame (25 frames). Appendix B gives the per-frame count. |
| **Assumed audience** | Students who have met parameter passing and activation records once and want to practise tracing them. The Toolkit cards recap the rules but do not teach them from scratch. |
| **Promise** | The question, four seconds to try it, the worked answer, and one line on why it works. |
| **One-line answer** | A call is a handover and a car coupled onto a train: say what is copied, which car the new car is tied to and why, and how every name finds its cell by counting towlines or reading one display slot. |

### 0.1 Frames

| # | Slide | Frame | Pause |
|---|---|---|---|
| 1 | 3·S0 | Intro | |
| 2 | 3·A | Toolkit: four ways to pass a parameter | |
| 3 | 3·P1-Q | Problem 1: one fragment, four results | ● |
| 4 | 3·P1-W1 | What the fragment needs | |
| 5 | 3·P1-W2 | The four runs | |
| 6 | 3·B1 | Toolkit: a record and its two links | |
| 7 | 3·B2 | Toolkit: depth, hops and addresses | |
| 8 | 3·P2-Q1 | Problem 2, part 1: what the compiler works out | ● |
| 9 | 3·P2-W1 | Four addresses, and the `x` trap | |
| 10 | 3·P2-Q2 | Part 2: `x := Q` and `w := Q` in P | ● |
| 11 | 3·P2-W2a | Calling Q from P | |
| 12 | 3·P2-W2b | Returning, and storing `x` and `w` | |
| 13 | 3·P2-Q3 | Part 3: `y := R` in Q | ● |
| 14 | 3·P2-W3 | Calling R from Q | |
| 15 | 3·P2-Q4 | Part 4: `z := P` in R | ● |
| 16 | 3·P2-W4a | Calling P from R: three hops | |
| 17 | 3·P2-W4b | Returning from P, and storing `z` | |
| 18 | 3·P2-Q5 | Part 5: P entered through R | ● |
| 19 | 3·P2-W5 | Same code, different cars | |
| 20 | 3·C | Toolkit: the display | |
| 21 | 3·P3-Q1 | Problem 3, part 1: the display version | ● |
| 22 | 3·P3-W1 | One lookup per name | |
| 23 | 3·P3-Q2 | Part 2: R calls P, with a display | ● |
| 24 | 3·P3-W2 | Saving and restoring `d[2]` | |
| 25 | 3·S1 | Outro | |

### 0.2 Terminology (each term is said once, on the Toolkit card that introduces it)
- **Formal / actual parameter:** the name in the declaration / the expression in the call.
- **Call-by-value, call-by-reference, call-by-value-result, call-by-name.** These are defined on Toolkit card A. Value-result copies out to the location computed at the call.
- **Activation record:** storage for one call. It holds the function result, the access link, the control link, saved state, parameters and locals.
- **Control link:** points to the caller's record. **Access link:** points to the most recent record of the procedure that textually encloses this one.
- **Frame pointer, stack top:** the two global pointers into the stack.
- **Nesting depth:** 1 for the main program, one more for each level of nesting.
- **Address pair** (hops, offset): how many access links to follow, then which slot.
- **Display:** a global array `d[1..4]`; `d[i]` points to the most recent record at depth `i`.

### 0.3 Notation on screen
- **Question cards** hold the question in plain words, lightly trimmed, with the program exactly as given.
- **Working** is one step per line, with its reason in small grey text to the right. Never more than about 6 lines of working, or 12 lines of code, on screen at once.
- **Stores and the stack:** for Problem 1, cells are labelled boxes (`i`, `a[1]`, `a[2]`); for Problems 2 and 3, the train (R8). Slot numbers inside records are *illustration*: the order in which the locals are declared, starting at 0.
- **Answers** go in the green box (R4).

---

## 3·S0. Intro (~20 s)
- Title card *Pause and Build: Follow the Links*; the four-step strip.
  - VO: "Three problems about what happens when one piece of code calls another: what gets handed over, where the new storage goes, and how every name still finds its own cell. For each question you'll get four seconds of quiet. That's your cue to pause the video and work it out. Then we'll build the answer together."

*Animation, slide 3·S0 · Follow the Links*
- The title prints. Below it, a short stretch of track draws left to right, with **four station signs** along it: *Question*, *4 s*, *Answer*, *In plain words* (R7, laid out as stations). The signs start blank.
- On "four seconds of quiet" the *4 s* sign's lettering appears. On "pause the video" the *Question* sign's appears. On "build the answer together" a single slate car (*illustration*) rolls in from the left and stops under *Answer*. As it passes *In plain words*, that sign lights too.
- End state: four lit signs, one car standing at *Answer*; nothing moves after "together".

## 3·A. Toolkit: four ways to pass a parameter (~45 s)
- Card rows:
  1. **Formal and actual:** in `procedure p(x)`, `x` is the formal; in the call `p(a[i])`, `a[i]` is the actual.
  2. **By value:** the actual's value is copied into a fresh local cell. Changing `x` changes only that copy.
  3. **By reference:** `x` names the actual's cell, the one it denotes when the call is made. Changing `x` changes that cell.
  4. **By value-result:** copy in as by value, and also remember the actual's location, *computed at the call*. On return, copy the formal's final value out to that location.
  5. **By name:** `x` stands for the actual's text, `a[i]`, evaluated again in the caller's environment every time `x` is used.
  - VO: "First, the rules. The formal is the name in the declaration; the actual is the expression in the call. By value, the actual's value is copied into a fresh local cell, and only the copy changes. By reference, the formal names the actual's own cell, the one it denotes when the call is made. By value-result, the value is copied in, and the actual's location is worked out at the call and remembered; when the procedure returns, the formal's final value is copied back out to that location. By name, the formal stands for the actual's text, and that text is evaluated again, in the caller's surroundings, every time the formal is used."

*Animation, slide 3·A · Toolkit: four ways to pass a parameter*
- R6 rows print on their phrases. To the right sits a small store: `i = 1`, `a[1] = 10`, `a[2] = 20`. Each row gives the formal `x` its own little object, which stays as that method's icon for the rest of the part (R9):
  - On "copied into a fresh local cell" a grey **plaster cast** of the `10` is pressed from `a[1]` and set down as `x`. The original stays where it was.
  - On "the actual's own cell" a blue **soldered lead** runs from `x` to `a[1]`'s cell, and a tiny spark marks the joint.
  - On "worked out at the call and remembered" a green **addressed envelope** appears beside `x`, with `a[1]` written on its front. On "copied back out" the envelope flies to `a[1]` and posts itself into the cell's slot.
  - On "the actual's text" a violet **fishing line** with a float labelled `a[i]` hangs from `x`. On "every time the formal is used" the line is cast: the hook goes through `i`, reads `1`, and drops onto `a[1]`.
- End state: the four icons (cast, lead, envelope, line) in a column at the card's margin.

## Problem 1. One fragment, four results (~1.8 min)

**3·P1·Q**
- Card: *Give a single program fragment that produces a different result under each of call-by-value, call-by-reference, call-by-value-result and call-by-name. Explain how the fragment shows the differences.*
  - VO: "Problem one. Write a single program fragment that gives four different results: one each under call-by-value, call-by-reference, call-by-value-result and call-by-name. Then explain how it tells them apart. Pause the video and try it." `<gap 4>`

*Animation, slide 3·P1-Q · Q: one fragment, four results*
- R1 deals in. On each of the four method names, that method's icon (callback to card A, named) appears beside the word in its ink. Then nothing moves.
- On "Pause the video" R2 runs alone for 4 s.

**3·P1·W1: what the fragment needs**
- Three ingredients, each one separating one pair:
  1. **The procedure assigns to its formal.** Otherwise value looks like the rest.
  2. **The procedure also changes the actual's cell directly, by its global name.** Reference sees that change and builds on it; value-result's copy-out later overwrites it.
  3. **The actual is `a[i]`, and the procedure changes `i` before it uses `x`.** Name finds `a[2]`; reference and value-result fixed `a[1]` at the call.
- The fragment:
```
var i : integer;  a : array [1..2] of integer;

procedure p(x : integer);
begin  i := 2;  a[1] := 5;  x := x + 1  end;

begin  i := 1;  a[1] := 10;  a[2] := 20;  p(a[i])  end
```
  - VO: "Three things make it work. First, the procedure assigns to its formal; without that, value looks like everything else. Second, it also changes the actual's cell directly, through the global name a of one. Reference sees that change and adds to it; value-result's copy-out will write over it. Third, the actual is a of i, and the procedure changes i before it touches x. Name will look the location up again and find a of two, while reference and value-result fixed a of one at the call. Here is the fragment."

*Animation, slide 3·P1-W1 · W: what the fragment needs*
- R3: the card becomes the strip. The four icons stand as tokens at the left end of a little rail line. The three ingredients appear as **railway points**, three switches in a row, each printed with its ingredient:
  - On "assigns to its formal" the first set of points throws, and the grey cast token peels off into its own siding. Three tokens run on.
  - On "changes the actual's cell directly" the second throws, and the green envelope token peels off.
  - On "changes i before it touches x" the third throws and splits blue from violet.
  - Four tokens now stand in four sidings: four different results.
- On "Here is the fragment" the code types in beside the sidings, and each ingredient's line in the code underlines once in its points' colour: `x := x + 1`, `a[1] := 5`, `i := 2` with `p(a[i])`.

**3·P1·W2: the four runs**

| Method | What happens | `a[1]` | `a[2]` |
|---|---|---|---|
| value | `x` is a copy, 10; `a[1] := 5` hits the real cell; `x` becomes 11 and is dropped | **5** | **20** |
| reference | `x` is `a[1]` (i was 1 at the call); `a[1] := 5`, then `x := x + 1` makes it 6 | **6** | **20** |
| value-result | copy in 10, location `a[1]` saved; `a[1] := 5`; `x := 11`; copy-out writes 11 over the 5 | **11** | **20** |
| name | `x` means `a[i]`; by `x := x + 1`, `i` is 2, so `a[2] := a[2] + 1` | **5** | **21** |

- Green box: **(5, 20) · (6, 20) · (11, 20) · (5, 21)**. `i` ends as 2 in all four.
  - VO: "By value, x is a private ten. The procedure sets the real a of one to five, bumps its copy to eleven, and throws the copy away: five, twenty. By reference, x is a of one itself; it becomes five, then six: six, twenty. By value-result, x starts as a copy, ten, and the location a of one is remembered. The procedure stores five there, bumps x to eleven, and on return the eleven is copied out, over the five: eleven, twenty. By name, x means the text a of i, and by the time it's used, i is two: a of two goes to twenty-one, and a of one keeps the five: five, twenty-one. Four methods, four different arrays."
- **T:** *Value copies a value; reference shares the cell; value-result copies in and back out to where the actual was; name looks the actual up again at every use.*

*Animation, slide 3·P1-W2 · W: the four runs*
- **Four scoreboards** stand in a row, one per method, each headed by its icon (callback, named) and holding `a[1]` and `a[2]` as two flip numbers starting at `10` and `20`. One cursor steps down the procedure body on the left: `i := 2`, `a[1] := 5`, `x := x + 1`, then *return*. At each step, every board that changes flips at once.
  - On "sets the real a of one to five" all four boards' `a[1]` flips to `5`.
  - On "becomes five, then six" only the blue board's `a[1]` flips on to `6`. On "a of two goes to twenty-one" only the violet board's `a[2]` flips to `21`.
  - On "copied out, over the five" the cursor reaches *return*, the green envelope posts itself into the green board's `a[1]`, and the board flips `5 → 11` under **`tint`** (its only use: an amber wash over the green board for a moment, marking the copy-out overwriting the 5 the procedure stored). The wash fades.
- On "Four methods, four different arrays" the four boards settle side by side with their final pairs in bold, the table fills, R4 lands, and the R5 banner follows on the takeaway.

## 3·B. Toolkit: frames and links (~1.6 min, two frames)

**3·B1: a record and its two links**
- Card rows:
  1. **Every call gets an activation record:** the function result, the access link, the control link, saved state (such as the return address), parameters and locals.
  2. **Control link:** points to the caller's record. It is used on return, to go back.
  3. **Access link:** points to the most recent record of the procedure that *textually encloses* this one. It is used to reach nonlocal variables.
  4. **Two global pointers:** the frame pointer marks the record that is running, and the stack top marks where the next record goes.
  - VO: "Next, the machinery. Every call gets an activation record. It holds a slot for the function's result, two links, saved state such as the return address, then the parameters and the locals. The control link points to the caller's record; it's how a return finds its way back. The access link points to the most recent record of the procedure that encloses this one in the program text; it's how the code reaches variables that aren't its own. And the run-time system keeps two pointers into the stack: the frame pointer, at the record that's running, and the stack top, where the next record will go."

*Animation, slide 3·B1 · Toolkit: a record and its two links*
- R6 rows print. Beside them, one car (*illustration*) shown as a **cutaway**: on "Every call gets an activation record" its side panel slides off to reveal six compartments stacked from roof to floor, labelled on their phrases: *result*, *access link*, *control link*, *saved state*, *parameters*, *locals*.
- On "points to the caller's record" a second car rolls in on the left, and the steel coupling (R8) snaps between them. On "encloses this one in the program text" a third car appears further left, and the amber towline (R8) arcs from the cutaway car's roof over the middle car to the far car's roof. The train element is now set for the part.
- On "the frame pointer, at the record that's running" the white lantern hangs on the cutaway car, and **`radialProgressiveBlur`** spreads from it (its only use): only the lit car is sharp, and the other two blur with distance. On "it's how the code reaches variables that aren't its own" the blur lifts along the towline back to the far car, which comes into focus. On "where the next record will go" the buffer stop slides in at the right end of the track.

**3·B2: depth, hops and addresses**
- Card rows:
  1. **Nesting depth:** the main program is depth 1, and each procedure is one deeper than the one it is declared in.
  2. **A variable's address is a pair (hops, offset), worked out by the compiler.** Hops = depth of the use − depth of the declaration. Offset = the variable's slot in that record.
  3. **Setting a new access link:** follow depth(caller) − depth(callee) + 1 access links from the caller's record. Zero means the caller's record itself.
  4. **Return:** the callee leaves its result in the result slot; the frame pointer goes back along the control link; the stack top drops back. The access link is thrown away with the record.
  - VO: "Three counting rules. Nesting depth: the main program is one, and each procedure is one deeper than the procedure it's declared in. A variable's address is a pair the compiler works out in advance: how many access links to follow, which is the depth of the use minus the depth of the declaration, and then which slot to read in the record it reaches. To set up a new record's access link, start at the caller and follow the caller's depth, minus the callee's depth, plus one, links. Zero means: link to the caller itself. And on return, the result stays in its slot, the frame pointer goes back along the control link, the stack top drops back, and the access link is simply thrown away with the record."

*Animation, slide 3·B2 · Toolkit: depth, hops and addresses*
- R6 rows print. On "Nesting depth" four nested outline boxes (*illustration*, one inside another, labelled `depth 1` to `depth 4`) draw from the outside in, like nested picture frames.
- On "a pair the compiler works out in advance" a small **label maker** (*illustration*) slides in. It prints an address label with two fields, `hops | offset`, and the blank label sticks below the row. On "depth of the use minus the depth of the declaration" the `hops` field fills with the expression in grey.
- On "follow the caller's depth, minus the callee's depth, plus one" the label maker prints a second, differently shaped label: a hexagonal tag, *link: d(caller) − d(callee) + 1*. On "Zero means: link to the caller itself" the tag's number reads `0`, and a tiny towline loops from a car back onto its left neighbour.
- On "thrown away with the record" a small car leaves the train to the right, and its towline goes with it.

## Problem 2. One program, link by link (~6 min)

**3·P2·Q1**
- Card: the program, and the first question.
```
program M;  var x;
  procedure P;  var w, y, z;
    procedure Q;  var x;
      procedure R;
      begin (* R *)  … z := P; …  end;
    begin (* Q *)  … y := R; …  end;
  begin (* P *)  … x := Q; w := Q; …  end;
begin (* M *)  … P; …  end.
```
  *Lexical scope. P, Q and R return values, so `z := P` calls P and stores its result. The `…` may hold conditions, so R's call to P does not have to go on forever. Before anything runs: for each of the four assignments, which declaration does the assigned variable refer to, and what address pair does the compiler emit for it? And for each call, how many links does it follow to set the new access link?*
  - VO: "Problem two. Here's a program with procedures nested four deep: M contains P, P contains Q, Q contains R. M declares x; P declares w, y and z; and Q declares its own x. P, Q and R return values, so z gets P means: call P, and store what it returns. Scope is lexical. Before anything runs, the compiler has work to do. For each of the four assignments, which declaration does the variable refer to, and what address pair goes into the code? And for each call, how many links will it follow to set up the new access link? Your turn." `<gap 4>`

*Animation, slide 3·P2-Q1 · Q: what the compiler works out*
- R1 deals in, and the program prints line by line as the VO names the nesting. On "M contains P, P contains Q, Q contains R" each procedure's text takes its R8 colour (P teal, Q violet, R amber-brown, M slate). That is all.
- R2 runs alone for 4 s.

**3·P2·W1: four addresses, and the `x` trap**

| Assignment | Where it runs | The variable is | Address pair | The call links its new record to |
|---|---|---|---|---|
| `x := Q` | P, depth 2 | **M's `x`** | (1, 0) | Q: 2 − 3 + 1 = 0 links ⇒ P's own record |
| `w := Q` | P, depth 2 | P's `w` | (0, 0) | the same: P's own record |
| `y := R` | Q, depth 3 | P's `y` | (1, 1) | R: 3 − 4 + 1 = 0 ⇒ Q's own record |
| `z := P` | R, depth 4 | P's `z` | (2, 2) | P: 4 − 2 + 1 = **3** links ⇒ M's record |

- Slots are numbered in order of declaration (*illustration*): M: `x` 0; P: `w` 0, `y` 1, `z` 2.
- ✗ "`x` in P is Q's `x`": Q's `var x` is declared inside Q, so it is visible only in Q and R. P has no `x` of its own, so its `x` is M's.
- Green box: **x → (1, 0) in M; w → (0, 0); y → (1, 1); z → (2, 2). Calls to Q and R link to the caller; R's call to P follows 3 links, to M.**
  - VO: "Depths first: M is one, P two, Q three, R four. The x in P is the trap. It is not Q's x: that one is declared inside Q, so only Q and R can see it. P has no x of its own, so its x is M's, one level out: one hop, slot zero. W is P's own: zero hops. The y in Q is P's y, one hop out, slot one. The z in R is P's z, two hops out, slot two. For the calls: Q is declared inside P, and R inside Q, so those calls follow zero links; each new record links straight to its caller. But P is declared in M. From R, at depth four, calling P, at depth two, means four minus two plus one: three links, up to M."
- **T:** *The compiler settles every name before the run: a hop count and a slot, both from the program text.*

*Animation, slide 3·P2-W1 · W: four addresses, and the `x` trap*
- R3. The program sits left at reading size. On "Depths first" a depth number fades in at the start of each procedure line: 1, 2, 3, 4.
- On "The x in P is the trap" **`fisheye`** (its only use) bulges the program text around Q's `var x`: the declaration swells under the lens, and a violet fence draws round Q's body, labelled *visible in Q and R only*. On "P has no x of its own" the lens relaxes, and the `x` in `x := Q` gets a slate underline that runs out to M's `var x`.
- On each of "one hop, slot zero", "zero hops", "slot one" and "slot two" the label maker (callback to 3·B2, named) prints that assignment's address label and sticks it beside it: `1 | 0`, `0 | 0`, `1 | 1`, `2 | 2`.
- On "three links, up to M" it prints a hexagonal tag `3` for the call in R, and plain `0` tags for the two other calls. The table fills, R4 lands, and the R5 banner follows.

**3·P2·Q2**
- Card: *M has called P. In this first activation of P, trace `x := Q` and then `w := Q`. What happens when each call is made, what happens when it returns, and how is each variable's cell found?*
  - VO: "Part two. Main has called P. In this first activation of P, trace x gets Q, then w gets Q. What happens at each call, what happens at each return, and how is each variable's cell found? Try it." `<gap 4>`

*Animation, slide 3·P2-Q2 · Q: x := Q and w := Q in P*
- R1 deals in. Below the card, the train (R8) sets up: cars `M1` and `P1`, coupled, with P1's towline arcing back to M1 and the lantern on P1. It is the state the question starts from, and then nothing moves. R2 for 4 s.

**3·P2·W2a: calling Q from P**
- Steps, each with its reason:
  1. P1 reserves, at the stack top, Q's result slot, its two link slots and its saved-state slot. *(the caller sets up the call)*
  2. Control link := P1's record, the current frame pointer. *(Q's caller is P1)*
  3. Access link: 2 − 3 + 1 = 0 links ⇒ P1's record itself. *(Q is declared in P)*
  4. Save the return address; the frame pointer moves to the new record Q1; Q1 reserves its locals, which means its own `x`. *(control passes to Q)*
  5. Q1's body runs: parts 3 to 5 happen inside it.
  - VO: "The call x gets Q. P1 reserves room at the top of the stack for Q's result, its two links, and its saved state. The control link is set to P1, because P1 is the caller. The access link: two, minus three, plus one, is zero links, so it's P1 itself; Q is declared inside P, so P1 is exactly the record Q needs to see. The return address is saved, the frame pointer moves to the new record, Q1, and Q1 makes room for its locals: its own x, which is nothing to do with M's. Then Q1's body runs, and that's where the next three parts happen."

*Animation, slide 3·P2-W2a · W: calling Q from P*
- R3. The steps appear on a **split-flap departure board** above the train, one row per step, each row's letters clattering into place on its phrase.
  - On "reserves room at the top of the stack" a violet car frame (no sides yet) rolls up to the buffer stop.
  - On "control link is set to P1" the steel coupling snaps between it and P1.
  - On "so it's P1 itself" its amber towline throws a short arc onto P1's roof.
  - On "the frame pointer moves to the new record, Q1" the car's sides fill in, its name `Q1` paints on, and the lantern hops from P1 to Q1.
  - On "its own x" a small slot labelled `x` lights inside Q1.
- The board holds the four rows.

**3·P2·W2b: returning, and storing `x` and `w`**
- Steps:
  1. When its body is done (after parts 3 to 5), Q1 leaves its value in the result slot.
  2. The frame pointer goes back along Q1's control link, to P1. The stack top drops to the end of P1's record, and control jumps to the saved return address. Q1's access link and its `x` go with the record.
  3. Store `x`, address (1, 0): from P1, follow 1 access link, which reaches M1. Write the result into slot 0, M's `x`.
  4. `w := Q`: the same call again, a fresh Q record linked to P1. On its return, store `w`, address (0, 0): P1's own slot 0, with no links followed.
  - VO: "When Q1 finally finishes, after everything in the next three parts, it leaves its value in the result slot. The frame pointer goes back along the control link to P1, the stack top drops back to the end of P1's record, and control jumps to the return address. Q1's links and its x are gone with it. Now the store. X is one hop, slot zero: from P1, follow one access link to M, and write into M's x. Then w gets Q makes the same call again: a fresh Q record, linked to P1, and when it returns, w is zero hops, slot zero: P1's own w."
- **T:** *A call into a procedure declared right inside the caller links to the caller; the store then counts towlines from wherever the code is running.*

*Animation, slide 3·P2-W2b · W: returning, and storing x and w*
- On "leaves its value in the result slot" a small **pneumatic capsule** (*illustration*) drops from Q1's result compartment into a tube running along the train's underside, then waits under P1.
- On "back along the control link to P1" the lantern travels back across the coupling to P1. Q1 uncouples and rolls off to the right, out of frame.
- On "follow one access link to M" the capsule shoots along the tube under P1's towline to M1 and opens into M's `x` slot, which takes a value chip *Q's result*.
- On "w gets Q makes the same call again" a second violet car couples on, links and uncouples in one quick pass (callback to 3·P2-W2a, named, at double speed). Its capsule drops straight up into P1's own `w` slot, with no tube travel.

**3·P2·Q3**
- Card: *Inside Q, `y := R` is executed. Trace it: the call, the return and the store.*
  - VO: "Part three. Inside the first Q, y gets R runs. Trace the call, the return and the store. Try it." `<gap 4>`

*Animation, slide 3·P2-Q3 · Q: y := R in Q*
- R1 deals in. The train below shows `M1 – P1 – Q1`, Q1 with its towline to P1 and the lantern on Q1 (the state just before `y := R`). Nothing moves. R2 for 4 s.

**3·P2·W3: calling R from Q**
- Call: Q1 reserves R's slots. Control link := Q1. Access link: 3 − 4 + 1 = 0 links ⇒ Q1, since R is declared in Q. The frame pointer moves to R1.
- Return: R1 leaves its value; the frame pointer goes back along the control link to Q1; R1 is popped.
- Store `y`, address (1, 1): from Q1, follow 1 access link. Q1's access link was set to P1 when Q1 was called, so the store writes P1's slot 1, P's `y`.
- Green box: **R1 is coupled and linked to Q1; `y` lands in P1, one towline up.**
  - VO: "Q1 calls R. The control link goes to Q1, the caller. The access link: three, minus four, plus one: zero links, so Q1 itself, since R is declared in Q. R1 runs. Its body holds the call back to P, which is the next part. When R1 returns, the frame pointer goes back to Q1 and R1 is popped. Then y, one hop, slot one: from Q1, one access link. Q1's link was set to P1 when Q1 was called, so the value lands in P1's y."

*Animation, slide 3·P2-W3 · W: calling R from Q*
- R3. On "zero links, so Q1 itself" a **semaphore signal** (*illustration*) beside the track drops its arm to the *0* position, and R1's towline loops onto Q1's roof as it couples on, amber-brown.
- On "which is the next part" a faint outline of a teal car (*illustration*) flickers at R1's right for a moment and is gone: the call to P is coming.
- On "R1 is popped" R1 rolls away. On "one hop, slot one" Q1's towline brightens once along its length to P1's roof, and P1's `y` slot fills.
- R4 lands.

**3·P2·Q4**
- Card: *Inside R, `z := P` is executed. P is declared in M, not in R. Trace the call and the return, and find `z`'s cell.*
  - VO: "Part four. Inside R, z gets P. P isn't declared in R, or in Q; it's declared in M. Trace the call, the return, and the store into z. Your turn." `<gap 4>`

*Animation, slide 3·P2-Q4 · Q: z := P in R*
- R1. The train shows `M1 – P1 – Q1 – R1`, with each towline arcing to its left neighbour and the lantern on R1. Still. R2 for 4 s.

**3·P2·W4a: calling P from R, three hops**
- Steps:
  1. R1 reserves P's slots. Control link := R1, the caller.
  2. Access link: 4 − 2 + 1 = **3 links** from R1: R1 → Q1 → P1 → M1. Set P2's access link to M1. *(P is declared in M, so its nonlocals, its `x`, live in M)*
  3. Save the return address; the frame pointer moves to P2; P2 reserves **fresh** `w`, `y`, `z`.
- ✗ "Link P2 to R1, its caller": that is the control link's job. P's text sits inside M, not inside R.
  - VO: "R1 calls P. The control link goes to R1, as always: R1 is the caller. But the access link can't be R1, because P wasn't written inside R. P is written inside M, so its access link must reach M's record. The rule says four, minus two, plus one: three links. Start at R1, and follow its link to Q1, Q1's to P1, P1's to M. That's the record P2's access link points to. Then the frame pointer moves to P2, and P2 gets brand-new w, y and z of its own."

*Animation, slide 3·P2-W4a · W: calling P from R: three hops*
- R3. A teal car couples onto R1 on "the control link goes to R1".
- On "Start at R1, and follow its link" **`lightTrail`** (its only use) sends a bright point from R1's roof along the towlines: R1 → Q1 → P1 → M1. It leaves a fading streak over each, and a hop counter above the train ticks `1`, `2`, `3`.
- On "That's the record P2's access link points to" P2's towline is strung along the path the light just took, as one long amber arc from P2 over R1, Q1 and P1 to M1's roof.
- On "brand-new w, y and z" three empty slots light inside P2.

**3·P2·W4b: returning from P, and storing `z`**
- Steps:
  1. P2 runs (part five), then leaves its value in its result slot.
  2. The frame pointer goes back along P2's control link, to R1. P2 is popped: its long access link and its `w`, `y`, `z` are discarded.
  3. Store `z`, address (2, 2): from R1, follow 2 access links, R1 → Q1 → P1, and write P1's slot 2.
- ✗ "`z` is P2's `z`": P2 is gone, and R1's chain of towlines never ran through it.
- Green box: **P2 is coupled to R1 and towed to M1; `z` lands in P1, two towlines up from R1.**
  - VO: "When P2 is done, it leaves its result, the frame pointer goes back along the control link to R1, and P2's record is popped: its long access link and its own w, y and z disappear. Now z, two hops, slot two. From R1: one link to Q1, two to P1. The value goes into P1's z. Not P2's: that record is gone, and R1's links never ran through it anyway."
- **T:** *The control link follows the caller; the access link follows the program text, however many cars lie in between.*

*Animation, slide 3·P2-W4b · W: returning from P, and storing z*
- On "P2's record is popped" P2's car, with its long towline, is consumed by **`filmBurn`** (its only use): the image scorches from the edges inward and burns away, as if a strip of film had stopped in the projector. The towline goes with it. The lantern is left on R1.
- On "one link to Q1, two to P1" two small amber markers run along R1's and Q1's towlines in turn. On "The value goes into P1's z" P1's `z` slot fills.
- On "Not P2's" a faint teal outline of the burnt car flickers once at the right and is crossed by the red ✗. R4 lands, and the R5 banner follows.

**3·P2·Q5**
- Card: *When P is entered through R's call, P2 runs `x := Q` and `w := Q` too. What is different from the first time, and what is the same?*
  - VO: "Last part. When P is entered through R's call, the new P runs x gets Q and w gets Q all over again. What changes from the first time, and what stays exactly the same? Try it." `<gap 4>`

*Animation, slide 3·P2-Q5 · Q: P entered through R*
- R1. The train shows `M1 – P1 – Q1 – R1 – P2`, with P2's long towline to M1 and the lantern on P2. Still. R2 for 4 s.

**3·P2·W5: same code, different cars**
- **The same:** the compiled code. Every address pair and every hop count is what the compiler emitted once, from the text.
- **Different:** the cars those counts reach.
  - `x := Q` from P2 makes Q2. Its control link goes to P2, and its access link, 0 links, is P2. Inside Q2, `y := R` makes R2, linked to Q2. Its `y` is one hop from Q2, which is **P2's** `y`, not P1's.
  - Storing `x` from P2: 1 hop, along P2's link, straight to **M1**, past R1, Q1 and P1 sitting in between. It is the same M's `x`.
  - `w := Q` makes Q3 (and its R3), linked to P2; `w` is P2's own slot.
  - The control links still trace the actual calls (Q2 → P2 → R1 → Q1 → P1 → M1), so every return unwinds in the right order.
- Green box: **Same pairs, same hop counts; the links decide which cars they reach: P2's `y` and `w`, and still M's `x`.**
  - VO: "The code doesn't change at all. Every address pair and every hop count is exactly what the compiler wrote down once. What changes is where the links lead. X gets Q, from P2, makes a new Q whose access link is P2. So when that Q stores y, one hop takes it to P2's y, not P1's. Storing x from P2 is one hop along P2's link, which goes straight to M, skipping the three cars in between. And w is P2's own. Meanwhile the control links still record who called whom, so every return comes back the right way."
- **T:** *Where records sit on the stack depends on the calls; the hop counts don't, because the access links carry the program's text structure along.*

*Animation, slide 3·P2-W5 · W: same code, different cars*
- R3. The four address labels from 3·P2-W1 (callback, named) are pinned along the top, unchanged throughout: *the same*.
- On "where the links lead" the train's towlines are redrawn as an **express-line route map** overlay above the cars (*illustration*). P2's line, drawn thick, runs straight to M1, and the stations it does not stop at, R1, Q1 and P1, are drawn as hollow rings it passes over.
- On "a new Q whose access link is P2" a violet car Q2 couples on and its towline joins the map as a short spur onto P2. On "one hop takes it to P2's y" a marker runs along that spur, and P2's `y` slot fills.
- On "skipping the three cars in between" a marker runs the express line P2 → M1 without stopping, and M1's `x` takes the value. On "w is P2's own" P2's `w` fills with no marker.
- On "who called whom" the steel couplings along the bottom glow left to right in turn. R4 lands, and the R5 banner follows.

## 3·C. Toolkit: the display (~40 s)
- Card rows:
  1. **A display is a global array `d[1..4]`**, one entry per nesting depth: `d[i]` points to the most recent record at depth `i`.
  2. **A nonlocal declared at depth `i`, slot `k`, is at `d[i] + k`.** That is one array lookup, with no chain of links.
  3. **Calling a procedure at depth `i`:** save the old `d[i]` in the new record, then point `d[i]` at the new record.
  4. **Returning:** restore `d[i]` from the saved copy. Control links are still needed, to pop back to the caller.
  - VO: "A display replaces the chain of access links with one small array: one entry for each nesting depth, four here. Entry i points to the most recent record at depth i. A variable declared at depth i is then one array lookup away, plus its slot. Keeping it right is cheap: when a procedure at depth i is called, the old entry i is saved inside the new record, and entry i points to the new record. On return, the saved value goes back. Control links stay; the display only replaces the access links."

*Animation, slide 3·C · Toolkit: the display*
- R6 rows print. Above the track rises a **signal gantry** (*illustration*) with four arms, labelled `d[1]` to `d[4]`. Each arm ends in a pointer **needle** that hangs down toward the train.
- On "Entry i points to the most recent record at depth i" a train `M1 – P1 – Q1 – R1` appears below, and the four needles swing down onto M1, P1, Q1 and R1 in turn.
- On "the old entry i is saved inside the new record" a demo car (*illustration*) couples on; the `d[2]` needle's old position leaves a faint **afterimage** of the needle, which drops into a small slot on the new car's roof, and the real needle swings onto the new car. On "the saved value goes back" the car leaves, the afterimage rises out of its slot, and the needle swings back to it.
- On "Control links stay" the steel couplings along the bottom brighten once; no towlines are drawn on this slide.

## Problem 3. The same program, with a display (~2 min)

**3·P3·Q1**
- Card: *Redo the program with a display instead of access links. What does the compiler emit for each variable now, and what does each call and each return do to the display?*
  - VO: "Problem three. Same program, but now with a display instead of access links. What does the compiler emit for each variable, and what does each call, and each return, do to the display? Pause the video and try it." `<gap 4>`

*Animation, slide 3·P3-Q1 · Q: the display version*
- R1 deals in. The program from Problem 2 returns small beside it (callback, named), and the gantry stands empty above an empty track. Still. R2 for 4 s.

**3·P3·W1: one lookup per name**

| Variable | Declared at | Compiled address |
|---|---|---|
| `x` in P | M, depth 1 | `d[1] + 0` |
| `w` in P | P, depth 2 | `d[2] + 0` (P's own record: the frame pointer gives the same cell) |
| `y` in Q | P, depth 2 | `d[2] + 1` |
| `z` in R | P, depth 2 | `d[2] + 2` |

- **Calls:** `x := Q` and `w := Q` call Q at depth 3: save `d[3]` in Q's record, then `d[3] :=` the new record. `y := R`: R is at depth 4, so save `d[4]`. `z := P`: P is at depth 2, so save `d[2]`.
- **Returns:** restore the saved entry, then pop back along the control link.
- **The record:** the result slot, the control link, saved state, and a slot for the saved `d[i]`; there is no access link.
- **Global pointers:** `d[1..4]`, the frame pointer and the stack top.
- Green box: **Every name is `d[depth] + slot`; a call at depth i saves and replaces `d[i]`, and its return restores it.**
  - VO: "Each variable becomes one display entry plus a slot. X in P is M's, at depth one: d one, plus zero. W, y and z are all P's, at depth two: d two plus zero, one and two. The x trap is the same as before: it's d one, not d three. For the calls: Q lives at depth three, so a call to Q saves d three in the new record and points d three at it; a call to R saves d four; a call to P saves d two. Each return puts the saved entry back, and then pops along the control link. The run-time system keeps the display, the frame pointer and the stack top."

*Animation, slide 3·P3-W1 · W: one lookup per name*
- R3. The four address labels from Problem 2 (callback, named) are pinned on the left. On "one display entry plus a slot" each label is **re-printed** by the label maker (callback, named): its `hops` field is torn off and replaced by a `d[i]` field. `1 | 0` becomes `d[1] | 0`; `0 | 0`, `1 | 1` and `2 | 2` become `d[2] | 0`, `d[2] | 1` and `d[2] | 2`.
- On "it's d one, not d three" the `d[3]` arm on the gantry above flashes red once and the `d[1]` arm glows: Q's `x` is never the target.
- On "a call to Q saves d three", "a call to R saves d four" and "a call to P saves d two", the matching gantry arm lifts slightly, one after another.
- R4 lands.

**3·P3·Q2**
- Card: *R's call to P, with a display. What are `d[1]` to `d[4]` while P2 runs, what happens when P2 returns, and how does R1 then find `z`?*
  - VO: "Last part. Trace R's call to P with the display. What do d one to d four hold while the new P runs, what happens when it returns, and how does R then find z? Try it." `<gap 4>`

*Animation, slide 3·P3-Q2 · Q: R calls P, with a display*
- R1. The train `M1 – P1 – Q1 – R1` sits under the gantry with all four needles down on it, and the lantern is on R1. Still. R2 for 4 s.

**3·P3·W2: saving and restoring `d[2]`**
- Before the call: `d = [M1, P1, Q1, R1]`.
- The call: save `d[2] = P1` in P2's record, then `d[2] := P2`. Now `d = [M1, P2, Q1, R1]`.
- While P2 runs, `d[3]` and `d[4]` still point to Q1 and R1. They are **stale but harmless**, because code in P uses only `d[1]` and `d[2]`. When P2 calls Q2, `d[3]` is saved (Q1) and replaced; when Q2 calls R2, `d[4]` is saved (R1) and replaced; each return puts them back.
- The return from P2: restore `d[2] := P1`. Now `d = [M1, P1, Q1, R1]` again.
- The store: `z` is `d[2] + 2`, which is **P1's** `z`. The display is restored on return, *before* R1 computes `z`'s address.
- Green box: **During P2: [M1, P2, Q1, R1]; after the return: [M1, P1, Q1, R1]; `z` → P1's slot 2.**
  - VO: "Before the call, the display points at M1, P1, Q1 and R1. Calling P, at depth two: the old d two, P1, is saved inside P2's record, and d two now points at P2. D three and d four still point at Q1 and R1. They're out of date, but nothing in P ever reads them; P's code uses only d one and d two. If P2 calls Q and R, those entries are saved and replaced in turn, and put back on each return. When P2 returns, d two gets P1 back from the saved copy. So when R1 then stores z, d two plus two is P1's z, exactly where the access links took us before."
- **T:** *A display trades walking a chain of links for keeping one small array up to date, saving one entry on every call and putting it back on every return.*

*Animation, slide 3·P3-W2 · W: saving and restoring d[2]*
- R3. The train and gantry from the question; the four needles rest on M1, P1, Q1, R1.
- On "saved inside P2's record" a teal car P2 couples on, the `d[2]` needle's afterimage (callback to card C, named) drops into P2's roof slot, and the needle swings onto P2.
- On "out of date, but nothing in P ever reads them" **`regionBlur`** (its only use) blurs a rectangle over the `d[3]` and `d[4]` arms and their needles, which are still aimed at Q1 and R1, and the label *stale, unused* sits on the blurred patch.
- On "saved and replaced in turn" a violet and an amber-brown car (Q2, R2) couple on and off in one quick pass. The blurred needles visibly swing to them and back under the blur.
- On "d two gets P1 back" P2 rolls away, the afterimage rises out of its slot, and the `d[2]` needle swings back to P1. The blur lifts from `d[3]` and `d[4]`, which are now correct again.
- On "P1's z" the `d[2]` needle brightens and P1's `z` slot fills. R4 lands, and the R5 banner follows.

## 3·S1. Outro (~20 s)
- Three lines:
  1. One fragment, four results: assign to the formal, change the actual's cell directly, and move `i` before using `x`.
  2. Access links follow the program text: each name is a hop count and a slot, fixed before the run.
  3. A display does the same with one array, saving and restoring one entry per call.
  - VO: "Three problems. One fragment told four parameter methods apart. Access links followed the program text, so every name was a fixed hop count and slot, however the calls stacked up. And a display did the same job with one small array, kept honest by saving and restoring one entry per call."

*Animation, slide 3·S1 · Outro*
- The train from the last slide pulls out to the left until only M1 is left, standing at the buffer. Its rear carries three **tail lamps** (*illustration*). On each of "four parameter methods", "access links followed the program text" and "a display did the same job" one lamp lights in turn, and its line prints beside it.
- The title *Follow the Links* settles above. Nothing moves after "one entry per call".

---

## Storyboard notes (2026-12-12)

**Files.** All in `video/src`:
- `script.mjs` and `script/p3.mjs` hold the narration and cues.
- `model.mjs` holds every number on screen; `tools/check-model.mjs` asserts it against `../check/hw6.py` (17 checks pass).
- `motifs.tsx` draws R8 (cars, couplings, towlines, lantern, buffer stop), the display gantry, the label maker and its labels, and the R9 icons.
- The scenes are in `scenes/a.tsx` to `scenes/d.tsx`, with `scenes/index.ts` and `scenes/thumb.tsx`.
- `tools/fxcheck.mjs` renders single mid-effect frames at full size, for checking.
- The storyboard is `storyboard/index.html`.

**Size and runtime.** 25 scenes and 176 stills. The estimate is 15:55, counting bumpers and the end hold; narration alone is 15:31 at 13.5 characters per second. That is over Appendix B's 13:33, mainly because the six takeaways are now read aloud (about 1 min) and the rate is slower.

**Kit changes.**
- Copper accent `#d08a4e` on question cards, strips, the chapter pill and bumpers; `C` gains `copper`, `brown` (R cars) and `steel` (couplings).
- `Fx` skips an effect that is off or fully transparent.
- The takeaway banner wraps to two lines, because these takeaways are long.
- Pascal `(* … *)` comments are coloured as comments.
- Timing assumes 13.5 characters per second. Stills render at full size, then shrink.

**Deviations from the outline.**
1. The six takeaways are read aloud, as in Part 1: each work frame with a takeaway ends `{tw}` and the banner sentence, and the banner slides up on that cue. The outline's VO quotes leave them out.
2. 3·S0: the car comes in from the right, so it can pass *In plain words* before it stops at *Answer*.
3. 3·B1: the lantern and the blur start on "the frame pointer", and the blur lifts on "the stack top" (the outline's cue phrase is spoken before the lantern exists). The buffer stop slides in just after.
4. 3·P1-W2: the VO gives value-result's copy-out before name's flip, so the cursor reaches *return* on "copied out", and on "a of two" the `x := x + 1` line lights violet again while the violet board flips.
5. 3·P1-W1: the fragment is reflowed to 8 lines so it fits at 26 px; the text is unchanged.
6. New records (Q1, R1, P2, Q2, R2 and the demo car) are lowered onto the track while the buffer stop slides right ahead of them, instead of rolling up to it.
7. Problem 3's trains carry no towlines: with a display, records have no access link.
8. 3·P2-W2b: the second Q car is labelled just `Q`. 3·P3-W1: each gantry arm lifts briefly and settles.
9. 3·S1: P1, Q1 and R1 roll off to the right, the stack unwinding, and leave M1 at the buffer; the outline said the train pulls out to the left.
10. Result slots show `res` (the value a call returned); the program's values are never given.

**Effects.** As allotted, each used once: `tint` (P1-W2), `radialProgressiveBlur` (B1), `fisheye` (P2-W1), `lightTrail` (P2-W4a), `filmBurn` (P2-W4b), `regionBlur` (P3-W2). Each was checked mid-effect with `tools/fxcheck.mjs`.

---

## Video (2026-12-12)

Voiced with Clyde on eleven_v4 (about 11.2k characters billed, plus a few scenes re-voiced) and rendered at 1080p30: **15:02**, 25 scenes, 5 chapters, 8 four-second pauses. The rings are driven by the real gap times, so each countdown lands in the silence. The transcript check found one problem: a lone "M" was misheard. S0206 and S0305 now spell it "Em" ("Em one" for M1), and S0203 says "the main program". All three were re-voiced and checked again. The storyboard was rebuilt at voiced timing, with two visual fixes. The S0304 "display and train: illustration" label was cut off at the right edge, so it moved left. The car slots were narrowed slightly so the "res" chips fit. The effects were checked mid-effect. `video/tools/meta.mjs` maps spoken forms to written ones in the captions (a of one → a[1], d four → d[4], x gets Q → x := Q, Em → M), and it never ends a caption on a lone "d" or "a of". Speech sits at about −25 dB, with peaks at −4.9 dB. Files: `out/pause-and-build-3.mp4` (plus `chapters.txt`, `.srt`), with `deck/video.mp4` hard-linked next to `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.

## Appendix A: Checks and source notes

### A.1 What was run (`../check/hw6.py`, 33 checks, all pass)
- **The fragment** is run under the four methods with an explicit store. Value-result copies out to the location computed at the call, as the source's definition says: in the copy-in phase both the values and the locations of the actuals are computed, and the locations are kept for copy-out. Results (`i`, `a[1]`, `a[2]`): value (2, 5, 20), reference (2, 6, 20), value-result (2, 11, 20), name (2, 5, 21). The four `a` pairs are all different.
- **The program** is run with frames P1, Q1, R1, P2, Q2, R2, Q3, R3, Q4, R4. The `…` lets R call P once. Nothing in the source fixes how many times; one re-entry is the smallest run that shows the re-entry case.
  - **Access links:** for every call, the access link found by following depth(caller) − depth(callee) + 1 links equals the lexical ground truth: the most recent record of the declaring procedure that is a static ancestor of the caller. R1 → P2 takes 3 hops to M1, and every other call takes 0 hops.
  - **Stores:** at every store, the access chain (depth of use − depth of declaration hops) and the display entry `d[depth of declaration]` both reach that same ground-truth frame.
    - `z` from R1 is P1's `z`. `y` from Q1 is P1's `y`, and from Q2 and Q3 it is P2's.
    - `x` from P1 and from P2 is M1's `x`. `w` from P1 is P1's, and from P2 it is P2's.
  - **Display:** during P2, `d = [M1, P2, Q1, R1]`. After every return the saved entry is restored, and at the end `d[2]` is empty again.
- **Declarations:** `x` in P resolves to M (not Q); `y` and `z` resolve to P.

### A.2 Source notes
- **Slot numbers** (offsets) are not in the source. The video uses declaration order and labels them *illustration*. Any fixed layout gives the same argument.
- **Function results.** The source writes `z := P` with P a procedure. The video says P, Q and R return values, so each assignment calls the procedure and stores its result, which is the only reading under which the assignments make sense. The record layout has a function-result slot for this.
- **The hop rule** is stated as follows: follow depth(caller) − depth(callee) + 1 links from the caller's record. This matches the source's worked case: R (depth 4) calling P (depth 2) follows 3 links. The source's general sentence ("following d access links from the callee's frame") is loosely worded, so the video states the rule from the caller's side.
- **Display maintenance** uses the save-one-entry method. It is correct here because no procedure is passed as a parameter. With procedure parameters, the whole display would have to be saved. The video does not need that case and does not raise it.
- **Global pointers:**
  - With access links: the frame pointer and the stack top.
  - With a display: the display array as well.
  - A record's access-link slot is replaced by a saved-`d[i]` slot.
- **Order of the store.** In `z := P`, the location of `z` can be computed before or after the call. R1's links do not change during the call, so it is the same cell either way. With the display, the address must be taken after the return has restored `d[2]`; the video computes it after the return in both versions.

### A.3 Illustrations (labelled on screen)
- **Metaphors:** the station signs, the plaster cast, the soldered lead, the addressed envelope, the fishing line, the railway points, the scoreboards, the train (cutaway car, coupling, towline, lantern, buffer stop), the nested outline boxes, the label maker and its tags, the split-flap board, the pneumatic capsule, the semaphore signal, the express-line route map, the signal gantry, its needles and their afterimages, and the tail lamps. Each one pictures a stated rule; none of them is data.
- **Computed and exact:**
  - the four result pairs;
  - the depths 1–4;
  - the hop counts 0, 0, 0, 3, plus 1, 1 and 2 for the stores;
  - the address pairs;
  - the display contents before, during and after P2.

## Appendix B: Runtime estimate

At 13.5 characters per second of drafted VO, plus 4 s per pause and 0.6 s per frame:

| Block | VO chars | Seconds |
|---|---|---|
| ## 3·S0. Intro (~20 s) | 309 | 23.5 |
| ## 3·A. Toolkit: four ways to pass a parameter (~45 s) | 633 | 47.5 |
| **3·P1·Q** | 233 | 21.9 |
| **3·P1·W1: what the fragment needs** | 508 | 38.2 |
| **3·P1·W2: the four runs** | 607 | 45.6 |
| **3·B1: a record and its two links** | 599 | 45.0 |
| **3·B2: depth, hops and addresses** | 703 | 52.7 |
| **3·P2·Q1** | 530 | 43.9 |
| **3·P2·W1: four addresses, and the `x` trap** | 596 | 44.7 |
| **3·P2·Q2** | 193 | 18.9 |
| **3·P2·W2a: calling Q from P** | 536 | 40.3 |
| **3·P2·W2b: returning, and storing `x` and `w`** | 530 | 39.9 |
| **3·P2·Q3** | 96 | 11.7 |
| **3·P2·W3: calling R from Q** | 414 | 31.3 |
| **3·P2·Q4** | 143 | 15.2 |
| **3·P2·W4a: calling P from R, three hops** | 446 | 33.6 |
| **3·P2·W4b: returning from P, and storing `z`** | 344 | 26.1 |
| **3·P2·Q5** | 174 | 17.5 |
| **3·P2·W5: same code, different cars** | 502 | 37.8 |
| ## 3·C. Toolkit: the display (~40 s) | 495 | 37.3 |
| **3·P3·Q1** | 212 | 20.3 |
| **3·P3·W1: one lookup per name** | 542 | 40.7 |
| **3·P3·Q2** | 165 | 16.8 |
| **3·P3·W2: saving and restoring `d[2]`** | 546 | 41.0 |
| ## 3·S1. Outro (~20 s) | 288 | 21.9 |

**Total:** frames 25, pauses 8, total 813 s = 13:33. Computed by `../check/part3-runtime.py`. Earlier eleven_v4 Clyde videos in this style came in 10–25 % under estimates like this one, so expect about 11–12.5 min.
