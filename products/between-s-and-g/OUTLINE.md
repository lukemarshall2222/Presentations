# Between S and G
### How a machine learns from labelled examples: hypotheses, capacity, how many examples are enough, noise, and choosing a model
*An explainer for Chapter 2, "Supervised Learning", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 56–85 (`material/intro-ML.pdf`). The text layer drops every equation, so equations 2.1–2.19, Table 2.1 and Figures 2.1–2.13 were read from the page images.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including *An Algorithm From Data*. Where it needs an idea from there (the used-car line, `y = g(x|θ)`), it says it again in a sentence.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 2.3", "Figure 2.6", "Equation 2.7" or "Exercise 9". Section tags like *[§2.3]* are production notes only.
- **Forward and backward references are dropped.** The source points back ("our example in section 1.2.3") and ahead ("chapter 5", "chapter 8", "chapter 20", "we will see … in the coming chapters"). The video says none of it and never promises a sequel. Where a topic is only named here (k-fold experiments, convex optimization), the video names it and moves on.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S2.3, S3.4 and S8.3), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: where the boundary stops, why the labellings fail, which strip is missed. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below, and the sixteen cards in S8, which carry through three slides of one argument.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it.
  - The heavier tools appear once each, and none of them is a device *An Algorithm From Data* used:
    - a camera push-in (S4-2, one strip);
    - `thermalVision` (S5-1, the hidden attribute);
    - `venetianBlinds` (S6-1, the reject regions);
    - `contourLines` (S10-1, the error landscape);
    - `shine` (S11-1, the last line).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.16 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~24 min of beats (12 sections, 35 beats), about 22–23 min once narrated at the pace of the recent videos. The cuts in Appendix D save about 2.5 minutes. |
| **Assumed audience** | Someone who knows the idea of machine learning, a general model whose parameters are set by data, and can read a scatter plot and a formula with one or two letters in it. No probability beyond "a chance between 0 and 1"; logarithms appear once and are read aloud. |
| **Thesis** | Learning a class from labelled examples means choosing a **hypothesis** from a **hypothesis class** that someone fixed in advance: here, a rectangle in price–engine-power space. The data never picks one answer: every rectangle between the tightest, **S**, and the loosest, **G**, fits it perfectly, so learning needs extra assumptions, an **inductive bias**. A class's **capacity** can be measured: rectangles can **shatter** four points, which is their **VC dimension**. The number of examples needed for an answer that is **probably approximately correct** can be bounded, and it grows slowly. Real data has **noise**, and a simple hypothesis that makes a few mistakes usually **generalizes** better than one that fits everything (**Occam's razor**). The same ideas cover many classes and **regression**. Choosing the bias is **model selection**: match the model's complexity to the data's, and judge it on data it never trained on. Every supervised learner is three decisions: a **model**, a **loss**, and an **optimization** procedure. |
| **One-line answer** | Many hypotheses fit any training set; learning means picking one with an assumption you choose, and checking that choice on examples the learner never saw. |

**Terminology (say each once, when it first appears):**
- **Positive / negative example:** an instance that belongs / does not belong to the class. **Label** r: 1 or 0.
- **Input representation:** the features chosen to describe an instance (here price x₁ and engine power x₂). Choosing them means ignoring everything else.
- **Training set** X: N labelled examples (xᵗ, rᵗ); t numbers them and says nothing about order.
- **Hypothesis class** H: the set of shapes the learner may choose from. **Hypothesis** h: one member, fixed by its **parameters** (for a rectangle: p₁, p₂, e₁, e₂).
- **Empirical error:** how many training examples h gets wrong (Appendix A.1). **False positive / false negative:** h says yes and the truth is no / h says no and the truth is yes.
- **Generalization:** how well h does on examples that were not in the training set.
- **Most specific hypothesis S / most general hypothesis G:** the tightest / loosest rectangle that includes every positive and no negative. **Consistent:** making no training errors. **Version space:** all consistent hypotheses, between S and G.
- **Margin:** the distance from the boundary to the nearest examples. **Reject:** decline to decide and pass the case to a person.
- **Shatter:** a class shatters N points if, for every one of the 2^N ways to label them, some hypothesis separates the positives from the negatives. **VC dimension:** the largest number of points the class can shatter; a measure of **capacity**.
- **PAC (probably approximately correct):** with probability at least 1 − δ (**confidence**), the error is at most ε (**error bound**).
- **Noise:** any unwanted anomaly in the data: imprecise inputs, wrong labels (**teacher noise**), or hidden attributes the inputs leave out.
- **Bias / variance (of a model class):** how rigid its assumptions are / how much its answer changes when the training set changes a little. **Occam's razor:** prefer the simpler explanation; shave off unnecessary complexity.
- **Interpolation / extrapolation / regression:** fitting noise-free points exactly / predicting outside the training range / fitting a function to noisy numeric outputs.
- **Ill-posed problem:** one the data alone cannot settle. **Inductive bias:** the assumptions added to make learning possible.
- **Model selection:** choosing the hypothesis class. **Underfitting / overfitting:** a class too simple / too complex for the data. **Validation set / test set:** held-out data for choosing the model / for reporting its error once chosen.
- **iid:** independent and identically distributed: each example drawn on its own from the same distribution.
- **Model g(x|θ), loss L, optimization θ\* = arg min:** the three decisions in any supervised learner.

### Notation on screen
- **Inputs and labels:** `x = [x₁, x₂]` (price, engine power), `r ∈ {0, 1}`, the training set `X = {xᵗ, rᵗ}`, t = 1 … N. Said "x one", "r", "x super t".
- **The rectangle:** `(p₁ ≤ price ≤ p₂) AND (e₁ ≤ engine power ≤ e₂)`, as the source writes it.
- **Error:** `E(h|X) = Σₜ 1(h(xᵗ) ≠ rᵗ)`, read "the number of examples h gets wrong" (A.1).
- **PAC:** `P{error ≤ ε} ≥ 1 − δ` and `N ≥ (4/ε) ln(4/δ)`; the source's `log` is the natural log, shown as `ln`.
- **Regression:** `rᵗ = f(xᵗ) + ε`; `g(x) = w₁x + w₀`; `E = (1/N) Σₜ [rᵗ − g(xᵗ)]²`. The closed form for w₁ and w₀ is shown once, not read.
- **Boolean functions:** `2^(2^d)`, said "two to the two to the d", with d = 2 giving 16.
- **The three decisions:** `g(x|θ)`, `L(rᵗ, g(xᵗ|θ))`, `θ* = arg min_θ E(θ|X)`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas, bits and numbers.
- **Colours for the whole video:**
  - **Grey-white:** raw, unlabelled points and data.
  - **Green + / rose −:** positive and negative examples. Rose is also every mistake, flagged or tallied.
  - **Teal:** hypotheses. **S** is solid teal, **G** dashed teal, the version space a teal hatch.
  - **Amber:** parameters: the rectangle's four handles p₁, p₂, e₁, e₂, the polynomial weights, θ.
  - **Violet:** probabilities: ε, δ, the PAC strips, the dartboard ring.
  - **Blue:** people: voters, experts, the person who takes a rejected case, the learner who asks.
  - **Grey dashed:** the true class C, always labelled *unknown (illustration)*.
- **Plots** keep the source's axes: price across (x₁), engine power up (x₂).
- **Never more than ~4 lines of text** on screen besides a formula or table. Lists build one item at a time.

### Recurring elements
1. **The car plane.** Price × engine power, with the surveyed cars as + and − points. It is born in S0-1, carries S1–S2, S4-2, S5 and S6, and returns for the version space in S8-4 and the close in S11-1. Its point set is fixed (Appendix A.16), so S, G and the margin are computed, not drawn by eye.
2. **The rectangle.** Teal, with four amber handles labelled p₁, p₂, e₁, e₂. It is set in S1-2 and is the shape every later rectangle takes (S, G, h, the PAC S, the noisy fit, the three classes).
3. **The three sockets.** A dark panel with three slots, *model · loss · optimization*. It is built in S10-1, gets its padlocks in S10-2, and lights in the close (S11-1).
4. **The countdown ring.** Violet, 4 s, top-right, on the three pause beats only.

### Running examples (from the source unless marked)
- **The family car.** The video's spine. People label cars "family car" or not; each car is a point (price, engine power); the class is a rectangle. It carries S, G and the margin (S2), shattering (S3), the PAC strips (S4), noise (S5) and the three-class picture (S6). All point positions are illustrative and labelled *for example*.
- **Three classes:** family car, sports car, luxury sedan, with reject regions where no class or two classes claim a point (S6).
- **Points to shatter:** four points in a diamond, which rectangles shatter; four points on a line, which they do not; three points and the four-point "XOR" square for a straight line (S3, pause 2). All checked by script (A.9).
- **The PAC numbers** (computed, not in the source): ε = 0.1 and δ = 0.05 need N ≥ 176; halving ε needs 351; halving δ needs only 204 (S4).
- **Polynomials of order 1, 2 and 6** on the same small noisy dataset (S7, S9). The data is generated for the video, labelled as an illustration, and fitted by script.
- **Two Boolean inputs:** 4 possible inputs, 16 possible functions; each labelled example halves the candidates (S8, pause 3). The source's own example: x₁ = 0, x₂ = 1, output 0, removes h₅–h₈ and h₁₃–h₁₆ (checked, A.8).
- **The course analogy** (S9): worked examples in class are the training set, exam questions the validation set, problems in your later working life the test set; reusing last year's exam lets a student memorize answers.

### Pause beats (4 s countdown ring each)
1. **S2.3, Where should h sit?** Everything between S and G fits the training data perfectly. Suppose a false positive (calling a car a family car when it isn't) costs much more than a false negative. Should h sit nearer S, nearer G, or halfway? *(Nearer S. S is the tightest rectangle, so it makes no false positives on clean data, only false negatives; G makes no false negatives, only false positives. Equal costs: halfway.)*
2. **S3.4, Can a line do it?** A straight line splits the plane into a positive side and a negative side. Four points sit at the corners of a square, with the two on one diagonal positive and the two on the other negative. Can any line separate them? *(No. Any line that puts both positives on one side also puts at least one negative there. Three points not on a line can be split every way, so a line's VC dimension is 3.)*
3. **S8.3, How many are left?** With two yes/no inputs there are 16 possible Boolean functions. You are told the correct output for three of the four possible inputs. How many functions are still consistent with what you've seen? *(2: each example halves the candidates, 16 → 8 → 4 → 2; only the fourth input's answer is unknown.)*

---

## S0. Cold open (~0.9 min) *[§2 opening; §2.1 paragraphs 1–2]*

**S0.1: A survey of cars**
- A car company wants to know what people mean by a family car. It shows a group of people many cars and asks: family car, or not?
- The yes cars are **positive examples**; the no cars are **negative examples**.
- Learning the class means finding a description that every positive example fits and no negative example fits. Then you can predict for a car nobody has labelled, or read off what people expect of a family car.

*Animation, slide S0-1 · A survey of cars*
- A slide projector's frame clicks through car photos, labelled *illustration*. Under each photo, a row of blue thumbs (the surveyed people) flips up or down.
- When the thumbs settle, the photo card turns over like a playing card. Its back shows a large **+** or **−**, and it shrinks to a single point that drops into an empty plane below: the first points of **the car plane** (recurring element 1).
- The words *positive examples* and *negative examples* set beside the first card of each kind.

**S0.2: Too many answers**
- The surprise: almost any set of examples fits many descriptions equally well. The examples alone don't pick one.
- This video is about what learning adds to the examples, how much data it needs, and how to tell whether it worked.

*Animation, slide S0-2 · Too many answers*
- On the car plane, teal rectangle outlines appear one after another, each fitting the points perfectly. Each is drawn at 12 % opacity, so as they pile up the fitting region glows and its edges blur into a band.
- A counter in the corner reads *fits: 1, 2, 3 …* and flips to *∞* on "many descriptions". It is the only counter in the video.
- The pile stays faintly in the background as the title card sets: *Between S and G*.

## S1. A class as a rectangle (~2.2 min) *[§2.1: inputs, eqs. 2.1–2.6, Figs. 2.1–2.3]*

**S1.1: Two numbers per car**
- After talking with experts, two features seem to separate family cars from the rest: **price** and **engine power**. Other features, like seats or colour, might matter, but choosing two keeps it simple, and that choice means ignoring everything else.
- So each car is a point: x₁ is its price, x₂ its engine power, and its label r is 1 for a family car, 0 otherwise. The training set is N such points.

*Animation, slide S1-1 · Two numbers per car*
- A car card, labelled *illustration*, lists seven features: price, engine power, seats, colour, doors, boot size, brand.
- On "keeps it simple", five features dim and slide off the card's edge into a grey tray labelled *ignored*.
- The two survivors fly out to become the plane's axis labels, *x₁: price* and *x₂: engine power*.
- The car card collapses into a point at its coordinates, and a small chip `r = 1` clips onto it.
- The other surveyed cars' points arrive, labelled `t = 1 … N`.

**S1.2: Guess the shape first**
- The experts also suggest the shape: a family car's price and engine power each lie in some range. Price between p₁ and p₂, and engine power between e₁ and e₂: a **rectangle**.
- That fixes the **hypothesis class** H, all rectangles. Learning is now finding four numbers, the **parameters** of one **hypothesis** h. Nobody knows the right four; that's what the data is for.

*Animation, slide S1-2 · Guess the shape first*
- An expert's blue speech bubble reads *price in some range, power in some range*.
- Two amber interval bars grow along the axes: one on price from p₁ to p₂, one on power from e₁ to e₂.
- Each bar then extends across the plane as a translucent band, one vertical, one horizontal, and their crossing lights up teal as **the rectangle** (recurring element 2).
- Four amber handles snap onto its edges, labelled p₁, p₂, e₁, e₂. A caption beneath reads *four numbers: the parameters*.

**S1.3: Counting mistakes**
- The true class C is unknown; the training set is all we have.
- A hypothesis makes a mistake on an example when it disagrees with the label: a **false positive** (h says yes, truth says no) or a **false negative** (h says no, truth says yes). Everything else is a true positive or a true negative.
- The **empirical error** counts those mistakes over the training set. The goal: a rectangle with no mistakes, or as few as possible.

*Animation, slide S1-3 · Counting mistakes*
- A dashed grey rectangle labelled *C, the true class (unknown, illustration)* fades in, offset a little from the teal h.
- One positive point sits inside C but outside h; it gets a rose tag, *false negative*. One negative point sits inside h but outside C; it gets a rose tag, *false positive*. All the other points take a faint ✓.
- C fades again, because in practice it's never seen.
- Against the training points, a tally board on the right adds one stick per mistake h makes, in the 𝍸 fashion. It is the only tally in the video. Its label reads *empirical error: count the mistakes*.

## S2. Many right answers (~2.6 min) *[§2.1: S, G, version space, margin, reject; Fig. 2.4–2.5; §2.9 near miss, active learning; Exercises 3 and 5 with solutions]*

**S2.1: From tightest to loosest**
- If price and engine power can be any real numbers, infinitely many rectangles make no mistakes. They agree on the training data and can disagree on a new car near the boundary. That's the problem of **generalization**.
- Two of them are special. **S**, the most specific hypothesis, is the tightest rectangle around the positives. **G**, the most general, is the largest rectangle that still keeps every negative out.
- Every rectangle between S and G is **consistent** with the data; together they form the **version space**. A different training set gives a different S, G and version space.

*Animation, slide S2-1 · From tightest to loosest*
- **Shrink-wrap:** a large teal rectangle closes in from all sides. Each edge stops with a small bump the moment it touches a positive point, and the result locks as **S**, solid teal.
- **Expand to contact:** from S, a dashed teal rectangle pushes outwards. Each edge stops when it reaches a negative point, which flashes rose, and the result locks as **G**.
- The band between them fills with a fine teal hatch labelled *version space: every rectangle here makes no mistakes*.
- On "a different training set", two points jitter to new positions, and S, G and the hatch re-settle slightly differently.

**S2.2: The margin, and doubt**
- It seems natural to choose a rectangle halfway between S and G, to maximize the **margin**: the distance from the boundary to the nearest examples. To prefer that, the error measure must care how far a point is from the boundary, not just which side it's on.
- The examples that sit right at the margin define it; the others could be removed without changing anything.
- If a mistake is costly, a car that lands between S and G is a case of doubt: the system can **reject** it and pass it to a person.

*Animation, slide S2-2 · The margin, and doubt*
- A candidate rectangle slides between S and G and settles halfway.
- Engineering dimension lines (arrows with end ticks) measure the gap from each edge to its nearest point. They are labelled *margin*.
- The few points that set the margin get pushpins that hold the dimension lines taut: *support*. Every other point lifts off the plane, hovers a moment, and lands back on it. The rectangle doesn't move, captioned *could be removed: nothing changes*.
- A new car point drops into the hatch, gets a grey *?*, and an arrow hands it to a blue person icon: *reject: ask a person*.

**S2.3: Pause beat 1, where should h sit?** (see Pause beats)

*Animation, slide S2-3 · Where should h sit?*
- **During the countdown:** S and G with a horizontal slider track between them and a knob at the middle. Two price tags hang above: *false positive: costly* (three coins) and *false negative: cheap* (one coin).
- **Answer:**
  - The knob slides toward S, and the tags reweigh: S's side reads *no false positives (on clean data)*, G's side *no false negatives*.
  - A ghost knob at the middle reads *equal costs*.

**S2.4: Asking the right questions**
- An example just outside the class, very like a positive one, a **near miss**, teaches more than an ordinary negative, because it lands between S and G and moves the boundary.
- If the learner can choose what to ask a person to label, it should ask about points between S and G: a yes moves S out, a no moves G in, and the region of doubt shrinks. That's **active learning**.

*Animation, slide S2-4 · Asking the right questions*
- **Near miss:** a single negative point appears just outside S, almost touching the positives. It is labelled *near miss*. Because it sits in the hatch, G's edge retreats to it.
- **Active learning:** a blue cursor, *the learner asks*, places query points inside the hatch, one at a time. Each gets a speech-bubble answer:
  - a *yes* pushes S's nearest edge out to the point;
  - a *no* pulls G's nearest edge in.

  After three queries the hatch is visibly thinner, captioned *the region of doubt shrinks*.

## S3. How much a class can fit: VC dimension (~2.8 min) *[§2.1 capacity paragraph; §2.2, Fig. 2.6; Exercises 9 and 10; §2.9]*

**S3.1: When the shape is wrong**
- All this assumes the true class is a rectangle, so some h has no error. If it isn't, no rectangle can be perfect. The hypothesis class needs enough **capacity** to hold the class being learned.

*Animation, slide S3-1 · When the shape is wrong*
- A new dataset, labelled *illustration*, in which the positives form an L shape.
- A rectangle tries three placements in turn, each sliding and resizing on a spring. Each placement flashes its own wrong points rose: some L inside missed, or some negatives inside taken.
- The caption reads *no rectangle is perfect: the class needs more capacity*.

**S3.2: Shattering**
- N points can be labelled positive or negative in 2^N ways. If, for every one of those labellings, some rectangle includes exactly the positives, rectangles **shatter** those N points.
- The **VC dimension** (after Vapnik and Chervonenkis) is the largest number of points a hypothesis class can shatter: a measure of its capacity.

*Animation, slide S3-2 · Shattering*
- Three points in a triangle at the centre of the frame.
- Around them, eight miniature copies appear one at a time in a ring, like the hours on a clock face, one per labelling (2³ = 8). Each miniature shows its + and − pattern, then draws its separating rectangle and takes a ✓. The ring's centre reads *8 of 8*.
- The definition sets below: *shatter: every labelling can be separated*. Then *VC dimension: the most points a class can shatter*, with *Vapnik and Chervonenkis* in small grey on screen.

**S3.3: Rectangles: four**
- Four points in a diamond: all 16 labellings can be separated by an axis-aligned rectangle. So the VC dimension of rectangles is at least four.
- It only takes one set of four points. Four points in a row can't be shattered (no rectangle takes the two ends without the middle), but that doesn't matter.
- No five points in the plane can be shattered by rectangles. So their VC dimension is exactly four.

*Animation, slide S3-3 · Rectangles: four*
- **Diamond:** four points in a diamond; a 4 × 4 checklist of 16 miniatures fills row by row, each with its rectangle and ✓, and the heading reads *VC ≥ 4*.
- **Line:** four points on a line; one miniature, *+ − − +*, tries a rectangle that must take both ends and can't skip the middle. It stays rose, captioned *these four can't be shattered, and that's allowed*.
- **Five:** five points; the leftmost, rightmost, top and bottom ones turn green, and the fifth, inside, is −. Any rectangle around the four green points swallows it, so the panel stays rose. The heading becomes *VC = 4*.

**S3.4: Pause beat 2, can a line do it?** (see Pause beats)

*Animation, slide S3-4 · Can a line do it?*
- **During the countdown:** the XOR square, with + on one diagonal and − on the other. A straight line turns slowly around its centre like a turntable sweep, searching.
- **Answer:**
  - The sweep completes 360°, leaving a rose arc on a compass rose: *no angle separates them*.
  - A small inset of three points flips through its 8 labellings, each split by a line with ✓.
  - The tag reads *a line: VC = 3*.

**S3.5: Why four is enough**
- It sounds pessimistic: does a rectangle only learn four points? No. VC dimension asks about every possible labelling, and the real world is smoother than that: nearby cars usually get the same label. Plenty of datasets with far more than four points are learnable by a rectangle.
- So classes with small VC dimension are useful, and usually preferred over huge ones. A lookup table, which can memorize anything, has infinite VC dimension and learns nothing general.

*Animation, slide S3-5 · Why four is enough*
- **Left:** a smooth, clustered dataset of about 120 points (illustration) is fitted cleanly by one rectangle, captioned *many points, learnable*.
- **Right:** a lookup table grid fills cell by cell as it memorizes each point, with a badge *VC = ∞*. A new query point arrives that isn't in the table; its row reads *—*, and a grey *?* answers it, captioned *memorized, not learned*.

## S4. How many examples: PAC learning (~2.6 min) *[§2.3, eq. 2.7, Fig. 2.7; §2.9]*

**S4.1: Probably, approximately**
- How many examples are enough? Two wishes. **Approximately correct**: the error is at most some small ε. **Probably** correct: that holds with probability at least 1 − δ, for a small δ.
- Together: **probably approximately correct**, or PAC. Given ε and δ, find the N that guarantees them, whatever the distribution the cars come from, as long as it stays fixed.

*Animation, slide S4-1 · Probably, approximately*
- A violet contract card with two lines: *error at most ε* and *with probability at least 1 − δ*.
- A dartboard, labelled *illustration*, draws the two ideas:
  - a violet ring of radius ε around the bullseye is *approximately*;
  - twenty darts land, one at a time: nineteen inside the ring and one outside, and a counter reads *19 / 20 inside → probably*.

  It is the only dartboard in the video.
- The letters *P A C* light up under each word as the term is said. *Valiant, 1984* appears small in grey.

**S4.2: Four strips**
- Use S, the tightest rectangle. It sits inside the true rectangle C, so its only mistakes are positives in the band between them.
- Put a strip along each side of C, each holding probability ε/4 (A.2). If every strip contains a training example, S reaches into every strip, and the band left over has probability at most 4 × ε/4 = ε.
- One example misses a given strip with probability 1 − ε/4. All N miss it with probability (1 − ε/4)^N. Some strip is missed with probability at most 4(1 − ε/4)^N, and that's what must be at most δ.

*Animation, slide S4-2 · Four strips*
- **C and its strips:** the true rectangle C, dashed. Along the inside of each edge, a violet strip fills, labelled *ε/4*.
- **Samples:** seeded sample points rain in. Whenever one lands in a strip, that strip ticks ✓. When all four tick, S draws tight around the positives, and each of its edges sits inside its strip.
- **One strip, close up:** the camera pushes in on one strip, the video's only camera move (a perceptual-scale zoom).
  - A single dot drops and misses: *(1 − ε/4)*.
  - A stack of N dots all miss: *(1 − ε/4)ᴺ*, with N counting up as the value shrinks.
  - The camera pulls back out, and the union bound sets: *4(1 − ε/4)ᴺ ≤ δ*.

**S4.3: The answer, and what it means**
- Since 1 − x ≤ e^(−x), it's enough that 4e^(−εN/4) ≤ δ, which gives **N ≥ (4/ε) ln(4/δ)**.
- For an error of at most 10 percent, with 95 percent confidence: at least 176 examples.
- It grows slowly. Halve the error bound and N doubles, to 351. Halve δ and it barely moves, to 204. Error costs linearly; confidence, logarithmically.

*Animation, slide S4-3 · The answer, and what it means*
- **The bound:** the inequality rearranges by sliding its terms. `4(1 − ε/4)ᴺ` becomes `4e^(−εN/4)` as the `e^(−x)` swap card flips in, then the terms slide into `N ≥ (4/ε) ln(4/δ)`. It is the only equation that rearranges itself in the video.
- **Three bars:**
  - *ε = 0.1, δ = 0.05* grows to 176;
  - *halve ε* grows to 351, twice as tall;
  - *halve δ* grows only to 204.

  Captions: *error: linear*, *confidence: logarithmic*.

## S5. Noise, and the case for simple (~2.3 min) *[§2.4, Fig. 2.8]*

**S5.1: Where noise comes from**
- **Noise** is any unwanted anomaly in the data. Inputs may be recorded imprecisely, which shifts points. Labels may be wrong (**teacher noise**). Or attributes we didn't measure may affect the label; their effect looks random, so it counts as noise too.
- With noise, there may be no simple boundary at all, and zero error may be impossible for a rectangle.

*Animation, slide S5-1 · Where noise comes from*
- **Three panels, one per kind of noise:**
  1. Points shake, then settle a little off their true spots, each trailed by a short displacement arrow: *imprecise inputs*.
  2. One **+** spins on its axis and lands as **−**: *teacher noise*.
  3. The car plane switches to `thermalVision`, the video's only thermal view, as if seeing an attribute nobody measured. Two points that look identical in price and power glow very different colours: *a hidden attribute, z*. The view switches back, and the two points are indistinguishable again: *hidden attributes look like noise*.
- Afterwards the noisy dataset settles, and no single rectangle separates it.

**S5.2: Wiggly or simple?**
- A complex shape with many control points can wrap around every example and reach zero error. A rectangle, four numbers, may make a few mistakes.
- Unless its error is much worse, the rectangle is the better choice:
  - it's simple to **use**: inside or outside is easy to check;
  - it's simple to **train**, with fewer parameters, and it changes less when the data changes a little: less **variance**. A model can also be too simple and rigid: too much **bias**. The best model balances both.
  - it's simple to **explain**: two ranges, one per feature;
  - if the noise is real and the class really is a rectangle, it's the better classifier, because single bad examples don't bend it.

*Animation, slide S5-2 · Wiggly or simple?*
- **Two hypotheses on the same noisy data:** a wiggly amber-dotted closed curve, its many control points visible, wraps every positive (*0 mistakes*), beside the four-handled rectangle (*2 mistakes*).
- **Four reasons**, each a small card with an icon:
  - *use*: a point-in-box check;
  - *train*: four handles against forty;
  - *explain*: two intervals;
  - *noise*: robust.
- **Bias and variance:** the training set is resampled five times. Each time a faint ghost of each hypothesis is left behind. The wiggly ghosts sprawl in every direction (*variance*), while the rectangle ghosts nearly overlap. A too-small rectangle ghost, *too rigid*, appears once: *bias*.

**S5.3: Occam's razor**
- Given similar training error, a simple (but not too simple) model generalizes better. That's **Occam's razor**: simpler explanations are more plausible, and unnecessary complexity should be shaved off.

*Animation, slide S5-3 · Occam's razor*
- A simple razor blade (drawn) sweeps across the wiggly curve. Each extra control point it passes falls away with a small drop, and the curve relaxes toward the rectangle.
- The words *Occam's razor* set under the blade, followed by *simpler, but not too simple*.

## S6. More than two classes (~1.6 min) *[§2.5, eqs. 2.8–2.10, Fig. 2.9]*

**S6.1: One hypothesis per class**
- Three classes now: family cars, sports cars, luxury sedans. Each car belongs to exactly one.
- Treat K classes as K two-class problems: class i's examples are the positives for hypothesis hᵢ, everyone else's are its negatives. The error now counts mistakes over all K hypotheses.
- Ideally exactly one hᵢ says yes. If none does, or two do, the classifier is in doubt and **rejects**.

*Animation, slide S6-1 · One hypothesis per class*
- **Three classes, three rectangles:** the car plane now holds three classes in three colours (family, sports, luxury; illustration), and three rectangles h₁, h₂, h₃ draw one by one.
- The regions where none, or two, of them say yes are revealed with `venetianBlinds`, the video's only blinds reveal: slats turn to show a grey *?* hatch underneath.
- **A test point** drops into an overlap, and both rectangles flash: *two say yes → reject*.
- The error formula's two Σ signs light in turn, *over examples* and *over classes*.

**S6.2: Do the negatives have a shape?**
- A single family-car rectangle treats "everything else" as one big negative region. Sometimes the negatives have structure of their own, like sports cars, and are worth their own hypothesis. Then a luxury sedan, which fits neither, can be rejected.
- Classes may not look alike, either. Handwritten digits all spread similarly; in medical data, healthy people are alike, but each sick person is sick in their own way.

*Animation, slide S6-2 · Do the negatives have a shape?*
- **Negatives with a shape:** the single family-car rectangle sits against a big grey *everything else* backdrop. Then the sports cars get their own rectangle, and the backdrop splits.
- A luxury sedan point lands outside both: *neither → reject*.
- **Two mini panels:**
  - *digits*: three clusters of the same shape;
  - *health*: one tight green cluster (*healthy*) and many scattered rose clusters (*each sick in their own way*).

## S7. Regression (~2.4 min) *[§2.6, eqs. 2.11–2.18, Fig. 2.10]*

**S7.1: Numbers instead of yes and no**
- In regression the output is a number. With no noise, finding a function through every point is **interpolation**: N points fix a polynomial of degree N − 1. Predicting outside the data's range, as in forecasting, is **extrapolation**.
- In **regression**, the output is the unknown function plus noise, and the noise is the effect of hidden variables we can't observe.

*Animation, slide S7-1 · Numbers instead of yes and no*
- **Interpolation:** five points, and a degree-4 curve threads exactly through them: *interpolation*.
- **Extrapolation:** the curve keeps going past the last point into a shaded *beyond the data* zone, where it shoots off steeply. A grey *?* rides its tip: *extrapolation*.
- **Regression:** the points re-sit a little off a faint smooth hidden curve. Small grey *z* icons orbit each point as its offset is drawn: *noise from hidden variables*.

**S7.2: Fitting a line**
- Pick a hypothesis class for g, say a line, g(x) = w₁x + w₀, as for predicting a used car's price from its mileage.
- Numbers can be close or far, so the error can measure distance: the average squared difference between the true output and g's. (The absolute difference is another choice.)
- Setting the derivatives to zero gives w₁ and w₀ in closed form (A.7).

*Animation, slide S7-2 · Fitting a line*
- **Residual squares:** noisy points and a line. From each point to the line, a literal square is drawn, its side equal to the residual, so its area is the squared error. The squares are rose and semi-transparent.
- The line rotates and shifts into the least-squares fit. The squares shrink as it settles, and their total area is shown as a bar labelled *E: the average squared error*.
- **Absolute error:** a small toggle flips the squares to plain residual sticks, *absolute error*, and back.
- The closed-form formula for w₁ and w₀ sets in a corner card, unread, *solved exactly*.

**S7.3: Higher orders**
- If a line is too rigid, try a quadratic, or any higher order. The training error always goes down.
- But a sixth-order polynomial threads every point and misses the trend. Occam's razor applies to regression too: match the model's complexity to the function behind the data.

*Animation, slide S7-3 · Higher orders*
- **A rubber band:** each fit is drawn as an elastic band pinned to the data's x-range. The line is a loose band; it is plucked, and settles as the quadratic, a little tighter.
- **Sixth order:** the band snaps through every single point with an elastic overshoot (`Easing.elastic`), wobbling between them. A training-error bar beside it falls with each fit.
- **A new point:** one new point appears where the trend says it should be. The sixth-order band misses it by a long way, and a rose gap opens: *threads the points, misses the trend*.

## S8. Learning is ill-posed (~2.0 min) *[§2.7 paragraphs 1–3, Table 2.1]*

**S8.1: All the Boolean functions**
- Take the simplest learning problem: d inputs, each 0 or 1, and a 0-or-1 output. There are 2^d possible inputs, and each can be labelled 0 or 1, so there are 2^(2^d) possible functions. With two inputs: 4 inputs, 16 functions.

*Animation, slide S8-1 · All the Boolean functions*
- Sixteen narrow cards stand in a row, labelled h₁ … h₁₆. Each card shows its column of four output bits from the table.
- A header formula `2^(2^d)` sits above them. A small d stepper clicks 1 → 2 → 3, and the count updates 4 → 16 → 256.
- At d = 10, the count's 309 digits stream across the screen too fast to read, labelled *2¹⁰²⁴*. It is the only number that overflows the frame.

**S8.2: Each example halves the list**
- Learning can be seen as elimination: start with every hypothesis and drop the ones that disagree with each new example. Told that x₁ = 0, x₂ = 1 gives 0, eight of the sixteen go.
- To reach one function you'd need all 2^d examples. With fewer, many remain.

*Animation, slide S8-2 · Each example halves the list*
- An example card slides in: *x₁ = 0, x₂ = 1 → 0*.
- On each of the sixteen cards, that row's bit lights. The eight cards showing 1 (h₅–h₈ and h₁₃–h₁₆) tip over backwards and drop out of the row. The rest close ranks, captioned *16 → 8*.

**S8.3: Pause beat 3, how many are left?** (see Pause beats)

*Animation, slide S8-3 · How many are left?*
- **During the countdown:** the sixteen cards return to full strength, with three example cards waiting face down.
- **Answer:**
  - The three example cards turn over one at a time, and each culls half the row: 16 → 8 → 4 → 2.
  - The fourth input's row glows on the two survivors, where they differ, labelled *still unknown*.

**S8.4: Inductive bias**
- So learning is an **ill-posed problem**: the data alone can't settle it. Extra assumptions, the **inductive bias**, are what make learning possible.
- Choosing rectangles is an inductive bias; preferring the one with the largest margin is another. Choosing a line, and the line with the least squared error, is the same thing for regression.

*Animation, slide S8-4 · Inductive bias*
- The version-space hatch from S2-1 returns on the car plane, *data alone: still many*.
- Assumption chips drop onto it one at a time, and each narrows it:
  - *rectangle* turns the hatch into rectangles only;
  - *largest margin* collapses it to the single halfway rectangle.
- A twin panel does the same for regression: *line*, then *least squared error*, leaves one line.
- The two chips' row is titled *inductive bias*.

## S9. Choosing the bias (~2.7 min) *[§2.7 paragraphs 4–end, triple trade-off]*

**S9.1: Matching complexity**
- More capacity learns more kinds of functions: two rectangles instead of one, a higher-order polynomial. Where to stop is **model selection**.
- The aim is rarely to reproduce the training data; it's to predict well on new cases: **generalization**.
- Too simple a class **underfits**, like a line on data from a cubic. Too complex a class **overfits**: two rectangles for data from one, or a sixth-order polynomial that learns the noise along with the curve. More data helps an overcomplex class, but only so far.

*Animation, slide S9-1 · Matching complexity*
- A measuring tape unrolls along the top, marked *simple → complex*.
- Three cards hang from it like luggage tags, each on the same cubic data (illustration):
  - a line, *underfits*;
  - a cubic, *matches*;
  - a sixth-order wiggle, *overfits: learns the noise*.

  Each tag swings in as the narrator reaches it.
- A second row repeats the idea with rectangles: one rectangle on one-rectangle data, then two rectangles on the same data, wandering.

**S9.2: The triple trade-off**
- Three things trade off: the complexity of the hypothesis class, the amount of training data, and the error on new examples.
- More data lowers the generalization error. More complexity lowers it at first, then raises it again.

*Animation, slide S9-2 · The triple trade-off*
- **The U-curve:** a plot of error against complexity (orders 1–8). The training-error curve slides steadily down. The validation-error curve dips, then rises into a U, its minimum marked. Both are computed by script.
- **More data:** a shower of new points rains onto a small data inset. The U redraws lower and flatter, but its right side still rises: *helps, up to a point*.
- Three corner labels name the trade-off: *complexity · data · error on new examples*.

**S9.3: Validation and test**
- Estimate generalization with data the learner didn't train on. Split the data: fit each candidate on the **training set**, and keep the one with the lowest error on the **validation set**.
- Once you've chosen with the validation set, it's no longer unseen. To report the error, use a third set, the **test set**.
- Like a course: worked examples in class are the training set, the exams are the validation set, and the problems you meet at work later are the test set. Reuse last year's exam, and a smart student skips the lectures and memorizes the answers.
- Each split is one random sample of many possible ones, so repeat the training and validation on several splits, and check that a difference between two models is bigger than their usual wobble.

*Animation, slide S9-3 · Validation and test*
- **Three sets:** the dataset as a deck of cards, cut into three piles: *training*, *validation*, *test*.
- **The course:** a chalkboard (*worked examples*), an exam paper (*exams*) and an office desk (*later, at work*) slide under the three piles and link to them.
- **The reused exam:** the exam paper stamps *2025*, then *2026* with the same questions. A student icon pockets an answer key: *memorized*.
- **Repeated splits:** the deck is riffle-shuffled and re-cut five times, the cards arcing between the hands. Each deal leaves an error dot, and the dots form a band labelled *the usual wobble*. Two models' bands are compared, and only a gap wider than the band counts.

## S10. Three decisions (~1.5 min) *[§2.8, eq. 2.19 onward]*

**S10.1: Model, loss, optimization**
- The setting in general: a sample of N examples, independent and identically distributed (**iid**). The output is 0 or 1 for two classes, a one-of-K code for K classes, a real number for regression.
- Three decisions make a learner:
  - a **model** g(x|θ): the hypothesis class, chosen by the designer; θ picks one hypothesis;
  - a **loss** L that measures how far g(x|θ) is from r, summed over the examples;
  - an **optimization** procedure that finds the θ with the smallest total loss. Sometimes there's a formula; often there isn't, and then it matters whether there's one best answer or many local ones.

*Animation, slide S10-1 · Model, loss, optimization*
- **The three sockets** (recurring element 3): three slots on a dark panel, *model · loss · optimization*.
  - *model* takes a tray of shapes (rectangle, line, curve) and one clicks in, `g(x|θ)`;
  - *loss* takes a small meter, `L(r, g)`;
  - *optimization* opens the error landscape seen from above as a topographic map, drawn with `contourLines`, the video's only contour map. Two basins show; a ball rolls into the deeper one, and a ghost ball, started elsewhere, gets stuck in the shallow one: *one best answer, or local ones*.
- The sample chip *iid* sits above the panel, beside the three output types: *0/1 · one-of-K · real*.

**S10.2: What has to hold**
- It works when the model has enough capacity to contain the truth, there's enough data to pin down a good hypothesis, and the optimizer can find it.
- Learning algorithms differ in exactly these three: the model, the loss, and the optimization.

*Animation, slide S10-2 · What has to hold*
- Three padlocks hang on the socket panel, *enough capacity*, *enough data* and *a good optimizer*, and click open in turn.
- A carousel of three algorithm cards, labelled *learner A, B, C (illustration)*, swaps a different part into one socket each time: *learners differ in these three*.

## S11. Close (~0.5 min) *[S0 callback]*

**S11.1: Back to the survey**
- The survey's cars fit infinitely many rectangles. Learning chose a shape (the inductive bias), counted mistakes (the loss), and searched for the best rectangle (the optimization), then checked it on cars it had never seen.
- One line: **many hypotheses fit the examples; learning picks one with an assumption you choose, and checks it on data the learner never saw.**

*Animation, slide S11-1 · Back to the survey*
- **The survey returns:** the projector and thumbs from S0-1 return briefly. The S0-2 pile of rectangles glows on the car plane.
- **One rectangle:** the three sockets light in turn, *bias · loss · optimization*, and the pile collapses into one rectangle with its four handles.
- **An unseen car:** a new car point arrives, unseen, and is classified ✓.
- **The last line** sets, with a `shine` sweep across it, the video's only shine: *many hypotheses fit the examples; learning picks one with an assumption you choose, and checks it on data it never saw.*

---

## Storyboard notes (2026-12-08)

The storyboard is in `storyboard/index.html`: 35 scenes, one per slide, and 172 stills, one per narration cue plus each scene's end state. The stills are frames of the video itself. Timing is estimated from the script: 17:49 of narration, 18:29 with chapter bumpers; the voiced length will come in shorter, as Ch. 1's did. The Remotion project is in `video/`, copied from *An Algorithm From Data* with `.env` symlinked. The narration is in `video/src/script/p1–p3.mjs`: about 14.1k characters, three `<gap 4>` pause beats, and it passes the banned-word check.

**Computed, with the build failing if a check breaks (Appendix A.17).** All of it is in `video/src/motifs.tsx`.
- **Car plane:** 8 positives and 12 negatives on 0–100 scales give S = [40, 65] × [42, 66] and G = [28, 78] × [30, 80], found by growing each side of S to the nearest blocking negative. The build asserts that G holds every positive and no negative. The halfway rectangle and the margin lines are computed from S and G.
- **Shattering:** the diamond (all 16 labellings), the row of four (*+ − − +* fails), the five points (the inner one is always swallowed) and the triangle (8 of 8) are all asserted. The XOR inset's eight lines come from a search over directions.
- **PAC:** the bars assert 176, 351 and 204.
- **Regression:**
  - the least-squares line and its residual squares, with the average squared error shown on screen;
  - fits of order 1, 2 and 6 on seven noisy points from a hidden cubic (order 6 interpolates them exactly);
  - the U-curves: training and validation error by order, for 12 and for 40 training points, against 200 validation points.
- **Boolean functions:** the sixteen cards are the bit patterns of Table 2.1, and the culls are computed. The build asserts that the example removes h₅–h₈ and h₁₃–h₁₆, and the 309 digits of 2¹⁰²⁴ come from BigInt.

**Fixes made while building:**
- **`contourLines`:** spacing and scale are in pixels (minimum 1 and 20). Fractional values drew nothing, so the parameters are now spacing 18, scale 150.
- **`shine`:** it brightens pixels, so on white text it was invisible. The closing line now sits on a dark card, with a stronger sweep.
- **S4-2's camera push-in** spilled the magnified plane over the formula text, so the zoomed layer is now clipped to the plot's half of the frame.
- **S0203's price tags** use € signs instead of coin emoji, which may not render.

**Changes from the slide plan:**
- **S0-1:** the projector card flips eight times, faster than planned, so the survey fits the narration. Its points drop into a small plane beside the projector.
- **S1-1:** the *ignored* tray is a label and arrow, not a drawn tray.
- **S3-1:** the L is the region where price < 38 or power < 36. The three rectangle placements are tall, wide and all-covering.
- **S5-1:** the thermal view shows a z-layer drawn as greyscale discs, with the two look-alike cars at z = 0.95 and 0.12, through `thermalVision`. The cars' marks stay on top in both views.
- **S5-2/S5-3:**
  - the wiggly curve is a closed polar curve, 28 control points around the positives, bulging toward the outside positive and dented toward the two inside negatives;
  - the razor relaxes it toward a circle, the simple shape, rather than to the rectangle itself.
- **S6-1:** the reject hatch (no class, or two) is revealed with `venetianBlinds` in 14 horizontal slats.
- **S8-2:** the eight surviving cards close ranks to the right of the row, rather than in place.
- **S9-3:** the "deck" is three piles of blank cards. The course icons are drawn (chalkboard, exam, desk), not emoji.
- **S10-1:**
  - `contourLines` is a generated field, so the two basins are drawn separately on top of it, and the panel is labelled *illustration*;
  - the loss meter is a gauge.
- **S11-1:** the projector and thumbs from S0-1 don't return. The close is the S0-2 pile collapsing into one handled rectangle while the three decision cards light up.

**Tools:**
- `video/tools/frame.mjs` and `video/tools/sheet.mjs` render chosen frames (`ID@cue±N`, `ID@fN`, `ID@end`).
- `node video/tools/stills.mjs [ID …]` rebuilds the storyboard.

## Appendix A: Facts to confirm or decide before building

1. **Empirical error: count or proportion.** The text calls the empirical error "the proportion of training instances where predictions of h do not match", but its equation 2.6, E(h|X) = Σₜ 1(h(xᵗ) ≠ rᵗ), is a count: there's no 1/N. Equation 2.10 sums the same way over classes. The regression error 2.16 does divide by N. The video says "counts the mistakes" for classification and "the average squared difference" for regression, which matches the formulas. Dividing by N would make 2.6 a proportion; either is fine for comparing hypotheses on one training set.
2. **The PAC strips.** The source's argument is loose about which strips it means. The standard argument (Blumer et al. 1989) fixes four strips inside C before sampling, one per side, each with probability exactly ε/4 under p(x). If a training example lands in every strip, S's edges reach into every strip, and the error region C − S lies inside their union, with probability at most ε. S4.2 states it that way. The bound N ≥ (4/ε) ln(4/δ) and the use of 1 − x ≤ e^(−x) are correct. The source's "log" is the natural log.
3. **PAC numbers (computed, not in the source):**
   - ε = 0.1, δ = 0.05: N ≥ 175.3, so 176;
   - ε = 0.05: 351;
   - δ = 0.025: 204;
   - δ = 0.01: 240;
   - ε = 0.01: 1,753.
4. **VC wording.** "It tells us that using a rectangle … we can learn only datasets containing four points" is the source's own straw man, which it then answers. The video states the precise claim: some four points can be shattered and no five can. It then gives the source's answer: the world is smooth, so real datasets of any size can be learnable.
5. **Pause 1's answer** is the source's Exercise 3 solution. It holds in the noise-free case the source assumes, where C really is a rectangle and S ⊆ C. With noise, S can make false positives. The answer card says "on clean data".
6. **Pause 2's answer** is the source's Exercise 9: the VC dimension of a line (half-plane) in the plane is 3. Checked by brute force over directions: three points not on a line are shattered, and the XOR square is not.
7. **Least squares (eq. 2.17).** w₁ = (Σₜ xᵗrᵗ − x̄ r̄ N) / (Σₜ (xᵗ)² − N x̄²), w₀ = r̄ − w₁x̄. Correct. It is shown once, unread. The demo data for S7 and S9 is generated by script: a cubic plus Gaussian noise, about 8–12 points. The fits of order 1, 2 and 6 are computed, as are the training and validation errors for the triple trade-off picture. It is labelled as an illustration.
8. **Table 2.1 and its example.** Checked: the sixteen columns are every 0/1 labelling of the four inputs. The row x₁ = 0, x₂ = 1 is 1 exactly in h₅–h₈ and h₁₃–h₁₆, so "output 0 removes h₅, h₆, h₇, h₈, h₁₃, h₁₄, h₁₅, h₁₆" is right. After N distinct examples, 2^(2^d − N) functions remain. Pause 3: 2^(4 − 3) = 2.
9. **Shattering by rectangles, checked by script:**
   - four points in a diamond (0,1), (1,0), (0,−1), (−1,0): all 16 labellings separable;
   - four collinear points: not shattered.

   That no five points can be shattered is the standard result: of any five points, take the leftmost, rightmost, highest and lowest, which is at most four points, and label the fifth negative. It is stated, not demonstrated.
10. **Triangles have VC dimension 7** (Exercise 10). It is not used; mentioning it is an optional aside (Appendix D).
11. **"Cross-validation".** The source uses the word for choosing by error on a held-out validation set, then adds that splits should be repeated. The video says "validation set" and "repeat on several splits" and doesn't name k-fold schemes or significance tests (the source defers them to a later chapter).
12. **"All healthy people are alike; each sick person is sick in his or her own way"** echoes the opening of *Anna Karenina*. The source doesn't attribute it; the video uses it as a plain sentence, with no attribution.
13. **People and dates, on screen only:**
    - Vapnik and Chervonenkis (early 1970s; S3.2, named in the term itself);
    - Valiant (1984, PAC; S4.1);
    - Mitchell (version spaces, candidate elimination; S2.1);
    - Winston (1975, near miss; S2.4);
    - Angluin (1988, queries; S2.4);
    - Dietterich (2003, the triple trade-off; S9.2).

    The voiceover uses only "Vapnik and Chervonenkis", inside "VC dimension".
14. **Candidate elimination and S-/G-sets.** The source notes that S and G may not be unique (S-sets and G-sets) and that an algorithm updates them one example at a time. The video assumes, as the source does, enough data for a unique S and G, and gives the algorithm one line at most (Appendix D).
15. **Not in the video:**
    - the source's Notes paragraph on convexity and convergence speed, reduced to one clause in S10.1 ("one best answer or many local ones");
    - Vapnik's remark "Nothing is more practical than a good theory";
    - the source's advice to think with a pencil before programming.

16. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the projector, car photos and thumbs (S0-1, S11-1);
    - the car card's feature list (S1-1);
    - the true class C (S1-3);
    - the L-shaped class (S3-1);
    - the lookup table (S3-5);
    - the dartboard and its twenty darts (S4-1);
    - the three noise panels and the thermal view (S5-1);
    - the wiggly curve and the resample ghosts (S5-2); the razor (S5-3); the elastic bands (S7-3);
    - the three-class and digits/health data (S6);
    - the polynomial data (S7, S9);
    - the card deck, the course icons and the exam stamps (S9-3);
    - the error landscape and its contour map (S10-1);
    - the algorithm carousel (S10-2).
17. **Exact things to compute by script before building:**
    - the car-plane point set, with S and G computed as the tightest rectangle around the positives and the largest that excludes every negative, the halfway rectangle, and the margin lengths (S2);
    - the 8 and 16 labelling miniatures with their separating rectangles, the failing collinear and five-point panels, and the XOR line sweep (S3), reusing A.9's checks;
    - the PAC bars (A.3) and the strip probabilities on the illustrative C (S4-2);
    - the least-squares fit, the residual squares and their mean (S7-2);
    - the polynomial fits of orders 1, 2 and 6, and the new point's miss (S7-3);
    - the training and validation curves for orders 1–8 at two data sizes (S9-2);
    - the five reshuffled splits' errors (S9-3);
    - the card culls from Table 2.1 (S8-2, S8-3);
    - the 309 digits of 2¹⁰²⁴ (S8-1).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| VC | V-C | "V C" |
| Vapnik–Chervonenkis | VAP-nik cher-vo-NEN-kis | "Vapnik and Chervonenkis" (pretest) |
| PAC | pack | "P A C", then "probably approximately correct" (pretest; avoid "pack") |
| ε, δ | epsilon, delta | "epsilon", "delta" |
| θ, θ\* | theta, theta star | "theta" |
| x₁, x₂, xᵗ, rᵗ | x one, x two, x t, r t | spelled in the narration |
| p₁, p₂, e₁, e₂ | p one … e two | spelled |
| hᵢ, h₅ | h i, h five | spelled |
| `ln(4/δ)` | log of four over delta | "the natural log of four over delta" |
| 2^(2^d) | two to the two to the d | spelled |
| iid | I-I-D | "independent and identically distributed", then "I I D" |
| arg min | arg min | "the arg min" (pretest) |
| Occam | OCK-um | "Occam" |
| G-set, S-set | G set, S set | spelled |

## Appendix C: Build plan

The Remotion pipeline of *An Algorithm From Data*:
- the project in `products/between-s-and-g/video/`, copied from `products/an-algorithm-from-data/video/` with `cp -cR`, and `.env` symlinked to the existing git-ignored key file;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v4 final), the STT check (`tools/stt.mjs`), render, `meta.mjs` and the thumbnail;
- a deck page, a viewer entry under Machine Learning → Chapter 2 (`viewer/catalog.py`, after Chapter 1), and a `VIDEO_INDEX.md` row.
- **Watch for the magnify shader.** Its vertical origin differs between stills and the encoded video, so any effect box must be centred on its subject.

**Built (2026-12-08):** the storyboard: 35 scenes and 172 stills, 18:29 estimated. See *Storyboard notes*.

**Built (2026-12-08): the video.**
- Narration: Clyde on `eleven_v4` with no audio tags. 35 scenes, 16:20 of speech, and a 17:00 timeline (1020.37 s).
- STT check (Scribe): two lines were reworded and re-voiced. S0601 had "Class i's … h i", which came back ambiguous; it now reads "its own cars are the positives, and everyone else's are the negatives". S0701 had "N points", which was heard as "endpoints"; it now reads "five points fix a polynomial of degree four". Every scene then checked ok.
- All 172 stills were re-rendered with voiced timing and reviewed.
- The first render was checked frame by frame at the effect scenes and found two kinds of bug, which the stills had hidden at their small size. Both were fixed before a second render.
  - **Unset text colour.** Four plain `div`/`span` texts had no colour and fell back to black on the dark ground: S0401 "19 / 20 inside", S0402 "all 40 miss", the S0702 formula and the S0703 "order N" labels. The S0802/S0803 truth-table chips also got an explicit colour, as a precaution.
  - **Overlaps.**
    - In S0301, S0601 and S0602 the "illustration" badge sat on the y-axis label; it now sits to its right.
    - In S0701–S0703 the badge covered the y-arrow tip.
    - S0502's two bottom lines collided.
    - The S1101 label ran into the arrowhead.
- Output:
  - `out/between-s-and-g.mp4`, hard-linked as `deck/video.mp4`;
  - `out/chapters.txt` (12 chapters);
  - `out/between-s-and-g.srt` (322 cues);
  - `out/thumbnail.png` and `deck/thumb.jpg`;
  - `deck/` (index.html, chapters.js, captions.vtt, video.json).
- Indexed in the viewer (Machine Learning → Chapter 2) and in `VIDEO_INDEX.md`.

## Appendix D: Decisions

- **Title.** *Between S and G* is a working title. Alternatives: *Probably Approximately Correct*; *Many Rectangles Fit*; *The Family-Car Rectangle*. *Probably Approximately Correct* is also the title of Valiant's 2013 book, so it is better avoided.
- **Depth of PAC.** Keep the full four-strip argument (S4.2), as planned, or show only the result and the 176 / 351 / 204 numbers (saves ~50 s). Recommended: keep it. It is the one place the video shows a learning guarantee being derived, and it is short.
- **Active learning (S2.4).** Keep as one beat, or fold into S2.2 as a sentence. Recommended: keep; it follows straight from the S–G picture.
- **Candidate elimination** gets at most one line in S2.1, or none.
- **Optional asides** (each ~15 s):
  - triangles shatter seven points (Exercise 10);
  - an ellipse fits correlated price and power better than a circle (Exercise 1's solution);
  - two rectangles can represent any class, given enough of them (Exercise 2's solution).
- **Length.** About 22–23 minutes. If time is short, cut in this order:
  1. S6.2's second paragraph, on digits and medical data (~20 s);
  2. S2.4, active learning (~35 s);
  3. S7.1's interpolation and extrapolation lines (~20 s);
  4. S5.2's "simple to explain" bullet (~10 s);
  5. S9.3's last bullet, on repeated splits (~20 s);
  6. S4.2's strip derivation, keeping the formula (~50 s).
- **Exercises used:**
  - 3 → pause 1;
  - 5 → S2.4;
  - 9 → pause 2.

  Not used: 1, 2, 4, 6, 7, 8, 10, 11, 12, 13, 14. Exercise 6 (robust regression with absolute error) is touched in one clause in S7.2.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Chapter opening (two-class, multiple classes, regression) | S0.2 (in passing) |
| §2.1 family car survey, positive and negative examples, prediction and knowledge extraction | S0.1 |
| §2.1 input representation (price, engine power), eqs. 2.1–2.3, Fig. 2.1 | S1.1 |
| §2.1 rectangle, eq. 2.4, hypothesis class, Fig. 2.2 | S1.2 |
| §2.1 eq. 2.5, empirical error eq. 2.6, Fig. 2.3 (false positive and negative) | S1.3 |
| §2.1 generalization; S, G, version space, Fig. 2.4; S-sets, G-sets, candidate elimination | S2.1 |
| §2.1 margin, Fig. 2.5; doubt and reject | S2.2 |
| §2.1 H must have enough capacity | S3.1 |
| §2.2 shattering, VC dimension, Fig. 2.6, collinear points, five points, smooth world, lookup table | S3.2–S3.5 |
| §2.3 PAC definition, four strips, Fig. 2.7, eq. 2.7 | S4.1–S4.3 |
| §2.4 noise sources, Fig. 2.8, four reasons for simplicity, bias and variance, Occam's razor | S5.1–S5.3 |
| §2.5 K classes, eqs. 2.8–2.10, Fig. 2.9, reject; two hypotheses; similar vs different class shapes | S6.1–S6.2 |
| §2.6 interpolation, extrapolation, regression, hidden variables, eqs. 2.11–2.14 | S7.1 |
| §2.6 linear model, squared and absolute error, eqs. 2.15–2.17 | S7.2 |
| §2.6 quadratic eq. 2.18, Fig. 2.10, Occam's razor in regression | S7.3 |
| §2.7 Boolean functions, Table 2.1, elimination, ill-posed | S8.1–S8.3 |
| §2.7 inductive bias (rectangle, margin, line, least squares) | S8.4 |
| §2.7 capacity, model selection, generalization, underfitting, overfitting | S9.1 |
| §2.7 triple trade-off (Dietterich) | S9.2 |
| §2.7 training, validation and test sets, course analogy, reused exams, random splits | S9.3 |
| §2.8 iid sample, model, loss, optimization, three conditions | S10.1–S10.2 |
| §2.9 Notes: Mitchell (version spaces), Winston (near miss), Angluin (active learning) | S2.1, S2.4 |
| §2.9 Notes: Vapnik and Chervonenkis, Valiant, Blumer et al., Kearns and Vazirani | S3.2, S4.1–S4.2 (names on screen only) |
| §2.9 Notes: convexity and convergence | S10.1 (one clause) |
| Exercises 3, 5, 9 (with solutions where given) | pause 1, S2.4, pause 2 |
| Exercises 1, 2, 4, 6–8, 10–14 | not used, or optional asides (Appendix D) |
| References | not used |
