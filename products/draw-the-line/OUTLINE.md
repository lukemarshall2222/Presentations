# Draw the Line
### Classifying by the boundary instead of the densities: the geometry of linear discriminants, many classes and pairs, basis functions, logit and sigmoid, gradient descent, logistic discrimination, softmax, multiple labels, and learning to rank
*An explainer for Chapter 10, "Linear Discrimination", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 322–356, with content on pp. 322–355 (`material/intro-ML.pdf`). The text layer drops every equation, so equations 10.1–10.45, the pseudocode of Figures 10.6 and 10.8, Figures 10.1–10.12 and the exercise solutions were read from the page images. Every number below was checked by script (`scratchpad/ml10/check.py`, Appendix A).*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including *Measured in Ellipses* and *Ask the Neighbours*. Where it needs an idea from them, it says it again in a sentence: a class, a prior and a posterior, Bayes' rule, a Gaussian with a mean and a covariance, a likelihood, cross-validation, bias and variance.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 10.7", "Figure 10.4", "Equation 10.24", "Exercise 9" or "the appendix". Section tags like *[§10.7]* are production notes only.
- **Forward and backward references are dropped.** The source points back ("chapter 5", "chapter 7", "chapter 8", "chapter 9", "section 5.4", "chapter 4", "chapter 6") and ahead ("chapter 11", "chapter 13", "chapter 14", "chapter 18", "section 14.11", "section 14.13"). The video says none of it and never promises a sequel. Where it needs a later idea (networks that learn their own basis functions, kernels), it names it in a clause and moves on.
- **Symbols are spoken as words.** The narration says "the weight vector", "the threshold", "the step size", "the posterior", not "w", "w zero", "eta" or "y t". Symbols stay on screen; "logit", "sigmoid" and "softmax" are spoken as words.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S2.2, S3.2 and S6.3), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S2-1 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: where the boundary runs, which way the weights move, how hard the sigmoid is. None is decoration.
  - No device is used twice in this video, and none of this series' earlier signature devices is reused. The exceptions are the five recurring elements below.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, it moves only while the narration is on it, and nothing moves during a countdown.
  - **A variety of heavy effects**, each used once and for one meaning, after the guide's rule (2026-12-09): use several, prefer the least used, and differentiate from earlier videos without forbidding reuse. Each of these has appeared in at most one earlier (planned) video:
    - `fractalNoise` (S0-1, the detail a density model has to capture);
    - `linearGradient` (S2-1, the discriminant's value as a ramp along w);
    - `curves` (S4-2, the sigmoid as an S-shaped tone curve);
    - `radialProgressiveBlur` (S5-1, gradient descent sees only the slope where it stands);
    - `whiteBalance` (S6-4, normalizing the inputs' scales);
    - `levels` (S6-5, the sigmoid hardening);
    - `tint` (S7-3, independent labels as independent washes);
    - `halftoneLinearGradient` (S8-2, the ranking score field).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`), with every line, region, curve and number computed from data.
  - **Devices already used in this series, and so ruled out:**
    - from the first two videos: conveyors, glow, CSS 3D, path morphs, motion blur, magnify, region blur, chromatic aberration, typewriters, rack focus, count-ups, pies, freezes, trails, camera pans and push-ins, card flips, thermal vision, venetian blinds, contour lines, shine, dartboards, carousels, padlocks and stamps;
    - from *Two Thirds Sure*: the spinning coin, the signpost, progressive pixelation, the machine with pipes, the liquid cylinder, coin stacks, redaction bars, the tug-of-war, the people grid, stacked hills, the fisheye, pendulum tags, falling blocks, scissors, risk lines with a pin, scanlines, the page turn, crystal growth, the glyph rotation, the narrowing bracket, the ruler, the lattice, the ratchet, the factor split and halftone;
    - from *Measured in Ellipses*: the compass, the folding rule, dealt cards, the see-saw, deviation rectangles, the crease fold, the balloon, the dial, the weather vane, callipers, torn edges, the concertina, stitched patches, the lifted blank, the warped grid, faders, snapshots, numbered rings, long shadows, the prototype burst, the pen plotter, the dragged point, taut strings, the rubber band, the eraser, the spirit level, templates, magnets, the bowing ladder, split panes, the blending triangle, the lighthouse sweep, the pinwheel, the burlap sack, radio buttons, tally marks, residual squares, drawers, sprouting columns, lift and drop, the clamp and the scatter-plot matrix;
    - from *Two Ways to Write a Seven*: the pen on paper, the constellation, waveforms, weight stems, the colour drain, the colour plane, the encoder and decoder, leashes, the abacus, rolling marbles, masks and gears, the fading soft-label bar, dot size as weight, the hardening chips, spines, flags, membership bars, lassos, the round trip, spreading liquid, the heat table, the taxi grid, the dendrogram knife, chain links, the knob and the elbow plot;
    - from *Ask the Neighbours*: the street map, lit windows, the lens bulge, the tiled wall, the reading head, the rise-over-run triangle, lowering lids, stacked boxes, snow drifts, the reaching interval, the isometric bins, the contrast fade, ballot boxes, Voronoi hatching, keyed-out points, the gate, the arcs on a number line, distance rays, the reshaping ellipse, sliding projections, attribute chips, similarity bars, icon rows, the exposure blowout, reach circles, the ratio gauge, rain, the sliding window, the bell under the query, the tilting plank, the live-recomputed curve, the blur strip, the curvature comb, error curves on a log axis and pinned tags.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.17 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~22 min of beats (10 sections, 25 beats). At the pace of the recent videos that narrates to about 16–17 min (*Ask the Neighbours* planned ~23 and ran 15:57 of speech). Appendix D lists cuts worth about 2 minutes. |
| **Assumed audience** | Someone who knows what a classifier does, what a weighted sum and a probability are, and has met a bell curve. Bayes' rule, a Gaussian's mean and covariance, odds and logarithms, and "the slope of a curve" are each explained again in a sentence when they appear. No calculus beyond "the slope tells you which way is downhill". |
| **Thesis** | There are two ways to classify. One models what each class looks like (its density), then uses Bayes' rule. The other skips the densities and models **the boundary** directly, which is often the easier problem. The simplest boundary is a **linear discriminant**, a weighted sum of the inputs plus a threshold. Geometrically it is a hyperplane: the weight vector sets its direction, the threshold its position, and the discriminant's value, divided by the weight vector's length, is the signed distance to it. Many classes need one hyperplane per class or one per pair. Curved boundaries come from the same machinery applied to new features (**basis functions**). Turning the discriminant into a probability needs the **sigmoid**, the inverse of the log odds. **Logistic discrimination** fits the weights by **gradient descent** on cross-entropy, nudging each weight by the error times the input. **Softmax** extends it to many classes, separate sigmoids handle many labels, and the same weighted sum, trained on pairs, learns to **rank**. |
| **One-line answer** | Don't model the classes; draw the line between them, weigh the inputs, and nudge the weights by the error times the input. |

**Terminology (say each once, when it first appears):**
- **Likelihood-based classification:** estimate priors and class densities, combine them with Bayes' rule, and pick the largest posterior.
- **Discriminant-based classification:** assume a form for the discriminant (the boundary) and fit its parameters to separate the training classes.
- **Linear discriminant:** `g(x) = wᵀx + w₀`, a weighted sum of the inputs plus a threshold.
- **Weight vector / threshold (bias):** `w` / `w₀`.
- **Hyperplane:** the set where `g(x) = 0`: a line in two dimensions, a plane in three.
- **Decision region:** the part of the input space assigned to one class.
- **Linearly separable:** a hyperplane puts every example of a class on its positive side and every other example on its negative side.
- **Linear classifier:** K discriminants; choose the class with the largest one. Its decision regions are convex.
- **Pairwise separation:** one discriminant for every pair of classes, K(K − 1)/2 of them, each trained only on its pair's examples.
- **Quadratic discriminant / product terms:** adding squares and products of the inputs as new inputs.
- **Basis functions:** any fixed functions of the inputs (squares, sines, bumps, thresholds), so that a linear sum of them gives a nonlinear boundary. Historically called **potential functions**.
- **Logit / log odds:** `log(y / (1 − y))` for a posterior `y`.
- **Logistic (sigmoid) function:** `1 / (1 + exp(−a))`, the inverse of the logit.
- **Gradient descent:** repeatedly step the parameters against the slope of the error. **Step size (learning factor):** how far each step goes.
- **Logistic discrimination:** assume the log ratio of the class densities is linear, and estimate the posterior directly through a sigmoid.
- **Cross-entropy:** the error that maximizing a Bernoulli (or multinomial) likelihood minimizes.
- **z-normalization:** subtract each input's mean and divide by its standard deviation.
- **Early stopping:** stopping training before the error reaches its minimum, which keeps the weights small and acts as regularization.
- **Softmax:** `exp(aᵢ) / Σⱼ exp(aⱼ)`, a smooth, differentiable version of taking the maximum; the outputs are positive and add to one.
- **Multiple labels:** labels that can each be on or off independently.
- **Learning to rank:** learning a score whose order matches given pairwise preferences.

### Notation on screen
- **Discriminant:** `g(x) = wᵀx + w₀`; choose C₁ if `g(x) > 0`.
- **Geometry:** `r = g(x) / ‖w‖` (signed distance); `r₀ = w₀ / ‖w‖` (distance of the origin).
- **Many classes:** `gᵢ(x) = wᵢᵀx + wᵢ₀`; choose `Cᵢ` if `gᵢ(x) = maxⱼ gⱼ(x)`.
- **Pairs:** `gᵢⱼ(x)`, K(K − 1)/2 of them; choose `Cᵢ` if `gᵢⱼ(x) > 0` for all `j ≠ i`, or the largest `Σⱼ gᵢⱼ(x)`.
- **Basis functions:** `z = [x₁, x₂, x₁², x₂², x₁x₂]`; `g(x) = Σⱼ wⱼ φⱼ(x)`.
- **Gaussian plug-in:** `w = Σ⁻¹(μ₁ − μ₂)`, `w₀ = −(1/2)(μ₁ + μ₂)ᵀ Σ⁻¹ (μ₁ − μ₂) + log P(C₁)/P(C₂)`.
- **Logit and sigmoid:** `log(y / (1 − y)) = wᵀx + w₀` ⇔ `y = 1 / (1 + exp(−(wᵀx + w₀)))`.
- **Gradient descent:** `w ← w − η ∂E/∂w`.
- **Cross-entropy:** `E = −Σₜ [rᵗ log yᵗ + (1 − rᵗ) log(1 − yᵗ)]`.
- **Updates:** `Δwⱼ = η Σₜ (rᵗ − yᵗ) xⱼᵗ`, `Δw₀ = η Σₜ (rᵗ − yᵗ)`.
- **Softmax:** `yᵢ = exp(wᵢᵀx + wᵢ₀) / Σⱼ exp(wⱼᵀx + wⱼ₀)`; `E = −Σₜ Σᵢ rᵢᵗ log yᵢᵗ`; `Δwⱼ = η Σₜ (rⱼᵗ − yⱼᵗ) xᵗ`.
- **Ranking:** `E = Σ over u ≺ v of [wᵀ(xᵛ − xᵘ)]₊`; `Δw = −η (xᵛ − xᵘ)` for each wrongly ordered pair.
- **No combining marks in mono:** no `ŷ`, `P̂`; "estimated" is said in words. **Fractions** as `1/2`, never `½`-style glyphs. Arrows as `→` and `⇒`, never `⟹`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas and numbers.
- **Colours for the whole video:**
  - **Amber / teal / green:** classes 1, 2 and 3.
  - **Gold:** the weight vector, the boundary and anything being learned.
  - **Violet:** probabilities: sigmoid and softmax outputs, posterior maps.
  - **Rose:** errors: misclassified points, violated pairs, divergence.
  - **Slate:** structure: axes, distances, densities.

### Recurring elements
1. **The two odd-shaped classes.** Two clumps and a crescent, with one straight line between them: the cold open (S0-1), the agenda line (S0-2), the comparison (S6-6) and the close (S9-1).
2. **The gold weight arrow and its line.** Wherever a weight vector appears it is a gold arrow, and its boundary a gold line.
3. **The three-class plane.** Amber, teal and green clusters: one line per class (S2-3), pairs (S2-4, a variant) and softmax (S7-2).
4. **The 1-D sample.** Ticks on a line with labels at heights 0 and 1: the ratio and cross-entropy (S6-1), the ledger (S6-2) and the hardening (S6-5).
5. **The countdown ring.** Violet, 4 s, top-right, on the three pause beats only.

### Running examples (from the source unless marked)
- **Two odd-shaped classes** (generated, illustration): one class in two clumps and the other curved, yet a straight line separates them. Modelling their densities is hard; drawing the line is easy (S0).
- **A credit score** (source, figures ours): a weighted sum of an applicant's attributes; yearly income adds to it (S1.2).
- **A line in the plane** (computed): `w = (3, 4)`, `w₀ = −10` (pause 1).
- **Three classes** (generated, illustration): one-against-the-rest hyperplanes, the largest-discriminant regions, and a pairwise-separable case that one-against-the-rest can't handle (S2.3–S2.4).
- **A class in the middle** (computed, from the source's exercise): on a line, class 1 lies between 2 and 4 and class 2 outside (pause 2).
- **Log odds of 2** (computed): odds e² ≈ 7.39, posterior 0.88 (S4.2).
- **A bowl** (computed, illustration): `E(w) = (w − 3)²`, gradient descent from 0 with step sizes 0.05, 0.45 and 1.05 (S5.1).
- **One logistic step** (computed): weights 0, step size 0.5, one example x = 2 of class 1 (pause 3).
- **Age and salary** (source): unnormalized, salary dominates the weighted sum (S6.4).
- **A 1-D two-class sample** (computed, after the source's figure): 12 examples of each class, trained by gradient descent; after 10, 100 and 1,000 passes the boundary moves and the sigmoid hardens (S6.5).
- **Shared-covariance Gaussians** (computed): 200 examples per class; the Gaussian plug-in line and the logistic line point within a fraction of a degree of each other (S6.6).
- **Three classes, softmax** (computed, illustration): 40 examples each; logistic discrimination with softmax separates them all (S7.2).
- **Photo tags** (illustration, not in the source): *beach*, *sunset*, *people*, on or off independently (S7.3).
- **Movies and clicks** (source): "I liked u more than v"; a user who clicks the third search result skips the first two (S8.1).
- **Six movies** (computed, illustration): ranked by a hidden direction; the linear ranker starts with 6 of 15 pairs in the wrong order and fixes them all in 7 passes (S8.2).

### Pause beats (4 s countdown ring each)
1. **S2.2, where's the line?** The weight vector is (3, 4) and the threshold −10. Which side of the line is the origin on, and how far away? And how far is the point (4, 3) from the line? *(The discriminant at the origin is −10, so the origin is on the negative side, 10 / 5 = 2 away, because the weight vector has length 5. At (4, 3), the discriminant is 12 + 12 − 10 = 14, so the point is on the positive side, 14 / 5 = 2.8 away.)*
2. **S3.2, a class in the middle.** On a line, class 1 is everything between 2 and 4, and class 2 is everything outside. Can one threshold separate them? If not, what new input would let a linear discriminant do it? *(No: one threshold splits the line into two pieces, but this needs three. Add x² as an input: the discriminant −x² + 6x − 8 = −(x − 2)(x − 4) is positive exactly between 2 and 4. That's linear in (x, x²), and quadratic in x. Two thresholds combined would also work.)*
3. **S6.3, one step.** The weights and threshold start at zero, and the step size is 0.5. One example of class 1 sits at x = 2. What's the sigmoid output, and how much do the weight and the threshold change? *(The output is 0.5, so the error, 1 − 0.5, is 0.5. The weight changes by 0.5 × 0.5 × 2 = 0.5, and the threshold by 0.5 × 0.5 = 0.25. After the step, the output for that example rises to 0.78.)*

---

## S0. Cold open (~0.8 min) *[§10.1, paragraphs 2–4; illustration]*

**S0.1: Draw the line**
- Two classes. One sits in two separate clumps; the other curls around in a crescent. Describing what each class looks like, its density, would take a lot of modelling.
- But to tell them apart, all you need is one straight line between them.
- Why solve a harder problem, estimating the densities, just to solve an easier one, finding the boundary? As long as the boundary is simple, model the boundary.


*Animation, slide S0-1 · Draw the line*
- **The two odd-shaped classes** (recurring element 1, *illustration*): amber in two separate clumps, and teal curled in a crescent between them.
- On *describing what each class looks like*, `fractalNoise`, the video's only cloudy texture, fills a soft mask around each class: turbulent, detailed, never quite settled. A label reads *a density model: all of this*.
- On *one straight line*, the texture fades out. A gold line draws on from one edge of the frame to the other, between the classes. Every amber point is on one side, every teal point on the other.
- Two captions set: *densities: hard* in slate and *boundary: easy* in gold.
**S0.2: What's ahead**
- The geometry of a straight boundary; many classes, and pairs of classes; curved boundaries from straight ones; turning a boundary into a probability; learning the weights a step at a time; many classes and many labels at once; and putting things in order.


*Animation, slide S0-2 · What's ahead*
- The gold line from S0-1 stretches across the whole frame and becomes the spine of the agenda.
- As each topic is named, a short tick drops onto the line, with its topic set beside it. Topics alternate above and below the line, the two sides of a boundary:
  - *geometry*, *classes and pairs*, *curves from lines*, *probability*, *one step at a time*, *many classes, many labels*, *order*.
- The title sets above the line: *Draw the Line*.
## S1. Likelihoods or boundaries (~1.8 min) *[§10.1]*

**S1.1: Two ways to classify**
- **Likelihood-based:** estimate each class's prior and its density, combine them with Bayes' rule, and pick the class with the largest posterior. Whether the densities are parametric, a mixture or nonparametric, they come first.
- **Discriminant-based:** assume a form for the boundary itself, and fit its parameters directly, to separate the training examples as well as possible. Nothing is assumed about the densities: whether they're Gaussian, or whether the inputs are correlated.
- That's a different inductive bias: an assumption about the shape of the boundary, not the shape of the classes. Inside a class's region, the densities don't matter; only the boundary does.


*Animation, slide S1-1 · Two ways to classify*
- **Two routes** from a box labelled *data* on the left to a box labelled *decision* on the right.
  - The upper route passes through three stations: *priors*, *class densities*, *Bayes' rule*.
  - The lower route is a single straight arrow: *the boundary*.
- On *likelihood-based*, a small gold token travels the upper route, pausing at each station. On *discriminant-based*, a second token takes the lower route and arrives first.
- On *different inductive bias*, a caption under each route reads *assume the shape of the classes* (upper) and *assume the shape of the boundary* (lower). The upper route's stations dim.
**S1.2: Why a straight line**
- The simplest discriminant is linear: a weighted sum of the inputs plus a threshold. It costs time and memory in proportion to the number of inputs.
- It's easy to read. A credit score, for example, adds up the effects of an applicant's attributes; yearly income has a positive weight. A weight's sign says whether its input pushes the score up or down, and its size, how much. *(This holds when the inputs are on the same scale, and with the other inputs held fixed; A.2.)*
- It's often accurate, too: when the classes are Gaussian with a shared covariance, the best boundary is exactly linear. So try a linear discriminant first, before anything more complicated, to see whether the extra complexity is worth it.


*Animation, slide S1-2 · Why a straight line*
- **The formula** sets: `g(x) = wᵀx + w₀`, with the label *time and memory grow with d*.
- **A credit score as a waterfall** (*illustration*): a horizontal bar builds segment by segment from a baseline.
  - *income* adds a gold segment to the right;
  - *debts* takes a rose segment back to the left;
  - *years at the address* adds a short one.
  
  The total stops at a marker, with a dashed threshold line; past the threshold reads *approve*. Each segment is weight × input. The video's only waterfall.
- On *the inputs are on the same scale*, a small chip sets: *if the inputs share a scale, and the others are held fixed*.
- **Optimal for shared covariances:** an inset of two equal, tilted ellipses with the straight line exactly between them. A caption reads *try linear first*.
## S2. The geometry of a straight boundary (~3.2 min) *[§10.3–10.4, eqs. 10.3–10.10, Figs. 10.1–10.4]*

**S2.1: Direction and position**
- With two classes, one discriminant is enough: choose class 1 when it's positive, class 2 otherwise. Its zero set is a hyperplane: a line in two dimensions.
- The weight vector is perpendicular to that hyperplane: for any two points on it, the weights times their difference is zero.
- Write any point as its projection onto the hyperplane plus a step along the weight vector. Then the discriminant divided by the weight vector's length is the signed distance from the point to the hyperplane: positive on the class-1 side, negative on the other.
- At the origin the discriminant equals the threshold, so the origin is the threshold over the weight vector's length away. The weight vector sets the hyperplane's **direction**, the threshold its **position**.


*Animation, slide S2-1 · Direction and position*
- **The plane** with axes. The weight vector **w** draws on from the origin as a gold arrow (recurring element 2). The hyperplane `g(x) = 0` draws on perpendicular to it, with a right-angle mark where they meet.
- On *signed distance*, `linearGradient`, the video's only linear ramp, shades the plane along **w**: darkest on the far negative side, brightest on the far positive side, with the ramp's midpoint exactly on the line. The shade at any point is its discriminant's value.
- A sample point **x** appears with a dashed perpendicular to the line, labelled `r = g(x) / ‖w‖`. The origin gets its own perpendicular, labelled `w₀ / ‖w‖`.
- On *direction*, **w** rotates by 40°, and the line and the ramp rotate with it. On *position*, the threshold changes and the line slides parallel to itself, with the ramp following. The two motions are kept apart.
**S2.2: Pause: where's the line?**
- *Pause beat 1.* The weight vector is three, four; the threshold is minus ten. Which side is the origin on, and how far? And how far is the point four, three from the line?
- *After the pause:* the discriminant at the origin is minus ten, so the origin is on the negative side, at ten over five, which is two, because the weight vector has length five. At four, three, the discriminant is twelve plus twelve minus ten, fourteen: the positive side, at fourteen over five, two point eight.


*Animation, slide S2-2 · Pause: where's the line?*
- **During the countdown:** a plane with a light grid. The arrow **w** = (3, 4) runs from the origin, and the line `3x₁ + 4x₂ − 10 = 0` is drawn. The origin and the point (4, 3) are marked. The question sets: *which side is the origin on, and how far? How far is (4, 3)?* The ring (recurring element 5) runs, and nothing else moves.
- **Answer:**
  - a perpendicular drops from the origin to the line, labelled `|−10| / 5 = 2`, and the origin gets a rose `−` tag;
  - a perpendicular drops from (4, 3), labelled `14 / 5 = 2.8`, with a gold `+` tag;
  - `‖w‖ = √(9 + 16) = 5` sets beside the arrow.
**S2.3: One hyperplane per class**
- With K classes, use K discriminants, each separating its class from all the others. That works only if every class is linearly separable from the rest.
- On new inputs, ideally exactly one discriminant is positive. But the positive sides can overlap, or all can be negative. Those inputs could be rejected; usually, the class with the largest discriminant wins.
- If the weight vectors have similar lengths, that means the class whose hyperplane the point is farthest from, on the positive side. This **linear classifier** splits the space into K convex regions.


*Animation, slide S2-3 · One hyperplane per class*
- **The three-class plane** (recurring element 3, *illustration*): amber, teal and green clusters.
- Three lines draw on, one per class. Each has a faint wash on the side facing its own class, in that class's colour.
- On *the positive sides can overlap*, a pocket where two washes overlap flashes rose with a `?`. So does the triangle in the middle where no wash reaches.
- On *the largest discriminant wins*, the washes are replaced by three solid regions, coloured by which discriminant is largest, computed per pixel. Thick boundaries meet at a point, and each region is outlined: three convex regions.
**S2.4: One hyperplane per pair**
- If the classes aren't linearly separable from all the rest, split the problem. **Pairwise separation** trains one discriminant for every pair of classes, using only those two classes' examples: K(K − 1)/2 of them, three for three classes, 45 for ten.
- Choose a class if all its pairwise discriminants are positive. If no class qualifies, add them up and take the largest.
- Pairwise separability is much more likely than separability from all the rest, and the result is a nonlinear boundary built from linear pieces: a complex problem broken into simple ones.


*Animation, slide S2-4 · One hyperplane per pair*
- **A three-class set that no single line can cut from the rest** (computed): the amber class sits between the other two, so an amber-versus-rest line fails. A short rose line tries it, and some points sit on the wrong side.
- **Pairwise:** the three pairs take turns. For each, the two classes in the pair stay bright and the third dims to 20 %. A gold line draws on between the two, and a small tag names the pair: *amber–teal*, *amber–green*, *teal–green*.
- The three lines together carve the plane into class regions; the combined boundary is drawn thick, bending at the junctions.
- **The count:** a small polygon with three vertices and its three edges sets beside the plane. It then becomes ten vertices with all 45 edges drawn, labelled `K(K − 1)/2`. The video's only handshake polygon.
## S3. Curved boundaries from straight ones (~2.0 min) *[§10.2, eqs. 10.1–10.2; Exercise 9]*

**S3.1: New inputs, same line**
- When a line isn't flexible enough, a quadratic discriminant adds every square and product of the inputs. But that's on the order of d² parameters, and it's the bias/variance dilemma again: more general, but it needs much more data and may overfit.
- Equivalently, add the products as new inputs: from two inputs, make five, x₁, x₂, x₁², x₂² and x₁x₂. A linear function in the new five-dimensional space is a curved one in the original two.
- More generally, any fixed **basis functions** will do: sines, Gaussian bumps, logarithms, thresholds. A nonlinear boundary becomes a linear sum of nonlinear features. It's an old idea, once called potential functions. Methods that also *learn* their basis functions, such as multilayer perceptrons and radial basis function networks, build on it.


*Animation, slide S3-1 · New inputs, same line*
- **A ring of class 1 inside class 2** (*illustration*) on the plane. No straight line works, and a quadratic boundary, an ellipse, draws on around the inner class.
- **The new inputs:** five chips set in a row, one at a time: `x₁`, `x₂`, `x₁²`, `x₂²`, `x₁x₂`. A bracket labels them *z: five inputs*. The caption reads *linear in z = curved in x*.
- **Other basis functions:** four small plots draw on in a row, each on its own little axes:
  - a sine;
  - a Gaussian bump;
  - a logarithm;
  - a step.
  
  Under them, a caption sets: *a linear sum of nonlinear features*.
- A small rose tag under the chips reads *about d² of them*.
**S3.2: Pause: a class in the middle**
- *Pause beat 2.* On a line, class 1 is everything between two and four, and class 2 is everything outside. Can one threshold separate them? If not, what new input would let a linear discriminant do it?
- *After the pause:* one threshold can't: it splits the line in two, and this needs three pieces. Add x squared as an input. The discriminant minus x squared, plus six x, minus eight, is positive exactly between two and four. It's linear in x and x squared, and a curve in x. Two thresholds combined would work too.


*Animation, slide S3-2 · Pause: a class in the middle*
- **During the countdown:** a number line from 0 to 6. Amber points lie between 2 and 4, teal points outside on both sides. The question sets: *one threshold? if not, what new input?* The ring runs, and nothing else moves.
- **Answer:** a vertical gold threshold appears at 2, and the teal points to its right turn rose: wrong. It moves to 4, and the teal points on the left turn rose instead.
- **The lift:** each point rises vertically to the height x², so the points now sit on a parabola in the (x, x²) plane, with an x² axis added.
- A straight gold line `x² = 6x − 8` draws across. Every amber point lies below it, every teal point above. The formula `−(x − 2)(x − 4) > 0` sets beside it.
## S4. From boundary to probability (~2.0 min) *[§10.5, eqs. 10.11–10.17, Fig. 10.5]*

**S4.1: Gaussians give a line**
- When the class densities are Gaussian with a shared covariance, the discriminant is linear, and its weights can be computed directly: estimate the means and the shared covariance, then plug them in. *(Formulas on screen.)*
- With two classes, write y for the posterior of class 1. Choosing class 1 when y is above one half is the same as choosing it when the **log odds**, log of y over one minus y, is positive. The log odds is called the **logit**, and for two Gaussians with a shared covariance, it's exactly linear in the input.


*Animation, slide S4-1 · Gaussians give a line*
- **Two equal ellipses** (shared covariance), with their contour rings drawn faintly. The straight line draws on through the points where the two classes' contours of equal height touch.
- The plug-in formulas set one under the other: `w = Σ⁻¹(μ₁ − μ₂)` and the `w₀` expression.
- **The log odds:** a vertical probability scale from 0 to 1 stands beside a log-odds number line. A marker moving up the probability scale moves a linked marker along the log odds: 0.5 ↔ 0, 0.88 ↔ 2, 0.12 ↔ −2. Each mark is labelled. The caption reads *logit: log(y / (1 − y))*.
**S4.2: The sigmoid**
- The inverse of the logit is the **logistic**, or **sigmoid**, function: one over one plus e to the minus the discriminant. It squashes any number into a probability between 0 and 1, with 0 going to one half.
- So there are two equivalent tests: is the discriminant positive, or is its sigmoid above one half? The second also gives the posterior. A log odds of two means odds of about 7.4 to 1, a posterior of 0.88.


*Animation, slide S4-2 · The sigmoid*
- **A ramp strip:** a wide horizontal band whose shade runs evenly from dark at the left to light at the right, labelled *the discriminant: any number*.
- On *squashes*, `curves`, the video's only tone curve, applies an S-shaped curve to the strip. The middle stays where it was while both ends are pushed to the extremes: the strip now reads as a probability.
- Above the strip, the sigmoid curve itself draws on, with its 0.5 level dashed.
- **The example:** a marker at a log odds of 2 climbs the curve to 0.88, and a label sets: *odds 7.4 to 1*.
## S5. Gradient descent (~1.7 min) *[§10.6, eqs. 10.17–10.18]*

**S5.1: Downhill, one step at a time**
- In the discriminant-based approach, the parameters are chosen to minimize an error on the training set. Usually there's no formula for the best ones, so we search.
- **Gradient descent** starts from random parameters and repeatedly steps against the gradient, the direction in which the error rises fastest. The **step size** sets how far each step goes.
- It stops where the slope is zero: the nearest minimum, which may only be local. The step size matters. On a simple bowl with its bottom at 3, a step size of 0.05 has crawled only to 1.7 after eight steps; 0.45 reaches 3 in four; 1.05 overshoots, further and further, and diverges. *(Computed, A.8.)*
- Faster second-order and conjugate-gradient methods exist, and slower, more thorough searches such as simulated annealing and genetic algorithms; any of them can minimize the same error.


*Animation, slide S5-1 · Downhill, one step at a time*
- **A contour map of a bowl** (*illustration*): concentric ellipses around a minimum. A start point appears, and footsteps mark the gradient-descent steps across the contours toward the centre, each step at right angles to the contour it leaves.
- `radialProgressiveBlur`, the video's only focus falloff, keeps the map sharp around the current footstep and blurs it further out. The method only knows the slope where it stands. A caption reads *nearest minimum, maybe only local*.
- **The step sizes:** the map gives way to a single parabola with its bottom at 3. Three sets of footsteps run on it in turn, each in its own colour, with its step size chipped:
  - `0.05` creeps a short way down;
  - `0.45` lands at the bottom in a few steps;
  - `1.05` jumps across the bowl and back, further each time, and leaves the frame in rose.
- One line of small chips sets at the bottom: *second-order · conjugate gradient · annealing · genetic*.
## S6. Logistic discrimination (~4.2 min) *[§10.7.1, eqs. 10.19–10.26, Figs. 10.6–10.7]*

**S6.1: Model the ratio, not the densities**
- **Logistic discrimination** assumes only that the log ratio of the two class densities is linear. That holds for Gaussians with a shared covariance, but also much more widely: for discrete inputs, or a mix of discrete and continuous ones.
- By Bayes' rule, the log odds of class 1 is then linear too, with the log of the prior ratio folded into the threshold, and the posterior is a sigmoid of the weighted sum.
- Each label, given its input, is a Bernoulli trial with that probability. Maximizing the likelihood of the labels is the same as minimizing the **cross-entropy**: minus the sum of the true label times the log of the output, plus one minus the label times the log of one minus the output.
- Note what's modelled: the label given the input, never the densities or the priors.


*Animation, slide S6-1 · Model the ratio, not the densities*
- **The 1-D sample** (recurring element 4): amber and teal ticks on a line. Above them, each example appears as a dot at height 1 (class 1) or 0 (class 2): its label.
- The log-ratio formula sets: `log p(x|C₁)/p(x|C₂) = wᵀx + w₀⁰`. Then Bayes' rule folds the prior into the threshold: `w₀ = w₀⁰ + log P(C₁)/P(C₂)`.
- A violet sigmoid draws through the dots, labelled *the posterior, directly*.
- **The cross-entropy as surprise:** under each dot, a thin vertical bar drops into a lane below the line. Its length is `−log` of the probability the curve gives the right label. Dots the curve fits well get short bars; badly fitted ones get long rose bars. The lane's total is the cross-entropy, labelled with its formula.
**S6.2: The update: error times input**
- There's no closed-form minimum, because of the sigmoid, so use gradient descent. The sigmoid's slope is y times one minus y, and it cancels neatly.
- Each weight changes by the step size, times the sum over the examples of the error, label minus output, times that weight's input. The threshold changes by the step size times the sum of the errors.
- In pseudocode: start the weights at small random values; then, until convergence, compute every output, add up error times input, and step. *(On screen.)*


*Animation, slide S6-2 · The update: error times input*
- **A ledger:** a small table with columns *x*, *r*, *y*, *r − y* and *(r − y) x*. It fills row by row for five examples from the 1-D sample, with the error column coloured: gold when positive, rose when negative.
- A sum row closes the table. The weight and the threshold, shown as two numbers beside it, change by the step size times the column sums.
- The pseudocode sets in a card beside the ledger. Its inner loop line, `Δwⱼ ← Δwⱼ + (rᵗ − y) xⱼᵗ`, is highlighted. The video's only ledger.
**S6.3: Pause: one step**
- *Pause beat 3.* The weight and the threshold start at zero, and the step size is a half. One example of class 1 sits at x equals two. What's the output, and how much do the weight and the threshold change?
- *After the pause:* the output is the sigmoid of zero, one half, so the error is one half. The weight changes by a half, times a half, times two: a half. The threshold changes by a half times a half: a quarter. After that step, the output for this example rises to 0.78.


*Animation, slide S6-3 · Pause: one step*
- **During the countdown:** a short number line with one amber example at x = 2. The output curve sits flat at 0.5, because the weights are zero. The givens set: *w = 0, w₀ = 0, step size 0.5*. The question sets: *the output? the changes?* The ring runs, and nothing else moves.
- **Answer:** the numbers fill in one line at a time: `y = 0.5`, `r − y = 0.5`, `Δw = 0.5 × 0.5 × 2 = 0.5`, `Δw₀ = 0.25`.
- The flat line tilts into a sigmoid with weight 0.5 and threshold 0.25. A marker on the example rises from 0.5 to 0.78.
**S6.4: Normalize, and start small**
- Before training, z-normalize every input: subtract its mean and divide by its standard deviation. With age in tens and salary in thousands, salary would dominate the weighted sum. Keep the training means and deviations, and use them on new inputs too.
- Start the weights small, between about minus 0.01 and 0.01. Large weights make large sums, and the sigmoid saturates: beyond plus or minus five, its slope is under 0.007, against 0.25 at the centre, and the updates all but stop.


*Animation, slide S6-4 · Normalize, and start small*
- **Age and salary** (*illustration*): a scatter drawn to the true scale of the two inputs, age in tens and salary in thousands. On equal axes, the cloud is a thin vertical smear. The panel carries a strong warm cast, labelled *salary dominates*.
- On *normalize*, `whiteBalance`, the video's only colour balancing, pulls the cast back to neutral while the axes rescale to standard deviations. The cloud opens out into a round shape. Two small chips set: *subtract the mean, divide by the deviation* and *reuse them on new data*.
- **Start small:** the sigmoid curve, with tangent lines at 0 and at 5. Their slopes are labelled `0.25` and `0.007`. A band of width ±0.01 around the starting weight is shaded gold.
**S6.5: The sigmoid hardens**
- In one dimension, with 12 examples of each class, gradient descent moves the boundary into the gap between the classes. After 10 passes, 5 examples are still on the wrong side; after 100, none. *(Computed, A.7.)*
- Training further doesn't change a single decision, but the cross-entropy keeps falling, from 2.0 to 0.5 by pass 1,000, because the weight keeps growing, from 3.1 to 6.7, and the sigmoid hardens toward a step. On separable data it would grow without limit. *(A.10.)*
- So stop when the misclassifications stop falling. Stopping early is itself regularization: the weights start near zero, and stopping before they grow keeps the model effectively simpler.


*Animation, slide S6-5 · The sigmoid hardens*
- **The 1-D training set** (A.7) on a line, with a posterior strip under it: a band coloured from amber to teal by the sigmoid's output at each x.
- Pass labels step `10`, `100`, `1,000`, and each time the strip is redrawn from the computed weights. `levels`, the video's only levels squeeze, narrows the band's input range in step with the weight's growth: the soft blend tightens into a near-hard edge.
- Beside it, a small table fills one column per pass: errors `5`, `0`, `0`; cross-entropy `8.16`, `2.05`, `0.50`; weight `1.9`, `3.1`, `6.7`.
- A gold flag plants at the 100 column: *stop here: no more errors to fix*. The caption reads *early stopping keeps the weights small*.
**S6.6: Compared with the Gaussian route**
- On data that really is Gaussian with a shared covariance, the two routes agree: on 200 examples per class, the plug-in line and the logistic line point within a fraction of a degree of each other, and both classify about 88 % correctly. *(Computed, A.9.)*
- But logistic discrimination still works when the densities aren't Gaussian, or not even single-peaked, as long as the classes are linearly separable.


*Animation, slide S6-6 · Compared with the Gaussian route*
- **The shared-covariance data** (A.9): 200 amber and 200 teal points. The plug-in line draws on dashed in slate, then the logistic line in gold, almost on top of it.
- Readouts set:
  - *Gaussian plug-in* `20.0°`, accuracy `87.5 %`;
  - *logistic* `20.2°`, accuracy `87.7 %`.
- The data is replaced by the two odd-shaped classes from S0-1 (callback): the logistic line still separates them. A caption reads *not Gaussian, still linear*.
## S7. Many classes, many labels (~3.0 min) *[§10.7.2–10.7.3, eqs. 10.27–10.41, Figs. 10.8–10.10; Exercise 4]*

**S7.1: Softmax**
- With K classes, assume each class's log density ratio against one reference class is linear. Then every posterior follows. Written symmetrically, that's the **softmax**: e to the weighted sum for a class, divided by the sum of e to the weighted sums for all classes.
- Exponentiating boosts the largest sum, and normalizing makes the outputs add to one. If one sum is well ahead, its output is close to 1 and the others close to 0: like taking a maximum, but smooth enough to differentiate. Hence the name.
- For weighted sums of 2, 1 and 0, softmax gives 0.67, 0.24 and 0.09. And with two classes, softmax is just a sigmoid of the difference of the two weighted sums.


*Animation, slide S7-1 · Softmax*
- **Three bars** for the weighted sums 2, 1 and 0, in amber, teal and green.
- On *exponentiating*, each bar grows to e to its height: 7.39, 2.72 and 1.00. The tallest pulls far ahead.
- On *normalizing*, the three bars tip over and join end to end into one horizontal bar of fixed length, labelled *adds to 1*. The segments read `0.67`, `0.24` and `0.09`.
- **Two classes:** the bar resets to two segments, and their split, traced as the difference of the two sums varies, draws a sigmoid curve above. The label reads *K = 2: a sigmoid of the difference*.
**S7.2: Training many classes at once**
- Each label is now a single draw from K classes. The likelihood gives cross-entropy again, summed over the classes.
- And the update has the same form: each class's weights change by the step size times the sum of its error, label minus output, times the input.
- But because of the normalization, every example moves every class's weights: it pushes its own class's sum up and the others down. On three classes of 40 examples each, this separates them all. Each class's zero line is drawn thin, and the boundary where the largest wins is drawn thick. *(Computed, A.11.)*
- Again, stop once the correct class has the largest output, rather than driving the cross-entropy all the way down. Quadratic terms and basis functions carry over unchanged.


*Animation, slide S7-2 · Training many classes at once*
- **The three-class plane** (callback to S2-3) with its softmax posterior map, computed (A.11). Each pixel is a mix of the three class colours, weighted by its posteriors: pure in the middle of each class, blended near the boundaries.
- The three `gᵢ(x) = 0` lines are drawn thin; the boundary where the largest wins is drawn thick.
- **Every example moves every class:** one teal example is ringed in gold. Three weight arrows, one per class, nudge at once: teal's swings toward the example, amber's and green's swing away. A caption reads *one example, three updates*.
- The update formula sets: `Δwⱼ = η Σₜ (rⱼᵗ − yⱼᵗ) xᵗ`.
**S7.3: Many labels**
- Sometimes an input can carry several labels at once, each on or off independently: a photo tagged *beach*, *sunset* and *people*, say.
- Then treat each label as its own two-class problem: a separate sigmoid per label, with the cross-entropies added up. The updates are the same as before, but now the K models never interact: there's no softmax tying them together, because the labels don't compete.


*Animation, slide S7-3 · Many labels*
- **A simple scene** (*illustration*): a flat-coloured beach with sea, a low sun and two figures, built from shapes.
- Three label chips sit under it: *beach*, *sunset*, *people*. Each has its own gauge from 0 to 1.
- On *its own two-class problem*, `tint`, the video's only tint, lays one translucent colour wash per label over the scene: sand gold for *beach*, orange for *sunset*, violet for *people*. Each wash's strength follows its own gauge (0.9, 0.7, 0.8). The washes stack independently, and the gauges add up to more than 1.
- A caption contrasts: *softmax: they compete, sum to 1* against *separate sigmoids: they don't*.
## S8. Learning to rank (~2.3 min) *[§10.8, eqs. 10.42–10.45, Fig. 10.11]*

**S8.1: Order, not labels**
- Ranking sits between classification and regression. We aren't given a label or a number for each example, only pairs in order: this user enjoyed movie u more than movie v.
- That's easier for people than a yes or no, which is too coarse for taste, or a score from 1 to 10, which is hard to pin down.
- Search engines learn from it. If a user skips the first two results and clicks the third, the third should have ranked above them. Rankers are also used to rerank, for example the best candidate sentences from a speech recognizer, using a language model.


*Animation, slide S8-1 · Order, not labels*
- **Two movie cards** (plain shapes, no titles) with a gold `≻` between them: *enjoyed u more than v*.
- **Three ways to ask**, as three small widgets in a column:
  - a thumbs-up/down pair, labelled *too coarse*;
  - a row of ten numbered boxes, labelled *hard to pin down*;
  - the two cards with the `≻`, labelled *easy*.
- **A search page:** a list of five result rows. A pointer skips rows 1 and 2 and clicks row 3. Two gold arrows lift row 3 above rows 1 and 2: *3 should rank above 1 and 2*. The video's only results list.
**S8.2: A linear ranker**
- Learn a score, a weighted sum of the inputs, with no threshold, since only the order matters. For every pair where u should come first but v scores higher, the error grows by the amount it's wrong by.
- The update is simple: for each wrongly ordered pair, move the weights by the step size times the first item's features minus the second's.
- In effect, the weight vector is a direction to project the items onto, so that their order along it is right. In the example, six movies are ranked by a hidden direction. Starting from a bad guess, 6 of the 15 pairs are out of order; after 7 passes, none are, and the learned direction lies within 2 degrees of the hidden one. *(Computed, A.12.)*
- A small change in the ranks can swing the direction a lot. And for confident rankings, require a margin: the first item must score at least one more than the second.


*Animation, slide S8-2 · A linear ranker*
- **Six movies** (A.12, *illustration*) as points on a plane, each with its rank number. A dashed slate arrow shows the hidden direction.
- `halftoneLinearGradient`, the video's only halftone ramp, fills the plane with dots that grow along the learned **w**: the score field. A ranked list at the right orders the six by their score.
- Wrongly ordered pairs are joined by rose links, with a counter: `wrong pairs: 6 of 15`.
- Each pass applies the update. **w** rotates, the dot field rotates with it, the list reorders, and links vanish as pairs come right. The counter steps down to `0` by pass 7.
- The final arrow lies within 2° of the dashed one. A small chip reads *margin: score u ≥ score v + 1*.
## S9. Close (~0.8 min) *[§10.9 Notes; S0 callback]*

**S9.1: The most used classifier**
- Because it's simple, the linear discriminant is the most widely used classifier in pattern recognition.
- Back to the two odd-shaped classes. Their densities would be hard to model, but one line, learned a step at a time, separates them.
- Don't model the classes; draw the line between them, weigh the inputs, and nudge the weights by the error times the input.


*Animation, slide S9-1 · The most used classifier*
- **The two odd-shaped classes** return (callback to S0-1) with their gold line.
- A caption sets above them: *the most used classifier in pattern recognition*.
- The last line sets under the plane: *Don't model the classes; draw the line between them, weigh the inputs, and nudge the weights by the error times the input.*
---

## Storyboard notes (2026-12-09)

Built in `video/` from *Ask the Neighbours*' project (`node_modules` symlinked to the existing install). Scenes are in `src/scenes/a–e.tsx`. Every dataset and number is in `src/motifs.tsx`, checked by asserts. The 1-D sample and the shared-covariance Gaussian data are numpy's exact values (seed 10), copied in, so the video matches Appendix A.

**Computed at build** (asserted):
- **S0-1:** logistic regression separates the two odd-shaped classes completely.
- **S2-3:** each of the three classes is separable from the rest. The regions are exact polygons: the box clipped by the half-planes where each class's discriminant is largest.
- **S2-4:** amber-versus-rest logistic manages only 67 % (no line works). Each pair separates perfectly, and the pairwise rule (all pairs positive, else the largest sum) gets every training point right. The regions are drawn as 0.1-unit cells.
- **S3-1:** a five-feature logistic fit draws an ellipse (traced by marching squares) that separates the ring.
- **S6-5:** the run reproduces A.7 exactly: errors 5, 0, 0; cross-entropy 8.16, 2.05, 0.50; |w| 1.9, 3.1, 6.7. The levels squeeze is a display of the hardening; the curves are the real sigmoids.
- **S6-6:** plug-in 20.0° and logistic 20.2°, accuracies 87.5 % and 87.75 %.
- **S7-2:** softmax, trained from zero weights for 2,000 steps, separates the 3 × 40 points. The posterior map mixes the class colours by the posteriors, in 0.11-unit cells.
- **S8-2:** wrong pairs fall 6, 4, 2, 2, 2, 1, 0 by pass; the seventh pass confirms none, ending at 35.0° against the hidden 36.9°.

**Departures from the animation text:**
- **S0-2:** the agenda ticks sit on a straight spine rather than the S0-1 line itself.
- **S6-1:** the surprise bars use the pass-10 fit, so they are visible.
- **S6-2:** the ledger shows five rows at pass 10 and sums over all 24.
- **S7-3:** the tints are kept at 30 % strength.
- **S8-2:** the weight arrow is anchored at the plot centre, not the origin.
- **S8-1:** the rating widgets use "yes / no" (no emoji).

**Effects:** all eight heavy effects render in the stills: `fractalNoise`, `linearGradient`, `curves`, `radialProgressiveBlur`, `whiteBalance`, `levels`, `tint`, `halftoneLinearGradient`.

**Lesson:** `linearGradient` and `halftoneLinearGradient` take uv coordinates on the effect's own box. Keep that box square, or scale the direction by the aspect ratio, so the isolines stay perpendicular to w.

## Appendix A: Facts to confirm or decide before building

All numbers were computed by script (`scratchpad/ml10/check.py`).

1. **Pause 1, geometry.** With `w = (3, 4)` and `w₀ = −10`, `‖w‖ = 5`. At the origin `g = −10`: negative side, distance 2. At (4, 3), `g = 14`: positive side, distance 2.8.
2. **Source qualification: "the magnitude of the weight wⱼ shows the importance of xⱼ and its sign indicates if the effect is positive or negative"** (p. 324). This holds only when the inputs are on comparable scales (the source itself z-normalizes later, p. 338), and as the effect with the other inputs held fixed; correlated inputs can flip a sign. The video adds the condition in a clause.
3. **Pause 2, a class in the middle** (the source's Exercise 9, solved there). `g(x) = −x² + 6x − 8 = −(x − 2)(x − 4)`: −3 at 1 and at 5, 0.75 at 2.5 and 3.5, 1 at 3.
4. **Pause 3, one step.** `y = sigmoid(0) = 0.5`. `Δw = 0.5 × 0.5 × 2 = 0.5` and `Δw₀ = 0.5 × 0.5 = 0.25`. Afterwards, `y = sigmoid(0.5 × 2 + 0.25) = sigmoid(1.25) = 0.777`.
5. **Log odds of 2:** odds `e² = 7.39`, posterior `0.881`.
6. **Saturation.** `sigmoid′(0) = 0.25`, `sigmoid′(±5) = 0.0066`: about 38 times smaller. The source's "almost 0" is fair.
7. **The sigmoid hardens** (S6.5, after the source's figure). 12 examples per class, uniform on (0.2, 2.6) and (2.9, 4.8) (seed 10). Batch gradient descent, step size 0.1, starting weights in ±0.01.

   | passes | 10 | 100 | 1,000 |
   |---|---|---|---|
   | weight w | −1.91 | −3.14 | −6.69 |
   | threshold w₀ | 3.56 | 8.75 | 18.80 |
   | boundary x | 1.87 | 2.79 | 2.81 |
   | cross-entropy | 8.16 | 2.05 | 0.50 |
   | errors | 5 | 0 | 0 |

   The classes' gap is (2.50, 3.16). The weight is negative because the class labelled 1 is on the left. The video can mirror the axis, or say "grows in size".
8. **Step sizes on a bowl** (S5.1, illustration). `E(w) = (w − 3)²` from `w = 0`, eight steps:
   - η = 0.05: 0.30, 0.57, …, 1.71 (crawls);
   - η = 0.45: 2.70, 2.97, 3.00 (converges);
   - η = 1.05: 6.30, −0.63, 6.99, …, −3.43 (oscillates and diverges).
9. **Gaussian plug-in versus logistic** (S6.6). Two classes of 200, from `N((1, 1), S)` and `N((−1, −0.5), S)` with `S = [[1, 0.5], [0.5, 1]]` (seed 10). The plug-in weight vector points at 20.0° (accuracy 0.875); logistic regression, trained on z-normalized inputs and mapped back, points at 20.2° (accuracy 0.877).
10. **Source qualification: training past zero error.** On linearly separable data, the cross-entropy has no minimum at finite weights: it keeps falling as ‖w‖ grows without limit (the maximum-likelihood estimate doesn't exist). The source describes the effect ("|wⱼ| will continue increasing to harden the sigmoid") without the limit; the video says "would grow without limit".
11. **Three classes, softmax** (S7.2). 40 examples per class, at (0, 2), (−1.8, −1) and (1.8, −1), with standard deviation 0.6 (seed 10). 2,000 batch steps of size 0.01 reach 100 % training accuracy.
12. **Ranking** (S8.2, illustration). Six movies at (2.0, 1.0), (1.5, 2.5), (0.5, 0.8), (3.0, 2.8), (0.8, 2.2), (2.6, 0.4), ranked by the hidden direction (0.8, 0.6) (36.9°): ranks 4, 2, 6, 1, 5, 3. That gives 15 ordered pairs. From `w = (1, −1)`, 6 pairs are wrong. The online update with step size 0.05 fixes them all in 7 passes, ending at `w = (0.70, 0.49)` (35.0°).
13. **Softmax example** (S7.1). `softmax(2, 1, 0) = (0.665, 0.245, 0.090)`.
14. **Other source notes:**
    - The Notes say the shared-covariance Gaussian case was covered "in chapter 4"; §10.5 says chapter 5. It is chapter 5. The video makes no reference either way.
    - Exercise 11's solution says "it does not make sense to minimize the sum of the squared errors after a sigmoid". That's overstated: squared error after a sigmoid is a valid (if non-convex, non-likelihood) criterion, long used to train neural networks. Cross-entropy is the maximum-likelihood choice for Bernoulli labels. The video uses cross-entropy and doesn't raise this.
    - Figure 10.7's y-axis is labelled `P(C_o|x)`; it is the posterior of the ○ class. Not shown.
    - "Logistic discrimination … as long as classes are linearly separable" (p. 345): more precisely, the logistic model is right when the log density ratio is linear; separability is what makes zero training error reachable. The video keeps the source's practical reading.
15. **Citations, on screen only, if at all:**
    - Discriminant-based argument: Vapnik (1995).
    - Potential functions: Aizerman, Braverman and Rozonoer (1964).
    - Softmax: Bridle (1990).
    - Logistic versus normal-based error rates: McLachlan (1992).
    - Ranking: Liu (2011); reranking: Shen and Joshi (2005).
16. **Mono glyphs.** No combining marks: no `ŷ` or `P̂`. Check that `ᵀ`, `₀`, `ᵢ`, `ⱼ`, `‖`, `⁻¹`, `Σ`, `η`, `≺`, `₊`, `²` and `⇔` render in JetBrains Mono. Avoid `≺` if it doesn't, and write "u before v".
17. **Illustrations not from the source.** Each is labelled on screen:
    - the two odd-shaped classes (S0, S9);
    - the three-class pictures (S2.3–S2.4, S7.2);
    - the bowl (S5.1);
    - the 1-D sample (S6.5; after the source's figure, with our data);
    - the Gaussian comparison data (S6.6);
    - the photo tags (S7.3);
    - the six movies (S8.2);
    - the cloudy density texture (S0-1);
    - the agenda ticks (S0-2);
    - the two routes (S1-1);
    - the credit-score waterfall and its weights (S1-2);
    - the ring data for basis functions (S3-1);
    - the bowl's contour map and footsteps (S5-1);
    - the age-and-salary scatter (S6-4);
    - the beach scene and its label strengths (S7-3);
    - the movie cards, rating widgets and results list (S8-1).
18. **Exact things to compute by script before building:**
    - the two odd-shaped classes, with a line that separates them (logistic regression) and their kernel density contours, for contrast;
    - a three-class set that is pairwise separable but not one-against-the-rest separable, verified by training (S2.4);
    - the one-against-the-rest regions and the largest-discriminant regions (S2.3);
    - the softmax posterior maps (S7.2);
    - the ring data and its quadratic (ellipse) boundary (S3-1);
    - the cross-entropy surprise bars and the five ledger rows (S6-1, S6-2);
    - the age-and-salary data at true scale (S6-4);
    - the levels range matched to the weight at 10, 100 and 1,000 passes (S6-5).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| w, w₀ | — | "the weight vector", "the threshold"; never "w zero" |
| η | — | "the step size" |
| logit | LOH-jit | "logit" (pretest) |
| sigmoid | SIG-moyd | "sigmoid" |
| softmax | SOFT-max | "softmax" |
| hyperplane | HY-per-plane | "hyperplane" |
| K(K − 1)/2 | — | "one for every pair"; numbers spelled ("three", "forty-five") |
| e² | e squared | "about seven point four to one" |
| z-normalize | zed-normalize | "normalize each input"; avoid the letter |
| Bernoulli | ber-NOO-lee | "Bernoulli" |
| cross-entropy | cross EN-tro-pee | "cross-entropy" |
| x², x₁x₂ | x squared, x one times x two | spelled out |

## Appendix C: Build plan

The Remotion pipeline of *Ask the Neighbours*:
- the project in `products/draw-the-line/video/`, copied from `products/ask-the-neighbours/video/` by copying each top-level entry except `public/` and `node_modules`, then `public/sfx`, so no old narration comes along. `node_modules` is linked to the existing install, and `.env` stays a symlink to the existing git-ignored key file;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v4 final), the STT check (`tools/stt.mjs`), render, `meta.mjs` and the thumbnail;
- a deck page, a viewer entry under Machine Learning → Chapter 10 (`viewer/catalog.py`, after Chapter 9), and a `VIDEO_INDEX.md` row.
- **Lessons carried over:**
  - Every raw `div` or `span` gets `color: C.text`.
  - Don't name a scene helper `T`, which shadows the kit's text component.
  - Transform points one by one, not an SVG group.
  - Check effect parameter ranges in `node_modules/@remotion/effects/dist/esm/<name>.mjs`.
  - In HtmlInCanvas effects, clip with a CSS mask rather than an `overflow: hidden` rounded wrapper, and give generators such as `lines` two distinct colours.
  - Confine full-frame generators to the region they describe.
  - Check full-size frames from the MP4, not only the contact sheet.

**Built (2026-12-09):** this outline, without animations: 10 sections, 25 beats, 3 pause beats; every number computed (Appendix A).

**Built (2026-12-09):** the per-slide animation pass: 25 slides, each with its animation under its beat, and eight heavy effects, one each. See the rules at the top and *Recurring elements*.

**Built (2026-12-09):** the storyboard: 25 scenes, 116 stills, 16:35 estimated (narration 16:05 estimated; expect about 14–15 minutes voiced). See *Storyboard notes*.

**Built (2026-12-09):** the video, `out/draw-the-line.mp4`, 14:46 (narration 14:16, Clyde on eleven_v4), hard-linked as `deck/video.mp4`. It has a deck page, a viewer entry (Machine Learning → Chapter 10) and a `VIDEO_INDEX.md` row.
- **STT check:** the transcript differed only in spelling, numerals and possessives.
- **Render fix:** the first render failed at S0802, where the pass index went negative in the 10 frames after its cue; it is now clamped at 0.
- **Effects:** all eight heavy effects were checked in MP4 frames.
- **Not done:** the video is not uploaded or committed.

## Appendix D: Decisions

- **Title.** *Draw the Line* is a working title, after the cold open and the source's case for modelling boundaries. Alternatives: *Skip the Densities*; *Error Times Input*; *Weigh and Sum*.
- **Section order.** The source covers basis functions (§10.2) before geometry (§10.3). The video puts geometry first, so that a curved boundary can be shown as a straight one in a bigger space after the straight one is understood. It also keeps two pause beats from landing back to back.
- **The cold-open shapes** are ours. The source has no example there; its argument is Vapnik's. Recommended: keep it, labelled as an illustration.
- **S5.1's other optimizers** (second-order, conjugate gradient, annealing, genetic). Keep as one sentence, or cut. Recommended: one sentence.
- **S8.1's reranking example.** Keep a clause, or cut. Recommended: a clause.
- **Optional asides** (each ~15 s):
  - where each basis function is nonzero (Exercise 1);
  - why a single step size assumes inputs on one scale (Exercise 7, solved);
  - what the weight and threshold mean in the 1-D case: slope and intercept (Exercise 8, solved);
  - learning the quadratic weights directly (Exercise 5, solved).
- **Length.** About 16–17 minutes narrated. If time is short, cut in this order:
  1. S5.1's other optimizers (~10 s);
  2. S8.1's reranking clause (~8 s);
  3. S7.2's last sentence (~8 s);
  4. S1.2's credit-score example to a clause (~10 s);
  5. S6.6's second bullet (~8 s);
  6. S2.4's "45 for ten" (~3 s).
- **Exercises used:**
  - 9 (a class in the middle) → pause 2;
  - 4 (softmax with two classes is a sigmoid) → S7.1, one sentence.

  Not used: 1–3, 5–8, 10–13 (derivations, practice or optional asides).

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Chapter opening summary | S0.1 (in passing) |
| §10.1 likelihood-based vs discriminant-based; inductive bias; Vapnik's argument | S0.1, S1.1 |
| §10.1 linear discriminant eq. 10.1; O(d); interpretability; credit score; optimal for shared-covariance Gaussians; try linear first | S1.2 (A.2) |
| §10.2 quadratic discriminant; product terms; basis functions eq. 10.2; potential functions | S3.1 |
| §10.3.1 two classes eq. 10.3; hyperplane; w normal; distance eqs. 10.4–10.5; Figs. 10.1–10.2 | S2.1, pause 1 |
| §10.3.2 multiple classes eqs. 10.6–10.7; reject or maximum; linear classifier; convex regions; Fig. 10.3 | S2.3 |
| §10.4 pairwise separation eqs. 10.8–10.10, Fig. 10.4 | S2.4 |
| §10.5 parametric discrimination eqs. 10.11–10.12; logit eqs. 10.13–10.14; sigmoid eqs. 10.15–10.16, Fig. 10.5 | S4.1–S4.2 |
| §10.6 gradient descent eqs. 10.17–10.18; step size; local minima; other optimizers | S5.1 (A.8) |
| §10.7.1 logistic discrimination eqs. 10.19–10.22; cross-entropy eq. 10.23; updates eqs. 10.24–10.25 | S6.1–S6.2, pause 3 |
| §10.7.1 z-normalization eq. 10.26; initialization; saturation; pseudocode Fig. 10.6 | S6.2, S6.4 (A.6) |
| §10.7.1 hardening, Fig. 10.7; stopping by misclassifications; early stopping as regularization | S6.5 (A.7, A.10) |
| §10.7.1 never estimating densities; comparison with normal-based discriminant (McLachlan) | S6.1, S6.6 (A.9) |
| §10.7.2 reference class eqs. 10.27–10.30; softmax eq. 10.31; likelihood and cross-entropy eqs. 10.32–10.33; derivative eq. 10.34; updates eq. 10.35; Figs. 10.8–10.10 | S7.1–S7.2 (A.11, A.13) |
| §10.7.2 quadratic and basis-function logistic eqs. 10.36–10.37 | S7.2 (one sentence) |
| §10.7.3 multiple labels eqs. 10.38–10.41 | S7.3 |
| §10.8 learning to rank: movies, search clicks, reranking; error eq. 10.42; linear ranker eqs. 10.43–10.45; margin; Fig. 10.11 | S8.1–S8.2 (A.12) |
| §10.9 Notes: most used classifier; links to other linear discriminants, generalized linear models | S9.1 (first point only) |
| Exercise 4 (two softmax outputs = one sigmoid) | S7.1 |
| Exercise 9 (a class in the middle) | pause 2 |
| Exercises 1–3, 5–8, 10–13 | not used, or optional asides |
| References | not used |
