# Just Wiggly Enough
### Classifying with one bell per class, least squares as maximum likelihood, the trade between bias and variance, and four ways to choose how flexible a model should be
*A remake outline for Chapter 4, "Parametric Methods", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), §§ 4.5–4.9 (parametric classification, regression, tuning model complexity, model selection procedures, and the 0/1-loss note), PDF pp. 115–133 (`material/intro-ML.pdf`). The old-format outline is `products/parametric-methods/OUTLINE.md`, Part 2; the plots come from the numpy runs stored in `part2/storyboard/frames.js` (SIM block), and every number below was re-checked by script (Appendix A).*

A rendered video (Remotion, 1920×1080) that reuses the recorded voiceover in `part2/deck/audio` (Clyde, `eleven_v4`, 26 files `F01.mp3` … `F26.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, a chapter, section, figure, equation or exercise, on screen or in the voice, and it assumes no other video. Section tags like *[§4.6]* are production notes only. Three recorded lines lean on an earlier derivation (F05, F15, F16); they are left as recorded and listed in Appendix D, and the screen states the fact they lean on instead of pointing anywhere.
- **No people** beyond what the recorded voice already names (Bayes, in "Bayes' rule"; Akaike, in "the Akaike information criterion"). The screen writes *Bayes' rule* and *AIC / BIC*. Nothing drawn is a person: car buyers are dots and tags, jackets hang on hangers, the iron is pushed by no hand.
- **Forward references are dropped** on screen. The source points ahead to discriminant-based methods, ensembles and later chapters; the voice names "discriminant-based methods" (F09) and "averaging many flexible models" (F19) in a clause, and the screen gives each one caption and promises nothing.
- **Every number and plot is computed,** as the old outline says: the bias/variance experiment, the validation curve and the ridge fits are the numpy runs stored in `frames.js`, labelled *one simulation*; the classifier numbers are derived (Appendix A). Values made up only to show a shape are labelled *for example*.
- **The voiceover is fixed.** Same 26 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s1 (14.48 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "variance" (18.64 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S1.5, S3.4 and S4.3), found by the `<gap 4>` in their recorded voiceover, each with the 4-second countdown ring in the top-right corner. During the 4 s nothing moves except the ring, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: a threshold pin pulled along the tape, a hill flipped into a valley, a curve pressed flat. None is decoration.
  - One moving idea at a time, and it moves only while the narration is on it.
  - No device is used twice in this video, except the four recurring elements below and the callbacks named as callbacks (S5-1 returns to S0-1's cloth, S3-5's jackets and S0-2's order ticket; S4-5 brings back S4-2's penalty formula).
  - Metaphors come from **tailoring: fitting a suit to a body**. A fit is a garment cut to the measurements; a rigid model is a boxy sack, an overfit one is moulded even round the keys in a pocket. Plain diagram motion (points, curves fitting, bars, formulas) needs no metaphor and is used wherever it is clearer.
  - Nothing repeats an earlier signature device: no conveyor, no glow on outliers, no line-to-curve morph (every curve here is drawn fresh, never morphed from another), no stamps as a main idea, no tug-of-war drawing (the voice says "the tug of war" once, in F02; nothing is drawn for it), no scissors, no compass, no ruler.
  - Restraint after `REMOTION_GUIDE.md` §11: every heavy effect runs a few seconds, never a whole scene.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*).
- **Heavy effects** (`@remotion/effects/<name>`), five, each once, for one meaning:
  - `saturation`: terms that are the same for every class lose their colour before they drop out (S1-4);
  - `venetian-blinds`: the design matrix opens one slat per example (S2-4);
  - `linear-gradient`: the relative-error scale, which flips end for end when R² = 1 − E_RSE is taken (S2-5);
  - `wave`: individual fits wobbling round their steady average, the meaning of variance (S3-2);
  - `region-blur`: the validation half the model has not seen, blurred while it trains (S4-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D). Effect parameters are not yet checked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:45 of recorded speech (885.1 s over 26 frames), about **15:02** with ~0.65 s per scene for tails and gaps. 6 sections, 26 slides. |
| **Assumed audience** | Comfortable with algebra, derivatives, sums, logarithms and the idea of a probability density and a bell curve. Has met an estimate as "a number computed from a sample". No statistics course assumed; Bayes' rule for classes and the Gaussian are restated where used. |
| **Thesis** | Estimated distributions do real work. One bell per class, with its mean, spread and share estimated from labelled data, gives a classifier: nearest mean when spreads and priors are equal, two thresholds when spreads differ. A function plus Gaussian noise makes maximum likelihood the same as least squares, which is linear algebra even for polynomials. How flexible a model should be is a trade: rigid models are biased, flexible ones vary with the sample, and the noise is a floor nobody removes. Validation data, a penalty on the weights, an estimate of the optimism, or a prior over models chooses the middle, and with a prior that favours simple models those last three agree. |
| **One-line answer** | Fit just enough to capture the function, and not the noise. |

**Terminology (all already in the recorded voiceover; shown once, when first said):**
- **Prior, likelihood, posterior:** how common a class is; how likely the input is under that class; the probability of the class given the input (Bayes' rule).
- **Discriminant:** a score per class, the log of its density at x plus the log of its prior; the largest score wins.
- **Indicator** rᵢᵗ: 1 if example t belongs to class i, 0 otherwise.
- **Nearest mean / threshold:** with equal spreads and priors, choose the class whose mean is closest; with two classes the switch point is the midpoint.
- **Likelihood-based / discriminant-based:** estimate each density and apply Bayes' rule / estimate the boundary directly (named only).
- **Regression model:** r = f(x) + ε, ε Gaussian with mean 0 and variance σ²; the model g(x | θ).
- **Least squares:** minimising half the sum of squared errors; the **normal equations** are the linear equations it gives.
- **Design matrix** D: one row per example, columns 1, x, x², …, xᵏ.
- **Relative square error** and **coefficient of determination** R² = 1 − E_RSE.
- **Bias, variance, noise:** how far the average fit is from the truth; how much individual fits wobble round that average; the variance of r round its true mean, which no model removes.
- **Underfitting / overfitting:** too rigid to hold the function / so flexible it learns the noise.
- **Validation set, cross-validation, elbow.**
- **Regularization:** a penalty λ times the sum of squared weights added to the error.
- **AIC / BIC** (Akaike and Bayesian information criteria), **SRM** (structural risk minimisation), **MDL** (minimum description length), **Bayesian model selection.**
- **0/1 loss:** an error counts 1 if the decision is wrong, 0 otherwise.

### Notation on screen
- **Classes:** `P(Cᵢ | x) = p(x | Cᵢ) P(Cᵢ) / Σₖ p(x | Cₖ) P(Cₖ)`; `gᵢ(x) = log p(x | Cᵢ) + log P(Cᵢ)`.
- **Gaussian classes:** `gᵢ(x) = −(1/2) log 2π − log σᵢ − (x − μᵢ)² / (2σᵢ²) + log P(Cᵢ)`.
- **Estimates:** `mᵢ = Σₜ xᵗ rᵢᵗ / Σₜ rᵢᵗ`, `sᵢ² = Σₜ (xᵗ − mᵢ)² rᵢᵗ / Σₜ rᵢᵗ`, `P̂(Cᵢ) = Σₜ rᵢᵗ / N`. The hat on P and the bar on r̄ are drawn as SVG marks over the letter, never as Unicode combining characters (they misplace in mono). `ḡ` is the precomposed letter and is safe.
- **Nearest mean:** `gᵢ(x) = −(x − mᵢ)²`; threshold `x* = (m₁ + m₂)/2`; with unequal priors `x* = (m₁ + m₂)/2 + σ² ln(P₁/P₂) / (m₂ − m₁)`.
- **Regression:** `p(r | x) ~ N(g(x | θ), σ²)`; `L(θ | X) = −N log(√(2π) σ) − (1/(2σ²)) Σₜ [rᵗ − g(xᵗ | θ)]²`; `E(θ | X) = (1/2) Σₜ [rᵗ − g(xᵗ | θ)]²`.
- **Line:** `g(x) = w₁x + w₀`; `A w = y`, `A = [N  Σxᵗ ; Σxᵗ  Σ(xᵗ)²]`, `y = [Σrᵗ ; Σrᵗxᵗ]`, `w = A⁻¹ y`.
- **Polynomial:** `g(x) = wₖxᵏ + ⋯ + w₁x + w₀`; `w = (DᵀD)⁻¹ Dᵀ r`.
- **Fit:** `E_RSE = Σₜ [rᵗ − g(xᵗ)]² / Σₜ (rᵗ − r̄)²`, `R² = 1 − E_RSE`. **E_RSE** renders as E with a real subscript RSE (`<tspan>` lowered and smaller), never as Unicode modifier letters.
- **Bias/variance:** `E[(r − g(x))² | x] = E[(r − E[r | x])² | x] + (E[r | x] − g(x))²`; `ḡ(x) = (1/M) Σᵢ gᵢ(x)`; `bias² = (1/N) Σₜ [ḡ(xᵗ) − f(xᵗ)]²`; `variance = (1/(NM)) Σₜ Σᵢ [gᵢ(xᵗ) − ḡ(xᵗ)]²`.
- **Penalty:** `E′ = error on data + λ · model complexity`; `E = Σₜ [rᵗ − g(xᵗ | w)]² + λ Σᵢ wᵢ²`; from the prior, `Σₜ [rᵗ − g(xᵗ | w)]² + λσ² Σᵢ wᵢ²`.
- **Models:** `log p(model | data) = log p(data | model) + log p(model) − c`.
- **Mono rules:** 1/2, never the one-glyph half; ⇒, never the long arrow; real subscripts (`Cᵢ`, `wₖ`, `x₁`) or `<tspan>` subscripts where Unicode has none. Never more than ~4 lines of prose beside a formula or plot; lists build one item at a time.

### Visual language
- **Ground and type,** as the series: near-black ground #16181d, paper-white ink #ebe7e0, dim #8b919c; Figtree for words, JetBrains Mono for numbers and formulas (Noto Sans Math for formula glyphs, as the deck).
- **Colour code** (from the chapter outline, kept):
  - gold #ffbf5e: data and samples, the twenty points;
  - blue #6aa9ff: parameters, estimates and fits;
  - teal #5fd3e0: densities and likelihood curves, the bells standing on the line;
  - lilac #b39dff: prior and posterior;
  - rose #ff6b6b: bias and error;
  - green #5fd99a: answers and takeaways, the chosen fit;
  - slate #9aa3b5: grids, cards and the noise floor.
- **Class colours in S1** stay as the old deck: car 1 blue, car 2 gold, car 3 lilac. In S1 the dots carry their class colour, so gold there means class 2, not "data" (Appendix D).
- **Tailoring as the visual world:** cloth-textured plot grounds (a faint CSS twill, no effect) for the twenty points, chalk-white marks for thresholds, manila tags. The world stays in the props; the maths stays in clean SVG.

### Recurring elements
1. **The twenty points and their wave.** Twenty gold points from f(x) = 2 sin(1.5x) plus N(0, 1) noise (one simulation), on a dark cloth ground with a visible edge where the data stop. They open the video (S0-1), carry the line and polynomial fits (S2-3, S2-4, S2-5) and close it (S5-1). The true wave, drawn gold dashed, appears only from S3-2 on and in the close.
2. **The size tag.** A small manila hang-tag tied to a polynomial fit, reading its order: *order 1*, *order 3*, *order 8*. Used on S0-1, S2-4, S3-3, S3-4, S4-1 and S5-1. It is a label, never the moving idea.
3. **The tailor's tape.** The x-axis of S1's income plots drawn as a cream tape measure with thousand-dollar ticks (and plain units on S1-6). Built in S1-2, used through S1-6.
4. **The countdown ring.** A slate ring, top-right, emptying over 4.0 s with a tick per second, on the three pause beats only.

### Running examples
- **The twenty points** (computed, `SIM.cold`): x in [0.14, 4.74]; least-squares fits of order 1, 3 and 8 (`line`, `p3`, `p8`).
- **Car buyers by income** (the source's example, numbers *for example*): three car models; bells at 35k, 60k and 90k with σ 10k, 14k, 12k and shares 0.5, 0.3, 0.2 (S1-2); a labelled sample of 22 incomes (S1-3); two classes at 30k and 50k with σ 9k (S1-4); the pause's 30k and 50k, σ 10k (S1-5).
- **Narrow and wide classes** (computed): N(0, 1) and N(1, 3²), equal priors, crossings at −1.74 and 1.49 (S1-6).
- **The bias/variance experiment** (one simulation): f(x) = 2 sin(1.5x), N(0, 1) noise, 20 points per sample; five fits per order 1, 3, 5 (S3-3); 100 samples per order for the bars (S3-4).
- **The validation run** (one simulation): 50 training and 50 validation points, orders 1–8 (S4-1).
- **The ridge sample** (one simulation): 20 points, order 5 (S4-2, S4-3).

### Pause beats (4 s countdown ring each)
1. **S1.5, Where do you switch?** The class means are 30k and 50k, with equal variances and equal priors. Where is the threshold? *(40k, the midpoint. After the answer: if class 1 is three times as likely, the threshold moves toward the less likely class's mean. With σ = 10k it lands at 40 + 100 · ln 3 / 20 ≈ 45.5k, from x* = (m₁ + m₂)/2 + σ² ln(P₁/P₂) / (m₂ − m₁).)*
2. **S3.4, Which order wins?** Of orders 1, 3 and 5, which has the smallest bias, which the smallest variance, and which the smallest error? *(5, 1 and 3.)*
3. **S4.3, Turn the penalty up.** What happens as λ grows very large? *(The weights are forced toward 0, giving a flat fit: low variance, high bias.)*

---

## S0. Cold open (~0.8 min) *[set-up for §§ 4.7–4.8, PDF pp. 123–129]*

**S0.1: Which curve would you trust?**
- Twenty measurements: a smooth trend plus noise. We want a curve that predicts new ones.
- A straight line is easy but misses the wave. A polynomial of order eight chases nearly every point, and swings wildly between and beyond them.
- Which to trust with a new point? Neither; the reason is the second half of the video.

*Voiceover (recorded, F01, 27.8 s; cues s1 7.52 · s2 11.92):*
> Here are twenty measurements: some smooth trend, plus noise. You want a curve that predicts new measurements. {s1} A straight line is easy, but it clearly misses the wave in the data. {s2} A polynomial of order eight chases nearly every point. It looks wonderful on these twenty, and it swings wildly between and beyond them. Which would you trust with a new point? Neither, it turns out, and the reason is the second half of this video.

*Animation, slide S0-1 · Which curve would you trust?*
- **The twenty points** (recurring element 1) on a dark cloth ground whose edge is the data's range. On "twenty" (0.48 s) they are chalked on left to right, each with a tiny puff of chalk dust; on "noise" (3.76 s) each point twitches once, a short vertical jitter, and settles. Caption *one simulation*.
- s1 (7.52 s): the blue least-squares line draws across with `evolvePath`, its size tag *order 1* (recurring element 2) swinging from the right end. On "misses" (9.92 s) three thin rose ticks drop from the line to the crest near x = 0.7 and the trough near x = 3.
- s2 (11.92 s): the rose order-8 fit draws on; on "chases" (13.76 s) each point it passes within reach blinks once as the pen goes by. Tag *order 8*.
- **The device: a curve running off the cloth.** On "swings" (18.16 s) the camera eases back a little to show bare ground past both edges of the cloth; on "beyond" (19.92 s) the order-8 curve continues off the cloth, computed, plunging to −4.2 at x = 5.2 and leaping to 7.6 at x = −0.2 (clipped at the frame), labelled *beyond the data*.
- On "Which" (21.04 s) a hollow white point marked *a new point?* (*illustration*) sits at x = 4.0; on "Neither" (23.56 s) both curves dim to a third, leaving the points and the question.

**S0.2: Title: Just Wiggly Enough**
- Putting estimated distributions to work.
- Four stops: classifying with one bell curve per class; regression, and why least squares falls out of a probability model; bias against variance; practical ways to choose how complex a model should be.

*Voiceover (recorded, F02, 20.4 s; cue s1 3.88):*
> This is about putting estimated distributions to work. {s1} Four stops. Classifying, with one bell curve per class. Regression, and why least squares falls out of a probability model. The tug of war between bias and variance. And finally, practical ways to choose how complex a model should be.

*Animation, slide S0-2 · Title: Just Wiggly Enough*
- **The device: a tailor's order ticket.** A cream ticket with a perforated stub slides up from the bottom edge; the title *Just Wiggly Enough* is printed at its head. On "estimated" (1.12 s) the subtitle sets under it: *putting estimated distributions to work*.
- s1 (3.88 s): four ruled lines on the ticket fill in, chalk-hand, each as it is named: on "Classifying" (5.04 s) *1 · classify: one bell per class*; on "Regression" (8.32 s) *2 · regression: least squares*; on "tug" (13.04 s) *3 · bias against variance*; on "practical" (17.04 s) *4 · choosing complexity*.
- On "complex" (18.64 s) the stub tears along its perforation and drops away: the ticket is issued. Nothing else moves.

---

## S1. Parametric classification (~3.7 min) *[§4.5, PDF pp. 115–119]*

**S1.1: From densities to decisions**
- Bayes' rule: the probability of class i given x is how likely x is under the class, times how common the class is, divided by the same sum for every class:
  ```
  P(Cᵢ | x) = p(x | Cᵢ) P(Cᵢ) / Σₖ p(x | Cₖ) P(Cₖ)
  ```
- The denominator is shared and log never changes which is bigger, so score each class with a discriminant and choose the largest: `gᵢ(x) = log p(x | Cᵢ) + log P(Cᵢ)`.

*Voiceover (recorded, F03, 28.1 s; cue s1 14.48):*
> Start with classification. Given an input x, Bayes' rule gives the probability of each class: how likely x is under that class, times how common the class is, divided by the same sum for every class. {s1} Since that denominator is shared, and log never changes which is bigger, we can score each class with a discriminant: the log of its density at x, plus the log of its prior. Choose the class with the largest score.

*Animation, slide S1-1 · From densities to decisions*
- The posterior builds piece by piece as it is read: on "likely" (7.28 s) `p(x | Cᵢ)` in teal; on "common" (10.24 s) `P(Cᵢ)` in lilac beside it; on "divided" (11.52 s) the fraction bar and the slate denominator `Σₖ p(x | Cₖ) P(Cₖ)`.
- To the right, three bars for one x, the numerators of classes 1–3, heights 0.012, 0.020 and 0.006 (*for example*), each with a small rank chip above: 2, 1, 3.
- s1 (14.48 s): on "denominator" (14.96 s) one copy of the denominator slides under all three bars at once and then fades: dividing by the same number changes no ranking.
- **The device: an order-preserving squeeze.** On "log" (16.72 s) the three bars are squeezed onto a log scale: their heights become −4.42, −3.91 and −5.12, drawn on a new shifted axis, but the rank chips 2, 1, 3 do not move. Caption *log keeps the order*.
- On "discriminant" (20.64 s) the green box `gᵢ(x) = log p(x | Cᵢ) + log P(Cᵢ)` sets; on "largest" (26.80 s) the tallest bar's label lights green, *choose C₂*.

**S1.2: One bell per class**
- An example: a car company sells three models, and pretend yearly income is the only thing that predicts which one a customer buys. Each class's prior is its share of customers.
- Within each class, income follows a bell curve with its own mean and variance. Plugging the Gaussian into the discriminant:
  ```
  gᵢ(x) = −(1/2) log 2π − log σᵢ − (x − μᵢ)² / (2σᵢ²) + log P(Cᵢ)
  ```

*Voiceover (recorded, F04, 34.0 s; cue s1 19.84):*
> An example. A car company sells three models, and pretend the only thing that predicts which one a customer buys is their yearly income. The prior of each class is the share of customers who buy that car. And within each class, assume income follows a bell curve, with its own mean and variance. {s1} Plug the Gaussian into the discriminant, and the score for class i becomes: a constant, minus log sigma i, minus the squared distance from that class's mean scaled by its variance, plus the log prior.

*Animation, slide S1-2 · One bell per class*
- On "car" (1.52 s) three small car silhouettes park at the left in blue, gold and lilac, *car 1*, *car 2*, *car 3*. On "income" (8.32 s) **the tailor's tape** (recurring element 3) unrolls left to right as the income axis, 0 to 120k.
- On "share" (11.36 s) a share strip above the tape fills in three segments, 50 %, 30 % and 20 % (*for example*).
- **The device: bells grown to their share.** On "bell" (16.68 s) three teal-outlined bells rise from the tape at 35k, 60k and 90k (σ 10k, 14k, 12k), each one's fill taking its car's colour; each stops at a height scaled by its share, a thin line from its strip segment to its peak showing where the height came from.
- s1 (19.84 s): the score builds at the right, term by term, each term pointing back at a feature of the gold bell: on "constant" (24.72 s) `−(1/2) log 2π`, slate, pointing at nothing; on "log" (26.16 s) `− log σᵢ`, with a width bracket flashing on the bell; on "squared" (28.24 s) `− (x − μᵢ)² / (2σᵢ²)`, with a chalk mark at x = 50k on the tape and a distance arrow to the mean at 60k; on "plus" (32.32 s) `+ log P(Cᵢ)`, with the bell's share line.

**S1.3: Estimate each class from labelled data**
- We don't know the means, variances or priors; we have a labelled sample: incomes, each tagged with the car bought. The indicator rᵢᵗ is 1 if example t is in class i, 0 otherwise.
- Each class's estimates: its mean, the average over its own examples; its variance, the average squared distance from that mean over its own examples; its prior, its fraction of the sample.
  ```
  mᵢ = Σₜ xᵗ rᵢᵗ / Σₜ rᵢᵗ    sᵢ² = Σₜ (xᵗ − mᵢ)² rᵢᵗ / Σₜ rᵢᵗ    P̂(Cᵢ) = Σₜ rᵢᵗ / N
  ```
- Plug these in for the true values: a working classifier.

*Voiceover (recorded, F05, 38.4 s; cues s1 18.00 · s2 34.64):*
> In practice we don't know those means, variances, or priors. We have a labelled sample: incomes, each tagged with the car bought. Use an indicator, r, for each class and example: one if example t belongs to class i, and zero otherwise. {s1} Then each class gets the estimates we already know. Its mean is the average income over its own examples. Its variance is the average squared distance from that mean, again over its own examples. And its prior is simply the fraction of the sample in that class. {s2} Plug these in for the true values, and you have a working classifier.

*Animation, slide S1-3 · Estimate each class from labelled data*
- On "labelled" (4.96 s) 22 incomes drop onto the tape as dots (*for example*); on "tagged" (7.44 s) each dot sprouts a small hang tag in its car's colour.
- On "indicator" (9.68 s) a three-row grid of cells opens beside the first six examples, rows `r₁ᵗ`, `r₂ᵗ`, `r₃ᵗ`: on "one" (13.04 s) each column's matching cell lights 1; on "zero" (16.32 s) the rest fill 0.
- **The device: three clothes rails.** s1 (18.00 s): three rails, one per car, slide in above the tape; the tagged dots lift off the tape and hang on their own rail by their tags, keeping their income positions. On "mean" (21.52 s) a chalk triangle settles under each rail at its average: 34.9k, 59.7k, 92.4k. On "variance" (25.12 s) a bracket of ± one spread opens round each: s = 7.3k, 7.0k, 8.6k. On "fraction" (32.16 s) each rail's count becomes a share: 10/22 = 0.45, 7/22 = 0.32, 5/22 = 0.23.
- s2 (34.64 s): the three estimates of each rail fly into the score from S1-2, replacing μᵢ, σᵢ and P(Cᵢ) (the hat drawn on P); on "classifier" (37.44 s) three bells built from these estimates rise on the tape.

**S1.4: Same spread: nearest mean**
- With equal priors and equal variances, the constant, log σ and log prior are the same for every class and drop out (so does the shared scale 1/(2σ²), which cannot change the winner). What is left: `gᵢ(x) = −(x − mᵢ)²`. Assign x to the class with the nearest mean.
- With two classes the threshold is the midpoint between the means, `x* = (m₁ + m₂)/2`, exactly where their posteriors cross.

*Voiceover (recorded, F06, 25.7 s; cue s1 18.24):*
> Suppose the priors are equal, and so are the variances. Then the constant, the log sigma, and the log prior are the same for every class, and drop out. What's left is minus the squared distance from each class mean. So you just assign x to the class with the nearest mean. {s1} With two classes the decision threshold is the midpoint between the two means, which is exactly where their posteriors cross.

*Animation, slide S1-4 · Same spread: nearest mean*
- On "equal" (1.28 s) two bells of equal width and height stand on the tape at 30k (blue) and 50k (gold), σ 9k. Under them, the full score written twice, once per class, in colour.
- **`saturation`, the video's only use.** On "same" (7.68 s) the terms equal in both rows (`−(1/2) log 2π`, `− log σ`, `+ log P(Cᵢ)` and the factor `1/(2σ²)`) lose their colour to grey over about 1.5 s, while the terms that differ by class keep theirs: colour is what tells the classes apart. On "drop" (9.16 s) the grey terms fall out of both rows and the effect ends.
- On "left" (10.56 s) the two rows close up to `g₁(x) = −(x − m₁)²` and `g₂(x) = −(x − m₂)²`.
- On "nearest" (16.96 s) a chalk mark at x = 37k sends two arms to the means; the shorter arm (7k) turns blue and the mark takes class 1's colour.
- s1 (18.24 s): the posterior plot slides in below; on "midpoint" (20.88 s) a green dashed threshold drops at 40k; on "cross" (24.96 s) a green dot lands where the two posterior curves cross, on the threshold.

**S1.5: Pause: where do you switch?**
- Two classes with mean incomes 30k and 50k, equal variances, equal priors. Where is the threshold?
- *Pause beat 1, 4 s.*
- *After the pause:* 40k, halfway. Make class 1 three times as common, with σ = 10k: the threshold slides toward the rarer class's mean by σ² ln(P₁/P₂) / (m₂ − m₁) = 100 · ln 3 / 20 ≈ 5.5k, to about 45.5k.

*Voiceover (recorded, F07, 37.4 s; cue s1 12.98; pause 8.99–12.98 s):*
> Two classes, with mean incomes of thirty thousand and fifty thousand, equal variances, and equal priors. Where's the threshold? `<gap 4>` {s1} Forty thousand, halfway. Now make class one three times as common as class two, with a standard deviation of ten thousand. The threshold slides toward the mean of the rarer class, by sigma squared times the log of the prior ratio, over the gap between the means. Here that's about five and a half thousand, so the switch moves to roughly forty five and a half.

*Animation, slide S1-5 · Pause: where do you switch?*
- The question card sets at the top left. On "thirty" (2.32 s) a blue dot lands on the tape at 30k; on "fifty" (3.60 s) a gold dot at 50k. On "threshold" (8.16 s) a tailor's pin with a grey head hovers above the tape between them, with a "?" beside it.
- **Pause:** the countdown ring (recurring element 4) empties over 4.0 s in the top-right corner; nothing else moves.
- **The device: a pin pulled along the tape.** s1 (12.98 s): the pin drops into the tape at 40k and its head turns green; on "halfway" (14.30 s) two equal chalk brackets read 10k and 10k.
- On "three" (17.02 s) two bells of σ 10k rise on the dots, class 1's three times as tall as class 2's. On "slides" (23.14 s) the pin is pulled out and pushed back in further right, at 45.5k, a chalk dash left behind at 40k; an arrow under the tape reads *toward the rarer class*.
- On "sigma" (26.26 s) the formula `x* = (m₁ + m₂)/2 + σ² ln(P₁/P₂) / (m₂ − m₁)` builds under the tape; on "five" (32.58 s) the bracket from 40k to the pin reads `100 · ln 3 / 20 ≈ 5.5k`; on "forty" (36.02 s) the pin's flag reads *≈ 45.5k*.

**S1.6: Different spreads: two thresholds**
- If the variances differ, the squared terms no longer cancel: the score is quadratic in x, so there can be two thresholds.
- One class narrow, one wide. Far out on either side only the wide class could plausibly have produced x, so it wins both flanks; the narrow class owns a band in the middle. Here the crossings are at about −1.74 and +1.49 (the voice rounds to −1.7 and +1.5).

*Voiceover (recorded, F08, 28.2 s; cue s1 8.72):*
> If the variances differ, the squared terms no longer cancel. The score is quadratic in x, so there can be two thresholds. {s1} Here one class is narrow and the other is wide. Far out on either side, only the wide class could plausibly have produced x, so it wins on both flanks, and the narrow class owns a band in the middle. With these numbers the two crossings are at about minus one point seven and plus one point five.

*Animation, slide S1-6 · Different spreads: two thresholds*
- On "quadratic" (4.96 s) the difference of the two scores, `g₁(x) − g₂(x)`, draws as a downward parabola over the tape; on "two" (7.16 s) its two zero crossings tick (the same −1.74 and 1.49, computed).
- s1 (8.72 s): the parabola fades. On "narrow" (10.00 s) a narrow blue bell, N(0, 1), stands on the tape (plain units, −8 to 9); on "wide" (11.36 s) a wide gold bell, N(1, 3²), stands over it.
- **The device: the tape painted by the winner, from the flanks inward.** On "Far" (12.40 s) gold paint runs along the tape from both outer ends toward the centre and stops at the two crossings; on "middle" (21.28 s) the band between them fills blue.
- On "minus" (24.88 s) the left boundary is labelled *≈ −1.74*; on "plus" (26.80 s) the right one *≈ 1.49*.

**S1.7: Check the shape first**
- All this assumes each class really is bell-shaped; if not, the thresholds come out wrong. In one dimension, plot a histogram and look for one roughly symmetric hump.
- A class with two humps, fitted with a single bell, puts its mass right in the valley.
- This is the likelihood-based approach: estimate each density, then apply Bayes' rule. Discriminant-based methods skip the densities and estimate the boundary directly.

*Voiceover (recorded, F09, 33.0 s; cue s1 20.96):*
> One caution. All of this assumes each class really is bell-shaped. If it isn't, the thresholds come out wrong. With one-dimensional data, the easiest check is to plot a histogram and look: one hump, roughly symmetric. A class with two humps, fitted with a single bell, puts its mass right in the valley. {s1} This style is called likelihood-based: estimate each density, then apply Bayes' rule. The alternative, discriminant-based methods, skip the densities and estimate the boundary directly.

*Animation, slide S1-7 · Check the shape first*
- On "histogram" (11.64 s) a histogram's bars rise from a baseline, one hump (*for example*); on "symmetric" (14.48 s) a dashed centre line drops through it.
- On "two" (16.32 s) a second histogram rises beside it with two humps, at −2 and +2 (*for example*).
- **The device: a one-size garment draped on the wrong form.** On "fitted" (17.08 s) a rose bell, the single Gaussian fitted to that class (mean 0, s ≈ 2.12), is lowered onto the two-humped histogram from above like a garment onto a dress form, and settles. On "valley" (20.00 s) the bell's peak sits over the empty valley; the valley under it tints rose, captioned *mass where there is no data*.
- s1 (20.96 s): two small cards slide up. On "likelihood-based" (22.16 s) card 1: *density per class → Bayes' rule*, with two mini bells. On "discriminant-based" (28.12 s) card 2 appears with the same two mini bells; on "boundary" (31.68 s) the bells in card 2 fade and only a single boundary line stays: *the boundary, directly*.

---

## S2. Regression (~2.7 min) *[§4.6, PDF pp. 119–123]*

**S2.1: A function plus noise**
- The output r is an unknown function of the input plus noise, assumed Gaussian with mean 0 and constant variance σ²: `r = f(x) + ε`, `ε ~ N(0, σ²)`.
- Replace f by our model g with parameters θ. Then at every x the output is drawn from a bell centred on the prediction: `p(r | x) ~ N(g(x | θ), σ²)`.

*Voiceover (recorded, F10, 27.2 s; cue s1 17.60):*
> Now regression. The output r is some unknown function of the input, plus random noise. Assume the noise is Gaussian with mean zero and a constant variance sigma squared. Replace the unknown function by our model g, with parameters theta. {s1} Then at every x, the output is drawn from a bell centred on the model's prediction. Picture a small Gaussian standing on the line at each x.

*Animation, slide S2-1 · A function plus noise*
- On "output" (1.84 s) `r = f(x) + ε` sets; on "unknown" (3.52 s) a grey dashed curve marked *f, unknown* fades in on an empty plot; on "Gaussian" (8.24 s) a small slate bell `N(0, σ²)` sits beside ε.
- On "Replace" (12.80 s) the dashed f fades and a blue line `g(x | θ)` takes its place; on "parameters" (16.00 s) `θ = (w₀, w₁)` labels it (*for example*: a line).
- **The device: bells standing up on the line.** s1 (17.60 s): on "every" (18.32 s) teal bells lying flat along the line at seven x positions stand up one after another, each hinging on its point of the line (CSS 3D) until its profile spreads sideways along r, centred on g(x).
- On "drawn" (20.04 s) one gold point drops out of each standing bell, landing at its r. On "Picture" (23.36 s) the formula `p(r | x) ~ N(g(x | θ), σ²)` sets under the plot.

**S2.2: Maximum likelihood is least squares**
- The log likelihood of the training pairs: the input density's part doesn't involve the model, so drop it. What remains:
  ```
  L(θ | X) = −N log(√(2π) σ) − (1/(2σ²)) Σₜ [rᵗ − g(xᵗ | θ)]²
  ```
- The first term doesn't depend on θ and the factor 1/σ² doesn't move the maximum, so maximising L is minimising `E(θ | X) = (1/2) Σₜ [rᵗ − g(xᵗ | θ)]²`: least squares.
- In general, when a likelihood is built from exponentials, minimise an error defined as minus its log.

*Voiceover (recorded, F11, 39.9 s; cues s1 18.56 · s2 31.04):*
> Write the log likelihood of the training pairs. The part from the input density doesn't involve our model, so drop it. What remains is minus N log of root two pi sigma, minus one over two sigma squared, times the sum of squared differences between each target and the prediction. {s1} The first term doesn't depend on theta, and the factor one over sigma squared doesn't change where the maximum is. So maximising the likelihood is the same as minimising half the sum of squared errors. {s2} That's least squares. Whenever a likelihood is built from exponentials, it's common to minimise an error defined as minus its log instead.

*Animation, slide S2-2 · Maximum likelihood is least squares*
- On "likelihood" (0.72 s) `log l(θ | X) = Σₜ log p(rᵗ | xᵗ) + Σₜ log p(xᵗ)` sets; on "input" (3.68 s) the second sum turns slate; on "drop" (6.40 s) it slides off the line.
- On "remains" (7.52 s) the remaining formula writes out; on "sum" (14.56 s) the bracket `Σₜ [rᵗ − g(xᵗ | θ)]²` underlines in rose.
- s1 (18.56 s): a small double arrow under θ nudges θ left and right on "depend" (19.68 s); two live readouts above the terms update with it: the first term's stays fixed, the sum's flickers. The fixed term greys and lifts out.
- **The device: a hill flipped into a valley, its peak held.** On "factor" (21.20 s) a teal hill, L against θ (*for example*), draws beside the formula with a dashed line at its peak. On "change" (23.72 s) the hill is stretched and squashed vertically as the factor changes; the dashed line does not move. On "minimising" (28.16 s) the hill turns over on its horizontal axis into a rose valley, `E(θ)`, its lowest point on the same dashed line.
- s2 (31.04 s): on "least" (31.52 s) the green box `E(θ | X) = (1/2) Σₜ [rᵗ − g(xᵗ | θ)]²` sets, *least squares*; on "minus" (38.16 s) a caption under it: `E = −log l`.

**S2.3: A straight line**
- The simplest model: `g(x) = w₁x + w₀`. Differentiate the squared error with respect to each weight and set it to zero: two linear equations in two unknowns,
  ```
  Σₜ rᵗ    = N w₀ + w₁ Σₜ xᵗ
  Σₜ rᵗxᵗ  = w₀ Σₜ xᵗ + w₁ Σₜ (xᵗ)²
  ```
- Stacked: `A w = y`, with A holding N and the sums of x and x², y the sums of r and rx; `w = A⁻¹ y`.

*Voiceover (recorded, F12, 30.8 s; cues s1 6.48 · s2 14.48):*
> Take the simplest model, a straight line: w one times x, plus w zero. {s1} Differentiate the squared error with respect to each weight and set it to zero. You get two linear equations in two unknowns. {s2} Stack them as a matrix A times the weight vector w equals a vector y. A holds N and the sums of x and x squared; y holds the sums of r and of r times x. Then w is A inverse times y.

*Animation, slide S2-3 · A straight line*
- On "line" (2.16 s) the twenty points (recurring element 1) return small at the left and `g(x) = w₁x + w₀` sets above them; w₁ and w₀ are blank boxes.
- s1 (6.48 s): `∂E/∂w₀ = 0` and `∂E/∂w₁ = 0` write out; on "two" (11.60 s) they resolve into the two normal equations.
- **The device: coefficients flying into a matrix.** s2 (14.48 s): on "matrix" (15.12 s) an empty 2 × 2 grid A, a column w and a column y open to the right. On "holds" (20.40 s) the coefficients lift out of the equations one by one and fly into A's cells: `N`, `Σxᵗ`, `Σxᵗ`, `Σ(xᵗ)²`, reading 20, 46.99, 46.99, 151.32 for the twenty points. On "y" (23.84 s) `Σrᵗ` and `Σrᵗxᵗ` fly into y: −7.95 and −27.01.
- On "inverse" (29.12 s) A crosses the equals sign and becomes A⁻¹ on the right: `w = A⁻¹ y`; the blank boxes fill, w₀ = 0.08, w₁ = −0.20, and the blue line draws through the points.

**S2.4: Polynomials are still linear**
- A polynomial of order k is curved in x but linear in the weights, so the derivatives still give k + 1 linear equations in k + 1 unknowns.
- D has one row per example, `[1, xᵗ, (xᵗ)², …, (xᵗ)ᵏ]`; the targets go in a column r.
- The matrix of sums is DᵀD, the right-hand side Dᵀr, and the least-squares weights are `w = (DᵀD)⁻¹ Dᵀ r`.

*Voiceover (recorded, F13, 35.8 s; cues s1 13.68 · s2 23.44):*
> The same trick handles polynomials of any order k. The model is curved in x, but it's still linear in the weights, so the derivatives still give k plus one linear equations in k plus one unknowns. {s1} Build a matrix D with one row per example: one, x, x squared, up to x to the k. Put the targets in a column r. {s2} Then the matrix of sums is D transpose D, the right-hand side is D transpose r, and the least squares weights are the inverse of D transpose D, times D transpose r.

*Animation, slide S2-4 · Polynomials are still linear*
- On "polynomials" (1.20 s) `g(x) = wₖxᵏ + ⋯ + w₂x² + w₁x + w₀` sets; on "curved" (4.60 s) the order-3 fit draws through the twenty points, size tag *order 3*.
- On "linear" (6.40 s) the curve is shown as its weighted pieces stacked beneath it, `w₀·1`, `w₁x`, `w₂x²`, `w₃x³`, each a thin curve; the `w₂` box doubles and only its piece doubles in height, then both return: each weight scales its own piece. On "k" (9.52 s) a badge reads `k + 1 equations, k + 1 unknowns`.
- **`venetian-blinds`, the video's only use.** s1 (13.68 s): on "matrix" (14.24 s) D appears as a closed blind, one slat per example; the slats turn open top to bottom over about 2.5 s, each showing its row `[1, xᵗ, (xᵗ)², (xᵗ)³]` while its point on the plot ticks. The effect is over by about 16.8 s.
- Then the column heads set as they are said: on "one" (17.12 s) `1`, on "x" (17.84 s) `x`, on "squared" (18.68 s) `x²`, on "k" (20.24 s) `… xᵏ`. On "column" (22.08 s) the gold column r slides in beside D.
- s2 (23.44 s): on "transpose" (25.60 s) `DᵀD` sets as the matrix of sums; on "right-hand" (27.20 s) `Dᵀr`; on "inverse" (32.20 s) the green box `w = (DᵀD)⁻¹ Dᵀ r`.

**S2.5: How good is the fit?**
- Compare with the laziest predictor, always guessing the average r̄ and ignoring x. The relative square error divides the model's squared error by that average's:
  ```
  E_RSE = Σₜ [rᵗ − g(xᵗ)]² / Σₜ (rᵗ − r̄)²
  ```
- Near 1, the model is no better than the average; near 0, x helps a lot. `R² = 1 − E_RSE`, the coefficient of determination, should be close to 1 for a useful regression.

*Voiceover (recorded, F14, 29.7 s; cue s1 20.88):*
> How do you tell whether the fit is any good? Compare it with the laziest predictor: always guess the average r, ignoring x. The relative square error divides the model's squared error by the squared error of that average. Near one, the model is no better than the average. Near zero, x helps a lot. {s1} One minus that ratio is the coefficient of determination, R squared. For a regression to be useful, R squared should be close to one.

*Animation, slide S2-5 · How good is the fit?*
- On "laziest" (3.60 s) a flat grey line at r̄ = −0.40 lies across the twenty points: *always guess the average*.
- **The device: errors cut from a bolt of cloth.** On "divides" (10.32 s) the average's total squared error unrolls from a bolt as a long strip, Σ(rᵗ − r̄)² = 35.8; the model's error is cut as a second strip under it. On "Near" (14.80 s) the straight line's strip, 34.1, runs almost the whole length: ratio 0.95. On "Near" (18.08 s) the order-3 fit's strip, 14.1, is cut beside it: ratio 0.39.
- **`linear-gradient`, the video's only use.** Under the strips, a 0-to-1 scale filled with a linear gradient, rose at 1 (*no better than the average*) to green at 0 (*x helps*), with markers at 0.95 and 0.39.
- s1 (20.88 s): on "minus" (21.12 s) the gradient's angle turns through 180° over about 1.5 s, so green is now at 1, and the scale relabels `R² = 1 − E_RSE`; the markers move to 0.05 and 0.61. The effect holds still from there.
- On "close" (28.56 s) a green bracket marks the right end of the scale: *useful*.

---

## S3. Bias against variance (~2.9 min) *[§4.7, PDF pp. 123–126]*

**S3.1: Noise you can never remove**
- How complex should the model be? Fix an input x and take the expected squared error of the prediction g(x). It splits into two parts:
  ```
  E[(r − g(x))² | x] = E[(r − E[r | x])² | x] + (E[r | x] − g(x))²
                          noise σ²                squared error
  ```
- The first is the noise: no model removes it, and it doesn't depend on g or the data. The second, how far g(x) is from the true regression function, is the part we can fight. (The voice calls this "the same argument as for any estimator": the screen states the split itself.)

*Voiceover (recorded, F15, 32.0 s; cue s1 21.28):*
> Now the big question from the start: how complex should the model be? Fix an input x, and look at the expected squared error of a prediction g of x. It splits into two parts, by the same argument as for any estimator. The first is the variance of r around its true mean: the noise, sigma squared. {s1} No model can remove it; it doesn't depend on g or on the data. The second is how far g of x is from the true regression function. That's the part we can fight.

*Animation, slide S3-1 · Noise you can never remove*
- On "Fix" (5.04 s) a single vertical slice is cut through an r-against-x plot at one x, drawn as a pane of glass; behind it, a teal bell standing sideways gives r's spread at that x round E[r | x].
- On "expected" (7.04 s) `E[(r − g(x))² | x]` sets; on "splits" (10.88 s) it splits into its two braces, *noise σ²* in slate and *squared error* in rose.
- On "noise" (19.04 s) the bell's spread is bracketed σ², and a slate slab of that height forms at the bottom of an error column beside the slice.
- **The device: a floor no prediction can push through.** s1 (21.28 s): on "remove" (22.00 s) a blue prediction g(x) steps toward E[r | x] three times (*illustration*); with each step the rose part of the error column shrinks, and at the last step it is nearly gone while the slate slab does not change. On "fight" (31.60 s) the rose part is labelled *the part we can fight*.

**S3.2: Averaged over training sets**
- That second part depends on the training set we happened to get, so average it over all training sets of size N. It splits like the error of any estimator: bias², how far the average model is from the truth, plus variance, how much individual models wobble round that average.
- We can't compute them without the true function, but a simulation can: draw M training sets from a known function, fit each, average the fits:
  ```
  ḡ(x) = (1/M) Σᵢ gᵢ(x)
  bias² = (1/N) Σₜ [ḡ(xᵗ) − f(xᵗ)]²
  variance = (1/(NM)) Σₜ Σᵢ [gᵢ(xᵗ) − ḡ(xᵗ)]²
  ```

*Voiceover (recorded, F16, 34.8 s; cue s1 19.84):*
> That second part depends on which training set you happened to get. So average it over all training sets of size N. It splits exactly like the error of an estimator did: the bias squared, how far the average model is from the truth, plus the variance, how much individual models wobble around that average. {s1} In real life we can't compute these, because we don't know the true function. But in a simulation we can: draw many training sets, say M of them, from a known function, fit a model to each, average the fits, and measure both terms.

*Animation, slide S3-2 · Averaged over training sets*
- **The device: pattern tissues stacked on a light table.** On "training" (1.84 s) five sheets of tailor's tissue paper fan out, each a different 20-point sample with its own order-5 fit in blue (*one simulation*). On "average" (4.40 s) the sheets slide into register on top of one another and turn translucent, so the five fits show through together; the green average ḡ draws over them, and the true wave f (gold dashed) appears under the stack.
- On "bias" (11.28 s) the gap between ḡ and f is shaded rose; on "variance" (15.44 s) the five blue fits brighten.
- **`wave`, the video's only use.** On "wobble" (17.84 s) the layer of individual fits (only that layer) ripples gently for about 2 s, swaying round the steady ḡ and f, and is still again by 20 s.
- s1 (19.84 s): the formulas build to the right: on "M" (28.48 s) a sheet counter reads `M`; on "average" (32.20 s) `ḡ(x) = (1/M) Σᵢ gᵢ(x)` in green; on "both" (33.84 s) the `bias²` line in rose and the `variance` line in blue.

**S3.3: An experiment**
- The true function is 2 sin(1.5x), with Gaussian noise of variance 1, and each training set has twenty points.
- Order 1: five fits to five samples barely differ (low variance) but all miss the wave (high bias). Order 3: the average nearly traces the curve and the fits stay close. Order 5: the average is even closer, but the fits fan out, most at the edges where data are scarce. Small changes in the sample cause big changes in the fit.

*Voiceover (recorded, F17, 39.8 s; cues s1 20.48 · s2 27.20):*
> Here's that simulation. The true function is two sine of one point five x, with Gaussian noise of variance one, and each training set has twenty points. Fit a straight line to five different samples, and the five lines barely differ: low variance. But all of them miss the wave: high bias. {s1} Order three. The average fit nearly traces the true curve, and the individual fits stay close to it. {s2} Order five. The average is even closer to the truth, but the individual fits now fan out, especially at the edges where data are scarce. Small changes in the sample cause big changes in the fit.

*Animation, slide S3-3 · An experiment*
- Three panels side by side, each with a size tag: *order 1*, *order 3*, *order 5*. On "two" (3.12 s) the true wave `2 sin(1.5x)` draws gold dashed in all three; on "twenty" (9.36 s) a rug of twenty short ticks along each panel's floor shows where one sample's x values fall (*one simulation*).
- On "Fit" (10.80 s) panel 1's five lines draw one after another, faint blue, with their average in green; on "miss" (17.84 s) the gaps between the average and the wave's crest and trough shade rose.
- s1 (20.48 s): on "average" (21.92 s) panel 2's average draws, nearly on the wave; its five fits follow on "individual" (25.16 s).
- **The device: spread gauges at the edges, beside the rug.** s2 (27.20 s): panel 3's average draws on "average" (28.72 s); on "fan" (32.52 s) its five fits fan out. On "edges" (34.16 s) a vertical bracket opens at each end and one in the middle: 3.86 wide at x = 0, 1.36 at x = 2.5, 6.09 at x = 5 (for order 1 the same gauges read 1.61, 0.64, 1.92); the rug's sparse ends brighten under the wide brackets.
- On "Small" (36.48 s) two of the five fits are picked out, nearly together in the middle (0.57 apart at x = 2.5); on "big" (38.44 s) the right-hand bracket shows them 6.09 apart at x = 5.

**S3.4: Pause: which order wins?**
- Among orders 1, 3 and 5: which has the smallest bias, which the smallest variance, which the smallest total error?
- *Pause beat 2, 4 s.*
- *After the pause:* averaged over 100 samples per order, order 5 has the smallest bias, order 1 the smallest variance, and order 3, the compromise, the smallest total error. As the order rises, bias falls and variance climbs.

| order | bias² | variance | total |
|---|---|---|---|
| 1 | 1.66 | 0.28 | 1.94 |
| 2 | 1.12 | 0.52 | 1.64 |
| 3 | 0.23 | 0.49 | **0.72** |
| 4 | 0.13 | 1.02 | 1.15 |
| 5 | 0.02 | 3.14 | 3.17 |

*Voiceover (recorded, F18, 32.8 s; cue s1 14.37; pause 10.37–14.37 s):*
> Your turn. Among orders one, three and five, which has the smallest bias, which the smallest variance, and which the smallest total error? `<gap 4>` {s1} Here are the numbers, averaged over a hundred samples for each order. Order five has the smallest bias, order one the smallest variance, and order three, the compromise, has the smallest total error. As the order rises, bias falls and variance climbs.

*Animation, slide S3-4 · Pause: which order wins?*
- On "orders" (1.60 s) three size tags hang in a row, *order 1*, *order 3*, *order 5*. The question's three rows set as asked: on "bias" (5.44 s) *smallest bias?*, on "variance" (7.20 s) *smallest variance?*, on "total" (9.36 s) *smallest total error?*
- **Pause:** the countdown ring empties over 4.0 s in the top-right corner; nothing else moves.
- s1 (14.37 s): on "hundred" (16.53 s) grouped bars rise for orders 1–5, bias² rose and variance blue side by side with a white tick for the total (table above); caption *one simulation, 100 samples per order*.
- On "five" (19.57 s) order 5's bias bar (0.02) is outlined green under the first row; on "one" (22.05 s) order 1's variance bar (0.28) under the second; on "three" (24.77 s) a green ring settles round order 3's total, 0.72, under the third.
- **The device: two trend lines laid across the bar tops.** On "rises" (29.17 s) a rose line joins the tops of the bias bars, falling left to right; on "climbs" (31.81 s) a blue line joins the variance bars, rising, and the point where the two cross, between orders 2 and 3, gets a small dot.

**S3.5: Underfitting and overfitting**
- The bias/variance dilemma isn't special to polynomials. Too rigid to contain the true function: bias, underfitting. So flexible it learns the noise: variance, overfitting. The best complexity balances the two.
- The right kind of model, with the right assumptions built in, keeps bias low; more data constrains the variance, since each fit has more points pinning it down. Averaging many flexible models also cuts variance (named only).

*Voiceover (recorded, F19, 37.3 s; cue s1 19.84):*
> That's the bias variance dilemma, and it isn't special to polynomials. A model too rigid to contain the true function has bias: it underfits. A model so flexible that it also learns the noise has variance: it overfits. The best complexity balances the two. {s1} Two things help. Choosing the right kind of model, with the right assumptions built in, keeps bias low. And more data constrains the variance, since each fit has more points pinning it down. Averaging many flexible, high-variance models is another way to cut variance.

*Animation, slide S3-5 · Underfitting and overfitting*
- On "dilemma" (1.52 s) a schematic over a complexity axis (*illustration*): bias² falling in rose, variance rising in blue, their sum a white U.
- **The device: three jackets on hangers along the complexity axis** (*illustration*). On "rigid" (5.68 s) a boxy, straight-seamed jacket hangs at the left end: *underfits*. On "flexible" (11.28 s) a skin-tight jacket hangs at the right; on "noise" (13.04 s) its cloth sinks round a lump in the pocket, a bunch of keys moulded into the fit: *overfits: it fitted the keys*. On "balances" (17.92 s) a tailored jacket hangs at the U's lowest point, with a green chalk mark: *just enough*.
- s1 (19.84 s): on "right" (21.76 s) the bias curve slides down (*right assumptions*); on "data" (27.12 s) the variance curve sinks (*more data*), and the U's lowest point, with its jacket, slides a little to the right.
- On "Averaging" (32.48 s) a one-line caption sets under the axis: *averaging many flexible models also cuts variance*. Nothing moves with it.

---

## S4. Choosing complexity (~4.0 min) *[§4.8, PDF pp. 126–132; §4.9's 0/1-loss note, PDF pp. 132–133]*

**S4.1: Hold some data back**
- Bias and variance can't be measured without the true function, but total error on unseen data can. Split the data in two; train models of each complexity on one half and test them on the other, the validation set.
- As complexity grows, training error keeps falling; validation error falls, then stops improving, and with noisy data may rise again.
- The elbow is the complexity to pick, here order 3. Validation error never reaches zero: it still contains the noise. This is cross-validation.

| order | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| training error | 2.75 | 2.23 | 1.27 | 1.04 | 0.98 | 0.98 | 0.97 | 0.94 |
| validation error | 2.48 | 2.04 | **0.99** | 0.98 | 0.96 | 0.99 | 0.99 | 1.00 |

*Voiceover (recorded, F20, 37.7 s; cue s1 26.56):*
> In practice you can't measure bias and variance, because you don't know the true function. But you can measure total error on data the model hasn't seen. Split the data in two. Train models of each complexity on one half, and test them on the other, the validation set. As complexity grows, training error keeps falling. Validation error falls, then stops improving, and with noisy data may even rise again. {s1} The elbow is the complexity to pick, here order three. Notice validation error never reaches zero: it still contains the noise. This is cross-validation.

*Animation, slide S4-1 · Hold some data back*
- On "seen" (8.72 s) a cloud of 100 gold points (*one simulation*) sits on a cloth ground. On "Split" (9.68 s) every other point lifts and moves to a second cloth on the right: 50 training points (filled) and 50 validation points (hollow).
- **`region-blur`, the video's only use.** On "Train" (11.52 s) the right-hand cloth blurs: the model cannot see it while it trains, and fits of order 1 to 8 draw one after another on the left. On "test" (14.32 s) the blur lifts over about 0.8 s and the same fits are laid over the validation points; on "validation" (15.76 s) that cloth is labelled *validation set*.
- On "training" (18.72 s) an error-against-order plot draws its training curve, blue, falling from 2.75 to 0.94; on "Validation" (20.72 s) the gold dashed validation curve draws, falling to 0.99 at order 3 and then flat.
- s1 (26.56 s): on "elbow" (26.80 s) a green ring settles on order 3, with the size tag *order 3*. On "zero" (32.80 s) a slate floor line at 1.0 fades in under the curves: *noise variance, σ² = 1*. On "cross-validation" (36.40 s) the name sets as the slide's title.

**S4.2: Penalise the wiggles**
- Regularization: add a penalty for complexity, weighted by λ: `E′ = error on data + λ · model complexity`.
- To bend through the data a polynomial needs large weights of opposite signs; the largest grows from almost nothing to about 6 as the order rises from 1 to 4.
- Charge for them: `E = Σₜ [rᵗ − g(xᵗ | w)]² + λ Σᵢ wᵢ²`. Weights are pulled toward zero and the fit gets smoother: with no penalty an order-5 fit swings, a moderate λ tames it, a huge λ flattens it. λ itself is chosen by cross-validation.

*Voiceover (recorded, F21, 41.1 s; cue s1 21.36):*
> A second approach is regularization: add a penalty for complexity to the error, weighted by lambda. Why penalise the weights themselves? Watch the coefficients as the polynomial order rises. To bend through the data, the curve needs large weights of opposite signs, and the largest grows from almost nothing to about six. {s1} So charge for them: add lambda times the sum of squared weights. Weights are pulled toward zero, and the fit gets smoother. With no penalty, an order five fit swings. A moderate lambda tames it. A huge lambda flattens it almost completely. Lambda itself is chosen by cross-validation.

*Animation, slide S4-2 · Penalise the wiggles*
- On "regularization" (1.44 s) `E′ = error on data + λ · model complexity` sets; on "weighted" (5.60 s) the λ underlines.
- On "coefficients" (10.16 s) four bars rise for orders 1 to 4, the largest |w| of each least-squares fit: 0.08, 0.67, 3.47, 6.05 (*one sample*). On "opposite" (16.24 s) the order-5 fit's own weights on the ridge sample hang up and down from a zero line: w₁ +5.65, w₂ −0.16, w₃ −2.37, w₄ +0.83, w₅ −0.08 (*one simulation*). On "six" (20.48 s) the 6.05 bar is labelled *about 6*.
- s1 (21.36 s): on "add" (22.72 s) the green formula `E = Σₜ [rᵗ − g(xᵗ | w)]² + λ Σᵢ wᵢ²` sets, `λ Σᵢ wᵢ²` in rose.
- **The device: a tailor's pressing iron.** On "swings" (31.76 s) the order-5 fit with λ = 0 draws in rose through the ridge sample's 20 points. On "moderate" (32.88 s) a pressing iron (*illustration*), its dial reading `λ = 10⁻³`, glides left to right along the curve; behind it the curve lies pressed into the λ = 10⁻³ fit (blue). On "huge" (34.96 s) the dial turns to `λ = 1000` and a second pass presses it almost flat, at the sample mean (slate). Caption *inputs rescaled to [0, 1]* (Appendix A.7).
- On "chosen" (39.36 s) a caption sets under the plot: *λ is chosen by cross-validation*.

**S4.3: Pause: turn the penalty up**
- What happens as λ grows very large? What does that do to bias and variance?
- *Pause beat 3, 4 s.*
- *After the pause:* every weight is forced toward zero, so the fit flattens whatever the data say. Variance drops, since every sample gives nearly the same flat fit; bias shoots up, since a flat line can't follow the wave. Too small a λ brings the wiggles back; the right value sits in between.

*Voiceover (recorded, F22, 30.0 s; cue s1 9.64; pause 5.64–9.64 s):*
> What happens as lambda grows very large? What does that do to bias and variance? `<gap 4>` {s1} Every weight is forced toward zero, so the fit flattens out, whatever the data say. Variance drops, since every sample gives nearly the same flat fit, but bias shoots up, since a flat line can't follow the wave. Too small a lambda and you get the wiggles back. The right value sits in between.

*Animation, slide S4-3 · Pause: turn the penalty up*
- The question card sets; on "large" (2.08 s) a `λ` readout beside it climbs to `λ → ∞` with a small up-arrow; on "bias" (4.32 s) two blank answer slots appear, *bias?* and *variance?*.
- **Pause:** the countdown ring empties over 4.0 s in the top-right corner; nothing else moves.
- s1 (9.64 s): on "Every" (9.64 s) five weight bars shrink to zero together; on "flattens" (12.76 s) the fit lies flat on the plot.
- **The device: a bundle of fits collapsing into one line.** On "Variance" (15.56 s) three samples' order-5 fits appear as a loose bundle (the twenty points', the ridge sample's and a third sample's, *one simulation*) and, with λ large, collapse into three nearly identical flat lines at their sample means (−0.40, −0.30, −0.20); the *variance?* slot fills *drops*. On "bias" (20.44 s) the gap between the flat lines and the gold dashed wave shades rose; the *bias?* slot fills *shoots up*.
- On "Too" (24.68 s) the bundle springs apart into wiggles again (λ small), briefly; on "between" (29.44 s) it settles at a moderate λ, close together and following the wave.

**S4.4: Estimate the optimism**
- Training error is always too optimistic: the model has seen those points. Another family of methods estimates that optimism and adds it on, to predict test error without a validation set.
- AIC and BIC: the optimism grows with the number of parameters (k + 1 for order k) and with the noise variance, and shrinks as the training set grows.
- SRM orders models by complexity and picks the simplest that fits well. MDL asks for the shortest description of the data: a well-fitting model lets you send the model instead of the data, but a complicated model is itself long to describe.

*Voiceover (recorded, F23, 45.0 s; cues s1 13.12 · s2 26.40 · s3 33.08):*
> Training error is always too optimistic: the model has seen those points. Another family of methods estimates that optimism and adds it on, to predict test error without a validation set. {s1} The Akaike and Bayesian information criteria do this. The optimism grows with the number of parameters, here k plus one, and with the noise variance, and it shrinks as the training set grows. {s2} Structural risk minimisation orders models by complexity, and picks the simplest one that fits well. {s3} And minimum description length asks for the shortest description of the data: a model that fits well lets you send the model instead of the data, but a complicated model is itself long to describe.

*Animation, slide S4-4 · Estimate the optimism*
- On "optimistic" (1.84 s) a blue bar, *training error*, stands beside a taller dashed outline, *test error*; the gap between them is labelled *optimism*.
- **The device: an optimism surcharge stacked onto the bar.** On "adds" (8.96 s) a rose block, *estimated optimism*, drops onto the training bar and fills it up to the dashed outline: *test error, no validation set*.
- s1 (13.12 s): on "Akaike" (13.32 s) the card *AIC / BIC* pins over the stack. The rose block then answers three dials (*illustration*, direction only): on "parameters" (19.12 s) it grows as a counter steps d = k + 1 from 2 to 6; on "noise" (22.08 s) it grows again as σ² rises; on "shrinks" (23.60 s) it shrinks as N steps from 20 to 200.
- s2 (26.40 s): the stack moves aside for *SRM*: five graded pattern outlines, nested smallest inside largest, one per order (*illustration*); on "simplest" (31.04 s) the outlines are tried from the smallest outward against the twenty points, and the first that holds them (order 3) turns green.
- s3 (33.08 s): *MDL*. On "send" (39.48 s) two parcels to send are measured: a long strip of the twenty raw numbers, and a short card of four weights plus a few small corrections; the card is shorter. On "complicated" (41.92 s) a ninth-weight card unrolls longer than the raw strip.

**S4.5: A prior over models**
- Put a prior on models and apply Bayes' rule. In logs: `log p(model | data) = log p(data | model) + log p(model) − c`: the log likelihood plays the training error and the log prior plays the penalty.
- Regression with Gaussian noise and a Gaussian prior on the weights, centred at 0 with variance 1/λ: minus the log posterior is the squared error plus λ, scaled by the noise variance, times the sum of squared weights, `Σₜ [rᵗ − g(xᵗ | w)]² + λσ² Σᵢ wᵢ²`. The penalty from before.
- With a prior that favours simpler models, Bayes, regularization, SRM and MDL agree. Cross-validation is the odd one out: it assumes nothing, and with enough validation data it is the best choice.

*Voiceover (recorded, F24, 51.3 s; cues s1 16.88 · s2 34.80):*
> The Bayesian view ties these together. Put a prior probability on models, and apply Bayes' rule. In logs, the posterior of a model is the log likelihood of the data, which plays the role of training error, plus the log prior, which plays the role of the penalty. {s1} Take a regression with Gaussian noise and a Gaussian prior on the weights, centred at zero with variance one over lambda. Minus the log posterior is the squared error plus lambda, scaled by the noise variance, times the sum of squared weights. That's exactly the penalty from before. {s2} So when the prior favours simpler models, the Bayesian approach, regularization, structural risk minimisation and minimum description length all agree. Cross-validation is the odd one out: it assumes nothing, and with enough validation data it's the best choice.

*Animation, slide S4-5 · A prior over models*
- On "Bayes'" (5.44 s) `log p(model | data) = log p(data | model) + log p(model) − c` sets; on "training" (12.16 s) the first term is underbraced *fit to the data*; on "penalty" (15.76 s) the second, in lilac, *penalty*.
- s1 (16.88 s): on "prior" (19.76 s) a lilac bell stands over a weight axis, centred at 0, its spread bracket labelled `variance 1/λ`.
- **The device: a bell mapped point by point into a bowl.** On "Minus" (24.24 s) twenty dots ride up from the axis onto the bell, then each travels straight up or down to its value of −log p(w); the dots land on a parabola, `(λ/2) w² + const`, which draws through them in rose: the prior's minus log is a squared-weight penalty.
- On "scaled" (28.08 s) the full objective sets, `Σₜ [rᵗ − g(xᵗ | w)]² + λσ² Σᵢ wᵢ²`, with `σ²` outlined; on "exactly" (32.40 s) S4-2's green formula slides in under it (callback) and the two penalty terms are bracketed together: *the same penalty, λ scaled by σ²*.
- s2 (34.80 s): four cards line up, *Bayes*, *regularization*, *SRM*, *MDL*; on "agree" (43.44 s) one green line underscores all four: *agree when simpler models get the higher prior*. On "Cross-validation" (44.32 s) a fifth card sets apart to the right: *no prior; best with plenty of validation data*.

**S4.6: Classification keeps its own score**
- The tidy split into noise, bias and variance is for squared error in regression. With 0/1 loss, classification works differently.
- True posterior 0.7, estimate 0.8: wrong, but the same decision, so it costs nothing. Only an estimate that falls below 1/2, across the boundary, causes an error. There is no equally clean decomposition for classification, though several have been proposed.

*Voiceover (recorded, F25, 33.4 s; cue s1 22.08):*
> One caveat. The tidy split into noise, bias and variance is for squared error, in regression. Classification with zero-one loss works differently. Suppose the true posterior of a class is zero point seven, and your estimate says zero point eight. It's wrong, but you still make the same decision, so it costs nothing. {s1} Only an estimate that falls below one half, onto the other side of the boundary, causes an error. So there's no equally clean decomposition for classification, though several have been proposed.

*Animation, slide S4-6 · Classification keeps its own score*
- On "split" (2.00 s) a small chip, *noise + bias² + variance*, sets with the caption *squared error, regression*. On "Classification" (7.36 s) a probability scale from 0 to 1 slides in with the green boundary at 1/2.
- On "seven" (14.16 s) a gold marker, *true*, lands at 0.7; on "eight" (16.72 s) a blue marker, *estimate*, lands at 0.8; on "decision" (19.88 s) both sit under the same side's label, *choose C*.
- **The device: the 0/1 cost drawn as a step under the scale.** On "nothing" (21.32 s) a cost graph draws under the scale: 0 everywhere above 1/2, a step up to 1 below it; the blue marker's shadow dot sits on the 0 level.
- s1 (22.08 s): on "below" (23.44 s) the blue marker slides from 0.8 to 0.4 (*for example*), its shadow dot riding the flat 0 level until 1/2; on "error" (27.12 s) the dot climbs the step to 1 and turns rose. On "decomposition" (29.52 s) the chip from the start greys: *no clean split for 0/1 loss*.

---

## S5. Outro (~0.6 min)

**S5.1: Just wiggly enough**
- Back to the twenty points: the straight line is too rigid (high bias); the order-8 curve learns the noise (high variance); validation or a sensible penalty lands in between, on a curve with just enough flexibility to follow the wave.
- The same estimates did the work throughout: means and variances per class for classification, and least squares, which is maximum likelihood under Gaussian noise, for regression.
- Fit just enough to capture the function, and not the noise.

*Voiceover (recorded, F26, 33.4 s; cue s1 29.68):*
> Back to the twenty points. The straight line is too rigid: high bias. The order eight curve learns the noise: high variance. A validation set, or a sensible penalty, lands in between, on a curve with just enough flexibility to follow the wave. Along the way, the same estimates did the work throughout: means and variances per class for classification, and least squares, which is maximum likelihood under Gaussian noise, for regression. {s1} Fit just enough to capture the function, and not the noise.

*Animation, slide S5-1 · Just wiggly enough*
- **Callback to S0-1:** on "twenty" (0.56 s) the twenty points return on their cloth. On "straight" (2.08 s) the blue line draws with its tag *order 1* and a small boxy jacket from S3-5 beside it (callback), *high bias*; on "eight" (5.92 s) the rose order-8 curve draws with its tag and the small skin-tight jacket, *high variance*.
- On "validation" (9.60 s) the green order-3 fit draws through the points, tag *order 3*, *the elbow from the validation run*; on "follow" (16.16 s) the gold dashed wave appears beneath it, close along the data's range. The line and the order-8 curve fade.
- On "estimates" (19.04 s) a recap row sets along the bottom, one chip at a time: on "means" (21.32 s) *mᵢ, sᵢ², P̂(Cᵢ) per class*; on "least" (24.48 s) *least squares = maximum likelihood under Gaussian noise*.
- **Callback to S0-2:** s1 (29.68 s): the order ticket slides up once more, and on "Fit" (29.68 s) its last ruled line fills in: *fit just enough to capture the function, not the noise*. On "noise" (32.64 s) the green fit's size tag turns over to read *just wiggly enough*.

---

## Appendix A: Facts and corrections

**Corrections from the chapter outline that bear on this part** (`products/parametric-methods/OUTLINE.md`, "Corrections and clarifications"):
1. **Ridge from a Gaussian prior (source eq. 4.40).** With noise N(0, σ²) and prior w ~ N(0, 1/λ), minus the log posterior is (1/(2σ²)) Σ(rᵗ − g)² + (λ/2) Σwᵢ², the same as minimising Σ(rᵗ − g)² + **λσ²** Σwᵢ². The source's form holds when σ² = 1 or λ absorbs σ². The recorded voice says "lambda, scaled by the noise variance" (F24); the screen shows `λσ²` (S4-5).
2. **AIC's optimism grows with the number of parameters d** (d = k + 1 for order k), not "the number of inputs". The voice says "parameters" (F23); the screen says *d = k + 1*.
3. Corrections 3 and 4 there (the mean as best estimate in squared error; consistency) concern the first half of the chapter and do not appear here.
4. *Checked, not corrections:* the bias/variance and validation curves reproduce in simulation; Fig. 4.8's coefficients read highest power first (only the largest magnitudes are used here).

**Numbers on screen, and where they come from** (checked by script, 2026-12-09):
1. **Pause 1 (S1-5).** Midpoint (30 + 50)/2 = 40k. With P₁ = 3P₂ and σ = 10k: σ² ln 3 / (m₂ − m₁) = 100 · 1.0986 / 20 = 5.49k, so x* = 45.49k ≈ 45.5k. The shift is toward class 2's mean (50k), the rarer class. The formula is the chapter outline's hand derivation, not in the source.
2. **Two thresholds (S1-6).** N(0, 1) and N(1, 3²), equal priors: −x²/2 = −(x − 1)²/18 − ln 3 gives 8x² + 2x − (1 + 18 ln 3) = 0, roots −1.741 and 1.491. The voice says "about minus one point seven and plus one point five".
3. **Labelled sample (S1-3, *for example*).** Incomes (k): car 1 {22, 28, 31, 35, 38, 41, 44, 30, 47, 33}, car 2 {48, 55, 59, 62, 66, 71, 57}, car 3 {80, 86, 93, 99, 104} (the old deck's values). Means 34.90, 59.71, 92.40; variances (divided by Nᵢ, the maximum-likelihood form) 53.29, 48.49, 74.64, so s = 7.30, 6.96, 8.64; priors 10/22 = 0.455, 7/22 = 0.318, 5/22 = 0.227.
4. **The twenty points (`SIM.cold`)** and their fits: order 1 w₀ = 0.080, w₁ = −0.203 (A = [20, 46.99; 46.99, 151.32], y = [−7.95, −27.01]); r̄ = −0.398, Σ(rᵗ − r̄)² = 35.79. E_RSE: order 1 0.953 (R² 0.047), order 3 0.393 (R² 0.607), order 8 0.202 (R² 0.798, not shown: it overfits). The stored `line`, `p3` and `p8` curves equal these least-squares fits. Order 8 beyond the data: 7.55 at x = −0.2 and −4.22 at x = 5.2 (computed; S0-1 clips at the frame).
5. **Experiment (S3-3, `SIM.fits`).** Spread of the five fits (max − min): order 1: 1.61 at x = 0, 0.64 at x = 2.5, 1.92 at x = 5; order 3: 1.79, 0.65, 1.35; order 5: 3.86, 1.36, 6.09. The two order-5 fits picked out in S3-3 (2nd and 5th) are 0.57 apart at x = 2.5 and 6.09 apart at x = 5.
6. **Bars (S3-4, `SIM.bars`)** and **validation curve (S4-1, `SIM.cv`)** as tabled in the slides. Total = bias² + variance in every row. The validation minimum is technically at order 5 (0.96), but the elbow, where it stops improving, is order 3 (0.99), which is what the voice and the source say.
7. **Ridge (S4-2, S4-3).**
   - The coefficient bars 0.08, 0.67, 3.47, 6.05 are the source's least-squares fits of orders 1–4 (largest magnitude each), as in the chapter outline.
   - The signed weights in S4-2 are the order-5, λ = 0 fit to the stored ridge sample (`SIM.ridgeData`), raw powers: w₀ −2.556, w₁ +5.645, w₂ −0.159, w₃ −2.369, w₄ +0.833, w₅ −0.078 (stored `maxw` 5.64).
   - **Found in checking:** the stored λ = 1000 curve (`SIM.ridge['1000']`) is not flat. With raw powers of x up to 5, x⁵ = 3125, so a weight of 0.0008 still lifts the right end to 2.51. The voice says "a huge lambda flattens it almost completely" (F21) and "the fit flattens out" (F22). The remake therefore recomputes the ridge curves with x rescaled to [0, 1] (x/5) and the intercept unpenalised: λ = 0 gives the same curve as before (−2.56 at x = 0, 1.68 at x = 5); λ = 10⁻³ tames it (−1.18 at x = 0, 2.56 at x = 5, training MSE 1.01); λ = 1000 is flat at −0.31, the sample mean. These λ values are shown with the caption *inputs rescaled to [0, 1]* (Appendix D).
8. **S4-3's three samples:** the twenty points (mean −0.40), the ridge sample (−0.30) and `SIM.ds0` (−0.20). With λ large each fit goes flat at its sample mean.
9. **Illustrations** (labelled on screen): S1-1's bar heights 0.012, 0.020, 0.006 and their logs −4.42, −3.91, −5.12; S1-2's bells (35k/10k/0.5, 60k/14k/0.3, 90k/12k/0.2); S1-4's x = 37k; S1-7's histograms (one hump; two humps at ±2 with spread 0.7, whose single fitted bell has mean 0 and s = √4.49 = 2.12); S2-1's line; S2-2's hill; S3-1's prediction steps; S3-5's curves and jackets; S4-4's dials, nested outlines and parcels; S4-6's 0.4.
10. **Data sources.** `part2/storyboard/frames.js` SIM block (numpy: f(x) = 2 sin(1.5x) + N(0, 1), 20 points per sample; 100 samples per order for the bars; 50 + 50 for validation; order 5 with λ = 0, 1, 1000 for ridge). The rescaled ridge curves of A.7 are new and are computed in the remake's data script from `SIM.ridgeData`.

## Appendix B: Pronunciation (as recorded)

`part2/tools/gen-narr.mjs` has an empty `SPOKEN` list: the narration was written in spoken form, so the recorded text is the record. The spoken forms in `narration/main`:
- **Symbols:** "x", "r", "g of x", "w one", "w zero", "theta", "sigma", "sigma squared", "sigma i", "lambda", "N", "M", "k", "t", "i".
- **Expressions:** "minus N log of root two pi sigma", "one over two sigma squared", "x squared", "x to the k", "k plus one", "D transpose D", "D transpose r", "A inverse times y", "R squared", "one over lambda", "two sine of one point five x".
- **Numbers:** "thirty thousand", "fifty thousand", "forty five and a half", "five and a half thousand", "minus one point seven", "plus one point five", "zero point seven", "zero point eight", "one half", "about six", "order eight", "a hundred samples".
- **Names and terms:** "Bayes' rule", "Akaike", "zero-one loss", "cross-validation", "regularization", "structural risk minimisation", "minimum description length", "likelihood-based", "discriminant-based".
- No audio tags were used in this part.

## Appendix C: Build plan for Remotion

1. **Project.** `products/parametric-methods/part2/video/`, copied from `products/verified-rust/kit/remotion` (its `new-video.mjs`, `src/` kit, chrome and `lib.tsx`, `tools/`, config and `package.json`; not its scenes or `verus.tsx`). Swap the palette to this series' (Visual language above: gold #ffbf5e, blue #6aa9ff, teal #5fd3e0, lilac #b39dff, rose #ff6b6b, green #5fd99a, slate #9aa3b5 on #16181d). Write a `motifs.tsx` for the four recurring elements: the twenty points on their cloth (with an edge), the size tag, the tailor's tape axis, and the countdown ring.
2. **Audio.** Copy `part2/deck/audio/F01.mp3 … F26.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 26 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): per scene `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F26`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between one voice's end and the next one's start, and no end holds. Expected length about 15:02.
4. **Keys.** Each animation step is keyed by a cue name (`s1`) or a recorded time key such as `'18.16s'` for a quoted word; a helper `at('swings')` finds the word's start in the scene's `words`, and the time written in this outline is the check.
5. **Pauses.** F07, F18 and F22 each have one 4.0 s gap (at 8.99, 10.37 and 5.64 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and the top-right corner holds nothing else.
6. **Data.** Copy the SIM block of `part2/storyboard/frames.js` into `video/src/data.json`. A small data script computes what is new: the rescaled ridge curves (A.7), the order-8 curve beyond the data (A.4), the order-3 pieces of S2-4, the E_RSE strips (A.4), S1-6's parabola, S1-7's histograms and fitted bell, S3-1's bell, S4-5's −log p(w) points. Every number on screen is read from `data.json`, never typed into a scene.
7. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `saturation` (S1-4), `venetian-blinds` (S2-4), `linear-gradient` (S2-5), `wave` (S3-2), `region-blur` (S4-1). **Parameters are unchecked;** read each `.d.ts` before use. `wave` must be applied to the individual-fits layer only (its own canvas), with ḡ and f drawn above it unaffected. `linear-gradient` is a generated pattern: render it on the scale's own layer, masked to the strip, and animate its angle for the flip. `region-blur` covers the right-hand cloth only. `saturation` covers the formula rows only. Test each on a full-size still before building the scene round it.
8. **Stills, review, render.** Stills at every cue and quoted word, checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, top-right clear while the ring is up, labels on every illustration); then render to `video/out/just-wiggly-enough.mp4` (1920×1080).
9. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
10. **Build notes (storyboard build, 2026-12-09).** Deviations from the slides above, as built in `video/src/scenes/`:
    - **Data:** `video/tools/data.py` writes `video/src/data.json` from the `SIM` block of `storyboard/frames.js` and recomputes everything new with numpy, with asserts against Appendix A. It regenerates the five S3-2/S3-3 samples (seed 5) and the 50 + 50 validation points (seed 0) exactly as the original runs did, and checks them against the stored fits and errors.
    - **Ridge curves recomputed (A.7):** order 5 on the ridge sample, x rescaled to [0, 1] (x/5), intercept unpenalised. λ = 0: −2.56 at x = 0, 1.68 at x = 5. λ = 10⁻³: −1.18 and 2.56, training MSE 1.01. λ = 1000: flat at −0.31 (−0.306 to −0.295). S4-3's bundle uses the same recipe on the twenty points, the ridge sample and `ds0`: λ = 0 for "loose", 1000 for "flat" (means −0.40, −0.30, −0.20), 10⁻³ for "moderate". S4-3's five weight bars are the ridge sample's rescaled λ = 0 weights shrinking to the λ = 1000 ones.
    - **`venetian-blinds` (S2-4):** the effect has a single progress, so all 20 slats (one per row of D) open together over 14.24–16.74 s. The points still tick top to bottom while they open.
    - **`linear-gradient` (S2-5):** the effect runs only for the flip, 21.12 to about 22.6 s, turning its start/end points through 180°. Before and after, the scale is the same gradient drawn in CSS, so it never runs for the whole scene.
    - **`wave` (S3-2), `saturation` (S1-4), `region-blur` (S4-1):** as planned. `wave` runs on the individual-fits layer only, 17.84–19.84 s, with an amplitude of up to 14 px. `saturation` is on its own layer holding only the shared terms, 7.68 s until the drop ends (about 9.7 s). `region-blur` covers the right-hand cloth, 11.52 s until the blur lifts at about 15.1 s.
    - **Countdown ring:** slate, as recurring element 4 asks (the kit's ring colour `C.amber` is set to slate).
    - **S0-1:** the off-cloth curve is clipped just under the headline (y 228) and above the progress bar, not at the frame edge. The *order 1* tag hangs below the line near x = 2 and the *order 8* tag above its crest near x = 1, so neither covers the off-cloth curve. The new point sits at (4.0, −2.3).
    - **S1-1:** the denominator copy is shown as a slate strip, *÷ the same denominator*.
    - **S1-2:** each bell's peak is proportional to its share (for example), and each term's pointer shows only while that term is being read.
    - **S1-3:** the 22 examples arrive round-robin by car, so the indicator grid's first six include all three cars (for example).
    - **S1-4:** after closing up, the two score rows move to the right-hand column, which keeps the tape and the posterior plot clear for the threshold.
    - **S2-1:** f is an unlabelled smooth stand-in (*illustration* via the line's *for example*). The bells stand up by unfolding sideways (a horizontal scale), not by a CSS 3D hinge.
    - **S2-2:** the θ readouts are computed for the twenty points with a line and σ = 1: the fixed term reads −18.38, and the sum moves round 34.10 as the slope is nudged.
    - **S2-4:** each weighted piece is drawn on its own vertical scale (their sizes differ by a factor of about 100).
    - **S4-1:** the headline changes to *Cross-validation* on "cross-validation".
    - **S4-4:** the dials read d = k + 1 (2 → 6), σ² ↑ and N (20 → 200), labelled *illustration: direction only*. The MDL parcels are the twenty raw r values, the order-3 weights plus *± corrections*, and the order-8 fit's nine weights to 10 significant digits, which make a longer strip than the raw data.
    - **S4-5:** the bell-to-bowl mapping uses λ = 1 (labelled).
    - **S4-6:** while the estimate slides on to 0.4, the shadow dot waits at the foot of the step at 1/2; it climbs on "error".
    - **S5-1:** the order ticket returns at 0.64 scale on the right, where the jackets were; the turned tag widens to fit *just wiggly enough*.
    - **Review fixes (2026-12-09):** F07 and F22 start their answers (F07 pin, its 40k label and the green head; F22 weight bars) at s1 or at the end of the countdown ring, whichever is later, so nothing answers during the gap (F18's answers already came later). The ruler (shared `Tape`) is padded at both ends with 22 px tick labels, so 0 and 80k (and 120k) sit inside it. F14: the r̄ = −0.40 tag moved to the empty lower-left of the plot, on a dark backing with a dashed leader up to the grey line, and the grey disc at the start of the Σ(rᵗ − r̄)² bar was removed. F23: the AIC/BIC column stays until s2 and fades as SRM arrives. The SRM picture now sits where the column was (centre x 640, labels at x 1000), so the MDL rows still fit below.

## Appendix D: Decisions

- **Recorded lines that lean outside the video,** left as recorded (the voiceover is fixed):
  - F05 (S1.3): "Then each class gets the estimates we already know." It assumes the viewer has seen these estimators. The screen shows the three formulas in full, so nothing is missing.
  - F15 (S3.1): "by the same argument as for any estimator", and F16 (S3.2): "It splits exactly like the error of an estimator did". Both lean on a derivation not in this video. The screen states the split itself (noise + squared error; bias² + variance) and never points elsewhere.
  - F02 (S0.2): "putting estimated distributions to work" presumes estimation is familiar; harmless.
  - F23 (S4.4) names Akaike, a person, inside a criterion's name. The screen writes *AIC / BIC* only.
  - F25 (S4.6): "though several have been proposed": no names, nothing shown.
  - F01 (S0.1): "the second half of this video" refers to the video itself, not to another; fine.
- **On screen versus the old reveal.js deck:**
  - **Ridge curves recomputed** (A.7): the stored λ = 1000 curve rises to 2.5 at the right edge and contradicts the voice. Recommended: rescaled inputs with λ = 0, 10⁻³, 1000, captioned. Alternative: keep raw powers and use λ = 10⁶, which is flat across most of the range but still lifts to 0.72 at x = 5; not recommended.
  - The old deck clipped the order-8 curve to [−4, 4] inside the data's frame; S0-1 now shows it leaving the data's range ("between and beyond them") and clips only at the frame.
  - Class colours stay blue, gold and lilac, as the deck had them, although gold otherwise means data; in S1 the dots are coloured by class and there is no unclassed data on screen at the same time. Alternative: amber #e8c35a for car 2.
  - S2-2's residual sticks with squares are dropped (an earlier video's device); the hill-to-valley flip carries the slide.
  - S1-1 gains example bar heights, S1-3 the computed estimates, S2-3 the computed A and y, S2-5 the computed E_RSE and R², S3-3 the computed spread gauges.
  - S4-4's three cards become one stack with a surcharge, nested outlines and two parcels, each appearing only while its cue is spoken.
  - The old deck's "picked by validation" label on the outro's order-3 fit becomes *the elbow from the validation run*: the twenty points were not themselves split for validation.
- **The tailoring world** carries nine slides (S0-1 cloth, S0-2 ticket, S1-3 rails, S1-5 pin, S1-7 drape, S3-2 tissues, S3-5 jackets, S4-2 iron, S4-4 graded outlines) and the tape and tags; everything else is plain diagram motion. The jackets are the one image that names the thesis, so S5-1 calls back to them.
- **The voice says "the tug of war" (F02).** Nothing is drawn for it: a tug-of-war was an earlier video's device.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` b) | Book section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | S0 | set-up for §§ 4.7–4.8 | 123–129 |
| F02 | S0.2 | S0 | (title) | — |
| F03 | S1.1 | S1 | §4.5 | 115 |
| F04 | S1.2 | S1 | §4.5 | 115–116 |
| F05 | S1.3 | S1 | §4.5 | 116–117 |
| F06 | S1.4 | S1 | §4.5 | 117–118 |
| F07 | S1.5 | S1 (pause 1) | §4.5, plus a derived formula | 117–118 |
| F08 | S1.6 | S1 | §4.5 | 118 |
| F09 | S1.7 | S1 | §4.5 | 118–119 |
| F10 | S2.1 | S2 | §4.6 | 119–120 |
| F11 | S2.2 | S2 | §4.6 | 120–121 |
| F12 | S2.3 | S2 | §4.6 | 121 |
| F13 | S2.4 | S2 | §4.6 | 121–122 |
| F14 | S2.5 | S2 | §4.6 | 122–123 |
| F15 | S3.1 | S3 | §4.7 | 123–124 |
| F16 | S3.2 | S3 | §4.7 | 124 |
| F17 | S3.3 | S3 | §4.7 | 124–126 |
| F18 | S3.4 | S3 (pause 2) | §4.7 | 126–127 |
| F19 | S3.5 | S3 | §4.7 | 125–126 |
| F20 | S4.1 | S4 | §4.8 | 126–128 |
| F21 | S4.2 | S4 | §4.8 | 128–129 |
| F22 | S4.3 | S4 (pause 3) | §4.8 | 129 |
| F23 | S4.4 | S4 | §4.8 | 129–130 |
| F24 | S4.5 | S4 | §4.8 | 131–132 |
| F25 | S4.6 | S4 | §4.9 | 132–133 |
| F26 | S5.1 | S5 | (outro) | — |

Not used, as in the old outline: Kolmogorov complexity (MDL is named without it); the BIC formula itself; the source's figures 4.5–4.8 as images (their content is re-simulated or re-derived).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the twenty points, the size tag, the tailor's tape, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a curve running off the cloth past the data's edge | — |
| S0-2 | a tailor's order ticket filled line by line; its stub torn off | — |
| S1-1 | an order-preserving squeeze: bars onto a log scale, rank chips unmoved | — |
| S1-2 | bells grown to their prior's share; formula terms pointing back at bell features | — |
| S1-3 | tagged dots hung on three clothes rails; mean, spread and share per rail | — |
| S1-4 | shared terms draining of colour, then dropping out | `saturation` |
| S1-5 | a tailor's pin pulled along the tape from 40k to 45.5k | — |
| S1-6 | the tape painted by the winning class, flanks first | — |
| S1-7 | a single bell draped like a one-size garment over a two-humped histogram | — |
| S2-1 | bells standing up on the regression line, each dropping a point | — |
| S2-2 | θ nudged to show which terms move; a hill flipped into a valley, its peak held | — |
| S2-3 | coefficients flying from the equations into matrix cells | — |
| S2-4 | the design matrix opening as blinds, one slat per example | `venetian-blinds` |
| S2-5 | errors cut from a bolt of cloth; a gradient scale that flips end for end | `linear-gradient` |
| S3-1 | a glass slice at one x; a floor no prediction pushes through | — |
| S3-2 | tissue sheets stacked into register; the fits wobbling round ḡ | `wave` |
| S3-3 | spread gauges at the edges beside a rug of sample positions | — |
| S3-4 | grouped bars with two trend lines laid across their tops | — |
| S3-5 | three jackets on hangers: boxy, tailored, moulded round the keys | — |
| S4-1 | the held-back half blurred while the model trains | `region-blur` |
| S4-2 | a pressing iron flattening the order-5 fit, λ on its dial | — |
| S4-3 | a bundle of fits collapsing into near-identical flat lines | — |
| S4-4 | an optimism surcharge stacked onto the training-error bar; nested outlines; two parcels | — |
| S4-5 | a prior bell mapped point by point into the penalty's bowl | — |
| S4-6 | the 0/1 cost as a step under the probability scale | — |
| S5-1 | callbacks: the cloth, the jackets, the order ticket; the tag turned over | — |
