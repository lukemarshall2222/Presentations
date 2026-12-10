# Follow the Fold
### When data lies on a curved surface: four methods that trust only the neighbours (Isomap, locally linear embedding, Laplacian eigenmaps, t-SNE) and let the shape unroll
*An explainer for sections 6.10–6.13 of Chapter 6, "Dimensionality Reduction", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 207–218 (`material/intro-ML.pdf`): Isomap (pp. 207–210), locally linear embedding (pp. 210–213), Laplacian eigenmaps (pp. 213–216) and t-SNE (pp. 216–218). Every plot is computed (Appendix A); the old outline's Part 4 is in `products/fewer-dimensions/OUTLINE.md`.*

A rendered video (Remotion, 1920×1080) of 18 scenes that reuses the recorded voiceover in `part4/deck/audio` (Clyde, `eleven_v4`, 18 files `F01.mp3` … `F18.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, on screen or in the voice: no "chapter", "section", "figure", "part 4" or series line. No other video is assumed. Two recorded lines lean outside the video ("like feature embedding" in F06, and "That rounds out the ways to fewer dimensions: select … project …" in F18); they are left as recorded, and the screen adds nothing to them (Appendix D).
- **No people** beyond what the recorded voice already names. The voice speaks of "a photo of a face", "someone slowly turning their head" and "many people" (F03); the screen draws one plain line-sketch face on a paper tile (*illustration*) and, for "many people", only curves. No authors, no citations (the source's "Belkin and Nyogi" slip is not shown).
- **Forward references are dropped** on screen. The voice is fixed, so its lines stay as said; nothing on screen points to other material.
- **Every number and plot is computed,** as the old outline says: the noisy spiral (160 points, *one simulation*), Iris (150 flowers, standardised) and two t-SNE runs on Iris (seeds 0 and 1, *one simulation each*). The values come from the DATA block of `part4/storyboard/frames.js` (Appendix A). Illustrative drawings (a sketched face, small example matrices, cost cards, the marbled landscape) are labelled *illustration* or *for example*.
- **The voiceover is fixed.** Same 18 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s1 (16.32 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "scrambled:" (32.00 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S1.3, S3.2 and S4.4), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring, top-right; **nothing moves during a gap except the ring**, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-1 · …*). The rules, after `REMOTION_GUIDE.md` §11 and the models:
  - Each animation shows the idea the narration is on at that moment: a roll unrolling, a thread pulled taut through a graph, a crease pattern of weights that survives turning, a paper tab stretched between similar points, a sphere of neighbours pressed flat. None is decoration.
  - One moving idea at a time, and it moves only while the narration is on it.
  - No device is used twice in this video, except the five recurring elements below and callbacks named as callbacks. The metaphors come from one world, **origami: paper folded, creased and unfolded**. Nothing repeats the earlier Alpaydın videos' signature devices (`REMOTION_GUIDE.md` §11): no conveyor, no glow on outliers, no line-to-curve morph, no marbles rolling down a landscape, no rotary knob, no ruler, no count-ups, no card flips, no stamps. Green and red are the rank-agreement tag's colours and the colours of along-the-curve versus straight-through distance; they are never a slide's main idea.
  - The five heavy effects (`@remotion/effects/<name>`) are used once each, for one meaning, for a few seconds:
    - `cylinder`: the paper strip rolled up into the spiral (S0-1);
    - `waves`: many head-turn curves, one per person, sweeping out a surface (S1-1);
    - `turbulent-displace`: a neighbourhood too big to be flat, crumpling (S2-2);
    - `sphere`: the many neighbours of a high-dimensional point, all at one distance, on a ball that cannot be pressed flat without crowding (S4-2);
    - `liquid-contours`: the non-convex objective as marbled paper, two starts drifting into two different hollows (S4-3).
  - No other heavy effects. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D hinges for folds, one camera push-in in S2-1). Effect parameters are unchecked (Appendix C).
  - Anything drawn that is not in the source or the computed data is labelled on screen (*illustration*, *for example*).
- **Mono rules:** 1/2, never ½; ⇒, never ⟹; ᵀ for transpose. Subscripts render as real subscripts: `Wᵣₛ`, `Bᵣₛ`, `pᵣₛ`, `qᵣₛ`, `σᵣ`, and `p_{s|r}` (written so here) renders as p with the subscript s|r. Instance indexes are superscripts, as in the source: `xʳ`, `zˢ`.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:12 of recorded speech (672.4 s over 18 frames), about **11:24** with ~0.65 s per scene for tails and gaps. 6 sections, 18 slides. |
| **Assumed audience** | Someone who has met vectors, matrices and eigenvectors, and knows what principal components and multidimensional scaling do in a sentence each (the voice names them without teaching them). No calculus beyond "minimise this sum". |
| **Thesis** | When data lies on a curved surface, straight-line distance lies: two points on neighbouring turns of a roll are close through space and far along it, and any linear projection scrambles the order. So trust only short distances, between near neighbours, and let the global shape be stitched together from overlapping local pieces. **Isomap** measures distances along a graph of neighbours and hands them to multidimensional scaling; **locally linear embedding** rebuilds each point from its neighbours and keeps those weights in fewer dimensions; **Laplacian eigenmaps** keep similar neighbours close; **t-SNE** matches neighbour probabilities, with a heavy-tailed kernel in the map. Three of them end in an eigenvector problem; t-SNE descends a non-convex objective. None of them gives a function for new points. |
| **One-line answer** | Trust the neighbours, stitch the small pieces together, and the shape unrolls. |

**Terminology (all already in the recorded voiceover):**
- **Manifold:** the curved surface the data lies along. **Geodesic distance:** distance measured along it, not straight through the space.
- **ε-neighbourhood / n nearest neighbours:** the two ways to choose who counts as a neighbour.
- **Isomap:** neighbour graph → shortest paths → multidimensional scaling. **Landmark points:** a subset used to cut the cost.
- **Locally linear embedding:** reconstruction weights from the neighbours, kept fixed while new low-dimensional points are placed.
- **Laplacian eigenmaps:** similarities between neighbours, and the **graph Laplacian** L = D − B.
- **Spectral clustering:** compute these eigenvectors first, then cluster in their space (named only).
- **t-SNE:** neighbour probabilities, a per-point width σᵣ set by the **perplexity**, a **Student-t** kernel in the map, and the **Kullback–Leibler divergence**, minimised by gradient descent. **Crowding:** not enough room in two dimensions for all of a point's moderately distant neighbours.

### Notation on screen
- **Data:** `xʳ` (instance r, d inputs), new coordinates `zʳ` (k of them; k = 1 on the spiral, 2 on Iris). N is the number of points.
- **Isomap:** `ε`, `n`; edge length `‖xʳ − xˢ‖`.
- **LLE:** minimise `Σᵣ ‖xʳ − Σₛ Wᵣₛ xˢ‖²` with `Σₛ Wᵣₛ = 1` and `Wᵣₛ = 0` unless s is a neighbour of r; then minimise `Σᵣ ‖zʳ − Σₛ Wᵣₛ zˢ‖² = zᵀMz`, `M = (I − W)ᵀ(I − W)`.
- **Laplacian eigenmaps:** `Bᵣₛ = exp(−‖xʳ − xˢ‖² / 2σ²)` for neighbours, else `0`; minimise `(1/2) Σᵣₛ Bᵣₛ (zʳ − zˢ)² = zᵀLz`, `L = D − B`, `D` diagonal with `Dᵣᵣ = Σₛ Bᵣₛ`.
- **t-SNE:** `p_{s|r} = exp(−‖xʳ − xˢ‖² / 2σᵣ²) / Σₖ≠ᵣ exp(−‖xʳ − xᵏ‖² / 2σᵣ²)`; `pᵣₛ = (p_{s|r} + p_{r|s}) / 2N`; `qᵣₛ = (1 + ‖zʳ − zˢ‖²)⁻¹ / Σₖ≠ₗ (1 + ‖zᵏ − zˡ‖²)⁻¹`; `KL(P‖Q) = Σᵣₛ pᵣₛ log(pᵣₛ / qᵣₛ)` (natural log in the worked numbers).
- **Never more than ~4 lines of prose** beside a formula or a plot. Lists build one item at a time.

### Visual language
The series' palette and colour code (from the deck's vector kit, `part4/storyboard/draw.js`), unchanged:
- **Ground and type:** near-black ground #16181d, ink #ebe7e0, dim ink #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for formulas and numbers.
- **Position along the curve:** every spiral point and every strip dot is coloured by its true position, `hsl(215 + 180u, 80%, 66%)` for u from 0 to 1: **blue → magenta → gold**. An embedding is right when its strip is a smooth rainbow.
- **Iris species:** setosa blue #6aa9ff, versicolor amber #ffbf5e, virginica lilac #b39dff.
- **Kit roles:** points and vectors blue #6aa9ff; scalars and coefficients (weights, probabilities, eigenvalues) amber #ffbf5e; measurement (distances, kernels) cyan #5fd3e0; matrices (`W`, `M`, `B`, `D`, `L`) lilac #b39dff; failure and the misleading straight-line distance red #ff6b6b; distance along the curve and checked results green #5fd99a; paper #c9ced6; slate #9aa3b5 for grids and cards.
- **Paper:** the origami world is drawn in the kit's paper tone (#c9ced6 at low opacity on the dark ground), with creases as thin lines: valley folds dashed, mountain folds dash-dot. Paper carries data; it never replaces a plot.
- **Rank agreement** (Spearman correlation of an embedding with the true order) is a small tag on every strip: green at 1.00, red at 0.37.

### Recurring elements
1. **The spiral.** 160 points along a noisy spiral (*one simulation*), gap between turns 2.01, length along the curve 37.7, coloured by position. The marked pair (points 60 and 0): 2.85 apart in a straight line, 14.2 along the curve. In S0-1, S1-2, S1-3, S1-4, S2-1, S2-2, S3-2, S3-3 and S5-2.
2. **The strip.** A 1-D embedding of the spiral drawn as a paper strip of 160 dots in their true colours, with its rank-agreement tag: PCA 0.37 (S0-1), Isomap 1.00 (S1-2), Isomap at ε = 2.2 0.37 (S1-3), LLE 1.00 (S2-2), Laplacian 1.00 (S3-3), and the closing strip (S5-2).
3. **The Iris maps.** 150 flowers in species colours: PCA (equal here to classical MDS) and the Laplacian eigenmap (S3-3); t-SNE runs 1 and 2 (S4-4, S4-5).
4. **The four-panel sheet.** A square of paper folded in quarters; each quarter carries one method and what it keeps. It unfolds in S0-2 and returns in S5-1 (callback).
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only.

### Running examples and data
- **The noisy spiral** (computed, *one simulation*; not in the source, which uses face images and a sketch): Isomap at ε = 0.6 (317 edges, rank agreement 1.00), at ε = 2.2 (498 shortcut edges, 0.37) and at ε = 0.3 (the graph splits); LLE with 8 neighbours (1.00); the plain Laplacian (1.00), smallest eigenvalues 0, 0.0054, 0.0216, 0.0484; PCA (0.37).
- **One LLE neighbourhood:** point 80 and its 8 nearest neighbours (79, 81, 78, 82, 83, 77, 76, 84), weights 0.294, 0.225, 0.212, 0.080, 0.314, 0.078, −0.058, −0.146 (sum 1; two negative).
- **Iris** (150 flowers, 4 measurements, standardised): PCA; Laplacian eigenmap with 10 neighbours, solved as Lz = λDz, eigenvalues 0, 0.0001, 0.041; t-SNE with perplexity 30 and 1,000 steps, seeds 0 and 1, both final KL 0.152.
- **Face photos turning** (the source's example, drawn as one sketched tile, *illustration*).
- **Small worked numbers** (*for example*): a 4-point chain for B, D and L (S3-1); kernel values at distance 3 (S4-2); two KL cost terms and a two-value KL(P‖Q) versus KL(Q‖P) (S4-3). Each checked in Appendix A.

### Pause beats (4 s countdown ring each)
1. **S1.3, A radius too large.** The turns of the spiral are about two units apart. Suppose ε is 2.2, a bit more than that gap. What goes wrong? *(Shortcut edges jump across the gap between turns, and the unrolled order breaks.)* Shown: 498 shortcut edges; rank agreement 0.37, no better than PCA.
2. **S3.2, The zero eigenvalue.** The smallest eigenvalue of the spiral's Laplacian is exactly 0. Why throw its eigenvector away? *(It is the constant vector: every point at the same place.)* Cost 0, and no information; the next eigenvector (0.0054) is the useful one.
3. **S4.4, Run it twice.** Run t-SNE twice on the same flowers, with the same settings. Same picture? *(Not necessarily: random start, nonconvex objective.)* Computed: two seeds, both KL 0.152, groups placed differently.

---

## S0. Cold open (~1.1 min) *[§6.10, p. 207; the spiral is computed]*

**S0.1: A rolled-up curve**
- 160 points along a curve rolled into a spiral, coloured by position along the curve: blue at the inner end, gold at the outer. The data is really one-dimensional: the position along the curve says everything.
- Two points on neighbouring turns: less than three units apart in a straight line (2.85), more than fourteen along the curve (14.2).
- Principal components' best single number projects straight through the roll: the colours come out scrambled (rank agreement 0.37), points from different turns land on top of each other. The straight-line view lies about who is near whom.

*Voiceover (recorded, F01, 39.8 s; cues s1 16.32 · s2 25.52):*
> Here's a curve rolled up into a spiral, with points coloured by how far along the curve they lie: blue at the inner end, gold at the outer end. The data is really one-dimensional. One number, the position along the curve, says everything. {s1} But look at these two points on neighbouring turns. In a straight line they're less than three units apart. Along the curve, they're more than fourteen. {s2} Ask principal components for the best single number, and it projects straight through the roll. The colours come out scrambled: points from different turns land on top of each other. The straight-line view of the data lies about who's near whom.

*Animation, slide S0-1 · A rolled-up curve*
- A long paper strip lies flat across the frame, its colour running blue → magenta → gold along its length. **`cylinder`, the video's only one.** On "rolled" (1.04 s) the strip wraps onto a slowly turning cylinder, winding tighter as it goes; on "spiral," (1.92 s) the view tips to look down the roll's axis, and the roll's edge becomes the computed spiral of 160 dots (*one simulation*). The effect is off by about 4 s.
- On "blue" (6.32 s) the inner end's dots brighten with a small label *inner end*; on "gold" (7.96 s) the outer end, *outer end*. On "One" (12.24 s) a single bead runs along the curve from the blue end, reaching the gold end on "everything." (15.20 s), with `0` and `1` at the two ends: *one number*.
- s1 (16.32 s): on "these" (16.80 s) two dots on neighbouring turns (the marked pair) take white rings. On "straight" (19.44 s) a red chord draws between them, `2.85`; on "Along" (22.40 s) a green path traces the curve the long way round between them, `14.2` on "fourteen." (24.24 s).
- s2 (25.52 s): on "principal" (25.92 s) a slate line, the first principal axis, lays across the roll; on "projects" (28.96 s) every dot drops along a short perpendicular onto it. On "scrambled:" (32.00 s) the line lifts away and lies flat under the spiral as the strip (recurring element 2), colours mixed. On "top" (34.80 s) a blue dot and a gold dot are ringed where they land on the same spot. On "lies" (37.84 s) the tag *rank agreement 0.37* sets in red.

**S0.2: Title: Follow the Fold**
- The way out: stop trusting long straight-line distances, and trust only the short ones, between near neighbours.
- Four methods do that in different ways: Isomap (distances along a graph of neighbours), locally linear embedding (rebuild each point from its neighbours), Laplacian eigenmaps (keep neighbours close), t-SNE (match the probabilities of being neighbours).

*Voiceover (recorded, F02, 27.9 s; cues s1 1.76):*
> Follow the Fold. {s1} The way out is to stop trusting long straight-line distances, and trust only the short ones, between near neighbours. Four methods do that in different ways. Eye-so-map measures distances along a graph of neighbours. Locally linear embedding rebuilds each point from its neighbours. Laplacian eigenmaps keep neighbours close. And t-snee matches the probabilities of being neighbours.

*Animation, slide S0-2 · Title: Follow the Fold*
- On "Follow" (0.00 s) the title *Follow the Fold* sets across the top, over a small square of paper folded in quarters at the right.
- s1 (1.76 s): the spiral, small at the left, with faint chords between every pair of dots. On "long" (3.84 s) the long chords fade out; on "short" (7.04 s) only the short edges between near neighbours stay, drawn bright; on "neighbours." (8.64 s) a caption *trust only these*.
- **The device: a sheet unfolding in quarters** (recurring element 4, its first appearance). On "Four" (9.84 s) the folded square moves to the centre. Each quarter opens on a CSS 3D hinge as its method is named, printed with the method and a small glyph of what it keeps: on "Eye-so-map" (12.64 s) *Isomap: distances along a graph* (a path along edges); on "Locally" (16.64 s) *locally linear embedding: rebuild from neighbours* (a dot and its weighted neighbours); on "Laplacian" (20.96 s) *Laplacian eigenmaps: keep neighbours close* (two dots joined by a tab); on "t-snee" (24.48 s) *t-SNE: match neighbour probabilities* (a small bump). No series line.

## S1. Isomap (~2.6 min) *[§6.10, pp. 207–210]*

**S1.1: Distance along the surface**
- Real data folds too. A face photo 100 pixels square is one point in 10,000 dimensions. Film one head turning slowly, and the photos trace a curve through that space, not a straight line.
- Many people's curves together sweep out a curved surface, a **manifold**; nearly all the variation lies along it.
- The right distance between two photos is measured along the surface, the **geodesic distance**. Adding up pixel differences gives the straight-line distance, the wrong one.

*Voiceover (recorded, F03, 42.1 s; cues s1 17.92 · s2 29.20):*
> Real data folds like this too. Take a photo of a face, a hundred pixels square: it's one point in ten thousand dimensions. Now film someone slowly turning their head. The photos trace out a curve through that space, and it isn't a straight line. {s1} Do the same for many people, and the curves together sweep out a curved surface, which mathematicians call a manifold. Nearly all the variation in the data lies along it. {s2} So the right distance between two photos is measured along the surface, the geodesic distance, not straight through the space. Adding up pixel differences gives the straight-line distance, and that's the wrong one.

*Animation, slide S1-1 · Distance along the surface*
- On "photo" (3.04 s) a square paper tile with a plain line-sketch face (*illustration*). On "hundred" (4.40 s) a 100 × 100 grid of hairlines covers it, `100 × 100 = 10,000 pixels`; on "point" (6.80 s) the tile shrinks to a single dot inside a slate box drawn as three axes, *one point in 10,000 dimensions*.
- On "turning" (11.36 s) the tile, beside the dot, turns on a CSS 3D hinge from one profile to the other, and the dot moves as it turns, leaving a trail; on "curve" (14.16 s) the trail is a curved arc, *one head turning: a curve*; on "isn't" (16.16 s) a dashed straight line lies along it for comparison, then fades.
- **`waves`, the video's only one.** s1 (17.92 s): on "many" (18.76 s) wavy lines stack up beside the first arc, one after another, each *one more head turning*; on "surface," (22.00 s) the space between them fills in as a pale curved sheet with one fold in it, and the lines sink into its shading (the effect is off by about 23.5 s); on "manifold." (24.48 s) the label *manifold*. On "Nearly" (25.76 s) a few stray dots just off the sheet dim: *the variation lies along it*.
- s2 (29.2 s): two dots on the sheet, on either side of its fold. On "measured" (31.72 s) a green path creeps along the sheet's surface between them, over the fold; on "geodesic" (33.60 s) its label *geodesic distance*. On "straight" (35.60 s) a red chord cuts straight through the space between them; on "pixel" (37.84 s) its label `√Σ (pixel differences)²`, *straight-line distance*. On "wrong" (41.40 s) the red chord fades to dashes; the green path stays.

**S1.2: Isomap**
- Step 1: connect every pair closer than a small distance ε (or each point to its n nearest neighbours), each edge weighted by its straight-line length. Over short hops, straight lines are fine.
- Step 2: for every pair, the shortest path through this graph estimates the distance along the curve.
- Step 3: hand that table of distances to multidimensional scaling. On the spiral (ε = 0.6, 317 edges): one number per point, colours in perfect order (rank agreement 1.00). The roll is unrolled.

*Voiceover (recorded, F04, 38.7 s; cues s1 18.24 · s2 26.56):*
> Eye-so-map turns that idea into an algorithm. First, connect every pair of points closer than some small distance epsilon, or connect each point to its n nearest neighbours, and give each edge its straight-line length. Over short hops, straight lines are fine. {s1} Second, for every pair of points, find the shortest path through this graph. Its length estimates the distance along the curve. {s2} Third, hand that table of distances to multidimensional scaling. On the spiral, the result is one number per point, and the colours come out in perfect order. The roll has been unrolled.

*Animation, slide S1-2 · Isomap*
- The spiral (recurring element 1), dots only; the three steps listed at the left, each lit in turn. On "connect" (4.44 s) a small disc of radius ε slides along the spiral from the blue end, and edges snap in between the dots inside it; by "epsilon," (7.68 s) all edges are in, `ε = 0.6 · 317 edges`. On "nearest" (10.96 s) one dot flashes lines to its nearest few, *or: n nearest neighbours*. On "edge" (12.80 s) one edge shows its length, `0.26`; on "hops," (15.56 s) a short run of edges brightens: *short hops: straight is fine*.
- s1 (18.24 s), **the device: a thread pulled taut.** On "shortest" (20.96 s) a thread is pinned to the marked pair from S0-1 and draws tight through the graph, edge by edge round the turn, never leaving it; on "curve." (25.52 s) its tag reads `≈ 14.2`, matching S0-1's green path.
- s2 (26.56 s): on "table" (27.68 s) the thread's tag drops into one cell of a shaded 160 × 160 square, the table of path lengths; on "multidimensional" (28.96 s) the square slides into a slate box marked `MDS`. **The roll uncoils:** on "one" (32.56 s) the dots slide along the curve's own path, outward from the blue end, the spiral uncoiling like a released spring until it lies straight as the strip, about 3 s. On "perfect" (35.60 s) the strip's tag *rank agreement 1.00* sets in green; on "unrolled." (37.92 s) S0-1's scrambled strip appears faintly beneath it for comparison.

**S1.3: Your turn: a radius too large** *(pause 1)*
- The turns of the spiral are about two units apart (2.01). Suppose ε is 2.2, a bit more than that gap. What goes wrong? *[countdown ring, 4 s]*
- Reveal: shortcuts. Points on neighbouring turns count as neighbours, so the graph gets edges straight across the gaps: 498 of them.
- The shortest paths take the shortcuts, the distances are straight-line distances again, and the unrolled order is lost (rank agreement 0.37): no better than principal components (0.37).

*Voiceover (recorded, F05, 34.7 s; cues s1 14.37; gap 4.0 s at 10.37):*
> Your turn. The turns of this spiral are about two units apart. Suppose epsilon is 2.2, a bit more than that gap. What goes wrong? `<gap 4>` {s1} Shortcuts. Points on neighbouring turns now count as neighbours, so the graph gets edges straight across the gaps, almost five hundred of them. The shortest paths take those shortcuts, the distances are straight-line distances again, and the unrolled order is lost: no better than principal components.

*Animation, slide S1-3 · Your turn: a radius too large*
- The spiral with its ε = 0.6 graph. On "turns" (1.44 s) a bracket spans the gap between two neighbouring turns; on "two" (3.20 s) it reads `≈ 2.0`. On "epsilon" (5.36 s) a compass circle around one dot opens from radius 0.6; on "2.2," (6.24 s) it stops at 2.2, its rim reaching over the next turn. On "wrong?" (9.76 s) the question sets bottom-left: *ε = 2.2, a bit more than the gap. What goes wrong?*
- **During the countdown** (10.4–14.4 s): only the ring moves.
- s1 (14.37 s), **the device: staples through the layers.** On "Shortcuts." (14.37 s) red staples punch straight across the gaps between turns, pinning each layer of the roll to the next (63 of them drawn, a sample); on "five" (22.53 s) the tag `498 shortcut edges`. On "shortest" (24.29 s) the thread from S1-2 (callback) snaps off its long way round and runs across the staples; on "straight-line" (27.97 s) its tag changes to *about the straight-line distance*.
- On "lost:" (31.49 s) the strip below shuffles into scrambled colours, *rank agreement 0.37*; on "principal" (33.17 s) S0-1's PCA strip slides in beneath it, also *0.37*: the same mess.

**S1.4: Isomap's limits**
- ε must be just right. Too small (0.3) and the graph falls apart: the spiral splits into pieces, with no path, so no distance, between pieces.
- Expensive: shortest paths between all N² pairs, then an eigenvector problem on an N × N matrix. Fine for a few thousand points, slow for millions; a subset of landmark points helps.
- Coordinates only for the points it was given. A new point means redoing the calculation, or training a regression model on the results.

*Voiceover (recorded, F06, 42.8 s; cues s1 13.84 · s2 30.56):*
> Epsilon has to be just right. Too small, and the graph falls apart. At 0.3, the spiral splits into pieces, and points in different pieces have no path between them, so no distance at all. {s1} It's also expensive. Shortest paths between all N squared pairs, then an eigenvector problem on an N by N matrix: fine for a few thousand points, slow for millions. A common shortcut is to use only a subset of landmark points. {s2} And like feature embedding, Eye-so-map gives coordinates only for the points it was given. For a new point, you either redo the calculation, or train a regression model on the results to map new inputs.

*Animation, slide S1-4 · Isomap's limits*
- Three paper cards across the frame, each lit in turn. Card 1, *too small*: on "small," (2.64 s) the compass circle from S1-3 closes to 0.3; on "apart." (4.16 s) the edges longer than that drop away. On "splits" (7.20 s) the spiral's dots drift a few pixels apart into separate pieces, each outlined in its own shade. On "path" (10.56 s) a thread from one piece runs to that piece's end and hangs loose; on "distance" (12.32 s) the label *no path: no distance*.
- s1 (13.84 s), card 2, *expensive*: on "squared" (17.52 s) a square grid of N × N cells, one per pair; on "eigenvector" (19.28 s) it tints lilac, a matrix. On "thousand" (23.36 s) the label *a few thousand: fine*; on "millions." (25.36 s) the grid swells past the card's edges. On "landmark" (29.20 s) it shrinks back to a few rows, and a handful of dots on the spiral take small paper flags: *landmarks*.
- s2 (30.56 s), card 3, *no mapping*: the strip with its 160 dots. On "coordinates" (33.36 s) each dot's slot on the strip outlines; on "new" (36.24 s) a new dot (*illustration*) appears beside the spiral, and on the strip a dashed empty slot shows `?`. On "redo" (37.52 s) the whole strip fades and re-forms, *run it again*; on "regression" (39.80 s) instead a small box `f` takes the new dot in and, on "map" (41.52 s), drops it onto the strip, *trained on the results*.

## S2. Locally linear embedding (~1.3 min) *[§6.11, pp. 210–213]*

**S2.1: Rebuild each point from its neighbours**
- Zoom in far enough on a curved surface and a small patch is nearly flat, so each point can be written as a weighted average of its nearest neighbours.
- Find the weights that rebuild every point as well as possible: minimise `Σᵣ ‖xʳ − Σₛ Wᵣₛ xˢ‖²`, each point's weights adding up to 1 (`Σₛ Wᵣₛ = 1`), and only neighbours allowed (`Wᵣₛ = 0` otherwise). On the spiral, point 80 from its 8 neighbours: 0.294, 0.225, 0.212, 0.080, 0.314, 0.078, −0.058, −0.146.
- The weights describe the shape of the neighbourhood, and don't change if the patch is rotated, shrunk or moved. They are what LLE keeps.

*Voiceover (recorded, F07, 30.9 s; cues s1 22.00):*
> Locally linear embedding starts from a different observation. Zoom in far enough on a curved surface, and a small patch of it is nearly flat. So each point can be written as a weighted average of its nearest neighbours. Find the weights that rebuild every point as well as possible, with each point's weights adding up to one, and only neighbours allowed. {s1} Those weights describe the shape of the neighbourhood, and they don't change if the patch is rotated, shrunk or moved. That's exactly what we'll keep.

*Animation, slide S2-1 · Rebuild each point from its neighbours*
- The spiral. On "Zoom" (4.00 s) the camera pushes in on point 80 until a short arc of the curve fills the frame (the video's one push-in); on "patch" (7.12 s) a small square of paper settles onto the arc, and on "flat." (8.32 s) it lies flat against it: *nearly flat*.
- **The device: a crease pattern of weights.** On "weighted" (11.36 s) creases run across the paper from point 80 to its eight nearest neighbours; on "neighbours." (12.80 s) each crease takes its computed weight in amber: valley folds (dashed) for the six positive weights, mountain folds (dash-dot) for the two negative ones, −0.058 and −0.146. On "rebuild" (14.96 s) a ghost of point 80 forms at the weighted sum of its neighbours and settles almost exactly on it. On "one," (19.36 s) the eight tags line up in a column under `Σₛ Wᵣₛ = 1`. On "allowed." (20.96 s) the other dots on the arc dim, each marked `W = 0`.
- s1 (22.00 s): on "shape" (23.28 s) the creased square lifts off the curve, the eight weights printed on it. On "rotated," (26.32 s) it turns 40°; on "shrunk" (27.20 s) it shrinks to half size; on "moved." (27.84 s) it slides aside; the eight numbers never change. On "keep." (30.48 s) the square is set at the frame's edge, labelled *kept: W*.

**S2.2: Same weights, fewer dimensions**
- Keep **W** fixed and look for new low-dimensional points that the same weights rebuild just as well: minimise `Σᵣ ‖zʳ − Σₛ Wᵣₛ zˢ‖² = zᵀMz` with `M = (I − W)ᵀ(I − W)`.
- The answer: the eigenvectors of **M** with the smallest eigenvalues. The very smallest is 0, with a constant eigenvector; skip it and take the next ones. On the spiral, 8 neighbours each: perfect order again (rank agreement 1.00).
- The number of neighbours matters: too few and the graph falls apart; too many and a neighbourhood is no longer flat, so the weights stop describing it. A new point: find its neighbours, compute its weights, and apply them to their coordinates.

*Voiceover (recorded, F08, 49.4 s; cues s1 28.08 · s2 33.36):*
> Now keep the weights fixed, and look for new, low-dimensional points that the same weights rebuild just as well. That's a quadratic in the new coordinates, z transpose M z, where M is I minus W, transposed, times I minus W. The answer is the eigenvectors of M with the smallest eigenvalues. The very smallest is zero, and its eigenvector is constant, so skip it and take the next ones. {s1} On the spiral, with eight neighbours each, the result is in perfect order again. {s2} The number of neighbours matters. Too few, and the graph falls apart, as before. Too many, and a neighbourhood is no longer flat, so the weights stop describing it. For a new point, find its neighbours, compute its weights, and apply them to their coordinates.

*Animation, slide S2-2 · Same weights, fewer dimensions*
- The creased square from S2-1 (callback) at top-left. On "low-dimensional" (2.80 s) a horizontal line appears below, the new one-dimensional space; on "rebuild" (5.04 s) the square is pressed onto the line, and point 80's new position lands where its neighbours' weighted sum puts it.
- On "quadratic" (7.32 s) `Σᵣ ‖zʳ − Σₛ Wᵣₛ zˢ‖² = zᵀMz` sets; on "M" (11.76 s) `M =`, then `(I − W)ᵀ` on "minus" (12.88 s) and `(I − W)` on "times" (15.08 s). On "eigenvectors" (18.08 s) four thin strips, the eigenvectors of M with the smallest eigenvalues, line up smallest first. On "constant," (24.64 s) the first strip shows one flat colour; on "skip" (25.84 s) it folds under along a valley crease and out of the row; on "next" (26.88 s) the second strip moves to the front.
- s1 (28.08 s), **the device: shingled patches.** On "eight" (29.36 s) `k = 8`; each point's small creased patch slides down onto the line, overlapping the last like a shingle, from the blue end; by "perfect" (31.52 s) the strip is complete, colours in order, *rank agreement 1.00*.
- s2 (33.36 s): on "few," (35.68 s) the patches shrink and gaps open between them, *too few: pieces*. **`turbulent-displace`, the video's only one.** On "many," (39.04 s) one patch swells until it spans two turns of the spiral; on "flat," (40.96 s) it crumples like a balled-up sheet, about 2.5 s, its creases smeared; on "stop" (42.40 s) its weight tags blur to `?`. The effect is off by about 43.5 s.
- On "new" (44.24 s) a new dot (*illustration*) appears beside the spiral; on "neighbours," (45.56 s) creases run to its nearest neighbours; on "compute" (46.44 s) their weights appear; on "apply" (47.60 s) the same crease pattern is pressed onto the strip, and the new dot drops into place among its neighbours' coordinates.

## S3. Laplacian eigenmaps (~1.9 min) *[§6.12, pp. 213–216]*

**S3.1: Keep neighbours close**
- Give each pair of neighbours a similarity, a Gaussian of their distance: `Bᵣₛ = exp(−‖xʳ − xˢ‖² / 2σ²)`, 1 when they coincide and falling towards 0 as they move apart. Pairs that aren't neighbours get 0.
- Place the points to minimise `(1/2) Σᵣₛ Bᵣₛ (zʳ − zˢ)²`: similar points placed far apart cost a lot; dissimilar ones cost nothing wherever they go.
- That sum is `zᵀLz`, where `L = D − B` is the **graph Laplacian** and **D** is diagonal, each point's total similarity. So again: the eigenvectors with the smallest eigenvalues.

*Voiceover (recorded, F09, 45.0 s; cues s1 14.88 · s2 29.68):*
> Laplacian eigenmaps are the most direct version. Give each pair of neighbours a similarity: a Gaussian of their distance, one when they coincide and falling towards zero as they move apart. Pairs that aren't neighbours get zero. {s1} Then place the points to make this small: the sum, over all pairs, of their similarity times their squared distance in the new space. Similar points placed far apart cost a lot. Dissimilar ones cost nothing, wherever they go. {s2} That sum is z transpose L z, where L, the graph Laplacian, is D minus B, and D is the diagonal matrix of each point's total similarity. So once again: the eigenvectors with the smallest eigenvalues.

*Animation, slide S3-1 · Keep neighbours close*
- **The device: paper tabs whose width is the similarity.** Six neighbouring dots from one turn of the spiral. On "similarity:" (4.80 s) each neighbouring pair is joined by a strip of paper, a tab, glued at both ends. On "Gaussian" (6.08 s) a small plot of `Bᵣₛ` against distance draws beside them; on "one" (7.92 s) its top at distance 0 is marked `1`; on "falling" (9.60 s) a marker slides down the curve towards `0`, and one tab narrows as the marker falls. On "Pairs" (12.24 s) a dot on the next turn is linked to a dot here by nothing at all, `0`.
- s1 (14.88 s): `(1/2) Σᵣₛ Bᵣₛ (zʳ − zˢ)²` sets; the six dots drop onto a line, the new space, tabs still attached. On "Similar" (23.36 s) one wide-tab pair is pulled apart along the line: its tab stretches and reddens, and a cost bar beside it rises, tall by "lot." (25.76 s). On "Dissimilar" (26.48 s) an untabbed pair slides about freely, "wherever" (28.36 s), and its cost bar stays at 0.
- s2 (29.68 s): on "L" (31.68 s) `= zᵀLz`; on "Laplacian," (33.88 s) `L = D − B`. A 4 × 4 `B` for a chain of four dots (*for example*): `0.8` between 1 and 2, `0.5` between 2 and 3, `0.9` between 3 and 4. On "diagonal" (37.44 s) each row's entries slide right and add up into the diagonal of `D`: `0.8, 1.3, 1.4, 0.9`, complete by "total" (39.36 s). On "smallest" (43.28 s) *smallest eigenvalues* underlines.

**S3.2: Your turn: the zero eigenvalue** *(pause 2)*
- The smallest eigenvalue of the spiral's Laplacian is exactly 0 (the four smallest: 0, 0.0054, 0.0216, 0.0484). Why throw its eigenvector away? *[countdown ring, 4 s]*
- Reveal: it is the constant vector. Put every point in the same place: every pair at distance 0, so the cost is 0. A perfect score that tells you nothing.
- The useful information starts with the next eigenvector (eigenvalue 0.0054).

*Voiceover (recorded, F10, 28.2 s; cues s1 12.75; gap 4.0 s at 8.75):*
> Your turn. The smallest eigenvalue of the spiral's Laplacian is exactly zero. Why do we throw its eigenvector away? `<gap 4>` {s1} Because it's the constant vector. Put every point in the same place, and every pair is at distance zero, so the cost is zero. It's a perfect score, and it tells you nothing. The useful information starts with the next eigenvector.

*Animation, slide S3-2 · Your turn: the zero eigenvalue*
- On "eigenvalue" (2.00 s) the spiral's four smallest eigenvalues stack in a column, `0.0000 · 0.0054 · 0.0216 · 0.0484`; on "zero." (5.44 s) the first lights amber. On "away?" (8.16 s) the question sets bottom-left: *Why throw its eigenvector away?*
- **During the countdown** (8.8–12.7 s): only the ring moves.
- s1 (12.75 s): on "constant" (13.55 s) its eigenvector is drawn as 160 bars of exactly equal height: *the constant vector*. **The device: fold it in half until it is one point.** On "Put" (15.15 s) the coloured strip folds in half end over end, then again, and again, its dots stacking, until by "distance" (18.59 s) it is one small folded square with every point on one spot. On "zero," (19.19 s) *every distance 0*; on "cost" (19.95 s) `cost = 0`; on "perfect" (21.71 s) *perfect score*. On "nothing." (24.07 s) both faces of the tiny square are shown blank: no order to read.
- On "next" (26.67 s) `0.0054` lights instead, and the square unfolds in one sweep into the strip in rainbow order.

**S3.3: Unrolled, and split**
- On the spiral, the second eigenvector of the Laplacian puts the points in order once more (rank agreement 1.00).
- On Iris: principal components (here the same as classical multidimensional scaling) spread the flowers out as they are; the Laplacian eigenmap (10 neighbours) pays attention only to neighbourhoods and pulls setosa far from the other two species.
- Its second eigenvalue is almost zero too (0, 0.0001, 0.041): the neighbour graph very nearly falls into two pieces. That is the idea behind **spectral clustering**: compute these eigenvectors, then look for clusters in their space.

*Voiceover (recorded, F11, 39.4 s; cues s1 6.00 · s2 31.68):*
> On the spiral, the second eigenvector of the Laplacian puts the points in order once more. {s1} On the Iris flowers, compare two maps. Principal components, which here is the same as classical multidimensional scaling, spread the flowers out as they are. The Laplacian eigenmap pays attention only to neighbourhoods, and pulls setosa far away from the other two species. Its second eigenvalue is almost zero too, which says the neighbour graph very nearly falls into two pieces. {s2} That's the idea behind spectral clustering: compute these eigenvectors first, and then look for clusters in the space they define.

*Animation, slide S3-3 · Unrolled, and split*
- On "eigenvector" (1.76 s) the second eigenvector's 160 values draw as a curve against position along the spiral, rising smoothly from −1 to +1 (computed); on "order" (4.32 s) the strip beneath fills in from left to right in rainbow order, *rank agreement 1.00*.
- s1 (6.00 s): two Iris panels, each on its own sheet of paper, species legend below. On "Principal" (9.36 s) the left panel's 150 flowers appear at the centre and on "spread" (14.48 s) move out to their PCA positions, *PCA = classical MDS here*. On "Laplacian" (16.88 s) the right panel starts from the same positions; on "neighbourhoods," (19.52 s) each flower's links to its 10 neighbours flash once; on "pulls" (20.72 s) the flowers move to their eigenmap positions, setosa sliding far off on its own.
- **The device: a sheet nearly torn along a crease.** On "eigenvalue" (24.88 s) `0 · 0.0001 · 0.041` sets beside the right panel, the second value lit. On "graph" (28.32 s) the neighbour links reappear: almost none cross between setosa and the rest. On "two" (30.24 s) the right panel's paper creases between the two groups and its halves hinge apart, still joined by a thin strip at one end: *very nearly two pieces*.
- s2 (31.68 s): on "spectral" (32.80 s) the label *spectral clustering*; on "compute" (34.40 s) the eigenmap's two axes brighten; on "clusters" (37.36 s) a loop closes round each of the two groups, *then cluster in this space*.

## S4. t-SNE (~3.1 min) *[§6.13, pp. 216–218]*

**S4.1: From distances to probabilities**
- For each point r, put a Gaussian bump around it and normalise: `p_{s|r}` is the chance that r would pick s as its neighbour. Close points get high probability, far ones almost none.
- The width σᵣ is chosen separately for each point: narrow in dense regions, wide in sparse ones, so every point has about the same effective number of neighbours, set by the **perplexity**.
- Make it symmetric: `pᵣₛ = (p_{s|r} + p_{r|s}) / 2N`, so all the probabilities add up to 1.

*Voiceover (recorded, F12, 44.2 s; cues s1 18.96 · s2 34.56):*
> t-snee goes further. It turns distances into probabilities. For each point r, put a Gaussian bump around it, and normalise: p of s given r is the chance that r would pick s as its neighbour. Close points get high probability, far ones almost none. {s1} The width of the bump, sigma r, is chosen separately for each point, narrow in dense regions and wide in sparse ones, so that every point has about the same effective number of neighbours. That number is set by a parameter called the perplexity. {s2} Then make it symmetric: average p of s given r with p of r given s, and divide by two N, so all the probabilities add up to one.

*Animation, slide S4-1 · From distances to probabilities*
- About a dozen dots around a point r (*illustration*). On "Gaussian" (6.72 s) a bump rises over r; on "normalise:" (8.40 s) each neighbour's height under the bump drops away as a paper slip of that length, and the slips lay end to end into one bar of length exactly 1. **The device: slips that fill a strip.** On "p" (9.68 s) the formula for `p_{s|r}` sets; on "pick" (12.64 s) a pointer drops onto the bar and lands in the longest slip, which belongs to s. On "Close" (14.64 s) the near dots' slips brighten (long); on "far" (16.88 s) the far ones' slips show as slivers.
- s1 (18.96 s): two neighbourhoods side by side, a dense one and a sparse one (*illustration*). On "narrow" (23.60 s) a narrow bump over a point in the dense one; on "wide" (25.28 s) a wide bump over a point in the sparse one. On "same" (28.52 s) under each bump the dots it covers light up, the same number in both. On "perplexity." (33.24 s) the label *perplexity* (30 in the runs below).
- s2 (34.56 s): two dots, r and s, with an arrow each way. On "average" (36.32 s) the arrow r → s carries `p_{s|r}`; on "p" (38.48 s) the arrow s → r carries `p_{r|s}`, a different length; the two arrows merge into one plain edge, `pᵣₛ`. On "two" (41.08 s) `/ 2N` joins it; on "one." (43.68 s) all the pair slips lie end to end in one bar: `Σ pᵣₛ = 1`.

**S4.2: A heavy tail in the map**
- In the low-dimensional map, similarity uses a different kernel, `(1 + ‖zʳ − zˢ‖²)⁻¹`: the Student-t distribution, whose tail is much heavier than a Gaussian's. At distance 3: Gaussian `exp(−9/2) ≈ 0.011`, t `1/10 = 0.100`.
- Why: **crowding.** Around a point in many dimensions there is room for lots of neighbours at about the same moderate distance; squeezed into two dimensions there isn't.
- The heavy tail lets the moderately distant points sit further apart in the map at little cost, which leaves room for near neighbours to form clear groups.

*Voiceover (recorded, F13, 41.1 s; cues s1 18.24):*
> In the low-dimensional map, t-snee measures similarity with a different kernel: one over one plus the squared distance. It's the Student-t distribution, and its tail is much heavier than a Gaussian's: it falls off slowly, so distant points still get some similarity. {s1} Why change kernels? Because of crowding. Around a point in many dimensions there's room for lots of neighbours, all at about the same moderate distance. Squeeze them into two dimensions and there isn't enough room for all of them. The heavy tail lets those moderately distant points sit further apart in the map without much penalty, which leaves room for the near neighbours to form clear groups.

*Animation, slide S4-2 · A heavy tail in the map*
- On "kernel:" (4.24 s) axes: *similarity* against *distance*, 0 to 5. The Gaussian `exp(−d²/2)` is already drawn in amber; on "one" (5.20 s) `1/(1 + d²)` draws in cyan. On "Student-t" (8.64 s) its label *Student-t, one degree of freedom*. On "heavier" (11.68 s) the gap between the two tails beyond distance 2 shades in; on "slowly," (14.08 s) both curves are marked at distance 3: `0.011` and `0.100`.
- **`sphere`, the video's only one.** s1 (18.24 s): on "Around" (21.36 s) a point with a flat sheet of neighbour dots around it; on "many" (22.32 s) the sheet wraps onto a slowly turning ball under `sphere`, every neighbour on its surface (*illustration*). On "same" (26.08 s) a few radii draw from the centre to the surface, all equal, *the same moderate distance*.
- On "Squeeze" (27.76 s) the ball is pressed flat into a paper disc (the effect is off by about 28.5 s); the dots that were spread over its surface pile up and overlap on the disc, and on "isn't" (29.80 s) the label *no room*.
- On "heavy" (31.92 s) the cyan tail of the kernel plot glints once, and the outer dots slide outward to a wider ring, "apart" (35.28 s); on "near" (38.72 s) the inner ones draw together into a tight cluster, *a clear group*, by "groups." (40.32 s).

**S4.3: Matching the two**
- Move the points in the map until the q's match the p's. The mismatch is the **Kullback–Leibler divergence**, `KL(P‖Q) = Σᵣₛ pᵣₛ log(pᵣₛ / qᵣₛ)`.
- It is lopsided on purpose: neighbours placed far apart (p large, q small) cost a lot; strangers placed close together cost little. So t-SNE works hardest to keep neighbours together. It is a divergence, not a distance: swapping P and Q changes the answer.
- The points start at small random positions and move by gradient descent. The objective isn't convex, so where you end up depends on where you started.

*Voiceover (recorded, F14, 41.4 s; cues s1 31.92):*
> Now move the points in the map until the q's match the p's. The mismatch is measured by the Kullback–Leibler divergence: the sum of p r s times the log of p r s over q r s. It's lopsided on purpose. Neighbours placed far apart, with p large and q small, cost a lot. Strangers placed close together cost little. So t-snee works hardest to keep neighbours together. It's called a divergence, not a distance, because swapping P and Q changes the answer. {s1} The points start at small random positions and are moved by gradient descent. The objective isn't convex, so where you end up depends on where you started.

*Animation, slide S4-3 · Matching the two*
- Five pairs in a row (*for example*), each with an amber bar `p` and a cyan bar `q`. On "move" (0.32 s) the cyan bars start to change; by "p's." (3.28 s) they have grown or shrunk towards their amber partners. On "Kullback–Leibler" (5.72 s) `KL(P‖Q) =` sets, then `Σᵣₛ pᵣₛ` on "sum" (7.96 s) and `log(pᵣₛ / qᵣₛ)` on "log" (9.76 s).
- On "lopsided" (12.80 s) **two cost cards** (*for example*, natural log). On "Neighbours" (14.64 s) card 1: `p = 0.20, q = 0.01`, `0.20 · log 20 ≈ 0.60`, a tall red bar; on "Strangers" (19.88 s) card 2: `p = 0.01, q = 0.20`, `0.01 · log 0.05 ≈ −0.03`, a sliver. On "together." (25.12 s) card 1 moves forward: *works hardest here*.
- On "divergence," (26.64 s) a two-value example: `P = (0.9, 0.1)`, `Q = (0.5, 0.5)`, `KL(P‖Q) ≈ 0.37`. On "swapping" (29.08 s) P and Q trade places along an arc; on "changes" (30.40 s) `KL(Q‖P) ≈ 0.51`: *not symmetric*.
- **`liquid-contours`, the video's only one.** s1 (31.92 s): on "random" (33.28 s) a small random cloud of map dots at the centre. On "gradient" (35.52 s) the floor under them becomes marbled paper, slowly flowing contour bands of a bumpy objective (*illustration, not the real objective*). On "convex," (37.84 s) two paper boats set off from two nearby starts and drift with the bands into two different hollows; on "started." (40.88 s) the bands stop flowing and the effect is off.

**S4.4: Your turn: run it twice** *(pause 3)*
- Run t-SNE twice on the same flowers, with the same settings. Same picture? *[countdown ring, 4 s]*
- Reveal: not necessarily. The start is random and the objective isn't convex. Two runs (seeds 0 and 1, perplexity 30, 1,000 steps): both separate setosa, both reach the same final divergence, 0.152.
- But the groups sit in different places, and the details inside them differ. Neither is more correct than the other.

*Voiceover (recorded, F15, 31.1 s; cues s1 10.53; gap 4.0 s at 6.53):*
> Your turn. Run t-snee twice on the same flowers, with the same settings. Do you get the same picture? `<gap 4>` {s1} Not necessarily. The start is random and the objective isn't convex. Here are two runs. Both separate setosa, and both reach the same final divergence, 0.152. But the groups sit in different places, and the details inside them differ. Neither is more correct than the other.

*Animation, slide S4-4 · Your turn: run it twice*
- On "twice" (2.00 s) two blank sheets of paper side by side, *run 1* and *run 2*; on "settings." (4.24 s) under both, `perplexity 30 · 1,000 steps`. On "picture?" (5.92 s) the question sets bottom-left: *Same flowers, same settings. Same picture?*
- **During the countdown** (6.5–10.5 s): only the ring moves.
- s1 (10.53 s): on "random" (12.93 s) each sheet shows a tiny random starting cloud of 150 dots (seeds 0 and 1). On "runs." (16.61 s) the dots move to their computed final places (Iris maps, recurring element 3), each moving straight from start to end, *straight moves, not the real descent path*. On "setosa," (18.37 s) setosa's group is outlined in both; on "0.152." (22.05 s) both sheets show `KL 0.152`.
- **The device: tracing paper.** On "different" (25.33 s) run 2 turns translucent and slides over run 1 like tracing paper: the groups don't line up. On "details" (26.85 s) a small inset holds one group from each run side by side; their shapes differ. On "Neither" (28.77 s) the tracing sheet slides back to its place, level with run 1.

**S4.5: Reading the map**
- Read a t-SNE map for what it keeps: who is near whom. Points that sit together really are neighbours in the original space.
- Be careful with the rest: the sizes of the groups and the gaps between them aren't faithful, because each point's bump was scaled to its own neighbourhood, and the heavy tail stretches what's far. Coordinates only for the points it was given.
- The perplexity changes how big a neighbourhood is: try a few values before believing a picture.

*Voiceover (recorded, F16, 30.9 s; cues s1 24.56):*
> So read a t-snee map for what it keeps: who is near whom. Points that sit together really are neighbours in the original space. Be careful with the rest. The sizes of the groups and the gaps between them aren't faithful, because each point's bump was scaled to its own neighbourhood, and the heavy tail stretches what's far. And like the others, it gives coordinates only for the points it was given. {s1} The perplexity changes how big a neighbourhood is, so it's worth trying a few values before believing a picture.

*Animation, slide S4-5 · Reading the map*
- **The device: a folded paper map with a scale bar that can't be trusted.** Run 1's map (recurring element 3) printed on a sheet with fold lines, like a road map. On "near" (3.44 s) one flower is picked and lines run to its five nearest flowers on the map; on "original" (7.20 s) an inset of the original measurements (the PCA view, *a stand-in for four dimensions*) lights the same five flowers, close there too.
- On "careful" (8.96 s) a scale bar draws in the map's corner. On "sizes" (10.64 s) the outline of one group dashes; on "gaps" (11.92 s) the space between two groups dashes; on "faithful," (13.28 s) the scale bar is struck through, *not to scale*. On "bump" (15.16 s) three small bumps of different widths stand over three flowers; on "stretches" (18.56 s) the gap between two groups widens a little, *the tail stretches what's far*. On "given." (23.76 s) a new flower (*illustration*) waits at the map's edge with no place on it.
- s1 (24.56 s): on "perplexity" (24.80 s) the map shrinks into the middle of three paper frames, labelled *perplexity 30*; on "few" (28.64 s) the frames either side, *perplexity 5?* and *perplexity 50?*, stay blank; on "believing" (29.68 s) a caption: *try a few before believing one*.

## S5. Outro (~1.1 min) *[§6.10–6.13, pp. 207–218, summarised]*

**S5.1: The common thread**
- Every method keeps some statistic of the data. Principal components and multidimensional scaling keep variance and distances over all pairs, near and far, which is why a roll defeats them.
- Isomap keeps distances measured along the neighbour graph; LLE each point's reconstruction from its neighbours; Laplacian eigenmaps similar points close; t-SNE the probabilities of being neighbours. The nonlinear ones trust only local information.
- All four return coordinates, not a function: for new data, rerun, or fit a regression model to the coordinates they produced.

*Voiceover (recorded, F17, 42.7 s; cues s1 34.24):*
> Line them up and there's a common thread. Every method keeps some statistic of the data. Principal components and multidimensional scaling keep variance and distances over all pairs, near and far, which is why a roll defeats them. Eye-so-map keeps distances, but measured along the neighbour graph. Locally linear embedding keeps each point's reconstruction from its neighbours. Laplacian eigenmaps keep similar points close. And t-snee keeps the probabilities of being neighbours. The nonlinear ones trust only local information. {s1} And all four of them return coordinates, not a function: for new data, rerun, or fit a regression model to the coordinates they produced.

*Animation, slide S5-1 · The common thread*
- **The device: how far each method's trust reaches.** A table builds: *method · keeps · over which pairs*; beside each row, a reach band over a tiny spiral showing which pairs it trusts. On "statistic" (4.08 s) the header. On "Principal" (5.92 s) the first row, *PCA and MDS: variance, distances*; on "near" (11.76 s) its reach band spans the whole spiral, *all pairs, near and far*; on "roll" (13.84 s) its chords across the turns turn red, and on "defeats" (14.24 s) its strip shows scrambled.
- The four-panel sheet from S0-2 returns (callback), its quarters now the next four rows: on "Eye-so-map" (15.44 s) *Isomap: distances along the neighbour graph*; on "Locally" (19.60 s) *LLE: reconstruction from neighbours*; on "Laplacian" (24.08 s) *Laplacian eigenmaps: similar points close*; on "t-snee" (27.68 s) *t-SNE: neighbour probabilities*. Each row's reach band covers only a small patch around one dot. On "local" (32.80 s) the four short bands line up under one another and a single crease runs down through them: *local only*.
- s1 (34.24 s): on "coordinates," (35.68 s) each of the four rows hands out a column of numbers; on "function:" (36.88 s) a function box beside them stays dashed and empty, *no function*. On "rerun," (38.88 s) a small re-run arrow; on "regression" (40.00 s) the `f` box from S1-4 (callback) fits itself to the columns, *illustration*.

**S5.2: Follow the fold**
- When data lies on a curved surface, straight lines mislead. Trust the neighbours, stitch the small pieces together, and the shape unrolls.
- Three ways to fewer dimensions: select the inputs that matter, project onto the directions that matter, or embed the data so its neighbourhoods survive.
- Follow the fold.

*Voiceover (recorded, F18, 22.2 s; cues s1 9.84 · s2 20.96):*
> When data lies on a curved surface, straight lines mislead. Trust the neighbours, stitch the small pieces together, and the shape unrolls. {s1} That rounds out the ways to fewer dimensions: select the inputs that matter, project onto the directions that matter, or embed the data so that its neighbourhoods survive. {s2} Follow the fold.

*Animation, slide S5-2 · Follow the fold*
- The spiral (callback to S0-1). On "straight" (2.64 s) one long red chord cuts across the turns and fades on "mislead." (3.36 s). On "Trust" (4.56 s) the short neighbour edges light; on "stitch" (5.92 s) small paper patches, one per dot, join edge to edge along the curve; on "unrolls." (8.56 s) the stitched band unrolls flat into the strip, the reverse of S0-1's roll (callback), with no effect this time.
- s1 (9.84 s): three paper tiles fold out of the strip, one per word: on "select" (13.00 s) *select* (a row of inputs, some lit, some dimmed); on "project" (14.96 s) *project* (dots dropping onto a line); on "embed" (17.72 s) *embed* (a tiny spiral lying unrolled). On "survive." (19.84 s) the *embed* tile's neighbour edges stay lit.
- s2 (20.96 s): on "Follow" (20.96 s) the title *Follow the Fold* prints along the flat strip; on "fold." (21.44 s) the strip makes one last single fold at its end. No series line.

---

## Appendix A: Facts and corrections

1. **Data source.** Every computed number is in the DATA block of `part4/storyboard/frames.js`, generated by the series' scratch script `p4data.py` (not kept in the repo). The noisy spiral is one simulation of 160 points; Iris is the standard 150-flower set, standardised.
2. **The spiral.** Gap between turns 2.01 (spoken "about two units"); length along the curve 37.7. Marked pair, points 60 and 0: straight-line distance 2.85 ("less than three"), distance along the curve 14.2 ("more than fourteen"). The `≈ 14.2` thread tag in S1-2 is the old deck's figure for the Isomap path between this pair.
3. **Rank agreement** (Spearman correlation with the true order along the curve): PCA 0.369, Isomap at ε = 0.6 1.00, Isomap at ε = 2.2 0.365, LLE (8 neighbours) 1.00, Laplacian eigenmap 1.00. Shown to two decimals: 0.37 and 1.00.
4. **Isomap ε.** ε = 0.3 disconnects the graph; ε = 0.6 gives 317 edges and unrolls it; ε = 2.2 adds 498 shortcut edges (the voice: "almost five hundred"). S1-3 draws a sample of 63 of them. The edge in S1-2 labelled `0.26` is between points 0 and 1: (−1.481, −1.067) to (−1.294, −1.248), length 0.260.
5. **LLE weights,** point 80 and its 8 nearest neighbours (79, 81, 78, 82, 83, 77, 76, 84): 0.294, 0.225, 0.212, 0.080, 0.314, 0.078, −0.058, −0.146. They sum to 1 by construction; the three-decimal values printed add to 0.999, so the screen shows the constraint `Σₛ Wᵣₛ = 1`, not a total. Two are negative.
6. **Laplacian, spiral.** Solved with the plain Laplacian L = D − B, as the source does. Smallest eigenvalues 0, 0.0054, 0.02156, 0.04841, shown as `0.0000 · 0.0054 · 0.0216 · 0.0484`.
7. **Laplacian, Iris.** 10 neighbours, solved as the degree-weighted problem Lz = λDz, because with plain L a few loosely connected flowers take over the second axis. Eigenvalues 0, 0.0001, 0.0408 (shown `0.041`).
8. **t-SNE runs.** Iris, perplexity 30, 1,000 steps, seeds 0 and 1: both final KL 0.152; layouts differ. The tween in S4-4 is a straight move from the random start to the final layout, labelled as not the real descent path.
9. **Worked numbers (*for example*):**
   - S3-1 chain: `B₁₂ = 0.8`, `B₂₃ = 0.5`, `B₃₄ = 0.9` ⇒ `D = diag(0.8, 1.3, 1.4, 0.9)`; every row of `L = D − B` sums to 0.
   - S4-2 at distance 3: `exp(−4.5) = 0.0111`; `1/(1 + 9) = 0.100`.
   - S4-3 cost terms (natural log): `0.20 · ln 20 = 0.599`; `0.01 · ln 0.05 = −0.030`.
   - S4-3 asymmetry: P = (0.9, 0.1), Q = (0.5, 0.5): `KL(P‖Q) = 0.9 ln 1.8 + 0.1 ln 0.2 = 0.368`; `KL(Q‖P) = 0.5 ln(5/9) + 0.5 ln 5 = 0.511`.
10. **Corrections to the source that bear on this part** (from the chapter outline):
    - Kullback–Leibler "distance" (§6.13): it is a divergence, not symmetric, no triangle inequality. The voice says "divergence" and S4-3 shows the asymmetry.
    - Kernel wording (§6.13): the Gaussian kernel *decreases* with distance; it is not "inversely proportional" to it. The voice says "falling towards zero as they move apart" (F09) and "falls off slowly" (F13).
    - Citation slip, not voiced or shown: "Belkin and Nyogi" is Niyogi.
11. **Old outline's open decision, as built:** LLE shows the computed weights for one point (sum 1, two negative) but not the linear solve (S2-1).
12. **Illustrations in the animations, not from the source,** each labelled on screen: the paper strip and its roll (S0-1); the four-panel sheet (S0-2, S5-1); the face tile, the 10,000-dimension box, the wave family and the sheet (S1-1); the sliding ε disc and the thread (S1-2, S1-3); the staples (S1-3); the cards, flags, empty slot and `f` box (S1-4); the paper patch and crease pattern (S2-1); the eigenvector strips, shingles, crumpled patch and new dot (S2-2); the tabs, cost bars and the 4 × 4 chain (S3-1); the folding strip (S3-2); the paper panels and the nearly torn sheet (S3-3); the dozen dots, slips, pointer, and dense and sparse neighbourhoods (S4-1); the ball of neighbours and the paper disc (S4-2); the p/q bars, cost cards, marbled landscape and boats (S4-3); the tracing sheet (S4-4); the map folds, scale bar, bumps, new flower and blank frames (S4-5); the reach bands (S5-1); the three tiles (S5-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part4/tools/gen-narr.mjs` (`SPOKEN`) and `part4/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Isomap | "Eye-so-map" | F02, F04, F06, F17 |
| t-SNE | "t-snee" | F02, F12, F13, F14, F15, F16, F17 |
| PCA | "principal components" (spelled out in the script) | F01, F05, F11, F17 |
| MDS | "multidimensional scaling" (spelled out) | F04, F11, F17 |
| LLE | "locally linear embedding" (spelled out) | F02, F07, F17 |
| KL | "Kullback–Leibler divergence" (spelled out) | F14 |
| ε | "epsilon" | F04, F05, F06 |
| σᵣ | "sigma r" | F12 |
| `p_{s|r}` | "p of s given r" | F12 |
| `pᵣₛ`, `qᵣₛ` | "p r s", "q r s" | F14 |
| `zᵀMz`, `zᵀLz` | "z transpose M z", "z transpose L z" | F08, F09 |
| `(I − W)ᵀ(I − W)` | "I minus W, transposed, times I minus W" | F08 |
| `L = D − B` | "D minus B" | F09 |
| 2N | "two N" | F12 |
| N² | "N squared" | F06 |
| 2.2, 0.3, 0.152 | read as digits | F05, F06, F15 |

`SPOKEN` also holds forms for SVD, LDA, CCA, λ, Σ and ψ that this part's script does not use.

## Appendix C: Build plan

A Remotion project in `products/fewer-dimensions/part4/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion`: `package.json`, the Remotion config, `src/kit.tsx`, `src/chrome.tsx` (title, captions, countdown ring), `src/fx.tsx`, `src/lib.tsx`, `src/timeline.mjs` and `tools/`. Swap the palette for this series' (Visual language above: ground #16181d, ink #ebe7e0, the kit roles, the position hue `hsl(215 + 180u, 80%, 66%)`, the three species colours). Write a new `motifs.tsx` for the recurring elements: the spiral, the strip (with its rank tag), the Iris map, the four-panel sheet; the ring comes from the kit.
2. **Data.** Export the DATA block of `part4/storyboard/frames.js` to `video/src/data.json` (spiral points, arc positions, PCA / Isomap / Isomap-at-2.2 / LLE / Laplacian coordinates, edges, shortcut sample, LLE weights, eigenvalues, Iris PCA / eigenmap / two t-SNE layouts). Every plotted point comes from it.
3. **Audio.** Copy `part4/deck/audio/F01.mp3 … F18.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 18 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F18`; each step is keyed by a cue (`s1`) or a recorded time key such as `'16.80s'`, taken from the word quoted in this outline. Scene length is the audio duration plus a 0.3 s tail, about 0.6 s between voices; total ≈ 11:24.
5. **Pauses.** F05, F10 and F15 each have one 4.0 s gap (at 10.37, 8.75 and 6.53 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration.
6. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `cylinder` (S0-1), `waves` (S1-1), `turbulent-displace` (S2-2), `sphere` (S4-2), `liquid-contours` (S4-3). **Parameters are unchecked.** A glance at the `.d.ts` files found: `cylinder` (`radius`, `rotationX/Y/Z`, `shading`, `position`), `sphere` (`radius`, `rotationX/Y/Z`, `shading`), `turbulent-displace` (`amount`, `size`, `complexity`, `evolution`, `seed`, `pinning`), `waves` (`colors`, `direction`, `wavelength`, `amplitude`, `thickness`, `gap`, `phase`, `maskToSourceAlpha`), `liquid-contours` (`firstColor`, `secondColor`, `spacing`, `complexity`, `smoothness`, `phase`, `seed`). Animate `phase` / `evolution` from the frame, never from wall time.
7. **Stills, review, render.** Stills at every cue and quoted word, checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, top-right clear while the ring is up, every illustration labelled, mono rules); then render to `out/follow-the-fold.mp4` (1920×1080), with chapters from the six sections.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **As built (Remotion storyboard, 2026-12-09).** Data: `video/tools/extract.mjs` copies the DATA block into `video/src/data.json`; `video/tools/extras.py` adds what the scenes compute at build time (the marked pair's shortest path, 35 points, 14.2, and its ε = 2.2 shortcut path 0 → 68 → 60; the ε = 0.3 pieces, 10 of them; the PCA axis; the four smallest eigenvectors of M; the rebuilt point 80; a new point's LLE weights; the Laplacian width σ = 0.636; the Iris 10-neighbour graph, 980 links, 3 between setosa and the rest; the t-SNE starting clouds; S4-5's flower 57 and its five map neighbours 93, 98, 60, 81, 80, which are also its five nearest in four dimensions). Changes from the plan above:
   - **Heavy effects.** `cylinder` (S0-1): the flat strip cross-fades into the cylinder at 1.04 s (a large radius magnifies the texture); radius 760 → about 190 while it tips by `rotationX` to 82°; off at 4.0 s. `waves` (S1-1): stripes masked to the sheet's silhouette as it grows (dark fill under the mask); the plain sheet fades in on "surface," and the effect is off at 23.5 s. `turbulent-displace` (S2-2): the swollen patch sits on a small spiral at point 100; amount ramps to 70, off at 43.5 s; the four numbers on that patch are illustrative and blur to `?`. `sphere` (S4-2): the flat sheet cross-fades into the ball at 22.32 s (radius 420 → 240, turning), pressed into the disc from 27.76 s, off at 28.5 s. `liquid-contours` (S4-3): bands flow from 35.52 s, freeze on "started." and fade out within half a second.
   - **S0-1:** no gold dot lands on a blue one in this simulation, so the ringed pair is a blue dot and a magenta one (points 2 and 107, projections 0.018 apart).
   - **Pause beats:** the steps after each gap are keyed two frames after the `s1` cue (14.44 s, 12.82 s, 10.61 s), because the kit starts a cue two frames early; nothing starts inside a gap.
   - **S1-2:** the 160 × 160 table is drawn as a 40 × 40 sample of the computed shortest-path table. **S1-4:** card 3's new dot and its slot are illustrative.
   - **S2-1:** the push-in also turns the arc level; creases bend alternately so the eight do not overlap. **S2-2:** the eigenvector strips are coloured by value (their eigenvalues are all about 0 to six places, so none is printed); the new point's weights are computed (0.495, 0.476, 0.126, 0.400, 0.060, 0.152, −0.253, −0.457).
   - **S3-1:** tab widths are the computed `Bᵣₛ`; the next-turn dot is drawn closer than its true distance (illustration). **S3-3:** the three setosa links are drawn in white.
   - **S4-4:** the inset compares the versicolor group. **S5-1:** the third row reads *LLE*; each row's numbers are three computed coordinates (first, middle and last point; t-SNE: the first axis for flowers 0, 75 and 149).
   - **Norm bars:** ‖ is drawn as two thin rules (the loaded faces draw the glyph like a single bar). **S2-1:** the spiral dots and *W = 0* tags fade where the weight column and the lifted square's captions sit; the tags next to the patch are not drawn.

## Appendix D: Decisions

- **Title.** *Follow the Fold*, the old deck's title, kept: the recorded voice opens F02 and closes F18 with it.
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F06 (S1.4): "And like feature embedding, Eye-so-map gives coordinates only for the points it was given." *Feature embedding* is not explained in this video; it leans on outside material. On screen nothing names it.
  - F18 (S5.2): "That rounds out the ways to fewer dimensions: select the inputs that matter, project onto the directions that matter …". It sums up beyond this video (selection and projection are not taught here). On screen only three plain tiles, *select*, *project*, *embed*, with no series line and no pointers.
  - F07 (S2.1): "That's exactly what we'll keep." A forward reference inside the video, answered by S2.2. Fine.
  - F08 (S2.2): "as before" refers back to S1.4 within the video. Fine.
  - F03 (S1.1): "someone slowly turning their head", "many people". The voice names them generically; the screen draws one sketched face tile and then only curves.
- **On screen versus the old reveal.js deck:**
  - The title and outro drop any series line.
  - The old static three-card and formula-ladder frames become animated devices: the rolled strip (S0-1), the four-panel sheet (S0-2), the thread (S1-2), the staples (S1-3), the crease pattern (S2-1), the shingles and the crumple (S2-2), the tabs (S3-1), the folding strip (S3-2), the nearly torn sheet (S3-3), the slips (S4-1), the ball of neighbours (S4-2), the marbled landscape (S4-3), the tracing sheet (S4-4), the folded map (S4-5) and the reach bands (S5-1).
  - New illustrative numbers, each checked (Appendix A.9): the 4-point B, D chain; kernel values at distance 3; two KL cost cards; the two-value KL asymmetry.
  - S4-5's inset uses the PCA view as a stand-in for the original four-dimensional space, and says so; S4-5's other perplexities are blank frames, because only perplexity 30 was computed.
  - The old deck's shortcut picture drew a sample of the 498 shortcut edges; so does S1-3 (63 drawn), with the full count as a tag.
- **Origami, not other worlds.** The metaphors stay in paper: rolls, creases, folds, tabs, slips, shingles, tracing paper, a folded map, paper boats. Not used: threads stitched like sewing (S5-1's common thread is a crease, not a seam), weather, marbles, faders, stamps.
- **Green and red.** Used for the rank tag (1.00 green, 0.37 red) and for along-the-curve versus straight-through distance, as in the old deck. Never a slide's main device.
- **The tween in S4-4.** The real gradient-descent trajectories were not saved; the move from start to end is drawn straight and labelled. Alternative: cut from start to end with no motion.

## Appendix E: Coverage

| Frame | Slide | Old beats (chapter outline, Part 4) | Book section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 4.1 | §6.10 (motivation; spiral computed) | p. 207 |
| F02 | S0.2 | 4.1 | §6.10–6.13 (overview) | pp. 207–218 |
| F03 | S1.1 | 4.2 | §6.10 | pp. 207–208 |
| F04 | S1.2 | 4.3 | §6.10 | pp. 208–209 |
| F05 | S1.3 | 4.4 (pause 1) | §6.10 | pp. 208–209 |
| F06 | S1.4 | 4.5 | §6.10 | pp. 209–210 |
| F07 | S2.1 | 4.6 | §6.11 | pp. 210–211 |
| F08 | S2.2 | 4.6, 4.7 | §6.11 | pp. 211–213 |
| F09 | S3.1 | 4.8 | §6.12 | pp. 213–214 |
| F10 | S3.2 | 4.9 (pause 2) | §6.12 | p. 214 |
| F11 | S3.3 | 4.10 | §6.12 | pp. 214–216 |
| F12 | S4.1 | 4.11 | §6.13 | pp. 216–217 |
| F13 | S4.2 | 4.11, 4.12 | §6.13 | p. 217 |
| F14 | S4.3 | 4.13 | §6.13 | pp. 217–218 |
| F15 | S4.4 | 4.14 (pause 3) | §6.13 | p. 218 |
| F16 | S4.5 | 4.14 | §6.13 | p. 218 |
| F17 | S5.1 | 4.15 | §6.10–6.13 (summary) | pp. 207–218 |
| F18 | S5.2 | 4.16 | — (outro) | — |

Not used, as in the old deck: the LLE weight solve (a small linear system), the source's exercises and its Notes section.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the spiral, the strip, the Iris maps, the four-panel sheet, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a coloured paper strip rolled into the spiral; dots dropping onto the principal axis | `cylinder` |
| S0-2 | long chords fading, short edges kept; a square unfolding in quarters, one method per quarter | — |
| S1-1 | a face tile shrinking to one point; a head-turn trail; many curves sweeping out a sheet; path over the fold versus chord | `waves` |
| S1-2 | an ε disc sliding along and snapping edges in; a thread pulled taut through the graph; the spiral uncoiling like a spring | — |
| S1-3 | a compass opening past the gap; staples punched through the layers of the roll | — |
| S1-4 | the graph drifting into pieces; an N × N grid swelling past its card; landmark flags; an empty slot on the strip | — |
| S2-1 | camera push-in; a paper patch lying flat; a crease pattern of weights that survives turning, shrinking and moving | — |
| S2-2 | eigenvector strips with the constant one folded under; patches laid like shingles; a too-big patch crumpling | `turbulent-displace` |
| S3-1 | paper tabs as wide as the similarity, stretched and reddening; row sums sliding into the diagonal | — |
| S3-2 | the strip folded in half again and again to a single point | — |
| S3-3 | the eigenvector curve; setosa pulled away; a sheet creasing into two halves held by a strip | — |
| S4-1 | probability slips laid end to end to fill a unit strip; a pointer picking a neighbour; two arrows merging | — |
| S4-2 | Gaussian versus Student-t tails; a ball of equidistant neighbours pressed flat into a crowded disc | `sphere` |
| S4-3 | p and q bars matching; two cost cards; P and Q trading places; paper boats on marbled water | `liquid-contours` |
| S4-4 | two sheets from random clouds to maps; one laid over the other as tracing paper | — |
| S4-5 | a folded road map whose scale bar is struck through; blank frames for untried perplexities | — |
| S5-1 | reach bands of trust, one per method, the local ones aligned on one crease | — |
| S5-2 | patches stitched and unrolled (callbacks S0-1, S1-2); three tiles folding out of the strip | — |
