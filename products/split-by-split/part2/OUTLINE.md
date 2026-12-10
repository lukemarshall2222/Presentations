# Branches Into Rules
### Every path through a tree is a rule; rules can also be grown one at a time; and a node's question can slant and curve
*An explainer for sections 9.4–9.6 and the Notes (9.7) of Chapter 9, "Decision Trees", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 304–316 (`material/intro-ML.pdf`; exercises and references skipped). It is Part 2 of the chapter outline (`products/split-by-split/OUTLINE.md`) and stands alone. Every number on screen is computed (Appendix A).*

A rendered video (Remotion, 1920×1080) of 23 scenes that reuses the recorded voiceover in `part2/deck/audio` (Clyde, `eleven_v4`, 23 files `F01.mp3` … `F23.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, on screen or in the voice: no "the book", "chapter", "section", "figure", "exercise", "part 2" or "video 2". It assumes no other video. The one idea it needs from a first look at trees (a tree is a sequence of yes/no questions ending in a leaf) is shown in its opening frame, not recalled. Section tags like *[§9.5]* are production notes only.
- **No people beyond what the recorded voice already names.** The voice names learners (Ripper, Foil, CART, OC1), a language (Prolog) and three example names in a logic puzzle (Tom, Ann, Bob). The source's authors and citations (Quinlan, Cohen, Murthy, Breiman and the rest) are not shown. Anything drawn is a token, a card, a piece or a diagram, never a figure.
- **Forward references are dropped on screen.** The source points ahead (soft trees "in section 13.9", forests "in chapter 18", statistical tests "in chapter 20", multilayer perceptrons "in chapter 11") and back ("the instance-based methods of chapter 8"). The recorded voice says none of these, and the screen promises nothing.
- **Every number and plot is computed**, as the chapter outline says: the renewal tree and its rules, the covering set and its rules, the gains, the diagonal set and its trees, the candidate counts, the soft-tree output (Appendix A). Pictures that are not computed (the description-length curve, the three class piles, the omnivariate tree, the network's boundary) are labelled *illustration* or *for example* on screen. No slide here shows a random simulation; if one is added, it is labelled *one simulation*.
- **The voiceover is fixed.** Same 23 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s2 (22.4 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "union" (35.0 s)*). Nothing is scheduled past a scene's recorded end.
- **Short scene gaps:** about 0.6 s between one voice and the next (0.3 s tail, no end holds, no scene holds).
- **Three pause beats** (S2.4, S2.6, S3.3), found by the `<gap 4>` in their recorded voiceover: the question sits on screen while the countdown ring empties over the 4 s of silence, with a tick on each number and a chime at the end. **Nothing moves during a `<gap 4>` except the ring.**
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: a path straightening into a card, a fence staked for each condition, a gain drawn as an area, a rook that can only move along files and ranks. None is decoration.
  - **One moving idea at a time**, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **No device is used twice in this video.** The exceptions are the five recurring elements below and the callbacks named as callbacks (S4-1 brings back S1-3's boxes; S5-1 replays one device from each section in miniature).
  - **The metaphor world is board-game rulebooks and their rule cards:** rule cards, a rulebook's component list, a turn-summary track, a score track, a cut deck, house rules written in pen, game pieces (rook, bishop), a spinner, a cloth draw bag. Plain diagram motion (trees growing, cuts landing, points moving) needs no metaphor.
  - **Earlier signature devices are not used:** no conveyor, no glow on outliers, no line-to-curve morph, no staircase metaphor, no stamps, no compass, folding rule, dealt cards, see-saw, ruler, abacus, tally board or pie. The univariate tree's staircase boundary in S3-1 is the computed boundary itself, not a metaphor. "Stamp green / red" is never a slide's main idea.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.12 lists these.
- **Heavy effects** (`@remotion/effects/<name>`), five, each used once, for one meaning, for a few seconds, on the slide where it means most. No other heavy effect is used.
  - `outline` (S1-3, *One class, several leaves*): traces the contour of the circle class's two boxes as one shape: two leaves, one region.
  - `flannel` (S3-2, *The price of slant*): weaves the axis-parallel candidate cuts into a plaid, warp and weft: every univariate question, few enough to try.
  - `pattern` (S3-5, *How complex should a node be?*): repeats the one-input node tile down the levels of the tree: nodes multiply with depth, so most stay univariate.
  - `dot-grid` (S4-1, *Trees among other methods*): resamples the plane into a lattice of equal dots: the fixed, label-blind bins of nearest-neighbour and kernel methods.
  - `burlap` (S4-2, *Soft trees and forests*): the weave of a cloth draw bag from which each tree of a forest draws its random subset.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D for the cards). Effect parameters are unchecked (Appendix C).
- **Mono rules:** 1/2, never ½; ⇒, never ⟹; subscripts are real subscripts (`N_m` renders as N with a subscript m; `x₁`, `w₀`, `N₊` as shown). The top-right corner stays clear while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 16:42 of recorded speech (1002.2 s over 23 frames), about **16:57** with ~0.65 s per scene for tails and gaps. 6 sections, 23 slides. |
| **Assumed audience** | Someone who knows what classification and regression are and what overfitting means, has met logarithms and averages, and has seen a decision tree as a sequence of yes/no questions (the opening frame shows one, so nothing more is assumed). |
| **Thesis** | A path from root to leaf is a conjunction of tests, so a tree is a rule base you can read, measure (by support) and prune one rule at a time, at the price that pruned rules may overlap. Rules can also be learned directly, one at a time: grow a rule by adding the condition with the best Foil's gain, prune it on held-out data by the rule value metric, remove what it covers, and repeat until description length says stop (sequential covering, as in Ripper; Foil does the same with variables). And a node can test a weighted sum, a quadratic, a sphere or a small network instead of one input: fewer nodes, but a harder search, more data and less readability, a trade an omnivariate tree makes node by node. |
| **One-line answer** | Read every path as a rule, grow rules one at a time when you want them directly, and let a question slant or curve only where the data can pay for it. |

**Terminology (all already in the recorded voiceover; said once, where it first appears):**
- **Conjunction / IF–THEN rule / rule base:** all of a path's tests must hold / the path written as a rule / the set of a tree's rules.
- **Rule support:** the share of the training data a rule covers.
- **Propositional / first-order rule:** tests values of one example / uses variables and predicates. **Predicate:** a function that returns true or false. **Binding:** giving the variables values. **Inductive logic programming:** learning such rules.
- **Sequential covering:** grow a rule (inner loop), prune it, add it, remove what it covers, repeat (outer loop). **Positive / negative:** the two classes; anything no rule covers is negative.
- **Foil's gain:** `s · (log₂ N′₊/N′ − log₂ N₊/N)`, the bits saved per positive times the positives still covered.
- **Growing set / pruning set:** two thirds / one third of the data. **Rule value metric:** `(p − n) / (p + n)` on the pruning set; p true positives, n false positives.
- **Description length:** bits to write down the rules plus bits to list the training examples they get wrong.
- **Default:** the most common class, the answer when no rule fires.
- **Univariate / multivariate (linear) node:** tests one input / a weighted sum of all of them. **Quadratic node, sphere node, network node.** **Omnivariate tree:** chooses the node type per node.
- **Nonparametric, bin, discriminant-based; soft tree; decision forest.**

### Notation on screen
- **Rules** in JetBrains Mono, `THEN` aligned: `IF months > 18.5 AND plan = A THEN y = 0.77`. Classes as `●` (circle) and `■` (square) where a rule ends in a class.
- **Inputs:** `x₁`, `x₂`; on the renewal tree the inputs keep their names (`months`, `calls`, `plan`).
- **Foil's gain:** `gain = s · ( log₂ N′₊/N′ − log₂ N₊/N )`, with `N`, `N₊` (covered, positive among them), primes after the condition, `s` positives still covered.
- **Rule value metric:** `(p − n) / (p + n)`.
- **Nodes:** linear `wᵀx + w₀ > 0`; quadratic `xᵀWx + wᵀx + w₀ > 0`; sphere `‖x − c‖ ≤ α`.
- **Search sizes:** `d × (N_m − 1)` univariate; up to `2ᵈ · C(N_m, d)` linear. `N_m` is N with a real subscript m.
- **Cost:** `O(N log² N)` (the squared log, after the chapter outline's correction 4).
- **First-order:** `IF Father(x, y) AND Female(y) THEN Daughter(y, x)`, with the reading *Father(x, y): x is the father of y* always on screen beside it.
- **Fractions** as `1/2`, `3/4`; arrows `→` and `⇒`, never `⟹`. Never more than ~4 lines of prose on screen besides a rule list, a formula or a table.

### Visual language
- **Canvas:** the series' dark ground, rounded cards, Figtree for prose, JetBrains Mono for rules, formulas and numbers. The palette is the series' (the deck's kit, `part2/storyboard/draw.js`), kept as is:
  - **Blue #6aa9ff:** the circle class; the growing set.
  - **Amber #ffbf5e:** the square class; middling renewal rates (0.45 to 0.7).
  - **Green #5fd99a:** positives in rule learning; high renewal (≥ 0.7); worked answers; the closing title.
  - **Red #ff6b6b:** low renewal (< 0.45); wrong answers and false positives; the pruning set.
  - **Violet #b39dff:** decision nodes, rule-card frames, one-input nodes.
  - **Cyan #5fd3e0:** the second covering rule; linear nodes; condition B in pause 1.
  - **Gold #e8c35a:** network nodes (S3-4, S3-5).
  - **Slate #9aa3b5 / dim #8b919c / ink #ebe7e0:** grids, boards, captions, text.
- **Trees** are drawn with oval decision nodes and square leaves, Yes/No edges labelled in dim italics, as in the chapter's other video.

### Recurring elements
1. **The renewal tree.** The made-up 200-customer tree: root `months > 18.5`; Yes → `plan?` with leaves A 0.77 · B 0.72 · C 0.48; No → `calls > 2.5` with leaves 0.29 (Yes) · 0.54 (No). Leaves coloured by rate. S0-1, S1-1, S1-2, S1-4, S5-1.
2. **Rule cards.** Each rule is a card like a board game's rule card: a violet frame, its name top-left (`R1`), one line per IF condition, the THEN line at the foot, and a corner pip for its support or its counts. First made in S1-2; used in S1-3, S1-4, S2-1, S2-2, S2-5, S2-7, S2-8, S2-9, S5-1.
3. **The covering board.** The 70-point set on a 0–10 plane, drawn as a game board with faint squares: 20 positives as green pegs in two patches, 50 negatives as hollow rings. S2-2, S2-3 (its counts), S5-1.
4. **The diagonal set.** 100 points, 51 circles below and 49 squares above the line x₂ = x₁ + 0.3. S3-1, S3-2 (the heuristics), S5-1.
5. **The countdown ring.** Top-right, empties over 4 s with a tick per number and a chime; on the three pause beats only (S2-4, S2-6, S3-3). Nothing else occupies the top-right corner while it is up.

### Running examples and data sets (computed; Appendix A)
- **Renewal tree** (made up, labelled *made-up data: 200 customers*): months as a customer, support calls, plan A/B/C. Five rules with supports 39, 54, 29, 28, 50. Plan A: 39 customers at 0.77 (> 18.5 months), 25 at 0.68 (≤ 18.5), 64 at 0.73 in all.
- **The 17-point set** (11 circles, 6 squares) and its two-question tree, `x₁ ≤ 4.2`, then `x₂ ≤ 4.55`: S1-3, and S4-1 as a callback.
- **The covering set:** 70 points, 20 positives in two patches; rule 1 `x₁ ≤ 4.43 AND x₂ > 5.73 AND x₁ > 0.77` (14 positives, 0 negatives); rule 2 `x₂ ≤ 2.82 AND x₁ > 5.93 AND x₁ ≤ 9.13 AND x₂ > 1.0` (6, 0). Each condition chosen by Foil's gain; grown until no negatives are covered; pruning skipped (the set is noise-free).
- **The diagonal set:** 100 points split by x₂ = x₁ + 0.3; univariate tree grown to purity: 8 questions, 9 leaves; one linear node `x₂ − x₁ − 0.3 > 0`: 0 errors.
- **Tom, Ann and Bob** (from the recorded voice): facts Father(Tom, Ann), Father(Tom, Bob), Female(Ann).
- **A soft node:** 0.7 left to a leaf of 0.2, 0.3 right to 0.9; output 0.41.
- **Three classes** at 10 %, 30 %, 60 % (*illustration*, S2-8).

### Pause beats (4 s countdown ring each)
1. **S2.4, Which condition?** A rule covers 16 examples, 8 positive. Condition A leaves 4 of 4 positive; condition B leaves 6 of 8. Which does the gain prefer? *(A: 4 × (0 − (−1)) = 4.0; B: 6 × (log₂ 0.75 + 1) = 3.51.)*
2. **S2.6, Keep the condition?** Rule A: 6 right, 2 wrong on the pruning set; drop its last condition and it covers 10 right, 2 wrong. Keep or drop? *(Drop: (6 − 2)/8 = 0.5 against (10 − 2)/12 = 0.67.)*
3. **S3.3, Counting candidates.** 5 inputs, 100 points at a node: how many univariate candidate cuts? *(5 × 99 = 495.)*

---

## S0. Cold open (~1.0 min) *[§9.4, the example tree; set-up]*

**S0.1: Read a path aloud**
- A tree on made-up data (200 customers: months as a customer, support calls, plan A, B or C) predicts renewal. Root `months > 18.5`; Yes → `plan?`: A 0.77 · B 0.72 · C 0.48; No → `calls > 2.5`: Yes 0.29 · No 0.54. Each leaf holds the share of customers reaching it who renewed.
- One path read aloud: more than 18.5 months and on plan A: 77 % renew. Another: 18.5 months or less and three or more support calls: only 29 %.
- Every path from the root to a leaf is one sentence, so the whole tree can be written down as a list of rules.

*Voiceover (recorded, F01, 41.9 s; cues s1 17.52 · s2 26.64 · s3 34.40):*
> Here is a tree that predicts whether customers renew a subscription. The data is made up: two hundred customers, with how many months they've been a customer, how many support calls they've made, and which plan they're on. Each leaf holds the share of customers reaching it who renewed. {s1} Now read one path aloud. More than 18.5 months as a customer, and on plan A: seventy-seven percent renew. {s2} Another. 18.5 months or less, and three or more support calls: only twenty-nine percent. {s3} Every path from the root to a leaf is one sentence. Which means the whole tree can be written down as a list of rules.

*Animation, slide S0-1 · Read a path aloud*
- The renewal tree (recurring element 1) grows a node as each input is named: the root `months > 18.5` on "months" (7.9 s), `calls > 2.5` on "support" (10.0 s), `plan?` on "plan" (12.1 s). On "leaf" (13.8 s) the five square leaves drop in with their rates, green, amber or red by value. Caption: *made-up data: 200 customers*.
- **The device: edge labels peel off into a sentence.** s1 (17.5 s): on "More" (19.8 s) a highlight runs down the root's Yes edge, and the root's test lifts off as words onto a sentence strip at the right, *More than 18.5 months*; on "plan" (23.1 s) the A edge lights and *and on plan A* joins the strip; on "seventy-seven" (24.4 s) the leaf's `0.77` flies to the strip's end as *77 % renew*, in green.
- s2 (26.6 s): the same peel for the second path, onto a second strip: on "18.5" (27.6 s) *18.5 months or less*, on "three" (30.0 s) *and three or more support calls*, on "twenty-nine" (32.4 s) *29 % renew*, in red.
- s3 (34.4 s): on "Every" (34.4 s) the other three paths light faintly in turn, each leaving a blank strip; on "list" (40.7 s) the five strips square up into a numbered list on ruled lines.

**S0.2: Title: Branches Into Rules**
- *Branches Into Rules.*
- Three stops: turning a tree into rules, and why that's useful; learning rules directly from data, one rule at a time, without growing a tree; trees whose questions look at several inputs at once, so the splits can slant and curve.

*Voiceover (recorded, F02, 20.6 s; cues s1 2.56):*
> Branches Into Rules. {s1} First, turning a tree into rules, and why that's useful. Then a way to learn rules directly from data, one rule at a time, without growing a tree at all. And finally, trees whose questions look at several inputs at once, so the splits can slant and curve.

*Animation, slide S0-2 · Title: Branches Into Rules*
- **The device: branches unbend into ruled lines.** On "Branches" (0.0 s) a small bare tree stands in the middle of the frame; its branches straighten one by one into the horizontal ruled lines of a page. On "Rules" (1.0 s) the title sets above the page.
- s1 (2.6 s): the page becomes a contents list, one line per stop, each with a small pictogram: on "turning" (3.4 s) *1 · rules from trees* (a path turning into a card); on "directly" (9.0 s) *2 · rules learned directly, one at a time*; on "several" (16.6 s) *3 · questions on several inputs* (a vertical cut).
- On "slant" (19.2 s) item 3's cut tilts; on "curve" (20.1 s) it bends. No series line, no part number.

---

## S1. Rules from trees (~2.9 min) *[§9.4]*

**S1.1: Trees pick their own inputs**
- The tree uses only the inputs it needs. Suppose the records also held age and region (*for example*): no question on either ever beat the others, so the tree never asks about them. A univariate tree does its own feature selection.
- Position carries meaning: the root's question applies to every customer (200); a deeper one to fewer (122 reach `plan?`, 78 reach `calls > 2.5`). Inputs tested near the root matter more, across the data as a whole.
- Use it directly: grow a tree, keep just the inputs it asked about, and hand them to a different learning method.

*Voiceover (recorded, F03, 37.9 s; cues s1 17.76 · s2 30.56):*
> Notice which inputs the tree uses. Suppose the records also held each customer's age and region. The tree never asks about them: growing it, no question on age or region ever beat the others. So a univariate tree does its own feature selection. {s1} And position carries meaning. The question at the root applies to every customer; one deep down applies to a few. Inputs tested near the root matter more, across the data as a whole. {s2} You can use that directly: grow a tree, keep just the inputs it asked about, and hand those to a different learning method.

*Animation, slide S1-1 · Trees pick their own inputs*
- **The device: the box's component list.** Beside the renewal tree, a rulebook-style *components* list of the customer record's inputs: `months`, `calls`, `plan`. On "age" (5.6 s) and "region" (6.2 s) two more rows are added, marked *for example*.
- On "never" (7.7 s) each decision node draws a thread to the row of the input it tests, and those rows tick; `age` and `region` get no thread and drop to 40 %, *never asked*. On "feature" (16.2 s) the list's heading becomes *selected by the tree*.
- s1 (17.8 s): under each decision node, a bar as wide as the number of customers who reach it (computed): on "root" (20.8 s) the root's bar, 200; on "few" (25.0 s) the deeper bars, 122 under `plan?` and 78 under `calls > 2.5`. On "matter" (27.7 s) the components list reorders by those widths: months, plan, calls.
- s2 (30.6 s): on "keep" (33.4 s) the three ticked rows lift out of the list together; on "hand" (35.8 s) they slide into a plain box labelled *another learning method*, and the tree dims.

**S1.2: Paths into rules**
- Each path is a conjunction: all of its tests must hold to reach the leaf. Written as an IF–THEN rule, one per leaf: five leaves, five rules, a **rule base** that anyone who knows the business can read, check and argue with.
- The rules show what matters: tenure first; among long-standing customers, the plan; among newer ones, support calls.
- **Rule support**, the share of training data a rule covers (computed): R2 covers 54 of 200, 0.27. For rules from a tree the supports add to 1, because every customer follows exactly one path.
  ```
  R1  IF months > 18.5 AND plan = A    THEN y = 0.77   support 39/200 = 0.195
  R2  IF months > 18.5 AND plan = B    THEN y = 0.72   support 54/200 = 0.27
  R3  IF months > 18.5 AND plan = C    THEN y = 0.48   support 29/200 = 0.145
  R4  IF months ≤ 18.5 AND calls > 2.5 THEN y = 0.29   support 28/200 = 0.14
  R5  IF months ≤ 18.5 AND calls ≤ 2.5 THEN y = 0.54   support 50/200 = 0.25
  ```

*Voiceover (recorded, F04, 49.2 s; cues s1 32.80 · s2 43.04):*
> Each path is a conjunction: all of its tests must hold to reach the leaf. So write each one as an if-then rule. If months is above 18.5 and the plan is A, then y is 0.77. Five leaves, five rules: together they're called a rule base. Anyone who knows the business can read it, check it, and argue with it. The rules show what matters: tenure first; among long-standing customers, the plan; among newer ones, support calls. {s1} For each rule you can also count the share of training data it covers, its support. Rule two covers fifty-four of the two hundred customers, 0.27. {s2} For rules from a tree, the supports add up to one, because every customer follows exactly one path.

*Animation, slide S1-2 · Paths into rules*
- On "conjunction" (1.0 s) the path to the plan-A leaf lights on the renewal tree; on "all" (2.2 s) an `AND` sets between its two tests.
- **The device: a path straightens into a card.** On "write" (5.4 s) the lit path pulls straight into a vertical column, root at the top and leaf at the foot, and a rule-card frame (recurring element 2) closes round it: the tests become its IF lines and the leaf its THEN line. The lines brighten as read, the IF lines on "If" (8.1 s), `THEN y = 0.77` on "then" (11.9 s).
- On "Five" (14.9 s) the other four paths straighten into cards R2–R5 in turn; on "rule" (18.4 s) the five stand in a row under the heading *rule base*. On "tenure" (26.0 s) the `months` line lights on all five cards; on "plan" (29.2 s) the `plan` lines on R1–R3; on "support" (31.3 s) the `calls` lines on R4–R5.
- s1 (32.8 s): on "support" (37.0 s) each card grows a corner pip with its count, 39 · 54 · 29 · 28 · 50; on "fifty-four" (38.9 s) R2's pip opens to `54 / 200 = 0.27`.
- s2 (43.0 s): on "add" (45.0 s) the five pips slide down into one bar as segments 0.195 · 0.27 · 0.145 · 0.14 · 0.25 and fill it end to end; on "exactly" (47.6 s) the bar's end reads `= 1`.

**S1.3: One class, several leaves**
- In classification several leaves can carry the same class. A two-question tree on 17 points (11 circles, 6 squares): is x₁ ≤ 4.2; if not, is x₂ ≤ 4.55? Three leaves, three rules, two of them ending in circle.
- Combine those with OR: `IF x₁ ≤ 4.2 OR (x₁ > 4.2 AND x₂ ≤ 4.55) THEN ●`.
- The circle class is the union of two boxes. A class doesn't need one tidy description: it can be several patches, even separate ones. (The recorded voice says the two boxes "touch only at a corner"; they share the edge x₁ = 4.2 below x₂ = 4.55. The screen shows them as they are and does not repeat the claim: Appendix D.)

*Voiceover (recorded, F05, 44.2 s; cues s1 21.04 · s2 33.60):*
> For classification, several leaves can carry the same class. Here's a two-question tree on seventeen points: is x one at most 4.2, and if not, is x two at most 4.55? Three leaves, so three rules, and two of them say circle. {s1} Combine those with an or. If x one is at most 4.2, or x one is above 4.2 and x two is at most 4.55, then circle. {s2} The circle class is the union of two boxes that touch only at a corner. A class doesn't need one tidy description: it can be several patches, even separate ones.

*Animation, slide S1-3 · One class, several leaves*
- The 17 points on a plane, blue circles and amber squares. On "x" (8.3 s) the cut x₁ = 4.2 draws down the full height; on "two" (12.8 s) the cut x₂ = 4.55 draws across the right-hand side only. On "Three" (16.1 s) the three regions tint and three rule cards set at the right; on "circle" (19.9 s) the two cards that end `THEN ●` lift slightly.
- **The device: two cards clipped into one.** s1 (21.0 s): on "or" (22.2 s) the two circle cards slide together and a binder clip marked `OR` joins them into one card, `IF x₁ ≤ 4.2 OR (x₁ > 4.2 AND x₂ ≤ 4.55) THEN ●`. Its parts brighten as read: on "4.2" (24.6 s), "above" (27.0 s) and "4.55" (30.2 s).
- s2 (33.6 s): **`outline`, the video's only one.** On "union" (35.0 s) the two blue regions are lifted onto a single layer and `outline` traces the contour of their union for about 4 s: one L-shaped line runs round both boxes, with no line along the edge they share, so the eye reads one region. Caption: *one class: two leaves, one region*.
- On "separate" (43.1 s) a small inset, labelled *for example*, shows a class made of two boxes that do not meet at all.

**S1.4: Pruning one rule**
- Rules can be pruned one at a time. Pruning a subtree removes the same condition from several rules at once; a single rule can lose a condition on its own.
- R1: plan-A customers renew at 0.77 after more than 18.5 months (39 customers) and at 0.68 otherwise (25). If that difference isn't worth a test, drop the months condition: `R1′  IF plan = A THEN y = 0.73`, the rate over all 64 plan-A customers.
- The price: rules may now overlap. A plan-A customer of 10 months with 4 support calls matches R1′ (0.73) and R4 (0.29). A pruned rule base can no longer be drawn as a tree.

*Voiceover (recorded, F06, 45.3 s; cues s1 21.28 · s2 32.64):*
> Rules can also be pruned, one at a time. Pruning a subtree removes the same condition from several rules at once. But you can drop a condition from just one rule. Take rule one. Plan A customers renew at seventy-seven percent if they've been around more than 18.5 months, and at sixty-eight percent if they haven't. {s1} If that difference isn't worth a test, drop the months condition: if the plan is A, then y is 0.73, the rate over all sixty-four plan A customers. {s2} The price: the rules may now overlap. A plan A customer of ten months with four support calls matches this rule and rule four. A pruned rule base can no longer be drawn as a tree.

*Animation, slide S1-4 · Pruning one rule*
- On "subtree" (4.2 s) the renewal tree's `plan?` subtree folds up into a single leaf, and on "several" (6.5 s) the `plan = …` lines dim on R1, R2 and R3 together.
- On "one" (10.1 s) the R1 card comes forward alone. Under it, a split bar of the 64 plan-A customers: on "seventy-seven" (14.4 s) the 39 with more than 18.5 months, `0.77`; on "sixty-eight" (19.1 s) the other 25, `0.68`.
- **The device: a house rule written on the card in pen.** s1 (21.3 s): on "drop" (23.5 s) a pen line strikes through `months > 18.5 AND`; on "0.73" (27.5 s) the pen crosses out `0.77` and writes `0.73` beside it, and the card's name gains a prime, *R1′*; on "sixty-four" (30.3 s) the split bar closes into one bar of 64.
- s2 (32.6 s): on "overlap" (34.8 s) R4 slides in and overlaps R1′; on "ten" (37.2 s) a customer token, *10 months · plan A · 4 calls*, drops onto the overlap; on "matches" (39.4 s) both cards light with their answers, `0.73` and `0.29`. On "tree" (44.8 s) a faint tree outline behind the cards comes apart: *no longer a tree*.

---

## S2. Rules learned directly (~7.0 min) *[§9.5]*

**S2.1: One rule at a time**
- Skip the tree and learn rules directly. With two classes, call one positive and one negative. Grow a single rule by adding conditions one at a time (the inner loop); prune it, add it to the rule base, remove every training example it covers, and start the next rule on what's left (the outer loop). The scheme is **sequential covering**. Both loops are greedy, so nothing is guaranteed optimal.
- The difference from a tree is the search order: a tree grows breadth first, all its paths together; rule learning goes depth first, one path all the way down, then the next.
- Any example no rule covers is negative. The best-known learner of this kind is Ripper.

*Voiceover (recorded, F07, 46.2 s; cues s1 28.16 · s2 40.00):*
> You can also skip the tree and learn rules directly. With two classes, call one positive and one negative. Grow a single rule by adding conditions one at a time: that's the inner loop. Prune it, add it to the rule base, then remove every training example it covers, and start the next rule on what's left. That's the outer loop, and the whole scheme is called sequential covering. Both loops are greedy, so nothing is guaranteed optimal. {s1} The difference from a tree is the search order. A tree grows breadth first, all its paths together. Rule learning goes depth first: one path, all the way down, then the next. {s2} Any example that no rule covers is called negative. The best-known learner of this kind is Ripper.

*Animation, slide S2-1 · One rule at a time*
- **The device: a turn-summary track.** A board game's turn track with four spaces, *grow · prune · add · remove*, and a pawn. On "positive" (5.4 s) and "negative" (6.6 s) two kinds of token set beside it, green and hollow.
- On "Grow" (7.5 s) the pawn stands on *grow*, where a small inner track, *add one condition*, ticks round on "one" (9.9 s) and takes the label *inner loop* on "inner" (11.7 s). The pawn steps on "Prune" (12.6 s), on "add" (13.4 s) (a rule card drops onto a rule-base pile) and on "remove" (15.0 s) (a handful of tokens is swept off), then back to *grow* on "next" (18.1 s). On "outer" (20.4 s) the big track is labelled *outer loop*; on "sequential" (22.7 s) the card's heading reads *sequential covering*; on "greedy" (25.1 s) a footnote, *greedy: not guaranteed optimal*.
- s1 (28.2 s): two small trees of the same final shape, side by side, their nodes numbered in growth order. On "breadth" (31.8 s) the left one grows level by level, all paths together; on "depth" (35.8 s) the right one grows one path down to its leaf, then on "next" (39.3 s) the next path.
- s2 (40.0 s): on "negative" (42.6 s) a tray under the track, *no rule covers it ⇒ negative*; on "Ripper" (45.6 s) the name sets on the turn card.

**S2.2: Covering, computed**
- 70 points on a 0–10 plane: 20 positives (green) in two patches, 50 negatives.
- Rule 1 grows three conditions, `x₁ ≤ 4.43 AND x₂ > 5.73 AND x₁ > 0.77`, and covers 14 positives and no negatives. Those 14 are removed; 6 positives remain, with all 50 negatives.
- Rule 2 needs four conditions to box in the other patch, `x₂ ≤ 2.82 AND x₁ > 5.93 AND x₁ ≤ 9.13 AND x₂ > 1.0`, and covers the last 6. No positives left: two rules, and anything they don't cover is negative.
- Each condition was the best available at its step. Best by what measure?

*Voiceover (recorded, F08, 46.6 s; cues s1 7.52 · s2 22.36 · s3 28.08 · s4 33.44):*
> Here it is on real numbers. Seventy points: twenty positives, in green, and fifty negatives. {s1} The first rule grows three conditions: x one at most 4.43, x two above 5.73, and x one above 0.77. It covers fourteen positives and no negatives. {s2} Those fourteen are removed. Six positives remain, with all fifty negatives. {s3} The second rule needs four conditions to box in the other patch, and covers the last six. {s4} No positives left, so the rule base is done: two rules, and anything they don't cover is negative. Each condition was the best one available at its step. The next question is: best by what measure?

*Animation, slide S2-2 · Covering, computed*
- The covering board (recurring element 3): on "Seventy" (2.2 s) the 70 points set on the board; on "green" (5.0 s) the 20 positives brighten as green pegs; on "fifty" (5.9 s) the 50 hollow negatives sharpen.
- **The device: a fence for each condition.** s1 (7.5 s): rule card 1 writes one line per condition, and each line stakes a fence on the board: on "4.43" (11.4 s) the fence at x₁ = 4.43; on "5.73" (14.2 s) the fence at x₂ = 5.73; on "0.77" (17.0 s) the fence at x₁ = 0.77, closing the pen. On "fourteen" (19.6 s) the card's corner pip reads `14 +  0 −`.
- s2 (22.4 s): on "removed" (23.5 s) the 14 pegs inside the fence lift off the board into a tray beside card 1, and the fenced pen goes grey; on "Six" (24.4 s) a count, *6 positives · 50 negatives left*.
- s3 (28.1 s): rule card 2, in cyan; on "four" (29.2 s) its four fences stake one after another round the second patch; on "six" (32.5 s) its six pegs lift into its tray.
- s4 (33.4 s): on "done" (35.9 s) no green is left on the board; on "anything" (37.9 s) the unfenced board washes faint grey, *not covered ⇒ negative*. On "measure" (46.0 s) a small "?" hangs on card 1's first line.

**S2.3: Foil's gain**
- Ripper scores a candidate condition with the gain from an older learner, Foil. The rule covers N examples, N₊ of them positive; `−log₂ N₊/N` is the bits it takes to say that a covered example is positive. Adding a condition changes the counts to N′ and N′₊.
  ```
  gain = s · ( log₂ N′₊/N′ − log₂ N₊/N )
  ```
- The bits saved per positive, times s, the positives the rule still covers: it rewards purity, but only if the rule keeps its positives.
- Rule 1 (computed): from 70 covered, 20 positive; `x₁ ≤ 4.43` keeps 14 of 32, gain 8.61; `x₂ > 5.73` cuts to 14 of 17, gain 12.78; `x₁ > 0.77` leaves 14 of 14, gain 3.92. No negatives covered, so the rule stops growing.

*Voiceover (recorded, F09, 57.2 s; cues s1 35.44 · s2 44.32 · s3 51.32):*
> Ripper scores a candidate condition with the gain from an older learner called Foil. Say the rule covers N examples, N plus of them positive. Minus log two of N plus over N is the number of bits it takes to say that a covered example is positive. Adding a condition changes that to the new counts, with primes. The gain is the bits saved per positive, times s, the number of positives the rule still covers. So it rewards purity, but only if the rule keeps its positives. Rule one started from all seventy points, twenty positive. {s1} The best first condition, x one at most 4.43, kept fourteen positives among thirty-two: a gain of 8.61. {s2} The next, x two above 5.73, cut the count to seventeen: gain 12.78. {s3} The last left fourteen out of fourteen. No negatives covered, so the rule stops growing.

*Animation, slide S2-3 · Foil's gain*
- On "Foil" (4.1 s) the gain formula sets; its symbols underline as named, `N` on "N" (6.2 s), `N₊` on "plus" (7.7 s).
- **The device: the gain as a rectangle's area.** On "bits" (12.8 s) a vertical bit gauge stands beside the formula, its level at `−log₂ N₊/N`. On "primes" (19.4 s) a second, lower level marks the primed value. On "saved" (21.7 s) the strip between the two levels fills; on "times" (23.0 s) the strip stretches sideways to a width of s positives, and its area is labelled *gain*. On "purity" (27.8 s) the rectangle's height brightens; on "keeps" (29.8 s) its width.
- On "seventy" (33.1 s) the gauge resets to rule 1's start on the covering board's counts: 70 covered, 20 positive, 1.807 bits. s1 (35.4 s): on "4.43" (38.0 s) the level drops to 1.193 bits (14 of 32); on "8.61" (42.8 s) the rectangle, 14 wide and 0.615 tall, takes its area, `8.61`.
- s2 (44.3 s): on "5.73" (46.1 s) the level drops to 0.280 bits (14 of 17); on "12.78" (49.8 s) the rectangle, 14 × 0.913, reads `12.78`. Each finished rectangle slides aside into a row.
- s3 (51.3 s): on "fourteen" (52.2 s) the level falls to 0 (14 of 14) and the last rectangle, 14 × 0.280, reads `3.92`; on "stops" (56.2 s) the gauge reads *0 bits: pure, stop*.

**S2.4: Pause: which condition?**
- A rule covers 16 examples, 8 positive. Condition A would leave 4 covered, all 4 positive; condition B would leave 8 covered, 6 positive. Which has the higher gain? Hint: `log₂ 3/4 = −0.415`.
- Answer: A. Before, half are positive, `log₂ 1/2 = −1`; after A all are, `log₂ 1 = 0`: one bit gained, times 4 positives, `4 × (0 − (−1)) = 4.0`. B gains 0.585 bits, times 6 positives, `6 × (log₂ 0.75 + 1) = 3.51`. Purity wins, narrowly, though B keeps more positives.

*Voiceover (recorded, F10, 51.5 s; cues s1 24.19; pause at 20.19 s for 4.0 s):*
> Your turn. A rule covers sixteen examples, eight of them positive. Condition A would leave four covered, all four positive. Condition B would leave eight covered, six positive. Which has the higher gain? Log two of three quarters is minus 0.415. `<gap 4>` {s1} Condition A. Before, half are positive, and log two of a half is minus one. After A, all are positive: log two of one is zero. That's one bit gained, times four positives: 4.0. B gains 0.585 bits, times six positives: 3.51. Here purity wins, narrowly, even though B keeps more positives.

*Animation, slide S2-4 · Pause: which condition?*
- On "sixteen" (2.2 s) a rule card, *covers 16 · 8 positive*; on "Condition" (5.4 s) candidate card A, violet, *leaves 4 · all 4 positive*; on "B" (10.2 s) candidate card B, cyan, *leaves 8 · 6 positive*. On "Log" (15.9 s) the hint, `log₂ 3/4 = −0.415`.
- At 20.2 s the countdown ring (recurring element 5) fills the top-right corner and empties over the 4 s pause; nothing else moves.
- **The device: a score track.** s1 (24.2 s): a board game's score track runs along the foot of the frame, 0 to 5, with a marker for each card. On "half" (26.8 s) `log₂ 1/2 = −1` sets under the rule card; on "zero" (35.0 s) `log₂ 1 = 0` under A; on "4.0" (38.8 s) A's marker hops along the track to `4 × (0 − (−1)) = 4.0`; on "3.51" (44.9 s) B's marker hops to `6 × (−0.415 + 1) = 3.51`, just behind.
- On "narrowly" (48.4 s) a bracket spans the 0.49 between the two markers.

**S2.5: Grow, then prune**
- Growing until no negatives are covered fits the training data too closely, as a full tree does. So each rule is pruned at once, on data it wasn't grown on: two thirds of the data to grow, one third to prune.
- Pruning deletes conditions from the end: the last one added, then the last two, and so on. Each shorter version is scored on the pruning set by the **rule value metric** `(p − n) / (p + n)`: p the pruning examples it gets right (true positives), n those it gets wrong (false positives).
- The version with the highest value is kept.

*Voiceover (recorded, F11, 41.0 s; cues s1 16.88 · s2 38.48):*
> Growing until no negatives are covered fits the training data too closely, just as a full tree does. So each rule is pruned straight away, on data it wasn't grown on. Ripper uses two thirds of the data to grow and keeps one third for pruning. {s1} Pruning deletes conditions from the end: the last one added, then the last two, and so on. Each shorter version is scored on the pruning set by the rule value metric: p minus n, over p plus n, where p counts the pruning examples it gets right, true positives, and n the ones it gets wrong, false positives. {s2} The version with the highest value is kept.

*Animation, slide S2-5 · Grow, then prune*
- **The device: cutting the deck.** On "pruned" (7.8 s) the training data appears as a deck of example cards; on "two" (12.6 s) the deck is cut, two thirds to a blue pile, *growing set*, and on "one" (15.0 s) the last third to a red pile, *pruning set*.
- s1 (16.9 s): a grown rule card with four lines, c₁ c₂ c₃ c₄ (*illustration*). On "last" (19.5 s) a copy drops c₄ off its foot; on "two" (21.2 s) another copy drops c₃ and c₄: the versions stand in a row, c₁…c₄, c₁…c₃, c₁c₂, c₁.
- On "metric" (26.8 s) `(p − n) / (p + n)` sets above the row; on "right" (33.0 s) its p turns green, on "wrong" (36.3 s) its n red. Each version draws a handful from the red pile and grows a score bar (*illustration*, no values).
- s2 (38.5 s): on "highest" (39.4 s) the version with the tallest bar steps forward, *kept*.

**S2.6: Pause: keep the condition?**
- On the pruning set a rule gets 6 examples right and 2 wrong; without its last condition, 10 right and still 2 wrong. Keep the condition, or drop it?
- Answer: drop it. With it, `(6 − 2)/8 = 0.5`; without, `(10 − 2)/12 = 0.67`. The shorter rule catches four more positives at no extra cost.

*Voiceover (recorded, F12, 32.2 s; cues s1 16.82; pause at 12.83 s for 4.0 s):*
> Your turn. On the pruning set, a rule gets six examples right and two wrong. Without its last condition it gets ten right and still two wrong. Keep the condition, or drop it? `<gap 4>` {s1} Drop it. With the condition, six minus two over eight is 0.5. Without, ten minus two over twelve is 0.67. The shorter rule catches four more positives at no extra cost.

*Animation, slide S2-6 · Pause: keep the condition?*
- **The device: counters that cancel in pairs.** Two trays, *with the last condition* and *without it*. On "six" (3.5 s) six green counters fill the first, on "two" (5.0 s) two red; on "ten" (8.4 s) ten green fill the second, on "two" (9.7 s) two red. On "Keep" (10.9 s) the question underlines.
- At 12.8 s the countdown ring empties over the 4 s pause; nothing else moves.
- s1 (16.8 s): on "Drop" (16.8 s) the second tray's label is ringed. On "six" (19.3 s) each red counter in the first tray pairs off with a green one and both flip face down, leaving 4 face up of 8: on "0.5" (21.4 s) `(6 − 2)/8 = 0.5`. On "ten" (24.0 s) the same in the second tray, 8 face up of 12: on "0.67" (26.1 s) `(10 − 2)/12 = 0.67`.
- On "four" (29.5 s) the second tray's four extra green counters lift: *four more right, no more wrong*.

**S2.7: When to stop adding rules**
- When should the outer loop stop? With noisy data, a late rule may just memorise a few odd examples. Ripper uses **description length**: the bits to write down the rules plus the bits to list the training examples they get wrong. Early rules shorten it a lot; later ones add more than they save. Ripper stops once it is more than 64 bits longer than the best so far.
- Then it walks back through the rules, last first, and deletes any rule whose removal doesn't make the description longer.
- Finally each rule gets two challengers: a **replacement** (grown from scratch, pruned) and a **revision** (grown further from the rule, pruned). The shortest description of the three stays; the pass is usually done twice.
- The curve on screen is an *illustration*, not computed (chapter outline, correction 5).

*Voiceover (recorded, F13, 49.0 s; cues s1 25.68 · s2 33.68):*
> When should the outer loop stop? With noisy data, a late rule may just memorise a few odd examples. Ripper uses description length: the bits needed to write down the rules, plus the bits to list the training examples they get wrong. Early rules shorten that a lot. Later ones add more than they save. Ripper stops once the description is more than sixty-four bits longer than the best so far. {s1} Then it walks back through the rules, last first, and deletes any rule whose removal doesn't make the description longer. {s2} Finally, each rule gets two challengers: a replacement, grown from scratch and pruned, and a revision, grown further from the rule itself and pruned. Whichever of the three gives the shortest description stays. That pass is usually done twice.

*Animation, slide S2-7 · When to stop adding rules*
- **The device: the rulebook's thickness.** On "description" (8.1 s) a rulebook seen edge-on, its pages in two blocks: on "rules" (11.1 s) a violet block, *bits for the rules*; on "wrong" (14.4 s) a red block, *bits for the examples they get wrong*.
- On "Early" (15.2 s) rule cards slip into the book one at a time: the red block thins a lot, the violet one thickens a little. On "Later" (17.5 s) the violet thickens more than the red thins. The book's total thickness after each card is plotted beside it as a curve (*illustration*): it falls, bottoms out and rises. On "sixty-four" (22.6 s) a dashed line sets 64 bits above the lowest point; where the curve crosses it, *stop*.
- s1 (25.7 s): on "last" (27.9 s) a pointer walks the cards from the last one back; on "deletes" (29.0 s) one card slides out and the book gets no thicker (*illustration*).
- s2 (33.7 s): one card is flanked by two challengers: on "replacement" (37.0 s) a blank card that grows its own lines, on "revision" (39.8 s) a copy of the card that grows more lines. On "shortest" (44.8 s) each shows the book's thickness with it in place and the thinnest stays; on "twice" (48.3 s) a small `× 2`.

**S2.8: More than two classes**
- With more than two classes, Ripper sorts them by how common they are, rarest first. It learns rules for the rarest class against all the others and removes those examples; then the next rarest against everything still left.
- When only the most common class remains, it gets no rules of its own: it becomes the **default**, the answer whenever no rule fires.
- The whole procedure costs `O(N log² N)` for N training examples, so it scales to very large training sets.

*Voiceover (recorded, F14, 33.4 s; cues s1 5.76 · s2 12.48 · s3 16.48 · s4 25.28):*
> With more than two classes, Ripper sorts them by how common they are, rarest first. {s1} It learns rules for the rarest class, treating every other class as negative, and removes those examples. {s2} Then it learns the next rarest against everything still left. {s3} When only the most common class remains, it gets no rules of its own: it becomes the default, the answer whenever no rule fires. {s4} The whole procedure costs on the order of N log squared N for N training examples, so it scales to very large training sets.

*Animation, slide S2-8 · More than two classes*
- **The device: piles sorted by height, then cleared.** Three piles of tokens, C₁ 10 %, C₂ 30 %, C₃ 60 % (*illustration*), stand in no particular order; on "sorts" (2.3 s) they shuffle into order of height, and on "rarest" (4.2 s) the shortest is marked *first*.
- s1 (5.8 s): C₁'s tokens turn green and the rest go hollow on "negative" (9.5 s); on "removes" (10.5 s) the C₁ pile lifts away and leaves a rule card, *rules for C₁*.
- s2 (12.5 s): on "next" (13.5 s) the same for C₂ against C₃; on "left" (15.4 s) the C₂ pile lifts away and leaves its card.
- s3 (16.5 s): C₃ stands alone. On "default" (21.5 s) its name prints on a last card at the foot of the rule list, *otherwise: C₃*; on "fires" (24.0 s) a token falls past the C₁ and C₂ cards without catching and lands on it.
- s4 (25.3 s): on "log" (27.7 s) `O(N log² N)`; on "scales" (31.0 s) *fine for very large training sets*.

**S2.9: Rules with variables**
- Every rule so far is **propositional**: it tests values of one example. A richer kind uses variables and **predicates** (functions that return true or false), so a rule can state relations: `IF Father(x, y) AND Female(y) THEN Daughter(y, x)`, reading `Father(x, y)` as *x is the father of y*.
- **Binding** gives the variables values. Facts: Father(Tom, Ann), Father(Tom, Bob), Female(Ann). The binding x = Tom, y = Ann satisfies the conditions, so Daughter(Ann, Tom). With y = Bob, Female fails, and the rule says nothing.
- Such rules are programs in a logic language like Prolog; learning them is **inductive logic programming**. Foil learns them with the same two loops, adding one predicate at a time and counting positive and negative bindings.

*Voiceover (recorded, F15, 60.2 s; cues s1 24.64 · s2 45.92):*
> Every rule so far is propositional: it tests values of one example. A richer kind uses variables and predicates, functions that return true or false, so a rule can state relations between things. If Father of x and y, and Female of y, then Daughter of y and x. Read Father of x, y as: x is the father of y. {s1} Giving the variables values is called binding. With the facts Tom is the father of Ann, Tom is the father of Bob, and Ann is female, the binding x is Tom, y is Ann satisfies the conditions, so Ann is a daughter of Tom. With y as Bob, Female fails, and the rule says nothing. {s2} Such rules are programs in a logic language like Prolog, and learning them is called inductive logic programming. Foil learns them with the same two loops, adding one predicate at a time and counting positive and negative bindings.

*Animation, slide S2-9 · Rules with variables*
- On "propositional" (1.6 s) the R1 card with its fixed values. On "variables" (6.8 s) a second card whose clauses have empty sockets where values go, amber for x and blue for y. Its lines brighten as read, on "Father" (14.3 s), "Female" (16.3 s) and "Daughter" (18.0 s); on "Read" (20.0 s) the reading sets under it, *Father(x, y): x is the father of y*.
- **The device: name tokens dropped into the card's sockets.** s1 (24.6 s): on "facts" (28.2 s) three fact tiles lay out, Father(Tom, Ann), Father(Tom, Bob), Female(Ann). On "Tom" (35.3 s) a *Tom* token drops into every x socket; on "Ann" (36.7 s) an *Ann* token into every y socket; on "satisfies" (37.3 s) each clause draws a line to the fact tile it matches; on "daughter" (39.9 s) the THEN line fills, `Daughter(Ann, Tom)`.
- On "Bob" (42.0 s) a *Bob* token swaps in for *Ann*; on "fails" (43.3 s) `Female(Bob)` finds no tile and greys; on "nothing" (44.9 s) the THEN line empties.
- s2 (45.9 s): on "Prolog" (48.6 s) the card is reprinted as a clause, `daughter(Y, X) :- father(X, Y), female(Y).` (*for example*); on "inductive" (50.7 s) the caption *inductive logic programming*; on "predicate" (56.1 s) a predicate tile joins a growing card, and on "bindings" (59.3 s) a + and a − counter set beside it (*illustration*, no values).

---

## S3. Beyond one input (~3.7 min) *[§9.6; Notes on omnivariate trees]*

**S3.1: A slanted question**
- So far every question has tested one input. A **multivariate node** tests a weighted sum of all of them, `wᵀx + w₀ > 0`: a hyperplane at any angle.
- 100 points (51 circles, 49 squares) divided by a diagonal. A univariate tree can only cut parallel to the axes: grown to purity, it needs 8 questions and 9 leaves, and the steps still only approximate the boundary.
- One linear node, `x₂ − x₁ − 0.3 > 0`, separates them with one question and no errors. The univariate node is the special case where every weight but one is zero.

*Voiceover (recorded, F16, 47.4 s; cues s1 18.80 · s2 32.32 · s3 42.32):*
> So far every question has tested one input. A multivariate node tests a weighted sum of all of them: is w transpose x plus w zero greater than zero? That's a hyperplane at any angle. Here are a hundred points whose classes are divided by a diagonal. {s1} A univariate tree can only cut parallel to the axes, so it builds a staircase along the diagonal: grown to purity, it needs eight questions and nine leaves, and the steps still only approximate the boundary. {s2} A single linear node, is x two minus x one minus 0.3 greater than zero, separates them with one question and no errors. {s3} The univariate node is just the special case where every weight but one is zero.

*Animation, slide S3-1 · A slanted question*
- On "weighted" (5.4 s) the node's test `wᵀx + w₀ > 0` sets; on "angle" (13.7 s) its line turns about a pivot through several angles.
- On "hundred" (15.2 s) the diagonal set (recurring element 4) fills two planes side by side.
- **The device: a rook and a bishop** (*illustration*). s1 (18.8 s): on the left plane a rook, which moves only along files and ranks, traces the univariate tree's cuts from "parallel" (20.8 s); on "staircase" (23.2 s) the 9 leaf boxes tint by class as each cut lands. On "eight" (27.1 s) a counter reads `8 questions`, on "nine" (28.2 s) `9 leaves`; on "approximate" (30.7 s) the true diagonal is dashed over the steps.
- s2 (32.3 s): on the right plane, on "single" (32.5 s) a bishop crosses the board in one diagonal move, leaving the line `x₂ − x₁ − 0.3 > 0`; on "errors" (41.4 s) the caption `1 question · 0 errors`.
- s3 (42.3 s): under the test, its weights `w = (−1, 1)`; on "zero" (46.7 s) the second weight drops to 0 and the line snaps upright, a cut on x₁ alone: *the special case*.

**S3.2: The price of slant**
- The flexibility costs search. A univariate node has d directions, one per input, and N_m − 1 useful thresholds on each: try them all. A linear node can split N_m points in up to `2ᵈ · C(N_m, d)` distinct ways.
- With 100 points: two inputs, 198 univariate candidates against 19,800 hyperplanes; ten inputs, 990 against about 1.8 × 10¹⁶. Exhaustive search is out.
- So linear nodes are found by heuristics: a multivariate CART tunes one weight at a time to reduce impurity, after first choosing a subset of inputs; OC1 extends that search; others split the classes into two groups and fit the line by linear discriminant analysis, or train it directly to minimise classification error.

*Voiceover (recorded, F17, 59.0 s; cues s1 21.28 · s2 37.20):*
> The flexibility has a price: the search. A univariate node has d possible directions, one per input, and N m minus one useful thresholds on each, so you can simply try them all. A linear node can split N m points in up to two to the d times N m choose d distinct ways. {s1} With a hundred points and two inputs, that's 198 univariate candidates against 19,800 hyperplanes. With ten inputs, 990 against about ten to the sixteen. Exhaustive search is out. {s2} So linear nodes are found by heuristics. A multivariate version of CART tunes one weight at a time to reduce impurity, after first choosing a subset of inputs. OC1 extends that search. Others split the classes into two groups and fit the line with linear discriminant analysis, or train it directly to minimise classification error.

*Animation, slide S3-2 · The price of slant*
- On "directions" (6.0 s) a plane of 100 points (*for example*: all values distinct, Appendix D) gets two axis arrows, x₁ and x₂. On "thresholds" (10.5 s) the 99 candidate cuts on x₁ drop in as vertical threads, one between each pair of neighbouring values, then the 99 on x₂ as horizontal threads.
- **`flannel`, the video's only one.** On "all" (13.4 s) the two sets of threads are woven: `flannel` turns the grid into a slate plaid for about 3 s, warp and weft, its repeat matched to the thread spacing, labelled `d × (N_m − 1) = 198`: every axis-parallel question, few enough to try. The plaid thins back to threads.
- On "linear" (14.3 s) `2ᵈ · C(N_m, d)` sets beside it; on "distinct" (19.8 s) slanted lines through pairs of points pour across the plane until it is a grey tangle.
- s1 (21.3 s): a two-row table over a log-scale strip, 10⁰ to 10¹⁶: on "198" (23.8 s) and "19,800" (26.9 s) the d = 2 row and its two marks; on "990" (31.4 s) and "sixteen" (33.7 s) the d = 10 row, `about 1.8 × 10¹⁶`, its mark far off to the right. On "out" (36.1 s) the tangle greys: *exhaustive search: out*.
- s2 (37.2 s): the diagonal set with a line at a wrong angle. On "CART" (41.5 s) two weight dials under it turn one at a time and the line swings with each (*illustration*); on "OC1" (47.8 s) the list's second line; on "groups" (52.2 s) the classes pool into two groups and a line is fitted between them, *linear discriminant analysis*; on "minimise" (57.1 s) the last line, *train it to minimise classification error*.

**S3.3: Pause: counting candidates**
- A node holds 100 points with 5 numeric inputs, all values distinct. How many univariate splits does it need to try?
- Answer: 495. Each input gives 99 thresholds, one between each pair of neighbouring values, and there are 5 inputs: `5 × 99 = 495`.

*Voiceover (recorded, F18, 23.6 s; cues s1 14.03; pause at 10.03 s for 4.0 s):*
> Your turn. A node holds a hundred points with five numeric inputs, all values distinct. How many univariate splits does it need to try? `<gap 4>` {s1} Four hundred ninety-five. Each input gives ninety-nine thresholds, one between each pair of neighbouring values, and there are five inputs.

*Animation, slide S3-3 · Pause: counting candidates*
- **The device: a peg board.** On "hundred" (2.1 s) a long board row with 100 holes, one per value; on "five" (3.3 s) it repeats into five stacked rows, x₁ … x₅, like a cribbage board. On "try" (9.4 s) the question underlines.
- At 10.0 s the countdown ring empties over the 4 s pause; nothing else moves.
- s1 (14.0 s): on "Four" (14.0 s) `5 × 99 = 495` sets. On "ninety-nine" (17.2 s) pegs fill the 99 gaps of row x₁; on "between" (19.4 s) one peg enlarges between its two neighbouring holes; on "five" (22.3 s) the other four rows fill at once.

**S3.4: Curved questions**
- The test needn't be straight. A **quadratic node** adds products of inputs, `xᵀWx + wᵀx + w₀ > 0`; its boundary can be an ellipse, a parabola or a pair of lines.
- A **sphere node** asks whether the input lies within distance α of a centre c: `‖x − c‖ ≤ α`.
- A node can be a small neural network, a weighted sum of nonlinear functions, whose boundary can bend almost any way. Each step up makes a single node more flexible.

*Voiceover (recorded, F19, 32.6 s; cues s1 15.92 · s2 21.28):*
> And the test needn't be straight. A quadratic node adds products of inputs: x transpose W x, plus w transpose x, plus w zero, greater than zero. Its boundary can be an ellipse, a parabola, a pair of lines. {s1} A sphere node asks whether the input lies within distance alpha of a centre c. {s2} Or the node can be a small neural network, a weighted sum of nonlinear functions, whose boundary can bend almost any way. Each step up makes a single node more flexible.

*Animation, slide S3-4 · Curved questions*
- On "products" (3.5 s) the quadratic test sets, its `xᵀWx` term underlined, with a small 2 × 2 matrix W beside it. **The device: W's entries change, and the boundary is redrawn for each** (computed conics, *for example*, Appendix A.10): on "ellipse" (12.9 s) W = diag(1, 2) draws an ellipse; on "parabola" (13.7 s) W's second entry falls to 0 and a parabola draws; on "lines" (15.0 s) it goes to −1 and a pair of crossing lines draws.
- s1 (15.9 s): **a game spinner.** On "sphere" (16.1 s) a centre dot and a spinner arm; on "within" (18.5 s) the arm spins once round the centre, sweeping out the disc `‖x − c‖ ≤ α`, inside shaded; the arm takes its label on "alpha" (19.3 s), the dot on "centre" (20.0 s).
- s2 (21.3 s): on "network" (23.2 s) a tiny network (2 inputs, 3 hidden units, 1 output) sits inside a gold node oval; on "nonlinear" (25.0 s) each hidden unit draws its S-shaped ridge across the plane in turn; on "bend" (27.5 s) their weighted sum's boundary bends into a winding curve (*for example*).
- On "flexible" (31.7 s) the four kinds of node, straight line, conic, disc and network, line up left to right in order of flexibility.

**S3.5: How complex should a node be?**
- A trade-off between how complex each node is, how many branches it has, and how big the tree gets. Simple univariate nodes make large trees you can read; complex nodes make small trees that are hard to interpret and need more data: deep in the tree, where few examples remain, they overfit. One very complex root node can separate everything, but that is no longer a tree. Many comparisons found univariate trees accurate enough that the extra complexity rarely pays.
- An **omnivariate tree** chooses per node: it trains candidates of each type, compares them on validation data with a statistical test, and takes the simpler one unless a more complex one is significantly better.
- In practice complex nodes win near the root, where the problem is hardest and data plentiful, and simple nodes near the leaves. Since nodes multiply with depth, most stay univariate.

*Voiceover (recorded, F20, 61.5 s; cues s1 34.80 · s2 48.96):*
> So there's a trade-off between how complex each node is, how many branches it has, and how big the tree gets. Simple univariate nodes make large trees, but you can read them. Complex nodes make small trees that are hard to interpret, and they need more data: deep in the tree, where few examples remain, they overfit. Push it to the limit and one very complex root node separates everything, but that's no longer a tree. Many comparisons have found univariate trees accurate enough that the extra complexity rarely pays. {s1} An omnivariate tree chooses per node. At each node it trains candidates of each type and compares them on validation data with a statistical test, taking the simpler one unless a more complex one is significantly better. {s2} In practice, complex nodes win near the root, where the problem is hardest and the data is plentiful, and simple nodes win near the leaves. Since nodes multiply with depth, most stay univariate.

*Animation, slide S3-5 · How complex should a node be?*
- On "large" (9.1 s) a big tree of small one-input nodes builds on the left; on "small" (12.8 s) a three-node tree of dense, complex nodes on the right (both *illustration*). On "data" (15.9 s) examples stream down both trees, thinning at every level; on "overfit" (20.1 s) a deep complex node's boundary wraps tightly round its last few examples.
- On "root" (23.8 s) the right tree's root swells until it swallows the nodes below it; on "tree" (27.2 s) the branches vanish: *no longer a tree*.
- **The device: a tryout at one node.** s1 (34.8 s): on "candidates" (39.3 s) three candidate chips, *one input · linear · network*, line up at an empty node; on "test" (43.7 s) each is scored on a strip of validation data; on "simpler" (45.0 s) the one-input chip slides into the node, since no complex chip's score clears a dashed line marked *significantly better*.
- s2 (49.0 s): an omnivariate tree (*illustration*): on "root" (51.4 s) a gold network node at the root, cyan linear nodes below it; on "leaves" (56.6 s) violet one-input nodes along the bottom level.
- **`pattern`, the video's only one.** On "multiply" (58.2 s) the one-input node tile is repeated by `pattern` level after level below, 8, 16, 32 tiles to a row, each row's tiles half the size of the last, for about 2 s, until the three complex nodes at the top are a sliver of the picture; on "univariate" (60.5 s) a caption, *most nodes: one input*.

---

## S4. Where trees fit (~1.5 min) *[§9.7, Notes]*

**S4.1: Trees among other methods**
- Like nearest neighbours and kernel estimates, a tree is nonparametric: each leaf is a local bin. But the bins can be any size, and they're placed using the labels (by entropy or squared error), not just by distance between inputs. The right bin is found in a handful of comparisons, and the model stores only the tree, not the training data.
- A class can have several separate descriptions. Numeric and discrete inputs mix freely, with no conversion. A tree models the boundary between classes directly, without first estimating how each class is distributed.
- Fast, often accurate and readable: worth growing first, as the benchmark any more complicated method has to beat.

*Voiceover (recorded, F21, 48.7 s; cues s1 25.92 · s2 40.08):*
> Where do trees sit among other methods? Like nearest neighbours and kernel estimates, a tree is nonparametric: each leaf is a local bin. But the bins can be any size, and they're placed using the labels, by entropy or squared error, not just by distance between inputs. Finding the right bin takes a handful of comparisons, and the model stores only the tree, not the training data. {s1} A class can have several separate descriptions. Numeric and discrete inputs mix freely, with no conversion. And a tree models the boundary between classes directly, without first estimating how each class is distributed. {s2} Trees are fast, often accurate, and readable, which is why they're worth growing first, as the benchmark any more complicated method has to beat.

*Animation, slide S4-1 · Trees among other methods*
- The 17-point plane of S1-3 returns (a callback), without its cuts. **`dot-grid`, the video's only one.** On "kernel" (4.2 s) `dot-grid` resamples the plane into a regular lattice of equal dots for about 3 s: bins of one fixed size, laid down without looking at the labels (*illustration*). On "bin" (9.3 s) one lattice cell lights.
- On "size" (11.4 s) the lattice dissolves and the tree's three boxes take its place, of very different sizes; on "labels" (13.2 s) each box's edge takes its class colour.
- On "handful" (20.4 s) a new point drops in and passes two gates, `x₁ ≤ 4.2?` and `x₂ ≤ 4.55?`, into its box; on "stores" (22.6 s) the 17 points fade, leaving only the boxes and their two thresholds: *stored: the tree, not the data*.
- s1 (25.9 s): on "several" (26.9 s) the circle class's two boxes light together (callback to S1-3); on "mix" (30.6 s) a record with a number and a category side by side, `months 24 · plan B` (*for example*), passes a node unchanged; on "boundary" (34.2 s) the class boundary draws as a line, and on "distributed" (38.8 s) a faint density bump under it is struck through, *no p(x | C) needed*.
- s2 (40.1 s): on "benchmark" (45.9 s) a level line marked *tree* runs across the frame like a bar to clear; on "beat" (48.3 s) the caption *any more complicated method has to beat this* (no values).

**S4.2: Soft trees and forests**
- In a **soft tree**, a node sends an input down every branch, each with a probability, and the output averages all the leaves, weighted by the probability of reaching them. Here 0.7 left to a leaf of 0.2 and 0.3 right to 0.9: `0.7 × 0.2 + 0.3 × 0.9 = 0.41`.
- A **decision forest** trains many trees, each on a random subset of the examples or of the inputs, and combines their answers: usually noticeably more accurate than any single tree in it.

*Voiceover (recorded, F22, 40.1 s; cues s1 25.76):*
> Two extensions build on all this. In a soft tree, a node doesn't send an input down one branch. It sends it down every branch, each with a probability, and the output averages all the leaves, weighted by the probability of reaching them. Here, seventy percent left to a leaf of 0.2, thirty percent right to 0.9: the output is 0.41. {s1} And instead of one tree, you can train many, each on a random subset of the examples or of the inputs, and combine their answers. That's a decision forest, and it's usually noticeably more accurate than any single tree in it.

*Animation, slide S4-2 · Soft trees and forests*
- On "soft" (3.0 s) a single node with two leaves. On "one" (5.8 s) an input token runs down one branch only. On "every" (7.8 s) the token splits into two streams down both branches; on "seventy" (16.6 s) the left stream swells to 0.7 of the width and reaches the leaf `0.2`; on "thirty" (19.8 s) the right stream, 0.3, reaches `0.9`; on "0.41" (23.7 s) the two streams pour into one output, `0.7 × 0.2 + 0.3 × 0.9 = 0.41`.
- s1 (25.8 s): **`burlap`, the video's only one.** On "many" (27.8 s) the training examples sit as tiles in a cloth draw bag, its weave drawn with `burlap` for about 3 s; on "random" (29.2 s) three handfuls are drawn out, one per small tree; on "inputs" (31.4 s) the third tree is handed only some of the columns (*illustration*).
- On "combine" (32.3 s) the three trees' answers run into one; on "forest" (35.3 s) the caption *decision forest*; on "accurate" (37.8 s) *usually more accurate than any one tree in it*.

---

## S5. Outro (~0.5 min) *(recap)*

**S5.1: Paths, rules, slants**
- Every path through a tree is an IF–THEN rule, and a tree is a rule base you can read, measure and prune.
- Rules can also be grown directly, one at a time, each covering some positives and clearing them away, chosen by information gain and pruned on held-out data.
- A node can ask a slanted or curved question, trading readability and data for a smaller tree, a trade an omnivariate tree makes one node at a time. *Branches Into Rules.*

*Voiceover (recorded, F23, 32.7 s; cues s1 30.88):*
> So: every path through a tree is an if-then rule, and a tree is a rule base you can read, measure and prune. Rules can also be grown directly, one at a time, each covering some positives and clearing them away, chosen by information gain and pruned on held-out data. And a node can ask a slanted or curved question, trading readability and data for a smaller tree, a trade an omnivariate tree makes one node at a time. {s1} Branches into rules.

*Animation, slide S5-1 · Paths, rules, slants*
- Three columns build in turn, each from callbacks in miniature. On "path" (1.4 s) the renewal tree's plan-A path peels into its sentence strip (callback to S0-1); on "rule" (5.4 s) the strip becomes a rule card on the *rule base* pile (callback to S1-2); on "prune" (7.7 s) the pen strikes its months line (callback to S1-4).
- On "grown" (9.8 s) the covering board's two fences stake (callback to S2-2); on "clearing" (14.3 s) their pegs lift into the trays; on "gain" (17.0 s) the gain rectangle sets beside them (callback to S2-3).
- On "slanted" (21.2 s) the bishop's diagonal (callback to S3-1); on "curved" (22.0 s) the ellipse (callback to S3-4); on "omnivariate" (27.4 s) the omnivariate tree, gold at the root and violet below (callback to S3-5).
- s1 (30.9 s): on "Branches" (30.9 s) a small tree beside the columns unbends its branches into ruled lines one last time (callback to S0-2), and on "rules" (31.8 s) the title *Branches Into Rules* sets over them in green.

---

## Appendix A: Facts and corrections

The computed values come from the deck's data block (`part2/storyboard/frames.js`, `DATA`), generated by `scratchpad/dt/p2data.py` (a copy survives at `/private/tmp/claude-502/s/466989949776/scratchpad/dt/p2data.py`, which may be cleared; the `DATA` block is the durable copy). Re-checked for this outline with node. *(2026-12-09: the chapter's data scripts and their inputs are now copied into `products/split-by-split/src/`; see its README.txt.)*
1. **Renewal tree** (made-up, 200 customers). Root `months > 18.5`; leaves A 0.77 (39), B 0.72 (54), C 0.48 (29); `calls > 2.5` 0.29 (28), else 0.54 (50). Supports 0.195 · 0.27 · 0.145 · 0.14 · 0.25; 39 + 54 + 29 + 28 + 50 = 200. Customers reaching `plan?`: 122; reaching `calls > 2.5`: 78 (S1-1's bars).
2. **Pruned rule.** Plan A: 39 at 0.77 (> 18.5 months), 25 at 0.68 (≤ 18.5), 64 at 0.73 in all. The 10-month, plan-A, 4-call customer matches R1′ and R4 (`months ≤ 18.5 AND calls > 2.5`).
3. **17-point set.** 11 circles, 6 squares. `x₁ ≤ 4.2`: 8 circles; `x₁ > 4.2 AND x₂ ≤ 4.55`: 3 circles; `x₁ > 4.2 AND x₂ > 4.55`: 6 squares. The circle region is the union of [0, 4.2] × [0, 10] and [4.2, 10] × [0, 4.55]: an L shape whose two boxes share the edge x₁ = 4.2, 0 ≤ x₂ ≤ 4.55 (Appendix D).
4. **Covering set.** 70 points, 20 positive. Rule 1 by Foil's gain: `x₁ ≤ 4.43` (32 covered, 14 positive, gain 8.61), `x₂ > 5.73` (17, 14, gain 12.78), `x₁ > 0.77` (14, 14, gain 3.92). After removal: 6 positives, 50 negatives (56). Rule 2: `x₂ ≤ 2.82` (16, 6, gain 10.84), `x₁ > 5.93` (9, 6, gain 4.98), `x₁ ≤ 9.13` (7, 6, gain 2.18), `x₂ > 1.0` (6, 6, gain 1.33). Rule boxes [0.77, 4.43] × [5.73, 10] and [5.93, 9.13] × [1.0, 2.82].
5. **Gain rectangles (S2-3).** −log₂(20/70) = 1.807, −log₂(14/32) = 1.193, −log₂(14/17) = 0.280, −log₂(14/14) = 0. Heights 0.615, 0.913, 0.280; × 14 = 8.61, 12.78, 3.92. Heights carry three decimals so that height × width matches the gain.
6. **Pause 1.** A: 4 × (0 − (−1)) = 4.00; B: 6 × (log₂ 0.75 + 1) = 6 × 0.585 = 3.51; difference 0.49.
7. **Pause 2.** (6 − 2)/8 = 0.50; (10 − 2)/12 = 0.667.
8. **Diagonal set.** 100 points, 51 below (circles) and 49 above (squares) x₂ = x₁ + 0.3. Univariate tree grown to purity by entropy: 9 leaves, 8 questions. Linear node `x₂ − x₁ − 0.3 > 0` (w = (−1, 1), w₀ = −0.3): 0 errors (re-checked). LDA on the same points: 2 errors (not shown; chapter outline, correction 5: the slanted node is the generating boundary).
9. **Search sizes.** N_m = 100: d = 2: 2 × 99 = 198 vs 2² · C(100, 2) = 4 × 4,950 = 19,800; d = 10: 990 vs 2¹⁰ · C(100, 10) = 17,725,756,883,394,560 ≈ 1.8 × 10¹⁶ (the voice: "about ten to the sixteen"). Pause 3: 5 × 99 = 495.
10. **Conics (S3-4, *for example*).** Ellipse x₁² + 2x₂² − 4 > 0 (W = diag(1, 2), w = 0, w₀ = −4); parabola x₁² − x₂ > 0 (W = diag(1, 0), w = (0, −1), w₀ = 0); pair of lines x₁² − x₂² > 0 (W = diag(1, −1), w = 0, w₀ = 0). The screen changes W's second diagonal entry 2 → 0 → −1 and shows w and w₀ alongside.
11. **Soft node.** 0.7 × 0.2 + 0.3 × 0.9 = 0.14 + 0.27 = 0.41.
12. **Illustrations, labelled on screen:** the *for example* age and region rows (S1-1); the separate-patches inset (S1-3); the 10-month customer token (S1-4, from the voice); the turn track and the breadth/depth trees (S2-1); the four condition chips and score bars (S2-5); the description-length curve, the book and the deleted card (S2-7); the three class piles (S2-8); the Prolog clause and the binding counters (S2-9); the rook and bishop (S3-1); the 100-point distinct-value plane and the CART dials (S3-2); the conics, the spinner and the network's boundary (S3-4); the two trees, the tryout and the omnivariate tree (S3-5); the lattice of equal bins, the record row and the density bump (S4-1); the bag and the forest (S4-2).
13. **Corrections from the chapter outline that bear on this part:**
    - **Father/Daughter (correction 2).** The source's `IF Father(y, x) AND Female(y) THEN Daughter(x, y)` is right only if Father(y, x) means "x is y's father". The video uses `Father(x, y)` = "x is the father of y" and writes `IF Father(x, y) AND Female(y) THEN Daughter(y, x)`; the recorded voice says the reading.
    - **Ripper's cost (correction 4)** is O(N log² N); the screen shows the squared log, as the voice says.
    - **Demonstrations, not runs of Ripper (correction 5).** The covering example grows each rule by Foil's gain until it covers no negatives and skips pruning (the set is noise-free). The description-length curve is an illustration. The slanted node is the boundary that generated the data.
14. **No people.** The storyboard's "Ripper (Cohen 1995), from Irep" and the source's citations are not shown.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms in `part2/narration/main/F*.txt`. `part2/tools/gen-narr.mjs` has an empty `SPOKEN` table: the narration was sent exactly as written. Nothing here is to be re-recorded.

| Written on screen | Spoken (narration spelling) | Where |
|---|---|---|
| `x₁`, `x₂` | "x one", "x two" | F05, F08, F09, F16 |
| `18.5`, `0.77`, `4.43` … | the numerals as written ("18.5", "0.77") | throughout |
| `N₊/N` | "N plus over N" | F09 |
| `log₂` | "log two of" | F09, F10 |
| `log₂ 3/4 = −0.415` | "Log two of three quarters is minus 0.415" | F10 |
| `(p − n)/(p + n)` | "p minus n, over p plus n" | F11 |
| `O(N log² N)` | "N log squared N" | F14 |
| `Father(x, y)` | "Father of x and y", "Father of x, y" | F15 |
| `wᵀx + w₀ > 0` | "w transpose x plus w zero greater than zero" | F16 |
| `x₂ − x₁ − 0.3 > 0` | "x two minus x one minus 0.3 greater than zero" | F16 |
| `N_m − 1` | "N m minus one" | F17 |
| `2ᵈ · C(N_m, d)` | "two to the d times N m choose d" | F17 |
| `1.8 × 10¹⁶` | "about ten to the sixteen" | F17 |
| `xᵀWx + wᵀx + w₀` | "x transpose W x, plus w transpose x, plus w zero" | F19 |
| `α`, `c` | "alpha", "a centre c" | F19 |
| Ripper, Foil, CART, OC1, Prolog | as written | F07–F17 |

## Appendix C: Build plan

A Remotion project in `products/split-by-split/part2/video/`, with the recorded audio instead of new TTS.
1. **Copy the kit.** Copy `products/verified-rust/kit/remotion` (its `src/` kit, chrome, `lib.tsx`, `fx.tsx`, `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`, `package.json`) into `part2/video/`. Swap the palette in `src/kit.tsx` for this series' (Visual language above: blue #6aa9ff, amber #ffbf5e, green #5fd99a, red #ff6b6b, violet #b39dff, cyan #5fd3e0, gold #e8c35a, slate #9aa3b5, dim #8b919c, ink #ebe7e0). Do not copy the kit's Verus components (`verus.tsx`); write a `motifs.tsx` for the five recurring elements: the renewal tree, the rule card (frame, IF/THEN lines, corner pip, strike-through), the covering board, the diagonal set, and the countdown ring.
2. **Audio.** Copy `part2/deck/audio/F01.mp3 … F23.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 23 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene its `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F23`; each animation step is keyed by a cue name (`s2`) or by a recorded time key such as `'35.0s'` for a quoted word, with a helper `at('union')` that finds the word's start in that scene's `words` and checks it against the time in this outline. Scene length is the audio duration plus a 0.3 s tail; about 0.6 s between one voice and the next; no end holds.
4. **Pauses.** F10, F12 and F18 each have one 4.0 s gap (at 20.19, 12.83 and 10.03 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `outline` (S1-3), `flannel` (S3-2), `pattern` (S3-5), `dot-grid` (S4-1), `burlap` (S4-2). **Effect parameters are unchecked.** A glance at the `.d.ts` files found: `outline` (width, tolerance, colour, opacity, fill-mask), `flannel` (strength, plaid repeat size, softness, fabric and stripe colours), `burlap` (strength, strand spacing, irregularity, seed, fibre colour), `pattern` (tile scale, gaps, offsets, row offsets, origin), `dot-grid` (`dotSize`, `gridSize`, `invert`). `outline` needs the two boxes on their own alpha layer; `flannel` and `burlap` are generated textures, so render each on its own layer and mask it to the threads or the bag; `pattern` tiles its whole input, so feed it the single node tile. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, top-right clear while the ring is up, *illustration* labels present); then render to `out/branches-into-rules.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 16:57.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build deviations (storyboard build, 2026-12-09).** Storyboard at `storyboard/remotion/index.html`: 23 scenes, 70 stills, 17:06 with lead, tail and bumper.
- **`outline` (S1-3).** The effect fills translucent sources as part of its mask, so the L-shaped union is drawn as an opaque layer in the composite colour (#374d6d), inside an Fx 60 px larger than the region. It is visible for about 3.7 s.
- **`flannel` (S3-2).** Runs on the 99 + 99 threads from 13.4 s for 90 frames, strength at most 0.9, as planned.
- **`pattern` (S3-5).** It tiles its whole input, so the omnivariate levels are three single-row Fx (8, 16 and 32 tiles at scales 1, 0.5 and 0.25, no wrap). It stays on from 58.2 s to the scene end (about 3.9 s), not a shorter window.
- **`dot-grid` (S4-1) and `burlap` (S4-2).** Both as planned, each gated to its own window: dot-grid from 4.2 s to 11.4 s plus 12 frames, burlap on the sack from 27.8 s for 96 frames.
- **F16.** The special case is shown by pivoting the line about the plane centre to vertical; w₀ is not shown changing.
- **F17.** The line that "groups" the diagonal set is the computed LDA line (2 errors); the error count is not stated on screen.
- **F19.** The network's weights were chosen and its boundary computed for this example (`tools/mkdata.mjs`). The norm is drawn with two bars, because the ‖ glyph rendered badly in the mono font.
- **F13.** The description-length values on the thickness and curve are illustrative, not computed.
- **Pause gaps (F10, F12, F18).** No scene element moves during a gap except the ring. The kit's background drift and slow push-in still move, and they live in kit files this build does not edit.
- **Bumper.** The kit's chapter bumper says "Chapter"; it is a kit file and was left alone.
- **Review fixes (F06, F22).** F06's rewritten 0.73 is set in the card's mono font, bold gold, not a fallback serif italic. F22's probability bands now lie on their edges' own lines, masked flush at the oval's rim and the leaf boxes. The width is proportional to the probability, and the lower pair joins 0.2 and 0.9 to 0.41. The forest caption is wrapped onto two lines, so every label sits at least 60 px inside the frame.

## Appendix D: Decisions

- **Title.** *Branches Into Rules*, the old deck's title, kept: the recorded voice says it at the start and the end.
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - **F05 (S1.3): "The circle class is the union of two boxes that touch only at a corner."** Inaccurate for this tree: the boxes [0, 4.2] × [0, 10] and [4.2, 10] × [0, 4.55] share the edge x₁ = 4.2 for 0 ≤ x₂ ≤ 4.55, so the circle region is one L-shaped piece. The screen does not repeat "corner": `outline` traces the union as one region, and the "even separate ones" that follows gets a labelled inset of genuinely separate boxes. If the frame is ever re-recorded: "the union of two boxes that meet along an edge".
  - **F08 (S2.2): "Here it is on real numbers."** The set is made up; "real" means computed, not real-world. The screen calls it *computed*.
  - No recorded line mentions the book, another video or a person beyond the learners' names and the example names Tom, Ann and Bob.
- **On screen, versus the old reveal.js deck:**
  - The old deck's ✓ marks and green "answer" banners are replaced by each slide's own device (score track, cancelling counters, peg board); nothing is stamped.
  - The storyboard's "Ripper (Cohen 1995), from Irep" is dropped (no people).
  - S3-2's threads are drawn on a separate seeded 100-point set with all values distinct (*for example*), because the diagonal set, rounded to two decimals, repeats some values (94 distinct x₁, 95 distinct x₂), which would give 187 candidate cuts, not the 198 the voice says. The counts on screen are the formula values the voice gives. The diagonal set returns for the heuristics at s2.
  - S3-4's conics are concrete (Appendix A.10) where the deck showed one sketch; S2-3's gain rectangles and S1-1's reach bars are new pictures of computed numbers.
  - S2-5 shows no score values for the pruning candidates: the source gives none, and inventing them would break the computed-numbers rule.
- **Uniqueness.** The cancelling counters (S2-6) replace a tally pad, because tallies appear in two earlier Alpaydın videos. The five-row board of S3-3 is a peg board, not a ruler, for the same reason.

## Appendix E: Coverage

| Frame | Slide | Old beat (chapter outline, Part 2) | Source section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 2.1 Cold open: read a path aloud | §9.4 (cf. Fig. 9.6) | 304 |
| F02 | S0.2 | 2.2 Title | — | — |
| F03 | S1.1 | 2.3 Trees pick their own features | §9.4 | 304 |
| F04 | S1.2 | 2.4 Paths to rules | §9.4 | 304–305 |
| F05 | S1.3 | 2.5 One class, several leaves | §9.4; Notes (disjoint descriptions) | 305, 315 |
| F06 | S1.4 | 2.6 Pruning a rule | §9.4 | 305–306 |
| F07 | S2.1 | 2.7 Learning rules directly | §9.5 | 306–307 |
| F08 | S2.2 | 2.8 Covering, computed | §9.5 | 306–307 |
| F09 | S2.3 | 2.9 Foil's gain | §9.5 | 307 |
| F10 | S2.4 | 2.10 Pause 1 | §9.5 | 307 |
| F11 | S2.5 | 2.11 Grow, then prune | §9.5 | 307 |
| F12 | S2.6 | 2.12 Pause 2 | §9.5 | 307 |
| F13 | S2.7 | 2.13 When to stop: description length | §9.5 | 308–309 |
| F14 | S2.8 | 2.14 Many classes | §9.5 | 309 |
| F15 | S2.9 | 2.15 First-order rules | §9.5 | 309–310 |
| F16 | S3.1 | 2.16 Multivariate nodes | §9.6 | 310–311 |
| F17 | S3.2 | 2.17 The search cost | §9.6 | 311–312 |
| F18 | S3.3 | 2.18 Pause 3 | §9.6 | 311 |
| F19 | S3.4 | 2.19 Curved nodes | §9.6 | 311–312 |
| F20 | S3.5 | 2.20 The trade-off; omnivariate trees | §9.6; Notes | 312–314 |
| F21 | S4.1 | 2.21 Trees among other methods | Notes | 314–316 |
| F22 | S4.2 | 2.22 Two extensions | Notes | 315–316 |
| F23 | S5.1 | 2.23 Outro | — | — |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (renewal tree, rule cards, covering board, diagonal set, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | edge labels peel off a lit path into a sentence strip | — |
| S0-2 | a tree's branches unbend into a page's ruled lines; a contents list | — |
| S1-1 | the rulebook's component list, inputs ticked by threads; reach bars under the nodes | — |
| S1-2 | a lit path straightens into a rule card; support pips fill one bar to 1 | — |
| S1-3 | two cards joined by an OR binder clip; the union traced as one contour | `outline` |
| S1-4 | a house rule: a clause struck and a value rewritten in pen; two cards overlap on one customer | — |
| S2-1 | a turn-summary track with a pawn; breadth-first vs depth-first growth | — |
| S2-2 | a fence staked per condition; covered pegs lifted into a tray | — |
| S2-3 | the gain as a rectangle: bits saved (height) × positives kept (width) | — |
| S2-4 | a score track; markers hop to 4.0 and 3.51 | — |
| S2-5 | cutting the deck 2/3 · 1/3; conditions dropped from a card's foot | — |
| S2-6 | red and green counters cancel in pairs | — |
| S2-7 | the rulebook's thickness as description length; challengers flank a card | — |
| S2-8 | class piles sorted by height, cleared rarest first; the default card | — |
| S2-9 | name tokens dropped into a card's variable sockets | — |
| S3-1 | a rook traces the staircase, a bishop makes the one diagonal move | — |
| S3-2 | candidate cuts woven into plaid; a log-scale strip; weight dials | `flannel` |
| S3-3 | a five-row peg board, pegs in the 99 gaps | — |
| S3-4 | W's entries change and the conic is redrawn; a spinner sweeps the disc | — |
| S3-5 | a tryout of candidate nodes; node tiles multiplying down the levels | `pattern` |
| S4-1 | the plane resampled into equal dot bins, then the tree's unequal boxes | `dot-grid` |
| S4-2 | a soft node's split stream; examples drawn from a cloth bag | `burlap` |
| S5-1 | callbacks in three columns; the branches unbend once more | — |
