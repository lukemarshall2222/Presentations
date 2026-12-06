# Layers of Perceptrons *(series working title)*
### A three-part series on the perceptron, the multilayer perceptron and backpropagation, and what a hidden layer learns

*An outline for presentations of Chapter 11, "Multilayer Perceptrons", of Ethem Alpaydın, *Introduction to Machine Learning*, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`, PDF pages 357–410, sections 11.1–11.11 and the Notes; exercises and references skipped). The chapter splits into three videos of 13–16 minutes. Each one stands alone.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style, drawn with the vector kit (planes, arrows, networks as circles and lines).

- **Standalone.** No video says "the book", "chapter", "section", "figure", "exercise", "part N" or "video N". Each opens on its own question and closes on its own takeaway. Cross-references between parts are made by idea ("the same update rule"), never by number.
- **Real numbers on screen.** Every plot is computed, not sketched, by the scratch script `data.py` (numpy, update rules exactly as written): a two-class 2-D set for the perceptron, the four XOR points, the source's own regression problem (sin 6x on [−0.5, 0.5] with noise), the 1,797-image 8 × 8 handwritten digits, and a 400-sentence toy corpus for word2vec. The one exception is the word-analogy picture, which (as in the source) is an illustration and is labelled so.
- **Notation.** **x** is the input vector with x₀ = +1 for the bias, **w** a weight vector, z_h a hidden unit, y an output, r the desired output, η the learning factor. Each symbol is spoken before it appears.
- **Mono rules:** ⇒ (never ⟹); 1/2 (never ½); ᵀ for transpose.

---

## 0. Production frame

| | |
|---|---|
| **Audience** | Someone who knows what a classifier and a regression are, has met vectors and the chain rule, and has heard of neural networks but never trained one by hand. |
| **Series thesis** | A perceptron is a weighted sum: one hyperplane, trained online by nudging each weight by η (r − y) x. It cannot do XOR. Put a layer of sigmoid units in the middle and the network can approximate any function; the chain rule carries each output error back to the hidden weights (backpropagation). What the hidden layer learns is a new representation of the input, in which the problem becomes simple, and that representation is useful in its own right: autoencoders and word2vec train networks only to get it. |
| **Runtime** | ≈ 45 min in three parts: 1 ≈ 13 min, 2 ≈ 16 min, 3 ≈ 15 min. |
| **Pause beats** | 9 in all, 4 s each (ring + chime), 3 per part. |

---

## Part 1 · *One Neuron, One Line*: the perceptron and how it learns (11.1–11.4)

**Thesis:** a perceptron computes y = **w**ᵀ**x**, a hyperplane. Thresholded, it is a linear classifier; with a sigmoid or softmax it gives probabilities. It learns online: after each example, every weight moves by η (r − y) xⱼ. It can learn AND and OR, but no single line separates XOR.

1. **Cold open: a weighted vote.** Three inputs, three weights, a bias, a sum, a threshold: the whole machine, with numbers.
2. **Title and road map.** One unit · learning one example at a time · Boolean functions · where one line is not enough.
3. **Why look at brains** (11.1). About 10¹¹ neurons, each with about 10⁴ connections, processing and memory spread together. Marr's three levels: computational theory, representation and algorithm, hardware. Sparrow and airplane: two implementations of aerodynamics.
4. **A paradigm for parallel hardware** (11.1.2). SIMD, MIMD, and "neural instruction, multiple data": simple processors whose local memory is their weights. Learning sets the weights. Today: GPUs.
5. **The perceptron** (11.2). y = Σ wⱼxⱼ + w₀ = **w**ᵀ**x** with x₀ = +1. With one input, a line: slope and intercept, linear regression.
6. **A classifier.** Threshold s(a) = 1 if a > 0: the hyperplane **w**ᵀ**x** = 0 splits the input space; choose C₁ on the positive side.
7. **Probabilities and many classes.** A sigmoid output for P(C₁|**x**); K perceptrons side by side, **y** = **Wx**, softmax for posteriors. Also a linear map for dimensionality reduction if K < d.
8. **Learning online** (11.3). Why: no stored sample, problems that drift, sensors that wear. Error on one example, gradient descent, η decreasing over time; random order is stochastic gradient descent; normalise the inputs.
9. **The update for regression.** E = 1/2 (r − y)² ⇒ Δwⱼ = η (r − y) xⱼ.
10. **The same rule for classification.** Sigmoid + cross-entropy: Δwⱼ = η (r − y) xⱼ. Softmax + cross-entropy: Δwᵢⱼ = η (rᵢ − yᵢ) xⱼ. One form: learning factor × (desired − actual) × input.
11. **Reading the rule.** No error, no change. Output too small ⇒ weights of positive inputs go up, of negative inputs go down. Bigger input, bigger change. η too big: short memory; too small: slow.
12. **Pause 1:** y = 0.8, r = 1, x₂ = −2, η = 0.5: does w₂ go up or down, and by how much? *Down by 0.2: η(r − y)x₂ = 0.5 · 0.2 · (−2). Since x₂ is negative, a smaller w₂ raises the output.*
13. **Watching it learn** (computed). 50 points, two classes; the line after 0, 5, 20, 100 and 1,500 updates; 100 % on this sample.
14. **Boolean functions** (11.4). AND as two-class learning; y = s(x₁ + x₂ − 1.5); the line x₁ + x₂ = 1.5.
15. **Pause 2:** which weights give OR? *y = s(x₁ + x₂ − 0.5).*
16. **XOR.** The table; any line leaves a wrong point.
17. **Pause 3:** can you find w₀, w₁, w₂ for XOR? *No.* The four inequalities: w₀ ≤ 0, w₂ + w₀ > 0, w₁ + w₀ > 0, w₁ + w₂ + w₀ ≤ 0; adding the middle two gives w₁ + w₂ + w₀ > −w₀ ≥ 0, contradicting the last.
18. **A line shatters three points, not four.** VC dimension 3 in the plane: with four inputs, some labelling no line can produce; XOR is one.
19. **The way out, and a little history** (11.12). Add inputs that are nonlinear functions (like x₁x₂), or learn them: a hidden layer. Minsky and Papert (1969) and the long pause; backpropagation (1986).
20. **Outro.** One unit is one hyperplane; learning is "nudge by error times input".

## Part 2 · *Errors Flow Backward*: the multilayer perceptron and backpropagation (11.5–11.7)

**Thesis:** sigmoid hidden units map the input into a new space where a linear output layer suffices. One hidden layer can approximate any continuous function. The output layer trains like a perceptron; the hidden layer gets its error by the chain rule, (r − y) v_h z_h(1 − z_h), backpropagated from the output.

1. **Cold open: XOR in two layers.** Two hidden ANDs and an output OR, with weights; the table of z₁, z₂, y.
2. **Title and road map.** Structure · what it can represent · backpropagation · regression and classification.
3. **The structure** (11.5). z_h = sigmoid(**w**_hᵀ**x**), y_i = Σ v_ih z_h + v_i0. A bias unit z₀ in the hidden layer. Inputs are not a layer: this is a two-layer network.
4. **Why the hidden units must be nonlinear.** Linear of linear is linear: **V**(**Wx**) = (**VW**)**x**. Sigmoid is a smooth threshold; tanh works the same; others later.
5. **Pause 1:** take the sigmoids out of the hidden layer: how many layers is the network, really? *One: VW is a single matrix.*
6. **XOR in hidden space.** (0,0) and (1,1) both land on (0,0); now one line separates.
7. **Every Boolean function** (11.6). A disjunction of conjunctions: one hidden unit per true row, an OR at the output. Up to 2ᵈ hidden units: a lookup table that does not generalise.
8. **Every continuous function.** Two hidden layers: boxes from hyperplanes, ANDed, each weighted by the function value (piecewise constant). One hidden layer is enough (Hornik, Stinchcombe and White 1989) — to *approximate*, given enough units; nothing says how many, or that training finds them.
9. **Training the output layer** (11.7). It is a perceptron on inputs z_h: Δv_h = η Σ_t (r − y) z_h.
10. **Training the hidden layer: the chain rule.** ∂E/∂w_hj = ∂E/∂y · ∂y/∂z_h · ∂z_h/∂w_hj = −(r − y) · v_h · z_h(1 − z_h) x_j.
11. **The backpropagated error.** (r − y) v_h is hidden unit h's share of the blame, weighted by its responsibility v_h. Compute both changes from the old weights, then update.
12. **A step with numbers** (computed). x = 1, r = 1, w = (0, 0.5), v = (0.1, 0.8), η = 1: z = 0.622, y = 0.598, error 0.402; Δv₁ = 0.25, Δw₁₁ = 0.402 · 0.8 · 0.622 · 0.378 = 0.076.
13. **Pause 2:** if v_h = 0, what is Δw_hj? *Zero: a unit with no say in the output gets no error.* Hence small random starting weights, in [−0.01, 0.01] in the source, so units differ and sigmoids are not saturated.
14. **Batch, online, minibatch.** Sum over all, one, or a few (e.g. 32); an epoch is one pass. Minibatch is the usual choice now.
15. **Learning sin 6x** (computed, the source's own problem). 20 points, two hidden units; the fit after 100, 200 and 300 epochs (training mean square error 0.020 at 300).
16. **Training and validation error by epoch** (computed).
17. **How the fit is built** (computed). The two hidden units' lines, their sigmoids, scaled by v (3.10 and −3.44), and the sum plus v₀.
18. **Pause 3:** two slightly shifted sigmoids, one multiplied by a negative weight, added: what shape? *A bump.* More units, more bumps.
19. **Several outputs.** Shared hidden units; each hidden error is the sum over outputs Σᵢ (rᵢ − yᵢ) v_ih.
20. **Two classes.** Sigmoid output and cross-entropy: identical update equations (not identical values).
21. **K classes.** Softmax and cross-entropy: Δv_ih = η Σ (rᵢ − yᵢ) z_h, the same hidden update; a trained MLP estimates posterior probabilities.
22. **Several labels at once.** K sigmoid outputs, a shared hidden layer, the sum of K two-class cross-entropies; the same equations.
23. **The algorithm on one screen.** Forward, errors back, updates, repeat in random order until convergence.
24. **It does not always work** (computed). XOR from 40 random starts with backpropagation: 26 learn it (with a hidden code unlike the hand-built one), 14 get stuck in a local minimum. Restart, and compare.
25. **Outro.** A hidden layer to bend the boundary; the chain rule to train it.

## Part 3 · *What the Middle Learns*: overtraining, hidden representations, autoencoders, word2vec (11.8–11.11)

**Thesis:** more hidden units and more epochs both add complexity, so both are tuned on validation data. The hidden layer is a learned set of basis functions: an embedding in which the task is easy. Autoencoders learn it without labels by reproducing the input; word2vec learns it by predicting neighbouring words.

1. **Cold open: two fits of the same eight points** (computed). Two hidden units: smooth. Eight, trained long: through every point, wild in between.
2. **Title and road map.** How big, how long · the hidden space · autoencoders · word vectors.
3. **Counting weights** (11.8). H(d + 1) + K(H + 1); time per epoch O(H(K + d)). d and K are fixed by the task; H is the knob.
4. **Pause 1:** 64 inputs, 2 hidden units, 10 outputs: how many weights? *2 · 65 + 10 · 3 = 160.*
5. **Too many units.** Bias and variance hold for networks too: the eight-unit fit's validation error is 2.97 against 0.23 for two units.
6. **Training too long** (computed). Training error falls from 0.063 to 0.008; validation error is lowest (0.21) at epoch 600, then climbs to 2.97.
7. **Why, and early stopping.** Weights start near zero and barely count; training moves more and more of them away, adding parameters. Stop where validation error is lowest; choose H the same way; average over several random starts, since each lands in its own minimum.
8. **Hidden units are learned basis functions** (11.9). y = Σ v_h φ(**x**|**w**_h): fixed bases (polynomials) versus bases tuned to the data.
9. **Making similar inputs similar.** The hidden layer maps inputs to a space where "similar input, similar output" holds better; XOR again.
10. **The digits in two hidden units** (computed). A 64–2–10 network: the 2-D code, digits clustered by class, 74 % on held-out images (between 57 % and 74 % over eight random starts).
11. **A hidden unit is a template.** Its incoming weights as an 8 × 8 image (computed); the dot product is largest for inputs that look like it.
12. **Transfer and semisupervised learning.** Train on a big related task, keep the hidden layer; or learn the embedding from unlabelled data and train on the few labels.
13. **The autoencoder** (11.10). Output = input, H < d: encoder, code, decoder; minimise reconstruction error.
14. **A linear autoencoder finds the principal subspace** (computed). Digits, 64 → 2 → 64, linear units, gradient descent: the same reconstruction error as PCA (3.359), principal angles 0.04° and 1.8° to the top two eigenvectors.
15. **Pause 2:** are its two hidden units the first two principal components? *Not necessarily: they span the same plane, but in any rotation, unordered.*
16. **Beyond linear.** Nonlinear and deep autoencoders; denoising (noisy in, clean out); sparse codes; an MLP trained to minimise Sammon stress, whose output is the map.
17. **Words as one-hot vectors** (11.11). d in the tens of thousands; every two words differ in exactly two bits, so no similarity is visible.
18. **CBOW and skip-gram.** "Protesters in Paris clash with the French police." CBOW: the averaged context predicts "Paris". Skip-gram: "Paris" predicts each context word in turn (seven pairs) — see *Corrections*.
19. **Pause 3:** with "police" at the centre and the window covering the sentence, how many skip-gram pairs? *Seven: one for each other word.*
20. **The network.** d one-hot inputs, H linear hidden units, d softmax outputs; a word's code is its row of input weights. Tricks: subsample frequent words, sample nearer context words more, negative sampling.
21. **Why codes come out similar** (computed). Words used in the same contexts must decode to the same neighbours, so their codes converge: in a toy corpus, the five capitals and the five language adjectives form two clusters.
22. **Directions mean relations** (illustration). Vec(French) − Vec(Paris) + Vec(London) ≈ Vec(English) in large corpora.
23. **A supervised task for an unsupervised goal.** No labels, so make some: predict the word from its neighbours.
24. **Outro.** How big, how long: validate. What the middle learns: a representation.

---

## Corrections and refinements to the source

Each was checked numerically in `data.py` or against the cited primary source.

1. **Universal approximation** (11.6). The source says an MLP with one hidden layer "can learn any nonlinear function". The theorem (Hornik, Stinchcombe and White 1989) is that it can *approximate* any continuous function on a bounded region to any accuracy, given enough hidden units. It says nothing about how many units, or that gradient descent will find the weights. Our own XOR run makes the point: 14 of 40 random starts get stuck.
2. **Skip-gram direction** (11.11). The source has skip-gram predict the centre word from each context word. In Mikolov et al. (2013a) skip-gram uses the centre word to predict each surrounding word. Because windows are symmetric, the set of (word, neighbour) pairs is the same either way, which is why the source's version also works; the video uses the original direction.
3. **Negative sampling** (11.11). The source describes it as computing only 10–20 of the softmax outputs and assuming the rest are zero. In Mikolov et al. (2013b) the softmax is replaced: each true (word, context) pair becomes a two-class problem with a sigmoid output, against k randomly drawn "noise" words labelled 0; k = 5–20 for small corpora, 2–5 for large ones.
4. **The word2vec hidden layer is linear.** The source's statement that a word's code "will be equal to the H outgoing weights of xⱼ" holds only because the hidden units have no sigmoid; the video says so.
5. **Linear autoencoder and PCA** (11.10). Bourlard and Kamp's result needs linear hidden units; checked: a 64–2–64 linear network trained by gradient descent reaches PCA's reconstruction error (3.359) with its code plane at principal angles 0.04° and 1.8° to the top two eigenvectors. Its two axes are orthogonal but turned 23.6° from the principal components (the pause answer).
6. **Training error is not "fixed"** (fig. 11.12 caption). As hidden units are added, training error falls and levels off; it is validation error that turns up.
7. **Noise level of the regression example** (fig. 11.8). 𝒩(0, 0.1) is ambiguous; the computed version uses standard deviation 0.1.
8. **Digits accuracy.** The source's 64–2–10 network on the full Optdigits set reaches 80 %. On the 1,797-image subset available here (1,200 to train), the best of eight starts reaches 74.4 % on held-out images, and the spread over starts is 57–74 %; the video quotes the computed numbers.

Not voiced: "sigmoid and tanh make no difference in practice" is softened to "work much the same".

## Open decisions

- The series title (alternatives: *Weights and Layers*; *From One Neuron to Many*) and the three part titles.
- Overtraining is shown with momentum (batch gradient descent, momentum 0.9) so the effect appears within 20,000 epochs on eight points; plain gradient descent needs far longer. The caption says so. Alternative: describe it with the source's curve shape only.
- Whether Part 1 keeps the parallel-hardware frame (NIMD) or folds it into the brain frame.

## Production notes

All three parts were built from this outline; computed figures come from `data.py` and `w2v.py` (numpy only), assembled into each `partN/storyboard/frames.js`.

| Part | Title | Frames | Pause beats | Runtime (audio + 0.5 s/frame) |
|---|---|---|---|---|
| 1 | One Neuron, One Line | 20 | 3 (F12, F15, F17) | 11:50 |
| 2 | Errors Flow Backward | 24 | 3 (F05, F13, F18) | 14:58 |
| 3 | What the Middle Learns | 24 | 3 (F04, F15, F19) | 12:39 |

- Voice: Clyde on eleven_v4 (`tts.mjs --final`), no audio tags. Spoken forms in `tools/gen-narr.mjs`: XOR → "ex-or", VC → "V-C", η → "eta", Σ/σ → "sigma" (pretested with v4 + scribe_v2). Narration avoids "ANDs", "ORs" and "ANDed", and says "the AND function" rather than a bare "AND", since the voice reads them as the plain word.
- Part 2 merges outline beats 20 and 21 (two classes, K classes) into one "Classes" frame, so it has 24 frames for 25 beats.
- Part 2, "It does not always work": per-seed outcomes added to `data.py` (`ok`, `failY`). A typical stuck run outputs 0.00, 0.51, 1.00, 0.51. The narration says small steps no longer reduce its error, without claiming a strict local minimum.
- Part 2, sin 6x: the online fit is not monotone (training error 0.103 at epoch 100, 0.118 at 200, 0.020 at 300), so the narration says the 200-epoch fit is "still wrong, just differently".
- Part 3, toy word vectors: the 2-D projection shows the two clusters, but the city-to-language offsets are not reliably parallel (Italian and Spanish land on the same point), so the analogy frame is labelled an illustration of large-corpus behaviour, and the toy frame says a toy this small shows little more than the clusters.
- Part 3, digits restarts (57–74 %, seeds 0–7) re-verified with `verify3.py`; the 8-unit overtrained fit is drawn with breaks where it leaves the ±3 chart rather than a clipped flat line.

