# Fewer Dimensions *(series working title)*
### A four-part series on dimensionality reduction: choosing features, projecting them, and keeping the structure that matters

*An outline for presentations of Chapter 6, "Dimensionality Reduction", of Ethem Alpaydın, *Introduction to Machine Learning*, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`, PDF pages 166–225, sections 6.1–6.13 and the Notes; exercises and references skipped). The chapter splits into four videos of 11–16 minutes. Each one stands alone.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style, drawn with the vector kit (planes, arrows, matrices).

- **Standalone.** No video says "the book", "chapter", "section", "figure", "exercise", "part N" or "video N". Each opens on its own question and closes on its own takeaway. Cross-references between parts are made by idea ("the same eigenvector trick"), never by number.
- **Real numbers on screen.** Every plot is computed, not sketched. The sources are the Iris data (150 flowers, 4 measurements, 3 species), the 8 × 8 handwritten digits (1,797 images, 64 pixels), straight-line distances between twelve European cities, and small synthetic sets whose generating code lives in the scratch scripts (`p1data.py` … `p4data.py`). Where a number differs from the source text, the video uses the recomputed one; see *Corrections*.
- **Notation.** Bold lower-case is a vector (**x**, **w**). Upper case is a matrix (**S**, **W**, **X**). Each new symbol is spoken before it appears: "the covariance matrix, S". N is the number of instances, d the number of inputs, k the number we keep.
- **Mono rules:** ⇒ (never ⟹); 1/2 (never ½); ᵀ for transpose.

---

## 0. Production frame

| | |
|---|---|
| **Audience** | Someone who has met vectors, matrices and eigenvectors, and knows what a classifier does, but has not studied dimensionality reduction. No calculus beyond "set the derivative to zero". |
| **Series thesis** | Fewer inputs mean cheaper, steadier, more readable models. You can *select* a subset of inputs, or *extract* new ones. Linear extraction methods (PCA, factor analysis, MDS, LDA, CCA) all end in an eigenvector problem; they differ in what they ask the projection to preserve. Nonlinear methods (Isomap, LLE, Laplacian eigenmaps, t-SNE) keep only *local* neighbourhoods and let the global shape follow. |
| **Runtime** | ≈ 57 min in four parts: 1 ≈ 15 min, 2 ≈ 16 min, 3 ≈ 11 min, 4 ≈ 15 min. |
| **Pause beats** | 11 in all, 4 s each (ring + chime), 2–3 per part. |

---

## Part 1 · *Keep the Spread*: subset selection and principal component analysis (6.1–6.3)

**Thesis:** to drop inputs, either keep the best few (subset selection) or rotate to new axes and keep the ones along which the data spreads most (PCA). PCA's axes are the eigenvectors of the covariance matrix.

1. **Cold open: too many inputs.** A 64-pixel digit next to its four-number Iris cousin. More inputs cost memory, time, data and variance. The two routes: select k of the d inputs, or extract k new ones.
2. **Why reduce at all** (6.1). Cheaper training and testing, no cost to measure an input you have dropped, simpler models vary less on small samples, fewer features can be interpreted as hidden factors, and 2-D data can be plotted.
3. **Forward selection** (6.2). Start empty, add the input that most lowers *validation* error, stop when nothing helps. Worked on Iris with a nearest-mean classifier, 20 flowers per species for training and 30 for validation: single features score 0.76, 0.58, 0.92, 0.94, so petal width goes in first; then petal length (0.96); adding either sepal measure gives 0.94, so stop. All four features also give 0.94, so dropping two *improves* accuracy.
4. **The cost and the catch.** d + (d − 1) + … trainings, O(d²). It is greedy, so it can miss a pair that is useless alone and strong together. Backward selection, floating search, and the warning that the chosen set depends on the classifier and on the split (with two random splits, petal *length* goes in first).
5. **Pause 1:** two features, each useless alone, together perfect: will forward selection find them? *No: it scores them one at a time, so neither is ever added.* Shown with an XOR-like scatter.
6. **When selection fails:** a face is not in any one pixel. Extraction instead.
7. **PCA, the idea** (6.3). Project onto a unit vector **w**: z = **w**ᵀ**x**. Choose **w** to make Var(z) = **w**ᵀ**Σw** largest. A live 2-D scatter shows the projected spread growing and shrinking as **w** turns.
8. **The derivation.** Lagrange with ‖**w**‖ = 1 gives **Σw** = α**w**: an eigenvector, and the variance *is* the eigenvalue. So take the largest. The second component maximises variance orthogonal to the first, and is the second eigenvector. The components are uncorrelated.
9. **Centre and rotate.** z = **W**ᵀ(**x** − **m**): the data is moved to the origin and the axes turned onto the eigenvectors, and the variances along the new axes are the eigenvalues. The same result as a spectral decomposition, **S** = **CDC**ᵀ, which makes Cov(z) diagonal.
10. **How many to keep.** The proportion of variance explained, (λ₁ + … + λₖ)/(λ₁ + … + λ_d). Scree graph and elbow. Standardised Iris: 2.92, 0.91, 0.15, 0.02 → 73 %, 96 %.
11. **Pause 2:** how many components for 90 %? *Two: 73 % → 96 %.*
12. **Digits.** 64 pixels; 21 components reach 90 % of the variance; the first two already show digit clusters.
13. **Pause 3:** standardised data, d = 4: what does the "keep eigenvalues above the average" rule keep? *The eigenvalues sum to the trace, 4, so the average is 1, and only λ₁ = 2.92 passes: one component.*
14. **Scale and outliers.** Standardise (or use the correlation matrix) when units differ, because otherwise the biggest-unit input dominates: raw Iris puts 92 % on one component that is mostly petal length. PCA is sensitive to outliers.
15. **Reconstruction.** x̂ = **W**z + **m**; among orthonormal projections, PCA minimises Σ‖**x** − x̂‖², and the error is the sum of the dropped eigenvalues (times N − 1).
16. **Outro.** Select or extract; PCA keeps the spread. Tease: what if you only have distances, or hidden causes?

## Part 2 · *Hidden Causes, Faithful Maps*: feature embedding, factor analysis, SVD and matrix factorisation, multidimensional scaling (6.4–6.7)

**Thesis:** the same eigen-machinery can run on the N × N matrix of similarities instead of the d × d covariance; can be read generatively (factor analysis); can factor any data matrix (SVD, matrix factorisation); and can turn a table of distances into a map (MDS).

1. **Cold open: a map from a distance table.** Twelve cities' distances in, a map of Europe out.
2. **Two matrices, same eigenvalues** (6.4). With centred **X**, PCA uses **X**ᵀ**X** (d × d). If **X**ᵀ**X w** = λ**w** then **XX**ᵀ(**Xw**) = λ(**Xw**). The N-dimensional eigenvectors of **XX**ᵀ *are* the new coordinates (feature embedding), but after scaling: **v** = **Xw**/√λ, so the coordinates are √λ · **v**.
3. **When N < d.** Faces: 65,536 pixels, 40 images. Work with the 40 × 40 matrix. Caveat: no projection vectors, so a new point means redoing the calculation. **XX**ᵀ holds pairwise dot products, i.e. similarities.
4. **Pause 1:** 40 centred face images of 65,536 pixels: at most how many nonzero eigenvalues? *39: centring removes one dimension (the rows sum to zero).*
5. **Factor analysis: arrows the other way** (6.5). PCA: z = **W**ᵀx. FA: x − μ = **Vz** + ε, with k unit-normal, uncorrelated factors and specific noise ε with variances ψᵢ.
6. **What the model implies.** **Σ** = **VV**ᵀ + **Ψ**. Var(xᵢ) = Σⱼ vᵢⱼ² + ψᵢ (common plus specific). Cov(x₁, x₂) = Σⱼ v₁ⱼv₂ⱼ: high only if both load on the same factor. Cov(**x**, **z**) = **V**. Parameters: d(d + 1)/2 → dk + d.
7. **A one-factor example.** Four test scores with loadings 0.9, 0.8, 0.7, 0.6 on one "general" factor (Spearman's g, contested). Estimating with V = **CD**^(1/2) and ψᵢ = sᵢ² − Σⱼ vᵢⱼ².
8. **Pause 2:** standardised score, loading 0.9: what is its specific variance? *1 − 0.81 = 0.19.*
9. **Rotation.** **V** and **VT** fit equally well for any orthogonal **T**: choose the most interpretable axes; orthogonal vs oblique rotation; interpretability is subjective. Factor scores by regression: **Z** = **XS**⁻¹**V**. For pure reduction FA offers nothing over PCA, only interpretation.
10. **SVD** (6.6). **X** = **VAW**ᵀ for any N × d matrix; the singular values are √λ of both **XX**ᵀ and **X**ᵀ**X**; X = Σ **v**ᵢ aᵢ **w**ᵢᵀ, so drop the small aᵢ.
11. **Matrix factorisation.** **X** ≈ **FG**: customers × products = (customers × factors)(factors × products). A worked 4 × 5 purchase table built from two factors. Latent semantic indexing; nonnegative factorisation; recommendation with missing entries.
12. **MDS** (6.7). Given only distances dᵣₛ, place points so Euclidean distances match. From d²ᵣₛ = bᵣᵣ + bₛₛ − 2bᵣₛ and centring: bᵣₛ = ½(d²ᵣ· + d²·ₛ − d²·· − d²ᵣₛ) (double centring). Then B = **XX**ᵀ, so feature embedding gives the coordinates √λⱼ cⱼ.
13. **The map.** Computed MDS on straight-line distances between Lisbon … Moscow; two eigenvalues dominate. Any rotation or mirror image is equally good. With road distances, regions with mountains and lakes would stretch.
14. **Pause 3:** flip the map left to right: is it worse? *No: every distance is unchanged.*
15. **MDS = PCA** on Euclidean distances; on standardised distances it equals PCA on the correlation matrix. Sammon mapping: a nonlinear g(x|θ) fitted to minimise the stress.
16. **Outro.** One eigen-trick, four readings.

## Part 3 · *Pull Apart, Line Up*: linear discriminant analysis and canonical correlation analysis (6.8–6.9)

**Thesis:** if you have labels, project to *separate* classes (LDA); if you have two views of the same thing, project to *correlate* them (CCA). Both are still eigenvector problems.

1. **Cold open: PCA's blind spot.** Two elongated, parallel classes: PCA picks the long axis and mixes them; another direction splits them cleanly.
2. **Fisher's criterion** (6.8). Project z = **w**ᵀ**x**. Want projected means far apart, |m₁ − m₂|, and each class tight, s₁² + s₂². J(**w**) = (m₁ − m₂)²/(s₁² + s₂²).
3. **Scatter matrices.** Numerator **w**ᵀ**S_B w** with **S_B** = (**m**₁ − **m**₂)(**m**₁ − **m**₂)ᵀ; denominator **w**ᵀ**S_W w** with **S_W** = **S**₁ + **S**₂.
4. **The answer.** Setting the derivative to zero gives **w** ∝ **S_W**⁻¹(**m**₁ − **m**₂). It is the optimal discriminant when the classes are normal with a shared covariance, and still usable when they are not. Computed on the cold-open data: projected class overlap drops from heavy (PCA) to none (LDA).
5. **K classes.** **S_W** = Σ **S**ᵢ, **S_B** = Σ Nᵢ(**m**ᵢ − **m**)(**m**ᵢ − **m**)ᵀ; maximise |**W**ᵀ**S_B W**| / |**W**ᵀ**S_W W**|; the solution is the leading eigenvectors of **S_W**⁻¹**S_B**. **S_B** has rank at most K − 1.
6. **Pause 1:** ten digit classes: at most how many LDA dimensions? *Nine.*
7. **Digits after LDA** (computed): clusters separate better than with PCA in two dimensions. If **S_W** is singular, run PCA first, but not too far.
8. **Two views** (6.9). Lip images and audio; pictures and captions. **x** ∈ ℝᵈ, **y** ∈ ℝᵉ, both inputs.
9. **The criterion.** Maximise Corr(**w**ᵀ**x**, **v**ᵀ**y**) = **w**ᵀ**S_xy v**/(√(**w**ᵀ**S_xx w**) √(**v**ᵀ**S_yy v**)). Equivalently, maximise **w**ᵀ**S_xy v** with both variances 1.
10. **Eigenvectors again.** **w** is an eigenvector of **S_xx**⁻¹**S_xy S_yy**⁻¹**S_yx**, and **v** of the mirror matrix. **The eigenvalue is the squared canonical correlation** (correction).
11. **Pause 2:** the top eigenvalue is 0.52: what is the correlation? *√0.52 ≈ 0.72.* Computed example.
12. **Canonical variates.** aᵢ = **w**ᵢᵀ**x**, bᵢ = **v**ᵢᵀ**y**; at most min(d, e) pairs; uncorrelated apart from their partner. Use only when the two sets really depend on each other (sky ↔ blue, not signature ↔ iris). With 1-of-K labels as **y**, CCA gives Fisher's LDA.
13. **Outro.** Unsupervised, supervised, paired: what you ask the projection to keep.

## Part 4 · *Follow the Fold*: Isomap, locally linear embedding, Laplacian eigenmaps, t-SNE (6.10–6.13)

**Thesis:** when data lies on a curved surface, straight-line distance lies. Trust only the neighbours, and let the global shape be stitched together from overlapping local pieces.

1. **Cold open: a rolled-up strip.** Points along a spiral: two ends close in a straight line, far apart along the curve. PCA squashes the roll.
2. **Manifolds and geodesic distance** (6.10). The faces-turning-heads example; distance along the manifold, not through space.
3. **Isomap.** Connect neighbours (ε-ball or n nearest), weight edges by Euclidean length, take shortest paths as geodesic distances, then MDS. Computed on the spiral: the 1-D coordinate is the arc length, in order.
4. **Pause 1:** what goes wrong if ε is too large? *Shortcut edges jump across the gap between turns, and the unrolled order breaks.* Shown.
5. **Isomap's limits.** Too small ε disconnects the graph; slow for big N (landmarks help); no mapping for new points.
6. **LLE** (6.11). Write each point as a weighted sum of its neighbours: minimise Σ‖**x**ʳ − Σₛ Wᵣₛ**x**ˢ‖², with weights summing to 1. Then keep **W** and place **z** to satisfy the same weights. The solution is the bottom eigenvectors of **M** = (**I** − **W**)ᵀ(**I** − **W**), skipping the lowest.
7. **LLE details.** k ≤ n − 1; n too small disconnects, too large breaks local linearity; new points by reusing weights or by training a regressor.
8. **Laplacian eigenmaps** (6.12). Similarity Bᵣₛ = exp(−‖**x**ʳ − **x**ˢ‖²/2σ²) for neighbours, 0 otherwise. Minimise ½Σ Bᵣₛ(zᵣ − zₛ)² = **z**ᵀ**Lz** with **L** = **D** − **B**.
9. **Pause 2:** why skip the eigenvector with eigenvalue 0? *It is the constant vector: every point at the same place.*
10. **Computed:** the spiral's Laplacian eigenvector orders the points along the curve; Iris after MDS vs after a Laplacian eigenmap; the link to spectral clustering.
11. **t-SNE** (6.13). Turn distances into neighbour probabilities: p_{s|r} ∝ exp(−‖**x**ʳ − **x**ˢ‖²/2σᵣ²), σᵣ chosen per point; symmetrise pᵣₛ = (p_{s|r} + p_{r|s})/2N. In the map, a heavy-tailed t kernel qᵣₛ ∝ (1 + ‖**z**ʳ − **z**ˢ‖²)⁻¹.
12. **Why the heavy tail.** Crowding: moderately far points can sit farther apart in 2-D without cost.
13. **The objective.** KL(P‖Q) = Σ pᵣₛ log(pᵣₛ/qᵣₛ), minimised by gradient descent from a small random start. It is not convex, so different starts give different pictures.
14. **Pause 3:** run it twice on the same data: same picture? *Not necessarily: random start, nonconvex objective.* Computed: two seeds.
15. **The common thread.** Every method keeps some neighbourhood statistic: linear methods over all pairs, nonlinear ones locally. None learns a mapping for new points except by a separate regressor.
16. **Outro.** Select, project, embed.

---

## Corrections and refinements to the source

Each was checked numerically in the scratch scripts. In the video, the corrected form is shown without comment, or with a one-line "careful" note where a viewer comparing with other texts would trip.

1. **Feature embedding normalisation** (6.4). The source prints **v**ᵢ = **Xw**ᵢ/λᵢ. Because ‖**Xw**ᵢ‖² = λᵢ, it is **v**ᵢ = **Xw**ᵢ/√λᵢ, which the next equation (multiplying back by √λᵢ) already assumes. Verified: ‖Xw‖² = λ on random data.
2. **Canonical correlation** (6.9). The source says the amount of correlation equals the shared eigenvalue λ₁. The eigenvalue of **S_xx**⁻¹**S_xy S_yy**⁻¹**S_yx** is the *squared* canonical correlation: in the example, eigenvalue 0.520, correlation 0.721 = √0.520.
3. **Rank with few samples** (6.4). The source says that with 40 face images the rank "can never exceed forty". After subtracting the mean, it is at most N − 1 = 39. Verified on a random 40 × 1000 matrix.
4. **Back-projection** (6.3). The source writes "when **W** is an orthogonal matrix such that **WW**ᵀ = **I**". With k < d, **W** is d × k with orthonormal columns: **W**ᵀ**W** = **I**, while **WW**ᵀ is the projection onto the kept subspace (≠ **I**).
5. **Parameter count** (6.5). The source has "from d² to d·k + d". A covariance matrix is symmetric: d(d + 1)/2 free numbers.
6. **Loadings as correlations** (6.5). Cov(**x**, **z**) = **V** gives covariances; they are correlations only when each xᵢ has unit variance (standardised data, or **R** in place of **S**).
7. **Iris accuracy** (6.2). Recomputed with the first 20 flowers of each species for training: single-feature accuracies 0.76, **0.58** (52/90, printed as 0.57), 0.92, 0.94; pairs with feature 4: 0.87, 0.92, 0.96; triples 0.94, 0.94; all four 0.94. Everything else matches.
8. **Digits** (6.3). The full Optdigits set is not on hand; on the 1,797-image 8 × 8 subset, 20 components explain 89.4 % and 21 reach 90.3 %, which agrees with the source's "about twenty". The video quotes the recomputed numbers.
9. **Kullback–Leibler "distance"** (6.13). It is a divergence: not symmetric, no triangle inequality. The video says "divergence".
10. **Kernel wording** (6.13). The Gaussian kernel *decreases* with distance; it is not "inversely proportional" to it.

Citation slips, not voiced: "Kohavi and John 2007" is 1997, and "Belkin and Nyogi" is Niyogi.

## Open decisions

- The series title (alternatives: *Fewer, Better Inputs*; *Squeezing the Data*) and the four part titles.
- Whether Part 2 should drop the rotation frame to stay near 15 minutes.
- Whether Part 4 should show the LLE weight solve (a small linear system) or only describe it.

---

## Production notes (as built)

| Part | Title | Frames | Runtime | Pause beats |
|---|---|---|---|---|
| 1 | Keep the Spread | 23 | 14:15 | 3 |
| 2 | Hidden Causes, Faithful Maps | 20 | 15:42 | 3 |
| 3 | Pull Apart, Line Up | 15 | 10:33 | 2 |
| 4 | Follow the Fold | 18 | 11:21 | 3 |

Runtime is the sum of the narration lengths plus 0.5 s a frame.

- **Open decisions, as resolved.** The working titles were kept. Part 2 keeps its rotation frame. Part 4 shows the computed LLE weights for one point (they sum to 1, two are negative) but not the linear solve.
- **Additions beyond the source**, each checked numerically:
  - Part 2: the one-step factor estimate V = CD^(1/2) overstates the weaker loadings (0.90, 0.86, 0.80, 0.74 against a true 0.9, 0.8, 0.7, 0.6). Refitting with Ψ taken off the diagonal gives 0.90, 0.81, 0.71, 0.63.
  - Part 2: the raw MDS city map comes out tilted by 14°. It is turned north-up for display, and all 66 distances come back within 18 km.
  - Part 3: in the CCA example, no raw cross-correlation exceeds 0.47, but the top canonical pair reaches 0.72 (eigenvalue 0.520).
  - Part 3: the digits' S_W is singular. Pixels 0, 32 and 39, on the edge of the grid, are blank in every image, so S_W has rank 61 of 64. PCA to 61 dimensions comes first. In 2-D, nearest-mean accuracy is 62 % with PCA and 70 % with LDA.
  - Part 4: the spiral uses the plain Laplacian L, as the source does. The Iris eigenmap is solved as Lz = λDz, the degree-weighted form, because with plain L a few loosely connected flowers take over the second axis.
  - Part 4: for Isomap on the spiral, ε = 0.3 disconnects the graph, ε = 0.6 unrolls it (rank agreement 1.00), and ε = 2.2 adds 498 shortcut edges (rank agreement 0.37, the same as PCA).
  - Part 4: two t-SNE runs on Iris (seeds 0 and 1) both reach KL 0.152, but the layouts differ.
