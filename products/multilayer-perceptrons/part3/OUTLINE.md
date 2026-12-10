# What the Middle Learns
### How big a network should be and how long to train it, what its hidden layer computes, and how that layer is learned without labels: autoencoders and word vectors
*An explainer for sections 11.8–11.11 ("Overtraining", "Learning Hidden Representations", "Autoencoders", "Word2vec Architecture") of Chapter 11, "Multilayer Perceptrons", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 388–403 (`material/intro-ML.pdf`). Part 3 of the chapter outline `products/multilayer-perceptrons/OUTLINE.md`. Every number and plot on screen is computed by `multilayer-perceptrons/src/data.py`, `w2v.py` and `verify3.py` (Appendix A).*

A rendered video (Remotion, 1920×1080) that reuses the recorded voiceover in `part3/deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, a chapter, a section, a figure or an exercise, on screen or in the voice, and it assumes no other video: no series line, no "part 3", no "as we saw". What it needs from elsewhere (a sigmoid hidden unit, training by gradient descent, backpropagation, bias and variance, exclusive or) is named in a clause, as the recorded voice already does. Section tags like *[§11.9, pp. 392–393]* are production notes only.
- **No people beyond the voice.** The recorded voice names one, inside a method's name: "Sammon mapping" (S3.4). The screen says *Sammon mapping* there and nowhere else. No authors, no history. Anything drawn is an object or a diagram, never a figure of a person.
- **Forward references are dropped on screen.** The source points ahead (deep networks, convolutional layers, "we discuss … later") and back; none of it is shown. The voice's own internal pointers ("Remember this network: we'll see what its two hidden units learn", S1.2; "shared with the autoencoder", S4.7) stay inside this video and are kept.
- **Every number and plot is computed,** as the chapter outline requires: the eight noisy points and both fits, the training and validation curves, the 64–2–10 digits network's hidden space, scores and weight images, the linear autoencoder against principal component analysis, and the toy word vectors. Anything that came from a random start or a random sample is labelled *one simulation*. The word-analogy picture (S4.6) is an illustration, as in the source, and is labelled so. Anything else drawn that is not in the source is labelled *illustration* or *for example* (Appendix A.12).
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (17.00 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "variance" (4.88 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, a 200 ms advance, no end holds).
- **Three pause beats,** found by the `<gap 4>` in their recorded voiceover: S1.2 (F04), S3.3 (F15) and S4.3 (F19). Each shows the 4-second countdown ring in the top-right corner, and **nothing moves during the gap except the ring.** Nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a curve threading through noise, a playhead finding the lowest validation error, points carried into a space where they sit together, a weight row looked up like a dictionary entry. None is decoration.
  - One moving idea at a time; it moves only while the narration is on it.
  - **No device is used twice in this video.** The exceptions are the five recurring elements in §0 and the callbacks named as callbacks (S2.3 and S2.4 reuse S1.2's call-number label; S3.3 reuses S3.2's principal plane; S4.3 and S4.5 reuse S4.2's concordance line; S4.7 and S5.1 reuse S0.2's shelf; S5.1 shows small thumbnails of S1.4, S2.2 and S4.5).
  - **Metaphors come from one world: libraries, dictionaries and translation.** The title as a book spine on a shelf, a library directory board, a call-number label, a bookmark at the best pass, a hidden space shelved by class, a layer bound into a volume and lent to a related task, a dictionary's entry numbers, a concordance line, an index page of pairs, a weight row looked up like a dictionary entry, a tracing carried from pair to pair, a returns trolley. Plain diagram motion (points, curves, weights, layers) needs no metaphor and has none.
  - **Not the signature devices of earlier videos** (`REMOTION_GUIDE.md` §11 and the earlier Alpaydın outlines): no conveyor, no glow on outliers, no line-to-curve morph, no count-ups, no rack focus between subjects, no stamps or padlocks, no rulers, tally marks, dials, knobs, templates-as-prototypes, round trip, encoder-and-decoder trip, pen on paper, rolling marbles, flags, lassos or constellation. Verdicts are a green outline or a green number, never a slide's main idea.
  - **The five heavy effects** (`@remotion/effects/<name>`), each used once, for one meaning, for a few seconds:
    - `pixelate`: a smooth digit becoming the 64 pixels the network actually sees (S1.2, F04, 3.9–5.5 s);
    - `bevel-alpha`: the hidden layer turned into a solid, bound part that can be lifted out and lent to a related task (S2.5, F12, 9.8–13.7 s);
    - `noise-displacement`: the denoising autoencoder's corrupted input (S3.4, F16, 9.2–14.4 s);
    - `starburst`: skip-gram, one centre word radiating to each of its context words (S4.2, F18, 28.0–31.4 s);
    - `lens-blur`: what a toy corpus this small cannot resolve: inside a cluster, everything is out of focus (S4.5, F21, 27.3–32.5 s).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D once in S3.2, one camera push-in in S4.5). No other heavy effects. Effect parameters are unchecked (Appendix C).
- **Mono rules:** `1/2`, never the one-glyph half; `⇒`, never the long arrow; subscripts render as real subscripts (`vₕ`, `wₕ`, `z₁`; in the scenes a `<sub>`), never as modifier letters; superscripts only for powers and the example index (`x²`, `xᵗ`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 12:27 of recorded speech (747.3 s over 24 frames), about **12:43** with ~0.65 s per scene for tails and gaps. 6 sections, 24 slides. |
| **Assumed audience** | Someone who knows what a classifier and a regression are, has met vectors and the chain rule, and has heard of neural networks: a network with one hidden layer of sigmoid units, trained by gradient descent with backpropagation. The video restates in a clause whatever it uses. |
| **Thesis** | More hidden units and more training both add complexity, so both are tuned on validation data: training error keeps falling while validation error turns up, so stop early and choose the size the same way. The hidden layer is a set of basis functions learned from the data: an embedding, a new space where similar inputs land together and a simple output layer has an easy time. That space can be reused, and it can be learned without labels: an autoencoder makes the input its own target through a bottleneck (linear units rediscover principal component analysis), and word2vec predicts a word's neighbours, so words used in the same contexts get similar vectors. |
| **One-line answer** | Tune size and training time on validation data; what the middle learns is a representation, and it can be learned without labels. |

**Terminology (all already in the recorded voice; each is said once where it first appears):**
- **Hidden unit, hidden layer:** the units between input and output; here sigmoid units unless said otherwise. **H** the number of hidden units, **d** the number of inputs, **K** the number of outputs.
- **Pass / epoch:** one sweep over the training examples. The voice says "pass"; the screen says *pass* (and *epoch* once, in S1.1, where the voice says "epoch").
- **Training error / validation error:** error on the examples the network learned from / on fresh examples held aside.
- **Bias / variance:** error from a model too simple to follow the curve / from a model that follows the noise.
- **Effective number of parameters:** how many weights actually matter at a given point in training.
- **Early stopping:** keeping the weights from the pass where validation error was lowest.
- **Basis functions:** the functions a linear model adds up; fixed (powers of x) or learned (hidden units).
- **Embedding:** a new space where nearby means similar for the task at hand.
- **Template:** a hidden unit's incoming weights drawn as an image; its value says how well the input matches it.
- **Transfer learning / semisupervised learning:** reusing a hidden layer trained on a big related task / learning it from unlabelled data and training the outputs on a few labels.
- **Autoencoder:** a network trained to reproduce its input; **encoder**, **code**, **decoder**; **reconstruction error**. **Denoising** and **sparse** autoencoders; **Sammon mapping** (named once).
- **Principal component analysis:** spoken in full; the screen writes *PCA* only beside the spoken name.
- **One-hot vector:** as long as the vocabulary, all zeros except a one at the word's own position.
- **Continuous bag of words (CBOW), skip-gram:** predict the centre word from its averaged context / predict each context word from the centre word.
- **Softmax; negative sampling:** the output over all words / a handful of two-class problems, the true context word against a few random words.

### Notation on screen
- **Size:** `H(d + 1) + K(H + 1)` weights; time per epoch `O(N · H(d + K))`, with N the number of examples. The worked count `2 · 65 + 10 · 3 = 130 + 30 = 160`.
- **The network's output as a sum:** `y = Σₕ vₕ φ(x | wₕ) + v₀`, where φ is a hidden unit with weights `wₕ`. Fixed bases `1, x, x², x³`.
- **Exclusive or in hidden space** (for example): `z₁ = s(x₁ − x₂ − 0.5)`, `z₂ = s(x₂ − x₁ − 0.5)` with s a threshold.
- **A unit as a template:** `z = sigmoid(wᵀx + w₀)`.
- **Autoencoder:** input `x`, code `z`, reconstruction `x̂`; reconstruction error `E = Σₜ ‖xᵗ − x̂ᵗ‖²`, shown per image as a mean.
- **Word vectors:** `vec(French) − vec(Paris) + vec(London) ≈ vec(English)`.
- **Numbers** as the voice says them, to the computed precision: 0.23 and 2.97 in S0.1; 0.061, 0.229, 0.008, 2.966 on S1.3's cards; 0.162, 0.008, 0.21 at pass 600, 2.97 in S1.4; 74.4 %, 57–74 %; 3.359; 0.04° and 1.8°; 23.6°.
- **Never more than ~4 lines of prose** on screen beside a plot or a formula. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground (#16181d), warm ink (#ebe7e0) and dim ink (#8b919c), Figtree for words, JetBrains Mono for formulas and numbers. The series' palette (the chapter's `draw.js`), with this colour code for the whole video:
  - **Blue #6aa9ff:** data and inputs: the eight noisy points, input units, training error, negative weights (the voice says "blue for negative"), cities in the word plots, context words.
  - **Cyan #5fd3e0:** the hidden layer and what it learns: hidden units, the code, hidden space, learned basis functions, the autoencoder's plane.
  - **Violet #b39dff:** network machinery: output units, wires, the weight table, softmax.
  - **Gold #ffbf5e:** the thing being counted or chosen: validation error, positive weights ("gold for positive"), the centre word, language words, the principal components, the countdown ring.
  - **Green #5fd99a:** the good fit (two hidden units, the pass-600 fit) and checked answers.
  - **Rose #ff6b6b:** the overfit (eight units, trained long), errors, and the noise followed.
  - **Slate #9aa3b5:** cards, grids, the shelf.
  - **The ten digit classes** use the chapter's ten-colour set (blue, gold, violet, cyan, rose, green, orange #ff8f3f, ink, pink #f28fd0, slate), drawn as numerals.
- **The ground stays calm.** Panels are rounded cards; the camera moves only in S4.5.

### Recurring elements
1. **The eight-point plot.** The eight noisy points (blue, computed) on x from −0.5 to 0.5 with the true curve sin 6x dashed in dim ink. It opens the video (S0.1) and carries S1.3 and S1.5.
2. **The 64–2–10 digits network** with its **call-number label** `64–2–10`, a small library spine label put on it in S1.2 ("Remember this network"). It returns in S2.3 and S2.4 (callbacks), and its 64-input side reappears in S3.1–S3.2 as 64 → 2 → 64.
3. **The concordance line.** The sentence *Protesters in Paris clash with the French police* as word tiles, set with the centre word in a fixed gold column and its context on both sides in blue, as a concordance prints it. Built in S4.2, re-centred on *police* in S4.3, sampled in S4.4, and echoed by the toy sentences in S4.5.
4. **The shelf.** A plain slate shelf (open, no boxes or lids). The title stands on it as a book spine in S0.2; the two kept hidden layers are shelved beside it in S4.7; the three takeaways are pulled from it in S5.1.
5. **The countdown ring.** Gold, 4 s, top-right, on the three pause beats only (S1.2, S3.3, S4.3), with a tick per number and a chime when it empties.

### Running examples and data (all computed unless marked)
- **Eight noisy points** from sin 6x on [−0.5, 0.5], noise standard deviation 0.3; 300 fresh points from the same generator for validation. A 1–2–1 network and a 1–8–1 network, sigmoid hidden units, batch gradient descent with momentum 0.9 for 20,000 passes (*one simulation*, seed 100). Two units: training 0.061, validation 0.229. Eight units: training 0.008, validation 2.966 at the end; lowest validation 0.208 at pass 600 (S0.1, S1.3–S1.5).
- **Handwritten digits:** 1,797 images of 8 × 8 pixels (64 inputs), 1,200 to train and 597 held out. A 64–2–10 network, sigmoid hidden units, softmax output: 74.4 % right on held-out images (seed 2), 57.1–74.4 % over eight random starts; 160 held-out images shown in hidden space; the two hidden units' weights as 8 × 8 images (S1.2, S2.3, S2.4).
- **Exclusive or:** the four points (0,0), (0,1), (1,0), (1,1); hidden units as in the notation, *for example* (S2.2).
- **Linear autoencoder on the digits:** 64 → 2 → 64, linear units, gradient descent (*one simulation*, seed 51): reconstruction error 3.359 per image, the same as principal component analysis with two components; principal angles 0.04° and 1.8°; its two axes at right angles to each other and turned 23.6° from the principal components (S3.1–S3.3).
- **The sentence** *Protesters in Paris clash with the French police* (from the source; S4.2–S4.4).
- **Toy word vectors:** 400 made-up sentences about five cities and their languages (Paris/French, London/English, Rome/Italian, Madrid/Spanish, Berlin/German), a 50-word vocabulary, skip-gram with window 3, 8 linear hidden units, 9,618 training pairs, 30 passes (*one simulation*); the ten words' vectors projected to two dimensions (S4.5).
- **The analogy** `vec(French) − vec(Paris) + vec(London) ≈ vec(English)`: an illustration of large-corpus behaviour, not computed (S4.6).

### Pause beats (4 s countdown ring each)
1. **S1.2 (F04), How many weights?** 64 inputs, 2 hidden units, 10 outputs: how many weights? *2 · 65 + 10 · 3 = 160.*
2. **S3.3 (F15), The same axes?** Are its two hidden units the first two principal components? *Not necessarily: they span the same plane, but in any rotation, unordered.*
3. **S4.3 (F19), How many pairs?** With "police" at the centre and the window covering the sentence, how many skip-gram pairs? *Seven: one for each other word.*

---

## S0. Cold open (~0.9 min) *[§11.8, Figs. 11.12–11.13, pp. 388–391; the regression example of §11.7.1]*

**S0.1: Two fits, eight points**
- Eight noisy points from a smooth curve, and two networks that have learned them.
- Two hidden units: a smooth fit that misses most points by a little. Eight hidden units, trained for 20,000 passes: through nearly every point, swinging wildly in between.
- The lower training error is not the better network. On 300 fresh points the smooth one's error is 0.23; the wiggly one's is 2.97.

*Voiceover (recorded, F01, 31.8 s; cues s1 5.60 · s2 11.84 · s3 20.72):*
> Here are eight noisy points from a smooth curve, and two networks that have learned them. {s1} One has two hidden units. Its fit is smooth, and it misses most of the points by a little. {s2} The other has eight hidden units, trained for twenty thousand passes. It goes through nearly every point, and swings wildly in between. {s3} Which is better? Not the one with the lower training error. On three hundred fresh points, the smooth one's error is zero point two three. The wiggly one's is nearly three.

*Animation, slide S0-1 · Two fits, eight points*
- The eight-point plot (recurring element 1). On "eight" (0.64 s) the eight blue points settle in place; on "smooth" (2.08 s) the dashed sin 6x draws faintly under them, labelled *the true curve*. On "networks" (3.68 s) two small network icons stand at the right, 1–2–1 and 1–8–1, dim. Caption *one simulation*.
- s1 (5.60 s): on "two" (6.36 s) the 1–2–1 icon lights green; on "smooth" (8.68 s) its fit draws left to right in green; on "misses" (9.48 s) a short green tick joins each point to the curve: small, even misses.
- s2 (11.84 s): on "eight" (12.64 s) the 1–8–1 icon lights rose, and on "twenty" (14.56 s) *20,000 passes* appears under it. **The device: a thread drawn through the eye of every point.** On "through" (16.92 s) the rose fit draws as a thread that passes through each point in turn, each point closing round it like the eye of a needle as the thread goes through; on "swings" (18.48 s) the loops between the points draw, broken where they leave the chart.
- s3 (20.72 s): on "fresh" (25.44 s) the 300 fresh points sift in as faint grey dots (computed, same generator). On "zero" (27.68 s) a green card under the smooth fit, *error on 300 fresh points: 0.23*. On "wiggly" (29.60 s) faint rose hairlines drop from the rose thread to the fresh points beneath its loops, and on "nearly" (30.64 s) the rose card, *2.97*.

**S0.2: Title: What the Middle Learns**
- *What the Middle Learns.*
- Four stops: how big a network should be and how long to train it; what the hidden layer computes, seen in handwritten digits; autoencoders, which learn a hidden layer with no labels; word vectors, which learn what words mean from the company they keep.

*Voiceover (recorded, F02, 21.4 s; cues s1 2.08):*
> What the Middle Learns. {s1} First, how big a network should be, and how long to train it. Then what the hidden layer actually computes, seen in handwritten digits. Then autoencoders, which learn a hidden layer with no labels at all. And finally, word vectors, which learn what words mean from the company they keep.

*Animation, slide S0-2 · Title: What the Middle Learns*
- On "What" (0.00 s) the shelf (recurring element 4) with a single book standing on it; on "Middle" (0.48 s) its spine's gilt lettering fades in: *What the Middle Learns*. No series line.
- **The device: a library directory board.** s1 (2.08 s): a slate board with four aisle signs, all unlit. On "big" (3.12 s) aisle 1 lights, *How big, how long*.
- On "computes" (8.48 s) aisle 2, *The hidden space*, and on "digits" (10.48 s) a tiny 8 × 8 digit icon beside it.
- On "autoencoders" (12.00 s) aisle 3, *Autoencoders*; on "labels" (14.88 s) a small label tag beside it fades to an empty outline, *no labels*.
- On "word" (17.28 s) aisle 4, *Word vectors*; on "company" (20.24 s) a caption under it, *known by the company they keep*.

---

## S1. How big, how long (~2.8 min) *[§11.8, pp. 388–391, Figs. 11.12–11.13]*

**S1.1: Counting weights**
- With d inputs, H hidden units and K outputs, the first layer has H(d + 1) weights, counting the biases, and the second K(H + 1).
- Each pass touches each weight once per example: time per epoch grows as `O(N · H(d + K))`.
- The task fixes d and K. H is the one we choose.

*Voiceover (recorded, F03, 30.2 s; cues s1 14.48 · s2 23.92):*
> Start with size. With d inputs, H hidden units and K outputs, the first layer has H times d plus one weights, counting the biases, and the second has K times H plus one. {s1} Every pass touches each weight once per example, so the time per epoch grows with the number of examples, times H, times d plus K. {s2} The task fixes d and K. The number of hidden units, H, is the knob we get to turn.

*Animation, slide S1-1 · Counting weights*
- Three columns: blue inputs with a `+1` bias unit, cyan hidden units with a `+1`, violet outputs, wires between them. On "d" (2.00 s), "H" (3.12 s) and "K" (4.64 s) each column's letter appears under it.
- **The device: the wires fold flat into pages of a ledger.** On "first" (6.28 s) the input-to-hidden wires brighten; on "times" (7.52 s) they lift and fold flat into a table of H rows by d + 1 columns, `H(d + 1)` in gold mono under it; on "biases" (10.08 s) its last column, the bias weights, tints gold. On "second" (11.36 s) the hidden-to-output wires fold into a K × (H + 1) table, `K(H + 1)`.
- s1 (14.48 s): on "example" (16.80 s) one example card passes over both tables and every cell blinks once as it is crossed. The cost line builds factor by factor: on "examples" (20.48 s) `N ·`, on "H" (21.60 s) `H`, on "d" (22.48 s) `(d + K)`.
- s2 (23.92 s): on "fixes" (24.48 s) slate brackets close round the input and output columns, *set by the task*. On "hidden" (27.12 s) the hidden column alone breathes: it grows from 2 units to 4 to 8 and back to 2, its two tables widening and narrowing with it; on "turn" (29.68 s) the caption *H: ours to choose*.

**S1.2: Pause: how many weights?**
- Small images of handwritten digits: 64 pixels in, 10 classes out, just 2 hidden units. How many weights, counting biases?
- *Answer:* 160. Hidden layer `2 · 65 = 130`; output layer `10 · 3 = 30`.
- This is the network whose two hidden units the video will look inside.

*Voiceover (recorded, F04, 29.6 s; cues s1 15.07; pause 11.08–15.07):*
> Your turn. Small images of handwritten digits: sixty four pixels in, ten classes out, and just two hidden units. How many weights, counting biases? `<gap 4>` {s1} A hundred and sixty. The hidden layer has two times sixty five, which is a hundred and thirty. The output layer has ten times three, which is thirty. Remember this network: we'll see what its two hidden units learn.

*Animation, slide S1-2 · Pause: how many weights?*
- On "Small" (1.28 s) a smooth handwritten 3 on a card, labelled *illustration*. **`pixelate`, the video's only one:** on "sixty" (3.92 s) the block size grows until, by "in" (4.96 s), the 3 is an 8 × 8 grid of 64 grey cells, *64 pixels*; the effect is off by 5.5 s and the grid stays as plain cells.
- On "ten" (5.60 s) ten violet output units stand at the right; on "two" (7.40 s) two cyan hidden units appear between, with faint wires.
- On "How" (8.92 s) the gold question card, *How many weights, counting biases?*, and the countdown ring (recurring element 5), empty and still. **Gap (11.08–15.07 s): only the ring moves,** counting 4, 3, 2, 1, a tick on each number, the chime as it empties.
- s1 (15.07 s): on "sixty" (15.79 s) a green *160*. On "two" (17.99 s) `2 · 65` writes under the first layer and on "thirty" (20.51 s) `= 130`; on "ten" (22.67 s) `10 · 3` under the second and on "thirty" (24.35 s) `= 30`.
- **The call-number label.** On "Remember" (25.31 s) a small library spine label, `64–2–10`, slides onto the network's lower corner and settles; on "learn" (28.75 s) the two hidden units brighten once. The label is recurring element 2.

**S1.3: Too many units**
- More hidden units, more parameters: the bias–variance trade-off applies to networks too.
- Two units: training 0.061, validation 0.229, a little biased but stable. Eight units: training 0.008, validation 2.966, variance: the fit follows the noise.
- Choose the number of hidden units like any model complexity: by the error on validation data.

*Voiceover (recorded, F05, 34.9 s; cues s1 6.56 · s2 17.44 · s3 28.80):*
> More hidden units means more parameters, and the usual trade-off between bias and variance applies. {s1} With two units, the model is simple: training error zero point zero six one, validation error zero point two three. It's a little biased, but stable. {s2} With eight units, the training error drops to zero point zero zero eight, and the validation error jumps to nearly three. That's variance: the fit follows the noise. {s3} So the number of hidden units is chosen like any model complexity: by the error on validation data.

*Animation, slide S1-3 · Too many units*
- Two copies of the eight-point plot side by side. On "bias" (4.24 s) the left is titled *2 hidden units*; on "variance" (4.88 s) the right, *8 hidden units*.
- s1 (6.56 s): the green fit fills the left plot. On "training" (9.12 s) a small card under it, *training 0.061*; on "validation" (12.32 s) the second line, *validation 0.229*.
- **The device: the noise drawn as arrows, and which curve rides their tips.** On "biased" (15.52 s) each point's offset from the dashed true curve draws as a short blue arrow from the curve to the point: the noise (computed, the point minus sin 6x). The green fit runs close to the dashed curve and passes under the arrow tips; on "stable" (16.56 s) the caption *ignores most of the noise*.
- s2 (17.44 s): the rose fit fills the right plot. On "drops" (19.36 s) *training 0.008*; on "jumps" (23.36 s) *validation 2.966*. On "follows" (27.28 s) the same blue arrows draw on the right, and the rose curve visibly passes through every arrow tip; on "noise" (27.76 s) the caption *follows the noise*.
- s3 (28.80 s): on "validation" (33.60 s) the two validation numbers slide out of their cards onto one line, 0.229 against 2.966, and the left card takes a green outline: *choose H by validation error*.

**S1.4: Training too long**
- Training time adds complexity too. The eight-unit network's training error, every hundred passes, keeps falling: from 0.16 to 0.008.
- Its validation error falls at first, reaches its lowest, 0.21, at pass 600, then climbs to nearly 3 by pass 20,000.
- After pass 600, what the network learned was the noise.

*Voiceover (recorded, F06, 31.9 s; cues s1 13.04 · s2 17.00 · s3 21.36):*
> Complexity also grows with training time. Here's the eight-unit network's training error every hundred passes. It just keeps falling, from zero point one six to zero point zero zero eight. {s1} Now the validation error. It falls too, at first, {s2} reaching its lowest, zero point two one, at pass six hundred. {s3} After that it climbs, and by twenty thousand passes it's nearly three. The network kept learning, but after six hundred passes, what it learned was the noise.

*Animation, slide S1-4 · Training too long*
- Axes: *pass*, 0 to 20,000 across; *mean squared error* up on a log scale from 0.005 to 5, labelled *log scale*. Caption *batch gradient descent, momentum 0.9 · one simulation*.
- **The device: a playhead that writes the curves as it scrubs through training.** On "Here's" (3.20 s) a thin vertical playhead with a pass readout starts at 0 and the blue training curve draws behind it; on "falling" (7.84 s) it runs on to 20,000. On "zero" (8.88 s) the label *0.16* at the start; on "eight" (12.00 s) *0.008* at the end.
- s1 (13.04 s): the playhead jumps back to 0; on "falls" (15.04 s) the gold validation curve begins drawing behind it, falling.
- s2 (17.00 s): on "lowest" (17.52 s) the playhead slows and stops at the bottom of the gold curve; a small green dot there, and on "six" (20.20 s) the label *lowest: 0.21 at pass 600*.
- s3 (21.36 s): on "climbs" (22.16 s) the playhead runs on and the gold curve climbs behind it; on "twenty" (23.40 s) it reaches 20,000, and on "nearly" (24.99 s) *2.97*. On "after" (28.32 s) the widening band between the blue and gold curves beyond pass 600 fills faint rose; on "noise" (31.20 s) it is labelled *learning the noise*.

**S1.5: Stop early**
- The same network at pass 600 and at the end: smooth, then wild.
- Why time adds complexity: with small weights a sigmoid works near its linear middle, so the network behaves like a simpler model; as the weights grow, more of them start to matter. The effective number of parameters grows with time.
- Early stopping: keep the weights from the pass with the lowest validation error, and choose H the same way.
- Each random start lands in its own minimum: train several and average them, or keep the best on validation.

*Voiceover (recorded, F07, 38.6 s; cues s1 4.64 · s2 22.32 · s3 30.64):*
> Here's the same network at pass six hundred, and at the end. {s1} Why does training longer add complexity? With small weights, a sigmoid works near its linear middle, so the network behaves like a simpler model. As training goes on, the weights grow, and more of them start to matter. The number of effective parameters grows with time. {s2} So stop early: keep the weights from the pass where the validation error was lowest. And choose the number of hidden units the same way. {s3} Finally, since each random start lands in its own minimum, train several, and average them, or keep the best on validation.

*Animation, slide S1-5 · Stop early*
- The eight-point plot, small, at the left. On "six" (1.84 s) the green fit at pass 600 draws (computed); on "end" (3.60 s) the rose fit at pass 20,000 draws over it.
- s1 (4.64 s): **the device: a sigmoid's working band.** A large sigmoid curve at the right. On "small" (7.92 s) a narrow cyan band marks the range its input sweeps when the weights are small; it covers only the straight middle, and on "linear" (10.24 s) a dashed straight line lies along that stretch, *nearly linear*. On "grow" (16.08 s) the band widens until it spans both bends, *now it curves*. On "matter" (18.12 s) a row of eight weight bars under it (illustration) grows, and the bars that cross a faint line brighten; on "effective" (19.60 s) the caption *effective parameters grow with time*.
- s2 (22.32 s): a pass timeline under the plot. On "stop" (22.56 s) a ribbon bookmark drops into it at pass 600; on "keep" (23.84 s) the green fit brightens and the rose fit fades, *keep these weights*. On "choose" (27.60 s) the caption beside the bookmark, *and choose H the same way*.
- s3 (30.64 s): on "random" (31.76 s) a sketched error profile (illustration) with four dips; four small dots, one per random start, each settle into a different dip. On "average" (35.64 s) a caption *average them*; on "best" (37.20 s) the dot in the dip with the lowest validation error takes a green outline, *or keep the best on validation*.

---

## S2. The hidden space (~2.8 min) *[§11.9, pp. 389–395, Fig. 11.14]*

**S2.1: Learned basis functions**
- The output is a sum: `y = Σₕ vₕ φ(x | wₕ) + v₀`, where φ is a hidden unit with weights `wₕ`.
- That is a linear model on top of basis functions. Many methods use fixed bases, like powers of x, chosen before seeing any data.
- A network learns its bases: each hidden unit's position and steepness are tuned to the data by the same backpropagation that sets the output weights.

*Voiceover (recorded, F08, 31.0 s; cues s1 12.40 · s2 21.44):*
> Now, what does the hidden layer compute? Write the output as a sum: v h, times phi of x, plus a bias, where phi is a hidden unit with weights w h. {s1} That's a linear model on top of basis functions. Many methods use fixed bases, like powers of x, chosen before seeing any data. {s2} A network learns its bases. Each hidden unit's position and steepness are tuned to the data, by the same backpropagation that sets the output weights.

*Animation, slide S2-1 · Learned basis functions*
- On "sum" (4.16 s) the formula `y = Σₕ vₕ φ(x | wₕ) + v₀` writes in mono. Its pieces light as named: on "v" (5.20 s) `vₕ`, on "phi" (6.48 s) `φ(x | wₕ)` in cyan, on "bias" (7.76 s) `v₀`, on "w" (10.96 s) `wₕ`.
- s1 (12.40 s): on "basis" (14.08 s) the formula splits into a column of terms, each a small curve with its weight. On "fixed" (16.64 s) a left panel: `1`, `x`, `x²`, `x³` on [−1, 1], drawn in dim ink as if engraved into the panel; on "chosen" (19.24 s) the caption *chosen before seeing any data*.
- **The device: bases that move.** s2 (21.44 s): a right panel with four cyan sigmoids (*for example*). On "position" (25.08 s) each slides sideways to its own centre; on "steepness" (25.60 s) each tilts, two steeper and two shallower; meanwhile the engraved powers on the left stay exactly where they are.
- On "backpropagation" (28.48 s) a violet arrow runs from the output back into the four sigmoids and on to the output weights, *the same backpropagation sets both*.

**S2.2: Making similar inputs similar**
- Every learner assumes similar inputs have similar outputs. In the raw inputs, that can fail.
- In exclusive or, (0,0) and (1,1) are as far apart as they can be yet share an answer; (0,0) and (0,1) are neighbours with different answers.
- The hidden layer moves them: in hidden space (0,0) and (1,1) land on the same spot, and the assumption holds again.
- That is the general job of a hidden layer: an embedding, a new space where nearby means similar for the task, so a simple output layer has an easy time.

*Voiceover (recorded, F09, 39.1 s; cues s1 19.68 · s2 28.56):*
> Every learner assumes that similar inputs have similar outputs. In the raw inputs, that can fail. In exclusive or, zero, zero and one, one are as far apart as they can be, yet they have the same answer, while zero, zero and zero, one are neighbours with different answers. {s1} The hidden layer moves them. In hidden space, zero, zero and one, one land on the same spot, and the assumption holds again. {s2} That's the general job of a hidden layer: an embedding, a new space where nearby means similar for the task at hand, so that a simple output layer has an easy time.

*Animation, slide S2-2 · Making similar inputs similar*
- A left square, *inputs*: the four points, green filled where exclusive or is 1, open where it is 0. On "fail" (6.08 s) a small caption *not here*.
- On "far" (11.12 s) a rose double arrow spans (0,0) to (1,1), *farthest apart, same answer*; on "neighbours" (17.52 s) a dim double arrow joins (0,0) and (0,1), *neighbours, different answers*.
- s1 (19.68 s): **the device: the points carried into a new square, as if translated.** A right square appears, *hidden space* (z₁, z₂), with the two hidden units shown small, *for example*. On "moves" (20.64 s) each point leaves the left square along its own arc and lands at its hidden coordinates; on "same" (25.52 s) (0,0) and (1,1) arrive at the same corner and merge into one double ring. On "holds" (27.28 s) a single straight line separates the filled points from the merged pair.
- s2 (28.56 s): on "embedding" (31.48 s) the right square's title becomes *an embedding*; on "nearby" (33.36 s) a soft wash spreads round each class's spot, *nearby means similar, for this task*; on "simple" (36.80 s) the separating line is labelled *a simple output layer*.

**S2.3: Digits in two hidden units**
- The digits: 8 × 8 images, 64 inputs, through just 2 hidden units, to 10 outputs. Held-out images, placed by their two hidden values, each drawn as its digit.
- Same-class digits gather in their own regions: that is what makes the output layer's job possible.
- 74 % of held-out images right with two hidden units; over eight random starts, from 57 % to 74 %: a different minimum each time.

*Voiceover (recorded, F10, 37.4 s; cues s1 15.84 · s2 21.92):*
> Let's see it on real data: eight-by-eight images of handwritten digits, sixty four inputs, through just two hidden units, to ten outputs. Here's where held-out images land in the two-dimensional hidden space, each drawn as its digit. {s1} Digits of the same class gather in their own regions, because that's what makes the output layer's job possible. {s2} With only two hidden units, it gets seventy four percent of held-out images right. And random starts matter: over eight of them, the score ranged from fifty seven to seventy four percent. Same data, same network, a different minimum each time.

*Animation, slide S2-3 · Digits in two hidden units*
- Callback: the 64–2–10 network with its call-number label (recurring element 2). On "eight-by-eight" (2.00 s) the 8 × 8 grid sits at its input; on "two" (6.56 s) the two hidden units brighten; on "ten" (8.08 s) the ten outputs.
- **The device: held-out digits shelved by the hidden layer.** On "land" (11.20 s) a square plot opens beside the network, axes *hidden unit 1* and *hidden unit 2*, 0 to 1; held-out images leave the two hidden units a few at a time and each is shelved at its own (z₁, z₂) as a coloured numeral, all 160 placed by "digit" (14.80 s). Caption *one simulation*.
- s1 (15.84 s): on "gather" (17.28 s) each class's region is outlined in its colour (computed, the class's central 80 %) with its digit as a section sign at the edge, like the shelf marks of a library floor plan; 8 and 9 overlap in the middle and are left overlapping.
- s2 (21.92 s): on "seventy" (24.08 s) a green line, *74 % of held-out images right*. On "random" (27.04 s) a short axis from 50 % to 80 %; on "eight" (29.20 s) eight dots, one per start, drop onto it at their scores; on "fifty" (30.96 s) a bracket spans them, *57 % to 74 %*. On "different" (35.60 s) the caption *same data, same network, a different minimum each time*.

**S2.4: A hidden unit is a template**
- One hidden unit's 64 incoming weights, drawn as an 8 × 8 image: gold for positive, blue for negative.
- The unit computes the dot product of this image with the input: largest when the input's bright pixels fall on the gold and avoid the blue. A hidden unit is a template, and its value says how well the input matches.
- Nobody drew these templates: backpropagation shaped them, because they help separate the classes.

*Voiceover (recorded, F11, 29.9 s; cues s1 9.60 · s2 23.84):*
> What does one hidden unit look for? Draw its sixty four incoming weights as an eight-by-eight image: gold for positive, blue for negative. {s1} The unit computes the dot product of this image with the input. It's largest when the input's bright pixels fall on the gold and avoid the blue. So a hidden unit is a template, and its value says how well the input matches it. {s2} Nobody drew these templates. Backpropagation shaped them, because they help separate the classes.

*Animation, slide S2-4 · A hidden unit is a template*
- Callback: the 64–2–10 network with its call-number label, small at the left. On "Draw" (2.72 s) hidden unit 1's 64 incoming wires gather and lay themselves out as an 8 × 8 image (computed). On "gold" (6.88 s) the positive cells take gold, with opacity by size; on "blue" (8.16 s) the negative cells take blue. Hidden unit 2's image appears beside it.
- s1 (9.60 s): **the device: a transparency laid over the template.** On "dot" (10.72 s) a held-out digit (computed), printed on a clear sheet, slides over unit 1's image. On "bright" (15.04 s) its bright pixels that lie on gold cells outline gold; on "blue" (17.44 s) those that lie on blue outline blue.
- On "value" (20.80 s) the unit's circle beside the image fills to its computed output; on "matches" (22.72 s) the sheet slides off and a second digit slides on, and the circle's fill changes to that digit's value.
- s2 (23.84 s): on "Nobody" (23.84 s) both images dissolve to their random starting weights (computed, the same seed) as fine grey grain. On "shaped" (26.96 s) they develop back, like a photograph in the tray, into the final templates; on "classes" (29.12 s) the caption *shaped by backpropagation to separate the classes*.

**S2.5: Reusing the hidden layer**
- A hidden layer is a learned representation, so it can be reused.
- Transfer learning: train a network on a big task with plenty of labels, keep its hidden layer, and train only a new output layer for a related task with few labels.
- Semisupervised learning: learn the hidden layer from lots of unlabelled data, then train the outputs on the few labels you have.
- Which raises the question: how do you train a hidden layer without labels?

*Voiceover (recorded, F12, 29.8 s; cues s1 4.80 · s2 16.32 · s3 25.04):*
> Since the hidden layer is a learned representation, it can be reused. {s1} In transfer learning, train a network on a big task with plenty of labels, keep its hidden layer, and train only a new output layer for a related task that has few labels. {s2} In semisupervised learning, learn the hidden layer from lots of unlabelled data, then use the few labels you have to train the outputs. {s3} Which raises the question: how do you train a hidden layer without labels?

*Animation, slide S2-5 · Reusing the hidden layer*
- On "representation" (1.76 s) a network's hidden layer brightens cyan; on "reused" (3.52 s) its outline thickens.
- s1 (4.80 s): the network sits on a tall stack of labelled cards, *a big task, plenty of labels*. **`bevel-alpha`, the video's only one: the layer bound into a volume and lent out.** On "keep" (9.76 s) the hidden layer takes a solid bevelled edge, like a bound volume, and lifts out of its network. On "new" (12.16 s) it slots into a second network with a fresh gold output layer; on "related" (13.68 s) the bevel flattens back into the diagram. On "few" (14.80 s) a small stack of three labelled cards sits under the second network and only its gold output wires flicker as they train.
- s2 (16.32 s): a second row. On "unlabelled" (20.08 s) a large pile of unlabelled pages feeds the cyan hidden layer; on "few" (22.16 s) three labelled cards feed the outputs.
- s3 (25.04 s): on "without" (28.76 s) the label tags lift off the big stack of the first row and fade; a rose *?* is left beside it, *a hidden layer without labels?*

---

## S3. Autoencoders (~2.2 min) *[§11.10, pp. 395–398, Fig. 11.15]*

**S3.1: The autoencoder**
- Make the input its own target: an autoencoder has as many outputs as inputs and is trained to reproduce its input.
- The catch is the middle: fewer hidden units than inputs. The encoder squeezes each input into a short code; the decoder rebuilds the input from that code.
- Training minimises the reconstruction error, `E = Σₜ ‖xᵗ − x̂ᵗ‖²`, with no labels. The code in the middle is the learned representation.

*Voiceover (recorded, F13, 32.8 s; cues s1 10.48 · s2 25.28):*
> One answer: make the input its own target. An autoencoder has as many outputs as inputs, and it's trained to reproduce its input. {s1} The catch is the middle: fewer hidden units than inputs. The first half, the encoder, has to squeeze each input into a short code, and the second half, the decoder, has to rebuild the input from that code. {s2} Training minimises the reconstruction error, and no labels are needed. The code in the middle is the learned representation.

*Animation, slide S3-1 · The autoencoder*
- On "input" (1.76 s) a digit image (64 cells, computed); on "target" (3.04 s) a curved arrow from the network's output side back to the same image, *the input is its own target*. On "autoencoder" (4.40 s) the network: 64 inputs, 64 outputs.
- s1 (10.48 s): on "middle" (11.52 s) the hidden layer narrows to two cyan units, *H < d*, and on "encoder" (16.36 s) and "decoder" (21.36 s) the two halves are labelled.
- **The device: the image squeezed through a slot.** On "squeeze" (17.60 s) the 64 cells slide into the narrow middle, crowding and compressing, until only two cyan code cells (z₁, z₂) remain in the slot. On "rebuild" (22.72 s) they pour back out of the far side and spread into 64 cells: the rebuilt digit, a little softer (computed: the linear 64–2–64 network's reconstruction of this image, from S3.2).
- s2 (25.28 s): on "reconstruction" (26.64 s) the difference between input and rebuild appears as a small rose cell map, *reconstruction error*, and the formula under it. On "labels" (28.40 s) an empty label slot by the network stays empty, *no labels needed*. On "code" (30.04 s) the two code cells brighten cyan, *the learned representation*.

**S3.2: A linear autoencoder is PCA**
- The simplest case: linear units, 64 pixels in, 2 hidden units, 64 out, trained by gradient descent on the digit images.
- Its reconstruction error: 3.359 per image. Principal component analysis, keeping two components: 3.359 as well.
- The plane its codes span is the principal plane: the angles between the two planes are 0.04° and 1.8°. A linear autoencoder rediscovers principal component analysis.

*Voiceover (recorded, F14, 34.6 s; cues s1 11.44 · s2 21.76):*
> What does it learn? Take the simplest case: linear units, sixty four pixels in, two hidden units, sixty four out, trained by gradient descent on the digit images. {s1} Its reconstruction error comes out at three point three five nine per image. Principal component analysis, keeping two components, gives three point three five nine as well. {s2} And the plane its codes span is the principal plane: the angles between the two planes are a few hundredths of a degree, and under two degrees. A linear autoencoder rediscovers principal component analysis.

*Animation, slide S3-2 · A linear autoencoder is PCA*
- On "linear" (3.20 s) the network 64 → 2 → 64, each unit's glyph a straight line (no sigmoid); on "sixty" (4.48 s), "two" (6.00 s) and "sixty" (7.32 s) its three columns are labelled 64, 2, 64. On "gradient" (8.96 s) the caption *gradient descent on 1,200 digit images · one simulation*.
- s1 (11.44 s): **the device: two answers reached separately, laid on each other.** On "three" (13.52 s) a cyan bar draws, *autoencoder: 3.359 per image*. On "Principal" (16.00 s) a gold bar starts below it, *PCA, 2 components*, and on "three" (19.52 s) it reaches *3.359*. On "well" (21.04 s) the cyan bar slides down onto the gold one and they coincide to the pixel.
- s2 (21.76 s): two translucent sheets in CSS 3D, the video's only 3D: cyan, *the plane the codes span*, and gold, *the principal plane*, tilted apart. On "principal" (23.76 s) the cyan sheet swings down and settles onto the gold one. On "angles" (25.20 s) two hairline arcs mark the leftover gaps, *0.04°*, and on "under" (28.80 s) *1.8°*.
- On "rediscovers" (31.76 s) the caption *a linear autoencoder finds the principal subspace*.

**S3.3: Pause: the same axes?**
- So are its two hidden units the first two principal components?
- *Answer:* not necessarily. The autoencoder only cares about the plane: any two directions that span it reconstruct equally well.
- Ours came out at right angles to each other, but turned 23.6° from the principal components, in no particular order. The plane is the same; the axes are not.

*Voiceover (recorded, F15, 30.4 s; cues s1 9.40; pause 5.41–9.40):*
> Your turn. So are its two hidden units the first two principal components? `<gap 4>` {s1} Not necessarily. The autoencoder only cares about the plane, since any two directions that span it reconstruct equally well. Ours came out at right angles to each other, but turned twenty three point six degrees from the principal components, and in no particular order. The plane is the same. The axes are not.

*Animation, slide S3-3 · Pause: the same axes?*
- Callback: S3.2's principal plane, now flat on the screen as a slate square with the gold axes *PC1* and *PC2*. On "two" (2.24 s) two cyan dots for the two hidden units; on "components" (4.56 s) the gold question card, *Are its two hidden units the first two principal components?*, and the countdown ring, still. **Gap (5.41–9.40 s): only the ring moves.**
- s1 (9.40 s): on "Not" (9.40 s) a green *not necessarily*. **The device: a pair of axes free to spin in a fixed plane.** On "any" (14.28 s) a cyan right-angled pair of axes appears at the centre and turns slowly round in the plane, while a small readout beside it stays at *reconstruction error 3.359*; on "well" (17.76 s) it is still turning and the readout still unchanged.
- On "right" (19.24 s) the pair settles at its computed angle with a right-angle mark between *AE 1* and *AE 2*; on "twenty" (21.48 s) a gold arc between *AE 1* and *PC1*, *23.6°*. On "order" (26.12 s) the labels *AE 1* and *AE 2* trade places.
- On "same" (27.96 s) the square's edge brightens, *same plane*; on "not" (29.80 s) the two pairs of axes, gold and cyan, sit apart, *different axes*.

**S3.4: Beyond linear**
- With nonlinear units and more layers, an autoencoder can follow curved structure that a plane can't.
- A denoising autoencoder gets a noisy input and must output the clean one, so it has to learn what's signal.
- A sparse autoencoder can have many hidden units, but only a few may be active for any one input.
- A network can learn a map directly: train it so the distances between its outputs match the distances between the inputs, as in Sammon mapping; the output is the map.

*Voiceover (recorded, F16, 32.2 s; cues s1 7.20 · s2 14.40 · s3 20.96):*
> With nonlinear units, and more layers, an autoencoder can follow curved structure that a plane can't. {s1} A denoising autoencoder gets a noisy input and must output the clean one, so it has to learn what's signal. {s2} A sparse autoencoder can have many hidden units, but only a few may be active for any one input. {s3} And a network can learn a map directly: train it so that the distances between its outputs match the distances between the inputs, as in Sammon mapping, and the output is the map.

*Animation, slide S3-4 · Beyond linear*
- Four cards in a row, each building on its own step. Card 1: on "nonlinear" (0.24 s) points lying on a curved sheet (illustration); on "curved" (4.48 s) a curved cyan surface fits along them, and on "plane" (5.88 s) a flat plane cuts through them and misses, struck through.
- s1 (7.20 s), card 2: **`noise-displacement`, the video's only one.** On "noisy" (9.20 s) a digit card (computed) at the card's input warps and frets, its pixels pushed about by a noise field (*illustration*); on "clean" (11.28 s) the clean digit appears at the output; on "signal" (13.56 s) the caption *learn what is signal*. The effect is off by 14.4 s.
- s2 (14.40 s), card 3: on "many" (16.24 s) a row of sixteen hidden units; on "few" (18.16 s) only two of them light; on "one" (19.68 s) a second input lights a different two.
- s3 (20.96 s), card 4: on "map" (22.16 s) a small cloud of points in three dimensions (illustration) flattens onto a sheet. On "distances" (24.68 s) three pairs of points are joined by dim lines, and on "match" (26.40 s) each line's length on the sheet comes to equal its length in the cloud. On "Sammon" (29.12 s) the label *Sammon mapping*; on "map" (31.60 s) *the output is the map*.

---

## S4. Word vectors (~3.5 min) *[§11.11, pp. 398–403, Fig. 11.16]*

**S4.1: Words as one-hot vectors**
- The simplest way to feed a word to a network: a one-hot vector, as long as the vocabulary (tens of thousands of entries), all zero except a one at the word's own position.
- Every two words differ in exactly two places: cat is exactly as far from dog as from seventeen. The encoding says nothing about meaning.
- What we want: short vectors where similar words are close.

*Voiceover (recorded, F17, 28.6 s; cues s1 13.84):*
> Now words. The simplest way to feed a word to a network is a one-hot vector: as long as the vocabulary, maybe tens of thousands of entries, all zero except a one in the word's own position. {s1} The trouble is that every two words differ in exactly two places. Cat is exactly as far from dog as from seventeen. The encoding says nothing about meaning. We'd like short vectors where similar words are close.

*Animation, slide S4-1 · Words as one-hot vectors*
- **The device: a dictionary's entry numbers.** On "word" (3.04 s) a dictionary column, alphabetical, *for example*, with *cat* among its entries. On "one-hot" (4.68 s) a row of cells unrolls from *cat*'s entry; on "vocabulary" (6.60 s) it stretches far past the screen's edge (shown with a break, *tens of thousands*); on "zero" (10.40 s) the cells read 0; on "one" (11.52 s) the single cell at *cat*'s entry number turns gold, *1*.
- s1 (13.84 s): rows for *dog* and *seventeen* unroll from their own entries. On "differ" (16.08 s) the *cat* and *dog* rows slide together and overlay; the two cells where they differ flash rose; on "places" (17.52 s) *exactly two places*.
- On "Cat" (18.64 s) the three words become the corners of an equilateral triangle with each side labelled `√2`; on "seventeen" (21.52 s) the *seventeen* corner brightens: the same distance.
- On "meaning" (24.40 s) the dictionary's neighbours of *cat* (*catalogue*, *catapult*, *for example*) light dimly: *neighbours in the list, not in meaning*. On "short" (25.76 s) a short vector of a few cyan numbers fades in, *wanted: close when similar*.

**S4.2: Predicting from context**
- A word is known by the company it keeps. The sentence *Protesters in Paris clash with the French police*: focus on *Paris*; the others are its context.
- Continuous bag of words: average the context words and predict the centre word (from *protesters*, *in*, *clash* and the rest, predict *Paris*).
- Skip-gram goes the other way: from *Paris*, predict each context word in turn. Each (centre word, context word) pair is one training example.

*Voiceover (recorded, F18, 35.8 s; cues s1 14.24 · s2 25.36):*
> The idea: a word is known by the company it keeps. Take a sentence: protesters in Paris clash with the French police. Focus on one word, Paris, and treat the others as its context. {s1} The continuous bag of words model averages the context words, and predicts the centre word: from protesters, in, clash and the rest, predict Paris. {s2} The skip-gram model goes the other way: from Paris, predict each context word in turn. Each pair of centre word and context word is one training example.

*Animation, slide S4-2 · Predicting from context*
- On "company" (2.64 s) the caption *a word is known by the company it keeps*. On "sentence" (4.84 s) the sentence lays out as word tiles.
- **The concordance line** (recurring element 3). On "Focus" (9.28 s) the tiles slide sideways until *Paris* sits in a fixed gold centre column, the rest in blue on both sides, as a concordance prints a word in its line; on "context" (13.04 s) a slate brace under the blue tiles, *context*.
- s1 (14.24 s), *continuous bag of words*: on "averages" (16.32 s) the seven context tiles slide down into one averaging box; on "predicts" (18.44 s) a violet arrow runs from the box up to the gold column. On "protesters" (20.40 s), "in" (21.60 s) and "clash" (22.16 s) those tiles flash as named; on "Paris" (24.24 s) the gold *Paris* lights.
- s2 (25.36 s), *skip-gram*: on "other" (26.80 s) the tiles leave the box and stand in a ring round *Paris*. **`starburst`, the video's only one:** on "Paris" (28.00 s) fourteen rays, alternating gold and ground, spread from *Paris*, so that each of the seven gold rays points at one context word; on "each" (29.20 s) the words light one by one along their rays, the last by "turn" (30.48 s).
- On "pair" (31.60 s) the rays fade and each becomes a small pair tile, *(Paris, protesters)* … *(Paris, police)*; on "example" (34.88 s) the caption *one training example each*.

**S4.3: Pause: how many pairs?**
- Now put *police* at the centre, and let the window cover the whole sentence. How many skip-gram training pairs?
- *Answer:* seven. *Police* paired with each of the other seven words: (police, protesters), (police, in), (police, Paris), and so on, down to (police, the).

*Voiceover (recorded, F19, 25.2 s; cues s1 12.59; pause 8.59–12.59):*
> Your turn. Now put police at the centre, and let the window cover the whole sentence. How many skip-gram training pairs does that give? `<gap 4>` {s1} Seven. Police, paired with each of the other seven words: police and protesters, police and in, police and Paris, and so on, down to police and the.

*Animation, slide S4-3 · Pause: how many pairs?*
- Callback: the concordance line. On "police" (1.60 s) the tiles slide until *police* sits in the gold centre column, the rest of the sentence all to its left; on "window" (3.44 s) a slate bracket spans the whole line. On "How" (5.84 s) the gold question card, *How many skip-gram training pairs?*, and the countdown ring, still. **Gap (8.59–12.59 s): only the ring moves.**
- s1 (12.59 s): on "Seven" (12.59 s) a green *7*. **The device: an index page of pairs.** A narrow index page opens under the line, headed *police*, with seven numbered lines.
- On "protesters" (17.87 s) line 1, *police · protesters*; on "in" (19.87 s) line 2, *police · in*; on "Paris" (21.59 s) line 3, *police · Paris*.
- On "so" (22.43 s) lines 4 to 6 fill together, *clash*, *with*, *French*; on "the" (24.79 s) line 7, *police · the*, and the page's count reads *7*.

**S4.4: The word network**
- The input is a one-hot word, d entries. The hidden layer has a few hundred units, and they are linear: no sigmoid. The output is a softmax over all d words.
- Since the input is one-hot, the hidden values are just one row of the first-layer weights. That row is the word's vector.
- Tricks that make it practical: very frequent words like *the* are skipped some of the time; nearer context words are sampled more often; negative sampling trains a handful of two-class problems, the true context word against a few random words (k ≈ 5–20 for small data sets, 2–5 for large ones).

*Voiceover (recorded, F20, 42.4 s; cues s1 13.68 · s2 21.68):*
> Here's the network. The input is a one-hot word, d entries. The hidden layer has a few hundred units, and they're linear: no sigmoid. The output is a softmax over all d words. {s1} Since the input is one-hot, the hidden values are just one row of the first-layer weights. That row is the word's vector. {s2} A few tricks make it practical. Very frequent words, like the, are skipped some of the time. Nearer context words are sampled more often than distant ones. And instead of a softmax over the entire vocabulary, negative sampling trains a handful of two-class problems: the true context word against a few random words.

*Animation, slide S4-4 · The word network*
- On "one-hot" (2.48 s) a tall blue input column with one gold cell, *d entries*. On "hundred" (6.48 s) a short cyan hidden column; on "linear" (7.76 s) each hidden unit's glyph is a straight line, and on "sigmoid" (8.72 s) a small sigmoid glyph beside it is struck through. On "softmax" (10.96 s) a tall violet output column, a thin probability bar on each word.
- s1 (13.68 s): **the device: looking a word up.** The first-layer weights redraw as a violet table, d rows by H columns, one row per word, like the pages of a dictionary. On "row" (17.20 s) the gold cell's row slides out of the table like an entry drawn from the page; on "vector" (20.64 s) it lands in the hidden column, *the hidden values are this row: the word's vector*.
- s2 (21.68 s): three small tiles under the network, one per trick, each built from the concordance line. On "frequent" (24.24 s) the line appears; on "skipped" (26.48 s) the *the* tile fades out and back in, *skipped some of the time*.
- On "Nearer" (28.16 s) the context tiles nearest the centre word grow taller than the distant ones, *sampled more often* (illustration).
- On "negative" (35.52 s) the true context word with a green *1*; on "random" (41.28 s) three random words (*for example*) with a rose *0* each, *two-class problems*, and the note *k ≈ 5–20 small data, 2–5 large*.

**S4.5: Why vectors come out similar**
- Two words that appear in the same contexts must predict the same neighbours, so training pushes their vectors to the same place.
- A small experiment: 400 made-up sentences about five cities and their languages, a skip-gram network with 8 hidden units, the word vectors drawn in two dimensions. The cities form one cluster, the language words another.
- A toy this small shows little more than that. Finer structure needs far more text.

*Voiceover (recorded, F21, 32.5 s; cues s1 11.68 · s2 27.04):*
> Why do similar words get similar vectors? Two words that appear in the same contexts have to predict the same neighbours, so training pushes their vectors to the same place. {s1} Here's a small experiment: four hundred made-up sentences about five cities and their languages, a skip-gram network with eight hidden units, and the word vectors drawn in two dimensions. The cities form one cluster, and the language words another. {s2} A toy this small shows little more than that. Finer structure needs far more text.

*Animation, slide S4-5 · Why vectors come out similar*
- Callback in form: two lines from the toy corpus in concordance style, *people in Paris speak French* above *people in London speak English*, with the city in the centre column. On "contexts" (4.96 s) the matching neighbours on both lines brighten together; on "pushes" (8.88 s) two cyan dots, *Paris* and *London*, slide toward each other (illustration).
- s1 (11.68 s): on "experiment" (12.32 s) the caption *400 made-up sentences · 50 words · skip-gram, window 3 · 8 hidden units · one simulation*. On "drawn" (21.36 s) the ten computed word positions appear: cities in blue, language words in gold.
- On "cities" (23.36 s) a dashed outline round the five cities; on "language" (25.28 s) round the five language words.
- s2 (27.04 s): **`lens-blur`, the video's only one, with the video's only camera push-in.** On "toy" (27.32 s) the camera pushes in on the language cluster and, as it closes in, the inside of the cluster goes out of focus: the labels too soft to read, *Italian* and *Spanish* one blur (they land almost on the same point). On "Finer" (30.08 s) a sharp caption over the blur, *finer structure needs far more text*. The blur holds to the scene's end.

**S4.6: Directions mean relations**
- In networks trained on billions of words, directions carry relations: `vec(French) − vec(Paris) + vec(London) ≈ vec(English)`, typically.
- The step from a capital to its language is roughly the same arrow every time.
- Nobody told the network what a capital or a language is: the relation came out of the contexts alone.

*Voiceover (recorded, F22, 25.2 s; cues s1 13.68):*
> In networks trained on billions of words, this goes further: directions carry relations. Take the vector for French, subtract Paris, and add London, and the nearest word vector is typically English. {s1} The step from a capital to its language is roughly the same arrow every time. Nobody told the network what a capital or a language is. The relation came out of the contexts alone.

*Animation, slide S4-6 · Directions mean relations*
- A slate tag, top-left, for the whole slide: *illustration: how large corpora behave, not computed*. On "billions" (1.36 s) the caption *networks trained on billions of words*. On "directions" (4.08 s) four points at illustrative places: *Paris* and *London* in blue, *French* and *English* in gold.
- On "French" (7.44 s) an arrow from the origin to *French*; on "subtract" (8.24 s) a second arrow, minus *Paris*, carries its head away; on "add" (9.52 s) a third, plus *London*. On "English" (12.64 s) the head lands beside *English*, ringed, *nearest*, and the formula writes in mono.
- s1 (13.68 s): **the device: a tracing carried from pair to pair.** On "step" (13.88 s) the arrow *Paris → French* is traced onto a clear sheet; on "same" (16.68 s) the sheet slides to *London* and its arrow lies along *London → English*; on "every" (17.36 s) it slides on over two more illustrative pairs, *Rome → Italian* and *Berlin → German*, lying along each.
- On "alone" (24.48 s) the caption *the relation came out of the contexts alone*.

**S4.7: A made-up task**
- The trick shared with the autoencoder: there are no labels, so the method makes some up: reproduce the input, or predict a word's neighbours.
- Nobody cares about those predictions. What we keep is the hidden layer: the representation the network had to build to make them.

*Voiceover (recorded, F23, 18.6 s; cues s1 10.40):*
> Notice the trick, shared with the autoencoder. There are no labels, so the method makes some up: reproduce the input, or predict a word's neighbours. {s1} Nobody cares about those predictions. What we keep is the hidden layer: the representation the network had to build in order to make them.

*Animation, slide S4-7 · A made-up task*
- Two small networks side by side: the autoencoder (from S3.1, with its two-cell code) and the word network (from S4.4). On "labels" (3.92 s) each has an empty label slot; on "up" (5.84 s) a hand-lettered tag fills each slot, *made up*. On "reproduce" (6.56 s) the autoencoder's target, its own input, lights; on "predict" (8.40 s) the word network's target, a neighbour word, lights.
- s1 (10.40 s): **the device: the returns trolley and the shelf.** On "predictions" (11.68 s) both output layers slide off their networks onto a library returns trolley, *not needed*.
- On "keep" (13.28 s) both hidden layers rise and are shelved as two slim volumes beside the title spine from S0.2 (callback, recurring element 4), *the code*, *the word vectors*.
- On "build" (16.88 s) the caption under the shelf, *the representation is what we keep*.

---

## S5. Outro (~0.4 min)

**S5.1: What the middle learns**
- More hidden units and longer training both add complexity; both are chosen on validation data.
- The hidden layer is a learned set of basis functions: a new space where the task gets easy.
- That space can be learned without labels, by reproducing the input or by predicting a word's neighbours. What the middle learns is a representation.

*Voiceover (recorded, F24, 23.5 s; cues s1 20.88):*
> So: more hidden units and longer training both add complexity, and both are chosen on validation data. The hidden layer is a learned set of basis functions: a new space where the task gets easy. And that space can be learned without labels, by reproducing the input, or by predicting a word's neighbours. {s1} What the middle learns is a representation.

*Animation, slide S5-1 · What the middle learns*
- The shelf (callback, recurring element 4), with the title spine and the two volumes of S4.7, and three new spines. On "complexity" (3.84 s) the first spine slides out and opens to a thumbnail of S1.4's two curves with the green dot at pass 600, *size and time: choose on validation*.
- On "basis" (10.04 s) the second, a thumbnail of S2.2's merged pair in hidden space, *a learned space where the task gets easy*.
- On "reproducing" (16.96 s) the third, a thumbnail of S4.5's two clusters, *learned without labels*.
- s1 (20.88 s): on "middle" (21.20 s) the three thumbnails slide back and the title spine from S0.2 comes forward; on "representation" (22.72 s) *What the Middle Learns* settles over the shelf with *a representation* beneath it. No series line.

---

## Appendix A: Facts and corrections

1. **Data scripts.** `src/data.py` (overtraining curves and fits, digits network, linear autoencoder), `src/w2v.py` (toy word vectors), `src/verify3.py` (the autoencoder axes against the principal components, and the eight digit restarts). Their output is the `DATA` block of `part3/storyboard/frames.js`; on screen every number is taken from there.
2. **Overtraining** (S0.1, S1.3–S1.5). Eight points with x uniform on [−0.5, 0.5] (seed 21), r = sin 6x plus noise of standard deviation 0.3 (seed 22); 300 validation points from the same generator (seeds 23, 24). Batch gradient descent with momentum 0.9, η = 0.5, weights from seed 100, 20,000 passes, sampled every 100. Two units: training 0.061, validation 0.229 (said "zero point two three"). Eight units: training 0.162 at pass 100 and 0.008 at the end; validation 0.373 and 0.400 at passes 100 and 200, lowest 0.208 at pass 600 (said "zero point two one"; training there 0.063), 2.966 at pass 20,000 (said "nearly three"). The eight-unit fit leaves the ±3 chart between points and is drawn with breaks there, not clipped.
3. **Momentum, not in the source.** The chapter outline's open decision: overtraining is shown with momentum so it appears within 20,000 passes on eight points; S1.4's caption says so.
4. **Training error is not "fixed"** (the source's caption to Fig. 11.12). As hidden units are added, training error falls; validation error is what turns up. S1.3 shows both numbers.
5. **Pause 1** (S1.2): `2 · (64 + 1) + 10 · (2 + 1) = 130 + 30 = 160`, also the `weights.n` of the digits data.
6. **Digits** (S2.3, S2.4). The 1,797-image, 8 × 8 handwritten-digits set (inputs scaled to [0, 1], then standardised on the training set); 1,200 to train, 597 held out (seed 41). 64–2–10 network, sigmoid hidden, softmax output, cross-entropy, minibatches of 32, η = 0.1, 3,000 passes. Seed 2: 74.4 % held out, 75.9 % on training. Over seeds 0–7: 62.1, 57.1, 74.4, 64.2, 70.0, 62.5, 63.7, 72.2 % (re-verified with `verify3.py`). The source reaches 80 % on the full set; the video quotes the computed numbers. 160 held-out images are shown (seed 9). The weight images are the two hidden units' 64 input weights, without bias.
7. **Exclusive or in hidden space** (S2.2). With threshold units `z₁ = s(x₁ − x₂ − 0.5)` and `z₂ = s(x₂ − x₁ − 0.5)`: (0,0) → (0,0), (1,1) → (0,0), (1,0) → (1,0), (0,1) → (0,1). Exact, and labelled *for example*.
8. **Linear autoencoder and PCA** (S3.1–S3.3). Training images centred; 64–2–64 with linear units, weights from N(0, 0.01²) (seed 51), learning rate 0.01, 6,000 full-batch steps. Mean reconstruction error per image 3.359, equal to PCA with two components (3.359). Principal angles between the decoder's column space and the top two eigenvectors: 0.037° and 1.815° (on screen 0.04° and 1.8°; said "a few hundredths of a degree, and under two degrees"). The two decoder columns are at right angles and turned 23.6° from the principal components (`verify3.py`). The result needs linear hidden units; the video says "linear units".
9. **Skip-gram direction** (S4.2). The source has skip-gram predict the centre word from each context word; in the original word2vec paper the centre word predicts each surrounding word. Windows are symmetric, so the set of pairs is the same either way. The video uses the original direction.
10. **Negative sampling** (S4.4). The source describes it as computing only 10–20 softmax outputs and assuming the rest are zero. In fact the softmax is replaced: each true (word, context) pair becomes a two-class problem with a sigmoid output, against k random "noise" words labelled 0; k = 5–20 for small corpora, 2–5 for large ones. The word network's hidden layer is linear, which is why a word's code is its row of input weights (the source's "equal to the H outgoing weights" holds only then).
11. **Toy word vectors** (S4.5). `w2v.py`: 400 sentences from 12 templates over five (city, country, adjective) triples (seed 0); vocabulary 50; window 3 each side; 9,618 pairs; 8 linear hidden units, full softmax, η = 0.05, 30 passes; the ten words' input vectors centred and projected on their top two principal directions. The cities and the language words separate cleanly; Italian (1.121, −0.207) and Spanish (1.122, −0.201) land on almost the same point, and the city-to-language offsets are not reliably parallel, so the analogy (S4.6) is an illustration of large-corpus behaviour.
12. **Drawn but not from the source** (each labelled on screen *illustration* or *for example*): the needle-eye thread and fresh-point hairlines (S0.1); the directory board (S0.2); the folding tables and breathing column (S1.1); the smooth handwritten 3 before pixelation (S1.2); the noise arrows (S1.3, computed, but the arrow form is ours); the playhead (S1.4); the working band, weight bars, bookmark and error profile with four dips (S1.5); the engraved powers and the four example sigmoids (S2.1); the hidden-unit weights for exclusive or (S2.2); the class outlines as shelf marks (S2.3); the transparency and the developing grain (S2.4); the bound volume, card stacks and pile of pages (S2.5); the slot (S3.1); the spinning pair of axes (S3.3); the curved sheet, the noise field, the sparse row and the 3-D cloud (S3.4); the dictionary column, *catalogue* and *catapult* (S4.1); the concordance layout, the ring and the rays (S4.2); the index page (S4.3); the sampling heights and the random words (S4.4); the two template sentences and the sliding dots (S4.5); the four points and the tracing (S4.6); the tags, trolley and shelf (S4.7, S5.1).
13. **Numbers that need computing at build time** (not stored in `DATA`): the 300 fresh points (S0.1; `data.py` seeds 23, 24); one or two held-out digit images and their unit-1 outputs, and the two units' random starting weights (S2.4; seed 2's initial `W`); one digit's linear-autoencoder reconstruction and its difference map (S3.1; the S3.2 network); the class outlines (S2.3; central 80 % of each class's `pts`). All come from the same scripts and seeds; nothing new is sampled.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `part3/tools/gen-narr.mjs` `SPOKEN` swaps XOR → "ex-or", VC → "V-C", MLP → "M-L-P", PCA → "P-C-A", CBOW → "see-bow" and Greek letters to their names; none of those tokens occurs in this part's narration, which was written in spoken form to begin with. Nothing here is to be re-recorded.

| Written on screen | Spoken (narration spelling) | Where |
|---|---|---|
| XOR | "exclusive or" | F09 |
| PCA | "principal component analysis" | F14, F15 |
| CBOW | "the continuous bag of words model" | F18 |
| φ | "phi" | F08 |
| `vₕ`, `wₕ` | "v h", "w h" | F08 |
| d, H, K | "d", "H", "K" | F03, F20 |
| `H(d + 1)`, `K(H + 1)` | "H times d plus one", "K times H plus one" | F03 |
| `N · H(d + K)` | "the number of examples, times H, times d plus K" | F03 |
| 64 | "sixty four" | F04, F10, F11, F14 |
| 8 × 8 | "eight-by-eight" | F10, F11 |
| 0.061, 0.229, 0.008 | "zero point zero six one", "zero point two three", "zero point zero zero eight" | F01, F05, F06 |
| 2.966 / 2.97 | "nearly three" | F01, F05, F06 |
| 3.359 | "three point three five nine" | F14 |
| 23.6° | "twenty three point six degrees" | F15 |
| 74 % | "seventy four percent" | F10 |
| skip-gram | "skip-gram" | F18, F19, F21 |
| Sammon mapping | "Sammon mapping" | F16 |

## Appendix C: Build plan

1. **Project.** Create `products/multilayer-perceptrons/part3/video/` from `products/verified-rust/kit/remotion` (its `package.json`, `src/` without `scenes/` and `verus.tsx`, `tools/`, `public/sfx`; `node_modules` cloned as the kit's `new-video.mjs` does). That script's paths point into `verified-rust`; run an adapted copy, or do its steps by hand. Swap the palette in `src/kit.tsx` for this series' (`part3/storyboard/draw.js` `P`): blue #6aa9ff, gold #ffbf5e, cyan #5fd3e0, violet #b39dff, rose #ff6b6b, green #5fd99a, slate #9aa3b5, ink #ebe7e0, dim #8b919c, ground #16181d; add the ten digit colours. Write a `motifs.tsx` for the recurring elements: the eight-point plot, the 64–2–10 network with its call-number label, the concordance line, the shelf, and the countdown ring.
2. **Audio.** Copy `part3/deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): per scene `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F24`; each scene lasts its audio plus a 0.3 s tail, about 0.6 s between voices, no end holds. Each animation step is keyed by a cue (`'s2'`) or a recorded time key (`'17.52s'`) for the word quoted in this outline; a helper `at('lowest')` that finds a word's start in the scene's `words` keeps scene code readable, with this outline's time as a check.
4. **Pauses.** F04, F15 and F19 have one 4.0 s gap each (at 11.08, 5.41 and 8.59 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration.
5. **Data.** A `src/data.json` from the `DATA` block of `part3/storyboard/frames.js`, plus the build-time numbers of Appendix A.13 from the same scripts and seeds. `data.py` reads the digits from an old scratchpad path (`…/dr/data/digits.csv.gz`); the set is the standard 1,797-image 8 × 8 digits (the same as scikit-learn's `load_digits`), so point it at a local copy.
6. **Heavy effects** (`@remotion/effects/<name>`, on our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`, on the one element they change, never the whole frame): `pixelate` (S1.2, `blockSize` ramped so the card ends as 8 × 8 blocks), `bevel-alpha` (S2.5, `edgeThickness`, `lightAngle`, `lightIntensity` ramped up and back), `noise-displacement` (S3.4, `center`/`radius` on the input card, `strength` and `seed`), `starburst` (S4.2, 14 `rays`, colours gold and ground, `origin` at *Paris*, a generated pattern: render it on its own layer masked behind the tiles), `lens-blur` (S4.5, `radius` ramped from 0 as the camera pushes in). **Effect parameters are unchecked;** test each on a full-size still before building its scene.
7. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`) checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, labels on every illustration, subscripts rendering as subscripts); then render `out/what-the-middle-learns.mp4` (1920×1080), about 12:43, with chapters and captions from `tools/meta.mjs`.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build notes (Remotion storyboard, 2026-12-09).** Build-time data come from `video/tools/data.py` (same code, seeds and inputs as `src/data.py` and `verify3.py`; it asserts the retrained digit templates and the 3.359 match `DATA`), written to `video/src/data.json`. Deviations from the slides above:
   - **Effects, as checked on full-size frames:** all five work as planned. `pixelate` samples each block's centre, so S1.2's plain 8 × 8 cells are sampled from the same smooth stroke at the same centres and cross-fade in at 5.0–5.4 s. `bevel-alpha` runs 9.76–14.1 s (the flattening starts on "related" and ends 0.4 s later). `starburst`: the shader starts ray 0 at −180° (y up) with gold on the even rays, so the seven context tiles sit on the gold rays' centre angles, on an ellipse round *Paris*; *Paris* moves down from the line to the ring's centre on "other". `lens-blur` blurs only the language cluster's points and labels; the cities and both dashed outlines stay sharp.
   - **S4.5:** the push-in is 1.5×, not closer, so the cluster and its outline stay inside the frame; the sharp caption sits at the top of the frame, not over the cluster, so the *Italian*/*Spanish* blur stays visible.
   - **S1.5:** the pass timeline runs 0–2,000 with a break to 20,000, so the bookmark at 600 is not crushed against 0.
   - **S2.3:** the class shelf marks (`§k`) sit in the plot's margin on the edge nearest each class's median; axis ticks are dropped for them (the axis labels say *0 to 1*).
   - **S2.4:** the two held-out digits on the transparency are computed: the held-out image unit 1 matches best (a 2, output 1.00) and the lowest-matching one of another class (a 4, 0.00).
   - **S3.3:** in the computed run it is hidden unit 2's axis that lies 23.6° from PC1 (unit 1's is 23.6° from PC2), so the label swap on "order" ends on the computed labelling.
   - **S4.4:** the three trick tiles use shortened windows of the concordance line (*in Paris clash with the*; *protesters in Paris clash with*) so they fit at 24 px; the negative-sampling pair is *Paris · clash* and the random words *banana*, *seven*, *violin* (for example).
   - **S0.1:** the rose hairlines go from the thread (clipped at the chart's ±2) to the fresh points under the stretches where the fit leaves ±1.3.
   - **S3.1:** the norm bars in *E = Σ‖x − x̂‖²* are drawn, because the mono font has no ‖ glyph.

## Appendix D: Decisions

- **Title.** *What the Middle Learns*, the old deck's title; the recorded voice says it at the start and ends on "What the middle learns is a representation."
- **Recorded lines that touch the rules,** left as recorded (the voiceover is fixed):
  - F16 (S3.4): "as in Sammon mapping" names a person through a method's name. Kept on screen as *Sammon mapping*, once, and nowhere else.
  - F04 (S1.2): "Remember this network: we'll see what its two hidden units learn." A forward reference, but inside this video (S2.3, S2.4), so it is kept and made visible by the call-number label.
  - F22 (S4.6): "In networks trained on billions of words … the nearest word vector is typically English." A claim about large corpora the video does not compute; the slide carries a standing *illustration* tag.
  - F06 (S1.4): "It falls too, at first": the computed validation error rises from 0.373 to 0.400 between passes 100 and 200 before falling to 0.208; the curve as a whole falls first, and the playhead shows the real curve.
  - None of the recorded lines mentions the book, a chapter, a section or another video.
- **On screen versus the old reveal.js deck:**
  - S1.4's error axis is now a log scale: on the old linear 0–3 axis the training curve (0.16 to 0.008) lay flat on the floor, while the voice says "it just keeps falling".
  - Hidden layers are cyan throughout (the old deck drew S1.1's hidden units violet); violet is kept for output units and wires.
  - S1.3's cards keep three decimals (0.061, 0.229, 0.008, 2.966); S0.1's cards round to the voice (0.23, 2.97).
  - The old S1.2 sketch and caption become the call-number label, which carries the network into S2.3 and S2.4.
  - New pictures: the needle-eye thread, the directory board, the folding tables, the pixelated digit, the noise arrows, the playhead, the working band and bookmark, the engraved powers, the translated points, the shelved digits, the transparency and developing grain, the bound volume, the slot, the settling sheets, the spinning axes, the dictionary entry numbers, the concordance line and rays, the index page, the dictionary lookup, the tracing, the returns trolley.
  - Kept from the old deck: the plots themselves (all computed), the 8 × 8 weight images in gold and blue (the voice names the colours), the bars of 3.359, the four variant cards, the toy word scatter.
- **Avoiding earlier devices.** S2.4's voice says "template"; the slide's device is the transparency and the developing grain, not template matching as a prototype comparison. S3.1's encoder and decoder are the subject, but the device is the squeeze through a slot, not a trip along a line. S1.5's random starts sit in dips as dots, not rolling marbles. Numbers appear; nothing counts up.
- **Starburst in S4.2.** The rays are a generated pattern; if a 14-ray starburst cannot be aligned with seven tiles on a ring, place the tiles on the rays' angles rather than the reverse.
- **Lens-blur and the push-in in S4.5** together are this video's only camera move. If the push-in reads as too much, keep the frame still and blur only the cluster's inside.

## Appendix E: Coverage

| Frame | Slide | Old beat (chapter outline, Part 3) | Source section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 3.1 Cold open: two fits | §11.8 (with the §11.7.1 regression example) | 382, 388–391 |
| F02 | S0.2 | 3.2 Title and road map | — | — |
| F03 | S1.1 | 3.3 Counting weights | §11.8 | 388 |
| F04 | S1.2 | 3.4 Pause 1 | §11.8 (digits from §11.9) | 388, 394 |
| F05 | S1.3 | 3.5 Too many units | §11.8, Fig. 11.12 | 388–390 |
| F06 | S1.4 | 3.6 Training too long | §11.8, Fig. 11.13 | 388–391 |
| F07 | S1.5 | 3.7 Why, and early stopping | §11.8 | 388–389, 391 |
| F08 | S2.1 | 3.8 Learned basis functions | §11.9 | 389, 391–392 |
| F09 | S2.2 | 3.9 Making similar inputs similar | §11.9 | 392–393 |
| F10 | S2.3 | 3.10 The digits in two hidden units | §11.9, Fig. 11.14 | 394 |
| F11 | S2.4 | 3.11 A hidden unit is a template | §11.9 | 393 |
| F12 | S2.5 | 3.12 Transfer and semisupervised learning | §11.9 | 393–394 |
| F13 | S3.1 | 3.13 The autoencoder | §11.10, Fig. 11.15 | 395 |
| F14 | S3.2 | 3.14 Linear autoencoder and the principal subspace | §11.10 | 395–396 |
| F15 | S3.3 | 3.15 Pause 2 | §11.10 | 396 |
| F16 | S3.4 | 3.16 Beyond linear | §11.10 | 397–398 |
| F17 | S4.1 | 3.17 Words as one-hot vectors | §11.11 | 398–399 |
| F18 | S4.2 | 3.18 CBOW and skip-gram | §11.11 | 399–400 |
| F19 | S4.3 | 3.19 Pause 3 | §11.11 | 399–400 |
| F20 | S4.4 | 3.20 The network | §11.11 | 400–401 |
| F21 | S4.5 | 3.21 Why codes come out similar | §11.11 | 401–402 |
| F22 | S4.6 | 3.22 Directions mean relations | §11.11, Fig. 11.16 | 402–403 |
| F23 | S4.7 | 3.23 A supervised task for an unsupervised goal | §11.10–11.11 | 395, 402–403 |
| F24 | S5.1 | 3.24 Outro | — | — |

Not used, as in the old deck: the source's Optdigits figure itself (replaced by the computed 1,797-image run), weight decay and the other complexity remedies named only in passing, and the §11.12 Notes.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (eight-point plot, 64–2–10 network with call-number label, concordance line, shelf, countdown ring) and named callbacks are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the overfit drawn as a thread through the eye of every point; fresh points show its misses as hairlines | — |
| S0-2 | the title as gilt lettering on a spine; a library directory board, four aisle signs lighting | — |
| S1-1 | wires folding flat into weight tables; the hidden column breathing 2 → 8 → 2 | — |
| S1-2 | a smooth digit becoming 64 pixels; the call-number label put on the network | `pixelate` |
| S1-3 | the noise as arrows from the true curve; the overfit riding their tips | — |
| S1-4 | a playhead writing the training and validation curves; a band of learned noise | — |
| S1-5 | a sigmoid's working band widening as weights grow; a bookmark at pass 600 | — |
| S2-1 | engraved fixed powers against learned sigmoids that slide and steepen | — |
| S2-2 | the four points carried into a new square, two landing on one spot | — |
| S2-3 | held-out digits shelved in hidden space; class outlines as shelf marks; restart dots | — |
| S2-4 | a digit on a transparency over the weight image; templates developing from grain | — |
| S2-5 | the hidden layer bound into a volume, lifted out and lent to a related task | `bevel-alpha` |
| S3-1 | the image squeezed through a two-cell slot and poured back out | — |
| S3-2 | two separately reached results laid on each other: bars, then two sheets in 3D | — |
| S3-3 | a pair of axes spinning freely in a fixed plane, the error readout unchanged | — |
| S3-4 | four variant cards: a curved sheet, a corrupted input, a sparse row, a flattening cloud | `noise-displacement` |
| S4-1 | a dictionary's entry numbers as one-hot rows; the equilateral triangle of √2 | — |
| S4-2 | the concordance line; context averaged into a box; rays from the centre word | `starburst` |
| S4-3 | an index page of pairs filling line by line | — |
| S4-4 | a word's row drawn out of the weight table like a dictionary entry | — |
| S4-5 | the toy word map; the camera closing in on a cluster that is out of focus inside | `lens-blur` |
| S4-6 | a tracing of one arrow carried from pair to pair | — |
| S4-7 | outputs to the returns trolley, hidden layers shelved | — |
| S5-1 | three spines pulled from the shelf, each opening to a thumbnail (callbacks) | — |
