# The Widest Margin
### Kernel machines in three parts: the linear support vector machine (Part 1, *The Widest Margin*), kernels (Part 2, *Similar Enough*), and the same recipe used for regression, ranking, outliers, distances and dimensionality reduction (Part 3, *One Recipe, Five Jobs*)
*An explainer for Chapter 14, "Kernel Machines", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 514–561, with content on pp. 514–557 (`material/intro-ML.pdf`). The text layer drops every equation, so equations 14.1–14.66, Figures 14.1–14.12 and the exercise solutions were read from the page images. Every number below was checked by script (`scratchpad/ml14/check.py`, Appendix A).*

**Why this chapter now.** The user's course numbers this chapter 13; in the 4th edition it's 14. Their test covers linear and kernel support vector machines in the style of Quiz 5 (`material/Quiz5.pdf`): find the closest points of the two convex hulls, name the support vectors, find **w** and b scaled to ±1 on them, write **w** as a combination of the support vectors, and evaluate a kernel classifier at a new point. Parts 1 and 2 cover all of that, and their pause beats practise each step on different numbers. The convex-hull method isn't in the source; it's added as one flagged beat (P1-S3.1) because it's the fastest way to find support vectors by eye.

Three rendered videos with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **Why three parts.** The source covers about 44 pages of content, and the test needs the first half done slowly. Split, each part runs about 12–15 minutes:
  - **Part 1** covers the separable case and the margin, the convex-hull view, the dual and support vectors, the soft margin and hinge loss, and ν-SVM.
  - **Part 2** covers the kernel trick, polynomial and Gaussian kernels, kernels built for an application, combinations of kernels, and many classes.
  - **Part 3** covers support vector regression, ranking, one-class machines for outliers, the large margin nearest neighbour, and kernel PCA.
- **Each part is standalone.** Parts 2 and 3 open with a one-slide refresher (the margin, the dual, support vectors). None says "in the last video", and none assumes *Draw the Line* or any other video. Where a part needs an earlier idea (a linear discriminant, the distance to a hyperplane, basis functions, PCA, k-nearest neighbours), it says it again in a sentence.
- **No part points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 14.3", "Figure 14.2", "Equation 14.15", "Exercise 7" or "the appendix". Section tags like *[§14.3]* are production notes only. No people or publications are named: "Lagrange multipliers", "Mahalanobis distance" and "Gaussian kernel" stay, as standard terms; the optimality conditions aren't named.
- **Forward and backward references are dropped.** The source points back ("section 2.1", "section 8.5", "section 10.2", "section 10.3", "section 12.4", "chapter 6", "chapter 8", "chapter 13") and ahead ("chapter 16", "chapter 17", "chapter 18", "section 20.2"). The videos say none of it and never promise a sequel.
- **Symbols are spoken as words.** The narration says "the weight vector", "the bias", "the margin", "the slack", "alpha" (the multipliers are on screen as α, and the narration needs a name for them), "the penalty C", "nu", "epsilon". `w₀` is shown as `w₀ (b)` once in each part and as `w₀` after, because Quiz 5 writes it b. "SVM" is spoken as letters (Appendix B).
- **Short gaps between scenes:** about 0.6 s, no end holds. Each part has **three pause-and-try beats**, each with the 4-second countdown ring:
  - Part 1: P1-S2.3, P1-S3.2 and P1-S5.5;
  - Part 2: P2-S2.2, P2-S2.3 and P2-S5.3;
  - Part 3: P3-S1.4, P3-S2.2 and P3-S3.3.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide P1-2-1 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: which points touch the margin, which multiplier is zero, what the kernel computes, what the tube forgives. None is decoration.
  - No device is used twice in a video, and none of this series' earlier signature devices is reused. The exceptions are the recurring elements below.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, it moves only while the narration is on it, and nothing moves during a countdown.
  - **A variety of heavy effects**, each used once per video and for one meaning, after the guide's rule (2026-12-09). The three parts share none, and none of the 18 is used by *Draw the Line*, *Long and Thin*, *Built for the Data* or the three *Patch by Patch* remakes, the nearest videos in the series.
    - **Part 1:**
      - `wave` (P1-2-1, noise nudging a test point);
      - `cornerPin` (P1-4-1, the problem re-posed from the weights' point of view to the examples');
      - `vignette` (P1-4-3, the points that carry no information fade);
      - `invert` (P1-5-2, a misclassified point);
      - `saturation` (P1-5-4, the penalty C turned up);
      - `lut` (P1-6-1, the same solution read through a different dial).
    - **Part 2:**
      - `gridlines` (P2-1-3, the Gram matrix);
      - `liquidContours` (P2-2-4, a Gaussian kernel's boundary as a level set of bumps);
      - `pattern` (P2-3-1, the words two documents share);
      - `uvTranslate` (P2-3-2, a string sliding to align with a template);
      - `hue` (P2-4-2, kernel weights mixing);
      - `colorKey` (P2-5-1, every other class keyed out as one).
    - **Part 3:**
      - `lines` (P3-1-2, the ε-tube hatched as a no-cost zone);
      - `xyTranslate` (P3-2-1, a pair of examples becoming their difference);
      - `irisWipe` (P3-3-1, the smallest enclosing circle closing in);
      - `starburst` (P3-3-2, an outlier flagged);
      - `barrelDistortion` (P3-4-1, a learned distance bending space);
      - `dropShadow` (P3-5-1, kernel PCA's projection as a cast shadow).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`), with every boundary, margin, multiplier and kernel value computed.
  - **Devices already used in this series, and so ruled out:** everything listed in `products/long-and-thin/OUTLINE.md` (from the first two videos through *Draw the Line*), plus the devices of *Long and Thin*, *Built for the Data* and the three *Patch by Patch* remakes (the triage-desk clinic, the trophy, the winner's podium, the bells). In particular: no conveyor, no glow on outliers, no line-to-curve morph, no lifting points onto a parabola (*Draw the Line* used it for basis functions, so Part 2's lift is done differently: P2-1-1), no handshake polygon, no ledger, no tone curve, no waterfall.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.20 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | Each part ~17 min of beats (Part 1: 8 sections, 19 beats; Part 2: 7 sections, 18 beats; Part 3: 7 sections, 14 beats). At the pace of recent videos, each narrates to about 12–15 min. Appendix D lists cuts. |
| **Assumed audience** | A student revising for a test on support vector machines. They know what a classifier is, what a dot product and a vector's length are, and roughly what a linear discriminant `wᵀx + w₀` is. The distance from a point to a hyperplane, basis functions, gradient descent, cross-validation, PCA and k-nearest neighbours are each explained again in a sentence when they appear. No calculus beyond "set the slope to zero". |
| **Thesis, Part 1** | Of all the lines that separate two classes, take the one with the **widest margin**: the most room on both sides, so a slightly shifted test point still lands on the right side. Fix the scale so the nearest points give exactly ±1; then the margin is `2/‖w‖`, and widening it means minimizing `½‖w‖²`. The **dual** rewrites the answer as `w = Σ αᵗrᵗxᵗ`: most multipliers are zero, and the few examples with α > 0, the **support vectors**, lie on the margin and decide everything. When the classes overlap, **slack** lets points into the margin or across it at a cost C per unit: the **hinge loss**. |
| **Thesis, Part 2** | The dual only ever uses dot products between examples. Replace each with a **kernel** `K(x, y)` and the same machine draws curved boundaries, as if it had mapped the inputs to a richer space, without ever computing that space. Polynomial kernels give polynomial boundaries; Gaussian kernels give a sum of bumps whose spread sets the smoothness. A kernel is a similarity measure, so knowledge about the application goes into it: shared words, alignment scores, graphs. Kernels add and multiply, and their weights can be learned. Many classes are handled two at a time or one against the rest. |
| **Thesis, Part 3** | The same recipe of a margin, slack and a smoothness penalty, solved in the dual, works far beyond two classes. **Regression** fits a tube and ignores errors inside it. **Ranking** classifies pairs. **One-class** machines enclose the data in the smallest sphere and call what's outside an outlier. **LMNN** learns a distance with a margin. **Kernel PCA** finds directions in the kernel's space. Each time, most examples drop out and a few support vectors remain. |
| **One-line answers** | Part 1: *Take the widest margin; only the points on its edge matter.* Part 2: *Swap every dot product for a similarity, and the line bends.* Part 3: *Margin, slack, dual, support vectors: one recipe, five jobs.* |

**Terminology (say each once, when it first appears):**
- **Part 1:**
  - **Support vector machine (SVM):** the maximum-margin linear classifier. **Kernel machine:** its generalization.
  - **Margin:** the distance from the boundary to the nearest examples on either side. **Optimal separating hyperplane:** the separating hyperplane with the widest margin.
  - **Convex hull** *(not in the source)*: the smallest convex region containing a set of points; a rubber band around them.
  - **Lagrange multiplier (α):** one per constraint, a weight that says how hard that constraint pushes. **Primal / dual:** the problem in the weights / the same problem in the multipliers.
  - **Support vectors:** the examples with α > 0.
  - **Slack (ξ):** how far an example falls short of the margin. **Soft margin:** a margin that allows slack. **Soft error:** the sum of the slacks.
  - **Hinge loss:** zero beyond the margin, rising linearly inside it.
  - **C:** the penalty per unit of slack, a regularization parameter. **ν (nu):** an alternative dial that bounds the fraction of support vectors.
- **Part 2:**
  - **Basis functions (φ):** new features computed from the inputs. **Kernel function:** `K(x, y) = φ(x)ᵀφ(y)`, computed without φ. **Kernel trick:** replacing every dot product by a kernel. **Kernelized:** rewritten that way.
  - **Gram matrix:** the N × N table of kernel values; symmetric and positive semidefinite.
  - **Polynomial kernel**, **linear kernel**, **Gaussian (radial basis function) kernel** and its **spread**, **Mahalanobis kernel**, **sigmoid kernel**.
  - **Kernel engineering:** designing a kernel from what the application considers similar. **String, tree and graph kernels.** **Bag of words.** **Edit distance / alignment.** **Empirical kernel map.** **Diffusion kernel.** **Fisher kernel.**
  - **Multiple kernel learning:** a learned weighted sum of kernels; **convex** or **conic** combination; **localized** kernels.
  - **One-vs-all**, **pairwise**, **error-correcting output codes**.
- **Part 3:**
  - **ε-sensitive loss:** zero for errors up to ε, linear beyond. **ε-tube.** **Support vector regression.**
  - **Ranking constraint:** "u should score higher than v".
  - **One-class classification / novelty / outlier detection.**
  - **Target neighbour / impostor.** **Large margin nearest neighbour (LMNN).** **Large margin component analysis.**
  - **Kernel PCA.** **Multidimensional scaling.**

### Notation on screen
- **Labels:** `rᵗ ∈ {−1, +1}`. **Discriminant:** `g(x) = wᵀx + w₀`. The first time in each part: `w₀ (b)`.
- **Margin constraints:** `rᵗ(wᵀxᵗ + w₀) ≥ +1`. **Distance:** `rᵗ(wᵀxᵗ + w₀) / ‖w‖`. **Margin:** `2 / ‖w‖`.
- **Primal:** `min ½‖w‖²` subject to `rᵗ(wᵀxᵗ + w₀) ≥ 1`.
- **Lagrangian:** `Lp = ½‖w‖² − Σ αᵗ[rᵗ(wᵀxᵗ + w₀) − 1]`.
- **Dual:** `Ld = Σ αᵗ − ½ Σ Σ αᵗαˢrᵗrˢ (xᵗ)ᵀxˢ`, subject to `Σ αᵗrᵗ = 0`, `αᵗ ≥ 0`. **Weights:** `w = Σ αᵗrᵗxᵗ`. **Bias:** `w₀ = rᵗ − wᵀxᵗ` on any support vector, averaged.
- **Soft margin:** `rᵗ(wᵀxᵗ + w₀) ≥ 1 − ξᵗ`, `min ½‖w‖² + C Σ ξᵗ`, `0 ≤ αᵗ ≤ C`.
- **Hinge loss:** `0 if yr ≥ 1, else 1 − yr`.
- **ν-SVM:** `min ½‖w‖² − νρ + (1/N) Σ ξᵗ`, `rᵗ(wᵀxᵗ + w₀) ≥ ρ − ξᵗ`; margin `2ρ/‖w‖`.
- **Kernel discriminant:** `g(x) = Σ αᵗrᵗ K(xᵗ, x) + w₀`. **Polynomial:** `(xᵀy + 1)^q`. **Gaussian:** `exp(−‖x − y‖² / 2s²)`. **Sigmoid:** `tanh(2xᵀy + 1)`.
- **ε-sensitive loss:** `0 if |r − f| < ε, else |r − f| − ε`. **Regression:** `f(x) = Σ (α₊ᵗ − α₋ᵗ) (xᵗ)ᵀx + w₀`.
- **Ranking:** `wᵀxᵘ ≥ wᵀxᵛ + 1 − ξᵗ`, i.e. `wᵀ(xᵘ − xᵛ) ≥ 1 − ξᵗ`.
- **One-class:** `min R² + C Σ ξᵗ`, `‖xᵗ − a‖² ≤ R² + ξᵗ`; `a = Σ αᵗxᵗ`, `Σ αᵗ = 1`.
- **LMNN:** `D(xⁱ, xˡ) ≥ D(xⁱ, xʲ) + 1 − ξ`; `D(x, y | M) = (x − y)ᵀM(x − y)`.
- **No combining marks in mono:** write `x^t`-style superscripts as Unicode (`xᵗ`, `αᵗ`); fractions as `1/2`; arrows `→` and `⇒`, never `⟹`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas and numbers.
- **Colours, all three parts:**
  - **Teal squares:** class +1. **Amber triangles:** class −1. (The same marks as Quiz 5's figure, recoloured.)
  - **Gold:** the boundary `g = 0` and the weight vector.
  - **Slate dashed:** the margins `g = ±1`.
  - **Violet:** multipliers α, and the countdown ring.
  - **Rose:** slack, violations, outliers, errors.
  - **White ring:** a support vector.

### Recurring elements
- **All parts:**
  1. **The road.** The gold boundary with its two dashed margins, the band between them faintly lit. It's the subject of every classification slide; it widens, narrows, tilts, bends and becomes a tube or a circle, but it's always drawn the same way.
  2. **Support-vector rings.** A white ring that settles round an example the moment it becomes a support vector, and lifts off when it stops being one. In Part 3, a support vector beyond the margin (outside the tube or the sphere) gets a white square instead, as in the source's figures.
  3. **Slack rods.** A rose rod from an example to the margin it falls short of, its length the slack (P1-5-1, P1-5-4, P3-1-2, P3-3-1).
  4. **The countdown ring.** Violet, 4 s, top-right, on the three pauses of each part.
- **Part 1:** 5. **The running plane:** eight examples on a grid from 0 to 6 (below), used in P1-S0, S2, S3.1 and S4.
- **Part 2:** 5. **The swap chip:** a small mono chip reading `xᵀy`, which flips to `K(x, y)` wherever a dot product is replaced (P2-0-1, P2-1-2, P2-2-3). 6. **The XOR square:** four points at (±1, ±1) (P2-1-1, P2-2-3).
- **Part 3:** 5. **The recipe card:** a card with three lines, *margin · slack · ½‖w‖²*, whose middle line changes for each job (P3-0-1, P3-1-2, P3-2-1, P3-3-1, P3-4-1, P3-6-1).

### Running examples (from the source unless marked)
- **Part 1:**
  - **The running plane** (computed, *illustration*): class +1 at (2, 2), (0, 3), (1, 0), (0, 1); class −1 at (4, 4), (6, 4), (4, 6), (6, 6). The support vectors are (2, 2) and (4, 4), with α = 1/4 each. `w = (−1/2, −1/2)`, `w₀ = 3`, margin `2√2 ≈ 2.83`. Removing (6, 6) changes nothing; removing (4, 4) widens the margin to `3√2 ≈ 4.24` with `w = (−1/3, −1/3)`, `w₀ = 7/3` (P1-S2, S3.1, S4).
  - **A rescaling** (computed): `w = (6, 8)`, `w₀ = −20` with the nearest points at ±5 (pause 1).
  - **Three support vectors** (computed, *practice in the style of a quiz*): class +1 at (1, 5), (5, 1), (1, 1); class −1 at (6, 6), (8, 7), (7, 9) (pause 2).
  - **Four points against one line** (computed): `g(x) = x₁ − 2`, all of class +1, at x₁ = 4, 3, 2.5 and 1 (pause 3).
  - **Losses at five outputs** (computed): 0/1, hinge, squared and cross-entropy at y = −2, 0, 0.5, 1, 2 (P1-S5.3).
  - **The rectangle from earlier learning** (source, restated): take the rectangle halfway between the tightest and loosest consistent ones, for breathing room (P1-S2.1).
- **Part 2:**
  - **XOR** (computed): the four corners (±1, ±1) with labels `r = −x₁x₂`; the polynomial kernel of degree 2 gives α = 1/8 for all four and `w₀ = 0` (P2-1-1, pause 5).
  - **Two points, two ways** (computed): x = (1, 2), y = (3, 1) under `(xᵀy + 1)²` (pause 4).
  - **Gaussian spreads** (computed): kernel values at distances 0.5, 1 and 2 for s² = 2, 0.5, 0.25, 0.1 (P2-S2.4).
  - **Two documents** (source's idea, *sentences ours*): shared words as a kernel (P2-S3.1).
  - **Genes, proteins, sequences** (source): edit distance, interaction graphs, a generative model (P2-S3.2).
  - **Speech with lip video** (source): two sources, two kernels (P2-S4.1).
  - **Ten classes** (computed): machines and variables for one-vs-all, pairwise and the single problem (pause 6).
- **Part 3:**
  - **Four residuals** (computed): 0.1, 0.25, 0.6 and −1.0 with ε = 0.25 (pause 7).
  - **A tube** (source's figures, *data ours*): C = 10, ε = 0.25 (P3-S1).
  - **A pair to rank** (computed): `w = (1, 2)`, `xᵘ = (2, 1)`, `xᵛ = (1, 1.2)` (pause 8).
  - **A circle of radius 2** (computed): centre (0, 0); test points (1, 1), (2, 1), (0, 2) (pause 9).
  - **A target and an impostor** (computed, *illustration*): `xⁱ = (0, 0)`, target (1, 0), impostor (0, 0.8); Euclidean and `M = diag(1, 4)` (P3-S4.1).
  - **Quadratic kernel, two of five dimensions** (source): kernel PCA keeps 80 % of the variance (P3-S5.1).

### Pause beats (4 s countdown ring each)
1. **P1-S2.3, fix the scale.** A line `6x₁ + 8x₂ − 20 = 0` separates the data, and the nearest points give g = +5 and −5. Rescale it so they give ±1. What are the new weights and bias, and how wide is the margin? *(Divide everything by 5: `w = (1.2, 1.6)`, `w₀ = −4`. The weight vector's length is 2, so the margin is 2 / 2 = 1. The line itself hasn't moved.)*
2. **P1-S3.2, find the support vectors.** Class +1: (1, 5), (5, 1), (1, 1). Class −1: (6, 6), (8, 7), (7, 9). Which points of the two hulls are closest? Which examples are support vectors? Find **w** and w₀ with ±1 on the support vectors, and write **w** as a combination of them. *(The +1 hull's nearest point is (3, 3), the middle of the edge from (1, 5) to (5, 1); the −1 hull's is the corner (6, 6). The support vectors are (1, 5), (5, 1) and (6, 6). The boundary is the perpendicular bisector of (3, 3) and (6, 6): `w = (−1/3, −1/3)`, `w₀ = 3`, so g(1, 5) = g(5, 1) = +1 and g(6, 6) = −1. The margin is 3√2 ≈ 4.24. And `w = (1/18)(1, 5) + (1/18)(5, 1) − (1/9)(6, 6)`; the alphas sum to zero with their signs: 1/18 + 1/18 − 1/9 = 0.)*
3. **P1-S5.5, which case?** The boundary is `g(x) = x₁ − 2`. Four examples of class +1 sit at x₁ = 4, 3, 2.5 and 1. For each, what's its slack, and what can its alpha be? *(At 4, g = 2: no slack, alpha zero. At 3, g = 1: on the margin, no slack, alpha between zero and C. At 2.5, g = 0.5: inside the margin, slack 0.5, alpha equal to C. At 1, g = −1: misclassified, slack 2, alpha equal to C. The slacks are the hinge losses.)*
4. **P2-S2.2, two ways to 36.** Take x = (1, 2) and y = (3, 1). Compute `(xᵀy + 1)²` directly. Then compute the six features of each point and take their dot product. *(Directly: xᵀy = 5, so (5 + 1)² = 36. The features are (1, √2 x₁, √2 x₂, √2 x₁x₂, x₁², x₂²): for x, (1, √2, 2√2, 2√2, 1, 4); for y, (1, 3√2, √2, 3√2, 9, 1). The products are 1, 6, 4, 12, 9 and 4, which also add to 36. The kernel did it in one multiplication.)*
5. **P2-S2.3, classify a new point.** An SVM learned XOR on the four corners (±1, ±1) with the kernel `(xᵀy + 1)²`: every alpha is 1/8, and the bias is 0. Labels: (1, 1) and (−1, −1) are −1; (1, −1) and (−1, 1) are +1. What does it say at x = (2, 0.5)? *(Kernel values: with (1, 1), (2.5 + 1)² = 12.25; with (1, −1), (1.5 + 1)² = 6.25; with (−1, 1), (−1.5 + 1)² = 0.25; with (−1, −1), (−2.5 + 1)² = 2.25. With signs: −12.25 + 6.25 + 0.25 − 2.25 = −8, times 1/8 is −1. Class −1, exactly on the margin. The machine has learned g(x) = −x₁x₂.)*
6. **P2-S5.3, how many machines?** Ten classes, a thousand examples, a hundred per class. How many SVMs does one-vs-all train, and on how many examples each? Pairwise? And how many variables has the single multiclass problem? *(One-vs-all: 10 machines, each on all 1,000. Pairwise: 10 × 9 / 2 = 45 machines, each on 200. The single problem: 10 × 1,000 = 10,000 variables at once, which is why one-vs-all is usually preferred.)*
7. **P3-S1.4, what does the tube forgive?** With ε = 0.25, four residuals: 0.1, 0.25, 0.6 and −1.0. What's the ε-sensitive loss for each, and the squared error? Which are support vectors? *(ε-sensitive: 0, 0, 0.35 and 0.75. Squared: 0.01, 0.0625, 0.36 and 1. The first is inside the tube, alpha zero. The second is on its edge, a support vector. The last two are outside, support vectors with alpha equal to C.)*
8. **P3-S2.2, a pair to rank.** The weights are (1, 2). Example u = (2, 1) should rank above v = (1, 1.2). Is the constraint met? What's the slack? *(Scores 4 and 3.4: right order, but only by 0.6, less than the margin of 1. Slack 0.4. As a classification, the difference (1, −0.2) scores 0.6.)*
9. **P3-S3.3, inside or out?** A one-class machine learned a circle with centre (0, 0) and radius 2. Classify (1, 1), (2, 1) and (0, 2). *(Squared distances 2, 5 and 4 against R² = 4: inside, outlier, and exactly on the boundary.)*

---

# PART 1 · The Widest Margin

## P1-S0. Cold open (~0.8 min) *[§14.2, Fig. 14.1; illustration]*

**P1-S0.1: Many lines, one best**
- Two classes, and plenty of straight lines separate them. Any of them classifies the training data perfectly.
- But some pass close to an example, and a test point a little to one side would land wrong. One line keeps as far from both classes as it can.
- That line, the one with the widest margin, is what a support vector machine finds. And it turns out to depend on only a few examples.

*Animation, slide P1-0-1 · Many lines, one best*
- **The running plane** (recurring element 5, *illustration*): four teal squares lower-left, four amber triangles upper-right.
- On *plenty of straight lines*, separating lines fan through the gap one after another, each held for a beat: steep, shallow, close to the teal corner, close to the amber corner. Each leaves a thin slate trace; after six, the gap is cross-hatched with traces.
- On *passes close to an example*, the trace nearest (2, 2) flashes rose where it nearly grazes the square.
- On *the widest margin*, the traces fade and **the road** (recurring element 1) lays itself down: the gold line `x₁ + x₂ = 6` and its two dashed margins through (2, 2) and (4, 4), the band between them lit.
- On *only a few examples*, white rings (recurring element 2) settle on (2, 2) and (4, 4); the other six points dim slightly.

**P1-S0.2: What's ahead**
- Why look only at the boundary; the margin, and how to measure it; finding the support vectors by eye; the dual, where the support vectors come from; overlapping classes and the hinge loss; and a second dial for the same machine.

*Animation, slide P1-0-2 · What's ahead*
- The road from P1-0-1 rotates to horizontal and stretches across the frame. Its lit band becomes the agenda strip.
- Each topic arrives as a small marker post planted along the kerb, alternating sides: *only the boundary*, *the margin*, *by eye*, *the dual*, *overlap*, *a second dial*.
- The title sets above the road: *The Widest Margin*.

## P1-S1. Why kernel machines (~1.6 min) *[§14.1]*

**P1-S1.1: Only the boundary**
- A principle: never solve a harder problem as a first step to an easier one. To classify, you don't need each class's density, or exact posterior probabilities; you only need where they're equal: the boundary.
- Likewise, to spot outliers you don't need the whole density, only the boundary of the region where it's low.
- A support vector machine is discriminant-based: it models the boundary and nothing else.

*Animation, slide P1-1-1 · Only the boundary*
- Two overlapping class densities rise as soft mountains over the plane, drawn as stacked translucent contour bands, teal and amber.
- On *you only need where they're equal*, both mountains drain away band by band, top first, until only the curve where the two heights matched is left, lying flat on the plane in gold.
- A caption: *estimate this, not the mountains*.
- On *outliers*, a single-class mountain appears and drains the same way, leaving one closed gold curve at a low threshold, labelled *where p(x) < θ*.

**P1-S1.2: Five reasons**
- After training, the weight vector is written in terms of a few training examples: the support vectors. They sit near the boundary: the uncertain or wrong cases, worth looking at, and their number estimates the error.
- The output is a sum of those examples' influences, measured by a **kernel**: an application-specific similarity. That lets the method work on things that aren't vectors at all: two graphs, compared by the paths they share.
- And training is a convex problem with a single optimum. There are still hyperparameters to choose, as with any method.

*Animation, slide P1-1-2 · Five reasons*
- **A five-slot tray** fills one token at a time, each token a small icon with a word:
  1. *boundary only* (the gold curve from P1-1-1, shrunk);
  2. *few examples* (three ringed dots);
  3. *a sum of similarities* (`Σ K(xᵗ, x)`);
  4. *not just vectors* (two tiny graphs with a shared path highlighted in both);
  5. *one optimum* (a bowl with a single dot at the bottom).
- Each token drops into its slot as it's named. On *still hyperparameters*, a small dial icon clips onto the tray's edge.

## P1-S2. The margin (~2.6 min) *[§14.2, eqs. 14.1–14.3]*

**P1-S2.1: Not just the right side**
- Label the classes +1 and −1. Find weights **w** and a bias w₀, often written b, so that every example of +1 gives at least +1, and every example of −1 at most −1. With the labels, that's one line: `rᵗ(wᵀxᵗ + w₀) ≥ 1`.
- That's stronger than being on the right side, which would be ≥ 0. The examples must be some distance away.
- The distance from the boundary to the nearest examples on either side is the **margin**. A wide margin is breathing room: if noise shifts a test point a little, it stays on the right side. It's the same reason to prefer a rectangle halfway between the tightest and the loosest ones that fit the data.

*Animation, slide P1-2-1 · Not just the right side*
- The running plane and the road. The constraint sets beside it: `rᵗ(wᵀxᵗ + w₀) ≥ 1`, with `≥ 0` crossed out under it.
- On *if noise shifts a test point*, `wave`, the video's only rippling distortion, passes over a small patch around a new grey test point near (2.6, 2.4), and the point jitters in a little cloud. With the wide road, every jittered copy stays on the teal side.
- The road swaps for one of the narrow traces from P1-0-1, grazing the teal corner. The same wave passes, and two of the jittered copies cross it, flashing rose.
- The wide road returns, and the ripple stops.

**P1-S2.2: Fixing the scale**
- The distance from an example to the boundary is `|wᵀxᵗ + w₀| / ‖w‖`; with labels ±1, that's `rᵗ(wᵀxᵗ + w₀) / ‖w‖`. Ask for every example to be at least ρ away.
- Doubling **w** and w₀ gives the same line, so there are infinitely many solutions. Fix one: choose the scale where ρ‖w‖ = 1, so the nearest examples give exactly ±1.
- Then they lie 1/‖w‖ from the boundary on each side, and the margin is `2/‖w‖`. Maximizing it means minimizing ‖w‖: minimize `½‖w‖²` subject to `rᵗ(wᵀxᵗ + w₀) ≥ 1` for every example.
- That's a standard quadratic program in the d weights.

*Animation, slide P1-2-2 · Fixing the scale*
- **A measuring tape** pulls out perpendicular from the gold line to the ringed square at (2, 2), reading `1/‖w‖`. A second tape pulls out to (4, 4) on the other side, also `1/‖w‖`. Between the dashed kerbs, a bracket reads `2/‖w‖`.
- On *doubling w gives the same line*, the formula `g(x) = wᵀx + w₀` sets with `w = (−1/2, −1/2)`, `w₀ = 3`. Its numbers double, then triple, while the line doesn't move, but the labels on the two ringed points change: `g = ±1`, `±2`, `±3`.
- On *fix one*, the numbers settle back to `(−1/2, −1/2)` and `3`, and the labels to `±1`. A small lock icon clips next to `±1`.
- The problem sets as a card: `min ½‖w‖²` / `subject to rᵗ(wᵀxᵗ + w₀) ≥ 1`. The tape's `2/‖w‖` reads `2/0.707 = 2.83`.

**P1-S2.3: Pause: fix the scale**
- *Pause beat 1.* A line six x-one plus eight x-two minus twenty equals zero separates the data, and the nearest points give plus five and minus five. Rescale it so they give plus and minus one. What are the new weights and bias, and how wide is the margin?
- *After the pause:* divide everything by five: weights one point two and one point six, bias minus four. The weight vector's length is two, so the margin is two over two: one. The line itself hasn't moved.

*Animation, slide P1-2-3 · Pause: fix the scale*
- **During the countdown:** a plane with a light grid, the line `6x₁ + 8x₂ − 20 = 0`, and its two nearest points labelled `g = +5` and `g = −5`. The question sets in two lines. The ring (recurring element 4) runs, and nothing else moves.
- **Answer:** each coefficient of the equation divides by 5 in place, with a small `÷5` above it: `1.2x₁ + 1.6x₂ − 4 = 0`. The point labels change to `+1` and `−1`. `‖w‖ = √(1.44 + 2.56) = 2` sets under the weights, then `margin = 2/2 = 1`. The line gives one short pulse to show it hasn't moved.

## P1-S3. Finding it by eye (~2.2 min) *[not in the source; Quiz 5 style; checked against §14.2]*

**P1-S3.1: Two hulls, one bisector**
- *(Not in the source; added because it's the quickest way to find support vectors by hand.)* Stretch a rubber band round each class: its **convex hull**. When the classes are separable, the widest-margin boundary is the perpendicular bisector of the two closest points of the hulls.
- The closest points can be two corners, or a corner and the middle of an edge. Here, they're the corners (2, 2) and (4, 4), so the boundary runs through (3, 3), perpendicular to the line joining them.
- The support vectors are the examples on the two margins: here, just those two corners. When a hull's closest point is mid-edge, both ends of that edge are support vectors.
- To get **w** and w₀, write `g` along the direction joining the closest points, and solve `g = +1` at one support vector and `g = −1` at the other: here `w = (−1/2, −1/2)` and `w₀ = 3`.

*Animation, slide P1-3-1 · Two hulls, one bisector*
- On *rubber band*, an elastic outline snaps round each class from outside, overshooting slightly and settling on the hull: teal round the squares, amber round the triangles.
- On *the two closest points*, a thin violet thread pulls taut between the hulls, sliding along them until it finds its shortest length, from (2, 2) to (4, 4). It holds there with a length tag `2√2`.
- On *perpendicular bisector*, a tick marks the thread's midpoint (3, 3), and the gold line grows out of it at a right angle in both directions. The dashed margins grow parallel to it through the thread's ends.
- On *write g*, two equations set beside the plane: `g(2, 2) = +1` and `g(4, 4) = −1`, then `w = (−1/2, −1/2)`, `w₀ = 3`.

**P1-S3.2: Pause: find the support vectors**
- *Pause beat 2.* Class plus one: one-five, five-one, one-one. Class minus one: six-six, eight-seven, seven-nine. Which points of the two hulls are closest? Which examples are support vectors? Find the weights and bias, scaled to plus and minus one on the support vectors. And write the weights as a combination of the support vectors.
- *After the pause:* the plus-one hull's closest point is three-three, the middle of the edge from one-five to five-one. The minus-one hull's is the corner six-six. So three examples are support vectors: one-five, five-one and six-six. The boundary bisects three-three and six-six: weights minus a third and minus a third, bias three. Check: one-five gives minus two plus three, one; six-six gives minus four plus three, minus one. The margin is three root two, about four point two four. And the weights are one eighteenth of one-five, plus one eighteenth of five-one, minus one ninth of six-six. With their signs, the alphas sum to zero.

*Animation, slide P1-3-2 · Pause: find the support vectors*
- **During the countdown:** the six points on a 0–9 grid, teal and amber, with a coordinate table beside them (`i`, `xᵢ`, `rᵢ`), and the four questions in a short list. The ring runs, and nothing else moves.
- **Answer, in four steps:**
  1. both hulls draw; a cross marks (3, 3) mid-edge, and a dot marks (6, 6);
  2. white rings settle on (1, 5), (5, 1) and (6, 6);
  3. the road draws, with `w = (−1/3, −1/3)`, `w₀ = 3` and the checks `g(1, 5) = 1`, `g(6, 6) = −1`;
  4. `w = (1/18)(1, 5) + (1/18)(5, 1) − (1/9)(6, 6)` sets under the plane, with `α = 1/18, 1/18, 1/9` in violet and `Σ αr = 0` ticked.

## P1-S4. The dual (~3.0 min) *[§14.2, eqs. 14.4–14.8, Fig. 14.1]*

**P1-S4.1: One multiplier per example**
- To solve it in general, fold each constraint into the objective with a **Lagrange multiplier** αᵗ ≥ 0: `Lp = ½‖w‖² − Σ αᵗ[rᵗ(wᵀxᵗ + w₀) − 1]`.
- Minimize over **w** and w₀, maximize over the α's: the answer is the saddle point. Because the problem is convex, the two orders agree, so you can solve the **dual** instead.
- Setting the slopes to zero gives two facts: `w = Σ αᵗrᵗxᵗ`, and `Σ αᵗrᵗ = 0`.

*Animation, slide P1-4-1 · One multiplier per example*
- **The primal card** (`min ½‖w‖²`, the constraints) sits flat-on, labelled *in the weights: d unknowns*.
- On *solve the dual instead*, `cornerPin`, the video's only perspective re-mapping, swings the card's four corners: it tilts back like a page turned to face another viewer, and its contents re-set as the dual: `max Σ αᵗ − ½ Σ Σ αᵗαˢrᵗrˢ (xᵗ)ᵀxˢ` / `Σ αᵗrᵗ = 0, αᵗ ≥ 0`, labelled *in the examples: N unknowns*.
- On the two facts, two short arrows drop from the card to two chips: `w = Σ αᵗrᵗxᵗ` and `Σ αᵗrᵗ = 0`.

**P1-S4.2: What the dual says**
- Plug those back in and **w** disappears: the dual is `Ld = Σ αᵗ − ½ Σ Σ αᵗαˢrᵗrˢ (xᵗ)ᵀxˢ`, maximized over the α's with `Σ αᵗrᵗ = 0` and `αᵗ ≥ 0`.
- Its size depends on N, the number of examples, not on d, the number of inputs: at worst N³ time and N² memory. That matters when the inputs become very many features.
- Notice what it uses from the data: only dot products between pairs of examples. Hold on to that.

*Animation, slide P1-4-2 · What the dual says*
- The dual's double sum expands into an **N × N table** for the running plane: rows and columns are the eight examples, and each cell fills with its `rᵗrˢ (xᵗ)ᵀxˢ` value, row by row.
- On *depends on N, not d*, two sliders appear beside the table: *d* and *N*. Pulling *d* up changes nothing in the table's size; pulling *N* up adds a row and a column.
- On *only dot products*, every cell's formula reduces to its `(xᵗ)ᵀxˢ` core, which gets an underline in gold.

**P1-S4.3: The support vectors**
- Solve it and most α's are zero. The examples with α > 0 are the **support vectors**, and **w** is a weighted sum of them alone. They satisfy `rᵗ(wᵀxᵗ + w₀) = 1`: they lie on the margin.
- So w₀ comes from any support vector: `w₀ = rᵗ − wᵀxᵗ`. For numerical stability, compute it from all of them and average.
- Every other example is beyond the margin, with α = 0. It carries no information: remove it, or any set of such examples, and the answer doesn't change. It's like a nearest-neighbour classifier that keeps only the examples that pin down the boundary. A cheap first pass can even filter such interior examples out before training.
- At test time there's no margin: compute `g(x) = wᵀx + w₀` and take its sign.

*Animation, slide P1-4-3 · The support vectors*
- The running plane, with a small violet bar above each example for its α: two bars of height 1/4 over (2, 2) and (4, 4), six flat bars.
- On *carries no information*, `vignette`, the video's only darkening from the edges, closes in from the plane's border until only the road and the two ringed points sit in light. The six interior examples sink into shadow.
- On *remove it*, the corner triangle at (6, 6) lifts out of the shadow and off the plane; the road doesn't move, and a small `w, w₀ unchanged` tick sets.
- The vignette opens again. On *the answer changes* (said as a contrast), the ringed triangle (4, 4) lifts out instead: the road slides to `x₁ + x₂ = 7` and widens, `2.83 → 4.24`, and new rings settle on (6, 4) and (4, 6), the ends of the edge the road now touches. Then (4, 4) drops back and the road returns.
- On *at test time*, a grey test point appears and gets a `sign(g) = +` tag.

## P1-S5. Overlapping classes (~3.6 min) *[§14.3, eqs. 14.9–14.16, Figs. 14.2–14.3]*

**P1-S5.1: Slack**
- If no line separates the classes, the hard constraints can't all hold. Relax each with a **slack** `ξᵗ ≥ 0`: require `rᵗ(wᵀxᵗ + w₀) ≥ 1 − ξᵗ`.
- Slack zero: no problem. Between zero and one: right side, but inside the margin. One or more: the wrong side, misclassified.
- Add the total slack, the **soft error**, as a penalty: minimize `½‖w‖² + C Σ ξᵗ`. It penalizes points in the margin too, not just mistakes, for better generalization.

*Animation, slide P1-5-1 · Slack*
- A new plane where one amber triangle sits inside the teal cluster's edge and one teal square sits in the gap.
- **Slack rods** (recurring element 3): each offending example gets a rose rod from where it is to its own kerb, labelled with its `ξ`. The square in the gap gets a short one (`ξ = 0.4`); the triangle across the line, a long one (`ξ = 1.6`).
- On *soft error*, the rods detach and stack end to end in a column at the side, its height `Σ ξᵗ`, next to the formula `½‖w‖² + C Σ ξᵗ`.

**P1-S5.2: Four cases**
- Every example falls into one of four cases. **(a)** Right side, beyond the margin: slack zero, α zero. **(b)** On the margin: slack zero, α between zero and C. **(c)** Inside the margin, right side: slack between zero and one, α equal to C. **(d)** Wrong side: slack more than one, α equal to C.
- The dual is the same as before, with one change: each α is boxed, `0 ≤ αᵗ ≤ C`. Cases (b), (c) and (d) are the support vectors; w₀ comes from the ones with α strictly between zero and C.
- The support vectors are the examples you'd struggle with if they weren't in the training set, so their number bounds the error: the expected error rate is at most the expected number of support vectors over N, whatever the input dimension.

*Animation, slide P1-5-2 · Four cases*
- The road with four teal examples placed at the four cases, labelled (a) to (d), each with its `ξ` and its α range in a small chip.
- They're introduced left to right. On **(d)**, `invert`, the video's only colour inversion, flips the misclassified square and its immediate patch of ground: the square shows as its negative, unmistakably on the wrong side.
- On *each α is boxed*, a violet box frames the four α chips: `0 ≤ α ≤ C`. The chip of (a) sits on the box's floor, (c) and (d) press its ceiling, (b) floats between.
- On *bounds the error*, a short formula sets: `E[P(error)] ≤ E[# support vectors] / N`.

**P1-S5.3: Hinge loss**
- That penalty has a name: the **hinge loss**. With output y and label r, it's zero if `yr ≥ 1`, and `1 − yr` otherwise.
- Compared with the 0/1 loss, it also charges points that are right but too close. Compared with the squared error, it rises only linearly on the wrong side, so outliers pull less, and it doesn't charge points that are too far on the right side: squared error charges an output of 2 as much as an output of 0.
- The cross-entropy of logistic discrimination is a smooth approximation of it.

*Animation, slide P1-5-3 · Hinge loss*
- **Four loss curves** on one axis, y from −2 to 2, loss from 0 to 9, for r = +1. They draw on one at a time: the 0/1 step in slate, the hinge in gold, the squared parabola in rose, the cross-entropy in violet.
- A vertical probe slides from y = −2 to 2. At each of y = −2, 0, 0.5, 1, 2 it pauses and four values tick beside it (y = −2: `1, 3, 9, 2.13`; y = 2: `0, 0, 1, 0.13`).
- On *charges an output of 2*, the probe stays at y = 2 and the rose curve's value `1` gets a small `?` flag, while the gold reads `0`.

**P1-S5.4: Choosing C**
- C trades margin width against errors. Too large, and slack is expensive: the margin narrows to chase the last few points, and the solution can overfit. Too small, and errors are cheap: a wide margin, many points inside it as support vectors, too simple a solution, underfitting. *(The source says a large C stores many support vectors; on linear data it's the reverse: A.26.)*
- Choose it by cross-validation on a log scale, from about 10⁻⁶ to 10⁶, by accuracy on a validation set.

*Animation, slide P1-5-4 · Choosing C*
- The overlapping plane with its road, and a log-scale dial under it from `10⁻⁶` to `10⁶`.
- As the dial turns up, `saturation`, the video's only colour-intensity change, rises on every example with slack: their rose rods and fills deepen from washed-out to vivid. The road narrows to keep them out, and the white rings thin out to the few points still inside it.
- As the dial turns down, the colour drains from the rods to near grey, and the road widens and stops caring.
- A small validation-accuracy curve under the dial peaks in the middle; the dial clicks to its peak.

**P1-S5.5: Pause: which case?**
- *Pause beat 3.* The boundary is g of x equals x-one minus two. Four examples of class plus one sit at x-one equals four, three, two and a half, and one. For each, what's its slack, and what can its alpha be?
- *After the pause:* at four, g is two: no slack, alpha zero. At three, g is one: on the margin, no slack, alpha between zero and C. At two and a half, g is a half: inside the margin, slack a half, alpha equal to C. At one, g is minus one: misclassified, slack two, alpha equal to C. The slacks are exactly the hinge losses.

*Animation, slide P1-5-5 · Pause: which case?*
- **During the countdown:** a horizontal x₁ axis from 0 to 5, with the gold boundary at 2 and dashed margins at 1 and 3. Four teal squares sit at 4, 3, 2.5 and 1. The question sets above. The ring runs, and nothing else moves.
- **Answer:** under each square, a chip sets: `g = 2, ξ = 0, α = 0` · `g = 1, ξ = 0, 0 ≤ α ≤ C` · `g = 0.5, ξ = 0.5, α = C` · `g = −1, ξ = 2, α = C`. Rings settle on the three support vectors.

## P1-S6. A second dial (~1.0 min) *[§14.4, eqs. 14.17–14.19]*

**P1-S6.1: ν-SVM**
- An equivalent formulation swaps C for **ν**, between 0 and 1: minimize `½‖w‖² − νρ + (1/N) Σ ξᵗ`, with `rᵗ(wᵀxᵗ + w₀) ≥ ρ − ξᵗ`. The margin is now `2ρ/‖w‖`, and ρ is learned.
- ν has a meaning: it's a lower bound on the fraction of support vectors and an upper bound on the fraction of examples with margin errors.
- In the dual, the `Σ αᵗ` term leaves the objective and becomes a constraint, `Σ αᵗ ≥ ν`, with each `αᵗ ≤ 1/N`. Setting ν directly, "about a tenth of the data should be support vectors", is easier to reason about than setting C.

*Animation, slide P1-6-1 · ν-SVM*
- The overlapping plane again, with the C dial from P1-5-4 (a callback).
- On *swaps C for ν*, `lut`, the video's only colour-grading swap, re-grades the whole frame through a new look-up table: the same scene, the same road, in a different palette. The C dial's face is replaced by a ν dial from 0 to 1.
- As ν turns from 0.1 to 0.5, a counter reads the fraction of ringed points, and it never falls below ν: `≥ 10 %`, `≥ 30 %`, `≥ 50 %`.
- The dual constraint `Σ αᵗ ≥ ν, 0 ≤ αᵗ ≤ 1/N` sets beside it.

## P1-S7. Close (~0.6 min) *[§14.2–14.4 recap]*

**P1-S7.1: The widest margin**
- Take the widest margin; fix the scale so its edges are ±1; solve the dual; keep the examples with α > 0. Overlapping classes get slack, at a price C or a fraction ν.
- And every step of the dual used the data only through dot products between examples.

*Animation, slide P1-7-1 · The widest margin*
- The running plane returns with its road and two rings. The summary sets in four short lines beside it: *widest margin · ±1 on the edges · α > 0 · slack at price C*.
- On *only through dot products*, the gold-underlined `(xᵗ)ᵀxˢ` from P1-4-2 sets alone at the centre of the frame, and holds.

---

# PART 2 · Similar Enough

## P2-S0. Cold open (~1.0 min) *[§14.1–14.2 refresher; §14.5 opening]*

**P2-S0.1: A support vector machine, in one picture**
- A support vector machine separates two classes with the widest margin. Training finds a multiplier α for each example; most are zero, and the rest are the support vectors.
- Its decision is `g(x) = Σ αᵗrᵗ (xᵗ)ᵀx + w₀`, often written with b for the bias: a weighted vote of the support vectors, each weighted by its dot product with the new point. And training only ever needed dot products too.
- So what if the dot product were something else?

*Animation, slide P2-0-1 · In one picture*
- **The road** (recurring element 1) across a two-class plane, with three ringed support vectors (recurring element 2), each with a violet α tag.
- A new grey point appears. From each support vector, a thin line reaches it, labelled `(xᵗ)ᵀx`; the lines' thicknesses are their α-weighted products, and they sum into a `g(x)` gauge at the side.
- On *what if the dot product were something else*, **the swap chip** (recurring element 5) appears on the formula's `(xᵗ)ᵀx`: it flips once to show `K(xᵗ, x)` on its back, then back again.

**P2-S0.2: What's ahead**
- Curved boundaries from the same machine; the standard kernels; kernels built from what an application calls similar; combining kernels; and many classes.

*Animation, slide P2-0-2 · What's ahead*
- **Five panels** set along a line that bends a little more at each one, each showing its topic's boundary in miniature: a parabola (*curved*), a ring of bumps (*standard kernels*), two documents (*built for the application*), two overlapping swatches (*combining*), three coloured regions (*many classes*).
- The title sets above: *Similar Enough*.

## P2-S1. The kernel trick (~2.8 min) *[§14.5, eqs. 14.20–14.28]*

**P2-S1.1: Curved from straight**
- If the classes need a curved boundary, map the inputs to new features with basis functions, `z = φ(x)`, and fit a linear model there. Linear in z is nonlinear in x.
- XOR is the classic case: the corners (1, 1) and (−1, −1) in one class, (1, −1) and (−1, 1) in the other. No line separates them. Add the feature x₁x₂, and one does.
- The new space usually has many more dimensions than the old one, k much larger than d; it may even be larger than N. Which is why the dual, whose size depends on N, is the one to solve. Use the soft margin too: there's no guarantee the new space separates the classes.

*Animation, slide P2-1-1 · Curved from straight*
- **The XOR square** (recurring element 6): four points at the corners, teal at (1, −1) and (−1, 1), amber at (1, 1) and (−1, −1). A straight line tries three positions and fails each time, a rose cross on the misclassified corner.
- On *add the feature x₁x₂*, a third axis doesn't appear; instead, each point's marker grows a small numeric badge with its x₁x₂: `+1`, `−1`, `−1`, `+1`. Then the four points slide sideways onto a single number line ordered by that badge: both ambers at +1, both teals at −1.
- A gold tick drops at 0 on that line: one threshold separates them.
- On *k much larger than d*, a counter beside the plane rolls up: `d = 2 → k = 6 → k = 21 → …`.

**P2-S1.2: Swap the dot product**
- In the new space, the dual is the same, with `φ(xᵗ)ᵀφ(xˢ)` where `(xᵗ)ᵀxˢ` was. And the discriminant is `g(x) = Σ αᵗrᵗ φ(xᵗ)ᵀφ(x)`.
- The idea of kernel machines: replace that dot product by a **kernel function** `K(xᵗ, xˢ)`, computed directly in the original space. Dual: `Ld = Σ αᵗ − ½ Σ Σ αᵗαˢrᵗrˢ K(xᵗ, xˢ)`. Discriminant: `g(x) = Σ αᵗrᵗ K(xᵗ, x)`.
- You never compute φ. For every valid kernel, some mapping exists, but the kernel is usually far simpler to compute. That's the **kernel trick**, and an algorithm rewritten this way is **kernelized**.

*Animation, slide P2-1-2 · Swap the dot product*
- The dual and the discriminant set one above the other, with every `(xᵗ)ᵀxˢ` and `(xᵗ)ᵀx` wearing a swap chip.
- On *in the new space*, each chip flips to `φ(xᵗ)ᵀφ(xˢ)`: a long, heavy expression that pushes the formula wider than the frame.
- On *replace that dot product*, each chip flips again to `K(xᵗ, xˢ)`, short, and the formula contracts back to fit. A small tag on one chip reads *φ never computed*.

**P2-S1.3: The Gram matrix**
- The kernel values between all pairs of training examples form an N × N table, the **Gram matrix**. It must be symmetric and positive semidefinite.
- Some datasets are now shared as just this matrix, without the inputs or features: in biology or language, an input may have thousands of dimensions, and the N × N table is far smaller to store and send. The price: you can only train and test on those examples; you can't predict for a new one.

*Animation, slide P2-1-3 · The Gram matrix*
- `gridlines`, the video's only ruled grid, lays a 4 × 4 lattice over the frame, line by line. Its cells fill with the XOR Gram matrix under `(xᵀy + 1)²`: 9 on the diagonal, 1 everywhere else.
- On *symmetric*, the grid folds along its diagonal and the two halves match exactly, then unfold.
- On *shared as just this matrix*, the four XOR points beside the grid fade out, leaving only the grid. A new grey point tries to join and finds no row or column to sit in: a small rose `?`.

## P2-S2. The standard kernels (~4.0 min) *[§14.6, eqs. 14.29–14.33, Figs. 14.4–14.5]*

**P2-S2.1: Polynomial**
- The polynomial kernel of degree q: `K(x, y) = (xᵀy + 1)^q`.
- With q = 2 and two inputs, it expands to `1 + 2x₁y₁ + 2x₂y₂ + 2x₁x₂y₁y₂ + x₁²y₁² + x₂²y₂²`: the dot product of the six features `(1, √2x₁, √2x₂, √2x₁x₂, x₁², x₂²)`. Every quadratic boundary, for the price of one dot product, one addition and one square.
- With q = 1, it's the linear kernel: the original machine.

*Animation, slide P2-2-1 · Polynomial*
- `(x₁y₁ + x₂y₂ + 1)²` sets as one line. On *expands*, it unfolds like a paper strip into six terms, each a tile.
- Each tile then splits into a pair: the half that belongs to x and the half that belongs to y. The x-halves slide to form a column, `φ(x)`, and the y-halves another, `φ(y)`. A dot between the columns completes it.
- An inset plane shows a quadratic road: a curved gold boundary with curved dashed margins and ringed support vectors (*after the source's figure*).
- On *q = 1*, the inset's curve relaxes straight.

**P2-S2.2: Pause: two ways to 36**
- *Pause beat 4.* Take x equals one-two and y equals three-one. Compute x dot y plus one, all squared. Then compute each point's six features and take their dot product.
- *After the pause:* directly, x dot y is five, so six squared: thirty-six. The features of x are one, root two, two root two, two root two, one, four. Of y: one, three root two, root two, three root two, nine, one. Multiply in pairs: one, six, four, twelve, nine, four. They add to thirty-six. The kernel did it in one multiplication.

*Animation, slide P2-2-2 · Pause: two ways to 36*
- **During the countdown:** `x = (1, 2)`, `y = (3, 1)`, `K(x, y) = (xᵀy + 1)²` and `φ(v) = (1, √2v₁, √2v₂, √2v₁v₂, v₁², v₂²)`. The ring runs, and nothing else moves.
- **Answer:** on the left, the direct route in two lines: `xᵀy = 5`, `(5 + 1)² = 36`. On the right, the two six-entry columns set side by side, and their pairwise products appear between them one at a time: `1, 6, 4, 12, 9, 4`. A sum bar under them counts up to `36`. The two 36s draw an equals sign between them.

**P2-S2.3: Pause: classify a new point**
- *Pause beat 5.* An SVM learned XOR on the four corners, plus or minus one, with the kernel x dot y plus one, squared. Every alpha is one eighth, and the bias is zero. One-one and minus-one-minus-one are class minus one; one-minus-one and minus-one-one are class plus one. What does it say at two, a half?
- *After the pause:* the kernel values are three and a half squared, twelve point two five; two and a half squared, six point two five; minus a half squared, point two five; and minus one and a half squared, two point two five. With their labels' signs: minus twelve point two five, plus six point two five, plus point two five, minus two point two five: minus eight. Times one eighth: minus one. Class minus one, right on the margin. The machine has learned minus x-one times x-two.

*Animation, slide P2-2-3 · Pause: classify a new point*
- **During the countdown:** the XOR square with the four labels and `α = 1/8` on each, `w₀ = 0`, the kernel on a swap chip, and a grey query point at (2, 0.5). The ring runs, and nothing else moves.
- **Answer:** four lines reach from the corners to the query, each settling with its kernel value: `12.25`, `6.25`, `0.25`, `2.25`, tinted by the corner's class. A tally under the plane accumulates `−12.25 + 6.25 + 0.25 − 2.25 = −8`, then `× 1/8 = −1`.
- The machine's boundary fills in behind the points: the two axes in gold, the hyperbolas `x₁x₂ = ±1` as dashed margins. The query sits exactly on the `x₁x₂ = 1` branch, and a ring settles on it with a tag: *g = −x₁x₂*.

**P2-S2.4: Gaussian**
- The Gaussian, or radial basis function, kernel: `K(x, y) = exp(−‖x − y‖² / 2s²)`. Each support vector puts a bump at its position, of radius set by the spread s.
- A wide spread smooths the boundary; a narrow one lets it wrap tightly round individual points. At distance 1, the kernel is 0.78 with s² = 2, 0.37 with s² = 0.5 and 0.007 with s² = 0.1.
- Choose s² by cross-validation. With two parameters, C and s², search a grid of both together, not one at a time.

*Animation, slide P2-2-4 · Gaussian*
- A two-class plane with a few ringed support vectors.
- `liquidContours`, the video's only flowing level-set texture, fills the plane with `g(x)` from a Gaussian kernel: soft bands of contour flow outward from each support vector, teal around +1 and amber around −1. The gold boundary is the zero contour, a slow-moving shoreline.
- On *a narrow one*, the spread shrinks in four steps, s² = 2, 0.5, 0.25, 0.1 (*after the source's figure*). The bands tighten into separate pools round each point, and the shoreline wraps each one.
- On *a grid of both*, a small 5 × 5 heat grid of validation accuracies, C by s², sets in the corner, and one cell lights.

**P2-S2.5: Other distances, and a sigmoid**
- Replace the Euclidean distance by a Mahalanobis one, `(x − y)ᵀS⁻¹(x − y)`, where S is a covariance matrix: one way is the data's own covariance. Or use any distance D inside the exponent.
- Or the sigmoid kernel, `tanh(2xᵀy + 1)`, shaped like a multilayer perceptron's hidden unit.
- A caution: an arbitrary distance in the exponent, or the sigmoid kernel, isn't guaranteed to give a positive semidefinite Gram matrix; the sigmoid kernel fails for some inputs. (The Mahalanobis kernel is safe: with a fixed S, it's a Gaussian kernel on transformed inputs.)

*Animation, slide P2-2-5 · Other distances, and a sigmoid*
- A single Gaussian bump drawn as a circular footprint round a point. On *Mahalanobis*, the footprint stretches and turns into a tilted ellipse, following the scatter of a nearby cloud of points.
- On *sigmoid*, the footprint flattens into a tanh profile drawn across the frame, labelled `tanh(2xᵀy + 1)`.
- On *a caution*, three points' 3 × 3 Gram matrix under the sigmoid kernel sets beside it, with its eigenvalues below: `2.24, 0.49, −0.19`. The negative one turns rose.

## P2-S3. Kernels built for the application (~2.6 min) *[§14.7]*

**P2-S3.1: Similarity is knowledge**
- A kernel is a similarity: larger when two things are more alike, from the application's point of view. So designing one is a way to put what you know into the learner: **kernel engineering**. There are string kernels, tree kernels and graph kernels.
- Documents, for example. In a **bag of words**, a document is a binary vector over M chosen words, and the dot product counts the words two documents share. Define the kernel directly as that count, and you need no list of M words at all: any word counts, after dropping words like "of" and "and". It's as if M were as large as you liked.

*Animation, slide P2-3-1 · Similarity is knowledge*
- Two short documents set as cards (*sentences ours*): *"the kernel measures similarity between documents"* and *"a kernel compares documents by shared words"*.
- On *the words two documents share*, `pattern`, the video's only repeated fill, tiles a small motif behind every word that appears in both cards: *kernel* and *documents* in each. The other words stay plain; *the*, *a* and *by* grey out.
- A chip sets: `K(D₁, D₂) = 2`.
- On *as if M were as large as you liked*, a vocabulary ruler under the cards stretches off both edges of the frame.

**P2-S3.2: Scores, graphs and models**
- In biology, two gene sequences are compared by **edit distance**: how many insertions, deletions and substitutions turn one into the other, their alignment. That score isn't always a valid kernel. The fix: pick M templates, describe each object by its scores against all of them, and take the dot product of those score vectors. That's the **empirical kernel map**, and it's always valid.
- If all you know is a yes-or-no score, say whether two proteins interact, draw a graph and call two nodes similar if they're joined by short paths, or many: the **diffusion kernel**.
- And if p(x) is a model of how likely an x is, `p(x)p(y)` is a kernel: high when both are likely under the same model. Learn the model's parameters, and that's the **Fisher kernel**.

*Animation, slide P2-3-2 · Scores, graphs and models*
- Two short strings of gene letters, one above the other (*illustration*).
- On *alignment*, `uvTranslate`, the video's only texture slide, scrolls the lower string's letters along under the upper one until they line up best. Matches light gold, substitutions rose, and a gap opens for an insertion. A counter reads the edits: `3`.
- On *templates*, three small template strings line up on the left, and the object becomes a column of three scores beside them.
- On *diffusion kernel*, the strings give way to a small graph of protein nodes; between two unlinked nodes, several short paths light one after another.
- On *Fisher kernel*, a small sequence model's state diagram sets in the corner.

## P2-S4. Combining kernels (~1.8 min) *[§14.8, eqs. 14.34–14.40]*

**P2-S4.1: Sums and products**
- New kernels come from old: if K₁ and K₂ are valid, so are `cK₁`, `K₁ + K₂` and `K₁ · K₂`.
- Different kernels can look at different parts of the input. Summing a kernel on representation A and one on B is the same as a dot product on the two concatenated. So kernels fuse sources: in speech recognition, one kernel on the sound and one on video of the lips, in a single classifier.

*Animation, slide P2-4-1 · Sums and products*
- Two small Gram matrices sit side by side, `K_A` and `K_B`, for the same five examples. A `+` between them; they slide together and their cells add into one matrix `K`.
- Under them, the matching feature vectors `φ_A(x)` and `φ_B(x)` slide end to end into one long vector. A brace reads *a sum of kernels = a dot product of the joined features*.
- On *sound and video of the lips*, the two matrices get icons: a waveform and a mouth.

**P2-S4.2: Learning the weights**
- Average several kernels and you needn't choose one. Better, weight them, `K = Σ ηᵢKᵢ` with every `ηᵢ ≥ 0`, and learn the weights along with the α's: **multiple kernel learning**. With `Σ ηᵢ = 1` the combination is convex; without, conic.
- After training, each weight says how useful its kernel was. And the weights can depend on the input, `ηᵢ(x)`, like a gate: a different mix of similarities in different regions.

*Animation, slide P2-4-2 · Learning the weights*
- Three kernel swatches, each with its own colour: a polynomial's in blue, a Gaussian's in red, a string kernel's in green. Their mix shows in a single swatch beside them.
- On *learn the weights*, `hue`, the video's only hue rotation, swings the mixed swatch's colour as the three η sliders move during training. It settles on mostly red with a little blue: `η = 0.7, 0.3, 0.0`, and the green swatch dims.
- On *depend on the input*, the mixed swatch becomes a plane, its hue shifting smoothly from region to region: a different mix in each.

## P2-S5. Many classes (~2.2 min) *[§14.9, eqs. 14.41–14.42]*

**P2-S5.1: One against the rest**
- With K > 2 classes, the simplest way is **one-vs-all**: K two-class machines, each separating one class (labelled +1) from all the others (−1). At test time, compute all K and take the largest.
- An SVM's output isn't a probability. Fit a sigmoid to one machine's output to make it one; or train a softmax layer on the K outputs to get K posteriors. Train that layer on different data from the machines, or it will overfit.

*Animation, slide P2-5-1 · One against the rest*
- A plane with three clusters: teal, amber and violet.
- On *all the others*, `colorKey`, the video's only keying, keys out amber and violet together: both are replaced by one flat grey, so the frame shows teal against *rest*. A road separates them.
- The key moves on: amber against grey, then violet against grey, each with its own road. The three roads overlay, and on *take the largest*, the plane fills with three regions by the largest output.
- On *softmax*, three output bars become three probabilities that sum to 1.

**P2-S5.2: Pairs, codes, one big problem**
- Or train one machine for every pair of classes, on those two classes' examples only: K(K − 1)/2 machines, but each problem is smaller and easier.
- Both are special cases of **error-correcting output codes**, which split a multiclass problem into a set of two-class ones; SVMs, being two-class, fit them well, and machines can be added for pairs that stay confused.
- Or write one multiclass problem: minimize the sum of all K weight norms plus the slacks, requiring each example's own class to beat every other by at least 2. It's neat, but it has K·N variables in one problem; one-vs-all solves K problems of N each, and is generally preferred.

*Animation, slide P2-5-2 · Pairs, codes, one big problem*
- **A code table** builds: classes as rows, machines as columns, cells `+1`, `−1` or blank.
  - For one-vs-all, a K × K table with `+1` on the diagonal and `−1` elsewhere.
  - For pairwise, a K × K(K−1)/2 table, each column with one `+1`, one `−1` and blanks.
  - On *error-correcting*, a longer table with mixed columns; a test example's outputs form a row that's compared to every class's row, and the closest row lights.
- On *one multiclass problem*, all the columns merge into one tall block labelled `K·N variables`.

**P2-S5.3: Pause: how many machines?**
- *Pause beat 6.* Ten classes, a thousand examples, a hundred per class. How many SVMs does one-vs-all train, and on how many examples each? Pairwise? And how many variables does the single multiclass problem have?
- *After the pause:* one-vs-all trains ten machines, each on all thousand. Pairwise trains ten times nine over two, forty-five machines, each on two hundred. The single problem has ten times a thousand: ten thousand variables at once. That's why one-vs-all is usually preferred.

*Animation, slide P2-5-3 · Pause: how many machines?*
- **During the countdown:** ten coloured dots in a row for the classes, `N = 1,000`, `100 per class`, and three blank answer slots: *one-vs-all*, *pairwise*, *single problem*. The ring runs, and nothing else moves.
- **Answer:** the slots fill: `10 machines × 1,000`; `45 machines × 200`; `10,000 variables`. Under each, a bar whose length is its largest single problem: 1,000, 200, 10,000. The last bar runs off the frame.

## P2-S6. Close (~0.6 min) *[§14.5–14.9 recap]*

**P2-S6.1: Similar enough**
- Every dot product becomes a kernel, and the widest-margin line bends. Pick a standard kernel, or build one from what your application calls similar; add them, weight them, learn the weights. And for many classes, use many two-class machines.

*Animation, slide P2-6-1 · Similar enough*
- The road from P2-0-1 returns. Its swap chip flips to `K(xᵗ, x)` and stays, and the straight road bends into the XOR hyperbolas, then into a Gaussian shoreline, then holds.
- The one-line answer sets: *Swap every dot product for a similarity, and the line bends.*

---

# PART 3 · One Recipe, Five Jobs

## P3-S0. Cold open (~1.0 min) *[§14.1, §14.2–14.3 refresher]*

**P3-S0.1: The recipe**
- A support vector machine for two classes takes the widest margin between them: it minimizes `½‖w‖²`, a smoothness penalty, plus C times the slack of the examples that fall short of the margin. Its dual has one multiplier per example; most are zero; the rest, the support vectors, define the answer. And every dot product can be a kernel.
- Margin, slack, smoothness, dual, support vectors: that recipe isn't only for classes.

*Animation, slide P3-0-1 · The recipe*
- **The recipe card** (recurring element 5) sets in three lines: *margin* · *slack* · *½‖w‖²*. Beside it, the road (recurring element 1) across a two-class plane, with its ringed support vectors (recurring element 2).
- On *isn't only for classes*, the card's middle line flickers, as if waiting to be rewritten.

**P3-S0.2: What's ahead**
- Fitting a curve; putting things in order; spotting outliers; learning a distance; and reducing dimensions.

*Animation, slide P3-0-2 · What's ahead*
- Five copies of the recipe card fan out like a hand of cards, each with its middle line rewritten: *a tube*, *pairs*, *a sphere*, *neighbours*, *variance*.
- The title sets above: *One Recipe, Five Jobs*.

## P3-S1. Regression (~3.6 min) *[§14.10, eqs. 14.43–14.51, Figs. 14.6–14.9]*

**P3-S1.1: Tolerate small errors**
- For regression, start with a line, `f(x) = wᵀx + w₀`. Usual regression squares the error.
- Support vector regression uses the **ε-sensitive loss** instead: zero for errors smaller than ε, and `|r − f(x)| − ε` beyond. Small errors are forgiven, and large ones count linearly, not squared.
- So it's more tolerant of noise and more robust to outliers. And like the hinge loss, it has a region of zero loss, which is where sparseness comes from.

*Animation, slide P3-1-1 · Tolerate small errors*
- Two loss curves over the error from −8 to 8: the squared parabola climbing to 64, and the ε-sensitive one, flat at zero across a narrow band and then two straight lines.
- **A heavy outlier** is dropped onto a small regression plot beside them: under the squared loss, the fitted line tilts hard towards it; switched to the ε-sensitive loss, the line swings most of the way back.

**P3-S1.2: The tube**
- Put a tube of half-width ε round the line. Points inside cost nothing. Points outside get a slack: `ξ₊` above, `ξ₋` below, two kinds so both stay positive.
- Minimize `½‖w‖² + C Σ (ξ₊ᵗ + ξ₋ᵗ)`, requiring `rᵗ − (wᵀxᵗ + w₀) ≤ ε + ξ₊ᵗ` and `(wᵀxᵗ + w₀) − rᵗ ≤ ε + ξ₋ᵗ`. It's two hinges back to back.

*Animation, slide P3-1-2 · The tube*
- The recipe card's middle line rewrites: *slack* → *slack outside a tube*.
- A scatter of points with the fitted line in gold. On *a tube*, `lines`, the video's only hatching, fills the band within ε of the line with fine diagonal strokes: a zone stamped *no cost*.
- Points outside get vertical rose rods to the tube's edge: upward rods labelled `ξ₊`, downward ones `ξ₋`.
- On *two hinges back to back*, two hinge shapes slide in from either side and join at their flat parts, forming the ε-sensitive loss's outline.

**P3-S1.3: Who's a support vector**
- Solve the dual and there's a pair of multipliers per example, α₊ and α₋. Points inside the tube have both zero: they're fitted well enough. The support vectors are the rest, of two kinds: points on the tube's edge, with a multiplier between zero and C, used to find w₀; and points outside it, with a multiplier equal to C.
- The fit is a weighted sum of the support vectors: `f(x) = Σ (α₊ᵗ − α₋ᵗ)(xᵗ)ᵀx + w₀`. Swap the dot product for a kernel and the tube bends: a polynomial kernel fits a polynomial, a Gaussian one a smooth curve, like a smoother that keeps only a subset of the data.
- There's a ν version too: fix the fraction of support vectors instead of ε. C is still needed.

*Animation, slide P3-1-3 · Who's a support vector*
- The hatched tube from P3-1-2 (*data ours, after the source's figure: C = 10, ε = 0.25*). Points inside wear no mark. Points on the edges get white rings; points outside get white squares.
- On *swap the dot product*, the tube's centre line bends into a parabola, then into a Gaussian wiggle, the rings and squares reassigning at each step.
- A small `ν` chip sets in the corner with `C still needed`.

**P3-S1.4: Pause: what does the tube forgive?**
- *Pause beat 7.* With epsilon a quarter, four residuals: point one, point two five, point six and minus one. What's the epsilon-sensitive loss for each, and the squared error? Which are support vectors?
- *After the pause:* epsilon-sensitive: zero, zero, point three five, point seven five. Squared: point zero one, point zero six two five, point three six, one. The first is inside the tube: alpha zero. The second is on its edge: a support vector. The last two are outside: support vectors with alpha equal to C.

*Animation, slide P3-1-4 · Pause: what does the tube forgive?*
- **During the countdown:** a short horizontal tube of half-width 0.25, with four points at vertical offsets 0.1, 0.25, 0.6 and −1.0 from its centre line, and a two-column table, *ε-loss* and *squared*, empty. The ring runs, and nothing else moves.
- **Answer:** the table fills row by row: `0 · 0.01`, `0 · 0.0625`, `0.35 · 0.36`, `0.75 · 1`. A ring settles on the edge point; squares settle on the two outside points.

## P3-S2. Ranking (~2.0 min) *[§14.11, eqs. 14.52–14.55]*

**P3-S2.1: Pairs as examples**
- In ranking, the data are pairs: "u should come before v", so u's score must be higher than v's. Treat each such pair as one example t.
- Require a margin: `wᵀxᵘ ≥ wᵀxᵛ + 1 − ξᵗ`, and minimize `½‖w‖² + C Σ ξᵗ`. There's a constraint for every ordered pair, so up to N² of them.
- Rewrite it as `wᵀ(xᵘ − xᵛ) ≥ 1 − ξᵗ`: classify the difference vectors. Any two-class kernel machine can rank, though faster methods exist. Satisfied pairs have α = 0; pairs in the right order but inside the margin, and misranked pairs, are the support vectors. The score of a new x is `Σ αᵗ (xᵘ − xᵛ)ᵀx`.

*Animation, slide P3-2-1 · Pairs as examples*
- The recipe card's middle line rewrites: *slack* → *slack per pair*.
- Five items as points on a plane, with arrows for three preferences: *u before v*.
- On *classify the difference vectors*, `xyTranslate`, the video's only whole-layer slide, shifts each pair's layer so that v lands on the origin: u ends where `xᵘ − xᵛ` is. The three difference points gather near the origin, on one side of a gold line through it.
- A dashed margin line sets at `wᵀz = 1`; one difference point sits inside it and gets a ring.

**P3-S2.2: Pause: a pair to rank**
- *Pause beat 8.* The weights are one-two. Example u, two-one, should rank above v, one, one point two. Is the constraint met? What's the slack?
- *After the pause:* the scores are four and three point four: the right order, but only by point six, less than the margin of one. The slack is point four. As a classification, the difference, one, minus point two, scores point six: inside the margin.

*Animation, slide P3-2-2 · Pause: a pair to rank*
- **During the countdown:** `w = (1, 2)`, `xᵘ = (2, 1)`, `xᵛ = (1, 1.2)` and the constraint `wᵀxᵘ ≥ wᵀxᵛ + 1 − ξ`. The ring runs, and nothing else moves.
- **Answer:** two score bars rise side by side, `4` and `3.4`. A bracket between their tops reads `0.6`; a dashed line one unit above the lower bar shows the gap still needed, `0.4`, filled rose: `ξ = 0.4`.

## P3-S3. Outliers (~2.6 min) *[§14.12, eqs. 14.56–14.62, Figs. 14.10–14.11]*

**P3-S3.1: The smallest sphere**
- With examples of one class only, find a boundary round the high-density region instead: anything outside is a novelty, or an outlier. This is **one-class classification**.
- Take a sphere with centre a and radius R. Enclose as much of the data as possible while keeping R small: minimize `R² + C Σ ξᵗ`, requiring `‖xᵗ − a‖² ≤ R² + ξᵗ`. Only points outside get slack.
- In the dual, the multipliers sum to 1 and the centre is their weighted average, `a = Σ αᵗxᵗ`. Typical points inside have α = 0. Points on the sphere have α between zero and C, and set R. Points outside have α = C: the outliers. A new x is an outlier if `‖x − a‖² > R²`.

*Animation, slide P3-3-1 · The smallest sphere*
- The recipe card's middle line rewrites: *margin* → *radius*.
- A single cloud of grey points with two strays.
- On *keeping R small*, `irisWipe`, the video's only iris, closes in from the edges of the frame as a circle, its edge drawn in gold. It slows as it meets the cloud and stops where shrinking further would cost more slack than it saves. The points it rests on get white rings; the two strays left outside get white squares and slack rods to the circle.
- A dot marks the centre a, with fine threads to the ringed points: `a = Σ αᵗxᵗ`.

**P3-S3.2: Beyond spheres**
- Swap the dot products for a kernel and the boundary needn't be a sphere. A polynomial kernel of degree 2 gives any quadratic surface. A Gaussian kernel gives a union of local spheres.
- With a Gaussian kernel, the test becomes `Σ αᵗ K(x, xᵗ) < R_c` for some constant: like a kernel density estimate with a threshold, except that only the support vectors are kept.
- There's an equivalent ν version that uses the usual `½‖w‖²` smoothness instead.

*Animation, slide P3-3-2 · Beyond spheres*
- The cloud and its circle. On *a union of local spheres*, the circle melts into a blobby outline that hugs the cloud's real shape, with two lobes (*after the source's figure, spreads 1 and 0.1*). The ringed points reassign to the new edge.
- A new grey point appears well outside the outline. On *outlier*, `starburst`, the video's only burst of rays, fires briefly from it in rose, and a tag reads `Σ αᵗK(x, xᵗ) < R_c`.

**P3-S3.3: Pause: inside or out?**
- *Pause beat 9.* A one-class machine learned a circle centred at zero-zero with radius two. Classify one-one, two-one and zero-two.
- *After the pause:* the squared distances are two, five and four, against a radius squared of four. One-one is inside. Two-one is an outlier. Zero-two is exactly on the boundary.

*Animation, slide P3-3-3 · Pause: inside or out?*
- **During the countdown:** the circle of radius 2 centred at the origin on a grid, and three grey test points at (1, 1), (2, 1) and (0, 2). The ring runs, and nothing else moves.
- **Answer:** a straight thread reaches from the centre to each point, labelled with its squared length: `2`, `5`, `4`, against a chip `R² = 4`. Each point recolours: teal *inside*, rose *outlier*, gold *on the boundary*.

## P3-S4. Learning a distance (~1.6 min) *[§14.13, eqs. 14.63–14.66]*

**P3-S4.1: Large margin nearest neighbour**
- A k-nearest-neighbour classifier is only as good as its distance. Learn the distance with a margin. Among the neighbours of xⁱ, a **target** xʲ shares its class; an **impostor** xˡ doesn't. Require the impostor to be farther, by a margin of 1: `D(xⁱ, xˡ) ≥ D(xⁱ, xʲ) + 1 − ξ`. Each triple is a ranking constraint.
- Minimize the distances to targets, plus the slacks of the impostors, using a Mahalanobis distance `(x − y)ᵀM(x − y)` with M to learn. This is **LMNN**, the large margin nearest neighbour; it's convex, with a single minimum.
- With many inputs and few examples, factor `M = LᵀL` with L k × d, k < d: a Euclidean distance after projecting to k dimensions. That's **large margin component analysis**, no longer convex.

*Animation, slide P3-4-1 · Large margin nearest neighbour*
- The recipe card's middle line rewrites: *margin* → *margin between distances*.
- A point xⁱ at the centre, its target xʲ at (1, 0) in teal, and an impostor xˡ at (0, 0.8) in amber, closer. Distance tags: `1` and `0.64`, the impostor's in rose.
- On *learn the distance*, `barrelDistortion`, the video's only lens warp, bends the plane's grid: the vertical direction stretches two-fold around xⁱ (M = diag(1, 4) weights vertical differences four times as much in squared distance) while the horizontal holds. The impostor is carried outward; its tag rises to `2.56`, past the dashed `1 + 1 = 2` line, and turns gold. The label `M = diag(1, 4)` sets.

## P3-S5. Kernel PCA (~1.8 min) *[§14.14, eq. 14.67, Fig. 14.12]*

**P3-S5.1: Principal components of similarities**
- PCA projects data onto the directions of largest variance, the eigenvectors of the d × d covariance. When the space of φ(x) has more dimensions than there are examples, work with the N × N matrix instead: the kernel matrix.
- **Kernel PCA** takes the eigenvectors cᵢ and eigenvalues λᵢ of the kernel matrix; example t's new coordinates are `√λⱼ cⱼᵗ`. It's linear PCA in the kernel's space, which is curved in the original one.
- For example, with a quadratic kernel, two of five dimensions keep 80 % of the variance, and a linear SVM there does the job. With a Gaussian kernel, the eigenvalues needn't fall off, so it may not reduce much.
- It's multidimensional scaling with kernel values as similarities: with two dimensions, you can see how a kernel defines similarity. Discriminant and correlation analyses can be kernelized too, and some nonlinear embeddings turn out to be kernel PCA with a particular kernel.

*Animation, slide P3-5-1 · Principal components of similarities*
- The recipe card's middle line rewrites: *slack* → *variance*.
- A 3-D-looking floating sheet of points, the data in the kernel's space, hovers above a flat floor.
- On *two of five dimensions*, `dropShadow`, the video's only cast shadow, throws the points' shadow onto the floor from straight above: a 2-D scatter in which the two classes separate cleanly. A straight gold road draws across the shadow, with its margins (*after the source's figure*).
- A small bar chart of eigenvalues sets in the corner: the first two bars together are labelled `80 %`.
- On *a Gaussian kernel*, the bars flatten into a long, slowly falling row.

## P3-S6. Close (~1.0 min) *[§14.15 Notes]*

**P3-S6.1: Why kernel machines**
- Mapping data to new features is an old idea. What's new is a learner whose parameters are written in terms of a subset of the training data: the dual. So the features are never computed, and the cost is bounded by the number of examples.
- The solution is sparse, unlike k-nearest neighbours or kernel density estimates, which keep everything. Kernels work on data that aren't vectors. And the problem is convex, with one optimum, solved without the guesswork of training a neural network.
- And underneath it is a different idea of data: an example is described not by its own attributes, but by how similar it is to the others.

*Animation, slide P3-6-1 · Why kernel machines*
- The five rewritten recipe cards from P3-0-2 stack back into one, its three lines restored: *margin · slack · ½‖w‖²*.
- On *sparse*, a field of grey examples thins out until only a few white-ringed ones remain.
- On *how similar it is to the others*, one example's coordinates (its attribute list) dissolve, replaced by a row of similarity values to the rest: a row of a Gram matrix.
- The one-line answer sets: *Margin, slack, dual, support vectors: one recipe, five jobs.*

---

## Storyboard notes (2026-12-12)

Built by three parallel agents, one per part, in `partN/video` (copied from *Long and Thin*'s layout, `node_modules` symlinked). Timing is estimated from the script; nothing is voiced. Stills are in `partN/storyboard/index.html`. The countdown ring is the kit's amber, not violet.

**Part 1 (19 scenes, ~15:07 estimated):**
- Every number is computed and asserted in `src/svm.ts`: the running plane and its two removals, all three pauses, and the losses.
- The C-grid solutions are cached in `src/csol.json` (`node tools/csol.mjs`) and re-checked on load.
- Effects: wave S0201, cornerPin S0401, vignette S0403, invert S0502, saturation S0504, lut S0601.
- The overlapping data is generated and labelled as an illustration: slacks at C = 1 are 1.92, 0.59, 0.45, 0.31, 0.02; validation is best at C = 0.1.
- Corrections found: a larger C gives fewer support vectors (A.26); removing (4, 4) adds two support vectors (A.2); 0/1 loss at y = 0 (A.27).
- "Lagrange multiplier" is said once, as a term.

**Part 2 (18 scenes, ~12:29 estimated):**
- Maths is in `src/svm.mjs`, asserted: XOR Gram eigenvalues and α = 1/8, query −1, φ·φ = 36, Gaussian values, sigmoid eigenvalues, multiclass counts.
- The polynomial inset and the Gaussian spreads are real kernel-SVM fits on illustrative points. The C × s² grid is a real 3-fold cross-validation (best C = 1, s² = 2).
- Effects: gridlines S0103, liquidContours S0204 (a texture filling the computed regions; the shoreline is drawn on top), pattern S0301, uvTranslate S0302, hue S0402, colorKey S0501.
- The Mahalanobis caution was corrected (A.13).
- `tools/stills.mjs` now renders at full size and downscales: effects crashed in half-size viewports. `Fx` skips effects while fully transparent.

**Part 3 (14 scenes, ~11:05 estimated):**
- Numbers are in `src/calc.mjs`, asserted in `motifs.tsx`.
- The tube (C = 10, ε = 0.25), the polynomial and Gaussian tubes, and the one-class circle, quadratic and Gaussian outlines are real fits on our data.
- Kernel PCA uses a disc inside a ring: the top two of five dimensions keep 79.2 %, so the narration says "about seventy-nine percent".
- The loss plot uses ε = 1 for visibility, labelled.
- Effects: lines S0102, xyTranslate S0201, irisWipe S0301, starburst S0302, barrelDistortion S0401, dropShadow S0501.
- LMNN narration says "weights vertical differences four times as much" (lengths double).

**Videos (2026-12-12).** All three parts were voiced with Clyde on eleven_v4 (about 30k characters billed) and rendered at 1080p30. Each `partN/out/the-widest-margin-partN.mp4` is hard-linked as `partN/deck/video.mp4`, next to `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`. The storyboards were rebuilt at voiced timing (109 / 88 / 88 stills). Each `tools/meta.mjs` maps spoken forms to written ones in the captions (SVM, x₁, (1, 5), (−1, −1), xᵗ, XOR, K₁, LMNN, PCA, ν).

- **Part 1, The Widest Margin: 14:00**, 19 scenes, 8 chapters (0:00 Cold open, 0:49 Why kernel machines, 2:01 The margin, 4:22 Finding it by eye, 6:38 The dual, 8:48 Overlapping classes, 12:39 A second dial, 13:32 Close).
  - Speech-to-text: S0701 was reworded ("every step of the dual touched the data") because "used the" was swallowed.
  - Review fixes: the margin band is clipped to the plot grid instead of overhanging the axes. The S0402 caption switches to "(xᵗ)ᵀxˢ alone" when the signs drop. stills.mjs now renders at full size, like Part 2.
- **Part 2, Similar Enough: 12:02**, 18 scenes, 7 chapters (0:00 Cold open, 0:41 The kernel trick, 2:42 The standard kernels, 6:48 Kernels built for the application, 8:21 Combining kernels, 9:25 Many classes, 11:37 Close).
  - Speech-to-text: S0102 now says "x sub t" and "x sub s", which had been read as "x minus t".
  - Review fixes: in S0203, labels on steep lines sit to the left (6.25 is no longer struck through). In S0502, the "codes: illustration" tag shows only with the code table.
  - Its sheet.mjs crashes when tiling several effect scenes per sheet, so full-size stills were reviewed instead.
- **Part 3, One Recipe, Five Jobs: 10:25**, 14 scenes, 7 chapters (0:00 Cold open, 0:48 Regression, 3:41 Ranking, 5:18 Outliers, 7:14 Learning a distance, 8:26 Kernel PCA, 9:32 Close).
  - Speech-to-text: nothing was re-voiced; the differences were spelling variants only.
  - Review fixes:
    - S0201: the ranking labels were moved apart.
    - S0401 and S0501: on-screen "L M N N" and "P C A" now read LMNN and PCA.
    - S0104: the residual labels were moved off the markers.
    - S0303: the (1, 1) label was moved off the radius line.
- **Open (minor):**
  - ‖w‖ reads a little like "lwl" in small mono.
  - In P1 S0504, the 10³ label touches its tick.
  - In P2 S0101, the XOR corner badges show x₁x₂, not the class.

## Appendix A: Facts checked, and source notes

All numbers were computed by script (`scratchpad/ml14/check.py`).

1. **Running plane, Part 1.** Class +1: (2, 2), (0, 3), (1, 0), (0, 1); class −1: (4, 4), (6, 4), (4, 6), (6, 6). Closest hull points (2, 2) and (4, 4), distance 2√2. `w = (−1/2, −1/2)`, `w₀ = 3`, margin `2/‖w‖ = 2/0.7071 = 2.83`. `g` at the eight points: 1, 1.5, 2.5, 2.5; −1, −2, −2, −3. α = 1/4 on (2, 2) and (4, 4), zero elsewhere; all KKT conditions hold (α ≥ 0, Σ αr = 0, w = Σ αrx, r·g ≥ 1, α(r·g − 1) = 0), so it's optimal. `w₀ = r − wᵀx` gives 3 from both support vectors.
2. **Removing points.** Without (6, 6): identical solution. Without (4, 4): closest points (2, 2) and (5, 5), `w = (−1/3, −1/3)`, `w₀ = 7/3`, margin 3√2 = 4.24; (5, 5) is mid-edge, so (6, 4) and (4, 6) both become support vectors.
3. **Pause 1.** `(6, 8, −20) / 5 = (1.2, 1.6, −4)`; `‖w‖ = 2`; margin 1.
4. **Pause 2.** Hull closest points (3, 3) and (6, 6), distance 3√2. `w = (−1/3, −1/3)`, `w₀ = 3`. r·g at the six points: 1, 1, 2.33 (class +1); 1, 2, 2.33 (class −1). α = 1/18, 1/18, 0, 1/9, 0, 0; KKT verified. The structure deliberately matches Quiz 5's (two support vectors on one hull's edge, one corner on the other) with different numbers.
5. **Convex-hull method** *(not in the source)*. For separable data, the hard-margin SVM's hyperplane is the perpendicular bisector of the closest pair of points of the two convex hulls, and the margin equals their distance. Verified on both examples above against the KKT conditions.
6. **Pause 3.** `g = x₁ − 2` at 4, 3, 2.5, 1: g = 2, 1, 0.5, −1; ξ = 0, 0, 0.5, 2.
7. **Losses at y = −2, 0, 0.5, 1, 2 (r = +1).** 0/1: 1, 1, 0, 0, 0. Hinge: 3, 1, 0.5, 0, 0. Squared: 9, 1, 0.25, 0, 1. Cross-entropy `log(1 + e^(−y))`: 2.13, 0.69, 0.47, 0.31, 0.13.
8. **Source error, Fig. 14.3 caption.** Cross-entropy is given as `log(1/(1 + exp(−yᵗ)))`, which is negative. The plotted curve is `log(1 + exp(−y))` (2.13 at y = −2, matching the figure). The video shows the plotted form.
9. **Source error, Fig. 14.2 caption, case (d).** "ξᵗ = 1 + g(xᵗ) > 1" for a misclassified example of class +1. With r = +1, `ξ = 1 − g(x)`, which exceeds 1 because g < 0 (equivalently, `1 + |g|`). The video says "slack more than one".
10. **Pause 4.** `(1·3 + 2·1 + 1)² = 36`. `φ(1, 2) = (1, 1.414, 2.828, 2.828, 1, 4)`, `φ(3, 1) = (1, 4.243, 1.414, 4.243, 9, 1)`; products 1, 6, 4, 12, 9, 4; sum 36.
11. **XOR, Part 2.** Gram matrix under `(xᵀy + 1)²`: 9 on the diagonal, 1 elsewhere; eigenvalues 12, 8, 8, 8 (positive definite). With all four points on the margin, the KKT system gives α = 1/8 each and `w₀ = 0`; g = −1, 1, 1, −1 at the four training points. Query (2, 0.5): kernel values 12.25, 6.25, 0.25, 2.25; g = (−12.25 + 6.25 + 0.25 − 2.25)/8 = −1 = −x₁x₂.
12. **Gaussian kernel values** `exp(−d²/2s²)` at d = 0.5, 1, 2: s² = 2: 0.94, 0.78, 0.37; s² = 0.5: 0.78, 0.37, 0.018; s² = 0.25: 0.61, 0.14, 0.0003; s² = 0.1: 0.29, 0.0067, 0.
13. **Source qualification: the sigmoid kernel and general distances** (the Mahalanobis kernel with a fixed S is always valid; corrected from an earlier draft of P2-S2.5 during the storyboard). The source lists `tanh(2xᵀxᵗ + 1)` among "the most popular" kernels without a caveat, and offers `exp(−D(xᵗ, x)/2s²)` "for some distance function". Neither is positive semidefinite in general. Points (0.1, 0), (−0.1, 0), (3, 0) give a sigmoid-kernel Gram matrix with eigenvalues 2.24, 0.49, −0.19. The video adds the caution in one line.
14. **Source inconsistency, kernel trick.** §14.5 drops the bias ("we do not use a separate w₀; we assume z₁ = ϕ₁(x) ≡ 1") but keeps the dual constraint `Σ αᵗrᵗ = 0`, which comes only from the derivative with respect to a separate w₀. The video keeps a separate bias throughout, as in Quiz 5.
15. **Source error, multiclass (§14.9).** "The output for the correct class should be at least +1, the output of any other class should be at least −1": the second should be *at most* −1. Strictly, the constraint `w_zᵀx + w_z0 ≥ wᵢᵀx + wᵢ0 + 2 − ξ` only fixes the gap, not the levels. The video says "beat every other by at least 2".
16. **Pause 6.** One-vs-all: 10 machines × 1,000 examples. Pairwise: 45 × 200. Single problem: 10 × 1,000 = 10,000 variables.
17. **Pause 7.** ε = 0.25: ε-loss 0, 0, 0.35, 0.75; squared 0.01, 0.0625, 0.36, 1.
18. **Source error, ranking (§14.11).** "For the ones that are satisfied but are in the margin, we have 0 < ξᵗ < 1 and αᵗ < C." In a soft-margin dual, any positive slack forces its μ to zero and so α = C, exactly as the classification case (c) says (Fig. 14.2). The video says: pairs inside the margin and misranked pairs are support vectors, without the α < C claim.
19. **Pause 8.** Scores `wᵀxᵘ = 4`, `wᵀxᵛ = 3.4`; difference 0.6; ξ = 0.4; `xᵘ − xᵛ = (1, −0.2)`.
20. **Illustrations** (drawn, not in the source, labelled on screen): the running plane and the Part 1 pause datasets; the jittered test point (P1-2-1); the density mountains (P1-1-1); the two documents (P2-3-1); the gene strings and the protein graph (P2-3-2); the five-item ranking plane (P3-2-1); the one-class cloud (P3-3-1); the target and impostor (P3-4-1); the regression and kernel-PCA data, drawn after the source's figures.
21. **Pause 9.** Squared distances 2, 5, 4 against R² = 4.
22. **LMNN toy.** Euclidean: target 1, impostor 0.64 (violated). With `M = diag(1, 4)`: target 1, impostor 2.56 ≥ 2 (satisfied).
23. **Kernel PCA "two of five".** A degree-2 polynomial kernel in two inputs has six features, one of them the constant 1; after centring, five remain. That's the source's "out of five". The source's eigenvector formula leaves out centring the kernel matrix, which kernel PCA requires; the video doesn't show the formula's details.
24. **Other source notes, not shown:**
    - Fig. 14.2 caption, case (b): "αᵗ < C"; precisely `0 ≤ αᵗ ≤ C` (a point exactly on the margin may have α = 0).
    - §14.3: "misclassified if ξ ≥ 1" and "the number of misclassifications is #{ξᵗ > 1}" disagree at ξ = 1 (a point exactly on the boundary).
    - The error bound `E_N[P(error)] ≤ E_N[# support vectors]/N` is the leave-one-out form; strictly, the left side is the error of a machine trained on N − 1 examples.
    - §14.12 calls `R²` a smoothness measure "proportional to the radius"; it's the radius squared. "xᵗx − 2aᵀx" should read "xᵀx − 2aᵀx". Both panels of Fig. 14.11 are labelled (a).
    - §14.13 calls LMNN "convex (more specifically, positive semi-definite)": it's a semidefinite program, convex in M under the constraint that M is positive semidefinite.
    - §14.1 says convex problems may "still require an iterative process"; the Notes say "we do not need any iterative optimization procedure as we do in neural networks". The dual QP is solved iteratively in practice; the difference is that there's one optimum. The video says "without the guesswork".
26. **Source error, C and the number of support vectors (§14.3).** "If [C] is too large, we have a high penalty for nonseparable points, and we may store many support vectors and overfit." With a soft margin, a larger C narrows the margin and leaves fewer examples inside it: on the storyboard's overlapping data, 24 of 24 examples are support vectors at C = 10⁻³ and 5 of 24 at C = 10³. Overfitting at large C is real; the support-vector count goes the other way. Found while building the Part 1 storyboard.
27. **0/1 loss at y = 0** counts as an error (1), as in A.7.
28. **Citations, on screen only, if at all:** none planned. The source cites Vapnik (1995, 1998); Cortes and Vapnik (1995); Schölkopf et al. (2000, 2001); Platt (1999); Weston and Watkins (1998); Dietterich and Bakiri (1995); Tax and Duin (1999); Weinberger and Saul (2009); Jaakkola and Haussler (1999); Gönen and Alpaydın (2008, 2011).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Spoken |
|---|---|
| SVM, SVMs | S V M, S V Ms |
| ν, ν-SVM | nu, nu S V M |
| ε | epsilon |
| ξ | slack (never "xi" in narration) |
| α | alpha |
| w₀ (b) | the bias |
| ‖w‖ | the length of w |
| Lagrange | la-GRAHNJ |
| Mahalanobis | mah-HAH-lah-NO-biss |
| Gram matrix | gram matrix |
| LMNN | L M N N |
| PCA | P C A |
| tanh | tanch |
| XOR | ex-or |
| 10⁻⁶ … 10⁶ | ten to the minus six … ten to the six |

## Appendix C: Build plan

1. Storyboard each part from this outline, one scene per beat, in `products/the-widest-margin/partN/video/`, after *Long and Thin*'s layout (`node_modules` symlinked).
2. Put every dataset and number in `src/motifs.tsx`, with asserts matching Appendix A (the hulls, the KKT checks, the XOR kernel sums, the loss values).
3. Voice with Clyde on eleven_v4; run STT and check every pause answer word for word.
4. Render, check contact sheets at every cue and scene end, then add each part to the viewer (`intro-ml`, a new `ch14` chapter, three videos) and to `VIDEO_INDEX.md`.

**Built (2026-12-12):** this outline, with animations: three parts, 22 sections, 51 beats, 9 pause beats; every number computed (Appendix A).

## Appendix D: Decisions

1. **Three parts, not two.** The test material (Part 1 and the first half of Part 2) gets room for worked pauses; the extensions get their own part.
2. **The convex-hull beat is added, and flagged.** It isn't in the source, but Quiz 5 asks for it, and it's the fastest hand method. Its claim is verified (A.5).
3. **The bias is called w₀ and shown once as `w₀ (b)` per part,** to match both the source and the quiz.
4. **KKT, by name, is left out.** The narration says "because the problem is convex, the two orders agree".
5. **Cuts if a part runs long:**
   - Part 1: P1-S1.2 to one sentence (−0.6 min); P1-S6 to one sentence inside P1-S5.4 (−0.8 min).
   - Part 2: P2-S2.5 (−0.7 min); the code table in P2-S5.2 (−0.5 min).
   - Part 3: P3-S4 (−1.6 min); the last bullet of P3-S5.1 (−0.4 min).

## Appendix E: Coverage of the source

| Section | Where |
|---|---|
| §14.1 Introduction (five reasons) | P1-S1 |
| §14.2 Optimal separating hyperplane, dual, support vectors, w₀, test | P1-S2, P1-S4 (and the added P1-S3) |
| §14.3 Soft margin, four cases, error bound, hinge loss, choosing C | P1-S5 |
| §14.4 ν-SVM | P1-S6 |
| §14.5 Kernel trick, Gram matrix | P2-S1 |
| §14.6 Vectorial kernels: polynomial, Gaussian, Mahalanobis, any distance, sigmoid | P2-S2 |
| §14.7 Defining kernels: bag of words, edit distance, empirical kernel map, diffusion, p(x)p(y), Fisher | P2-S3 |
| §14.8 Multiple kernel learning, localized kernels | P2-S4 |
| §14.9 Multiclass: one-vs-all, posteriors, pairwise, ECOC, single problem | P2-S5 |
| §14.10 Regression: ε-sensitive loss, tube, dual, kernels, ν-SVR | P3-S1 |
| §14.11 Ranking | P3-S2 |
| §14.12 One-class | P3-S3 |
| §14.13 LMNN, LMCA | P3-S4 |
| §14.14 Kernel dimensionality reduction | P3-S5 |
| §14.15 Notes | P3-S6 |
| §14.16 Exercises | 1 (prefilter interior points): P1-S4.3, one clause. 2 (estimating S): P2-S2.5, "the data's own covariance". 3 (choosing templates): not used. 4–10: not used. |
| §14.17 References | not used (A.28) |
