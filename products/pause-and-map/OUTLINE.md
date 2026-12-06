# Pause and Map
### Twenty-nine worked problems on functions of several variables
*A worked-problems series for the odd problems (2.1, 2.3, …, 2.57) of all three problem sets in Chapter 2, "Functions", of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017), book pp. 63–102 (PDF pp. 72–111). The worked answers are in this outline. Every computed answer was checked by `tools/ch2calc_check.py` (exact fractions where the answer is exact, random sampling elsewhere; Appendix A). The answers were compared against the book's own key (PDF pp. 434–441).*

An animated reveal.js series with ElevenLabs voiceover. It uses the frame template of *Pause and Plot* (the Chapter 1 problems series) and the look of *Close Enough* (the Chapter 2 explainer).
- **Three parts, split by problem set.** There are 29 problems, and several are multi-step proofs (a stereographic map, a Taylor-remainder derivation, a proof of the Fundamental Theorem of Algebra). One video would run about 40 minutes, so the series has three standalone parts of 11–15 minutes:
  - Part 1: functions of several variables (12 problems)
  - Part 2: continuity (10 problems)
  - Part 3: other coordinate systems (7 problems, ending with the Fundamental Theorem of Algebra)
- **Grouped by idea inside each part.** The source runs one long problem list per section. Each part regroups its problems under two or three short **Toolkit cards**, so a viewer meets one idea at a time (for example, Part 1 does its five level-set problems back to back). The order within a group runs easy to hard.
- **It is standalone.** No part makes a callback to another part or to any other video. Inside one part, a problem may point back to an earlier problem in the same part ("the map from problem nine").
- **It does not point at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "Problem 2.x", "Example 2.x", "Figure 2.x", "Theorem 2.x", "equation (2.3)" or "Section 2.x".
  - Problems are numbered **within each part** on screen (*Problem 7 of 12*). The *[2.x]* tags in this outline are production notes only.
  - When a source problem leans on another problem, an example or a figure, the card shows its content instead: 2.21's stereographic map S is written out on its card, 2.23's G, L₁ and L₂ are written out on its card, 2.9's function is written out, and 2.45's polar-map picture is redrawn.
  - Named results are fine: the Intermediate Value Theorem, the Extreme Value Theorem, Taylor's theorem, Cauchy–Schwarz, the triangle inequality, the Fundamental Theorem of Algebra.
- **The 4-second pause.** Every problem is read out, then **4 s of real silence** with a countdown ring, so the viewer can pause the video and try it. The answer starts only after the ring runs out.
- **Short pauses between frames:** about 0.6 s of air after each frame's narration.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~38 min in all. *Pause and Plot* ran about 23 s per frame; these problems are wordier, so ~26 s per frame: Part 1 ~15 min (34 frames), Part 2 ~12 min (28 frames), Part 3 ~11 min (24 frames). |
| **Assumed audience** | Viewers who have just met the chapter's ideas: functions from ℝⁿ to ℝᵐ, matrices of linear maps, level sets, ε–δ continuity, open/closed/bounded sets, uniform continuity, polar, cylindrical and spherical coordinates. The Toolkit cards recap them but do not teach them from scratch. |
| **Promise** | Every odd problem, each in the same order: the question, four seconds for you to try, the worked answer, and one line on why it works. |

### 0.1 The three parts

| Part | Title (working) | Toolkit cards | Problems | Frames | Estimate |
|---|---|---|---|---|---|
| 1 | *Level Sets and Linear Maps* | A Linear functions and matrices · B Level sets · C Maps and approximations | 12 | 34 | ~15 min |
| 2 | *Tolerance and Precision* | D Continuity · E Sets and extremes · F Uniform continuity | 10 | 28 | ~12 min |
| 3 | *Round Coordinates* | G Polar coordinates · H Cylindrical and spherical · I Complex numbers as points | 7 | 24 | ~11 min |

Each part is built the same way:
1. **Intro** (1 frame): the title card and the four-step strip.
2. **For each group:** one **Toolkit card** frame, then that group's problems.
3. **Outro** (1 frame).

### 0.2 All 29 problems

**Part 1: Level Sets and Linear Maps**
| # | Source | Card | Short title |
|---|---|---|---|
| 1 | 2.1 | A | Seven functions as matrices |
| 2 | 2.5 | A | A plane as a level set |
| 3 | 2.15 | A | The output is a combination of columns |
| 4 | 2.3 | B | A function that switches off |
| 5 | 2.11 | B | Three rings of level sets |
| 6 | 2.13 | B | Spheres and planes |
| 7 | 2.17 | B | Two vector fields, measured |
| 8 | 2.9 | B | Lines through a missing point |
| 9 | 2.19 | C | Running out along radii |
| 10 | 2.21 | C | Turn the sphere, move the plane |
| 11 | 2.7 | C | The error is the square of the step |
| 12 | 2.23 | C | Where the gravity approximations come from |

**Part 2: Tolerance and Precision**
| # | Source | Card | Short title |
|---|---|---|---|
| 1 | 2.27 | D | Fill in the tolerances |
| 2 | 2.25 | D | Sums and products by composition |
| 3 | 2.31 | D | Built from continuous pieces |
| 4 | 2.35 | E | An open cylinder |
| 5 | 2.37 | E | Inside the triangle, barely |
| 6 | 2.33 | E | The highest point of a tilted disk |
| 7 | 2.29 | E | True or false on the disk |
| 8 | 2.39 | F | One δ for every point |
| 9 | 2.41 | F | Dot products are continuous |
| 10 | 2.43 | F | 1/‖X‖ away from the origin |

**Part 3: Round Coordinates**
| # | Source | Card | Short title |
|---|---|---|---|
| 1 | 2.45 | G | The upper half-plane, unrolled |
| 2 | 2.47 | G | A disk and a quadrant in polar |
| 3 | 2.49 | G | An ellipse in disguise |
| 4 | 2.51 | H | Match the formulas to the shapes |
| 5 | 2.57 | H | The dot product on a sphere |
| 6 | 2.53 | H | Shapes of orbitals |
| 7 | 2.55 | I | Every polynomial has a root |

The cards are lettered A–I in this outline only. On screen a Toolkit card is titled by topic ("Level sets"), never by section number.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards, a faint coordinate grid. Numbers and formulas are set in JetBrains Mono. Never write "½" in mono: write "1/2". Use ⇒ ⇐ ⇔, never ⟹ ⟸ ⟺ (they break the ‖ glyphs in JetBrains Mono).
- **Colour code (the one from *Close Enough*):**
  - ⬜ **Paper white/grey:** plain numbers, coordinates, axes, the grid
  - 🟦 **Blue:** inputs: points of the domain, the domain itself, the δ ball
  - 🟧 **Amber:** outputs: values, graphs, the ε band; level values c and parameters t. Amber is also the countdown ring.
  - 🟪 **Lilac:** functions (the "machines"), matrices, and maps between coordinate systems
  - 🩵 **Teal:** measurement: norms, distances, radii, angles
  - 🟥 **Red:** failure: a missing point, an empty level set, an escape to infinity, a contradiction
  - 🟩 **Green:** the final answer box, ✓, the takeaway banner
- **Motion rules:**
  - One step of working per beat. Each line appears only when the VO reaches it.
  - A step's reason sits in small grey text to the right of its line.
  - Never more than ~6 lines of working on screen at once.
  - 3-D surfaces and solids are light wireframes in a fixed oblique view (the kit's `iso()`), never shaded renders. Past three dimensions, show the list of numbers, never a fake picture.

### The frame template (every problem uses it)
Each problem takes 2 to 5 frames.

1. **Question frame (Q).**
   - The top-left tag reads *Problem k of N*. The question card slides in. Any picture the problem needs is drawn on the card.
   - The VO reads the question in plain words, then a short cue: "Pause the video and try it." the first time in each part, then "Your turn." or "Try it."
   - A `<gap 4>` follows: the **amber countdown ring** counts **4, 3, 2, 1**, with a soft *tick* on each number. Only the ring moves. When the ring empties it closes with a small *chime*, and the frame ends.
2. **Work frame(s) (W).** The question card shrinks to a strip along the top, the working builds line by line below it, and the final answer lands in a **green box**. A problem with parts labels each part's answer (a), (b), ….
3. **Takeaway beat (T).** This closes the last work frame: one sentence in a banner along the bottom, read by the VO.

### The Toolkit card (two or three per part)
- A slate card titled by topic builds row by row. Each row is one fact with a one-line example. There are never more than five rows.
- The VO reads it in about 20–30 s.
- It then shrinks to the top-right corner and stays there for its group. When a step uses a row, that row glows amber.

### Recurring motifs (from *Close Enough*, simplified)
1. **The Machine.** A lilac box with n input slots and m output spouts. A matrix's rows are the machine's output lines. *(Part 1: P1–P3.)*
2. **Floor and Surface.** Level sets drawn on the floor as amber curves, then lifted to height c on a wireframe graph. *(Part 1: P4–P6, P8; Part 2: P6.)*
3. **The Nested Shells.** Level sets in ℝ³ as nested teal spheres, with their radii labelled. *(Part 1: P6, P7; Part 3: P6.)*
4. **Tolerance and Precision.** A blue δ ball around an input and an amber ε band around its output. Uniform continuity is the same δ ball slid around the whole domain without growing or shrinking. *(Part 2 throughout.)*
5. **The Coordinate Map.** A rectangle in the (r, θ) plane on the left, a lilac arrow, and its image in the (x, y) plane on the right. *(Part 1: P9; Part 3: P1–P3.)*
6. **The Landscape.** For the last proof, |p(z)| drawn as a wireframe height over the plane: high far out, with a lowest point that turns out to touch zero. *(Part 3: P7.)*

---

# PART 1: Level Sets and Linear Maps

## 1.S0. Intro (~25 s)
- The title card *Pause and Map: Level Sets and Linear Maps* fades in, then the four-step strip: **Question → 4 s → Answer → In plain words**. The ring does one quick 4-3-2-1 count.
  - VO: "Twelve problems on functions of several variables: matrices, level sets, and maps. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together."

## 1.A. Toolkit: linear functions and matrices (~25 s)
- Card rows:
  1. **Linear:** `L(aU) = aL(U)` and `L(U + V) = L(U) + L(V)`.
  2. **To ℝ:** every linear `ℓ : ℝⁿ → ℝ` is `ℓ(X) = C · X` for one vector C.
  3. **To ℝᵐ:** every linear `L : ℝⁿ → ℝᵐ` is `L(X) = CX`, with C an m × n matrix. Row k of C holds the coefficients of output k.
  4. **Standard vectors:** `Eⱼ = (0, …, 1, …, 0)`, a 1 in place j. `X = x₁E₁ + ⋯ + xₙEₙ`.
  - VO: "Here's the first toolkit. A linear function respects scaling and adding. One with a single output is a dot product with a fixed vector C. One with m outputs is a matrix times X, and row k of the matrix holds the coefficients of output k. And every X is built from the standard vectors E one to E n."

## Problem 1. Seven functions as matrices (~2 min) *[2.1]*

**1.P1.Q**
- Card: *Write each linear function as `f(X) = C · X` or `F(X) = CX`.*
  - (a) `f(x₁, x₂) = x₁ + 2x₂`  (b) `f(x₁, x₂, x₃) = x₁ + 2x₂`
  - (c) `F(x₁, x₂) = (x₁, x₁ + 2x₂)`  (d) `F(x₁, x₂, x₃) = (x₁, x₁ + 2x₂)`
  - (e) `F(x₁, …, x₄) = (x₄ − x₂, x₃ − x₁, x₂ + 5x₁, x₁ + x₂ + x₃ + x₄)`
  - (f) `F(x₁, x₂) = (x₁, 5x₁, −x₂, −2x₁, x₂)`  (g) the same five outputs, but `F(x₁, …, x₅)`
  - VO: "Problem one. Here are seven linear functions. Write each one as a dot product with a vector C, or as a matrix C times X. Watch how many inputs each one takes. Pause the video and try it." `<gap 4>`

**1.P1.W1: (a)–(d)**
- The Machine: each output line reads its coefficients off into a row.
- (a) **C = (1, 2)**. (b) **C = (1, 2, 0)**: x₃ is an input that's never used, so its coefficient is 0.
- (c) **C = [1 0; 1 2]** (2 × 2). (d) **C = [1 0 0; 1 2 0]** (2 × 3).
  - VO: "Read off coefficients. In a, C is one, two. In b there's a third input that never appears, so its coefficient is zero: C is one, two, zero. In c each output gives a row: one, zero, then one, two. And d is the same with a zero column for x three."

**1.P1.W2: (e)–(g)**
- (e) A 4 × 4 matrix, row by row, each output's coefficients in the order x₁, x₂, x₃, x₄: **[0 −1 0 1; −1 0 1 0; 5 1 0 0; 1 1 1 1]**. A grey note: "x₂ + 5x₁" is written x₁-first in the row: 5, 1, 0, 0.
- (f) Five outputs, two inputs: a 5 × 2 matrix **[1 0; 5 0; 0 −1; −2 0; 0 1]**.
- (g) Five inputs: the same five rows, padded with three zero columns: **5 × 5**.
  - VO: "For e, put each output's coefficients in input order. The third output, x two plus five x one, becomes five, one, zero, zero. f has five outputs and two inputs, so its matrix is five by two. And g takes five inputs but uses only two, so it's the same matrix with three columns of zeros."
- **T:** *One row per output, one column per input; an input that's never used gets a column of zeros.*

## Problem 2. A plane as a level set (~45 s) *[2.5]*

**1.P2.Q**
- Card: *The plane `z = 2x + 3y` in ℝ³ is the 0 level set of a linear function ℓ from ℝ³ to ℝ. Find ℓ.* A small wireframe of the tilted plane.
  - VO: "Problem two. The plane z equals two x plus three y is the zero level set of some linear function from R three to R. Find one. Your turn." `<gap 4>`

**1.P2.W**
- Move everything to one side: `2x + 3y − z = 0`.
- Green box: **ℓ(x, y, z) = 2x + 3y − z**, that is `ℓ(X) = (2, 3, −1) · X`.
- A teal arrow C = (2, 3, −1) stands perpendicular to the plane. Grey: any nonzero multiple of ℓ works too.
  - VO: "Bring z across: two x plus three y minus z equals zero. So ell is two x plus three y minus z, a dot product with two, three, minus one. Any nonzero multiple works as well. That vector C sticks straight out of the plane."
- **T:** *A plane through the origin is where some dot product C · X is zero.*

## Problem 3. The output is a combination of columns (~50 s) *[2.15]*

**1.P3.Q**
- Card: *L is linear from ℝⁿ to ℝᵐ, with matrix columns V₁, …, Vₙ. Show that `L(X) = x₁V₁ + ⋯ + xₙVₙ`.*
  - VO: "Problem three. Show that a linear function's output is a combination of the columns of its matrix, with the entries of X as the coefficients. Try it." `<gap 4>`

**1.P3.W**
- Write `X = x₁E₁ + ⋯ + xₙEₙ`. Linearity: `L(X) = x₁L(E₁) + ⋯ + xₙL(Eₙ)`.
- `L(Eⱼ) = CEⱼ` picks out column j of C, which is Vⱼ. Green box: **L(X) = x₁V₁ + ⋯ + xₙVₙ**.
- A 3 × 2 example: `[1 2; 0 1; 3 0][4; 5] = 4(1, 0, 3) + 5(2, 1, 0) = (14, 5, 12)` ✓ (row by row gives the same).
  - VO: "Write X with the standard vectors, and use linearity: L of X is x one times L of E one, plus and so on. And the matrix times E j is just column j. So the output is the columns, weighted by the entries of X. A quick example: four of the first column plus five of the second gives fourteen, five, twelve, the same as row by row."
- **T:** *A matrix times X is the columns, mixed in the amounts given by X.*

## 1.B. Toolkit: level sets (~25 s)
- Card rows:
  1. **Level set:** the c level set of f is every X in the domain with `f(X) = c`. It can be empty.
  2. **Domain:** if none is given, it's every X where the formula makes sense.
  3. **Distance from the origin:** `‖X‖ = r > 0` is two points ±r on a line, a circle in ℝ², a sphere in ℝ³, a sphere in ℝⁿ.
  4. **Picture:** for f from ℝ² to ℝ, draw level sets on the floor, then lift each one to height c to sketch the graph.
  - VO: "The second toolkit. The c level set of f is every point where f equals c, and it can be empty. If no domain is given, it's wherever the formula makes sense. Points at a fixed distance from the origin make a circle in the plane, a sphere in space, and just two points on a line. And level sets drawn on the floor, then lifted to height c, sketch the graph."

## Problem 4. A function that switches off (~1 min) *[2.3]*

**1.P4.Q**
- Card: *`f(X) = ‖X‖²` when `‖X‖ < 1`, and `f(X) = 0` when `‖X‖ ≥ 1`. Describe the level sets of f when the domain is (a) ℝ, (b) ℝ³, (c) ℝ⁵.* A small graph over the line: a parabola cup from −1 to 1, flat zero outside.
  - VO: "Problem four. f is the length of X squared inside the unit ball, and zero outside it. Describe its level sets when X is a number, a point in R three, and a point in R five. Your turn." `<gap 4>`

**1.P4.W**
- Inside the ball, f takes values from 0 up to, but not including, 1.
- `c = 0`: **the origin, together with everything at distance ≥ 1** (a blue dot plus the shaded outside).
- `0 < c < 1`: `‖X‖ = √c`. (a) **the two points ±√c**; (b) **the sphere of radius √c**; (c) **the sphere of radius √c in ℝ⁵**.
- **Every other c is empty**, including c = 1 (a red ✗): f is 1 only at distance 1, where it has already switched off.
  - VO: "Inside the ball, f runs from zero up to just below one. The zero level set is the origin plus everything at distance one or more. For c between zero and one, the level set is all X at distance root c: two points on the line, a sphere in R three, and a sphere in R five. Every other c, even c equals one, gives the empty set."
- **T:** *The same formula gives points, spheres, or higher spheres; only the dimension changes.*

## Problem 5. Three rings of level sets (~50 s) *[2.11]*

**1.P5.Q**
- Card: *Describe the level sets c = 0, 1, 2 of (a) `x² + y²` (b) `√(x² + y²)` (c) `1/(x² + y²)`. Which one is empty?*
  - VO: "Problem five. Three functions on the plane, and the level sets zero, one and two of each. One of them is empty. Which? Try it." `<gap 4>`

**1.P5.W**
- Three small floor plots side by side, amber rings labelled.
- (a) **the origin; the unit circle; the circle of radius √2**.
- (b) **the origin; the unit circle; the circle of radius 2**.
- (c) **empty (red ✗); the unit circle; the circle of radius 1/√2**. `1/(x² + y²)` is never 0.
  - VO: "For x squared plus y squared, the level sets are the origin, the unit circle, and the circle of radius root two. For the square root, the radii are just c: the origin, then one, then two. For one over x squared plus y squared, c equals zero is empty, because a fraction with a one on top is never zero. Then the unit circle, and the circle of radius one over root two."
- **T:** *All three are circles about the origin; the formula only decides which radius goes with which c.*

## Problem 6. Spheres and planes (~1.25 min) *[2.13]*

**1.P6.Q**
- Card: *In ℝ³, describe the level sets c = 1/2, 1, 2 of (a) `‖X‖²` (b) `‖X‖` (c) `1/‖X‖²` (d) `U · X`, with U a unit vector.* Hint, as given: *write X as a vector parallel to U plus a vector orthogonal to U.*
  - VO: "Problem six. Now in space: the level sets one half, one and two of four functions. The last is U dot X, for a unit vector U. Hint: split X into a piece along U and a piece perpendicular to it. Your turn." `<gap 4>`

**1.P6.W1: (a)–(c)**
- Nested Shells. (a) **spheres of radius 1/√2, 1, √2**. (b) **spheres of radius 1/2, 1, 2**. (c) **spheres of radius √2, 1, 1/√2**: larger c, smaller sphere.
  - VO: "The first three are spheres about the origin. Length squared equals c gives radius root c. Length equals c gives radius c. And one over length squared equals c gives radius one over root c, so the spheres shrink as c grows."

**1.P6.W2: (d)**
- `X = aU + V`, with V ⟂ U. Then `U · X = a U · U + U · V = a`.
- So `U · X = c` means `X = cU + V`, V any vector perpendicular to U.
- Green box: **the plane through cU, perpendicular to U**. Three parallel planes at distances 1/2, 1, 2 along U.
  - VO: "Split X into a times U plus a perpendicular V. Then U dot X is just a. So the level set c is every point c U plus something perpendicular to U. That's the plane through c U, at right angles to U. For one half, one and two, three parallel planes."
- **T:** *Functions of distance have spheres for level sets; a dot product has parallel planes.*

## Problem 7. Two vector fields, measured (~50 s) *[2.17]*

**1.P7.Q**
- Card: *For X ≠ 0 in ℝⁿ, let `F(X) = X/‖X‖` and `G(X) = −X/‖X‖³`, with `f = ‖F‖`, `g = ‖G‖`. Describe the level sets f = 1, g = 1, g = 2, g = 4. Is f ever 2?* A small arrow sketch of each field.
  - VO: "Problem seven. F of X is X over its length, and G is minus X over length cubed. Let f and g be their lengths. Describe the level sets f equals one, and g equals one, two and four. Is f ever two? Try it." `<gap 4>`

**1.P7.W**
- `f(X) = ‖X‖/‖X‖ = 1` everywhere. `g(X) = ‖X‖/‖X‖³ = 1/‖X‖²`.
- f = 1: **all of ℝⁿ except the origin**. f = 2: **nowhere** (red ✗).
- g = 1, 2, 4: **spheres of radius 1, 1/√2, 1/2**.
  - VO: "F is X divided by its own length, so it always has length one: the level set f equals one is everything but the origin, and f is never two. G has length one over the length of X squared. So g equals one, two and four are spheres of radius one, one over root two, and one half."
- **T:** *F only points; G points and weakens with the square of the distance.*

## Problem 8. Lines through a missing point (~1.25 min) *[2.9]*

**1.P8.Q**
- Card: *`f(x, y) = (x² − y²)/(x² + y²)`, (x, y) ≠ (0, 0). Find each level set f = c among the points with y ≠ 0.* Hint: divide top and bottom by y².
  - VO: "Problem eight. f is x squared minus y squared, over x squared plus y squared. Find its level sets, looking only at points where y isn't zero. Divide top and bottom by y squared. Your turn." `<gap 4>`

**1.P8.W**
- With `m = x/y`: `(m² − 1)/(m² + 1) = c`, so `m²(1 − c) = 1 + c`.
- c ≠ 1: `m² = (1 + c)/(1 − c)`, which needs `−1 ≤ c < 1`.
- Green box: **x = ±√((1 + c)/(1 − c)) y**: two lines through the origin, origin removed. c = 0 gives x = ±y; c = 1/2 gives x = ±√3 y; c = −1 gives the y-axis.
- **c = 1: no points with y ≠ 0** (it's the x-axis); **|c| > 1: empty**.
- Floor plot: a fan of amber lines through a red hollow origin.
  - VO: "Write m for x over y. Then m squared minus one over m squared plus one is c, so m squared is one plus c over one minus c. That's never negative only when c is between minus one and one. So each level set is a pair of lines through the origin, with the origin taken out. c equals zero gives x equals plus or minus y. c equals minus one gives the y axis. c equals one would be the x axis, which we excluded, and anything beyond one is empty."
- **T:** *Every value between −1 and 1 is taken on lines that run right up to the origin.*

## 1.C. Toolkit: maps and approximations (~30 s)
- Card rows:
  1. **Maps:** F from ℝⁿ to ℝᵐ sends a set to its **image**. The composite `F ∘ G(X) = F(G(X))`.
  2. **Unit circle and sphere:** `(cos θ, sin θ)` is the point at angle θ; the unit sphere is `‖X‖ = 1`.
  3. **The square of a sum:** `‖A + U‖² = ‖A‖² + 2A · U + ‖U‖²`.
  4. **Taylor's theorem (one variable):** `h(u) = h(0) + h′(θ₁)u`, and `h(u) = h(0) + h′(0)u + h″(θ₂)u²/2`, for some θ₁, θ₂ between 0 and u.
  - VO: "The last toolkit. A function sends a set to its image, and composites apply one function after another. The point at angle theta on the unit circle is cos theta, sin theta. The length of a sum squared expands like a square. And Taylor's theorem in one variable stops at the first or second derivative, evaluated somewhere between zero and u."

## Problem 9. Running out along radii (~45 s) *[2.19]*

**1.P9.Q**
- Card: *F(t, θ) is a function from ℝ² to ℝ² such that, for each fixed θ, as t goes from 0 to 1, F(t, θ) runs along the radius of the unit circle from (0, 0) to (cos θ, sin θ). (a) Write a rule for F. (b) What is the image of the rectangle `0 ≤ t ≤ 1, |θ| ≤ 1`?*
  - VO: "Problem nine. For each fixed theta, as t runs from zero to one, F of t and theta runs out along the radius from the origin to the point at angle theta on the unit circle. Write a rule for F, and find the image of the rectangle t from zero to one, theta from minus one to one. Try it." `<gap 4>`

**1.P9.W**
- (a) Scale the endpoint by t: green box **F(t, θ) = (t cos θ, t sin θ)**.
- (b) Coordinate Map: the blue rectangle on the left, its image on the right: **the sector of the unit disk between angles −1 and 1 radian** (about ±57°), a slice 2 radians wide, tip at the origin. The whole left edge t = 0 lands on the origin.
  - VO: "Go a fraction t of the way to cos theta, sin theta: F is t cos theta, t sin theta. Each vertical line of the rectangle sweeps a radius, and theta from minus one to one sweeps the radii between those angles. The image is a slice of the unit disk two radians wide. And the whole edge t equals zero collapses to the origin."
- **T:** *This is the polar map: t is the distance out, θ is the angle.*

## Problem 10. Turn the sphere, move the plane (~2 min) *[2.21]*

**1.P10.Q**
- Card: *Stereographic projection S sends the plane onto the unit sphere minus the North Pole N = (0, 0, 1): `S(x, y) = (2x, 2y, x² + y² − 1)/(1 + x² + y²)`, with inverse `S⁻¹(s₁, s₂, s₃) = (s₁, s₂)/(1 − s₃)`. Show that `L(x, y, z) = (x, z, −y)` maps the unit sphere to itself, conclude that `S⁻¹ ∘ L ∘ S` maps the plane to itself, and find where the right half-plane x > 0 goes.* The picture redrawn: sphere, plane, P → S(P) → L(S(P)) → back to the plane.
  - VO: "Problem ten. Stereographic projection S wraps the plane onto the unit sphere, everything except the north pole, and S inverse unwraps it. L sends x, y, z to x, z, minus y. Show that L keeps the sphere on itself, so that S inverse after L after S is a map of the plane. Then: where does the right half-plane go? Your turn." `<gap 4>`

**1.P10.W1: L turns the sphere**
- `‖L(x, y, z)‖² = x² + z² + y² = 1` on the unit sphere ✓. L is a quarter turn about the x-axis.
- So S(P) on the sphere → L(S(P)) still on the sphere → S⁻¹ brings it back to the plane, whenever L(S(P)) isn't the North Pole. (Only one point of the plane, (0, −1), goes to N; a grey note.)
  - VO: "The length of L of X squared is x squared plus z squared plus y squared, the same as before. So L turns the sphere onto itself, a quarter turn about the x axis. Wrap a point onto the sphere, turn it, unwrap it, and you're back in the plane."

**1.P10.W2: the right half-plane**
- Follow the first coordinate: S gives `2x/(1 + x² + y²)`, sign of x. L keeps the first coordinate. S⁻¹ divides by `1 − s₃ > 0`. Each step keeps its sign.
- Green box: **the right half-plane goes onto itself.** (The same reasoning backwards shows every point of it is reached.)
- A grey check line, the full formula: `S⁻¹LS(x, y) = (2x, x² + y² − 1)/(x² + (y + 1)²)`.
- A coloured aside: the **upper half-plane** goes onto the **unit disk**.
  - VO: "Follow just the first coordinate. S makes it two x over something positive, so it has the sign of x. L leaves it alone. And S inverse divides by one minus s three, which is positive. So the sign of x survives all three steps: the right half-plane goes onto itself. Not every region stays put, though. Work out the whole formula, and the upper half-plane lands on the unit disk."
- **T:** *Turning the sphere moves the plane in a way that's hard to guess from the plane alone.*

## Problem 11. The error is the square of the step (~50 s) *[2.7]*

**1.P11.Q**
- Card: *`f(X) = ‖X‖²` on ℝ⁴. For A in ℝ⁴ let `g(X) = ‖A‖² + 2A · (X − A)`. (a) With `U = X − A`, show `f(X) − g(X) = ‖U‖²`. (b) Show the difference is at most 10⁻⁴ when `‖X − A‖ < 10⁻²`.*
  - VO: "Problem eleven. f is the length of X squared, in R four. g is length of A squared plus two A dot X minus A. Show that f minus g is exactly the length of U squared, where U is X minus A, and that it's below ten to the minus four when X is within a hundredth of A. Try it." `<gap 4>`

**1.P11.W**
- (a) `f(X) = ‖A + U‖² = ‖A‖² + 2A · U + ‖U‖² = g(X) + ‖U‖²`. Green box **f − g = ‖U‖²**.
- (b) `‖U‖ < 10⁻²` ⇒ `‖U‖² < 10⁻⁴`. Green box ✓.
- A one-variable picture: the parabola and its tangent line at a; the gap between them is `(x − a)²`.
  - VO: "X is A plus U, so f of X expands as length of A squared, plus two A dot U, plus length of U squared. The first two terms are exactly g. So the difference is the length of U squared. If U is shorter than a hundredth, its square is under ten to the minus four."
- **T:** *g is the linear approximation; its error shrinks like the square of the step.*

## Problem 12. Where the gravity approximations come from (~3 min) *[2.23]*

**1.P12.Q**
- Card: the setup written out. *Gravity from a mass at the origin points along `G(X) = X/‖X‖³`. Near a point A ≠ 0, with X = A + U, two approximations are `G(A) + L₁(U)` and `G(A) + L₂(U)`, where `L₁(U) = U/‖A‖³` and `L₂(U) = U/‖A‖³ − 3(A · U)A/‖A‖⁵`.* Then:
  - (a) For a > 0 and a² + u > 0, use Taylor's theorem to show `(a² + u)^(−3/2) = a⁻³ − (3/2)(a² + θ₁)^(−5/2)u = a⁻³ − (3/2)a⁻⁵u + (15/8)(a² + θ₂)^(−7/2)u²` for some θ₁, θ₂ between 0 and u.
  - (b) Conclude two formulas for `G(A + U)`.
  - (c) Sort them into `G(A) + L₁(U) + (large)` and `G(A) + L₂(U) + (small)`, where large is of order ‖U‖ and small of order ‖U‖².
  - VO: "Problem twelve, the longest. Gravity points along G of X, X over length cubed. Near a point A there are two linear approximations, L one and L two. Use Taylor's theorem on a squared plus u, to the minus three halves. Then turn that into two formulas for G of A plus U, and sort the terms to see why L two is the better one. Your turn." `<gap 4>`

**1.P12.W1: (a) Taylor in one variable**
- `h(u) = (a² + u)^(−3/2)`. `h(0) = a⁻³`. `h′(u) = −(3/2)(a² + u)^(−5/2)`. `h″(u) = (15/4)(a² + u)^(−7/2)`.
- First form: `h(u) = h(0) + h′(θ₁)u`. Second form: `h(u) = h(0) + h′(0)u + h″(θ₂)u²/2`, and `(15/4)/2 = 15/8`. Green box ✓ both.
  - VO: "Call the function h of u. At zero it's a to the minus three. Its derivative brings down minus three halves, and the second derivative fifteen quarters. Taylor with the first derivative at theta one gives the first formula. Taylor with the second derivative at theta two gives the second, and half of fifteen quarters is fifteen eighths."

**1.P12.W2: (b) put in the vectors**
- `‖A + U‖² = ‖A‖² + 2A · U + ‖U‖²`. So with `a = ‖A‖` and `u = 2A · U + ‖U‖²`: `G(A + U) = (A + U) h(u)`.
- Two formulas: `G(A + U) = [‖A‖⁻³ − (3/2)(‖A‖² + θ₁)^(−5/2) u] (A + U)` and `= [‖A‖⁻³ − (3/2)‖A‖⁻⁵u + (15/8)(‖A‖² + θ₂)^(−7/2) u²] (A + U)`.
  - VO: "The length of A plus U, squared, is a squared plus u, if u is two A dot U plus length of U squared. So G of A plus U is A plus U, times h of u. Put in the two Taylor forms, and you get two formulas."

**1.P12.W3: (c) sort the terms**
- First formula: `‖A‖⁻³(A + U) = G(A) + L₁(U)`; the rest has a factor u, and `|u| ≤ (2‖A‖ + ‖U‖)‖U‖`: **large, of order ‖U‖**.
- Second formula: expand `−(3/2)‖A‖⁻⁵(2A · U)A = −3(A · U)A/‖A‖⁵`, which completes **L₂(U)**. Every leftover term has `‖U‖²`, `(A · U)U`, or `u²` in it: **small, of order ‖U‖²**.
- Number check (A = (1, 0, 0), U = (1/10, 0, 0)): relative errors ≈ 0.33 with L₁ and ≈ 0.03 with L₂. At U = (1/100, 0, 0): 0.03 and 0.0003.
  - VO: "In the first formula, a to the minus three times A plus U is G of A plus L one, and everything else carries a factor u, which is about as big as U. In the second, the term with two A dot U, times A, is exactly the missing piece of L two. Every term left over has U appearing twice. So L one's error is like the step; L two's is like the step squared. Shrink the step ten times, and L two's error drops a hundred times."
- **T:** *Keep one more Taylor term, and the error falls from the size of the step to its square.*

## 1.S1. Outro (~20 s)
- The twelve green answer boxes shrink into a 3 × 4 grid of ticks.
  - VO: "That's all twelve. If one tripped you up, go back to its four seconds and try it again before you watch the answer."
- Final card: the title, with the countdown ring as its logo.

---

# PART 2: Tolerance and Precision

## 2.S0. Intro (~25 s)
- Title card *Pause and Map: Tolerance and Precision*, the strip, the demo count.
  - VO: "Ten problems on continuity: tolerances, precisions, and the sets they live on. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together."

## 2.D. Toolkit: continuity (~30 s)
- Card rows:
  1. **Continuous at X:** for every tolerance ε > 0 there is a precision δ > 0 with `‖Y − X‖ < δ ⇒ ‖F(Y) − F(X)‖ < ε`.
  2. **One component at a time:** F = (f₁, …, fₘ) is continuous exactly when every fⱼ is.
  3. **Building blocks:** linear functions, polynomials, sin, cos, eˣ are continuous; so are sums, products, quotients (where the bottom isn't 0) and composites of continuous functions.
  4. **Each coordinate is at most the distance:** `|x − a| ≤ ‖(x, y) − (a, b)‖`.
  - VO: "First toolkit. F is continuous at X if, for every tolerance epsilon on the output, there's a precision delta on the input that keeps the output within epsilon. A vector function is continuous exactly when each component is. The usual functions are continuous, and so are sums, products, quotients and composites of them. And each coordinate's change is at most the distance moved."

## Problem 1. Fill in the tolerances (~1.25 min) *[2.27]*

**2.P1.Q**
- Card: *The slope of `cos(cx)` stays between −c and c. Fill in the missing numbers.*
  - (a) if `|x − a| < (?)` then `|cos 2x − cos 2a| < ε`
  - (b) if `|y − b| < δ` then `|cos 3y − cos 3b| < (?)`
  - (c) if `‖(x, y) − (a, b)‖ < (?)` then `|cos 2x cos 3y − cos 2a cos 3b| < ε`
  - VO: "Problem one. The slope of cos of c x is never steeper than c. Use that to fill in the three missing numbers. Pause the video and try it." `<gap 4>`

**2.P1.W1: (a) and (b)**
- Slope at most c ⇒ `|cos(cx) − cos(ca)| ≤ c|x − a|`.
- (a) `2|x − a| < ε` when **|x − a| < ε/2**. (b) `3|y − b| < 3δ`: **3δ**.
  - VO: "A slope of at most c means the change in cos c x is at most c times the change in x. So for a, half of epsilon is enough. For b, the change is less than three delta."

**2.P1.W2: (c)**
- Add and subtract `cos 2a cos 3y`: `|cos 2x − cos 2a||cos 3y| + |cos 2a||cos 3y − cos 3b|`.
- Cosines are at most 1, and each coordinate moves at most the distance m: `< 2m + 3m = 5m`. Green box: **m = ε/5**.
  - VO: "Add and subtract cos two a times cos three y, and split with the triangle inequality. The cosine factors are at most one. If the point moves less than m, each coordinate moves less than m, so the total is under two m plus three m: five m. Take m equal to epsilon over five."
- **T:** *Precisions combine: add the slopes, and divide the tolerance by the total.*

## Problem 2. Sums and products by composition (~1.5 min) *[2.25]*

**2.P2.Q**
- Card: *F = (f₁, f₂) is continuous from ℝⁿ to ℝ², and g is continuous from ℝ² to ℝ. Prove: (a) g ∘ F is continuous. (b) g(x, y) = x + y is continuous. (c) Use (a) and (b) to show f₁ + f₂ is continuous. (d) Use (a) and a suitable g to show f₁f₂ is continuous.*
  - VO: "Problem two. Here's another way to get the sum and product rules. Show that a continuous function of a continuous function is continuous. Show that x plus y is continuous. Then use those to get sums, and pick the right g to get products. Your turn." `<gap 4>`

**2.P2.W1: (a) and (b)**
- (a) Two machines in a chain. Given ε: g's continuity at F(A) gives δ; F's continuity at A gives η with `‖B − A‖ < η ⇒ ‖F(B) − F(A)‖ < δ ⇒ |g(F(B)) − g(F(A))| < ε`. Green ✓.
- (b) `|(x + y) − (a + b)| ≤ |x − a| + |y − b| ≤ 2‖(x, y) − (a, b)‖`: take δ = ε/2. ✓ (It's linear, too.)
  - VO: "For a, chain the precisions. g's tolerance epsilon needs its input within delta. F's tolerance delta needs its input within some eta. So eta works for the composite. For b, the change in x plus y is at most twice the distance moved, so delta equals epsilon over two."

**2.P2.W2: (c) and (d)**
- (c) `f₁ + f₂ = g ∘ F` with `g(x, y) = x + y` ✓.
- (d) `f₁f₂ = g ∘ F` with **g(x, y) = xy**. It's continuous: `|xy − ab| ≤ |x||y − b| + |b||x − a| ≤ (|a| + δ)δ + |b|δ`, which goes to 0 with δ. ✓
  - VO: "Now f one plus f two is just g of F, with g the sum. For products, take g of x, y equal to x y. It's continuous: x y minus a b is at most the size of x times the change in y, plus b times the change in x, and both go to zero with delta."
- **T:** *Once composites are continuous, every two-input operation that's continuous carries over.*

## Problem 3. Built from continuous pieces (~45 s) *[2.31]*

**2.P3.Q**
- Card: *f is continuous on ℝ³. Show these are continuous: (a) `10 + x f(x, y, z)` on ℝ³ (b) `f(x, x, y)` on ℝ² (c) `f(x₁x₂, x₂x₃, x₃x₄)` on ℝ⁴.*
  - VO: "Problem three. f is any continuous function on R three. Explain why these three new functions are continuous. Try it." `<gap 4>`

**2.P3.W**
- (a) a constant, plus the product of x and f: **sums and products** ✓.
- (b) `f ∘ H` with `H(x, y) = (x, x, y)`, linear: **a composite** ✓.
- (c) `f ∘ K` with `K = (x₁x₂, x₂x₃, x₃x₄)`, each component a polynomial: **a composite** ✓.
  - VO: "The first is a constant plus x times f: sums and products. The second is f after the linear map x, y to x, x, y. The third is f after a map whose components are products of coordinates, which are polynomials. All continuous."
- **T:** *To show continuity, name the pieces and the way they're put together.*

## 2.E. Toolkit: sets and extremes (~30 s)
- Card rows:
  1. **Open:** every point of the set has a small ball around it inside the set.
  2. **Boundary point:** every ball around it has points in the set and points out. **Closed:** contains all its boundary points. **Bounded:** fits inside some ball.
  3. **Extreme Value Theorem:** a continuous function on a closed, bounded set has a maximum and a minimum there.
  4. **Intermediate Value Theorem:** if any two points of D can be joined by a curve in D, a continuous f on D takes every value between two of its values.
  - VO: "Second toolkit. A set is open if every point has a small ball around it that stays inside. A boundary point has points both in and out of the set in every ball around it. Closed means the set keeps all its boundary points, and bounded means it fits in some ball. On a closed, bounded set, a continuous function has a largest and a smallest value. And on a connected set, it takes every value in between."

## Problem 4. An open cylinder (~45 s) *[2.35]*

**2.P4.Q**
- Card: *Show that the set `x² + y² < 1` in ℝ³ is open.* A wireframe cylinder, dashed edge (not included).
  - VO: "Problem four. In space, the points where x squared plus y squared is less than one. Show that this set is open. Your turn." `<gap 4>`

**2.P4.W**
- No condition on z: it's an infinite solid cylinder around the z-axis, radius 1, without its wall.
- A point at distance r₀ < 1 from the axis: take the ball of radius `1 − r₀`. Any point of that ball moves less than `1 − r₀` toward or away from the axis, so it stays at distance `< r₀ + (1 − r₀) = 1`. Green ✓ **open**.
  - VO: "With no condition on z, this is a solid cylinder around the z axis, without its wall. Take a point at distance r zero from the axis. A ball of radius one minus r zero around it can't move you more than that toward the wall, so you stay inside. Every point has its ball, so the set is open."
- **T:** *Open means there's always a little room left before the edge.*

## Problem 5. Inside the triangle, barely (~1 min) *[2.37]*

**2.P5.Q**
- Card: *T is the triangle `x ≥ 0, y ≥ 0, x + y ≤ 1` in ℝ². (a) Describe its boundary. (b) Show that (0.0001, 0.9998) is an interior point of T.*
  - VO: "Problem five. T is the solid triangle with x and y at least zero and x plus y at most one. Describe its boundary, and show that the point zero point zero zero zero one, zero point nine nine nine eight, is an interior point. Try it." `<gap 4>`

**2.P5.W**
- (a) Green box: **the three edges: x = 0 and y = 0 from 0 to 1, and x + y = 1 between them.**
- (b) Distances from P to the three edge lines: x = 0: **0.0001**; y = 0: **0.9998**; x + y = 1: `(1 − 0.9999)/√2 ≈ 0.0000707`.
- A ball of radius smaller than all three, say **r = 0.00007**, can't cross any edge, so it lies in T. Green ✓ **interior**. (Zoomed inset of the corner.)
  - VO: "The boundary is the three edges of the triangle. For the point, measure its distance to each edge line: one ten-thousandth to the left edge, almost one to the bottom, and to the slanted edge, one ten-thousandth over root two, about seven hundred-thousandths. A ball of radius seven hundred-thousandths stays on the right side of all three lines, so it's inside T."
- **T:** *An interior point only needs a ball, however small.*

## Problem 6. The highest point of a tilted disk (~40 s) *[2.33]*

**2.P6.Q**
- Card: *Sketch the graph of `f(x₁, x₂) = x₂` on `x₁² + x₂² ≤ 2`, and find the maximum value of f.*
  - VO: "Problem six. Sketch the graph of f equals x two, over the disk of radius root two, and find its maximum. Your turn." `<gap 4>`

**2.P6.W**
- Floor and Surface: the graph is a flat, tilted piece of the plane z = x₂ over the disk (an ellipse in space).
- Highest where x₂ is largest on the disk: at the top of the boundary circle, (0, √2). Green box: **max = √2**, at (0, √2). (Grey: min −√2 at (0, −√2).)
  - VO: "The graph is part of the tilted plane z equals x two, cut off above the disk. It's highest where x two is largest, at the top of the boundary circle, the point zero, root two. The maximum is root two."
- **T:** *On a closed disk the maximum exists, and here it sits on the edge.*

## Problem 7. True or false on the disk (~1.25 min) *[2.29]*

**2.P7.Q**
- Card: *f is continuous on the disk `x² + y² ≤ 1`. Its maximum value is 10, `f(1, 0) = 10` and `f(0, 1/4) = −10`. Which are true? (a) f = 0 somewhere in the disk. (b) f has a minimum value on the disk. (c) −10 is the minimum value. (d) If `x² + (y − 1/4)²` is small enough, then `f(x, y) < −9.98`.*
  - VO: "Problem seven. f is continuous on the closed unit disk, with maximum ten at one, zero, and the value minus ten at zero, one quarter. Which of these four statements must be true? Try it." `<gap 4>`

**2.P7.W**
- (a) **True**: along the segment from (1, 0) to (0, 1/4), f goes from 10 to −10, so it passes 0 (Intermediate Value).
- (b) **True**: the closed disk is closed and bounded (Extreme Value).
- (c) **Not necessarily**: an example, `f = 10 − (320/17)((x − 1)² + y²)`, meets every condition but drops to about −65 at (−1, 0). Red ✗.
- (d) **True**: continuity at (0, 1/4) with tolerance ε = 0.02.
  - VO: "a is true: on the segment between the two points, f runs from ten down to minus ten, so it crosses zero. b is true: the closed disk is closed and bounded. c doesn't follow: here's a function that fits every fact but dips to about minus sixty-five on the far side. And d is true: that's continuity at zero, one quarter, with a tolerance of two hundredths."
- **T:** *Continuity guarantees crossings, extremes and nearby values, but not where the minimum is.*

## 2.F. Toolkit: uniform continuity (~25 s)
- Card rows:
  1. **Uniformly continuous on S:** for every ε > 0, one δ > 0 works at every point of S.
  2. **A slope bound is enough:** if `‖F(X) − F(Y)‖ ≤ K‖X − Y‖`, take δ = ε/K.
  3. **Matrix norm:** `‖C‖ = √(sum of the squares of the entries)`, and `‖CX‖ ≤ ‖C‖‖X‖`.
  4. **Two inequalities:** Cauchy–Schwarz `|A · B| ≤ ‖A‖‖B‖`; reverse triangle `|‖X‖ − ‖Y‖| ≤ ‖X − Y‖`.
  - VO: "Last toolkit. Uniformly continuous means one delta works everywhere for a given epsilon. A bound on how fast F can change is enough: delta is epsilon over that bound. A matrix's norm is the square root of the sum of its squared entries, and it bounds how much the matrix can stretch. And two inequalities: Cauchy–Schwarz, and the reverse triangle inequality."

## Problem 8. One δ for every point (~50 s) *[2.39]*

**2.P8.Q**
- Card: *`F(X) = [−1 5; 5 −1] X`. (a) Find c with `‖F(X)‖ ≤ c‖X‖`. (b) Find d with `‖F(X) − F(Y)‖ ≤ d‖X − Y‖`. (c) Is F uniformly continuous?*
  - VO: "Problem eight. F is the matrix minus one, five, five, minus one, times X. Find a number c that bounds how much F stretches, a number d that bounds how fast it changes, and decide whether F is uniformly continuous. Your turn." `<gap 4>`

**2.P8.W**
- (a) `‖C‖ = √(1 + 25 + 25 + 1) = √52 ≈ 7.2`. Green box: **c = √52** (or anything larger). Grey: the smallest c that works is 6, at X = (1, −1).
- (b) `F(X) − F(Y) = F(X − Y)`, so **d = √52**.
- (c) **Yes**: δ = ε/√52 works at every point.
  - VO: "The matrix norm is root of one plus twenty-five plus twenty-five plus one: root fifty-two, about seven point two. That's a valid c. The best possible is actually six, but any c that works is enough. Because F is linear, F of X minus F of Y is F of X minus Y, so the same number works for d. And then delta equals epsilon over root fifty-two works everywhere: F is uniformly continuous."
- **T:** *Every linear function is uniformly continuous: its stretch is bounded once and for all.*

## Problem 9. Dot products are continuous (~1.25 min) *[2.41]*

**2.P9.Q**
- Card: *C, X, Y are in ℝⁿ. Use Cauchy–Schwarz to prove: (a) `f(X) = C · X` is uniformly continuous on ℝⁿ; (b) `g(X, Y) = X · Y` is continuous on ℝ²ⁿ.*
  - VO: "Problem nine. Use Cauchy–Schwarz to prove that dotting with a fixed vector is uniformly continuous, and that the dot product of two moving vectors is continuous. Try it." `<gap 4>`

**2.P9.W1: (a)**
- `|C · X − C · Y| = |C · (X − Y)| ≤ ‖C‖‖X − Y‖`. Green box: **δ = ε/‖C‖** for every X (C = 0: f is constant) ✓.
  - VO: "C dot X minus C dot Y is C dot the difference, and Cauchy–Schwarz bounds that by the length of C times the distance. So delta equals epsilon over the length of C works everywhere."

**2.P9.W2: (b)**
- `X · Y − U · V = X · (Y − V) + (X − U) · V`.
- Within δ of (U, V): `≤ ‖X‖δ + δ‖V‖ ≤ (‖U‖ + δ)δ + δ‖V‖`, which goes to 0 as δ does. Green ✓ **continuous at (U, V)**.
- Grey: the δ depends on ‖U‖ and ‖V‖, so this doesn't give uniform continuity.
  - VO: "For two moving vectors, add and subtract X dot V. Each piece is a dot product with a small difference, so Cauchy–Schwarz bounds it. Near U, V the total is at most length of U plus delta, times delta, plus delta times length of V, which shrinks to zero with delta. Notice the delta we need depends on where we are."
- **T:** *Dotting with a fixed vector is uniformly continuous; dotting two moving vectors is continuous, but its δ depends on where you are.*

## Problem 10. 1/‖X‖ away from the origin (~45 s) *[2.43]*

**2.P10.Q**
- Card: *`f(X) = 1/‖X‖` on the set where `‖X‖ ≥ 2`. Use `1/‖X‖ − 1/‖Y‖ = (‖Y‖ − ‖X‖)/(‖X‖‖Y‖)` to show f is uniformly continuous there.*
  - VO: "Last one, problem ten. f is one over the length of X, but only where the length is at least two. Use this identity to show f is uniformly continuous there. Your turn." `<gap 4>`

**2.P10.W**
- Both lengths are at least 2, so the bottom is at least 4: `|f(X) − f(Y)| ≤ |‖Y‖ − ‖X‖|/4 ≤ ‖X − Y‖/4` (reverse triangle).
- Green box: **δ = 4ε**, at every point ✓.
- Picture: the graph of 1/r, steep near 0 (red, excluded) and gentle beyond r = 2 (slope at most 1/4).
  - VO: "Both lengths are at least two, so their product is at least four. The top is at most the distance between X and Y, by the reverse triangle inequality. So f changes by at most a quarter of the distance: delta equals four epsilon, everywhere. Near the origin it would be too steep, which is why we stayed out."
- **T:** *Keep away from where a function gets steep, and one δ works everywhere.*

## 2.S1. Outro (~20 s)
- The ten answer boxes shrink into a 2 × 5 grid of ticks; title card with the ring as its logo.
  - VO: "That's all ten. If one tripped you up, go back to its four seconds and try it again before you watch the answer."

---

# PART 3: Round Coordinates

## 3.S0. Intro (~25 s)
- Title card *Pause and Map: Round Coordinates*, the strip, the demo count.
  - VO: "Seven problems on polar, cylindrical and spherical coordinates, ending with a proof that every polynomial has a root. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together."

## 3.G. Toolkit: polar coordinates (~25 s)
- Card rows:
  1. **Polar:** `x = r cos θ`, `y = r sin θ`, `r = √(x² + y²)`, with r ≥ 0, 0 ≤ θ ≤ 2π.
  2. **Curves:** r = constant is a circle; θ = constant is a ray from the origin.
  3. **The polar map** `(r, θ) ↦ (r cos θ, r sin θ)` sends a rectangle `a ≤ r ≤ b, α ≤ θ ≤ β` to a piece of a ring.
  - VO: "First toolkit. In polar coordinates, x is r cos theta and y is r sin theta, and r is the distance from the origin. r constant is a circle, theta constant is a ray. And the polar map sends rectangles in r and theta to pieces of rings."

## Problem 1. The upper half-plane, unrolled (~40 s) *[2.45]*

**3.P1.Q**
- Card: the polar map redrawn (an r, θ rectangle on the left, its ring piece on the right). *Sketch the region of the r, θ plane that corresponds to the upper half-plane y > 0.*
  - VO: "Problem one. Here's the polar map, from the r theta plane to the x y plane. Sketch the region of the r theta plane that maps onto the upper half-plane, y greater than zero. Pause the video and try it." `<gap 4>`

**3.P1.W**
- `y = r sin θ > 0` needs r > 0 and sin θ > 0: **0 < θ < π**.
- Green box: **r > 0, 0 < θ < π**: a strip of height π running off to the right forever. Coordinate Map: horizontal lines in the strip ↦ rays; vertical lines ↦ half circles.
  - VO: "y is r sin theta, so we need r positive and sin theta positive: theta between zero and pi. In the r theta plane, that's a strip of height pi that runs off to the right forever. Each vertical line in the strip becomes a half circle, and each horizontal line a ray."
- **T:** *A half-plane is a rectangle in polar coordinates, just an infinitely long one.*

## Problem 2. A disk and a quadrant in polar (~35 s) *[2.47]*

**3.P2.Q**
- Card: *Describe in polar coordinates: (a) the open unit disk `x² + y² < 1`; (b) the first quadrant `x > 0, y > 0`.*
  - VO: "Problem two. Describe the open unit disk, and the open first quadrant, with polar equations and inequalities. Your turn." `<gap 4>`

**3.P2.W**
- (a) **0 ≤ r < 1**, any θ. (b) **r > 0, 0 < θ < π/2**.
  - VO: "The disk is every point closer than one: r from zero up to, but not including, one, at any angle. The first quadrant is every positive r with theta strictly between zero and pi over two."
- **T:** *Polar coordinates turn round shapes into rectangles.*

## Problem 3. An ellipse in disguise (~1.5 min) *[2.49]*

**3.P3.Q**
- Card: *0 < b < a, and points satisfy `r = 1/(a + b cos θ)`. (a) Show that `1 = a√(x² + y²) + bx`. (b) Complete the square to show this is an ellipse `1 = (x − α)²/c² + (y − β)²/d²`.*
  - VO: "Problem three. b is between zero and a, and the points satisfy r equals one over a plus b cos theta. Show that in x and y this is a root of x squared plus y squared, plus b x, equals one. Then complete the square to show it's an ellipse. Try it." `<gap 4>`

**3.P3.W1: (a)**
- `r(a + b cos θ) = 1` ⇒ `ar + b r cos θ = 1` ⇒ **`a√(x² + y²) + bx = 1`** ✓.
  - VO: "Multiply through by the bottom: a r plus b r cos theta is one. And r is root x squared plus y squared, and r cos theta is x."

**3.P3.W2: (b)**
- `a√(x² + y²) = 1 − bx`; square: `a²(x² + y²) = 1 − 2bx + b²x²`, so `(a² − b²)x² + 2bx + a²y² = 1`.
- Complete the square: `(a² − b²)(x + b/(a² − b²))² + a²y² = a²/(a² − b²)`.
- Green box: **α = −b/(a² − b²), β = 0, c = a/(a² − b²), d = 1/√(a² − b²)**.
- Example a = 2, b = 1: centre (−1/3, 0), half-widths 2/3 and 1/√3; the polar curve traced over the ellipse; the origin sits at a focus (grey). Squaring added no points, since `1 − bx > 0` on the ellipse (grey).
  - VO: "Move b x across and square both sides. Collect terms: a squared minus b squared, times x squared, plus two b x, plus a squared y squared, equals one. Complete the square in x, and divide through. The centre is at minus b over a squared minus b squared, and the half-widths are a over a squared minus b squared, and one over its square root. With a equals two and b equals one, that's an ellipse centred at minus one third, with the origin at one focus."
- **T:** *r = 1/(a + b cos θ) is an ellipse with a focus at the origin, the shape of a planet's orbit.*

## 3.H. Toolkit: cylindrical and spherical (~30 s)
- Card rows:
  1. **Cylindrical:** polar in the xy-plane, keep z: `(r cos θ, r sin θ, z)`.
  2. **Spherical:** `x = ρ sin φ cos θ`, `y = ρ sin φ sin θ`, `z = ρ cos φ`, with ρ ≥ 0, 0 ≤ φ ≤ π, 0 ≤ θ ≤ 2π.
  3. **Meaning:** ρ is the distance from the origin; φ is the angle down from the positive z-axis; θ is the polar angle.
  4. **Surfaces:** ρ = constant is a sphere, φ = constant a cone, θ = constant a half-plane.
  - VO: "Second toolkit. Cylindrical coordinates are polar in the floor, plus height. Spherical coordinates use rho, the distance from the origin, phi, the angle down from the z axis, and theta, the polar angle. Rho constant is a sphere, phi constant a cone, and theta constant a half-plane."

## Problem 4. Match the formulas to the shapes (~50 s) *[2.51]*

**3.P4.Q**
- Card: *Match (i) `ρ < 1` (ii) `φ = 2π/3` (iii) `0 < θ < π` (iv) `ρ > 1 and π/2 < φ` with (a) a half-space (b) an open ball (c) a cone surface (d) a half-space with the points within one unit of the origin removed. Unstated coordinates take their full ranges.*
  - VO: "Problem four. Match the four spherical-coordinate formulas to the four shapes. Any coordinate that isn't mentioned takes its full range. Try it." `<gap 4>`

**3.P4.W**
- **(i) ↔ (b)**: closer than 1, the open ball. **(ii) ↔ (c)**: a fixed angle of 120° from the z-axis, a cone opening downward. **(iii) ↔ (a)**: sin θ > 0, the half-space y > 0. **(iv) ↔ (d)**: below the xy-plane and outside the unit ball.
  - VO: "Rho less than one is the open ball. Phi equal to two pi over three is a fixed angle of a hundred and twenty degrees from the z axis: a cone opening downward. Theta between zero and pi is where y is positive, a half-space. And rho greater than one with phi past pi over two is below the floor and outside the unit ball."
- **T:** *Each spherical coordinate, fixed or bounded, cuts space along its own kind of surface.*

## Problem 5. The dot product on a sphere (~1 min) *[2.57]*

**3.P5.Q**
- Card: *Two points on the unit sphere have spherical coordinates (1, φ₁, θ₁) and (1, φ₂, θ₂). Show their dot product is `cos(φ₂ − φ₁) − sin φ₂ sin φ₁ (1 − cos(θ₂ − θ₁))`.*
  - VO: "Problem five. Two points on the unit sphere, with angles phi one, theta one and phi two, theta two. Show their dot product is cos of phi two minus phi one, minus sin phi two sin phi one times one minus cos of theta two minus theta one. Your turn." `<gap 4>`

**3.P5.W**
- Points: `(sin φᵢ cos θᵢ, sin φᵢ sin θᵢ, cos φᵢ)`.
- Dot: `sin φ₁ sin φ₂ (cos θ₁ cos θ₂ + sin θ₁ sin θ₂) + cos φ₁ cos φ₂ = sin φ₁ sin φ₂ cos(θ₂ − θ₁) + cos φ₁ cos φ₂`.
- Use `cos φ₁ cos φ₂ = cos(φ₂ − φ₁) − sin φ₁ sin φ₂`. Green box ✓.
- Grey check: θ₁ = θ₂ (same meridian) leaves `cos(φ₂ − φ₁)`.
  - VO: "Write both points out. The first two products pair up into cos of theta two minus theta one, times sin phi one sin phi two. Then trade cos phi one cos phi two for cos of the difference minus the sine product. Collect, and that's the formula. On the same meridian, it's just cos of the angle between them, as it should be."
- **T:** *The dot product of two unit vectors is the cosine of the angle between them, and this formula computes it from latitude-like and longitude-like angles.*

## Problem 6. Shapes of orbitals (~1.5 min) *[2.53]*

**3.P6.Q**
- Card: *`s₁ = e^(−ρ)`, `s₂ = (1 − ρ)ρe^(−ρ)`, `d₃ = (3 cos² φ − 1)ρ²e^(−ρ)`, functions of the kind that describe electron orbitals. (a) The maximum of s₁, and its level sets below the maximum? (b) Which is zero on a sphere about the origin? (c) Limits as ρ → ∞? (d) d₃ ≥ 0 on the z-axis and inside a double cone around it: sketch it. (e) Is d₃ positive or negative outside?*
  - VO: "Problem six. Three functions in spherical coordinates, like the ones that describe electron orbitals. Find the maximum of the first and its level sets. Which one vanishes on a sphere? What happens far out? And where is the third one positive or negative? Try it." `<gap 4>`

**3.P6.W1: (a)–(c)**
- (a) **max 1, at the origin**; level set c (0 < c < 1): **the sphere ρ = ln(1/c)**.
- (b) **s₂, on the sphere ρ = 1** (s₁ is never 0; d₃ vanishes on cones).
- (c) **all three tend to 0**: e^(−ρ) beats any power of ρ.
  - VO: "e to the minus rho is largest at the origin, where it's one, and each lower level set is a sphere: rho equals the log of one over c. s two is zero on the unit sphere, where its factor one minus rho vanishes. And far out, all three go to zero, because the exponential beats any power."

**3.P6.W2: (d)–(e)**
- `d₃ ≥ 0 ⇔ cos² φ ≥ 1/3 ⇔ φ ≤ 54.7° or φ ≥ 125.3°` (cos φ = ±1/√3).
- Green box: **inside the double cone of half-angle ≈ 54.7° about the z-axis**; (e) **negative outside it** (except at the origin, where it's 0).
  - VO: "d three's sign is the sign of three cos squared phi minus one. That's positive when cos squared phi is more than a third: within about fifty-five degrees of the z axis, up or down. A double cone. Outside it, around the equator, d three is negative."
- **T:** *In spherical coordinates, a factor of ρ sets the size and a factor of φ sets the shape.*

## 3.I. Toolkit: complex numbers as points (~30 s)
- Card rows:
  1. **Points:** `z = x + iy` is the point (x, y). `(x + iy)(u + iv) = (xu − yv) + i(yu + xv)`.
  2. **Size:** `|z| = ‖(x, y)‖`, with the triangle inequality `|z + w| ≤ |z| + |w|`.
  3. **Polar form:** `z = r(cos θ + i sin θ)`. Multiplying multiplies the r's and adds the θ's.
  4. **Extreme Value Theorem:** a continuous function on a closed, bounded set has a minimum there.
  - VO: "The last toolkit is for the last problem. A complex number x plus i y is just the point x, y, with this rule for multiplying. Its size is the length of that point. In polar form, multiplying multiplies the lengths and adds the angles. And a continuous function on a closed, bounded set has a minimum."

## Problem 7. Every polynomial has a root (~4 min) *[2.55]*

**3.P7.Q**
- Card: *`p(z) = p₀ + p₁z + ⋯ + pₙzⁿ`, n > 0, pₙ ≠ 0, complex coefficients. Prove there is a z with p(z) = 0, through these steps:* (a) polynomials are continuous; (b) every complex number has k-th roots; (c) |z| is continuous and `|zw| = |z||w|`; (d) |p(z)| → ∞ as |z| → ∞; (e) if p has no root, |p| has a smallest value m > 0, at some point a; (f) p can be written in powers of z − a; (g) push |p| below m near a: a contradiction.
  - VO: "Last problem, the big one: every polynomial with complex coefficients has a root. Here's the plan in seven steps: continuity, roots, sizes, growth far out, a smallest value, an expansion around it, and a contradiction. Your turn: try the growth step, d, or the push in g." `<gap 4>`

**3.P7.W1: (a)–(c)**
- (a) `(xu − yv, yu + xv)` are polynomials in x, y, u, v ⇒ multiplication is continuous ⇒ powers, then polynomials, are continuous.
- (b) For `w = R(cos ψ + i sin ψ)`: `z = R^(1/k)(cos(ψ/k) + i sin(ψ/k))` has `zᵏ = w` (multiply k times: angles add to ψ). Picture: a k-th root at 1/k of the angle.
- (c) |z| is the norm, so continuous; polar form gives `|zw| = r₁r₂ = |z||w|`.
  - VO: "Multiplication is made of products and sums of the coordinates, so it's continuous, and so is every polynomial. To take a k-th root, take the k-th root of the length and a k-th of the angle: multiply it by itself k times and the angles add back up. And the size of z is just the norm, while sizes multiply because lengths multiply."

**3.P7.W2: (d) growth far out**
- For |z| > 1: `|pₙ₋₁zⁿ⁻¹ + ⋯ + p₀| ≤ (|pₙ₋₁| + ⋯ + |p₀|)|z|ⁿ⁻¹ = P|z|ⁿ⁻¹`.
- `|p(z)| ≥ |pₙ||z|ⁿ − P|z|ⁿ⁻¹ = |z|ⁿ⁻¹(|pₙ||z| − P) → ∞`. Landscape: the wireframe of |p| rising at the rim.
  - VO: "Past radius one, every lower power is at most the n minus first, so the lower terms together are at most P times z to the n minus one, where P adds up the sizes of the coefficients. The top term is bigger by a whole factor of z. So far out, the polynomial's size grows without bound."

**3.P7.W3: (e) a lowest point**
- Pick R with `|p(z)| > |p(0)|` for |z| > R (by (d)). On the closed disk |z| ≤ R, |p| has a minimum (Extreme Value) at some a. Outside, |p| is bigger than |p(0)| ≥ that minimum. So `m = |p(a)|` is the smallest value anywhere. If p has no root, **m > 0**.
  - VO: "Go far enough out that the size is bigger than at the origin. On the closed disk inside, the size has a minimum, at some point a. Outside the disk it's bigger than at zero, so a's value is the smallest anywhere. Call it m. If there's no root, m is positive. Now we'll show that's impossible."

**3.P7.W4: (f)–(g) push down**
- (f) Substitute `z = a + (z − a)` and expand: `p(z) = p(a) + c₁(z − a) + ⋯ + cₙ(z − a)ⁿ`, with `cⱼ = p⁽ʲ⁾(a)/j!`.
- (g) Let `c = cₖ` be the first nonzero one after p(a) (it exists, since p isn't constant). By (b) choose h with **hᵏ = −p(a)/c**. Then `p(a + εh) = p(a) + cεᵏhᵏ + ⋯ = p(a)(1 − εᵏ) + (powers above εᵏ)`.
- So `|p(a + εh)| ≤ m(1 − εᵏ) + (smaller) < m` for small ε > 0. Red: **contradicts m being the smallest**. Green box: **p has a root.**
- Landscape: the lowest point a, and a short step in direction h going lower still.
  - VO: "Any polynomial can be rewritten in powers of z minus a. Let c times z minus a to the k be the first term after the constant. Using roots, pick h so that c times h to the k is exactly minus p of a. Then stepping a tiny epsilon in the direction h gives p of a times one minus epsilon to the k, plus terms that are even smaller. That's smaller than m, which was supposed to be the minimum. The only way out is m equals zero: p has a root."
- **T:** *A polynomial's size can always be pushed lower unless it's already zero, so its lowest point is a root.*

## 3.S1. Outro (~20 s)
- The seven answer boxes shrink into a row of ticks; title card with the ring as its logo.
  - VO: "That's all seven. If one tripped you up, go back to its four seconds and try it again before you watch the answer."

---

## Appendix A: Facts checked, and flags before building
- [x] **Every computed answer was checked.** `tools/ch2calc_check.py` runs 19,165 checks (exact fractions for the matrix and coordinate answers, random sampling for identities, inequalities and level sets), and all pass (`python3 tools/ch2calc_check.py`). It covers all 29 problems except 2.31, which is a proof with nothing to compute. 2.29 (c) is checked with an explicit counterexample.
- [x] **The answers agree with the source's answer key**, with one exception:
  - [ ] **Part 1 P10 (2.21).** The printed key says "The right half-plane goes into the unit disk. The unit disk goes into the left half-plane." For L(x, y, z) = (x, z, −y) as printed, that's wrong. The composite is `S⁻¹LS(x, y) = (2x, x² + y² − 1)/(x² + (y + 1)²)`, which is `i(z − i)/(z + i)` as a complex map. Its first coordinate has the sign of x, so the right half-plane goes onto itself. For example (1, −5) is in the right half-plane, but its image (2/17, 25/17) is outside the unit disk. It's the *upper* half-plane that goes onto the unit disk, and the unit disk goes onto the lower half-plane. The video shows the corrected answer, mentions the upper half-plane as an aside, and never mentions the key.
- [ ] **Part 1 P12 (2.23 a) has a misprint.** The middle term of the second Taylor form is printed `(3/2)(a² + u)^(−5/2)u`; it must be `(3/2)a⁻⁵u` (the derivative at 0, which is how part (b) uses it). The card shows the correct form. The source also asks for u > 0, but the application has `u = 2A · U + ‖U‖²`, which can be negative; Taylor's theorem only needs a² + u > 0, so the card says that.
- [ ] **Part 1 P2 (2.5).** The key's "the plane z = 2y + 3y" is a typo for z = 2x + 3y. No effect on the answer.
- [ ] **Part 1 P7 (2.17).** The key says "R³ − {0}" though the problem is in ℝⁿ. Say "all of ℝⁿ except the origin".
- [ ] **Part 1 P8 (2.9).** "Rework Example 2.8" is replaced by the function and the y ≠ 0 instruction on the card, with the hint "divide by y²". The c = 1 level set (the x-axis) has no points with y ≠ 0; the VO says so.
- [ ] **Part 2 P5 (2.37 b).** The key's argument uses a small square and contains an arithmetic slip (`.00011 + .99981 = .999982`; it is .99992). This outline uses the three edge distances instead, which is shorter and exact: the nearest edge is the slanted one, at 0.0001/√2 ≈ 0.0000707.
- [ ] **Part 2 P7 (2.29 c).** The key just says "False". The video says "not necessarily" and shows a function meeting every condition with minimum below −10: `f = 10 − (320/17)((x − 1)² + y²)`, whose value at (−1, 0) is about −65.3.
- [ ] **Part 2 P8 (2.39).** The key's c = √52 uses the matrix norm (square root of the sum of squared entries). The grey note that 6 is the best constant (C(1, −1) = (−6, 6)) is extra; drop it if it distracts.
- [ ] **Part 3 P7 (2.55).** Step (e) is done with |p| directly (minimum on a big disk) rather than the source's 1/|p| (maximum); it is the same argument with one fewer reciprocal. Step (f) is explained by substituting z = a + (z − a) and expanding, not by the source's derivative argument.
- [ ] **Part 3 P7 (2.55)** is long for one pause. The Q cue invites the viewer to try just step (d) or (g).
- [ ] **Cross-references to other problems, examples and figures** are replaced by content:
  - 2.9's "Example 2.8" → the function on the card
  - 2.21's "Problem 2.20" → S and S⁻¹ written out on the card; Figure 2.15 → redrawn
  - 2.23's "Problem 2.22" → G, L₁, L₂ written out on the card
  - 2.25's "Theorem 2.5" → dropped (the toolkit row on building blocks)
  - 2.45's "Figure 2.24" → the polar map redrawn on the card
- [ ] **Regrouped order.** Problems are numbered in the order they're shown, not the source order (Appendix 0.2 tables give the source tag).

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| ℝ², ℝ³, ℝⁿ, ℝᵐ | "R two", "R three", "R n", "R m" |
| `U · X`, `‖X‖` | "U dot X", "the length of X" |
| `x₁`, `Vⱼ`, `cᵢⱼ` | "x one", "V j", "c i j" |
| `S⁻¹`, `S⁻¹ ∘ L ∘ S` | "S inverse", "S inverse after L after S" |
| `F ∘ G` | "F after G" |
| ε, δ, η | "epsilon", "delta", "eta" |
| θ, φ, ρ, ψ | "theta", "phi" (FYE), "rho", "psi" |
| `(a² + u)^(−3/2)` | "a squared plus u, to the minus three halves" |
| `10⁻⁴` | "ten to the minus four" |
| `0.0001` | "one ten-thousandth" |
| `√52` | "root fifty-two" |
| `e^(−ρ)` | "e to the minus rho" |
| `p⁽ʲ⁾(a)/j!` | "the j-th derivative at a, over j factorial" |
| stereographic | "stair-ee-oh-GRAF-ik" |
| Cauchy–Schwarz | "KOH-shee SHVARTS" |
| orbital | "OR-bit-ul" |

**Narration rules:**
- Never read a long formula symbol by symbol; describe its shape.
- Write numbers as they should be spoken.
- Read vectors as their entries with a comma pause: "two, three, minus one".
- Never say "the book", "the chapter", "the authors", "problem 2.x", "exercise", "example", "figure", "section", or "part two" across parts. Named theorems are fine; numbered ones are not.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.
- The pause cue varies: "Pause the video and try it." the first time in each part, then "Your turn." or "Try it."

## Appendix C: Build plan
```
pause-and-map/
  OUTLINE.md
  part1/  part2/  part3/  # one folder per part, each with:
    storyboard/           #   index.html, frames.js, draw.js (Close Enough's kit), app.js
    narration/main/       #   one FNN.txt per frame, {sN} cues, <gap 4> after each question
    deck/                 #   generated scenes/fNN.js, lib/player.js, index.html
  tools/                  # shared, all take --part N: gen-scenes, build-index, tts, check-tags,
                          #   check-cues, deck-stats, dump-frames; ch2calc_check.py
```
- **Reuse:** the whole *Pause and Plot* pipeline (generated scenes from the storyboard steps, `ring: 'demo'` on the intro and `ring: 'logo'` on the outro, the Q/W/T template) with *Close Enough*'s draw kit (surfaces, spheres, fields, sectors, machines).
- **Frame counts:**
  - Part 1 (34): intro 1 · Toolkit A 1 · P1–P3 (7) · Toolkit B 1 · P4–P8 (11) · Toolkit C 1 · P9–P12 (11) · outro 1
  - Part 2 (28): intro 1 · Toolkit D 1 · P1–P3 (8) · Toolkit E 1 · P4–P7 (8) · Toolkit F 1 · P8–P10 (7) · outro 1
  - Part 3 (24): intro 1 · Toolkit G 1 · P1–P3 (7) · Toolkit H 1 · P4–P6 (7) · Toolkit I 1 · P7 (5) · outro 1
- **Voice:** Clyde on `eleven_v4`. Reuse the tick and chime SFX.
- **Pacing:** short gaps (player tail `+0.3` s, auto-advance `200` ms, no scene holds, last frame ~1.5 s on the title card).
- **Order of work:** all three storyboards, then the three decks one after another.

## Appendix D: Open decisions
- **The split.** Three parts by section (~15, 12, 11 min) is the default. Alternatives: two parts (§2.1 alone, then §2.2 + §2.3, ~15 and ~23 min); or the Fundamental Theorem of Algebra as its own short fourth video (~4 min).
- **Title.** "Pause and Map" (a sibling of *Pause and Plot*) is the working title. Part titles: *Level Sets and Linear Maps*, *Tolerance and Precision*, *Round Coordinates*.
- **Regrouping.** The default regroups problems by idea. Keeping the source order would mix level sets, matrices and maps in Part 1.
- **Pause length for proofs.** Part 1 P12 and Part 3 P7 are hard to try in 4 s; the cue narrows the try to one step. Keep 4 s for consistency.
- **The 6 aside in Part 2 P8**, and the upper-half-plane aside in Part 1 P10: keep (default) or drop.
