# Split by Split *(series working title)*
### A two-part series on decision trees: growing them, pruning them, reading them as rules, and bending their splits

*An outline for presentations of Chapter 9, "Decision Trees", of Ethem Alpaydın, *Introduction to Machine Learning*, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`, PDF pages 290–321, sections 9.1–9.6 and the Notes; exercises and references skipped). The chapter splits into two videos of about 14 minutes. Each one stands alone.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style, drawn with the vector kit (planes, points, cards), plus a small tree-drawing helper (oval decision nodes, square leaves, Yes/No edges).

- **Standalone.** No video says "the book", "chapter", "section", "figure", "exercise", "part N" or "video N". Each opens on its own question and closes on its own takeaway. The second video recaps the one idea it needs (a tree is a sequence of yes/no questions ending in a leaf) in a sentence.
- **Real numbers on screen.** Every tree, impurity, error and split on screen is computed by `scratchpad/dt/p1data.py` and `p2data.py` on small datasets made for the video: a 17-point two-class set, a 20-point one-dimensional regression set with a 12-point pruning set, a 2-D set for rule covering, and a diagonal-boundary set for oblique splits. Where the video's numbers differ from the source's (which uses its own data), the video uses its own computed values.
- **Notation.** p for a class proportion, N_m for the count reaching node m, ℐ (said "impurity") for impurity, E_m for a regression node's error, θ (said "theta") for a stopping threshold. Spoken before it appears.
- **Mono rules:** ⇒ (never ⟹); 1/2 (never ½); ≤ and > as in the source.

---

## 0. Production frame

| | |
|---|---|
| **Audience** | Someone who knows what classification and regression are and what overfitting means, has met logarithms and averages, and has not built a tree. |
| **Series thesis** | A decision tree is a sequence of simple questions that carves the input space into boxes, each with its own answer. It is grown greedily, one split at a time, by picking the question that makes the pieces purest; it is kept honest by stopping early or pruning back. Every path is a readable IF-THEN rule, and rules can also be learned directly, one at a time. Splits can be made more flexible (oblique, curved), at a price in data and interpretability. |
| **Runtime** | ≈ 28 min in two parts: 1 ≈ 14 min (≈ 25 frames), 2 ≈ 14 min (≈ 24 frames). |
| **Pause beats** | 6 in all, 4 s each (ring + chime), 3 per part. |

---

## Part 1 · *Ask, Split, Repeat*: growing classification and regression trees, and pruning them (9.1–9.3)

**Thesis:** at each node, try every simple question, keep the one that leaves the purest pieces, and recurse; for numbers, "purest" means smallest squared error. Then stop early or prune back, because a tree grown to purity memorises noise.

1. **Cold open: three questions.** 17 points, two classes. Two yes/no questions put every point in a box with only one class. The tree beside it. With b leaves and binary questions, the best case reaches a leaf in log₂ b steps.
2. **Title.** Ask, Split, Repeat.
3. **Anatomy** (9.1). Decision nodes hold a test f_m(x); branches are its outcomes; leaves hold the answer (a class, or a number). Leaves are boxes in input space. Nonparametric: the tree's shape is not fixed in advance; it grows with the problem.
4. **Univariate splits** (9.2). Numeric input: x_j > w_m0, a binary split, cut perpendicular to one axis. Discrete input with n values: an n-way split. Successive cuts are orthogonal, so leaves are axis-aligned boxes.
5. **Greedy growth.** Many trees fit the training data; the smallest is the goal, but finding it is NP-complete, so grow greedily: best split now, never look back.
6. **Impurity** (9.2.1). p_m^i = N_m^i / N_m. A node is pure when every p is 0 or 1.
7. **Entropy.** ℐ_m = −Σ p log₂ p: the average bits needed to say which class. 0 when pure; 1 bit at 50/50; at most log₂ K. Curve.
8. **Three measures.** Entropy, Gini 2p(1 − p), misclassification error 1 − max(p, 1 − p), on one plot; the three properties (largest at 1/2, zero at the ends, rising then falling). The three usually pick the same splits.
9. **Where misclassification error goes blind.** Parent 400/400. Split A: 300/100 | 100/300. Split B: 200/400 | 200/0. Misclassification error 0.25 for both; Gini 0.375 vs 0.333; entropy 0.811 vs 0.689. Entropy and Gini prefer B, which has a pure child. *(Addition: illustrates why the smooth measures are used to grow.)*
10. **Impurity after a split.** ℐ′_m = Σ_j (N_mj / N_m) ℐ_mj: weight each branch by its share.
11. **Pause 1:** a node with 4 and 4. Split A: (4, 2) | (0, 2). Split B: (3, 1) | (1, 3). Which leaves less entropy? *A: 6/8 × 0.918 = 0.689, against 0.811 for B: the lopsided split with a pure branch wins.*
12. **Where to cut a number.** Only N_m − 1 candidate thresholds matter, halfway between neighbours; the best lies between neighbours of different classes. The split-entropy curve along each axis, computed: root entropy 0.937; best on x₁ at 4.2 gives 0.486; best on x₂ at 4.55 gives 0.571.
13. **Growing the tree.** Split on x₁ ≤ 4.2: left pure (8 circles). Right (6 squares, 3 circles, entropy 0.918): split on x₂ ≤ 4.55, both pure. Stop.
14. **The algorithm.** GenerateTree / SplitAttribute in plain steps.
15. **The many-values trap.** An ID column gives every branch one instance: zero entropy, useless. Penalise the branching factor (the gain ratio of C4.5 is one such fix). *(Addition: the fix is named.)*
16. **Noise and stopping.** A mislabelled point grows a branch of its own. Stop when ℐ < θ_ℐ; θ is the complexity knob (small: big, high-variance trees; large: small, biased ones). Leaves store class proportions, not just a label.
17. **Regression trees** (9.2.2). Leaf value g_m = mean of the outputs reaching it; node error E_m = mean squared error = the variance there. Pick the split that minimises the weighted error after the split. Computed on the 20-point set: root error 2.03; best cut at x = 2.99 brings it to 0.59.
18. **The threshold θ_r.** Stop splitting when E_m < θ_r. Fits for θ_r = 0.5, 0.2, 0.05: 4, 5 and 8 leaves, a staircase that hugs the data more and more.
19. **Pause 2:** a node holds outputs 1, 2, 3 and 6. What does it predict, and what is E_m? *The mean, 3; E_m = (4 + 1 + 0 + 9)/4 = 3.5.*
20. **Other leaves.** Median when noisy; worst-case error to bound every residual; a linear fit wᵀx + w₀ in each leaf, which gives smaller trees at more cost per leaf.
21. **Prepruning** (9.3). Don't split a node that holds fewer than, say, 5 % of the data.
22. **Postpruning.** Grow to purity, then set aside a pruning set (not the validation set). Bottom-up, replace a subtree by a leaf if the leaf does no worse on the pruning set. Computed: full tree 13 leaves; pruned 6 leaves; pruning-set squared error 7.42 → 6.16. One decision shown: the subtree below x ≤ 6.36 (4 pruning points): subtree 4.54, leaf 4.20 → prune.
23. **Pause 3:** a subtree makes 3 mistakes on the pruning set; the single leaf would also make 3. Prune? *Yes: no worse, and simpler.*
24. **Pre vs post.** Prepruning is faster; postpruning usually gives more accurate trees.
25. **Outro.** Ask the purest question, split, repeat, then cut back. Tease: every path is a sentence.

## Part 2 · *Branches Into Rules*: rules from trees, rules learned directly, and multivariate trees (9.4–9.6, Notes)

**Thesis:** a path from root to leaf is a conjunction of tests, so a tree is a rule base; rules can also be grown one at a time (sequential covering, Ripper); and a node can test a weighted sum, a quadratic or a sphere instead of one input, which cuts the tree size but costs data and readability.

1. **Cold open: read a path aloud.** A small tree predicting a renewal rate on 200 made-up customers (months as a customer, support calls, plan type). Root months > 18.5; Yes → plan A 0.77 · B 0.72 · C 0.48; No → calls > 2.5: 0.29, else 0.54 (computed). Two paths read out as sentences.
2. **Title.** Branches Into Rules.
3. **Trees pick their own features** (9.4). Inputs never used drop out; those near the root matter most; use the tree to choose inputs for another learner.
4. **Paths to rules.** IF months > 18.5 AND plan = A THEN y = 0.77, and so on: a rule base of five rules. Rule support, computed: 39, 54, 29, 28, 50 of 200 (0.195 · 0.27 · 0.145 · 0.14 · 0.25), adding to 1 because a tree's paths partition the data.
5. **One class, several leaves.** OR them: from the first-video tree, IF x₁ ≤ 4.2 OR (x₁ > 4.2 AND x₂ ≤ 4.55) THEN circle.
6. **Pruning a rule.** Drop a condition from one rule alone: plan A renews at 0.77 (39 customers, > 18.5 months) and 0.68 (25, ≤ 18.5), so IF plan = A THEN y = 0.73 (all 64). Afterwards the rules may overlap (a 10-month plan-A customer with 4 calls matches R1′ and R4) and no longer form a tree.
7. **Learning rules directly** (9.5). Sequential covering: grow one rule, add it, remove what it covers, repeat. Outer loop over rules, inner loop over conditions; depth-first, one path at a time, vs the tree's breadth-first growth.
8. **Covering, computed.** 70 points, 20 positive in two patches. Rule 1 (by Foil's gain): x₁ ≤ 4.43 AND x₂ > 5.73 AND x₁ > 0.77, covers 14 positives, 0 negatives; removed; rule 2: x₂ ≤ 2.82 AND x₁ > 5.93 AND x₁ ≤ 9.13 AND x₂ > 1.0 covers the last 6. Anything uncovered is negative.
9. **Choosing a condition: Foil's gain.** Gain = s · (log₂ N′₊/N′ − log₂ N₊/N): the bits saved per positive, times the positives kept. Rule 1's steps: 70/20 → 32/14 (8.61) → 17/14 (12.78) → 14/14 (3.92).
10. **Pause 1:** a rule covers 16 examples, 8 positive. Condition A leaves 4 of 4 positive; condition B leaves 6 of 8. Which does the gain prefer? *A: 4 × (0 − (−1)) = 4.0; B: 6 × (log₂ 0.75 + 1) = 3.51.*
11. **Grow, then prune.** Add conditions until no negatives are covered; then delete final conditions to maximise (p − n)/(p + n) on a pruning set: a third of the data, the other two thirds for growing.
12. **Pause 2:** rule A: 6 right, 2 wrong on the pruning set; drop its last condition and it covers 10 right, 2 wrong. Keep or drop? *Drop: (6 − 2)/8 = 0.5 against (10 − 2)/12 = 0.67.*
13. **When to stop: description length.** Stop adding rules once the rule base's description length is more than 64 bits above the best so far; then try removing rules in reverse order; then optimise each rule twice (a replacement grown from scratch, a revision grown from the rule; keep the shortest).
14. **Many classes.** Order classes from rarest to most common; learn rules for each against all later ones; the most common class is the default. Cost about N log² N.
15. **First-order rules.** Variables and predicates: IF Father(y, x) AND Female(y) THEN Daughter(x, y), read with its argument order stated; learning such rules is inductive logic programming (Foil). *(Clarification: the argument order follows a convention in which Father(y, x) means "x is the father of y"; the video says which reading it uses.)*
16. **Multivariate nodes** (9.6). wᵀx + w₀ > 0: any orientation. Computed on 100 points split by x₂ = x₁ + 0.3: the univariate tree grown to purity needs 8 questions and 9 leaves (a staircase); one linear node, x₂ − x₁ − 0.3 > 0, makes 0 errors.
17. **The search cost.** Univariate: d (N_m − 1) candidate cuts, so exhaustive search is easy. Linear: up to 2^d · C(N_m, d) distinct hyperplanes, so heuristics instead (CART's weight-by-weight tuning, OC1, LDA on two class groups).
18. **Pause 3:** 5 inputs, 100 points at a node: how many univariate candidate cuts? *5 × 99 = 495.*
19. **Curved nodes.** Quadratic xᵀWx + wᵀx + w₀ > 0; sphere ‖x − c‖ ≤ α; an MLP as a node.
20. **The trade-off.** Complex nodes: fewer nodes, harder to read, overfit deep in the tree where data is scarce; a single complex root node is no longer a tree. Omnivariate trees choose the node type per node by a statistical test: complex near the root, simple near the leaves.
21. **Trees among other methods** (Notes). Bins of varying size chosen with the labels; quick lookup; small memory; a class may have several disjoint descriptions; discriminant-based, not density-based. Mixed numeric and discrete inputs need no conversion. Use a tree as the benchmark.
22. **Two extensions.** Soft trees take every branch with a probability and average the leaves; forests average many trees grown on random subsets.
23. **Outro.** Paths are rules; rules can be grown directly; splits can bend. Branches Into Rules.

---

## Corrections and clarifications

1. **Attribution of NP-completeness.** The source cites Quinlan 1986 for "finding the smallest tree is NP-complete"; the result is Hyafil and Rivest (1976). The video states the fact without a citation.
2. **Father/Daughter rule.** IF Father(y, x) AND Female(y) THEN Daughter(x, y) is correct only under the convention that Father(y, x) means "x is y's father" (and Daughter(x, y) "y is x's daughter"); read in the natural order ("y is the father of x") it says a female father has a daughter. The video uses Father(x, y) = "x is the father of y" and writes IF Father(x, y) AND Female(y) THEN Daughter(y, x).
3. **"Best split between adjacent points of different classes".** True for entropy and Gini (strictly concave impurities); with misclassification error a boundary point is still among the optima but ties are common. The video says it for entropy.
4. **Ripper's cost** is O(N log² N) (the PDF's text extraction shows "log2 N", but the printed page has log²).
5. **Demonstrations, not runs of Ripper.** The covering example grows each rule by Foil's gain until it covers no negatives and skips the pruning step (the set is noise-free); the description-length curve in "When to stop adding rules" is a labelled illustration, not computed. The oblique node in "A slanted question" is the boundary that generated the data (LDA on the same points makes 2 errors).

## Open choices

- Titles (alternatives: *Twenty Questions, Learned*; *Rules From Roots*).
- Whether to keep the misclassification blind-spot frame (an addition) or fold it into the three-measures frame.
- Whether the first-order rules frame should stay (it is the least connected to the rest).
