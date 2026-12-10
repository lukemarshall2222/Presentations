# Errors Flow Backward
### The multilayer perceptron: why its hidden layer must bend, what it can represent, and how backpropagation carries each output's error back to the weights that caused it
*A remake outline for the multilayer-perceptron and backpropagation sections of Chapter 11, "Multilayer Perceptrons", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), sections 11.5–11.7, PDF pp. 372–388 (`material/intro-ML.pdf`). The chapter outline is `products/multilayer-perceptrons/OUTLINE.md` (Part 2); every plot and number is the computed one from `products/multilayer-perceptrons/src/data.py`, as stored in `part2/storyboard/frames.js` (Appendix A).*

A rendered video (Remotion, 1920×1080) of 24 scenes that reuses the recorded voiceover in `part2/deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, a chapter, a section, a figure or an exercise, on screen or in the voice, and it assumes no other video: no series line, no "part 2". The one idea it leans on, the perceptron and its update, is stated on screen in full where the voice says "the one we already know" (S3.1). Recorded lines that lean outside the video are listed in Appendix D and left as recorded.
- **No people** beyond what the recorded voice already names, and it names none. The universal-approximation result is "proved in nineteen eighty nine"; the screen says only *(1989)*. Anything drawn is a diagram, a pipe or a plot, never a figure of a person, except the two stick figures in S5.3's illustrated photo.
- **Forward references are dropped on screen.** The voice is fixed, so its outro tease ("Next: what those hidden units actually learn…", F24) stays as said, with nothing named or promised on screen.
- **Every number and plot is computed,** as the chapter outline says: the worked step, the sin 6x fits and their error curves, the fitted hidden units, and the 40 exclusive-or restarts all come from `data.py`. The sin 6x data and the restarts are random draws and are labelled *one simulation* on screen. Pictures that are not data (the smooth function of S2.2, the photo of S5.3, the trap of S6.2) are labelled *illustration* or *for example*.
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue, written *s2 (20.80 s)*, or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time, written *on "squashes" (20.88 s)*. Nothing is scheduled past a scene's recorded end.
- **Short scene gaps:** about 0.6 s between one voice and the next (0.3 s tail, no end holds).
- **Three pause beats** (S1.3, S3.5, S4.4), found by the `<gap 4>` in F05, F13 and F18. The 4 s countdown ring runs exactly over the recorded silence, and nothing else moves while it runs.
- **One animation per slide,** written directly under it (*Animation, slide S3-3 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: a value going forward through a pipe, an error coming back along one, a valve shut, two steps cancelling into a bump. None is decoration.
  - One moving idea at a time, and only while the narration is on it. Nothing moves in silence or during a countdown.
  - No device is used twice in this video, except the five recurring elements below and callbacks named as callbacks. Metaphors come from one world, **plumbing and a water network**: valves, tees, confluences, a cistern, a tipping bucket, a float valve, a U-bend trap, an exploded parts drawing. Nothing reuses the Alpaydın videos' signature devices (conveyor, glow on outliers, line-to-curve morph) or the devices ruled out in *Ask the Neighbours* (camera pans and push-ins, count-ups, card flips, path morphs, liquid cylinders, the machine with pipes, spreading liquid, the colour drain, rolling marbles, the dial, and the rest of that list). "Stamp green / red" is never a slide's main idea.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*).
- **Heavy effects** (`@remotion/effects/<name>`), each used once, for one meaning, for a few seconds:
  - `radial-progressive-blur` (`radialProgressiveBlur`): **S3.1**, the output's point of view: sharp at the output, everything farther away going soft, so the hidden values are all it sees.
  - `linear-gradient-tint` (`linearGradientTint`): **S1.2**, the sigmoid as a smooth threshold: a hard light/dark cut softening into a gradient across the axis of weighted sums.
  - `light-trail` (`lightTrail`): **S3.3**, the output's error travelling back along each connection, the moment the voice says it travels.
  - `tint` (`tint`): **S5.2**, same update equation, different y: one stacked equation tinted in each output's colour while not one character moves.
  - `zoom-blur` (`zoomBlur`): **S6.2**, forty runs fast-forwarded through four thousand passes each.
  - No other heavy effect is used. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:45.6 of recorded speech (885.6 s over 24 frames), about **15:01** with ~0.65 s per scene for tails and gaps. 7 sections, 24 slides. |
| **Assumed audience** | Someone who knows what a classifier and a regression are, has met vectors and the chain rule, and has heard of neural networks but never trained one by hand. The perceptron (a weighted sum, nudged by η (r − y) x) is restated on screen where it is used. |
| **Thesis** | Sigmoid hidden units map the input into a new space where a linear output layer suffices; without the nonlinearity the two layers collapse into one matrix. A hidden layer can represent any Boolean function (at up to 2ᵈ units) and, with enough units, approximate any continuous function, though nothing says how many or that training will find them. The output layer trains like a perceptron on the hidden values; each hidden unit gets its error by the chain rule, (r − y) v_h z_h(1 − z_h), carried back from the output: backpropagation. The same equations serve several outputs, two classes, K classes and several labels. It does not always work: 14 of 40 exclusive-or restarts get stuck, so train from several starts and keep the best. |
| **One-line answer** | A hidden layer to bend the boundary; the chain rule to carry the error back and train it. |

**Terminology (all already in the recorded voiceover; on screen as it is said):**
- **Hidden unit** z_h: a perceptron with a sigmoid, on the inputs. **Hidden layer:** the middle column; nobody tells it what to output.
- **First-layer weights W** (w_h for unit h, w_hj from input j); **second-layer weights V** (v_ih from hidden unit h to output i; v_h when there is one output). **Bias / constant unit:** x₀ = +1 and z₀ = +1.
- **Sigmoid:** sigmoid(a) = 1 / (1 + exp(−a)), a smooth threshold from 0 to 1. **Hyperbolic tangent** (tanh): the same shape from −1 to 1.
- **Backpropagation:** the output's error carried back along each connection by the chain rule. **Learning factor** η (spoken "eta").
- **Batch / online / minibatch learning; epoch** (one pass through the training set; the voice also says "pass").
- **Training error / validation error** (on points the network never trained on).
- **Cross-entropy, softmax, posterior probability; several labels at once** (multilabel).
- **Local trap:** the voice says only that a stuck run's error is no longer reduced by small steps; the screen says the same, never "local minimum" as a claim (Appendix A.7).

### Notation on screen
- **Subscripts are real subscripts.** In this outline `z_h`, `w_hj`, `v_ih`, `x_d`, `z_H`, `y_K`, `r_i` mean the letters after `_` set as a true subscript (smaller, lowered), never as a superscript letter. Unicode subscripts are used where they exist (x₁, z₂, v₀). The example index t is a superscript, as in the source: `rᵗ`, `yᵗ`, `z_hᵗ`.
- **Structure:** `z_h = sigmoid(w_hᵀx)`, `y_i = Σ_h v_ih z_h + v_i0`.
- **Error and updates (regression):** `E = 1/2 Σ_t (rᵗ − yᵗ)²`; `Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ`; `Δw_hj = η Σ_t (rᵗ − yᵗ) v_h z_hᵗ(1 − z_hᵗ) x_jᵗ`.
- **Chain rule:** `∂E/∂y = −(r − y)`, `∂y/∂z_h = v_h`, `∂z_h/∂w_hj = z_h(1 − z_h) x_j`.
- **Several outputs:** `Δv_ih = η Σ_t (r_iᵗ − y_iᵗ) z_hᵗ`; `Δw_hj = η Σ_t [Σ_i (r_iᵗ − y_iᵗ) v_ih] z_hᵗ(1 − z_hᵗ) x_jᵗ`.
- **Linear collapse:** `y = V(Wx) = (VW)x`.
- **Fractions** as `1/2`, never `½`; **arrows** `→` and `⇒`, never `⟹`; transpose `ᵀ`. Exclusive or is written *exclusive or* in captions and `XOR` only inside the formula line of S2.1.
- **Never more than ~4 lines of prose** on screen beside a formula, table or plot. Lists build one item at a time.

### Visual language
Keep the series' palette and colour code (the chapter's storyboards, `part2/storyboard/draw.js`), on the kit's near-black ground:
- **Blue #6aa9ff:** inputs x_j and data points (the inlet taps).
- **Violet #b39dff:** units: hidden chambers z_h and outputs y_i.
- **Gold #ffbf5e:** weights: every valve, every w and v label.
- **Cyan #5fd3e0:** the forward direction and the sigmoid: values travelling left to right, soft steps.
- **Rose #ff6b6b:** errors and anything wrong: r − y, the backward flow, stuck runs.
- **Green #5fd99a:** correct outputs, updates (the update card), successful runs.
- **Slate #9aa3b5:** the constant +1 units, unlit rows, scaffolding. **Paper #ebe7e0** text, **dim #8b919c** captions.
- Figtree for words, JetBrains Mono for formulas and numbers. Pipes are drawn as clean double-line schematics, never photoreal.

### Recurring elements
1. **The pipe schematic.** The network drawn as plumbing: inputs are blue inlet taps on the left, hidden units and outputs are violet round chambers, every connection is a pipe, and every weight is a small gold valve on its pipe whose handle angle shows the weight's size (shut at 0). The constant +1 units are slate. Values travel forward in cyan; errors travel back in rose. Built in S0.1 and S1.1; used in S1.3, S3.1, S3.3, S3.4, S3.5, S5.1, S5.3 and S6.1.
2. **The exclusive-or square.** The unit square with its four corners: (0,1) and (1,0) filled green (answer 1), (0,0) and (1,1) open (answer 0). S0.1, S1.2, S1.4, S2.1, S6.2, S6.3.
3. **The sin 6x panel.** x from −0.5 to 0.5; the twenty training points (blue) and sin 6x as a dim dashed line; corner label *one simulation*. S4.1, S4.2, S4.3.
4. **The update card.** A green card with three slots, *learning factor* · *error received* · *input*, which every update fills: the output layer's (S3.1), the hidden layer's (S3.2), the hidden error's share (S3.3), several outputs (S5.1), the stacked class versions (S5.2), and its final plain-words form (S6.3).
5. **The countdown ring.** Top-right, 4 s, on the three pause beats only. Nothing else sits in the top-right corner while it is up, and nothing else moves.

### Running examples and data sets (all computed in `data.py` unless marked)
- **Exclusive or, by hand** (S0.1, S1.4, S2.1): hidden units with weights ±1 and bias −0.5, output an OR (weights +1, +1, bias −0.5); each unit outputs 1 if its sum is above 0. z₁ fires on (1,0), z₂ on (0,1).
- **One step with numbers** (S3.4): x = 1, r = 1, w = (w₀, w₁) = (0, 0.5), v = (v₀, v₁) = (0.1, 0.8), η = 1, linear output. z = 0.622, y = 0.598, r − y = 0.402; Δv₁ = 0.250, Δw₁ = 0.076.
- **sin 6x** (S4.1–S4.3): 20 training and 20 validation points, x uniform on [−0.5, 0.5], noise of standard deviation 0.1; two hidden units, online backpropagation, η = 0.5, 300 epochs. Fits at 100, 200 and 300 epochs; training / validation mean squared error 0.103 / 0.164, 0.118 / 0.172, 0.020 / 0.056. Final hidden units 11.79x − 0.37 and 3.83x − 1.42; v = 3.10, −3.44; v₀ = −0.65.
- **Exclusive or from 40 random starts** (S6.2): weights uniform in (−1, 1), η = 0.5, 4000 epochs, sigmoid output; 26 learn it, 14 get stuck. The first success (seed 0) and a typical failure (outputs 0.00, 0.51, 1.00, 0.51).
- **Illustrations** (labelled): the smooth function of S2.2, f(x) = 0.5 + 0.28 sin(2π(x − 0.1)) + 0.08 sin(6πx) on [0, 1]; the twelve-example training set of S3.6; the photo of S5.3; the class bars of S5.2; the trap profile of S6.2.

### Pause beats (4 s countdown ring each)
1. **S1.3 (F05, gap at 12.59 s).** **Pause 1:** take the sigmoids out of the hidden layer: how many layers is the network, really? *One: VW is a single matrix.*
2. **S3.5 (F13, gap at 8.83 s).** **Pause 2:** if v_h = 0, what is Δw_hj? *Zero: a unit with no say in the output gets no error.* Hence small random starting weights, in [−0.01, 0.01] in the source, so units differ and sigmoids are not saturated.
3. **S4.4 (F18, gap at 10.11 s).** **Pause 3:** two slightly shifted sigmoids, one multiplied by a negative weight, added: what shape? *A bump.* More units, more bumps.

---

## S0. Cold open (~1.0 min) *[§11.5, Fig. 11.7; PDF pp. 375–377]*

**S0.1: Exclusive or, in two layers**
- Exclusive or, which a single perceptron cannot solve, solved by three of them: two hidden units that each draw a line, and an output unit.
- The top hidden unit fires when x₁ is on and x₂ off; the bottom one the other way round. Run the four inputs: for (0,0) and (1,1) neither fires; for the other two exactly one does.
- The output is an OR of the two, and gets all four rows right: two lines, then an OR. The hard part is learning such weights from examples.
- Table: x₁ x₂ | z₁ z₂ | y = 0 0 | 0 0 | 0 · 0 1 | 0 1 | 1 · 1 0 | 1 0 | 1 · 1 1 | 0 0 | 0.

*Voiceover (recorded, F01, 38.72 s; cues s1 16.56 · s2 26.48 · s3 31.84):*
> Here's the problem a single perceptron can't solve, exclusive or, solved with three of them. The two units in the middle each draw a line. The top one fires when x one is on and x two is off. The bottom one fires the other way round. {s1} Run the four inputs through. For zero, zero, and for one, one, neither middle unit fires. For the other two, exactly one does. {s2} The output unit is just an OR of the middle two, and it gets all four rows right. {s3} Two lines, then an OR. The wiring is easy. The hard part is learning weights like these from examples.

*Animation, slide S0-1 · Exclusive or, in two layers*
- On "three" (5.28 s) the pipe schematic (recurring element 1) assembles: two blue inlet taps x₁, x₂, two violet chambers z₁, z₂, one output chamber y; gold valve labels +1 and −1 on the pipes, *bias −0.5* by each chamber, caption *each unit: 1 if its sum > 0, else 0*. On "line." (8.64 s) the exclusive-or square (recurring element 2) appears bottom-left; on "top" (9.68 s) z₁'s line x₁ − x₂ = 1/2 draws across it with corner (1,0) on its firing side; on "bottom" (14.16 s) z₂'s line x₂ − x₁ = 1/2 with corner (0,1).
- s1 (16.56 s). **The device: each row of the table is a test flow through the pipes.** On "zero," (18.88 s) row 00: both taps stay shut, no cyan reaches either chamber, and the table's z columns read 0 0. On "one," (20.32 s) row 11: both taps open; along each +1 pipe a cyan flow pushes in, along each −1 pipe a rose counter-push meets it, and at each chamber they cancel, so on "neither" (21.36 s) both chambers stay hollow and the row reads 0 0.
- On "other" (23.60 s) rows 01 and 10 run in turn: only one +1 pipe carries flow, and the chamber at its end turns solid violet; on "exactly" (24.56 s) the table reads 0 1 and 1 0.
- s2 (26.48 s): on "OR" (28.00 s) the two pipes into y carry whatever fired; y turns solid for rows 01 and 10 only, and on "right." (30.96 s) the y column 0 1 1 0 completes, its ones in green.
- s3 (31.84 s): caption *two lines, then an OR*. On "hard" (35.64 s) every gold valve label fades to a gold "?": the weights are what must be learned.

**S0.2: Title: Errors Flow Backward**
- Title *Errors Flow Backward*; subtitle *the multilayer perceptron, and how to train it*.
- Four stops: the shape of a network with a hidden layer and why it must be nonlinear · what it can represent · backpropagation, with numbers and on a real curve · classes and labels.

*Voiceover (recorded, F02, 20.64 s; cues s1 2.24):*
> Errors Flow Backward. {s1} We'll look at the shape of a network with a hidden layer, and why that layer has to be nonlinear. Then what such a network can represent. Then backpropagation, the way to train it, worked through with numbers and on a real curve. And finally, the same network for classes and labels.

*Animation, slide S0-2 · Title: Errors Flow Backward*
- On "Errors" (0.00 s) the title sets over a single horizontal pipe drawn as a cutaway. **The device: the flow reverses behind the title.** On "Backward." (1.04 s) a rose flow enters the pipe from the right and runs leftward under the letters, from *Backward* to *Errors*, and stops at the left end within a second.
- s1 (2.24 s): the title rises to the top and the pipe becomes a water main across the frame with four inspection hatches. On "shape" (2.80 s) hatch 1 lifts: *the structure*, and on "nonlinear." (6.80 s) a small *why it must bend* tag hangs under it.
- On "represent." (9.60 s) hatch 2: *what it can represent*. On "backpropagation," (11.20 s) hatch 3: *backpropagation*, with tags *a step with numbers* on "numbers" (14.56 s) and *a real curve* on "curve." (16.08 s).
- On "classes" (19.12 s) hatch 4: *classes and labels*. No series line, no part number.

---

## S1. The structure (~2.7 min) *[§11.5; PDF pp. 372–375]*

**S1.1: The multilayer perceptron**
- Inputs x₁ … x_d plus the constant +1 on the left; hidden units in the middle; outputs on the right.
- Each hidden unit is a perceptron with a sigmoid: `z_h = sigmoid(w_hᵀx)`, a weighted sum of the inputs, squashed.
- Each output is a perceptron on the hidden values: `y_i = Σ_h v_ih z_h + v_i0`; the hidden layer has its own constant unit z₀ = +1 for the bias.
- The inputs only pass values on, so this is two layers of weights: W into the hidden units, V into the outputs. Nobody tells the middle units what to output: they are hidden.

*Voiceover (recorded, F03, 48.80 s; cues s1 12.00 · s2 22.08 · s3 36.12):*
> Here's the general shape. On the left, the inputs, x one to x d, plus the constant plus one. In the middle, the hidden units. On the right, the outputs. {s1} Each hidden unit, z h, is a perceptron with a sigmoid: it takes a weighted sum of the inputs, with its own weight vector w h, and squashes it. {s2} The outputs are perceptrons too, but their inputs are the hidden values. Output y i is the sum over h of v i h times z h, plus a bias, and the hidden layer has its own constant unit for that. {s3} The inputs only pass values on, so this counts as two layers: the first-layer weights W, and the second-layer weights V. Nobody tells the middle units what to output, which is why they're called hidden.

*Animation, slide S1-1 · The multilayer perceptron*
- The full pipe schematic builds column by column as named: on "left," (2.00 s) the blue taps x₁, x_j, x_d, and on "constant" (5.76 s) the slate +1; on "middle," (7.84 s) violet chambers z₁, z_h, z_H; on "right," (10.08 s) outputs y₁, y_i, y_K. Pipes join every input to every hidden chamber and every chamber to every output.
- s1 (12.00 s). **The device: a cutaway of one hidden chamber.** z_h opens in section at the lower left. On "weighted" (16.80 s) its incoming pipes merge in a manifold, a gold valve w_hj on each, and the merged line reads `w_hᵀx`; on "squashes" (20.88 s) the merged flow passes through a reducer fitting labelled *sigmoid* and leaves as `z_h = sigmoid(w_hᵀx)`, a level that can only sit between 0 and 1.
- s2 (22.08 s): the second bank of pipes turns gold. On "Output" (26.64 s) `y_i = Σ_h v_ih z_h + v_i0` sets term by term as said, `Σ_h` on "sum" (28.40 s); on "constant" (34.60 s) a slate +1 chamber z₀ appears at the top of the hidden column with one pipe to y_i, its valve labelled `v_i0`.
- s3 (36.12 s): on "pass" (37.20 s) the input column is shown to have no chambers at all, only taps. On "two" (39.44 s) two brackets run under the pipe banks, labelled *W* on "W," (41.60 s) and *V* on "V." (43.60 s). On "hidden." (48.16 s) a wall panel slides over the middle column, leaving only the pipes running in and out of it: the units are in the wall, hidden.

**S1.2: Why the middle must bend**
- Without the sigmoid, the hidden values are `z = Wx` and the outputs `y = Vz = V(Wx) = (VW)x`: one matrix, a linear model, as if there were no hidden layer.
- The sigmoid is a smooth threshold: near 0 for large negative sums, near 1 for large positive ones, and differentiable everywhere, which training needs. The hyperbolic tangent, from −1 to 1, works the same way.
- With a nonlinear hidden layer the network can bend its decision boundary, which exclusive or needs.

*Voiceover (recorded, F04, 43.44 s; cues s1 10.00 · s2 20.80 · s3 36.72):*
> Why do the hidden units need the sigmoid? Suppose they didn't have it. Then the hidden values are W times x, and the outputs are V times that. {s1} But V times W x is just the matrix V W, times x. One matrix: a linear model, exactly what we had with no hidden layer at all. {s2} The sigmoid is a smooth version of the threshold: near zero for large negative sums, near one for large positive ones, and differentiable everywhere, which training will need. The hyperbolic tangent, running from minus one to one, works just as well. {s3} With a nonlinear hidden layer, the network can bend its decision boundary, which is exactly what exclusive or needed.

*Animation, slide S1-2 · Why the middle must bend*
- On "Suppose" (2.88 s) a compact two-bank schematic; on "didn't" (3.44 s) the reducer fittings lift off the hidden chambers (callback to S1-1's cutaway). On "W" (6.08 s) `z = Wx` sets beside the first bank; on "V" (8.48 s) `y = Vz`.
- s1 (10.00 s). **The device: the brackets move.** `y = V(Wx)` is written out; on "matrix" (12.40 s) the parentheses lift off `(Wx)`, slide left and settle round `(VW)`, and `VW` fuses into one gold block. On "One" (15.12 s) rose caption *one matrix: a linear model again*.
- s2 (20.80 s): a horizontal band spans the weighted sum a from −6 to 6, with the hard threshold drawn as a sharp cut, dark left of 0 and bright right of it. **`linear-gradient-tint`, the video's only one:** on "smooth" (21.96 s) the cut softens into a gradient, dark to bright, across the middle of the band, and the cyan curve `sigmoid(a) = 1 / (1 + exp(−a))` draws over it. On "negative" (25.12 s) the left end is labelled 0, on "positive" (27.44 s) the right end 1; the tint lifts by "differentiable" (28.64 s), where a short tangent segment slides once along the curve, a slope at every point.
- On "hyperbolic" (32.08 s) a small second plot: cyan `tanh(a)` from −1 to 1, caption *the same shape, from −1 to 1*.
- s3 (36.72 s): on "bend" (39.28 s) the exclusive-or square (recurring element 2) shows the boundary of S0-1's network: a band between the two lines, bent round the two green corners, while a single straight line beside it is crossed out on "exclusive" (42.24 s).

**S1.3: Pause: without the sigmoids**
- Question card: *Take the sigmoids out of the hidden layer. However many hidden units, how many layers does the network really have?*
- Answer: one. The whole thing is `y = (VW)x`, a single matrix from inputs to outputs. A middle narrower than the inputs or the outputs can only limit what that matrix can be.
- A hidden layer earns its keep only through its nonlinearity.

*Voiceover (recorded, F05, 33.31 s; cues s1 16.59; gap 4.0 s at 12.59):*
> Your turn. Take the sigmoids out of the hidden layer, so every hidden unit just passes its weighted sum on. However many hidden units there are, how many layers does this network really have? <gap 4> {s1} One. The whole thing is V W, a single matrix from inputs to outputs. And if the middle is narrower than the inputs or the outputs, it can only limit what that matrix can be. A hidden layer earns its keep only through its nonlinearity.

*Animation, slide S1-3 · Pause: without the sigmoids*
- On "Your" (0.00 s) the gold question card and a small pipe schematic below it: three inputs, two hidden chambers, three outputs. On "sigmoids" (1.64 s) the two chambers' reducer fittings unscrew and lie beside them; on "many" (7.84 s) the hidden column briefly holds two, five, then nine plain chambers (*for example*) and settles back to two by "really" (11.68 s).
- Gap 12.59 s – 16.59 s: the countdown ring (recurring element 5) empties top-right. Nothing else moves.
- s1 (16.59 s): on "One." (16.59 s) green *one*. **The device: a coupling that unscrews and changes nothing.** The two pipe banks are drawn as two straight lengths joined by a coupling at the hidden column; on "whole" (17.75 s) the coupling unscrews and the two lengths butt together into one straight run, and on "single" (19.95 s) it is labelled `y = (VW)x`.
- On "narrower" (23.87 s) the run necks down to a constriction where the two hidden chambers were, between a three-wide inlet and a three-wide outlet; on "limit" (26.99 s) caption *a narrow middle can only limit VW*.
- On "nonlinearity." (31.99 s) the two reducer fittings screw back onto the chambers, in green.

**S1.4: A space where a line is enough**
- The exclusive-or network sends each input to a pair of hidden values (z₁, z₂): (0,1) → (0,1), (1,0) → (1,0), and both (0,0) and (1,1) → (0,0).
- In the hidden space the classes are linearly separable: one line, z₁ + z₂ = 1/2, does it.
- That is what the hidden layer is for: it maps the inputs into a space where a line is enough.

*Voiceover (recorded, F06, 33.92 s; cues s1 9.92 · s2 20.32):*
> Now watch the exclusive-or network move the points. On the left, the four inputs. The hidden layer maps each one to a pair of hidden values. {s1} Zero, one goes to zero, one. One, zero goes to one, zero. And both zero, zero and one, one land on the same spot: zero, zero. {s2} In this new space, the classes are separable. One line, z one plus z two equals a half, does it. That's what the hidden layer is for: it maps the inputs into a space where a line is enough.

*Animation, slide S1-4 · A space where a line is enough*
- On "left," (3.92 s) the exclusive-or square (recurring element 2) as *inputs (x₁, x₂)*; on "hidden" (6.08 s) an empty second square to its right, *hidden values (z₁, z₂)*, with a short arrow *hidden layer* between them.
- s1 (9.92 s). **The device: points travel to their hidden values, and two of them merge.** On "Zero," (9.92 s) the green point (0,1) lifts and travels in an arc to (0,1) in the right square; on "One," (12.52 s) (1,0) travels to (1,0).
- On "both" (15.08 s) the two open points (0,0) and (1,1) set off together along their own arcs, and on "same" (17.76 s) arrive at the same corner (0,0) and fuse into one open point with a double outline, labelled *(0,0) and (1,1)*.
- s2 (20.32 s): on "line," (23.92 s) the gold line z₁ + z₂ = 1/2 draws across the right square between the merged point and the two green ones; on "half," (26.64 s) its label. On "enough." (33.28 s) caption *a space where a line is enough*.

---

## S2. What it can represent (~1.5 min) *[§11.6; PDF pp. 376–378]*

**S2.1: Every Boolean function**
- Any Boolean function is a disjunction of conjunctions: AND terms joined by an OR. `XOR = (x₁ AND NOT x₂) OR (NOT x₁ AND x₂)`.
- Build it that way: one hidden unit per row of the table whose answer is 1, each an AND that fires only on its own row, and an output unit that ORs them.
- It works for any Boolean function, but with d inputs the table has 2ᵈ rows, so up to 2ᵈ hidden units, and the network is a lookup table: it memorises rows rather than finding structure.

*Voiceover (recorded, F07, 41.76 s; cues s1 14.32 · s2 26.00):*
> How far does this go? Any Boolean function can be written as AND terms joined by an OR. Exclusive or is: x one and not x two, or not x one and x two. {s1} So build it that way. One hidden unit for each row of the table where the answer is one, each an AND that fires only on its own row, and an output unit that joins them with an OR. {s2} That works for any Boolean function. But with d inputs, the table has two to the d rows, so you might need two to the d hidden units. And a network like that is just a lookup table: it memorises rows, rather than finding any structure behind them.

*Animation, slide S2-1 · Every Boolean function*
- On "Boolean" (2.24 s) the exclusive-or truth table (x₁ x₂ | r), its two true rows green. On "Exclusive" (6.80 s) the mono line `XOR = (x₁ AND NOT x₂) OR (NOT x₁ AND x₂)` sets under it; its first bracket lights on "x" (8.64 s), the OR on "or" (11.12 s), the second bracket on "not" (11.76 s).
- s1 (14.32 s). **The device: a branch per true row.** On "row" (17.20 s) each green row grows a short pipe to the right ending in a violet AND chamber; on "own" (22.16 s) each chamber takes its row as a label, *x₁ AND NOT x₂* and *NOT x₁ AND x₂*; on "OR." (25.20 s) the two branches join a green OR chamber.
- s2 (26.00 s): on "inputs," (29.04 s) the table doubles downward, d = 3 (8 rows), d = 4 (16), d = 5 (32), its branches doubling with it; on "two" (30.48 s) the label `2ᵈ rows`, and on "hidden" (33.76 s) `up to 2ᵈ hidden units` as the branch column runs off the bottom of the frame (true rows marked *for example*).
- On "lookup" (36.72 s) every branch gets a tag printed with its exact row, like keys on a hook board; on "structure" (40.64 s) rose caption *it memorises rows; it finds no structure*.

**S2.2: Every continuous function**
- Two thresholds, x above a and x below b, joined by an AND, make a box; in two dimensions four lines make a box, with a second hidden layer doing the ANDs.
- Give each box the function's value at its centre and add them up: a piecewise-constant staircase. More, narrower boxes, and it hugs the curve.
- Better: one hidden layer of sigmoids is enough to approximate any continuous function as closely as you like (1989). Approximate, not exact; enough units, but not how many; and nothing about whether training finds the weights.

*Voiceover (recorded, F08, 46.08 s; cues s1 4.16 · s2 16.80 · s3 26.40):*
> What about continuous functions? Here's one way to see it. {s1} Two thresholds make a box: x above a, and x below b, joined by an AND. In two dimensions, four lines make a box, with a second hidden layer doing the ANDs. {s2} Give each box the function's value at its centre, add them all up, and you get a staircase. More, narrower boxes, and the staircase hugs the curve. {s3} Better still, it was proved in nineteen eighty nine that one hidden layer of sigmoids is enough to approximate any continuous function, as closely as you like. But notice what that says. Approximate, not exact. Enough hidden units, but not how many. And nothing about whether training will find the right weights.

*Animation, slide S2-2 · Every continuous function*
- On "continuous" (0.56 s) a smooth curve draws dim over x from 0 to 1, labelled *illustration*. Its floor is drawn as the bottom of a long open trough.
- s1 (4.16 s). **The device: a trough divided by gates.** On "above" (6.72 s) a gate wall drops into the trough at a; on "below" (8.32 s) a second at b; on "AND." (10.32 s) the compartment between them fills gold: the box `a < x < b`. On "two" (11.52 s) a small plan-view inset: four walls close into a square cell, and on "second" (14.40 s) its caption *a second hidden layer does the ANDs*.
- s2 (16.80 s): on "Give" (16.80 s) gates split the trough into six compartments, and each fills with violet water to the curve's value at its centre; on "staircase." (21.12 s) the waterline is outlined: a staircase. On "More," (22.32 s) the partitions double to 12, and on "narrower" (22.88 s) to 24; by "hugs" (24.96 s) the waterline lies close along the curve.
- s3 (26.40 s): on "proved" (27.76 s) a green card *one hidden layer is enough to approximate any continuous function (1989)*. Then three rose caveats, one per phrase: on "Approximate," (37.68 s) the thin sliver between waterline and curve is shaded rose, *approximate, not exact*; on "Enough" (40.16 s) *enough units: how many? not said*; on "nothing" (43.20 s) *will training find them? not said*.

---

## S3. Backpropagation (~4.4 min) *[§11.7, §11.7.1; PDF pp. 378–381]*

**S3.1: Training the output layer**
- The output is a weighted sum of the hidden values, `y = Σ_h v_h z_h + v₀`; for regression the error is `E = 1/2 Σ_t (rᵗ − yᵗ)²`.
- Seen from the output, the hidden values are just inputs, so it is a perceptron and the update is the perceptron's: `Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ`.
- The hidden weights are the problem: a hidden unit has no target. Where does its error come from?

*Voiceover (recorded, F09, 34.08 s; cues s1 13.04 · s2 27.68):*
> So how do we train it? Start at the end. The output is a weighted sum of the hidden values, and for regression the error is half the squared difference from the target, summed over the examples. {s1} From the output's point of view, the hidden values are just inputs. So it's a perceptron, and the update is the one we already know: delta v h is eta, times r minus y, times z h, summed over the examples. {s2} The hidden weights are the problem. There's no target for a hidden unit, so where does its error come from?

*Animation, slide S3-1 · Training the output layer*
- On "end." (2.72 s) the pipe schematic with one output: inputs dim at the left, hidden column z₀ (+1), z₁, z_h, z_H, and the output chamber y lit. On "weighted" (4.84 s) `y = Σ_h v_h z_h + v₀`; on "half" (8.72 s) `E = 1/2 Σ_t (rᵗ − yᵗ)²`.
- s1 (13.04 s). **`radial-progressive-blur`, the video's only one: the output's point of view.** On "point" (13.84 s) the blur ramps in, centred on y: sharp at the output, softer with distance, so the input column at the far left melts away and the hidden column sits at the edge of focus. On "inputs." (16.00 s) the hidden column's label changes from *hidden units* to *inputs*.
- On "perceptron," (17.60 s) the sharp region reads as a perceptron: inputs z_h, valves v_h, one output. On "delta" (21.20 s) the update card (recurring element 4) fills: `Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ`, its slots η · *error received* (r − y) · *input* z_h, with a small caption *the perceptron's update: learning factor × error × input*.
- s2 (27.68 s): the blur clears by "hidden" (27.84 s) and the inputs return. On "target" (30.24 s) each hidden chamber shows a rose "?"; on "error" (32.96 s) a second update card for w_hj appears with its *error received* slot empty.

**S3.2: The chain rule**
- A hidden weight w_hj changes the hidden value z_h, which changes the output y, which changes the error.
- The three slopes: `∂E/∂y = −(r − y)`, `∂y/∂z_h = v_h`, `∂z_h/∂w_hj = z_h(1 − z_h) x_j`.
- Multiply them and step against the slope: `Δw_hj = η Σ_t (rᵗ − yᵗ) v_h z_hᵗ(1 − z_hᵗ) x_jᵗ`.

*Voiceover (recorded, F10, 43.84 s; cues s1 11.12 · s2 15.84 · s3 21.60 · s4 30.96):*
> From the chain rule. A hidden weight, w h j, changes the hidden value z h, which changes the output y, which changes the error. {s1} The error's slope with respect to y is minus, r minus y. {s2} The output's slope with respect to z h is just v h, the weight on that hidden unit. {s3} And the hidden value's slope with respect to its weight is the sigmoid's slope, z h times one minus z h, times the input, x j. {s4} Multiply them, step against the slope, and the update is: eta, times r minus y, times v h, times z h, one minus z h, times x j, summed over the examples.

*Animation, slide S3-2 · The chain rule*
- On "chain" (0.40 s) four fittings in a row, joined by pipe: gold `w_hj` → violet `z_h` → violet `y` → rose `E`. **The device: a nudge travelling down a line of fittings.** On "changes" (4.64 s) a small cyan pulse leaves the w_hj valve and reaches z_h; on "changes" (7.44 s) it passes on to y; on "changes" (9.60 s) on to E. At each fitting the pulse grows or shrinks: each fitting scales it by its slope.
- s1 (11.12 s): under the y → E joint, rose `∂E/∂y = −(r − y)`. s2 (15.84 s): under z_h → y, violet `∂y/∂z_h = v_h`; on "weight" (19.96 s) the gold valve on that pipe lights.
- s3 (21.60 s): under w_hj → z_h, cyan `∂z_h/∂w_hj = z_h(1 − z_h) x_j`; on "sigmoid's" (24.88 s) a thumbnail sigmoid shows the slope at one point.
- s4 (30.96 s): on "Multiply" (30.96 s) the three labels slide down and close up into one product; on "step" (32.00 s) a small arrow along the slope turns to point downhill, *against the slope*; on "update" (33.68 s) the update card (recurring element 4) fills with `Δw_hj = η Σ_t (rᵗ − yᵗ) v_h z_hᵗ(1 − z_hᵗ) x_jᵗ`, each factor in its link's colour; on "summed" (42.20 s) its `Σ_t` lights.

**S3.3: The error, flowing backward**
- Read the update as an error flowing backward: the output's error r − y travels back along each connection.
- Hidden unit h receives `(r − y) v_h`: its share of the blame, weighted by how much say it has in the output. A big v_h, a lot of blame; a v_h near zero, almost none.
- Then it is multiplied by the slope of the unit's sigmoid, z_h(1 − z_h), and by the input on the weight, x_j: that backward pass is backpropagation.
- Compute every change from the current weights, and only then update: change v first, and the hidden updates would use the wrong values.

*Voiceover (recorded, F11, 44.16 s; cues s1 8.28 · s2 24.08 · s3 34.32):*
> Read that update as an error flowing backward. The output's error, r minus y, travels back along each connection, {s1} and hidden unit h receives r minus y, times v h: its share of the blame, weighted by how much say it has in the output. A unit with a big weight gets a lot of the blame. A unit with a weight near zero gets almost none. {s2} Then it's multiplied by the slope of that unit's sigmoid, and finally by the input on the weight. That backward pass is why the method is called backpropagation. {s3} One detail: compute all the changes using the current weights, and only then update. Change v first, and the hidden updates would use the wrong values.

*Animation, slide S3-3 · The error, flowing backward*
- On "error" (1.52 s) the pipe schematic: three inputs x_j, hidden chambers z₁, z_h, z_H, one output y, with its forward pipes thin. On "output's" (3.52 s) rose `r − y` sets under y.
- **`light-trail`, the video's only one.** On "travels" (6.00 s) rose streaks of light run from y back along each output pipe into the three hidden chambers, leaving trails that fade by "connection," (7.28 s).
- s1 (8.28 s). **The device: a tee that divides the blame by valve opening.** The three valves on the output pipes are set to different openings (*for example* v = 1.5, 0.6, 0.05). On "receives" (10.00 s) each chamber takes a rose tag `(r − y) v_h`; on "big" (18.40 s) the wide-open branch carries a thick rose stream; on "near" (21.60 s) the nearly shut one passes only a thread, and its tag reads *almost none*.
- s2 (24.08 s): on "slope" (25.60 s) `× z_h(1 − z_h)` sets at z_h; on "input" (28.64 s) the stream continues back to x_j, `× x_j`. On "backpropagation." (32.56 s) the word, in green.
- s3 (34.32 s): two numbered steps under the diagram, *1 compute every change from the current weights* on "compute" (35.44 s) and *2 then update* on "update." (39.20 s). On "Change" (40.16 s) the wrong order plays in rose: the v valves turn first, and the hidden tag recomputes from the new v; on "wrong" (43.04 s) that version is struck through.

**S3.4: One step, with numbers**
- One input x = 1, one hidden unit, a linear output. w = (w₀, w₁) = (0, 0.5), v = (v₀, v₁) = (0.1, 0.8), r = 1, η = 1.
- Forward: z = sigmoid(0 + 0.5 · 1) = 0.622; y = 0.1 + 0.8 · 0.622 = 0.598; r − y = 0.402.
- Backward: Δv₁ = 0.402 · 0.622 = 0.250 (and Δv₀ = 0.402); Δw₁ = 0.402 · 0.8 · 0.622 · 0.378 · 1 ≈ 0.076.
- Both changes used the old v₁ = 0.8; only now are they applied: v₁ becomes 1.050, w₁ becomes 0.576.

*Voiceover (recorded, F12, 59.04 s; cues s1 18.16 · s2 34.76 · s3 54.76):*
> Let's do one step with numbers. One input, x equals one, one hidden unit, and a linear output. The hidden weights are zero and zero point five, the output weights zero point one and zero point eight, the target is one, and eta is one. {s1} Forward: the hidden unit computes the sigmoid of zero point five, which is zero point six two two. The output is zero point one, plus zero point eight times that: zero point five nine eight. So the error is zero point four zero two. {s2} Backward: the output weight changes by the error times the hidden value: zero point two five. The hidden weight changes by the error, times v, zero point eight, times the sigmoid's slope, zero point six two two times zero point three seven eight, times the input: about zero point zero seven six. {s3} Both changes used the old value of v. Only now do we apply them.

*Animation, slide S3-4 · One step, with numbers*
- The tiny schematic builds as named: on "input," (2.56 s) blue tap x = 1; on "hidden" (5.12 s) chamber z; on "linear" (6.32 s) output y. Gold valve labels: on "zero" (8.88 s) `w₀ = 0, w₁ = 0.5`; on "output" (11.20 s) `v₀ = 0.1, v₁ = 0.8`; on "target" (14.88 s) `r = 1`; on "eta" (16.48 s) `η = 1`.
- s1 (18.16 s), *forward*: values ride the pipes as small cyan tags. On "sigmoid" (20.48 s) a tag `0.5` travels from x to z, and on "six" (23.60 s) it reads `z = 0.622`; on "plus" (27.12 s) a tag travels on to y, and on "five" (30.00 s) reads `y = 0.598`; on "error" (31.68 s) rose `r − y = 0.402`. Every number appears as it is said, never counting up.
- s2 (34.76 s), *backward*. **The device: change tags hung on the valves, not yet turned.** On "output" (35.84 s) `Δv₁ = 0.402 · 0.622`, and on "two" (39.92 s) `= 0.250` on a green tag that ties onto the v₁ valve (with a small `Δv₀ = 0.402` tag on v₀). On "hidden" (41.24 s) `Δw₁ = 0.402` sets, then `· 0.8` on "v," (43.44 s), `· 0.622 · 0.378` on "slope," (46.24 s), `· 1` on "input:" (51.20 s), and on "seven" (53.44 s) `≈ 0.076` on a green tag tied onto the w₁ valve.
- s3 (54.76 s): on "old" (55.92 s) the v₁ valve's label `0.8` is underlined: still the old value. On "apply" (58.32 s) both valves turn at once and their labels change to `v₁ = 1.050` and `w₁ = 0.576`; the tags drop away.

**S3.5: Pause: a unit with no say**
- Question card: *Suppose a hidden unit's outgoing weight v_h is exactly 0. What is the change to its incoming weights, Δw_hj?*
- Answer: zero. Its error is (r − y) v_h, so a unit with no say in the output gets no blame and no update, at least until v_h itself moves.
- So don't start every weight at zero; worse, identical hidden units get identical updates and stay identical forever. Start small and random, say in (−0.01, 0.01): random, so the units differ; small, so the sigmoids start in their sensitive middle, not flat at 0 or 1.

*Voiceover (recorded, F13, 51.71 s; cues s1 12.83 · s2 25.73; gap 4.0 s at 8.83):*
> Your turn. Suppose a hidden unit's outgoing weight, v h, is exactly zero. What's the change to its incoming weights? <gap 4> {s1} Zero. The error it receives is r minus y, times v h, so a unit with no say in the output gets no blame, and no update, at least until v h itself moves. {s2} That's one reason not to start every weight at zero. Worse, if all the hidden units start identical, they get identical updates, and stay identical forever. So the weights start small and random, say between minus zero point zero one and zero point zero one. Random, so the units differ. Small, so the sigmoids start in their sensitive middle, not flat at zero or one.

*Animation, slide S3-5 · Pause: a unit with no say*
- On "Your" (0.00 s) the gold question card with `Δw_hj = η Σ_t (rᵗ − yᵗ) v_h z_hᵗ(1 − z_hᵗ) x_jᵗ` and a small schematic: x_j → z_h → y. On "outgoing" (2.68 s) the valve on z_h's outgoing pipe lights; on "zero." (5.52 s) its handle turns fully shut, and `v_h` in the formula is ringed gold. On "incoming" (7.76 s) the pipes into z_h light.
- Gap 8.83 s – 12.83 s: the countdown ring empties top-right. Nothing else moves.
- s1 (12.83 s). **The device: a shut valve stops the backflow.** On "Zero." (12.83 s) a rose stream starts back from y and stops dead at the shut valve; nothing reaches z_h, and its incoming valves stay still on "update," (22.19 s). Green *zero: no say in the output, no share of the blame*. On "itself" (24.23 s) the shut valve's own handle cracks open a little, caption *until v_h itself moves* (its own update, η (r − y) z_h, is not zero).
- s2 (25.73 s): on "identical," (31.31 s) two hidden chambers' valves appear linked by a rod, ganged; on "updates," (33.63 s) both turn together, and on "forever." (35.39 s) they turn together again. On "random," (38.67 s) the rod lifts away and each valve takes its own tiny setting (*for example* −0.007 and 0.004), with the range `(−0.01, 0.01)` on "between" (39.67 s).
- On "sensitive" (48.55 s) a small sigmoid with its steep middle lit, where the units' starting sums sit; on "flat" (50.03 s) its two flat ends grey out, *saturated*.

**S3.6: Batch, online, minibatch**
- Batch: add up the changes over the whole training set, update once. Online: update after every example. Minibatch: update after a small group, say 32 examples, the usual choice today; it averages out some noise and suits hardware that works on many examples at once.
- One pass through the whole training set is an epoch.

*Voiceover (recorded, F14, 31.60 s; cues s1 3.44 · s2 9.04 · s3 13.68 · s4 27.36):*
> When do the weights change? There are three ways. {s1} In batch learning, add up the changes over the whole training set, and update once. {s2} Online, update after every single example, as we've been doing. {s3} In between, minibatches: update after a small group, say thirty two examples. That's the usual choice today. It averages out some of the noise, and suits hardware that works on many examples at once. {s4} Either way, one pass through the whole training set is called an epoch.

*Animation, slide S3-6 · Batch, online, minibatch*
- On "three" (2.24 s) three rows, each with twelve small blue squares (*for example: 12 examples*) and the label *batch*, *online*, *minibatch*.
- s1 (3.44 s). **The device: three ways to deliver water.** *Batch* is a cistern: on "add" (4.80 s) each square drips its change into the cistern at the row's end, which fills square by square; on "once." (8.00 s) it flushes once into the weights, *1 update*.
- s2 (9.04 s): *online* is a direct line: on "every" (10.80 s) each square's change goes straight through, the weight valve ticking once per square, *12 updates*.
- s3 (13.68 s): *minibatch* is a tipping bucket that holds four: on "group," (17.28 s) it fills and tips three times, *3 updates*; on "thirty" (18.40 s) caption *in practice, about 32 at a time*. On "hardware" (24.40 s) the four squares in the bucket are shown handled side by side.
- s4 (27.36 s): on "epoch." (30.88 s) one bracket spans all twelve squares in each row, *one pass = one epoch*.

---

## S4. A curve, learned (~2.0 min) *[§11.7.1, Figs. 11.8–11.10; PDF pp. 381–385]*

**S4.1: Learning a curve**
- Learning sin 6x from twenty noisy points with two hidden units (one simulation: noise of standard deviation 0.1, online, η = 0.5).
- After 100 epochs the fit has the rising middle and not much else; after 200 it is still wrong, just differently; after 300 it follows the wave across the data.
- Near the left edge, where the points run out (none below x ≈ −0.47), it is still off.

*Voiceover (recorded, F15, 26.40 s; cues s1 9.20 · s2 15.12 · s3 18.96):*
> Now a real problem: learning a curve, sine of six x, from twenty noisy points, with just two hidden units. {s1} After a hundred passes through the data, the fit has the rising middle, and not much else. {s2} After two hundred, it's still wrong, just differently. {s3} After three hundred, it follows the wave across the data. Near the left edge, where the points run out, it's still off.

*Animation, slide S4-1 · Learning a curve*
- On "curve," (2.64 s) the sin 6x panel (recurring element 3) with its dashed sin 6x; on "twenty" (5.28 s) the twenty blue points; on "two" (7.44 s) the corner label *2 hidden units · online · η = 0.5*.
- s1 (9.20 s). **The device: drip lines.** On "hundred" (9.68 s) the 100-epoch fit draws in slate, and every point hangs a thin vertical drip line to it, its length the point's error; on "middle," (12.80 s) the short drips in the middle brighten, the long ones at both ends stay rose.
- s2 (15.12 s): on "two" (15.52 s) the 200-epoch fit (gold) cross-fades in and every drip re-measures: some shorten, others lengthen, by "differently." (17.84 s).
- s3 (18.96 s): on "three" (19.28 s) the 300-epoch fit (green, thicker) cross-fades in and the drips shrink to short ticks. On "left" (23.12 s) a rose band covers x < −0.47, *no points here*, where the fit runs well below sin 6x.

**S4.2: Error, pass by pass**
- Training error per epoch: the mean squared difference on the twenty points. Validation error on twenty fresh points runs above it.
- Both curves are bumpy, because each update follows a single example with a fairly large learning factor (η = 0.5), but the trend is down: after 300 epochs, 0.020 on the training data and 0.056 on the new points.

*Voiceover (recorded, F16, 30.24 s; cues s1 5.84 · s2 14.64):*
> Here's the training error after every pass: the mean squared difference on the twenty points. {s1} And here's the error on twenty fresh points the network never trained on: the validation error. It runs above the training error, as it should. {s2} Both curves are bumpy, because each update follows a single example, with a fairly large learning factor. But the trend is down: after three hundred passes, zero point zero two on the training data, and zero point zero five six on the new points.

*Animation, slide S4-2 · Error, pass by pass*
- On "training" (0.48 s) axes: epochs 0 to 300 across, mean squared error 0 to 1.2 up. On "pass:" (2.00 s) the blue training curve draws left to right over about 2.5 s.
- s1 (5.84 s): on "fresh" (7.52 s) a thumbnail of the sin 6x panel shows twenty gold points beside the blue ones; on "validation" (10.24 s) the gold validation curve draws; on "above" (12.36 s) the space between the two curves takes a faint gold wash.
- s2 (14.64 s). **The device: a trend pipe laid through a bumpy trace.** On "bumpy," (15.36 s) one jagged stretch of the training curve brightens; on "single" (17.60 s) caption *one example per update, η = 0.5*. On "trend" (21.08 s) a thick translucent pipe is laid along the 20-epoch running mean of the training error (computed), sloping downhill under the jagged trace.
- On "zero" (24.48 s) the end of the blue curve reads `0.020 training`; on "zero" (27.36 s) the gold end reads `0.056 validation`.

**S4.3: How the fit is built**
- Take the two hidden units apart. Each first computes a line in x: one steep, `11.79x − 0.37`, one gentle, `3.83x − 1.42`.
- The sigmoid turns each line into a soft step: a sharp step up just right of zero (x ≈ 0.03), and a slow rise further along (centred near x ≈ 0.37).
- The output weights scale them, by 3.10 and by −3.44, which turns the second into a step down. Add them, plus the output's bias v₀ = −0.65: the curve goes down, up and back down. Each hidden unit contributes one bend.

*Voiceover (recorded, F17, 36.00 s; cues s1 4.40 · s2 9.92 · s3 18.08 · s4 27.12):*
> How do two hidden units make a wave? Take them apart. {s1} Each hidden unit first computes a line in x. One is steep, one gentle. {s2} The sigmoid turns each line into a soft step: a sharp step up just right of zero, and a slow rise further along. {s3} The output weights scale them: the first by three point one, the second by minus three point four four, which turns it into a step down. {s4} Add them, plus the output's bias, and there's the curve: down, up, and back down. Each hidden unit contributes one bend.

*Animation, slide S4-3 · How the fit is built*
- On "wave?" (2.08 s) the 300-epoch fit on the sin 6x panel (callback to S4-1). **The device: an exploded parts drawing.** On "apart." (3.36 s) the fit lifts off the panel and separates, like a fitting in a plumber's parts catalogue, into three stacked panels joined by dashed leader lines: *line*, *soft step*, *scaled*.
- s1 (4.40 s): on "line" (6.32 s) the first panel shows two lines; on "steep," (8.00 s) cyan `11.79x − 0.37` brightens, on "gentle." (8.96 s) violet `3.83x − 1.42`.
- s2 (9.92 s): on "soft" (12.16 s) the second panel draws each line's sigmoid fresh beneath it, joined to it by a leader line (no morph); on "zero," (14.96 s) a tick at x ≈ 0.03 marks the cyan step; on "slow" (15.92 s) the violet rise, centred near x ≈ 0.37.
- s3 (18.08 s): in the third panel, on "three" (20.96 s) the cyan step stretches to height 3.10; on "minus" (23.16 s) the violet step turns upside down and stretches to −3.44, a step down by "down." (26.24 s).
- s4 (27.12 s): on "Add" (27.12 s) the exploded parts slide back together into one panel and add point by point; on "bias," (28.72 s) the sum drops by 0.65 onto the fit. A small marker rides it on "down," (31.00 s), "up," (31.64 s) and "back" (32.24 s); on "bend." (35.28 s) its two bends are marked, one per hidden unit.

**S4.4: Pause: two steps make…**
- Question card: *Take two soft steps up, one slightly after the other. Multiply the second by −1 and add. What shape?*
- Answer: a bump, up at the first step and back down at the second. With enough bumps, of any heights, you can build any curve: another way to see why one hidden layer is enough to approximate any continuous function, given enough units.

*Voiceover (recorded, F18, 29.87 s; cues s1 14.11; gap 4.0 s at 10.11):*
> Your turn. Take two soft steps up, one slightly after the other. Multiply the second by minus one, and add. What shape do you get? <gap 4> {s1} A bump: up at the first step, and back down at the second. And with enough bumps, of any heights, you can build any curve. That's another way to see why one hidden layer is enough to approximate any continuous function, given enough units.

*Animation, slide S4-4 · Pause: two steps make…*
- On "Your" (0.00 s) the gold question card and a plot over 0 to 1; on "steps" (2.08 s) the cyan step `sigmoid(30(x − 0.3))` draws; on "other." (4.48 s) the later step at 0.55; on "minus" (6.88 s) the later step turns upside down, rose `−sigmoid(30(x − 0.55))`.
- Gap 10.11 s – 14.11 s: the countdown ring empties top-right. Nothing else moves.
- s1 (14.11 s). **The device: cancellation.** On "bump:" (14.31 s) the region right of 0.55, where the cyan step and the rose step overlap, is hatched and clears to zero, leaving a green bump between 0.3 and 0.55; on "first" (15.75 s) its rising edge is marked, on "second." (17.63 s) its falling edge.
- On "bumps," (19.19 s) five narrower bumps stand side by side over [−0.5, 0.5] (*illustration*); on "heights," (20.27 s) each takes the height of sin 6x at its centre; on "curve." (22.27 s) their sum draws in green, a rough sin 6x: the smooth relative of S2-2's compartments (callback). On "approximate" (25.95 s) caption *one hidden layer, enough units*.

---

## S5. Classes and labels (~1.5 min) *[§11.7.1–§11.7.4; PDF pp. 381, 383–388]*

**S5.1: Several outputs**
- The outputs share the hidden layer; each has its own weights v_ih and updates exactly as before with its own error, `Δv_ih = η Σ_t (r_iᵗ − y_iᵗ) z_hᵗ`.
- A hidden unit feeds every output, so it collects blame from all of them: `Σ_i (r_i − y_i) v_ih` replaces the single error term, and the rest of the update is unchanged: `Δw_hj = η Σ_t [Σ_i (r_iᵗ − y_iᵗ) v_ih] z_hᵗ(1 − z_hᵗ) x_jᵗ`.

*Voiceover (recorded, F19, 30.56 s; cues s1 15.04):*
> Most problems have more than one output. The outputs share the hidden layer, and each has its own weights, v i h. Each output updates exactly as before, with its own error, r i minus y i. {s1} A hidden unit now feeds every output, so it collects blame from all of them: the sum over i of r i minus y i, times v i h. That sum replaces the single error term, and the rest of the update is unchanged.

*Animation, slide S5-1 · Several outputs*
- On "more" (1.20 s) the pipe schematic: x_j → one hidden chamber z_h → three outputs y₁, y_i, y_K. On "share" (3.76 s) z_h's three outgoing pipes light; on "weights," (6.32 s) their gold valves `v₁h`, `v_ih`, `v_Kh`. On "updates" (9.44 s) `Δv_ih = η Σ_t (r_iᵗ − y_iᵗ) z_hᵗ`; on "error," (12.08 s) each output shows its own rose `r_i − y_i`.
- s1 (15.04 s). **The device: a confluence.** On "feeds" (16.24 s) cyan flows run forward from z_h to all three outputs. On "collects" (18.00 s) three rose streams run back from the outputs and join just upstream of z_h, each as wide as its `(r_i − y_i) v_ih` (*for example*); on "sum" (20.40 s) a `Σ_i` marks the junction.
- On "replaces" (26.08 s) the update card (recurring element 4) swaps its *error received* slot from `(r − y) v_h` to `Σ_i (r_i − y_i) v_ih`; on "unchanged." (29.60 s) the rest of the card, `z_h(1 − z_h) x_j`, stays lit.

**S5.2: Classes**
- Regression, as before: linear output, error 1/2 (r − y)².
- Two classes: a sigmoid output estimates the probability of class 1, with cross-entropy as the error. K classes: K outputs with a softmax, and cross-entropy again.
- Work through the derivatives and the update equations come out exactly the same as for regression; the values differ, since y is now a sigmoid or a softmax, but the form doesn't. A network trained this way estimates the posterior probability of each class.

*Voiceover (recorded, F20, 34.16 s; cues s1 4.32 · s2 12.64 · s3 18.08):*
> What about classification? Here's regression, as we had it. {s1} With two classes, put a sigmoid on the output, so it estimates the probability of class one, and use cross-entropy as the error. {s2} With K classes, use K outputs with a softmax, and cross-entropy again. {s3} Work through the derivatives, and the update equations come out exactly the same as for regression. The values differ, since y is now a sigmoid or a softmax, but the form doesn't. And a network trained this way estimates the posterior probability of each class.

*Animation, slide S5-2 · Classes*
- On "regression," (2.40 s) row 1, *regression*: `y = Σ_h v_h z_h + v₀` · `E = 1/2 Σ_t (rᵗ − yᵗ)²` · its update card `Δv_h = η Σ_t (rᵗ − yᵗ) z_hᵗ`.
- s1 (4.32 s): on "sigmoid" (5.92 s) row 2, *two classes*: `y = sigmoid(Σ_h v_h z_h + v₀)`; on "probability" (8.32 s) caption *y estimates P(class 1 | x)*; on "cross-entropy" (10.64 s) `E = −Σ_t [rᵗ log yᵗ + (1 − rᵗ) log(1 − yᵗ)]`.
- s2 (12.64 s): on "softmax," (15.36 s) row 3, *K classes*: `y_i = exp(o_i) / Σ_k exp(o_k)` with `o_i = Σ_h v_ih z_h + v_i0`; on "cross-entropy" (16.40 s) `E = −Σ_t Σ_i r_iᵗ log y_iᵗ`.
- s3 (18.08 s): on "derivatives," (18.72 s) the three rows' update cards slide right and stack on one spot; on "same" (21.76 s) they coincide character for character (row 3's card is the same with its output index i, the several-outputs form of S5-1). **`tint`, the video's only one.** On "values" (23.60 s) the stacked card is tinted blue for regression's y, then cyan on "sigmoid" (25.68 s), then violet on "softmax," (26.56 s), while not one character moves; the tint lifts on "form" (27.92 s).
- On "posterior" (31.52 s) three violet output bars, *for example* 0.70, 0.20, 0.10, labelled `P(C₁ | x)`, `P(C₂ | x)`, `P(C₃ | x)`, with *sum = 1*.

**S5.3: Several labels at once**
- An example can carry several labels at once: a photo can show a beach, and people, and not be taken at night.
- One sigmoid output per label, all sharing the hidden layer, and the error is the sum of a two-class cross-entropy for each: `E = −Σ_t Σ_i [r_iᵗ log y_iᵗ + (1 − r_iᵗ) log(1 − y_iᵗ)]`.
- K two-class problems trained together, with the same update equations; the shared hidden layer is the point: features learned for one label help the others.

*Voiceover (recorded, F21, 27.12 s; cues s1 8.40 · s2 15.92):*
> Sometimes an example carries several labels at once. A photo can show a beach, and people, and not be taken at night. {s1} Use one sigmoid output per label, all sharing the hidden layer, and add up a two-class cross-entropy for each. {s2} It's K two-class problems trained together, and once again, the update equations are the same. The shared hidden layer is the point: features learned for one label help the others.

*Animation, slide S5-3 · Several labels at once*
- On "photo" (3.92 s) a simple photo card (horizon, sun, two small figures; *illustration*). Its tags attach as named: green *beach ✓* on "beach," (4.84 s), green *people ✓* on "people," (5.68 s), rose *night ✗* on "night." (7.52 s).
- s1 (8.40 s). **The device: one header main, three outlet taps.** On "sigmoid" (9.04 s) three cyan outlet taps appear at the right, each with its own sigmoid, labelled *beach*, *people*, *night*; on "sharing" (11.20 s) all three hang off one horizontal header pipe carrying three violet hidden chambers: the shared hidden layer. The taps match the tags: beach open, people open, night shut. On "add" (12.88 s) the summed cross-entropy sets below.
- s2 (15.92 s): on "K" (16.28 s) caption *K two-class problems, trained together*; on "same." (21.20 s) the update card (recurring element 4) stays exactly as it was, green.
- On "features" (24.40 s) one header chamber's valve turns (*for example*, a feature learned for *beach*); on "help" (26.00 s) a small cyan pulse from that chamber reaches all three taps.

---

## S6. In practice (~1.7 min) *[§11.7, Fig. 11.11, §11.7.1 local minima; PDF pp. 380–381, 386; outro]*

**S6.1: The whole algorithm**
- Online training: start with small random weights, in (−0.01, 0.01).
- Repeat, taking the examples in random order: run each forward (the hidden values, then the outputs); compute the output changes and the hidden changes, both from the current weights; update; move to the next example. Stop when the error stops falling.
- Pseudocode: `initialise all v_ih and w_hj at random in (−0.01, 0.01)` · `repeat: for each (x, r) in random order: z_h ← sigmoid(w_hᵀx); y_i ← v_iᵀz` · `Δv_i ← η (r_i − y_i) z; Δw_h ← η [Σ_i (r_i − y_i) v_ih] z_h(1 − z_h) x` · `v_i ← v_i + Δv_i; w_h ← w_h + Δw_h` · `until the error stops falling`.

*Voiceover (recorded, F22, 24.32 s; cues s1 3.28 · s2 5.68 · s3 14.48 · s4 19.28):*
> Here's the whole algorithm, for online training. {s1} Start with small random weights. {s2} Then, over and over, take the examples in random order. For each, run it forward: the hidden values, then the outputs. {s3} Compute the output changes and the hidden changes, both from the current weights. {s4} Update, and move on to the next example. Stop when the error stops falling.

*Animation, slide S6-1 · The whole algorithm*
- On "algorithm," (0.80 s) the pseudocode box at left, all lines dim. **The device: a circulation loop with a float valve.** At right, a closed loop of pipe: a cyan forward leg along the top through a small pipe schematic, a rose return leg along the bottom, a green valve station where they meet, an inlet hopper of example tokens, and a float on an error tank by the inlet.
- s1 (3.28 s): on "small" (3.84 s) the *initialise* line lights and every valve in the loop takes a tiny random setting.
- s2 (5.68 s): on "random" (8.64 s) the tokens in the hopper shuffle; on "forward:" (11.04 s) one token rides the forward leg, and the `z_h ←` line lights; on "outputs." (13.44 s) the `y_i ←` line.
- s3 (14.48 s): on "Compute" (14.48 s) the token rides the rose return leg and the `Δv_i ← …; Δw_h ← …` line lights; on "current" (18.08 s) the valves visibly stay where they are.
- s4 (19.28 s): on "Update," (19.28 s) the token passes the valve station and every valve turns a little; on "next" (20.80 s) the next token drops in. On "Stop" (22.08 s) the float, which has been sinking with the error level, stops sinking and its arm shuts the inlet: the `until` line lights.

**S6.2: It does not always work**
- Exclusive or trained by backpropagation 40 times, from 40 random starts (one simulation: weights in (−1, 1), η = 0.5), 4000 epochs each. 26 learn it.
- One success found a different solution: its first hidden unit fires only on (0,0), its second only on (1,1), and the output says yes when neither fires. Table: 00 → z₁ 0.96, z₂ 0.00, y 0.00 · 01 → 0.01, 0.03, 1.00 · 10 → 0.01, 0.03, 1.00 · 11 → 0.00, 0.95, 0.00.
- The other 14 get stuck: a typical one outputs 0.00, 0.51, 1.00, 0.51, two rows right and one half on the other two, for good. Small steps no longer reduce its error, and small steps are all gradient descent takes. Train from several random starts and keep the best.

*Voiceover (recorded, F23, 46.88 s; cues s1 10.92 · s2 13.08 · s3 28.56):*
> Does it always work? Here's exclusive or again, trained by backpropagation forty times, from forty different random starts, for four thousand passes each. {s1} Twenty six of the runs learn it. {s2} And look at what one of them learned. It didn't find our two lines. Its first hidden unit fires only on zero, zero, its second only on one, one, and the output says yes when neither fires. A different solution, and just as good. {s3} The other fourteen get stuck. A typical one gets two rows right, and sits at one half on the other two, for good. Small steps no longer reduce its error, and small steps are all gradient descent takes. The practical answer is simple: train from several random starts, and keep the best.

*Animation, slide S6-2 · It does not always work*
- On "exclusive" (2.24 s) the exclusive-or square (recurring element 2); on "forty" (5.36 s) it multiplies into forty small squares in an 8 × 5 grid, slate, caption *40 random starts · one simulation*.
- **`zoom-blur`, the video's only one: a fast-forward.** On "four" (8.80 s) the grid rushes toward the viewer with radial streaks for about 1.5 s, caption *4000 passes each*, and settles sharp by "each." (10.16 s).
- s1 (10.92 s): on "Twenty" (10.92 s) 26 squares fill green, *26 of 40 learn it*.
- s2 (13.08 s): on "look" (13.28 s) one green square (the first success) enlarges at the right; on "our" (15.84 s) S0-1's two lines appear ghosted in it (callback) and fade. On "first" (17.44 s) its own z₁ line draws, cutting off corner (0,0); on "second" (20.72 s) its z₂ line, cutting off (1,1); on "neither" (24.40 s) the band between them shades green, *y = 1*. On "different" (26.00 s) the table of its hidden values sets beside it.
- s3 (28.56 s): on "fourteen" (29.00 s) the other 14 squares turn rose. On "typical" (30.72 s) one enlarges with its corner outputs 0.00, 0.51, 1.00, 0.51. **The device: a U-bend trap.** On "Small" (35.68 s) a pipe profile beside it (*illustration: error along one direction*) holds water settled in a U-bend; small pushes left and right on "steps" (36.00 s) slosh it and it settles back. On "several" (44.24 s) drops are released at several points along the profile, and on "best." (46.36 s) the one in the lowest bend is ringed green, *keep the best*.

**S6.3: Errors flow backward**
- A hidden layer of nonlinear units maps the inputs into a space where a line is enough.
- With enough hidden units, one layer can approximate any continuous function.
- Backpropagation trains it: each output's error flows back along the weights, and every weight moves by the learning factor times the error it receives times its input.

*Voiceover (recorded, F24, 28.96 s; cues s1 22.96):*
> So: a hidden layer of nonlinear units maps the inputs into a space where a line is enough. With enough hidden units, one layer can approximate any continuous function. And backpropagation trains it: each output's error flows back along the weights, and every weight moves by the learning factor, times the error it receives, times its input. {s1} Next: what those hidden units actually learn, and how to stop a network from learning too much.

*Animation, slide S6-3 · Errors flow backward*
- On "hidden" (1.04 s) takeaway 1 sets in violet, *a nonlinear hidden layer maps the inputs to a space where a line is enough*, beside a thumbnail of S1-4's hidden square (callback); on "line" (5.20 s) its gold line draws.
- On "approximate" (9.24 s) takeaway 2 in cyan, *one hidden layer can approximate any continuous function, given enough units*, beside a thumbnail of S4-4's row of bumps (callback).
- On "backpropagation" (11.92 s) takeaway 3 in rose, *backpropagation: each error flows back along the weights*. **The device: the update card's last form, in words.** On "learning" (18.32 s) the update card's first slot fills, *learning factor*; on "error" (19.84 s) the second, *error it receives*; on "input." (21.60 s) the third, *its input*: `Δw = η × (error received) × (input)`.
- s1 (22.96 s): the voice's tease is not shown. The takeaways fade, and on "learn," (25.60 s) the title *Errors Flow Backward* sets in green over the cutaway pipe, with the rose flow running right to left beneath it once more (callback to S0-2). It holds still to the end.

---

## Appendix A: Facts and corrections

From the chapter outline's corrections, production notes and `data.py`, as they bear on this video:
1. **Universal approximation** (S2.2, S4.4, S6.3). The source says one hidden layer "can learn any nonlinear function" (Hornik, Stinchcombe and White 1989). The theorem is that it can *approximate* any continuous function on a bounded region to any accuracy, given enough hidden units; it says nothing about how many, or that gradient descent finds the weights. The voice and screen say exactly that, and S6.2's 14 stuck runs make the point. The authors are not named on screen or in the voice.
2. **Noise level** of the sin 6x data (Fig. 11.8): the source's 𝒩(0, 0.1) is ambiguous; the computed version uses standard deviation 0.1.
3. **The online fit is not monotone** (S4.1): training error 0.103 at epoch 100, 0.118 at 200, 0.020 at 300, so the voice says the 200-epoch fit is "still wrong, just differently". Validation: 0.164, 0.172, 0.056.
4. **Validation above training** (S4.2): true in 297 of 300 epochs (not at epochs 4, 246, 263). The voice's "It runs above the training error, as it should" describes the curves as drawn. The largest values are at epoch 2 (0.838 training, 1.094 validation), so the axis runs to 1.2, not the old deck's 0.75.
5. **Worked step** (S3.4), recomputed: sigmoid(0.5) = 0.6225 → 0.622; y = 0.1 + 0.8 · 0.6225 = 0.5980 → 0.598; r − y = 0.4020; Δv₁ = 0.4020 · 0.6225 = 0.2503 → 0.250; Δv₀ = 0.402; Δw₁ = 0.402 · 0.8 · 0.622 · 0.378 · 1 = 0.0756 → 0.076 (Δw₀ the same, as x₀ = 1). The new values shown on "apply" are v₁ = 0.8 + 0.250 = 1.050 and w₁ = 0.5 + 0.076 = 0.576 (not in the old deck; added here, computed).
6. **Fitted hidden units** (S4.3): W = [[−0.37, 11.787], [−1.424, 3.833]] (bias, slope), so the steep unit's step is at x = 0.37 / 11.787 ≈ 0.031 ("just right of zero") and the gentle unit's midpoint at x = 1.424 / 3.833 ≈ 0.372. V = (v₀, v₁, v₂) = (−0.647, 3.100, −3.441). The fitted curve is −0.76 at x = −0.5, falls to −0.83 at x ≈ −0.29, rises to 0.92 at x ≈ 0.225 and ends at 0.30 at x = 0.5: "down, up, and back down".
7. **It does not always work** (S6.2). `data.py` `train_xor`: 2-2-1, sigmoid hidden and output units, the two-class update, weights uniform in (−1, 1), η = 0.5, 4000 epochs, examples shuffled each epoch, seeds 0–39. Successes: 26; failures: seeds 1, 6, 8, 10, 15, 16, 20, 21, 23, 31, 32, 35, 38, 39. Shown success: seed 0, W = [[3.218, −7.655, −7.656], [−9.708, 6.288, 6.288]], v = (7.222, −14.604, −14.768); z₁ fires when x₁ + x₂ < 0.42 (corner 00), z₂ when x₁ + x₂ > 1.54 (corner 11). Shown failure (seed 1): outputs 0.00, 0.51, 1.00, 0.51. The voice says small steps no longer reduce its error, without claiming a strict local minimum; the trap picture is labelled an illustration.
8. **Starting range.** The voice recommends (−0.01, 0.01) (the source's range, S3.5 and S6.1); the computed runs started in (−1, 1) (sin 6x and exclusive or), and S6.2's caption says so. Not a contradiction: the voice says "say".
9. **Exclusive or by hand** (S0.1, S1.4): hidden weights ±1 with bias −0.5 and an OR output (+1, +1, −0.5) with hard thresholds; the source's Fig. 11.7 uses the same structure. Hidden values: 00 → (0,0), 01 → (0,1), 10 → (1,0), 11 → (0,0).
10. **Merged beats.** The chapter outline's beats 2.20 (two classes) and 2.21 (K classes) are one frame, F20 (S5.2).
11. **Softened claim.** The chapter outline softens "sigmoid and tanh make no difference in practice" to "work much the same"; the recorded F04 says "works just as well". The screen says *the same shape, from −1 to 1*, and makes no performance claim (Appendix D).
12. **Data sources:** `products/multilayer-perceptrons/src/data.py` (numpy; Part 2 block: `train_xor`, the sin 6x run with data seed 11 and training seed 8, the worked step), output stored in the `DATA` block of `part2/storyboard/frames.js` (`xor`, `sin`, `worked`). The 20-epoch running mean (S4.2) and the five-bump sum (S4.4) are to be computed at build time from that data and those formulas.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part2/tools/gen-narr.mjs` (`SPOKEN`: XOR → "ex-or", η → "eta", Σ/σ → "sigma", Δ/δ → "delta", MLP → "M-L-P") and `part2/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken | Where |
|---|---|---|
| XOR | "exclusive or", "exclusive-or network" (written out in the script, so "ex-or" never occurs) | F01, F04, F06, F07, F23 |
| η | "eta" | F09, F10, F12 |
| Δv_h | "delta v h" | F09 |
| z_h, w_h, w_hj, v_h, v_ih | "z h", "w h", "w h j", "v h", "v i h" | F03, F09–F13, F19 |
| x_d, x_j, y_i, r_i − y_i | "x d", "x j", "y i", "r i minus y i" | F03, F10, F19 |
| ∂E/∂y = −(r − y) | "the error's slope with respect to y is minus, r minus y" | F10 |
| z_h(1 − z_h) | "z h times one minus z h"; "z h, one minus z h" | F10 |
| VW, Wx | "V W", "W x", "V times W x" | F04, F05 |
| z₁ + z₂ = 1/2 | "z one plus z two equals a half" | F06 |
| 2ᵈ | "two to the d" | F07 |
| 1989 | "nineteen eighty nine" | F08 |
| 0.622, 0.598, 0.402, 0.25, 0.076, 0.378 | "zero point six two two", … "zero point two five", "about zero point zero seven six" | F12 |
| (−0.01, 0.01) | "between minus zero point zero one and zero point zero one" | F13 |
| 32 | "thirty two" | F14 |
| sin 6x | "sine of six x" | F15 |
| 0.020, 0.056 | "zero point zero two", "zero point zero five six" | F16 |
| 3.10, −3.44 | "three point one", "minus three point four four" | F17 |
| tanh | "the hyperbolic tangent" | F04 |
| AND, OR | "AND terms", "an AND", "an OR", "the ANDs" (F08, despite the chapter note to avoid "ANDs") | F01, F07, F08 |
| K | "K" | F20, F21 |

## Appendix C: Build plan for Remotion

1. **Project.** Create `products/multilayer-perceptrons/part2/video/` from `products/verified-rust/kit/remotion` (`package.json`, `tools/`, `public/sfx`, `src/` except `scenes/`; `node_modules` as an APFS clone of a working install). `new-video.mjs` is written for `verified-rust/partN`; copy it and change its paths, or copy the files by hand. Swap the palette in `src/kit.tsx` to this series' colours (Visual language: blue #6aa9ff, violet #b39dff, gold #ffbf5e, cyan #5fd3e0, rose #ff6b6b, green #5fd99a, slate #9aa3b5, paper #ebe7e0, dim #8b919c) and drop the Verus-only `verus.tsx` code colouring. Write a `motifs.tsx` for the recurring elements: the pipe schematic (taps, chambers, pipes, gold valves with an angle prop, cyan forward and rose backward flows), the exclusive-or square, the sin 6x panel, the update card with its three slots, and the countdown ring (from the kit).
2. **Audio.** Copy `part2/deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): per scene `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F24`; each scene lasts its audio plus a 0.3 s tail, with about 0.6 s from one voice to the next and no end holds. Each animation step is keyed by a cue name (`s2`) or a recorded time key (`'20.88s'`), with a helper `at('squashes')` that looks the word up in the scene's `words` and checks it against the time written here.
4. **Pauses.** F05, F13 and F18 each have one gap of 3.997 s, at 12.591, 8.829 and 10.109 s. The countdown ring runs exactly over it; every other element in those scenes is frozen for its length.
5. **Data.** Import the `DATA` block of `part2/storyboard/frames.js` as JSON (`xor`, `sin`, `worked`); draw every curve from it. Compute the 20-epoch running mean (S4.2) and the five-bump sum (S4.4) in the scene code.
6. **Heavy effects** through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`: `linear-gradient-tint` (S1.2), `radial-progressive-blur` (S3.1), `light-trail` (S3.3), `tint` (S5.2), `zoom-blur` (S6.2). **Their parameters are unchecked**: read each `.d.ts` and test each on a full-size still before building its scene. `light-trail` may smear the whole layer, so render the rose streaks on their own layer over the static schematic.
7. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right clear while the ring is up, labels on every illustration, real subscripts, no ½ or ⟹); then render `out/errors-flow-backward.mp4` at 1920×1080, about 15:01, with chapters from `tools/meta.mjs`.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build notes (Remotion storyboard, 2026-12-09).** Built in `video/src/scenes/s0–s6.tsx` with `video/src/motifs.tsx`; `video/tools/data.py` writes `video/src/data.json` from frames.js `DATA` and adds the 20-epoch trailing running mean (S4.2), the five bumps (S4.4: sigmoid(60(x − c + 0.1)) − sigmoid(60(x − c − 0.1)), c = −0.4 … 0.4, height sin 6c) and the S2.2 function with its 6/12/24 compartment levels, checking every quoted number. Deviations from the steps above:
   - S0-1: on "OR" the four rows replay quickly (28.00–30.26 s) so the y column fills row by row; the ones turn green on "right.".
   - S1-2: after the `linear-gradient-tint` window (21.96–28.64 s) the band stays as a plain sigmoid-shaped gradient, dimmed: that is the tint lifting.
   - S1-3: the neck is made by two clamp blocks pressing in on the run (no path morph); the two hidden chambers sit in the neck and the green reducers screw onto them.
   - S2-1: the doubled tables stay inside the frame (32 rows compress to thin bars) rather than running off the bottom; the key tags are blank shapes, with one enlarged example tag (1 0 1 1 0) so no text falls under 24 px.
   - S3-1: the label change *hidden units* → *inputs* and the perceptron outline are sharp overlays above the blurred schematic.
   - S3-3: `light-trail` runs as three layers, one per output pipe, each trailing along its own pipe's direction.
   - S3-4: on "apply" the valve labels read `w₁ = 0.576` and `v₁ = 1.050` only.
   - S4-3: on "Add" the line and soft-step panels fade as the parts slide together; the reassembled panel runs −1.3 to 1.8 so the sum (before the bias) fits.
   - S5-1: the update card appears on "v i h" (24.64 s), just before its error slot swaps on "replaces".
   - S5-3: the update card first appears on "same." (titled *the same update*).
   - S6-2: the U-bend trap holds water whose surface sloshes and settles (no ball); the drops fall on "several" and the deep bend fills and is ringed on "best.".

## Appendix D: Decisions

- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F24 (S6.3): "Next: what those hidden units actually learn, and how to stop a network from learning too much." A tease of material outside this video. On screen nothing is named or promised: the title only.
  - F09 (S3.1): "the update is the one we already know." It assumes the viewer has met the perceptron update. The screen states it in full (*the perceptron's update: learning factor × error × input*), so the slide stands alone.
  - F04 (S1.2): "exactly what we had with no hidden layer at all." A soft back-reference to a perceptron the video never showed; harmless, since F01 names the single perceptron. Left.
  - F04: "works just as well" for tanh is stronger than the chapter outline's "work much the same" (Appendix A.11). The screen makes no performance claim.
  - F08: "doing the ANDs" uses the plural the chapter notes say to avoid; it was recorded and reads fine.
  - Within-video references ("as we've been doing", F14; "as we had it", F20; "our two lines", F23) point at earlier slides of this video and are fine.
- **On screen versus the old reveal.js deck:**
  - The network is drawn as a pipe schematic with valves for weights, so the voice's "flowing backward", "travels back along each connection" and "share of the blame" have a literal picture.
  - New computed numbers: S3.4's post-update weights (1.050, 0.576); S4.2's running mean and its 0–1.2 axis; S4.3's step positions (≈ 0.03, ≈ 0.37). Each is from `data.py`'s output (Appendix A).
  - The old deck's dashed arrows (S1.4), card rows (S5.2) and stamp-style green/red outcomes are replaced by travelling points, a stacked tinted card and filled squares; no slide's main idea is a green/red verdict.
  - S2.2 keeps the word "staircase" because the voice says it. It is drawn as water levels in a divided trough, not as stairs, to stay clear of the staircase device of *A Frame for Every Call*.
  - S4.3's line-to-step stage draws each sigmoid fresh under its line, joined by a leader line, rather than morphing the line into the curve (the earlier Alpaydın line-to-curve morph).
  - S6.2 adds an illustrative U-bend trap for "small steps no longer reduce its error"; labelled *illustration*, and it claims nothing about the true error surface.
  - The old deck's "next: what the hidden units learn…" line on the final card is dropped.
- **Uniqueness.** Within the video every main device is different (Appendix F). Plumbing pieces recur only inside recurring element 1 (taps, chambers, pipes, valves); each slide's own device is a different fitting or mechanism. Callbacks are named: S1-2 (S1-1's reducer), S4-3 (S4-1's fit), S4-4 (S2-2's compartments), S6-2 (S0-1's lines), S6-3 (S1-4, S4-4, S0-2).
- **Labels.** *One simulation* on the sin 6x panel and the restart grid; *illustration* on S2.2's function, S4.4's five bumps, S5.3's photo and S6.2's trap; *for example* on S1.3's hidden-unit counts, S2.1's doubled tables, S3.3's valve openings, S3.5's starting values, S3.6's twelve examples, S5.1's stream widths, S5.2's bars and S5.3's feature.

## Appendix E: Coverage

| Frame | Slide | Old beat ids (CH/OUTLINE.md, Part 2) | Source section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 2.1 | §11.5, Fig. 11.7 | pp. 375–377 |
| F02 | S0.2 | 2.2 | — (title, road map) | — |
| F03 | S1.1 | 2.3 | §11.5, Fig. 11.6 | pp. 372–375 |
| F04 | S1.2 | 2.4 | §11.5 | pp. 373–374 |
| F05 | S1.3 | 2.5 (pause 1) | §11.5 | pp. 373–374 |
| F06 | S1.4 | 2.6 | §11.5, Fig. 11.7 | pp. 375–377 |
| F07 | S2.1 | 2.7 | §11.6 | pp. 376–377 |
| F08 | S2.2 | 2.8 | §11.6 | pp. 377–378 |
| F09 | S3.1 | 2.9 | §11.7, §11.7.1 | pp. 378–379 |
| F10 | S3.2 | 2.10 | §11.7.1 | pp. 378–380 |
| F11 | S3.3 | 2.11 | §11.7.1 | pp. 379–380 |
| F12 | S3.4 | 2.12 | §11.7.1 (computed) | pp. 379–380 |
| F13 | S3.5 | 2.13 (pause 2) | §11.7.1 | p. 380 |
| F14 | S3.6 | 2.14 | §11.7.1 | p. 381 |
| F15 | S4.1 | 2.15 | §11.7.1, Fig. 11.8 | pp. 381–382 |
| F16 | S4.2 | 2.16 | §11.7.1, Fig. 11.9 | p. 383 |
| F17 | S4.3 | 2.17 | §11.7.1, Fig. 11.10 | pp. 383–385 |
| F18 | S4.4 | 2.18 (pause 3) | §11.7.1, §11.6 | pp. 377–378, 384–385 |
| F19 | S5.1 | 2.19 | §11.7.1 (multiple outputs), Fig. 11.11 | pp. 381, 386 |
| F20 | S5.2 | 2.20, 2.21 | §11.7.2, §11.7.3 | pp. 383–386 |
| F21 | S5.3 | 2.22 | §11.7.4 | pp. 387–388 |
| F22 | S6.1 | 2.23 | §11.7.1, Fig. 11.11 | pp. 380–381, 386 |
| F23 | S6.2 | 2.24 | §11.7.1 (local minima; computed) | p. 381 |
| F24 | S6.3 | 2.25 | — (outro) | — |

Not covered, as in the chapter outline: input normalisation (p. 380), the stochasticity-escapes-local-minima remark (p. 381), and the exercises.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (pipe schematic, exclusive-or square, sin 6x panel, update card, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | each table row run as a test flow; ±1 pipes push and counter-push; weights fade to "?" | — |
| S0-2 | a rose flow reversing behind the title; four inspection hatches lifting along a main | — |
| S1-1 | cutaway of one hidden chamber: manifold (the sum) and reducer fitting (the squash); the middle column walled in | — |
| S1-2 | brackets lifting from (Wx) to (VW); a hard cut softening into a gradient | `linear-gradient-tint` |
| S1-3 | a coupling that unscrews and changes nothing; a constriction in the middle | — |
| S1-4 | points travelling to their hidden values; two merging on one corner | — |
| S2-1 | a branch per true row; the table doubling off the frame; key tags | — |
| S2-2 | a trough divided by gates; water levels at the curve's height; partitions doubling | — |
| S3-1 | the output's point of view: everything farther away going soft | `radial-progressive-blur` |
| S3-2 | a nudge travelling down a line of fittings, scaled at each | — |
| S3-3 | the error streaking back along each pipe; a tee dividing blame by valve opening | `light-trail` |
| S3-4 | values riding the pipes as tags; change tags hung on valves, turned together | — |
| S3-5 | a shut valve stopping the backflow; ganged valves turning together until unlinked | — |
| S3-6 | cistern (batch), direct line (online), tipping bucket (minibatch) | — |
| S4-1 | drip lines from each point to the fit, re-measured at each epoch | — |
| S4-2 | a trend pipe laid through a bumpy error trace | — |
| S4-3 | an exploded parts drawing of the fit: lines, soft steps, scaled steps, reassembled | — |
| S4-4 | a flipped step cancelling into a bump; bumps summing to a curve | — |
| S5-1 | a confluence: three backward streams joining at one hidden unit | — |
| S5-2 | three update cards stacking into one; the stacked card re-tinted, no character moving | `tint` |
| S5-3 | one header main feeding three independent outlet taps | — |
| S6-1 | a circulation loop with a token; a float valve shutting the inlet | — |
| S6-2 | forty runs fast-forwarded; a different solution's lines; a U-bend trap | `zoom-blur` |
| S6-3 | the update card's three slots filled in words; callbacks; the title's backward flow | — |
