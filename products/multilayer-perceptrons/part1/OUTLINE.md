# One Neuron, One Line
### The perceptron: one weighted sum that draws one line, a learning rule that nudges each weight by error times input, the logic functions it can learn, and the one it can't
*An explainer for sections 11.1–11.4 of Chapter 11, "Multilayer Perceptrons", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020; `material/intro-ML.pdf`, PDF pp. 357–372, with the history from the chapter's Notes, pp. 403–404). Every number and plot on screen is computed by `multilayer-perceptrons/src/data.py` (Appendix A).*

A rendered video (Remotion, 1920×1080) of 20 scenes that reuses the recorded voiceover in `part1/deck/audio` (Clyde, `eleven_v4`, 20 files `F01.mp3` … `F20.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, on screen or in the voice: no "chapter", "section", "figure", "exercise", "part 1" or series line. It assumes no other video; the one idea it leans on (a classifier, a regression) is plain from its own pictures. Section tags like *[§11.3]* are production notes only.
- **No people beyond what the recorded voice names.** The voice names Minsky and Papert (S5.1), and only they appear on screen, as the voice says them. The three levels of S1.1 are shown without their author's name, because the voice does not say it. Anything drawn is an object or a diagram, never a figure of a person.
- **Forward references are dropped on screen.** The old deck's closing banner "Next: a hidden layer, and how to train it" is gone. The voice is fixed, so its lines that look ahead ("which is where networks with layers begin", "you need a hidden layer, and a way to train it") stay as recorded, with nothing promised on screen (Appendix D).
- **Every number and plot is computed,** as the old outline requires: the 50-point two-class sample and the line after 0, 5, 20, 100 and 1,500 updates (S3.6), the worked update (S3.5), the truth tables, the count of labellings a line can make (S4.5) and the XOR fix (S5.1). The sample is random, so its slides carry the label *one simulation*.
- **The voiceover is fixed.** Same 20 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s2 (25.92 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "nudged" (23.84 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S3.5, S4.2 and S4.4), found by the `<gap 4>` in their recorded voiceover. The countdown ring empties over the 4 s gap, top right, and nothing else moves while it runs.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a sum climbing past zero, a half-plane lifted, a weight's lever moving a notch, a line pivoting and failing. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves in silence or during a countdown.
  - No device is used twice. The exceptions are the five recurring elements below and two callbacks named as callbacks (S4-2 lowers S4-1's barrier; S5-2 returns to S0-2's track).
  - Metaphors, where there are any, come from one world: **railway switches and signals** (a signal arm, a single line with signals, a platform, a gantry, a single-line token, a gradient, a junction, a lever frame, mileposts, a level-crossing barrier, a route panel, a closed branch line). Plain diagram motion needs no metaphor and gets none.
  - Nothing repeats the signature devices of the earlier videos from this book (`REMOTION_GUIDE.md` §11 and their outlines): no conveyor, no glow on outliers, no line-to-curve morph, no residual squares, compass, see-saw, gears, knob or split-flap board. "Stamp green / red" is never a slide's main idea; verdicts are small ✓ and ✗ marks.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*); Appendix A.6 lists these.
  - **The five heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning, for a few seconds:
    - `white-balance`: the problem drifting: the whole picture's colour temperature drifts while the voice says the problem may drift (S3-1);
    - `drop-shadow`: the sign of wᵀx made physical: the positive half-plane lifts like a raised platform and casts its shadow on the negative half (S2-2);
    - `radial-wipe`: every angle tried: a line pivots through half a turn about the XOR square's centre and the wipe fills the swept fan with "wrong" (S4-3);
    - `lightning`: the contradiction: a spark jumps between "> 0" and "≤ 0" when the XOR conditions collide (S4-4);
    - `grayscale`: the field going quiet: the history line after 1969 drains to grey like a closed branch line, and colour returns with the 1980s (S5-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D on two slides). Effect parameters are not yet checked (Appendix C).
- **Mono rules:** 1/2, never ½; ⇒, never ⟹; subscripts as real subscripts (wⱼ, x₀, and `x_d` rendered with a true subscript d); ᵀ for transpose. The top-right corner stays clear while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:40 of recorded speech (699.9 s over 20 frames), about **11:53** with ~0.65 s per scene for tails and gaps. 6 sections, 20 slides. |
| **Assumed audience** | Someone who knows what a classifier and a regression are, has met vectors and the chain rule, and has heard of neural networks but never trained one by hand. |
| **Thesis** | A perceptron computes a weighted sum, y = wᵀx with x₀ = +1, which is a line, a plane or a hyperplane. Thresholded, it is a linear classifier; with a sigmoid it gives a probability, and K of them side by side with a softmax give K posteriors. It learns online: after each example, every weight moves by η (r − y) xⱼ, the same rule for regression, two classes and K classes. That rule learns AND and OR, but no line separates XOR: its four conditions contradict each other, and a line can label three points every way but never four. The way out is a new input, better learned than chosen: a hidden layer. |
| **One-line answer** | One unit is one hyperplane; learning is "nudge each weight by error times input"; and one line can't do XOR. |

**Terminology (all already in the recorded voiceover; shown when first said):**
- **Perceptron / unit:** the weighted sum of its inputs, with an extra input x₀ = +1 whose weight w₀ is the intercept (bias).
- **Threshold function** s(a): 1 if a > 0, else 0. **Sigmoid:** a smooth curve from 0 to 1. **Softmax:** exp of each output over the sum of all of them.
- **Linearly separable:** some line (hyperplane) puts the classes on opposite sides.
- **Online learning; learning factor** η; **gradient descent; stochastic gradient descent** (examples in random order).
- **Cross-entropy:** the error used with a sigmoid or softmax output.
- **VC dimension:** the most points a model can label every possible way (shown once, as the voice says "V-C").
- **Hidden layer:** units between the inputs and the output (named only, S5).

### Notation on screen
- Unit: `y = Σⱼ wⱼxⱼ + w₀ = wᵀx`, with `w = [w₀, w₁, …, w_d]ᵀ` and `x = [1, x₁, …, x_d]ᵀ`. One input: `y = wx + w₀`.
- Classifier: `s(a) = 1 if a > 0, else 0`; choose C₁ if `wᵀx > 0`, else C₂. Probability: `y = sigmoid(wᵀx) ≈ P(C₁ | x)`.
- K classes: `y = Wx`, W of size K × (d + 1); `yᵢ = exp oᵢ / Σₖ exp oₖ`.
- Errors: `E = 1/2 (r − y)²`; `E = −r log y − (1 − r) log(1 − y)`; `E = −Σᵢ rᵢ log yᵢ`.
- Updates: `∂E/∂wⱼ = −(r − y) xⱼ`; `Δwⱼ = η (r − y) xⱼ`; `Δwᵢⱼ = η (rᵢ − yᵢ) xⱼ`.
- Logic: `y = s(x₁ + x₂ − 1.5)` (AND), `y = s(x₁ + x₂ − 0.5)` (OR), `y = s(x₁ + x₂ − 2x₁x₂ − 1/2)` (XOR with the extra input x₁x₂).
- Never more than ~4 lines of text beside a diagram. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the rest of this series: near-black ground #16181d, warm ink #ebe7e0, dim ink #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for formulas and numbers.
- **The series' colour code** (from the old deck's vector kit, kept):
  - **blue #6aa9ff:** inputs and input vectors (x); class C₂ points;
  - **gold #ffbf5e:** weights and other scalars (w, η); class C₁ points;
  - **violet #b39dff:** the unit itself and weight matrices (Σ, W);
  - **cyan #5fd3e0:** measurements: errors' sizes, slopes, gauges;
  - **green #5fd99a:** a correct output, the trained line, checked answers;
  - **rose #ff6b6b:** wrong points, failed lines, the contradiction;
  - **slate #9aa3b5:** the bias input +1, grids, cards; **paper #c9ced6:** plain numbers.
- **The ground stays calm.** Rounded cards on the dark ground; the camera moves only where a slide says so.

### Recurring elements
1. **The unit.** Blue input circles on the left, wires carrying gold weight labels, one violet circle with Σ, an output wire. A slate +1 input at the bottom for the bias. Built in S0-1; returns in S2-1, S3-1, S4-1 and S5-1.
2. **The signal arm.** The output drawn as a small railway semaphore at the end of the output wire: arm raised = 1, lowered = 0. First labelled *illustration: the output as a signal arm, raised = 1* in S0-1. In S2-3 its arm is freed to sit at any angle (a probability). It lifts again in S2-2 and S4-1.
3. **The update card.** `Δwⱼ = η (r − y) xⱼ` in mono, with three labels under its factors: *learning factor · error · input*. Assembled in S3-2; carried in S3-3, S3-4, S3-5 and S5-2.
4. **The unit square.** The four Boolean inputs (0,0), (0,1), (1,0), (1,1) as corners of a square, filled for output 1 and hollow for 0, with its truth table beside it. Built in S4-1; used through S4-5 and in S5-1.
5. **The countdown ring.** Top right, 4 s, on the three pause beats only (S3.5, S4.2, S4.4). Nothing else is in the top-right corner while it is up.

### Running examples and data
- **The cold-open vote** (from the recorded voice): inputs 1, 0, 1 with weights 0.6, −0.4, 0.3 and bias weight −0.5; sum 0.4 > 0, output 1.
- **The 50-point sample** (computed, *one simulation*): 25 points of class C₁ around (1.0, 0.8) and 25 of C₂ around (−1.0, −0.6), standard deviation 0.55; online logistic updates with η = 0.1 from the deliberately poor start w = (0, 0.3, −0.6). The line after 0, 5, 20, 100 and 1,500 updates (1,500 = 30 passes); 100 % of the sample on its own side at the end (S2-2, S3-6).
- **The worked update** (pause 1): y = 0.8, r = 1, η = 0.5, x₂ = −2.
- **AND, OR and XOR** on the unit square (S4); the three-point and four-point labellings (S4-5); the extra input x₁x₂ (S5-1).

### Pause beats (4 s countdown ring each)
1. **S3.5, Which way does w₂ move?** y = 0.8, r = 1, x₂ = −2, η = 0.5: does w₂ go up or down, and by how much? *Down by 0.2: η(r − y)x₂ = 0.5 · 0.2 · (−2). Since x₂ is negative, a smaller w₂ raises the output.*
2. **S4.2, Weights for OR.** Which weights give OR? *y = s(x₁ + x₂ − 0.5).*
3. **S4.4, Weights for XOR?** Can you find w₀, w₁, w₂ for XOR? *No.* The four inequalities: w₀ ≤ 0, w₂ + w₀ > 0, w₁ + w₀ > 0, w₁ + w₂ + w₀ ≤ 0; adding the middle two gives w₁ + w₂ + w₀ > −w₀ ≥ 0, contradicting the last.

---

## S0. Cold open (~0.8 min) *[set-up; the unit of §11.2]*

**S0.1: A weighted vote**
- Three inputs, 1, 0 and 1, each with a weight, and one more input that is always +1 with a weight of its own.
- Multiply and add: `0.6·1 − 0.4·0 + 0.3·1 − 0.5 = 0.4`. Above zero, so the output is 1.
- That is the whole machine: multiply, add, compare with zero. The interesting part is where the weights come from.

*Voiceover (recorded, F01, 32.2 s; cues s1 10.16 · s2 24.72):*
> Three inputs come in: one, zero and one. Each has a weight, and there's one more input that is always plus one, with a weight of its own. {s1} Multiply each input by its weight, and add: zero point six, minus nothing, plus zero point three, minus zero point five. That's zero point four. It's above zero, so the answer is one. {s2} That's the whole machine: multiply, add, compare with zero. The interesting part is where the weights come from.

*Animation, slide S0-1 · A weighted vote*
- The unit (recurring element 1) builds from the left. On "one," (1.76 s) the first input circle fills with 1, on "zero" (2.48 s) the second shows 0, on "one." (3.28 s) the third shows 1. On "weight," (4.80 s) gold weights 0.6, −0.4 and 0.3 print along the three wires. On "always" (7.12 s) the slate +1 input slides in below; its weight −0.5 prints on "own." (9.20 s).
- **The device: a running total that climbs past zero.** Beside the unit stands a tall vertical bar with a zero mark across it. s1 (10.16 s): each product travels down its wire into the bar as the voice reads it: on "six," (14.28 s) the bar rises to 0.6; on "nothing," (15.20 s) the second wire sends a hollow 0 and the bar does not move; on "three," (17.04 s) it rises to 0.9; on "five." (18.88 s) it drops to 0.4, and the readout reads 0.4 on "four." (20.80 s).
- On "above" (21.76 s) the zero mark brightens under the bar's top. On "one." (23.60 s) the signal arm (recurring element 2, first appearance) at the end of the output wire swings up, and the output reads 1 in green. A small caption: *illustration: the output as a signal arm, raised = 1*.
- s2 (24.72 s): three captions set under the parts they name: *multiply* under the wires on "multiply," (26.40 s), *add* under the bar on "add," (27.36 s), *compare with 0* under the zero mark on "compare" (27.84 s). On "weights" (31.04 s) the four gold weights lift a few pixels and each gets a small "?": *where do these come from?*

**S0.2: Title: One Neuron, One Line**
- *One Neuron, One Line.*
- Four stops: the unit, called a perceptron; learning one example at a time; logic functions like AND and OR; and the simple problem it can't solve, where networks with layers begin.

*Voiceover (recorded, F02, 17.9 s; cues s1 2.48):*
> One Neuron, One Line. {s1} We'll build the unit, called a perceptron. We'll see how it learns, one example at a time. We'll use it on logic functions like AND and OR. And we'll find the simple problem it can't solve, which is where networks with layers begin.

*Animation, slide S0-2 · Title: One Neuron, One Line*
- The title sets in two halves, *One Neuron,* then *One Line*. On "Line." (1.52 s) the words *One Line* lower onto a single railway track (rails and sleepers, drawn in hairline) that runs the width of the screen.
- **The device: a single line with four signals.** s1 (2.48 s): four colour-light signals stand along the track, all red. Each turns green as its stop is named, its label setting beside it: on "unit," (3.12 s) *one unit: the perceptron*; on "learns," (6.16 s) *learning, one example at a time*; on "logic" (9.68 s) *logic functions: AND, OR*.
- On "can't" (14.24 s) the fourth signal stays red in front of a buffer stop: *the problem it can't solve*. On "layers" (16.72 s) a dashed branch leaves the line through a set of points just before the buffer stop, labelled *layers*. The branch stays dashed.

---

## S1. Why neurons (~1.4 min) *[§11.1, §11.1.1–11.1.2, pp. 357–362]*

**S1.1: Why look at brains**
- A brain has about 10¹¹ neurons, each connected to about 10⁴ others, all working at once; unlike a computer, it keeps memory and processing in the same place, in the connections.
- Three levels for any information processor: the computational theory (what is computed, and why), the representation and algorithm (how), and the hardware.
- A sparrow and an airplane obey the same aerodynamics on different hardware. Neural networks work at the middle level: they borrow the representation, not the feathers.

*Voiceover (recorded, F03, 44.2 s; cues s1 17.12 · s2 32.32):*
> Why would a learning machine look like a neuron? A brain has around ten to the eleven neurons, each connected to about ten thousand others, all working at once. And unlike a computer, it keeps memory and processing in the same place, in the connections. {s1} One useful way to think about this splits any information processor into three levels. The computational theory: what is being computed, and why. The representation and algorithm: how. And the hardware that runs it. {s2} A sparrow flaps its wings, and an airplane doesn't, but both obey the same aerodynamics. Neural networks work at the middle level: we borrow the representation, not the feathers.

*Animation, slide S1-1 · Why look at brains*
- A patch of about sixty small dots joined by many fine links, labelled *illustration*. On "eleven" (4.80 s) the caption *about 10¹¹ neurons*; on "thousand" (7.76 s) one dot's fan of links lights, *each linked to about 10⁴ others*. On "once." (9.76 s) every dot pulses in the same frame, not in a wave: *all at once*.
- On "computer," (11.44 s) a small computer sketch to the right: a processor box and a memory box, a bus between them. On "connections." (16.00 s) small gold marks appear along the brain patch's links themselves, and a caption: *memory in the connections*. The computer's two boxes stay apart.
- s1 (17.12 s): the patch clears and three stacked bands build from the top: on "computational" (22.72 s) *computational theory: what, and why*; on "representation" (27.04 s) *representation and algorithm: how*; on "hardware" (30.48 s) *hardware*.
- **The device: two columns that share a roof.** s2 (32.32 s): the bands become two columns, a sparrow outline over the left and an airplane outline over the right (*illustration*), their bottom cells *feathers, muscle* and *aluminium, engines*. On "same" (36.80 s) the two top cells slide together and merge into one band: *aerodynamics*. On "middle" (40.24 s) the middle band lights violet: *neural networks work here*. On "feathers." (43.52 s) the sparrow's *feathers* cell dims and stays behind.

**S1.2: Built for parallel hardware**
- Two kinds of parallel machine: every processor runs the same instruction on different data (easy to program, rarely fits the problem), or every processor runs its own program (general, hard to write).
- A neural network is a third kind: many simple processors all doing the same small sum, each with a little memory holding its own weights. Nobody programs the weights; the machine learns them from examples.
- Today, graphics processors do this: a network's sums are matrix products, run in parallel.

*Voiceover (recorded, F04, 40.9 s; cues s1 19.04 · s2 33.72):*
> There's also an engineering reason. Parallel machines come in two kinds. Either every processor runs the same instruction on different data, which is easy to program but rarely fits the problem. Or every processor runs its own program, which is general but hard to write. {s1} A neural network is a third kind: many simple processors, all doing the same small sum, each with a little memory holding its own weights. Nobody has to program the weights. The machine learns them from examples. {s2} Today, that's what graphics processors do: the sums of a network are matrix products, and they run in parallel.

*Animation, slide S1-2 · Built for parallel hardware*
- A 4 × 4 grid of slate processor squares (*illustration*). On "same" (7.20 s) one instruction card, *add*, is copied into all sixteen at once; on "data," (8.64 s) each square shows a different number beside the card. On "rarely" (11.36 s) three squares whose data needs a different step flash rose: *rarely fits*.
- On "own" (15.32 s) every square's card is replaced by a different one; on "hard" (17.60 s) the sixteen cards slide out and pile up beside the grid: *one program each: hard to write*.
- **The device: weights that fill themselves in.** s1 (19.04 s): on "simple" (22.08 s) the squares shrink into small violet circles, each showing the same tiny Σ. On "memory" (26.76 s) a small gold cell opens inside each circle. On "Nobody" (28.88 s) every cell shows "?". On "learns" (31.52 s) a few example dots drift through the grid and the "?"s turn into numbers, cell by cell, by "examples." (32.60 s). Caption: *neural instruction, multiple data*.
- s2 (33.72 s): on "graphics" (34.72 s) the circles' gold numbers reflow into the rows of a matrix W, with a blue vector x beside it; on "matrix" (38.12 s) the product `Wx` is written under them. On "parallel." (40.28 s) every row's result appears in the same frame.

---

## S2. The perceptron (~1.9 min) *[§11.2, pp. 362–366]*

**S2.1: The perceptron**
- The general unit: inputs x₁ … x_d, each with a weight; an extra input x₀ = +1 whose weight w₀ is the intercept. The output is the weighted sum, `y = Σⱼ wⱼxⱼ + w₀ = wᵀx`, both vectors including the extra 1.
- One input: `y = wx + w₀`, a line with slope w and intercept w₀. One perceptron can do a straight-line fit.
- More inputs: a plane, or a hyperplane in higher dimensions. A perceptron is linear regression, drawn as a network.

*Voiceover (recorded, F05, 43.1 s; cues s1 21.76 · s2 33.92):*
> Here's the general unit. Inputs x one to x d, each with a weight w. The extra input, x zero, is always plus one, and its weight, w zero, is the intercept. The output is the weighted sum, which we write compactly as w transpose x, with both vectors including that extra one. {s1} With a single input, y equals w x plus w zero: that's a line, with slope w and intercept w zero. So one perceptron can do a straight-line fit. {s2} With more inputs, the line becomes a plane, or a hyperplane in higher dimensions. A perceptron is linear regression, drawn as a network.

*Animation, slide S2-1 · The perceptron*
- The unit (recurring element 1) in its general form. On "Inputs" (1.76 s) blue circles x₁, x₂, …, x_d; on "weight" (4.80 s) gold w₁ … w_d on the wires; on "extra" (6.32 s) the slate x₀ = +1 slides in below; on "intercept." (12.00 s) its weight w₀ prints. On "sum," (14.64 s) the unit shows `y = Σⱼ wⱼxⱼ + w₀`.
- **The device: a column that tips over.** On "transpose" (17.36 s) the gold column of weights beside the unit tips 90° to lie as a row above the blue column x, and each wⱼ drops a short line to its xⱼ, pairing them: `wᵀx`. On "extra" (20.56 s) the 1 at the top of x and w₀ at the left of the row light together.
- s1 (21.76 s): a plot to the right, y against x, with three dots (*for example*). On "line," (26.88 s) the line draws through them; on "slope" (27.68 s) a small rise-over-run step on it is labelled w; on "intercept" (28.72 s) a dot where it crosses the y-axis, labelled w₀.
- s2 (33.92 s), CSS 3D: on "plane," (35.92 s) the plot tilts back, a second input axis x₂ grows out of it, and the line sweeps along that axis into a plane. On "hyperplane" (36.88 s) the caption *d inputs: a hyperplane (no picture)*. On "network." (42.32 s) the plane shrinks into the unit's output wire: *linear regression, drawn as a network*.

**S2.2: A line that classifies**
- To classify, threshold the output: `s(a) = 1 if a > 0, else 0`.
- `wᵀx = 0` is a line (a hyperplane) that splits the input space in two: on the positive side choose C₁, on the other side C₂.
- This works only if a line can separate the classes: the assumption is called linear separability.
- The scatter and its line are the computed 50-point sample and the line learned in S3.6 (*one simulation*).

*Voiceover (recorded, F06, 30.0 s; cues s1 8.56 · s2 21.92):*
> To classify, put a threshold on the output: s of a is one if a is above zero, and zero otherwise. {s1} The equation w transpose x equals zero is a line, or a hyperplane, and it splits the input space in two. On the positive side, choose class one; on the other side, class two. {s2} Of course, this only works if a line can separate the classes. That assumption is called linear separability, and we'll come back to it.

*Animation, slide S2-2 · A line that classifies*
- A small step graph of s(a), and the signal arm (recurring element 2) beside it, on "threshold" (1.68 s). On "one" (4.64 s) a dot slides right along the a-axis, crosses 0, and the arm swings up; on "otherwise." (7.44 s) it slides back past 0 and the arm drops.
- s1 (8.56 s): the computed sample, 25 gold C₁ points and 25 blue C₂ points (*one simulation*). On "line," (12.16 s) the green line `wᵀx = 0` draws across it; on "splits" (14.56 s) a hairline gap opens along the line, so the plane is two halves.
- **`drop-shadow`, the video's only one.** On "positive" (17.12 s) the positive half-plane lifts like a raised platform, its gold points riding up with it, and casts a soft shadow onto the lower half: *wᵀx > 0: choose C₁*. On "other" (19.84 s) the lower half, still at ground level, takes its label: *wᵀx < 0: choose C₂*. The platform settles back to ground by s2 (21.92 s); the effect runs about 5 s.
- s2 (21.92 s): on "separate" (24.24 s) one gold point (*for example*) is dropped deep among the blue ones; the line tries a small turn each way and cannot isolate it. On "separability," (27.68 s) the dropped point fades and the caption sets: *linearly separable: some line splits the classes*.

**S2.3: Probabilities and many classes**
- For a probability instead of a yes or no, replace the threshold with a sigmoid: its output runs smoothly from 0 to 1 and estimates `P(C₁ | x)`.
- For K classes, K perceptrons side by side read the same inputs, each with its own weight vector; together they form the weight matrix W, and `y = Wx`.
- The softmax turns the outputs into probabilities, `yᵢ = exp oᵢ / Σₖ exp oₖ`; it needs every output at once. If K < d, the same layer is a linear map into fewer dimensions.

*Voiceover (recorded, F07, 42.6 s; cues s1 12.24 · s2 25.92 · s3 36.88):*
> If we want a probability rather than a yes or no, replace the threshold with a sigmoid. Its output runs smoothly from zero to one, and estimates the probability of class one. {s1} For K classes, put K perceptrons side by side, all reading the same inputs. Each has its own weight vector, and together they form a weight matrix W, so the outputs are W times x. {s2} To turn those into probabilities, pass them through the softmax: the exponential of each output, divided by the sum over all of them. That needs every output at once. {s3} And if K is smaller than d, the same layer is simply a linear map into fewer dimensions.

*Animation, slide S2-3 · Probabilities and many classes*
- The signal arm of S2-2 again. On "sigmoid." (5.04 s) its stop-pins drop out: the arm is free to sit at any angle. On "smoothly" (7.32 s) a dot travels along the a-axis from −6 to 6 and traces the sigmoid point by point while the arm turns from flat to raised in step with the dot's height. On "probability" (10.24 s) the caption `y = sigmoid(wᵀx) ≈ P(C₁ | x)`.
- **The device: a signal gantry.** s1 (12.24 s): on "side" (14.80 s) a gantry spans K parallel tracks with one signal over each (*illustration*); each signal is a perceptron. On "same" (16.64 s) wires from one shared column of inputs x₀ … x_d fan out to every signal; on "own" (18.84 s) each signal's row of gold weights prints along its wires. On "matrix" (21.52 s) the K rows slide together into one bracketed block, W, K × (d + 1); on "times" (24.48 s) `y = Wx`.
- s2 (25.92 s): K output bars (values *for example*). On "exponential" (30.08 s) each bar grows to the height of exp oᵢ, the tallest pulling far ahead; on "divided" (31.84 s) the bars are scaled down and stack into one column of height 1. On "every" (35.04 s) a bracket spans all K bars: *needs every output at once*.
- s3 (36.88 s): on "smaller" (37.76 s) the inputs show as d = 5 blue dots on the left and the outputs as K = 2 on the right (*for example*); on "fewer" (41.52 s) the five lines into the layer converge on the two outputs: *a linear map to fewer dimensions*.

---

## S3. Learning online (~3.6 min) *[§11.3, pp. 366–371]*

**S3.1: Learning one example at a time**
- The weights could be solved for all at once, but networks usually learn online, one example at a time: no need to store the data; the problem may drift (a speech recogniser adapting to its user); a robot's sensors may wear.
- Examples arrive one after another, and after each one every weight moves a little, without forgetting what came before.
- Which way: downhill on the error for that one example, gradient descent, with step size η, the learning factor, shrunk over time so the weights settle. Random order is stochastic gradient descent; scale the inputs to a similar range, since one η serves every weight.

*Voiceover (recorded, F08, 48.7 s; cues s1 19.28 · s2 27.36 · s3 38.48):*
> Where do the weights come from? We could solve for them all at once. But networks usually learn online, one example at a time, and there are good reasons. You don't have to store the data. The problem may drift, like a speech recogniser adapting to its user. And a robot's sensors may wear. {s1} So examples arrive one after another, and after each one, every weight moves a little, without forgetting what came before. {s2} Which way? Downhill on the error for that one example: gradient descent, with a step size eta, the learning factor, which we shrink over time so the weights settle. {s3} Visiting the examples in random order is called stochastic gradient descent. And it helps to scale the inputs to a similar range, since one eta serves every weight.

*Animation, slide S3-1 · Learning one example at a time*
- Three pills set in turn. On "store" (10.80 s) *no stored data*: a data table beside the unit folds away.
- **`white-balance`, the video's only one.** On "drift," (12.92 s) *the problem drifts*, and the whole picture's colour temperature drifts slowly from cool to warm while a small speech waveform under the pill changes its shape; it drifts back to neutral by "user." (15.84 s), about 3 s in all. On "wear." (18.24 s) the third pill, *sensors wear*: a small sensor dial's zero mark creeps off true.
- **The device: a single-line token.** s1 (19.28 s): the unit, with a small token slot on its input side. On "arrive" (20.12 s) a token marked (xᵗ, rᵗ) drops into the slot, *one at a time, like a single-line token (illustration)*; on "every" (23.20 s) the unit's gold weight readouts each tick by a small amount. On "forgetting" (25.44 s) the token is ejected and fades, while the weights keep their new values: *the weights carry the memory*.
- s2 (27.36 s): on "Downhill" (28.48 s) a gradient profile (the error of this one example against one weight) with a small wagon at the current weight; the wagon rolls one step down. On "eta," (33.68 s) the step's length is labelled η. On "shrink" (35.88 s) the next steps come shorter and shorter, and on "settle." (37.60 s) the wagon stops at the bottom.
- s3 (38.48 s): on "random" (39.84 s) a queue of four tokens shuffles its order: *stochastic gradient descent*. On "scale" (44.24 s) two input bars, one running to 1,000 and one to 1, rescale to the same length (*for example*); on "one" (46.72 s) a single η label spans both.

**S3.2: The update for regression**
- On one example, with desired output r and actual output y, the error is `E = 1/2 (r − y)²`.
- Its slope with respect to weight j is `∂E/∂wⱼ = −(r − y) xⱼ`.
- Step against the slope: `Δwⱼ = η (r − y) xⱼ`, learning factor × error × input.

*Voiceover (recorded, F09, 29.0 s; cues s1 10.80 · s2 17.28):*
> Take regression first. On one example, with desired output r and actual output y, the error is one half of r minus y, squared. {s1} The slope of that error with respect to weight j is minus r minus y, times x j. {s2} Step against the slope, and the update is: delta w j equals eta, times r minus y, times x j. Learning factor, times the error, times the input.

*Animation, slide S3-2 · The update for regression*
- A number line: on "desired" (3.28 s) r is marked on it, on "actual" (5.20 s) y. On "error" (7.20 s) `E = 1/2 (r − y)²` sets above; on "squared." (9.80 s) the parabola of E against y draws, bottoming at y = r, with the current y as a cyan dot on it.
- s1 (10.80 s): on "slope" (10.96 s) a short tangent sits at the dot. On "weight" (12.80 s) the horizontal axis is relabelled from y to wⱼ (y moves by xⱼ for each unit of wⱼ) and the parabola rescales to match. On "minus" (14.00 s) the derivative sets: `∂E/∂wⱼ = −(r − y) xⱼ`, with an arrow along the axis pointing uphill.
- **The device: the minus sign carried into the arrow.** s2 (17.28 s): on "against" (17.60 s) the leading minus sign lifts out of the derivative, travels to the arrow and, as it lands, the arrow swings round to point downhill; the formula is left without its minus. On "delta" (20.16 s) the update assembles from the left: `Δwⱼ = η (r − y) xⱼ`.
- The update card (recurring element 3) is born: brackets under its factors label them on "Learning" (25.92 s) *learning factor*, on "error," (27.44 s) *error*, on "input." (28.40 s) *input*.

**S3.3: The same rule for classes**
- For classification the output and the error change, but the update doesn't.
- Two classes: a sigmoid output and the cross-entropy `E = −r log y − (1 − r) log(1 − y)`; the slope gives exactly the same form, `Δwⱼ = η (r − y) xⱼ`.
- K classes: a softmax and its cross-entropy `E = −Σᵢ rᵢ log yᵢ`; again `Δwᵢⱼ = η (rᵢ − yᵢ) xⱼ`. Three different models, one rule.

*Voiceover (recorded, F10, 35.8 s; cues s1 5.04 · s2 22.80):*
> For classification, the output and the error change, but watch the update. {s1} With two classes, the output is a sigmoid, and the error is the cross-entropy: minus r log y, minus one minus r, log of one minus y. Work out the slope, and the update is exactly the same form: eta, times r minus y, times x j. {s2} With K classes, a softmax and its cross-entropy: and again, delta w i j is eta, times r i minus y i, times x j. Three different models, one rule.

*Animation, slide S3-3 · The same rule for classes*
- **The device: three tracks merging at a junction.** The update card (recurring element 3) sits at the right end of a single main line. The top track already runs into it, labelled *regression: y = wᵀx, E = 1/2 (r − y)²*. On "update." (4.08 s) the card brightens.
- s1 (5.04 s): a second track below, its own model written along it: on "sigmoid," (7.12 s) `y = sigmoid(wᵀx)`; on "cross-entropy:" (8.88 s) `E = −r log y − (1 − r) log(1 − y)`. On "slope," (16.00 s) its update appears at the track's end; on "same" (18.08 s) the points at the junction throw and the track joins the main line: its update is the same card.
- s2 (22.80 s): a third track: on "softmax" (24.24 s) `yᵢ = exp oᵢ / Σₖ exp oₖ`, `E = −Σᵢ rᵢ log yᵢ`. On "again," (26.68 s) its points throw; on "delta" (27.28 s) the card shows its indexed form beneath, `Δwᵢⱼ = η (rᵢ − yᵢ) xⱼ`.
- On "Three" (33.44 s) the three tracks light from their left ends to the junction; on "rule." (35.20 s) only the main line and its card stay lit.

**S3.4: Reading the rule**
- No error, no change: if r − y = 0, nothing moves.
- Output too small: r − y > 0, so a weight on a positive input goes up and a weight on a negative input goes down, and both push the output up. Too large, and everything reverses.
- The bigger the input, the bigger the change to its weight; an input near zero barely affects the output, so its weight barely moves.
- η sets the pace: too big, and the weights chase the latest example (a very short memory); too small, and learning takes forever.

*Voiceover (recorded, F11, 41.1 s; cues s1 1.60 · s2 7.36 · s3 22.88 · s4 31.20):*
> Let's read the rule. {s1} If the output is already right, r minus y is zero, and nothing changes. {s2} If the output is too small, r minus y is positive. Then a weight on a positive input goes up, and a weight on a negative input goes down, and both changes push the output up. Too large, and everything reverses. {s3} The bigger the input, the bigger the change to its weight: an input near zero barely affects the output, so its weight barely moves. {s4} And eta sets the pace. Too big, and the weights chase the latest example, like a very short memory. Too small, and learning takes forever.

*Animation, slide S3-4 · Reading the rule*
- **The device: a signal-box lever frame.** On "rule." (0.64 s) the update card sits at the top. Below it, a row of four levers, one per weight, each with its input value on a plate, *x = +1, −1, +2, 0.1 (for example)*, and an output needle on the right with the target r marked (*illustration*).
- s1 (1.60 s): on "zero," (5.04 s) the card's (r − y) reads 0; on "nothing" (5.92 s) the levers stay where they are and each plate reads Δw = 0.
- s2 (7.36 s): on "small," (8.48 s) the needle sits below the target; on "positive." (10.48 s) (r − y) reads +. On "up," (13.68 s) the levers on positive inputs move up a notch; on "down," (16.24 s) the lever on −1 moves down a notch. On "push" (18.16 s) the needle rises toward the target. On "reverses." (21.60 s) faint arrows on every lever turn the other way, *too large: all reversed*.
- s3 (22.88 s): on "bigger" (23.00 s) the lever on +2 moves two notches while the lever on 0.1 barely twitches; on "barely" (27.60 s) the 0.1 plate brightens.
- s4 (31.20 s): a trace of one weight over successive updates. On "big," (33.68 s) with a large η it jumps after every example, zigzagging after the latest one; on "memory." (37.52 s) the caption *very short memory*. On "small," (38.64 s) with a tiny η a second trace creeps; on "forever." (40.40 s) it reaches the right edge still far from the target.

**S3.5: Pause: which way does w₂ move?**
- The output is 0.8, the target is 1, the learning factor is 0.5, and input two is −2. Does w₂ go up or down, and by how much? *[countdown ring, 4 s]*
- Reveal: down, by 0.2: `Δw₂ = 0.5 · 0.2 · (−2) = −0.2`.
- It sounds backwards, since the output was too small; but x₂ is negative, so a smaller w₂ makes the product w₂x₂ larger, and the output goes up.

*Voiceover (recorded, F12, 36.7 s; cues s1 18.02; gap 4.0 s at 14.03):*
> Your turn. The output is zero point eight, the target is one, the learning factor is zero point five, and input two is minus two. Does w two go up or down, and by how much? <gap 4> {s1} Down, by zero point two: zero point five, times zero point two, times minus two. That sounds backwards, since the output was too small. But x two is negative, so making its weight smaller makes the product larger, and the output goes up.

*Animation, slide S3-5 · Pause: which way does w₂ move?*
- A question card, centred, builds as the values are read: on "eight," (2.80 s) `y = 0.8`; on "one," (4.48 s) `r = 1`; on "five," (7.12 s) `η = 0.5`; on "two." (9.60 s) `x₂ = −2`. On "down," (12.32 s) the question: *Does w₂ go up or down, and by how much?*
- The countdown ring (recurring element 5) empties from 14.03 s to 18.02 s, top right, the only thing that moves.
- s1 (18.02 s): on "Down," (18.02 s) a rose arrow points down beside w₂: `Δw₂ = −0.2`. The arithmetic builds a factor at a time: on "five," (21.86 s) `0.5`, on "two," (23.46 s) `× 0.2`, on "minus" (24.62 s) `× (−2) = −0.2`.
- **The device: two number lines coupled the wrong way round.** On "backwards," (26.74 s) two number lines appear, the top for w₂, the bottom for the product w₂x₂, starting at w₂ = 0.5 and w₂x₂ = −1.0 (*for example*). On "smaller" (32.66 s) the top dot slides left by 0.2 and, linked to it, the bottom dot slides right by 0.4, to −0.6. On "up." (36.02 s) a small output gauge nudges up from 0.8.

**S3.6: Watching it learn**
- The rule at work on 50 points, from a line that starts in a poor position (*one simulation*).
- After 5 updates it has already turned; after 20 it is roughly in place; after 100 it is close; after 1,500 (30 passes through the data) every point is on its own side.
- Nobody solved an equation: each example just nudged the line a little.

*Voiceover (recorded, F13, 25.3 s; cues s1 5.84 · s2 11.44 · s3 13.76):*
> Here's the rule at work, on fifty points. The line starts in a poor position. {s1} After five updates it has already turned, and after twenty it's roughly in place. {s2} After a hundred, it's close. {s3} After fifteen hundred, which is thirty passes through the data, every point is on its own side. Nobody solved an equation. Each example just nudged the line a little.

*Animation, slide S3-6 · Watching it learn*
- The computed sample (gold C₁, blue C₂, *one simulation*) on "points." (2.16 s). On "poor" (4.56 s) the starting line, dashed rose, w = (0, 0.3, −0.6); the points on its wrong side get small rose rings.
- **The device: mileposts along a track of updates.** Under the plot, a track whose distance is the number of updates on a log scale, with mileposts at 5, 20, 100 and 1,500 and a marker at 0. The line moves through every computed update, not an interpolation, as the marker runs. s1 (5.84 s): on "five" (6.28 s) the marker runs to post 5 and the line turns; on "twenty" (8.96 s) it runs on to post 20, and most rose rings go out.
- s2 (11.44 s): on "hundred," (11.84 s) the marker reaches post 100.
- s3 (13.76 s): on "fifteen" (14.16 s) the marker runs to post 1,500 and the line becomes solid green; on "thirty" (15.68 s) thirty small lap ticks show along the last stretch: *30 passes*. On "every" (17.76 s) the last rose ring goes out: *100 % of this sample on its own side*.
- On "Nobody" (20.56 s) a dim card `solve for w` appears and stays blank. On "nudged" (23.84 s) one last update replays slowly: one point blinks, and the line shifts by a hair.

---

## S4. Boolean functions (~2.8 min) *[§11.4, pp. 371–372]*

**S4.1: AND, as a classifier**
- Logic functions have 0/1 inputs and a 0/1 output, so each is a two-class problem. AND is 1 only when both inputs are 1.
- A perceptron with weights 1 and 1 and bias −1.5 does it: `y = s(x₁ + x₂ − 1.5)`. Only 1 + 1 clears the threshold.
- Geometrically, the line `x₁ + x₂ = 1.5` cuts off the corner (1, 1) from the other three.

*Voiceover (recorded, F14, 35.0 s; cues s1 13.68 · s2 27.20):*
> Logic functions are a neat test. Their inputs are zeros and ones, and so is the output, so each is a two-class problem. Here's the AND function: one only when both inputs are one. {s1} A perceptron with weights one and one, and a bias of minus one point five, does it: y equals s of x one plus x two minus one point five. Only one plus one clears the threshold. {s2} Geometrically, the line x one plus x two equals one point five cuts off the corner one, one from the other three.

*Animation, slide S4-1 · AND, as a classifier*
- The unit square (recurring element 4) and its truth table: on "zeros" (3.52 s) the four input rows; on "AND" (9.36 s) the output column 0, 0, 0, 1; on "both" (11.84 s) the (1, 1) corner fills.
- s1 (13.68 s): the unit (recurring element 1): on "weights" (14.64 s) gold 1 and 1; on "bias" (16.40 s) −1.5 on the +1 wire; on "s" (20.24 s) `y = s(x₁ + x₂ − 1.5)`.
- **The device: a level-crossing barrier at the threshold.** On "Only" (24.36 s) a small column rises from each corner of the square to the height of its sum x₁ + x₂ (0, 1, 1, 2), and a barrier arm lies across all four at height 1.5. On "clears" (25.68 s) only the (1, 1) column reaches above the arm, and the signal arm (recurring element 2) lifts.
- s2 (27.20 s): on "Geometrically," (27.20 s) the columns fold flat; on "line" (28.32 s) the points of the square where the sum is exactly 1.5 trace out the line `x₁ + x₂ = 1.5`, from (0.5, 1) to (1, 0.5). On "corner" (32.64 s) the small triangle round (1, 1) tints green; on "three." (34.40 s) the rest of the square tints the other way.

**S4.2: Pause: weights for OR**
- OR is 1 when either input is 1. Which weights would make a perceptron compute it? *[countdown ring, 4 s]*
- Reveal: keep both weights at 1 and move the threshold down: `y = s(x₁ + x₂ − 0.5)`. Any single 1 clears it; only (0, 0) stays below.
- The line has slid down to `x₁ + x₂ = 0.5`, cutting off just that corner.

*Voiceover (recorded, F15, 28.5 s; cues s1 11.00; gap 4.0 s at 7.00):*
> Now you. OR is one when either input is one. Which weights would make a perceptron compute it? <gap 4> {s1} Keep both weights at one, and move the threshold down: y equals s of x one plus x two minus zero point five. Now any single one clears it, and only zero, zero stays below. The line has slid down to cut off just that corner.

*Animation, slide S4-2 · Pause: weights for OR*
- The unit square with the OR table: on "OR" (1.36 s) the rows; on "either" (2.64 s) the output column 0, 1, 1, 1, and three corners fill. On "weights" (4.72 s) the question card: *Which weights make a perceptron compute OR?*
- The countdown ring empties from 7.00 s to 11.00 s, the only thing that moves.
- s1 (11.00 s), **callback to S4-1's barrier:** on "Keep" (11.00 s) the weights 1 and 1 stay on the unit; on "threshold" (13.52 s) the barrier arm lowers from 1.5 to 0.5 over the four columns. On "five." (19.24 s) `y = s(x₁ + x₂ − 0.5)`.
- On "clears" (21.80 s) three columns now stand above the arm; on "stays" (23.96 s) the (0, 0) column, height 0, stays below. On "slid" (25.88 s) the line on the square slides from `x₁ + x₂ = 1.5` down to `x₁ + x₂ = 0.5`; on "corner." (27.92 s) the small triangle round (0, 0) is the only part left on the 0 side.

**S4.3: XOR**
- Exclusive or is 1 when the inputs differ and 0 when they agree: the ones sit on one diagonal of the square, the zeros on the other.
- Try a line: each one gets three corners right and one wrong.
- However you place it, a straight line can't put the two filled corners on one side and the two empty corners on the other.

*Voiceover (recorded, F16, 24.2 s; cues s1 10.72 · s2 17.28):*
> Now exclusive or: one when the inputs differ, zero when they agree. The ones sit on one diagonal of the square, and the zeros on the other. {s1} Try a line. This one gets three right and one wrong. So does this one, and this one. {s2} However you place it, a straight line can't put the two filled corners on one side and the two empty corners on the other.

*Animation, slide S4-3 · XOR*
- The unit square with the XOR table: on "differ," (3.52 s) the output column 0, 1, 1, 0; on "diagonal" (7.44 s) the filled corners (0, 1) and (1, 0), joined by a faint diagonal; on "other." (9.84 s) the hollow corners' diagonal.
- s1 (10.72 s): on "line." (11.04 s) a first candidate line; on "wrong." (14.00 s) the one corner on the wrong side gets a rose ring. On "this" (15.28 s) a second line, its own wrong corner ringed; on "this" (16.32 s) a third.
- **`radial-wipe`, the video's only one.** s2 (17.28 s): on "However" (17.28 s) a line pinned at the square's centre swings through half a turn, and the wipe fills the fan it sweeps with rose, every angle it passes marked as failed, complete by "put" (19.76 s). Caption: *any angle, any offset: some corner is on the wrong side*.
- On "filled" (20.32 s) the two filled corners pulse together; on "empty" (22.64 s) the two hollow ones. They stay on opposite diagonals.

**S4.4: Pause: weights for XOR?**
- Can you find any three weights that make a perceptron compute XOR? *[countdown ring, 4 s]*
- No. Each row demands something: (0, 0) ⇒ w₀ ≤ 0; (0, 1) ⇒ w₂ + w₀ > 0; (1, 0) ⇒ w₁ + w₀ > 0; (1, 1) ⇒ w₁ + w₂ + w₀ ≤ 0.
- Add the middle two: w₁ + w₂ + 2w₀ > 0, so w₁ + w₂ + w₀ > −w₀ ≥ 0, which contradicts the last condition. No weights exist.

*Voiceover (recorded, F17, 54.4 s; cues s1 9.87 · s2 36.43; gap 4.0 s at 5.88):*
> Before we prove it: can you find any three weights that make a perceptron compute ex-or? <gap 4> {s1} You can't, and here's why. Each row of the table demands something. Zero, zero must give zero, so w zero is at most zero. Zero, one must give one, so w two plus w zero is positive. One, zero: w one plus w zero is positive. And one, one: w one plus w two plus w zero is at most zero. {s2} Add the two middle conditions: w one plus w two plus two w zero is positive. So w one plus w two plus w zero is bigger than minus w zero, which is at least zero. That contradicts the last condition. No weights exist.

*Animation, slide S4-4 · Pause: weights for XOR?*
- The question card on "weights" (2.96 s): *Can you find w₀, w₁, w₂ so that s(w₀ + w₁x₁ + w₂x₂) computes XOR?* The countdown ring empties from 5.88 s to 9.87 s, the only thing that moves.
- s1 (9.87 s): the XOR table on "row" (12.59 s). Each row's condition sets on a plate beside it as it is read, and the matching corner of the small unit square lights: on "most" (18.99 s) `w₀ ≤ 0`; on "positive." (25.43 s) `w₂ + w₀ > 0`; on "positive." (29.71 s) `w₁ + w₀ > 0`; on "most" (35.07 s) `w₁ + w₂ + w₀ ≤ 0`.
- s2 (36.43 s): on "Add" (36.43 s) the two middle plates slide together into one: on "positive." (42.31 s) `w₁ + w₂ + 2w₀ > 0`. On "bigger" (46.67 s) it rewrites as `w₁ + w₂ + w₀ > −w₀`; on "least" (49.23 s) the first plate slides beneath it and turns into `−w₀ ≥ 0`, so the line reads `w₁ + w₂ + w₀ > −w₀ ≥ 0`.
- **`lightning`, the video's only one.** On "contradicts" (50.79 s) a bolt jumps between this line's `> … ≥ 0` and the last plate's `≤ 0`, about 1.5 s. On "No" (52.91 s) a rose ✗ and the caption *no weights exist*.

**S4.5: Three points, not four**
- Take any three points not on one line: however you label them, some line separates the labels, all eight ways.
- No set of four points in the plane can be labelled every possible way by a line: a line's VC dimension is three.
- Two binary inputs give four cases, so some labelling must be out of reach, and XOR is one of them.

*Voiceover (recorded, F18, 27.0 s; cues s1 10.64):*
> There's a general reason. Take any three points that aren't on one line. Whatever way you label them, some line separates the labels: all eight ways. {s1} But no set of four points in the plane can be labelled every possible way by a line. In the jargon, a line's V-C dimension is three. With two binary inputs there are four cases, so some labelling must be out of reach, and ex-or is one of them.

*Animation, slide S4-5 · Three points, not four*
- **The device: a route panel whose lamps light only for routes that can be set.** Three points in a triangle. On "label" (5.76 s) a panel of 8 lamps appears, each lamp a tiny copy of the triangle with one of the 8 labellings (*illustration*). On "separates" (7.36 s) the lamps light one by one, each showing the line that splits its labels; on "eight" (9.36 s) the last lamp lights: *8 of 8*.
- s1 (10.64 s): on "four" (11.44 s) the points become the four corners of the square and the panel grows to 16 lamps. On "labelled" (13.00 s) the lamps light one by one, each with its line; on "line." (14.80 s) the count stops: *14 of 16*, two lamps dark.
- On "V-C" (17.36 s) the caption *VC dimension of a line in the plane: 3*. On "four" (21.56 s) the square's four corners pulse once: *four cases*. On "ex-or" (25.36 s) one of the two dark lamps brightens its outline and shows its pattern, the XOR labelling; the other dark lamp is its opposite.

---

## S5. Outro (~1.1 min) *[§11.4 end, §11.12 Notes, pp. 372, 403–404]*

**S5.1: The way out**
- One way past one line: invent a new input. Add x₁x₂, and XOR becomes separable: `y = s(x₁ + x₂ − 2x₁x₂ − 1/2)` gets all four rows right.
- Choosing extra inputs by hand doesn't scale; better to put a layer of units in the middle, and learn them.
- History: the perceptron's learning rule dates from the late 1950s. In 1969, Minsky and Papert showed its limits, XOR among them, and with no way to train a hidden layer the field went quiet. It woke up in the 1980s, with backpropagation.

*Voiceover (recorded, F19, 42.6 s; cues s1 17.44 · s2 24.88):*
> So how do we get past one line? One way is to invent a new input. Add x one times x two, and ex-or becomes separable: s of x one plus x two minus two x one x two minus a half gets all four rows right. {s1} But choosing those extra inputs by hand doesn't scale. Better to put a layer of units in the middle, and learn them. {s2} That took a while. The perceptron's learning rule dates from the late nineteen fifties. In nineteen sixty nine, Minsky and Papert showed its limits, ex-or among them, and with no way to train a hidden layer, the field went quiet. It woke up in the nineteen eighties, with backpropagation.

*Animation, slide S5-1 · The way out*
- The unit with the XOR square beside it. On "invent" (3.76 s) a new input circle joins the unit; on "times" (6.64 s) it is labelled x₁x₂ and the table gains a column: 0, 0, 0, 1.
- **The device: a corner lifted into a third dimension.** On "separable:" (9.12 s), in CSS 3D, the square tilts back and the corner (1, 1) rises along a new axis to height x₁x₂ = 1. On "s" (10.16 s) the formula `y = s(x₁ + x₂ − 2x₁x₂ − 1/2)`; a flat plane slides in between the raised corner and the two filled corners. On "right." (16.48 s) all four corners get small green ✓s, and the square settles flat again.
- s1 (17.44 s): on "hand" (19.28 s) the x₁x₂ input is tagged *chosen by hand*. On "layer" (21.96 s) it is replaced by a small middle layer of two units between the inputs and the output (*illustration*); on "learn" (23.68 s) its tag reads *learned*.
- **`grayscale`, the video's only one.** s2 (24.88 s): a timeline drawn as a railway line. On "fifties." (29.28 s) its first station: *late 1950s: the perceptron's learning rule*. On "nine," (31.24 s) *1969*; on "Minsky" (31.72 s) *Minsky and Papert: its limits, XOR among them*. On "no" (35.60 s) the line after 1969 starts to drain of colour, grey by "quiet." (38.24 s), like a closed branch line; on "woke" (39.48 s) colour floods back along it, and on "backpropagation." (41.36 s) the last station sets: *1980s: backpropagation*.

**S5.2: One neuron, one line**
- A perceptron is a weighted sum, which is one hyperplane.
- It learns one example at a time, by nudging each weight by η × error × its input.
- It can learn AND and OR, but no single line will ever do XOR. For that, you need a hidden layer, and a way to train it.

*Voiceover (recorded, F20, 20.4 s; cues s1 16.96):*
> So: a perceptron is a weighted sum, which is one hyperplane. It learns one example at a time, by nudging each weight by eta, times the error, times its input. And it can learn AND and OR, but no single line will ever do ex-or. {s1} For that, you need a hidden layer, and a way to train it.

*Animation, slide S5-2 · One neuron, one line*
- Three takeaway lines set one at a time: on "weighted" (2.00 s) *a weighted sum: one hyperplane*; on "nudging" (7.36 s) the update card (recurring element 3), `Δwⱼ = η (r − y) xⱼ`, with *one example at a time*; on "AND" (12.48 s) *AND, OR: yes*; on "ex-or." (15.84 s) *XOR: no single line* with a small ✗.
- **Callback to S0-2's track:** s1 (16.96 s), the single line with its four signals returns along the bottom, the fourth still red at the buffer stop. On "hidden" (18.08 s) the points before the buffer stop throw toward the dashed branch, which turns solid: *a hidden layer*; on "train" (19.80 s) beside it, *and a way to train it*. The title *One Neuron, One Line* stands above.

---

## Appendix A: Facts and corrections

1. **Corrections from the chapter outline.** The eight corrections in `multilayer-perceptrons/OUTLINE.md` ("Corrections and refinements to the source") all concern sections 11.5–11.11 (universal approximation, word2vec, autoencoders, overtraining, the digits network). None bears on this video, and nothing on screen here touches those topics. The softened wording "work much the same" (sigmoid versus tanh) is not used here either.
2. **The 50-point sample** (`src/data.py`, Part 1): `rng = default_rng(3)`; class C₂ (r = 0) 25 points from 𝒩((−1.0, −0.6), 0.55²I), class C₁ (r = 1) 25 points from 𝒩((1.0, 0.8), 0.55²I). Online updates `w ← w + η (r − sigmoid(wᵀx)) x` with η = 0.1 and the start w = (0, 0.3, −0.6), 30 epochs, each in a fresh random order (`default_rng(100 + epoch)`), 1,500 updates in all. Snapshots (w₀, w₁, w₂): 0: (0, 0.3, −0.6); 5: (0.05, 0.401, −0.45); 20: (0.012, 0.972, −0.074); 100: (0.005, 1.947, 0.71); 1,500: (0.473, 4.395, 2.928). Accuracy on the sample at the end: 1.0. S3-6 shows the line at every update, so the build recomputes all 1,500 weight vectors with the same seeds (Appendix C); S2-2's line is the 1,500-update line.
3. **The worked update** (`data.py`, `p1['worked']`): y = 0.8, r = 1, x = (1, 2, −2), η = 0.5 ⇒ Δw = (0.1, 0.2, −0.2). Only Δw₂ = −0.2 is on screen, because only input two is asked about. S3-5's number lines start from w₂ = 0.5 (*for example*): the product moves from −1.0 to −0.6, a change of +0.4 = (−0.2)(−2) whatever w₂'s start.
4. **Logic functions** (checked by hand, s(a) = 1 if a > 0): AND with (w₀, w₁, w₂) = (−1.5, 1, 1): sums −1.5, −0.5, −0.5, 0.5 ⇒ 0, 0, 0, 1. OR with (−0.5, 1, 1): −0.5, 0.5, 0.5, 1.5 ⇒ 0, 1, 1, 1. XOR with x₁x₂ and `s(x₁ + x₂ − 2x₁x₂ − 1/2)`: −0.5, 0.5, 0.5, −0.5 ⇒ 0, 1, 1, 0. The XOR inequalities and their sum are as in the pause beat; the threshold's "> 0" makes the 0-rows "≤ 0".
5. **Labellings a line can make** (computed by brute force over line directions, scratch check): three points in a triangle, 8 of 8; the four corners of the square, 14 of 16, the two out of reach being XOR (0, 1, 1, 0) and its opposite (1, 0, 0, 1). S4-5's lamp counts are these.
6. **Illustrations, labelled on screen:** the signal arm (S0-1, recurring); the single line with four signals and the buffer stop (S0-2, S5-2); the neuron patch, the computer sketch, the sparrow and the airplane (S1-1); the processor grid and its cards (S1-2); the three example dots (S2-1); the dropped gold point (S2-2); the gantry, the softmax bar values, d = 5 and K = 2 (S2-3); the waveform, the sensor dial, the token, the wagon on its gradient and the two input ranges (S3-1); the lever frame and its input values (S3-4); the starting value w₂ = 0.5 (S3-5); the update mileposts (S3-6); the barrier (S4-1, S4-2); the route panel (S4-5); the two-unit middle layer and the branch-line timeline (S5-1).
7. **Dates.** The voice says "the late nineteen fifties", "nineteen sixty nine" and "the nineteen eighties"; the screen says the same (late 1950s, 1969, 1980s). The old outline's 1986 for backpropagation is correct but not shown, to match the voice.
8. **Brain figures** (§11.1.1): about 10¹¹ neurons, each with about 10⁴ connections, as the source and voice say.

## Appendix B: Pronunciation (as recorded)

The voiceover is final. This records the spoken forms used, from `part1/tools/gen-narr.mjs` (`SPOKEN`) and `part1/narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| XOR | "ex-or" (and "exclusive or" once) | F16 ("exclusive or"), F17, F18, F19, F20 |
| VC | "V-C" | F18 |
| η | "eta" | F08, F09, F10, F11, F20 |
| AND, OR | "the AND function", "AND and OR", "OR" (never "ANDs", "ORs", "ANDed") | F02, F14, F15, F20 |
| wᵀx | "w transpose x" | F05, F06 |
| x₀, w₀ | "x zero", "w zero" | F05, F17 |
| x₁ … x_d | "x one to x d" | F05 |
| xⱼ, Δwⱼ | "x j", "delta w j" | F09, F10 |
| Δwᵢⱼ, rᵢ, yᵢ | "delta w i j", "r i", "y i" | F10 |
| s(a) | "s of a" | F06 |
| 1/2 (r − y)² | "one half of r minus y, squared" | F09 |
| −r log y − (1 − r) log(1 − y) | "minus r log y, minus one minus r, log of one minus y" | F10 |
| 10¹¹, 10⁴ | "ten to the eleven", "ten thousand" | F03 |
| 1,500 | "fifteen hundred" | F13 |
| 0.6, −0.5 | "zero point six", "minus zero point five" | F01 and throughout |
| 1969 | "nineteen sixty nine" | F19 |
| x₁x₂ | "x one times x two", "two x one x two" | F19 |

## Appendix C: Build plan

1. **Copy the kit.** Create `products/multilayer-perceptrons/part1/video/` from `products/verified-rust/kit/remotion` (`new-video.mjs`, `package.json`, `src/` kit, chrome, `lib.tsx`, `timeline.mjs`, `tools/`). Do not copy its Verus components (`verus.tsx`) or any scenes. Swap the palette in `src/kit.tsx` (`C`) for this series': ground #16181d, ink #ebe7e0, dim #8b919c, hairline #343a46, blue #6aa9ff, gold #ffbf5e, violet #b39dff, cyan #5fd3e0, green #5fd99a, rose #ff6b6b, slate #9aa3b5, paper #c9ced6. Write a `motifs.tsx` for the five recurring elements: the unit (inputs, weighted wires, Σ circle, +1 bias), the signal arm (two-position and free-angle modes), the update card with its three labels, the unit square with its truth table, and the countdown ring.
2. **Audio.** Copy `part1/deck/audio/F01.mp3 … F20.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 20 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F20`; each scene lasts its audio duration plus a 0.3 s tail, with about 0.6 s from one voice's end to the next voice's start. Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'23.84s'`, the word's start in this outline); a helper `at('nudged')` that looks the word up in the scene's `words` keeps the code readable, with the time here as a check.
4. **Pauses.** F12, F15 and F17 each have one 4.0 s gap (at 14.03, 7.00 and 5.88 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration.
5. **Data.** Copy the 50 points from `part1/storyboard/frames.js` (`DATA.A`, `DATA.B`) into `video/src/data/p1.json`. For S3-6, rerun the Part 1 block of `src/data.py` with the same seeds and save all 1,500 weight vectors (not only the snapshots); check that updates 5, 20, 100 and 1,500 match Appendix A.2 to three decimals. No other numbers are computed at build time.
6. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), one each: `drop-shadow` (S2-2, on the lifted half-plane's layer only), `white-balance` (S3-1, on the whole scene: `temperature` from about −0.4 to +0.4 and back), `radial-wipe` (S4-3, on the rose fan's layer, centred on the square's centre; `progress` runs from 1 to 0 so the fan is revealed behind the line), `lightning` (S4-4, a bolt between two screen points over the formula layer), `grayscale` (S5-1, on the timeline layer after 1969: `amount` 0 → 1 → 0). **Parameters are unchecked.** A glance at the `.d.ts` files found `white-balance` (`temperature`, `tint`, each −1 to 1), `grayscale` (`amount`) and `radial-wipe` (`progress`, `startAngle`, `center`, `direction`, `feather`); `lightning` and `drop-shadow` only re-export their parameter types, which were not read. Test each on a full-size still before building its scene.
7. **Stills, review, render.** Stills at every cue and every quoted word, checked against this outline; then a review pass for the restraint rules (one moving idea at a time, nothing moving in silence or during a gap, nothing top-right while the ring is up, every illustration labelled, mono rules); then render to `part1/video/out/one-neuron-one-line.mp4` (1920×1080), about 11:53, with chapters from the six sections.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build deviations (scenes built 2026-12-09; 20 scenes, 60 stills, storyboard runtime 12:02).**
   - Data lives in `video/src/data.json`, written by `video/tools/data.py`. It reruns the Part 1 seeds, stores all 1,501 weight vectors with the point and the wrong/right flag for each update, and asserts the Appendix A.2 snapshots.
   - S2-1 and S5-1 tilt with a hand-written SVG projection instead of CSS 3D, so the planes and wires stay crisp.
   - Effect parameters were checked on the first, middle and last frame of each window:
     - drop-shadow: offset (−18, 24)·lift, radius 6 + 20·lift, opacity 0.9·lift.
     - white-balance: temperature −0.95·sin(2πp) from 12.92 to 15.84 s. The planned ±0.4 was barely visible.
     - radial-wipe: two half-disk layers (startAngle 90 and 270, clockwise, progress 1 → 0). With one full-disk layer per half, the opacity doubled.
     - lightning: the `strike` type with a #ff6b6b glow, about 1.5 s.
     - grayscale: amount 0 → 1 from 35.60 to 38.24 s, back to 0 from 39.48 s.
   - S3-4: a magnitude callout replaces the second lever move, and the plates show the sign of Δw.
   - S3-6: the rings follow the current line, so the last one goes out at update 102 rather than on "every". The replay shows update 1,499 → 1,500.
   - S5-1: the hidden layer replaces the direct x₁ and x₂ wires, which fade out.
   - S2-3: phase 0 (the sigmoid) holds until 14.80 s rather than ending at cue s1, so the screen is never empty.
   - Small italic captions ("one simulation", "illustration") were added to label the illustrations.

## Appendix D: Decisions

- **Recorded lines that lean outside the video,** left as recorded (the voiceover is fixed):
  - F02: "which is where networks with layers begin" and F20: "For that, you need a hidden layer, and a way to train it." They point beyond this video's content but name no other video. On screen: a dashed branch in S0-2 and the branch turning solid in S5-2, with no "next" and no promise.
  - F06: "and we'll come back to it". It points inside this video (S4-3 to S4-5), so it is fine.
  - F19: "Minsky and Papert". Two people named by the voice; the screen names them once, as the voice does, and no one else.
  - F03: the three levels are named in the voice without their author ("One useful way to think about this"); the screen does not add the name.
- **On screen versus the old reveal.js deck:**
  - The closing banner "Next: a hidden layer, and how to train it" is dropped (S5-2).
  - The history strip's "1958" and "1986" become "late 1950s" and "1980s", as the voice says them (Appendix A.7).
  - The old deck's "neural instruction, multiple data" card is kept as a caption (S1-2), since the old outline's open question (keep the parallel-hardware frame or not) was settled by the recording: F04 exists.
  - The old deck drew the snapshots of S3-6 as five fixed lines; here the line moves through every computed update, with the snapshots as mileposts.
  - The old deck's pause answers are kept exactly; S3-5 adds the coupled number lines, S4-2 the lowered barrier, S4-4 the merging plates.
  - New pictures, all labelled: the running-total bar and the signal arm, the single line with signals, the two-column roof, the self-filling weight cells, the tipping column, the raised platform, the gantry, the token, the wagon, the travelling minus sign, the merging tracks, the lever frame, the coupled number lines, the mileposts, the barrier, the pivot fan, the condition plates, the route panel, the lifted corner and the branch-line timeline.
- **Signal arm, not a stamp.** Outputs of 1 and 0 are shown by the signal arm's position and small ✓/✗ marks, never by green/red stamps.
- **Gold has two jobs** in the series palette: weights, and class C₁ points. They never share a slide's main idea (S2-2 and S3-6 show points and a line, no weight labels), so the double use is kept.
- **CSS 3D twice** (S2-1, the line swept into a plane; S5-1, a corner lifted along a new axis). Both are plain camera work on different ideas, not a repeated device.

## Appendix E: Coverage

| Frame | Slide | Old beat (`OUTLINE.md`, Part 1) | Source section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 1.1 Cold open: a weighted vote | 11.2 (set-up) | 362–363 |
| F02 | S0.2 | 1.2 Title and road map | — | — |
| F03 | S1.1 | 1.3 Why look at brains | 11.1, 11.1.1 | 357–360 |
| F04 | S1.2 | 1.4 A paradigm for parallel hardware | 11.1.2 | 360–362 |
| F05 | S2.1 | 1.5 The perceptron | 11.2 | 362–364 |
| F06 | S2.2 | 1.6 A classifier | 11.2 | 364–365 |
| F07 | S2.3 | 1.7 Probabilities and many classes | 11.2 | 365–366 |
| F08 | S3.1 | 1.8 Learning online | 11.3 | 366–368 |
| F09 | S3.2 | 1.9 The update for regression | 11.3 | 368 |
| F10 | S3.3 | 1.10 The same rule for classification | 11.3 | 368–369 |
| F11 | S3.4 | 1.11 Reading the rule | 11.3 | 369–370 |
| F12 | S3.5 | 1.12 Pause 1 | 11.3 | 369 |
| F13 | S3.6 | 1.13 Watching it learn (computed) | 11.3 (fig. 11.3, algorithm) | 370–371 |
| F14 | S4.1 | 1.14 Boolean functions: AND | 11.4 | 371 |
| F15 | S4.2 | 1.15 Pause 2: OR | 11.4 | 371 |
| F16 | S4.3 | 1.16 XOR | 11.4 | 371–372 |
| F17 | S4.4 | 1.17 Pause 3: weights for XOR | 11.4 | 371–372 |
| F18 | S4.5 | 1.18 A line shatters three points, not four | 11.4 | 372 |
| F19 | S5.1 | 1.19 The way out, and a little history | 11.4 end, 11.12 Notes | 372, 403–404 |
| F20 | S5.2 | 1.20 Outro | — | — |

Not used, as in the old deck: the perceptron training algorithm's pseudocode; the source's pointers to other chapters and sections.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the unit, the signal arm, the update card, the unit square, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a running-total bar climbing past a zero mark; the signal arm's first lift | — |
| S0-2 | a single railway line whose four signals turn green; a buffer stop and a dashed branch | — |
| S1-1 | a brain patch pulsing all at once; memory marks on the links; two columns merging their roof | — |
| S1-2 | one card copied to all, a card each piling up; weight cells filling themselves in; reflow to Wx | — |
| S2-1 | a weight column tipping over to pair with x (transpose); a line swept into a plane | — |
| S2-2 | the positive half-plane lifted as a raised platform | `drop-shadow` |
| S2-3 | the signal arm freed to any angle; a gantry of K signals packing into W; softmax bars stacking to 1 | — |
| S3-1 | the picture's colour drifting; a single-line token through the unit; a wagon on a gradient with shrinking steps | `white-balance` |
| S3-2 | the derivative's minus sign carried into the arrow, turning it downhill | — |
| S3-3 | three model tracks merging at a junction into one update | — |
| S3-4 | a signal-box lever frame: levers moving by error × input; fast and slow traces | — |
| S3-5 | two number lines coupled the wrong way round | — |
| S3-6 | mileposts on a log track of updates; rose rings going out | — |
| S4-1 | a level-crossing barrier at the threshold over the corners' sum columns; its height traced as a line | — |
| S4-2 | the barrier lowered (callback S4-1); the line sliding down | — |
| S4-3 | a pivoting line sweeping a fan of failed angles | `radial-wipe` |
| S4-4 | condition plates merging; a spark between "> 0" and "≤ 0" | `lightning` |
| S4-5 | a route panel: 8 of 8 lamps, then 14 of 16 | — |
| S5-1 | a corner lifted along a new axis (x₁x₂); a timeline as a branch line closed and reopened | `grayscale` |
| S5-2 | three takeaways; the line's points thrown onto the branch (callback S0-2) | — |
