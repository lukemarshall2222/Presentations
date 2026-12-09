# Measured in Ellipses
### Many inputs at once: the mean and covariance of a cloud of data, distance that respects its shape, Gaussian classes from quadratic to nearest-mean, discrete inputs, and regression on many inputs
*An explainer for Chapter 5, "Multivariate Methods", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 139–165, with content on pp. 139–161 (`material/intro-ML.pdf`). The text layer drops every equation. Equations 5.1–5.39, Table 5.1, Figures 5.1–5.7 and the exercise solutions were read from the page images. Every number below was checked by script (Appendix A).*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including *An Algorithm From Data*, *Between S and G* and *Two Thirds Sure*. Where it needs an idea from them, it says it again in a sentence: a class, a prior, a posterior, a discriminant (a score per class, highest wins), bias and variance, least squares.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 5.5", "Table 5.1", "Figure 5.7", "Equation 5.19", "Exercise 7" or "the appendix". Section tags like *[§5.5]* are production notes only.
- **Forward and backward references are dropped.** The source points back ("in chapter 4", "as before") and ahead: dimensionality reduction "in chapter 6", mixture models "in chapter 7", linear discriminants "in more detail in chapter 10", and "multilayer perceptrons, support vector machines, Gaussian processes" as "we will see later". It also sends the reader to an appendix on linear algebra. The video says none of it and never promises a sequel. Where a topic is only named here (reducing the number of inputs, mixtures of several groups, methods built on new inputs), the video names it in a clause and moves on.
- **Symbols are spoken as words.** Speech-to-text has misheard single-letter math names before ("h i", "N points"). So the narration says "the covariance matrix", "the class's average", "the number of inputs", not "sigma", "m i" or "d". Symbols stay on screen, and are read aloud only where Appendix B gives a safe spelling.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S2.3, S4.3 and S7.3), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: where the cloud sits, which way it tilts, which rung is lit, where the boundary runs. None is decoration.
  - No device is used twice, in this video or in *An Algorithm From Data*, *Between S and G* and *Two Thirds Sure*. The exceptions are the five recurring elements below.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, it moves only while the narration is on it, and nothing moves during a countdown.
  - The heavier tools appear once each, and no earlier video used any of them:
    - `roughenEdges` (S3-1, the holes torn in the table);
    - `gridlines` (S4-1, the grid warped by the Mahalanobis transformation);
    - `longShadows` (S4-4, the cloud's shadow as a projection);
    - `burlap` (S8-1, the bag of words).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`), with every curve, ellipse and boundary computed from data, not drawn by hand.
  - **Devices already used, and so ruled out:**
    - from the first two videos: conveyors, glow, CSS 3D, path morphs, motion blur, magnify, region blur, chromatic aberration, typewriters, rack focus, count-ups, pies, freezes, trails, camera pans and push-ins, card flips, thermal vision, venetian blinds, contour lines, shine, dartboards, carousels, padlocks and stamps;
    - from *Two Thirds Sure*: the spinning coin, the signpost, progressive pixelation, the machine with pipes, the liquid cylinder, coin stacks, redaction bars, the tug-of-war, the people grid, stacked hills, the fisheye, pendulum tags, falling blocks, scissors, risk lines with a pin, scanlines, the page turn, crystal growth, the glyph rotation, the narrowing bracket, the ruler, the lattice, the ratchet, the factor split and halftone.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.20 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~21 min of beats (11 sections, 28 beats). At the pace of the recent videos that narrates to about 16–18 min (*Two Thirds Sure* planned ~21 and ran 15:55 of speech). The cuts in Appendix D save about 2 minutes. |
| **Assumed audience** | Someone who knows what a classifier does, what a probability and an average are, and roughly what a bell curve looks like. Vectors are lists of numbers; matrices are tables of them. A matrix inverse and a determinant are named, with what they do, but never computed by hand. Logarithms are read aloud; no calculus. |
| **Thesis** | When each case comes with several measurements, the measurements usually move together. Summarise the cloud of data by its **mean vector** (where it sits) and its **covariance matrix** (how it spreads and tilts). Distance from the mean should respect that shape: the **Mahalanobis distance** measures in standard deviations along the cloud's own axes, so a point along the cloud's long axis can be nearer than one the same ruler-distance across it. Model each class as a **multivariate normal** and the best scores are **quadratic**; share one covariance across classes and they become **linear**; drop the correlations and you get **naive Bayes**; make the spread equal in every direction and you get the **nearest mean** classifier. Each step down the ladder estimates fewer numbers, trading **variance** for **bias**, and the right rung depends on how much data you have. The same counting works for **discrete inputs** (words in a document), and the same least squares fits a **linear regression on many inputs**, where new inputs made from old ones buy curves with straight-line maths. |
| **One-line answer** | Learn the shape of the cloud, measure distance in its terms, and trust only as much shape as your data can pay for. |

**Terminology (say each once, when it first appears):**
- **Observation vector / data matrix:** the d measurements made on one case / the table of N cases (rows) by d variables (columns). Columns are also **inputs**, **features** or **attributes**; rows are **observations**, **examples** or **instances**.
- **Multivariate classification / regression:** predicting a discrete / a numeric variable from several others.
- **Mean vector** μ: the average of each column. Its estimate from data is the **sample mean** m.
- **Variance / covariance:** how much one variable spreads / how much two vary together, positive when they rise together and negative when one falls as the other rises.
- **Covariance matrix** Σ: variances on the diagonal, covariances off it, symmetric. Its estimate is the **sample covariance** S.
- **Correlation** ρ: covariance rescaled to lie between −1 and +1, free of units. Independent variables have zero correlation; zero correlation does not mean independent.
- **Imputation:** filling in missing values. **Mean imputation** (the column's average, or its most common value), **imputation by regression** (predicting the missing value from the others).
- **Multivariate normal** N_d(μ, Σ): the bell curve in d dimensions.
- **Mahalanobis distance:** distance from the mean measured in standard deviations along the cloud's own axes; (x − μ)ᵀ Σ⁻¹ (x − μ). Its constant-distance surfaces are ellipses (hyperellipsoids).
- **z-normalization:** subtracting each variable's mean and dividing by its standard deviation. Said as "standardising" in the voiceover (Appendix B).
- **Determinant** |Σ|: one number for the volume of the spread; small when the cloud is tight or strongly correlated, zero when one variable is redundant.
- **Quadratic / linear discriminant:** a score per class whose boundaries are curves / straight lines.
- **Naive Bayes' classifier:** treating the inputs as independent within each class.
- **Euclidean distance / nearest mean classifier / template matching:** ordinary ruler distance / choosing the class whose mean is closest / the same idea, with each mean as the class's template.
- **Bias / variance:** error from a model too simple to fit / error from a model that changes too much with the sample.
- **Regularized discriminant analysis (RDA):** blending the quadratic, linear and nearest-mean covariances with two weights chosen by cross-validation.
- **Bag of words:** a document as a list of yes/no flags, one per chosen word, with the word order thrown away.
- **Dummy (one-hot) variables:** one 0/1 flag per possible value of a discrete input.
- **Multiple / multivariate regression:** one numeric output from several inputs / several outputs. The source notes that statisticians reserve "multivariate" for the second.
- **Normal equations:** the linear equations whose solution is the least-squares fit.
- **Basis functions:** new inputs made from old ones (squares, products, sines) so a linear model can fit curves.

### Notation on screen
- **Data:** the data matrix `X` with `N` rows and `d` columns; one case `xᵗ`, its j-th input `xⱼᵗ`.
- **Mean and covariance:** `μ`, `Σ`, `σᵢ²`, `σᵢⱼ`, `ρᵢⱼ = σᵢⱼ / (σᵢ σⱼ)`; estimates `m`, `S`, `sᵢⱼ`, `rᵢⱼ`.
- **Normal density:** `p(x) = exp[−(1/2)(x − μ)ᵀ Σ⁻¹ (x − μ)] / ((2π)^(d/2) |Σ|^(1/2))`, shown once and in pieces. The **Mahalanobis distance** `(x − μ)ᵀ Σ⁻¹ (x − μ)` is the piece that stays on screen.
- **Bivariate:** `Σ = [σ₁²  ρσ₁σ₂ ; ρσ₁σ₂  σ₂²]` and the ellipse `z₁² − 2ρ z₁z₂ + z₂² = constant` with the **minus sign** (Appendix A.3).
- **Class discriminants:**
  - quadratic `gᵢ(x) = −(1/2) log |Sᵢ| − (1/2)(x − mᵢ)ᵀ Sᵢ⁻¹ (x − mᵢ) + log P(Cᵢ)`;
  - linear `gᵢ(x) = wᵢᵀx + wᵢ₀`;
  - nearest mean `gᵢ(x) = −‖x − mᵢ‖²`.
  - The source's `P̂(Cᵢ)` is written `P(Cᵢ)`. **No combining marks in mono**, so no hats; "estimated" is said in words where it matters (Appendix A.19).
- **The ladder:** `Sᵢ` (each its own) · `S` (shared) · `S` diagonal · `s²I`, with parameter counts `K·d(d+1)/2`, `d(d+1)/2`, `d`, `1`.
- **RDA:** `Sᵢ′ = α σ²I + β S + (1 − α − β) Sᵢ`.
- **Discrete:** `pᵢⱼ = p(xⱼ = 1 | Cᵢ)`; `gᵢ(x) = Σⱼ [xⱼ log pᵢⱼ + (1 − xⱼ) log(1 − pᵢⱼ)] + log P(Cᵢ)`.
- **Regression:** `r = w₀ + w₁x₁ + … + w_d x_d + ε`; `XᵀX w = Xᵀr`; `w = (XᵀX)⁻¹ Xᵀ r`.
- **Fractions** as `1/2`, never `½`-style glyphs. Arrows as `→` and `⇒`, never `⟹`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas and numbers.
- **Colours for the whole video:**
  - **Grey-white:** raw data: customers, buyers, rows of the table.
  - **Amber / teal / green:** the three car types (classes); amber and teal alone when there are two.
  - **Violet:** shape and distance: the mean, ellipse contours, Mahalanobis rings, the determinant's wash.
  - **Rose:** missing values, errors, and anything singular or wrong.
  - **Slate:** the covariance tiles and the ladder's unlit rungs.
  - **Green:** "rise together", and the best spot in a search.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Recurring elements
1. **The car-buyer cloud, with customers A and B.** About 200 buyers with correlation 0.8, and two customers on a compass circle of radius 2: A along the tilt, B across it. It opens the video (S0-1), is measured in S2-4, gets its numbered rings in pause 2 (S4-3), and closes the video (S10-1). The cloud alone carries S4-1 and S4-4.
2. **The covariance tiles.** A 2 × 2 grid of tiles: variances on the diagonal, covariance off it. Built in S2-2, filled in S2-4, inflated in S2-3, one per class in S5-2, pooled in S5-3, its off-diagonal erased in S6-1, its diagonal levelled in S6-2.
3. **The three car-type classes.** Amber, teal and green clouds around their car-silhouette prototypes. Built in S5-1 and carried through S5-3, S6-1 and S6-2.
4. **The ladder.** Four rungs, one per covariance assumption. A rung lights as each model is introduced (S5-2, S5-3, S6-1, S6-2). It fills and bows under its parameter counts in S6-3, labels the panes in S7-1, gives its corners to the triangle in S7-2, and stands small in the close (S10-1).
5. **The countdown ring.** Violet, 4 s, top-right, on the three pause beats only.

### Running examples (from the source unless marked)
- **The customer table.** A bank's past customers, one row each: age, marital status, yearly income. Different units, numeric and discrete columns side by side. It introduces the data matrix (S1) and returns for missing values: an applicant who leaves the telephone number blank (S3).
- **Car buyers.** Classes are car types; each customer is described by age and income. Each car type's buyers form a cloud with its own average buyer and its own spread and tilt (S5–S7). The values are illustrative and labelled *for example*; the source names the example but gives no numbers. The cold open (S0) and pause 2 use one car type's cloud, standardised, with correlation 0.8 (computed, Appendix A.2).
- **Five points on a parabola** (computed, not in the source): x = −2, −1, 0, 1, 2 and y = x². Fully dependent, zero correlation (pause 1).
- **"Jane"** (the source's Exercise 3). More men than women in the data, but the most common name is Jane. Fill in a missing gender and a missing name each with its most common value, and you invent a man called Jane (S3.1).
- **Two classes with the same mean** (Exercise 7, pause 3). One tight cloud inside a wide one, or two clouds crossed at right angles: the boundaries are a circle or a pair of crossing lines (computed, Appendix A.4).
- **News articles as bags of words.** Politics, sports, fashion; the words "missile", "athlete" and "couture" help, "model" and "runway" don't (S8). Spam filtering and DNA or protein sequences are named in a clause.
- **Price paid for a car** from the buyer's age and income, for the regression section (S9). Illustrative, labelled *for example*.

### Pause beats (4 s countdown ring each)
1. **S2.3, Zero correlation.** Five points: x is −2, −1, 0, 1, 2, and y is x squared. Knowing x tells you y exactly. What is their correlation? *(Zero. Correlation only measures how well a straight line fits. As x rises from −2 to 0, y falls; from 0 to 2, it rises by the same amounts. The two halves cancel. Independent variables always have zero correlation, but zero correlation does not make them independent.)*
2. **S4.3, Which is farther?** A cloud of car buyers, age and income standardised, with correlation 0.8, so it stretches along the diagonal. Two buyers are both exactly 2 units from the average buyer by ruler: one along the diagonal, one across it. Which is the more unusual buyer? *(The one across. Measured in the cloud's own standard deviations, the one along the diagonal is about 1.5 away and the one across is about 4.5: three times as far. Along the long axis the cloud's spread is large, so 2 units is ordinary; across it the spread is small, so 2 units is extreme.)*
3. **S7.3, Same centre.** Two classes have exactly the same average. Can any boundary separate them? *(Yes, if their shapes differ. A tight class inside a wide one gives a circle: inside it, the tight class wins. Two classes stretched in crossing directions give two crossing lines, splitting the plane into four wedges. If the two classes also share one covariance, no boundary is possible: the scores differ only by the priors, so one class wins everywhere.)*

---

## S0. Cold open (~0.8 min) *[§5.4, Mahalanobis paragraph; set-up for pause 2]*

**S0.1: Equally far, not equally strange**
- Here are the buyers of one car type: their ages and incomes. The cloud tilts, because older buyers here tend to earn more.
- Two new customers stand at exactly the same ruler distance from the average buyer. One sits along the tilt, the other across it. Are they equally unusual?
- Your eye already says no. The ruler doesn't know the shape of the cloud.

*Animation, slide S0-1 · Equally far, not equally strange*
- **The car-buyer cloud** (recurring element 1): about 200 grey-white dots on an age–income plane, computed from a normal with correlation 0.8 and labelled *for example*. The dots arrive in a few soft batches, so the tilt shows before the eye can count them.
- A drafting compass, drawn in SVG, plants its point on the cloud's average buyer and swings a pencil arc of radius 2: the video's only compass. The arc closes into a full grey circle.
- On *two new customers*, two dots drop onto the circle and take labels: **A** on the tilt's long axis, **B** across it. Short ruler ticks from the centre read `2` and `2`.
- On *your eye already says no*, the cloud's dots near A stay bright and the empty space around B is emphasised by dimming everything else: A sits among dozens of buyers and B among none. A one-line caption reads *same ruler distance*, with a **?** after it.

**S0.2: Many measurements at once**
- This video is about data where every case comes with several measurements that move together: how to summarise their shape, how to measure distance in its terms, how to classify with it, how much of it to trust, and how to predict a number from many inputs.

*Animation, slide S0-2 · Many measurements at once*
- Customer A lifts out of the cloud and unfolds like a carpenter's folding rule, one hinged segment clicking open after another: the video's only folding rule. Each segment is one measurement: *age*, *income*, *marital status*, *…*.
- The five topics set on the open rule's segments as they are named: *shape*, *distance*, *classify*, *how much to trust*, *predict a number*.
- The title sets above the rule: *Measured in Ellipses*.

## S1. Many measurements per case (~1.3 min) *[§5.1]*

**S1.1: The data matrix**
- Usually we measure several things about each case. A bank's customer record holds age, marital status, yearly income, and so on. Stack N customers as rows and the d measurements as columns, and you have a **data matrix**.
- The columns are the **inputs** (also called features or attributes); the rows are the **examples**, drawn independently from the same population.
- The columns can be on different scales (years and money) and of different types (age is a number; marital status is one of a few values).
- And they're typically **correlated**. If they weren't, we could study each one on its own. The goal may be to summarise the data with a few numbers, to explore it, or to predict one variable from the others: **multivariate classification** if it's discrete, **multivariate regression** if it's a number.

*Animation, slide S1-1 · The data matrix*
- A deck of customer index cards sits at the left. The cards are dealt one at a time into rows of a table, each card becoming a row as it lands: the video's only dealing. Values are marked *for example*.
- Column headers drop onto the top row: *age*, *marital status*, *yearly income*. Under each, a small unit chip sets: *years*, *category*, *money*. The `N` rows and `d` columns are bracketed.
- On *typically correlated*, a thin violet thread ties the *age* column to the *income* column.
- On the three aims, three arrows leave the table's right edge: *summarise*, *explore*, *predict*. The *predict* arrow forks into *a category → classification* and *a number → regression*.

## S2. Mean and covariance (~3.0 min) *[§5.2, eqs. 5.1–5.8]*

**S2.1: Where the cloud sits: the mean vector**
- The **mean vector** has one entry per input: the average of that column. From a sample, we estimate it by the **sample mean**, the column averages of the data we have.

*Animation, slide S2-1 · Where the cloud sits: the mean vector*
- Under the table, each numeric column's values sit as weights on a see-saw beam: the video's only see-saw. The fulcrum slides along the beam until it balances, and the balance point is that column's average.
- The two balance points rise and become the two entries of a column vector, `m = [m_age, m_income]`, labelled *the mean vector*.
- On a small age–income plane, the two see-saw positions project as a vertical and a horizontal line that cross at one point: *where the cloud sits*.

**S2.2: How it spreads and tilts: the covariance matrix**
- Each input has a **variance**: how far it typically strays from its mean. Each pair has a **covariance**: how much the two stray together. Positive when they rise together, negative when one falls as the other rises.
- Put them in a d by d table, the **covariance matrix**: variances down the diagonal, covariances everywhere else. It's symmetric, since the covariance of age with income is the covariance of income with age. With d inputs there are d variances and d times d minus one over two covariances.
- From a sample, we estimate it by the **sample covariance**. Dividing by N gives a slightly biased estimate; dividing by N minus one removes the bias. If that choice changes your answer much, you have too little data anyway.

*Animation, slide S2-2 · How it spreads and tilts: the covariance matrix*
- The age–income plane with its mean crosshair. For each buyer, a thin rectangle spans from the mean to the dot. Rectangles in the upper-right and lower-left quadrants shade green (*rise together*), the others rose (*one rises, one falls*). Their average signed area is the covariance: the video's only deviation rectangles.
- **The covariance tiles** (recurring element 2) assemble as a 2 × 2 grid of tiles: *variance of age*, *variance of income* on the diagonal, *covariance* off it.
- On *it's symmetric*, the grid folds along its diagonal like paper creased corner to corner, and the upper covariance tile lands exactly on the lower one, then unfolds: the video's only crease fold.
- A small caption sets: *d inputs: d variances, d(d − 1)/2 covariances*.
- On *divide by N or N − 1*, a two-way toggle under the grid clicks from `÷ N` to `÷ (N − 1)`. The tile's value shifts in its last digit only, and a note reads *too little data if this matters*.

**S2.3: Pause: zero correlation**
- The size of a covariance depends on the units: income in cents makes it a hundred times bigger. The **correlation** fixes that: the covariance divided by both standard deviations, always between −1 and +1.
- If two variables are independent, their correlation is zero. Is the reverse true?
- *Pause beat 1.* Five points: x is −2 to 2, and y is x squared. How correlated are they?
- *After the pause:* not at all. Zero. Correlation measures only how well a straight line fits; y = x² falls and then rises, and the two halves cancel. Dependent, yet uncorrelated.
- The sample version of each quantity (the sample correlation, the correlation matrix) is computed the same way from the data.

*Animation, slide S2-3 · Pause: zero correlation*
- On *income in cents*, the covariance tile inflates like a balloon to a hundred times its size, then deflates as the correlation formula divides it back: `ρ = σᵢⱼ / (σᵢ σⱼ)`. The video's only balloon.
- A semicircular dial with a needle from −1 to +1 sets beside it; the needle swings to the car buyers' 0.8.
- **During the countdown:** five dots on a small plane, at x = −2, −1, 0, 1, 2 with y = x², and the dial with its needle hidden behind a **?**. The question sets: *how correlated?* The ring (recurring element 5) runs, and nothing else moves.
- **Answer:** a straight line through the points' centre turns like a weather vane looking for the wind, and settles flat: slope 0. The needle comes out from behind the **?** and settles exactly on `0`.
- The left two dots shade rose (*falling*), the right two green (*rising*), and a caption sets: *dependent, yet uncorrelated*.

**S2.4: Reading a covariance matrix** *(short)*
- A worked look at one: age and income for one car type's buyers (*for example*). The diagonal says income varies a lot in its own units; the off-diagonal says the two rise together; the correlation, 0.8, says how tightly.

*Animation, slide S2-4 · Reading a covariance matrix*
- The car-buyer cloud returns, with the covariance tiles beside it filled with values for one car type (*for example*).
- As each tile is read, a pair of callipers measures the cloud: they open across the cloud's width for *variance of age*, then turn upright and open across its height for *variance of income*. The video's only callipers.
- On the off-diagonal tile, a thin line runs through the cloud along its tilt, and the correlation chip `ρ = 0.8` sets on it.

## S3. Missing values (~1.3 min) *[§5.3; Exercise 3]*

**S3.1: Filling the gaps**
- Real tables have holes. The simplest fix is to drop every row with a hole, but that throws away the values the row does have, and we rarely have data to spare. So we fill the holes in: **imputation**.
- **Mean imputation** fills a numeric hole with the column's average, and a discrete hole with its most common value.
- It can go wrong. Suppose most customers are men, but the most common name is Jane. Fill a missing gender and a missing name separately, each with its most common value, and you've invented a man called Jane.
- **Imputation by regression** predicts each missing value from the other values in the same row, with a model trained on the rows where it's known. If many values are missing, start from the averages and repeat until the guesses stop changing. If the inputs are barely correlated, the other values say little, and this is no better than the average.

*Animation, slide S3-1 · Filling the gaps*
- The customer table returns with holes torn in it: four cells are missing, their edges ragged under `roughenEdges`, the video's only torn edges.
- On *drop every row with a hole*, the three rows with holes fold shut like a concertina and the table closes up around them: the video's only concertina. A tally beside it reads *3 of 8 rows lost (for example)*. They unfold again.
- **Mean imputation:** each hole is filled by a patch with a dashed stitched border carrying the column's average, or for *marital status*, its most common value.
- **Jane:** a two-column mini-table, *gender* and *name*, built from the source's case (*illustration*): most rows read *male*, but the most common name is *Jane*. One row has both cells missing. Two stitched patches fill it: *male*, *Jane*. A rose **?** sets beside the row.
- **By regression:** in one row, thin arrows run from the known cells into the missing one, and a guess appears in it. On *repeat until the guesses stop changing*, a loop arrow circles the table three times; each time round, the guesses shift by less, and on the third they hold still.

**S3.2: When missing is the message**
- Sometimes the hole is the information. An applicant who leaves the telephone number blank on a credit card application may be telling you something. Then "missing" becomes a value of its own, and the model uses it.

*Animation, slide S3-2 · When missing is the message*
- A credit card application form (*illustration*) with its *telephone* field blank.
- The blank field lifts off the form as a tile, carrying its emptiness with it, and travels into a new column of the table headed *phone given?* There it lands as a value, *no*, coloured like any other category: the video's only lifted blank.

## S4. The multivariate normal (~3.3 min) *[§5.4, eqs. 5.9–5.15, Figs. 5.1–5.2]*

**S4.1: The bell in several dimensions**
- In one dimension, the bell curve's exponent is the squared distance from the mean in standard deviations: (x − μ)² / σ².
- In d dimensions, the **multivariate normal** has the same form, and that distance becomes the **Mahalanobis distance**: the difference from the mean, weighted by the inverse of the covariance matrix.
- Its constant-distance contours are ellipses (in higher dimensions, ellipsoids) centred on the mean, with the shape and tilt of the covariance.
- Because it uses the inverse, a variable with a large variance gets less weight, and two strongly correlated variables count for less than two independent ones. In effect, the Mahalanobis distance standardises every direction and removes the correlations before it measures.

*Animation, slide S4-1 · The bell in several dimensions*
- A one-dimensional bell over an axis, with a standard-deviation ruler under it, and `(x − μ)² / σ²` beside it.
- The car-buyer cloud, with violet ellipse contours around its mean. The density formula sets in pieces, and the Mahalanobis distance `(x − μ)ᵀ Σ⁻¹ (x − μ)` stays bright while the rest dims.
- Under the cloud, a square grid from `gridlines`, the video's only generated grid. On *standardises every direction and removes the correlations*, the grid and the cloud warp together: they rotate until the cloud's long axis is horizontal, then the long axis squeezes and the short axis stretches until the ellipses are circles and the grid squares are skewed into the shape the transformation leaves. In the warped space, ordinary distance is the Mahalanobis distance.
- The warp eases back to the original plane.

**S4.2: Four shapes**
- With two inputs, the covariance matrix holds two variances and one correlation. Together with the two means, that's five numbers.
- Independent, with equal variances: circles. Independent, unequal variances: ellipses along the axes. Positive correlation: ellipses tilted up; negative: tilted down.
- **Standardising** each input (subtract its mean, divide by its standard deviation) leaves just the correlation, and the contours become z₁² − 2ρz₁z₂ + z₂² = constant.
- If the correlation is +1 or −1, the cloud collapses onto a line: one input is redundant and can be dropped. If it's 0, the bell is just the product of two one-dimensional bells.

*Animation, slide S4-2 · Four shapes*
- One ellipse on a small plane, with three mixing-desk faders beside it: `σ₁`, `σ₂` and `ρ`. The video's only faders.
- As each case is named, the faders slide and the ellipse reshapes to match: equal variances and ρ = 0 (a circle), then σ₁ up (an ellipse along the axes), then ρ up (tilted up), then ρ down (tilted down). At each case a camera-shutter blink leaves a thumbnail in a 2 × 2 grid, after the source's own four panels: the video's only snapshots.
- On *standardising*, the two σ faders snap to 1 and lock, leaving only ρ, and `z₁² − 2ρ z₁z₂ + z₂² = constant` sets, the **minus sign** in violet.
- On *+1 or −1*, the ρ fader runs to its end and the ellipse flattens to a line: *one input is redundant*.
- On *0*, the fader returns to the middle, the ellipse is a circle, and two one-dimensional bells draw along the axes with a `×` between them.

**S4.3: Pause: which is farther?**
- *Pause beat 2.* The cold open's two customers. The cloud has correlation 0.8; both customers are 2 units from the centre by ruler, one along the diagonal, one across. Which is more unusual?
- *After the pause:* in Mahalanobis distance, about 1.5 along and about 4.5 across. The one across the tilt is three times as far out.

*Animation, slide S4-3 · Pause: which is farther?*
- **During the countdown:** the car-buyer cloud, the compass circle, and customers **A** and **B** (recurring element 1), with the ruler ticks `2` and `2`. The question sets: *which is more unusual?* The ring runs.
- **Answer:** numbered elliptical rings draw outward from the mean, one per standard deviation of Mahalanobis distance, like rings in a tree trunk: *1*, *2*, *3*, *4*, *5*. The video's only numbered rings.
- A falls between rings 1 and 2: its tag reads `1.5`. B lies beyond ring 4: its tag reads `4.5`.
- A bracket from A's tag to B's reads *× 3*.

**S4.4: Size, collapse and shadows**
- The **determinant** of the covariance matrix is one number for the volume of the spread. Small means the data hugs the mean, or the inputs are strongly correlated.
- If the determinant is zero, the matrix can't be inverted: some input is a straight combination of others, or never varies. Then the number of inputs has to come down first.
- Every single input of a multivariate normal is itself normal, and so is any subset of them. The reverse fails: each input can be normal while the whole cloud isn't.
- Project the cloud onto any direction and you get a one-dimensional normal, whose mean and variance come straight from the cloud's mean and covariance. Onto any lower-dimensional plane, a lower-dimensional normal.

*Animation, slide S4-4 · Size, collapse and shadows*
- The cloud's 2-standard-deviation ellipse fills with a violet wash: its area stands for the determinant, `|Σ|`.
- On *strongly correlated*, the ellipse narrows along its short axis while its long axis holds, and the wash thins. On *zero*, it flattens to a line with no area, and the label `|Σ| = 0: no inverse` sets in rose. The ellipse restores.
- **Shadows:** a small lamp swings in at the upper left. Under `longShadows`, the video's only cast shadows, every dot streaks away from the lamp toward a line below (the effect's `angle` follows the lamp). Where the streaks land, the projected one-dimensional bell draws, computed from the cloud. `wᵀx ~ N(wᵀμ, wᵀΣw)` sets beside it.
- The lamp moves to a second angle, the streaks turn with it, and the bell redraws wider or narrower: its width depends on the direction. Each axis's own shadow is a bell too: *every input is normal*.

## S5. Classifying with Gaussian classes (~3.0 min) *[§5.5 to eq. 5.23, Figs. 5.3–5.4]*

**S5.1: Each class a cloud**
- Back to car buyers. Each car type is a class, and its buyers form a cloud in age and income with its own average buyer and its own spread and tilt.
- Model each class as a multivariate normal. It's mathematically convenient, and it fits a common situation: each class is one typical example, its **prototype**, plus noise in every input, with the noise possibly correlated. Real data is rarely exactly normal, but the model tolerates the difference well.
- One requirement: each class must form a single group. A class made of several separate groups needs a mixture of several bells.

*Animation, slide S5-1 · Each class a cloud*
- Three small car silhouettes park on the age–income plane, one per car type: **the three classes** (recurring element 3), in amber, teal and green, marked *for example*. Each car is its class's prototype.
- On *plus noise*, the class's buyers spring outward from their car, each dot starting on the prototype and settling at its place, so each cloud's spread and tilt grows out of its centre: the video's only burst from a prototype.
- On *a single group*, a fourth class's dots settle in two separate lumps. A single ellipse tries to fit them and spans the empty gap between, and a rose tag reads *two groups: needs a mixture*. The fourth class fades.

**S5.2: The quadratic discriminant**
- Score each class by the log of its likelihood plus the log of its prior. With a normal likelihood, the score is: minus half the log of its covariance's determinant, minus half the Mahalanobis distance to its mean, plus the log of its prior.
- Estimate each class's prior, mean and covariance from its own training examples, and plug them in.
- The score contains x times x, so the boundaries between classes are curves: a **quadratic discriminant**.
- The cost is the number of things to estimate: a mean per class, and a whole covariance matrix per class, d times d plus one over two numbers each. With many inputs and few examples, a class's covariance may not be invertible at all, or be so near the edge that tiny changes in the data swing the boundary wildly.

*Animation, slide S5-2 · The quadratic discriminant*
- Each class takes its own ellipse, and **the covariance tiles** appear three times, one 2 × 2 grid per class, in the class's colour.
- The score sets in pieces under them: `−(1/2) log |Sᵢ|`, `−(1/2)(x − mᵢ)ᵀ Sᵢ⁻¹ (x − mᵢ)`, `+ log P(Cᵢ)`.
- A small pen-plotter head, the video's only plotter, traces the boundaries where the top two scores tie, computed from the classes: curved lines. The regions on either side tint in their classes' colours.
- **The ladder** (recurring element 4) stands at the right edge, four empty rungs. The top rung lights: *each class its own · K · d(d + 1)/2*.
- On *tiny changes in the data*, a hand cursor drags one dot of a small class a few pixels. The plotter's curve swings far across the plane, and swings back when the dot is released: the video's only dragged point.

**S5.3: Share the covariance: a linear discriminant**
- One fix: pool the classes and estimate a single covariance matrix for all of them, using every example.
- Now the x-times-x term is the same for every class, so it cancels from every comparison, and the boundaries are straight: a **linear discriminant**.
- With equal priors, the rule is simply: choose the class whose mean is nearest in Mahalanobis distance. Unequal priors shift the boundary toward the less likely class, shrinking its region.
- The regions of a linear classifier are convex: join any two points in one region with a straight line, and the whole line stays in that region.

*Animation, slide S5-3 · Share the covariance: a linear discriminant*
- The three coloured tile grids slide together and overlay, and their colours blend to one neutral grid: *pooled*. The three ellipses each take its shape.
- The plotter's curves lift away. In their place, strings pinned at the frame's edges pull taut, each with a small snap: the video's only taut strings. The boundaries are straight.
- On *unequal priors*, one class's prior chip grows, and the strings beside it slide away from it, toward the less likely class, whose region shrinks.
- On *convex*, two points in one region are joined by a rubber band that stays inside the region however the points move.
- The second rung of the ladder lights: *shared · d(d + 1)/2*.

## S6. Simpler and simpler (~2.4 min) *[§5.5 from eq. 5.24, Figs. 5.5–5.6, Table 5.1]*

**S6.1: Drop the correlations: naive Bayes**
- Simpler still: assume the inputs are independent within each class, so every covariance off the diagonal is zero. This is the **naive Bayes' classifier**.
- Here the variances are shared across the classes (Appendix A.5). The score becomes a sum, over inputs, of each input's squared distance from the class mean in standard deviations.
- The clouds are ellipses lined up with the axes, and the covariance costs d numbers instead of about d squared over two.

*Animation, slide S6-1 · Drop the correlations: naive Bayes*
- A rubber eraser, the video's only eraser, wipes the off-diagonal tile of the pooled grid to `0`.
- Each class's ellipse turns upright until its axes line up with the plot's axes, and keeps its width and height.
- The score sets as a sum: for one input point, each input's distance from the class's average in standard deviations is a bar, and the bars lie end to end along a line: *a sum over inputs*.
- The third rung lights: *shared, axis-aligned · d*. A caption reads *about d²/2 → d*.

**S6.2: Equal spread: nearest mean**
- Simplest: assume every input has the same variance too. The Mahalanobis distance becomes the plain **Euclidean distance**, and the clouds are circles.
- With equal priors: choose the class whose mean is nearest. That's the **nearest mean classifier**. Think of each mean as the class's ideal example, and it's **template matching**.
- Expand the squared distance, drop the part every class shares, and the score is linear. If the means are about equally long, even the dot product with each mean will do.
- Seen this way, classifying is choosing a good distance: one where examples of the same class are closer than examples of different classes. That distance can itself be learned.

*Animation, slide S6-2 · Equal spread: nearest mean*
- The two diagonal tiles become two bars of different heights. A spirit level is set across their tops. Its bubble sits off-centre until the bars level to the same height, then the bubble centres: the video's only spirit level.
- The ellipses round into circles, and the distance becomes a plain ruler line from the input to each class's mean.
- **Templates:** each class's mean becomes a template card. The input's card slides over each template in turn, and an overlap score sets under each; the nearest mean's card fills with its class colour: *template matching*. A small caption reads *equal priors*.
- On *a distance can be learned*, three dots set: two of one class and one of another. Two magnets pull the same-class pair together and push the third away: `D(x₁, x₂) < D(x₁, x₃)`. The video's only magnets.
- The bottom rung lights: *shared, one variance · 1*.

**S6.3: The ladder**
- Four rungs, by the number of covariance numbers to estimate: one shared variance, 1; shared and axis-aligned, d; shared with tilt, d(d + 1)/2; each class its own, K times d(d + 1)/2.
- With ten inputs and three classes: 1, 10, 55 and 165. The means add 30 on every rung.

*Animation, slide S6-3 · The ladder*
- **The ladder** fills the frame. On each rung, beads drop in, one per number to estimate, at ten inputs and three classes: 1, 10, 55 and 165.
- Each rung bows under its beads: the bottom one barely, the top one deeply. The video's only bending beam.
- A strip of 30 beads, *the means*, slides under every rung at once.

## S7. Tuning complexity (~2.3 min) *[§5.6, eq. 5.29, Fig. 5.7; §5.9 Notes, paragraph 3; Exercise 7]*

**S7.1: Bias against variance**
- Each step down the ladder estimates fewer numbers. Fewer numbers means less **variance**: the fit wobbles less from sample to sample. But if the true clouds really differ, the simpler model is wrong in a consistent way: **bias**.
- Fit all four to the same data and you get four different boundaries.
- Which is best depends on how complex the problem is and how much data you have. With little data, a shared covariance often wins even when the true covariances differ: it has fewer numbers, and every example helps estimate them.
- Plain Euclidean distance quietly assumes equal variances and independent inputs. Age and income break both. Standardise each input first, and the assumption is at least closer. And even when inputs are dependent, naive Bayes may be the better bet if there isn't enough data to estimate the dependence.

*Animation, slide S7-1 · Bias against variance*
- One simulated two-class data set (*illustration*, after the source's four-panel picture) splits into four panes along sliding dividers: the video's only split screen. Each pane is labelled with its rung.
- In each pane, eight boundaries fitted to eight resamples draw as a faint fan of lines, and the true boundary as a dashed line.
  - The top rung's fan is wide: *variance*.
  - The bottom rung's fan is tight, but sits off the dashed line: *bias*.
- A *small data* chip slides on, and the shared-covariance pane's border brightens.
- **Standardising:** below, a strip with *age in years* and *income in money* on its axes. A circle drawn by plain distance is a flat sliver. The axis ticks slide to standard units, and the sliver opens into a circle.

**S7.2: Blending the rungs**
- **Regularized discriminant analysis** doesn't choose a rung: it blends three of them. Each class's covariance becomes a weighted mix of one shared variance, the shared covariance, and its own.
- Both weights zero: quadratic. All weight on the shared covariance: linear. All weight on the single variance: nearest mean. In between, a whole range of classifiers, with the two weights chosen by cross-validation.
- Alternatives: put priors on the means and covariances, or simply cross-validate the four rungs and keep the best.

*Animation, slide S7-2 · Blending the rungs*
- A triangle with three corners: *quadratic*, *linear* and *nearest mean*. A puck inside it sets the two weights by its position, and `Sᵢ′ = α σ²I + β S + (1 − α − β) Sᵢ` sets beside it. The video's only triangle.
- An inset shows the boundary for the puck's position, computed fresh for every position.
- On each corner's name, the puck slides into that corner and the inset shows that rung's boundary.
- On *cross-validation*, the triangle shades from rose to green by validation error (*illustration*), and the puck comes to rest in the greenest spot.

**S7.3: Pause: same centre**
- *Pause beat 3.* Two classes with exactly the same mean. What kinds of boundary can separate them?
- *After the pause:* only a difference in shape can. A tight class inside a wide one gives a circle (radius about 1.36 in the example). Two classes stretched in crossing directions give a pair of crossing lines. With one shared covariance, nothing separates them: only the priors differ, and one class wins everywhere.

*Animation, slide S7-3 · Pause: same centre*
- **During the countdown:** two clouds, amber and teal, centred on the same point, one tight and one wide. The question sets: *can any boundary separate them?* The ring runs.
- **Answer:** a side view lifts out: the two classes' one-dimensional bells through the centre, the tight one tall and the wide one low. They cross at `1.36` on each side.
- A beam from the centre sweeps around 360° like a lighthouse, carrying the crossing point with it, and traces the boundary circle on the plane. Inside, amber; outside, teal. The video's only sweeping beam.
- A second pair replaces it: two ellipses crossed at right angles. The plane splits into four wedges along `y = x` and `y = −x`, alternating colours like a pinwheel.
- A third pair with the same shape and centre: the plane floods one colour from edge to edge. *Shared covariance, same mean: one class wins everywhere.*

## S8. Discrete features (~2.0 min) *[§5.7, eqs. 5.30–5.34]*

**S8.1: Yes-or-no inputs**
- Not every input is a number. A pixel is on or off; a word is in a document or not.
- For each class and each yes-or-no input, estimate one number: the chance that the input is "yes" in that class, which is the fraction of that class's examples where it was. Treat the inputs as independent within each class, and this is naive Bayes again, now with coin flips instead of bells.
- The score adds, over inputs, the log of the chance of what was seen. It's linear in the inputs.
- **Document categorisation:** choose a few hundred words that seem to signal the topic. Each article becomes a list of yes/no flags: the **bag of words**, which forgets word order. "Missile", "athlete" and "couture" are useful words; "model" and "runway" are ambiguous. A word whose chance is about the same in every class carries no information. Spam filtering works the same way, and so does reading sequences of DNA or proteins.

*Animation, slide S8-1 · Yes-or-no inputs*
- A news article's sentence sets. Its words lift off one at a time and drop into a sack textured with `burlap`, the video's only sack: *bag of words*. The sentence order is gone.
- A row of five flags along the sack's mouth flips to 1 or 0 for the chosen words: *missile*, *athlete*, *couture*, *model*, *runway*.
- For each word, three bars show its chance in *politics*, *sports* and *fashion* (*for example*). *Missile*, *athlete* and *couture* are lopsided; *model* and *runway* are nearly level and dim: *no information*.
- The score sets: `gᵢ(x) = Σⱼ [xⱼ log pᵢⱼ + (1 − xⱼ) log(1 − pᵢⱼ)] + log P(Cᵢ)`, and a chip reads *linear in the inputs*. Two small icons, an envelope marked *spam* and a strand of letters *ACGT*, set below.

**S8.2: Many values: dummy variables**
- An input with several values, such as a colour that can be red, blue, green or black, becomes several yes/no flags, one per value: **dummy** or one-hot variables. Exactly one is "yes".
- Each class gets a chance per value, estimated by counting, and the score adds the logs of the chances of the values seen.

*Animation, slide S8-2 · Many values: dummy variables*
- A *colour* input becomes a row of four radio buttons, *red*, *blue*, *green*, *black*. As example inputs arrive, exactly one button lights at a time: the video's only radio buttons.
- Under each button, tally marks gather per class as the examples are counted, and each tally converts to a fraction: *the chance of this value in this class*.

## S9. Regression on many inputs (~2.3 min) *[§5.8, eqs. 5.35–5.39; Exercises 10–11]*

**S9.1: A weighted sum and least squares**
- To predict a number from several inputs, model it as a weighted sum of the inputs plus a constant, plus normal noise. For example, the price a customer pays for a car, from age and income.
- As with one input, the most likely weights are the ones with the smallest sum of squared errors. Setting the derivatives to zero gives the **normal equations**, one per weight, which stack into a single matrix equation: X transpose X times w equals X transpose r. Solve it, and you have the weights.
- Statisticians call this **multiple regression** and save "multivariate" for several outputs. Several outputs are just several separate regressions: the weights come out the same.

*Animation, slide S9-1 · A weighted sum and least squares*
- Age and income enter a weighted sum, `r = w₀ + w₁x₁ + w₂x₂ + ε`, with *price paid* coming out (*for example*).
- A plot of predicted against actual price for the training cars. Each car's error is drawn as a square with the error as its side: the video's only residual squares. As the weights move toward the fit, the squares shrink together, and their total area settles at its smallest.
- The normal equations set one per weight as rows of sums, then slide into place like drawers into a cabinet, and the cabinet's front reads `XᵀX w = Xᵀr`, then `w = (XᵀX)⁻¹ Xᵀr`.
- On *several outputs*, the cabinet duplicates side by side for a second output, with the same X, solved separately.

**S9.2: New inputs from old**
- Fitting a polynomial in one input is this same calculation, with x, x squared, x cubed as the inputs.
- With two inputs, a quadratic fit adds x₁x₂, x₁² and x₂² as three more inputs. A straight-line fit in the five-input space is a curved fit in the original two.
- The new inputs needn't be powers: a sine, an exponential, anything you believe helps. These are **basis functions**, and this trick, a linear model on transformed inputs, is behind several far more flexible methods.
- The same trick works for classification: a linear boundary in the expanded space is a quadratic one in the original.

*Animation, slide S9-2 · New inputs from old*
- The data table's two input columns sprout three new columns to their right, each growing from a bud: `x₁x₂`, `x₁²`, `x₂²`. The video's only sprouting.
- **For classification:** one input axis with two classes that no single cut separates: one class sits in the middle and the other on both sides.
- The dots lift off the axis onto the parabola `(x, x²)`. A straight line now separates them. The dots drop back to the axis, the line's crossings come with them as two cuts, and the middle interval takes the first class's colour: *linear in the new space, curved in the old*.

**S9.3: Reading the weights**
- A linear model can be read. The sign of a weight says whether its input pushes the prediction up or down, with the other inputs held fixed. If the inputs share a range, the size of a weight says how much that input matters, and inputs with weights near zero can be dropped.
- *(Optional, Appendix D.)* With strongly correlated inputs, a weight's sign can even disagree with the input's own correlation with the output.

*Animation, slide S9-3 · Reading the weights*
- The fitted weights stand as signed bars from a zero line: up for *raises the prediction*, down for *lowers it*.
- On *with the other inputs held fixed*, a clamp closes on the other input's slider, and only the clamped bar's input slider moves: the prediction moves by its weight. The video's only clamp.
- On *near zero*, a short bar fades and its input column greys out.
- If the optional sentence stays (Appendix D): a green arrow, *correlation with price: +0.86*, sets beside a rose bar, *weight: −1.38*, both for the same input, labelled *illustration*.

## S10. Close (~0.8 min) *[§5.9 Notes, paragraphs 2–3; S0 callback]*

**S10.1: Trust the shape you can pay for**
- One caution: a classifier built on normal classes is sometimes called "Bayes optimal". It is optimal only if the classes really are normal and there's enough data to estimate them. A quick check: plot the inputs two at a time; for multivariate normal data, every pair looks like a roughly elliptical cloud.
- Back to the two customers: equally far by ruler, three times apart in the cloud's own terms.
- Learn the shape of the cloud, measure distance in its terms, and trust only as much shape as your data can pay for.

*Animation, slide S10-1 · Trust the shape you can pay for*
- A 4 × 4 grid of small scatter plots, every pair of four inputs from one normal sample (*illustration*). Each cell's cloud is roughly elliptical: *the quick check*.
- The grid falls away to the car-buyer cloud, A and B on the compass circle, and the numbered rings (recurring element 1). The tags `1.5` and `4.5` return.
- **The ladder** stands small beside it, all four rungs lit.
- The last line sets under them: *Learn the shape of the cloud, measure distance in its terms, and trust only as much shape as your data can pay for.*

---

## Storyboard notes (2026-12-09)

Built in `video/` (copied from *Two Thirds Sure*'s project without its audio). The narration is in `src/script/p1–p3.mjs`, and every number on screen is computed in `src/motifs.tsx` with asserts. The output is `storyboard/index.html`: 28 scenes, 152 stills, **20:40 estimated**. The estimator ran about 8 % long on the last video, so expect about 18.5 minutes once voiced. If that is too long, use the cut order in Appendix D.

Changes from the animation blocks, made while building:
- **S0-1:** the dimming counts the buyers within 0.6 units of each customer (17 near A, 0 near B, computed) and labels both.
- **S2-1:** the see-saws use the eight customers in the table: the means are 41.4 years and $59.8k.
- **S2-2:** the crease fold is drawn in 2D (a dashed diagonal, with the tile squashing across it), because CSS 3D is ruled out.
- **S2-3:** the balloon converts dollars to cents (172,800 → 17,280,000, years × money).
- **S3-1:** the regression guesses (60,000 → 71,000 → 74,000) are illustrative.
- **S4-1:** the warp is the computed whitening transformation: a rotation by the covariance's eigenvectors, then a scale by the inverse square roots of its eigenvalues. It eases back at the end of the slide.
- **S4-4:** `longShadows` streaks along (cos a, sin a) in screen coordinates (y down), so it is set from the light's direction of travel. The bell is drawn from the computed variance of the oblique projection.
- **S5-2:** the dragged point belongs to the amber class cut down to 7 examples, so the swing of the quadratic boundary is real.
- **S7-2:** on the simulated set, cross-validation favours α = 0.9, β = 0: an error of 3.2 %, against 3.3 % for quadratic and 3.7 % for linear. The differences are small and the panel is labelled *illustration*.
- **S8-1:** the chances are shown for three topics (politics, sports, fashion), not two, so "missile" has a class to favour.
- **S9-3:** the weights are shown per standard deviation of each input (age 2.7, income 6.4), plus a "postcode digit" input with a weight near 0 to fade. The sign flip is computed in `motifs.tsx`: a correlation of +0.89 against a weight of −0.82 (Appendix A.12).

## Appendix A: Facts to confirm or decide before building

All numbers were computed by script (`scratchpad/ml5/check.py`).

1. **Five points on a parabola** (pause 1). x = −2, −1, 0, 1, 2; y = 4, 1, 0, 1, 4. The covariance is mean(xy) − mean(x)·mean(y) = 0 − 0 = 0, so the correlation is exactly 0. Not in the source; it illustrates the source's sentence "the variables may be dependent (in a nonlinear way), and their correlation may be 0".
2. **Mahalanobis versus Euclidean** (cold open, pause 2). Unit variances, ρ = 0.8, so the covariance's eigenvalues are 1.8 (along the diagonal) and 0.2 (across).
   - A = (√2, √2), along: Euclidean 2, Mahalanobis √(4/1.8) = 1.4907.
   - B = (√2, −√2), across: Euclidean 2, Mahalanobis √(4/0.2) = 4.4721.
   - The ratio is exactly 3 (= √(1.8/0.2)). The video says "about 1.5" and "about 4.5".
3. **Source error: the ellipse equation's sign.** PDF p. 144 says "Remember that z₁² + 2ρz₁z₂ + z₂² = constant, for |ρ| < 1, is the equation of an ellipse. When ρ > 0, the major axis of the ellipse has a positive slope." The exponent of eq. 5.11 (which is correct) has **−2ρz₁z₂**. With the source's plus sign, ρ > 0 gives a major axis of *negative* slope: at ρ = 0.8, the radius along 45° is 0.745 and along 135° is 2.236. With the minus sign, it's the reverse, matching the text. The video shows the minus sign.
4. **Same mean** (pause 3, Exercise 7, unsolved in the source).
   - Both at the origin, equal priors, Σ₁ = 0.5·I and Σ₂ = 2·I: the boundary is the circle r² = (4/3) ln 4 = 1.848, r = 1.36. Inside, class 1 (the tight one) wins.
   - Σ₁ = diag(2, 0.5) and Σ₂ = diag(0.5, 2): equal determinants, so the boundary is x²/2 + 2y² = 2x² + y²/2, that is y = ±x. Two crossing lines. Checked at (1, 1) and (1, −1) (ties), (2, 0.5) (class 1) and (0.5, 2) (class 2).
   - A shared covariance with the same mean: the discriminants differ by the constant log P(C₁)/P(C₂), so one class wins everywhere (both everywhere tie if the priors are equal).
5. **The source's naive Bayes shares its variances.** Eq. 5.24 divides by sⱼ, the same for every class, and Table 5.1 calls this "Shared, Axis-aligned". The more common use of the name lets each class have its own variances, which gives axis-aligned *quadratic* boundaries (the source's Exercise 6). The video follows the source and says "here the variances are shared across the classes" once (S6.1).
6. **Eq. 5.24's superscript.** It writes `(xⱼᵗ − mᵢⱼ)/sⱼ`, with the training-instance superscript t, where the input being classified, `xⱼ`, is meant. A notational slip; the video writes `xⱼ`.
7. **RDA's corners** (eq. 5.29). α = β = 0 gives each class its own covariance (quadratic); α = 0, β = 1 the shared one (linear); α = 1, β = 0 gives σ²I, which is the nearest mean classifier *with equal priors* (with unequal priors, the boundary shifts). The source does not say what σ² is; it is one common variance (for example, the average of the variances). The video says "one shared variance". Friedman (1989), *Journal of the American Statistical Association* 84:165–175, is correct.
8. **Pooled covariance gives linear boundaries** (eqs. 5.21–5.23). Checked numerically: with m₁ = (0, 0), m₂ = (2, 1), a shared S with correlation 0.5, and priors 0.5 and 0.8, g₁ − g₂ equals wᵀx + w₀ with w = S⁻¹(m₁ − m₂) at five random points. Unequal priors shift the boundary toward the less likely class: confirmed.
9. **The ladder** (Table 5.1), covariance parameters only: 1, d, d(d + 1)/2, K·d(d + 1)/2. At d = 10, K = 3: 1, 10, 55, 165; the means add K·d = 30. At d = 2, K = 3: 1, 2, 3, 9; the means add 6.
10. **Counts in the text.** d variances and d(d − 1)/2 covariances (p. 140): correct. The quadratic case, K·d + K·d(d + 1)/2 (p. 149): correct.
11. **Eqs. 5.9–5.39** were checked against the page images: the bivariate density 5.11, the projections 5.13–5.15, the discriminants 5.17–5.28, the Bernoulli and multinomial estimators 5.30–5.34, and the normal equations 5.37–5.39. All correct apart from A.3 and A.6.
12. **Reading regression weights.** The source says "by looking at the signs of wⱼ, we can see whether xⱼ have a positive or negative effect on the output". That holds with the other inputs fixed. A computed example (200 points, x₂ = x₁ + noise, r = 3x₁ − x₂ + noise): x₂'s correlation with r is +0.86, but its fitted weight is −1.38 (numpy). The storyboard's own seeded run in `motifs.tsx` gives +0.89 and −0.82, and the screen shows those. The video adds "with the other inputs held fixed" (S9.3); the sign-flip sentence is optional (Appendix D).
13. **Several outputs are separate regressions.** Checked: solving for two outputs at once gives the same weights for the first as solving for it alone.
14. **"The best strategy is to discard those observations"** (p. 142). Dropping incomplete rows is the simplest strategy, but it can bias the result when whether a value is missing depends on the value (the source's own telephone example). The video says "the simplest fix", not "the best".
15. **Regression imputation versus mean imputation.** For a linear imputer, uncorrelated inputs give a slope of zero, so the prediction is exactly the column mean; weakly correlated inputs give nearly the mean. The video says "no better than the average".
16. **Zero counts.** Eqs. 5.31 and 5.34 give a probability of 0 to any word never seen in a class, and log 0 then breaks the score. The source does not mention this. Appendix D: one clause or nothing.
17. **"Bayes optimal"** (p. 161): the source's caution is used in S10.1 as it stands.
18. **People, on screen only, if at all:** Mahalanobis (1936) is not named by the source; the name is the distance's name only. Friedman (1989) for RDA, on screen if anywhere. Duda, Hart and Stork, McLachlan, Rencher, Manning and Schütze, Strang and Harville are not used.
19. **Mono glyphs.** No combining marks in JetBrains Mono (the detached macron in *Between S and G*). So no `P̂`, `p̂ᵢⱼ`, `x̄`. The estimates are written `m`, `S`, `P(Cᵢ)`, `pᵢⱼ`, with "estimated" in words where it matters. Check that `Σ`, `μ`, `ρ`, `⁻¹`, `ᵀ`, `ᵗ` and the subscripts render in mono before building.
20. **Illustrations not from the source.** Each is labelled on screen:
    - the car buyers' clouds, their ages, incomes and correlations (S0, S2.4, S5–S7, pause 2);
    - the five parabola points (pause 1);
    - the customer table's values (S1, S3);
    - the men-and-Jane table (S3.1), after the source's solution;
    - the same-mean pairs of classes (pause 3);
    - the news-word chances (S8.1);
    - the car-price regression data (S9) and, if kept, the sign-flip data (A.12);
    - the customer table's cards and their values (S1-1), the four holes and the *3 of 8 rows lost* tally (S3-1), the credit card form (S3-2);
    - the car silhouettes as prototypes and the split fourth class (S5-1);
    - the simulated two-class data set and its resamples (S7-1), and the validation-error shading on the triangle (S7-2);
    - the article sentence, the five word flags and the sports/fashion chances (S8-1), the colour examples and tallies (S8-2);
    - the 4 × 4 scatter-plot grid (S10-1).
21. **Exact things to compute by script before building:**
    - the four Gaussian contour shapes (S4.2);
    - one simulated two-class data set fitted four ways (S7.1, the source's Figure 5.7 picture), with the four boundaries computed, not drawn by hand;
    - the quadratic and linear boundaries for the car-buyer classes (S5.2, S5.3);
    - the RDA family of boundaries for a few (α, β) pairs (S7.2);
    - the regression fit and its weights (S9);
    - the Mahalanobis whitening transformation for S4-1 (rotate by the covariance's eigenvectors, scale by the inverse square roots of its eigenvalues), applied to the cloud and the grid together;
    - the 360° sweep in pause 3 from the computed radius 1.36, and the wedges from y = ±x;
    - the 1-D lifting example for S9-2 (two classes on a line, separable by a line on the parabola), with its two cuts computed.
22. **Effect checks for the storyboard.** `roughenEdges`, `gridlines`, `longShadows` and `burlap` are untested in our renderer. Test a still of each before building its scene, and check that `longShadows`' `angle` can be animated for the moving lamp (S4-4); the effect only streaks, so the projected bell is drawn from the computed variance.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Mahalanobis | ma-ha-LAH-no-bis | "Mahalanobis" (pretest; respell "Ma-ha-lah-nobis" if it stumbles) |
| covariance | co-VAIR-ee-ance | "covariance" |
| Bayes, naive Bayes | BAYZ, nah-EEV BAYZ | "naive Bayes" (pretest "naive") |
| Bernoulli | ber-NOO-lee | "Bernoulli" (pretest) |
| multivariate | multi-VAIR-ee-ate | "multivariate" |
| hyperellipsoid | hyper-ee-LIP-soid | avoided: "ellipse", "ellipsoid" |
| imputation | im-pew-TAY-shun | "imputation" |
| z-normalization | standardising | "standardising"; not "zed" or "zee" |
| μ, Σ, ρ | mu, sigma, rho | avoided in speech: "the mean", "the covariance matrix", "the correlation" |
| Σ⁻¹ | the inverse | "the inverse of the covariance matrix" |
| \|Σ\| | the determinant | "the determinant" |
| d, N, K | inputs, examples, classes | "the number of inputs", "N examples" only as "the number of examples" |
| d(d + 1)/2 | d times d plus one over two | avoided where possible: "about d squared over two" |
| XᵀX w = Xᵀr | X transpose X times w equals X transpose r | once, in S9.1 (pretest) |
| RDA | R-D-A | "regularized discriminant analysis", once in full; not abbreviated in speech |
| couture | koo-TOOR | "couture" (pretest) |
| x₁x₂, x² | x one times x two, x squared | in words |

## Appendix C: Build plan

The Remotion pipeline of *Two Thirds Sure*:
- the project in `products/measured-in-ellipses/video/`, copied from `products/two-thirds-sure/video/` with `cp -cR`, the old audio removed, and `.env` symlinked to the existing git-ignored key file;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v4 final), the STT check (`tools/stt.mjs`), render, `meta.mjs` and the thumbnail;
- a deck page, a viewer entry under Machine Learning → Chapter 5 (`viewer/catalog.py`, after Chapter 4), and a `VIDEO_INDEX.md` row.
- **Lessons carried over:**
  - Every raw `div` or `span` gets `color: C.text`.
  - No "illustration" badge at a plot's top-left, where the y-label and arrow sit.
  - Curve labels sit clear of their curves; long labels stay inside the frame's margin.
  - No combining marks in mono.
  - Centre any magnify or fisheye box on its subject.
  - Check full-size frames from the MP4, not only the contact sheet.

**Built (2026-12-09):** the per-slide animation pass: 28 slides, each with its animation under its beat. See the rules at the top and *Recurring elements*.

**Built (2026-12-09):** the storyboard: 28 scenes, 152 stills, 20:40 estimated. See *Storyboard notes*.

**Built (2026-12-09):** the video. Narration is Clyde on eleven_v4 (28 clips, 18:06); the timeline is 18:40. The STT check found only spellings: British -ise/-re forms, possessives and "colour". The MP4 is `out/measured-in-ellipses.mp4`, hard-linked as `deck/video.mp4`, with chapters, `.srt`, `deck/captions.vtt`, a thumbnail, a viewer entry (Machine Learning → Chapter 5) and a `VIDEO_INDEX.md` row. Full-size frames from the first render showed:
  - `roughenEdges`, `gridlines`, `longShadows` and `burlap` all render correctly in the encoded video;
  - the S0401 warp stretched the dots into ovals (it scaled the whole SVG group), so the points and ellipses are now transformed point by point;
  - S0902's "a straight line" label stayed after the line was gone;
  - S1001's closing card covered the axis and the progress bar, so it moved to the upper right.
  All were fixed and the video was re-rendered. Not uploaded or committed.

## Appendix D: Decisions

- **Title.** *Measured in Ellipses* is a working title, after the Mahalanobis contours. Alternatives: *Equally Far, Not Equally Strange* (the cold open); *The Shape of the Cloud*; *Trust the Shape You Can Pay For* (the one-line answer).
- **S2.4, a worked covariance matrix.** Keep as a short beat (~20 s), or fold into S2.2. Recommended: keep it short; it is the only place the viewer sees all the numbers of one matrix.
- **The sign-flip sentence** (S9.3, A.12). Recommended: keep it as one sentence. It corrects an over-simple reading of the source's claim. Alternative: only "with the other inputs held fixed" (saves ~8 s).
- **Zero counts** (A.16). Recommended: one clause in S8.1 ("in practice, a small count is added so no word gets a chance of exactly zero"), labelled as an addition to the source. Alternative: say nothing.
- **Learned distances** (S6.2, last bullet). Keep the one sentence or cut. Recommended: keep; it is the source's own idea and frames the ladder.
- **Optional asides** (each ~15 s):
  - outliers (Exercise 8, unsolved): points with a large Mahalanobis distance from their class's mean are suspects;
  - class hierarchies (Exercise 9): cats from dogs first, then breeds;
  - word pairs for ambiguity (Exercise 12): "cocktail party" against "party elections".
- **Length.** About 16–18 minutes narrated. If time is short, cut in this order:
  1. S4.4's last bullet, on projections (~15 s);
  2. S7.2's alternatives bullet (~8 s);
  3. S8.2 to one sentence (~15 s);
  4. S6.2's dot-product sentence (~8 s);
  5. S3.1's iteration sentence (~8 s);
  6. S2.4 (~20 s).
- **Exercises used:**
  - 1 (the bivariate density) → behind S4.2's standardised form;
  - 3 → S3.1;
  - 7 → pause 3;
  - 10 and 11 → S9.2.

  Not used: 2, 4, 5 and 6 (practice and derivations; 6 is cited in A.5), 8, 9 and 12 (optional asides).

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Chapter opening summary | S0.2 (in passing) |
| §5.1 data matrix, inputs and instances, iid, the loan example, scales and types, correlation, aims (simplify, explore, predict), multivariate classification and regression | S1.1 |
| §5.2 mean vector eq. 5.1, covariance eq. 5.2, covariance matrix eq. 5.3, d variances and d(d − 1)/2 covariances | S2.1–S2.2 |
| §5.2 correlation eq. 5.4; independent ⇒ zero correlation, not the reverse | S2.3, pause 1 |
| §5.2 sample mean, sample covariance, N vs N − 1, sample correlation, eqs. 5.5–5.8 | S2.1–S2.3 |
| §5.3 missing values: discard, imputation, mean imputation, regression imputation, iteration; missing as information (telephone) | S3.1–S3.2 |
| §5.4 multivariate normal eq. 5.9, Mahalanobis distance eq. 5.10, hyperellipsoids, inverse weighting, Fig. 5.1 | S4.1 |
| §5.4 bivariate case, five parameters, eq. 5.11, z-normalization, ellipse orientation, ρ = ±1 and ρ = 0, Fig. 5.2 | S4.2 (sign corrected, A.3) |
| §5.4 determinant, positive definite, singular Σ, dimensionality reduction | S4.4 (named in a clause) |
| §5.4 marginals normal, converse false, naive diagonal case eq. 5.12, projections eqs. 5.13–5.15 | S4.4, S6.1 |
| §5.5 Gaussian class likelihoods eq. 5.16, why normal, single group (mixtures), the car-buyer example | S5.1 |
| §5.5 quadratic discriminant eqs. 5.17–5.20, ML estimates eq. 5.18, parameter count, singular Sᵢ, Fig. 5.3 | S5.2 |
| §5.5 shared covariance eqs. 5.21–5.23, Mahalanobis nearest mean, prior shift, convex regions, Fig. 5.4 | S5.3 |
| §5.5 naive Bayes eq. 5.24, axis-aligned, O(d²) → O(d), Fig. 5.5 | S6.1 |
| §5.5 Euclidean, nearest mean, template matching, eqs. 5.25–5.28, dot product, learning a distance, Fig. 5.6 | S6.2 |
| Table 5.1 | S6.3 |
| §5.6 bias/variance, Fig. 5.7, small data → shared covariance, z-normalise before Euclidean, naive Bayes for small data | S7.1 |
| §5.6 RDA eq. 5.29, cross-validation, Bayesian priors, choosing among the four | S7.2 |
| §5.7 Bernoulli features, naive Bayes eqs. 5.30–5.31, document categorisation, bag of words, spam, bioinformatics | S8.1 |
| §5.7 multinomial features, dummy variables, eqs. 5.32–5.34 | S8.2 |
| §5.8 multiple/multivariate regression, eqs. 5.35–5.39, normal equations | S9.1 |
| §5.8 polynomial regression, basis functions, later methods | S9.2 (no forward reference) |
| §5.8 reading the weights, multiple outputs | S9.1, S9.3 |
| §5.9 Notes: linear algebra references | not used |
| §5.9 Notes: visualising multivariate data, pairwise scatter plots as a normality check, projection | S10.1 (the check, in passing) |
| §5.9 Notes: "Bayes' optimal classifier" caution; tests for normality and equal covariances | S10.1 |
| §5.9 Notes: discrete features in multivariate normals, dummy variables, mixed features | S8.2 (in passing) |
| Exercise 1 (bivariate density), with solution | S4.2 |
| Exercise 3 (mean imputation fails), with solution | S3.1 |
| Exercise 7 (same mean) | pause 3 (A.4) |
| Exercises 10 and 11 (quadratic fit and quadratic boundary as linear in new inputs), with solutions | S9.2 |
| Exercises 2, 4, 5, 6, 8, 9, 12 | not used, or optional asides (Appendix D) |
| References | not used |
