# Two Ways to Write a Seven
### Finding groups without labels: mixtures, k-means, EM and soft labels, clusters as features, spectral and hierarchical clustering, and how many groups to look for
*An explainer for Chapter 7, "Clustering", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 226–254, with content on pp. 226–252 (`material/intro-ML.pdf`). The text layer drops every equation, so equations 7.1–7.21, the k-means pseudocode, Figures 7.1–7.5 and the exercise solutions were read from the page images. Every number below was checked by script (Appendix A).*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including *Two Thirds Sure* and *Measured in Ellipses*. Where it needs an idea from them, it says it again in a sentence: a class, a prior and a posterior, Bayes' rule, a Gaussian with a mean and a covariance, the Mahalanobis distance, maximum likelihood.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 7.4", "Figure 7.5", "Equation 7.9", "Exercise 2" or "the appendix". Section tags like *[§7.4]* are production notes only.
- **Forward and backward references are dropped.** The source points back ("chapters 4 and 5", "section 5.5", "section 6.5", "section 6.12") and ahead ("nonparametric approach in chapter 8", "chapter 13" twice, "ART in chapter 13", "kernel machines in chapter 14", "outliers in section 8.7"). The video says none of it and never promises a sequel. Where it needs an idea that lives elsewhere (factor analysis, Laplacian eigenmaps, kernels), it explains it in a clause or names it and moves on.
- **Symbols are spoken as words.** Speech-to-text has misheard single-letter math names before. So the narration says "the number of clusters", "the soft label", "the centre", not "k", "h i t" or "m i". Symbols stay on screen, and "k" is read aloud only in the name "k-means" (Appendix B).
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S2.4, S7.3 and S8.2), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: which centre a point is leashed to, how soft a label is, where the knife cuts the tree. None is decoration.
  - No device is used twice in this video, and none of this series' earlier signature devices is reused. The exceptions are the five recurring elements below.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, it moves only while the narration is on it, and nothing moves during a countdown.
  - **A variety of heavy effects**, each used once and for one meaning, after the guide's rule (2026-12-09): use several, prefer the least used, and differentiate from earlier videos without forbidding reuse. None of these appears in this series' earlier videos:
    - `paper` (S0-1, the handwritten sevens);
    - `starburst` (S0-2, the constellation of topics);
    - `wave` (S1-1, one word bent by accents);
    - `saturation` (S1-3, the labels draining away);
    - `duotone` (S2-1, the two-colour extreme of quantization);
    - `brightness` (S2-2, the error image turned up to be visible);
    - `blur` (S3-2, hard labels softening);
    - `liquidContours` (S6-2, similarity spreading through the graph);
    - `vibrance` (S9-1, the found clusters coming into colour).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`), with every cluster, ellipse, tree and palette computed from data.
  - **Devices already used in this series, and so ruled out:**
    - from the first two videos: conveyors, glow, CSS 3D, path morphs, motion blur, magnify, region blur, chromatic aberration, typewriters, rack focus, count-ups, pies, freezes, trails, camera pans and push-ins, card flips, thermal vision, venetian blinds, contour lines, shine, dartboards, carousels, padlocks and stamps;
    - from *Two Thirds Sure*: the spinning coin, the signpost, progressive pixelation, the machine with pipes, the liquid cylinder, coin stacks, redaction bars, the tug-of-war, the people grid, stacked hills, the fisheye, pendulum tags, falling blocks, scissors, risk lines with a pin, scanlines, the page turn, crystal growth, the glyph rotation, the narrowing bracket, the ruler, the lattice, the ratchet, the factor split and halftone;
    - from *Measured in Ellipses*: the compass, the folding rule, dealt cards, the see-saw, deviation rectangles, the crease fold, the balloon, the dial, the weather vane, callipers, torn edges, the concertina, stitched patches, the lifted blank, the warped grid, faders, snapshots, numbered rings, long shadows, the prototype burst, the pen plotter, the dragged point, taut strings, the rubber band, the eraser, the spirit level, templates, magnets, the bowing ladder, split panes, the blending triangle, the lighthouse sweep, the pinwheel, the burlap sack, radio buttons, tally marks, residual squares, drawers, sprouting columns, lift and drop, the clamp and the scatter-plot matrix.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.18 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~21 min of beats (10 sections, 26 beats). At the pace of the recent videos that narrates to about 17–18 min (*Measured in Ellipses* planned ~21 and ran 18:06 of speech). The cuts in Appendix D save about 2 minutes. |
| **Assumed audience** | Someone who knows what a classifier does, what an average and a bell curve are, and that a probability lies between 0 and 1. Bayes' rule and a Gaussian's mean and covariance are explained again in a sentence when they appear. Logarithms are read aloud; no calculus. |
| **Thesis** | A class is often not one group but several: two ways to write a seven, many accents for one word. A **mixture** models that as a weighted sum of simple pieces. Without labels, we must guess which piece each example came from *and* what the pieces look like, and the way to do both is to alternate. **k-means** alternates hard guesses: assign each point to its nearest centre, move each centre to the mean of its points, which also makes it a way to compress (a 256-colour palette for a 16-million-colour image). **EM** alternates soft guesses: each point gets a probability of belonging to each component, the components are refit with those weights, and the likelihood never goes down. k-means is EM with round, equal, hard-edged clusters. Clusters can be explored, named and used as new features for a later supervised learner. When groups aren't blobs, **spectral clustering** first rearranges the points by their neighbourhoods; when only distances are available, **hierarchical clustering** merges groups into a tree to be cut at any height. And the number of clusters is a knob: an algorithm always finds as many groups as you ask for, so look for where adding more stops helping. |
| **One-line answer** | Guess the groups, fit them, and repeat; soften the guesses when points sit between groups, and ask for only as many groups as the data really has. |

**Terminology (say each once, when it first appears):**
- **Mixture density:** a density written as a weighted sum of component densities. **Components** (also groups or clusters), **component densities**, **mixture proportions** (the weights).
- **Semiparametric:** a parametric model for each component, but a flexible number of components.
- **Unsupervised learning:** learning from inputs without labels.
- **Vector quantization / colour quantization:** replacing each input by the nearest of a small set of **reference vectors** (also **code words** or a **codebook**) / doing this for pixel colours with a palette.
- **Encoding / decoding / compression:** sending the index of the nearest code word / turning the index back into the code word / the saving in bits.
- **Reconstruction error:** the total squared distance between each input and the code word that replaces it.
- **k-means clustering:** alternately assign each input to its nearest centre and move each centre to the mean of its inputs, until the centres stop moving.
- **Local search:** a procedure whose answer depends on where it starts.
- **Leader cluster algorithm:** create a new centre whenever an input is farther than a threshold from all existing centres.
- **Expectation-maximization (EM):** alternate an **E-step** (estimate the hidden labels, as probabilities, from the current parameters) and an **M-step** (re-estimate the parameters from those soft labels).
- **Hidden (latent) variable:** a quantity the model uses but the data doesn't show, here which component each input came from.
- **Soft label / hard label:** a probability between 0 and 1 of belonging to a cluster / a 0 or 1 assignment.
- **Mixtures of factor analyzers / of probabilistic principal component analyzers:** mixtures whose components are low-dimensional models, so each cluster's covariance needs fewer numbers.
- **Customer segments / customer relationship management (CRM):** groups of customers found by clustering, and using them to treat each group differently.
- **Local / distributed representation:** many new dimensions with only one or a few nonzero (cluster memberships) / few dimensions with all nonzero (projections).
- **Mixture of mixtures:** each class a mixture of its own components.
- **Spectral clustering:** build a graph of local similarities, place the points in a new space that preserves neighbours (Laplacian eigenmaps), then run k-means there.
- **Graph Laplacian:** the degree matrix minus the similarity matrix; with **random-walk** and **symmetric** normalisations.
- **Hierarchical clustering:** clustering from pairwise distances alone. **Agglomerative** (start with every point alone and merge) or **divisive** (start with one group and split).
- **Single-link / complete-link / average-link / centroid distance:** the distance between two groups as their closest pair / their farthest pair / the average over pairs / the distance between their means.
- **Dendrogram:** the tree of merges, with the merge distance as height; cut it at a height to get clusters.
- **Minkowski / Euclidean / city-block distance:** the p-th root of summed p-th powers of coordinate differences / p = 2 / p = 1.
- **Elbow:** the value of k after which the error stops falling steeply.

### Notation on screen
- **Mixture:** `p(x) = Σᵢ p(x | Gᵢ) P(Gᵢ)`, with `k` components; Gaussian components `N(mᵢ, Sᵢ)`.
- **Supervised estimates:** `P(Cᵢ) = Σₜ rᵢᵗ / N`, `mᵢ = Σₜ rᵢᵗ xᵗ / Σₜ rᵢᵗ`, with `rᵢᵗ` the known labels.
- **k-means:** `bᵢᵗ = 1` if `mᵢ` is the closest centre to `xᵗ`, else `0`; `E = Σₜ Σᵢ bᵢᵗ ‖xᵗ − mᵢ‖²`; `mᵢ = Σₜ bᵢᵗ xᵗ / Σₜ bᵢᵗ`.
- **EM:** the soft label `hᵢᵗ = P(Gᵢ | xᵗ)`; M-step `πᵢ = Σₜ hᵢᵗ / N`, `mᵢ = Σₜ hᵢᵗ xᵗ / Σₜ hᵢᵗ`, `Sᵢ = Σₜ hᵢᵗ (xᵗ − mᵢ)(xᵗ − mᵢ)ᵀ / Σₜ hᵢᵗ`.
- The three labels side by side: `rᵢᵗ` (given), `bᵢᵗ` (guessed, 0 or 1), `hᵢᵗ` (guessed, a probability).
- **Laplacians:** `L = D − B`, `L_rw = I − D⁻¹B`, `L_sym = I − D^(−1/2) B D^(−1/2)`.
- **Distances:** `d(Gᵢ, Gⱼ) = min d(xʳ, xˢ)` (single) and `max` (complete).
- **No combining marks in mono**, so no `P̂`; "estimated" is said in words where it matters.
- **Fractions** as `1/2`, never `½`-style glyphs. Arrows as `→` and `⇒`, never `⟹`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas and numbers.
- **Colours for the whole video:**
  - **Grey-white:** unlabelled data.
  - **Amber / teal / green / violet:** clusters 1 to 4. Blends of them for soft labels.
  - **Gold:** centres, code words and anything being guessed.
  - **Rose:** error, and what goes wrong (the wasted palette, the bad valley, chaining).
  - **Slate:** graphs, trees and structure.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Recurring elements
1. **The sevens.** Two clumps of handwritten sevens on a slant-by-bar plane. They open the video (S0-1), return in S1-1, are lassoed into a class in S5-3, and are found by EM in the close (S9-1).
2. **The seascape.** The generated image quantized with a k-means palette (S2-1 and S2-2).
3. **The four groups.** 160 points in four groups: k-means (S2-3), local search (S2-5), EM (S3-1 to S3-4), and the knob and the elbow (S8).
4. **The non-blob examples.** The two rings (S6) and the two triangles with their dendrograms (S7).
5. **The countdown ring.** Violet, 4 s, top-right, on the three pause beats only.

### Running examples (from the source unless marked)
- **Two ways to write a seven.** The American 7 and the European 7 with a bar through the middle (which tells it apart from the European 1). One class, two groups: a mixture of two components (S0, S1, S5.3, S9).
- **Many ways to say a word.** Accents, ages and voices; named in a clause (S1.1).
- **Colour quantization.** A 24-bit image with up to 16 million colours, shown on a screen with a 256-colour palette. A seascape: many blues, no red (S2.1–S2.2). For a 640 × 480 image, the indices plus the palette are 2.99 times smaller than the original (computed, Appendix A.1).
- **Four points on a line** (computed, not in the source): 0, 2, 10 and 12, with k-means started from centres at 0 and 2 (pause 1).
- **A point between two clusters** (computed): 1-D components at 0 and 4, both with standard deviation 1 and equal priors. Points at 1, 2 and 3 get soft labels 0.98, 0.50 and 0.02 (S3.2).
- **Customer segments.** Customers grouped by demographics and transactions; the few who fit no large group, such as churning customers, need attention (S5.1).
- **Two rings** (computed, illustration): an inner and an outer ring of points. k-means splits them down the middle (51 % right); spectral clustering separates the rings exactly (S6.1, Appendix A.6).
- **Six points and a bridge** (computed, illustration): two triangles, a–b–c and d–e–f, 3 apart; a seventh point halfway between them makes single-link chain them together (S7.2–S7.3).
- **The elbow** (computed, illustration): four true groups. The best of ten k-means runs gives errors 756, 381, 214, 72, 51, 43 and 35 for k = 1 to 7 (pause 3; computed in `motifs.tsx`).

### Pause beats (4 s countdown ring each)
1. **S2.4, k-means by hand.** Four points on a line: 0, 2, 10 and 12. Two centres start at 0 and 2. Run k-means: where do the centres end up? *(At 1 and 11, after two rounds. Round one: 0 goes to the first centre, and 2, 10 and 12 to the second, which moves to 8. Round two: 2 is now closer to the first centre, so the centres move to 1 and 11. Nothing changes after that. The error falls from 56 to 4.)*
2. **S7.3, A bridge.** Two tight groups of three points, 3 apart. With single-link, the groups merge only at height 3. Now add one point halfway between them. What happens to the tree? *(Single-link joins everything at height 1.5: the new point is 1.5 from each side, so it chains the groups together, and a cut at height 2 now finds one cluster instead of two. Complete-link keeps the groups apart; the new point stays on its own until height 2.55.)*
3. **S8.2, Where's the elbow?** The error of k-means for 1 to 7 clusters: 756, 381, 214, 72, 51, 43, 35. How many clusters are there? *(Four. The error drops steeply up to 4 and then barely moves: after that, k-means is only splitting real groups. The data was made with four groups.)*

---

## S0. Cold open (~0.8 min) *[§7.1 paragraph 3]*

**S0.1: Two ways to write a seven**
- Here are handwritten sevens. Some have a plain stroke; others, written the European way, have a bar through the middle, so they can't be mistaken for a European one.
- It's one class. But it isn't one group: it's two. Fit a single bell to it, and the bell's peak lands between the two styles, where hardly any sevens are.

*Animation, slide S0-1 · Two ways to write a seven*
- **The sevens** (recurring element 1): a pen writes sevens stroke by stroke on a sheet textured with `paper`, the video's only paper. The plain ones and the barred ones come in a mixed order; each stroke draws on as a path.
- The sevens shrink to dots on a small plane (*slant* across, *bar length* up, *illustration*) and settle into two clumps.
- On *fit a single bell*, one ellipse is fitted to all the dots: its centre lands in the empty gap between the clumps. At that centre, a ghost seven appears, the two styles overlaid at half opacity: *the average seven, which nobody writes*.

**S0.2: Finding the groups**
- This video is about finding groups in data that comes without labels: how to model several groups at once, two ways to find them, what to do with them once found, what to do when groups aren't blobs, and how many groups to look for.

*Animation, slide S0-2 · Finding the groups*
- The dots of the plane spread out into a night sky of unlabelled points. As each topic is named, a few points brighten under `starburst`, the video's only starburst, and faint lines join them into a constellation, with its name set beside it: *mixtures*, *k-means and EM*, *using clusters*, *shapes that aren't blobs*, *how many groups*.
- The title sets across the sky: *Two Ways to Write a Seven*.

## S1. Mixtures (~2.2 min) *[§7.1–7.2, eqs. 7.1–7.2]*

**S1.1: More than one group**
- A single Gaussian per class assumes each class forms one group around one prototype. Often it doesn't: two ways to write a seven, or the same word spoken with different accents, at different ages, by different voices. There's no single universal prototype.
- So keep a simple model for each group, but allow several groups. That's **semiparametric** estimation.

*Animation, slide S1-1 · More than one group*
- A single bell over the two seven-clumps (callback to S0-1), labelled *one group, one prototype*. It sits in the gap.
- **Speech:** one spoken word drawn as a waveform. Three copies of it play beside each other, each bent differently by `wave`, the video's only wave distortion: *accent*, *age*, *voice*. Same word, different shapes, labelled *illustration*.
- On *keep a simple model for each group*, the single bell over the sevens pinches in the middle and divides into two bells, one over each clump: the video's only division. *Semiparametric* sets under them.

**S1.2: A mixture density**
- A **mixture density** is a weighted sum: each **component** has its own density, and the weights, the **mixture proportions**, add up to one. Components are also called groups or **clusters**.
- The number of components, k, is chosen beforehand. Given the data and k, learning means estimating each component's density and its proportion. With Gaussian components, that's a proportion, a mean and a covariance for each.

*Animation, slide S1-2 · A mixture density*
- Two component curves on one axis, amber and teal, each already scaled by its proportion: `π₁ = 0.6`, `π₂ = 0.4` (*for example*).
- On *a weighted sum*, thin vertical stems rise at regular steps along the axis, each as tall as the two curves' heights added together. Their tips trace the mixture curve, which then draws in solid: the video's only stem plot.
- `p(x) = Σᵢ p(x | Gᵢ) P(Gᵢ)` sets above it, each term's colour matching its curve.
- On *a proportion, a mean and a covariance*, three small tags clip onto each component: `πᵢ`, `mᵢ`, `Sᵢ`.

**S1.3: Labels make it easy**
- Classification already was a mixture: the classes are the components, the class densities are the component densities, and the class priors are the proportions.
- There, we're given the labels, so learning is easy: each class's proportion is its share of the examples, its mean is the average of its examples, its covariance is computed from its examples.
- Clustering takes the labels away. We see only the inputs. So we have to estimate two things at once: which component each input came from, and what each component looks like. Each depends on the other.

*Animation, slide S1-3 · Labels make it easy*
- A plane of points in two colours (two labelled classes). Each class's mean marker and ellipse appear at once: *labels given: one pass, done*.
- On *clustering takes the labels away*, the colour drains out of the points under `saturation`, the video's only saturation change, until they are all grey. The means and ellipses fade with it.
- Two questions set over the grey plane: *which group?* and *what shape?*. A circular double arrow loops between them: *each needs the other*.

## S2. k-means (~3.5 min) *[§7.3, eqs. 7.3–7.5, Figs. 7.1–7.3]*

**S2.1: Sixteen million colours, 256 names**
- An image stored with 24 bits a pixel can use up to 16 million colours. A screen with 8 bits a pixel can show only 256. Which 256 should we use, so the image looks as close as possible to the original? That's **colour quantization**, and in general, mapping a continuous space onto a few points is **vector quantization**.
- We could spread the 256 evenly across all colours, but that wastes entries on colours the image never uses. A seascape needs many shades of blue and probably no red. The palette should follow the density of the image: many entries where the colours crowd, none where there are none.

*Animation, slide S2-1 · Sixteen million colours, 256 names*
- **The seascape** (recurring element 2): a generated image of sky, sea, sand and a low sun, labelled *illustration*.
- On *only 256*, a preview of the extreme case: the image drops to two colours under `duotone`, the video's only duotone, labelled *2 colours*. Then it returns to full colour.
- The image's pixel colours scatter onto a colour plane (hue across, lightness up). They crowd in the blues and leave most of the plane empty.
- **Even palette:** 256 points in a regular grid cover the whole plane. Most of them sit where there are no pixels, and those grey out with a small ✗: *wasted on colours the image never uses*.
- **Density palette:** the grid points lift away. The palette points of a real k-means run on the image settle instead, thick in the blues and absent from the reds: *follow the density*.

**S2.2: Encode, send, decode**
- Each palette entry is a **reference vector**, or **code word**. To show a pixel, use the closest code word. Sending the index of the code word instead of the colour is **encoding**; turning the index back into the colour is **decoding**.
- Each index needs 8 bits instead of 24: almost three times smaller, once the palette itself is sent too. For a 640 by 480 image, 2.99 times.
- The price is the **reconstruction error**: the squared distance between each pixel and the code word that replaces it, summed over all pixels. The best code words make that total as small as possible.

*Animation, slide S2-2 · Encode, send, decode*
- A pixel's colour as a strip of 24 small bit squares. On *its index*, the strip shortens to 8 squares, the index into the palette. Beside it, the palette as a numbered column of swatches.
- **The trip:** the index travels along a line from *encoder* to *decoder*. At the far end, the decoder looks the index up in its copy of the palette, and the quantized seascape builds row by row from the top: the video's only row-by-row rebuild.
- Totals set: `640 × 480 × 24` against `640 × 480 × 8 + 256 × 24`, then `2.99 times smaller`.
- **The error:** the difference between the original and the quantized image, as a third image, dark almost everywhere. Under `brightness`, the video's only brightening, it is turned up until its faint outlines become visible: *reconstruction error, summed over all pixels*.

**S2.3: Assign, then average**
- There's no formula for the best code words, because which inputs each code word represents depends on where the code words are. So we alternate. Start with some centres. Assign each input to its nearest centre: a hard label, one or zero. Then move each centre to the mean of the inputs assigned to it. Repeat until the centres stop moving. This is **k-means clustering**.
- The update is the same as computing a class's mean from labelled data, except that the labels are our own guesses.

*Animation, slide S2-3 · Assign, then average*
- **The four groups** (recurring element 3): 160 grey points on a plane (*illustration*). Four centres, ✕ markers, start at random inputs.
- **Assign:** a thin leash runs from every point to its nearest centre, and the point takes that centre's colour: the video's only leashes.
- **Average:** each centre is pulled by its leashes to the mean of its points. The leashes stretch and the centre slides there.
- The leashes re-attach to the nearest centres and the cycle runs three more times, each faster than the last. An error readout sets after each round, and the last two rounds barely move it.
- `mᵢ = Σₜ bᵢᵗ xᵗ / Σₜ bᵢᵗ` sets, with `bᵢᵗ` boxed: *our own guessed labels*.

**S2.4: Pause: k-means by hand**
- *Pause beat 1.* Four points, at 0, 2, 10 and 12. Two centres start at 0 and 2. Where do they end up?
- *After the pause:* at 1 and 11. First, the centre at 2 takes 2, 10 and 12, and moves to 8. Then the point at 2 is closer to the other centre, and the centres settle at 1 and 11. The error falls from 56 to 4.

*Animation, slide S2-4 · Pause: k-means by hand*
- **During the countdown:** an abacus rod across the frame, with four fixed pegs at 0, 2, 10 and 12, and two coloured beads (the centres) on the rod at 0 and 2. The question sets: *where do the beads end up?* The ring (recurring element 5) runs, and nothing else moves.
- **Answer, round 1:** each peg tints with its nearest bead's colour: 0 amber; 2, 10 and 12 teal. The teal bead slides along the rod to 8. The error tag reads `56`.
- **Round 2:** peg 2 changes to amber. The beads slide to 1 and 11. The tag reads `4`. The round counter shows `3`, and the beads stay put: *no change*. The video's only abacus.

**S2.5: Where you start matters**
- k-means is a **local search**: the answer depends on where the centres start. In the four-group example, the worst of 50 random starts ends with an error more than three times the best (237 against 72).
- So start where there is data: at randomly chosen inputs, at small random offsets from the overall mean, or by splitting the data along its main direction of spread into k equal slices and taking their means.
- Centres can also be added or removed as you go. The **leader cluster algorithm** creates a new centre wherever an input is farther than a threshold from every centre. A centre that covers too many inputs can be split in two; one that covers too few can be moved elsewhere.
- And beyond compression, clusters are useful in their own right: as the typical members of groups, or as new inputs for a later classifier, with each input mapped to which cluster it belongs to.

*Animation, slide S2-5 · Where you start matters*
- **A landscape:** a side view of a hilly curve, labelled *error, for different centre positions (illustration)*. Five marbles drop in at different places and roll downhill. Most settle in the deepest valley, tagged `264`; one settles in a shallower valley, tagged `970`. The video's only rolling marbles.
- **Starting where there is data:** three small icons set in a row: *random inputs*, *mean + small offsets*, *slices along the main spread*.
- **Leader cluster:** on the four-group plane, a far-off point appears outside every centre's threshold circle (dashed). A new centre drops in on top of it.
- **Split and remove:** a crowded centre divides into two that drift apart; a lonely centre lifts off and lands somewhere else.

## S3. Expectation-maximization (~3.3 min) *[§7.4, eqs. 7.6–7.17, Fig. 7.4]*

**S3.1: Likelihood with something hidden**
- Now a probabilistic view: find the mixture's proportions and components that make the data most likely. Its log likelihood is a sum, over inputs, of the log of a sum over components, and that has no closed-form maximum.
- The **expectation-maximization** algorithm handles this. Imagine a **hidden variable** for each input: which component it came from. If we knew it, fitting would be easy. We don't, so alternate:
  - the **E-step** estimates the hidden variables from the current parameters;
  - the **M-step** re-estimates the parameters from those estimates.
- Each round, the likelihood of the data can only go up or stay the same.

*Animation, slide S3-1 · Likelihood with something hidden*
- `L = Σₜ log Σᵢ πᵢ pᵢ(xᵗ)` sets, and a bracket under the inner sum reads *a log of a sum: no formula for the best fit*.
- **The hidden variable:** each point of the four-group plane puts on a small mask with a **?**: *which component?* The video's only masks.
- **Two gears:** a pair of meshing gears, *E* and *M*. Each time the E gear turns, the masks show guesses; each time the M gear turns, the components refit. The video's only gears.
- Beside them, a small plot of the log likelihood against iterations rises with each turn and levels off: *never goes down*.

**S3.2: The E-step: soft labels**
- The estimate of the hidden variable is the probability that the input came from each component, given everything we know so far. It's Bayes' rule: each component's proportion times how well it fits the input, divided by the same total over all components.
- So instead of a hard 0 or 1, each input gets a **soft label**. With two equal, round components at 0 and 4, an input at 1 is 98 % the first component's; an input at 2, exactly halfway, is 50-50; an input at 3 is 2 % the first's.

*Animation, slide S3-2 · The E-step: soft labels*
- A 1-D axis with two bells, amber at 0 and teal at 4, equal height (*for example*). Under them, a hard-label strip: amber left of 2, teal right, with a sharp edge.
- On *a soft label*, the strip's edge softens into a gradient under `blur`, the video's only blur: membership fades from one side to the other.
- Three points drop onto the axis at 1, 2 and 3. Each fills with a mix of amber and teal in its own proportions, and a split chip sets under each: `0.98 | 0.02`, `0.50 | 0.50`, `0.02 | 0.98`.
- `hᵢᵗ = πᵢ pᵢ(xᵗ) / Σⱼ πⱼ pⱼ(xᵗ)` sets, with *Bayes' rule* under it.

**S3.3: The M-step: weighted fits**
- With soft labels in hand, refit everything as if they were real labels, each input counted with its weight. A component's proportion is the total of its soft labels divided by the number of inputs. Its mean is the weighted average of the inputs. Its covariance is the weighted spread around that mean.
- These are exactly the formulas for labelled data, with soft labels in place of the true ones. EM is often started from a few rounds of k-means.
- Unlike k-means, EM learns each cluster's shape: ellipses of any width, tilt and share of the data.

*Animation, slide S3-3 · The M-step: weighted fits*
- On the four-group plane, EM starts from the k-means centres (callback to S2-3). Every point is drawn at a size that shows its soft label for the amber component: big near amber's centre, tiny far away. The video's only weight-by-size.
- Amber's ellipse refits to those weighted points, its mean and tilt sliding into place. The same happens for each colour in turn, then for all together.
- Three more EM rounds run. The ellipses widen, tilt and change their shares, and each point's fill becomes its blend of colours.
- The three label kinds set in a row: `rᵢᵗ` *given*, `bᵢᵗ` *guessed, 0 or 1*, `hᵢᵗ` *guessed, a probability*.

**S3.4: k-means is a special case**
- Make EM's components simpler, as with Gaussian classes: share one covariance across components, or one variance in every direction. With one shared variance and equal proportions, the soft labels depend only on distance to the centres, and the M-step minimises the same reconstruction error as k-means.
- Harden those soft labels to 0 or 1, and EM becomes k-means. So k-means paves the data with equal circles; EM uses ellipses of any shape, tilt and size.
- Soft labels matter most for inputs near the midpoint between two centres: they help update both clusters, each in proportion.

*Animation, slide S3-4 · k-means is a special case*
- The EM ellipses from S3-3 sit on the plane. Three constraints arrive as chips, one at a time, and the picture obeys each:
  - *one shared variance in every direction*: the ellipses round into equal circles;
  - *equal proportions*: the circles' share labels all become `1/4`;
  - *hard labels*: the points' blended fills snap to solid colours.
- The result matches the k-means result from S2-3, shown as a faded inset beside it: *k-means = EM with round, equal, hard-edged clusters*.
- **Paving:** side by side, the data paved with equal circles (k-means) and with ellipses of different sizes and tilts (EM).

## S4. Mixtures of latent variable models (~1.2 min) *[§7.5, eq. 7.18]*

**S4.1: Fewer numbers per cluster**
- A full covariance for every cluster can overfit when there are many inputs and few examples. A shared covariance assumes every cluster has the same shape. A diagonal one throws away all correlations.
- The alternative: reduce dimensions inside each cluster. Explain each cluster's spread with a few hidden factors plus some independent noise per input. That keeps the correlations with far fewer numbers, and how many factors to use is the dial.
- These are **mixtures of factor analyzers**, or with principal components, **mixtures of probabilistic principal component analyzers**. EM fits the clusters and the factors together, softly, which beats clustering first and reducing dimensions afterwards.

*Animation, slide S4-1 · Fewer numbers per cluster*
- Two clusters, each a long, thin cloud lying along its own direction (*illustration*).
- Three over-simple fits flash in turn: a full ellipse per cluster with *too many numbers*, the same shared shape on both with *wrong shape*, and axis-aligned ellipses with *correlations lost*.
- **Spines:** through each cluster, a line segment draws along its main direction, the hidden factor, with short whiskers across it for the noise left over: the video's only spines.
- Two bars compare covariance numbers per cluster at 50 inputs: full `1,275` against two factors `150`.
- *Mixtures of factor analyzers* sets, with *fitted together, softly, by EM* under it.

## S5. Supervised learning after clustering (~2.0 min) *[§7.6, eq. for mixture of mixtures]*

**S5.1: Groups worth naming**
- Clustering finds groups of similar examples. Experts can name them and describe each by its typical member.
- A company might find its customers fall into a few **segments**, by demographics and transactions, and treat each segment differently: that's part of **customer relationship management**. The customers who fit no large group also matter, such as those about to leave.

*Animation, slide S5-1 · Groups worth naming*
- A plane of customers (*spending* across, *visits* up, *illustration*) with three clusters, already found.
- A small flag is planted in each cluster, carrying its name and its typical member: *bargain hunters*, *loyal regulars*, *new families*. The video's only planted flags.
- A handful of customers sit apart from every cluster. Each gets a small **?**, and a caption sets: *those who fit no group: churn risk?*

**S5.2: Clusters as new inputs**
- Clustering can also prepare the data for a supervised learner. Replace each input by its cluster memberships: hard ones or soft ones. That's a new space with one dimension per cluster, and it can have more dimensions than the original inputs.
- It's a **local representation**: many dimensions, but only one or a few nonzero for any input. Projections like principal components give a **distributed representation**: few dimensions, all of them used.
- The clustering needs no labels, and labels are costly. So learn the clusters from lots of unlabelled data, and the classifier or regression from a few labelled examples. First learn what normally happens, then learn what it means.

*Animation, slide S5-2 · Clusters as new inputs*
- One customer's dot lifts off the plane and becomes a row of bars, one per cluster. **Hard:** one bar at full height, the rest at zero. **Soft:** a tall bar and two short ones. The video's only membership bars.
- Beside it, the same customer as principal-component scores: two bars, both nonzero. Two labels set: *local: many dimensions, few in use* and *distributed: few dimensions, all in use*.
- **Two stages:** a large grey pile of unlabelled data feeds a *clustering* box; a small coloured pile of labelled data feeds a *classifier* box after it. *First learn what normally happens, then learn what it means.*

**S5.3: A mixture of mixtures**
- For classification, each class can be its own mixture: two components for the seven, perhaps one for a digit written only one way. The whole density is then a mixture of mixtures, and each class's components are fitted from that class's examples. That works better than clustering all classes together and labelling the clusters afterwards.

*Animation, slide S5-3 · A mixture of mixtures*
- The two seven-components from S0-1 and a single component for a *1* sit on the plane.
- A hand-drawn loop lassoes the two seven-components together into class *7*, and a second loop lassoes the lone component into class *1*: the video's only lassos.
- `p(x | Cᵢ) = Σⱼ p(x | Gᵢⱼ) P(Gᵢⱼ)` sets, then `p(x) = Σᵢ p(x | Cᵢ) P(Cᵢ)`, each with its own bracket: *each class: its own components, fitted from its own examples*.

## S6. Spectral clustering (~2.3 min) *[§7.7]*

**S6.1: When groups aren't blobs**
- Two rings, one inside the other. k-means, which paves with circles, cuts them down the middle (here, 51 % right: no better than a coin).
- **Spectral clustering** first moves the points into a new space where similar points sit close together, then runs k-means there. Connect each point to its near neighbours, with a similarity that falls with distance; points that aren't neighbours get zero. Place the points so that neighbours stay close (the Laplacian eigenmaps embedding), and run k-means in that space. Here it separates the rings perfectly.

*Animation, slide S6-1 · When groups aren't blobs*
- **The two rings** (recurring element 4): an inner and an outer ring of grey points (*illustration*).
- **k-means:** the plane is cut down the middle, and each half takes one colour, rings and all. The tag reads `52 %: a coin toss`.
- **Spectral:** colours clear. Each point draws thin edges to its 8 nearest neighbours, so each ring becomes its own web.
- **The round trip:** the points fly from the plane into the embedding, at their computed coordinates, where each ring collapses into one tight clump. k-means there colours the two clumps, and the points fly home with their colours: two rings, separated, `100 %`. The video's only round trip.

**S6.2: Similarity spreads**
- The embedding is built from the **graph Laplacian**: the degree matrix minus the similarity matrix. Two normalised versions, one related to random walks and one symmetric, often work better.
- Similarities are local, but they spread. If a is near b, and b is near c, then a ends up near c, even though a and c aren't neighbours. Two points with a long chain of steps between them end up far apart.
- The results depend on the neighbourhood size, the width of the similarity, and the Laplacian chosen, so try several. And it needs only similarities between pairs, not coordinates.

*Animation, slide S6-2 · Similarity spreads*
- A small graph of points labelled a, b, c and d, with a–b and b–c joined, and d reached only through a long chain.
- A tint starts at a and spreads through the edges under `liquidContours`, the video's only liquid contours. It reaches b, then c, and fades long before it reaches d: *a ends up near c, far from d*.
- The three Laplacians set in a column: `L = D − B`, `L_rw = I − D⁻¹B`, `L_sym = I − D^(−1/2) B D^(−1/2)`.
- **Settings matter:** the neighbourhood radius grows, and on the rings, edges appear until a few bridge the gap between the rings. The caption *try several settings* sets.

## S7. Hierarchical clustering (~2.8 min) *[§7.8, eqs. 7.19–7.21, Fig. 7.5]*

**S7.1: Only distances**
- Some clustering needs nothing but a distance between every pair of instances: groups are sets of instances closer to each other than to others.
- The usual distance is Euclidean, which needs all inputs on the same scale. It's one member of the **Minkowski** family; another is the **city-block** distance, the sum of absolute differences, which is cheaper to compute.
- **Agglomerative** clustering starts with every instance alone and repeatedly merges the two closest groups, until one group is left. **Divisive** clustering goes the other way.

*Animation, slide S7-1 · Only distances*
- A small table of pairwise distances, shaded darker for closer pairs: the video's only distance heat-table. The points themselves are hidden: *distances are all it needs*.
- **Two distances:** on a street grid, a straight line between two corners, *Euclidean*, and a taxi's route along the streets, *city block*. The video's only taxi route.
- **Agglomerative** and **divisive** set as two arrows: many groups → one, and one → many.

**S7.2: Single link, complete link**
- How close are two groups? **Single-link** uses their closest pair; **complete-link** uses their farthest pair. Others use the average over all pairs, or the distance between the groups' means.
- Single-link merging builds the minimal spanning tree of the points: the shortest set of connections joining them all.
- The merges are drawn as a **dendrogram**, a tree whose height is the merge distance. Cut it at a height to get clusters. For two triangles of points 3 apart, both methods merge each triangle by height 1.4, and the triangles join at the very top.
- Single-link clusters can be long and thin, because of **chaining**; complete-link clusters tend to be compact.

*Animation, slide S7-2 · Single link, complete link*
- **The two triangles** (recurring element 4), points a–f (*illustration*).
- Between the triangles, the shortest link (c to d, `3`) draws in green, *single*, and the longest (a to f, `5.03`) draws in rose, *complete*.
- **The dendrogram** grows beside them from the bottom up, one merge at a time, each joint at its merge height: `1`, `1`, `1`, `1.12`, then the top. Single-link's tree is on the left and complete-link's on the right. The video's only growing tree.
- A horizontal knife line slides down the trees to height 2 and cuts each into two clusters. Single-link's merges also draw on the plane as the minimal spanning tree.

**S7.3: Pause: a bridge**
- *Pause beat 2.* Add one point halfway between the two triangles, 1.5 from each. With single-link, what happens to the tree?
- *After the pause:* everything merges at 1.5. The new point bridges the triangles, and a cut at 2 now finds one cluster instead of two. Complete-link keeps the triangles apart; the new point waits alone until 2.55.

*Animation, slide S7-3 · Pause: a bridge*
- **During the countdown:** the two triangles and their two trees, with a new point *g* placed halfway between the triangles, marked `1.5` to each side. The question sets: *what happens to the single-link tree?* The ring runs.
- **Answer:** on the plane, chain links draw from c to g to d: the video's only chain links. The single-link tree rebuilds and its top merge drops from `3` to `1.5`. The knife at 2 now cuts out one cluster.
- The complete-link tree rebuilds too: *g* joins d–e–f only at `2.55`, and at the knife the triangles stay apart, with g on its own.

## S8. How many clusters? (~1.5 min) *[§7.9]*

**S8.1: k is a knob**
- Ask for k clusters and you'll get k, whether or not they're real groups. So k needs tuning, like any complexity knob.
- Sometimes the application fixes it, as with a 256-colour palette. Plot the data in two dimensions, along its main directions of spread, and look. Cap the distance from any input to its centre, which caps the error per input. Or have experts check whether the clusters mean something, or look at a quantized image and judge it by eye.

*Animation, slide S8-1 · k is a knob*
- A rotary knob labelled *k*, turned to 7. On the four-group plane, k-means obligingly finds 7 clusters, splitting real groups in two: *ask for 7, get 7*. The video's only rotary knob.
- The ways to choose set one at a time as small cards: *the application decides (a 256-colour palette)*, *plot along the main spread and look*, *cap the distance to a centre*, *ask an expert, or look at the image*.

**S8.2: Pause: the elbow**
- Plot the error, or the log likelihood, against k, and look for the **elbow**: past it, the algorithm is only splitting real groups, and the curve flattens. In a dendrogram, look for large gaps between levels.
- *Pause beat 3.* The error for 1 to 7 clusters: 756, 381, 214, 72, 51, 43, 35. How many clusters are there?
- *After the pause:* four. The error falls steeply up to four, then barely moves.

*Animation, slide S8-2 · Pause: the elbow*
- **During the countdown:** the seven errors in a row, `3192 1704 953 264 235 210 188`, under the question *how many clusters?* The ring runs.
- **Answer:** the numbers drop onto a plot as points and join into a curve: steep, then flat. A bent-arm marker clips on at k = 4: *the elbow*. The four-group plane beside it colours into its four true groups.
- A dendrogram thumbnail shows one large gap between levels, marked *a good cut*.

## S9. Close (~0.8 min) *[§7.10 Notes, paragraph 3; S0 callback]*

**S9.1: Back to the sevens**
- Spectral and hierarchical clustering need only distances between pairs, so they work on things that aren't vectors at all: documents, graphs, web pages, gene sequences compared by how many edits turn one into the other.
- Back to the sevens: two components, found without anyone labelling which is which.
- Guess the groups, fit them, and repeat; soften the guesses when points sit between groups, and ask for only as many groups as the data really has.

*Animation, slide S9-1 · Back to the sevens*
- Two gene strings, `ACGTTA` and `ACGATA`. The one changed letter is marked, and the distance `1 edit` sets: *no vectors needed*. Small icons for a document, a graph and a web page set beside them.
- **Back to the sevens** (recurring element 1): the two clumps of S0-1 return grey. EM's two components settle on them, each clump takes its colour, and the colours come up full under `vibrance`, the video's only vibrance: *two components, found without labels*.
- The last line sets under them: *Guess the groups, fit them, and repeat; soften the guesses when points sit between groups, and ask for only as many groups as the data really has.*

---

## Storyboard notes (2026-12-09)

Built in `video/`, copied from *Measured in Ellipses*' project without its audio. The narration is in `src/script/p1–p3.mjs`, and every number and picture is computed in `src/motifs.tsx` with asserts:
- the seascape and its 256-colour k-means palette, rendered as BMP data URLs;
- the k-means rounds;
- the EM rounds, whose log likelihood never decreases;
- the elbow;
- the 50 random starts;
- the rings' spectral embedding;
- the two dendrograms, with and without the bridge.

The output is `storyboard/index.html`: 26 scenes, 124 stills.

Changes from the animation blocks, made while building:
- **S2-3:** the demo start puts two centres in each of two groups, so they visibly migrate over 5 rounds.
- **S3-3:** EM starts from k-means' centres with equal shares and round covariances, so the ellipses visibly grow, tilt and re-share. It converges by round 5 (log likelihood −438 to −375).
- **S2-2:** the error image is shown with a × 20 gain, then lifted from dark under `brightness`.
- **S0-2:** each `starburst` sits under a radial mask, so it reads as a glint rather than a square of rays.
- **S6-2:** the `liquidContours` tint is drawn in masked circles per node. A rounded `overflow: hidden` wrapper, and circles below 8 % opacity, made HtmlInCanvas fail ("no cached paint record").
- **S6-1:** in the embedding, each ring collapses to a single point (row-normalised eigenvectors), which is the point of the slide.
- **Numbers:** every figure on screen comes from `motifs.tsx`. The elbow, local-search and ring numbers replace the earlier numpy ones (Appendix A.4–A.6).

## Appendix A: Facts to confirm or decide before building

All numbers were computed by script (`scratchpad/ml7/check.py`, `scratchpad/ml7/spec.py`).

1. **Compression.** A 640 × 480 image at 24 bits a pixel is 7,372,800 bits. As 8-bit indices plus a 256-entry palette of 24-bit colours, it is 2,457,600 + 6,144 = 2,463,744 bits. The ratio is 2.99: the source's "almost 3" is right.
2. **k-means by hand** (pause 1). Points 0, 2, 10, 12; centres 0 and 2.
   - Round 1: labels (0 | 2, 10, 12); centres 0 and 8; error 56.
   - Round 2: labels (0, 2 | 10, 12); centres 1 and 11; error 4.
   - Round 3: no change.
3. **Soft labels** (S3.2). Components N(0, 1) and N(4, 1), equal priors. h(1) = 0.982, h(2) = 0.500, h(3) = 0.018.
4. **The elbow** (pause 3). The storyboard's four groups (`FOUR_TRUE` in `motifs.tsx`: 55, 40, 35 and 30 points with different shapes) give best-of-10 k-means errors of 756, 381, 214, 72, 51, 43 and 35 for k = 1 to 7, asserted to bend at 4. The numpy run in `check.py` used other data (3192 … 188) and is superseded.
5. **Local search** (S2.5). On the same data with k = 4, 50 random starts give errors from 72 to 237; 13 of the 50 end more than 1.5 times worse than the best. The k-means demo start (S2.3) takes 5 rounds: 345, 179, 78, 72, 72.
6. **Two rings** (S6.1). 80 points on a ring of radius 1 and 80 on radius 3, with noise 0.08. The best of 20 k-means runs scores 50.6 %, said as "about half". Spectral clustering, computed in `motifs.tsx` with a Jacobi eigendecomposition of the symmetric Laplacian, scores 100 %: an 8-nearest-neighbour graph, Gaussian weights of width 0.5, two eigenvectors and row normalisation. The two smallest eigenvalues are both 0.
7. **Source qualification: "the number of eigenvectors with eigenvalue 0 … should be 1"** (p. 244). That is the condition for a connected similarity graph, and the source advises making the neighbourhood large enough to connect the clusters. But in the ring example, the 8-neighbour graph splits exactly into the two rings and has two zero eigenvalues, and that is what makes the clustering perfect. The common advice (von Luxburg 2007) is that the graph should have no more components than the clusters sought. The video drops the "should be 1" sentence and says "try several settings".
8. **Source error: eq. 7.16 is called "the case of a shared diagonal matrix"** (p. 239). Its covariance is s²I: one shared variance in every direction (spherical), not a general diagonal. The video says "one shared variance in every direction".
9. **Eq. 7.17 drops the proportions.** It gives the soft label as a ratio of exponentials of the distance alone, which holds only when all the proportions are equal. The source states that assumption only in the next paragraph ("all components have equal priors"). The video states it with the formula.
10. **Eqs. 7.15–7.16 as minimisations over S and s.** Written as min over mᵢ and S of Σ hᵢᵗ (x − mᵢ)ᵀ S⁻¹ (x − mᵢ), they leave out the log-determinant term (N log |S|, or Nd log s). Without it, the minimum over S or s is degenerate: making S larger always lowers the sum. The forms are right for the means. The video shows only the reconstruction-error form for the means.
11. **"k-means is a special case of EM"** (p. 239). Precisely, it is the hard-assignment limit: EM with equal proportions, one shared spherical variance, and soft labels rounded to 0 or 1 (equivalently, the variance going to 0). The source's own wording ("labels are hardened") covers this; the video says "harden the soft labels".
12. **"We cannot solve this optimization problem analytically"** (p. 231). True, and stronger: finding the global minimum of the k-means error is NP-hard in general. So the local-search warning in S2.5 is not just a weakness of one algorithm. The video does not mention NP-hardness.
13. **Two triangles** (S7.2–S7.3). a (0, 0), b (0, 1), c (1, 0); d (4, 0), e (4, 1), f (5, 0.5).
    - Single-link merges a–b at 1, ab–c at 1, d–e at 1, de–f at 1.118, then abc–def at 3.
    - Complete-link merges a–b at 1, d–e at 1, de–f at 1.118, ab–c at 1.414, then abc–def at 5.025.
    - Add g (2.5, 0). Single-link then merges abc–g at 1.5 and abcg–def at 1.5. Complete-link merges def–g at 2.55 and abc–defg at 5.025.
    - So a cut at 2 gives one cluster with single-link, and three (abc, def, g) with complete-link. The video says "keeps the triangles apart".
14. **The EM guarantee** (p. 235). "An increase in Q implies an increase in the incomplete likelihood": the likelihood is non-decreasing (≥), as the source's inequality shows. The video says "can only go up or stay the same".
15. **Citations, on screen only, if at all:**
    - EM: Dempster, Laird and Rubin (1977).
    - The two normalised Laplacians: Shi and Malik (2000), and Ng, Jordan and Weiss (2002).
    - The phrase "learning what normally happens": Barrow (1989), used in S5.2 without a name.
    - The source's citation of von Luxburg (2007) gives the journal as "Statistical Computing"; it is *Statistics and Computing*. Not shown.
    - k-means is called the Linde–Buzo–Gray algorithm in signal processing; not used.
16. **The writing-style detail** (S0.1). The European 7 is crossed so it can't be confused with the European 1, which has a long upstroke. That is the source's explanation, and the video keeps it.
17. **Mono glyphs.** No combining marks: no `P̂`, `x̄`. Check that `ᵗ`, `ᵢ`, `Σ`, `π`, `‖` and `⁻¹` render in JetBrains Mono.
18. **Illustrations not from the source.** Each is labelled on screen:
    - the handwritten sevens and the single-bell fit (S0);
    - the seascape image and its palette (S2.1);
    - the four points on a line (pause 1);
    - the two-component 1-D soft-label example (S3.2);
    - the four-group data, its local optimum and its elbow (S2.5, pause 3);
    - the customer segments (S5.1);
    - the two rings (S6);
    - the two triangles and the bridge (S7);
    - any clustered 2-D data used for k-means and EM pictures;
    - the slant-by-bar plane of the sevens and the ghost average seven (S0-1);
    - the speech waveforms (S1-1);
    - the 0.6/0.4 proportions (S1-2);
    - the error landscape and its marbles (S2-5);
    - the long thin clusters and the 1,275-against-150 count (S4-1): 50 inputs give 50·51/2 = 1,275 covariance numbers, and two factors give 50·2 + 50 = 150;
    - the customer plane, its segment names and its churn candidates (S5-1);
    - the gene strings (S9-1).
19. **Exact things to compute by script before building:**
    - k-means iterations on a 2-D set, for S2.3;
    - EM iterations with ellipses on the same set, started from k-means, for S3.3–S3.4;
    - the quantized seascape (a real k-means palette on a generated image);
    - the spectral embedding of the rings;
    - both dendrograms, with and without the bridge.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| k-means | kay-means | "k-means" (pretest; respell "kay-means" if it says "k means" as two words oddly) |
| k, the number of clusters | — | "the number of clusters"; "k" only inside "k-means" |
| EM | E-M | "expectation-maximization" first, then "E-M" (pretest) |
| E-step / M-step | E step / M step | "the E-step", "the M-step" (pretest) |
| hᵢᵗ, bᵢᵗ, rᵢᵗ | — | avoided: "the soft label", "the hard label", "the true label" |
| mᵢ, Sᵢ, πᵢ | — | avoided: "the centre", "the covariance", "the proportion" |
| semiparametric | semi-para-METric | "semiparametric" |
| quantization | kwon-ti-ZAY-shun | "quantization" |
| Laplacian | la-PLAY-shun | "Laplacian" (pretest) |
| dendrogram | DEN-dro-gram | "dendrogram" |
| Minkowski | min-KOFF-ski | "Minkowski" (pretest) |
| agglomerative | a-GLOM-er-a-tiv | "agglomerative" |
| 640 × 480 | six forty by four eighty | "six hundred and forty by four hundred and eighty" |
| 16 million | sixteen million | spelled |

## Appendix C: Build plan

The Remotion pipeline of *Measured in Ellipses*:
- the project in `products/two-ways-to-write-a-seven/video/`, copied from `products/measured-in-ellipses/video/` by copying each top-level entry except `public/`, then `public/sfx`, so no old narration comes along; `.env` stays a symlink to the existing git-ignored key file;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v4 final), the STT check (`tools/stt.mjs`), render, `meta.mjs` and the thumbnail;
- a deck page, a viewer entry under Machine Learning → Chapter 7 (`viewer/catalog.py`, after Chapter 6), and a `VIDEO_INDEX.md` row.
- **Lessons carried over:**
  - Every raw `div` or `span` gets `color: C.text`.
  - Don't name a scene helper `T`, which shadows the kit's text component.
  - Transform points one by one, not an SVG group, or the dots stretch.
  - Check effect parameter ranges in `node_modules/@remotion/effects/dist/esm/<name>.mjs`.
  - Check full-size frames from the MP4, not only the contact sheet.

**Built (2026-12-09):** the per-slide animation pass: 26 slides, each with its animation under its beat, and nine heavy effects, one each. See the rules at the top and *Recurring elements*.

**Built (2026-12-09):** the storyboard: 26 scenes, 124 stills, 16:58 estimated (narration 16:26 estimated; expect about 15 minutes voiced). See *Storyboard notes*.

**Built (2026-12-09):** the video, `out/two-ways-to-write-a-seven.mp4`, 15:11 (narration 14:40, Clyde on eleven_v4), hard-linked as `deck/video.mp4`. It has a deck page, a viewer entry (Machine Learning → Chapter 7) and a `VIDEO_INDEX.md` row.
- **STT check:** the only real slip was "merges" heard as "mergers" in S0702. That sentence now reads "The history is drawn as a dendrogram: a tree where each join sits at the height of its distance."
- **Fixes from the full-size MP4 frames:**
  - S0101's illustration chip ran off the right edge and moved to x 1550.
  - S0602's radius ring sat against the progress bar and moved to the top right (centre 1620, 410).
- **Not done:** the video is not uploaded or committed.

## Appendix D: Decisions

- **Title.** *Two Ways to Write a Seven* is a working title, after the cold open. Alternatives: *Guess, Fit, Repeat*; *Soft Labels*; *What Normally Happens*.
- **S4, mixtures of latent variable models.** Keep as one beat (~1 min), or fold into S3.4 as two sentences. Recommended: keep it short. It is the source's answer to "too many numbers per cluster", and it echoes the covariance ladder without needing it.
- **The leader cluster algorithm and split/remove** (S2.5, third bullet). Keep or cut. Recommended: keep it as one sentence.
- **The NP-hardness remark** (A.12). Recommended: leave it out; "the answer depends on where you start" carries the point.
- **Optional asides** (each ~15 s):
  - image compression with c × c windows as vectors (Exercise 1);
  - why k-means, then a covariance per group, is worse than EM (Exercise 2, solved): hard partitions and Euclidean distance;
  - k-means made robust to outliers (Exercise 12, solved): leave very distant inputs out of the means;
  - average-link compared with k-means (Exercise 9, solved): both average over a cluster, but hierarchical clustering gives every resolution at once.
- **Length.** About 17–18 minutes narrated. If time is short, cut in this order:
  1. S2.5's last bullet (~12 s);
  2. S6.2's normalised Laplacians sentence (~10 s);
  3. S7.1's Minkowski and city-block sentence (~12 s);
  4. S5.2's local/distributed sentences (~20 s);
  5. S4.1 to two sentences (~25 s);
  6. S8.1's list to two items (~12 s).
- **Exercises used:**
  - 2 → optional aside;
  - 7 (edit distance) → S9.1, in a clause.

  Not used: 1, 3–6, 8–14 (practice, derivations or optional asides).

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Chapter opening summary | S0.2 (in passing) |
| §7.1 parametric vs semiparametric; one group vs several; the two sevens; speech | S0.1, S1.1 |
| §7.2 mixture density eq. 7.1, components, proportions, k; Gaussian components | S1.2 |
| §7.2 classification as a supervised mixture, eq. 7.2; the unsupervised problem | S1.3 |
| §7.3 colour quantization, vector quantization, uniform vs density-following palette | S2.1 |
| §7.3 code words, encoding/decoding, compression, Fig. 7.1, reconstruction error eqs. 7.3–7.4 | S2.2 |
| §7.3 k-means, eq. 7.5, Figs. 7.2–7.3 | S2.3, pause 1 |
| §7.3 local search, initialisation methods, leader cluster, split/remove, clustering as preprocessing | S2.5 |
| §7.4 mixture log likelihood eq. 7.6; EM, hidden variables, complete likelihood, E- and M-steps; monotone likelihood | S3.1 |
| §7.4 indicator variables eqs. 7.7–7.8; E-step eq. 7.9, soft labels | S3.2 |
| §7.4 M-step eqs. 7.10–7.14; initialising by k-means; Fig. 7.4 | S3.3 |
| §7.4 shared covariance eq. 7.15, shared spherical eqs. 7.16–7.17; k-means as a special case | S3.4 (A.8–A.11) |
| §7.5 mixtures of factor analyzers eq. 7.18, mixtures of PPCA, coupling by EM | S4.1 |
| §7.6 exploration, naming groups, customer segments, CRM, churn | S5.1 |
| §7.6 clusters as features, local vs distributed representation, unlabelled data, "what normally happens" | S5.2 |
| §7.6 mixture of mixtures | S5.3 |
| §7.7 spectral clustering: neighbourhood graph, Gaussian similarity, Laplacian eigenmaps, k-means | S6.1 |
| §7.7 Laplacians L, L_rw, L_sym; propagation a–b–c; connectedness; parameter sensitivity | S6.2 (A.7) |
| §7.8 distance-based clustering; Euclidean, Minkowski, city-block; agglomerative and divisive | S7.1 |
| §7.8 single-link eq. 7.19, MST; complete-link eq. 7.20; average and centroid; dendrogram, Fig. 7.5; chaining | S7.2, pause 2 |
| §7.9 choosing k: application, PCA plot, incremental threshold, manual validation, elbow, dendrogram gaps | S8.1–S8.2, pause 3 |
| §7.10 Notes: mixture-model and EM literature, LBG, fuzzy k-means, comparisons, Bayesian approach | not used |
| §7.10 Notes: no vectors needed for spectral and hierarchical clustering; bag of words; kernels | S9.1 (kernels not named) |
| Exercise 2 (k-means then covariances), with solution | optional aside |
| Exercise 7 (edit distance) | S9.1 |
| Exercises 1, 3–6, 8–14 | not used, or optional asides |
| References | not used |
