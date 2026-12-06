# Patch by Patch *(series working title)*
### A three-part series on local models: units that each look after one patch of the input space

*An outline for presentations of Chapter 13, "Local Models", of Ethem Alpaydın, *Introduction to Machine Learning*, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`, PDF pages 471–513, sections 13.1–13.9 and the Notes; exercises and references skipped). The chapter splits into three videos of 13–16 minutes. Each one stands alone.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style, drawn with the vector kit (planes, curves, dots).

- **Standalone.** No video says "the book", "chapter", "section", "figure", "exercise", "part N" or "video N". Each opens on its own question and closes on its own takeaway. Cross-references between parts are made by idea ("the bell-shaped units"), never by number.
- **Real numbers on screen.** Every plot is computed, not sketched, by the scratch scripts `p1data.py`, `p2data.py` and `p3data.py` (numpy, fixed seeds). The data are small synthetic sets: three 2-D blobs (150 points), a ring (600 points), the unit square, a noisy 1-D curve, a step, a line with one bump, two interleaved 2-D classes, a kinked line. Where a picture shows a training run, it says so ("one run").
- **Notation.** Bold lower-case is a vector (**x**, **m**). A unit's center is **m**_h, its spread s_h, its output p_h (bell) or b_h (0/1). η is the learning rate, ρ the vigilance, σ the neighbourhood width. Each symbol is spoken before it appears.
- **Mono rules:** ⇒ (never ⟹); 1/2 (never ½); no `_` printed (the subscript helper draws it).

---

## 0. Production frame

| | |
|---|---|
| **Audience** | Someone who knows what clustering, regression and a classifier are, has seen gradient descent, and has met a multilayer perceptron. No probability beyond "a posterior is a probability after seeing data". |
| **Series thesis** | Instead of one global function, divide the input space into patches and let a simple unit look after each. Competitive learning finds the patches online (one winner per input); radial basis functions put a bell on each patch and fit a constant there; normalisation turns the bells into a soft partition; mixtures of experts fit a line per patch and learn the partition with a gating network; stacking gates gives a soft decision tree. |
| **Runtime** | Built: 35:40 in three parts: 1 = 11:03 (18 frames), 2 = 11:58 (19 frames), 3 = 12:39 (20 frames). |
| **Pause beats** | 9 in all, 4 s each (ring + chime), 3 per part. |

---

## Part 1 · *Winner Takes All*: online k-means, adaptive resonance, self-organizing maps (13.1–13.2)

**Thesis:** k centers compete for each incoming point; only the winner moves toward it. Everything else in competitive learning — the learning-rate dilemma, dead units, growing new units, ordering units into a map — follows from how that one rule is changed.

1. **Cold open: points arrive one at a time.** A stream of 2-D points; there is no "whole data set" to average. Three centers start near the middle.
2. **Title and road map.** Online k-means → dead units → ART → SOM.
3. **The reconstruction error.** E = Σₜ Σᵢ bᵢᵗ ‖xᵗ − mᵢ‖², with bᵢᵗ = 1 for the closest center. Batch k-means alternates "assign" and "average".
4. **One point at a time.** Per-instance error with a 1/2; its gradient gives Δmᵢ = η bᵢ (x − mᵢ): only the winner moves, a fraction η of the way.
5. **Pause 1:** m = (2, 2), x = (4, 0), η = 0.25: where does m go? *(2.5, 1.5).*
6. **A run.** Three passes over 150 points from three blobs: the centers walk to the blobs. Final error 83 vs 77 for batch k-means from the same start (one run; the constant η keeps the online centers jittering).
7. **The η dilemma.** One center chasing one blob: η = 0.6 jumps around, η = 0.02 crawls, a decaying η (η₀ / (1 + t/10)) settles. Stability–plasticity: a rate that has decayed to zero can no longer follow a change.
8. **As a network.** k units bᵢ = mᵢᵀx; winner-take-all by lateral inhibition (self-excitation, mutual inhibition). Largest dot product = smallest distance only when all ‖mᵢ‖ are equal. Euclidean distance assumes equal-variance, uncorrelated inputs: otherwise normalise first (e.g. PCA) or use Mahalanobis.
9. **Hebb.** Δmᵢⱼ = η bᵢ xⱼ − η bᵢ mᵢⱼ: a Hebbian term (fire together, wire together) plus a decay that stops the weights growing without bound.
10. **Dead units.** A fourth center starting far away wins 0 of 450 updates. Four fixes: start at data points; add units where needed (leader clustering, ART); move more than the winner (SOM); a "conscience" that makes recent winners step aside.
11. **ART: grow when nothing is close enough.** Vigilance ρ: if the nearest center is within ρ, update as before; otherwise a new unit is born at x. One pass: ρ = 2 gives 3 units, ρ = 1 gives 13.
12. **Pause 2:** centers at distance 1.5 and 2.3 from x, ρ = 1: update or new unit? *New unit: even the nearest is farther than ρ.*
13. **What ρ means.** A radius per unit; equivalently a cap on the per-instance reconstruction error: with the 1/2 in the error, the cap is ρ²/2. *(Correction: the source says ρ².)*
14. **SOM: move the neighbours too.** Units have an index; Δmₗ = η e(l, i)(x − mₗ), with e(l, i) = exp(−(l − i)²/(2σ²)), which is 1 at the winner. *(Correction: the source writes the normalised Gaussian density, whose peak is 1/(√(2π)σ) ≈ 0.40 at σ = 1, contradicting its own "e(i, i) = 1".)* σ and η shrink over time.
15. **Pause 3:** σ = 1, the winner moves 0.5 of the way: how far does its next-door neighbour move? *e = exp(−1/2) ≈ 0.61, so 0.61 × 0.5 ≈ 0.30 of the way.*
16. **A chain on a ring.** 16 units, random start, 6,000 updates: snapshots at 0, 150, 1,000, 6,000 — the chain unfolds and lies around the ring in index order. The same units trained winner-only cover the ring but in scrambled order.
17. **A 2-D map.** An 8 × 8 grid on the unit square: from a crumpled ball to an even net. Close inputs land on close units: a nonlinear map from d dimensions to the grid. A 1-D map follows the curve of highest density (a principal curve).
18. **Outro.** One rule, three changes: decay η, grow on demand, share the update. Tease: put a bell on each patch and you can fit a function.

## Part 2 · *A Bell for Every Patch*: radial basis function networks, rules, normalised units (13.3–13.5)

**Thesis:** replace the 0/1 winner with a bell-shaped response, p_h = exp(−‖x − m_h‖²/2s_h²), and fit the output as a weighted sum of bells. Local units train fast, encode rules, and, once normalised, split the input space softly.

1. **Cold open: two ways to describe a point.** Three sigmoid hidden units (distributed: many units on) vs three bells (local: one or two on). The receptive field.
2. **Title.**
3. **The bell.** p = 1 at the center; 0.61 at one spread, 0.14 at two, 0.011 at three. Not a density (does not integrate to 1). It is never exactly zero: "nonzero between m ± 3s" means "negligible outside". *(Precision added.)*
4. **Pause 1:** a unit with s = 0.5; a point 1.0 away: its value? *Two spreads ⇒ exp(−2) ≈ 0.14.*
5. **The network.** yᵗ = Σ_h w_h p_hᵗ + w₀. H is the complexity knob.
6. **Hybrid training, step 1:** centers by (online) k-means; spreads by the heuristic: half the distance to the farthest point the unit covers.
7. **Step 2:** with centers and spreads fixed, the output is linear in w: solve least squares in one go. A computed fit with 8 units, and the 8 weighted bells that add up to it.
8. **Spreads matter.** The same 8 centers with the half-distance spreads (as stated) leave gaps: the output dips toward w₀ between centers and spikes at the bells: RMSE 0.33 vs 0.20 with the full distance (one sample). The heuristic is a starting point, not a rule.
9. **Hard vs soft.** With 0/1 units the fit is a staircase with jumps at the boundaries; bells blend smoothly.
10. **How many units.** Training error keeps falling with H; validation error is lowest near H = 6 (computed, 10 runs averaged). Choose H by cross-validation.
11. **Fully supervised.** Backpropagate into m_h and s_h as well (the three update rules: w gets error × p; m gets error × w × p × (x − m)/s²; s gets error × w × p × ‖x − m‖²/s³). On a steep step, tanh(6x), with evenly spaced starting centers, training pulls four of six centers onto the step and widens the outer two: RMSE 0.134 → 0.017. Watch that spreads don't collapse or explode and centers stay in range.
12. **Why it's fast.** Each input switches on only a few bells, so only a few weights change.
13. **Rule plus exceptions.** Replace w₀ by a line vᵀx + v₀: the line is the rule, the bells are local exceptions. A line with one bump, fit with one bell: computed weights.
14. **Rules in, rules out.** IF (x₁ ≈ a AND x₂ ≈ b) OR x₃ ≈ c THEN y = 0.1: "≈" is a bell, AND is a product (one 2-D bell), OR is two separate units each with weight 0.1. Then fine-tune with a small η. Fuzzy rules and membership functions.
15. **Pause 2:** both conditions hold at once: what does that network output? *0.2 (plus w₀): the two units add. (Added: an OR built from a sum double-counts.)*
16. **Normalised units.** g_h = p_h / Σ_l p_l: always sums to 1, so some unit is always responsible, even far from every center (computed: at x = 5 the farthest-right unit gets g = 1.00). Plot of three bells before and after.
17. **Pause 3:** x halfway between two equal units, far from the third: their g values? *1/2 and 1/2 (and about 0). And the OR from before, rebuilt with normalised units, outputs 0.1 when both hold.*
18. **What normalisation means.** g_h is a posterior p(h | x) if the bells are read as class densities with equal priors *and equal spreads*. *(Correction: the source says "taking p_h as p(x|h)" without the equal-spread condition; a density's normaliser depends on s_h.)* Output y = Σ w_h g_h, no bias needed; the units are coupled: each g depends on every center and spread. The center update gets (w_h − y) instead of w_h: a unit pulls the output toward its own value in proportion to its responsibility.
19. **Outro.** Bells give local, fast, readable models; normalising them makes a soft partition. Tease: what if each patch gets its own line instead of a constant?

## Part 3 · *Ask the Expert*: competitive units, LVQ, mixtures of experts, soft trees (13.6–13.9)

**Thesis:** read the local model as a mixture: a gate decides which unit is responsible, and that unit produces the output. Responsibility can be shared (cooperative) or claimed (competitive); the unit can fit a constant or a line; and gates can be stacked into a tree.

1. **Cold open: who should answer?** A kinked line. Three committees: average everyone (cooperative), let one speak (competitive), give each a line (experts).
2. **Title.**
3. **Cooperative vs competitive.** Cooperative: noise is added to the blended output, minimise (r − Σ w_h g_h)². Competitive: one unit is picked with probability g_h and it alone generates r: p(r | x) = Σ_h g_h p(r | h, x).
4. **Two responsibilities.** g_h = p(h | x) uses only the input; f_h = p(h | x, r) also sees the target. Computed: x = 0.6 between centers 0 and 2 with constant fits 1 and 3, target 2.9: g = (0.69, 0.31), f = (0.27, 0.73).
5. **The updates.** w_h moves toward r weighted by f_h. Centers move by (f_h − g_h)(x − m_h)/s²: a unit that turns out more responsible than the input alone suggested moves toward x, the other moves away. Competition makes units sharper and more separated; cooperation can let spreads flatten.
6. **Pause 1:** in that example, which center moves toward x = 0.6? *Unit 2 (f > g): its center at 2 moves left, toward x. Unit 1 (f < g) is pushed away.*
7. **EM.** E-step: compute f. M-step for regression: w_h = Σ f r / Σ f, a responsibility-weighted average; centers and spreads likewise (*precision: closed-form centers and spreads assume the inputs are modelled as a mixture too; the source's covariance update also gives a full matrix where the units have a single spread*). Classification has no closed-form M-step.
8. **LVQ.** Labelled prototypes; the nearest moves toward x if the labels agree, away if not. Two interleaved classes, two prototypes each, started unluckily: accuracy 49 % → 99 % (one run, 20 passes).
9. **Pause 2:** prototype at (1, 1), η = 0.2, x = (2, 1) of the other class: new position? *(0.8, 1): moved away.*
10. **Constants aren't enough.** Taylor: a constant is good only where the function is flat. On the kinked line, two normalised units with constants: RMSE 0.73; with lines: 0.17. With 6 units: 0.11 vs 0.07.
11. **Mixture of experts.** y = Σ_h w_h g_h, with w_h = v_hᵀx a linear expert (bias included). Gating can be the normalised bells, or softmax over linear scores, g_h = exp(m_hᵀx)/Σ exp(m_lᵀx), whose m_h are hyperplanes, not centers. Any classifier can gate; experts can be nonlinear.
12. **Training both ways.** Cooperative: Δv_h ∝ (r − y) g_h x; Δm_h ∝ (r − y)(w_h − y) g_h x. Competitive: Δv_h ∝ (r − w_h) f_h x; Δm_h ∝ (f_h − g_h) x. Computed on the kinked line with two experts: cooperative RMSE 0.078, gate slope 1.3; competitive 0.073, gate slope 4.3 — a much harder split. Cooperative overlaps more and is smoother (good for regression); competitive learns faster.
12b. **Experts for classes.** *(Added in the build.)* Each expert a softmax classifier; y_i = Σ_h g_h y_ih. Competitive: f_h ∝ g_h y_ch (the probability given to the true class); worked example g = 0.5, 0.5, true-class probabilities 0.9, 0.2 ⇒ f = 0.82, 0.18. Updates Δv_ih = η (r_i − y_ih) f_h x, Δm_h = η (f_h − g_h) x (both checked numerically against the log likelihood).
13. **Local learning on demand.** Train a small model on the k nearest points to each query, predict, throw it away: accurate on digits, but a model per query.
14. **Stack the gates.** Hierarchical mixture of experts: each expert is itself a mixture. Read the gates as decision nodes ⇒ a soft decision tree.
15. **The soft tree.** Root: y = g y_L + (1 − g) y_R, g = sigmoid(mᵀx) (a multivariate split, but soft). Leaves are lines. Every path is taken, weighted by the product of gates along it.
16. **Pause 3:** g = 0.8, y_L = 2, y_R = −1: y? *0.8 × 2 + 0.2 × (−1) = 1.4.*
17. **Training it.** Gradient descent: the error at the root is passed down, multiplied by the gate values on the path — backpropagation again. Computed depth-2 tree on a 1-D curve: soft RMSE 0.092; the same tree with its gates made hard: 0.189: corners at the outer splits and a jump at the middle one.
17b. **Where local stops paying.** *(Added in the build.)* Patches a tenth wide: 10, 100, 1,000, 10¹⁰ units in 1, 2, 3, 10 dimensions. Distributed codes reuse units; the hybrids (a line for the rule, a slope per expert, splits only where needed) soften the cost; real data sit near a few patches.
18. **Outro.** Patches with constants (bells), with lines (experts), with structure (trees). Local units are fast and readable; how much they share decides how smooth the answer is.

---

## Corrections and precisions (checked numerically)

1. **SOM neighbourhood function.** The source defines e(l, i) as the Gaussian density N(i, σ) with the factor 1/(√(2π)σ) but also says e(i, i) = 1. The two disagree (peak 0.40 at σ = 1). The video uses e(l, i) = exp(−(l − i)²/(2σ²)), which is 1 at the winner, as in the computed SOMs.
2. **ART vigilance as an error cap.** With the per-instance error defined with a factor 1/2, a distance cap ρ is an error cap of ρ²/2, not ρ².
3. **Bell support.** The bell is never zero; it is below 0.011 beyond 3 spreads and 0.135 at 2.
4. **Normalised units as posteriors.** g_h equals p(h | x) under equal priors only if the units also share the spread (a Gaussian density's normaliser is (2πs²)^(−d/2)).
5. **OR by summing.** An OR encoded by two units with weight 0.1 outputs 0.2 when both disjuncts hold; normalised units give 0.1, but then also give 0.1 when neither holds unless a broad default unit with weight 0 is added. (An addition: the source leaves it unsaid.)
6. **Closed-form M-step for centers and spreads.** Exact for a joint mixture over inputs and outputs; in the conditional model the gate's M-step is not closed form. The source's covariance update gives a full matrix while the units carry one spread each.
7. **Spread heuristic.** Not an error, but on the computed sample the half-distance rule leaves gaps (RMSE 0.33 vs 0.20 with the full distance). The video presents it as a starting point.

Checked and correct: the online k-means and SOM updates; the RBF gradient rules for w, m and s; the normalised-RBF center rule with (w_h − y); f and g and the (f − g) center rule; cooperative and competitive mixture-of-experts updates with softmax gating; the soft-tree updates.

## Open choices

- Titles (alternatives: *First Past the Post*; *Bells and Rules*; *Who Answers?*).
- Whether the Hebbian frame (Part 1, beat 9) earns its minute.
- Whether to show the full M-step formulas or only the weighted average for w.

## Built (2026-12-06)

| Part | Title | Frames | Runtime | Storyboard | Deck |
|---|---|---|---|---|---|
| 1 | Winner Takes All | 18 | 11:03 | https://claude.ai/artifact/7dF6j5qsZsvqYC3iF4uN7J | https://claude.ai/artifact/VNGvLDf2zTMYrH7BWoM63B |
| 2 | A Bell for Every Patch | 19 | 11:58 | https://claude.ai/artifact/LxnNsibXddUbaTc8QJEAEa | https://claude.ai/artifact/XFtrzVLJKy1CyjgiJp5h2M |
| 3 | Ask the Expert | 20 | 12:39 | https://claude.ai/artifact/NmVBqin8Dbv7eUrjpbD6LU | https://claude.ai/artifact/16HC2U55tfGifUuT6URQ9H |

Runtime = narration durations + 0.5 s per frame. 3 pause beats per part. Voice: Clyde on eleven_v4; no audio tags; every transcript (scribe_v2) checked against the script.

**Spoken forms.** The narration spells symbols out ("eta", "rho", "sigma", "m sub h", "w h", "point oh oh five"), so gen-narr only maps η ⇒ eta, ρ ⇒ rho, σ ⇒ sigma, RBF ⇒ R-B-F, LVQ ⇒ L-V-Q as a safety net. Pretested on v4 with a scribe transcript: k-means, Hebbian, Kohonen, eta, rho, "s sub h", softmax, radial basis function, learning vector quantization. A bare "m h" right after "a center," was heard as "m", so the bell frame says "m sub h".

