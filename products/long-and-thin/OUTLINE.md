# Long and Thin
### Deep learning in two parts: training deep networks (Part 1, *Long and Thin*), and the architectures built for the shape of the data (Part 2, *Built for the Data*)
*An explainer for Chapter 12, "Deep Learning", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 411–470, with content on pp. 411–464 (`material/intro-ML.pdf`). The text layer drops every equation, so equations 12.1–12.38 and Figures 12.1–12.13 were read from the page images. Every number below was checked by script (`scratchpad/ml12/check.py`, Appendix A).*

Two rendered videos with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **Why two parts.** The source covers about 60 pages, nearly twice the 35 of the recent single videos. Split, each part runs about 15 minutes:
  - **Part 1** covers why depth helps and how to train it: ReLU, initialization, backpropagation through many layers, momentum, adaptive learning rates, batch normalization, and regularization.
  - **Part 2** covers the architectures: convolutional networks, structure search, skip and gated connections, sequence models and GANs.
- **Each part is standalone.** Part 2 opens with a one-slide refresher (a deep network is layers of weighted sums and nonlinearities, trained end to end by backpropagating errors). It never says "in the last video". Neither part assumes *Draw the Line* or any other video. Where a part needs an idea from elsewhere (a perceptron, a sigmoid, an autoencoder, gradient descent, cross-validation), it says it again in a sentence.
- **Neither part points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 12.5", "Figure 12.6", "Equation 12.30", "Exercise 4" or "the appendix". Section tags like *[§12.5]* are production notes only.
- **Forward and backward references are dropped.** The source points back ("chapter 6", "chapter 10", "chapter 11", "section 11.9–11.11", "section 10.2", "chapter 5, 7, 8") and ahead ("chapter 13", "chapter 14", "chapter 17", "chapter 18", "chapter 19"). The videos say none of it and never promise a sequel.
- **Symbols are spoken as words.** The narration says "the learning rate", "the decay", "the forget gate", "the generator", not "eta", "alpha", "f sub h" or "G of z". Symbols stay on screen. "ReLU", "LSTM", "GRU", "GAN", "Adam" and "AlexNet" are spoken as names (Appendix B).
- **Short gaps between scenes:** about 0.6 s, no end holds. Each part has **three pause-and-try beats**, each with the 4-second countdown ring:
  - Part 1: P1-S2.4, P1-S3.2 and P1-S4.4;
  - Part 2: P2-S1.3, P2-S3.4 and P2-S4.2.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide P1-2-1 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: where the gradient fades, which units drop out, what the filter sees, what the gate keeps. None is decoration.
  - No device is used twice in a video, and none of this series' earlier signature devices is reused. The exceptions are the recurring elements below.
    - The convolution filter stepping across the image (P2-1-1, P2-1-3) is the operation itself, not *Ask the Neighbours*' sliding window, which was a running mean.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, it moves only while the narration is on it, and nothing moves during a countdown.
  - **A variety of heavy effects**, each used once per video and for one meaning, after the guide's rule (2026-12-09). The two parts share none. All are among the least used in the ledger (two or three earlier videos each).
    - **Part 1:**
      - `linearProgressivePixelate` (P1-0-1, detail traded for abstraction going up the layers);
      - `whiteNoise` (P1-1-3, the gradient buried in noise by the early layers);
      - `grayscale` (P1-2-1, a dead ReLU unit);
      - `blur` (P1-3-1, momentum averaging away the zigzag);
      - `shadowsHighlights` (P1-3-4, batch norm using the whole range);
      - `skew` (P1-4-1, sheared virtual examples);
      - `pixelDissolve` (P1-4-3, units dropped out).
    - **Part 2:**
      - `turbulentDisplace` (P2-0-1, pixel arrangement means nothing to a fully connected layer);
      - `outline` (P2-1-2, an edge filter's feature map);
      - `pixelate` (P2-1-4, pooling);
      - `lightTrail` (P2-2-2, the shortcut path);
      - `rings` (P2-3-2, the error fading step by step back in time);
      - `noise` (P2-4-1, the generator's random input);
      - `mirror` (P2-4-3, mode collapse);
      - `speckle` (P2-5-1, an adversarial perturbation).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`), with every count, curve, map and number computed.
  - **Devices already used in this series, and so ruled out:**
    - from the first two videos: conveyors, glow, CSS 3D, path morphs, motion blur, magnify, region blur, chromatic aberration, typewriters, rack focus, count-ups, pies, freezes, trails, camera pans and push-ins, card flips, thermal vision, venetian blinds, contour lines, shine, dartboards, carousels, padlocks and stamps;
    - from *Two Thirds Sure*: the spinning coin, the signpost, progressive pixelation, the machine with pipes, the liquid cylinder, coin stacks, redaction bars, the tug-of-war, the people grid, stacked hills, the fisheye, pendulum tags, falling blocks, scissors, risk lines with a pin, scanlines, the page turn, crystal growth, the glyph rotation, the narrowing bracket, the ruler, the lattice, the ratchet, the factor split and halftone;
    - from *Measured in Ellipses*: the compass, the folding rule, dealt cards, the see-saw, deviation rectangles, the crease fold, the balloon, the dial, the weather vane, callipers, torn edges, the concertina, stitched patches, the lifted blank, the warped grid, faders, snapshots, numbered rings, long shadows, the prototype burst, the pen plotter, the dragged point, taut strings, the rubber band, the eraser, the spirit level, templates, magnets, the bowing ladder, split panes, the blending triangle, the lighthouse sweep, the pinwheel, the burlap sack, radio buttons, tally marks, residual squares, drawers, sprouting columns, lift and drop, the clamp and the scatter-plot matrix;
    - from *Two Ways to Write a Seven*: the pen on paper, the constellation, waveforms, weight stems, the colour drain, the colour plane, the encoder and decoder, leashes, the abacus, rolling marbles, masks and gears, the fading soft-label bar, dot size as weight, the hardening chips, spines, flags, membership bars, lassos, the round trip, spreading liquid, the heat table, the taxi grid, the dendrogram knife, chain links, the knob and the elbow plot;
    - from *Ask the Neighbours*: the street map, lit windows, the lens bulge, the tiled wall, the reading head, the rise-over-run triangle, lowering lids, stacked boxes, snow drifts, the reaching interval, the isometric bins, the contrast fade, ballot boxes, Voronoi hatching, keyed-out points, the gate, the arcs on a number line, distance rays, the reshaping ellipse, sliding projections, attribute chips, similarity bars, icon rows, the exposure blowout, reach circles, the ratio gauge, rain, the sliding window, the bell under the query, the tilting plank, the live-recomputed curve, the blur strip, the curvature comb, error curves on a log axis and pinned tags;
    - from *Draw the Line*: the cloudy density texture, agenda ticks on a line, the two routes, the waterfall, the linear ramp, the handshake polygon, lifting points onto a parabola, footsteps on a contour map, the tone-curve strip, surprise bars, the ledger, the white-balanced scatter, the levels-hardened strip, tipping softmax bars, the posterior colour map, tinted label washes, rating widgets, the search results list and the halftone score field.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.16 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | Each part ~20 min of beats (Part 1: 6 sections, 18 beats; Part 2: 6 sections, 19 beats). At the pace of recent videos, each narrates to about 14–16 min (*Draw the Line* planned ~22 and ran 14:16 of speech). Appendix D lists cuts. |
| **Assumed audience** | Someone who knows what a classifier and a regression do, what a weighted sum and a probability are, and roughly what a neural network is: layers of weighted sums passed through a nonlinearity. The sigmoid, gradient descent, overfitting and cross-validation are each explained again in a sentence when they appear. No calculus beyond "the slope tells you which way is downhill" and "slopes multiply along a chain". |
| **Thesis, Part 1** | A network with many narrow layers can learn features of increasing abstraction (pixels, edges, corners, digits) with fewer parameters than one wide layer, and it can be trained end to end from raw input to final output. Depth makes training hard: slopes multiply backward through many layers and vanish or explode. The remedies are practical: **ReLU** units that don't saturate, careful **initialization**, **momentum** and **adaptive learning rates** (Adam), and **batch normalization**. Big networks need **regularization**: **hints** about the task, **weight decay** pulling weights to zero, and **dropout**, which trains a random smaller network at each step. |
| **Thesis, Part 2** | Build what you know about the data into the network. Images have local structure, so **convolutional layers** look at small patches and share one filter across all positions: far fewer parameters, the same feature found anywhere. **Pooling** and **stride** shrink the image while channels grow, and fully connected layers then read off the answer. LeNet-5 read cheques, and AlexNet showed that it scales. Structure itself can be searched. **Skip connections** and **gates** give errors a short path back. Sequences need memory: **recurrent networks** unfolded in time, and **LSTM** and **GRU** units whose gates decide what to keep. A **GAN** pits a generator against a discriminator to learn to make new examples. |
| **One-line answers** | Part 1: *Stack narrow layers, keep the slopes alive, and rein the network in.* Part 2: *Shape the network like the data: patches for images, memory for sequences, a critic for generators.* |

**Terminology (say each once, when it first appears):**
- **Part 1:**
  - **Deep network:** a multilayer perceptron with many hidden layers. **Long and thin / short and fat:** many narrow layers / one wide layer.
  - **End-to-end training:** learning all layers together from input–output pairs, so the intermediate representation is learned too. **Encoder / decoder:** the part that maps the input to an abstract code / the part that maps the code to the output.
  - **Vanishing / exploding gradients:** backpropagated errors shrinking or growing as they are multiplied through many layers.
  - **ReLU (rectified linear unit):** `max(0, a)`. **Leaky ReLU:** a small slope (0.01) below zero.
  - **Fan-in / fan-out:** the units feeding into a unit / the units it feeds.
  - **Momentum:** stepping by a running average of past gradients.
  - **Adaptive learning rate:** a step size that changes with progress; per-weight versions **AdaGrad**, **RMSProp** and **Adam**.
  - **Batch normalization:** z-normalizing each hidden unit's weighted sum over a minibatch, then learning a scale and a shift.
  - **Covariate shift:** the distribution a layer sees changing under it.
  - **Hint:** a known property of the target function, such as invariance to translation. **Virtual examples:** transformed copies added to the training set.
  - **Weight decay (L2 regularization) / L1 regularization:** penalties pulling weights toward zero / to exactly zero. **Soft weight sharing:** a mixture-of-Gaussians prior on weights.
  - **Dropout / dropconnect:** randomly removing units / connections during training.
- **Part 2:**
  - **Convolution filter (kernel), receptive field, feature map, channel:** a small shared weight pattern, the patch it looks at, its output over all positions, one such output.
  - **Weight sharing:** one set of weights used at many positions. **Padding / stride / pooling:** adding border pixels / skipping positions / taking the max or average of a small patch.
  - **1×1 convolution:** mixing channels without mixing pixels.
  - **Fully connected layer:** every unit sees every unit below. **Flatten:** turning a stack of maps into one vector.
  - **Transfer learning:** reusing early layers trained on another task. **Stacked autoencoders:** pretraining one layer at a time. **Deconvolution (transposed convolution):** upsampling with convolutions.
  - **Channel concatenation (inception):** stacking the outputs of different filter sizes. **Multimodal network:** separate columns per input type, fused higher up.
  - **Constructive methods:** **dynamic node creation**, **cascade correlation**. **AutoML**, **population-based training**, **architecture search**.
  - **Skip connection / residual network:** a shortcut past layers. **Gating unit / highway network:** a learned weight on the shortcut.
  - **Sequence recognition / reproduction / association.** **Time-delay network.** **Recurrent network.** **Backpropagation through time.**
  - **LSTM:** a recurrent unit with input, forget and output gates and an internal state. **GRU:** a simpler gated unit with reset and update gates.
  - **GAN:** a generator and a discriminator trained against each other. **Wasserstein loss.** **Mode collapse.**
  - **Adversarial examples:** tiny input changes that flip the output.

### Notation on screen
- **Units:** `z = f(Σ w·z_prev + w₀)`; `ReLU(a) = max(0, a)`; `leaky ReLU: a if a > 0, else 0.01a`.
- **Backprop, any layer:** forward, a weighted sum over the fan-in; backward, `e = Σ (errors above × weights)` over the fan-out; `Δw = η · e · f′ · input`.
- **Momentum:** `sᵗ = α sᵗ⁻¹ + (1 − α) ∂E/∂w`, `Δw = −η sᵗ` (α ≈ 0.9).
- **RMSProp:** `rᵗ = ρ rᵗ⁻¹ + (1 − ρ)(∂E/∂w)²`, `Δw = −η (∂E/∂w) / √r`. **Adam:** both, with bias correction `s / (1 − αᵗ)`, `r / (1 − ρᵗ)`.
- **Batch norm:** `ã = (a − m) / s`, then `â = γ ã + β` (γ scales, β shifts).
- **Weight decay:** `E′ = E + (λ/2) Σ w²`; `Δw = −η ∂E/∂w − λ w`.
- **Dropout:** keep with probability `1 − p`, divide the kept activations by `1 − p`.
- **Convolution:** output size `n − k + 1` unpadded; `(k − 1)/2` pixels of padding on each side keep `n`.
- **Recurrent unit:** `zᵗ = f(w·xᵗ + r·zᵗ⁻¹)`.
- **LSTM:** `cᵗ = tanh(w_c·x̃)`, `sᵗ = f·sᵗ⁻¹ + i·cᵗ`, `zᵗ = o·tanh(sᵗ)`; each gate is a sigmoid of `x̃ = [xᵗ, zᵗ⁻¹]`. **GRU:** `zᵗ = (1 − i)·zᵗ⁻¹ + i·cᵗ`, with a reset gate inside `c`.
- **GAN:** `Σ log D(x) + Σ log(1 − D(G(z)))`, maximized by D and minimized by G.
- **No combining marks in mono:** write `a~`, `a^`; in narration, "normalized" and "rescaled". Fractions as `1/2`; arrows `→` and `⇒`, never `⟹`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas and numbers.
- **Colours for both parts:**
  - **Slate:** layers and connections.
  - **Gold:** what is being learned: weights, filters.
  - **Teal:** the forward pass, activations.
  - **Rose:** the backward pass, errors, and what goes wrong (vanishing, overfitting).
  - **Violet:** gates and probabilities.
  - **Amber / green:** classes, or real against fake.

### Recurring elements
- **Part 1:**
  1. **The layer stack.** The long, thin network with its abstraction thumbnails (P1-0-1, P1-0-2, P1-5-1).
  2. **The teal/rose passes.** Forward in teal, backward in rose, everywhere.
  3. **The countdown ring.** Violet, 4 s, top-right, on the three pauses.
- **Part 2:**
  1. **The 8.** One 100 × 100 handwritten 8 (*illustration*) used for the fully connected jumble (P2-0-1), the windows and filters (P2-1-1, P2-1-2), pooling (P2-1-4) and the adversarial example (P2-5-1).
  2. **The state track.** The recurrent and LSTM units drawn on one horizontal track (P2-3-2 to P2-3-5).
  3. **The countdown ring.** As in Part 1.

### Running examples (from the source unless marked)
- **Part 1:**
  - **Pixels to digit** (source's example): edges → corners and arcs → parts → a digit (P1-S0, P1-S1).
  - **Translation, captions, a game player** (source): encoder–decoder trained end to end, and the compiler analogy (P1-S1.2).
  - **Ten sigmoid layers** (computed): the slope is at most 0.25 per layer, so at most 0.25¹⁰ ≈ one millionth survives (pause 1).
  - **A zigzag** (computed): gradients alternating +1, −1 against a steady +1, with momentum 0.9 (pause 2).
  - **Age and salary scales; a face lit differently** (source): input normalization and covariate shift (P1-S3.4).
  - **Rotated, shifted, scaled digits; "b" and "q"** (source): invariance hints (P1-S4.1).
  - **Background pixels that happen to match a class** (source): why dropout helps (P1-S4.3).
  - **Eight units, a quarter dropped** (computed): pause 3.
- **Part 2:**
  - **A 100 × 100 image** (source, corrected): a 3 × 3 filter, padding, 10 parameters against 100,000 connections (pause 4).
  - **LeNet-5** (source, checked): cheque-reading digits; 122,304 connections and 156 parameters in its first layer (P2-S1.5).
  - **AlexNet** (source): 60 million parameters, 1.2 million images, 1,000 classes; 37.5 % top-1 and 17.0 % top-5 error (P2-S1.5).
  - **Lip video alongside speech** (source): a multimodal network (P2-S1.6).
  - **A recurrent weight of 0.5 over 20 steps** (computed): 0.5²⁰ ≈ one millionth; 1.5²⁰ ≈ 3,300 (P2-S3.2).
  - **"The man / woman who entered the house was in his / her thirties"** (source): a long-range dependency (P2-S3.3).
  - **Faces** (source): a GAN generator learning to make new faces (P2-S4).

### Pause beats (4 s countdown ring each)
**Part 1:**
1. **P1-S2.4, how much survives?** A sigmoid's slope is never more than 0.25. An error is backpropagated through ten sigmoid layers. At most, what fraction of it survives? *(0.25¹⁰, about one millionth. The gradient vanishes, which is why ReLU, whose slope is 1 for positive inputs, helps.)*
2. **P1-S3.2, the zigzag.** With momentum 0.9 (keep nine tenths of the running average, add one tenth of the new gradient), the gradient goes +1, −1, +1, −1. Roughly how big is the running average after four steps, compared with four steps of a steady +1? *(About −0.02, nearly nothing, against 0.34 for the steady gradient. Momentum cancels the zigzag and keeps the consistent direction.)*
3. **P1-S4.4, make up the difference.** A layer has eight units, each outputting 1. Dropout removes a quarter of them. What should the remaining outputs be divided by so that the next layer still sees about the same total? *(By 0.75, the keep probability. Six units remain, and 6 / 0.75 = 8. At test time nothing is dropped and nothing is divided.)*

**Part 2:**

4. **P2-S1.3, size and count.** A 100 × 100 image goes through a 3 × 3 filter with no padding. How big is the output, and how many free parameters does the filter have? *(98 × 98: the filter fits 98 positions across and 98 down. Ten parameters: nine weights and a bias, shared by every position. One pixel of padding on each side keeps it 100 × 100.)*
5. **P2-S3.4, the copying gate.** In an LSTM unit, the forget gate is 1 and the input gate is 0. What happens to the unit's internal state? *(It is copied unchanged to the next step: nothing is forgotten and nothing new is added. That is how an LSTM can carry "man" or "woman" across a long sentence, like a skip connection through time.)*
6. **P2-S4.2, push and pull.** The discriminator outputs 0.9 for a real face and 0.2 for a fake one. Which way does the discriminator want the 0.2 to move, and which way does the generator? *(The discriminator wants it down toward 0, to call the fake a fake. The generator wants it up toward 1, to fool the discriminator. Training alternates the two.)*

---

# Part 1 · Long and Thin

## P1-S0. Cold open (~0.8 min) *[§12.1, paragraphs 2–3]*

**P1-S0.1: Long and thin**
- One hidden layer can, in principle, approximate any function, but it may need an enormous number of units.
- It has long been known that a long, thin network does better: fewer parameters, and better generalization than a short, fat one.
- Each layer builds on the one below: from pixels to edges, from edges to corners and arcs, from those to parts, and finally to a digit. Features of increasing abstraction, learned rather than designed.


*Animation, slide P1-0-1 · Long and thin*
- **Short and fat** (left, *illustration*): one hidden layer drawn as a very tall column of small slate circles between the input and the output, with a dense fan of connections. A label counts its weights.
- **Long and thin** (right): the same input and output, with five narrow layers between them. Its weight count, computed for the sizes drawn, is smaller.
- **Abstraction** (recurring element 1, the layer stack): under the long, thin network, a handwritten 7 (drawn as a pixel grid) sits at the input. Above each layer, a thumbnail shows what that layer responds to: short edge strokes, then corners and arcs, then a whole stroke, then the 7.
- `linearProgressivePixelate`, Part 1's only graded pixelation, runs across the row of thumbnails: sharp pixels at the input, coarser and more abstract going up. *Less detail, more meaning.*
**P1-S0.2: What's ahead**
- Why depth helps, and what it costs; units that keep learning; backpropagation through many layers; faster training; and keeping a big network from memorizing.


*Animation, slide P1-0-2 · What's ahead*
- The layer stack from P1-0-1 tilts into a vertical tower of five layers. As each topic is named, one layer lights teal and its label sets beside it:
  - *why depth*;
  - *units that keep learning*;
  - *backprop through many layers*;
  - *faster training*;
  - *keeping it from memorizing*.
- The title sets above the tower: *Long and Thin*.
## P1-S1. Why deep (~2.6 min) *[§12.1]*

**P1-S1.1: Learned features**
- A linear model needs good features. Hand-designed basis functions require knowing what's good; unsupervised methods such as principal components learn features, but without the labels.
- A multilayer perceptron learns its features in its hidden layer, together with the output, using the labels. Deep learning stacks many such layers and learns levels of increasing abstraction, with as little human design as possible.


*Animation, slide P1-1-1 · Learned features*
- **Three ways to get features**, as three cards side by side:
  - *by hand*: a pen icon writing `x₁², x₁x₂, …`;
  - *unsupervised*: a cloud squashed onto its main axis, captioned *no labels*;
  - *learned with the labels*: a small network whose hidden layer is highlighted gold.
- The third card grows and stacks more hidden layers on top of itself, each a slightly narrower gold band. The caption reads *levels of abstraction, learned together*.
**P1-S1.2: End to end**
- Many tasks split into an encoder and a decoder. In translation, the encoder reads an English sentence into a language-independent code, and the decoder writes French from it. In captioning, a network encodes an image and another writes the sentence. A game player encodes the screen and decides the move.
- A compiler works the same way: a front end to an intermediate form, and a back end to machine code. But here, nobody designs the intermediate form. Given input–output pairs, training end to end learns the whole chain, including the representation in the middle.


*Animation, slide P1-1-2 · End to end*
- **One shape, three tasks:** an encoder trapezoid narrowing into a small code block, then a decoder trapezoid widening out. The ends swap three times:
  - English words in, French words out;
  - an image in, a caption out;
  - a game screen in, a joystick arrow out.
- **The compiler analogy:** the code block is labelled *intermediate form*. A small card beside it reads *front end · intermediate · back end*.
- On *nobody designs the intermediate form*, the code block's label changes to *learned*. A teal arrow runs once through the whole chain, from input to output: *trained end to end*.
**P1-S1.3: The price**
- A deep network needs more memory and computation; graphics processors made that affordable.
- It's also harder to train. The error surface is more complicated, and backpropagating to early layers multiplies the slopes of every layer after them, so the gradient can vanish or explode.
- Early deep networks were trained one layer at a time, each as an autoencoder that learns to reconstruct its input, often from unlabelled data, and then fine-tuned together. Today, with more data and computing, whole networks are trained end to end, though pretrained layers can still be transferred from a related task.


*Animation, slide P1-1-3 · The price*
- **Cost:** a small GPU chip icon with a cost tag that drops: *cheaper every year*.
- **The fading gradient:** a horizontal stack of ten layers. A rose error pulse starts at the output on the right and travels left, through each layer in turn. `whiteNoise`, Part 1's only static, rises layer by layer as it goes: by the first layers the pulse is buried in noise. The caption reads *vanishing gradient*.
- **The old fix:** three small autoencoders (each an hourglass) train one after another, with a check mark each, then snap together into one stack. The caption reads *layer by layer, then fine-tuned*. A chip reads *today: end to end, with transfer*.
## P1-S2. Training many layers (~3.2 min) *[§12.2, eqs. 12.1–12.6, Fig. 12.1]*

**P1-S2.1: ReLU**
- Sigmoid and tanh units saturate: for large inputs their slope is almost zero, and learning stalls. The **rectified linear unit** passes positive sums through unchanged and outputs zero otherwise.
- It doesn't saturate on the positive side, and for any input many units are exactly zero: a sparse representation, faster to train and easier to read.
- Its weakness: a unit whose sum goes negative gets zero slope and stops learning. **Leaky ReLU** keeps a small slope, such as 0.01, below zero.


*Animation, slide P1-2-1 · ReLU*
- **Three activation curves** on one set of axes: sigmoid, tanh and ReLU. Their flat ends are shaded rose and labelled *saturated: slope ≈ 0*. The ReLU's positive side is shaded teal: *slope 1*.
- **Sparsity:** a layer of 12 ReLU units for one input, each showing its output. About half read exactly 0 and dim.
- **Dead units:** on *stops learning*, one unit whose sum has gone negative turns grey through `grayscale`, Part 1's only desaturation. It stays grey as the training-step counter ticks on.
- **Leaky ReLU:** the ReLU curve gains a slight downward slope below zero, labelled `0.01`, and the grey unit regains its colour.
**P1-S2.2: Initialization**
- Start where the slopes are alive. Small random weights work for tens of inputs; with thousands feeding a unit, the range must shrink in proportion.
- For sigmoid and tanh, keep the sums near zero, well inside minus five to five. For ReLU, keep them positive, for example with a small positive bias.


*Animation, slide P1-2-2 · Initialization*
- **The sigmoid's live zone:** a sigmoid curve with the band from −5 to 5 shaded teal. Starting sums (small dots) land inside it.
- **Fan-in matters:** a unit with 10 inputs and one with 1,000. The same initial weight range makes the second unit's sum histogram spread far beyond the band. With the range scaled down by the fan-in, it falls back inside. The histograms are computed.
- **ReLU:** a unit with a small positive bias shows its starting sum just right of zero, on the live side.
**P1-S2.3: Backpropagation, any depth**
- Forward: each unit takes a weighted sum over the units feeding it, its fan-in, and applies its activation.
- Backward: each unit's error is a weighted sum of the errors of the units it feeds, its fan-out.
- Each weight then changes by the learning rate, times the error at its unit, times the activation's slope, times the input along that weight. Forward layer by layer, then backward layer by layer; layers that aren't fully connected just sum over fewer units.


*Animation, slide P1-2-3 · Backpropagation, any depth*
- **A deep network drawn left to right:** four layers. The forward pass lights teal, one layer at a time, left to right; each unit shows a small Σ over its fan-in (the incoming lines highlight).
- **The backward pass** lights rose, right to left. Each unit's error is a small Σ over its fan-out (the outgoing lines highlight).
- **One weight's update:** a single connection is ringed gold. Four factors set beside it and multiply: `η · e · f′ · input`.
**P1-S2.4: Pause: how much survives?**
- *Pause beat 1.* A sigmoid's slope is never more than a quarter. An error is backpropagated through ten sigmoid layers. At most, what fraction survives?
- *After the pause:* a quarter to the tenth power, about one millionth. That's the vanishing gradient. A ReLU's slope is one for positive inputs, so the error can pass through.


*Animation, slide P1-2-4 · Pause: how much survives?*
- **During the countdown:** ten sigmoid layers in a row, with the error entering at the output. A small curve over each layer has its maximum slope marked `0.25`. The question sets: *at most, what fraction survives ten layers?* The ring (recurring element 5) runs, and nothing else moves.
- **Answer:** the error bar shrinks as it passes each layer: 1, 0.25, 0.0625, …. The final value reads `0.25¹⁰ ≈ 0.000001`. A ReLU version of the row passes the bar through at full height.
## P1-S3. Faster convergence (~3.3 min) *[§12.3, eqs. 12.7–12.14]*

**P1-S3.1: Momentum**
- Plain gradient descent is simple and local, but slow; second-order methods cost too much for millions of weights.
- With **momentum**, each weight steps by a running average of its recent gradients rather than the latest one alone: keep nine tenths of the average, and add one tenth of the new gradient. Oscillations cancel, and the trajectory smooths out, especially with small minibatches. The price is one extra number stored per weight.


*Animation, slide P1-3-1 · Momentum*
- **A narrow valley** (contour ellipses, long and thin) with plain gradient-descent steps zigzagging across it: a rose trail.
- On *momentum*, the same start runs again with momentum. Its steps are drawn in gold, smoothed. `blur`, Part 1's only blur, is applied horizontally to the rose zigzag as the gold path overtakes it: averaging smears the oscillation out.
- The update rule sets: `sᵗ = α sᵗ⁻¹ + (1 − α) ∂E/∂w`, `α = 0.9`. A small memory chip reads *one extra number per weight*.
**P1-S3.2: Pause: the zigzag**
- *Pause beat 2.* With momentum 0.9, the gradient goes plus one, minus one, plus one, minus one. Roughly how big is the running average after four steps, compared with four steps of a steady plus one?
- *After the pause:* about minus 0.02, nearly nothing, against 0.34 for the steady gradient. The zigzag cancels; the consistent direction builds up.


*Animation, slide P1-3-2 · Pause: the zigzag*
- **During the countdown:** two rows of four gradient arrows. The top row alternates up, down, up, down; the bottom row points up four times. An empty bar for the running average sits beside each row. The question sets: *roughly how big after four steps?* The ring runs, and nothing else moves.
- **Answer:** each bar fills step by step with the computed values. The top reads `0.1, −0.01, 0.091, −0.018`; the bottom `0.1, 0.19, 0.271, 0.344`. The top bar stays near zero.
**P1-S3.3: Adaptive learning rates**
- An old heuristic: raise the learning rate a little while the error keeps falling, and cut it sharply when the error rises.
- Better, give each weight its own rate, smaller where its gradients have been large and larger where they've been small. **AdaGrad** divides by the root of the sum of past squared gradients, and **RMSProp** by a running average of them. **Adam** combines that with momentum, and corrects both averages for starting at zero.


*Animation, slide P1-3-3 · Adaptive learning rates*
- **The old heuristic:** a training-error curve with a learning-rate bar under it. The bar grows a notch while the error falls, and halves when the error ticks up.
- **One rate per weight:** a grid of 12 weights, each a small square whose size is its learning rate. Squares whose recent gradients were large shrink; squares with small gradients grow.
- Three names set in a row, with a one-line formula each: *AdaGrad: sum of squares*, *RMSProp: running average*, *Adam: plus momentum, bias-corrected*.
**P1-S3.4: Batch normalization**
- Inputs are normalized to zero mean and unit variance; **batch normalization** does the same for every hidden unit. Over each minibatch, it normalizes a unit's weighted sum, then applies a learned scale and a learned shift, before the activation. *(Source correction, A.5.)*
- So the unit's bias becomes redundant; the learned shift plays its part. At test time, the means and deviations computed over the training data are used.
- Why it helps: the values use the activation's range well, and a layer stops chasing a distribution that shifts every time the layers below it change, a kind of covariate shift. It needs minibatches big enough to have meaningful statistics.


*Animation, slide P1-3-4 · Batch normalization*
- **One hidden unit's sums over a minibatch:** a histogram squeezed into a narrow, off-centre clump near one end of the activation's range, drawn as a washed-out strip.
- On *normalizes*, `shadowsHighlights`, Part 1's only tone recovery, lifts the strip's crushed values to use the whole range, while the histogram recentres to mean 0 and spread 1. Then a learned scale (γ) stretches it and a learned shift (β) slides it. The formula `â = γ ã + β` sets.
- **Shifting ground:** a small inset of three layers. The bottom layer's weights change, and the middle layer's input histogram jumps around. With batch norm, it stays put. The label reads *covariate shift*.
## P1-S4. Regularization (~3.6 min) *[§12.4, eqs. 12.15–12.22, Figs. 12.2–12.3]*

**P1-S4.1: Hints**
- A deep network is deliberately too big; the hope is that it uses only what it needs. Big data helps most, including rare but real cases. But the network still needs reining in.
- **Hints** are what we know about the task beforehand. A digit is still the same digit when shifted, rotated a little, or scaled; though not always, since "b" turned upside down is "q".
- Use a hint four ways:
  1. add transformed copies as **virtual examples**;
  2. remove the variation in preprocessing, such as centring and normalizing a character's size and slant;
  3. build it into the structure, as convolutional layers do;
  4. add a penalty when the network gives different outputs for inputs that should match. Occluded copies teach robustness to missing parts.


*Animation, slide P1-4-1 · Hints*
- **A 7 and its variations:** on *virtual examples*, copies of the digit fan out, shifted, rotated a few degrees and scaled. `skew`, Part 1's only shear, slants one set of copies. All the copies carry the same label chip, `7`.
- **Not always:** a `b` rotates 180° into a `q`, and its chip changes. The caption reads *hints hold only up to a point*.
- **Four ways to use a hint**, building one at a time as small icons:
  1. more examples;
  2. preprocessing (a box centring the digit);
  3. structure (a small grid of shared filters);
  4. a penalty term, `E′ = E + λ_h E_h`.
**P1-S4.2: Weight decay**
- A weight near zero means its input barely takes part. As training goes on, weights grow, and the model gets more complex: the training error falls while the validation error turns back up.
- **Weight decay** adds a constant pull toward zero, so a weight stays large only if the error really needs it. That's minimizing the error plus lambda times the sum of squared weights: **L2 regularization**, or ridge regression. **L1** uses absolute values instead and sets more weights to exactly zero.
- In Bayesian terms, it's a Gaussian prior on the weights, centred on zero. **Soft weight sharing** replaces it with a mixture of Gaussians, so weights can gather in several clusters.


*Animation, slide P1-4-2 · Weight decay*
- **Weights as bars** above and below a zero line: twenty bars from a trained layer.
- **The pull:** on *a constant pull toward zero*, every bar shrinks a little each step. The bars that the error keeps pushing back up (gold) stay tall; the others settle near zero.
- **Two curves:** training error falling, and validation error turning up, with a marker where weight decay flattens the turn.
- **The Bayesian view:** a Gaussian prior drawn over the bar chart, centred on zero. On *soft weight sharing*, it splits into three bumps, and the bars cluster under them.
**P1-S4.3: Dropout**
- If some background pixels happen to match one class in the training images, a network can quickly, and wrongly, rely on them. Adding noise breaks such dependencies; **dropout** goes to the extreme.
- In each minibatch, every unit is removed with probability p, and backpropagation runs on the smaller network that's left. The surviving activations are divided by one minus p, to keep the total about the same. At test time, nothing is dropped.
- Each step trains a different thinned network, so no unit can lean on a few others: the weights spread out, much as with L2. **Dropconnect** drops single connections instead.


*Animation, slide P1-4-3 · Dropout*
- **A suspicious shortcut:** training images of two classes. In every image of one class, a patch of background happens to be bright, and a thick rose connection from those pixels to the output shows the network leaning on it.
- **Dropout:** the hidden layers of a network diagram. At each minibatch, `pixelDissolve`, Part 1's only dissolve, dissolves a random quarter of the units, a different quarter each time. Backpropagation runs on what's left (a brief rose backward pulse). Three minibatches go by.
- **No leaning:** the rose shortcut thins, and the weights spread across many units. A chip reads *test time: nothing dropped*.
**P1-S4.4: Pause: make up the difference**
- *Pause beat 3.* A layer has eight units, each outputting one. Dropout removes a quarter of them. What should the survivors be divided by, so the next layer sees about the same total?
- *After the pause:* by 0.75, the probability of keeping a unit. Six survive, and six over 0.75 is eight.


*Animation, slide P1-4-4 · Pause: make up the difference*
- **During the countdown:** a layer of eight units, each showing `1`, feeding a bar that totals 8. Two units are crossed out. The question sets: *divide the survivors by what?* The ring runs, and nothing else moves.
- **Answer:** the total bar drops to 6. A divisor chip `÷ 0.75` slides in, and the bar returns to 8. The caption reads *keep probability: 1 − p*.
## P1-S5. Close (~0.6 min)

**P1-S5.1: Long, thin, and reined in**
- Many narrow layers learn features of increasing abstraction, end to end. To train them, keep the slopes alive with ReLU and careful initialization, smooth and scale the steps with momentum, Adam and batch normalization, and rein the network in with hints, weight decay and dropout.
- *Stack narrow layers, keep the slopes alive, and rein the network in.*


*Animation, slide P1-5-1 · Long, thin, and reined in*
- **The layer stack** returns (callback to P1-0-1). Three labelled tags attach to it as the summary is spoken:
  - *slopes alive: ReLU, initialization* on its units;
  - *steps: momentum, Adam, batch norm* on its arrows;
  - *reined in: hints, decay, dropout* around it.
- The last line sets: *Stack narrow layers, keep the slopes alive, and rein the network in.*
---

# Part 2 · Built for the Data

## P2-S0. Cold open (~1.0 min) *[§12.5.1; refresher]*

**P2-S0.1: A network that knows it's looking at an image**
- *Refresher:* a deep network is layers of weighted sums, each passed through a nonlinearity, trained end to end by sending the error backward.
- Feed a 100 × 100 image to a fully connected layer, and each unit has 10,000 weights. It doesn't know the input is an image, that neighbouring pixels belong together, or that an edge looks the same wherever it is.
- Build that knowledge in, and the network gets smaller and learns faster: patches for images, memory for sequences.


*Animation, slide P2-0-1 · A network that knows it's looking at an image*
- **Refresher:** a three-layer network diagram, with a teal forward pass and then a rose backward pass, labelled *weighted sums, nonlinearities, errors sent back*.
- **The image** (recurring element 1 of Part 2, a 100 × 100 handwritten 8, *illustration*). A fully connected unit draws 10,000 hairline connections to it, and a counter reads `10,000 weights per unit`.
- On *doesn't know the input is an image*, `turbulentDisplace`, Part 2's only scrambling, swirls the picture's pixels into a jumble. To a fully connected layer, the arrangement doesn't matter. The jumble settles back into the 8.
**P2-S0.2: What's ahead**
- Convolutional layers; famous networks; searching for structure; shortcuts and gates; networks that remember; and a pair of networks that teach each other to make new faces.


*Animation, slide P2-0-2 · What's ahead*
- Six small tiles set in a row, each a thumbnail of what's coming: a filter over a patch, a layered network, a shortcut arrow, a loop with time steps, a gate, and two networks facing each other.
- The title sets above them: *Built for the Data*.
## P2-S1. Convolutional layers (~5.2 min) *[§12.5, Figs. 12.4–12.7]*

**P2-S1.1: Local and shared**
- In images, nearby pixels are correlated, and objects are built from local pieces. So connect each hidden unit to a small window of the input only, and stack such layers: edges, then combinations of edges such as arcs and corners, then larger parts such as eyes. A hierarchical cone, from local to global; the neocognitron was an early example.
- And since an edge looks the same anywhere, use copies of the same unit at every position: **weight sharing**. Compute the gradient at each position, average them, and make one update. Fewer parameters, and in effect more training data per weight.


*Animation, slide P2-1-1 · Local and shared*
- **Locality:** over the 8, a small square window slides across. A hidden unit's connections come only from the window: 9 lines, not 10,000.
- **The hierarchical cone:** three layers of windows stacked as a cone. Each upper unit sees a 3 × 3 block of the layer below, so its reach on the image widens with height. Labels: *edges*, *arcs and corners*, *parts*.
- **Weight sharing:** the window slides on. Its 3 × 3 weight grid (gold) stays identical at every position, and small copies trail behind it. The caption reads *one filter, every position: gradients averaged, one update*.
**P2-S1.2: Filters, maps and channels**
- The shared weights form a **filter**, or kernel, of a size such as 3 × 3. Applied at every position, it gives a dot product, plus a bias, through ReLU: a **feature map**. Each filter looks for one feature.
- To keep the size, pad the border: one pixel on each side for a 3 × 3 filter. *(Source correction, A.7.)*
- Several filters give several **channels**. On a multichannel input, such as red, green and blue, each output channel combines all the input channels, usually with its own weights for each input channel. *(Source qualification, A.8.)* A 1 × 1 filter mixes channels without mixing pixels.


*Animation, slide P2-1-2 · Filters, maps and channels*
- **A 3 × 3 vertical-edge filter** (the numbers shown) slides over the 8. Beside it, the feature map fills in position by position. `outline`, Part 2's only edge tracing, renders that map, so that only the 8's vertical edges glow.
- **Padding:** a one-pixel border of zeros wraps the image, and the map's size label reads `100 × 100`.
- **Channels:** the 8 splits into three colour layers (R, G, B). One output channel draws three separate 3 × 3 kernels, one per input channel, summed into one map. The label reads *own weights per input channel*.
- A small `1 × 1` filter pierces a stack of channels at a single pixel: *mixes channels, not pixels*.
**P2-S1.3: Pause: size and count**
- *Pause beat 4.* A 100 by 100 image goes through a 3 by 3 filter with no padding. How big is the output, and how many free parameters does the filter have?
- *After the pause:* 98 by 98, because the filter fits 98 positions across and 98 down. And just ten parameters: nine weights and a bias, shared by all 9,604 positions. With one pixel of padding all round, the output stays 100 by 100.


*Animation, slide P2-1-3 · Pause: size and count*
- **During the countdown:** a 100 × 100 grid (drawn as 10 × 10 blocks with a scale bar) with a 3 × 3 filter at its top-left corner, and no padding. The question sets: *output size? free parameters?* The ring runs, and nothing else moves.
- **Answer:** the filter steps to the far right edge, and a counter reads `98 positions across`. Then down: `98 down`. The output label reads `98 × 98`.
- The filter's nine weights and its bias count up into a chip: `10 parameters`. A one-pixel border then appears, and the label returns to `100 × 100`.
**P2-S1.4: Pooling, then fully connected**
- Higher layers should see larger, more abstract features at lower resolution. **Pooling** takes the maximum or average of each small patch, and a **stride** of two keeps every other position: 100 × 100 becomes 50 × 50, with a little tolerance to shifts. Pooling has no parameters.
- Going up, the images shrink while the channels multiply. Then the last maps are flattened into one vector, such as 12 × 10 × 10 = 1,200 values, and fed to **fully connected** layers, which can detect a face anywhere in the image.
- The convolutional layers analyze, and the fully connected layers synthesize. Most of the computation is in the convolutions, but most of the parameters are in the fully connected layers, so that's where regularization should focus.


*Animation, slide P2-1-4 · Pooling, then fully connected*
- **Pooling:** the edge map from P2-1-2. `pixelate`, Part 2's only blocking, coarsens it into 2 × 2 blocks: max pooling with stride 2. The size label halves: `100 → 50`.
- **Shrinking images, more channels:** a stack of feature maps drawn as slabs. Going up, they get smaller and more numerous, with labels such as `6 × 50 × 50`, `16 × 25 × 25`, `12 × 10 × 10`.
- **Flatten:** the last slab unfolds into a long column of 1,200 cells, which feeds a fully connected layer of 512 units. The label reads *a face anywhere in the image*.
- **Where the parameters are:** two bars set side by side. *Computation* is tall over the convolutional layers; *parameters* is tall over the fully connected ones.
**P2-S1.5: LeNet-5 and AlexNet**
- **LeNet-5** read handwritten digits on cheques. Its first layer has six 5 × 5 filters over a 32 × 32 image: 122,304 connections but only 156 parameters. Two convolution-and-pooling stages are followed by fully connected layers of 120 and 84 units and 10 outputs: about 60,000 parameters, trained on 60,000 examples, the limits of its day. That dataset, MNIST, is now considered a toy.
- **AlexNet** scaled the idea up: five convolutional layers, three fully connected, about 60 million parameters, with ReLU, dropout and softmax, trained on graphics processors. On 1.2 million images in 1,000 classes it cut the error to 37.5 %, or 17.0 % if the right class may be in the top five, far beyond the previous best. It showed that deep convolutional networks scale.


*Animation, slide P2-1-5 · LeNet-5 and AlexNet*
- **LeNet-5** drawn as its row of slabs: 32 × 32 → 6@28 × 28 → 6@14 × 14 → 16@10 × 10 → 16@5 × 5 → 120 → 84 → 10. Each layer's parameter count (checked, A.9) sets under it, and the first layer's `122,304 connections / 156 parameters` is called out. A small cheque with handwritten digits slides past: *read cheques*.
- **AlexNet** drawn larger beside it: 5 convolutional layers and 3 fully connected. A tag reads `≈ 60 million parameters`.
- An error-rate bar drops to `37.5 %`, and a top-5 bar to `17.0 %`, labelled *1.2 million images, 1,000 classes*.
**P2-S1.6: Reuse and reshape**
- Many hyperparameters: layers, filter sizes, strides, channels, pooling, hidden units. **Transfer learning** copies the early layers of a network trained on a similar task and trains only the later ones on the new data.
- **Stacked autoencoders** pretrained layer by layer, as in the early days. Deep autoencoders mirror the encoder with **deconvolution**, which upsamples by inserting zeros and convolving, to rebuild the image.
- Different filter sizes can run side by side and their outputs be stacked as channels, as in the inception network. And different kinds of input, such as speech and a video of the lips, are best processed in separate columns and merged at a more abstract layer: a **multimodal** network.


*Animation, slide P2-1-6 · Reuse and reshape*
- **Transfer:** a trained network's first layers lift off and drop onto a new, smaller network. Only the new top layers turn gold: *train only these*.
- **Deconvolution:** an hourglass autoencoder. On the decoder side, a small map gains zero-filled gaps between its cells and is convolved back to full size: *upsample, then convolve*.
- **Inception and multimodal:** three filters of different sizes run side by side, and their outputs stack as channels. Then two columns, *speech* and *lips*, run separately and merge into a shared layer higher up.
## P2-S2. Shortcuts and gates (~2.6 min) *[§12.6, eqs. 12.23–12.26, Figs. 12.8–12.9]*

**P2-S2.1: Searching for structure**
- Weight decay prunes a big network down. **Constructive** methods grow a small one: **dynamic node creation** adds units to a hidden layer while the error stays high; **cascade correlation** adds each new unit as a new layer, freezing the old weights. Deciding when to add a unit and when to add a layer is still open.
- **AutoML** automates the whole pipeline, including hyperparameters: **population-based training** trains many models at once and copies from the promising ones; **architecture search** learns to write network descriptions with reinforcement learning.


*Animation, slide P2-2-1 · Searching for structure*
- **Growing a network:**
  - dynamic node creation adds a unit to the single hidden layer each time a small error bar stays high;
  - cascade correlation adds each new unit as a new layer, wired to everything before it. The old weights take a pale *frozen* tint.
- **AutoML:** a row of six small network cards trains in parallel with their scores shown. The two weakest copy the best's settings: *population-based training*. A separate card writes a network description token by token: *architecture search*.
**P2-S2.2: Skip connections and gates**
- A **skip connection** feeds a layer from much earlier as well as from just below. The short path is a simpler model; the long path adds what it misses. In **residual networks**, the shortcut is the main prediction, and the layers learn the residual.
- Shortcuts also fix training: the error flows back along a short path without being multiplied by every weight on the long one. Residual networks were trained with 152 layers. *(Source correction, A.11.)*
- A **gating unit** weighs the two paths instead of adding them, with a weight learned from the data; in **highway networks**, the gate is a sigmoid of the values where the paths split.


*Animation, slide P2-2-2 · Skip connections and gates*
- **A deep stack with a shortcut:** a forward signal takes the long path through every layer, and a second signal jumps the shortcut. `lightTrail`, Part 2's only light trail, streaks the shortcut path.
- **Residual:** the shortcut's arrow is labelled *main prediction*, and the long path's *the residual*.
- **Errors flow back:** a rose error pulse returns along the shortcut at full strength while the long path's pulse fades. The label reads *152 layers trained*.
- **Gate:** a small valve icon on the shortcut, set by a sigmoid, mixes the two paths: *highway network*.
## P2-S3. Learning sequences (~4.6 min) *[§12.7, eqs. 12.27–12.35, Figs. 12.10–12.12]*

**P2-S3.1: Sequences and windows**
- Three kinds of sequence tasks:
  - **recognition:** speech in, one word out at the end;
  - **reproduction:** see part of a sequence, predict the rest, such as tomorrow's temperature;
  - **association:** a sequence in and a different sequence out, such as translation.
- The simplest approach turns time into space. A **time-delay network** buffers a window of past inputs and feeds them all at once, with convolution over time. But every sequence must then fit the same window.


*Animation, slide P2-3-1 · Sequences and windows*
- **Three task cards:**
  - *recognition*: a waveform in, one word out;
  - *reproduction*: seven days of temperatures, then a dashed eighth;
  - *association*: an English sentence in, a French one out.
- **Time-delay network:** a stream of input samples shifts left along a delay line of boxes. A window of five boxes feeds a network all at once, and a chip reads *fixed window length*.
**P2-S3.2: Recurrent networks**
- A **recurrent network** adds connections that feed a unit's past values back in. Its hidden state at each step combines the current input with a compressed memory of everything before.
- To train it, unfold it in time: one copy of the network per step, with the copies sharing their weights, and backpropagate. That's **backpropagation through time**.
- But the unfolded network is deep, so the same recurrent weight multiplies the error once per step. Over 20 steps, a weight of 0.5 leaves about one millionth; 1.5 makes it 3,300 times bigger. *(Computed, A.12.)*


*Animation, slide P2-3-2 · Recurrent networks*
- **A recurrent unit:** a hidden unit with a loop back to itself. An input arrives, and the hidden state updates; the loop is labelled *memory of everything before*.
- **Unfolding:** the loop unrolls into a row of copies, one per time step, joined left to right. The shared recurrent weight carries the same gold tag on every arrow.
- **Backpropagation through time:** a rose error pulse travels from the last step back to the first. `rings`, Part 2's only ripple, spreads from each step the pulse passes, smaller each time: with a weight of 0.5 it shrinks to `≈ 1/1,000,000` after 20 steps. A second, rose-red run with weight 1.5 swells to `≈ 3,300×`.
**P2-S3.3: LSTM**
- The **long short-term memory** unit keeps an internal state, and three gates decide what happens to it. Each gate is a sigmoid of the current input and the previous output.
  - The **forget gate** scales the old state.
  - The **input gate** scales the new candidate.
  - The **output gate** scales what the unit gives out.
- Take "the man who entered the house was in his thirties", and the same with "woman" and "her". To choose the pronoun, the network must remember the subject across several words. A plain recurrent unit keeps averaging it away; an LSTM can set a gate and hold the memory until it's needed.


*Animation, slide P2-3-3 · LSTM*
- **Inside one LSTM unit:** a horizontal track carries the internal state left to right. Three violet valves sit on it:
  - the forget gate, scaling the old state;
  - the input gate, letting in the new candidate;
  - the output gate, scaling what goes out.
- **The sentence:** *The man who entered the house was in his thirties.* The words feed in one at a time under the unit. On *man*, one cell of the state turns amber and holds through *who entered the house was in*. At *his*, it is read out, and the pronoun lights amber.
- The same plays with *woman* and *her*, in teal. A plain recurrent unit's cell, shown beside it, fades to grey before the pronoun.
**P2-S3.4: Pause: the copying gate**
- *Pause beat 5.* In an LSTM unit, the forget gate is one and the input gate is zero. What happens to the unit's internal state?
- *After the pause:* it's copied unchanged to the next step. Nothing is forgotten, and nothing new comes in: a skip connection through time.


*Animation, slide P2-3-4 · Pause: the copying gate*
- **During the countdown:** the LSTM state track with the forget gate set to `1` and the input gate to `0`. The current state value reads `0.73`. The question sets: *what happens to the state?* The ring runs, and nothing else moves.
- **Answer:** the state value passes through the step unchanged: `0.73 → 0.73 → 0.73`, across three steps. The track is labelled *a skip connection through time*.
**P2-S3.5: GRU**
- The **gated recurrent unit** is simpler. A reset gate decides how much of the past to use in the new candidate, and a single update gate blends the old value and the new one, with weights that add to one. There's no separate output gate and no separate internal state.
- With fewer gates and less computation, it works well on many sequence tasks. In a sense, both are small networks inside each unit, with their own trainable parts.


*Animation, slide P2-3-5 · GRU*
- **The GRU beside the LSTM:** the LSTM's three valves and separate state track fade to a ghost, and the GRU's two valves remain:
  - a *reset* valve inside the candidate;
  - one *update* valve blending old and new, with the weights `(1 − i)` and `i` labelled.
- A small parameter-count bar shows the GRU smaller. The caption reads *fewer gates, less computation*.
## P2-S4. Generative adversarial networks (~2.8 min) *[§12.8, eqs. 12.36–12.38, Fig. 12.13]*

**P2-S4.1: A forger and a critic**
- To make new faces, we would normally estimate their distribution and sample from it. A **GAN** sidesteps that with two networks:
  - a **generator** turns a random low-dimensional vector into an image;
  - a **discriminator** looks at an image and outputs the probability that it's real.
- The discriminator is trained to say one for real training faces and zero for generated ones; the generator is trained to make the discriminator say one for its fakes. Training alternates: improve the critic for a fixed forger, then the forger for a fixed critic.


*Animation, slide P2-4-1 · A forger and a critic*
- **The generator:** a short random vector (8 cells) appears. `noise`, Part 2's only grain, animates in its cells, and the vector feeds a widening network that outputs a small face-like image (*illustration*: simple shapes, no real face).
- **The discriminator:** a narrowing network takes either a real training face or the generated one and outputs a number from 0 to 1, shown on a bar.
- **Alternation:** two labelled turns swap a few times. *Critic's turn*: the discriminator's weights turn gold. *Forger's turn*: the generator's weights turn gold. The fake image sharpens from blobby to face-like over the swaps.
**P2-S4.2: Pause: push and pull**
- *Pause beat 6.* The discriminator says 0.9 for a real face and 0.2 for a fake one. Which way does the discriminator want the 0.2 to move, and which way does the generator?
- *After the pause:* the discriminator wants it down, toward zero, to catch the fake. The generator wants it up, toward one, to pass it off as real.


*Animation, slide P2-4-2 · Pause: push and pull*
- **During the countdown:** two bars. *Real face* reads `0.9`; *fake face* reads `0.2`. The question sets: *which way does each network want the 0.2?* The ring runs, and nothing else moves.
- **Answer:** an arrow labelled *discriminator* pushes the fake's bar down toward 0. An arrow labelled *generator* pulls it up toward 1. The two arrows alternate.
**P2-S4.3: Hard to train, hard to judge**
- A popular variant, the **Wasserstein** loss, replaces the probability with a score of "realness": the critic maximizes the gap between the average scores of real and fake, and the generator closes it.
- GANs are hard to train: two deep networks, twice the hyperparameters, and the generator learns through the discriminator. Often the generator learns only a few ways of being real: **mode collapse**.
- And there's no good measure of success. The best test is still to look at a screen of fakes and judge them by eye.


*Animation, slide P2-4-3 · Hard to train, hard to judge*
- **Wasserstein:** the two bars become two scores on a line, *real* and *fake*. The gap between their averages is bracketed: the critic widens it, and the generator closes it.
- **Mode collapse:** a 3 × 3 grid of generated faces. Through `mirror`, Part 2's only mirroring, the grid fills with reflections of the same two faces: *only a few ways of being real*.
- **Judging:** the grid enlarges to a full screen of fakes, with an eye icon beside it: *judged by looking*.
## P2-S5. Close (~1.0 min) *[§12.9 Notes]*

**P2-S5.1: Powerful, and not yet understood**
- Deep networks lead in image recognition, speech and translation, because they're trained end to end on plentiful data with cheap computing and free software.
- But they're hard to interpret: hidden units stay hidden. And **adversarial examples**, tiny changes to an input that flip the output, show that how they generalize isn't fully understood; some may work partly as giant lookup tables. So be careful in critical applications.
- *Shape the network like the data: patches for images, memory for sequences, a critic for generators.*


*Animation, slide P2-5-1 · Powerful, and not yet understood*
- **Success:** three small icons light up in turn: an image, a waveform and a speech bubble with two languages.
- **Hidden units stay hidden:** a deep network diagram with one middle unit zoomed in and a `?` over it.
- **Adversarial example:** the 8 with a confident label `8: 99 %`. `speckle`, Part 2's only speckle, adds a faint dusting to the image, and the label flips to `3: 97 %` while the image looks unchanged to the eye. *Illustration*: the label numbers are illustrative.
- The last line sets: *Shape the network like the data: patches for images, memory for sequences, a critic for generators.*
---

## Appendix A: Facts to confirm or decide before building

All numbers were computed by script (`scratchpad/ml12/check.py`).

1. **Pause 1.** sigmoid′ ≤ 0.25, so 0.25¹⁰ = 9.5 × 10⁻⁷ (about one millionth). sigmoid′(5) = 0.0066.
2. **Pause 2.** With `s = 0.9 s + 0.1 g` from 0:
   - alternating gradients give 0.1, −0.01, 0.091, −0.018 (after 8 steps, −0.03);
   - a steady +1 gives 0.1, 0.19, 0.271, 0.344 (after 8 steps, 0.57, approaching 1).
3. **Pause 3.** 6 / 0.75 = 8.
4. **Pause 4** (source corrected, see A.7). 100 − 3 + 1 = 98, so the output is 98 × 98. Ten parameters. The padded version has 10,000 output units, each with 9 weights and a bias: 100,000 connections but only 10 free parameters, as the source says.
5. **Source error: batch normalization's γ and β** (p. 425). The text says "map these to have arbitrary mean γⱼ and scale βⱼ". But eq. 12.14 is `âⱼ = γⱼ ãⱼ + βⱼ`, so γ is the scale and β the shift (mean). The text's own next paragraph says "βⱼ will now act as the bias". The video says "a learned scale and a learned shift".
6. **Source qualification: RMSProp's ρ "is generally taken as 0.999"** (p. 423). Hinton's RMSProp used a decay of about 0.9; 0.999 is Adam's default for its second moment. The video gives no value.
7. **Source error: padding** (p. 437). "For a 3×3 filter, we add pixels of width 2 on all sides … (otherwise it would have been reduced to 96 × 96)." A 3 × 3 filter needs one pixel on each side to keep 100 × 100; unpadded, the output is 98 × 98. 96 × 96 is a 5 × 5 filter's output. The video uses the correct figures.
8. **Source qualification: one filter shared across input channels** (p. 437–438). The source applies "the same 3 × 3 filter separately to each channel" and sums, calling it weight sharing across channels. Standard convolutional layers, including LeNet-5's, learn separate kernel weights per input channel. LeNet-5's C3 has 1,516 parameters; sharing across channels would give 16 × 26 = 416. The source mentions per-channel weights only later, as an option (§12.5.5). For 3 → 6 channels with 3 × 3 kernels: 60 parameters shared, 168 separate. The video says "usually with its own weights for each input channel".
9. **LeNet-5 checks** (all match the source):
   - C1: 28 × 28 × 6 × 26 = 122,304 connections and 156 parameters;
   - S2: 12 parameters;
   - C3: 1,516, and S4: 32;
   - 400 → 120: 48,120; 120 → 84: 10,164;
   - about 60,000 parameters in all.
10. **AlexNet** (Krizhevsky et al. 2012): top-1 37.5 % and top-5 17.0 % on the ILSVRC-2010 test set; about 60 million parameters. "Five conv layers, three of which are followed by pooling, and three fully connected, making 11 layers" counts the pooling layers. The video says "five convolutional and three fully connected".
11. **Source error: "He et al. (2015) were able to train networks with 151 layers"** (p. 449). ResNet's deepest ImageNet model had 152 layers (and a 1,202-layer model on CIFAR-10). The video says 152.
12. **Recurrent unfolding** (P2-S3.2). 0.5²⁰ = 9.5 × 10⁻⁷; 1.5²⁰ = 3,325.
13. **Other source notes:**
    - "We talk more about this in chapter 3 on Bayesian estimation" (p. 432): Bayesian estimation is chapter 17 (the text cites §17.4 two lines later). Not shown.
    - The GAN prior is written `N_d(0, I)` after saying z is k-dimensional; it should be `N_k(0, I)`. On screen, "a random low-dimensional vector".
    - "Denconvolution" in Figure 12.7's caption is a typo.
    - Weight decay's Gaussian prior `N(0, 1/2λ)` is consistent with the penalty λ Σ w².
    - The highway-network citation is Srivastava, Greff and Schmidhuber (2015), and LSTM's is Hochreiter and Schmidhuber (1997); "same research group" is right.
14. **Citations, on screen only, if at all:**
    - ReLU: Nair and Hinton (2010), Glorot, Bordes and Bengio (2011).
    - Adam: Kingma and Ba (2014). Batch normalization: Ioffe and Szegedy (2015). Dropout: Srivastava et al. (2014).
    - LeNet-5: LeCun et al. (1998). AlexNet: Krizhevsky, Sutskever and Hinton (2012). ResNet: He et al. (2015).
    - LSTM: Hochreiter and Schmidhuber (1997). GRU: Cho et al. (2014). GAN: Goodfellow et al. (2014).
15. **Mono glyphs.** No combining marks: write `a~` / `a^`, or say "normalized" and "rescaled". Check `⁻¹`, `¹⁰`, `²⁰`, `√`, `Σ`, `α`, `ρ`, `γ`, `β`, `λ`, `η` and `×`.
16. **Illustrations not from the source.** Each is labelled on screen:
    - the pixel-to-digit feature pictures (P1-S0, P1-S1);
    - the zigzag gradients (pause 2);
    - the eight-unit dropout layer (pause 3);
    - any network diagrams with made-up sizes;
    - the 100 × 100 image (pause 4, from the source's example);
    - the recurrent-weight numbers (P2-S3.2);
    - the faces and fakes (P2-S4);
    - the abstraction thumbnails, short-versus-fat weight counts and layer tower (P1-0);
    - the feature-source cards and encoder–decoder pairs (P1-1);
    - the activation histograms, fan-in spreads and live-zone band (P1-2);
    - the valley trajectories, learning-rate squares and batch histograms (P1-3);
    - the digit copies, weight bars, background-shortcut images and dropout network (P1-4);
    - the 8 and its jumble, edge map, slabs and cheque (P2-0, P2-1);
    - the network cards and the shortcut stack (P2-2);
    - the task cards, delay line, unrolled copies, LSTM sentence trace and GRU valves (P2-3);
    - the generator, discriminator and fake grid (P2-4);
    - the adversarial label numbers (P2-5).
17. **To compute by script before building:**
    - a small two-layer network trained on a toy task, with and without momentum (a loss curve);
    - a weight-decay demo (weights pulled toward zero);
    - an actual 3 × 3 edge filter applied to a small image, with its feature map;
    - max pooling with stride 2 on that map;
    - an LSTM gate trace on a toy sequence, showing a held memory.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| ReLU | RAY-loo | "ReLU" (pretest; respell "ray-loo") |
| LSTM | L-S-T-M | "L S T M" (first time "long short-term memory") |
| GRU | G-R-U | "G R U" (first time "gated recurrent unit") |
| GAN | gan | "GAN" (first time "generative adversarial network") |
| AdaGrad / RMSProp / Adam | ADA-grad / R-M-S prop / Adam | "AdaGrad", "R M S Prop", "Adam" (pretest) |
| LeNet-5 | luh-NET five | "LeNet five" |
| AlexNet | Alex-net | "AlexNet" |
| ImageNet / MNIST | image-net / EM-nist | "ImageNet", "M-NIST" (pretest) |
| tanh | tanch | "tanh" (pretest; else "hyperbolic tangent") |
| AutoML | auto-M-L | "AutoML" |
| 0.25¹⁰ | a quarter to the tenth power | spelled |
| 100 × 100 | a hundred by a hundred | spelled |

## Appendix C: Build plan

- **Two projects:** `products/long-and-thin/part1/video/` and `part2/video/`, each copied from `products/draw-the-line/video/` without `public/` and `node_modules` (symlinked), with its own `src/script/`, motifs and scenes. One shared `OUTLINE.md` (this file); a storyboard and deck per part.
- **Viewer:** Machine Learning → Chapter 12 gets two entries; `VIDEO_INDEX.md` gets two rows.
- **Lessons carried over:**
  - Every raw `div`/`span` gets `color: C.text`.
  - Don't name a helper `T`.
  - Transform points one by one.
  - Check effect ranges.
  - Clip HtmlInCanvas content with CSS masks.
  - Give generators two colours, keep uv boxes square, and confine full-frame generators.
  - Clamp floor-of-offset indices.
  - Scope bulk label edits to one scene.
  - Check full-size MP4 frames.

**Built (2026-12-09):** this outline, without animations: two parts (Part 1: 6 sections, 18 beats; Part 2: 6 sections, 19 beats), 3 pause beats each; every number computed (Appendix A).

**Built (2026-12-09):** the per-slide animation pass: 37 slides (18 + 19), each with its animation under its beat; 7 heavy effects in Part 1 and 8 in Part 2, none shared. See the rules at the top and *Recurring elements*.

**Built (2026-12-09):** both storyboards, as Remotion scenes with estimated timing (no narration yet): `part1/storyboard/` (18 scenes, 80 stills, ~10:36) and `part2/storyboard/` (19 scenes, 103 stills, ~13:19), each from `partN/video/` (`node tools/stills.mjs`). Narration lives in `partN/video/src/script/p1–p3.mjs`; every number is computed and asserted in `src/motifs.tsx`.

**Storyboard notes:**
- **Momentum (P1-3-1):** with α = 0.9, the stiff direction of any valley still swings, slowly; what momentum removes is the step-to-step zigzag. The scene uses η = 0.2 plain and η = 0.6 with momentum, so the gold path is a smooth wave inside the plain path's swing and gets further along (x −4.90 against −5.72 after 16 steps). Both are on screen.
- **Edge map (P2-1-2):** a Sobel-style vertical-edge filter, zero-padded, then ReLU, so only one side of each stroke fires (left-dark to right-bright). The narration says "this one, for vertical edges".
- **Pooling (P2-1-4):** `pixelate` blocks the map, which then swaps to the computed 2 × 2 max-pooled map. Computation and parameter bars are computed for one example stack (conv 1→6, 6→16, 16→12 with a 6 × 6 kernel, then 1,200 → 512): 5.5 M against 614 k multiply-adds, 8 k against 615 k parameters. Both are labelled *for this example stack*.
- **Recurrent errors (P2-3-2):** 0.5ᵏ and 1.5ᵏ are drawn on one log axis, labelled as such.
- **GRU against LSTM (P2-3-5):** the parameter bar is 4h(d + h + 1) against 3h(d + h + 1) for 100 inputs and 100 units (80,400 against 60,300).
- **Illustrations:** the 8, the faces, the six AutoML scores, the temperatures, the plain recurrent unit's 0.6 decay, the GAN bars over the swaps, and the adversarial confidences are all labelled on screen.
- **Countdown ring:** the kit's amber ring is used, not violet.

**Built (2026-12-09):** both videos. Clyde on eleven_v4 narrates, and STT diffs show only spelling variants and numerals.
- Part 1: `part1/out/long-and-thin-part1.mp4` (9:41).
- Part 2: `part2/out/long-and-thin-part2.mp4` (11:49).
- Each is hard-linked as `partN/deck/video.mp4`, with chapters, captions and a thumbnail.
- Narration changes: "R M S Prop", and "hyperbolic tangent" in place of "tanh".
- Render fix: `linearProgressivePixelate`'s `endBlockSize` must be ≥ 1 from the first frame of its cue.
- Viewer entries: intro-ml ch12, two entries. VIDEO_INDEX rows added.
- Not committed and not uploaded.

## Appendix D: Decisions

- **Two parts or one.** Recommended: two. One video would run about 28–30 minutes narrated, or would have to drop whole topics (structure search, GANs, the regularization details).
- **Titles.** *Long and Thin* (Part 1) after the source's "long and thin network"; *Built for the Data* (Part 2). Alternatives: *Keep the Slopes Alive*; *Patches, Memory and a Critic*.
- **Part 1's stacked-autoencoder history** (P1-S1.3). Keep one sentence. It appears again in Part 2 (P2-S1.6) as a standalone mention.
- **P2-S2.1 (constructive methods, AutoML).** Keep or cut. Recommended: keep it short; the skip connections and gates in P2-S2.2 matter more.
- **Optional asides** (each ~15 s):
  - batch normalization as a noise regularizer (Exercise 2);
  - an invariance hint for image recognition (Exercise 3);
  - an LSTM written as a small network (§12.7.5's closing remark).
- **Length.** Each part about 14–16 minutes narrated. If time is short, cut in this order:
  - **Part 1:**
    1. P1-S1.2's compiler analogy (~10 s);
    2. P1-S4.2's soft weight sharing (~10 s);
    3. P1-S3.3's old heuristic (~8 s);
    4. P1-S4.1's fourth hint method (~12 s).
  - **Part 2:**
    1. P2-S2.1 to two sentences (~25 s);
    2. P2-S1.6's inception and multimodal sentence (~12 s);
    3. P2-S4.3's Wasserstein sentence (~10 s);
    4. P2-S3.5's last sentence (~6 s).
- **Exercises used:** none directly. 1–3 are derivations or practice; optional asides as above.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Chapter opening summary | P1-S0.2 (in passing) |
| §12.1 features by hand / unsupervised / MLP; universal approximation; long and thin; levels of abstraction; inductive bias of convolution | P1-S0.1, P1-S1.1 |
| §12.1 costs; vanishing/exploding gradients; layer-wise autoencoder pretraining; transfer | P1-S1.3 |
| §12.1 end-to-end encoder–decoder: translation, captions, Atari; compiler analogy | P1-S1.2 |
| §12.2.1 ReLU, leaky ReLU | P1-S2.1 |
| §12.2.2 initialization | P1-S2.2 |
| §12.2.3 backpropagation through many layers, eqs. 12.1–12.6, Fig. 12.1 | P1-S2.3, pause 1 |
| §12.3 gradient descent's merits; momentum eq. 12.7 | P1-S3.1, pause 2 |
| §12.3.2 adaptive learning factor eq. 12.8; AdaGrad, RMSProp eqs. 12.9–12.10; Adam eqs. 12.11–12.12 | P1-S3.3 (A.6) |
| §12.3.3 batch normalization eqs. 12.13–12.14; covariate shift | P1-S3.4 (A.5) |
| §12.4 regularization; big data | P1-S4.1 |
| §12.4.1 hints: virtual examples, preprocessing, structure, penalty eq. 12.15; occlusion; tangent prop | P1-S4.1 (tangent prop not named) |
| §12.4.2 weight decay eqs. 12.16–12.17; L1; Bayesian view eqs. 12.18–12.21; soft weight sharing eq. 12.22 | P1-S4.2 |
| §12.4.3 dropout, Fig. 12.3; dropconnect | P1-S4.3, pause 3 |
| §12.5.1 locality, hierarchical cone, neocognitron, weight sharing, Fig. 12.4 | P2-S1.1 |
| §12.5.2 filters, feature maps, padding, channels, 1×1, stride, pooling, fully connected, analyzer/synthesizer, Fig. 12.5 | P2-S1.2–S1.4, pause 4 (A.7–A.8) |
| §12.5.3 LeNet-5 (Fig. 12.6) and AlexNet | P2-S1.5 (A.9–A.10) |
| §12.5.4 transfer learning; stacked autoencoders; deconvolution (Fig. 12.7) | P2-S1.6 |
| §12.5.5 per-channel weights; inception concatenation; multimodal networks | P2-S1.2, P2-S1.6 |
| §12.6.1 constructive methods (Fig. 12.8), AutoML, population-based training, architecture search | P2-S2.1 |
| §12.6.2 skip connections eq. 12.24, residual networks, vanishing/exploding gradients, Fig. 12.9 | P2-S2.2 (A.11) |
| §12.6.3 gating units, highway networks eqs. 12.25–12.26; adaptive dropout | P2-S2.2 (adaptive dropout not used) |
| §12.7.1 sequence recognition, reproduction, association | P2-S3.1 |
| §12.7.2 time-delay networks, Fig. 12.10 | P2-S3.1 |
| §12.7.3 recurrent networks eqs. 12.27–12.28, BPTT, Figs. 12.11–12.12; vanishing gradients | P2-S3.2 (A.12) |
| §12.7.4 LSTM eqs. 12.29–12.32; peepholes; his/her example | P2-S3.3, pause 5 (peepholes not used) |
| §12.7.5 GRU eqs. 12.33–12.35 | P2-S3.5 |
| §12.8 GAN: generator, discriminator, criterion eq. 12.36, alternation; Wasserstein eqs. 12.37–12.38; BiGAN; mode collapse; evaluation | P2-S4.1–S4.3, pause 6 (BiGAN not used) |
| §12.9 Notes: success, ease of deployment, end-to-end, interpretability, adversarial examples, lookup tables | P2-S5.1 |
| Exercises 1–10 | not used, or optional asides |
| References | not used |
