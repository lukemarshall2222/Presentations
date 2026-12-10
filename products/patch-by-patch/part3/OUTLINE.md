# Ask the Expert
### Local units that decide who answers: cooperating or competing, labelled prototypes, mixtures of experts and soft decision trees
*An explainer for Chapter 13, "Local Models", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`), sections 13.6–13.9: competitive basis functions, learning vector quantization, the mixture of experts (cooperative and competitive) and the hierarchical mixture of experts as a soft decision tree, PDF pp. 495–506. Two frames draw on 13.3 (local against distributed codes, pp. 483–486) and 13.8 (the curse of dimensionality, p. 499). Every number and plot is the computed one, frozen in `part3/storyboard/frames.js` (DATA).*

A rendered video (Remotion, 1920×1080) of 20 scenes that reuses the recorded voiceover in `part3/deck/audio` (Clyde, `eleven_v4`, 20 files `F01.mp3` … `F20.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, a chapter, a section, a figure or an exercise, on screen or in the voice, and it assumes no other video: no series line, no "part 3", no "as we saw". The one recorded phrase that leans backward ("the normalised bells we've seen", F11) is made true inside this video: the screen points it at the two bells of S1-2 (Appendix D).
- **No people.** The recorded voice names nobody, and the screen names nobody: no authors of the methods, no citations. Anything drawn is a diagram, a token or a room, never a figure of a person; "patients" and "specialists" are markers and cards.
- **Forward references are dropped** on screen. The source's pointers ahead (combining multiple models, kernel machines, Gaussian processes, exercises) are not shown and nothing is promised. The voice has no tease.
- **Every number and plot is computed,** as the chapter's outline requires (`patch-by-patch/OUTLINE.md`): the two-unit responsibilities, the LVQ run, the constant-versus-line fits, the two trained mixtures of experts, the soft and hard trees, the local fit at a query. Where a picture shows a random training run it is labelled *one run* (one simulation, fixed seed); where a drawing is schematic it is labelled *illustration* or *for example* (Appendix A.5).
- **The voiceover is fixed.** Same 20 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s1 (13.28 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "kink" (5.28 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then the next scene; no end holds).
- **Three pause beats** (S1.4, S2.2, S4.3), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S1-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: whose share of the input grows, which way a center walks, where a prototype ends up, where a split leans. None is decoration.
  - One moving idea at a time, and it moves only while the narration is on it.
  - No device is used twice in this video. The exceptions are the four recurring elements below and three callbacks named as callbacks (S3-2 reuses S1-2's two bells; S4-4 reuses S4-2's example gate values; S5-1 reuses S3-3's two computed outputs).
  - Nothing repeats an earlier video's signature device (`REMOTION_GUIDE.md` §11): no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp. The metaphors come from one world, **a clinic of specialists with a triage desk**: the gate is the desk, the units are consulting rooms, an input is a patient, the target is a test result. Plain diagram motion (points, bells, splits, trees, fits) needs no metaphor and gets none.
  - Green and rose marks are never a slide's main idea.
- **Heavy effects** (`@remotion/effects/<name>`), each used once, for one meaning, for a few seconds:
  - `exposure`: the competitive gate's weights 3.3 times larger, shown as a gain that pushes the soft hand-over into a near-switch (S3-3);
  - `radial-progressive-pixelate`: a model that is sharp only where it was fitted, coarsening away from the query (S3-5);
  - `skew`: an axis-parallel split leaning into a multivariate one, a hyperplane over all the inputs (S4-2);
  - `shatter`: the soft tree's smooth fit breaking when its gates are made hard (S4-4);
  - `brightness`: the lights going down on every patch the data never visits (S4-5).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, clip-paths, one camera push-in). Effect parameters are not yet checked (Appendix C).
- **Labels:** anything drawn that is not in the source or not computed is labelled on screen (*illustration*, *for example*).
- **Mono rules:** 1/2, never ½; ⇒, never ⟹; subscripts are real subscripts (an underscore in this outline, `g_h`, marks one; the screen draws `g` with a subscript `h` and never prints `_`). Superscript ᵗ indexes instances, as in the source.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 12:29 of recorded speech (749.2 s over 20 frames); about **12:42** with ~0.65 s per scene for tails and gaps. 6 sections, 20 slides. |
| **Audience** | Someone who knows what clustering, regression and a classifier are, has seen gradient descent, and has met a multilayer perceptron and a decision tree. No probability beyond "a posterior is a probability after seeing data". |
| **Thesis** | Read a local model as a mixture: a gate decides which unit is responsible for an input, and that unit produces the answer. Responsibility can be shared (cooperative: blend the units' outputs) or claimed (competitive: one unit is picked and alone produces the target). Competition brings two responsibilities, g from the input and f after seeing the target, and their difference drives the centers; the same push and pull, with labels, is LVQ. A constant per unit is good only where the function is flat, so give each unit a line: a mixture of experts, with a gate that can be bells or a softmax over hyperplanes. Stack gates on gates and it is a decision tree with soft splits, trained by passing the error down the paths. Local units pay per patch, which is why hybrids matter. |
| **One-line answer** | Split the input into patches, let a gate decide who answers for each, and choose how much the units share: sharing gives smooth answers, competing gives sharp splits. |

**Terminology (all already in the recorded voiceover):**
- **Unit / local unit:** a bell-shaped unit with a center `m_h` and a spread `s_h`, responsible for one patch of the input.
- **Gate / gate value** `g_h = p(h | x)`: how much unit h is trusted for input x, from the input alone; the gate values sum to 1.
- **Cooperative:** the units' outputs are blended by the gate, then noise is added; train by squared error of the blend.
- **Competitive:** one unit is picked with probability `g_h` and alone produces the target; the target's model is a mixture; train by maximum likelihood.
- **Responsibility after seeing the target** `f_h = p(h | x, r)`: the posterior; g is the prior and the target is the evidence.
- **Expectation maximisation (EM):** E-step computes f for every instance; M-step refits each unit by responsibility-weighted averages.
- **Prototype, learning vector quantization (LVQ):** a labelled center; the nearest moves toward the input if the labels agree, away if not.
- **Mixture of experts:** every unit (expert) a linear model `w_h = v_hᵀx`; a **gating network** gives `g_h`; output `y = Σ_h w_h g_h`. **Softmax gating:** `g_h = exp(m_hᵀx) / Σ_l exp(m_lᵀx)`, whose `m_h` are hyperplanes, not centers.
- **Hierarchical mixture of experts / soft decision tree:** experts that are mixtures themselves; gates read as decision nodes, experts as leaves; every path taken, weighted by the product of its gates.
- **Distributed code:** many units partly on for every input (as against local: one or two on).

### Notation on screen
- Bold-free vectors in mono: `x`, `m_h`, `v_h`; scalars `g_h`, `f_h`, `w_h`, `s_h`, `η`. Instances carry a superscript ᵗ (`xᵗ`, `rᵗ`, `f_hᵗ`).
- **Cooperative:** minimise `(r − Σ_h w_h g_h)²`. **Competitive:** `p(r | x) = Σ_h g_h p(r | h, x)`, maximise the log likelihood.
- **Two responsibilities:** `g_h = p_h / Σ_l p_l` with `p_h = exp(−(x − m_h)² / 2s_h²)`; `f_h = g_h exp(−(r − w_h)²/2) / Σ_l g_l exp(−(r − w_l)²/2)`.
- **Competitive updates:** `Δw_h = η (r − w_h) f_h`; `Δm_h = η (f_h − g_h)(x − m_h) / s_h²`.
- **M-step (regression):** `w_h = Σ_t f_hᵗ rᵗ / Σ_t f_hᵗ`.
- **LVQ:** `Δm_i = +η (x − m_i)` if the labels agree, `−η (x − m_i)` if not.
- **Taylor:** `f(x) ≈ f(m) + f′(m)(x − m)`.
- **Experts:** `y = Σ_h w_h g_h`, `w_h = v_hᵀx`. Cooperative `Δv_h ∝ (r − y) g_h x`, `Δm_h ∝ (r − y)(w_h − y) g_h x`; competitive `Δv_h ∝ (r − w_h) f_h x`, `Δm_h ∝ (f_h − g_h) x`.
- **Experts for classes:** `y_i = Σ_h g_h y_ih`; `f_h ∝ g_h y_ch` (c the true class); `Δv_ih = η (r_i − y_ih) f_h x`, `Δm_h = η (f_h − g_h) x`.
- **Soft node:** `y = g y_L + (1 − g) y_R`, `g = sigmoid(mᵀx)`; path weights `g·g_L`, `g·(1 − g_L)`, `(1 − g)·g_R`, `(1 − g)(1 − g_R)`.
- Never more than ~4 lines of prose beside a plot or a formula; lists build one item at a time.

### Visual language
- **Ground and type,** as in the rest of this series: near-black ground #16181d, ink #ebe7e0, dim ink #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono (ligatures off) for formulas and numbers.
- **Colour code** (the series palette of `part3/storyboard/draw.js`):
  - **unit / expert 1 blue #6aa9ff, unit / expert 2 violet #b39dff, unit 3 cyan #5fd3e0**: each unit's bell, center, answer and share keep its colour everywhere;
  - **gold #ffbf5e: the gate and nothing else**: the triage desk, its share bar, gate curves, tree nodes;
  - **white: the target** r (a test result) and the query;
  - **green #5fd99a: lines and fits that work**: the line-per-unit fit, the soft tree, the answer cards of pause beats;
  - **rose #ff6b6b: constants that miss and gates made hard**; also the precision note in S1-5;
  - **slate #9aa3b5:** axes, grids, room walls, data points that are not yet assigned (dim grey dots).
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide says so (one push-in, S4-1).

### Recurring elements
1. **The triage desk and its share bar.** A small gold desk glyph with a horizontal bar beside it, split into unit-coloured segments whose lengths are the gate values `g_h`, numbers printed in each segment. When the bar holds f instead of g its border is dashed. First in S0-1; carries S1-1, S1-2, S1-4, S3-2, S3-4.
2. **The consulting-room cards.** One rounded card per unit, with a nameplate in the unit's colour and what that specialist answers: a number (a constant) or a small line glyph (a line). First in S0-1; carries S1-1, S3-2, S3-4, S4-1, S5-1.
3. **The kinked line.** 120 computed points from y = 0.8|x| + 0.3x plus noise (σ = 0.08), x in [−3, 3]: slope −0.5 on the left, 1.1 on the right, a kink at 0. In S0-1, S3-1, S3-3, S3-5.
4. **The countdown ring.** Top-right corner, empties over the 4.0 s of each `<gap 4>`, a tick per second and a chime when empty; S1-4, S2-2 and S4-3 only.

### Running examples and data
- **The two-unit example** (S1-2, S1-3, S1-4, callback in S3-2): bells at 0 (blue) and 2 (violet), spread 1, answering 1 and 3; input x = 0.6 ⇒ g = (0.69, 0.31); target r = 2.9 ⇒ f = (0.27, 0.73); center moves (f − g)(x − m)/s² = (−0.253, −0.589).
- **Two interleaved classes** (S2-1): class A blue, class B violet, 80 points each in two clumps; four prototypes started badly (both of a class in one clump); one LVQ run of 20 passes, positions stored every 4 passes; accuracy 49.4 % ⇒ 98.8 %.
- **The kinked line** (recurring element 3): normalised units with constants or lines (H = 2, 3, 6, 12); two linear experts with a softmax gate, trained cooperatively and competitively; a local line at query x = 1.6.
- **A curve with two bends** (S4-4): 150 points; a depth-2 soft tree with linear leaves, and the same tree with hard gates.
- **The one soft node** (S4-3): g = 0.8, left 2, right −1.

### Pause beats (4 s countdown ring each)
1. **S1.4, Which way?** In that example: the first unit centered at 0, the second at 2, the input at 0.6; g = 0.69, 0.31; f = 0.27, 0.73. Which center moves toward the input? *Unit 2 (f > g): its center at 2 moves left, toward x. Unit 1 (f < g) is pushed away: x is to its right, so it moves left too. Both move left, for opposite reasons.*
2. **S2.2, Away.** A prototype of class A at (1, 1); an input of class B at (2, 1); this prototype is the nearest; η = 0.2. Where does it go? *(0.8, 1): moved away. x − m = (1, 0); 0.2 of that, subtracted.*
3. **S4.3, One soft node.** g = 0.8, y_L = 2, y_R = −1: y? *0.8 × 2 + 0.2 × (−1) = 1.6 − 0.2 = 1.4.*

---

## S0. Cold open (~1.0 min) *[§13.6 p. 495, §13.8 pp. 499–501, §13.9 p. 504: the three ideas, previewed]*

**S0.1: Who should answer?**
- A function that is a straight line on the left, another on the right, with a kink where they meet: the kinked line, 120 computed points (slopes −0.5 and 1.1).
- A few local units share the job of predicting it, each responsible for its own patch.
- For a given input, who answers? Average everyone, weighted by closeness; let the one most likely to be right speak; or let each unit answer with a line instead of a number. Each choice gives a different model.

*Voiceover (recorded, F01, 33.0 s; cues s1 13.28):*
> Here's a function that's a straight line on the left, a different straight line on the right, and a kink where they meet. Suppose a few local units share the job of predicting it, each one responsible for its own patch. {s1} Then there's a question to settle: for a given input, who answers? You could average everyone, weighted by how close they are. You could let one unit speak, the one most likely to be right. Or you could let each unit answer with a line of its own, instead of a single number. Each choice gives a different model.

*Animation, slide S0-1 · Who should answer?*
- **The device: the x-axis becomes a clinic corridor, one consulting room per patch.** On "straight" (1.36 s) the left half of the kinked line's points fades in, left to right; on "different" (3.04 s) the right half; on "kink" (5.28 s) a thin slate ring marks the joint at x = 0.
- On "units" (8.24 s) three consulting-room cards (recurring element 2; blue, violet, cyan) rise from below the axis. On "patch" (12.16 s) the floor under the plot is ruled into three rooms along the axis, each wall tinted in its unit's colour, each card's answer a short flat dash at its patch's mean level (*illustration: three patches*).
- s1 (13.28 s): a white patient chevron steps onto the corridor at x = 1.2 (*for example*); on "answers" (17.12 s) a small "?" over it and the triage desk (recurring element 1) appears beside it, its share bar still empty.
- Three answers at that one input, each replacing the last. On "average" (18.64 s) all three dashes send a short arrow into one blended dot, the share bar filling 0.15 / 0.35 / 0.50 (*for example*); on "speak" (23.00 s) two arrows drop away, the share bar snaps to one full cyan segment, and only the cyan room's door stays lit; on "line" (27.92 s) each room's flat dash tilts into a short line through its own points.
- On "model" (32.40 s) the three states sit side by side as small captions under the corridor: *average · pick one · a line each*.

**S0.2: Title: Ask the Expert**
- *Ask the Expert*, subtitle *Local models that decide who answers*.
- The road map: two ways to share responsibility (cooperating, competing) and their training rules; a version for classes with labelled prototypes; units that fit lines (a mixture of experts); gates stacked on gates, which is a decision tree with soft splits.

*Voiceover (recorded, F02, 25.8 s; cues s1 1.84):*
> Ask the Expert. {s1} First, two ways for local units to share responsibility, cooperating or competing, and the training rules that follow from each. Then a version for classes, with labelled prototypes. Then units that fit lines instead of constants: a mixture of experts. And finally, gates stacked on gates, which turns out to be a decision tree with soft splits.

*Animation, slide S0-2 · Title*
- On "Ask" (0.00 s) the title fades up in the centre; on "Expert" (0.64 s) the subtitle beneath it.
- s1 (1.84 s): the title rises to the top third and **a clinic's lobby directory** slides in under it: a dark board with four empty rows and floor numbers 1–4 on the left (*illustration*).
- Each department's name slides into its row as it is said: on "cooperating" (6.00 s) row 1 reads *cooperate*, and on "competing" (7.04 s) it gains *or compete*; on "prototypes" (13.20 s) row 2, *prototypes*; on "mixture" (17.92 s) row 3, *mixture of experts*; on "tree" (24.08 s) row 4, *soft trees*.
- On "gates" (20.64 s), before row 4's name, its small icon draws: a gold gate glyph with a second one under it.

---

## S1. Competition (~3.6 min) *[§13.6, pp. 495–498]*

**S1.1: Blend or pick**
- Two stories about where the data came from.
- **Cooperative:** all units contribute; their outputs are blended by the gate values `g_h`, then noise is added. Train by making the blend match the target: minimise `(r − Σ_h w_h g_h)²`.
- **Competitive:** for each input one unit is picked, with probability `g_h`, and it alone produces the target. The target's model is a mixture, `p(r | x) = Σ_h g_h p(r | h, x)`; train by maximising its likelihood.

*Voiceover (recorded, F03, 39.0 s; cues s1 19.52):*
> There are two stories you can tell about where the data came from. In the cooperative story, all units contribute. Their outputs are blended, weighted by the gate values g h, and then noise is added. Training means making the blend match the target: minimise the squared error of the weighted sum. {s1} In the competitive story, for each input, one unit is picked, with probability g h, and that unit alone produces the target. The model of the target is a mixture: a sum over units of g h, times how likely the target is under unit h. Training maximises the likelihood of that mixture.

*Animation, slide S1-1 · Blend or pick*
- **The device: a case conference on the left, a referral draw on the right.** On "contribute" (6.24 s) three room cards `w₁ w₂ w₃` sit in a row on the left half, under the heading *cooperative*.
- On "blended" (8.08 s) their answers slide down and fuse into one card `Σ_h w_h g_h`, each entering through a slot whose width is its gate value (0.5, 0.3, 0.2, *for example*); on "noise" (11.76 s) a short spray of white ticks scatters around the fused value and settles as `r`, labelled *+ noise*. On "minimise" (16.24 s): `minimise (r − Σ_h w_h g_h)²`.
- s1 (19.52 s): the right half, *competitive*: the same three cards over the triage desk's share bar (0.5, 0.3, 0.2). On "picked" (23.04 s) a white marker drops onto the bar and lands in the violet segment (*one draw*); on "alone" (26.24 s) only the violet card stays lit and its answer drops straight down to `r`; the other two dim.
- On "mixture" (29.84 s) the formula builds under it: `p(r | x) = Σ_h`, then `g_h` in gold on "g" (31.92 s), then `p(r | h, x)` on "likely" (33.44 s); on "maximises" (36.60 s) the caption *maximise the log likelihood*.

**S1.2: Two responsibilities**
- In the competitive story each unit has two responsibilities for an input. `g_h = p(h | x)` uses only the input; `f_h = p(h | x, r)` also looks at the target.
- Two units centered at 0 and 2 (spread 1), predicting 1 and 3. Input x = 0.6, closer to the first: g = 0.69, 0.31.
- The target is 2.9, what unit 2 predicts. After seeing it the responsibility flips: f = 0.27, 0.73 (computed). f is the posterior, g the prior, the target the evidence.

*Voiceover (recorded, F04, 46.2 s; cues s1 24.08):*
> In the competitive story, each unit has two kinds of responsibility for an input. The first, g h, uses only the input. Here are two units, centered at zero and two, predicting one and three. An input arrives at point six, closer to the first unit, so g says about seventy percent unit one, thirty percent unit two. {s1} The second, f h, also looks at the target. The target here is two point nine, which is what unit two predicts, not unit one. After seeing it, the responsibility flips: about twenty-seven percent unit one, seventy-three percent unit two. f is the posterior, g is the prior, and the target is the evidence.

*Animation, slide S1-2 · Two responsibilities*
- On "units" (10.24 s) two bells rise on an axis, blue at 0 and violet at 2; on "predicting" (12.88 s) each bell's room card hangs a short level beside the plot's right axis, at height 1 (blue) and 3 (violet).
- On "arrives" (15.36 s) the input x = 0.6 drops in as a dashed vertical. On "seventy" (20.24 s) the share bar (recurring element 1) fills from the left: blue 0.69, violet 0.31, labelled *g: input only*.
- s1 (24.08 s). **The device: a test result arrives and moves the divider.** On "nine" (29.36 s) a white result slip, *r = 2.9*, slides in from the right edge and pins to the plot as a white dot at height 2.9; on "predicts" (31.04 s) two thin brackets measure its distance to each level: 0.1 to violet, 1.9 to blue.
- On "flips" (35.44 s) the divider inside the share bar slides left, from 69 % to 27 %, over about a second; the bar's border turns dashed and its label becomes *f: input and target*, numbers 0.27 and 0.73.
- On "posterior" (41.68 s) a ghost of the earlier g bar settles above the new one, labelled *prior*, the new one *posterior*; on "evidence" (45.44 s) the result slip gets the word *evidence*.

**S1.3: Updates from f and g**
- Maximising the competitive likelihood gives two short rules. Each unit's output moves toward the target, weighted by f: `Δw_h = η (r − w_h) f_h`.
- Each center moves by f minus g, times the distance to the input: `Δm_h = η (f_h − g_h)(x − m_h) / s_h²`. More responsible than the input suggested (f > g): toward the input. Less (f < g): away. In the example: −0.25 for unit 1 (away), −0.59 for unit 2 (toward), in units of η.
- So competition sharpens the units: each claims the inputs it predicts well, and they spread apart. In the cooperative version units can overlap and share, and their spreads can flatten.

*Voiceover (recorded, F05, 42.3 s; cues s1 12.24 · s2 29.60):*
> Maximise the competitive likelihood, and you get two short rules. Each unit's output moves toward the target, weighted by f h, its responsibility after seeing the target. {s1} And each center moves by f h minus g h, times the distance to the input. If a unit turned out more responsible than the input alone suggested, f bigger than g, it moves toward the input. If it turned out less responsible, it moves away. {s2} So competition sharpens the units: each one claims the inputs it predicts well, and they spread apart. In the cooperative version, units can overlap and share, and their spreads can flatten out.

*Animation, slide S1-3 · Updates from f and g*
- The two-unit example from S1-2, with its levels and the white target. On "output" (5.52 s) the rule `Δw_h = η (r − w_h) f_h` writes in; on "toward" (6.35 s) both levels step toward 2.9 by η f_h (r − w_h) with η = 0.5 (*for example*): blue rises 0.26, violet drops 0.04.
- s1 (12.24 s): the center rule writes in. **The device: a two-tick gauge over each center, f against g.** Above each bell stands a short vertical scale with a solid tick at g and a hollow tick at f (blue: g 0.69, f 0.27; violet: g 0.31, f 0.73); on "minus" (14.64 s) the gap between the ticks fills, downward for blue, upward for violet.
- On "bigger" (22.80 s) violet's filled gap tips over and becomes an arrow on the axis from 2 toward x, length 0.59, labelled *toward x*; on "away" (28.56 s) blue's becomes an arrow from 0 pointing left, length 0.25, *away from x*.
- s2 (29.6 s): on "sharpens" (30.56 s) the two bells narrow; on "apart" (35.52 s) they slide apart, each over the side it predicts well (*illustration*). On "flatten" (41.52 s) they relax into two broad, overlapping humps under the caption *cooperative: overlap, flatter spreads* (*illustration*).

**S1.4: Pause: which way?**
- The example again: centers 0 and 2, input 0.6; g = 0.69, 0.31; f = 0.27, 0.73. Which center moves toward the input?
- Answer: the second. f > g, so it moves toward x: from 2 leftward toward 0.6. The first unit's f < g, so it is pushed away from x; x is to its right, so it moves left too. Both move left, for opposite reasons.
- Working: unit 2, f − g = +0.42, x − m = −1.4 ⇒ left, toward x; unit 1, f − g = −0.42, x − m = +0.6 ⇒ left, away from x.

*Voiceover (recorded, F06, 44.2 s; cues s1 22.52; gap 4.0 s at 18.52):*
> Try one. In that example, the first unit is centered at zero, the second at two, and the input is at point six. g was point six nine and point three one. f was point two seven and point seven three. Which center moves toward the input? <gap 4> {s1} The second one. Its f is bigger than its g, so it moves toward x: from two, leftward, toward point six. The first unit's f is smaller than its g, so it's pushed away from x. The input is to its right, so it moves left too, away. Both move left, for opposite reasons.

*Animation, slide S1-4 · Pause: which way?*
- The axis with the two centers and a white patient chevron at x = 0.6 (set on "point" (7.36 s)). On "g" (8.88 s) the share bar prints 0.69 / 0.31; on "f" (12.64 s) a dashed bar under it prints 0.27 / 0.73. On "Which" (16.24 s) a gold question card: *Which center moves toward x?*
- The gap (18.52–22.52 s): the countdown ring (recurring element 4) empties in the top-right corner; nothing else moves.
- s1 (22.52 s). **The device: footsteps.** On "second" (22.76 s) the answer card turns green: *the second*. On "toward" (26.96 s) violet's center walks: three small footprints step from 2 leftward toward the chevron, toes pointing at it.
- On "pushed" (35.00 s) blue's center walks too, three footprints from 0 leftward, heels toward the chevron: backing away from it.
- On "Both" (41.24 s) both trails of prints brighten together, both pointing left, labelled *toward* and *away*; on "opposite" (42.76 s) the working appears in the card: *unit 2: f − g = +0.42, x − m = −1.4 ⇒ left, toward · unit 1: f − g = −0.42, x − m = +0.6 ⇒ left, away*.

**S1.5: Expectation, maximisation**
- The competitive model is a mixture, so it can be trained by expectation maximisation. E-step: compute f for every instance with the current parameters. M-step for regression: each unit's output is the average of the targets weighted by its responsibilities, `w_h = Σ_t f_hᵗ rᵗ / Σ_t f_hᵗ`.
- Centers and spreads get similar weighted averages, with a condition: those closed forms hold when the inputs are modelled as a mixture too. With a single spread per unit, its update is one number (the average squared distance per dimension), not a full covariance matrix. *(Precision, Appendix A.2.)*
- Classification has no closed-form M-step: the updates are gradient steps.

*Voiceover (recorded, F07, 42.8 s; cues s1 18.48 · s2 36.96):*
> Because the competitive model is a mixture, it can also be trained with expectation maximisation. In the E-step, compute f for every instance, using the current parameters. In the M-step, each unit's output becomes the average of the targets, weighted by its responsibilities. {s1} Centers and spreads get similar weighted averages, but with a condition: those closed forms hold when the inputs are modelled as a mixture too. And if each unit has a single spread, its update is a single number, the average squared distance per dimension, not a full covariance matrix. {s2} For classification there's no closed-form M-step at all, so the updates are gradient steps.

*Animation, slide S1-5 · Expectation, maximisation*
- Twelve instances (xᵗ, rᵗ) as dim dots and the two units' levels (*illustration*). **The device: a ward round that splits every patient into two weighted ghosts.** On "E-step" (6.56 s) a gold vertical cursor, labelled *E*, sweeps left to right across the instances, done by "instance" (8.88 s); as it passes each dot, the dot splits into a blue ghost and a violet ghost whose opacities are its f₁ and f₂.
- On "M-step" (11.92 s) the cursor returns labelled *M*; on "average" (14.56 s) each unit's level glides to the opacity-weighted average of its own ghosts' heights, and on "weighted" (16.12 s) `w_h = Σ_t f_hᵗ rᵗ / Σ_t f_hᵗ` writes in.
- s1 (18.48 s): `m_h = Σ_t f_hᵗ xᵗ / Σ_t f_hᵗ` and a spread line write in under it; on "condition" (22.12 s) a rose-bordered note: *closed forms hold when the inputs are modelled as a mixture too*.
- On "single" (28.88 s) a slate 2 × 2 grid appears beside the spread; on "number" (31.12 s) it folds into a single cell, *s_h²: average squared distance per dimension*, and on "matrix" (36.00 s) the folded grid's ghost is captioned *not a full covariance matrix*.
- s2 (36.96 s): on "classification" (37.56 s) the M label greys; on "gradient" (41.60 s) its one jump is replaced by four short arrows down a small slope: *no closed form: gradient steps*.

---

## S2. Prototypes (~1.2 min) *[§13.7, pp. 498–499]*

**S2.1: Prototypes with labels**
- The same idea for classes: each unit a prototype with a class label; an input gets the label of its nearest prototype.
- Learning vector quantization adjusts them one input at a time: the nearest moves toward the input if the labels agree, away if they don't. `Δm_i = ±η (x − m_i)`.
- Two classes, each in two clumps (80 points each, computed), two prototypes per class started badly. After 20 passes the pushing and pulling sends one prototype to each clump; accuracy 49 % ⇒ 99 % (*one run*).

*Voiceover (recorded, F08, 39.7 s; cues s1 29.76):*
> Now the same idea for classes. Each unit is a prototype with a class label, and an input gets the label of its nearest prototype. Learning vector quantization adjusts the prototypes one input at a time. The nearest prototype moves toward the input if their labels agree, and away from it if they don't. Here are two classes, each in two clumps, with two prototypes per class, started badly: both of each class's prototypes sit in the same clump. {s1} After twenty passes, the pushing and pulling has sent one prototype to each clump. Accuracy goes from forty-nine percent, a coin flip, to ninety-nine.

*Animation, slide S2-1 · Prototypes with labels*
- On "prototype" (3.76 s) one hollow blue ring with a small tag *A*; on "nearest" (7.36 s) a few dim dots around it take its blue (*illustration*).
- On "toward" (15.52 s) a blue input flashes beside it and the ring hops a short step toward it; on "away" (18.08 s) a violet input flashes and the ring hops away from it.
- On "classes" (20.80 s) the computed data fade in: class A blue, class B violet, two clumps each. **The device: misdiagnosis marks that clear as the prototypes travel.** On "badly" (25.36 s) the four hollow rings appear at their starts (both blue rings in one blue clump, both violet in one violet clump) and every point the nearest-prototype rule gets wrong takes a small rose ×: half the points, *accuracy 49 %*.
- s1 (29.76 s): on "pushing" (31.36 s) the four rings glide through their stored positions (every 4 passes, computed), and at each stop the × marks are recomputed: they clear clump by clump, most of them in the first stretch. By "clump" (34.08 s) one ring sits in each clump, filled; two × marks remain.
- On "forty-nine" (36.16 s) the readout *49 %* lights, with *a coin flip* under it on "coin" (37.60 s); on "ninety-nine" (38.72 s) it becomes *⇒ 99 %*, caption *one run, 20 passes*.

**S2.2: Pause: away**
- A prototype of class A at (1, 1); an input of class B at (2, 1), and this prototype is the nearest; η = 0.2. Where does it go?
- Answer: (0.8, 1). The labels disagree, so it moves away: x − m = (1, 0); 0.2 of that, subtracted: `m − η (x − m) = (1, 1) − 0.2 (1, 0) = (0.8, 1)`.

*Voiceover (recorded, F09, 30.5 s; cues s1 18.44; gap 4.0 s at 14.45):*
> Try one. A prototype of class A sits at one, one. An input of class B arrives at two, one, and this prototype is the nearest. The learning rate is point two. Where does the prototype go? <gap 4> {s1} To point eight, one. The labels disagree, so it moves away. x minus m is one, zero. Point two of that, subtracted, takes it from one to point eight.

*Animation, slide S2-2 · Pause: away*
- A small slate grid. On "sits" (2.80 s) the blue prototype ring *A* at (1, 1); on "arrives" (6.40 s) a violet input *B* at (2, 1); on "rate" (10.96 s) *η = 0.2*; on "Where" (12.80 s) a gold question card: *Where does m go?*
- The gap (14.45–18.44 s): the countdown ring; nothing else moves.
- s1 (18.44 s): on "eight," (19.00 s) the answer card, *(0.8, 1)*, and a dashed hollow mark at (0.8, 1). On "disagree" (20.88 s) the tags *A ≠ B*.
- **The device: a vector cut to a fifth and turned round.** On "minus" (23.80 s) an arrow `x − m = (1, 0)` draws from the ring to the input; on "Point" (26.32 s) all but its first fifth fades: `0.2 (1, 0)`; on "subtracted" (27.48 s) the short arrow swings 180° about the ring to point away from the input.
- On "takes" (28.44 s) the ring slides along it into the dashed mark at (0.8, 1); the working writes in: `(1, 1) − 0.2 (1, 0) = (0.8, 1)`.

---

## S3. Experts (~3.3 min) *[§13.8 to §13.8.2, pp. 499–504]*

**S3.1: Constants are not enough**
- So far each unit answered with one number. Near its center a smooth function looks like its value plus a slope times the distance, `f(x) ≈ f(m) + f′(m)(x − m)`; a constant keeps only the first term, so it is good only where the function is flat.
- Two normalised units on the kinked line (computed): with constants (rose) the fit can only blend two levels, RMSE 0.73; with a line in each unit (green), 0.17.
- More constant units help, but lines stay ahead at every size: H = 2, 3, 6, 12 gives constants 0.73, 0.11, 0.11, 0.08 and lines 0.17, 0.10, 0.07, 0.07; with six units, 0.11 against 0.07.

*Voiceover (recorded, F10, 39.1 s; cues s1 14.96):*
> So far each unit has answered with a single number. Near its center, a smooth function looks like its value plus a slope times the distance. A constant keeps only the first term, so it's only good where the function is flat. {s1} Here are two normalised units on the kinked line. With constants, the fit, in rose, can only blend two levels, and misses badly: an error of point seven three. With a line in each unit, in green, it's point one seven. More constant units help, but lines stay ahead at every size: with six units, point one one against point oh seven.

*Animation, slide S3-1 · Constants are not enough*
- **The device: a flat bar that tilts into the tangent.** On "center," (4.16 s) a smooth curve (*illustration*) with a center marked and a short flat bar through it at f(m); on "slope" (7.60 s) the bar tilts until it lies along the curve, and `f(x) ≈ f(m) + f′(m)(x − m)` writes in beside it.
- On "first" (11.12 s) the tilt springs back to flat and the formula's second term greys: *a constant keeps only f(m)*; on "flat" (13.92 s) the bar slides to the curve's flattest stretch, where it hugs the curve.
- s1 (14.96 s): the kinked line (recurring element 3) with two normalised bells under it. On "rose" (20.16 s) the computed constant fit draws in rose; on "badly" (23.44 s) the gaps between it and the points shade faintly rose, and *RMSE 0.73* sets beside it on "three." (25.84 s).
- On "green," (28.40 s) the computed line-per-unit fit draws in green over it, *0.17* on "seven." (29.92 s).
- On "help," (32.00 s) a small table builds, H = 2, 3, 6, 12 against *constants* and *lines*; on "six" (35.64 s) the H = 6 row lights: *0.11 · 0.07*.

**S3.2: A mixture of experts**
- Give every unit a linear model: a mixture of experts. Each expert `w_h = v_hᵀx` is a line in the input (bias included); a gating network decides how much to trust each; the output is the gated sum `y = Σ_h w_h g_h`.
- The gate can be the normalised bells, which look at distances to centers; or a softmax over linear scores, `g_h = exp(m_hᵀx) / Σ_l exp(m_lᵀx)`, whose weight vectors are not centers but hyperplanes that split the input space between the experts.
- More generally, any classifier can gate, and the experts need not be linear.

*Voiceover (recorded, F11, 40.9 s; cues s1 14.64 · s2 35.28):*
> Give every unit a linear model, and you have a mixture of experts. Each expert, w h, is a line in the input. A gating network decides how much to trust each one, and the output is the gated sum. {s1} The gate can be the normalised bells we've seen, which look at distances to centers. Or it can be a softmax over linear scores: each gate unit has a weight vector, and the input's dot product with it decides the share. Those weight vectors aren't centers. They define hyperplanes that split the input space between the experts. {s2} More generally, any classifier can serve as the gate, and the experts don't have to be linear.

*Animation, slide S3-2 · A mixture of experts*
- **The device: the network drawn as a clinic floor plan.** On "experts." (3.36 s) three consulting rooms (recurring element 2) line the right wall; on "line" (7.04 s) each nameplate shows a small line glyph and `w_h = v_hᵀx`.
- On "gating" (8.88 s) the triage desk takes its place at the entrance, with an arrow from the door marked `x`; on "trust" (10.88 s) its share bar fills (0.6 / 0.3 / 0.1, *for example*); on "sum." (13.76 s) the three rooms' outputs meet at a Σ node at the exit: `y = Σ_h w_h g_h`.
- s1 (14.64 s): on "bells" (16.24 s) a small left inset replays the two bells of S1-2 (*callback*) and their normalised shares, *looks at distances to centers*.
- On "softmax" (20.80 s) a right inset: a square floor (the input space, *illustration*) with three gold weight vectors from its centre; on "share." (27.36 s) the floor tints by whichever score is largest; on "aren't" (29.36 s) a center dot placed at one arrow's tip is struck out, *not a center*; on "hyperplanes" (31.20 s) the tint boundaries harden into three straight walls: the floor divided into three wards.
- s2 (35.28 s): on "classifier" (36.56 s) the desk's label changes from *softmax* to *any classifier*; on "linear." (40.16 s) the nameplates' line glyphs change to *any model*.

**S3.3: Cooperate or compete**
- The same two linear experts with a softmax gate, trained on the kinked line both ways (computed). Cooperative: `Δv_h ∝ (r − y) g_h x`, `Δm_h ∝ (r − y)(w_h − y) g_h x`. Competitive: `Δv_h ∝ (r − w_h) f_h x`, `Δm_h ∝ (f_h − g_h) x`.
- Both find the two lines: RMSE 0.078 and 0.073.
- The difference is in the gate: the competitive gate's weights end up 3.3 times larger (±4.32 against ±1.31), so it hands over almost like a switch (the region where 0.1 < g < 0.9 is about 0.5 wide, against 1.7). Cooperation gives smoother outputs, which suits regression; competition tends to learn faster and splits more decisively.

*Voiceover (recorded, F12, 46.2 s; cues s1 24.40):*
> Train the same two experts both ways. Cooperatively, each expert moves with the error of the blended output, weighted by its gate, and the gate moves to favour experts that beat the blend. Competitively, each expert moves with its own error, weighted by f, and the gate moves by f minus g. Both find the two lines, with errors of about point oh seven. {s1} The difference is in the gate. The competitive gate's weights end up more than three times larger, so it hands over from one expert to the other almost like a switch. The cooperative gate blends over a wider region. Cooperation gives smoother outputs, which suits regression. Competition tends to learn faster, and splits the input more decisively.

*Animation, slide S3-3 · Cooperate or compete*
- Two panels of the kinked line, *cooperative* left and *competitive* right. On "Cooperatively," (2.96 s) the left panel's two rules write in under it; on "Competitively," (12.56 s) the right panel's.
- On "find" (20.56 s) each panel draws its two expert lines (dashed blue, dashed violet) and then its output (green), computed; on "seven." (23.60 s) *RMSE 0.078* and *RMSE 0.073*.
- s1 (24.4 s): on "gate." (25.60 s) a gold-framed strip appears under each panel: the gate value g₁(x) as a ramp of shade across x (computed), wide on the left, narrow on the right.
- **`exposure`, the video's only one.** On "three" (28.80 s) a copy of the cooperative strip slides under the competitive one and its exposure rises by about 1.7 stops (×3.3) over ~2 s: the soft ramp clips into a narrow edge and lands on the computed competitive strip; the copy fades by "switch." (33.56 s), where a gold tick marks the competitive hand-over at g = 0.5. Caption: *gate weights ×3.3 (1.31 ⇒ 4.32)*.
- On "wider" (36.51 s) a bracket spans the cooperative ramp's middle (0.1 < g < 0.9, about 1.7 wide); on "smoother" (38.88 s) *smoother: suits regression* under the left panel, and on "faster," (43.20 s) *faster, more decisive splits* under the right.

**S3.4: Experts for classes**
- Each expert a classifier giving a probability per class through a softmax; the answer is the gated sum `y_i = Σ_h g_h y_ih`.
- Competitive: f comes from how well each expert explains the target, the probability it gave the true class: `f_h ∝ g_h y_ch`. Two experts trusted equally (g = 0.5, 0.5) give the true class 0.9 and 0.2 ⇒ f = 0.82, 0.18.
- The updates keep their shape: `Δv_ih = η (r_i − y_ih) f_h x` (toward the one-hot target, weighted by f) and `Δm_h = η (f_h − g_h) x` (both checked numerically against the log likelihood).

*Voiceover (recorded, F13, 43.8 s; cues s1 13.36 · s2 34.96):*
> The same machinery works for classes. Now each expert is a classifier: it gives a probability for each class, through a softmax. The network's answer is the gated sum of those probabilities. {s1} In the competitive version, f again comes from how well each expert explains the target: here, the probability it gave the true class. Two experts, trusted equally by the gate. One gives the true class point nine, the other point two. After seeing the label, their responsibilities become about point eight two and point one eight. {s2} And the updates keep their shape. Each expert moves toward the one-hot target, weighted by f, and the gate moves by f minus g.

*Animation, slide S3-4 · Experts for classes*
- On "classifier:" (4.16 s) two room cards each open a three-bar chart of class probabilities (*illustration*, classes 1–3); on "softmax." (8.00 s) a small *softmax* tag on each; on "sum" (11.20 s) the output chart forms beside them, each bar the average of the two (g = 0.5 each).
- s1 (13.36 s): on "true" (20.80 s) class 1 is marked the true class, a white outline round its bar in both charts. On "equally" (23.76 s) the share bar shows 0.5 / 0.5; on "nine," (26.88 s) and "two." (28.40 s) the true-class bars print 0.9 and 0.2.
- **The device: cut, stack, stretch.** On "label," (30.08 s) each true-class bar is scaled by its gate value (to 0.45 and 0.10), lifted out of its chart and laid end to end, 0.55 long; on "become" (31.76 s) the joined pair stretches to the full width of a dashed share bar: *f = 0.82 / 0.18*, with `f_h ∝ g_h y_ch` beside it.
- s2 (34.96 s): on "one-hot" (38.80 s) a white outline chart (1, 0, 0) appears as the target; on "weighted" (40.00 s) each expert's bars ease toward it, the first expert's by a large step (f = 0.82), the second's by a small one (f = 0.18); on "f" (42.64 s) both update rules write in.

**S3.5: A model per question**
- Taken to the extreme, local learning trains nothing in advance: when a query arrives, find its k nearest training points, fit a small model to just those, predict, and throw it away.
- Here: query x = 1.6, the 15 nearest points (x from 1.31 to 1.93), a least-squares line through them (slope 1.06, computed), prediction 1.76.
- Very accurate, because every model is fitted exactly where it's needed; the cost is keeping all the data and fitting a new model for every question.

*Voiceover (recorded, F14, 28.2 s; cues s1 17.92):*
> Taken to the extreme, local learning doesn't train anything in advance. When a query arrives, find its k nearest training points, fit a small model to just those, use it to predict, and throw it away. Here, a line through the fifteen points nearest the query. {s1} It can be very accurate, because every model is fitted exactly where it's needed. The cost is that you keep all the data, and fit a new model for every single question.

*Animation, slide S3-5 · A model per question*
- The kinked line, no model drawn; on "advance." (3.76 s) a small caption *nothing trained*. On "query" (5.28 s) a white pin drops onto the axis at x = 1.6.
- **The device: the desk calls its nearest patients in.** On "nearest" (7.56 s) a hairline flicks from the pin to each of the 15 nearest points in order of distance, each turning green as it is called; on "fit" (8.96 s) a short green line draws through just those; on "predict," (12.00 s) a green-ringed dot sets on it above the pin (1.76); on "away." (13.16 s) the line fades to a faint dashed ghost, *discarded*.
- On "Here," (14.28 s) the caption *k = 15, a line*, and the ghost line firms up again for the rest of the slide.
- **`radial-progressive-pixelate`, the video's only one.** s1 (17.92 s): centred on the pin, the plot coarsens into blocks that grow with distance, from sharp inside the called neighbourhood to large blocks at the plot's edges, fully on by "accurate," (18.80 s); on "exactly" (20.88 s) the caption *fitted exactly where it's needed*; the blocks resolve back by "cost" (23.28 s).
- On "keep" (24.08 s) all 120 points pulse once, *keep all the data*; on "new" (25.92 s) a second pin drops at x = −1.5 (*for example*), its own call list still empty: *a new model for every query*.

---

## S4. Soft trees (~3.0 min) *[§13.9, pp. 504–506; S4.5 from §13.8 p. 499 and §13.3 pp. 483–486]*

**S4.1: Gates on gates**
- An expert doesn't have to be a line: it can be a mixture of experts itself, with its own gate.
- Do that at every level: a hierarchical mixture of experts. A gate at the top splits the input between two sub-mixtures, each splits again, down to simple experts at the bottom.
- Read each gate as a decision node and each expert as a leaf: a decision tree. Unlike an ordinary tree, the splits are soft: an input goes down every branch, partly.

*Voiceover (recorded, F15, 32.2 s; cues s1 7.60 · s2 19.76):*
> Now stack them. An expert doesn't have to be a line. It can be a mixture of experts itself, with its own gate. {s1} Do that at every level, and you get a hierarchical mixture of experts: a gate at the top splits the input between two sub-mixtures, each of which splits again, down to simple experts at the bottom. {s2} Read each gate as a decision node, and each expert as a leaf, and it's a decision tree. The difference from an ordinary tree is that the splits are soft: an input goes down every branch, partly.

*Animation, slide S4-1 · Gates on gates*
- **The device: a clinic plan whose departments nest, then unfold into a tree.** The floor plan of S3-2 in miniature: one triage desk over three rooms. On "line." (3.12 s) the middle room's nameplate line glyph dims; on "itself," (5.44 s) a slow camera push-in into that room shows a smaller desk and two smaller rooms inside it.
- s1 (7.6 s): the camera pulls back; on "every" (8.16 s) the plan re-forms as a two-level hierarchy of nested rectangles: one desk at the top, two departments each with its own desk, four leaf rooms. On "top" (12.64 s) the top desk lights gold, on "again," (16.64 s) the two department desks, on "bottom." (18.88 s) the four leaf rooms.
- s2 (19.76 s): on "Read" (19.76 s) the nested rectangles lift apart and re-arrange top-down over ~2 s: walls become edges, desks become round gold decision nodes, leaf rooms become square leaves. On "node," (21.36 s) and "leaf," (23.12 s) the labels *decision node* and *leaf*.
- On "partly." (31.52 s) the caption *soft splits: every branch, partly*.

**S4.2: The soft tree**
- One node: a gate `g = sigmoid(mᵀx)`, a sigmoid of a weighted sum of the inputs. That is a split on a hyperplane, like a multivariate decision tree, except that the answer isn't left or right.
- The node's output: `y = g y_L + (1 − g) y_R`.
- In a deeper tree every input travels down every path; each leaf's contribution is weighted by the product of the gates along its path. The leaves are lines, so the whole tree is a smooth blend of lines.

*Voiceover (recorded, F16, 35.8 s; cues s1 22.16):*
> Here's one node of a soft tree. It computes a gate, g, a sigmoid of a weighted sum of the inputs. That's a split on a hyperplane, like a multivariate decision tree, except that the answer isn't left or right. The node's output is g times what the left subtree says, plus one minus g times what the right subtree says. {s1} In a deeper tree, every input travels down every path, and each leaf's contribution is weighted by the product of the gates along its path. The leaves here are lines, so the whole tree is a smooth blend of lines.

*Animation, slide S4-2 · The soft tree*
- On "node" (0.64 s) one gold decision node; on "sigmoid" (4.84 s) a small plot of g against mᵀx draws beside it, 0 to 1.
- On "hyperplane," (8.32 s) an inset: a square two-input space with a vertical cut, labelled *one input* (*illustration*). **`skew`, the video's only one.** On "multivariate" (9.80 s) the cut's layer skews over ~1.5 s (the square's frame, on its own layer, stays square) until the cut leans across the square, labelled *all the inputs*.
- On "isn't" (12.56 s) the oblique cut widens into a soft band: g fades from 1 on one side to 0 on the other. On "left" (16.80 s) `y = g y_L` writes in; on "right" (20.40 s) `+ (1 − g) y_R`.
- s1 (22.16 s): the depth-2 tree. **The device: a ribbon that splits by the gates.** On "every" (23.52 s) a ribbon enters at the root and divides at each node into two ribbons whose widths are the gate values (g = 0.7, g_L = 0.6, g_R = 0.2, *for example*); on "product" (28.56 s) the four leaf widths are labelled `g·g_L = 0.42`, `g·(1 − g_L) = 0.28`, `(1 − g)·g_R = 0.06`, `(1 − g)(1 − g_R) = 0.24`.
- On "lines," (32.12 s) each leaf shows a line glyph `vᵀx`; on "blend" (34.40 s) the caption *a smooth blend of lines*.

**S4.3: Pause: one soft node**
- A soft node has gate value 0.8; its left subtree says 2, its right subtree −1. What does the node output?
- Answer: 1.4. `0.8 × 2 = 1.6`; `0.2 × (−1) = −0.2`; add them.

*Voiceover (recorded, F17, 24.6 s; cues s1 15.15; gap 4.0 s at 11.15):*
> Try one. A soft node has a gate value of point eight. Its left subtree says two, its right subtree says minus one. What does the node output? <gap 4> {s1} One point four. Point eight times two is one point six. Point two times minus one is minus point two. Add them.

*Animation, slide S4-3 · Pause: one soft node*
- On "node" (1.60 s) one gold node; on "eight." (3.60 s) *g = 0.8* on it; on "two," (5.92 s) the left child shows *2*; on "minus" (8.16 s) the right child *−1*. On "What" (9.52 s) a gold question card: *y = ?*
- The gap (11.15–15.15 s): the countdown ring; nothing else moves.
- s1 (15.15 s): on "One" (15.15 s) the answer card, *1.4*. **The device: head-to-tail arrows on a number line.** A number line from −1 to 2 under the node; on "eight" (17.07 s) an arrow grows from 0 to 1.6, labelled `0.8 × 2`.
- On "two" (20.27 s) a second arrow grows from the first one's head back to 1.4, labelled `0.2 × (−1)`; on "Add" (23.79 s) the point 1.4 lights green and the working writes in: `0.8 × 2 + 0.2 × (−1) = 1.6 − 0.2 = 1.4`.

**S4.4: Training the tree**
- Every gate is smooth, so the whole tree trains by gradient descent: the error at the root is passed down each path, multiplied by the gate values along the way: backpropagation again.
- A depth-2 soft tree trained on a curve with two bends (150 points, computed): its three splits settle at −0.50, −0.02 and 0.53, and it follows the curve closely (RMSE 0.092).
- Make every gate hard, 0 or 1: the bends become corners, there's a big jump at the middle split, and the error doubles, 0.092 ⇒ 0.189. The softness is part of the fit.

*Voiceover (recorded, F18, 41.5 s; cues s1 26.08):*
> Because every gate is a smooth function, the whole tree can be trained by gradient descent. The error at the root is passed down each path, multiplied by the gate values along the way: backpropagation again. Here's a depth-two soft tree trained on a curve with two bends. Its three splits settle at about minus a half, zero, and plus a half, and it follows the curve closely. {s1} Now take the same tree and make every gate hard, zero or one. The bends become corners, there's a big jump at the middle split, and the error doubles, from point oh nine to point one nine. The softness is part of the fit.

*Animation, slide S4-4 · Training the tree*
- The depth-2 tree of S4-2, small, upper left. On "root" (6.88 s) an error token *e* sits at the root; on "passed" (7.44 s) it starts down both edges, and on "multiplied" (9.28 s) it is rescaled at each node by that edge's gate, with S4-2's example values (*callback*): 0.7e and 0.3e, then 0.42e, 0.28e, 0.06e, 0.24e at the leaves. On "backpropagation" (12.08 s) the caption *backpropagation again*.
- On "depth-two" (14.80 s) the plot: the 150 computed points of the curve with two bends; on "trained" (16.16 s) the soft tree's fit draws in green. On "minus" (20.56 s), "zero," (21.68 s) and "plus" (22.48 s) three dashed verticals drop in at −0.50, −0.02 and 0.53; on "closely." (24.72 s) *RMSE 0.092*.
- s1 (26.08 s). **`shatter`, the video's only one.** On "hard," (28.64 s) the green curve shatters into shards that fall away over ~1.5 s, leaving the computed hard-gated fit beneath in rose: straight pieces with corners at the outer splits and a jump at the middle one.
- On "jump" (33.52 s) a bracket marks the jump at x = −0.02 (from −0.60 to 0.59); on "doubles," (35.84 s) *0.092 ⇒ 0.189*; on "softness" (39.68 s) the caption *the softness is part of the fit*.

**S4.5: Where local stops paying**
- Each local unit covers one patch, so you need a unit for every patch the data visits. Patches a tenth wide: 10 on a line, 100 on the unit square, 1,000 in three dimensions, 10,000,000,000 in ten.
- A distributed code, with many units partly on, reuses every unit everywhere and grows far more slowly.
- Hence the hybrids: a line that carries the rule, experts that fit a slope instead of a constant, trees that split only where the data need it. And real data rarely fill the space: they sit near a few patches, and that's where the units go.

*Voiceover (recorded, F19, 43.3 s; cues s1 18.72):*
> Local units have a price, though. Each one covers one patch, so you need a unit for every patch the data visits. Cover a line with patches a tenth wide, and you need ten. The unit square needs a hundred. Three dimensions, a thousand. Ten dimensions, ten billion. {s1} A distributed code, where many units are partly on, reuses every unit everywhere, and grows far more slowly. That's why the methods here lean on hybrids: a line that carries the rule, experts that fit a slope instead of a constant, trees that split only where the data needs it. And real data rarely fill the whole space. They sit near a few patches, and that's where the units go.

*Animation, slide S4-5 · Where local stops paying*
- **The device: the clinic needs a room per patch, and the building grows.** On "patch," (3.60 s) one consulting room on a line; on "ten." (10.40 s) a strip of 10 rooms, each a tenth of the line; on "hundred." (12.60 s) the strip repeats into a 10 × 10 floor; on "thousand." (14.80 s) the floor stacks into 10 storeys, an isometric block of 1,000 rooms; on "billion." (17.60 s) the block gives way to the figure *10,000,000,000 rooms* and a small table: d = 1, 2, 3, 10 ⇒ 10, 100, 1,000, 10¹⁰.
- s1 (18.72 s): on "distributed" (18.80 s) a few broad, overlapping units beside it (*illustration*); on "reuses" (22.00 s) three inputs light the same few units in three different mixes, *many units partly on*.
- On "hybrids:" (28.12 s) three chips line up, each on its word: *a line for the rule* on "line" (29.36 s), *a slope per expert* on "experts" (31.04 s), *splits only where needed* on "trees" (34.12 s).
- **`brightness`, the video's only one.** On "real" (37.24 s) the 10 × 10 floor returns with a cloud of points (*illustration*) lying in a narrow band across it; on "rarely" (37.88 s) the floor's brightness falls to about a third over ~1.5 s, except the dozen rooms the points sit in, which stay lit.
- On "units" (42.40 s) a unit dot drops into each lit room.

---

## S5. Outro (~0.5 min)

**S5.1: Who answers, and how**
- Three ways to answer from a patch: a constant, as with bells; a line, as with a mixture of experts; a structure, gates on gates, as in a soft tree.
- All of them split the input into regions and let a local unit answer for each.
- All face the same choice, cooperating or competing: how much the units share decides how smooth the answer is, and how sharply the input space is divided.

*Voiceover (recorded, F20, 30.1 s; cues s1 18.48):*
> So, three ways to answer from a patch. A constant, as with bells. A line, as with a mixture of experts. Or a structure, gates on gates, as in a soft tree. All of them split the input into regions, and let a local unit answer for each. {s1} And all of them face the same choice, between cooperating and competing. How much the units share decides how smooth the answer is, and how sharply the input space is divided.

*Animation, slide S5-1 · Who answers, and how*
- Three room cards in a corridor: on "constant," (3.36 s) the first shows a flat dash, *bells*; on "line," (5.76 s) the second a line, *experts*; on "structure," (9.12 s) the third a small gold tree, *soft trees*.
- On "regions," (15.12 s) an axis runs under the corridor and each room's floor becomes a region of it; on "answer" (17.12 s) each room's glyph drops onto its own region.
- s1 (18.48 s). **The device: glass walls or solid ones.** On "cooperating" (21.20 s) the walls between rooms turn to frosted glass and the output over the axis is S3-3's computed cooperative curve, smooth across the walls (*callback*); on "competing." (22.32 s) the walls set solid and the output becomes S3-3's competitive curve, handing over sharply at the wall.
- On "share" (24.64 s) the walls settle half-way, half glass; on "divided." (29.28 s) the closing line writes in as a banner: *How much the units share decides how smooth the answer is.*

---

## Appendix A: Facts and corrections

1. **Two responsibilities (S1-2 to S1-4), computed.** Bells at 0 and 2, s = 1; p = exp(−0.18) = 0.835 and exp(−0.98) = 0.375 ⇒ g = 0.690, 0.310. With unit noise variance, likelihoods exp(−(2.9 − 1)²/2) = 0.164 and exp(−(2.9 − 3)²/2) = 0.995 ⇒ f = 0.269, 0.731. Center moves (f − g)(x − m)/s² = (−0.421)(0.6) = −0.253 and (+0.421)(−1.4) = −0.589. S1-3's Δw step uses η = 0.5 (*for example*): 0.5 × 0.269 × 1.9 = 0.26 and 0.5 × 0.731 × (−0.1) = −0.04.
2. **Correction carried from the chapter outline (no. 6): closed-form M-step.** The source gives closed-form M-step updates for centers and spreads; they are exact only when the inputs are modelled as a mixture too (a joint model); in the conditional model the gate's M-step is not closed form. The source's covariance update also yields a full matrix where the units carry a single spread each; with one spread the update is the average squared distance per dimension. The recorded voice says both (F07); the screen's rose note in S1-5 repeats it.
3. **LVQ run (S2-1).** Classes A and B, 80 points each (two clumps per class, σ = 0.55), prototypes started at two instances of one clump per class, deliberately unlucky (the source initialises with random instances of each class); 20 passes, η = 0.1 (1 − pass/20); positions stored every 4 passes. Accuracy at the stored positions: 49.4 %, 99.4 %, 98.8 %, 98.1 %, 98.1 %, 98.8 %. The recorded "forty-nine percent … to ninety-nine" matches the start and end (98.8 % rounds to 99); most marks clear in the first 4 passes, which the slide shows honestly.
4. **Other computed numbers.** Constants against lines on the kinked line (normalised units, centers evenly spaced on [−2.7, 2.7], spread 0.6 × spacing, least squares): H = 2: 0.734 / 0.170; H = 3: 0.109 / 0.102; H = 6: 0.108 / 0.071; H = 12: 0.075 / 0.066. Mixture of experts (two linear experts, softmax gate): cooperative RMSE 0.078, gate weights ±1.308; competitive 0.073, ±4.316 (ratio 3.30); width of 0.1 < g < 0.9: about 1.65 and 0.50. Local fit at x = 1.6: 15 nearest (x 1.31–1.93), slope 1.06, intercept 0.06, prediction 1.76. Soft tree: splits −0.02 (root), −0.50, 0.53; RMSE soft 0.092, hard 0.189 (ratio 2.05); hard fit jumps from −0.595 to 0.587 across the root split. Experts for classes: 0.5 × 0.9 = 0.45, 0.5 × 0.2 = 0.10 ⇒ f = 0.818, 0.182. Pauses: (0.8, 1) and 1.4. Patches: 10ᵈ for d = 1, 2, 3, 10.
5. **Labelled on screen as not from the source or not computed:** S0-1's three patches, input and share values; S0-2's directory board; S1-1's gate values and draw; S1-3's η = 0.5 and the sharpening/flattening bells; S1-5's twelve instances; S2-1's rule demonstration; S3-1's smooth curve; S3-2's share values and the softmax floor; S3-4's three-class charts and step sizes; S3-5's second query; S4-2's two-input square and example gate values (reused in S4-4); S4-5's distributed units and data band; S3-3's exposure copy (an illustration of the gain; the strips themselves are computed).
6. **Data sources.** All computed data are frozen in `part3/storyboard/frames.js` (`DATA`: `fg`, `lvq`, `lp`, `xs`/`ys`/`grid`, `cl`, `moe`, `tree`, `tp`), written by the scratch script `p3data.py` (numpy, seed 5) during the deck build; the script is not in the repo, so the build reads `DATA` and recomputes nothing. The kinked line is y = 0.8|x| + 0.3x plus noise σ = 0.08 (120 points); the two-bend curve is −1 below −1, 0.8x between, 1 above, plus 0.2 sin 3x and noise σ = 0.06 (150 points). *(2026-12-09: the chapter's data scripts and their inputs are now copied into `products/patch-by-patch/src/`; see its README.txt.)*
7. **Checked and correct in the source** (chapter outline): f and g and the (f − g) center rule; the cooperative and competitive mixture-of-experts updates with softmax gating; the soft-tree updates. The classification updates of S3-4 were checked numerically against the log likelihood during the deck build.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part3/narration/main/F*.txt` and `part3/tools/gen-narr.mjs` (`SPOKEN`: η ⇒ "eta", ρ ⇒ "rho", σ ⇒ "sigma", RBF ⇒ "R-B-F", LVQ ⇒ "L-V-Q", a safety net only; none of them is used in this part's narration). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `g_h`, `f_h`, `w_h` | "g h", "f h", "w h" | F03, F04, F05, F11 |
| unit h | "unit h" | F03 |
| 0.6, 0.69, 0.31 | "point six", "point six nine", "point three one" | F04, F06 |
| 0.27, 0.73 | "twenty-seven percent", "seventy-three percent"; "point two seven", "point seven three" | F04, F06 |
| (1, 1), (2, 1), (0.8, 1) | "one, one", "two, one", "point eight, one" | F09 |
| x − m | "x minus m" | F09 |
| 0.73, 0.17, 0.11, 0.07 | "point seven three", "point one seven", "point one one", "point oh seven" | F10, F12 |
| 0.092, 0.189 | "point oh nine", "point one nine" | F18 |
| 10¹⁰ | "ten billion" | F19 |
| LVQ | "Learning vector quantization" (spelled out) | F08 |
| EM | "expectation maximisation" | F07 |
| E-step, M-step | "E-step", "M-step" | F07 |
| softmax | "softmax" | F11, F13 |
| one-hot | "one-hot" | F13 |
| −1, −0.2 | "minus one", "minus point two" | F17 |

## Appendix C: Build plan

A Remotion project in `products/patch-by-patch/part3/video/`, using the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/` (`package.json`, `package-lock.json`, `tools/`, `public/`, `src/` except `scenes/`). Its `new-video.mjs` hard-codes the Verified Rust paths: run an adapted copy, or do its steps by hand. `node_modules` as an APFS clone (`cp -cR`) of a working install, as that script does. Drop `verus.tsx` (code panels) from the imports.
2. **Swap the palette** in `src/kit.tsx` (`C`) to this series': ground #16181d, ink #ebe7e0, dim #8b919c, hairline #343a46, blue #6aa9ff, violet #b39dff, cyan #5fd3e0, gold #ffbf5e, green #5fd99a, rose #ff6b6b, slate #9aa3b5. Write a new `motifs.tsx` for the recurring elements: the triage desk with its share bar (solid for g, dashed for f), the consulting-room card (nameplate, number or line glyph), the kinked-line plot, and use the kit's countdown ring.
3. **Audio.** Copy `part3/deck/audio/F01.mp3 … F20.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 20 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): `duration`, `cues`, `gaps`, `words`. **No TTS is run.** Scene ids `F01 … F20`; scene length = audio duration + 0.3 s tail; ~0.65 s per scene in all. Each animation step is keyed by a cue name (`s1`) or a recorded time key (`'28.64s'`), resolved by a helper `at(scene, 'hard', 28.64)` that finds that word's start in `words` and fails the build if it is more than 0.35 s away.
5. **Pauses.** F06 (gap at 18.52 s), F09 (14.45 s) and F17 (11.15 s), each 4.0 s: the ring runs exactly over the gap; every other element in those scenes is frozen for its duration; the top-right corner is clear.
6. **Data.** Copy `DATA` from `part3/storyboard/frames.js` into `video/src/data.json`; every plot reads it. Nothing is recomputed in the video.
7. **Heavy effects,** through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>` around the one layer each touches: `exposure` (S3-3; `stops`), `radial-progressive-pixelate` (S3-5; `center`, `width`, `height`, `start`, `startBlockSize`, `endBlockSize`), `skew` (S4-2; `x`, `y`, `origin`), `shatter` (S4-4; `time`, `pattern`, `origin`, `strength`, `gravity`, `seed`, …), `brightness` (S4-5; `amount`). **Parameters are unchecked:** the names come from the `.d.ts` files; values are first guesses to be set in stills.
8. **Stills → review → render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, gold only for the gate, labels on illustrations); then render to `video/out/ask-the-expert.mp4` (1920×1080), expected length about 12:42.
9. **Build notes (2026-12-09, storyboard build).** Data: `video/tools/mkdata.mjs` copies `DATA` from `storyboard/frames.js` into `video/src/data.json` and adds values derived from it, with checks that stop the build: the LVQ misclassified points at each stored snapshot (accuracies 49.4, 99.4, 98.8, 98.1, 98.1, 98.8 %, matching A.3), the local fit at x = 1.6 (slope 1.06, prediction 1.76, x 1.31–1.93) and the 0.1 < g < 0.9 bands of both trained gates. `motifs.tsx` re-derives the two-unit f, g and center moves and asserts them against A.1. Deviations from the slide notes:
    - **S3-3 `exposure`:** the gate strips encode how decided the gate is, gold brightness |2g₁ − 1| (dark where it blends, captioned *gate g₁(x): dark where it blends*), not a plain g₁ ramp. A multiplicative gain on a plain ramp only clips one side; on this encoding +1.7 stops (×3.25) narrows the dark hand-over band symmetrically, and the cooperative band at |2g − 1| < 0.3 is about as wide as the competitive band at 0.1 < g < 0.9 (0.45 against 0.5), so the copy lands on the computed strip. The bright ends whiten while the gain is up (about 2 s). Copy slides in on "three", gains over 1.8 s, drops onto the competitive strip and fades by "switch."; labelled *illustration* while it is up.
    - **S3-5 `radial-progressive-pixelate`:** centred on the prediction point, sharp core (start 0.1), end block size ramps 1 → 40 from s1 to "accurate," and back to 1 from 22.3 s to "cost". Clamped ≥ 1.
    - **S4-2 `skew`:** x skew 0 → 30° over 1.5 s on the cut's own layer; after the window the same oblique line is drawn in plain SVG, then the soft band is a gold gradient across it.
    - **S4-4 `shatter`:** pattern `glass`, 24 repetitions, strength 3, gravity 6, 1.8 s from "hard,"; the rose hard fit is drawn under it from the same word.
    - **S4-5 `brightness`:** the floor dims by an offset of −0.35 over 1.5 s from "rarely"; after the window it is drawn plainly at the matching dim level. The lit rooms (the cells the 46 illustrative band points visit) sit on a layer above the effect.
    - **S5-1:** the hand-over of the S3-3 curves is at x = 0, mid-axis, not under a corridor wall, so the glass/solid wall is a pane on the plot at x = 0 as well as the walls between the cards. At "share" both curves stay at half strength (the competitive one dashed); no morph between them.
    - **S1-5:** the twelve instances and the starting levels (1.6, 2.4) are illustrative; ghosts' opacities are their f under the two-unit bells, and the levels glide to the computed weighted averages.
    - **S0-1:** each room's answer is the computed mean of its patch's points (1.11, 0.38, 2.23), and its line the patch's least-squares line. Small captions added: *only unit 3 answers*, *each unit: a line of its own*.
    - **S1-3:** the center arrows are labelled *−0.59η* and *−0.25η*; small level-step labels *+0.26* / *−0.04*.
    - Countdown rings follow `timing.json` (gaps 18.52, 14.45, 11.15 s, 4.0 s each); answer steps start 3 frames after s1.
10. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Ask the Expert*, the old deck's title, kept: the recorded voice opens with it (F02).
- **Recorded lines that lean on a rule,** left as recorded (the voiceover is fixed):
  - F11: "The gate can be the normalised bells we've seen". In the chapter series the normalised bells came from another part; here the screen makes the line true inside the video by replaying S1-2's two normalised bells (a named callback). Recommended if ever re-recorded: "The gate can be normalised bells, which look at distances to centers."
  - F12: "Both find the two lines, with errors of about point oh seven." The computed errors are 0.078 and 0.073; the screen shows both exactly.
  - No recorded line names a person, a book, a chapter or another video.
- **On screen versus the old reveal.js deck:**
  - **Unit 2 is violet, not gold.** Gold now means only the gate (the desk, its share bar, gate curves, tree nodes); in the old deck unit 2 and the gate were both gold. Cooperative and competitive are no longer colour-coded (they were blue and gold); they are labelled.
  - The old static three cards of the cold open become the corridor demonstration at one input; the old four-stop road map becomes the lobby directory.
  - New pictures: the referral draw on the share bar, the result slip that moves the divider, the f/g gauges, the footprints, the ward round with ghost copies, the misdiagnosis marks, the cut-to-a-fifth vector, the tilting tangent bar, the clinic floor plan and its wards, the exposure gain, cut-stack-stretch, the called patients, the nesting departments, the skewed cut and the gate ribbons, head-to-tail arrows, the shattered fit, the growing building with its lights, the glass walls.
  - S1-5's EM instances, S3-4's class charts and S4-2's gate values are illustrations; the old deck had none of these numbers either.
  - S2-1 shows the × marks clearing mostly in the first stored stretch, as computed, rather than gradually.
- **Devices avoided** because earlier Alpaydın videos used them: membership bars and dot size as weight (soft labels), leashes, the k-nn sphere and the street (neighbours), dealt cards, faders, the dial, magnets, trails, typewriters and count-ups, the conveyor, glow on outliers and the line-to-curve morph. The S3-2 expert glyphs change to *any model* as text, not by bending a line into a curve.

## Appendix E: Coverage

| Frame | Slide | Old beat (`patch-by-patch/OUTLINE.md`, Part 3) | Source section and PDF pages |
|---|---|---|---|
| F01 | S0.1 | 3.1 Cold open | §13.6 p. 495; §13.8 pp. 499–501 (preview) |
| F02 | S0.2 | 3.2 Title | — |
| F03 | S1.1 | 3.3 Cooperative vs competitive | §13.6 pp. 495–496 |
| F04 | S1.2 | 3.4 Two responsibilities | §13.6 pp. 496–497 |
| F05 | S1.3 | 3.5 The updates | §13.6 p. 497 |
| F06 | S1.4 | 3.6 Pause 1 | §13.6 p. 497 |
| F07 | S1.5 | 3.7 EM | §13.6 p. 498 |
| F08 | S2.1 | 3.8 LVQ | §13.7 pp. 498–499 |
| F09 | S2.2 | 3.9 Pause 2 | §13.7 p. 498 |
| F10 | S3.1 | 3.10 Constants aren't enough | §13.8 pp. 499–500 |
| F11 | S3.2 | 3.11 Mixture of experts | §13.8 pp. 500–502 |
| F12 | S3.3 | 3.12 Training both ways | §13.8.1–13.8.2 pp. 502–504 |
| F13 | S3.4 | 3.12b Experts for classes | §13.8.2 pp. 503–504 |
| F14 | S3.5 | 3.13 Local learning on demand | §13.8 p. 502 |
| F15 | S4.1 | 3.14 Stack the gates | §13.9 p. 504 |
| F16 | S4.2 | 3.15 The soft tree | §13.9 pp. 504–505 |
| F17 | S4.3 | 3.16 Pause 3 | §13.9 p. 505 |
| F18 | S4.4 | 3.17 Training it | §13.9 pp. 505–506 |
| F19 | S4.5 | 3.17b Where local stops paying | §13.8 p. 499; §13.3 pp. 483–486 |
| F20 | S5.1 | 3.18 Outro | — |

Not used, as in the old deck: the competitive-RBF classification log likelihood and its update terms (pp. 497–498); radial gating's update for the cooperative experts (p. 503); the source's digit-recognition comparison for local learning (p. 502); K > 2 classes in the soft tree (p. 506); the Notes (pp. 506–507) and the exercises.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (triage desk and share bar, room cards, kinked line, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the x-axis as a clinic corridor, one room per patch; three ways to answer at one input | — |
| S0-2 | a lobby directory whose rows fill as the road map is read | — |
| S1-1 | answers fused through gate-width slots (case conference) against a draw dropped on the share bar (referral) | — |
| S1-2 | a test-result slip that slides the share bar's divider from g to f | — |
| S1-3 | two-tick f/g gauges whose gaps tip over into center arrows; bells sharpening apart | — |
| S1-4 | footprints: one center walks toward x, the other backs away, both left | — |
| S1-5 | a ward-round cursor splitting each instance into weighted ghosts; units averaging their ghosts; a 2 × 2 folding to one cell | — |
| S2-1 | misdiagnosis × marks clearing as prototypes glide through their stored positions | — |
| S2-2 | a vector cut to a fifth and turned round | — |
| S3-1 | a flat bar tilting into the tangent (Taylor), then computed fits and a table | — |
| S3-2 | the network as a clinic floor plan; the input floor walled into wards by hyperplanes | — |
| S3-3 | a gain pushing the soft gate ramp into a near-switch | `exposure` |
| S3-4 | true-class bars cut, stacked end to end and stretched into f | — |
| S3-5 | the desk calling its nearest patients; the plot sharp only round the query | `radial-progressive-pixelate` |
| S4-1 | nested departments (push-in), unfolding into a tree | — |
| S4-2 | an axis-parallel cut skewed into a hyperplane; a ribbon dividing by the gates | `skew` |
| S4-3 | head-to-tail arrows on a number line | — |
| S4-4 | an error token rescaled down the edges; the smooth fit shattering into the hard one | `shatter` |
| S4-5 | a building of rooms growing 10 ⇒ 100 ⇒ 1,000 ⇒ 10¹⁰; lights down on unvisited rooms | `brightness` |
| S5-1 | walls between rooms turning to glass or setting solid | — |
