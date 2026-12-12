# Few Points Decide *(working title)*
### Support vector machines from the ground up: the widest gap, the same answer found from two sides, curves from straight lines, how they're trained at scale, the jobs they stretch to, where they worked by 2000, and whether they deserved the excitement

*An outline for a presentation of `material/SVM-paper.pdf`: Kristin P. Bennett and Colin Campbell, "Support Vector Machines: Hype or Hallelujah?", SIGKDD Explorations 2(2), December 2000 (13 pages). The text layer is garbled (its fonts have no usable encoding), so every page was read from its image. Bracketed headings name the source's sections, for the builder only. Every number on screen is either a figure the source states or a value computed by `check/check.py` (59 checks, all passing); the toy datasets the video draws are defined there.*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the paper", "the tutorial", "the authors", "this article", "Section 4", "Figure 2" or "equation 7", and never refers to another video. Studies are named as studies ("a face-recognition study"), with a small source tag on screen (authors, venue, year).
- **Simplified past calculus.** The source leans on mathematical programming (quadratic and linear programs, Lagrangian duality), Mercer's theorem and statistical learning theory. The video keeps every idea and drops the machinery (Appendix D lists each simplification):
  - a dot product is a weighted sum: each measurement times its weight, added up;
  - a quadratic program is *finding the lowest point of a smooth bowl while obeying straight-line rules*; a linear program is the same with flat sides;
  - duality is *one question asked from two sides, with one answer*, shown by the pictures agreeing, never derived;
  - Mercer's theorem is *only some similarity functions qualify: those that equal a dot product in some bigger space*;
  - capacity and generalization bounds are *how many ways a shape can fit the data*;
  - norms are *two ways to measure length: straight across, or part by part*.

  The only formulas on screen are `f(x) = sign(w·x − b)`, the gap width `2 / length of w`, the three kernels, the final classifier, and the ε-insensitive cost. None of the source's dual programs (its equations 1, 3, 5, 7–9, 12–19) is shown.
- **The time is stated.** The state of the art is the state at the end of 2000. The narration says "by 2000" where it matters (records, open questions), and nothing is updated with later results.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S2.2, S5.3 and S6.4), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.** The rules:
  - Each animation shows what the narration is on. One moving idea per slide, moving only while the narration is on it.
  - During each countdown only the question, its figures and the ring show, and nothing moves or hints at the answer.
  - Toy data (the field, the stray, the ring, the ten-measurement set, the novelty cloud) is tagged *illustration* the first time it appears; every value drawn from it comes from `check/check.py`. Study figures are exactly as the source states them.
  - **The world is a pasture,** used lightly, and only where it shows the mechanism: the separating line is a fence line, the margin a mown strip, a convex hull a pen of hurdles, a support vector a point standing on the strip's edge. The points themselves stay the source's own marks: **orange circles** (+1) and **black squares** (−1). Sections S7, S8 and S10 leave the world for plain diagrams.
  - **Recurring elements:**
    - **The field**: the 18-point toy dataset (9 circles, 9 squares) on a 10 × 10 pasture (S1-1 to S3-3, S4-1, S5-1, S5-2, S7-1, S8-2, S11-2).
    - **Bold rings** on support vectors, drawn as the source draws them (a thick outline circle).
    - **Three ear tags**: *MARGINS*, *DUALITY*, *KERNELS*, clipped to a rail in S0-2; each lights when its idea is done (S2-1, S3-2, S6-3) and all three are called back in S11-1.
    - The countdown ring.
  - **Heavy effects, each used once and for one meaning:**
    - `contourLines`: the bumpy landscape of a training problem with false dips, in the inset (S3-3);
    - `thermalVision`: the radial-basis kernel as similarity heat around a point (S6-5);
    - `rainFall`: data arriving faster than memory can hold its pairs (S8-1);
    - `sphere`: the region of normal data wrapped onto a ball (S9-2);
    - `tile`: 200 face images multiplied into 1,400 shifted and zoomed copies (S10-1);
    - `dotGrid`: a microarray's spots, one per gene (S10-3).

    All six are among the least-used in the ledger (8–9 uses each), and none is used by *Draw the Line* or by the three-part *The Widest Margin* outline, the two other videos on this topic.
  - **First choices that collided with earlier outlines and were replaced** (grepped across all 155 outlines; *The Widest Margin*, written the same day from another source, matters most):
    - lifting the ring onto a bowl (*Draw the Line* lifts points onto a parabola), now a stencil laid over each point's five new measurements;
    - a taut thread pulled between the hulls and a rubber band snapping round them (*The Widest Margin*), now hurdle pens and hedges growing until they meet;
    - jittering points with a ripple effect for robustness (*The Widest Margin* uses `wave` for it), now reach discs round each point;
    - slack rods stacking into a column (*The Widest Margin*), now hoof-print trails;
    - lines from support vectors summing into a gauge for the vote (*The Widest Margin*), now hops along a score line;
    - the pause "two ways to 36" with (1, 2) and (3, 1) (*The Widest Margin*'s Part 2 pause), now "which table is bigger?";
    - a protractor for the turning range (*Close Enough*, *Arrows and Angles*), now swing wedges painted on the grass;
    - ballot boxes (*Draw the Line*, *Ask the Neighbours*), price tags (*Two Thirds Sure*, *Not a Computer*), a taxi route for city-block length (an earlier machine learning video), a spirit level (an earlier outline): all dropped.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 19 min: 12 sections, 31 beats, about 15,000 characters of narration at the real eleven_v4 rate (about 13.7 characters a second), plus three 4 s pauses. |
| **Assumed audience** | Someone comfortable with algebra and a little calculus (a function, a sum, e to a power, "find the minimum"), who has heard of machine learning and classifiers but not of support vector machines. No linear algebra beyond "multiply and add", no optimization theory, no statistics past a percentage. |
| **Thesis** | A support vector machine draws the boundary with the widest gap between two groups. That one choice brings three gifts: the answer depends on only a few points (the support vectors); the same answer can be found from a second direction (the closest points of the groups' outlines), which makes it a well-behaved problem with one best solution; and because the points only ever meet in pairs, a similarity function (a kernel) turns straight boundaries into curves for free. The same ideas stretch to feature selection, novelty detection and regression, and by 2000 they had led the field in faces, digits and genes. But they were no panacea: choosing settings, very large data, prior knowledge and explanation were still open. |
| **One-line answer** | Neither hype nor hallelujah: a sound, flexible tool with real limits. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **Classifier**, **label** (+1 / −1), **score**, **weights w**, **offset b**.
- **Margin** (the gap), **support vectors**.
- **Convex hull** (said as "the pen", with the term on screen once).
- **Duality** (one problem, two sides).
- **Slack**, **penalty C**, **soft margin**.
- **Kernel**, **polynomial kernel**, **radial basis function (RBF) kernel**, **sigmoid kernel**.
- **Cross-validation**, **leave-one-out**.
- **Novelty detection**, **ν (nu)**; **regression**, **ε (epsilon) tube**.

### Notation on screen
- Points as small marks: orange circles and black squares, as in the source's figures. The separating line in blue (#6aa9ff), the strip's edges dotted, support vectors with bold rings.
- Formulas in a serif math face, short and sparse; every symbol labelled in words beside it the first time (*w: which way the line faces*, *b: where it sits*).
- **Source tags:** small and bottom-left, for example *Fernández & Viennet, ESANN 1999*. No reference numbers.
- **Numbers:** study figures exactly as stated (5.5%, 9,298, 97,802). Toy values to two or three significant figures (2.45, 0.333), from `check.py`.
- Never more than about four lines of text besides a diagram.

### The field and other toy data (from `check/check.py`)
- **The field** (*illustration*): circles at (1.0, 7.6), (2.1, 8.9), (1.4, 6.1), (3.0, 7.2), (2.4, 5.2), (3.9, 8.4), (4.1, 6.5), (0.8, 4.6), (3.3, 4.4); squares at (6.2, 2.9), (7.4, 4.3), (6.7, 1.5), (8.3, 2.6), (6.0, 4.6), (8.6, 4.9), (7.6, 6.2), (5.4, 1.9), (8.9, 1.2).
  - Widest gap: `w = (−0.76, 0.29)`, `b = −2.24`, width **2.45**.
  - Support vectors: the circles (4.1, 6.5) and (3.3, 4.4), and the square (6.0, 4.6). Their weights: 0.170 and 0.163 for the circles, 0.333 for the square; the two sides balance (0.170 + 0.163 = 0.333).
  - Closest points of the pens: `c = (3.71, 5.47)`, a blend of the two ringed circles, and `d = (6.0, 4.6)`, the ringed square; distance **2.45**.
  - Turning range: a bare line can turn through **80.2°** and still separate; a strip 2.0 wide, **29.1°**; 2.4 wide, **5.0°**.
- **The stray** (*illustration*): one more circle at (7.0, 3.4), among the squares. The full pens overlap; with each corner capped at half (D = ½) the pens are **0.79** apart. Soft margin:

  | C | gap width | support vectors | training errors |
  |---|---|---|---|
  | 0.1 | 4.12 | 7 | 1 |
  | 1 | 3.01 | 5 | 1 |
  | 100 | 2.85 | 5 | 1 |

  At C = 1, the stray's slack is 2.49 (wrong side) and the square (6.0, 4.6)'s is 0.46 (inside the strip).
- **The ring** (*illustration*): 14 circles on a circle of radius 2.2, 8 squares: one at the centre and 7 on a circle of radius 0.8. The best straight line gets 63.6% right. The five new measurements `[r, s, rs, r², s²]` with `w = (0, 0, 0, 1, 1)` and `b = 2.25` separate every point: r² + s² is 4.84 on the ring and at most 0.64 in the core, and the cut is the circle of radius 1.5.
- **The vote** at a new point (4.4, 6.0): the three support vectors contribute −17.97, +9.70 and +6.66; minus b (+2.24) gives **+0.63**: a circle.
- **Ten measurements, two that matter** (*illustration*, 40 points): measuring w's length straight across keeps all 10 weights; part by part (C = 0.2) keeps **3**, including the two that matter.
- **The novelty cloud** (*illustration*, 60 points, ν = 0.1): **8.3%** land outside (5 of 60), **11.7%** are support vectors (7 of 60).

### Pause beats (4 s countdown ring each)
1. **S2.2:** *Delete every point except the three with rings. Does the line move?* No: the same line, the same gap. Only the support vectors decide it.
2. **S5.3:** *With the stray in the data, does a small C or a large C give the wider gap?* Small: at C = 0.1 the gap is 4.12 wide, at C = 100 it's 2.85.
3. **S6.4:** *Which needs the bigger table of similarities: 100 points with a million measurements each, or a million points with 100 measurements each?* The million points: a million squared is a million million entries; 100 points need only 10,000, however long each point is.

---

## S0. Cold open (~0.9 min) *[Abstract; §1 Introduction]*

**S0.1: Hype or hallelujah?**
- By 2000, one method seemed to be everywhere. Physicists used it to identify particles. Others used it to find faces in photographs, sort text into topics, hear knocking in car engines, read gene activity, and pick customers for marketing. It's called the support vector machine. When a method turns up everywhere at once, it's fair to ask: is it hype, or hallelujah?
- *On screen:* six small application fields, each labelled; the question.

*Animation, slide S0-1*
- **A mosaic of miniature fields.** On each application named, a small square tile drops into a 3 × 2 grid: inside each, a scatter of orange circles and black squares with a thin blue line between them. Labels under them: *particles*, *faces*, *text*, *engine knock*, *genes*, *marketing* (from the source's list of applications).
- On "everywhere at once", the tiles shrink back a step and the gaps between them close, so the six lines nearly join into one long, zigzagging fence.
- On "hype, or hallelujah?", the two words set across the mosaic, the first in dim grey, the second in warm gold, with the question mark between them pulsing once.
- End state: the mosaic under the question.

**S0.2: Three ideas**
- The answer rests on three ideas: margins, duality and kernels. All three show up on the simplest problem there is: two groups of points, and a straight line between them. We'll build the method from that, see how far it stretches, look at where it worked, and then decide.
- *On screen:* the three ideas as tags; the field.

*Animation, slide S0-2*
- The mosaic slides away and one tile grows to fill the frame: **the field** (*illustration*), a green pasture with 9 orange circles and 9 black squares.
- On each of "margins", "duality", "kernels", a yellow **ear tag** clips onto a rail along the top edge with a small spring, lettered with the idea. All three hang unlit (outline only).
- End state: the field, the rail with three unlit tags.

## S1. A line between two groups (~1.4 min) *[§2 Linear discriminants]*

**S1.1: A score and its sign**
- Each example is a point, described by its measurements, and labelled plus one or minus one: here, circles and squares. A straight-line classifier gives every point a score. Multiply each measurement by a weight, add them up, and subtract an offset, b. A positive score means circle, a negative one means square, and the line itself is where the score is exactly zero. The weights, w, set which way the line faces; b slides it back and forth.
- *On screen:* `f(x) = sign(w·x − b)`; `w·x = w₁x₁ + w₂x₂` (*a weighted sum*); *w: which way it faces*, *b: where it sits*.

*Animation, slide S1-1*
- On "gives every point a score", the pasture is shaded by score: warm on the circles' side, cool on the squares' side, fading to neutral at zero. The **fence line** stands where the shading turns.
- On "which way the line faces", a short blue arrow (w) stands on the fence at right angles, and the fence turns with it as the arrow swings a quarter turn and back; the shading turns too.
- On "slides it back and forth", the fence slides along the arrow's direction and back, the arrow riding with it; the shading shifts with it.
- End state: the fence at one separating position, the formula and labels beside the field.

**S1.2: Infinitely many lines**
- When the two groups can be separated, infinitely many lines do it. Which one should we pick? Most people prefer the solid line here to the dashed one, and the reason is robustness. Nudge a point a little, and the dashed line can start making mistakes; the solid one has room to spare. Without any other information, the line that sits furthest from both groups should do best on points it hasn't seen yet.
- *On screen:* two separating lines, solid and dashed *[builder: after the source's Fig. 1]*; *the same size of nudge for every point*.

*Animation, slide S1-2*
- Two fences stand on the field at once: a solid blue one and a dashed one that leans close to the squares.
- On "nudge a point a little", every point grows a pale **reach disc**: the same radius for all, showing everywhere the point could end up after a small nudge. The dashed fence cuts through three discs, which tint red where they cross it; the solid fence passes clear of every disc.
- On "furthest from both groups", the discs grow together, slowly, until the first ones touch the solid fence. Then they stop and fade, leaving that touching distance as a faint band.
- End state: the solid fence with a faint band, the dashed fence greyed.

## S2. The widest gap (~2.4 min) *[§2: maximizing the margin; QP (2)]*

**S2.1: Push the edges apart**
- So build that line directly. Draw two parallel lines, one beside each group, and push them apart until each one bumps into points. The strip between them is the margin, and the points it touches are the support vectors: here, just three. The classifier runs down the middle. If we scale w so the score is plus one on one edge and minus one on the other, the strip's width is two divided by the length of w. So widening the strip means making w shorter: the smallest w that still keeps every point on its own side of the strip. That's the whole training problem.
- *On screen:* *margin*, *support vectors*; `width = 2 / length of w = 2.45`; *keep every circle at score ≥ +1, every square at ≤ −1*.

*Animation, slide S2-1*
- **The mown strip.** On "push them apart", a narrow mown stripe appears along the fence, a lighter green with mower stripes, and its two edges slide outward symmetrically, dotted. The left edge stops as it reaches two circles; the right edge stops at one square.
- On "the support vectors", each of the three gets a bold black ring, drawn round it in one stroke (recurring element).
- On "two divided by the length of w", the score values `+1` and `−1` print along the two edges like kerb paint, and the width reads off between them: **2.45**.
- On "the whole training problem", the *MARGINS* ear tag on the rail lights yellow.
- End state: the field with the strip, three rings, the width.

**S2.2: Only three points (pause beat)**
- Before the answer: delete every point except the three with rings. Does the line move?
- *[4 s countdown]*
- It doesn't. The solution depends only on the support vectors. Every other point could move, or vanish, and as long as it stays out of the strip, nothing changes. That's where the name comes from: these few points support the answer. On real data, often only a small fraction of the examples are support vectors.
- *On screen:* during the countdown, the question, the field with its strip and rings, and the ring. Then: *same line, same width: 2.45*.

*Animation, slide S2-2*
- During the countdown: only the question, the field, the strip, the three rings and the countdown ring. Nothing moves.
- On "It doesn't", a breeze crosses the field from left to right: the fifteen unringed points lift like dandelion seeds and drift off the right edge. The strip, the fence and the three ringed points don't move a pixel, and the width label stays **2.45**.
- On "as long as it stays out of the strip", new seeds drift back in from the left and settle in different places, all outside the strip. Still nothing moves.
- End state: the strip, the three rings, a new scatter, *same line, same width*.

## S3. The same answer from the other side (~2.2 min) *[§2: convex hulls, QP (1), duality, dual QP (3)]*

**S3.1: Pens around each group**
- Here's a completely different way to find a line. Put each group in the smallest pen with straight sides that holds every one of its points. Mathematicians call it the convex hull. Now find the two points, one on each pen, that are closest together, and draw the line that crosses halfway between them, at right angles. Each of those closest points is a blend of a few corner points. Here, the circles' point is a blend of two circles; the squares' point is a single square.
- *On screen:* *convex hull*; `c` and `d`; distance **2.45**.

*Animation, slide S3-1*
- On "the smallest pen", **hurdle pens** go up: straight wooden hurdle panels unfold one after another around each group, hinged at the outermost points, orange pen round the circles, dark pen round the squares. Points inside the pens stay where they are.
- On "closest together", a low hedge starts to grow outward from both pens at the same speed, a green border thickening evenly on every side. The two hedges first touch at a single point, halfway between `c` and `d`; there they stop.
- On "at right angles", markers set on `c` and `d`, a dotted segment joins them, and the fence line is driven in through the touching point, perpendicular to the segment. The distance reads **2.45**.
- On "a blend of two circles", the two hurdle corners that make up `c` get thin connecting ticks to it; `d` sits on its square.
- End state: two pens, their hedges, `c`, `d`, the fence.

**S3.2: One question, two sides**
- Now lay the two answers on top of each other. It's the same line. It's built from the same three points, and the distance between the pens equals the width of the strip. That's no coincidence. Mathematicians call it duality: one problem, asked from two sides, with one answer. In both versions, each point gets a weight, and only the support vectors get weights above zero. The pen version has simpler rules, so it's the one that will stretch furthest.
- *On screen:* *duality*; the weights: *0.170, 0.163 (circles), 0.333 (square), all others 0*.

*Animation, slide S3-2*
- The strip picture from S2-1 slides in from the right as a translucent sheet and settles over the pens picture. The two fence lines land on each other exactly; the strip's two edges pass through `c`'s and `d`'s sides; the three rings land on the pen corners that built `c` and `d`.
- On "each point gets a weight", a small number tag hangs under every point: fifteen read `0` and fade, three stay bright, **0.170**, **0.163** and **0.333**.
- On "duality", the *DUALITY* ear tag lights.
- End state: the two pictures as one, three weight tags.

**S3.3: One bottom**
- Both versions are a standard kind of problem: find the lowest point of a smooth bowl while obeying straight-line rules. A bowl has one bottom, with no false dips to get stuck in, so any method that finds a bottom has found the best answer. Neural networks of the day didn't have that guarantee: where training ended up depended on where it started. And because this kind of problem had been studied for decades, good solvers were ready to use.
- *On screen:* *one lowest point; no false dips*; inset *a landscape with several dips (neural network training, for contrast)*.

*Animation, slide S3-3*
- The field gives way to a top-down map of the bowl: the training problem's cost over two of its weights, drawn as concentric SVG rings around one centre.
- On "one bottom", water floods in from the centre: the lowest ring fills first, then the next, the water spreading as one pool that stays one pool to the rim.
- On "Neural networks", a small inset shows a bumpy landscape's contour map, drawn with `contourLines` (this video's only use); water poured in there splits into three separate pools, each settling in a different dip.
- End state: the one full bowl, the three-pool inset.

## S4. Why a wide gap does well (~1.3 min) *[§3 Theoretical foundations]*

**S4.1: Fewer ways to fit**
- Why should the widest gap do well on new points? A branch of mathematics called statistical learning theory bounds the error on future data by two things: the error on the training data, and how flexible the classifier is. A bare line can turn through 80 degrees here and still separate the two groups. A strip two units wide can only turn through 29 degrees, and the widest strip hardly at all. A shape with fewer ways to fit the data has less room to fit its noise. So widening the margin limits flexibility, and that limit doesn't depend on how many measurements each point has. That's why the method can cope with thousands of attributes.
- *On screen:* *future error ≤ training error + a flexibility term* (in words); turning ranges **80.2°**, **29.1°** (2.0 wide), **5.0°** (2.4 wide).

*Animation, slide S4-1*
- **Swing wedges.** On "turn through 80 degrees", the bare fence pivots on a post at the field's centre, swinging as far as it can each way without crossing a point. Its sweep leaves a wide pale wedge painted on the grass, labelled **80.2°**.
- On "two units wide", a strip 2.0 wide replaces the fence and swings the same way, stopping sooner. Its wedge is painted in a second tint inside the first, **29.1°**.
- On "the widest strip", the 2.4-wide strip swings only a sliver, **5.0°**.
- End state: three nested wedges on the grass, their labels.

## S5. When the groups overlap (~2.4 min) *[§4 Linearly inseparable case; QPs (4)–(7)]*

**S5.1: One stray**
- Real data rarely splits cleanly. Add one circle among the squares, and the two pens overlap: no line separates the groups, and both methods fail. Take that one point away and everything works again. So the fix is to stop any single point from having that much say. Shrink each pen by capping how much weight any one corner can carry, here at a half. The shrunken pen's corners sit between points instead of on them, the two pens pull apart, and the line can be found as before.
- *On screen:* *overlap*; *each corner's weight ≤ ½*; the reduced pens **0.79** apart.

*Animation, slide S5-1*
- **The stray** (*illustration*): an orange circle trots in from the right edge and stops among the squares at (7.0, 3.4).
- On "the two pens overlap", the orange pen's hurdles swing outward to take it in; its new panels cross into the dark pen, and the overlapping patch of ground turns red.
- On "capping how much weight", every corner of both pens slides inward off its point, partway toward its neighbours, so each corner now stands between points. The pens contract like this until the red patch shrinks to nothing and a gap opens between them.
- On "found as before", the fence line drops into that gap, halfway between the reduced pens; **0.79** reads across the gap.
- End state: the two reduced pens, the gap, the fence.

**S5.2: Pay for mistakes**
- The gap version gets the same fix from the other side. Let each point break the rule by some amount, its slack, and charge a penalty, C, for every unit of slack. Now training balances two things: a wide gap, and few, small violations. In the weights, the change is tiny: every weight is capped at C, so no single point can dominate. This is the soft margin, and it's the version most people mean when they say "support vector machine".
- *On screen:* *slack: how far a point breaks the rule*; *minimize: (length of w)² ÷ 2 + C × total slack*; *weights ≤ C*.

*Animation, slide S5-2*
- The field with the stray and a soft-margin strip at C = 1 (width 3.01).
- On "break the rule by some amount", each violator leaves **hoof prints**: a trail of small prints from the edge of the strip on its own side, out to where it stands. The square at (6.0, 4.6) has a short trail, **0.46**, inside the strip; the stray has a long one, **2.49**, all the way across the fence.
- On "charge a penalty, C, for every unit", each trail's prints turn amber one by one, as if being counted.
- On "capped at C", the three-weight tags from S3-2 return over the support vectors with a thin ceiling line drawn above them at C.
- End state: the strip, two trails with their lengths, the capped tags.

**S5.3: Small C or large C? (pause beat)**
- Before the answer: with the stray in the data, does a small C or a large C give the wider gap?
- *[4 s countdown]*
- A small one. When violations are cheap, the method buys width. At C equal to one tenth, the gap is 4.12 wide, with seven support vectors. At C equal to one, it's 3.01. At a hundred, it's 2.85. A large C tries harder to keep every point out of the strip, and the strip narrows. Either way, the stray stays on the wrong side. Choosing C means choosing the balance.
- *On screen:* during the countdown, the question, the field with the stray, and the ring. Then the C table.

*Animation, slide S5-3*
- During the countdown: only the question, the field with the stray, and the countdown ring. Nothing moves.
- On "At C equal to one tenth", a wide strip mows itself across the field, and the number **4.12** is painted on the grass inside it like a road marking, with `C = 0.1 · 7 support vectors` beside it.
- On "At C equal to one" and "At a hundred", the strip is re-mown narrower each time, and the painted number is repainted: **3.01**, then **2.85**. The rings move to the strip's new edges.
- On "the stray stays on the wrong side", the stray's outline flashes once.
- End state: the C = 100 strip, its painted width, and the three-row table beside the field.

## S6. Curves from straight lines (~3.6 min) *[§5 Nonlinear functions via kernels; Table 1; dual (9)]*

**S6.1: A ring**
- Now a harder shape: squares in the middle, circles in a ring around them. No straight line can split this; the best one gets under two thirds right. The classic fix is to make new measurements from the old ones. From r and s, make five: r, s, r times s, r squared, and s squared. A straight cut in those five measurements can be a curve back in the original two. Here, weights zero, zero, zero, one, one just add r squared and s squared, and cutting at 2.25 gives a circle.
- *On screen:* the ring (*illustration*); *best straight line: 63.6%*; `[r, s, rs, r², s²]`; `w = (0, 0, 0, 1, 1)`, `b = 2.25`; *r² + s² = 2.25 is a circle of radius 1.5*.

*Animation, slide S6-1*
- A new small field: the ring of 14 circles around a core of 8 squares. A straight fence tries three positions, each leaving a cluster of points on the wrong side, which tint red; the best reads **63.6%**.
- On "make five", every point sprouts a small **strip of five gauges**, its own `r`, `s`, `rs`, `r²`, `s²`, as tiny bars.
- On "weights zero, zero, zero, one, one", a **stencil** with five windows, only the last two open, slides across all the gauge strips at once. Only the `r²` and `s²` bars show through, and each point's two visible bars stack into one height: **4.84** for every ring point, **0.64 or less** in the core.
- On "cutting at 2.25", a line marks 2.25 on every stack; the stacks sort themselves above and below it. Then the stencils lift away, and the cut is drawn back on the field as a circle of radius **1.5**, between the core and the ring.
- End state: the ring, the core, the circle.

**S6.2: Two problems**
- Making new measurements brings two problems. The first is overfitting: with more dimensions, there are more ways to fit noise. But the margin limits flexibility however many dimensions there are, so that one's handled. The second is cost. A 16-by-16 image has 256 values. All the products of up to five of them come to about 9.7 billion new measurements, for every single image. Nobody can compute those.
- *On screen:* *overfitting: handled by the margin*; *cost:* `256 values → 9,711,475,137 products of up to five`.

*Animation, slide S6-2*
- On "overfitting", a small check mark sets beside the word, with the *MARGINS* ear tag winking once on the rail above it.
- On "A 16-by-16 image", a small 16 × 16 grid of grey pixels (*illustration*) sits at the left. From its right edge, a strip of measurement cells starts **unrolling** to the right, the cells getting smaller as the view pulls back, until the strip is a hairline crossing the frame and running off its edge.
- On "9.7 billion", a counter at the strip's end rolls up to **9,711,475,137** and stops.
- End state: the pixel grid, the hairline strip, the count.

**S6.3: Only pairs**
- Here's the escape. In the weights version of the problem, the points never appear on their own, only in pairs, through one number per pair: their dot product, which measures how much they point the same way. So all training ever needs is that number, worked out as if in the big space. A kernel is a function that gives it directly from the original points, without making the new measurements at all. That's the third idea, and it's the one that turns a straight-line method into a curved one.
- *On screen:* *the points appear only in pairs: x_i · x_j*; *kernel: K(u, v) = the big space's dot product, computed from u and v*.

*Animation, slide S6-3*
- Five points from the ring field stand in a row (*illustration*).
- On "only in pairs", the points pair up with each other in turn: each pair leans together and **fuses** into a single small number badge, its similarity, and the badge drops into a row below. The points' own coordinates flake off and are never used again.
- On "without making the new measurements", a long ghosted strip of the big space's coordinates (from S6-2) flickers behind one pair and is crossed out, while the badge for that pair still drops into place.
- On "the third idea", the *KERNELS* ear tag lights.
- End state: a row of similarity badges, the points dim, three lit tags.

**S6.4: Which table is bigger? (pause beat)**
- Before the answer: training needs a similarity for every pair of points. Which needs the bigger table: a hundred points with a million measurements each, or a million points with a hundred measurements each?
- *[4 s countdown]*
- The million points. The table has one entry per pair, so its size is the number of points squared: a million million entries. A hundred points need ten thousand, however long each point is. Once the similarities are known, the number of measurements no longer matters; the number of examples does.
- *On screen:* during the countdown, the two options and the ring. Then `100² = 10,000` and `1,000,000² = 1,000,000,000,000`.

*Animation, slide S6-4*
- During the countdown: only the question, the two options as two short lines, and the countdown ring. Nothing moves.
- On "one entry per pair", a 100 × 100 square of cells sets small at the left, labelled **10,000**; a long measurement strip trails from each of its rows and is ignored.
- On "a million million", a second square starts at the same size and grows, its side reaching the frame's edge almost at once and continuing off-screen, while its label counts to **1,000,000,000,000**.
- End state: the small square and the label of the huge one.

**S6.5: The menu of kernels**
- Three kernels were the popular ones. The polynomial kernel, u dot v plus one, raised to a power d, gives curves of degree d. The radial basis function kernel, e to the minus the squared distance over two sigma squared, is a similarity that's one for identical points and fades with distance; sigma sets how fast. And a sigmoid kernel makes the machine a two-layer neural network. Not every similarity function qualifies: it has to equal a dot product in some bigger space, and mathematicians have a test for that; the sigmoid passes only for some settings. Swap a kernel in, and nothing else in the method changes.
- *On screen:* the three kernels: `(u·v + 1)ᵈ`, `exp(−‖u − v‖² / 2σ²)`, `sigmoid(η(u·v) + c)`; RBF similarity at 0, 1, 2, 3 σ: **1, 0.61, 0.14, 0.01**; *only similarities that are a dot product somewhere qualify*.

*Animation, slide S6-5*
- The three kernels set as a short menu on the left, each with its name.
- On "radial basis function", one point stands alone on a dark field at the right, and `thermalVision` (this video's only use) renders its similarity to every other location as heat: white-hot at the point, through orange and red, to cold blue far away. Four marks sit on a radius at 0, 1, 2 and 3 σ, reading **1**, **0.61**, **0.14**, **0.01**.
- On "sigma sets how fast", the hot zone contracts to half its radius and grows back.
- On "only for some settings", the sigmoid line on the menu gets a small amber footnote mark: *valid for some η, c*.
- End state: the menu and the heat map.

## S7. The whole recipe (~1.5 min) *[§6 Summary of SVM method]*

**S7.1: Four steps**
- Put together, training a support vector machine takes four steps. Choose the penalty C, a kernel, and its settings: for the radial basis kernel, the width sigma. Solve the weights problem. Recover the offset b from the support vectors. Then classify a new point by adding up the support vectors' votes: each one pushes the score toward its own label, in proportion to its weight and its similarity to the new point. Subtract b, and the sign is the answer.
- *On screen:* the four steps; `f(x) = sign( Σ yᵢ αᵢ K(x, xᵢ) − b )` with *yᵢ: label*, *αᵢ: weight*, *K: similarity*; the vote at (4.4, 6.0).

*Animation, slide S7-1*
- The four steps set as a numbered list on the left, each checked as it's said.
- On "classify a new point", the field returns with its strip and three rings, and a new grey point appears at (4.4, 6.0). Below the field, a horizontal **score line** runs from negative (black) to positive (orange), with a marker at 0.
- A marker hops along the score line, one hop per support vector, each hop starting from its ringed point's flash: **−17.97** for the square, **+9.70** and **+6.66** for the circles. On "Subtract b", a last hop of **+2.24**. It lands at **+0.63**, on the orange side, and the new point turns orange.
- End state: the list, the field, the score line with its four hops.

**S7.2: Choosing the settings**
- The settings are usually chosen by cross-validation: hold back part of the data, train on the rest, see how well each setting does on the part held back, and rotate. It works, but it's slow. By 2000, faster methods could estimate the error from a single training run. One, from Joachims, bounds the leave-one-out error, the error you'd get by leaving out each point in turn and retraining, using only the weights from one solution. So a kernel's setting could be tuned without retraining at all.
- *On screen:* *cross-validation*; *leave-one-out*; source tag *Joachims, ICML 2000*.

*Animation, slide S7-2*
- **Paddock rotation.** The field is split into five fenced paddocks, side by side. On "hold back part of the data", one paddock's gate closes and it greys out; the other four are mown (trained). On "rotate", the closed gate moves to the next paddock, then the next, five times in all, with a small run count ticking 1 to 5.
- On "a single training run", the five rotations collapse: the paddock fences fold flat, the whole field is mown once, and a single label sets: *estimate from one run*.
- End state: one mown field, the label.

## S8. Training at scale (~2.1 min) *[§7 Algorithmic approaches]*

**S8.1: The memory wall**
- Training means solving one of those bowl-shaped problems, and general-purpose solvers handle thousands of points. Linear-programming solvers handle tens or hundreds of thousands. Beyond that, the obstacle is memory. A curved classifier needs a similarity for every pair of points, so the table grows with the square of the data: sixteen thousand points already means 256 million entries.
- *On screen:* *thousands*, *tens to hundreds of thousands*; `16,000 × 16,000 = 256,000,000`.

*Animation, slide S8-1*
- A field on the left and an empty box on the right, labelled *memory*.
- On "the obstacle is memory", `rainFall` (this video's only use) drops points onto the field, heavier and heavier. Beside it, the table of pairs grows as a square inside the memory box: each time the rain doubles the points, the square's side doubles and its area quadruples.
- On "256 million", the square bursts the box's walls and keeps going; the box outline flashes red.
- End state: the overflowing square, the count.

**S8.2: A few at a time**
- So larger problems are solved in pieces. Some methods update one weight at a time, like the Kernel Adatron: simple, but slow on big data. Chunking and decomposition methods solve many small problems on a working set of the data, instead of one huge one; programs called SVMTorch and SVMLight work this way. The extreme is Platt's Sequential Minimal Optimization, which changes just two weights at a time. Why two? The weights have to stay balanced: the circles' weights add up to the squares'. Change one alone and the balance breaks. Change two together and it can hold, and a two-weight problem is small enough to solve with a formula.
- *On screen:* *one at a time · working sets · two at a time*; *balance: 0.170 + 0.163 = 0.333*; source tags *Friess, Cristianini & Campbell, ICML 1998*; *Platt 1999*.

*Animation, slide S8-2*
- The three methods set as three short labels across the top.
- On "the weights have to stay balanced", two **stacks of hay bales** stand side by side under the field: the circles' stack is two bales, **0.170** and **0.163**; the squares' stack is one bale, **0.333**. A string pulled across their tops runs level.
- On "Change one alone", one bale in the circles' stack swells; its stack rises and the string tilts. It shrinks back.
- On "Change two together", one circle bale swells while one square bale swells by the same amount; both stacks rise together and the string stays level.
- End state: the two level stacks, the three labels with *two at a time* highlighted.

**S8.3: Reshaping the problem**
- A third route reshapes the problem itself. Keerthi and colleagues built a fast method on the closest-points-of-the-pens picture. The Lagrangian support vector machine turns training into nothing more than systems of linear equations: about eleven lines of Matlab, solving problems with millions of points in minutes on a Pentium III. Other methods handled linear problems with 60 million points in 34 dimensions. By 2000, the size limit was moving fast.
- *On screen:* *eleven lines of Matlab*; *millions of points in minutes (Pentium III)*; *60 million points, 34 dimensions*; source tags *Keerthi et al. 1999*, *Mangasarian & Musicant 2000*, *Ferris & Munson 2000*.

*Animation, slide S8-3*
- On "the closest-points-of-the-pens picture", a small thumbnail of the two pens and their hedges from S3-1 sets in the corner (callback).
- On "eleven lines of Matlab", a notepad page with eleven short ruled lines (shown as grey bars, not code: *illustration*) writes itself line by line.
- On "60 million points", a point counter beside the page runs from **1 million** to **60 million** while a field behind it fills from scattered points to a fine dust.
- End state: the page, the counter at 60 million, the dusty field.

## S9. Same ideas, new jobs (~2.8 min) *[§8 SVM extensions: 8.1 LP, 8.2 novelty detection, 8.3 regression]*

**S9.1: A different ruler**
- The ideas can be re-aimed. First: change how the length of w is measured. Instead of straight across, add up the sizes of its parts. Then training becomes a linear program, a problem with flat sides instead of a bowl. Flat sides have a useful habit: most weights come out exactly zero. So the method picks its own features. On ten measurements where only two matter, the usual version keeps all ten weights; this one keeps three, and the two that matter are among them. With kernels, the same trick makes most points' weights zero: few support vectors.
- *On screen:* *length straight across* vs *length part by part*; *10 weights → 3* (*illustration*, 40 points).

*Animation, slide S9-1*
- Two short definitions set side by side: *straight across: √(w₁² + w₂² + …)* and *part by part: |w₁| + |w₂| + …*.
- Ten weight bars stand on a floor, labelled `x1` to `x10`, at the values from the usual version: all ten non-zero, of varied heights.
- On "most weights come out exactly zero", the bars re-set to the part-by-part solution: seven fall flat to the floor with a small thud each, one by one, and stay at zero. Three remain: `x1` and `x2` tall, `x9` barely above the floor.
- End state: three bars standing, seven flat.

**S9.2: Spotting the unusual**
- Second: no labels at all. Sometimes the task is to spot the unusual: a machine starting to fail, an abnormal blood sample. Fit the smallest ball that holds most of the data, and call anything outside it novel. Slack lets a few training points sit outside, and a setting called nu has a neat meaning: it's an upper bound on the fraction of training points left outside, and a lower bound on the fraction that are support vectors. In a small example of sixty points with nu at a tenth, 8.3% landed outside and 11.7% were support vectors. Other versions push a boundary away from the origin, or wrap a surface round the data with a linear program. They've flagged faults in ball-bearing cages and unusual handwritten digits.
- *On screen:* *novelty detection*; *outside ≤ ν ≤ support vectors*: **8.3% ≤ 10% ≤ 11.7%** (*illustration*, 60 points); source tags *Tax & Duin, ESANN 1999*; *Schölkopf et al. 1999*; *Campbell & Bennett, NIPS 2001*.

*Animation, slide S9-2*
- A flock of 60 grey points on a pasture (*illustration*). A **sheepdog** silhouette runs a loop around it and the loop settles into a circle, staked at the points it touches: the support vectors, each with a short stake.
- On "the smallest ball", `sphere` (this video's only use) wraps the pasture inside the circle onto a ball that bulges toward the viewer: the region of normal data as a sphere. The points outside stay flat around it.
- On "8.3% landed outside", the outside points blink amber and count: **5 of 60**; the stakes count: **7 of 60**. The inequality sets beneath.
- End state: the ball, the stakes, the amber outsiders, the inequality.

**S9.3: Predicting a number**
- Third: predict a number instead of a class. Around the prediction, draw a tube of half-width epsilon. Errors smaller than epsilon cost nothing; beyond it, the cost grows in a straight line. Points inside the tube don't matter at all; only those on its edge or outside become support vectors. Add slack for points above the tube and below it, keep w short, and you have epsilon support vector regression, the most common kind. Kernels let the tube curve.
- *On screen:* *cost = 0 if |error| ≤ ε, else |error| − ε*; for ε = 1: errors **0, 0.5, 1, 1.5, 3** cost **0, 0, 0, 0.5, 2**.

*Animation, slide S9-3*
- **A drover's lane**: a straight lane between two low hedges runs diagonally up the field, with the prediction line down its centre; orange points scatter along it (*illustration* *[builder: after the source's Fig. 12]*).
- On "cost nothing", points inside the lane grey out.
- On "grows in a straight line", the points outside it get small vertical gaps drawn to the nearest hedge, and below the field the cost curve draws itself: flat from −ε to ε, then rising straight on both sides. Five probe dots set on it at errors 0, 0.5, 1, 1.5 and 3, reading **0, 0, 0, 0.5, 2**.
- End state: the lane, the outside points, the cost curve.

## S10. Where it worked, by 2000 (~3.0 min) *[§9 SVM applications: 9.1–9.3]*

**S10.1: Faces**
- Faces. A standard set had 400 face images: ten each of forty people. Trained on 200 of them, five per person, a support vector machine had 5.5% error on the test images. With heavier preprocessing, 3.7%. Trained instead on 1,400 images, the 200 plus shifted and zoomed copies, the error fell to 1.5%. The best of the other methods compared managed 2.7%.
- *On screen:* error bars: **5.5%**, **3.7%**, **1.5%**, *best other method* **2.7%**; source tag *Fernández & Viennet, ESANN 1999*.

*Animation, slide S10-1*
- A wall of 200 small face cards (blank ovals with a hint of features, *illustration*, no real faces), five per person in forty columns.
- On "shifted and zoomed copies", `tile` (this video's only use) repeats the wall into a 7-fold grid, each copy slightly offset or scaled, until it reads **1,400**.
- On the error figures, four horizontal bars grow beside the wall: **5.5%**, **3.7%**, **1.5%** in blue, and *best other method* **2.7%** in grey, the shortest bar the invariant machine's.
- End state: the tiled wall, the four bars.

**S10.2: Handwritten digits**
- Handwritten digits. The US Postal Service set has 9,298 digits, each sixteen by sixteen values. Trained on 7,291 and tested on 2,007, a support vector machine beat a radial basis function network of the same size. And on a larger set, 60,000 training digits and 10,000 test digits, an invariant support vector machine by DeCoste and Schölkopf beat every other technique.
- *On screen:* `7,291 + 2,007 = 9,298`; *16 × 16*; *60,000 / 10,000*; source tags *Schölkopf et al., IEEE Trans. Signal Processing 1997*; *DeCoste & Schölkopf, Machine Learning 2001*.

*Animation, slide S10-2*
- A heap of envelopes (*illustration*) labelled **9,298** pours into two **mail sacks**: the first fills to **7,291** (*train*), the second to **2,007** (*test*).
- On "sixteen by sixteen", one envelope opens and a single handwritten digit shows on a 16 × 16 grid.
- On "60,000 training digits", two larger sacks set behind, labelled **60,000** and **10,000**, with a small gold rosette on them: *best of all methods compared*.
- End state: four sacks, the digit grid.

**S10.3: Genes**
- Gene activity. A microarray measures thousands of genes at once. In one ovarian cancer study, each sample had 97,802 measurements, and there were only 30 samples. A neural network would need 97,802 inputs. A support vector machine's cost follows the 30 samples instead, because each sample only enters through its similarities. On colon tissue, 40 tumour and 22 normal, testing each tissue with it left out of training misclassified six of the 62. On leukaemia, with 38 training and 34 test samples, a weighted-voting method got 29 right and declined to call 5; support vector machines got 30 to 32 right in all but one setting. They also matched new proteins to known families, and found where the protein-coding part of a gene starts.
- *On screen:* **97,802 × 30**; *colon: 6 of 62 wrong*; *leukaemia: weighted vote 29 + 5 declined; SVM 30–32 of 34*; source tags *Furey et al., Bioinformatics 2000*; *Golub et al., Science 1999*.

*Animation, slide S10-3*
- A microarray slide fills the frame: `dotGrid` (this video's only use) lays a fine grid of glowing spots, one per gene, in greens and reds (*illustration*). A counter on it runs to **97,802**.
- On "only 30 samples", thirty such slides stack into a thin deck. On "follows the 30 samples", the deck turns edge-on and the spots fold away; what's left is a small 30 × 30 square of similarities.
- On the colon and leukaemia results, two small result rows set under it: **6 of 62 wrong**; **29 + 5 declined** against **30–32 of 34**.
- End state: the 30 × 30 square and the two rows.

## S11. Hype or hallelujah? (~2.1 min) *[§10 Discussion]*

**S11.1: The case for**
- The case for. Geometry, solid mathematics, guarantees and practical algorithms meet in one method. There are no false dips to get stuck in. There are few settings: for a radial basis machine, just C and sigma, and the method chooses its own number of basis functions. Two people with the same data and settings get the same answer, which wasn't true of neural networks. Robust solvers already existed, the method is easy to use without being an expert, and the same three ideas cover classification, regression and novelty detection.
- *On screen:* six short lines: *no false dips*, *two settings*, *same answer every time*, *robust solvers*, *easy to use*, *one method, many jobs*.

*Animation, slide S11-1*
- The three ear tags slide down from the rail to the centre and hang together, all lit (callback).
- On "Two people with the same data", two copies of the field with its strip and rings slide in from opposite sides and overlap exactly, with no fringe anywhere; on "wasn't true of neural networks", a small inset shows two networks' curved boundaries landing in different places.
- The six lines set one at a time on the right as each is said.
- End state: the three tags, the merged fields, six lines.

**S11.2: The case against, as of 2000**
- The case against. No method wins everywhere, and support vector machines still took skill. The very largest problems needed better algorithms. Choosing C and the kernel mostly still meant cross-validation. Knowledge about the problem could get in only through how the data was prepared and which kernel was chosen. The support vectors explained little about why an answer came out as it did. And the data had to be real numbers: scaling, categories and missing values all needed handling first. So: neither hype nor hallelujah. A sound, flexible tool, still growing.
- *On screen:* six open questions: *always best?*, *massive data?*, *choosing settings?*, *prior knowledge?*, *explanations?*, *data format?*; closing line *neither hype nor hallelujah*.

*Animation, slide S11-2*
- The field returns, wide. Along its far fence stand six **field gates**, each left ajar, one swinging into place as each question is said, its label on a board above it.
- On "neither hype nor hallelujah", the two words from S0-1 return across the sky, both in the same neutral white this time, and between them settles *a sound, flexible tool*.
- End state: the field with its strip, rings and six open gates; the closing line.

---

## Appendix A: Corrections and checks

### A.1 Values computed by `check/check.py` (59 checks)
Every toy value above: the field's line, gap, support vectors and weights; the pens' closest points and the hedge-meeting point (the midpoint of `c` and `d` lies on the line, to 1e-4); "support vectors alone give the same line" (exact hard-margin solves, agreeing to 1e-6); the turning ranges; the stray's overlap, the reduced pens' gap and the C table; the slacks at C = 1; the ring's best line, heights and cut; the 9,711,475,137 count, which is C(261, 5), the number of products of up to five of 256 values including the constant; the RBF values; the weight balance; the vote; the 1-norm sparsity; the novelty fractions; the ε-cost table; and every sum and product of the study figures (400 = 40 × 10, 1,400 = 200 × 7, 7,291 + 2,007 = 9,298, 40 + 22 = 62, 27 + 11 = 38, 20 + 14 = 34, 24 + 1 + 10 + 3 = 38, 29 + 5 = 34, 16,000² = 256 million).

### A.2 Slips in the source (none of them shown)
1. **Equation 8** prints its sums as running from 1 to 1; they run from 1 to m, as in equations 7 and 9.
2. **Equation 4** labels the sum for `d` as over Class 1; in equation 1, `d` is the Class −1 point. (The reduced hull applies to both classes either way.)
3. **The number of points** is `m` in most equations and `ℓ` in the slack sums of 6, 11, 17 and 18 and in the constraint of 9.
4. **Equation 16** writes `f(z)` on the left and uses `v` on the right.
5. **"up to to sixteen thousand points with a kernel matrix of over a billion elements"** (§7): 16,000² is 256 million. The billion fits the regression problems those runs solved, which carry two weights per point (a 32,000-square matrix is 1.02 billion). The video says only "sixteen thousand points already means 256 million entries".
6. **The face results** are percentages of a test set whose size isn't stated. 3.7% of 200 is 7.4 images, so the test set isn't simply the other 200 images, or the figures are averages. The video shows percentages only.
7. **"NIST dataset … 400 pixels"** (§9.2): the DeCoste and Schölkopf study used the MNIST set, whose images are 28 × 28 = 784 pixels, with each digit size-normalised into a 20 × 20 box, hence 400. The video gives the set's sizes (60,000 and 10,000) and no pixel count. *(From the MNIST distribution's own description; not from the source.)*
8. **The sigmoid kernel** is listed with the others without a caveat; it satisfies Mercer's condition only for some values of η and c. The video says so (S6-5). *(Standard; for example Burges, 1998, which the source cites.)*
9. **"Hilbert-Schmidt Kernels, first applied to SVMs in [11]"** (Cortes and Vapnik, 1995): kernels were first used in maximum-margin classifiers by Boser, Guyon and Vapnik (1992). The video names no first use.

### A.3 Added for the video (not in the source)
- All the toy datasets and their values (labelled *illustration* on screen).
- The ring's separating weights `(0, 0, 0, 1, 1)` and cut 2.25: the source gives the five-feature map but no weights.
- The 9.7 billion count (the source says only that dimension "explodes exponentially").
- The pause 3 question and its numbers (the source says the learning task "follows the reduced dimensionality of the example set size rather than the number of features").
- The 1-norm demonstration (the source states the sparsity, with no example).
- The ν demonstration's percentages (the source states the bounds).
- The turning-range numbers (the source's Figures 4–5 are pictures).
- The neural-network contrast insets (S3-3, S11-1) restate the source's claims (local minima; results depend on the starting point) and show no data.

## Appendix B: Pronunciation (ElevenLabs)

| Written | Spoken |
|---|---|
| SVM | S-V-M (but the narration says "support vector machine" in full) |
| hallelujah | hal-uh-LOO-yuh |
| ν | "nu" (new) |
| ε | "epsilon" |
| σ | "sigma" |
| RBF | written out: "radial basis function" |
| Adatron | ADD-uh-tron |
| SVMTorch, SVMLight | "S-V-M Torch", "S-V-M Light" |
| Joachims | YO-ah-kims |
| Keerthi | KEER-thee |
| Schölkopf | SHERL-kopf |
| DeCoste | duh-COST |
| Matlab | MAT-lab |
| Pentium III | "Pentium three" |
| leukaemia | loo-KEE-mee-uh |
| microarray | MY-kroh-uh-ray |
| 9,711,475,137 | said only as "about 9.7 billion" |

## Appendix C: Build plan

- **Platform:** Remotion. This is a machine learning explainer, not a mathematics lecture, and the series' machine learning videos are Remotion (the user's rule: Manim for maths, Remotion otherwise).
- **Kit:** start from `products/no-ranking-yet/video` (the newest single-video kit: chrome, countdown ring, source tags, `values.ts` pattern).
- **Values:** extend `check/check.py` to write `check/values.json` (every toy coordinate, line, strip edge, weight, count and percentage), and import it in `values.ts`, so the screen draws exactly what was checked.
- **New components:**
  - `Field` (the pasture, points, fence, strip, rings, score shading), used across S1–S5, S7, S11;
  - `Pens` (hurdle panels at the hull vertices; the hedge growth as an offset outline whose radius animates to half the closest distance; reduced pens from the D = ½ solution's weights);
  - `EarTags` (the rail and three tags);
  - small one-off diagrams for S6–S10.
- **Heavy effects:** six, listed in the header; each used once. `sphere` and `tile` are untested in this project's kits; test them early on a still.
- **Pauses:** three, with the shared countdown ring.

## Appendix D: Decisions and cuts

- **One video, not a series.** The source is a ten-page overview; at ~19 minutes one video covers every section.
- **Simplifications** (the user asked to simplify past calculus):
  - The dual programs (1), (3), (5), (7)–(9) are shown as *each point gets a weight; only support vectors get weights above zero*, and the agreement of the strip and pens pictures. No Lagrangian.
  - "Quadratic program" becomes *the lowest point of a smooth bowl under straight-line rules*; "linear program", *the same with flat sides*; "convex", *one bottom, no false dips*.
  - Statistical learning theory (capacity, bounds) becomes *a shape with fewer ways to fit*, shown by turning ranges.
  - Hilbert-Schmidt kernels and Mercer's theorem become *a similarity that equals a dot product in some bigger space*.
  - The 1-norm and ∞-norm become *length part by part* and *length straight across*; the ∞-norm margin itself is not named.
  - Joachims's bound is described, not written.
- **Cut:** Hildreth's method; the Sherman–Morrison–Woodbury formula; the details of chunking (which points are retained); the exact novelty test inequality; the origin as "a prior" in Schölkopf's version (mentioned as "push a boundary away from the origin"); the LP regression formulation (19), beyond "few support vectors"; ν for regression; the RBF network's k-means centres; the self-organizing map result for leukaemia (SOM clusters 24 ALL + 1 AML and 10 AML + 3 ALL); the gene-expression lab procedure (cDNA, fluorescent labels); 3D object recognition and pedestrian detection (named in the source in passing).
- **Kept as names only:** SVMTorch, SVMLight, Kernel Adatron, Platt's SMO, the Lagrangian SVM, interior-point and semismooth methods (as "other methods").

## Appendix E: Coverage of the source

| Source | Where |
|---|---|
| Abstract, §1 Introduction (applications, convexity, kernel methods, the three ideas) | S0-1, S0-2, S3-3 |
| §2 Linear discriminants: f(x), Fig. 1 | S1-1, S1-2 |
| §2 convex hulls, QP (1), Fig. 2 | S3-1 |
| §2 margin, support vectors, QP (2), Fig. 3 | S2-1, S2-2 |
| §2 duality, dual QP (3), w from support vectors | S3-2, S3-3 |
| §3 Theoretical foundations, Figs. 4–5 | S4-1 |
| §4 Inseparable case, Figs. 6–7, reduced hulls (4)–(5) | S5-1 |
| §4 slack, QP (6), dual (7), Fig. 8 | S5-2, S5-3 |
| §5 Kernels: Fig. 9, the map θ, two problems, (8), Mercer, Table 1, (9) | S6-1 to S6-5 |
| §6 Summary of the method, (10), model selection, Joachims's bound | S7-1, S7-2 |
| §7 Algorithmic approaches: QP/LP solvers, memory, Kernel Adatron, chunking and decomposition, SMO, Keerthi, LSVM, interior-point and semismooth | S8-1 to S8-3 |
| §8.1 LP approaches, (11)–(12) | S9-1 |
| §8.2 Novelty detection, (13)–(17), Fig. 10 | S9-2 |
| §8.3 Regression, Figs. 11–12, (18)–(19) | S9-3 |
| §9.1 Machine vision | S10-1 |
| §9.2 Handwritten digits | S10-2 |
| §9.3 Bioinformatics | S10-3 |
| §10 Discussion: six strengths, six questions | S11-1, S11-2 |

## Appendix F: Device ledger

| Slide | Device |
|---|---|
| S0-1 | a mosaic of miniature fields closing into one fence; the two-word question |
| S0-2 | the field; three ear tags clipped to a rail |
| S1-1 | score shading on the grass; the fence turning with its arrow and sliding |
| S1-2 | reach discs round every point, cut by the dashed fence |
| S2-1 | the mown strip widening to its support vectors; kerb-painted ±1 |
| S2-2 | the unringed points blown away like seeds and re-sown (pause) |
| S3-1 | hurdle pens; hedges growing from both pens until they meet |
| S3-2 | the strip picture laid over the pens picture; weight tags |
| S3-3 | an SVG bowl flooding as one pool; a three-pool `contourLines` inset |
| S4-1 | swing wedges painted on the grass |
| S5-1 | the stray trotting in; pens overlapping red; corners sliding off their posts |
| S5-2 | hoof-print trails for slack |
| S5-3 | the strip re-mown with its width painted on the grass (pause) |
| S6-1 | five-gauge strips and a stencil with two open windows |
| S6-2 | a measurement strip unrolling to a hairline; the 9.7 billion counter |
| S6-3 | pairs of points fusing into similarity badges |
| S6-4 | a small square and a square growing off-screen (pause) |
| S6-5 | `thermalVision` similarity heat around one point |
| S7-1 | hops along a score line |
| S7-2 | paddock rotation for cross-validation |
| S8-1 | `rainFall` and a table square bursting the memory box |
| S8-2 | stacks of hay bales with a level string |
| S8-3 | a notepad of eleven ruled lines; a counter to 60 million |
| S9-1 | weight bars falling flat to the floor |
| S9-2 | a sheepdog's loop, stakes, and `sphere` |
| S9-3 | a drover's lane between hedges; the ε cost curve |
| S10-1 | a wall of face cards, `tile` to 1,400; error bars |
| S10-2 | envelopes poured into mail sacks |
| S10-3 | `dotGrid` microarray folding to a 30 × 30 square |
| S11-1 | two fields merging with no fringe; the tags called back |
| S11-2 | six field gates left ajar |
