# As Likely as Possible
### Estimating a distribution from a sample: the likelihood and its log, the best guesses for a coin, a die and a bell, how to judge a guess by its bias and variance, and what a prior belief changes
*An explainer for Chapter 4, "Parametric Methods", §§ 4.1–4.4, of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 104–115 (`material/intro-ML.pdf`). Every derivation was redone by hand for the old outline (`parametric-methods/OUTLINE.md`, Part 1); every number on screen below is computed (Appendix A).*

A rendered video (Remotion, 1920×1080) that reuses the recorded voiceover in `part1/deck/audio` (Clyde, `eleven_v4`, 25 files `F01.mp3` … `F25.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, on screen or in the voice: no "chapter", "section", "figure", "equation" or "exercise", and no other video. Section tags like *[§ 4.3]* are production notes only. What it needs (a density, a derivative, an expected value) it uses in plain words.
- **No people beyond what the recorded voice already names.** The voice says "an expert" (no name) and uses the standard terms "Bayes' rule", "Bayes' estimator" and "Monte Carlo"; the screen uses the same terms and adds no names. Anything drawn is an object (coins, dice, chips, a board), never a figure.
- **Forward references are dropped on screen.** The recorded voice has none that point outside this video; its one inner pointer ("exponents come down", S1-3) is shown when it happens (S2-5). Nothing on screen promises a sequel.
- **Every number and plot is computed,** as the old outline says: the coin's likelihood, the spread of p̂, the die counts, the sample mean and spread, the prior's σ₀, the posterior, the penalty bars, the two-humped posterior. Where a picture is random (the Monte Carlo draws in S4-7) it is seeded and labelled *one simulation*; where values are invented to make a point they are labelled *for example*.
- **The voiceover is fixed.** Same 25 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (31.28 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "peaks" (31.76 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, a 200 ms advance, no end holds).
- **Three pause beats** (S2.7, S3.5 and S4.6), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; during the gap nothing moves except the ring, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules, after the two model outlines and `REMOTION_GUIDE.md` §11:
  - Each animation shows the idea the narration is on at that moment: tosses becoming factors, heights multiplying, a tangent levelling at the peak, a die unfolding into its indicators, a centre that always splits the difference, a stake hedged across every θ. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves in silence, and nothing but the ring moves during a countdown.
  - No device is used twice in this video. The exceptions are the four recurring elements below and three callbacks named as callbacks (S1-3 brings back S1-2's accumulator row; S3-2 brings back S3-1's chips; S4-6 brings back S4-5's share rail).
  - **The metaphor world is betting, dice and an odds desk:** coins on a felt, a dice cup, dice and their pips, a croupier's rake, chips hedged across bets, odds quoted on a chalk board, a split-flap board, an accumulator bet. Plain diagram motion (curves drawing, bells narrowing, a tangent levelling) needs no world.
  - **Devices ruled out,** because earlier videos from the same source made them their own: the conveyor, glow on outliers and the line-to-curve morph; the dartboard, the tally, counters and count-ups, the typewriter; the compass, folding rule, see-saw, callipers, dragged point, sweeping beam, residual squares and deviation rectangles, dealing, faders; the spinning coin, coin stacks, the tug-of-war, the liquid cylinder, the pendulum, the signpost, the ruler, falling blocks; the rotary knob, rolling marbles, the abacus, gears; ballot boxes and the map. The old deck's 2×2 targets (S3-1) are replaced by betting strips for that reason. Colour stamps (green/red) are never a slide's main idea.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.12 lists these.
- **Heavy effects** (`@remotion/effects/<name>`): exactly five, each used once, for one meaning, for a few seconds, on the slide where it means most:
  - `vibrance` (S1-1): a muted bell floods with colour when θ is plugged in: two numbers in, *the entire distribution comes with it*;
  - `curves` (S1-3): a log-shaped tone curve applied to a likelihood brightness strip lifts the dim parts but leaves the brightest spot where it was: *the peak doesn't move*;
  - `contrast` (S3-4): contrast standing for spread; the sample's swatch is too flat until `× N/(N − 1)` restores it: *the bias is gone*;
  - `hue` (S4-4): the lopsided posterior turns from lilac to teal without changing shape: with a flat prior *the posterior has the same shape as the likelihood*;
  - `rings` (S4-7): each Monte Carlo draw lands with a ripple as the draws pile up into the posterior's two humps.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D twice: the die in S2-4 and the hill in S2-6). Effect parameters are unchecked (Appendix C).
- **Mono rules:** fractions as `1/2`, never ½; `⇒`, never ⟹. Subscripts and superscripts are set as real sub- and superscripts by the formula component (`θ_MAP` is θ with a subscript MAP; the Unicode `xᵗ`, `σ₀`, `Σₜ` in this outline are shorthand for the same). Hats (`p̂`) are drawn as an accent over the letter, never a combining character in mono.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:10 of recorded speech (850.0 s over 25 frames), about **14:26** with ~0.65 s per scene for tails and gaps. 6 sections, 25 slides. |
| **Assumed audience** | Comfortable with algebra, derivatives, sums and the idea of a probability density. No statistics course assumed. |
| **Thesis** | Assume the shape of the distribution, and learning reduces to estimating a few numbers. The likelihood (how probable the sample is, for each setting) gives estimates that are just counts, means and spreads. Judge any estimate by its bias and variance, which together make its mean square error. A prior pulls an estimate toward what you believed before seeing the data, harder when the data are few. |
| **One-line answer** | Pick the parameter that makes what you saw most likely; then ask how far that pick wanders from sample to sample, and how hard a prior should pull it. |

**Terminology (all already in the recorded voiceover; on screen when first said):**
- **Statistic:** anything computed from a sample. **Sufficient statistics:** statistics that carry everything the sample says about the parameters (for the Gaussian, the mean and the variance).
- **Parametric:** assuming the data come from a known family p(x | θ), known up to a few parameters θ.
- **Likelihood** l(θ | X): the probability of the sample, read as a function of θ with the data held fixed. **Log likelihood** L(θ | X). **Maximum likelihood estimation:** the θ where it is largest.
- **Bernoulli:** one yes-or-no outcome. **Multinomial:** one of K outcomes. **Gaussian (normal):** the bell, mean μ, variance σ².
- **Estimator** d(X): a rule from a sample to a guess. **Bias:** E[d] − θ. **Variance:** the scatter of d around E[d]. **Mean square error:** E[(d − θ)²]. **Unbiased, consistent, asymptotically unbiased.**
- **Prior** p(θ), **posterior** p(θ | X), **Bayes' rule.** **MAP** (maximum a posteriori), **ML**, **Bayes' estimator** (the posterior mean). **Monte Carlo:** averaging over draws from the posterior.

### Notation on screen
- **Data:** a sample X = {xᵗ}, t = 1 … N; the coin's xᵗ ∈ {0, 1}.
- **Likelihood:** `l(θ | X) = ∏ₜ p(xᵗ | θ)`; `L(θ | X) = log l(θ | X) = Σₜ log p(xᵗ | θ)`.
- **Bernoulli:** `P(x) = pˣ (1 − p)¹⁻ˣ`; `E[X] = p`; `Var(X) = p(1 − p)`; `L(p | X) = Σₜ xᵗ log p + (N − Σₜ xᵗ) log(1 − p)`; `p̂ = Σₜ xᵗ / N`; spread `√(p(1 − p)/N)`.
- **Multinomial:** indicators `xᵢᵗ`; `p̂ᵢ = Σₜ xᵢᵗ / N`; `Σᵢ pᵢ = 1`.
- **Gaussian:** `p(x) = 1/(√(2π) σ) · exp[−(x − μ)²/(2σ²)]`; `L(μ, σ | X) = −(N/2) log 2π − N log σ − Σₜ (xᵗ − μ)²/(2σ²)`; `m = Σₜ xᵗ / N`; `s² = Σₜ (xᵗ − m)² / N`. Greek for the population (μ, σ), Roman for the sample (m, s).
- **Judging:** `b_θ(d) = E[d] − θ`; `r(d, θ) = E[(d − θ)²] = E[(d − E[d])²] + (E[d] − θ)²`; `E[m] = μ`, `Var(m) = σ²/N`; `E[s²] = ((N − 1)/N) σ²`.
- **Prior:** `p(θ | X) = p(X | θ) p(θ) / p(X)`; `p(x | X) = ∫ p(x | θ) p(θ | X) dθ`; `θ_MAP = argmax p(θ | X)`, `θ_ML = argmax p(X | θ)`, `θ_Bayes = E[θ | X]`; `E[θ | X] = (N/σ²)/(N/σ² + 1/σ₀²) · m + (1/σ₀²)/(N/σ² + 1/σ₀²) · μ₀`; `Var(θ | X) = 1/(N/σ² + 1/σ₀²)`.
- **Never more than ~4 lines of text** on screen besides a formula or a plot. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the series: near-black ground #16181d, ink #ebe7e0, dim ink #8b919c, Figtree for words, JetBrains Mono (ligatures off) for numbers, and the formula component for mathematics.
- **The series' colour code** (from `parametric-methods/OUTLINE.md`), kept exactly:
  - **gold #ffbf5e:** data and samples (coins, dice, sample points, the histogram);
  - **blue #6aa9ff:** the parameter θ and its estimates (p̂, m, the MAP line);
  - **teal #5fd3e0:** densities and likelihood curves;
  - **lilac #b39dff:** the prior and the posterior;
  - **rose #ff6b6b:** bias and error;
  - **green #5fd99a:** answers and takeaways (and the Bayes estimate);
  - **slate #9aa3b5:** grids, cards and axes.
- **The desk.** The world's props are drawn flat and quiet: a dark green-grey felt band (#1d2a24) where samples land, chalk-white on slate for the odds board, brass-grey for the rake and cup. They never compete with the colour code: a coin is gold because it is data.

### Recurring elements
1. **The ten tosses.** Ten coins lying flat on the felt, H T H H H T H H T H (the order is *for example*; seven heads), heads gold, tails dim. They never spin. Introduced in S0-1, counted in S2-2, back in the close (S5-1).
2. **The odds board.** A small chalk slate at the bottom-left where each estimate the video earns is chalked in green: `p̂ = 0.7` (S0-1, ticked `= 7/10` in S2-2), `p̂ᵢ = countᵢ / N` (S2-4), `m` and `s²` (S2-6), the prior's price `5 ≤ θ ≤ 9: 9 to 1 on` (S4-1), `8.5` (S4-6). In S5-1 it comes to the centre and is read back, and one entry is rubbed out and re-chalked.
3. **The felt.** A band along the bottom of the frame where samples land: coins (S0-1, S2-2, S2-3), a die (S2-4), dice (S2-7), chips (S3-1, S4-3). It is ground, not a device.
4. **The countdown ring.** Top-right, 4 s, ticking 4-3-2-1 and chiming when it empties, on the three pause beats only (S2-7, S3-5, S4-6).

### Running examples and data sets (from the storyboard's sketches unless marked)
- **The coin.** Ten tosses, seven heads; `l(p) = p⁷(1 − p)³`, peak at p = 0.7 (`0.00222`), at p = 0.5 `0.00098` (0.44 of the peak) (S0-1, S1-3, S2-2, S5-1).
- **The histogram** (S1-1): 82 values in 11 bins of width 0.8 from −3.4: counts 1, 3, 6, 11, 15, 16, 13, 9, 5, 2, 1; fitted m = 0.87, s² = 2.61 (*for example*).
- **Five points** (S1-2): −0.6, 0.2, 0.9, 1.3, 2.1 under a bell of σ = 1; at μ = 0.8 heights 0.150, 0.333, 0.397, 0.352, 0.171, product 1.2 × 10⁻³; at μ = 3.2 heights 0.0003, 0.004, 0.028, 0.066, 0.218, product 5.2 × 10⁻¹⁰; the product peaks at μ = 0.78, the points' average.
- **The spread of p̂** (S2-3), exact binomial: N = 10 and p = 0.7, P(0.5 ≤ p̂ ≤ 0.9) = 0.92, spread 0.145; N = 100, P(0.65 ≤ p̂ ≤ 0.75) = 0.77, spread 0.046.
- **Sixty rolls of a die** (S2-4): counts 8, 11, 9, 12, 10, 10; p̂₄ = 12/60 = 0.2 (*for example*).
- **Eight points** (S2-6): 1.2, 2.0, 2.4, 3.1, 3.3, 3.9, 4.6, 5.5; m = 3.25, s² = 1.73, s = 1.31 (*for example*).
- **Seven estimates** (S3-1, S3-2): 3.6, 4.1, 4.4, 4.9, 5.1, 5.6, 6.0 with θ = 6 (*for example*): E[d] = 4.81, bias −1.19, variance 0.61, mean square error 2.02 = 0.61 + 1.41.
- **The prior** (S4-1, S4-2): θ ≈ 7, 90% in [5, 9]: σ₀ ≈ 1.22. With a likelihood centred at 10 with spread 1 (*for example*), the posterior has mean 8.79 and spread 0.77.
- **The lopsided posterior** (S4-4): a gamma shape (shape 3, scale 1.4), peak 2.8, mean 4.2, variance 5.88 (*for example*).
- **The two-humped posterior** (S4-7): 0.6 N(3.5, 0.9²) + 0.4 N(8.5, 0.9²); peak 3.5, mean 5.5, where the density is 0.087 of the peak (*for example*).
- **The coin with a prior** (S5-1, *illustration*): a prior worth twenty tosses of a fair coin (ten heads, ten tails) gives (7 + 10)/(10 + 20) = 0.57 for 7 heads in 10, and (70 + 10)/(100 + 20) = 0.67 for 70 in 100.

### Pause beats (4 s countdown ring each; questions and answers as the old outline has them)
1. **S2.7, A mean and a spread.** The sample is 2, 4, 4, 4, 6. What are m and s²? *(m = 4 and s² = 8/5 = 1.6.)*
2. **S3.5, Two points.** With N = 2, what does s² average to? *(σ²/2. The sample mean sits between the two points, so deviations measured from it are always too small.)*
3. **S4.6, Where does it land?** μ₀ = 7, σ₀² = 1, σ² = 4, N = 4 and m = 10. What is the Bayes estimate? *(The weights are 1 and 1, so 8.5.)*

---

## S0. Cold open (~1.0 min) *[§§ 4.2, 4.2.1: the coin]*

**S0.1: Seven heads in ten**
- Ten tosses of a coin; seven came up heads. Call the coin's chance of heads p. What is the best guess for p?
- For every possible p, ask how probable this exact sequence would be: `p⁷ (1 − p)³`. Plot it as p slides from 0 to 1. A fair coin, p = 1/2, gives `0.00098`: less than half the peak.
- The curve peaks at exactly p = 0.7 (`0.00222`). Pick the value that makes what you saw most likely: the idea the whole video carries.

*Voiceover (recorded, F01, 40.24 s; cues s1 10.88 · s2 31.28):*
> Here are ten tosses of a coin. Seven came up heads. The coin might not be fair, so call its chance of heads p. What's your best guess for p? {s1} One way to decide: for every possible p, ask how probable this exact sequence would be. With seven heads and three tails, that's p to the seventh, times one minus p cubed. Plot it as p slides from zero to one. A fair coin, p of a half, makes this sequence fairly unlikely. {s2} The curve peaks at exactly zero point seven. Pick the value that makes what you saw most likely. That idea carries this whole video.

*Animation, slide S0-1 · Seven heads in ten*
- The felt (recurring element 3) runs along the bottom. On "ten" (0.52 s) ten coins drop flat onto it one after another, H T H H H T H H T H, the last by "coin" (1.36 s): the ten tosses (recurring element 1), labelled *for example*. On "Seven" (2.32 s) the seven heads warm to gold and a caption reads *7 heads · 3 tails*. On "p" (7.52 s) a small blue tag `p = ?` hangs over the row.
- **The device: the tosses become the formula.** s1 (10.88 s). On "seven" (17.52 s) the seven heads lift out of the row one after another and each lands in a formula line as a factor `p`; the seven factors slide together into `p⁷` by "seventh" (20.40 s). On "three" (18.40 s) the three tails do the same, each a factor `(1 − p)`, closing into `(1 − p)³` by "cubed" (22.48 s). The row on the felt is empty; the sequence now lives in the formula.
- On "Plot" (23.48 s) axes draw at the right; a blue p cursor runs from 0 to 1, landing by "one" (25.76 s), and a teal pen draws `p⁷ (1 − p)³` just behind it (`evolvePath`). On "fair" (26.80 s) the cursor steps back to 0.5, a dot on the curve with the readout `0.00098`; on "unlikely" (30.48 s) a dim caption *less than half the peak*.
- s2 (31.28 s): on "peaks" (31.76 s) the cursor climbs to the top, a blue dashed drop line at 0.7 and the readout `0.00222`; on "seven" (33.68 s) the label `p̂ = 0.7`. On "likely" (36.72 s) the label is chalked onto the odds board (recurring element 2), bottom-left, as its first entry.

**S0.2: Title: As Likely as Possible**
- This is about estimating a distribution from a sample.
- Four stops: the likelihood and why we take its log; three distributions and their best guesses; how to judge a guess; what changes when you have a belief before the data arrive.

*Voiceover (recorded, F02, 20.24 s; cues s1 3.60):*
> This is about estimating a distribution from a sample. {s1} Four stops. The likelihood, and why we take its log. Three distributions you'll meet constantly, and what their best guesses turn out to be. How to judge a guess. And finally, what changes when you already have a belief before the data arrive.

*Animation, slide S0-2 · Title: As Likely as Possible*
- On "estimating" (0.72 s) the title *As Likely as Possible* sets centre-top; on "sample" (2.56 s) the subtitle, *Estimating a distribution from a sample*.
- **The device: a split-flap departures board, the video's only one.** s1 (3.60 s): below the title a four-row board of blank flaps; on "Four" (3.60 s) the row numbers 1–4 clack in. Each row's letters flap through the alphabet and stop only while it is being named: on "likelihood" (4.96 s) row 1, teal, *THE LIKELIHOOD*, with *+ ITS LOG* on "log" (7.04 s); on "Three" (8.00 s) row 2, gold, *THREE DISTRIBUTIONS*; on "judge" (13.68 s) row 3, rose, *JUDGING A GUESS*; on "belief" (18.00 s) row 4, lilac, *A BELIEF FIRST*.
- The board is still once row 4 settles; nothing else moves.

---

## S1. The parametric idea (~1.8 min) *[§§ 4.1–4.2]*

**S1.1: Assume the shape**
- A sample of numbers, drawn as a histogram. The parametric approach assumes the data come from a known family of shapes.
- Say the Gaussian bell: every bell in the family is pinned down by two numbers, the centre μ and the spread σ². Call them θ. Estimate θ, plug it in, and the whole distribution comes with it: here `N(0.87, 2.61)`.
- Anything computed from a sample is a **statistic**. For the Gaussian, the mean and the variance tell you everything: **sufficient statistics**.

*Voiceover (recorded, F03, 39.28 s; cues s1 10.24 · s2 21.36 · s3 29.64):*
> Here's a sample of numbers, drawn as a histogram. The parametric approach makes one bold assumption: the data come from a known family of shapes. {s1} Say, the Gaussian bell. Every bell in the family is pinned down by a couple of numbers, here the centre mu and the spread sigma squared. Call them theta. {s2} So instead of learning a whole curve, you only estimate theta, plug it in, and the entire distribution comes with it. {s3} Anything you compute from a sample is called a statistic. For the Gaussian, the mean and the variance tell you everything, so they're called sufficient statistics.

*Animation, slide S1-1 · Assume the shape*
- On "histogram" (2.32 s) eleven gold bars rise from the axis, left to right (82 values, *for example*). On "known" (8.40 s) a dashed grey outline of an unknown shape hovers over them with a "?".
- **The device: the family as a printed catalogue.** s1 (10.24 s): on "Gaussian" (10.92 s) a 4 × 4 sheet of small teal bell cards slides in at the right, a catalogue of the family; on "centre" (16.64 s) its column header `μ` lights and the bells visibly step right across each row; on "spread" (18.12 s) the row header `σ²` lights and they visibly widen down each column; on "theta" (20.32 s) one card's corner tag reads `θ = (μ, σ²)`.
- s2 (21.36 s): on "estimate" (24.48 s) the card at μ = 0.87, σ² = 2.61 is pulled from the sheet (the others dim) and laid over the histogram, growing to the plot's size, its bell blue, its body and tails drawn muted; on "plug" (25.88 s) the two numbers drop into `N(μ, σ²)`, which reads `N(0.87, 2.61)`. **`vibrance`, the video's only one:** on "entire" (27.12 s) vibrance rises from 0 and the muted bell floods with colour from its peak out to both tails in ~1.5 s, done by "it" (28.80 s), and stays.
- s3 (29.64 s): on "statistic" (32.00 s) a slate card, *statistic: anything computed from a sample*; on "mean" (34.40 s) `m = 0.87` and on "variance" (34.96 s) `s² = 2.61` light on it. On "everything" (36.16 s) the histogram's bars fade to faint outlines while the bell and the two numbers stay bright: two numbers carry the picture. On "sufficient" (37.68 s) the card's label: *sufficient statistics*.

**S1.2: The likelihood**
- How well does one setting of θ fit the sample? Read off the density's height at each point.
- If the points were drawn independently from the same distribution, their joint probability is the product of those heights: `l(θ | X) = ∏ₜ p(xᵗ | θ)`. At μ = 0.8: `0.150 × 0.333 × 0.397 × 0.352 × 0.171 = 1.2 × 10⁻³`.
- Shift the bell to μ = 3.2 and most points sit in its tail: the product shrinks to `5.2 × 10⁻¹⁰`. Read the likelihood as a function of θ, with the data held fixed; maximum likelihood finds the θ where it is largest (here μ = 0.78, the points' average).

*Voiceover (recorded, F04, 37.12 s; cues s1 20.96 · s2 27.68):*
> How well does one setting of theta fit the sample? Take each data point, and read off how high the density is there. Assuming the points were drawn independently, from the same distribution, their joint probability is the product of those heights. That product is the likelihood of theta: l of theta given X. {s1} Shift the bell, and the heights change. Here most points end up in the tail, so the product shrinks. {s2} So read the likelihood as a function of theta, with the data held fixed. Maximum likelihood estimation means: find the theta where it's largest.

*Animation, slide S1-2 · The likelihood*
- Five gold points on the x-axis under a blue bell, μ = 0.8, σ = 1 (*for example*). On "high" (6.00 s) a blue stick rises from each point to the bell, its height in small mono beside it: 0.150, 0.333, 0.397, 0.352, 0.171.
- **The device: the likelihood as an accumulator bet.** On "product" (13.84 s) the five sticks lift off the plot and hang in a row at the right, joined by `×`, like the five legs of an accumulator: a caption *illustration: every leg must come in*. On "heights" (14.64 s) the row resolves to `= 1.2 × 10⁻³`; on "likelihood" (16.80 s) the label `l(θ | X) = ∏ₜ p(xᵗ | θ)` sets above it.
- s1 (20.96 s): on "Shift" (20.96 s) the bell slides right to μ = 3.2, and the sticks on the plot and the legs in the row shrink with it, live. On "tail" (25.44 s) the leftmost stick is almost nothing, `0.0003`, its leg rose; on "shrinks" (26.64 s) the row's product reads `5.2 × 10⁻¹⁰`, rose. The bell is drawn rose while it is the worse θ.
- s2 (27.68 s): on "function" (29.36 s) the bell sweeps once from μ = −1 to μ = 3, and beneath the plot a teal trace draws the product against θ as it goes: the likelihood curve. On "fixed" (31.68 s) the five gold points darken their outlines and a dim label reads *the data stay put*. On "largest" (36.56 s) a blue mark lands on the trace's summit, `θ = 0.78`, and the bell returns there.

**S1.3: Take the log**
- In practice maximise the log likelihood: `L(θ | X) = log l(θ | X) = Σₜ log p(xᵗ | θ)`, the log of a product is the sum of the logs.
- The log is increasing, so the θ that makes the likelihood largest also makes its log largest: the peak does not move. For the coin, both `l(p)` and `log l(p)` peak at p = 0.7 (`log l(0.7) = −6.11`, `log l(0.5) = −6.93`).
- And the algebra gets kinder: a sum differentiates term by term, and the exponent in a density like the Gaussian comes straight down.

*Voiceover (recorded, F05, 33.44 s; cues s1 11.04 · s2 20.08):*
> In practice we maximise the log of the likelihood instead. Capital L of theta is the log of the product, which is the sum of the logs of the individual densities. {s1} Log is an increasing function, so whatever theta makes the likelihood largest also makes its log largest. The peak doesn't move. {s2} And the log makes the algebra kinder. The product becomes a sum, which is easy to differentiate term by term. And many densities, the Gaussian among them, have an exponent, which the log brings straight down.

*Animation, slide S1-3 · Take the log*
- **Callback: S1-2's accumulator row** returns on "log" (2.00 s): five factors joined by `×`. **The device for this step: the operators turn over.** On "sum" (8.00 s) each `×` flips edge-on and comes back as a `+`, and each factor gains a `log` in front; on "densities" (9.68 s) the row contracts into `Σₜ log p(xᵗ | θ)`, under `L(θ | X) = log l(θ | X)`.
- s1 (11.04 s): the coin's curve `l(p) = p⁷(1 − p)³` (teal) is drawn on an axis, and under the axis a horizontal strip whose brightness at each p is l(p) divided by its peak, dark almost everywhere and bright only near 0.7 (*illustration: brightness = likelihood*). A gold hairline marks the brightest point.
- **`curves`, the video's only one.** On "increasing" (11.84 s) a small tone-curve inset beside the strip draws a log-shaped curve, rising steeply then bending over, and the curves effect applies that curve to the strip over ~2 s: the dark stretches lift into visible greys, the bright patch stays the brightest, and the gold hairline does not move. On "largest" (17.20 s) a caption: *an increasing remap: the brightest stays brightest*. On "move" (19.12 s) the blue `log l(p)` curve draws on its own axis beside the teal one, its peak on the same hairline at 0.7. The strip holds its new tones without further motion and fades at s2.
- s2 (20.08 s): three ticks build along the bottom: on "sum" (23.84 s) ✓ *a product becomes a sum*; on "differentiate" (25.44 s) ✓ *term by term*; on "exponent" (30.32 s) ✓ *exponents come down* (shown in S2-5).

---

## S2. Three distributions (~3.8 min) *[§§ 4.2.1–4.2.3]*

**S2.1: Bernoulli: one yes or no**
- A Bernoulli variable is a single yes or no: 1 with probability p, 0 with probability 1 − p.
- Both cases in one line: `P(x) = pˣ (1 − p)¹⁻ˣ`, x ∈ {0, 1}. Put in x = 1 and get p; put in x = 0 and get 1 − p.
- `E[X] = 1·p + 0·(1 − p) = p` and `Var(X) = p(1 − p)`; for p = 0.7, 0.21. Two classes, positive or negative, is exactly this.

*Voiceover (recorded, F06, 34.32 s; cues s1 23.84):*
> First, the simplest case. A Bernoulli variable is a single yes or no: one with probability p, zero with probability one minus p. One compact way to write both cases is p to the x, times one minus p to the one minus x. Plug in x equals one, and you get p; plug in zero, and you get one minus p. {s1} Its expected value is just p, and its variance is p times one minus p. Two classes, positive or negative, is exactly this situation.

*Animation, slide S2-1 · Bernoulli: one yes or no*
- On "yes" (4.40 s) two bars rise: x = 1, gold, height 0.7, and x = 0, dim, height 0.3 (*here p = 0.7, for example*). On "one" (5.96 s) the x = 1 bar brightens; on "zero" (7.92 s) the x = 0 bar.
- **The device: the exponent as a switch.** On "compact" (11.12 s) `P(x) = pˣ (1 − p)¹⁻ˣ` writes, the two `x` slots drawn as small open sockets. On "Plug" (17.68 s) a gold `1` drops into both sockets: `p¹ (1 − p)⁰`; on "get" (19.76 s) the `(1 − p)⁰` factor dims and collapses into a grey `1`, leaving `p`, and the x = 1 bar flashes once.
- On "zero" (21.20 s) the `1` pops out and a `0` drops in: `p⁰ (1 − p)¹`; the `p⁰` collapses to a grey `1`, and on "minus" (22.64 s) `1 − p` remains while the x = 0 bar flashes.
- s1 (23.84 s): on "expected" (24.24 s) `E[X] = 1·p + 0·(1 − p) = p` builds and a blue tick marks 0.7 on the bars' axis; on "variance" (26.56 s) `Var(X) = p(1 − p) = 0.21`. On "classes" (30.08 s) the bars' labels change from `1` and `0` to *positive* and *negative*.

**S2.2: The fraction of heads**
- N tosses, each 0 or 1. `L(p | X) = Σₜ xᵗ log p + (N − Σₜ xᵗ) log(1 − p)`: the number of heads times log p, plus the number of tails times log(1 − p).
- To find the peak, set `dL/dp = Σₜ xᵗ/p − (N − Σₜ xᵗ)/(1 − p) = 0`.
- Solve: `p̂ = Σₜ xᵗ / N`, the fraction of heads. For the coin, 7/10 = 0.7: maximum likelihood gives back the common-sense estimate.

*Voiceover (recorded, F07, 37.84 s; cues s1 20.16 · s2 24.96):*
> Now take N tosses, each a zero or a one. The log likelihood is the sum of x t, times log p, plus N minus that sum, times log of one minus p. In words: the number of heads times log p, plus the number of tails times log of one minus p. {s1} To find the peak, differentiate with respect to p and set it to zero. {s2} Solve, and p hat is the sum of the x t, over N. The fraction of heads. For our coin, seven over ten. Maximum likelihood gave back exactly the estimate your common sense would have.

*Animation, slide S2-2 · The fraction of heads*
- The ten tosses (recurring element 1) lie on the felt under the formula. On "sum" (5.76 s) each coin gets its `xᵗ` above it, `1` for a head and `0` for a tail. On "heads" (14.56 s) the seven heads slide up under `log p` and a `7` takes the place of `Σₜ xᵗ`; on "tails" (17.20 s) the three tails slide under `log(1 − p)` with a `3`: `L = 7 log p + 3 log(1 − p)`.
- **The device: a tangent that levels off at the top.** s1 (20.16 s): the blue curve `L(p)` (the log curve from S1-3) on its axis. On "differentiate" (21.60 s) a short straight tangent sets on the curve at p = 0.2, its slope readout `dL/dp = 31.3`, and rides rightward up the curve, tilting less and less as its readout falls; on "zero" (24.00 s) it lies flat at the top, `dL/dp = 0`, at p = 0.7.
- s2 (24.96 s): on "Solve" (24.96 s) a green box sets at the tangent's foot, `p̂ = Σₜ xᵗ / N`. On "fraction" (29.52 s) the coins rearrange into a fraction: the seven heads in a row above a bar, all ten below it; on "seven" (32.00 s) it reads `7/10 = 0.7`.
- On "common" (36.48 s) the odds board's `p̂ = 0.7` gets a green ✓ and `= 7/10` beside it.

**S2.3: The estimate is random too**
- p̂ is computed from a sample, so it is random too: another ten tosses might give five heads, or nine.
- With true p = 0.7 and ten tosses, p̂ spreads widely: between 0.5 and 0.9 in 92% of samples. With a hundred tosses it piles up around 0.7: within 0.65–0.75 in 77%.
- The spread shrinks like one over √N: `√(p(1 − p)/N)` is 0.145 for N = 10 and 0.046 for N = 100. (This number is added; the source only says the spread is expected to decrease.)

*Voiceover (recorded, F08, 33.60 s; cues s1 18.96):*
> But p hat is computed from a sample, so it's a random quantity too. Toss another ten coins and you might get five heads, or nine. Here's how p hat spreads over many repeats when the true p is zero point seven: anywhere from about a half to nine tenths is quite common. {s1} With a hundred tosses per sample, it piles up tightly around zero point seven. The spread shrinks like one over the square root of N: about zero point one four for ten tosses, and under zero point zero five for a hundred.

*Animation, slide S2-3 · The estimate is random too*
- **The device: a dice cup that pours a fresh sample.** On "Toss" (5.12 s) a brass-grey dice cup tips over the felt and pours ten coins: five heads, a blue readout `p̂ = 0.5`. On "nine" (8.48 s) the cup sweeps them up and pours again: nine heads, `p̂ = 0.9` (both *for example*).
- On "spreads" (10.80 s) a histogram of p̂ for N = 10 builds bar by bar from the exact binomial probabilities (computed, not simulated), the 0.7 bar tallest at 0.27; on "seven" (14.32 s) a gold dashed line at the true 0.7. On "anywhere" (15.12 s) the bars from 0.5 to 0.9 brighten under a bracket, *92% of samples*.
- s1 (18.96 s): on "hundred" (19.24 s) a larger cup pours a hundred small coins in one sweep (*one pour, for example*). On "piles" (21.24 s) a second histogram builds beside the first on the same p̂ axis: 101 thin bars bunched round 0.7, a bracket over 0.65–0.75, *77%*.
- On "square" (26.08 s) `spread = √(p(1 − p)/N)` sets between them; on "one" (28.72 s) a ± bracket under the left histogram, `≈ 0.145`; on "under" (30.88 s) one under the right, `≈ 0.046`.

**S2.4: Multinomial: one of K**
- With more than two outcomes, K classes or the six faces of a die, the Bernoulli grows into the multinomial: each state has its own probability, and they add up to one.
- Record each experiment as K indicators: 1 for the state that happened, 0 everywhere else. A roll that showed 3 is `xᵗ = (0, 0, 1, 0, 0, 0)`.
- The estimate for each state is its count over N: `p̂ᵢ = Σₜ xᵢᵗ / N`. Sixty rolls with counts 8, 11, 9, 12, 10, 10 give p̂₄ = 12/60 = 0.2. Treat each state as its own Bernoulli, or maximise the log likelihood with `Σᵢ pᵢ = 1`.

*Voiceover (recorded, F09, 37.76 s; cues s1 12.32 · s2 19.36):*
> With more than two outcomes, say K classes, or the six faces of a die, the Bernoulli grows into the multinomial. Each state has its own probability, and they add up to one. {s1} Record each experiment as K indicators: a one for the state that happened, zeros everywhere else. {s2} The maximum likelihood estimate for each state's probability is the number of times it came up, divided by N. Again, the obvious answer. You can get it by treating each state as its own Bernoulli, or by maximising the log likelihood directly, with the constraint that the p's sum to one.

*Animation, slide S2-4 · Multinomial: one of K*
- On "die" (4.64 s) a die (CSS 3D) tumbles onto the felt and comes to rest showing 3. On "multinomial" (6.88 s) six empty bars labelled 1–6 stand beside it; on "one" (11.44 s) a bracket over them reads `p₁ + … + p₆ = 1`.
- **The device: the die unfolds into its indicator vector.** s1 (12.32 s): on "indicators" (14.32 s) the cube opens flat into its net, and the net's six faces slide into a single row in face order 1–6. On "one" (15.60 s) face 3 lights gold with a `1` beneath it; on "zeros" (17.44 s) the other five go dark, each with a `0`: the row reads `xᵗ = (0, 0, 1, 0, 0, 0)`.
- s2 (19.36 s): on "number" (23.12 s) the six bars fill to 8, 11, 9, 12, 10, 10 (*60 rolls, for example*); on "divided" (24.72 s) each count becomes a fraction, `8/60` … `10/60`, and bar 4 reads `12/60 = 0.2`. On "obvious" (27.12 s) the odds board gets `p̂ᵢ = countᵢ / N`.
- On "Bernoulli" (31.16 s) bar 4 alone is outlined against the other five, *face 4, or not*. On "sum" (36.80 s) the six bars tip over and lie end to end in one strip whose length reads `60/60 = 1`.

**S2.5: Gaussian: a bell**
- The Gaussian, or normal, density: mean μ, variance σ²: `p(x) = 1/(√(2π) σ) · exp[−(x − μ)²/(2σ²)]`, a bell centred at μ with a width set by σ.
- Take the log of the product over N points and the exponent comes down: `L(μ, σ | X) = −(N/2) log 2π − N log σ − Σₜ (xᵗ − μ)²/(2σ²)`.

*Voiceover (recorded, F10, 30.72 s; cues s1 14.56):*
> The third, and the one you'll see most, is the Gaussian, or normal, density. Mean mu, variance sigma squared. Here's its formula: the familiar bell, centred at mu, with a width set by sigma. {s1} Take the log of the product over a sample of N points, and the exponent comes down. The log likelihood is minus N over two log two pi, minus N log sigma, minus the sum of squared distances from mu, divided by two sigma squared.

*Animation, slide S2-5 · Gaussian: a bell*
- On "density" (4.80 s) a blue bell draws; on "Mean" (5.68 s) a μ line drops at its centre; on "variance" (6.64 s) a teal σ arrow runs one width out from it.
- On "formula" (9.12 s) the density's formula writes above. On "centred" (11.48 s) its `(x − μ)` lights together with the μ line; on "width" (12.72 s) both σ's in it light together with the arrow.
- **The device: the exponent comes down.** s1 (14.56 s): on "product" (15.44 s) the formula fans out into a short deck of N copies, slightly offset (*N points*). On "exponent" (18.00 s) every copy's exponent `−(xᵗ − μ)²/(2σ²)` drops out of the superscript onto the baseline and the `exp` fades; by "down" (18.96 s) the copies have merged into one line.
- The terms of L then land one by one: on "two" (22.56 s) `−(N/2) log 2π`; on "sigma" (25.12 s) `− N log σ`, the N copies' `1/σ` factors filing into the N; on "sum" (26.48 s) `− Σₜ (xᵗ − μ)²/(2σ²)`, the dropped exponents stacking into the Σ.

**S2.6: Sample mean and sample spread**
- Set the partial derivatives with respect to μ and σ to zero, and out come two familiar estimates: `m = Σₜ xᵗ / N`, the sample average, and `s² = Σₜ (xᵗ − m)² / N`, the average squared distance from m.
- On a sample (eight points, *for example*), m = 3.25 sits in the middle of the points and s = 1.31 measures how far they typically stray (s² = 1.73).
- Greek letters (μ, σ) are the population's true values; Roman letters (m, s) are what we compute from the sample.

*Voiceover (recorded, F11, 30.40 s; cues s1 13.52 · s2 20.08):*
> Set the partial derivatives with respect to mu and sigma to zero, and out come two estimates you've known for years. m, the sample average. And s squared, the average squared distance from m. {s1} On a sample, m sits in the middle of the points, and s measures how far they typically stray. {s2} A note on notation: Greek letters, mu and sigma, are the true values of the population. Roman letters, m and s, are what we compute from the sample.

*Animation, slide S2-6 · Sample mean and sample spread*
- **The device: two cuts through a hill.** On "partial" (0.40 s) the log likelihood over (μ, σ) stands as a wire-mesh hill in CSS 3D, tilted toward the viewer (*illustration*, computed from the eight points below). On "mu" (2.24 s) a translucent blue plane slices the hill along μ and shows its cut curve; on "sigma" (2.80 s) a teal plane slices it along σ; on "zero" (3.52 s) both cut curves get a short level bar at their tops, which meet at the summit.
- On "average" (8.64 s) the summit's μ reading drops into a green box, `m = Σₜ xᵗ / N`; on "distance" (11.84 s) its σ reading into a second, `s² = Σₜ (xᵗ − m)² / N`. The hill fades.
- s1 (13.52 s): eight gold points on a line. On "middle" (15.48 s) a blue line drops at m = 3.25; on "stray" (18.80 s) teal arrows open to ±s = 1.31 either side of it.
- s2 (20.08 s): on "Greek" (22.00 s) `μ` and `σ` set on a slate tag, *the population*; on "Roman" (26.56 s) `m` and `s` slide out from beneath them onto a gold-edged tag, *the sample*. On "sample" (30.00 s) the odds board gets `m` and `s²`.

**S2.7: Pause: a mean and a spread**
- The sample is 2, 4, 4, 4, 6. What are m and s²? *(pause beat 1, 4 s)*
- The sum is 20, so m = 20/5 = 4. The squared distances from 4 are 4, 0, 0, 0, 4; they add to 8, and `s² = 8/5 = 1.6`.

*Voiceover (recorded, F12, 25.24 s; cues s1 11.08; gap 4.0 s at 7.08):*
> Try one. The sample is two, four, four, four, six. What are m and s squared? <gap 4> {s1} The sum is twenty, so the sample mean is four. The squared distances from four are four, zero, zero, zero, and four. They add to eight, and dividing by five gives one point six.

*Animation, slide S2-7 · Pause: a mean and a spread*
- **The device: the sample as five dice, their pips poured and levelled.** On "sample" (1.12 s) five dice roll onto the felt and settle in turn as the numbers are said: on "two" (2.08 s) a 2, on "four" (2.64 s) a 4, then two more 4s, on "six" (4.04 s) a 6; a number line under them marks the values. On "squared" (6.32 s) a question card, centre-top and clear of the corner: *Sample 2, 4, 4, 4, 6. What are m and s²?*
- The countdown ring (recurring element 4) empties from 7.08 s to 11.08 s, the only thing that moves.
- s1 (11.08 s): on "twenty" (11.96 s) every pip flies out of the dice into one gold heap, `20`; on "four" (13.96 s) the heap levels into five equal columns of four, `m = 20/5 = 4`, and a blue line drops at 4 on the number line.
- Under each die its squared distance from 4 appears as it is said: on "four" (17.24 s) `4`, on "zero" (17.88 s) `0`, on "zero" (18.60 s) `0`, on "zero" (19.58 s) `0`, on "four" (20.12 s) `4`. On "eight" (21.56 s) they add to `8`; on "one" (23.96 s) the green answer `s² = 8/5 = 1.6`.

---

## S3. Judging an estimator (~2.8 min) *[§ 4.3]*

**S3.1: Bias and variance**
- An estimator d(X) is a rule that turns a sample into a guess for θ. Every new sample gives a new guess: d₁, d₂, ….
- Two things can go wrong. Their centre E[d] can sit off the true θ: that offset is the **bias**, `E[d] − θ`. And they can scatter widely around their own centre: the **variance**. (Seven guesses with θ = 6, *for example*: E[d] = 4.81, bias −1.19, variance 0.61.)
- You can have either problem, both, or neither; we want both small.

*Voiceover (recorded, F13, 33.76 s; cues s1 28.68):*
> So how good is an estimator? Call it d of X: some rule that turns a sample into a guess for theta. Since every new sample gives a new guess, picture many guesses, d one, d two, and so on. Two things can go wrong. Their centre, the expected value of d, can sit off the true theta. That offset is the bias. And they can scatter widely around their own centre. That's the variance. {s1} You can have either problem, both, or neither. We'd like both to be small.

*Animation, slide S3-1 · Bias and variance*
- A long felt betting strip carries a number line 3–7, with the true θ = 6 as a gold post (*for example*). On "rule" (4.96 s) a small slate box `d` beside it takes in a sample card and pushes out a number.
- **The device: a croupier's rake placing each guess.** On "d" (12.64 s) a brass rake slides a blue chip onto the strip at 3.6, labelled `d₁`; on "two" (13.60 s) a second at 4.1, `d₂`; on "so" (14.24 s) five more in quick succession (4.4, 4.9, 5.1, 5.6, 6.0).
- On "centre" (17.28 s) a hollow blue ring settles at the chips' average, `E[d] = 4.81`; on "off" (20.24 s) the gap from it to the gold post shades rose; on "bias" (23.28 s) a rose arrow across the gap, `bias = E[d] − θ = −1.19`. On "scatter" (24.96 s) a blue bracket spans the chips; on "variance" (27.60 s) `variance = 0.61`.
- s1 (28.68 s): the strip shrinks to the top and four small strips form a 2 × 2 below, labelled low/high bias × low/high variance, each with five chips raked on. On "either" (29.20 s) the two one-problem strips light; on "both" (30.36 s) the both-problems strip; on "neither" (30.88 s) the neither strip; on "small" (32.96 s) that one keeps a green outline and the others dim.

**S3.2: Mean square error**
- One number for both: the **mean square error** `r(d, θ) = E[(d − θ)²]`, the expected squared distance from the truth over all samples you might have drawn.
- Add and subtract E[d] inside the square, and it splits cleanly: `E[(d − E[d])²] + (E[d] − θ)²`, the variance plus the bias squared.
- The cross term `2(E[d] − θ) · E[d − E[d]]` vanishes, because d minus its own expected value averages to zero. So error = variance + bias². For S3-1's guesses: 2.02 = 0.61 + 1.41.

*Voiceover (recorded, F14, 32.00 s; cues s1 10.88 · s2 22.64):*
> To put a single number on it, use the mean square error: the expected squared distance between the estimate and the truth, averaged over all the samples you might have drawn. {s1} Add and subtract the expected value of d inside the square, and it splits cleanly into two pieces. The first is the variance of d. The second is the bias, squared. {s2} The cross term disappears, because d minus its own expected value averages to zero. So error equals variance plus bias squared.

*Animation, slide S3-2 · Mean square error*
- On "mean" (2.40 s) `r(d, θ) = E[(d − θ)²]` sets at the top. **Callback: S3-1's chips** return on their strip; on "truth" (7.04 s) a thin rose line runs from each chip to the gold θ post; on "drawn" (9.96 s) the readout `2.02`.
- s1 (10.88 s): on "subtract" (11.28 s) a ghost `− E[d] + E[d]` slides into the bracket, `(d − E[d] + E[d] − θ)²`; on "splits" (14.96 s) the bracket opens into two pieces. On "variance" (18.32 s) the first lights blue, `E[(d − E[d])²] = 0.61`; on "bias" (20.88 s) the second rose, `(E[d] − θ)² = 1.41`.
- **The device: the error as a right triangle.** Under the formula, as the first piece lights, a blue leg draws, length √0.61 = 0.78 (the spread); on "squared" (21.64 s) a rose leg of length 1.19 (the bias) draws from its end, the corner between them still loose. On "cross" (22.80 s) a dim middle term `2(E[d] − θ) · E[d − E[d]]` appears between the two pieces; on "zero" (27.60 s) its second factor reads `0`, the term greys out, and at that moment the corner closes into a square right-angle mark.
- On "error" (28.88 s) the hypotenuse draws, `√2.02 = 1.42`, labelled *√error*; on "squared" (31.28 s) the line `error = variance + bias²` sets under it, with the caption *illustration: no cross term, so the two parts add like the sides of a right triangle*.

**S3.3: The sample mean is unbiased**
- `E[m] = E[Σₜ xᵗ / N] = (1/N) Σₜ E[xᵗ] = μ`: m is unbiased. Some samples land high, some low, but on average it's right.
- `Var(m) = σ²/N`, which goes to zero as N grows. An unbiased estimate whose spread shrinks to nothing must close in on the true value: m is **consistent**.

*Voiceover (recorded, F15, 28.56 s; cues s1 15.84):*
> Let's test the sample mean. Its expected value is the expected value of the average, which is the average of the expected values, which is mu. So m is unbiased: some samples land high, some low, but on average it's right. {s1} Its variance is sigma squared over N, which goes to zero as N grows. An unbiased estimate whose spread shrinks to nothing has to close in on the true value. That's called consistent.

*Animation, slide S3-3 · The sample mean is unbiased*
- The derivation builds term by term: on "average" (4.80 s) `E[Σₜ xᵗ / N]`; on "values" (7.28 s) `= (1/N) Σₜ E[xᵗ]`; on "mu" (8.40 s) `= μ`; on "unbiased" (10.32 s) a green ✓ *unbiased*.
- On "high" (12.40 s) three short blue ticks appear above μ on a line, on "low" (13.28 s) three below, and on "right" (15.12 s) a small blue caret settles exactly on μ, their average.
- **The device: one bell, squeezed by N.** s1 (15.84 s): on "variance" (16.08 s) a blue bell of m's spread for N = 4 rises over μ, width labelled `σ/2`. On "zero" (19.12 s) an N readout beside it steps 4 → 16 → 64, and at each step the bell narrows and rises (its area held at 1), width `σ/4`, then `σ/8`, leaving a faint outline of each earlier width. On "nothing" (23.76 s) it is a tall spike on μ.
- On "consistent" (27.52 s) the green label *consistent: closes in on μ*.

**S3.4: The sample variance runs low**
- Expand the square: `E[s²] = (Σₜ E[(xᵗ)²] − N · E[m²]) / N`.
- Two facts from "variance = mean square − squared mean": `E[(xᵗ)²] = σ² + μ²` and `E[m²] = σ²/N + μ²`.
- Plug in and the μ² terms cancel: `E[s²] = ((N − 1)/N) σ²`, not σ². On average s² is a little too small. `(N/(N − 1)) s²` is unbiased; for large N the difference hardly matters: s² is **asymptotically unbiased**.

*Voiceover (recorded, F16, 48.64 s; cues s1 11.68 · s2 25.92 · s3 37.68):*
> Now the sample variance. Expand the square, and its expected value is the sum of the expected squares, minus N times the expected square of m, all over N. {s1} Two facts from variance equals mean square minus squared mean: each x t squared averages to sigma squared plus mu squared, and m squared averages to sigma squared over N plus mu squared. {s2} Plug them in, and the mu squared terms cancel, leaving N minus one, over N, times sigma squared. Not sigma squared. On average s squared is a little too small. {s3} Multiply by N over N minus one and the bias is gone. For large N the difference hardly matters: an estimator like this is called asymptotically unbiased.

*Animation, slide S3-4 · The sample variance runs low*
- On "Expand" (2.00 s) line 1 builds: `E[s²] = (Σₜ E[(xᵗ)²] − N · E[m²]) / N`, with its two expectations drawn as open slots.
- s1 (11.68 s): on "variance" (12.64 s) a slate card `Var = E[x²] − (E[x])²`, which turns into `E[x²] = Var + (E[x])²`; on "each" (16.16 s) a gold card `E[(xᵗ)²] = σ² + μ²`; on "m" (21.12 s) a second, `E[m²] = σ²/N + μ²`.
- s2 (25.92 s): on "Plug" (25.92 s) the two cards slot into line 1's slots; on "cancel" (28.08 s) the `+ μ²` and the `− μ²` meet and both strike out; on "leaving" (28.84 s) the line resolves to `((N − 1)/N) σ²`; on "Not" (32.96 s) a rose `≠ σ²`. On "small" (36.56 s) a small panel appears beneath: two swatches of sample tiles shaded by each value's distance from its centre (*illustration: shade = distance from the centre, so contrast stands for spread*): left *the population*, at full contrast; right *s², measured from the sample's own centre, N = 3*, at contrast √(2/3) ≈ 0.82, visibly flatter.
- **`contrast`, the video's only one.** s3 (37.68 s): on "Multiply" (37.68 s) `× N/(N − 1) = × 3/2` slides under the right swatch and the contrast effect raises its contrast back to the left's over ~1.5 s; on "gone" (41.20 s) the two swatches match and a green box sets, `(N/(N − 1)) s²`, *unbiased*. On "large" (42.32 s) the factor's N steps 3 → 10 → 100 and it reads 1.5, 1.11, 1.01; on "asymptotically" (46.64 s) the label *asymptotically unbiased*.

**S3.5: Pause: two points**
- If every sample has just two points, what does s² average to? *(pause beat 2, 4 s)*
- One half of σ², since (N − 1)/N = 1/2. The sample mean m always sits exactly between the two points, so they always look closer to it than to the true mean μ: measuring spread from the sample's own centre underestimates it.

*Voiceover (recorded, F17, 27.39 s; cues s1 9.87; gap 4.0 s at 5.88):*
> Quick one. If every sample has just two points, what does s squared average to? <gap 4> {s1} One half of sigma squared, since N minus one over N is a half. The reason: m always sits exactly between the two points, so they always look closer to it than to the true mean mu. Measuring spread from the sample's own centre underestimates it.

*Animation, slide S3-5 · Pause: two points*
- On "two" (2.56 s) two gold points drop onto a line (3 and 6, *for example*), and a gold dashed post marks the true mean μ = 5. On "average" (4.96 s) the question card, centre-top and clear of the corner: *With N = 2, what does s² average to?*
- The countdown ring empties from 5.88 s to 9.87 s, the only thing that moves.
- s1 (9.87 s): on "half" (10.11 s) the green answer `σ²/2`; on "since" (11.87 s) `(N − 1)/N = 1/2` beside it.
- **The device: the centre that always splits the difference.** On "between" (18.15 s) a blue m marker snaps to 4.5, exactly halfway, and both points hang from it by equal teal threads of 1.5. On "closer" (20.51 s) rose dashed threads run from both points to μ, lengths 2 and 1. On "mu" (22.43 s) the sums of squares set under each: from m, `1.5² + 1.5² = 4.5`; from μ, `2² + 1² = 5`. On "underestimates" (25.95 s) the m side is marked *always the smaller*.

---

## S4. Adding a prior (~4.0 min) *[§ 4.4]*

**S4.1: A belief before the data**
- Sometimes you know something before the sample: an expert says θ is about 7, and is 90% sure it's between 5 and 9. It doesn't pin θ down, but it helps, especially with a small sample.
- Treat θ as a random variable and write the belief as a **prior density** p(θ).
- A normal centred at 7 fits. 90% of a normal lies within 1.64 standard deviations, so `1.64 σ₀ = 2 ⇒ σ₀ ≈ 1.22`, and `p(θ) = N(7, 1.22²)`.

*Voiceover (recorded, F18, 35.12 s; cues s1 21.28):*
> Sometimes you know something before you look at a sample. Maybe an expert tells you theta is roughly seven, and they're ninety percent sure it's between five and nine. That doesn't pin theta down, but it's useful, especially when the sample is small. So treat theta itself as a random variable, and write that belief as a prior density. {s1} A normal centred at seven fits. Ninety percent of a normal lies within one point six four standard deviations, so one point six four sigma zero equals two, and sigma zero is about one point two two.

*Animation, slide S4-1 · A belief before the data*
- **The device: a belief quoted as odds.** On "expert" (4.24 s) a quote card, *"θ is about 7"*, slides across the desk; on "seven" (6.16 s) a lilac tick marks 7 on a θ axis from 2 to 12. On "ninety" (7.24 s) the odds board chalks the belief as a price, `5 ≤ θ ≤ 9: 9 to 1 on`, with a dim note *90% = 9 to 1 on*; on "nine" (9.48 s) the band from 5 to 9 is shaded faintly on the axis.
- On "random" (17.20 s) the tick at 7 loosens into a soft lilac haze of possible positions across the band; on "density" (20.44 s) the haze condenses into a curve, `p(θ)`.
- s1 (21.28 s): on "normal" (21.56 s) the curve settles as a normal centred at 7. On "ninety" (23.88 s) the band 5–9 fills under the curve and reads `90%` as it fills. On "one" (25.92 s) two brackets of length `1.64 σ₀` reach out from 7, one each side; on "two" (31.60 s) their ends meet 5 and 9, `1.64 σ₀ = 2`. On "one" (33.76 s) `σ₀ ≈ 1.22` and `p(θ) = N(7, 1.22²)` set in lilac.

**S4.2: Prior times likelihood**
- Bayes' rule for θ itself: `p(θ | X) = p(X | θ) p(θ) / p(X)`. The posterior, the density of θ after seeing the sample, is likelihood times prior over the probability of the data.
- The prior centred at 7 (σ₀ ≈ 1.22, from S4-1), and what the data say alone: a likelihood peaking at 10 (spread 1, *for example*).
- Multiply, renormalise: the posterior lands in between, at 8.79, and is narrower than either (spread 0.77, against 1.22 and 1), because two sources of information agree on a smaller range than each alone.

*Voiceover (recorded, F19, 30.08 s; cues s1 12.24 · s2 19.52):*
> Bayes' rule now applies to theta itself. The posterior, the density of theta after seeing the sample, is the likelihood times the prior, divided by the probability of the data. {s1} Here's the prior again, centred at seven, and here's what the data say on their own: a likelihood peaking at ten. {s2} Multiply them, renormalise, and the posterior lands in between, and it's narrower than either, because two sources of information agree on a smaller range than each alone.

*Animation, slide S4-2 · Prior times likelihood*
- On "rule" (0.56 s) the formula writes. Its parts take their colours as they are named: on "posterior" (3.28 s) the left side lilac; on "likelihood" (7.44 s) `p(X | θ)` teal; on "prior" (8.72 s) `p(θ)` lilac; on "data" (11.20 s) `p(X)` slate, with a dim note *a constant: it makes the area 1*.
- s1 (12.24 s): on "prior" (12.64 s) the dashed lilac prior from S4-1 draws at 7; on "ten" (18.56 s) the teal likelihood draws at 10.
- **The device: the overlap lifts out.** s2 (19.52 s): on "Multiply" (19.52 s) the region where both curves have height, between them, is faintly tinted, and their pointwise product draws there as a low lilac sliver, barely off the axis. On "renormalise" (20.60 s) the sliver springs up to unit area: a solid lilac posterior. On "between" (22.96 s) its centre is labelled `8.79`.
- On "narrower" (24.28 s) three width bars line up under the plot: prior `1.22`, likelihood `1`, posterior `0.77`. On "agree" (27.36 s) the posterior's bar brightens, *where both agree*.

**S4.3: Predict with every θ**
- The fully Bayesian prediction for a new x picks no single θ: it averages the prediction of every θ, weighted by how probable that θ now is: `p(x | X) = ∫ p(x | θ) p(θ | X) dθ`.
- The integral is usually hard to evaluate unless the posterior has a convenient form, so in practice the posterior is often squeezed down to one representative value.

*Voiceover (recorded, F20, 26.40 s; cues s1 14.64):*
> With a posterior in hand, the fully Bayesian prediction for a new x doesn't pick a single theta at all. It averages the prediction of every theta, weighted by how probable that theta is now. That's this integral. {s1} The trouble is that the integral is usually hard to evaluate, unless the posterior has a convenient form. So in practice we often squeeze the whole posterior down to one representative value.

*Animation, slide S4-3 · Predict with every θ*
- **The device: the stake hedged across every θ.** On "single" (5.12 s) a pile of 30 chips sits on the felt beside an empty betting layout of five squares, θ = 7.5, 8, 8.5, 9, 9.5 (*for example*). On "every" (8.56 s) the chips are pushed out across the squares in proportion to the posterior, 3, 7, 10, 7, 3, lying flat with their count on each square.
- On "weighted" (9.68 s) each square's teal bell `p(x | θ)` draws on the plot above, its opacity set by that square's chips; on "integral" (13.52 s) their weighted average draws as one bold blue bell, and the `∫` in the formula lights.
- s1 (14.64 s): on "hard" (16.88 s) the `∫` turns rose, *usually no closed form*; on "convenient" (19.64 s) a dim note, *except in a few tidy cases*.
- On "squeeze" (22.56 s) all the chips slide back off the layout into one pile on a single square; on "value" (25.76 s) only that square's bell remains on the plot.

**S4.4: Three single answers**
- A lopsided posterior (*for example*). Its peak is the **maximum a posteriori** estimate: `θ_MAP = argmax p(θ | X)`, here 2.8.
- With no reason to prefer any θ, the prior is flat, the posterior has the same shape as the likelihood, and MAP becomes plain maximum likelihood: `θ_ML = argmax p(X | θ)`.
- Its mean is the **Bayes' estimator**, `θ_Bayes = E[θ | X]`, here 4.2. Why the mean: guessing a random quantity with one constant c costs `E[(θ − c)²] = E[(θ − μ)²] + (μ − c)²` (μ the posterior's mean here), its variance plus the squared distance from its mean, smallest at c = μ. For a normal posterior, peak and mean coincide: MAP = Bayes.

*Voiceover (recorded, F21, 44.08 s; cues s1 4.00 · s2 10.24 · s3 20.64):*
> Here's a lopsided posterior, to make the choices visible. {s1} The first option is its peak: the maximum a posteriori, or MAP, estimate. {s2} If you had no reason to prefer any theta, the prior is flat, the posterior has the same shape as the likelihood, and MAP becomes plain maximum likelihood. {s3} The third option is the posterior's mean, called the Bayes' estimator. Why the mean? Because if you must guess a random quantity with one constant c, the expected squared error is its variance plus the distance from its mean, squared. That's smallest when c is the mean. For a normal posterior, peak and mean coincide, and MAP and Bayes agree.

*Animation, slide S4-4 · Three single answers*
- On "lopsided" (0.48 s) the lilac posterior draws, rising fast and trailing a long right tail.
- s1 (4.00 s): on "peak" (5.44 s) a blue drop line falls at 2.8, labelled `θ_MAP = argmax p(θ | X)`.
- **`hue`, the video's only one.** s2 (10.24 s): on "flat" (13.68 s) a faint lilac prior lies flat along the axis. On "same" (15.64 s) the hue effect rotates the posterior curve's colour from lilac to teal over ~1.2 s, its shape untouched: it is now the likelihood. On "maximum" (18.88 s) the blue line's label changes to `θ_ML = argmax p(X | θ)`. At s3 (20.64 s) the flat prior fades and the hue turns back to lilac over 0.6 s, the same effect undone.
- s3: on "mean" (22.64 s) a green drop line at 4.2, `θ_Bayes = E[θ | X]`.
- **The device: penalty bars for five quotes.** On "constant" (29.20 s) five candidate quotes c stand on the axis, at 2.8, 3.5, 4.2, 5 and 6; on "variance" (32.56 s) each gets a blue block of the same height, the posterior's variance `5.88`; on "distance" (33.88 s) a rose block lands on each, `(4.2 − c)²`: 1.96, 0.49, 0, 0.64, 3.24. On "smallest" (36.32 s) the bar at c = 4.2, with no rose block, takes a green outline. Caption: *the penalty: expected squared error*. On "normal" (38.96 s) a small symmetric bell inset with its blue peak line and green mean line apart; on "coincide" (41.12 s) the two lines merge.

**S4.5: Prior mean meets sample mean**
- Data normal with known variance σ², and a normal prior on their mean: the posterior is normal, and its mean is a weighted average of the sample mean m and the prior mean μ₀: `E[θ | X] = (N/σ²)/(N/σ² + 1/σ₀²) · m + (1/σ₀²)/(N/σ² + 1/σ₀²) · μ₀`.
- Each weight is one over a variance: N/σ² for the data, 1/σ₀² for the prior. With few points or a confident prior, the estimate stays near μ₀; as N grows, it moves to m.
- The posterior's variance is one over the sum of the weights, `1/(N/σ² + 1/σ₀²)`, so it only ever shrinks as data arrive. (This variance is added; it is not in the source.)

*Voiceover (recorded, F22, 41.84 s; cues s1 25.04 · s2 30.32 · s3 35.36):*
> For one case the posterior has a tidy form. If the data are normal with known variance sigma squared, and the prior on their mean is normal too, the posterior is normal, and its mean is a weighted average of the sample mean m and the prior mean mu zero. Each weight is one over a variance: N over sigma squared for the data, one over sigma zero squared for the prior. {s1} With few points, or a confident prior, the estimate stays near mu zero. {s2} As N grows, the data's weight takes over and the estimate moves to m. {s3} The posterior's variance is one over the sum of the two weights, so it only ever shrinks as data arrive.

*Animation, slide S4-5 · Prior mean meets sample mean*
- On "normal" (4.48 s) the setup line, `xᵗ ~ N(θ, σ²), θ ~ N(μ₀, σ₀²)`; on "weighted" (12.16 s) the formula, its data weight blue and its prior weight lilac.
- **The device: a share rail.** On "sample" (13.20 s) a horizontal rail runs from μ₀ (lilac end) to m (blue end), positions unlabelled (*for example*). The rail is a share bar: from the μ₀ end it fills blue in proportion to the data's share of the total weight, the rest lilac, and the estimate is a green marker at the seam. On "data" (21.20 s) the blue weight `N/σ²` lights in the formula; on "prior" (24.00 s) the lilac `1/σ₀²`.
- s1 (25.04 s): on "few" (25.28 s) the blue share shrinks to a sliver; on "confident" (26.40 s) the lilac weight grows; on "near" (28.72 s) the seam, and the green marker, sit close to μ₀. s2 (30.32 s): on "grows" (30.88 s) the blue share swells along the rail as N rises, a small N readout beside it; on "over" (32.88 s) blue fills most of the rail; on "m" (34.56 s) the marker sits by m.
- s3 (35.36 s): on "variance" (36.16 s) a lilac posterior bell stands on the marker; on "sum" (37.68 s) `Var(θ | X) = 1/(N/σ² + 1/σ₀²)` sets beside it, the denominator the rail's total weight; on "shrinks" (40.08 s) N steps once more and the bell narrows a notch.

**S4.6: Pause: where does it land?**
- The prior: μ₀ = 7, variance σ₀² = 1. The data: noise variance σ² = 4, and N = 4 points averaging m = 10. Where does the Bayes estimate land? *(pause beat 3, 4 s)*
- The data's weight is N/σ² = 4/4 = 1; the prior's is 1/σ₀² = 1/1 = 1. Equal weights, so the estimate is halfway: **8.5**.

*Voiceover (recorded, F23, 30.11 s; cues s1 16.27; gap 4.0 s at 12.28):*
> Your turn. The prior says mu zero is seven, with variance one. The data have noise variance four, and four points average to ten. Where does the Bayes estimate land? <gap 4> {s1} The data's weight is N over sigma squared: four over four, which is one. The prior's weight is one over one, also one. Equal weights, so the estimate is halfway: eight point five.

*Animation, slide S4-6 · Pause: where does it land?*
- The question card builds centre-top, clear of the corner, as the numbers are said: on "seven" (3.20 s) `μ₀ = 7`, on "one" (4.56 s) `σ₀² = 1`, on "four" (7.20 s) `σ² = 4`, on "four" (8.08 s) `N = 4`, on "ten" (9.36 s) `m = 10`. On "land" (11.68 s) *Where does the Bayes estimate land?* and, beneath, an empty rail from 7 to 10.
- The countdown ring empties from 12.28 s to 16.27 s, the only thing that moves.
- **Callback: S4-5's share rail.** s1 (16.27 s): on "four" (19.63 s) `N/σ² = 4/4` in blue, completing on "one" (21.15 s) `= 1`; on "one" (23.39 s) `1/σ₀² = 1/1 = 1` in lilac.
- On "Equal" (25.71 s) the rail fills half blue, half lilac; on "halfway" (27.87 s) the green marker settles at the seam, in the middle; on "eight" (28.75 s) it reads `8.5`, and the odds board chalks `8.5`.

**S4.7: What one number loses**
- Both point estimates throw information away. That's harmless for a single narrow peak, but take a posterior with two humps (*for example*): MAP picks one hump (3.5) and ignores the other; the mean (5.5) lands in the valley between them, where the density is under a tenth of the peak.
- As computing gets cheaper, another option is to draw many samples from the posterior itself and average over them. These **Monte Carlo** methods keep the posterior's shape instead of collapsing it.

*Voiceover (recorded, F24, 30.80 s; cues s1 18.96):*
> Both point estimates throw information away. That's harmless when the posterior is a single narrow peak, but look at this one, with two humps. The MAP estimate picks one hump and ignores the other. The mean lands in the valley between them, at a value the posterior thinks is unlikely. {s1} As computing gets cheaper, another option is to draw many samples from the posterior itself, and average over them. These Monte Carlo methods keep the posterior's shape instead of collapsing it.

*Animation, slide S4-7 · What one number loses*
- On "single" (5.36 s) a narrow single lilac peak with one blue marker on it, *fine here*; on "two" (8.48 s) it reshapes into the two-humped posterior and the marker lifts away.
- On "MAP" (9.84 s) the blue marker lands as a flag on the taller hump at 3.5; on "ignores" (11.88 s) the right hump greys. On "mean" (13.44 s) a green marker drops at 5.5 into the valley; on "unlikely" (17.60 s) a readout beside it, *density here: under a tenth of the peak*.
- **`rings`, the video's only one.** s1 (18.96 s): on "draw" (21.76 s) draws from the posterior (*one simulation*, seeded) begin to land on the θ axis, and each landing sends out a short ring ripple from where it hits, re-centred on each draw; about a dozen ripples in ~3 s, then the draws keep falling without ripples and pile into a dot histogram under the curve. On "average" (24.72 s) a caption, *average the predictions over the draws*.
- On "shape" (29.04 s) the pile's outline matches both humps and the greyed right hump brightens back. A dim footnote: *Monte Carlo: named after the casino*.

---

## S5. Outro (~0.7 min) *(recap)*

**S5.1: From a sample to a distribution**
- Assume a family of distributions, and learning means estimating a few parameters. Maximise the log likelihood, and the estimates are familiar: a fraction, an average, an average squared distance.
- Judge any estimate by its bias and its variance, which together make its mean square error. With prior knowledge, combine it with the likelihood and take the posterior's peak or its mean.
- Back to the coin: seven heads in ten says 0.7. A prior that most coins are fair pulls that back toward 1/2, and the fewer the tosses, the harder it pulls: with a prior worth twenty fair tosses (*illustration*), 0.57 for 7 in 10, but 0.67 for 70 in 100.

*Voiceover (recorded, F25, 41.04 s; cues s1 28.00):*
> So, the whole route. Assume a family of distributions, and learning means estimating a few parameters. Maximise the log likelihood, and the estimates are things you know: a fraction, an average, an average squared distance. Judge any estimate by its bias and its variance, which together make its mean square error. And when you have prior knowledge, combine it with the likelihood, and take the posterior's peak or its mean. {s1} Back to the coin. Seven heads in ten says zero point seven. But if you believe most coins are fair, a prior pulls that estimate back toward a half, and the fewer tosses you have, the harder it pulls.

*Animation, slide S5-1 · From a sample to a distribution*
- **The device: the odds board read back.** The odds board (recurring element 2) slides to the centre and grows, holding every entry the video chalked. Each line lights as it is named: on "family" (2.72 s) a header chalked above them, `p(x | θ)`; on "Maximise" (7.44 s) a second header, `max log l`; on "fraction" (11.80 s) `p̂ = 0.7 = 7/10`, on "average" (12.48 s) `m`, on "distance" (14.36 s) `s²`.
- On "bias" (17.04 s) a new line is chalked, `error = variance + bias²`, its two terms lighting on "bias" and on "variance" (17.68 s). On "prior" (22.16 s) the price `5 ≤ θ ≤ 9: 9 to 1 on` lights; on "peak" (26.08 s) a new line `MAP`, and on "mean" (26.80 s) `Bayes`, beside the chalked `8.5`.
- s1 (28.00 s): the ten tosses (recurring element 1) slide back onto the felt under the board, with a 0–1 rail above them. On "seven" (31.88 s) the board's `p̂ = 0.7` line brightens and a blue marker sits at 0.7 on the rail. On "fair" (34.08 s) a lilac prior bump rises at 0.5 on the rail (*illustration: a prior worth twenty tosses of a fair coin*).
- On "pulls" (35.44 s) the chalk `0.7` is rubbed out and re-chalked `0.57`, and the marker moves from 0.7 to 0.57. On "fewer" (38.24 s) a second line is chalked beneath, `70 in 100: 0.67`, with its own marker at 0.67; on "pulls" (40.32 s) the two markers' distances from 0.7 are bracketed side by side: the ten-toss one pulled further.

---

## Appendix A: Facts and corrections

1. **The coin.** `l(p) = p⁷(1 − p)³`: l(0.7) = 0.0022236, l(0.5) = 1/1024 = 0.00097656, ratio 0.44; l(0.3) = 0.000075. `log l(0.7) = −6.109`, `log l(0.5) = −6.931`. `dL/dp = 7/p − 3/(1 − p)`: 31.25 at p = 0.2, 0 at p = 0.7.
2. **Five points (S1-2).** −0.6, 0.2, 0.9, 1.3, 2.1, average 0.78. Heights under N(0.8, 1): 0.150, 0.333, 0.397, 0.352, 0.171, product 1.195 × 10⁻³. Under N(3.2, 1): 0.0003, 0.004, 0.028, 0.066, 0.218, product 5.24 × 10⁻¹⁰. The product over μ (σ = 1) peaks at the average, 0.78 (1.196 × 10⁻³).
3. **The histogram (S1-1).** Counts 1, 3, 6, 11, 15, 16, 13, 9, 5, 2, 1 (82 values) in bins of 0.8 from −3.4; from bin midpoints m = 0.873, s² = 2.614 (s = 1.617). On screen `N(0.87, 2.61)`.
4. **Bernoulli (S2-1, S2-2).** `E[X] = p`, `Var(X) = p(1 − p)` = 0.21 at p = 0.7. `p̂ = Σₜ xᵗ / N` = 7/10.
5. **Spread of p̂ (S2-3).** Exact binomial with p = 0.7: N = 10, P(k = 7) = 0.267 (tallest bar), P(0.5 ≤ p̂ ≤ 0.9) = 0.924, P(k = 5) = 0.103, P(k = 9) = 0.121; spread √(0.21/10) = 0.1449. N = 100: P(0.65 ≤ p̂ ≤ 0.75) = 0.770, spread √(0.21/100) = 0.0458. The old outline adds the spread formula and its values; the source only says the spread "is expected to decrease". The voice says "about zero point one four" and "under zero point zero five"; the screen shows 0.145 and 0.046, consistent with both.
6. **The die (S2-4).** Counts 8, 11, 9, 12, 10, 10 (sum 60), from the old storyboard; p̂ = 0.133, 0.183, 0.150, 0.200, 0.167, 0.167.
7. **Eight points (S2-6).** 1.2, 2.0, 2.4, 3.1, 3.3, 3.9, 4.6, 5.5: m = 3.25, s² = 1.7275, s = 1.314. **Pause 1:** 2, 4, 4, 4, 6: m = 4, s² = (4 + 0 + 0 + 0 + 4)/5 = 1.6.
8. **Bias and variance (S3-1, S3-2).** Guesses 3.6, 4.1, 4.4, 4.9, 5.1, 5.6, 6.0: E[d] = 4.814, variance 0.610 (spread 0.781). With θ = 6: bias −1.186, bias² 1.406, mean square error 2.016 (checked directly: Σ(d − 6)²/7 = 14.11/7), √2.016 = 1.42. The decomposition 4.11 is correct, and the cross term is 2(E[d] − θ)·E[d − E[d]] = 0.
9. **The sample mean and variance (S3-3, S3-4, pause 2).** E[m] = μ, Var(m) = σ²/N: spreads σ/2, σ/4, σ/8 at N = 4, 16, 64. E[s²] = ((N − 1)/N)σ² (checked by hand for the old outline); N/(N − 1) = 1.5, 1.11, 1.01 at N = 3, 10, 100; √(2/3) = 0.816. Pause 2: N = 2 gives σ²/2. The two-point example: 3 and 6 with μ = 5: Σ(x − m)² = 4.5 and Σ(x − μ)² = 5; the first is always the smaller, since Σ(x − c)² is least at c = m.
10. **The prior (S4-1, S4-2).** 1.64σ₀ = 2 ⇒ σ₀ = 1.2195 ≈ 1.22 (1.645 would give 1.216), as the old outline checked. 90% = 9 to 1 on. Posterior for prior N(7, 1.22²) and likelihood N(10, 1²): weights 0.672 and 1, mean 8.794, variance 0.598, spread 0.773.
11. **Point estimates (S4-4 to S4-7).**
    - Lopsided posterior: gamma, shape 3, scale 1.4: peak (3 − 1)·1.4 = 2.8, mean 3·1.4 = 4.2, variance 3·1.4² = 5.88. Penalty `5.88 + (4.2 − c)²` = 7.84, 6.37, 5.88, 6.52, 9.12 at c = 2.8, 3.5, 4.2, 5, 6.
    - "The best estimate of a random variable is its mean" holds **under squared error** (old outline, correction 3); the voice says "the expected squared error", and the screen's caption says so.
    - Normal mean with a normal prior: the weighted average of the source; the posterior variance `1/(N/σ² + 1/σ₀²)` is added (old outline). With pause 3's numbers the estimate is 7.6, 8.5, 9.4, 9.82 at N = 1, 4, 16, 64 (variances 0.8, 0.5, 0.2, 0.059); only N = 4 is ever shown, after the pause.
    - Two-humped posterior 0.6 N(3.5, 0.9²) + 0.4 N(8.5, 0.9²): peak at 3.50 (density 0.266), mean 5.5 (density 0.023, 0.087 of the peak).
    - **Consistency** (old outline, correction 4): consistency means converging to the true value; for an unbiased estimator, shrinking variance is enough. The voice says it that way (F15).
12. **Illustrations in the animations, not from the source,** each labelled on screen: the coin sequence's order (S0-1); the split-flap board (S0-2); the catalogue sheet (S1-1); the accumulator row (S1-2, S1-3); the brightness strip and tone-curve inset (S1-3); the exponent sockets (S2-1); the tangent (S2-2); the dice cup and its pours (S2-3); the die and its net (S2-4); the deck of copies (S2-5); the wire-mesh hill and its cutting planes (S2-6); the dice and pips (S2-7); the felt strip, rake and chips, θ = 6 (S3-1); the right triangle (S3-2); the N readout (S3-3); the swatches (S3-4); the two-point example (S3-5); the quote card, the odds price and the haze (S4-1); the likelihood at 10 (S4-2); the chips and betting layout (S4-3); the gamma-shaped posterior and the penalty bars (S4-4); the share rail (S4-5, S4-6); the two-humped posterior and the ripples (S4-7); the fair-coin prior and its two results (S5-1).
13. **Data sources.** All values above are recomputed from the old storyboard's sketch code (`part1/storyboard/frames.js`), the old outline, or by hand; no new simulation except the seeded Monte Carlo draws of S4-7.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms it uses. `part1/tools/gen-narr.mjs` has an empty `SPOKEN` list, so `narration/main/F*.txt` is the storyboard's text as written. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| θ | "theta" | throughout |
| μ, σ, σ² | "mu", "sigma", "sigma squared" | F03, F10, F11, F15, F16, F22 |
| μ₀, σ₀ | "mu zero", "sigma zero" | F18, F22, F23 |
| p̂ | "p hat" | F07, F08 |
| xᵗ | "x t" | F07, F16 |
| l(θ \| X) | "l of theta given X" | F04 |
| L(θ) | "Capital L of theta" | F05 |
| pˣ(1 − p)¹⁻ˣ | "p to the x, times one minus p to the one minus x" | F06 |
| p⁷(1 − p)³ | "p to the seventh, times one minus p cubed" | F01 |
| 0.7, 0.14, 1.64, 1.22, 8.5 | "zero point seven", "zero point one four", "one point six four", "one point two two", "eight point five" | F01, F08, F18, F23 |
| −(N/2) log 2π | "minus N over two log two pi" | F10 |
| d(X), d₁, d₂ | "d of X", "d one, d two" | F13 |
| (N − 1)/N | "N minus one, over N" | F16, F17 |
| s², m² | "s squared", "m squared" | F11, F12, F16, F17 |
| MAP | "MAP" (as written; the recording's reading is kept) | F21, F24 |
| maximum a posteriori | "maximum a posteriori" | F21 |
| Bayes' | "Bayes'" | F19, F21, F23 |

## Appendix C: Build plan

A Remotion project in `products/parametric-methods/part1/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/` (`package.json`, `src/` kit, chrome, `lib.tsx`, `fx.tsx`, `timeline.mjs`, `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`), but not its scenes. Swap the palette in `kit.tsx` for this series': ground #16181d, ink #ebe7e0, dim #8b919c, gold #ffbf5e, blue #6aa9ff, teal #5fd3e0, lilac #b39dff, rose #ff6b6b, green #5fd99a, slate #9aa3b5, plus the desk's felt #1d2a24. Write a `motifs.tsx` for the recurring elements: the ten tosses, the odds board (chalk entries, the rub-out), the felt band, the countdown ring; and a formula component that sets real sub- and superscripts and drawn hats.
2. **Audio.** Copy `part1/deck/audio/F01.mp3 … F25.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 25 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F25`; each scene is its audio duration plus a 0.3 s tail, advancing 200 ms early, so about 0.6 s separates one voice from the next. Each step is keyed by a cue name (`s2`) or a recorded time key like `'31.76s'`, written in this outline as the word and its time; a helper `at('peaks')` finds a word's start in the scene's `words`, with this outline's time as a check.
4. **Pauses.** F12, F17 and F23 each have one 4.0 s gap (at 7.08, 5.88 and 12.28 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn top-right while it is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `vibrance` (S1-1), `curves` (S1-3), `contrast` (S3-4), `hue` (S4-4), `rings` (S4-7). **Parameters are unchecked**: read each `.d.ts` before use. Wrap only the element the effect means (the bell in S1-1, the strip in S1-3, the right swatch in S3-4, the posterior curve in S4-4), not the whole frame. `rings` is a generated pattern: it will probably replace its input, so render it on its own layer, masked to a small disc at each landing and blended over the plot. Test each on a full-size still before building its scene.
6. **Stills, review, render.** Stills at every cue and every quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right clear under the ring, colours as the code says, every invented value labelled); then render to `out/as-likely-as-possible.mp4` (1920×1080) with chapters from the six sections. Expected length about 14:26.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *As Likely as Possible*, the old deck's title, kept: the recorded title frame (F02) and the cold open's last line build on it.
- **Recorded lines that break a rule:** none found. The voice never mentions a book, chapter, figure or other video, names no person (Bayes appears only in the standard terms "Bayes' rule" and "Bayes' estimator", and Monte Carlo is a place), and makes no forward reference outside the video. "That idea carries this whole video" (F01) and "Four stops" (F02) point only inside it.
- **On screen versus the old reveal.js deck:**
  - **S3-1:** the old deck's 2 × 2 targets are replaced by betting strips with raked chips, because a dartboard is an earlier video's signature device. **θ moves from 8 to 6** (the guesses unchanged), so the bias (−1.19) is comparable to the spread (0.78) and S3-2's right triangle reads well; the old deck's θ = 8 made the bias four times the spread.
  - **S4-2:** the old deck drew the prior with σ₀ = 1 and the posterior at 8.5. The remake draws "the prior again" (as the voice says) with S4-1's σ₀ ≈ 1.22, so the posterior lands at 8.79 with spread 0.77. This also keeps 8.5, pause 3's answer, off the screen before the pause.
  - **S4-4:** the old deck drew a separate dashed likelihood (an arbitrary bell at 3.6) for ML. The remake recolours the posterior itself (`hue`), because the voice's point is that with a flat prior the posterior *is* the likelihood's shape; θ_ML then sits on the same peak, 2.8.
  - **S4-5:** the old slider between μ₀ and m becomes a share rail; it shows no numbers, so it cannot give away pause 3.
  - **S2-6:** the old deck had only the two boxed results; the remake adds the hill with two cuts, so "set the partial derivatives to zero" has a picture.
  - **S5-1:** the old deck said only "0.7 → toward 0.5". The remake adds two computed values under a labelled illustrative prior (twenty fair tosses), because the voice's "the fewer tosses you have, the harder it pulls" needs two numbers to show.
  - **Captions:** "Monte Carlo: named after the casino" (S4-7) and "90% = 9 to 1 on" (S4-1) are added as world-consistent facts; neither is in the source.
- **Heavy effects versus earlier videos.** `vibrance` (*Two Ways to Write a Seven*) and `contrast` (*Ask the Neighbours*, which drops it to grey) are used here for different meanings: colour flooding a whole distribution, and contrast as spread raised back to its true size. `rings` here is a ripple per landing, not *What the Solver Sees*' sonar ping. The ledger row for this video (`vibrance`, `curves`, `contrast`, `hue`, `rings`) is not yet added to `REMOTION_GUIDE.md` §11 (this task edits only this file).
- **CSS 3D twice** (the die in S2-4 and the hill in S2-6): two different devices, both using a free tool; neither is an orbit or a camera move.
- **Build deviations (storyboard, 2026-12-09).** All 25 scenes built; storyboard runtime 14:35 (the kit's 0.45 s tail, not 0.3 s).
  - **Heavy effects as built.** `vibrance` (F03): the muted bell runs through `vibrance` under a clip that widens from the centre (27.12–28.80 s), then a plain vivid bell takes over, so nothing stays in the effect past its window. `curves` (F05): a 10-point linear approximation of log(1+40x)/log(41), amount 0→1 over 11.84–14.60 s, then the remapped strip is drawn plainly. `contrast` (F16): on the right swatch only, amount 1 → 1/√(2/3) over 37.68–40.20 s. `hue` (F21): the posterior curve only, 0 → −66° (lilac to teal) and back, 15.64–21.2 s. `rings` (F24): one 240 px box per landing for the first 12 draws, masked to a fading annulus (thickness 4, gap 7), each gone after 22 frames.
  - **S2-6 hill** is a hand-projected SVG wireframe, not CSS 3D (cleaner cut planes); the die (S2-4) is CSS 3D as planned.
  - **F10:** the Gaussian's exponent is set as a raised e^(…) and the Σₜ log line is merged into one bracketed line; the separate 1/σ filing is dropped for room. The merged line is laid out as one row: the highlight box wraps both terms (the log term and the whole second fraction) and the "]" sits one space after the last fraction (fixed after review of F10-1, where the box cut through the second term and the bracket floated ~70 px right).
  - **F07** draws a second L line (with 7 and 3 filled in) before the fraction; **F06** shows the collapse as "= 1" plus the two result lines.
  - **F12** dice are 2D faces (pips fly to a heap, then into columns), not 3D.
  - **F15** squeezes the bell N = 4 → 16 (19.12 s) → 64 (21.36 s).
  - **Values labelled "for example":** F20 chip counts 3/7/10/7/3 over θ = 7.5…9.5; F22 rail runs N = 8 → 1 (with σ₀² 1 → 0.25) → 64 → 200 → 400 → 1600; F24's 600 seeded draws from 0.6·N(3.5, 0.9) + 0.4·N(8.5, 0.9).
  - **F25 board wording:** "p(x | θ)", "max log l", "p̂ = 0.57 (7 in 10)" chalked over the rubbed 0.7, "70 in 100: 0.67", "MAP: the posterior's peak", "8.5 Bayes: its mean"; the coin rail's prior bump is labelled "illustration: a prior worth twenty tosses of a fair coin".

## Appendix E: Coverage

| Frame | Slide | Old outline (Part 1) | Book section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | S0 Cold open | §§ 4.2, 4.2.1 (the coin) | pp. 105–107 |
| F02 | S0.2 | S0 Cold open (road map) | — | — |
| F03 | S1.1 | S1 The parametric idea | § 4.1 | pp. 104–105 |
| F04 | S1.2 | S1 (likelihood) | § 4.2 | pp. 105–106 |
| F05 | S1.3 | S1 (log likelihood) | § 4.2 | pp. 105–106 |
| F06 | S2.1 | S2 (Bernoulli) | § 4.2.1 | p. 106 |
| F07 | S2.2 | S2 (Bernoulli MLE) | § 4.2.1 | pp. 106–107 |
| F08 | S2.3 | S2 (the estimate is random too; spread added) | § 4.2.1 | p. 107 |
| F09 | S2.4 | S2 (multinomial) | § 4.2.2 | pp. 107–108 |
| F10 | S2.5 | S2 (Gaussian) | § 4.2.3 | p. 108 |
| F11 | S2.6 | S2 (m and s²) | § 4.2.3 | p. 108 |
| F12 | S2.7 | S2 (pause 1) | § 4.2.3 | p. 108 |
| F13 | S3.1 | S3 (darts picture: bias, variance) | § 4.3 | p. 109 |
| F14 | S3.2 | S3 (mean square error) | § 4.3 | pp. 109–110 |
| F15 | S3.3 | S3 (m unbiased, consistent) | § 4.3 | pp. 109–110 |
| F16 | S3.4 | S3 (s² biased) | § 4.3 | p. 110 |
| F17 | S3.5 | S3 (pause 2) | § 4.3 | p. 110 |
| F18 | S4.1 | S4 (prior belief) | § 4.4 | pp. 111–112 |
| F19 | S4.2 | S4 (Bayes' rule for a parameter) | § 4.4 | p. 112 |
| F20 | S4.3 | S4 (predicting with the whole posterior) | § 4.4 | pp. 112–113 |
| F21 | S4.4 | S4 (three point estimates) | § 4.4 | p. 113 |
| F22 | S4.5 | S4 (normal mean, normal prior) | § 4.4 | pp. 113–114 |
| F23 | S4.6 | S4 (pause 3) | § 4.4 | p. 114 |
| F24 | S4.7 | S4 (what a point loses; Monte Carlo) | § 4.4 | p. 114 |
| F25 | S5.1 | S5 Outro | (recap) | — |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the ten tosses, the odds board, the felt, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the tosses fly up and become the formula's factors | — |
| S0-2 | split-flap departures board for the four stops | — |
| S1-1 | the family as a printed catalogue sheet; one card pulled and laid on the data | `vibrance` |
| S1-2 | the likelihood as an accumulator bet: five legs multiplied | — |
| S1-3 | `×` signs turning over into `+`; a brightness strip remapped by a log tone curve | `curves` |
| S2-1 | the exponent as a switch: a factor raised to 0 collapses to 1 | — |
| S2-2 | a tangent riding up the curve until it lies flat | — |
| S2-3 | a dice cup pouring fresh samples; two exact histograms | — |
| S2-4 | a die unfolding into its indicator vector | — |
| S2-5 | a deck of N copies whose exponents drop to the baseline | — |
| S2-6 | a hill cut by two planes along μ and σ | — |
| S2-7 | five dice; pips poured into a heap and levelled into equal columns | — |
| S3-1 | a croupier's rake placing each guess as a chip; four strips | — |
| S3-2 | the error as a right triangle whose corner squares when the cross term vanishes | — |
| S3-3 | one bell squeezed by N into a spike | — |
| S3-4 | fact cards slotting into a formula; swatches whose contrast is spread | `contrast` |
| S3-5 | the centre that always splits the difference: equal threads versus threads to μ | — |
| S4-1 | a belief quoted as odds; a haze condensing into a density | — |
| S4-2 | the overlap of two curves lifting out as the posterior | — |
| S4-3 | a stake hedged across five θ squares, then gathered onto one | — |
| S4-4 | a curve recoloured as the likelihood; penalty bars for five quotes | `hue` |
| S4-5 | a share rail: the estimate at the seam of two weights | — |
| S4-6 | the share rail at equal weights (callback S4-5) | — |
| S4-7 | draws landing with ripples, piling into both humps | `rings` |
| S5-1 | the odds board read back; one price rubbed out and re-chalked | — |
