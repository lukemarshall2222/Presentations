# Close Enough
### Functions of several variables: how to picture them, what continuity means, and coordinates that fit the shape
*An explainer for Chapter 2, "Functions", of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017): §2.1–2.3, book pp. 63–102 (PDF pp. 72–111).*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It makes no callbacks to "Arrows and Angles", "Volumes and Matrices" or any other video. The few facts it needs about vectors (the norm, the dot product, Cauchy–Schwarz, the triangle inequality) are restated on one recap card in S2.
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "the next video", "Theorem 2.x", "Example 2.x", "Problem 2.x" or "Figure 2.x". Section tags like *[§2.2]* in this outline are production notes only. Named results (the Extreme Value Theorem, the Intermediate Value Theorem, Cauchy–Schwarz, the triangle inequality) are named, never numbered.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~20 min by storyboard estimates (12 sections, 35 storyboard frames, 19:52 of frame time). Narration usually comes in shorter. |
| **Assumed audience** | Someone who has done single-variable calculus, including the ε–δ idea of continuity at least once, and has met vectors in ℝⁿ with the norm and dot product. |
| **Thesis** | A function can take a list of numbers in and give a list of numbers out. Such a function can't be drawn in one picture, so we use several kinds: graphs and level sets for many-in-one-out, curves for one-in-many-out, arrow fields for n-in-n-out. Continuity means the same thing it always did: a close enough input gives an output as close as you like. But "close" now means close in every direction at once, and that is where a function of two variables can fail when no function of one variable would. Continuous functions on sets that are closed and bounded always reach a highest and a lowest value. And choosing coordinates that fit the shape (polar, cylindrical, spherical) turns hard descriptions into simple boxes. |
| **One-line answer** | `‖X − Y‖ < δ ⟹ ‖F(X) − F(Y)‖ < ε`. On a closed, bounded set, that promise guarantees a maximum and a minimum, and one δ that works everywhere. |

**Terminology (say each once, when it first appears):**
- **Function** `F : D ⊂ ℝⁿ → ℝᵐ`; **domain** D (the largest set where the rule makes sense, unless context restricts it); **range** or **image** F(D); **one to one**; **onto**. **Component functions** `F = (f₁, …, fₘ)`. **Scalar valued** (lower-case f) vs **vector valued** (bold capital F).
- **Constant function**; **linear function**; **composite** `F ∘ G`, "F after G".
- **Graph** of `f : ℝ² → ℝ`: the points `(x, y, f(x, y))`. **Level set** `f = c`. **Contour curve**: the level set lifted to height c on the graph.
- **Vector field**: a function from ℝⁿ to ℝⁿ, drawn as an arrow at each point. Physicists' `i, j, k`.
- **Norm of a matrix** `‖C‖ = √(sum of the squares of all its entries)`.
- **Tolerance** ε (how close the output must be) and **precision** δ (how close the input must be). **Continuous at X**, **continuous on D**. **Converges**.
- **Curve** (the range of a continuous X(t) on an interval); **parametrization**; **loop**; **connected**.
- **Open ball**; **interior point**; **open set**; **boundary point**, **boundary ∂D**; **closed set**; **closure**; **neighborhood**; **bounded**.
- **Uniformly continuous.**
- **Polar** (r, θ), **cylindrical** (r, θ, z), **spherical** (ρ, φ, θ) coordinates.
- **Notation:** standard notation on screen, always with a plain-English subtitle the first time. Inputs are capital letters X, Y, A; vectors are capitals, numbers lower case.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards, a faint coordinate grid. Numbers and formulas are set in JetBrains Mono. Never write "½" in a mono formula: it reads as "%". Write "1/2".
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** plain numbers, coordinates, axes, the grid
  - 🟦 **Blue:** inputs: points of the domain, the domain itself, the δ ball
  - 🟧 **Amber:** outputs: values, the graph surface, the ε band; also level values c and parameters t
  - 🟪 **Lilac:** functions (the "machines"), and maps between coordinate systems
  - 🩵 **Teal:** measurement: norms, distances, radii, angles
  - 🟥 **Red:** failure: a jump, a missing point, an escape to infinity, a boundary point left out
  - ✅ **Green ✓:** a checked answer, and the takeaway banner
- **Motion rules:**
  - One new idea per beat.
  - Formulas morph in place; never cut.
  - Every definition is followed at once by a worked instance with real numbers or a real picture.
  - Never more than ~3 lines of formal definition on screen at once.
  - When a picture would need four or more dimensions, show the level sets or the list of numbers, never a fake picture. Say so once: *the graph lives in ℝ⁴; the level sets still fit in ℝ³*.
  - 3-D surfaces are light wireframes in a fixed oblique view (the vector kit's `iso()`), never shaded renders.

### Recurring motifs
1. **The Machine.** A lilac box with input slots on the left and output slots on the right: n in, m out.
   - Split it open and it is m small machines stacked, one per component function (S1). That split is how continuity is checked one component at a time (S5).
   - Two machines chained, output to input, are the composite (S1, S6).
2. **Floor and Surface.** For `f : ℝ² → ℝ`, level sets are drawn on the floor (the xy-plane) as amber rings, then lift to height c to become contour curves on the graph.
   - Debuts on `x² + y²` (S3). Returns for the cold-open function (S3, S6).
3. **The Tolerance Game.** A challenger draws an amber ε band around the output F(X). You answer with a blue δ ball around the input X. Every point of the ball must land inside the band.
   - Played for the definition (S5), for linear functions, where the answer is `δ = ε/‖C‖` (S5), and for the cold-open function at the origin, where no δ works (S6).
   - In S9 the ball has to be the same size everywhere: uniform continuity.
4. **The Zoom Ball.** Put a small ball around a point and look:
   - all inside the set → interior point;
   - some inside, some outside, however small → boundary point (red if the set leaves it out).
   - Used for open, closed, boundary and closure (S7).
5. **Halving Cubes.** A square of grid cells; the cell holding infinitely many points is kept, halved, kept, halved, zooming in to a single point. The engine of the Extreme Value Theorem (S8).
6. **The Coordinate Morph.** A rectangle in (r, θ) space bends into a sector of an annulus in the xy-plane, live. A box in (r, θ, z) becomes a ring, and a box in (ρ, φ, θ) a shell (S10).

### Running examples (all from the source; arithmetic machine-checked)
- **The cold-open function:** `f(x, y) = (x² − y²)/(x² + y²)`, undefined at the origin.
  - Along the line `y = mx` it is constant: `(1 − m²)/(1 + m²)`. So its level sets are lines through the origin, minus the origin.
  - `c = 1`: the x-axis. `c = −1`: the y-axis. `c = 0`: `y = ±x` *(pause beat, S3)*. `c = −1/2`: `y = ±√3 x`.
  - Every value between −1 and 1 occurs arbitrarily close to the origin, so no value at the origin can make it continuous (S6).
- **Constant functions:** `f(x, y) = 7` (a flat plane at height 7) and `G(x, y) = (8, 3, 2)`.
- **A linear function:** `L(x, y) = (2x − 3y, x, 5y)`, linear by direct check.
  - Its matrix `C = [[2, −3], [1, 0], [0, 5]]`; `‖C‖ = √39 ≈ 6.24`.
  - At `X = (1, 1)`: `CX = (−1, 1, 5)`, `‖CX‖ = √27 ≈ 5.20 ≤ √39 · √2 ≈ 8.83`.
  - Continuity: for ε = 0.01 the precision `δ = 0.01/√39 ≈ 0.0016` works everywhere.
- **Your-turn matrix:** `C = [[3, 1], [2, 4]]`, `X = (1, 2)`: `CX = (5, 10)`, `‖CX‖ = √125 ≈ 11.18`; `‖C‖‖X‖ = √30 · √5 = √150 ≈ 12.25`. *(Pause beat, S2.)*
- **Many in, one out:** area `a(x, y) = xy` and volume `v(x, y, z) = xyz` (domain restricted to positive sides by context); the norm `√(x² + y²)`.
- **Paraboloid:** `f(x, y) = x² + y²`; level set `c` is the circle of radius √c (c = 0, 1, 4, 9).
- **A level set that is a region:** a disk with temperatures 2 … 10.5, where t = 2 and t = 10.5 are single points, t = 3, 4, 6, 8 are curves, and t = 5 is a whole shaded band.
- **Level sets in ℝ³:** `f(X) = 1/‖X‖`; level set c > 0 is the sphere of radius 1/c.
- **Curves:** helix `(cos t, sin t, t)`, 0 ≤ t ≤ 4π; the line `(1, 2, 0) + t(2, 3, 4)`, through `(1, 2, 0)` at t = 0 and `(3, 5, 4)` at t = 1.
- **Vector fields:**
  - `F(x, y) = (−y, x)`: `(1, 0) ↦ (0, 1)`, `(0, 1) ↦ (−1, 0)`, `(2, 2) ↦ (−2, 2)`, `(−2, 2) ↦ (−2, −2)`. Always perpendicular to (x, y), with length equal to the radius: it swirls.
  - `X/‖X‖`: every arrow a unit arrow pointing straight out.
  - `−X/‖X‖³`: the inverse square field, pointing in, shrinking like 1/‖X‖².
  - Constant field `2i + 3j + 4k`.
- **Composite:** `G(x, y, z) = (x², y² + z²)`, `f(u, v) = uv`, so `f ∘ G = x²(y² + z²)`.
- **Building continuous functions:** `(x² + xy − 2x + z + 7)/(x² − y³)` is continuous wherever `x² ≠ y³`. `(sin(x + y), e^(xz + y²), log(xz))` is continuous wherever `xz > 0`.
- **Interior points:** the open square 0 < x, y < 1, ball radius `min(x, y, 1 − x, 1 − y)`. The closed unit disk: a point P with ‖P‖ < 1 gets radius `1 − ‖P‖`, by the triangle inequality.
- **Unbounded:** the solid cylinder `x² + y² < 1` in ℝ³ is open but not bounded.
- **Why the Extreme Value Theorem needs both words:** on the open interval (0, 1), `1/x` is unbounded and `x` never reaches its top or bottom; on the whole plane, `f(x, y) = x` has no maximum.
- **Not uniformly continuous:** `‖X‖²` at `(1000, 0)` and `(1001, 0)`: one unit apart, outputs 2001 apart. `xy` on the closed unit square: uniformly continuous.
- **Coordinates:**
  - `(√2, √2, 3)` in cylindrical coordinates is `(2, π/4, 3)`.
  - `1 ≤ r ≤ 2, 0 ≤ θ ≤ π, 3 ≤ z ≤ 4` is half a thick ring; in x, y, z it needs `y ≥ 0, 1 ≤ x² + y² ≤ 4, 3 ≤ z ≤ 4`.
  - Sphere of radius 3: `ρ = 3`. Cone `z = √(x² + y²)`: `φ = π/4` *(pause beat, S10)*. Upper half shell between radii 1 and 3: `1 < ρ ≤ 3, 0 ≤ φ ≤ π/2`.

---

## S0. Cold open (~50 s)

**S0.1: A hill with a crease in it**
- The graph of `f(x, y) = (x² − y²)/(x² + y²)` as a wireframe, with a hole at the origin.
- A blue dot walks toward the origin along the x-axis; an amber readout says 1, 1, 1. It walks in along the y-axis: −1, −1, −1. Along the diagonal: 0, 0, 0.
  - VO: "Walk toward the centre of this surface from the east, and its height is always one. From the north, always minus one. Along the diagonal, always zero."

**S0.2: What should it be at the centre?**
- A `?` hangs over the hole. Candidate values (1, 0, −1) drop into it in turn and each bounces out, red.
  - VO: "So what height belongs at the centre? With one variable, a function only has two directions to come from. With two, it has infinitely many, and they don't have to agree. Today: functions with several inputs, how to picture them, and what it really means for them to be continuous."

---

## S1. Many in, many out (~1.3 min) *[§2.1]*

**S1.1: The machine gets more slots**
- The **Machine** debuts with n input slots and m output slots: `F : D ⊂ ℝⁿ → ℝᵐ`.
- Domain D in blue, range F(D) in amber. The domain is the largest set where the rule makes sense, unless the setting restricts it: `a(x, y) = xy` is the area of a rectangle, so only positive sides count.
- **One to one** (different inputs, different outputs) and **onto** a set B (every point of B is hit), each with a two-dot picture.

**S1.2: One machine is m machines**
- The box splits into m stacked small boxes: `F(X) = (f₁(X), …, fₘ(X))`, the **component functions**.
- Constant functions: `f(x, y) = 7`, `G(x, y) = (8, 3, 2)`.
- **Composite:** two machines chained. `G(x, y, z) = (x², y² + z²)` feeds `f(u, v) = uv`, giving `x²(y² + z²)`.
  - VO: "Every function of this kind is really a list of ordinary number-valued functions, one per output. That simple fact will do a lot of work."

---

## S2. Linear functions and the size of a matrix (~1.8 min) *[§2.1]*

**S2.1: Recap card**
- One card, four lines, for anyone rusty: the norm `‖X‖`, the dot product, Cauchy–Schwarz `|A · X| ≤ ‖A‖‖X‖`, and every linear `ℓ : ℝⁿ → ℝ` is `C · X` for some vector C.

**S2.2: Linear means matrix**
- Definition: `L(aU) = aL(U)`, `L(U + V) = L(U) + L(V)`.
- `L(x, y) = (2x − 3y, x, 5y)` passes both checks on screen.
- Each component is linear, so each is a dot product with a row. Stack the rows: `L(X) = CX`, `C = [[2, −3], [1, 0], [0, 5]]`. The Machine's lilac face becomes the matrix.

**S2.3: How much can a matrix stretch?**
- `‖C‖ = √(sum of squares of all entries)`; `‖C‖ = √39`.
- Result card: *`‖CX‖ ≤ ‖C‖‖X‖`*.
  - Proof, drawn row by row: each output entry is `Cₖ · X`, Cauchy–Schwarz caps it at `‖Cₖ‖‖X‖`, and adding the squares gives `‖C‖²‖X‖²`.
- Instance: `X = (1, 1)`, `‖CX‖ = √27 ≈ 5.20 ≤ 8.83`.
  - VO: "A linear function can stretch an input, but never by more than the size of its matrix."

**S2.4: Pause beat**
- *Your turn:* check `‖CX‖ ≤ ‖C‖‖X‖` for `C = [[3, 1], [2, 4]]`, `X = (1, 2)`. A 4 s countdown ring.
- Answer: `CX = (5, 10)`, so `‖CX‖ = √125 ≈ 11.18`, while `‖C‖‖X‖ = √30 · √5 = √150 ≈ 12.25`. ✓, and close.

---

## S3. Picturing many-in, one-out (~2.2 min) *[§2.1]*

**S3.1: The graph**
- For `f : ℝ² → ℝ`, the graph is the set of points `(x, y, f(x, y))`: a surface floating over the floor.
- `f = 7` is a flat sheet at height 7.

**S3.2: Level sets**
- **Floor and Surface** debuts on `x² + y²`: rings `c = 0, 1, 4, 9` on the floor (radii 0, 1, 2, 3), each lifted to its height to become a **contour curve**. The bowl assembles itself from its rings.
  - VO: "Slice the surface at height c, look down, and you see where f equals c. That's a level set. Stack enough of them and the surface draws itself, like contour lines on a hiking map."
- Level sets need not be curves: on a disk of temperatures, `t = 2` is a single point, `t = 3` a curve, and `t = 5` a whole shaded band.

**S3.3: The cold-open function, from above**
- Back to `(x² − y²)/(x² + y²)`. Along any line `y = mx` it is constant, `(1 − m²)/(1 + m²)`, so every level set is a pair of lines through the origin.
- `c = 1`: the x-axis. `c = −1`: the y-axis.
- Pause beat: *which lines make up the level set c = 0?* A 4 s countdown ring.
- Answer: `x² − y² = 0`, so `y = x` and `y = −x`. Then `c = −1/2` fans in: `y = ±√3 x`. All of them pass through the hole.

**S3.4: Up one dimension**
- `f(X) = 1/‖X‖` on ℝ³. Its graph would need four dimensions; its level sets don't. Level set c is the sphere of radius 1/c: nested shells, bigger c, smaller shell.
  - Caption: *the graph lives in ℝ⁴; the level sets still fit in ℝ³*.

---

## S4. Curves and arrow fields (~1.8 min) *[§2.1]*

**S4.1: One in, many out**
- A blue time interval [a, b] on the left; a point P(t) tracing a path in space on the right. Ticks a, t₁, t₂, b map to dots along the path.
- Helix `(cos t, sin t, t)`, with its shadow circle on the floor.
- Line `(1, 2, 0) + t(2, 3, 4)`: through `(1, 2, 0)` at t = 0 and `(3, 5, 4)` at t = 1.

**S4.2: n in, n out: vector fields**
- Draw `F(X)` as an arrow starting at X.
- `F(x, y) = (−y, x)`: a small table of four inputs and outputs, then the arrows. Each arrow is perpendicular to its position, `(x, y) · (−y, x) = 0`, and as long as the radius: the field swirls.
- `X/‖X‖`: unit arrows pointing straight out. `−X/‖X‖³`: the inverse square field, pointing in and shrinking fast with distance. The constant field `2i + 3j + 4k`: identical arrows everywhere.
  - VO: "When a function turns points into vectors of the same size, draw each output as an arrow standing at its input. Flows, forces and gravity all look like this."

---

## S5. Continuity (~2.2 min) *[§2.2]*

**S5.1: Approximate in, approximate out**
- A measured input, rounded. Does knowing the input roughly tell you the output roughly?
- Definition: F is **continuous at X** if for every tolerance ε > 0 there is a precision δ > 0 with `‖X − Y‖ < δ ⟹ ‖F(X) − F(Y)‖ < ε`.
- The **Tolerance Game** debuts: an amber ε band around F(X); a blue δ ball around X; every point in the ball lands in the band.
  - VO: "Same definition as with one variable. The only change: closeness is now measured by distance, which looks in every direction at once."

**S5.2: Linear functions always win the game**
- `‖L(Y) − L(X)‖ = ‖C(Y − X)‖ ≤ ‖C‖‖Y − X‖`. So `δ = ε/‖C‖` works, at every X.
- Instance: for `(2x − 3y, x, 5y)` and ε = 0.01, `δ = 0.01/√39 ≈ 0.0016`.

**S5.3: Sequences**
- **Converges:** `‖Xₖ − X‖ < ε` for all large enough k. Dots spiral in on X.
- Result card: *a continuous F sends convergent sequences to convergent sequences*. One-line proof from the game: get δ for ε, then go far enough out that every Xₖ is within δ.

**S5.4: One component at a time**
- Result card: *F is continuous exactly when each component fᵢ is*.
  - One way: each component's change is at most the whole vector's change.
  - The other: take the smallest of the m precisions; the whole vector then moves less than `√m ε`.
- The split **Machine** from S1 returns, each small box with its own ✓.

---

## S6. Building continuous functions (~1.3 min) *[§2.2]*

**S6.1: Sums, products, quotients, composites**
- Result card: sums and products of continuous functions are continuous; so is `1/g` wherever `g ≠ 0`; so is a composite.
  - The product proof, in one line: `fg − f′g′ = f(g − g′) + g′(f − f′)`, and both pieces are small.
- `(x² + xy − 2x + z + 7)/(x² − y³)`: continuous everywhere except where `x² = y³` (a red curve, extended up the z direction).
- `(sin(x + y), e^(xz + y²), log(xz))`: continuous wherever `xz > 0`, by components or as a composite of two simple machines.

**S6.2: The cold-open payoff**
- `(x² − y²)/(x² + y²)` is a quotient of continuous functions, so it is continuous everywhere except the origin.
- At the origin, play the **Tolerance Game** with ε = 1/2 against any guess for f(0, 0). Every δ ball, however small, contains points of the x-axis (value 1) and of the y-axis (value −1), which are 2 apart, so they can't both be within 1/2 of any single value. The ball turns red at every size.
  - VO: "Every level line runs into the origin, so every value between minus one and one is waiting there. No single number can be close to all of them. There's no fix: this function can't be made continuous at the centre."

---

## S7. The shape of a set (~2.2 min) *[§2.2]*

**S7.1: Curves and connected sets**
- A **curve** is the range of a continuous `X(t)` on an interval; `A + tC` is a line; `(2 cos t, 3 sin t, t)` is an elliptical helix. A **loop** ends where it starts.
- **Connected:** any two points can be joined by a curve inside the set. Two blobs with a bridge: connected. Two islands: not.

**S7.2: Balls and interior points**
- **Open ball** of radius r about A: `‖X − A‖ < r`, its surface drawn dotted (not included).
- **Interior point:** some ball around it fits inside. The **Zoom Ball** debuts.
- Open square `0 < x, y < 1`: at (x, y) use the smallest of `x, y, 1 − x, 1 − y` as radius. The ball shrinks as the point slides toward an edge, but never reaches zero.
- Closed disk `x² + y² ≤ 1`: if `‖P‖ < 1`, the radius `1 − ‖P‖` works, by the triangle inequality `‖Q‖ ≤ ‖Q − P‖ + ‖P‖ < 1`.

**S7.3: Open, boundary, closed**
- **Open:** every point is interior.
- **Boundary point:** every ball around it holds points in and points out. A set and its complement share their boundary.
- **Closed:** contains all its boundary points. The **closure** is the set plus its boundary.
- Side by side: the open square (dotted edge, edge points red when probed) and the closed square (solid edge).
- Result card: *the complement of an open set is closed, and the complement of a closed set is open*.

**S7.4: Bounded, and keeping limits**
- **Bounded:** fits inside some ball about the origin. The open unit disk is bounded; the solid cylinder `x² + y² < 1` in ℝ³ is open but runs off forever up and down.
- Result card: *a sequence in a closed set can only converge to a point of that set*. A sequence in the open square marches to a corner that isn't there (red); the same sequence in the closed square lands on a point that is.

---

## S8. Highest and lowest (~2 min) *[§2.2]*

**S8.1: The Extreme Value Theorem**
- Result card: *a continuous function on a closed and bounded set reaches a maximum and a minimum*.
- Why each word matters, three red failures:
  - not closed: on (0, 1), `1/x` shoots up forever, and `x` creeps toward 1 and 0 without reaching either;
  - not bounded: on the whole plane, `f(x, y) = x` has no top.

**S8.2: Why it's true: halving cubes**
- Suppose f were unbounded: points X₁, X₂, … with `|f(Xₖ)| > k`.
- **Halving Cubes:** the set sits in finitely many unit cubes, so one holds infinitely many of the points. Halve it; one half-cube still does. Again, and again: the cubes close in on a single point Y.
- Pick one point from each cube: they converge to Y. Y is in the set, because the set is closed. Continuity says f near Y stays near f(Y), yet these values run off to infinity. Contradiction: f is bounded.
- Bounded values have a least upper bound M (a basic fact about real numbers). Points with values creeping up to M, halved down the same way, close in on a point where `f = M`.
  - VO: "Closed and bounded is exactly what lets us trap a sequence: bounded so a finite set of boxes covers it, closed so the point we trap is still in the set."

**S8.3: A bonus: the Intermediate Value Theorem, upgraded**
- On a connected set, take points A and B with `f(A) < y < f(B)`. Join them by a curve; f along the curve is an ordinary continuous function of one variable, so it hits y somewhere.

---

## S9. Uniform continuity (~1 min) *[§2.2]*

**S9.1: One δ for everywhere**
- Continuity lets δ depend on the point. **Uniform continuity** asks for one δ that works at every point at once. The **Tolerance Game** with a ball that may not change size as it slides around the domain.
- Failure: `‖X‖²`. At `(1000, 0)` and `(1001, 0)`, inputs one unit apart, outputs 2001 apart. Far enough out, no fixed δ is small enough.
- Result card: *continuous on a closed, bounded set means uniformly continuous*. `xy` on the closed unit square is an instance.
  - VO: "Closed and bounded again. It rules out the runaway at infinity and the trouble at a missing edge, and then one precision serves the whole set."

---

## S10. Coordinates that fit the shape (~2.3 min) *[§2.3]*

**S10.1: Polar**
- `x = r cos θ`, `y = r sin θ`, `r = √(x² + y²)`.
- The **Coordinate Morph:** the polar map `F(r, θ) = (r cos θ, r sin θ)` bends a rectangle `a ≤ r ≤ b, α ≤ θ ≤ β` into a sector of an annulus. Three rectangles, three sectors.

**S10.2: Cylindrical**
- Polar in the floor, z unchanged. `(√2, √2, 3)` becomes `(2, π/4, 3)`.
- The box `1 ≤ r ≤ 2, 0 ≤ θ ≤ π, 3 ≤ z ≤ 4` morphs into half a thick ring. In x, y, z the same region needs `y ≥ 0, 1 ≤ x² + y² ≤ 4, 3 ≤ z ≤ 4`. Extend θ to 2π and the ring closes.
  - VO: "In the right coordinates, a curved region is just a box. That will matter a lot once we start integrating."

**S10.3: Spherical**
- ρ is distance to the origin, φ the angle down from the positive z-axis, θ the same as in polar. `x = ρ sin φ cos θ`, `y = ρ sin φ sin θ`, `z = ρ cos φ`.
- Sphere of radius 3: just `ρ = 3`.
- Pause beat: *the cone `z = √(x² + y²)`: what does it look like in spherical coordinates?* A 4 s countdown ring.
- Answer: in the plane y = 0 the cone is `z = |x|`, so every point on it makes 45° with the z-axis: `φ = π/4`, with ρ and θ free.
- The upper half of the shell between radii 1 and 3 (inner surface left out, dotted): `1 < ρ ≤ 3, 0 ≤ φ ≤ π/2`.

---

## S11. Outro (~40 s)

**S11.1: What a function of several variables is**
- Three cards light in turn:
  - *pictures*: graphs and level sets, curves, arrow fields
  - *continuity*: the tolerance game, one component at a time, built up from simple pieces
  - *closed and bounded*: a highest point, a lowest point, one δ for everywhere
- The cold-open surface returns, its crease at the centre glowing red.
  - VO: "Lists of numbers in, lists of numbers out. Pictures for each shape of function. Continuity, the same promise as ever, now checked from every direction. And on closed, bounded sets, that promise guarantees a highest point and a lowest one."
- The title card: *Close Enough*.

---

## Appendix A: Accuracy notes and production flags
- [ ] **The cold-open discontinuity (S0, S6.2)** is not stated in the source, which only finds the level sets. It follows directly from them and is correct: along `y = mx` the value is `(1 − m²)/(1 + m²)`, so every value in [−1, 1] (−1 only on the y-axis) appears in every ball around the origin. Machine-checked at m = 0, 1, √3, 1/√3.
- [ ] **The ε = 1/2 argument (S6.2)** is our own, and complete: 1 and −1 are 2 apart, so no number is within 1/2 of both.
- [ ] **Counterexamples for the Extreme Value Theorem (S8.1)** and **‖X‖² not uniformly continuous (S9.1)** come from the exercises, not the main text. They are correct and get no source label. The source's version of the second uses points whose outputs differ by more than 10⁶⁰; ours uses (1000, 0) and (1001, 0), difference 2001.
- [ ] **The connected Intermediate Value Theorem (S8.3)** is from the exercises. The source's statement there has a typo (`f : D → ℝⁿ`); it should be `f : D → ℝ`. Say "number-valued" in the VO.
- [ ] **Uniform continuity on closed, bounded sets (S9.1):** the source only outlines the proof in an exercise. Show the statement and the instance only.
- [ ] **The least upper bound step (S8.2)** rests on the completeness of the real numbers. Call it "a basic fact about real numbers", not a theorem to be proved.
- [ ] **The linear-continuity proof in the source** writes `L : ℝᵐ → ℝⁿ` (dimensions swapped). Harmless; on screen use `ℝⁿ → ℝᵐ` throughout.
- [ ] **Spherical θ:** the source defines it as the angle between the half-plane through the z-axis and the point, and the xz-plane. Say "the same θ as polar coordinates", which is equivalent.
- [ ] **Example and exercise material** (the matrix check, the c = 0 level set, the cone) gets no source label on screen.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| ℝⁿ, ℝᵐ | "R n", "R m" |
| `F : D ⊂ ℝⁿ → ℝᵐ` | "F, from a set D in R n, to R m" |
| `F ∘ G` | "F after G" |
| `‖X‖`, `‖C‖` | "the norm of X", "the norm of C" |
| ε, δ | "epsilon", "delta" |
| ρ, φ, θ | "rho" (ROH), "phi" (FYE), "theta" |
| `∂D` | "the boundary of D" |
| closure of D | "the closure of D" (never "D bar") |
| `e^(xz + y²)` | "e to the x z plus y squared" |
| π/4 | "pi over four" |
| Cauchy–Schwarz | "KOH-shee SHVARTS" |
| paraboloid | "puh-RAB-oh-loyd" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "the next video", "theorem 2.x", "example", "exercise", "problem 2.x" or "figure".
- Write numbers as they should be spoken ("one over the square root of thirty-nine").
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
close-enough/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (vector kit + surfaces, fields, balls, rings), app.js, index.html
  narration/main/        # one FNN.txt per frame, {sK} cues, <gap 4> for pause beats
  deck/                  # scenes/fNN.js (generated), lib/, sfx/, audio/, index.html
  tools/                 # tts.mjs, check-tags.mjs, gen-scenes.mjs, build-index.mjs
```
- **Reuse:** the vector kit `draw.js` (grid, arrows, points, `iso()` 3-D view, inline colour markup), the generated-scene pipeline (`gen-scenes.mjs` + `G.ANIM.auto`), the player, TTS and tag-check tools, the SFX set, and the 4 s countdown ring (three pause beats: S2.4, S3.3, S10.3).
- **New draw-kit pieces:**
  - wireframe surfaces over a grid in `iso()` view (`x² + y²`, the cold-open crease surface, the flat sheet), with a hole marker
  - contour rings on the floor and their lifted copies
  - arrow fields (sampled grid of arrows, scaled)
  - ε band and δ ball (amber and blue, with dotted "not included" edges)
  - nested halving grid for the Extreme Value Theorem
  - polar/cylindrical/spherical diagrams and a rectangle-to-sector morph (needs a path interpolation, not just a fade)
- Voice: Clyde on `eleven_v4` for the final render, with `eleven_v3` for test narration. ~0.6 s frame gaps.

## Appendix D: Open decisions
- **Title.** "Close Enough" is the working title. Alternatives: "Many In, Many Out", "The Crease at the Centre", "Level Sets and Limits".
- **Length.** ~19 min is at the top of the series' range. If it should be two videos, the natural cut is after S6 ("Pictures and Continuity", ~11 min, ending on the cold-open payoff) and S7–S11 ("Closed, Bounded, and Curved Coordinates", ~8 min, with a short recap).
- **Proof depth.** S8.2 (the halving-cubes proof) can shrink to a result card plus a 10 s animation, saving ~50 s.
- **Optional payoff.** The exercises sketch a proof of the Fundamental Theorem of Algebra from the Extreme Value Theorem (`1/|p(z)|` would have a maximum, so `|p|` a nonzero minimum, which can always be pushed lower). It is a striking ~1.5 min application but needs complex numbers. By default it is left out.
- **Outro tease.** By default there is none, so the video stands alone.
