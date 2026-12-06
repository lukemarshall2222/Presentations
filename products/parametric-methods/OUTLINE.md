# Parametric Methods: a two-part series
### *As Likely as Possible* and *Just Wiggly Enough*

*An outline for presenting Chapter 4, "Parametric Methods", of Ethem Alpaydın, Introduction to Machine Learning, 4th edition (MIT Press, 2020), `material/intro-ML.pdf`, PDF pages 104–138. It covers §§ 4.1–4.9; the exercises and references are left out.*

**Format.** The format matches the earlier explainers: animated reveal.js decks with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style.

**Standalone.** Neither video mentions a book, chapter, section, figure or exercise, or the other video. Each opens with a cold open and recaps what it needs.

**Numbers checked.** Every derivation was redone by hand. The simulated examples (the 2 sin(1.5x) bias/variance experiment, the validation elbow and ridge shrinkage) were re-run in numpy. Plots on screen are sketches of those runs and are labelled as one simulation.

**Mono rules carry over:** write 1/2, never ½, and use ⇒, never ⟹.

---

## 0. Production frame

| | Part 1 · *As Likely as Possible* | Part 2 · *Just Wiggly Enough* |
|---|---|---|
| **Covers** | §§ 4.1–4.4: statistics and the parametric idea; likelihood and log likelihood; MLE for Bernoulli, multinomial and Gaussian; bias, variance and mean square error of an estimator; priors, posteriors, MAP and Bayes' estimators | §§ 4.5–4.9: parametric classification; regression as maximum likelihood (least squares, normal equations, polynomials, R²); the bias/variance dilemma; model selection (cross-validation, regularization, AIC/BIC, SRM, MDL, Bayesian model selection); the 0/1-loss note |
| **Target runtime** | ≈ 16 min, ≈ 25 frames | ≈ 18 min, ≈ 26 frames |
| **Audience** | Comfortable with algebra, derivatives, sums and the idea of a probability density. No statistics course assumed. | Same audience. Bayes' rule for classes and the Gaussian are recapped in a frame each. |
| **Thesis** | Assume the shape of the distribution, and learning reduces to estimating a few numbers. The likelihood gives estimates that are just counts, means and spreads. Judge any estimate by its bias and variance. A prior pulls an estimate toward what you believed before seeing the data. | The same estimates classify (one Gaussian per class) and predict (least squares is maximum likelihood with Gaussian noise). How flexible a model should be is a trade between bias and variance, settled by validation data or by a penalty, which is a prior in disguise. |
| **Pause beats** | 3, each 4 s | 3, each 4 s |

**Colour language** (both parts):
- gold: data and samples;
- blue: the parameter θ and its estimates;
- teal: densities and likelihood curves;
- lilac: the prior and posterior;
- rose: bias and error;
- green: answers and takeaways;
- slate: grids.

---

# Part 1 · As Likely as Possible

### S0. Cold open: ten tosses
- A coin of unknown bias p is tossed ten times and lands heads seven times. What is p?
- Slide p from 0 to 1 and plot how probable that exact sequence is, p⁷(1−p)³. The curve peaks at **0.7**.
- "Pick the p that makes what you saw most likely": the whole video in one sentence.
- Title card, then a road map of four stops: the likelihood · three distributions · judging an estimate · adding a prior.

### S1. The parametric idea (§§ 4.1–4.2)
- **A statistic** is anything computed from a sample.
- **Parametric** means assuming the data come from a known family, p(x|θ), known up to a few parameters (for a Gaussian, μ and σ²). Estimate θ, plug it in, and the whole distribution is known. These are the *sufficient statistics*.
- **Likelihood:** for an iid sample X = {xᵗ}, t = 1..N, l(θ|X) = ∏ₜ p(xᵗ|θ). It is read as a function of θ, with the data held fixed.
- **Log likelihood:** L(θ|X) = Σₜ log p(xᵗ|θ). The log is increasing, so the argmax is the same, the product becomes a sum, and exponents come down.

### S2. Three distributions (§§ 4.2.1–4.2.3)
- **Bernoulli:**
  - P(x) = pˣ(1−p)¹⁻ˣ, with x ∈ {0, 1}; E[X] = p and Var(X) = p(1−p).
  - L = Σxᵗ log p + (N − Σxᵗ) log(1−p). Setting dL/dp = 0 gives **p̂ = Σₜ xᵗ / N**, the fraction of successes. For the coin, 0.7.
- **The estimate is random too.**
  - A new sample gives a new p̂.
  - Its spread shrinks as N grows. The standard deviation is √(p(1−p)/N): about 0.14 at N = 10 and 0.046 at N = 100 for p = 0.7.
  - This number is added; the source only says the spread "is expected to decrease".
- **Multinomial:**
  - K mutually exclusive states, with indicators xᵢᵗ, and p̂ᵢ = Σₜ xᵢᵗ / N.
  - It can be read either as K separate Bernoullis or as a constrained maximisation with Σpᵢ = 1. Shown as die-face counts.
- **Gaussian:**
  - p(x) = (1/(√(2π)σ)) exp[−(x−μ)²/(2σ²)];
  - L(μ,σ|X) = −(N/2) log 2π − N log σ − Σ(xᵗ−μ)²/(2σ²).
  - Setting the partial derivatives to zero gives **m = Σxᵗ/N** and **s² = Σ(xᵗ−m)²/N**. Greek letters are for the population, Roman for estimates.
- ⏸ **Pause 1:** the sample is 2, 4, 4, 4, 6. What are m and s²? Answer: m = 4 and s² = 8/5 = 1.6.

### S3. Judging an estimator (§ 4.3)
- **Darts picture:** the estimator d(X) depends on the sample, so many samples give a scatter of dᵢ around E[d].
  - **Bias** b_θ(d) = E[d] − θ measures the offset of the centre.
  - **Variance** measures the scatter.
- **Mean square error:** r(d,θ) = E[(d−θ)²] = E[(d−E[d])²] + (E[d]−θ)², that is, variance + bias². The cross-term vanishes because E[d − E[d]] = 0.
- **m is unbiased:** E[m] = μ, and Var(m) = σ²/N → 0. It is *consistent*.
- **s² is biased:**
  - From E[(xᵗ)²] = σ² + μ² and E[m²] = σ²/N + μ², E[s²] = ((N−1)/N)σ².
  - N/(N−1)·s² is unbiased; the bias vanishes as N → ∞ (*asymptotically unbiased*).
- ⏸ **Pause 2:** with N = 2, what does s² average to? Answer: σ²/2. The sample mean sits between the two points, so deviations measured from it are always too small.

### S4. Adding a prior (§ 4.4)
- **Prior belief:** "θ is about 7, and 90% surely between 5 and 9" becomes p(θ) = N(7, σ₀²) with 1.64σ₀ = 2, so σ₀ ≈ 1.22.
- **Bayes' rule for a parameter:** p(θ|X) = p(X|θ)p(θ)/p(X). Prior × likelihood ∝ posterior, shown as three curves.
- **Predicting with the whole posterior:** p(x|X) = ∫ p(x|θ) p(θ|X) dθ, an average of predictions weighted by belief. It is usually a hard integral.
- **Three point estimates:**
  - θ_MAP = argmax p(θ|X).
  - θ_ML = argmax p(X|θ), which equals MAP when the prior is flat.
  - θ_Bayes = E[θ|X]. It minimises E[(θ−c)²] = E[(θ−μ)²] + (μ−c)². For a normal posterior, MAP = Bayes.
- **Normal mean with a normal prior:**
  - E[θ|X] = (N/σ²)/(N/σ² + 1/σ₀²) · m + (1/σ₀²)/(N/σ² + 1/σ₀²) · μ₀.
  - This is a weighted average, with weights inversely proportional to the variances. As N grows it moves toward m; a tight prior or a small N keeps it near μ₀.
  - The posterior variance, 1/(N/σ² + 1/σ₀²), is added; it is not in the source.
- ⏸ **Pause 3:** μ₀ = 7, σ₀² = 1, σ² = 4, N = 4 and m = 10. What is the Bayes estimate? Answer: the weights are 1 and 1, so 8.5.
- **What a point loses:** MAP and Bayes estimates throw the posterior's shape away. Sampling from the posterior (Monte Carlo) keeps it.

### S5. Outro
- Recap ladder: likelihood → counts, means, spreads → bias + variance → prior → MAP and Bayes. Back to the coin: with a prior that coins are fair, seven heads in ten no longer means 0.7.

---

# Part 2 · Just Wiggly Enough

### S0. Cold open
- Twenty noisy points, a straight line and an order-8 polynomial that threads every point. Which one predicts a new point better?
- Title card and a road map: classify with Gaussians · regression is least squares · bias against variance · choosing complexity.

### S1. Parametric classification (§ 4.5)
- **Recap:**
  - P(Cᵢ|x) = p(x|Cᵢ)P(Cᵢ) / Σₖ p(x|Cₖ)P(Cₖ);
  - discriminant gᵢ(x) = log p(x|Cᵢ) + log P(Cᵢ).
- **Gaussian classes:** gᵢ(x) = −(1/2) log 2π − log σᵢ − (x−μᵢ)²/(2σᵢ²) + log P(Cᵢ). The example is car buyers by yearly income.
- **Estimates from labelled data:**
  - indicators rᵢᵗ;
  - mᵢ = Σₜ xᵗrᵢᵗ / Σₜ rᵢᵗ, and sᵢ² = Σₜ (xᵗ−mᵢ)² rᵢᵗ / Σₜ rᵢᵗ;
  - P̂(Cᵢ) = Σₜ rᵢᵗ / N.
- **Equal variances and priors:** gᵢ(x) = −(x−mᵢ)², so choose the nearest mean, with the threshold at the midpoint (m₁ + m₂)/2.
- ⏸ **Pause 1:** the class means are 30k and 50k, with equal variances and equal priors. Where is the threshold? Answer: 40k.
  - After the answer: if C₁ is three times as likely, the threshold moves toward the less likely class's mean. With σ = 10k it lands at 40 + 100·ln 3/20 ≈ 45.5k.
  - The formula x* = (m₁+m₂)/2 + σ² ln(P₁/P₂)/(m₂−m₁) is added from a hand derivation.
- **Unequal variances:** a quadratic, with two thresholds.
- **Caution:** check that each class really is bell-shaped (a histogram) before trusting the thresholds. This is the *likelihood-based* approach; *discriminant-based* methods skip the densities.

### S2. Regression (§ 4.6)
- **Model:** r = f(x) + ε, with ε ~ N(0, σ²), so p(r|x) = N(g(x|θ), σ²). Shown as a Gaussian standing on the line at every x.
- **Log likelihood:**
  - L = −N log(√(2π)σ) − (1/(2σ²)) Σ[rᵗ − g(xᵗ|θ)]².
  - Maximising it is minimising E = (1/2) Σ[rᵗ − g(xᵗ|θ)]², the *least squares* estimate. In general, E = −log l.
- **Linear regression:**
  - two normal equations, Σrᵗ = N w₀ + w₁ Σxᵗ and Σrᵗxᵗ = w₀ Σxᵗ + w₁ Σ(xᵗ)²;
  - A w = y, w = A⁻¹y.
- **Polynomial regression:** still linear in the weights. D is the matrix of powers, and **w = (DᵀD)⁻¹Dᵀr**.
- **Fit measures:** E_RSE = Σ(rᵗ − g)² / Σ(rᵗ − r̄)², and R² = 1 − E_RSE. Near 1 means x helps; near 0 means you might as well predict the average.

### S3. The bias/variance dilemma (§ 4.7)
- **Expected error at x:**
  - E[(r − g(x))² | x] = E[(r − E[r|x])² | x] + (E[r|x] − g(x))², that is, noise σ² (irreducible) + squared error.
  - Averaging over datasets splits the second term into **bias² + variance**.
- **The experiment** (re-run here):
  - f(x) = 2 sin(1.5x) with N(0, 1) noise; datasets of 20 points; polynomials of order 1, 3 and 5.
  - Estimated bias² = (1/N)Σ[ḡ(xᵗ) − f(xᵗ)]², and variance = (1/NM) Σₜ Σᵢ [gᵢ(xᵗ) − ḡ(xᵗ)]².
  - In one run of 100 datasets: order 1 has bias² ≈ 1.66 and variance ≈ 0.28; order 3 has 0.23 and 0.49; order 5 has 0.02 and ≈ 3.1.
  - Order 3 had the lowest error in 16 of 20 repeated runs, consistent with the source.
- ⏸ **Pause 2:** of orders 1, 3 and 5, which has the smallest bias, which the smallest variance, and which the smallest error? Answer: 5, 1 and 3.
- **Underfitting:** bias, the model class can't hold f. **Overfitting:** variance, the model learns the noise.
  - The right inductive bias keeps bias small; more data keeps variance small.
  - Averaging many low-bias, high-variance models also works; this is just named.
  - The constant g = 2 has zero variance and high bias.

### S4. Choosing complexity (§ 4.8)
- **Cross-validation:**
  - Train on one half and test on the other.
  - Training error keeps falling, while validation error falls and then flattens or rises. The elbow is at order 3 (50/50 split, re-run).
  - Validation error never reaches zero, because it includes the noise σ².
- **Regularization:**
  - E′ = error on data + λ · model complexity.
  - Coefficients balloon as the order rises (the source's fits of order 1–4 reach |w| ≈ 6). A penalty λΣwᵢ² shrinks them; λ is tuned by cross-validation.
- ⏸ **Pause 3:** what happens as λ grows very large? Answer: the weights are forced toward 0, giving a flat fit: low variance, high bias.
- **Estimate the optimism instead:**
  - AIC/BIC add an estimate of the training-to-test gap to the training error. It grows with the number of parameters d (here k + 1) and with σ², and shrinks with N.
  - SRM picks the simplest model, from a nested family, that fits well.
  - MDL picks the shortest description of model plus data (Kolmogorov complexity).
- **Bayesian model selection:**
  - log p(model|data) = log p(data|model) + log p(model) − c, the same shape as E′.
  - A prior w ~ N(0, 1/λ) gives Σ(rᵗ − g)² + λΣw², with the correction below.
  - With an Occam prior, Bayes, regularization, SRM and MDL agree. Cross-validation assumes no prior, so it is best when validation data are plentiful.
- **Classification aside:** with 0/1 loss there is no clean bias + variance split. A true posterior of 0.7 estimated as 0.8 costs nothing; only crossing 0.5 does.

### S5. Outro
- The cold-open question answered: the line underfits, the order-8 polynomial overfits, and validation picks the middle.
- Takeaway: *fit just enough to capture f, not the noise.*

---

## Corrections and clarifications to the source
1. **Ridge from a Gaussian prior (eq. 4.40).** With noise N(0, σ²) and prior w ~ N(0, 1/λ), the negative log posterior is (1/(2σ²))Σ(rᵗ−g)² + (λ/2)Σwᵢ², which is the same as minimising Σ(rᵗ−g)² + **λσ²**Σwᵢ². The source's form holds when σ² = 1, or when λ is read as absorbing σ². The video says "λ, scaled by the noise variance".
2. **AIC's optimism term grows with the number of parameters d**, not "the number of inputs". The source itself sets d = k + 1 for a polynomial of order k. The video says "parameters".
3. **"The best estimate of a random variable is its mean"** holds under squared error, which is what eq. 4.17 shows. Under absolute error it would be the median. The video says "best in squared error".
4. **Consistency.** The source glosses "consistent" as Var(m) → 0. Consistency means converging to the true value. For an unbiased estimator, shrinking variance is enough, which is the case for m. The video says it that way.
5. *Not a correction, checked:*
   - 1.64σ₀ = 2 gives σ₀ ≈ 1.22 (1.645 would give 1.216).
   - E[s²] = ((N−1)/N)σ² and the decomposition 4.11 are correct.
   - Fig 4.8's coefficients read highest power first.
   - The bias/variance and validation curves reproduce in simulation.

## Open decisions
- **Titles:** alternatives for Part 1 are *Most Likely* and *Counts, Means and Spreads*; for Part 2, *Not Too Simple* and *Fit Just Enough*.
- **Part 2's optimism frame:** whether to keep AIC/BIC/SRM/MDL as one frame or cut it to a sentence.
- **Part 1's Monte Carlo line:** whether to keep it.

## Production status
- **Part 1 · *As Likely as Possible*:** 25 frames, storyboard and voiced deck published, 14:23. Three pause beats.
- **Part 2 · *Just Wiggly Enough*:** 26 frames, storyboard and voiced deck published, 14:58. Three pause beats.
- **Data behind Part 2's plots:** numpy, with f(x) = 2 sin(1.5x) plus N(0, 1) noise and samples of 20.
  - The bias² / variance / error bars use 100 samples per order.
  - The validation curve uses 50 training and 50 validation points.
  - The ridge curves are order 5 with λ = 0, 1 and 1000.
  - The coefficient bars (0.08, 0.67, 3.47, 6.05) are the source's least-squares fits of orders 1–4.
