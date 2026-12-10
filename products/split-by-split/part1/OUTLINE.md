# Ask, Split, Repeat
### Growing a decision tree one question at a time: impurity, the best cut, regression trees, and cutting the tree back
*An explainer for Chapter 9, "Decision Trees", sections 9.1–9.3, of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`, PDF pp. 290–303). The misclassification blind-spot frame (S2.4) is an addition that illustrates §9.2.1. Every tree, impurity, error and cut on screen is computed (Appendix A).*

A rendered video (Remotion, 1920×1080) that reuses the recorded voiceover in `part1/deck/audio` (Clyde, `eleven_v4`, 25 files `F01.mp3` … `F25.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, on screen or in the voice: no "chapter", "section", "figure", "exercise", "part 2" or series line. No other video is assumed. Section tags like *[§9.2.1, pp. 293–297]* are production notes only.
- **No people beyond what the recorded voice already names.** The voice names none (CART, ID3 and C4.5 are algorithms). The old storyboard's "(Breiman et al.)" and "(Quinlan)" are not shown. Anything drawn is an object, a letter or a diagram, never a figure.
- **Forward references are dropped on screen.** The voice is fixed, so its few pointers stay as said ("as you'll see next" in F08 points at the next frame; "Later steps, like weighing the cost of mistakes" in F16; "a set of rules waiting to be written down" in F25). Nothing on screen promises another video (Appendix D).
- **Every number and plot is computed,** as the old outline says: the 17-point two-class set, the 20-point regression set and its 12-point pruning set, every split entropy, every regression error and the pruning log, from the old outline's `p1data.py`, frozen in `storyboard/frames.js` (`DATA`). Small worked examples added for this remake (S2.5, S3.4, S4.4) are computed too and labelled *for example*. Nothing here is random, so no *one simulation* labels are needed.
- **The voiceover is fixed.** Same 25 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (s2 (19.04 s)) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "variance" (25.20 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.6, S4.3, S5.3), found by the `<gap 4>` in F11, F19 and F23. The 4-second countdown ring runs over the recorded silence; nothing else moves during it, and the top-right corner stays clear while the ring is up.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S3-4 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: a cut dividing the letters, a share printed as a tone, a chord sagging under a curve, a staircase step breaking in two, a subtree torn away. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - No device is used twice in this video, except the four recurring elements below and two callbacks named as callbacks (S2-4 reuses S2-3's three curves; S3-2 returns the tree to its S0-1 place).
  - Nothing repeats earlier signature devices (`REMOTION_GUIDE.md` §11): no conveyor, no glow on outliers, no line-to-curve morph, no staircase-of-frames, lidded boxes, claim tickets or *VERIFIED* stamp. The regression tree's staircase is the subject itself (the voice says "staircase"), not a metaphor. No ✓/✗ stamp is any slide's main idea.
  - Metaphors, where used, come from one world: **a post office sorting mail.** Points are letters, nodes are sorting questions, a split is a divider, leaves are where the sorted letters end up; the telegraph key, the mail-rail points, the guillotine trimmer, the paper mail band, the inter-office envelope, the pigeonhole wall, the parcel scale and the returned letters all come from there. Plain diagram motion (points, cuts, curves, trees growing) needs no metaphor and has none.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.12 lists these.
- **Heavy effects** (`@remotion/effects/<name>`), each used once, for one meaning, for a few seconds:
  - `halftone`: a class share between 0 and 1 printed as a tone, dot size = share; the pure node prints solid (S2-1);
  - `lines`: every possible threshold on a number, ruled lines that collapse to the halfway candidates (S3-1);
  - `tile`: one pigeonhole per row number, a single one-letter pigeonhole repeated without end (S3-4);
  - `zigzag`: the fault when a new point lands in the box grown round a mislabelled one (S3-5);
  - `roughen-edges`: the pruned subtree torn away from the staircase, ragged-edged (S5-2).
  - No other heavy effects. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, two camera push-ins).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:45.6 of recorded speech (885.62 s over 25 frames), about **15:02** with ~0.65 s per scene for tails and gaps. 7 sections, 25 slides. |
| **Assumed audience** | Someone who knows what classification and regression are and what overfitting means, has met logarithms and averages, and has never built a tree. |
| **Thesis** | A decision tree is a sequence of simple yes/no questions that carves the input space into boxes, each with its own answer. It is grown greedily: at each node, try every one-input question and keep the one that leaves the purest pieces (smallest entropy or Gini for classes, smallest squared error for numbers), then repeat on each piece. Grown to purity it memorises noise, so stop early (a threshold, or too few points) or, better, grow fully and prune back against a held-out pruning set. |
| **One-line answer** | Ask the purest question, split, repeat; then cut back what the held-out data doesn't pay for. |

**Terminology (all in the recorded voice; said once where they first appear):**
- **Decision node, branch, leaf, root:** a node applies a test to the input; each outcome is a branch; a leaf holds the answer (a class or a number); the root is the first node.
- **Univariate split:** a test on one input. **Binary split** (a number against a threshold), **n-way split** (one branch per value of a discrete input).
- **Nonparametric:** no shape fixed in advance; the tree grows as many nodes as the problem needs.
- **Greedy:** best split now, never go back. **NP-complete:** no known efficient method finds the smallest tree.
- **Impurity:** how mixed a node is. **Pure:** every class share is 0 or 1. **Entropy**, **Gini index**, **misclassification error**.
- **Impurity after a split:** the branch impurities averaged, each weighted by its share of the instances. **Drop in impurity.**
- **Gain ratio:** the impurity drop divided by how evenly the split scatters the data (named, not derived).
- **θ (theta):** the stopping threshold, the complexity knob; **θ_r** for regression.
- **Regression tree:** leaves hold numbers; **g_m** a node's average; **E_m** its mean squared error, the variance there.
- **Prepruning / postpruning; pruning set** (held out, not the validation set).

### Notation on screen
- Subscripts and superscripts are real (rendered, not Unicode look-alikes): `N_m` is N with subscript m, `p_m^i` is p with subscript m and superscript i, `θ_r` is θ with subscript r. In this outline `_` marks a subscript and `^` a superscript.
- **Classification:** `p_m^i = N_m^i / N_m`; two-class entropy `−p log₂ p − (1 − p) log₂(1 − p)`; K classes `I_m = −Σ_i p_m^i log₂ p_m^i`, at most `log₂ K`; Gini `2p(1 − p)`; misclassification error `1 − max(p, 1 − p)`; after a split `I′_m = Σ_j (N_mj / N_m) I_mj`.
- **Splits:** `x_j > w_m0` (the source's form) on the anatomy slide; `x₁ ≤ 4.2`, `x₂ ≤ 4.55` on the running example (the recorded voice says "at most").
- **Regression:** `g_m` = mean of the outputs at m; `E_m = (1/N_m) Σ_t (r^t − g_m)²`; stop when `E_m < θ_r`; worst error `max_t |r^t − g_m|`; linear leaf `g_m(x) = w_mᵀx + w_m0`.
- Impurity is written `I` (the old deck's letter), not `ℐ`: JetBrains Mono's coverage of `ℐ` is unchecked.
- **Mono rules:** `1/2`, never ½; `⇒`, never ⟹; `≤` and `>` as in the source.
- **Never more than ~4 lines of prose** beside a diagram. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the series: near-black ground `#16181d`, ink `#ebe7e0`, dim `#8b919c`, hairlines `#343a46`; Figtree for words, JetBrains Mono for formulas and numbers.
- **The series colour code** (kept from the old deck's kit, `storyboard/draw.js`):
  - **Blue `#6aa9ff`:** class ● (circles), and the regression training points.
  - **Gold `#ffbf5e`:** class ■ (squares); the misclassification-error curve.
  - **Lilac `#b39dff`:** decision nodes (ovals), cuts, the entropy curve and x₁'s split curve.
  - **Cyan `#5fd3e0`:** the Gini curve, x₂'s split curve, the hollow pruning points.
  - **Green `#5fd99a`:** leaves (square boxes), the fitted staircase, the chosen split, takeaways.
  - **Red `#ff6b6b`:** noise, wrong answers, errors.
  - **Slate `#9aa3b5`:** edges, axes, grids, cards.
- **Tree glyphs:** oval decision nodes holding their test, square leaves holding their answer, edges labelled *Yes* / *No* in dim italic.

### Recurring elements
1. **The seventeen letters.** The computed 17-point set on the x₁–x₂ plane (0 to 9.2): 11 blue circles, 6 gold squares. Opens the video (S0-1), is swept for thresholds (S3-1), and is split into its tree (S3-2).
2. **The two-question tree.** Root `x₁ ≤ 4.2` (Yes → ●), then `x₂ ≤ 4.55` (Yes → ●, No → ■). Built in S0-1, rebuilt from data in S3-2, read as sentences in S6-1.
3. **The regression strip.** The computed 20 training points (blue) on x from 0 to 8, r from −2.5 to 3.5, and the 12 pruning points (hollow cyan). Carries S4-1, S4-2 and S5-2.
4. **The countdown ring.** Lilac, 4 s, top-right, on the three pause beats only, running exactly over the recorded `<gap 4>`; a tick on each number and a chime when it empties (sound effects from `deck/sfx`).

### Running examples and data
- **The 17-point two-class set** (computed): root entropy 0.937; best cut on x₁ at 4.2 → 0.486 (8 | 9 points); best on x₂ at 4.55 → 0.571 (7 | 10). Right branch after x₁ ≤ 4.2: 6 ■ and 3 ●, entropy 0.918; its best cut x₂ ≤ 4.55 gives 3 ● | 6 ■, both pure.
- **The 400 / 400 node** (addition): Split A (300, 100) | (100, 300); Split B (200, 400) | (200, 0). Misclassification 0.25 | 0.25; Gini 0.375 | 0.333; entropy 0.811 | 0.689.
- **The 20-point regression set** (computed): root error 2.03; best cut at 2.99 → 0.59. Fits for θ_r = 0.5, 0.2, 0.05: 4, 5 and 8 leaves.
- **Postpruning** (computed): the full tree has 13 leaves; the 12-point pruning set; the subtree below the cut at 6.36 (covering 5.60 < x ≤ 7.08, 4 pruning points) scores 4.54, a single leaf at 0.69 scores 4.20, so it is pruned; 6 leaves remain; pruning-set squared error 7.42 → 6.16.
- **Small worked examples added here** (computed, labelled *for example*): a 6 ● / 4 ■ node with three candidate splits (S2.5); six rows split into 2, 3 and 6 pigeonholes (S3.4); one leaf's outputs with a wild value (S4.4).

### Pause beats (4 s countdown ring each)
1. **S2.6, Which split?** A node with 4 and 4. Split A: (4, 2) | (0, 2). Split B: (3, 1) | (1, 3). Which leaves less entropy? *A: 6/8 × 0.918 = 0.689, against 0.811 for B: the lopsided split with a pure branch wins.*
2. **S4.3, A leaf's value and error.** A node holds outputs 1, 2, 3 and 6. What does it predict, and what is E_m? *The mean, 3; E_m = (4 + 1 + 0 + 9)/4 = 3.5.*
3. **S5.3, Prune or keep?** A subtree makes 3 mistakes on the pruning set; the single leaf would also make 3. Prune? *Yes: no worse, and simpler.*

---

## S0. Cold open (~1.0 min) *[§9.1, Fig. 9.1 and the log₂ b remark, pp. 290–292]*

**S0.1: Two questions**
- Seventeen points in two classes, blue circles and gold squares, on two inputs. Only yes/no questions are allowed, each about one input.
- First: `x₁ ≤ 4.2`? Every point that answers yes is a circle. Second, for the rest: `x₂ ≤ 4.55`? Yes gives circles, no gives squares. Every point now sits in a one-class box: that is a decision tree.
- It is quick to use: with b leaves and two-way questions, a well-balanced tree reaches any leaf in about `log₂ b` questions.

*Voiceover (recorded, F01, 43.1 s; cues s1 10.56 · s2 19.04 · s3 34.64):*
> Seventeen points, in two classes: blue circles and gold squares. Suppose you may only ask yes or no questions, each about a single input. {s1} First question: is x one at most 4.2? Every point that answers yes is a circle. Done with those. {s2} For the rest, a second question: is x two at most 4.55? Yes gives circles, no gives squares. Two questions, and every point sits in a box holding one class only. That is a decision tree. {s3} And it's quick to use. With b leaves and two-way questions, a well balanced tree reaches any leaf in about log two of b questions.

*Animation, slide S0-1 · Two questions*
- The seventeen letters (recurring element 1) settle onto the x₁–x₂ plane in two waves: the circles on "blue" (2.80 s), the squares on "gold" (3.92 s). On "single" (9.28 s) the two axis names light, x₁ and x₂, with a small caption *one input per question*.
- s1 (10.56 s): **the device: a sorting-frame divider.** A thin lilac divider panel slides down into a slot in the plane at x₁ = 4.2, seated by "4.2?" (13.60 s), and the root oval `x₁ ≤ 4.2` sets at the right. On "Every" (15.04 s) the left part of the plane tints faint blue and its Yes leaf ● appears; on "circle." (17.08 s) a small *all ●* note.
- s2 (19.04 s): a second, shorter divider slides in from the right edge at x₂ = 4.55 and stops against the first, so it cuts only the right part. The node `x₂ ≤ 4.55` grows on the No edge; its Yes leaf ● on "Yes" (24.96 s), its No leaf ■ on "no" (26.40 s). On "box" (30.48 s) the three boxes outline in their leaf colours; on "tree." (34.00 s) the tree (recurring element 2) is complete.
- s3 (34.64 s): beside it, a balanced tree of three levels and 8 leaves (*b = 8, for example*). On "balanced" (38.96 s) one path lights level by level, and at each level the leaves it can no longer reach dim: 8, then 4, then 2, then 1. On "log" (41.28 s) the caption `about log₂ b questions: log₂ 8 = 3`.

**S0.2: Title: Ask, Split, Repeat**
- How to grow such a tree from data: how to choose each question so the pieces get pure fast; how the same idea predicts numbers instead of classes; and how to stop it growing too far, by cutting it back.

*Voiceover (recorded, F02, 17.5 s; cues s1 2.48):*
> Ask, Split, Repeat. {s1} How to grow a tree like that from data: how to choose each question, so the pieces get pure fast; how the same idea predicts numbers instead of classes; and how to stop the tree from growing too far, by cutting it back.

*Animation, slide S0-2 · Title: Ask, Split, Repeat*
- **The device: an inter-office routing slip.** A buff paper slip slides in. The title is typed onto its top line a word at a time as spoken: *Ask* at 0.00 s, *Split* on "Split," (0.72 s), *Repeat* on "Repeat." (1.36 s).
- s1 (2.48 s): the slip's three ruled routing lines show, empty. Each is filled in with a pen stroke (`evolvePath`) as its stop is named: on "choose" (5.52 s) *1 · which question? (impurity)*; on "numbers" (11.04 s) *2 · predicting numbers (regression trees)*; on "cutting" (16.48 s) *3 · cutting back (pruning)*.
- No series line, no part number.

## S1. Questions and boxes (~1.7 min) *[§9.1–9.2, pp. 290–293]*

**S1.1: Nodes, branches, leaves**
- Each decision node applies a test `f_m(x)` to the input; each possible outcome is a branch. Start at the root, take the branch the input selects, keep going until a leaf.
- The leaf holds the answer: a class for classification, a number for regression.
- Each leaf is a region of input space: the inputs whose answers lead there. No shape is assumed in advance; the tree grows as many nodes as the problem needs, so it is nonparametric.

*Voiceover (recorded, F03, 36.0 s; cues s1 1.84 · s2 21.20 · s3 26.72):*
> The parts have names. {s1} Each decision node applies a test to the input, written f of x, and each possible outcome is a branch. You start at the root, take the branch your input selects, and keep going until you hit a leaf. The leaf holds the answer: a class, for classification, or a number, for regression. {s2} Each leaf is a region of input space: the set of inputs whose answers lead there. {s3} And no shape is assumed in advance. The tree grows as many nodes as the problem needs, so, like nearest neighbours, it's a nonparametric method.

*Animation, slide S1-1 · Nodes, branches, leaves*
- s1 (1.84 s): a tree of three levels: ovals `f₁(x)` and `f₂(x)`, three square leaves. On "test" (3.64 s) the root's label *decision node: a test*; on "f" (5.36 s) its test `f₁(x)` brightens; on "branch." (8.24 s) the two edges take their labels *outcome 1*, *outcome 2*.
- **The device: mail-rail points.** The edges are drawn as narrow rails, and each oval holds a points switch. On "root," (9.92 s) a small mail car carrying one letter (*an input, for example*) enters at the root; the switch throws and the car rolls down *outcome 2*; at `f₂(x)` the next switch throws the other way; on "leaf." (14.16 s) the car stops in a leaf. On "class," (17.36 s) the leaf shows ●; on "number," (19.36 s) a second leaf shows `1.7` (*for example*).
- s2 (21.20 s): the three leaves slide right and open out into three coloured rectangles that tile a small plane, each matching its leaf's colour; on "region" (22.16 s) caption *each leaf owns a region of input space*.
- s3 (26.72 s): on "grows" (29.60 s) one leaf turns into a new oval with two leaves of its own, and its rectangle divides in two to match; on "nonparametric" (34.48 s) the word sets under the tree: *nonparametric: no shape fixed in advance*.

**S1.2: One input per question**
- The simplest trees test one input per node. A numeric input is compared with a threshold, `x_j > w_m0`: a binary split, a cut straight across one axis.
- A discrete input (a colour: red, blue or green) branches n ways, one branch per value.
- Each cut is perpendicular to one axis and later cuts subdivide earlier ones, so every leaf is a box with sides parallel to the axes.

*Voiceover (recorded, F04, 34.2 s; cues s1 24.64):*
> The simplest trees test one input at each node. If that input is a number, the test compares it with a threshold: is x j greater than w m zero? That's a two-way, or binary, split, a cut straight across one axis. If the input is discrete, say a colour that's red, blue or green, the node simply branches three ways, one per value. {s1} Each cut is perpendicular to one axis, and later cuts subdivide earlier ones. So every leaf is a box, with sides parallel to the axes.

*Animation, slide S1-2 · One input per question*
- Left card, *a number*: a number line for x_j. On "threshold:" (6.72 s) a lilac marker `w_m0` drops onto it; on "zero?" (10.16 s) the oval `x_j > w_m0` sets above with *Yes* and *No*; on "binary," (12.48 s) the two sides of the marker tint, one per branch.
- Right card, *a category*: on "discrete," (17.12 s) the oval `colour?`. Its three branches grow as the colours are named, each ending in a small slot of that colour: on "red," (19.12 s), "blue" (19.72 s) and "green," (20.16 s). On "three" (22.44 s) caption *n-way split: one branch per value*.
- s1 (24.64 s): **the device: a guillotine paper trimmer.** A sheet (the x₁–x₂ plane, axes printed on it) slides under a trimmer's blade, which only ever cuts straight across. On "perpendicular" (25.44 s) the blade comes down: one vertical cut. On "subdivide" (28.24 s) the right-hand piece slides under again and the blade cuts it across the other axis, then a third cut on one of the new pieces.
- On "box," (31.52 s) the pieces slide back together with hairline gaps: four axis-aligned rectangles. On "parallel" (32.64 s) their sides tick, one tick per side, and the caption sets: *every leaf: a box with sides parallel to the axes*.

**S1.3: Greedy, on purpose**
- Many different trees classify every training point correctly. The smaller the better: fewer questions, simpler answers.
- Finding the smallest is NP-complete: no known method does it efficiently.
- So trees are grown greedily: at the root, with all the data, find the single best question, split the data by its answer, and do the same in each branch until no more splitting is needed. Each choice is final.

*Voiceover (recorded, F05, 34.0 s; cues s1 10.08 · s2 16.08):*
> Given training data, many different trees classify every training point correctly. The smaller the tree, the better: fewer questions, simpler answers. {s1} But finding the smallest one is NP-complete: no known method does it efficiently. {s2} So trees are grown greedily. At the root, with all the data, find the single best question. Split the data by its answer, and do the same in each branch, recursively, until no more splitting is needed. Each choice is final: the algorithm never goes back to try another.

*Animation, slide S1-3 · Greedy, on purpose*
- Three trees side by side, with 7, 5 and 3 nodes (*illustration*), each with a small *fits every training point*. On "smaller" (5.44 s) they reorder by size, and on "fewer" (7.44 s) the 3-node tree steps forward.
- s1 (10.08 s): behind the small tree, a fan of candidate tree shapes branches out and keeps multiplying faster than it can be drawn, spilling past the edges. On "NP-complete:" (12.08 s) the caption *finding the smallest: NP-complete*; on "efficiently." (14.88 s) the fan stops and dims.
- s2 (16.08 s): **the device: one-way flaps.** A tree grows from a single root. On "best" (21.52 s) the root's question is chosen: a flap in the oval swings through and latches behind it with a small click. On "recursively," (26.52 s) the two children choose and latch in turn, then their children.
- On "final:" (30.56 s) a thin back-arrow reaches up to the root's flap and bounces off the latch; on "never" (32.16 s) caption *best split now · never look back*.

## S2. Impurity (~3.9 min) *[§9.2.1, Fig. 9.2, pp. 293–297; S2.4 an addition]*

**S2.1: Pure and impure**
- To pick the best question, measure how mixed a node is. N_m instances reach node m, some of each class.
- The share in class i, `p_m^i = N_m^i / N_m`, estimates the probability of class i at that node.
- A node is pure when every share is 0 or 1: everything reaching it is one class. Nothing is left to ask: it becomes a leaf.

*Voiceover (recorded, F06, 31.0 s; cues s1 10.64):*
> To pick the best question, you need to measure how mixed a node is. Look at the instances that reach a node m: N m of them. Some of each class. {s1} The share of them that belong to class i, a count divided by N m, estimates the probability of class i at that node. Call it p. A node is pure when every share is zero or one: all the instances reaching it belong to the same class. Then there's nothing left to ask. Label it a leaf.

*Animation, slide S2-1 · Pure and impure*
- Three sorting trays (nodes) in a row: 6 ●; 3 ● and 3 ■; 5 ■ and 1 ● (*for example*). On "mixed" (2.88 s) the middle tray's letters jostle once. On "N" (7.60 s) each tray takes a count chip: `N_m = 6`.
- s1 (10.64 s): on "share" (10.80 s) each tray's letters slide into a bar, blue for the circle share and gold for the square share: 6/6, 3/6 and 1/6 blue. On "count" (13.28 s) the fractions `p_m^i = N_m^i / N_m` print under each bar.
- **`halftone`, the video's only one** (on "probability" (16.32 s), about 4 s): each bar is re-printed as a halftone swatch in which dot size is the circle share: solid for 6/6, half-size dots for 3/6, pinpricks for 1/6. A small caption: *a share between 0 and 1 prints as a tone*. The effect is off by "p." (19.36 s), leaving the bars.
- On "pure" (21.20 s) the first tray's bar is all one colour and its outline turns green; on "zero" (22.72 s) and "one:" (23.60 s) its two shares, `0` and `1`, light. On "leaf." (30.32 s) the tray closes into a square leaf.

**S2.2: Entropy**
- For two classes with shares p and 1 − p: `−p log₂ p − (1 − p) log₂(1 − p)`.
- Read it as bits: the average number of bits needed to send which class an instance is. All one class: 0 bits. Fifty-fifty: 1 bit. Ninety to ten: 0.469 bits, less than half a bit.
- With K classes, `I_m = −Σ_i p_m^i log₂ p_m^i`, at most `log₂ K`, when every class is equally likely.

*Voiceover (recorded, F07, 43.0 s; cues s1 13.36 · s2 33.28):*
> The classic measure is entropy. For two classes with shares p and one minus p, it's minus p log two p, minus one minus p, log two of one minus p. {s1} Think of it as bits: the average number of bits you'd need to send to say which class an instance is. If every instance is the same class, you send nothing: zero bits. At fifty fifty, one bit each. In between, say ninety to ten, a clever code gets by with less than half a bit. {s2} With K classes, sum minus p log p over all of them. The most it can be is log two of K, when every class is equally likely.

*Animation, slide S2-2 · Entropy*
- The formula builds term by term: on "p" (4.08 s) the two shares `p` and `1 − p`; on "minus" (6.80 s) the first term; on "minus" (9.12 s) the second. Beside it the computed entropy curve, p from 0 to 1, draws left to right from "it's" (6.24 s) to "p." (12.48 s), peak 1 at p = 1/2.
- s1 (13.36 s): **the device: a telegraph key and its paper tape.** On "send" (17.04 s) a line of ten letters (*for example*) waits at the key to be wired. On "nothing:" (22.56 s) all ten are ●: the tape runs on blank, and a dot on the curve at p = 0 reads `0 bits`.
- On "fifty" (24.88 s) five ● and five ■: the key punches one hole per letter, ten holes; the dot moves to p = 1/2, `1 bit`. On "ninety" (28.72 s) nine ● and one ■: the key sends a short code for the common class (*illustration*), and the tape is visibly shorter; on "half" (32.00 s) the dot sits at p = 0.9: `0.469 bits per letter`.
- s2 (33.28 s): the sum generalises below the formula, `I_m = −Σ_i p_m^i log₂ p_m^i`. On "log" (39.52 s) four classes, equally common (*K = 4, for example*): the tape takes two holes per letter; on "equally" (41.92 s) the caption `at most log₂ K`.

**S2.3: Three measures**
- Two more measures beside entropy: the Gini index `2p(1 − p)` and the misclassification error `1 − max(p, 1 − p)`, one minus the larger share. All three computed on one plot.
- Any good impurity is largest at fifty-fifty, zero when the node is pure, and rises then falls in between. All three qualify.
- In practice they usually pick much the same splits; not always.

*Voiceover (recorded, F08, 28.5 s; cues s1 12.00 · s2 22.56):*
> Entropy isn't the only choice. The Gini index, two p times one minus p, and the misclassification error, one minus the larger share, both behave the same way. {s1} Any good impurity measure is largest at fifty fifty, zero when the node is pure, and rises then falls in between. These three all qualify. {s2} In practice they usually pick much the same splits, though, as you'll see next, not always.

*Animation, slide S2-3 · Three measures*
- The entropy curve (lilac) from the last slide stays on the plot. On "Gini" (2.64 s) the Gini curve (cyan) draws, its formula on "two" (3.84 s); on "misclassification" (6.40 s) the error's tent (gold) draws, its formula on "larger" (8.80 s).
- s1 (12.00 s): **the device: one probe, three riders.** A vertical probe at p carries a small rider on each curve. On "largest" (13.76 s) it slides to p = 1/2 and all three riders sit at their peaks; on "zero" (15.76 s) it slides to p = 0, then to p = 1, riders at zero.
- On "rises" (17.84 s) the probe sweeps from 0 to 1/2 with the riders climbing, and on "falls" (18.80 s) on to 1 with them descending. On "qualify." (21.44 s) a small ✓ beside each legend entry.
- s2 (22.56 s): on "same" (24.48 s) the three curves scale to a common peak (*scaled to the same height*) and nearly overlie each other; on "not" (27.44 s) the thin gap between the straight-sided tent and the two rounded curves shades faintly: *not always*.

**S2.4: Where counting mistakes goes blind**
- A node of 400 and 400. Split A: (300, 100) and (100, 300). Split B: (200, 400) and (200, 0), the second branch pure.
- Counting mistakes, they tie: 0.25 each. Gini scores B lower, 0.333 against 0.375; so does entropy, 0.689 against 0.811.
- B has a pure branch that will never need another question. Misclassification error can't see that; the curved measures can. That's why trees are usually grown with entropy or Gini.

*Voiceover (recorded, F09, 45.3 s; cues s1 17.36 · s2 32.88):*
> Here's where they differ. A node holds four hundred of each class. Split A sends three hundred and one hundred one way, one hundred and three hundred the other. Split B sends two hundred and four hundred one way, and two hundred circles, pure, the other. {s1} Count mistakes, and the two tie: a quarter each. But Gini scores B lower, 0.333 against 0.375, and so does entropy, 0.689 against 0.811. {s2} B has created a pure branch, which will never need another question. Misclassification error can't see that; the curved measures can. That's why trees are usually grown with entropy or Gini.

*Animation, slide S2-4 · Where counting mistakes goes blind*
- On "four" (2.64 s) a bar of 800 letters, half ●, half ■. On "A" (5.12 s) Split A divides it into two bars, 300 | 100 and 100 | 300. On "B" (11.20 s) Split B divides a copy, 200 | 400 and 200 | 0; on "pure," (15.96 s) the all-● bar outlines green.
- s1 (17.36 s): **the device: chords under the curves.** The three curves return (callback to S2-3), side by side. Each branch of a split is a point on the curve at its circle share (A: 3/4 and 1/4; B: 1/3 and 1), the two points are joined by a straight chord, and the split's score is the chord's height above the parent's share, p = 1/2 (a weighted average of two points lies on their chord). On "tie:" (18.88 s) the tent: A's chord and B's chord cross the 1/2 line at the same height, `0.25`, because each chord lies along a straight side of the tent.
- On "Gini" (21.20 s) on the Gini curve, B's chord passes below A's: `0.333` against `0.375`. On "entropy," (27.92 s) the same on entropy: `0.689` against `0.811`.
- s2 (32.88 s): on "pure" (34.00 s) B's endpoint at p = 1 pins to zero, where every curve is zero. On "curved" (40.08 s) the bowl between B's two points is shaded on the Gini and entropy curves: the bend that pulls B's chord down, which the tent's straight side doesn't have. On "Gini." (44.64 s) caption *grow with entropy or Gini*.

**S2.5: Impurity after a split**
- Score a split by the impurity of each branch, from the class shares among the instances that take it.
- Average them, weighting each branch by its share of the instances: `I′_m = Σ_j (N_mj / N_m) I_mj`. A big branch counts for more than a tiny one.
- Pick the question with the smallest impurity after the split; equivalently, the largest drop `I_m − I′_m`.

*Voiceover (recorded, F10, 29.1 s; cues s1 7.76 · s2 18.88):*
> To score a split, compute the impurity of each branch, using the class shares among the instances that take that branch. {s1} Then average them, weighting each branch by the fraction of instances that go down it: N m j over N m. A big branch counts for more than a tiny one. {s2} Among all the questions you could ask, pick the one with the smallest impurity after the split. Equivalently, the largest drop in impurity from the node to its branches.

*Animation, slide S2-5 · Impurity after a split*
- A node of 10 letters, 6 ● and 4 ■ (*for example*, computed), splits 7 | 3: (5 ●, 2 ■) and (1 ●, 2 ■). On "impurity" (1.92 s) each branch gets its entropy chip from its own shares on "shares" (4.64 s): `0.863` and `0.918`.
- s1 (7.76 s): **the device: every letter carries its branch's impurity.** Each letter takes a small paper tag with its branch's number: seven tags read 0.863, three read 0.918. On "average" (8.08 s) all ten tags lift into one row and average: `0.880`. On "weighting" (9.12 s) the row groups 7 + 3 and the weights `7/10` and `3/10` set over the groups; on "N" (13.12 s) the formula `I′_m = Σ_j (N_mj / N_m) I_mj`.
- On "big" (15.92 s) the group of seven brightens, on "tiny" (17.60 s) the group of three: the big branch carries more tags.
- s2 (18.88 s): three candidate splits of the same node in a column, each with its I′: 7 | 3 `0.880`, 5 | 5 `0.846`, 6 | 4 (5 ●, 1 ■ | 1 ●, 3 ■) `0.714`. On "smallest" (21.76 s) the 6 | 4 row is chosen. On "drop" (26.08 s) an arrow falls from the node's own `I_m = 0.971` to `0.714`, labelled *drop*.

**S2.6: Pause: which split?**
- A node has 4 circles and 4 squares. Split A sends (4 ●, 2 ■) left and (2 ■) right. Split B sends (3 ●, 1 ■) left and (1 ●, 3 ■) right. Which leaves less entropy? Hints: entropy of a two-thirds share 0.918, of a quarter 0.811.
- *Pause beat 1.*
- *After the pause:* Split A. Its left branch has entropy 0.918 and holds 6 of the 8, contributing 6/8 × 0.918 = 0.689; the right branch is pure, 0. B leaves 0.811 on both sides, 0.811 in all. The lopsided split with a pure branch wins.

*Voiceover (recorded, F11, 54.1 s; cues s1 29.15; pause 25.16–29.15 s):*
> Your turn. A node has four circles and four squares. Split A sends four circles and two squares left, and just two squares right. Split B sends three and one left, one and three right. Which leaves less entropy? You'll need the entropy of a two thirds share, 0.918, and of a quarter, 0.811. `<gap 4>` {s1} Split A. Its left branch has entropy 0.918 and holds six of the eight, so it contributes six eighths of that: 0.689. The right branch is pure: zero. Split B leaves 0.811 on both sides, so 0.811 in all. The lopsided split with a pure branch wins.

*Animation, slide S2-6 · Pause: which split?*
- On "four" (1.92 s) a tray of 4 ● and 4 ■. On "A" (4.96 s) Split A's two trays, (4 ●, 2 ■) | (2 ■); on "B" (10.80 s) Split B's, (3 ●, 1 ■) | (1 ●, 3 ■). On "Which" (15.20 s) the question *Which leaves less entropy?*; on "two" (18.72 s) the hint chip `H(2/3) = 0.918`, on "quarter," (22.64 s) `H(1/4) = 0.811`. Everything is in place by "0.811." (23.56 s).
- **During the countdown** (25.16–29.15 s): the ring (recurring element 4) runs in the top-right corner; nothing else moves.
- s1 (29.15 s): **the device: blocks whose area is the score.** Under each split, a baseline of width 1 (all eight letters). Each branch becomes a block, width its share and height its entropy. On "left" (30.83 s) A's left block rises, 0.918 tall; on "six" (34.91 s) its width reads `6/8`; on "0.689." (38.95 s) its area `0.689`. On "right" (41.23 s) A's right block, 2/8 wide, stays flat: on "zero." (43.15 s) `0`.
- On "B" (44.59 s) B's two blocks, each 4/8 wide and 0.811 tall, rise and join into one slab; on "0.811" (48.67 s) its area `0.811`. On "lopsided" (51.31 s) A's total block slides beside B's slab, visibly smaller; on "wins." (53.31 s) Split A outlines green.

## S3. Growing a tree (~3.2 min) *[§9.2.1, Fig. 9.3, pp. 296–299]*

**S3.1: Where to cut a number**
- A numeric input has infinitely many thresholds, but any threshold between the same two neighbours splits the data the same way. Sort the N_m values and try one halfway between each pair: N_m − 1 candidates. The best falls between neighbours of different classes (true for entropy, as here).
- The split entropy for every candidate on both inputs, computed. Before splitting, the node's entropy is 0.937. The best cut on x₁, at 4.2, brings it to 0.486; the best on x₂, at 4.55, only to 0.571.
- So the root asks about x₁.

*Voiceover (recorded, F12, 44.6 s; cues s1 30.40 · s2 42.32):*
> For a numeric input there are infinitely many thresholds, but only a few matter. Sort the N m values: any threshold between the same two neighbours splits the data the same way, so try one halfway between each pair. That's N m minus one candidates, and the best one always falls between neighbours of different classes. Here is the split entropy for every candidate, on both inputs. Before splitting, the node's entropy is 0.937. {s1} The best cut on x one, at 4.2, brings it down to 0.486. The best cut on x two, at 4.55, only to 0.571. {s2} So the root asks about x one.

*Animation, slide S3-1 · Where to cut a number*
- The seventeen letters (recurring element 1) drop from the plane onto the x₁ axis as a strip of marks. **`lines`, the video's only one** (on "infinitely" (1.84 s), about 4 s): the strip fills with dense ruled vertical lines, every possible threshold.
- On "Sort" (5.76 s) the marks settle in order along the strip. On "neighbours" (9.84 s) the ruled lines between one neighbouring pair shade together: *all split the same way*. On "halfway" (13.12 s) the effect fades and only 16 short ticks remain, one halfway between each pair (plain SVG). On "minus" (16.08 s) the caption `N_m − 1 = 16 candidates`; on "different" (20.24 s) the ticks between a circle and a square brighten (*for entropy*).
- On "candidate," (23.76 s) each x₁ tick drops a dot to its split entropy on the chart below, and the dots join into the computed curve (lilac); on "both" (24.76 s) the x₂ strip and its curve (cyan) do the same. On "0.937." (28.24 s) a dashed line at the root's entropy.
- s1 (30.40 s): on "0.486." (34.24 s) x₁'s lowest dot, at 4.2, takes a chip `0.486`; on "0.571." (40.16 s) x₂'s, at 4.55, takes `0.571`. s2 (42.32 s): on "root" (42.56 s) the x₁ chip lifts and becomes the root oval `x₁ ≤ 4.2`.

**S3.2: Growing the tree**
- Split at x₁ = 4.2. The left branch holds eight circles: pure, a leaf. The right holds six squares and three circles, entropy 0.918, so the same search runs again on just those nine points.
- The best question there is `x₂ ≤ 4.55`: three circles below, six squares above. Both pure.
- Every leaf is pure, so growth stops: the two-question tree from the start, found by trying every cut and keeping the purest.

*Voiceover (recorded, F13, 35.7 s; cues s1 17.60 · s2 26.08):*
> So split at x one equals 4.2. The left branch holds eight circles: pure, a leaf. The right branch holds six squares and three circles, entropy 0.918, so the same search runs again, now on just those nine points. {s1} The best question there is x two at most 4.55: three circles below, six squares above. Both pure. {s2} Every leaf is pure, so growth stops. Two questions, the tree from the start, found by nothing more than trying every cut and keeping the purest.

*Animation, slide S3-2 · Growing the tree*
- The plane with the seventeen letters and the cut at x₁ = 4.2. **The device: a paper mail band.** On "eight" (4.72 s) the eight circles left of the cut gather into a bundle; on "pure," (6.12 s) a printed paper band wraps round it, and on "leaf." (7.00 s) the bundle drops into the Yes leaf of the tree at the right.
- On "six" (8.88 s) the nine letters right of the cut stay loose; on "0.918," (11.68 s) their node takes the chip `0.918`. On "same" (13.88 s) the camera pushes in on the right part of the plane; on "nine" (16.40 s) the 8 candidate ticks for those nine points appear along x₂.
- s1 (17.60 s): on "4.55:" (20.32 s) the cut at x₂ = 4.55 slides across the right part. On "three" (22.12 s) the three circles below it bundle and band; on "six" (23.48 s) the six squares above. On "Both" (24.80 s) both bundles drop into their leaves.
- s2 (26.08 s): the camera pulls back. On "stops." (28.24 s) a small *all leaves pure: stop*. On "start," (31.12 s) the finished tree slides to the place it held in the opening and matches it exactly (callback to S0-1).

**S3.3: The algorithm**
- Two short procedures:
  ```
  GenerateTree(X)
    if impurity(X) < θ_I:  make a leaf labelled with the majority class
    else:  i ← SplitAttribute(X)
           for each branch of i:  GenerateTree(that branch's share of X)

  SplitAttribute(X)
    for each input j:
      discrete:  split by value, score it
      numeric:   for each candidate threshold, score the split
    return the best (lowest impurity after the split)
  ```
- This is the core of the classic tree learners: CART, ID3 and its successor C4.5.

*Voiceover (recorded, F14, 34.9 s; cues s1 27.92):*
> Written out, it's two short procedures. Generate tree: if the data at this node is pure enough, make a leaf labelled with the majority class. Otherwise, find the best split, and call generate tree on each branch's share of the data. Split attribute: for every input, score every possible split, by value for a discrete input, by every candidate threshold for a numeric one, and return the best. {s1} This is the core of the classic tree learners: CART, ID3, and its successor C4.5.

*Animation, slide S3-3 · The algorithm*
- On "two" (1.32 s) two cards, `GenerateTree` and `SplitAttribute`. On "Generate" (3.12 s) the first card's header; on "pure" (6.08 s) its `if` line; on "majority" (8.48 s) a small leaf with the majority class.
- **The device: envelopes inside envelopes.** On "Otherwise," (9.92 s) the `else` line. On "call" (12.40 s) the card folds into an inter-office envelope; on "each" (13.88 s) it opens to show two smaller envelopes inside, *left share* and *right share*, each with the same card; one of them opens in turn to show two smaller still. The recursion is the nesting.
- On "Split" (16.48 s) the second card comes forward. On "score" (19.36 s) a highlight runs down its rows; on "value" (21.52 s) the discrete line, on "candidate" (24.00 s) the numeric line with a few small halfway ticks; on "return" (26.40 s) the best row lifts out of the card.
- s1 (27.92 s): three name tabs clip onto the edge of the outer envelope as they are said: on "CART," (30.96 s), "ID3," (31.52 s) and "C4.5." (33.68 s). Algorithms only; no authors.

**S3.4: The many-values trap**
- Impurity after a split rewards many branches: the more pieces, the purer they tend to be.
- At the extreme, split on a row number: every branch gets one instance, every branch is pure, impurity zero, the best possible score; and useless, because a new instance has a new row number. Many-way nodes also break the idea of simple questions.
- So practical learners penalise the number of branches. C4.5's gain ratio, for example, divides the impurity drop by how evenly the split scatters the data:
  `gain ratio = (I_m − I′_m) / ( −Σ_j (N_mj / N_m) log₂(N_mj / N_m) )`

*Voiceover (recorded, F15, 38.9 s; cues s1 8.48 · s2 27.84):*
> One trap. Impurity after a split rewards many branches: the more pieces, the purer they tend to be. {s1} Take it to the extreme: split on a row number. Every branch gets one instance, every branch is pure, impurity zero: the best possible score. And it's useless, because a new instance has a new row number. Many-way nodes also break the idea of simple questions. {s2} So practical learners penalise the number of branches. C4.5's gain ratio, for example, divides the impurity drop by how evenly the split scatters the data.

*Animation, slide S3-4 · The many-values trap*
- A small table of six rows, *row · colour · class*, 3 ● and 3 ■ (*for example*), and its tray of six letters, impurity `1.0`. On "many" (3.84 s) the letters split into 2 pigeonholes (●●■ | ●■■), impurity after the split `0.918`; on "more" (5.44 s) into 3 (●● | ●■ | ■■), `0.333`. On "purer" (6.64 s) the three chips line up, falling.
- s1 (8.48 s): on "row" (10.80 s) the table's row-number column lights. **`tile`, the video's only one** (on "Every" (12.00 s), about 4 s): **the device: a pigeonhole wall.** A single pigeonhole holding one letter, labelled `row 1`, is repeated by the effect into a wall of identical one-letter pigeonholes running off every edge: one for every row number there could be. On "zero:" (16.80 s) a chip `I′ = 0` sets over the wall; on "best" (17.84 s) it reads *best possible score*.
- On "useless," (20.32 s) the effect stops and the wall settles to the six real pigeonholes. On "new" (21.44 s) a new letter arrives addressed `row 7`; on "row" (22.72 s) it finds no pigeonhole and hangs in front of the wall with a ?.
- s2 (27.84 s): on "penalise" (29.20 s) each pigeonhole takes a small cost tag; on "gain" (32.64 s) the gain-ratio formula sets; on "evenly" (36.64 s) its denominator is underlined: *how evenly the split scatters the data*.

**S3.5: Noise, and when to stop**
- Grown to perfect purity, a tree fits the noise too: one mislabelled square among circles gets a little box of its own, and new points landing there get the wrong answer.
- So stop splitting a node once its impurity is below a threshold θ_I: the complexity knob. Small: a large tree that follows every quirk of the training set, low bias, high variance. Large: a small tree, steadier but rougher.
- When a leaf isn't pure, store the class proportions, not just the winning label; later steps can use them.

*Voiceover (recorded, F16, 39.5 s; cues s1 11.04 · s2 30.56):*
> Grow to perfect purity and you'll fit the noise too. One mislabelled square among the circles gets a little box of its own, and new points landing there get the wrong answer. {s1} So stop splitting a node once its impurity drops below a threshold, theta. That threshold is the complexity knob. Small, and the tree grows large, following every quirk of the training set: low bias, high variance. Large, and you get a small tree that's steadier but rougher. {s2} And when a leaf isn't pure, store the class proportions, not just the winning label. Later steps, like weighing the cost of mistakes, can use them.

*Animation, slide S3-5 · Noise, and when to stop*
- A patch of 9 circles on a small plane (*illustration*). On "mislabelled" (4.08 s) one gold square drops in among them; on "box" (6.80 s) four thin cuts carve a tiny box around it, outlined red.
- On "landing" (8.96 s) a new circle lands inside the tiny box and is answered ■. **`zigzag`, the video's only one** (on "wrong" (9.84 s), about 2 s): the tiny box shudders in a zigzag ripple, the fault of a tree that learned the noise. It settles back to straight edges by s1.
- s1 (11.04 s): **the device: a threshold line across the node impurities.** At the side, a vertical impurity axis with one tick per node of the grown tree, and a horizontal θ line across it. On "below" (14.12 s) the nodes under the line turn into leaves. On "Small," (19.12 s) θ slides low: the tree beside it grows large and the tiny box returns; on "variance." (25.20 s) caption *low bias, high variance*. On "Large," (26.40 s) θ slides high: the tree shrinks to two leaves and the tiny box merges back into the circles; on "rougher." (29.52 s) caption *steadier, but rougher*.
- s2 (30.56 s): the merged leaf (9 ●, 1 ■) shows the bare label ●; on "proportions," (33.20 s) the label widens into a two-colour bar `● 0.9 · ■ 0.1`, and on "label." (35.04 s) the bare ● fades.

## S4. Regression trees (~2.2 min) *[§9.2.2, Figs. 9.4–9.5, pp. 299–303]*

**S4.1: Predicting numbers**
- Now the outputs are numbers. A regression tree grows the same way; only the impurity changes.
- A node predicts `g_m`, the average of the outputs reaching it. Its error `E_m = (1/N_m) Σ_t (r^t − g_m)²` is the mean squared difference from that average: the variance of the outputs there. For all 20 points: 2.03.
- To split, try every threshold, give each branch its own average, add the squared errors on both sides and divide by N_m; keep the smallest. Here the cut is at x = 2.99, and the error drops to 0.59.

*Voiceover (recorded, F17, 38.0 s; cues s1 7.04 · s2 22.24):*
> Now the outputs are numbers. A regression tree grows the same way: only the impurity changes. {s1} At a node, predict the average of the outputs that reach it, g m. Its error, E m, is the mean squared difference from that average: the variance of the outputs there. For all twenty points together, 2.03. {s2} To split, try every threshold, give each branch its own average, and add up the squared errors on both sides, divided by N m. Keep the cut with the smallest total. Here it's at 2.99, and the error drops to 0.59.

*Animation, slide S4-1 · Predicting numbers*
- The regression strip (recurring element 3): 20 blue points. On "numbers." (1.48 s) each point's output shows briefly as a small number tag, then fades.
- s1 (7.04 s): on "average" (8.64 s) a flat green line slides in at the mean; on "g" (10.72 s) its label `g_m`. On "squared" (14.48 s) a thin vertical gap runs from each point to the line, and each gap's square drops as a short bar into a column at the right. On "variance" (16.64 s) the column's bars even out to their average height; on "2.03." (20.40 s) `E_m = 2.03`.
- s2 (22.24 s): **the device: a sliding cut that drags two mean lines and traces its own error curve.** On "every" (23.44 s) a vertical cut enters at the left and steps right through the candidates. On "own" (25.68 s) the single line breaks into two, one mean line on each side of the cut, shifting as the cut moves; on "squared" (27.20 s) a curve of the error after the split (computed) traces beneath, one dot per candidate.
- On "smallest" (31.76 s) the cut runs back to the curve's lowest dot; on "2.99," (33.84 s) it locks at x = 2.99, and on "0.59." (36.40 s) the chip `0.59`.

**S4.2: How far to split**
- Stop splitting when `E_m < θ_r`. Each leaf stores its average, so the tree draws a staircase: piecewise constant, jumping at the leaf boundaries.
- Computed fits: θ_r = 0.5, four leaves, a rough outline; 0.2, five, a dip around six appears; 0.05, eight, chasing small wiggles in single points.
- Smaller thresholds give bigger trees and a closer fit to the training data, until they start fitting the noise.

*Voiceover (recorded, F18, 35.3 s; cues s1 13.84 · s2 18.48 · s3 22.88):*
> Stop splitting a node when its error E m falls below a threshold, theta r. Then each leaf stores its average, and the tree draws a staircase: piecewise constant, with jumps at the leaf boundaries. {s1} With theta r at 0.5, four leaves, a rough outline. {s2} At 0.2, five: a dip around six appears. {s3} At 0.05, eight leaves, chasing small wiggles in individual points. Smaller thresholds give bigger trees and a closer fit to the training data, until they start fitting the noise.

*Animation, slide S4-2 · How far to split*
- The regression strip. On "theta" (4.64 s) the rule `stop when E_m < θ_r`. On "staircase:" (9.12 s) one flat green step at the mean; on "jumps" (11.76 s) faint ticks on the x axis where the jumps will come.
- **The device: steps that break in place.** s1 (13.84 s): on "0.5," (14.88 s) the single step breaks at 0.92, 2.99 and 7.08 and each piece slides up or down to its own average; a small tree at the right grows the same nodes. On "four" (16.32 s) the tally `θ_r = 0.5 · 4 leaves`.
- s2 (18.48 s): on "0.2," (18.72 s) the step over 2.99–7.08 breaks at 5.60; on "dip" (20.96 s) its right piece sinks to 0.69: the dip around six. Tally `0.2 · 5`.
- s3 (22.88 s): on "0.05," (23.12 s) three more breaks, at 3.65, 6.36 and 6.47; on "eight" (24.72 s) tally `0.05 · 8`; on "wiggles" (26.56 s) the narrow 6.36–6.47 step, holding one point at 1.17, is outlined. On "noise." (34.56 s) caption *closer fit, until it fits the noise*.

**S4.3: Pause: a leaf's value and error**
- Four outputs reach a node: 1, 2, 3 and 6. What does the node predict, and what is its error E_m?
- *Pause beat 2.*
- *After the pause:* their mean, 12 / 4 = 3. The squared differences from 3 are 4, 1, 0 and 9; their average, 14 / 4, is 3.5.

*Voiceover (recorded, F19, 26.8 s; cues s1 13.87; pause 9.87–13.87 s):*
> Your turn. Four outputs reach a node: one, two, three and six. What does the node predict, and what's its error, E m? `<gap 4>` {s1} It predicts their mean: twelve over four, three. The squared differences from three are four, one, zero and nine. Their average, fourteen over four, is 3.5.

*Animation, slide S4-3 · Pause: a leaf's value and error*
- **The device: unit tiles that level out.** Each output is a column of unit tiles (*for example*), built as it is said: on "one," (3.36 s) a column of 1, on "two," (4.08 s) 2, on "three" (4.64 s) 3, on "six." (5.20 s) 6. On "predict," (7.24 s) `g_m = ?`; on "error," (8.48 s) `E_m = ?`. All in place by "m?" (9.44 s).
- **During the countdown** (9.87–13.87 s): only the ring moves.
- s1 (13.87 s): on "mean:" (14.87 s) tiles slide off the 6-column onto the shorter ones until all four stand 3 high; on "twelve" (15.55 s) `12 / 4`; on "three." (16.99 s) `g_m = 3`.
- On "squared" (18.03 s) the original heights come back as faint outlines, with the gap to 3 marked under each; the squared gaps print as they are said: on "four," (20.11 s) `4`, on "one," (20.75 s) `1`, on "zero" (21.55 s) `0`, on "nine." (22.47 s) `9`. On "fourteen" (23.99 s) `14 / 4`; on "3.5." (25.59 s) `E_m = 3.5`.

**S4.4: Other leaves**
- If the outputs are noisy, use the median in each leaf: one wild value can't drag it.
- Or measure the worst error at a node, the largest gap between any output and its leaf's value, `max_t |r^t − g_m|`. Stop when that is small, and no training point is off by more than the threshold.
- Or fit a straight line in each leaf, `g_m(x) = w_mᵀx + w_m0`: each leaf follows the trend, so the tree needs fewer leaves, at the cost of more computing per leaf.

*Voiceover (recorded, F20, 34.5 s; cues s1 9.04 · s2 22.72):*
> Variations are easy. If the outputs are noisy, use the median instead of the mean in each leaf: one wild value can't drag it. {s1} Instead of the mean squared error, you can measure the worst error at a node, the largest gap between any output and its leaf's value. Stop when that's small, and you guarantee no training point is off by more than the threshold. {s2} Or, instead of a constant in each leaf, fit a straight line to the points that land there. Each leaf then follows the trend, so the tree needs fewer leaves, at the cost of more computing in each one.

*Animation, slide S4-4 · Other leaves*
- One leaf's outputs, 1.1, 1.3, 1.4 and 1.6 (*for example*), on a vertical scale, with a mean mark and a median mark, both at 1.35. On "wild" (6.96 s) a fifth output lands far above at 6.0; on "drag" (8.08 s) the mean mark is hauled up toward it, to 2.28, on a stretching line, while the median mark moves only to 1.4.
- s1 (9.04 s): on "worst" (11.84 s) a second leaf (*for example*) with its flat value; the largest gap between a point and the value is measured by a double-headed arrow, and on "largest" (13.60 s) it is labelled `max_t |r^t − g_m|`. On "guarantee" (18.88 s) a band of ±θ around the leaf value appears and every point sits inside it; on "threshold." (21.44 s) caption *no training point off by more than θ*.
- s2 (22.72 s): **the device: flat steps that tilt.** On "constant" (23.76 s) a four-step flat fit over a rising cloud (*illustration*). On "straight" (25.60 s) the steps hinge and tilt, each to the slope of its points; on "trend," (29.52 s) neighbouring tilted steps that line up merge, and on "fewer" (31.12 s) the tally reads `4 → 2 leaves`. On "computing" (33.24 s) each sloped leaf takes a small `w_mᵀx + w_m0` tag.

## S5. Pruning (~2.1 min) *[§9.3, pp. 301–302]*

**S5.1: Prepruning**
- Another way to stop: don't split a node that holds too few training instances, say fewer than 5 % of the training set, however impure it is.
- A decision based on so few points mostly reflects chance: it adds variance and hurts on new data.
- Stopping the tree before it is full like this is called prepruning.

*Voiceover (recorded, F21, 24.1 s; cues s1 20.24):*
> Thresholds on impurity are one way to stop. Another: don't split a node that holds too few training instances, say fewer than five percent of the training set, however impure it is. Any decision based on so few points mostly reflects chance: it adds variance, and hurts on new data. {s1} Stopping the tree before it's full like this is called prepruning.

*Animation, slide S5-1 · Prepruning*
- A tree growing on 200 training letters (*illustration*). **The device: a parcel scale with a minimum line.** On "Another:" (3.28 s) a small scale sets beside the tree, its reading column marked with a line at `5 % = 10 letters`. On "few" (6.32 s) one deep node's 3 letters slide onto its platform; on "five" (8.96 s) the column rises and stops well short of the line: `3 of 200 = 1.5 %`.
- On "impure" (11.28 s) the 3 letters are mixed, ● ■ ●, and still the node is not split: a tag *too light to split*.
- On "chance:" (16.08 s) the split it might have made shows faintly and jumps between two different places (*illustration*): with three points, where the cut lands is chance. On "variance," (17.52 s) caption *adds variance*.
- s1 (20.24 s): on "prepruning." (23.12 s) the word sets under the tree: *prepruning: stop before the tree is full*.

**S5.2: Postpruning**
- Works better in practice: grow the tree all the way, then cut back. First set aside part of the labelled data as a pruning set, never used for growing. Here the full tree has 13 leaves and hugs every training point; the hollow circles are the pruning set.
- Bottom up, for each subtree: would a single leaf, the average of the training points it covers, do any worse on the pruning set? The subtree below the cut at 6.36 has squared error 4.54 on its 4 pruning points; a single leaf scores 4.20. Not worse, so it goes.
- After every check, 6 leaves remain, and the pruning-set error falls from 7.42 to 6.16.

*Voiceover (recorded, F22, 51.0 s; cues s1 20.16 · s2 43.20):*
> The other way works better in practice: postpruning. Grow the tree all the way, then cut back. First set aside part of the labelled data as a pruning set, never used for growing. Here, the full tree has thirteen leaves and hugs every training point. The hollow circles are the pruning set. {s1} Now go bottom up. For each subtree, ask: would a single leaf, the average of the training points it covers, do any worse on the pruning set? This subtree, below the cut at 6.36, has squared error 4.54 on its four pruning points. A single leaf scores 4.20. Not worse, so the subtree goes. {s2} After every check, six leaves remain, and the error on the pruning set falls from 7.42 to 6.16.

*Animation, slide S5-2 · Postpruning*
- On "Grow" (3.92 s) the 13-leaf staircase (thin, computed) draws across the 20 training points of the regression strip. On "aside" (8.12 s) 12 letters lift out of the labelled pile into a separate tray marked *pruning set*; on "never" (10.96 s) the tray slides to the side, away from the tree. On "thirteen" (14.24 s) the tally `13 leaves`; on "hugs" (15.44 s) the narrow steps flick over the single points they pass through. On "hollow" (17.48 s) the tray tips and its 12 points drop onto the strip as hollow cyan circles.
- s1 (20.16 s): on "bottom" (20.72 s) a highlight starts at the deepest subtrees and climbs, one check at a time (the computed pruning log). On "6.36," (31.60 s) it rests on 5.60 < x ≤ 7.08: the subtree's three small steps and its 4 pruning points, ringed. On "4.54" (34.08 s) the chip `subtree: 4.54`; on "4.20." (38.56 s) a single flat step at 0.69 lays over it, chip `leaf: 4.20`.
- **`roughen-edges`, the video's only one** (on "goes." (42.24 s), about 2.5 s): **the device: the cut-back.** The three small steps tear away as one strip, its edges ragged like torn paper, and fall out of frame; the flat leaf stays.
- s2 (43.20 s): the rest of the checks run quickly. On "six" (44.40 s) the green 6-leaf staircase stands, tally `6 leaves`; on "7.42" (47.84 s) the chip `pruning-set error 7.42`, and on "6.16." (48.72 s) it reads `7.42 → 6.16`.

**S5.3: Pause: prune or keep?**
- On the pruning set, a subtree makes three mistakes. Replaced by a single leaf, the node would also make three. Prune it, or keep it?
- *Pause beat 3.*
- *After the pause:* prune it. The leaf does no worse on data the tree never saw, so the extra questions buy nothing. When the evidence is even, the simpler tree wins.

*Voiceover (recorded, F23, 25.2 s; cues s1 14.84; pause 10.84–14.84 s):*
> Your turn. On the pruning set, a subtree makes three mistakes. Replaced by a single leaf, the node would also make three. Prune it, or keep it? `<gap 4>` {s1} Prune it. The leaf does no worse on data the tree never saw, so the extra questions buy nothing. When the evidence is even, the simpler tree wins.

*Animation, slide S5-3 · Pause: prune or keep?*
- **The device: returned letters as evidence.** A subtree (an oval with two leaves) on the left, a single leaf on the right. On "three" (3.60 s) three returned letters, each marked *wrong*, stack beside the subtree; on "three." (8.32 s) three stack beside the leaf. On "Prune" (9.28 s) the question *Prune it, or keep it?*, set by "it?" (10.48 s).
- **During the countdown** (10.84–14.84 s): only the ring moves.
- s1 (14.84 s): on "no" (16.52 s) the two stacks slide level, side by side: *3 = 3*. On "extra" (19.72 s) the subtree's question lifts off its oval; on "nothing." (21.32 s) it falls away and the subtree folds into a single leaf. On "simpler" (23.68 s) caption *even evidence: the simpler tree wins*.

**S5.4: Before or after**
- Prepruning is faster: it never grows what it will throw away; but it can stop just before a split that would have paid off further down.
- Postpruning costs more, growing the whole tree first, but generally gives more accurate trees, because it judges each subtree after seeing what it leads to.
- The pruning set is its own slice of data, separate from any validation set later used to compare models.

*Voiceover (recorded, F24, 27.0 s; cues s1 19.12):*
> Prepruning is faster: you never grow what you'll throw away. But it can stop just before a split that would have paid off further down. Postpruning costs more, growing the whole tree first, but it generally gives more accurate trees, because it judges each subtree after seeing what it leads to. {s1} One caution: the pruning set is its own slice of data, separate from any validation set you later use to compare models.

*Animation, slide S5-4 · Before or after*
- **The device: two growth lanes.** Left lane *prepruning*: a tree grows and stops early; on "throw" (2.96 s) nothing is cut, because nothing extra grew. On "stop" (4.80 s) one node halts; on "paid" (6.88 s) the split it never made shows dashed beneath it, with a strong split dashed under that (*illustration*): the payoff it never saw.
- On "Postpruning" (9.04 s) right lane: a tree grows; on "whole" (11.20 s) it reaches full size; on "accurate" (14.32 s) its weak subtrees fold back, while the deep split that paid off stays; on "leads" (18.08 s) that kept split outlines green.
- s1 (19.12 s): a bar of all the labelled data. On "own" (21.68 s) one slice is cut from it, *pruning set*; on "validation" (24.48 s) another, *validation set*, the rest *training*. On "compare" (26.16 s) three small model chips sit on the validation slice.

## S6. Outro (~0.6 min)

**S6.1: Ask, split, repeat, cut back**
- The recipe: at each node, try every simple question, keep the one that leaves the purest pieces (entropy or Gini for classes, squared error for numbers), and repeat on each piece. Then stop early or, better, grow fully and prune back against data the tree hasn't seen.
- Every path from the root to a leaf reads as a sentence: if x₁ is at most 4.2, then circle.
- Ask, split, repeat.

*Voiceover (recorded, F25, 34.2 s; cues s1 19.92 · s2 32.00):*
> So that's the recipe. At each node, try every simple question, keep the one that leaves the purest pieces, by entropy or Gini for classes, squared error for numbers, and repeat on each piece. Then stop early, or better, grow fully and prune back against data the tree hasn't seen. {s1} And notice that every path from the root to a leaf reads as a sentence: if x one is at most 4.2, then circle. A tree is a set of rules waiting to be written down. {s2} Ask, split, repeat.

*Animation, slide S6-1 · Ask, split, repeat, cut back*
- On "recipe." (0.88 s) the two-question tree (recurring element 2) sits small at the centre. The recipe sets around it, a card per step as named: on "try" (3.12 s) *try every simple question*; on "keep" (5.16 s) *keep the purest*, with `entropy · Gini` on "entropy" (7.76 s) and `squared error` on "squared" (9.88 s); on "repeat" (11.84 s) *repeat on each piece*; on "prune" (16.96 s) *grow fully, prune back*.
- s1 (19.92 s): **the device: a path read off as an address label.** On "path" (21.04 s) the path root → Yes → ● lights. On "sentence:" (23.64 s) its test and its answer peel off the tree and set in one line on a label: `IF x₁ ≤ 4.2` on "4.2," (25.92 s), `THEN ●` on "circle." (27.52 s). On "rules" (29.92 s) the other two paths print fainter labels beneath: `IF x₁ > 4.2 AND x₂ ≤ 4.55 THEN ●`, `IF x₁ > 4.2 AND x₂ > 4.55 THEN ■`.
- s2 (32.00 s): the title sets a word at a time: *Ask,* at 32.00 s, *split,* on "split," (32.72 s), *repeat.* on "repeat." (33.68 s). No series line, no tease of another video.

---

## Appendix A: Facts and corrections

1. **Data source.** Every number for the running examples was computed by the old outline's `p1data.py` (in an earlier session's scratchpad, not kept in the repo) and is frozen in `part1/storyboard/frames.js` as `DATA` (and in `deck/lib/frames.js`). The Remotion build reads them from there and recomputes nothing by hand.
2. **The 17-point set.** `DATA.cls`: 11 class-0 points (circles) and 6 class-1 points (squares). Root entropy 0.937 (6/17 squares). Best cut on x₁ at 4.2 (halfway between 3.4 and 5.0): left 8 circles, right 3 circles and 6 squares, 9/17 × 0.918 = 0.486. Best on x₂ at 4.55: 7 | 10 (7 circles below; 4 circles and 6 squares above), 10/17 × H(0.4) = 0.571. Within the right branch the best cut on x₂ is 4.55, leaving 3 ● | 6 ■, entropy 0 (`DATA.sweepR2`, 8 candidates).
3. **Entropy values.** H(0.9) = 0.469 (S2.2's "less than half a bit"); H(2/3) = 0.918; H(1/4) = 0.811; H(0.6) = 0.971; H(5/7) = 0.863; H(1/3) = 0.918.
4. **The blind spot (S2.4), an addition.** Parent 400 / 400. A: shares 3/4 and 1/4, weights 1/2 each. B: shares 1/3 (weight 3/4) and 1 (weight 1/4). Misclassification: A 0.25, B 3/4 × 1/3 = 0.25. Gini: A 2 × 3/4 × 1/4 = 0.375, B 3/4 × 4/9 = 0.333. Entropy: A 0.811, B 3/4 × 0.918 = 0.689. The chord picture is exact: each split's weighted average lies on the chord between its two branch points, at the parent's share 1/2 (for B, 3/4 × 1/3 + 1/4 × 1 = 1/2).
5. **S2.5's example** (computed, *for example*): node 6 ● / 4 ■, I = 0.971. Splits: 7 | 3 = (5, 2) | (1, 2), I′ = 0.7 × 0.863 + 0.3 × 0.918 = 0.880; 5 | 5 = (4, 1) | (2, 3), 0.846; 6 | 4 = (5, 1) | (1, 3), 0.714. The drop arrow carries no number (0.971 − 0.714 shows as 0.257 from rounded values, 0.256 unrounded).
6. **Pause 1** (old outline): A = 6/8 × 0.918 + 2/8 × 0 = 0.689; B = 0.811.
7. **"Best split between neighbours of different classes"** (old outline correction 3): true for entropy and Gini (strictly concave); with misclassification error a boundary point is still among the optima but ties are common. The voice says it in an entropy context (S3.1); the screen adds *for entropy*.
8. **NP-completeness** (old outline correction 1): the source cites Quinlan 1986; the result is Hyafil and Rivest (1976). The voice and the screen state the fact with no citation.
9. **S3.4's example** (computed, *for example*): six rows, 3 ● / 3 ■, I = 1.0; two pigeonholes (●●■ | ●■■), 0.918; three (●● | ●■ | ■■), 1/3 × 1 = 0.333; six, 0. The gain-ratio formula's denominator is the split information, −Σ_j (N_mj / N_m) log₂(N_mj / N_m), as in C4.5; the voice describes it ("how evenly the split scatters the data") and the screen shows it without deriving it. The gain ratio is named as one fix (an addition in the old outline; the source says only "methods have been proposed").
10. **Regression set.** `DATA.reg` (20 points, x 0.04–7.96), `DATA.regP` (12 pruning points). Root error 2.028; best cut 2.99 → 0.593 (`DATA.regSweep`, 19 candidates). Trees: θ_r = 0.5 cuts at 2.99, 0.92, 7.08 (4 leaves: 0.76, −1.39, 1.35, 2.42); 0.2 adds 5.60 (5 leaves; 1.91 and 0.69); 0.05 adds 3.65, 6.36, 6.47 (8 leaves). The full tree (`DATA.full`) has 13 leaves; the old outline says it was grown to θ_r = 0.02, the voice says "all the way".
11. **Postpruning** (`DATA.pruneLog`, 12 checks bottom-up). The voiced check: the subtree rooted at the cut 6.36 covers 5.60 < x ≤ 7.08 and has 4 pruning points; subtree squared error 4.542, leaf 4.202 → pruned. Its leaf value is the mean of the 5 training points there, 3.46 / 5 = 0.69. The pruned tree (`DATA.pruned`) has 6 leaves: 0.76, −1.39, 1.32, 2.03, 0.69, 2.42; pruning-set squared error 7.42 → 6.16. The source's own example (a subtree at x < 6.31 replaced by y = 0.9) uses its own data; the video uses its own computed values.
12. **Illustrations in the animations, not from the source.** Each is labelled on screen: the 8-leaf balanced tree (S0-1); the routing slip (S0-2); the mail car and the `1.7` leaf (S1-1); the trimmer and its sheet (S1-2); the 7-, 5- and 3-node trees and the fan of shapes (S1-3); the three trays (S2-1); the ten letters and the telegraph code (S2-2); the 6 ● / 4 ■ node and its tags (S2-5); the area blocks (S2-6); the six-row table and the pigeonhole wall (S3-4); the 9-circle patch and the θ line (S3-5); the unit tiles (S4-3); the leaf outputs 1.1–1.6 and 6.0, the ±θ band and the rising cloud (S4-4); the 200-letter tree and the parcel scale (S5-1); the returned letters (S5-3); the two lanes and the data bar (S5-4).
13. **S4.4's numbers** (*for example*): 1.1, 1.3, 1.4, 1.6 have mean and median 1.35; with 6.0 added the mean is 2.28 and the median 1.4.
14. **Worst-case error.** The source's form is after a split, `max_j max_t |r^t − g_mj|`; the slide shows a single node's `max_t |r^t − g_m|`, which is what the voice describes ("the worst error at a node").

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part1/tools/gen-narr.mjs` (`SPOKEN`: θ → "theta") and `part1/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken | Where |
|---|---|---|
| `x₁ ≤ 4.2` | "x one at most 4.2" | F01, F13, F25 |
| `x₂ ≤ 4.55` | "x two at most 4.55" | F01, F13 |
| `log₂ b`, `log₂ K` | "log two of b", "log two of K" | F01, F07 |
| `f_m(x)` | "f of x" | F03 |
| `x_j > w_m0` | "x j greater than w m zero" | F04 |
| `N_m`, `N_mj / N_m` | "N m", "N m j over N m" | F06, F10, F12, F17 |
| `−p log₂ p − (1 − p) log₂(1 − p)` | "minus p log two p, minus one minus p, log two of one minus p" | F07 |
| `2p(1 − p)` | "two p times one minus p" | F08 |
| 1/2 (as a share) | "fifty fifty" | F07, F08 |
| 0.9 / 0.1 | "ninety to ten" | F07 |
| θ, θ_I | "theta" | F16 |
| θ_r | "theta r" | F18 |
| `g_m`, `E_m` | "g m", "E m" | F17, F18, F19 |
| NP-complete | "NP-complete" | F05 |
| CART, ID3, C4.5 | "CART", "ID3", "C4.5" | F14, F15 |
| 400 | "four hundred" | F09 |
| 0.333, 0.375, 0.689, 0.811, 0.918, 0.937, 0.486, 0.571 | read as written | F09, F11, F12, F13 |

## Appendix C: Build plan for Remotion

A Remotion project in `products/split-by-split/part1/video/`, from `products/verified-rust/kit/remotion`, with the recorded audio instead of new TTS:
1. **Copy the kit.** `package.json`, `package-lock.json`, `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`), `public/` and `src/` except `src/scenes` (the kit's `new-video.mjs` does this, but its paths assume `products/verified-rust/partN`; run an adapted copy with the part folder as an argument, or copy by hand). Drop the Verus-specific `verus.tsx`. Swap the palette in `src/kit.tsx` to this series': ground `#16181d`, ink `#ebe7e0`, dim `#8b919c`, hairline `#343a46`, blue `#6aa9ff` (●), gold `#ffbf5e` (■), lilac `#b39dff` (nodes, cuts, entropy), cyan `#5fd3e0` (Gini, x₂, pruning points), green `#5fd99a` (leaves, fits), red `#ff6b6b`, slate `#9aa3b5`. Write a `motifs.tsx` for the recurring elements: the seventeen letters and their plane, the tree glyphs (oval node, square leaf, Yes/No edge) and the two-question tree, the regression strip with its staircase (from a `DATA` tree), and the countdown ring.
2. **Audio.** Copy `part1/deck/audio/F01.mp3 … F25.mp3` unchanged into `video/public/audio/`; the countdown's tick and chime from `part1/deck/sfx`.
3. **Timing.** Build `video/src/timing.json` from the 25 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene its `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F25`; scene length is the audio duration plus a 0.3 s tail, about 0.6 s between one voice's end and the next one's start, no end holds. Each animation step is keyed by its cue (`s2`) or by a recorded time key like `'9.84s'` for the quoted word (a helper `at('wrong', 9.84)` finds the word in `words` and checks it is within 0.35 s).
4. **Data.** Read `DATA` from `part1/storyboard/frames.js` (stubbing `SB_DRAW` as above) into `src/data.json`; every point, curve, tree and pruning check on screen comes from there or from the worked examples in Appendix A, recomputed in a small script, not typed.
5. **Pauses.** F11, F19 and F23 each have one 4.0 s gap (at 25.16, 9.87 and 10.84 s). The ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is placed in the top-right corner.
6. **Heavy effects** (`@remotion/effects/<name>`, on our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `halftone` (S2-1), `lines` (S3-1), `tile` (S3-4), `zigzag` (S3-5), `roughen-edges` (S5-2). **Parameters are unchecked:** read each `.d.ts` before use. `lines` is a generated pattern and will probably replace its input rather than draw over it, so render it on its own layer masked to the axis strip. `tile` repeats its whole input, so feed it the single pigeonhole only. `halftone` should be applied to the three swatches alone, not to the text. `zigzag` and `roughen-edges` go on small layers (the tiny box; the torn strip). Test each on a full-size still first.
7. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, top-right clear under the ring, every number matching Appendix A); then render to `out/ask-split-repeat.mp4` (1920×1080). Expected length about 15:02.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build deviations (recorded at build time, 2026-12-09):**
- **Effects.** `halftone` (F06, 16.32–19.36 s), `zigzag` (F16, from 9.84 s for 36 frames) and `roughen-edges` (F22, from 42.24 s for 75 frames, the torn strip falls and fades inside a clip above y 1010) run as planned. `lines` (F12) and `tile` (F15) run about 4.3 s each as effects (F12 from 1.84 s; F15 from 12.0 s) and then hand over to an identical plain SVG / DOM drawing until the outline's later steps, so the effect lists are empty outside those windows. `tile` mirrors alternate tiles, so the pigeonhole fed to it is drawn symmetric.
- **Pauses.** `public/sfx` has no chime, so the countdowns have ticks only.
- **Numbers.** The S2-5 6 | 4 split shows 0.715 (computed 0.71452), not 0.714. The pruning-set errors 7.42 and 6.16 come from re-running `src/p1data.py` (`video/tools/p1err.py` → `tools/p1err.json`); all data is written by `video/tools/data.mjs`.
- **F22 climb.** When the 6.36 subtree is checked it has two steps (5.60–6.36 at 0.49 and 6.36–7.08 at about 0.83), not three, because the 6.47 check (earlier in the pruning log) has already pruned; the earlier prunes merge visibly during the climb, and the torn strip carries those two steps. Each check shows a small *prune* / *keep* tag.
- **F08.** The probe at 15.76 s visits 1/2, then 1, then 0.
- **F15.** The table's rows and colours (● ● ■ ● ■ ■; red, red, green, blue, blue, green) are this build's example (*for example*).
- **Small additions on screen:** F05 *smaller is better*; F10 *smallest: pick this one*; F13 *6 ■ and 3 ● still mixed*; F17 a short line under the root error (*each side gets its own average…*); F18 the 6.36–6.47 step is labelled *one point, 1.17*; F21 *where would the cut land?* under the jumping split and a *a parcel scale* label; F22 *not worse: the subtree goes*; F23 a *prune it* chip after the pause; F24 *weak subtree folded back* and *grow it all, then judge each subtree*. F25's header reads *The recipe*; the title words come at the end as planned.
- **F20.** The worst-error leaf (six points) and the rising cloud (sixteen points) are made up for the video and labelled *for example* / *illustration*; their fits (two-leaf lines) are computed.

## Appendix D: Decisions

- **Title.** *Ask, Split, Repeat*, the old deck's title, kept: the voice says it in F02 and F25.
- **Recorded lines that lean on outside material,** left as recorded (the voiceover is fixed); nothing on screen follows them:
  - F03: "so, like nearest neighbours, it's a nonparametric method." Compares with a method the video does not teach (the source's chapter 8). It names no video; the screen shows only *nonparametric*.
  - F16: "Later steps, like weighing the cost of mistakes, can use them." Points at material outside the video (risk). The screen shows only the stored proportions.
  - F25: "A tree is a set of rules waiting to be written down." A light tease of rule extraction. The screen shows the three paths of this video's own tree as rules, nothing more.
  - F08: "as you'll see next, not always" points at the next frame of this video; fine.
  - No recorded line names a person, the book, a chapter or another video.
- **On screen versus the old reveal.js deck:**
  - No author names: the old storyboard's "CART (Breiman et al.), ID3 and C4.5 (Quinlan)" becomes the three algorithm names alone (S3-3).
  - The blind-spot frame (S2.4) was a count-pill table; it is now chords under the three curves, which shows why the tent ties and the curved measures don't. The numbers are the same.
  - S2.5, S3.4 and S4.4 get small computed examples (*for example*) where the old deck had symbols or sketches.
  - The pause-1 answer is shown as areas (width × height) rather than a line of arithmetic; the arithmetic is still on screen.
  - S3.2 ends by returning the tree to its opening place, a named callback, instead of a caption.
  - Impurity is written `I` rather than the old outline's `ℐ` (font coverage unchecked).
  - Leaves are square boxes throughout; the post-office objects (trays, bundles, pigeonholes) appear only on the slides that name them, so the tree glyphs stay readable.
- **Effects and meanings.** `halftone` is the one place a share is shown as a tone; `zigzag` is the one fault beat (the tree that learned the noise answering wrong); `roughen-edges` is the one tear (the pruned subtree). All five effects were allotted to this video and have appeared in earlier outlines (ledger in `REMOTION_GUIDE.md` §11: `lines` in *Ask the Neighbours*, *Only What Fits* and *Verified Rust 2*; `tile` in *Not a Computer* and *Verified Rust 2*; `zigzag` in *Verified Rust 2* and *Types From Types*; `halftone` in *One Way In*, *Two-Thirds Sure* and *Sketches Are Cheap*; `roughenEdges` in *Measured in Ellipses* and *Verified Rust 9*). The meanings here are this video's own. The nearest is `roughen-edges`, which tore holes in a table in *Measured in Ellipses*; here it tears a pruned subtree away, kept because cutting back is that slide's whole idea.
- **Camera.** Two moves only: the push-in and pull-back in S3-2. Everything else is still.

## Appendix E: Coverage

| Frame | Slide | Old beat (CH `OUTLINE.md`, Part 1) | Source | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 1.1 Cold open | §9.1, Fig. 9.1, log₂ b | 291–292 |
| F02 | S0.2 | 1.2 Title | — | — |
| F03 | S1.1 | 1.3 Anatomy | §9.1 | 290–292 |
| F04 | S1.2 | 1.4 Univariate splits | §9.2 | 292–293 |
| F05 | S1.3 | 1.5 Greedy growth | §9.2 | 293 |
| F06 | S2.1 | 1.6 Impurity | §9.2.1 | 293–294 |
| F07 | S2.2 | 1.7 Entropy | §9.2.1, eq. 9.3, Fig. 9.2 | 294–295 |
| F08 | S2.3 | 1.8 Three measures | §9.2.1 | 295–296 |
| F09 | S2.4 | 1.9 Blind spot (addition) | illustrates §9.2.1 | 296 |
| F10 | S2.5 | 1.10 Impurity after a split | §9.2.1, eq. 9.8 | 296, 298 |
| F11 | S2.6 | 1.11 Pause 1 | §9.2.1 | 296 |
| F12 | S3.1 | 1.12 Where to cut a number | §9.2.1 | 296–297 |
| F13 | S3.2 | 1.13 Growing the tree | §9.2.1, Fig. 9.1 | 291, 297 |
| F14 | S3.3 | 1.14 The algorithm | §9.2.1, Fig. 9.3 | 297–298 |
| F15 | S3.4 | 1.15 The many-values trap | §9.2.1 (gain ratio named: addition) | 298 |
| F16 | S3.5 | 1.16 Noise and stopping | §9.2.1 | 298–299 |
| F17 | S4.1 | 1.17 Regression trees | §9.2.2, eqs. 9.10, 9.14 | 299–300 |
| F18 | S4.2 | 1.18 The threshold θ_r | §9.2.2, Figs. 9.4–9.5 | 299–303 |
| F19 | S4.3 | 1.19 Pause 2 | §9.2.2 | 299 |
| F20 | S4.4 | 1.20 Other leaves | §9.2.2 | 299–301 |
| F21 | S5.1 | 1.21 Prepruning | §9.3 | 301 |
| F22 | S5.2 | 1.22 Postpruning | §9.3 | 301–302 |
| F23 | S5.3 | 1.23 Pause 3 | §9.3 | 301–302 |
| F24 | S5.4 | 1.24 Pre vs post | §9.3 | 302 |
| F25 | S6.1 | 1.25 Outro | — | — |

Not used, as in the old outline: the misclassification error generalised to minimum risk (exercise 1); the remark that only ratios need be stored at a leaf; the regressogram comparison; the exercises and references.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the seventeen letters, the two-question tree, the regression strip, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | sorting-frame dividers sliding into the plane; a balanced tree's leaves dimming by halves | — |
| S0-2 | an inter-office routing slip, its three lines filled in by pen | — |
| S1-1 | mail-rail points switching a letter car down the selected branches; leaves opening into regions | — |
| S1-2 | a guillotine trimmer cutting the plane only straight across | — |
| S1-3 | a fan of tree shapes outgrowing the screen; one-way flaps latching behind each choice | — |
| S2-1 | three trays' shares printed as halftone swatches | `halftone` |
| S2-2 | a telegraph key and its tape: bits per letter tracking the entropy curve | — |
| S2-3 | one probe with three riders on the three curves | — |
| S2-4 | chords under the curves: the tent's straight side ties, the bowl pulls B down (callback S2-3) | — |
| S2-5 | every letter tagged with its branch's impurity; the tags averaged | — |
| S2-6 | blocks whose width is a share and height an entropy; area = score | — |
| S3-1 | ruled lines for every threshold collapsing to halfway ticks; ticks dropping dots into curves | `lines` |
| S3-2 | pure bundles wrapped in a paper mail band; push-in on the impure side (callback S0-1) | — |
| S3-3 | recursion as envelopes inside envelopes | — |
| S3-4 | a pigeonhole wall, one letter per row number, without end | `tile` |
| S3-5 | the box round a mislabelled letter shuddering at a wrong answer; a θ line over node impurities | `zigzag` |
| S4-1 | squared gaps dropping into a column; a sliding cut dragging two mean lines and tracing its error curve | — |
| S4-2 | staircase steps breaking in place as θ_r falls | — |
| S4-3 | unit tiles levelling to the mean | — |
| S4-4 | a mean hauled by a wild value while the median holds; a ±θ band; flat steps tilting into lines | — |
| S5-1 | a parcel scale whose reading stops short of the 5 % line | — |
| S5-2 | the pruning set lifted into a tray; one subtree torn from the staircase | `roughen-edges` |
| S5-3 | returned letters stacked as evidence; a question lifting off a subtree | — |
| S5-4 | two growth lanes (stop early vs. grow and fold back); the data bar sliced three ways | — |
| S6-1 | the recipe cards round the tree; a path peeled off as an address label | — |
