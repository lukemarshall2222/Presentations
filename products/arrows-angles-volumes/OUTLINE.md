# Arrows, Angles, Volumes
### Vectors and matrices: lists of numbers that add, measure, and fill space
*An explainer for Chapter 1, "Vectors and matrices", of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017), book pp. 1–62 (PDF pp. 10–71)*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It makes no callbacks to other videos. Everything it needs is introduced on screen.
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "the next/previous chapter", "Theorem 1.x", "Example 1.x", "Problem 1.x" or "Figure 1.x". Section tags like *[§1.6]* in this outline are production notes only. Named results (Cauchy–Schwarz, the triangle inequality, the Law of Cosines, the Intermediate Value Theorem) are named, never numbered.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~28 min by section estimates (17 sections, ~50 storyboard frames). Narration usually comes in shorter. See Appendix D for a two-part split. |
| **Assumed audience** | Someone who has done single-variable calculus and basic trigonometry. No linear algebra is assumed: vectors, matrices and determinants are all built from scratch. |
| **Thesis** | A list of numbers is a vector. Scaling and adding them gives linear combinations. Asking whether a combination can vanish gives independence. The dot product gives length and angle in any number of dimensions, even where no picture is possible. Then one question has exactly one answer: which function of n vectors is linear in each, vanishes when two are equal, and gives 1 on the unit vectors? The answer is the determinant, and it turns out to be signed volume. Linear functions become matrices, and the cross product falls out of the determinant. |
| **One-line answer** | Every linear object is pinned down by what it does to the unit vectors E₁, …, Eₙ. A linear function is a dot product `C · U`. A linear map is a matrix whose columns are `F(Eⱼ)`. The determinant, the one function that is multilinear, alternating and normalised, equals `n!` times the signed volume of a simplex. |

**Terminology (say each once, when it first appears):**
- **Vector:** an ordered list of numbers, `U = (u₁, …, uₙ)`. Its entries are its **components**. **ℝⁿ** is the set of all of them, "n-dimensional space". The **zero vector** is `0`.
- **Scalar:** an ordinary number, as opposed to a vector.
- **Linear combination** `aU + bV + …`; **span** (all combinations); **trivial** combination (all coefficients zero).
- **Linearly independent:** only the trivial combination gives `0`. **Dependent** otherwise.
- **Linear function:** `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`. **Bilinear:** linear in each of two vectors. **Multilinear:** linear in each of several.
- **Norm** `‖U‖`, the length. **Unit vector:** norm 1. **Dot product** `U · V`. **Orthogonal:** dot product 0. **Orthonormal set:** pairwise orthogonal unit vectors. **Standard basis** E₁, …, Eₙ.
- **k-dimensional plane** `U + t₁U₁ + … + tₖUₖ`; a **hyperplane** has k = n − 1.
- **Determinant** `det(V₁, …, Vₙ)`; **permutation**; **signature** `s(p) = ±1`; **orientation** (positive or negative).
- **Simplex** (a triangle, a tetrahedron, …); **parallelepiped**; **signed volume**.
- **Matrix** (k × n), **matrix product**, **identity matrix** Iₙ, **inverse** M⁻¹.
- **Cross product** `V × W`; **flux** (volumetric flow rate).
- **Notation:** use the standard notation on screen, always with a plain-English subtitle the first time. Vectors are capital letters (U, V, W), numbers are lower case, and E₁, …, Eₙ are the unit vectors.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards, a faint coordinate grid. Numbers and formulas are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** plain numbers, coordinates, axes, the grid
  - 🟦 **Blue:** vectors, both as arrows and as points
  - 🟧 **Amber:** scalars and coefficients (the `a`, `b`, `c`, `t` in a combination)
  - 🟩 **Teal:** measurement: norms, dot products, angle arcs, right-angle marks
  - 🟪 **Lilac:** linear functions and matrices (the "machines")
  - 🟨 **Gold:** the determinant and **positive** orientation or volume
  - 🟥 **Red:** **negative** orientation, dependence (a collapse to a line or to zero), and failure
  - ✅ **Green ✓:** a checked answer
- **Motion rules:**
  - One new idea per beat.
  - Formulas morph in place; never cut.
  - Every definition is followed at once by a worked instance with real numbers.
  - Never more than ~3 lines of formal definition on screen at once.
  - Above three dimensions, show the list of numbers and the algebra, never a fake picture.

### Recurring motifs
1. **List, Point, Arrow.** `(3, 5)` appears three ways at once: as a list, as a dot on the grid, and as an arrow from the origin.
   - From S6 on, past three dimensions, the dot and the arrow fade and only the list remains.
   - Caption: *the algebra keeps going where the pictures stop*.
2. **The Skewed Grid.** Two vectors C and D lay down a slanted grid, and reaching a point means counting steps along it.
   - If C and D are dependent, the grid collapses onto a single red line and most of the plane becomes unreachable.
   - It returns in 3-D for three vectors (S6), and as the parallelogram cell whose area is the determinant (S11).
3. **The Linear Machine.** A lilac box with an input slot and an output slot.
   - Feed it E₁, E₂, …, Eₙ and its outputs are written on its side. Those outputs decide everything it does.
   - The same move proves four results: `ℓ = px + qy` (S2), `ℓ = C · U` (S4), `F(V) = MV` (S12), and the cross product (S15).
4. **Clear a Component.** A row of number cells. "Subtract a multiple of one vector from another", and one cell drops to 0 with a click.
   - It is the engine of three proofs:
     - two independent vectors reach every point (S2)
     - n + 1 vectors in ℝⁿ are dependent (S6)
     - fewer than n vectors always have a common perpendicular (S8)
5. **Shrink to a Unit.** A vector slides along its line to length 1 (a teal tick at 1). This is how both dot-product inequalities are proved (S4, S7).
6. **The Three Rules card.** A gold card with three rules:
   - (i) *linear in each vector*
   - (ii) *two equal vectors give 0*
   - (iii) *det(E₁, …, Eₙ) = 1*
   - It is built in S9. Two of its consequences (*a swap flips the sign*, *dependent gives 0*) hang under it as tags, and it returns in S11 when signed volume turns out to obey the same three rules.
7. **The Signed Box.** A parallelogram (or, in 3-D, a parallelepiped) on two (or three) arrows, filled gold when the ordered list is positively oriented and red when it is negative.
   - Swapping two edges flips the colour, and the det value is shown inside the box.

### Running examples (all from the chapter; arithmetic checked by hand)
- **Sum:** `(3, 5) + (7, 2) = (10, 7)`, the fourth corner of a parallelogram.
- **Combination:** `(5, 3) = 4(1, 1) − (−1, 1)`.
- **Dependent pair:** `(1, 2)` and `(2, 4)`: `2(1, 2) − (2, 4) = 0`.
- **A linear function from two values:** `ℓ(1, 1) = 5`, `ℓ(−1, 1) = −1` gives `ℓ(x, y) = 3x + 2y`, that is `(3, 2) · (x, y)`.
- **Norms:** `‖(1, 2)‖ = √5`. `(√2/2, √2/2)` is a unit vector.
- **Angle:** `(1, 2)` and `(3, 1)`: the dot product is 5 and the norms are √5 and √10, so `cos θ = 1/√2` and θ = 45°. *(Pause beat, S4.)*
- **Cauchy–Schwarz check:** `(1, 1, 0) · (0, 1, 1) = 1` and `(1, −1, 0) · (0, 1, 1) = −1`, both at most `√2 · √2 = 2` in size.
- **A combination in ℝ⁵:** `U = (3, 7, 6, 9, 4)`, `V = (2, 7, 0, 1, −5)`, `2U + 3V = (12, 35, 12, 21, −7)`.
- **Four in ℝ³ must depend:** `2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0`.
- **Orthonormal set in ℝ⁴:** `Vⱼ = ½Qⱼ` with
  - `Q₁ = (1, 1, 1, 1)`
  - `Q₂ = (1, 1, −1, −1)`
  - `Q₃ = (1, −1, 1, −1)`
  - `Q₄ = (−1, 1, 1, −1)`
  - Then `(1, 2, 3, 4) = 5V₁ − 2V₂ − V₃ + 0V₄`, each coefficient being a dot product: 5, −2, −1, 0.
- **Signatures:** `s(312) = +1` (two swaps); `s(15342) = −1` (one swap).
- **2 × 2 determinant:** columns `(2, −2)` and `(5, 1)`: `2·1 − (−2)·5 = 12`.
- **3 × 3 determinant:** rows `(0, 1, 2)`, `(5, 6, 7)`, `(−1, 3, 2)`: `0 − 1·(10 + 7) + 2·(15 + 6) = 25`.
- **The hero tetrahedron:** vertices `0, (1, 1, 3), (2, 4, 1), (5, 2, 2)`. Its det is `1·6 − 2·(−4) + 5·(−11) = −41`, so its signed volume is `−41/6` and the parallelepiped's is `−41`. It is set up in the cold open and paid off in S11.
- **Parallelogram area:** corners `(0, 0), (1, 3), (2, 1), (3, 4)`: `|1·1 − 3·2| = 5`. *(Pause beat, S11.)*
- **Matrix times vector:** `[[1, 2], [3, 4]]` times `(−1, 1)` gives `(1, 1)`.
- **Order matters:** with `K = [[1, 2], [3, 4]]` and `L = [[1, −1], [−3, 4]]`, `KL = [[−5, 7], [−9, 13]]` but `LK = [[−2, −2], [9, 10]]`.
- **A plane from a point and a normal:** `U = (1, 2, 3)`, `N = (2, 6, −3)`: `2(x − 1) + 6(y − 2) − 3(z − 3) = 0`, or `z = −5/3 + (2/3)x + 2y`.
- **Cross products of the axes:** `i × j = k`, `j × k = i`, `k × i = j`.
- **Flux through a triangle:** fluid velocity `U = (1, 1, −2)`.
  - (a) `V = (2, 2, −4) = 2U`: the flux is 0, because the flow runs along the triangle.
  - (b) `V = (1, 0, 0)`, `W = (3, 2, 1)`: `V × W = (0, −1, 2)`, `U · (V × W) = −5`, so the flux through the triangle is `−5/2`.

---

## S0. Cold open (~50 s)

**S0.1: Numbers that come in groups**
- A globe. A pin drops and shows two numbers (latitude, longitude). The pin lifts off the surface and gains a third (altitude).
- A box of gas shows density and temperature, then the proportions of oxygen and nitrogen: four numbers, five.
  - VO: "To pin down a place, or the state of a gas, one number is never enough. You need a list."

**S0.2: A question with a sign in it**
- A tetrahedron spins in, with one corner at the origin and the others at `(1, 1, 3)`, `(2, 4, 1)`, `(5, 2, 2)`.
- A `?` hovers over it: *volume?*
- Beside it, three columns of numbers drop into a 3 × 3 grid, and a gold machine prints `−41/6`.
  - VO: "Here's a volume, from nine numbers and one formula. The answer comes out negative, and that minus sign means something. By the end, you'll know where the formula comes from and what the sign is telling you."

---

## S1. Vectors in the plane (~2 min) *[§1.1]*

**S1.1: A pair of numbers**
- `U = (u₁, u₂)`, with "components" labelled under each entry. The set of all such pairs is ℝ².
- **List, Point, Arrow** debuts: `(3, 5)` is a dot, then an arrow from the origin.

**S1.2: Two operations**
- Scaling: `cU = (cu₁, cu₂)`.
  - Picture: cU slides along the line through 0 and U, |c| times as far. For c < 0 it flips to the opposite ray.
- Adding: `U + V = (u₁ + v₁, u₂ + v₂)`.
  - Picture: `(3, 5) + (7, 2) = (10, 7)`. The four points 0, U, V, U + V form a parallelogram.
  - The side from V to V + U is a copy of U: the same arrow, moved. That is a second way to draw a vector.
- The zero vector, `−U`, and the difference `V − U`.

**S1.3: The usual rules**
- Five rules tick in, each with a one-line check:
  - commutative
  - associative
  - two distributive laws
  - additive inverse
  - VO: "Everything you'd hope is true about adding and scaling is true, because it's true for each component separately."
- A note fades in: *above three dimensions there are no pictures, but these rules still hold, and they're what does the work*.

---

## S2. Combinations, independence, and linear functions (~2.5 min) *[§1.1]*

**S2.1: Linear combinations**
- `aU + bV`, with a and b in amber. Demo: `(5, 3) = 4(1, 1) − (−1, 1)`. The arrows chain tip to tail on the grid.
- `(x, y) = x(1, 0) + y(0, 1)`: every vector is a combination of the two axis vectors.
- Question card: *can any two vectors reach every point?*

**S2.2: Independent or not**
- Definition: only `0U + 0V` gives the zero vector.
- `(1, 0)` and `(0, 1)` pass.
- `(1, 2)` and `(2, 4)` fail, since `2(1, 2) − (2, 4) = 0`. On screen they lie on one line, and the **Skewed Grid** collapses to a red line.
  - VO: "Dependent means one is just a stretched copy of the other. Together they can only reach a line."

**S2.3: Two independent vectors reach everything, once**
- The **Skewed Grid** on C and D: any point U sits at exactly one grid address `(a, b)`.
- A proof sketch with **Clear a Component**:
  - Neither vector is 0.
  - One of them has a nonzero first component.
  - Subtract a multiple of it from the other, which zeroes that other vector's first component.
  - Then clear the second component the same way.
  - What remains is a pair pointing along the axes, and those reach everything.
- Uniqueness: two addresses for the same point would subtract to a nontrivial combination equal to 0, which independence rules out.

**S2.4: Linear functions**
- The **Linear Machine** debuts: a number-valued box with `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`.
- Feed it E₁ = (1, 0) and E₂ = (0, 1), which output p and q. Then `ℓ(x, y) = ℓ(xE₁ + yE₂) = px + qy`.
- Result card: *a function from ℝ² to ℝ is linear exactly when it's px + qy*.
- Demo: `ℓ(1, 1) = 5` and `ℓ(−1, 1) = −1` give two equations, p + q = 5 and −p + q = −1, so `ℓ = 3x + 2y`.
  - VO: "A linear function is completely decided by what it does to the two axis vectors. Two numbers, and you know it everywhere."

---

## S3. Length and the dot product (~2.5 min) *[§1.2]*

**S3.1: Norm**
- `‖U‖ = √(x² + y²)`, from Pythagoras on the right triangle 0, (x, 0), (x, y).
- `‖(1, 2)‖ = √5`; `(√2/2, √2/2)` has norm 1, so it is a **unit vector**.

**S3.2: Dot product**
- `U · V = u₁v₁ + u₂v₂`. It is distributive and commutative, and `U · U = ‖U‖²`.
- The linear-function result, restated: `ℓ(U) = C · U` with `C = (p, q)`. The demo becomes `ℓ(U) = (3, 2) · U`. The **Linear Machine** gets a label: *dot with C*.

**S3.3: An identity and an inequality**
- Expanding `(U − V) · (U − V)` gives `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`.
- The left side is never negative, so `U · V ≤ ½‖U‖² + ½‖V‖²`.
- Sharpen it with **Shrink to a Unit**:
  - for unit vectors the right side is 1;
  - scale any U and V to unit length and the bound becomes `U · V ≤ ‖U‖‖V‖`.
  - VO: "A weak bound, made sharp by one trick: shrink both vectors to length one first."

---

## S4. What the dot product measures (~2 min) *[§1.2]*

**S4.1: It doesn't care how you turn the axes**
- The axes rotate to a new perpendicular pair x′, y′. Every point's distance to 0 is unchanged.
- The identity from S3.3 holds in both coordinate systems, and three of its four terms are lengths, which don't change. So the fourth term, `2U · V`, can't change either.
  - VO: "The dot product was defined with coordinates, but it doesn't depend on them. That's a hint it's measuring something real."

**S4.2: The angle**
- Turn the axes so the new x′ axis runs along U. Then `U = (‖U‖, 0)` and `V = (‖V‖cos θ, ‖V‖sin θ)`.
- The dot product becomes `U · V = ‖U‖‖V‖cos θ`, with a teal angle arc.
- **Orthogonal:** the dot product is 0 exactly when θ = π/2. A right-angle mark appears.
- **Law of Cosines** falls out of the identity: `c² = a² + b² − 2ab cos θ`.

**S4.3: Pause beat**
- *Your turn:* the angle between `(1, 2)` and `(3, 1)`? A 4 s countdown ring.
- Answer: `5 / (√5 · √10) = 1/√2`, so θ = 45°.

---

## S5. Functions of two vectors (~1 min) *[§1.3]*

**S5.1: Bilinear**
- A two-slot **Linear Machine**: fix either input and the box is linear in the other.
- `u₁v₁` is bilinear, checked on screen.
- Result card: *every bilinear function is* `e u₁v₁ + f u₁v₂ + g u₂v₁ + h u₂v₂`. The proof is the one-slot result applied twice.
- Two examples:
  - the dot product (`e = h = 1`)
  - `u₁v₂ − u₂v₁`, which gets a gold outline and a tag: *we'll meet this one again*
  - VO: "Hold on to that second one. It's going to turn out to measure area."

---

## S6. n dimensions (~2.5 min) *[§1.4]*

**S6.1: Longer lists**
- `U = (u₁, …, uₙ)`, ℝⁿ. Scaling and adding work entry by entry, and the same rules hold.
- **List, Point, Arrow** in ℝ³, then ℝ⁵: the picture fades and only the list remains.
- Demo: `2U + 3V = (12, 35, 12, 21, −7)` in ℝ⁵.
- Span, independence, and E₁, …, E₄ in ℝ⁴.
- k-dimensional planes `U + t₁U₁ + … + tₖUₖ`; a hyperplane when k = n − 1.

**S6.2: Too many vectors must depend**
- Result card: *any n + 1 vectors in ℝⁿ are dependent*.
- Proof by induction, with **Clear a Component**:
  - n = 1 is immediate.
  - For larger n, if every last component is 0, drop it and use the case n − 1.
  - Otherwise use one vector to clear the last component of all the others. That leaves n vectors in ℝⁿ⁻¹, which are dependent by induction. Undo the clearing to get a dependence among the originals.
- Demo: `2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0`.
- A 3-D picture: three vectors in one plane (red, dependent) beside three that are not (blue).

**S6.3: n independent vectors are coordinates**
- Result card: *n independent vectors in ℝⁿ reach every X, in exactly one way*.
  - Proof: X and the n vectors make n + 1 vectors, so they are dependent. X's coefficient in that dependence can't be 0, so divide by it.
- Linear functions on ℝⁿ: the **Linear Machine** is fed E₁, …, Eₙ and gives `ℓ(U) = c₁u₁ + … + cₙuₙ`.
- Bilinear functions on ℝⁿ: combinations of the products `uⱼvₖ`.

---

## S7. Measuring in n dimensions (~2.5 min) *[§1.5]*

**S7.1: Norm and dot, again**
- `‖U‖ = √(u₁² + … + uₙ²)`, and `U · V = u₁v₁ + … + uₙvₙ`. The identity `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V` carries over word for word.
- `ℓ(U) = C · U` in ℝⁿ.

**S7.2: Cauchy–Schwarz**
- `|U · V| ≤ ‖U‖‖V‖`, checked on the two ℝ³ examples (1 and −1, both at most 2 in size).
- The proof is drawn:
  - For a unit vector U, `0 ≤ ‖V − (U · V)U‖²`. The vector `V − (U · V)U` is drawn as what's left of V after removing its part along U.
  - Expanding gives `(U · V)² ≤ ‖V‖²`.
  - Then **Shrink to a Unit** handles any U.
- Equality holds only when one vector is a multiple of the other. Caption only.

**S7.3: The triangle inequality and the angle**
- `‖U + V‖ ≤ ‖U‖ + ‖V‖`, from Cauchy–Schwarz in one line. A triangle shows the short side is never longer than the detour.
- The reversal: in ℝⁿ there is no protractor, so the angle is *defined* by `cos θ = U · V / (‖U‖‖V‖)`. Cauchy–Schwarz is what keeps that number between −1 and 1.
  - VO: "In the plane, we measured an angle and found the dot product. In n dimensions we turn it around: the dot product defines the angle. And Cauchy–Schwarz is exactly what makes that legal."
- The Law of Cosines in ℝⁿ, on a triangle 0, U, V.

---

## S8. Orthonormal sets (~1.5 min) *[§1.5]*

**S8.1: Perpendicular unit vectors**
- Definition: pairwise orthogonal, each of norm 1. The standard basis is one such set.
- The Q-vectors in ℝ⁴: `Q₂ · Q₃ = 1 − 1 − 1 + 1 = 0`, each has norm 2, and `Vⱼ = ½Qⱼ`.

**S8.2: There are always more**
- Result card: *fewer than n vectors in ℝⁿ always have a nonzero vector perpendicular to all of them*. The proof is an induction using **Clear a Component** on a system of equations; caption only.
- Building a set: pick V₁, find V₂ ⟂ V₁, find V₃ ⟂ both, and so on, then **Shrink to a Unit**.

**S8.3: Coordinates for free**
- Orthonormal vectors are independent: dot a dependence with Vᵢ and only cᵢ survives.
- `X = (V₁ · X)V₁ + … + (Vₙ · X)Vₙ`: each coefficient is just a dot product.
- Demo: `(1, 2, 3, 4) = 5V₁ − 2V₂ − V₃`. The four dot products tick in as 5, −2, −1, 0.
  - VO: "With an orthonormal set, finding coordinates needs no equations at all. One dot product each."

---

## S9. The determinant (~3.5 min) *[§1.6]*

**S9.1: Three rules**
- The **Three Rules** card is built:
  - (i) *linear in each vector*
  - (ii) *two equal vectors give 0*
  - (iii) *det(E₁, …, Eₙ) = 1*
  - VO: "Before any formula, here's what we want: a number from n vectors that's linear in each one, that's zero when two of them are the same, and that's one on the unit vectors."

**S9.2: Three consequences**
- **A swap flips the sign.** Expand `0 = det(U + V, U + V)` into four terms. Two of them vanish, which leaves `det(U, V) = −det(V, U)`.
- **Dependent gives 0.** Write V₁ as a combination of the others and expand. Every term has a repeated vector, so every term is 0.
- **Independent gives non-zero.** Write each Eᵢ in terms of the Vⱼ and expand `det(E₁, …, Eₙ) = 1`. It comes out as a multiple of `det(V₁, …, Vₙ)`, which therefore can't be 0.
- These hang under the card as tags.

**S9.3: The rules force a formula**
- Write each column as a combination of the unit vectors and expand by linearity, one column at a time. The terms branch like a tree.
- Terms with a repeated Eₖ die by rule (ii). Only **permutations** of E₁, …, Eₙ survive, and each of those is ±1 by swaps and rule (iii).
- The **signature**:
  - `s(p) = (−1)^(number of swaps)`, defined cleanly by comparing `∏(x_{pᵢ} − x_{pⱼ})` with `∏(xᵢ − xⱼ)`.
  - One swap flips one more factor than it flips back, so its signature is −1.
  - `s(312) = +1` (two swaps); `s(15342) = −1` (one swap).
- The formula: `det = Σₚ s(p) v_{p₁1} v_{p₂2} ⋯ v_{pₙn}`, one term per permutation.
- It satisfies all three rules. So the rules and the formula pin down the same, single function.

**S9.4: Small cases**
- 2 × 2: `v₁₁v₂₂ − v₂₁v₁₂`. Demo: columns (2, −2), (5, 1) give 12. A callback: it is the bilinear `u₁v₂ − u₂v₁` from S5.
- 3 × 3: six terms, then expansion along the first row. Demo: 25.
- Matrix notation: `M = [V₁ V₂ ⋯ Vₙ]`, `det M`.

---

## S10. Orientation (~1.5 min) *[§1.6]*

**S10.1: The sign of the determinant**
- An independent ordered list is **positively oriented** when det > 0 and negatively when det < 0.
- E₁, …, Eₙ is positive. E₁, …, −Eₙ is negative.
- **Signed Box** in 2-D: (E₁, E₂) is gold; swap them and it turns red.

**S10.2: You can't wiggle across**
- Two arrows deform continuously (a "deformation") while staying independent. The det meter moves but never hits 0, so by the Intermediate Value Theorem its sign never changes.
- Result card: *every positive list can be deformed into E₁, …, Eₙ; every negative one into E₁, …, −Eₙ*. Only the 2-D case is animated; the proof is caption only.
  - VO: "So there are exactly two kinds of ordered frames, and you can't slide one into the other without flattening it on the way. That's what the sign is recording."

---

## S11. Signed volume (~2.5 min) *[§1.7]*

**S11.1: Simplices**
- Points `c₁V₁ + … + cₖVₖ` with all cᵢ ≥ 0 and their sum at most 1.
- Pictures: a triangle in ℝ², a solid tetrahedron in ℝ³, and a triangle standing in ℝ³.
- Faces: drop one vertex.
- Volume = (volume of a face) × (distance to the opposite vertex) ÷ n. This generalises "½ base × height" and "⅓ base × height".
- **Signed volume** S: the volume, with a minus sign when the ordered list is negatively oriented.

**S11.2: It obeys the Three Rules**
- The **Three Rules** card returns, and signed volume is checked against it:
  - (i) signed distance from a hyperplane is linear (reflecting a point flips its sign), so S is linear in each vector;
  - (ii) two equal edges flatten the simplex, so S = 0;
  - (iii) the unit simplex has volume 1/n!, so `n! S(E₁, …, Eₙ) = 1`.
- The rules pin down one function, so `n! S = det`, that is `S(V₁, …, Vₙ) = det(V₁, …, Vₙ) / n!`.
  - VO: "Volume, with its sign, follows the same three rules. And only one function does. So signed volume *is* the determinant, divided by n factorial."
- The argument is sketched, not proved line by line; caption it *argument sketched*.

**S11.3: The payoff**
- The cold-open tetrahedron returns: `det = 1·6 − 2·(−4) + 5·(−11) = −41`, so S = −41/6. The **Signed Box** goes red: this ordering of the corners is negatively oriented.
- The parallelepiped on the same three edges: −41.
- Triangle area in 2-D: `½|u₁v₂ − u₂v₁|`, which is the bilinear function from S5 again.

**S11.4: Pause beat**
- *Your turn:* the area of the parallelogram with corners `(0, 0), (1, 3), (2, 1), (3, 4)`? A 4 s countdown ring.
- Answer: `|1·1 − 3·2| = 5`.

---

## S12. Linear functions are matrices (~2.5 min) *[§1.8]*

**S12.1: From ℝⁿ to ℝᵏ**
- The **Linear Machine** now outputs vectors. Feed it E₁, …, Eₙ and it outputs columns M₁, …, Mₙ. Then `F(V) = v₁M₁ + … + vₙMₙ`.
- Stack the columns into a k × n **matrix**: column j is F(Eⱼ).
- **MV**: the i-th entry is row i dotted with V. Demo: `[[1, 2], [3, 4]](−1, 1) = (1, 1)`.
  - VO: "Write down where the unit vectors go, side by side, and you've written down the whole function."

**S12.2: An algebra of machines**
- cF, F + G and G ∘ F are all linear, which gives cM, M + N and the **product** NM.
- The (i, j) entry of NM is row i of N dotted with column j of M. A row and a column light up together.
- `KL ≠ LK`: both products appear side by side. Matrix multiplication is not commutative, because doing G then F is not doing F then G.
- Iₙ, the identity: `IₙV = V`.

---

## S13. Square matrices and inverses (~1.5 min) *[§1.8]*

**S13.1: One-to-one exactly when onto**
- Result card, for an n × n matrix M: *if MV = 0 only for V = 0, then every W is MU for some U, and the converse holds too*.
  - The **Linear Machine** shows it: MV = 0 only for V = 0 means the columns ME₁, …, MEₙ are independent, and n independent vectors reach everything.
- Then F has an inverse, which is linear too, and its matrix is **M⁻¹**.
- Two facts on a card: `det(AB) = det A · det B`, and `det(M⁻¹) = 1 / det M`.
- A connection, drawn from what came before: invertible ⇔ independent columns ⇔ det ≠ 0.
  - VO: "For a square matrix, three questions have the same answer. Can you undo it? Are its columns independent? Is its determinant nonzero?"

---

## S14. Lines, planes and hyperplanes (~1.5 min) *[§1.9]*

**S14.1: Two ways to describe a plane**
- `U + cV` is a line; `U + sV₁ + tV₂` is a plane. The same formulas work in any dimension.
- Normal form: `N · (X − U) = 0`.
- Demo: `U = (1, 2, 3)`, `N = (2, 6, −3)`, giving `z = −5/3 + (2/3)x + 2y`. The plane tilts into place with the teal normal arrow standing on it.
- Hyperplanes in ℝⁿ: a point and a normal.
- Distance from V to the hyperplane: `N · (V − U)` for a unit N, which is the projection of V − U onto N.

---

## S15. The cross product (~2.5 min) *[§1.9]*

**S15.1: Born from a determinant**
- Fix V and W. Then `U ↦ det[U V W]` is linear in U, so the **Linear Machine** says it is a dot with some vector. That vector is named **V × W**: `det[U V W] = U · (V × W)`.
- The formula: `(v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)`. Mnemonic: the "determinant" with a top row `i, j, k`.
- `i × j = k`, `j × k = i`, `k × i = j`.

**S15.2: Properties, free from the determinant**
- V × W is orthogonal to V and to W: put U = V and two columns are equal, so the det is 0.
- `W × V = −V × W`: a swap flips the sign.
- The tetrahedron 0, U, V, W has signed volume `⅙ U · (V × W)`.

**S15.3: One volume, two areas, a flux**
- Four panels light in turn:
  - parallelepiped volume `|U · (V × W)|`
  - parallelogram area `‖V × W‖`
  - triangle area `½‖V × W‖`
  - **flux** `U · (V × W)`: the volume of fluid crossing the parallelogram per unit time
- The flux demo with `U = (1, 1, −2)`:
  - (a) V parallel to U: the arrows of fluid skim along the triangle, and the flux is 0.
  - (b) `V × W = (0, −1, 2)`, so the flux through the triangle is `½ · (−5) = −5/2`. The minus sign means the flow crosses against the triangle's orientation.
- A plane through three points: `N = (V − U) × (W − U)` and then `N · (X − U) = 0`.

---

## S16. Outro (~50 s)

**S16.1: One move, everywhere**
- The **Linear Machine** cycles through its four appearances:
  - linear function → *dot with C*
  - linear map → *matrix with columns F(Eⱼ)*
  - three rules → *the determinant*
  - `det[· V W]` → *V × W*
  - VO: "Over and over, the same move: decide what happens to the unit vectors, and linearity does the rest."

**S16.2: Close**
- The cold-open tetrahedron reappears with `−41/6` in gold-and-red, next to the title card *Arrows, Angles, Volumes*.
  - VO: "Lists of numbers, added and scaled. A dot product to measure them. And one function, forced by three rules, that turns out to be volume."

---

## Appendix A: Accuracy notes and production flags
- [ ] **Spelling.** The source writes "parallelopiped". On screen, use the standard "parallelepiped".
- [ ] **Signed volume (S11.2)** is an argument sketch in the source too: it relies on an inductive definition of n-volume and on signed distance being linear. Show it as a sketch, caption it *argument sketched*, and let the 2-D and 3-D numbers carry the weight.
- [ ] **Deformation result (S10.2)** is an outline in the source. Animate 2-D only and caption the general statement.
- [ ] **The "independent ⇔ det ≠ 0 ⇔ invertible" line (S13.1)** is a connection assembled from three results (the determinant's two consequences and the square-matrix result). It is correct, but it is not stated in one place in the source. Keep the wording as "three questions, one answer".
- [ ] **`det(AB) = det A det B` and `det(M⁻¹) = 1/det M`** are left to exercises in the source. State them; don't prove them.
- [ ] **Index convention.** In the determinant formula, `v_{kj}` is the k-th component of the j-th column. Keep that consistent on screen.
- [ ] **Example and exercise material** (the 45° angle, the parallelogram area) gets no source label on screen. Every running example's arithmetic has been checked by hand; see Running examples.
- [ ] **Rotating the axes (S4.1)** assumes a rotation preserves distance to the origin. Say so in the VO ("both sides are just the distance to the origin").

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| ℝ², ℝⁿ | "R two", "R n" |
| `U · V` | "U dot V" |
| `V × W` | "V cross W" |
| `‖U‖` | "the norm of U" (or "the length of U") |
| `Eⱼ` | "E j" |
| `uⱼvₖ` | "u j times v k" |
| `det` | "the determinant of" |
| `M⁻¹` | "M inverse" |
| `n!` | "n factorial" |
| θ, ℓ | "theta", "ell" |
| Cauchy–Schwarz | "KOH-shee SHVARTS" |
| parallelepiped | "pair-uh-lel-uh-PIE-ped" |
| simplex, simplices | "SIM-plex", "SIM-pli-seez" |
| orthonormal | "or-tho-NOR-mal" |
| bilinear, multilinear | "by-LIN-ee-er", "mul-tee-LIN-ee-er" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "the next/previous chapter", "theorem 1.x", "example", "exercise", "problem 1.x" or "figure".
- Write numbers as they should be spoken ("minus forty-one sixths").
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
arrows-angles-volumes/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (new kit: grid, arrows, matrices)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse:** the player, build-index, TTS and tag-check tools, the SFX set, and the 4 s countdown ring (for the two pause beats).
- **New draw-kit pieces:**
  - coordinate grid with arrows and labelled points (2-D), plus a light oblique 3-D projection for ℝ³ scenes
  - the skewed grid (and its collapse to a line)
  - number-cell rows for vectors in ℝⁿ, with a "clear a component" zeroing animation
  - the Linear Machine box (one slot and two slots)
  - matrix brackets with row and column highlighting
  - the Three Rules card with hanging tags
  - the Signed Box (parallelogram and parallelepiped, gold or red)
  - simplex drawings (triangle, tetrahedron)
  - a permutation expansion tree for S9.3
  - a fluid-flow panel (streaming arrows through a triangle)
- Voice: Clyde on `eleven_v4` for the final render, with `eleven_v3` for test narration.

## Appendix D: Open decisions
- **Title.** "Arrows, Angles, Volumes" is the working title. Alternatives: "Lists That Add Up", "Pinned by the Unit Vectors", "Three Rules, One Volume".
- **One video or two.** At ~28 min this is the longest chapter explainer yet. A natural split:
  - **Part 1, "Arrows and Angles"** (S0–S8, ~17 min): vectors, independence, linear functions, dot product, Cauchy–Schwarz, orthonormal sets
  - **Part 2, "Volumes and Matrices"** (S9–S16, ~13 min): determinant, orientation, signed volume, matrices, planes, cross product
  - Each part would need its own cold open. Part 2 would need a ~40 s recap of vectors and the dot product, since the videos are standalone.
- **Proof depth.** There are full proof beats in S2.3, S6.2, S7.2 and S9.2–9.3. If time is tight, S6.2 (n + 1 vectors are dependent) and S8.2 (perpendiculars exist) can become result cards only, saving ~1 min.
- **The permutation formula (S9.3).** This is the most abstract beat. Option: show the 3 × 3 tree in full and only gesture at n.
- **Pause beats.** There are two now (S4.3, S11.4). A third candidate is in S2.2: "find k so `(k, −1)` and `(1, 3)` are dependent" (answer: k = −1/3).
- **Outro tease.** By default there is no tease. If one is wanted, keep it to "next, these vectors become the inputs and outputs of functions", without naming a chapter or a video.
