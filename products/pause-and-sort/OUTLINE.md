# Pause and Sort
### Four worked problems on sorting things into two classes: the widest gap between two groups of points, a kernel machine that takes a weighted vote, and the split that leaves the tidiest groups. Each question gets four seconds to try it first.

*A worked-problems video for two short sets of machine-learning problems: `material/Quiz5.pdf` (2 pages; a linear support vector machine on four points, and a kernel machine fitted to XOR; no answers given) and `material/Quiz6-ans.pdf` (2 pages; choosing a decision-tree split, and the weighted entropy for one split; answers given). The worked answers to the first set are in this outline and in `Quiz5-ans.md`; the second set's given answers are kept and explained more fully. Every number on screen was checked by `check/check.py` (35 checks, all pass; Appendix A). Outline written 2026-12-12.*

A rendered video (Remotion, 1920×1080) of 26 scenes with a drafted voiceover, still to be recorded. It works through seven questions. Each one is read out with its question card on screen, then **4 s of silence** with a countdown ring so the viewer can pause and try it, then the working, step by step, in plain words.

- **Plain words, no calculus.** The usual way to explain these answers goes through Lagrange multipliers and logarithms. This video never needs either:
  - the widest gap is found by measuring, not by optimising;
  - the weights come from two simple equations;
  - the α's come from "pushes that balance";
  - the kernel machine is a weighted vote;
  - entropy is "how mixed a group is", read from a few values that need only halving.

  Each formula on screen is said once in words, and every number is worked by hand on screen.
- **Standalone.** The screen and the voiceover never say "quiz", "exam", "course", "class", "lecture", "the textbook", a course number, a page or a question number from the sets. On screen the problems are numbered 1–4 within this video (*Problem 1 of 4 · part 2 of 4*). The `[Q5.3]`-style tags in this outline are production notes only.
- **No people drawn.** The loan applicants are rows in a table, never figures.
- **Questions as set, lightly trimmed.** "The figure above" becomes "the figure". The decision tree printed with Problem 4 is shown without its entropy values, because those are the answers (Appendix D.3).
- **One pause per question card.** Seven pauses: four for Problem 1's four parts, one each for Problems 2–4. During each `<gap 4>` only the countdown ring moves, and no card shows or hints at its answer before the countdown ends.
- **One animation per slide** (after `REMOTION_GUIDE.md` §11):
  - one moving idea per slide, on the words that name it, and nothing scheduled after a slide's last word;
  - no device used twice, except the recurring elements and callbacks named as callbacks;
  - devices are checked against *The Widest Margin* and *Split by Split*, which cover the same topics (Appendix F).
- **Short gaps between frames:** about 0.6 s after each frame's narration, with no end holds.
- **Mono rules:** JetBrains Mono for numbers, vectors and formulas. Use ⇒, never ⟹. Write 1/2, never ½. Use ≈ for rounded values (0.918, 5.66).
- **Heavy effects** (`@remotion/effects`), once each, for one meaning, for a few seconds:

| Effect | Slide | Meaning |
|---|---|---|
| `dotGrid` | P1-Q1 | the plane the four points sit on, laid down before they are placed |
| `regionBlur` | P1-W2 | everything outside the gap blurs: only the points on its edges matter |
| `barrelDistortion` | P2-W2 | squaring a similarity: small values stay small, larger ones swell |
| `liquidContours` | P2-W4 | the whole kernel machine as a landscape of levels, with (0, 2) on the 7 contour |
| `radialWipe` | S2-1 | the mixedness dial's face sweeping open from *pure* round to *half and half* |

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~14.5 min: the voiceover drafted here is about 10,950 characters, so about 13.5 min at 13.5 characters a second; plus 7 pauses × 4 s; plus 26 frames × 0.65 s (Appendix C.4). |
| **Assumed audience** | Students practising these problems who know what a classifier is, and have seen the words *support vector*, *kernel* and *entropy* once, but want each step explained without calculus. |
| **Promise** | Each question, four seconds to try it, then the answer worked out by hand, with one plain sentence on why it works. |
| **One-line answer** | Measure the gap and split it down the middle; let the training points vote; split where the groups come out tidiest. |

### 0.1 The problems

| On screen | Source | Asks | Answer |
|---|---|---|---|
| Problem 1, part 1 of 4 | Quiz 5, Q1 | the closest points c, d of the two convex hulls | c = (4, 6), d = (8, 10) |
| Problem 1, part 2 of 4 | Quiz 5, Q2 | the support vectors | (2, 8), (6, 4), (8, 10) |
| Problem 1, part 3 of 4 | Quiz 5, Q3 | w and b, scaled to ±1 on the support vectors | w = (−1/4, −1/4), b = 7/2 |
| Problem 1, part 4 of 4 | Quiz 5, Q4 (optional) | w as a combination of the support vectors | α = 1/32, 1/32, 1/16 (and 0 for (10, 12)) |
| Problem 2 | Quiz 5, Q5 | the XOR kernel machine's value at (0, 2) | 7 (class +1) |
| Problem 3 | Quiz 6, Q1 | which feature splits node 3 | B |
| Problem 4 | Quiz 6, Q2 | the weighted entropy for Age under *rent* (first, the entropy of rent → 30–40) | 1.00 for the node; 1/3 ≈ 0.333 weighted; information gain 0.585 |

### 0.2 Terminology on screen (each said once, where it first matters)
- **Class +1 / class −1:** the two groups a classifier sorts into.
- **Score** f(x) = w·x + b: "the classifier's score": positive means class +1, negative means class −1, zero is the dividing line.
- **Dot product** w·x: "multiply matching coordinates and add" (the Toolkit card A shows it).
- **Convex hull:** "the smallest shape that holds every point of a class, with no dents". With two points it is the segment between them.
- **Support vectors:** the points that sit right on the edges of the widest gap.
- **α (alpha):** "how hard each support vector pushes on the dividing line".
- **Kernel** K(u, v): "a similarity score between two points"; here, the dot product, squared.
- **Entropy:** "how mixed a group is": 0 when everyone has the same label, 1 when it's half and half.
- **Weighted entropy** and **information gain:** "the average mixedness after a split" and "how much tidier the split made things".

### 0.3 Notation on screen
- Points as `(2, 8)`; vectors as `w = (−1/4, −1/4)`; the score as `f(x) = w·x + b`, never `wᵀx` (the card for Problem 1 part 3 keeps the set's `wᵀx`, and the first work frame says it is the same thing).
- The sum of coordinates gets a name on screen: **s = x₁ + x₂** (Problem 1 only). It is the key simplification: every line in Problem 1 is "s = some number".
- The kernel machine's score is `g(x) = Σ αₖ rₖ K(xₖ, x) + b`, shown once, then always as a table of votes.
- Entropy values to three places (0.811, 0.918, 0.333), with exact forms where they're simple (1/3).
- Working: one step per line, with its reason in small grey text to the right; never more than about 6 lines of working on screen at once.

### 0.4 Visual language
- **Canvas:** the series' dark ground (kit `C`: bg #0a0f1f, panel #151c36, line #33406b, text #f1f4ff, dim #9eabd0), Figtree for prose, JetBrains Mono for numbers.
- **Colour roles, fixed for the whole video:**
  - **blue** #5b9dff: class +1, *yes*, and anything on the +1 side (as in the set's figure, blue squares);
  - **red** #ff6b7a: class −1, *no* (the set's red triangles);
  - **gold** #ffcf5c: the dividing line, the score's zero, the chosen split;
  - **slate** #b3bdd8, dashed: the edges of the gap (score ±1);
  - **violet** #b08cff: α's and the countdown ring;
  - **teal** #3fd6c6: similarity (kernel values) and entropy gauges;
  - **green** #5fe08a: the answer box.
- **Invented pictures are labelled** *illustration*. Every value shown in an animation is one already in that slide's checked content.

### 0.5 Recurring elements (the only devices that repeat)
1. **R1 question card.** Deals in with the tag *Problem k of 4* (and *part j of 4* in Problem 1); its text prints as it is read; then everything stops.
2. **R2 countdown ring.** Violet, 4 s, top right; the only motion during a pause.
3. **R3 question strip.** On the first work frame the card shrinks to a one-line strip along the top.
4. **R4 answer box.** Green, lands with a spring when the answer is first said.
5. **R5 in-plain-words banner.** Slides up under the work on the problem's last sentence: the one-line reason.

### 0.6 The frame template (every problem)
1. **Question frame (Q).** R1 with the question. The voiceover reads it in plain words, then a short cue: "Pause the video and try it." the first time, then "Your turn." or "Try it." Then `<gap 4>`.
2. **Work frames (W).** R3; the working builds below; the answer lands in R4.
3. **Plain words (R5).** The last work frame ends with one sentence on why it works.

### 0.7 Running examples
- **Four points** (Problem 1): (2, 8), (6, 4) in class +1; (8, 10), (10, 12) in class −1. Shown on a 0–12 grid, as in the set's figure.
- **XOR** (Problem 2): (0, 0) and (1, 1) in class −1; (1, 0) and (0, 1) in class +1; the new point (0, 2).
- **Eight rows of A, B, C** (Problem 3) and **ten loan applicants** (Problem 4), exactly as the set gives them.

---

## S0. Intro (~25 s)

**S0.1: Pause and Sort**
- Title card *Pause and Sort*, and the four-step strip: *Question → 4 s → Answer → In plain words*.
- The four problems as small chips: *the widest gap* · *a weighted vote* · *the tidiest split* · *how mixed is it?*
- **VO:** "Four problems about sorting things into two groups. First, finding the widest possible gap between two groups of points. Then, a classifier that decides by taking a vote. Then two problems about splitting a table so the groups come out as tidy as possible. Each question gets four seconds of quiet: that's your cue to pause the video and try it. Then we'll work it out together, in plain words, with no calculus."

*Animation, slide S0-1 · Pause and Sort*
- The title types in. Beneath it, a loose heap of blue squares and red triangles (*illustration*) sits in the middle of the frame.
- On "sorting things into two groups" the heap **shakes apart**: blue shapes slide left, red slide right, and settle in two tidy columns.
- On "Four problems" the four problem chips set in a row between the columns, one per phrase: *the widest gap* on "widest possible gap", *a weighted vote* on "taking a vote", the last two on "as tidy as possible".
- On "four seconds of quiet" the chips slide down and the four-step strip prints above them, one step per phrase: *Question*, then *4 s* (with a small, static, already-full ring), then *Answer* on "work it out", then *In plain words* on "plain words". Nothing moves after "calculus".

## S1. Toolkit A: a line that sorts (~45 s)

**S1.1: A score with a sign**
- Card rows:
  1. **Dot product:** w·x = w₁x₁ + w₂x₂: multiply matching coordinates and add.
  2. **Score:** f(x) = w·x + b. Positive: class +1. Negative: class −1. Zero: on the dividing line.
  3. **w** points across the line, toward class +1. **b** slides the line without turning it.
- **VO:** "Two tools first. The dot product of two vectors: multiply matching coordinates, and add. So w dot x is w one times x one, plus w two times x two. A straight-line classifier gives every point a score: w dot x, plus a number b. A positive score means class plus one, negative means class minus one, and a score of zero puts you right on the dividing line. The vector w points across the line, toward the plus-one side, and changing b slides the line without turning it."

*Animation, slide S1-1 · A score with a sign*
- Row 1, on "multiply matching coordinates": two short columns of numbers, `w = (3, 2)` and `x = (1, 4)` (*for example*), sit side by side. Their entries **zip together** pair by pair like the teeth of a zipper: on "times" the pairs merge into `3` and `8`, and on "add" these slide into one cell, `11`.
- Row 2, on "every point a score": a small plane (*illustration*) with a gold line across it. A probe dot glides across the plane, carrying a score tag. The tag counts down smoothly, `+2.0 … +0.5`, as it nears the line. It turns gold at `0` on "dividing line" and red at `−1.0` beyond it.
- Row 3, on "points across the line": a gold arrow **w** grows out of the line toward the blue side. On "slides the line" the line glides parallel to itself and back, and the arrow rides with it, never turning.

---

## Problem 1. The widest gap (~6.5 min) *[Q5.1–Q5.4]*

**P1-Q1: Find the closest points**
- Card: the plot (four points on a 0–12 grid) and the table (`i`, `xᵢ`, `yᵢ`): (2, 8) +1, (6, 4) +1, (8, 10) −1, (10, 12) −1.
  - *Train a linear SVM on this dataset: two points in each class. The decision boundary will be a line separating the two classes. Part 1: find the point **c** in the +1 class's convex hull and the point **d** in the −1 class's convex hull that are closest to each other. Do it by looking at the diagram.*
- **VO:** "Problem one. Four points. Two, eight and six, four are in class plus one. Eight, ten and ten, twelve are in class minus one. We want the line that separates them with the widest possible gap. Part one. Each class has a convex hull: the smallest dent-free shape that holds all its points. With two points, that's just the segment between them. Find the point c on the plus-one hull and the point d on the minus-one hull that are closest together. Pause the video and try it." `<gap 4>`

*Animation, slide P1-Q1 · Q: the closest points*
- R1 deals in. **`dotGrid`** (its only use) lays a fine grid of dots over the plot area: the plane, before anything is on it.
- On "two, eight" and "six, four" two blue squares land on their grid dots. On "eight, ten" and "ten, twelve" two red triangles land. Each mark arrives as its coordinates are said, and its table row lights at the same moment.
- On "just the segment between them" a thin blue segment joins the squares and a thin red one joins the triangles. Then R2 runs alone for 4 s.

**P1-W1: c = (4, 6), d = (8, 10)**
- Add up each point's coordinates, s = x₁ + x₂:
  - the whole blue segment has s = 10: (2, 8) gives 10, (6, 4) gives 10, and so does every point between;
  - the red points have s = 18 and s = 22.
- So (8, 10) is the red point nearest the blue side. The red segment runs straight away from the blue one, so its closest point is that near end: **d = (8, 10)**.
- From (8, 10), go straight toward the blue segment, at a right angle to it: you land on (4, 6), the middle of the blue segment. **c = (4, 6)**.
- The gap: from (4, 6) to (8, 10) is 4 across and 4 up, a length of 4√2 ≈ 5.66. Nothing else is that close: either blue point to (8, 10) is √40 ≈ 6.32.
- R4: **c = (4, 6), d = (8, 10)**
- **VO:** "Here's a shortcut: add up each point's coordinates. Two plus eight is ten, and six plus four is ten too. In fact every point on the blue segment adds up to ten. The red points add up to eighteen and twenty-two. So eight, ten is the red point nearest the blue side, and since the red segment runs straight away from the blue one, d is eight, ten. Now go from d straight toward the blue segment, at a right angle. You land at four, six, the middle of the blue segment. That's c. They're four across and four up apart, about five point six six. Every other pair is farther: either blue point to eight, ten is about six point three."

*Animation, slide P1-W1 · W: two stains meet*
- R3: the card shrinks to its strip; the plot grows to fill the left two-thirds.
- On "add up each point's coordinates" a small mono tag appears beside each point: `s = 10`, `10`, `18`, `22`. On "every point on the blue segment" a bead runs along the blue segment, and its own tag stays `s = 10` the whole way.
- On "straight away" the red segment gets a faint arrow continuing past (10, 12), pointing off the plot.
- On "straight toward the blue segment": two **ink stains** (*illustration*) start spreading at the same speed, one from the whole blue segment and one from the red segment. Both are soft-edged and translucent, blue and red. They first touch at one spot, (6, 8). Straight lines then draw from that spot back to (4, 6) and to (8, 10), meeting the segments at right angles. The stains fade, and the two points stay ringed in their colours.
- On "four across and four up" a small right-angle triangle draws between c and d with legs `4` and `4`, and the length tag `4√2 ≈ 5.66`. On "every other pair is farther" faint grey lines from (2, 8) and (6, 4) to (8, 10) flash with `≈ 6.32` and fade. R4 lands.

**P1-Q2: Which are the support vectors?**
- Card: *Part 2: which of the four points are the support vectors?*
- **VO:** "Part two. The support vectors are the points that sit right on the edges of the widest gap. Which of the four points are they? Your turn." `<gap 4>`

*Animation, slide P1-Q2 · Q: support vectors*
- R1 only, with the plot from W1 small beside it (c, d and the four points; no lines yet). R2 for 4 s.

**P1-W2: three support vectors**
- The widest dividing line cuts the c–d gap in half, at right angles: it passes through (6, 8), the midpoint, and runs along s = 14.
- Its two edges run parallel to it through c and d: s = 10 and s = 18.
- On the edge s = 10: **both** blue points, because the whole blue segment lies along it.
- On the edge s = 18: (8, 10).
- (10, 12), with s = 22, sits behind the edge, and moving it a little wouldn't change the line.
- R4: **Support vectors: (2, 8), (6, 4), (8, 10)**
- **VO:** "The widest line cuts the gap between c and d in half, at a right angle. It runs through six, eight, where every point adds up to fourteen. The gap's two edges are parallel to it: one through c, where things add up to ten, and one through d, where they add up to eighteen. Now look at what touches the edges. The whole blue segment lies along the ten edge, so both blue points touch it. Eight, ten touches the other edge. Ten, twelve sits well behind it. Nudge it, and nothing changes. So three of the four are support vectors."

*Animation, slide P1-W2 · W: the edges close in*
- On "cuts the gap … in half": a gold tick marks (6, 8), the middle of the c–d line, and the gold dividing line grows out of it at right angles, in both directions, labelled `s = 14`.
- On "two edges": two slate dashed bars start **on** the gold line and slide apart, parallel, like two plates being pushed outward. The bar heading toward the blue side stops with a small jolt when it meets the blue segment, labelled `s = 10`. It touches along its whole length, so both squares light at once. The other bar stops at (8, 10), labelled `s = 18`.
- On "Ten, twelve sits well behind it": **`regionBlur`** (its only use) blurs everything outside the band between the two bars, so (10, 12) goes soft and out of focus. On "Nudge it" the blurred triangle drifts a little, and the bars and gold line don't move. The blur clears.
- On "three of the four" small violet flags plant on (2, 8), (6, 4) and (8, 10). R4 lands.

**P1-Q3: Find w and b**
- Card: *Part 3: find the weight vector **w** and bias b. The decision function is f(x) = wᵀx + b. It should be positive for the +1 class, negative for the −1 class, and scaled to take the values ±1 on the support vectors.*
- **VO:** "Part three. Find the weights w and the number b, so that the score, w dot x plus b, is positive for class plus one and negative for class minus one, and is exactly plus one or minus one on the support vectors. Try it." `<gap 4>`

*Animation, slide P1-Q3 · Q: w and b*
- R1 only (`wᵀx` on the card; a small grey note beside it, *the same as w·x*, set from the start). R2 for 4 s.

**P1-W3: w = (−1/4, −1/4), b = 7/2**
- The score must change only as you cross the line, so it depends only on s = x₁ + x₂. It is bigger on the blue side, where s is smaller:
  - f = −k·s + b, i.e. **w = (−k, −k)**.
- The two edges give two equations:
  - at s = 10, f = +1: −10k + b = 1;
  - at s = 18, f = −1: −18k + b = −1.
- Subtract: going from s = 10 to s = 18, eight steps, the score drops by 2. So each step costs **k = 2/8 = 1/4**.
- Then b = 1 + 10 × 1/4 = **7/2**.
- R4: **w = (−1/4, −1/4), b = 7/2**, so f(x) = −(x₁ + x₂)/4 + 7/2.
- **VO:** "The score has to change only as you cross the dividing line, so it can only depend on the sum, s. And it should be bigger on the blue side, where s is smaller. So the score is minus k times s, plus b. That means w is minus k, minus k. The two edges give us two equations. Where s is ten, the score is plus one. Where s is eighteen, it's minus one. Going from ten to eighteen, eight steps, the score drops by two. So each step costs a quarter: k is one quarter. Then b is one, plus ten quarters: seven halves. The weights are minus a quarter, minus a quarter, and b is three and a half."

*Animation, slide P1-W3 · W: the score as a ramp*
- On "only depend on the sum": the plot **turns side-on**, a CSS 3D rotation about the gold line, until the frame shows a single horizontal axis labelled `s` from 6 to 24. The four points sit on it at 10, 10 (stacked), 18 and 22.
- On "two equations": a vertical axis `f` rises at the left. Two pegs drive in: one at (10, +1) in blue and one at (18, −1) in red. A straight **ramp** lays itself between them and extends to both ends.
- On "eight steps" a horizontal bracket spans the ramp's run from s = 10 to s = 18, labelled `8`. On "drops by two" a vertical bracket spans its fall from +1 to −1, labelled `2`. On "a quarter" a one-unit slice of the ramp is cut out and magnified beside it, run `1`, fall `1/4`. The equations beside the ramp print `−10k + b = 1`, `−18k + b = −1`, `8k = 2`, `k = 1/4`.
- On "seven halves" the ramp's crossing of `f = 0` is marked at `s = 14`, a callback to the gold line. `b = 7/2` prints, and R4 lands with w and b.

**P1-W3b: check it**
- f(2, 8) = −10/4 + 7/2 = **+1**; f(6, 4) = **+1**; f(8, 10) = −18/4 + 7/2 = **−1**; f(10, 12) = −22/4 + 7/2 = **−2**.
- Width of the gap: 2 divided by the length of w, 2/(√2/4) = 4√2 ≈ 5.66: the same distance as from c to d.
- **R5:** *The widest line cuts the closest gap in half; its score is +1 and −1 on the gap's edges.*
- **VO:** "Check it. Two, eight and six, four score exactly plus one. Eight, ten scores exactly minus one. And ten, twelve scores minus two: it's further out, as it should be. One more check. The width of the gap works out as two divided by the length of w, and that's four root two, about five point six six: exactly the distance from c to d. The widest line cuts the closest gap in half, and its score is plus one and minus one on the edges."

*Animation, slide P1-W3b · W: drop each point on the ramp*
- The ramp from W3 stays. On each point's name, a vertical plumb line drops from that point on the `s` axis up or down to the ramp. A score chip pops at the meeting point: `+1`, `+1`, `−1`, and on "minus two" the plumb line for (10, 12) runs past the `−1` level to `−2`.
- On "the width of the gap" the side view turns back to the plane, reversing the 3D turn. A slate double-headed arrow springs across the band between the two dashed edges, and `2 / |w| = 2 / (√2/4) = 4√2 ≈ 5.66` prints beside it. On "exactly the distance from c to d" the right triangle from W1 (callback) slides into the band and its hypotenuse lies along the double arrow, the same length end to end.
- R5 banner on the last sentence.

**P1-Q4: w from the support vectors**
- Card: *Part 4 (optional): write **w** as a combination of the support vectors, with coefficients αᵢ.*
- **VO:** "Part four, an optional extra. Write w as a mix of the support vectors: alpha one times the first, and so on, where each alpha says how hard that point pushes on the line. Try it." `<gap 4>`

*Animation, slide P1-Q4 · Q: a mix of support vectors*
- R1 only, with the three flagged support vectors small beside it. R2 for 4 s.

**P1-W4: α = 1/32, 1/32, 1/16**
- The rule: **w = α₁y₁x₁ + α₂y₂x₂ + α₃y₃x₃**. Each α is zero or more, and each yᵢ is the point's class, so the red point enters with a minus sign. (10, 12) isn't a support vector: its α is 0.
- The pushes balance: the blue pushes add up to the red push, **α₁ + α₂ = α₃**.
- The two blue points sit symmetrically about c, so they push equally: α₁ = α₂ = a and α₃ = 2a. Then:
  - w = a·(2, 8) + a·(6, 4) − 2a·(8, 10) = a·(8 − 16, 12 − 20) = a·(−8, −8).
- That has to be (−1/4, −1/4), so 8a = 1/4 and **a = 1/32**.
- R4: **w = (1/32)(2, 8) + (1/32)(6, 4) − (1/16)(8, 10)**, so α = 1/32, 1/32, 1/16, and 0 for (10, 12).
- *(Without the symmetry shortcut: the two coordinates give 6α₁ + 2α₂ = 1/4 and 2α₁ + 6α₂ = 1/4, whose only solution is α₁ = α₂ = 1/32.)*
- **R5:** *Only the points on the edges hold the line in place, and their pushes balance.*
- **VO:** "The rule is: w equals alpha one times y one times x one, plus the same for the other support vectors. Each alpha is zero or more, and y is the point's class, so the red point comes in with a minus sign. Ten, twelve isn't a support vector, so its alpha is zero. The pushes have to balance: the two blue alphas add up to the red one. And the two blue points sit symmetrically around c, so they push equally. Call each blue alpha a. Then the red one is two a. Now add it up: a times two, eight, plus a times six, four, minus two a times eight, ten, gives a times minus eight, minus eight. That has to equal minus a quarter, minus a quarter, so a is one thirty-second. The alphas are one thirty-second, one thirty-second, and one sixteenth. Only the points on the edges hold the line in place, and their pushes balance."

*Animation, slide P1-W4 · W: arrows tip to tail*
- On "w equals alpha one times …" the rule prints. Beside it, the plane with the gold line and its three flagged support vectors. On "The pushes have to balance" violet **push arrows** (*illustration*) grow from each support vector and press on the gold line, two short ones from the blue side and one from the red side, and the line trembles until the red arrow's length equals the two blue ones' together; then it holds still.
- On "they push equally" the two blue arrows become the same length, both labelled `a`, and the red one is labelled `2a`, exactly as long as the two together.
- On "Now add it up": an inset grid, magnified and labelled *×4*, opens beside the working. Three arrows draw **tip to tail** from the origin: `a·(2, 8)` in blue, then `a·(6, 4)` in blue from its tip, then `−2a·(8, 10)` in red, doubling back. The red arrow ends at a point on the diagonal, and a gold arrow from the origin to that point is labelled `a·(−8, −8)`.
- On "one thirty-second" the gold arrow is relabelled `(−1/4, −1/4) = w`, and the push arrows take their values `1/32`, `1/32`, `1/16`. R4, then R5.

---

## Problem 2. A kernel takes a vote (~3.5 min) *[Q5.5]*

**P2-Q: the classifier at (0, 2)**
- Card: the table: points (0, 0), (1, 0), (0, 1), (1, 1); truth −1, +1, +1, −1; α = 6, 4, 4, 2; b = −1.
  - *A support vector machine is fitted to XOR with the kernel K(x₁, x₂) = (x₁ᵀx₂)². It must fit the training data in the table, and its solution is the α's and b given. At the support vectors its value is −1 or +1. What is its value at x = (0, 2)? Hint: compute the kernel of x with each training point.*
- **VO:** "Problem two. Four training points: zero, zero and one, one are in class minus one; one, zero and zero, one are in class plus one. That's the pattern called XOR, and no straight line can separate it. So this classifier uses a kernel: take the dot product of two points, and square it. Its answer is already worked out for you: the alphas are six, four, four and two, and b is minus one. What is the classifier's value at the new point, zero, two? Hint: compare zero, two with each training point using the kernel. Try it." `<gap 4>`

*Animation, slide P2-Q · Q: XOR and a new point*
- R1 with the table. Beside it a small 2 × 2 grid: on "zero, zero and one, one" red triangles land on opposite corners; on "one, zero and zero, one" blue squares land on the other two.
- On "no straight line can separate it" a gold line slides in and pivots once across the square, and at each angle at least one mark sits on the wrong side, flashing. The line fades.
- On "zero, two" a grey hollow dot appears above the grid, at (0, 2), with a `?`. R2 for 4 s.

**P2-W1: the vote**
- The classifier's score at a point x is a **weighted vote**:
  - g(x) = Σ αₖ · rₖ · K(xₖ, x) + b
  - each training point votes; **αₖ** is its weight, **rₖ** its side (+1 or −1), and **K(xₖ, x)** how similar it is to x; then add b.
- **VO:** "Here's how a kernel classifier decides. Every training point casts a vote. The size of its vote is its alpha, times how similar it is to the new point, and the direction is its class: plus or minus. Add up all the votes, add b, and the sign of the total is the answer. So we need four similarities."

*Animation, slide P2-W1 · W: four voters*
- R3. The four training points from the grid **step forward** as four ballot cards (*illustration*) in a row. Each card has three slots: *weight α* (violet), *side r* (blue or red), *similarity K* (teal, empty for now).
- On "its alpha" the violet slots fill: `6`, `4`, `4`, `2`. On "its class" the side slots fill: `−`, `+`, `+`, `−`, and each card's border takes its colour.
- On "add b" a fifth, narrower card joins at the end: `b = −1`. On "four similarities" the four teal slots pulse empty.

**P2-W2: four similarities**
- Dot product of (0, 2) with each training point, then squared:

| training point | dot product with (0, 2) | squared = K |
|---|---|---|
| (0, 0) | 0·0 + 0·2 = 0 | 0 |
| (1, 0) | 1·0 + 0·2 = 0 | 0 |
| (0, 1) | 0·0 + 1·2 = 2 | 4 |
| (1, 1) | 1·0 + 1·2 = 2 | 4 |

- **VO:** "Compare zero, two with each point: multiply matching coordinates and add, then square. With zero, zero, everything is zero. With one, zero, it's one times zero plus zero times two: zero again. With zero, one, it's zero plus one times two: two, and squared, four. With one, one, also two, so four. Two of the points have nothing in common with the new one. Two have a similarity of four."

*Animation, slide P2-W2 · W: square the similarities*
- The zipper from Toolkit A returns, as a named callback. For each row in turn, on its point's name, the coordinates of `(0, 2)` zip against the training point's, and the products merge into the dot-product cell: `0`, `0`, `2`, `2`.
- On "and squared, four" the squaring runs as a **lens**: **`barrelDistortion`** (its only use) bulges the dot-product column outward. The `0`s stay small at the edge of the bulge, while each `2` swells and settles as `4` in the K column. The lens relaxes.
- On "Two have a similarity of four" the teal K slots on the ballot cards fill: `0`, `0`, `4`, `4`.

**P2-W3: add the votes**
- Votes αₖ · rₖ · Kₖ: 6·(−1)·0 = **0**, 4·(+1)·0 = **0**, 4·(+1)·4 = **+16**, 2·(−1)·4 = **−8**.
- Total 16 − 8 = 8; plus b = −1: **g(0, 2) = 7**.
- Positive, and well past +1: (0, 2) is confidently class +1.
- R4: **g(0, 2) = 7 ⇒ class +1**
- **VO:** "Now the votes. The first two points have zero similarity, so their votes are zero, whatever their alphas. Zero, one votes four, times plus one, times four: plus sixteen. One, one votes two, times minus one, times four: minus eight. Sixteen minus eight is eight. Add b, minus one, and the classifier's value is seven. It's positive, so zero, two goes in class plus one, and it's far past plus one, so the classifier is sure."

*Animation, slide P2-W3 · W: the running total*
- Under the ballot cards, a horizontal number line from −10 to +20, with a gold `0` and slate ticks at ±1, and a marker at 0.
- On "their votes are zero" the first two cards flip face-down and print `0`, and the marker doesn't move.
- On "plus sixteen" the third card's product prints `+16` and the marker **slides** right to 16 with a blue trail. On "minus eight" the fourth card prints `−8` and the marker slides back to 8 with a red trail. On "Add b" the narrow card nudges it to 7.
- On "class plus one" the marker's region of the line, beyond +1, washes blue. R4 lands.

**P2-W4: the whole classifier in one line**
- Multiply the vote out for any point x = (x₁, x₂). It simplifies to:
  - **g(x) = 2·(x₁ − x₂)² − 1**
- In plain words: the score depends only on how different the two coordinates are.
  - Equal coordinates, like (0, 0) and (1, 1): −1.
  - Coordinates one apart, like (1, 0) and (0, 1): +1.
  - (0, 2) is two apart: 2·4 − 1 = 7, as before.
- **R5:** *A kernel classifier is a weighted vote of similarities; here the vote boils down to "how different are the two coordinates?"*
- **VO:** "Here's a bonus that makes the whole thing make sense. If you multiply the vote out for any point, it collapses to two times the square of the difference between the two coordinates, minus one. When the coordinates are equal, like zero, zero or one, one, that's minus one. When they're one apart, like one, zero, it's plus one. That's exactly XOR. And zero, two is two apart: two times four, minus one, seven. The kernel classifier is just a weighted vote of similarities, and here, the vote boils down to: how different are the two coordinates?"

*Animation, slide P2-W4 · W: the landscape of the vote*
- On "multiply the vote out" the four ballot cards slide together and **fold into** a single line, `g(x) = 2(x₁ − x₂)² − 1`.
- On "the difference between the two coordinates" a plane from −1 to 3 on each axis fills the right half. **`liquidContours`** (its only use) draws its level lines as slowly settling liquid bands, running parallel to the diagonal x₁ = x₂. The diagonal valley is labelled `−1`, and the bands on either side `+1` and `7`.
- On "zero, zero or one, one" the two red marks drop into the valley. On "one, zero" the two blue marks land on the `+1` bands. On "zero, two" the grey dot lands on the `7` band and turns blue.
- R5 banner. The contours settle and hold.

---

## S2. Toolkit B: how mixed is a group? (~50 s)

**S2.1: Entropy, without logarithms to fear**
- Card rows:
  1. A group is **pure** when every member has the same label, and **mixed** when it doesn't.
  2. **Entropy** measures how mixed it is: **0** for pure, **1** for half and half (with two labels).
  3. Other mixes fall in between: 1 in 4 is 0.811; 2 in 6 is 0.918.
  4. A split is good when the groups it makes are **purer**. Average their entropies, weighting each group by its size.
- **VO:** "Now trees. A decision tree asks one question at a time and splits the data into groups. A group is pure if everyone in it has the same label, and mixed if not. Entropy measures how mixed. It's zero for a pure group, and one for a group that's exactly half and half. Anything else is in between. One in four is about point eight one. Two in six is about point nine two. A good split leaves purer groups. To score a split, average the groups' entropies, with bigger groups counting for more."

*Animation, slide S2-1 · Entropy, without logarithms to fear*
- To the right of the card, a teal **gauge**: a half-dial from 0 to 1. On "Entropy measures how mixed" its face sweeps open with **`radialWipe`** (its only use), from *pure* at 0 round to *half and half* at 1: the whole scale, before any reading. Under it, a short row of beads that changes per example. On "pure": four blue beads, needle at 0. On "half and half": two blue, two red, and the needle swings to 1.
- On "One in four": one red and three blue, and the needle settles at `0.811`. On "Two in six": two blue and four red, and it settles at `0.918`.
- Along the gauge's arc a faint curve draws as the needle visits each value: the shape of the mixedness curve, highest at half and half (*illustration*, not a plotted formula).
- On "bigger groups counting for more" row 4 prints, and the bead row splits into a long group and a short one, the long one drawn thicker.

---

## Problem 3. Which feature next? (~2 min) *[Q6.1]*

**P3-Q: split node 3**
- Card: the tree (node 1 split on A: A = 0 → node 2, A = 1 → node 3) and the eight-row table:

| A | B | C | class |
|---|---|---|---|
| 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 |

  - *Node 1 of this decision tree was split on feature A. Now we want to split node 3. Which feature should we use? Show your work.*
- **VO:** "Problem three. Here's a table of eight rows, with three yes-or-no features, A, B and C, and a class. A tree has already split the rows on A: A equals zero goes left to node two, A equals one goes right to node three. Now we want to split node three. Should we use B or C? Your turn." `<gap 4>`

*Animation, slide P3-Q · Q: the next question*
- R1 with the table and a three-node tree. On "split the rows on A" the A column lights, and the two branches draw from node 1, labelled `A = 0` and `A = 1`. R2 for 4 s.

**P3-W1: what reaches node 3**
- Only the rows with A = 1 reach node 3. There are four: (1, 1, 1 | 1), (1, 0, 0 | 0), (1, 1, 1 | 1), (1, 1, 0 | 1).
- Their classes: 1, 0, 1, 1: three of one kind and one of the other, so mixed (0.811).
- **VO:** "First, which rows actually reach node three? Only the ones with A equal to one. There are four of them. Their classes are one, zero, one, one. That's mixed: three to one."

*Animation, slide P3-W1 · W: the rows that pass*
- R3. The table stands upright. On "Only the ones with A equal to one" the four A = 1 rows **lift out**, rising a row-height and sliding right under node 3. The other four rows sink and dim.
- On "one, zero, one, one" the four class cells colour blue, red, blue, blue. A small gauge (Toolkit B, as a named callback) appears beside node 3 and settles at `0.811`.

**P3-W2: try B, then C**
- **Split on B:** B = 1 → three rows, classes 1, 1, 1 (pure); B = 0 → one row, class 0 (pure). Both groups pure: average mixedness **0**.
- **Split on C:** C = 1 → two rows, classes 1, 1 (pure); C = 0 → two rows, classes 0, 1 (half and half, mixedness 1). Average: 2/4 × 0 + 2/4 × 1 = **0.5**.
- B leaves nothing mixed. In fact, in node 3 the B column matches the class column exactly.
- R4: **Split node 3 on B.**
- **R5:** *Pick the question whose answers leave the purest groups.*
- **VO:** "Try B. The three rows with B equal to one are all class one. The one row with B equal to zero is class zero. Two pure groups. Now try C. The two rows with C equal to one are both class one, which is pure. But the two with C equal to zero are one of each: half and half. Averaged, that's a mixedness of a half, while B gives zero. In fact, in node three, the B column matches the class column exactly. So split on B. Pick the question whose answers leave the purest groups."

*Animation, slide P3-W2 · W: the table sorts itself*
- The four node-3 rows stand as a small table: B, C, class (blue or red cells).
- On "Try B" the rows **re-sort themselves by B**, sliding past each other until the B = 1 rows sit together on top and the B = 0 row below, and a gold rule draws between the two blocks. The class column now reads as two solid colour blocks, three blue above and one red below. Each block gets a small gauge chip reading `0`.
- On "Now try C" the rows slide again, re-sorting by C. The top block (C = 1) is two blue cells, solid. The bottom block (C = 0) is one red and one blue, **striped**, and its gauge chip swings to `1`.
- On "Averaged" two score chips set side by side, `B: 0` and `C: 0.5`, and the B chip turns gold. On "matches the class column exactly" the two columns in the node-3 rows light together, cell for cell. R4, then R5.

---

## Problem 4. How mixed after the split? (~3.5 min) *[Q6.2]*

**P4-Q: weighted entropy for Age**
- Card: the ten-row table (Age, Income, House, Approve), as the set gives it; beside it the tree's first two levels: *House* → own / rent; rent → *Age* → 20–30 / 30–40 / 50–. No entropy values on the tree (Appendix D.3).
  - *This table shows bank-loan decisions for 10 customers. A decision tree's first question is house ownership; if the answer is "rent", its next question is Age. Compute the weighted entropy needed to get the information gain for choosing Age at this node. First compute the entropy of the node rent → 30–40.*
- **VO:** "Problem four. Ten loan applications, each with an age band, an income band, whether the applicant owns or rents their home, and whether the loan was approved. A tree first asks: own or rent? For the renters, it next asks about age. Find the entropy of the renters aged thirty to forty. Then find the weighted entropy for splitting the renters by age: the number you'd need to work out how much the age question helps. Try it." `<gap 4>`

*Animation, slide P4-Q · Q: the renters by age*
- R1 with the table. On "own or rent" the House column lights. On "For the renters" the tree's *rent* branch draws, then three empty leaves under *Age*. R2 for 4 s.

**P4-W1: sort the renters by age**
- The renters: six rows, 2 yes and 4 no.
- By age:
  - **20–30:** three renters, all *no*: pure.
  - **30–40:** two renters, one *yes* and one *no*: half and half.
  - **50–:** one renter, *yes*: pure.
- **VO:** "Start with the renters. There are six of them: two approved, four not. Now sort them by age. Twenty to thirty: three people, all turned down. That group is pure. Thirty to forty: two people, one approved and one not. Fifty and over: just one person, approved. Pure again."

*Animation, slide P4-W1 · W: three drawers*
- R3. On "Start with the renters" the six *rent* rows slide out of the table, and the four *own* rows dim and stay behind.
- Under the tree's three Age leaves, three **drawers** (*illustration*) pull open from a low cabinet, labelled `20–30`, `30–40` and `50–`.
- On each age band as it is said, that band's rows drop into its drawer as small cards, red for *no* and blue for *yes*: three red, then one blue and one red, then one blue.

**P4-W2: the entropy of rent → 30–40**
- One *yes*, one *no*: exactly half and half, so the entropy is **1**.
- Why 1? Entropy counts the yes/no questions you'd need to guess someone's label. With a 50–50 group, one question settles it. For a group of all *no*, you need none: entropy 0.
  - The formula gives the same: −(1/2 × log₂(1/2) + 1/2 × log₂(1/2)) = −(1/2 × (−1) + 1/2 × (−1)) = 1, because halving once is log₂(1/2) = −1.
- So the three drawers' entropies are **0, 1, 0**.
- R4: **E(rent → 30–40) = 1.00**
- **VO:** "The thirty to forty group is one yes and one no, exactly half and half, so its entropy is one. Here's a way to see why. Entropy counts how many yes-or-no questions you'd need, on average, to guess someone's label. In a fifty-fifty group, one question does it. In a pure group you don't need any: you already know. If you prefer the formula: each half contributes a half, times the log base two of a half, and the log of a half is just minus one, because it's one halving. Minus a half minus a half, negated, is one. So the three age groups have entropies zero, one, and zero."

*Animation, slide P4-W2 · W: one question settles it*
- Beside the `30–40` drawer, its two cards stand up, face-down, one blue and one red (*illustration*). On "one question does it" a single card-sized question chip, *approved?*, slides between them, and both cards flip face-up. One question, and both are known.
- On "In a pure group" the `20–30` drawer's three red cards are shown face-up from the start, and its question chip stays greyed: none needed.
- On "the log of a half is just minus one" a teal bar beside the formula is **cut in half once**, with a tick and the label `log₂(1/2) = −1: one halving`. The formula's terms then fill in, `1/2 × (−1)` twice, and resolve to `1`.
- On "zero, one, and zero" the three drawers get gauge chips: `0`, `1`, `0`. R4 lands.

**P4-W3: weight by size**
- The three groups hold 3, 2 and 1 of the 6 renters, so their weights are 3/6, 2/6 and 1/6.
- Weighted entropy = 3/6 × 0 + 2/6 × 1 + 1/6 × 0 = **2/6 = 1/3 ≈ 0.333**.
- R4: **weighted entropy for Age = 1/3 ≈ 0.333**
- **VO:** "Now average them, but weight each group by how many people it holds. Three of the six renters are in the first group, two in the second, one in the third. So it's three sixths times zero, plus two sixths times one, plus one sixth times zero. Only the middle group counts: two sixths, a third, about point three three three. That's the weighted entropy for splitting the renters by age."

*Animation, slide P4-W3 · W: the mixedness levels out*
- The six renters become six equal-width cells in a row, grouped `3 | 2 | 1` by the drawers they came from: the width of each group is its share, `3/6`, `2/6`, `1/6`, printed as each share is said.
- Each cell fills with teal (*illustration*, like water in a tank) to its group's entropy: on "times zero" the first three stay empty; on "times one" the middle two fill to the top line, `1`; on the last "times zero" the last cell stays empty.
- On "Only the middle group counts" the walls between the six cells lower and the teal **levels out** across the whole row, settling at a third of the height. A dashed line marks the level, `2/6 = 1/3 ≈ 0.333`: the weighted average is the level the mixedness settles to when it's shared out over everyone. R4 lands.

**P4-W4: how much the age question helps**
- Before the split, the renters are 2 *yes*, 4 *no*: entropy **0.918**.
- After splitting by age: **0.333**.
- **Information gain** = 0.918 − 0.333 = **0.585**.
- For comparison, splitting the renters by income instead leaves a weighted entropy of 3/6 × 0.918 ≈ 0.459, a smaller gain (0.459). Age wins, which is why the tree asks about age here.
- **R5:** *Average the groups' mixedness, weighted by size; the question that lowers it most goes next.*
- **VO:** "This is the number the information gain needs. Before the age question, the renters were two yes and four no: an entropy of about point nine one eight. After it, point three three three. The gain is the drop: about point five eight five. Splitting the renters by income instead would only bring it down to about point four five nine. So age helps more, and that's why the tree asks about age next. Average the groups' mixedness, weighted by size, and the question that lowers it the most goes next."

*Animation, slide P4-W4 · W: the level drops*
- Two upright bars in teal, labelled *before* and *after*. On "two yes and four no" the *before* bar rises to `0.918`. On "After it" the *after* bar rises only to `0.333`.
- On "The gain is the drop" a gold bracket spans the difference between the two bar tops: `0.585`.
- On "by income instead" a third, ghosted bar, labelled *income*, rises to `0.459` beside *after*. Its smaller bracket, `0.459`, draws in grey, and the Age bracket turns gold.
- On "that's why the tree asks about age next" the *Age* node in the tree from P4-Q lights gold. R5 banner.

---

## S3. Outro (~25 s)

**S3.1: Four ways to sort**
- The four plain-words banners, as a list:
  1. The widest line cuts the closest gap in half.
  2. Only the points on the edges hold it in place, and their pushes balance.
  3. A kernel classifier is a weighted vote of similarities.
  4. A good split leaves the purest groups: average the mixedness, weighted by size.
- **VO:** "That's four problems. The widest dividing line cuts the closest gap in half. Only the points on its edges hold it in place, and their pushes balance. A kernel classifier is a weighted vote of similarities. And a good split leaves the purest groups. Measure that by averaging the mixedness, weighted by size. Thanks for working through them."

*Animation, slide S3-1 · Four ways to sort*
- The four takeaways print one per sentence. Beside each one, a tiny still from its problem slides in: the gap with its three flags; the three push arrows; the vote marker at 7; the table sorted by B into two solid blocks; the levelled water line at 1/3.
- On "Thanks" the stills slide together, and the blue and red shapes from the intro sort into their two columns once more. The title *Pause and Sort* fades up between them. Nothing moves after the last word.

---

## Appendix A. Facts, answers and checks

**A.1 Every number is checked.** `check/check.py` checks every answer and every number shown on screen, using exact fractions where it can. It has 35 checks, all pass. It also:
- runs an independent brute-force search over 36,000 directions, confirming that the widest margin is 4√2 ≈ 5.657 along (−1, −1)/√2;
- verifies the Karush–Kuhn–Tucker conditions for α = (1/32, 1/32, 1/16, 0), which together prove the answer to Problem 1 is optimal. The video itself never mentions them.

**A.2 Problem 1 (Quiz 5, Q1–Q4).**
- c = (4, 6), the midpoint of the +1 segment; d = (8, 10); |c − d| = 4√2 ≈ 5.66. Other candidate pairs: (2, 8)–(8, 10) and (6, 4)–(8, 10), both √40 ≈ 6.32; (10, 12) is farther still.
- Boundary s = x₁ + x₂ = 14, through (6, 8); margins s = 10 and s = 18.
- Support vectors: (2, 8), (6, 4), (8, 10). Not (10, 12), which has s = 22 and f = −2.
- w = (−1/4, −1/4), b = 7/2. Scores: +1, +1, −1, −2. The margin width 2/‖w‖ = 4√2 equals |c − d|.
- α = (1/32, 1/32, 1/16, 0). Σ αᵢyᵢ = 0. Σ αᵢ = 1/8 = ‖w‖².
- **Why the edge counts twice.** The +1 hull's closest point is mid-edge (c is the midpoint), so both ends of that edge are support vectors. A common wrong answer is to name only one blue point: P1-W2 shows why both touch.
- **Symmetry shortcut.** The video's α₁ = α₂ rests on the two blue points being mirror images about c, across the c–d line. This holds: (2, 8) and (6, 4) are both 2√2 from c, along the edge. The on-screen footnote gives the two equations that prove it without the shortcut.

**A.3 Problem 2 (Quiz 5, Q5).**
- Kernel values with (0, 2): 0, 0, 4, 4. Votes: 0, 0, +16, −8. g(0, 2) = 7.
- The given solution fits the training data: g = −1, +1, +1, −1 at the four points, and Σ αₖrₖ = 0.
- The closed form g(x) = 4x₁² + 4x₂² − 2(x₁ + x₂)² − 1 = 2(x₁ − x₂)² − 1 is checked on a 7 × 7 grid of integer points. It is a fact about this particular solution, offered in P2-W4 as a bonus. The set doesn't ask for it.

**A.4 Problem 3 (Quiz 6, Q1).**
- Node 3 holds four rows with classes 1, 0, 1, 1 (entropy 0.811).
- A split on B gives weighted entropy 0; a split on C gives 0.5. In node 3, the B column equals the class column.
- The set's answer is "B", and this agrees.

**A.5 Problem 4 (Quiz 6, Q2).**
- The given tree printout's values are all confirmed:
  - root: 5 yes, 5 no, E = 1.000; the House split, E = 0.875;
  - own: 3 yes, 1 no, E = 0.811;
  - rent: 2 yes, 4 no, E = 0.918.
- Under rent, by Age:
  - 20–30: three rows, all no, E = 0;
  - 30–40: one yes, one no, E = 1.00 (the set's boxed value);
  - 50–: one row, yes, E = 0.
- Weighted: 2/6 = 0.333 (the set's boxed value). Information gain: 0.918 − 0.333 = 0.585.
- Income under rent, for comparison: 0–50K has 2 no (E = 0); 50K–100K has 1 no (E = 0); 100K–200K has 1 no and 2 yes (E = 0.918). Weighted, 3/6 × 0.918 = 0.459, so its gain is 0.459, smaller than Age's 0.585.
- **Units.** The set's printout uses log base 2 (bits): the root's 5/5 is 1.000. The video uses the same.
- **The table's age bands** are written as the set writes them: `20–30`, `30–40`, `50–` ("fifty and over" in the voiceover).

**A.6 Nothing in the sets needed correcting.** Both sets were read in full: Quiz 5's two pages, and Quiz 6's two pages including the tree printout. Every given value was rechecked. The one silent change is the card wording: "the figure above" becomes "the figure".

## Appendix B. Pronunciation and spoken forms
- Points are read as pairs, "two, eight", never "two comma eight" or "the point (2, 8)". Points written as vectors on the card, (0 0)ᵀ, are read the same way: "zero, zero".
- w·x is "w dot x"; wᵀx (on one card) is also read "w dot x".
- s = x₁ + x₂ is "the sum, s", and x₁ is "x one".
- αₖ is "alpha", and α₁ is "alpha one".
- K is "the kernel".
- log₂ is "log base two".
- 7/2 is "seven halves" (and "three and a half"); 1/32 is "one thirty-second"; 4√2 is "four root two".
- Age bands: 20–30 is "twenty to thirty", and 50– is "fifty and over".
- XOR is "ex-or".
- If recorded with ElevenLabs:
  - use the house voice and `eleven_multilingual_v2` for drafts, `eleven_v4` for the final;
  - no audio tags beyond a neutral one;
  - each `<gap 4>` is a real 4 s silence spliced into the audio, not an SSML break.

## Appendix C. Build plan (Remotion)
1. **Project.** Create `video/` from the newest kit: Board, chrome with chapter bumpers and the progress bar, the countdown `Ring` at (1760, 190), fx, and `tools/stills.mjs`, `frame.mjs`, `meta.mjs`. Swap `C` for the series palette in §0.4.
2. **Narration.** Write `narration/main/FNN.txt` from the voiceover blocks above, one per frame, with `{s1}` cue marks at the animation steps and `<gap 4>` in the seven Q frames. Record with TTS; timing.json then comes from the recording, and every animation step is re-keyed to the recorded word.
3. **Frames.** 26, in this order:

   | Frames | Slides |
   |---|---|
   | F01–F02 | S0-1, S1-1 |
   | F03–F11 | P1-Q1, P1-W1, P1-Q2, P1-W2, P1-Q3, P1-W3, P1-W3b, P1-Q4, P1-W4 |
   | F12–F16 | P2-Q, P2-W1, P2-W2, P2-W3, P2-W4 |
   | F17 | S2-1 |
   | F18–F20 | P3-Q, P3-W1, P3-W2 |
   | F21–F25 | P4-Q, P4-W1, P4-W2, P4-W3, P4-W4 |
   | F26 | S3-1 |

   The long work frames (P1-W1 ~47 s, P1-W4 ~60 s, P4-W2 ~43 s) may be split in two at the storyboard if the recording runs long.
4. **Runtime.**
   - Measure the drafted voiceover at 13.5 characters a second, then add 28 s of pauses and about 0.6 s per frame.
   - Recount after recording; the header's ~14.5 min is an estimate.
5. **Heavy effects.**
   - The five in the table are unchecked so far. Read each one's `.d.ts`, and test it with a still at the start, middle and end of its window.
   - `dotGrid` draws its own pattern: lay it on its own layer under the plot, not over the marks.
   - `regionBlur` needs its region to match the band between the two bars exactly.
   - `barrelDistortion` must stay inside the viewport (an `HtmlInCanvas` limit).
6. **Then** storyboard stills → review → render. Nothing is published.
7. **Build deviations (storyboard, 2026-12-12).**
   - **Countdown ring.** The kit's `Ring` is amber with a "pause and try" label, not violet. The kit is shared, so it was left as it is.
   - **regionBlur (P1-W2).** The effect blurs only an axis-aligned rectangle, so it can't trace the diagonal band. It blurs a rectangle around (10,12) beyond s = 18, as the point drifts. An exact SVG veil dims everything outside 10 ≤ s ≤ 18, so the band itself stays sharp.
   - **liquidContours (P2-W4).** The effect is a noise generator and ignores its children, so it can't draw the level sets of g. Exact SVG level lines and bands carry the meaning. The liquid is a faint texture (alpha 0.2), clipped to the diagonal corridor |x₁ − x₂| ≤ 2.6 and labelled as an illustration. It runs for about 5 s from "the difference", settles, and fades out.
   - **dotGrid (P1-Q1), barrelDistortion (P2-W2), radialWipe (S2-1).** Built as planned. Each one was checked at the first, middle and last frame of its window.
   - **P1-W3 side-on turn.** Built as a perspective turn (rotateZ 45°, then rotateX 88°), which crossfades into a chart with s on the horizontal axis.
   - **P1-W4 inset.** It is labelled "magnified, in units of a", not "×4".
   - **S2-1 curve.** The true entropy curve is drawn in a small chart beside the gauge and labelled "shape: illustration", rather than along the arc.
   - **P4-Q card.** The card prints in reading order, keyed to "find" and "then".
   - **P1-Q2 card.** The card also prints the definition line for support vectors.
   - **P2-W3 marker.** The running total shows only while the marker is at rest (0, 16, 8, 7), so no in-between values appear on screen.
   - **Thumbnail.** A dimmed crop of P1-W2's plot beside the title "Pause and Sort", with no series line. The working and the answer are cropped out.

## Appendix D. Decisions
- **D.1 Remotion, not Manim.** The rule is Manim for math videos and Remotion for everything else. These are machine-learning problems, and the earlier machine-learning videos (*The Widest Margin*, *Split by Split*) are Remotion, so this one matches them.
- **D.2 Standalone wording.**
  - The video never says "quiz", "course" or a course number, and problems are renumbered 1–4.
  - The user's request calls these "the quizzes". If the video should name them (*Quiz 5 and Quiz 6*), that's a one-line change to the title card and R1's tag.
- **D.3 Problem 4's card hides the tree's numbers.** The set prints the full tree with every entropy, including the boxed answers 0.333 and 1.00. Showing it during the pause would give the answer away, so the card shows only the branch structure. The full printout's values are confirmed in A.5, and the 0.918 and 0.811 reappear in the working.
- **D.4 Problem 3 adds numbers.** The set's answer is "column B matches the class column". The video adds the mixedness of each split (0 vs 0.5), which shows why "matches exactly" is the best possible answer, and ties Problem 3 to Problem 4.
- **D.5 Problem 1 part 4 is included.** It is marked optional in the set. The video keeps it, because the "pushes that balance" picture is the plain-words way to see what α means.
- **D.6 The bonus closed form in Problem 2** (P2-W4) goes beyond the set. It's kept, at about 45 s, because it turns a computation into an idea. If time is short, it's the first cut; the video stands without it.
- **D.7 No calculus, no Lagrangian.**
  - α's are found by balance plus one equation, with the two-equation route in a footnote.
  - Logs appear once, as "one halving", for log₂(1/2) only. The other entropies (0.811, 0.918) are read from the gauge, not computed on screen. Their calculation is in A.5.
- **D.8 Order.** The problems follow the sets' order: the SVM problems first, then the trees. Toolkit A comes before Problem 1, and Toolkit B before Problem 3, where each is first needed.

## Appendix E. Coverage

| Slide | Source |
|---|---|
| P1-Q1, P1-W1 | Quiz 5, p. 1, figure, table and Q1 |
| P1-Q2, P1-W2 | Quiz 5, Q2 |
| P1-Q3, P1-W3, P1-W3b | Quiz 5, Q3 |
| P1-Q4, P1-W4 | Quiz 5, Q4 (optional) |
| P2-Q – P2-W4 | Quiz 5, p. 2, Q5 |
| S2-1, P3-Q – P3-W2 | Quiz 6, p. 1, Q1 and its answer |
| P4-Q – P4-W4 | Quiz 6, p. 1, Q2; p. 2, the tree printout and its boxed answers |

## Appendix F. Device ledger

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a mixed heap of shapes shaking apart into two columns | — |
| S1-1 | coordinates zipping together into a dot product; a probe dot whose score tag counts through zero | — |
| P1-Q1 | the plane's dot grid laid first; marks landing as their coordinates are read | `dotGrid` |
| P1-W1 | two ink stains spreading at the same speed, meeting at the midpoint; a right triangle for the gap | — |
| P1-Q2 | (R1 only) | — |
| P1-W2 | two parallel bars sliding apart from the line until they hit points; the far point blurred out | `regionBlur` |
| P1-Q3 | (R1 only) | — |
| P1-W3 | the plane turned side-on into a ramp over s; run and fall brackets, and a one-unit slice magnified | — |
| P1-W3b | plumb lines from each point to the ramp; the gap's width matched against W1's triangle (callback) | — |
| P1-Q4 | (R1 only) | — |
| P1-W4 | push arrows pressing on the line until they balance; arrows tip to tail in a magnified inset | — |
| P2-Q | a gold line pivoting and failing on the XOR square | — |
| P2-W1 | four ballot cards with weight, side and similarity slots | — |
| P2-W2 | the zipper (callback); a lens swelling 2 into 4 | `barrelDistortion` |
| P2-W3 | a marker sliding along a number line, vote by vote | — |
| P2-W4 | ballot cards folding into one formula; a liquid landscape of levels | `liquidContours` |
| S2-1 | an entropy dial swept open, its needle reading bead rows | `radialWipe` |
| P3-Q | (R1 with the A split drawing) | — |
| P3-W1 | rows lifting out of the table under node 3 | — |
| P3-W2 | the table re-sorting itself by B, then by C: solid colour blocks for pure, stripes for mixed | — |
| P4-Q | (R1 with the rent and Age branches drawing) | — |
| P4-W1 | three drawers filling with the renters' cards | — |
| P4-W2 | one question chip flipping two cards; a bar cut in half once | — |
| P4-W3 | six cells filled to their group's entropy, the walls dropping and the level settling at 1/3 | — |
| P4-W4 | before/after bars with the drop bracketed; a ghost bar for income | — |
| S3-1 | the four takeaways with stills; the intro's shapes sorting once more | — |

**Collisions avoided**, against *The Widest Margin* (same SVM material, including a similar by-eye problem) and *Split by Split* (decision trees):
- the road, the rubber-band hull, the violet thread pulled taut between the hulls, white support-vector rings, slack rods and the swap chip are all taken there;
- this video uses ink stains, sliding bars, violet flags, a side-on ramp, push arrows, ballot cards, a self-sorting table, levelling water and a liquid landscape instead;
- *Split by Split* and REMOTION_GUIDE §11 list as taken: the staircase metaphor, stamps, compass, folding rule, dealt cards, see-saw, ruler, abacus, tally board and pie. None is used here (the ramp's run and fall are the real score function, not a staircase).
