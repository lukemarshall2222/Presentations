# Pull Apart, Line Up
### Projections that use more than the inputs: linear discriminant analysis pulls labelled classes apart, canonical correlation analysis lines two views of the same examples up, and both end in an eigenvector problem
*An explainer for sections 6.8–6.9 of Chapter 6, "Dimensionality Reduction", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`, PDF pp. 197–207). The text layer drops the equations; they were read from the page images for the old outline (`fewer-dimensions/OUTLINE.md`, Part 3). Every number on screen is a computed one (Appendix A).*

A rendered video (Remotion, 1920×1080) of 15 scenes that reuses the recorded voiceover in `part3/deck/audio` (Clyde, `eleven_v4`, 15 files `F01.mp3` … `F15.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, on screen or in the voice, and assumes no other video. There is no series line, no "part 3 of 4" and no refresher that says "as we saw". Where the recorded voice leans on principal components (F01, F10, F13), the screen states what it needs in a few words (Appendix D).
- **No people** beyond the two names the recorded voice already says, in the names of methods: Fisher (*Fisher's criterion*, F03, F04) and Lagrange (*the Lagrange step*, F10). No authors, no citations. Anything drawn is an object, a diagram or data; the speaker in S3-1 is a pair of lips in profile, not a person.
- **Forward references are dropped on screen.** The voice is fixed, so its closing line about curved surfaces ("That calls for something else", F15) stays as said; the screen shows only why a straight projection fails, and promises nothing.
- **Every number and plot is computed,** as the old outline says: the two-class set and the two-view set are synthetic, labelled *one simulation*; the handwritten digits (1,797 images, 8 × 8) and the Iris flowers (150) are real. The old storyboard's DATA block is the record (Appendix A). Where the source and a computation disagree, the screen shows the computed form (the eigenvalue is the *squared* canonical correlation).
- **The voiceover is fixed.** Same 15 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s1 (25.36 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "variance" (26.56 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, a 200 ms advance, no end holds).
- **Two pause beats** (S2.2 and S3.4), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S1-3 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: a cloud collapsing onto a line, a direction swinging to where the classes separate, a matrix woven from a vector and itself, ten arrows closing a loop, a sky whose blue takes a caption's word with it. None is decoration.
  - At most one moving idea at a time, moving only while the narration is on it. Nothing moves while nothing is said.
  - No device is used twice in this video. The exceptions are the five recurring elements below and three callbacks named as callbacks (S1-3 returns to S0-1's cloud and needle; S3-2 reuses S3-1's coupled needles; S4-1 brings the needle back once more).
  - **The world for metaphors is magnetism and compasses:** a needle that settles with a damped swing, like poles pushing apart, iron filings tracing field lines, two coupled needles, a compass card corrected for declination, magnets that snap together only with their partner, a needle following a moved magnet. Plain diagram motion (projections, points, matrices, planes) needs no metaphor.
  - Nothing repeats the earlier signature devices (`REMOTION_GUIDE.md` §11): no conveyor, no glow on outliers, no line-to-curve morph. Nothing repeats the devices of the earlier Alpaydın videos either: the drafting compass and magnets of *Measured in Ellipses* are a drawing compass and fridge-style magnets; here the needles are magnetic compass needles and the magnets are bar magnets whose pull stands for a correlation (Appendix D). "Stamp green / red" is never a slide's main idea.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*, *one simulation*). Appendix A.12 lists these.
- **Heavy effects** (`@remotion/effects/<name>`): five, each used once, for one meaning, for a few seconds:
  - `corner-pin` (S1-1, F03): the whole plane pinned down onto the line `w`: projecting every example to one number;
  - `invert` (S1-3, F05): the within-class scatter turned to its negative as it becomes its inverse, `S_W⁻¹`;
  - `gridlines` (S2-3, F08): the 8 × 8 pixel grid laid over the average digit, with the three pixels that are blank in every image;
  - `chromatic-aberration` (S3-1, F09): one example's picture splitting into two offset copies, its two views;
  - `color-key` (S3-6, F14): keying the blue out of a picture takes the word *sky* out of its caption: the two views depend on each other.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D in S3-6 only). No `@remotion/transitions` between scenes. Effect parameters are not yet checked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 10:25 of recorded speech (625.1 s over 15 frames), about **10:35** with ~0.65 s per scene for tails and gaps. 5 sections, 15 slides. |
| **Assumed audience** | Someone who has met vectors, matrices and eigenvectors, and knows what a classifier does. Knows that principal components keep the direction of greatest spread (the video states this in S0.1). No calculus beyond "set the derivative to zero". |
| **Thesis** | An unsupervised projection keeps spread, and spread can be the wrong thing to keep. If you have **labels**, project to *separate* the classes: Fisher's criterion asks for projected means far apart over tight classes, `J(w) = (m₁ − m₂)² / (s₁² + s₂²)`, which in matrices is `wᵀS_B w / wᵀS_W w` and is maximised by `w ∝ S_W⁻¹(𝐦₁ − 𝐦₂)`; with K classes, the leading eigenvectors of `S_W⁻¹S_B`, at most K − 1 of them. If you have **two views** of the same examples, project each to *correlate* them: canonical correlation analysis finds `w` and `v` as eigenvectors of `S_xx⁻¹S_xy S_yy⁻¹S_yx` and its mirror, and the eigenvalue is the *squared* canonical correlation. Both are eigenvector problems; what changes is the matrix you ask about. |
| **One-line answer** | Tell the projection what to keep: spread, separation or correlation, and it is the same eigenvector machinery each time. |

**Terminology (all are already said in the recorded voiceover):**
- **Projection onto w:** `z = wᵀx`, one number per example. **Projected mean** `mᵢ`, **scatter** `sᵢ²`: the sum of squared distances from the class's own projected mean.
- **Fisher's criterion** `J(w)`: the squared distance between the projected means over the sum of the two scatters.
- **Between-class scatter matrix** `S_B`: with two classes, the outer product of the difference of the means with itself; with K classes, `Σᵢ Nᵢ(𝐦ᵢ − 𝐦)(𝐦ᵢ − 𝐦)ᵀ`. **Within-class scatter matrix** `S_W = Σᵢ Sᵢ`, each `Sᵢ` summing outer products of offsets from the class mean.
- **Quadratic form** `wᵀAw`. **Determinant** as spread: the product of the eigenvalues, the variances along the eigenvectors.
- **Singular** matrix: one with no inverse.
- **Two views** `x ∈ ℝᵈ`, `y ∈ ℝᵉ`; covariance blocks `S_xx`, `S_yy`, cross-covariance `S_xy`, its transpose `S_yx`.
- **Canonical correlation**, **canonical variates** `aᵢ = wᵢᵀx`, `bᵢ = vᵢᵀy`. **1-of-K code** for a class label.

### Notation on screen
- **Bold lower case is a vector, upper case a matrix:** `𝐦₁` a class mean before projection, `m₁` the same mean after projection (a number). `w`, `v` are directions; `W` is d × k.
- **Subscripts are real subscripts.** `S_W`, `S_B`, `S_xx`, `S_xy`, `S_yx`, `S_yy` in this outline mean S with a subscript W, B, xx …, set as a lowered smaller run (the old storyboard's `tspan` rule). Never `Sᵂ`, never an underscore on screen. Digit subscripts use the Unicode forms (`S₁`, `m₂`, `a₁`).
- **The formulas:**
  - `J(w) = (m₁ − m₂)² / (s₁² + s₂²) = wᵀS_B w / wᵀS_W w`
  - `S_B = (𝐦₁ − 𝐦₂)(𝐦₁ − 𝐦₂)ᵀ`, `S₁ = Σₜ (xᵗ − 𝐦₁)(xᵗ − 𝐦₁)ᵀ`, `S_W = S₁ + S₂`
  - `w ∝ S_W⁻¹(𝐦₁ − 𝐦₂)`; normal classes with a shared covariance: `w = Σ⁻¹(μ₁ − μ₂)`
  - K classes: `S_W = Σᵢ Sᵢ`, `S_B = Σᵢ Nᵢ(𝐦ᵢ − 𝐦)(𝐦ᵢ − 𝐦)ᵀ`, maximise `|WᵀS_B W| / |WᵀS_W W|`, top eigenvectors of `S_W⁻¹S_B`
  - `Corr(wᵀx, vᵀy) = wᵀS_xy v / (√(wᵀS_xx w) √(vᵀS_yy v))`; or maximise `wᵀS_xy v` with `wᵀS_xx w = 1`, `vᵀS_yy v = 1`
  - `w`: eigenvector of `S_xx⁻¹S_xy S_yy⁻¹S_yx` (d × d); `v`: of `S_yy⁻¹S_yx S_xx⁻¹S_xy` (e × e); **`λ = ρ²`, `ρ = √λ`**
- **Mono rules:** 1/2, never ½; ⇒, never ⟹; ᵀ for transpose; `−` (minus sign) in formulas.
- **Never more than ~4 lines of text** beside a plot or formula. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairlines `#343a46`, slate cards `#9aa3b5`. Figtree for words, JetBrains Mono (ligatures off) for formulas and numbers.
- **The series' colour code** (the vector kit of the old decks), kept:
  - **blue `#6aa9ff`:** class 1, and the first view `x`;
  - **gold `#ffbf5e`:** class 2, and the label *pull apart* / LDA as a method;
  - **cyan `#5fd3e0`:** measurement: the PCA direction, the cross-covariance `S_xy`, the canonical scatter, *line up*;
  - **lilac `#b39dff`:** matrices as objects (`S_B`, `S_W` tiles), the second view `y`, CCA as a method;
  - **green `#5fd99a`:** the answer: the LDA direction, checked answers;
  - **red `#ff6b6b`:** failure: mixed classes, a missing inverse, an underestimate;
  - **the ten digit classes** 0–9: blue, gold, cyan, lilac, yellow `#e8c35a`, red, green, orange `#f0845a`, slate, ink (as in the old storyboard).
- **Panels are rounded cards on the dark ground;** the camera moves only where a slide says so.

### Recurring elements
1. **The two-class cloud.** Two long, thin, parallel clouds tilted at about 30°, blue and gold, 60 points each (*one simulation*, Appendix A.2). Built in S0-1, projected in S1-1, returns in S1-3.
2. **The needle.** A compass needle on a pivot at the data's mean: the projection direction `w`. Cyan when it lies along the PCA direction (29°), green along the LDA direction (−59°), plain ink for "any w". First in S0-1; returns in S1-3 and S4-1.
3. **The rail.** The number line that projected values land on, blue strip just above it, gold just below. S0-1, S1-1, S1-3.
4. **The canonical scatter.** 150 points of `a₁ = w₁ᵀx` against `b₁ = v₁ᵀy`, cyan, a clear diagonal band (*one simulation*). S3-3, S3-4, S3-5.
5. **The countdown ring.** Top-right, empties over 4.0 s with a tick per second and a chime; on the two pause beats only.

### Running examples and data
- **The two-class cloud** (synthetic, 60 + 60 points): PCA direction at 29°, LDA direction at −59°; J = 0.0001 along PCA, 0.25 along LDA; best-threshold accuracy 49 % along PCA, 100 % along LDA (S0, S1).
- **Three classes** for the K-class scatter (S2.1): an *illustration*, positions schematic, as in the old storyboard.
- **The handwritten digits**: 1,797 images, 8 × 8 = 64 pixels, ten classes; 160 shown in the scatters. Eigenvalues of `S_W⁻¹S_B`: 7.59, 4.79, 4.45, 3.06, 2.18, 1.72, 1.13, 0.77, 0.55, then 0. `S_W` singular (rank 61 of 64; pixels 0, 32 and 39 always blank); PCA to 61 first; nearest-mean accuracy in 2-D 62 % (PCA) and 70 % (LDA) (S2).
- **The two-view set** (synthetic, 3,000 examples, 150 shown): `x = (x₁, x₂)`, `y = (y₁, y₂)`, each a rotation of one shared signal plus independent noise. Raw cross-correlations 0.32, −0.47 / 0.26, −0.35. CCA eigenvalues 0.520 and 0.0001; `w₁ ∝ (1, 0.78)`, `v₁ ∝ (0.70, −1)`; canonical correlations 0.721 and 0.01 (S3).
- **Iris** (150 flowers, 4 measurements, 3 species): CCA with 1-of-3 labels and LDA give the same plane; cosines of the principal angles between them 1.000, 1.000 (S3.6).
- **Illustrations:** speech with lips, a picture with its caption (S3.1); picture and caption, signature and iris (S3.6); a rolled-up sheet (S4.1).

### Pause beats (4 s countdown ring each)
1. **S2.2, How many dimensions?** *(old outline: "Pause 1: ten digit classes: at most how many LDA dimensions? Nine.")* The between-class scatter is a sum of K outer products, one per class, and the class means' offsets from the overall mean, weighted by class size, add up to zero. With ten digit classes and 64 pixels, at most how many dimensions can LDA give? *(Nine: K − 1. Any nine of the ten offsets determine the tenth, so `S_B` has rank at most 9 and only nine eigenvalues of `S_W⁻¹S_B` can be nonzero. On the digits: nine positive eigenvalues, 7.59 … 0.55, then zeros.)*
2. **S3.4, Eigenvalue to correlation.** *(old outline: "Pause 2: the top eigenvalue is 0.52: what is the correlation? √0.52 ≈ 0.72. Computed example.")* The top CCA eigenvalue is 0.52. What is the correlation between the two canonical variates in the scatter? *(About 0.72, the square root of 0.52; measured directly on the data, 0.721. Reading the eigenvalue as the correlation would say 0.52 and underestimate how strongly the two views move together.)*

---

## S0. Cold open (~1.0 min) *[§6.8, Fig. 6.11; §6.9 opening; PDF pp. 197, 200–201, 204]*

**S0.1: The direction PCA picks**
- Two classes, blue and gold, each a long thin cloud, lying side by side (computed, *one simulation*).
- Principal components keep the direction of greatest spread: along the clouds (29°). Projected onto it, the classes land on top of each other: the best threshold gets 49 %, no better than a coin toss.
- Turn the direction across the clouds (−59°) and the projections fall into two clean groups: 100 %.
- The wrong variance is useless. When you know the classes, ask for a direction that separates them.

*Voiceover (recorded, F01, 34.64 s; cues s1 6.72 · s2 20.24):*
> Two classes, blue and gold, each a long thin cloud, lying side by side. {s1} Principal components would keep the direction of greatest spread: along the length of the clouds. Project onto it, and the two classes land right on top of each other. A threshold on that number does no better than a coin toss. {s2} But turn the direction across the clouds, and the projections fall into two clean groups. All the variance in the world is useless if it's the wrong variance. When you know the classes, you can ask for a direction that separates them.

*Animation, slide S0-1 · The direction PCA picks*
- **The two-class cloud** (recurring element 1), *one simulation*: on "blue" (1.12 s) the blue points draw in from one end of their cloud to the other; on "gold" (1.76 s) the gold ones, both done by "side" (5.20 s).
- s1 (6.72 s): **the needle** (recurring element 2) appears on its pivot at the mean, cyan; on "greatest" (8.96 s) it turns to 29°, labelled *most spread (PCA)*, and on "length" (10.88 s) its axis line runs out along both clouds. On "Project" (12.40 s) every point drops a short perpendicular to the axis and slides along it; the axis swings down to horizontal and becomes **the rail** (recurring element 3); on "top" (15.36 s) blue and gold sit over each other along its whole length.
- On "threshold" (16.80 s) a thin ink tick sweeps the rail from left to right, a readout beside it holding the best share it has found; by "coin" (18.96 s) it has crossed and stops at **49 %**, red, with *a coin toss: 50 %* under it.
- s2 (20.24 s), **the device: a compass needle settling.** On "turn" (20.48 s) the needle is let go: it swings across, overshoots, swings back and settles with a damped wobble (a spring, about 1.2 s) at −59°, turning green as it comes to rest by "across" (21.36 s). On "projections" (23.04 s) the points drop to a second rail below; on "clean" (24.72 s) they sit in two groups, and the readout says **100 %** on "groups" (25.12 s).
- On "variance" (26.56 s) a cyan bracket spans the first rail's whole spread, *most variance*; on "wrong" (29.04 s) it greys out. On "classes" (31.20 s) a caption sets beside the green needle: *the labels choose the direction*.

**S0.2: Title: Pull Apart, Line Up**
- *Pull Apart, Line Up*: two projections that use more than the inputs alone.
- Linear discriminant analysis uses the class labels and looks for directions that pull the classes apart.
- Canonical correlation analysis uses two different views of the same examples and looks for directions along which the views line up. Both end in an eigenvector problem.

*Voiceover (recorded, F02, 23.92 s; cues s1 2.16):*
> Pull Apart, Line Up. {s1} Two projections that use more than the inputs alone. Linear discriminant analysis uses the class labels, and looks for directions that pull the classes apart. Canonical correlation analysis uses two different views of the same examples, and looks for directions along which the views line up. Both end, once again, in an eigenvector problem.

*Animation, slide S0-2 · Title: Pull Apart, Line Up*
- **The device: the two verbs as two things magnets do.** On "Pull" (0.00 s) the words *Pull* and *Apart* sit on two short bar magnets, north facing north; on "Apart" (0.48 s) they push away from each other and stop with a gap. On "Line" (1.04 s) *Line Up* sets below, over a row of seven tiny compass needles pointing every which way, which swing into one heading by about 2 s.
- s1 (2.16 s): on "projections" (2.32 s) the subtitle *Projections that use more than the inputs*.
- On "Linear" (5.68 s) the left card, gold: *pull apart · linear discriminant analysis*. On "labels" (8.40 s) a blue and a gold label tag clip to its edge; on "pull" (10.52 s) two small clouds inside it drift apart, done by "apart" (11.32 s).
- On "Canonical" (12.32 s) the right card, lilac: *line up · canonical correlation analysis*. On "views" (15.44 s) two thin panels inside it, `x` and `y`, each with a few points; on "line" (19.44 s) one straight line draws through both panels' points at once.
- On "eigenvector" (22.56 s) a footer bar joins the two cards: *an eigenvector problem*. No series line.

---

## S1. Two classes (~2.2 min) *[§6.8, eqs. for J(w), S_B, S_W and the solution; Figs. 6.10–6.11; PDF pp. 197–201]*

**S1.1: Far means, tight classes**
- Project every example onto `w`: each becomes one number, `z = wᵀx`.
- Two things matter: the projected class means `m₁`, `m₂` should be far apart, and each class should be tightly bunched: its scatter `sᵢ²`, the sum of squared distances from its own projected mean, small.
- Fisher's criterion: `J(w) = (m₁ − m₂)² / (s₁² + s₂²)`, big when the classes are far apart compared with how spread out they are.

*Voiceover (recorded, F03, 39.36 s; cues s1 25.36):*
> So what makes a direction good? Project every example onto w, so each becomes a single number, z equals w transpose x. Two things matter. The two class means, after projection, should be far apart. And each class, after projection, should be tightly bunched: its scatter, the sum of squared distances from its own mean, should be small. {s1} Put them together as a ratio: the squared distance between the projected means, over the sum of the two scatters. That's Fisher's criterion, J of w. Big when the classes are far apart compared with how spread out they are.

*Animation, slide S1-1 · Far means, tight classes*
- The two-class cloud (recurring element 1) on its plane, with the needle (recurring element 2) in plain ink, labelled `w`. On "direction" (1.24 s) the needle appears; on "good" (1.68 s) a small `?` beside it.
- **`corner-pin`, the video's only one: projecting is pinning the plane onto a line.** On "Project" (2.64 s) the plane turns so `w` lies level; then `corner-pin` drags its two top corners down and its two bottom corners up towards `w`'s line (from `y = 0` and `1` to about `0.48` and `0.52`), so the whole plane folds into a thin band: every point slides straight across onto the line. The band is flat by "number" (6.56 s); the effect is off and **the rail** (recurring element 3) takes its place, blue strip above, gold below.
- On "z" (7.52 s) `z = wᵀx` sets over the rail, with *one number per example*.
- On "means" (12.80 s) each strip's mean drops in as a tall tick, `m₁` blue, `m₂` gold; on "far" (15.08 s) a green double arrow stretches between them, `|m₁ − m₂|`. On "tightly" (18.84 s) a bracket spans each strip (±2 standard deviations, computed); on "scatter" (20.64 s) they are labelled `s₁²` and `s₂²`, and on "small" (24.32 s) *small*.
- s1 (25.36 s): the ratio assembles from the pieces on screen. On "squared" (27.40 s) the double arrow lifts into a numerator, `(m₁ − m₂)²`; on "over" (30.00 s) a fraction bar draws; on "scatters" (31.04 s) the two brackets fall into the denominator, `s₁² + s₂²`; on "J" (34.00 s) `J(w) =` sets in front. On "far" (36.68 s) the numerator is underlined *far apart*, and on "spread" (38.16 s) the denominator *over tight*.

**S1.2: Scatter matrices**
- Write both parts with the means before projection. The projected means are `wᵀ𝐦₁` and `wᵀ𝐦₂`, so `(m₁ − m₂)² = wᵀS_B w`, with `S_B = (𝐦₁ − 𝐦₂)(𝐦₁ − 𝐦₂)ᵀ`, the between-class scatter matrix.
- One class's projected scatter is `wᵀS₁w`, with `S₁ = Σₜ (xᵗ − 𝐦₁)(xᵗ − 𝐦₁)ᵀ`; adding the classes, `s₁² + s₂² = wᵀS_W w`, with `S_W = S₁ + S₂`, the within-class scatter.
- So `J(w) = wᵀS_B w / wᵀS_W w`: a ratio of two quadratic forms in `w`.
- Computed on the two-class cloud: `𝐦₁ − 𝐦₂ = (−0.92, 1.24)`, `S_B = [0.85 −1.14; −1.14 1.53]`; `S₁ = [125.4 73.8; 73.8 49.7]`, `S₂ = [173.5 97.1; 97.1 60.6]`, `S_W = [298.9 170.8; 170.8 110.3]`.

*Voiceover (recorded, F04, 48.80 s; cues s1 22.00 · s2 44.04):*
> Both parts can be written with matrices, using the means before projection. The projected means are w transpose m one and w transpose m two, so their squared difference is w transpose S B w, where S B, the between-class scatter matrix, is the outer product of the difference of the means with itself. {s1} Likewise, one class's projected scatter is w transpose S one w, where S one sums the outer products of each example's offset from its class mean. Add the two classes, and the denominator is w transpose S W w, with S W, the within-class scatter, equal to S one plus S two. {s2} So Fisher's criterion is a ratio of two quadratic forms in w.

*Animation, slide S1-2 · Scatter matrices*
- On "before" (3.20 s) the two class means before projection stand as small column vectors, `𝐦₁ = (−0.68, 0.43)` blue and `𝐦₂ = (0.24, −0.80)` gold. On "transpose" (6.48 s) `wᵀ𝐦₁` sets, on "two" (9.68 s) `wᵀ𝐦₂`; on "squared" (10.80 s) `(wᵀ𝐦₁ − wᵀ𝐦₂)²` writes and, on "between-class" (16.36 s), rewrites itself as `wᵀ S_B w`.
- **The device: a matrix woven from a vector and itself.** On "outer" (18.56 s) the difference `𝐦₁ − 𝐦₂ = (−0.92, 1.24)` stands as a column at the left of an empty 2 × 2 frame; on "product" (18.88 s) a copy of it lies down as a row along the top; from "difference" (19.52 s) each cell fills with its row entry times its column entry, one cell after another, by "itself" (20.76 s): `0.85, −1.14 / −1.14, 1.53`, positive cells lilac, negative ones a dull red. The finished tile is labelled `S_B`, *one vector times itself*.
- s1 (22.00 s): on "S" (26.16 s) `wᵀS₁w` sets. On "sums" (28.56 s) the same weave runs in miniature for the blue examples: a small 2 × 2 tile for each one's offset from `𝐦₁`, the 60 tiles dropping onto a pile that totals `S₁ = [125.4 73.8; 73.8 49.7]` by "mean" (32.08 s).
- On "Add" (33.04 s) the gold class's tile `S₂ = [173.5 97.1; 97.1 60.6]` slides in beside it; on "within-class" (39.84 s) the two merge into one lilac tile `S_W`, and on "plus" (42.40 s) `S_W = S₁ + S₂` sets under it, with `[298.9 170.8; 170.8 110.3]`.
- s2 (44.04 s): on "ratio" (45.84 s) `J(w) = wᵀS_B w / wᵀS_W w`; on "quadratic" (46.88 s) the four `w`s, two around each tile, tint green together: the same `w` on both sides of both matrices.

**S1.3: The answer**
- Take the derivative of `J` with respect to `w` and set it to zero: a scalar factor drops out, and `w ∝ S_W⁻¹(𝐦₁ − 𝐦₂)`. Only the direction matters.
- On the cold-open data: `J` is 0.0001 along the PCA direction and 0.25 along this one; classification goes from 49 % to 100 %.
- If both classes are normal with the same covariance matrix, this is exactly the optimal linear discriminant, `w = Σ⁻¹(μ₁ − μ₂)`. Without that assumption it is still a good direction to project onto, and any classifier can follow.

*Voiceover (recorded, F05, 45.20 s; cues s1 16.32 · s2 29.76):*
> Take the derivative of J with respect to w, set it to zero, and a scalar factor drops out. What's left says w points along S W inverse times the difference of the means. Only the direction matters, so that's the answer. {s1} On the two thin clouds from the start, the criterion is almost exactly zero along the direction P-C-A chose, and about a quarter along this one. Classification goes from forty-nine percent to a hundred. {s2} If both classes are normal with the same covariance matrix, this direction is exactly the optimal linear discriminant. But you don't need that assumption to use it. It's simply a good direction to project onto, and afterwards you can use any classifier you like.

*Animation, slide S1-3 · The answer*
- On "derivative" (0.40 s) `dJ/dw = 0` sets. On "scalar" (4.72 s) the result line appears with one factor boxed, `(𝐦₁ − 𝐦₂)ᵀw / wᵀS_W w`, labelled *just a number*; on "drops" (5.52 s) the box falls away below the frame. On "points" (8.24 s) what is left: `w ∝ S_W⁻¹(𝐦₁ − 𝐦₂)`.
- **`invert`, the video's only one: the inverse as a negative.** Beside the formula, `S_W` is drawn as its ellipse: long along the clouds (axes in ratio √42 ≈ 6.5 : 1, at 31°, computed). On "inverse" (9.76 s) the panel turns to its photographic negative (amount 0 → 1 over 0.3 s), and while it is negative the ellipse's long and short axes trade lengths: `S_W⁻¹` keeps the axes and inverts their lengths. On "difference" (10.96 s) the panel turns back (off by about 11.3 s) and the arrow `𝐦₁ − 𝐦₂` passes through the new ellipse and comes out bent, green, at −59°, by "means" (11.60 s).
- On "direction" (13.04 s) the green arrow grows to twice its length and shrinks to half while its line stays put; on "answer" (15.28 s) it settles into the needle (recurring element 2).
- s1 (16.32 s), **callback to S0-1:** the two-class cloud and both needles return, and a ring of bearings draws round the pivot, so each needle reads off a compass card: cyan 29°, green −59°. On "zero" (20.80 s) `J = 0.0001` sets by the cyan needle; on "quarter" (24.24 s) `J = 0.25` by the green; on "forty-nine" (27.36 s) `49 %` (red) under the cyan, on "hundred" (28.76 s) `100 %` under the green.
- s2 (29.76 s): on "normal" (30.80 s) a Gaussian ellipse outlines each class, *illustration*; on "same" (31.64 s) the blue one slides across onto the gold one and fits it exactly: *one shared covariance*. On "optimal" (35.28 s) `optimal: w = Σ⁻¹(μ₁ − μ₂)` sets. On "don't" (37.52 s) the ellipses fade and the green direction stays; on "classifier" (43.92 s) a threshold tick drops onto the green rail between the two groups, *any classifier*.

---

## S2. Many classes (~2.4 min) *[§6.8, K > 2 classes, the rank of S_B, singular S_W; Fig. 6.12; PDF pp. 201–204]*

**S2.1: More than two classes**
- With K classes, project to k dimensions with a d × k matrix `W`. Within-class scatter, as before: `S_W = Σᵢ Sᵢ`, each class around its own mean.
- Between-class scatter: how the class means spread round the overall mean, `S_B = Σᵢ Nᵢ(𝐦ᵢ − 𝐦)(𝐦ᵢ − 𝐦)ᵀ`, weighted by class size.
- After projection both are k × k. Spread of a matrix: its determinant, the product of its eigenvalues (the variances along its eigenvectors). Maximise `|WᵀS_B W| / |WᵀS_W W|`; the solution is the eigenvectors of `S_W⁻¹S_B` with the largest eigenvalues.

*Voiceover (recorded, F06, 49.76 s; cues s1 11.84 · s2 23.60):*
> With more than two classes, we project to k dimensions with a matrix W. The within-class scatter is the same idea as before: add up each class's scatter around its own mean. {s1} The between-class scatter now measures how the class means spread around the overall mean: for each class, the outer product of its mean's offset, weighted by the number of examples in that class. {s2} After projection, both scatters become k by k matrices. To measure the spread of a matrix, use its determinant, the product of its eigenvalues, which are the variances along its eigenvectors. So maximise the determinant of the projected between-class scatter, over that of the projected within-class scatter. The solution: the eigenvectors of S W inverse S B with the largest eigenvalues.

*Animation, slide S2-1 · More than two classes*
- Three class clouds, blue, gold and lilac, each with its mean `𝐦₁`, `𝐦₂`, `𝐦₃` (*illustration*, positions schematic). On "matrix" (3.60 s) `W` stands beside them as a tall, thin d × k block.
- On "add" (8.48 s) each cloud's scatter outline lifts off its cloud; the three outlines slide to one centre and stack into a single lilac outline, `S_W = Σᵢ Sᵢ`, by "mean" (10.80 s).
- s1 (11.84 s), **the device: iron filings lining up along field lines.** On "overall" (15.92 s) the overall mean `𝐦` lands as a small round pole, green, among a light scatter of short grey filings. On "outer" (18.44 s) the filings turn and slide into three straight runs from the pole to the three class means, done by "offset" (19.76 s); on "weighted" (20.48 s) each run thickens by its class size `Nᵢ` (*for example* 50, 30 and 20). `S_B = Σᵢ Nᵢ(𝐦ᵢ − 𝐦)(𝐦ᵢ − 𝐦)ᵀ` sets beside them.
- s2 (23.60 s): on "k" (26.00 s) both scatter tiles pass through `W` and come out small, `WᵀS_B W` and `WᵀS_W W`, k × k. On "determinant" (30.28 s) one tile opens into its ellipse with its two axes; on "product" (31.56 s) the axes swing to the sides of a rectangle `λ₁ × λ₂`, its area shaded: `|·| = λ₁λ₂`, *spread*.
- On "maximise" (36.72 s) two such rectangles stack as a fraction, large over small: `|WᵀS_B W| / |WᵀS_W W|`. On "solution" (43.72 s) `eigenvectors of S_W⁻¹S_B` sets, and on "largest" (48.16 s) the top ones are ringed.

**S2.2: Your turn: how many dimensions?** *(pause 1)*
- `S_B` is a sum of K outer products, one per class, but the class means' offsets from the overall mean, weighted by class size, add up to zero. Ten digit classes, 64 pixels: at most how many dimensions can LDA give? *[countdown ring, 4 s]*
- Reveal: **nine, K − 1.** Any nine of the ten offsets determine the tenth, so `S_B` has rank at most 9, and only nine eigenvalues can be nonzero.
- On the digits, computed: nine positive eigenvalues of `S_W⁻¹S_B`, 7.59, 4.79, 4.45, 3.06, 2.18, 1.72, 1.13, 0.77, 0.55, then zeros.

*Voiceover (recorded, F07, 44.04 s; cues s1 25.00; gap 4.0 s at 21.00):*
> Your turn. The between-class scatter is a sum of K outer products, one per class. But the class means' offsets from the overall mean, weighted by class size, add up to zero, so they aren't independent. With ten digit classes and sixty-four pixels, at most how many dimensions can L-D-A give you? <gap 4> {s1} Nine. K minus one. Any nine of the ten offsets determine the tenth, so the between-class scatter has rank at most nine, and only nine eigenvalues can be nonzero. On the digits, that's exactly what happens: nine positive eigenvalues, then zeros.

*Animation, slide S2-2 · Your turn: how many dimensions?*
- On "sum" (3.04 s) `S_B = Σᵢ Nᵢ(𝐦ᵢ − 𝐦)(𝐦ᵢ − 𝐦)ᵀ` sets; on "one" (5.04 s) ten thin rank-one tiles line up under it, one per digit class, in the ten digit colours.
- **The device: ten arrows that close a loop.** On "offsets" (7.76 s) ten arrows fan out from the overall mean to the ten digit class means (computed, in the digits' first two LDA dimensions). On "weighted" (9.68 s) each arrow scales by its class size `Nᵢ`. On "add" (11.12 s) they slide head to tail, one after another, and on "zero" (11.68 s) the last head lands on the first tail: a closed ten-sided loop, `Σᵢ Nᵢ(𝐦ᵢ − 𝐦) = 0`.
- On "ten" (14.80 s) the question card sets, centre-left: *Ten digit classes, 64 pixels. At most how many dimensions can LDA give?*, complete by "you" (20.56 s). **The countdown ring** (recurring element 5) empties from 21.0 s to 25.0 s in the top-right corner; nothing else moves.
- s1 (25.00 s): on "Nine" (25.00 s) the answer, green: *nine: K − 1*. On "Any" (27.48 s) nine arrows of the loop brighten; on "tenth" (30.00 s) the tenth turns dashed, its tail and head both pinned by the others: *fixed by the other nine*. On "rank" (33.00 s) `rank S_B ≤ 9`.
- On "digits" (38.28 s) a strip of ten empty cells; on "positive" (41.40 s) the computed eigenvalues fill the first nine, left to right, `7.59 4.79 4.45 3.06 2.18 1.72 1.13 0.77 0.55`; on "zeros" (43.24 s) the tenth reads `0`.

**S2.3: Digits, pulled apart**
- The handwritten digits in two dimensions (computed, 160 shown). Left: the first two principal components, which ignore the labels. Right: the first two LDA dimensions: tighter, more separate groups.
- A nearest-mean classifier in just these two dimensions (all 1,797 digits): 62 % with PCA, 70 % with LDA, and LDA has seven more dimensions to use.
- A snag: LDA needs `S_W⁻¹`, and here it doesn't exist. Three pixels on the edge of the grid are blank in every image, so `S_W` is singular (rank 61 of 64). Fix: PCA first, dropping the directions with no variance (to 61), then LDA. But don't let PCA cut so far that LDA has nothing left to work with.

*Voiceover (recorded, F08, 50.08 s; cues s1 7.52 · s2 26.48):*
> Here are the handwritten digits in two dimensions. On the left, the first two principal components, which ignore the labels. {s1} On the right, the first two L-D-A dimensions. The classes form tighter, more separate groups. A nearest-mean classifier working in just these two dimensions gets sixty-two percent right with P-C-A, and seventy with L-D-A, and there are seven more L-D-A dimensions to use. {s2} One practical snag. L-D-A needs the inverse of the within-class scatter, and here it doesn't exist: three pixels on the edge of the grid are blank in every image, so the matrix is singular. The fix is to run P-C-A first, dropping the directions with no variance, then L-D-A. Just don't let P-C-A cut so far that L-D-A has nothing left to work with.

*Animation, slide S2-3 · Digits, pulled apart*
- On "handwritten" (0.60 s) the left panel fills with the 160 digits as coloured numerals at their first-two-principal-component positions (computed); on "ignore" (6.08 s) a caption under it, *labels not used: the colours are for us*.
- s1 (7.52 s), **the device: the same digits flying to new places.** On "right" (7.84 s) each numeral lifts off the left panel, leaving a faint copy behind, and flies to its LDA position in the right panel, class by class, all landed by "dimensions" (10.00 s). On "tighter" (12.16 s) the right panel's axes label *two LDA dimensions*.
- On "sixty-two" (18.24 s) a badge under the left panel, `62 %`; on "seventy" (20.88 s) one under the right, `70 %`, with *nearest mean, 2-D, all 1,797 digits*. On "seven" (23.20 s) seven faint axis cards fan out behind the right panel, numbered 3 to 9.
- s2 (26.48 s): on "inverse" (29.44 s) `S_W⁻¹` sets; on "doesn't" (32.48 s) its `⁻¹` is crossed out in red.
- **`gridlines`, the video's only one: the pixel grid.** On "three" (33.76 s) the average of all 1,797 images appears large and soft grey; on "grid" (35.04 s) `gridlines` lays the 8 × 8 pixel grid over it (grid size = image width / 8, hairline colour); on "blank" (35.72 s) the three cells that are 0 in every image (pixels 0, 32 and 39: the top-left corner and both ends of the fifth row) are outlined red. The effect is off by about 38.5 s; on "singular" (38.08 s) `S_W: rank 61 of 64, singular`. On "first" (40.96 s) a bar of 64 dimensions is cut at 61 (*PCA first*) and an LDA arrow runs from the cut to 9; on "far" (47.44 s) the cut slides left towards 9 and the LDA stretch shrinks to a sliver, red by "nothing" (48.84 s): *not too far*.

---

## S3. Two views (~4.2 min) *[§6.9; PDF pp. 204–207]*

**S3.1: Two views of one thing**
- Sometimes each example comes with two kinds of measurement: the sound of someone speaking and a film of their lips; a picture on the web and its caption.
- The first view is `x` with d numbers, the second `y` with e numbers. Neither is a label: both are inputs, so this is still unsupervised.
- Covariances in four blocks: `S_xx` within the first view, `S_yy` within the second, the cross-covariance `S_xy` between them, and `S_yx`, its transpose.
- The question: which combination of `x` moves most in step with which combination of `y`?

*Voiceover (recorded, F09, 47.84 s; cues s1 25.04):*
> Now a different situation. Sometimes each example comes with two kinds of measurement. When someone speaks, you can record the sound, and also film their lips. A picture on the web comes with a caption. Call the first view x, with d numbers, and the second y, with e numbers. Neither is a label: both are inputs, so this is still unsupervised. {s1} The covariances come in four blocks: S x x within the first view, S y y within the second, and the cross-covariance S x y between them, with S y x its transpose. The question canonical correlation analysis asks is: which combination of x moves most in step with which combination of y?

*Animation, slide S3-1 · Two views of one thing*
- On "example" (3.48 s) one example card in the centre: a pair of lips in profile with a sound wave in front of them (*illustration*).
- **`chromatic-aberration`, the video's only one: one example, two views.** On "two" (4.40 s) the card's colour channels slip apart sideways (amount 0 → about 40 px, angle 0°), so one picture becomes two offset copies; on "sound" (8.56 s) the left copy settles as a blue card, *x: the sound*, a waveform; on "lips" (10.24 s) the right copy as a lilac card, *y: the lips*, three mouth shapes. The effect is off by about 10.8 s.
- On "picture" (11.28 s) a second pair sets below: a small landscape picture (blue card) and its caption (lilac card), *illustration*. On "x" (15.12 s) `x ∈ ℝᵈ` under the blue column; on "y" (17.84 s) `y ∈ ℝᵉ` under the lilac one. On "Neither" (19.92 s) an empty label slot with a dash between them, *no label: both are inputs*; on "unsupervised" (23.64 s) *unsupervised*.
- s1 (25.04 s): an empty 2 × 2 block frame. On "S" (27.84 s) `S_xx` fills the top-left (blue, d × d); on "S" (30.48 s) `S_yy` the bottom-right (lilac, e × e); on "cross-covariance" (33.24 s) `S_xy` the top-right (cyan, d × e); on "transpose" (38.16 s) a copy of `S_xy` flips across the diagonal into the bottom-left as `S_yx = S_xyᵀ`.
- **The device: two coupled compass needles.** On "question" (39.72 s) a blue needle (`x`) and a lilac needle (`y`) appear on two pivots side by side (*illustration*). On "moves" (44.80 s) the blue needle swings and the lilac one swings with it, a beat behind, in step; on "step" (45.52 s) a caption: *which combination of x moves with which combination of y?*

**S3.2: The criterion, and the answer**
- Project `x` onto `w` and `y` onto `v`, and make the projections as correlated as possible: `Corr(wᵀx, vᵀy) = wᵀS_xy v / (√(wᵀS_xx w) √(vᵀS_yy v))`.
- Stretching `w` or `v` doesn't change a correlation, so fix both projected variances at 1 and maximise the covariance `wᵀS_xy v`.
- The Lagrange step gives two eigenvector problems: `w` of `S_xx⁻¹S_xy S_yy⁻¹S_yx`, `v` of the mirror-image product `S_yy⁻¹S_yx S_xx⁻¹S_xy`; the two share their nonzero eigenvalues.
- Careful: the eigenvalue is not the correlation but its square. `λ = ρ²`, and the canonical correlation is `ρ = √λ` (corrected from the source, Appendix A.1).

*Voiceover (recorded, F10, 56.48 s; cues s1 26.08 · s2 46.08):*
> Project x onto a direction w and y onto a direction v, and make the two projections as correlated as possible. Correlation is the covariance, w transpose S x y v, divided by the two standard deviations. Since stretching w or v doesn't change a correlation, you can fix both projected variances at one and just maximise the covariance. {s1} The same Lagrange step as in principal components gives two eigenvector problems: w is an eigenvector of S x x inverse S x y S y y inverse S y x, and v of the mirror-image product. The two matrices have the same nonzero eigenvalues. {s2} And here's a point that's easy to get wrong. The eigenvalue is not the correlation; it's the correlation squared. The canonical correlation is its square root.

*Animation, slide S3-2 · The criterion, and the answer*
- **Callback to S3-1:** the two coupled needles stand at the left. On "w" (1.76 s) the blue one is labelled `w`; on "v" (4.24 s) the lilac one `v`. On "correlated" (6.56 s) `maximise Corr(wᵀx, vᵀy)` sets; on "covariance" (9.60 s) the numerator `wᵀS_xy v` (cyan) writes, and on "divided" (13.76 s) a fraction bar and the denominator `√(wᵀS_xx w) √(vᵀS_yy v)`.
- **The device: a stretch that changes nothing.** On "stretching" (17.20 s) the `w` needle grows to twice its length; a `×2` appears in the numerator and a `×2` in the denominator, and the two strike each other out by "change" (19.28 s). On "fix" (20.96 s) a unit ring draws round each pivot and both needles snap to it: `wᵀS_xx w = 1`, `vᵀS_yy v = 1`; on "covariance" (24.60 s) the fraction's denominator drops away, leaving `maximise wᵀS_xy v`.
- s1 (26.08 s): on "Lagrange" (26.48 s) the two constraints join the objective with a multiplier each (`Lagrange` named as the step, nothing more). On "eigenvector" (32.32 s) `w: eigenvector of S_xx⁻¹S_xy S_yy⁻¹S_yx` writes in blue, *d × d*. On "mirror-image" (40.40 s) a vertical hairline mirror drops beside it and the product reflects through it, every `x` subscript turning to `y` and every `y` to `x`, to read `v: eigenvector of S_yy⁻¹S_yx S_xx⁻¹S_xy` in lilac, *e × e*. On "same" (43.44 s) a bracket joins them: *same nonzero eigenvalues λ₁ ≥ λ₂ ≥ …*.
- s2 (46.08 s): on "wrong" (47.68 s) an amber tag, *careful*. On "not" (49.92 s) `λ ≠ ρ`. On "squared" (52.56 s) a cyan segment of length `ρ` (no value, *illustration*) sweeps up into a square; the square's area is shaded and labelled `λ = ρ²`. On "square" (55.52 s) `ρ = √λ` sets under it.

**S3.3: Hidden in the mixtures**
- A computed example with two numbers in each view (*one simulation*, 3,000 examples). The four correlations between an `x` variable and a `y` variable: 0.32, −0.47, 0.26, −0.35. None is stronger than 0.47: the views seem barely related.
- CCA finds a combination of the `x`s, `a₁ ∝ x₁ + 0.78 x₂`, and of the `y`s, `b₁ ∝ 0.70 y₁ − y₂`, with top eigenvalue 0.52. The second eigenvalue is essentially zero.
- Plotted against each other, `a₁` and `b₁` show a clear diagonal band: the relationship was there all along, spread across the variables.

*Voiceover (recorded, F11, 36.40 s; cues s1 14.24 · s2 25.80):*
> Here's an example with two numbers in each view. Look at the four correlations between an x variable and a y variable: none is stronger than 0.47. You might conclude the two views barely relate. {s1} But C-C-A finds a combination of the x's, and a combination of the y's, whose top eigenvalue is 0.52. The second is essentially zero. {s2} Plot the first combination of x against the first combination of y, and there's a clear diagonal band. The relationship was there all along, just spread across the variables.

*Animation, slide S3-3 · Hidden in the mixtures*
- On "two" (1.28 s) two blue chips `x₁ x₂` and two lilac chips `y₁ y₂`, *one simulation*. On "four" (3.76 s) a 2 × 2 table opens between them, rows `x₁ x₂`, columns `y₁ y₂`, its cells reading `0.32  −0.47 / 0.26  −0.35`, each with a short bar for its size on a 0–1 scale. On "none" (8.00 s) a dashed line drops across all four bars at 0.47, and on "0.47" (9.28 s) it is clear that no bar passes it. On "barely" (12.88 s) a caption, *barely related?*
- s1 (14.24 s), **the device: a table that folds into one cell.** On "combination" (16.16 s) weights write onto the row labels, `1.00 · x₁` and `0.78 · x₂`, and the two rows slide together into one row, `a₁`; on "y's" (18.88 s) the columns take `0.70 · y₁` and `−1.00 · y₂` and slide together into one column, `b₁`. The table is one cell; on "0.52" (21.20 s) it reads `λ₁ = 0.520`. On "second" (23.52 s) a faint second cell slides out beside it, and on "zero" (24.64 s) it reads `λ₂ ≈ 0.0001`.
- s2 (25.80 s), **the canonical scatter** (recurring element 4), **revealed by magnetic viewing film.** On "Plot" (25.80 s) the axes draw, `a₁` blue along the bottom and `b₁` lilac up the side; the plot area is blank. On "clear" (30.32 s) a sheet of green viewing film (the kind that shows a magnet's hidden poles, *illustration*) slides across the plot from left to right, and wherever it passes the 150 computed points show through; on "band" (31.28 s) the film lifts away and the points stay, cyan: a diagonal band.
- On "relationship" (32.56 s) the band is untouched; on "spread" (34.72 s) the two weightings, `x₁ + 0.78 x₂` and `0.70 y₁ − y₂`, are underlined on their axes: *the link was spread across the variables*.

**S3.4: Your turn: eigenvalue to correlation** *(pause 2)*
- The top eigenvalue is 0.52. What is the correlation between the two canonical variates in the scatter? *[countdown ring, 4 s]*
- Reveal: **about 0.72, the square root of 0.52.** Measured directly on the data: 0.721.
- Reading the eigenvalue as the correlation would say 0.52, and underestimate how strongly the two views move together.

*Voiceover (recorded, F12, 31.47 s; cues s1 12.43; gap 4.0 s at 8.44):*
> Your turn. The top eigenvalue is 0.52. What's the correlation between the two canonical variates in that scatter? <gap 4> {s1} About 0.72: the square root of 0.52. Measured directly on the data, the correlation is 0.721. If you'd read the eigenvalue as the correlation, you'd have said 0.52, and underestimated how strongly the two views move together.

*Animation, slide S3-4 · Your turn: eigenvalue to correlation*
- The canonical scatter (recurring element 4) holds still on the left. On "top" (1.48 s) a question card sets at centre-right, *top CCA eigenvalue: 0.52*; on "correlation" (5.12 s) its second line, *correlation of a₁ and b₁?*, complete by "scatter" (7.76 s). **The countdown ring** (recurring element 5) empties from 8.44 s to 12.43 s in the top-right corner; nothing else moves.
- s1 (12.43 s), **the device: a compass card corrected for declination.** A half compass card on the right is graduated 0 to 1 for correlation (*illustration*: as a compass reading must be corrected from magnetic north to true north, the eigenvalue must be corrected to a correlation). On "About" (12.43 s) a dim needle stands at 0.52, *reading: the eigenvalue*; on "0.72" (12.91 s) a green needle swings from it to 0.72, and on "square" (14.91 s) the arc between them is labelled `√`, *the correction*.
- On "Measured" (17.79 s) a small tick marks 0.721 on the card's rim, and on "0.721" (20.51 s) the label *measured on the data: 0.721* sets beside it; the green needle sits on the tick.
- On "eigenvalue" (23.47 s) the dim needle is outlined red, *read as the correlation*; on "underestimated" (28.11 s) the arc from 0.52 to 0.72 shades red: *underestimate*.

**S3.5: Canonical variates**
- Keep the top k pairs of directions; each example becomes k pairs of numbers, `aᵢ = wᵢᵀx` and `bᵢ = vᵢᵀy`, the canonical variates. At most `min(d, e)` pairs.
- They are tidy: different `a`s are uncorrelated with each other, and each `a` correlates only with its own partner `b`. Here the first pair correlates at 0.72 and the second at 0.01.
- How many to keep: as with principal components, look at how much of the total each eigenvalue carries, and keep enough to hold on to the correlation. Here, one pair. The pairs become the new, smaller representation.

*Voiceover (recorded, F13, 45.20 s; cues s1 28.32):*
> Keep the top k pairs of directions, and each example becomes a set of pairs of numbers, a sub i and b sub i, called canonical variates. There can be at most as many pairs as the smaller of d and e. They're tidy: different a's are uncorrelated with each other, and each a is correlated only with its own partner b. Here the first pair correlates at 0.72 and the second at just 0.01. {s1} So how many to keep? The same way as with principal components: look at how much of the total each eigenvalue carries, and keep enough to hold on to the correlation. Here, one pair. The pairs then become the new, smaller representation, ready for whatever comes next.

*Animation, slide S3-5 · Canonical variates*
- On "pairs" (1.12 s) `aᵢ = wᵢᵀx` (blue) and `bᵢ = vᵢᵀy` (lilac) set side by side; on "variates" (8.72 s) the name, *canonical variates*.
- On "most" (10.56 s) a column of five blue slots (`d = 5`) and a column of three lilac slots (`e = 3`), *for example*; on "smaller" (12.00 s) the slots pair off across, top down, until the lilac column runs out, leaving two blue slots unpaired: `k ≤ min(d, e)`.
- **The device: magnets that pull only on their partner, as hard as they correlate.** On "tidy" (14.48 s) four small bar magnets, `a₁`, `a₂` (blue) and `b₁`, `b₂` (lilac). On "uncorrelated" (16.24 s) `a₁` and `a₂` are nudged towards each other and drift back apart: no pull. On "partner" (20.24 s) each `a` turns its pole towards its own `b`. On "0.72" (23.44 s) `a₁` snaps onto `b₁` with a click; on "0.01" (26.40 s) `a₂` creeps a hair towards `b₂` and stops, a wide gap left. Under them, the 4 × 4 correlation grid of `a₁ a₂ b₁ b₂` fills: `0.72` for `a₁, b₁`, `0.01` for `a₂, b₂`, 0 elsewhere (computed).
- s1 (28.32 s): on "total" (33.60 s) one bar is split by the eigenvalues, 0.520 and about 0.0001: the first segment is nearly all of it; on "carries" (34.96 s) it is labelled *share of the total*. On "one" (38.96 s) the snapped pair `a₁ b₁` stays and `a₂`, `b₂` fade.
- On "representation" (42.16 s) a short table slides in, one row per example with two numbers, `(a₁, b₁)`, under the heading *the new representation*.

**S3.6: When to use it**
- CCA only makes sense when the two views really depend on each other. Pictures and captions do: the word *sky* comes with a lot of blue.
- A person's signature and the pattern of their iris have no reason to be related; reduce each view separately.
- A neat connection: if the second view is the class label as a one-of-K code, CCA finds exactly the same directions as linear discriminant analysis. On the Iris flowers the two methods give the same plane (cosines of the angles between the planes 1.000, 1.000).

*Voiceover (recorded, F14, 32.00 s; cues s1 17.60):*
> C-C-A only makes sense when the two views really depend on each other. Pictures and captions do: the word sky comes with a lot of blue. But a person's signature and the pattern of their iris have no reason to be related. For those, reduce each view separately. {s1} And a neat connection. If the second view is the class label, written as a one-of-K code, C-C-A finds exactly the same directions as linear discriminant analysis. On the Iris flowers, the two methods give the same plane.

*Animation, slide S3-6 · When to use it*
- On "depend" (3.44 s) a heading, *only when the views depend on each other*. On "Pictures" (4.80 s) a small picture, blue sky over green hills, with its caption card under it, *sky over the hills* (*illustration*).
- **`color-key`, the video's only one: take the blue away and the word goes with it.** On "lot" (8.24 s) `color-key` keys the sky's blue out of the picture (key colour = the sky's blue, similarity ramped up over 0.3 s), so the sky drops away to the dark ground; on "blue" (8.56 s) the word *sky* fades out of the caption at the same moment. Both come back together by about 10.2 s: the two views carry the same thing.
- On "signature" (10.40 s) a second pair: a signature stroke and an iris pattern (*illustration*). On "no" (12.56 s) the signature redraws as a different scrawl while the iris stays exactly as it was: nothing moves with it. On "separately" (16.16 s) each gets its own arrow into its own smaller box, *reduce each on its own*.
- s1 (17.60 s): on "label" (21.12 s) an Iris species tag, *setosa*; on "one-of-K" (22.16 s) it turns into the code `(1, 0, 0)`, one slot per species. On "same" (25.44 s) two translucent planes in CSS 3D, one labelled *CCA*, one *LDA*, at different tilts (*illustration*); from "Iris" (28.88 s) they turn towards each other and, on "plane" (31.68 s), they lie in one: `cosines 1.000, 1.000` (computed on the 150 flowers).

---

## S4. Outro (~0.7 min) *[the chapter's linear methods side by side; no new source pages]*

**S4.1: Spread, separation, correlation**
- Three projections, three questions. No labels: principal components keep the spread (eigenvectors of `S`). Labels: linear discriminant analysis pulls the classes apart, in at most K − 1 dimensions (`S_W⁻¹S_B`). Two views: canonical correlation analysis lines them up, and its eigenvalues are squared correlations (`S_xx⁻¹S_xy S_yy⁻¹S_yx`, `λ = ρ²`).
- Each is an eigenvector problem; what changes is the matrix you ask about.
- All of them project along straight lines; data on a curved surface, rolled up or folded, is squashed by a straight projection.

*Voiceover (recorded, F15, 39.92 s; cues s1 27.08 · s2 38.00):*
> Three projections, three questions. With no labels, principal components keep the spread. With labels, linear discriminant analysis pulls the classes apart, in at most K minus one dimensions. With two views, canonical correlation analysis lines them up, and its eigenvalues are squared correlations. Each one is an eigenvector problem; what changes is the matrix you ask about. {s1} All of them project along straight lines. If the data lies on a curved surface, rolled up or folded, a straight projection squashes it. That calls for something else. {s2} Pull apart, line up.

*Animation, slide S4-1 · Spread, separation, correlation*
- Three cards across the top. On "principal" (4.36 s) PCA, cyan: *no labels: keep the spread*, `eigenvectors of S`; on "linear" (7.84 s) LDA, gold: *labels: pull the classes apart*, `S_W⁻¹S_B`, `≤ K − 1`; on "canonical" (15.60 s) CCA, lilac: *two views: line them up*, `S_xx⁻¹S_xy S_yy⁻¹S_yx`, `λ = ρ²`.
- **The device: one needle, three magnets** (the needle, recurring element 2, for the last time). The needle stands on its pivot below the cards. On "spread" (5.68 s) a small bar magnet slides under the PCA card and the needle turns to it; on "apart" (10.40 s) the magnet moves under the LDA card and the needle follows; on "up" (17.68 s) it moves under the CCA card and the needle follows again. On "matrix" (25.52 s) the three matrices on the cards underline in turn: *same needle (an eigenvector), a different magnet (the matrix)*.
- s1 (27.08 s): the cards dim. On "curved" (30.96 s) a rolled-up sheet of points appears, a spiral strip (*illustration*); on "straight" (34.00 s) a straight line draws under it; on "squashes" (34.92 s) the points drop straight onto the line and the turns of the roll land on top of each other. Nothing is named or promised; on "else" (37.12 s) the squashed strip dims.
- s2 (38.00 s): on "Pull" (38.00 s) the title returns, *Pull Apart, Line Up*, complete on "line" (39.12 s). No series line.

---

## Appendix A: Facts and corrections

The old outline's computations were made in scratch scripts (`p3data.py`) that are no longer on hand; their outputs are kept in the DATA block of `part3/storyboard/frames.js`, which is the record for every number below. The few numbers new to this outline (A.3, A.4) were computed from that DATA block.
1. **Correction 2 of the old outline (§6.9), the one that bears on this part.** The source says the amount of correlation equals the shared eigenvalue λ₁. The eigenvalue of `S_xx⁻¹S_xy S_yy⁻¹S_yx` is the *squared* canonical correlation: in the example, eigenvalue 0.520, correlation 0.721 = √0.520. On screen in S3.2 (*careful*), the pause S3.4 and the outro.
2. **The two-class cloud** (DATA `ldaA`, `ldaB`): 60 + 60 points, two long thin parallel classes tilted at about 30°. PCA direction `(0.8729, 0.4879)`, 29°; LDA direction `(0.5104, −0.8599)`, −59°. J = 0.0001 along PCA, 0.2478 along LDA (S1.3 says *about a quarter*, shown as 0.25). Accuracy with the best threshold: 49 % (0.4917) along PCA, 100 % along LDA.
3. **Scatter matrices of the two-class cloud** (computed from DATA for S1.2): `𝐦₁ = (−0.68, 0.43)`, `𝐦₂ = (0.24, −0.80)`, `𝐦₁ − 𝐦₂ = (−0.92, 1.24)`; `S_B = [0.85 −1.14; −1.14 1.53]`; `S₁ = [125.36 73.76; 73.76 49.73]`, `S₂ = [173.50 97.06; 97.06 60.59]`, `S_W = [298.86 170.82; 170.82 110.32]` (sums, not averages). `S_W⁻¹(𝐦₁ − 𝐦₂)` normalised is `(−0.5105, 0.8599)`: the LDA direction of A.2 up to sign.
4. **`S_W` as an ellipse** (S1.3): eigenvalues 399.7 and 9.48, ratio 42.2, axis lengths in ratio √42.2 ≈ 6.5; long axis at 30.6°. `S_W⁻¹` has the same axes with reciprocal lengths.
5. **The K − 1 bound** (§6.8): `S_B` is a sum of K rank-one matrices and only K − 1 are independent, so its rank is at most K − 1. On the digits, the eigenvalues of `S_W⁻¹S_B` are 7.585, 4.791, 4.450, 3.062, 2.178, 1.722, 1.131, 0.769, 0.546, then 0.0 (DATA `ldaDigEig`).
6. **The digits** (additions in the old production notes): the 1,797-image 8 × 8 set. `S_W` is singular: pixels 0, 32 and 39, on the edge of the grid, are blank in every image, so `S_W` has rank 61 of 64 (DATA `digRankSw`). PCA to 61 dimensions comes first (`ldaDigKeep`). In 2-D, nearest-mean accuracy is 62 % with PCA and 70 % with LDA (0.618, 0.703). The scatters show 160 digits (DATA `digPCA`, `digLDA`). The average image in S2.3 and the ten class offsets in S2.2 are to be computed from the same set at build time (the class sizes are about 180 each).
7. **The two-view example** (addition in the old production notes): 3,000 examples, each view a rotation of one shared signal plus independent noise. Raw cross-correlations `x₁y₁ 0.32`, `x₁y₂ −0.47`, `x₂y₁ 0.26`, `x₂y₂ −0.35` (DATA `ccaCorr`): none exceeds 0.47. CCA eigenvalues 0.52023 and 0.0001; canonical correlations 0.721 and 0.01; `w₁ ∝ (1, 0.78)`, `v₁ ∝ (0.70, −1)`. The scatter shows 150 points of `(a₁, b₁)` (DATA `ccaAB`). The first eigenvalue's share of the total is above 99.9 %.
8. **CCA with 1-of-K labels gives LDA** (§6.9): checked on Iris, the two 2-D subspaces coincide, principal-angle cosines 1.000, 1.000 (DATA `ccaLdaCos`).
9. **Optimality** (§6.8): when `p(x|Cᵢ) ~ N(μᵢ, Σ)`, the linear discriminant has `w = Σ⁻¹(μ₁ − μ₂)`, and Fisher's direction matches it; the source adds that a threshold can then be computed too (not voiced, not shown).
10. **Not voiced, not shown:** the source's citations (Rencher 1995; Hardoon, Szedmak and Shawe-Taylor 2004; Bach and Jordan 2005), the test of whether `S_xy = 0`, the generative reading of CCA as hidden variables, and CCA for more than two sets.
11. **The three-class picture** in S2.1 is schematic, as in the old storyboard (*illustration*); its class sizes 50, 30, 20 are *for example*.
12. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the bar magnets and the row of tiny needles (S0-2);
    - the damped needle and the coin-toss line (S0-1);
    - the shared-covariance ellipses and the bearing ring (S1-3);
    - the three classes, the filings and the class sizes (S2-1);
    - the 64-dimension bar (S2-3);
    - the lips and sound wave, the landscape and caption, the coupled needles (S3-1);
    - the length-ρ square (S3-2);
    - the viewing film (S3-3);
    - the compass card and the declination arc (S3-4);
    - the five and three slots, the bar magnets (S3-5);
    - the sky picture and caption, the signature and iris, the two planes (S3-6);
    - the needle and moving magnet, the rolled-up sheet (S4-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part3/tools/gen-narr.mjs` (`SPOKEN`) and `part3/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| PCA | "P-C-A" (`SPOKEN`) | F05, F08 |
| LDA | "L-D-A" (`SPOKEN`) | F07, F08 |
| CCA | "C-C-A" (`SPOKEN`) | F11, F14 |
| `z = wᵀx` | "z equals w transpose x" | F03 |
| `J(w)` | "J of w" | F03 |
| `wᵀ𝐦₁` | "w transpose m one" | F04 |
| `wᵀS_B w`, `S_B` | "w transpose S B w", "S B" | F04 |
| `S₁`, `S₂` | "S one", "S two" | F04 |
| `S_W`, `S_W⁻¹` | "S W", "S W inverse" | F04, F05, F06 |
| `S_W⁻¹S_B` | "S W inverse S B" | F06 |
| `S_xx`, `S_yy`, `S_xy`, `S_yx` | "S x x", "S y y", "S x y", "S y x" | F09, F10 |
| `wᵀS_xy v` | "w transpose S x y v" | F10 |
| `aᵢ`, `bᵢ` | "a sub i", "b sub i" | F13 |
| K − 1 | "K minus one" | F07, F15 |
| 1-of-K | "one-of-K" | F14 |
| 64 | "sixty-four" | F07 |
| 49 %, 62 %, 70 % | "forty-nine percent", "sixty-two percent", "seventy" | F05, F08 |
| 0.47, 0.52, 0.72, 0.721, 0.01 | written as digits in the script ("0.47" …) | F11, F12, F13 |
| d, e, k | "d", "e", "k" | F06, F09, F13 |
| Fisher's criterion | "Fisher's criterion" | F03, F04 |
| Lagrange | "Lagrange" | F10 |
| Iris | "Iris" | F14 |

No audio tags are used in this part's narration.

## Appendix C: Build plan

A Remotion project in `products/fewer-dimensions/part3/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/` (`package.json`, `tools/`, `public/`, `src/` except `scenes/`; node_modules as an APFS clone of a working install). Its `new-video.mjs` is wired to `verified-rust/partN`; run an adapted copy, or do its steps by hand. **Swap the palette** in `src/kit.tsx` (`C`) to this series': text `#ebe7e0`, dim `#8b919c`, line `#343a46`, slate `#9aa3b5`, blue `#6aa9ff`, gold `#ffbf5e`, cyan `#5fd3e0` (new key, in place of teal), lilac `#b39dff`, green `#5fd99a`, red `#ff6b6b`, yellow `#e8c35a`, orange `#f0845a`, paper `#c9ced6`; the ten digit colours as a `DIGIT` array. Drop `verus.tsx`; write `motifs.tsx` for the five recurring elements (the two-class cloud, the needle with its damped spring and bearing ring, the rail with strips, the canonical scatter, the countdown ring) and a subscript-text helper that sets `S_W`-style names with a real lowered subscript.
2. **Audio.** Copy `part3/deck/audio/F01.mp3 … F15.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 15 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene its `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F15`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s from the end of one voice to the start of the next and no end holds. Each animation step is keyed by a cue name (`'s1'`) or a recorded time key (`'12.4s'`) taken from the word quoted in this outline; a helper `at('Project')` that finds a word's start in the scene's `words` keeps scene code readable, with the outline's time as a check.
4. **Pauses.** F07 and F12 each have one 4.0 s gap (at 21.00 and 8.44 s). The countdown ring runs exactly over the gap, top-right; every other element in those scenes is frozen for its duration.
5. **Data.** Read every plotted number from the DATA block of `storyboard/frames.js` (load it as `new-video.mjs` does). Compute at build: the digits' average image and ten weighted class offsets (S2.2, S2.3), with `sklearn.datasets.load_digits`, checking rank 61 and the eigenvalues of Appendix A.5; the `S_W` ellipse (A.4).
6. **Heavy effects** (`@remotion/effects/<name>` through the kit's `Fx` wrapper, `<HtmlInCanvas width height effects={[…]}>`), each on its own layer and for a few seconds:
   - `corner-pin` (S1-1): `topLeft`, `topRight`, `bottomRight`, `bottomLeft` in UV, animated from the unit square to a thin band about `w`'s line;
   - `invert` (S1-3): `amount` 0 → 1 → 0 on the `S_W` panel only;
   - `gridlines` (S2-3): `gridSize` = image width / 8, `lineWidth`, `lineColor` hairline, over the average digit;
   - `chromatic-aberration` (S3-1): `amount` 0 → ~40 px → 0, `angle` 0;
   - `color-key` (S3-6): `keyColor` = the sky's blue, `similarity` ramped, `smoothness`, `spillSuppression`, on the picture only (the caption's fade is plain DOM).
   **Parameters are unchecked:** the names above come from a glance at the `.d.ts` files; test each on a full-size still before building its scene.
7. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, nothing top-right while the ring is up, labels on every illustration, real subscripts); then render to `out/pull-apart-line-up.mp4` (1920×1080). Expected length about 10:35.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build notes (Remotion storyboard, 2026-12-09).** All five heavy effects were used as planned, each gated to its window with parameters clamped to their ranges (`corner-pin` UV in [0, 1]; `invert` amount in [0, 1]; `gridlines` gridSize 60 = 480 / 8, lineWidth ≥ 0; `chromatic-aberration` amount 0 → 40 px, angle 0; `color-key` keyColor `#4f8fe0`, similarity 0 → 0.32). Data: `video/tools/mkdata.mjs` copies the DATA block into `video/src/data.json`; `video/tools/digits.py` adds the average digit, the blank pixels (0, 32, 39), the class sizes (174–183) and the ten class means in the first two LDA dimensions, and checks rank 61 and the eigenvalues of A.5; `motifs.tsx` recomputes A.2–A.4 from the two-class cloud and asserts them. Deviations from the animation text:
   - S0-1: the readout shows the share correct with the threshold *at the tick* and the tick stops at the midway threshold, labelled *threshold midway*. A running best over all thresholds can never fall below 50 %, so it could not end on the recorded 49 % (which is the midway-threshold accuracy of A.2).
   - S1-1: "any w" is drawn at −35°. After the band flattens, the rail widens (about 2.4×) and shifts right so the means and brackets read; the ratio assembles below the rail.
   - S1-3: the computed bend is small: `𝐦₁ − 𝐦₂` points along −53°, `S_W⁻¹(𝐦₁ − 𝐦₂)` along −59°, so the arrow turns only 6°; it is labelled *the −59° direction*. The J and accuracy readings sit in a column right of the compass card, not at the needle tips. The shared-covariance ellipses are the pooled covariance `S_W / 118` (2σ) at each class mean. A short green rail (the points projected on the LDA direction) appears on "project" (41.12 s) so the threshold tick on "classifier" has a rail to land on.
   - S2-1: the three outlines merge into one lilac ellipse for `S_W`; the scatter tiles are squares; the fraction of rectangles builds at the left, the determinant rectangle becoming the denominator.
   - S2-2: the class sizes are nearly equal (174–183), so the weighting step barely changes the arrows; they are drawn as `Nᵢ / mean(N)` times the class-mean offsets, slightly enlarged, with *× Nᵢ* beside them.
   - S2-3: the `gridlines` colour is cyan, not the hairline grey, which was invisible on the grey average image; the line width fades to 0 from 38.0 s to 38.5 s.
   - S3-2: the two Lagrange multipliers are written α and β.
   - S3-3: the 0.47 line is a short dashed mark on each of the four bars (the bars sit in two columns, so one straight line cannot cross all four).
   - S3-5: *the new representation* lists the first three computed `(a₁, b₁)` pairs of the canonical scatter (standardised); the correlation grid shows 1 on its diagonal.
   - S4-1: a caption *all of them: straight lines* sets on "straight" (28.4 s).
   - S3-4 (review fix): the dial numbers 0.5 and 0.75 sit outside the arc (0.75 beside a shortened 0.721 tick, *measured on the data* moved right), so neither needle covers a number anywhere in its sweep (0.52 to the 0.77 overshoot).
   - S4-2 (review fix): everything from the summary layout, headline included, fades fully out from "else" (37.12 s, gone by 37.7 s) before *Pull Apart,* sets on "Pull" (38.0 s), the first word after the summary sentence ends.

## Appendix D: Decisions

- **Title.** *Pull Apart, Line Up*, the old deck's title, which the recorded voice says at the start and end.
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F10 (S3.2): "The same Lagrange step as in principal components". It points at a derivation this video doesn't show. On screen only the step itself (constraints joined with multipliers), with no "as in PCA".
  - F13 (S3.5): "The same way as with principal components". The same kind of pointer; the screen shows the eigenvalue shares directly.
  - F01 (S0.1): "Principal components would keep the direction of greatest spread". It assumes the viewer knows the method, but the sentence itself says what it does, and the screen labels the direction *most spread (PCA)*. Fine as is.
  - F15 (S4.1): "That calls for something else." A soft tease of methods outside the video; it names no video. On screen nothing is named or promised.
  - People: "Fisher's criterion" (F03, F04) and "the same Lagrange step" (F10) name people in the standard names of a criterion and a method. Kept on screen only as those names.
- **On screen versus the old reveal.js deck:**
  - The same pictures and numbers, redrawn at 1920×1080. Its static cards become the devices in Appendix F; nothing in its data changes.
  - The old title card's two boxes are kept (S0-2), with the two verbs drawn as what magnets do.
  - S1.2 adds the computed `S_B`, `S₁`, `S₂` and `S_W` of the two-class cloud (Appendix A.3), which the old deck did not show.
  - S2.2 adds the closing loop of ten weighted offsets, and S2.3 the average digit with its 8 × 8 grid; both are computed from the digits at build time.
  - S3.2's square of side ρ carries no value, so it doesn't give away the answer to the pause two scenes later.
  - S3.3's table that folds into one cell, S3.5's pair of slot columns (5 and 3, *for example*) and S3.6's two planes are new; the planes are an illustration of a fact checked numerically.
- **The world, against earlier videos.** *Measured in Ellipses* used a drafting compass and magnets. This video's compass is a magnetic compass needle, used as the recurring projection direction; its magnets are bar magnets that repel (S0-2), pull only on a partner (S3-5) or steer the needle (S4-1). The world was assigned, so they are kept, each once.
- **Subscripts.** The old storyboard set `S_W` with a lowered `tspan`; the remake must too. The outline writes `S_W` only as shorthand.

## Appendix E: Coverage

| Frame | Slide | Old outline beats (`fewer-dimensions/OUTLINE.md`, Part 3) | Book section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 3.1 Cold open: PCA's blind spot | §6.8, Fig. 6.11 | 200–201 |
| F02 | S0.2 | 3.1 (title) | §6.8, §6.9 openings | 197, 204 |
| F03 | S1.1 | 3.2 Fisher's criterion | §6.8, Fig. 6.10 | 197–199 |
| F04 | S1.2 | 3.3 Scatter matrices | §6.8 | 199–200 |
| F05 | S1.3 | 3.4 The answer | §6.8, Fig. 6.11 | 200–201 |
| F06 | S2.1 | 3.5 K classes | §6.8 | 201–203 |
| F07 | S2.2 | 3.6 Pause 1 | §6.8 | 203 |
| F08 | S2.3 | 3.7 Digits after LDA; singular `S_W` | §6.8, Fig. 6.12 | 203–204 |
| F09 | S3.1 | 3.8 Two views | §6.9 | 204–205 |
| F10 | S3.2 | 3.9 The criterion; 3.10 Eigenvectors again | §6.9 | 205 |
| F11 | S3.3 | 3.10 (computed example) | §6.9 | 205 |
| F12 | S3.4 | 3.11 Pause 2 | §6.9 | 205 |
| F13 | S3.5 | 3.12 Canonical variates | §6.9, Fig. 6.13 | 205–206 |
| F14 | S3.6 | 3.12 When to use; CCA with 1-of-K gives LDA | §6.9 | 206–207 |
| F15 | S4.1 | 3.13 Outro | (recap) | — |

Not used, as in the old outline: the threshold `w₀` under the normal assumption, the remark that `S_W` divided by N is the pooled variance, the test for `S_xy = 0`, the generative (hidden-variable) reading of CCA, CCA for more than two sets of variables, and the citations.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (two-class cloud, needle, rail, canonical scatter, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a compass needle let go, settling with a damped swing across the clouds; a threshold sweep that never beats a coin toss | — |
| S0-2 | the two verbs as magnet behaviour: like poles pushing apart, a row of needles swinging into line | — |
| S1-1 | the plane pinned down onto `w`'s line; the ratio assembled from arrow and brackets | `corner-pin` |
| S1-2 | a matrix woven from a vector and itself; 60 offset tiles piling into `S₁` | — |
| S1-3 | the within-class ellipse as a negative, axes trading lengths, bending the arrow; bearings on a compass card (callback S0-1) | `invert` |
| S2-1 | iron filings lining up from the overall mean to the class means; determinant as a rectangle's area | — |
| S2-2 | ten weighted offset arrows laid head to tail, closing a loop; the tenth pinned by the other nine | — |
| S2-3 | the same digits flying from the PCA panel to the LDA panel; the 8 × 8 grid with three dead pixels | `gridlines` |
| S3-1 | one example's picture splitting into two offset copies; two coupled compass needles | `chromatic-aberration` |
| S3-2 | a stretch whose ×2 cancels; a product reflected in a mirror; a side swept into a square | — |
| S3-3 | a correlation table folding into one cell; magnetic viewing film revealing the band | — |
| S3-4 | a compass card corrected for declination, 0.52 → 0.72 | — |
| S3-5 | bar magnets that snap only onto their partner, as hard as they correlate | — |
| S3-6 | keying out the sky's blue takes *sky* out of the caption; two planes turning into one | `color-key` |
| S4-1 | one needle following a magnet from card to card; a rolled sheet squashed by a straight projection | — |
