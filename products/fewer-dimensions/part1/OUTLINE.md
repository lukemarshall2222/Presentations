# Keep the Spread
### Too many inputs, and two ways to need fewer: keep the best few by greedy forward selection, or turn the axes onto the directions of greatest spread with principal component analysis
*A remake outline for the first video on Chapter 6, "Dimensionality Reduction", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`), sections 6.1–6.3, PDF pp. 166–181. Every number on screen is the computed one from the chapter outline (`products/fewer-dimensions/OUTLINE.md`, Part 1 and "Corrections") and the storyboard's DATA block (`part1/storyboard/frames.js`), rechecked for this outline (Appendix A).*

A rendered video (Remotion, 1920×1080) of 23 scenes that reuses the recorded voiceover in `part1/deck/audio` (Clyde, `eleven_v4`, 23 files `F01.mp3` … `F23.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. The screen never says "the book", "chapter", "section", "figure", "part 1" or a series title, and the voiceover doesn't either.
- **No people** beyond what the recorded voice already names. The voice says "a Lagrange multiplier" (S3.3, S3.4), and the screen may print *Lagrange multiplier* there, but no portrait or biography. The face in S2.6 is a coarse pixel drawing labelled *illustration*, not a person. The source's citations (Kohavi and John, and so on) are never shown.
- **Forward references are dropped on screen.** The voice is fixed, so its one outward tease (S6.1: "build a map when all you have is a table of distances … look for hidden causes") stays as recorded. Nothing on screen promises it (Appendix D).
- **Every number and plot is computed.** These come from the chapter outline and the storyboard DATA: the 2-D cloud, the Iris accuracies and eigenvalues, the digit variances and reconstructions, the XOR set and the outlier tilt. Random synthetic sets (the cloud, the XOR square) carry a small *one simulation* label. Where the source's printed value differs, the recomputed one is shown (Appendix A).
- **The voiceover is fixed.** Same 23 frames, same order, same words, same durations, same cue times. Every animation step is timed by a cue (`s2 (13.28 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "variance" (25.88 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, a 200 ms advance, no end holds).
- **Three pause beats,** S2.5, S4.2 and S4.4, found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring top-right. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each one shows the idea the narration is on at that moment: points dropping onto a direction, the variance rising and falling as the direction turns, a cumulative share clearing a line, a digit rebuilt from more components. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **The metaphor world is photography: light and shadow.** Where a slide uses a metaphor, it comes from the camera, the studio or the darkroom: a film strip, instant photos developing, barn doors on a light, a pinhole card, a photogram, a polarising filter, a straightened horizon and a letterbox crop, a focal-plane shutter, a contact sheet, a darkroom test strip. Plain diagram motion (points, projections, curves drawn on, bars) needs no metaphor and is used where it is clearest.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks (S6.1 recalls S2.2's barn doors and S3.5's straightened frame).
  - **Nothing repeats the series' earlier devices.** These are ruled out:
    - *An Algorithm From Data* and *Between S and G*: conveyors, glow, CSS 3D, path morphs, motion blur, magnify, region blur, chromatic aberration, typewriters, rack focus, count-ups, pies, freezes, trails, camera pans and push-ins, card flips, thermal vision, venetian blinds, contour lines, shine, dartboards, carousels, padlocks and stamps;
    - the devices listed by *Two Thirds Sure*, *Measured in Ellipses*, *Two Ways to Write a Seven* and *Ask the Neighbours* in their headers. Two of these lie close to this world and are avoided on purpose: *Measured in Ellipses*' lamp casting long shadows onto a line, and its shutter-blink snapshots. Here projection is a photogram (paper under the points), never a cast shadow, and no shutter blink leaves thumbnails.
  - "Stamp green / red" is never a slide's main idea. Verdicts are small ✓ and ✗ marks beside a number.
- **Heavy effects** (`@remotion/effects/<name>`): exactly five, each used once, for one meaning, for a few seconds:
  - `iris-wipe` (S0-2): the lens's iris opening on the title;
  - `mirror` (S3-4): the covariance matrix, turned on its corner, reflected across its diagonal and landing on itself, Σ = Σᵀ;
  - `linear-progressive-blur` (S4-3): past the elbow of the scree graph, the tail falls progressively out of focus, like a tilt-shift lens;
  - `duotone` (S4-5): what PCA saw of the digits, printed in two tones: positions only, no labels;
  - `shadows-highlights` (S5-1): standardising, shadows lifted and highlights pulled until every input is exposed alike.
  
  Everything else is plain DOM and SVG motion: `spring`, `interpolate`, `evolvePath`, `interpolateColors`, and one `@remotion/transitions` fade between sections S2 and S3. No other heavy effect is used. Effect parameters are unchecked (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.9 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:03 of recorded speech (843.1 s over 23 frames), about **14:18** with ~0.65 s per scene for tails and gaps. 7 sections, 23 slides. |
| **Assumed audience** | Someone who has met vectors, matrices and eigenvectors, and knows what a classifier does, but has not studied dimensionality reduction. No calculus beyond "set the derivative to zero". |
| **Thesis** | Every input costs memory, time, data and variance, so it pays to keep fewer. You can **select** a subset of the inputs you have. Forward selection is greedy: it adds whichever input most lowers the *validation* error and stops when nothing helps. It is cheap, but it can miss inputs that only work together, and its answer depends on the classifier and the split. Or you can **extract** new inputs. Principal component analysis projects the data onto the directions of greatest variance, and those are the eigenvectors of the covariance matrix. The variance along each is its eigenvalue, so you centre, rotate onto the eigenvectors and keep the ones with the largest eigenvalues. The share of variance kept, a scree graph or an average-eigenvalue rule tells you how many. Standardise inputs measured in different units, watch for outliers, and you can rebuild the data from the components you kept. |
| **One-line answer** | Keep the spread: either the few inputs that predict best, or the few directions the data varies most along. |

**Terminology (all already in the recorded voiceover):**
- **Input** (a measurement, a column of the data table), **dimension**; **select** versus **extract**.
- **Forward selection**, **backward selection**; **training** and **validation** data; **greedy**.
- **Nearest-mean classifier:** assign an example to the class whose average is nearest.
- **Projection** onto a **unit vector** w: z = wᵀx. **Variance** of the projection.
- **Covariance matrix** Σ (sample S); **eigenvector**, **eigenvalue**; **Lagrange multiplier** α (and β for the right angle).
- **Principal component:** the eigenvector with the largest eigenvalue; the second, and so on.
- **Proportion of variance explained**, **scree graph**, **elbow**, the **average-eigenvalue rule**.
- **Standardise** (mean 0, variance 1), **correlation matrix**, **outlier**.
- **Reconstruction** x̂ = Wz + m, **orthonormal** columns.

### Notation on screen
- **Bold lower case is a vector** (**x**, **w**, **m**); upper case is a matrix (**Σ**, **S**, **W**). N is the number of examples, d the number of inputs, k the number kept.
- **Formulas:** `z = wᵀx`; `Var(z) = wᵀΣw`; `maximise wᵀΣw − α(wᵀw − 1)`; `2Σw − 2αw = 0 ⇒ Σw = αw`; `wᵀΣw = α wᵀw = α`; `z = Wᵀ(x − m)`; `(λ₁ + … + λₖ) / (λ₁ + … + λ_d)`; `x̂ = Wz + m`, with `WᵀW = I`.
- **Subscripts are real subscripts.** Wherever Unicode has no subscript letter (`λ_d`, `x_d`), the renderer sets the letter with `<sub>`, never as a superscript and never with a literal underscore. Use the series' subscript helper (parts 3–4 of this chapter added one to the kit). `ᵀ` is the transpose superscript.
- **Mono rules:** write 1/2, never ½; use ⇒, never ⟹; no combining hats in mono, so x̂ is set in the prose font or as `x` with an SVG hat.
- **Never more than ~4 lines of text** beside a plot or a formula. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the rest of this series: near-black ground #16181d, warm ink #ebe7e0, dim ink #8b919c, Figtree for words, JetBrains Mono for numbers and formulas.
- **Colour code, kept from the deck** (`part1/deck/lib/draw.js`):
  - **blue #6aa9ff:** data points and vectors; the Iris species *setosa*;
  - **gold #ffbf5e:** the first principal component, the cumulative-variance curve, the Iris species *versicolor*, and the "same sign" class of the XOR set;
  - **lilac #b39dff:** matrices (Σ, W); the Iris species *virginica*;
  - **rose #ff6b6b:** the second principal component, outliers, errors and what is lost;
  - **green #5fd99a:** checked answers;
  - **teal #5fd3e0:** measurement: variances, brackets of spread, angles;
  - **slate #9aa3b5:** grids, cards and unlit chips.
  - **Digits 0–9** keep the deck's ten class colours (`b, a, c, v, l, r, g, #f0845a, s, i`).
- **Light is meaning.** In this video brightness stands for spread: a brighter patch, filter or band is more variance. Darkness is what is dropped. No glow halos.

### Recurring elements
1. **The cloud.** 40 computed points in 2-D (mean (0.20, 0.10); variances 2.16 along 31° and 0.23 along 121°), blue on a light grid, labelled *one simulation*. Appears in S3.1, S3.3, S3.4, S3.5, S5.1 and S6.1.
2. **The Iris flowers.** The 60 training flowers (20 per species) and their species colours, with the four inputs always in the order sepal length, sepal width, petal length, petal width. Appears in S0.1, S1.2, S2.2, S2.3, S2.4.
3. **The handwritten three.** One 8 × 8 digit (64 grey cells, values 0–16), the video's first image. Appears in S0.1 and S5.2, and small in S4.3.
4. **The eigenvalue bars.** Standardised Iris: 2.92, 0.91, 0.15, 0.02, gold to slate. Built in S4.1, reused in S4.2 and S4.4.
5. **The countdown ring.** Gold, 4 s, top-right, a tick per second and a chime when it empties, on the three pause beats only.

### Running examples and data sets
- **Iris:** 150 flowers, 3 species, 4 measurements. For selection, the first 20 flowers of each species train and the other 30 validate, with a nearest-mean classifier (S2). For PCA, all 150 flowers, standardised (S4) or raw (S5.1).
- **8 × 8 handwritten digits:** 1,797 images, 64 pixels each (S0.1, S4.3, S4.5, S5.2).
- **The cloud:** 40 synthetic points (S3, S5.1, S6.1); in S5.1, the same cloud scaled by 0.8 with one outlier added at (1.2, 4.2).
- **The XOR square:** 60 synthetic points in [−1, 1]², class "gold" when both inputs have the same sign, "blue" when they differ (21 gold, 39 blue) (S2.5).
- **A face:** a coarse pixel drawing, *illustration* (S2.6).

### Pause beats (4 s countdown ring each)
1. **S2.5, A pair that only works together.** Two features, each useless alone, together perfect: will forward selection find them? *(No: it scores them one at a time, so neither is ever added.)* Shown with an XOR-like scatter.
2. **S4.2, How many for 90 percent?** How many components for 90 %? *(Two: 73 % → 96 %.)*
3. **S4.4, The average-eigenvalue rule.** Standardised data, d = 4: what does the "keep eigenvalues above the average" rule keep? *(The eigenvalues sum to the trace, 4, so the average is 1, and only λ₁ = 2.92 passes: one component.)*

---

## S0. Cold open (~0.9 min) *[§6.1, pp. 166–167]*

**S0.1: Sixty-four numbers, or four**
- A handwritten three, scanned as an 8 × 8 grid: to a learning algorithm, 64 numbers. An Iris flower measured four ways (sepal length and width, petal length and width: 5.1, 3.5, 1.4, 0.2 cm): four numbers.
- Every input has a price: memory and time, examples before the model can be trusted, room to fit noise, and sometimes a real cost to measure.
- Do we need them all?

*Voiceover (recorded, F01, 32.7 s; cues s1 15.36):*
> Here's a handwritten three, scanned as an eight by eight grid. To a learning algorithm, it's sixty-four numbers. And here's a flower, measured four ways: the length and width of its sepals and its petals. Four numbers. {s1} Every one of those inputs has a price. More inputs means more memory and more time, more examples before the model can be trusted, more room for the model to fit noise, and sometimes a real cost just to measure them. So it's worth asking: do we need them all?

*Animation, slide S0-1 · Sixty-four numbers, or four*
- On "handwritten" (0.48 s) the handwritten three (recurring element 3) fades up at the left as a smooth grey image. On "scanned" (1.92 s) a hairline grid settles over it and the image snaps to 64 flat grey cells. On "sixty-four" (6.08 s) each cell prints its value (0–16) in small mono, in a quick ripple from the top-left corner.
- On "flower," (8.24 s) an Iris flower drawing (*illustration*) appears at the right. On "length" (10.72 s) a thin teal dimension line spans a sepal, then its width. On "petals." (12.80 s) the same happens on a petal. On "Four" (13.84 s) the four values set beside it: *5.1 · 3.5 · 1.4 · 0.2 cm*.
- s1 (15.36 s), **the device: a film strip that counts inputs.** On "price." (17.12 s) a strip of film runs out under each subject, one frame per input: 64 frames under the digit, winding back and forth across the width, and just 4 under the flower. The frame numbers print on the rebate edge, *64* and *4*.
- The costs clip onto the long strip as small tags, one per word: "memory" (19.52 s) *memory and time*, "examples" (21.84 s) *examples needed*, "noise," (25.68 s) *room to fit noise*, "measure" (28.80 s) *cost to measure*.
- On "all?" (32.28 s) the caption *do we need them all?* sets between the two strips.

**S0.2: Title: Keep the Spread**
- *Keep the Spread.* There are two ways to cut down.
- **Select:** keep a few of the inputs you already have and throw the rest away. **Extract:** build a few new inputs, each a combination of all the old ones.
- One method of each: choosing a subset greedily, and principal components.

*Voiceover (recorded, F02, 22.6 s; cues s1 1.84):*
> Keep the Spread. {s1} There are two ways to cut down. You can select: keep a few of the inputs you already have and throw the rest away. Or you can extract: build a small number of new inputs, each a combination of all the old ones. We'll do one method of each: choosing a subset greedily, and principal components.

*Animation, slide S0-2 · Title: Keep the Spread*
- **`iris-wipe`, the video's only one.** On "Keep" (0.00 s) the screen is black, and a many-bladed iris opens from the centre over about 1.6 s onto the title *Keep the Spread* and its subtitle *Choosing fewer inputs, or building better ones*. It is a lens opening on its subject. The effect is off by s1.
- s1 (1.84 s): the title rises to the top and two empty cards set below it, side by side.
- On "select:" (4.64 s) the left card takes four input chips, x₁ … x₄. On "keep" (5.44 s) two chips stay lit. On "away." (8.84 s) the other two darken and slide out through the card's edge. The card is captioned *select*.
- On "extract:" (10.72 s) the right card takes the same four chips, now as translucent negatives. On "combination" (14.24 s) they slide over one another into a single multiple exposure, a new chip z₁ captioned *a mix of all four*. The card is captioned *extract*.
- The cards' footers set as the methods are named: "subset" (19.20 s) *greedy subset selection*, "principal" (21.04 s) *principal components*.

---

## S1. Why fewer inputs (~1.0 min) *[§6.1, pp. 166–168]*

**S1.1: Five reasons to cut**
- Why bother, if a good learner could ignore what it doesn't need? Five reasons:
  - **cheaper:** most algorithms cost more with every input, in training and every time the model is used;
  - **never measured:** an input you've dropped is one you never have to collect;
  - **steadier:** simpler models vary less with a small sample's noise and outliers;
  - **interpretable:** a few features that explain the data may stand for hidden causes;
  - **plottable:** in two dimensions you can simply plot the data and look.

*Voiceover (recorded, F03, 34.2 s; cues s1 6.56 · s2 13.28 · s3 17.12 · s4 24.08 · s5 30.16):*
> Why bother, if a good learner could just ignore what it doesn't need? Five reasons. {s1} Most algorithms cost more with every input, in training and again every time you use the model. {s2} An input you've dropped is one you never have to measure. {s3} Simpler models are steadier: on a small sample they vary less with its particular noise and outliers. {s4} If a few features explain the data, they may stand for hidden causes, and that's knowledge. {s5} And if two dimensions are enough, you can simply plot the data and look.

*Animation, slide S1-1 · Five reasons to cut*
- On "ignore" (2.56 s) a faint line sets under the heading: *a good learner could ignore what it doesn't need*.
- **The device: five instant photos developing.** On "Five" (4.88 s) five blank instant photos are pinned in a row, white borders and grey, undeveloped faces. Each face develops when its reason is spoken: the grey lifts over about 2 s and its picture comes through, with the caption written on the border.
- s1 (6.56 s): photo 1 develops into a clock beside a chip, *cheaper*. On "again" (10.96 s) a second tick on the clock: *to train, and every use*.
- s2 (13.28 s): photo 2 develops into a measuring tape struck through, *never measured*. On "dropped" (14.16 s) the caption *nothing to collect*.
- s3 (17.12 s): photo 3 shows two thin fitted curves from two small samples. On "small" (20.00 s) they settle almost on top of each other: *steadier*.
- s4 (24.08 s): photo 4 shows three input dots with arrows from one hidden node. On "hidden" (27.44 s) the node gets the label *a hidden cause*: *interpretable*.
- s5 (30.16 s): photo 5 shows a small 2-D scatter. On "plot" (32.80 s) its axes draw on: *plottable*. All five are developed by the end.

**S1.2: Select or extract**
- The data as a table: one row per example, one column per input (N × d).
- **Selection** keeps some columns and deletes the rest. The survivors are still the original measurements, so you know what they mean.
- **Extraction** builds new columns, each a weighted mix of all the old ones: k new columns instead of d old. They can capture more, but each is a blend, not a measurement. On raw Iris, the first two principal components are
  ```
  z₁ = 0.36x₁ − 0.08x₂ + 0.86x₃ + 0.36x₄
  z₂ = 0.66x₁ + 0.73x₂ − 0.17x₃ − 0.08x₄
  ```

*Voiceover (recorded, F04, 27.5 s; cues s1 5.76 · s2 14.48):*
> Picture the data as a table: one row per example, one column per input. {s1} Selection keeps some columns and deletes the others. The survivors are still the original measurements, so you know exactly what they mean. {s2} Extraction builds new columns, each a weighted mix of all the old ones. You keep k new columns instead of d old ones. They can capture more, but each one is a blend, not a measurement.

*Animation, slide S1-2 · Select or extract*
- The Iris table (recurring element 2): four rows of real flowers (5.1 3.5 1.4 0.2 · 7.0 3.2 4.7 1.4 · 6.3 3.3 6.0 2.5 · 5.8 2.7 5.1 1.9) and a row of "…", headed x₁ … x₄ with the input names. On "row" (2.48 s) one row is outlined, *one example*. On "column" (4.16 s) one column, *one input*. The table is bracketed *N × d*.
- s1 (5.76 s), **the device: barn doors on a light.** A warm beam from a studio light falls over the whole table. On "deletes" (7.84 s) the light's two hinged barn doors swing in until only columns x₃ and x₄ stand in the light. Columns x₁ and x₂ fall into shadow and their headers strike through.
- On "original" (10.80 s) the lit headers keep their names: *petal length · petal width: still real measurements*.
- s2 (14.48 s): the shadowed columns come back, dim, and two empty columns z₁ and z₂ open at the right. On "mix" (17.76 s) a converging lens stands between the table and z₁. Four thin rays leave the four cells of the first row and meet in z₁'s cell. Each ray is labelled with its weight, 0.36, −0.08, 0.86, 0.36, and the negative ray is dashed. The formula for z₁ sets under the column.
- On "k" (20.24 s) z₂ fills the same way with 0.66, 0.73, −0.17, −0.08, and the column counts read *k = 2 new*, then on "d" (22.08 s) *d = 4 old*. On "blend," (25.68 s) the caption *a blend, not a measurement*.

---

## S2. Choosing a subset (~3.8 min) *[§6.2, pp. 168–172]*

**S2.1: Forward selection**
- Start with no inputs. Try each unused input in turn: add it, train, measure the error. Keep the one that helps most. Repeat with the inputs left, and stop when nothing lowers the error, or lowers it too little to be worth it.
- Measure the error on a **validation set**, data the model didn't train on. Training error almost always drops as inputs are added; validation error tells you whether the model actually got better.
- **Backward selection** runs the other way: start with everything and remove one input at a time.

*Voiceover (recorded, F05, 41.4 s; cues s1 22.40 · s2 35.60):*
> The simplest way to choose a subset is forward selection. Start with no inputs at all. Try each unused input in turn: add it, train the model, and measure the error. Keep the one that helps most. Then do it again with the inputs that are left, and stop when adding anything no longer lowers the error, or lowers it too little to be worth it. {s1} The error has to be measured on a validation set, data the model didn't train on. Training error almost always drops as you add inputs. Validation error tells you whether the model actually got better. {s2} Backward selection runs the other way: start with everything and remove one input at a time.

*Animation, slide S2-1 · Forward selection*
- **The device: candidates try the chosen set in turn and leave their error behind.** On "Start" (3.92 s) an empty slate box sets, labelled *chosen: F = ∅*, with a pool of four unused input chips, x₁ … x₄, beside it. Bars are labelled *for example*.
- On "Try" (6.08 s) each chip in turn slides into the box, stays a beat, and slides back. Each visit leaves a thin bar of its error in a small row under the pool, one bar per chip, all four in place by "error." (11.12 s). On "Keep" (11.92 s) the shortest bar lights and its chip moves into the box for good.
- On "again" (14.32 s) the three remaining chips each visit the box, which now holds one, and leave a new row of three bars. The best joins. On "stop" (16.64 s) a third round's bars all stand at or above the last kept bar, and a short slate rule marks the round *stop*. On "worth" (21.44 s) a thin band above the kept bar is shaded *too small a gain to count*.
- s1 (22.40 s): a split bar sets under the scene, *training data* and *validation data*. On "validation" (24.00 s) the error rows are relabelled *validation error*. On "Training" (27.60 s) a small plot of error against number of inputs draws a training line that falls all the way. On "Validation" (31.28 s) a validation line falls, then turns up. The plot is marked *illustration*.
- s2 (35.60 s): the box empties. On "everything" (38.64 s) all four chips are put in at once, and on "remove" (39.68 s) one chip slides out: *backward selection*.

**S2.2: Iris, one input at a time**
- The Iris data: 150 flowers, three species, four measurements. 20 flowers of each species train, the other 30 test. The model computes each species' average and gives a flower the species of the nearest average.
- One input at a time, validation accuracy is 0.76 (sepal length), 0.58 (sepal width), 0.92 (petal length), 0.94 (petal width). The sepal widths overlap badly, and the petal measurements pull the species apart.
- So petal width goes in first.

*Voiceover (recorded, F06, 37.0 s; cues s1 18.08 · s2 34.72):*
> Let's run it on the Iris data: a hundred and fifty flowers from three species, four measurements each. Twenty flowers of each species train the model, and the other thirty test it. The model is the simplest one there is: compute each species' average, and assign a flower to the nearest average. {s1} Using one input at a time, the validation accuracies are 0.76, 0.58, 0.92, and 0.94. You can see why: the sepal widths overlap badly, while the petal measurements pull the species apart. {s2} So petal width goes in first.

*Animation, slide S2-2 · Iris, one input at a time*
- On "Iris" (0.88 s) four horizontal strips set, one per input, labelled with its name and unit. On "hundred" (2.24 s) a caption: *150 flowers · 3 species · 4 measurements*, with the species legend (setosa blue, versicolor gold, virginica lilac).
- On "Twenty" (6.64 s) the 60 training flowers (recurring element 2) drop onto every strip as dots, jittered a little up and down: *20 per species train*. On "thirty" (9.76 s): *30 per species validate*.
- **The device: the nearest-mean classifier drawn on each strip.** On "average," (14.88 s) each strip takes three small triangles below it, the species averages, computed from the training flowers. On "nearest" (16.56 s) a thin cut line drops at each midpoint between neighbouring averages, splitting the strip into three faintly tinted zones.
- s1 (18.08 s): a caption *accuracy on the 90 validation flowers*. Each accuracy sets at its strip's right end with a short bar of that length: "0.76," (21.60 s), "0.58," (23.28 s), "0.92," (24.88 s), "0.94." (26.56 s). On "sepal" (29.84 s) the sepal-width strip's overlap stands out (the other strips dim) where all three colours mix inside each zone. On "petal" (32.08 s) the two petal strips brighten, three clean runs of colour.
- s2 (34.72 s): on "first." (36.56 s) the petal-width strip lifts out of the stack with a small ✓ and the tag *goes in first*.

**S2.3: A second input, then stop**
- Round two keeps petal width and tries each other input: with sepal length 0.87, with sepal width 0.92, with petal length 0.96. Petal length goes in. On the two petal measurements, the species sit in three tidy groups.
- Round three: adding either sepal measurement gives 0.94, which is worse. Stop, with two inputs.
- All four inputs also give 0.94: throwing away half the measurements made the classifier better.

*Voiceover (recorded, F07, 39.4 s; cues s1 21.44 · s2 30.16):*
> Second round. Keep petal width and try adding each of the others. With sepal length, 0.87. With sepal width, 0.92. With petal length, 0.96. Petal length goes in, and in this plot of the two petal measurements, the species sit in three tidy groups. {s1} Third round: adding either sepal measurement gives 0.94, which is worse. So we stop, with two inputs. {s2} And here's the twist: using all four inputs also gives 0.94. Throwing away half the measurements made the classifier better.

*Animation, slide S2-3 · A second input, then stop*
- The petal-width strip from S2.2 stands upright at the left, its 60 dots in species colours. A rounds table sets at the right, *round 2: petal width + …*, and fills one row per word: "length," (5.36 s) *+ sepal length 0.87*, "width," (8.40 s) *+ sepal width 0.92*, then *+ petal length* with 0.96 on "0.96." (12.12 s) and a ✓.
- **The device: a strip opening into a plane.** On "Petal" (14.08 s) a horizontal axis, *petal length*, draws out from the strip's foot. Every dot slides sideways to its petal-length value, so the one-dimensional strip opens into the two-dimensional scatter. On "three" (19.28 s) the species names set beside the three groups.
- s1 (21.44 s): *round 3* rows under round 2. On "either" (22.96 s) *+ sepal length 0.94* and *+ sepal width 0.94*. On "worse." (26.52 s) both dim beside *0.96*, each with a small ✗. On "stop," (28.08 s) a bracket closes round round 2's winner: *stop: two inputs*.
- s2 (30.16 s): on "all" (32.16 s) one more row, *all four inputs 0.94*. On "Throwing" (35.84 s) two bars set side by side, *2 inputs: 0.96* and *4 inputs: 0.94*, and the shorter one belongs to four.

**S2.4: Cheap, greedy, and fickle**
- **Cheap-ish:** going from d inputs to k takes d trainings, then d − 1, and so on: about d² in all, instead of trying all 2ᵈ subsets.
- **Greedy:** it looks one input at a time, so two inputs that are useless alone but powerful together may never get picked. Adding several at a time, or letting it remove inputs it added, helps but costs more training.
- **Fickle:** the answer depends on the classifier, and on a small dataset even on the split. With two other random splits of the same flowers, petal length goes in first (0.98 and 0.99, against 0.97 for petal width). Average over several splits before trusting a choice.

*Voiceover (recorded, F08, 48.8 s; cues s1 16.32 · s2 33.04):*
> Three things to know about this procedure. First, it's cheap-ish. Going from d inputs to k takes d trainings, then d minus one, and so on: about d squared in all, instead of trying all two to the d subsets. {s1} Second, it's greedy. It looks one input at a time, so two inputs that are useless alone but powerful together may never get picked. You can add several at a time, or allow it to remove inputs it added earlier, but each fix costs more training. {s2} And third, the answer depends on the classifier you used, and on a small dataset, even on how you split it. With two other random splits of the same flowers, petal length goes in first instead. Average over several splits before you trust a choice.

*Animation, slide S2-4 · Cheap, greedy, and fickle*
- Three narrow panels, *cheap-ish*, *greedy*, *fickle*. Only the panel being spoken about is lit.
- **Cheap-ish, the device: a triangle of trainings beside a doubling grid.** On "First," (2.64 s) the first panel lights. On "d" (7.76 s) a row of d dots lights, one training each. On "minus" (9.44 s) a row of d − 1 sets under it, and so on, the rows building a triangle. The Iris run is labelled under it: *4 + 3 + 2 = 9 trainings*. On "squared" (11.92 s) the triangle is boxed as half of a d × d square: *about d²*. On "two" (14.16 s) a grid of all 2⁴ = 16 subset chips sets beside it, and a line below gives the scale: *d = 64: 2,080 trainings against 1.8 × 10¹⁹ subsets* (*for example*).
- s1 (16.32 s), *greedy*: two chips, each with a short grey bar. On "useless" (21.80 s) the bars read *alone: no help*. On "together" (23.36 s) the chips lock side by side and their shared bar fills: *together: strong*. On "never" (24.40 s) a dashed arrow passes them by. On "several" (26.32 s) a pair of chips enters together. On "remove" (28.44 s) one chip steps back out. On "costs" (31.20 s) a small tally of trainings under the panel lengthens: *each fix costs more*.
- s2 (33.04 s), *fickle*: on "classifier" (35.20 s) the line *depends on the classifier*. On "split" (39.28 s) a bar of 150 ticks shows one training/validation split. On "two" (40.60 s) two more bars, *split A* and *split B*, reshuffle their ticks. On "petal" (43.20 s) each bar's winner sets beside it: *petal length 0.98* and *petal length 0.99*, with *(petal width 0.97 in both)*. On "Average" (45.80 s): *average over several splits*.

**S2.5: Pause: a pair that only works together**
- Two inputs. The class is gold when both have the same sign and blue when they differ. Either input on its own, along the bottom or the side, shows the colours completely mixed. Together they decide the class perfectly.
- **Question:** will forward selection find this pair?
- **Answer:** no. It scores them one at a time, so neither is ever added. In the first round each input alone does no better than guessing, so adding it doesn't lower the error, and the procedure stops before it ever tries the pair.

*Voiceover (recorded, F09, 35.2 s; cues s1 23.95; gap 4.0 s at 19.96):*
> Here's a dataset with two inputs. The class is gold when both inputs have the same sign, and blue when they differ. Look at either input on its own, along the bottom or the side, and the colours are completely mixed. Together, they decide the class perfectly. Will forward selection find this pair? `<gap 4>` {s1} No. In the first round each input, alone, does no better than guessing, so adding it doesn't lower the error, and the procedure stops before it ever tries the pair.

*Animation, slide S2-5 · Pause: a pair that only works together*
- On "dataset" (0.68 s) the 60 points of the XOR square drop in, uncoloured, on axes x₁ and x₂ from −1 to 1 (*one simulation*). On "gold" (3.44 s) the points whose inputs share a sign turn gold. On "blue" (6.48 s) the rest turn blue.
- **The device: margin rugs.** On "bottom" (10.64 s) every point drops a short tick, in its own colour, onto a rug under the x₁ axis. On "side," (11.36 s) the same happens onto a rug beside the x₂ axis. On "mixed." (13.60 s) both rugs stand out as interleaved gold and blue: *each input alone: mixed*.
- On "Together," (14.56 s) the two zero lines cross the plot. On "perfectly." (16.48 s) the four quadrants tint faintly gold, blue, gold, blue: *together: perfect*. On "Will" (17.68 s) the question card sets at the bottom-left: *Will forward selection find this pair?*
- **Pause:** at 19.96 s the countdown ring (recurring element 5) appears top-right and empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.
- s1 (23.95 s): the answer card sets under the question: *No: it scores them one at a time, so neither is ever added.* On "first" (25.31 s) two single-input bars, x₁ alone and x₂ alone, rise only to a dashed line *chance*. On "guessing," (28.71 s) the line is labelled *no better than guessing*. On "stops" (32.59 s) a slate *stop* rule closes the round. On "pair." (34.47 s) a greyed chip *x₁ + x₂* sits beyond the rule, *never tried*.

**S2.6: When no single input will do**
- Selection has a deeper limit. In a picture of a face, no single pixel tells you whose face it is. The identity is in the pattern across many pixels, and keeping a few pixels throws that pattern away.
- What we want instead are new features, each a weighted mix of many inputs. That's extraction, and the best-known way to do it is principal component analysis.

*Voiceover (recorded, F10, 27.6 s; cues s1 16.48):*
> Selection has a deeper limit. In a picture of a face, no single pixel tells you whose face it is. It's the pattern across many pixels together that carries the identity. Keeping a few pixels and discarding the rest would throw that pattern away. {s1} What we want instead are new features, each a weighted mix of many inputs. That's extraction, and the best-known way to do it is principal component analysis.

*Animation, slide S2-6 · When no single input will do*
- On "picture" (2.72 s) a coarse 24 × 24 grey pixel face sets, drawn from simple shapes and labelled *illustration*.
- **The device: a pinhole card.** On "single" (4.40 s) a black card with one pinhole slides over the picture. Through the hole one grey square shows and nothing else. On "whose" (5.80 s) a small "?" sets beside it.
- On "pattern" (7.60 s) the card lifts away and the whole face is visible again. On "together" (9.24 s) faint lines join the eye, nose and mouth regions: *the pattern carries it*.
- On "Keeping" (11.68 s) the card comes back with six pinholes. Six grey squares show, with no face in them. On "away." (15.44 s): *the pattern is lost*.
- s1 (16.48 s): the card slides off. On "features," (18.32 s) a smooth weight mask (*illustration*), light where weights are positive and dark where negative, lays over the face as a translucent film. On "mix" (20.16 s) the whole masked picture sums into one readout cell beside it: *one new feature: a weighted sum of all the pixels*. On "extraction," (22.56 s) the cell is tagged *extraction*, and on "principal" (25.52 s) *principal component analysis*.

---

## S3. Directions of spread (~3.2 min) *[§6.3, pp. 172–176]*

**S3.1: Project onto a direction**
- In two dimensions: a cloud of points, each with two inputs.
- Pick a direction, a unit vector **w**, and drop every point onto its line. Each point becomes one number, its position along the line: z = **w**ᵀ**x**. Two numbers become one.
- Some directions keep the points spread out: along this one the variance is 2.16. Along the perpendicular it is only 0.23, and the points pile up. PCA picks the direction with the most spread.

*Voiceover (recorded, F11, 39.8 s; cues s1 5.68 · s2 22.00):*
> Here's the idea in two dimensions. A cloud of points, each with two inputs. {s1} Pick a direction, a unit-length vector w, and drop every point onto the line it defines. Each point becomes a single number, z, its position along the line: w transpose x. That's a reduction from two numbers to one. {s2} Some directions keep the points well spread out. Along this one their variance is 2.16. Along the perpendicular direction, it's only 0.23: the points pile up and differences between them vanish. Principal component analysis picks the direction with the most spread.

*Animation, slide S3-1 · Project onto a direction*
- On "cloud" (2.64 s) the cloud (recurring element 1) sets on a plane with axes x₁ and x₂, *one simulation*. On "two" (4.40 s) one point is tagged with its pair of coordinates.
- s1 (5.68 s): on "direction," (6.20 s) a unit arrow **w** springs out from the mean at 31°, its line running across the plot.
- **The device: a photogram.** On "drop" (9.12 s) a strip of photographic paper lays itself along **w**'s line. A thin perpendicular falls from every point, and where each lands the paper darkens one dot. On "single" (13.12 s) one point, its perpendicular and its dot brighten, tagged *z*. On "transpose" (17.44 s) `z = wᵀx` sets beside it. On "one." (21.04 s) the exposed strip lifts off the plot and lies flat below it as a one-dimensional print of 40 dots: *two numbers ⇒ one*.
- s2 (22.00 s): on "spread" (23.76 s) a teal bracket spans the print's dots. On "2.16." (26.56 s) it reads *variance 2.16*. On "perpendicular" (28.56 s) a second strip of paper lies along the 121° line, is exposed the same way, and lifts off as a second print under the first. On "0.23:" (30.56 s) its bracket reads *variance 0.23*. On "pile" (32.80 s) the second print's dots crowd and overlap: *differences vanish*.
- On "most" (38.80 s) the first print is tagged *the most spread*.

**S3.2: Turning the direction**
- Turn the direction all the way round and track the variance of the projected points: it rises and falls smoothly.
- The peak, at about 31°, is the first principal component (variance 2.16).
- The low point (0.23) is exactly 90° away. That's no accident: both directions come from the same matrix.

*Voiceover (recorded, F12, 21.8 s; cues s1 7.60 · s2 12.80):*
> Turn the direction all the way round and track the variance of the projected points. It rises and falls smoothly. {s1} The peak, here at about thirty-one degrees, is the first principal component. {s2} And the low point is exactly ninety degrees away. That's no accident, as we're about to see: both directions come out of the same matrix.

*Animation, slide S3-2 · Turning the direction*
- **The device: a polarising filter.** A round filter in a knurled ring sits at the left, its index line marked in degrees, 0° to 180°. At the right is an empty plot, Var(z) against the angle of **w**.
- On "Turn" (0.00 s) the ring starts to rotate, and its index sweeps from 0° to 180° by "smoothly." (6.60 s). As it turns, the curve of variance draws on in step (`evolvePath`), computed from the cloud: 1.66 at 0°, up to 2.16, down to 0.23, back to 1.66 at 180°. The filter's glass brightens and darkens with the variance, so the brightest filter is the most spread.
- s1 (7.60 s): the ring turns back to the peak, its glass at its brightest, and a gold marker sets on the curve's top. On "thirty-one" (9.20 s): *31°, variance 2.16*. On "first" (10.96 s): *first principal component*.
- s2 (12.80 s): on "low" (13.04 s) the ring turns to the trough, its glass at its darkest, and a rose marker sets there: *121°, variance 0.23*. On "ninety" (14.48 s) a teal bracket joins the two markers: *90°*.
- On "same" (20.76 s) both directions lift off the plot as a gold arrow and a rose arrow at right angles, under a small lilac Σ: *both from one matrix*.

**S3.3: The answer is an eigenvector**
- With covariance matrix Σ, the variance of z is `wᵀΣw`.
- Maximise it, keeping **w** unit length (or stretching **w** would make the variance as big as we like): add the constraint with a Lagrange multiplier α. `maximise wᵀΣw − α(wᵀw − 1)`.
- Set the derivative to zero: `2Σw − 2αw = 0 ⇒ Σw = αw`. So **w** is an eigenvector of the covariance matrix.
- Multiply by **w**ᵀ: `wᵀΣw = α wᵀw = α`. The variance is the eigenvalue, so take the eigenvector with the largest eigenvalue: the first principal component.

*Voiceover (recorded, F13, 46.4 s; cues s1 8.64 · s2 21.04 · s3 32.40):*
> Now the algebra. If the inputs have covariance matrix sigma, the variance of z is w transpose sigma w. {s1} We want that as large as possible, but w has to stay unit length, or we could make the variance as big as we like just by stretching w. So add the constraint with a Lagrange multiplier, alpha. {s2} Take the derivative with respect to w and set it to zero, and you get sigma w equals alpha w. That says w must be an eigenvector of the covariance matrix. {s3} Which one? Multiply through by w transpose: the variance equals alpha, the eigenvalue. So to get the most variance, take the eigenvector with the largest eigenvalue. That's the first principal component.

*Animation, slide S3-3 · The answer is an eigenvector*
- A formula column sets at the right, one line per step. On "sigma," (3.84 s) the cloud's covariance appears as a lilac matrix, Σ = [1.66 0.85; 0.85 0.73]. On "transpose" (6.56 s) `Var(z) = wᵀΣw` sets above it.
- s1 (8.64 s): at the left, a unit circle round the origin with **w** on it. On "unit" (12.24 s) the circle is labelled *‖w‖ = 1*. On "stretching" (15.84 s) **w** stretches to twice its length, off the circle, and the readout `wᵀΣw` jumps from 2.16 to 8.65: *stretch w, and the variance grows without limit*. **w** springs back. On "Lagrange" (18.80 s) `maximise wᵀΣw − α(wᵀw − 1)` sets, the *α* tagged *Lagrange multiplier*.
- s2 (21.04 s): on "derivative" (21.36 s) `2Σw − 2αw = 0 ⇒ Σw = αw` sets.
- **The device: a ring of unit arrows and their images under Σ.** On "sigma" (25.36 s) twelve unit arrows sit round the circle, and beside each a faint arrow for Σ times it. Most images are turned off their own line. On "eigenvector" (29.76 s) the two arrows whose images stay on their own line, at 31° and 121°, light gold and rose. Every other arrow fades: *Σ only stretches these*.
- s3 (32.40 s): on "Multiply" (33.44 s) `wᵀΣw = α wᵀw = α` sets. On "variance" (36.16 s) the gold image's length is labelled *α = 2.16 = the variance*, and the rose one *0.23*. On "largest" (42.56 s) the gold arrow takes the tag *largest eigenvalue*, and on "first" (44.80 s) the banner *first principal component*.

**S3.4: The second component**
- For a second dimension, take the next most spread-out direction: unit length, and at right angles to the first, so the two new numbers don't repeat each other.
- The same Lagrange trick with one more multiplier for the right angle: that multiplier comes out zero, and again Σw = αw. The second component is the eigenvector with the second largest eigenvalue.
- And so on down the list. The covariance matrix is symmetric, so its eigenvectors are at right angles and the projected values are uncorrelated. If the matrix is singular, some eigenvalues are zero, and those directions carry no spread at all.

*Voiceover (recorded, F14, 42.4 s; cues s1 10.08 · s2 26.72):*
> For a second dimension, we want the next most spread-out direction, still unit length, and at right angles to the first, so the two new numbers don't repeat each other. {s1} Do the same Lagrange trick with one more multiplier for the right angle. That extra multiplier turns out to be zero, and you land on the same equation: sigma w equals alpha w. So the second component is the eigenvector with the second largest eigenvalue. {s2} And so on down the list. Because the covariance matrix is symmetric, its eigenvectors are at right angles, and the projected values are uncorrelated. If the matrix is singular, some eigenvalues are zero, and those directions carry no spread at all.

*Animation, slide S3-4 · The second component*
- The cloud (recurring element 1) with **w₁** in gold. On "second" (0.32 s) a dashed rose arrow begins to turn about the mean. On "right" (5.76 s) it locks at 90° to **w₁**, and a small right-angle mark sets at the corner. On "repeat" (8.80 s): *the new numbers don't repeat each other*.
- s1 (10.08 s): the constraint lines set in the formula column: maximise `w₂ᵀΣw₂` with `w₂ᵀw₂ = 1` and `w₂ᵀw₁ = 0`. On "extra" (14.64 s) the second multiplier, β, sets with its term. On "zero," (16.48 s) *β = 0* and its term fades out. On "sigma" (19.20 s) `Σw₂ = αw₂` sets. On "second" (24.72 s): *second largest eigenvalue: 0.23*.
- s2 (26.72 s): the lilac matrix Σ = [1.66 0.85; 0.85 0.73] stands alone, its four entries now also tiles shaded by value.
- **`mirror`, the video's only one.** On "symmetric," (30.48 s) the tile matrix turns 45° onto its corner, so its main diagonal stands upright. The mirror reflects its left half across that diagonal onto its right. The reflected 0.85 tile lands exactly on its twin, and the image doesn't change: *Σ = Σᵀ*. The effect runs about 2 s. On "right" (32.76 s) the matrix turns back, and the cloud's two arrows redraw with their right-angle mark.
- On "uncorrelated." (35.04 s) a small inset scatter of (z₁, z₂) sets flat, with no tilt. On "singular," (37.28 s) a second inset holds a cloud squashed onto a line (*illustration*). On "zero," (39.28 s) its perpendicular axis is labelled *eigenvalue 0*. On "spread" (41.44 s) its points' projections onto that axis close up into a single dot.

**S3.5: Centre, then rotate**
- PCA is two moves. First subtract the sample mean, so the cloud is centred on the origin. Then rotate the axes onto the eigenvectors of the covariance matrix:
  ```
  z = Wᵀ(x − m)        columns of W: the leading eigenvectors
  ```
- In the new axes the variances are exactly the eigenvalues, 2.16 and 0.23, and the new coordinates are uncorrelated.
- If the second variance is small enough to ignore, keep only z₁: two dimensions become one, losing only the little spread along z₂.

*Voiceover (recorded, F15, 42.1 s; cues s1 3.84 · s2 8.56 · s3 32.16):*
> Put together, P-C-A is two moves. {s1} First, subtract the sample mean, so the cloud is centred on the origin. {s2} Then rotate the axes to line up with the eigenvectors of the covariance matrix. In matrix form, z equals W transpose times x minus m, where the columns of W are the leading eigenvectors. In the new axes, the variances are exactly the eigenvalues, 2.16 and 0.23, and the new coordinates are uncorrelated. {s3} Now if the second variance is small enough to ignore, keep only z one. Two dimensions became one, and you lost only the little spread along z two.

*Animation, slide S3-5 · Centre, then rotate*
- **The device: a photo straightened, then cropped to a panorama.** The cloud (recurring element 1) sits in its original axes inside a photo frame with a thin centre cross.
- s1 (3.84 s): on "subtract" (4.56 s) the mean **m** is marked with a small ×. On "centred" (6.96 s) the cloud slides until **m** sits on the centre cross, leaving a faint ghost where it was.
- s2 (8.56 s): on "rotate" (8.96 s) a straightening grid lays over the frame, like a photo editor's level tool. On "eigenvectors" (10.88 s) the grid's lines turn to 31° onto the gold z₁ and rose z₂ axes. Then the whole picture turns back by 31°, so z₁ lies level, as a tilted horizon is straightened. On "W" (15.84 s) `z = Wᵀ(x − m)` sets above. On "columns" (19.20 s) **W** opens into its two columns, (0.86, 0.51) and (−0.51, 0.86), each coloured like its axis.
- On "2.16" (26.48 s) a teal bracket along z₁ reads *variance 2.16*, and on "0.23," (27.88 s) a short one along z₂ reads *0.23*. On "uncorrelated." (30.72 s): *covariance 0*.
- s3 (32.16 s): on "keep" (35.20 s) black letterbox bars slide in from top and bottom until only a thin panoramic strip round z₁ is left. The points settle onto the z₁ line: *keep z₁*. On "lost" (39.48 s) the short vertical offsets each point gave up show for a moment as thin rose ticks: *lost: the spread along z₂, 0.23*.

---

## S4. How many to keep (~2.9 min) *[§6.3, pp. 177–179]*

**S4.1: Proportion of variance**
- Each eigenvalue is the variance along its direction, so the share of the total variance kept by the first k components is
  ```
  (λ₁ + … + λₖ) / (λ₁ + … + λ_d)
  ```
- The four Iris measurements, each scaled to unit variance: eigenvalues 2.92, 0.91, 0.15, 0.02. The first component explains 73 %, the first two 96 %.
- It works because the inputs are strongly correlated. If they were uncorrelated, every eigenvalue would be about the same size and PCA would buy nothing.

*Voiceover (recorded, F16, 45.0 s; cues s1 13.76 · s2 32.00):*
> How many components should you keep? Each eigenvalue is the variance along its direction, so the share of the total variance kept by the first k components is the sum of their eigenvalues over the sum of all of them. {s1} For the four Iris measurements, each scaled to unit variance, the eigenvalues are 2.92, 0.91, 0.15, and 0.02. The first component alone explains 73 percent; the first two, 96 percent. {s2} That works because the inputs are strongly correlated, so a few directions carry almost everything. If the inputs were uncorrelated, every eigenvalue would be about the same size, and P-C-A would buy you nothing.

*Animation, slide S4-1 · Proportion of variance*
- On "eigenvalue" (2.80 s) the proportion formula sets at the top, its `λ_d` with a real subscript d. On "first" (8.56 s) the numerator lights. On "all" (12.64 s) the denominator lights.
- s1 (13.76 s): the eigenvalue bars (recurring element 4) rise one by one as they are read: "2.92," (18.84 s), "0.91," (20.36 s), "0.15," (21.92 s), "0.02." (23.80 s).
- **The device: a focal-plane shutter.** On "first" (25.88 s) the four bars tip over and lie end to end as one horizontal strip of length 4, *total variance*, and a dark shutter curtain slides across to cover it. On "explains" (27.04 s) the curtain slides open across the first bar's width only, and on "73" (27.60 s) the uncovered share reads *73 %*. On "two," (29.84 s) it opens across the second bar, and on "96" (30.40 s) the share reads *96 %*.
- s2 (32.00 s): on "correlated," (34.08 s) the caption *correlated inputs: a few big eigenvalues*. On "uncorrelated," (38.88 s) a second strip sets below with four equal segments of 1, *illustration: uncorrelated inputs*. On "nothing." (44.24 s) its shutter opens one segment, *first component: 25 %*.

**S4.2: Pause: how many for 90 percent?**
- Eigenvalues 2.92, 0.91, 0.15, 0.02, out of a total of 4.
- **Question:** how many components keep at least 90 % of the variance?
- **Answer:** two. The first gives 73 %, not enough; the second takes it to 96 %.

*Voiceover (recorded, F17, 27.5 s; cues s1 19.38; gap 4.0 s at 15.39):*
> Your turn. With eigenvalues 2.92, 0.91, 0.15, and 0.02, out of a total of four, how many components do you need to keep at least ninety percent of the variance? `<gap 4>` {s1} Two. The first gives 73 percent, which isn't enough. Adding the second takes it to 96 percent.

*Animation, slide S4-2 · Pause: how many for 90 percent?*
- The eigenvalue bars (recurring element 4) set small at the bottom-left, each lighting as it is read: "2.92," (2.40 s), "0.91," (3.92 s), "0.15," (5.68 s), "0.02," (7.60 s). On "total" (9.68 s): *total 4*.
- **The device: a target line the cumulative column must clear.** On "ninety" (13.52 s) an empty upright column, 0–100 %, sets at the centre, with a dashed gold target line across it at 90 %. The question card sets at the bottom: *How many components keep at least 90 %?*
- **Pause:** at 15.39 s the countdown ring appears top-right and empties over 4.0 s. Nothing else moves.
- s1 (19.38 s): the answer *Two* sets. On "first" (20.62 s) the column fills with the first eigenvalue's share to 73 %, short of the line. On "enough." (23.22 s) the line stays dashed: *not enough*. On "second" (24.94 s) the second share stacks on, and on "96" (25.86 s) the column stands at 96 %, through the line, which turns solid, with a ✓: *Two: 73 % → 96 %*.

**S4.3: Sixty-four pixels**
- A bigger example: about 1,800 handwritten digits (1,797), 64 pixels each. Each bar shows the share of variance one eigenvector explains, in order. They fall fast, because neighbouring pixels are strongly correlated.
- The gold cumulative curve passes 90 % at 21 components (90.3 %; 20 give 89.4 %): 64 numbers can shrink to 21 with only a tenth of the variance lost.
- This plot is a **scree graph**. Another way to pick k is the **elbow**, where another component stops buying much.

*Voiceover (recorded, F18, 35.6 s; cues s1 15.84 · s2 26.64):*
> Here's a bigger example: about eighteen hundred handwritten digits, each sixty-four pixels. The bars show how much of the variance each eigenvector explains, in order. They fall fast, because neighbouring pixels are strongly correlated. {s1} The gold curve adds them up. It passes ninety percent at twenty-one components, so sixty-four numbers can shrink to twenty-one with only a tenth of the variance lost. {s2} A plot like this is called a scree graph. Another way to pick k is to look for the elbow, where adding another component stops buying much.

*Animation, slide S4-3 · Sixty-four pixels*
- On "eighteen" (2.24 s) a caption with a small copy of the handwritten three (recurring element 3): *1,797 digits · 64 pixels each*.
- On "bars" (6.96 s) the first 40 eigenvalue shares grow as bars, left to right: 14.9 %, 13.6 %, 11.8 %, 8.4 % … down to 0.2 %. On "fall" (11.92 s) a thin teal trace runs along their tops. On "neighbouring" (13.20 s) two neighbouring cells of the small three light together: *neighbours move together*.
- s1 (15.84 s): on "gold" (16.00 s) the cumulative curve draws on over the bars (`evolvePath`). On "ninety" (18.48 s) a 90 % line crosses the plot. On "twenty-one" (19.60 s) the crossing is marked at k = 21: *90.3 %* (with *20: 89.4 %* in small type beside it). On "shrink" (22.80 s): *64 ⇒ 21*. On "tenth" (24.64 s) the gap above the curve at k = 21 is bracketed: *about a tenth lost*.
- s2 (26.64 s): on "scree" (28.32 s) the plot is labelled *scree graph*.
- **`linear-progressive-blur`, the video's only one.** On "elbow," (31.92 s) the focus stays sharp over the first bars, and from the elbow (around k = 5–10) rightward the bars grow progressively softer, like a tilt-shift lens. The tail past the elbow is the part that adds little. On "stops" (34.24 s) a small bend mark sets at the elbow: *the elbow*. The blur eases off over the last half-second of the scene.

**S4.4: Pause: the average-eigenvalue rule**
- Another rule of thumb: keep only components whose eigenvalue is above the average eigenvalue. The eigenvalues add up to the total variance of the inputs, so this keeps directions with more spread than an average input.
- **Question:** for the four standardised Iris measurements, how many components does it keep?
- **Answer:** one. Each standardised input has variance 1, so the total is 4 and the average eigenvalue is exactly 1. Only the first, 2.92, is above it: a stricter answer than the 90 % rule.

*Voiceover (recorded, F19, 39.9 s; cues s1 23.33; gap 4.0 s at 19.33):*
> Another rule of thumb: keep only components whose eigenvalue is above the average eigenvalue. The eigenvalues add up to the total variance of the inputs, so this keeps directions with more spread than an average input. For the four standardised Iris measurements, how many components does it keep? `<gap 4>` {s1} Just one. Each standardised input has variance one, so the total is four and the average eigenvalue is exactly one. Only the first eigenvalue, 2.92, is above it. A stricter answer than the ninety percent rule gave.

*Animation, slide S4-4 · Pause: the average-eigenvalue rule*
- On "Another" (0.00 s) the rule card sets: *keep components whose eigenvalue is above the average*.
- **The device: stack to the trace, then cut into equal shares.** On "add" (7.76 s) the four eigenvalue bars (recurring element 4) stack end on end into one column, *the eigenvalues add up to the total variance*. The column then unstacks back into four bars, with no height printed on it yet.
- On "standardised" (15.44 s): *standardised Iris, d = 4*. On "how" (17.44 s) the question card sets at the bottom: *How many does the rule keep?*
- **Pause:** at 19.33 s the countdown ring appears top-right and empties over 4.0 s. Nothing else moves.
- s1 (23.33 s): the answer *Just one* sets. On "variance" (26.45 s) four input chips each read *variance 1*. On "four" (28.69 s) the stacked column returns, marked *trace = 4*. On "average" (29.65 s) it divides into four equal slabs of 1. On "exactly" (31.01 s) a gold line at height 1 runs across the four bars. On "first" (33.01 s) only the 2.92 bar stands above the line, with a ✓. On "stricter" (36.93 s) a side note: *90 % rule: two · average rule: one*.

**S4.5: Digits in two dimensions**
- Two components keep only about 29 % (28.5 %) of the digits' variance, but that's enough to see structure: 160 digits, each placed by its first two principal components and drawn as its own label.
- Zeros gather in one region and fours in another, while threes and nines overlap. No pair of original pixels would give a picture this informative.
- PCA never looked at the labels. It only looked for spread.

*Voiceover (recorded, F20, 28.9 s; cues s1 14.16):*
> Two components only keep about twenty-nine percent of the digits' variance, but that's already enough to see structure. Here are a hundred and sixty digits, each placed by its first two principal components and drawn as its own label. {s1} Zeros gather in one region, fours in another, while threes and nines overlap. No pair of the original pixels would give a picture this informative. And remember, P-C-A never looked at the labels. It only looked for spread.

*Animation, slide S4-5 · Digits in two dimensions*
- On "twenty-nine" (1.76 s) a caption: *two components: 28.5 % of the variance*.
- **The device: a contact sheet becoming a map.** On "hundred" (7.60 s) a contact sheet of 160 small 8 × 8 thumbnails, 10 rows of 16, sets on the ground. On "placed" (9.52 s) the thumbnails lift off the sheet in a quick stagger and fly to their places on axes *PC 1* and *PC 2*. On "label." (13.12 s) each thumbnail turns into its digit, written in its class colour.
- s1 (14.16 s): on "Zeros" (14.16 s) everything but the zeros dims, and the zeros' region stands out. On "fours" (16.08 s) the fours. On "threes" (17.56 s) the threes and nines together, overlapping. On "No" (19.76 s) all digits return, with the caption *better than any pair of raw pixels*.
- **`duotone`, the video's only one.** On "never" (25.52 s) the whole scatter prints in two tones, ink and paper, with every class colour gone: *what P-C-A saw: positions only, no labels*. It holds through "spread." (28.16 s) to the end of the scene.

---

## S5. Cautions and reconstruction (~1.5 min) *[§6.3, pp. 177–181]*

**S5.1: Units and outliers**
- PCA chases variance, so it cares about units. On raw Iris, petal length has by far the biggest variance (0.69, 0.19, 3.12, 0.58 cm²), and the first component carries 92 % and is mostly petal length (loadings 0.36, −0.08, 0.86, 0.36).
- When inputs are on different scales, standardise them first (mean 0, variance 1), or equivalently use the correlation matrix. Then correlations, not units, decide the directions: the first component carries 73 %.
- A few points far from the rest have a big effect on variance and can drag the principal directions toward themselves: one outlier turns the cloud's axis from 31° to 41°. Find and remove outliers first, for instance by their distance from the centre.

*Voiceover (recorded, F21, 47.0 s; cues s1 16.56 · s2 32.64):*
> Two cautions. P-C-A chases variance, so it cares about units. On the raw Iris measurements, petal length has by far the biggest variance, and the first component, carrying ninety-two percent, is mostly just petal length. {s1} When inputs are on different scales, standardise them first, to mean zero and variance one, or equivalently use the correlation matrix instead of the covariance matrix. Then the correlations decide the directions, not the units. {s2} Second, a few points far from the rest have a big effect on variance, so they can drag the principal directions toward themselves. It's worth finding and removing such outliers first, for instance by their distance from the centre.

*Animation, slide S5-1 · Units and outliers*
- **The device: inputs as exposures.** On "units." (5.20 s) four square patches set in a row, one per raw Iris input, each as bright as its variance. On "raw" (6.56 s) their values set under them: *0.69 · 0.19 · 3.12 · 0.58 cm²*. On "petal" (8.20 s) the petal-length patch is blown out nearly white, and sepal width sits almost black.
- On "ninety-two" (12.72 s) a gold bar: *first component: 92 %*. On "mostly" (14.36 s) its loadings set beneath, *0.36, −0.08, 0.86, 0.36*, with 0.86 lit: *mostly petal length*.
- s1 (16.56 s) **`shadows-highlights`, the video's only one.** On "standardise" (18.80 s) the row's shadows lift and its highlights pull down, over about 2.5 s, until all four patches sit at one even mid-grey. Their values reset to *1 · 1 · 1 · 1*: *standardised: every input exposed alike*. On "correlation" (24.72 s) the caption *or use the correlation matrix*. On "correlations" (28.64 s) the gold bar shortens to *first component: 73 %*.
- s2 (32.64 s): at the right, the cloud (recurring element 1, scaled by 0.8) with its principal axis at 31°, solid gold. On "far" (34.32 s) one rose outlier drops in far above, at (1.2, 4.2). On "drag" (38.08 s) the axis swings toward it, to 41°, now dashed rose, and a small teal arc between the old and new lines reads *10°*.
- On "removing" (42.28 s) the outlier fades and the axis swings back to 31°. On "distance" (45.60 s) a faint circle round the centre marks *far from the centre*.

**S5.2: Going back: reconstruction**
- **W** has orthonormal columns (**W**ᵀ**W** = **I**), so you can go back: multiply the new coordinates by **W** and add the mean, x̂ = **W**z + **m**.
- One handwritten three rebuilt from 1, 2, 5, 10 and 21 components, and from all 64. With one or two it's a blur, by ten it's clearly a three, and 21 is close to the original. Squared error for this three: 780, 760, 561, 254, 119, 0.
- Among all projections onto k orthonormal directions, PCA's has the smallest total squared reconstruction error, and that error is set by the eigenvalues dropped: total error = (N − 1) × (sum of the dropped eigenvalues).

*Voiceover (recorded, F22, 42.0 s; cues s1 27.12):*
> Because W has orthonormal columns, you can also go back. Multiply the new coordinates by W and add the mean, and you get a reconstruction of the original input. Here's one handwritten three, rebuilt from one, two, five, ten, and twenty-one components, and from all sixty-four. With one or two it's a blur, by ten it's clearly a three, and twenty-one is close to the original. {s1} Among all projections onto k orthonormal directions, P-C-A's gives the smallest total squared reconstruction error. And the size of that error is set by the eigenvalues you dropped: throw away little variance, and you lose little of the data.

*Animation, slide S5-2 · Going back: reconstruction*
- On "back." (3.44 s) `x̂ = Wz + m` sets, with `WᵀW = I` beside it in small type. On "Multiply" (4.32 s) the `Wz` part lights. On "mean," (7.28 s) the `+ m` part lights.
- **The device: a darkroom test strip.** On "Here's" (11.44 s) a sheet of photo paper lies under an enlarger's beam, its whole face covered by a black masking card. The card steps right, uncovering one print of the three (recurring element 3) per word, each rebuilt from more components: "one," (14.24 s) *k = 1*, "two," (14.88 s) *k = 2*, "five," (15.48 s) *k = 5*, "ten," (15.96 s) *k = 10*, "twenty-one" (16.48 s) *k = 21*, "sixty-four." (18.96 s) *k = 64*. The original sits at the left edge for comparison.
- On "blur," (21.28 s) the k = 1 and k = 2 prints are bracketed *a blur*. On "clearly" (23.24 s) the k = 10 print is bracketed *clearly a three*. On "close" (25.44 s) a thin line joins the k = 21 print to the original: *close*.
- s1 (27.12 s): on "smallest" (32.00 s) a short rose bar sets under each print, sized to its squared error: *780 · 760 · 561 · 254 · 119 · 0*. On "eigenvalues" (36.84 s) the caption *total error = (N − 1) × (sum of the dropped eigenvalues)*. On "little" (39.24 s) the k = 21 bar is picked out: *little variance dropped, little lost*.

---

## S6. Outro (~0.6 min)

**S6.1: Keep the spread**
- Two ways to keep fewer inputs. **Select** a subset, greedily, judged on validation data: you keep real measurements, but you can miss inputs that only work together.
- Or **extract** new ones with PCA: centre the data, rotate onto the eigenvectors of the covariance matrix, and keep the directions with the largest eigenvalues, the ones with the most spread.
- The core idea: keep the spread.

*Voiceover (recorded, F23, 38.5 s; cues s1 24.80 · s2 34.88):*
> So, two ways to keep fewer inputs. Select a subset, greedily, judged on validation data: you keep real measurements, but you can miss inputs that only work together. Or extract new ones with P-C-A: centre the data, rotate onto the eigenvectors of the covariance matrix, and keep the directions with the largest eigenvalues, the ones with the most spread. {s1} The same eigenvector machinery reaches further than this: it can build a map when all you have is a table of distances, and it can look for hidden causes behind the inputs. {s2} But the core idea stays the same. Keep the spread.

*Animation, slide S6-1 · Keep the spread*
- Two cards. On "Select" (3.12 s) the left card shows, as a callback to S1.2, the barn doors closing on two of four columns. Its lines set as they are said: "validation" (5.92 s) *judged on validation data*, "real" (7.76 s) *keeps real measurements*, "miss" (9.28 s) *can miss inputs that only work together*, with a tiny gold-and-blue quadrant icon from S2.5.
- On "extract" (12.40 s) the right card takes the cloud (recurring element 1). As a callback to S3.5: on "centre" (15.04 s) the cloud slides onto the centre cross, and on "rotate" (16.24 s) the frame straightens onto z₁. On "largest" (20.96 s) only the gold z₁ axis remains, and on "spread." (23.76 s) a teal bracket spans the cloud along it.
- s1 (24.80 s): the screen promises nothing beyond this video. On "machinery" (25.96 s) one quiet line sets under the extract card, *Σw = αw: the eigenvector machinery*. Then nothing moves until s2.
- s2 (34.88 s), **the device: the spread becomes the title's rule.** On "core" (35.24 s) both cards fade. The teal bracket of spread stays and stretches across the screen into a long horizontal rule. On "Keep" (37.28 s) the title *Keep the Spread* sets on top of it.

---

## Appendix A: Facts and corrections

**Corrections from the chapter outline that bear on this video** (`products/fewer-dimensions/OUTLINE.md`, "Corrections"):
1. **Iris accuracy (§6.2).** Recomputed with the first 20 flowers of each species for training. Single-feature accuracies 0.76, **0.58** (52/90, printed in the source as 0.57), 0.92, 0.94. Pairs with petal width: 0.87, 0.92, 0.96. Triples: 0.94, 0.94. All four: 0.94. The screen shows 0.58, as recorded.
2. **Digits (§6.3).** The full Optdigits set is not on hand. On the 1,797-image 8 × 8 set, 20 components explain 89.4 % and 21 reach 90.3 %, which agrees with the source's "about twenty". The screen shows the recomputed numbers (S4.3).
3. **Back-projection (§6.3).** The source writes "**W** is an orthogonal matrix such that **WW**ᵀ = **I**". With k < d, **W** is d × k with orthonormal columns: **W**ᵀ**W** = **I**, while **WW**ᵀ is the projection onto the kept subspace (≠ **I**). The screen shows **W**ᵀ**W** = **I** (S5.2), matching the voice's "orthonormal columns".
4. **Citation slip, not voiced or shown:** "Kohavi and John 2007" is 1997.

**Computed numbers on screen** (from the storyboard's DATA block, rechecked for this outline):
5. **The cloud:** N = 40, mean (0.20, 0.10). Sample covariance (divided by N − 1) [1.657 0.849; 0.849 0.733], shown as [1.66 0.85; 0.85 0.73]. Eigenvalues 2.163 and 0.229, eigenvectors (0.860, 0.511) at 30.7° and (−0.511, 0.860) at 120.7°. The variance curve over 0°–180° runs 1.659 → 2.163 (≈ 31°) → 0.229 (≈ 121°) → 1.659. Stretching **w** to length 2 multiplies wᵀΣw by 4: 8.65 (S3.3).
6. **Iris, standardised:** eigenvalues 2.918, 0.914, 0.147, 0.021 (sum 4.000). Cumulative 73.0 %, 95.8 %, 99.5 %, 100 %, shown as 73 % and 96 %. Average eigenvalue 1; only 2.92 exceeds it. **Raw:** variances 0.686, 0.190, 3.116, 0.581 cm² (sum 4.573); eigenvalues 4.228, 0.243, 0.078, 0.024, so the first carries 92.46 %, shown as 92 % to match the voice. First two raw loadings: (0.36, −0.08, 0.86, 0.36) and (0.66, 0.73, −0.17, −0.08).
7. **Other Iris splits (S2.4):** two other random splits pick petal length first, 0.98 and 0.99, against 0.97 for petal width in both. **Cost:** the Iris run trained 4 + 3 + 2 = 9 models. For d = 64, a full forward pass is 64·65/2 = 2,080 trainings against 2⁶⁴ ≈ 1.8 × 10¹⁹ subsets (computed for this outline, labelled *for example*).
8. **Digits:** shares of the first eigenvalues 14.9 %, 13.6 %, 11.8 %, 8.4 %, 5.8 % … (first 40 in DATA). Two components 28.5 % ("about twenty-nine percent" in the voice). The 160 plotted digits and their PC coordinates are `digPC`. **Reconstruction errors** for the one three: 780, 760, 561, 254, 119, 0, computed on the unclipped reconstructions. The stored images (`digRec`) are clipped at 0 for display, which is why recomputing from them gives slightly smaller values (781, 758, 555, 246, 111). Show the unclipped numbers.
9. **XOR square:** 60 points, 21 gold and 39 blue, *one simulation*. **Outlier:** the cloud scaled by 0.8, plus one point at (1.2, 4.2); the principal axis turns from 30.7° to 40.8°, shown as 31° → 41° and *10°*.

**Drawn here, not in the source, and labelled on screen:** the flower drawing (S0.1), the error bars of the selection loop and its training/validation plot (S2.1, *illustration* / *for example*), the pixel face and its weight mask (S2.6), the squashed cloud (S3.4), the equal-eigenvalue strip (S4.1), the d = 64 cost line (S2.4). The photographic props (film strip, instant photos, barn doors, pinhole card, photographic paper, polarising filter, level grid, letterbox, shutter curtain, contact sheet, enlarger and masking card) are presentation, not data. None of them carries a number that isn't computed.

**Data sources:** Iris (the standard 150 flowers, as in scikit-learn); the 8 × 8 digits (1,797 images, scikit-learn's `load_digits`); synthetic cloud, XOR square and outlier from the storyboard DATA block. No scratch data script for this part is in the repo; the DATA block in `part1/storyboard/frames.js` is the record.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt` and `tools/gen-narr.mjs` `SPOKEN`:

| On screen | Recorded as |
|---|---|
| PCA | "P-C-A" (F15, F16, F20, F21, F22, F23); "principal component analysis" in full in F10, F11 |
| Σ | "sigma" |
| α, β | "alpha"; β is never named ("one more multiplier") |
| wᵀx, wᵀΣw | "w transpose x", "w transpose sigma w" |
| z = Wᵀ(x − m) | "z equals W transpose times x minus m" |
| z₁, z₂ | "z one", "z two" |
| 2ᵈ | "two to the d" |
| d², k, d | "d squared", "k", "d" |
| 0.76, 2.16, 73 % | read as written: "0.76", "2.16", "73 percent" |
| 90 % | "ninety percent" |
| 31°, 90° | "thirty-one degrees", "ninety degrees" |
| scree | "scree" |
| Lagrange | "Lagrange" |

## Appendix C: Build plan

A Remotion project in `products/fewer-dimensions/part1/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/` (`src/kit.tsx`, `chrome.tsx`, `fx.tsx`, `lib.tsx`, `Board.tsx`, `timeline.mjs`, `tools/`, the Remotion config and `package.json`), not its scenes or `verus.tsx`. **Swap the palette** to this series' (`part1/deck/lib/draw.js`): ground #16181d, ink #ebe7e0, dim #8b919c, blue #6aa9ff, gold #ffbf5e, teal #5fd3e0, lilac #b39dff, rose #ff6b6b, green #5fd99a, slate #9aa3b5, hairline #343a46, plus the ten digit-class colours. Add the subscript helper used by parts 3–4 of this chapter. Write a `motifs.tsx` for the recurring elements: the cloud, the Iris strips and scatter, the handwritten three (8 × 8 cells from `digX`, reconstructions from `digRec`), the eigenvalue bars, and the countdown ring (gold, top-right).
2. **Data.** Load the storyboard's DATA block (`frames.js`, the same Proxy loader as the brief) into `src/data.json`. Every plot is drawn from it, not from hand-typed values. For S4.5's contact sheet: recompute PCA on scikit-learn's 1,797 digits and match the 160 `digPC` rows by their rounded (PC1, PC2) to recover each one's 8 × 8 image. If the match is not unique, show the numerals on the contact sheet instead of thumbnails, and note it.
3. **Audio.** Copy `part1/deck/audio/F01.mp3 … F23.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 23 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F23`. Scene length is the audio duration plus a 0.3 s tail, with about 0.6 s from the end of one voice to the start of the next and no end holds. Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'12.4s'`, the word's start as quoted in this outline). A helper `at('variance', 25.88)` finds the nearest matching word in `words` and asserts it is within 0.35 s.
5. **Pauses.** F09, F17 and F19 each have one 4.0 s gap, at 19.96, 15.39 and 19.33 s. The countdown ring runs exactly over the gap, and every other element in those scenes is frozen for its duration. Nothing else sits top-right while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `iris-wipe` (S0-2), `mirror` (S3-4), `linear-progressive-blur` (S4-3), `duotone` (S4-5), `shadows-highlights` (S5-1). **Parameters are unchecked.** A glance at the `.d.ts` files (in `products/convenience-first/video/node_modules/@remotion/effects/dist/`) found:
   - `iris-wipe`: `center`, `points` (3–64), `outerRadius`, `innerRadius`, `useInnerRadius`, `rotation`, `feather`. Animate `outerRadius` from 0 to past the screen's corner; try `points` ≈ 8 for blades.
   - `mirror`: `direction` (`'horizontal' | 'vertical'` only), `position`, `invert`. It cannot mirror across a diagonal, so S3-4 turns the tile matrix 45° inside the canvas first. Mirror only the tiles, not the numbers, which would read backwards.
   - `linear-progressive-blur`: `start`, `end` (UV), `startBlur`, `endBlur`. Set `start` at the elbow's x and `end` at the right edge.
   - `duotone`: `darkColor`, `lightColor`, `threshold`. Use the ground and the ink, and check that the dimmest digit colours still print.
   - `shadows-highlights`: `shadows`, `highlights` only. It compresses tones but won't make four patches equal. Use it for the look of the change, and draw the final equal mid-grey patches as plain DOM, cross-faded under it.
   
   Test each on a full-size still before building its scene.
7. **One transition:** a plain `fade()` from `@remotion/transitions` between S2 and S3 (F10 → F11). Place each scene's audio inside its own sequence so the overlap can't shift it (REMOTION_GUIDE §12).
8. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline. Then a review pass for the restraint rules: one moving idea, nothing moving in silence or during a gap, top-right clear under the ring, subscripts rendered as subscripts, no ½ or ⟹. Then render to `out/keep-the-spread.mp4` (1920×1080). Expected length about 14:18.
9. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build deviations (storyboard build, 2026-12-09).** Data: `video/tools/extra.py` + `video/tools/data.mjs` write `video/src/data.json` (the DATA block plus the extras below); `video/tools/keycheck.mjs` checks every word key against the recording.
- **Transition.** No `@remotion/transitions` fade between S2 and S3: the shared kit's `Main.tsx` (not edited) separates sections with its chapter bumper instead.
- **Other Iris splits (S2.4).** The chapter script's seeds 0 and 1 give petal length 0.98 and 0.97 (a tie with petal width). The two splits shown are seeds 0 and 2 (0.98 and 0.99, petal width 0.97 in both), matching the outline's numbers; their tick bars are those splits.
- **Reconstruction errors (S5.2).** Recomputed: 780.51, 760.12, 560.79, 254.45, 119.34, 0. The first is a rounding tie; the screen shows the outline's 780 · 760 · 561 · 254 · 119 · 0.
- **Outlier tilt (S5.1).** Recomputed 30.7° → 40.7° (cloud scaled by 0.8 about its mean); shown as 31° → 41° and 10°, as planned.
- **S4.5 contact sheet.** All 160 `digPC` rows matched uniquely to their 8 × 8 images (rounded PC coordinates, label), so the sheet shows real thumbnails.
- **S1.2.** To keep the rays off the table's text, the first row's four values stand up as a column vector **x** beside the table, and the rays run from it through the lens into z₁ (then z₂). The z cells fill with a blended swatch, not a number (no centred value is computed for them).
- **S0.1.** The film strips' rebate numbers are shown as the counts *64* and *4* beside the strips. The flower is a simple drawing with three falls and one standard.
- **S2.1.** The illustrative error bars mirror the Iris run (1 − accuracy), labelled *for example*.
- **S2.5.** The question and answer cards sit in the right-hand column (the plot and its rugs fill the left), below the top-right ring area.
- **S3.4 `mirror`.** Before the reflection, the upper-right 0.85 tile is drawn as a dashed outline; the mirror line sweeps from the right edge to the diagonal and the reflected 0.85 tile fills that outline exactly. Numbers sit above the effect layer.
- **S4.3.** Bars use a left axis (0–16 %), the gold cumulative curve a right axis (0–100 %). The blur starts between components 6 and 7 (the elbow mark is at 6); the 90 % line, the k = 21 marker and the labels sit outside the blurred layer so they stay sharp.
- **S4.5 `duotone`.** Dark = ground #16181d, light = ink #ebe7e0, threshold eased 0.02 → 0.22 over 10 frames; every class colour prints light.
- **S5.1 `shadows-highlights`.** Shadows 0 → 1 and highlights 0 → −1 over 2.5 s while the raw patches cross-fade to plain equal mid-grey patches, as planned.
- **S0.2 `iris-wipe`.** The effect cuts an 8-bladed opening (radius 0 → 1300 px, rotating 50°) in a black cover over the title, frames 4–52; the cover is removed after.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame, but the screen is redrawn. The deck's static panels and pills become one device per slide, listed in Appendix F.
- **S0.1:** the deck's four cost pills become tags clipped onto a film strip whose length is the number of inputs. The flower becomes a drawing with dimension lines (*illustration*) rather than a card of numbers.
- **S0.2:** the subtitle stays as in the deck. The two routes now show selection as chips leaving and extraction as a multiple exposure.
- **S2.1:** the deck's loop diagram becomes candidates visiting the chosen set and leaving error bars. The bars and the training/validation plot are illustrative, and labelled so.
- **S2.4:** adds two computed lines the deck didn't have, the Iris run's 9 trainings and the d = 64 comparison (*for example*). The narration's "about d squared" is kept on screen as *about d²*, with the triangle shown as half the square.
- **S2.6:** the deck's face-like 8 × 8 grid becomes a coarser 24 × 24 pixel face so the pinhole has something to hide. It is drawn from shapes, not from a photograph of a person.
- **S3.3:** adds the ring of unit arrows and their images under Σ, computed from the cloud's covariance, to show what Σw = αw means.
- **S4.3:** the 20-component figure, 89.4 %, is shown small beside 90.3 % at 21. It is the source's "about twenty", recomputed.
- **S5.1:** the first raw component is shown as 92 % (92.46 %) to match the voice. The deck's storyboard printed 92.5 %.
- **S6.1:** the deck's teaser line ("only distances? hidden causes? the same eigenvectors answer those too") is dropped. Its place is taken by one line naming Σw = αw. See the recorded lines below.
- **Recorded lines that break a rule, left as recorded:**
  - **F23, s1:** "The same eigenvector machinery reaches further than this: it can build a map when all you have is a table of distances, and it can look for hidden causes behind the inputs." This is a tease of topics beyond this video. The voice is fixed, so it stays, and nothing on screen promises it.
  - **F12:** "as we're about to see" points forward within this video only (to S3.3). It is allowed.
  - **F13, F14:** "Lagrange" names a person, through the term "Lagrange multiplier". The screen prints the term only.
  - **F06:** "the other thirty test it" calls the validation flowers a test set. The screen says *validate*, as in S2.1. This is a wording difference, not an error.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 Sixty-four numbers, or four | 1.1 | §6.1 | 166–167 |
| F02 | S0.2 Title: Keep the Spread | 1.1 | §6.1 | 166 |
| F03 | S1.1 Five reasons to cut | 1.2 | §6.1 | 166–167 |
| F04 | S1.2 Select or extract | 1.2 | §6.1 | 167–168 |
| F05 | S2.1 Forward selection | 1.3 | §6.2 | 168–169 |
| F06 | S2.2 Iris, one input at a time | 1.3 | §6.2 | 169–171 |
| F07 | S2.3 A second input, then stop | 1.3 | §6.2 | 171 |
| F08 | S2.4 Cheap, greedy, and fickle | 1.4 | §6.2 | 169–170 |
| F09 | S2.5 Pause: a pair that only works together | 1.5 | §6.2 | 170 |
| F10 | S2.6 When no single input will do | 1.6 | §6.2 end, §6.3 opening | 171–172 |
| F11 | S3.1 Project onto a direction | 1.7 | §6.3 | 172–173 |
| F12 | S3.2 Turning the direction | 1.7 | §6.3 | 173 |
| F13 | S3.3 The answer is an eigenvector | 1.8 | §6.3 | 173–174 |
| F14 | S3.4 The second component | 1.8 | §6.3 | 174–175 |
| F15 | S3.5 Centre, then rotate | 1.9 | §6.3 | 175–176 |
| F16 | S4.1 Proportion of variance | 1.10 | §6.3 | 177 |
| F17 | S4.2 Pause: how many for 90 percent? | 1.11 | §6.3 | 177 |
| F18 | S4.3 Sixty-four pixels | 1.12 | §6.3 | 178–179 |
| F19 | S4.4 Pause: the average-eigenvalue rule | 1.13 | §6.3 | 177 |
| F20 | S4.5 Digits in two dimensions | 1.12 | §6.3 | 179 |
| F21 | S5.1 Units and outliers | 1.14 | §6.3 | 177–178 |
| F22 | S5.2 Going back: reconstruction | 1.15 | §6.3 | 180–181 |
| F23 | S6.1 Keep the spread | 1.16 | (summary) | — |

Not covered, as in the old deck: the spectral-decomposition form **S** = **CDC**ᵀ (old beat 9 mentions it; the voice doesn't say it, and S6.1 shows only Σw = αw), floating search by name (S2.4 says "allow it to remove inputs it added earlier"), and the source's face-image eigenfaces (p. 179–180, named only as "a picture of a face" in S2.6).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the cloud, the Iris flowers, the handwritten three, the eigenvalue bars, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a film strip with one frame per input, 64 against 4, the costs clipped on as tags | — |
| S0-2 | a lens iris opening on the title; two chips leaving, four negatives stacked into one exposure | `iris-wipe` |
| S1-1 | five instant photos developing, one per reason | — |
| S1-2 | barn doors closing a light onto two columns; a converging lens focusing four weighted rays into a new cell | — |
| S2-1 | candidate chips visiting the chosen set and leaving error bars; the shortest joins | — |
| S2-2 | the nearest-mean classifier on each strip: species averages, midpoint cut lines, accuracy bars | — |
| S2-3 | a one-dimensional strip opening sideways into a two-dimensional scatter | — |
| S2-4 | a triangle of trainings beside a doubling grid of subsets; split bars reshuffling | — |
| S2-5 | margin rugs that mix the colours; quadrants that separate them; countdown ring (recurring) | — |
| S2-6 | a pinhole card over a pixel face; a weight mask summing to one feature | — |
| S3-1 | a photogram: photo paper along w, exposed by perpendicular drops, lifted off as a 1-D print | — |
| S3-2 | a polarising filter turning, its brightness tracking the variance curve as it draws | — |
| S3-3 | a ring of unit arrows and their images under Σ; only two keep their line | — |
| S3-4 | the covariance tiles turned on their corner and reflected across the diagonal onto themselves | `mirror` |
| S3-5 | a photo centred, straightened with a level grid, then letterboxed to a panorama | — |
| S4-1 | a focal-plane shutter sliding open along the strip of total variance | — |
| S4-2 | a target line the cumulative column must clear; countdown ring (recurring) | — |
| S4-3 | the gold cumulative curve drawn over falling bars; tilt-shift blur past the elbow | `linear-progressive-blur` |
| S4-4 | eigenvalues stacked to the trace and cut into equal shares; countdown ring (recurring) | — |
| S4-5 | a contact sheet whose thumbnails fly to their PC positions; a two-tone print without labels | `duotone` |
| S5-1 | inputs as exposure patches evened out; an outlier swinging the axis by 10° | `shadows-highlights` |
| S5-2 | a darkroom test strip: a masking card uncovering prints rebuilt from more components | — |
| S6-1 | callbacks to S1-2's barn doors and S3-5's straightened frame; the spread bracket becoming the title's rule | — |
