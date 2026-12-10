# Ask the Neighbours
### Learning without a model: density estimates from histograms to kernels and nearest neighbours, k-nn classification, keeping only the boundary, learning the distance, outliers, smoothers, and how much to smooth
*An explainer for Chapter 8, "Nonparametric Methods", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 255–289, with content on pp. 255–286 (`material/intro-ML.pdf`). The text layer drops every equation, so equations 8.1–8.27, the condensed-nearest-neighbour pseudocode, Figures 8.1–8.14 and the exercise solutions were read from the page images. Every number below was checked by script (`scratchpad/ml8/check.py`, Appendix A).*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including *Measured in Ellipses* and *Two Ways to Write a Seven*. Where it needs an idea from them, it says it again in a sentence: a density, a class and its prior, Bayes' rule, a Gaussian with a mean and a covariance, the Mahalanobis distance, a mixture of clusters, bias and variance, cross-validation.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 8.5", "Figure 8.7", "Equation 8.23", "Exercise 6" or "the appendix". Section tags like *[§8.5]* are production notes only.
- **Forward and backward references are dropped.** The source points back ("chapter 7", "section 5.5", "section 5.4", "section 7.2", "section 5.8", "section 7.8") and ahead ("section 14.13", "chapter 14", "section 14.7", "chapter 13", "chapter 17"). The video says none of it and never promises a sequel. Where it needs an idea that lives elsewhere (the nearest-mean classifier, a mixture of Gaussians, kernel machines), it explains it in a clause or names it and moves on.
- **Symbols are spoken as words.** The narration says "the window width", "the number of neighbours", "the distance to the third-nearest neighbour", not "h", "k" or "d k of x". Symbols stay on screen, and "k" is read aloud only inside "k-nearest neighbour" and "k-nn" (Appendix B).
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S2.3, S4.3 and S5.3), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: how far the window reaches, which neighbours vote, which examples are kept, how much the curve is smoothed. None is decoration.
  - No device is used twice in this video, and none of this series' earlier signature devices is reused. The exceptions are the six recurring elements below.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, it moves only while the narration is on it, and nothing moves during a countdown.
  - **A variety of heavy effects**, each used once and for one meaning, after the guide's rule (2026-12-09): use several, prefer the least used, and differentiate from earlier videos without forbidding reuse. `contrast` is new to the series; each of the others has appeared in at most one earlier (planned) video:
    - `barrelDistortion` (S1-1, the neighbourhood bulging around the query: only what's near counts);
    - `pattern` (S1-2, one stored example tiled into a wall: memory grows with N);
    - `snowFall` (S2-4, flakes piling into one smooth drift per example: the kernel bumps);
    - `contrast` (S3-1, near and far fading to the same grey: "close" blurs in many dimensions);
    - `lines` (S4-2, Voronoi cells hatched in their example's class colour);
    - `colorKey` (S5-1, interior examples keyed out: they blend into their class);
    - `exposure` (S7-1, one outlier blowing out the Gaussian fit);
    - `rainFall` (S8-1, noise knocking points off the true curve);
    - `linearProgressiveBlur` (S9-1, wider windows blur more).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`), with every curve, cell, circle and count computed from data.
  - **Devices already used in this series, and so ruled out:**
    - from the first two videos: conveyors, glow, CSS 3D, path morphs, motion blur, magnify, region blur, chromatic aberration, typewriters, rack focus, count-ups, pies, freezes, trails, camera pans and push-ins, card flips, thermal vision, venetian blinds, contour lines, shine, dartboards, carousels, padlocks and stamps;
    - from *Two Thirds Sure*: the spinning coin, the signpost, progressive pixelation, the machine with pipes, the liquid cylinder, coin stacks, redaction bars, the tug-of-war, the people grid, stacked hills, the fisheye, pendulum tags, falling blocks, scissors, risk lines with a pin, scanlines, the page turn, crystal growth, the glyph rotation, the narrowing bracket, the ruler, the lattice, the ratchet, the factor split and halftone;
    - from *Measured in Ellipses*: the compass, the folding rule, dealt cards, the see-saw, deviation rectangles, the crease fold, the balloon, the dial, the weather vane, callipers, torn edges, the concertina, stitched patches, the lifted blank, the warped grid, faders, snapshots, numbered rings, long shadows, the prototype burst, the pen plotter, the dragged point, taut strings, the rubber band, the eraser, the spirit level, templates, magnets, the bowing ladder, split panes, the blending triangle, the lighthouse sweep, the pinwheel, the burlap sack, radio buttons, tally marks, residual squares, drawers, sprouting columns, lift and drop, the clamp and the scatter-plot matrix;
    - from *Two Ways to Write a Seven*: the pen on paper, the constellation, waveforms, weight stems, the colour drain, the colour plane, the encoder and decoder, leashes, the abacus, rolling marbles, masks and gears, the fading soft-label bar, dot size as weight, the hardening chips, spines, flags, membership bars, lassos, the round trip, spreading liquid, the heat table, the taxi grid, the dendrogram knife, chain links, the knob and the elbow plot.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.15 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~23 min of beats (11 sections, 27 beats). At the pace of the recent videos that narrates to about 17–18 min (*Two Ways to Write a Seven* planned ~21 and ran 14:40 of speech). Appendix D lists cuts worth about 2 minutes. |
| **Assumed audience** | Someone who knows what a classifier and a regression do, what an average and a bell curve are, and that a probability lies between 0 and 1. A density, Bayes' rule, a Gaussian's mean and covariance, bias and variance, and cross-validation are each explained again in a sentence when they appear. No calculus beyond "how fast a curve bends". |
| **Thesis** | When no formula can be trusted to fit the whole input space, assume only that **similar inputs have similar outputs**. Then keep the training data, and answer each question by finding the stored examples near it and combining them. For a **density**, count how many examples fall near a point: in fixed bins (the histogram), in a window centred on the point (the naive estimator), with smooth bumps (the kernel estimator), or by fixing how many neighbours to include and measuring how far you must reach (k-nearest neighbours). For **classification**, let the neighbours vote. To save memory, keep only the examples that define the boundary. Everything rests on the **distance**, which can be learned, and which works even for things that aren't vectors. **Outliers** are points whose neighbourhood is much emptier than their neighbours' neighbourhoods. For **regression**, average the neighbours' outputs (a smoother). And one knob, the window width or the number of neighbours, decides everything: too small and the estimate follows the noise; too large and it smooths away the signal. So tune it on held-out data. |
| **One-line answer** | Keep the examples, ask the nearest ones, and choose how many to ask on data you held back. |

**Terminology (say each once, when it first appears):**
- **Parametric / semiparametric / nonparametric:** one model with a few parameters for the whole input space / a mixture of a few such models / no fixed form, only local estimates from nearby examples, so complexity grows with the data.
- **Instance-based / memory-based learning:** storing the training examples and interpolating from them.
- **Lazy / eager learning:** computing nothing until a query arrives / fitting a model as soon as the training set is given.
- **Cumulative distribution / density:** the fraction of the data at or below a value / how crowded the data is near a value (the slope of the cumulative distribution).
- **Histogram:** counts in fixed bins of a chosen **bin width** from a chosen **origin**.
- **Naive estimator:** a bin of width h always centred on the query point; each example has a box-shaped **region of influence**.
- **Kernel estimator (Parzen windows):** a smooth **kernel** (usually a Gaussian bump) of **window width** h on every example, summed.
- **k-nearest-neighbour (k-nn) estimator:** fix the number of neighbours k and use the distance to the k-th nearest one as the window.
- **Curse of dimensionality:** in many dimensions, bins multiply and nearly all are empty, and "close" loses its meaning.
- **k-nn classifier / nearest-neighbour classifier:** the majority class among the k nearest examples / k = 1.
- **Voronoi tessellation:** the cells of points closer to one example than to any other.
- **Condensed nearest neighbour:** keeping only a **consistent subset**: one that still classifies every training example correctly with 1-nn. The smallest one is the **minimal consistent subset**.
- **Distance learning (metric learning):** fitting the distance itself from labelled data; **large margin nearest neighbour** is one method.
- **Hamming distance:** the number of attributes on which two examples differ.
- **Similarity-based representation:** an example described by its similarity to every training example.
- **Outlier (novelty, anomaly) / one-class classification:** an example very unlike the rest / modelling only the typical examples.
- **Local outlier factor (LOF):** how empty an example's neighbourhood is compared with its neighbours' neighbourhoods.
- **Smoother / smooth:** a nonparametric regression estimator / its estimate.
- **Regressogram / running mean / kernel / k-nn / running line smoother; loess:** binned averages / a centred-window average / a kernel-weighted average / a k-neighbour average / a local straight line / a local line fitted with kernel weights.
- **Smoothing parameter:** the bin or window width h, or the number of neighbours k.
- **Undersmoothing / oversmoothing:** following the noise / flattening the real shape.
- **Smoothing spline:** a fit that pays for error and also for **curvature**, traded off by λ.
- **Case-based reasoning:** the same idea in AI: answer from similar past cases, and justify the answer by listing them.

### Notation on screen
- **Sample:** `X = {xᵗ}, t = 1…N`; the estimate of the density `p̂` is written in words or as `p(x) ≈ …` where mono can't place a hat (no combining marks).
- **Counts:** `#{xᵗ ≤ x} / N`; histogram `#{xᵗ in the same bin as x} / (N h)`; naive `#{x − h/2 < xᵗ ≤ x + h/2} / (N h)`.
- **Kernel:** `(1 / (N h)) Σₜ K((x − xᵗ) / h)`, `K(u) = (1/√(2π)) exp(−u²/2)`.
- **k-nn density:** `k / (2 N d_k(x))`; with a kernel, `(1 / (N d_k(x))) Σₜ K((x − xᵗ) / d_k(x))`.
- **Many dimensions:** `(1 / (N hᵈ)) Σₜ K((x − xᵗ) / h)`; Mahalanobis kernel with `uᵀ S⁻¹ u`.
- **Classification:** `gᵢ(x) = (1 / (N hᵈ)) Σₜ K((x − xᵗ) / h) rᵢᵗ`; k-nn `P(Cᵢ | x) = kᵢ / k`.
- **Condensed nearest neighbour:** `E'(Z | X) = E(X | Z) + λ |Z|`.
- **Learned distance:** `D(x, xᵗ | M) = (x − xᵗ)ᵀ M (x − xᵗ)`; `M = LᵀL`, `z = Lx`, `D = ‖z − zᵗ‖²`.
- **Hamming:** `HD(x, xᵗ) = Σⱼ 1(xⱼ ≠ xⱼᵗ)`.
- **LOF:** `LOF(x) = d_k(x) / (average of d_k(s) over the neighbours s of x)`.
- **Smoothers:** `g(x) ≈ Σₜ w((x − xᵗ)/h) rᵗ / Σₜ w((x − xᵗ)/h)`, and the same with `K`.
- **Smoothing spline:** `Σₜ [rᵗ − g(xᵗ)]² + λ ∫ [g''(x)]² dx`.
- **Fractions** as `1/2`, never `½`-style glyphs. Arrows as `→` and `⇒`, never `⟹`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas and numbers.
- **Colours for the whole video:**
  - **Grey-white:** stored training examples.
  - **Gold:** the query point, and whatever reaches out from it (windows, neighbour circles).
  - **Amber / teal:** the two classes.
  - **Violet:** estimates: density curves, smooths, decision boundaries.
  - **Rose:** what goes wrong: empty bins, wrong votes, outliers, undersmoothing.
  - **Slate:** structure: axes, cells, distances.

### Recurring elements
1. **The street.** The top-down neighbourhood map with priced houses: the cold open (S0-1, S0-2) and the close (S10-1).
2. **The 1-D sample.** About twenty ticks on 0–8, under every density estimate (S2-1, S2-2, S2-4, S2-5).
3. **The two-class plane.** Amber and teal points: the vote (S4-1), the k-nn sphere and Voronoi cells (S4-2), keying out the interior (S5-1) and the gate (S5-2).
4. **The noisy curve.** 60 points from `sin x + 0.3x` plus noise: parametric versus local (S1-1), every smoother (S8), and choosing the width (S9).
5. **The gold query and its reach.** Whatever reaches out from a query (window, circle, bell, thread) is gold, everywhere.
6. **The countdown ring.** Violet, 4 s, top-right, on the three pause beats only.

### Running examples (from the source unless marked)
- **Pricing a house nobody has sold** (illustration, not in the source): you don't fit one formula to every house in the country; you look at the few most similar houses nearby (S0).
- **A small 1-D sample** (generated, illustration, in the spirit of the source's figures on the range 0–8): about 20 points, used for the histogram, naive, kernel and k-nn pictures at three widths each (S2).
- **Six points on a line** (computed): 1, 2, 2.5, 3, 6, 7, window width 2 (pause 1).
- **Eight dimensions, ten bins each** (source): 10⁸ bins (S3).
- **Two classes in a plane** (generated, illustration): amber and teal examples for the kernel vote, the k-nn vote and the Voronoi cells (S4, S5).
- **A query and its five nearest neighbours** (computed): at distances 0.67, 0.90, 0.97, 1.23, 1.35, classes ×, ○, ○, ×, × (pause 2).
- **Six labelled points on a line** (computed): class A at 1, 2, 3 and class B at 5, 6, 8, seen in the order 3, 8, 1, 5, 2, 6 (pause 3).
- **A stretched class** (computed, after the source's Figure 8.7): a class spread along a diagonal and another across it. Euclidean 3-nn picks ○, ○, ×, a wrong majority; Mahalanobis 3-nn picks ×, ×, × (S6.2).
- **Credit-card fraud, tumours in images, network intrusions, a patient's unusual readings, faulty sensors** (source): outliers (S7.1).
- **One outlier in thirty points** (computed): moves the mean, triples the spread and turns a weak correlation (0.28) into a strong one (0.94) (S7.1).
- **A query near a cluster and one far away** (computed, after Figure 8.8): LOF 1.2 and 3.8 with k = 3 (S7.2).
- **A noisy curve** (generated, illustration): 60 points from `sin x + 0.3x` with noise on 0–8, for every smoother and for choosing the width (S8, S9).
- **One face image per person** (source, forensics): k-nn works with very few labelled examples (S10).

### Pause beats (4 s countdown ring each)
1. **S2.3, count the window.** Six points: 1, 2, 2.5, 3, 6, 7. A window of width 2 is centred on the query. What is the estimated density at 2.5, and at 5? *(At 2.5, the window (1.5, 3.5] holds 2, 2.5 and 3: three of six points, over a width of 2, so 3/(6 × 2) = 0.25. At 5, the window (4, 6] holds only 6: 1/12, about 0.083. Three times thinner.)*
2. **S4.3, who wins the vote?** A query's five nearest neighbours, nearest first: ×, ○, ○, ×, ×. What does the classifier say with one neighbour, with three, and with five? *(One: ×. Three: ○, two votes to one. Five: ×, three to two. The answer flips twice: the number of neighbours matters.)*
3. **S5.3, what gets stored?** Class A at 1, 2 and 3; class B at 5, 6 and 8. Condensed nearest neighbour sees them in the order 3, 8, 1, 5, 2, 6. Which points does it keep, and is that the smallest set that works? *(It keeps 3, 8 and 5. 3 goes in first; 8 is misread as A, so it goes in; 1 is read correctly; 5 is nearer 3 than 8, so it's misread and goes in; 2 and 6 are read correctly. A second pass changes nothing. But it isn't the smallest: once 5 is stored, 8 is no longer needed, and 3 and 5 alone classify all six. Greedy, and order-dependent.)*

---

## S0. Cold open (~0.8 min) *[§8.1, paragraph 2; illustration]*

**S0.1: Ask the neighbours**
- How would you price a house that has never been sold? You wouldn't fit one formula to every house in the country. You'd find the few houses most like it, nearby and of a similar size, and see what they went for.
- That's the whole idea of this video: assume nothing about the shape of the answer, only that **similar inputs have similar outputs**. Keep the examples, and when a question comes, ask the nearest ones.


*Animation, slide S0-1 · Ask the neighbours*
- **The street** (recurring element 1, *illustration*): a top-down map of a neighbourhood, built as plain SVG: blocks, roads, and about thirty small house outlines, each with a sale-price tag (made-up prices, labelled *illustration*). The tags fade in block by block.
- A new house drops into an empty plot with a gold `?` tag.
- On *the few houses most like it*: the roofs of its five most similar neighbours light gold, one at a time. Similarity here means both distance on the map and size, so one near house that is much larger is skipped, and a slightly farther one of the right size is chosen.
- The five tags lift off their houses and gather in a column beside the new house. Their average counts into the `?` tag, which settles to a price.
- On *similar inputs have similar outputs*, the caption sets under the map. The video's only map.
**S0.2: What's ahead**
- Estimating a density by counting nearby points; classifying by a vote of neighbours; keeping only the examples that matter; choosing the distance; spotting outliers; smoothing a noisy curve; and deciding how far "nearby" should reach.


*Animation, slide S0-2 · What's ahead*
- The camera stays on the street, and seven houses along one road take a topic each, set on a small sign by the door: *density*, *classification*, *keep less*, *distance*, *outliers*, *smoothing*, *how far to reach*.
- As each is named, that house's windows switch on, warm yellow. The lights stay on; nothing else moves.
- The title sets across the sky above the roofs: *Ask the Neighbours*.
## S1. Models versus memories (~1.5 min) *[§8.1]*

**S1.1: One model, or many local ones**
- A **parametric** method assumes one model for the whole input space: a line for regression, a Gaussian for each class. Then learning is just estimating a few numbers. But if the assumption is wrong, the error can be large.
- A **semiparametric** method allows a few such models in a mixture. A **nonparametric** method assumes only that the world is smooth: similar inputs mean similar things. There's no single global model; a local estimate is built when it's needed, from the nearby training examples only.
- So the complexity isn't fixed in advance. It grows with the data, or rather with how complicated the problem in the data is.


*Animation, slide S1-1 · One model, or many local ones*
- **The noisy curve** (recurring element 4) is drawn as grey-white points across a plane.
- **Parametric:** one straight line is fitted to all of them. Where the data bends away from it, the gaps between the points and the line fill rose: *one model, large error where it's wrong*.
- **Nonparametric:** the line fades. A gold query marker steps along the x-axis. At each stop, `barrelDistortion`, the video's only lens bulge, swells the plane around the marker. The nearby points loom large and the far ones shrink to the edges: *only what's near counts*.
- At each stop, the local average of the bulged points drops a violet dot. The dots join into a violet curve that follows the bend the line missed.
- The caption sets: *no global model; local estimates, built when needed*.
**S1.2: Lazy learning has a price**
- These methods are also called **instance-based** or **memory-based**: they store the training set and interpolate from it. And **lazy**: unlike eager parametric models, they compute nothing until a query arrives.
- The price: storing all N examples takes memory in proportion to N, and finding the similar ones takes time in proportion to N, for every query. A parametric model keeps a number of parameters that grows with the input dimension (d, or d² for a covariance), and N is usually far larger.


*Animation, slide S1-2 · Lazy learning has a price*
- **Eager**, left: a small card holds a model's numbers. Its size is labelled *grows with d, or d²*. The training points beside it fade out: *the data can go*.
- **Lazy**, right: one stored example, a small card with a point and its label. `pattern`, the video's only tiling, repeats the card into a wall that grows row by row as its label steps N = 10, 100, 1,000. The label reads *memory grows with N*.
- A query arrives and a gold reading head runs along every card in the wall, row by row. A second label beside it reads *time per query grows with N*.
- The eager card answers in one step, with a single tick. The caption sets: *eager: fit once / lazy: work at every query*.
## S2. Counting nearby points (~3.6 min) *[§8.2, eqs. 8.1–8.9, Figs. 8.1–8.4]*

**S2.1: From counts to a density**
- Start in one dimension. The cumulative distribution at x is estimated by the fraction of examples at or below x.
- The density is its slope: count the examples in a short interval of width h starting at x, divide by N, and divide by h.
- Every method in this section is a variant of that count: different ways of deciding which examples are close enough, and how much each one counts.


*Animation, slide S2-1 · From counts to a density*
- **The 1-D sample** (recurring element 2, *illustration*): about twenty grey-white ticks drop onto a number line from 0 to 8.
- A vertical gold scan line moves from left to right. Each time it passes a tick, a step curve above the line rises by 1/N. This builds the cumulative distribution. The label reads `#{xᵗ ≤ x} / N`.
- A short gold interval of width `h` is placed on the line. The step curve's rise across it is marked by a right-angled rise-over-run triangle: rise = count / N, run = h, slope = the density.
- The formula sets beside it: `(#{xᵗ ≤ x + h} − #{xᵗ ≤ x}) / (N h)`.
**S2.2: Histograms and windows**
- The **histogram**, the oldest and most popular: cut the line into bins of width h from an origin, and use each bin's count divided by N times h.
- The origin matters near bin edges, but the width matters most. Narrow bins give a spiky estimate; wide bins a smooth one. Empty bins give zero, and the estimate jumps at every bin edge. One advantage: once the counts are stored, the training data can be thrown away.
- The **naive estimator** drops the origin. Centre a bin of width h on the query itself. Equivalently, give every example a box of width h around it, and add up the boxes covering the query. The boxes are hard-edged, so the estimate still jumps, now at each example plus or minus half a width.


*Animation, slide S2-2 · Histograms and windows*
- **Histogram:** the line is cut into bins from an origin marker (a small gold flag at `x₀`). Over each bin, a flat lid lowers from the top of the frame and stops at that bin's count, scaled by 1/(Nh), so the lids form the histogram's outline. Over empty bins, the lid drops all the way to the line and turns rose: *zero*.
- **The origin matters:** the flag slides right by half a bin. The bin edges slide with it, and the lids re-settle at their new counts; two visibly change height. Then the width halves: each lid splits in two, and the outline turns spiky.
- **Naive estimator:** the flag is lifted away. Each tick now grows its own translucent box of width `h`, centred on the tick. Where boxes overlap they stack, and a violet outline traces the top of the stack: the estimate. Small rose notches mark the jumps at every tick plus or minus half a width.
**S2.3: Pause: count the window**
- *Pause beat 1.* Six points: 1, 2, 2.5, 3, 6, 7. A window of width 2 is centred on the query. What's the estimated density at 2.5, and at 5?
- *After the pause:* at 2.5, the window holds three of the six points, over a width of 2: 3 over 12, or 0.25. At 5, it holds only one: 1 over 12. Three times thinner.


*Animation, slide S2-3 · Pause: count the window*
- **During the countdown:** six ticks at 1, 2, 2.5, 3, 6 and 7 on a number line, with labelled values. A gold window frame of width 2 sits over 2.5, and a second, dashed frame over 5. The question sets: *estimated density at 2.5? at 5?* The ring (recurring element 5) runs, and nothing else moves.
- **Answer:** the ticks inside the first frame turn gold, one by one: 2, 2.5, 3. The sum sets beneath: `3 / (6 × 2) = 0.25`.
- The frame slides to 5. Only 6 turns gold: `1 / (6 × 2) ≈ 0.083`.
- A small bar beside each frame shows the two heights, three to one.
**S2.4: Smooth bumps**
- For a smooth estimate, replace each box by a smooth bump, a **kernel**, usually a Gaussian. That's the **kernel estimator**, also called **Parzen windows**: the sum of bumps instead of the sum of boxes.
- Every example now affects every point, less and less with distance; in practice the bump can be cut off beyond three widths. Any bump that peaks at zero and falls off symmetrically will do.
- The window width sets the trade: a narrow width gives each example a big effect on a small region, so the estimate is spiky; a wide one makes the bumps overlap into a smooth curve. If the kernel is itself a density, the estimate is a proper density, and it inherits the kernel's smoothness.
- One problem: the same width everywhere. Where data is dense it may be too wide; where data is sparse, too narrow.


*Animation, slide S2-4 · Smooth bumps*
- **The 1-D sample** returns. On *smooth bump*, `snowFall`, the video's only weather, drifts down over the line. Flakes settle around each tick and pile into a soft drift, one Gaussian bump per example, drawn from the kernel formula (each tick's drift has the same area).
- A violet curve traces the sum of the drifts. The formula sets: `(1 / (N h)) Σₜ K((x − xᵗ) / h)`.
- **The width:** the snow stops. The drifts are redrawn three times, narrow, medium and wide (labels `h = 0.25`, `0.5`, `1`). Narrow drifts stand alone and the sum is spiky; wide ones merge into one smooth slope. Each redraw is computed, not morphed.
- **Cut-off:** at one bump, two dashed markers at ±3h show where the bump is cut to zero.
- **One width everywhere:** a rose bracket over the dense region reads *too wide here*, and one over the sparse tail reads *too narrow here*.
**S2.5: Fix the count, not the width**
- The **k-nearest-neighbour estimator** adapts the width to the data. Fix the number of neighbours, k, which is much smaller than N, and measure the distance to the k-th nearest example. The estimate is k divided by 2N times that distance: a naive window just wide enough to hold k examples.
- Where data is dense, the windows are small; where it's sparse, they're wide.
- The estimate is continuous, but it has kinks, where the k-th neighbour changes. And it isn't a proper density: far from the data it falls off only like one over the distance, so its total area is infinite. *(Source correction, A.2.)*
- Smoother: use a kernel whose width is that k-th-neighbour distance, so the smoothing adapts to the local density.


*Animation, slide S2-5 · Fix the count, not the width*
- **The 1-D sample** with three gold query markers: one in a dense region, one in a sparse region, and one between them.
- At each marker, a gold interval grows outward symmetrically. Each tick it reaches clicks a counter `1, 2, 3`. At 3 it stops, and its half-width is labelled `d₃(x)`. The dense marker's interval stays short; the sparse marker's interval is long.
- At each marker, a violet dot rises to the height `3 / (2N d₃(x))`, computed. Then the full k-nn estimate is drawn as one violet curve through them.
- **Kinks:** small rose ticks mark the points on the curve where the third neighbour changes and the slope jumps. The label reads *continuous, but with kinks*.
- **Not a density:** the curve's tails run off both edges of the frame. An arrow on each reads *falls like 1/distance*, and a chip reads *area: infinite*.
## S3. Many dimensions (~1.3 min) *[§8.3, eqs. 8.10–8.12]*

**S3.1: Bumps in many dimensions**
- In d dimensions the kernel estimate is the same sum, divided by N times h to the power d, with a kernel that integrates to one over the whole space, such as a round multivariate Gaussian bump.
- **The curse of dimensionality:** with eight inputs and ten bins on each, there are a hundred million bins. Unless the data is enormous, nearly every bin is empty, and the estimate there is zero. In many dimensions, "close" itself gets blurry, so the width must be chosen with care.
- A round bump treats every direction alike. If the inputs are on different scales, normalise them to the same variance. Better still, shape the bump like the data, using the sample covariance: that's measuring closeness by the Mahalanobis distance instead of the Euclidean one.


*Animation, slide S3-1 · Bumps in many dimensions*
- **Bins multiply:** a row of 10 bin cells on a line becomes a 10 × 10 grid, then a wireframe 10 × 10 × 10 block drawn in flat isometric. Twenty data dots sit in the grid, nearly all cells empty. A label beside it steps `10`, `100`, `1,000`, then `10⁸` for eight inputs, with the caption *almost every bin empty*.
- **"Close" gets blurry:** a query dot with a near neighbour and a far one, joined by two distance lines. As the dimension count beside it climbs (2, 8, 50), `contrast`, the video's only contrast drop, flattens the scene toward a uniform grey. The near and far points become hard to tell apart, and their computed distance ratio shrinks toward 1. *In many dimensions, everything is about equally far.*
- **Shape the bump:** contrast returns. On a tilted 2-D cloud, a round bump outline (a circle of one width) is replaced by an ellipse shaped by the cloud's sample covariance: *Mahalanobis distance*.
## S4. Classification by neighbours (~3.0 min) *[§8.4, eqs. 8.13–8.16, Fig. 8.5; §8.10 Cover & Hart]*

**S4.1: Every example votes**
- To classify, estimate each class's density from that class's examples. With the class's share of the data as its prior, the discriminant for a class becomes a sum of kernel values over that class's examples alone.
- So every training example votes for its own class, and only its own class. The kernel sets the weight of the vote: closer examples count more. Pick the class with the heaviest vote.


*Animation, slide S4-1 · Every example votes*
- **The two-class plane** (recurring element 3, *illustration*): amber and teal points. A gold query appears.
- Two ballot boxes stand at the right edge, one amber, one teal. From every point, a ballot token flies to its own class's box. The token's size is its kernel weight at the query, so near points send large tokens and far ones send specks. Tokens are computed from a Gaussian kernel.
- When the last token lands, each box's slot shows its total weight. The heavier box's lid opens, and the query takes that colour.
- The formula sets beneath: `gᵢ(x) = (1 / (N hᵈ)) Σₜ K((x − xᵗ) / h) rᵢᵗ`. The term `rᵢᵗ` is highlighted with the note *each example votes only for its own class*. The video's only ballot boxes.
**S4.2: The k-nearest-neighbour classifier**
- With the k-nn estimate, draw the smallest sphere around the query that holds k examples. If kᵢ of them are in class i, the posterior probability of class i comes out as kᵢ over k.
- So the **k-nn classifier** picks the class with the most examples among the k nearest. All neighbours get an equal vote; ties are broken at random or by weighting. With two classes, an odd k avoids ties, and confusion is usually between two neighbouring classes anyway.
- With k = 1, the **nearest-neighbour classifier**, every query takes the class of its single nearest example. The plane splits into **Voronoi cells**, one per example, and the class boundary runs along the cell walls: piecewise straight.


*Animation, slide S4-2 · The k-nearest-neighbour classifier*
- **The k-nn sphere:** on the same plane, a gold circle grows from a new query until it holds k = 5 points. The five are counted into a row of chips, three amber and two teal, and the fraction sets: `P(amber | x) = 3/5`.
- **Equal votes:** the five chips are the same size, unlike the ballot tokens before.
- **One neighbour:** the circle shrinks to k = 1. The plane splits into Voronoi cells, computed. On *the class of its single nearest example*, `lines`, the video's only hatching, fills each cell with diagonal stripes in its example's class colour.
- The cell walls where amber meets teal thicken into a violet boundary, piecewise straight. The label reads *Voronoi tessellation*.
**S4.3: Pause: who wins the vote?**
- *Pause beat 2.* A query's five nearest neighbours, nearest first: cross, circle, circle, cross, cross. What does the classifier say with one neighbour, with three, and with five?
- *After the pause:* one neighbour says cross. Three say circle, two votes to one. Five say cross again, three to two. The answer flips twice, so the number of neighbours is a real choice.


*Animation, slide S4-3 · Pause: who wins the vote?*
- **During the countdown:** the query at the centre, and its five nearest neighbours at their computed distances: × at 0.67, ○ at 0.90, ○ at 0.97, × at 1.23, × at 1.35. Each is labelled with its rank. The question sets: *one neighbour? three? five?* The ring runs, and nothing else moves.
- **Answer:** a gold circle grows to rank 1: a verdict chip reads `×`. It grows to rank 3: the chip changes to `○  2 : 1`. It grows to rank 5: the chip changes back to `×  3 : 2`.
- The three verdicts stay side by side: `k = 1: ×`, `k = 3: ○`, `k = 5: ×`.
**S4.4: Never worse than twice the best**
- How good can it be? With unlimited data, the nearest-neighbour classifier's error is never more than twice the Bayes error, the lowest error any classifier can achieve. In that sense, half of all the information in an infinite labelled sample is in the single nearest neighbour.
- With more neighbours, the error approaches the Bayes error, as the number of neighbours grows, but more slowly than the data. *(Source qualification, A.3.)*
- It's simple, widely used, and works even with very few labelled examples: in forensics, there may be only one face image per person.


*Animation, slide S4-4 · Never worse than twice the best*
- **Two bars:** a short slate bar labelled *Bayes error, the lowest possible*, and a dashed outline twice its height labelled *2 × Bayes*. A gold bar for *1-nn, with unlimited data* rises and stops inside the outline.
- **More neighbours:** beside it, a gold bar labelled *k-nn* steps down as `k` and `N` both grow (k = 1, 5, 25, …), settling onto the Bayes line. A small note reads *k grows, but more slowly than N*. The bar heights are schematic, labelled *illustration*.
- **One face per person:** a row of plain face silhouettes, one per person, each with a single label. A new face finds its nearest silhouette, and that silhouette's label lights.
## S5. Keeping only what matters (~2.3 min) *[§8.5, eq. 8.17, Figs. 8.5–8.6]*

**S5.1: Only the boundary matters**
- Time and memory grow with the training set. Can we store fewer examples and lose nothing? Choose the smallest subset that, used in place of all the data, doesn't increase the error.
- For 1-nn, only the examples whose cells touch the class boundary define it. An example deep inside its class's region can go: its nearest neighbour is the same class anyway, so removing it causes no error on the training set. A subset with that property is a **consistent subset**; we want the smallest, the **minimal consistent subset**.


*Animation, slide S5-1 · Only the boundary matters*
- **The Voronoi plane** returns, hatched (callback to S4-2). Every point whose cell touches only cells of its own class is an interior point.
- On *an example deep inside its class's region can go*, `colorKey`, the video's only keying, keys out the interior points. Their cells dissolve into their neighbours' cells, and the points vanish as if their colour were removed.
- The violet boundary doesn't move: before and after are drawn on the same frame, and the boundary is computed from both sets and identical.
- A counter reads `kept: n of N`, computed at build (A.16), and the label reads *consistent subset*.
**S5.2: Condensed nearest neighbour**
- The best-known method, **condensed nearest neighbour**, is greedy. Start with an empty store. Go through the examples in random order; classify each by 1-nn using only what's stored so far. If it's wrong, store it; if it's right, skip it. Repeat passes until nothing more is added.
- It's a local search: a different order can give a different subset, with a different accuracy on new data. It doesn't guarantee the minimal subset; finding that is NP-complete.
- Its goal can be written as an error plus a price on memory: the training error with the stored subset, plus lambda times the subset's size. Small lambda favours accuracy, large lambda favours a small store. Condensed nearest neighbour is one way to lower that total; others can be designed.


*Animation, slide S5-2 · Condensed nearest neighbour*
- **The algorithm card:** the four lines of the procedure, set in mono, with the current line highlighted as it runs.
- **The gate:** the two-class plane's points queue in random order on the left. One by one, each passes a gate in the middle. There, it is classified by 1-nn against the points already stored on the right.
  - Right: a slate tick, and the point fades out.
  - Wrong: a rose cross, and the point walks into the store.
- The first pass stores a handful; the second adds one or two; the third adds none. Two labels, the pass number and `|Z|`, update after each pass, computed.
- **The trade-off:** the formula `E'(Z | X) = E(X | Z) + λ |Z|` sets under the store. The term `λ |Z|` grows as each point walks in.
**S5.3: Pause: what gets stored?**
- *Pause beat 3.* Class A at 1, 2 and 3; class B at 5, 6 and 8. The algorithm sees them in the order 3, 8, 1, 5, 2, 6. Which points does it store? And is that the smallest set that works?
- *After the pause:* it stores 3, 8 and 5. Three goes in first. Eight is read as A, wrongly, so it goes in. One is read correctly. Five is nearer three than eight, so it's misread and goes in. Two and six are read correctly, and a second pass adds nothing. But it isn't the smallest: once five is stored, eight isn't needed. Three and five alone get all six right.


*Animation, slide S5-3 · Pause: what gets stored?*
- **During the countdown:** a number line with A at 1, 2 and 3 (amber) and B at 5, 6 and 8 (teal). Above it is a queue of six chips in order: `3 8 1 5 2 6`, and below it an empty *store* tray. The question sets: *which are stored? the smallest set?* The ring runs, and nothing else moves.
- **Answer:** each chip in turn drops to the line. Its nearest stored point is joined to it with a short slate arc, and it is read.
  - 3 goes in (the store is empty).
  - 8 is read as A: wrong, so it goes in.
  - 1 is read as A: right.
  - 5 is nearer 3 than 8: wrong, so it goes in.
  - 2 and 6 are read right.
  - Second pass: no change. The store reads `3 8 5`.
- **Not minimal:** 8 dims to a dashed outline, labelled *not needed once 5 is stored*. With 3 and 5 alone, all six are checked again and read right: `{3, 5}`.
## S6. It's all in the distance (~2.6 min) *[§8.6, eqs. 8.18–8.22, Fig. 8.7]*

**S6.1: Every classifier measures distance**
- k-nn rests on one idea: the more similar two examples, the more likely they share a class. Most classifiers can be recast that way.
- With one Gaussian per class, choosing the most likely class is choosing the **nearest mean**: Euclidean if the classes are round with equal spreads, Mahalanobis with each class's covariance otherwise. With a mixture of clusters per class, choose the class that owns the nearest cluster centre.
- The nonparametric case can go further: a different distance in each small region of the input space, a **locally adaptive** distance, used with k-nn.


*Animation, slide S6-1 · Every classifier measures distance*
- **One query, three ways to measure.** The query stays fixed in the centre, and the scene around it changes three times.
  1. **Nearest mean:** two class means, with distance lines to the query labelled with their lengths. First the lines are plain Euclidean, under round outlines; then they are Mahalanobis, under each class's ellipse. The shorter line wins.
  2. **Nearest cluster centre:** each class splits into two or three cluster centres. Distance lines go to all of them, and the class of the nearest centre wins.
  3. **Local distances:** small ellipses tile the plane, each tilted to the local data. The query's neighbourhood takes the shape of the ellipse it sits in: *a different distance in each region*.
**S6.2: Learning the distance**
- **Distance learning** fits the distance itself from labelled data, then uses it with k-nn. The usual form is a Mahalanobis distance with a matrix M to be learned. For example, **large margin nearest neighbour** chooses M so that every example's same-class neighbours are closer than any different-class example, by a margin.
- Example: a class stretched along a diagonal, and another class across it. Under the ordinary distance, the query's three nearest neighbours include two from the wrong class. Under the stretched distance, all three are from the right one. *(Computed, A.5.)*
- In many dimensions, keep M simple: make it sparse, or low-rank, as L transposed times L with L having fewer rows than columns. Then the learned distance is just the ordinary squared distance between projections z = Lx. So learning a distance, reducing dimensions and extracting features are three views of one task: the ideal distance is the Euclidean distance in the fewest, best-extracted dimensions. In the example, projecting onto one direction separates the classes.


*Animation, slide S6-2 · Learning the distance*
- **The stretched class** (computed, A.5): × points along a diagonal, ○ points across it, and the query at the centre.
- **Euclidean:** a gold circle grows until it holds three points: ○, ○, ×. The verdict chip reads `○` in rose: *wrong*.
- **Learned:** the formula `D(x, xᵗ | M) = (x − xᵗ)ᵀ M (x − xᵗ)` sets. The circle reshapes into an ellipse along the diagonal, as M is learned. Its three nearest are ×, ×, ×, and the chip reads `×`.
- **Low rank:** the formula `M = LᵀL`, `z = Lx` sets. Every point slides along its perpendicular onto one line, the direction L: the × points land together at 0 and the ○ points land apart, at ±0.9 and beyond. The caption sets: *a learned distance = a plain distance after a projection*.
- Three linked words set in a row: *distance · fewer dimensions · features*.
**S6.3: Beyond vectors**
- For discrete attributes, the **Hamming distance** counts the attributes on which two examples differ.
- Any application's own similarity works too: matching image parts in vision, sequence alignment scores in bioinformatics, document similarity in language processing. None of these needs the examples written as vectors.
- And with any similarity score, an example can be described by its similarities to all N training examples. That N-long list is a new vector that any learner can use.


*Animation, slide S6-3 · Beyond vectors*
- **Hamming:** two rows of eight attribute chips (colour, shape, size …). The mismatched columns flash rose, and a counter reads `HD = 3`.
- **Other similarities:** three small icons arrive: an image patch matched to another patch, two gene strings aligned with gaps, two documents with shared words underlined. Each pair gets a similarity score chip; none shows coordinates.
- **A new vector:** one example on the left, and all N training examples in a column on the right. Each similarity score becomes a bar, and the bars line up into a vector `x' = [s(x, x¹), …, s(x, xᴺ)]`, labelled *a new representation any learner can use*.
## S7. Outliers (~2.2 min) *[§8.7, eq. 8.23, Fig. 8.8]*

**S7.1: What doesn't normally happen**
- An **outlier**, novelty or anomaly is an example very unlike the rest. In credit-card transactions it may be fraud; in an image, a tumour; in network traffic, an intrusion; in a patient's readings, a significant change. Or it may be a recording error from a faulty sensor, to be removed before computing statistics.
- It's rarely treated as a two-class problem: outliers are few, and they don't share a pattern a classifier could learn. Instead, model the typical examples, **one-class classification**, and flag anything that doesn't fit. Often the training data itself is unlabelled, with some outliers mixed in.
- So outlier detection is density estimation followed by a check for low density. The model can be parametric (one Gaussian: flag a large Mahalanobis distance from the mean), semiparametric (a mixture: flag examples far from every cluster centre, or forming a tiny cluster of their own), or nonparametric.
- When the training data contains outliers, nonparametric is safer: the more parametric the model, the less robust it is. One outlier among thirty points moves the mean, more than triples the spread, and turns a weak correlation of 0.28 into a strong one of 0.94. *(Computed, A.6.)*


*Animation, slide S7-1 · What doesn't normally happen*
- **Five cases** set in a row, as plain flat icons with captions: a card (*fraud*), a scan (*tumour*), a network (*intrusion*), a heart trace (*a patient's change*), a sensor (*a faulty reading*).
- **One class:** a cloud of typical points. A violet density contour is drawn around them: *model what's typical*. A stray point outside the contour turns rose: *anything that doesn't fit*.
- **Three kinds of model:** the contour is replaced in turn by one Gaussian ellipse, then by a mixture of small ellipses, then by a kernel density contour. Each shows the stray point outside it.
- **Robustness** (computed, A.6): thirty points with their fitted Gaussian ellipse. One outlier drops in far away at the top right. As it lands, `exposure`, the video's only overexposure, blows the frame out to white for a beat. It recovers to show the ellipse swollen and tilted toward the outlier.
- Readouts beside it: `sd 1.18 → 3.83`, `corr 0.28 → 0.94`.
**S7.2: The local outlier factor**
- A nonparametric density is high where there are many examples nearby. The **local outlier factor** compares how far an example must reach for its k-th nearest neighbour with how far its neighbours must reach for theirs: its own reach divided by their average reach.
- Close to 1, the example lives as densely as its neighbours: not an outlier. The larger it gets, the more likely it's an outlier. In the example, with three neighbours, a query at the edge of the cluster scores 1.2; one far above it scores 3.8. *(Computed, A.7; the formula is a simplified form, A.8.)*


*Animation, slide S7-2 · The local outlier factor*
- **The LOF cluster** (computed, A.7): five training points. Around each, a thin slate circle whose radius is the distance to its third nearest neighbour.
- **A query at the edge of the cluster** (4.8, 0.6): its own gold circle grows to its third neighbour, radius 1.91, about the size of the others. A ratio gauge, a horizontal bar with a mark at 1, fills to `1.2`. The label reads *about as dense as its neighbours*.
- **A query far above** (2.5, 8.0): its gold circle grows to a radius of 6.08, enormous next to the others, and the gauge fills to `3.8`, in rose. The label reads *much emptier than its neighbours: likely an outlier*.
- The formula sets beneath: `LOF(x) = d_k(x) / (average of d_k(s), s ∈ N(x))`.
## S8. Smoothing a noisy curve (~2.8 min) *[§8.8, eqs. 8.24–8.26, Figs. 8.9–8.12]*

**S8.1: Average the neighbours' outputs**
- In regression, each output is an unknown function of the input plus noise. A parametric method assumes a polynomial of some order. Here we assume only that close inputs have close outputs: find the inputs near x and average their outputs. This estimator is called a **smoother**, and its estimate a **smooth**.
- The **regressogram** is the histogram's twin: fixed bins from an origin, and the average output in each bin. It jumps at bin edges, and needs an origin.
- The **running mean smoother** centres the window on the query instead and averages inside it. It's popular for evenly spaced data such as time series; with noisy data, the median can replace the mean.


*Animation, slide S8-1 · Average the neighbours' outputs*
- **The noisy curve** returns. First its true function is drawn alone in slate. On *plus noise*, `rainFall`, the video's only rain, streaks down across the plot. Each point is knocked off the curve to its computed noisy position, and the rain clears.
- **Regressogram:** bin edges from an origin drop as faint vertical lines. In each bin, a flat violet step sits at the average of the points in it. The steps jump at the edges.
- **Running mean:** the bin lines fade. A gold window frame centred on a moving query slides across the plot. Its window average drops a violet dot as it goes, tracing the running-mean smooth.
- A small *median* chip appears beside the frame on *the median can replace the mean*.
**S8.2: Weights, neighbours and lines**
- The **kernel smoother** weights every output by a kernel of the distance, usually Gaussian, so farther points count less. Fix the number of neighbours instead of the width, and you get the **k-nn smoother**, which adapts to how dense the inputs are.
- Instead of a constant, fit a line locally: one more term in the Taylor expansion. The **running line smoother** fits a regression line to the neighbours of each query. Its weighted version, **loess**, gives farther points less say in the error.
- Each query has its own little fit; there's no single global curve to write down.


*Animation, slide S8-2 · Weights, neighbours and lines*
- **Kernel smoother:** the gold frame becomes a bell drawn under the query. A thin drop line links each point to the bell's height at that point's x: the longer the line, the more that point counts. The weighted average traces a smoother violet curve.
- **k-nn smoother:** the bell's width now changes as it moves, set to the distance of the fifth neighbour. It narrows over crowded points and widens over sparse ones; a small `k = 5` chip rides with it.
- **Running line:** at the query, a short straight plank is fitted by least squares to the points in the window. As the query moves, the plank tilts with the local slope, and its centre traces the running-line smooth.
- **Loess:** the plank's points take their bell weights (the drop lines return). The caption sets: *a local line, weighted*.
## S9. How much to smooth (~1.9 min) *[§8.9, eq. 8.27, Fig. 8.13]*

**S9.1: Not less, not more**
- Everything hangs on one knob: the bin or window width, or the number of neighbours. The aim is an estimate less variable than the data, smoothing away the noise, but not the real shape of the function.
- Too large, and many examples blur together: the real ups and downs are smoothed out (**oversmoothing**: high bias). Too small, and single examples dominate: even the noise survives (**undersmoothing**: high variance).
- **Smoothing splines** write this trade into the cost: the squared error of the fit, plus lambda times the total squared **curvature**, how fast the curve bends. A large lambda gives a smoother curve.


*Animation, slide S9-1 · Not less, not more*
- **One plot, one width.** The noisy curve with its kernel smooth is recomputed live as the width label sweeps `0.05 → 0.5 → 2.0`.
  - At `0.05`, the smooth jumps through every point; the label reads *undersmoothing: high variance*, in rose.
  - At `2.0`, the smooth sags flat through the bends; the label reads *oversmoothing: high bias*, in rose.
  - At `0.5`, it follows the shape: *just enough*.
- **The meaning of smoothing:** across a strip of the data below the plot, `linearProgressiveBlur`, the video's only graded blur, blurs from sharp at the left to heavy at the right. An arrow labelled *wider window* runs along it.
- **Smoothing splines:** the formula `Σₜ [rᵗ − g(xᵗ)]² + λ ∫ [g''(x)]² dx` sets. A curvature comb, short normal lines along the smooth whose lengths are `|g''|`, stands on the curve. As λ grows (`λ` chip steps up), the smooth relaxes and the comb's teeth shrink.
**S9.2: Let held-out data decide**
- Tune the width, the number of neighbours, or lambda by **cross-validation**. For a density, choose the value that gives the held-out data the highest likelihood. For classification or regression, the one with the lowest error on held-out data.
- On the noisy curve, the training error keeps falling as the window narrows, all the way to almost zero. The validation error falls, bottoms out around a width of 0.5, and rises again. *(Computed, A.9.)*


*Animation, slide S9-2 · Let held-out data decide*
- **The split:** the 60 points of the noisy curve divide: 40 stay grey-white (*training*), and 20 become hollow gold rings (*held out*).
- **Two error curves** (computed, A.9): training and validation mean squared error against the width, on a log axis from 0.05 to 2.0. The training curve sinks toward zero as the width narrows. The validation curve dips and rises, and its lowest point is ringed at `h = 0.5`.
- On the ring, a small inset shows the smooth at that width passing between the held-out rings.
- Two captions set: *density: highest held-out likelihood* · *regression or classes: lowest held-out error*.
## S10. Close (~1.0 min) *[§8.10 Notes; S0 callback]*

**S10.1: Case-based reasoning**
- In artificial intelligence this is **case-based reasoning**: find similar past cases and interpolate. It also explains itself: the answer can be justified by listing the cases it came from.
- Nearest neighbours and kernel estimates date back to the early 1950s, but they were long held back by their memory and computing needs. Cheap memory and parallel hardware changed that: each processor can hold some examples and compute their kernels at once.
- Back to the house: its price is the average of its nearest neighbours', and the five houses on screen are the explanation. Keep the examples, ask the nearest ones, and choose how many to ask on data you held back.


*Animation, slide S10-1 · Case-based reasoning*
- **The street returns** (callback to S0-1). Beside the new house, five price tags pin up in a column, one per neighbour, each with a small thumbnail of its house and its size: *the answer, and its reasons*.
- **History,** one line: a thin timeline from *early 1950s* to *today*, with a row of small processor squares lighting all at once on *parallel hardware*.
- **The last line** sets under the street: *Keep the examples, ask the nearest ones, and choose how many to ask on data you held back.*
---

## Storyboard notes (2026-12-09)

Built in `video/` from *Two Ways to Write a Seven*'s project (`node_modules` symlinked to it). Scenes are in `src/scenes/a–e.tsx`. Every dataset and number is in `src/motifs.tsx`, checked by asserts. The outlier cloud and the noisy curve are numpy's exact values (seed 8), copied in, so the video matches Appendix A.

**Computed at build** (asserted):
- **S0-1:** the five most similar houses average 321k. The skipped house is nearer on the map but much bigger (161 m² against 118).
- **S2-5:** queries at 1.55, 3.0 and 4.8 have d₃ = 0.08, 0.19 and 1.42. The dense peaks are clipped at the top of the plot. The k-nn estimate's area keeps growing with the range; the kernel estimate's is 1.
- **S3-1:** for 200 random points in a unit cube, the nearest/farthest distance ratio is 0.02 at d = 2, 0.30 at d = 8 and 0.66 at d = 50. The nearest line is drawn at that ratio.
- **S4-1:** with a kernel of width 0.7, the vote totals are 4.03 amber and 4.43 teal, so teal wins.
- **S4-2:** the k-nn query is found by search so that its 5 nearest are 3 amber and 2 teal.
- **S5-1:** Voronoi editing keeps 28 of 64 points. It is asserted to leave the 1-nn decision unchanged on a grid.
- **S5-2:** condensed nearest neighbour stores 17 of 64 in three passes (11, 6, 0).
- **S9-1:** the smoothing spline is a discrete (Whittaker) version on a grid of 0.1, with λ = 0.001, 0.05 and 2. It is asserted that the curvature falls as λ grows.
- **S9-2:** the validation curve uses 41 log-spaced widths. On the table's eight widths, the minimum is at 0.5 (0.197).

**Departures from the animation text:**
- **S0-1:** each gathered tag also shows the house's size.
- **S2-2:** the naive estimator is shown with boxes of width 1.
- **S2-4:** the ±3h cut markers sit on one example at h = 0.5 and fade when the width changes. The drifts are clipped to the axis.
- **S6-3:** the three similarity scores (0.82, 0.91, 0.64) and the bar vector are labelled illustrations.
- **S7-1:** the kernel density contour is drawn by marching squares. The exposure flash peaks at +4 stops.
- **S8-1:** the rain is confined to the plot.

**Effects:** all nine heavy effects render in the stills: `barrelDistortion`, `pattern`, `snowFall`, `contrast`, `lines`, `colorKey`, `exposure`, `rainFall`, `linearProgressiveBlur`.

**Lessons:**
- `lines` needs two different stripe colours; one colour twice fills solid.
- Confine full-frame generators (rain, snow) to the region they describe.

## Appendix A: Facts to confirm or decide before building

All numbers were computed by script (`scratchpad/ml8/check.py`).

1. **Pause 1, the naive estimator.** Points 1, 2, 2.5, 3, 6, 7 (N = 6), width 2. At 2.5, the window (1.5, 3.5] holds three points: 3/(6 · 2) = 0.25. At 5, the window (4, 6] holds one: 1/12 = 0.083.
2. **Source error: "The k-nn estimator is not continuous"** (p. 263). The k-nn estimate k/(2N d_k(x)) is continuous, because d_k(x) is a continuous function of x. Its *derivative* is discontinuous at the midpoints ½(x₍ⱼ₎ + x₍ⱼ₊ₖ₎), as the source's own next clause says (Silverman 1986). The video says "continuous, but with kinks".
3. **Source qualification: "the risk asymptotes to the Bayes' risk as k goes to infinity"** (p. 283). This needs k to grow more slowly than N as well (k → ∞ and k/N → 0). The video says "as the number of neighbours grows, but more slowly than the data". The 1-nn bound (at most twice the Bayes error) is the asymptotic Cover–Hart result for N → ∞; the video says "with unlimited data".
4. **Curse of dimensionality.** 10 bins in each of 8 dimensions: 10⁸ = 100,000,000 bins.
5. **Mahalanobis versus Euclidean 3-nn** (S6.2, after Fig. 8.7). The query is at the origin. Class × lies along u = (1, 1)/√2 at ±1.3 to ±2.6. Class ○ lies across it, at (0.9, −0.95, 1.1) along v = (1, −1)/√2 with small offsets along u. The stretched distance uses S = 2.4² uuᵀ + 0.5² vvᵀ.
   - Euclidean 3-nn: ○ (0.91), ○ (0.97), × (1.30), so it says ○.
   - Mahalanobis 3-nn: × (0.54), × (0.58), × (1.04), so it says ×.
   - Projected onto v (the one-row L), every × sits at 0 and every ○ at ±0.9 or more.
6. **One outlier** (S7.1). 30 points from N((5, 5), I) (seed 8), plus one at (25, 25).
   - Mean (4.66, 5.15) → (5.32, 5.79).
   - Standard deviation of x 1.18 → 3.83 (×3.2).
   - Correlation 0.28 → 0.94.
7. **LOF** (S7.2), equation 8.23 with k = 3. Training points (3, 1), (4, 1), (3.5, 2), (4.5, 2.6), (3, 3); their third-neighbour distances are 2.00, 1.68, 1.12, 1.68 and 2.00.
   - A query at (4.8, 0.6) has d₃ = 1.91 and LOF 1.20.
   - A query at (2.5, 8.0) has d₃ = 6.08 and LOF 3.81.
8. **The LOF formula is simplified.** Breunig et al. (2000) define LOF with *reachability distances* and a *local reachability density* (the inverse of the mean reachability distance). Equation 8.23 is the simpler ratio of k-distances. It behaves the same way (about 1 inside a cluster, large when isolated), and the video uses it as the source gives it, calling it "the local outlier factor" with no claim to be the full definition.
9. **Choosing the width** (S9.2). 60 points from sin x + 0.3x with noise of standard deviation 0.35 on [0, 8] (seed 8): 40 for training, 20 for validation, with a Gaussian kernel smoother.

   | width h | 0.05 | 0.1 | 0.2 | 0.3 | 0.5 | 0.8 | 1.2 | 2.0 |
   |---|---|---|---|---|---|---|---|---|
   | training MSE | 0.025 | 0.052 | 0.073 | 0.087 | 0.114 | 0.154 | 0.248 | 0.497 |
   | validation MSE | 0.322 | 0.295 | 0.247 | 0.206 | **0.198** | 0.201 | 0.208 | 0.306 |

   The minimum is at h = 0.5; 0.8 is nearly as good. The video says "around 0.5".
10. **Pause 2, the k-nn vote.** Query at the origin. Neighbours at distances 0.671 (×), 0.901 (○), 0.971 (○), 1.230 (×), 1.345 (×).
    - k = 1: ×.
    - k = 3: ○, 2 to 1.
    - k = 5: ×, 3 to 2.
11. **Pause 3, condensed nearest neighbour** (ties broken toward the smaller value; none occur).
    - Pass 1: add 3 (the store is empty); add 8 (its nearest, 3, is A); skip 1; add 5 (nearest 3, A); skip 2; skip 6.
    - Pass 2: no change. The store is {3, 8, 5}.
    - Brute force finds minimal consistent subsets of size 2: {3, 5}, {3, 6}, {2, 5}, {2, 6}, {1, 5}, {1, 6}, {1, 8}. So 8 is redundant once 5 is stored (the source's Exercise 8, unanswered there).
12. **Other source notes:**
    - "k-nearest neighbor and kernel-based estimation were proposed sixty years ago" (p. 281): Fix and Hodges (1951) and Rosenblatt (1956), so about seventy years before today. The video says "the early 1950s".
    - "It has also been shown that spline smoothing is equivalent to kernel smoothing" (p. 281): Silverman (1984) shows *asymptotic* equivalence to a kernel smoother whose width varies with the local density. The video doesn't use the claim.
    - Equation 8.20 calls M positive definite. The low-rank M = LᵀL with k < d in eq. 8.21 is only positive semidefinite, so it is a pseudo-metric: distinct points can be at distance 0. The video doesn't raise this.
    - Equation 8.20's D is the *squared* Mahalanobis distance; for ranking neighbours, that makes no difference.
    - The h in the running-mean weight (|u| < 1, window 2h) is a half-width, while the naive estimator's h (|u| < 1/2) is a full width. The video shows widths as drawn windows and never compares h across the two.
    - Figure captions 8.3 and 8.10–8.12 say "bin lengths" for kernel and window widths. The video says "window width".
    - Large margin nearest neighbour asks that same-class neighbours be closer than different-class examples *by a margin*. The source's sentence leaves out the margin; the video includes it.
13. **Citations, on screen only, if at all:**
    - Parzen windows: Parzen (1962).
    - Condensed nearest neighbour: Hart (1968).
    - Minimal consistent subset NP-complete: Wilfong (1992).
    - Nearest-neighbour risk: Cover and Hart (1967).
    - Large margin nearest neighbour: Weinberger and Saul (2009).
    - LOF: Breunig et al. (2000).
    - Smoothers: Härdle (1990).
14. **Mono glyphs.** No combining marks: no `p̂`, `ĝ` (written as words or `≈`). Check that `ᵗ`, `ᵢ`, `ᵈ`, `Σ`, `√`, `π`, `‖`, `⁻¹`, `∫`, `λ` and `₍` render in JetBrains Mono. Avoid subscript parentheses if they don't.
15. **Illustrations not from the source.** Each is labelled on screen:
    - the house-pricing hook (S0, S10);
    - the 1-D sample for the density pictures (S2);
    - the two-class plane (S4, S5);
    - the pause examples (all three);
    - the stretched-class example (S6.2; after Fig. 8.7, but our numbers);
    - the thirty points and their outlier (S7.1);
    - the LOF cluster (S7.2; after Fig. 8.8);
    - the noisy curve and its validation table (S8, S9);
    - the street map, its houses and prices, the topic signs and the pinned tags (S0, S10);
    - the isometric bin block and the near/far distance pair (S3-1);
    - the ballot boxes (S4-1);
    - the error bars of S4-4 (schematic) and the face silhouettes;
    - the attribute chips, image patches, gene strings and documents (S6-3);
    - the five outlier icons (S7-1);
    - the weather effects (snow in S2-4, rain in S8-1), which stand for kernels and noise, not data.
16. **Exact things to compute by script before building:**
    - histogram, naive, kernel and k-nn density curves at three widths on the S2 sample;
    - the Voronoi cells and 1-nn boundary of the two-class plane (S4.2);
    - a condensed-nearest-neighbour run on that plane, with how many points it keeps (S5.1–S5.2);
    - regressogram, running mean, kernel, k-nn and running-line smooths and loess on the noisy curve, at three widths (S8);
    - the validation curve (S9.2);
    - the interior points of the two-class plane and how many 1-nn keeps (S5-1);
    - the near/far distance ratio at 2, 8 and 50 dimensions (S3-1);
    - the curvature comb at three values of λ (S9-1).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| k-nn, k-nearest neighbour | kay-N-N, kay-nearest neighbour | "k-nearest neighbour" first, then "k-n-n" (pretest; respell "kay-N-N" if needed) |
| k, h | — | "the number of neighbours", "the window width"; never bare |
| d_k(x) | — | "the distance to the k-th nearest neighbour", or "the third-nearest" in examples |
| Parzen | PAR-zen | "Parzen" |
| Voronoi | vo-ro-NOY | "Voronoi" (pretest) |
| tessellation | tess-uh-LAY-shun | "tessellation" (the source spells it "tesselation") |
| Mahalanobis | ma-ha-la-NO-bis | "Mahalanobis" (pretest) |
| Hamming | HAM-ing | "Hamming" |
| loess | LO-ess | "loess" (pretest; respell "low-ess" if needed) |
| regressogram | re-GRESS-o-gram | "regressogram" |
| LOF | local outlier factor | always said in full |
| λ | lambda | "lambda" |
| 10⁸ | a hundred million | spelled |
| 1/12 | one twelfth | "one over twelve" or "about point oh eight" |

## Appendix C: Build plan

The Remotion pipeline of *Two Ways to Write a Seven*:
- the project in `products/ask-the-neighbours/video/`, copied from `products/two-ways-to-write-a-seven/video/` by copying each top-level entry except `public/`, then `public/sfx`, so no old narration comes along; `.env` stays a symlink to the existing git-ignored key file;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v4 final), the STT check (`tools/stt.mjs`), render, `meta.mjs` and the thumbnail;
- a deck page, a viewer entry under Machine Learning → Chapter 8 (`viewer/catalog.py`, after Chapter 7), and a `VIDEO_INDEX.md` row.
- **Lessons carried over:**
  - Every raw `div` or `span` gets `color: C.text`.
  - Don't name a scene helper `T`, which shadows the kit's text component.
  - Transform points one by one, not an SVG group, or the dots stretch.
  - Check effect parameter ranges in `node_modules/@remotion/effects/dist/esm/<name>.mjs`.
  - In HtmlInCanvas effects, clip with a CSS mask rather than an `overflow: hidden` rounded wrapper, and don't render nearly transparent wrappers.
  - Check full-size frames from the MP4, not only the contact sheet.

**Built (2026-12-09):** this outline, without animations: 11 sections, 27 beats, 3 pause beats; every number computed (Appendix A).

**Built (2026-12-09):** the per-slide animation pass: 27 slides, each with its animation under its beat, and nine heavy effects, one each. See the rules at the top and *Recurring elements*.

**Built (2026-12-09):** the storyboard: 27 scenes, 132 stills, 18:24 estimated (narration 17:50 estimated; expect about 16 minutes voiced). See *Storyboard notes*.

**Built (2026-12-09):** the video, `out/ask-the-neighbours.mp4`, 16:30 (narration 15:57, Clyde on eleven_v4), hard-linked as `deck/video.mp4`. It has a deck page, a viewer entry (Machine Learning → Chapter 8) and a `VIDEO_INDEX.md` row.
- **STT check:** the only real slip was in S0401, where "weight it by" was heard as "weighted by". The narration now says "multiply it by".
- **Effects:** all nine heavy effects were checked in full-size MP4 frames.
- **Not done:** the video is not uploaded or committed.

## Appendix D: Decisions

- **Title.** *Ask the Neighbours* is a working title, after the cold open and the source's "similar inputs have similar outputs". Alternatives: *The Data Speaks for Itself*; *Lazy Learning*; *Keep the Examples*.
- **The cold-open house** is ours, not the source's. The source's own hooks are thinner ("We all love our neighbors because they are so much like us"). Recommended: keep the house, labelled as an illustration, and drop the neighbours joke.
- **S4.4, the Cover–Hart result.** It comes from the source's notes, not its main text. Recommended: keep it; it answers the obvious "but is it any good?" in two sentences.
- **S6.3's similarity-based representation.** Keep as one sentence, or cut. Recommended: keep one sentence.
- **S10's history and parallel hardware.** Keep one sentence, or cut. Recommended: one sentence.
- **Optional asides** (each ~15 s):
  - a smooth histogram by interpolating between bin centres (Exercise 1, solved);
  - condensed nearest neighbour with k > 1, where an example may need storing twice (Exercise 6, solved);
  - the regressogram with a line in each bin (Exercise 9, Fig. 8.14);
  - outliers after hierarchical clustering: small groups that merge late (Exercise 5).
- **Length.** About 17–18 minutes narrated. If time is short, cut in this order:
  1. S10's history sentence (~10 s);
  2. S6.3's last bullet (~12 s);
  3. S2.4's cut-off-at-three-widths sentence (~8 s);
  4. S7.1's list of model types to one sentence (~15 s);
  5. S6.1's locally adaptive sentence (~10 s);
  6. S8.2's k-nn smoother sentence (~8 s).
- **Exercises used:**
  - 8 (an example made unnecessary by a later addition) → the answer to pause 3;
  - 15 (distances without vectors) → S6.3;
  - 13 (choosing a constant, line or polynomial by cross-validation) → S9.2, in a clause if wanted.

  Not used: 1–7, 9–12, 14 (practice, derivations or optional asides).

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Chapter opening summary | S0.2 (in passing) |
| §8.1 parametric vs semiparametric vs nonparametric; smoothness; local models; complexity grows with data | S1.1 |
| §8.1 instance-based, memory-based, lazy vs eager; O(N) memory and time vs O(d), O(d²) | S1.2 |
| §8.2 cumulative distribution eq. 8.1; density eq. 8.2 | S2.1 |
| §8.2.1 histogram eq. 8.3, Fig. 8.1; naive estimator eqs. 8.4–8.5, weight function, Fig. 8.2 | S2.2, pause 1 |
| §8.2.2 kernel estimator eqs. 8.6–8.7, Gaussian kernel, cut-off, h, Fig. 8.3; fixed-width problem | S2.4 |
| §8.2.3 k-nn estimator eq. 8.8, Fig. 8.4; continuity; not a density; kernel with adaptive width eq. 8.9 | S2.5 (A.2) |
| §8.3 multivariate kernel eqs. 8.10–8.11; curse of dimensionality; normalising; Mahalanobis kernel eq. 8.12 | S3.1 |
| §8.4 kernel class-conditional eq. 8.13, prior, discriminant eq. 8.14, voting | S4.1 |
| §8.4 k-nn eqs. 8.15–8.16; k-nn classifier; ties and odd k; 1-nn; Voronoi, Fig. 8.5 | S4.2, pause 2 |
| §8.10 Notes: Cover–Hart; k-nn and Bayes risk; one face per person | S4.4 (A.3) |
| §8.5 condensing; consistent subset; Fig. 8.5 | S5.1 |
| §8.5 Hart's algorithm, Fig. 8.6; local search; NP-complete; augmented error eq. 8.17 | S5.2, pause 3 |
| §8.6 distance-based classification; nearest mean eq. 8.18; nearest cluster eq. 8.19; locally adaptive distances | S6.1 |
| §8.6 distance learning, Mahalanobis M eq. 8.20, LMNN; sparsity; low rank eq. 8.21; three-way relation; Fig. 8.7 | S6.2 (A.5) |
| §8.6 Hamming eq. 8.22; application-specific similarity; similarity-based representation | S6.3 |
| §8.7 outliers: examples, one-class, unlabelled data, density then threshold, parametric/semiparametric/nonparametric, robustness | S7.1 (A.6) |
| §8.7 local outlier factor eq. 8.23, Fig. 8.8 | S7.2 (A.7–A.8) |
| §8.8 smoother and smooth; regressogram eq. 8.24, Fig. 8.9; running mean eq. 8.25, Fig. 8.10; median | S8.1 |
| §8.8.2 kernel smoother eq. 8.26, Fig. 8.11; k-nn smoother | S8.2 |
| §8.8.3 running line smoother, Fig. 8.12; loess | S8.2 |
| §8.9 smoothing parameter; under- and oversmoothing; bias and variance; smoothing splines eq. 8.27 | S9.1 |
| §8.9 cross-validation for h, k, λ; Fig. 8.13 | S9.2 (A.9) |
| §8.10 Notes: history, parallel hardware (SIMD), Fourier, spline ≈ kernel; case-based reasoning | S10.1 (Fourier and splines not used, A.12) |
| §8.10 Notes: distance metrics, metric learning surveys, outlier surveys, additive models, links to RBF, SVM and Gaussian processes | not used |
| Exercise 8 | pause 3 answer |
| Exercise 15 | S6.3 |
| Exercises 1, 5, 6, 9 | optional asides |
| Exercises 2–4, 7, 10–14 | not used |
| References | not used |
