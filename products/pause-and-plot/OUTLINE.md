# Pause and Plot
### Fifty-four worked problems on vectors, determinants and matrices
*A worked-problems series for the odd problems (1.1, 1.3, …, 1.107) of all nine problem sets in Chapter 1, "Vectors and matrices", of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017), book pp. 6–62 (PDF pp. 15–71). The worked answers are in this outline. Every numerical answer was checked with exact arithmetic (Appendix A), and they were compared against the book's own answer key (PDF pp. 427–434).*

An animated reveal.js series with ElevenLabs voiceover. It uses the frame template of *Pause and Try* and *Pause and Type*, and the look of *Arrows and Angles* (the Chapter 1 explainer).
- **Three parts, split by problem set.** There are 54 problems, too many for one video, so the series has three standalone parts. Each part has its own intro and outro (§0.1).
  - Part 1: the two sets on vectors in the plane (16 problems)
  - Part 2: the three sets on bilinear functions and ℝⁿ (18 problems)
  - Part 3: the four sets on determinants, volume, matrices and geometry (20 problems)
- **It is standalone.** No part makes a callback to another part or to any other video. A short **Toolkit card** before each problem set gives every fact that set needs. Inside one part, a problem may point back to an earlier problem in the same part ("the formula from problem six").
- **It does not point at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "Problem 1.x", "Figure 1.x", "Theorem 1.x", "equation (1.8)" or "Section 1.x".
  - Problems are numbered **within each part** on screen (*Problem 7 of 16*). The *[1.x]* tags in this outline are production notes only.
  - When a source problem cites an equation, theorem or figure, the card shows its content instead: the identity written out, the fact in words, or the picture redrawn.
  - Named results are fine: the Pythagorean theorem, the Law of Cosines, Cauchy–Schwarz, the triangle inequality.
- **The 4-second pause.** Every problem is read out, then **4 s of real silence** with a countdown ring, so the viewer can pause the video and try it. The answer starts only after the ring runs out.
- **Short pauses between frames:** about 0.6 s of air after each frame's narration.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~59 min in all by section estimates: Part 1 ~17 min, Part 2 ~18 min, Part 3 ~24 min (131 frames). *Pause and Try* came in at about ⅔ of its estimate and *Pause and Type* at about ⅘, so expect roughly 13, 14 and 18 min (~45 min in all). |
| **Assumed audience** | Viewers who have just met the chapter's ideas: vectors, linear combinations and independence, norm and dot product, bilinear functions, ℝⁿ, determinants, signed volume, matrices, the cross product. The Toolkit cards recap them but do not teach them from scratch. |
| **Promise** | Every odd problem, each in the same order: the question, four seconds for you to try, the worked answer, and one line on why it works. |

### 0.1 The three parts

| Part | Title (working) | Problem sets | Problems | Frames | Estimate |
|---|---|---|---|---|---|
| 1 | *In the Plane* | Two-dimensional vectors · Norm and dot product | 16 | 39 | ~17 min |
| 2 | *Any Number of Dimensions* | Bilinear functions · n-dimensional vectors · Norm and dot product in n dimensions | 18 | 42 | ~18 min |
| 3 | *Volumes and Matrices* | The determinant · Signed volume · Matrices · Geometric applications | 20 | 50 | ~24 min |

Each part is built the same way:
1. **Intro** (1 frame): the title card and the four-step strip.
2. **For each problem set:** one **Toolkit card** frame, then that set's problems.
3. **Outro** (1 frame).

### 0.2 All 54 problems

**Part 1: In the Plane**
| # | Source | Set | Short title |
|---|---|---|---|
| 1 | 1.1 | A | Measure c |
| 2 | 1.3 | A | A tilted pair |
| 3 | 1.5 | A | A linear function from two values |
| 4 | 1.7 | A | Why it's a parallelogram |
| 5 | 1.9 | A | A triangle of arrows |
| 6 | 1.11 | A | Is u₁ − 8u₂ linear? |
| 7 | 1.13 | A | A vector equation as a system |
| 8 | 1.15 | A | Two addresses for one point |
| 9 | 1.17 | A | Three points on a circle |
| 10 | 1.19 | A | One value, one sign |
| 11 | 1.21 | B | The dot product's two rules |
| 12 | 1.23 | B | Which are unit vectors? |
| 13 | 1.25 | B | Find the vector C |
| 14 | 1.27 | B | The square of a sum |
| 15 | 1.29 | B | Coefficients by dot product |
| 16 | 1.31 | B | Turn the axes |

**Part 2: Any Number of Dimensions**
| # | Source | Set | Short title |
|---|---|---|---|
| 1 | 1.33 | C | Linear in one slot |
| 2 | 1.35 | C | Sort four variables into two vectors |
| 3 | 1.37 | D | The rules, n times over |
| 4 | 1.39 | D | A staircase reaches everything |
| 5 | 1.41 | D | A staircase in ℝ⁴ |
| 6 | 1.43 | D | Five equations, two unknowns |
| 7 | 1.45 | D | Linear functions on ℝⁿ |
| 8 | 1.47 | D | Spot the dependence |
| 9 | 1.49 | D | Bilinear? Symmetric? |
| 10 | 1.51 | D | Which are symmetric? |
| 11 | 1.53 | E | The dot product in ℝⁿ |
| 12 | 1.55 | E | Perpendicular to three vectors |
| 13 | 1.57 | E | Orthogonal or not |
| 14 | 1.59 | E | One identity, n times |
| 15 | 1.61 | E | The far corner of a cube |
| 16 | 1.63 | E | Two perpendicular directions |
| 17 | 1.65 | E | An icosahedron in a cube |
| 18 | 1.67 | E | The reverse triangle inequality |

**Part 3: Volumes and Matrices**
| # | Source | Set | Short title |
|---|---|---|---|
| 1 | 1.69 | F | The 2 × 2 determinant is bilinear |
| 2 | 1.71 | F | Five 3 × 3 determinants |
| 3 | 1.73 | F | Count the out-of-order pairs |
| 4 | 1.75 | F | Signatures multiply |
| 5 | 1.77 | F | A swapped basis |
| 6 | 1.79 | G | The area of a triangle |
| 7 | 1.81 | G | The area of a parallelogram |
| 8 | 1.83 | G | Height above a line |
| 9 | 1.85 | H | Four products |
| 10 | 1.87 | H | Combinations of columns are linear |
| 11 | 1.89 | H | Bilinear functions as X · AY |
| 12 | 1.91 | H | Why matrices multiply that way |
| 13 | 1.93 | H | det(AB) when det A = 0 |
| 14 | 1.95 | I | Three planes |
| 15 | 1.97 | I | Points on a line through 0 |
| 16 | 1.99 | I | Points on a plane through 0 |
| 17 | 1.101 | I | A plane from two directions |
| 18 | 1.103 | I | Where the cross product comes from |
| 19 | 1.105 | I | The i, j, k table |
| 20 | 1.107 | I | Flow through a parallelogram |

The sets are labelled A–I in this outline only (A = 1.1, B = 1.2, …, I = 1.9). On screen a Toolkit card is titled by topic ("Vectors in the plane"), never by section number.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards, a faint coordinate grid. Numbers and formulas are set in JetBrains Mono.
- **Colour code (the one from *Arrows and Angles*):**
  - ⬜ **Paper white/grey:** plain numbers, coordinates, axes, the grid
  - 🟦 **Blue:** vectors, as arrows, points, and number-cell rows
  - 🟧 **Amber:** scalars and coefficients (a, b, c, t). Amber is also the countdown ring.
  - 🩵 **Teal:** measurement: norms, dot products, angle arcs, right-angle marks, distances
  - 🟪 **Lilac:** linear and bilinear functions and matrices (the "machines")
  - 🟨 **Gold:** the determinant, and positive orientation or volume
  - 🟥 **Red:** negative orientation, dependence (a collapse to a line or to 0), and failure
  - 🟩 **Green:** the final answer box, ✓
  - 🩶 **Slate panel:** the question card and the Toolkit card
- **Motion rules:**
  - One step of working per beat. Each line appears only when the VO reaches it.
  - A step's reason ("subtract the equations", "rule (ii)") sits in small grey text to the right of its line.
  - Never more than ~6 lines of working on screen at once. Longer working scrolls up, and the oldest line fades.
  - Above three dimensions, show the list of numbers and the algebra, never a fake picture.

### The frame template (every problem uses it)
Each problem takes 2 or 3 frames.

1. **Question frame (Q).**
   - The top-left tag reads *Problem k of N*. The question card slides in. Any picture the problem needs is drawn on the card.
   - The VO reads the question in plain words, then a short cue: "Pause the video and try it." the first time in each part, then "Your turn." or "Try it."
   - A `<gap 4>` follows: the **amber countdown ring** counts **4, 3, 2, 1**, with a soft *tick* on each number. Only the ring moves.
   - When the ring empties it closes with a small *chime*, and the frame ends.
2. **Work frame(s) (W).**
   - The question card shrinks to a strip along the top.
   - The working builds line by line below it, and the final answer lands in a **green box**.
   - A problem with parts labels each part's answer (a), (b), … in the green box.
3. **Takeaway beat (T).** This closes the last work frame: one sentence in a banner along the bottom, read by the VO. The banner stays while the frame ends.

### The Toolkit card (one per problem set)
- A slate card titled by topic builds row by row. Each row is one fact with a one-line example. There are never more than six rows.
- The VO reads it in about 20–30 s.
- When the set's first problem starts, the card shrinks to the top-right corner and stays there for that set. When a step uses a row, that row glows.

### Recurring motifs (from *Arrows and Angles*, simplified)
1. **List, Point, Arrow.** In the plane, a vector is shown as a number list, a dot and an arrow at once. Past three dimensions only the number-cell row remains.
2. **The Skewed Grid.** Two vectors lay down a slanted grid, and a combination aU + bV is a grid address. A dependent pair collapses the grid onto one red line. *(Part 1: P2, P8.)*
3. **The Linear Machine.** A lilac box with input and output slots. Testing linearity is two feeds: a scaled input and a sum. A two-slot version is used for bilinear functions. *(Part 1: P3, P6, P10, P13; Part 2: P1, P7, P9–P11; Part 3: P10–P12.)*
4. **The Staircase.** A triangle of number cells. Equations are solved one step at a time from one corner, each step clearing one cell. *(Part 2: P4, P5.)*
5. **The Swap Test.** The two-slot machine's inputs trade places and the two outputs are compared. *Same* means symmetric, *opposite sign* means antisymmetric. *(Part 2: P9, P10; Part 3: P4, P5.)*
6. **The Coefficient Grid.** A bilinear function's coefficients sit in a grid, with the coefficient of uⱼvₖ in row j, column k. A symmetric function has a grid that mirrors across its diagonal. *(Part 2: P10; Part 3: P11, where the grid is the matrix A.)*
7. **The Three Rules card** (gold): (i) *linear in each column*, (ii) *two equal columns give 0*, (iii) *det(E₁, …, Eₙ) = 1*. Two consequences hang under it as tags: *a swap flips the sign* and *dependent columns give 0*. *(Part 3.)*
8. **The Signed Box.** A parallelogram, or a parallelepiped in 3-D, on the column vectors. It is gold when the det is positive and red when negative, and the value is shown inside. *(Part 3: P2, P5–P7, P20.)*
9. **Inversion Arcs.** A permutation is written as a row of digits. Every out-of-order pair is joined by a thin red arc, and the arcs are counted. *(Part 3: P3–P5.)*

---

# PART 1: In the Plane

## 1.S0. Intro (~40 s)
- The title card *Pause and Plot: In the Plane* fades in, then the four-step strip: **Question → 4 s → Answer → In plain words**. The ring does one quick 4-3-2-1 count.
  - VO: "Sixteen problems on vectors in the plane. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together."

## 1.A. Toolkit: vectors in the plane (~30 s)
- Card rows:
  1. **Vectors:** `U = (u₁, u₂)`. Scaling `cU = (cu₁, cu₂)` and adding `U + V = (u₁ + v₁, u₂ + v₂)` work entry by entry. `cU` lies on the line through 0 and U, |c| times as far out.
  2. **Picture:** 0, U, U + V, V are the corners of a parallelogram. A vector can also be drawn as an arrow between any two points: the arrow from P to Q is `Q − P`.
  3. **Linear combination** `aU + bV`. **Independent:** only `0U + 0V` gives 0. Otherwise one vector is a multiple of the other.
  4. **Linear function** ℓ from ℝ² to ℝ: `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`. Every one has the form `ℓ(x, y) = px + qy`.
  - VO: "Here's what this first set needs. Vectors are pairs of numbers, scaled and added entry by entry. A combination is a U plus b V, and two vectors are independent when only the zero combination gives zero. And a linear function respects scaling and adding. Every one of them is p x plus q y."

## Problem 1. Measure c (~50 s) *[1.1]*

**1.P1.Q**
- Card: a horizontal-ish line through the origin with four labelled dots: −U, 0, U, and cU (c > 0), drawn to the exact proportions of the source picture (Appendix A). *Use a ruler on the picture to estimate c.*
  - VO: "Problem one. Here are the points zero, U, and c times U, all on one line. Measure the picture, and estimate the number c. Pause the video and try it." `<gap 4>`

**1.P1.W**
- An amber ruler slides onto the line with its zero at 0. The distance from 0 to U is marked as one unit, and tick marks 1, 2, 3 step out along the line.
- cU lands halfway between 3 and 4. Green box: **c ≈ 3.5**.
- A grey check: −U is the same distance from 0 as U, on the other side, so the unit is right.
  - VO: "Use the distance from zero to U as your unit. Step it out along the line: one, two, three, and c U sits halfway to four. So c is about three and a half."
- **T:** *cU sits on U's line, c times as far from 0, so c is a ratio of two lengths.*

## Problem 2. A tilted pair (~1.5 min) *[1.3]*

**1.P2.Q**
- Card: `U = (1, −1)`, `V = (1, 1)`.
  - (a) Find all a, b with `aU + bV = 0`, and show U and V are independent.
  - (b) Write (2, 4) as a combination of U and V.
  - (c) Write any (x, y) as a combination of U and V.
  - VO: "Problem two. U is one, minus one, and V is one, one. First find every a and b that make a U plus b V zero, and conclude they're independent. Then write two, four as a combination of them, and finally any point x, y. Your turn." `<gap 4>`

**1.P2.W1: (a) and (b)**
- `aU + bV = (a + b, −a + b)`.
- (a) `a + b = 0` and `−a + b = 0`. Adding gives `2b = 0`, so b = 0 and then a = 0. Only the zero combination works. Green box: **independent**.
- (b) `a + b = 2` and `−a + b = 4`. Adding gives `2b = 6`, so b = 3 and a = −1. Green box: **(2, 4) = −U + 3V**.
- Picture: the Skewed Grid on U and V (a square grid turned 45°). Two arrows chain to (2, 4): one step back along U, three steps along V.
  - VO: "a U plus b V is a plus b, minus a plus b. Set that to zero and add the two equations: two b is zero, so b is zero, and then a is zero. Only the trivial combination, so they're independent. For two, four, adding gives two b equals six. So b is three, a is minus one."

**1.P2.W2: (c)**
- `a + b = x` and `−a + b = y`. Adding gives `b = (x + y)/2`, and subtracting gives `a = (x − y)/2`.
- Green box: **(x, y) = ½(x − y)U + ½(x + y)V**. A grey check: x = 2, y = 4 gives a = −1, b = 3, as in (b).
  - VO: "For a general point, adding the equations gives b, and subtracting gives a. Put in two and four, and you get back the answer to b."
- **T:** *Two independent vectors give every point of the plane exactly one address.*

## Problem 3. A linear function from two values (~50 s) *[1.5]*

**1.P3.Q**
- Card: *Find a linear function ℓ from ℝ² to ℝ with `ℓ(1, 2) = 3` and `ℓ(2, 3) = 5`.*
  - VO: "Problem three. Find a linear function that sends one, two to three, and two, three to five. Try it." `<gap 4>`

**1.P3.W**
- The Linear Machine with `px + qy` on its side. Two feeds give two equations: `p + 2q = 3` and `2p + 3q = 5`.
- Twice the first minus the second: `q = 1`. Then `p = 1`.
- Green box: **ℓ(x, y) = x + y**. Checks tick in: 1 + 2 = 3 ✓, 2 + 3 = 5 ✓.
  - VO: "Every linear function is p x plus q y, so the two values give two equations. Take twice the first minus the second, and q is one. Then p is one too. The function is just x plus y."
- **T:** *A linear function on the plane is two numbers, and two values pin them down.*

## Problem 4. Why it's a parallelogram (~1 min) *[1.7]*

**1.P4.Q**
- Card: the points 0, U, V are not on one line. *Show that 0, U, U + V, V form a parallelogram:*
  - (a) the line through 0 and U is parallel to the line through V and U + V
  - (b) the line through 0 and V is parallel to the line through U and U + V
  - VO: "Problem four. Zero, U and V are not on one line. Show that zero, U, U plus V, and V make a parallelogram: each side is parallel to the side across from it." `<gap 4>`

**1.P4.W**
- (a) The line through 0 and U is all points `cU`. The line through V and U + V is all points `V + dU`. Both run in the direction of U. Both lines light in blue, with matching arrows.
- If they met, then `cU = V + dU`, so `V = (c − d)U`, and V would be on U's line. That's ruled out, so the lines never meet. They are **parallel**.
- (b) The same argument with U and V swapped. Green box: **both pairs of opposite sides are parallel**.
- A grey caption, the slope version: the side from V to U + V has slope `((u₂ + v₂) − v₂)/((u₁ + v₁) − v₁)`, which is `u₂/u₁`, the slope of U.
  - VO: "The line through zero and U is all multiples of U. The line through V and U plus V is V plus multiples of U. Same direction. And they can't meet: if they did, V would be a multiple of U, and it isn't. So they're parallel. Swap the roles of U and V for the other pair."
- **T:** *Opposite sides are copies of the same vector, so they're parallel.*

## Problem 5. A triangle of arrows (~45 s) *[1.9]*

**1.P5.Q**
- Card: three arrows drawn tip to tail around a triangle: U along the bottom, V up the right side, W back along the long side to U's tail. (Redrawn from the source picture.) *Write W in terms of U and V, and show `U + V + W = 0`.*
  - VO: "Problem five. Three arrows go around a triangle: U, then V, then W, back to the start. Write W in terms of U and V, and show the three add to zero. Your turn." `<gap 4>`

**1.P5.W**
- A dot walks the triangle. Following U then V goes from the start to the far corner, so that trip is `U + V`.
- W makes the same trip backwards. Green box: **W = −(U + V)**, so **U + V + W = 0**.
  - VO: "Follow U and then V, and you've gone from the start to the far corner: that's U plus V. W goes from that corner back home, the same trip backwards. So W is minus U plus V, and the three add to zero."
- **T:** *Arrows that go around a closed loop add up to zero.*

## Problem 6. Is u₁ − 8u₂ linear? (~45 s) *[1.11]*

**1.P6.Q**
- Card: *Show that `ℓ(U) = u₁ − 8u₂` is linear.*
  - VO: "Problem six. Show that u one minus eight u two is a linear function. Try it." `<gap 4>`

**1.P6.W**
- Scaling: `ℓ(cU) = cu₁ − 8cu₂ = c(u₁ − 8u₂) = cℓ(U)` ✓.
- Adding: `ℓ(U + V) = (u₁ + v₁) − 8(u₂ + v₂) = (u₁ − 8u₂) + (v₁ − 8v₂) = ℓ(U) + ℓ(V)` ✓.
- Green box: **linear**. The Linear Machine passes both feeds.
  - VO: "Scale the input by c, and c factors straight out. Add two inputs, regroup, and you get the two outputs added. Both tests pass."
- **T:** *It's p x + q y with p = 1, q = −8, and every function of that form passes the same two tests.*

## Problem 7. A vector equation as a system (~35 s) *[1.13]*

**1.P7.Q**
- Card: *Write `(4, 5) = a(1, 3) + b(3, 1)` as two equations for a and b.*
  - VO: "Problem seven. Turn this one vector equation into two ordinary equations for a and b. Your turn." `<gap 4>`

**1.P7.W**
- The right side is `(a + 3b, 3a + b)`. Match first entries, then second entries.
- Green box: **a + 3b = 4, 3a + b = 5**.
- A grey caption: solving gives a = 11/8, b = 7/8.
  - VO: "Work out the right side entry by entry: a plus three b, and three a plus b. Match each entry with four and five, and there's the system."
- **T:** *One vector equation in the plane is two number equations, one per entry.*

## Problem 8. Two addresses for one point (~50 s) *[1.15]*

**1.P8.Q**
- Card: `U = (1, 2)`, `V = (2, 4)`. *Find two ways to write `(4, 8) = aU + bV`. Are U and V independent?*
  - VO: "Problem eight. U is one, two and V is two, four. Find two different ways to write four, eight as a combination of them. Then say whether they're independent. Try it." `<gap 4>`

**1.P8.W**
- `(4, 8) = 4U` (a = 4, b = 0) and `(4, 8) = 2V` (a = 0, b = 2). There are more, like `−3U + (7/2)V`.
- Subtract two addresses: `4U − 2V = 0`, a combination that is not all zeros. Green box: **dependent**.
- Picture: U, V and (4, 8) all lie on one line. The Skewed Grid collapses to a red line.
  - VO: "Four, eight is four times U, and it's also two times V. Two addresses for one point. Subtract them and you get four U minus two V equals zero. That's a nontrivial combination, so U and V are dependent. All three lie on one line."
- **T:** *If one point has two different addresses, the vectors are dependent.*

## Problem 9. Three points on a circle (~1.75 min) *[1.17]*

**1.P9.Q**
- Card: U, V, W on the unit circle, splitting it into three equal arcs (picture redrawn).
  - (a) Show that turning by 120° about the origin carries `U + V + W` to itself. Conclude that `U + V + W = 0`.
  - (b) Conclude that `sin θ + sin(θ + 2π/3) + sin(θ + 4π/3) = 0` for all θ.
  - (c) Show that `cos(θ + 2π/n) + cos(θ + 4π/n) + … + cos(θ + 2nπ/n) = 0` for all θ and every n ≥ 2.
  - VO: "Problem nine. Three points split the unit circle into three equal arcs. Show that a turn of a hundred and twenty degrees doesn't change their sum, and conclude that the sum is zero. Then use that to show a sum of three sines is zero, and a sum of n cosines too. Your turn." `<gap 4>`

**1.P9.W1: (a)**
- The circle turns 120°: U moves to V's place, V to W's, W to U's.
- Turning respects adding: a parallelogram turns into a parallelogram. So the turn sends `U + V + W` to `V + W + U`, which is the same vector.
- The only point a 120° turn leaves where it was is the origin. Green box: **U + V + W = 0**.
  - VO: "Turn everything a hundred and twenty degrees. The three points just trade places. Turning respects adding, so the sum turns into the sum of the same three points: itself. But a turn moves every point except the origin. So the sum is the origin: zero."

**1.P9.W2: (b) and (c)**
- (b) Put U at angle θ: `U = (cos θ, sin θ)`. Then V and W are at θ + 2π/3 and θ + 4π/3. The second entry of `U + V + W = 0` is the sine sum. Green box.
- (c) n points at angles θ + 2kπ/n, for k = 1, …, n. A turn of 2π/n shuffles them, so the same argument makes their sum 0. The first entry is the cosine sum. Green box.
- A grey caption: n ≥ 2, so that the turn by 2π/n is not a full circle.
  - VO: "For b, write the three points with cosines and sines. The second entries of a zero vector are zero, and that's the sine sum. For c, space n points evenly. A turn of one n-th of a circle shuffles them, so they add to zero too, and the first entries give the cosine sum."
- **T:** *Symmetry did the trigonometry: a sum that a turn can't change must be zero.*

## Problem 10. One value, one sign (~30 s) *[1.19]*

**1.P10.Q**
- Card: *f is linear and `f(−0.5, 0) = 100`. Find `f(0.5, 0)`.*
  - VO: "Problem ten. A linear function sends minus a half, zero to a hundred. Where does it send a half, zero? Try it." `<gap 4>`

**1.P10.W**
- `(0.5, 0) = −1 · (−0.5, 0)`, so `f(0.5, 0) = −1 · f(−0.5, 0)`. Green box: **−100**.
  - VO: "A half, zero is minus one times minus a half, zero. Scaling comes straight out of a linear function, so the answer is minus a hundred."
- **T:** *Scaling the input scales the output, even when the scale is −1.*

## 1.B. Toolkit: length and the dot product (~30 s)
- Card rows:
  1. **Norm** `‖U‖ = √(u₁² + u₂²)`: the distance from 0 to U. A **unit vector** has norm 1.
  2. **Dot product** `U · V = u₁v₁ + u₂v₂`, and `U · U = ‖U‖²`.
  3. **The identity** `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`.
  4. **Angle:** `U · V = ‖U‖‖V‖ cos θ`. **Orthogonal** means `U · V = 0`.
  5. Every linear function is `ℓ(U) = C · U` for some fixed vector C.
  6. Turning the axes doesn't change lengths or dot products.
  - VO: "For the second set: the norm is a vector's length, and the dot product multiplies entry by entry and adds. A vector dotted with itself is its length squared. The length of a difference obeys this identity. The dot product is the two lengths times the cosine of the angle, so perpendicular means dot product zero. Every linear function is a dot product with a fixed vector. And turning the axes changes none of this."

## Problem 11. The dot product's two rules (~45 s) *[1.21]*

**1.P11.Q**
- Card: *For vectors in the plane, prove (a) `U · (V + W) = U · V + U · W` and (b) `U · V = V · U`.*
  - VO: "Problem eleven. Prove that the dot product distributes over addition, and that it doesn't care about order. Your turn." `<gap 4>`

**1.P11.W**
- (a) `U · (V + W) = u₁(v₁ + w₁) + u₂(v₂ + w₂) = (u₁v₁ + u₂v₂) + (u₁w₁ + u₂w₂) = U · V + U · W` ✓.
- (b) `U · V = u₁v₁ + u₂v₂ = v₁u₁ + v₂u₂ = V · U` ✓.
  - VO: "Write both sides out in entries. For a, multiply out the brackets and regroup. For b, each product of numbers can be swapped. Both rules come from ordinary arithmetic."
- **T:** *The dot product gets its rules from ordinary multiplication, one entry at a time.*

## Problem 12. Which are unit vectors? (~40 s) *[1.23]*

**1.P12.Q**
- Card: *Which are unit vectors?* (a) `(3/5, 4/5)` (b) `(cos θ, sin θ)` (c) `(√0.8, √0.2)` (d) `(0.8, 0.2)`
  - VO: "Problem twelve. Four vectors. Which of them have length one? Try it." `<gap 4>`

**1.P12.W**
- Compute the norm squared of each:
  - (a) 9/25 + 16/25 = 1 ✓
  - (b) cos²θ + sin²θ = 1 ✓
  - (c) 0.8 + 0.2 = 1 ✓
  - (d) 0.64 + 0.04 = 0.68 ✗ (red)
- Green box: **(a), (b), (c)**.
  - VO: "Check the square of each norm, so there's no square root to take. The first three come out to exactly one. The last is point six eight, so it's not a unit vector."
- **T:** *A vector is a unit vector exactly when its entries' squares add to 1.*

## Problem 13. Find the vector C (~45 s) *[1.25]*

**1.P13.Q**
- Card: *ℓ is linear with `ℓ(2, 1) = 3` and `ℓ(1, 1) = 2`. Find C with `ℓ(U) = C · U`.*
  - VO: "Problem thirteen. A linear function sends two, one to three, and one, one to two. Find the vector C so that the function is dot with C. Your turn." `<gap 4>`

**1.P13.W**
- `C = (p, q)`: `2p + q = 3` and `p + q = 2`. Subtracting gives p = 1, so q = 1.
- Green box: **C = (1, 1)**, so `ℓ(x, y) = x + y`. Checks: 2 + 1 = 3 ✓, 1 + 1 = 2 ✓.
  - VO: "Call C p, q. The two values give two p plus q is three, and p plus q is two. Subtract: p is one, and so q is one. C is one, one."
- **T:** *Every linear function on the plane is "dot with some fixed vector".*

## Problem 14. The square of a sum (~45 s) *[1.27]*

**1.P14.Q**
- Card: *From `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`, show that `‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V`.*
  - VO: "Problem fourteen. You know the identity for the length of a difference. Use it to get the identity for the length of a sum. Try it." `<gap 4>`

**1.P14.W**
- Put −V in place of V. Then `U − (−V) = U + V`, `‖−V‖ = ‖V‖`, and `U · (−V) = −U · V`. The identity becomes the one we want. Green ✓.
- Picture: a parallelogram on U and V, with its two diagonals. U + V is the long diagonal (teal) and U − V the short one. The two formulas differ only in the sign of 2U · V.
  - VO: "Replace V by minus V. The difference becomes a sum, minus V has the same length as V, and the dot product changes sign. That's the whole proof. In the picture, it's the two diagonals of the parallelogram."
- **T:** *Swap V for −V, and the identity for a difference becomes the identity for a sum.*

## Problem 15. Coefficients by dot product (~1.5 min) *[1.29]*

**1.P15.Q**
- Card: C and D are orthogonal and nonzero, and `U = aC + bD`.
  - (a) Dot both sides with C to show `a = C · U / ‖C‖²`.
  - (b) Find a formula for b.
  - (c) If `(8, 9) = a(3/5, 4/5) + b(−4/5, 3/5)`, find a.
  - VO: "Problem fifteen. C and D are perpendicular, and U is a C plus b D. Dot both sides with C to find a formula for a, then find one for b. Then use it to find a for this example. Your turn." `<gap 4>`

**1.P15.W1: (a) and (b)**
- (a) `C · U = a C · C + b C · D = a‖C‖² + 0`. Divide by `‖C‖²`. Green box.
- (b) Dot with D instead: `b = D · U / ‖D‖²`. Green box.
  - VO: "Dot with C. The C dot D term is zero, because they're perpendicular, and C dot C is the norm squared. Divide, and there's a. Dot with D instead, and you get b."

**1.P15.W2: (c)**
- `C = (3/5, 4/5)` and `D = (−4/5, 3/5)` are unit vectors, and `C · D = −12/25 + 12/25 = 0`. So a is just a dot product.
- `a = C · (8, 9) = 24/5 + 36/5 = 12`. Green box: **a = 12**.
- A grey check: `b = D · (8, 9) = −32/5 + 27/5 = −1`, and `12(3/5, 4/5) − (−4/5, 3/5) = (8, 9)` ✓.
  - VO: "Here C and D are perpendicular unit vectors, so no dividing is needed. a is C dot eight, nine: twenty-four fifths plus thirty-six fifths, which is twelve. And b comes out to minus one. Put them back, and you do get eight, nine."
- **T:** *With perpendicular directions, each coefficient is one dot product. There's no system to solve.*

## Problem 16. Turn the axes (~1 min) *[1.31]*

**1.P16.Q**
- Card: *Write `U = (1, 0)` and `V = (2, 2)` in the coordinate system turned π/4 counterclockwise.*
  - VO: "Last one, problem sixteen. Turn the coordinate axes forty-five degrees counterclockwise. What are the new coordinates of one, zero, and two, two? Try it." `<gap 4>`

**1.P16.W**
- The axes rotate 45°. The new unit axes are `E₁′ = (√2/2, √2/2)` and `E₂′ = (−√2/2, √2/2)`. They're perpendicular unit vectors, so (from problem fifteen) each new coordinate is a dot product.
- U: `x′ = U · E₁′ = √2/2`, `y′ = U · E₂′ = −√2/2`. U now sits 45° below the new x′ axis.
- V: `x′ = 2√2`, `y′ = 0`. V lies right on the new x′ axis.
- Green box: **U = (√2/2, −√2/2), V = (2√2, 0)**.
- A teal check: the lengths are still 1 and 2√2, and `U · V` is 2 in both systems.
  - VO: "The new axes point along these two perpendicular unit vectors, so each new coordinate is a dot product, just like the last problem. One, zero comes out as root two over two, minus root two over two: it's now below the new axis. And two, two lands exactly on the new x axis, at two root two. The lengths and the dot product haven't changed."
- **T:** *Turning the axes changes coordinates, but never lengths or dot products.*

## 1.S1. Outro (~20 s)
- The sixteen green answer boxes shrink into a 4 × 4 grid of ticks.
  - VO: "That's all sixteen. If one tripped you up, go back to its four seconds and try it again before you watch the answer."
- Final card: the title, with the countdown ring as its logo.

---

# PART 2: Any Number of Dimensions

## 2.S0. Intro (~40 s)
- The title card *Pause and Plot: Any Number of Dimensions*, the four-step strip, one quick count of the ring.
  - VO: "Eighteen problems on functions of two vectors, and on vectors with any number of entries. As always: I'll read the question, you get four seconds to pause and try it, then we work it out."

## 2.C. Toolkit: functions of two vectors (~25 s)
- Card rows:
  1. **Bilinear:** b(U, V) is linear in U when V is held fixed, and linear in V when U is held fixed.
  2. Every bilinear function on the plane is `e u₁v₁ + f u₁v₂ + g u₂v₁ + h u₂v₂`.
  3. A combination of bilinear functions is bilinear.
  - VO: "This set needs one idea. A function of two vectors is bilinear when it's linear in each one while the other is held still. On the plane, every such function is a combination of the four products u-j times v-k."

## Problem 1. Linear in one slot (~40 s) *[1.33]*

**2.P1.Q**
- Card: *Show that `b(U, V) = u₁v₁` is linear in U when V is held fixed.*
  - VO: "Problem one. Show that u one times v one is linear in U, if you hold V still. Pause the video and try it." `<gap 4>`

**2.P1.W**
- The two-slot Linear Machine, with V's slot locked.
- `b(U + W, V) = (u₁ + w₁)v₁ = u₁v₁ + w₁v₁ = b(U, V) + b(W, V)` ✓.
- `b(cU, V) = (cu₁)v₁ = c(u₁v₁) = c b(U, V)` ✓.
  - VO: "With V fixed, v one is just a number. So this is u one times a constant, and both linearity tests pass."
- **T:** *Hold V still, and u₁v₁ is u₁ times a constant, which is linear.*

## Problem 2. Sort four variables into two vectors (~1 min) *[1.35]*

**2.P2.Q**
- Card: `f(p, q, r, s) = qr + 3rp − sp`. *Put two of the variables in a vector U and the other two in V, so that f is a bilinear function b(U, V).*
  - VO: "Problem two. Here's a function of four numbers. Split them into two vectors of two, so the function becomes bilinear. Your turn." `<gap 4>`

**2.P2.W**
- In a bilinear function, every term is one entry of U times one entry of V. So the two letters in each term must go to different vectors.
- A small graph: the letters p, q, r, s, with an edge for each term: q–r, r–p, s–p. Colour it with two colours, so that no edge joins two letters of the same colour: {q, p} blue-U and {r, s} lilac-V.
- Green box: **U = (q, p), V = (r, s)**, giving `f = u₁v₁ + 3u₂v₁ − u₂v₂`.
- A grey caption: `U = (r, s)`, `V = (q, p)` works too.
  - VO: "Each term has to be one number from U times one from V. So q and r must be split up, and so must r and p, and s and p. That forces q and p together, and r and s together. With U as q, p and V as r, s, the function is u one v one, plus three u two v one, minus u two v two."
- **T:** *Each product needs one factor from each vector, and that decides the sorting.*

## 2.D. Toolkit: vectors in ℝⁿ (~30 s)
- Card rows:
  1. **ℝⁿ:** lists `U = (u₁, …, uₙ)`. Scaling and adding work entry by entry, with the same rules as in the plane.
  2. **Combination** `c₁U₁ + … + cₖUₖ`. **Independent:** only the zero combination gives 0.
  3. **Too many:** any n + 1 vectors in ℝⁿ are dependent.
  4. **Just enough:** n independent vectors in ℝⁿ reach every vector, in exactly one way.
  5. **Linear functions** on ℝⁿ are exactly `c₁u₁ + … + cₙuₙ`.
  6. **Bilinear functions** on ℝⁿ are exactly combinations of the products `uⱼvₖ`. **Symmetric:** `b(U, V) = b(V, U)`. **Antisymmetric:** `b(U, V) = −b(V, U)`.
  - VO: "Now vectors get longer: n entries, added and scaled entry by entry. Independence means the same thing. More than n vectors in n dimensions are always dependent, and n independent ones reach everything. Linear functions are combinations of the entries. Bilinear ones are combinations of products, and they can be symmetric, or flip sign when you swap the inputs."

## Problem 3. The rules, n times over (~45 s) *[1.37]*

**2.P3.Q**
- Card: for U, V, W in ℝⁿ and numbers c, d, show:
  - (a) `V + W = W + V`
  - (b) `(V + U) + W = V + (U + W)`
  - (c) `c(U + V) = cU + cV`
  - (d) `(c + d)U = cU + dU`
  - VO: "Problem three. Show that four familiar rules hold for vectors with n entries. Try it." `<gap 4>`

**2.P3.W**
- Number-cell rows. Each rule is checked in the k-th cell, and then the same check sweeps across all n cells:
  - (a) `vₖ + wₖ = wₖ + vₖ`
  - (b) `(vₖ + uₖ) + wₖ = vₖ + (uₖ + wₖ)`
  - (c) `c(uₖ + vₖ) = cuₖ + cvₖ`
  - (d) `(c + d)uₖ = cuₖ + duₖ`
  - VO: "Look at any single entry. Each rule there is just a rule about numbers. Since it holds in every entry, it holds for the vectors."
- **T:** *Vector rules are number rules, applied in every entry.*

## Problem 4. A staircase reaches everything (~1 min) *[1.39]*

**2.P4.Q**
- Card: *Show that every vector in ℝ³ is a combination of `U₁ = (1, 0, 0)`, `U₂ = (1, 1, 0)`, `U₃ = (1, 1, 1)`.*
  - VO: "Problem four. Show that every vector in three dimensions can be built from these three. Your turn." `<gap 4>`

**2.P4.W**
- `c₁U₁ + c₂U₂ + c₃U₃ = (c₁ + c₂ + c₃, c₂ + c₃, c₃)`. Set it equal to `(x₁, x₂, x₃)`.
- The Staircase, solved from the bottom: `c₃ = x₃`, then `c₂ = x₂ − x₃`, then `c₁ = x₁ − x₂`.
- Green box: **(x₁, x₂, x₃) = (x₁ − x₂)U₁ + (x₂ − x₃)U₂ + x₃U₃**, for every vector.
- A grey example: `(1, 3, 5) = −2U₁ − 2U₂ + 5U₃`.
  - VO: "Write out the combination. The last entry is just c three, so c three is x three. The middle entry then gives c two, and the first gives c one. That works for any x, so every vector is reached."
- **T:** *A staircase of equations is solved one step at a time, from the bottom up.*

## Problem 5. A staircase in ℝ⁴ (~45 s) *[1.41]*

**2.P5.Q**
- Card: *Show that `(1, 1, 1, 1)`, `(0, 1, 1, 1)`, `(0, 0, 1, 1)`, `(0, 0, 0, 1)` are independent.*
  - VO: "Problem five. Show that these four vectors in four dimensions are independent. Try it." `<gap 4>`

**2.P5.W**
- The combination is `(c₁, c₁ + c₂, c₁ + c₂ + c₃, c₁ + c₂ + c₃ + c₄)`. Set it to 0.
- The Staircase, from the top: the first entry gives c₁ = 0, then c₂ = 0, c₃ = 0, c₄ = 0, one cell clearing at a time.
- Green box: **only the zero combination, so they're independent**.
  - VO: "The first entry of the combination is just c one, so c one is zero. Then the second entry says c two is zero, and so on down. The only combination giving zero is the trivial one."
- **T:** *The same staircase, read from the top: each equation fixes one more coefficient.*

## Problem 6. Five equations, two unknowns (~50 s) *[1.43]*

**2.P6.Q**
- Card: `U = (3, 7, 6, 9, 4)`, `V = (2, 7, 0, 1, −5)`. *Show that `(−1/2, −7/2, 3, 7/2, 7)` is a combination of U and V.*
  - VO: "Problem six. Show that this vector with five entries is a combination of U and V. Your turn." `<gap 4>`

**2.P6.W**
- `aU + bV`, entry by entry. Use the easy entries first:
  - third entry: `6a + 0b = 3`, so a = 1/2
  - fifth entry: `4a − 5b = 7`, so 2 − 5b = 7 and b = −1
- Check the other three: `3/2 − 2 = −1/2` ✓, `7/2 − 7 = −7/2` ✓, `9/2 − 1 = 7/2` ✓.
- Green box: **½U − V**.
  - VO: "The third entry of V is zero, so that equation gives a straight away: a half. The last entry then gives b: minus one. That's five equations for two unknowns, so the other three have to be checked. They all work."
- **T:** *Find the coefficients from the easy entries, then check the rest. With more equations than unknowns, the check is the real test.*

## Problem 7. Linear functions on ℝⁿ (~40 s) *[1.45]*

**2.P7.Q**
- Card: `ℓ(U) = c₁u₁ + c₂u₂ + … + cₙuₙ`, with fixed numbers c₁, …, cₙ. *Show (a) `ℓ(tU) = tℓ(U)` and (b) `ℓ(U + V) = ℓ(U) + ℓ(V)`.* The scaling number is called t on screen, to keep it apart from the c's.
  - VO: "Problem seven. Show that a fixed combination of the entries is a linear function. Try it." `<gap 4>`

**2.P7.W**
- (a) `ℓ(tU) = c₁(tu₁) + … + cₙ(tuₙ) = t(c₁u₁ + … + cₙuₙ)` ✓.
- (b) `ℓ(U + V) = c₁(u₁ + v₁) + … = (c₁u₁ + …) + (c₁v₁ + …)` ✓.
  - VO: "Scale the input by t, and t factors out of every term. Add two inputs, split each term in two, and regroup."
- **T:** *So the linear functions on ℝⁿ are exactly the combinations of the entries.*

## Problem 8. Spot the dependence (~40 s) *[1.47]*

**2.P8.Q**
- Card: *Show that `(1, 1, 1)`, `(1, 2, 3)`, `(3, 2, 1)` are dependent.*
  - VO: "Problem eight. Show that these three vectors are dependent. Your turn." `<gap 4>`

**2.P8.W**
- `(1, 2, 3) + (3, 2, 1) = (4, 4, 4) = 4(1, 1, 1)`.
- Green box: **4(1, 1, 1) − (1, 2, 3) − (3, 2, 1) = 0**, a combination that is not all zeros.
- Picture: the three arrows lie in one plane, drawn red.
  - VO: "Add the second and third: four, four, four. That's four times the first. So four times the first minus the other two is zero. One nontrivial combination is enough."
- **T:** *To show dependence, one nontrivial combination equal to 0 is all it takes.*

## Problem 9. Bilinear? Symmetric? (~1 min) *[1.49]*

**2.P9.Q**
- Card: X, Y in ℝⁿ (n ≥ 2). *Which are bilinear? Of those, which are symmetric, and which antisymmetric?*
  - (a) `x₁yₙ` (b) `x₁yₙ − xₙy₁` (c) `‖X‖‖Y‖` (d) `x₁y₁ + … + xₙyₙ`
  - VO: "Problem nine. Four functions of two vectors. Which are bilinear? And of those, which stay the same when you swap the inputs, and which flip sign? Try it." `<gap 4>`

**2.P9.W**
- A four-row table fills in.
- **Bilinear:**
  - (a), (b) and (d) are combinations of products `xⱼyₖ`: yes.
  - (c) is not. Doubling X doubles it, but `‖−X‖‖Y‖ = ‖X‖‖Y‖`, when linearity needs the sign to flip. Red ✗.
- **Swap Test** on the three bilinear ones:
  - (a) becomes `xₙy₁`, a different function: neither.
  - (b) becomes `xₙy₁ − x₁yₙ`, the negative: **antisymmetric**.
  - (d) is unchanged: **symmetric**.
- Green box: **bilinear (a), (b), (d); symmetric (d); antisymmetric (b)**.
  - VO: "a, b and d are built from products of one x and one y, so they're bilinear. c isn't: flip the sign of X and the product of the lengths doesn't change. Now swap X and Y. a turns into a different function. b turns into its own negative. And d, the dot product, doesn't change at all."
- **T:** *To test symmetry, swap X and Y and compare.*

## Problem 10. Which are symmetric? (~50 s) *[1.51]*

**2.P10.Q**
- Card: U, V in ℝ³. *Which have `b(U, V) = b(V, U)`?*
  - (a) `10u₁v₁` (b) `u₁v₂ − u₂v₁` (c) `u₁v₃ + u₂v₂ + 10u₃v₁` (d) `u₁v₃ + 10u₂v₂ + u₃v₁`
  - VO: "Problem ten. Which of these four are symmetric? Your turn." `<gap 4>`

**2.P10.W**
- Each function becomes a 3 × 3 Coefficient Grid. Symmetric means the grid mirrors across its diagonal.
  - (a) a single 10 on the diagonal: mirrors ✓
  - (b) +1 and −1 in mirror spots: ✗ (it's antisymmetric)
  - (c) 1 above, 10 below: ✗
  - (d) 1 and 1 in mirror spots, 10 on the diagonal: ✓
- Green box: **(a) and (d)**.
  - VO: "Lay out each function's coefficients in a grid, with the coefficient of u j v k in row j, column k. Swapping U and V flips the grid across its diagonal. So symmetric means the grid is its own mirror image. That's true for a and d, but in c the one and the ten don't match."
- **T:** *Symmetric means the coefficient of uⱼvₖ equals the coefficient of uₖvⱼ.*

## 2.E. Toolkit: length and angle in ℝⁿ (~30 s)
- Card rows:
  1. **Norm** `‖U‖ = √(u₁² + … + uₙ²)`. **Dot product** `U · V = u₁v₁ + … + uₙvₙ`.
  2. **Orthogonal:** `U · V = 0`. **Orthonormal set:** unit vectors, each pair orthogonal.
  3. **Cauchy–Schwarz:** `|U · V| ≤ ‖U‖‖V‖`.
  4. **Triangle inequality:** `‖U + V‖ ≤ ‖U‖ + ‖V‖`, and for numbers, `|a + b| ≤ |a| + |b|`.
  5. **Angle**, defined by `cos θ = U · V / (‖U‖‖V‖)`.
  - VO: "The last set measures in n dimensions. Length and dot product are the same formulas with more terms. Orthogonal still means dot product zero. Cauchy–Schwarz bounds the dot product by the lengths, the triangle inequality says a detour is never shorter, and the dot product defines the angle."

## Problem 11. The dot product in ℝⁿ (~45 s) *[1.53]*

**2.P11.Q**
- Card: *Show that `b(U, V) = U · V` on ℝⁿ is (a) bilinear and (b) symmetric.*
  - VO: "Problem eleven. Show that the dot product in n dimensions is bilinear and symmetric. Try it." `<gap 4>`

**2.P11.W**
- (a) `U · (V + W) = Σ uₖ(vₖ + wₖ) = U · V + U · W`, and `U · (cV) = c U · V`. Linear in V, and by (b) in U too.
- (b) `U · V = Σ uₖvₖ = Σ vₖuₖ = V · U`.
  - VO: "Write it as a sum. The sum splits over an added vector, and a scale factor comes out. So it's linear in V, and since swapping the inputs changes nothing, it's linear in U too."
- **T:** *The dot product is the standard symmetric bilinear function.*

## Problem 12. Perpendicular to three vectors (~40 s) *[1.55]*

**2.P12.Q**
- Card: *Find a vector W in ℝ⁵ orthogonal to all of `(1, 2, 0, 0, −2)`, `(−2, 1, 2, 0, 0)`, `(0, −2, 1, 0, 2)`.*
  - VO: "Problem twelve. Find a vector in five dimensions that's perpendicular to all three of these. Your turn." `<gap 4>`

**2.P12.W**
- The three rows stack up as number cells, and the fourth column glows: it's all zeros.
- W = E₄ dotted with each one picks out that zero. Green box: **W = (0, 0, 0, 1, 0)**.
- A grey caption: written as equations, the fourth entry of W never appears, so it can be anything. Other answers exist; this one needs no algebra.
  - VO: "Before solving anything, look at the columns. All three vectors have a zero in the fourth place. So the fourth unit vector is perpendicular to all of them."
- **T:** *Before solving a system, look for an entry every vector ignores.*

## Problem 13. Orthogonal or not (~40 s) *[1.57]*

**2.P13.Q**
- Card: *Which pairs are orthogonal?*
  - (a) `(1, 1, 1, 1, 1)`, `(−1, −1, −1, −1, −1)`
  - (b) `(1, 1, 1, 1)`, `(−1, −1, −1, 3)`
  - (c) `(1, 1, 1)`, `(−1, 2, −1)`
  - VO: "Problem thirteen. Which of these pairs are perpendicular? Try it." `<gap 4>`

**2.P13.W**
- (a) −5 ✗ (red: they point in opposite directions). (b) −1 − 1 − 1 + 3 = 0 ✓. (c) −1 + 2 − 1 = 0 ✓.
- Green box: **(b) and (c)**.
  - VO: "Take the dot products. The first is minus five: those two point in opposite directions, which is as far from perpendicular as you can get. The other two come out to zero."
- **T:** *Orthogonal means a dot product of zero, and opposite vectors are as far from that as possible.*

## Problem 14. One identity, n times (~45 s) *[1.59]*

**2.P14.Q**
- Card: *Use `(u − v)² = u² − 2uv + v²` n times to prove that `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V` in ℝⁿ.*
  - VO: "Problem fourteen. Use the number identity for the square of a difference, n times, to prove the same identity for vectors. Your turn." `<gap 4>`

**2.P14.W**
- n rows stack up, one for each entry: `(uₖ − vₖ)² = uₖ² − 2uₖvₖ + vₖ²`.
- Add the rows, column by column: the left column sums to `‖U − V‖²`, and the three columns on the right to `‖U‖²`, `−2U · V` and `‖V‖²`. Green ✓.
  - VO: "Write the identity once for each entry, and add them up. The left side adds up to the length of U minus V, squared. On the right, the columns add up to the length of U squared, minus twice the dot product, plus the length of V squared."
- **T:** *An identity for numbers, added up n times, becomes an identity for vectors.*

## Problem 15. The far corner of a cube (~1 min) *[1.61]*

**2.P15.Q**
- Card: the cube in ℝⁿ with edge c > 0: all X with `0 ≤ xₖ ≤ c`.
  - (a) Find the point P in the cube with the largest norm, the *far corner*.
  - (b) For what c is P on the unit sphere, `‖P‖ = 1`?
  - (c) Keeping P on the unit sphere, what happens to c as n grows?
  - VO: "Problem fifteen. Take a cube in n dimensions with edge c. Which point is farthest from the origin? How big can c be if that point is on the unit sphere? And what happens to c as the dimension grows? Try it." `<gap 4>`

**2.P15.W**
- (a) `‖X‖² = x₁² + … + xₙ²`, and each term is largest when `xₖ = c`. Green box: **P = (c, c, …, c)**, with `‖P‖ = c√n`.
- (b) `c√n = 1`. Green box: **c = 1/√n**.
- (c) A small table: n = 2 gives 0.707, n = 3 gives 0.577, n = 100 gives 0.1. Green box: **c → 0**.
- Picture: a square inside a circle, then a cube inside a sphere, then only the number list.
  - VO: "The norm squared is a sum of squares, and each one is biggest at c. So the far corner is c in every entry, at distance c root n. For that to be one, c is one over root n. In a hundred dimensions, that's a cube with edge one tenth. As n grows, c shrinks to zero."
- **T:** *In high dimensions, a cube that fits in the unit ball is tiny, because its far corner is √n edges away.*

## Problem 16. Two perpendicular directions (~50 s) *[1.63]*

**2.P16.Q**
- Card: `W₁ = (1, 1, 1, 0)`, `W₂ = (0, 1, 1, 1)`. *Find two independent vectors orthogonal to both.*
  - VO: "Problem sixteen. Find two independent vectors that are perpendicular to both of these. Your turn." `<gap 4>`

**2.P16.W**
- `v₁ + v₂ + v₃ = 0` and `v₂ + v₃ + v₄ = 0`. So `v₁ = v₄ = −(v₂ + v₃)`, with v₂ and v₃ free: `V = (−v₂ − v₃, v₂, v₃, −v₂ − v₃)`.
- Take (v₂, v₃) = (1, 0), then (0, 1). Green box: **(−1, 1, 0, −1) and (−1, 0, 1, −1)**.
- Independent: their middle entries are (1, 0) and (0, 1), so neither is a multiple of the other. The dot-product checks tick in.
  - VO: "Perpendicular to both means two equations. They give v one and v four in terms of v two and v three, which are free. Choose one, zero and then zero, one, and you get two answers. Their middle entries show they're independent."
- **T:** *Two equations in four unknowns leave two free choices, and each gives an independent answer.*

## Problem 17. An icosahedron in a cube (~1.75 min) *[1.65]*

**2.P17.Q**
- Card: a regular icosahedron (twenty equilateral triangle faces) sits inside the cube `0 ≤ x, y, z ≤ 2`, as in the redrawn picture. A and B are on the face x = 2, equally spaced from its centre: `A = (2, 1 − h, 1)`, `B = (2, 1 + h, 1)`, with h > 0. C and D are on the top face.
  - (a) Find C and D in terms of h. (b) Find the distance AB. (c) Find the distance AD. (d) Find h.
  - VO: "Problem seventeen. A regular icosahedron fits snugly in a cube of side two. Two of its corners, A and B, are on the front face, a distance h either side of the centre. Find the corners C and D on the top face, the distances A B and A D, and then h. Try it." `<gap 4>`

**2.P17.W1: (a), (b), (c)**
- The picture turns slowly. On each face of the cube lies one edge of the icosahedron, centred on that face. On the front face (x = 2) the edge runs along y. On the top face (z = 2) it runs along x.
- (a) Green box: **C = (1 − h, 1, 2), D = (1 + h, 1, 2)**.
- (b) **AB = 2h.**
- (c) `D − A = (h − 1, h, 1)`, so `AD² = (1 − h)² + h² + 1 = 2h² − 2h + 2`. Green box.
  - VO: "Each face of the cube holds one edge of the icosahedron, centred on that face. On the top, the edge runs front to back, so C and D are one minus h and one plus h along x. A B is just two h. For A D, subtract the points and use the length formula."

**2.P17.W2: (d)**
- The solid is regular, so every edge has the same length: `AD² = AB²`.
- `2h² − 2h + 2 = 4h²`, so `h² + h − 1 = 0`, and `h = (−1 ± √5)/2`. Take the positive root.
- Green box: **h = (√5 − 1)/2 ≈ 0.618**. Each edge is `2h = √5 − 1 ≈ 1.236`.
- A grey caption: `1/h = (1 + √5)/2`, the golden ratio.
  - VO: "All twenty faces are equilateral, so A D equals A B. Set the squares equal and you get h squared plus h minus one equals zero. The positive root is root five minus one, over two: about point six one eight. Its reciprocal is the golden ratio."
- **T:** *Symmetry placed the corners, and one equal-edges equation found the shape.*

## Problem 18. The reverse triangle inequality (~1 min) *[1.67]*

**2.P18.Q**
- Card: *Use the triangle inequality to prove:*
  - (a) `|a| ≤ |a − b| + |b|`
  - (b) `|a| − |b| ≤ |a − b|`
  - (c) `||a| − |b|| ≤ |a − b|`
  - (d) `|‖X‖ − ‖Y‖| ≤ ‖X − Y‖`, for X, Y in ℝⁿ
  - VO: "Last one, problem eighteen. Use the triangle inequality to prove these four, three about numbers and one about vectors. Your turn." `<gap 4>`

**2.P18.W**
- (a) `a = (a − b) + b`, so `|a| ≤ |a − b| + |b|` by the triangle inequality.
- (b) Subtract |b| from both sides.
- (c) Swap a and b in (b): `|b| − |a| ≤ |b − a| = |a − b|`. Both `|a| − |b|` and its negative are at most `|a − b|`, so its absolute value is too.
- (d) The same three steps, starting from `X = (X − Y) + Y`. Picture: a triangle 0, Y, X, with sides ‖X‖, ‖Y‖, ‖X − Y‖ in teal. Green box.
  - VO: "Write a as a minus b, plus b, and apply the triangle inequality. Subtract the length of b. Then swap a and b to get the other sign, and together they bound the absolute value. For vectors, the same three steps work word for word. In the triangle, it says two sides can't differ by more than the third."
- **T:** *Two sides of a triangle can't differ by more than the third side.*

## 2.S1. Outro (~20 s)
- The eighteen green answer boxes shrink into a 3 × 6 grid of ticks.
  - VO: "That's all eighteen. If one tripped you up, go back to its four seconds and try it again before you watch the answer."
- Final card: the title, with the countdown ring as its logo.

---

# PART 3: Volumes and Matrices

## 3.S0. Intro (~40 s)
- The title card *Pause and Plot: Volumes and Matrices*, the four-step strip, one quick count of the ring.
  - VO: "Twenty problems on determinants, volume, matrices and the cross product. I'll read each question, you get four seconds to pause and try it, then we work it out."

## 3.F. Toolkit: the determinant (~35 s)
- The Three Rules card builds, and then the rest:
  1. **det(V₁, …, Vₙ)** of n columns in ℝⁿ obeys: (i) linear in each column, (ii) two equal columns give 0, (iii) `det(E₁, …, Eₙ) = 1`.
  2. **Consequences:** swapping two columns flips the sign. det = 0 exactly when the columns are dependent.
  3. **2 × 2:** `det[U V] = u₁v₂ − u₂v₁`.
  4. **Signature** s(p) of a permutation p = p₁p₂…pₙ: the sign with `∏ᵢ<ⱼ (x_{pᵢ} − x_{pⱼ}) = s(p) ∏ᵢ<ⱼ (xᵢ − xⱼ)`. A single swap has signature −1, and `det(E_{p₁}, …, E_{pₙ}) = s(p)`.
  5. **Orientation:** an ordered list of independent vectors is positively oriented when its det is positive, and negatively oriented when it's negative.
  - VO: "The determinant is pinned down by three rules: it's linear in each column, two equal columns give zero, and the unit vectors give one. From those, a swap flips the sign, and dependent columns give zero. A permutation's signature compares two products of differences, and it's the determinant of the shuffled unit vectors. And the sign of a determinant is its orientation."

## Problem 1. The 2 × 2 determinant is bilinear (~45 s) *[1.69]*

**3.P1.Q**
- Card: *For U, V, W in ℝ², show (a) `det[U + W, V] = det[U V] + det[W V]` and `det[U, V + W] = det[U V] + det[U W]`, and (b) `det[cU, V] = c det[U V] = det[U, cV]`.*
  - VO: "Problem one. Show that the two by two determinant is linear in each column: it splits over sums, and scale factors come out. Pause the video and try it." `<gap 4>`

**3.P1.W**
- (a) `(u₁ + w₁)v₂ − (u₂ + w₂)v₁ = (u₁v₂ − u₂v₁) + (w₁v₂ − w₂v₁)` ✓. The second column works the same way.
- (b) `(cu₁)v₂ − (cu₂)v₁ = c(u₁v₂ − u₂v₁)` ✓, and the same for cV.
- Picture: a Signed Box on U and V, and one on W and V, slide together into the box on U + W and V.
  - VO: "Write out the formula with U plus W in the first column, multiply out, and it splits into the two determinants. A scale factor in a column comes straight out. The same works in the second column."
- **T:** *The 2 × 2 formula obeys the first rule: it's linear in each column.*

## Problem 2. Five 3 × 3 determinants (~1 min) *[1.71]*

**3.P2.Q**
- Card: *Evaluate:*
  - (a) `[1 0 0; 0 1 0; 0 0 1]`
  - (b) `[1 0 0; 0 1 0; 0 0 −1]`
  - (c) `[1 0 0; 0 −1 0; 0 0 −1]`
  - (d) `[1 0 0; 0 0 2; 0 3 0]`
  - (e) `[0 0 3; 0 2 0; 1 0 0]`
  - Matrices are shown as grids, with rows separated by ";" in this outline only.
  - VO: "Problem two. Five three by three determinants. Try it." `<gap 4>`

**3.P2.W**
- Read each matrix as three columns, and use the rules, not the full formula:
  - (a) E₁, E₂, E₃: **1**.
  - (b) E₁, E₂, −E₃: pull out −1: **−1**. The Signed Box turns red.
  - (c) E₁, −E₂, −E₃: two factors of −1: **1**.
  - (d) E₁, 3E₃, 2E₂: pull out 6, then one swap: **6 · (−1) = −6**.
  - (e) E₃, 2E₂, 3E₁: pull out 6, then one swap (E₃ ↔ E₁): **−6**.
- Green box: **1, −1, 1, −6, −6**.
  - VO: "Read the columns. The first is the unit vectors: one. In b, one column is flipped: minus one. In c, two are flipped, so the signs cancel. In d, pull out the three and the two, and the columns are E one, E three, E two, one swap away from the original order: minus six. And e is the same, with E three and E one swapped: minus six again."
- **T:** *Pull out the scale factors, then count the swaps back to E₁, E₂, E₃.*

## Problem 3. Count the out-of-order pairs (~1.75 min) *[1.73]*

**3.P3.Q**
- Card: in the permutation 3241, the pairs where a larger number comes before a smaller one are 32, 31, 21, 41. There are four, an even number, and s(3241) = +1.
  - (a) Prove that s(p) = +1 when the number of such pairs is even, and −1 when it's odd.
  - (b) Find s(1237456). (c) Find s(1273456).
  - VO: "Problem three. Call a pair out of order when the bigger number comes first. Three two four one has four out-of-order pairs, and its signature is plus one. Prove that the signature is always plus one for an even count, and minus one for an odd count. Then find the signatures of these two seven-digit permutations. Your turn." `<gap 4>`

**3.P3.W1: (a)**
- Inversion Arcs on 3241: four red arcs.
- **Swap two neighbours** in the row. Only that one pair changes order, so the count changes by exactly 1.
- In the product `∏ᵢ<ⱼ (x_{pᵢ} − x_{pⱼ})`, the same neighbour swap turns exactly one factor into its negative, and only reorders the others. So the signature flips.
- Sort p into 12…n by swapping neighbours that are out of order. Each swap removes one arc, so it takes exactly as many swaps as there were arcs. The sorted row has no arcs and signature +1.
- Green box: **s(p) = (−1)^(number of out-of-order pairs)**.
  - VO: "Swap two neighbours. That changes the order of just one pair, so the count goes up or down by one. In the product of differences, it flips the sign of exactly one factor, so the signature flips too. Now sort the permutation one neighbour swap at a time. Each swap removes one out-of-order pair and flips the sign. The sorted list has signature plus one. So the signature is minus one to the power of the count."

**3.P3.W2: (b) and (c)**
- (b) 1237456: arcs 74, 75, 76. Three: **s = −1**.
- (c) 1273456: arcs 73, 74, 75, 76. Four: **s = +1**.
  - VO: "In b, the seven is before four, five and six: three pairs, so minus one. In c, it's before three, four, five and six: four pairs, so plus one."
- **T:** *Count the out-of-order pairs: even gives +1, odd gives −1.*

## Problem 4. Signatures multiply (~1.25 min) *[1.75]*

**3.P4.Q**
- Card: for permutations p and q of 1, …, n, *pq* means "q, then p": `(pq)ᵢ = p_{qᵢ}`. *Show that `s(pq) = s(p)s(q)`.*
  - VO: "Problem four. Doing one permutation after another gives a new permutation. Show that its signature is the product of the two signatures. Try it." `<gap 4>`

**3.P4.W**
- Rename the variables: let `yₖ = x_{pₖ}`.
- `∏ᵢ<ⱼ (x_{p(qᵢ)} − x_{p(qⱼ)}) = ∏ᵢ<ⱼ (y_{qᵢ} − y_{qⱼ})`
- `= s(q) ∏ᵢ<ⱼ (yᵢ − yⱼ)`, by the definition of s(q). It holds for any numbers, including the y's.
- `= s(q) ∏ᵢ<ⱼ (x_{pᵢ} − x_{pⱼ}) = s(q) s(p) ∏ᵢ<ⱼ (xᵢ − xⱼ)`, by the definition of s(p).
- Green box: **s(pq) = s(p)s(q)**.
  - VO: "Give the shuffled x's new names: y k is x of p k. Then the product for p q is a product for q, in the y's. The definition of q's signature turns it into s of q times the plain product of y's. Change the y's back to x's, and the definition of p's signature finishes it."
- **T:** *Rename the variables, and the definition does the work twice.*

## Problem 5. A swapped basis (~45 s) *[1.77]*

**3.P5.Q**
- Card: *Show that the ordered list E₁, E₃, E₂ in ℝ³ is negatively oriented, and that s(132) is negative.*
  - VO: "Problem five. Show that E one, E three, E two is negatively oriented, and that the signature of one three two is negative. Your turn." `<gap 4>`

**3.P5.W**
- `det(E₁, E₃, E₂)`: one swap away from `det(E₁, E₂, E₃) = 1`, so it is **−1 < 0**: negatively oriented. The Signed Box on E₁, E₂, E₃ turns gold, then red as E₂ and E₃ trade places, like a mirror image.
- s(132): one out-of-order pair (32), so **s(132) = −1**.
- Green box: **both negative**.
  - VO: "Swap the last two columns back, and you get the unit vectors in order, with determinant one. One swap means the determinant is minus one: negative orientation. And one three two has a single out-of-order pair, so its signature is minus one too."
- **T:** *The determinant of shuffled unit vectors is the shuffle's signature, so the two signs always agree.*

## 3.G. Toolkit: signed volume (~25 s)
- Card rows:
  1. The **parallelogram** on U, V has signed area `det[U V]`. The triangle 0, U, V has half that.
  2. The **parallelepiped** on V₁, …, Vₙ has signed volume `det(V₁, …, Vₙ)`. The simplex 0, V₁, …, Vₙ has `1/n!` of it.
  3. The sign is the orientation. Positive is gold, negative red.
  4. A **height** (distance to a line or plane) is measured along a perpendicular.
  - VO: "Determinants measure volume. In the plane, the parallelogram on two vectors has area equal to their determinant, and the triangle has half. In n dimensions it's the box on n vectors. The sign records the orientation."

## Problem 6. The area of a triangle (~1.5 min) *[1.79]*

**3.P6.Q**
- Card: triangle 0, U, V with angle θ at 0. *Show its area is `½|u₁v₂ − u₂v₁|` by justifying:*
  - (a) area = `½‖U‖(‖V‖ sin θ)`
  - (b) `sin θ = √(1 − (U · V / (‖U‖‖V‖))²)`
  - (c) area = `½√(‖U‖²‖V‖² − (U · V)²)`
  - (d) `‖U‖²‖V‖² − (U · V)² = (u₁v₂ − u₂v₁)²`
  - VO: "Problem six. Prove the area of the triangle zero, U, V is half the absolute value of u one v two minus u two v one, in four steps: base times height, the sine from the cosine, put them together, and a bit of algebra. Try it." `<gap 4>`

**3.P6.W1: (a), (b), (c)**
- (a) Base ‖U‖. Drop a perpendicular from V to U's line: the height is `‖V‖ sin θ`. Half base times height.
- (b) `cos θ = U · V / (‖U‖‖V‖)`, and sin θ ≥ 0 for 0 ≤ θ ≤ π, so `sin θ = √(1 − cos²θ)`.
- (c) Put (b) into (a), and move ‖U‖‖V‖ inside the square root.
  - VO: "Take U as the base. The height is the length of V times sine theta. The cosine comes from the dot product, and the sine is the root of one minus the cosine squared, since it isn't negative here. Substitute, and bring the lengths inside the root."

**3.P6.W2: (d)**
- `(u₁² + u₂²)(v₁² + v₂²) − (u₁v₁ + u₂v₂)²`. The u₁²v₁² and u₂²v₂² terms cancel, leaving `u₁²v₂² + u₂²v₁² − 2u₁v₁u₂v₂ = (u₁v₂ − u₂v₁)²`.
- Green box: **area = ½|u₁v₂ − u₂v₁| = ½|det[U V]|**.
  - VO: "Multiply out. Two terms cancel against the square of the dot product, and what's left is a perfect square. Its square root is the absolute value of u one v two minus u two v one."
- **T:** *A triangle's area is half the absolute value of a 2 × 2 determinant.*

## Problem 7. The area of a parallelogram (~40 s) *[1.81]*

**3.P7.Q**
- Card: *Find the area of the parallelogram with corners (0, 0), (1, 3), (2, 1), (3, 4).*
  - VO: "Problem seven. Find the area of this parallelogram. Your turn." `<gap 4>`

**3.P7.W**
- `(1, 3) + (2, 1) = (3, 4)`, so the parallelogram sits on U = (1, 3) and V = (2, 1). It's twice the triangle from problem six.
- `det[U V] = 1·1 − 3·2 = −5`. Green box: **area 5**.
- The Signed Box is red: the det is −5, because going from U to V turns clockwise.
  - VO: "The fourth corner is the sum of the other two, so the parallelogram sits on one, three and two, one. Its area is the absolute value of their determinant: one minus six, so the area is five. The minus sign just says U to V turns clockwise."
- **T:** *A parallelogram's area is the absolute value of the determinant of its two edges.*

## Problem 8. Height above a line (~1 min) *[1.83]*

**3.P8.Q**
- Card: V₁ ≠ 0, and V and W are on the same side of V₁'s line (V₁, V and V₁, W are both positively oriented). s(V) is the distance from V to the line through V₁. *Use a sketch to illustrate (a) `s(cV) = c s(V)` for c ≥ 0 and (b) `s(V + W) = s(V) + s(W)`.*
  - VO: "Problem eight. For points on one side of a line through the origin, let s be the distance to that line. Draw a sketch that shows why scaling a point scales its distance, and why distances add. Try it." `<gap 4>`

**3.P8.W**
- (a) 0, V and cV are on one line. Drop perpendiculars from V and cV to V₁'s line: two similar right triangles, and the heights scale by c. Green ✓.
- (b) Draw W's copy from V to V + W. Its perpendicular rise is s(W), stacked on top of s(V), because both rise on the same side. Green ✓.
  - VO: "Scaling: zero, V and c V are on one line, and the perpendiculars make similar triangles, so the height grows by the factor c. Adding: put a copy of W at the tip of V. It climbs another s of W above the line, on top of the s of V you already had."
- A grey caption: below the line, count the distance as negative, and s is linear everywhere.
- **T:** *Height above a line is linear, which is why area, and then volume, is linear in each edge.*

## 3.H. Toolkit: matrices (~35 s)
- Card rows:
  1. **Linear function** F from ℝⁿ to ℝᵏ: `F(cV) = cF(V)` and `F(V + W) = F(V) + F(W)`. Each one is `F(V) = v₁M₁ + … + vₙMₙ` for fixed vectors Mⱼ = F(Eⱼ).
  2. **Matrix:** put M₁, …, Mₙ side by side as columns. Then `F(V) = MV`: entry i of MV is row i of M dotted with V.
  3. **Product:** the i, j entry of NM is row i of N dotted with column j of M.
  4. **Square matrices:** MV = 0 only for V = 0 *exactly when* every W can be written as MU.
  5. det M ≠ 0 *exactly when* M's columns are independent.
  - VO: "This set is about matrices. A linear function is decided by where it sends the unit vectors, and those images are a matrix's columns. Multiplying a matrix by a vector dots each row with the vector, and multiplying two matrices dots rows with columns. For a square matrix, sending only zero to zero is the same as reaching every vector. And a nonzero determinant means independent columns."

## Problem 9. Four products (~1 min) *[1.85]*

**3.P9.Q**
- Card: `X = (1, 3)`, `Y = (−3, 1)` as columns, `A = [0 1; −1 0]`, `B = [b₁₁ b₁₂; b₂₁ b₂₂]`. *Evaluate (a) AX (b) X · Y (c) Y · (AX) (d) Eᵢ · BEⱼ, for i, j = 1, 2.*
  - VO: "Problem nine. Here are two vectors and two matrices. Work out A X, X dot Y, Y dot A X, and E i dot B E j. Your turn." `<gap 4>`

**3.P9.W**
- (a) Rows dotted with X: `(0·1 + 1·3, −1·1 + 0·3)`. Green box: **(3, −1)**.
- (b) `−3 + 3`. Green box: **0**.
- (c) `(−3)(3) + (1)(−1)`. Green box: **−10**.
- (d) BEⱼ is column j of B, and dotting with Eᵢ picks its i-th entry. Green box: **bᵢⱼ**.
- Picture: A turns X a quarter turn clockwise. Y is X turned a quarter turn counterclockwise, so Y and AX point in opposite directions, and `Y · AX = −‖X‖² = −10` ✓.
  - VO: "A X dots each row of A with X: three, minus one. X dot Y is zero. Y dot A X is minus nine minus one: minus ten. That makes sense: A turns X a quarter turn one way, and Y is X turned the other way, so they point in opposite directions. And B times E j is the j-th column, so dotting with E i reads off the entry in row i, column j."
- **T:** *Eᵢ · BEⱼ reads off the entry in row i, column j.*

## Problem 10. Combinations of columns are linear (~40 s) *[1.87]*

**3.P10.Q**
- Card: fixed vectors M₁, …, Mₙ in ℝᵏ. *Show that `F(V) = v₁M₁ + v₂M₂ + … + vₙMₙ` is linear.*
  - VO: "Problem ten. Show that taking a combination of fixed vectors, with V's entries as the coefficients, is a linear function. Try it." `<gap 4>`

**3.P10.W**
- `F(cV) = (cv₁)M₁ + … + (cvₙ)Mₙ = cF(V)` ✓.
- `F(V + W) = (v₁ + w₁)M₁ + … = F(V) + F(W)` ✓.
  - VO: "Scale V, and the factor comes out of every term. Add two vectors, split each coefficient, and regroup."
- **T:** *Every matrix gives a linear function, and every linear function is a matrix.*

## Problem 11. Bilinear functions as X · AY (~50 s) *[1.89]*

**3.P11.Q**
- Card: X, Y in ℝ². *Find a matrix A for each, so the formula is X · (AY):* (a) `x₁y₁ + 2x₂y₂` (b) `x₁y₂ − x₂y₁` (c) `x₁(y₁ + 3y₂) + x₂(y₁ − y₂)`
  - VO: "Problem eleven. Write each of these as X dotted with some matrix times Y. Your turn." `<gap 4>`

**3.P11.W**
- `X · (AY) = x₁(a₁₁y₁ + a₁₂y₂) + x₂(a₂₁y₁ + a₂₂y₂)`: the coefficient of xᵢyⱼ is aᵢⱼ. The Coefficient Grid *is* A.
- Green boxes: (a) **[1 0; 0 2]** (b) **[0 1; −1 0]** (c) **[1 3; 1 −1]**.
- A grey caption: (b) is det[X Y].
  - VO: "Multiply out X dot A Y. The coefficient of x i times y j is exactly the entry a i j. So just read the coefficients into a grid. a gives one, zero, zero, two. b gives zero, one, minus one, zero. c gives one, three, one, minus one."
- **T:** *Every bilinear function of two plane vectors is X · AY, and A holds its coefficients.*

## Problem 12. Why matrices multiply that way (~1.25 min) *[1.91]*

**3.P12.Q**
- Card: N is m × k, M is k × n, X is in ℝⁿ. *Show that N(MX) = (NM)X, where the i, j entry of NM is `nᵢ₁m₁ⱼ + … + nᵢₖmₖⱼ`, row i of N dotted with column j of M.*
  - VO: "Problem twelve. Show that multiplying by M and then by N is the same as multiplying once by the product N M, with the product defined by dotting rows with columns. Try it." `<gap 4>`

**3.P12.W**
- `MX = x₁(column 1 of M) + … + xₙ(column n of M)`. N is linear, so `N(MX) = Σⱼ xⱼ N(column j of M)`.
- `(NM)X = Σⱼ xⱼ (column j of NM)`.
- So it's enough that **column j of NM = N(column j of M)**. Entry i of the right side is row i of N dotted with column j of M, `Σₕ nᵢₕmₕⱼ`, which is the definition of the left side. Green ✓.
  - VO: "M X is a combination of M's columns, with X's entries as coefficients. N is linear, so N of that is the same combination of N times each column. The product N M X is the same combination of N M's columns. So it all comes down to one fact: column j of N M is N times column j of M. And entry by entry, that's exactly the rows-times-columns rule."
- **T:** *Matrix multiplication is defined so that it composes linear functions: first M, then N.*

## Problem 13. det(AB) when det A = 0 (~1.5 min) *[1.93]*

**3.P13.Q**
- Card: A and B are n × n, and det A = 0. *Show:*
  - (a) there is a vector W with AV ≠ W for every V
  - (b) there is a vector W with ABU ≠ W for every U
  - (c) det(AB) = 0. So `det(AB) = det(A) det(B)` holds when det A = 0 too.
  - VO: "Problem thirteen. A has determinant zero. Show that A misses some vector entirely, that A B misses it too, and so A B has determinant zero. Your turn." `<gap 4>`

**3.P13.W1: (a) and (b)**
- (a) det A = 0, so A's columns are dependent: `c₁A₁ + … + cₙAₙ = 0` with c ≠ 0, which says `Ac = 0`. Something other than 0 goes to 0, so (by the square-matrix fact) not every W is AV. Green ✓.
- (b) `ABU = A(BU)`. Whatever BU is, A of it is never W. Green ✓.
- Picture: A flattens the grid onto a red line, and W sits off the line.
  - VO: "A zero determinant means dependent columns, and a dependence among the columns is a nonzero vector that A sends to zero. For a square matrix, that means A can't reach every vector: some W is missed. And A B U is A applied to something, so it misses that W too."

**3.P13.W2: (c)**
- AB misses W, so (by the square-matrix fact again) `ABV = 0` for some V ≠ 0. So AB's columns are dependent, and `det(AB) = 0 = det(A) det(B)`. Green box.
  - VO: "Since A B misses a vector, it must send some nonzero vector to zero. So its columns are dependent, and its determinant is zero, which is zero times det B."
- **T:** *A matrix that flattens space can't be unflattened by anything done before it.*

## 3.I. Toolkit: lines, planes and the cross product (~30 s)
- Card rows:
  1. **Plane through U with normal N:** `N · (X − U) = 0`. Or, as combinations: `X = U + sV₁ + tV₂`.
  2. **Cross product** in ℝ³: V × W is the vector with `det[U V W] = U · (V × W)` for every U.
  3. `V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)`. It's perpendicular to V and W, and `W × V = −V × W`.
  4. **3 × 3 det, along the first column:** `det[U V W] = u₁(v₂w₃ − v₃w₂) − u₂(v₁w₃ − v₃w₁) + u₃(v₁w₂ − v₂w₁)`.
  5. **Flux:** fluid with velocity U crosses the parallelogram on V, W at rate `U · (V × W)` per unit time.
  - VO: "The last set is geometry in three dimensions. A plane is a point and a normal vector, or a point plus combinations of two directions. The cross product is defined by the determinant: it's the vector you dot with U to get det of U, V, W. It's perpendicular to both, and it flips sign when you swap them. And U dot V cross W is the flow of a fluid through a parallelogram."

## Problem 14. Three planes (~1.25 min) *[1.95]*

**3.P14.Q**
- Card: *Write each plane as `ax + by + cz = d`:*
  - (a) through the origin, with normal (1, 0, 0)
  - (b) through (0, 0, 0), (0, 1, 1) and (−3, 0, 0)
  - (c) through (1, 1, 1), parallel to the plane `x − 3y + 5z = 60`
  - VO: "Problem fourteen. Find equations for three planes: one through the origin with a given normal, one through three points, and one through a point, parallel to a given plane. Try it." `<gap 4>`

**3.P14.W**
- (a) `(1, 0, 0) · X = 0`. Green box: **x = 0**.
- (b) The normal must be perpendicular to (0, 1, 1) and (−3, 0, 0): `N = (0, 1, 1) × (−3, 0, 0) = (0, −3, 3)`. Green box: **−3y + 3z = 0** (that is, y = z). Checks: both points satisfy it.
- (c) Parallel planes share a normal: (1, −3, 5). `(x − 1) − 3(y − 1) + 5(z − 1) = 0`. Green box: **x − 3y + 5z = 3**.
  - VO: "a: dot with the normal, and the plane is x equals zero. b: the normal has to be perpendicular to both points' vectors, so take their cross product: zero, minus three, three. That gives y equals z. c: a parallel plane has the same normal, so only the right side changes. Plug in one, one, one: it's three."
- **T:** *A plane is one normal vector and one point.*

## Problem 15. Points on a line through 0 (~45 s) *[1.97]*

**3.P15.Q**
- Card: *Which are on the line `10x₁ + 5x₂ = 0`?* (a) (0, 0) (b) (−1, 2) (c) cX, if X is (d) X + Y, if X and Y are
  - VO: "Problem fifteen. Which of these are on the line ten x one plus five x two equals zero? Your turn." `<gap 4>`

**3.P15.W**
- (a) 0 ✓. (b) −10 + 10 = 0 ✓.
- (c) `10cx₁ + 5cx₂ = c · 0 = 0` ✓. (d) Add the two equations ✓.
- Green box: **all four**.
- The left side is `(10, 5) · X`, a linear function, and the line is where it's zero.
  - VO: "The origin works, and so does minus one, two. For the other two: the left side is a linear function, dot with ten, five. Scaling a zero gives zero, and adding two zeros gives zero."
- **T:** *Where a linear function is zero, you can scale and add and stay put.*

## Problem 16. Points on a plane through 0 (~40 s) *[1.99]*

**3.P16.Q**
- Card: *Which are on the plane `20x₁ + 10x₂ − 50x₃ = 0`?* (a) (0, 0, 0) (b) (0, 5, 1) (c) (−1, 2, 0) (d) cX, if X is (e) X + Y, if X and Y are
  - VO: "Problem sixteen. The same question one dimension up: which of these are on this plane? Try it." `<gap 4>`

**3.P16.W**
- (a) ✓. (b) 50 − 50 = 0 ✓. (c) −20 + 20 = 0 ✓. (d), (e) ✓, for the same reason as in problem fifteen.
- Green box: **all five**.
  - VO: "Check the numbers: zero, fifty minus fifty, minus twenty plus twenty. All zero. And the left side is linear again, so scaling and adding keep you on the plane."
- **T:** *A plane through the origin is closed under scaling and adding.*

## Problem 17. A plane from two directions (~50 s) *[1.101]*

**3.P17.Q**
- Card: `U = 0`, `V₁ = (0, 1, 1)`, `V₂ = (−3, 0, 0)`. *Write (a) the line `X(s) = U + sV₁`, (b) the line `X(t) = U + tV₂`, and (c) the plane `X(s, t) = U + sV₁ + tV₂`, in coordinates.*
  - VO: "Problem seventeen. Start at the origin, and use these two directions. Write out the two lines, and the plane they span, in coordinates. Your turn." `<gap 4>`

**3.P17.W**
- Green boxes: (a) **(0, s, s)** (b) **(−3t, 0, 0)** (c) **(−3t, s, s)**.
- A teal check: these are the same three points as in problem fourteen (b), and every point of (c) has y = z, matching `−3y + 3z = 0`.
  - VO: "Just multiply and add: zero, s, s for the first line, minus three t, zero, zero for the second, and minus three t, s, s for the plane. It's the same plane as in problem fourteen: every point has y equal to z."
- **T:** *One plane, described two ways: as all combinations, or as the solutions of one equation.*

## Problem 18. Where the cross product comes from (~1 min) *[1.103]*

**3.P18.Q**
- Card: U, V, W columns in ℝ³. *Find a, b, c (in terms of V and W) with `det[U V W] = au₁ + bu₂ + cu₃`. Compare with `det[U V W] = U · (V × W)` to get a formula for V × W.*
  - VO: "Problem eighteen. Write det of U, V, W as a combination of U's entries. Then use the fact that it equals U dot V cross W, to read off the cross product. Try it." `<gap 4>`

**3.P18.W**
- Expand along the first column: `det[U V W] = u₁(v₂w₃ − v₃w₂) − u₂(v₁w₃ − v₃w₁) + u₃(v₁w₂ − v₂w₁)`.
- So `a = v₂w₃ − v₃w₂`, `b = v₃w₁ − v₁w₃`, `c = v₁w₂ − v₂w₁`.
- `(a, b, c) · U = (V × W) · U` for every U. Take U = E₁, E₂, E₃ to match entries. Green box: **V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)**.
  - VO: "Expand the determinant along U's column. Its coefficients are three little two by two determinants made from V and W, and the middle one comes with a minus sign. Since this equals U dot V cross W for every U, those three coefficients are the cross product."
- **T:** *The cross product is the vector you dot with U to get det[U V W].*

## Problem 19. The i, j, k table (~1 min) *[1.105]*

**3.P19.Q**
- Card: `i = (1, 0, 0)`, `j = (0, 1, 0)`, `k = (0, 0, 1)`, with `i × j = k`, `j × k = i`, `k × i = j`. Use these, `U × (V + W) = U × V + U × W` and `V × W = −W × V`, to find:
  - (a) `(1, 0, 0) × (0, 1, 0)`
  - (b) `j × (i + k)`
  - (c) `(2i + 3k) × (ai + bj + ck)`
  - VO: "Problem nineteen. Using just three products and two rules, work out these cross products. Your turn." `<gap 4>`

**3.P19.W**
- (a) `i × j`. Green box: **k**.
- (b) `j × i + j × k = −k + i`. Green box: **(1, 0, −1)**.
- (c) Note `i × i = 0`, since `V × V = −V × V`. Multiply out six terms:
  - `2b(i × j) + 2c(i × k) + 3a(k × i) + 3b(k × j)`
  - `= 2bk − 2cj + 3aj − 3bi`
  - Green box: **(−3b, 3a − 2c, 2b)**.
- A teal check with the component formula, using V = (2, 0, 3) and W = (a, b, c), gives the same.
  - VO: "a is just i cross j: k. For b, distribute: j cross i is minus k, and j cross k is i. For c, a vector crossed with itself is zero, since it equals its own negative. The other four terms come from the table, two of them with a sign flip. Collect them: minus three b, three a minus two c, two b."
- **T:** *Three products and two rules give the whole multiplication table.*

## Problem 20. Flow through a parallelogram (~1.5 min) *[1.107]*

**3.P20.Q**
- Card: *Find the flow rate `U · (V × W)` of fluid with velocity U through the parallelogram on V and W, and sketch the parallelogram and the box on U, V, W.*
  - (a) `U = (2, 0, 0)`, `V = (0, 2, 0)`, `W = (0, 0, 7)`
  - (b) `U = (−2, 0, 0)`, same V and W
  - (c) `U = (2, 1, 0)`, `V = (1, 2, 0)`, `W = (7, 7, 7)`
  - VO: "Last one, problem twenty. A fluid flows with velocity U through the parallelogram on V and W. Find the flow rate in three cases, and sketch the boxes. Try it." `<gap 4>`

**3.P20.W1: (a) and (b)**
- (a) `V × W = (14, 0, 0)`, so `U · (V × W) = 28`. The box is 2 × 2 × 7, filled gold. Green box: **28**.
- (b) U is reversed: **−28**. The box turns red, and the fluid arrows point the other way through the parallelogram.
  - VO: "In a, V cross W is fourteen along x, and U dotted with it is twenty-eight: the volume of a two by two by seven box. In b, U points the other way, so the flow is minus twenty-eight: the same amount, crossing in the opposite direction."

**3.P20.W2: (c)**
- `V × W = (2·7 − 0·7, 0·7 − 1·7, 1·7 − 2·7) = (14, −7, −7)`.
- `U · (V × W) = 28 − 7 + 0`. Green box: **21**.
- Picture: a slanted parallelepiped on U, V, W.
  - VO: "In c, V cross W is fourteen, minus seven, minus seven. Dot with two, one, zero: twenty-eight minus seven. The flow rate is twenty-one."
- **T:** *Flux is a signed volume: the box of fluid that crosses the parallelogram in one unit of time.*

## 3.S1. Outro (~20 s)
- The twenty green answer boxes shrink into a 4 × 5 grid of ticks.
  - VO: "That's all twenty. If one tripped you up, go back to its four seconds and try it again before you watch the answer."
- Final card: the title, with the countdown ring as its logo.

---

## Appendix A: Facts checked, and flags before building
- [x] **Every numerical answer was checked.** `tools/ch1calc_check.py` runs 79 checks in exact fractions, and all pass (`python3 tools/ch1calc_check.py`). It covers:
  - Part 1: P1–P3, P7–P10, P12, P13, P15, P16
  - Part 2: P2, P4–P6, P8, P12, P13, P15–P17
  - Part 3: every computed value in P2, P3, P5–P7, P9, P11, P13, P14 and P16–P20, plus s(pq) = s(p)s(q) on all of S₄ and det[U V W] = U · (V × W) on random vectors.
- [x] **The answers agree with the source's answer key**, with one exception:
  - [ ] **Part 1 P16 (1.31).** The printed key gives U = (−1/√2, 1/√2). That can't be right: it makes U · V = −2 in the new axes, but the dot product is 2 in the old ones. Turning the axes π/4 counterclockwise puts (1, 0) 45° *below* the new x′ axis, so U = (√2/2, −√2/2). This uses the same convention that gives the key's own V = (2√2, 0). The video shows the corrected answer and never mentions the key.
- [ ] **Part 1 P1 (1.1)** is a ruler estimate on a picture. Redraw it to the exact proportions of the source figure, read from the PDF's vector data:
  - U is at (41.10, 7.09) from the origin
  - cU is at (143.85, 24.80)
  - −U is at (−40.39, −7.09)
  - So c = 3.50 exactly. Keep the line's slope (about 9.8°).
- [ ] **Part 1 P5 (1.9)** depends on its picture: U, then V, then W run tip to tail around the triangle. Redraw it with that direction.
- [ ] **Part 1 P9 (c)** needs n ≥ 2. The VO says so.
- [ ] **Part 2 P9 (1.49)** assumes n ≥ 2. For n = 1, (a) would be symmetric. The card says n ≥ 2.
- [ ] **Part 2 P12 (1.55)** has other answers. Say "other answers exist", and don't claim this one is unique.
- [ ] **Part 2 P17 (1.65).** Where C and D are comes from the picture: on each face of the cube sits one edge of the icosahedron, centred, and on the top face it runs along x. The key agrees: C = (1 − h, 1, 2), D = (1 + h, 1, 2). Redraw the cube picture with A, B, C, D labelled as in the source.
- [ ] **Part 3 P3 (1.73a).** The proof here is the neighbour-swap argument: a neighbour swap changes the inversion count by exactly 1 and flips one factor of the product. It is shorter than the source key's argument, and it uses only the definition of the signature, not the product rule of P4, which comes after it.
- [ ] **Part 3 P4 (1.75).** The convention is "pq = q, then p", so `(pq)ᵢ = p_{qᵢ}`. The card states it, so the substitution yₖ = x_{pₖ} reads correctly.
- [ ] **Part 3 P8 (1.83)** asks for a sketch, not a proof. Keep the VO to "illustrate".
- [ ] **Part 3 P13 (1.93)** cites a theorem by number in the source. On screen it is row 4 of the matrices Toolkit card, the "square-matrix fact". Never use a number.
- [ ] **Cross-references to other problems, equations and figures** are replaced by content:
  - 1.27's "(1.8)" → the identity written out
  - 1.73's "Problem 1.72" → the definition and the 3241 example on the card
  - 1.81's "Problem 1.79" → "problem six", within Part 3
  - 1.87's "(1.40)" → the formula written out
  - 1.103's "(1.47)" → the defining identity of the cross product
- [ ] **Spelling.** The source writes "parallelopiped". Use the standard "parallelepiped" on screen.
- [ ] **Part 2 P7 (1.45)** uses c for both the scaling number and the coefficients. The card renames the scaling number to t.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| ℝ², ℝ³, ℝⁿ | "R two", "R three", "R n" |
| `U · V`, `V × W` | "U dot V", "V cross W" |
| `‖U‖` | "the length of U" (or "the norm of U") |
| `u₁`, `Eⱼ`, `bᵢⱼ` | "u one", "E j", "b i j" |
| `det[U V W]` | "det of U, V, W" (say "det", rhymes with "bet") |
| s(3241) | "s of three two four one" (digit by digit) |
| `π/4`, `2π/3` | "pi over four", "two pi over three" |
| `√2/2` | "root two over two" |
| `(−3b, 3a − 2c, 2b)` | "minus three b, three a minus two c, two b" |
| i, j, k | the letter names |
| θ | "theta" |
| Cauchy–Schwarz | "KOH-shee SHVARTS" |
| icosahedron | "eye-koh-suh-HEE-drun" |
| parallelepiped | "par-uh-lel-uh-PIE-ped" |
| orthonormal | "or-tho-NOR-mal" |
| bilinear | "by-LIN-ee-er" |
| antisymmetric | "AN-tee-sih-MET-rik" |

**Narration rules:**
- Never read a long formula symbol by symbol; describe its shape ("three little two by two determinants").
- Write numbers as they should be spoken ("minus one third", "twenty-four fifths").
- Read vectors as their entries with a comma pause: "two, four".
- Never say "the book", "the chapter", "the authors", "problem 1.x", "exercise", "theorem", "equation", "figure", "section", or "part two" across parts.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.
- The pause cue varies: "Pause the video and try it." the first time in each part, then "Your turn." or "Try it."

## Appendix C: Build plan
```
pause-and-plot/
  OUTLINE.md
  part1/  part2/  part3/  # one folder per part, each with:
    storyboard/           #   frames.js + draw.js
    narration/main/       #   one FNN.txt per frame, {cue} markers, <gap 4> after each question
    deck/                 #   scenes/fNN.js, lib/player.js, generated index.html
  tools/                  # shared: tts.mjs (with <gap N> splicing), build-index.mjs, check-tags.mjs, ch1calc_check.py
```
- **Reuse:**
  - From *Pause and Type*: the frame template (question card, shrink to strip, green answer box, takeaway banner), the countdown ring, `<gap N>` splicing, the `A.countdown` verb, and the generated Q/W scene files (only custom frames are hand-written).
  - From *Arrows and Angles*: the colour code and the motifs. That outline's vector draw kit isn't built yet. If it is built first, share it. If not, this series builds it, and the explainer reuses it.
- **Draw-kit pieces:**
  - a coordinate grid with arrows, points, parallelograms, angle arcs and right-angle marks
  - a light oblique 3-D projection (Part 2 P15, P17; Part 3 P5, P20)
  - number-cell rows and the Staircase
  - the one-slot and two-slot Linear Machine, with the Swap Test
  - the Coefficient Grid
  - the Signed Box (2-D and 3-D)
  - Inversion Arcs
  - a ruler (Part 1 P1)
- **Frame counts:**
  - Part 1 (39): intro 1 · Toolkit A 1 · problems 1–10 (21) · Toolkit B 1 · problems 11–16 (14) · outro 1
  - Part 2 (42): intro 1 · Toolkit C 1 · problems 1–2 (4) · Toolkit D 1 · problems 3–10 (16) · Toolkit E 1 · problems 11–18 (17) · outro 1
  - Part 3 (50): intro 1 · Toolkit F 1 · problems 1–5 (11) · Toolkit G 1 · problems 6–8 (7) · Toolkit H 1 · problems 9–13 (11) · Toolkit I 1 · problems 14–20 (15) · outro 1
  - Three-frame problems: Part 1 P2, P9, P15; Part 2 P17; Part 3 P3, P6, P13, P20. Every other problem is Q + W.
- **Voice:** Clyde on `eleven_v4` for the final render, `eleven_v3` for test narration. Reuse the existing SFX set (tick, chime).
- **Pacing:** short gaps (player tail `+0.3` s, auto-advance `200` ms, no scene holds, last frame ~1.5 s on the title card).
- **Order of work:** build Part 1 end to end first (storyboard, then deck), then reuse its kit for Parts 2 and 3.

## Appendix D: Open decisions
- **The split.** Three parts (~13, 14, 18 min expected) is the default. Alternatives:
  - one long video (~45 min expected), with the three intros cut to one
  - two parts matching the explainer's two halves: 34 problems (~27 min expected) and 20 problems (~18 min)
  - nine short videos, one per problem set (2 to 10 problems each)
- **Title.** "Pause and Plot" is the working title, a sibling of *Pause and Try* and *Pause and Type*. Part titles: *In the Plane*, *Any Number of Dimensions*, *Volumes and Matrices*. Alternatives for the series: "Your Turn: Vectors", "Pause and Measure".
- **Pause length for proofs.** Proof problems are hard to try in 4 s: Part 2 P18; Part 3 P3 (a), P4, P12, P13. Keep 4 s for consistency, or allow 6 s for these.
- **Routine "verify the rule" problems.** Part 1 P6, P11; Part 2 P1, P3, P7, P11; Part 3 P1, P10 are short and alike. Keep each as a full problem, or run them as a faster "quick check" variant with a 2 s ring.
- **A written solutions doc.** *Pause and Try* had one. This outline's worked answers could become a "Chapter 1 Problem Sets: Odd Problems, Worked" doc before storyboarding.
- **Figure problems.** Part 1 P1 (ruler) and Part 3 P8 (sketch) are about pictures more than calculation. Keep them, as the default, or drop them to save ~2 min.
