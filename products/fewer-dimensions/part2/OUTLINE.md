# Hidden Causes, Faithful Maps
### One eigenvector trick, four readings: coordinates from similarities, hidden causes behind the inputs, any table split into thin factors, and a map from a table of distances
*An explainer for Chapter 6, "Dimensionality Reduction", sections 6.4–6.7 (feature embedding, factor analysis, singular value decomposition and matrix factorisation, multidimensional scaling) of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 181–197 (`material/intro-ML.pdf`). The chapter's shared outline is `products/fewer-dimensions/OUTLINE.md`, Part 2. Every number below was computed by the old deck's data script (Appendix A).*

A rendered video (Remotion, 1920×1080) of 20 scenes that reuses the recorded voiceover in `part2/deck/audio` (Clyde, `eleven_v4`, 20 files `F01.mp3` … `F20.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, a chapter, a section, a figure or an exercise, on screen or in the voice, and it assumes no other video: no series line, no "part 2", no "as we saw". Where it leans on an idea from outside (principal components), the screen restates it in one line (S1-1).
- **No people beyond what the recorded voice already names.** The voice names two customers, Dev and Cara; they appear as row labels only. The other two customers are *#1* and *#2*. No authors, no psychologists behind the "general factor", no puppeteer: the marionettes are wooden tokens on strings, never figures, and no hand ever holds a control bar. The forty "faces" are blank grey tiles with an oval outline, labelled *illustration*.
- **Forward references are dropped on screen.** The voice is fixed, so its one tease (F20: "which directions pull the classes apart?") stays as said; the screen shows only a *no labels* tag and promises nothing (Appendix D).
- **Every number and plot is computed,** as the chapter's outline requires: the twelve cities' great-circle distances and their classical MDS map, centred Iris, the one-factor test battery (labelled *one simulation, 2,000 rows*), the random 40 × 1000 rank check (*one simulation*), and the 4 × 5 purchase table. The recomputed values are used where the source differs (Appendix A).
- **The voiceover is fixed.** Same 20 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (35.12 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "projection" (43.28 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S1.4, S2.4 and S4.4), found by the `<gap 4>` in their recorded voiceover. During each 4.0 s gap the amber countdown ring in the top-right corner empties and nothing else moves; nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a pair of edges zipping into a square, a string pinched against another to drop its product, a control cross turning under fixed points, margins peeling off a table. None is decoration.
  - At most one moving idea at a time; it moves only while the narration is on it; nothing moves during a countdown.
  - No device is used twice in this video. The exceptions are the five recurring elements below and two callbacks named as callbacks (S2-4 reuses S2-2's variance gauge; S5-1 reopens S0-2's theatre, placards and curtain).
  - **The world is puppetry:** the hidden factors are a marionette's control bar behind a valance, the inputs hang from it on strings, a loading is a string's thickness, rotation is the control cross turning, the four methods are placards flown in on lines, and the footlights and the curtain belong to the same toy theatre. Plain diagram motion (points, projections, matrices, maps) needs no metaphor and gets none.
  - **Devices already used in the earlier videos from this book, and so ruled out:** conveyors, glow on outliers, the line-to-curve morph, count-ups, card flips, camera push-ins and pans, path morphs, cast or long shadows, taut strings between frame edges, falling blocks, scissors, the compass, the folding rule, the heat table, leashes, lassos, the rubber band, magnets, tally marks, ballot boxes, rain and weather. Numbers appear when said; they never count up.
  - Green and red verdicts are never a slide's main idea.
  - **The five heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning, for a few seconds:
    - `evolve`: the city map drawing itself in from the distance table (S0-1);
    - `noise`: each input's own noise, ε, as a grain with its own seed on each hanging token (S2-1);
    - `lut`: "nonnegative", a lookup table that maps every negative (rose) tone to zero, so only additive parts survive (S3-3);
    - `shrinkwrap`: the configuration of points wrapped into one rigid package, slid, turned and flipped without changing a distance (S4-1);
    - `fractal-noise`: the mountains and lakes that road distances would have to detour round (S4-3).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`). Parameters of the heavy effects are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.4 lists these.
  - **Mono rules:** 1/2, never ½; ⇒, never ⟹; ᵀ for transpose; subscripts are real subscripts (`vᵢⱼ`, `bᵣₛ`, `d²ᵣ·`; any letter without a Unicode subscript is set with `<sub>`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:32 of recorded speech (932.2 s over 20 frames), about **15:45** with ~0.65 s per scene for tails and gaps. 6 sections, 20 slides. |
| **Assumed audience** | Someone who has met vectors, matrices and eigenvectors and knows what a classifier does, but has not studied dimensionality reduction. Knows, or accepts in one line, that principal components are the eigenvectors of the data's covariance. No calculus. |
| **Thesis** | The eigen-machinery behind principal components can run on the N × N matrix of similarities instead of the d × d covariance, and its eigenvectors are then the new coordinates themselves (feature embedding). It can be read generatively: a few hidden factors plus each input's own noise explain the covariance (factor analysis). It can factor any table into two thin ones (the singular value decomposition, matrix factorisation). And it can turn a table of distances into a map (multidimensional scaling), by way of the same similarity matrix. |
| **One-line answer** | One eigenvector trick, four readings: similarities give coordinates, hidden causes explain the covariance, any table splits into thin factors, and distances become a map. |

**Terminology (all already in the recorded voiceover; on screen at first use):**
- **Centred data matrix X:** N rows (examples) by d columns (inputs), each column's mean subtracted.
- **Feature embedding:** taking the eigenvectors of the N × N matrix XXᵀ as the new coordinates; XXᵀ holds the dot products (similarities) between examples.
- **Factor analysis:** hidden **factors** z (k of them, unit normals, uncorrelated), **factor loadings** V (d × k), each input's **specific variance** ψᵢ; the **common** part of a variance is the sum of its squared loadings.
- **Rotation:** replacing V by VT for an orthogonal T; **orthogonal** (factors kept at right angles) or **oblique** (allowed to correlate). **Factor scores:** each example's place in factor space, by regression.
- **Singular value decomposition:** X = VAWᵀ, with **singular values** aᵢ = √λᵢ; a **rank-one** table is one column times one row.
- **Matrix factorisation:** X ≈ FG with two thin tables; **latent semantic indexing** (documents × words), **nonnegative** factorisation (parts), recommendation (filling gaps).
- **Multidimensional scaling (MDS):** placing points so their straight-line distances match given ones; **double centring** turns squared distances into dot products. **Sammon mapping:** a nonlinear map fitted to keep distances, short ones weighted more.

### Notation on screen
- **Shapes:** `X` (N × d), `XᵀX` (d × d), `XXᵀ` (N × N); `w` an eigenvector of `XᵀX`, `λ` its eigenvalue; `Xw` the coordinates; unit eigenvector `v = Xw / √λ`, coordinates `Xw = √λ · v`.
- **Factor model:** `x − μ = Vz + ε`; `Σ = VVᵀ + Ψ`; `Var(xᵢ) = Σⱼ vᵢⱼ² + ψᵢ`; `Cov(x₁, x₂) = v₁₁v₂₁ + v₁₂v₂₂`; `Cov(x, z) = V`; parameters `d(d + 1)/2` versus `dk + d`.
- **Rotation and scores:** `(VT)(VT)ᵀ = V T Tᵀ Vᵀ = VVᵀ`; `Z = X S⁻¹ V`.
- **SVD and factorisation:** `X = V A Wᵀ`; `X = Σᵢ aᵢ vᵢ wᵢᵀ`; `X ≈ F G`.
- **MDS:** `d²ᵣₛ = ‖xʳ − xˢ‖² = bᵣᵣ + bₛₛ − 2bᵣₛ`, `bᵣₛ = (xʳ)ᵀxˢ`; `bᵣₛ = 1/2 (d²ᵣ· + d²·ₛ − d²·· − d²ᵣₛ)`, a dot meaning an average; `B = XXᵀ`; coordinates `√λⱼ cⱼ`; Sammon stress `Σ (‖zʳ − zˢ‖ − ‖xʳ − xˢ‖)² / ‖xʳ − xˢ‖²`.
- **No more than ~4 lines of prose** beside a formula, table or plot. Lists build one item at a time.

### Visual language
- **Ground and type,** the series' look: near-black ground #16181d, warm paper-white ink #ebe7e0, dim ink #8b919c, Figtree for words, JetBrains Mono (ligatures off) for formulas and numbers.
- **The series' colour code** (the vector kit of the old deck, `storyboard/draw.js`), kept:
  - **blue #6aa9ff:** data points and vectors, the data matrix `X`, the input tokens x₁ … x₄;
  - **amber #ffbf5e:** scalars and coefficients: eigenvalues, singular values, loadings, the marionette's control bar (the factors), and the countdown ring;
  - **cyan #5fd3e0:** measurement: distances, dot products, `XᵀX`, the city dots;
  - **violet #b39dff:** matrices as machines: `XXᵀ`, `V`, `A`, `Wᵀ`, `F`, `G`;
  - **slate #9aa3b5:** grids, cards, the valance and the theatre; specific variance ψ;
  - **rose #ff6b6b:** slips and errors (the λ-for-√λ ghost, overstated loadings, negative entries);
  - **green #5fd99a:** checked answers and the takeaway; **paper #c9ced6:** plain numbers.
- **Strings** are thin paper-white lines; a string's thickness is its loading. Wood is drawn in amber outline, never textured.
- **The ground stays calm.** Panels are rounded cards; nothing drifts when nothing is said.

### Recurring elements
1. **The marionette rig.** An amber control bar (one per factor) hidden behind a slate valance, with paper-white strings running down to blue wooden tokens x₁ … x₄; string thickness = loading. Built in S2-1; two bars in S2-2; one bar and four tests in S2-3; one string in S2-4; the two-bar control cross as axes in S2-5; in miniature in S5-1. Teased in S0-1.
2. **The three matrix shapes.** `X` a tall blue rectangle, `XᵀX` a small cyan square, `XXᵀ` a large violet square. Built in S1-1; carry S1-2, S1-3; meet in the SVD (S3-1); the violet square lands on `B` in S4-2.
3. **The twelve-city map.** Cyan dots with names, from classical MDS on great-circle distances (computed), north-up. Evolves in at S0-1; raw and turned in S4-3; mirrored in S4-4; a miniature in S5-1.
4. **The purchase table.** Four customers (*#1*, *#2*, Cara, Dev) by five products (flour, sugar, water, balls, shoes), with its thin factors F (baking, sport) and G. S3-2 and S3-3.
5. **The countdown ring.** Amber, 4 s, top-right, on the three pause beats only.

### Running examples and data sets
- **Twelve European cities** (Lisbon, Madrid, Dublin, London, Paris, Zurich, Rome, Berlin, Helsinki, Athens, Istanbul, Moscow): great-circle distances in km (Lisbon–Madrid 503, London–Paris 343, Lisbon–Moscow 3,906); classical MDS eigenvalues 14.27, 6.83, 0.03 (millions of km²), two dims hold 99.9 %; raw map tilted 14°, turned north-up by a rotation (no mirror); all 66 distances back within 18 km (S0-1, S4-2, S4-3, S4-4).
- **Iris, centred** (150 × 4): eigenvalues of `XᵀX` 630.0, 36.2, 11.7, 3.6, the same four for `XXᵀ` then 146 zeros (S1-2); singular values 25.10, 6.01, 3.41, 1.88 (S3-1); MDS on Euclidean distances equals PCA to 2.4 × 10⁻¹⁴, up to sign (S4-5).
- **Forty face photos** of 256 × 256 = 65,536 pixels (the source's example; drawn as blank tiles): `XᵀX` would be 65,536 × 65,536 (≈ 4.3 billion entries), `XXᵀ` 40 × 40 (1,600). Rank after centring 39; on random 40 × 1000 data, rank 40 raw and 39 centred (S1-3, S1-4).
- **A one-factor test battery:** four standardised tests with loadings 0.9, 0.8, 0.7, 0.6; implied correlations 0.72, 0.63, 0.54 / 0.56, 0.48 / 0.42; 2,000 simulated rows (*one simulation*): one-step estimate 0.90, 0.86, 0.80, 0.74; iterated 0.90, 0.81, 0.71, 0.63 (S2-3, S2-4).
- **A two-factor rotation example** (*for example*): loadings (0.66, −0.46), (0.63, −0.32), (0.54, 0.60), (0.34, 0.49), which a 35° turn takes to (0.8, 0.0), (0.7, 0.1), (0.1, 0.8), (0.0, 0.6) (S2-5).
- **The purchase table** X = FG: F = [2 0; 0 2; 1 1; 2 1] (baking, sport), G = [2 1 1 0 0; 0 0 1 2 1]; X = [4 2 2 0 0; 0 0 2 4 2; 2 1 2 2 1; 4 2 3 2 1]; Dev's water 2·1 + 1·1 = 3; Cara's shoes 1·0 + 1·1 = 1; singular values 8.66, 4.58, 0, 0 (S3-2, S3-3).

### Pause beats (4 s countdown ring each)
1. **S1.4, Nonzero eigenvalues.** 40 centred face images of 65,536 pixels: at most how many nonzero eigenvalues? *(39: centring removes one dimension (the rows sum to zero).)*
2. **S2.4, The specific variance.** Standardised score, loading 0.9: what is its specific variance? *(1 − 0.81 = 0.19.)*
3. **S4.4, A mirror image.** Flip the map left to right: is it worse? *(No: every distance is unchanged.)*

---

## S0. Cold open (~1.0 min) *[§6.7, the city example; overview of §§6.4–6.7; pp. 181, 192–195]*

**S0.1: A map from a table**
- A table of straight-line distances between European cities, in kilometres: Lisbon to Madrid 503, London to Paris 343. No latitudes, no longitudes: only how far apart each pair is.
- From the table alone, one eigenvector calculation draws a map with every city where it belongs (classical MDS on all 66 distances, computed, turned north-up).
- The same eigenvector machinery as principal components also finds hidden causes behind the inputs and splits any table into a few factors.

*Voiceover (recorded, F01, 35.44 s; cue s1 15.04):*
> Here's a table of distances between European cities, in kilometres. Lisbon to Madrid, five hundred. London to Paris, three hundred and forty. No latitudes, no longitudes, just how far apart each pair is. {s1} From that table alone, one eigenvector calculation draws this: a map, with every city where it belongs. The method is old and simple, and it's built from the same eigenvector machinery as principal components. So is a way to find hidden causes behind your inputs, and a way to split any table into a few factors.

*Animation, slide S0-1 · A map from a table*
- A distance table for six of the twelve cities (Lisbon, Madrid, London, Paris, Berlin, Moscow; great-circle km, computed), cyan headers, paper numbers, upper triangle only. On "Lisbon" (4.64 s) the Lisbon row lights and on "Madrid" (5.24 s) its `503` cell; on "London" (7.36 s) the London row and on "Paris" (7.76 s) its `343`.
- On "latitudes" (10.32 s) two empty dashed column stubs, *lat* and *lon*, hang off the table's right edge; on "longitudes" (11.36 s) they are struck through and fade. On "pair" (13.84 s) a caption: *12 cities · 66 pairs · nothing else*.
- **`evolve`, the video's only one.** s1 (15.04 s): the table slides to the left third. On "draws" (18.28 s) the map of all twelve cities (recurring element 3) evolves in across the right two-thirds, a feathered reveal running at an angle away from the table, complete by "belongs" (21.72 s); the effect is off by about 22 s. Caption: *placed from the distances alone*.
- On "machinery" (26.40 s) a one-line tag under the map: *eigenvectors, as in principal components*. Two silent thumbnails set in the lower right, one per phrase: on "hidden" (30.12 s) a slate valance with four strings hanging from it (*hidden causes*), on "split" (33.04 s) a rectangle that parts into a tall thin strip and a wide thin strip (*a few factors*).

**S0.2: Title card**
- *Hidden Causes, Faithful Maps.* Four ideas, all leaning on eigenvectors:
  - feature embedding: coordinates from similarities between examples;
  - factor analysis: the inputs as effects of a few hidden causes;
  - the singular value decomposition and matrix factorisation: a data table split into two thin ones;
  - multidimensional scaling: distances turned into a map.

*Voiceover (recorded, F02, 26.80 s; cue s1 3.04):*
> Hidden Causes, Faithful Maps. {s1} Four ideas, all leaning on eigenvectors. Feature embedding gets coordinates from similarities between examples. Factor analysis reads the inputs as effects of a few hidden causes. The singular value decomposition, and matrix factorisation, split a data table into two thin ones. And multidimensional scaling turns distances into a map.

*Animation, slide S0-2 · Title card*
- A toy-theatre proscenium (slate, *illustration*), its curtain down, the title *Hidden Causes, Faithful Maps* lettered on the curtain from "Hidden" (0.00 s), subtitle *One eigenvector trick, four readings*.
- s1 (3.04 s): **the curtain rises** (the video's only curtain, returned in S5-1), carrying the title up into the arch. On "eigenvectors" (5.12 s) an amber batten crosses the top of the stage, labelled `λ`.
- **The device: placards flown in on lines** from the batten, one per method as it is named, each on two fly lines: on "Feature" (6.64 s) blue *similarities → coordinates · feature embedding*; on "Factor" (11.12 s) amber *hidden causes → inputs · factor analysis*; on "singular" (16.16 s) violet *one table → two thin ones · SVD, matrix factorisation*; on "multidimensional" (23.12 s) cyan *distances → a map · multidimensional scaling*.
- Each placard lands with one small sway and stops; only the newest one ever sways. On "map" (26.24 s) the four hang level from the one batten: four readings of one trick.

---

## S1. Feature embedding (~3.3 min) *[§6.4, pp. 181–184]*

**S1.1: Two matrices, one set of eigenvalues**
- The data as a table X, N rows by d columns, each column's mean subtracted. Principal components come from XᵀX, d × d: the covariance, up to a constant. But XXᵀ, N × N, is another square matrix in sight.
- If `XᵀX w = λ w`, multiply both sides on the left by X and regroup: `XXᵀ (Xw) = λ (Xw)`.
- So Xw is an eigenvector of the big matrix with the same eigenvalue, and Xw lists every point's projection onto w: its new coordinate. The eigenvectors of XXᵀ are the coordinates themselves: **feature embedding**.

*Voiceover (recorded, F03, 52.88 s; cues s1 20.16 · s2 35.12):*
> Take the data as a table X, N rows by d columns, with each column's mean subtracted. Principal components come from X transpose X, a d by d matrix: the covariance, up to a constant. But there's another square matrix in sight: X X transpose, which is N by N. {s1} Suppose w is an eigenvector of X transpose X, with eigenvalue lambda. Multiply both sides on the left by X, and regroup. X X transpose, times X w, equals lambda times X w. {s2} So X w is an eigenvector of the big matrix, with the same eigenvalue. And X w is just the list of every point's projection onto w: its new coordinate. The eigenvectors of X X transpose are the coordinates themselves. That's called feature embedding.

*Animation, slide S1-1 · Two matrices, one set of eigenvalues*
- On "table" (1.04 s) X, a tall blue rectangle (recurring element 2); its height reads `N` on "N" (2.32 s), its width `d` on "d" (3.28 s). On "subtracted" (5.56 s) a thin strip of column means lifts off its top edge: *centred*. On "components" (7.12 s) a one-line card: *principal components: eigenvectors of XᵀX, the directions of greatest spread*.
- **The device: matching edges zip shut.** On "transpose" (8.56 s) a wide copy, `Xᵀ`, lies against X; their two N-long edges zip together from end to end, and what is left is the small cyan square `XᵀX`, d × d, captioned *the covariance, up to a constant* on "covariance" (12.00 s). On "another" (14.64 s) the pair is laid the other way round; on "X" (16.80 s) the short d-edges zip, and the large violet square `XXᵀ` opens out, N × N, by "N" (18.72 s).
- s1 (20.16 s): a formula ladder at the right. On "lambda" (24.88 s) `XᵀX w = λ w`. On "Multiply" (25.84 s) an `X` slides in front of both sides; on "regroup" (28.56 s) the brackets hop to `(XXᵀ)(Xw) = λ (Xw)`, both `(Xw)` lit blue by "equals" (32.48 s).
- s2 (35.12 s): on "big" (37.52 s) the violet square pulses once beside `(XXᵀ)`; on "same" (38.72 s) a thin amber line ties the two λ's. **Plumb lines:** on "projection" (43.28 s) a small cloud of points and a direction w (*illustration*); a plumb line drops from each point square onto w and marks where it lands. On "coordinate" (45.20 s) the marks slide off the line into a column, `Xw`; on "themselves" (49.68 s) the column docks into the violet square as its eigenvector. On "embedding" (52.08 s): *feature embedding*.

**S1.2: Iris, both ways**
- The Iris flowers: 150 rows, 4 columns, centred. The 4 × 4 matrix has eigenvalues 630.0, 36.2, 11.7, 3.6; the 150 × 150 matrix has exactly the same four, then 146 zeros (computed).
- One detail: an eigenvector routine returns unit vectors, but Xw is longer: `‖Xw‖² = wᵀXᵀXw = λ`. So the unit eigenvector is `v = Xw / √λ`, and the coordinates are `Xw = √λ · v`.
- *Careful: √λ, not λ.* Multiplying by λ is an easy slip and puts every axis on the wrong scale (the source itself prints `Xw/λ`; Appendix A.1).

*Voiceover (recorded, F04, 49.28 s; cue s1 21.76):*
> Check it on the Iris flowers: a hundred and fifty rows, four columns, centred. The four by four matrix has eigenvalues 630, 36.2, 11.7, and 3.6. The hundred-and-fifty by hundred-and-fifty matrix has exactly the same four, and then a hundred and forty-six zeros. {s1} One detail. An eigenvector routine returns vectors of length one, but X w is longer: its squared length is w transpose X transpose X w, which is lambda. So the unit eigenvector is X w divided by the square root of lambda. To get the coordinates back, multiply by the square root of lambda. Not by lambda itself: that's an easy slip, and it puts every axis on the wrong scale.

*Animation, slide S1-2 · Iris, both ways*
- Two cards: cyan *XᵀX · 4 × 4* on the left, violet *XXᵀ · 150 × 150* on the right. On "Iris" (0.64 s) a strip above them: *Iris: 150 flowers × 4 measurements*; on "centred" (4.56 s) it gains *centred*.
- The left card's eigenvalues set in one per word: `630.0` on "630" (8.08 s), `36.2` on "36.2" (9.40 s), `11.7` on "11.7" (10.96 s), `3.6` on "3.6" (12.56 s). **The device: twins landing flush.** On "exactly" (16.76 s) the right card's first four values print beneath, and each left value slides across and lands exactly on its twin. On "zeros" (20.40 s) the rest of the right card fills at once with a dim grid of 146 small `0`s.
- s1 (21.76 s): a unit circle with an amber arrow of length one on "one" (25.84 s). On "longer" (27.84 s) a blue arrow `Xw` grows out past the circle along the same line; on "squared" (28.96 s) its length is squared into a label that reads `‖Xw‖² = wᵀXᵀXw = λ` by "lambda" (33.52 s).
- On "divided" (37.04 s) the blue arrow shrinks back onto the circle: `v = Xw / √λ`. On "multiply" (41.28 s) it stretches back out: `Xw = √λ · v`, in green.
- On "Not" (43.76 s) a rose ghost arrow, multiplied by λ instead, shoots out 25 times too long for λ = 630 and runs off the frame's edge; on "slip" (46.16 s) the caption *careful: √λ, not λ*; on "wrong" (48.24 s) the ghost fades.

**S1.3: Forty faces**
- The big matrix wins when there are more inputs than examples. Forty photos of faces, each 256 × 256 pixels: 65,536 inputs per photo. The covariance matrix would be 65,536 × 65,536, over four billion entries; XXᵀ is 40 × 40.
- Entry (r, s) of XXᵀ is the dot product of photo r with photo s, a measure of how similar they are. Feature embedding places the examples so their similarities are kept. The same shape: gene sequences, documents and their words, films and their viewers.
- The catch: principal components give projection vectors, so any new example can be projected. Feature embedding gives coordinates only for the examples you had; a new face means adding a row and redoing the calculation.

*Voiceover (recorded, F05, 59.36 s; cues s1 24.32 · s2 44.32):*
> When does the big matrix win? When there are more inputs than examples. Picture forty photos of faces, each two hundred and fifty-six pixels square: sixty-five thousand inputs per photo. The covariance matrix would be sixty-five thousand by sixty-five thousand, over four billion entries. X X transpose is forty by forty. {s1} And look at what's in it: entry r, s is the dot product of photo r with photo s, a measure of how similar they are. So feature embedding places the examples so that their similarities are kept. The same shape turns up with gene sequences, with documents and their words, and with films and their viewers. {s2} There's a catch. Principal components give you projection vectors, so any new example can be projected. Feature embedding gives coordinates only for the examples you had. A new face means adding a row and redoing the calculation.

*Animation, slide S1-3 · Forty faces*
- On "inputs" (3.44 s) the caption *more inputs than examples*. On "Picture" (5.68 s) a stack of forty grey tiles fans out (blank tiles with an oval outline, *illustration*); on "square" (10.12 s) the top tile is labelled *256 × 256 = 65,536 pixels*.
- **The device: a square too big for the screen.** On "covariance" (14.08 s) a cyan `XᵀX` square starts in the lower-left corner; on "sixty-five" (15.68 s) it grows past every edge of the frame, its side reading *65,536*; on "billion" (19.52 s) a caption *≈ 4.3 billion entries* (in rose). On "forty" (22.80 s) it is gone, and in its place sits a small violet `XXᵀ`, *40 × 40 = 1,600 entries*.
- s1 (24.32 s): the 40 × 40 grid sits large. On "entry" (25.76 s) cell (r, s) lights. On "photo" (28.24 s) tile r lifts out of the stack; on "photo" (29.28 s) tile s slides over it, pixel on pixel, and their summed products pour into the lit cell, `(XXᵀ)ᵣₛ = (xʳ)ᵀxˢ`, by "similar" (31.28 s). On "kept" (36.48 s) caption *a table of similarities*. On "gene" (38.88 s), "documents" (40.24 s) and "films" (42.24 s), three short tags line up beneath it: *genes*, *documents × words*, *films × viewers*.
- s2 (44.32 s), **the catch.** On "projection" (47.20 s) a small panel: a direction w, and on "projected" (50.16 s) a new point drops square onto it. On "only" (53.36 s) the 40 × 40 grid's border outlines; on "new" (55.60 s) a 41st tile arrives; on "row" (57.04 s) the grid grows by one row and one column, and on "redoing" (57.76 s) every cell blanks, to be computed again.

**S1.4: Your turn: how many nonzero eigenvalues?** *(pause 1)*
- Forty face photos, 65,536 pixels each, the average photo subtracted first. At most how many eigenvalues can be bigger than zero? *[countdown ring, 4 s]*
- **39.** The rank can't exceed 40, the smaller dimension, and centring costs one more: after subtracting the mean, the forty rows add up to zero, so any one of them is minus the sum of the others.
- Checked: on random data of this shape (40 × 1000, *one simulation*), rank 40 before centring and 39 after. (The source says the rank "can never exceed forty"; Appendix A.2.)

*Voiceover (recorded, F06, 35.97 s; cue s1 15.65; gap 4.0 s at 11.65):*
> Your turn. Forty face photos, sixty-five thousand pixels each, and the average photo is subtracted first. At most how many eigenvalues can be bigger than zero? `<gap 4>` {s1} Thirty-nine. The rank can't exceed forty, the smaller dimension, but centring costs one more: after subtracting the mean, the forty rows add up to zero, so any one of them is minus the sum of the others. On random data of this shape, the rank is forty before centring and thirty-nine after.

*Animation, slide S1-4 · Your turn: how many nonzero eigenvalues?*
- The question card builds on the left, with the face-tile stack beside it: on "average" (5.36 s) a mean tile appears above the stack, and on "subtracted" (6.36 s) it is taken from every tile (each dims to its difference). The question is complete by "zero" (10.96 s): *At most how many nonzero eigenvalues?*
- The countdown ring (recurring element 5) empties from 11.65 s to 15.65 s, top-right; nothing else moves.
- s1 (15.65 s): **39** in green. On "exceed" (17.85 s) `rank ≤ min(40, 65,536) = 40`, and on "smaller" (19.21 s) the 40 is underlined.
- **The device: arrows closing a loop.** On "centring" (20.73 s) the forty centred rows are laid tip to tail as forty blue arrows (*illustration*: 65,536-long vectors drawn flat); on "zero" (26.49 s) the chain closes exactly on its starting point: they sum to zero. On "minus" (28.29 s) the last arrow lights: it is minus the sum of the other 39.
- On "random" (30.45 s) a readout *random 40 × 1000 data, one simulation*: *rank 40 raw* on "forty" (32.77 s), *39 centred* on "thirty-nine" (34.49 s).

---

## S2. Factor analysis (~4.6 min) *[§6.5, pp. 184–190]*

**S2.1: Arrows the other way**
- Principal components are made from the inputs: each z is a weighted sum of the x's, `z = Wᵀ(x − μ)`.
- Factor analysis turns the arrows around: a few hidden factors, never observed, generate each input: `x − μ = Vz + ε`.
- The factors are independent unit normals. Each input's own noise εᵢ has mean zero, its own variance ψᵢ, and is unrelated to everything else. V (d × k) holds the **factor loadings**: how strongly each input depends on each factor.

*Voiceover (recorded, F07, 41.92 s; cue s1 22.16):*
> Principal components are made from the inputs: each z is a weighted sum of the x's. Factor analysis turns the arrows around. It supposes there are a few hidden factors, which you never observe, and that each input is generated from them: x, minus its mean, is V times z, plus a bit of noise of its own. {s1} The factors are taken to be independent unit normals. Each input's own noise, epsilon i, has mean zero and its own variance, psi i, and is unrelated to everything else. The matrix V, d by k, holds the factor loadings: how strongly each input depends on each factor.

*Animation, slide S2-1 · Arrows the other way*
- Left: on "inputs" (2.12 s) four blue tokens x₁ … x₄; on "weighted" (4.20 s) four arrows flow from them into a node z: `z = Wᵀ(x − μ)`.
- On "around" (8.32 s) a copy of the diagram sets on the right, and its arrowheads slide along their shafts to the other end: z → x.
- **The marionette rig, first appearance (recurring element 1).** On "hidden" (10.96 s) z rises and becomes an amber control bar, and the four arrows become strings with the tokens hanging from them; on "never" (12.44 s) a slate valance drops in front of the bar, so only the strings show, coming out from under it. On "generated" (15.08 s) the hidden bar tilts once and the four tokens bob together. The equation `x − μ = Vz + ε` builds under the rig from "x" (16.56 s) to "V" (18.56 s).
- **`noise`, the video's only one.** On "noise" (20.40 s) each token takes on its own grain (`noise`, a different seed per token) and a small wobble of its own, out of step with the strings, labelled ε₁ … ε₄; it settles by s1, about 2 s.
- s1 (22.16 s): the assumptions list beside the rig, one line per phrase: on "independent" (23.60 s) *z: k independent unit normals*; on "epsilon" (27.60 s) *εᵢ: mean 0, its own variance ψᵢ*; on "unrelated" (32.40 s) *uncorrelated with everything else*. On "loadings" (37.84 s) the strings take the label `V (d × k): factor loadings`, and on "strongly" (38.96 s) each string thickens to its loading (*for example*).

**S2.2: What the model implies**
- The covariance splits into two parts: `Σ = VVᵀ + Ψ`, from the shared factors plus a diagonal of specific variances.
- Each input's variance: `Var(xᵢ) = Σⱼ vᵢⱼ² + ψᵢ`: common plus specific.
- Two inputs covary only through factors they share: `Cov(x₁, x₂) = v₁₁v₂₁ + v₁₂v₂₂`, large only if both load heavily on the same factor. `Cov(x, z) = V`: the loadings are covariances, and correlations when the inputs are standardised (Appendix A.3).
- A saving: a full covariance has `d(d + 1)/2` free numbers; the model `dk + d`. With d = 100 and k = 5: 600 instead of 5,050.

*Voiceover (recorded, F08, 68.08 s; cues s1 14.00 · s2 22.88 · s3 50.08):*
> What does this model say about the data? Its covariance matrix splits into two parts: V V transpose, from the shared factors, plus a diagonal matrix, Psi, of the specific variances. {s1} Each input's variance is the sum of its squared loadings, the common part, plus psi i, the part that belongs to that input alone. {s2} Two inputs covary only through factors they share. With two factors, the covariance of x one and x two is v one one times v two one, plus v one two times v two two: large only if both load heavily on the same factor. And the covariance between the inputs and the factors is V itself. So the loadings are covariances, and they're correlations when the inputs are standardised. {s3} It's also a saving. A full covariance matrix has d times d plus one, over two, free numbers. The model needs d times k loadings plus d specific variances. With a hundred inputs and five factors, that's six hundred instead of five thousand and fifty.

*Animation, slide S2-2 · What the model implies*
- A 4 × 4 covariance grid, `Σ`. On "splits" (4.32 s) every cell parts into two layers of colour: on "V" (6.32 s) an amber share `VVᵀ`, labelled *shared factors* on "shared" (8.24 s); on "diagonal" (10.00 s) a slate share on the diagonal only, `Ψ`, on "Psi" (11.28 s). `Σ = VVᵀ + Ψ`.
- **The device: diagonal cells become gauges.** s1 (14.00 s): each diagonal cell stands up as a vertical gauge. On "squared" (16.12 s) it fills amber to `Σⱼ vᵢⱼ²`, braced *common* on "common" (17.44 s); on "psi" (19.04 s) a slate cap on top, `ψᵢ`, braced *specific* by "alone" (22.08 s).
- s2 (22.88 s): the rig with two control bars behind the valance and two tokens, x₁ and x₂, each hanging from both bars. On "share" (25.52 s) the four strings appear. On "v" (30.80 s) the string from bar 1 to x₁ lights, on "times" (31.68 s) bar 1 to x₂; on "plus" (33.36 s) the two strings of bar 2. `Cov(x₁, x₂) = v₁₁v₂₁ + v₁₂v₂₂` builds as they light. On "large" (36.64 s) bar 1 lifts and both tokens rise together, because both of its strings are thick; caption *only through shared factors* on "same" (38.80 s).
- On "itself" (43.40 s) the strings carry their entries of `V`: `Cov(x, z) = V`; on "covariances" (45.60 s) *loadings = covariances*, and on "correlations" (47.28 s) *(correlations when standardised)*.
- s3 (50.08 s), **the saving.** On "full" (51.92 s) a triangle of 5,050 tiny slate cells, the free half of a 100 × 100 covariance. On "model" (57.68 s) a thin amber strip of 100 × 5 loadings, and on "specific" (60.64 s) a column of 100 ψ's. On "hundred" (62.64 s) the labels *d = 100, k = 5*. On "six" (65.20 s) the triangle's surplus 4,450 cells fade to empty outlines; on "five" (66.56 s) the totals: *600 instead of 5,050*.

**S2.3: One general factor**
- Four standardised test scores, all driven by one general factor, with loadings 0.9, 0.8, 0.7, 0.6.
- The model predicts every correlation: multiply the two loadings. Tests 1 and 2: 0.72; tests 3 and 4: 0.42. The strong tests correlate most.
- Simulate 2,000 rows and recover the loadings. The quick estimate (top eigenvector of the correlation matrix, scaled by the square root of its eigenvalue, `V = CD^(1/2)`) gives 0.90, 0.86, 0.80, 0.74: too large for the weaker tests, because it ignores the specific variance. Take the specific variances off the diagonal, refit, repeat until it settles: 0.90, 0.81, 0.71, 0.63. Close to the truth.

*Voiceover (recorded, F09, 66.72 s; cues s1 13.16 · s2 26.80):*
> A concrete case. Four test scores, standardised, all driven by one general factor, with loadings 0.9, 0.8, 0.7, and 0.6. {s1} The model predicts every correlation: just multiply the two loadings. Tests one and two, 0.72. Tests three and four, 0.42. The strong tests correlate most. {s2} Now simulate two thousand people and try to recover the loadings. The quick estimate takes the top eigenvector of the correlation matrix, scaled by the square root of its eigenvalue. It gives 0.90, 0.86, 0.80, and 0.74: too large for the weaker tests, because it ignores the specific variance and tries to explain all of each test's variance. Take the specific variances off the diagonal, refit, and repeat until it settles, and you get 0.90, 0.81, 0.71, and 0.63. Close to the truth.

*Animation, slide S2-3 · One general factor*
- The rig with one control bar and four tokens, *test 1 … test 4*, *standardised* on "standardised" (3.12 s); the bar is tagged *one general factor* on "general" (5.52 s). The strings appear at their thicknesses, one per number: `0.9` on "0.9" (7.68 s), `0.8` on "0.8" (8.96 s), `0.7` on "0.7" (10.24 s), `0.6` on "0.6" (11.60 s).
- s1 (13.16 s): an empty upper-triangle correlation table beside the rig. **The device: two strings pinched together drop their product.** On "multiply" (15.84 s) the strings of tests 1 and 2 are pinched together just under the valance; on "0.72" (19.20 s) `0.9 × 0.8 = 0.72` drops from the pinch into cell (1, 2). On "three" (21.44 s) the strings of tests 3 and 4 are pinched; on "0.42" (22.68 s) `0.42` drops. On "strong" (24.40 s) the other cells fill at once, `0.63, 0.54, 0.56, 0.48`, and the top row's three numbers set in bold.
- s2 (26.80 s): on "simulate" (27.04 s) a narrow block of 2,000 rows × 4 columns slides in, *one simulation*. On "quick" (31.12 s) a second set of strings, rose-tinted ghosts, hangs beside the true ones; their values set in on "0.90" (38.40 s), "0.86" (40.08 s), "0.80" (41.72 s), "0.74" (43.44 s), visibly too thick for tests 2–4, and on "weaker" (46.08 s) the excess of each is marked. On "ignores" (47.48 s) caption *tries to explain all of each test's variance*.
- On "diagonal" (54.56 s) the table's diagonal 1s give way to each test's common part. On "refit" (55.44 s) the ghost strings thin one step, and with "repeat" (56.24 s) a few more steps, still by "settles" (57.20 s). Their final values set in on "0.90" (58.80 s), "0.81" (60.56 s), "0.71" (62.16 s), "0.63" (63.76 s). On "truth" (66.08 s) the ghosts lie almost on the true strings.

**S2.4: Your turn: the specific variance** *(pause 2)*
- A standardised test score, so its variance is one, loads 0.9 on a single factor. What is its specific variance, ψ? Hint: `v² + ψ = 1`. *[countdown ring, 4 s]*
- **0.19.** The common part is the loading squared, 0.81; the rest, `1 − 0.81 = 0.19`, is the test's own. 81 % of its variance is shared with the other tests, 19 % belongs to it alone.

*Voiceover (recorded, F10, 32.52 s; cue s1 14.68; gap 4.0 s at 10.68):*
> Your turn. A standardised test score, so its variance is one, loads 0.9 on a single factor. What is its specific variance, psi? `<gap 4>` {s1} 0.19. The common part is the loading squared, 0.81, and the rest, one minus 0.81, is the test's own. So eighty-one percent of its variance is shared with the other tests, and nineteen percent belongs to it alone.

*Animation, slide S2-4 · Your turn: the specific variance*
- **Callback to S2-2's gauge.** Left of centre, clear of the top-right corner: one token hanging on one string from the bar behind the valance, and one empty gauge of height one beside it: on "variance" (3.36 s) the gauge's top reads *variance = 1* by "one" (4.08 s); on "0.9" (5.36 s) the string is labelled `0.9`. The question sets in under them, complete by "psi" (10.08 s), with the hint `v² + ψ = 1`.
- The countdown ring empties from 10.68 s to 14.68 s, top-right; nothing else moves.
- s1 (14.68 s): on "0.19" (14.68 s) *ψ = 0.19* in green. On "squared" (18.44 s) the string's `0.9` squares, and the gauge fills amber to `0.81` on "0.81" (19.32 s). On "rest" (21.16 s) the slate cap fills the top, `1 − 0.81 = 0.19` on "minus" (22.20 s).
- On "eighty-one" (26.12 s) the amber part is tagged *81 % shared*; on "nineteen" (29.96 s) the cap *19 % its own*.

**S2.5: Any rotation fits**
- If V fits, so does VT for any rotation matrix T: `(VT)(VT)ᵀ = V T Tᵀ Vᵀ = VVᵀ`, since `T Tᵀ = I`. The loadings aren't unique.
- That freedom gets used: four inputs plotted by their loadings on two factors (*for example*). Turn the axes by 35° and each input lines up with just one factor, much easier to name. The factors can be kept at right angles (orthogonal) or allowed to correlate (oblique). Which axes are interpretable is a judgement, not a way to force expectations onto the data.
- Factor scores, by regression: `Z = X S⁻¹ V`. For fewer dimensions alone, factor analysis gains nothing over principal components; its value is the explanation, a few shared causes.

*Voiceover (recorded, F11, 63.76 s; cues s1 19.60 · s2 43.52):*
> One more property, and it's an awkward one. If V fits, so does V times any rotation matrix T, because V T times its transpose is V T T transpose V transpose, and T T transpose is the identity. The loadings aren't unique. {s1} That freedom gets used. Here are four inputs plotted by their loadings on two factors. Turn the axes by thirty-five degrees, and each input lines up with just one factor, which is much easier to name. The factors can be kept at right angles, or allowed to correlate. But which axes are interpretable is a judgement, and it shouldn't be used to force your expectations onto the data. {s2} To place each example in factor space, regress the factors on the inputs: Z is X, times the inverse of the covariance S, times V. And if all you want is fewer dimensions, factor analysis gains nothing over principal components. Its value is the explanation: a few shared causes.

*Animation, slide S2-5 · Any rotation fits*
- On "fits" (4.16 s) `V` with a small *fits*; on "rotation" (6.68 s) `VT` beside it. On "because" (8.40 s) `(VT)(VT)ᵀ = V T Tᵀ Vᵀ`. **The device: T meets its transpose and the pair is spent.** On "identity" (16.16 s) the adjacent `T Tᵀ` closes up into a single `I`, which then drops out, leaving `VVᵀ`. On "unique" (18.56 s) caption *the loadings aren't unique*.
- s1 (19.60 s): **the control cross.** A marionette's two-bar control (the rig's cross, amber) stands as the axes, *factor 1* and *factor 2*. On "plotted" (22.72 s) four blue points x₁ … x₄ appear at (0.66, −0.46), (0.63, −0.32), (0.54, 0.60), (0.34, 0.49) (*for example*), each hanging from both arms on two thin strings, one per coordinate.
- On "Turn" (25.36 s) the cross turns about its centre while the points stay where they are, 35° by "degrees" (26.96 s). On "lines" (28.80 s) for each point one of its two strings goes slack: each hangs from one arm alone, at (0.8, 0.0), (0.7, 0.1), (0.1, 0.8), (0.0, 0.6). On "name" (31.84 s) a blank name tag hangs from each arm.
- On "right" (34.08 s) a right-angle mark sits at the cross's hinge; on "correlate" (35.84 s) the hinge loosens and one arm leans a few degrees inward (*oblique, illustration*), then settles back. On "judgement" (38.88 s) the tags show *?*, and on "force" (40.92 s) the caption *interpretation is a judgement, not a way to force it*.
- s2 (43.52 s): on "regress" (46.00 s) `Z = X S⁻¹ V`, *factor scores by regression*, the `S⁻¹` lit on "inverse" (50.32 s). On "fewer" (54.56 s) a note *for fewer dimensions alone: no gain over PCA*; on "explanation" (60.64 s) the cross, small, with *a few shared causes* by "causes" (62.88 s).

---

## S3. SVD and matrix factorisation (~2.5 min) *[§6.6, pp. 190–193]*

**S3.1: Any table: the SVD**
- Both square matrices come together in the singular value decomposition, which works for any rectangular table: `X = V A Wᵀ`, with V (N × N) the eigenvectors of XXᵀ, W (d × d) the eigenvectors of XᵀX, and A (N × d) diagonal, holding the singular values: the square roots of the eigenvalues the two matrices share.
- Read it as a sum of rank-one layers, `X = Σᵢ aᵢ vᵢ wᵢᵀ`. Order them by size, drop the thin ones, and X can still be rebuilt with little error.
- Iris: the singular values are √630.0, √36.2, √11.7, √3.6 = 25.10, 6.01, 3.41, 1.88.

*Voiceover (recorded, F12, 55.12 s; cues s1 27.36 · s2 41.76):*
> Both square matrices come together in the singular value decomposition, which works for any rectangular table. X equals V, times A, times W transpose. The columns of V are the eigenvectors of X X transpose. The columns of W are the eigenvectors of X transpose X. And A is diagonal, holding the singular values: the square roots of the eigenvalues the two matrices share. {s1} Read it as a sum of layers: each singular value times a column of V times a row of W transpose, a rank-one table. Order them by size, drop the thin layers, and you can still rebuild X with little error. {s2} For Iris, the singular values are the square roots of 630, 36.2, 11.7, and 3.6: about 25, 6, 3.4, and 1.9.

*Animation, slide S3-1 · Any table: the SVD*
- On "together" (1.60 s) the cyan `XᵀX` and the violet `XXᵀ` (recurring element 2) slide in from either side towards a blue X; on "rectangular" (5.36 s) X is any rectangle, N × d.
- On "equals" (7.52 s) the product sets out as shapes: `V` (N × N) on "V" (7.92 s), `A` (N × d, diagonal) on "A" (8.80 s), `Wᵀ` (d × d) on "W" (9.68 s). On "columns" (11.56 s) a violet tie runs from V to `XXᵀ`, *eigenvectors of XXᵀ*; on "W" (16.32 s) a cyan tie from W to `XᵀX`. On "diagonal" (20.84 s) A's diagonal lights amber, and on "square" (23.68 s) `aᵢ = √λᵢ`.
- s1 (27.36 s): **rank-one sheets.** On "layers" (28.48 s) X separates into four translucent sheets, stacked, each as thick as its aᵢ. On "rank-one" (34.40 s) the top sheet shows how it is made: a column `vᵢ` times a row `wᵢᵀ`, `aᵢ vᵢ wᵢᵀ`. On "Order" (36.00 s) the sheets sort thick to thin; on "drop" (37.44 s) the two thinnest slide out sideways; on "rebuild" (39.52 s) the two left press back into X, with a faint residue labelled *little error* on "error" (40.80 s).
- s2 (41.76 s), **squares to their sides.** On "Iris" (42.00 s) the tag *Iris*; four amber squares set in with areas 630.0 on "630" (44.88 s), 36.2 on "36.2" (46.24 s), 11.7 on "11.7" (47.84 s), 3.6 on "3.6" (49.36 s). On "about" (50.80 s) each square collapses to one of its sides, a bar of length √λ, read off as each is said: `25.10` on "25" (51.12 s), `6.01` on "6" (52.16 s), `3.41` on "3.4" (52.84 s), `1.88` on "1.9" (54.08 s).

**S3.2: Customers times products**
- Matrix factorisation writes a big table as the product of two thin ones. Rows are customers, columns are products, each entry how much that customer bought. Purchases follow a few hidden factors (household size, income, taste); here two, baking and sport.
- F says how much each customer leans on each factor; G how much of each product each factor buys. Any entry is a sum over the factors: Dev bakes a lot (2) and plays a little sport (1); baking buys one water and so does sport; Dev buys `2·1 + 1·1 = 3`.
- The singular values of the table confirm it: 8.66, 4.58, then zeros. Two factors account for everything.
  ```
        flour sugar water balls shoes        baking sport       flour sugar water balls shoes
  #1      4     2     2     0     0     #1     2     0   baking   2     1     1     0     0
  #2      0     0     2     4     2  =  #2     0     2  × sport   0     0     1     2     1
  Cara    2     1     2     2     1     Cara   1     1
  Dev     4     2     3     2     1     Dev    2     1
  ```

*Voiceover (recorded, F13, 54.08 s; cues s1 30.48 · s2 44.56):*
> Matrix factorisation writes a big table as the product of two thin ones. Say the rows are customers and the columns are products, and each entry is how much that customer bought. People don't shop at random: their purchases follow a few hidden factors, like household size, income or taste. Here there are two, baking and sport. F says how much each customer leans on each factor; G says how much of each product each factor buys. {s1} Any entry is a sum over the factors. Dev bakes a lot, two, and plays a little sport, one. Baking buys one water and so does sport, so Dev buys two plus one, three. {s2} And the singular values of the table confirm it: 8.66, 4.58, and then zeros. Two factors account for everything.

*Animation, slide S3-2 · Customers times products*
- The purchase table (recurring element 4). On "thin" (4.08 s) three shapes, X (4 × 5) = F (4 × 2) × G (2 × 5). On "rows" (5.68 s) the rows are labelled *#1, #2, Cara, Dev*; on "products" (7.96 s) the columns *flour, sugar, water, balls, shoes*; on "bought" (10.80 s) X's numbers set in.
- On "hidden" (15.28 s) a narrow two-column slot opens between F and G; its columns are named on "baking" (21.20 s) and "sport" (22.00 s). F's numbers set in on "F" (23.12 s), G's on "G" (26.72 s).
- s1 (30.48 s): **the device: a row laid along a column.** On "Dev" (33.44 s) Dev's row of F lifts out; its `2` lights on "two" (34.88 s) under *baking*, its `1` on "one" (37.28 s) under *sport*. On "Baking" (38.24 s) the *water* column of G, `1, 1`, lights; on "water" (39.36 s) Dev's row turns upright and lies along it, pair against pair: `2·1` and `1·1`. On "three" (43.84 s) their sum, `3`, slides into Dev's *water* cell.
- s2 (44.56 s): **the footlights.** Four footlights along the bottom of the table's card (*illustration*), one per singular value: on "8.66" (47.28 s) the first comes up bright, `8.66`; on "4.58" (48.88 s) the second, less bright, `4.58`; on "zeros" (50.64 s) the last two stay dark, `0`, `0`. On "everything" (53.28 s) the caption *two factors account for everything*.

**S3.3: Topics, parts, and gaps**
- The same split turns up everywhere. Documents × words: each factor is a topic, a group of words that go together, and each document a mix of topics: **latent semantic indexing**.
- Insist that both thin tables are **nonnegative**, and the factors behave like parts that add up to the whole, with nothing cancelling out.
- It can fill gaps. In a real purchase table most entries are unknown. Fit F and G to the known entries and their product predicts the rest: Cara has never bought shoes, but `1·0 + 1·1 = 1`: about one pair.

*Voiceover (recorded, F14, 39.92 s; cues s1 14.88 · s2 23.20):*
> The same split turns up everywhere. If the rows are documents and the columns are words, each factor is a topic, a group of words that go together, and each document is a mix of topics. That's latent semantic indexing. {s1} If you insist that both thin tables are nonnegative, the factors behave like parts that add up to the whole, with nothing cancelling out. {s2} And it can fill gaps. In a real purchase table most entries are unknown, because nobody has tried everything. Fit F and G to the entries you do know, and their product predicts the rest. Cara has never bought shoes, but the factors say she'd buy about one pair.

*Animation, slide S3-3 · Topics, parts, and gaps*
- On "documents" (3.52 s) a small document × word table (*for example*: six documents, eight words), its word columns labelled on "words" (4.96 s). On "topic" (6.88 s) the word columns tint into two topic groups; on "mix" (10.92 s) each document row gains a two-part bar, its mix of topics. On "latent" (12.80 s) the caption *latent semantic indexing*.
- **`lut`, the video's only one.** s1 (14.88 s): a factor table drawn in a diverging scale (*illustration*): positive entries pale blue, negative entries rose, with parts that overlap and cancel. On "nonnegative" (17.08 s) a lookup table is applied that maps every rose tone to the ground colour, that is to zero, and leaves the blues alone: the negative patches go out, about 2 s. On "parts" (19.36 s) the surviving pieces slide apart as separate parts, and on "whole" (20.56 s) they stack back into the whole. On "cancelling" (21.76 s) the caption *nothing cancels out*.
- s2 (23.20 s): the purchase table returns. On "unknown" (27.36 s) most of its cells turn to *?*. On "Fit" (30.24 s) thin F and G set beside it, and on "know" (32.40 s) the known cells are outlined as the only ones they were fitted to. On "predicts" (33.76 s) every *?* except one fills in a lighter italic: a prediction. On "Cara" (35.24 s) the last *?*, Cara's *shoes*, lights; on "shoes" (36.48 s) `1·0 + 1·1 = 1` resolves it; on "pair" (39.28 s) *≈ 1 pair*.

---

## S4. Multidimensional scaling (~3.5 min) *[§6.7, pp. 192–197]*

**S4.1: Only distances**
- Multidimensional scaling starts from nothing but distances dᵣₛ between every pair of N points. Unknown: the coordinates, how many dimensions they live in, how the distances were measured.
- The goal: place the points in, say, two dimensions so that their straight-line distances match the given ones as closely as possible.
- Some freedom can't be removed: slide the whole picture, rotate it or flip it over, and not one distance changes. So the solution is centred on the origin, and any rotation or mirror image of it is just as good.

*Voiceover (recorded, F15, 39.36 s; cue s1 25.36):*
> Now the map. Multidimensional scaling starts from nothing but distances, d r s, between every pair of N points. You don't know their coordinates, how many dimensions they live in, or how the distances were measured. The goal: place the points in, say, two dimensions, so that the straight-line distances between them match the given ones as closely as possible. {s1} Some freedom can't be removed. Slide the whole picture, rotate it, or flip it over, and not one distance changes. So the solution is centred on the origin, and any rotation or mirror image of it is just as good.

*Animation, slide S4-1 · Only distances*
- On "distances" (4.40 s) five cyan points (*for example*) with only the lines between them, no axes; each line takes its label `dᵣₛ` from "d" (5.52 s). On "coordinates" (10.68 s) a small *?* beside each point; on "dimensions" (11.68 s) *? dimensions*; on "measured" (14.48 s) *? how measured*.
- On "place" (16.64 s) a flat plane slides in beneath, *2-D* on "two" (18.40 s). On "match" (22.08 s) each line shows two lengths, its given `dᵣₛ` dashed and its drawn length solid, and the points ease until the two agree by "possible" (24.24 s).
- **`shrinkwrap`, the video's only one.** s1 (25.36 s): on "freedom" (25.52 s) the five points and their lines are wrapped tight in one glossy sheet: a single rigid package. On "Slide" (27.76 s) the package slides across the plane; on "rotate" (29.36 s) it turns; on "flip" (30.08 s) it flips over, a mirror image. The distance labels, set outside the wrap, stay unchanged throughout, and on "distance" (32.16 s) they pulse once: *not one distance changes*. The wrap comes off by about 33 s.
- On "centred" (34.56 s) a crosshair appears and the configuration's centre moves onto it on "origin" (35.52 s). On "mirror" (37.36 s) two faint copies set beside it, one turned and one mirrored, and on "good" (39.12 s) all three take the same tag: *just as good*.

**S4.2: From distances to dot products**
- Write the squared distance with dot products: `d²ᵣₛ = ‖xʳ − xˢ‖² = bᵣᵣ + bₛₛ − 2bᵣₛ`, where `bᵣₛ = (xʳ)ᵀxˢ`.
- Centre the points at the origin, and average the equation over r, over s and over both. The three averages solve for every dot product: `bᵣₛ = 1/2 (d²ᵣ· + d²·ₛ − d²·· − d²ᵣₛ)`, a dot meaning an average: **double centring** (checked on the cities).
- The table of dot products, B, is XXᵀ: exactly the similarity matrix of feature embedding. Take its eigenvectors cⱼ, multiply each by the square root of its eigenvalue, `√λⱼ cⱼ`: those are the coordinates.

*Voiceover (recorded, F16, 54.40 s; cues s1 15.92 · s2 40.40):*
> Here's the trick. Write the squared distance between points r and s using dot products: b r r, plus b s s, minus two b r s, where b r s is the dot product of the two points. {s1} Now put the centre of the points at the origin, and average this equation over r, over s, and over both. Those three averages let you solve for every dot product: b r s is half of: the average squared distance in row r, plus the average in column s, minus the overall average, minus d r s squared. This is called double centring. {s2} The table of dot products, B, is X X transpose: exactly the similarity matrix from feature embedding. So take its eigenvectors, multiply each by the square root of its eigenvalue, and those are the coordinates.

*Animation, slide S4-2 · From distances to dot products*
- On "squared" (1.84 s) `d²ᵣₛ = ‖xʳ − xˢ‖²`. On "dot" (5.12 s) it expands term by term: `bᵣᵣ` on "b" (6.40 s), `+ bₛₛ` on "plus" (7.76 s), `− 2bᵣₛ` on "minus" (9.76 s); on "product" (14.00 s) the gloss `bᵣₛ = (xʳ)ᵀxˢ`.
- s1 (15.92 s): **the device: margins built and peeled.** The 12 × 12 table of squared city distances (cyan, computed). On "origin" (17.60 s) the caption *points centred at the origin*. On "r" (20.08 s) a column of row averages, `d²ᵣ·`, grows along the table's right edge; on "s" (21.04 s) a row of column averages, `d²·ₛ`, along its bottom edge; on "both" (21.92 s) the grand average, `d²··`, settles in the corner.
- On "half" (27.84 s) the formula `bᵣₛ = 1/2 (` begins, and each term is pulled out of its margin as it is said: `d²ᵣ·` on "row" (30.52 s), `+ d²·ₛ` on "column" (32.64 s), `− d²··` on "overall" (34.40 s), `− d²ᵣₛ)` on "minus" (35.52 s). On "double" (38.88 s) both margins peel off the table at once, and its cells turn from cyan to violet: *double centring*.
- s2 (40.40 s): on "B" (42.08 s) the violet table is labelled `B`; on "similarity" (45.20 s) the violet `XXᵀ` square (recurring element 2) comes down over it and fits: `B = XXᵀ`. On "eigenvectors" (48.48 s) two columns, `c₁` and `c₂`, lift out of it; on "multiply" (49.60 s) each stretches by its `√λⱼ`; on "coordinates" (53.52 s) they stand as x and y, and twelve cyan dots set down.

**S4.3: The map**
- The calculation on the twelve cities: the first two eigenvalues are 14.27 and 6.83 (millions of km²); the third, 0.03, is almost nothing. Two dimensions hold it all (99.9 %).
- The raw result is a map tilted by about 14°: the eigenvectors don't know which way is north. Rotate it (a rotation, no mirror), and there is Europe; every one of the 66 distances comes back within 18 km, the small error being the curve of the Earth.
- Fed road distances instead, the map would distort: where mountains or lakes force long detours, places get pushed apart to make room for the extra kilometres.

*Voiceover (recorded, F17, 43.52 s; cues s1 22.40 · s2 32.80):*
> Here's that calculation on the twelve cities. The first two eigenvalues are fourteen and seven, in millions of square kilometres; the third is almost nothing. So two dimensions hold it all. This is the raw result. It's a map, but tilted by about fourteen degrees: the eigenvectors don't know which way is north. {s1} Rotate it, and there's Europe. Every one of the sixty-six distances comes back to within eighteen kilometres, and the small error is the curve of the Earth. {s2} If you fed it road distances instead, the map would distort. Where mountains or lakes force long detours, places get pushed apart to make room for the extra kilometres.

*Animation, slide S4-3 · The map*
- **The device: axes sized by their eigenvalues.** On "twelve" (1.36 s) twelve cyan dots in a heap at the centre. On "fourteen" (4.64 s) a first axis draws out from the centre, its half-length ∝ √14.27; on "seven" (5.80 s) a second, ∝ √6.83; on "third" (8.72 s) a third that is only a stub, ∝ √0.03, with *almost nothing* on "nothing" (9.92 s). Values sit at the tips: *14.27*, *6.83*, *0.03 million km²*. On "two" (11.28 s) the stub fades: *two dimensions hold 99.9 %*.
- On "raw" (14.64 s) the dots spread out along the two axes as the eigenvectors place them, unlabelled; on "tilted" (16.96 s) a north arrow and the map's own up-axis show the 14° between them; on "north" (21.36 s) the north arrow alone brightens.
- s1 (22.40 s): on "Rotate" (22.40 s) the map turns 14° to north-up (a rotation, no mirror), and on "Europe" (24.00 s) the city names set in (recurring element 3). On "sixty-six" (25.84 s) all 66 lines between the cities flash once as a web and fade; on "eighteen" (28.32 s) the caption *every distance back within 18 km*. On "curve" (31.40 s) a small inset: a straight chord under an arc, *through the Earth vs over it* (*illustration*).
- **`fractal-noise`, the video's only one.** s2 (32.80 s): on "road" (33.56 s) the caption *with road distances (illustration)*. On "mountains" (37.16 s) a fractal-noise relief fades in under the map in slate tones, evolving slowly; on "detours" (38.96 s) its ridges sharpen. On "pushed" (40.56 s) the cities on either side of the roughest band slide a little apart (*illustration, not computed*); the relief fades by "kilometres" (42.64 s).

**S4.4: Your turn: a mirror image** *(pause 3)*
- The same map flipped left to right: Lisbon in the east, Moscow in the west. As an answer to the problem set, is it any worse? *[countdown ring, 4 s]*
- **No.** Flipping changes no distance at all, so it fits the table exactly as well. The distances can't tell east from west; only something outside the table, like knowing where Lisbon is, picks one of the two.

*Voiceover (recorded, F18, 29.39 s; cue s1 14.99; gap 4.0 s at 11.00):*
> Your turn. Here's the same map, flipped left to right: Lisbon in the east, Moscow in the west. As an answer to the problem we set, is it any worse? `<gap 4>` {s1} No. Flipping changes no distance at all, so it fits the table exactly as well. The distances can't tell east from west. Only something outside the table, like knowing where Lisbon is, picks one of the two.

*Animation, slide S4-4 · Your turn: a mirror image*
- The north-up map on the left; on "same" (1.84 s) a copy sets on the right, both maps kept low enough to leave the top-right corner to the ring. **The device: a reflection sweep.** On "flipped" (2.56 s) a vertical mirror line sweeps across the right-hand copy and every city slides straight across it to its mirror position, with its name re-set the right way round; Lisbon lands in the east on "Lisbon" (4.40 s), Moscow in the west on "Moscow" (5.84 s). On "answer" (8.08 s) the question sets under the maps, complete by "worse" (10.32 s): *Is the mirrored map a worse solution?*
- The countdown ring empties from 11.00 s to 15.00 s, top-right; nothing else moves.
- s1 (14.99 s): on "No" (14.99 s) *No* in green. On "Flipping" (15.87 s) the Lisbon–Moscow line is drawn on both maps, each labelled `3,906 km` by "distance" (17.07 s); on "exactly" (19.39 s) the caption *all 66 distances unchanged*.
- On "east" (22.67 s) a small compass rose between the maps loses its E and W letters. On "outside" (24.91 s) a pin labelled *known: Lisbon is in the west* (outside the table) hovers; on "Lisbon" (27.11 s) it drops onto Lisbon on the left map, and on "two" (28.71 s) the right map dims.

**S4.5: MDS is PCA, and beyond**
- On ordinary Euclidean distances between data points, MDS gives exactly the principal components: on Iris the two sets of coordinates agree to 13 decimal places (2.4 × 10⁻¹⁴), up to sign. With fewer inputs than examples, PCA is the cheaper way there. Standardising each input before measuring distances is the same as PCA on the correlation matrix.
- MDS can go beyond straight projections. **Sammon mapping** fits a nonlinear function `z = g(x | θ)` from the inputs to the map, chosen to make the mismatch between old and new distances small; each squared mismatch is divided by the original distance, so short distances count more: stress `Σ (‖zʳ − zˢ‖ − ‖xʳ − xˢ‖)² / ‖xʳ − xˢ‖²`.

*Voiceover (recorded, F19, 44.96 s; cue s1 26.24):*
> If your distances are ordinary Euclidean distances between data points, M-D-S gives exactly the principal components. On the Iris data, the two sets of coordinates agree to thirteen decimal places, up to sign. When there are fewer inputs than examples, P-C-A is the cheaper way to get there. And standardising each input before measuring distances is the same as P-C-A on the correlation matrix. {s1} M-D-S can also go beyond straight projections. Sammon mapping fits a nonlinear function, g of x, from the inputs to the map, chosen to make the mismatch between old and new distances small. Each squared mismatch is divided by the original distance, so short distances count for more.

*Animation, slide S4-5 · MDS is PCA, and beyond*
- **The device: two tracing sheets.** On "M-D-S" (4.72 s) the Iris MDS coordinates (150 points, computed; the species told apart by marker shape, all blue) on one transparent sheet; on "principal" (6.40 s) the PCA scores on a second. On "Iris" (8.32 s) the second sheet slides over the first; on "thirteen" (11.24 s) a readout *largest difference 2.4 × 10⁻¹⁴*; on "sign" (13.20 s) the top sheet flips about one axis and every point lands exactly on its twin: *up to sign*.
- On "cheaper" (17.64 s) the caption *fewer inputs than examples: PCA's d × d is the smaller matrix*. On "standardising" (19.56 s) a second line: *standardised distances ⇔ PCA on the correlation matrix*, complete on "correlation" (24.16 s).
- s1 (26.24 s): the right half. On "beyond" (27.68 s) a straight projection arrow from a small input cloud to a plane; on "nonlinear" (31.04 s) it bends into a curved arrow over a bent grid (*illustration*), labelled `z = g(x | θ)` on "g" (32.40 s).
- On "mismatch" (36.00 s) a few pairs of points get a short rose segment each, the difference between their new and old distances; on "divided" (40.72 s) the stress formula sets in, and each segment is rescaled by its pair's original distance; on "short" (43.04 s) the segments of the short pairs now stand tallest: *short distances count more*.

---

## S5. Outro (~0.6 min) *[summary of §§6.4–6.7]*

**S5.1: One trick, four readings**
- Feature embedding gets coordinates from a table of similarities. Factor analysis explains the covariance with a few hidden causes plus each input's own noise. The singular value decomposition and matrix factorisation write a table as the product of two thin ones. Multidimensional scaling turns distances into dot products, and dot products into a map.
- None of them looks at labels.
- *Hidden causes, faithful maps.*

*Voiceover (recorded, F20, 38.72 s; cues s1 27.20 · s2 36.16):*
> So, four readings of one idea. Feature embedding gets coordinates from a table of similarities. Factor analysis explains the covariance with a few hidden causes plus each input's own noise. The singular value decomposition, and matrix factorisation, write a table as the product of two thin ones. And multidimensional scaling turns distances into dot products, and dot products into a map. {s1} None of them looks at labels. When the examples come with classes, there's a better question to ask: which directions pull the classes apart? {s2} Hidden causes, faithful maps.

*Animation, slide S5-1 · One trick, four readings*
- **Callback to S0-2's theatre:** the four placards hang from the amber `λ` batten, curtain up. On "four" (0.80 s) they settle level. Each lights as it is named, and its face shows its result in miniature: on "Feature" (3.12 s) blue, a similarity table with coordinates beside it; on "Factor" (7.12 s) amber, the rig behind its valance, its tokens grained on "noise" (12.56 s) without moving; on "singular" (13.68 s) violet, a rectangle parted into two thin strips by "thin" (19.60 s); on "multidimensional" (20.88 s) cyan, a distance table turning into the city map by "map" (26.24 s).
- s1 (27.20 s): on "labels" (28.08 s) each placard gets the same small grey tag, *no labels*. Nothing else is shown for the rest of the line: no classes, no promise of what comes next.
- s2 (36.16 s): **the curtain falls** (callback to S0-2's curtain). On "Hidden" (36.16 s) it drops across the placards, and the title *Hidden Causes, Faithful Maps* sits on it by "maps" (38.00 s).

---

## Appendix A: Facts and corrections

**A.1 Corrections from the chapter's outline that bear on this video** (`products/fewer-dimensions/OUTLINE.md`, "Corrections and refinements"):
1. **Feature embedding normalisation** (§6.4, S1-2). The source prints `vᵢ = Xwᵢ/λᵢ`. Because `‖Xwᵢ‖² = λᵢ`, it is `vᵢ = Xwᵢ/√λᵢ`, which the next equation (multiplying back by √λᵢ) already assumes. Verified: ‖Xw‖² = λ on centred Iris. On screen: the corrected form, with the *careful: √λ, not λ* note.
2. **Rank with few samples** (§6.4, S1-4). The source says the rank "can never exceed forty". After centring it is at most N − 1 = 39. Verified on a random 40 × 1000 matrix: rank 40 raw, 39 centred.
3. **Loadings as correlations** (§6.5, S2-2). `Cov(x, z) = V` gives covariances; they are correlations only when each xᵢ has unit variance (standardised data, or R in place of S).
4. **Parameter count** (§6.5, S2-2). The source has "from d² to d·k + d". A covariance matrix is symmetric: `d(d + 1)/2` free numbers (5,050 for d = 100).

**A.2 Additions beyond the source, each checked numerically** (chapter outline, production notes):
- The one-step factor estimate `V = CD^(1/2)` overstates the weaker loadings: 0.90, 0.86, 0.80, 0.74 against a true 0.9, 0.8, 0.7, 0.6. Refitting with Ψ taken off the diagonal (200 iterations) gives 0.90, 0.81, 0.71, 0.63, with ψ 0.19, 0.35, 0.50, 0.61 (S2-3).
- The raw MDS city map comes out tilted by 14°. It is turned north-up for display (orthogonal Procrustes onto an equirectangular reference; determinant +1, so a rotation, no mirror), and all 66 distances come back within 18 km (median relative error 0.1 %) (S4-3).

**A.3 The computed numbers on screen** (from `DATA` in `part2/storyboard/frames.js`):
- Cities: great-circle km by the haversine formula, Earth radius 6,371 km; Lisbon–Madrid 503, London–Paris 343, Lisbon–Moscow 3,906. MDS eigenvalues 14.271, 6.828, 0.025, then values within ±0.07 (millions of km², the small negatives from the Earth's curvature); share of the first two 0.999. Double-centring formula checked against `−1/2 J D² J`.
- Iris (centred): `XᵀX` eigenvalues 630.0, 36.2, 11.7, 3.6; `XXᵀ` the same four, then zeros; singular values √ of these: 25.10, 6.01, 3.41, 1.88 (from the unrounded eigenvalues). MDS on Euclidean distances vs PCA scores: largest difference 2.35 × 10⁻¹⁴, up to sign.
- Faces: 256 × 256 = 65,536; 65,536² ≈ 4.29 × 10⁹; 40² = 1,600.
- One-factor model: Σ = vvᵀ + diag(ψ), ψ = 0.19, 0.36, 0.51, 0.64; implied correlations 0.72, 0.63, 0.54, 0.56, 0.48, 0.42; 2,000 simulated rows (seeded generator, *one simulation*); sample correlations 0.72, 0.64, 0.57, 0.57, 0.51, 0.44.
- Rotation example: a simple-structure set (0.8, 0.0), (0.7, 0.1), (0.1, 0.8), (0.0, 0.6) turned by 35° gives the plotted (0.66, −0.46), (0.63, −0.32), (0.54, 0.60), (0.34, 0.49); `VVᵀ` is unchanged. It is a constructed example, not fitted to data, so the screen labels it *for example* (Appendix D).
- Purchase table: X = FG as in S3.2; singular values 8.66, 4.58, 0, 0.
- Parameter count: 100·101/2 = 5,050; 100·5 + 100 = 600.

**A.4 Drawn but not in the source, each labelled on screen:** the toy theatre, its curtain, batten and placards (S0-2, S5-1); the marionette rig and its tokens (S2-1 to S2-5, *illustration*); the face tiles (S1-3, S1-4); the point cloud with plumb lines (S1-1); the tip-to-tail arrows (S1-4); the oblique lean of the cross (S2-5); the document × word table and the diverging factor table (S3-3); the footlights (S3-2); the five-point configuration (S4-1); the chord-and-arc inset, the relief and the pushed-apart cities (S4-3); the Lisbon pin (S4-4); the bent grid of the Sammon panel (S4-5).

**A.5 Data sources.** The old deck's data script, `p2data.py` (the chapter's scratch scripts; this copy found at `/private/tmp/claude-502/s/466989949776/scratchpad/dr/p2data.py`), with Iris from `data/iris.csv`, city coordinates from its own table of twelve (latitude, longitude) pairs, and NumPy's `default_rng(0)` for the random rank check and the 2,000 simulated rows. Its outputs are embedded as `DATA` in `part2/storyboard/frames.js`. The Iris MDS and PCA scatters for S4-5 are not in `DATA` and must be computed at build time by the same lines of that script (Appendix C). *(2026-12-09: the chapter's data scripts and their inputs are now copied into `products/fewer-dimensions/src/`; see its README.txt.)*

---

## Appendix B: Pronunciation (as recorded)

A record of the spoken forms already in the voiceover, not a to-do. The narration was generated from the storyboard's `vo` through `part2/tools/gen-narr.mjs`, whose `SPOKEN` table replaces:
- `PCA` → "P-C-A" and `MDS` → "M-D-S" (both used in F19); `SVD` → "S-V-D", `t-SNE` → "t-snee", `LLE`, `LDA`, `CCA`, `KL`, `Isomap` → "Eye-so-map" (none occur in this video);
- `λ` → "lambda", `ψ` → "psi", `Σ` and `σ` → "sigma" (only "lambda" and "psi" occur).

Written out in the storyboard's own words, and recorded that way:
- **Matrices:** "X transpose X", "X X transpose", "V V transpose", "W transpose", "V T T transpose V transpose", "T T transpose", "the inverse of the covariance S"; capital "Psi" for the diagonal matrix (F08), "psi i" for one entry; "epsilon i".
- **Indices:** "d r s", "b r r", "b s s", "b r s", "v one one times v two one", "x one and x two", "g of x"; sizes "N by N", "d by k", "four by four", "hundred-and-fifty by hundred-and-fifty", "forty by forty".
- **Numbers:** decimals as digits ("36.2", "0.72", "8.66"), large counts in words ("sixty-five thousand", "five thousand and fifty", "sixty-six"), "thirty-five degrees", "fourteen degrees".
- **Names:** Lisbon, Madrid, London, Paris, Moscow, Europe; Iris; Sammon; the customers Dev and Cara.
- **Spelling:** British ("kilometres", "centring", "factorisation", "standardised", "judgement").

---

## Appendix C: Build plan

A Remotion project in `products/fewer-dimensions/part2/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/Root.tsx`, `Main.tsx`, `Board.tsx`, `chrome.tsx` (captions, countdown ring), `fx.tsx`, `kit.tsx`, `lib.tsx`, `timeline.mjs` and `tools/stills.mjs`, `frame.mjs`, `meta.mjs`. Leave out `verus.tsx`, `vthumb.tsx` and the kit's scenes. **Swap the palette** in `kit.tsx` to this series' vector-kit colours (Visual language): blue #6aa9ff, amber #ffbf5e, cyan #5fd3e0, violet #b39dff, slate #9aa3b5, rose #ff6b6b, green #5fd99a, paper #c9ced6, ink #ebe7e0, dim #8b919c, ground #16181d. Add a `motifs.tsx` for the recurring elements: the marionette rig (bars, valance, strings with thickness, tokens), the three matrix shapes, the city map (from `DATA.mdsRaw` and `DATA.mdsAligned`), the purchase table with F and G, and the countdown ring in amber.
2. **Audio.** Copy `part2/deck/audio/F01.mp3 … F20.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 20 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene its `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F20`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between one voice's end and the next one's start (no end holds). Each animation step is keyed by a cue name (`'s2'`) or a recorded time key (`'43.28s'`, the word's start as quoted here); a helper `at('projection')` that finds the word in the scene's `words` keeps scene code readable, with this outline's time as a check.
4. **Pauses.** F06, F10 and F18 each have one 4.0 s gap (at 11.65, 10.68 and 11.00 s). The countdown ring runs exactly over the gap, with a tick per number and a chime as it empties (`deck/sfx`); every other element in those scenes is frozen for its duration, and the top-right corner holds nothing else.
5. **Data.** `DATA` from `storyboard/frames.js` goes into `video/src/data.json` unchanged. Copy `p2data.py` (Appendix A.5) into `video/data/` before its scratch folder is cleared, and add the Iris MDS and PCA coordinates (two 150 × 2 arrays, plus species) by running its existing lines for that check. Every number on screen comes from `data.json`.
6. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`, each on its own layer and for a few seconds only): `evolve` (S0-1), `noise` (S2-1), `lut` (S3-3), `shrinkwrap` (S4-1), `fractal-noise` (S4-3). **Parameters are unchecked.** A glance at the `.d.ts` files found `evolve` (`progress` 0–1, `direction` left/right/top/bottom/angle, feather), `noise` (`amount`, `seed`, `premultiply`), `shrinkwrap` (`amount`, `displacement`, `highlightIntensity`, `wrinkleDensity`, `edgeTension`, `phase`, `seed`), `fractal-noise` (`scale`, `complexity`, `evolution`, `contrast`, `brightness`, `seed`, `amount`, …) and `lut` (`content`: an inline 3D `.cube` LUT). Notes: `noise` takes one seed per token layer, so each token is its own `HtmlInCanvas`; the `lut` needs a small generated `.cube` (17³) that sends rose hues to the ground colour and passes the blues; `fractal-noise` generates its own image, so render it on a layer under the map and mask or blend it in; `shrinkwrap` wraps the whole layer it is given, so give it the five points and their lines only, and draw the distance labels on a layer above it. Test each on a full-size still before building its scene.
7. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea; nothing moving in silence or during a gap; nothing top-right while the ring is up; every drawn extra labelled; subscripts real); then render to `out/hidden-causes-faithful-maps.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 15:45.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

9. **Build notes (Remotion storyboard, 2026-12-09).** Data: `video/src/data.json`, written by `video/tools/mkdata.py` (DATA from `storyboard/frames.js` unchanged, plus the Iris MDS and PCA coordinates and the 12 × 12 squared-distance table with its margins, computed by the lines of `src/p2data.py`). Deviations from the animation notes above:
   - **Heavy effects, as built.** `evolve` (S0-1): angle 110°, feather 0.22, progress 18.28 → 21.72 s, off at 22 s. `noise` (S2-1): one `Fx` per token, seeds 11/48/85/122, amount rising to 0.7 and back to 0 between "noise" and s1, then off; the ε labels stay. `lut` (S3-3): a generated 17³ cube that sends any colour whose red exceeds its green and blue by 0.12 to the ground colour #16181d; a LUT has no strength, so an unmapped copy above the LUT layer fades out over 1.8 s from "nonnegative", and after the 2.1 s window the table is drawn with the negatives already empty. `shrinkwrap` (S4-1): 25.52–33.0 s, amount ramped in and out, wrapping the points, lines and a dark hull; the distance labels move into a fixed list ("the given distances") outside the wrap at s1. `fractal-noise` (S4-3): turbulent-sharp, scale 70, contrast 1.3 → 2.6 on "detours", over an elliptical slate band under the map, 37.16–42.64 s.
   - **S0-1:** at s1 the table is relaid with smaller cells (24 px names, 22 px numbers) rather than scaled, so no text falls under the size floor.
   - **S2-2:** the 4 × 4 Σ is the one-factor battery of S2-3 (loadings 0.9, 0.8, 0.7, 0.6), so its numbers are computed rather than invented.
   - **S2-3:** the diagonal's "common part" shows 1 − ψ from the iterated fit (0.81, 0.65, 0.50, 0.39). The true loadings' labels leave when the pinching starts.
   - **S3-1:** the rank-one sheets are drawn in a panel to the right of the product shapes rather than peeling off the X in the top row.
   - **S3-2:** Dev's row of F does not rotate; its two cells move to sit under G's *water* column, pair against pair, with `2·1` and `1·1` beside them.
   - **S3-3:** the document × word table uses the words goal, match, team, score / vote, party, law, poll (*for example*); the diverging table is three "parts" of eight entries (*illustration*). Known purchase cells: #1 flour, water; #2 balls, shoes; Cara flour, water; Dev sugar, balls.
   - **S4-4:** the Lisbon–Moscow line is drawn on both maps, but its length is given once beside the answer (*Lisbon–Moscow: 3,906 km on both maps*), not on the lines, where it hid city names. The *No.* answer sits top left, clear of the ring.
   - **S2-5:** the blank name tags hang near the hinge, one on each arm, so they don't cover the arm labels.
   - **Review fixes (2026-12-09):** the maths setter draws ‖ and | as real rules (two or one inline borders at full cap height) instead of the thin fallback glyph (S1-2, S4-2, S4-5); the S4-5 scatter flips point positions rather than the marker shapes, so the third species stays a triangle instead of turning into a hexagram, and its legend uses the same SVG circle, square and triangle with the species names; the forty face tiles (S1-3, S1-4) fan out as a hand of cards, 2° apart about a pivot below, with a *forty photos* caption in S1-3, instead of a squared stack that read as a solid block.
   - **S2-2:** a heading, *a saving in parameters*, sets in at s3 so the 1.8 s before "full" is not empty.
   - **S4-5:** the MDS coordinates are the PCA scores with **both** signs flipped (computed), so the top sheet flips about the vertical axis and then the horizontal one. The Sammon panel's mismatch bars use illustrative values (mismatch 0.20–0.35 for original distances 0.5, 1, 2, 4), labelled *illustration*.

---

## Appendix D: Decisions

- **Title.** *Hidden Causes, Faithful Maps*, the old deck's title, kept: the recorded voiceover says it in F02 and F20. The subtitle on the title card is *One eigenvector trick, four readings*. No series line anywhere.
- **Recorded lines that break a rule, left as recorded** (the voiceover is fixed):
  - F20: "When the examples come with classes, there's a better question to ask: which directions pull the classes apart?" A tease of material outside the video (it names no video). On screen: only the *no labels* tag; nothing is promised or shown.
  - F01 and F03: "the same eigenvector machinery as principal components", "Principal components come from X transpose X". The voice assumes principal components are known. On screen, S1-1 adds a one-line card (*principal components: eigenvectors of XᵀX, the directions of greatest spread*) so the video stands alone.
  - F09: "Now simulate two thousand people". The simulated people are rows of numbers; the screen shows a block of 2,000 rows, never figures.
  - F13 and F14 name the customers Dev and Cara. They are invented, and the voice names them, so they stay as row labels; the other two rows, which the voice never names, are *#1* and *#2* (the old deck called them Ann and Ben).
- **On screen versus the old reveal.js deck:**
  - The old outline's "Spearman's g, contested" note is dropped: it names a person and the voice never says it. The bar is tagged only *one general factor*.
  - The S2-5 loadings were called "fitted" in the old deck; they are a constructed example (Appendix A.3) and are labelled *for example*.
  - The old deck drew `XᵀX` in rose in S1-3; here it stays cyan (its colour everywhere else) and only the *≈ 4.3 billion entries* caption is rose.
  - The forty faces are blank tiles with an oval outline, not drawn faces.
  - The road-distance distortion (S4-3) was a note in the old deck; here it is drawn, over a fractal relief, and labelled *illustration, not computed*.
  - The S4-5 Iris overlay is new; its coordinates come from the old data script's own check (Appendix C, step 5).
- **The puppetry world.** The rig is the video's one constant metaphor, and only for factor analysis, where a hidden cause pulling visible things on strings is the model itself. The theatre (curtain, batten, placards, footlights) frames the opening, the close and one singular-value beat. Everything in S1 and S4 is plain diagram motion.
- **Effect lengths.** `shrinkwrap` runs about 7 s (25.5–33 s in F15), the longest, because slide, rotate and flip are three separate spoken moves; if it reads as too long in stills, wrap on "Slide" (27.76 s) instead of "freedom". `fractal-noise` runs about 5.5 s (37–42.6 s in F17).

---

## Appendix E: Coverage

| Frame | Slide | Old beat (chapter outline, Part 2) | Source section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 2.1 Cold open: a map from a distance table | §6.7 (city example) | 193–195 |
| F02 | S0.2 | 2.1 (title, four readings) | §§6.4–6.7 overview | 181–197 |
| F03 | S1.1 | 2.2 Two matrices, same eigenvalues | §6.4 | 181–182 |
| F04 | S1.2 | 2.2 (Iris check; √λ correction) | §6.4 | 182–183 |
| F05 | S1.3 | 2.3 When N < d | §6.4 | 183 |
| F06 | S1.4 | 2.4 Pause 1 | §6.4 | 183 |
| F07 | S2.1 | 2.5 Factor analysis: arrows the other way | §6.5 | 184–186 |
| F08 | S2.2 | 2.6 What the model implies | §6.5 | 185–187 |
| F09 | S2.3 | 2.7 A one-factor example | §6.5 | 187–189 |
| F10 | S2.4 | 2.8 Pause 2 | §6.5 | 186–187 |
| F11 | S2.5 | 2.9 Rotation | §6.5 | 189–190 |
| F12 | S3.1 | 2.10 SVD | §6.6 | 190–191 |
| F13 | S3.2 | 2.11 Matrix factorisation | §6.6 | 191–192 |
| F14 | S3.3 | 2.11 (LSI, nonnegative, recommendation) | §6.6 | 192–193 |
| F15 | S4.1 | 2.12 MDS: only distances | §6.7 | 192–193 |
| F16 | S4.2 | 2.12 (double centring) | §6.7 | 193–194 |
| F17 | S4.3 | 2.13 The map | §6.7 | 193–195 |
| F18 | S4.4 | 2.14 Pause 3 | §6.7 | 193 |
| F19 | S4.5 | 2.15 MDS = PCA; Sammon mapping | §6.7 | 196–197 |
| F20 | S5.1 | 2.16 Outro | §§6.4–6.7 | 181–197 |

---

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (rig, matrix shapes, city map, purchase table, countdown ring) are not counted as devices; callbacks are marked.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | coordinate stubs struck off a distance table; the map evolving in beside it | `evolve` |
| S0-2 | toy-theatre curtain rising; four placards flown in from one batten | — |
| S1-1 | matching edges zip shut into XᵀX and XXᵀ; plumb lines onto w | — |
| S1-2 | eigenvalue twins landing flush; a vector stretched against the unit circle, the λ ghost overshooting | — |
| S1-3 | a square too big for the screen; two photo tiles overlaid into one cell; the grid growing a row | — |
| S1-4 | forty arrows tip to tail closing a loop (pause 1) | — |
| S2-1 | arrowheads sliding to the other end; z rising into a hidden control bar | `noise` |
| S2-2 | covariance cells parting into two layers; diagonal cells standing up as gauges; one bar lifting two tokens; surplus cells fading | — |
| S2-3 | two strings pinched together drop their product; ghost strings thinning by iteration | — |
| S2-4 | callback: S2-2's gauge, filled 0.81 and 0.19 (pause 2) | — |
| S2-5 | T meeting Tᵀ and dropping out; the control cross turning 35° under fixed points, strings going slack | — |
| S3-1 | X separating into rank-one sheets; eigenvalue squares collapsing to their sides | — |
| S3-2 | a row of F laid along a column of G; footlights for singular values | — |
| S3-3 | negatives mapped to zero, parts stacking; "?" cells filling | `lut` |
| S4-1 | the configuration wrapped into one package, slid, turned and flipped | `shrinkwrap` |
| S4-2 | margins of averages built round a table and peeled off; XXᵀ fitting over B | — |
| S4-3 | axes sized by their eigenvalues; the map turned north-up; terrain pushing cities apart | `fractal-noise` |
| S4-4 | a reflection sweep across a mirror line; a pin from outside the table (pause 3) | — |
| S4-5 | two tracing sheets overlaid and one flipped; mismatch segments rescaled | — |
| S5-1 | callback: S0-2's placards relit, the curtain falling | — |
